// Alle schermen van de rondleiding (/rondleiding) opnieuw vastleggen, met de plek van elke klikplek.
//
//   npm run rondleiding              alles
//   npm run rondleiding importeren   alleen dit hoofdstuk
//   npm run rondleiding en           alleen deze taal (mag samen: npm run rondleiding en importeren)
//
// Start zelf de lokale server en een onzichtbare Chrome (of Edge), opent de demo op computer- en telefoonformaat
// en schrijft rondleiding/schermen/<taal>/ (alle vijf de talen). Stappen: rondleiding/stappen.json. Schermen: tools/rondleiding/schermen.mjs.
// Staat een klikplek niet (zichtbaar) op het scherm, dan stopt het script met een melding en blijft alles zoals het was.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { zipSync, strToU8 } from 'fflate';
import { schermenVoor } from './rondleiding/schermen.mjs';
import { TALEN } from './rondleiding/paginas.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const map = taal => path.join(ROOT, 'rondleiding', 'schermen', taal);
const MAX_MB = 5; // per taal: een bezoeker laadt alleen zijn eigen taal
const APPARATEN = {
  computer: { width: 1280, height: 800, deviceScaleFactor: 1.5, mobile: false },
  telefoon: { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }
};
// Een vel A4 (794 px breed) op een donkere ondergrond, passend bij het scherm.
const papier = breed => {
  const zoom = breed < 700 ? (breed - 20) / 794 : 1;
  const links = Math.round((breed / zoom - 794) / 2);
  // Liggend A4 (allergenenoverzicht van een menu, menusPrintAllergens).
  const liggendZoom = Math.min(1, (breed - 20) / 1123);
  const liggendLinks = Math.round((breed / liggendZoom - 1123) / 2);
  return `@media print {
    html, html body, html body[class] { background: #15191a !important; }
    body > *:not(.print-bundle):not(.mep-print):not(.al-print) { display: none !important; }
    .print-bundle, .mep-print { position: fixed !important; inset: auto !important; left: ${links}px !important; top: 24px !important;
      zoom: ${zoom}; width: 794px !important; height: 1123px !important; margin: 0 !important; background: #fff !important;
      overflow: hidden; border-radius: 3px; pointer-events: auto !important; }
    .print-page-foot { position: absolute !important; }
    .al-print { position: fixed !important; inset: auto !important; left: ${liggendLinks}px !important; top: 24px !important;
      zoom: ${liggendZoom}; width: 1123px !important; height: 794px !important; margin: 0 !important; background: #fff !important;
      overflow: hidden; border-radius: 3px; pointer-events: auto !important; }
  }`;
};
const slaap = ms => new Promise(r => setTimeout(r, ms));
const voor = (waarde, apparaat) => (waarde && typeof waarde === 'object' ? waarde[apparaat] : waarde);

// Een klein, echt Word-bestand maken van de regels in schermen.mjs.
function wordBase64(regels) {
  const xml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const p = r =>
    Array.isArray(r)
      ? `<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>${xml(r[1])}</w:t></w:r></w:p>`
      : `<w:p><w:r><w:t xml:space="preserve">${xml(r)}</w:t></w:r></w:p>`;
  const kop = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const w = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const soort = 'application/vnd.openxmlformats-officedocument.wordprocessingml';
  return Buffer.from(
    zipSync({
      '[Content_Types].xml': strToU8(
        `${kop}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="${soort}.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="${soort}.styles+xml"/></Types>`
      ),
      '_rels/.rels': strToU8(
        `${kop}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="${rel}/officeDocument" Target="word/document.xml"/></Relationships>`
      ),
      'word/_rels/document.xml.rels': strToU8(
        `${kop}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="${rel}/styles" Target="styles.xml"/></Relationships>`
      ),
      'word/styles.xml': strToU8(
        `${kop}<w:styles ${w}><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/></w:style></w:styles>`
      ),
      'word/document.xml': strToU8(`${kop}<w:document ${w}><w:body>${regels.map(p).join('')}</w:body></w:document>`)
    })
  ).toString('base64');
}

// Verbinding met Chrome (DevTools-protocol), zonder extra pakket.
function verbind(url) {
  return new Promise((klaar, fout) => {
    const ws = new WebSocket(url);
    const wacht = new Map();
    let nr = 0;
    ws.onopen = () =>
      klaar({
        stuur: (method, params = {}) =>
          new Promise((res, rej) => {
            const id = ++nr;
            wacht.set(id, [res, rej, method]);
            setTimeout(() => wacht.delete(id) && rej(new Error(`${method} duurde te lang`)), 40000);
            ws.send(JSON.stringify({ id, method, params }));
          }),
        sluit: () => ws.close()
      });
    ws.onerror = () => fout(new Error('Geen verbinding met Chrome.'));
    ws.onmessage = e => {
      const m = JSON.parse(e.data);
      // "Import nog niet opgeslagen, toch weggaan?" bij het volgende scherm: ja.
      if (m.method === 'Page.javascriptDialogOpening')
        ws.send(JSON.stringify({ id: ++nr, method: 'Page.handleJavaScriptDialog', params: { accept: true } }));
      const w = wacht.get(m.id);
      if (!w) return;
      wacht.delete(m.id);
      m.error ? w[1](new Error(`${w[2]}: ${m.error.message}`)) : w[0](m.result);
    };
  });
}

async function probeer(fn, seconden, wat) {
  for (let i = 0; i < seconden * 5; i++) {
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

const teksten = JSON.parse(fs.readFileSync(path.join(ROOT, 'rondleiding', 'stappen.json'), 'utf8'));
const { hoofdstukken } = teksten;
const keuzes = process.argv.slice(2);
const talen = TALEN.some(t => keuzes.includes(t)) ? TALEN.filter(t => keuzes.includes(t)) : TALEN;
const alleen = keuzes.find(k => !TALEN.includes(k));
if (alleen && !hoofdstukken.some(h => h.id === alleen)) throw new Error(`Hoofdstuk "${alleen}" bestaat niet.`);
const alleStappen = hoofdstukken.flatMap(h => h.stappen.map(s => ({ ...s, hoofdstuk: h.id })));
const stappen = alleStappen.filter(s => !alleen || s.hoofdstuk === alleen);
const dubbel = alleStappen.find((s, i) => alleStappen.findIndex(x => x.id === s.id) !== i);
if (dubbel) throw new Error(`De stap-id "${dubbel.id}" komt twee keer voor in stappen.json.`);

const POORT = 3900 + Math.floor(Math.random() * 90);
const profiel = fs.mkdtempSync(path.join(os.tmpdir(), 'savour-rondleiding-'));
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

const fouten = [];
const perTaal = {};
try {
  const basis = `http://127.0.0.1:${POORT}`;
  await probeer(async () => (await fetch(`${basis}/robots.txt`)).ok, 20, 'De lokale server starten');
  const poort = await probeer(
    async () => fs.readFileSync(path.join(profiel, 'DevToolsActivePort'), 'utf8').split('\n')[0],
    20,
    'Chrome starten'
  );
  const tabs = await (await fetch(`http://127.0.0.1:${poort}/json`)).json();
  const cdp = await verbind(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  const inPagina = async code => {
    const r = await cdp.stuur('Runtime.evaluate', {
      expression: `(async () => { ${code} })()`,
      awaitPromise: true,
      returnByValue: true
    });
    if (r.exceptionDetails)
      throw new Error(r.exceptionDetails.exception?.description?.split('\n')[0] || r.exceptionDetails.text);
    return r.result.value;
  };
  await cdp.stuur('Page.enable');
  await cdp.stuur('Network.enable');
  // Nooit iets meetellen of wegschrijven tijdens het vastleggen.
  await cdp.stuur('Network.setBlockedURLs', { urls: ['*/rest/v1/site_visits*', '*/auth/v1/*', '*/api/*'] });
  for (const TAAL of talen) {
    const { SCHERMEN, WORD } = schermenVoor(TAAL);
    const beelden = new Map();
    const posities = {};
    perTaal[TAAL] = { beelden, posities };
    console.log(`\n${TAAL}`);
    const { identifier } = await cdp.stuur('Page.addScriptToEvaluateOnNewDocument', {
      source: `try {
      localStorage.setItem('savour_intern', '1');
      localStorage.setItem('savour_lang', '${TAAL}');
      // Volledige foodcost en Menu's, zoals op savour.page sinds 21-12-2026 (foodcostTestOn).
      localStorage.removeItem('savour_foodcost_live');
    } catch (_) {}`
    });

    const word = wordBase64(WORD.regels);
    for (const [apparaat, maat] of Object.entries(APPARATEN)) {
      posities[apparaat] = {};
      await cdp.stuur('Emulation.setDeviceMetricsOverride', maat);
      await cdp.stuur('Emulation.setTouchEmulationEnabled', { enabled: maat.mobile });
      // Een stap met toestel "telefoon" is ook op de computer een telefoonscherm: geen computerbeeld nodig.
      const hier = stappen.filter(s => apparaat === 'telefoon' || s.toestel !== 'telefoon');
      for (const naam of [...new Set(hier.map(s => s.scherm))]) {
        const scherm = SCHERMEN[naam];
        if (!scherm) throw new Error(`Scherm "${naam}" staat niet in tools/rondleiding/schermen.mjs.`);
        try {
          await cdp.stuur('Emulation.setEmulatedMedia', { media: scherm.print ? 'print' : 'screen' });
          await cdp.stuur('Page.navigate', { url: `${basis}/?demo=1&intern&s=${TAAL}-${naam}` });
          await probeer(
            () =>
              inPagina(
                `return typeof demoMode !== 'undefined' && demoMode && !!document.querySelector('#recipeGrid > *') && document.readyState === 'complete' && performance.getEntriesByType('navigation')[0].name.includes('s=${TAAL}-${naam}')`
              ).catch(() => false),
            25,
            'De demo openen'
          );
          await inPagina(`
          window.wacht = ms => new Promise(r => setTimeout(r, ms));
          window.wordBestand = async () => new File(
            [Uint8Array.from(atob('${word}'), c => c.charCodeAt(0))], ${JSON.stringify(WORD.naam)},
            { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
          // Geen bewegingen, meldingen en demo-regel in beeld; de rest is de app zoals hij is.
          const st = document.createElement('style');
          st.textContent = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important} .sv-scroll-top,#demoBadge,.demo-mode-badge,.toast,#toast,#tourLayer{display:none!important}';
          ${scherm.print ? `st.textContent += ${JSON.stringify(papier(maat.width))};` : ''}
          document.head.append(st);
          document.getElementById('demoBadge')?.remove();
          await Promise.race([wacht(3000), document.fonts.ready]);
          ${scherm.klaarzetten}
          await wacht(250);
          const anker = ${JSON.stringify(voor(scherm.scroll, apparaat) || '')};
          const el = anker && document.querySelector(anker);
          if (anker && !el) throw new Error('scroll-onderdeel niet gevonden: ' + anker);
          const balk = document.querySelector('#appShell .topbar')?.getBoundingClientRect().height || 0;
          window.scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - balk - 14 : 0, behavior: 'instant' });
          document.activeElement?.blur?.();
          await Promise.race([wacht(3000), Promise.all([...document.images].map(i => i.decode().catch(() => {})))]);
          await wacht(300);
        `);
          for (const stap of hier.filter(s => s.scherm === naam)) {
            const plek = await inPagina(`
            const W = innerWidth, H = innerHeight;
            const vak = sel => {
              const el = [...document.querySelectorAll(sel)].find(x => x.getClientRects().length);
              if (!el) throw new Error('niet op het scherm: ' + sel);
              const r = el.getBoundingClientRect();
              const x = Math.max(0, r.left), y = Math.max(0, r.top);
              const w = Math.min(W, r.right) - x, h = Math.min(H, r.bottom) - y;
              if (w < 8 || h < 8) throw new Error('buiten beeld: ' + sel);
              return { el, v: [x, y, w, h].map(n => Math.round(n * 10) / 10) };
            };
            const klik = vak(${JSON.stringify(voor(stap.klik, apparaat))});
            const [x, y, w, h] = klik.v;
            // Midden, boven- en onderkant moeten echt zichtbaar zijn (niet onder de menubalk of een venster).
            for (const deel of [0.12, 0.5, 0.88]) {
              const top = document.elementFromPoint(x + w / 2, y + h * deel);
              if (!(klik.el.contains(top) || top?.contains(klik.el))) throw new Error('klikplek ligt (deels) onder iets anders');
            }
            const toon = ${JSON.stringify(voor(stap.toon, apparaat) || '')};
            return { klik: klik.v, ...(toon ? { toon: vak(toon).v } : {}) };
          `);
            posities[apparaat][stap.id] = plek;
          }
          const { data } = await cdp.stuur('Page.captureScreenshot', { format: 'webp', quality: 78 });
          const beeld = Buffer.from(data, 'base64');
          beelden.set(`${apparaat}/${naam}.webp`, beeld);
          const v = createHash('sha1').update(beeld).digest('hex').slice(0, 8);
          for (const stap of hier.filter(s => s.scherm === naam))
            posities[apparaat][stap.id].beeld = `${apparaat}/${naam}.webp?v=${v}`;
          console.log(`  ${apparaat.padEnd(9)} ${naam.padEnd(20)} ${Math.round(beeld.length / 1024)} kB`);
        } catch (e) {
          fouten.push(`${TAAL} · ${apparaat} · ${naam}: ${e.message}`);
          console.log(`  ${apparaat.padEnd(9)} ${naam.padEnd(20)} MISLUKT: ${e.message}`);
        }
      }
    }

    // De deelafbeelding (WhatsApp, mail) uit tools/rondleiding/deel.html, met de verse schermen.
    if (!fouten.length) {
      const deel = fs
        .readFileSync(path.join(ROOT, 'tools', 'rondleiding', 'deel.html'), 'utf8')
        .replace(/\{\{(\w+)\}\}/g, (_, k) => (k === 'taal' ? TAAL : teksten[TAAL].pagina[k]))
        .replace(/\{\{(\w+)\/([\w-]+)\}\}/g, (_, a, n) => {
          const b = beelden.get(`${a}/${n}.webp`) || fs.readFileSync(path.join(map(TAAL), a, `${n}.webp`));
          return `data:image/webp;base64,${b.toString('base64')}`;
        });
      const bestand = path.join(profiel, 'deel.html');
      fs.writeFileSync(bestand, deel);
      await cdp.stuur('Emulation.setDeviceMetricsOverride', {
        width: 1200,
        height: 630,
        deviceScaleFactor: 1,
        mobile: false
      });
      await cdp.stuur('Page.navigate', { url: 'file:///' + bestand.replace(/\\/g, '/') });
      await slaap(800);
      await inPagina('await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode()));');
      const { data } = await cdp.stuur('Page.captureScreenshot', { format: 'jpeg', quality: 84 });
      beelden.set('deel.jpg', Buffer.from(data, 'base64'));
    }
    await cdp.stuur('Page.removeScriptToEvaluateOnNewDocument', { identifier });
  }
  await cdp.stuur('Browser.close').catch(() => {});
} finally {
  server.kill();
  chrome.kill();
  await slaap(600);
  try {
    fs.rmSync(profiel, { recursive: true, force: true });
  } catch (_) {}
}

if (fouten.length) {
  console.error(`\nNiets aangepast. Kijk deze na:\n- ${fouten.join('\n- ')}`);
  process.exit(1);
}

// Pas nu wegschrijven: of alles klopt, of er verandert niets.
for (const [TAAL, { beelden, posities }] of Object.entries(perTaal)) {
  const UIT = map(TAAL);
  const bestand = path.join(UIT, 'posities.json');
  const oud = fs.existsSync(bestand) ? JSON.parse(fs.readFileSync(bestand, 'utf8')) : {};
  const nieuw = {};
  for (const [a, maat] of Object.entries(APPARATEN)) {
    const samen = { ...oud[a]?.stappen, ...posities[a] };
    nieuw[a] = {
      maat: [maat.width, maat.height],
      stappen: Object.fromEntries(alleStappen.filter(s => samen[s.id]).map(s => [s.id, samen[s.id]]))
    };
    fs.mkdirSync(path.join(UIT, a), { recursive: true });
  }
  for (const [naam, beeld] of beelden) fs.writeFileSync(path.join(UIT, naam), beeld);
  fs.writeFileSync(bestand, JSON.stringify(nieuw) + '\n');
  // Schermen die geen stap meer gebruikt opruimen.
  const nodig = new Set(alleStappen.map(s => `${s.scherm}.webp`));
  let totaal = fs.statSync(path.join(UIT, 'deel.jpg')).size;
  for (const a of Object.keys(APPARATEN))
    for (const f of fs.readdirSync(path.join(UIT, a)))
      if (nodig.has(f)) totaal += fs.statSync(path.join(UIT, a, f)).size;
      else fs.unlinkSync(path.join(UIT, a, f));
  const mb = totaal / 1048576;
  console.log(`${TAAL} klaar: ${beelden.size} beelden, samen ${mb.toFixed(2)} MB (hooguit ${MAX_MB}).`);
  if (mb > MAX_MB) {
    console.error('Te groot: verlaag de kwaliteit in tools/rondleiding-vastleggen.mjs.');
    process.exitCode = 1;
  }
}
process.exit();
