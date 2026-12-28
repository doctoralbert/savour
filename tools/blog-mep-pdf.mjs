// Maakt de mep-lijst om te printen bij het blog "Mep-lijst voorbeeld": per taal één PDF met een lege lijst en vijf
// ingevulde voorbeelden, elk op één A4 (assets/blog/mep-lijst-voorbeeld-<taal>.pdf). Inhoud: tools/mep-voorbeelden.mjs.
// Draaien: node tools/blog-mep-pdf.mjs   (nodig: Playwright met Chromium)
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { STATIONS, LANGS, stationRows } from './mep-voorbeelden.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = new URL('../', import.meta.url);
const font = f => `data:font/ttf;base64,${fs.readFileSync(new URL(`assets/fonts/${f}`, ROOT)).toString('base64')}`;
const T = {
  nl: {
    title: 'Mep-lijst',
    post: 'Post',
    day: 'Datum',
    covers: 'Couverts',
    cols: ['Onderdeel', 'Per bord', 'Aantal', 'Klaarzetten', 'Nog over', 'Maken', 'Wie'],
    ex: 'Ingevuld voorbeeld'
  },
  en: {
    title: 'Prep list',
    post: 'Section',
    day: 'Date',
    covers: 'Covers',
    cols: ['Item', 'Per plate', 'Number', 'To prepare', 'Left over', 'Make', 'Who'],
    ex: 'Completed example'
  },
  de: {
    title: 'Mise-en-place-Liste',
    post: 'Posten',
    day: 'Datum',
    covers: 'Gedecke',
    cols: ['Komponente', 'Pro Teller', 'Anzahl', 'Vorbereiten', 'Rest', 'Machen', 'Wer'],
    ex: 'Ausgefülltes Beispiel'
  },
  es: {
    title: 'Lista de mise en place',
    post: 'Partida',
    day: 'Fecha',
    covers: 'Comensales',
    cols: ['Elemento', 'Por plato', 'Número', 'Preparar', 'Queda', 'Hacer', 'Quién'],
    ex: 'Ejemplo completo'
  },
  fr: {
    title: 'Liste de mise en place',
    post: 'Poste',
    day: 'Date',
    covers: 'Couverts',
    cols: ['Élément', 'Par assiette', 'Nombre', 'À préparer', 'Reste', 'Faire', 'Qui'],
    ex: 'Exemple rempli'
  }
};
const page = (lang, s) => {
  const t = T[lang];
  const rows = s ? stationRows(s, lang) : [];
  const total = s ? 14 : 24;
  const line = i => {
    const r = rows[i] || ['', '', '', ''];
    return `<tr><td class="c"><i></i></td><td class="n">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="b">${r[3]}</td><td></td><td></td><td></td></tr>`;
  };
  return `<section><header><h1>${t.title}</h1><b class="logo">SAVOUR</b></header><div class="meta"><span>${t.post}<u>${s ? s.name[LANGS.indexOf(lang)] : ''}</u></span><span>${t.day}<u></u></span><span>${t.covers}<u></u></span></div>${s ? `<p>${t.ex}</p>` : ''}<table><thead><tr><th></th>${t.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: total }, (_, i) => line(i)).join('')}</tbody></table><footer>savour.page</footer></section>`;
};
const css = `@font-face{font-family:P;src:url(${font('playfair-700.ttf')})}@font-face{font-family:D;src:url(${font('dmsans-400.ttf')})}@font-face{font-family:D;font-weight:700;src:url(${font('dmsans-700.ttf')})}
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font:11pt D;color:#1d201e}section{width:210mm;height:296.5mm;padding:14mm 14mm 10mm;page-break-after:always;position:relative}section:last-child{page-break-after:auto}
header{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5pt solid #b08f4f;padding-bottom:3mm}h1{font:22pt P;margin:0}.logo{font:12pt P;letter-spacing:4pt;color:#8f6f33}
.meta{display:grid;grid-template-columns:2fr 1fr 1fr;gap:6mm;margin:6mm 0 5mm;font-size:9pt;color:#555}.meta u{display:block;text-decoration:none;border-bottom:.6pt solid #999;height:7mm;font:700 11.5pt D;color:#1d201e;padding-top:1.5mm}
p{margin:0 0 3mm;font-size:9pt;color:#8f6f33;font-weight:700}table{width:100%;border-collapse:collapse;table-layout:fixed}th{font-size:8.5pt;text-align:left;padding:2mm 1.5mm;background:#f3ecdd;overflow-wrap:anywhere}td{border-bottom:.5pt solid #ccc;height:9mm;padding:0 1.5mm;font-size:10pt}
th:nth-child(1){width:8mm}th:nth-child(2){width:52mm}th:nth-child(5){width:25mm}td.n,td.b{font-weight:700}td.b,td:nth-child(3){white-space:nowrap}td.c i{display:block;width:4.2mm;height:4.2mm;border:1pt solid #555;border-radius:1mm}footer{position:absolute;bottom:8mm;left:14mm;font-size:8pt;color:#888}`;
const b = await chromium.launch();
for (const lang of LANGS) {
  const p = await b.newPage();
  await p.setContent(
    `<!doctype html><html lang="${lang}"><title>${T[lang].title} | Savour</title><style>${css}</style>${page(lang, null)}${STATIONS.map(s => page(lang, s)).join('')}</html>`
  );
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({
    path: new URL(`assets/blog/mep-lijst-voorbeeld-${lang}.pdf`, ROOT).pathname,
    preferCSSPageSize: true,
    printBackground: true
  });
  await p.close();
}
await b.close();
console.log('5 PDF’s geschreven naar assets/blog/');
