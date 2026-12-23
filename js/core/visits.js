// Bezoek anoniem tellen, links met herkomst en de verbinding met api/admin.js. Dit gebruikt de hele app; het beheer
// zelf (js/features/admin.js) laadt alleen op /admin, zodat bezoekers en koks het niet hoeven op te halen (2026-12-23).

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

// Een link met een kenmerk van waar hij gedeeld is (bijv. ?bron=whatsapp), voor de deelknoppen in Savour zelf.
function linkWithSource(url, source) {
  return `${url}${String(url).includes('?') ? '&' : '?'}bron=${encodeURIComponent(source)}`;
}

// Herkomst uit de link (bijv. savour.page/?bron=reddit, utm_source, een collega-uitnodiging of een advertentieklik).
// Alleen deze vaste namen en nooit een id of iets persoonlijks; de server leest er de bron uit (api/admin.js).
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
