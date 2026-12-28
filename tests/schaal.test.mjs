// Test van het omrekenen (js/features/scale.js), zonder browser. Draaien: node tests/schaal.test.mjs
// Elk geval: ingrediëntregel, factor, verwachte uitkomst (zoals op het scherm en bij printen).
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../js/features/scale.js', import.meta.url), 'utf8');
const ctx = vm.createContext({ esc: s => String(s), t: s => s, currentLanguage: 'nl' });
vm.runInContext(source, ctx);

const cases = [
  // Eenheden binnen een familie
  ['1 tl zout', 20, '6 ⅔ el zout'],
  ['1 theelepel zout', 20, '6 ⅔ eetlepels zout'],
  ['2 tl kerrie', 1.5, '1 el kerrie'],
  ['1 tsp salt', 20, '6 ⅔ tbsp salt'],
  ['1 tsp salt', 24, '½ cup salt'],
  ['2 tbsp sugar', 6, '¾ cup sugar'],
  ['1 cup flour', 0.25, '¼ cup flour'],
  ['1 cup flour', 0.125, '2 tbsp flour'],
  ['3 el olie', 20, '900 ml olie'],
  ['1 ½ EL Öl', 2, '3 EL Öl'],
  ['3 TL Salz', 2, '2 EL Salz'],
  ['1 ½ el olie', 2, '3 el olie'],
  ['250 g boter', 0.5, '125 g boter'],
  ['1000 gram slagroom', 4 / 3, '1333,33 gram slagroom'],
  ['0,5 kg aardappel', 0.5, '250 g aardappel'],
  ['2 kg bloem', 3, '6 kg bloem'],
  ['1 l melk', 0.05, '50 ml melk'],
  ['8 oz butter', 3, '1 ½ lb butter'],
  // Precies, nooit grof afgerond (14 december 2026)
  ['1,5 kg bloem', 7.5, '11,25 kg bloem'],
  ['1500 g bloem', 7.5, '11,25 kg bloem'],
  ['1,25 kg suiker', 3, '3,75 kg suiker'],
  ['1,5 l room', 7.5, '11,25 l room'],
  ['0,125 l room', 3, '0,375 l room'],
  ['1-1,5 kg ui', 7.5, '7,5-11,25 kg ui'],
  ['2,5 g gelatine', 1.5, '3,75 g gelatine'],
  ['12,5 g gist', 1.5, '18,75 g gist'],
  ['0,3 g xanthaan', 0.5, '0,15 g xanthaan'],
  ['12.345 g water', 1.5, '18,518 kg water'],
  ['0,1 g saffraan', 3, '0,3 g saffraan'],
  ['2,5 cl rum', 1.5, '3,75 cl rum'],
  ['2 eieren', 1.3, '2,6 eieren'],
  ['1 ei', 0.05, '0,05 ei'],
  ['1 tl zout', 1.3, '1,3 tl zout'],
  ['1 citroen', 1 / 3, '⅓ citroen'],
  ['17 oz butter', 1, '17 oz butter'],
  ['8.5 oz butter', 2, '17 oz butter'],
  ['0,01 g saffraan', 0.01, '0,0001 g saffraan'],
  ['1 lb butter', 1.3, '1,3 lb butter'],
  // Breuken en schrijfwijzen
  ['½ citroen', 2, '1 citroen'],
  ['1 1/2 tl gember', 2, '1 el gember'],
  ['1½ cup milk', 2, '3 cups milk'],
  ['1/2 bosje dille', 3, '1 ½ bosjes dille'],
  ['3 eieren', 1.5, '4 ½ eieren'],
  // Enkelvoud en meervoud volgen het nieuwe aantal (alleen bekende woorden)
  ['1 sjalot', 2, '2 sjalotten'],
  ['2 sjalotten, fijngesneden', 0.5, '1 sjalot, fijngesneden'],
  ['1 ui', 3, '3 uien'],
  ['1 teen knoflook', 2, '2 tenen knoflook'],
  ['1 takje tijm', 3, '3 takjes tijm'],
  ['1 shallot', 2, '2 shallots'],
  ['1 bay leaf', 2, '2 bay leaves'],
  ['1 grote ui', 2, '2 grote uien'],
  ['1 rode paprika', 20, "20 rode paprika's"],
  ['1 komkommer', 20, '20 komkommers'],
  ['1 red pepper', 20, '20 red peppers'],
  ['1 cucumber', 20, '20 cucumbers'],
  ['1 zwarte peper', 2, '2 zwarte peper'],
  ['1 venkelknol', 2, '2 venkelknol'],
  ['½ citroen', 3, '1 ½ citroenen'],
  // Aan de bar (batchen)
  ['2 dashes Angostura bitters', 10, '20 dashes Angostura bitters'],
  ['1 barspoon suikersiroop', 8, '8 barspoons suikersiroop'],
  ['1 dash Angostura', 3, '3 dashes Angostura'],
  ['1 egg white', 10, '10 egg whites'],
  ['1 egg yolk', 2, '2 egg yolks'],
  ['1 egg wash', 2, '2 egg wash'],
  ['1 glas witte wijn', 2, '2 glazen witte wijn'],
  ['2 oz gin', 8, '16 oz gin'],
  ['8 oz butter', 3, '1 ½ lb butter'],
  ['4 cl rum', 10, '40 cl rum'],
  ['top up met tonic', 10, 'top up met tonic'],
  ['10 cl tonic, aanvullen', 2, '10 cl tonic, aanvullen (niet omgerekend)'],
  ['10.000 gram langoustine koppen', 0.5, '5000 gram langoustine koppen'],
  ['2-3 el water', 2, '4-6 el water'],
  ['250g boter', 2, '500 g boter'],
  // Zwitsers/Oostenrijks duizendtal met apostrof (dagrapport 22-11-2026); getoond zonder apostrof.
  ["1'260 g Milch", 2, '2520 g Milch'],
  ["3'157 g Sahne", 0.5, '1578,5 g Sahne'],
  ['1’000 g Zucker', 3, '3000 g Zucker'],
  ['1.104 g Zucker', 2, '2208 g Zucker'],
  ["crème d'amande", 2, "crème d'amande"],
  // Blijft staan
  ['zout naar smaak', 2, 'zout naar smaak'],
  ['1 snuf zout naar smaak', 3, '1 snuf zout naar smaak (niet omgerekend)'],
  ['250 g boter', 1, '250 g boter'],
  ['sap van 2 citroenen', 2, 'sap van 2 citroenen']
];

let failed = 0;
for (const [line, factor, want] of cases) {
  const got = ctx.scaleIngredientText(line, factor);
  if (got === want) console.log(`✓ ${line} × ${+factor.toFixed(3)} → ${got}`);
  else {
    failed++;
    console.log(`✗ ${line} × ${+factor.toFixed(3)}\n   verwacht: ${want}\n   kreeg:    ${got}`);
  }
}
// Opbrengst lezen
for (const [text, want] of [
  ['4 personen', 4],
  ['½ liter', 0.5],
  ['1 1/2 bak', 1.5],
  ['10 portions', 10]
]) {
  const got = ctx.parseYield(text)?.value;
  if (Math.abs(got - want) < 1e-9) console.log(`✓ opbrengst "${text}" → ${got}`);
  else {
    failed++;
    console.log(`✗ opbrengst "${text}": verwacht ${want}, kreeg ${got}`);
  }
}
console.log(`\n${cases.length + 4 - failed} van ${cases.length + 4} geslaagd`);
process.exitCode = failed ? 1 : 0;
