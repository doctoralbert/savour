// De schermen van de startpagina (en een paar blogs) opnieuw vastleggen: vijf talen, licht en donker.
//
//   node tools/startpagina-vastleggen.mjs
//
// Schrijft assets/app/[licht/]<scherm>-<taal>.jpg: bibliotheek (computer), recept, importeren en brigade (telefoon).
// Toont ook waar het zoekveld en de lijst van de bibliotheek staan. Staan die ergens anders dan eerst, pas dan
// .hd-find, .hd-filter en de muis (hd-cursor) in css/site.css aan: daar loopt de zoekanimatie over het beeld.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const slaap = ms => new Promise(r => setTimeout(r, ms));
async function probeer(fn, wat) {
  for (let i = 0; i < 125; i++) {
    const r = await fn().catch(() => null);
    if (r) return r;
    await slaap(200);
  }
  throw new Error(`${wat} duurde te lang.`);
}
const browser = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome'
].find(f => f && fs.existsSync(f));
if (!browser) throw new Error('Chrome of Edge niet gevonden. Zet het pad in de omgevingsvariabele CHROME.');

const TELEFOON = { width: 390, height: 844, mobile: true };
const SCHERMEN = [
  { naam: 'bibliotheek', maat: { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }, open: '' },
  {
    naam: 'recept',
    maat: { ...TELEFOON, deviceScaleFactor: 520 / 390 },
    open: "openRecipe('demo-beurre');"
  },
  { naam: 'importeren', maat: { ...TELEFOON, deviceScaleFactor: 2 }, open: "go('import');" },
  {
    naam: 'brigade',
    maat: { ...TELEFOON, deviceScaleFactor: 2 },
    open: "await openShared('demo-shared'); showTeamTab('brigade');"
  }
];
const POORT = 3800 + Math.floor(Math.random() * 90);
const profiel = fs.mkdtempSync(path.join(os.tmpdir(), 'savour-startpagina-'));
const server = spawn(process.execPath, ['local-server.mjs'], {
  cwd: ROOT,
  env: { ...process.env, PORT: String(POORT) },
  stdio: 'ignore'
});
const chrome = spawn(
  browser,
  [
    '--headless=new',
    '--remote-debugging-port=0',
    `--user-data-dir=${profiel}`,
    '--hide-scrollbars',
    '--no-first-run',
    'about:blank'
  ],
  { stdio: 'ignore' }
);
try {
  const basis = `http://127.0.0.1:${POORT}`;
  await probeer(async () => (await fetch(`${basis}/robots.txt`)).ok, 'De lokale server starten');
  const poort = await probeer(
    async () => fs.readFileSync(path.join(profiel, 'DevToolsActivePort'), 'utf8').split('\n')[0],
    'Chrome starten'
  );
  const tabs = await (await fetch(`http://127.0.0.1:${poort}/json`)).json();
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((ok, fout) => ((ws.onopen = ok), (ws.onerror = fout)));
  const wacht = new Map();
  let nr = 0;
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    wacht.get(m.id)?.(m);
    wacht.delete(m.id);
  };
  const stuur = (method, params = {}) =>
    new Promise((ok, fout) => {
      const id = ++nr;
      wacht.set(id, m => (m.error ? fout(new Error(`${method}: ${m.error.message}`)) : ok(m.result)));
      ws.send(JSON.stringify({ id, method, params }));
    });
  const inPagina = async code => {
    const r = await stuur('Runtime.evaluate', {
      expression: `(async () => { ${code} })()`,
      awaitPromise: true,
      returnByValue: true
    });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  await stuur('Page.enable');
  await stuur('Network.enable');
  // Nooit iets meetellen of wegschrijven tijdens het vastleggen.
  await stuur('Network.setBlockedURLs', { urls: ['*/rest/v1/site_visits*', '*/auth/v1/*', '*/api/*'] });
  for (const taal of ['nl', 'en', 'de', 'es', 'fr']) {
    const { identifier } = await stuur('Page.addScriptToEvaluateOnNewDocument', {
      source: `try { localStorage.setItem('savour_intern', '1'); localStorage.setItem('savour_lang', '${taal}'); } catch (_) {}`
    });
    for (const { naam, maat, open } of SCHERMEN) {
      await stuur('Emulation.setDeviceMetricsOverride', maat);
      await stuur('Emulation.setTouchEmulationEnabled', { enabled: maat.mobile });
      const merk = `s=${taal}-${naam}`;
      await stuur('Page.navigate', { url: `${basis}/?demo=1&intern&${merk}` });
      await probeer(
        () =>
          inPagina(
            `return performance.getEntriesByType('navigation')[0].name.endsWith('${merk}') && typeof demoMode !== 'undefined' && demoMode && !!document.querySelector('#recipeGrid > *') && document.readyState === 'complete'`
          ),
        'De demo openen'
      );
      const plek = await inPagina(`
        const st = document.createElement('style');
        st.textContent = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important} .sv-scroll-top,.toast,#toast,#tourLayer{display:none!important} html{scrollbar-gutter:auto!important}';
        document.head.append(st);
        document.getElementById('demoBadge')?.remove();
        await document.fonts.ready;
        ${open}
        await new Promise(r => setTimeout(r, 900));
        if (typeof tourState !== 'undefined' && tourState) endTour();
        document.activeElement?.blur?.();
        scrollTo({ top: 0, behavior: 'instant' });
        const vak = id => { const r = document.querySelector(id).getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round).join(' '); };
        return ${naam === 'bibliotheek'} ? { zoek: vak('#mobileRecipeSearch'), lijst: vak('#recipeGrid') } : '';
      `);
      if (plek) console.log(taal, JSON.stringify(plek));
      for (const licht of [false, true]) {
        await inPagina(
          `document.body.classList.toggle('savour-light', ${licht}); await new Promise(r => setTimeout(r, 300)); await Promise.race([new Promise(r => setTimeout(r, 1500)), Promise.all([...document.images].map(i => i.decode().catch(() => {})))]);`
        );
        const { data } = await stuur('Page.captureScreenshot', { format: 'jpeg', quality: 86 });
        fs.writeFileSync(
          path.join(ROOT, 'assets', 'app', licht ? 'licht' : '', `${naam}-${taal}.jpg`),
          Buffer.from(data, 'base64')
        );
      }
    }
    await stuur('Page.removeScriptToEvaluateOnNewDocument', { identifier });
  }
  ws.close();
} finally {
  server.kill();
  chrome.kill();
  await slaap(600);
  try {
    fs.rmSync(profiel, { recursive: true, force: true });
  } catch (_) {}
}
