// Test van de allergenen-voorstellen voor bloem en meel in andere talen (js/features/products.js, allergenHints).
// Een Nederlandse kok die een Duits, Frans, Spaans of Italiaans recept importeert, moet bij bloem gluten zien; bloem
// van rijst, maïs, amandel en dergelijke niet. Draaien: node tests/allergenen-bloem.test.mjs (ook in npm run test:schaal).
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const ctx = vm.createContext({ console, window: {}, t: s => s, localStorage: { getItem() {} } });
for (const f of ['js/features/scale.js', 'js/features/products.js', 'js/features/product-families.js'])
  vm.runInContext(read(f), ctx, { filename: f });
const hints = name => vm.runInContext(`allergenHints(${JSON.stringify(name)})`, ctx);

const metGluten = [
  '250 g Mehl',
  'Weizenmehl Type 405',
  'Dinkelmehl',
  'Roggenmehl',
  '200 g farine T55',
  'farine de blé',
  '100 g harina de trigo',
  'farina 00'
];
const zonderGluten = [
  'Reismehl',
  'Maismehl',
  'Mandelmehl',
  'Kastanienmehl',
  'farine de riz',
  "farine d'amande",
  'farine de pois chiches',
  'harina de maíz',
  'harina de arroz',
  'farina di mandorle',
  'farina di riso',
  'Mehlspeise'
];
// Nederlandse en Engelse namen: deze uitkomsten mogen niet veranderen.
const vast = [
  ['meel', true],
  ['tarwemeel', true],
  ['bloem', true],
  ['flour', true],
  ['rijstmeel', false],
  ['maïsmeel', false],
  ['amandelmeel', false],
  ['boekweitmeel', false]
];

let failed = 0;
const check = (name, want) => {
  const got = hints(name).includes('gluten');
  if (got !== want) {
    failed++;
    console.log(`✗ ${name}: verwacht ${want ? 'gluten' : 'geen gluten'}, kreeg ${JSON.stringify(hints(name))}`);
  } else console.log(`✓ ${name}: ${want ? 'gluten' : 'geen gluten'}`);
};
metGluten.forEach(n => check(n, true));
zonderGluten.forEach(n => check(n, false));
vast.forEach(([n, want]) => check(n, want));

// Dagrapport 22-11-2026: Duitse bessen zijn geen bier, butternut is geen boter, Duitse en Franse chocolade.
// [naam, moet erin, mag er niet in]. Met merk: zoals savourAllergens bij een merkproduct (ook brandTypical).
const withBrand = name =>
  vm.runInContext(
    `(k => withDerived(k, [...allergenKeywords(k), ...brandTypical(k)]))(productKey(${JSON.stringify(name)}))`,
    ctx
  );
const allergenCases = [
  ['Himbeeren', [], ['gluten', 'alcohol']],
  ['Erdbeeren', [], ['gluten', 'alcohol']],
  ['Heidelbeeren', [], ['gluten', 'alcohol']],
  ['Johannisbeeren', [], ['gluten', 'alcohol']],
  ['Brombeeren', [], ['gluten', 'alcohol']],
  ['Himbeergeist', ['alcohol'], ['gluten']],
  ['Erdbeerlikör', ['alcohol'], ['gluten']],
  ['Bier', ['gluten', 'alcohol'], []],
  ['beer', ['gluten', 'alcohol'], []],
  ['Weizenbier', ['gluten', 'alcohol'], []],
  // Beerenauslese is wijn, geen bier (24-12-2026).
  ['Beerenauslese', ['alcohol', 'sulfiet'], ['gluten']],
  ['butternut squash', [], ['melk', 'lactose']],
  ['Butternusskürbis', [], ['melk', 'lactose']],
  ['butternutpompoen', [], ['melk', 'lactose']],
  ['Butter', ['melk'], []],
  ['beurre noisette', ['melk'], ['noten']],
  ['weiße Schokolade', ['melk'], []],
  ['Zartbitterschokolade', [], ['melk']],
  ['chocolat noir', [], ['melk']],
  ['chocolat au lait', ['melk'], []]
];
const brandCases = [
  ['Milchschokolade', ['melk', 'soja'], []],
  ['Zartbitterschokolade', ['soja'], ['melk']],
  ['weiße Schokolade', ['melk', 'soja'], []],
  ['chocolat noir', ['soja'], ['melk']],
  ['pure chocolade', ['soja'], ['melk']]
];
const checkCodes = (label, codes, must, mustNot) => {
  const bad = [...must.filter(c => !codes.includes(c)), ...mustNot.filter(c => codes.includes(c))];
  if (bad.length) {
    failed++;
    console.log(`✗ ${label}: kreeg ${JSON.stringify(codes)} (fout bij ${bad.join(', ')})`);
  } else console.log(`✓ ${label}: ${JSON.stringify(codes)}`);
};
brandCases.push(['emulgator', ['soja'], []]);
allergenCases.forEach(([n, must, not]) => checkCodes(n, hints(n), must, not));
brandCases.forEach(([n, must, not]) => checkCodes(`${n} (merk)`, withBrand(n), must, not));

// Dagrapport 06-12-2026: afgeleide vormen in de Savour-lijst (centralProduct). [naam, lijst, verwacht product of null
// (nooit Melk), zeker]. "Amarena kersen" heeft "amarena" als andere schrijfwijze (supabase/2026-12-06-ingredienten-aanvulling.sql).
const centralRows = [
  ['framboos', 'Framboos', []],
  ['melk', 'Melk', ['melk', 'lactose']],
  ['amarena kersen', 'Amarena kersen', ['steenfruit'], ['amarena']],
  ['aardbei', 'Aardbei', []],
  ['pandan', 'Pandan', []],
  ['sesam', 'Sesam', ['sesam']]
].map(([key, name, allergens, aliases = []]) => ({ lang: 'nl', key, name, aliases, allergens, status: 'approved' }));
const central = (rows, name) =>
  vm.runInContext(
    `(() => { setCentralList(${JSON.stringify(rows)}); const p = centralProduct(productKey(${JSON.stringify(name)}), 'own'); return p ? { name: p.name, known: p.known, brand: p.brand } : null; })()`,
    ctx
  );
const kokosmelk = {
  lang: 'nl',
  key: 'kokosmelk',
  name: 'Kokosmelk',
  aliases: [],
  allergens: ['kokos'],
  status: 'approved'
};
const derivedCases = [
  ['framboos coelie', centralRows, 'Framboos', true],
  ['amarena variegato', centralRows, 'Amarena kersen', false],
  ['aardbei sorbetmix', centralRows, 'Aardbei', false],
  ['pandan smaakpasta', centralRows, 'Pandan', false],
  ['sesam pasta', centralRows, 'Sesam', false],
  ['kokosmelk', centralRows, null, false],
  ['kokosmelk', [...centralRows, kokosmelk], 'Kokosmelk', true]
];
for (const [name, rows, want, sure] of derivedCases) {
  const got = central(rows, name);
  const ok = want === null ? !got || got.name !== 'Melk' : got && got.name === want && got.known === sure;
  if (!ok) {
    failed++;
    console.log(
      `✗ ${name}: verwacht ${want ?? 'nooit Melk'}${want ? (sure ? ' (zeker)' : ' (voorstel)') : ''}, kreeg ${JSON.stringify(got)}`
    );
  } else console.log(`✓ ${name}: ${got ? `${got.name}${got.known ? ' (zeker)' : ' (voorstel)'}` : 'geen voorstel'}`);
}
// 24-12-2026: alle namen nagelopen in vijf talen. Een trefwoord midden in een ander woord telt niet mee, en de
// Savour-lijst beslist als de naam er precies zo in staat.
const nagelopen = [
  ['goat milk', ['melk'], []],
  ['oat milk', [], ['melk']],
  ['brown mushrooms', [], ['melk']],
  ['oyster mushroom', [], ['weekdieren', 'melk']],
  ['African eggplant', [], ['ei']],
  ['shellfish stock', [], ['vis']],
  ['fishcakes', ['vis'], []],
  ['maiseieren', ['ei'], []],
  ['buckwheat flour', [], ['gluten']],
  ['buckwheat bread', ['gluten'], []],
  ['cassavemeel', [], ['gluten']],
  ['tarwemeel', ['gluten'], []],
  ['stuifmeel', [], ['gluten']],
  ['veal sweetbreads', [], ['gluten']],
  ['Kichererbsenmehl', [], ['gluten']],
  ['Johannisbrotkernmehl', [], ['gluten']],
  ['Bauernbrot', ['gluten'], []],
  ['Lorbeerblätter', [], ['gluten', 'alcohol']],
  ['Kalbsbries', [], ['melk']],
  ['Lachstatar', ['vis'], []],
  // Gewone producten die eerst maar in één taal herkend werden.
  ['roomboterbladerdeeg', ['gluten', 'melk'], []],
  ['kippennek', [], ['gluten']],
  ['morbier', ['melk'], ['gluten', 'alcohol']],
  ['dried pasta', ['gluten'], []],
  ['glass noodles', [], ['gluten']],
  ['havermout', ['gluten'], ['sulfiet']],
  ['gluten free soy sauce', ['soja'], ['gluten']],
  ['Port Salut', [], ['sulfiet']],
  ['œufs de saumon', [], ['ei']],
  ['salsa hoisin', ['soja', 'gluten'], []],
  ['salsa satay', ['pinda'], []],
  ['espaguetis', ['gluten'], []],
  ['Schafsjoghurt', ['melk'], []],
  ['yaourt de brebis', ['melk'], []],
  ['Weinbergschnecken', ['weekdieren'], []],
  ['fond de crustacés', ['schaaldieren'], []],
  ['vino de marsala', ['sulfiet'], []],
  ['Haselnusskrokant', ['noten'], []],
  ['Muskatnuss', [], ['noten']],
  ['aceitunas verdes', [], ['vis']],
  ['queso de mayo', ['melk'], ['ei', 'mosterd']],
  ['yemas de huevo', ['ei'], []],
  ['harina de garbanzo', [], ['gluten']],
  ['pasta de almendra', ['noten'], ['gluten']],
  ['farine de lentilles', [], ['gluten']],
  ['choux de Bruxelles', [], ['gluten', 'ei', 'melk']],
  ['pâte à choux', ['gluten', 'ei', 'melk'], []],
  ['noix de coco râpée', [], ['noten']],
  ['noix concassées', ['noten'], []],
  ['crème de homard', ['schaaldieren'], []],
  ['tamarinde', [], ['soja']]
];
nagelopen.forEach(([n, must, not]) => checkCodes(n, hints(n), must, not));
// Engelse bewerkingen en aantallen vóór de naam (24-12-2026): de sleutel is alleen het ingrediënt.
const sleutels = [
  ['tbd carrots', 'carrots'],
  ['10pcs star anise', 'star anise'],
  ['340g peeled and finely sliced onion', 'onion'],
  ['splash of white wine vinegar', 'white wine vinegar'],
  ['150g butter – cubed and softened', 'butter'],
  ['buttermilk - 2litres', 'buttermilk'],
  ['n.2 bay leaves', 'bay leaves'],
  ['sliced bread', 'sliced bread'],
  ['chopped tomatoes', 'chopped tomatoes'],
  ['diced beef', 'diced beef'],
  ['500 g minced lamb shoulder', 'minced lamb shoulder']
];
for (const [regel, key] of sleutels) {
  const kreeg = vm.runInContext(`ingredientKey(${JSON.stringify(regel)})`, ctx);
  if (kreeg === key) continue;
  failed++;
  console.log(`✗ ${regel}: kreeg "${kreeg}", verwacht "${key}"`);
}
const lijst = [
  { key: 'suiker', name: 'Suiker', aliases: ['karamel'], allergens: [] },
  { key: 'karamel', name: 'Karamel', aliases: [], allergens: ['melk', 'lactose'] },
  { key: 'krabbetje', name: 'Krabbetje', aliases: [], allergens: ['varkensvlees'] }
].map(x => ({ ...x, lang: 'nl', status: 'approved' }));
const uitLijst = name =>
  vm.runInContext(
    `(setCentralList(${JSON.stringify(lijst)}), computeSavourAllergens(productKey(${JSON.stringify(name)}), 'own', null).allergens)`,
    ctx
  );
checkCodes('karamel uit de lijst', uitLijst('karamel'), ['melk', 'lactose'], []);
checkCodes('krabbetje uit de lijst', uitLijst('krabbetje'), ['varkensvlees'], ['schaaldieren']);
const total =
  nagelopen.length +
  sleutels.length +
  2 +
  metGluten.length +
  zonderGluten.length +
  vast.length +
  allergenCases.length +
  brandCases.length +
  derivedCases.length;
console.log(`\n${total - failed} van ${total} geslaagd`);
process.exit(failed ? 1 : 0);
