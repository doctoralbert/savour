// Bonlezer (2026-12-20): leest een pakbon, factuur of bestellijst van een leverancier en haalt er per regel de
// inkoopprijs uit. Zonder scherm en zonder AI: getest met npm run test:pakbon. Een foto schrijft de AI eerst over in
// kolommen (api/ai-import.js, mode 'pakbon'); daarna rekent deze lezer dezelfde controle na.
//
// Betrouwbaar gaat voor alles: de lezer raadt nooit. Elke regel wordt nagerekend (aantal × prijs = bedrag). Klopt dat
// niet, of is de verpakking niet te lezen, dan staat er een twijfel bij en vinkt Savour de regel niet aan.
//
// Een rij is een lijst cellen { x, x2, text }: de plek op de pagina bij een PDF, de kolom bij Excel of csv.

// Kolomkoppen, in de vijf talen van Savour. De volgorde telt: "totaalprijs" is een bedrag, geen prijs per stuk.
const DELIVERY_HEADS = [
  ['vat', /^(?:btw|vat|mwst|ust|iva|tva|tax)\b/],
  ['discount', /kort(?:ing)?\b|\bkrt\b|discount|rabatt?|descuento|\bdto\b|remise/],
  [
    'total',
    /bedrag|totaal|\btotal\b|amount|betrag|gesamt|summe|importe|montant|regelprijs|line total|extended|subtotal/
  ],
  ['price', /prijs|price|preis|precio|\bprix\b|tarief|\bp\.?\s?u\.?\b|€\s?\/|eur\s?\/|\brate\b/],
  ['ordered', /besteld|\bordered\b|bestellt|pedid[ao]|command/],
  [
    'code',
    /art(?:ikel|icle|[ií]culo)?[.\s-]*(?:nr|nummer|no|n°|code|number)\b|item\s?(?:no|code|number|#)|product\s?(?:nr|nummer|code)|\bsku\b|\bean\b|\bgtin\b|^code|^c[óo]d|^ref|^nr\.?$|^nummer$/
  ],
  [
    'name',
    /omschrijving|beschrijving|product|naam|description|bezeichnung|descripci[óo]n|concepto|d[ée]signation|libell[ée]|^art(?:ikel(?:en)?|icles?|[ií]culos?)?\.?$|^item$|^goods$|^ware$/
  ],
  ['weight', /gewicht|weight|\bpeso\b|poids|^kg$|^kilo'?s?$/],
  ['qty', /aantal|geleverd|quantity|\bqty\b|menge|anzahl|geliefert|delivered|cantidad|\bcant\b|quantit[ée]|\bqt[ée]/],
  ['pack', /verpak|inhoud|\bverp\b|\bpack|\bsize\b|gebinde|inhalt|envase|formato|conditionnement|emballage/],
  ['unit', /eenheid|\behd\b|^eh\.?$|\bunits?\b|einheit|^me$|unidad|^ud\.?$|unit[ée]/]
];

// Regels die geen product zijn: totalen (weg) en kosten (niet overnemen, wel laten zien).
const DELIVERY_TOTAL =
  /^(?:sub)?\s?-?tota(?:a)?l|^(?:excl|incl)\b|^(?:te |nog te )?betalen|^(?:btw|vat|mwst|iva|tva)\b|^netto(?:bedrag)?\b|^bruto(?:bedrag)?\b|^transport (?:van|naar) pagina|^(?:gesamt|summe|zwischensumme|rechnungsbetrag|amount due|balance|base imponible|montant|importe total)\b/i;
const DELIVERY_CHARGE =
  /statiegeld|emballage|leergoed|lege? (?:krat|kratten|fust|fles)|\bfust\b|bezorgkosten|verzendkosten|vrachtkosten|transportkosten|orderkosten|administratiekosten|toeslag|delivery (?:fee|charge)|shipping|surcharge|\bdeposit\b|\bpfand\b|versandkosten|lieferkosten|zuschlag|gastos de env[ií]o|\bportes\b|dep[óo]sito|consigne|frais de (?:port|livraison)/i;

const DELIVERY_UNIT =
  'kilo|kg|gram|gr|g|liter|litre|ltr|lt|l|ml|cl|dl|stuks?|stk|st|pieces?|pcs|pc|stück|unidades|unidad|uds?|pièces?';
const DELIVERY_PACK_IN_NAME = new RegExp(
  `(?:\\d+\\s*[x×*]\\s*)*\\d+(?:[.,]\\d+)?\\s*(?:${DELIVERY_UNIT})(?![a-zà-ÿ])\\.?`,
  'gi'
);
// Een doos, krat of zak zegt niets over de inhoud: die moet ergens anders staan.
const DELIVERY_CONTAINER =
  /^(?:ds|doos|dozen|doosje|krat|kist|kistje|zak|zakje|bak|bakje|bos|bosje|fles|flessen|blik|pot|emmer|tray|pak|pakje|colli|col|ce|he|case|box|bag|bottle|tin|jar|bunch|karton|kiste|sack|beutel|flasche|dose|glas|eimer|bund|caja|bolsa|botella|lata|manojo|carton|caisse|sac|bouteille|boîte|botte|can|vat|rol|schaal)\.?$/i;

// Schrijft deze bon getallen met een komma (12,50) of met een punt (12.50)? Nodig voor "1.250" en "1,250".
function deliveryDecimalComma(text) {
  const comma = (String(text).match(/\d,\d{2}(?!\d)/g) || []).length;
  const point = (String(text).match(/\d\.\d{2}(?![\d.-])/g) || []).length;
  return comma >= point;
}

// "€ 1.234,56" → 1234.56; "1,234.56" → 1234.56; "2,340" → 2.34 bij een komma-bon. null als het geen getal is.
function deliveryNumber(value, comma = true) {
  let s = String(value ?? '')
    .replace(/€|eur(?:o)?\b|[\s\u00a0']/gi, '')
    .replace(/,-$/, '');
  const negative = /^-|-$|^\(.*\)$/.test(s);
  s = s.replace(/^[-+(]+|[-)]+$/g, '');
  if (!/^\d+(?:[.,]\d+)*$|^[.,]\d+$/.test(s)) return null;
  const lastComma = s.lastIndexOf(',');
  const lastPoint = s.lastIndexOf('.');
  if (lastComma >= 0 && lastPoint >= 0) {
    s = s.split(lastComma > lastPoint ? '.' : ',').join('');
  } else if (lastComma >= 0 || lastPoint >= 0) {
    const sign = lastComma >= 0 ? ',' : '.';
    const groups = s.split(sign);
    const thousands =
      groups.length > 2 || (groups[1].length === 3 && Number(groups[0]) > 0 && (sign === '.') === comma);
    if (thousands) s = groups.join('');
  }
  const n = Number(s.replace(',', '.'));
  return Number.isFinite(n) ? (negative ? -n : n) : null;
}

// ---- Rijen maken ----

// Platte tekst: kolommen gescheiden door een tab, een puntkomma of minstens twee spaties.
function deliveryTextRows(text) {
  const lines = String(text || '')
    .replace(/\r/g, '')
    .replace(/\u00a0/g, ' ')
    .split('\n')
    .filter(l => l.trim());
  if (lines.filter(l => l.includes('\t')).length > lines.length / 3)
    return lines.map(l => deliveryGridRow(l.split('\t')));
  if (lines.filter(l => (l.match(/;/g) || []).length >= 2).length > lines.length / 3)
    return lines.map(l => deliveryGridRow(l.split(';')));
  return lines.map(l => deliverySplitCells(l, 0, l.length));
}
function deliveryGridRow(cells) {
  return cells.map((c, i) => ({ x: i * 100, x2: i * 100 + 90, text: String(c ?? '').trim() })).filter(c => c.text);
}
// Een stuk tekst met brede witruimtes is eigenlijk een paar kolommen: elk deel krijgt zijn eigen plek.
function deliverySplitCells(text, x, width) {
  const per = text.length ? width / text.length : 0;
  const out = [];
  const re = /\S+(?: \S+)*/g;
  for (let m; (m = re.exec(text)); )
    out.push({ x: x + m.index * per, x2: x + (m.index + m[0].length) * per, text: m[0] });
  return out;
}

// Tekststukken van een PDF-pagina (pdf.js) naar rijen met cellen, van boven naar beneden.
function deliveryPdfRows(items) {
  const rows = [];
  for (const it of items) {
    if (!it.str || !it.str.trim()) continue;
    const y = it.transform[5];
    const height = it.height || 10;
    let row = rows.find(r => Math.abs(r.y - y) <= Math.max(2, height * 0.4));
    if (!row) rows.push((row = { y, height, parts: [] }));
    row.parts.push(...deliverySplitCells(it.str, it.transform[4], it.width || it.str.length * height * 0.5));
  }
  return rows
    .sort((a, b) => b.y - a.y)
    .map(r => {
      const cells = [];
      r.parts
        .sort((a, b) => a.x - b.x)
        .forEach(p => {
          const last = cells[cells.length - 1];
          // Woorden van één kolom staan een gewone spatie uit elkaar; een kolom verder is het gat groter.
          if (last && p.x - last.x2 < r.height * 0.55) {
            last.text += (p.x - last.x2 > r.height * 0.12 ? ' ' : '') + p.text;
            last.x2 = Math.max(last.x2, p.x2);
          } else cells.push({ ...p });
        });
      return cells;
    });
}

// ---- Kolommen ----

function deliveryHeadType(text) {
  const s = String(text).toLowerCase().trim();
  if (!s || s.length > 34 || /\d{3}/.test(s)) return null;
  return DELIVERY_HEADS.find(([, re]) => re.test(s))?.[0] || null;
}
// Een kopregel heeft minstens een naam of artikelnummer, en een prijs, bedrag of aantal.
function deliveryHeader(cells) {
  const cols = cells
    .map(c => ({ ...c, type: deliveryHeadType(c.text), label: c.text.toLowerCase() }))
    .filter(c => c.type);
  const has = type => cols.some(c => c.type === type);
  // "Artikel" naast "Omschrijving" is het artikelnummer.
  const names = cols.filter(c => c.type === 'name');
  if (names.length > 1 && !has('code')) {
    const art = names.find(c => /^art/.test(c.label));
    if (art) art.type = 'code';
  }
  if (
    cols.length < 2 ||
    !(has('name') || has('code')) ||
    !(has('price') || has('total') || has('qty') || has('ordered'))
  )
    return null;
  // De prijs per kilo staat soms in de kop: "prijs/kg".
  cols.filter(c => c.type === 'price').forEach(c => (c.perKg = /\b(?:kg|kilo)\b/.test(c.label)));
  if (!has('qty')) cols.filter(c => c.type === 'ordered').forEach(c => (c.type = 'qty'));
  return cols;
}

const DELIVERY_NUMERIC = new Set(['price', 'total', 'discount', 'vat', 'qty', 'ordered', 'weight']);
function deliveryFields(cells, cols) {
  const found = new Map();
  for (const cell of cells) {
    const numeric = /\d/.test(cell.text) && !/[a-zà-ÿ]{5}/i.test(cell.text);
    const words = /[a-zà-ÿ]{2}/i.test(cell.text);
    let best = null;
    let cost = Infinity;
    for (const col of cols) {
      if (DELIVERY_NUMERIC.has(col.type) && !numeric) continue;
      if (col.type === 'name' && !words) continue;
      const d = Math.min(
        Math.abs(cell.x - col.x),
        Math.abs(cell.x2 - col.x2),
        Math.abs((cell.x + cell.x2) / 2 - (col.x + col.x2) / 2)
      );
      if (d < cost) [best, cost] = [col, d];
    }
    if (best) found.set(best, [found.get(best), cell.text].filter(Boolean).join(' '));
  }
  // Twee prijskolommen (bruto en netto)? Dan de netto prijs, anders de laatste.
  const pick = type => {
    const list = cols.filter(c => c.type === type && found.has(c));
    return list.find(c => /nett?o/.test(c.label)) || list[list.length - 1] || null;
  };
  const value = type => found.get(pick(type)) || '';
  return {
    code: value('code'),
    name: value('name'),
    qty: value('qty'),
    unit: value('unit'),
    pack: value('pack'),
    weight: value('weight'),
    price: value('price'),
    perKg: !!pick('price')?.perKg,
    discount: value('discount'),
    total: value('total')
  };
}

// ---- Een regel zonder kolommen: "10234 Roomboter 10 x 250 g 2 ds 18,90 37,80" ----

function deliveryGuessFields(raw, comma) {
  let s = ` ${String(raw).replace(/€|\bEUR\b/g, ' ')} `.replace(/\s+/g, ' ');
  let code = '';
  s = s.replace(/^ ([A-Z]{0,4}\d{4,}[A-Z0-9-]*) (?=.*[a-zà-ÿ]{3})/i, (m, c) => ((code = c), ' '));
  let discount = '';
  let pctAt = -1; // op welk woord het percentage stond: "Slagroom 35% 1 liter" is geen korting maar de naam
  let pctText = '';
  s = s.replace(/ (\d+(?:[.,]\d+)?) ?% /, (m, d, at) => {
    discount = d;
    pctText = `${d}%`;
    pctAt = s.slice(0, at).trim() ? s.slice(0, at).trim().split(' ').length : 0;
    return ' ';
  });
  const tokens = s.trim().split(' ');
  const isUnit = w => new RegExp(`^(?:${DELIVERY_UNIT})\\.?$`, 'i').test(w || '') || DELIVERY_CONTAINER.test(w || '');
  const isTimes = w => /^[x×*]$/i.test(w || '');
  const nums = tokens
    .map((w, i) => ({ i, w, n: deliveryNumber(w, comma), unit: isUnit(tokens[i + 1]) ? tokens[i + 1] : '' }))
    .filter(x => x.n !== null);
  const money = nums.filter(x => /[.,]\d{2,4}-?$/.test(x.w) && !x.unit && !isTimes(tokens[x.i - 1]));
  if (!money.length) return null;
  const total = money.length > 1 ? money[money.length - 1] : null;
  const price = money.length > 1 ? money[money.length - 2] : money[0];
  const others = nums.filter(x => x.i < price.i && !isTimes(tokens[x.i + 1]) && !isTimes(tokens[x.i - 1]) && x.n > 0);
  // Het aantal is het getal waarmee de som klopt; anders een getal helemaal vooraan.
  const fits = total ? others.filter(x => deliveryClose(x.n * price.n, total.n, x.n)) : [];
  const qty = fits[fits.length - 1] || others.find(x => x.i === 0) || null;
  const drop = new Set([qty?.i, qty?.unit ? qty.i + 1 : -1]);
  const nameOf = withPct =>
    tokens
      .slice(0, price.i)
      .flatMap((w, i) => (withPct && i === pctAt ? [pctText, w] : [w]))
      .filter((w, i, all) => !drop.has(withPct && pctAt >= 0 && i > pctAt ? i - 1 : i) || (withPct && i === pctAt))
      .join(' ')
      .trim();
  const name = nameOf(false);
  return {
    code,
    name,
    qty: qty?.w || '',
    unit: qty?.unit || '',
    pack: '',
    weight: '',
    price: price.w,
    perKg: /(?:per|\/|p\.?) ?(?:kg|kilo)\b/i.test(s),
    discount,
    // Klopt de som zonder korting, dan hoort het percentage bij de naam (deliveryLine).
    nameWithPct: pctAt >= 0 && pctAt < price.i ? nameOf(true) : '',
    total: total?.w || '',
    guessed: true
  };
}

// ---- Narekenen ----

// Klopt de som, op afronding na? De prijs per stuk is op de bon op een cent afgerond.
function deliveryClose(sum, total, times) {
  return Math.abs(sum - total) <= Math.max(0.02, Math.abs(times) * 0.0055);
}

// Van losse velden naar een prijs voor één verpakking. doubts: 'som' (aantal × prijs is niet het bedrag), 'pack'
// (inhoud niet te lezen), 'packs' (twee maten in de naam), 'prijs' (niet zeker of dit de prijs per stuk is),
// 'korting', 'naam', 'lezen' (de AI twijfelde). notes: 'kilo', 'berekend', 'korting'. skip: waarom hij niet meedoet.
function deliveryLine(f, comma = true) {
  const tidy = v =>
    String(v || '')
      .replace(/\s+/g, ' ')
      .trim();
  const line = {
    raw: tidy(f.raw),
    code: tidy(f.code).slice(0, 60),
    name: tidy(f.name).slice(0, 200),
    pack: null,
    packText: '',
    price: null,
    qty: null,
    unit: '',
    total: null,
    checked: false,
    doubts: [],
    notes: [],
    skip: ''
  };
  const num = v => deliveryNumber(tidy(v).replace(/^([€\d][^a-zà-ÿ%/]*)[a-zà-ÿ%/].*$/i, '$1'), comma);
  const unitIn = v => tidy(v).match(/\d[\d.,\s]*([a-zà-ÿ]+)/i)?.[1] || '';
  line.qty = num(f.qty);
  line.unit = (tidy(f.unit) || unitIn(f.qty)).toLowerCase();
  line.total = num(f.total);
  const unitPrice = num(f.price);
  const discount = num(f.discount) || 0;
  if (DELIVERY_CHARGE.test(line.name)) line.skip = 'kosten';
  else if ((line.qty ?? 0) < 0 || (line.total ?? 0) < 0 || (unitPrice ?? 0) < 0) line.skip = 'retour';
  else if (unitPrice === null && line.total === null) line.skip = 'geen prijs';
  else if ((unitPrice ?? line.total) === 0) line.skip = 'gratis';

  // Wat zit er in één verpakking? Uit de kolom, anders uit de naam.
  const clean = v => tidy(v).replace(/(\d)\s*[x×*]\s*(?=\d)/gi, '$1 x ');
  const sizes = [...new Set((line.name.match(DELIVERY_PACK_IN_NAME) || []).map(clean))];
  const inName = sizes.map(x => ({ text: x, pack: fcParsePack(x) })).filter(x => x.pack);
  const same = inName.every(p => p.pack.qty === inName[0].pack.qty && p.pack.unit === inName[0].pack.unit);
  const colText = /\d/.test(tidy(f.pack)) ? tidy(f.pack) : /\d/.test(line.unit) ? line.unit : '';
  const fromCol = fcParsePack(clean(colText));
  const content = fromCol || inName[0]?.pack || null;
  const contentText = fromCol ? colText : inName[0]?.text || '';
  const measure = /^[a-zà-ÿ]+\.?$/i.test(line.unit) ? fcParsePack(`1 ${line.unit}`) : null;
  const byWeight = !!measure && measure.unit !== 'stuk';
  // De kolom Gewicht is het gewicht van de hele regel, in kilo's tenzij er een andere maat bij staat.
  const weightN = num(f.weight);
  const weight = weightN > 0 ? (fcParsePack(`${String(weightN)} ${unitIn(f.weight) || 'kg'}`)?.qty || 0) / 1000 : null;
  const bulk = content && content.unit !== 'stuk' ? { qty: 1000, unit: content.unit } : null;

  const asPack = () => {
    line.pack = byWeight ? measure : content || measure;
    line.packText = byWeight ? `per ${line.unit}` : content ? contentText : measure ? 'per stuk' : '';
    if (!line.pack) line.doubts.push('pack');
    else if (!byWeight && !fromCol && !same) line.doubts.push('packs');
  };
  const asKilo = () => {
    line.pack = bulk || { qty: 1000, unit: 'g' };
    line.packText = line.pack.unit === 'ml' ? 'per liter' : 'per kg';
    if (!byWeight) line.notes.push('kilo');
  };

  const qty = line.qty > 0 ? line.qty : null;
  const net = 1 - discount / 100;
  line.price = unitPrice;
  if (unitPrice > 0 && line.total > 0) {
    const kilos = [weight, bulk ? ((qty ?? 1) * content.qty) / 1000 : null].filter(k => k > 0);
    const fits = (times, factor) => times > 0 && deliveryClose(times * unitPrice * factor, line.total, times);
    const factors = discount ? [net, 1] : [1];
    const factor = factors.find(x => fits(qty ?? 0, x));
    const kiloFactor = factors.find(x => kilos.some(k => fits(k, x)));
    const used = factor ?? kiloFactor;
    if (used !== undefined) {
      line.checked = true;
      if (factor !== undefined && !(f.perKg && kiloFactor !== undefined)) asPack();
      else asKilo();
      if (discount && used === net) {
        line.price = unitPrice * net;
        line.notes.push('korting');
      } else if (discount && f.nameWithPct) line.name = tidy(f.nameWithPct).slice(0, 200);
      else if (discount) line.doubts.push('korting');
    } else {
      if (f.perKg) asKilo();
      else asPack();
      // Zonder aantal op de bon valt er niets na te rekenen; met aantal klopt de som dus niet.
      if (qty || f.guessed) line.doubts.push('som');
    }
  } else if (unitPrice > 0) {
    if (f.perKg) asKilo();
    else asPack();
    if (f.guessed) line.doubts.push('prijs');
    if (discount) line.doubts.push('korting');
  } else if (line.total > 0) {
    // Alleen een bedrag: delen door het aantal.
    asPack();
    if (qty) {
      line.price = line.total / qty;
      if (qty !== 1) line.notes.push('berekend');
    } else {
      line.price = line.total;
      line.doubts.push('prijs');
    }
  }
  if (line.price !== null) line.price = Math.round(line.price * 10000) / 10000;
  if (!/[a-zà-ÿ]{2}/i.test(line.name)) line.doubts.push('naam');
  if (f.unclear) line.doubts.push('lezen');
  return line;
}

// ---- Datum en leverancier ----

const DELIVERY_MONTHS = [
  /^(?:jan|ene)/,
  /^(?:feb|f[ée]v)/,
  /^(?:maa|mar|mrt|mär)/,
  /^(?:apr|abr|avr)/,
  /^(?:mei|may|mai)/,
  /^(?:jun|juin)/,
  /^(?:jul|juil)/,
  /^(?:aug|ago|ao[uû])/,
  /^sep/,
  /^(?:okt|oct)/,
  /^nov/,
  /^(?:dec|dez|dic|d[ée]c)/
];
function deliveryDateIn(text) {
  const iso = (y, m, d) => {
    const year = Number(y) < 100 ? 2000 + Number(y) : Number(y);
    const date = new Date(Date.UTC(year, m - 1, Number(d)));
    if (year < 2015 || year > 2099 || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== Number(d)) return '';
    return date.toISOString().slice(0, 10);
  };
  const s = String(text);
  let m = s.match(/\b(20\d\d)[-/.](\d{1,2})[-/.](\d{1,2})\b/);
  if (m) return iso(m[1], Number(m[2]), m[3]);
  m = s.match(/\b(\d{1,2})[-/.](\d{1,2})[-/.](20\d\d|\d\d)\b(?![-/.\d])/);
  if (m) return iso(m[3], Number(m[2]), m[1]);
  m = s.toLowerCase().match(/\b(\d{1,2})\.?\s+(?:de\s+)?([a-zà-ÿ]{3,})\.?\s+(?:de\s+)?(20\d\d)\b/);
  const month = m ? DELIVERY_MONTHS.findIndex(re => re.test(m[2])) + 1 : 0;
  return month ? iso(m[3], month, m[1]) : '';
}
// De leverdatum gaat voor, dan de factuurdatum, dan de eerste datum op de bon.
function deliveryDate(texts) {
  const labels = [
    /lever|delivery|liefer|entrega|livraison/i,
    /factuur|invoice|rechnung|factura|facture|pakbon/i,
    /dat(?:um|e)|fecha/i
  ];
  for (const re of labels)
    for (let i = 0; i < texts.length; i++) {
      const at = texts[i].search(re);
      if (at < 0) continue;
      // Het label staat soms boven de datum.
      const found =
        deliveryDateIn(texts[i].slice(at)) || (texts[i].length < 40 ? deliveryDateIn(texts[i + 1] || '') : '');
      if (found) return found;
    }
  for (const l of texts) if (deliveryDateIn(l)) return deliveryDateIn(l);
  return '';
}
// Alleen een voorstel: de eerste regel met een rechtsvorm. De kok kiest.
function deliverySupplierName(rows) {
  for (const cells of rows.slice(0, 25))
    for (const c of cells) {
      const m = c.text.match(
        /^(.{2,50}?\s(?:B\.?V\.?|N\.?V\.?|V\.?O\.?F\.?|GmbH|S\.?L\.?|S\.?A\.?|SARL|SAS|Ltd\.?))(?=\s|$|,)/
      );
      if (m && !/factuur|aan:|afleveradres|klant|invoice|ship to|bill to/i.test(c.text)) return m[1].trim();
    }
  return '';
}

// ---- De hele bon ----

// rows → { supplier, date, lines, skipped, noPrices }. lines = over te nemen, skipped = wel gelezen, niet overgenomen.
function deliveryRead(rows) {
  const texts = rows.map(cells =>
    cells
      .map(c => c.text)
      .join(' ')
      .trim()
  );
  const comma = deliveryDecimalComma(texts.join('\n'));
  const result = {
    supplier: deliverySupplierName(rows),
    date: deliveryDate(texts),
    lines: [],
    skipped: [],
    noPrices: 0
  };
  let cols = null;
  let last = null;
  rows.forEach((cells, i) => {
    const raw = texts[i];
    const head = deliveryHeader(cells);
    if (head) {
      cols = head;
      last = null;
      return;
    }
    const fields =
      cols && cells.length > 1
        ? deliveryFields(cells, cols)
        : /[a-zà-ÿ]{3}/i.test(raw)
          ? deliveryGuessFields(raw, comma)
          : null;
    if (DELIVERY_TOTAL.test(raw) || DELIVERY_TOTAL.test(fields?.name || '')) {
      last = null;
      return;
    }
    if (!fields?.name || !(fields.price || fields.total || (cols && fields.qty))) {
      // Een tweede regel onder het product met alleen de inhoud: "doos 6 x 1 kg".
      if (last && !last.fields.pack && cells.length === 1 && raw.length < 50 && fcParsePack(raw))
        Object.assign(last.line, deliveryLine({ ...last.fields, pack: raw }, comma));
      last = null;
      return;
    }
    const line = deliveryLine({ ...fields, raw }, comma);
    if (line.skip === 'geen prijs') result.noPrices++;
    (line.skip ? result.skipped : result.lines).push(line);
    last = { line, fields: { ...fields, raw } };
  });
  return result;
}

// Het antwoord van de AI (kolommen als letterlijke tekst) door dezelfde rekencontrole.
function deliveryFromAi(doc) {
  const rows = Array.isArray(doc?.lines) ? doc.lines : [];
  const comma = deliveryDecimalComma(rows.map(r => `${r.unit_price} ${r.line_total}`).join('\n'));
  const result = {
    supplier: String(doc?.supplier || '')
      .trim()
      .slice(0, 120),
    date: deliveryDateIn(doc?.date || ''),
    lines: [],
    skipped: [],
    noPrices: 0
  };
  for (const r of rows) {
    const raw =
      String(r.raw || '').trim() ||
      [r.code, r.name, r.quantity, r.unit, r.pack, r.unit_price, r.line_total].filter(Boolean).join(' ');
    if (!raw) continue;
    const line = deliveryLine(
      {
        raw,
        code: r.code,
        name: r.name,
        qty: r.quantity,
        unit: r.unit,
        pack: r.pack,
        weight: r.weight,
        price: r.unit_price,
        perKg: r.price_per === 'kg',
        discount: r.discount_pct,
        total: r.line_total,
        unclear: r.unclear
      },
      comma
    );
    if (line.skip === 'geen prijs') result.noPrices++;
    (line.skip ? result.skipped : result.lines).push(line);
  }
  return result;
}
