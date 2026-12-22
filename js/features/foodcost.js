// Foodcost: de rekenkern (2026-11-24). Alleen rekenen: dit bestand tekent niets en slaat niets op, zodat het in
// Node te testen is (tests/foodcost.test.mjs, npm run test:foodcost). Schermen: foodcost-screens.js; laden en
// opslaan: foodcost-data.js. Onderzoek en plan: docs/onderzoek-foodcost.md.
//
// Betrouwbaar: Savour verzint nooit een prijs, opbrengst, gewicht per stuk of omrekening. Ontbreekt er iets, dan
// krijgt die regel een status (geen-prijs, eenheid, ...) en is het totaal een ondergrens ("minstens"), nooit een
// stil totaal met € 0. Elke regel krijgt de herleiding mee (steps), zodat de kok ziet waar een bedrag vandaan komt.
//
// Eenheden: elke hoeveelheid gaat naar gram (g), milliliter (ml), stuks (stuk) of een eigen woord (teen, blik, bos).
// Gram ↔ milliliter alleen met "1 l = … kg" van de kok; stuks en eigen woorden alleen met het gewicht dat de kok
// invulde. Prijzen zijn altijd zonder btw.

// Woorden voor "per stuk". Een regel zonder eenheid ("3 eieren") telt ook in stuks.
const FC_PIECE_WORDS = new Set(
  'st st. stuk stuks stk piece pieces pc pcs stück stücke pieza piezas unidad unidades ud uds pièce pièces'.split(' ')
);
// Woorden in een opbrengst die porties betekenen: "10 porties", "12 stuks", "8 personen".
const FC_PORTION_WORDS = new Set(
  'portie porties portion portions people pax personen persoon pers pers. couvert couverts cover covers serving servings serves bord borden stuk stuks st pieces piece portionen person personen stück porción porciones ración raciones persona personas part parts personne personnes assiette assiettes'.split(
    ' '
  )
);

// "1 recept basisroomijs", "1/2 recept koekjesbeslag", "3 x een batch jus": zoveel keer het hele basisrecept.
const FC_WHOLE_RECIPE =
  /^\s*(?:\d+(?:[.,/]\d+)?|[½¼¾])\s*(?:x\s*)?(?:een\s+)?(?:recept|receptuur|batch|recipe|rezept|receta|recette)(?=\s)/i;

// Zout en peper "naar smaak": alleen regels die uit niets anders bestaan ("Peper en zout", "snufje zeezout",
// "salt and pepper"). "Zout en citroen" of "pekel" telt dus niet mee.
const FC_SEASONING_MAIN =
  /^(?:(?:zee|keuken|maldon)?zout|(?:zwarte|witte)?peper|salt|seasalt|pepper|salz|meersalz|pfeffer|sal|pimienta|sel|poivre)$/;
const FC_SEASONING_WORDS = new Set(
  'en of naar op smaak een snuf snufje beetje wat vers versgemalen gemalen fijn grof grove zwarte witte uit de molen and or to taste a pinch of fresh freshly ground black white sea und oder nach geschmack eine prise frisch gemahlen gemahlener schwarzer weißer aus der mühle y o al gusto una pizca recién molida negra blanca marina et ou selon goût au une pincée du moulin noir blanc mer fleur'.split(
    ' '
  )
);
const FC_PEPPERCORNS =
  /^(?:(?:zwarte |witte |hele )?peperkorrels?|(?:black |white |whole )?peppercorns?|pfefferkörner|granos? de pimienta|grains? de poivre)$/;

function fcIsSeasoning(line) {
  const words = String(line || '')
    .toLocaleLowerCase('nl-NL')
    .split(/[^\p{L}]+/u)
    .filter(Boolean);
  return (
    words.some(w => FC_SEASONING_MAIN.test(w)) &&
    words.every(w => FC_SEASONING_MAIN.test(w) || FC_SEASONING_WORDS.has(w))
  );
}

// Kraanwater kost niets. Alleen als de regel echt alleen water is; "kokoswater" of "bruiswater" niet, en wie zelf een
// product Water met een prijs heeft, rekent daarmee.
const FC_TAP_WATER =
  /^(?:(?:koud|warm|heet|lauw|kokend|kraan|cold|warm|hot|boiling|tap|kaltes|warmes|heißes|kochendes) ?)?(?:water|wasser|agua|eau)(?: (?:fría|caliente|froide|chaude))?$/;

function fcWord(w) {
  return String(w || '')
    .toLocaleLowerCase('nl-NL')
    .replace(/\.$/, '')
    .trim();
}

// Hoeveelheid uit een eenheidswoord en getal: { value, kind: 'g'|'ml'|'stuk'|'woord', word }.
function fcAmountOf(value, unit, unitText) {
  if (unit) {
    if (unit.family === 'mass' || unit.family === 'imperial') return { value: value * unit.base, kind: 'g', word: '' };
    // Lepels, cups, liters en fl.oz zijn een volume.
    return { value: value * unit.base, kind: 'ml', word: '' };
  }
  const w = fcWord(unitText);
  if (!w || FC_PIECE_WORDS.has(w)) return { value, kind: 'stuk', word: '' };
  return { value, kind: 'woord', word: w };
}

// Hoeveelheid vooraan een ingrediëntregel. "2-3 uien": Savour rekent met de hoogste (en zegt dat).
// null als er geen hoeveelheid staat ("zout naar smaak").
function fcLineAmount(line) {
  const p = parseIngredientAmount(line);
  if (!p || !(p.value > 0)) return null;
  const top = p.value2 && p.value2 > p.value ? p.value2 : p.value;
  return {
    ...fcAmountOf(top, p.unit, p.unitText),
    range: top !== p.value,
    text: p.amount + (p.unitText ? ' ' + p.unitText : '')
  };
}

// Opbrengst van een recept als hoeveelheid: "2 liter" → 2000 ml, "10 porties" → 10 'woord' porties.
function fcYieldAmount(text) {
  const y = parseYield(text);
  if (!y) return null;
  const word = y.unit.toLowerCase().split(' ')[0];
  const unit = UNIT_INFO.get(word) || UNIT_INFO.get(word.replace(/\.$/, '')) || null;
  const a = fcAmountOf(y.value, unit, unit ? '' : word);
  return { ...a, portion: !unit && (!word || FC_PORTION_WORDS.has(fcWord(word))) };
}

// Aantal porties van een recept: wat de kok bij de kostprijs invulde, anders uit de opbrengst als die porties,
// personen of stuks noemt. null: onbekend (dan geen prijs per portie, wel het totaal).
function fcPortions(r, rc) {
  if (rc?.portions > 0) return { value: Number(rc.portions), source: 'kok' };
  const y = fcYieldAmount(r?.yield);
  if (y && (y.kind === 'stuk' || (y.kind === 'woord' && y.portion))) return { value: y.value, source: 'opbrengst' };
  return null;
}

// Gram per eenheid van een hoeveelheid, met de gegevens van de kok. null = niet bekend.
function fcGramsPer(kind, word, cp) {
  if (kind === 'g') return 1;
  if (kind === 'ml') return cp?.density > 0 ? Number(cp.density) : null; // kg per liter = g per ml
  if (kind === 'stuk') return cp?.units?.stuk > 0 ? Number(cp.units.stuk) : null;
  // "takje" en "takjes" zijn hetzelfde woord.
  const units = cp?.units || {};
  const k =
    word in units
      ? word
      : Object.keys(units).find(x => x !== 'stuk' && (fcSameWord(x, word) || fcSameWeightWord(x, word)));
  const g = k ? units[k] : null;
  return g > 0 ? Number(g) : null;
}

// Zet een hoeveelheid om naar de eenheid van de prijs ('g', 'ml' of 'stuk').
// Geeft { value } of { need } met wat er ontbreekt: 'density', 'stuk' of het woord ('teen').
function fcConvert(amount, to, cp) {
  if (amount.kind === to && (to !== 'woord' || amount.word === cp?.priceWord)) return { value: amount.value };
  const from = fcGramsPer(amount.kind, amount.word, cp);
  if (from === null) return { need: amount.kind === 'ml' ? 'density' : amount.kind === 'stuk' ? 'stuk' : amount.word };
  const grams = amount.value * from;
  const per = fcGramsPer(to, '', cp);
  if (per === null) return { need: to === 'ml' ? 'density' : 'stuk' };
  return { value: grams / per };
}

// Prijs per gram, milliliter of stuk, na korting. price: { price, pack_qty, pack_unit }; supplier: { discount_pct }.
function fcUnitPrice(price, supplier) {
  const qty = Number(price?.pack_qty);
  const amount = Number(price?.price);
  if (!(qty > 0) || !(amount >= 0)) return null;
  const discount = supplier?.discount_pct > 0 ? Math.min(Number(supplier.discount_pct), 100) : 0;
  return { perUnit: (amount * (1 - discount / 100)) / qty, unit: price.pack_unit, discount };
}

// Kosten van één ingrediëntregel. world levert de opzoekingen (zie fcRecipeCost). Geeft
// { line, key, status, cost, steps } of null voor een kopregel of lege regel.
//   status: ok | vast | overgeslagen | geen-hoeveelheid | geen-product | geen-prijs | eenheid |
//           basisrecept (ok via een basisrecept) | basisrecept-open | geen-opbrengst | kring
//   cost: wat al vaststaat (bij een open basisrecept het deel dat wel bekend is; anders 0 als het niet compleet is).
function fcLineCost(r, line, world, seen) {
  if (recipePartName(line)) return null;
  const key = world.keyOf(line);
  if (!key) return null;
  const base = { line, key, cost: 0, steps: {} };
  const choice = world.choices?.[key];
  if (choice?.skip) return { ...base, status: 'overgeslagen' };
  if (choice && Number.isFinite(Number(choice.fixed)) && choice.fixed !== null && choice.fixed !== '')
    return { ...base, status: 'vast', cost: Number(choice.fixed) };
  const amount = fcLineAmount(line);
  // Prijs die alleen bij dit gerecht hoort (uit de calculator, fcQuickParts): gaat voor de prijslijst en rekent mee
  // als de hoeveelheid verandert. Past de eenheid niet meer bij die prijs, dan telt weer de gewone prijs.
  if (choice?.price && amount) {
    const unitPrice = fcUnitPrice(choice.price, null);
    const conv = unitPrice ? fcConvert(amount, unitPrice.unit, null) : { need: 'prijs' };
    if (!conv.need) {
      const pct = Number(choice.price.yield_pct);
      const yieldPct = pct > 0 && pct < 100 ? pct : null;
      const bought = yieldPct ? conv.value / (yieldPct / 100) : conv.value;
      return {
        ...base,
        status: 'ok',
        cost: bought * unitPrice.perUnit,
        steps: { amount, price: choice.price, unitPrice, used: conv.value, bought, yieldPct, dishPrice: true }
      };
    }
  }
  const target = world.recipeFor(r, line);
  if (target) {
    if (seen.has(String(target.id))) return { ...base, status: 'kring', steps: { recipe: target } };
    // world.subCost: hergebruik een uitkomst die al bekend is (zie costWorld); anders gewoon uitrekenen.
    const sub = world.subCost ? world.subCost(target, seen) : fcRecipeCost(target, world, new Set(seen));
    const y = fcYieldAmount(target.yield);
    const steps = { recipe: target, sub, amount, yieldAmount: y };
    if (!amount) return { ...base, status: 'geen-hoeveelheid', steps };
    // "1 recept basisroomijs" is het hele recept, ook als de opbrengst in gram staat of ontbreekt.
    const whole = FC_WHOLE_RECIPE.test(line);
    if (!y && !whole) return { ...base, status: 'geen-opbrengst', steps };
    const share = whole ? amount.value : fcShareOf(amount, y, world.recipeSettings?.(target));
    if (share === null) return { ...base, status: 'eenheid', steps: { ...steps, need: 'opbrengst' } };
    steps.share = share;
    const cost = sub.total * share;
    return { ...base, status: sub.complete ? 'basisrecept' : 'basisrecept-open', cost, steps };
  }
  if (!amount) {
    // Zout en peper: het vaste bedrag uit Foodcost → Instellingen, als de kok dat koos.
    if (world.seasoning != null && Number(world.seasoning) >= 0 && fcIsSeasoning(line))
      return { ...base, status: 'vast', cost: Number(world.seasoning), steps: { seasoning: true } };
    return { ...base, status: 'geen-hoeveelheid' };
  }
  // "5 peperkorrels": een paar korrels weegt niets wat je kunt wegen; ze tellen als zout en peper.
  if (
    amount.kind === 'stuk' &&
    world.seasoning != null &&
    Number(world.seasoning) >= 0 &&
    FC_PEPPERCORNS.test(ingredientNameOf(line).toLocaleLowerCase('nl-NL').replace(/,.*$/, '').trim())
  )
    return { ...base, status: 'vast', cost: Number(world.seasoning), steps: { seasoning: true } };
  const cp = world.costProductFor(key, line);
  // "water (12,5%)": het percentage tussen haakjes hoort niet bij de naam.
  const water = ingredientNameOf(line)
    .toLocaleLowerCase('nl-NL')
    .replace(/\s*\([^)]*\)\s*$/, '')
    .replace(/,.*$/, '')
    .trim();
  if (!cp && FC_TAP_WATER.test(water)) return { ...base, status: 'vast', steps: { amount, water: true } };
  // Geen eigen prijs: dan eventueel de Savour-indicatie (richtprijs of mediaan van keukens die meedoen, zie
  // supabase/2026-11-24-foodcost-indicatie.sql). Altijd zichtbaar als "indicatie", nooit als eigen prijs.
  const indicated = () => {
    for (const ind of world.indicationsFor?.(key, cp) || []) {
      const conv = fcConvertWithHint(fcNamedPiece(amount, line, cp, ind.unit), ind.unit, cp || null, line);
      if (conv.need) continue;
      return {
        ...base,
        status: 'indicatie',
        cost: conv.value * Number(ind.per_unit),
        steps: { amount, product: cp || null, indication: ind, used: conv.value, weightHint: conv.hint || null }
      };
    }
    return null;
  };
  if (!cp) return indicated() || { ...base, status: 'geen-product', steps: { amount } };
  const chosen = world.priceFor(cp);
  if (!chosen) return indicated() || { ...base, status: 'geen-prijs', steps: { amount, product: cp } };
  const unitPrice = fcUnitPrice(chosen.price, chosen.supplier);
  if (!unitPrice) return indicated() || { ...base, status: 'geen-prijs', steps: { amount, product: cp } };
  const conv = fcConvertWithHint(fcNamedPiece(amount, line, cp, unitPrice.unit), unitPrice.unit, cp, line);
  const steps = { amount, product: cp, price: chosen.price, supplier: chosen.supplier || null, unitPrice };
  if (conv.need) return { ...base, status: 'eenheid', steps: { ...steps, need: conv.need } };
  const yieldPct = cp.yield_pct > 0 && cp.yield_pct <= 100 ? Number(cp.yield_pct) : null;
  const bought = yieldPct ? conv.value / (yieldPct / 100) : conv.value;
  return {
    ...base,
    status: 'ok',
    cost: bought * unitPrice.perUnit,
    steps: { ...steps, used: conv.value, bought, yieldPct, weightHint: conv.hint || null }
  };
}

// Een berekening uit de calculator (js/foodcost-calc.js) als onderdelen van een gerecht: hoeveelheden per bord, en per
// ingrediënt de ingetikte prijs, verpakking en afval als keuze bij dit gerecht. rows: { name, qty, unit, price, pack,
// per, waste } met getallen of null. Geeft { components, choices } of { error, name } als het niet eenduidig is.
const FC_QUICK_UNITS = {
  g: ['g', 1],
  kg: ['g', 1000],
  ml: ['ml', 1],
  cl: ['ml', 10],
  dl: ['ml', 100],
  l: ['ml', 1000],
  st: ['stuk', 1]
};
function fcQuickParts(rows, portions, keyOf) {
  const byKey = new Map();
  for (const row of rows) {
    const name = String(row.name || '')
      .trim()
      .replace(/\s+/g, ' ');
    if (!name && row.qty == null && row.price == null) continue;
    if (!name) return { error: 'naam' };
    const [kind, factor] = FC_QUICK_UNITS[row.unit] || [];
    const value = row.qty > 0 ? (row.qty * factor) / portions : null;
    let price = null;
    if (row.price != null) {
      const [priceKind, priceFactor] = FC_QUICK_UNITS[row.per] || [];
      if (priceKind !== kind) return { error: 'eenheid', name };
      price = {
        price: row.price,
        pack_qty: (row.pack ?? 1) * priceFactor,
        pack_unit: priceKind,
        yield_pct: row.waste > 0 && row.waste < 100 ? 100 - row.waste : null
      };
      if (!(price.pack_qty > 0) || !(price.price >= 0)) return { error: 'prijs', name };
    }
    const key = keyOf('1 g ' + name);
    const same = byKey.get(key);
    // Twee keer hetzelfde ingrediënt met dezelfde prijs: samen één regel. Met een andere prijs kan Savour niet
    // kiezen; dan geeft de kok ze een eigen naam.
    if (same) {
      if (same.kind !== kind || JSON.stringify(same.price) !== JSON.stringify(price)) return { error: 'dubbel', name };
      same.value = same.value == null && value == null ? null : (same.value || 0) + (value || 0);
    } else byKey.set(key, { name, kind, value, price });
  }
  const components = [];
  const choices = {};
  for (const x of byKey.values()) {
    let line = x.name;
    if (x.value != null) {
      const v = Math.round(x.value * (x.value < 1 ? 1000 : 100)) / (x.value < 1 ? 1000 : 100);
      const amount = String(v).replace('.', scaleDecimalComma() ? ',' : '.');
      line = `${amount} ${x.kind === 'stuk' ? (v === 1 ? 'stuk' : 'stuks') : x.kind} ${x.name}`;
      const back = fcLineAmount(line);
      if (!back || back.kind !== x.kind || Math.abs(back.value - v) > 1e-6) return { error: 'naam', name: x.name };
    }
    components.push({ line });
    if (x.price) choices[keyOf(line)] = { price: x.price };
  }
  return { components, choices };
}

// Welk deel van een basisrecept is deze hoeveelheid? 150 ml van "2 liter" = 0,075. Gram tegenover liter alleen
// met "1 l = … kg" die de kok bij het basisrecept invulde (settings.density). null als het niet te zeggen is.
function fcShareOf(amount, y, settings) {
  if (!amount || !y || !(y.value > 0)) return null;
  if (amount.kind === y.kind && (amount.kind !== 'woord' || fcSameWord(amount.word, y.word)))
    return amount.value / y.value;
  if (amount.kind === 'stuk' && y.kind === 'woord' && y.portion) return amount.value / y.value;
  if (amount.kind === 'woord' && y.kind === 'stuk') return amount.value / y.value;
  // Een portie per couvert ("40 portie") tegenover een opbrengst in porties.
  if (amount.kind === 'woord' && y.kind === 'woord' && y.portion && FC_PORTION_WORDS.has(amount.word))
    return amount.value / y.value;
  const d = Number(settings?.density);
  if (d > 0 && amount.kind === 'g' && y.kind === 'ml') return amount.value / d / y.value;
  if (d > 0 && amount.kind === 'ml' && y.kind === 'g') return (amount.value * d) / y.value;
  return null;
}

// "portie" en "porties", "liter" en "liters": hetzelfde woord.
function fcSameWord(a, b) {
  const x = fcWord(a);
  const y = fcWord(b);
  if (x === y) return true;
  const short = x.length < y.length ? x : y;
  const long = x.length < y.length ? y : x;
  return short.length >= 3 && long.startsWith(short) && long.length - short.length <= 3;
}

// 'indicatie' telt als uitgerekend, maar het recept laat zien hoeveel regels op een indicatie rusten (indicated).
const FC_DONE = new Set(['ok', 'vast', 'overgeslagen', 'basisrecept', 'indicatie']);

// Kostprijs van een recept.
// world: {
//   keyOf(line)                  → zoeksleutel van het ingrediënt (ingredientKey)
//   recipeFor(r, line)           → gekoppeld basisrecept of null
//   costProductFor(key, line)    → { id, name, yield_pct, density, units } of null
//   priceFor(costProduct)        → { price: { price, pack_qty, pack_unit, ... }, supplier } of null
//   settingsFor(r)               → { portions, density, choices, sell_price, target_pct } van dit recept (of null)
// }
// Geeft { total, complete, open, lines, portions, perPortion }. total is bij een onvolledig recept een ondergrens.
function fcRecipeCost(r, world, seen = new Set()) {
  seen.add(String(r.id));
  const rc = world.settingsFor?.(r) || null;
  const lineWorld = { ...world, choices: rc?.choices || {}, recipeSettings: world.settingsFor };
  const lines = (r.ingredients || []).map(line => fcLineCost(r, line, lineWorld, seen)).filter(Boolean);
  const total = lines.reduce((s, x) => s + (Number.isFinite(x.cost) ? x.cost : 0), 0);
  const open = lines.filter(x => !FC_DONE.has(x.status));
  const portions = fcPortions(r, rc);
  // Regels die (ook via een basisrecept) op een Savour-indicatie rusten in plaats van op een eigen prijs.
  const indicated = lines.filter(x => x.status === 'indicatie' || x.steps?.sub?.indicated > 0).length;
  return {
    total,
    complete: open.length === 0 && lines.length > 0,
    open: open.length,
    indicated,
    lines,
    portions,
    perPortion: portions ? total / portions.value : null
  };
}

// Verkoopprijs, foodcost en marge per portie (alles zonder btw).
function fcFoodcostPct(cost, sell) {
  return cost >= 0 && sell > 0 ? (cost / sell) * 100 : null;
}
function fcSuggestedPrice(cost, targetPct) {
  return cost >= 0 && targetPct > 0 && targetPct < 100 ? cost / (targetPct / 100) : null;
}
function fcWithVat(amount, vatPct) {
  return amount * (1 + (Number(vatPct) || 0) / 100);
}
function fcWithoutVat(amount, vatPct) {
  return amount / (1 + (Number(vatPct) || 0) / 100);
}

// Een inkoopverpakking als hoeveelheid in gram, milliliter of stuks: "doos 6 × 1 kg" → 6000 g, "fles 0,75 l" →
// 750 ml, "per stuk" → 1 stuk, "10 × 250 g" → 2500 g. null als Savour het niet zeker kan lezen.
function fcParsePack(text) {
  let s = String(text || '')
    .toLocaleLowerCase('nl-NL')
    .replace(/[×*]/g, ' x ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!s) return null;
  if (/^(per\s+)?(stuk|st\.?|stuks|piece|each|stück|unidad|pièce)$/.test(s)) return { qty: 1, unit: 'stuk' };
  let count = 1;
  const multi = s.match(/(\d+(?:[.,]\d+)?)\s*x\s*(.+)$/);
  if (multi) {
    count = parseAmount(multi[1]);
    s = multi[2];
  }
  const m = s.match(/(\d+(?:[.,]\d+)?)\s*([a-zà-ÿ.]+)/);
  if (!m) return null;
  const value = parseAmount(m[1]);
  const word = m[2].replace(/\.$/, '');
  const unit = UNIT_INFO.get(word);
  if (!(value > 0) || !(count > 0)) return null;
  if (unit && ['mass', 'imperial'].includes(unit.family)) return { qty: count * value * unit.base, unit: 'g' };
  if (unit && ['volume', 'flimperial'].includes(unit.family)) return { qty: count * value * unit.base, unit: 'ml' };
  if (FC_PIECE_WORDS.has(word)) return { qty: count * value, unit: 'stuk' };
  return null;
}

// Menu engineering volgens Kasavana en Smith (1982). items: [{ id, sold, margin }] met margin = verkoopprijs min
// kostprijs per bord (zonder btw). Populair: aandeel ≥ 70% van een gelijk aandeel (1/n). Winstgevend: marge ≥ het
// gewogen gemiddelde. Geeft per id 'star' | 'plowhorse' | 'puzzle' | 'dog', en de twee drempels.
function fcMenuEngineering(items) {
  const list = items.filter(x => x.sold >= 0 && Number.isFinite(x.margin));
  const sold = list.reduce((s, x) => s + x.sold, 0);
  if (!list.length || !(sold > 0)) return { classes: {}, popularShare: null, avgMargin: null };
  const popularShare = (1 / list.length) * 0.7;
  const avgMargin = list.reduce((s, x) => s + x.margin * x.sold, 0) / sold;
  const classes = {};
  list.forEach(x => {
    const popular = x.sold / sold >= popularShare;
    const profitable = x.margin >= avgMargin;
    classes[x.id] = popular ? (profitable ? 'star' : 'plowhorse') : profitable ? 'puzzle' : 'dog';
  });
  return { classes, popularShare, avgMargin };
}

// Gangbare gewichten. Savour rekent ermee zolang de kok zelf geen gewicht invulde, en zet dat altijd zichtbaar bij de
// regel (steps.weightHint); een eigen gewicht wint. Bron: USDA FoodData Central (SR Legacy), eetbaar deel,
// middelgroot; 1 liter uit het gewicht van 1 cup (236,6 ml), afgerond. Gelezen 20-12-2026. Gelatine (blaadje goud) en
// vanille (110 tot 150 stokjes per 453,6 g) komen van fabrikanten en verkopers: usda: false. Laurier: 6 blaadjes is
// ongeveer 1 gram (Nederlandse kruidenverkopers), usda: false. Venkel 1 knol 234 g, gember 1 tl geraspt 2 g en peper
// 1 tl gemalen 2,3 g (ook voor gekneusde korrels): USDA. Een bos dille 75 g: zo verkoopt de groothandel hem
// (hoes van 75 gram), niet USDA (notUsda).
// Alleen aanvullen met een bron erbij. [naam van het product, { stuk: g, density: kg per liter, teen/blad/...: g }]
// Niet erin: passievrucht. USDA geeft alleen het vruchtvlees (18 g), terwijl je de hele vrucht per kilo koopt.
const FC_WEIGHT_HINTS = [
  [
    /^(?:(?:scharrel|kippen)?ei(?:eren)?|(?:hele |heel )ei(?:eren)?|eggs?|whole eggs?|eier?|huevos?|(?:œ|oe)ufs?)$/,
    { stuk: 50 }
  ],
  [/^(?:eigeel|eidooiers?|dooiers?|egg yolks?|eigelbe?|yemas?(?: de huevo)?|jaunes? d['’](?:œ|oe)uf)$/, { stuk: 17 }],
  [/^(?:eiwit(?:ten)?|egg whites?|eiweiße?|claras?(?: de huevo)?|blancs? d['’](?:œ|oe)uf)$/, { stuk: 33 }],
  [/^(?:knoflook|garlic|knoblauch|ajo|ail)$/, { teen: 3 }],
  [
    /^(?:(?:teen(?:tje)?|teentjes|tenen) knoflook|knoflook ?(?:teen(?:tje)?|teentjes|tenen)|garlic cloves?|knoblauchzehen?|dientes? de ajo|gousses? d['’]ail)$/,
    { stuk: 3 }
  ],
  [/^(?:(?:goud )?(?:gelatine|gelatina|gélatine)|gold gelatine|gelatine goud)$/, { blad: 2, usda: false }],
  [
    /^(?:(?:blaadjes? gelatine|gelatine ?blaadjes?)|gelatine (?:leaf|leaves|sheets?)|gelatineblatt|gelatineblätter|hojas? de gelatina|feuilles? de gélatine)$/,
    { stuk: 2, usda: false }
  ],
  [
    /^(?:vanille ?(?:stok(?:jes?|ken)?|peul(?:en|tjes?)?)|vanilla (?:pods?|beans?)|vanilleschoten?|vainas? de vainilla|gousses? de vanille)$/,
    { stuk: 3.5, usda: false }
  ],
  // "1 gousse de vanille": Savour leest gousse als het woord voor een teen.
  [/^(?:vanille|vanilla|vainilla)$/, { stuk: 3.5, teen: 3.5, usda: false }],
  [/^(?:bleekselderij|bleekselderie|celery|staudensellerie|apio|céleri(?: branche)?)$/, { stengel: 40 }],
  [/^(?:celery (?:sticks?|stalks?)|(?:tallos? de )?apio|branches? de céleri)$/, { stuk: 40, stengel: 40 }],
  [
    /^(?:bosui(?:en|tjes?)?|lente-?ui(?:en|tjes?)?|spring onions?|scallions?|frühlingszwiebeln?|cebolletas?|oignons? nouveaux?|cébettes?)$/,
    { stuk: 15, stengel: 15 }
  ],
  [
    /^(?:venkel|venkelknol|fennel(?: bulbs?)?|fenchel(?:knolle)?|(?:bulbos? de )?hinojos?|(?:bulbes? de )?fenouils?)$/,
    { stuk: 234 }
  ],
  [
    /^(?:(?:verse |geraspte )?gember|(?:fresh |grated )?ginger|(?:frischer |geriebener )?ingwer|jengibre(?: fresco| rallado)?|gingembre(?: frais| râpé)?)$/,
    { density: 0.41 }
  ],
  [
    /^(?:(?:gekneusde |gemalen |zwarte )?peper(?:korrels?)?|(?:crushed |ground |black )?pepper(?:corns?)?|(?:zerstoßene |gemahlener |schwarzer )?pfeffer(?:körner)?|pimienta(?: negra| en grano machacada| molida)?|poivre(?: noir| concassé| moulu)?)$/,
    { density: 0.47 }
  ],
  [
    /^(?:laurier(?:blad|blaadjes?|bladeren)?|bay leaf|bay leaves|lorbeer(?:blatt|blätter)?|laurel|hojas? de laurel|laurier)$/,
    { blad: 0.17, stuk: 0.17, usda: false }
  ],
  [/^(?:filodeeg|filo|filo pastry|phyllo(?: dough)?|filoteig|pasta filo|pâte filo)$/, { blad: 19 }],
  [
    /^(?:(?:verse )?dille|(?:fresh )?dill|(?:frischer )?dill|eneldo(?: fresco)?|aneth(?: frais)?)$/,
    { tak: 0.2, bos: 75, notUsda: ['bos'] }
  ],
  [
    /^(?:(?:fijn |keuken|tafel)?zout|(?:fine |table )?salt|(?:feines )?salz|sal(?: fina)?|sel(?: fin)?)$/,
    { snuf: 0.4, density: 1.23 }
  ],
  [/^(?:(?:kristal|fijne |witte )?suiker|(?:granulated |caster )?sugar|zucker|azúcar|sucre)$/, { density: 0.85 }],
  [
    /^(?:citroen(?:rasp|zeste)|lemon zest|zitronen(?:abrieb|schale)|ralladura de limón|zeste de citron)$/,
    { density: 0.4 }
  ],
  [/^(?:(?:gele |witte |rode )?ui(?:en)?|onions?|zwiebeln?|cebollas?|oignons?)$/, { stuk: 110 }],
  [/^(?:(?:winter)?(?:wortel|peen)(?:s|en)?|carrots?|karotten?|möhren?|zanahorias?|carottes?)$/, { stuk: 61 }],
  [/^(?:toma(?:at|ten)|tomato(?:es)?|tomaten?|tomates?)$/, { stuk: 123 }],
  [/^(?:sinaasappel(?:s|en)?|oranges?|orangen?|naranjas?)$/, { stuk: 131 }],
  [/^(?:limoen(?:en)?|limes?|limetten?|limas?|citrons? verts?)$/, { stuk: 67 }],
  [/^(?:citroen(?:en)?|lemons?|zitronen?|limón|limones|citrons?)$/, { stuk: 84 }],
  [/^(?:appel(?:s|en)?|apples?|apfel|äpfel|manzanas?|pommes?)$/, { stuk: 182 }],
  [/^(?:ban(?:aan|anen)|bananas?|bananen?|plátanos?|bananes?)$/, { stuk: 118 }],
  [
    /^(?:(?:rode )?paprika['’]?s?|red peppers?|bell peppers?|pimientos?(?: rojos?)?|poivrons?(?: rouges?)?)$/,
    { stuk: 119 }
  ],
  [/^(?:komkommers?|cucumbers?|(?:salat)?gurken?|pepinos?|concombres?)$/, { stuk: 301 }],
  [/^(?:avocado['’]?s?|aguacates?|avocats?)$/, { stuk: 201 }],
  [/^(?:(?:extra vierge )?olijfolie|olive oil|olivenöl|aceite de oliva|huile d['’]olive)$/, { density: 0.91 }],
  [/^(?:koolzaadolie|raapzaadolie|canola oil|rapeseed oil|rapsöl|aceite de colza|huile de colza)$/, { density: 0.92 }],
  [/^(?:(?:volle )?melk|(?:whole )?milk|(?:voll)?milch|leche(?: entera)?|lait(?: entier)?)$/, { density: 1.03 }],
  [/^(?:slagroom|(?:heavy|whipping) cream|(?:schlag)?sahne|nata(?: para montar)?|crème liquide)$/, { density: 1.01 }],
  [/^(?:natuurazijn|azijn|vinegar|essig|vinagre|vinaigre|rode ?wijnazijn|red wine vinegar)$/, { density: 1.01 }],
  [
    /^(?:balsamico(?:azijn)?|balsamic vinegar|balsamicoessig|vinagre balsámico|vinaigre balsamique)$/,
    { density: 1.08 }
  ],
  [/^(?:soja ?saus|soy sauce|sojasoße|salsa de soja|sauce soja)$/, { density: 1.08 }],
  [/^(?:citroensap|lemon juice|zitronensaft|zumo de limón|jus de citron)$/, { density: 1.03 }],
  [/^(?:honing|honey|honig|miel)$/, { density: 1.43 }],
  [/^(?:ahorn(?:siroop|stroop)|maple syrup|ahornsirup|(?:sirope|jarabe) de arce|sirop d['’]érable)$/, { density: 1.33 }]
];
// Woorden uit het recept die hetzelfde gewicht hebben: "blaadjes", "vellen" en "sheets" zijn allemaal een blad.
const FC_WEIGHT_WORDS = [
  ['teen', /^(?:teen(?:tje)?s?|teentjes|tenen|cloves?|zehen?|dientes?|gousses?)$/],
  [
    'blad',
    /^(?:blad(?:en|jes?)?|blaadjes?|vel(?:len|letjes?)?|leaf|leaves|sheets?|blatt|blätter|hojas?|láminas?|feuilles?)$/
  ],
  ['stengel', /^(?:stengel(?:s|tjes?)?|steel(?:tjes?)?|stelen|stalks?|sticks?|stangen?|tallos?|branches?|tiges?)$/],
  ['tak', /^(?:tak(?:ken|jes?)?|sprigs?|zweige?|ramitas?|ramas?|brins?)$/],
  ['snuf', /^(?:snuf(?:jes?)?|pinch(?:es)?|prisen?|pizcas?|pincées?)$/],
  ['bos', /^(?:bos(?:sen|je|jes)?|bunch(?:es)?|bund|bunde|manojos?|bottes?)$/]
];
// "5 st stengels bleekselderij", "3 stuks knoflook bol": Savour leest een aantal stuks, maar de kok bedoelt stengels en
// bollen. Staat dat woord in de regel en vulde de kok er een gewicht voor in, dan geldt dat en niet het gewicht per stuk. Bij een prijs per struik: 5 × 40 g van 500 g.
function fcNamedPiece(amount, line, cp, to) {
  if (amount?.kind !== 'stuk' || !cp?.units || (to === 'stuk' && !(cp.units.stuk > 0))) return amount;
  const words = ingredientNameOf(line)
    .toLocaleLowerCase('nl-NL')
    .replace(/,.*$/, '')
    .split(/[^\p{L}]+/u)
    .filter(Boolean);
  if (words.length < 2) return amount;
  const unit = Object.keys(cp.units).find(
    k =>
      k !== 'stuk' &&
      cp.units[k] > 0 &&
      words.some(
        w =>
          w === k || fcSameWeightWord(w, k) || (w.startsWith(k) && /^(?:[a-z]?en|n|s|t?jes?)$/.test(w.slice(k.length))) // bol: bollen
      )
  );
  return unit ? { ...amount, kind: 'woord', word: unit } : amount;
}
function fcSameWeightWord(a, b) {
  return FC_WEIGHT_WORDS.some(([, re]) => re.test(fcWord(a)) && re.test(fcWord(b)));
}
// need: 'stuk', 'density' of het eigen woord uit het recept ("teen"). { value, usda } of null.
function fcWeightHint(name, need) {
  const k = String(name || '')
    .toLocaleLowerCase('nl-NL')
    .replace(/,.*$/, '')
    .trim();
  const h = FC_WEIGHT_HINTS.find(([re]) => re.test(k))?.[1];
  const word = FC_WEIGHT_WORDS.find(([, re]) => re.test(fcWord(need)))?.[0];
  const value = h && (h[need] || h[word]);
  const unit = h?.[need] ? need : word;
  return value ? { value, usda: h.usda !== false && !(h.notUsda || []).includes(unit) } : null;
}

// Omrekenen zoals fcConvert, en als er een gewicht ontbreekt met het gangbare gewicht: { value, hint } of { need }.
// De naam uit het recept gaat voor: een product heet bij de leverancier vaak "Knoflook gepeld emmer".
function fcConvertWithHint(amount, to, cp, line) {
  const conv = fcConvert(amount, to, cp);
  if (!conv.need) return conv;
  const name = ingredientNameOf(line);
  // "1 snufje zout" leest Savour als een stuk: dat is nooit een gewicht per stuk.
  const pinch = conv.need === 'stuk' && FC_WEIGHT_WORDS.find(([w]) => w === 'snuf')[1].test(fcWord(name.split(' ')[0]));
  const hint = pinch
    ? fcWeightHint(name.split(' ').slice(1).join(' '), 'snuf')
    : fcWeightHint(name, conv.need) || fcWeightHint(cp?.name, conv.need);
  if (!hint) return conv;
  const units = { ...cp?.units };
  if (conv.need !== 'density') units[conv.need] = hint.value;
  const next = fcConvert(amount, to, { ...cp, units, density: conv.need === 'density' ? hint.value : cp?.density });
  return next.need ? conv : { ...next, hint: { ...hint, need: pinch ? 'snufje' : conv.need } };
}

// Voorstel voor de opbrengst van een basisrecept: alle ingrediënten met een gewicht bij elkaar, in gram. Alleen een
// voorstel voor de kok: bij inkoken, zeven of uitlekken blijft er minder over. { grams, missing: [regels] }.
// Een liter zonder bekend gewicht telt als een kilo (asWater: hoeveel regels dat zijn).
function fcIngredientSum(r, productFor) {
  const out = { grams: 0, missing: [], asWater: 0 };
  (r?.ingredients || []).forEach(line => {
    if (recipePartName(line) || !String(line).trim()) return;
    const a = fcLineAmount(line);
    if (!a) {
      if (!fcIsSeasoning(line)) out.missing.push(line);
      return;
    }
    let per = fcGramsPer(a.kind, a.word, productFor?.(line) || null);
    if (per === null && a.kind === 'ml') {
      per = 1;
      out.asWater++;
    }
    if (per === null) out.missing.push(line);
    else out.grams += a.value * per;
  });
  out.grams = Math.round(out.grams);
  return out;
}

// Hoeveelheid van een onderdeel op een bord aanpassen, de rest van de regel blijft gelijk:
// ("160 g patrijs", "180 g") → "180 g patrijs". Een leeg veld haalt de hoeveelheid weg.
const FC_PORTION_LEAD =
  /^(porties?|portionen|portions?|raciones|ración|porciones|porción|personen|couverts?)\s+(?=\S)/i;
function fcLineParts(line) {
  const p = parseIngredientAmount(line);
  if (!p) return { amount: '', name: String(line || '').trim() };
  const name = p.rest.replace(/^[\s:;-]+/, '').trim();
  // "1 portie beurre blanc": portie hoort bij de hoeveelheid.
  const portion = p.unitText ? null : name.match(FC_PORTION_LEAD);
  if (portion) return { amount: p.amount + ' ' + portion[1], name: name.slice(portion[0].length) };
  return name
    ? { amount: (p.amount + (p.unitText ? ' ' + p.unitText : '')).trim(), name }
    : { amount: '', name: String(line).trim() };
}
// null als Savour de hoeveelheid niet kan lezen. Een kaal getal vanaf 10 is op een bord altijd gram ("160" → "160 g");
// dat staat daarna zichtbaar in het veld.
function fcSetLineAmount(line, text) {
  const { name } = fcLineParts(line);
  let v = String(text || '')
    .trim()
    .replace(/\s+/g, ' ');
  if (!v) return name;
  if (/^\d+(?:[.,]\d+)?$/.test(v) && parseAmount(v) >= 10) v += ' g';
  const p = parseIngredientAmount(v + ' ' + name);
  return p && p.value > 0 && /^[\d½¼¾⅓⅔]/.test(v) ? v + ' ' + name : null;
}

// Gangbare opbrengsten na schoonmaken, alleen als hint bij het invullen: de kok vult zelf het getal in.
// Bron: de tabel bij de foodcost calculator van Apicbase (gelezen 23-11-2026). Een bandbreedte, nooit een vaste
// waarde; aanvullen alleen met een bron erbij.
const FC_YIELD_HINTS = [
  [/ossenhaas|beef tenderloin|rinderfilet|solomillo|filet de b/, '70–75%'],
  [/hele kip|whole chicken|ganzes h(ä|a)hnchen|pollo entero|poulet entier/, '55–65%'],
  [/zalmfilet|salmon fillet|lachsfilet|filete de salm|filet de saumon/, '80–90%'],
  [/pasta|rijst|rice|reis|arroz|riz/, '100%']
];
function fcYieldHint(name) {
  const k = String(name || '').toLocaleLowerCase('nl-NL');
  return FC_YIELD_HINTS.find(([re]) => re.test(k))?.[1] || '';
}
