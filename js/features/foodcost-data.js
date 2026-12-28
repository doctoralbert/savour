// Foodcost: laden, opslaan en de demo (2026-11-24). Rekenen: foodcost.js; schermen: foodcost-screens.js.
//
// Alles is van jezelf (besluit eigenaar 24-11-2026): alleen jij ziet je prijzen, ook in een keukenteam. Toevoegen en
// wijzigen met Pro; wie stopt houdt alles (supabase/2026-11-24-foodcost.sql). Zolang die SQL nog niet is
// uitgevoerd, laadt Savour niets en toont het de calculator alleen in de demo.
//
// Een kostproduct (wat je inkoopt) heeft een naam en schrijfwijzen; Savour koppelt receptregels op dezelfde sleutel
// als de allergenen (ingredientKey). Een prijs wordt nooit overschreven: een nieuwe prijs is een nieuwe regel.

let costData = emptyCostData();
let costLoading = null;

function emptyCostData() {
  return {
    user: null, // voor wie geladen
    ready: false, // geladen (of demo)
    missing: false, // tabellen bestaan nog niet (SQL nog niet uitgevoerd)
    products: [],
    prices: [],
    suppliers: [],
    recipes: new Map(), // recipe_id → instellingen
    dishes: [], // gerechten: een bord uit recepten en ingrediënten (cost_dishes)
    dishesMissing: false, // tabel cost_dishes bestaat nog niet (herstel-SQL nog niet uitgevoerd)
    indications: new Map(), // Savour-indicatie: sleutel → [{ unit, per_unit, kitchens, newest }]
    indicationsReady: false, // supabase/2026-11-24-foodcost-indicatie.sql is uitgevoerd
    menus: [],
    menuItems: [],
    imports: [],
    settings: { target_pct: 30, vat_pct: 9 }
  };
}

// ---- Schakelaar volledige foodcost en Menu's ----
// Sinds 21 december 2026 voor iedereen aan (ook op savour.page): prijslijsten, koppelen, gerechten, menu's, de
// kostprijs in het recept en bij mep-lijsten. Dit is de enige plek die dat bepaalt. De beheerder kan met
// "Bekijk zoals op savour.page" (localStorage savour_foodcost_live) nog de oude, eenvoudige weergave zien.
const FOODCOST_LIVE_VIEW_KEY = 'savour_foodcost_live';
function foodcostTestOn() {
  try {
    if (localStorage.getItem(FOODCOST_LIVE_VIEW_KEY) === '1') return false;
  } catch {}
  return true;
}

// Mag deze gebruiker de calculator gebruiken (prijzen invullen)? Alles is Pro.
function costCanEdit() {
  return demoMode || isPro();
}
// Ziet de gebruiker de calculator? Met Pro, of als er al prijzen zijn (wie stopt met Pro houdt alles).
function costVisible() {
  return demoMode || isPro() || (costData.ready && costData.products.length > 0);
}

function ensureFoodcost() {
  const uid = currentUser?.id || null;
  // In de demo hangen de schrijfwijzen af van de taal van de demorecepten: na een taalwissel opnieuw vullen.
  if (costData.user !== uid || (demoMode && costData.lang !== currentLanguage)) {
    costData = emptyCostData();
    costLoading = null;
  }
  if (costData.ready || !uid) return Promise.resolve(costData);
  if (!costLoading)
    costLoading = loadFoodcost(uid).then(() => {
      costLoading = null;
      return costData;
    });
  return costLoading;
}

// Supabase geeft per verzoek hoogstens 1000 regels. Een prijslijst van een groothandel heeft er zo meer:
// haal alles in delen op, anders verdwijnen producten en prijzen stil uit de berekening.
async function costSelectAll(build) {
  const size = 1000;
  const data = [];
  for (let from = 0; ; from += size) {
    const res = await build().range(from, from + size - 1);
    if (res.error) return res;
    data.push(...(res.data || []));
    if ((res.data || []).length < size) return { data, error: null };
  }
}

async function loadFoodcost(uid) {
  const next = emptyCostData();
  next.user = uid;
  if (demoMode) {
    next.lang = currentLanguage;
    fillDemoFoodcost(next);
    await demoIndications(next);
    costData = next;
    return;
  }
  const q = t => supabaseClient.from(t).select('*');
  const [products, prices, suppliers, recipesRes, menus, items, settings, imports, dishes, indications] =
    await Promise.all([
      costSelectAll(() => q('cost_products').order('name').order('id')),
      costSelectAll(() =>
        q('cost_prices').order('valid_from', { ascending: false }).order('created_at', { ascending: false }).order('id')
      ),
      q('cost_suppliers').order('name'),
      costSelectAll(() => q('cost_recipes').order('recipe_id')),
      q('cost_menus').order('created_at'),
      costSelectAll(() => q('cost_menu_items').order('position').order('id')),
      q('cost_settings').maybeSingle(),
      supabaseClient
        .from('cost_imports')
        .select('id,supplier_id,file_name,approved,created_at')
        .order('created_at', { ascending: false })
        .limit(20),
      costSelectAll(() => q('cost_dishes').order('name').order('id')),
      costSelectAll(() => supabaseClient.rpc('savour_cost_indications').order('key').order('unit'))
    ]);
  if (products.error) {
    // Tabel bestaat nog niet: de SQL is nog niet uitgevoerd. Niets tonen dat niet kan werken.
    next.missing = /cost_products|does not exist|schema cache/i.test(products.error.message || '');
    next.ready = !next.missing;
    costData = next;
    return;
  }
  next.products = (products.data || []).map(costProductFromRow);
  next.prices = prices.data || [];
  next.suppliers = suppliers.data || [];
  (recipesRes.data || []).forEach(r => next.recipes.set(String(r.recipe_id), r));
  next.menus = menus.data || [];
  next.menuItems = items.data || [];
  next.imports = imports.data || [];
  next.dishes = (dishes.data || []).map(costDishFromRow);
  next.dishesMissing = !!dishes.error;
  next.indicationsReady = !indications.error;
  costSetIndications(next, indications.data || []);
  if (settings.data) next.settings = settings.data;
  next.ready = true;
  costData = next;
}

function costProductFromRow(row) {
  return {
    ...row,
    id: String(row.id),
    aliases: Array.isArray(row.aliases) ? row.aliases : [],
    units: row.units && typeof row.units === 'object' ? row.units : {}
  };
}

// Rijen uit savour_cost_indications() (of de demo) per sleutel. kitchens 0: een richtprijs van Savour
// (tools/richtprijzen.mjs), anders de mediaan van zoveel keukens.
function costSetIndications(d, rows) {
  d.indications = new Map();
  rows.forEach(row => {
    const k = String(row.key || '').trim();
    if (!k || !(Number(row.per_unit) > 0)) return;
    if (!d.indications.has(k)) d.indications.set(k, []);
    d.indications.get(k).push({ ...row, per_unit: Number(row.per_unit) });
  });
}

// Indicaties bij een ingrediënt: op de sleutel uit het recept, op de namen van het eigen product (zonder prijs) en
// op het product voor de allergenen ("koude roomboter" → roomboter). Alleen als de kok indicaties gebruikt.
function costIndicationsFor(key, cp, scope) {
  if (costData.settings.use_indications === false || !costData.indications.size) return [];
  const keys = [key];
  if (cp) keys.push(...[cp.name, ...cp.aliases].map(n => productKey(n)));
  const allergen = costAllergenProduct(key, scope);
  if (allergen) keys.push(...[allergen.name, ...allergen.aliases].map(n => productKey(n)));
  for (const k of keys) if (costData.indications.has(k)) return costData.indications.get(k);
  // Laatste kans: zonder een woord over rijpheid of snit ervoor of erachter ("rijpe trostomaten" → trostomaten,
  // "zalmfilet met vel" → zalmfilet). Dat verandert niet welk product het is, alleen hoe het erbij ligt.
  const bare = fcLooseIndicationKey(key);
  if (bare && bare !== key && costData.indications.has(bare)) return costData.indications.get(bare);
  // Een samenstelling los geschreven: "pistache pasta" → pistachepasta, "rode wijn azijn" → rode wijnazijn.
  const words = bare.split(' ');
  for (let i = 0; i < words.length - 1 && words.length <= 4; i++) {
    const joined = [...words.slice(0, i), words[i] + words[i + 1], ...words.slice(i + 2)].join(' ');
    if (costData.indications.has(joined)) return costData.indications.get(joined);
  }
  return [];
}
function fcLooseIndicationKey(key) {
  return String(key || '')
    .replace(FC_INDICATION_LOOSE_START, '')
    .replace(FC_INDICATION_LOOSE_END, '')
    .trim();
}
const FC_INDICATION_LOOSE_START =
  /^(?:(?:rijpe?|oude?|grove?|grof|verse?|koude?|zachte?|harde?|hele?|kleine?|grote?)\s+)+/;
const FC_INDICATION_LOOSE_END = /\s+(?:(?:met|zonder) (?:vel|huid|graat|graten|bot)|verse?|gekoeld)$/;

// ---- Opzoeken ----

// ---- Snelheid ----
// Met duizenden recepten en producten is het duur om voor elk recept opnieuw alle titels, producten en prijzen op
// te zoeken. Die zoeklijsten en de uitkomst per recept worden één keer opgebouwd en hergebruikt, tot er iets
// verandert: elke opslag of verwijdering (costBump) of na een paar seconden (recepten kunnen buiten de calculator
// veranderen). De uitkomst blijft precies gelijk; alleen het rekenwerk wordt niet herhaald.
let costCacheVersion = 0;
let costCacheData = null;
function costBump() {
  costCacheVersion++;
  costCacheData = null;
}
function costCache() {
  const c = costCacheData;
  if (
    c &&
    c.version === costCacheVersion &&
    c.data === costData &&
    c.recipes === recipes &&
    c.products === products &&
    Date.now() - c.at < 3000
  )
    return c;
  const prices = new Map();
  costData.prices.forEach(pr => {
    const k = String(pr.product_id);
    if (!prices.has(k)) prices.set(k, []);
    prices.get(k).push(pr);
  });
  prices.forEach(list =>
    list.sort(
      (a, b) =>
        String(b.valid_from).localeCompare(String(a.valid_from)) ||
        String(b.created_at).localeCompare(String(a.created_at))
    )
  );
  costCacheData = {
    version: costCacheVersion,
    data: costData,
    recipes,
    products,
    at: Date.now(),
    byTitle: recipesByTitle({ id: '' }),
    costIndex: costProductIndexBuild(),
    allergen: new Map(),
    prices,
    costs: new Map()
  };
  return costCacheData;
}

// Sleutel → kostproduct, op naam en schrijfwijzen.
function costProductIndex() {
  return costCache().costIndex;
}
function costProductIndexBuild() {
  const map = new Map();
  // Producten uit een ingeladen prijslijst ("Sjalotten blokjes 5mm") koppelen niet vanzelf op hun naam: het
  // opzoeken haalt "blokjes" weg en dan zou het stil aan "sjalotten" in een recept vastzitten. Alleen een naam die
  // al precies een ingrediënt is ("Basilicum", "Prei") telt; de rest koppelt de kok zelf (voorstellen, één klik).
  const fromList = new Set(costData.prices.filter(pr => pr.source === 'lijst').map(pr => String(pr.product_id)));
  costData.products.forEach(cp => {
    const own = productKey(cp.name);
    const clean = own === String(cp.name).toLocaleLowerCase('nl-NL').trim();
    const names =
      fromList.has(cp.id) && !clean ? cp.aliases.filter(a => productKey(a) !== own) : [cp.name, ...cp.aliases];
    names.forEach(n => {
      const k = productKey(n);
      if (k && !map.has(k)) map.set(k, cp);
    });
  });
  return map;
}

// De prijs die telt: de nieuwste van de vaste leverancier, anders de nieuwste. { price, supplier } of null.
function costCurrentPrice(cp) {
  const all = costPricesOf(cp);
  if (!all.length) return null;
  const pick = (cp.preferred_supplier_id && all.find(p => p.supplier_id === cp.preferred_supplier_id)) || all[0];
  return { price: pick, supplier: costSupplier(pick.supplier_id) };
}

function costPricesOf(cp) {
  return costCache().prices.get(String(cp.id)) || [];
}

function costSupplier(id) {
  return id ? costData.suppliers.find(s => String(s.id) === String(id)) || null : null;
}

// Instellingen bij een recept, of bij een gerecht: een gerecht is altijd 1 bord, met zijn eigen keuzes per onderdeel.
function costRecipeSettings(id) {
  const dish = costDish(id);
  if (dish)
    return { portions: 1, choices: dish.choices || {}, sell_price: dish.sell_price, target_pct: dish.target_pct };
  return costData.recipes.get(String(id)) || null;
}

// ---- Gerechten ----
// Een gerecht op de kaart is een bord uit onderdelen: "1 portie Beurre blanc" (een recept) of "160 g kabeljauwfilet"
// (een ingrediënt). Savour rekent het uit als een recept van 1 portie met die regels; een onderdeel met een recept
// wijst daar via links naar, net als een basisrecept in een recept.
function costDishFromRow(row) {
  return {
    ...row,
    id: String(row.id),
    components: Array.isArray(row.components) ? row.components : [],
    choices: row.choices && typeof row.choices === 'object' ? row.choices : {}
  };
}
function costDish(id) {
  return costData.dishes.find(d => d.id === String(id)) || null;
}
function costDishAsRecipe(d) {
  const links = {};
  d.components.forEach(x => {
    // Een ingrediënt hoort nooit vanzelf bij een recept met dezelfde naam: '' is "bewust geen recept".
    links[ingredientNameOf(x.line).toLowerCase()] = x.recipe_id ? String(x.recipe_id) : '';
  });
  return { id: d.id, title: d.name, yield: '1 portie', ingredients: d.components.map(x => x.line), links, dish: true };
}
// Recept of gerecht met dit id, zoals de rekenkern het nodig heeft.
function costFindRecipe(id) {
  const d = costDish(id);
  return d ? costDishAsRecipe(d) : findRecipe(id);
}
function costOfDish(d) {
  const r = costDishAsRecipe(d);
  const c = fcRecipeCost(r, costWorld(r));
  const sell = Number(d.sell_price) > 0 ? Number(d.sell_price) : null;
  const target = Number(d.target_pct) || Number(costData.settings.target_pct) || 30;
  const pct = sell ? fcFoodcostPct(c.total, sell) : null;
  return {
    r,
    c,
    sell,
    target,
    pct,
    over: pct != null && pct > target,
    margin: sell != null && c.complete ? sell - c.total : null
  };
}

async function saveCostDish(d, changes) {
  const row = { ...changes };
  if (!d.id) {
    row.name = row.name || d.name;
    if (!demoMode) row.user_id = currentUser.id;
  }
  const saved = await costWrite('cost_dishes', row, { id: d.id && !demoMode ? d.id : null });
  if (!saved) return null;
  const next = costDishFromRow({ ...d, ...changes, ...(d.id ? {} : saved), id: d.id || saved.id });
  costData.dishes = [...costData.dishes.filter(x => x.id !== next.id), next].sort((a, b) =>
    a.name.localeCompare(b.name, 'nl')
  );
  return next;
}

// De wereld voor de rekenkern (fcRecipeCost) bij dit recept: dezelfde koppelingen als de allergenen.
function costWorld(r) {
  const cache = costCache();
  // Een voorbeeldrecept mag ook naar andere voorbeelden wijzen; dan de gewone (tragere) opzoeklijst.
  const byTitle = r.example ? recipesByTitle(r) : cache.byTitle;
  const index = cache.costIndex;
  const scope = productScopeOf(r);
  if (!cache.allergen.has(scope)) cache.allergen.set(scope, productsReady ? productIndex(scope) : new Map());
  const allergenIndex = cache.allergen.get(scope);
  const world = {
    keyOf: ingredientKey,
    recipeFor: (rr, line) => ingredientLinkTarget(rr, line, byTitle),
    costProductFor: key => {
      const direct = index.get(key);
      if (direct) return direct;
      // Via het product voor de allergenen: "koude roomboter" is daar al gekoppeld aan Roomboter.
      const p = allergenIndex.get(key);
      if (p) for (const n of [p.name, ...p.aliases]) if (index.get(productKey(n))) return index.get(productKey(n));
      return null;
    },
    priceFor: costCurrentPrice,
    indicationsFor: (key, cp) => costIndicationsFor(key, cp, scope),
    settingsFor: rr => costRecipeSettings(rr.id),
    seasoning: costData.settings.seasoning_cost ?? null,
    // Een basisrecept dat in veel recepten zit, wordt één keer uitgerekend.
    subCost: (target, seen) => costMemo(target, () => fcRecipeCost(target, world, new Set(seen)))
  };
  return world;
}

function costMemo(r, compute) {
  if (r.example || r.dish) return compute();
  const costs = costCache().costs;
  const k = String(r.id);
  if (!costs.has(k)) costs.set(k, compute());
  return costs.get(k);
}

function costOfRecipe(r) {
  return costMemo(r, () => fcRecipeCost(r, costWorld(r)));
}

// ---- Opslaan ----
// Elke schrijfactie geeft true/false en meldt een fout zelf. In de demo blijft alles in deze browser.

function costRowId() {
  return 'demo-' + Math.random().toString(36).slice(2, 10);
}

async function costWrite(table, row, { id = null, key = null } = {}) {
  if (demoMode) costBump();
  if (demoMode) return { ...row, id: id || row.id || costRowId(), created_at: new Date().toISOString() };
  let res;
  if (id) res = await supabaseClient.from(table).update(row).eq('id', id).select().single();
  else if (key) res = await supabaseClient.from(table).upsert(row, { onConflict: key }).select().single();
  else res = await supabaseClient.from(table).insert(row).select().single();
  if (res.error) {
    console.warn(table, res.error);
    toast(
      /row-level security|permission/i.test(res.error.message || '')
        ? t('Opslaan lukt alleen met Savour Pro.')
        : t('Opslaan lukte niet. Probeer het opnieuw.')
    );
    return null;
  }
  costBump();
  return res.data;
}

async function costDelete(table, id) {
  costBump();
  if (demoMode) return true;
  const { error } = await supabaseClient.from(table).delete().eq('id', id);
  if (error) {
    toast(t('Verwijderen lukte niet. Probeer het opnieuw.'));
    return false;
  }
  return true;
}

async function saveCostProduct(cp) {
  const row = {
    name: cp.name.trim(),
    aliases: [...new Set(cp.aliases.map(a => String(a).trim()).filter(Boolean))].slice(0, 80),
    yield_pct: cp.yield_pct || null,
    density: cp.density || null,
    units: cp.units || {},
    preferred_supplier_id: cp.preferred_supplier_id || null,
    note: cp.note || ''
  };
  if (!demoMode) row.user_id = currentUser.id;
  const saved = await costWrite('cost_products', row, { id: cp.id && !String(cp.id).startsWith('new') ? cp.id : null });
  if (!saved) return null;
  const next = costProductFromRow({ ...cp, ...saved });
  costData.products = [...costData.products.filter(x => x.id !== next.id), next].sort((a, b) =>
    a.name.localeCompare(b.name, 'nl')
  );
  return next;
}

// Een prijs die al precies zo bestaat (zelfde product, leverancier, verpakking, bedrag en datum), wordt niet nog een
// keer opgeslagen: twee keer op Opslaan drukken of dezelfde lijst opnieuw inladen geeft geen dubbele prijzen.
function costSamePrice(price) {
  const day = price.valid_from || new Date().toISOString().slice(0, 10);
  return (
    costData.prices.find(
      p =>
        String(p.product_id) === String(price.product_id) &&
        String(p.supplier_id || '') === String(price.supplier_id || '') &&
        Number(p.pack_qty) === Number(price.pack_qty) &&
        p.pack_unit === price.pack_unit &&
        Math.abs(Number(p.price) - Number(price.price)) < 0.00005 &&
        String(p.valid_from).slice(0, 10) === day
    ) || null
  );
}

async function addCostPrice(price) {
  const same = costSamePrice(price);
  if (same) return same;
  const row = {
    product_id: price.product_id,
    supplier_id: price.supplier_id || null,
    pack_text: price.pack_text || '',
    pack_qty: price.pack_qty,
    pack_unit: price.pack_unit,
    price: price.price,
    valid_from: price.valid_from || new Date().toISOString().slice(0, 10),
    source: price.source || 'hand',
    import_id: price.import_id || null,
    code: price.code || ''
  };
  if (!demoMode) row.user_id = currentUser.id;
  const saved = await costWrite('cost_prices', row);
  if (!saved) return null;
  costData.prices = [saved, ...costData.prices];
  return saved;
}

// Product bij een artikelnummer van deze leverancier (uit een eerder ingeladen lijst). Zo herkent Savour een product
// bij een volgende lijst, ook als de leverancier de naam iets anders schrijft.
function costCodeIndex(supplierId) {
  const map = new Map();
  costData.prices.forEach(p => {
    if (!p.code || String(p.supplier_id || '') !== String(supplierId || '')) return;
    const cp = costData.products.find(x => x.id === String(p.product_id));
    if (cp && !map.has(String(p.code))) map.set(String(p.code), cp);
  });
  return map;
}

// Een ingeladen prijslijst ongedaan maken: de prijzen uit die lijst weg, en de producten die alleen door die lijst
// bestaan (geen andere prijs, geen eigen schrijfwijzen). Alleen als de kok daarom vraagt.
function costImportFootprint(importId) {
  const prices = costData.prices.filter(p => String(p.import_id) === String(importId));
  const ids = new Set(prices.map(p => String(p.product_id)));
  const products = costData.products.filter(cp => {
    if (!ids.has(cp.id)) return false;
    const others = costData.prices.some(
      p => String(p.product_id) === cp.id && String(p.import_id) !== String(importId)
    );
    const ownNames = cp.aliases.some(a => productKey(a) !== productKey(cp.name));
    return !others && !ownNames;
  });
  return { prices, products, kept: ids.size - products.length };
}

async function undoCostImport(importId) {
  const { prices, products } = costImportFootprint(importId);
  if (!demoMode) {
    const del = await supabaseClient.from('cost_prices').delete().eq('import_id', importId);
    if (del.error) {
      toast(t('Verwijderen lukte niet. Probeer het opnieuw.'));
      return false;
    }
    for (let i = 0; i < products.length; i += 200) {
      const chunk = products.slice(i, i + 200).map(cp => cp.id);
      const res = await supabaseClient.from('cost_products').delete().in('id', chunk);
      if (res.error) {
        toast(t('Verwijderen lukte niet. Probeer het opnieuw.'));
        return false;
      }
    }
    const imp = await supabaseClient.from('cost_imports').delete().eq('id', importId);
    if (imp.error) console.warn(imp.error);
  }
  const gone = new Set(products.map(cp => cp.id));
  const goneP = new Set(prices.map(p => String(p.id)));
  costData.prices = costData.prices.filter(p => !goneP.has(String(p.id)));
  costData.products = costData.products.filter(cp => !gone.has(cp.id));
  costData.imports = costData.imports.filter(i => String(i.id) !== String(importId));
  costBump();
  return true;
}

// Voorstellen uit je prijslijst bij een ingrediënt uit een recept: "suiker" → Automatensuiker, Suiker - Wikkel;
// "bloem" → Patisseriebloem; "sherry" → Osborne Sherry Manzanilla. Op hele woorden, of een samengesteld woord dat op
// het ingrediënt eindigt. Alleen een voorstel: de kok kiest, Savour koppelt nooit vanzelf.
function costSuggestions(key, max = 4) {
  return costSuggestionsScored(key, max).map(x => x.cp);
}

// Zelfde voorstellen met een score en "zeker": het eerste woord van het product is precies het ingrediënt (of het
// meervoud), zoals "Suiker - Wikkel" bij suiker. Alleen producten met een prijs.
function costSuggestionsScored(key, max = 4) {
  const words = productKey(key)
    .split(' ')
    .filter(w => w.length >= 3);
  if (!words.length) return [];
  // Een woord na "zonder", "met" enz. beschrijft het product, het ís het niet ("slagroom zonder suiker").
  const LINK = new Set([
    'zonder',
    'met',
    'm',
    'in',
    'op',
    'en',
    'van',
    'of',
    'with',
    'without',
    'and',
    'mit',
    'ohne',
    'con',
    'sin',
    'avec',
    'sans'
  ]);
  const scored = [];
  costData.products.forEach(cp => {
    if (!costPricesOf(cp).length) return;
    let sure = false;
    const name = productKey(cp.name);
    const nameWords = name.split(/[\s-]+/).filter(Boolean);
    let score = 0;
    for (const w of words) {
      let best = 0;
      nameWords.forEach((n, i) => {
        if (i > 0 && LINK.has(nameWords[i - 1])) return;
        const front = i === 0 ? 8 : 0; // vooraan staat meestal wat het product is: "Suiker - Wikkel", "Zeezout fijn"
        if (n === w) {
          best = Math.max(best, 10 + front);
          if (i === 0 && w === words[0]) sure = true;
        }
        // Enkelvoud en meervoud (citroen/citroenen, sjalot/sjalotten), niet citroen/citroensap.
        else if (
          [w + 's', w + 'en', w + 'n', w + "'s", w + w.slice(-1) + 'en'].includes(n) ||
          [n + 's', n + 'en', n + 'n', n + n.slice(-1) + 'en'].includes(w)
        ) {
          best = Math.max(best, 8 + front);
          if (i === 0 && w === words[0]) sure = true;
        }
        // Samengesteld woord dat op het ingrediënt eindigt: Automatensuiker, Patisseriebloem, Zeezout.
        else if (w.length >= 4 && n.length > w.length && n.endsWith(w)) best = Math.max(best, 7 + front);
      });
      if (!best) return; // elk woord van het ingrediënt moet terugkomen
      score += best;
    }
    if (name === productKey(key)) score += 20;
    // Korter is waarschijnlijker het basisproduct; tel de echte naam, dus ook "blokjes" en "5mm".
    score -= String(cp.name).trim().split(/\s+/).length * 0.5;
    scored.push({ cp, score, sure });
  });
  return scored.sort((a, b) => b.score - a.score || a.cp.name.localeCompare(b.cp.name, 'nl')).slice(0, max);
}

// Product voor de allergenen bij een ingrediënt: daarmee horen "koude roomboter", "boter, zacht" en "roomboter"
// bij elkaar. Eén koppeling op die naam geldt dan voor alle schrijfwijzen (costWorld zoekt via dit product).
function costAllergenProduct(key, scope) {
  const cache = costCache();
  if (!cache.allergen.has(scope)) cache.allergen.set(scope, productsReady ? productIndex(scope) : new Map());
  return cache.allergen.get(scope).get(key) || null;
}

// Producten zonder prijs met dezelfde naam als een product mét prijs (bijv. na het ongedaan maken van een dubbele
// lijst, terwijl je er al iets aan had gekoppeld). Samenvoegen: de schrijfwijzen gaan naar het product met prijs.
function costMergeCandidates() {
  const priced = new Map();
  costData.products.forEach(cp => {
    if (costPricesOf(cp).length && !priced.has(productKey(cp.name))) priced.set(productKey(cp.name), cp);
  });
  return costData.products
    .filter(cp => !costPricesOf(cp).length && priced.has(productKey(cp.name)))
    .map(cp => ({ from: cp, to: priced.get(productKey(cp.name)) }));
}

async function mergeCostProducts(pairs) {
  let done = 0;
  for (const { from, to } of pairs) {
    const current = costData.products.find(cp => cp.id === to.id) || to;
    const aliases = [
      ...new Set([...current.aliases, ...from.aliases].map(a => String(a).trim()).filter(Boolean))
    ].slice(0, 80);
    const saved = await saveCostProduct({
      ...current,
      aliases,
      units: { ...(from.units || {}), ...(current.units || {}) },
      yield_pct: current.yield_pct ?? from.yield_pct ?? null,
      density: current.density ?? from.density ?? null
    });
    if (!saved) break;
    if (!(await costDelete('cost_products', from.id))) break;
    costData.products = costData.products.filter(cp => cp.id !== from.id);
    done++;
  }
  costBump();
  return done;
}

async function removeCostPrice(id) {
  if (!(await costDelete('cost_prices', id))) return false;
  costData.prices = costData.prices.filter(p => String(p.id) !== String(id));
  return true;
}

async function saveCostSupplier(s) {
  const row = { name: s.name.trim(), discount_pct: Number(s.discount_pct) || 0, note: s.note || '' };
  if (!demoMode) row.user_id = currentUser.id;
  const saved = await costWrite('cost_suppliers', row, { id: s.id || null });
  if (!saved) return null;
  costData.suppliers = [...costData.suppliers.filter(x => String(x.id) !== String(saved.id)), saved].sort((a, b) =>
    a.name.localeCompare(b.name, 'nl')
  );
  return saved;
}

async function saveCostRecipe(recipeId, changes) {
  const dish = costDish(recipeId);
  if (dish) return saveCostDish(dish, 'choices' in changes ? { choices: changes.choices } : {});
  const now = costRecipeSettings(recipeId) || {};
  const row = {
    recipe_id: recipeId,
    portions: now.portions ?? null,
    density: now.density ?? null,
    choices: now.choices || {},
    sell_price: now.sell_price ?? null,
    vat_pct: now.vat_pct ?? null,
    target_pct: now.target_pct ?? null,
    ...changes
  };
  if (!demoMode) row.user_id = currentUser.id;
  // Voorbeeldrecepten en recepten uit de demo staan niet in de database.
  const saved =
    demoMode || !isUuid(String(recipeId))
      ? { ...row }
      : await costWrite('cost_recipes', row, { key: 'user_id,recipe_id' });
  if (!saved) return null;
  costData.recipes.set(String(recipeId), saved);
  costBump();
  return saved;
}

async function saveCostSettings(changes) {
  const row = { ...costData.settings, ...changes };
  delete row.updated_at;
  if (!demoMode) row.user_id = currentUser.id;
  const saved = demoMode ? row : await costWrite('cost_settings', row, { key: 'user_id' });
  if (!saved) return null;
  costData.settings = saved;
  costBump(); // indicaties aan/uit verandert de uitkomst
  return saved;
}

// ---- Demo ----
// Prijzen voor een paar demorecepten, zodat je ziet hoe het werkt. Zelfbedachte prijzen, alleen voor de demo, en zo
// gekozen dat ze in de buurt liggen van een groothandel. Elk product hoort bij regels van demorecepten
// ([recept, regelnummer]); de schrijfwijzen komen uit die regels, zodat het in elke taal werkt.
// De beurre blanc is compleet (zout en peper tellen bewust niet mee); de eendenjus niet (knoflook: gewicht per teen
// ontbreekt), zodat je ziet wat "nog niet compleet" doet.
const DEMO_COST_PRODUCTS = [
  {
    lines: [
      ['beurre', 0],
      ['eendenjus', 1]
    ],
    pack: [1000, 'g'],
    price: 2.4,
    yield_pct: 90,
    units: { stuk: 30 }
  },
  { lines: [['beurre', 1]], pack: [750, 'ml'], price: 6.4, packText: 'fles 0,75 l' },
  {
    lines: [
      ['beurre', 2],
      ['rodeui', 1],
      ['mayonaise', 2]
    ],
    pack: [1000, 'ml'],
    price: 2.1,
    packText: 'fles 1 l'
  },
  {
    lines: [
      ['beurre', 3],
      ['eendenjus', 6],
      ['noisette', 0],
      ['mousse', 1]
    ],
    pack: [2500, 'g'],
    price: 18.9,
    packText: 'doos 10 × 250 g',
    supplier: 0
  },
  { lines: [['kalfsfond', 0]], pack: [10000, 'g'], price: 32, packText: 'doos 10 kg', supplier: 0 },
  { lines: [['kalfsfond', 1]], pack: [1000, 'g'], price: 1.1, yield_pct: 90, units: { stuk: 150 } },
  { lines: [['kalfsfond', 2]], pack: [1000, 'g'], price: 0.95, yield_pct: 85, units: { stuk: 100 } },
  { lines: [['kalfsfond', 3]], pack: [1000, 'g'], price: 2.2, wordOf: 3, wordGrams: 40 },
  { lines: [['kalfsfond', 4]], pack: [800, 'g'], price: 3.4, packText: 'blik 800 g', density: 1.1 },
  { lines: [['eendenjus', 0]], pack: [1000, 'g'], price: 2.5 },
  { lines: [['eendenjus', 2]], pack: [1000, 'g'], price: 6 },
  { lines: [['eendenjus', 3]], pack: [750, 'ml'], price: 9.95, packText: 'fles 0,75 l' },
  { lines: [['eendenjus', 5]], pack: [20, 'g'], price: 0.95, packText: 'bosje 20 g', wordOf: 5, wordGrams: 1 },
  { lines: [['mousse', 0]], pack: [2500, 'g'], price: 31.5, packText: 'zak 2,5 kg', supplier: 0 },
  { lines: [['mousse', 2]], pack: [30, 'stuk'], price: 7.2, packText: 'tray 30 stuks' },
  {
    lines: [
      ['mousse', 3],
      ['rodeui', 3]
    ],
    pack: [1000, 'g'],
    price: 1.5
  },
  { lines: [['mousse', 4]], pack: [1000, 'ml'], price: 4.2, packText: 'pak 1 l', density: 1 },
  // Kruidenolie en mayonaise staan op de demo-mep-lijst: zo zie je de grondstoffen van een service.
  { lines: [['kruidenolie', 0]], pack: [1000, 'g'], price: 9 },
  { lines: [['kruidenolie', 1]], pack: [1000, 'g'], price: 18 },
  {
    lines: [
      ['kruidenolie', 2],
      ['mayonaise', 3]
    ],
    pack: [10000, 'ml'],
    price: 21.5,
    packText: 'can 10 l',
    supplier: 0
  },
  { lines: [['mayonaise', 0]], pack: [1, 'stuk'], price: 0.24, packText: 'per stuk' },
  { lines: [['mayonaise', 1]], pack: [1000, 'g'], price: 6.8, packText: 'pot 1 kg', density: 1.1 }
];
// Keuzes per recept: [recept, regelnummer, keuze].
const DEMO_COST_CHOICES = [
  ['beurre', 4, { skip: true }],
  ['beurre', 5, { skip: true }],
  ['kalfsfond', 5, { skip: true }],
  ['kalfsfond', 6, { fixed: 0.3 }],
  ['kruidenolie', 3, { skip: true }],
  ['mayonaise', 4, { skip: true }],
  ['mayonaise', 5, { skip: true }]
];
const DEMO_COST_RECIPES = {
  beurre: { target_pct: 30, sell_price: 4.5 },
  mousse: { sell_price: 9.5 },
  bloemkool: { sell_price: 6.5 },
  mayonaise: { density: 0.92 }, // 1 liter mayonaise weegt 0,92 kg: de mep-lijst rekent in gram
  kruidenolie: {},
  eendenjus: {}
};
// Een voorbeeldkaart met verkoopcijfers, zodat je de menu engineering ziet. De bloemkoolcrème is nog niet compleet
// en telt daarom (zichtbaar) niet mee.
// Gerechten in de demo: een bord uit recepten (een portie) en losse ingrediënten. Namen in de taal van de demo.
// De eend is bewust niet compleet (de eendenjus mist het gewicht per teen knoflook).
const DEMO_DISH_WORDS = {
  nl: {
    menus: ['Kaart (voorbeeld)', 'Menu (voorbeeld)'],
    sections: ['Hoofdgerechten', 'Nagerechten'],
    portion: 'portie',
    piece: 'stuk',
    cod: 'kabeljauwfilet',
    duck: 'eendenborst',
    names: ['Kabeljauw, beurre blanc, kruidenolie', 'Chocolademousse met slagroom', 'Eendenborst met jus']
  },
  en: {
    menus: ['Menu (example)', 'Set menu (example)'],
    sections: ['Main courses', 'Desserts'],
    portion: 'portion',
    piece: 'piece',
    cod: 'cod fillet',
    duck: 'duck breast',
    names: ['Cod, beurre blanc, herb oil', 'Chocolate mousse with cream', 'Duck breast with jus']
  },
  de: {
    menus: ['Karte (Beispiel)', 'Menü (Beispiel)'],
    sections: ['Hauptgerichte', 'Desserts'],
    portion: 'Portion',
    piece: 'Stück',
    cod: 'Kabeljaufilet',
    duck: 'Entenbrust',
    names: ['Kabeljau, Beurre blanc, Kräuteröl', 'Schokoladenmousse mit Sahne', 'Entenbrust mit Jus']
  },
  es: {
    menus: ['Carta (ejemplo)', 'Menú (ejemplo)'],
    sections: ['Platos principales', 'Postres'],
    portion: 'ración',
    piece: 'unidad',
    cod: 'lomo de bacalao',
    duck: 'magret de pato',
    names: ['Bacalao, beurre blanc, aceite de hierbas', 'Mousse de chocolate con nata', 'Magret de pato con jugo']
  },
  fr: {
    menus: ['Carte (exemple)', 'Menu (exemple)'],
    sections: ['Plats', 'Desserts'],
    portion: 'portion',
    piece: 'pièce',
    cod: 'filet de cabillaud',
    duck: 'magret de canard',
    names: ['Cabillaud, beurre blanc, huile d’herbes', 'Mousse au chocolat et crème', 'Magret de canard, jus']
  }
};
// [naam, onderdelen, verkoopprijs, verkocht]. Een onderdeel is [recept, 'portion' of hoeveelheid], [ingrediënt, gram]
// of ['regel', recept, regelnummer, hoeveelheid]: een ingrediënt met de naam zoals in dat demorecept (elke taal).
// Kabeljauw en mousse zijn compleet (zo zie je de menu engineering); de eend niet.
const DEMO_DISHES = [
  [
    0,
    [
      ['cod', 160],
      ['beurre', 'portion'],
      ['kruidenolie', '10 ml']
    ],
    26.5, // verkoopprijs met btw
    120
  ],
  [
    1,
    [
      ['mousse', 'portion'],
      ['regel', 'mousse', 4, '30 ml']
    ],
    9.5,
    60
  ],
  [
    2,
    [
      ['duck', 180],
      ['eendenjus', '50 ml']
    ],
    29.5,
    25
  ]
];
// Prijzen voor de losse ingrediënten van de demogerechten (per kg, opbrengst na schoonmaken).
const DEMO_DISH_PRODUCTS = { cod: [22, 95], duck: [19, 100] };

// Savour-indicaties in de demo: de hele lijst met richtprijzen (js/data/richtprijzen.json, uit tools/richtprijzen.mjs),
// net als bij een echt account. De lijst heeft Nederlandse namen; in een andere taal krijgt elke regel van een
// demorecept de prijzen van dezelfde regel in het Nederlands.
async function demoIndications(d) {
  const list = await fetch('/js/data/richtprijzen.json')
    .then(r => (r.ok ? r.json() : []))
    .catch(() => []);
  const newest = new Date().toISOString().slice(0, 10);
  const rows = list.map(([key, unit, per_unit]) => ({ key, unit, per_unit, kitchens: 0, newest }));
  if (currentLanguage !== 'nl' && typeof DEMO_RECIPES !== 'undefined') {
    const byKey = new Map();
    for (const r of rows) byKey.set(r.key, [...(byKey.get(r.key) || []), r]);
    for (const x of DEMO_RECIPES) {
      const own = x[currentLanguage]?.ingredients || [];
      (x.nl?.ingredients || []).forEach((nl, i) => {
        const k = own[i] && ingredientKey(own[i]);
        const nk = ingredientKey(nl);
        const found = byKey.get(nk) || byKey.get(fcLooseIndicationKey(nk));
        if (k && found) rows.push(...found.map(r => ({ ...r, key: k })));
      });
    }
  }
  costSetIndications(d, rows);
}

function fillDemoFoodcost(d) {
  d.suppliers = [{ id: 'demo-s-0', name: 'Groothandel', discount_pct: 4, note: '' }];
  const line = (key, i) => findRecipe('demo-' + key)?.ingredients[i] || '';
  DEMO_COST_PRODUCTS.forEach((x, n) => {
    const lines = x.lines.map(([k, i]) => line(k, i)).filter(Boolean);
    if (!lines.length) return;
    const name = ingredientNameOf(lines[0]).replace(/,.*$/, '').trim();
    const units = { ...(x.units || {}) };
    if (x.wordOf != null) {
      const a = fcLineAmount(lines[0]);
      if (a?.kind === 'woord') units[a.word] = x.wordGrams;
    }
    const id = 'demo-c-' + n;
    d.products.push({
      id,
      name: name.charAt(0).toLocaleUpperCase() + name.slice(1),
      aliases: lines.map(l => ingredientKey(l)),
      yield_pct: x.yield_pct || null,
      density: x.density || null,
      units,
      preferred_supplier_id: null,
      note: ''
    });
    const day = new Date();
    d.prices.push({
      id: 'demo-pr-' + n,
      product_id: id,
      supplier_id: x.supplier === 0 ? 'demo-s-0' : null,
      pack_text: inOwnLanguage(x.packText || ''),
      pack_qty: x.pack[0],
      pack_unit: x.pack[1],
      price: x.price,
      valid_from: day.toISOString().slice(0, 10),
      source: 'hand',
      created_at: day.toISOString()
    });
  });
  // Historie bij de roomboter: vorige maand goedkoper.
  const butter = d.prices.find(p => p.product_id === 'demo-c-3');
  if (butter) {
    const before = new Date(Date.now() - 32 * 86400000);
    d.prices.push({
      ...butter,
      id: 'demo-pr-old',
      price: 17.4,
      valid_from: before.toISOString().slice(0, 10),
      created_at: before.toISOString()
    });
  }
  Object.entries(DEMO_COST_RECIPES).forEach(([k, v]) => d.recipes.set('demo-' + k, { choices: {}, ...v }));
  DEMO_COST_CHOICES.forEach(([k, i, choice]) => {
    const l = line(k, i);
    if (!l) return;
    const rc = d.recipes.get('demo-' + k) || { choices: {} };
    rc.choices = { ...rc.choices, [ingredientKey(l)]: choice };
    d.recipes.set('demo-' + k, rc);
  });
  const w = DEMO_DISH_WORDS[currentLanguage] || DEMO_DISH_WORDS.en;
  Object.entries(DEMO_DISH_PRODUCTS).forEach(([k, [price, yieldPct]]) => {
    const id = 'demo-c-' + k;
    d.products.push({
      id,
      name: w[k].charAt(0).toLocaleUpperCase() + w[k].slice(1),
      aliases: [ingredientKey('1 g ' + w[k])],
      yield_pct: yieldPct < 100 ? yieldPct : null,
      density: null,
      units: {},
      preferred_supplier_id: null,
      note: ''
    });
    d.prices.push({
      id: 'demo-pr-' + k,
      product_id: id,
      supplier_id: 'demo-s-0',
      pack_text: '',
      pack_qty: 1000,
      pack_unit: 'g',
      price,
      valid_from: new Date().toISOString().slice(0, 10),
      source: 'hand',
      created_at: new Date().toISOString()
    });
  });
  d.dishes = DEMO_DISHES.map(([n, parts, sell], i) => ({
    id: 'demo-d-' + i,
    name: w.names[n],
    components: parts.map(([k, amount, index, partQty]) => {
      if (DEMO_DISH_PRODUCTS[k]) return { line: `${amount} g ${w[k]}` };
      if (k === 'regel')
        return { line: `${partQty} ${ingredientNameOf(findRecipe('demo-' + amount)?.ingredients[index] || '')}` };
      const r = findRecipe('demo-' + k);
      const qty = amount === 'portion' ? '1 ' + w.portion : amount === 'piece' ? '1 ' + w.piece : amount;
      return { line: `${qty} ${r?.title || k}`, recipe_id: 'demo-' + k };
    }),
    choices: {},
    sell_price: fcWithoutVat(sell, 9),
    target_pct: null,
    note: '',
    archived: false
  }));
  d.indicationsReady = true;
  d.settings = { ...d.settings, share_prices: false, use_indications: true, seasoning_cost: 0.02 };
  d.menus = [
    { id: 'demo-m-0', name: w.menus[0], kind: 'kaart', price: null, period: '', archived: false },
    {
      id: 'demo-m-1',
      name: w.menus[1],
      kind: 'arrangement',
      price: null,
      period: '',
      archived: false,
      course_prices: { 3: { price: fcWithoutVat(49.5, 9) } }
    }
  ];
  d.menuItems = DEMO_DISHES.map(([, , , sold], i) => ({
    id: 'demo-mi-' + i,
    menu_id: 'demo-m-0',
    dish_id: 'demo-d-' + i,
    sold,
    section: w.sections[i === 1 ? 1 : 0],
    position: i
  }));
  d.menuItems.push(
    ...[2, 0, 1].map((n, i) => ({
      id: 'demo-mj-' + i,
      menu_id: 'demo-m-1',
      dish_id: 'demo-d-' + n,
      sold: null,
      section: '',
      position: i
    }))
  );
  d.ready = true;
}
