// Recept omrekenen naar een andere opbrengst.
// De rekenkern begrijpt hoeveelheden ("1", "1,5", "1/2", "1 1/2", "½", "1½", "2-3", "1.000") en eenheden in het
// Nederlands en Engels (tl/el, tsp/tbsp/cup, g/kg, ml/l, oz/lb). Na het omrekenen kiest hij een handige eenheid
// binnen dezelfde familie (20 tl → 6 ⅔ el, 24 tbsp → 1 ½ cup, 0,25 kg → 250 g) en toont hij de precieze
// uitkomst: kilo's en liters tot op de gram en milliliter, lepels, cups en stuks als breuk als die klopt en anders als
// decimaal getal (14 december 2026: daarvoor werd 11,25 kg afgerond op 11,5 kg). Het originele recept verandert nooit.

const FRACTION_CHARS = {
  '½': 1 / 2,
  '⅓': 1 / 3,
  '⅔': 2 / 3,
  '¼': 1 / 4,
  '¾': 3 / 4,
  '⅛': 1 / 8,
  '⅜': 3 / 8,
  '⅝': 5 / 8,
  '⅞': 7 / 8
};
const FRACTION_RE = '[½⅓⅔¼¾⅛⅜⅝⅞]';
// Eén getal: "1 1/2", "1/2", "1½", "1.000" (duizendtal), "1'260" (Zwitsers/Oostenrijks duizendtal, ook met ’),
// "1,5", "1.5", "½".
const NUMBER_SRC = `(?:\\d+\\s+\\d+\\s*\\/\\s*\\d+|\\d+\\s*\\/\\s*\\d+|\\d+\\s*${FRACTION_RE}|\\d{1,3}(?:['’]\\d{3})+(?![\\d,.])|\\d{1,3}(?:\\.\\d{3})+(?![\\d,])|\\d+(?:[.,]\\d+)?|${FRACTION_RE})`;
const LEADING_AMOUNT = new RegExp(`^(\\s*)(${NUMBER_SRC})(?:\\s*(?:-|–|tot|to)\\s*(${NUMBER_SRC}))?`);

// Eenheden: familie, omrekening naar de basis (ml of g) en stijl (voor de weergave na omrekenen).
const UNIT_DEFS = [
  ['tl theelepel theelepels theel', 'spoon', 5, 'nl'],
  ['el eetlepel eetlepels eetl', 'spoon', 15, 'nl'],
  ['tsp tsp. teaspoon teaspoons', 'spoon', 5, 'en'],
  ['tbsp tbsp. tbs tbs. tablespoon tablespoons', 'spoon', 15, 'en'],
  // Duits, Spaans en Frans (2026-11-08): recepten in die talen lezen en omrekenen.
  ['teelöffel teelöffeln', 'spoon', 5, 'de'],
  ['esslöffel esslöffeln', 'spoon', 15, 'de'],
  ['cucharadita cucharaditas', 'spoon', 5, 'es'],
  ['cucharada cucharadas', 'spoon', 15, 'es'],
  ['càc cac', 'spoon', 5, 'fr'],
  ['càs cas', 'spoon', 15, 'fr'],
  ['cup cups', 'spoon', 240, 'en'],
  ['ml milliliter milliliters millilitre millilitres mililitro mililitros', 'volume', 1, ''],
  ['cl centiliter centiliters centilitre centilitres centilitro centilitros', 'volume', 10, ''],
  [
    'dl deciliter deciliters decilitre decilitres décilitre décilitres deziliter decilitro decilitros',
    'volume',
    100,
    ''
  ],
  ['l liter liters litre litres ltr litro litros', 'volume', 1000, ''],
  ['mg milligram milligramme milligrammes miligramo miligramos', 'mass', 0.001, ''],
  ['g gr gr. gm gram grams gramm gramme grammes gramo gramos', 'mass', 1, ''],
  ['kg kilo kilogram kilograms kilogramm kilogramme kilogrammes kilogramo kilogramos', 'mass', 1000, ''],
  ['oz ounce ounces', 'imperial', 28.35, ''],
  ['lb lbs pound pounds', 'imperial', 453.6, ''],
  ['fl.oz floz', 'flimperial', 30, '']
];
const UNIT_INFO = new Map();
for (const [words, family, base, style] of UNIT_DEFS)
  for (const w of words.split(' ')) UNIT_INFO.set(w, { family, base, style, word: w });
// Eenheden zonder omrekening (wel herkend, zodat de hoeveelheid vet staat): stuks, takjes, snufjes enzovoort.
const COUNT_UNITS = new Set(
  'dash dashes barspoon barspoons bl drop drops scheutje scheutjes spritzer spritz spritzers chorrito chorritos trait traits st st. stuk stuks takje takjes tak takken teen teentjes tenen blad blaadje blaadjes bladeren bos bosje bosjes bossen plak plakken vel vellen blik blikken blikje blikjes pak pakken pakje pakjes zak zakken zakje zakjes pot potten potje potjes fles flessen flesje flesjes doos dozen doosje bol bollen krop kroppen stengel stengels steel stelen stokje stokjes schijf schijven schijfje schijfjes plaat platen druppel druppels lepel lepels snuf mespunt scheut piece pieces clove cloves sprig sprigs bunch bunches pinch pinches slice slices sheet sheets can cans tin tins pack packs leaf leaves stick sticks stück zehe zehen bund prise prisen scheibe scheiben blatt blätter dose dosen packung zweig zweige diente dientes pizca pizcas rama ramas hoja hojas lata latas rodaja rodajas manojo manojos gousse gousses pincée pincées branche branches feuille feuilles tranche tranches boîte boîtes botte bottes brin brins'.split(
    ' '
  )
);
// Woorden die we als eenheid achter een hoeveelheid herkennen (voor vetgedrukte weergave).
const QUANTITY_UNITS = new Set([...UNIT_INFO.keys(), ...COUNT_UNITS]);

// Kwalitatieve hoeveelheden ("naar smaak", "snuf") worden bewust niet omgerekend.
const QUALITATIVE_AMOUNT =
  /naar smaak|naar behoefte|scheut|snuf|mespunt|eventueel|evt\.?|to taste|as needed|pinch|dash|nach geschmack|nach belieben|prise|al gusto|pizca|à volonté|selon le goût|pincée|top up|top with|aanvullen|auffüllen|completar|compléter/i;
// Aan de bar tellen dashes, barspoons en druppels gewoon mee bij batchen ("2 dashes Angostura" × 10 = 20 dashes).
const BAR_COUNT_UNITS = new Set(
  'dash dashes barspoon barspoons bl drop drops druppel druppels scheutje scheutjes spritzer spritz spritzers chorrito chorritos trait traits'.split(
    ' '
  )
);
// Ounces bij een drank zijn vloeibare ounces: die worden nooit ponden ("16 oz gin" blijft 16 oz).
const BAR_LIQUID =
  /\b(gin|rum|rhum|ron|vodka|wodka|whisk(?:e)?y|bourbon|rye|scotch|tequila|mezcal|cognac|brandy|armagnac|calvados|pisco|cacha[cç]a|vermout|vermouth|wermut|likeur|liqueur|lik[öo]r|licor|amaro|aperol|campari|absint|absinthe|sherry|port|wijn|wine|wein|vino|vin|champagne|prosecco|cava|bier|beer|cider|sap|juice|saft|zumo|jus|siroop|syrup|sirup|sirope|sirop|tonic|soda|water|cola|ginger|bitters?|cream|room)\b/i;

function parseAmount(text) {
  const t = String(text ?? '').trim();
  if (!t) return NaN;
  let m = t.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (m) return +m[3] ? +m[1] + +m[2] / +m[3] : NaN;
  m = t.match(/^(\d+)\s*\/\s*(\d+)$/);
  if (m) return +m[2] ? +m[1] / +m[2] : NaN;
  m = t.match(new RegExp(`^(\\d*)\\s*(${FRACTION_RE})$`));
  if (m) return (+m[1] || 0) + FRACTION_CHARS[m[2]];
  if (/^\d{1,3}(\.\d{3})+$/.test(t)) return Number(t.replace(/\./g, ''));
  if (/^\d{1,3}(['’]\d{3})+$/.test(t)) return Number(t.replace(/['’]/g, ''));
  return Number(t.replace(',', '.'));
}

// Leest een opbrengst als "15 platen", "2,5 liter", "1/2 bak" of "½ liter" uit tot { value, unit }.
function parseYield(text) {
  const raw = String(text ?? '')
    .trim()
    .replace(/\s+/g, ' ');
  const m = raw.match(new RegExp(`^(${NUMBER_SRC})\\s*(.*)$`));
  if (!m) return null;
  const value = parseAmount(m[1]);
  if (!Number.isFinite(value) || value <= 0) return null;
  // Duits schrijft zelfstandige naamwoorden met een hoofdletter ("8 Personen").
  const unit = (m[2] || '').trim();
  const german = typeof currentLanguage !== 'undefined' && currentLanguage === 'de';
  return { value, unit: german ? unit : unit.toLocaleLowerCase('nl-NL') };
}

// Leest de hoeveelheid vooraan een ingrediëntregel: { lead, amount, value, value2, unitText, unit, rest }.
// unit is de eenheid uit UNIT_INFO (of null bij stuks of zonder eenheid). null als er geen hoeveelheid staat.
function parseIngredientAmount(line) {
  const s = String(line || '');
  const m = s.match(LEADING_AMOUNT);
  if (!m) return null;
  const value = parseAmount(m[2]);
  if (!Number.isFinite(value)) return null;
  const value2 = m[3] ? parseAmount(m[3]) : null;
  let used = m[0].length;
  const after = s.slice(used);
  // Franse lepels in meerdere woorden: "cuillères à soupe", "c. à c.".
  const multi = after.match(/^(\s*)(cuill[eè]res?\s+à\s+(soupe|café)|c\.?\s*à\s*([sc])\.?)(?=\s|$)/i);
  const w = multi
    ? [multi[0], multi[1], (multi[3] || multi[4]).toLowerCase().startsWith('s') ? 'càs' : 'càc']
    : after.match(/^(\s*)(fl\.?\s*oz\.?|[a-zA-Zà-ÿ]+\.?)/);
  let unitText = '';
  let unit = null;
  if (w) {
    const key = w[2].toLowerCase().replace(/\s+/g, '').replace(/\.$/, '');
    const keyDot = w[2].toLowerCase();
    if (key === 'floz' || key === 'fl.oz') unit = UNIT_INFO.get('fl.oz');
    else unit = UNIT_INFO.get(keyDot) || UNIT_INFO.get(key) || null;
    if (unit || COUNT_UNITS.has(keyDot) || COUNT_UNITS.has(key)) {
      unitText = multi ? multi[2] : w[2];
      used += w[0].length;
    }
  }
  return {
    lead: m[1],
    amount: s.slice(m[1].length, m[0].length).trim(),
    value,
    value2,
    unitText,
    unit,
    rest: s.slice(used)
  };
}

// Splitst "100 gram boter" in { amount: '100', unit: 'gram', rest: 'boter', value: 100 }; null zonder hoeveelheid.
// Splitst een ingrediëntregel in [hoeveelheid met eenheid, rest], precies zoals de tekst er staat (ook de spaties),
// zodat de hoeveelheid vet kan. Zonder hoeveelheid: ['', hele regel].
function quantityParts(line) {
  const s = String(line || '');
  const p = parseIngredientAmount(s);
  if (!p) return ['', s];
  const cut = s.length - p.rest.length;
  return [s.slice(0, cut), s.slice(cut)];
}

// ---- Getallen netjes tonen ----

function scaleDecimalComma() {
  return typeof currentLanguage === 'undefined' || currentLanguage !== 'en';
}

// Als breuk (lepels, cups, stuks, ounces): 6.667 → "6 ⅔", 0.5 → "½". Alleen als de breuk precies klopt;
// anders een decimaal getal (2,6), nooit de dichtstbijzijnde breuk.
function formatFraction(n) {
  const whole = Math.floor(n + 1e-9);
  const rest = n - whole;
  const options = [
    [0, ''],
    [1 / 8, '⅛'],
    [1 / 4, '¼'],
    [1 / 3, '⅓'],
    [3 / 8, '⅜'],
    [1 / 2, '½'],
    [5 / 8, '⅝'],
    [2 / 3, '⅔'],
    [3 / 4, '¾'],
    [7 / 8, '⅞'],
    [1, '']
  ];
  let best = options[0];
  for (const o of options) if (Math.abs(rest - o[0]) < Math.abs(rest - best[0])) best = o;
  if (Math.abs(rest - best[0]) > 0.002 || n < 0.002) return formatDecimal(n);
  const w = best[0] === 1 ? whole + 1 : whole;
  if (!best[1]) return String(w);
  return w ? `${w} ${best[1]}` : best[1];
}

// Als decimaal getal, precies: hooguit 2 cijfers achter de komma (grammen, milliliters) of 3 (kilo's, liters en alles
// onder de 10; onder de 0,1 vier). Alleen een uitkomst die niet opgaat, zoals 1000 g ÷ 3, wordt daar afgerond.
function formatDecimal(n, digits = 2) {
  const s = String(+(n + 1e-9).toFixed(n < 0.1 ? 4 : n < 10 ? 3 : digits) || (n > 0 ? +n.toPrecision(2) : 0)); // nooit "0" bij heel weinig
  return scaleDecimalComma() ? s.replace('.', ',') : s;
}

// ---- Omrekenen met eenheden ----

const SPOON_WORDS = {
  nl: {
    short: { 5: ['tl', 'tl'], 15: ['el', 'el'] },
    long: { 5: ['theelepel', 'theelepels'], 15: ['eetlepel', 'eetlepels'] }
  },
  en: {
    short: { 5: ['tsp', 'tsp'], 15: ['tbsp', 'tbsp'], 240: ['cup', 'cups'] },
    long: { 5: ['teaspoon', 'teaspoons'], 15: ['tablespoon', 'tablespoons'], 240: ['cup', 'cups'] }
  },
  de: {
    short: { 5: ['TL', 'TL'], 15: ['EL', 'EL'] },
    long: { 5: ['Teelöffel', 'Teelöffel'], 15: ['Esslöffel', 'Esslöffel'] }
  },
  es: {
    short: { 5: ['cucharadita', 'cucharaditas'], 15: ['cucharada', 'cucharadas'] },
    long: { 5: ['cucharadita', 'cucharaditas'], 15: ['cucharada', 'cucharadas'] }
  },
  fr: {
    short: { 5: ['c. à c.', 'c. à c.'], 15: ['c. à s.', 'c. à s.'] },
    long: { 5: ['cuillère à café', 'cuillères à café'], 15: ['cuillère à soupe', 'cuillères à soupe'] }
  }
};

// Kiest na het omrekenen de handigste eenheid binnen dezelfde familie. Geeft { value, word, fraction } terug.
function pickUnit(valueInBase, unit, unitText) {
  const plural = v => v > 1 + 1e-9;
  if (unit.family === 'spoon') {
    // EL en TL in hoofdletters (zo schrijf je het in het Duits) blijven hoofdletters.
    const lang = unit.style === 'nl' && /^[ET]L\.?$/.test(unitText) ? 'de' : unit.style;
    const long = /lepel|spoon|löffel|cuchar|cuill/i.test(unitText);
    const words = SPOON_WORDS[lang][long ? 'long' : 'short'];
    let size = 5;
    if (valueInBase >= 15 - 1e-9) size = 15;
    // Engelse keuken: cups vanaf ¼ cup, maar alleen als dat een nette breuk geeft (anders blijven het tablespoons);
    // vanaf 2 cups altijd cups.
    if (lang === 'en' && valueInBase >= 60 - 1e-9) {
      const cups = valueInBase / 240;
      const clean = [0, 1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4, 1].some(f => Math.abs(cups - Math.floor(cups) - f) < 0.002);
      if (clean || cups >= 2) size = 240;
    }
    if (lang !== 'en' && valueInBase > 150 + 1e-9) {
      // Meer dan 10 eetlepels: dan liever milliliters.
      return { value: valueInBase, word: 'ml', fraction: false };
    }
    const v = valueInBase / size;
    const [one, many] = words[size];
    return { value: v, word: plural(v) ? many : one, fraction: true };
  }
  if (unit.family === 'mass') {
    if (unit.base === 1000 && valueInBase < 1000 - 1e-9) return { value: valueInBase, word: 'g', fraction: false };
    if (unit.base <= 1 && valueInBase >= 10000) return { value: valueInBase / 1000, word: 'kg', fraction: false };
    return { value: valueInBase / unit.base, word: unitText, fraction: false };
  }
  if (unit.family === 'volume') {
    if (unit.base === 1000 && valueInBase < 100 - 1e-9) return { value: valueInBase, word: 'ml', fraction: false };
    if (unit.base < 1000 && valueInBase >= 10000) return { value: valueInBase / 1000, word: 'l', fraction: false };
    return { value: valueInBase / unit.base, word: unitText, fraction: false };
  }
  if (unit.family === 'imperial') {
    const v = valueInBase / 453.6;
    // Ounces worden alleen ponden als dat een precieze breuk geeft (24 oz = 1 ½ lb, maar 17 oz blijft 17 oz).
    if (v >= 1 - 1e-6 && (unit.base > 400 || Math.abs(v * 8 - Math.round(v * 8)) < 0.002)) {
      return { value: v, word: v > 1 ? 'lb' : 'lb', fraction: true };
    }
    return { value: valueInBase / 28.35, word: 'oz', fraction: true };
  }
  return { value: valueInBase / unit.base, word: unitText, fraction: true };
}

// Enkelvoud ↔ meervoud van stukswoorden en veelgebruikte ingrediënten (Nederlands en Engels). Alleen deze lijst:
// een onbekend woord blijft precies zoals de kok het schreef.
const COUNT_WORD_PAIRS = [
  ['sjalot', 'sjalotten'],
  ['ui', 'uien'],
  ['ei', 'eieren'],
  ['eidooier', 'eidooiers'],
  ['eiwit', 'eiwitten'],
  ['citroen', 'citroenen'],
  ['limoen', 'limoenen'],
  ['sinaasappel', 'sinaasappels'],
  ['tomaat', 'tomaten'],
  ['wortel', 'wortels'],
  ['prei', 'preien'],
  ['appel', 'appels'],
  ['peer', 'peren'],
  ['banaan', 'bananen'],
  ['aardappel', 'aardappelen'],
  ['courgette', 'courgettes'],
  ['aubergine', 'aubergines'],
  ['avocado', "avocado's"],
  ['paprika', "paprika's"],
  ['knoflookteen', 'knoflooktenen'],
  ['laurierblad', 'laurierbladeren'],
  ['vanillestokje', 'vanillestokjes'],
  ['kruidnagel', 'kruidnagels'],
  ['jeneverbes', 'jeneverbessen'],
  ['teen', 'tenen'],
  ['teentje', 'teentjes'],
  ['takje', 'takjes'],
  ['tak', 'takken'],
  ['blaadje', 'blaadjes'],
  ['bosje', 'bosjes'],
  ['plak', 'plakken'],
  ['plakje', 'plakjes'],
  ['blik', 'blikken'],
  ['blikje', 'blikjes'],
  ['shallot', 'shallots'],
  ['onion', 'onions'],
  ['egg', 'eggs'],
  ['lemon', 'lemons'],
  ['lime', 'limes'],
  ['tomato', 'tomatoes'],
  ['cucumber', 'cucumbers'],
  ['pepper', 'peppers'],
  ['komkommer', 'komkommers'],
  ['carrot', 'carrots'],
  ['potato', 'potatoes'],
  ['clove', 'cloves'],
  ['sprig', 'sprigs'],
  ['bay leaf', 'bay leaves'],
  ['egg white', 'egg whites'],
  ['egg yolk', 'egg yolks'],
  ['dash', 'dashes'],
  ['barspoon', 'barspoons'],
  ['drop', 'drops'],
  ['druppel', 'druppels'],
  ['scheutje', 'scheutjes'],
  ['glas', 'glazen'],
  ['glass', 'glasses'],
  ['vaso', 'vasos'],
  ['verre', 'verres'],
  ['portie', 'porties'],
  ['portion', 'portions'],
  ['porción', 'porciones'],
  ['persoon', 'personen'],
  ['cocktail', 'cocktails'],
  ['spritzer', 'spritzers'],
  ['chorrito', 'chorritos'],
  ['trait', 'traits']
];
const COUNT_WORDS = new Map(
  COUNT_WORD_PAIRS.flatMap(([one, many]) => [
    [one, [one, many]],
    [many, [one, many]]
  ])
);

// Het woord in de goede vorm, met dezelfde hoofdletter als de kok schreef.
function countWord(word, many) {
  const pair = COUNT_WORDS.get(String(word).toLowerCase());
  if (!pair) return word;
  const out = pair[many ? 1 : 0];
  return /^[A-ZÀ-Ý]/.test(word) ? out[0].toUpperCase() + out.slice(1) : out;
}

// Alleen het eerste woord van de rest ("sjalot, fijngesneden"; ook "bay leaf").
function countWordFirst(rest, many) {
  // Eerst twee woorden samen ("egg white", "bay leaf"): anders wordt "1 egg white" × 10 "10 eggs white".
  const two = rest.match(/^([^\s,;()]+\s+[^\s,;()]+)(.*)$/s);
  if (two && COUNT_WORDS.has(two[1].toLowerCase())) return countWord(two[1], many) + two[2];
  const one = rest.match(/^([^\s,;()]+)(\s+[^\s,;()]+)?/s);
  // Het eerste woord hoort bij een langer woord dat we niet kennen ("egg yolk"): dan niets veranderen.
  if (one?.[2] && /^(white|whites|yolk|yolks|wash|leaf|leaves)$/i.test(one[2].trim())) return rest;
  const m = rest.match(/^([^\s,;()]+)(.*)$/s);
  if (m && COUNT_WORDS.has(m[1].toLowerCase())) return countWord(m[1], many) + m[2];
  // Eén bijvoeglijk naamwoord ervoor ("rode paprika", "grote ui", "red pepper"): dan het tweede woord.
  const adj = rest.match(/^([a-zà-ÿ]+\s+)([^\s,;()]+)(.*)$/s);
  if (adj && COUNT_WORDS.has(adj[2].toLowerCase())) return adj[1] + countWord(adj[2], many) + adj[3];
  return rest;
}

// Rekent één ingrediëntregel om. Geeft { qty, rest, note } terug: qty is de hoeveelheid met eenheid (voor vet),
// rest de rest van de regel. Zonder hoeveelheid: qty ''. Kwalitatief ("naar smaak"): ongewijzigd met note.
function scaleIngredient(line, factor = 1) {
  const s = String(line || '');
  const p = parseIngredientAmount(s);
  if (!p) return { qty: '', rest: s, note: '' };
  const original = s.slice(0, s.length - p.rest.length).trim();
  if (factor === 1) return { qty: original, rest: p.rest.trim(), note: '' };
  const barCount = BAR_COUNT_UNITS.has(String(p.unitText).toLowerCase());
  if (!barCount && QUALITATIVE_AMOUNT.test(s)) return { qty: original, rest: p.rest.trim(), note: 'qualitative' };
  const unitText = p.unitText;
  // Bereik ("2-3 el"): beide getallen omrekenen, eenheid laten staan.
  if (p.value2 != null && Number.isFinite(p.value2)) {
    const fmt = v =>
      p.unit && !p.unit.family.match(/spoon|imperial/) ? formatDecimal(v, p.unit.base > 1 ? 3 : 2) : formatFraction(v);
    return {
      qty: `${fmt(p.value * factor)}-${fmt(p.value2 * factor)}${unitText ? ' ' + unitText : ''}`,
      rest: p.rest.trim(),
      note: ''
    };
  }
  const scaled = p.value * factor;
  if (!p.unit) {
    // Stuks of zonder eenheid ("3 eieren", "2 takjes tijm"): als breuk. Enkelvoud of meervoud volgt het nieuwe
    // aantal ("1 sjalot" × 2 = "2 sjalotten"), alleen bij woorden die we zeker kennen; de rest blijft letterlijk.
    const many = scaled > 1 + 1e-9;
    const word = unitText ? countWord(unitText, many) : '';
    const rest = unitText ? p.rest.trim() : countWordFirst(p.rest.trim(), many);
    return { qty: `${formatFraction(scaled)}${word ? ' ' + word : ''}`, rest, note: '' };
  }
  // Ounces bij een drank: vloeibaar, dus geen ponden.
  const unit =
    p.unit.family === 'imperial' && /^(oz|ounces?)$/i.test(unitText) && BAR_LIQUID.test(p.rest)
      ? { ...p.unit, family: 'flimperial' }
      : p.unit;
  const pick = pickUnit(scaled * unit.base, unit, unitText);
  const num = pick.fraction
    ? formatFraction(pick.value)
    : formatDecimal(pick.value, (UNIT_INFO.get(pick.word.toLowerCase())?.base || 1) > 1 ? 3 : 2);
  return { qty: `${num} ${pick.word}`, rest: p.rest.trim(), note: '' };
}

// Ingrediëntregel omgerekend met een factor, als veilige tekst (voor het omrekenvenster en print).
function scaleIngredientLine(line, factor) {
  return esc(scaleIngredientText(line, factor));
}

// Zelfde omrekening als gewone tekst (voor printen).
function scaleIngredientText(line, factor) {
  const r = scaleIngredient(line, factor);
  const text = r.qty ? `${r.qty} ${r.rest}`.trim() : r.rest;
  return r.note === 'qualitative' ? `${text} (${t('niet omgerekend')})` : text;
}

// Ingrediëntregel voor de receptpagina: hoeveelheid + eenheid vet, omgerekend als factor ≠ 1.
function ingredientHtml(line, factor = 1) {
  const r = scaleIngredient(line, factor);
  const note = r.note === 'qualitative' ? ` <span class="scale-note">(${esc(t('niet omgerekend'))})</span>` : '';
  if (!r.qty) return `<span class="rp-ing-text">${esc(r.rest)}</span>${note}`;
  return `<strong class="rp-qty">${esc(r.qty)}</strong> <span class="rp-ing-text">${esc(r.rest)}</span>${note}`;
}

// ---- Omrekenen direct op de receptpagina ----

function recipePageYield() {
  const r = findRecipe(currentId);
  return { r, base: parseYield(r?.yield) };
}

// Ook zonder opbrengst: het hele recept keer een factor.
function setRecipeFactor(factor) {
  const { r, base } = recipePageYield();
  if (!r) return;
  const target = base ? `${formatNumber(base.value * factor)}${base.unit ? ' ' + base.unit : ''}` : '';
  applyRecipeFactor(r, factor, target || `× ${formatNumber(factor)}`);
}

// Eenheid van de opbrengst in de goede vorm ("1 glas" × 10 = "10 glazen"). Alleen kleine letters: het Duitse
// "10 Glas" en andere namen met een hoofdletter blijven zoals de kok ze schreef.
function yieldUnitFor(unit, value) {
  return /^[a-zà-ÿ]/.test(unit) ? countWordFirst(unit, value > 1 + 1e-9) : unit;
}

function applyRecipeFactor(r, factor, rawTarget) {
  markRecipeFactor(document.getElementById('detail') || document, factor);
  // De opbrengst bovenaan rekent mee: "4 porties" wordt bij 5× "20 porties".
  const yieldEl = $('rpYieldValue');
  if (yieldEl) {
    const base = parseYield(r.yield);
    yieldEl.textContent =
      factor === 1 || !base
        ? r.yield
        : `${formatNumber(base.value * factor)}${base.unit ? ' ' + yieldUnitFor(base.unit, base.value * factor) : ''}`;
    yieldEl.classList.toggle('is-scaled', factor !== 1 && !!base);
  }
  const list = $('rpIngredients');
  if (list)
    list.querySelectorAll('[data-ing]').forEach(li => {
      const line = r.ingredients[Number(li.dataset.ing)];
      li.querySelector('.rp-ing-line').innerHTML = ingredientHtml(line, factor);
    });
  const label = $('rpFactor');
  if (label) label.textContent = factor === 1 ? '' : `× ${formatNumber(factor)}`;
  $('rpYieldReset')?.toggleAttribute('hidden', factor === 1);
  window._savourScaled =
    factor === 1
      ? null
      : {
          recipe: r,
          rawTarget: rawTarget,
          factor,
          format: formatNumber,
          scaleLine: l => scaleIngredientLine(l, factor)
        };
}

function resetRecipeYield() {
  setRecipeFactor(1);
}

// "Ik heb 3 kg biet": de factor volgt uit wat je van één ingrediënt hebt. Ook met een andere eenheid dan in het
// recept; een kaal getal in het recept ("6000 rettich") telt dan als gram of milliliter. Geeft null als het niet kan.
function factorFromIngredient(line, haveText) {
  const from = parseIngredientAmount(line);
  const have = parseIngredientAmount(haveText);
  if (!from || !have || !(from.value > 0) || !(have.value > 0)) return null;
  const sameKind = have.unit && (!from.unit || from.unit.family === have.unit.family);
  return sameKind ? (have.value * have.unit.base) / (from.value * (from.unit?.base || 1)) : have.value / from.value;
}

function closeRecipeScale() {
  $('scaleDialog')?.remove();
}

function chooseRecipeFactor(factor) {
  closeRecipeScale();
  setRecipeFactor(factor);
}

// Uitgebreid omrekenen uit het ⋯-menu: een eigen factor, de opbrengst of "Ik heb … van een ingrediënt".
function openRecipeScale() {
  document.querySelector('.rp-more')?.removeAttribute('open');
  const { r, base } = recipePageYield();
  if (!r) return;
  const options = (r.ingredients || [])
    .map((line, i) =>
      parseIngredientAmount(line) ? `<option value="${i}">${esc(ingredientNameOf(line))}</option>` : ''
    )
    .join('');
  closeRecipeScale();
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div class="modal sv-dialog open" id="scaleDialog" role="dialog" aria-modal="true" aria-labelledby="scaleDialogTitle"><form class="sv-dialog-box rp-scale-box" novalidate>${modalCloseHtml()}<h2 id="scaleDialogTitle" class="sv-dialog-title">Omrekenen</h2><label class="rp-scale-field"><span>Factor</span><input name="factor" inputmode="decimal" autocomplete="off" placeholder="2,5"></label>${
      base
        ? `<label class="rp-scale-field"><span>Opbrengst</span><input name="yield" inputmode="decimal" autocomplete="off" placeholder="${esc(formatNumber(base.value))}"><small translate="no">${esc(base.unit)}</small></label>`
        : ''
    }${
      options
        ? `<div class="rp-scale-field"><span>Ik heb</span><input name="have" autocomplete="off" placeholder="3 kg" aria-label="Ik heb"><select name="line" aria-label="Ingrediënt" translate="no">${options}</select></div>`
        : ''
    }<div class="sv-dialog-actions"><button type="button" class="btn" data-cancel>Annuleren</button><button type="submit" class="btn gold">Omrekenen</button></div></form></div>`
  );
  const el = $('scaleDialog');
  const form = el.querySelector('form');
  const inputs = [...form.querySelectorAll('input')];
  // Eén manier tegelijk: wat je invult, maakt de andere velden leeg.
  inputs.forEach(input => input.addEventListener('input', () => inputs.forEach(x => x !== input && (x.value = ''))));
  form.addEventListener('submit', e => {
    e.preventDefault();
    let factor = null;
    if (form.have?.value.trim()) factor = factorFromIngredient(r.ingredients[Number(form.line.value)], form.have.value);
    else if (form.yield?.value.trim()) factor = parseAmount(form.yield.value) / base.value;
    else if (form.factor.value.trim()) factor = parseAmount(form.factor.value);
    else return closeRecipeScale();
    if (!Number.isFinite(factor) || factor < 0.01 || factor > 1000)
      return toast('Dit kon niet worden omgerekend. Controleer wat je hebt ingevuld.');
    chooseRecipeFactor(factor);
  });
  el.querySelectorAll('[data-cancel], [data-x]').forEach(b => b.addEventListener('click', closeRecipeScale));
  el.addEventListener('mousedown', e => {
    if (e.target === el) closeRecipeScale();
  });
  el.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeRecipeScale();
  });
  setTimeout(() => form.factor.focus(), 0);
}

// Alleen de naam van een ingrediënt: "1000 slagroom" wordt "slagroom".
const ingredientNameMemo = new Map();
function ingredientNameOf(line) {
  const raw = String(line || '');
  let name = ingredientNameMemo.get(raw);
  if (name === undefined) {
    if (ingredientNameMemo.size > 50000) ingredientNameMemo.clear();
    name = computeIngredientName(raw);
    ingredientNameMemo.set(raw, name);
  }
  return name;
}
function computeIngredientName(line) {
  // "250 gramos de mantequilla", "100 grammes d'huile", "50 grams of butter": het woordje hoort bij de eenheid.
  const name = parseIngredientAmount(line)
    ?.rest.replace(/^[\s,.:;-]+/, '')
    .replace(/^(?:de|del|of)\s+|^d['’]\s*/i, '')
    .trim();
  return name || String(line || '');
}

// Deel van een recept ("Deeg:"): staat als kopregel tussen de ingrediënten en de bereiding.
function recipePartName(line) {
  const s = String(line || '').trim();
  if (!/:$/.test(s) || s.length > 60 || LEADING_AMOUNT.test(s)) return '';
  return s.slice(0, -1).trim();
}

// Stapnummers: elk deel begint weer bij 1; een kopregel krijgt geen nummer.
function recipeStepNumbers(steps) {
  let n = 0;
  return (steps || []).map(s => {
    if (recipePartName(s)) {
      n = 0;
      return 0;
    }
    return ++n;
  });
}

// Snelknoppen ½× 1× 2× 5× 10× en een vakje voor een eigen factor, net zo groot als de knoppen, met alleen "×".
// Meer omrekenen (op opbrengst of op wat je hebt) open je in de app met het woord "Omrekenen" ervoor.
const RECIPE_FACTORS = [
  [0.5, '½×'],
  [1, '1×'],
  [2, '2×'],
  [5, '5×'],
  [10, '10×']
];
function recipeMultipliersHtml(handler = 'setRecipeFactor', r = null) {
  return `<div class="rp-multipliers" role="group" aria-label="${esc(t('Omrekenen'))}">${recipeBatchButtons(r)
    .map(([f, label]) => `<button type="button" data-factor="${f}" onclick="${handler}(${f})">${esc(label)}</button>`)
    .join(
      ''
    )}<label class="rp-factor-own" title="${esc(t('Eigen factor'))}"><input inputmode="decimal" autocomplete="off" aria-label="${esc(t('Eigen factor'))}" onchange="setOwnFactor(this, '${handler}')" onkeydown="if (event.key === 'Enter') this.blur()"><span aria-hidden="true">×</span></label></div>`;
}

// Eigen batchknoppen: een factor ("2×", "0,5") of een hoeveelheid ("4 kg", "500 g", "2 l"). Een hoeveelheid werkt
// alleen bij een recept met een opbrengst in gewicht of inhoud (1000 g → 4 kg is 4×); anders blijft die knop weg.
// Volgorde: bij een recept van een keukenteam de knoppen van dat team, anders die van jezelf (Pro), anders de standaard.
function parseBatchSize(text) {
  const s = String(text || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
  const f = s.match(/^(\d+(?:[.,]\d+)?|½|¼)\s*[×x]?$/);
  if (f) {
    const value = f[1] === '½' ? 0.5 : f[1] === '¼' ? 0.25 : parseAmount(f[1]);
    return value > 0 && value <= 1000 ? { factor: value, label: `${formatNumber(value)}×` } : null;
  }
  const m = s.match(/^(\d+(?:[.,]\d+)?)\s*([a-z]+)$/);
  const unit = m && UNIT_INFO.get(m[2]);
  if (!unit || !['mass', 'volume'].includes(unit.family)) return null;
  const value = parseAmount(m[1]);
  if (!(value > 0)) return null;
  return { amount: value * unit.base, family: unit.family, label: `${formatNumber(value)} ${m[2]}` };
}

// De lijst die geldt voor recept r (strings), of null voor de standaard.
function batchSizesFor(r) {
  const team = r && typeof teamOfRecipe === 'function' ? teamOfRecipe(r) : null;
  const teamList = team?.settings?.batches;
  if (Array.isArray(teamList) && teamList.length) return teamList;
  const own = typeof account !== 'undefined' ? account?.batches : null;
  if (Array.isArray(own) && own.length && (typeof isPro !== 'function' || demoMode || isPro())) return own;
  return null;
}

function recipeBatchButtons(r) {
  const list = batchSizesFor(r);
  if (!list) return RECIPE_FACTORS;
  const base = r ? parseYield(r.yield) : null;
  const baseUnit = base && UNIT_INFO.get(base.unit);
  const out = [];
  for (const item of list) {
    const b = parseBatchSize(item);
    if (!b) continue;
    if (b.factor) out.push([b.factor, b.label]);
    else if (baseUnit && baseUnit.family === b.family && base.value > 0) {
      const factor = Math.round((b.amount / (base.value * baseUnit.base)) * 1e6) / 1e6;
      out.push([factor, b.label]);
    }
  }
  return out.length ? out : RECIPE_FACTORS;
}

// Eigen factor uit het vakje: leeg is terug naar het origineel.
function setOwnFactor(input, handler) {
  const fn = window[handler];
  if (typeof fn !== 'function') return;
  if (!input.value.trim()) return fn(1);
  const factor = parseAmount(input.value);
  if (!Number.isFinite(factor) || factor < 0.01 || factor > 1000) {
    toast('Vul een factor in tussen 0,01 en 1000, bijvoorbeeld 25.');
    input.value = '';
    return;
  }
  fn(factor);
}

// Knoppen en eigen vakje laten zien welke factor er nu geldt.
function markRecipeFactor(scope, factor) {
  let preset = false;
  scope.querySelectorAll('.rp-multipliers button[data-factor]').forEach(b => {
    const on = Math.abs(+b.dataset.factor - factor) < 1e-9;
    if (on) preset = true;
    b.classList.toggle('is-on', on);
  });
  scope.querySelectorAll('.rp-factor-own input').forEach(input => {
    input.value = preset ? '' : formatNumber(factor);
    input.closest('.rp-factor-own').classList.toggle('is-on', !preset);
  });
}

// Print het recept zoals het op het scherm staat: omgerekend als er een andere opbrengst is gekozen.
function printCurrentRecipe() {
  if (window._savourScaled && String(window._savourScaled.recipe.id) === String(currentId)) printScaledRecipe();
  else printRecipe(currentId);
}

function printScaledRecipe() {
  const s = window._savourScaled;
  if (!s) {
    toast?.('Reken eerst het recept om.');
    return;
  }
  const r = s.recipe;
  const scaled = {
    ...r,
    yield: s.rawTarget.startsWith('×')
      ? `${r.yield ? r.yield + ' ' : ''}${s.rawTarget}`
      : `${r.yield || ''} → ${s.rawTarget} (factor ${s.format(s.factor)})`,
    ingredients: (r.ingredients || []).map(x => scaleIngredientText(x, s.factor))
  };
  const map = recipes.some(x => x.id === r.id) ? null : sharedMaps.find(m => m.recipeIds.includes(r.id));
  openPrintBundle([scaled], { mapId: map?.id || null });
}

// ---- Eigen batchknoppen instellen ----
// scope 'own' = jouw account (Instellingen → Weergave, Pro); anders het id van een keukenteam (alleen de eigenaar).
function batchListOf(scope) {
  if (scope === 'own') return Array.isArray(account.batches) ? account.batches : [];
  const m = findSharedMap(scope);
  return Array.isArray(m?.settings?.batches) ? m.settings.batches : [];
}

function batchEditorHtml(scope) {
  const list = batchListOf(scope);
  const shown = list.length ? list : RECIPE_FACTORS.map(([, label]) => label);
  const chips = shown
    .map(
      (b, i) =>
        `<span class="batch-size-chip" translate="no">${esc(b)}${list.length ? `<button type="button" aria-label="${esc(t('Verwijderen'))}" onclick="removeBatchSize('${escJs(scope)}', ${i})">×</button>` : ''}</span>`
    )
    .join('');
  return `<div class="batch-size-editor" data-batch-scope="${esc(scope)}"><div class="batch-size-chips">${chips}${list.length ? '' : `<small class="muted">${esc(t('standaard'))}</small>`}</div><div class="batch-size-add"><input id="batchSizeInput-${esc(scope)}" placeholder="${esc(t('bijv. 2× of 4 kg'))}" autocomplete="off" onkeydown="if(event.key==='Enter'){event.preventDefault();addBatchSize('${escJs(scope)}')}"><button type="button" class="btn small" onclick="addBatchSize('${escJs(scope)}')">${esc(t('Toevoegen'))}</button>${list.length ? `<button type="button" class="btn small" onclick="resetBatchSizes('${escJs(scope)}')">${esc(t('Standaard'))}</button>` : ''}</div></div>`;
}

async function addBatchSize(scope) {
  const input = document.getElementById(`batchSizeInput-${scope}`);
  const value = String(input?.value || '').trim();
  if (!value) return;
  const b = parseBatchSize(value);
  if (!b) return toast(t('Vul een factor in (2×) of een hoeveelheid in g, kg, ml of l (4 kg).'));
  const list = batchListOf(scope).slice();
  if (list.length >= 8) return toast(t('Hooguit 8 knoppen.'));
  if (list.some(x => parseBatchSize(x)?.label === b.label)) return toast(t('Deze knop is er al.'));
  list.push(b.label);
  await saveBatchSizes(scope, list);
}

async function removeBatchSize(scope, i) {
  const list = batchListOf(scope).slice();
  list.splice(i, 1);
  await saveBatchSizes(scope, list);
}

async function resetBatchSizes(scope) {
  await saveBatchSizes(scope, []);
}

async function saveBatchSizes(scope, list) {
  const value = list.length ? list : null;
  // Demo: alleen in deze sessie, niets opslaan.
  if (demoMode) {
    if (scope === 'own') account.batches = value;
    else if (findSharedMap(scope))
      findSharedMap(scope).settings = { ...(findSharedMap(scope).settings || {}), batches: value };
    return scope === 'own' ? renderSettings() : renderTeamSettings(scope);
  }
  if (scope === 'own') {
    if (!isPro()) return askForPro(t('Eigen omrekenknoppen'));
    const { error } = await supabaseClient.from('profiles').update({ batch_sizes: value }).eq('id', currentUser.id);
    if (error) {
      console.warn(error);
      return toast(t('Opslaan lukte niet. Probeer het later opnieuw.'));
    }
    account.batches = value;
    renderSettings();
  } else {
    const m = findSharedMap(scope);
    if (!m || !canManageShared(m)) return;
    // Konden de teaminstellingen niet worden gelezen, dan zou bewaren de andere instellingen wissen.
    if (m.settingsLoaded === false) return toast(t('Opslaan lukte niet. Probeer het later opnieuw.'));
    const settings = { ...(m.settings || {}), batches: value };
    if (!value) delete settings.batches;
    const { error } = await supabaseClient.from('shared_maps').update({ settings }).eq('id', m.id);
    if (error) {
      console.warn(error);
      return toast(t('Opslaan lukte niet. Probeer het later opnieuw.'));
    }
    m.settings = settings;
    renderTeamSettings(m.id);
  }
  toast(t('Omrekenknoppen bewaard'));
}
