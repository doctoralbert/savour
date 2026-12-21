// Pakbon of factuur lezen voor de foodcost (2026-12-20). PDF, Excel, csv en geplakte tekst leest Savour zelf
// (js/features/delivery-reader.js, gratis). Een foto of scan schrijft de AI over (Pro, telt als AI-import). Daarna
// kijkt de kok elke regel na; opslaan en ongedaan maken gaan via de prijslijst-import (saveCostImportRows).

let deliveryImport = null; // { supplierId, newSupplier, date, vat, lines, skipped, images, fileName, … }

const DELIVERY_ACCEPT = '.pdf,.xlsx,.csv,.txt,image/*';
const DELIVERY_PHOTOS_MAX = 10;

// Wat er bij een regel staat als Savour twijfelt, en wat Savour zelf heeft uitgerekend.
const DELIVERY_DOUBTS = {
  som: 'Aantal × prijs komt niet uit op het bedrag. Kijk de prijs na.',
  pack: 'Hoeveel zit er in één verpakking? Vul dat in, bijvoorbeeld 5 kg.',
  packs: 'Er staan twee maten in de naam. Kijk na wat er in de verpakking zit.',
  prijs: 'Is dit de prijs per verpakking, of het bedrag van de hele regel?',
  korting: 'Er staat korting bij. Kijk na of de prijs met korting is.',
  naam: 'De naam is niet goed te lezen.',
  lezen: 'Niet goed leesbaar op de foto. Kijk deze regel na.',
  sprong: 'Deze prijs is heel anders dan je vorige. Klopt hij?'
};
const DELIVERY_NOTES = {
  kilo: 'prijs per kilo of liter, nagerekend op het bedrag',
  berekend: 'uitgerekend: bedrag gedeeld door het aantal',
  korting: 'korting van deze regel is eraf',
  eerder: 'verpakking van je vorige bon'
};
const DELIVERY_SKIPPED = {
  kosten: 'statiegeld of kosten',
  retour: 'retour of creditregel',
  gratis: 'gratis',
  'geen prijs': 'geen prijs op de bon'
};

function openDeliveryImport(supplierId = '') {
  if (!costCanEdit()) return costProNotice();
  deliveryImport = { supplierId: String(supplierId || ''), newSupplier: '', date: '', vat: 0, lines: [], skipped: [] };
  costDialog(
    `<h2 class="sv-dialog-title">${esc(t('Pakbon of factuur lezen'))}</h2><p class="kp-why">${esc(t('Savour haalt de prijzen van je leverancier van de bon en rekent elke regel na. Jij kijkt ze na; er wordt pas iets opgeslagen als jij dat zegt.'))}</p><div class="kp-dl-ways"><label class="kp-dl-way is-photo">${icon('camera')}<b>${esc(t('Foto maken'))}</b><small>${esc(t('De AI leest de bon. Meer pagina’s? Voeg ze daarna toe.'))}</small><input type="file" accept="image/*" capture="environment" hidden onchange="readDeliveryFiles(this.files);this.value=''"></label><label class="kp-dl-way">${icon('download')}<b>${esc(t('Bestand kiezen'))}</b><small>${esc(t('PDF, Excel, csv of foto’s van één bon.'))}</small><input type="file" accept="${DELIVERY_ACCEPT}" multiple hidden onchange="readDeliveryFiles(this.files);this.value=''"></label></div><label class="product-field"><span>${esc(t('Of plak de regels uit een e-mail'))}</span><textarea class="sv-dialog-input" id="deliveryText" rows="5" placeholder="${esc(t('Bijvoorbeeld: Roomboter 10 x 250 g 2 18,90 37,80'))}"></textarea></label><div class="kp-actions"><button type="button" class="btn" onclick="readDeliveryText()">${esc(t('Lezen'))}</button></div><p class="kp-note">${esc(t('PDF, Excel en tekst leest Savour zelf. Een foto of scan telt als AI-import.'))}</p>`,
    'kp-import kp-delivery'
  );
}

function deliveryBusy(text) {
  costDialog(
    `<div class="kp-dl-busy" role="status"><span class="kp-dl-spin" aria-hidden="true"></span><h2 class="sv-dialog-title">${esc(t('Bezig met lezen…'))}</h2><p class="kp-why">${esc(text)}</p></div>`,
    'kp-import kp-delivery'
  );
}

// ---- Lezen ----

// Eén bon: een of meer foto's, of één bestand. Bij "pagina toevoegen" komen de regels erbij.
async function readDeliveryFiles(list, add = false) {
  const files = [...(list || [])];
  if (!files.length || !deliveryImport) return;
  const isImage = f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic)$/i.test(f.name);
  const photos = files.filter(isImage);
  if (!photos.length && files.length > 1)
    return toast(t('Kies één bestand tegelijk. Alleen foto’s van dezelfde bon kun je samen kiezen.'));
  if (photos.length && photos.length < files.length)
    return toast(t('Kies foto’s of een bestand, niet allebei tegelijk.'));
  if (photos.length > DELIVERY_PHOTOS_MAX) return toast(t('Kies hooguit 10 foto’s van één bon.'));
  const name = files[0].name.toLowerCase();
  if (/\.(xls|docx?)$/.test(name))
    return toast(t('Dit soort bestand kan Savour hier niet lezen. Sla het op als PDF of .xlsx, of plak de tekst.'));
  if (photos.length && !deliveryAiAllowed()) return;
  // Sluit de kok het venster tijdens het lezen, dan mag het resultaat geen nieuwe bon overschrijven.
  const di = deliveryImport;
  di.fileName = di.fileName || files[0].name;
  deliveryBusy(photos.length ? t('De AI schrijft de bon over. Dit duurt even.') : files[0].name);
  try {
    if (photos.length) {
      for (const photo of photos) {
        const uploadId = await registerImportUpload(photo);
        const image = await enhanceForReading(await compressPhoto(photo, 2400));
        await deliveryAiPage(di, { image, filename: photo.name, upload_id: uploadId }, image);
      }
    } else await deliveryReadFile(di, files[0]);
    if (deliveryStillOpen(di)) deliveryFinish(di);
  } catch (e) {
    console.warn(e);
    if (!deliveryStillOpen(di)) return;
    if (add || di.lines.length) renderDeliveryReview();
    else openDeliveryImport(di.supplierId);
    toast(e?.delivery ? e.message : t(e?.message || 'Deze bon kon niet worden gelezen.'));
  }
}
const deliveryStillOpen = di => deliveryImport === di && !!document.querySelector('#costDialog .kp-delivery');
function deliveryAiAllowed() {
  if (demoMode) {
    toast(t('Een foto laten lezen kan niet in de demo. Probeer een PDF of plak de tekst.'));
    return false;
  }
  if (isPro()) return true;
  askForPro(t('Een foto van je pakbon'));
  return false;
}

async function deliveryReadFile(di, file) {
  const name = file.name.toLowerCase();
  const uploadId = await registerImportUpload(file);
  di.uploadIds = [...(di.uploadIds || []), uploadId].filter(Boolean);
  let rows = [];
  if (name.endsWith('.xlsx')) {
    await ensureJSZip();
    rows = (await costReadXlsx(file)).map(deliveryGridRow);
  } else if (name.endsWith('.csv')) rows = costReadDelimited(await file.text()).map(deliveryGridRow);
  else if (name.endsWith('.pdf')) {
    const pdf = await openPdf(file);
    for (let i = 1; i <= pdf.numPages; i++)
      rows.push(...deliveryPdfRows((await (await pdf.getPage(i)).getTextContent()).items));
    if (!rows.length) return deliveryReadScan(di, file, pdf, uploadId);
  } else rows = deliveryTextRows(await file.text());
  deliveryAdd(di, deliveryRead(rows), rows.map(r => r.map(c => c.text).join('   ')).join('\n'));
}
// Een gescande PDF heeft geen tekst: elke pagina is een foto.
async function deliveryReadScan(di, file, pdf, uploadId) {
  if (demoMode || !isPro())
    throw Object.assign(new Error(t('Dit is een gescande PDF. Die leest alleen de AI, met Savour Pro.')), {
      delivery: true
    });
  const pages = Math.min(pdf.numPages, DELIVERY_PHOTOS_MAX);
  if (
    !(await askConfirm(
      `${t('Deze PDF is een scan')}\n\n${t('Alleen de AI kan hem lezen. Aantal AI-imports dat dit kost:')} ${pages}`,
      { confirmLabel: t('Met de AI lezen') }
    ))
  )
    throw Object.assign(new Error(t('Lezen gestopt.')), { delivery: true });
  for (let i = 1; i <= pages; i++) {
    const image = await pdfPageImage(pdf, i);
    await deliveryAiPage(di, { image, filename: `${file.name} (${i})`, upload_id: uploadId }, image);
  }
}
async function deliveryAiPage(di, body, image = '') {
  di.uploadIds = [...new Set([...(di.uploadIds || []), body.upload_id].filter(Boolean))];
  const [doc] = await callAiImportWithRetry({ ...body, mode: 'pakbon' });
  // Deze uitkomst is geen recept: niet meenemen bij "opgeslagen recepten".
  if (doc?._resultId) importResultIds.delete(doc._resultId);
  if (image) di.images = [...(di.images || []), image];
  di.byAi = true;
  deliveryAdd(di, deliveryFromAi(doc));
}

function readDeliveryText() {
  const text = $('deliveryText')?.value || '';
  if (!text.trim()) return $('deliveryText')?.focus();
  deliveryImport.fileName = t('geplakte tekst');
  deliveryAdd(deliveryImport, deliveryRead(deliveryTextRows(text)), text);
  deliveryFinish(deliveryImport);
}

// Regels van een (volgende) pagina erbij; leverancier en datum alleen als die nog leeg zijn.
function deliveryAdd(di, read, text = '') {
  di.text = [di.text, text].filter(Boolean).join('\n');
  di.noPrices = (di.noPrices || 0) + read.noPrices;
  di.skipped.push(...read.skipped);
  if (!di.date && read.date) di.date = read.date;
  if (!di.supplierId && !di.newSupplier) deliverySetSupplier(di, read.supplier, text);
  di.lines.push(...read.lines.map(l => ({ ...l, use: false })));
}
// Een bekende leverancier herkent Savour aan zijn naam op de bon. Anders een voorstel: bij de AI (die leest wie de
// afzender is) staat de naam klaar, bij tekst kan de kok hem kiezen.
function deliverySetSupplier(di, name, text) {
  const plain = s => productKey(String(s).replace(/\b(?:b\.?v|n\.?v|v\.?o\.?f|gmbh|ltd|s\.?l|s\.?a)\b\.?/gi, ''));
  const hay = ` ${plain(`${name} ${text}`)} `;
  // "Groothandel" of "Horeca" staat op elke bon: zo'n naam telt alleen als hij precies gelijk is.
  const common =
    /^(?:(?:groothandel|horeca|leverancier|wholesale|wholesaler|foodservice|slager|bakker|vis|vlees|groente|fruit|en|and|the|de|het)\s*)+$/i;
  const known = costData.suppliers.find(s => {
    const own = plain(s.name);
    return own === plain(name) || (own.length > 2 && !common.test(own) && hay.includes(` ${own} `));
  });
  if (known) di.supplierId = String(known.id);
  else if (name) {
    di.proposed = name;
    if (di.byAi) di.newSupplier = name;
  }
}

function deliveryFinish(di) {
  if (!di.lines.length) {
    const text = di.text;
    const noPrices = di.noPrices;
    (di.uploadIds || []).forEach(id => setImportUploadStatus(id, { status: 'mislukt', note: 'Pakbon: geen prijzen' }));
    openDeliveryImport(di.supplierId);
    if (noPrices)
      return toast(t('Op deze bon staan geen prijzen. Neem de factuur van deze levering, daar staan ze wel op.'));
    return text && deliveryCanAskAi() ? deliveryOfferAi(text, di) : toast(t('Savour vond geen prijzen op deze bon.'));
  }
  (di.uploadIds || []).forEach(id =>
    setImportUploadStatus(id, { status: 'gelezen', note: `Pakbon: ${di.lines.length} regels` })
  );
  di.lines.forEach(l => deliveryMatch(di, l, true));
  renderDeliveryReview();
}
const deliveryCanAskAi = () => !demoMode && isPro();
async function deliveryOfferAi(text, di) {
  const yes = await askConfirm(
    `${t('De Savour-lezer komt er niet uit')}\n\n${t('Wil je de AI deze bon laten lezen? Dat telt als 1 AI-import.')}`,
    { confirmLabel: t('Met de AI lezen') }
  );
  if (yes) await deliveryReadWithAi(text, di);
}
// Tekst die Savour niet goed kon indelen, alsnog door de AI. De eerdere regels vervallen: anders staat alles dubbel.
async function deliveryReadWithAi(text = deliveryImport?.text, from = deliveryImport) {
  if (!text || !deliveryCanAskAi()) return;
  const fresh = { ...from, lines: [], skipped: [], noPrices: 0, text: '' };
  deliveryImport = fresh;
  deliveryBusy(t('De AI schrijft de bon over. Dit duurt even.'));
  try {
    await deliveryAiPage(fresh, { text, filename: fresh.fileName, upload_id: fresh.uploadIds?.[0] });
    if (deliveryStillOpen(fresh)) deliveryFinish(fresh);
  } catch (e) {
    console.warn(e);
    if (!deliveryStillOpen(fresh)) return;
    if (from.lines.length) {
      deliveryImport = from;
      renderDeliveryReview();
    } else openDeliveryImport(fresh.supplierId);
    toast(t(e?.message || 'Deze bon kon niet worden gelezen.'));
  }
}

// ---- Koppelen en vergelijken ----

// Welk product is dit? Op artikelnummer van deze leverancier, anders op precies dezelfde naam.
function deliveryMatch(di, l, choose = false) {
  const byCode = costCodeIndex(di.supplierId);
  const named = costData.products.find(p => p.name.trim().toLowerCase() === l.name.toLowerCase());
  const byName = named || costProductIndex().get(productKey(l.name)) || null;
  const otherCode = byName && l.code && [...byCode.values()].includes(byName);
  l.match = (l.code && byCode.get(l.code)) || (byName && !otherCode ? byName : null);
  l.doubts = l.doubts.filter(d => d !== 'sprong');
  l.change = null;
  l.known = false;
  const now = l.match ? costCurrentPrice(l.match) : null;
  // Zelfde artikelnummer als een vorige bon, maar nu zonder inhoud: dan geldt de verpakking van toen. De kok ziet dat.
  if (choose && !l.pack && l.code && l.match) {
    const earlier = costPricesOf(l.match).find(
      p => p.code === l.code && String(p.supplier_id || '') === String(di.supplierId || '')
    );
    if (earlier) {
      l.pack = { qty: Number(earlier.pack_qty), unit: earlier.pack_unit };
      l.packText = earlier.pack_text || fcQty(l.pack.qty, l.pack.unit);
      l.doubts = l.doubts.filter(d => d !== 'pack');
      l.notes.push('eerder');
    }
  }
  if (now && l.pack && l.price > 0) {
    const price = deliveryNet(di, l);
    const before = fcUnitPrice(now.price, null);
    const after = price / l.pack.qty;
    if (before?.unit === l.pack.unit && before.perUnit > 0) {
      l.change = (after / before.perUnit - 1) * 100;
      if (!l.seen && (after / before.perUnit > 1.7 || after / before.perUnit < 0.55)) l.doubts.push('sprong');
    }
    l.older = !!di.date && String(now.price.valid_from).slice(0, 10) > di.date;
    l.known = !!costSamePrice({
      product_id: l.match.id,
      supplier_id: di.supplierId,
      pack_qty: l.pack.qty,
      pack_unit: l.pack.unit,
      price,
      valid_from: di.date || undefined
    });
  }
  // Aangevinkt staat alleen wat Savour zeker las en nog niet had.
  if (choose) l.use = !!l.pack && l.price > 0 && !l.doubts.length && !l.known;
}
const deliveryNet = (di, l) => Math.round((di.vat ? fcWithoutVat(l.price, di.vat) : l.price) * 10000) / 10000;

// ---- Nakijken ----

function renderDeliveryReview() {
  const di = deliveryImport;
  const supplier = costSupplier(di.supplierId);
  const options = [
    `<option value="">${esc(fcT('Geen leverancier'))}</option>`,
    ...(di.proposed
      ? [`<option value="new"${di.newSupplier ? ' selected' : ''}>${esc(fcT('Nieuw:'))} ${esc(di.proposed)}</option>`]
      : []),
    ...costData.suppliers.map(
      s => `<option value="${esc(s.id)}"${String(s.id) === di.supplierId ? ' selected' : ''}>${esc(s.name)}</option>`
    ),
    `<option value="add">${esc(fcT('Andere leverancier toevoegen…'))}</option>`
  ].join('');
  const vat = [0, 9, 21, 7, 19, 10, 5.5]
    .map(
      v =>
        `<option value="${v}"${di.vat === v ? ' selected' : ''}>${esc(v ? fcT('met {pct} btw (Savour haalt die eraf)').replace('{pct}', fcPct(v)) : fcT('zonder btw'))}</option>`
    )
    .join('');
  const doubtful = di.lines.filter(l => l.doubts.length).length;
  const aiHelp =
    !di.byAi && di.text && deliveryCanAskAi() && doubtful > di.lines.length / 3
      ? `<button type="button" class="btn-quiet" onclick="deliveryReadWithAi()">${esc(t('Veel twijfels? Laat de AI de bon lezen (1 AI-import)'))}</button>`
      : '';
  const photos = di.images?.length
    ? `<details class="kp-dl-photo"><summary>${esc(t('Bon ernaast bekijken'))}</summary>${di.images.map(src => `<img src="${esc(src)}" alt="${esc(t('Foto van de bon'))}">`).join('')}</details>`
    : '';
  const skipped = di.skipped.length
    ? `<details class="kp-dl-skipped"><summary><span>${esc(t('Niet overgenomen'))}</span> <span class="kp-n">${di.skipped.length}</span></summary><ul>${di.skipped.map(l => `<li><span translate="no">${esc(l.name || l.raw)}</span><small>${esc(t(DELIVERY_SKIPPED[l.skip] || ''))}</small></li>`).join('')}</ul></details>`
    : '';
  const discount =
    Number(supplier?.discount_pct) > 0
      ? `<p class="kp-note"><span>${esc(t('Bij deze leverancier staat een vaste korting ingesteld. Savour haalt die ook van deze prijzen af:'))}</span> <span class="kp-n">${fcPct(Number(supplier.discount_pct))}</span></p>`
      : '';
  const more =
    di.images?.length && di.images.length < DELIVERY_PHOTOS_MAX
      ? `<label class="btn">${esc(t('Pagina toevoegen'))}<input type="file" accept="image/*" multiple hidden onchange="readDeliveryFiles(this.files,true);this.value=''"></label>`
      : '';
  costDialog(
    `<h2 class="sv-dialog-title">${esc(t('Bon nakijken'))}</h2><p class="kp-why">${esc(t('Aangevinkt wordt opgeslagen als nieuwe inkoopprijs; oude prijzen blijven bewaard. Waar Savour twijfelt, staat het vinkje uit.'))}</p><div class="kp-row kp-dl-top"><label class="product-field"><span>${esc(t('Leverancier'))}</span><select class="sv-dialog-input" translate="no" onchange="setDeliverySupplier(this.value)">${options}</select></label><label class="product-field"><span>${esc(t('Datum van de bon'))}</span><input class="sv-dialog-input" type="date" value="${esc(di.date)}" max="${new Date().toISOString().slice(0, 10)}" onchange="setDeliveryDate(this.value)"></label><label class="product-field"><span>${esc(t('Prijzen op deze bon'))}</span><select class="sv-dialog-input" translate="no" onchange="setDeliveryVat(this.value)">${vat}</select></label></div>${di.date ? '' : `<p class="kp-note">${esc(t('Savour vond geen datum. Zonder datum geldt de prijs vanaf vandaag.'))}</p>`}${discount}${photos}<div class="kp-dl-bar"><p id="deliverySum"></p><div class="kp-imp-tools">${aiHelp}<button type="button" class="btn-quiet" onclick="deliveryUseAll(true)">${esc(t('Alles zonder twijfel aanvinken'))}</button><button type="button" class="btn-quiet" onclick="deliveryUseAll(false)">${esc(t('Niets aanvinken'))}</button></div></div><ul class="kp-dl-rows">${di.lines.map((l, i) => deliveryRowHtml(l, i)).join('')}</ul>${skipped}<div class="kp-actions kp-dl-save">${more}<button type="button" class="btn gold" id="deliverySave" onclick="saveDeliveryImport()"></button></div>`,
    'kp-import kp-delivery'
  );
  deliveryCounts();
}

// 18.9 → "18,90"; meer dan twee cijfers (na korting) blijven staan.
function deliveryPrice(price) {
  if (price === null) return '';
  return fcNum(/\.\d{3}/.test(String(price)) ? price : Number(price).toFixed(2));
}
function deliveryRowHtml(l, i) {
  const di = deliveryImport;
  const price = l.price > 0 ? deliveryNet(di, l) : null;
  const per =
    price && l.pack
      ? `${fcMoney(l.pack.unit === 'stuk' ? price / l.pack.qty : (price / l.pack.qty) * 1000)} ${esc(t(l.pack.unit === 'stuk' ? 'per stuk' : l.pack.unit === 'g' ? 'per kg' : 'per liter'))}`
      : '';
  const change =
    l.change === null || l.change === undefined
      ? ''
      : Math.abs(l.change) < 0.5
        ? `<small class="kp-dl-change">${esc(t('zelfde prijs'))}</small>`
        : `<small class="kp-dl-change ${l.change > 0 ? 'is-up' : 'is-down'}"><span>${esc(t(l.change > 0 ? 'duurder' : 'goedkoper'))}</span> <span class="kp-n">${fcPct(Math.round(Math.abs(l.change)))}</span></small>`;
  const lines = [
    ...l.doubts.map(d => `<small class="kp-dl-doubt">${esc(t(DELIVERY_DOUBTS[d] || ''))}</small>`),
    ...l.notes.map(n => `<small>${esc(t(DELIVERY_NOTES[n] || ''))}</small>`),
    ...(l.known ? [`<small>${esc(t('Deze prijs heb je al opgeslagen.'))}</small>`] : []),
    ...(l.older && !l.known
      ? [`<small>${esc(t('Je hebt al een nieuwere prijs; deze komt alleen in de geschiedenis.'))}</small>`]
      : [])
  ].join('');
  const ready = !!l.pack && l.price > 0;
  return `<li class="kp-dl-row${l.use ? ' is-on' : ''}${l.doubts.length ? ' has-doubt' : ''}" id="deliveryRow${i}"><label class="kp-dl-name"><input type="checkbox" ${l.use ? 'checked' : ''} ${ready ? '' : 'disabled'} onchange="setDeliveryUse(${i},this.checked)"><span><b translate="no">${esc(l.name || l.raw)}</b><small>${l.match ? `→ <span translate="no">${esc(l.match.name)}</span>` : esc(t('nieuw product'))}</small></span></label><label class="kp-dl-field"><span>${esc(t('Verpakking'))}</span><input class="sv-dialog-input" value="${esc(l.packText)}" placeholder="5 kg" onchange="setDeliveryField(${i},'pack',this)"></label><label class="kp-dl-field"><span>${esc(t('Prijs'))}</span><input class="sv-dialog-input" inputmode="decimal" value="${esc(deliveryPrice(l.price))}" onchange="setDeliveryField(${i},'price',this)"></label><div class="kp-dl-per"><b>${per || '–'}</b>${change}</div><div class="kp-dl-info">${lines}<small class="kp-dl-raw"><span>${esc(t('Op de bon'))}</span>: <span translate="no">${esc(l.raw)}</span></small></div></li>`;
}
function deliveryRefreshRow(i) {
  const row = $(`deliveryRow${i}`);
  if (row) row.outerHTML = deliveryRowHtml(deliveryImport.lines[i], i);
  deliveryCounts();
}
function deliveryRefreshAll() {
  deliveryImport.lines.forEach((l, i) => deliveryRefreshRow(i));
}
function deliveryCounts() {
  const { lines } = deliveryImport;
  const chosen = lines.filter(l => l.use).length;
  const doubts = lines.filter(l => l.doubts.length).length;
  if ($('deliverySum'))
    $('deliverySum').innerHTML =
      `<span class="kp-n">${lines.length}</span> <span>${esc(t(lines.length === 1 ? 'regel gelezen' : 'regels gelezen'))}</span>${doubts ? ` · <span class="kp-dl-doubt"><span class="kp-n">${doubts}</span> <span>${esc(t('om na te kijken'))}</span></span>` : ''}`;
  const btn = $('deliverySave');
  if (!btn) return;
  btn.disabled = !chosen;
  btn.innerHTML = `<span class="kp-n">${chosen}</span> <span>${esc(t(chosen === 1 ? 'prijs opslaan' : 'prijzen opslaan'))}</span>`;
}

function setDeliveryUse(i, on) {
  const l = deliveryImport.lines[i];
  l.use = on && !!l.pack && l.price > 0;
  // Zelf aangevinkt is nagekeken.
  if (l.use) {
    l.doubts = [];
    l.seen = true;
  }
  deliveryRefreshRow(i);
}
function setDeliveryField(i, field, input) {
  const l = deliveryImport.lines[i];
  if (field === 'pack') {
    const text = input.value.trim().replace(/^per\s+(?=[a-z])/i, '');
    const pack = fcParsePack(/\d/.test(text) ? text : `1 ${text}`);
    if (!pack) {
      input.value = l.packText;
      return toast(t('Schrijf de inhoud als gewicht, liters of stuks, bijvoorbeeld 6 x 1 kg.'));
    }
    l.pack = pack;
    l.packText = input.value.trim().slice(0, 120);
  } else {
    const price = fcInputNumber(input.value);
    if (!(price > 0)) {
      input.value = deliveryPrice(l.price);
      return toast(t('Vul een prijs in, bijvoorbeeld 12,50.'));
    }
    l.price = price;
  }
  // Wat de kok zelf invult, is nagekeken. Ontbreekt het andere veld nog, dan blijft die vraag staan.
  l.notes = [];
  l.doubts = l.pack ? [] : ['pack'];
  l.seen = true;
  deliveryMatch(deliveryImport, l);
  l.use = !!l.pack && l.price > 0;
  deliveryRefreshRow(i);
}
function deliveryUseAll(on) {
  deliveryImport.lines.forEach(l => (l.use = on && !!l.pack && l.price > 0 && !l.doubts.length && !l.known));
  deliveryRefreshAll();
}
// Opnieuw vergelijken met wat er al stond; wat de kok aan of uit zette, blijft zo.
function deliveryRematch() {
  deliveryImport.lines.forEach(l => {
    deliveryMatch(deliveryImport, l);
    if (l.doubts.includes('sprong') || l.known) l.use = false;
  });
}
async function setDeliverySupplier(value) {
  const di = deliveryImport;
  if (value === 'add') {
    const name = await askText(t('Naam van de leverancier'), di.proposed || '');
    if (deliveryImport !== di) return;
    if (name?.trim()) {
      const known = costData.suppliers.find(s => s.name.toLowerCase() === name.trim().toLowerCase());
      di.supplierId = known ? String(known.id) : '';
      di.newSupplier = known ? '' : name.trim().slice(0, 120);
      if (!known) di.proposed = di.newSupplier;
    }
  } else {
    di.newSupplier = value === 'new' ? di.proposed : '';
    di.supplierId = value === 'new' ? '' : value;
  }
  deliveryRematch();
  renderDeliveryReview();
}
function setDeliveryDate(value) {
  deliveryImport.date = value;
  deliveryRematch();
  renderDeliveryReview();
}
function setDeliveryVat(value) {
  deliveryImport.vat = Number(value) || 0;
  deliveryRematch();
  deliveryRefreshAll();
}

// ---- Opslaan ----

async function saveDeliveryImport() {
  const di = deliveryImport;
  const chosen = di.lines.filter(l => l.use && l.pack && l.price > 0);
  if (!chosen.length || di.saving) return;
  di.saving = true;
  const btn = $('deliverySave');
  btn.disabled = true;
  btn.textContent = t('Bezig met opslaan…');
  try {
    if (di.newSupplier) {
      const saved = await saveCostSupplier({ name: di.newSupplier, discount_pct: 0 });
      if (!saved) return;
      di.supplierId = String(saved.id);
      di.newSupplier = '';
    }
    await saveCostImportRows(
      {
        supplierId: di.supplierId,
        fileName: di.fileName || t('Pakbon'),
        grid: [...di.lines, ...di.skipped].map(l => [l.raw]),
        vat: di.vat,
        date: di.date
      },
      chosen.map(l => ({
        name: l.name || l.raw.slice(0, 200),
        code: l.code,
        packText: l.packText,
        pack: l.pack,
        price: deliveryNet(di, l),
        match: l.match
      }))
    );
    (di.uploadIds || []).forEach(id => setImportUploadStatus(id, { status: 'opgeslagen' }));
  } finally {
    di.saving = false;
    if ($('deliverySave')) deliveryCounts();
  }
}
