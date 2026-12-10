// Test van de allergenen-voorstellen voor bloem en meel in andere talen (js/features/products.js, allergenHints).
// Een Nederlandse kok die een Duits, Frans, Spaans of Italiaans recept importeert, moet bij bloem gluten zien; bloem
// van rijst, maïs, amandel en dergelijke niet. Draaien: node tests/allergenen-bloem.test.mjs (ook in npm run test:schaal).
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const ctx = vm.createContext({ console, window: {}, t: s => s, localStorage: { getItem() {} } });
for (const f of ['js/features/products.js', 'js/features/product-families.js'])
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
  ['Beerenauslese', ['gluten', 'alcohol'], []],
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
const total =
  metGluten.length + zonderGluten.length + vast.length + allergenCases.length + brandCases.length + derivedCases.length;
console.log(`\n${total - failed} van ${total} geslaagd`);
process.exit(failed ? 1 : 0);
