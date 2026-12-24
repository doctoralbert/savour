// Allergenen nagelopen op 24 december 2026: per Nederlandse naam wat erbij moet (+) of eraf (-).
// De Savour-lijst in de database is aangepast met supabase/2026-12-24-allergenen-nagelopen.sql (ook alle vertalingen).
// Dit bestand zet dezelfde verbeteringen in de vaste lijsten js/data/ingredient-*.json. Draai het opnieuw nadat een van
// die lijsten opnieuw is gemaakt, en daarna tools/build-ingredientenlijst.mjs:
//   node tools/allergenen-correcties.mjs
import fs from 'node:fs';

const CORRECTIES = `
bucatini, paccheri, orecchiette, eenkoren, volkorenmeel, volkorengraan, granenmeel, graanvlokken, gries, kadayıf, ijshoorntje, mout, moutextract, pasteibakje, pasteitje, pretzel, speculoos, witte mie, bami, zuurdesem, moutazijn, doubanjiang, drop salino's, worcestersaus, worcestershiresaus, worcestershiresaus, tabasco en worcestershiresaus = +gluten
tortellini, crêpe, gebroken flinterdunne flensjes = +gluten +ei +melk
spätzle = +gluten +ei
feuilletine, meunière = +gluten +melk
pork floss = +soja +gluten
maisei, maiskippeneieren, kippenei mais, noga = +ei
aceto = +sulfiet
noot, salvitxada = +noten
tarator = +noten +melk
mole = +sesam +pinda +noten
arachide olie = +pinda
kashk, kaşar, vegetal heavy cream, karamelkruidenpoeder = +melk
bavarois = +melk +ei
ganache, chocostukjes = +melk +soja
ruby choco, ruby chocolade, chocolade melk = +soja
chocoladepasta (deeg) = +melk +soja
basilicum pesto = +noten
sauce robert = +mosterd +melk +sulfiet
sauce lyonnaise = +melk +sulfiet
sauce gribiche = +ei +mosterd
ravigote = +mosterd +sulfiet
rouille = +ei
giardiniera = +selderij +sulfiet
old bay seasoning = +selderij +mosterd
clamato = +selderij
mosterblad, amsoi, olijfmayonaise, srirachamayonnaise = +mosterd
nước chấm, budu = +vis
schelpdier = +schaaldieren +weekdieren
zeevruchten = +schaaldieren +weekdieren
jacobsschelpen = -vis +weekdieren
scodellato = -vis
kimchivocht = +schaaldieren
curry pasta, thaise curry pasta, thaise gele curry, yellow thai curry, groene curry = +schaaldieren +vis
balsamico, chardonnay, pinot noir, cava brut, appelcider, poulsard blanc = +sulfiet
gevogeltebouillon, runderbouillon, runderbuillon, paddenstoelen bouillon, paddenstoelenbouillon, paddenstoelenbouillonblokje, groentebouillon, schaaldierenbouillon, visbouillon, visfond, kippenbouillon pasta = +selderij +gluten
emulgator, emulgator+ = +soja
mierikswortel = -mosterd
tamarinde, tamarinde pasta = -soja
aardamandel = -noten
oesterblad = -weekdieren
krabbetje, varkenskrabbetjes = -schaaldieren +varkensvlees
hert zwijn = -sulfiet -alcohol -histamine
melkzwam, oranjegroene melkzwam, rommelkruid = -melk -lactose -fodmap
bouquet des moines = -selderij
bra d'alpeggio, capreggio, formaggio caprino d'alpeggio, parmigiano reggiano, raschera d'alpeggio, reggianito = -ei
kaantjes, speklardons, zwoerd, balkenbrij, leverpastei, frankfurter = +varkensvlees
sucuk, pens, rookvlees, stier, stierenvlees = +rundvlees
chardonnay, pinot noir, poulsard blanc, marc, appelcider, absinth, pisco = +alcohol
balkenbrij = +gluten
`;

const ops = new Map();
for (const regel of CORRECTIES.trim().split('\n')) {
  const i = regel.lastIndexOf(' = ');
  for (const naam of regel.slice(0, i).split(', '))
    ops.set(naam.trim(), [...(ops.get(naam.trim()) || []), ...regel.slice(i + 3).split(' ')]);
}
let totaal = 0;
// [lijst, kolom met de Nederlandse naam]
for (const lijst of ['base', 'nevo', 'extra']) {
  const url = new URL(`../js/data/ingredient-${lijst}.json`, import.meta.url);
  const oud = fs.readFileSync(url, 'utf8');
  const data = JSON.parse(oud);
  let nieuw = oud;
  for (const item of data.items) {
    const namen = String(item[1] || '')
      .toLowerCase()
      .split('|');
    const wijziging = ops.get(namen[0]);
    if (!wijziging) continue;
    const voor = JSON.stringify(item);
    const codes = new Set(item[0].split(',').filter(Boolean));
    for (const o of wijziging) o[0] === '+' ? codes.add(o.slice(1)) : codes.delete(o.slice(1));
    // Alleen echte verschillen: de volgorde in het bestand blijft zoals hij was.
    if (wijziging.every(o => item[0].split(',').includes(o.slice(1)) === (o[0] === '+'))) continue;
    item[0] = [...codes].join(',');
    nieuw = nieuw.replace(voor, () => JSON.stringify(item));
    totaal++;
  }
  if (nieuw !== oud) fs.writeFileSync(url, nieuw);
}
console.log(`${totaal} ingrediënten aangepast in de vaste lijsten`);
