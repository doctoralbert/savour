// Test van de bonlezer (js/features/delivery-reader.js), zonder browser. Alle bonnen zijn verzonnen.
// Draaien: npm run test:pakbon
import fs from 'node:fs';
import vm from 'node:vm';

const read = f => fs.readFileSync(new URL('../js/features/' + f, import.meta.url), 'utf8');
const ctx = vm.createContext({ esc: s => String(s), t: s => s, currentLanguage: 'nl' });
vm.runInContext(read('scale.js') + '\n' + read('foodcost.js') + '\n' + read('delivery-reader.js'), ctx);

let fails = 0;
let count = 0;
function check(name, got, want) {
  count++;
  const [a, b] = [JSON.stringify(got), JSON.stringify(want)];
  if (a === b) return;
  fails++;
  console.log(`FOUT  ${name}\n      kreeg     ${a}\n      verwacht  ${b}`);
}
const readText = text => {
  ctx.text = text;
  return vm.runInContext('deliveryRead(deliveryTextRows(text))', ctx);
};
const readAi = doc => {
  ctx.doc = doc;
  return vm.runInContext('deliveryFromAi(doc)', ctx);
};
const short = l => [l.name, l.pack ? `${l.pack.qty} ${l.pack.unit}` : null, l.price, l.doubts.join()];

// ---- Getallen ----
const num = (s, comma = true) => vm.runInContext(`deliveryNumber(${JSON.stringify(s)}, ${comma})`, ctx);
check('1.234,56', num('€ 1.234,56'), 1234.56);
check('1,234.56', num('1,234.56', false), 1234.56);
check('2,340 bij komma', num('2,340'), 2.34);
check('1.250 bij komma', num('1.250'), 1250);
check('1,250 bij punt', num('1,250', false), 1250);
check('0.125', num('0.125'), 0.125);
check('heel getal', num('12'), 12);
check('min achteraan', num('12,50-'), -12.5);
check('geen getal', num('12-34'), null);

// ---- Pakbon met kolommen ----
const bon = readText(`Groothandel Voorbeeld B.V.
Pakbon 2026-0012        Besteldatum: 16-12-2026     Leverdatum: 18-12-2026

Art.nr   Omschrijving                  Aantal  Eenheid  Inhoud       Prijs    Bedrag
100234   Roomboter ongezouten               2  doos     10 x 250 g   18,90     37,80
100877   Slagroom 35% 1 l                   6  fles                   4,25     25,50
200145   Zalmfilet met vel              2,340  kg                    21,50     50,31
200900   Bloemkool                          8  st                     1,45     11,60
300120   Truffelaardappel                   1  kist                  24,00     24,00
300121   Uien geel                          2  zak      5 kg          4,10      9,20
900001   Statiegeld krat                    2  st                     3,85      7,70
300500   Citroen                           -1  doos     5 kg         12,00    -12,00
                                                     Totaal excl. btw        154,11
                                                     BTW 9%                   13,87
`);
check('leverancier', bon.supplier, 'Groothandel Voorbeeld B.V.');
check('leverdatum gaat voor besteldatum', bon.date, '2026-12-18');
check('regels', bon.lines.map(short), [
  ['Roomboter ongezouten', '2500 g', 18.9, ''],
  ['Slagroom 35% 1 l', '1000 ml', 4.25, ''],
  ['Zalmfilet met vel', '1000 g', 21.5, ''],
  ['Bloemkool', '1 stuk', 1.45, ''],
  ['Truffelaardappel', null, 24, 'pack'],
  ['Uien geel', '5000 g', 4.1, 'som']
]);
check('artikelnummer', bon.lines[0].code, '100234');
check(
  'overgeslagen',
  bon.skipped.map(l => l.skip),
  ['kosten', 'retour']
);

// ---- Prijs per kilo bij een doos: 2 dozen van 5 kg à 3,20 per kg = 32,00 ----
const kilo = readText(`Omschrijving;Aantal;Verpakking;Prijs;Totaal
Kipfilet;2;doos 5 kg;3,20;32,00
Lamsrack;1;1,85 kg;28,00;51,80`);
check('per kilo nagerekend', kilo.lines.map(short), [
  ['Kipfilet', '1000 g', 3.2, ''],
  ['Lamsrack', '1000 g', 28, '']
]);
check('per kilo gemeld', kilo.lines[0].notes, ['kilo']);

// ---- Gewicht in een eigen kolom, korting per regel ----
const korting = readText(`Artikel\tOmschrijving\tAantal\tGewicht\tPrijs/kg\tKorting %\tBedrag
8812\tEntrecote\t2\t4,600\t24,00\t10\t99,36`);
check('korting verrekend', korting.lines.map(short), [['Entrecote', '1000 g', 21.6, '']]);
check('korting gemeld', korting.lines[0].notes, ['kilo', 'korting']);

// ---- Alleen bedragen ----
const bedrag = readText(`Product;Aantal;Inhoud;Bedrag\nOlijfolie;3;5 l;87,00`);
check('gedeeld door aantal', bedrag.lines.map(short), [['Olijfolie', '5000 ml', 29, '']]);

// ---- Geplakt, zonder kolommen ----
const plak = readText(`Factuurdatum 3 december 2026
10234 Roomboter 10 x 250 g 2 ds 18,90 37,80
6 st Creme fraiche 1 l € 4,20 € 25,20
Zeebaars 1,250 kg 19,60 24,50
Peterselie plat 1,10
Subtotaal 87,50`);
check('geplakt', plak.lines.map(short), [
  ['Roomboter 10 x 250 g', '2500 g', 18.9, ''],
  ['Creme fraiche 1 l', '1000 ml', 4.2, ''],
  ['Zeebaars', '1000 g', 19.6, ''],
  ['Peterselie plat', null, 1.1, 'pack,prijs']
]);
check('datum voluit', plak.date, '2026-12-03');

// ---- Engels, met een punt ----
const en = readText(`Item code   Description              Qty   Unit price   Line total
A-1001      Plain flour 16 kg          2       1,014.50     2,029.00
A-1002      Vanilla pods 250 g         1          98.00        98.00`);
check('engels', en.lines.map(short), [
  ['Plain flour 16 kg', '16000 g', 1014.5, ''],
  ['Vanilla pods 250 g', '250 g', 98, '']
]);

// ---- Pakbon zonder prijzen ----
const kaal = readText(`Omschrijving;Aantal;Eenheid\nPrei;2;kist\nBoter;4;kg`);
check('zonder prijzen', [kaal.lines.length, kaal.noPrices], [0, 2]);

// ---- Twee maten in de naam: Savour kiest niet ----
const maten = readText(`Omschrijving;Aantal;Prijs;Bedrag\nKipdijfilet 180 g 2,5 kg;1;19,00;19,00`);
check('twee maten', maten.lines[0].doubts, ['packs']);

// ---- Inhoud op de regel eronder ----
const onder = readText(`Omschrijving;Aantal;Eenheid;Prijs;Bedrag\nTomatenblokjes;2;doos;11,40;22,80\ndoos 6 x 2,5 kg`);
check('inhoud eronder', onder.lines.map(short), [['Tomatenblokjes', '15000 g', 11.4, '']]);

// ---- Foto: antwoord van de AI ----
const foto = readAi({
  supplier: 'Voorbeeld Vis',
  date: '18-12-2026',
  lines: [
    { name: 'Kabeljauwfilet', quantity: '3,2', unit: 'kg', unit_price: '26,50', line_total: '84,80', price_per: '' },
    { name: 'Mosselen', quantity: '2', unit: 'zak', pack: '2 kg', unit_price: '9,75', line_total: '19,60' },
    { name: 'Garnalen', quantity: '1', unit: 'kg', unit_price: '31,00', line_total: '31,00', unclear: true }
  ]
});
check('foto', foto.lines.map(short), [
  ['Kabeljauwfilet', '1000 g', 26.5, ''],
  ['Mosselen', '2000 g', 9.75, 'som'],
  ['Garnalen', '1000 g', 31, 'lezen']
]);

// ---- PDF: losse stukjes op hun plek, getallen rechts uitgelijnd ----
const item = (str, x, y, width) => ({ str, width, height: 9, transform: [9, 0, 0, 9, x, y] });
ctx.items = [
  item('Artikel', 40, 700, 30),
  item('Omschrijving', 90, 700, 55),
  item('Aantal', 300, 700, 28),
  item('Prijs', 380, 700, 20),
  item('Bedrag', 440, 700, 30),
  item('5521', 40, 680, 18),
  item('Geitenkaas', 90, 680, 44),
  item('rol 1 kg', 137, 680, 32),
  item('4', 323, 680, 5),
  item('12,95', 377, 680, 23),
  item('51,80', 447, 680, 23)
];
const pdf = vm.runInContext('deliveryRead(deliveryPdfRows(items))', ctx);
check('pdf', pdf.lines.map(short), [['Geitenkaas rol 1 kg', '1000 g', 12.95, '']]);
check('pdf code', pdf.lines[0]?.code, '5521');

// ---- Server: twee lezingen van dezelfde foto vergelijken ----
const { crossCheckDelivery } = await import('../api/_lib/pakbon.js');
const eerste = {
  lines: [
    { name: 'Prei', code: '', quantity: '2', unit_price: '3,10', line_total: '6,20', unclear: false },
    { name: 'Venkel', code: '', quantity: '5', unit_price: '1,80', line_total: '9,00', unclear: false },
    { name: 'Kervel', code: '', quantity: '1', unit_price: '2,00', line_total: '2,00', unclear: false }
  ]
};
crossCheckDelivery(eerste, {
  lines: [
    { name: 'prei', code: '', quantity: '2', unit_price: '€ 3,10', line_total: '6,20' },
    { name: 'Venkel', code: '', quantity: '5', unit_price: '1,60', line_total: '9,00' }
  ]
});
check(
  'controlelezing',
  eerste.lines.map(l => l.unclear),
  [false, true, true]
);

// Een percentage in de naam (vetgehalte) is geen korting als de som zonder korting klopt.
check(
  'slagroom 35%',
  readText('10455 Slagroom 35% 1 liter 6 2,15 12,90').lines.map(short),
  [['Slagroom 35% 1 liter', '1000 ml', 2.15, '']]
);

console.log(fails ? `${fails} van ${count} fout` : `Pakbon: ${count} van ${count} goed`);
process.exit(fails ? 1 : 0);
