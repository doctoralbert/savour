// Recepten importeren: tekst, documenten en foto's, met AI-structurering en controle vóór opslaan.

// De keuzes op Recept toevoegen: bestanden, foto, tekst, een bestandssoort, een link, een hele map of een andere app.
// Het werkvak (importPanel) opent bovenaan, de keuzes blijven eronder staan.
// app: { app, accept }, dan toont de kiezer alleen de exportbestanden van die app.
function startReader(type, app = null) {
  if (type === 'camera') return openCameraImport();
  if (type === 'photo' && !isPro()) return askForPro("Foto's");
  showImportPanel();
  if (type === 'folder') {
    selectImportSource('all');
    return triggerImportFolder();
  }
  if (app) {
    selectImportSource('apps');
    $('importFile').accept = app.accept;
    $('importDropTitle').textContent = `${app.app}: exportbestand kiezen`;
    $('importDropTypes').textContent = app.accept.replace(/,/g, ' ');
    return $('importFile').click();
  }
  chooseImportSource(type);
}
function showImportPanel() {
  if ($('inlineEditorHost')) $('inlineEditorHost').style.display = 'none';
  $('importPanel').style.display = 'block';
  $('importStatus').textContent = '';
  hideImportProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Per importbron: welke bestanden de kiezer toont (accept) en welke de lezer aanneemt (test).
// "Andere bestanden" is alles wat geen Word, PDF of foto is; "Alle bestanden" neemt alles aan.
const IMPORT_SOURCES = {
  word: {
    option: 'importOptionWord',
    label: 'Word-bestand',
    types: 'Word (.doc, .docx)',
    accept: '.doc,.docx',
    test: /\.docx?$/i
  },
  pdf: {
    option: 'importOptionPdf',
    label: 'PDF-bestand',
    types: 'PDF (.pdf)',
    accept: '.pdf,application/pdf',
    test: /\.pdf$/i
  },
  excel: {
    option: 'importOptionExcel',
    label: 'Excel-bestand',
    types: 'Excel (.xlsx). Elk tabblad wordt een categorie.',
    accept: '.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    test: /\.xlsx$/i
  },
  photo: {
    option: 'importOptionPhoto',
    label: "Foto's",
    types: "Foto's (.jpg, .png, .webp)",
    accept: 'image/jpeg,image/png,image/webp',
    test: /\.(jpe?g|png|webp)$/i
  },
  other: {
    option: 'importOptionOther',
    label: 'Ander bestand',
    types: '.txt, .md, .rtf, .odt, .html, .csv en Savour-importbestanden (.json)',
    accept: '.txt,.md,.rtf,.odt,.html,.htm,.csv,.json,.pages',
    test: /\.(txt|md|rtf|odt|html?|csv|json|pages)$/i
  },
  apps: {
    option: 'importOptionApps',
    label: 'Andere recepten-app',
    types:
      'Paprika, Mela, Mealie, Tandoor, Recipe Keeper, Crouton, MasterCook, Copy Me That, Cookmate, Living Cookbook, Evernote, Flavorish, CookBookManager, Plan to Eat en andere exports.',
    accept:
      '.paprikarecipes,.paprikarecipe,.melarecipes,.melarecipe,.zip,.mcb,.json,.crumb,.mx2,.mxp,.fdx,.fdxz,.enex,.yml,.yaml,.xml,.html,.htm,.csv,.txt',
    test: /\.(paprikarecipes|paprikarecipe|melarecipes|melarecipe|zip|mcb|crumb|mx2|mxp|fdx|fdxz|enex|ya?ml|xml|json|html?|csv|txt)$/i
  },
  all: {
    option: 'importOptionAll',
    label: 'Bestanden',
    types: 'Word, PDF, foto’s en andere tekstbestanden, ook een hele map.',
    accept:
      '.doc,.docx,.xlsx,.pdf,.txt,.md,.rtf,.odt,.html,.htm,.csv,.json,.pages,.paprikarecipes,.paprikarecipe,.melarecipes,.melarecipe,.zip,.mcb,.crumb,.mx2,.mxp,.fdx,.fdxz,.enex,.yml,.yaml,.xml,image/jpeg,image/png,image/webp',
    test: /\.(docx?|xlsx|pdf|txt|md|rtf|odt|html?|csv|json|pages|paprikarecipes|paprikarecipe|melarecipes|melarecipe|zip|mcb|crumb|mx2|mxp|fdx|fdxz|enex|ya?ml|xml|jpe?g|png|webp)$/i
  }
};
const IMPORT_ALLOWED = IMPORT_SOURCES.all.test;

// Klik op een bron: tekst opent het tekstvak, een bestandsbron meteen de bestandskiezer met alleen die bestanden.
function chooseImportSource(type) {
  // Camera: eigen kopje; openCameraImport regelt zelf de Pro-check, de telefooncamera of de webcam.
  if (type === 'camera') return openCameraImport();
  if (type === 'photo' && !isPro()) return askForPro("Foto's");
  selectImportSource(type);
  if (type !== 'text' && type !== 'url') $('importFile').click();
}

function selectImportSource(type) {
  // Foto's lezen gaat met AI: zonder Pro meteen uitleggen in plaats van na het uploaden.
  if (type === 'photo' && !isPro()) return askForPro("Foto's");
  importSource = type;
  importFileData = null;
  document.querySelectorAll('.import-option').forEach(x => x.classList.remove('selected'));
  const source = IMPORT_SOURCES[type];
  $(type === 'url' ? 'importOptionUrl' : source?.option)?.classList.add('selected');
  $('importStatus').textContent = '';
  hideImportProgress();
  $('importSourceNote').style.display = 'none';
  $('importUrl').style.display = type === 'url' ? 'block' : 'none';
  if (type === 'url') {
    $('importText').style.display = 'none';
    $('importDrop').style.display = 'none';
    $('importUrlInput').focus();
    $('importSourceLabel').textContent = t('Bron: webpagina');
    $('importSourceNote').style.display = 'flex';
  } else if (type === 'text') {
    $('importText').style.display = 'block';
    $('importDrop').style.display = 'none';
    $('importTextInput').focus();
    $('importSourceLabel').textContent = 'Bron: tekst invoeren';
    $('importSourceNote').style.display = 'flex';
  } else {
    $('importText').style.display = 'none';
    $('importDrop').style.display = 'block';
    $('importSourceLabel').textContent = source ? `Bron: ${source.label}` : '';
    $('importFile').value = '';
    $('importFile').accept = (source || IMPORT_SOURCES.all).accept;
    $('importDropTitle').textContent = source ? `${source.label} kiezen` : 'Bestanden selecteren';
    $('importDropTypes').textContent = (source || IMPORT_SOURCES.all).types;
  }
}

// ---- Eerste keer inloggen: kort welkom met wat er kan, en meteen een begin maken ----
// Komt terug zolang de bibliotheek leeg is, tot je het zelf wegklikt (per account, per apparaat).
const welcomeKey = () => `savour_welcome_${currentUser?.id}`;

async function welcomeNewUser() {
  if (demoMode || !currentUser || recipes.length || isWerkvloer()) return;
  try {
    if (localStorage.getItem(welcomeKey())) return;
  } catch {
    return;
  }
  showWelcomeFlow();
}

// ---- Camera: foto van een kladje maken (Savour Pro; gaat via de AI, net als een foto uit je album) ----
// Telefoon en tablet: de eigen camera-app (scherper, met scherpstellen). Computer: webcam in een venster.
let cameraStream = null;

async function openCameraImport() {
  if (!isPro()) return askForPro("Foto's");
  const touch = window.matchMedia('(pointer: coarse)').matches;
  if (touch || !navigator.mediaDevices?.getUserMedia) return $('importCamera').click();
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1440 } },
      audio: false
    });
  } catch (e) {
    // Geen camera of geen toestemming: dan gewoon een foto kiezen.
    toast('Camera niet beschikbaar. Kies een foto van je kladje.');
    return $('importCamera').click();
  }
  $('cameraVideo').srcObject = cameraStream;
  $('cameraModal').classList.add('open');
}

function closeCameraModal() {
  cameraStream?.getTracks().forEach(t => t.stop());
  cameraStream = null;
  $('cameraVideo').srcObject = null;
  $('cameraModal').classList.remove('open');
}

async function takeCameraPhoto() {
  const video = $('cameraVideo');
  if (!video.videoWidth) return;
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video, 0, 0);
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.92));
  closeCameraModal();
  if (blob) importCameraFile(new File([blob], `kladje-${Date.now()}.jpg`, { type: 'image/jpeg' }));
}

function handleCameraFile(input) {
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  // Sommige telefoons geven de foto geen extensie; de importroute herkent foto's aan .jpg/.png/.webp.
  importCameraFile(
    /\.(jpe?g|png|webp)$/i.test(file.name || '')
      ? file
      : new File([file], `kladje-${Date.now()}.jpg`, { type: file.type || 'image/jpeg' })
  );
}

// Na de foto meteen verwerken: in de keuken zo min mogelijk klikken. Daarna controleer je het recept zoals altijd.
function importCameraFile(file) {
  showImportPanel();
  selectImportSource('photo');
  setImportFiles([file]);
  importSource = 'photo';
  document.querySelectorAll('.import-option').forEach(x => x.classList.remove('selected'));
  $('importSourceLabel').textContent = 'Bron: foto met je camera';
  processImport();
}

function triggerImportFile() {
  if (!IMPORT_SOURCES[importSource]) selectImportSource('all');
  $('importFile').click();
}

function triggerImportFolder() {
  if (!IMPORT_SOURCES[importSource]) selectImportSource('all');
  $('importFile').value = '';
  $('importFolder').click();
}

function normalizeImportFiles(list) {
  return Array.from(list || []).filter(f => f && f.size > 0);
}

function setImportFiles(files) {
  const all = normalizeImportFiles(files);
  // Alleen de bestanden die bij de gekozen bron horen (bij een hele map zitten er vaak andere tussen).
  if (!IMPORT_SOURCES[importSource]) importSource = 'all';
  const list = all.filter(f => IMPORT_SOURCES[importSource].test.test(f.name || ''));
  const skipped = all.length - list.length;
  if (skipped) {
    const exts = [
      ...new Set(
        all
          .filter(f => !list.includes(f))
          .map(f => (String(f.name || '').match(/\.[a-z0-9]{1,6}$/i)?.[0] || '').toLowerCase())
          .filter(Boolean)
      )
    ].join(', ');
    // Bij "Alle bestanden" kan Savour dit soort bestand gewoon niet lezen (bijv. muziek): zeg dat, niet "kies Alle bestanden".
    toast(
      importSource === 'all' || !IMPORT_ALLOWED.test(all.find(f => !list.includes(f))?.name || '')
        ? `${skipped} bestand${skipped === 1 ? '' : 'en'} overgeslagen: dit soort bestand${exts ? ` (${exts})` : ''} kan Savour niet lezen. Recepten lezen gaat uit PDF, Word, tekst, foto's, webpagina's en exports van recepten-apps.`
        : `${skipped} bestand${skipped === 1 ? '' : 'en'} overgeslagen: hoort niet bij "${IMPORT_SOURCES[importSource].label}". Kies "Bestanden kiezen" om alles mee te nemen.`
    );
  }
  importFileData = list;
  // Een oude "Klaar · 5 recepten" van de vorige import liet nieuwe bestanden al verwerkt lijken.
  hideImportProgress();
  if (!list.length) {
    $('importSourceNote').style.display = 'none';
    $('importStatus').textContent = skipped ? 'Geen bestanden van dit soort gekozen.' : '';
    return;
  }
  $('importSourceLabel').textContent =
    list.length === 1 ? `Bestand: ${list[0].name}` : `${list.length} bestanden geselecteerd`;
  // Gekozen: het vak om te kiezen kan weg, dan staat Verwerken meteen in beeld (ook op de telefoon).
  $('importDrop').style.display = 'none';
  $('importSourceNote').style.display = 'flex';
  $('importStatus').textContent = `${list.length} bestand${list.length === 1 ? '' : 'en'} klaar om te verwerken.`;
}

function handleImportFile(input) {
  setImportFiles(input.files);
}

function handleImportFolder(input) {
  setImportFiles(input.files);
}

function updateImportTextState() {
  importFileData = null;
  importSource = 'text';
  $('importSourceLabel').textContent = 'Bron: tekst invoeren';
  $('importSourceNote').style.display = 'flex';
}

function resetImportSource() {
  window.__aiImportedPhoto = '';
  importSource = '';
  importFileData = null;
  $('importFile').value = '';
  $('importFolder').value = '';
  $('importTextInput').value = '';
  $('importText').style.display = 'none';
  $('importUrl').style.display = 'none';
  $('importUrlInput').value = '';
  $('importDrop').style.display = 'block';
  $('importSourceNote').style.display = 'none';
  $('importStatus').textContent = '';
  hideImportProgress();
  document.querySelectorAll('.import-option').forEach(x => x.classList.remove('selected'));
}

// De Word-lezer (mammoth, ruim 600 KB) pas laden als er echt een Word-bestand wordt geïmporteerd,
// zodat Savour op de telefoon snel opstart.
let mammothLoading = null;
function loadMammoth() {
  if (window.mammoth) return Promise.resolve();
  mammothLoading ||= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/mammoth@1.6.0/mammoth.browser.min.js';
    s.onload = () => resolve();
    s.onerror = () => {
      mammothLoading = null;
      reject(new Error('Word-importmodule kon niet worden geladen.'));
    };
    document.head.appendChild(s);
  });
  return mammothLoading;
}

// Een PDF openen met pdf.js (pas geladen als het nodig is). Ook voor pakbonnen (js/features/delivery-import.js).
async function openPdf(file) {
  const pdfjs = await import('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.5.136/pdf.min.mjs');
  // Zonder worker weigert pdf.js elk bestand.
  pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.5.136/pdf.worker.min.mjs';
  return pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
}
// Een gescande pagina als afbeelding, scherp genoeg voor de AI.
async function pdfPageImage(pdf, number) {
  const page = await pdf.getPage(number);
  const viewport = page.getViewport({ scale: 1600 / page.getViewport({ scale: 1 }).width });
  const canvas = document.createElement('canvas');
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  return canvas.toDataURL('image/jpeg', 0.82);
}

async function extractImportText(file) {
  if (!file) return '';
  const name = (file.name || '').toLowerCase();
  if (name.endsWith('.docx')) {
    await loadMammoth();
    const ab = await file.arrayBuffer();
    // Via HTML i.p.v. kale tekst: dan blijven koppen, tabellen en opsommingen herkenbaar.
    const result = await mammoth.convertToHtml({ arrayBuffer: ab });
    return htmlToRecipeText(result.value || '');
  }
  if (name.endsWith('.doc')) return docToText(await file.arrayBuffer());
  if (name.endsWith('.txt') || name.endsWith('.csv') || name.endsWith('.md')) return await file.text();
  // Een opgeslagen webpagina: alleen de inhoud, zonder menu's en scripts.
  if (name.endsWith('.html') || name.endsWith('.htm')) {
    const page = new DOMParser().parseFromString(await file.text(), 'text/html');
    page.querySelectorAll('script, style, nav, header, footer, noscript').forEach(el => el.remove());
    return htmlToRecipeText(page.body?.innerHTML || '');
  }
  if (name.endsWith('.rtf')) return rtfToText(await file.text());
  if (name.endsWith('.odt')) return await odtToText(file);
  if (name.endsWith('.pages'))
    throw new Error('Pages-bestanden kunnen niet worden gelezen. Exporteer het in Pages als Word (.docx) of PDF.');
  if (name.endsWith('.pdf')) {
    try {
      const pdf = await openPdf(file);
      const pages = [];
      for (let i = 1; i <= pdf.numPages; i++) pages.push((await (await pdf.getPage(i)).getTextContent()).items);
      return pdfJoinContinuedTables(pdfJoinOverflowPages(pages).map(pdfItemsToStrips))
        .map(strips => strips.map(st => st.text).join('\n\n'))
        .join('\n\n');
    } catch (e) {
      throw new Error('PDF kon niet als tekst worden uitgelezen.');
    }
  }
  return '';
}

// ---- Excel (.xlsx) ----

// Alle bladen van een werkboek als cellen { row, col, text, bold }, in de volgorde van het werkboek. Getallen
// zoals Excel ze toont: een cel met procentopmaak (0,15) wordt "15", afrondingsruis (0,1500000002) valt weg.
// Ook gebruikt door de mep-import (mepReadXlsx).
async function readXlsxSheets(file) {
  await ensureJSZip();
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  const xml = async path => {
    const f = zip.file(path);
    return f ? new DOMParser().parseFromString(await f.async('string'), 'application/xml') : null;
  };
  const byTag = (doc, tag) => [...(doc?.getElementsByTagName(tag) || [])];
  const shared = byTag(await xml('xl/sharedStrings.xml'), 'si').map(si =>
    byTag(si, 't')
      .map(x => x.textContent)
      .join('')
  );
  const styles = await xml('xl/styles.xml');
  const fontsEl = byTag(styles, 'fonts')[0];
  const fonts = fontsEl ? [...fontsEl.children].map(f => f.getElementsByTagName('b').length > 0) : [];
  const percentFmt = new Set([9, 10]);
  for (const nf of byTag(styles, 'numFmt'))
    if (/%/.test(String(nf.getAttribute('formatCode') || '').replace(/"[^"]*"/g, '')))
      percentFmt.add(Number(nf.getAttribute('numFmtId')));
  const xfsEl = byTag(styles, 'cellXfs')[0];
  const xfs = xfsEl
    ? [...xfsEl.children].map(x => ({
        bold: !!fonts[Number(x.getAttribute('fontId') || 0)],
        percent: percentFmt.has(Number(x.getAttribute('numFmtId') || 0))
      }))
    : [];
  const number = (raw, percent) => {
    const n = Number(raw);
    if (!Number.isFinite(n)) return raw;
    const v = Math.round((percent ? n * 100 : n) * 1e6) / 1e6;
    return String(v).replace('.', ',');
  };
  const wb = await xml('xl/workbook.xml');
  const rels = await xml('xl/_rels/workbook.xml.rels');
  const target = new Map(byTag(rels, 'Relationship').map(r => [r.getAttribute('Id'), r.getAttribute('Target')]));
  const sheets = [];
  for (const sh of byTag(wb, 'sheet')) {
    if (sh.getAttribute('state') === 'hidden' || sh.getAttribute('state') === 'veryHidden') continue;
    const rid =
      sh.getAttribute('r:id') ||
      sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
    let path = String(target.get(rid) || '').replace(/^\//, '');
    if (!path.startsWith('xl/')) path = 'xl/' + path;
    const doc = await xml(path);
    const cells = [];
    for (const c of byTag(doc, 'c')) {
      const m = String(c.getAttribute('r') || '').match(/^([A-Z]+)(\d+)$/);
      if (!m) continue;
      const v = c.getElementsByTagName('v')[0];
      const type = c.getAttribute('t');
      const xf = xfs[Number(c.getAttribute('s') || 0)] || {};
      let text = '';
      if (type === 's' && v) text = shared[Number(v.textContent)] || '';
      else if (type === 'inlineStr')
        text = byTag(c, 't')
          .map(x => x.textContent)
          .join('');
      else if (type === 'str' || type === 'e' || type === 'b') text = v ? v.textContent : '';
      else if (v) text = number(v.textContent, xf.percent);
      if (!String(text).trim()) continue;
      cells.push({ row: Number(m[2]), col: mepColNumber(m[1]), text, bold: !!xf.bold });
    }
    if (cells.length) sheets.push({ name: sh.getAttribute('name') || '', cells });
  }
  return sheets;
}

// Een blad als tekst voor de Savour-lezer. Tabellen naast elkaar (gescheiden door een lege kolom) worden
// onder elkaar gezet, zodat elk recept een eigen blok is; per rij staan de cellen met een spatie ertussen
// ("suiker 15 600"), zoals bij een PDF. Lege rijen blijven één lege regel.
function xlsxSheetText(cells) {
  const used = [...new Set(cells.map(c => c.col))].sort((a, b) => a - b);
  // Tabellen die zonder lege kolom tegen elkaar staan: elke tabel heeft zijn namen en "totaal" in de eerste
  // kolom. Staat "totaal" in meer kolommen van hetzelfde blok, dan begint daar telkens een nieuwe tabel (ijszaak,
  // 2026-12-08: twee recepten in kolom A-C en D-F werden anders één recept).
  const totalCols = new Set(
    cells.filter(c => /^(?:totaal|total|gesamt|summe)\b/i.test(String(c.text).trim())).map(c => c.col)
  );
  const bands = [];
  for (const col of used) {
    const last = bands[bands.length - 1];
    const newTable = totalCols.has(col) && last?.some(c => totalCols.has(c));
    if (last && col === last[last.length - 1] + 1 && !newTable) last.push(col);
    else bands.push([col]);
  }
  return bands
    .map(band => {
      const inBand = cells.filter(c => band.includes(c.col));
      const rows = new Map();
      for (const c of inBand) {
        if (!rows.has(c.row)) rows.set(c.row, []);
        rows.get(c.row).push(c);
      }
      const nums = [...rows.keys()].sort((a, b) => a - b);
      const lines = [];
      nums.forEach((r, i) => {
        if (i && r > nums[i - 1] + 1) lines.push('');
        lines.push(
          rows
            .get(r)
            .sort((a, b) => a.col - b.col)
            .map(c => String(c.text).replace(/\s+/g, ' ').trim())
            .join(' ')
        );
      });
      return lines.join('\n');
    })
    .join('\n\n\n');
}

// Een blad als CSV (voor exports met kolommen titel / ingrediënten / bereiding).
function xlsxSheetCsv(cells) {
  const rows = new Map();
  for (const c of cells) {
    if (!rows.has(c.row)) rows.set(c.row, []);
    rows.get(c.row)[c.col - 1] = c.text;
  }
  const quote = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  return [...rows.keys()]
    .sort((a, b) => a - b)
    .map(r => Array.from(rows.get(r), quote).join(','))
    .join('\n');
}

// Het gratis Excel-sjabloon van Savour (blog "Recepten in Excel", tools/blog-excel-sjabloon.py): alleen dit ene blad,
// herkend aan zijn kolomkoppen. Prijzen, factor en totalen zijn rekenvakken en horen niet in het recept. Geeft null als
// het een ander blad is, en '' bij een leeg sjabloon. Alles onder het totaal (allergenen, bereiding, eigen regels) blijft staan.
const XLSX_TEMPLATE_HEADS =
  /^(ingrediënt\|hoeveelheid\|eenheid|ingredient\|quantity\|unit|zutat\|menge\|einheit|ingrediente\|cantidad\|unidad|ingrédient\|quantité\|unité)\|(prijs per eenheid|price per unit|preis pro einheit|precio por unidad|prix par unité)$/i;
function xlsxTemplateText(cells) {
  const at = (row, col) => String(cells.find(c => c.row === row && c.col === col)?.text || '').trim();
  const rows = [...new Set(cells.map(c => c.row))].sort((a, b) => a - b);
  const head = rows.find(r => XLSX_TEMPLATE_HEADS.test([1, 2, 3, 4].map(c => at(r, c)).join('|')));
  const end = head && rows.find(r => r > head && /^(totaal|total|summe)$/i.test(at(r, 1)));
  if (!end) return null;
  const list = rows
    .filter(r => r > head && r < end && at(r, 1))
    .map(r => [at(r, 2), at(r, 3), at(r, 1)].filter(Boolean).join(' '));
  if (!list.length) return '';
  const label = at(2, 1).match(/^(.+?)\s*\((.+)\)$/);
  const top = [at(1, 1), label && at(2, 2) ? `${label[1]}: ${at(2, 2)} ${label[2]}` : ''];
  const rest = [];
  let note = '';
  let last = 0;
  // De rij na het totaal is de kostprijs per portie.
  for (const r of rows.filter(r => r > end + 1)) {
    const line = cells
      .filter(c => c.row === r)
      .sort((a, b) => a.col - b.col)
      .map(c => String(c.text).trim());
    if (/^(allergenen|allergens|allergene|alérgenos|allergènes)$/i.test(line[0])) {
      if (line.length > 1) note = `${line[0]}: ${line.slice(1).join(' ')}`;
      continue;
    }
    if (last && r > last + 1) rest.push('');
    rest.push(line.join(' '));
    last = r;
  }
  const heads = {
    ingrediënt: 'Ingrediënten',
    ingredient: 'Ingredients',
    zutat: 'Zutaten',
    ingrediente: 'Ingredientes'
  };
  const title = heads[at(head, 1).toLowerCase()] || 'Ingrédients';
  return { text: [...top.filter(Boolean), '', title, ...list, '', ...rest].join('\n'), note };
}

// Naam van een blad als categorie: "Sorbets" wel, "Blad1", "Sheet1" of de bladnamen van het Savour-sjabloon niet.
function xlsxSheetCategory(name) {
  const n = String(name || '').trim();
  if (!n || /^(blad|sheet|tabelle|hoja|feuil|foglio)\s*\d*$/i.test(n)) return '';
  if (
    /^(voorbeeld|leeg recept|example|blank recipe|beispiel|leere rezeptur|ejemplo|receta en blanco|exemple|fiche vierge)( \(\d+\))?$/i.test(
      n
    )
  )
    return '';
  return n.slice(0, 60);
}

// Recepten uit Excel: per blad eerst als kolommen-export, anders door de Savour-lezer (met de AI bij twijfel,
// net als bij Word en PDF). Het tabblad wordt de categorie (behalve Blad1 en dergelijke); bestaat die nog niet, dan maakt Savour hem pas bij
// opslaan (de kok ziet "nieuwe categorie" in het controlescherm en kan een andere kiezen).
async function importXlsxFile(file) {
  const sheets = await readXlsxSheets(file);
  if (!sheets.length) throw new Error(t('Dit Excel-bestand is leeg.'));
  const drafts = [];
  for (const sheet of sheets) {
    const extra = { sourceFile: sheets.length > 1 ? `${file.name} · ${sheet.name}` : file.name };
    const template = xlsxTemplateText(sheet.cells);
    if (template === '') continue;
    let found = template ? null : recipesFromCsv(xlsxSheetCsv(sheet.cells), extra);
    if (!found?.length) {
      const text = template ? template.text : xlsxSheetText(sheet.cells);
      if (!text.trim()) continue;
      found = applyImportFixes(await readTextRecipes(file, text), text).map(d => ({ ...d, ...extra }));
      if (template?.note) for (const d of found) d.description ||= template.note;
    }
    const cat = xlsxSheetCategory(sheet.name);
    const known = cat && categories.find(c => c.toLowerCase() === cat.toLowerCase());
    for (const d of found) {
      // Het tabblad is de eigen indeling van de kok en gaat voor op trefwoorden (bijv. Sorbets, Roomijs).
      if (cat) {
        d.category = known || cat;
        if (!known) d._newCategory = true;
      }
      drafts.push(d);
    }
  }
  if (!drafts.length) throw new Error(t('In dit bestand zijn geen recepten gevonden.'));
  return drafts;
}

// ---- Bestanden omzetten naar regels voor de lezer ----

// Oud Word (.doc, Word 97-2003): een "compound file" met daarin de stroom WordDocument. De tekst staat in
// stukken (piece table in de stroom 0Table/1Table), elk stuk als Windows-1252 of als UTF-16.
function docToText(ab) {
  const fail = () => {
    throw new Error('Dit .doc-bestand kon niet worden gelezen. Sla het in Word op als .docx en probeer opnieuw.');
  };
  const v = new DataView(ab);
  if (ab.byteLength < 512 || v.getUint32(0, true) !== 0xe011cfd0) fail();
  const sectorSize = 1 << v.getUint16(0x1e, true);
  const miniSize = 1 << v.getUint16(0x20, true);
  const cutoff = v.getUint32(0x38, true);
  const sectorAt = n => (n + 1) * sectorSize;
  // Sectortabel (FAT): de eerste 109 verwijzingen staan in de kop, de rest in een keten van DIFAT-sectoren.
  const fatSectors = [];
  for (let i = 0; i < 109; i++) fatSectors.push(v.getUint32(0x4c + i * 4, true));
  for (let s = v.getInt32(0x44, true), k = 0; s >= 0 && k < v.getUint32(0x48, true); k++) {
    for (let i = 0; i < sectorSize / 4 - 1; i++) fatSectors.push(v.getUint32(sectorAt(s) + i * 4, true));
    s = v.getInt32(sectorAt(s) + sectorSize - 4, true);
  }
  const fat = [];
  for (const s of fatSectors.slice(0, v.getUint32(0x2c, true)))
    for (let i = 0; i < sectorSize / 4; i++) fat.push(v.getInt32(sectorAt(s) + i * 4, true));
  const chain = (start, table) => {
    const out = [];
    for (let s = start; s >= 0 && out.length < table.length; s = table[s]) out.push(s);
    return out;
  };
  const readChain = (start, size, table, at, unit, source) => {
    const out = new Uint8Array(size);
    let pos = 0;
    for (const s of chain(start, table)) {
      const part = new Uint8Array(source, at(s), Math.min(unit, size - pos));
      out.set(part, pos);
      if ((pos += part.length) >= size) break;
    }
    return out;
  };
  const dirBytes = readChain(
    v.getInt32(0x30, true),
    chain(v.getInt32(0x30, true), fat).length * sectorSize,
    fat,
    sectorAt,
    sectorSize,
    ab
  );
  const dv = new DataView(dirBytes.buffer);
  const entries = [];
  for (let o = 0; o + 128 <= dirBytes.length; o += 128) {
    const len = dv.getUint16(o + 0x40, true);
    let entryName = '';
    for (let i = 0; i + 2 < len; i += 2) entryName += String.fromCharCode(dv.getUint16(o + i, true));
    entries.push({ name: entryName, start: dv.getInt32(o + 0x74, true), size: dv.getUint32(o + 0x78, true) });
  }
  const root = entries[0];
  const miniFat = [];
  const miniFatBytes = readChain(
    v.getInt32(0x3c, true),
    v.getUint32(0x40, true) * sectorSize,
    fat,
    sectorAt,
    sectorSize,
    ab
  );
  for (let i = 0; i + 4 <= miniFatBytes.length; i += 4)
    miniFat.push(new DataView(miniFatBytes.buffer).getInt32(i, true));
  const miniStream = root ? readChain(root.start, root.size, fat, sectorAt, sectorSize, ab).buffer : null;
  const stream = streamName => {
    const e = entries.find(x => x.name === streamName);
    if (!e) return null;
    if (e.size < cutoff) return readChain(e.start, e.size, miniFat, s => s * miniSize, miniSize, miniStream);
    return readChain(e.start, e.size, fat, sectorAt, sectorSize, ab);
  };
  const word = stream('WordDocument');
  if (!word || word.length < 0x1aa) fail();
  const wv = new DataView(word.buffer);
  if (wv.getUint16(0, true) !== 0xa5ec) fail();
  const table = stream(wv.getUint16(0x0a, true) & 0x0200 ? '1Table' : '0Table');
  if (!table) fail();
  const tv = new DataView(table.buffer);
  const textLength = wv.getUint32(0x4c, true);
  // Opmaakblokken overslaan tot de stukkentabel (0x02).
  let p = wv.getUint32(0x1a2, true);
  const clxEnd = p + wv.getUint32(0x1a6, true);
  while (p < clxEnd && table[p] === 0x01) p += 3 + tv.getInt16(p + 1, true);
  if (table[p] !== 0x02) fail();
  const lcb = tv.getUint32(p + 1, true);
  const plc = p + 5;
  const pieces = (lcb - 4) / 12;
  const cp1252 = new TextDecoder('windows-1252');
  const utf16 = new TextDecoder('utf-16le');
  let text = '';
  for (let i = 0; i < pieces && text.length < textLength; i++) {
    const from = tv.getUint32(plc + i * 4, true);
    const to = tv.getUint32(plc + (i + 1) * 4, true);
    const fc = tv.getUint32(plc + (pieces + 1) * 4 + i * 8 + 2, true);
    const compressed = (fc & 0x40000000) !== 0;
    const at = compressed ? (fc & 0x3fffffff) / 2 : fc;
    const bytes = word.subarray(at, at + (to - from) * (compressed ? 1 : 2));
    text += (compressed ? cp1252 : utf16).decode(bytes);
  }
  return (
    text
      .slice(0, textLength)
      // Velden: de code (tussen 0x13 en 0x14) weg, het zichtbare resultaat blijft.
      .replace(/\x13[^\x13\x14\x15]*\x14?/g, '')
      .replace(/\x15/g, '')
      .replace(/\x07\x07/g, '\n')
      .replace(/\x07/g, '\t')
      .replace(/[\r\x0b\x0c]/g, '\n')
      .replace(/[\x00-\x08\x0e-\x1f]/g, '')
      .replace(/\t+\n/g, '\n')
  );
}

// Word-HTML naar regels: koppen worden "# naam" (receptgrens), tabelrijen één regel, opsommingen "- ".
// Een volledig vetgedrukte korte regel is een receptnaam of een onderdeelkopje, maar nooit een kopje
// als "Ingrediënten", "Voor de saus" of "Bereiding:".
function htmlToRecipeText(html) {
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const lines = [];
  const text = el => el.textContent.replace(/\s+/g, ' ').trim();
  const isBoldTitle = el => {
    const t = text(el);
    // Word knipt vette tekst vaak in stukjes: vergelijk zonder spaties.
    const bold = [...el.querySelectorAll('strong, b')].map(b => b.textContent).join('');
    return (
      t &&
      bold.replace(/\s+/g, '') === t.replace(/\s+/g, '') &&
      t.length <= 80 &&
      (!/[.!?:;,]$/.test(t) || (READER_NUMBERED_TITLE.test(t) && /[^.]\.$/.test(t))) &&
      !/^voor\s/i.test(t) &&
      !readerIsHeading(t) &&
      !readerIsIngredientLine(t)
    );
  };
  // De regels binnen een kop, opsomming of tabelcel: een zacht regeleinde en een nieuwe alinea zijn een nieuwe
  // regel. Alleen textContent plakte ze aan elkaar ("PISTACHIO PASTE240G GREEN PISTACHIO").
  const innerLines = el => {
    const copy = el.cloneNode(true);
    copy.querySelectorAll('br').forEach(br => br.replaceWith('\n'));
    copy.querySelectorAll('p, div, li, tr, h1, h2, h3, h4, h5, h6').forEach(b => {
      b.before('\n');
      b.append('\n');
    });
    copy.querySelectorAll('td, th').forEach(c => c.append(' '));
    return copy.textContent
      .split('\n')
      .map(l => l.replace(/\s+/g, ' ').trim())
      .filter(Boolean);
  };
  // Een tabelrij: gewone cellen op één regel. Staan er in de cellen meer regels onder elkaar, evenveel per cel
  // (links de hoeveelheden, rechts de producten), dan hoort regel 1 bij regel 1; anders cel voor cel.
  const rowLines = tr => {
    const cells = [...tr.children].map(innerLines).filter(c => c.length);
    if (cells.every(c => c.length === 1)) return [cells.map(c => c[0]).join(' ')];
    if (cells.every(c => c.length === cells[0].length)) return cells[0].map((_, i) => cells.map(c => c[i]).join(' '));
    return cells.flat();
  };
  const walk = node => {
    for (const el of node.children) {
      const tag = el.tagName.toLowerCase();
      // Een kop met zachte regeleinden: de eerste regel is de kop, de rest zijn gewone regels.
      if (/^h[1-6]$/.test(tag) && el.querySelector('br')) {
        const [first, ...rest] = innerLines(el);
        if (rest.length) {
          const head = el.ownerDocument.createElement('div');
          head.append(el.ownerDocument.createElement(tag));
          head.firstElementChild.textContent = first;
          walk(head);
          lines.push(...rest);
          continue;
        }
      }
      // Kop 1 is altijd een receptgrens. Kop 2/3 en vette regels zijn "zacht" (#b): een receptnaam
      // óf een onderdeel als "Deel 1" of "Deeg"; dat beslist de lezer (splitRecipeText).
      // Een kop als "Ingrediënten" of "Bereiding" (vaak Kop 2) is een sectiekopje binnen het recept, nooit
      // een nieuw recept: anders raakt de receptnaam erboven los en verdwijnt hij.
      if (/^h[1-6]$/.test(tag) && readerIsHeading(text(el).replace(/:$/, ''))) lines.push(text(el));
      else if (tag === 'h1') lines.push('', `# ${text(el)}`);
      else if (/^h[23]$/.test(tag)) lines.push('', `#b ${text(el)}`);
      else if (/^h[4-6]$/.test(tag)) lines.push(text(el));
      else if (tag === 'p' && isBoldTitle(el)) lines.push('', `#b ${text(el)}`);
      // Een <div> met alleen tekst (notitie-apps, websites) is een regel of alinea, net als een <p>.
      else if (tag === 'div' && !el.querySelector('div, p, ul, ol, table, h1, h2, h3, h4, h5, h6, li, tr')) {
        el.querySelectorAll('br').forEach(br => br.replaceWith('\n'));
        lines.push(...el.textContent.split('\n').map(l => l.replace(/\s+/g, ' ').trim()));
      } else if (tag === 'p' && el.querySelector('br')) {
        // Zachte regeleinden (Shift+Enter) zijn echte regels: anders plakken twee recepten aan elkaar.
        el.querySelectorAll('br').forEach(br => br.replaceWith('\n'));
        lines.push(...el.textContent.split('\n').map(l => l.replace(/\s+/g, ' ').trim()));
      } else if (tag === 'p') lines.push(text(el));
      else if (tag === 'li') lines.push(...innerLines(el).map(l => `- ${l}`));
      else if (tag === 'tr') lines.push(...rowLines(el));
      else if (/^(ul|ol|table|thead|tbody|div|blockquote)$/.test(tag)) walk(el);
      else lines.push(text(el));
    }
  };
  walk(doc.body.firstElementChild);
  return lines.join('\n');
}

// PDF-tekststukken naar regels op volgorde van de pagina; een grote verticale witruimte wordt een lege regel.
// Tabellen naast elkaar (2026-12-05, een geprint Excel-blad met per pagina twee of drie recepten naast elkaar):
// eerst de linker tabel van boven naar beneden, dan de volgende, in plaats van per regel alles door elkaar
// ("suiker 10 100 boter 2 20"). Zie pdfColumnCuts.
function pdfItemsToLines(items) {
  return pdfItemsToStrips(items)
    .map(st => st.text)
    .join('\n\n');
}

// Zelfde als pdfItemsToLines, maar per kolom (strook) apart, met de linkerkant van die kolom.
function pdfItemsToStrips(items) {
  const parts = items.filter(it => it.str && it.str.trim());
  const cuts = pdfColumnCuts(parts);
  const strips = cuts.length ? [...cuts, Infinity].map(() => []) : [parts];
  if (cuts.length)
    for (const it of parts) {
      const x = it.transform[4];
      let s = 0;
      while (s < cuts.length && x >= cuts[s] - 2) s++;
      strips[s].push(it);
    }
  return strips
    .map(st => ({ x: Math.min(...st.map(it => it.transform[4])), text: pdfStripLines(st) }))
    .filter(st => st.text);
}

// Een tabel die onderaan een kolom begint en bovenaan dezelfde kolom op de volgende pagina doorloopt (2026-12-05,
// geprint Excel-blad: kop en één regel onderaan de pagina, de rest bovenaan de volgende pagina). De regels bovenaan
// de volgende pagina, tot de eerstvolgende kop, horen dan direct onder die tabel; anders belanden ze bij het recept
// dat op de volgende pagina boven die kolom staat. Alleen als de tabel nog geen "totaal" heeft en het vervolg met
// een rij begint en een totaal heeft.
function pdfJoinContinuedTables(pages) {
  const head = /%\s*(?:gram|gr)\b/i;
  const total = /^(?:totaal|total)\b/i;
  for (let p = 0; p + 1 < pages.length; p++) {
    for (const strip of pages[p]) {
      const lines = strip.text.split('\n');
      const lastHead = lines.map(l => head.test(l)).lastIndexOf(true);
      const open = lastHead >= 0 && !lines.slice(lastHead + 1).some(l => total.test(l.trim()));
      // Of: alleen de titel van een tabel staat nog onderaan de kolom ("amandel krokant"), los van wat erboven
      // staat; de tabel zelf (zonder kop "% gram") begint bovenaan dezelfde kolom op de volgende pagina.
      const last = lines[lines.length - 1].trim();
      const lone =
        !open &&
        lines.length >= 2 &&
        !lines[lines.length - 2].trim() &&
        /\p{L}{2}/u.test(last) &&
        !/\d\s*$|[.!?:]$/.test(last) &&
        !head.test(last) &&
        !total.test(last) &&
        last.length <= 60;
      if (!open && !lone) continue;
      const next = pages[p + 1].find(st => Math.abs(st.x - strip.x) <= 20);
      if (!next) continue;
      const nl = next.text.split('\n');
      let cut = nl.findIndex(l => head.test(l));
      if (cut < 0) cut = nl.length;
      if (lone) {
        // Tot de eerste lege regel na het totaal (tabel en aantekeningen eronder).
        const t = nl.findIndex(l => total.test(l.trim()));
        const blank = t < 0 ? -1 : nl.findIndex((l, i) => i > t && !l.trim());
        if (t < 0 || t > cut || nl.slice(0, t).some(l => !l.trim())) continue;
        cut = Math.min(cut, blank < 0 ? nl.length : blank);
      }
      const moved = nl.slice(0, cut);
      const first = moved.find(l => l.trim());
      if (!first || !/\d\s*$/.test(first) || !moved.some(l => total.test(l.trim()))) continue;
      strip.text = [...lines, ...moved.filter(l => l.trim())].join('\n');
      next.text = nl.slice(cut).join('\n').trim();
    }
  }
  return pages.map(strips => strips.filter(st => st.text.trim()));
}

function pdfStripLines(items) {
  const rows = [];
  for (const it of items) {
    if (!it.str) continue;
    const y = Math.round(it.transform[5]);
    const x = it.transform[4];
    // Een cel kan net iets hoger of lager staan dan de rest van de rij (Excel): tot bijna de halve letterhoogte
    // is het dezelfde regel.
    const near = Math.max(3, (it.height || 10) * 0.45);
    let row = rows.find(r => Math.abs(r.y - y) <= near);
    if (!row) rows.push((row = { y, parts: [], height: it.height || 10 }));
    row.parts.push({ x, str: it.str });
  }
  rows.sort((a, b) => b.y - a.y);
  const out = [];
  rows.forEach((r, i) => {
    if (i && rows[i - 1].y - r.y > Math.max(r.height, 10) * 1.9) out.push('');
    out.push(
      r.parts
        .sort((a, b) => a.x - b.x)
        .map(p => p.str)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim()
    );
  });
  return out.join('\n');
}

// Waar begint een nieuwe tabel naast de vorige? Op een verticale strook waar (bijna) geen tekst staat, met links
// ervan vooral getallen (de kolom gram) en rechts vooral woorden (de namen van de volgende tabel). Een gewone
// tekst met twee kolommen of een tabel met namen en getallen wordt zo niet gesplitst.
function pdfColumnCuts(items) {
  if (items.length < 12) return [];
  const box = it => [it.transform[4], it.transform[4] + (it.width || 0)];
  const rowsAt = new Map();
  for (const it of items) {
    const y = Math.round(it.transform[5] / 3);
    if (!rowsAt.has(y)) rowsAt.set(y, []);
    rowsAt.get(y).push(box(it));
  }
  const rows = [...rowsAt.values()];
  const minX = Math.min(...items.map(it => box(it)[0]));
  const maxX = Math.max(...items.map(it => box(it)[1]));
  const step = 2;
  const busy = [];
  for (let x = minX; x <= maxX; x += step)
    busy.push(rows.filter(r => r.some(([a, b]) => a < x + step && b > x)).length);
  const allowed = Math.max(1, Math.floor(rows.length * 0.06));
  const gaps = [];
  for (let i = 0; i < busy.length; ) {
    if (busy[i] > allowed) {
      i++;
      continue;
    }
    let j = i;
    while (j < busy.length && busy[j] <= allowed) j++;
    if ((j - i) * step >= 12) gaps.push([minX + i * step, minX + j * step]);
    i = j;
  }
  const isNum = s => /^[\d.,%\s]+$/.test(s.trim());
  const isWord = s => /^\p{L}/u.test(s.trim());
  const bands = [minX, ...gaps.map(g => g[1]), maxX + 1];
  const inBand = i => items.filter(it => it.transform[4] >= bands[i] - 2 && it.transform[4] < bands[i + 1] - 2);
  // Waar een tabelkop begint: de titel vlak vóór een los "%" met "gram" erachter ("caramel zeezout % gram").
  const starts = [];
  for (const it of items) {
    if (it.str.trim() !== '%') continue;
    const y = it.transform[5];
    const sameRow = items.filter(o => Math.abs(o.transform[5] - y) <= 3 && o !== it);
    const title = sameRow
      .filter(o => box(o)[1] <= it.transform[4] + 1 && isWord(o.str))
      .sort((a, b) => b.transform[4] - a.transform[4])[0];
    if (title && sameRow.some(o => /^gr(?:am)?$/i.test(o.str.trim()) && o.transform[4] > it.transform[4]))
      starts.push(title.transform[4]);
  }
  const cuts = [];
  gaps.forEach((g, gi) => {
    const left = inBand(gi).filter(it => box(it)[1] <= g[0] + 2);
    const right = inBand(gi + 1);
    const share = (list, test) => (list.length ? list.filter(it => test(it.str)).length / list.length : 0);
    const leftEnds = left.filter(it => box(it)[1] > g[0] - 60);
    const tableStarts = starts.some(x => x >= g[1] - 3 && x <= g[1] + 15) && left.length;
    if (tableStarts || (right.length >= 2 && share(right, isWord) >= 0.5 && share(leftEnds, isNum) >= 0.5))
      cuts.push(g[1]);
  });
  return cuts;
}

// Een geprint Excel-blad dat te breed is voor de pagina (2026-12-05): Excel print eerst de linkerhelft (soms over
// twee pagina's, boven en onder) en daarna de rechterhelft. De kolommen % en gram van de laatste tabellen staan dan
// op een latere pagina, op precies dezelfde hoogte als de namen. Die getallen (met afgeknipte aantekeningen) zetten
// we terug naast de namen, voordat de tekst wordt gelezen. Alleen als een pagina begint met zo'n strook (vooral
// getallen en een kop "% gram" zonder titel) én die regel voor regel past bij een strook namen één of twee
// pagina's eerder.
function pdfJoinOverflowPages(pages) {
  const box = it => [it.transform[4], it.transform[4] + (it.width || 0)];
  const isNum = s => /^[\d.,%\s]+$/.test(s.trim()) || /^gr(?:am)?$/i.test(s.trim());
  const out = pages.map(p => p.filter(it => it.str && it.str.trim()));
  const near = (a, b) => Math.abs(a - b) <= 2.5;
  const used = new Set();
  for (let i = 1; i < out.length; i++) {
    const next = out[i];
    if (!next.length) continue;
    const cut = pdfColumnCuts(next)[0] ?? Infinity;
    const strip = next.filter(it => it.transform[4] < cut - 2);
    const nums = strip.filter(it => isNum(it.str)).length;
    const bareHead = strip.some(
      it =>
        /^(?:%|gram)$/i.test(it.str.trim()) &&
        !strip.some(
          o => near(o.transform[5], it.transform[5]) && box(o)[1] <= it.transform[4] + 1 && /\p{L}/u.test(o.str)
        )
    );
    // Een hele pagina met alleen getallen (de rechterhelft van een eerdere pagina) mag ook zonder kop.
    const allNums = strip.length === next.length && nums >= strip.length * 0.75;
    if ((!bareHead && !allNums) || nums < strip.length * 0.75) continue;
    // Regels met alleen nullen zijn lege sjabloonregels: daar staat ook geen naam naast.
    const rowYs = [
      ...new Set(strip.filter(it => isNum(it.str) && !/^[0\s]+$/.test(it.str)).map(it => Math.round(it.transform[5])))
    ];
    const headYs = strip.filter(it => it.str.trim() === '%').map(it => it.transform[5]);
    let best = null;
    for (let j = i - 1; j >= Math.max(0, i - 8); j--) {
      if (!out[j].length || used.has(j)) continue;
      const cuts = pdfColumnCuts(out[j]);
      const from = cuts.length ? cuts[cuts.length - 1] : -Infinity;
      const names = out[j].filter(it => it.transform[4] >= from - 2);
      if (names.filter(it => /\p{L}/u.test(it.str)).length < names.length * 0.45) continue;
      const nameYs = names.map(it => it.transform[5]);
      const hits = rowYs.filter(y => nameYs.some(v => near(v, y))).length;
      // Koppen en totaalregels moeten op dezelfde hoogte staan; dat onderscheidt de juiste pagina van een
      // pagina die toevallig hetzelfde regelraster heeft.
      const nameHeads = names.filter(it => /%/.test(it.str)).map(it => it.transform[5]);
      const nameTotals = names.filter(it => /^\s*(?:totaal|total)\b/i.test(it.str)).map(it => it.transform[5]);
      const heads = headYs.filter(y => nameHeads.some(v => near(v, y))).length;
      const score = hits + 3 * heads + 2 * nameTotals.filter(y => rowYs.some(v => near(v, y))).length;
      if (hits >= rowYs.length * 0.8 && (!best || score > best.score)) best = { j, score };
    }
    if (!best) continue;
    used.add(best.j);
    const prev = out[best.j];
    const shift = Math.max(...prev.map(it => box(it)[1])) + 24 - Math.min(...strip.map(it => box(it)[0]));
    // Een lange aantekening loopt in de print door over de rand: het afgeknipte stuk op de latere pagina staat al
    // volledig naast de namen en hoeft er niet nog eens bij.
    const repeated = it =>
      !isNum(it.str) &&
      it.str.trim().length >= 6 &&
      prev.some(o => near(o.transform[5], it.transform[5]) && o.str.trim().endsWith(it.str.trim()));
    const moved = strip
      .filter(it => !repeated(it))
      .map(it => ({ ...it, transform: [...it.transform.slice(0, 4), it.transform[4] + shift, it.transform[5]] }));
    out[best.j] = [...prev, ...moved];
    out[i] = next.filter(it => !strip.includes(it));
  }
  return out;
}

// RTF naar tekst. Groepen met opmaakgegevens (lettertypes, kleuren, stijlen, afbeeldingen) worden
// overgeslagen; \par wordt een nieuwe regel, \'e9 wordt é en \u233? wordt é.
function rtfToText(rtf) {
  const src = String(rtf || '');
  const skipDestinations =
    /^(fonttbl|colortbl|stylesheet|info|pict|object|themedata|colorschememapping|latentstyles|datastore|xmlnstbl|listtable|listoverridetable|rsidtbl|generator|header|footer)$/;
  const cp1252 = new TextDecoder('windows-1252');
  const stack = [];
  let skip = false;
  let out = '';
  let ucSkip = 0;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === '{') {
      stack.push(skip);
      continue;
    }
    if (ch === '}') {
      skip = stack.pop() || false;
      continue;
    }
    if (ch === '\\') {
      const next = src[i + 1];
      if (next === '\\' || next === '{' || next === '}') {
        if (!skip) out += next;
        i++;
        continue;
      }
      if (next === "'") {
        if (!skip && !ucSkip) out += cp1252.decode(new Uint8Array([parseInt(src.substr(i + 2, 2), 16)]));
        if (ucSkip) ucSkip--;
        i += 3;
        continue;
      }
      if (next === '*') {
        skip = true;
        i++;
        continue;
      }
      const m = src.slice(i + 1).match(/^([a-z]+)(-?\d+)? ?/i);
      if (!m) {
        i++;
        continue;
      }
      i += m[0].length;
      const word = m[1];
      if (skipDestinations.test(word)) skip = true;
      else if (!skip) {
        if (word === 'par' || word === 'line') out += '\n';
        else if (word === 'tab' || word === 'cell') out += ' ';
        else if (word === 'row') out += '\n';
        else if (word === 'u' && m[2] !== undefined) {
          const n = Number(m[2]);
          out += String.fromCharCode(n < 0 ? n + 65536 : n);
          ucSkip = 1;
        }
      }
      continue;
    }
    if (ch === '\r' || ch === '\n') continue;
    if (!skip) {
      if (ucSkip) ucSkip--;
      else out += ch;
    }
  }
  return out
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// ODT (LibreOffice/OpenOffice) is een zip; de tekst staat in content.xml.
async function odtToText(file) {
  await ensureJSZip();
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  const xml = await zip.file('content.xml')?.async('string');
  if (!xml) throw new Error('Dit ODT-bestand bevat geen leesbare tekst.');
  return htmlToRecipeText(odtXmlToHtml(xml));
}

// ODT naar eenvoudige HTML, zodat een .odt door dezelfde lezer gaat als een Word-bestand (htmlToRecipeText).
// Regeleinden, tabs en dubbele spaties zijn in ODT eigen elementen zonder tekst; die vielen vroeger weg, waardoor
// een heel recept één regel werd (een Pro-klant kreeg zo ruim 100 recepten met alle ingrediënten aan elkaar).
function odtXmlToHtml(xml) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const body = [...doc.getElementsByTagName('*')].find(el => el.localName === 'body');
  if (!body) return '';
  // Verwijderde tekst (wijzigingen bijhouden), opmerkingen en beschrijvingen van plaatjes zijn geen recepttekst.
  const skip = new Set(['tracked-changes', 'annotation', 'annotation-end', 'note-citation', 'title', 'desc']);
  const blocks = { p: 'p', list: 'ul', table: 'table', 'table-row': 'tr', 'table-cell': 'td' };
  const inline = (node, after) => {
    let out = '';
    for (const n of node.childNodes) {
      if (n.nodeType === 3) out += esc(n.nodeValue);
      if (n.nodeType !== 1 || skip.has(n.localName)) continue;
      if (n.localName === 'line-break') out += '<br>';
      else if (n.localName === 'tab' || n.localName === 's') out += ' ';
      // Een tekstvak of voetnoot in een alinea: als eigen alinea's erna.
      else if (n.localName === 'text-box' || n.localName === 'note-body') after.push(block(n));
      else out += inline(n, after);
    }
    return out;
  };
  const block = node => {
    let out = '';
    for (const n of node.children) {
      const name = n.localName;
      if (skip.has(name)) continue;
      if (name === 'p' || name === 'h') {
        const level = Math.min(6, Math.max(1, Number(n.getAttribute('text:outline-level')) || 1));
        const tag = name === 'h' ? `h${level}` : 'p';
        const after = [];
        out += `<${tag}>${inline(n, after)}</${tag}>${after.join('')}`;
      } else if (name === 'list-item' || name === 'list-header') out += `<li>${block(n)}</li>`;
      else if (blocks[name]) out += `<${blocks[name]}>${block(n)}</${blocks[name]}>`;
      else out += block(n);
    }
    return out;
  };
  return block(body);
}

// Recepten uit tekst halen met de eigen lezer (js/features/recipe-reader.js). Categorie via de trefwoorden
// van de chef; alles wat de lezer niet zeker weet, is gemarkeerd om te controleren.
function readRecipesLocally(text, extra = {}) {
  return splitRecipeText(text).map(r => ({
    ...r,
    category: importCategory(r.title, '', r.ingredients),
    _needsReview: r.readerConfidence !== 'high',
    ...extra
  }));
}
// Geplakt uit Word of een mail: helemaal vetgedrukte regels onthouden. Die zijn vaak een receptnaam of onderdeel
// en gaan als zachte kop ("#b ") naar de lezer, net als bij een Word-bestand.
let pastedBoldLines = new Set();
function rememberPastedBold(event) {
  const html = event.clipboardData?.getData('text/html');
  if (!html) return;
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const isBold = el => {
    for (let x = el; x && x !== doc.body; x = x.parentElement) {
      const weight = (x.getAttribute('style') || '').match(/font-weight:\s*(\w+)/i)?.[1];
      if (weight) return weight === 'bold' || weight === 'bolder' || Number(weight) >= 600;
      if (/^(B|STRONG|H[1-6])$/.test(x.tagName)) return true;
    }
    return false;
  };
  const blocks = [...doc.body.querySelectorAll('p,div,li,h1,h2,h3,h4,h5,h6,td')].filter(
    b => !b.querySelector('p,div,li,h1,h2,h3,h4,h5,h6,td')
  );
  for (const block of blocks) {
    const text = readerClean(block.textContent);
    if (!text) continue;
    const walker = doc.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    let bold = 0;
    for (let n = walker.nextNode(); n; n = walker.nextNode())
      if (isBold(n.parentElement)) bold += readerClean(n.textContent).length;
    if (bold >= text.length * 0.9) pastedBoldLines.add(text);
  }
}

function withPastedBold(text) {
  if (!pastedBoldLines.size) return text;
  const marked = text
    .split('\n')
    .map(l => (pastedBoldLines.has(readerClean(l)) && !readerIsIngredientLine(readerClean(l)) ? `#b ${l}` : l))
    .join('\n');
  pastedBoldLines = new Set();
  return marked;
}

// ---- Allergeenletters achter ingrediënten (2026-11-15) ----
// Bij importeren haalt Savour Oostenrijkse allergeenletters ("Eier C") achter de ingrediënten weg en zet ze in de
// beschrijving (readerAllergenCodes). Wil de kok ze houden, dan zet één knop ze terug, en Savour onthoudt dat voor
// volgende imports. Bestaande recepten houden hun letters altijd (tidyRecipeLines zonder allergenCodes).
const KEEP_ALLERGEN_CODES = 'savour_keep_allergen_codes';

function keepsAllergenCodes() {
  try {
    return localStorage.getItem(KEEP_ALLERGEN_CODES) === '1';
  } catch (_) {
    return false;
  }
}

function setKeepsAllergenCodes(keep) {
  try {
    if (keep) localStorage.setItem(KEEP_ALLERGEN_CODES, '1');
    else localStorage.removeItem(KEEP_ALLERGEN_CODES);
  } catch (_) {
    /* geen opslag in deze browser: dan geldt de keuze alleen nu */
  }
}

function batchAllergenCodesHtml(r, i) {
  if (r._withCodes)
    return `<small class="batch-fixes">${t('Allergeenletters achter de ingrediënten weggehaald; ze staan in de beschrijving:')} <span translate="no">${esc((r._allergenCodes || []).join(', '))}</span> <button type="button" class="btn small" onclick="keepAllergenCodes(${i})">${t('Letters laten staan')}</button></small>`;
  if (keepsAllergenCodes() && readerAllergenCodes(r.ingredients).codes.length)
    return `<small class="batch-fixes">${t('Allergeenletters blijven achter de ingrediënten staan.')} <button type="button" class="btn small" onclick="dropAllergenCodes(${i})">${t('Toch weghalen')}</button></small>`;
  return '';
}

// Letters terug, voor dit recept en de andere in deze import; volgende imports laten ze staan.
function keepAllergenCodes(index) {
  syncBatchDrafts();
  setKeepsAllergenCodes(true);
  batchDrafts = batchDrafts.map(d => {
    if (!d._withCodes) return d;
    // Alleen terugzetten als de kok de ingrediënten nog niet zelf aanpaste.
    const same = JSON.stringify(readerAllergenCodes(d._withCodes.ingredients).lines) === JSON.stringify(d.ingredients);
    return {
      ...d,
      ingredients: same ? d._withCodes.ingredients : d.ingredients,
      description: same ? d._withCodes.description || '' : d.description,
      _withCodes: same ? null : d._withCodes,
      _allergenCodes: same ? [] : d._allergenCodes
    };
  });
  renderBatchDrafts();
  document.querySelector(`[data-batch-card="${index}"]`)?.scrollIntoView({ block: 'nearest' });
}

// Toch weghalen: voor alle recepten in deze import, en volgende imports weer standaard weghalen.
function dropAllergenCodes(index) {
  syncBatchDrafts();
  setKeepsAllergenCodes(false);
  batchDrafts = batchDrafts.map(d => {
    const tidy = tidyRecipeLines(
      { ingredients: d.ingredients, steps: [], description: d.description || '' },
      { allergenCodes: true }
    );
    return tidy.withCodes
      ? {
          ...d,
          ingredients: tidy.ingredients,
          description: tidy.description,
          _withCodes: { ingredients: d.ingredients, description: d.description || '' },
          _allergenCodes: tidy.allergenCodes
        }
      : d;
  });
  renderBatchDrafts();
  document.querySelector(`[data-batch-card="${index}"]`)?.scrollIntoView({ block: 'nearest' });
}

// Eerst vragen: een concept dat weg is, komt niet terug (en een AI-lezing telde al als AI-import).
async function removeBatchDraft(index) {
  syncBatchDrafts();
  if (index < 0 || index >= batchDrafts.length) return;
  const title = batchDrafts[index]?.title || t('Dit recept');
  if (
    !(await askConfirm(`${title}\n\n${t('Dit recept niet opslaan? Het verdwijnt uit deze import.')}`, {
      confirmLabel: t('Niet opslaan'),
      danger: true
    }))
  )
    return;
  syncBatchDrafts();
  // Stond het al als concept in het receptenboek, dan haalt de kok het daar nu zelf weg.
  await deleteConcepts([batchDrafts[index]?._conceptId]);
  batchDrafts.splice(index, 1);
  // Alles zelf weggehaald: een eigen melding (de vlag verdwijnt vanzelf met een nieuwe import, een nieuwe lijst).
  if (!batchDrafts.length) batchDrafts.emptiedByCook = true;
  renderBatchDrafts();
  $('batchStatus').textContent = batchDrafts.length
    ? batchDrafts.length === 1
      ? t('1 recept over om te controleren.')
      : `${batchDrafts.length} recepten over om te controleren.`
    : 'Geen recepten meer in deze batch.';
}

// Roept de AI-import aan met het sessietoken van de ingelogde gebruiker.
async function callAiImport(body) {
  const { data } = await supabaseClient.auth.getSession();
  const token = data?.session?.access_token;
  if (!token) throw new Error('Log in om recepten met AI te importeren.');
  const response = await fetch('/api/ai-import', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ ...body, categories: categories.slice(), language: currentLanguage })
  });
  const result = await response.json().catch(() => ({}));
  // De server geeft na elke AI-import de stand van de teller terug.
  if (result?.usage) Object.assign(savourPlan, { used: result.usage.used, limit: result.usage.limit });
  if (!response.ok) {
    const raw = result?.error || '';
    // Tegoed op geeft ook 429, maar opnieuw proberen heeft dan geen zin; net als bij geen Pro of limiet bereikt.
    const noCredit = /quota|billing|credit/i.test(raw);
    const final = noCredit || ['pro_required', 'limit_reached', 'not_configured'].includes(result?.code);
    if (result?.code === 'pro_required') savourPlan.pro = false;
    const message = /OPENAI_API_KEY/.test(raw)
      ? 'De AI is op deze server niet ingesteld.'
      : noCredit
        ? 'Het OpenAI-tegoed is op.'
        : raw || (response.status === 413 ? 'Het bestand is te groot.' : 'AI-import mislukt.');
    throw Object.assign(new Error(message), { status: response.status, final, code: result?.code });
  }
  // De server bewaarde dit resultaat al (ai_import_results); afmelden gebeurt pas na opslaan (markImportSaved).
  if (result?.result_id) importResultIds.add(result.result_id);
  return Array.isArray(result?.recipes)
    ? result.recipes.map(r => ({ ...r, model: result.model || '', _resultId: result?.result_id || '' }))
    : [];
}

// ---- Importeren zonder iets kwijt te raken (2026-11-11) ----
// Een Pro-klant deed 148 AI-imports en hield 0 recepten over: alles stond alleen in de browser tot hij op
// "Alle recepten opslaan" klikte. Nu: (1) elk geïmporteerd bestand wordt bewaard (tabel import_uploads,
// bucket import-uploads) zodat wij een mislukte import kunnen terugzien; (2) de server bewaart elk AI-resultaat
// meteen en Savour biedt wat niet is opgeslagen de volgende keer weer aan (offerPendingAiImports);
// (3) tijdens het importeren staat er een duidelijke balk bovenin en waarschuwt de browser bij afsluiten.

// Rij in import_uploads per bestand dat nu wordt geïmporteerd (File → id).
const importUploadIds = new WeakMap();
// AI-resultaten van de import die nu in beeld is; afgemeld zodra de recepten zijn opgeslagen.
const importResultIds = new Set();
// Bestanden die nog naar de opslag gaan: de import is pas klaar als ook die er staan.
const importUploadsPending = new Set();
// Bezig met importeren, of recepten in de controle die nog niet zijn opgeslagen: dan waarschuwen bij afsluiten.
let importBusy = false;
let batchUnsaved = false;

// Concepten staan al veilig in het receptenboek: alleen wat nog geen concept is, kan verloren gaan.
function importNeedsWarning() {
  return importBusy || (batchUnsaved && batchDrafts.some(d => !d._conceptId));
}

// Bestand bewaren in de eigen map van de gebruiker (import-uploads/<user_id>/<upload_id>/<naam>).
// Mislukt dit, dan gaat de import gewoon door: de kok mag hier nooit last van hebben.
async function registerImportUpload(file) {
  if (!currentUser || demoMode || typeof supabaseClient === 'undefined') return null;
  const id = typeof crypto?.randomUUID === 'function' ? crypto.randomUUID() : null;
  if (!id) return null;
  importUploadIds.set(file, id);
  const name = String(file.name || 'bestand').slice(0, 300);
  const { error } = await supabaseClient.from('import_uploads').insert({
    id,
    user_id: currentUser.id,
    filename: name,
    size_bytes: Number(file.size) || null,
    mime: String(file.type || '').slice(0, 200) || null
  });
  if (error) {
    console.warn('Import vastleggen mislukt', error);
    return id;
  }
  const safe = name.replace(/[^A-Za-z0-9._-]+/g, '_').slice(-120) || 'bestand';
  const path = `${currentUser.id}/${id}/${safe}`;
  const upload = supabaseClient.storage
    .from('import-uploads')
    .upload(path, file, { upsert: false, contentType: file.type || 'application/octet-stream' })
    .then(async ({ error: upError }) => {
      if (upError) return console.warn('Bestand bewaren mislukt', name, upError);
      await supabaseClient.from('import_uploads').update({ storage_path: path }).eq('id', id);
    })
    .catch(e => console.warn('Bestand bewaren mislukt', name, e))
    .finally(() => importUploadsPending.delete(upload));
  importUploadsPending.add(upload);
  return id;
}

// Stand van een geïmporteerd bestand bijwerken (gelezen, opgeslagen of mislukt). Nooit een fout naar de kok.
function setImportUploadStatus(uploadId, fields) {
  if (!uploadId || !currentUser || demoMode) return;
  supabaseClient
    .from('import_uploads')
    .update({ ...fields, updated_at: new Date().toISOString() })
    .eq('id', uploadId)
    .then(({ error }) => error && console.warn('Importstand bijwerken mislukt', error));
}

// AI-resultaten afmelden: opgeslagen, al eerder opgeslagen of bewust weggegooid.
async function markAiResults(ids, how) {
  const list = [...new Set((ids || []).filter(Boolean))];
  if (!list.length || !currentUser || demoMode) return;
  const { error } = await supabaseClient.rpc('savour_mark_ai_results', { _ids: list, _how: how });
  if (error) console.warn('AI-resultaten afmelden mislukt', error);
  else list.forEach(id => importResultIds.delete(id));
}

// Na opslaan: AI-resultaten die niet meer in de controle staan zijn afgehandeld; per bestand de stand bijwerken.
async function markImportSaved(savedDrafts) {
  const stillOpen = new Set(
    [...batchDrafts, ...batchHeldBack, ...skippedIncomplete]
      .flatMap(d => [d._resultId, ...(d._resultIds || [])])
      .filter(Boolean)
  );
  await markAiResults(
    [...importResultIds].filter(id => !stillOpen.has(id)),
    'opgeslagen'
  );
  const perUpload = new Map();
  for (const d of savedDrafts)
    for (const id of new Set([d._uploadId, ...(d._uploadIds || [])].filter(Boolean)))
      perUpload.set(id, (perUpload.get(id) || 0) + 1);
  perUpload.forEach((n, id) => setImportUploadStatus(id, { status: 'opgeslagen', recipes_saved: n }));
  if (!batchDrafts.length && !batchHeldBack.length) batchUnsaved = false;
}

// ---- Concept-recepten (2026-11-30, supabase/2026-11-30-concept-recepten.sql) ----
// Op 13 en 19 november werden recepten wel gelezen maar nooit opgeslagen, en die koks kwamen niet terug. Nu bewaart
// Savour alles wat gelezen is meteen als concept (recipes.status = 'concept'); de kok keurt het daarna goed. Een
// concept staat niet in keukenteams, gedeelde links, exports en prints. Zonder de SQL (kolom status ontbreekt)
// werkt alles zoals vroeger: pas opslaan bij "Alle recepten opslaan".

// De rij voor de tabel recipes, uit een concept in het controlescherm.
function batchRecipeRow(r, categoryIdByName) {
  return {
    user_id: currentUser.id,
    title: r.title || 'Nieuw recept',
    description: r.description || null,
    yield_text: r.yield || null,
    ingredients: r.ingredients || [],
    steps: r.steps || [],
    category_id: categoryIdByName.get(r.category) || null,
    // Een gefotografeerd kladje wordt geen receptfoto, maar het origineel (zie saveRecipeSources).
    photo_url: (r._fromPhoto ? null : r.photo) || null
  };
}

// Id per categorienaam. Staan er concepten bij met een categorie die nog niet bestaat (een tabblad uit Excel,
// zichtbaar als "nieuw" in het controlescherm), dan maakt Savour die categorie nu aan.
async function categoryIdsByName(drafts = []) {
  const { data, error } = await supabaseClient.from('categories').select('id,name').eq('user_id', currentUser.id);
  if (error) throw error;
  const map = new Map((data || []).map(c => [c.name, c.id]));
  const missing = [...new Set(drafts.filter(d => d?._newCategory && d.category).map(d => d.category))].filter(
    name => !map.has(name)
  );
  if (missing.length) {
    const { data: made, error: addError } = await supabaseClient
      .from('categories')
      .insert(missing.map(name => ({ user_id: currentUser.id, name })))
      .select('id,name');
    if (addError) console.warn('Nieuwe categorieën', addError);
    for (const c of made || []) {
      map.set(c.name, c.id);
      if (!categories.includes(c.name)) categories.push(c.name);
    }
    if (made?.length) renderCategoryBar();
  }
  return map;
}

function conceptsOn() {
  return conceptsAvailable && !!currentUser && !demoMode;
}

// Alles in het controlescherm dat nog geen concept is, meteen als concept bewaren. Niet: een recept dat precies
// zo al in het receptenboek staat, een "recept" zonder ingrediënten, of wat niet meer in de 100 recepten past
// (dat blijft in het controlescherm zoals vroeger). Mislukt het, dan blijft alles gewoon in het scherm staan.
async function storeBatchAsConcepts() {
  if (!conceptsOn() || !batchDrafts.length) return 0;
  const own = new Set(batchDrafts.map(d => String(d._conceptId || '')).filter(Boolean));
  const existing = new Set(recipes.filter(r => !own.has(String(r.id))).map(recipeFingerprint));
  let room = recipeRoomLeft();
  const todo = [];
  for (const d of batchDrafts) {
    if (d._conceptId || batchEmpty(d) || existing.has(recipeFingerprint(d))) continue;
    if (room <= 0) break;
    room--;
    todo.push(d);
  }
  if (!todo.length) return 0;
  let stored = 0;
  try {
    const categoryIdByName = await categoryIdsByName(todo);
    for (let start = 0; start < todo.length; start += 50) {
      const block = todo.slice(start, start + 50);
      const { data, error } = await supabaseClient
        .from('recipes')
        .insert(block.map(r => ({ ...batchRecipeRow(r, categoryIdByName), status: 'concept' })))
        .select('id');
      if (error) throw error;
      block.forEach((d, i) => {
        d._conceptId = data?.[i]?.id || '';
        d._conceptSaved = JSON.stringify(conceptContent(d));
      });
      stored += block.length;
      await saveRecipeSources(block, data);
      // Wat de lezer of de AI las: de verbeteringen van de kok (in het concept of later) zijn de les voor de lezer.
      saveImportOrigins(block, data);
    }
  } catch (e) {
    console.warn('Concepten bewaren mislukt; ze blijven in het controlescherm', e?.message || e);
  }
  if (!stored) return 0;
  const done = todo.filter(d => d._conceptId);
  // Een AI-resultaat is pas afgehandeld als al zijn recepten concept zijn; anders biedt Savour de rest later aan.
  const resultIds = d => [d._resultId, ...(d._resultIds || [])].filter(Boolean);
  const open = new Set(batchDrafts.filter(d => !d._conceptId).flatMap(resultIds));
  await markAiResults(
    done.flatMap(resultIds).filter(id => !open.has(id)),
    'concept'
  );
  const perUpload = new Map();
  for (const d of done)
    for (const id of new Set([d._uploadId, ...(d._uploadIds || [])].filter(Boolean)))
      perUpload.set(id, (perUpload.get(id) || 0) + 1);
  perUpload.forEach((n, id) => setImportUploadStatus(id, { status: 'concept', recipes_saved: n }));
  try {
    await loadDatabaseState();
  } catch (e) {
    console.warn('Bibliotheek verversen na concepten', e);
  }
  renderNotifications();
  return stored;
}

// Wat de kok in het controlescherm verbetert, gaat na een paar seconden vanzelf in het concept.
let conceptSyncTimer = null;
function scheduleConceptSync() {
  if (!conceptsOn()) return;
  clearTimeout(conceptSyncTimer);
  conceptSyncTimer = setTimeout(syncBatchConcepts, 2500);
}

async function syncBatchConcepts() {
  clearTimeout(conceptSyncTimer);
  if (!conceptsOn() || !$('batchRecipeGrid')?.querySelector('[data-batch-card]')) return;
  syncBatchDrafts();
  const changed = batchDrafts.filter(d => d._conceptId && JSON.stringify(conceptContent(d)) !== d._conceptSaved);
  if (!changed.length) return;
  let categoryIdByName;
  try {
    categoryIdByName = await categoryIdsByName(changed);
  } catch {
    return;
  }
  for (const d of changed) {
    const { user_id, ...row } = batchRecipeRow(d, categoryIdByName);
    delete row.photo_url;
    const { error } = await supabaseClient
      .from('recipes')
      .update(row)
      .eq('id', d._conceptId)
      .eq('user_id', currentUser.id)
      .eq('status', 'concept');
    if (error) console.warn('Concept bijwerken mislukt', error.message);
    else d._conceptSaved = JSON.stringify(conceptContent(d));
  }
}

function conceptContent(d) {
  return [d.title, d.yield, d.category, d.ingredients, d.steps];
}

// Eén recept uit het controlescherm goedkeuren (knop op de kaart).
async function approveBatchDraft(index) {
  syncBatchDrafts();
  const d = batchDrafts[index];
  if (!d) return;
  batchOnly = d._importIndex;
  try {
    await saveBatchRecipes();
  } finally {
    batchOnly = null;
  }
}

// Concept goedkeuren vanuit het recept zelf (balk bovenaan of ⋯-menu).
async function approveConcepts(ids) {
  const list = (ids || []).map(String).filter(id => recipes.some(r => String(r.id) === id && r.concept));
  if (!list.length || !currentUser) return 0;
  noteFirstRecipe();
  const { data, error } = await supabaseClient
    .from('recipes')
    .update({ status: null })
    .in('id', list)
    .eq('user_id', currentUser.id)
    .select('id');
  if (error) {
    toast(t('Goedkeuren lukte niet. Probeer het opnieuw.'));
    return 0;
  }
  const done = new Set((data || []).map(r => String(r.id)));
  recipes.forEach(r => done.has(String(r.id)) && (r.concept = false));
  renderNotifications();
  // Pas nadat het scherm is bijgewerkt.
  if (done.size) setTimeout(() => offerFirstRecipeStep(list[0]), 300);
  return done.size;
}

async function approveConceptRecipe(id) {
  const n = await approveConcepts([id]);
  if (!n) return;
  toast(t('Recept goedgekeurd'));
  if (typeof openRecipe === 'function' && currentId === id) openRecipe(id);
  else if (typeof renderRecipes === 'function') renderRecipes();
}

// Concepten weghalen, alleen als de kok daar zelf voor kiest (verwijderen of overslaan in het controlescherm).
async function deleteConcepts(ids) {
  const list = [...new Set((ids || []).filter(Boolean).map(String))];
  if (!list.length || !conceptsOn()) return;
  const { error } = await supabaseClient
    .from('recipes')
    .delete()
    .in('id', list)
    .eq('user_id', currentUser.id)
    .eq('status', 'concept');
  if (error) return console.warn('Concept verwijderen mislukt', error.message);
  recipes = recipes.filter(r => !list.includes(String(r.id)));
  renderNotifications();
}

function conceptRecipes() {
  return (recipes || []).filter(r => r.concept);
}

// Balk bovenin tijdens het importeren: altijd in beeld, ook als de kok naar een ander scherm gaat.
function showImportBusyBar(pct, label) {
  const bar = $('importBusyBar');
  if (!bar) return;
  bar.hidden = false;
  $('importBusyFill').style.width = `${Math.max(2, Math.min(100, pct))}%`;
  $('importBusyText').textContent = label || '';
}

function hideImportBusyBar() {
  const bar = $('importBusyBar');
  if (bar) bar.hidden = true;
}

// Bij het openen van Savour: zijn er recepten die de AI al las maar die nooit zijn opgeslagen (venster dicht,
// verbinding weg)? Dan die aanbieden. Ze tellen al als AI-import, dus opnieuw lezen is niet nodig.
async function offerPendingAiImports() {
  if (!currentUser || demoMode || importBusy || batchDrafts.length) return;
  const since = new Date(Date.now() - 30 * 86400000).toISOString();
  const { data, error } = await supabaseClient
    .from('ai_import_results')
    .select('id,upload_id,filename,recipes,created_at')
    .eq('user_id', currentUser.id)
    .is('handled_at', null)
    .eq('status', 'klaar')
    .gte('created_at', since)
    .order('created_at')
    .limit(500);
  if (error || !data?.length || importBusy || batchDrafts.length) return;
  const existing = new Set((recipes || []).map(recipeFingerprint));
  const alreadySaved = [];
  const drafts = [];
  for (const row of data) {
    const list = (Array.isArray(row.recipes) ? row.recipes : []).map(r =>
      normalizeAiRecipe(r, { sourceFile: row.filename || '', _resultId: row.id, _uploadId: row.upload_id || '' })
    );
    const fresh = list.filter(d => !existing.has(recipeFingerprint(d)));
    if (!fresh.length) alreadySaved.push(row.id);
    // Wat de AI "onvolledig" noemde, toch laten zien: de kok beslist (er gaat nooit iets verloren).
    else
      drafts.push(
        ...fresh.map(d =>
          d._incomplete ? { ...d, _incomplete: false, _needsReview: true, _maybeIncomplete: true } : d
        )
      );
  }
  if (alreadySaved.length) markAiResults(alreadySaved, 'al-opgeslagen');
  if (!drafts.length) return;
  // Foto's van hetzelfde recept (tweede pagina zonder titel en ingrediënten) weer samenvoegen.
  const joined = mergeContinuationPages(drafts);
  drafts.length = 0;
  drafts.push(...joined);
  // Staat er al een ander venster open (welkom, team)? Even wachten, anders sluiten we dat af.
  for (let i = 0; i < 30 && dialogResolve; i++) await new Promise(r => setTimeout(r, 1000));
  if (dialogResolve) return;
  const openIds = data.map(r => r.id).filter(id => !alreadySaved.includes(id));
  // Met concepten: niets vragen, maar meteen bewaren als concept (de kok ziet het in het belletje en de lijst).
  if (conceptsOn()) {
    openIds.forEach(id => importResultIds.add(id));
    batchDrafts = drafts.map((r, i) => ({ ...r, _importIndex: i }));
    const n = await storeBatchAsConcepts();
    const left = batchDrafts.filter(d => !d._conceptId);
    batchDrafts = [];
    importResultIds.clear();
    if (n) toast(t(`${n} recepten uit een eerdere import staan nu bij je concepten`));
    if (!left.length) return;
    // Wat niet als concept kon (bijv. geen ruimte meer): zoals vroeger aanbieden.
    drafts.length = 0;
    drafts.push(...left);
  }
  const files = [
    ...new Set(
      data
        .filter(r => openIds.includes(r.id))
        .map(r => r.filename)
        .filter(Boolean)
    )
  ];
  const choice = await askChoice(
    `${t('Recepten wachten op opslaan')}\n\n${drafts.length} ${t('recepten die de AI al voor je heeft gelezen, zijn nog niet opgeslagen')}${files.length ? ` (${files.slice(0, 3).join(', ')}${files.length > 3 ? ' …' : ''})` : ''}. ${t('Ze tellen al als AI-import: je hoeft ze niet opnieuw te laten lezen.')}`,
    [
      { value: 'open', label: t('Nu nakijken en opslaan'), primary: true },
      { value: 'later', label: t('Later'), hint: t('Je krijgt ze de volgende keer weer te zien.') },
      { value: 'weg', label: t('Niet bewaren'), hint: t('Deze recepten worden niet opgeslagen.') }
    ]
  );
  // "Later" (of venster dicht): het belletje onthoudt dat er nog recepten wachten.
  pendingAiImportCount = choice === 'open' || choice === 'weg' ? 0 : drafts.length;
  renderNotifications();
  if (choice === 'weg') {
    const sure = await askConfirm(
      `${t('Recepten niet bewaren?')}\n\n${t('Je kunt ze daarna niet meer terugzetten.')}`,
      { confirmLabel: t('Niet bewaren'), danger: true }
    );
    if (sure) await markAiResults(openIds, 'weggegooid');
    else pendingAiImportCount = drafts.length;
    renderNotifications();
    return;
  }
  if (choice !== 'open' || importBusy || batchDrafts.length) return;
  openIds.forEach(id => importResultIds.add(id));
  batchDrafts = drafts.map((r, i) => ({ ...r, _importIndex: i }));
  skippedIncomplete = [];
  batchUnsaved = true;
  $('batchStatus').textContent =
    `${drafts.length} ${t('teruggezette recepten uit een eerdere import. Controleer ze en sla ze op.')}`;
  renderBatchDrafts();
  go('batchImport');
}

// Bij veel bestanden tegelijk kan de AI tijdelijk "te druk" zijn (429) of even storen (502–504):
// dan nog een paar keer proberen, met steeds iets langer wachten.
// Elke aanvraag krijgt één vaste sleutel (request_key), ook bij opnieuw proberen: viel de verbinding weg terwijl
// de server al las (telefoon weggelegd, andere app), dan geeft de server het bewaarde resultaat terug in plaats
// van opnieuw te lezen. Zo betaalt niemand dubbel en raakt er niets kwijt (api/ai-import.js, earlierResult).
async function callAiImportWithRetry(body) {
  const waits = [2000, 5000, 10000, 20000, 30000];
  const request_key =
    typeof crypto?.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  for (let attempt = 0; ; attempt++) {
    try {
      return await callAiImport({ ...body, request_key });
    } catch (e) {
      const temporary =
        !e.final && (e.status === 429 || (e.status >= 502 && e.status <= 504) || e instanceof TypeError);
      if (!temporary || attempt >= waits.length) throw e;
      // Staat Savour niet in beeld (andere app, scherm uit)? Eerst wachten tot de kok terug is.
      await whenPageVisible();
      await new Promise(r => setTimeout(r, waits[attempt]));
    }
  }
}

function whenPageVisible() {
  if (document.visibilityState !== 'hidden') return Promise.resolve();
  return new Promise(resolve => {
    const back = () => {
      if (document.visibilityState === 'hidden') return;
      document.removeEventListener('visibilitychange', back);
      resolve();
    };
    document.addEventListener('visibilitychange', back);
  });
}

// Scherm aan houden tijdens het importeren (Wake Lock), zodat een telefoon niet in slaap valt en de import stopt.
// Niet elke browser kan dit; dan gewoon zonder.
let importWakeLock = null;
async function keepScreenAwake(on) {
  try {
    if (!on) {
      await importWakeLock?.release?.();
      importWakeLock = null;
      return;
    }
    if (importWakeLock || !navigator.wakeLock || document.visibilityState === 'hidden') return;
    importWakeLock = await navigator.wakeLock.request('screen');
    importWakeLock.addEventListener?.('release', () => (importWakeLock = null));
  } catch (_) {
    importWakeLock = null;
  }
}

// Categorie van een geïmporteerd recept: eerst de trefwoorden van de chef, anders de keuze van de AI
// (alleen als die in de eigen lijst staat). De chef ziet het resultaat altijd vóór opslaan.
function importCategory(title, aiCategory, ingredients = []) {
  const byKeyword = suggestCategory(title);
  if (byKeyword) return importSoupCategory(byKeyword, ingredients) || byKeyword.category;
  const ai = String(aiCategory || '').trim();
  return categories.includes(ai) ? ai : 'Eigen recepten';
}

// "Bloemkoolcrème" kan een garnituur zijn of een soep. Alleen het woord crème in de naam, maar een halve liter of meer
// bouillon, fond of melk erin: dan stelt Savour de soepcategorie van de chef voor (als die er is). Blijft een voorstel.
function importSoupCategory(byKeyword, ingredients) {
  if (!/^cr[eè]me$/i.test(normalizeForMatch(byKeyword.keyword).trim())) return '';
  const liquid = (ingredients || []).some(line => {
    const m = String(line).match(
      /(\d+(?:[.,]\d+)?)\s*(ml|cl|dl|l|liter)\b.*(bouillon|fond|stock|broth|consomm|melk|milk|water)/i
    );
    if (!m) return false;
    const ml =
      parseFloat(m[1].replace(',', '.')) * { ml: 1, cl: 10, dl: 100, l: 1000, liter: 1000 }[m[2].toLowerCase()];
    return ml >= 500;
  });
  if (!liquid) return '';
  return (
    categories.find(c =>
      keywordsOf(c).some(k => /^(soep|soup|suppe|sopa|soupe)$/i.test(normalizeForMatch(k).trim()))
    ) || ''
  );
}

// "Twijfel" waarbij beide lezingen hetzelfde zeggen ("4. Forme den Teig … (of: Forme den Teig …)") is geen twijfel:
// alleen een stapnummer, spatie of punt anders. Die laten we weg; echte verschillen in getallen blijven staan.
function withoutEmptyDoubts(list) {
  const plain = x =>
    String(x)
      .replace(/^\s*\(?\d{1,2}[.)]\)?\s+(?=\p{L})/u, '')
      .toLowerCase()
      .replace(/[^\p{L}\d]+/gu, '');
  return (list || []).filter(u => {
    const m = String(u).match(/^([\s\S]*)\s\(of: ([\s\S]*)\)$/);
    return !m || plain(m[1]) !== plain(m[2]);
  });
}

// Eén recept over twee foto's (2026-11-15): de tweede pagina heeft geen titel en geen ingrediënten, alleen de
// rest van de bereiding. Die hoort bij het recept ervoor; los zou het een recept zonder naam en ingrediënten zijn.
// Alleen direct na elkaar, binnen dezelfde import. Niets gaat verloren: de stappen, wat de AI las en de twijfels
// komen erbij, en beide bewaarde AI-resultaten blijven aan het recept hangen tot het is opgeslagen.
function isContinuationPage(d) {
  return Boolean(d?._noTitle && !(d.ingredients || []).length && (d.steps || []).length);
}

function mergeContinuationPages(drafts) {
  const out = [];
  for (const d of drafts || []) {
    const prev = out[out.length - 1];
    if (!isContinuationPage(d) || !prev || !(prev.ingredients || []).length || prev.sourceFile === d.sourceFile) {
      out.push(d);
      continue;
    }
    const merged = {
      ...prev,
      steps: [...prev.steps, ...d.steps],
      _unclear: [...(prev._unclear || []), ...(d._unclear || [])],
      _transcription: [...(prev._transcription || []), ...(d._transcription || [])],
      _resultIds: [...new Set([...(prev._resultIds || [prev._resultId]), ...(d._resultIds || [d._resultId])])].filter(
        Boolean
      ),
      _uploadIds: [...new Set([...(prev._uploadIds || [prev._uploadId]), ...(d._uploadIds || [d._uploadId])])].filter(
        Boolean
      ),
      _pages: (prev._pages || 1) + 1,
      sourceFile: [prev.sourceFile, d.sourceFile].filter(Boolean).join(' + '),
      _incomplete: false,
      _maybeIncomplete: false,
      _needsReview: true
    };
    if (merged.description !== undefined || d.description)
      merged.description = [prev.description, d.description].filter(Boolean).join(' · ') || undefined;
    // Wat er gelezen is, opnieuw vastleggen voor het hele recept (anders lijkt de tweede pagina een verbetering).
    if (merged._learn) merged._learn = { ...merged._learn, read: learnSnapshot(merged) };
    out[out.length - 1] = merged;
  }
  return out;
}

// Ingrediënten die de AI uit een zin van de bereiding haalde ("Fein cuttern und mit 150 g Butter (flüssig)
// mischen" → "150 g Butter (flüssig)"): die staan niet in de ingrediëntenlijst van de kok. We vergelijken met wat de
// AI letterlijk las (transcription): een ingrediënt dat als eigen regel bestaat is goed; een dat alleen midden in
// een zin voorkomt, gaat uit de ingrediënten. De stap zelf blijft, dus er gaat niets verloren.
function aiStepOnlyIngredients(ingredients, transcription) {
  const lines = (Array.isArray(transcription) ? transcription : []).map(String);
  if (!lines.length) return [];
  // Kleine letters, zonder leestekens en zonder allergeencodes achteraan ("225 g Butter G").
  const norm = x =>
    String(x)
      .trim()
      .replace(READER_ALLERGEN_TAIL, '')
      .toLowerCase()
      .replace(/[^\p{L}\d]+/gu, ' ')
      .trim();
  const own = new Set(lines.map(norm));
  const sentence = l => /[.!?]\s*$/.test(l.trim()) || l.trim().split(/\s+/).length > 8;
  return (ingredients || []).filter(line => {
    if (recipePartName(line)) return false;
    const key = norm(line);
    if (!key || own.has(key)) return false;
    // Ook een stuk van een regel met meerdere ingrediënten ("400ml coconut cream 200g curry paste") is goed.
    const inLines = lines.filter(l => ` ${norm(l)} `.includes(` ${key} `));
    return inLines.length > 0 && inLines.every(sentence);
  });
}

function normalizeAiRecipe(r, extra) {
  // "385.Hoender Tom Yam terrine": het nummer uit het receptenboek hoort niet in de naam.
  const title = cleanBatchTitle(String(r.title || '')) || 'Onbenoemd recept';
  // Opmaakresten uit de bron ("# Ingredients", "(Source: …)", alles op één regel) netjes maken; de woorden
  // en hoeveelheden blijven precies zoals de AI ze las (js/features/recipe-reader.js, tidyRecipeLines).
  const tidy = tidyRecipeLines(
    {
      ingredients: Array.isArray(r.ingredients) ? r.ingredients.map(String).filter(Boolean) : [],
      steps: Array.isArray(r.steps) ? r.steps.map(String).filter(Boolean) : []
    },
    { allergenCodes: !keepsAllergenCodes() }
  );
  const stepOnly = aiStepOnlyIngredients(tidy.ingredients, r.transcription);
  return {
    title,
    ingredients: tidy.ingredients.filter(l => !stepOnly.includes(l)),
    // Wat de AI uit een zin van de bereiding haalde: alleen tonen, de stap zelf blijft staan.
    _stepOnly: stepOnly,
    // Weggehaalde allergeenletters: terug te zetten met "Letters laten staan" (keepAllergenCodes).
    _withCodes: tidy.withCodes && {
      ...tidy.withCodes,
      ingredients: tidy.withCodes.ingredients.filter((l, n) => !stepOnly.includes(tidy.ingredients[n]))
    },
    _allergenCodes: tidy.allergenCodes,
    steps: tidy.steps,
    ...(tidy.description ? { description: tidy.description } : {}),
    yield: String(r.yield || '').trim(),
    category: importCategory(title, r.category, tidy.ingredients),
    _needsReview: Boolean(r.needs_review),
    // Wat de AI niet zeker kon lezen: de chef controleert dit vóór opslaan.
    _unclear: withoutEmptyDoubts(Array.isArray(r.unclear) ? r.unclear.map(String).filter(Boolean) : []),
    // Geen titel van de AI: mogelijk het vervolg van een recept op een vorige foto (mergeContinuationPages).
    _noTitle: !cleanBatchTitle(String(r.title || '')),
    // Niet volledig in de bron (bijv. afgesneden op de foto): wordt overgeslagen, met melding.
    _incomplete: Boolean(r.incomplete),
    // Wat de AI letterlijk las en met welk model: om getallen snel naast de foto te leggen.
    _transcription: Array.isArray(r.transcription) ? r.transcription.map(String) : [],
    _model: String(r.model || ''),
    // Bewaard AI-resultaat (ai_import_results): na opslaan afmelden, anders later opnieuw aanbieden.
    _resultId: String(r._resultId || ''),
    _byAi: true,
    ...extra
  };
}

// Knipt lange teksten in stukken van max. ~8.000 tekens (ruim binnen de tijdslimiet van één AI-verzoek), bij voorkeur op een receptkop, anders op een witregel.
const AI_IMPORT_CHUNK_CHARS = 8000;

function chunkImportText(text) {
  const lines = String(text || '')
    .replace(/\r/g, '')
    .split('\n');
  const chunks = [];
  let current = [];
  let size = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const isBoundary = looksLikeRecipeHeading(line, lines[i + 1]) || !line.trim();
    if (size >= AI_IMPORT_CHUNK_CHARS * 0.75 && isBoundary && current.length) {
      chunks.push(current.join('\n'));
      current = [];
      size = 0;
    }
    if (size + line.length > AI_IMPORT_CHUNK_CHARS && current.length) {
      chunks.push(current.join('\n'));
      current = [];
      size = 0;
    }
    current.push(line);
    size += line.length + 1;
  }
  if (current.join('').trim()) chunks.push(current.join('\n'));
  return chunks.filter(c => c.trim());
}

// Melding als iets alleen met AI kan en de gebruiker geen Pro heeft (of de limiet bereikt is).
function proRequiredError(what) {
  return Object.assign(new Error(`${what} lezen gaat met AI: alleen in Savour Pro.`), { code: 'pro_required' });
}

async function importImageFile(file) {
  if (!isPro()) throw proRequiredError("Foto's");
  const dataUrl = await compressPhoto(file);
  // 1. Rechtop zetten: de AI leest handschrift veel beter als het rechtop staat (en de chef vergelijkt makkelijker).
  const edge = await callAiOrient(dataUrl).catch(() => 'top');
  const upright = await rotateDataUrl(dataUrl, { left: 90, right: 270, bottom: 180 }[edge] || 0);
  // 2. Lezen van een kopie in grijstinten met meer contrast; het recept bewaart de gewone foto.
  const forReading = await enhanceForReading(upright);
  const aiRecipes = await callAiImportWithRetry({
    image: forReading,
    filename: file.name,
    upload_id: importUploadIds.get(file)
  });
  if (!aiRecipes.length) throw new Error('Geen recept uit de foto herkend.');
  return aiRecipes.map(r => normalizeAiRecipe(r, { photo: upright, _fromPhoto: true, sourceFile: file.name }));
}

// Vraagt de AI aan welke rand de bovenkant van de tekst zit (top/right/bottom/left). Telt als AI-import
// (hooguit 10 per uur); is de grens op, dan antwoordt de server 'top' en blijft de foto zoals hij is.
async function callAiOrient(image) {
  const { data } = await supabaseClient.auth.getSession();
  const token = data?.session?.access_token;
  if (!token) return 'top';
  const response = await fetch('/api/ai-import', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ image, mode: 'orient' })
  });
  const result = await response.json().catch(() => ({}));
  return response.ok && ['top', 'right', 'bottom', 'left'].includes(result.top_edge) ? result.top_edge : 'top';
}

// Kopie in grijstinten met wat meer contrast en licht: donkere keukenfoto's worden zo beter leesbaar.
async function enhanceForReading(dataUrl) {
  const img = await new Promise((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.src = dataUrl;
  });
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d');
  ctx.filter = 'grayscale(1) contrast(1.35) brightness(1.1)';
  ctx.drawImage(img, 0, 0);
  return canvas.toDataURL('image/jpeg', 0.9);
}

// Knop "Draai foto" bij een recept: een kwartslag met de klok mee.
async function rotateBatchPhoto(index) {
  syncBatchDrafts();
  const r = batchDrafts[index];
  if (!r?.photo) return;
  r.photo = await rotateDataUrl(r.photo, 90);
  renderBatchDrafts();
}

// Draait een afbeelding (data-URL) een kwart, half of driekwart slag met de klok mee.
async function rotateDataUrl(dataUrl, degrees) {
  const deg = [90, 180, 270].includes(Number(degrees)) ? Number(degrees) : 0;
  if (!deg) return dataUrl;
  const img = await new Promise((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.src = dataUrl;
  });
  const sideways = deg !== 180;
  const canvas = document.createElement('canvas');
  canvas.width = sideways ? img.height : img.width;
  canvas.height = sideways ? img.width : img.height;
  const ctx = canvas.getContext('2d');
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate((deg * Math.PI) / 180);
  ctx.drawImage(img, -img.width / 2, -img.height / 2);
  return canvas.toDataURL('image/jpeg', 0.88);
}

// Kleinere kopie van een kladje om te bewaren als origineel. De AI en het nakijken gebruiken de scherpe versie;
// voor terugkijken op een scherm is minder genoeg, en de database blijft klein (10-11-2026: 568 kB per kladje).
const SOURCE_MAX_SIZE = 1600;
const SOURCE_QUALITY = 0.72;
async function shrinkSourceImage(dataUrl, maxSize = SOURCE_MAX_SIZE, quality = SOURCE_QUALITY) {
  try {
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = dataUrl;
    });
    const scale = Math.min(1, maxSize / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    const small = canvas.toDataURL('image/jpeg', quality);
    // Nooit groter bewaren dan wat er al was.
    return small.length < dataUrl.length ? small : dataUrl;
  } catch (e) {
    return dataUrl;
  }
}

// Een gescande PDF bevat geen tekst maar afbeeldingen: elke pagina (max. 10) gaat als afbeelding naar de AI.
async function importScannedPdf(file) {
  const pdf = await openPdf(file);
  if (!(await allowAiParts(file, Math.min(pdf.numPages, 10), { scanned: true })))
    throw Object.assign(new Error(t('Gescande PDF overgeslagen: die kan alleen de AI lezen.')), {
      code: 'ai_skipped'
    });
  const drafts = [];
  for (let i = 1; i <= Math.min(pdf.numPages, 10); i++) {
    $('importStatus').textContent = `${file.name}: pagina ${i} van ${Math.min(pdf.numPages, 10)} wordt gelezen…`;
    const image = await pdfPageImage(pdf, i);
    const aiRecipes = await callAiImportWithRetry({
      image,
      filename: `${file.name} (pagina ${i})`,
      upload_id: importUploadIds.get(file)
    });
    drafts.push(...aiRecipes.map(r => normalizeAiRecipe(r, { sourceFile: file.name })));
  }
  return drafts;
}

// Word, PDF en tekst: eerst de Savour-lezer. Is die bij alle recepten zeker, dan is er geen AI nodig
// (gratis, telt niet mee). Alleen bij twijfel én met Pro leest de AI het bestand. Lukt de AI niet (storing,
// limiet bereikt), dan gaat er niets verloren: de Savour-lezer neemt het over, gemarkeerd om te controleren.
async function importTextFile(file) {
  // Webpagina's en exports met recepten in vaste vorm (schema.org, kolommen in een CSV) eerst zo lezen.
  if (/\.(html?|csv)$/i.test(file.name)) {
    const raw = await file.text();
    const extra = { sourceFile: file.name };
    const found = /\.csv$/i.test(file.name) ? recipesFromCsv(raw, extra) : recipesFromHtml(raw, extra);
    if (found?.length) return found;
  }
  const sourceText = await extractImportText(file);
  if (!sourceText.trim()) {
    if (!/\.pdf$/i.test(file.name)) throw new Error('Dit bestand bevat geen leesbare tekst.');
    if (!isPro()) throw proRequiredError("Gescande PDF's");
    return importScannedPdf(file);
  }
  return applyImportFixes(await readTextRecipes(file, sourceText), sourceText);
}

// Savour-importbestand (.json): recepten die al zijn uitgelezen, bijvoorbeeld een archief dat Savour voor je
// heeft voorbereid. Ze komen in het controlescherm; er wordt pas iets opgeslagen als jij op Opslaan klikt.
// Vorm: { "savour": "recepten", "recipes": [{ title, ingredients[], steps[], yield, sourceFile, photo, unclear[],
// needsReview }] }. "photo" is het originele kladje (data:image/...), bewaard als origineel bij het recept.
// .json: een Savour-importbestand, of een export uit een andere app (Mealie, Tandoor, schema.org).
async function importJsonFile(file) {
  try {
    return await importSavourFile(file);
  } catch (savourError) {
    let data;
    try {
      data = JSON.parse(await file.text());
    } catch {
      throw savourError;
    }
    const found = recipesFromJson(data, { sourceFile: file.name });
    if (!found.length) throw new Error(t('In dit bestand zijn geen recepten gevonden.'));
    return found;
  }
}

async function importSavourFile(file) {
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch {
    throw new Error('Dit .json-bestand is geen Savour-importbestand.');
  }
  const list = Array.isArray(data) ? data : data?.recipes;
  if (!Array.isArray(list) || !list.length) throw new Error('Dit .json-bestand bevat geen recepten voor Savour.');
  const text = v => String(v ?? '').trim();
  const lines = v => (Array.isArray(v) ? v : text(v).split('\n')).map(text).filter(Boolean);
  return list
    .filter(r => r && typeof r === 'object' && text(r.title))
    .map(r => {
      const photo = /^data:image\/(jpeg|png|webp);base64,/.test(r.photo || '') ? r.photo : '';
      const unclear = lines(r.unclear);
      return {
        title: text(r.title).slice(0, 200),
        ingredients: lines(r.ingredients),
        steps: lines(r.steps),
        yield: text(r.yield),
        category: importCategory(text(r.title), text(r.category), lines(r.ingredients)),
        sourceFile: text(r.sourceFile) || file.name,
        photo,
        _fromPhoto: Boolean(photo),
        _fixes: (Array.isArray(r.fixes) ? r.fixes : [])
          .filter(f => f && text(f.from) && text(f.to))
          .map(f => ({ from: text(f.from), to: text(f.to) })),
        _unclear: unclear,
        _needsReview: Boolean(r.needsReview) || unclear.length > 0
      };
    });
}

// Kleine tikfouten zeker verbeteren ("14oc" → "140c", "buikspel" → "buikspek"); de chef ziet per recept
// wat er is verbeterd. Getypte tekst is altijd leesbaar: wat de AI daaruit als "niet goed leesbaar"
// noemde terwijl het letterlijk in de bron staat (merknamen als proespuma), of wat nu verbeterd is, vervalt.
function applyImportFixes(drafts, sourceText) {
  // Alleen woorden uit namen en ingrediënten tellen mee: uit de bereiding zou "10 gram elastic"
  // (geleermiddel) "plastic" worden en "3 kroppen kropsla" "3 kloppen".
  const vocab = readerVocabulary(
    drafts.map(d => [d.title, ...(d.ingredients || [])].join('\n')).join('\n'),
    DEFAULT_CATEGORIES.flatMap(c => c.keywords)
  );
  return drafts.map(d => {
    const { fixes, ...fixed } = readerAutoFix(d, vocab);
    const unclear = (d._unclear || []).filter(u => !fixes.some(f => u.includes(f.from)) && !sourceText.includes(u));
    return { ...fixed, _fixes: fixes, _unclear: unclear };
  });
}

// Vraag vooraf bij grote bestanden: moet de AI meer dan AI_ASK_ABOVE delen lezen (of meer dan er nog over
// zijn), dan kiest de chef eerst. Eén keer per import; de keuze geldt voor alle bestanden van die import.
const AI_ASK_ABOVE = 5;
let aiBatchChoice = null; // 'ai' | 'lezer' | null (nog niet gevraagd)
let aiChoiceQueue = Promise.resolve();

function aiImportsLeft() {
  const limit = Number(savourPlan.limit);
  return limit > 0 ? Math.max(0, limit - (Number(savourPlan.used) || 0)) : Infinity;
}

// true = de AI mag deze delen lezen; false = alleen de Savour-lezer.
async function allowAiParts(file, parts, { scanned = false } = {}) {
  const left = aiImportsLeft();
  // Niets meer over: geen AI-aanroepen die toch geweigerd worden. Een gescande PDF krijgt de gewone melding.
  if (left === 0) return scanned;
  if (parts <= AI_ASK_ABOVE && parts <= left) return true;
  // Bestanden worden tegelijk gelezen: één venster tegelijk, en wie na de keuze komt gebruikt die keuze.
  const ask = aiChoiceQueue.then(async () => {
    if (aiBatchChoice) return aiBatchChoice;
    const choice = await askChoice(
      `${t('Veel AI-imports voor één bestand')}\n\n${file.name}: de AI moet ${parts} delen lezen. Elk deel telt als één AI-import; je hebt er nog ${left}. Je keuze geldt voor alle bestanden van deze import.`,
      [
        {
          value: 'lezer',
          label: t('Alleen de Savour-lezer'),
          hint: scanned
            ? t('Gratis. Een gescande PDF kan alleen de AI lezen: die wordt overgeslagen.')
            : t('Gratis. Wat de lezer niet zeker weet, krijgt een markering om te controleren.'),
          primary: parts > left
        },
        {
          value: 'ai',
          label: t('Met de AI lezen'),
          hint: t('Tot je AI-imports op zijn; daarna neemt de Savour-lezer het over.'),
          primary: parts <= left
        }
      ]
    );
    aiBatchChoice = choice || 'lezer';
    return aiBatchChoice;
  });
  aiChoiceQueue = ask.catch(() => {});
  return (await ask) === 'ai';
}

async function readTextRecipes(file, sourceText) {
  const local = readRecipesLocally(sourceText, { sourceFile: file.name });
  if (!isPro()) return local;
  // Alleen wat de lezer niet zeker weet gaat naar de AI; zekere recepten blijven direct en gratis.
  // Vond de lezer niets, dan leest de AI de hele tekst.
  const sure = local.filter(r => r.readerConfidence === 'high');
  const unsureText = local.length
    ? local
        .filter(r => r.readerConfidence !== 'high')
        .map(r => r.source)
        .join('\n\n\n')
    : sourceText;
  if (!unsureText.trim()) return local;

  // Drie delen tegelijk; de voortgangsbalk telt de delen binnen dit bestand.
  const chunks = chunkImportText(unsureText);
  // Groot bestand (een heel kookboek)? Eerst vragen; kiest de chef de lezer, dan blijft het bij de lezer.
  if (!(await allowAiParts(file, chunks.length))) return local;
  const unsureCount = local.length - sure.length;
  const route = `Savour-lezer: ${sure.length} zeker, ${unsureCount} twijfel.`;
  const results = new Array(chunks.length);
  let next = 0;
  let finished = 0;
  let aiError = null;
  const readChunks = async () => {
    while (next < chunks.length) {
      const i = next++;
      let aiRecipes = [];
      if (!aiError) {
        try {
          aiRecipes = await callAiImportWithRetry({
            text: chunks[i],
            filename: file.name,
            upload_id: importUploadIds.get(file)
          });
        } catch (e) {
          aiError = e;
        }
      }
      // Voor het leren van de lezer (reader-learning.js): dit stuk tekst en wat de lezer er zelf van maakte.
      const learnPair = aiRecipes.length
        ? { source: chunks[i], reader: readRecipesLocally(chunks[i]).map(learnSnapshot) }
        : null;
      results[i] = aiRecipes.length
        ? aiRecipes.map(r => normalizeAiRecipe(r, { sourceFile: file.name, _learnPair: learnPair }))
        : readRecipesLocally(chunks[i], { sourceFile: file.name, _withoutAi: aiError ? aiError.message : '' });
      finished++;
      setImportFileProgress(file, finished / chunks.length);
      $('importStatus').textContent = local.length
        ? `${route} AI leest de twijfelgevallen na: ${finished} van ${chunks.length} delen…`
        : `${file.name}: ${finished} van ${chunks.length} delen met AI gelezen…`;
    }
  };
  if (local.length)
    $('importStatus').textContent = `${route} AI leest de twijfelgevallen na: 0 van ${chunks.length} delen…`;
  await Promise.all(Array.from({ length: Math.min(3, chunks.length) }, readChunks));
  return [...sure, ...results.flat()];
}
// De voortgang van een vorige import weghalen: anders lijkt een nieuwe keuze al verwerkt.
function hideImportProgress() {
  if ($('importProgressWrap')) $('importProgressWrap').style.display = 'none';
  if ($('importProgressBar')) $('importProgressBar').style.width = '0%';
  if ($('importProgressText')) $('importProgressText').textContent = '';
}

// done mag een kommagetal zijn: een foto die half gelezen is, telt als 0,5.
function updateImportProgress(done, total, label = '') {
  const wrap = $('importProgressWrap'),
    bar = $('importProgressBar'),
    txt = $('importProgressText');
  if (!wrap || !bar) return;
  wrap.style.display = 'block';
  const pct = total ? Math.round((done / total) * 100) : 0;
  bar.style.width = pct + '%';
  const text = label || `${Math.floor(done)} / ${total} bestanden verwerkt · ${pct}%`;
  if (txt) txt.textContent = text;
  // Dezelfde stand in de balk bovenin, zolang er geïmporteerd wordt.
  if (importBusy) showImportBusyBar(pct, text);
}

// Bestanden die nu worden gelezen, met hoe lang dat ongeveer duurt. Zo loopt de voortgangsbalk ook
// tijdens het lezen van één foto (± 20 seconden) rustig vol in plaats van stil te staan.
const importInFlight = new Map();
const IMPORT_EXPECTED_MS = { photo: 27000, file: 8000 };

function importInFlightFraction() {
  let sum = 0;
  for (const f of importInFlight.values())
    sum +=
      f.fraction !== undefined
        ? Math.min(0.99, f.fraction)
        : Math.min(0.95, 1 - Math.exp(-(Date.now() - f.start) / (f.expected / 2)));
  return sum;
}

// Een groot bestand dat in delen wordt gelezen, meldt zelf hoe ver het is (0–1).
function setImportFileProgress(file, fraction) {
  const f = importInFlight.get(file);
  if (f) f.fraction = fraction;
}

// Recepten die de AI als onvolledig zag; de chef kan ze met "Toch importeren" alsnog controleren.
let skippedIncomplete = [];

async function importSkippedIncomplete() {
  if (!skippedIncomplete.length) return;
  if (batchDrafts.length) syncBatchDrafts();
  batchDrafts = [
    ...batchDrafts,
    ...skippedIncomplete.map(r => ({ ...r, _incomplete: false, _needsReview: true, _maybeIncomplete: true }))
  ];
  skippedIncomplete = [];
  batchUnsaved = true;
  document.querySelectorAll('[onclick="importSkippedIncomplete()"]').forEach(b => b.remove());
  $('batchStatus').innerHTML +=
    '<br><span class="batch-warning">Toegevoegd als "Mogelijk onvolledig": controleer of er niets ontbreekt.</span>';
  // Eerst als concept bewaren, dan pas tonen: anders kan een snelle klik op Goedkeuren het recept dubbel opslaan.
  await storeBatchAsConcepts();
  renderBatchDrafts();
  go('batchImport');
}

// Mislukte bestanden, gegroepeerd per reden: "Het bestand is te groot. (2): a.docx, b.docx".
function importFailureSummary(failures) {
  const byReason = new Map();
  failures.forEach(f => byReason.set(f.error, [...(byReason.get(f.error) || []), f.name]));
  return [...byReason]
    .map(
      ([reason, names]) =>
        `<span class="muted">Niet verwerkt (${names.length}): <span translate="no">${esc(names.slice(0, 5).join(', '))}${names.length > 5 ? ' …' : ''}</span> · <span>${esc(reason)}</span></span>`
    )
    .join('<br>')
    .concat(
      failures.some(f => f.pro)
        ? `<br><button type="button" class="btn small gold" onclick="openPublicInfo('pro')">Bekijk Savour Pro</button>`
        : ''
    );
}

// Eén bestand lezen naar receptconcepten, op type. Ook gebruikt door /admin → Inladen (inlaadservice).
async function readImportFile(file) {
  const name = (file.name || '').toLowerCase();
  if (/\.(jpe?g|png|webp)$/i.test(name)) return importImageFile(file);
  if (APP_EXPORT_EXT.test(name)) return importAppExport(file);
  if (/\.json$/i.test(name)) return importJsonFile(file);
  if (/\.xlsx$/i.test(name)) return importXlsxFile(file);
  return importTextFile(file);
}

async function processImportFiles(files) {
  const list = normalizeImportFiles(files);
  if (!list.length) {
    $('importStatus').textContent = 'Kies eerst één of meerdere bestanden.';
    return;
  }
  const valid = list.filter(f => IMPORT_ALLOWED.test(f.name));
  if (valid.length !== list.length)
    toast(
      `${list.length - valid.length} bestand${list.length - valid.length === 1 ? '' : 'en'} overgeslagen: type wordt niet ondersteund.`
    );
  if (!valid.length) {
    $('importStatus').textContent = 'Geen ondersteunde bestanden gevonden.';
    return;
  }
  $('importStatus').textContent = `0 / ${valid.length} bestanden verwerkt…`;
  importBusy = true;
  keepScreenAwake(true);
  updateImportProgress(0, valid.length);
  batchDrafts = [];
  batchUnsaved = false;
  importResultIds.clear();
  skippedIncomplete = [];
  aiBatchChoice = null;
  try {
    await runImportFiles(valid);
  } finally {
    importBusy = false;
    keepScreenAwake(false);
    hideImportBusyBar();
  }
}

// Het eigenlijke lezen van de bestanden (processImportFiles zet de import daaromheen aan en uit).
async function runImportFiles(valid) {
  const failures = [];
  let done = 0;
  const queue = [...valid];
  const progressLabel = () =>
    `${done} / ${valid.length} bestanden verwerkt${failures.length ? ` · ${failures.length} mislukt` : ''} · ${Math.round(((done + importInFlightFraction()) / valid.length) * 100)}%`;
  importInFlight.clear();
  const ticker = setInterval(
    () => updateImportProgress(done + importInFlightFraction(), valid.length, progressLabel()),
    250
  );
  const worker = async () => {
    while (queue.length) {
      const file = queue.shift();
      const isPhoto = /\.(jpe?g|png|webp)$/i.test(file.name || '');
      importInFlight.set(file, {
        start: Date.now(),
        expected: isPhoto ? IMPORT_EXPECTED_MS.photo : IMPORT_EXPECTED_MS.file
      });
      if (isPhoto) $('importStatus').textContent = `${file.name} wordt rechtgezet en twee keer gelezen…`;
      // Eerst het bestand vastleggen (en op de achtergrond bewaren), dan pas lezen.
      const uploadId = await registerImportUpload(file).catch(() => null);
      try {
        // Eerst netjes maken (hoeveelheid vooraan, opmaakresten weg; tidyRecipeLines), dan pas vastleggen wat er
        // gelezen is: zo telt het opschonen niet als een verbetering van de kok.
        const read = (await readImportFile(file)).map(d => {
          const tidy = tidyRecipeLines(d, { allergenCodes: !keepsAllergenCodes() });
          return {
            ...d,
            ingredients: tidy.ingredients,
            steps: tidy.steps,
            description: tidy.description || d.description,
            _withCodes: tidy.withCodes,
            _allergenCodes: tidy.allergenCodes
          };
        });
        const drafts = stampForLearning(read, file.name).map(d => ({
          ...d,
          _uploadId: uploadId || '',
          _fileIndex: valid.indexOf(file)
        }));
        batchDrafts.push(...drafts);
        setImportUploadStatus(uploadId, { status: 'gelezen', recipes_found: drafts.length });
      } catch (e) {
        setImportUploadStatus(uploadId, {
          status: 'mislukt',
          note: String(e?.message || 'Import mislukt').slice(0, 2000)
        });
        // Grens bereikt of geen Pro is geen fout in de app: de chef krijgt het gewoon te zien, het logboek niet.
        if (!['limit_reached', 'pro_required', 'ai_skipped'].includes(e?.code))
          console.error('Bulk import', file.name, e);
        // Een bestand dat alleen online staat (OneDrive, iCloud) kan de browser niet altijd lezen.
        const unreadable = e?.name === 'NotReadableError' || e?.name === 'NotFoundError';
        failures.push({
          name: file.name,
          error: unreadable
            ? 'Dit bestand kon niet worden geopend. Staat het in OneDrive of een andere cloudmap? Zet het dan eerst op deze computer.'
            : /\.(docx|xlsx|pages|zip)$/i.test(file.name) &&
                /zip|central directory|corrupt|end of data|signature/i.test(e?.message || '')
              ? 'Dit bestand kon niet worden geopend. Misschien is het beschadigd. Open het, sla het opnieuw op en probeer het nog eens.'
              : e?.message || 'Import mislukt.',
          pro: e?.code === 'pro_required'
        });
      } finally {
        importInFlight.delete(file);
        done++;
        $('importStatus').textContent =
          `${done} / ${valid.length} bestanden verwerkt${failures.length ? ` · ${failures.length} mislukt` : ''}…`;
        updateImportProgress(done + importInFlightFraction(), valid.length, progressLabel());
      }
    }
  };
  const workers = Array.from({ length: Math.min(3, valid.length) }, () => worker());
  await Promise.all(workers);
  // Drie bestanden tegelijk: daarna weer in de volgorde van de bestanden, en een tweede pagina van hetzelfde
  // recept (geen titel, geen ingrediënten) samen met de eerste (mergeContinuationPages).
  batchDrafts = mergeContinuationPages(
    batchDrafts
      .map((d, i) => ({ d, i }))
      .sort((a, b) => (a.d._fileIndex ?? 1e9) - (b.d._fileIndex ?? 1e9) || a.i - b.i)
      .map(x => x.d)
  );
  // Ook de originelen moeten in de opslag staan voordat we "klaar" zeggen.
  if (importUploadsPending.size) {
    updateImportProgress(valid.length - 0.01, valid.length, 'Bestanden worden bewaard…');
    await Promise.allSettled([...importUploadsPending]);
  }
  clearInterval(ticker);
  // Onvolledige recepten (bijv. afgesneden op de foto) niet importeren, maar wel melden. Vergist de AI
  // zich, dan kan de chef ze met "Toch importeren" alsnog controleren: er gaat nooit iets verloren.
  skippedIncomplete = batchDrafts.filter(r => r._incomplete);
  batchDrafts = batchDrafts.filter(r => !r._incomplete);
  const incompleteNote = skippedIncomplete.length
    ? `<span class="batch-warning">Niet volledig in de bron en daarom overgeslagen: <span translate="no">${esc(skippedIncomplete.map(r => r.title).join(', '))}</span>. Maak een foto of bestand van het hele recept om het te importeren.</span> <button type="button" class="btn small" onclick="importSkippedIncomplete()">Toch importeren</button>`
    : '';
  if (!batchDrafts.length) {
    $('importStatus').innerHTML =
      'Geen recepten verwerkt.' +
      (incompleteNote ? `<br>${incompleteNote}` : '') +
      (failures.length ? `<br>${importFailureSummary(failures)}` : '');
    updateImportProgress(valid.length, valid.length, 'Geen recepten verwerkt');
    return;
  }
  batchDrafts = batchDrafts.map((r, i) => ({ ...r, _importIndex: i }));
  const successText = `${batchDrafts.length} recept${batchDrafts.length === 1 ? '' : 'en'} uit ${valid.length - failures.length} bestand${valid.length - failures.length === 1 ? '' : 'en'} verwerkt.`;
  const withoutAi = batchDrafts.filter(r => r._withoutAi);
  const notes = [];
  // De route in één regel: wat de Savour-lezer zelf las en wat de AI (Pro) heeft nagelezen.
  const byAi = batchDrafts.filter(r => r._byAi).length;
  if (byAi)
    notes.push(
      `<span>Gelezen door de Savour-lezer: ${batchDrafts.length - byAi} · nagelezen door de AI: ${byAi}</span>`
    );
  if (withoutAi.length)
    notes.push(
      `<span class="batch-warning">${withoutAi.length} recept${withoutAi.length === 1 ? ' is' : 'en zijn'} zonder AI uitgelezen (<span>${esc(withoutAi[0]._withoutAi)}</span>). Controleer titel, ingrediënten en bereiding extra goed.</span>`
    );
  // Gratis: twijfelgevallen van de Savour-lezer melden, met de mogelijkheid ze in Pro door de AI te laten nalezen.
  const doubtful = isPro() ? 0 : batchDrafts.filter(r => r._needsReview && !r._withoutAi).length;
  if (doubtful)
    notes.push(
      `<span class="batch-warning">${
        doubtful === 1
          ? '1 recept kon de Savour-lezer niet met zekerheid indelen. Het staat gemarkeerd met ‘Controleren’. In Savour Pro leest de AI zulke recepten automatisch na.'
          : `${doubtful} recepten kon de Savour-lezer niet met zekerheid indelen. Ze staan gemarkeerd met ‘Controleren’. In Savour Pro leest de AI zulke recepten automatisch na.`
      }</span> <button type="button" class="btn small gold" onclick="openPublicInfo('pro')">Bekijk Savour Pro</button>`
    );
  if (incompleteNote) notes.push(incompleteNote);
  const unclearCount = batchDrafts.filter(r => r._unclear?.length).length;
  if (unclearCount)
    notes.push(
      `<span class="batch-warning">${unclearCount} recept${unclearCount === 1 ? ' bevat' : 'en bevatten'} stukken die niet goed leesbaar waren. Ze staan geel gemarkeerd: controleer en verbeter ze.</span>`
    );
  if (failures.length) notes.push(importFailureSummary(failures));
  $('batchStatus').innerHTML = esc(successText) + notes.map(n => `<br>${n}`).join('');
  batchUnsaved = true;
  // Meteen bewaren als concept: sluit de kok nu het scherm, dan is er niets kwijt.
  updateImportProgress(valid.length - 0.01, valid.length, t('Bewaren als concept…'));
  const stored = await storeBatchAsConcepts();
  renderBatchDrafts();
  // Twee losse zinnen, zodat elke taal ze herkent.
  $('importStatus').innerHTML =
    `<span>${esc(`Klaar · ${batchDrafts.length} recept${batchDrafts.length === 1 ? '' : 'en'} controleerbaar.`)}</span> <span>${esc(stored ? t('Bewaard als concept.') : t('Nog niet opgeslagen.'))}</span>`;
  updateImportProgress(valid.length, valid.length, `Klaar · ${batchDrafts.length} recepten controleerbaar`);
  go('batchImport');
}

async function processImport() {
  const text = withPastedBold($('importTextInput').value.trim());
  const files = Array.isArray(importFileData) ? importFileData : normalizeImportFiles($('importFile').files);
  if (importSource === 'text' && !text) {
    $('importStatus').textContent = 'Voer eerst tekst in.';
    return;
  }
  if (importSource === 'url') return importUrlSource();
  if (importSource !== 'text' && !files.length) {
    $('importStatus').textContent = 'Kies eerst één of meerdere bronbestanden.';
    return;
  }
  try {
    if (importSource === 'text') {
      // Zelfde opschoning als bij bestanden: allergeenletters ("Eier C") weg, de kok ziet het en kan ze houden.
      const read = readRecipesLocally(text).map(d => {
        const tidy = tidyRecipeLines(d, { allergenCodes: !keepsAllergenCodes() });
        return {
          ...d,
          ingredients: tidy.ingredients,
          steps: tidy.steps,
          description: tidy.description || d.description,
          _withCodes: tidy.withCodes,
          _allergenCodes: tidy.allergenCodes
        };
      });
      batchDrafts = stampForLearning(read, '', 'tekst');
      // Gelezen: het tekstvak leeg, zodat dezelfde tekst niet per ongeluk nog een keer wordt verwerkt.
      $('importTextInput').value = '';
      // Weggehaalde allergeenletters staan alleen in het controlescherm (met "Letters laten staan"): dan daarheen.
      if (batchDrafts.length > 1 || batchDrafts.some(d => d._withCodes)) {
        $('batchStatus').textContent = `${batchDrafts.length} losse recepten herkend uit de ingevoerde tekst.`;
        batchDrafts = batchDrafts.map((r, i) => ({ ...r, _importIndex: i }));
        batchUnsaved = true;
        await storeBatchAsConcepts();
        renderBatchDrafts();
        go('batchImport');
      } else {
        // Eén recept: rechtstreeks in de editor (met de zichtbare ingrediënt- en stapregels ingevuld).
        window.__aiImportedPhoto = '';
        const r = batchDrafts[0] || { title: 'Geïmporteerd recept', ingredients: [], steps: [], yield: '' };
        fillEditor({ ...r, id: null }, 'Import controleren');
        go('editor');
      }
      $('importStatus').textContent = '';
      return;
    }
    await processImportFiles(files);
  } catch (e) {
    console.error(e);
    $('importStatus').textContent = e.message || 'Importeren is mislukt.';
  }
}

// Webpagina: ophalen via de server, daarna hetzelfde controlescherm als bij bestanden.
async function importUrlSource() {
  const url = $('importUrlInput').value.trim();
  if (!url) {
    $('importStatus').textContent = t('Plak eerst de link van een recept.');
    return;
  }
  if (demoMode) {
    $('importStatus').textContent = t('In de demo kun je geen webpagina importeren. Maak een gratis account.');
    return;
  }
  $('importStatus').textContent = t('Webpagina wordt gelezen…');
  try {
    batchDrafts = stampForLearning(await importFromUrl(url), '', 'webpagina').map((r, i) => ({
      ...r,
      _importIndex: i
    }));
    $('importStatus').textContent = '';
    $('batchStatus').textContent =
      `${batchDrafts.length} ${t('recept(en) gevonden op')} ${batchDrafts[0]?.sourceFile || url}.`;
    batchUnsaved = true;
    await storeBatchAsConcepts();
    renderBatchDrafts();
    go('batchImport');
  } catch (e) {
    console.warn('Webpagina importeren mislukt', e);
    $('importStatus').textContent = e.message || t('Deze pagina kon niet worden gelezen.');
  }
}

// Invulvak zo hoog als de inhoud (minimaal 8 regels), zodat je een recept zonder scrollen controleert.
function batchRows(lines) {
  return Math.max(8, lines.length + 1);
}

// Een "recept" zonder één ingrediënt (bijv. een webpagina zonder recept): nooit als goed gelezen tonen en nooit
// zomaar opslaan.
const batchEmpty = r => !(r.ingredients || []).some(l => String(l).trim() && !recipePartName(l));

function renderBatchDrafts() {
  // Melding "Nog niet opgeslagen" alleen als er iets op te slaan valt. Staat alles als concept, dan zegt de melding
  // dat het veilig bewaard is en heten de knoppen "Goedkeuren".
  const asConcept = batchDrafts.length > 0 && batchDrafts.every(d => d._conceptId);
  document.querySelectorAll('.batch-unsaved-note').forEach(n => {
    n.hidden = !batchDrafts.length;
    n.classList.toggle('is-concept', asConcept);
    const b = n.querySelector('b');
    const span = n.querySelector('span');
    if (b) b.textContent = asConcept ? t('Bewaard als concept.') : t('Nog niet opgeslagen.');
    if (span)
      span.textContent = asConcept
        ? t(
            'Je kunt dit scherm gerust sluiten: je vindt ze terug bij je recepten, met het label Concept. Keur ze goed als je ze hebt nagekeken.'
          )
        : t(
            'Controleer de recepten en klik op "Alle recepten opslaan". Sluit je Savour eerder, dan bieden we ze de volgende keer opnieuw aan.'
          );
  });
  document
    .querySelectorAll('[data-batch-save]')
    .forEach(b => (b.textContent = asConcept ? t('Alles goedkeuren') : t('Alle recepten opslaan')));
  if ($('batchRecipeGrid')) $('batchRecipeGrid').oninput = scheduleConceptSync;
  // Eén recept (bijv. uit een link of een foto) heet niet "Meerdere recepten importeren".
  const head = $('batchImport')?.querySelector('.section-head h2');
  if (head) head.textContent = batchDrafts.length === 1 ? t('Recept controleren') : t('Meerdere recepten importeren');
  const toCheck = batchDrafts.filter(
    r => batchEmpty(r) || r._needsReview || r._unclear?.length || batchLineChecks(r).length
  ).length;
  $('batchCount').innerHTML = batchDrafts.length
    ? `<span class="import-result"><b>${batchDrafts.length === 1 ? '1 recept gevonden' : `${batchDrafts.length} recepten gevonden`}</b><span class="${toCheck ? 'is-check' : 'is-ok'}">${toCheck ? `${toCheck} om na te kijken` : 'Alles duidelijk gelezen'}</span></span>`
    : '';
  // Een categorie uit een Excel-tabblad die nog niet bestaat staat er ook bij (wordt bij opslaan gemaakt).
  const catOptions = [
    'Eigen recepten',
    ...categories,
    ...new Set(
      batchDrafts.filter(r => r._newCategory && r.category && !categories.includes(r.category)).map(r => r.category)
    )
  ];
  $('batchRecipeGrid').innerHTML =
    batchDrafts
      .map(
        (r, i) =>
          `<article class="batch-recipe" data-batch-card="${i}"><div class="batch-recipe-head"><div><span class="batch-chip">Recept ${i + 1}</span>${r._conceptId ? ` <span class="batch-chip concept-chip">${esc(t('Concept'))}</span>` : ''}${batchEmpty(r) ? ' <span class="batch-chip batch-chip-warn">Geen ingrediënten gevonden</span>' : ''}${r._maybeIncomplete ? ' <span class="batch-chip batch-chip-warn">Mogelijk onvolledig</span>' : r._withoutAi ? ' <span class="batch-chip batch-chip-warn">Zonder AI · controleren</span>' : r._needsReview || r._unclear?.length ? ' <span class="batch-chip batch-chip-warn">Controleren</span>' : ''}${r._byAi ? ' <span class="batch-chip">AI</span>' : ''}<h3>${esc(r.title)}</h3></div><button type="button" class="batch-remove-btn" title="Recept verwijderen" aria-label="Recept ${i + 1} verwijderen" onclick="removeBatchDraft(${i})">×</button></div>${r.photo ? `<img class="batch-photo" src="${esc(r.photo)}" alt=""><button type="button" class="btn small batch-rotate" onclick="rotateBatchPhoto(${i})">↻ Draai foto</button>` : ''}${r._unclear?.length ? `<div class="batch-unclear"><b>Niet goed leesbaar, controleer:</b><ul translate="no">${r._unclear.map(u => `<li>${esc(u)}</li>`).join('')}</ul></div>` : ''}${batchLineChecksHtml(r, i)}<small>${r.ingredients.length} ingrediënten · ${r.steps.length} stappen${r.sourceFile ? ` · ${esc(r.sourceFile)}` : ''}</small>${batchAllergenCodesHtml(r, i)}${r._stepOnly?.length ? `<small class="batch-fixes">${t('Staat alleen in de bereiding, niet bij de ingrediënten gezet:')} <span translate="no">${r._stepOnly.map(esc).join(' · ')}</span></small>` : ''}${r._fixes?.length ? `<small class="batch-fixes">Automatisch verbeterd: <span translate="no">${r._fixes.map(f => `${esc(f.from)} → ${esc(f.to)}`).join(' · ')}</span></small>` : ''}${r._transcription?.length ? `<details class="batch-transcript"><summary>Zo las de AI het</summary><pre translate="no">${esc(r._transcription.join('\n'))}</pre>${r._model ? `<small>Gelezen met <span translate="no">${esc(r._model)}</span></small>` : ''}</details>` : ''}<div class="field" style="margin-top:12px"><label>Titel</label><input data-batch-title="${i}" value="${esc(r.title)}"></div><div class="field" style="margin-top:10px"><label>Ingrediënten</label><textarea class="batch-text" rows="${batchRows(r.ingredients)}" data-batch-ingredients="${i}">${esc(r.ingredients.join('\n'))}</textarea></div><div class="field" style="margin-top:10px"><label>Bereiding</label><textarea class="batch-text" rows="${batchRows(r.steps)}" data-batch-steps="${i}">${esc(r.steps.join('\n'))}</textarea></div><div class="field" style="margin-top:10px"><label>Opbrengst</label><input data-batch-yield="${i}" value="${esc(r.yield || '')}"></div><div class="field" style="margin-top:10px"><label>Categorie</label><select data-batch-category="${i}" onchange="batchDrafts[${i}]._categoryChosen=true;scheduleConceptSync()">${catOptions.map(c => `<option value="${esc(c)}" ${String(r.category || 'Eigen recepten') === String(c) ? 'selected' : ''}>${esc(c)}${categories.includes(c) || c === 'Eigen recepten' ? '' : ` (${esc(t('nieuw'))})`}</option>`).join('')}</select></div>${r._conceptId && batchDrafts.length > 1 ? `<div class="batch-approve"><button type="button" class="btn small gold" onclick="approveBatchDraft(${i})">${esc(t('Goedkeuren'))}</button></div>` : ''}</article>`
      )
      .join('') ||
    `<div class="empty" style="grid-column:1/-1">${esc(batchDrafts.emptiedByCook ? t('Je hebt alle recepten weggehaald. Er wordt niets opgeslagen.') : t('Geen afzonderlijke recepten herkend.'))}</div>`;
}

// Rommelige ingrediëntregels (readerLineChecks): per regel een voorstel. Wat de chef laat staan, vraagt Savour niet
// opnieuw.
function batchLineChecks(r) {
  const checks = readerLineChecks(r.ingredients);
  // Ook regels die geen ingrediënt zijn ("gas patronen", "laten trekken"), zoals bij Receptregels nakijken.
  for (const line of r.ingredients || [])
    if (!checks.some(c => c.line === line) && !recipePartName(line) && isNotIngredient(ingredientKey(line)))
      checks.push({ line, to: '', why: 'Geen ingrediënt', action: 'remove' });
  return checks.filter(c => !(r._lineKeep || []).includes(c.line));
}

const LINE_CHECK_LABEL = { replace: 'Overnemen', step: 'Naar bereiding', remove: 'Weghalen' };

function batchLineChecksHtml(r, i) {
  const checks = batchLineChecks(r);
  if (!checks.length) return '';
  const rows = checks
    .map(
      (c, n) =>
        `<li><span class="batch-line-from" translate="no">${esc(c.line)}</span>${c.action === 'replace' ? `<span class="autolink-arrow">→</span><b translate="no">${esc(c.to)}</b>` : ''}<small>${esc(t(c.why))}</small><span class="batch-line-actions"><button type="button" class="btn small gold" onclick="batchLineCheck(${i}, ${n}, 'ok')">${esc(t(LINE_CHECK_LABEL[c.action]))}</button><button type="button" class="btn small" onclick="batchLineCheck(${i}, ${n}, 'keep')">${esc(t('Laten staan'))}</button></span></li>`
    )
    .join('');
  const title = checks.length === 1 ? t('1 regel om na te kijken') : t(`${checks.length} regels om na te kijken`);
  const all =
    checks.length > 1
      ? `<button type="button" class="btn small" onclick="batchLineCheck(${i}, -1, 'ok')">${esc(t('Alle voorstellen overnemen'))}</button>`
      : '';
  return `<div class="batch-unclear batch-lines"><b>${title}</b><ul>${rows}</ul>${all}</div>`;
}

// Voorstel overnemen of laten staan. n = -1: alle voorstellen van dit recept.
function batchLineCheck(i, n, choice) {
  syncBatchDrafts();
  const r = batchDrafts[i];
  if (!r) return;
  const checks = batchLineChecks(r);
  for (const c of n < 0 ? checks : [checks[n]].filter(Boolean)) {
    if (choice === 'keep') {
      r._lineKeep = [...(r._lineKeep || []), c.line];
      continue;
    }
    const at = r.ingredients.indexOf(c.line);
    if (at < 0) continue;
    if (c.action === 'replace') r.ingredients[at] = c.to;
    else {
      r.ingredients.splice(at, 1);
      if (c.action === 'step') r.steps = [...r.steps, c.line];
    }
  }
  renderBatchDrafts();
}

function syncBatchDrafts() {
  batchDrafts = batchDrafts.map((r, i) => ({
    ...r,
    title: document.querySelector(`[data-batch-title="${i}"]`)?.value.trim() || r.title,
    ingredients: (document.querySelector(`[data-batch-ingredients="${i}"]`)?.value || '')
      .split('\n')
      .map(x => x.trim())
      .filter(Boolean),
    steps: (document.querySelector(`[data-batch-steps="${i}"]`)?.value || '')
      .split('\n')
      .map(x => x.trim())
      .filter(Boolean),
    yield: document.querySelector(`[data-batch-yield="${i}"]`)?.value.trim() || '',
    category: document.querySelector(`[data-batch-category="${i}"]`)?.value || 'Eigen recepten'
  }));
}

// Slaat gecontroleerde importrecepten op. Recepten die er al staan: de kok kiest overslaan of toch opslaan.
let batchSaving = false;
let batchSkippedDupes = 0; // overgeslagen omdat ze er al stonden; komt in de melding na opslaan
// Eén recept goedkeuren (approveBatchDraft): _importIndex van dat recept; null = alles.
let batchOnly = null;
// De andere recepten in het controlescherm terwijl er één wordt goedgekeurd (die blijven open).
let batchHeldBack = [];
async function saveBatchRecipes() {
  if (batchSaving) return;
  batchSaving = true;
  clearTimeout(conceptSyncTimer);
  // Eén recept: alleen dat recept in beeld en in batchDrafts, de rest erna weer terug (in dezelfde volgorde).
  syncBatchDrafts();
  const rest = batchOnly == null ? [] : batchDrafts.filter(d => d._importIndex !== batchOnly);
  batchHeldBack = rest;
  if (rest.length) {
    batchDrafts = batchDrafts.filter(d => d._importIndex === batchOnly);
    renderBatchDrafts();
  }
  try {
    await saveBatchRecipesOnce();
  } finally {
    batchSaving = false;
    batchHeldBack = [];
    if (rest.length) {
      batchDrafts = [...batchDrafts, ...rest].sort((a, b) => (a._importIndex ?? 0) - (b._importIndex ?? 0));
      renderBatchDrafts();
    }
  }
}

async function saveBatchRecipesOnce() {
  syncBatchDrafts();
  if (!currentUser || !batchDrafts.length) return persistBatchRecipes();
  // Staat een recept al in het receptenboek (of twee keer in deze import)? Dan beslist de kok, in één venster:
  // overslaan of toch opslaan. Precies hetzelfde (titel, opbrengst, ingrediënten, stappen) of alleen dezelfde naam
  // met een andere inhoud (bijv. een nieuwere versie). Het bestaande recept verandert nooit.
  // De concepten van deze import zelf staan al in het receptenboek: die tellen hier niet als "staat er al".
  const ownConcepts = new Set(batchDrafts.map(d => String(d._conceptId || '')).filter(Boolean));
  const others = recipes.filter(r => !ownConcepts.has(String(r.id)));
  const exactFps = new Set(others.map(recipeFingerprint));
  const titles = new Set(others.map(r => normalizeForCompare(r.title)));
  const seenFps = new Set();
  const seenTitles = new Set();
  const exact = [];
  const sameName = [];
  for (const r of batchDrafts) {
    const fp = recipeFingerprint(r);
    const title = normalizeForCompare(r.title);
    if (exactFps.has(fp) || seenFps.has(fp)) exact.push(r);
    else if (title && (titles.has(title) || seenTitles.has(title))) sameName.push(r);
    seenFps.add(fp);
    seenTitles.add(title);
  }
  let skipped = 0;
  if (exact.length || sameName.length) {
    const n = exact.length + sameName.length;
    const choices = [
      {
        value: 'skip',
        label: 'Overslaan',
        hint: 'Alleen de nieuwe recepten opslaan. Je bestaande recepten blijven zoals ze zijn.',
        primary: true
      },
      ...(exact.length && sameName.length
        ? [
            {
              value: 'changed',
              label: 'Alleen de gewijzigde opslaan',
              hint: 'Recepten met dezelfde naam maar een andere inhoud komen naast het bestaande recept; precies dezelfde sla je over.'
            }
          ]
        : []),
      {
        value: 'keep',
        label: 'Toch opslaan',
        hint: 'Ze komen er dan nog een keer bij, naast het bestaande recept.'
      }
    ];
    const names = [...exact, ...sameName].map(r => `• ${r.title}`).join('\n');
    const choice = await askChoice(
      `${n === 1 ? '1 recept staat' : `${n} recepten staan`} al in je receptenboek\n\n${names}`,
      choices
    );
    if (!choice) return;
    const drop = new Set(choice === 'skip' ? [...exact, ...sameName] : choice === 'changed' ? exact : []);
    if (drop.size) {
      skipped = drop.size;
      // De kok koos zelf "overslaan": dan ook het concept van dat recept weg (het bestand blijft bewaard).
      await deleteConcepts([...drop].map(r => r._conceptId));
      batchDrafts = batchDrafts.filter(r => !drop.has(r));
      renderBatchDrafts();
      if (!batchDrafts.length)
        return toast(
          `${skipped} ${skipped === 1 ? 'recept' : 'recepten'} overgeslagen: stond${skipped === 1 ? '' : 'en'} er al`
        );
    }
  }
  batchSkippedDupes = skipped;
  // Recepten zonder ingrediënten slaat Savour niet op: eerst vragen of de rest door mag.
  const empty = batchDrafts.filter(batchEmpty);
  if (empty.length) {
    const ok = await askConfirm(
      `${empty.length === 1 ? '1 recept heeft' : `${empty.length} recepten hebben`} geen ingrediënten\n\nDat is meestal geen recept, bijvoorbeeld een webpagina zonder recept. Savour slaat ${empty.length === 1 ? 'dat recept' : 'die recepten'} niet op. De rest opslaan?`,
      { confirmLabel: 'De rest opslaan' }
    );
    if (!ok) {
      document.querySelector('.batch-chip-warn')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    batchDrafts = batchDrafts.filter(r => !batchEmpty(r));
    renderBatchDrafts();
    if (!batchDrafts.length) return;
  }
  // Stonden er onleesbare stukken in? Eerst vragen of de chef ze heeft nagekeken.
  const unclear = batchDrafts.filter(r => r._unclear?.length);
  if (unclear.length) {
    const ok = await askConfirm(
      `Onleesbare stukken nagekeken?\n\nIn ${unclear.length === 1 ? '1 recept' : `${unclear.length} recepten`} stond tekst die de AI niet zeker kon lezen (geel gemarkeerd). Heb je die gecontroleerd en waar nodig verbeterd?`,
      { confirmLabel: 'Ja, opslaan' }
    );
    if (!ok) {
      document.querySelector('.batch-unclear')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
  }
  // Twijfelgevallen over de categorie: bij een paar recepten kiest de chef per recept in een venster.
  // Bij veel recepten (grote import) geen tientallen vensters: één melding, nalopen kan later.
  const doubtful = batchDrafts.filter(
    r => !r._categoryChosen && (suggestCategory(r.title)?.alternatives?.length || 0) > 0
  );
  if (doubtful.length > 5) {
    const ok = await askConfirm(
      `${doubtful.length} recepten passen bij meerdere categorieën\n\nSavour kiest per recept de meest waarschijnlijke. Je kunt ze daarna nalopen met "Categorieën voorstellen" op de pagina Categorieën.`,
      { confirmLabel: 'Opslaan' }
    );
    if (!ok) return;
  } else {
    for (const r of doubtful) {
      const chosen = await chooseDoubtfulCategory(r.title, r.category);
      if (!chosen) return;
      r.category = chosen;
      r._categoryChosen = true;
    }
  }
  renderBatchDrafts();
  return persistBatchRecipes();
}

async function persistBatchRecipes() {
  if (!currentUser) {
    toast('Log eerst in om recepten op te slaan');
    return;
  }
  syncBatchDrafts();
  if (!batchDrafts.length) {
    toast('Geen recepten om op te slaan');
    return;
  }
  // Gratis account: alleen opslaan wat binnen de 100 recepten past; de rest blijft hier staan.
  // Een concept staat er al (telt al mee): goedkeuren kan altijd.
  const fresh = batchDrafts.filter(d => !d._conceptId);
  const room = recipeRoomLeft();
  if (room === 0 && fresh.length === batchDrafts.length) return checkRecipeRoom(1);
  if (room < fresh.length) {
    const ok = await askConfirm(
      `Je gratis account heeft nog ruimte voor ${room} recepten\n\nSavour slaat de eerste ${room} op. De andere ${fresh.length - room} blijven hier staan; met Savour Pro bewaar je onbeperkt recepten.`,
      { confirmLabel: `${room} opslaan` }
    );
    if (!ok) return;
  }
  const laterSet = new Set(fresh.slice(room));
  const later = batchDrafts.filter(d => laterSet.has(d));
  const queue = batchDrafts.filter(d => !laterSet.has(d));
  const btn = $('batchSaveBtn');
  const saveLabel = btn.textContent;
  // Beide opslaan-knoppen (boven en onder) tegelijk uit, zodat niemand twee keer opslaat.
  document.querySelectorAll('[data-batch-save]').forEach(b => (b.disabled = true));
  btn.textContent = t('Opslaan…');
  noteFirstRecipe();
  let saved = 0;
  const failures = [];
  const failedDrafts = [];
  // Wat echt is opgeslagen, zoals de kok het heeft goedgekeurd: daar leert de Savour-lezer van.
  const savedDrafts = [];
  try {
    // Categorieën één keer ophalen in plaats van per recept.
    const categoryIdByName = await categoryIdsByName(batchDrafts);
    const rowFor = r => batchRecipeRow(r, categoryIdByName);
    // Concepten: bijwerken met wat de kok nu ziet en goedkeuren (status leeg). Het kladje en de herkomst staan er al.
    const concepts = queue.filter(d => d._conceptId);
    for (const [n, r] of concepts.entries()) {
      btn.textContent = `${t('Goedkeuren…')} ${n}/${concepts.length}`;
      const { user_id, photo_url, ...row } = rowFor(r);
      const { data: one, error: rowError } = await supabaseClient
        .from('recipes')
        .update({ ...row, status: null })
        .eq('id', r._conceptId)
        .eq('user_id', currentUser.id)
        .select('id');
      if (rowError || !one?.length) {
        console.error('Concept goedkeuren', r.title, rowError);
        failures.push({ title: r.title, error: rowError?.message || 'Goedkeuren mislukt' });
        failedDrafts.push(r);
      } else {
        saved++;
        savedDrafts.push(r);
      }
    }
    const inserts = queue.filter(d => !d._conceptId);
    // In blokken van 50; mislukt een blok, dan per recept, zodat we weten welke het niet haalden.
    const BLOCK = 50;
    for (let start = 0; start < inserts.length; start += BLOCK) {
      const block = inserts.slice(start, start + BLOCK);
      btn.textContent = `${t('Opslaan…')} ${start} / ${inserts.length}`;
      const { data: inserted, error } = await supabaseClient.from('recipes').insert(block.map(rowFor)).select('id');
      if (!error) {
        saved += block.length;
        savedDrafts.push(...block);
        await saveRecipeSources(block, inserted);
        saveImportOrigins(block, inserted);
        continue;
      }
      for (const r of block) {
        const { data: one, error: rowError } = await supabaseClient.from('recipes').insert(rowFor(r)).select('id');
        if (rowError) {
          console.error('Batch opslaan', r.title, rowError);
          failures.push({ title: r.title, error: rowError.message || 'Opslaan mislukt' });
          failedDrafts.push(r);
        } else {
          saved++;
          savedDrafts.push(r);
          await saveRecipeSources([r], one);
          saveImportOrigins([r], one);
        }
      }
    }
    // Op de achtergrond: de kok wacht hier niet op (zie reader-learning.js).
    reportReaderLearning(savedDrafts);
    // Wat niet is opgeslagen blijft staan, zodat de chef het opnieuw kan proberen.
    batchDrafts = [...failedDrafts, ...later];
    // Opgeslagen AI-resultaten afmelden, zodat Savour ze niet opnieuw aanbiedt.
    await markImportSaved(savedDrafts);
    await loadDatabaseState();
    if (failures.length || later.length) {
      toast(`${saved} recepten opgeslagen · ${failures.length + later.length} niet opgeslagen`);
      const limitNote = later.length
        ? `<br><span class="batch-warning">${later.length} recepten passen niet meer in je gratis account. Met Savour Pro sla je ze alsnog op.</span> <button type="button" class="btn small gold" onclick="openPublicInfo('pro')">Bekijk Savour Pro</button>`
        : '';
      $('batchStatus').innerHTML =
        `${esc(String(saved))} recepten opgeslagen.${failures.length ? `<br><span class="muted">Niet opgeslagen: ${failures.map(f => esc(f.title)).join(', ')}</span>` : ''}${limitNote}`;
      renderBatchDrafts();
    } else {
      // Ook laten zien wat er bewust is overgeslagen, zodat het aantal klopt met wat de kok zag.
      toast(
        batchSkippedDupes
          ? `${saved} recepten opgeslagen · ${batchSkippedDupes} overgeslagen (stond${batchSkippedDupes === 1 ? '' : 'en'} er al)`
          : `${saved} recepten opgeslagen`
      );
      batchSkippedDupes = 0;
      // Eén recept goedgekeurd terwijl er nog meer klaarstaan: in het controlescherm blijven.
      if (!batchHeldBack.length) {
        go('recipes');
        offerFirstRecipeStep(recipes.find(r => !r.concept && r.title === savedDrafts[0]?.title)?.id);
      }
    }
  } catch (e) {
    console.error(e);
    toast(e.message || 'De batch kon niet worden afgerond');
  } finally {
    document.querySelectorAll('[data-batch-save]').forEach(b => (b.disabled = false));
    btn.textContent = saveLabel;
  }
}

// Het originele kladje apart bewaren (tabel recipe_sources), zodat je het terugziet via "Origineel bekijken".
// Bestaat die tabel nog niet (SQL niet uitgevoerd), dan wordt het kladje zoals vroeger de receptfoto.
// Eén kladje per keer: twintig foto's van elk bijna 1 MB in één keer liep vast op de tijdslimiet van de database,
// waarna alle kladjes in de recepten belandden en de bibliotheek te zwaar werd om te laden (10-11-2026).
// Kladje (data-URL) als bestand in de privé-bucket recipe-sources: <user_id>/<recept-id>.jpg. Geeft het pad terug,
// of '' als het niet lukte (dan bewaart saveRecipeSources het zoals vroeger in de database).
async function uploadRecipeSourceImage(recipeId, dataUrl) {
  try {
    const m = String(dataUrl || '').match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/s);
    if (!m) return '';
    const bin = atob(m[2]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const ext = m[1] === 'image/png' ? 'png' : m[1] === 'image/webp' ? 'webp' : 'jpg';
    const path = `${currentUser.id}/${recipeId}.${ext}`;
    const { error } = await supabaseClient.storage
      .from('recipe-sources')
      .upload(path, new Blob([bytes], { type: m[1] }), { upsert: true, contentType: m[1] });
    if (error) throw error;
    return path;
  } catch (e) {
    console.warn('Kladje naar de opslag lukte niet; bewaard in de database', e?.message || e);
    return '';
  }
}

async function saveRecipeSources(drafts, rows) {
  const pairs = drafts.map((d, i) => [d, rows?.[i]?.id]).filter(([d, id]) => d._fromPhoto && d.photo && id);
  let failed = 0;
  for (const [d, id] of pairs) {
    const image = await shrinkSourceImage(d.photo);
    // Eerst naar de opslag (bucket recipe-sources); lukt dat niet, dan zoals vroeger in de database, zodat het
    // kladje nooit verloren gaat (het nachtelijk onderhoud verhuist het later alsnog, api/_lib/onderhoud.js).
    const path = await uploadRecipeSourceImage(id, image);
    const row = path
      ? { recipe_id: id, user_id: currentUser.id, image_path: path }
      : { recipe_id: id, user_id: currentUser.id, image };
    let { error } = await supabaseClient.from('recipe_sources').insert(row);
    if (error && !['42P01', 'PGRST205'].includes(error.code))
      ({ error } = await supabaseClient.from('recipe_sources').insert(row));
    if (!error) {
      recipeSourceIds.add(String(id));
      continue;
    }
    if (['42P01', 'PGRST205'].includes(error.code)) {
      // Tabel bestaat niet: zoals vroeger wordt het kladje de receptfoto.
      await supabaseClient.from('recipes').update({ photo_url: d.photo }).eq('id', id).eq('user_id', currentUser.id);
      continue;
    }
    console.warn('Origineel apart bewaren lukte niet', error);
    failed++;
  }
  // Het recept zelf is bewaard; alleen het origineel ontbreekt. Dat mag de kok weten.
  if (failed) toast(`Het origineel van ${failed} recepten kon niet worden bewaard`);
}

// Slepen en neerzetten van bestanden: overal op Recept toevoegen, niet alleen op het importvak.
function setupImportDropZone() {
  const view = $('import');
  const drop = $('importDrop');
  if (!view || !drop) return;
  // Oudere telefoons kunnen geen hele map kiezen: dan die knop niet tonen.
  if (!('webkitdirectory' in $('importFolder'))) $('importOptionFolder').style.display = 'none';
  const hasFiles = e => Array.from(e.dataTransfer?.types || []).includes('Files');
  const mark = on => {
    view.classList.toggle('is-dropping', on);
    drop.style.borderColor = on ? 'var(--gold)' : '';
  };
  ['dragenter', 'dragover'].forEach(ev =>
    view.addEventListener(ev, e => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      mark(true);
    })
  );
  view.addEventListener('dragleave', e => {
    if (!view.contains(e.relatedTarget)) mark(false);
  });
  view.addEventListener('drop', e => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    mark(false);
    const files = normalizeImportFiles(e.dataTransfer.files);
    if (!files.length) return;
    // Buiten het importvak neergezet: dan mag elk soort bestand.
    if (!e.target.closest('#importDrop')) {
      showImportPanel();
      selectImportSource('all');
    }
    setImportFiles(files);
  });
}

// ---- Bestaande recepten opschonen (2026-11-11) ----
// Na een import uit tekst met opmaak (bijv. uit ChatGPT) kunnen er "# Ingredients", "(Source: …)" of hele
// ingrediëntenlijsten op één regel tussen de ingrediënten staan. Savour vraagt één keer of het die recepten
// mag opschonen. Er verandert geen woord of hoeveelheid; de oude versie wordt bewaard (recipe_tidy_backups).
// Regels: tidyRecipeLines in recipe-reader.js. SQL: supabase/2026-11-11-recepten-opschonen.sql.
function recipeTidyCandidates() {
  return (recipes || [])
    .filter(r => r && !r.teamId)
    .map(r => ({ r, t: tidyRecipeLines(r) }))
    .filter(x => x.t.changed > 0);
}

// Kort voorbeeld voor in het venster: hoe de ingrediënten er nu uitzien en daarna.
function recipeTidyExample(list) {
  const pick = list.find(x => x.r.ingredients.some(l => readerSplitRunOn(l).length > 1)) || list[0];
  const short = lines => {
    // Kort houden: het venster moet ook op een telefoon passen.
    const shown = lines.slice(0, 4).map(l => (l.length > 50 ? `${l.slice(0, 47)}…` : l));
    return shown.join('\n') + (lines.length > 4 ? `\n… (+${lines.length - 4})` : '');
  };
  // Laat zien wat er echt verandert: de ingrediënten, of anders de bereiding.
  const field = JSON.stringify(pick.r.ingredients) !== JSON.stringify(pick.t.ingredients) ? 'ingredients' : 'steps';
  return `${t('Voorbeeld')}: ${pick.r.title}\n\n${t('Nu')}:\n${short(pick.r[field] || [])}\n\n${t('Na opschonen')}:\n${short(pick.t[field] || [])}`;
}

async function offerRecipeTidy() {
  if (!currentUser || demoMode || importBusy || batchDrafts.length) return;
  const list = recipeTidyCandidates();
  if (!list.length) return;
  // Al eens gevraagd (of de tabel bestaat nog niet)? Dan niet opnieuw.
  const { data, error } = await supabaseClient
    .from('recipe_tidy_offers')
    .select('answer')
    .eq('user_id', currentUser.id)
    .maybeSingle();
  if (error || data) return;
  // Staat er al een ander venster open (welkom, openstaande imports)? Even wachten.
  for (let i = 0; i < 60 && dialogResolve; i++) await new Promise(r => setTimeout(r, 1000));
  if (dialogResolve || importBusy || batchDrafts.length) return;
  const choice = await askChoice(
    `${t('Je recepten opschonen?')}\n\n${list.length} ${t('recepten kunnen netter: resten van het importeren (zoals "# Ingredients" of "(Source: …)"), alle ingrediënten op één regel, of de hoeveelheid achter het ingrediënt ("Boter 250 g"), waardoor omrekenen niet werkt. Savour kan dit voor je opschonen: kopjes en opmaak weg, de bron naar de beschrijving, elk ingrediënt op een eigen regel en de hoeveelheid vooraan ("250 g boter"). Geen hoeveelheid verandert, en je huidige versie wordt bewaard.')}\n\n${recipeTidyExample(list)}`,
    [
      { value: 'ja', label: t('Ja, opschonen'), primary: true },
      { value: 'nee', label: t('Nee, laten zoals het is'), hint: t('Savour vraagt het niet opnieuw.') }
    ]
  );
  if (choice === 'nee') {
    await supabaseClient
      .from('recipe_tidy_offers')
      .upsert({ user_id: currentUser.id, answer: 'nee', recipes_changed: 0 });
    return;
  }
  if (choice !== 'ja') return;
  await runRecipeTidy(list);
}

async function runRecipeTidy(list) {
  toast(`${list.length} ${t('recepten worden opgeschoond…')}`);
  let done = 0;
  let failed = 0;
  // Eerst de huidige versie bewaren, in blokken; lukt dat niet, dan dat recept niet aanpassen.
  for (let start = 0; start < list.length; start += 50) {
    const block = list.slice(start, start + 50);
    const { error } = await supabaseClient.from('recipe_tidy_backups').insert(
      block.map(({ r }) => ({
        user_id: currentUser.id,
        recipe_id: r.dbId || r.id,
        before: { ingredients: r.ingredients, steps: r.steps, description: r.description || '' }
      }))
    );
    if (error) {
      console.warn('Back-up vóór opschonen mislukt', error);
      failed += block.length;
      continue;
    }
    // Vijf tegelijk bijwerken: snel genoeg, zonder de database te overladen.
    for (let i = 0; i < block.length; i += 5) {
      const results = await Promise.all(
        block.slice(i, i + 5).map(({ r, t: tidy }) =>
          supabaseClient
            .from('recipes')
            .update({ ingredients: tidy.ingredients, steps: tidy.steps, description: tidy.description || null })
            .eq('id', r.dbId || r.id)
            .eq('user_id', currentUser.id)
            .select('id')
        )
      );
      results.forEach(res => (res.error || !res.data?.length ? failed++ : done++));
    }
  }
  await supabaseClient
    .from('recipe_tidy_offers')
    .upsert({ user_id: currentUser.id, answer: 'ja', recipes_changed: done });
  await loadDatabaseState().catch(() => {});
  if (typeof renderRecipes === 'function') renderRecipes();
  toast(
    failed
      ? `${done} ${t('recepten opgeschoond')} · ${failed} ${t('niet gelukt')}`
      : `${done} ${t('recepten opgeschoond')}`
  );
}
