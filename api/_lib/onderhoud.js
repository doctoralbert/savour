// Nachtelijk onderhoud (Vercel Cron → /api/admin?taak=onderhoud, zie vercel.json → crons; een eigen functie kan
// niet: het gratis Vercel-plan staat hooguit 12 serverfuncties toe): de database klein en de opslag netjes houden.
// supabase/2026-11-11-opslag-ontlasten.sql legt uit waarom.
// 1. Originele kladjes die nog als tekst in de database staan (recipe_sources.image) verhuizen naar de
//    privé-bucket recipe-sources. Pas als het bestand veilig in de opslag staat, gaat de tekst uit de database.
// 2. Geïmporteerde bestanden ouder dan 60 dagen gaan uit de opslag (de rij in import_uploads blijft).
// 3. Bestanden op de opruimlijst (storage_cleanup_queue: verwijderde recepten, kladjes en accounts) gaan weg.
// 4. Het dagrapport van Claude (daily_reports) per mail naar het contactadres van Savour. Ook als losse taak
//    (/api/admin?taak=rapport, 's avonds), zodat het rapport dezelfde avond binnenkomt. Onder elk rapport staat de
//    trend van Google en Bing (api/_lib/zoekmachines.js).
// 5. De cijfers van Google Search Console en Bing Webmaster Tools ophalen en bewaren (seo_daily, seo_items).
// 6. Herinneringsmail aan wie recepten in concept heeft of na een dag nog niets heeft (sendReminderMails).
// Alleen te starten door Vercel Cron of met de geheime sleutel (CRON_SECRET), nooit door gewone bezoekers.
import {
  hasServiceRole,
  select,
  insert,
  update,
  remove,
  rpc,
  listUsers,
  storageUpload,
  storageRemove
} from './supabase-admin.js';
import {
  sendMail,
  sendMailBatch,
  reminderMail,
  newsUnsubscribeUrl,
  SAVOUR_CONTACT,
  LOGIN_NAME_DOMAIN,
  mailable
} from './mail.js';
import { fetchSearchStats, searchTrendText } from './zoekmachines.js';

// Het rapport gaat naar het eigen contactadres van Savour (mail.js).
const REPORT_TO = SAVOUR_CONTACT;

const KEEP_UPLOADS_DAYS = 60;
// Ruim binnen de tijdslimiet van 300 seconden blijven; wat niet lukt, gaat de volgende nacht verder.
const TIME_BUDGET_MS = 240000;

function authorized(req) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const header = String(req.headers?.authorization || '');
  const key = String(req.query?.key || '');
  return header === `Bearer ${secret}` || key === secret;
}

// "data:image/jpeg;base64,...." → bytes en soort bestand.
function decodeDataUrl(dataUrl) {
  const m = String(dataUrl || '').match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/s);
  if (!m) return null;
  return { type: m[1], bytes: Buffer.from(m[2], 'base64') };
}

async function moveRecipeSources(deadline) {
  const out = { moved: 0, failed: 0, left: 0 };
  // Wat vannacht niet lukte, niet nog eens proberen (blijft gewoon in de database staan).
  const skip = new Set();
  while (Date.now() < deadline) {
    const notSkipped = skip.size ? `&recipe_id=not.in.(${[...skip].join(',')})` : '';
    const rows = await select(
      'recipe_sources',
      `select=recipe_id,user_id,image&image=not.is.null&image_path=is.null${notSkipped}&order=created_at.asc&limit=5`
    );
    if (!rows?.length) break;
    for (const row of rows) {
      if (Date.now() >= deadline) break;
      const file = decodeDataUrl(row.image);
      if (!file || !file.bytes.length) {
        skip.add(row.recipe_id);
        out.failed++;
        continue;
      }
      const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
      const path = `${row.user_id}/${row.recipe_id}.${ext}`;
      try {
        await storageUpload('recipe-sources', path, file.bytes, file.type, { upsert: true });
        // Alleen als de rij nog precies zo is: anders laten staan en volgende keer opnieuw.
        await update('recipe_sources', `recipe_id=eq.${row.recipe_id}&image_path=is.null`, {
          image_path: path,
          image: null
        });
        out.moved++;
      } catch (error) {
        console.error('Kladje verhuizen mislukt', row.recipe_id, error.message);
        skip.add(row.recipe_id);
        out.failed++;
      }
    }
  }
  const left = await select('recipe_sources', 'select=recipe_id&image=not.is.null&image_path=is.null&limit=1000');
  out.left = left?.length || 0;
  return out;
}

async function expireUploads() {
  const before = new Date(Date.now() - KEEP_UPLOADS_DAYS * 86400000).toISOString();
  const rows = await select(
    'import_uploads',
    `select=id,storage_path&storage_path=not.is.null&created_at=lt.${before}&limit=500`
  );
  if (!rows?.length) return { removed: 0 };
  await storageRemove(
    'import-uploads',
    rows.map(r => r.storage_path)
  );
  for (const r of rows)
    await update('import_uploads', `id=eq.${r.id}`, {
      storage_path: null,
      note: `Origineel na ${KEEP_UPLOADS_DAYS} dagen weggehaald.`,
      updated_at: new Date().toISOString()
    });
  return { removed: rows.length };
}

async function emptyCleanupQueue() {
  const rows = await select('storage_cleanup_queue', 'select=id,bucket,path&order=id.asc&limit=1000');
  if (!rows?.length) return { removed: 0 };
  const byBucket = new Map();
  for (const r of rows) byBucket.set(r.bucket, [...(byBucket.get(r.bucket) || []), r]);
  let removed = 0;
  for (const [bucket, list] of byBucket) {
    try {
      await storageRemove(
        bucket,
        list.map(r => r.path)
      );
      await remove('storage_cleanup_queue', `id=in.(${list.map(r => r.id).join(',')})`);
      removed += list.length;
    } catch (error) {
      console.error('Opruimen mislukt', bucket, error.message);
    }
  }
  return { removed };
}

// Dagrapporten van Claude die nog niet gemaild zijn: elk als eigen mail, met de bevindingen en de opdracht voor Claude
// in een apart blok om te kopiëren. Lukt een mail niet, dan blijft het rapport staan voor de volgende keer.
const escHtml = s =>
  String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
async function sendDailyReports() {
  const rows =
    (await select(
      'daily_reports',
      'select=id,report_date,subject,body,prompt&sent_at=is.null&order=created_at&limit=5'
    ).catch(e => {
      // Tabel nog niet aangemaakt (supabase/2026-11-17-dagrapport.sql): niets te doen.
      if (/daily_reports/.test(e.message || '')) return [];
      throw e;
    })) || [];
  let sent = 0;
  // Vindbaarheid (Google en Bing): dezelfde korte trend onder elk rapport, als er cijfers zijn.
  const trend = rows.length ? await searchTrendText().catch(() => '') : '';
  for (const r of rows) {
    const trendHtml = trend
      ? `<h3 style="font-family:Georgia,serif;font-weight:500;margin:26px 0 8px">Vindbaarheid (Google en Bing)</h3><div style="white-space:pre-wrap;line-height:1.6">${escHtml(trend)}</div><p style="margin:8px 0 0;color:#5d6662;font-size:13px">Grafiek per land: savour.page/admin → Zoekmachines.</p>`
      : '';
    const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1d2422;max-width:720px"><h3 style="font-family:Georgia,serif;font-weight:500;margin:4px 0 8px">Wat er geconstateerd is</h3><div style="white-space:pre-wrap;line-height:1.6">${escHtml(r.body)}</div>${trendHtml}${
      r.prompt
        ? `<h3 style="font-family:Georgia,serif;font-weight:500;margin:26px 0 8px">Opdracht voor Claude</h3><p style="margin:0 0 8px;color:#5d6662">Kopieer dit blok en stuur het naar Claude (telefoon of computer) om het aan te pakken.</p><pre style="white-space:pre-wrap;background:#f4f1ea;border:1px solid #e2dccf;border-radius:8px;padding:14px;font-size:13px;line-height:1.5">${escHtml(r.prompt)}</pre>`
        : ''
    }</div>`;
    const text = `Wat er geconstateerd is\n\n${r.body}${trend ? `\n\nVindbaarheid (Google en Bing)\n\n${trend}` : ''}${r.prompt ? `\n\nOpdracht voor Claude (kopieer en stuur naar Claude):\n\n${r.prompt}` : ''}`;
    await sendMail({ to: REPORT_TO, subject: r.subject, html, text });
    await update('daily_reports', `id=eq.${r.id}`, { sent_at: new Date().toISOString() });
    sent++;
  }
  return { sent };
}

// ---- Herinneringsmail (supabase/2026-11-30-concept-recepten.sql) ----
// Wie een recept al 2 dagen als concept heeft staan, krijgt daar één keer een mail over (2026-12-13, op verzoek van de
// eigenaar): per persoon maar één keer ooit (2026-12-14), ook niet als er later nieuwe concepten bijkomen. Wie na een dag (account 1 tot 7 dagen oud) nog geen recept heeft,
// krijgt één keer een mail. Nooit aan wie zich heeft afgemeld (zelfde lijst als de nieuwsbrief) of een
// onbevestigd adres, en nooit aan medewerkers (zie isStaff). Stand in admin_settings 'reminder_mail_mode': 'aan' = naar de gebruiker; anders (standaard)
// testen: de mails gaan alleen naar het contactadres van Savour, met bovenaan voor wie ze bedoeld waren.
export const REMINDER_MODE_KEY = 'reminder_mail_mode';
const REMINDER_TEST_MAX = 5; // testmails per nacht, zodat het contactadres niet volloopt
const DAY = 86400000;

export async function reminderMode() {
  const rows = await select('admin_settings', `key=eq.${REMINDER_MODE_KEY}&select=value`).catch(() => []);
  return rows?.[0]?.value === 'aan' ? 'aan' : 'test';
}

function settingJsonList(rows) {
  try {
    const list = JSON.parse(rows?.[0]?.value || '[]');
    return Array.isArray(list) ? list.map(String) : [];
  } catch {
    return [];
  }
}

// Taal van de mail: wat de gebruiker in Savour koos (profiles.language), anders Engels buiten Nederland en België.
function reminderLanguage(profile) {
  if (['nl', 'en', 'de', 'es', 'fr'].includes(profile?.language)) return profile.language;
  return profile?.country && !['NL', 'BE'].includes(profile.country) ? 'en' : 'nl';
}

// Testaccounts (2026-12-14, op verzoek van de eigenaar: nooit een herinneringsmail): de beheerder zelf (heeft
// own_visitor_ids, zie ownVisitorIds in api/admin.js), elk account dat ooit inlogde op een apparaat van de beheerder
// (admin_settings 'account_devices' tegen own_visitor_ids), en wat in Beheer → Accounts als testaccount is gemarkeerd
// (admin_settings 'test_accounts').
export const TEST_ACCOUNTS_KEY = 'test_accounts';
export async function testAccountIds(users) {
  const [devices, marked] = await Promise.all([
    select('admin_settings', 'key=eq.account_devices&select=value')
      .then(rows => {
        try {
          const list = JSON.parse(rows?.[0]?.value || '[]');
          return Array.isArray(list) ? list : [];
        } catch {
          return [];
        }
      })
      .catch(() => []),
    select('admin_settings', `key=eq.${TEST_ACCOUNTS_KEY}&select=value`)
      .then(settingJsonList)
      .catch(() => [])
  ]);
  const admins = (users || []).filter(u => Array.isArray(u.app_metadata?.own_visitor_ids));
  const own = new Set(admins.flatMap(u => u.app_metadata.own_visitor_ids));
  const ids = new Set([...admins.map(u => u.id), ...marked]);
  for (const d of devices) if (d?.u && own.has(d.v)) ids.add(d.u);
  return ids;
}

// Wie nu een herinnering moet krijgen (zonder te versturen). Ook gebruikt voor het voorbeeld in /admin.
export async function reminderCandidates(mode) {
  const sentRows = await select(
    'reminder_mails',
    `select=user_id,kind,sent_at,test&test=eq.${mode === 'test'}&order=sent_at.desc&limit=20000`
  );
  const [users, profiles, optout, concepts, stats, members, maps, newsSent] = await Promise.all([
    listUsers(),
    select('profiles', 'select=id,name,language,country'),
    select('admin_settings', 'key=eq.newsletter_optout&select=value').then(settingJsonList),
    select('recipes', 'select=user_id,created_at&status=eq.concept&order=created_at.desc&limit=50000'),
    rpc('savour_admin_user_stats', {}),
    select('shared_map_members', 'select=shared_map_id,user_id&limit=50000').catch(() => []),
    select('shared_maps', 'select=id,owner_id&limit=50000').catch(() => []),
    select('admin_settings', 'key=eq.newsletter_sent&select=value').catch(() => [])
  ]);
  // Wie de afgelopen 7 dagen een nieuwsbrief kreeg, krijgt geen herinnering erachteraan (2026-12-14): nooit twee mails
  // van Savour vlak na elkaar.
  const recentNews = new Set();
  try {
    for (const n of JSON.parse(newsSent?.[0]?.value || '[]'))
      if (Date.now() - Date.parse(n.date) < 7 * DAY) for (const id of n.to || []) recentNews.add(id);
  } catch {
    // geen lijst: niets overslaan
  }
  const off = new Set(optout);
  // Medewerkers krijgen geen herinneringen (2026-12-13, op verzoek van de eigenaar): accounts die een eigenaar voor zijn
  // keukenteam aanmaakte (app_metadata.created_by / werkvloer_team, of een inlognaam), en leden van andermans
  // keukenteam: zij werken met de recepten van de zaak.
  const ownerOf = new Map((maps || []).map(m => [m.id, m.owner_id]));
  const teamMember = new Set(
    (members || []).filter(m => ownerOf.get(m.shared_map_id) !== m.user_id).map(m => m.user_id)
  );
  const testIds = await testAccountIds(users);
  // Werkvloer en testaccounts nooit (2026-12-14): ook een account met alleen een inlognaam (login_name).
  const isStaff = u =>
    testIds.has(u.id) ||
    Boolean(u.app_metadata?.created_by || u.app_metadata?.werkvloer_team || u.app_metadata?.login_name) ||
    String(u.email || '')
      .toLowerCase()
      .endsWith(`@${LOGIN_NAME_DOMAIN}`) ||
    teamMember.has(u.id);
  const profileOf = new Map((profiles || []).map(p => [p.id, p]));
  const recipeCount = new Map((stats || []).map(s => [s.user_id, Number(s.recipes || 0)]));
  const lastSent = new Map();
  for (const r of sentRows || []) {
    const key = `${r.user_id}:${r.kind}`;
    if (!lastSent.has(key)) lastSent.set(key, new Date(r.sent_at).getTime());
  }
  const conceptsOf = new Map();
  for (const c of concepts || []) conceptsOf.set(c.user_id, [...(conceptsOf.get(c.user_id) || []), c]);
  const now = Date.now();
  const out = [];
  for (const u of users) {
    if (!u.email || !(u.email_confirmed_at || u.confirmed_at) || off.has(u.id) || isStaff(u)) continue;
    // Hard maximum (2026-12-14, op verzoek van de eigenaar): per persoon ooit maar één herinneringsmail, welke soort
    // ook. Wie er al een kreeg, krijgt er nooit meer een.
    if (lastSent.has(`${u.id}:concept`) || lastSent.has(`${u.id}:eerste-recepten`)) continue;
    if (recentNews.has(u.id)) continue;
    const profile = profileOf.get(u.id) || {};
    const person = {
      id: u.id,
      email: u.email,
      name: profile.name || u.user_metadata?.name || '',
      lang: reminderLanguage(profile)
    };
    const mine = conceptsOf.get(u.id) || [];
    const old = mine.filter(c => now - new Date(c.created_at).getTime() > 2 * DAY);
    // Eenmalig (2026-12-14, op verzoek van de eigenaar): wie al een conceptmail kreeg, krijgt er nooit nog een, ook
    // niet bij nieuwe concepten. Alleen concepten ouder dan 2 dagen en niet ouder dan 30 dagen tellen.
    const freshSeries =
      !lastSent.has(`${u.id}:concept`) && old.some(c => now - new Date(c.created_at).getTime() < 30 * DAY);
    if (freshSeries) {
      out.push({ ...person, kind: 'concept', count: mine.length });
      continue;
    }
    const age = now - new Date(u.created_at).getTime();
    if (
      age > DAY &&
      age < 7 * DAY &&
      !recipeCount.get(u.id) &&
      !mine.length &&
      !lastSent.has(`${u.id}:eerste-recepten`)
    )
      out.push({ ...person, kind: 'eerste-recepten', count: 0 });
  }
  return out;
}

async function sendReminderMails() {
  const mode = await reminderMode();
  let list;
  try {
    list = await reminderCandidates(mode);
  } catch (e) {
    // SQL nog niet uitgevoerd (tabel reminder_mails of kolom recipes.status ontbreekt): niets te doen.
    if (/reminder_mails|status/.test(e.message || '')) return { skipped: 'SQL concept-recepten nog niet uitgevoerd' };
    throw e;
  }
  const test = mode !== 'aan';
  // Alleen echte adressen (geen medewerkers met inlognaam). Fout tot 2026-12-14: sendMailBatch liet die stil weg,
  // waardoor de telling verschoof, de verkeerde mensen als "verstuurd" werden vastgelegd en anderen de volgende
  // nacht dezelfde mail nog eens kregen.
  list = list.filter(p => mailable(p.email));
  if (test) list = list.slice(0, REMINDER_TEST_MAX);
  if (!list.length) return { mode, sent: 0 };
  // Eerst vastleggen, dan versturen: gaat het versturen mis, dan liever geen mail dan twee keer dezelfde.
  for (const p of list) await insert('reminder_mails', { user_id: p.id, kind: p.kind, recipes: p.count || null, test });
  const mails = list.map(p => {
    const unsubscribeUrl = newsUnsubscribeUrl(p.id, p.lang);
    return {
      to: test ? SAVOUR_CONTACT : p.email,
      ...reminderMail({
        kind: p.kind,
        name: p.name,
        count: p.count,
        lang: p.lang,
        unsubscribeUrl,
        intendedFor: test ? `${p.name || 'naamloos'} <${p.email}> (${p.lang})` : ''
      }),
      headers: { 'List-Unsubscribe': `<${unsubscribeUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' }
    };
  });
  const sent = await sendMailBatch(mails);
  return { mode, sent, concept: list.filter(p => p.kind === 'concept').length };
}

export async function runMaintenance(req, res) {
  if (!authorized(req)) return res.status(401).json({ error: 'Niet toegestaan.' });
  if (!hasServiceRole()) return res.status(500).json({ error: 'Serversleutel ontbreekt.' });
  const deadline = Date.now() + TIME_BUDGET_MS;
  const result = {};
  const jobs =
    req.query?.taak === 'rapport'
      ? [['dagrapport', () => sendDailyReports()]]
      : [
          ['opruimlijst', () => emptyCleanupQueue()],
          ['importbestanden', () => expireUploads()],
          ['kladjes', () => moveRecipeSources(deadline)],
          ['zoekmachines', () => fetchSearchStats()],
          ['herinneringen', () => sendReminderMails()],
          // Wat 's avonds niet verstuurd kon worden, gaat 's nachts alsnog.
          ['dagrapport', () => sendDailyReports()]
        ];
  for (const [name, job] of jobs) {
    try {
      result[name] = await job();
    } catch (error) {
      console.error('Onderhoud', name, error);
      result[name] = { error: error.message };
    }
  }
  console.log('Onderhoud klaar', JSON.stringify(result));
  return res.status(200).json(result);
}
