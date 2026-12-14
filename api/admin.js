// Beheerscherm (/admin): accounts met hun abonnement, Pro cadeau geven, omzet en AI-kosten.
// Alleen voor beheerders: het e-mailadres van de ingelogde gebruiker moet in ADMIN_EMAILS staan
// (Vercel, komma-gescheiden). Wachtwoorden staan nooit in de code; inloggen gaat via Supabase.
import {
  runMaintenance,
  reminderMode,
  reminderCandidates,
  REMINDER_MODE_KEY,
  testAccountIds,
  TEST_ACCOUNTS_KEY
} from './_lib/onderhoud.js';
import {
  searchAuthUrl,
  searchConnect,
  searchDisconnect,
  searchOverview,
  fetchSearchStats
} from './_lib/zoekmachines.js';
import { getUserFromRequest } from './_lib/auth.js';
import {
  select,
  update,
  remove,
  rpc,
  listUsers,
  getSubscription,
  upsertSubscription,
  hasServiceRole,
  inviteUser,
  deleteAuthUser,
  confirmAuthUser,
  updateAppMetadata,
  insert,
  insertReturning,
  insertIgnore,
  ensureUser,
  findUserByEmail,
  loginLink,
  storageList,
  storageDownloadUrl,
  storageRemove,
  countRows,
  upsert
} from './_lib/supabase-admin.js';
import { newsletterMail, newsToken, newsUnsubscribeUrl, reminderMail, sendMail, sendMailBatch } from './_lib/mail.js';
import { intakeMail } from './_lib/intake-mail.js';
import { mailboxAction, receiveInbound } from './_lib/mailbox.js';
import { pushPublicKey, pushSubscribe, pushUnsubscribe, pushStatus, pushAdmin, pushHook } from './_lib/push.js';
import { INTAKE_BUCKET, PACKAGES, FREE_INTRO, FREE_GIVEN_OUTSIDE, deliverLink, packageLabel } from './_lib/intake.js';
import { createHash, randomBytes } from 'node:crypto';
import { siteOrigin } from './_lib/origin.js';
import { stripe, hasStripe, PLAN_MONTHLY_EUR } from './_lib/stripe.js';
import { MEASURED_HOURS } from './_lib/uren.js';

const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || 'schreurs.jop@gmail.com')
  .split(',')
  .map(x => x.trim().toLowerCase())
  .filter(Boolean);

// "canceled" betekent bij Stripe echt gestopt (bij opzeggen blijft de status "active" tot de einddatum).
const running = row =>
  !!row &&
  ['active', 'trialing', 'past_due'].includes(row.status) &&
  (!row.current_period_end || new Date(row.current_period_end) > new Date());

// Mislukte betaling: 3 dagen om te betalen, daarna Pro op pauze (supabase/2026-12-10-betaling-mislukt.sql).
const payBefore = sub =>
  sub?.status === 'past_due' && sub.payment_due_since
    ? new Date(new Date(sub.payment_due_since).getTime() + 3 * 86400000)
    : null;

// Omschrijving van het account zoals in de tabel: Gratis, Proef, Pro maand/jaar, Cadeau, Team.
function accountType(user, sub, ownOrg, memberOrg) {
  // Niet betaald: in de tabel meteen zichtbaar, met "tot" = uiterste betaaldatum in plaats van de periode.
  if (running(sub) && sub.status === 'past_due') {
    const before = payBefore(sub);
    const period = { year: 'jaar', quarter: '3 maanden' }[sub.plan] || 'maand';
    if (before && before <= new Date()) return { type: 'free', label: `Pro ${period} · op pauze, niet betaald` };
    return { type: 'pro', label: `Pro ${period} · betaling mislukt`, until: before || sub.current_period_end };
  }
  if (running(sub) && sub.plan === 'gift')
    return { type: 'gift', label: 'Pro · cadeau', until: sub.current_period_end };
  if (running(sub))
    return {
      type: 'pro',
      label: `Pro · ${{ year: 'jaar', quarter: '3 maanden' }[sub.plan] || 'maand'}${sub.cancel_at_period_end ? ' (opgezegd)' : ''}`,
      until: sub.current_period_end
    };
  // Ook een opgezegde organisatie herkenbaar maken (loopt door tot de einddatum).
  if (running(ownOrg))
    return {
      type: 'team',
      label: `Team ${ownOrg.seats} · eigenaar${ownOrg.cancel_at_period_end ? ' (opgezegd)' : ''}`,
      until: ownOrg.current_period_end
    };
  if (running(memberOrg)) return { type: 'team', label: `Team · ${memberOrg.name}` };
  const trialEnd = new Date(new Date(user.created_at).getTime() + 7 * 86400000);
  if (trialEnd > new Date()) return { type: 'trial', label: 'Proef', until: trialEnd.toISOString() };
  return { type: 'free', label: 'Gratis' };
}

// Echte OpenAI-kosten deze maand, als er een admin-sleutel is (OpenAI → Settings → Admin keys).
async function openAiCostsThisMonth() {
  const key = process.env.OPENAI_ADMIN_KEY;
  if (!key) return null;
  const start = new Date();
  start.setUTCDate(1);
  start.setUTCHours(0, 0, 0, 0);
  try {
    const response = await fetch(
      `https://api.openai.com/v1/organization/costs?start_time=${Math.floor(start / 1000)}&limit=31`,
      { headers: { Authorization: `Bearer ${key}` } }
    );
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      console.error('OpenAI-kosten deze maand', response.status, body?.error?.message || '');
      return null;
    }
    const data = await response.json();
    const usd = (data.data || [])
      .flatMap(bucket => bucket.results || [])
      .reduce((sum, r) => sum + Number(r.amount?.value || 0), 0);
    return { usd: Math.round(usd * 100) / 100 };
  } catch {
    return null;
  }
}

// Wat er de afgelopen 30 dagen via Stripe is betaald (min terugbetalingen).
// E-mailadres bij een Stripe-betaling: van het formulier, de bon of de klant.
const chargeEmail = c =>
  String(c.billing_details?.email || c.receipt_email || (typeof c.customer === 'object' ? c.customer?.email : '') || '')
    .trim()
    .toLowerCase();
// Betaalde een beheerder zelf (een test of een eigen keukenteam)? Dat is geen omzet.
const ownCharge = c => ADMIN_EMAILS.includes(chargeEmail(c));

async function stripeRevenue30Days() {
  if (!hasStripe()) return null;
  try {
    const since = Math.floor(Date.now() / 1000) - 30 * 86400;
    let total = 0;
    let after = '';
    for (let page = 0; page < 10; page++) {
      const data = await stripe(`charges?limit=100&created[gte]=${since}&expand[]=data.customer${after}`, null, 'GET');
      for (const c of data.data || [])
        if (c.paid && !ownCharge(c)) total += (c.amount - (c.amount_refunded || 0)) / 100;
      if (!data.has_more) break;
      after = `&starting_after=${data.data[data.data.length - 1].id}`;
    }
    return { eur: Math.round(total * 100) / 100 };
  } catch {
    return null;
  }
}

// ---- Bezoekers (tabel site_visits) ----
// De database geeft per aanvraag hooguit 1000 regels; daarom in pagina's ophalen.
// Land (vlaggetje) staat er pas na supabase/2026-10-27-land.sql; tot die tijd zonder.
let visitColumns = 'visited_at,visitor_id,path,referrer,platform,user_agent,country';
async function allVisits() {
  const rows = [];
  for (let page = 0; page < 500; page++) {
    const query = () =>
      select('site_visits', `select=${visitColumns}&order=visited_at.asc&offset=${page * 1000}&limit=1000`);
    const batch = await query().catch(e => {
      if (!/country/.test(e.message || '')) throw e;
      visitColumns = visitColumns.replace(',country', '');
      return query();
    });
    rows.push(...(batch || []));
    if (!batch || batch.length < 1000) break;
  }
  return rows;
}

const amsterdamDay = d => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam' }).format(new Date(d));

// Platform van een bezoek: uit de kolom platform, anders afgeleid uit de browser (oude bezoeken).
const platformOf = v =>
  v.platform || (/Mobi|Android|iPhone|iPad|iPod/i.test(v.user_agent || '') ? 'mobile_web' : 'desktop_web');

// Waar een bezoeker vandaan kwam, als [groep, bron]. Volgorde: een kenmerk in de link (?bron=, utm_source,
// collega-uitnodiging, advertentieklik), dan de app waarin de link openging (herkenbaar aan de browserregel of,
// op Android, aan een referrer als android-app://com.whatsapp), dan de website ervoor (referrer).
// Geen enkele herkomst: op de startpagina is dat "direct" (getypt of bladwijzer). Een gedeeld recept of een
// map-uitnodiging (/r/, /join/) is een gedeelde link. Op een ander dieper adres weten we het echt niet: een app
// of mail die niets doorgeeft, een overgetypt adres of een bladwijzer. Dat heet eerlijk "Onbekend".
const SEARCH = 'Zoekmachines';
const SOCIAL = 'Social media';
const SHARED = 'Gedeelde links';
const MAIL = 'E-mail';
const AI = 'AI-assistenten';
const SITES = 'Andere websites';
const DIRECT_GROUP = 'Direct';
const UNKNOWN_GROUP = 'Onbekend';
const SOURCES = [
  // Berichten-apps en mail eerst: hun adressen lijken soms op die van social media (bijv. Messenger).
  [/whatsapp|wa\.me/, SHARED, 'WhatsApp'],
  [/telegram|(^|\.)t\.me$|challegram/, SHARED, 'Telegram'],
  [/messenger|facebook\.orca/, SHARED, 'Messenger'],
  [/signal|securesms/, SHARED, 'Signal'],
  [/apps\.messaging|(^|\W)sms(\W|$)|imessage/, SHARED, 'Sms / Berichten'],
  [/discord/, SHARED, 'Discord'],
  [/slack/, SHARED, 'Slack'],
  [/teams\.microsoft|microsoft\.teams/, SHARED, 'Microsoft Teams'],
  [/snapchat/, SHARED, 'Snapchat'],
  [/wechat|micromessenger/, SHARED, 'WeChat'],
  [/(^|\W)line(\W|$)|naver\.line/, SHARED, 'LINE'],
  [/gedeeld/, SHARED, 'Gedeeld via de telefoon (app onbekend)'],
  [/android\.gm|mail\.google|gmail/, MAIL, 'Gmail'],
  [/outlook|office\.outlook|hotmail|live\.com/, MAIL, 'Outlook'],
  [/(^|\W)e-?mail|mail\./, MAIL, 'E-mail'],
  [/chatgpt|openai/, AI, 'ChatGPT'],
  [/perplexity/, AI, 'Perplexity'],
  [/claude\.ai|anthropic/, AI, 'Claude'],
  [/gemini\.google|bard\.google/, AI, 'Gemini'],
  [/copilot/, AI, 'Copilot'],
  [/googleadservices|gclid|google-ads/, SEARCH, 'Google (advertentie)'],
  [/google|googlequicksearchbox/, SEARCH, 'Google'],
  [/bing\.com|msn\.com/, SEARCH, 'Bing'],
  [/duckduckgo/, SEARCH, 'DuckDuckGo'],
  [/ecosia/, SEARCH, 'Ecosia'],
  [/yahoo\./, SEARCH, 'Yahoo'],
  [/reddit/, SOCIAL, 'Reddit'],
  [/instagram/, SOCIAL, 'Instagram'],
  [/threads\.net/, SOCIAL, 'Threads'],
  [/facebook|fb\.com|fb\.me|katana/, SOCIAL, 'Facebook'],
  [/(^|\.)t\.co$|twitter|(^|\.)x\.com$/, SOCIAL, 'X / Twitter'],
  [/linkedin|lnkd\.in/, SOCIAL, 'LinkedIn'],
  [/tiktok|musically|musical_ly|bytedance/, SOCIAL, 'TikTok'],
  [/youtube|youtu\.be/, SOCIAL, 'YouTube'],
  [/pinterest/, SOCIAL, 'Pinterest'],
  [/capterra|g2\.com|getapp|alternativeto|producthunt/, SITES, 'Softwaresites']
];
// Apps die links in hun eigen ingebouwde browser openen, herkenbaar aan de browserregel.
const IN_APP = [
  [/Instagram/i, SOCIAL, 'Instagram'],
  [/MessengerForiOS|Orca-Android|FB_IAB\/MESSENGER/i, SHARED, 'Messenger'],
  [/FBAN|FBAV|FB_IAB|FBIOS/i, SOCIAL, 'Facebook'],
  [/LinkedInApp/i, SOCIAL, 'LinkedIn'],
  [/Snapchat/i, SHARED, 'Snapchat'],
  [/musical_ly|BytedanceWebview|TikTok/i, SOCIAL, 'TikTok'],
  [/Pinterest/i, SOCIAL, 'Pinterest'],
  [/Twitter/i, SOCIAL, 'X / Twitter'],
  [/MicroMessenger/i, SHARED, 'WeChat'],
  [/\bLine\//, SHARED, 'LINE'],
  [/Telegram/i, SHARED, 'Telegram']
];
function lookup(text) {
  const t = String(text || '').toLowerCase();
  for (const [re, group, name] of SOURCES) if (re.test(t)) return [group, name];
  return null;
}
function sourceOf(v) {
  const [path, search = ''] = String(v.path || '/').split('?');
  const query = new URLSearchParams(search);
  const tag = query.get('bron') || query.get('ref') || query.get('utm_source');
  if (query.has('collega'))
    return ['Collega-uitnodiging', tag ? `Collega-uitnodiging via ${lookup(tag)?.[1] || tag}` : 'Collega-uitnodiging'];
  if (tag) return lookup(tag) || ['Eigen links (?bron=)', tag.slice(0, 30).toLowerCase()];
  if (query.has('gclid')) return [SEARCH, 'Google (advertentie)'];
  const ua = v.user_agent || '';
  for (const [re, group, name] of IN_APP) if (re.test(ua)) return [group, name];
  if (query.has('fbclid')) return [SOCIAL, 'Facebook / Instagram'];
  let host = '';
  try {
    host = new URL(v.referrer).hostname.replace(/^www\./, '');
  } catch {
    host = '';
  }
  // Van savour.page zelf (of de testversie) is doorklikken, geen nieuwe bron.
  if (host && !/(^|\.)savour\.page$|vercel\.app$|localhost|127\.0\.0/.test(host)) return lookup(host) || [SITES, host];
  if (/^\/(r|join)\//.test(path)) return [SHARED, 'Gedeeld recept of map (app onbekend)'];
  if (path && path !== '/' && path !== '/index.html') return [UNKNOWN_GROUP, 'Onbekend (link zonder herkomst)'];
  return [DIRECT_GROUP, 'Direct (getypt of bladwijzer)'];
}
// Direct en onbekend wijken voor een echte herkomst bij een later bezoek van dezelfde bezoeker.
const isDirect = s => s[0] === DIRECT_GROUP || s[0] === UNKNOWN_GROUP;

// Apparaten van de beheerder zelf: bij elk bezoek aan /admin stuurt de browser zijn bezoekers-id mee. Die ids
// staan in app_metadata van het beheerdersaccount en tellen niet mee in de cijfers (max. 20 apparaten).
async function ownVisitorIds(user, current) {
  const ids = Array.isArray(user?.app_metadata?.own_visitor_ids) ? user.app_metadata.own_visitor_ids : [];
  if (current && /^[\w-]{8,64}$/.test(current) && !ids.includes(current)) {
    const next = [current, ...ids].slice(0, 20);
    await updateAppMetadata(user.id, { ...(user.app_metadata || {}), own_visitor_ids: next }).catch(() => null);
    return next;
  }
  return ids;
}

// Mogelijke antwoorden op de vraag "Hoe heb je Savour gevonden?" (zelfde lijst als SIGNUP_SOURCE_CHOICES in
// js/features/auth.js), met het label voor /admin. "overgeslagen": de gebruiker wilde het niet zeggen.
const SIGNUP_ANSWER_LABELS = {
  google: 'Google of andere zoekmachine',
  ai: 'ChatGPT of andere AI',
  social: 'Instagram, Facebook of TikTok',
  linkedin: 'LinkedIn',
  collega: 'Collega of vriend',
  forum: 'Reddit of forum',
  anders: 'Anders',
  overgeslagen: 'Overgeslagen',
  // De vraag is getoond, maar er kwam (nog) geen antwoord, bijvoorbeeld omdat de browser werd gesloten.
  getoond: 'Niet beantwoord'
};
const SIGNUP_ANSWERS = Object.keys(SIGNUP_ANSWER_LABELS);

// Herkomst van een account: hoe vond deze gebruiker Savour? De app stuurt één keer de anonieme bezoekers-id
// van de browser mee (js/features/auth.js). De server zoekt de bezoeken van vóór het aanmelden en bewaart
// alleen het label (bijv. "Zoekmachines · Google") in app_metadata. De bezoeken zelf worden niet aan het account
// gekoppeld. Geen bezoeken van vóór het aanmelden in deze browser (bijv. aangemeld op de telefoon, nu op de
// computer)? Dan niets bewaren: een ander apparaat kan het later nog aanvullen.
async function accountSource(user, visitor) {
  if (user?.app_metadata?.signup_source) return { ok: true, known: true };
  if (!/^[0-9a-f-]{36}$/i.test(String(visitor || ''))) return { ok: false };
  const until = new Date(Date.parse(user.created_at) + 3600000).toISOString();
  const visits =
    (await select(
      'site_visits',
      `select=path,referrer,user_agent,visited_at&visitor_id=eq.${visitor}&visited_at=lte.${until}&order=visited_at.asc&limit=200`
    ).catch(() => [])) || [];
  if (!visits.length) return { ok: true, known: false };
  // Eerste herkomst die niet "direct" is (zelfde regel als bij de bezoekers), anders direct.
  const found = visits.map(sourceOf).find(s => !isDirect(s)) || sourceOf(visits[0]);
  await updateAppMetadata(user.id, {
    ...(user.app_metadata || {}),
    signup_source: { group: found[0], name: found[1], first_visit: visits[0].visited_at }
  });
  return { ok: true, known: true };
}

// Apparaten van accounts: om echt nieuwe bezoekers te tellen. De app meldt één keer per account per browser de
// anonieme bezoekers-id. Bewaard wordt alleen de id met "bestaand" (het account bestond al vóór het eerste bezoek
// van dit apparaat: een vaste gebruiker op een ander apparaat) of "aangemeld" (deze bezoeker maakte hier zijn
// account). Sinds 2026-12-13 ook bij welk account (u), zodat het beheer bij een bezoeker de naam ziet (op verzoek
// van de eigenaar; privacyverklaring artikel 9 aangepast). Een apparaat dat al bekend was, krijgt het account erbij.
const ACCOUNT_DEVICES = 'account_devices';
async function markAccountDevice(user, visitor) {
  if (!/^[0-9a-f-]{36}$/i.test(String(visitor || ''))) return { ok: false };
  const list = await settingList(ACCOUNT_DEVICES);
  const known = list.find(d => d.v === visitor);
  if (known) {
    if (known.u !== user.id) {
      known.u = user.id;
      await saveSettingList(ACCOUNT_DEVICES, list);
    }
    return { ok: true };
  }
  const first = await select(
    'site_visits',
    `select=visited_at&visitor_id=eq.${visitor}&order=visited_at.asc&limit=1`
  ).catch(() => []);
  // Geen bezoek bekend (bijv. alleen de app geopend): dan telt dit apparaat ook niet als nieuwe bezoeker.
  const firstAt = Date.parse(first?.[0]?.visited_at || '') || Date.now();
  const existing = Date.parse(user.created_at) < firstAt - 3600000;
  await saveSettingList(ACCOUNT_DEVICES, [{ v: visitor, e: existing ? 1 : 0, u: user.id }, ...list].slice(0, 20000));
  return { ok: true };
}

// Geen mensen: zoekmachines, linkvoorbeelden (WhatsApp, Facebook, ...) en testbrowsers. Tellen niet mee als bezoeker.
const NOT_A_VISITOR =
  /bot\b|bot\/|googleother|crawl|spider|slurp|headless|lighthouse|pagespeed|facebookexternalhit|meta-externalagent|preview|python|curl|wget|node-fetch|axios|vercel|uptime|monitor|electron|claude|chatgpt|gptbot|perplexity|prerender|inspectiontool|google-read-aloud/i;
// Alleen echte browsers tellen: Chrome, Safari, Firefox, Edge (ook op iPhone). Tools die pagina's laden zonder
// zo'n naam (bijv. SEO-scanners) krijgen bij elk bezoek een nieuw id en blazen de teller op.
const REAL_BROWSER = /Chrome\/|CriOS|Safari\/|Firefox\/|FxiOS|Edg\//;
const isVisitor = ua => REAL_BROWSER.test(ua || '') && !NOT_A_VISITOR.test(ua || '');

// Robots die de site aflopen zonder iets te bewaren krijgen bij elke pagina een nieuw bezoekers-id en zouden zo
// als tientallen bezoekers tellen. Herkenning: exact dezelfde browser (user agent), geen herkomst, één bezoek per
// id, minstens 6 van zulke ids binnen 30 minuten die samen minstens 4 verschillende pagina's openden.
function crawlerIds(visits) {
  const count = new Map();
  for (const v of visits) count.set(v.visitor_id, (count.get(v.visitor_id) || 0) + 1);
  const byUa = new Map();
  for (const v of visits) {
    if (!v.visitor_id || count.get(v.visitor_id) !== 1 || v.referrer) continue;
    const k = v.user_agent || '';
    if (!byUa.has(k)) byUa.set(k, []);
    byUa.get(k).push(v);
  }
  const bots = new Set();
  for (const list of byUa.values()) {
    list.sort((a, b) => new Date(a.visited_at) - new Date(b.visited_at));
    let start = 0;
    for (let end = 0; end < list.length; end++) {
      while (new Date(list[end].visited_at) - new Date(list[start].visited_at) > 30 * 60000) start++;
      const win = list.slice(start, end + 1);
      if (win.length >= 6 && new Set(win.map(v => (v.path || '/').split('?')[0])).size >= 4)
        win.forEach(v => bots.add(v.visitor_id));
    }
  }
  return bots;
}

// Geautomatiseerde browsers in datacenters (vaak met de tijdzone van Azië of de VS): een Chrome die veel ouder is
// dan wat echte bezoekers gebruiken, precies één pagina, zonder herkomst. Echte mensen werken Chrome vanzelf bij;
// 5 versies achter (ongeveer 5 maanden) samen met "één pagina, geen herkomst" is vrijwel altijd een programma.
// De nieuwste versie halen we uit bezoeken met een herkomst (mensen die via Google of een link komen).
const chromeMajor = ua => Number((String(ua || '').match(/Chrome\/(\d+)/) || [])[1] || 0);
function staleBrowserIds(visits) {
  const newest = Math.max(0, ...visits.filter(v => v.referrer).map(v => chromeMajor(v.user_agent)));
  if (!newest) return new Set();
  const count = new Map();
  for (const v of visits) count.set(v.visitor_id, (count.get(v.visitor_id) || 0) + 1);
  return new Set(
    visits
      .filter(v => {
        const major = chromeMajor(v.user_agent);
        return v.visitor_id && major && major <= newest - 5 && count.get(v.visitor_id) === 1 && !v.referrer;
      })
      .map(v => v.visitor_id)
  );
}

// Weergaven per pagina (/admin → Pagina's): elke geladen pagina is één weergave, bezoekers zijn unieke apparaten.
// Zelfde uitsluitingen als bij de bezoekers: apparaten van de beheerder (elk apparaat waarmee /admin is geopend),
// testbrowsers (ook die van Claude: Electron, headless) en robots tellen niet mee. days: 7, 30, 90 of 0 (alles); bij
// een periode ook de weergaven van de periode ervoor, om te zien of een pagina stijgt.
async function pageViews(user, ownVisitor, days) {
  const own = new Set(await ownVisitorIds(user, ownVisitor));
  const all = await allVisits();
  const bots = crawlerIds(all);
  for (const id of staleBrowserIds(all)) bots.add(id);
  const real = all.filter(v => !own.has(v.visitor_id) && isVisitor(v.user_agent) && !bots.has(v.visitor_id));
  const span = [7, 30, 90].includes(Number(days)) ? Number(days) : 0;
  const from = span ? Date.now() - span * 86400000 : 0;
  const prevFrom = span ? from - span * 86400000 : 0;
  const norm = p => {
    let x = String(p || '/')
      .split('?')[0]
      .split('#')[0];
    if (x.length > 1) x = x.replace(/\/+$/, '');
    return x === '/index.html' ? '/' : x;
  };
  const pages = new Map();
  const people = new Set();
  let views = 0;
  for (const v of real) {
    const path = norm(v.path);
    if (path === '/admin') continue;
    const at = Date.parse(v.visited_at);
    if (!span || at >= from) {
      views++;
      people.add(v.visitor_id);
    }
    let p = pages.get(path);
    if (!p) pages.set(path, (p = { path, views: 0, people: new Set(), prev: 0, total: 0, last: null }));
    p.total++;
    if (!span || at >= from) {
      p.views++;
      p.people.add(v.visitor_id);
      if (!p.last || v.visited_at > p.last) p.last = v.visited_at;
    } else if (at >= prevFrom) p.prev++;
  }
  return {
    span,
    since: all[0]?.visited_at || null,
    own_devices: own.size,
    views,
    visitors: people.size,
    pages: [...pages.values()].map(p => ({
      path: p.path,
      views: p.views,
      visitors: p.people.size,
      prev: span ? p.prev : null,
      total: p.total,
      last: p.last
    }))
  };
}

// Alles in unieke bezoekers (elk apparaat telt één keer): vandaag, deze week (7 dagen), deze maand, all time,
// per platform en per dag (30 dagen). Plus de laatste unieke bezoekers met hun bezoeken en pagina's.
async function visitorStats(ownIds = [], accountDevices = []) {
  const own = new Set(ownIds);
  // Apparaat van een account: 1 = vaste gebruiker (telt niet als nieuw), 0 = maakte hier zijn account.
  const deviceOf = new Map(accountDevices.map(d => [d.v, d.e]));
  // Bij welk account een apparaat hoort (alleen apparaten die sinds 2026-12-13 inlogden).
  const userOf = new Map(accountDevices.filter(d => d.u).map(d => [d.v, d.u]));
  const all = await allVisits();
  const bots = crawlerIds(all);
  for (const id of staleBrowserIds(all)) bots.add(id);
  const isReal = v => !own.has(v.visitor_id) && isVisitor(v.user_agent) && !bots.has(v.visitor_id);
  const rows = all.filter(isReal);
  const notCounted = new Set(all.filter(v => !own.has(v.visitor_id) && !isReal(v)).map(v => v.visitor_id)).size;
  const who = v => v.visitor_id || `${v.user_agent}|${v.visited_at}`;
  const isDemo = v => (v.path || '').split('?')[0] === '/demo';
  const unique = list => new Set(list.map(who)).size;
  const today = amsterdamDay(Date.now());
  const month = today.slice(0, 7);
  const weekAgo = Date.now() - 7 * 86400000;
  const perDay = new Map();
  const people = new Map();
  for (const v of rows) {
    const k = amsterdamDay(v.visited_at);
    if (!perDay.has(k)) perDay.set(k, new Set());
    perDay.get(k).add(who(v));
    const id = who(v);
    let p = people.get(id);
    if (!p) {
      p = {
        first: v.visited_at,
        last: v.visited_at,
        visits: 0,
        pages: [],
        referrer: v.referrer || '',
        source: sourceOf(v),
        user_agent: v.user_agent,
        platform: platformOf(v),
        country: v.country || '',
        account: deviceOf.has(id) ? (deviceOf.get(id) ? 'bestaand' : 'aangemeld') : '',
        account_id: userOf.get(id) || ''
      };
      people.set(id, p);
    }
    p.visits++;
    p.last = v.visited_at;
    p.user_agent = v.user_agent || p.user_agent;
    p.platform = platformOf(v);
    if (v.country) p.country = v.country;
    if (!p.referrer && v.referrer) p.referrer = v.referrer;
    // De eerste echte bron telt; een later direct bezoek verandert die niet.
    if (isDirect(p.source)) p.source = sourceOf(v);
    const path = v.path || '/';
    p.pages = [path, ...p.pages.filter(x => x !== path)].slice(0, 4);
  }
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    days.push({
      label: new Intl.DateTimeFormat('nl-NL', { timeZone: 'Europe/Amsterdam', day: 'numeric', month: 'short' }).format(
        d
      ),
      count: perDay.get(amsterdamDay(d))?.size || 0
    });
  }
  // Bronnen: unieke bezoekers per bron, all time, deze maand en deze week (op hun laatste bezoek).
  const bySource = new Map();
  for (const p of people.values()) {
    const [group, name] = p.source;
    const row = bySource.get(name) || { group, name, all: 0, month: 0, week: 0 };
    row.all++;
    if (amsterdamDay(p.last).startsWith(month)) row.month++;
    if (new Date(p.last) > weekAgo) row.week++;
    bySource.set(name, row);
  }
  // Landen: unieke bezoekers per land (geschat uit de tijdzone van de browser, js/country.js), all time, deze maand
  // en deze week (op hun laatste bezoek). Voor de keuze welke taal Savour hierna krijgt.
  const byCountry = new Map();
  for (const p of people.values()) {
    const code = String(p.country || '').toUpperCase() || '';
    const row = byCountry.get(code) || { country: code, all: 0, month: 0, week: 0 };
    row.all++;
    if (amsterdamDay(p.last).startsWith(month)) row.month++;
    if (new Date(p.last) > weekAgo) row.week++;
    byCountry.set(code, row);
  }
  // Echt nieuwe bezoekers: eerste bezoek van dit apparaat in de periode, en geen apparaat van een vaste gebruiker.
  // Wie als nieuwe bezoeker kwam en daarna een account maakte, telt wel (en staat als "account gemaakt").
  const fresh = [...people.values()].filter(p => p.account !== 'bestaand');
  const firstToday = p => amsterdamDay(p.first) === today;
  const firstWeek = p => Date.parse(p.first) > weekAgo;
  const firstMonth = p => amsterdamDay(p.first).startsWith(month);
  const newSources = new Map();
  for (const p of fresh.filter(p => firstMonth(p) || firstWeek(p))) {
    const [group, name] = p.source;
    const row = newSources.get(name) || { group, name, today: 0, week: 0, month: 0 };
    if (firstMonth(p)) row.month++;
    if (firstWeek(p)) row.week++;
    if (firstToday(p)) row.today++;
    newSources.set(name, row);
  }
  const fromAccounts = [...people.values()].filter(p => p.account === 'bestaand');
  // Vandaag (beheer v2, 2026-12-13): bezoeken en unieke bezoekers, wie de afgelopen 10 minuten binnenkwam, en per land
  // en bron. Of een bezoeker een account heeft, staat er alleen als soort (vaste gebruiker / maakte vandaag een
  // account): de bezoeken blijven anoniem en los van welk account het is (privacyverklaring).
  const tenMinutes = Date.now() - 10 * 60000;
  const todayRows = rows.filter(v => amsterdamDay(v.visited_at) === today);
  const todayOf = new Map();
  for (const v of todayRows) {
    const id = who(v);
    const t = todayOf.get(id) || { visits: 0, pages: [] };
    t.visits++;
    const path = v.path || '/';
    t.pages = [path, ...t.pages.filter(x => x !== path)].slice(0, 4);
    todayOf.set(id, t);
  }
  const todayPeople = [...todayOf.entries()].map(([id, t]) => ({ id, ...people.get(id), ...t }));
  const countBy = (list, key) => {
    const out = new Map();
    for (const p of list) {
      const k = key(p);
      const row = out.get(k.name) || { ...k, n: 0 };
      row.n++;
      out.set(k.name, row);
    }
    return [...out.values()].sort((a, b) => b.n - a.n);
  };
  const todayStats = {
    visits: todayRows.length,
    unique: todayOf.size,
    accounts: todayPeople.filter(p => p.account).length,
    online_anonymous: new Set(rows.filter(v => Date.parse(v.visited_at) > tenMinutes && !deviceOf.has(who(v))).map(who))
      .size,
    countries: countBy(todayPeople, p => ({ name: String(p.country || '').toUpperCase() })),
    sources: countBy(todayPeople, p => ({ name: p.source[1], group: p.source[0] })),
    people: todayPeople
      .sort((a, b) => (a.last < b.last ? 1 : -1))
      .slice(0, 150)
      .map(p => ({
        country: p.country,
        last: p.last,
        visits: p.visits,
        pages: p.pages,
        source: p.source[1],
        source_group: p.source[0],
        referrer: p.referrer,
        user_agent: p.user_agent,
        platform: p.platform,
        account: p.account,
        account_id: p.account_id,
        first_visit: amsterdamDay(p.first) === today,
        online: Date.parse(p.last) > tenMinutes
      }))
  };
  return {
    days,
    stats: {
      new_today: fresh.filter(firstToday).length,
      new_week: fresh.filter(firstWeek).length,
      new_month: fresh.filter(firstMonth).length,
      new_signed_up_week: fresh.filter(p => firstWeek(p) && p.account === 'aangemeld').length,
      // Vaste gebruikers (apparaat van een bestaand account) die vandaag of deze week op de site waren.
      returning_users_today: fromAccounts.filter(p => amsterdamDay(p.last) === today).length,
      returning_users_week: fromAccounts.filter(p => Date.parse(p.last) > weekAgo).length,
      account_devices_known: accountDevices.length,
      new_sources: [...newSources.values()].sort((a, b) => b.today - a.today || b.week - a.week || b.month - a.month),
      new_people: fresh
        .filter(firstWeek)
        .sort((a, b) => (a.first < b.first ? 1 : -1))
        .slice(0, 60)
        .map(p => ({ ...p, source: p.source[1], source_group: p.source[0] })),
      sources: [...bySource.values()].sort((a, b) => b.all - a.all || b.month - a.month),
      countries: [...byCountry.values()].sort((a, b) => b.all - a.all || b.month - a.month),
      visitors_all_time: unique(rows),
      visits_today: perDay.get(today)?.size || 0,
      visits_week: unique(rows.filter(v => new Date(v.visited_at) > weekAgo)),
      visits_month: unique(rows.filter(v => amsterdamDay(v.visited_at).startsWith(month))),
      platform_desktop: unique(rows.filter(v => platformOf(v) === 'desktop_web')),
      platform_mobile: unique(rows.filter(v => platformOf(v) === 'mobile_web')),
      platform_app: unique(rows.filter(v => platformOf(v) === 'native_app')),
      own_devices: own.size,
      // Demo gestart (startDemo logt een bezoek aan /demo): unieke apparaten.
      demo_today: unique(rows.filter(v => isDemo(v) && amsterdamDay(v.visited_at) === today)),
      demo_week: unique(rows.filter(v => isDemo(v) && new Date(v.visited_at) > weekAgo)),
      demo_month: unique(rows.filter(v => isDemo(v) && amsterdamDay(v.visited_at).startsWith(month))),
      demo_all: unique(rows.filter(isDemo)),
      not_counted: notCounted,
      today: todayStats,
      recent_people: [...people.values()]
        .sort((a, b) => (a.last < b.last ? 1 : -1))
        .slice(0, 100)
        .map(p => ({ ...p, source: p.source[1], source_group: p.source[0] }))
    }
  };
}

// ---- Rondleiding: namen van zaken die de rondleiding bekeken (tabel tour_leads, supabase/2026-12-14-rondleiding-leads.sql) ----
async function tourLeads() {
  try {
    const leads = await select(
      'tour_leads',
      'select=name,lang,opens,first_seen,last_seen&order=last_seen.desc&limit=500'
    );
    return { ready: true, leads: leads || [] };
  } catch (_) {
    return { ready: false, error: 'Draai eerst supabase/2026-12-14-rondleiding-leads.sql.' };
  }
}

// ---- Acties op het overzicht die je hebt afgevinkt: één rij per actie in admin_actions_done
// (supabase/2026-12-14-mailbox.sql), zodat snel na elkaar afvinken niets overschrijft en het op al je apparaten weg
// blijft. Komt er iets nieuws bij, dan heeft dat een andere sleutel en verschijnt het. Zonder de SQL: de oude lijst.
const ACTIONS_DONE = 'acties_afgevinkt';
async function actionsDone() {
  try {
    const rows = await selectAll('admin_actions_done', 'select=key&order=done_at');
    return rows.map(r => r.key);
  } catch (_) {
    return settingList(ACTIONS_DONE);
  }
}
async function setActionDone(keys, done) {
  keys = []
    .concat(keys || [])
    .map(k => String(k || '').slice(0, 300))
    .filter(Boolean)
    .slice(0, 200);
  if (!keys.length) throw new Error('Geen actie.');
  if (done)
    await insertIgnore(
      'admin_actions_done',
      keys.map(key => ({ key })),
      'key'
    );
  else for (const key of keys) await remove('admin_actions_done', `key=eq.${encodeURIComponent(key)}`);
  return { ok: true };
}

// ---- Rondleiding volgen (Beheer → Website → Rondleiding): rondleiding/speler.js telt via de gewone bezoektelling
// (site_visits) het openen (/rondleiding), starten (/rondleiding/start), elk hoofdstuk en het einde, per taal
// (/en/tour, /de/rundgang, /es/recorrido, /fr/visite). Zelfde filters als de bezoekers: geen eigen apparaten of robots.
const TOUR_PATHS = {
  '/rondleiding': 'nl',
  '/en/tour': 'en',
  '/de/rundgang': 'de',
  '/es/recorrido': 'es',
  '/fr/visite': 'fr'
};
async function tourStats(user, ownVisitor, days = 30) {
  const own = new Set(await ownVisitorIds(user, ownVisitor));
  const since = Date.now() - Math.max(1, Math.min(365, Number(days) || 30)) * 86400000;
  const all = await allVisits();
  const bots = crawlerIds(all);
  for (const id of staleBrowserIds(all)) bots.add(id);
  const visits = [];
  for (const v of all) {
    if (own.has(v.visitor_id) || bots.has(v.visitor_id) || !isVisitor(v.user_agent)) continue;
    if (Date.parse(v.visited_at) < since) continue;
    const path = String(v.path || '').split('?')[0];
    const base = Object.keys(TOUR_PATHS).find(p => path === p || path.startsWith(`${p}/`));
    if (!base) continue;
    visits.push({
      v: v.visitor_id,
      lang: TOUR_PATHS[base],
      part: path.slice(base.length + 1) || 'open',
      at: v.visited_at,
      country: v.country || null
    });
  }
  return { days: Math.round((Date.now() - since) / 86400000), visits };
}

// ---- Keukenteam verwijderen (Beheer → Keukenteams, op verzoek van de eigenaar 2026-12-14) ----
// Alleen met het woord VERWIJDEREN (ook hier gecontroleerd, niet alleen in de browser). De database ruimt via
// "on delete cascade" de leden, teamrecepten, mappen, MEP-lijsten en producten van het team op; de accounts zelf en
// de eigen recepten van de eigenaar blijven staan. Een aanvraag bij de import service houdt alleen geen team meer.
async function deleteTeam(mapId, confirm) {
  if (confirm !== 'VERWIJDEREN') throw new Error('Typ VERWIJDEREN om te bevestigen.');
  if (!/^[0-9a-f-]{36}$/i.test(String(mapId || ''))) throw new Error('Onbekend keukenteam.');
  const found = await select('shared_maps', `select=id,name&id=eq.${mapId}`);
  if (!found?.length) throw new Error('Dit keukenteam bestaat niet meer.');
  await remove('shared_maps', `id=eq.${mapId}`);
  return { ok: true, name: found[0].name };
}

// ---- Foutenlogboek (tabel app_errors, zie js/core/errors.js) ----
// Laatste 30 dagen, gegroepeerd per fout: hoe vaak, wanneer het laatst, op welke pagina's en apparaten.
async function errorGroups() {
  const since = new Date(Date.now() - 30 * 86400000).toISOString();
  const rows = [];
  for (let page = 0; page < 10; page++) {
    const batch = await select(
      'app_errors',
      `created_at=gte.${since}&select=created_at,message,source,line,stack,page,platform,user_agent,app_version&order=created_at.desc&offset=${page * 1000}&limit=1000`
    );
    // Fouten van robots horen niet in het logboek, ook niet als ze er ooit in terecht zijn gekomen.
    rows.push(...(batch || []).filter(r => !NOT_A_VISITOR.test(r.user_agent || '')));
    if (!batch || batch.length < 1000) break;
  }
  const browser = ua =>
    /Edg\//.test(ua)
      ? 'Edge'
      : /CriOS|Chrome\//.test(ua)
        ? 'Chrome'
        : /Firefox|FxiOS/.test(ua)
          ? 'Firefox'
          : /Safari/.test(ua)
            ? 'Safari'
            : 'Anders';
  const groups = new Map();
  for (const r of rows) {
    const key = `${r.message}|${r.source || ''}|${r.line || ''}`;
    let g = groups.get(key);
    if (!g) {
      g = {
        message: r.message,
        source: r.source,
        line: r.line,
        stack: r.stack,
        count: 0,
        last: r.created_at,
        first: r.created_at,
        pages: {},
        devices: {},
        agents: {},
        version: r.app_version
      };
      groups.set(key, g);
    }
    g.count++;
    if (r.created_at < g.first) g.first = r.created_at;
    if (r.page) g.pages[r.page] = (g.pages[r.page] || 0) + 1;
    const d = `${r.platform || '?'} · ${browser(r.user_agent || '')}`;
    g.devices[d] = (g.devices[d] || 0) + 1;
    // Het volledige apparaat (user-agent), om bijvoorbeeld een bot te herkennen achter "Anders".
    if (r.user_agent) g.agents[r.user_agent] = (g.agents[r.user_agent] || 0) + 1;
  }
  const top = obj =>
    Object.entries(obj)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([k, n]) => `${k} (${n})`);
  const dayAgo = Date.now() - 86400000;
  return {
    total: rows.length,
    last24h: rows.filter(r => new Date(r.created_at) > dayAgo).length,
    groups: [...groups.values()]
      .sort((a, b) => (a.last < b.last ? 1 : -1))
      .map(g => ({ ...g, pages: top(g.pages), devices: top(g.devices), agents: top(g.agents) }))
  };
}

// Referral (Nodig een collega uit, api/referral.js): wie heeft wie aangebracht. Een aangebrachte collega telt pas
// als die het e-mailadres heeft bevestigd én heeft ingelogd; dan claimt de app de beloning (referral_claimed).
async function referralOverview() {
  const users = await listUsers();
  const byId = new Map(users.map(u => [u.id, u]));
  const nameOf = u => u?.user_metadata?.name || '';
  const statusOf = u => {
    const claimed = u.app_metadata?.referral_claimed;
    if (claimed === 'te-oud') return 'verlopen';
    if (claimed === 'onbekend') return 'onbekend';
    if (claimed) return 'geteld';
    return u.email_confirmed_at ? 'wacht op inloggen' : 'wacht op bevestiging';
  };
  const referrals = users
    .filter(
      u => /^[0-9a-f-]{36}$/i.test(String(u.user_metadata?.invited_by || '')) && u.user_metadata.invited_by !== u.id
    )
    .map(u => {
      const inviter = byId.get(u.user_metadata.invited_by);
      const status = statusOf(u);
      return {
        email: u.email,
        name: nameOf(u),
        created_at: u.created_at,
        counted_at: status === 'geteld' ? u.app_metadata.referral_claimed : null,
        status,
        inviter_id: u.user_metadata.invited_by,
        inviter_email: inviter?.email || '(account verwijderd)',
        inviter_name: nameOf(inviter)
      };
    })
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
  const inviters = new Map();
  for (const r of referrals) {
    const row = inviters.get(r.inviter_id) || {
      email: r.inviter_email,
      name: r.inviter_name,
      counted: 0,
      waiting: 0,
      rewards: Number(byId.get(r.inviter_id)?.app_metadata?.referral_rewards) || 0
    };
    if (r.status === 'geteld') row.counted++;
    else if (r.status.startsWith('wacht')) row.waiting++;
    inviters.set(r.inviter_id, row);
  }
  return {
    inviters: [...inviters.values()].sort((a, b) => b.counted - a.counted || b.waiting - a.waiting),
    referrals: referrals.map(({ inviter_id, ...r }) => r)
  };
}

// Berichten (contactformulier en bugmeldingen), nieuwste eerst, met het aantal ongelezen.
async function contactMessages() {
  const rows = await select(
    'contact_messages',
    'select=id,created_at,kind,name,email,subject,message,page,language,has_screenshot,read_at,deleted_at&order=created_at.desc&limit=500'
  ).catch(() =>
    // Zonder supabase/2026-12-14-mailbox.sql (geen kolom deleted_at): zoals vroeger.
    select(
      'contact_messages',
      'select=id,created_at,kind,name,email,subject,message,page,language,has_screenshot,read_at&order=created_at.desc&limit=500'
    )
  );
  const live = (rows || []).filter(r => !r.deleted_at);
  return { messages: rows || [], unread: live.filter(r => !r.read_at).length };
}

async function unreadMessages() {
  try {
    const rows = await select('contact_messages', 'select=id&read_at=is.null&deleted_at=is.null&limit=1000').catch(() =>
      select('contact_messages', 'select=id&read_at=is.null&limit=1000')
    );
    return (rows || []).length;
  } catch {
    return 0;
  }
}

async function markMessage(id, read) {
  const query = id === 'all' ? 'read_at=is.null' : `id=eq.${Number(id)}`;
  await update('contact_messages', query, { read_at: read ? new Date().toISOString() : null });
  return { ok: true };
}

// Verwijderen gaat eerst naar de prullenbak (deleted_at); vanuit de prullenbak definitief, of terugzetten.
async function deleteMessage(id, mode) {
  if (!Number.isInteger(Number(id))) throw Object.assign(new Error('Onbekend bericht.'), { status: 400 });
  if (mode === 'definitief') await remove('contact_messages', `id=eq.${Number(id)}`);
  else
    await update('contact_messages', `id=eq.${Number(id)}`, {
      deleted_at: mode === 'terug' ? null : new Date().toISOString()
    });
  return { ok: true };
}

// ---- Import service (tabel recipe_intakes, bucket 'aanleveringen'; api/aanleveren.js is de klantkant) ----
// aanvraag → goedkeuren (account eigenaar + mail met betaallink) → betaald (webhook) → aangeleverd →
// recepten inladen in de gedeelde map van de organisatie → vrijgeven (accounts, mails) → gegevens gewist.
const intakeId = id => {
  if (!Number.isInteger(Number(id))) throw Object.assign(new Error('Onbekende aanlevering.'), { status: 400 });
  return Number(id);
};
const fail = (message, status = 400) => Object.assign(new Error(message), { status });
async function getIntake(id) {
  const [row] = await select('recipe_intakes', `id=eq.${intakeId(id)}&select=*`);
  if (!row) throw fail('Aanlevering niet gevonden.', 404);
  return row;
}

async function intakes(origin) {
  const rows = await select('recipe_intakes', 'select=*&order=created_at.desc&limit=200');
  const out = await Promise.all(
    (rows || []).map(async r => {
      const files = r.wiped_at ? [] : await storageList(INTAKE_BUCKET, `${r.id}/`).catch(() => []);
      return {
        ...r,
        token: undefined,
        link: deliverLink(origin, r),
        package_label: packageLabel(r.package),
        package_cents: PACKAGES[r.package]?.cents ?? null,
        files: files.map(f => ({ name: f.name, size: f.metadata?.size || 0 }))
      };
    })
  );
  // Gratis introductieplekken: goedgekeurd met prijs 0.
  const freeUsed = (rows || []).filter(r => r.approved_at && r.price_cents === 0).length;
  return { intakes: out, free_left: Math.max(0, FREE_INTRO - FREE_GIVEN_OUTSIDE - freeUsed) };
}

// Goedkeuren: account van de aanvrager klaarzetten (zonder mail, zonder wachtwoord) en de betaallink mailen.
// De prijs volgt uit het pakket; alleen "meer dan 1000 recepten" vraagt een eigen bedrag. "free" = een van de
// gratis introductieplekken. Opnieuw mailen (al goedgekeurd) houdt de eerder bepaalde prijs.
async function approveIntake(id, { free, price_cents: custom } = {}, origin) {
  const row = await getIntake(id);
  if (!['aanvraag', 'afgewezen', 'goedgekeurd'].includes(row.status)) throw fail('Deze aanvraag is al betaald.');
  let cents =
    row.status === 'goedgekeurd' ? row.price_cents : free ? 0 : (PACKAGES[row.package]?.cents ?? Number(custom));
  if (!Number.isInteger(cents) || cents < 0) throw fail('Vul een prijs in voor dit pakket.');
  const owner = await ensureUser(row.email, row.name);
  await update('recipe_intakes', `id=eq.${row.id}`, {
    status: 'goedgekeurd',
    approved_at: new Date().toISOString(),
    rejected_at: null,
    price_cents: cents,
    owner_id: owner.id
  });
  const link = deliverLink(origin, row);
  await sendMail({ to: row.email, ...intakeMail('approved', { ...row, link }) });
  return { ok: true, link };
}

async function rejectIntake(id, reason) {
  const row = await getIntake(id);
  if (row.paid_at) throw fail('Deze aanvraag is al betaald; afwijzen kan niet meer.');
  await update('recipe_intakes', `id=eq.${row.id}`, { status: 'afgewezen', rejected_at: new Date().toISOString() });
  await sendMail({
    to: row.email,
    ...intakeMail('rejected', {
      ...row,
      reason: String(reason || '')
        .trim()
        .slice(0, 1000)
    })
  });
  return { ok: true };
}

async function intakeFileUrl(id, name) {
  const file = String(name || '');
  if (!file || file.includes('/')) throw fail('Onbekend bestand.');
  return { url: await storageDownloadUrl(INTAKE_BUCKET, `${intakeId(id)}/${file}`) };
}

// Het keukenteam (gedeelde map) van een aanlevering; bestaat het nog niet, dan nu aanmaken met de eigenaar erin.
async function intakeMapId(row) {
  if (row.shared_map_id) return row.shared_map_id;
  const [map] = await insertReturning('shared_maps', [
    { owner_id: row.owner_id, name: row.restaurant || row.name || 'Recepten' }
  ]);
  await insert('shared_map_members', { shared_map_id: map.id, user_id: row.owner_id, role: 'owner' });
  await update('recipe_intakes', `id=eq.${row.id}`, { shared_map_id: map.id });
  row.shared_map_id = map.id;
  return map.id;
}

// Meekijken: de beheerder (en eventueel een extra bestaand account) komt als editor in het keukenteam, zodat
// alles in de echte app nagekeken en bewerkt kan worden vóór het vrijgeven. Er worden geen accounts aangemaakt
// en geen wachtwoorden aangeraakt. Vrijgeven (of "Stoppen met meekijken") haalt ze er weer uit.
async function intakeHelpers(id, adminUser, extraEmail) {
  const row = await getIntake(id);
  if (!row.owner_id) throw fail('Keur de aanvraag eerst goed.');
  if (!['betaald', 'ingediend', 'bezig'].includes(row.status)) throw fail('Meekijken kan pas na betaling.');
  const users = [adminUser];
  const extra = String(extraEmail || '')
    .trim()
    .toLowerCase();
  if (extra) {
    const u = await findUserByEmail(extra);
    if (!u) throw fail(`Er is geen Savour-account met ${extra}.`);
    users.push(u);
  }
  const mapId = await intakeMapId(row);
  const ids = users.map(u => u.id).filter(uid => uid && uid !== row.owner_id);
  if (ids.length)
    await insertIgnore(
      'shared_map_members',
      ids.map(uid => ({ shared_map_id: mapId, user_id: uid, role: 'editor' })),
      'shared_map_id,user_id'
    );
  const helpers = [...new Set([...(Array.isArray(row.helpers) ? row.helpers : []), ...ids])];
  await update('recipe_intakes', `id=eq.${row.id}`, { helpers });
  return { ok: true, helpers: helpers.length };
}

// Inloggen als eigenaar: alleen tijdens het inrichten (betaald, nog niet vrijgegeven). Een eenmalige link van een
// uur, voor een privévenster; er wordt geen wachtwoord gezet of gewijzigd. Elke link komt in de serverlog.
async function intakeOwnerLink(id, adminUser, origin) {
  const row = await getIntake(id);
  if (!row.owner_id || !row.email) throw fail('Keur de aanvraag eerst goed.');
  if (!['betaald', 'ingediend', 'bezig'].includes(row.status))
    throw fail('Inloggen als eigenaar kan alleen tijdens het inrichten (na betaling, vóór het vrijgeven).');
  await intakeMapId(row);
  console.info('Inloglink eigenaar import service', { intake: row.id, door: adminUser.id });
  return { ok: true, link: await loginLink(row.email, origin) };
}

async function stopIntakeHelpers(row) {
  const ids = (Array.isArray(row.helpers) ? row.helpers : []).filter(uid => uid && uid !== row.owner_id);
  if (row.shared_map_id && ids.length)
    await remove(
      'shared_map_members',
      `shared_map_id=eq.${row.shared_map_id}&user_id=in.(${ids.map(encodeURIComponent).join(',')})&role=neq.owner`
    );
  if (ids.length || (row.helpers || []).length) await update('recipe_intakes', `id=eq.${row.id}`, { helpers: [] });
  return ids.length;
}

// Recepten (uit de lezer in /admin) in de organisatie zetten: eigendom van de eigenaar, in één gedeelde map
// met de naam van het restaurant, met submappen volgens de mappenstructuur van de klant.
async function importIntakeRecipes(id, recipes) {
  const row = await getIntake(id);
  if (!row.owner_id) throw fail('Keur de aanvraag eerst goed.');
  if (!['betaald', 'ingediend', 'bezig'].includes(row.status)) throw fail('Inladen kan pas na betaling.');
  const list = (Array.isArray(recipes) ? recipes : []).slice(0, 100);
  if (!list.length) throw fail('Geen recepten om in te laden.');

  const mapId = await intakeMapId(row);
  // Het teamabonnement van de klant hoort bij deze gedeelde map.
  if (row.organization_id)
    await update('organizations', `id=eq.${row.organization_id}`, { shared_map_id: mapId }).catch(() => null);
  // Submappen: bestaande op naam hergebruiken, ontbrekende aanmaken.
  const folders = (await select('shared_folders', `shared_map_id=eq.${mapId}&select=id,name,position`)) || [];
  const byName = new Map(folders.map(f => [f.name.toLowerCase(), f.id]));
  const wanted = [
    ...new Set(
      list
        .map(r =>
          String(r.folder || '')
            .trim()
            .slice(0, 120)
        )
        .filter(Boolean)
    )
  ];
  let position = folders.length;
  for (const name of wanted.filter(n => !byName.has(n.toLowerCase()))) {
    const [f] = await insertReturning('shared_folders', [{ shared_map_id: mapId, name, position: position++ }]);
    byName.set(name.toLowerCase(), f.id);
  }

  const text = (v, max) => String(v ?? '').slice(0, max);
  const lines = v =>
    (Array.isArray(v) ? v : [])
      .map(x => text(x, 2000))
      .filter(x => x.trim())
      .slice(0, 300);
  const inserted = await insertReturning(
    'recipes',
    list.map(r => ({
      user_id: row.owner_id,
      // Recept van de gedeelde map: blijft van het team (supabase/2026-10-28-gedeelde mappen.sql).
      team_id: mapId,
      title: text(r.title, 300).trim() || 'Recept',
      description: null,
      yield_text: text(r.yield, 200).trim() || null,
      ingredients: lines(r.ingredients),
      steps: lines(r.steps)
    }))
  );
  await insertIgnore(
    'shared_map_recipes',
    inserted.map(r => ({ shared_map_id: mapId, recipe_id: r.id })),
    'shared_map_id,recipe_id'
  );
  const folderLinks = inserted
    .map((r, i) => ({
      recipe_id: r.id,
      shared_folder_id: byName.get(
        String(list[i].folder || '')
          .trim()
          .toLowerCase()
      )
    }))
    .filter(l => l.shared_folder_id);
  if (folderLinks.length) await insertIgnore('shared_folder_recipes', folderLinks, 'shared_folder_id,recipe_id');
  const count = (row.imported_count || 0) + inserted.length;
  await update('recipe_intakes', `id=eq.${row.id}`, { imported_count: count, status: 'bezig' });
  return { ok: true, added: inserted.length, total: count };
}

// Aangeleverde bestanden en gegevens wissen (belofte op de site). Wat blijft: naam, restaurant, pakket, data.
async function wipeIntake(row) {
  const files = await storageList(INTAKE_BUCKET, `${row.id}/`).catch(() => []);
  await storageRemove(
    INTAKE_BUCKET,
    files.map(f => `${row.id}/${f.name}`)
  );
  await update('recipe_intakes', `id=eq.${row.id}`, {
    structure: null,
    folders: null,
    match: null,
    notes: null,
    request_notes: null,
    members: [],
    wiped_at: new Date().toISOString()
  });
  return files.length;
}

// Vrijgeven: leden krijgen een account (bestond het al, dan dat), Pro via de organisatie en toegang tot de
// gedeelde map; iedereen (ook de eigenaar) krijgt een mail met een eigen welkomstlink. Daarna wissen.
async function releaseIntake(id, origin) {
  const row = await getIntake(id);
  if (!row.shared_map_id || !row.imported_count) throw fail('Laad eerst de recepten in.');
  if (!row.organization_id) throw fail('Er is nog geen organisatie: is er betaald?');
  const [org] = await select('organizations', `id=eq.${row.organization_id}&select=*`);
  if (!org || !['active', 'trialing'].includes(org.status))
    throw fail('De organisatie is (nog) niet actief: is de betaling verwerkt?');
  const members = (row.members || []).slice(0, Math.max(0, (org.seats || 5) - 1));
  // Eerst de meekijkers eruit (de beheerder hoort niet in het team van de klant).
  await stopIntakeHelpers(row);

  for (const m of members) {
    const user = await ensureUser(m.email);
    await insertIgnore('organization_members', [{ organization_id: org.id, email: m.email }], 'organization_id,email');
    await insertIgnore(
      'shared_map_members',
      [{ shared_map_id: row.shared_map_id, user_id: user.id, role: m.role === 'editor' ? 'editor' : 'viewer' }],
      'shared_map_id,user_id'
    );
  }
  await remove('welcome_links', `expires_at=lt.${new Date().toISOString()}`).catch(() => null);
  const people = [{ email: row.email, name: row.name }, ...members.map(m => ({ email: m.email }))];
  const failed = [];
  for (const p of people) {
    try {
      const token = randomBytes(24).toString('hex');
      await insert('welcome_links', { token, email: p.email });
      const link = `${origin}/api/aanleveren?welkom=${token}`;
      await sendMail({
        to: p.email,
        ...intakeMail('welcome', { ...row, name: p.name || '', link, organization: org.name })
      });
    } catch (e) {
      console.error('Welkomstmail', p.email, e);
      failed.push(p.email);
    }
  }
  await update('recipe_intakes', `id=eq.${row.id}`, { status: 'klaar', released_at: new Date().toISOString() });
  const removed = await wipeIntake(row);
  return { ok: true, sent: people.length - failed.length, failed, removed };
}

async function deleteIntake(id) {
  const row = await getIntake(id);
  await stopIntakeHelpers(row);
  await wipeIntake(row);
  await remove('recipe_intakes', `id=eq.${row.id}`);
  return { ok: true };
}

async function clearErrors() {
  await remove('app_errors', 'id=gt.0');
  return { ok: true };
}

async function overview(user, ownVisitor) {
  const [
    users,
    profiles,
    subs,
    orgs,
    members,
    stats,
    aiCost,
    revenue,
    teams,
    ownFolders,
    logins,
    aiAll,
    activityRows,
    recipeRows,
    shareRows,
    favoriteRows,
    teamMembers
  ] = await Promise.all([
    listUsers(),
    select('profiles', 'select=id,name,organization,country').catch(() =>
      select('profiles', 'select=id,name,organization')
    ),
    select('subscriptions', 'select=*'),
    select('organizations', 'select=*'),
    select('organization_members', 'select=*'),
    rpc('savour_admin_user_stats', {}),
    openAiCostsThisMonth(),
    stripeRevenue30Days(),
    select('shared_maps', 'select=id,name,owner_id').catch(() =>
      select('shared_maps', 'select=owner_id').catch(() => [])
    ),
    select('folders', 'select=user_id').catch(() => []),
    rpc('savour_admin_login_counts', {}).catch(() => null),
    // AI-imports over alle maanden, en accountactiviteit (supabase/2026-11-10-accountactiviteit.sql).
    selectAll('ai_usage', 'select=user_id,count&order=user_id,month').catch(() => []),
    // Met opens (bezoeken); zonder die kolom (SQL nog niet gedraaid) opnieuw zonder.
    selectAll('account_activity', 'select=user_id,day,device,last_at,opens&order=user_id,day,device')
      .catch(() => selectAll('account_activity', 'select=user_id,day,device,last_at&order=user_id,day,device'))
      .catch(() => null),
    // Wat accounts verder doen (alleen tellingen, geen inhoud): recepten erbij of aangepast, gedeelde links,
    // favorieten en keukenteams waar ze lid van zijn.
    selectAll('recipes', 'select=user_id,created_at,updated_at&order=id').catch(() => []),
    selectAll('public_recipe_shares', 'select=owner_id,enabled&order=id').catch(() => []),
    selectAll('favorites', 'select=user_id&order=user_id').catch(() => []),
    selectAll('shared_map_members', 'select=shared_map_id,user_id&order=shared_map_id,user_id').catch(() => [])
  ]);
  const ownLimitOf = await aiLimitOverrides();
  const testIds = await testAccountIds(users).catch(() => new Set());
  const markedTest = new Set(await settingList(TEST_ACCOUNTS_KEY).catch(() => []));
  const accountDevices = await settingList(ACCOUNT_DEVICES).catch(() => []);
  const visitors = await visitorStats(await ownVisitorIds(user, ownVisitor), accountDevices).catch(e => {
    console.error('Bezoekers laden mislukt', e);
    return null;
  });
  const byId = (rows, key = 'id') => new Map((rows || []).map(r => [r[key], r]));
  const profileOf = byId(profiles);
  const subOf = byId(subs, 'user_id');
  const ownOrgOf = byId(orgs, 'owner_id');
  const orgById = byId(orgs);
  const statsOf = byId(stats, 'user_id');
  const loginsOf = byId(logins, 'user_id');
  const aiTotalOf = new Map();
  for (const row of aiAll || []) aiTotalOf.set(row.user_id, (aiTotalOf.get(row.user_id) || 0) + Number(row.count || 0));
  // Per account: dagen actief per soort apparaat en het laatste moment. 'Nu actief' = de afgelopen 10 minuten
  // (de app meldt zich elke 5 minuten zolang Savour in beeld is).
  const activityOf = new Map();
  for (const row of activityRows || []) {
    const a = activityOf.get(row.user_id) || {
      telefoon: 0,
      tablet: 0,
      computer: 0,
      last: null,
      lastDevice: '',
      visits: 0,
      visits_30: 0,
      hasVisits: false
    };
    a[row.device] = (a[row.device] || 0) + 1;
    // Bezoeken: de app geopend of terug na 30 minuten weg (supabase/2026-11-10-accountactiviteit-bezoeken.sql).
    if (row.opens != null) {
      a.hasVisits = true;
      a.visits += Number(row.opens) || 0;
      if (Date.parse(row.day) > Date.now() - 30 * 86400000) a.visits_30 += Number(row.opens) || 0;
    }
    if (!a.last || row.last_at > a.last) Object.assign(a, { last: row.last_at, lastDevice: row.device });
    activityOf.set(row.user_id, a);
  }
  const activeSince = Date.now() - 10 * 60000;
  const todayKey = amsterdamDay(Date.now());
  for (const row of activityRows || []) {
    if (String(row.day).slice(0, 10) !== todayKey) continue;
    const a = activityOf.get(row.user_id);
    a.today = true;
    a.visits_today = (a.visits_today || 0) + (Number(row.opens) || 0);
  }
  const countBy = (rows, key, keep = () => true) => {
    const m = new Map();
    for (const r of rows || []) if (r[key] && keep(r)) m.set(r[key], (m.get(r[key]) || 0) + 1);
    return m;
  };
  const since30 = Date.now() - 30 * 86400000;
  const recipesNew30 = countBy(recipeRows, 'user_id', r => Date.parse(r.created_at) > since30);
  const recipesEdited30 = countBy(
    recipeRows,
    'user_id',
    r => Date.parse(r.updated_at) > since30 && Date.parse(r.updated_at) - Date.parse(r.created_at) > 3600000
  );
  const sharesOf = countBy(shareRows, 'owner_id', r => r.enabled);
  const favoritesOf = countBy(favoriteRows, 'user_id');
  const foldersOf = countBy(ownFolders, 'user_id');
  const teamsOwnedOf = countBy(teams, 'owner_id');
  const teamsMemberOf = countBy(teamMembers, 'user_id');
  const memberOrgOfEmail = new Map(
    (members || []).map(m => [String(m.email).toLowerCase(), orgById.get(m.organization_id)])
  );
  const teamById = byId(teams);
  const userById = byId(users);
  // Medewerker die een eigenaar zelf aanmaakte (api/team-invite.js, app_metadata.created_by): hoort bij dat
  // keukenteam en is Pro zolang de eigenaar betaalt (abonnement, cadeau of organisatie), net als in
  // savour_paid_pro (supabase/2026-12-08-medewerkers-pro-via-eigenaar.sql).
  const staffInfo = u => {
    const ownerId = u.app_metadata?.created_by;
    if (!ownerId) return null;
    const team = teamById.get(u.app_metadata?.werkvloer_team);
    const ownerOrg = ownOrgOf.get(ownerId);
    const paid = running(subOf.get(ownerId)) || running(ownerOrg);
    const owner = userById.get(ownerId);
    const ownerName = profileOf.get(ownerId)?.name || owner?.user_metadata?.name || owner?.email || '';
    return {
      organization: team?.name || ownerOrg?.name || ownerName,
      staff_owner: ownerName,
      type: paid ? 'team' : 'free',
      label: paid ? 'Pro · via keukenteam' : 'Medewerker · eigenaar zonder Pro',
      until: null
    };
  };
  const accounts = users
    .map(u => {
      const p = profileOf.get(u.id) || {};
      const s = statsOf.get(u.id) || {};
      const sub = subOf.get(u.id);
      const kind = accountType(u, sub, ownOrgOf.get(u.id), memberOrgOfEmail.get(String(u.email).toLowerCase()));
      const staff = ['trial', 'free'].includes(kind.type) ? staffInfo(u) : null;
      return {
        id: u.id,
        email: u.email,
        name: p.name || u.user_metadata?.name || '',
        organization: p.organization || u.user_metadata?.organization || '',
        country: p.country || '',
        // Hoe dit account Savour vond (accountSource), als dat bekend is.
        source: u.app_metadata?.signup_source || null,
        // Wat de gebruiker zelf aangaf (askSignupSource), met een leesbaar label.
        answer: u.app_metadata?.signup_answer?.answer
          ? SIGNUP_ANSWER_LABELS[u.app_metadata.signup_answer.answer] || u.app_metadata.signup_answer.answer
          : null,
        // Bij "Anders": wat de gebruiker zelf invulde.
        answer_other: u.app_metadata?.signup_answer?.other || '',
        created_at: u.created_at,
        last_sign_in_at: u.last_sign_in_at,
        // Beheerder (ADMIN_EMAILS): niet in de accountlijst van het beheer.
        is_admin: ADMIN_EMAILS.includes(String(u.email || '').toLowerCase()),
        confirmed: !!(u.email_confirmed_at || u.confirmed_at),
        // Testaccount (krijgt nooit een herinneringsmail): zelf gemarkeerd, of herkend aan je eigen apparaten.
        test: testIds.has(u.id),
        test_marked: markedTest.has(u.id),
        recipes: Number(s.recipes || 0),
        recipes_new_30: recipesNew30.get(u.id) || 0,
        recipes_edited_30: recipesEdited30.get(u.id) || 0,
        folders: foldersOf.get(u.id) || 0,
        teams_owned: teamsOwnedOf.get(u.id) || 0,
        teams_member: teamsMemberOf.get(u.id) || 0,
        shares: sharesOf.get(u.id) || 0,
        favorites: favoritesOf.get(u.id) || 0,
        logins: logins ? Number(loginsOf.get(u.id)?.logins || 0) : null,
        logins_30_days: logins ? Number(loginsOf.get(u.id)?.logins_30_days || 0) : null,
        ai_this_month: Number(s.ai_this_month || 0),
        ai_total: Number(aiTotalOf.get(u.id) || 0),
        // Eigen AI-maandgrens (ai_limit_overrides), of null: dan geldt de standaard van Pro.
        ai_limit_own: ownLimitOf?.get(u.id) || null,
        ai_limit_default: AI_PRO_LIMIT,
        ai_limits_ready: !!ownLimitOf,
        activity: activityRows ? activityOf.get(u.id) || null : undefined,
        active_now: !!activityOf.get(u.id)?.last && Date.parse(activityOf.get(u.id).last) > activeSince,
        paid_stripe: !!sub?.stripe_subscription_id && running(sub),
        ...kind,
        ...(staff || {})
      };
    })
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  // Waar nieuwe gebruikers afhaken. Beheerders tellen niet mee.
  const real = accounts.filter(a => !ADMIN_EMAILS.includes(String(a.email || '').toLowerCase()));
  const hasMap = new Set((ownFolders || []).map(f => f.user_id));
  const hasTeam = new Set((teams || []).map(t => t.owner_id));
  const funnel = [
    ['Account gemaakt', real.length],
    ['E-mail bevestigd', real.filter(a => a.confirmed).length],
    ['Eerste recept', real.filter(a => a.recipes > 0).length],
    ['10 of meer recepten', real.filter(a => a.recipes >= 10).length],
    ['Receptenmap gemaakt', real.filter(a => hasMap.has(a.id)).length],
    ['Keukenteam gestart', real.filter(a => hasTeam.has(a.id)).length],
    // Medewerkers (staff_owner) betalen niet zelf; hun eigenaar telt al.
    ['Betaalt', real.filter(a => a.paid_stripe || (a.type === 'team' && !a.staff_owner)).length]
  ];

  // Terugkerende omzet per maand: lopende, niet-opgezegde betaalde abonnementen en teams.
  const mrr = [...(subs || []), ...(orgs || [])]
    .filter(r => running(r) && r.stripe_subscription_id && !r.cancel_at_period_end)
    .reduce((sum, r) => sum + (PLAN_MONTHLY_EUR[r.plan] || 0), 0);
  const weekAgo = Date.now() - 7 * 86400000;
  return {
    accounts,
    funnel,
    visitor_days: visitors?.days || null,
    visitor_stats: visitors?.stats || null,
    totals: {
      accounts: accounts.length,
      new_7_days: accounts.filter(a => new Date(a.created_at) > weekAgo).length,
      unconfirmed: accounts.filter(a => !a.confirmed).length,
      free: accounts.filter(a => a.type === 'free').length,
      trial: accounts.filter(a => a.type === 'trial').length,
      pro: accounts.filter(a => a.type === 'pro').length,
      gift: accounts.filter(a => a.type === 'gift').length,
      teams: (orgs || []).filter(o => running(o) && o.stripe_subscription_id).length,
      team_members: accounts.filter(a => a.type === 'team').length,
      recipes: accounts.reduce((sum, a) => sum + a.recipes, 0),
      ai_this_month: accounts.reduce((sum, a) => sum + a.ai_this_month, 0),
      active_now: activityRows ? accounts.filter(a => a.active_now).length : null,
      // Accounts (zonder beheerders) die vandaag Savour gebruikten.
      active_today: activityRows ? real.filter(a => a.activity?.today).length : null,
      mrr_eur: Math.round(mrr * 100) / 100,
      stripe_30_days: revenue,
      openai_this_month: aiCost
    }
  };
}

// ---- AI-gebruik per account: om spam of misbruik van de AI-import te zien (supabase/2026-11-09-ai-proef-15.sql).
// ai_usage telt per maand; ai_usage_log heeft per gelukte import een tijdstip (voor "laatste uur" en "vandaag").
// Proefaccounts mogen 15 AI-imports doen, betaald Pro 150 per maand (api/ai-import.js).
const AI_TRIAL_LIMIT = 15;
const AI_PRO_LIMIT = 150; // Zelfde als AI_MONTHLY_LIMIT in api/ai-import.js.

// Eigen AI-maandgrenzen per account (supabase/2026-11-10-ai-grens-per-account.sql): Map user_id → { limit, note },
// of null als de tabel nog niet bestaat.
async function aiLimitOverrides() {
  const rows = await selectAll('ai_limit_overrides', 'select=user_id,monthly_limit,note').catch(() => null);
  if (!rows) return null;
  return new Map(rows.map(r => [r.user_id, { limit: Number(r.monthly_limit), note: r.note || '' }]));
}

// Eigen grens geven (limit: getal) of terugzetten naar de standaard (limit: null).
async function setAiLimit(userId, limit, note) {
  if (!/^[0-9a-f-]{36}$/i.test(String(userId || ''))) throw new Error('Onbekend account.');
  if (limit === null || limit === '' || limit === undefined) {
    await remove('ai_limit_overrides', `user_id=eq.${userId}`);
    return { ok: true, limit: null };
  }
  const n = Number(limit);
  if (!Number.isInteger(n) || n < 0 || n > 2000) throw new Error('Kies een aantal tussen 0 en 2000.');
  await upsert(
    'ai_limit_overrides',
    [{ user_id: userId, monthly_limit: n, note: String(note || '').slice(0, 200) || null }],
    'user_id'
  );
  return { ok: true, limit: n };
}

// ---- Savour-lezer leren (supabase/2026-11-10-lezer-leren.sql) ----
// Anonieme tellingen per soort bron (geen inhoud) en de voorbeelden die koks delen. Bij voorbeelden gaat nooit
// het account mee naar het beheerscherm.
async function readerLearning() {
  const [signals, examples] = await Promise.all([
    selectAll(
      'reader_signals',
      'select=created_at,source_kind,reader_confidence,by_ai,n_ingredients,n_steps,unclear,edits,agree&order=id'
    ).catch(() => null),
    selectAll(
      'reader_examples',
      'select=id,created_at,source_kind,file_ext,reason,final_result,handled&order=id.desc'
    ).catch(() => null)
  ]);
  if (!signals) return { ready: false };
  const since30 = Date.now() - 30 * 86400000;
  const kinds = {};
  const lines = d => (d ? d.numbers + d.changed + d.added + d.removed : 0);
  for (const s of signals) {
    const k = (kinds[s.source_kind] ||= {
      kind: s.source_kind,
      recipes: 0,
      last30: 0,
      reader_sure: 0,
      reader_doubt: 0,
      by_ai: 0,
      edited: 0,
      title: 0,
      numbers: 0,
      lines_changed: 0,
      moved: 0,
      ingredients: 0,
      unclear: 0,
      agree_recipes: 0,
      agree_lines: 0,
      agree_same: 0
    });
    const e = s.edits || {};
    k.recipes++;
    if (Date.parse(s.created_at) > since30) k.last30++;
    if (!s.by_ai && s.reader_confidence === 'high') k.reader_sure++;
    if (!s.by_ai && s.reader_confidence && s.reader_confidence !== 'high') k.reader_doubt++;
    if (s.by_ai) k.by_ai++;
    if (e.any) k.edited++;
    if (e.title) k.title++;
    k.numbers += (e.ingredients?.numbers || 0) + (e.steps?.numbers || 0);
    k.lines_changed += lines(e.ingredients) + lines(e.steps);
    k.moved += (e.to_steps || 0) + (e.to_ingredients || 0);
    k.ingredients += s.n_ingredients || 0;
    k.unclear += s.unclear || 0;
    if (s.agree) {
      k.agree_recipes++;
      k.agree_lines += Math.max(s.agree.reader_lines || 0, s.agree.ai_lines || 0);
      k.agree_same += s.agree.same_lines || 0;
    }
  }
  return {
    ready: true,
    total: signals.length,
    kinds: Object.values(kinds).sort((a, b) => b.recipes - a.recipes),
    examples_ready: !!examples,
    examples: (examples || []).slice(0, 100).map(x => ({
      id: x.id,
      created_at: x.created_at,
      kind: x.source_kind,
      ext: x.file_ext,
      reason: x.reason,
      title: Array.isArray(x.final_result)
        ? x.final_result
            .map(r => r?.title)
            .filter(Boolean)
            .join(', ')
        : '',
      handled: x.handled
    })),
    examples_total: (examples || []).length,
    examples_open: (examples || []).filter(x => !x.handled).length
  };
}

const READER_EXAMPLE_FIELDS =
  'select=id,created_at,source_kind,file_ext,reason,source_text,reader_result,ai_result,final_result,handled';
async function readerExample(id) {
  const rows = await select('reader_examples', `${READER_EXAMPLE_FIELDS}&id=eq.${Number(id)}`);
  if (!rows?.[0]) throw new Error('Dit voorbeeld bestaat niet meer.');
  return rows[0];
}
// Alle open voorbeelden in één bestand, om er lezer-tests van te maken.
async function readerExamplesExport() {
  return { examples: await selectAll('reader_examples', `${READER_EXAMPLE_FIELDS}&handled=eq.false&order=id`) };
}
async function readerExampleSet(id, handled) {
  await update('reader_examples', `id=eq.${Number(id)}`, { handled: !!handled });
  return { ok: true };
}
async function readerExampleDelete(id) {
  await remove('reader_examples', `id=eq.${Number(id)}`);
  return { ok: true };
}

// Geïmporteerde bestanden van de laatste 30 dagen (supabase/2026-11-11-import-nooit-kwijt.sql), met per bestand
// hoeveel AI-resultaten nog niet zijn opgeslagen.
async function importUploads() {
  const since = new Date(Date.now() - 30 * 86400000).toISOString();
  const [uploads, open, users] = await Promise.all([
    select('import_uploads', `select=*&created_at=gte.${since}&order=created_at.desc&limit=300`),
    selectAll(
      'ai_import_results',
      `select=id,upload_id,user_id,recipe_count&handled_at=is.null&status=eq.klaar&created_at=gte.${since}`
    ),
    listUsers()
  ]);
  const emailOf = new Map((users || []).map(u => [u.id, u.email]));
  const openPer = new Map();
  for (const r of open || [])
    if (r.upload_id) openPer.set(r.upload_id, (openPer.get(r.upload_id) || 0) + Number(r.recipe_count || 0));
  return {
    open_results: (open || []).length,
    uploads: (uploads || []).map(u => ({ ...u, email: emailOf.get(u.user_id) || '', open: openPer.get(u.id) || 0 }))
  };
}

async function importUploadFile(id) {
  if (!/^[0-9a-f-]{36}$/i.test(String(id || ''))) throw fail('Onbekend bestand.');
  const [row] = await select('import_uploads', `select=storage_path&id=eq.${id}`);
  if (!row?.storage_path) throw fail('Van dit bestand is geen origineel bewaard.');
  return { url: await storageDownloadUrl('import-uploads', row.storage_path, 600) };
}

// Wat er van één geïmporteerd bestand is gelezen en opgeslagen, om naast het origineel te leggen: de AI-resultaten
// (ai_import_results) en, bij koks met "Help de Savour-lezer verbeteren", wat de lezer/AI las, wat de kok opsloeg
// en hoe het recept er nu uitziet (recipe_import_origins).
async function importUploadView(id) {
  if (!/^[0-9a-f-]{36}$/i.test(String(id || ''))) throw fail('Onbekend bestand.');
  const [results, origins] = await Promise.all([
    select(
      'ai_import_results',
      `select=id,model,status,handled,created_at,recipes&upload_id=eq.${id}&order=created_at`
    ),
    select('recipe_import_origins', `select=recipe_id,by_ai,as_read,as_saved,created_at&upload_id=eq.${id}`)
  ]);
  const ids = [...new Set((origins || []).map(o => o.recipe_id).filter(Boolean))];
  const now = ids.length
    ? await select('recipes', `select=id,title,yield_text,ingredients,steps&id=in.(${ids.join(',')})`)
    : [];
  const nowById = new Map((now || []).map(r => [r.id, { ...r, yield: r.yield_text }]));
  return {
    results: (results || []).map(r => ({ ...r, recipes: Array.isArray(r.recipes) ? r.recipes : [] })),
    origins: (origins || []).map(o => ({ ...o, now: nowById.get(o.recipe_id) || null }))
  };
}

async function aiUsageOverview() {
  const tz = 'Europe/Amsterdam';
  const month = new Intl.DateTimeFormat('sv-SE', { timeZone: tz, year: 'numeric', month: '2-digit' })
    .format(new Date())
    .slice(0, 7);
  const dayOf = d => new Intl.DateTimeFormat('sv-SE', { timeZone: tz }).format(new Date(d));
  const today = dayOf(Date.now());
  const since = new Date(Date.now() - 31 * 86400000).toISOString();
  const [users, profiles, usage, stats, subs, orgs, members, log, cost] = await Promise.all([
    listUsers(),
    select('profiles', 'select=id,name'),
    selectAll('ai_usage', 'select=user_id,month,count'),
    rpc('savour_admin_user_stats', {}),
    select('subscriptions', 'select=*'),
    select('organizations', 'select=*'),
    select('organization_members', 'select=*'),
    // Zonder de SQL van 2026-11-09 bestaat het logboek nog niet: dan alleen de maandtellingen.
    selectAll('ai_usage_log', `select=user_id,at&at=gte.${since}&order=at.desc`).catch(() => null),
    openAiCostsThisMonth()
  ]);
  const ownLimitOf = await aiLimitOverrides();
  const byId = (rows, key = 'id') => new Map((rows || []).map(r => [r[key], r]));
  const userOf = byId(users);
  const profileOf = byId(profiles);
  const statsOf = byId(stats, 'user_id');
  const subOf = byId(subs, 'user_id');
  const ownOrgOf = byId(orgs, 'owner_id');
  const orgById = byId(orgs);
  const memberOrgOfEmail = new Map(
    (members || []).map(m => [String(m.email).toLowerCase(), orgById.get(m.organization_id)])
  );
  const per = new Map();
  const row = id => {
    if (!per.has(id)) per.set(id, { month: 0, total: 0, hour: 0, today: 0, week: 0, last_at: null });
    return per.get(id);
  };
  for (const u of usage || []) {
    const r = row(u.user_id);
    r.total += Number(u.count || 0);
    if (u.month === month) r.month += Number(u.count || 0);
  }
  const hourAgo = Date.now() - 3600000;
  const weekAgo = Date.now() - 7 * 86400000;
  for (const l of log || []) {
    const r = row(l.user_id);
    const t = new Date(l.at).getTime();
    if (t > hourAgo) r.hour++;
    if (dayOf(t) === today) r.today++;
    if (t > weekAgo) r.week++;
    if (!r.last_at || t > new Date(r.last_at).getTime()) r.last_at = l.at;
  }
  const accounts = [...per.entries()]
    .filter(([id, r]) => r.total > 0 && userOf.has(id))
    .map(([id, r]) => {
      const u = userOf.get(id);
      const type = accountType(u, subOf.get(id), ownOrgOf.get(id), memberOrgOfEmail.get(String(u.email).toLowerCase()));
      const recipes = Number(statsOf.get(id)?.recipes || 0);
      const ageDays = (Date.now() - new Date(u.created_at).getTime()) / 86400000;
      const flags = [];
      if (r.hour >= 30) flags.push('Veel in één uur');
      if (r.today >= 100) flags.push('Veel vandaag');
      if (type.type === 'trial' && r.total >= AI_TRIAL_LIMIT) flags.push('Proefgrens bereikt');
      if (r.month >= 10 && recipes < r.month / 2) flags.push('Weinig recepten bewaard');
      if (ageDays < 2 && r.month >= 10 && ['trial', 'free'].includes(type.type)) flags.push('Nieuw account, veel AI');
      return {
        id,
        email: u.email,
        name: profileOf.get(id)?.name || u.user_metadata?.name || '',
        created_at: u.created_at,
        confirmed: !!(u.email_confirmed_at || u.confirmed_at),
        type: type.type,
        label: type.label,
        recipes,
        limit: type.type === 'trial' ? AI_TRIAL_LIMIT : (ownLimitOf?.get(id)?.limit ?? AI_PRO_LIMIT),
        own_limit: type.type !== 'trial' && !!ownLimitOf?.get(id),
        ...r,
        flags
      };
    })
    .sort((a, b) => b.flags.length - a.flags.length || b.today - a.today || b.month - a.month);
  // Echte kosten per AI-import: wat OpenAI deze maand rekent (alles: rechtzetten, hoofd- en controlelezing,
  // mislukte pogingen) gedeeld door het aantal getelde imports. Omslagpunt: vanaf hoeveel imports per maand een
  // Pro-maandabonnement (€ 2,99) niet meer uit kan.
  const monthTotal = accounts.reduce((n, a) => n + a.month, 0);
  const perImportEur = cost?.usd != null && monthTotal ? (cost.usd * EUR_PER_USD) / monthTotal : null;
  return {
    month,
    log: !!log,
    cost:
      cost?.usd != null
        ? {
            usd: cost.usd,
            eur: Math.round(cost.usd * EUR_PER_USD * 100) / 100,
            per_import_eur: perImportEur,
            break_even: perImportEur ? Math.floor(2.99 / perImportEur) : null
          }
        : null,
    accounts,
    totals: {
      today: accounts.reduce((n, a) => n + a.today, 0),
      month: accounts.reduce((n, a) => n + a.month, 0),
      flagged: accounts.filter(a => a.flags.length).length
    }
  };
}

// Pro cadeau geven (bijv. 30 dagen om te testen). Nooit over een betaald abonnement heen.
async function giftPro(userId, days) {
  const sub = await getSubscription(userId);
  if (sub?.stripe_subscription_id && ['active', 'trialing', 'past_due'].includes(sub.status))
    throw Object.assign(new Error('Dit account heeft al een betaald abonnement.'), { status: 409 });
  const until = new Date(Date.now() + Math.min(Math.max(Number(days) || 30, 1), 3650) * 86400000);
  await upsertSubscription({
    user_id: userId,
    status: 'active',
    plan: 'gift',
    current_period_end: until.toISOString()
  });
  return { until: until.toISOString() };
}

// Keukenteams (shared_maps) met hun eigenaar, aantal leden en aantal recepten. Of het team werkt, hangt af van
// de Pro van de eigenaar; dat koppelt het beheerscherm aan de accountlijst uit het overzicht.
async function kitchenTeams() {
  const [maps, members, recipes] = await Promise.all([
    select('shared_maps', 'select=id,owner_id,name,created_at&order=created_at.desc'),
    select('shared_map_members', 'select=shared_map_id,user_id'),
    select('recipes', 'select=team_id&team_id=not.is.null')
  ]);
  const tally = (rows, key) => (rows || []).reduce((m, r) => m.set(r[key], (m.get(r[key]) || 0) + 1), new Map());
  const recipeCount = tally(recipes, 'team_id');
  const memberIds = new Map();
  for (const r of members || []) memberIds.set(r.shared_map_id, [...(memberIds.get(r.shared_map_id) || []), r.user_id]);
  return {
    teams: (maps || []).map(m => ({
      id: m.id,
      name: m.name,
      owner_id: m.owner_id,
      created_at: m.created_at,
      members: (memberIds.get(m.id) || []).length,
      // Eigenaar en leden samen, zonder dubbelen: voor Pro voor het hele team.
      people: [...new Set([m.owner_id, ...(memberIds.get(m.id) || [])].filter(Boolean))],
      recipes: recipeCount.get(m.id) || 0
    }))
  };
}

// Pro voor een heel keukenteam: cadeau-Pro voor de eigenaar en elk lid. Wie al een betaald abonnement heeft, of
// Pro via een organisatie, wordt overgeslagen (giftPro weigert dat).
async function teamPeople(mapId) {
  const [map] = await select('shared_maps', `select=owner_id&id=eq.${encodeURIComponent(mapId)}`);
  if (!map) throw Object.assign(new Error('Keukenteam niet gevonden.'), { status: 404 });
  const members = await select('shared_map_members', `select=user_id&shared_map_id=eq.${encodeURIComponent(mapId)}`);
  return [...new Set([map.owner_id, ...(members || []).map(m => m.user_id)].filter(Boolean))];
}
async function giftTeam(mapId, days) {
  let given = 0;
  let skipped = 0;
  for (const id of await teamPeople(mapId))
    try {
      await giftPro(id, days);
      given++;
    } catch (e) {
      if (e.status !== 409) throw e;
      skipped++;
    }
  return { given, skipped };
}
async function revokeTeamGift(mapId) {
  let revoked = 0;
  for (const id of await teamPeople(mapId)) {
    const sub = await getSubscription(id);
    if (sub?.plan !== 'gift') continue;
    await revokeGift(id);
    revoked++;
  }
  return { revoked };
}

// ---- Ingrediëntenlijst aanvullen (2026-11-06, supabase/2026-11-06-ingredientenlijst-goedkeuren.sql) ----
// De beheerder keurt nieuwe ingrediëntnamen goed. De server geeft alleen de regels uit de recepten met per regel
// willekeurige volgnummers van accounts: genoeg om te tellen in hoeveel accounts een naam staat, nooit wie, welk
// recept of welke titel. De browser maakt er namen van (dezelfde regels als de app, js/features/products.js).
const LANG_OF_COUNTRY = {
  NL: 'nl',
  BE: 'nl',
  SR: 'nl',
  DE: 'de',
  AT: 'de',
  CH: 'de',
  ES: 'es',
  MX: 'es',
  AR: 'es',
  CO: 'es',
  FR: 'fr',
  LU: 'fr'
};
const INGREDIENT_LANGS = ['nl', 'en', 'de', 'es', 'fr'];

// Alle rijen, in stukken van 1000 (de database geeft er per keer niet meer).
async function selectAll(table, query) {
  const out = [];
  for (let from = 0; ; from += 1000) {
    const rows = (await select(table, `${query}&limit=1000&offset=${from}`)) || [];
    out.push(...rows);
    if (rows.length < 1000) return out;
  }
}

async function ingredientCandidates() {
  const [recipes, profiles, decided, feedback] = await Promise.all([
    selectAll('recipes', 'select=user_id,title,ingredients&order=id'),
    selectAll('profiles', 'select=id,country&order=id'),
    selectAll('ingredient_list', 'select=id,lang,key,name,head,allergens,status,user_count,reviewed_at&order=id'),
    // Wat koks als "geen ingrediënt" wegdrukten. Bestaat de tabel nog niet, dan niets.
    selectAll('ingredient_feedback', 'select=key,user_id&kind=eq.not_ingredient&order=key').catch(() => [])
  ]);
  const ids = [...new Set(recipes.map(r => r.user_id).filter(Boolean))];
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  const index = new Map(ids.map((id, i) => [id, i]));
  const country = new Map(profiles.map(p => [p.id, String(p.country || '').toUpperCase()]));
  const lines = new Map();
  for (const r of recipes) {
    if (!index.has(r.user_id) || !Array.isArray(r.ingredients)) continue;
    for (const raw of r.ingredients) {
      const line = String(raw || '')
        .trim()
        .toLowerCase()
        .slice(0, 160);
      if (!line) continue;
      if (!lines.has(line)) lines.set(line, new Set());
      lines.get(line).add(index.get(r.user_id));
    }
  }
  // Receptnamen alleen als vingerafdruk (SHA-256, zonder spaties): zo kan de browser "groente fond" herkennen als
  // basisrecept zonder dat de beheerder de titels van anderen ziet.
  const titleHash = t =>
    createHash('sha256')
      .update(
        String(t || '')
          .toLowerCase()
          .replace(/[\s-]+/g, '')
      )
      .digest('hex')
      .slice(0, 16);
  const titles = [
    ...new Set(
      recipes
        .map(r => r.title)
        .filter(Boolean)
        .map(titleHash)
    )
  ];
  // Per naam in hoeveel accounts een kok hem wegdrukte; alleen de naam en het aantal, nooit wie.
  const decidedKeys = new Set(decided.map(d => d.key));
  const notIngredient = new Map();
  for (const x of feedback) {
    if (decidedKeys.has(x.key)) continue;
    if (!notIngredient.has(x.key)) notIngredient.set(x.key, new Set());
    notIngredient.get(x.key).add(x.user_id);
  }
  return {
    titles,
    not_ingredient: [...notIngredient].map(([key, users]) => [key, users.size]).sort((a, b) => b[1] - a[1]),
    // Taal per account volgens het land, als eerste gok; de browser kijkt ook naar de namen zelf.
    accounts: ids.map(id => LANG_OF_COUNTRY[country.get(id)] || ''),
    lines: [...lines].map(([line, set]) => [line, [...set]]),
    decided
  };
}

// Dezelfde codes als ALLERGENS in js/features/products.js.
const ALLERGEN_CODES = new Set([
  'gluten',
  'schaaldieren',
  'ei',
  'vis',
  'pinda',
  'soja',
  'melk',
  'noten',
  'selderij',
  'mosterd',
  'sesam',
  'sulfiet',
  'lupine',
  'weekdieren',
  'lactose',
  'varkensvlees',
  'rundvlees',
  'lam',
  'wild',
  'gevogelte',
  'alcohol',
  'ui',
  'knoflook',
  'peulvruchten',
  'mais',
  'nachtschade',
  'paddenstoelen',
  'pijnboompitten',
  'kokos',
  'maanzaad',
  'kiwi',
  'steenfruit',
  'koriander',
  'glutamaat',
  'histamine',
  'fructose',
  'fodmap'
]);
const cleanText = (s, max = 120) =>
  String(s || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);

// Goedkeuren of afwijzen, één of meer namen tegelijk. Bestaat de naam al in die taal, dan telt de nieuwe keuze.
async function decideIngredients(items) {
  const rows = (Array.isArray(items) ? items : []).slice(0, 500).map(x => {
    const lang = INGREDIENT_LANGS.includes(x?.lang) ? x.lang : null;
    const key = cleanText(x?.key).toLowerCase();
    const name = cleanText(x?.name) || key;
    if (!lang || !key || !['approved', 'rejected', 'junk'].includes(x?.status)) throw fail('Onvolledige keuze.');
    return {
      lang,
      key,
      name,
      head: cleanText(x.head) || null,
      aliases: [...new Set((x.aliases || []).map(a => cleanText(a).toLowerCase()).filter(Boolean))].slice(0, 50),
      allergens: [...new Set((x.allergens || []).filter(a => ALLERGEN_CODES.has(a)))],
      status: x.status,
      user_count: Math.max(0, Math.min(100000, Number(x.user_count) || 0)),
      reviewed_at: new Date().toISOString()
    };
  });
  if (!rows.length) return { saved: [] };
  return { saved: (await upsert('ingredient_list', rows, 'lang,key')) || [] };
}

// Een keuze terugdraaien: de naam staat daarna weer bij de nieuwe namen.
async function undoIngredient(id) {
  if (!/^\d+$/.test(String(id || ''))) throw fail('Onbekende regel.');
  await remove('ingredient_list', `id=eq.${id}`);
  return { ok: true };
}

// ---- Savour leert (supabase/2026-11-18-savour-leert.sql) ----
// Wat koks verbeterden (learning_events) en de lessen voor de AI (ai_lessons). Allergenen per naam, taal en keuze
// samengevat met het aantal accounts (nooit wie). MEP-lessen alleen als aantal; downloaden voor de dagelijkse controle.
async function learningOverview() {
  const [events, lessons, listed] = await Promise.all([
    selectAll('learning_events', 'select=user_id,source,lang,key,data,created_at&order=id.desc').catch(() => null),
    select('ai_lessons', 'select=id,scope,lesson,status,source,note,created_at,updated_at&order=id.desc').catch(
      () => null
    ),
    selectAll('ingredient_list', 'select=lang,key,name,head,aliases,allergens,status&order=id').catch(() => [])
  ]);
  if (!events) return { ready: false };
  const inList = new Map(listed.map(d => [`${d.lang}|${d.key}`, d]));
  const groups = new Map();
  for (const e of events) {
    if (e.source !== 'allergeen' || !e.key) continue;
    const lang = e.lang || 'nl';
    const allergens = (e.data?.allergens || []).filter(a => ALLERGEN_CODES.has(a)).sort();
    const id = `${lang}|${e.key}|${allergens.join(',')}`;
    const g = groups.get(id) || {
      lang,
      key: e.key,
      name: cleanText(e.data?.name) || e.key,
      allergens,
      savour: Array.isArray(e.data?.savour) ? e.data.savour : null,
      users: new Set(),
      last: e.created_at,
      listed: inList.get(`${lang}|${e.key}`) || null
    };
    g.users.add(e.user_id);
    groups.set(id, g);
  }
  const allergen = [...groups.values()]
    .map(g => ({ ...g, users: g.users.size }))
    .sort((a, b) => b.users - a.users || String(b.last).localeCompare(String(a.last)))
    .slice(0, 300);
  const mep = events.filter(e => e.source === 'mep');
  return {
    ready: true,
    allergen,
    mep: { count: mep.length, accounts: new Set(mep.map(e => e.user_id)).size, last: mep[0]?.created_at || null },
    lessonsReady: !!lessons,
    lessons: lessons || []
  };
}

async function learningMepExport() {
  return {
    events: (await selectAll('learning_events', 'select=id,lang,data,created_at&source=eq.mep&order=id.desc')).slice(
      0,
      500
    )
  };
}

async function saveAiLesson(x) {
  const lesson = cleanText(x?.lesson, 400);
  const scope = ['recept', 'mep', 'allergeen'].includes(x?.scope) ? x.scope : 'recept';
  const status = ['voorstel', 'actief', 'uit'].includes(x?.status) ? x.status : 'voorstel';
  if (lesson.length < 3) throw fail('Schrijf een les van minstens een paar woorden.');
  const row = { lesson, scope, status, updated_at: new Date().toISOString() };
  if (x?.id != null) {
    if (!/^\d+$/.test(String(x.id))) throw fail('Onbekende les.');
    await update('ai_lessons', `id=eq.${x.id}`, row);
  } else await insert('ai_lessons', { ...row, source: 'beheer' });
  return { ok: true };
}

async function deleteAiLesson(id) {
  if (!/^\d+$/.test(String(id || ''))) throw fail('Onbekende les.');
  await remove('ai_lessons', `id=eq.${id}`);
  return { ok: true };
}

// ---- Activiteit: wat gebruikers doen (Overzicht). Alleen aantallen, zonder beheerders. ----
// Recepten per week (nieuw), accounts die iets deden (recept toegevoegd of aangepast), gedeelde links en
// keukenteamrecepten. Leest geen recepten: alleen wie (als telling) en wanneer.
const weekStart = iso => {
  const d = new Date(iso);
  const day = (d.getUTCDay() + 6) % 7;
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - day);
  return d.toISOString().slice(0, 10);
};
async function activity() {
  const [users, recipes, shares, favorites] = await Promise.all([
    listUsers(),
    selectAll('recipes', 'select=user_id,team_id,created_at,updated_at&order=id'),
    selectAll('public_recipe_shares', 'select=owner_id,enabled,created_at&order=id'),
    selectAll('favorites', 'select=user_id&order=user_id')
  ]);
  const admins = new Set(
    (users || []).filter(u => ADMIN_EMAILS.includes(String(u.email || '').toLowerCase())).map(u => u.id)
  );
  const real = recipes.filter(r => r.user_id && !admins.has(r.user_id));
  const now = Date.now();
  const since = days => now - days * 86400000;
  const touched = (r, days) => Math.max(Date.parse(r.created_at) || 0, Date.parse(r.updated_at) || 0) > since(days);
  const activeIn = days => new Set(real.filter(r => touched(r, days)).map(r => r.user_id)).size;
  // Laatste 8 weken, oudste eerst.
  const weeks = [];
  for (let i = 7; i >= 0; i--) weeks.push(weekStart(new Date(now - i * 7 * 86400000).toISOString()));
  const perWeek = weeks.map(week => {
    const inWeek = real.filter(r => weekStart(r.created_at) === week);
    return { week, recipes: inWeek.length, accounts: new Set(inWeek.map(r => r.user_id)).size };
  });
  const recipeCounts = new Map();
  for (const r of real) recipeCounts.set(r.user_id, (recipeCounts.get(r.user_id) || 0) + 1);
  const realShares = shares.filter(x => x.enabled && !admins.has(x.owner_id));
  return {
    active_7: activeIn(7),
    active_30: activeIn(30),
    recipes_7: real.filter(r => Date.parse(r.created_at) > since(7)).length,
    recipes_30: real.filter(r => Date.parse(r.created_at) > since(30)).length,
    team_recipes: real.filter(r => r.team_id).length,
    shares: realShares.length,
    shares_30: realShares.filter(x => Date.parse(x.created_at) > since(30)).length,
    favorites: favorites.filter(x => !admins.has(x.user_id)).length,
    median_recipes: (() => {
      const list = [...recipeCounts.values()].sort((a, b) => a - b);
      return list.length ? list[Math.floor(list.length / 2)] : 0;
    })(),
    weeks: perWeek
  };
}

async function revokeGift(userId) {
  const sub = await getSubscription(userId);
  if (sub?.plan !== 'gift') throw Object.assign(new Error('Dit account heeft geen cadeau-Pro.'), { status: 409 });
  await upsertSubscription({ user_id: userId, status: 'inactive', current_period_end: new Date().toISOString() });
  return { ok: true };
}

// Nieuw account aanmaken: uitnodiging per mail, de gebruiker kiest zelf een wachtwoord.
async function createAccount({ email, name, organization }, origin) {
  const clean = String(email || '')
    .trim()
    .toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(clean))
    throw Object.assign(new Error('Vul een geldig e-mailadres in.'), { status: 400 });
  const users = await listUsers();
  if (users.some(u => String(u.email || '').toLowerCase() === clean))
    throw Object.assign(new Error('Er bestaat al een account met dit e-mailadres.'), { status: 409 });
  const user = await inviteUser(
    clean,
    { name: String(name || '').trim(), organization: String(organization || '').trim() },
    `${origin}/`
  );
  return { id: user?.id, email: clean };
}

// Account verwijderen met alle gegevens. Nooit je eigen account, en nooit een account met een betaald
// abonnement of team dat nog doorloopt (dan blijft Stripe afschrijven): eerst opzeggen.
// Account handmatig bevestigen, bijvoorbeeld als de bevestigingsmail niet aankwam.
async function confirmAccount(userId) {
  const user = await confirmAuthUser(userId);
  return { ok: true, email: user?.email || '' };
}

async function deleteAccount(userId, adminUser) {
  if (userId === adminUser.id)
    throw Object.assign(new Error('Je kunt je eigen account niet verwijderen.'), { status: 400 });
  const users = await listUsers();
  const target = users.find(u => u.id === userId);
  if (!target) throw Object.assign(new Error('Account niet gevonden.'), { status: 404 });
  if (ADMIN_EMAILS.includes(String(target.email || '').toLowerCase()))
    throw Object.assign(new Error('Een beheerdersaccount kan hier niet worden verwijderd.'), { status: 400 });
  const sub = await getSubscription(userId);
  const [org] = await select('organizations', `owner_id=eq.${encodeURIComponent(userId)}&select=*`);
  // Alleen tegenhouden als Stripe nog gaat afschrijven. Opgezegd (loopt af aan het eind van de periode)
  // of al beëindigd mag gewoon weg.
  const stillBilling = row =>
    row?.stripe_subscription_id && running(row) && row.status !== 'canceled' && !row.cancel_at_period_end;
  if (stillBilling(sub) || stillBilling(org))
    throw Object.assign(
      new Error(
        'Dit account heeft een betaald abonnement of team dat nog doorloopt. Zeg het eerst op (Stripe of via Abonnement beheren); daarna kun je het account verwijderen.'
      ),
      {
        status: 409
      }
    );

  const id = encodeURIComponent(userId);
  const ids = async (table, filter) =>
    ((await select(table, `${filter}&select=id`).catch(() => [])) || []).map(r => r.id);
  const recipeIds = await ids('recipes', `user_id=eq.${id}`);
  const mapIds = await ids('shared_maps', `owner_id=eq.${id}`);
  const folderIds = await ids('folders', `user_id=eq.${id}`);
  const skipped = [];
  // Verwijderen in stukjes van 100, zodat het adres niet te lang wordt. Een tabel die niet bestaat of geen
  // passende kolom heeft, wordt overgeslagen en gemeld.
  const drop = async (table, column, values) => {
    for (let i = 0; i < values.length; i += 100) {
      const list = values
        .slice(i, i + 100)
        .map(v => `"${v}"`)
        .join(',');
      await remove(table, `${column}=in.(${list})`).catch(e => skipped.push(`${table}.${column}: ${e.message}`));
    }
  };
  const dropOne = (table, filter) => remove(table, filter).catch(e => skipped.push(`${table}: ${e.message}`));

  await drop('shared_folder_recipes', 'shared_map_id', mapIds);
  await drop('shared_folder_recipes', 'recipe_id', recipeIds);
  await drop('shared_map_recipes', 'shared_map_id', mapIds);
  await drop('shared_map_recipes', 'recipe_id', recipeIds);
  await drop('shared_folders', 'shared_map_id', mapIds);
  await drop('shared_map_members', 'shared_map_id', mapIds);
  await dropOne('shared_map_members', `user_id=eq.${id}`);
  await dropOne('shared_maps', `owner_id=eq.${id}`);
  await drop('folder_recipes', 'folder_id', folderIds);
  await drop('folder_recipes', 'recipe_id', recipeIds);
  await drop('favorites', 'recipe_id', recipeIds);
  await dropOne('favorites', `user_id=eq.${id}`);
  await dropOne('folders', `user_id=eq.${id}`);
  await dropOne('categories', `user_id=eq.${id}`);
  await dropOne('recipe_sources', `user_id=eq.${id}`);
  await dropOne('recipes', `user_id=eq.${id}`);
  await dropOne('ai_usage', `user_id=eq.${id}`);
  await dropOne('ai_usage_log', `user_id=eq.${id}`);
  await dropOne('subscriptions', `user_id=eq.${id}`);
  await dropOne('organization_members', `email=eq.${encodeURIComponent(String(target.email || '').toLowerCase())}`);
  await dropOne('organizations', `owner_id=eq.${id}`);
  await dropOne('profiles', `id=eq.${id}`);
  await deleteAuthUser(userId);
  if (skipped.length) console.warn('Account verwijderd; overgeslagen:', skipped);
  return { ok: true, email: target.email, recipes: recipeIds.length };
}

// ---- AdSense: inkomsten via de AdSense Management API ----
// Client-id en -geheim staan in Vercel (GOOGLE_ADSENSE_CLIENT_ID, GOOGLE_ADSENSE_CLIENT_SECRET). De refresh-token komt
// uit de knop "Koppel AdSense" en staat in admin_settings, die alleen de server kan lezen (supabase/2026-11-01-admin-settings.sql).
const ADSENSE_ACCOUNT = 'accounts/pub-8120664667405598';
const ADSENSE_TOKEN_KEY = 'adsense_refresh_token';
const adsenseClientId = () => process.env.GOOGLE_ADSENSE_CLIENT_ID;
const adsenseSecret = () => process.env.GOOGLE_ADSENSE_CLIENT_SECRET;

function adsenseAuthUrl(origin, state) {
  if (!adsenseClientId() || !adsenseSecret()) throw new Error('De AdSense-gegevens ontbreken nog in Vercel.');
  const q = new URLSearchParams({
    client_id: adsenseClientId(),
    redirect_uri: `${origin}/admin`,
    response_type: 'code',
    scope: 'https://www.googleapis.com/auth/adsense.readonly',
    access_type: 'offline',
    prompt: 'consent',
    state: String(state || '')
  });
  return { url: `https://accounts.google.com/o/oauth2/v2/auth?${q}` };
}

async function googleToken(params) {
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: adsenseClientId(), client_secret: adsenseSecret(), ...params })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'google_token');
  return data;
}

async function adsenseConnect(code, origin) {
  if (!code) throw new Error('Geen code van Google ontvangen.');
  const token = await googleToken({ code, grant_type: 'authorization_code', redirect_uri: `${origin}/admin` });
  if (!token.refresh_token) throw new Error('Google gaf geen blijvende toegang. Probeer het opnieuw.');
  await remove('admin_settings', `key=eq.${ADSENSE_TOKEN_KEY}`);
  await insert('admin_settings', { key: ADSENSE_TOKEN_KEY, value: token.refresh_token });
  return { ok: true };
}

async function adsenseDisconnect() {
  await remove('admin_settings', `key=eq.${ADSENSE_TOKEN_KEY}`);
  return { ok: true };
}

async function adsenseRange(accessToken, dateRange, dimension, limit, extra = {}) {
  const q = new URLSearchParams({ dateRange });
  for (const metric of ['ESTIMATED_EARNINGS', 'PAGE_VIEWS', 'IMPRESSIONS', 'CLICKS']) q.append('metrics', metric);
  if (dimension) q.append('dimensions', dimension);
  for (const [key, value] of Object.entries(extra)) q.append(key, String(value));
  if (limit) {
    q.append('orderBy', '-ESTIMATED_EARNINGS');
    q.append('limit', String(limit));
  }
  const response = await fetch(`https://adsense.googleapis.com/v2/${ADSENSE_ACCOUNT}/reports:generate?${q}`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error?.message || `AdSense-fout (${response.status})`);
  const names = (data.headers || []).map(h => h.name);
  const row = cells => Object.fromEntries(names.map((name, i) => [name, cells?.[i]?.value ?? '']));
  return {
    currency: (data.headers || []).find(h => h.currencyCode)?.currencyCode || 'EUR',
    totals: row(data.totals?.cells),
    rows: (data.rows || []).map(r => row(r.cells))
  };
}

// Saldo dat nog niet is uitbetaald, als getal. null als Google het niet geeft.
async function adsenseUnpaid(accessToken) {
  try {
    const response = await fetch(`https://adsense.googleapis.com/v2/${ADSENSE_ACCOUNT}/payments`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (!response.ok) return null;
    const data = await response.json();
    const amount = (data.payments || []).find(p => /\/unpaid$/.test(p.name || ''))?.amount;
    const digits = String(amount || '').match(/\d[\d.,]*/)?.[0];
    if (!digits) return null;
    const value = Number(digits.replace(/[.,](?=\d{3}(\D|$))/g, '').replace(',', '.'));
    return Number.isFinite(value) ? value : null;
  } catch (e) {
    return null;
  }
}

async function adsenseReport() {
  if (!adsenseClientId() || !adsenseSecret()) return { state: 'setup' };
  let rows;
  try {
    rows = await select('admin_settings', `key=eq.${ADSENSE_TOKEN_KEY}&select=value`);
  } catch (e) {
    return { state: 'sql' };
  }
  const refresh = rows?.[0]?.value;
  if (!refresh) return { state: 'connect' };
  let accessToken;
  try {
    accessToken = (await googleToken({ refresh_token: refresh, grant_type: 'refresh_token' })).access_token;
  } catch (e) {
    return { state: 'connect', expired: true };
  }
  // Een losse uitsplitsing mag mislukken; de totalen blijven dan gewoon zichtbaar.
  const part = (dimension, limit) =>
    adsenseRange(accessToken, 'MONTH_TO_DATE', dimension, limit).then(
      r => r.rows,
      () => []
    );
  const [today, week, month, units, pages, countries, devices, daily, unpaid] = await Promise.all([
    adsenseRange(accessToken, 'TODAY'),
    adsenseRange(accessToken, 'LAST_7_DAYS'),
    adsenseRange(accessToken, 'MONTH_TO_DATE'),
    part('AD_UNIT_NAME', 50),
    part('PAGE_URL', 200),
    part('COUNTRY_NAME', 10),
    part('PLATFORM_TYPE_NAME', 5),
    adsenseRange(accessToken, 'LAST_30_DAYS', 'DATE').then(
      r => r.rows,
      () => []
    ),
    adsenseUnpaid(accessToken)
  ]);
  return {
    state: 'ok',
    currency: month.currency,
    today: today.totals,
    week: week.totals,
    month: month.totals,
    daily,
    unpaid,
    units,
    pages,
    countries,
    devices
  };
}

// ---- Financiën (/admin → Financiën): omzet, kosten, winst en gewerkte uren ----
// Automatisch: Stripe (omzet en betaalkosten), AdSense en OpenAI. Eigen kosten en uren staan als JSON in admin_settings.
const FINANCE_COSTS = 'finance_costs';
const FINANCE_HOURS = 'finance_hours';
const COST_CATEGORIES = ['Software', 'Hosting', 'AI', 'Marketing', 'Administratie', 'Overig'];
const HOUR_SOURCES = ['Claude-chat', 'ChatGPT', 'Zelf gewerkt', 'Overig'];
const EUR_PER_USD = 0.92; // Vaste afronding: OpenAI rekent in dollars.

async function settingList(key) {
  const rows = await select('admin_settings', `key=eq.${key}&select=value`);
  try {
    const list = JSON.parse(rows?.[0]?.value || '[]');
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

async function saveSettingList(key, list) {
  await remove('admin_settings', `key=eq.${key}`);
  await insert('admin_settings', { key, value: JSON.stringify(list) });
}

// Alle maanden sinds de start van Savour, of eerder als er oudere kosten zijn ingevoerd.
const FINANCE_START = '2026-09';
const financeMonths = costs => {
  const first = [FINANCE_START, ...costs.map(c => String(c.date || '').slice(0, 7)).filter(Boolean)].sort()[0];
  const end = new Date().toISOString().slice(0, 7);
  const months = [];
  for (let [year, month] = first.split('-').map(Number); ; month++) {
    if (month > 12) [year, month] = [year + 1, 1];
    const key = `${year}-${String(month).padStart(2, '0')}`;
    months.push(key);
    if (key >= end) return months;
  }
};

// Omzet en betaalkosten per maand uit Stripe, na terugbetalingen.
async function stripeMonths(months) {
  if (!hasStripe()) return null;
  const since = Math.floor(Date.parse(`${months[0]}-01T00:00:00Z`) / 1000);
  const result = {};
  // Elke betaling los, voor de tabel in Financiën: wat er betaald is, wat terug is gegaan en of Stripe het geld al
  // heeft vrijgegeven. Betalingen van een beheerder zelf staan erin, maar tellen niet als omzet.
  const charges = [];
  let after = '';
  for (let page = 0; page < 50; page++) {
    const data = await stripe(
      `charges?limit=100&created[gte]=${since}&expand[]=data.balance_transaction&expand[]=data.customer${after}`,
      null,
      'GET'
    );
    for (const c of data.data || []) {
      const own = ownCharge(c);
      const bt = c.balance_transaction || {};
      charges.push({
        date: new Date(c.created * 1000).toISOString(),
        amount: c.amount / 100,
        refunded: (c.amount_refunded || 0) / 100,
        fee: (bt.fee || 0) / 100,
        paid: !!c.paid,
        status: c.refunded ? 'refunded' : c.paid ? bt.status || 'pending' : c.status,
        available_on: bt.available_on ? new Date(bt.available_on * 1000).toISOString() : null,
        description: String(c.description || c.calculated_statement_descriptor || '').slice(0, 120),
        own
      });
      if (!c.paid) continue;
      const month = new Date(c.created * 1000).toISOString().slice(0, 7);
      const row = (result[month] ||= { revenue: 0, fees: 0, own: 0 });
      const net = (c.amount - (c.amount_refunded || 0)) / 100;
      if (own) row.own += net;
      else row.revenue += net;
      // Betaalkosten zijn ook bij een eigen betaling echte kosten.
      row.fees += (bt.fee || 0) / 100;
    }
    if (!data.has_more) break;
    after = `&starting_after=${data.data[data.data.length - 1].id}`;
  }
  result.charges = charges.sort((a, b) => b.date.localeCompare(a.date));
  return result;
}

async function adsenseMonths(months) {
  if (!adsenseClientId() || !adsenseSecret()) return null;
  const rows = await select('admin_settings', `key=eq.${ADSENSE_TOKEN_KEY}&select=value`);
  if (!rows?.[0]?.value) return null;
  const { access_token: accessToken } = await googleToken({
    refresh_token: rows[0].value,
    grant_type: 'refresh_token'
  });
  const [year, month] = months[0].split('-').map(Number);
  const now = new Date();
  const report = await adsenseRange(accessToken, 'CUSTOM', 'MONTH', 0, {
    'startDate.year': year,
    'startDate.month': month,
    'startDate.day': 1,
    'endDate.year': now.getFullYear(),
    'endDate.month': now.getMonth() + 1,
    'endDate.day': now.getDate()
  });
  return Object.fromEntries(report.rows.map(r => [r.MONTH, Number(r.ESTIMATED_EARNINGS) || 0]));
}

// AI-kosten uit OpenAI (admin-sleutel): per maand in euro (voor de winst) en in dollar (zoals op de factuur),
// en per dag van de afgelopen 30 dagen. Lukt het niet, dan de reden, zodat het beheerscherm laat zien wat er mis is
// in plaats van stil niets te tellen.
async function openAiMonths(months) {
  const key = process.env.OPENAI_ADMIN_KEY;
  if (!key) return { error: 'OPENAI_ADMIN_KEY staat niet in Vercel.' };
  const start = Math.floor(Date.parse(`${months[0]}-01T00:00:00Z`) / 1000);
  const eur = {};
  const usd = {};
  const days = {};
  let pageToken = '';
  for (let page = 0; page < 6; page++) {
    const response = await fetch(
      `https://api.openai.com/v1/organization/costs?start_time=${start}&bucket_width=1d&limit=180${pageToken}`,
      { headers: { Authorization: `Bearer ${key}` } }
    );
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      console.error('OpenAI-kosten', response.status, body?.error?.message || '');
      const why =
        response.status === 401
          ? 'de sleutel wordt niet geaccepteerd (verlopen, ingetrokken of geen admin-sleutel)'
          : response.status === 403
            ? 'de sleutel mag de kosten niet inzien (maak een admin-sleutel met leesrechten)'
            : `OpenAI gaf foutcode ${response.status}`;
      return { error: `OpenAI-kosten niet opgehaald: ${why}.` };
    }
    const data = await response.json();
    for (const bucket of data.data || []) {
      const day = new Date(bucket.start_time * 1000).toISOString().slice(0, 10);
      const month = day.slice(0, 7);
      const amount = (bucket.results || []).reduce((t, r) => t + (Number(r.amount?.value) || 0), 0);
      usd[month] = (usd[month] || 0) + amount;
      eur[month] = (eur[month] || 0) + amount * EUR_PER_USD;
      days[day] = (days[day] || 0) + amount;
    }
    if (!data.has_more || !data.next_page) break;
    pageToken = `&page=${encodeURIComponent(data.next_page)}`;
  }
  return { eur, usd, days, rate: EUR_PER_USD };
}

async function financeOverview() {
  const [costs, hours] = await Promise.all([settingList(FINANCE_COSTS), settingList(FINANCE_HOURS)]);
  const months = financeMonths(costs);
  const safe = promise => promise.catch(error => (console.error('Financiën', error), null));
  const [stripeData, ads, openai] = await Promise.all([
    safe(stripeMonths(months)),
    safe(adsenseMonths(months)),
    safe(openAiMonths(months))
  ]);
  // AI-imports per maand uit de eigen teller, om de kosten per import te kunnen tonen.
  const usage = await selectAll('ai_usage', 'select=month,count').catch(() => []);
  const aiImports = {};
  for (const u of usage || []) aiImports[u.month] = (aiImports[u.month] || 0) + (Number(u.count) || 0);
  return {
    months,
    stripe: stripeData,
    ads,
    openai: openai && !openai.error ? openai.eur : null,
    openai_detail: openai && !openai.error ? { usd: openai.usd, days: openai.days, rate: openai.rate } : null,
    openai_error: openai?.error || (openai ? '' : 'OpenAI-kosten niet opgehaald: geen verbinding met OpenAI.'),
    ai_imports: aiImports,
    costs,
    hours,
    measured: MEASURED_HOURS,
    categories: COST_CATEGORIES,
    sources: HOUR_SOURCES
  };
}

async function saveFinanceCost(cost) {
  const amount = Number(String(cost?.amount ?? '').replace(',', '.'));
  const name = String(cost?.name || '')
    .trim()
    .slice(0, 120);
  if (!name) throw Object.assign(new Error('Vul een naam in.'), { status: 400 });
  if (!(amount >= 0 && amount <= 10000000))
    throw Object.assign(new Error('Vul een geldig bedrag in.'), { status: 400 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cost?.date || ''))
    throw Object.assign(new Error('Vul een datum in.'), { status: 400 });
  const until = /^\d{4}-\d{2}$/.test(cost?.until || '') ? cost.until : '';
  const list = await settingList(FINANCE_COSTS);
  list.push({
    id: randomBytes(8).toString('hex'),
    name,
    amount: Math.round(amount * 100) / 100,
    date: cost.date,
    category: COST_CATEGORIES.includes(cost?.category) ? cost.category : 'Overig',
    repeat: ['none', 'month', 'year'].includes(cost?.repeat) ? cost.repeat : 'none',
    until
  });
  await saveSettingList(FINANCE_COSTS, list);
  return { ok: true };
}

async function saveFinanceHours(entry) {
  const hours = Number(String(entry?.hours ?? '').replace(',', '.'));
  if (!(hours > 0 && hours <= 100000))
    throw Object.assign(new Error('Vul een geldig aantal uren in.'), { status: 400 });
  const list = await settingList(FINANCE_HOURS);
  list.push({
    id: randomBytes(8).toString('hex'),
    source: HOUR_SOURCES.includes(entry?.source) ? entry.source : 'Overig',
    hours: Math.round(hours * 10) / 10,
    note: String(entry?.note || '')
      .trim()
      .slice(0, 160)
  });
  await saveSettingList(FINANCE_HOURS, list);
  return { ok: true };
}

async function deleteFinanceItem(key, id) {
  const list = await settingList(key);
  await saveSettingList(
    key,
    list.filter(x => x.id !== String(id))
  );
  return { ok: true };
}

// ---- Nieuwsbrief: mail aan accounts, in huisstijl. Afmeldingen en verzendlijst staan in admin_settings. ----
const NEWS_OPTOUT = 'newsletter_optout';
const NEWS_SENT = 'newsletter_sent';
// De afmeldlink (newsToken, newsUnsubscribeUrl) staat in api/_lib/mail.js: ook de herinneringsmail gebruikt hem.

function newsFields(mail = {}) {
  const clean = (v, max) =>
    String(v || '')
      .trim()
      .slice(0, max);
  const out = {
    lang: mail.lang === 'en' ? 'en' : 'nl',
    subject: clean(mail.subject, 150),
    heading: clean(mail.heading, 150),
    body: clean(mail.body, 10000),
    buttonLabel: clean(mail.button_label, 60),
    buttonUrl: clean(mail.button_url, 500)
  };
  if (out.buttonUrl && !/^https:\/\//.test(out.buttonUrl)) throw new Error('De knoplink moet met https:// beginnen.');
  return out;
}

async function newsPeople() {
  const [users, profiles, stats, optout] = await Promise.all([
    listUsers(),
    select('profiles', 'select=id,name'),
    rpc('savour_admin_user_stats', {}),
    settingList(NEWS_OPTOUT)
  ]);
  const names = new Map((profiles || []).map(p => [p.id, p.name]));
  const recipes = new Map((stats || []).map(s => [s.user_id, Number(s.recipes || 0)]));
  const off = new Set(optout);
  return users
    .map(u => ({
      id: u.id,
      email: u.email,
      name: names.get(u.id) || u.user_metadata?.name || '',
      created_at: u.created_at,
      recipes: recipes.get(u.id) || 0,
      confirmed: !!(u.email_confirmed_at || u.confirmed_at),
      unsubscribed: off.has(u.id)
    }))
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
}

async function newsSend(mail, ids, adminEmail, test) {
  const fields = newsFields(mail);
  if (!fields.subject || !fields.body) throw new Error('Vul een onderwerp en tekst in.');
  const people = await newsPeople();
  if (test) {
    const me = people.find(p => p.email === adminEmail) || { id: 'test', email: adminEmail, name: '' };
    const m = newsletterMail({ ...fields, name: me.name, unsubscribeUrl: newsUnsubscribeUrl(me.id, fields.lang) });
    await sendMailBatch([{ to: adminEmail, ...m, subject: `[Test] ${m.subject}` }]);
    return { ok: true, sent: 1 };
  }
  const wanted = new Set(ids || []);
  const list = people.filter(p => wanted.has(p.id) && p.confirmed && !p.unsubscribed);
  if (!list.length) throw new Error('Kies minstens één ontvanger.');
  const sent = await sendMailBatch(
    list.map(p => {
      const unsubscribeUrl = newsUnsubscribeUrl(p.id, fields.lang);
      return {
        to: p.email,
        ...newsletterMail({ ...fields, name: p.name, unsubscribeUrl }),
        headers: { 'List-Unsubscribe': `<${unsubscribeUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' }
      };
    })
  );
  const history = await settingList(NEWS_SENT);
  await saveSettingList(
    NEWS_SENT,
    // Ook wie hem kreeg (alleen de account-id's; namen en adressen zoekt het beheer er zelf bij), sinds 2026-12-13.
    [
      { date: new Date().toISOString(), subject: fields.subject, count: sent, to: list.slice(0, sent).map(p => p.id) },
      ...history
    ].slice(0, 100)
  );
  return { ok: true, sent };
}

// ---- Herinneringsmail (api/_lib/onderhoud.js → sendReminderMails): stand, wie hem nu zou krijgen, voorbeeld ----
async function reminderStatus() {
  const mode = await reminderMode();
  let candidates = [];
  let sent = [];
  let error = '';
  try {
    candidates = (await reminderCandidates(mode)).map(({ id, ...p }) => p);
    sent = await select('reminder_mails', 'select=user_id,kind,recipes,test,sent_at&order=sent_at.desc&limit=300');
  } catch (e) {
    error = /reminder_mails|status/.test(e.message || '')
      ? 'Draai eerst supabase/2026-11-30-concept-recepten.sql.'
      : e.message;
  }
  return { mode, candidates, sent, error };
}

async function reminderPreview(body = {}, user, name) {
  const kind = body.kind === 'eerste-recepten' ? 'eerste-recepten' : 'concept';
  const lang = ['nl', 'en', 'de', 'es', 'fr'].includes(body.lang) ? body.lang : 'nl';
  const mail = reminderMail({
    kind,
    name,
    count: kind === 'concept' ? 10 : 0,
    lang,
    unsubscribeUrl: newsUnsubscribeUrl(user.id, lang)
  });
  if (body.send) await sendMailBatch([{ to: user.email, ...mail, subject: `[Voorbeeld] ${mail.subject}` }]);
  return { html: mail.html, subject: mail.subject, sent: !!body.send };
}

async function setReminderMode(mode) {
  const value = mode === 'aan' ? 'aan' : 'test';
  await remove('admin_settings', `key=eq.${REMINDER_MODE_KEY}`);
  await insert('admin_settings', { key: REMINDER_MODE_KEY, value });
  return { mode: value };
}

// Link onderaan elke mail. Openen vraagt eerst om een klik, zodat een mailscanner niemand per ongeluk afmeldt.
async function newsUnsubscribe(req, res) {
  const id = String(req.query.afmelden);
  // Nederlands of Engels; een Duitse, Spaanse of Franse mail (herinnering) krijgt de Engelse pagina.
  const en = Boolean(req.query.lang) && req.query.lang !== 'nl';
  const page = (title, content) =>
    res
      .status(200)
      .setHeader('Content-Type', 'text/html; charset=utf-8')
      .send(
        `<!doctype html><html lang="${en ? 'en' : 'nl'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} · Savour</title></head><body style="margin:0;background:#0d1314;color:#eee8dc;font-family:Helvetica,Arial,sans-serif;text-align:center;padding:64px 20px"><div style="font-family:Georgia,serif;letter-spacing:.34em;color:#e8ca8d;font-size:20px">SAVOUR</div><h1 style="font-family:Georgia,serif;font-weight:normal;font-size:26px">${title}</h1>${content}</body></html>`
      );
  if (!/^[0-9a-f-]{36}$/.test(id) || req.query.t !== newsToken(id))
    return page(
      en ? 'This link is not valid' : 'Deze link klopt niet',
      en ? '<p>Feel free to email us: contact@savour.page</p>' : '<p>Stuur ons gerust een mail: contact@savour.page</p>'
    );
  if (req.method === 'POST') {
    const list = await settingList(NEWS_OPTOUT);
    if (!list.includes(id)) await saveSettingList(NEWS_OPTOUT, [...list, id]);
    return page(
      en ? 'You are unsubscribed' : 'Je bent afgemeld',
      en
        ? '<p>You will no longer receive news or reminders from us. Emails about your account will still arrive.</p>'
        : '<p>Je krijgt geen nieuws en herinneringen meer van ons. Mails over je account blijven wel komen.</p>'
    );
  }
  return page(
    en ? 'Unsubscribe from Savour news and reminders?' : 'Afmelden voor nieuws en herinneringen van Savour?',
    '<form method="post"><button style="background:#e8ca8d;color:#111;border:0;border-radius:999px;padding:13px 24px;font-size:15px;font-weight:bold;cursor:pointer">' +
      (en ? 'Unsubscribe' : 'Afmelden') +
      '</button></form>'
  );
}

// Openbare cijfers voor de startpagina (GET /api/admin?cijfers=1): alleen drie totalen, niets per gebruiker.
// Vercel bewaart het antwoord een uur, zodat niet elke bezoeker de database laat tellen.
async function siteFigures(res) {
  if (!hasServiceRole()) return res.status(503).json({ error: 'Niet beschikbaar.' });
  try {
    const [recipes, teams, users] = await Promise.all([countRows('recipes'), countRows('shared_maps'), listUsers()]);
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({ recipes, teams, accounts: users.length });
  } catch (e) {
    console.error('Cijfers startpagina', e);
    return res.status(500).json({ error: 'Niet beschikbaar.' });
  }
}

// ---- Kerst-MEP (/kerst, site/kerst/index.html): iedereen met de link leest, alleen de beheerder bewaart. ----
// De lijst staat als JSON in admin_settings (alleen de server kan daar bij).
const KERST_KEY = 'mep_kerst_2026';

async function kerstRead(res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!hasServiceRole()) return res.status(503).json({ error: 'Niet beschikbaar.' });
  try {
    const rows = await select('admin_settings', `key=eq.${KERST_KEY}&select=value,updated_at`);
    let lijst = null;
    try {
      lijst = rows?.[0] ? JSON.parse(rows[0].value) : null;
    } catch (_) {}
    return res.status(200).json({ lijst, updated_at: rows?.[0]?.updated_at || null });
  } catch (e) {
    console.error('Kerstlijst lezen', e);
    return res.status(500).json({ error: 'De lijst kon niet worden geladen.' });
  }
}

async function kerstSave(lijst) {
  if (!lijst || typeof lijst !== 'object' || !Array.isArray(lijst.gangen) || !lijst.diensten)
    throw new Error('Ongeldige lijst.');
  const value = JSON.stringify(lijst);
  if (value.length > 200000) throw new Error('De lijst is te groot.');
  const updatedAt = new Date().toISOString();
  await upsert('admin_settings', { key: KERST_KEY, value, updated_at: updatedAt }, 'key');
  return { ok: true, updated_at: updatedAt };
}

export default async function handler(req, res) {
  // Nachtelijk onderhoud (Vercel Cron, met CRON_SECRET): zie api/_lib/onderhoud.js.
  if (req.query?.taak === 'onderhoud' || req.query?.taak === 'rapport') return runMaintenance(req, res);
  // Binnenkomende mail van Resend (email.received), vóór alles wat de body leest: de handtekening gaat over de ruwe body.
  if (req.query?.taak === 'inbound') return receiveInbound(req, res);
  // Seintje van de database bij een nieuw account (pop-upmelding voor de beheerder), zie api/_lib/push.js.
  if (req.query?.taak === 'melding') return pushHook(req, res);
  if (req.query?.afmelden) return newsUnsubscribe(req, res);
  if (req.query?.cijfers && req.method === 'GET') return siteFigures(res);
  if (req.query?.kerst && req.method === 'GET') return kerstRead(res);
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const user = await getUserFromRequest(req);
  // Geen (geldige) inlog-sleutel is iets anders dan geen beheerder: de pagina ververst dan zelf de sessie.
  if (!user) return res.status(401).json({ error: 'Sessie verlopen. Log opnieuw in.' });
  // Voor elk ingelogd account (geen beheerder nodig): herkomst één keer vastleggen.
  // Voor elk ingelogd account: dit apparaat hoort bij dit account (markAccountDevice).
  if (req.body?.action === 'apparaat') {
    if (!hasServiceRole()) return res.status(200).json({ ok: false });
    try {
      return res.status(200).json(await markAccountDevice(user, req.body?.visitor));
    } catch (e) {
      console.error('Apparaat account', e);
      return res.status(200).json({ ok: false });
    }
  }
  if (req.body?.action === 'herkomst') {
    if (!hasServiceRole()) return res.status(200).json({ ok: false });
    try {
      return res.status(200).json(await accountSource(user, req.body?.visitor));
    } catch (e) {
      console.error('Herkomst account', e);
      return res.status(200).json({ ok: false });
    }
  }
  // Antwoord op "Hoe heb je Savour gevonden?" (askSignupSource in js/features/auth.js): alleen een vaste keuze,
  // één keer per account; een eerder antwoord wordt niet overschreven.
  if (req.body?.action === 'herkomst_antwoord') {
    const answer = String(req.body?.answer || '');
    if (!SIGNUP_ANSWERS.includes(answer)) return res.status(400).json({ error: 'Onbekend antwoord.' });
    if (!hasServiceRole()) return res.status(503).json({ ok: false });
    const existing = user.app_metadata?.signup_answer?.answer;
    // "getoond" komt vlak vóór de vraag: is de vraag al eens getoond of beantwoord, dan niet nog een keer vragen.
    if (answer === 'getoond' && existing) return res.status(409).json({ ok: false, already: true });
    // Een echt antwoord vervangt alleen "getoond"; een eerder antwoord blijft staan.
    if (existing && existing !== 'getoond') return res.status(200).json({ ok: true });
    // Anders: wat de gebruiker zelf invulde, kort en als platte tekst.
    const other =
      answer === 'anders'
        ? String(req.body?.other || '')
            .replace(/[\u0000-\u001f<>]/g, ' ')
            .trim()
            .slice(0, 100)
        : '';
    try {
      await updateAppMetadata(user.id, {
        ...(user.app_metadata || {}),
        signup_answer: { answer, ...(other ? { other } : {}), at: new Date().toISOString() }
      });
      return res.status(200).json({ ok: true });
    } catch (e) {
      console.error('Herkomst-antwoord', e);
      return res.status(200).json({ ok: false });
    }
  }
  if (!ADMIN_EMAILS.includes(String(user.email || '').toLowerCase())) {
    // De app vraagt bij elk laden of dit account beheerder is: gewoon "nee", geen fout in de console.
    if (req.body?.action === 'whoami') return res.status(200).json({ admin: false });
    return res.status(403).json({ error: 'Geen beheerdersrechten.' });
  }
  const { action, user_id: userId, days, email, name, organization, own_visitor: ownVisitor } = req.body || {};
  // Elk apparaat waarop de beheerder is ingelogd telt als eigen apparaat en niet mee in de bezoekers.
  if (action === 'whoami') {
    if (ownVisitor && hasServiceRole()) await ownVisitorIds(user, ownVisitor).catch(() => null);
    // Aantal ongelezen berichten, voor het signaal bij "Admin" in de app.
    const unread = hasServiceRole() ? await unreadMessages() : 0;
    return res.status(200).json({ admin: true, email: user.email, unread_messages: unread });
  }
  if (!hasServiceRole()) return res.status(503).json({ error: 'SUPABASE_SERVICE_ROLE_KEY ontbreekt in Vercel.' });
  try {
    if (action === 'kerst_save') return res.status(200).json(await kerstSave(req.body?.lijst));
    if (action === 'overview') return res.status(200).json(await overview(user, ownVisitor));
    if (action === 'pages') return res.status(200).json(await pageViews(user, ownVisitor, req.body?.days));
    if (action === 'gift' && userId) return res.status(200).json(await giftPro(userId, days));
    if (action === 'revoke_gift' && userId) return res.status(200).json(await revokeGift(userId));
    if (action === 'reader_learning') return res.status(200).json(await readerLearning());
    if (action === 'reader_example') return res.status(200).json(await readerExample(req.body?.id));
    if (action === 'reader_examples_export') return res.status(200).json(await readerExamplesExport());
    if (action === 'reader_example_handled')
      return res.status(200).json(await readerExampleSet(req.body?.id, req.body?.handled));
    if (action === 'reader_example_delete') return res.status(200).json(await readerExampleDelete(req.body?.id));
    if (action === 'learning') return res.status(200).json(await learningOverview());
    if (action === 'learning_mep_export') return res.status(200).json(await learningMepExport());
    if (action === 'ai_lesson_save') return res.status(200).json(await saveAiLesson(req.body || {}));
    if (action === 'ai_lesson_delete') return res.status(200).json(await deleteAiLesson(req.body?.id));
    if (action === 'ai_limit' && userId)
      return res.status(200).json(await setAiLimit(userId, req.body?.limit ?? null, req.body?.note));
    if (action === 'create_account')
      return res.status(200).json(await createAccount({ email, name, organization }, siteOrigin(req)));
    if (action === 'errors') return res.status(200).json(await errorGroups());
    if (action === 'tour_leads') return res.status(200).json(await tourLeads());
    if (action === 'tour_stats') return res.status(200).json(await tourStats(user, ownVisitor, days));
    if (action === 'test_account' && userId) {
      const list = (await settingList(TEST_ACCOUNTS_KEY)).filter(id => id !== userId);
      if (req.body?.test !== false) list.push(userId);
      await saveSettingList(TEST_ACCOUNTS_KEY, list);
      return res.status(200).json({ test: req.body?.test !== false });
    }
    if (action === 'actions_done') return res.status(200).json({ done: await actionsDone() });
    if (action === 'action_done')
      return res.status(200).json(await setActionDone(req.body?.keys || req.body?.key, req.body?.done !== false));
    if (action === 'ingredient_candidates') return res.status(200).json(await ingredientCandidates());
    if (action === 'ingredient_decide') return res.status(200).json(await decideIngredients(req.body?.items));
    if (action === 'ingredient_undo') return res.status(200).json(await undoIngredient(req.body?.id));
    if (action === 'activity') return res.status(200).json(await activity());
    if (action === 'kitchen_teams') return res.status(200).json(await kitchenTeams());
    if (action === 'delete_team' && req.body?.map_id)
      return res.status(200).json(await deleteTeam(req.body.map_id, req.body.confirm));
    if (action === 'gift_team' && req.body?.map_id) return res.status(200).json(await giftTeam(req.body.map_id, days));
    if (action === 'revoke_team_gift' && req.body?.map_id)
      return res.status(200).json(await revokeTeamGift(req.body.map_id));
    if (action === 'adsense') return res.status(200).json(await adsenseReport());
    if (action === 'finance') return res.status(200).json(await financeOverview());
    if (action === 'newsletter')
      return res.status(200).json({ people: await newsPeople(), sent: await settingList(NEWS_SENT) });
    if (action === 'newsletter_preview')
      return res.status(200).json({
        html: newsletterMail({ ...newsFields(req.body?.mail), name: name || '', unsubscribeUrl: 'https://savour.page' })
          .html
      });
    if (action === 'newsletter_send')
      return res.status(200).json(await newsSend(req.body?.mail, req.body?.ids, user.email, !!req.body?.test));
    if (action === 'reminder_status') return res.status(200).json(await reminderStatus());
    if (action === 'reminder_preview') return res.status(200).json(await reminderPreview(req.body, user, name || ''));
    if (action === 'reminder_mode') return res.status(200).json(await setReminderMode(req.body?.mode));
    if (action === 'finance_save_cost') return res.status(200).json(await saveFinanceCost(req.body?.cost));
    if (action === 'finance_save_hours') return res.status(200).json(await saveFinanceHours(req.body?.entry));
    if (action === 'finance_delete_cost')
      return res.status(200).json(await deleteFinanceItem(FINANCE_COSTS, req.body?.id));
    if (action === 'finance_delete_hours')
      return res.status(200).json(await deleteFinanceItem(FINANCE_HOURS, req.body?.id));
    if (action === 'adsense_auth_url') return res.status(200).json(adsenseAuthUrl(siteOrigin(req), req.body?.state));
    if (action === 'adsense_connect')
      return res.status(200).json(await adsenseConnect(req.body?.code, siteOrigin(req)));
    if (action === 'adsense_disconnect') return res.status(200).json(await adsenseDisconnect());
    // Zoekmachines (Google Search Console en Bing): api/_lib/zoekmachines.js.
    if (action === 'search') return res.status(200).json(await searchOverview(req.body || {}));
    if (action === 'search_auth_url') return res.status(200).json(searchAuthUrl(siteOrigin(req), req.body?.state));
    if (action === 'search_connect') return res.status(200).json(await searchConnect(req.body?.code, siteOrigin(req)));
    if (action === 'search_disconnect') return res.status(200).json(await searchDisconnect());
    if (action === 'search_fetch') return res.status(200).json(await fetchSearchStats());
    if (action === 'messages') return res.status(200).json(await contactMessages());
    if (action === 'referrals') return res.status(200).json(await referralOverview());
    if (action === 'ai_usage') return res.status(200).json(await aiUsageOverview());
    if (action === 'import_uploads') return res.status(200).json(await importUploads());
    if (action === 'import_upload_file') return res.status(200).json(await importUploadFile(req.body?.id));
    if (action === 'import_upload_view') return res.status(200).json(await importUploadView(req.body?.id));
    if (action === 'delete_message') return res.status(200).json(await deleteMessage(req.body?.id, req.body?.mode));
    if (String(action || '').startsWith('mail_'))
      return res.status(200).json(await mailboxAction(action, req.body || {}));
    // Pop-upmeldingen voor de beheerder (api/_lib/push.js).
    if (action === 'push_key') return res.status(200).json(await pushPublicKey());
    if (action === 'push_subscribe') return res.status(200).json(await pushSubscribe(req.body || {}));
    if (action === 'push_unsubscribe') return res.status(200).json(await pushUnsubscribe(req.body || {}));
    if (action === 'push_status') return res.status(200).json(await pushStatus());
    if (action === 'push_test')
      return res
        .status(200)
        .json(await pushAdmin({ title: 'Savour', body: 'Meldingen staan aan op dit apparaat.', tag: 'test' }));
    if (action === 'mark_message')
      return res.status(200).json(await markMessage(req.body?.id, req.body?.read !== false));
    if (action === 'clear_errors') return res.status(200).json(await clearErrors());
    if (action === 'intakes') return res.status(200).json(await intakes(siteOrigin(req)));
    if (action === 'approve_intake')
      return res.status(200).json(await approveIntake(req.body?.id, req.body || {}, siteOrigin(req)));
    if (action === 'reject_intake') return res.status(200).json(await rejectIntake(req.body?.id, req.body?.reason));
    if (action === 'intake_file') return res.status(200).json(await intakeFileUrl(req.body?.id, req.body?.file));
    if (action === 'import_intake')
      return res.status(200).json(await importIntakeRecipes(req.body?.id, req.body?.recipes));
    if (action === 'release_intake') return res.status(200).json(await releaseIntake(req.body?.id, siteOrigin(req)));
    if (action === 'intake_helpers')
      return res.status(200).json(await intakeHelpers(req.body?.id, user, req.body?.extra_email));
    if (action === 'intake_owner_link')
      return res.status(200).json(await intakeOwnerLink(req.body?.id, user, siteOrigin(req)));
    if (action === 'intake_helpers_stop')
      return res.status(200).json({ ok: true, removed: await stopIntakeHelpers(await getIntake(req.body?.id)) });
    if (action === 'delete_intake') return res.status(200).json(await deleteIntake(req.body?.id));
    if (action === 'confirm_account' && userId) return res.status(200).json(await confirmAccount(userId));
    if (action === 'delete_account' && userId) return res.status(200).json(await deleteAccount(userId, user));
    return res.status(400).json({ error: 'Onbekende actie.' });
  } catch (error) {
    console.error('Admin', action, error);
    return res.status(error.status || 500).json({ error: error.message || 'Er ging iets mis.' });
  }
}
