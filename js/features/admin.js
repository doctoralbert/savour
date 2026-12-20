// Beheeromgeving op /admin: inloggen als beheerder en het dashboard met cijfers.

function adminSetVisible(id, show) {
  const el = $(id);
  if (el) el.style.display = show ? '' : 'none';
}

function adminEscape(v) {
  return String(v ?? '').replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
}

function adminDevice(ua) {
  ua = String(ua || '');
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iPhone / iPad';
  if (/Android/i.test(ua)) return 'Android';
  if (/Macintosh/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'Windows';
  return 'Overig';
}

// Vlaggetje bij een landcode (js/country.js schat het land uit de tijdzone). Afbeelding, want Windows toont
// geen vlag-emoji. Onbekend: een streepje.
const adminCountryNames = (() => {
  try {
    return new Intl.DisplayNames(['nl'], { type: 'region' });
  } catch (_) {
    return null;
  }
})();
function adminFlag(code) {
  const cc = String(code || '').toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return '<span class="admin-flag-none" title="Land onbekend">–</span>';
  const name = adminCountryNames?.of(cc) || cc;
  return `<img class="admin-flag" src="https://flagcdn.com/w20/${cc.toLowerCase()}.png" width="20" height="15" alt="${adminEscape(cc)}" title="${adminEscape(name)}" loading="lazy">`;
}

function adminFormatDate(v) {
  if (!v) return '—';
  try {
    return new Intl.DateTimeFormat('nl-NL', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(v));
  } catch {
    return '—';
  }
}

function adminSessionExpired() {
  // Alleen op /admin; in de app regelt appSessionExpired (js/features/auth.js) het.
  if (!IS_ADMIN_PATH) return appSessionExpired();
  adminRenderLogin();
  const err = $('adminLoginError');
  if (err) err.textContent = 'Je sessie is verlopen. Log opnieuw in.';
}

// Licht of donker beheer (knop onderin het menu). Bewaard in deze browser; standaard licht.
function adminApplyTheme() {
  let dark = false;
  try {
    dark = localStorage.getItem('savour_admin_theme') === 'dark';
  } catch (_) {}
  $('adminShell')?.classList.toggle('admin-dark', dark);
  document.querySelectorAll('[data-admin-theme]').forEach(b => {
    b.innerHTML = adminIcon(dark ? 'sun' : 'moon');
    b.title = dark ? 'Licht' : 'Donker';
  });
}

// Lijniconen van het beheer (zelfde stijl als het menu in index.html): dun, afgerond, in de tekstkleur.
const ADMIN_ICONS = {
  refresh:
    '<path d="M19.5 11A7.5 7.5 0 0 0 6 6.6L4.5 8"/><path d="M4.5 3.8V8h4.2"/><path d="M4.5 13A7.5 7.5 0 0 0 18 17.4l1.5-1.4"/><path d="M19.5 20.2V16h-4.2"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  belloff:
    '<path d="M6 16v-5a6 6 0 0 1 9.6-4.8M18 11v5l1.5 2H8"/><path d="M10 20.5a2 2 0 0 0 4 0"/><path d="M4 4l16 16"/>',
  moon: '<path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a7 7 0 1 0 10 10z"/>',
  sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"/>'
};
const adminIcon = name =>
  `<svg class="a-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ADMIN_ICONS[name] || ''}</svg>`;

// Pop-upmeldingen op dit apparaat (api/_lib/push.js): nieuwe mail of bericht, nieuwe gebruiker, nieuwe betalende
// gebruiker. Op een iPhone werkt dit alleen als het beheer op het beginscherm staat (Deel → Zet op beginscherm).
function adminPushSupported() {
  return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}

async function adminPushCurrent() {
  if (!adminPushSupported()) return null;
  const reg = await navigator.serviceWorker.getRegistration('/');
  return (await reg?.pushManager.getSubscription()) || null;
}

async function adminPushLabel() {
  const on = !!(await adminPushCurrent().catch(() => null)) && Notification.permission === 'granted';
  document.querySelectorAll('[data-admin-push]').forEach(b => {
    b.innerHTML = adminIcon(on ? 'bell' : 'belloff');
    b.title = on ? 'Meldingen staan aan op dit apparaat' : 'Meldingen staan uit';
    b.classList.toggle('is-on', on);
  });
}

const adminPushKey = b64 => {
  const pad = '='.repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, c => c.charCodeAt(0));
};

async function adminPushToggle() {
  if (!adminPushSupported()) {
    const ios = /iPhone|iPad/i.test(navigator.userAgent);
    return alertAdmin(
      ios
        ? 'Op een iPhone werken meldingen alleen vanuit de app op je beginscherm. Open savour.page/admin in Safari, tik op Deel → Zet op beginscherm, open het beheer vanaf het beginscherm en tik dan op 🔔.'
        : 'Deze browser kan geen meldingen tonen.'
    );
  }
  try {
    const current = await adminPushCurrent();
    if (current && Notification.permission === 'granted') {
      if (!(await askConfirm('Meldingen op dit apparaat uitzetten?', { confirmLabel: 'Uitzetten' }))) return;
      await adminApi('push_unsubscribe', { endpoint: current.endpoint }).catch(() => {});
      await current.unsubscribe();
      toast('Meldingen staan uit op dit apparaat');
      return adminPushLabel();
    }
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      alertAdmin(
        'Meldingen zijn geweigerd. Zet ze aan in de instellingen van je browser of telefoon voor savour.page.'
      );
      return adminPushLabel();
    }
    const reg =
      (await navigator.serviceWorker.getRegistration('/')) || (await navigator.serviceWorker.register('/sw.js'));
    await navigator.serviceWorker.ready;
    const { key } = await adminApi('push_key');
    const sub =
      current || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: adminPushKey(key) }));
    const device = /iPhone|iPad/i.test(navigator.userAgent)
      ? 'iPhone'
      : /Android/i.test(navigator.userAgent)
        ? 'Android'
        : 'Computer';
    await adminApi('push_subscribe', { subscription: sub.toJSON(), device });
    await adminApi('push_test');
    toast('Meldingen staan aan: nieuwe mail, nieuwe gebruiker en nieuwe betalende gebruiker');
  } catch (e) {
    alertAdmin('Meldingen aanzetten lukte niet: ' + (e?.message || e));
  }
  adminPushLabel();
}

function adminToggleTheme() {
  const dark = !$('adminShell')?.classList.contains('admin-dark');
  try {
    localStorage.setItem('savour_admin_theme', dark ? 'dark' : 'light');
  } catch (_) {}
  adminApplyTheme();
  // Grafieken opnieuw tekenen met de kleuren van het nieuwe thema.
  requestAnimationFrame(renderAdminHomeChart);
}

function adminRenderLogin() {
  adminApplyTheme();
  document.body.classList.remove('auth-booting');
  adminSetVisible('landingView', false);
  adminSetVisible('appShell', false);
  adminSetVisible('publicInfoShell', false);
  adminSetVisible('publicRecipeShell', false);
  adminSetVisible('publicInviteShell', false);
  adminSetVisible('adminShell', true);
  adminSetVisible('adminLoginView', true);
  adminSetVisible('adminDashboardView', false);
}

// Beheerder volgens de database (is_savour_admin) of volgens de server (ADMIN_EMAILS in Vercel).
async function adminIsAllowed() {
  const { data, error } = await supabaseClient.rpc('is_savour_admin');
  if (!error && data === true) return true;
  try {
    return !!(await adminApi('whoami')).admin;
  } catch {
    return false;
  }
}

// Na een tijd niets doen (laptop in slaap) is de inlog-sleutel verlopen: dan één keer verversen en opnieuw proberen.
async function adminApi(action, body = {}, retried = false) {
  const { data } = await supabaseClient.auth.getSession();
  const token = data?.session?.access_token;
  const response = await fetch('/api/admin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token || ''}` },
    body: JSON.stringify({ action, ...body })
  });
  const result = await response.json().catch(() => ({}));
  if (response.status === 401 && !retried) {
    const { error } = await supabaseClient.auth.refreshSession();
    if (!error) return adminApi(action, body, true);
  }
  // Sessie echt verlopen (verversen lukte niet). Op /admin: het inlogscherm van admin. In de app (de controle
  // voor de knop Admin): naar de homepage met het inlogvenster, nooit het admin-scherm over de app heen.
  if (response.status === 401) {
    if (IS_ADMIN_PATH) adminSessionExpired();
    else appSessionExpired();
    throw Object.assign(new Error('Sessie verlopen. Log opnieuw in.'), { expired: true });
  }
  if (!response.ok) throw new Error(result.error || 'Er ging iets mis.');
  return result;
}

async function adminLogin() {
  const email = ($('adminEmail')?.value || '').trim().toLowerCase();
  const password = $('adminPassword')?.value || '';
  const err = $('adminLoginError');
  if (err) err.textContent = '';
  if (!email || !password) {
    if (err) err.textContent = 'Vul je e-mailadres en wachtwoord in.';
    return;
  }
  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) {
    if (err) err.textContent = 'Inloggen mislukt. Controleer je gegevens.';
    return;
  }
  const allowed = await adminIsAllowed();
  if (!allowed) {
    await supabaseClient.auth.signOut();
    if (err) err.textContent = 'Dit account heeft geen beheerdersrechten.';
    return;
  }
  sessionStorage.setItem('savour_admin_session', '1');
  adminShowDashboard(data.user);
}

// Tabbladen: Overzicht, Bezoekers, Accounts, Referral, Inladen, Berichten, Fouten, Advertenties. De keuze blijft bewaard tijdens het bezoek.
// Beheer v3 (14 december 2026): menu links, samengevoegde tabbladen. Een oud tabblad (bijv. 'ai' uit een knop bij
// Acties) opent zijn groep en springt naar dat onderdeel.
const ADMIN_TAB_GROUP = {
  nieuwsbrief: 'groei',
  referral: 'groei',
  leads: 'groei',
  bezoekers: 'website',
  rondleiding: 'website',
  paginas: 'website',
  zoekmachines: 'website',
  advertenties: 'financien',
  lezer: 'import',
  ingredienten: 'import',
  ai: 'import'
};
const ADMIN_TAB_HEAD = {
  overzicht: ['OVERZICHT', 'Welkom terug', 'Vandaag, deze maand en wat er op je wacht.'],
  accounts: ['KLANTEN', 'Accounts', 'Wie Savour gebruikt, met abonnement en activiteit.'],
  keukenteams: ['KLANTEN', 'Keukenteams', 'Alle keukenteams en hoe ze Savour gebruiken.'],
  groei: ['GROEI', 'Groei', 'Rondleiding, nieuwsbrief en collega’s die collega’s uitnodigen.'],
  website: ['GROEI', 'Website', 'Bezoekers, pagina’s en zoekmachines.'],
  financien: ['GELD', 'Financiën', 'Omzet, kosten en AdSense.'],
  berichten: ['INBOX', 'Berichten', 'Mailbox: postvak, verzonden, concepten en prullenbak.'],
  inladen: ['INBOX', 'Import service', 'Aanvragen en aanleveringen.'],
  fouten: ['INBOX', 'Fouten', 'Fouten in de app, gegroepeerd.'],
  import: ['INHOUD', 'Import & AI', 'Savour-lezer, ingrediëntenlijst en AI-gebruik.']
};

function showAdminTab(tab) {
  const part = ADMIN_TAB_GROUP[tab] ? tab : null;
  if (part) tab = ADMIN_TAB_GROUP[tab];
  const tabs = [...document.querySelectorAll('.admin-tab')].map(t => t.dataset.adminTab);
  if (!tabs.includes(tab)) tab = 'overzicht';
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.toggle('is-on', t.dataset.adminTab === tab));
  document.querySelectorAll('.admin-tabs button').forEach(b => b.classList.toggle('is-on', b.dataset.adminTab === tab));
  const [kicker, title, lead] = ADMIN_TAB_HEAD[tab] || ADMIN_TAB_HEAD.overzicht;
  if ($('adminHeadKicker')) $('adminHeadKicker').textContent = kicker;
  if ($('adminHeadTitle')) $('adminHeadTitle').textContent = title;
  if ($('adminHeadLead')) $('adminHeadLead').textContent = lead;
  // Op telefoon schuift het menu opzij: het gekozen tabblad in beeld.
  document
    .querySelector(`.admin-tabs button[data-admin-tab="${tab}"]`)
    ?.scrollIntoView({ block: 'nearest', inline: 'center' });
  if (tab === 'groei') {
    if (!adminNews) loadAdminNewsletter();
    loadAdminLeads();
  }
  if (tab === 'keukenteams') loadAdminTeams();
  if (tab === 'import') {
    if (!adminIngredients) loadAdminIngredients();
    loadAdminSharedPrices();
    loadAdminAi();
    loadAdminImports();
    loadAdminReader();
  }
  if (tab === 'website') {
    loadAdminTourStats();
    loadAdminSearch();
    loadAdminPages();
    // Op de echte breedte tekenen: een verborgen tabblad heeft geen breedte.
    if (adminDashData.days) requestAnimationFrame(renderAdminVisitorPeriod);
  }
  if (part) requestAnimationFrame(() => adminJump(part));
  else window.scrollTo({ top: 0 });
  try {
    sessionStorage.setItem('savour_admin_tab', tab);
  } catch (_) {}
}

// Binnen een samengevoegd tabblad naar een onderdeel springen (knoppen bovenaan, of vanuit Acties).
function adminJump(part) {
  $(`adminPart-${part}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Het getal bij Import & AI in het menu: alles wat bij de Savour-lezer, ingrediënten en AI-gebruik openstaat.
function adminSyncGroupBadges() {
  const group = $('adminImportGroupBadge');
  if (!group) return;
  const n = ['adminReaderBadge', 'adminIngredientBadge', 'adminAiBadge']
    .map(id => $(id))
    .filter(b => b && !b.hidden)
    .reduce((sum, b) => sum + (Number(b.textContent) || 0), 0);
  group.hidden = !n;
  group.textContent = n || '';
}

// ---- Rondleiding: zaken die hun naam invulden (api/admin.js → tourLeads, supabase/2026-12-14-rondleiding-leads.sql) ----
let adminLeads = null;
async function loadAdminLeads() {
  try {
    adminLeads = await adminApi('tour_leads');
  } catch (error) {
    if (error.expired) return;
    adminLeads = { ready: false, error: error.message };
  }
  renderAdminLeads();
  renderAdminHomeActions();
}

// ---- Rondleiding volgen (Beheer → Website → Rondleiding, api/admin.js → tourStats) ----
// Hoeveel bezoekers de rondleiding openden, startten, elk hoofdstuk bereikten en uitkeken, per taal, met de laatste
// bezoekers. De hoofdstukken en hun namen komen uit rondleiding/stappen.json. Alleen anonieme bezoek-ids.
let adminTour = null;
let adminTourDays = 30;
async function loadAdminTourStats(days) {
  if (days) adminTourDays = days;
  const host = $('adminTourBody');
  if (!host) return;
  try {
    const [stats, steps] = await Promise.all([
      adminApi('tour_stats', { days: adminTourDays, own_visitor: adminOwnVisitorId() }),
      adminTour?.steps
        ? Promise.resolve(adminTour.steps)
        : fetch('/rondleiding/stappen.json')
            .then(r => r.json())
            .catch(() => null)
    ]);
    adminTour = { ...stats, steps };
    if (!adminLeads) await loadAdminLeads();
    renderAdminTourStats();
  } catch (e) {
    if (!e.expired)
      host.innerHTML = `<p class="admin-note">Rondleiding kon niet worden geladen: ${adminEscape(e.message)}</p>`;
  }
}

function renderAdminTourStats() {
  const host = $('adminTourBody');
  const d = adminTour;
  if (!host || !d) return;
  const visits = d.visits || [];
  const reached = part => new Set(visits.filter(v => part === '*' || v.part === part).map(v => v.v)).size;
  const opened = reached('*');
  const pct = n => (opened ? `${Math.round((n / opened) * 100)}%` : '–');
  const chapters = (d.steps?.hoofdstukken || []).filter(h => h.stappen?.length);
  const since = Date.now() - d.days * 86400000;
  const names = (adminLeads?.leads || []).filter(l => new Date(l.first_seen).getTime() > since).length;
  const tile = (label, value, sub) =>
    `<div class="admin-stat"><div class="label">${adminEscape(label)}</div><div class="value">${adminEscape(value)}</div><div class="sub">${adminEscape(sub)}</div></div>`;
  const funnel = [
    ['Geopend', opened],
    ['Gestart', reached('start')],
    ...chapters.map(h => [h.nl?.titel || h.id, reached(h.id)]),
    ['Uitgekeken', reached('einde')]
  ];
  const bar = (label, n) =>
    `<div class="home-bar"><span class="home-bar-label">${adminEscape(label)}</span><i><b style="width:${opened ? Math.round((n / opened) * 100) : 0}%"></b></i><strong>${adminEscape(n)}<small> ${pct(n)}</small></strong></div>`;
  const langName = { nl: 'Nederlands', en: 'Engels', de: 'Duits', es: 'Spaans', fr: 'Frans' };
  const perLang = Object.keys(langName)
    .map(l => [l, new Set(visits.filter(v => v.lang === l).map(v => v.v)).size])
    .filter(x => x[1]);
  // Per bezoeker: wanneer, waarvandaan, welke taal en hoe ver hij kwam.
  const order = ['open', 'start', ...chapters.map(h => h.id), 'einde'];
  const people = new Map();
  for (const v of visits) {
    const p = people.get(v.v) || { last: v.at, lang: v.lang, country: v.country, far: 0 };
    if (v.at > p.last) p.last = v.at;
    p.far = Math.max(p.far, order.indexOf(v.part));
    p.country = p.country || v.country;
    people.set(v.v, p);
  }
  const farLabel = i =>
    i <= 0 ? 'Alleen geopend' : i === 1 ? 'Gestart' : order[i] === 'einde' ? 'Uitgekeken' : funnel[i]?.[0] || order[i];
  const recent = [...people.values()]
    .sort((a, b) => (a.last < b.last ? 1 : -1))
    .slice(0, 15)
    .map(
      p =>
        `<tr><td>${adminFormatDate(p.last)}</td><td>${adminFlag(p.country)} ${adminEscape(p.country ? adminCountryNames?.of(p.country) || p.country : 'Onbekend')}</td><td>${adminEscape(langName[p.lang] || p.lang)}</td><td>${p.far === order.length - 1 ? '<span class="admin-badge gift">Uitgekeken</span>' : adminEscape(farLabel(p.far))}</td></tr>`
    )
    .join('');
  host.innerHTML = `<div class="admin-stats-grid">
      ${tile('Geopend', opened, `bezoekers, laatste ${d.days} dagen`)}
      ${tile('Gestart', reached('start'), `${pct(reached('start'))} van wie opende`)}
      ${tile('Uitgekeken', reached('einde'), `${pct(reached('einde'))} kwam tot het einde`)}
      ${tile('Naam ingevuld', names, 'zaken bij Groei → Rondleiding')}
    </div>
    <h3 class="admin-subhead">Hoe ver komen bezoekers</h3>
    ${opened ? `<div class="home-bars">${funnel.map(([l, n]) => bar(l, n)).join('')}</div>` : '<p class="admin-note">Nog niemand heeft de rondleiding geopend in deze periode.</p>'}
    ${perLang.length ? `<h3 class="admin-subhead">Per taal</h3><div class="home-bars">${perLang.map(([l, n]) => bar(langName[l], n)).join('')}</div>` : ''}
    <h3 class="admin-subhead">Laatste bezoekers van de rondleiding</h3>
    <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Laatst</th><th>Land</th><th>Taal</th><th>Kwam tot</th></tr></thead><tbody>${recent || '<tr><td colspan="4">Nog geen bezoekers.</td></tr>'}</tbody></table></div>
    <p class="admin-footnote">Anoniem geteld met de gewone bezoektelling: openen, starten, elk hoofdstuk en het einde. Je eigen apparaten en robots tellen niet mee. De naam van een zaak wordt nooit aan een bezoek gekoppeld.</p>`;
}

// Nieuwe zaken in de laatste 24 uur (voor Acties op het overzicht).
function adminLeadsNew() {
  const since = Date.now() - 86400000;
  return (adminLeads?.leads || []).filter(l => new Date(l.first_seen).getTime() > since);
}

function renderAdminLeads() {
  const host = $('adminLeadsBody');
  const d = adminLeads;
  if (!host || !d) return;
  if (!d.ready) {
    host.innerHTML = `<p class="admin-note">${adminEscape(d.error || 'Laden mislukt.')}</p>`;
    return;
  }
  const lang = { nl: 'Nederlands', en: 'Engels', de: 'Duits', es: 'Spaans', fr: 'Frans' };
  const fresh = new Set(adminLeadsNew());
  if ($('adminLeadsCount'))
    $('adminLeadsCount').textContent =
      `${d.leads.length} ${d.leads.length === 1 ? 'zaak' : 'zaken'} · ${fresh.size} nieuw vandaag`;
  const rows = d.leads
    .map(
      l =>
        `<tr><td><b>${adminEscape(l.name)}</b>${fresh.has(l) ? ' <span class="admin-badge gift">nieuw</span>' : ''}</td><td>${adminEscape(lang[l.lang] || l.lang || '–')}</td><td>${adminEscape(l.opens)}</td><td>${adminFormatDate(l.first_seen)}</td><td>${adminFormatDate(l.last_seen)}</td></tr>`
    )
    .join('');
  host.innerHTML = rows
    ? `<div class="admin-table-wrap" style="max-height:520px;overflow-y:auto"><table class="admin-table"><thead><tr><th>Zaak</th><th>Taal</th><th>Keer geopend</th><th>Eerste keer</th><th>Laatst</th></tr></thead><tbody>${rows}</tbody></table></div>`
    : '<p class="admin-note">Nog geen zaken: zodra iemand de naam van zijn zaak invult, staat hij hier.</p>';
}

// ---- AdSense: inkomsten in het beheer (api/admin.js). Sleutels blijven op de server. ----

async function startAdsenseConnect() {
  const state = crypto.randomUUID();
  try {
    sessionStorage.setItem('savour_adsense_state', state);
    sessionStorage.setItem('savour_google_link', 'adsense');
    const { url } = await adminApi('adsense_auth_url', { state });
    location.href = url;
  } catch (error) {
    renderAdminAdsense({ state: 'error', message: error.message });
  }
}

// Terug van Google op /admin?code=...: alleen met dezelfde controlecode als waarmee we vertrokken. Dezelfde terugkeer
// dient AdSense en Search Console; savour_google_link zegt welke koppeling het was.
async function finishAdsenseConnect() {
  const q = new URLSearchParams(location.search);
  const state = q.get('state');
  if (!state) return;
  let expected = '';
  let link = 'adsense';
  try {
    expected = sessionStorage.getItem('savour_adsense_state') || '';
    link = sessionStorage.getItem('savour_google_link') || 'adsense';
    sessionStorage.removeItem('savour_adsense_state');
    sessionStorage.removeItem('savour_google_link');
  } catch (_) {}
  history.replaceState(null, '', '/admin');
  const search = link === 'search';
  showAdminTab(search ? 'zoekmachines' : 'advertenties');
  if (!q.get('code') || state !== expected) return;
  try {
    await adminApi(search ? 'search_connect' : 'adsense_connect', { code: q.get('code') });
    if (search) await fetchAdminSearchNow();
  } catch (error) {
    console.error(search ? 'Search Console koppelen mislukt' : 'AdSense koppelen mislukt', error);
  }
}

async function disconnectAdsense() {
  if (
    !(await askConfirm(
      'AdSense loskoppelen?\n\nDe advertenties blijven gewoon draaien; alleen de cijfers verdwijnen uit het beheer.',
      { confirmLabel: 'Loskoppelen', danger: true }
    ))
  )
    return;
  await adminApi('adsense_disconnect');
  loadAdminAdsense();
}

async function loadAdminAdsense() {
  if (!$('adminAdsenseBody')) return;
  try {
    renderAdminAdsense(await adminApi('adsense'));
  } catch (error) {
    if (!error.expired) renderAdminAdsense({ state: 'error', message: error.message });
  }
}

function renderAdminAdsense(r) {
  const host = $('adminAdsenseBody');
  const status = $('adminAdsenseStatus');
  if (!host) return;
  const money = v =>
    new Intl.NumberFormat('nl-NL', { style: 'currency', currency: r.currency || 'EUR' }).format(Number(v) || 0);
  const count = v => (Number(v) || 0).toLocaleString('nl-NL');
  if (r.state !== 'ok') {
    const texts = {
      setup: 'Zet eerst GOOGLE_ADSENSE_CLIENT_ID en GOOGLE_ADSENSE_CLIENT_SECRET in Vercel.',
      sql: 'Draai eerst supabase/2026-11-01-admin-settings.sql.',
      connect: r.expired
        ? 'De toegang is verlopen. Koppel AdSense opnieuw.'
        : 'Klaar om te koppelen met je Google-account.',
      error: r.message || 'AdSense kon niet worden geladen.'
    };
    if (status) status.textContent = 'Nog niet gekoppeld';
    host.innerHTML = `<p class="admin-note">${adminEscape(texts[r.state] || texts.error)}</p>${r.state === 'connect' ? '<button type="button" class="btn gold" onclick="startAdsenseConnect()">Koppel AdSense</button>' : ''}`;
    return;
  }
  if (status) status.textContent = 'Gekoppeld';
  const period = (label, p) =>
    `<div><span class="adsense-label">${label}</span><strong class="adsense-money">${adminEscape(money(p.ESTIMATED_EARNINGS))}</strong><small>${count(p.PAGE_VIEWS)} paginaweergaven · ${count(p.IMPRESSIONS)} vertoningen · ${count(p.CLICKS)} klikken</small></div>`;
  const table = (title, key, rows, show = x => x) =>
    rows?.length
      ? `<h3 class="adsense-title">${title}</h3><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>${title}</th><th>Deze maand</th><th>Weergaven</th><th>Vertoningen</th><th>Klikken</th></tr></thead><tbody>${rows
          .map(
            u =>
              `<tr><td>${adminEscape(show(u[key]))}</td><td>${adminEscape(money(u.ESTIMATED_EARNINGS))}</td><td>${count(u.PAGE_VIEWS)}</td><td>${count(u.IMPRESSIONS)}</td><td>${count(u.CLICKS)}</td></tr>`
          )
          .join('')}</tbody></table></div>`
      : '';
  const pagePath = url => String(url || '').replace(/^https?:\/\/(www\.)?savour\.page/, '') || '/';
  const earned = x => Number(x?.ESTIMATED_EARNINGS) || 0;
  const views = x => Number(x?.PAGE_VIEWS) || 0;
  const pages = (r.pages || []).slice().sort((a, b) => earned(b) - earned(a));
  const days = r.daily || [];
  const dayName = d => new Date(`${d}T12:00:00`).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' });

  // Leuke inzichten: alles berekend uit de cijfers van Google.
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const forecast = earned(r.month) + (earned(r.week) / 7) * (daysInMonth - now.getDate());
  const rpm = views(r.month) ? (earned(r.month) / views(r.month)) * 1000 : 0;
  const ctr = Number(r.month?.IMPRESSIONS) ? (Number(r.month.CLICKS) / Number(r.month.IMPRESSIONS)) * 100 : 0;
  const bestPage = pages[0] && earned(pages[0]) > 0 ? pages[0] : null;
  const bestRate = pages
    .filter(p => views(p) >= 20 && earned(p) > 0)
    .sort((a, b) => earned(b) / views(b) - earned(a) / views(a))[0];
  const bestDay = days.reduce((best, d) => (earned(d) > earned(best) ? d : best), null);
  const proEqual = earned(r.month) / 2.99;
  const insight = (label, value, note) =>
    `<div><span class="adsense-label">${label}</span><strong class="adsense-insight">${adminEscape(value)}</strong><small>${adminEscape(note)}</small></div>`;
  const insights = [
    insight(
      'Topverdiener',
      bestPage ? pagePath(bestPage.PAGE_URL) : 'Nog geen',
      bestPage ? `${money(earned(bestPage))} deze maand` : 'Zodra er inkomsten zijn'
    ),
    insight(
      'Beste tarief',
      bestRate ? pagePath(bestRate.PAGE_URL) : 'Nog geen',
      bestRate
        ? `${money((earned(bestRate) / views(bestRate)) * 1000)} per 1.000 weergaven`
        : 'Vanaf 20 weergaven per pagina'
    ),
    insight(
      'Beste dag',
      bestDay && earned(bestDay) > 0 ? dayName(bestDay.DATE) : 'Nog geen',
      bestDay && earned(bestDay) > 0 ? `${money(earned(bestDay))} in de laatste 30 dagen` : 'In de laatste 30 dagen'
    ),
    insight('Verwacht deze maand', money(forecast), 'Bij het tempo van de laatste 7 dagen'),
    insight(
      'Per 1.000 weergaven',
      money(rpm),
      `${ctr.toLocaleString('nl-NL', { maximumFractionDigits: 2 })}% klikt op een advertentie`
    ),
    insight(
      'Gelijk aan',
      `${proEqual.toLocaleString('nl-NL', { maximumFractionDigits: 1 })} Pro-abonnementen`,
      'Inkomsten deze maand gedeeld door €2,99'
    )
  ].join('');

  // Naar de uitbetaling: Google betaalt vanaf €70.
  const unpaid = Number(r.unpaid);
  const payout =
    r.unpaid !== null && r.unpaid !== undefined && Number.isFinite(unpaid)
      ? `<div class="adsense-payout"><div><b>${adminEscape(money(unpaid))}</b> van €70 tot je eerste uitbetaling</div><i><b style="width:${Math.min(100, (unpaid / 70) * 100)}%"></b></i></div>`
      : '';

  // Grafiek van de laatste 30 dagen.
  adminChartTips();
  const top = Math.max(...days.map(earned), 0);
  const chart = days.length
    ? `<h3 class="adsense-title">Laatste 30 dagen</h3><div class="adsense-chart" role="img" aria-label="Inkomsten per dag">${days
        .map(
          d =>
            `<span class="fin-hit" data-tip="${adminEscape(`${dayName(d.DATE)}: ${money(earned(d))}`)}"><i style="height:${top ? Math.max(2, (earned(d) / top) * 100) : 2}%"></i></span>`
        )
        .join('')}</div>`
    : '';

  // Waar het geld vandaan komt: blog per taal, website en app.
  const groupOf = url => {
    const path = pagePath(url);
    const lang = path.match(/^\/(en|de|es|fr)(\/|$)/)?.[1]?.toUpperCase() || 'NL';
    if (path === '/') return 'App en startpagina';
    return `${/\/blog(\/|$)/.test(path) ? 'Blog' : 'Website'} ${lang}`;
  };
  const groups = new Map();
  for (const p of r.pages || []) {
    const name = groupOf(p.PAGE_URL);
    const g = groups.get(name) || { GROUP: name, ESTIMATED_EARNINGS: 0, PAGE_VIEWS: 0, IMPRESSIONS: 0, CLICKS: 0 };
    for (const k of ['ESTIMATED_EARNINGS', 'PAGE_VIEWS', 'IMPRESSIONS', 'CLICKS']) g[k] += Number(p[k]) || 0;
    groups.set(name, g);
  }
  const grouped = [...groups.values()].sort((a, b) => earned(b) - earned(a));

  host.innerHTML = `<div class="admin-adsense-grid">${period('Vandaag', r.today)}${period('Laatste 7 dagen', r.week)}${period('Deze maand', r.month)}</div>${payout}<div class="admin-adsense-grid adsense-insights">${insights}</div>${chart}${table('Waar het geld vandaan komt', 'GROUP', grouped)}${table('Pagina', 'PAGE_URL', pages.slice(0, 25), pagePath)}${table('Advertentieblok', 'AD_UNIT_NAME', r.units)}${table('Land', 'COUNTRY_NAME', r.countries)}${table('Apparaat', 'PLATFORM_TYPE_NAME', r.devices)}<p class="admin-footnote">Geschatte inkomsten volgens Google. Alle schermen in de app staan samen onder <b>/</b>. <button type="button" class="btn-quiet" onclick="disconnectAdsense()">Loskoppelen</button></p>`;
}

async function adminShowDashboard(user) {
  adminApplyTheme();
  adminSetVisible('adminLoginView', false);
  adminSetVisible('adminDashboardView', true);
  let tab = 'overzicht';
  try {
    tab = sessionStorage.getItem('savour_admin_tab') || tab;
  } catch (_) {}
  showAdminTab(tab);
  if ($('adminSignedInAs')) $('adminSignedInAs').textContent = user?.email || '';
  await finishAdsenseConnect();
  await loadAdminDashboard();
}

async function adminForgotPassword() {
  const email = ($('adminEmail')?.value || '').trim().toLowerCase();
  const err = $('adminLoginError');
  if (err) err.textContent = '';
  if (!email) {
    if (err) err.textContent = 'Vul eerst je admin-e-mailadres in.';
    return;
  }
  try {
    const res = await fetch('/api/admin-reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Wachtwoord herstellen is mislukt.');
    if (err) err.textContent = 'Er is een herstel-link naar contact@savour.page gestuurd.';
  } catch (e) {
    console.error(e);
    if (err) err.textContent = e.message || 'Wachtwoord herstellen is mislukt.';
  }
}

async function adminLogout() {
  sessionStorage.removeItem('savour_admin_session');
  await supabaseClient.auth.signOut();
  adminRenderLogin();
}

// Cijfers bovenaan. Bezoekers komen van de server (api/admin.js, uit site_visits); accounts, recepten en mappen
// uit de databasefunctie get_savour_admin_dashboard. Beide vullen adminDashData aan.
let adminDashData = {};

function renderAdminStats() {
  const d = adminDashData;
  const box = rows =>
    rows
      .map(x => `<div class="traffic-box"><b>${adminEscape(x[1] ?? '—')}</b><span>${adminEscape(x[0])}</span></div>`)
      .join('');
  // Overzicht: echt nieuwe bezoekers (zonder vaste gebruikers, api/admin.js → visitorStats) en wat accounts doen.
  // Alle unieke bezoekers (ook vaste gebruikers) staan bij Bezoekers.
  const s = $('adminStats');
  if (s)
    s.innerHTML = [
      ['Nieuwe bezoekers vandaag', d.new_today, 'eerste bezoek, zonder vaste gebruikers'],
      [
        'Nieuwe bezoekers 7 dagen',
        d.new_week,
        d.new_signed_up_week ? `${d.new_signed_up_week} maakten een account` : 'laatste 7 dagen'
      ],
      ['Nieuwe bezoekers deze maand', d.new_month, 'deze kalendermaand'],
      ['Nieuwe accounts 7 dagen', d.new_accounts_week, `${d.accounts ?? '—'} accounts in totaal`],
      ['Gebruikers vandaag', d.active_today, 'accounts die Savour openden'],
      ['Nu actief', d.active_now, 'accounts, afgelopen 10 minuten'],
      ['Recepten', d.recipes, 'in alle bibliotheken'],
      ['Keukenteams', d.shared_maps, 'keukenteams']
    ]
      .map(
        x =>
          `<div class="admin-stat"><div class="label">${adminEscape(x[0])}</div><div class="value">${adminEscape(x[1] ?? '—')}</div><div class="sub">${adminEscape(x[2])}</div></div>`
      )
      .join('');
  if ($('adminTraffic'))
    $('adminTraffic').innerHTML = box([
      ['Vandaag', d.visits_today],
      ['Deze week', d.visits_week],
      ['Deze maand', d.visits_month],
      ['All time', d.visitors_all_time]
    ]);
  // Demo: hoeveel bezoekers (unieke apparaten) de demo openden, en hoe vaak in totaal.
  if ($('adminDemo'))
    $('adminDemo').innerHTML = box([
      ['Vandaag', d.demo_today],
      ['Deze week', d.demo_week],
      ['Deze maand', d.demo_month],
      ['All time', d.demo_all]
    ]);
  if ($('adminPlatformUsage'))
    $('adminPlatformUsage').innerHTML = box([
      ['Desktop', d.platform_desktop],
      ['Mobiel web', d.platform_mobile],
      ['Native app', d.platform_app]
    ]);
  adminRenderCountries(d.countries || []);
  renderAdminNewVisitors(d);
  // Herkomst: per groep (direct, gedeelde links, social media, ...) de bronnen, met een balkje ten opzichte van de
  // grootste bron. De groep met de meeste bezoekers bovenaan.
  const sb = $('adminSourcesBody');
  if (sb) {
    const sources = d.sources || [];
    const max = Math.max(1, ...sources.map(x => x.all));
    const groups = new Map();
    for (const x of sources) {
      const g = groups.get(x.group || 'Overig') || { name: x.group || 'Overig', all: 0, month: 0, week: 0, rows: [] };
      g.all += x.all;
      g.month += x.month;
      g.week += x.week;
      g.rows.push(x);
      groups.set(g.name, g);
    }
    sb.innerHTML =
      [...groups.values()]
        .sort((a, b) => b.all - a.all)
        .map(
          g =>
            `<tr class="admin-source-group"><td colspan="2">${adminEscape(g.name)}</td><td>${adminEscape(g.week)}</td><td>${adminEscape(g.month)}</td><td><b>${adminEscape(g.all)}</b></td></tr>` +
            g.rows
              .sort((a, b) => b.all - a.all)
              .map(
                x =>
                  `<tr><td class="admin-source-name">${adminEscape(x.name)}</td><td class="admin-source-bar"><i style="width:${Math.round((x.all / max) * 100)}%"></i></td><td>${adminEscape(x.week)}</td><td>${adminEscape(x.month)}</td><td>${adminEscape(x.all)}</td></tr>`
              )
              .join('')
        )
        .join('') || '<tr><td colspan="5">Nog geen bezoekers.</td></tr>';
  }
  // Laatste unieke bezoekers: één regel per apparaat, met hoe vaak en welke pagina's.
  const vb = $('adminVisitsBody');
  if (vb)
    vb.innerHTML =
      (d.recent_people || [])
        .map(
          v =>
            `<tr><td>${adminFlag(v.country)}${adminVisitorAccount(v)}</td><td>${adminFormatDate(v.last)}</td><td>${adminEscape(v.visits)}</td><td>${v.pages.map(adminEscape).join('<br>')}</td><td>${adminEscape(v.platform === 'native_app' ? 'Native app' : v.platform === 'mobile_web' ? 'Mobiel web' : 'Desktop web')}</td><td title="${adminEscape(v.user_agent || '')}">${adminEscape(adminDevice(v.user_agent))}</td><td title="${adminEscape(v.referrer || '')}">${adminEscape(v.source || v.referrer || 'Direct')}</td></tr>`
        )
        .join('') || '<tr><td colspan="7">Nog geen bezoekers.</td></tr>';
  renderAdminHome();
}

// ---- Beheer v2 (2026-12-13): de startpagina. Bovenaan de cijfers van vandaag en deze maand, dan wat er op je wacht,
// wie er nu online is, en waar de bezoekers van vandaag vandaan komen. Alles komt uit gegevens die het beheer al
// laadt (overview, finance, berichten, aanvragen, fouten); deze functie tekent alleen opnieuw. ----
let adminErrorsToday = 0;
let adminAiFlagged = 0;

function adminHomeMonth() {
  const rows = adminFinance ? financeRows(adminFinance) : [];
  const month = new Date().toISOString().slice(0, 7);
  const i = rows.findIndex(r => r.month === month);
  // Totaal sinds de start (t/m deze maand): omzet, kosten en winst of verlies.
  const past = rows.filter(r => r.month <= month);
  const sum = key => past.reduce((n, r) => n + (r[key] || 0), 0);
  const total = past.length
    ? { revenue: sum('revenue'), costs: sum('costs'), profit: sum('profit'), since: past[0].month }
    : null;
  return { now: rows[i] || null, prev: i > 0 ? rows[i - 1] : null, total };
}

// Verschil met de vorige periode als klein label: ↑ 12% (groen) of ↓ 8% (rood); bij kosten is omhoog rood.
function adminTrend(now, prev, costs = false) {
  if (now == null || !prev) return '';
  const pct = Math.round(((now - prev) / Math.abs(prev)) * 100);
  if (!pct) return '<span class="kpi-trend">gelijk</span>';
  const good = costs ? pct < 0 : pct > 0;
  return `<span class="kpi-trend ${good ? 'is-good' : 'is-bad'}">${pct > 0 ? '↑' : '↓'} ${Math.abs(pct)}%</span>`;
}

function renderAdminHome() {
  const host = $('adminHome');
  if (!host) return;
  const t = adminDashData.today || null;
  const days = adminDashData.days || [];
  const yesterday = days.length > 1 ? days[days.length - 2].count : null;
  const { now: month, prev, total } = adminHomeMonth();
  const nowAccounts = adminAccounts.filter(a => a.active_now && !a.is_admin && a.id !== currentUser?.id);
  const money = v => (v == null ? '—' : adminEscape(adminMoney(v)));
  const ai = month ? month.categories['AI (OpenAI)'] : null;
  const prevAi = prev ? prev.categories['AI (OpenAI)'] : null;
  const monthName = m => (m ? finMonthLabel(m.month, true).replace(/ \d{4}$/, '') : '');
  const thisMonth = monthName(month) || new Date().toLocaleDateString('nl-NL', { month: 'long' });
  host.innerHTML = `<div class="home-cards">
      ${adminHomeCard('Omzet', thisMonth, month?.revenue, prev?.revenue, monthName(prev))}
      ${adminHomeCard('Kosten', thisMonth, month?.costs, prev?.costs, monthName(prev), true)}
      ${adminHomeTotalCard(total)}
    </div>
    <div class="home-today">
      ${adminHomeStat('Bezoeken vandaag', t?.visits, 'keer Savour geopend', adminTrend(t?.visits, null))}
      ${adminHomeStat('Unieke bezoekers', t?.unique, yesterday == null ? 'vandaag' : `gisteren ${yesterday}`, adminTrend(t?.unique, yesterday))}
      ${adminHomeStat('Nieuwe bezoekers', adminDashData.new_today, 'eerste bezoek, zonder vaste gebruikers')}
    </div>
    <section class="admin-panel admin-home-actions"><div class="admin-panel-head"><div class="home-actions-title"><span id="adminActionsCount" class="home-actions-count" hidden></span><h2>Acties</h2><span class="home-actions-chip">Wacht op jou</span></div></div><div id="adminHomeActions"></div></section>
    <section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">GELD</div><h2>Omzet &amp; winst ${new Date().getFullYear()}</h2></div><div class="home-legend"><span><i style="--c:${CHART_GOLD}"></i>Omzet</span><span><i style="--c:var(--a-ink)"></i>Winst</span></div></div><div class="admin-chart-wrap"><svg id="adminHomeChart" viewBox="0 0 900 260" preserveAspectRatio="none" aria-label="Omzet en winst per maand"></svg></div><p class="admin-note">OpenAI deze maand: <b>${money(ai)}</b>${prevAi != null ? ` · vorige maand ${adminEscape(adminMoney(prevAi))}` : ''}</p></section>
    <div class="admin-home-row is-three">
      <section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">LIVE</div><h2>Nu online</h2></div><span class="admin-count">afgelopen 10 minuten</span></div>${adminHomeOnline(nowAccounts, t)}</section>
      <section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">VANDAAG</div><h2>Per land</h2></div><span class="admin-count">unieke bezoekers</span></div>${adminHomeBars(t?.countries || [], x => `${adminFlag(x.name)} ${adminEscape(x.name ? adminCountryNames?.of(x.name) || x.name : 'Onbekend')}`)}</section>
      <section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">VANDAAG</div><h2>Per bron</h2></div><span class="admin-count">eerste bron</span></div>${adminHomeBars(t?.sources || [], x => `${adminEscape(x.name)}<small>${adminEscape(x.group || '')}</small>`)}</section>
    </div>
    ${adminHomeToday(t)}`;
  renderAdminHomeActions();
  renderAdminOnlineTop(nowAccounts, t);
  requestAnimationFrame(renderAdminHomeChart);
}

// Klein getal onder de geldkaarten: bezoeken, unieke bezoekers en wie er nu in de app is.
function adminHomeStat(label, value, sub, trend = '', live = false) {
  return `<div class="home-stat${live ? ' is-live' : ''}"><span class="home-stat-label">${live ? '<i class="admin-active-dot"></i>' : ''}${adminEscape(label)}</span><b>${value == null ? '—' : adminEscape(value)}</b><small>${trend}${sub ? `<span>${adminEscape(sub)}</span>` : ''}</small></div>`;
}

// Bovenin op elk tabblad: wie er nu online is. Namen van accounts in de app, en hoeveel bezoekers zonder account.
function renderAdminOnlineTop(nowAccounts, t) {
  const host = $('adminOnlineTop');
  if (!host) return;
  if (!t) {
    host.innerHTML = '';
    return;
  }
  const anon = t.online_anonymous || 0;
  const total = nowAccounts.length + anon;
  const names = nowAccounts.map(a => `<span class="online-top-name">${adminEscape(a.name || a.email)}</span>`).join('');
  host.className = `admin-online-top${total ? ' is-on' : ''}`;
  host.innerHTML = `<span class="online-top-count"><i class="admin-active-dot"></i><b>${total}</b> online</span>${names}${anon ? `<span class="online-top-anon">+${anon} ${anon === 1 ? 'bezoeker' : 'bezoekers'} op de site</span>` : ''}${total ? '' : '<span class="online-top-anon">Nu niemand</span>'}`;
}

// Grote kaart bovenaan het overzicht (zoals Totale omzet, november): bedrag, verschil met de vorige maand als
// pilletje en eronder of het steeg, daalde of gelijk bleef. Bij kosten is stijgen slecht.
function adminHomeCard(label, monthName, now, prev, prevName, costs = false) {
  const pct = now != null && prev ? ((now - prev) / Math.abs(prev)) * 100 : null;
  const flat = pct != null && Math.abs(pct) < 2;
  const good = pct != null && !flat && (costs ? pct < 0 : pct > 0);
  const cls = pct == null ? '' : flat ? 'is-flat' : good ? 'is-good' : 'is-bad';
  const pill =
    pct == null
      ? ''
      : `<span class="home-card-pill ${cls}">${flat ? '→' : pct > 0 ? '↗' : '↘'} ${pct > 0 ? '+' : ''}${pct.toLocaleString('nl-NL', { maximumFractionDigits: 1 })}%</span>`;
  const word = pct == null ? '' : flat ? 'Stabiel' : pct > 0 ? 'Stijging' : 'Daling';
  const value = now == null ? '—' : adminEscape(adminMoney(now));
  return `<div class="home-card ${!costs && now < 0 ? 'is-loss' : ''}"><div class="home-card-top"><div><span class="home-card-label">${adminEscape(label)}</span><span class="home-card-month">${adminEscape(monthName)}</span></div>${pill}</div><div class="home-card-value">${value}</div><div class="home-card-foot">${word ? `<b class="${cls}">${word} t.o.v. vorige maand</b><span>t.o.v. ${adminEscape(prevName)}</span>` : '<span>Nog geen vorige maand om mee te vergelijken</span>'}</div></div>`;
}

// Rechtse kaart: winst of verlies sinds de start (alle omzet min alle kosten, t/m deze maand), groen of rood.
function adminHomeTotalCard(total) {
  if (!total)
    return '<div class="home-card"><div class="home-card-top"><div><span class="home-card-label">Winst sinds de start</span></div></div><div class="home-card-value">—</div><div class="home-card-foot"><span>Laden…</span></div></div>';
  const loss = total.profit < 0;
  return `<div class="home-card ${loss ? 'is-loss' : 'is-gain'}"><div class="home-card-top"><div><span class="home-card-label">${loss ? 'Verlies' : 'Winst'} sinds de start</span><span class="home-card-month">sinds ${adminEscape(finMonthLabel(total.since, true))}</span></div><span class="home-card-pill ${loss ? 'is-bad' : 'is-good'}">${loss ? 'verlies' : 'winst'}</span></div><div class="home-card-value">${adminEscape(adminMoney(total.profit))}</div><div class="home-card-foot"><b>Alle omzet min alle kosten</b><span>omzet ${adminEscape(adminMoney(total.revenue))} · kosten ${adminEscape(adminMoney(total.costs))}</span></div></div>`;
}

// Omzet en winst per maand van dit jaar (uit Financiën): twee vloeiende lijnen, omzet met een zacht goud verloop.
function renderAdminHomeChart() {
  const svg = $('adminHomeChart');
  if (!svg) return;
  adminChartTips();
  const year = String(new Date().getFullYear());
  const rows = (adminFinance ? financeRows(adminFinance) : []).filter(
    r => r.month.startsWith(year) && r.month <= new Date().toISOString().slice(0, 7)
  );
  const W = Math.round(svg.clientWidth) || 900;
  const H = Math.round(svg.clientHeight) || 260;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  if (!rows.length) {
    svg.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" class="fin-axis">${adminFinance ? 'Nog geen cijfers voor dit jaar.' : 'Laden…'}</text>`;
    return;
  }
  const L = 64,
    R = 20,
    T = 16,
    B = 30,
    iw = W - L - R,
    ih = H - T - B;
  const vals = rows.flatMap(r => [r.revenue, r.profit]);
  const max = adminNiceMax(Math.max(1, ...vals));
  const min = Math.min(0, ...vals) < 0 ? -adminNiceMax(-Math.min(...vals)) : 0;
  const x = i => L + (rows.length === 1 ? iw / 2 : (i * iw) / (rows.length - 1));
  const y = v => T + ih - ((v - min) / (max - min)) * ih;
  const ptsOf = key => rows.map((r, i) => ({ x: x(i), y: y(r[key]) }));
  const rev = ptsOf('revenue');
  const pro = ptsOf('profit');
  const revLine = adminSmoothPath(rev);
  const area = `${revLine} L${rev[rev.length - 1].x.toFixed(1)} ${y(Math.max(min, 0))} L${rev[0].x.toFixed(1)} ${y(Math.max(min, 0))} Z`;
  const euro = v => `€${Math.round(v).toLocaleString('nl-NL')}`;
  // Lijnen op min, midden en max, en op 0 als er verlies was; labels die te dicht op elkaar staan vallen weg.
  const grid = [min, (min + max) / 2, max, ...(min < 0 ? [0] : [])]
    .filter((v, i, a) => a.indexOf(v) === i)
    .filter((v, i, a) => v === 0 || !a.some(w => w === 0 && w !== v && Math.abs(y(w) - y(v)) < 18))
    .map(
      v =>
        `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="fin-grid${v === 0 ? ' is-base' : ''}"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" class="fin-axis">${euro(v)}</text>`
    )
    .join('');
  const band = iw / Math.max(1, rows.length - 1);
  const hits = rows
    .map(
      (r, i) =>
        `<g class="fin-hit" data-tip="${adminEscape(`${finMonthLabel(r.month, true)}: omzet ${adminMoney(r.revenue)} · kosten ${adminMoney(r.costs)} · winst ${adminMoney(r.profit)}`)}"><rect x="${x(i) - band / 2}" y="${T}" width="${band}" height="${ih}" fill="transparent"/><line x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${T + ih}" class="chart-cross"/><circle cx="${x(i)}" cy="${y(r.revenue)}" r="5" class="chart-hover-dot" style="--c:${CHART_GOLD}"/><circle cx="${x(i)}" cy="${y(r.profit)}" r="5" class="chart-hover-dot" style="--c:var(--a-ink)"/><text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="fin-axis">${adminEscape(finMonthLabel(r.month))}</text></g>`
    )
    .join('');
  svg.innerHTML = `<defs><linearGradient id="adminHomeFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="${CHART_GOLD}" stop-opacity=".28"/><stop offset="100%" stop-color="${CHART_GOLD}" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${area}" fill="url(#adminHomeFill)"/><path d="${revLine}" class="chart-line" style="--c:${CHART_GOLD}"/><path d="${adminSmoothPath(pro)}" class="chart-line is-profit" style="--c:var(--a-ink)"/>${hits}`;
}

// Alleen de tijd (vandaag), bijv. 14:05.
function adminTime(v) {
  const d = new Date(v || 0);
  return isNaN(d) || !v ? '' : d.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
}

// Naam en e-mail van het account bij een bezoeker (api/admin.js, account_id; alleen apparaten die sinds
// 13 december 2026 inlogden). Leeg als het account onbekend is.
function adminVisitorAccount(v) {
  const a = v?.account_id && adminAccounts.find(x => x.id === v.account_id);
  return a
    ? `<span class="admin-visitor-account"><b>${adminEscape(a.name || a.email)}</b><small>${adminEscape(a.email || '')}</small></span>`
    : '';
}

function adminHomeBars(list, label) {
  if (!list.length) return '<p class="admin-note">Vandaag nog geen bezoekers.</p>';
  const max = Math.max(1, ...list.map(x => x.n));
  return `<div class="home-bars">${list
    .slice(0, 8)
    .map(
      x =>
        `<div class="home-bar"><span class="home-bar-label">${label(x)}</span><i><b style="width:${Math.round((x.n / max) * 100)}%"></b></i><strong>${adminEscape(x.n)}</strong></div>`
    )
    .join('')}</div>`;
}

function adminHomeOnline(nowAccounts, t) {
  const people = nowAccounts
    .map(
      a =>
        `<li><span class="admin-active-dot"></span><b>${adminEscape(a.name || a.email)}</b><span class="admin-badge ${adminEscape(a.type)}">${adminEscape(a.label)}</span><small>${adminEscape(a.activity?.lastDevice || '')}</small></li>`
    )
    .join('');
  const anon = t?.online_anonymous
    ? `<li><span class="admin-active-dot is-anon"></span><b>${adminEscape(t.online_anonymous)} ${t.online_anonymous === 1 ? 'bezoeker' : 'bezoekers'}</b><small>zonder account of niet ingelogd</small></li>`
    : '';
  return people || anon
    ? `<ul class="home-online">${people}${anon}</ul>`
    : '<p class="admin-note">Op dit moment is er niemand online.</p>';
}

// Wie er vandaag was: eerst de accounts (bij naam, uit de accountactiviteit), daarna elke bezoeker van vandaag met
// land, bron, of het een vaste gebruiker is en (als bekend) welk account.
function adminHomeToday(t) {
  const accounts = adminAccounts
    .filter(a => !a.is_admin && a.id !== currentUser?.id && (a.active_now || a.activity?.today))
    .sort((a, b) => b.active_now - a.active_now || adminLastSeen(b) - adminLastSeen(a));
  const chips = accounts.length
    ? `<div class="home-accounts">${accounts
        .map(
          a =>
            `<span class="home-account${a.active_now ? ' is-now' : ''}">${adminFlag(a.country)} <b>${adminEscape(a.name || a.email)}</b><small>${adminEscape(a.label)} · ${a.active_now ? 'nu online' : adminEscape(adminTime(a.activity?.last || a.last_sign_in_at))}</small></span>`
        )
        .join('')}</div>`
    : '<p class="admin-note">Vandaag nog geen accounts actief.</p>';
  const kind = p =>
    p.account === 'bestaand'
      ? '<span class="admin-badge pro">vaste gebruiker</span>'
      : p.account === 'aangemeld'
        ? '<span class="admin-badge gift">maakte account</span>'
        : p.first_visit
          ? '<span class="admin-badge">nieuw</span>'
          : '<span class="admin-muted">terug, geen account</span>';
  const rows = (t?.people || [])
    .map(
      p =>
        `<tr${p.online ? ' class="is-online"' : ''}><td>${adminFlag(p.country)}</td><td>${p.online ? '<span class="admin-active-dot"></span> ' : ''}${adminEscape(adminTime(p.last))}</td><td>${adminVisitorAccount(p)}${kind(p)}</td><td title="${adminEscape(p.referrer || '')}">${adminEscape(p.source)}<small>${adminEscape(p.source_group)}</small></td><td>${adminEscape(p.visits)}</td><td>${p.pages.map(adminEscape).join('<br>')}</td><td title="${adminEscape(p.user_agent || '')}">${adminEscape(adminDevice(p.user_agent))}</td></tr>`
    )
    .join('');
  return `<section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">VANDAAG</div><h2>Wie er vandaag was</h2></div><span class="admin-count">${adminEscape(accounts.length)} accounts · ${adminEscape(t?.unique ?? 0)} bezoekers, waarvan ${adminEscape(t?.accounts ?? 0)} met account</span></div>
    <h3 class="admin-subhead">Accounts die Savour vandaag gebruikten</h3>${chips}
    <h3 class="admin-subhead">Alle bezoekers van vandaag</h3>
    <div class="admin-table-wrap" style="max-height:520px;overflow-y:auto"><table class="admin-table"><thead><tr><th>Land</th><th>Laatst</th><th>Wie</th><th>Bron</th><th>Bezoeken</th><th>Pagina's</th><th>Apparaat</th></tr></thead><tbody>${rows || '<tr><td colspan="7">Vandaag nog geen bezoekers.</td></tr>'}</tbody></table></div>
    <p class="admin-note">Bij een bezoeker staat het account als dat apparaat sinds 13 december 2026 heeft ingelogd (privacyverklaring artikel 9). Oudere apparaten krijgen een naam zodra die persoon weer inlogt. Robots en je eigen apparaten tellen niet mee.</p></section>`;
}

// Acties: alles wat je aandacht vraagt of wat je moet goedkeuren. Wat los goed te keuren is (een bericht, een les
// voor de AI, een allergeenkeuze) heeft een eigen knop; al het andere vink je af als het klaar is. Afvinken bewaart
// de sleutel op de server (api/admin.js → setActionDone), dus het is op elk apparaat weg; iets nieuws heeft een
// andere sleutel en komt dan vanzelf terug.
let adminActionsDone = new Set();
let adminActionItems = [];

function adminActionList() {
  const n = (count, one, more) => `${count} ${count === 1 ? one : more}`;
  const who = id => {
    const a = adminAccounts.find(x => x.id === id);
    return a ? a.name || a.email : 'een gebruiker';
  };
  const today = new Date().toISOString().slice(0, 10);
  const weekAgo = Date.now() - 7 * 86400000;
  const items = [];
  // Openstaande mails (contact en bugmeldingen): elk apart, gelezen = klaar.
  adminMessages
    .filter(m => !m.read_at && !m.deleted_at)
    .forEach(m =>
      items.push({
        key: `bericht:${m.id}`,
        kind: 'approve',
        text: `${m.kind === 'bug' ? 'Bugmelding' : 'Mail'} van ${m.name || m.email || 'onbekend'}${m.subject ? `: ${m.subject}` : ''}`,
        detail: String(m.message || '').slice(0, 140),
        tab: 'berichten',
        go: 'Openen',
        ok: ['Gelezen', () => adminMarkMessage(m.id, true)]
      })
    );
  (adminLearning?.lessons || [])
    .filter(l => l.status === 'voorstel')
    .forEach(l =>
      items.push({
        key: `les:${l.id}`,
        kind: 'approve',
        text: 'Les voor de AI wacht op goedkeuring',
        detail: l.lesson,
        tab: 'lezer',
        go: 'Bekijken',
        ok: ['Aanzetten', () => adminLessonStatus(l.id, 'actief')],
        no: ['Afwijzen', () => adminLessonStatus(l.id, 'uit')]
      })
    );
  (adminLearning?.allergen || []).forEach((x, i) => {
    if (x.listed?.status === 'approved') return;
    items.push({
      key: `allergeen:${x.lang}:${x.name}:${(x.allergens || []).join(',')}`,
      kind: 'approve',
      text: `Allergenen van koks overnemen: ${x.name}`,
      detail: `Koks kozen: ${adminAllergenNames(x.allergens || []) || 'geen'}`,
      tab: 'lezer',
      go: 'Bekijken',
      ok: ['Overnemen', () => adminLearnApprove(i)]
    });
  });
  const ingredients = adminIngredients?.todo?.length || 0;
  if (ingredients)
    items.push({
      key: `ingredienten:${ingredients}`,
      kind: 'approve',
      text: n(ingredients, 'nieuw ingrediënt', 'nieuwe ingrediënten') + ' om goed te keuren',
      detail: 'Namen die Savour nog niet kent.',
      tab: 'ingredienten',
      go: 'Beoordelen'
    });
  const examples = adminReader?.examples_open || 0;
  if (examples)
    items.push({
      key: `voorbeelden:${examples}`,
      kind: 'approve',
      text: n(examples, 'voorbeeld', 'voorbeelden') + ' voor de Savour-lezer',
      detail: 'Gedeeld door koks; maak er een lezer-test van.',
      tab: 'lezer',
      go: 'Bekijken'
    });
  adminIntakes
    .filter(i => ['aanvraag', 'ingediend'].includes(i.status))
    .forEach(i =>
      items.push({
        key: `intake:${i.id}:${i.status}`,
        kind: 'approve',
        text: `Import service: ${i.status === 'aanvraag' ? 'nieuwe aanvraag' : 'bestanden aangeleverd'} van ${i.email || 'onbekend'}`,
        detail: adminFormatDate(i.created_at),
        tab: 'inladen',
        go: 'Bekijken'
      })
    );
  adminAccounts
    .filter(a => /betaling mislukt|niet betaald/.test(a.label || ''))
    .forEach(a =>
      items.push({
        key: `betaling:${a.id}:${a.label}`,
        kind: 'info',
        text: `Betaling mislukt: ${a.name || a.email}`,
        detail: a.label,
        tab: 'accounts',
        go: 'Bekijken'
      })
    );
  const failed = adminImportList.filter(u => u.status === 'mislukt' && new Date(u.created_at).getTime() > weekAgo);
  if (failed.length)
    items.push({
      key: `imports:${failed.map(u => u.id).join(',')}`,
      kind: 'info',
      text: n(failed.length, 'mislukte import', 'mislukte imports') + ' deze week',
      detail: 'Het origineel staat bij Geïmporteerde bestanden.',
      tab: 'ai',
      go: 'Bekijken'
    });
  if (adminErrorsToday)
    items.push({
      key: `fouten:${today}:${adminErrorsToday}`,
      kind: 'info',
      text: n(adminErrorsToday, 'fout', 'fouten') + ' in de app, laatste 24 uur',
      tab: 'fouten',
      go: 'Bekijken'
    });
  if (adminAiFlagged)
    items.push({
      key: `ai:${today}:${adminAiFlagged}`,
      kind: 'info',
      text: n(adminAiFlagged, 'account', 'accounts') + ' met opvallend AI-gebruik',
      tab: 'ai',
      go: 'Bekijken'
    });
  // Verstuurde herinneringsmails (concepten open of nog geen recepten), laatste 7 dagen, zonder testmails: samen in
  // één actie, met één keer Klaar voor allemaal. Een nieuwe mail komt er later vanzelf als nieuwe actie bij.
  const reminders = (adminReminders?.sent || [])
    .filter(r => !r.test && new Date(r.sent_at).getTime() > weekAgo)
    .map(r => ({ ...r, key: `herinnering:${r.user_id}:${r.sent_at}` }))
    .filter(r => !adminActionsDone.has(r.key));
  if (reminders.length)
    items.push({
      key: reminders.map(r => r.key).join('|'),
      keys: reminders.map(r => r.key),
      kind: 'info',
      text: `${n(reminders.length, 'herinneringsmail', 'herinneringsmails')} verstuurd`,
      detail: reminders
        .map(
          r =>
            `${who(r.user_id)} (${r.kind === 'concept' ? `${r.recipes || 'een paar'} concepten open` : 'nog geen recepten'})`
        )
        .join(' · '),
      tab: 'nieuwsbrief',
      go: 'Bekijken'
    });
  if (adminReminders && adminReminders.mode !== 'aan')
    items.push({
      key: 'herinnering-teststand',
      kind: 'info',
      text: 'Herinneringsmails staan nog in de teststand',
      tab: 'nieuwsbrief',
      go: 'Instellen'
    });
  adminLeadsNew().forEach(l =>
    items.push({
      key: `lead:${String(l.name).toLowerCase()}`,
      kind: 'info',
      text: `${l.name} bekeek de rondleiding`,
      detail: adminFormatDate(l.first_seen),
      tab: 'leads',
      go: 'Bekijken'
    })
  );
  return items.filter(x => !adminActionsDone.has(x.key));
}

function renderAdminHomeActions() {
  const host = $('adminHomeActions');
  if (!host) return;
  const items = (adminActionItems = adminActionList());
  const count = $('adminActionsCount');
  if (count) {
    count.hidden = !items.length;
    count.textContent = items.length || '';
  }
  host.innerHTML = items.length
    ? `<ul class="home-actions">${items
        .map(
          (x, i) =>
            `<li class="is-${x.kind}"><span class="home-action-dot" aria-hidden="true"></span><div><b>${adminEscape(x.text)}</b>${x.detail ? `<small>${adminEscape(x.detail)}</small>` : ''}</div><div class="home-action-btns">${x.ok ? `<button type="button" class="admin-ghost is-primary" onclick="adminActionDo(${i},'ok')">${adminEscape(x.ok[0])}</button>` : ''}${x.no ? `<button type="button" class="admin-ghost" onclick="adminActionDo(${i},'no')">${adminEscape(x.no[0])}</button>` : ''}<button type="button" class="admin-ghost" onclick="showAdminTab('${x.tab}')">${adminEscape(x.go)} →</button>${x.ok ? '' : `<button type="button" class="admin-ghost home-action-done" onclick="adminActionDo(${i},'done')" title="Afvinken als voltooid">✓ Klaar</button>`}</div></li>`
        )
        .join('')}</ul>`
    : '<p class="admin-note">Niets dat op je wacht. Alles is afgehandeld.</p>';
}

// Knop bij een actie: goedkeuren (ok), afwijzen (no) of afvinken (done).
async function adminActionDo(i, what) {
  const x = adminActionItems[i];
  if (!x) return;
  if (what === 'done') {
    const keys = x.keys || [x.key];
    keys.forEach(k => adminActionsDone.add(k));
    adminActionsDone.add(x.key);
    renderAdminHomeActions();
    try {
      await adminApi('action_done', { keys });
    } catch (e) {
      keys.forEach(k => adminActionsDone.delete(k));
      adminActionsDone.delete(x.key);
      renderAdminHomeActions();
      alertAdmin(`Afvinken lukte niet: ${e.message}`);
    }
    return;
  }
  const fn = (what === 'ok' ? x.ok : x.no)?.[1];
  if (!fn) return;
  await fn();
  renderAdminHomeActions();
}

async function loadAdminActionsDone() {
  try {
    adminActionsDone = new Set((await adminApi('actions_done')).done || []);
  } catch (_) {
    // Lijst niet geladen: alles blijft gewoon zichtbaar.
  }
  renderAdminHomeActions();
}

async function loadAdminDashboard() {
  const refresh = $('adminRefreshBtn');
  if (refresh) {
    refresh.disabled = true;
    refresh.innerHTML = `${adminIcon('refresh')}<span>Verversen…</span>`;
  }
  adminDashData = {};
  adminPushLabel().catch(() => {});
  try {
    let { data, error } = await supabaseClient.rpc('get_savour_admin_dashboard');
    // "not authorized" na een verlopen sessie (bijv. de telefoon die een tijd dicht was): eerst verversen.
    if (error && /not authorized|jwt/i.test(error.message || '')) {
      const refreshed = await supabaseClient.auth.refreshSession();
      if (refreshed.error) {
        console.warn('Admin-tellingen: sessie verlopen', error.message);
        return adminSessionExpired();
      }
      ({ data, error } = await supabaseClient.rpc('get_savour_admin_dashboard'));
    }
    if (error) throw error;
    // Alleen de tellingen van accounts, recepten en mappen; bezoekers komen van de server.
    const d = data || {};
    for (const k of ['accounts', 'app_users', 'recipes', 'folders', 'shared_maps']) adminDashData[k] = d[k] || 0;
  } catch (error) {
    console.error('Admin-tellingen laden mislukt', error);
  }
  renderAdminStats();
  loadAdminErrors();
  loadAdminMessages();
  loadAdminReferrals();
  loadAdminAi();
  loadAdminImports();
  loadAdminIntakes();
  loadAdminAdsense();
  loadAdminFinance();
  // Voor Acties: wat bij de Savour-lezer (en de lessen), de ingrediënten en de rondleiding openstaat.
  loadAdminReader();
  loadAdminLeads();
  loadAdminActionsDone();
  setTimeout(() => {
    if (!adminIngredients) loadAdminIngredients();
  }, 1500);
  // Voor Acties op de startpagina: staan de herinneringsmails nog in de teststand?
  adminApi('reminder_status')
    .then(r => {
      adminReminders = r;
      renderAdminHomeActions();
    })
    .catch(() => {});
  try {
    await loadAdminOverview();
  } finally {
    if (refresh) {
      refresh.disabled = false;
      refresh.innerHTML = `${adminIcon('refresh')}<span>Vernieuwen</span>`;
    }
  }
}

// Bezoekers-id van dit apparaat (zelfde sleutel als logSavourVisit). De server onthoudt hem als "eigen apparaat",
// zodat je eigen bezoeken niet meetellen. Open /admin één keer op elk apparaat dat je gebruikt.
function adminOwnVisitorId() {
  try {
    let vid = localStorage.getItem('savour_visit_id');
    if (!vid) {
      vid = crypto.randomUUID();
      localStorage.setItem('savour_visit_id', vid);
    }
    return vid;
  } catch (_) {
    return '';
  }
}

// ---- Berichten: contactformulier en bugmeldingen (api/admin.js, tabel contact_messages) ----

let adminMessages = [];

function renderAdminMessageBadge(unread) {
  const badge = $('adminMessageBadge');
  if (badge) {
    badge.hidden = !unread;
    badge.textContent = unread;
    badge.title = `${unread} ongelezen berichten`;
  }
  if ($('adminMessageCount'))
    $('adminMessageCount').textContent = `${adminMessages.length} berichten${unread ? ` · ${unread} ongelezen` : ''}`;
  renderAdminHomeActions();
}

// Referral: per aanbrenger hoeveel collega's zijn geteld (bevestigd en ingelogd) en hoeveel nog wachten,
// en daaronder elk aangebracht account met zijn status.
async function loadAdminReferrals() {
  const top = $('adminReferrersBody');
  const list = $('adminReferralsBody');
  if (!top || !list) return;
  try {
    const d = await adminApi('referrals');
    const inviters = d.inviters || [];
    const referrals = d.referrals || [];
    const counted = referrals.filter(r => r.status === 'geteld').length;
    if ($('adminReferralCount'))
      $('adminReferralCount').textContent = `${counted} geteld · ${referrals.length - counted} niet (nog) geteld`;
    const who = (email, name) =>
      `${adminEscape(name || email)}${name ? `<small class="admin-referral-mail">${adminEscape(email)}</small>` : ''}`;
    top.innerHTML =
      inviters
        .map(
          i =>
            `<tr><td>${who(i.email, i.name)}</td><td><b>${adminEscape(i.counted)}</b></td><td>${adminEscape(i.waiting)}</td><td>${adminEscape(i.rewards)}</td></tr>`
        )
        .join('') || '<tr><td colspan="4">Nog niemand heeft een collega aangebracht.</td></tr>';
    const label = {
      geteld: 'Geteld',
      'wacht op inloggen': 'Bevestigd, nog niet ingelogd',
      'wacht op bevestiging': 'E-mail nog niet bevestigd',
      verlopen: 'Te laat (account ouder dan 30 dagen)',
      onbekend: 'Aanbrenger bestaat niet meer'
    };
    list.innerHTML =
      referrals
        .map(
          r =>
            `<tr><td>${who(r.email, r.name)}</td><td>${who(r.inviter_email, r.inviter_name)}</td><td>${adminFormatDate(r.created_at)}</td><td><span class="admin-referral-status is-${r.status === 'geteld' ? 'on' : r.status.startsWith('wacht') ? 'wait' : 'off'}">${adminEscape(label[r.status] || r.status)}</span>${r.counted_at ? `<small class="admin-referral-mail">${adminFormatDate(r.counted_at)}</small>` : ''}</td></tr>`
        )
        .join('') || '<tr><td colspan="4">Nog geen aangebrachte accounts.</td></tr>';
  } catch (e) {
    top.innerHTML = `<tr><td colspan="4">Referral kon niet worden geladen: ${adminEscape(e.message)}</td></tr>`;
    list.innerHTML = '';
  }
}

// AI-gebruik per account (api/admin.js, aiUsageOverview): wie veel AI-imports doet, en of dat klopt met wat er
// bewaard wordt. Markeringen zijn een seintje om te kijken, Savour doet er zelf niets mee.
async function loadAdminAi() {
  const body = $('adminAiBody');
  if (!body) return;
  try {
    const d = await adminApi('ai_usage');
    const list = d.accounts || [];
    if ($('adminAiCount'))
      $('adminAiCount').textContent =
        `${d.totals.today} vandaag · ${d.totals.month} deze maand · ${d.totals.flagged} om naar te kijken`;
    // Kosten: wat OpenAI deze maand rekent, per AI-import en het omslagpunt van een Pro-maandabonnement.
    const costHost = $('adminAiCost');
    if (costHost)
      costHost.innerHTML = d.cost
        ? `OpenAI deze maand: <b>${adminMoney(d.cost.eur)}</b>${
            d.cost.per_import_eur
              ? ` · ongeveer <b>€ ${d.cost.per_import_eur.toLocaleString('nl-NL', { minimumFractionDigits: 3, maximumFractionDigits: 3 })}</b> per AI-import · een Pro-maand (€ 2,99) kan tot ongeveer <b>${d.cost.break_even}</b> AI-imports per maand uit`
              : ''
          }. Bedragen omgerekend uit dollars.`
        : 'Kosten per AI-import: zet OPENAI_ADMIN_KEY in Vercel om ze hier te zien.';
    const badge = $('adminAiBadge');
    if (badge) {
      badge.hidden = !d.totals.flagged;
      badge.textContent = d.totals.flagged || '';
    }
    adminSyncGroupBadges();
    adminAiFlagged = d.totals.flagged || 0;
    renderAdminHomeActions();
    const dash = v => (d.log ? adminEscape(v) : '–');
    body.innerHTML =
      list
        .map(
          a =>
            `<tr class="${a.flags.length ? 'is-flagged' : ''}"><td>${adminEscape(a.name || a.email)}<small class="admin-referral-mail">${adminEscape(a.name ? a.email : '')} · sinds ${adminFormatDate(a.created_at)}${a.confirmed ? '' : ' · niet bevestigd'}</small></td><td>${adminEscape(a.label)}</td><td>${dash(a.hour)}</td><td>${dash(a.today)}</td><td>${dash(a.week)}</td><td><b>${adminEscape(a.type === 'trial' ? a.total : a.month)}</b> / ${adminEscape(a.limit)}${a.own_limit ? ' <span class="admin-badge gift">eigen grens</span>' : ''}${a.type === 'trial' ? '<small class="admin-referral-mail">in de proefweek</small>' : ''}</td><td>${adminEscape(a.recipes)}</td><td>${a.last_at ? adminFormatDate(a.last_at) + ' ' + new Date(a.last_at).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' }) : '–'}</td><td>${a.flags.map(f => `<span class="admin-ai-flag">${adminEscape(f)}</span>`).join('') || '<span class="admin-muted">–</span>'}</td></tr>`
        )
        .join('') || '<tr><td colspan="9">Nog geen AI-imports.</td></tr>';
    if (!d.log)
      body.insertAdjacentHTML(
        'afterbegin',
        '<tr><td colspan="9" class="admin-muted">Draai supabase/2026-11-09-ai-proef-15.sql voor de kolommen per uur, dag en week.</td></tr>'
      );
  } catch (e) {
    body.innerHTML = `<tr><td colspan="9">AI-gebruik kon niet worden geladen: ${adminEscape(e.message)}</td></tr>`;
  }
}

// Geïmporteerde bestanden (api/admin.js, importUploads): wie wat importeerde, met het origineel en hoeveel
// AI-resultaten nog niet zijn opgeslagen. Om een mislukte import terug te zien en op te lossen.
const ADMIN_IMPORT_STATUS = {
  bezig: 'Bezig of afgebroken',
  gelezen: 'Gelezen, niet opgeslagen',
  opgeslagen: 'Opgeslagen',
  mislukt: 'Mislukt'
};

let adminImportList = [];
let adminImportOpen = null;

async function loadAdminImports() {
  const body = $('adminImportsBody');
  if (!body) return;
  try {
    const d = await adminApi('import_uploads');
    adminImportList = d.uploads || [];
    if ($('adminImportsCount'))
      $('adminImportsCount').textContent =
        `${adminImportList.length} bestanden · ${d.open_results || 0} AI-resultaten open`;
    renderAdminImports();
  } catch (e) {
    body.innerHTML = `<tr><td colspan="9">Imports konden niet worden geladen: ${adminEscape(e.message)}. Is supabase/2026-11-11-import-nooit-kwijt.sql uitgevoerd?</td></tr>`;
  }
}

// Per bestand: met Bekijken klapt eronder open wat de AI las en wat de kok opsloeg (adminImportDetail).
function renderAdminImports() {
  const body = $('adminImportsBody');
  if (!body) return;
  const detail = u =>
    adminImportOpen?.id === u.id
      ? `<tr class="admin-reader-detail"><td colspan="9">${adminImportDetail(adminImportOpen.data)}</td></tr>`
      : '';
  const showBtn = u =>
    `<td><button type="button" class="admin-ghost" onclick="adminImportShow('${adminEscape(u.id)}')">${adminImportOpen?.id === u.id ? 'Sluiten' : 'Bekijken'}</button></td>`;
  {
    const list = adminImportList;
    body.innerHTML =
      list
        .map(
          u =>
            `<tr class="${u.open || u.status === 'mislukt' || u.status === 'bezig' ? 'is-flagged' : ''}"><td>${adminFormatDate(u.created_at)} ${new Date(u.created_at).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' })}</td><td>${adminEscape(u.email || u.user_id)}</td><td>${u.storage_path ? `<button type="button" class="admin-ghost" onclick="adminImportFile('${adminEscape(u.id)}')">${adminEscape(u.filename)}</button>` : `${adminEscape(u.filename)} <small class="admin-muted">(geen origineel)</small>`}${u.note ? `<small class="admin-referral-mail">${adminEscape(u.note)}</small>` : ''}</td><td>${adminEscape(ADMIN_IMPORT_STATUS[u.status] || u.status)}</td><td>${adminEscape(u.ai_parts)}</td><td>${adminEscape(u.recipes_found ?? '–')}</td><td>${adminEscape(u.recipes_saved)}</td><td>${u.open ? `<b>${adminEscape(u.open)}</b>` : '–'}</td>${showBtn(u)}</tr>${detail(u)}`
        )
        .join('') || '<tr><td colspan="9">Nog geen imports.</td></tr>';
  }
}

// Wat er van één bestand gelezen is (AI) en, bij "Help de Savour-lezer verbeteren", wat de kok opsloeg en hoe
// het recept er nu uitziet, naast elkaar.
function adminImportDetail(d) {
  const recipeHtml = r =>
    `<div class="admin-reader-recipe"><b>${adminEscape(r?.title || '—')}</b>${r?.yield ? `<small> ${adminEscape(r.yield)}</small>` : ''}<ul>${(r?.ingredients || []).map(l => `<li>${adminEscape(l)}</li>`).join('')}</ul><ol>${(r?.steps || []).map(l => `<li>${adminEscape(l)}</li>`).join('')}</ol>${r?.unclear?.length ? `<small class="admin-muted">Twijfel: ${r.unclear.map(adminEscape).join(' · ')}</small>` : ''}${r?.transcription?.length ? `<details><summary>Zo las de AI het</summary><pre>${adminEscape(r.transcription.join('\n'))}</pre></details>` : ''}</div>`;
  const state = res => res.handled || (res.status === 'klaar' ? 'nog niet opgeslagen' : res.status);
  const ai = (d?.results || [])
    .map(
      res =>
        `<div><h4>AI las${res.model ? ` <small>${adminEscape(res.model)}</small>` : ''}<small> · ${adminEscape(state(res))}</small></h4>${(res.recipes || []).map(recipeHtml).join('') || '<p class="admin-muted">Geen recepten.</p>'}</div>`
    )
    .join('');
  const saved = (d?.origins || [])
    .map(
      o =>
        `${d?.results?.length ? '' : `<div><h4>Lezer las</h4>${recipeHtml(o.as_read)}</div>`}<div><h4>Opgeslagen door de kok</h4>${recipeHtml(o.as_saved)}</div><div><h4>Nu</h4>${o.now ? recipeHtml(o.now) : '<p class="admin-muted">Recept verwijderd.</p>'}</div>`
    )
    .join('');
  if (!ai && !saved)
    return '<p class="admin-muted">Niets te tonen: geen AI-resultaat, en de kok deelt imports niet via "Help de Savour-lezer verbeteren" (of heeft nog niets opgeslagen). Download het origineel om het bestand te zien.</p>';
  return `<div class="admin-reader-grid">${ai}${saved}</div>`;
}

async function adminImportShow(id) {
  if (adminImportOpen?.id === id) {
    adminImportOpen = null;
    return renderAdminImports();
  }
  try {
    adminImportOpen = { id, data: await adminApi('import_upload_view', { id }) };
    renderAdminImports();
  } catch (e) {
    toast(e.message || 'Dit bestand kon niet worden geopend');
  }
}

// Het origineel downloaden via een eenmalige link (privé-bucket import-uploads).
async function adminImportFile(id) {
  try {
    const { url } = await adminApi('import_upload_file', { id });
    if (url) window.open(url, '_blank', 'noopener');
  } catch (e) {
    toast(e.message || 'Het bestand kon niet worden geopend');
  }
}

async function loadAdminMessages() {
  const host = $('adminMessages');
  if (!host) return;
  try {
    const d = await adminApi('messages');
    adminMessages = d.messages || [];
    renderAdminMessages();
    loadAdminMailbox();
  } catch (e) {
    host.innerHTML = `<p class="admin-panel-note">Berichten konden niet worden geladen: ${adminEscape(e.message)}. Is supabase/2026-10-25-berichten.sql uitgevoerd?</p>`;
  }
}

// ---- Berichten als mailbox (beheer v3.2, 14 december 2026; api/_lib/mailbox.js) ----
// Links de mappen (Postvak IN, Verzonden, Concepten, Prullenbak) en de lijst, rechts het gekozen bericht of het
// schrijfvenster. Nieuwe mail, beantwoorden en doorsturen met cc, bcc en bijlagen; concepten bewaren; je eigen
// handtekening (tekst en afbeelding) onder elke mail. Antwoorden van ontvangers komen binnen in het postvak van
// contact@savour.page; in Postvak IN staan de berichten van het contactformulier en "Probleem melden".
let adminMessageOpen = null;
let adminMessageFilter = 'all';
let adminMailbox = { folder: 'inbox', mails: [], signature: null, open: null, compose: null, ready: false };

const adminLiveMessages = () => adminMessages.filter(m => !m.deleted_at);

function setAdminMessageFilter(filter) {
  adminMessageFilter = filter;
  renderAdminMessages();
}

async function loadAdminMailbox() {
  try {
    const d = await adminApi('mail_list');
    adminMailbox.mails = d.mails || [];
    adminMailbox.signature = d.signature || null;
    adminMailbox.ready = true;
  } catch (e) {
    adminMailbox.error = e.message;
  }
  renderAdminMessages();
}

function adminMailFolder(folder) {
  adminMailbox.folder = folder;
  adminMailbox.open = null;
  adminMailbox.compose = null;
  adminMessageOpen = null;
  renderAdminMessages();
}

function openAdminMessage(id) {
  adminMailbox.compose = null;
  adminMailbox.open = null;
  adminMessageOpen = id;
  const m = adminMessages.find(x => x.id === id);
  if (m && !m.read_at && !m.deleted_at) adminMarkMessage(id, true);
  else renderAdminMessages();
  if (window.innerWidth < 900) $('adminMessageView')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function openAdminMail(id) {
  const mail = adminMailbox.mails.find(x => x.id === id);
  if (!mail) return;
  adminMessageOpen = null;
  if (mail.status === 'concept' && !mail.deleted_at) return adminCompose({ draft: mail });
  adminMailbox.compose = null;
  adminMailbox.open = id;
  renderAdminMessages();
  if (window.innerWidth < 900) $('adminMessageView')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Datum zoals in een mailprogramma: vandaag alleen de tijd, anders de datum.
function adminMailDate(v) {
  const d = new Date(v || 0);
  if (!v || isNaN(d)) return '';
  return d.toDateString() === new Date().toDateString()
    ? d.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' })
    : d.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' });
}

const adminQuote = text =>
  String(text || '')
    .split('\n')
    .map(l => `> ${l}`)
    .join('\n');

// Schrijfvenster openen: nieuw, als antwoord op een bericht, doorsturen, of een concept verder schrijven.
function adminCompose({ to = '', subject = '', body = '', replyTo = null, draft = null } = {}) {
  adminMailbox.open = null;
  adminMessageOpen = replyTo || adminMessageOpen;
  adminMailbox.compose = draft
    ? {
        id: draft.id,
        to: draft.to_addr,
        cc: draft.cc,
        bcc: draft.bcc,
        subject: draft.subject,
        body: draft.body,
        replyTo: draft.reply_to_message,
        files: [],
        showCc: !!(draft.cc || draft.bcc),
        signature: true
      }
    : { id: null, to, cc: '', bcc: '', subject, body, replyTo, files: [], showCc: false, signature: true };
  renderAdminMessages();
  requestAnimationFrame(() => {
    const field = adminMailbox.compose?.to ? $('mailBody') : $('mailTo');
    field?.focus();
    if (field?.id === 'mailBody') field.setSelectionRange(0, 0);
    if (window.innerWidth < 900) $('adminMessageView')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function adminReplyMessage(id) {
  const m = adminMessages.find(x => x.id === id);
  if (!m) return;
  const subject = /^re:/i.test(m.subject || '') ? m.subject : `Re: ${m.subject || ''}`.trim();
  const head = `Op ${adminFormatDate(m.created_at)} schreef ${m.name || m.email}:`;
  adminCompose({
    to: m.name ? `${m.name} <${m.email}>` : m.email,
    subject,
    body: `\n\n${head}\n${adminQuote(m.message)}`,
    replyTo: m.id
  });
}

function adminForwardMessage(id) {
  const m = adminMessages.find(x => x.id === id);
  if (!m) return;
  adminCompose({
    subject: `Fwd: ${m.subject || ''}`.trim(),
    body: `\n\n---------- Doorgestuurd bericht ----------\nVan: ${m.name || ''} <${m.email}>\nDatum: ${adminFormatDate(m.created_at)}\nOnderwerp: ${m.subject || ''}\n\n${m.message || ''}`
  });
}

function adminForwardMail(id, again = false) {
  const mail = adminMailbox.mails.find(x => x.id === id);
  if (!mail) return;
  if (again)
    return adminCompose({ to: mail.to_addr, subject: mail.subject, body: mail.body, replyTo: mail.reply_to_message });
  adminCompose({
    subject: `Fwd: ${mail.subject || ''}`.trim(),
    body: `\n\n---------- Doorgestuurd bericht ----------\nAan: ${mail.to_addr}\nDatum: ${adminFormatDate(mail.sent_at || mail.updated_at)}\nOnderwerp: ${mail.subject}\n\n${mail.body}`
  });
}

// Wat er in het schrijfvenster staat bewaren in adminMailbox.compose (bij elke toetsaanslag, zonder opnieuw te tekenen).
function adminComposeField(field, value) {
  if (adminMailbox.compose) adminMailbox.compose[field] = value;
}

async function adminComposeFiles(input) {
  const c = adminMailbox.compose;
  if (!c) return;
  for (const file of input.files || []) {
    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    c.files.push({ name: file.name, type: file.type, size: file.size, data });
  }
  input.value = '';
  if (c.files.reduce((n, f) => n + f.size, 0) > 3 * 1024 * 1024) alertAdmin('Bijlagen samen mogen hooguit 3 MB zijn.');
  renderAdminMessages();
}

function adminComposeRemoveFile(i) {
  adminMailbox.compose?.files.splice(i, 1);
  renderAdminMessages();
}

async function adminComposeSend() {
  const c = adminMailbox.compose;
  if (!c) return;
  const btn = $('mailSendBtn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Versturen…';
  }
  try {
    await adminApi('mail_send', {
      id: c.id,
      to: c.to,
      cc: c.cc,
      bcc: c.bcc,
      subject: c.subject,
      body: c.body,
      reply_to_message: c.replyTo,
      signature: c.signature,
      attachments: c.files.map(f => ({ name: f.name, data: f.data }))
    });
    if (c.replyTo) {
      const m = adminMessages.find(x => x.id === c.replyTo);
      if (m && !m.read_at) m.read_at = new Date().toISOString();
    }
    adminMailbox.compose = null;
    toast('Mail verstuurd');
    adminMailbox.folder = c.replyTo ? adminMailbox.folder : 'sent';
    await loadAdminMailbox();
  } catch (e) {
    alertAdmin(e.message || 'Versturen mislukt.');
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Versturen';
    }
    loadAdminMailbox();
  }
}

async function adminComposeSaveDraft(close = true) {
  const c = adminMailbox.compose;
  if (!c) return;
  try {
    const r = await adminApi('mail_draft', {
      id: c.id,
      to: c.to,
      cc: c.cc,
      bcc: c.bcc,
      subject: c.subject,
      body: c.body,
      reply_to_message: c.replyTo
    });
    c.id = r.id;
    if (close) adminMailbox.compose = null;
    toast(c.files.length ? 'Concept bewaard (bijlagen worden niet bewaard)' : 'Concept bewaard');
    await loadAdminMailbox();
  } catch (e) {
    alertAdmin(e.message);
  }
}

async function adminComposeCancel() {
  const c = adminMailbox.compose;
  if (!c) return;
  const filled = [c.to, c.subject, c.body].some(v => String(v || '').trim());
  if (filled && (await askConfirm('Wil je deze mail als concept bewaren?', { confirmLabel: 'Concept bewaren' })))
    return adminComposeSaveDraft();
  adminMailbox.compose = null;
  renderAdminMessages();
}

// Verwijderen: eerst naar de prullenbak, vanuit de prullenbak definitief. kind = 'bericht' of 'mail'.
async function adminTrash(kind, id, mode = 'prullenbak') {
  if (
    mode === 'definitief' &&
    !(await askConfirm('Definitief verwijderen? Dit kan niet ongedaan worden.', { danger: true }))
  )
    return;
  try {
    if (kind === 'bericht') {
      await adminApi('delete_message', { id, mode });
      const m = adminMessages.find(x => x.id === id);
      if (mode === 'definitief') adminMessages = adminMessages.filter(x => x.id !== id);
      else if (m) m.deleted_at = mode === 'terug' ? null : new Date().toISOString();
      if (adminMessageOpen === id) adminMessageOpen = null;
    } else {
      await adminApi('mail_delete', { id, mode });
      const mail = adminMailbox.mails.find(x => x.id === id);
      if (mode === 'definitief') adminMailbox.mails = adminMailbox.mails.filter(x => x.id !== id);
      else if (mail) mail.deleted_at = mode === 'terug' ? null : new Date().toISOString();
      if (adminMailbox.open === id) adminMailbox.open = null;
      if (adminMailbox.compose?.id === id) adminMailbox.compose = null;
    }
    renderAdminMessages();
    renderAdminHomeActions();
  } catch (e) {
    alertAdmin(e.message);
  }
}

// Bericht uit de oude knop (Acties en elders): naar de prullenbak.
function adminDeleteMessage(id) {
  return adminTrash('bericht', id);
}

// Bijlagen van een binnengekomen mail: tijdelijke downloadlinks van Resend (een uur geldig).
async function adminInboundFiles(id) {
  const host = $('mailInboundFiles');
  try {
    const r = await adminApi('mail_attachments', { id });
    if (host)
      host.innerHTML =
        (r.attachments || [])
          .map(
            f =>
              `<a class="mail-file" href="${adminEscape(f.url)}" target="_blank" rel="noopener">📎 ${adminEscape(f.name)}${f.size ? ` <small>${adminFileSize(f.size)}</small>` : ''}</a>`
          )
          .join('') || '<span class="admin-note">Geen bijlagen gevonden.</span>';
  } catch (e) {
    alertAdmin(e.message);
  }
}

// ---- Mail ontvangen instellen (api/_lib/mailbox.js → inboundSetup): de server regelt Resend, jij TransIP ----
let adminInbound = null;
function adminInboundOpen() {
  adminMailbox.compose = null;
  adminMailbox.open = 'ontvangen';
  adminMessageOpen = null;
  renderAdminMessages();
  if (!adminInbound) adminInboundRun();
  // Op de telefoon staat dit onder de lijst: er meteen naartoe.
  requestAnimationFrame(() => $('adminMessageView')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}

async function adminInboundRun(verify = false, key = '') {
  adminInbound = { ...(adminInbound || {}), busy: true, error: '' };
  renderAdminMessages();
  try {
    adminInbound = await adminApi('mail_setup', { verify, key });
  } catch (e) {
    adminInbound = { error: e.message };
  }
  renderAdminMessages();
}

function adminInboundHtml() {
  const d = adminInbound || {};
  const mx = (d.records || []).filter(r => r.type === 'MX');
  const host = r => (!r.name || r.name === '@' ? 'post' : r.name);
  const ok = d.status === 'verified';
  const rec = mx
    .map(
      r =>
        `<div class="mail-dns"><div><span>Naam</span><b>${adminEscape(host(r))}</b></div><div><span>Type</span><b>MX</b></div><div><span>Prioriteit</span><b>${adminEscape(r.priority ?? 10)}</b></div><div class="is-wide"><span>Waarde</span><b translate="no">${adminEscape(r.value)}</b><button type="button" class="admin-ghost" onclick="navigator.clipboard?.writeText('${escJs(r.value)}');toast('Gekopieerd')">Kopiëren</button></div><div><span>Status</span><b>${r.status === 'verified' ? '✓ gevonden' : 'nog niet gevonden'}</b></div></div>`
    )
    .join('');
  return `<article class="inbox-view mail-compose" id="adminMessageView">
    <header class="mail-compose-head"><h3>Mail ontvangen in het beheer</h3><button type="button" class="admin-ghost" onclick="adminMailFolder(adminMailbox.folder)">Sluiten</button></header>
    ${d.busy ? '<p class="admin-note">Bezig met Resend…</p>' : ''}
    ${d.error ? `<p class="admin-note is-bad">${adminEscape(d.error)}</p>` : ''}
    ${
      /Full access/.test(d.error || '')
        ? `<ol class="mail-steps">
      <li>Open <b>resend.com</b> en log in. Ga naar <b>API Keys</b> en tik op <b>Create API Key</b>.</li>
      <li>Naam: <b>Savour ontvangen</b>. Permission: <b>Full access</b>. Tik op <b>Add</b>.</li>
      <li>Kopieer de sleutel (begint met <b>re_</b>, je ziet hem maar één keer) en plak hem hier:</li>
    </ol>
    <label class="mail-field is-block"><span>Resend-sleutel</span><input id="inboundKey" autocomplete="off" placeholder="re_…"></label>
    <div class="mail-compose-actions"><button type="button" class="admin-ghost is-primary" onclick="adminInboundRun(false, $('inboundKey').value)">Opslaan en instellen</button></div>`
        : ''
    }
    ${
      d.domain
        ? `<ol class="mail-steps">
      <li class="${d.webhook && d.secret ? 'is-done' : ''}"><b>Resend</b> — door Savour zelf geregeld: ${adminEscape(d.domain)} ontvangt mail en stuurt die naar het beheer. ${d.webhook && d.secret ? '✓' : 'Nog niet klaar, probeer opnieuw.'}</li>
      <li class="${ok ? 'is-done' : ''}"><b>TransIP → Domeinen → savour.page → DNS</b>: voeg dit record toe en sla op. ${ok ? '✓ Gevonden.' : 'Daarna hieronder op Controleren (het kan een kwartier duren).'}${rec}</li>
      <li><b>TransIP → E-mail → contact@savour.page</b>: zet doorsturen aan naar <b translate="no">${adminEscape(d.address)}</b> <button type="button" class="admin-ghost" onclick="navigator.clipboard?.writeText('${escJs(d.address)}');toast('Gekopieerd')">Kopiëren</button>, en laat een kopie in je eigen postvak staan.</li>
      <li><b>Testen</b>: stuur vanaf je eigen mail iets naar contact@savour.page. Binnen een minuut staat het hier in Postvak IN onder Mail.</li>
    </ol>
    <div class="mail-compose-actions"><button type="button" class="admin-ghost is-primary" onclick="adminInboundRun(true)">Controleren</button></div>`
        : ''
    }
  </article>`;
}

// ---- Handtekening ----
function adminSignatureEdit() {
  adminMailbox.compose = null;
  adminMailbox.open = 'handtekening';
  adminMessageOpen = null;
  renderAdminMessages();
}

function adminSignatureHtml(sig) {
  if (!sig) return '';
  return `${sig.text ? `<div class="mail-sig-text">${adminEscape(sig.text).replace(/\n/g, '<br>')}</div>` : ''}${sig.image ? `<img class="mail-sig-img" src="${adminEscape(sig.image)}" alt="Handtekening" style="max-width:${Number(sig.width) || 600}px">` : ''}`;
}

async function adminSignatureSave() {
  const sig = {
    text: $('sigText')?.value || '',
    image: $('sigImage')?.value.trim() || '',
    width: Number($('sigWidth')?.value) || 600
  };
  try {
    const r = await adminApi('mail_signature', sig);
    adminMailbox.signature = r.signature;
    toast('Handtekening bewaard');
    renderAdminMessages();
  } catch (e) {
    alertAdmin(e.message);
  }
}

async function adminSignatureUpload(input) {
  const file = input.files?.[0];
  if (!file) return;
  try {
    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    const r = await adminApi('mail_signature_image', { type: file.type, data });
    if ($('sigImage')) $('sigImage').value = r.url;
    if ($('sigPreviewImg')) $('sigPreviewImg').src = r.url;
    toast('Afbeelding geladen. Klik op Opslaan.');
  } catch (e) {
    alertAdmin(e.message);
  }
}

// ---- Tekenen ----
function adminMailInitials(text) {
  return (
    String(text || '?')
      .replace(/<.*>/, '')
      .trim()
      .split(/[\s@.]+/)
      .slice(0, 2)
      .map(w => w[0] || '')
      .join('')
      .toUpperCase() || '?'
  );
}

function adminComposeHtml(c) {
  const accounts = adminAccounts
    .filter(a => a.email && !String(a.email).endsWith('@medewerker.savour.page'))
    .slice(0, 400)
    .map(a => `<option value="${adminEscape(a.name ? `${a.name} <${a.email}>` : a.email)}"></option>`)
    .join('');
  const total = c.files.reduce((n, f) => n + f.size, 0);
  const files = c.files
    .map(
      (f, i) =>
        `<span class="mail-file">📎 ${adminEscape(f.name)} <small>${adminFileSize(f.size)}</small><button type="button" aria-label="Weghalen" onclick="adminComposeRemoveFile(${i})">×</button></span>`
    )
    .join('');
  const field = (id, label, key, extra = '') =>
    `<label class="mail-field"><span>${label}</span><input id="${id}" ${extra} value="${adminEscape(c[key] || '')}" oninput="adminComposeField('${key}', this.value)"></label>`;
  return `<article class="inbox-view mail-compose" id="adminMessageView">
    <header class="mail-compose-head"><h3>${c.replyTo ? 'Antwoord' : c.id ? 'Concept' : 'Nieuwe mail'}</h3><button type="button" class="admin-ghost" onclick="adminComposeCancel()">Sluiten</button></header>
    <p class="mail-from">Van: Jop Schreurs | Savour &lt;contact@savour.page&gt;</p>
    ${field('mailTo', 'Aan', 'to', 'list="mailAccounts" autocomplete="off" placeholder="naam@voorbeeld.nl, meer adressen met een komma"')}
    <datalist id="mailAccounts">${accounts}</datalist>
    ${c.showCc ? field('mailCc', 'Cc', 'cc') + field('mailBcc', 'Bcc', 'bcc') : '<button type="button" class="mail-cc-toggle" onclick="adminMailbox.compose.showCc=true;renderAdminMessages()">Cc / Bcc toevoegen</button>'}
    ${field('mailSubject', 'Onderwerp', 'subject')}
    <textarea id="mailBody" class="mail-body" rows="14" placeholder="Schrijf je bericht" oninput="adminComposeField('body', this.value)">${adminEscape(c.body || '')}</textarea>
    <div class="mail-files">${files}<label class="admin-ghost mail-attach">📎 Bijlage toevoegen<input type="file" multiple hidden onchange="adminComposeFiles(this)"></label>${total ? `<small>${adminFileSize(total)} van 3 MB</small>` : ''}</div>
    <label class="mail-sig-check"><input type="checkbox" ${c.signature ? 'checked' : ''} onchange="adminMailbox.compose.signature=this.checked;renderAdminMessages()"> Handtekening toevoegen <button type="button" class="mail-link" onclick="adminSignatureEdit()">aanpassen</button></label>
    ${c.signature ? `<div class="mail-sig-preview">${adminSignatureHtml(adminMailbox.signature) || '<small>Nog geen handtekening.</small>'}</div>` : ''}
    <div class="mail-compose-actions"><button type="button" id="mailSendBtn" class="admin-ghost is-primary" onclick="adminComposeSend()">Versturen</button><button type="button" class="admin-ghost" onclick="adminComposeSaveDraft()">Concept bewaren</button>${c.id ? `<button type="button" class="admin-ghost admin-danger" onclick="adminTrash('mail', ${Number(c.id)})">Concept weggooien</button>` : ''}</div>
  </article>`;
}

function adminSignatureEditorHtml() {
  const sig = adminMailbox.signature || { text: '', image: '', width: 600 };
  return `<article class="inbox-view mail-compose" id="adminMessageView">
    <header class="mail-compose-head"><h3>Handtekening</h3><button type="button" class="admin-ghost" onclick="adminMailFolder(adminMailbox.folder)">Sluiten</button></header>
    <p class="admin-note">Staat onder elke mail die je vanuit het beheer verstuurt. Eerst de tekst, daaronder de afbeelding.</p>
    <label class="mail-field is-block"><span>Tekst</span><textarea id="sigText" rows="5">${adminEscape(sig.text || '')}</textarea></label>
    <label class="mail-field is-block"><span>Afbeelding (adres)</span><input id="sigImage" value="${adminEscape(sig.image || '')}" placeholder="https://…" oninput="$('sigPreviewImg').src=this.value"></label>
    <div class="mail-sig-tools"><label class="admin-ghost mail-attach">Andere afbeelding kiezen<input type="file" accept="image/png,image/jpeg,image/gif,image/webp" hidden onchange="adminSignatureUpload(this)"></label><label class="mail-field is-inline"><span>Breedte</span><input id="sigWidth" type="number" min="120" max="700" step="10" value="${Number(sig.width) || 600}"></label><button type="button" class="admin-ghost" onclick="$('sigImage').value='';$('sigPreviewImg').removeAttribute('src')">Afbeelding weghalen</button></div>
    <div class="mail-sig-preview"><img id="sigPreviewImg" class="mail-sig-img" ${sig.image ? `src="${adminEscape(sig.image)}"` : ''} alt=""></div>
    <div class="mail-compose-actions"><button type="button" class="admin-ghost is-primary" onclick="adminSignatureSave()">Opslaan</button></div>
  </article>`;
}

function renderAdminMessages() {
  const host = $('adminMessages');
  if (!host) return;
  const live = adminLiveMessages();
  const unread = live.filter(m => !m.read_at).length;
  renderAdminMessageBadge(unread);
  const mb = adminMailbox;
  const mails = mb.mails || [];
  const sent = mails.filter(x => !x.deleted_at && x.status !== 'concept');
  const drafts = mails.filter(x => !x.deleted_at && x.status === 'concept');
  const trashMsgs = adminMessages.filter(m => m.deleted_at);
  const trashMails = mails.filter(x => x.deleted_at);
  const q = ($('adminMessageSearch')?.value || '').trim().toLowerCase();
  const hit = (...v) =>
    !q ||
    v.some(x =>
      String(x || '')
        .toLowerCase()
        .includes(q)
    );
  const folderBtn = (key, label, n, icon) =>
    `<button type="button" class="${mb.folder === key ? 'is-on' : ''}" onclick="adminMailFolder('${key}')"><span aria-hidden="true">${icon}</span>${label}${n ? `<small>${n}</small>` : ''}</button>`;
  const msgRow = m =>
    `<button type="button" class="inbox-row${m.read_at || m.deleted_at ? '' : ' is-unread'}${m.id === adminMessageOpen ? ' is-open' : ''}" onclick="openAdminMessage(${Number(m.id)})"><span class="inbox-avatar${m.kind === 'bug' ? ' is-bug' : ''}">${adminEscape(adminMailInitials(m.name || m.email))}</span><span class="inbox-main"><span class="inbox-line"><b>${adminEscape(m.name || m.email || 'Onbekend')}</b><time>${adminMailDate(m.created_at)}</time></span><span class="inbox-subject">${m.kind === 'bug' ? '<span class="admin-message-kind is-bug">Bug</span> ' : ''}${adminEscape(m.subject || '(geen onderwerp)')}${mails.some(x => x.reply_to_message === m.id && x.status === 'verzonden') ? ' <span class="mail-replied" title="Beantwoord">↩</span>' : ''}</span><span class="inbox-snippet">${adminEscape(String(m.message || '').slice(0, 110))}</span></span></button>`;
  const mailRow = x =>
    `<button type="button" class="inbox-row${x.id === mb.open || x.id === mb.compose?.id ? ' is-open' : ''}" onclick="openAdminMail(${Number(x.id)})"><span class="inbox-avatar is-out">${adminEscape(adminMailInitials(x.to_addr))}</span><span class="inbox-main"><span class="inbox-line"><b>${x.status === 'concept' ? '<span class="mail-draft-label">Concept</span> ' : ''}Aan: ${adminEscape(x.to_addr || '(nog niemand)')}</b><time>${adminMailDate(x.sent_at || x.updated_at)}</time></span><span class="inbox-subject">${x.status === 'mislukt' ? '<span class="admin-message-kind is-bug">Mislukt</span> ' : ''}${adminEscape(x.subject || '(geen onderwerp)')}${(x.attachments || []).length ? ' 📎' : ''}</span><span class="inbox-snippet">${adminEscape(
      String(x.body || '')
        .replace(/\n>.*$/s, '')
        .slice(0, 110)
    )}</span></span></button>`;
  let rows = '';
  let tools = '';
  if (mb.folder === 'inbox') {
    const tab = (key, label, n) =>
      `<button type="button" class="${adminMessageFilter === key ? 'is-on' : ''}" onclick="setAdminMessageFilter('${key}')">${label}${n ? ` <small>${n}</small>` : ''}</button>`;
    tools = `<nav class="inbox-filter">${tab('all', 'Alles', 0)}${tab('unread', 'Ongelezen', unread)}${tab('mail', 'Mail', live.filter(m => m.kind === 'mail' && !m.read_at).length)}${tab('contact', 'Contact', 0)}${tab('bug', 'Bugs', live.filter(m => m.kind === 'bug' && !m.read_at).length)}</nav>`;
    rows = live
      .filter(
        m =>
          (adminMessageFilter === 'all' ||
            (adminMessageFilter === 'unread' && !m.read_at) ||
            (adminMessageFilter === 'bug' ? m.kind === 'bug' : adminMessageFilter === m.kind)) &&
          hit(m.subject, m.name, m.email, m.message)
      )
      .map(msgRow)
      .join('');
  } else if (mb.folder === 'sent')
    rows = sent
      .filter(x => hit(x.to_addr, x.cc, x.subject, x.body))
      .map(mailRow)
      .join('');
  else if (mb.folder === 'drafts')
    rows = drafts
      .filter(x => hit(x.to_addr, x.subject, x.body))
      .map(mailRow)
      .join('');
  else
    rows =
      trashMsgs
        .filter(m => hit(m.subject, m.name, m.email, m.message))
        .map(msgRow)
        .join('') +
      trashMails
        .filter(x => hit(x.to_addr, x.subject, x.body))
        .map(mailRow)
        .join('');
  if (!rows)
    rows = `<p class="admin-note">${mb.folder === 'inbox' ? 'Geen berichten met dit filter.' : mb.folder === 'sent' ? (mb.ready ? 'Nog niets verstuurd vanuit het beheer.' : mb.error ? `Laden mislukt: ${adminEscape(mb.error)}` : 'Laden…') : mb.folder === 'drafts' ? 'Geen concepten.' : 'De prullenbak is leeg.'}</p>`;

  let view;
  if (mb.compose) view = adminComposeHtml(mb.compose);
  else if (mb.open === 'handtekening') view = adminSignatureEditorHtml();
  else if (mb.open === 'ontvangen') view = adminInboundHtml();
  else if (adminMessageOpen && adminMessages.find(m => m.id === adminMessageOpen)) {
    const open = adminMessages.find(m => m.id === adminMessageOpen);
    const replies = mails
      .filter(x => x.reply_to_message === open.id && x.status !== 'concept' && !x.deleted_at)
      .sort((a, b) => (a.sent_at < b.sent_at ? -1 : 1));
    const thread = replies.length
      ? `<div class="mail-thread"><h4>Jouw ${replies.length === 1 ? 'antwoord' : 'antwoorden'}</h4>${replies
          .map(
            x =>
              `<button type="button" class="mail-thread-item" onclick="openAdminMail(${Number(x.id)})"><b>${adminFormatDate(x.sent_at)}</b><span>${adminEscape(
                String(x.body || '')
                  .replace(/\n>.*$/s, '')
                  .trim()
                  .slice(0, 220)
              )}</span></button>`
          )
          .join('')}</div>`
      : '';
    const actions = open.deleted_at
      ? `<button type="button" class="admin-ghost" onclick="adminTrash('bericht', ${Number(open.id)}, 'terug')">Terugzetten</button><button type="button" class="admin-ghost admin-danger" onclick="adminTrash('bericht', ${Number(open.id)}, 'definitief')">Definitief verwijderen</button>`
      : `<button type="button" class="admin-ghost is-primary" onclick="adminReplyMessage(${Number(open.id)})">↩ Beantwoorden</button><button type="button" class="admin-ghost" onclick="adminForwardMessage(${Number(open.id)})">↪ Doorsturen</button>${open.read_at ? `<button type="button" class="admin-ghost" onclick="adminMarkMessage(${Number(open.id)}, false)">Markeer als ongelezen</button>` : ''}<button type="button" class="admin-ghost admin-danger" onclick="adminTrash('bericht', ${Number(open.id)})">Verwijderen</button>`;
    view = `<article class="inbox-view" id="adminMessageView"><header><div><span class="admin-message-kind ${open.kind === 'bug' ? 'is-bug' : ''}">${{ bug: 'Bugmelding', mail: 'Mail' }[open.kind] || 'Contact'}</span><h3>${adminEscape(open.subject || '(geen onderwerp)')}</h3><p class="inbox-from"><b>${adminEscape(open.name || '')}</b> ${adminEscape(open.email || '')}</p><p class="inbox-meta">${adminFormatDate(open.created_at)}${open.page ? ` · pagina ${adminEscape(open.page)}` : ''}${open.language ? ` · taal ${adminEscape(open.language)}` : ''}${open.has_screenshot ? ' · screenshot staat in de mail' : ''}</p></div></header>
      <div class="admin-message-actions">${actions}</div>
      <div class="admin-message-text">${adminEscape(open.message)}</div>${(open.attachments || []).length ? `<div class="mail-files" id="mailInboundFiles">${open.attachments.map(f => `<span class="mail-file">📎 ${adminEscape(f.name)}</span>`).join('')}<button type="button" class="admin-ghost" onclick="adminInboundFiles(${Number(open.id)})">Bijlagen openen</button></div>` : ''}${thread}</article>`;
  } else if (mb.open && mails.find(x => x.id === mb.open)) {
    const x = mails.find(y => y.id === mb.open);
    const files = (x.attachments || [])
      .map(f => `<span class="mail-file">📎 ${adminEscape(f.name)} <small>${adminFileSize(f.size)}</small></span>`)
      .join('');
    const actions = x.deleted_at
      ? `<button type="button" class="admin-ghost" onclick="adminTrash('mail', ${Number(x.id)}, 'terug')">Terugzetten</button><button type="button" class="admin-ghost admin-danger" onclick="adminTrash('mail', ${Number(x.id)}, 'definitief')">Definitief verwijderen</button>`
      : `<button type="button" class="admin-ghost is-primary" onclick="adminForwardMail(${Number(x.id)}, true)">Opnieuw versturen</button><button type="button" class="admin-ghost" onclick="adminForwardMail(${Number(x.id)})">↪ Doorsturen</button><button type="button" class="admin-ghost admin-danger" onclick="adminTrash('mail', ${Number(x.id)})">Verwijderen</button>`;
    view = `<article class="inbox-view" id="adminMessageView"><header><div><span class="admin-message-kind ${x.status === 'mislukt' ? 'is-bug' : ''}">${x.status === 'mislukt' ? 'Niet verstuurd' : 'Verzonden'}</span><h3>${adminEscape(x.subject || '(geen onderwerp)')}</h3><p class="inbox-from">Aan: <b>${adminEscape(x.to_addr)}</b>${x.cc ? `<br>Cc: ${adminEscape(x.cc)}` : ''}${x.bcc ? `<br>Bcc: ${adminEscape(x.bcc)}` : ''}</p><p class="inbox-meta">${adminFormatDate(x.sent_at || x.updated_at)}${x.error ? ` · ${adminEscape(x.error)}` : ''}</p></div></header>
      <div class="admin-message-actions">${actions}</div>
      <div class="admin-message-text">${adminEscape(x.body)}</div>${files ? `<div class="mail-files">${files}</div>` : ''}<div class="mail-sig-preview is-sent">${adminSignatureHtml(adminMailbox.signature)}</div></article>`;
  } else
    view =
      '<div class="inbox-view is-empty" id="adminMessageView"><p>Kies links een bericht, of schrijf een nieuwe mail.</p></div>';

  const focused = document.activeElement?.id === 'adminMessageSearch';
  host.innerHTML = `<div class="inbox mailbox">
    <div class="inbox-list">
      <div class="mail-top"><button type="button" class="admin-ghost is-primary mail-new" onclick="adminCompose()">✎ Nieuwe mail</button><button type="button" class="admin-ghost" onclick="adminSignatureEdit()">Handtekening</button></div><button type="button" class="mail-setup-link" onclick="adminInboundOpen()">✉ Mail ontvangen instellen</button>
      <nav class="mail-folders">${folderBtn('inbox', 'Postvak IN', unread, '📥')}${folderBtn('sent', 'Verzonden', 0, '📤')}${folderBtn('drafts', 'Concepten', drafts.length, '📝')}${folderBtn('trash', 'Prullenbak', 0, '🗑')}</nav>
      <div class="inbox-tools"><input id="adminMessageSearch" type="search" placeholder="Zoek in ${mb.folder === 'inbox' ? 'berichten' : 'deze map'}" value="${adminEscape(q)}" oninput="renderAdminMessages()">${tools}</div>
      <div class="inbox-rows">${rows}</div>
    </div>
    ${view}</div>`;
  if (focused) {
    const input = $('adminMessageSearch');
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }
}

async function adminMarkMessage(id, read) {
  const before = adminMessages.map(m => ({ ...m }));
  const now = new Date().toISOString();
  adminMessages = adminMessages.map(m =>
    id === 'all' || m.id === id ? { ...m, read_at: read ? m.read_at || now : null } : m
  );
  renderAdminMessages();
  renderAdminHomeActions();
  try {
    await adminApi('mark_message', { id, read });
  } catch (e) {
    adminMessages = before;
    renderAdminMessages();
  }
}

// ---- Import service (api/admin.js, tabel recipe_intakes; klantkant is api/aanleveren.js) ----
// Per aanvraag: goedkeuren/afwijzen → (klant betaalt en levert aan) → inlezen met de Savour-lezer, nakijken
// en in het keukenteam laden → vrijgeven. Ingelezen concepten staan alleen in deze browser tot je ze inlaadt.
let adminIntakes = [];
let adminIntakeFreeLeft = 0;
const adminIntakeDrafts = {};
const INTAKE_STATUS = {
  aanvraag: 'Nieuwe aanvraag',
  goedgekeurd: 'Wacht op betaling',
  afgewezen: 'Afgewezen',
  betaald: 'Betaald, wacht op aanlevering',
  ingediend: 'Aangeleverd',
  bezig: 'Bezig met inladen',
  klaar: 'Klaar en vrijgegeven'
};

async function loadAdminIntakes() {
  const host = $('adminIntakes');
  if (!host) return;
  try {
    const d = await adminApi('intakes');
    adminIntakes = d.intakes || [];
    adminIntakeFreeLeft = d.free_left ?? 0;
    renderAdminIntakes();
  } catch (e) {
    host.innerHTML = `<p class="admin-panel-note">Aanvragen konden niet worden geladen: ${adminEscape(e.message)}. Is supabase/2026-10-27-aanleveringen.sql uitgevoerd?</p>`;
  }
}

function adminFileSize(bytes) {
  return bytes > 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} kB`;
}

const adminEuro = cents =>
  cents == null ? 'in overleg' : cents === 0 ? 'gratis' : `€${(cents / 100).toFixed(2).replace('.', ',')}`;

// De mappen die de klant opgaf (één per regel).
const adminIntakeFolders = i =>
  String(i.folders || '')
    .split('\n')
    .map(x => x.trim())
    .filter(Boolean);

function renderAdminIntakes() {
  const host = $('adminIntakes');
  if (!host) return;
  const todo = adminIntakes.filter(i => ['aanvraag', 'ingediend'].includes(i.status)).length;
  const badge = $('adminIntakeBadge');
  if (badge) {
    badge.hidden = !todo;
    badge.textContent = todo;
  }
  if ($('adminIntakeCount'))
    $('adminIntakeCount').textContent = `${adminIntakes.length} in totaal · ${todo} wacht op jou`;
  renderAdminHomeActions();
  const open = new Set([...host.querySelectorAll('details[open]')].map(d => d.dataset.id));
  // Afgeronde (vrijgegeven) en afgewezen aanvragen staan in het archief onderaan, dichtgeklapt.
  const done = i => ['klaar', 'afgewezen'].includes(i.status);
  const active = adminIntakes.filter(i => !done(i));
  const archive = adminIntakes.filter(done);
  host.innerHTML =
    (active.map(i => renderAdminIntake(i, open.has(String(i.id)))).join('') ||
      '<p class="admin-panel-note">Geen lopende aanvragen.</p>') +
    (archive.length
      ? `<details class="admin-intake-archive" data-id="archief"${open.has('archief') ? ' open' : ''}><summary>Archief · ${archive.length} afgerond of afgewezen</summary>${archive.map(i => renderAdminIntake(i, open.has(String(i.id)))).join('')}</details>`
      : '');
}

function renderAdminIntake(i, isOpen) {
  const id = Number(i.id);
  const who = i.restaurant || i.name || i.email || `Aanvraag ${id}`;
  const files = i.files || [];
  const block = (label, text) =>
    text ? `<h4 class="admin-intake-h">${label}</h4><div class="admin-message-text">${adminEscape(text)}</div>` : '';
  const price = i.price_cents ?? i.package_cents;
  let step = '';
  if (['aanvraag', 'afgewezen'].includes(i.status)) {
    // De prijs volgt uit het pakket; alleen bij "meer dan 1000 recepten" (of onbekend) vul je hem zelf in.
    const price =
      i.package_cents == null
        ? `<label>Prijs import service (€)<input id="intakePrice${id}" type="number" min="0" step="0.01" placeholder="bijv. 250"></label>`
        : `<p class="admin-panel-note">Prijs volgens pakket: <b>${adminEuro(i.package_cents)}</b> + abonnement Savour Zakelijk.</p>`;
    const free = `<label class="admin-check"><input type="checkbox" id="intakeFree${id}"${adminIntakeFreeLeft ? '' : ' disabled'}> Gratis inladen (introductie, nog ${adminIntakeFreeLeft} van 5 plekken)</label>`;
    step = `<div class="admin-intake-step">${price}${free}<div class="admin-message-actions"><button class="admin-refresh" onclick="adminApproveIntake(${id})">Goedkeuren en betaallink mailen</button>${i.status === 'aanvraag' ? `<button class="admin-ghost admin-danger" onclick="adminRejectIntake(${id})">Afwijzen</button>` : ''}</div></div>`;
  } else if (i.status === 'goedgekeurd')
    step = `<p class="admin-panel-note">Goedgekeurd op ${adminFormatDate(i.approved_at)} voor ${adminEuro(i.price_cents)} + abonnement Savour Zakelijk. De klant heeft de betaallink per mail.</p><div class="admin-intake-link"><input readonly value="${adminEscape(i.link)}" onclick="this.select()"><button class="admin-ghost" onclick="adminCopyIntakeLink(${id})">Kopieer link</button><button class="admin-ghost" onclick="adminApproveIntake(${id}, true)">Mail opnieuw sturen</button></div>`;
  else if (i.status === 'betaald')
    step = `<p class="admin-panel-note">Betaald op ${adminFormatDate(i.paid_at)}. De klant kan nu aanleveren via zijn link.</p>`;
  else if (['ingediend', 'bezig'].includes(i.status)) step = renderAdminIntakeImport(i);
  else if (i.status === 'klaar')
    step = `<p class="admin-panel-note">Vrijgegeven op ${adminFormatDate(i.released_at)} met ${Number(i.imported_count) || 0} recepten. Aangeleverde bestanden en gegevens gewist op ${adminFormatDate(i.wiped_at)}.</p>`;
  const members = (i.members || []).length
    ? `<h4 class="admin-intake-h">Leden</h4><ul class="admin-intake-files">${i.members.map(m => `<li>${adminEscape(m.email)}<small>${m.role === 'editor' ? 'mag bewerken' : 'mag bekijken'}</small></li>`).join('')}</ul>`
    : '';
  const fileList =
    files.length && !i.wiped_at
      ? `<h4 class="admin-intake-h">Bestanden (${files.length})</h4><ul class="admin-intake-files">${files.map(f => `<li><button class="admin-link" onclick="adminDownloadIntakeFile(${id}, '${escJs(f.name)}')">${adminEscape(f.name.replace(/^[a-z0-9]+-/, ''))}</button><small>${adminFileSize(f.size)}</small></li>`).join('')}</ul>`
      : '';
  return `<details class="admin-message${['aanvraag', 'ingediend'].includes(i.status) ? ' is-unread' : ''}" data-id="${id}"${isOpen ? ' open' : ''}>
  <summary><span class="admin-message-dot" aria-hidden="true"></span><span class="admin-message-kind">${adminEscape(INTAKE_STATUS[i.status] || i.status)}</span><b>${adminEscape(who)}</b><span class="admin-message-from">${adminEscape(i.package_label || 'pakket onbekend')} · ${i.seats ? `${Number(i.seats)} plekken` : 'grootte onbekend'}</span><time>${adminFormatDate(i.submitted_at || i.created_at)}</time></summary>
  <div class="admin-message-body">
    <p class="admin-message-meta">${adminEscape(i.name || '')} · <a href="mailto:${adminEscape(i.email)}">${adminEscape(i.email)}</a> · ${adminEscape((i.language || 'nl').toUpperCase())} · aangevraagd ${adminFormatDate(i.created_at)}</p>
    ${block('Bij de aanvraag', i.request_notes)}${step}
    ${block('Indeling', i.structure)}${block('Mappen', i.folders)}${block('Welk recept in welke map', i.match)}${block('Opmerkingen', i.notes)}${members}${fileList}
    <div class="admin-message-actions"><button class="admin-ghost admin-danger" onclick="adminDeleteIntake(${id})">Aanvraag verwijderen</button></div>
  </div>
</details>`;
}

// Inlezen en inladen: concepten uit de lezer, per recept een map, aan/uit en na te kijken.
function renderAdminIntakeImport(i) {
  const id = Number(i.id);
  const drafts = adminIntakeDrafts[id];
  const done = Number(i.imported_count) || 0;
  const head = `<p class="admin-panel-note">${done ? `${done} recepten staan al in het keukenteam. ` : ''}Lees de bestanden in met de Savour-lezer, kijk elk recept na en laad ze in het keukenteam “${adminEscape(i.restaurant || i.name || '')}” van de eigenaar.</p>`;
  const actions = `<div class="admin-message-actions"><button class="admin-refresh" onclick="adminReadIntake(${id})">${drafts ? 'Opnieuw inlezen' : 'Recepten inlezen'}</button><label class="admin-ghost admin-file-btn">Nagekeken bestand (JSON)<input type="file" accept=".json,application/json" hidden onchange="adminIntakeJson(${id}, this)"></label>${done ? `<button class="admin-refresh" onclick="adminReleaseIntake(${id})">Keukenteam vrijgeven</button>` : ''}</div>${renderAdminIntakeSetup(i)}`;
  if (!drafts) return head + actions;
  if (drafts.busy) return head + `<p class="admin-panel-note">${adminEscape(drafts.busy)}</p>`;
  const folders = adminIntakeFolders(i);
  const options = sel =>
    [...new Set(['', ...folders, sel || ''])]
      .map(
        f =>
          `<option value="${adminEscape(f)}"${f === sel ? ' selected' : ''}>${f ? adminEscape(f) : '(geen submap)'}</option>`
      )
      .join('');
  const chosen = drafts.list.filter(d => d.use).length;
  const rows = drafts.list
    .map(
      (d, n) =>
        `<li class="admin-draft${d.needsReview ? ' is-review' : ''}"><label class="admin-draft-use"><input type="checkbox"${d.use ? ' checked' : ''} onchange="adminIntakeDraft(${id}, ${n}, 'use', this.checked)"></label><div class="admin-draft-main"><input class="admin-draft-title" value="${adminEscape(d.title)}" onchange="adminIntakeDraft(${id}, ${n}, 'title', this.value)"><small>${adminEscape(d.sourceFile || '')} · ${d.ingredients.length} ingrediënten · ${d.steps.length} stappen${d.needsReview ? ' · nakijken' : ''}</small><details><summary>Nakijken</summary><label>Opbrengst<input value="${adminEscape(d.yield || '')}" onchange="adminIntakeDraft(${id}, ${n}, 'yield', this.value)"></label><label>Ingrediënten (één per regel)<textarea rows="6" onchange="adminIntakeDraft(${id}, ${n}, 'ingredients', this.value)">${adminEscape(d.ingredients.join('\n'))}</textarea></label><label>Bereiding (één stap per regel)<textarea rows="6" onchange="adminIntakeDraft(${id}, ${n}, 'steps', this.value)">${adminEscape(d.steps.join('\n'))}</textarea></label></details></div><select onchange="adminIntakeDraft(${id}, ${n}, 'folder', this.value)" aria-label="Map">${options(d.folder)}</select></li>`
    )
    .join('');
  const failed = drafts.failed.length
    ? `<p class="admin-panel-note">Niet gelukt: ${drafts.failed.map(f => adminEscape(`${f.name} (${f.error})`)).join(', ')}</p>`
    : '';
  return `${head}${failed}<p class="admin-panel-note"><b>${drafts.list.length}</b> recepten gelezen, ${chosen} geselecteerd. Oranje = de lezer twijfelde: kijk die extra goed na.</p><ul class="admin-drafts">${rows}</ul><div class="admin-message-actions"><button class="admin-refresh" onclick="adminImportIntake(${id})">${chosen} recepten in het keukenteam laden</button><button class="admin-ghost" onclick="adminReadIntake(${id})">Opnieuw inlezen</button>${done ? `<button class="admin-refresh" onclick="adminReleaseIntake(${id})">Keukenteam vrijgeven</button>` : ''}</div>`;
}

// Inrichten vóór het vrijgeven: meekijken (als editor in het keukenteam, met je eigen account en eventueel een
// tweede bestaand account) of eenmalig inloggen als de eigenaar (werkvloer-accounts, categorieën, omrekenknoppen).
function renderAdminIntakeSetup(i) {
  const id = Number(i.id);
  const helpers = Array.isArray(i.helpers) ? i.helpers.length : 0;
  const link = adminIntakeOwnerLinks[id];
  return `<details class="admin-intake-setup"><summary>Inrichten en nakijken in de app</summary>
<p class="admin-panel-note">${helpers ? `<b>${helpers}</b> ${helpers === 1 ? 'account kijkt' : 'accounts kijken'} mee als editor. ` : ''}Meekijken zet je eigen account (en eventueel een extra bestaand account) als editor in dit keukenteam: je ziet en bewerkt de recepten in de gewone app. Bij het vrijgeven gaan meekijkers er automatisch uit.</p>
<div class="admin-message-actions"><input id="intakeHelper${id}" type="email" placeholder="Extra account (optioneel)" aria-label="Extra account"><button class="admin-refresh" onclick="adminIntakeHelpers(${id})">Meekijken en bewerken</button>${helpers ? `<button class="admin-ghost" onclick="adminIntakeHelpersStop(${id})">Stoppen met meekijken</button>` : ''}</div>
<p class="admin-panel-note">Werkvloer-accounts, categorieën en omrekenknoppen kan alleen de eigenaar instellen. Inloggen als eigenaar geeft een eenmalige link (één uur geldig). Open die in een privévenster, zodat je eigen sessie blijft staan. Het wachtwoord van de klant verandert niet.</p>
<div class="admin-message-actions"><button class="admin-ghost" onclick="adminIntakeOwnerLink(${id})">Inloggen als eigenaar</button></div>${link ? `<div class="admin-intake-link"><input readonly value="${adminEscape(link)}" onclick="this.select()"><button class="admin-ghost" onclick="navigator.clipboard?.writeText(this.previousElementSibling.value).then(() => toast('Link gekopieerd'))">Kopieer link</button></div>` : ''}
</details>`;
}
const adminIntakeOwnerLinks = {};

async function adminIntakeHelpers(id) {
  try {
    const d = await adminApi('intake_helpers', { id, extra_email: $(`intakeHelper${id}`)?.value || '' });
    toast(
      `Je kijkt mee als editor (${d.helpers} ${d.helpers === 1 ? 'account' : 'accounts'}). Open Keukenteams in de app.`
    );
  } catch (e) {
    toast(e.message || 'Meekijken lukte niet');
  }
  await loadAdminIntakes();
}

async function adminIntakeHelpersStop(id) {
  try {
    await adminApi('intake_helpers_stop', { id });
    toast('Meekijken gestopt');
  } catch (e) {
    toast(e.message || 'Stoppen lukte niet');
  }
  await loadAdminIntakes();
}

async function adminIntakeOwnerLink(id) {
  if (
    !(await askConfirm(
      'Inloggen als eigenaar?\n\nJe krijgt een eenmalige link van één uur. Open hem in een privévenster en richt het account in. Gebruik dit alleen om in te richten waar de klant om vroeg.',
      { confirmLabel: 'Link maken' }
    ))
  )
    return;
  try {
    const d = await adminApi('intake_owner_link', { id });
    adminIntakeOwnerLinks[id] = d.link;
    renderAdminIntakes();
  } catch (e) {
    toast(e.message || 'Link maken lukte niet');
  }
}

// Een bestand met nagekeken recepten (bijv. door Claude voorbereid): een lijst met title, yield, ingredients,
// steps, folder en eventueel needsReview. Het komt in dezelfde nakijklijst als de lezer; er gaat nog niets in het team.
async function adminIntakeJson(id, input) {
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  try {
    const raw = JSON.parse(await file.text());
    const items = Array.isArray(raw) ? raw : Array.isArray(raw?.recipes) ? raw.recipes : [];
    const lines = v => (Array.isArray(v) ? v : String(v || '').split('\n')).map(x => String(x).trim()).filter(Boolean);
    const list = items
      .filter(r => r && (r.title || lines(r.ingredients).length))
      .map(r => ({
        title: String(r.title || 'Recept').trim(),
        yield: String(r.yield || r.yield_text || '').trim(),
        ingredients: lines(r.ingredients),
        steps: lines(r.steps),
        folder: String(r.folder || '').trim(),
        sourceFile: String(r.sourceFile || r.source || file.name),
        needsReview: !!r.needsReview,
        use: r.use !== false
      }));
    if (!list.length) return toast('Geen recepten gevonden in dit bestand');
    adminIntakeDrafts[id] = { list, failed: [] };
    renderAdminIntakes();
    toast(`${list.length} recepten klaargezet om na te kijken`);
  } catch (e) {
    toast('Dit bestand kon niet gelezen worden: ' + (e.message || 'geen geldige JSON'));
  }
}

function adminIntakeDraft(id, n, field, value) {
  const d = adminIntakeDrafts[id]?.list?.[n];
  if (!d) return;
  d[field] =
    field === 'ingredients' || field === 'steps'
      ? String(value)
          .split('\n')
          .map(x => x.trim())
          .filter(Boolean)
      : value;
  if (field === 'use') renderAdminIntakes();
}

// Bestanden van de klant ophalen (tijdelijke downloadlinks) en met dezelfde lezer als in de app inlezen.
async function adminReadIntake(id) {
  const i = adminIntakes.find(x => x.id === id);
  if (!i) return;
  const folders = adminIntakeFolders(i);
  const guess = d => {
    const hay = `${d.sourceFile || ''} ${d.title || ''}`.toLowerCase();
    return folders.find(f => hay.includes(f.toLowerCase())) || '';
  };
  adminIntakeDrafts[id] = { busy: 'Bestanden ophalen…', list: [], failed: [] };
  renderAdminIntakes();
  const list = [];
  const failed = [];
  let n = 0;
  aiBatchChoice = null; // de vraag "veel AI-imports" opnieuw stellen per aanlevering
  for (const f of i.files || []) {
    n++;
    adminIntakeDrafts[id].busy = `Lezen: ${n} van ${i.files.length} bestanden…`;
    renderAdminIntakes();
    const name = f.name.replace(/^[a-z0-9]+-/, '').replace(/_/g, ' ');
    try {
      const { url } = await adminApi('intake_file', { id, file: f.name });
      const blob = await (await fetch(url)).blob();
      const drafts = await readImportFile(new File([blob], name, { type: blob.type }));
      for (const d of drafts || [])
        list.push({
          title: d.title || 'Recept',
          yield: d.yield || '',
          ingredients: (d.ingredients || []).map(String),
          steps: (d.steps || []).map(String),
          sourceFile: d.sourceFile || name,
          needsReview: !!(d.needsReview || d._incomplete || d.readerConfidence === 'low'),
          use: !d._incomplete
        });
    } catch (e) {
      failed.push({ name, error: e?.message || 'mislukt' });
    }
  }
  list.forEach(d => (d.folder = guess(d)));
  adminIntakeDrafts[id] = { list, failed };
  renderAdminIntakes();
}

async function adminImportIntake(id) {
  const drafts = adminIntakeDrafts[id];
  const chosen = (drafts?.list || []).filter(d => d.use);
  if (!chosen.length) return toast('Kies eerst recepten');
  if (
    !(await askConfirm(
      `${chosen.length} recepten in het keukenteam laden?\n\nZe komen in het keukenteam van de eigenaar, in de gekozen submappen. De klant ziet ze pas na het vrijgeven.`,
      { confirmLabel: 'Inladen' }
    ))
  )
    return;
  try {
    for (let s = 0; s < chosen.length; s += 100) {
      drafts.busy = `Inladen: ${s} van ${chosen.length}…`;
      renderAdminIntakes();
      await adminApi('import_intake', {
        id,
        recipes: chosen
          .slice(s, s + 100)
          .map(d => ({ title: d.title, yield: d.yield, ingredients: d.ingredients, steps: d.steps, folder: d.folder }))
      });
    }
    delete adminIntakeDrafts[id];
    toast(`${chosen.length} recepten ingeladen`);
  } catch (e) {
    delete drafts.busy;
    toast(e.message || 'Inladen lukte niet');
  }
  await loadAdminIntakes();
}

async function adminApproveIntake(id, again) {
  const i = adminIntakes.find(x => x.id === id);
  if (!i) return;
  const free = !again && !!$(`intakeFree${id}`)?.checked;
  let cents = again ? i.price_cents : free ? 0 : i.package_cents;
  if (cents == null) {
    const raw = String($(`intakePrice${id}`)?.value || '')
      .replace(',', '.')
      .trim();
    if (!raw || !(Number(raw) >= 0)) return toast('Vul een prijs in voor dit pakket');
    cents = Math.round(Number(raw) * 100);
  }
  if (
    !again &&
    !(await askConfirm(
      `Aanvraag van ${i.restaurant || i.name} goedkeuren?

Import service: ${adminEuro(cents)}, plus het abonnement Savour Zakelijk. ${i.email} krijgt een mail met de link om te betalen en aan te leveren.`,
      { confirmLabel: 'Goedkeuren' }
    ))
  )
    return;
  try {
    await adminApi('approve_intake', { id, free, price_cents: cents });
    toast(again ? 'Mail opnieuw verstuurd' : 'Goedgekeurd; de klant heeft een mail');
    await loadAdminIntakes();
  } catch (e) {
    toast(e.message || 'Goedkeuren lukte niet');
  }
}

async function adminRejectIntake(id) {
  const i = adminIntakes.find(x => x.id === id);
  if (!i) return;
  const reason = await askText(
    `Aanvraag van ${i.restaurant || i.name} afwijzen\n\nDe klant krijgt een vriendelijke mail. Wil je er een reden bij zetten? (mag leeg)`,
    '',
    {
      confirmLabel: 'Afwijzen en mailen'
    }
  );
  if (reason === null || reason === undefined) return;
  try {
    await adminApi('reject_intake', { id, reason });
    toast('Afgewezen; de klant heeft een mail');
    await loadAdminIntakes();
  } catch (e) {
    toast(e.message || 'Afwijzen lukte niet');
  }
}

async function adminReleaseIntake(id) {
  const i = adminIntakes.find(x => x.id === id);
  if (!i) return;
  const n = (i.members || []).length + 1;
  if (
    !(await askConfirm(
      `Keukenteam van ${i.restaurant || i.name} vrijgeven?\n\n${n} ${n === 1 ? 'persoon krijgt' : 'personen krijgen'} een mail met een link om een wachtwoord te kiezen; de leden krijgen Pro en toegang tot het keukenteam. Daarna worden alle aangeleverde bestanden en gegevens gewist. Dit kan niet ongedaan worden gemaakt.`,
      { confirmLabel: 'Vrijgeven', danger: true }
    ))
  )
    return;
  try {
    const d = await adminApi('release_intake', { id });
    toast(`Vrijgegeven: ${d.sent} mail(s) verstuurd${d.failed?.length ? `, mislukt: ${d.failed.join(', ')}` : ''}`);
    await loadAdminIntakes();
  } catch (e) {
    toast(e.message || 'Vrijgeven lukte niet');
  }
}

function adminCopyIntakeLink(id) {
  const i = adminIntakes.find(x => x.id === id);
  if (!i) return;
  navigator.clipboard
    ?.writeText(i.link)
    .then(() => toast('Link gekopieerd'))
    .catch(() => toast('Kopiëren lukte niet; selecteer de link en kopieer hem zelf'));
}

// Downloadlinks zijn een uur geldig en worden per klik opgevraagd.
async function adminDownloadIntakeFile(id, file) {
  try {
    const { url } = await adminApi('intake_file', { id, file });
    const a = document.createElement('a');
    a.href = url;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
  } catch (e) {
    toast(e.message || 'Downloaden lukte niet');
  }
}

async function adminDeleteIntake(id) {
  const i = adminIntakes.find(x => x.id === id);
  if (!i) return;
  if (
    !(await askConfirm(
      `Aanvraag verwijderen?\n\nDe aanvraag van ${i.restaurant || i.name || 'deze keuken'} en alle aangeleverde bestanden worden verwijderd; de link werkt daarna niet meer. Recepten die al in het keukenteam staan blijven staan.`,
      { confirmLabel: 'Verwijderen', danger: true }
    ))
  )
    return;
  try {
    await adminApi('delete_intake', { id });
    adminIntakes = adminIntakes.filter(x => x.id !== id);
    renderAdminIntakes();
  } catch (e) {
    toast(e.message || 'Verwijderen lukte niet');
  }
}

// ---- Foutenlogboek (api/admin.js, tabel app_errors) ----

async function loadAdminErrors() {
  const body = $('adminErrorsBody');
  if (!body) return;
  try {
    const d = await adminApi('errors');
    const badge = $('adminErrorBadge');
    if (badge) {
      badge.hidden = !d.last24h;
      badge.textContent = d.last24h;
      badge.title = `${d.last24h} fouten in de laatste 24 uur`;
    }
    adminErrorsToday = d.last24h || 0;
    renderAdminHomeActions();
    if ($('adminErrorCount')) $('adminErrorCount').textContent = `${d.total} meldingen · laatste 30 dagen`;
    body.innerHTML =
      d.groups
        .map(
          g =>
            `<tr><td><div class="admin-error-msg">${adminEscape(g.message)}<small>${adminEscape(g.source || '')}${g.line ? `:${adminEscape(g.line)}` : ''}${g.version ? ` · versie ${adminEscape(g.version)}` : ''}</small></div></td><td>${adminEscape(g.count)}</td><td>${adminFormatDate(g.last)}</td><td>${g.pages.map(adminEscape).join('<br>') || '—'}</td><td>${g.devices.map(adminEscape).join('<br>')}${(g.agents || []).length ? `<small class="admin-error-agent">${g.agents.map(adminEscape).join('<br>')}</small>` : ''}</td></tr>`
        )
        .join('') || '<tr><td colspan="5">Geen fouten in de laatste 30 dagen.</td></tr>';
  } catch (e) {
    body.innerHTML = `<tr><td colspan="5">Fouten konden niet worden geladen: ${adminEscape(e.message)}. Is supabase/2026-10-25-foutenlogboek.sql uitgevoerd?</td></tr>`;
  }
}

async function adminClearErrors() {
  if (
    !(await askConfirm(
      'Alle foutmeldingen wissen?\n\nDoe dit als je de fouten hebt bekeken of opgelost. Nieuwe fouten verschijnen daarna weer vanzelf.',
      { confirmLabel: 'Alles wissen', danger: true }
    ))
  )
    return;
  try {
    await adminApi('clear_errors');
    toast('Foutmeldingen gewist');
    await loadAdminErrors();
  } catch (e) {
    alertAdmin(e.message);
  }
}

// ---- Accounts, abonnementen, omzet en kosten (api/admin.js) ----

let adminAccounts = [];
// Archief: accounts die 14 dagen niet actief waren. Alleen een weergave: er verandert niets aan het account.
// Komt iemand terug (inloggen of Savour openen), dan staat die vanzelf weer in de gewone lijst.
let adminArchiveOpen = false;
const ADMIN_ARCHIVE_DAYS = 14;
function adminLastSeen(a) {
  return Math.max(
    Date.parse(a.activity?.last || 0) || 0,
    Date.parse(a.last_sign_in_at || 0) || 0,
    Date.parse(a.created_at || 0) || 0
  );
}
function adminIsArchived(a) {
  return !a.active_now && adminLastSeen(a) < Date.now() - ADMIN_ARCHIVE_DAYS * 86400000;
}
function toggleAdminArchive() {
  adminArchiveOpen = !adminArchiveOpen;
  renderAdminAccounts();
}
// Herkomst van een account (api/admin.js, accountSource): bron, met de groep klein eronder.
function adminSourceCell(a) {
  // Zelf aangegeven (askSignupSource) gaat voor; de automatisch gevonden bron staat klein eronder.
  const auto = a.source ? `${adminEscape(a.source.name)} · ${adminEscape(a.source.group)}` : 'automatisch onbekend';
  const answered = a.answer && !['Overgeslagen', 'Niet beantwoord'].includes(a.answer);
  const note = a.answer && !answered ? ` · vraag ${a.answer.toLowerCase()}` : '';
  if (answered) {
    const other = a.answer_other ? `: ${adminEscape(a.answer_other)}` : '';
    return `<b>${adminEscape(a.answer)}${other}</b><small>zelf · ${auto}</small>`;
  }
  if (!a.source) return `<span class="admin-muted">onbekend${note}</span>`;
  return `${adminEscape(a.source.name)}<small>${adminEscape(a.source.group)}${note}</small>`;
}
// Samenvatting: wat accounts zelf aangaven, en wat Savour automatisch vond (alleen waar het bekend is).
function renderAdminSources() {
  const host = $('adminSources');
  if (!host) return;
  const line = (title, values, total) => {
    const count = new Map();
    for (const v of values) count.set(v, (count.get(v) || 0) + 1);
    const known = values.length;
    return known
      ? `<div><b>${title}</b> (${known} van ${total}): ${[...count.entries()]
          .sort((x, y) => y[1] - x[1])
          .map(([name, n]) => `${adminEscape(name)} <small>${n}</small>`)
          .join(' · ')}</div>`
      : '';
  };
  host.innerHTML =
    line(
      'Zelf aangegeven',
      adminAccounts.filter(a => a.answer).map(a => a.answer),
      adminAccounts.length
    ) +
    line(
      'Automatisch gevonden',
      adminAccounts.filter(a => a.source).map(a => a.source.name),
      adminAccounts.length
    );
}

const adminMoney = v =>
  v == null ? '—' : `€ ${Number(v).toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Activiteit: hoeveel accounts iets doen, nieuwe recepten per week en wat er gedeeld wordt (api/admin.js → activity).
async function loadAdminActivity() {
  const host = $('adminActivity');
  if (!host) return;
  try {
    renderAdminActivity(await adminApi('activity'));
  } catch (e) {
    if (!e.expired)
      host.innerHTML = `<p class="admin-note">Activiteit kon niet worden geladen: ${adminEscape(e.message)}</p>`;
  }
}

function renderAdminActivity(a) {
  const host = $('adminActivity');
  if (!host || !a) return;
  const tile = (label, value, note) =>
    `<div class="admin-stat"><div class="label">${adminEscape(label)}</div><div class="value">${adminEscape(value)}</div><div class="sub">${adminEscape(note)}</div></div>`;
  const top = Math.max(1, ...a.weeks.map(w => w.recipes));
  const day = iso => new Date(`${iso}T12:00:00`).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' });
  const bars = a.weeks
    .map(
      w =>
        `<div class="admin-week fin-hit" data-tip="${adminEscape(`Week van ${day(w.week)}: ${w.recipes} recepten · ${w.accounts} accounts`)}"><b style="height:${Math.max(2, (w.recipes / top) * 100)}%"></b><span>${adminEscape(day(w.week))}</span><small>${w.recipes}</small></div>`
    )
    .join('');
  host.innerHTML = `<div class="admin-stats-grid">
      ${tile('Actief deze week', a.active_7, 'accounts die een recept toevoegden of aanpasten')}
      ${tile('Actief deze maand', a.active_30, 'laatste 30 dagen')}
      ${tile('Nieuwe recepten', a.recipes_7, `deze week · ${a.recipes_30} in 30 dagen`)}
      ${tile('Recepten per account', a.median_recipes, 'mediaan: de helft heeft er meer')}
      ${tile('In keukenteams', a.team_recipes, 'recepten die met een team gedeeld zijn')}
      ${tile('Gedeelde links', a.shares, `${a.shares_30} nieuw in 30 dagen`)}
      ${tile('Favorieten', a.favorites, 'hartjes gezet')}
    </div>
    <h3 class="adsense-title">Nieuwe recepten per week</h3>
    <div class="admin-weeks">${bars}</div>`;
}

async function loadAdminOverview() {
  const money = $('adminMoney');
  try {
    const {
      accounts,
      totals: t,
      funnel,
      visitor_days: visitorDays,
      visitor_ranges: visitorRanges,
      visitor_stats: visitorNumbers
    } = await adminApi('overview', { own_visitor: adminOwnVisitorId() });
    // Bezoekers (cijfers, per dag, platform en laatste bezoeken) komen van de server, uit site_visits.
    if (Array.isArray(visitorDays)) {
      adminDashData.days = visitorDays;
      adminDashData.ranges = visitorRanges;
      renderAdminVisitorPeriod();
    }
    if (visitorNumbers) {
      Object.assign(adminDashData, visitorNumbers);
      adminDashData.accounts ??= (accounts || []).length;
      renderAdminStats();
    }
    adminAccounts = accounts || [];
    // Voor de tegels bovenaan het overzicht.
    Object.assign(adminDashData, {
      active_today: t.active_today,
      active_now: t.active_now,
      new_accounts_week: t.new_7_days,
      accounts: t.accounts,
      recipes: t.recipes
    });
    renderAdminStats();
    renderAdminActiveUsers();
    renderAdminFunnel(funnel);
    loadAdminActivity();
    adminTotals = t;
    renderAdminFinance();
    renderAdminHome();
    const openai = t.openai_this_month ? `$ ${t.openai_this_month.usd.toFixed(2)}` : '—';
    if (money)
      money.innerHTML = [
        [
          'Nu actief',
          t.active_now ?? '—',
          t.active_now == null ? 'SQL accountactiviteit nog draaien' : 'accounts, afgelopen 10 minuten'
        ],
        ['Accounts', t.accounts, `${t.new_7_days} nieuw deze week`],
        ['Niet bevestigd', t.unconfirmed, 'e-mail nog niet geverifieerd'],
        ['Gratis', t.free, 'accounts zonder Pro'],
        ['Proefperiode', t.trial, '7 dagen Pro'],
        ['Pro betaald', t.pro, 'eigen abonnement'],
        ['Teams', t.teams, `${t.team_members} teamleden met Pro`],
        ['Pro cadeau', t.gift, 'door jou gegeven'],
        ['Omzet per maand', adminMoney(t.mrr_eur), 'lopende abonnementen (MRR)'],
        ['Betaald via Stripe', adminMoney(t.stripe_30_days?.eur), 'afgelopen 30 dagen'],
        ['OpenAI-kosten', openai, t.openai_this_month ? 'deze maand' : 'koppel OPENAI_ADMIN_KEY'],
        ['AI-imports', t.ai_this_month, 'deze maand, alle accounts'],
        ['Recepten', t.recipes, 'in alle bibliotheken']
      ]
        .map(
          x =>
            `<div class="admin-stat"><div class="label">${adminEscape(x[0])}</div><div class="value">${adminEscape(x[1])}</div><div class="sub">${adminEscape(x[2])}</div></div>`
        )
        .join('');
    if ($('adminMoneyNote')) $('adminMoneyNote').textContent = `bijgewerkt ${adminFormatDate(new Date())}`;
    renderAdminAccounts();
    renderAdminActiveNow();
    renderAdminSources();
    renderAdminGrowth(adminAccounts);
    renderAdminTeams();
  } catch (error) {
    if (!error.expired) console.error('Admin overzicht laden mislukt', error);
    if (money)
      money.innerHTML = `<div class="admin-stat"><div class="label">Status</div><div class="value">Fout</div><div class="sub">${adminEscape(error.message)}</div></div>`;
  }
}

// Waar haken nieuwe gebruikers af? Elke stap als deel van de eerste stap, met de grootste daling gemarkeerd.
function renderAdminFunnel(funnel) {
  const host = $('adminFunnel');
  if (!host || !funnel?.length) return;
  const start = funnel[0][1] || 1;
  const drops = funnel.map(([, n], i) => (i ? funnel[i - 1][1] - n : 0));
  const worst = Math.max(...drops);
  host.innerHTML = `<div class="funnel">${funnel
    .map(([label, n], i) => {
      const lost = drops[i];
      return `<div class="funnel-row${lost && lost === worst ? ' is-worst' : ''}"><span>${adminEscape(label)}</span><i><b style="width:${(n / start) * 100}%"></b></i><strong>${n}</strong><small>${i ? `${Math.round((n / start) * 100)}%${lost ? ` · ${lost} afgehaakt` : ''}` : ''}</small></div>`;
    })
    .join('')}</div>`;
}

// Nieuwe accounts per week, de laatste 8 weken (week begint op maandag).
function renderAdminGrowth(accounts) {
  const host = $('adminGrowth');
  if (!host) return;
  adminChartTips();
  // Nieuwe accounts per maand (staafjes) en het totaal aan het eind van elke maand (lijn), vanaf de eerste maand.
  const monthOf = d => new Date(d).toISOString().slice(0, 7);
  const now = monthOf(Date.now());
  const first = accounts.map(a => monthOf(a.created_at)).sort()[0] || now;
  const months = [];
  for (let [y, m] = first.split('-').map(Number); ; m++) {
    if (m > 12) [y, m] = [y + 1, 1];
    const key = `${y}-${String(m).padStart(2, '0')}`;
    months.push(key);
    if (key >= now || months.length > 60) break;
  }
  const rows = months.map(month => ({ month, count: accounts.filter(a => monthOf(a.created_at) === month).length }));
  let running = 0;
  for (const r of rows) r.total = running += r.count;
  const thisMonth = rows[rows.length - 1]?.count || 0;
  const prev = rows.length > 1 ? rows[rows.length - 2].count : null;
  const W = 900,
    H = 280,
    L = 44,
    R = 44,
    T = 24,
    B = 34,
    iw = W - L - R,
    ih = H - T - B;
  const maxBar = adminNiceMax(Math.max(1, ...rows.map(r => r.count)));
  const maxTotal = adminNiceMax(Math.max(1, ...rows.map(r => r.total)));
  const band = iw / rows.length;
  const bw = Math.min(56, band * 0.56);
  const cx = i => L + band * i + band / 2;
  const yBar = v => T + ih - (v / maxBar) * ih;
  const yTot = v => T + ih - (v / maxTotal) * ih;
  const bars = rows
    .map(
      (r, i) =>
        `<g class="fin-hit" data-tip="${adminEscape(`${finMonthLabel(r.month, true)}: ${r.count} nieuwe accounts · ${r.total} in totaal`)}"><rect x="${cx(i) - band / 2}" y="${T}" width="${band}" height="${ih}" fill="transparent"/><path d="${adminBarPath(cx(i) - bw / 2, T + ih, bw, (r.count / maxBar) * ih)}" class="growth-bar"/><text x="${cx(i)}" y="${yBar(r.count) - 7}" text-anchor="middle" class="growth-count">${r.count}</text><text x="${cx(i)}" y="${H - 10}" text-anchor="middle" class="fin-axis">${adminEscape(finMonthLabel(r.month))}</text></g>`
    )
    .join('');
  const line = adminSmoothPath(rows.map((r, i) => ({ x: cx(i), y: yTot(r.total) })));
  const last = rows[rows.length - 1];
  const grid = [0, 0.5, 1]
    .map(
      f =>
        `<line x1="${L}" x2="${W - R}" y1="${T + ih - f * ih}" y2="${T + ih - f * ih}" class="fin-grid${f ? '' : ' is-base'}"/>`
    )
    .join('');
  host.innerHTML = `<div class="admin-growth-total"><b>${thisMonth}</b><span>nieuwe accounts deze maand${prev == null ? '' : ` · vorige maand ${prev}`} · ${accounts.length} in totaal</span></div>
    <div class="home-legend"><span><i style="--c:${CHART_GOLD}"></i>Nieuwe accounts per maand</span><span><i style="--c:var(--a-ink, var(--a-ink))"></i>Totaal</span></div>
    <svg class="growth-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nieuwe accounts per maand">${grid}${bars}<path d="${line}" class="chart-line growth-total" style="--c:var(--a-ink, var(--a-ink))"/><circle cx="${cx(rows.length - 1)}" cy="${yTot(last.total)}" r="4" class="chart-end-dot" style="--c:var(--a-ink, var(--a-ink))"/><text x="${cx(rows.length - 1) + 8}" y="${yTot(last.total) - 8}" class="chart-end-label">${last.total}</text></svg>`;
}

// Account als testaccount markeren (of niet meer): testaccounts krijgen nooit een herinneringsmail.
async function adminToggleTest(userId, test) {
  const a = adminAccounts.find(x => x.id === userId);
  if (!a) return;
  const before = { test: a.test, test_marked: a.test_marked };
  Object.assign(a, { test_marked: test, test: test || (a.test && !a.test_marked) });
  renderAdminAccounts();
  try {
    await adminApi('test_account', { user_id: userId, test });
  } catch (e) {
    Object.assign(a, before);
    renderAdminAccounts();
    alertAdmin(e.message);
  }
}

function renderAdminAccounts() {
  const body = $('adminAccountsBody');
  if (!body) return;
  const q = ($('adminAccountSearch')?.value || '').trim().toLowerCase();
  const type = $('adminAccountType')?.value || '';
  // Zonder beheerders, en wie het laatst actief was bovenaan (nu actief eerst).
  const listed = adminAccounts
    .filter(a => !a.is_admin && a.id !== currentUser?.id)
    .sort((a, b) => b.active_now - a.active_now || adminLastSeen(b) - adminLastSeen(a));
  const archived = listed.filter(adminIsArchived);
  const pool = adminArchiveOpen ? archived : listed.filter(a => !adminIsArchived(a));
  const rows = pool.filter(
    a =>
      (!type || (type === 'active' ? a.active_now : a.type === type)) &&
      (!q ||
        [a.name, a.email, a.organization].some(v =>
          String(v || '')
            .toLowerCase()
            .includes(q)
        ))
  );
  if ($('adminAccountCount'))
    $('adminAccountCount').textContent = adminArchiveOpen
      ? `archief: ${rows.length} van ${archived.length}`
      : `${rows.length} van ${listed.length - archived.length} actief`;
  const archiveBtn = $('adminArchiveBtn');
  if (archiveBtn)
    archiveBtn.textContent = adminArchiveOpen
      ? '← Terug naar actieve accounts'
      : `Archief bekijken (${archived.length})`;
  $('adminAccountsPanel')?.classList.toggle('is-archive', adminArchiveOpen);
  body.innerHTML =
    rows
      .map(a => {
        const until =
          a.until && ['gift', 'trial', 'pro'].includes(a.type)
            ? `<small>tot ${adminFormatDate(a.until).split(' om')[0]}</small>`
            : '';
        const action =
          a.type === 'gift'
            ? `<button class="admin-ghost" onclick="adminRevokeGift('${a.id}')">Cadeau intrekken</button>`
            : a.paid_stripe
              ? ''
              : `<button class="admin-ghost" onclick="adminGiftPro('${a.id}')">Pro geven</button>`;
        const confirm = a.confirmed
          ? ''
          : `<button class="admin-ghost" onclick="adminConfirmAccount('${a.id}')">Bevestigen</button>`;
        const remove = `<button class="admin-ghost admin-danger" onclick="adminDeleteAccount('${a.id}')">Verwijderen</button>`;
        // Testaccount: krijgt nooit een herinneringsmail. Herkend aan je eigen apparaten, of zelf aangezet.
        const testBtn =
          a.test && !a.test_marked
            ? ''
            : `<button class="admin-ghost" onclick="adminToggleTest('${a.id}', ${!a.test_marked})">${a.test_marked ? 'Geen testaccount' : 'Testaccount'}</button>`;
        const aiLimit =
          a.ai_limits_ready && a.type !== 'trial'
            ? `<button class="admin-ghost" onclick="adminSetAiLimit('${a.id}')">AI-grens</button>`
            : '';
        // Medewerker met een inlognaam (api/team-invite.js): het adres is intern, de inlognaam is wat telt.
        const login = String(a.email || '').endsWith('@medewerker.savour.page')
          ? `<small>inlognaam</small> ${adminEscape(a.email.split('@')[0])}`
          : adminEscape(a.email || '—');
        const org = a.staff_owner
          ? `${adminEscape(a.organization || '—')}<small>medewerker van ${adminEscape(a.staff_owner)}</small>`
          : adminEscape(a.organization || '—');
        return `<tr><td>${adminFlag(a.country)} ${adminEscape(a.name || '—')}${a.test ? ` <span class="admin-badge" title="${a.test_marked ? 'Zelf gemarkeerd' : 'Ingelogd op een apparaat van jou'}">test</span>` : ''}</td><td>${login}${a.confirmed ? '' : ' <span class="admin-badge warn">niet bevestigd</span>'}</td><td>${org}</td><td><span class="admin-badge ${adminEscape(a.type)}">${adminEscape(a.label)}</span>${until}</td><td>${adminEscape(a.recipes)}</td><td>${adminEscape(a.ai_total ?? 0)}<small> ${adminEscape(a.ai_this_month)} deze maand</small></td><td>${adminAiLimitCell(a)}</td><td>${adminFormatDate(a.created_at)}</td><td>${adminLastActive(a)}</td><td>${adminVisits(a)}</td><td>${adminDeviceDays(a)}</td><td>${adminSourceCell(a)}</td><td><div class="admin-actions">${confirm}${action}${aiLimit}${testBtn}${remove}</div></td></tr>`;
      })
      .join('') ||
    (adminArchiveOpen
      ? '<tr><td colspan="13">Geen accounts in het archief.</td></tr>'
      : '<tr><td colspan="13">Geen accounts gevonden.</td></tr>');
}

// Laatst actief: 'nu actief' (afgelopen 10 minuten), anders het laatste moment uit de accountactiviteit,
// of de laatste login als die activiteit er nog niet is (supabase/2026-11-10-accountactiviteit.sql).
function adminLastActive(a) {
  if (a.active_now)
    return `<span class="admin-badge active-now">Nu actief</span><small>${adminEscape(a.activity?.lastDevice || '')}</small>`;
  if (a.activity?.last)
    return `${adminFormatDate(a.activity.last)}<small>${adminEscape(a.activity.lastDevice)}</small>`;
  return `${adminFormatDate(a.last_sign_in_at)}<small>laatste login</small>`;
}

// Bezoeken: hoe vaak dit account Savour opende (of terugkwam na 30 minuten weg), totaal en de laatste 30 dagen.
// Zolang er nog geen bezoeken zijn geteld (nieuw sinds 2026-11-10), het aantal keer ingelogd als hulp.
function adminVisits(a) {
  if (a.activity?.hasVisits)
    return `${adminEscape(a.activity.visits)}<small> ${adminEscape(a.activity.visits_30)} in 30 dagen</small>`;
  return a.logins == null ? '—' : `—<small>${adminEscape(a.logins)} keer ingelogd</small>`;
}

// Op hoeveel dagen gebruikte dit account Savour op de telefoon, tablet of computer.
function adminDeviceDays(a) {
  const d = a.activity;
  if (!d) return '—';
  return (
    [
      ['telefoon', 'Telefoon'],
      ['tablet', 'Tablet'],
      ['computer', 'Computer']
    ]
      .filter(([k]) => d[k])
      .map(([k, label]) => `${label} <b>${adminEscape(d[k])}</b>`)
      .join('<br>') + '<small>dagen actief</small>'
  );
}

// Nu actief: wie de afgelopen 10 minuten Savour in beeld had, met het soort apparaat.
function renderAdminActiveNow() {
  const host = $('adminActiveNow');
  if (!host) return;
  const now = adminAccounts.filter(a => a.active_now);
  host.innerHTML = now.length
    ? `<span class="admin-active-dot"></span><b>Nu actief (${now.length}):</b> ${now.map(a => `${adminEscape(a.name || a.email)} <small>${adminEscape(a.activity?.lastDevice || '')}</small>`).join(' · ')}`
    : '';
}

// Overzicht: wie de gekozen periode actief was (vandaag, 7 of 30 dagen), met recepten, bezoeken en wat ze
// verder doen. Zonder beheerders; nu actief eerst, daarna wie het laatst actief was.
function renderAdminActiveUsers() {
  const body = $('adminActiveUsersBody');
  if (!body) return;
  const days = Number($('adminActivePeriod')?.value || 7);
  const since = Date.now() - days * 86400000;
  const rows = adminAccounts
    .filter(a => !a.is_admin && a.id !== currentUser?.id)
    .filter(a => a.active_now || (days === 1 ? a.activity?.today : adminLastSeen(a) > since))
    .sort((a, b) => b.active_now - a.active_now || adminLastSeen(b) - adminLastSeen(a));
  if ($('adminActiveUsersCount'))
    $('adminActiveUsersCount').textContent = `${rows.length} ${rows.length === 1 ? 'gebruiker' : 'gebruikers'}`;
  const chip = (n, label) =>
    n ? `<span class="admin-chip"><b>${adminEscape(n)}</b> ${adminEscape(label)}</span>` : '';
  body.innerHTML =
    rows
      .map(a => {
        const recipesNote = [
          a.recipes_new_30 ? `+${a.recipes_new_30} erbij` : '',
          a.recipes_edited_30 ? `${a.recipes_edited_30} aangepast` : ''
        ]
          .filter(Boolean)
          .join(' · ');
        const visits = a.activity?.hasVisits
          ? `${adminEscape(a.activity.visits_30)}<small>${a.activity.visits_today ? `${adminEscape(a.activity.visits_today)} vandaag · ` : ''}${adminEscape(a.activity.visits)} totaal</small>`
          : adminVisits(a);
        const d = a.activity || {};
        const devices = [
          ['telefoon', 'dagen telefoon'],
          ['tablet', 'dagen tablet'],
          ['computer', 'dagen computer']
        ]
          .map(([k, label]) => chip(d[k], label))
          .join('');
        const more =
          [
            chip(a.ai_total, a.ai_this_month ? `AI-imports (${a.ai_this_month} deze maand)` : 'AI-imports'),
            chip(a.folders, a.folders === 1 ? 'map' : 'mappen'),
            chip(a.teams_owned, a.teams_owned === 1 ? 'eigen keukenteam' : 'eigen keukenteams'),
            chip(Math.max(0, a.teams_member - a.teams_owned), 'keukenteam als lid'),
            chip(a.shares, a.shares === 1 ? 'gedeelde link' : 'gedeelde links'),
            chip(a.favorites, 'favorieten'),
            devices
          ].join('') || '<span class="admin-muted">nog niets anders</span>';
        return `<tr><td>${adminFlag(a.country)} <b>${adminEscape(a.name || a.email || '—')}</b><small>${adminEscape(a.email || '')}</small><span class="admin-badge ${adminEscape(a.type)}">${adminEscape(a.label)}</span></td><td>${adminLastActive(a)}</td><td>${visits}</td><td><b>${adminEscape(a.recipes)}</b>${recipesNote ? `<small>${adminEscape(recipesNote)}</small>` : ''}</td><td><div class="admin-chips">${more}</div></td></tr>`;
      })
      .join('') ||
    `<tr><td colspan="5">${days === 1 ? 'Vandaag nog niemand actief.' : 'Niemand actief in deze periode.'}</td></tr>`;
}

// Overzicht: waar echt nieuwe bezoekers vandaan komen (eerste bron per nieuw apparaat) en wie er deze week nieuw was.
function renderAdminNewVisitors(d) {
  const sb = $('adminNewSourcesBody');
  if (sb) {
    const sources = d.new_sources || [];
    const max = Math.max(1, ...sources.map(x => x.week || x.month));
    sb.innerHTML =
      sources
        .map(
          x =>
            `<tr><td class="admin-source-name">${adminEscape(x.name)}<small>${adminEscape(x.group)}</small></td><td class="admin-source-bar"><i style="width:${Math.round(((x.week || 0) / max) * 100)}%"></i></td><td>${x.today ? `<b>${adminEscape(x.today)}</b>` : '–'}</td><td>${adminEscape(x.week || '–')}</td><td>${adminEscape(x.month || '–')}</td></tr>`
        )
        .join('') || '<tr><td colspan="5">Deze maand nog geen nieuwe bezoekers.</td></tr>';
  }
  const note = $('adminNewSourcesNote');
  if (note)
    note.textContent = `Vaste gebruikers tellen hier niet mee: Savour herkent hun apparaat zodra ze ingelogd Savour openen (nu ${d.account_devices_known || 0} apparaten). Wie als nieuwe bezoeker kwam en een account maakte, telt wel mee. Robots en je eigen apparaten tellen niet mee.`;
  const pb = $('adminNewPeopleBody');
  if (pb)
    pb.innerHTML =
      (d.new_people || [])
        .map(
          v =>
            `<tr><td>${adminFlag(v.country)} ${adminFormatDate(v.first)}${v.account === 'aangemeld' ? `<small><span class="admin-badge pro">account gemaakt</span></small>${adminVisitorAccount(v)}` : ''}${v.visits > 1 ? `<small>${adminEscape(v.visits)} bezoeken</small>` : ''}</td><td title="${adminEscape(v.referrer || '')}">${adminEscape(v.source)}<small>${adminEscape(v.source_group)}</small></td><td>${v.pages.map(adminEscape).join('<br>')}</td><td title="${adminEscape(v.user_agent || '')}">${adminEscape(adminDevice(v.user_agent))}</td></tr>`
        )
        .join('') || '<tr><td colspan="4">Deze week nog geen nieuwe bezoekers.</td></tr>';
}

// Nieuw account: uitnodiging per mail, de gebruiker kiest zelf een wachtwoord (api/admin.js).
async function adminCreateAccount() {
  const email = (
    await askText('Nieuw account aanmaken\n\nE-mailadres van de nieuwe gebruiker:', '', { confirmLabel: 'Verder' })
  )?.trim();
  if (!email) return;
  const name = (await askText('Naam (mag leeg blijven):', '', { confirmLabel: 'Verder' })) ?? null;
  if (name === null) return;
  const organization = (await askText('Organisatie (mag leeg blijven):', '', { confirmLabel: 'Verder' })) ?? null;
  if (organization === null) return;
  if (
    !(await askConfirm(
      `Account aanmaken voor ${email}?\n\nSavour stuurt een uitnodiging per mail. Met de link daarin kiest de gebruiker zelf een wachtwoord.`,
      { confirmLabel: 'Account aanmaken' }
    ))
  )
    return;
  try {
    await adminApi('create_account', { email, name: name.trim(), organization: organization.trim() });
    toast(`Uitnodiging verstuurd naar ${email}`);
    await loadAdminOverview();
  } catch (e) {
    alertAdmin(e.message);
  }
}

// Account bevestigen zonder dat de gebruiker op de link in de mail klikt (bijv. als die mail niet aankwam).
async function adminConfirmAccount(userId) {
  const a = adminAccounts.find(x => x.id === userId);
  if (!a) return;
  if (
    !(await askConfirm(
      `Account bevestigen?

${a.email}${a.name ? ` (${a.name})` : ''}

Het e-mailadres telt dan als geverifieerd en de gebruiker kan meteen inloggen met het eigen wachtwoord.`,
      { confirmLabel: 'Bevestigen' }
    ))
  )
    return;
  try {
    await adminApi('confirm_account', { user_id: userId });
    toast(`${a.email} is bevestigd`);
    await loadAdminOverview();
  } catch (e) {
    alertAdmin(e.message);
  }
}

// Account verwijderen: eerst een duidelijke waarschuwing, daarna het e-mailadres overtypen ter bevestiging.
async function adminDeleteAccount(userId) {
  const a = adminAccounts.find(x => x.id === userId);
  if (!a) return;
  if (
    !(await askConfirm(
      `Account definitief verwijderen?\n\n${a.email}${a.name ? ` (${a.name})` : ''}\n\nAlle ${a.recipes} recepten, mappen, favorieten en keukenteams van dit account worden verwijderd. Dit kan niet ongedaan worden gemaakt.`,
      { confirmLabel: 'Ja, verwijderen', danger: true }
    ))
  )
    return;
  const typed = await askText(`Typ ter bevestiging het e-mailadres:\n${a.email}`, '', {
    confirmLabel: 'Definitief verwijderen'
  });
  if (typed === null) return;
  if (typed.trim().toLowerCase() !== String(a.email).toLowerCase())
    return alertAdmin('Het e-mailadres klopt niet. Er is niets verwijderd.');
  try {
    const r = await adminApi('delete_account', { user_id: userId });
    toast(`${r.email} is verwijderd`);
    await loadAdminOverview();
  } catch (e) {
    alertAdmin(e.message);
  }
}

// ---- Keukenteams: hoeveel er zijn, of ze werken (de eigenaar heeft Pro) en Pro geven aan de eigenaar. ----
let adminTeams = null;

async function loadAdminTeams() {
  const body = $('adminTeamsBody');
  if (!body) return;
  try {
    adminTeams = (await adminApi('kitchen_teams')).teams || [];
    renderAdminTeams();
  } catch (e) {
    if (!e.expired)
      body.innerHTML = `<tr><td colspan="7">Keukenteams konden niet worden geladen: ${adminEscape(e.message)}</td></tr>`;
  }
}

function renderAdminTeams() {
  const body = $('adminTeamsBody');
  if (!body || !adminTeams) return;
  const ownerOf = id => adminAccounts.find(a => a.id === id);
  // Zonder accountlijst (overzicht nog niet geladen) is onbekend of de eigenaar Pro heeft.
  const works = t => {
    const o = ownerOf(t.owner_id);
    return o ? o.type !== 'free' : null;
  };
  const monthAgo = Date.now() - 30 * 86400000;
  const tiles = [
    ['Keukenteams', adminTeams.length, 'aangemaakt in totaal'],
    ['Actief', adminTeams.filter(t => works(t) === true).length, 'eigenaar heeft Pro'],
    ['Op slot', adminTeams.filter(t => works(t) === false).length, 'eigenaar heeft geen Pro meer'],
    ['Nieuw', adminTeams.filter(t => new Date(t.created_at) > monthAgo).length, 'laatste 30 dagen'],
    ['Leden', adminTeams.reduce((n, t) => n + t.members, 0), 'in alle teams samen'],
    ['Teamrecepten', adminTeams.reduce((n, t) => n + t.recipes, 0), 'in alle teams samen']
  ];
  if ($('adminTeamStats'))
    $('adminTeamStats').innerHTML = tiles
      .map(
        x =>
          `<div class="admin-stat"><div class="label">${adminEscape(x[0])}</div><div class="value">${adminEscape(x[1])}</div><div class="sub">${adminEscape(x[2])}</div></div>`
      )
      .join('');
  if ($('adminTeamCount')) $('adminTeamCount').textContent = `${adminTeams.length} keukenteams`;
  body.innerHTML =
    adminTeams
      .map(t => {
        const o = ownerOf(t.owner_id);
        const until =
          o?.until && ['gift', 'trial', 'pro'].includes(o.type)
            ? `<small>tot ${adminFormatDate(o.until).split(' om')[0]}</small>`
            : '';
        const status =
          works(t) == null
            ? '<span class="admin-badge">onbekend</span>'
            : works(t)
              ? `<span class="admin-badge ${adminEscape(o.type)}">${adminEscape(o.label)}</span>${until}`
              : '<span class="admin-badge warn">Op slot · geen Pro</span>';
        // Hoeveel mensen in het team (eigenaar en leden) Pro hebben, en wie daarvan cadeau-Pro.
        const people = (t.people || []).map(ownerOf).filter(Boolean);
        const withPro = people.filter(p => p.type !== 'free').length;
        const gifts = people.filter(p => p.type === 'gift').length;
        const action = `<button class="admin-ghost" onclick="adminGiftTeam('${adminEscape(t.id)}')">Pro voor hele team</button>${
          gifts
            ? `<button class="admin-ghost" onclick="adminRevokeTeamGift('${adminEscape(t.id)}')">Team-cadeau intrekken</button>`
            : ''
        }<button class="admin-ghost admin-danger" onclick="adminDeleteTeam('${adminEscape(t.id)}')">Verwijderen</button>`;
        return `<tr><td>${adminEscape(t.name || '—')}</td><td>${adminEscape(o?.name || '—')}<small>${adminEscape(o?.email || '')}</small></td><td>${status}<small>${withPro} van ${people.length} met Pro</small></td><td>${adminEscape(t.members)}</td><td>${adminEscape(t.recipes)}</td><td>${adminFormatDate(t.created_at)}</td><td><div class="admin-actions">${action}</div></td></tr>`;
      })
      .join('') || '<tr><td colspan="7">Nog geen keukenteams.</td></tr>';
}

// Pro voor een heel keukenteam: de eigenaar en elk lid krijgen cadeau-Pro. Wie al betaalt, slaat de server over.
// Keukenteam verwijderen: eerst een venster met wat er verdwijnt, dan het woord VERWIJDEREN overtypen. Pas daarna
// verwijdert de server het team (api/admin.js → deleteTeam), met de teamrecepten, MEP-lijsten en leden. De accounts
// van de leden en de eigen recepten van de eigenaar blijven staan.
async function adminDeleteTeam(mapId) {
  const t = (adminTeams || []).find(x => x.id === mapId);
  if (!t) return;
  const owner = adminAccounts.find(a => a.id === t.owner_id);
  const ownerName = owner ? owner.name || owner.email : 'onbekend';
  const word = await askText(
    `Keukenteam "${t.name || 'zonder naam'}" van ${ownerName} definitief verwijderen?\n\nDit verdwijnt: ${t.recipes} teamrecepten, de MEP-lijsten en mappen van het team, en ${t.members} ${t.members === 1 ? 'lid' : 'leden'} uit het team. De accounts zelf en de eigen recepten van de eigenaar blijven staan. Dit kan niet ongedaan worden.\n\nTyp VERWIJDEREN om te bevestigen.`,
    '',
    { confirmLabel: 'Definitief verwijderen' }
  );
  if (word == null) return;
  if (word.trim() !== 'VERWIJDEREN')
    return alertAdmin('Niet verwijderd: het woord klopte niet. Typ VERWIJDEREN in hoofdletters.');
  try {
    await adminApi('delete_team', { map_id: mapId, confirm: word.trim() });
    adminTeams = adminTeams.filter(x => x.id !== mapId);
    renderAdminTeams();
  } catch (e) {
    alertAdmin(`Verwijderen lukte niet: ${e.message}`);
  }
}

async function adminGiftTeam(mapId) {
  const t = (adminTeams || []).find(x => x.id === mapId);
  const days = await askChoice(
    `Savour Pro geven aan het hele keukenteam ${t?.name || ''} (${(t?.people || []).length} personen)\n\nHoe lang?`,
    [
      { label: '30 dagen', value: '30' },
      { label: '3 maanden', value: '90' },
      { label: '1 jaar', value: '365' },
      { label: 'Onbeperkt', value: '3650' }
    ]
  );
  if (!days) return;
  try {
    const r = await adminApi('gift_team', { map_id: mapId, days: Number(days) });
    toast(
      `${r.given} ${r.given === 1 ? 'persoon kreeg' : 'personen kregen'} Pro${r.skipped ? ` · ${r.skipped} heeft al een betaald abonnement` : ''}`
    );
    await loadAdminOverview();
  } catch (e) {
    alertAdmin(e.message);
  }
}

async function adminRevokeTeamGift(mapId) {
  const t = (adminTeams || []).find(x => x.id === mapId);
  if (
    !(await askConfirm(
      `Cadeau-Pro intrekken voor iedereen in ${t?.name || 'dit keukenteam'}?\n\nBetaalde abonnementen blijven staan, en alle recepten ook.`,
      {
        confirmLabel: 'Intrekken'
      }
    ))
  )
    return;
  try {
    const r = await adminApi('revoke_team_gift', { map_id: mapId });
    toast(`Cadeau-Pro ingetrokken bij ${r.revoked} ${r.revoked === 1 ? 'persoon' : 'personen'}`);
    await loadAdminOverview();
  } catch (e) {
    alertAdmin(e.message);
  }
}

async function adminGiftPro(userId) {
  const a = adminAccounts.find(x => x.id === userId);
  const days = await askChoice(`Savour Pro geven aan ${a?.email || 'dit account'}\n\nHoe lang?`, [
    { label: '30 dagen', value: '30' },
    { label: '3 maanden', value: '90' },
    { label: '1 jaar', value: '365' },
    { label: 'Onbeperkt', value: '3650' }
  ]);
  if (!days) return;
  try {
    await adminApi('gift', { user_id: userId, days: Number(days) });
    await loadAdminOverview();
  } catch (e) {
    alertAdmin(e.message);
  }
}

async function adminRevokeGift(userId) {
  const a = adminAccounts.find(x => x.id === userId);
  if (
    !(await askConfirm(`Cadeau-Pro intrekken bij ${a?.email || 'dit account'}?\n\nDe recepten blijven staan.`, {
      confirmLabel: 'Intrekken'
    }))
  )
    return;
  try {
    await adminApi('revoke_gift', { user_id: userId });
    await loadAdminOverview();
  } catch (e) {
    alertAdmin(e.message);
  }
}

// ---- Savour-lezer leren (api/admin.js → readerLearning) ----
// Per soort bron: hoe vaak de lezer zeker was, hoe vaak de AI nodig was en wat koks daarna verbeterden. Daaronder
// de gedeelde voorbeelden: bekijken, als verwerkt markeren (er is een lezer-test van gemaakt) of weghalen.
let adminReader = null;
let adminReaderOpen = null;
const READER_KIND_LABEL = {
  foto: "Foto's",
  scan: "Gescande PDF's",
  pdf: 'PDF (tekst)',
  word: 'Word',
  tekst: 'Tekst',
  webpagina: 'Webpagina',
  csv: 'CSV',
  app: 'Export uit een app',
  onbekend: 'Onbekend'
};
async function loadAdminReader() {
  const host = $('adminReaderBody');
  if (!host) return;
  try {
    adminReader = await adminApi('reader_learning');
    renderAdminReader();
  } catch (error) {
    if (!error.expired) host.innerHTML = `<p class="admin-note">${adminEscape(error.message)}</p>`;
  }
}

function renderAdminReader() {
  const host = $('adminReaderBody');
  const d = adminReader;
  if (!host || !d) return;
  const badge = $('adminReaderBadge');
  if (badge) {
    badge.hidden = !d.examples_open;
    badge.textContent = d.examples_open || '';
  }
  adminSyncGroupBadges();
  renderAdminHomeActions();
  if (!d.ready) {
    host.innerHTML = '<p class="admin-note">Draai eerst supabase/2026-11-10-lezer-leren.sql.</p>';
    return;
  }
  const pct = (n, of) => (of ? `${Math.round((n / of) * 100)}%` : '–');
  const kinds = d.kinds
    .map(
      k =>
        `<tr><td>${adminEscape(READER_KIND_LABEL[k.kind] || k.kind)}</td><td>${count0(k.recipes)}<small> ${count0(k.last30)} laatste 30 dagen</small></td><td>${pct(k.reader_sure, k.recipes)}</td><td>${pct(k.reader_doubt, k.recipes)}</td><td>${pct(k.by_ai, k.recipes)}</td><td>${pct(k.edited, k.recipes)}</td><td>${count0(k.title)}</td><td>${count0(k.numbers)}</td><td>${count0(k.lines_changed)}</td><td>${count0(k.moved)}</td><td>${k.agree_lines ? pct(k.agree_same, k.agree_lines) : '–'}</td></tr>`
    )
    .join('');
  const examples = d.examples
    .map(x => {
      const open = adminReaderOpen?.id === x.id;
      const detail = open
        ? `<tr class="admin-reader-detail"><td colspan="6">${adminReaderDetail(adminReaderOpen)}</td></tr>`
        : '';
      // Verwerkt (er is een lezer-test van gemaakt): grote gouden vink vooraan, zodat je het in één oogopslag ziet.
      const done = x.handled
        ? '<span class="admin-reader-done" title="Verwerkt in de Savour-lezer" aria-label="Verwerkt in de Savour-lezer">✓</span>'
        : '<span class="admin-reader-open" title="Nog te verwerken" aria-label="Nog te verwerken"></span>';
      return `<tr class="${x.handled ? 'admin-reader-handled' : ''}"><td class="admin-reader-state">${done}</td><td>${adminFormatDate(x.created_at)}</td><td>${adminEscape(READER_KIND_LABEL[x.kind] || x.kind)}${x.ext ? `<small> .${adminEscape(x.ext)}</small>` : ''}</td><td>${adminEscape(x.reason || '')}</td><td>${adminEscape(x.title || '—')}</td><td><div class="admin-actions"><button class="admin-ghost" onclick="adminReaderShow(${x.id})">${open ? 'Sluiten' : 'Bekijken'}</button><button class="admin-ghost" onclick="adminReaderHandled(${x.id},${!x.handled})">${x.handled ? 'Terugzetten' : 'Markeer als verwerkt'}</button><button class="admin-ghost admin-danger" onclick="adminReaderDelete(${x.id})">Wissen</button></div></td></tr>${detail}`;
    })
    .join('');
  host.innerHTML = `
    <div class="admin-stats-grid">
      ${finTile('Imports geteld', count0(d.total), 'recepten die koks opsloegen')}
      ${finTile('Voorbeelden', count0(d.examples_total), 'gedeeld door koks')}
      ${finTile('Nog te verwerken', count0(d.examples_open), 'nog geen lezer-test van gemaakt')}
    </div>
    <h3 class="adsense-title">Per soort bron</h3>
    ${kinds ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Bron</th><th>Recepten</th><th>Lezer zeker</th><th>Lezer twijfelde</th><th>AI nodig</th><th>Kok verbeterde</th><th>Titel</th><th>Getal</th><th>Regels</th><th>Verplaatst</th><th>Lezer = AI</th></tr></thead><tbody>${kinds}</tbody></table></div>` : '<p class="admin-note">Nog geen imports geteld.</p>'}
    <p class="admin-footnote">Kok verbeterde: hoe vaak er na het lezen iets werd aangepast. Getal: regels waar alleen een getal anders werd. Verplaatst: regels van ingrediënten naar bereiding of andersom. Lezer = AI: bij tekst die de AI nalas, hoeveel ingrediëntregels de lezer precies hetzelfde had.</p>
    <div class="admin-panel-head" style="margin-top:22px"><div><h3 class="adsense-title" style="margin:0">Gedeelde voorbeelden</h3></div>${d.examples_open ? '<button type="button" class="btn" onclick="adminReaderExport()">Open voorbeelden downloaden</button>' : ''}</div>
    ${d.examples_ready ? (examples ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th aria-label="Verwerkt"></th><th>Datum</th><th>Bron</th><th>Waarom</th><th>Recept</th><th></th></tr></thead><tbody>${examples}</tbody></table></div><p class="admin-footnote">✓ = verwerkt: er is een lezer-test van gemaakt, dus de Savour-lezer leest dit soort tekst nu goed. Terugzetten zet hem weer bij de open voorbeelden. Wissen haalt het voorbeeld definitief uit de database; het recept van de kok blijft staan.</p>` : '<p class="admin-note">Nog geen voorbeelden gedeeld.</p>') : '<p class="admin-note">Voorbeelden konden niet worden geladen.</p>'}
    <div id="adminLearnBody"><p class="admin-note">Laden…</p></div>`;
  if (adminLearning) renderAdminLearning();
  else loadAdminLearning();
}

// ---- Savour leert van koks (supabase/2026-11-18-savour-leert.sql, api/admin.js → learningOverview) ----
// Allergenen die koks anders kozen dan Savour dacht (met één klik in de Savour-lijst), MEP-lijsten die koks
// verbeterden (downloaden voor MEP-lezer-tests) en de lessen die de AI bij elke import meekrijgt. Niets gaat vanzelf.
let adminLearning = null;
async function loadAdminLearning() {
  try {
    adminLearning = await adminApi('learning');
  } catch (error) {
    adminLearning = { ready: false, error: error.message };
  }
  renderAdminLearning();
  renderAdminHomeActions();
}

function renderAdminLearning() {
  const host = $('adminLearnBody');
  const d = adminLearning;
  if (!host || !d) return;
  if (!d.ready) {
    host.innerHTML = `<h3 class="adsense-title" style="margin-top:22px">Geleerd van koks</h3><p class="admin-note">${adminEscape(d.error || 'Draai eerst supabase/2026-11-18-savour-leert.sql.')}</p>`;
    return;
  }
  const same = (a, b) => (a || []).slice().sort().join(',') === (b || []).slice().sort().join(',');
  const rows = d.allergen
    .map((x, i) => {
      const listed = x.listed?.status === 'approved';
      const done = listed && same(x.listed.allergens, x.allergens);
      const savour = x.savour ? adminAllergenNames(x.savour) || 'geen' : 'kende het niet';
      return `<tr class="${done ? 'admin-reader-handled' : ''}"><td class="admin-reader-state">${done ? '<span class="admin-reader-done" title="Staat zo in de Savour-lijst">✓</span>' : ''}</td><td>${adminEscape(x.name)}<small> ${adminEscape(x.lang)}</small></td><td>${adminEscape(adminAllergenNames(x.allergens) || 'geen')}</td><td>${adminEscape(savour)}</td><td>${count0(x.users)}</td><td>${done ? '' : `<button class="admin-ghost" onclick="adminLearnApprove(${i})">${listed ? 'Savour-lijst aanpassen' : 'Overnemen in Savour-lijst'}</button>`}</td></tr>`;
    })
    .join('');
  const scopeLabel = { recept: 'Recepten', mep: 'MEP-lijsten', allergeen: 'Allergenen' };
  const statusLabel = { voorstel: 'Voorstel', actief: 'Actief', uit: 'Uit' };
  const lessons = d.lessons
    .map(
      l =>
        `<tr class="${l.status === 'uit' ? 'admin-reader-handled' : ''}"><td><span class="admin-badge${l.status === 'actief' ? ' gift' : ''}">${statusLabel[l.status] || l.status}</span></td><td>${adminEscape(scopeLabel[l.scope] || l.scope)}</td><td>${adminEscape(l.lesson)}${l.note ? `<small><br>${adminEscape(l.note)}</small>` : ''}</td><td>${l.source === 'claude' ? 'Dagelijkse controle' : 'Beheer'}</td><td><div class="admin-actions">${l.status === 'actief' ? `<button class="admin-ghost" onclick="adminLessonStatus(${l.id},'uit')">Uitzetten</button>` : `<button class="admin-ghost" onclick="adminLessonStatus(${l.id},'actief')">Aanzetten</button>`}<button class="admin-ghost" onclick="adminLessonEdit(${l.id})">Aanpassen</button><button class="admin-ghost admin-danger" onclick="adminLessonDelete(${l.id})">Wissen</button></div></td></tr>`
    )
    .join('');
  host.innerHTML = `
    <h3 class="adsense-title" style="margin-top:22px">Geleerd van koks: allergenen</h3>
    ${rows ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th aria-label="In de Savour-lijst"></th><th>Ingrediënt</th><th>Kok koos</th><th>Savour dacht</th><th>Accounts</th><th></th></tr></thead><tbody>${rows}</tbody></table></div><p class="admin-footnote">Hier staan ingrediënten waarbij een kok andere allergenen koos dan Savour voorstelde. Overnemen zet de keuze in de Savour-lijst: daarna weet Savour het voor iedereen. ✓ = staat zo in de lijst.</p>` : '<p class="admin-note">Nog niets geleerd: koks hebben nog geen allergenen anders gekozen.</p>'}
    <div class="admin-panel-head" style="margin-top:22px"><div><h3 class="adsense-title" style="margin:0">Geleerd van koks: MEP-lijsten</h3></div>${d.mep.count ? '<button type="button" class="btn" onclick="adminLearnMepExport()">Downloaden</button>' : ''}</div>
    <p class="admin-note">${d.mep.count ? `${count0(d.mep.count)} keer verbeterde een kok wat de MEP-lezer las (${count0(d.mep.accounts)} accounts). Daar worden MEP-lezer-tests van gemaakt.` : 'Nog geen verbeteringen aan geïmporteerde MEP-lijsten.'}</p>
    <div class="admin-panel-head" style="margin-top:22px"><div><h3 class="adsense-title" style="margin:0">Lessen voor de AI</h3></div><button type="button" class="btn" onclick="adminLessonEdit()">＋ Les toevoegen</button></div>
    ${lessons ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Status</th><th>Voor</th><th>Les</th><th>Van</th><th></th></tr></thead><tbody>${lessons}</tbody></table></div>` : '<p class="admin-note">Nog geen lessen.</p>'}
    <p class="admin-footnote">Actieve lessen voor recepten krijgt de AI bij elke receptimport mee. Lessen voor MEP-lijsten zijn werk voor de MEP-lezer: de dagelijkse controle maakt er een opdracht van. De dagelijkse controle zet hier voorstellen neer uit wat koks verbeterden; pas na Aanzetten gebruikt de AI ze. Een les mag nooit vragen om iets te verzinnen.</p>`;
}

async function adminLearnApprove(i) {
  const x = adminLearning?.allergen?.[i];
  if (!x) return;
  const names = adminAllergenNames(x.allergens) || 'geen allergenen';
  if (
    !(await askConfirm(
      `${x.name}: ${names}\n\nZo komt het in de Savour-lijst en geldt het voor alle koks die dit ingrediënt nog niet zelf hebben ingevuld.`,
      { confirmLabel: 'Overnemen' }
    ))
  )
    return;
  const base = x.listed || { name: x.name };
  try {
    await adminApi('ingredient_decide', {
      items: [
        {
          lang: x.lang,
          key: x.key,
          name: base.name || x.name,
          head: base.head || null,
          aliases: base.aliases || [],
          allergens: x.allergens,
          status: 'approved',
          user_count: x.users
        }
      ]
    });
    toast(`${x.name} staat in de Savour-lijst`);
    await loadAdminLearning();
  } catch (e) {
    alertAdmin(e.message);
  }
}

async function adminLessonEdit(id) {
  const l = id ? adminLearning?.lessons?.find(x => x.id === id) : null;
  const lesson = await askText(
    'Les voor de AI\n\nKort en concreet, bijvoorbeeld: "Een regel als \'Garnering:\' is een kopje, geen ingrediënt." Vraag nooit om iets te verzinnen.',
    l?.lesson || ''
  );
  if (lesson == null || !lesson.trim()) return;
  const scope = l
    ? l.scope
    : await askChoice('Voor welke import?', [
        { value: 'recept', label: 'Recepten', primary: true },
        { value: 'mep', label: 'MEP-lijsten' }
      ]);
  if (!scope) return;
  try {
    await adminApi('ai_lesson_save', { id: l?.id, lesson: lesson.trim(), scope, status: l?.status || 'actief' });
    await loadAdminLearning();
  } catch (e) {
    alertAdmin(e.message);
  }
}

async function adminLessonStatus(id, status) {
  const l = adminLearning?.lessons?.find(x => x.id === id);
  if (!l) return;
  try {
    await adminApi('ai_lesson_save', { id, lesson: l.lesson, scope: l.scope, status });
    await loadAdminLearning();
  } catch (e) {
    alertAdmin(e.message);
  }
}

async function adminLessonDelete(id) {
  if (
    !(await askConfirm('Deze les wissen? De AI krijgt hem daarna niet meer mee.', {
      confirmLabel: 'Wissen',
      danger: true
    }))
  )
    return;
  try {
    await adminApi('ai_lesson_delete', { id });
    await loadAdminLearning();
  } catch (e) {
    alertAdmin(e.message);
  }
}

async function adminLearnMepExport() {
  try {
    const data = await adminApi('learning_mep_export');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([JSON.stringify(data.events, null, 2)], { type: 'application/json' }));
    link.download = `savour-mep-verbeteringen-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  } catch (e) {
    alertAdmin(e.message);
  }
}

// Eén voorbeeld naast elkaar: de brontekst, wat de lezer las, wat de AI las en wat de kok opsloeg.
function adminReaderDetail(x) {
  const recipesHtml = list =>
    (Array.isArray(list) ? list : [])
      .map(
        r =>
          `<div class="admin-reader-recipe"><b>${adminEscape(r?.title || '—')}</b>${r?.yield ? `<small> ${adminEscape(r.yield)}</small>` : ''}<ul>${(r?.ingredients || []).map(l => `<li>${adminEscape(l)}</li>`).join('')}</ul><ol>${(r?.steps || []).map(l => `<li>${adminEscape(l)}</li>`).join('')}</ol></div>`
      )
      .join('') || '<p class="admin-muted">–</p>';
  return `<div class="admin-reader-grid">
      <div><h4>Brontekst</h4><pre>${adminEscape(x.source_text || '')}</pre></div>
      <div><h4>Savour-lezer</h4>${recipesHtml(x.reader_result)}</div>
      ${x.ai_result ? `<div><h4>AI</h4>${recipesHtml(x.ai_result)}</div>` : ''}
      <div><h4>Opgeslagen door de kok</h4>${recipesHtml(x.final_result)}</div>
    </div>`;
}

async function adminReaderShow(id) {
  if (adminReaderOpen?.id === id) {
    adminReaderOpen = null;
    return renderAdminReader();
  }
  try {
    adminReaderOpen = await adminApi('reader_example', { id });
    renderAdminReader();
  } catch (e) {
    alertAdmin(e.message);
  }
}

async function adminReaderHandled(id, handled) {
  try {
    await adminApi('reader_example_handled', { id, handled });
    await loadAdminReader();
  } catch (e) {
    alertAdmin(e.message);
  }
}

async function adminReaderDelete(id) {
  if (
    !(await askConfirm(
      'Dit voorbeeld definitief wissen?\n\nHet verdwijnt uit de database, niet alleen uit dit scherm. De Savour-lezer kan er daarna niet meer van leren. Het recept van de kok zelf blijft gewoon staan.',
      { confirmLabel: 'Wissen', danger: true }
    ))
  )
    return;
  try {
    await adminApi('reader_example_delete', { id });
    if (adminReaderOpen?.id === id) adminReaderOpen = null;
    await loadAdminReader();
  } catch (e) {
    alertAdmin(e.message);
  }
}

// Alle open voorbeelden als één JSON-bestand: daar worden lezer-tests van gemaakt (tests/lezer.test.mjs).
async function adminReaderExport() {
  try {
    const data = await adminApi('reader_examples_export');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([JSON.stringify(data.examples, null, 2)], { type: 'application/json' }));
    link.download = `savour-lezer-voorbeelden-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  } catch (e) {
    alertAdmin(e.message);
  }
}

// AI-grens per maand in de accountlijst: de standaard van Pro, of een eigen grens (goud gemarkeerd, met notitie).
// Proefaccounts hebben 15 in totaal; gratis accounts gebruiken geen AI.
function adminAiLimitCell(a) {
  if (a.type === 'trial') return '15<small> in de proefweek</small>';
  const own = a.ai_limit_own;
  if (own)
    return `<span class="admin-badge gift" title="${adminEscape(own.note || 'Eigen grens')}">${adminEscape(own.limit)} per maand</span><small> eigen grens${own.note ? `: ${adminEscape(own.note)}` : ''}</small>`;
  return `${adminEscape(a.ai_limit_default ?? 150)}<small> per maand</small>`;
}

// Eigen AI-grens geven of terugzetten naar de standaard (ai_limit_overrides; de server in api/ai-import.js gebruikt
// die grens). Leeg laten of de standaard invullen = terug naar de standaard.
async function adminSetAiLimit(userId) {
  const a = adminAccounts.find(x => x.id === userId);
  const standard = a?.ai_limit_default ?? 150;
  const value = await askText(
    `AI-grens per maand voor ${a?.email || 'dit account'}\n\nStandaard voor Savour Pro: ${standard}. Laat leeg of vul ${standard} in om terug te gaan naar de standaard.`,
    String(a?.ai_limit_own?.limit ?? standard)
  );
  if (value === null) return;
  const clean = value.trim();
  const limit = !clean || Number(clean) === standard ? null : Number(clean);
  if (limit !== null && (!Number.isInteger(limit) || limit < 0 || limit > 2000))
    return alertAdmin('Vul een heel getal in tussen 0 en 2000.');
  let note = a?.ai_limit_own?.note || '';
  if (limit !== null) {
    const answer = await askText('Waarom deze grens? (voor jezelf, optioneel)', note);
    if (answer === null) return;
    note = answer.trim();
  }
  try {
    await adminApi('ai_limit', { user_id: userId, limit, note });
    await loadAdminOverview();
  } catch (e) {
    alertAdmin(e.message);
  }
}

function alertAdmin(message) {
  askConfirm(`Dat lukte niet\n\n${message}`, { confirmLabel: 'OK' });
}

// ---- Grafieken in het beheer (2026-12-13, modern en rustig): dunne lijnen met een vloeiende curve en een zacht
// verloop eronder, staafjes met alleen een ronde bovenkant, een gestippeld raster op de achtergrond, en bij
// aanwijzen een verticale lijn met de waarden in een zwevend kaartje. Kleuren getest op kleurenblindheid
// (dataviz-validator, donker): goud en blauw samen; groen/rood alleen voor winst/verlies (met de nullijn erbij).
const CHART_GOLD = '#c0933c';
const CHART_BLUE = '#4f8fd6';

// Vloeiende lijn door punten die nooit over- of onderschiet (monotone kubische curve, Fritsch-Carlson).
function adminSmoothPath(pts) {
  if (!pts.length) return '';
  if (pts.length < 3) return pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const n = pts.length;
  const d = [];
  const m = [];
  for (let i = 0; i < n - 1; i++) d.push((pts[i + 1].y - pts[i].y) / (pts[i + 1].x - pts[i].x || 1));
  m.push(d[0]);
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
  m.push(d[n - 2]);
  for (let i = 0; i < n - 1; i++) {
    if (!d[i]) {
      m[i] = m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  let out = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const h = (pts[i + 1].x - pts[i].x) / 3;
    out += ` C${(pts[i].x + h).toFixed(1)} ${(pts[i].y + m[i] * h).toFixed(1)} ${(pts[i + 1].x - h).toFixed(1)} ${(pts[i + 1].y - m[i + 1] * h).toFixed(1)} ${pts[i + 1].x.toFixed(1)} ${pts[i + 1].y.toFixed(1)}`;
  }
  return out;
}

// Staafje met alleen aan de kant van de waarde een ronde hoek (4px); bij een negatieve waarde de onderkant.
function adminBarPath(x, y0, w, h, down = false) {
  if (h <= 0) return '';
  const r = Math.min(4, w / 2, h);
  if (down)
    return `M${x} ${y0} H${x + w} V${y0 + h - r} Q${x + w} ${y0 + h} ${x + w - r} ${y0 + h} H${x + r} Q${x} ${y0 + h} ${x} ${y0 + h - r} Z`;
  return `M${x} ${y0} V${y0 - h + r} Q${x} ${y0 - h} ${x + r} ${y0 - h} H${x + w - r} Q${x + w} ${y0 - h} ${x + w} ${y0 - h + r} V${y0} Z`;
}

// Mooie bovengrens voor de as (een rond getal net boven de hoogste waarde), zodat de rasterlijnen ronde getallen zijn.
function adminNiceMax(v) {
  if (!(v > 0)) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  return [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map(f => f * p).find(x => x >= v);
}

// Zwevend kaartje bij aanwijzen, voor elke grafiek in het beheer (element met class fin-hit en data-tip
// "Titel: waarde · waarde"). Eén keer aanzetten; werkt daarna ook voor grafieken die later getekend worden.
let adminChartTipsOn = false;
function adminChartTips() {
  if (adminChartTipsOn) return;
  adminChartTipsOn = true;
  const tip = document.createElement('div');
  tip.className = 'chart-tip';
  tip.hidden = true;
  document.body.appendChild(tip);
  document.addEventListener('mousemove', e => {
    const hit = e.target.closest?.('.fin-hit');
    if (!hit?.dataset.tip) {
      tip.hidden = true;
      return;
    }
    const text = hit.dataset.tip;
    const at = text.indexOf(': ');
    const title = at > 0 ? text.slice(0, at) : '';
    const rest = at > 0 ? text.slice(at + 2) : text;
    tip.innerHTML = `${title ? `<b>${adminEscape(title)}</b>` : ''}${rest
      .split(' · ')
      .map(x => `<span>${adminEscape(x)}</span>`)
      .join('')}`;
    tip.hidden = false;
    const w = tip.offsetWidth;
    tip.style.left = `${e.clientX + 16 + w > innerWidth ? e.clientX - w - 16 : e.clientX + 16}px`;
    tip.style.top = `${Math.max(8, e.clientY - tip.offsetHeight - 12)}px`;
  });
  // Muis uit het venster of scrollen: het balkje mag niet blijven hangen.
  document.documentElement.addEventListener('mouseleave', () => (tip.hidden = true));
  document.addEventListener('scroll', () => (tip.hidden = true), true);
}

// Periode van de bezoekersgrafiek: maand en 3 maanden per dag, jaar en alles per week of per maand
// (visitorRanges in api/_lib/bezoekers-grafiek.js). De keuze blijft staan zolang het beheer open is.
let adminVisitorPeriod = 'month';
const ADMIN_VISITOR_PERIODS = [
  ['month', 'Maand'],
  ['quarter', '3 maanden'],
  ['year', 'Jaar'],
  ['all', 'All time']
];

function setAdminVisitorPeriod(key) {
  adminVisitorPeriod = key;
  renderAdminVisitorPeriod();
}

function renderAdminVisitorPeriod() {
  const range = adminDashData.ranges?.[adminVisitorPeriod];
  renderAdminVisitorChart(range?.rows || adminDashData.days);
  if (!range || !$('adminVisitorPeriods')) return;
  $('adminVisitorPeriods').innerHTML = ADMIN_VISITOR_PERIODS.map(
    ([key, label]) =>
      `<button type="button" class="${key === adminVisitorPeriod ? 'is-on' : ''}" aria-pressed="${key === adminVisitorPeriod}" onclick="setAdminVisitorPeriod('${key}')">${label}</button>`
  ).join('');
  $('adminVisitorTitle').textContent = `Bezoekers per ${range.unit}`;
  const since = new Date(`${range.from}T12:00:00`).toLocaleDateString('nl-NL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  $('adminVisitorCount').textContent =
    `${range.unique.toLocaleString('nl-NL')} verschillende bezoekers sinds ${since}`;
}

// Unieke bezoekers per dag, week of maand: vloeiende lijn met een zacht verloop, de laatste dag met zijn waarde, en
// bij aanwijzen de dag met het aantal. Getekend op de echte breedte, zodat letters niet uitrekken.
function renderAdminVisitorChart(rows) {
  const svg = $('adminVisitorChart');
  if (!svg) return;
  adminChartTips();
  const data = (rows || []).map(r => ({
    label: String(r.label || ''),
    tip: String(r.tip || r.label || ''),
    count: Number(r.count) || 0
  }));
  const W = Math.round(svg.clientWidth) || 900;
  const H = Math.round(svg.clientHeight) || 260;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  if (!data.length) {
    svg.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" class="fin-axis">Nog geen bezoekersdata.</text>`;
    return;
  }
  const L = 40,
    R = 44,
    T = 16,
    B = 30,
    iw = W - L - R,
    ih = H - T - B,
    max = adminNiceMax(Math.max(1, ...data.map(x => x.count)));
  const x = i => L + (data.length === 1 ? iw / 2 : (i * iw) / (data.length - 1));
  const y = v => T + ih - (v / max) * ih;
  const pts = data.map((d, i) => ({ x: x(i), y: y(d.count) }));
  const line = adminSmoothPath(pts);
  const area = `${line} L${pts[pts.length - 1].x.toFixed(1)} ${T + ih} L${pts[0].x.toFixed(1)} ${T + ih} Z`;
  const grid = [0, 0.5, 1]
    .map(
      f =>
        `<line x1="${L}" x2="${W - R}" y1="${y(max * f)}" y2="${y(max * f)}" class="fin-grid${f ? '' : ' is-base'}"/><text x="${L - 8}" y="${y(max * f) + 4}" text-anchor="end" class="fin-axis">${Math.round(max * f)}</text>`
    )
    .join('');
  const every = Math.max(1, Math.ceil(data.length / 6));
  const band = iw / Math.max(1, data.length - 1);
  const hits = data
    .map((d, i) => {
      const label =
        i % every === 0 && i < data.length - every / 2
          ? `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="fin-axis">${adminEscape(d.label)}</text>`
          : '';
      return `<g class="fin-hit" data-tip="${adminEscape(`${d.tip}: ${d.count} ${d.count === 1 ? 'bezoeker' : 'bezoekers'}`)}"><rect x="${x(i) - band / 2}" y="${T}" width="${band}" height="${ih}" fill="transparent"/><line x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${T + ih}" class="chart-cross"/><circle cx="${x(i)}" cy="${y(d.count)}" r="5" class="chart-hover-dot" style="--c:${CHART_GOLD}"/>${label}</g>`;
    })
    .join('');
  const last = pts[pts.length - 1];
  svg.innerHTML = `<defs><linearGradient id="adminChartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="${CHART_GOLD}" stop-opacity=".32"/><stop offset="100%" stop-color="${CHART_GOLD}" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${area}" fill="url(#adminChartFill)"/><path d="${line}" class="chart-line" style="--c:${CHART_GOLD}"/><circle cx="${last.x}" cy="${last.y}" r="4" class="chart-end-dot" style="--c:${CHART_GOLD}"/><text x="${last.x + 9}" y="${last.y + 4}" class="chart-end-label">${data[data.length - 1].count}</text><text x="${W - 6}" y="${H - 8}" text-anchor="end" class="fin-axis">${adminEscape(data[data.length - 1].label)}</text>${hits}`;
}

function savourAnalyticsPlatform() {
  const ua = navigator.userAgent || '';
  if (
    window.SAVOUR_NATIVE_APP === true ||
    document.documentElement.dataset.savourApp === 'true' ||
    /SavourApp\//i.test(ua)
  )
    return 'native_app';
  if (/Mobi|Android|iPhone|iPad|iPod/i.test(ua)) return 'mobile_web';
  return 'desktop_web';
}

// Herkomst uit de link (bijv. savour.page/?bron=reddit, utm_source, een collega-uitnodiging of een advertentieklik).
// Alleen deze vaste namen en nooit een id of iets persoonlijks; de server leest er de bron uit (api/admin.js).
// Een link met een kenmerk van waar hij gedeeld is (bijv. ?bron=whatsapp), voor de deelknoppen in Savour zelf.
function linkWithSource(url, source) {
  return `${url}${String(url).includes('?') ? '&' : '?'}bron=${encodeURIComponent(source)}`;
}

function savourVisitSourceQuery() {
  const q = new URLSearchParams(location.search);
  const out = [];
  for (const k of ['bron', 'ref', 'utm_source', 'utm_medium', 'utm_campaign']) {
    const v = (q.get(k) || '').trim().slice(0, 40);
    if (v) out.push(`${k}=${encodeURIComponent(v)}`);
  }
  for (const k of ['collega', 'gclid', 'fbclid']) if (q.has(k)) out.push(k);
  return out.length ? `?${out.join('&')}` : '';
}

// Een bezoek telt pas als er een mens achter zit: klikken, tikken, scrollen met muis of vinger, de muis bewegen of
// typen. Robots die zich als gewone Chrome voordoen (ze lopen elke pagina één keer af, zonder herkomst) doen
// dat niet. Bezoeken die zo lang wachten, worden daarna alsnog in één keer opgeslagen.
let visitHumanQueue = null;
function whenVisitorIsHuman(callback) {
  if (window.__savourHuman) return callback();
  if (!visitHumanQueue) {
    visitHumanQueue = [];
    const events = ['pointerdown', 'mousemove', 'touchstart', 'wheel', 'keydown'];
    const human = () => {
      if (window.__savourHuman) return;
      window.__savourHuman = true;
      events.forEach(e => window.removeEventListener(e, human, true));
      const waiting = visitHumanQueue;
      visitHumanQueue = [];
      waiting.forEach(fn => fn());
    };
    events.forEach(e => window.addEventListener(e, human, { capture: true, passive: true }));
  }
  visitHumanQueue.push(callback);
}

// path: zelf opgeven, bijv. '/demo' als iemand de demo start (zie startDemo); anders de huidige pagina.
async function logSavourVisit(path) {
  // Alleen echte bezoeken aan savour.page; de testversie en lokaal testen tellen niet mee.
  if (IS_ADMIN_PATH || !/(^|\.)savour\.page$/.test(location.hostname)) return;
  // Testbrowsers en bots tellen niet mee (ook de robots van Google die zich als Chrome voordoen).
  if (
    navigator.webdriver ||
    /bot|crawl|spider|headless|lighthouse|electron|preview|googleother|inspectiontool|google-read-aloud/i.test(
      navigator.userAgent || ''
    )
  )
    return;
  // Alleen echte browsers (zelfde regel als api/admin.js): tools zonder browsernaam blazen de teller op.
  if (!/Chrome\/|CriOS|Safari\/|Firefox\/|FxiOS|Edg\//.test(navigator.userAgent || '')) return;
  try {
    // Eigen test, bijvoorbeeld in incognito: open savour.page/?intern en dit venster telt niet meer mee.
    if (/[?&]intern\b/.test(location.search)) localStorage.setItem('savour_intern', '1');
    if (localStorage.getItem('savour_intern')) return;
    const key = 'savour_visit_id';
    let vid = localStorage.getItem(key);
    if (!vid) {
      vid = crypto.randomUUID();
      localStorage.setItem(key, vid);
    }
    const visit = {
      visitor_id: vid,
      path: path || (window.location.pathname || '/') + savourVisitSourceQuery(),
      referrer: document.referrer || null,
      user_agent: navigator.userAgent || null,
      platform: savourAnalyticsPlatform(),
      country: window.savourCountry ? window.savourCountry() : null
    };
    whenVisitorIsHuman(async () => {
      try {
        const { error } = await supabaseClient.from('site_visits').insert(visit);
        // Ontbreekt een kolom (platform of country: SQL nog niet uitgevoerd), dan weigert de database het hele
        // bezoek; dan zonder die kolom opslaan zodat de teller toch loopt.
        if (error && /platform|country/.test(error.message || '')) {
          delete visit.country;
          if (/platform/.test(error.message || '')) delete visit.platform;
          await supabaseClient.from('site_visits').insert(visit);
        }
      } catch (e) {
        console.debug('Savour analytics unavailable', e);
      }
    });
  } catch (e) {
    console.debug('Savour analytics unavailable', e);
  }
}

// ---- Zoekmachines: Google Search Console en Bing (api/_lib/zoekmachines.js). De server haalt de cijfers elke nacht op;
// hier een grafiek per land, de belangrijkste cijfers tegen de periode ervoor, en zoektermen en pagina's. ----

const SEARCH_GOOGLE = CHART_GOLD;
const SEARCH_BING = CHART_BLUE;
const SEARCH_METRICS = {
  impressions: 'Vertoningen',
  clicks: 'Klikken',
  ctr: 'Klikratio',
  position: 'Gemiddelde positie'
};
let adminSearch = null;
let adminSearchDays = 28;
let adminSearchCountry = '';
let adminSearchMetric = 'impressions';

async function loadAdminSearch() {
  const host = $('adminSearchBody');
  if (!host) return;
  try {
    adminSearch = await adminApi('search', { days: adminSearchDays, country: adminSearchCountry });
    renderAdminSearch();
  } catch (error) {
    if (!error.expired) host.innerHTML = `<p class="admin-note">${adminEscape(error.message)}</p>`;
  }
}

function setSearchView(key, value) {
  if (key === 'days') adminSearchDays = Number(value) || 28;
  if (key === 'country') adminSearchCountry = String(value || '');
  if (key === 'metric') {
    adminSearchMetric = value;
    return renderAdminSearch();
  }
  loadAdminSearch();
}

async function startSearchConnect() {
  const state = crypto.randomUUID();
  try {
    sessionStorage.setItem('savour_adsense_state', state);
    sessionStorage.setItem('savour_google_link', 'search');
    const { url } = await adminApi('search_auth_url', { state });
    location.href = url;
  } catch (error) {
    toast(error.message);
  }
}

async function disconnectSearch() {
  if (
    !(await askConfirm(
      'Search Console loskoppelen?\n\nDe bewaarde cijfers blijven staan; er komen alleen geen nieuwe meer bij.',
      { confirmLabel: 'Loskoppelen', danger: true }
    ))
  )
    return;
  await adminApi('search_disconnect');
  loadAdminSearch();
}

// Nu ophalen in plaats van vannacht (de eerste keer haalt Google de hele geschiedenis: even geduld).
async function fetchAdminSearchNow() {
  const button = $('adminSearchFetch');
  if (button) {
    button.disabled = true;
    button.textContent = 'Ophalen…';
  }
  try {
    const result = await adminApi('search_fetch');
    const errors = ['google', 'bing'].filter(s => result[s]?.error).map(s => `${s}: ${result[s].error}`);
    if (errors.length) alertAdmin(errors.join('\n'));
  } catch (error) {
    alertAdmin(error.message);
  }
  await loadAdminSearch();
}

const searchSum = rows => {
  let clicks = 0,
    impressions = 0,
    weighted = 0,
    weight = 0;
  for (const r of rows) {
    clicks += Number(r.clicks) || 0;
    impressions += Number(r.impressions) || 0;
    if (r.position != null) {
      weighted += Number(r.position) * (Number(r.impressions) || 0);
      weight += Number(r.impressions) || 0;
    }
  }
  return {
    clicks,
    impressions,
    ctr: impressions ? clicks / impressions : null,
    position: weight ? weighted / weight : null
  };
};
const searchDay = day => new Date(`${day}T12:00:00Z`);
const searchAddDays = (day, n) => new Date(searchDay(day).getTime() + n * 86400000).toISOString().slice(0, 10);
const searchDayLabel = (day, long) =>
  searchDay(day).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short', ...(long ? { year: 'numeric' } : {}) });
function searchValue(metric, v) {
  if (v == null) return '—';
  if (metric === 'ctr') return `${(v * 100).toLocaleString('nl-NL', { maximumFractionDigits: 1 })}%`;
  if (metric === 'position') return v.toLocaleString('nl-NL', { maximumFractionDigits: 1 });
  return count0(v);
}
// Verschil met de periode ervoor. Bij positie is lager beter.
function searchChange(metric, now, prev) {
  if (now == null || prev == null) return '';
  if (metric === 'position') {
    const d = now - prev;
    if (Math.abs(d) < 0.05) return 'gelijk';
    return d < 0 ? '▲ beter' : '▼ lager';
  }
  if (!prev) return now ? 'nieuw' : '';
  const p = Math.round(((now - prev) / prev) * 100);
  if (!p) return 'gelijk';
  return `${p >= 0 ? '▲' : '▼'} ${Math.abs(p)}%`;
}

// Rijen per dag voor één bron (en land), als lijst van alle dagen in de periode; ontbrekende dagen tellen als 0.
function searchSeries(d, source, from, end) {
  const rows = d.daily.filter(r => r.source === source && (!d.country || r.country === d.country));
  const byDay = new Map();
  for (const r of rows) byDay.set(r.day, [...(byDay.get(r.day) || []), r]);
  const out = [];
  for (let day = from; day <= end; day = searchAddDays(day, 1)) out.push({ day, ...searchSum(byDay.get(day) || []) });
  return out;
}

// Langer dan vier maanden: per week, anders wordt de lijn onleesbaar.
function searchBuckets(series, weekly) {
  if (!weekly) return series.map(s => ({ label: s.day, rows: [s] }));
  const out = [];
  for (let i = series.length; i > 0; i -= 7) {
    const part = series.slice(Math.max(0, i - 7), i);
    out.unshift({ label: part[0].day, rows: part });
  }
  return out;
}

function searchChart(d, metric) {
  const end = [d.periods.google?.end, d.periods.bing?.end].filter(Boolean).sort().pop();
  if (!end) return '<p class="admin-note">Nog geen cijfers.</p>';
  const from = searchAddDays(end, -(d.days - 1));
  const weekly = d.days > 120;
  const sources = [
    { key: 'google', name: 'Google', color: SEARCH_GOOGLE },
    // Bing geeft geen landen en geen positie per dag.
    ...(!d.country && metric !== 'position' && d.periods.bing
      ? [{ key: 'bing', name: 'Bing', color: SEARCH_BING }]
      : [])
  ].filter(s => d.periods[s.key]);
  const lines = sources.map(s => ({
    ...s,
    points: searchBuckets(searchSeries(d, s.key, from, end), weekly).map(b => ({
      label: b.label,
      ...searchSum(b.rows)
    }))
  }));
  const count = lines[0]?.points.length || 0;
  if (!count) return '<p class="admin-note">Nog geen cijfers.</p>';
  const values = lines.flatMap(l => l.points.map(p => p[metric])).filter(v => v != null);
  const W = 720,
    H = 240,
    L = 56,
    B = 26,
    T = 12;
  const invert = metric === 'position';
  const top = invert ? Math.max(...values, 2) : Math.max(...values, metric === 'ctr' ? 0.01 : 1);
  const low = invert ? Math.max(1, Math.min(...values)) : 0;
  const span = top - low || 1;
  // Positie: 1 bovenaan (beter), een hogere positie lager in beeld.
  const y = v => (invert ? T + ((v - low) / span) * (H - T - B) : T + ((top - v) / span) * (H - T - B));
  const x = i => L + ((W - L - 12) / Math.max(1, count - 1)) * i;
  const grid = [0, 0.5, 1]
    .map(f => low + span * f)
    .map(
      v =>
        `<line x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}" class="fin-grid${v === low ? ' is-base' : ''}"></line><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" class="fin-axis">${adminEscape(searchValue(metric, v))}</text>`
    )
    .join('');
  const paths = lines
    .map((l, n) => {
      // Dagen zonder cijfer breken de lijn; elk stuk krijgt een vloeiende curve.
      const parts = [[]];
      l.points.forEach((p, k) => {
        if (p[metric] == null) parts.push([]);
        else parts[parts.length - 1].push({ x: x(k), y: y(p[metric]) });
      });
      return parts
        .filter(p => p.length)
        .map(p => {
          const d = adminSmoothPath(p);
          const base = H - B;
          const fill =
            lines.length === 1 && !invert && p.length > 1
              ? `<path d="${d} L${p[p.length - 1].x.toFixed(1)} ${base} L${p[0].x.toFixed(1)} ${base} Z" fill="url(#searchFill${n})"></path>`
              : '';
          return `${fill}<path d="${d}" class="chart-line" style="--c:${l.color}"></path>`;
        })
        .join('');
    })
    .join('');
  const defs = `<defs>${lines
    .map(
      (l, n) =>
        `<linearGradient id="searchFill${n}" x1="0" x2="0" y1="${invert ? 1 : 0}" y2="${invert ? 0 : 1}"><stop offset="0%" stop-color="${l.color}" stop-opacity=".28"/><stop offset="100%" stop-color="${l.color}" stop-opacity="0"/></linearGradient>`
    )
    .join('')}</defs>`;
  const every = Math.max(1, Math.ceil(count / 7));
  const hits = lines[0].points
    .map((p, i) => {
      const tip = `${weekly ? 'Week van ' : ''}${searchDayLabel(p.label, true)}: ${lines
        .map(l => `${l.name} ${searchValue(metric, l.points[i][metric])}`)
        .join(' · ')}`;
      const label =
        i % every === 0 || i === count - 1
          ? `<text x="${x(i)}" y="${H - 8}" text-anchor="${i === count - 1 ? 'end' : i ? 'middle' : 'start'}" class="fin-axis">${adminEscape(searchDayLabel(p.label))}</text>`
          : '';
      const band = (W - L) / count;
      const dots = lines
        .filter(l => l.points[i][metric] != null)
        .map(
          l =>
            `<circle cx="${x(i)}" cy="${y(l.points[i][metric])}" r="5" class="chart-hover-dot" style="--c:${l.color}"></circle>`
        )
        .join('');
      return `<g class="fin-hit" data-tip="${adminEscape(tip)}"><rect x="${x(i) - band / 2}" y="0" width="${band}" height="${H - B}" fill="transparent"></rect><line x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${H - B}" class="chart-cross"></line>${dots}${label}</g>`;
    })
    .join('');
  return `${lines.length > 1 ? finLegend(lines) : ''}<div class="fin-chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${adminEscape(SEARCH_METRICS[metric])} per ${weekly ? 'week' : 'dag'}">${defs}${grid}${paths}${hits}</svg></div>`;
}

function searchItemsTable(title, kicker, list, label) {
  if (!list?.length) return '';
  const rows = list
    .slice(0, 15)
    .map(
      q =>
        `<tr><td>${adminEscape(q.item)}</td><td>${count0(q.now.clicks)}</td><td>${count0(q.now.impressions)}</td><td>${searchValue('position', q.now.position)}</td><td>${adminEscape(searchChange('impressions', q.now.impressions, q.prev.impressions))}</td></tr>`
    )
    .join('');
  return `<section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">${adminEscape(kicker)}</div><h2>${adminEscape(title)}</h2></div></div><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>${adminEscape(label)}</th><th>Klikken</th><th>Vertoningen</th><th>Positie</th><th>Vertoningen t.o.v. ervoor</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
}

function renderAdminSearch() {
  const host = $('adminSearchBody');
  const d = adminSearch;
  if (!host || !d) return;
  const st = d.status || {};
  const setup = [];
  if (d.sql === false) setup.push('Voer eerst <b>supabase/2026-11-23-zoekmachines.sql</b> uit in Supabase.');
  if (st.google === 'setup') setup.push('Google: de Google-gegevens (zelfde als AdSense) ontbreken in Vercel.');
  if (st.bing === 'setup')
    setup.push('Bing: zet de API-sleutel als <b>BING_WEBMASTER_KEY</b> in Vercel (zie docs/zoekmachines-volgen.md).');
  const connect =
    st.google === 'connect'
      ? '<button type="button" class="btn gold" onclick="startSearchConnect()">Koppel Search Console</button>'
      : st.google === 'ok'
        ? '<button type="button" class="btn-quiet" onclick="disconnectSearch()">Search Console loskoppelen</button>'
        : '';
  const head = `<section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">VINDBAARHEID</div><h2>Google en Bing</h2></div><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${connect}<button type="button" id="adminSearchFetch" class="btn" onclick="fetchAdminSearchNow()">Nu ophalen</button></div></div><p class="admin-panel-note">Savour haalt de cijfers elke nacht op en bewaart ze, ook als Google (16 maanden) en Bing (6 maanden) ze al weggooien. Google loopt twee à drie dagen achter. ${
    d.fetched_at ? `Laatst opgehaald: ${adminEscape(adminFormatDate(d.fetched_at))}.` : 'Nog niets opgehaald.'
  }</p>${setup.map(s => `<p class="admin-note">${s}</p>`).join('')}</section>`;
  if (!d.sql || !d.daily?.length) {
    host.innerHTML = head;
    return;
  }

  const g = d.periods.google;
  const b = d.periods.bing;
  const inPeriod = (rows, p, prev) =>
    rows.filter(r => (prev ? r.day >= p.prevFrom && r.day < p.from : r.day >= p.from && r.day <= p.end));
  const gRows = d.daily.filter(r => r.source === 'google');
  const gSel = gRows.filter(r => !d.country || r.country === d.country);
  const gNow = g ? searchSum(inPeriod(gSel, g)) : null;
  const gPrev = g ? searchSum(inPeriod(gSel, g, true)) : null;
  const bRows = d.daily.filter(r => r.source === 'bing');
  const bNow = b ? searchSum(inPeriod(bRows, b)) : null;
  const bPrev = b ? searchSum(inPeriod(bRows, b, true)) : null;

  // Landen in deze periode, meeste vertoningen eerst (Google).
  const countries = new Map();
  if (g)
    for (const r of gRows) {
      if (r.day < g.prevFrom || r.day > g.end) continue;
      const e = countries.get(r.country) || { now: [], prev: [] };
      (r.day >= g.from ? e.now : e.prev).push(r);
      countries.set(r.country, e);
    }
  const countryList = [...countries]
    .map(([cc, e]) => ({ cc, now: searchSum(e.now), prev: searchSum(e.prev) }))
    .filter(c => c.now.impressions || c.prev.impressions)
    .sort((a, z) => z.now.impressions - a.now.impressions);
  const countryName = cc => (cc === 'zz' ? 'Onbekend' : adminCountryNames?.of(cc.toUpperCase()) || cc.toUpperCase());
  const options = [
    `<option value="">Alle landen</option>`,
    ...countryList
      .filter(c => c.cc !== 'zz')
      .map(
        c =>
          `<option value="${adminEscape(c.cc)}" ${c.cc === d.country ? 'selected' : ''}>${adminEscape(countryName(c.cc))}</option>`
      )
  ].join('');
  // Een gekozen land zonder cijfers in deze periode blijft kiesbaar.
  const extra =
    d.country && !countryList.some(c => c.cc === d.country)
      ? `<option value="${adminEscape(d.country)}" selected>${adminEscape(countryName(d.country))}</option>`
      : '';
  const btn = (key, value, label, on) =>
    `<button type="button" class="${on ? 'is-on' : ''}" onclick="setSearchView('${key}','${value}')">${label}</button>`;
  const tile = (metric, label) =>
    finTile(
      label,
      searchValue(metric, gNow?.[metric]),
      gPrev
        ? `${searchChange(metric, gNow?.[metric], gPrev?.[metric]) || '—'} · was ${searchValue(metric, gPrev[metric])}`
        : ''
    );
  const periodText = p => (p ? `${searchDayLabel(p.from)} t/m ${searchDayLabel(p.end, true)}` : '');
  const items = d.items || {};

  host.innerHTML = `${head}
    <div class="search-controls">
      <div class="fin-periods" role="group" aria-label="Periode">${btn('days', 28, '28 dagen', d.days === 28)}${btn('days', 90, '3 maanden', d.days === 90)}${btn('days', 365, '12 maanden', d.days === 365)}${btn('days', 480, '16 maanden', d.days === 480)}</div>
      <label class="search-country">Land <select class="admin-select" onchange="setSearchView('country', this.value)">${options}${extra}</select></label>
    </div>
    <p class="admin-note">Google${d.country ? ` · ${adminEscape(countryName(d.country))}` : ''}: ${adminEscape(periodText(g))}, vergeleken met de ${d.days} dagen ervoor.</p>
    <div class="admin-stats-grid fin-hero">
      ${tile('clicks', 'Klikken')}${tile('impressions', 'Vertoningen')}${tile('ctr', 'Klikratio')}${tile('position', 'Gemiddelde positie')}
      ${!d.country && bNow ? finTile('Bing', `${count0(bNow.clicks)} klikken`, `${count0(bNow.impressions)} vertoningen · ${searchChange('impressions', bNow.impressions, bPrev?.impressions) || '—'}`) : ''}
    </div>
    <section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">ONTWIKKELING</div><h2>${adminEscape(SEARCH_METRICS[adminSearchMetric])} per ${d.days > 120 ? 'week' : 'dag'}</h2></div></div>
      <div class="fin-periods" role="group" aria-label="Cijfer">${Object.entries(SEARCH_METRICS)
        .map(([k, v]) => btn('metric', k, v, adminSearchMetric === k))
        .join('')}</div>
      ${searchChart(d, adminSearchMetric)}
      ${d.country ? '<p class="admin-footnote">Bing geeft geen cijfers per land; met een land gekozen staat alleen Google in de grafiek.</p>' : ''}
      ${adminSearchMetric === 'position' ? '<p class="admin-footnote">Positie 1 is bovenaan in Google; hoe hoger de lijn, hoe beter.</p>' : ''}
    </section>
    ${
      countryList.length
        ? `<section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">LANDEN</div><h2>Google per land</h2></div></div><div class="admin-table-wrap" style="max-height:420px;overflow-y:auto"><table class="admin-table"><thead><tr><th>Land</th><th>Klikken</th><th>Vertoningen</th><th>Positie</th><th>Vertoningen t.o.v. ervoor</th></tr></thead><tbody>${countryList
            .slice(0, 40)
            .map(
              c =>
                `<tr class="${c.cc === d.country ? 'is-on' : ''}" ${c.cc === 'zz' ? '' : `style="cursor:pointer" onclick="setSearchView('country','${adminEscape(c.cc)}')"`}><td>${c.cc === 'zz' ? adminFlag('') : adminFlag(c.cc)} ${adminEscape(countryName(c.cc))}</td><td>${count0(c.now.clicks)}</td><td>${count0(c.now.impressions)}</td><td>${searchValue('position', c.now.position)}</td><td>${adminEscape(searchChange('impressions', c.now.impressions, c.prev.impressions))}</td></tr>`
            )
            .join(
              ''
            )}</tbody></table></div><p class="admin-footnote">Klik op een land om de grafiek en de zoektermen voor dat land te zien.</p></section>`
        : ''
    }
    ${searchItemsTable('Zoektermen in Google', 'ZOEKTERMEN', items.google?.query, 'Zoekterm')}
    ${searchItemsTable("Pagina's in Google", "PAGINA'S", items.google?.page, 'Pagina')}
    ${!d.country ? searchItemsTable('Zoektermen in Bing', 'BING', items.bing?.query, 'Zoekterm') : ''}
    ${!d.country ? searchItemsTable("Pagina's in Bing", 'BING', items.bing?.page, 'Pagina') : ''}
    ${items.bing?.query?.length && !d.country ? '<p class="admin-footnote">Bing geeft zoektermen en pagina\'s per week; de positie is zoals Bing hem doorgeeft.</p>' : ''}
    `;
  adminChartTips();
}

// ---- Financiën: omzet, kosten, winst en uren (api/admin.js). Cijfers zijn een hulpmiddel, geen boekhouding. ----

const FIN_REVENUE = CHART_GOLD;
const FIN_COST = CHART_BLUE;
const FIN_PROFIT = '#3fa877';
const FIN_LOSS = '#d8694a';
const KOR_LIMIT = 20000;
const PRO_MONTH_PRICE = 2.99;
let adminFinance = null;
let adminFinancePeriod = 'all';
let adminTotals = null;

async function loadAdminFinance() {
  if (!$('adminFinanceBody')) return;
  try {
    adminFinance = await adminApi('finance');
    renderAdminFinance();
    renderAdminHome();
  } catch (error) {
    if (!error.expired) $('adminFinanceBody').innerHTML = `<p class="admin-note">${adminEscape(error.message)}</p>`;
  }
}

function setFinancePeriod(period) {
  adminFinancePeriod = period;
  renderAdminFinance();
}

// Eigen kosten per maand. Een terugkerende post loopt door tot de stopmaand.
function financeCostInMonth(cost, month) {
  const start = cost.date.slice(0, 7);
  if (month < start || (cost.until && month > cost.until)) return 0;
  if (cost.repeat === 'month') return cost.amount;
  if (cost.repeat === 'year') return month.slice(5) === start.slice(5) ? cost.amount : 0;
  return month === start ? cost.amount : 0;
}

// Eén rij per maand: omzet, kosten per soort en winst.
function financeRows(d) {
  return d.months.map(month => {
    const stripeRow = d.stripe?.[month] || { revenue: 0, fees: 0 };
    const ads = d.ads?.[month] || 0;
    const ai = d.openai?.[month] || 0;
    const categories = { Betaalkosten: stripeRow.fees, 'AI (OpenAI)': ai };
    for (const c of d.costs || []) {
      const amount = financeCostInMonth(c, month);
      if (amount) categories[c.category] = (categories[c.category] || 0) + amount;
    }
    const revenue = stripeRow.revenue + ads;
    const costs = Object.values(categories).reduce((a, b) => a + b, 0);
    return { month, subs: stripeRow.revenue, ads, revenue, categories, costs, profit: revenue - costs };
  });
}

const finMonthLabel = (month, long) =>
  new Date(`${month}-15T12:00:00`).toLocaleDateString(
    'nl-NL',
    long ? { month: 'long', year: 'numeric' } : { month: 'short' }
  );

function finBars(rows, series, label, labelOf = finMonthLabel) {
  adminChartTips();
  const W = 720,
    H = 230,
    L = 64,
    B = 26,
    T = 12;
  const values = rows.flatMap(r => series.map(s => r[s.key]));
  const top = adminNiceMax(Math.max(...values, 0)) || 1;
  const rawLow = Math.min(...values, 0);
  const low = rawLow < 0 ? -adminNiceMax(-rawLow) : 0;
  const span = top - low || 1;
  const y = v => T + ((top - v) / span) * (H - T - B);
  const band = (W - L) / rows.length;
  // Dun en met lucht: hooguit 22px breed, 2px tussen staafjes van dezelfde maand.
  const width = Math.max(3, Math.min(22, (band * 0.62) / series.length - 2));
  const grid = [top, top / 2, 0, ...(low < 0 ? [low] : [])]
    .filter((v, i, list) => list.slice(0, i).every(o => Math.abs(y(o) - y(v)) > 16))
    .map(
      v =>
        `<line x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}" class="fin-grid${v === 0 ? ' is-base' : ''}"></line><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" class="fin-axis">${adminEscape(adminMoney(v).replace(',00', ''))}</text>`
    )
    .join('');
  const bars = rows
    .map((r, i) => {
      const x0 = L + i * band + (band - series.length * (width + 2) + 2) / 2;
      const marks = series
        .map((s, n) => {
          const v = r[s.key] || 0;
          const color = s.color || (v < 0 ? FIN_LOSS : FIN_PROFIT);
          const h = Math.max(v ? 2 : 0, Math.abs(y(v) - y(0)));
          return `<path d="${adminBarPath(x0 + n * (width + 2), y(0), width, h, v < 0)}" fill="${color}" class="chart-bar"></path>`;
        })
        .join('');
      const tip = `${labelOf(r.month, true, i)}: ${series.map(s => `${s.name} ${adminMoney(r[s.key])}`).join(' · ')}`;
      return `<g class="fin-hit" data-tip="${adminEscape(tip)}"><rect x="${L + i * band}" y="0" width="${band}" height="${H - B}" rx="6" fill="transparent" class="chart-band"></rect>${marks}<text x="${L + i * band + band / 2}" y="${H - 8}" text-anchor="middle" class="fin-axis">${adminEscape(labelOf(r.month, false, i))}</text></g>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${adminEscape(label)}" class="chart-bars">${grid}${bars}</svg>`;
}

// Totale winst sinds de start, per maand opgeteld: vloeiende lijn, groen boven nul en rood eronder, met een zacht
// verloop naar de nullijn en de stand van nu aan het eind.
function finLine(rows) {
  adminChartTips();
  const W = 720,
    H = 190,
    L = 64,
    R = 70,
    B = 26,
    T = 14;
  let sum = 0;
  const points = rows.map(r => ({ ...r, total: (sum += r.profit) }));
  const rawTop = Math.max(...points.map(p => p.total), 0);
  const rawLow = Math.min(...points.map(p => p.total), 0);
  const top = rawTop > 0 ? adminNiceMax(rawTop) : 0;
  const low = rawLow < 0 ? -adminNiceMax(-rawLow) : 0;
  const span = top - low || 1;
  const y = v => T + ((top - v) / span) * (H - T - B);
  const x = i => L + ((W - L - R) / Math.max(1, points.length - 1)) * i;
  const pts = points.map((p, i) => ({ x: x(i), y: y(p.total) }));
  const line = adminSmoothPath(pts);
  const zeroY = y(0);
  const area = `${line} L${pts[pts.length - 1].x.toFixed(1)} ${zeroY} L${pts[0].x.toFixed(1)} ${zeroY} Z`;
  // Boven de nullijn groen, eronder rood: één verloop met een harde overgang op de nullijn.
  const cut = (((zeroY - T) / (H - T - B)) * 100).toFixed(2);
  const grid = [top, 0, ...(low < 0 ? [low] : [])]
    .filter((v, i, list) => list.indexOf(v) === i)
    .map(
      v =>
        `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="fin-grid${v === 0 ? ' is-base' : ''}"></line><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" class="fin-axis">${adminEscape(adminMoney(v).replace(',00', ''))}</text>`
    )
    .join('');
  const band = (W - L - R) / Math.max(1, points.length - 1);
  const hits = points
    .map(
      (p, i) =>
        `<g class="fin-hit" data-tip="${adminEscape(`${finMonthLabel(p.month, true)}: totaal ${adminMoney(p.total)} · deze maand ${adminMoney(p.profit)}`)}"><rect x="${x(i) - band / 2}" y="${T}" width="${band}" height="${H - T - B}" fill="transparent"></rect><line x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${H - B}" class="chart-cross"></line><circle cx="${x(i)}" cy="${y(p.total)}" r="5" class="chart-hover-dot" style="--c:${p.total < 0 ? FIN_LOSS : FIN_PROFIT}"></circle><text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="fin-axis">${adminEscape(points.length > 8 && i % 2 ? '' : finMonthLabel(p.month))}</text></g>`
    )
    .join('');
  const last = points[points.length - 1];
  const lastPt = pts[pts.length - 1];
  const lastColor = last.total < 0 ? FIN_LOSS : FIN_PROFIT;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Totale winst sinds de start"><defs>
      <linearGradient id="finLineStroke" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${T}" y2="${H - B}"><stop offset="${cut}%" stop-color="${FIN_PROFIT}"/><stop offset="${cut}%" stop-color="${FIN_LOSS}"/></linearGradient>
      <linearGradient id="finLineFill" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${T}" y2="${H - B}"><stop offset="0%" stop-color="${FIN_PROFIT}" stop-opacity=".28"/><stop offset="${cut}%" stop-color="${FIN_PROFIT}" stop-opacity="0"/><stop offset="${cut}%" stop-color="${FIN_LOSS}" stop-opacity="0"/><stop offset="100%" stop-color="${FIN_LOSS}" stop-opacity=".28"/></linearGradient>
    </defs>${grid}<path d="${area}" fill="url(#finLineFill)"></path><path d="${line}" class="chart-line" style="--c:url(#finLineStroke)"></path><circle cx="${lastPt.x}" cy="${lastPt.y}" r="4" class="chart-end-dot" style="--c:${lastColor}"></circle><text x="${lastPt.x + 10}" y="${lastPt.y + 4}" class="chart-end-label">${adminEscape(adminMoney(last.total).replace(',00', ''))}</text>${hits}</svg>`;
}

// AI-kosten (OpenAI): per maand en per dag, wat een AI-import gemiddeld kost en wat er op de factuur staat (dollar).
// De bedragen komen rechtstreeks van OpenAI (admin-sleutel), hooguit één keer per uur (openAiMonths in api/admin.js).
const finStamp = at =>
  new Date(at).toLocaleString('nl-NL', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
const FIN_AI = '#8f74d8';
function financeAiHtml(d, all) {
  const detail = d.openai_detail;
  if (!detail) return '';
  const thisMonth = d.months[d.months.length - 1];
  const usdThis = detail.usd?.[thisMonth] || 0;
  const eurThis = d.openai?.[thisMonth] || 0;
  const importsThis = d.ai_imports?.[thisMonth] || 0;
  const totalEur = Object.values(d.openai || {}).reduce((t, v) => t + v, 0);
  const totalUsd = Object.values(detail.usd || {}).reduce((t, v) => t + v, 0);
  const usd = v => `$${v.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const rows = all.map(r => ({ month: r.month, ai: d.openai?.[r.month] || 0 }));
  // Afgelopen 30 dagen, ook dagen zonder kosten (anders lijkt een stille dag te ontbreken).
  const dayRows = [];
  for (let i = 29; i >= 0; i--) {
    const day = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    dayRows.push({ month: day, ai: (detail.days?.[day] || 0) * detail.rate });
  }
  const dayLabel = (day, long, i) => {
    const date = new Date(`${day}T12:00:00`);
    if (long) return date.toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'long' });
    return i % 5 === 4 ? date.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' }) : '';
  };
  return `<section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">AI-KOSTEN</div><h2>OpenAI</h2></div><span class="admin-count">${adminEscape(usd(totalUsd))} sinds de start</span></div>
      <div class="admin-stats-grid">
        ${finTile('Deze maand', adminMoney(eurThis), `${usd(usdThis)} op de factuur van OpenAI`)}
        ${finTile('AI-imports deze maand', count0(importsThis), 'volgens de Savour-teller')}
        ${finTile('Per AI-import', importsThis ? adminMoney(eurThis / importsThis) : '—', 'gemiddeld deze maand')}
        ${finTile('Sinds de start', adminMoney(totalEur), `${usd(totalUsd)} in totaal`)}
      </div>
      <div class="fin-two">
        <div><h3 class="adsense-title">Per maand</h3><div class="fin-chart">${finBars(rows, [{ key: 'ai', name: 'OpenAI', color: FIN_AI }], 'OpenAI-kosten per maand')}</div></div>
        <div><h3 class="adsense-title">Per dag, afgelopen 30 dagen</h3><div class="fin-chart">${finBars(dayRows, [{ key: 'ai', name: 'OpenAI', color: FIN_AI }], 'OpenAI-kosten per dag', dayLabel)}</div></div>
      </div>
      <p class="admin-footnote">Rechtstreeks van OpenAI${detail.at ? `, opgehaald op ${adminEscape(finStamp(detail.at))}` : ''}. Savour vraagt ze hooguit één keer per uur op; OpenAI verwerkt kosten met enkele uren vertraging. OpenAI rekent in dollars; omgerekend tegen een vaste koers van ${adminEscape(detail.rate.toLocaleString('nl-NL'))}. Voor de boekhouding telt het bedrag op je bankafschrift of creditcard.</p>
    </section>`;
}

function finLegend(series) {
  return `<div class="fin-legend">${series.map(s => `<span><i style="background:${s.color}"></i>${adminEscape(s.name)}</span>`).join('')}</div>`;
}

function finTile(label, value, note, cls = '') {
  return `<div class="admin-stat ${cls}"><div class="label">${adminEscape(label)}</div><div class="value">${adminEscape(value)}</div><div class="sub">${adminEscape(note)}</div></div>`;
}

function financeHoursSummary(d) {
  const m = d.measured || {};
  const rows = [
    { source: 'Claude Code', hours: m.claudeCodeHours || 0, note: `Gemeten sinds ${m.firstClaude || '—'}`, auto: true },
    {
      source: 'Claude Code',
      hours: m.gitEstimateHours || 0,
      note: `Geschat uit Git, ${m.firstCommit || '—'} tot ${m.firstClaude || '—'}`,
      auto: true
    },
    ...(d.hours || [])
  ].filter(r => r.hours > 0);
  return { rows, total: rows.reduce((sum, r) => sum + Number(r.hours), 0) };
}

// Alle Stripe-betalingen: wat er betaald is, wat terug is gegaan, de kosten en wanneer Stripe het geld vrijgeeft
// (pas daarna komt het op je rekening). Betalingen van een beheerder zelf staan erbij, maar tellen niet als omzet.
const CHARGE_STATUS = {
  available: 'Vrijgegeven',
  pending: 'Nog niet vrijgegeven',
  refunded: 'Terugbetaald',
  failed: 'Mislukt'
};
function financeChargesHtml(d) {
  const charges = d.stripe?.charges || [];
  if (!d.stripe) return '';
  const counted = charges.filter(c => c.paid && !c.own);
  const net = c => c.amount - c.refunded;
  const total = counted.reduce((t, c) => t + net(c), 0);
  const waiting = counted.filter(c => c.status === 'pending').reduce((t, c) => t + net(c) - c.fee, 0);
  const own = charges.filter(c => c.paid && c.own).reduce((t, c) => t + net(c), 0);
  const day = iso => (iso ? adminFormatDate(iso).split(' om')[0] : '—');
  const rows = charges
    .map(c => {
      const status = CHARGE_STATUS[c.status] || c.status || '—';
      const when =
        c.status === 'pending' && c.available_on ? `<small>vrij op ${adminEscape(day(c.available_on))}</small>` : '';
      const who = c.own ? '<span class="admin-badge">Eigen betaling · telt niet mee</span>' : '';
      return `<tr><td>${adminEscape(day(c.date))}</td><td>${adminEscape(c.description || 'Betaling')}${who ? `<small>${who}</small>` : ''}</td><td>${adminEscape(adminMoney(c.amount))}</td><td>${c.refunded ? adminEscape(`− ${adminMoney(c.refunded)}`) : '—'}</td><td>${adminEscape(adminMoney(c.fee))}</td><td>${adminEscape(adminMoney(net(c) - c.fee))}</td><td>${adminEscape(status)}${when}</td></tr>`;
    })
    .join('');
  return `<section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">STRIPE</div><h2>Betalingen</h2></div><span class="admin-count">${charges.length} betalingen</span></div>
      <div class="admin-stats-grid">
        ${finTile('Ontvangen van klanten', adminMoney(total), 'na terugbetalingen, sinds de start')}
        ${finTile('Nog niet vrijgegeven', adminMoney(waiting), 'Stripe houdt nieuw geld eerst een paar dagen vast')}
        ${finTile('Eigen betalingen', adminMoney(own), 'door een beheerder zelf, telt niet als omzet')}
      </div>
      ${rows ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Datum</th><th>Omschrijving</th><th>Betaald</th><th>Terug</th><th>Stripe-kosten</th><th>Netto</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>` : '<p class="admin-note">Nog geen betalingen via Stripe.</p>'}
      <p class="admin-footnote">Vrijgegeven geld zet Stripe vanzelf op je bankrekening (meestal binnen een paar werkdagen). Cadeau-Pro gaat niet via Stripe en telt nooit als omzet.</p>
    </section>`;
}

function renderAdminFinance() {
  const host = $('adminFinanceBody');
  const d = adminFinance;
  if (!host || !d) return;
  const all = financeRows(d);
  const now = new Date();
  const thisMonth = d.months[d.months.length - 1];
  const thisYear = String(now.getFullYear());
  const picked = {
    month: all.filter(r => r.month === thisMonth),
    year: all.filter(r => r.month.startsWith(thisYear)),
    all
  }[adminFinancePeriod];
  const sum = key => picked.reduce((total, r) => total + r[key], 0);
  const revenue = sum('revenue');
  const costs = sum('costs');
  const profit = revenue - costs;
  const yearRevenue = all.filter(r => r.month.startsWith(thisYear)).reduce((t, r) => t + r.revenue, 0);
  const fixed = (d.costs || []).reduce((t, c) => {
    if (c.until && c.until < thisMonth) return t;
    return t + (c.repeat === 'month' ? c.amount : c.repeat === 'year' ? c.amount / 12 : 0);
  }, 0);
  const t = adminTotals || {};
  const mrr = Number(t.mrr_eur) || 0;
  const customers = (Number(t.pro) || 0) + (Number(t.teams) || 0);
  const breakEven = Math.max(0, Math.ceil((fixed - mrr) / PRO_MONTH_PRICE));
  const hours = financeHoursSummary(d);
  const allProfit = all.reduce((total, r) => total + r.profit, 0);

  const categories = new Map();
  for (const r of picked)
    for (const [name, amount] of Object.entries(r.categories))
      categories.set(name, (categories.get(name) || 0) + amount);
  const costRows = [...categories].filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const maxCost = costRows[0]?.[1] || 1;

  const missing = [!d.stripe && 'Stripe', !d.ads && 'AdSense (nog niet gekoppeld)', !d.openai && 'OpenAI'].filter(
    Boolean
  );
  const period = (id, label) =>
    `<button type="button" class="${adminFinancePeriod === id ? 'is-on' : ''}" onclick="setFinancePeriod('${id}')">${label}</button>`;
  const options = list => list.map(x => `<option>${adminEscape(x)}</option>`).join('');
  const today = now.toISOString().slice(0, 10);
  const repeatName = { none: 'Eenmalig', month: 'Per maand', year: 'Per jaar' };

  host.innerHTML = `
    <div class="fin-periods" role="group" aria-label="Periode">${period('all', 'Altijd')}${period('year', 'Jaar')}${period('month', 'Maand')}</div>
    ${missing.length ? `<p class="admin-note">Nog niet meegeteld: ${adminEscape(missing.join(', '))}.</p>` : ''}
    ${d.openai_error ? `<p class="admin-note">${adminEscape(d.openai_error)}${d.openai_detail?.at ? ` Je ziet de bedragen van ${adminEscape(finStamp(d.openai_detail.at))}.` : ''}</p>` : ''}
    <div class="admin-stats-grid fin-hero">
      ${finTile('Omzet', adminMoney(revenue), 'abonnementen, import service en advertenties')}
      ${finTile('Kosten', adminMoney(costs), 'eigen kosten, betaalkosten en AI')}
      ${finTile('Winst', `${profit < 0 ? '▼ ' : '▲ '}${adminMoney(Math.abs(profit))}`, profit < 0 ? 'verlies in deze periode' : 'in deze periode')}
      ${finTile('Marge', revenue ? `${Math.round((profit / revenue) * 100)}%` : '—', 'winst als deel van de omzet')}
    </div>
    <section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">ONTWIKKELING</div><h2>Omzet en kosten per maand</h2></div></div>${finLegend(
      [
        { name: 'Omzet', color: FIN_REVENUE },
        { name: 'Kosten', color: FIN_COST }
      ]
    )}<div class="fin-chart">${finBars(
      all,
      [
        { key: 'revenue', name: 'Omzet', color: FIN_REVENUE },
        { key: 'costs', name: 'Kosten', color: FIN_COST }
      ],
      'Omzet en kosten per maand'
    )}</div></section>
    <div class="fin-two">
      <section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">RESULTAAT</div><h2>Winst per maand</h2></div></div><div class="fin-chart">${finBars(all, [{ key: 'profit', name: 'Winst' }], 'Winst per maand')}</div></section>
      <section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">TOTAAL</div><h2>Opgeteld sinds de start</h2></div><span class="admin-count">${adminEscape(adminMoney(allProfit))}</span></div><div class="fin-chart">${finLine(all)}</div></section>
    </div>
    ${financeAiHtml(d, all)}
    <section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">GEZONDHEID</div><h2>Belangrijkste cijfers</h2></div></div>
      <div class="admin-stats-grid">
        ${finTile('Terugkerend per maand', adminMoney(mrr), 'MRR, lopende abonnementen')}
        ${finTile('Op jaarbasis', adminMoney(mrr * 12), 'ARR, als alles zo doorloopt')}
        ${finTile('Betalende klanten', count0(customers), `${count0(t.pro)} Pro · ${count0(t.teams)} teams`)}
        ${finTile('Gemiddeld per klant', customers ? adminMoney(mrr / customers) : '—', 'per maand')}
        ${finTile('Vaste kosten', adminMoney(fixed), 'per maand, zelf ingevoerd')}
        ${finTile('Tot break-even', breakEven ? `${breakEven} Pro erbij` : 'Bereikt', breakEven ? 'om de vaste kosten te dekken' : 'abonnementen dekken de vaste kosten')}
      </div>
      <div class="adsense-payout"><div><b>${adminEscape(adminMoney(yearRevenue))}</b> van ${adminEscape(adminMoney(KOR_LIMIT))} omzet dit jaar (KOR-grens)</div><i><b style="width:${Math.min(100, (yearRevenue / KOR_LIMIT) * 100)}%"></b></i></div>
      <p class="admin-footnote">Savour rekent nu geen btw (KOR). Vraag je boekhouder wat er nodig is als je bij de grens komt.</p>
    </section>
    <section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">KOSTEN</div><h2>Waar het geld heen gaat</h2></div></div>
      ${costRows.length ? `<div class="fin-cats">${costRows.map(([name, value]) => `<div><span>${adminEscape(name)}</span><i><b style="width:${(value / maxCost) * 100}%"></b></i><strong>${adminEscape(adminMoney(value))}</strong></div>`).join('')}</div>` : '<p class="admin-note">Nog geen kosten in deze periode.</p>'}
      <h3 class="adsense-title">Kosten toevoegen</h3>
      <form class="fin-form" onsubmit="event.preventDefault();saveFinanceCostForm(this)">
        <input name="name" placeholder="Bijv. Claude-abonnement" aria-label="Naam" required>
        <select name="category" aria-label="Categorie">${options(d.categories || [])}</select>
        <input name="amount" inputmode="decimal" placeholder="Bedrag in €" aria-label="Bedrag" required>
        <input name="date" type="date" value="${today}" aria-label="Datum" required>
        <select name="repeat" aria-label="Herhaling"><option value="none">Eenmalig</option><option value="month">Per maand</option><option value="year">Per jaar</option></select>
        <button class="btn gold">Toevoegen</button>
      </form>
      ${(d.costs || []).length ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Kosten</th><th>Categorie</th><th>Bedrag</th><th>Herhaling</th><th>Vanaf</th><th></th></tr></thead><tbody>${d.costs.map(c => `<tr><td>${adminEscape(c.name)}</td><td>${adminEscape(c.category)}</td><td>${adminEscape(adminMoney(c.amount))}</td><td>${repeatName[c.repeat] || ''}</td><td>${adminEscape(c.date)}</td><td><button type="button" class="btn-quiet" onclick="deleteFinanceRow('finance_delete_cost','${adminEscape(c.id)}')">Verwijderen</button></td></tr>`).join('')}</tbody></table></div>` : ''}
    </section>
    <section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">UREN</div><h2>Tijd in Savour</h2></div><span class="admin-count">${hours.total.toLocaleString('nl-NL', { maximumFractionDigits: 1 })} uur</span></div>
      <div class="admin-stats-grid">
        ${finTile('Totaal gewerkt', `${hours.total.toLocaleString('nl-NL', { maximumFractionDigits: 0 })} uur`, 'gemeten, geschat en zelf ingevoerd')}
        ${finTile('Werkweken', (hours.total / 40).toLocaleString('nl-NL', { maximumFractionDigits: 1 }), 'van 40 uur')}
        ${finTile('Winst per uur', hours.total ? adminMoney(allProfit / hours.total) : '—', 'sinds de start')}
        ${finTile('Commits', count0(d.measured?.commits), `sinds ${d.measured?.firstCommit || '—'}`)}
      </div>
      <h3 class="adsense-title">Uren toevoegen</h3>
      <form class="fin-form" onsubmit="event.preventDefault();saveFinanceHoursForm(this)">
        <select name="source" aria-label="Bron">${options(d.sources || [])}</select>
        <input name="hours" inputmode="decimal" placeholder="Aantal uren" aria-label="Uren" required>
        <input name="note" placeholder="Toelichting" aria-label="Toelichting">
        <button class="btn gold">Toevoegen</button>
      </form>
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Bron</th><th>Uren</th><th>Toelichting</th><th></th></tr></thead><tbody>${hours.rows.map(h => `<tr><td>${adminEscape(h.source)}</td><td>${Number(h.hours).toLocaleString('nl-NL')}</td><td>${adminEscape(h.note || '')}</td><td>${h.auto ? '' : `<button type="button" class="btn-quiet" onclick="deleteFinanceRow('finance_delete_hours','${adminEscape(h.id)}')">Verwijderen</button>`}</td></tr>`).join('')}</tbody></table></div>
    </section>
    ${financeChargesHtml(d)}
    <section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">OVERZICHT</div><h2>Per maand</h2></div><button type="button" class="btn" onclick="downloadFinanceCsv()">Download voor boekhouder</button></div>
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Maand</th><th>Stripe</th><th>Advertenties</th><th>Omzet</th><th>Kosten</th><th>Winst</th></tr></thead><tbody>${all
        .slice()
        .reverse()
        .map(
          r =>
            `<tr><td>${adminEscape(finMonthLabel(r.month, true))}</td><td>${adminEscape(adminMoney(r.subs))}</td><td>${adminEscape(adminMoney(r.ads))}</td><td>${adminEscape(adminMoney(r.revenue))}</td><td>${adminEscape(adminMoney(r.costs))}</td><td>${adminEscape(adminMoney(r.profit))}</td></tr>`
        )
        .join('')}</tbody></table></div>
      <p class="admin-footnote">Hulpmiddel, geen boekhouding. Advertenties zijn schattingen van Google en dollars zijn afgerond omgerekend.</p>
    </section>
    `;
  adminChartTips();
}

const count0 = v => (Number(v) || 0).toLocaleString('nl-NL');

async function saveFinanceCostForm(form) {
  try {
    await adminApi('finance_save_cost', { cost: Object.fromEntries(new FormData(form)) });
    await loadAdminFinance();
  } catch (error) {
    toast(error.message);
  }
}

async function saveFinanceHoursForm(form) {
  try {
    await adminApi('finance_save_hours', { entry: Object.fromEntries(new FormData(form)) });
    await loadAdminFinance();
  } catch (error) {
    toast(error.message);
  }
}

async function deleteFinanceRow(action, id) {
  if (!(await askConfirm('Deze regel verwijderen?'))) return;
  try {
    await adminApi(action, { id });
    await loadAdminFinance();
  } catch (error) {
    toast(error.message);
  }
}

function downloadFinanceCsv() {
  if (!adminFinance) return;
  const cell = v => `"${String(v).replace(/"/g, '""')}"`;
  const number = v => v.toFixed(2).replace('.', ',');
  const lines = [
    ['Maand', 'Stripe', 'Advertenties', 'Omzet', 'Betaalkosten', 'OpenAI (EUR)', 'OpenAI (USD)', 'Kosten', 'Winst']
      .map(cell)
      .join(';')
  ];
  for (const r of financeRows(adminFinance)) {
    const usd = adminFinance.openai_detail?.usd?.[r.month] || 0;
    const values = [r.subs, r.ads, r.revenue, r.categories.Betaalkosten || 0, r.categories['AI (OpenAI)'] || 0, usd];
    lines.push([r.month, ...[...values, r.costs, r.profit].map(number)].map(cell).join(';'));
  }
  lines.push('', ['Kosten', 'Categorie', 'Bedrag', 'Herhaling', 'Datum'].map(cell).join(';'));
  for (const c of adminFinance.costs || [])
    lines.push([c.name, c.category, number(c.amount), c.repeat, c.date].map(cell).join(';'));
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([`﻿${lines.join('\n')}`], { type: 'text/csv;charset=utf-8' }));
  link.download = `savour-financien-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

// ---- Nieuwsbrief: mail in huisstijl naar gekozen accounts. Versturen gebeurt op de server (api/admin.js). ----
let adminNews = null;
let newsPicked = new Set();
let newsPreviewTimer = 0;

const NEWS_WELCOME = {
  lang: 'en',
  subject: 'Welcome to Savour: what do you need in your kitchen?',
  heading: 'Glad to have you with us',
  body: `Hi {voornaam},

You are one of the very first chefs with a Savour account, and we are really happy about that. Savour is made by chefs, for chefs, and we would rather build it together with the people who work with it.

So we have two questions for you:

1. What would you like to see added to Savour?
2. What would it take for you to use Savour every day in your kitchen?

A few words are enough, and an honest "this doesn't work for me" is just as valuable. We read everything ourselves and love building what kitchens really need.

Send your answer with the button below, or simply reply to this email.

Happy cooking,
The chefs behind Savour`,
  button_label: 'Send your feedback',
  button_url: 'https://savour.page/en/contact'
};

const newsValue = id => $(id)?.value || '';
const newsMail = () => ({
  lang: newsValue('newsLang'),
  subject: newsValue('newsSubject'),
  heading: newsValue('newsHeading'),
  body: newsValue('newsText'),
  button_label: newsValue('newsButtonLabel'),
  button_url: newsValue('newsButtonUrl')
});

async function loadAdminNewsletter() {
  try {
    adminNews = await adminApi('newsletter');
    renderAdminNewsletter();
  } catch (error) {
    adminNews = null;
    if ($('adminNewsBody')) $('adminNewsBody').innerHTML = `<p class="admin-note">${adminEscape(error.message)}</p>`;
  }
}

function newsCanReceive(p) {
  return p.confirmed && !p.unsubscribed;
}

function renderAdminNewsletter() {
  const input = (id, label, hint = '') =>
    `<label class="news-field"><span>${label}</span><input id="${id}" oninput="queueNewsPreview()" placeholder="${hint}"></label>`;
  $('adminNewsBody').innerHTML = `<div class="news-grid"><div class="news-form">
    <div class="admin-note">Schrijf je mail, kies wie hem krijgt en stuur eerst een testmail. <code>{voornaam}</code> wordt per persoon ingevuld. Onderaan staat altijd een afmeldlink.</div>
    <button type="button" class="btn-quiet" onclick="fillNewsWelcome()">Welkomstmail eerste gebruikers invullen</button>
    <label class="news-field"><span>Taal van de voettekst en afmeldpagina</span><select id="newsLang" onchange="queueNewsPreview()"><option value="nl">Nederlands</option><option value="en">Engels</option></select></label>
    ${input('newsSubject', 'Onderwerp')}${input('newsHeading', 'Kop in de mail')}
    <label class="news-field"><span>Tekst</span><textarea id="newsText" rows="14" oninput="queueNewsPreview()" placeholder="Lege regel = nieuwe alinea. Regels met - worden een lijstje."></textarea></label>
    ${input('newsButtonLabel', 'Tekst op de knop (mag leeg)')}${input('newsButtonUrl', 'Link van de knop', 'https://savour.page/contact')}
    <div class="news-people-head"><h3>Ontvangers</h3><span id="newsCount"></span><button type="button" class="btn-quiet" onclick="pickNewsAll(true)">Iedereen</button><button type="button" class="btn-quiet" onclick="pickNewsAll(false)">Niemand</button></div>
    <div id="newsPeople" class="news-people"></div>
    <div class="news-actions"><button type="button" class="btn" id="newsTestBtn" onclick="sendNewsletter(true)">Testmail naar mij</button><button type="button" class="btn gold" id="newsSendBtn" onclick="sendNewsletter(false)">Versturen</button></div>
    <p id="newsStatus" class="admin-note"></p>
  </div><div class="news-preview"><h3>Zo ziet de mail eruit</h3><iframe id="newsPreview" title="Voorbeeld van de mail" sandbox=""></iframe></div></div><div id="newsHistory"></div><div id="reminderAdmin" class="reminder-admin"></div>`;
  renderNewsPeople();
  renderNewsHistory();
  loadAdminReminders();
}

// ---- Herinneringsmail (api/_lib/onderhoud.js): stand test/aan, wie hem nu zou krijgen, voorbeeld naar jezelf ----
let adminReminders = null;

async function loadAdminReminders() {
  const host = $('reminderAdmin');
  if (!host) return;
  try {
    adminReminders = await adminApi('reminder_status');
  } catch (error) {
    host.innerHTML = `<p class="admin-note">${adminEscape(error.message)}</p>`;
    return;
  }
  const r = adminReminders;
  const on = r.mode === 'aan';
  const kindLabel = k => (k === 'concept' ? 'recepten in concept' : 'nog geen recepten');
  const list = (r.candidates || [])
    .map(
      p =>
        `<tr><td>${adminEscape(p.name || p.email)}<br><small>${adminEscape(p.email)}</small></td><td>${adminEscape(kindLabel(p.kind))}${p.count ? ` (${adminEscape(p.count)})` : ''}</td><td>${adminEscape(p.lang)}</td></tr>`
    )
    .join('');
  host.innerHTML = `<h3>Herinneringsmail</h3>
    <div class="admin-note">Elke nacht: wie een recept 2 dagen in concept heeft (één keer per concept), en wie na een dag nog geen recept heeft (één keer). Nooit aan afgemelde of onbevestigde adressen, en nooit aan medewerkers (door een eigenaar aangemaakt, of lid van andermans keukenteam).
    <br><b>Stand: ${on ? 'aan, de mails gaan naar de gebruikers' : 'test, de mails gaan alleen naar contact@savour.page (hooguit 5 per nacht)'}</b></div>
    ${r.error ? `<p class="admin-note">${adminEscape(r.error)}</p>` : ''}
    <div class="news-actions"><label class="news-field"><span>Taal van het voorbeeld</span><select id="reminderLang" onchange="previewReminder()"><option value="nl">Nederlands</option><option value="en">Engels</option><option value="de">Duits</option><option value="es">Spaans</option><option value="fr">Frans</option></select></label>
    <label class="news-field"><span>Soort</span><select id="reminderKind" onchange="previewReminder()"><option value="concept">Recepten in concept</option><option value="eerste-recepten">Nog geen recepten</option></select></label></div>
    <div class="news-actions"><button type="button" class="btn" onclick="previewReminder(true)">Voorbeeld naar mij</button><button type="button" class="btn ${on ? '' : 'gold'}" onclick="chooseReminderMode('${on ? 'test' : 'aan'}')">${on ? 'Terug naar test' : 'Aanzetten voor iedereen'}</button></div>
    <p id="reminderStatus" class="admin-note"></p>
    <div class="news-grid"><div><h3>Zou nu een mail krijgen (${(r.candidates || []).length})</h3>${list ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Wie</th><th>Waarom</th><th>Taal</th></tr></thead><tbody>${list}</tbody></table></div>` : '<p class="admin-note">Niemand.</p>'}</div>
    <div class="news-preview"><h3>Zo ziet de mail eruit</h3><iframe id="reminderPreview" title="Voorbeeld van de herinneringsmail" sandbox=""></iframe></div></div>
    ${reminderSentHtml(r.sent || [])}`;
  previewReminder();
}

// Verstuurde herinneringsmails: aan wie, welke, wanneer. Een testmail ging naar contact@savour.page, niet naar de persoon.
function reminderSentHtml(sent) {
  if (!sent.length) return '<h3>Verstuurde herinneringsmails</h3><p class="admin-note">Nog niets verstuurd.</p>';
  const kind = k => (k === 'concept' ? 'Recepten in concept' : 'Nog geen recepten');
  return `<h3>Verstuurde herinneringsmails</h3><div class="admin-table-wrap" style="max-height:420px;overflow-y:auto"><table class="admin-table"><thead><tr><th>Aan</th><th>Mail</th><th>Verstuurd</th><th></th></tr></thead><tbody>${sent
    .map(
      s =>
        `<tr><td>${newsPersonLabel(s.user_id)}</td><td>${adminEscape(kind(s.kind))}${s.recipes ? ` <small>${adminEscape(s.recipes)} concepten</small>` : ''}</td><td>${adminFormatDate(s.sent_at)}</td><td>${s.test ? '<span class="admin-badge warn">test, naar contact@</span>' : '<span class="admin-badge pro">verstuurd</span>'}</td></tr>`
    )
    .join('')}</tbody></table></div>`;
}

async function previewReminder(send = false) {
  try {
    const out = await adminApi('reminder_preview', {
      kind: $('reminderKind')?.value,
      lang: $('reminderLang')?.value,
      send
    });
    if ($('reminderPreview')) $('reminderPreview').srcdoc = out.html;
    if (send && $('reminderStatus')) $('reminderStatus').textContent = 'Voorbeeld verstuurd. Kijk in je inbox.';
  } catch (error) {
    if ($('reminderStatus')) $('reminderStatus').textContent = error.message;
  }
}

async function chooseReminderMode(mode) {
  if (
    mode === 'aan' &&
    !(await askConfirm(
      `Herinneringsmail aanzetten voor iedereen?\n\nVanaf vannacht gaat de mail naar de gebruikers zelf, niet meer alleen naar contact@savour.page.`,
      { confirmLabel: 'Aanzetten' }
    ))
  )
    return;
  try {
    await adminApi('reminder_mode', { mode });
    await loadAdminReminders();
  } catch (error) {
    if ($('reminderStatus')) $('reminderStatus').textContent = error.message;
  }
}

function renderNewsPeople() {
  $('newsPeople').innerHTML = adminNews.people
    .map(p => {
      const note = !p.confirmed ? 'niet bevestigd' : p.unsubscribed ? 'afgemeld' : `${p.recipes} recepten`;
      return `<label class="${newsCanReceive(p) ? '' : 'is-off'}"><input type="checkbox" ${newsCanReceive(p) ? '' : 'disabled'} ${newsPicked.has(p.id) ? 'checked' : ''} onchange="pickNews('${adminEscape(p.id)}',this.checked)"><span><b>${adminEscape(p.name || p.email)}</b><small>${adminEscape(p.email)}</small></span><small>${adminFormatDate(p.created_at)} · ${adminEscape(note)}</small></label>`;
    })
    .join('');
  $('newsCount').textContent = `${newsPicked.size} gekozen`;
}

// Naam en adres bij een account-id, uit de lijst van de nieuwsbrief.
function newsPersonLabel(id) {
  const p = adminNews?.people?.find(x => x.id === id);
  return p
    ? `<b>${adminEscape(p.name || p.email)}</b><small>${adminEscape(p.email)}</small>`
    : '<span class="admin-muted">account bestaat niet meer</span>';
}

// Eerder verstuurd: per mail de ontvangers (bewaard sinds 2026-12-13; daarvoor alleen het aantal).
function renderNewsHistory() {
  const sent = adminNews.sent || [];
  $('newsHistory').innerHTML = sent.length
    ? `<h3>Eerder verstuurd</h3><div class="news-sent">${sent
        .map(
          s =>
            `<details class="news-sent-item"><summary><time>${adminFormatDate(s.date)}</time><b>${adminEscape(s.subject)}</b><span class="admin-count">${adminEscape(s.count)} ${s.count === 1 ? 'ontvanger' : 'ontvangers'}</span></summary>${
              Array.isArray(s.to)
                ? `<ul class="news-sent-to">${s.to.map(id => `<li>${newsPersonLabel(id)}</li>`).join('')}</ul>`
                : '<p class="admin-note">Van vóór 13 december 2026: toen bewaarde Savour alleen het aantal ontvangers.</p>'
            }</details>`
        )
        .join('')}</div>`
    : '';
}

function pickNews(id, on) {
  if (on) newsPicked.add(id);
  else newsPicked.delete(id);
  $('newsCount').textContent = `${newsPicked.size} gekozen`;
}

function pickNewsAll(on) {
  newsPicked = new Set(on ? adminNews.people.filter(newsCanReceive).map(p => p.id) : []);
  renderNewsPeople();
}

function fillNewsWelcome() {
  $('newsLang').value = NEWS_WELCOME.lang;
  $('newsSubject').value = NEWS_WELCOME.subject;
  $('newsHeading').value = NEWS_WELCOME.heading;
  $('newsText').value = NEWS_WELCOME.body;
  $('newsButtonLabel').value = NEWS_WELCOME.button_label;
  $('newsButtonUrl').value = NEWS_WELCOME.button_url;
  refreshNewsPreview();
}

function queueNewsPreview() {
  clearTimeout(newsPreviewTimer);
  newsPreviewTimer = setTimeout(refreshNewsPreview, 500);
}

async function refreshNewsPreview() {
  try {
    const { html } = await adminApi('newsletter_preview', { mail: newsMail(), name: 'Sanne' });
    if ($('newsPreview')) $('newsPreview').srcdoc = html;
  } catch (error) {
    if ($('newsStatus')) $('newsStatus').textContent = error.message;
  }
}

async function sendNewsletter(test) {
  const mail = newsMail();
  if (!mail.subject.trim() || !mail.body.trim())
    return ($('newsStatus').textContent = 'Vul een onderwerp en tekst in.');
  if (!test) {
    if (!newsPicked.size) return ($('newsStatus').textContent = 'Kies minstens één ontvanger.');
    const names = adminNews.people.filter(p => newsPicked.has(p.id)).map(p => p.email);
    const ok = await askConfirm(
      `Mail versturen naar ${names.length} ${names.length === 1 ? 'persoon' : 'mensen'}?\n\n“${mail.subject}”\n\n${names.join('\n')}\n\nDit kun je niet terugdraaien.`,
      { confirmLabel: 'Nu versturen' }
    );
    if (!ok) return;
  }
  ['newsTestBtn', 'newsSendBtn'].forEach(id => ($(id).disabled = true));
  $('newsStatus').textContent = 'Bezig met versturen…';
  try {
    const { sent } = await adminApi('newsletter_send', { mail, ids: [...newsPicked], test });
    $('newsStatus').textContent = test
      ? 'Testmail verstuurd. Kijk in je inbox.'
      : `Verstuurd naar ${sent} ${sent === 1 ? 'persoon' : 'mensen'}.`;
    if (!test) {
      newsPicked = new Set();
      adminNews = await adminApi('newsletter');
      renderNewsPeople();
      renderNewsHistory();
    }
  } catch (error) {
    $('newsStatus').textContent = error.message;
  }
  ['newsTestBtn', 'newsSendBtn'].forEach(id => ($(id).disabled = false));
}

// ---- Gedeelde prijzen nakijken (api/admin.js → shared_prices, supabase/2026-12-20-gedeelde-prijzen-controle.sql) ----
// Een prijs die een keuken anoniem deelt, telt pas mee in de Savour-indicatie als hij hier is goedgekeurd. Per keuken
// alleen een code, nooit wie. Ver van de richtprijs (meer dan 2× of minder dan de helft) staat in rood.
let adminSharedPrices = null; // null = nog niet geladen, false = tabel bestaat nog niet
let adminSharedFilter = 'open';

async function loadAdminSharedPrices() {
  const body = $('adminSharedBody');
  if (!body) return;
  try {
    const { rows } = await adminApi('shared_prices');
    adminSharedPrices = Array.isArray(rows) ? rows : false;
  } catch (e) {
    if (e.expired) return;
    adminSharedPrices = false;
  }
  renderAdminSharedPrices();
}

// Prijs per kilo, liter of stuk (de database rekent per gram en milliliter).
function adminSharedMoney(v, unit) {
  if (v == null) return '–';
  const n = Number(v) * (unit === 'g' || unit === 'ml' ? 1000 : 1);
  return `€ ${n.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
function adminSharedUnit(unit) {
  return { g: 'kg', ml: 'liter', stuk: 'stuk' }[unit] || unit;
}
// Hoe ver van de richtprijs: 1 = gelijk. null zonder richtprijs.
function adminSharedRatio(x) {
  return x.base > 0 ? Number(x.per_unit) / Number(x.base) : null;
}

function renderAdminSharedPrices() {
  const body = $('adminSharedBody');
  if (!body) return;
  const all = adminSharedPrices || [];
  const open = all.filter(x => x.status === 'nieuw' || x.status === 'veranderd');
  if ($('adminSharedCount')) $('adminSharedCount').textContent = adminSharedPrices ? `${open.length} na te kijken` : '';
  const tabs = $('adminSharedTabs');
  if (tabs)
    tabs.innerHTML = [
      ['open', 'Na te kijken', open.length],
      ['goed', 'Goedgekeurd', all.filter(x => x.status === 'goed').length],
      ['afgekeurd', 'Afgekeurd', all.filter(x => x.status === 'afgekeurd').length]
    ]
      .map(
        ([id, label, n]) =>
          `<button type="button" class="${id === adminSharedFilter ? 'on' : ''}" onclick="adminSharedFilter='${id}';renderAdminSharedPrices()">${label}${n ? ` <span class="admin-tab-count">${n}</span>` : ''}</button>`
      )
      .join('');
  const near = open.filter(x => {
    const r = adminSharedRatio(x);
    return r != null && r >= 0.67 && r <= 1.5;
  });
  window.adminSharedNear = near.map(x => x.ref);
  const bulk = $('adminSharedBulk');
  if (bulk)
    bulk.innerHTML =
      adminSharedFilter === 'open' && near.length
        ? `<p><b>${near.length}</b> ${near.length === 1 ? 'prijs ligt' : 'prijzen liggen'} dicht bij de richtprijs (tussen −33% en +50%).</p><button class="admin-refresh" onclick="adminCheckSharedPrices(window.adminSharedNear, 'goed')">Die allemaal goedkeuren</button>`
        : '';
  if (adminSharedPrices === false) {
    body.innerHTML =
      '<tr><td colspan="6">Nog niet beschikbaar: draai eerst supabase/2026-12-20-gedeelde-prijzen-controle.sql.</td></tr>';
    return;
  }
  if (!adminSharedPrices) {
    body.innerHTML = '<tr><td colspan="6">Laden…</td></tr>';
    return;
  }
  const shown = adminSharedFilter === 'open' ? open : all.filter(x => x.status === adminSharedFilter);
  if (!shown.length) {
    body.innerHTML = `<tr><td colspan="6">${adminSharedFilter === 'open' ? 'Niets na te kijken. Zodra een keuken zijn prijzen deelt, staan ze hier.' : 'Nog niets.'}</td></tr>`;
    return;
  }
  const label = { nieuw: 'Nieuw', veranderd: 'Veranderd', goed: 'Goedgekeurd', afgekeurd: 'Afgekeurd' };
  body.innerHTML = shown
    .slice(0, 300)
    .map(x => {
      const r = adminSharedRatio(x);
      const far = r != null && (r > 2 || r < 0.5);
      const diff = r == null ? 'geen richtprijs' : `${r >= 1 ? '+' : '−'}${Math.round(Math.abs(r - 1) * 100)}%`;
      const ref = escJs(x.ref);
      return `<tr><td><b translate="no">${adminEscape(capitalizeFirst(x.key))}</b><br><small>keuken ${adminEscape(x.kitchen)} · ${adminEscape(String(x.newest || ''))}${x.status === 'veranderd' ? ` · was ${adminSharedMoney(x.approved, x.unit)}` : ''}</small></td><td>${adminSharedMoney(x.per_unit, x.unit)} <small>per ${adminSharedUnit(x.unit)}</small></td><td>${adminSharedMoney(x.base, x.unit)}</td><td${far ? ' style="color:#c0392b;font-weight:700"' : ''}>${diff}</td><td>${label[x.status] || adminEscape(x.status)}</td><td><div class="admin-actions">${x.status !== 'goed' ? `<button class="admin-ghost is-primary" onclick="adminCheckSharedPrices(['${ref}'], 'goed')">Goed</button>` : ''}${x.status !== 'afgekeurd' ? `<button class="admin-ghost" onclick="adminCheckSharedPrices(['${ref}'], 'afgekeurd')">Afkeuren</button>` : ''}</div></td></tr>`;
    })
    .join('');
}

async function adminCheckSharedPrices(refs, status) {
  try {
    await adminApi('shared_price_check', { refs, status });
  } catch (e) {
    if (!e.expired) toast('Opslaan lukte niet: ' + e.message);
    return;
  }
  await loadAdminSharedPrices();
}

// ---- Ingrediëntenlijst: nieuwe namen uit recepten goedkeuren (api/admin.js → ingredient_candidates) ----
// De server geeft alleen receptregels met willekeurige accountnummers. Hier worden het namen, met dezelfde regels als
// in de app (ingredientKey, productFamily), en blijft over wat Savour nog niet kent. De taal per account schat
// Savour uit de namen die het wel kent; anders uit het land van het account.
const ADMIN_INGREDIENT_LANGS = { nl: 'Nederlands', en: 'Engels', de: 'Duits', es: 'Spaans', fr: 'Frans' };
let adminIngredients = null;
let adminIngredientLangIndex = null;
// Tabblad per taal (Nieuwe ingrediënten en Ingrediëntenlijst per taal).
let adminIngredientTab = 'nl';

// Welke talen een naam heeft in de vaste lijsten: Open Food Facts in vijf talen, NEVO in het Nederlands.
async function adminIngredientLangs() {
  if (adminIngredientLangIndex) return adminIngredientLangIndex;
  const [base, nevo] = await Promise.all(
    ['/js/data/ingredient-base.json', '/js/data/ingredient-nevo.json'].map(url =>
      fetch(url)
        .then(r => (r.ok ? r.json() : null))
        .catch(() => null)
    )
  );
  const map = new Map();
  const add = (n, lang) => {
    const k = productKey(n);
    if (!k) return;
    if (!map.has(k)) map.set(k, new Set());
    map.get(k).add(lang);
  };
  const order = ['nl', 'en', 'de', 'es', 'fr'];
  for (const item of base?.items || [])
    order.forEach((lang, i) =>
      String(item[i + 1] || '')
        .split('|')
        .forEach(n => add(n, lang))
    );
  for (const [, name, names] of nevo?.items || []) [name, ...String(names || '').split('|')].forEach(n => add(n, 'nl'));
  adminIngredientLangIndex = map;
  return map;
}

// Kent Savour deze naam al (basislijst, goedgekeurd, of een hoofdproduct als Kalf), of is het geen ingrediënt?
function adminIngredientKnown(key) {
  if (ingredientBase?.index?.has(key)) return true;
  const kind = productFamily(key)?.kind;
  return ['head', 'produce', 'fish', 'known', 'junk', 'generic'].includes(kind);
}

async function loadAdminIngredients() {
  const body = $('adminIngredientsBody');
  if (!body) return;
  body.innerHTML = '<tr><td colspan="5">Laden…</td></tr>';
  try {
    // Opnieuw laden, zodat net goedgekeurde namen meetellen.
    ingredientBase = null;
    ingredientBaseLoading = null;
    ingredientListLoading = null;
    adminReadKnownByLetter = null;
    const [data, , langIndex] = await Promise.all([
      adminApi('ingredient_candidates'),
      loadIngredientBase(),
      adminIngredientLangs()
    ]);
    const decided = new Set((data.decided || []).map(d => d.key));
    // Een naam die gelijk is aan een receptnaam is een basisrecept, geen ingrediënt (vingerafdrukken van de server).
    const titles = new Set(data.titles || []);
    const hash = async text => {
      const bytes = new TextEncoder().encode(
        String(text)
          .toLowerCase()
          .replace(/[\s-]+/g, '')
      );
      const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
      return [...digest]
        .map(b => b.toString(16).padStart(2, '0'))
        .join('')
        .slice(0, 16);
    };
    const accountKeys = (data.accounts || []).map(() => new Set());
    const unknown = new Map();
    for (const [line, accounts] of data.lines || []) {
      if (recipePartName(line)) continue;
      const key = ingredientKey(line);
      if (!key || key.length < 2 || /^[\d½¼¾]/.test(key)) continue;
      accounts.forEach(a => accountKeys[a]?.add(key));
      if (decided.has(key) || adminIngredientKnown(key)) continue;
      if (!unknown.has(key)) unknown.set(key, new Set());
      accounts.forEach(a => unknown.get(key).add(a));
    }
    for (const key of [...unknown.keys()]) if (titles.has(await hash(key))) unknown.delete(key);
    const accountLang = accountKeys.map((keys, a) => {
      const score = {};
      for (const k of keys) for (const l of langIndex.get(k) || []) score[l] = (score[l] || 0) + 1;
      const best = Object.entries(score).sort((x, y) => y[1] - x[1])[0];
      return best?.[0] || data.accounts[a] || 'nl';
    });
    // Namen uit recepten waar Savour geen richtprijs voor heeft (tools/richtprijzen.mjs): die kan de beheerder laten
    // opzoeken. null = de tabel cost_base_prices bestaat nog niet.
    let noPrice = null;
    if (data.base_prices) {
      const priced = new Set(data.base_prices);
      const users = new Map();
      for (const keys of accountKeys) for (const k of keys) users.set(k, (users.get(k) || 0) + 1);
      const rejected = new Set((data.decided || []).filter(d => d.status !== 'approved').map(d => d.key));
      noPrice = [];
      for (const [key, n] of users) {
        if (priced.has(key) || rejected.has(key) || /\bwater$/.test(key)) continue;
        if (productFamily(key)?.kind === 'junk' || titles.has(await hash(key))) continue;
        noPrice.push({ key, users: n });
      }
      noPrice.sort((a, b) => b.users - a.users || a.key.localeCompare(b.key, 'nl'));
    }
    adminIngredients = {
      noPrice,
      todo: [...unknown]
        .map(([key, set]) => {
          const langs = {};
          for (const a of set) langs[accountLang[a]] = (langs[accountLang[a]] || 0) + 1;
          // Een deel van de naam dat Savour kent ("pasta" in "gochujang pasta") is alleen een hint, geen hoofdproduct:
          // de beheerder vult dat zelf in. Allergenen alleen uit trefwoorden in de naam zelf.
          const base = ingredientBaseMatch(key);
          return {
            key,
            name: capitalizeFirst(key),
            lang: Object.entries(langs).sort((x, y) => y[1] - x[1])[0][0],
            users: set.size,
            head: '',
            like: base && base.name !== key ? capitalizeFirst(base.name) : '',
            allergens: withDerived(key, allergenHints(key)),
            read: adminReadIngredient(key)
          };
        })
        .sort((a, b) => b.users - a.users || a.key.localeCompare(b.key, 'nl')),
      done: (data.decided || []).sort((a, b) => String(b.reviewed_at).localeCompare(String(a.reviewed_at))),
      notIngredient: data.not_ingredient || []
    };
    renderAdminIngredients();
  } catch (e) {
    if (!e.expired)
      body.innerHTML = `<tr><td colspan="5">Ingrediënten konden niet worden geladen: ${adminEscape(e.message)}</td></tr>`;
  }
}

const adminAllergenNames = codes => codes.map(c => ALLERGEN_LABEL.get(c) || c).join(', ');

function renderAdminIngredients() {
  const body = $('adminIngredientsBody');
  if (!body || !adminIngredients) return;
  const q = productKey($('adminIngredientSearch')?.value || '');
  const lang = adminIngredientTab;
  const min = Number($('adminIngredientMin')?.value || 1);
  const { todo, done } = adminIngredients;
  const tabs = $('adminIngredientTabs');
  if (tabs)
    tabs.innerHTML = Object.entries(ADMIN_INGREDIENT_LANGS)
      .map(([l, label]) => {
        const n = todo.filter(x => x.lang === l).length;
        return `<button type="button" class="${l === lang ? 'on' : ''}" onclick="adminIngredientTab='${l}';renderAdminIngredients()">${label}${n ? ` <span class="admin-tab-count">${n}</span>` : ''}</button>`;
      })
      .join('');
  const shown = todo
    .map((x, i) => [x, i])
    .filter(([x]) => x.users >= min && x.lang === lang && (!q || x.key.includes(q)));
  // Wat Savour zelf aan een bekend ingrediënt kan koppelen, in één keer.
  const linkable = shown.filter(([x]) => x.read?.known && x.read.sure);
  const bulk = $('adminIngredientBulk');
  if (bulk)
    bulk.innerHTML = linkable.length
      ? `<p><b>${linkable.length}</b> ${linkable.length === 1 ? 'naam kan' : 'namen kunnen'} Savour zelf koppelen aan een bekend ingrediënt, zoals <i translate="no">${adminEscape(linkable[0][0].name)} → ${adminEscape(linkable[0][0].read.name)}</i>.</p><button class="admin-refresh" onclick="adminLinkAllIngredients()">Alles koppelen</button>`
      : '';
  if ($('adminIngredientCount')) $('adminIngredientCount').textContent = `${todo.length} nieuw`;
  const badge = $('adminIngredientBadge');
  if (badge) {
    badge.hidden = !todo.length;
    badge.textContent = todo.length;
  }
  adminSyncGroupBadges();
  renderAdminHomeActions();
  const rows = shown
    .slice(0, 300)
    .map(
      ([x, i]) =>
        `<tr><td><b translate="no">${adminEscape(x.name)}</b></td><td>${x.users}</td><td>${adminReadCell(x)}</td><td><div class="admin-actions">${x.read?.known ? `<button class="admin-ghost is-primary" onclick="adminLinkIngredient(${i})">Koppelen</button>` : ''}<button class="admin-ghost" onclick="adminApproveIngredient(${i})">Goedkeuren</button><button class="admin-ghost" onclick="adminRejectIngredient(${i})">Afwijzen</button></div></td></tr>`
    )
    .join('');
  const more =
    shown.length > 300
      ? `<tr><td colspan="4"><small>En nog ${shown.length - 300}. Zoek of filter om ze te zien.</small></td></tr>`
      : '';
  body.innerHTML =
    rows + more ||
    `<tr><td colspan="4">Geen nieuwe ingrediënten in het ${adminEscape(ADMIN_INGREDIENT_LANGS[lang] || lang)}. Alles wat in recepten staat, kent Savour al.</td></tr>`;
  const priceBody = $('adminNoPriceBody');
  if (priceBody) {
    const list = adminIngredients.noPrice;
    const found = (list || []).filter(x => !q || x.key.includes(q));
    if ($('adminNoPriceCount')) $('adminNoPriceCount').textContent = list ? `${list.length} zonder prijs` : '';
    const rows = found
      .slice(0, 100)
      .map(x => `<tr><td><b translate="no">${adminEscape(capitalizeFirst(x.key))}</b></td><td>${x.users}</td></tr>`)
      .join('');
    const rest = found.length - 100;
    if (!list)
      priceBody.innerHTML =
        '<tr><td colspan="2">De lijst met richtprijzen staat nog niet in de database (supabase/2026-12-20-richtprijzen.sql).</td></tr>';
    else if (!rows) priceBody.innerHTML = '<tr><td colspan="2">Alles heeft een richtprijs.</td></tr>';
    else
      priceBody.innerHTML =
        rows +
        (rest > 0
          ? `<tr><td colspan="2"><small>En nog ${rest}. Kopieer de lijst om alles te zien.</small></td></tr>`
          : '');
  }
  // Wat koks wegdrukten als "geen ingrediënt": met één klik voor iedereen, of negeren.
  const notBody = $('adminNotIngredientBody');
  if (notBody)
    notBody.innerHTML =
      (adminIngredients.notIngredient || [])
        .map(
          ([key, users], i) =>
            `<tr><td><b translate="no">${adminEscape(key)}</b></td><td>${users}</td><td><div class="admin-actions"><button class="admin-ghost" onclick="adminNotIngredient(${i}, 'junk')">Geen ingrediënt, voor iedereen</button><button class="admin-ghost" onclick="adminNotIngredient(${i}, 'rejected')">Negeren</button></div></td></tr>`
        )
        .join('') || '<tr><td colspan="3">Nog niets weggedrukt door koks.</td></tr>';
  const doneBody = $('adminIngredientsDoneBody');
  if (!doneBody) return;
  const doneShown = done.filter(x => x.lang === lang && (!q || x.key.includes(q)));
  const approved = done.filter(x => x.status === 'approved');
  if ($('adminIngredientDoneCount'))
    $('adminIngredientDoneCount').textContent = Object.keys(ADMIN_INGREDIENT_LANGS)
      .map(l => `${l.toUpperCase()} ${approved.filter(x => x.lang === l).length}`)
      .join(' · ');
  doneBody.innerHTML =
    doneShown
      .slice(0, 300)
      .map(
        x =>
          `<tr><td><b translate="no">${adminEscape(x.name)}</b>${x.name.toLowerCase() !== x.key ? `<small translate="no">${adminEscape(x.key)}</small>` : ''}</td><td>${adminEscape(ADMIN_INGREDIENT_LANGS[x.lang] || x.lang)}</td><td>${x.status === 'approved' ? '<span class="admin-badge gift">Goedgekeurd</span>' : x.status === 'junk' ? '<span class="admin-badge warn">Geen ingrediënt</span>' : '<span class="admin-badge">Afgewezen</span>'}</td><td>${x.head ? `<small>Hoort bij ${adminEscape(x.head)}</small>` : ''}${x.status === 'approved' ? `<small>${adminEscape(adminAllergenNames(x.allergens || []) || 'Geen allergenen')}</small>` : ''}</td><td><div class="admin-actions"><button class="admin-ghost" onclick="adminUndoIngredient(${Number(x.id)})">Terugdraaien</button></div></td></tr>`
      )
      .join('') || '<tr><td colspan="5">Nog niets besloten.</td></tr>';
}

// De namen zonder richtprijs als tekst, om te laten opzoeken (één per regel, met het aantal accounts).
async function adminCopyNoPrice() {
  const list = adminIngredients?.noPrice || [];
  if (!list.length) return;
  try {
    await navigator.clipboard.writeText(list.map(x => `${x.key} (${x.users})`).join('\n'));
    toast(`${list.length} namen gekopieerd`);
  } catch {
    toast('Kopiëren lukt niet in deze browser.');
  }
}

// Venster bij goedkeuren: naam, taal, hoofdproduct en allergenen. De allergenen zijn een voorstel uit de naam.
function adminIngredientDialog(x) {
  return new Promise(resolve => {
    document.getElementById('adminIngredientDialog')?.remove();
    const box = ([code, label]) =>
      `<label class="allergen-pick-item"><input type="checkbox" name="allergen" value="${code}" ${x.allergens.includes(code) ? 'checked' : ''}><span>${adminEscape(label)}</span></label>`;
    const langs = Object.entries(ADMIN_INGREDIENT_LANGS)
      .map(([k, v]) => `<option value="${k}"${k === x.lang ? ' selected' : ''}>${v}</option>`)
      .join('');
    const eu = ALLERGENS.filter(a => !a[2])
      .map(box)
      .join('');
    const extra = ALLERGENS.filter(a => a[2])
      .map(box)
      .join('');
    document.body.insertAdjacentHTML(
      'beforeend',
      `<div class="modal sv-dialog open" id="adminIngredientDialog" role="dialog" aria-modal="true" aria-labelledby="adminIngredientDialogTitle"><form class="sv-dialog-box product-editor-box" novalidate>${modalCloseHtml()}<h2 id="adminIngredientDialogTitle" class="sv-dialog-title">Ingrediënt goedkeuren</h2><p class="sv-dialog-text">De aangevinkte allergenen zijn een voorstel op basis van de naam. Controleer ze: wat je hier vastlegt, krijgt elke kok als voorstel bij deze naam.</p><div class="field"><label>Naam</label><input name="name" value="${adminEscape(x.name)}" maxlength="120"></div><div class="field"><label>Taal</label><select name="lang">${langs}</select></div><div class="field"><label>Hoort bij (hoofdproduct, mag leeg)</label><input name="head" value="${adminEscape(x.head)}" maxlength="120" placeholder="${adminEscape(x.like ? `Bijv. ${x.like}` : 'Bijv. Kalf of Amandel')}"></div><p class="allergen-pick-head">Allergenen</p><div class="allergen-pick">${eu}</div><p class="allergen-pick-head">Extra, niet wettelijk verplicht</p><div class="allergen-pick">${extra}</div><div class="sv-dialog-actions"><button type="button" class="btn" data-cancel>Annuleren</button><button type="submit" class="btn gold">Goedkeuren</button></div></form></div>`
    );
    const el = $('adminIngredientDialog');
    const form = el.querySelector('form');
    const close = value => {
      el.remove();
      resolve(value);
    };
    closableModal(el, () => close(null));
    form.querySelector('[data-cancel]').addEventListener('click', () => close(null));
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      const f = new FormData(form);
      close({
        name: String(f.get('name') || '').trim() || x.name,
        lang: String(f.get('lang') || x.lang),
        head: String(f.get('head') || '').trim(),
        allergens: f.getAll('allergen').map(String)
      });
    });
  });
}

async function adminDecideIngredients(items) {
  try {
    const { saved } = await adminApi('ingredient_decide', { items });
    const keys = new Set(items.map(x => x.key));
    adminIngredients.todo = adminIngredients.todo.filter(x => !keys.has(x.key));
    adminIngredients.done = [...(saved || []), ...adminIngredients.done.filter(x => !keys.has(x.key))];
    renderAdminIngredients();
    return true;
  } catch (e) {
    alertAdmin(e.message);
    return false;
  }
}

async function adminNotIngredient(i, status) {
  const [key, users] = adminIngredients?.notIngredient?.[i] || [];
  if (!key) return;
  try {
    const { saved } = await adminApi('ingredient_decide', {
      items: [{ key, name: capitalizeFirst(key), lang: 'nl', status, user_count: users }]
    });
    adminIngredients.notIngredient = adminIngredients.notIngredient.filter(x => x[0] !== key);
    adminIngredients.done = [...(saved || []), ...adminIngredients.done.filter(x => x.key !== key)];
    renderAdminIngredients();
    toast(status === 'junk' ? `${key}: voor iedereen geen ingrediënt` : `${key} genegeerd`);
  } catch (e) {
    alertAdmin(e.message);
  }
}

async function adminApproveIngredient(i) {
  const x = adminIngredients?.todo[i];
  if (!x) return;
  // Heeft Savour een opgeschoonde naam gelezen ("% pro sorbet" → Pro sorbet), dan staat die al in het venster.
  const start = x.read && !x.read.known ? { ...x, name: x.read.name, allergens: x.read.allergens } : x;
  const pick = await adminIngredientDialog(start);
  if (!pick) return;
  // Andere schrijfwijzen die Savour als dezelfde naam las, gaan mee: ze horen bij het nieuwe ingrediënt.
  const same = productKey(pick.name);
  const siblings = adminIngredients.todo.filter(
    y => y !== x && y.lang === pick.lang && y.read && !y.read.known && productKey(y.read.name) === same
  );
  const items = [
    { ...pick, key: x.key, status: 'approved', user_count: x.users },
    ...siblings.map(y => ({
      key: y.key,
      name: capitalizeFirst(y.key),
      lang: pick.lang,
      head: pick.name,
      allergens: pick.allergens,
      status: 'approved',
      user_count: y.users
    }))
  ];
  if (await adminDecideIngredients(items))
    toast(
      siblings.length
        ? `${pick.name} staat in de ingrediëntenlijst, met ${siblings.length} andere schrijfwijze${siblings.length === 1 ? '' : 'n'}`
        : `${pick.name} staat in de ingrediëntenlijst`
    );
}

// Wat Savour las, in de tabel: "→ Aardbei (bekend, met melk)" of "→ Pro sorbet (nieuwe naam)".
function adminReadCell(x) {
  const r = x.read;
  const allergens = adminEscape(adminAllergenNames((r || x).allergens) || 'Geen allergenen');
  if (!r)
    return `<small>${x.like ? `Lijkt op ${adminEscape(x.like)} · ` : ''}${adminEscape(adminAllergenNames(x.allergens) || 'Geen allergenen uit de naam')}</small>`;
  return `<span class="admin-read" translate="no">→ <b>${adminEscape(r.name)}</b></span><small>${r.known ? (r.sure ? 'Bekend ingrediënt' : 'Deel van de naam herkend, controleer de allergenen') : 'Nieuwe, opgeschoonde naam'} · ${allergens}</small>`;
}

// Koppelen aan het bekende ingrediënt: de naam wordt een schrijfwijze ervan, met dezelfde allergenen.
const adminLinkItem = x => ({
  key: x.key,
  name: capitalizeFirst(x.key),
  lang: x.lang,
  head: x.read.name,
  allergens: x.read.allergens,
  status: 'approved',
  user_count: x.users
});

async function adminLinkIngredient(i) {
  const x = adminIngredients?.todo[i];
  if (!x?.read?.known) return;
  // Alleen een deel van de naam herkend: eerst het venster, zodat de beheerder de allergenen ziet en aanvult.
  if (!x.read.sure) {
    const pick = await adminIngredientDialog({ ...x, head: x.read.name, allergens: x.read.allergens });
    if (!pick) return;
    if (await adminDecideIngredients([{ ...pick, key: x.key, status: 'approved', user_count: x.users }]))
      toast(`${pick.name} hoort nu bij ${pick.head || pick.name}`);
    return;
  }
  if (await adminDecideIngredients([adminLinkItem(x)])) toast(`${x.name} hoort nu bij ${x.read.name}`);
}

async function adminLinkAllIngredients() {
  const q = productKey($('adminIngredientSearch')?.value || '');
  const min = Number($('adminIngredientMin')?.value || 1);
  const list = (adminIngredients?.todo || []).filter(
    x => x.read?.known && x.read.sure && x.lang === adminIngredientTab && x.users >= min && (!q || x.key.includes(q))
  );
  if (!list.length) return;
  const sample = list
    .slice(0, 6)
    .map(x => `${x.name} → ${x.read.name}`)
    .join(', ');
  const ok = await askConfirm(
    `${list.length} namen koppelen aan een bekend ingrediënt?\n\nBijvoorbeeld: ${sample}${list.length > 6 ? ', …' : ''}. Elke naam krijgt de allergenen van het ingrediënt waar hij bij hoort. Terugdraaien kan per naam onder Ingrediëntenlijst per taal.`,
    { confirmLabel: 'Alles koppelen' }
  );
  if (!ok) return;
  for (let i = 0; i < list.length; i += 400)
    if (!(await adminDecideIngredients(list.slice(i, i + 400).map(adminLinkItem)))) return;
  toast(`${list.length} namen gekoppeld`);
}

async function adminRejectIngredient(i) {
  const x = adminIngredients?.todo[i];
  if (!x) return;
  if (
    await adminDecideIngredients([{ key: x.key, name: x.name, lang: x.lang, status: 'rejected', user_count: x.users }])
  )
    toast(`${x.name} afgewezen`);
}

async function adminUndoIngredient(id) {
  const x = adminIngredients?.done.find(d => Number(d.id) === id);
  if (!x || !(await askConfirm(`Keuze voor "${x.name}" terugdraaien? De naam komt weer bij de nieuwe ingrediënten.`)))
    return;
  try {
    await adminApi('ingredient_undo', { id });
    await loadAdminIngredients();
  } catch (e) {
    alertAdmin(e.message);
  }
}

// ---- Savour leest mee (2026-11-08): bij elke nieuwe naam een voorstel voor het ingrediënt dat erachter zit ----
// "aardappel puree gekookt in zout water" → Aardappel, "aardbeien coulis en siroop" → Aardbei, "% pro sorbet" →
// Pro sorbet, "lg framboos couli" → Framboos, "choco" → Chocolade. Stappen: schoonmaken (%, getallen, koppeltekens,
// losse letters), vaste schrijfwijzen, knippen bij "en" en bij "van/in/met…", bereidingswoorden weghalen, dan het
// langste bekende stuk zoeken, en anders een bekende naam met één of twee letters verschil (tikfout).
// Kent Savour het hoofdingrediënt, dan is koppelen één klik; anders is het een opgeschoonde nieuwe naam.
const ADMIN_READ_SAME = {
  choco: 'chocolade',
  chocola: 'chocolade',
  colorose: 'colorozo',
  colorozo: 'colorozozout',
  'colorozo zout': 'colorozozout',
  prosorbet: 'pro sorbet',
  'pro sorbet stabilisator': 'pro sorbet'
};
// Woorden die zeggen hoe iets bereid of in welke vorm het is, niet wát het is.
const ADMIN_READ_FORM = new Set(
  (
    'puree purée pureé creme crème cremeux crémeux coulis couli siroop sirop syrup koeken koekjes koek compote ' +
    'gekookt gekookte gebakken gebakken geroosterd geroosterde gepureerd gepureerde doorgevreven gezeefd gezeefde ' +
    'gesmolten gehakt gehakte gesneden fijngesneden fijngehakt geraspt geraspte gepeld gepelde gedroogd gedroogde ' +
    'vers verse rauw rauwe koud koude warm warme biologisch biologische bio extra fijn fijne grof grove ' +
    'stukjes blokjes plakjes reepjes partjes schijfjes snippers basis mix massa gel espuma schuim ' +
    'cooked roasted chopped sliced diced fresh dried melted puree cream sauce'
  ).split(' ')
);
const ADMIN_READ_CUT = /\s(?:en|and|und|y|et|of|or|oder|o|ou)\s.*$/;
const ADMIN_READ_TAIL =
  /\s(?:van|in|met|voor|uit|op|zonder|with|for|from|in|mit|für|aus|ohne|con|para|sin|avec|pour|sans)\s.*$/;

let adminReadKnownByLetter = null;
function adminReadKnown() {
  if (adminReadKnownByLetter) return adminReadKnownByLetter;
  const byLetter = new Map();
  for (const k of ingredientBase?.index?.keys() || []) {
    if (k.length < 4 || k.includes(' ')) continue;
    const l = k[0];
    if (!byLetter.has(l)) byLetter.set(l, []);
    byLetter.get(l).push(k);
  }
  adminReadKnownByLetter = byLetter;
  return byLetter;
}

// Bekende naam met hooguit 1 (korte woorden) of 2 (lange woorden) letters verschil; alleen als er één beste is.
function adminReadTypo(word) {
  if (word.length < 5) return '';
  const max = word.length >= 8 ? 2 : 1;
  let best = '';
  let bestD = max + 1;
  let tie = false;
  for (const k of adminReadKnown().get(word[0]) || []) {
    const d = editDistance(word, k, max);
    if (d < bestD) {
      best = k;
      bestD = d;
      tie = false;
    } else if (d === bestD) tie = true;
  }
  return bestD <= max && !tie ? best : '';
}

function adminReadIngredient(key) {
  let s = String(key || '')
    .toLowerCase()
    .replace(/[%*()[\]"“”'’.,;:!?]/g, ' ')
    .replace(/[-_/]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  // Eerst knippen bij "en" en bij "van/in/met…", dan pas getallen en losse eenheden of tikletters ("lg", "kg").
  s = s.replace(ADMIN_READ_CUT, '').replace(ADMIN_READ_TAIL, '');
  s = s
    .split(' ')
    .filter(w => w && !/^\d/.test(w) && !(w.length <= 2 && /^(?:[a-z]{1,2})$/.test(w) && !['ei', 'ui'].includes(w)))
    .join(' ');
  const same = w => ADMIN_READ_SAME[w] || w;
  s = same(s);
  let words = s
    .split(' ')
    .map(same)
    .filter(w => w && !ADMIN_READ_FORM.has(w));
  if (!words.length) return null;
  s = same(words.join(' '));
  // Tikfouten per woord, alleen voor woorden die Savour zelf niet kent.
  words = s.split(' ').map(w => (ingredientBase?.index?.has(w) ? w : adminReadTypo(w) || w));
  s = same(words.join(' '));
  const base = ingredientBaseMatch(s);
  if (base) {
    const name = productKey(base.name);
    if (name === key) return null;
    // Allergenen van het hoofdingrediënt plus wat de hele naam zelf zegt: "vanille ijs" → Vanille, maar met de
    // melk van het ijs; zo gaat er bij koppelen nooit een allergeen verloren.
    const own = withDerived(key, allergenHints(key));
    return {
      name: capitalizeFirst(name),
      known: true,
      // Zeker: de hele opgeschoonde naam is bekend ("framboos"). Niet zeker: alleen een deel ("vanille" in "vanille
      // ijs"); dan kijkt de beheerder zelf, en gaat de naam niet mee met Alles koppelen.
      sure: !!ingredientBase?.index?.has(productKey(s)),
      allergens: [...new Set([...withDerived(name, base.allergens || []), ...own])]
    };
  }
  if (s === key || !s) return null;
  return { name: capitalizeFirst(s), known: false, allergens: withDerived(s, allergenHints(s)) };
}

// ---- Bezoekers per land (2026-11-08): welke taal Savour hierna zou kunnen krijgen ----
// Het land komt uit de tijdzone van de browser (js/country.js). Per land de taal die er het meest gesproken wordt;
// in landen met meer talen (België, Zwitserland, Canada) staat de eerste taal die Savour al heeft.
const SAVOUR_LANGS = ['nl', 'en', 'de', 'es', 'fr'];
const ADMIN_COUNTRY_LANG = {
  NL: 'nl',
  BE: 'nl',
  SR: 'nl',
  CW: 'nl',
  AW: 'nl',
  US: 'en',
  GB: 'en',
  IE: 'en',
  AU: 'en',
  NZ: 'en',
  CA: 'en',
  ZA: 'en',
  IN: 'en',
  PK: 'en',
  NG: 'en',
  KE: 'en',
  GH: 'en',
  PH: 'en',
  SG: 'en',
  MT: 'en',
  JM: 'en',
  DE: 'de',
  AT: 'de',
  CH: 'de',
  LI: 'de',
  ES: 'es',
  MX: 'es',
  AR: 'es',
  CO: 'es',
  CL: 'es',
  PE: 'es',
  VE: 'es',
  EC: 'es',
  UY: 'es',
  PY: 'es',
  BO: 'es',
  CR: 'es',
  PA: 'es',
  DO: 'es',
  GT: 'es',
  HN: 'es',
  SV: 'es',
  NI: 'es',
  CU: 'es',
  PR: 'es',
  FR: 'fr',
  LU: 'fr',
  MC: 'fr',
  SN: 'fr',
  CI: 'fr',
  CM: 'fr',
  MA: 'fr',
  TN: 'fr',
  DZ: 'fr',
  PT: 'pt',
  BR: 'pt',
  AO: 'pt',
  MZ: 'pt',
  IT: 'it',
  SM: 'it',
  PL: 'pl',
  CZ: 'cs',
  SK: 'sk',
  HU: 'hu',
  RO: 'ro',
  MD: 'ro',
  BG: 'bg',
  GR: 'el',
  CY: 'el',
  HR: 'hr',
  RS: 'sr',
  SI: 'sl',
  BA: 'bs',
  ME: 'sr',
  MK: 'mk',
  AL: 'sq',
  SE: 'sv',
  NO: 'nb',
  DK: 'da',
  FI: 'fi',
  IS: 'is',
  EE: 'et',
  LV: 'lv',
  LT: 'lt',
  RU: 'ru',
  UA: 'uk',
  BY: 'ru',
  KZ: 'ru',
  TR: 'tr',
  IL: 'he',
  SA: 'ar',
  AE: 'ar',
  EG: 'ar',
  QA: 'ar',
  KW: 'ar',
  JO: 'ar',
  LB: 'ar',
  IQ: 'ar',
  OM: 'ar',
  BH: 'ar',
  IR: 'fa',
  CN: 'zh',
  HK: 'zh',
  TW: 'zh',
  MO: 'zh',
  JP: 'ja',
  KR: 'ko',
  TH: 'th',
  VN: 'vi',
  ID: 'id',
  MY: 'ms',
  BD: 'bn',
  LK: 'si',
  NP: 'ne'
};
const adminLanguageNames = (() => {
  try {
    return new Intl.DisplayNames(['nl'], { type: 'language' });
  } catch (_) {
    return null;
  }
})();
const adminLangName = code => (code ? adminLanguageNames?.of(code) || code : 'Onbekend');

function adminRenderCountries(countries) {
  const body = $('adminCountriesBody');
  if (!body) return;
  const max = Math.max(1, ...countries.map(x => x.all));
  body.innerHTML =
    countries
      .map(x => {
        const lang = ADMIN_COUNTRY_LANG[x.country] || '';
        const has = SAVOUR_LANGS.includes(lang);
        const name = x.country ? adminCountryNames?.of(x.country) || x.country : 'Onbekend';
        return `<tr><td>${adminFlag(x.country)} ${adminEscape(name)}</td><td class="admin-source-bar"><i style="width:${Math.round((x.all / max) * 100)}%"></i></td><td>${adminEscape(lang ? adminLangName(lang) : '—')}${lang ? (has ? ' <span class="admin-badge gift">in Savour</span>' : ' <span class="admin-badge warn">nog niet</span>') : ''}</td><td>${adminEscape(x.week)}</td><td>${adminEscape(x.month)}</td><td><b>${adminEscape(x.all)}</b></td></tr>`;
      })
      .join('') || '<tr><td colspan="6">Nog geen bezoekers met een land.</td></tr>';
  // Talen die Savour nog niet heeft, opgeteld over de landen: de kandidaten voor een nieuwe taal.
  const missing = new Map();
  for (const x of countries) {
    const lang = ADMIN_COUNTRY_LANG[x.country];
    if (!lang || SAVOUR_LANGS.includes(lang)) continue;
    const row = missing.get(lang) || { lang, all: 0, month: 0, countries: [] };
    row.all += x.all;
    row.month += x.month;
    row.countries.push(x.country);
    missing.set(lang, row);
  }
  const top = [...missing.values()].sort((a, b) => b.all - a.all);
  const sum = $('adminLangCandidates');
  if (sum)
    sum.innerHTML = top.length
      ? `<b>Talen die Savour nog niet heeft:</b> ${top
          .slice(0, 6)
          .map(
            x =>
              `${adminEscape(adminLangName(x.lang))} <span class="admin-muted">${adminEscape(x.all)} bezoekers, ${adminEscape(x.month)} deze maand (${adminEscape(x.countries.join(', '))})</span>`
          )
          .join(' · ')}`
      : 'Alle bezoekers komen uit landen met een taal die Savour al heeft.';
}

// ---- Pagina's: weergaven per pagina van de hele site, blogartikelen apart (api/admin.js → pageViews). ----
// Titels komen uit site/paginas.json (tools/build-seo.mjs). Eigen apparaten, testbrowsers en robots tellen niet mee.
let adminPages = null;
let adminPagesDays = 30;
let adminPagesBlogByLang = false;
let adminPageTitles = null;
const ADMIN_PAGE_LANGS = ['nl', 'en', 'de', 'es', 'fr'];

async function loadAdminPages() {
  const host = $('adminPagesBody');
  if (!host) return;
  try {
    const [data, titles] = await Promise.all([
      adminApi('pages', { days: adminPagesDays, own_visitor: adminOwnVisitorId() }),
      adminPageTitles ||
        fetch('/site/paginas.json')
          .then(r => (r.ok ? r.json() : {}))
          .catch(() => ({}))
    ]);
    adminPages = data;
    adminPageTitles = titles;
    renderAdminPages();
  } catch (error) {
    if (!error.expired) host.innerHTML = `<p class="admin-note">${adminEscape(error.message)}</p>`;
  }
}

function setPagesView(key, value) {
  if (key === 'days') {
    adminPagesDays = Number(value) || 0;
    return loadAdminPages();
  }
  if (key === 'blog') adminPagesBlogByLang = value === 'lang';
  renderAdminPages();
}

// Soort pagina, uit het adres: blogartikel, blogoverzicht, startpagina, app en gedeelde links, of overige.
function adminPageKind(path) {
  const p = path.replace(/^\/(en|de|es|fr)(?=\/|$)/, '') || '/';
  if (/^\/blog\/(pagina|page|seite)-\d+$/.test(p) || p === '/blog') return 'bloglist';
  if (/^\/blog\/[^/]+$/.test(p)) return 'blog';
  if (p === '/' || /^\/(eng|english|deu|esp|fra|nld)$/.test(path)) return 'home';
  if (/^\/(r|join)\//.test(path) || path === '/demo') return 'app';
  return 'page';
}

function adminPageLang(path) {
  return adminPageTitles?.[path]?.l || (path.match(/^\/(en|de|es|fr)(?=\/|$)/) || [])[1] || 'nl';
}

// Verschil met de periode ervoor, als korte tekst.
function adminPagesTrend(now, prev) {
  if (prev == null || (!now && !prev)) return '';
  if (!prev) return '<span class="admin-up">nieuw</span>';
  const pct = Math.round(((now - prev) / prev) * 100);
  if (!pct) return '<span class="admin-muted">gelijk</span>';
  return pct > 0 ? `<span class="admin-up">▲ ${pct}%</span>` : `<span class="admin-down">▼ ${Math.abs(pct)}%</span>`;
}

function adminPagesTable(
  rows,
  { kicker, title, note = '', empty = 'Nog geen weergaven in deze periode.', limit = 60 }
) {
  const body = rows.length
    ? rows
        .slice(0, limit)
        .map(
          r =>
            `<tr><td><b>${adminEscape(r.title)}</b><small><a href="${adminEscape(r.href || r.path)}" target="_blank" rel="noopener">${adminEscape(r.path)}</a>${r.langs ? ` · ${adminEscape(r.langs)}` : ''}</small></td><td>${count0(r.views)}</td><td>${count0(r.visitors)}</td><td>${r.trend || ''}</td><td>${r.last ? adminFormatDate(r.last) : '—'}</td></tr>`
        )
        .join('')
    : `<tr><td colspan="5" class="admin-muted">${adminEscape(empty)}</td></tr>`;
  return `<section class="admin-panel"><div class="admin-panel-head"><div><div class="admin-kicker">${adminEscape(kicker)}</div><h2>${adminEscape(title)}</h2></div></div>${note}<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Pagina</th><th>Weergaven</th><th>Bezoekers</th><th>Vs. ervoor</th><th>Laatste</th></tr></thead><tbody>${body}</tbody></table></div>${rows.length > limit ? `<p class="admin-footnote">De ${limit} meest bekeken van ${rows.length} pagina's.</p>` : ''}</section>`;
}

function renderAdminPages() {
  const host = $('adminPagesBody');
  const d = adminPages;
  if (!host || !d) return;
  const titles = adminPageTitles || {};
  const span = d.span;
  const byPath = new Map(d.pages.map(p => [p.path, p]));
  // Alle blogartikelen uit de titellijst, ook zonder weergaven, zodat je ziet welke nog niet gelezen worden.
  for (const path of Object.keys(titles))
    if (adminPageKind(path) === 'blog' && !byPath.has(path))
      byPath.set(path, { path, views: 0, visitors: 0, prev: span ? 0 : null, total: 0, last: null });
  const rowOf = p => ({ ...p, title: titles[p.path]?.t || p.path, trend: adminPagesTrend(p.views, p.prev) });
  const groups = { blog: [], bloglist: [], home: [], app: [], page: [] };
  for (const p of byPath.values()) {
    if (!p.views && adminPageKind(p.path) !== 'blog') continue;
    groups[adminPageKind(p.path)].push(rowOf(p));
  }
  const byViews = (a, z) => z.views - a.views || z.total - a.total || a.title.localeCompare(z.title);
  Object.values(groups).forEach(list => list.sort(byViews));

  // Blog per artikel: de taalversies samen (sleutel g uit paginas.json), met per taal de weergaven.
  const articles = new Map();
  for (const r of groups.blog) {
    const key = titles[r.path]?.g || r.path;
    const a = articles.get(key) || {
      path: key,
      href: key,
      title: '',
      views: 0,
      visitors: 0,
      prev: span ? 0 : null,
      total: 0,
      last: null,
      per: {}
    };
    a.views += r.views;
    a.visitors += r.visitors;
    a.total += r.total;
    if (span) a.prev += r.prev || 0;
    if (r.last && (!a.last || r.last > a.last)) a.last = r.last;
    const lang = adminPageLang(r.path);
    a.per[lang] = (a.per[lang] || 0) + r.views;
    if (lang === 'nl' || !a.title) a.title = r.title;
    articles.set(key, a);
  }
  const articleRows = [...articles.values()]
    .map(a => ({
      ...a,
      trend: adminPagesTrend(a.views, a.prev),
      langs: ADMIN_PAGE_LANGS.filter(l => a.per[l] != null)
        .map(l => `${l.toUpperCase()} ${count0(a.per[l])}`)
        .join(' · ')
    }))
    .sort(byViews);
  const blogRows = adminPagesBlogByLang
    ? groups.blog.map(r => ({ ...r, langs: adminPageLang(r.path).toUpperCase() }))
    : articleRows;
  const blogViews = groups.blog.reduce((s, r) => s + r.views, 0);
  const unread = articleRows.filter(a => !a.views).length;

  const btn = (key, value, label, on) =>
    `<button type="button" class="${on ? 'is-on' : ''}" onclick="setPagesView('${key}','${value}')">${label}</button>`;
  const periodLabel = span ? `de laatste ${span} dagen` : 'sinds de eerste meting';
  host.innerHTML = `
    <div class="search-controls">
      <div class="fin-periods" role="group" aria-label="Periode">${btn('days', 7, '7 dagen', span === 7)}${btn('days', 30, '30 dagen', span === 30)}${btn('days', 90, '90 dagen', span === 90)}${btn('days', 0, 'Alles', !span)}</div>
    </div>
    <p class="admin-note">Weergaven = elke keer dat een pagina is geopend; bezoekers = verschillende apparaten. ${adminEscape(periodLabel[0].toUpperCase() + periodLabel.slice(1))}${span ? `, vergeleken met de ${span} dagen ervoor` : ''}.</p>
    <div class="admin-stats-grid fin-hero">
      ${finTile('Weergaven', count0(d.views), periodLabel)}
      ${finTile('Bezoekers', count0(d.visitors), 'verschillende apparaten')}
      ${finTile('Blog', count0(blogViews), d.views ? `${Math.round((blogViews / d.views) * 100)}% van alle weergaven` : '')}
      ${finTile('Blogartikelen', count0(articleRows.length), unread ? `${unread} nog niet gelezen in deze periode` : 'allemaal gelezen in deze periode')}
    </div>
    ${adminPagesTable(blogRows, {
      kicker: 'BLOG',
      title: adminPagesBlogByLang ? 'Blogartikelen per taal' : 'Blogartikelen (alle talen samen)',
      note: `<div class="fin-periods" role="group" aria-label="Weergave">${btn('blog', 'article', 'Per artikel', !adminPagesBlogByLang)}${btn('blog', 'lang', 'Per taal', adminPagesBlogByLang)}</div>`,
      limit: 200
    })}
    ${adminPagesTable(groups.home, { kicker: 'STARTPAGINA', title: "Startpagina's per taal" })}
    ${adminPagesTable(groups.page, {
      kicker: 'WEBSITE',
      title: "Overige pagina's",
      note: '<p class="admin-footnote">Functies, voor wie, prijzen, handleiding, over Savour en de andere losse pagina\'s.</p>'
    })}
    ${adminPagesTable(groups.bloglist, { kicker: 'BLOG', title: 'Blogoverzicht' })}
    ${adminPagesTable(groups.app, { kicker: 'APP', title: 'Demo, gedeelde recepten en uitnodigingen' })}
    <p class="admin-footnote">Niet meegeteld: jouw apparaten (${count0(d.own_devices)}; elk apparaat waarmee je /admin opent), testbrowsers (ook die van Claude) en robots. Op een nieuw apparaat: open daar één keer /admin, of savour.page/?intern.${d.since ? ` Gemeten sinds ${adminFormatDate(d.since)}.` : ''}</p>`;
}
