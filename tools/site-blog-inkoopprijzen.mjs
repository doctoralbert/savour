// Blog: inkoopprijzen in de horeca, wat kost wat?, vijf talen (2026-12-28). Zoekterm: "inkoopprijzen horeca".
// De prijzen in de tabellen komen bij het bouwen rechtstreeks uit tools/richtprijzen.mjs (zonder btw, horeca, december
// 2026), dus blog en app zijn altijd gelijk. Nooit een leverancier noemen, nooit een prijs verzinnen. De rekensommen
// (per bord, schoonmaakverlies) worden met dezelfde prijzen uitgerekend; het verlies van 35% bij prei is een voorbeeld.
import fs from 'node:fs';

const LIST = new Map();
for (const line of fs.readFileSync(new URL('richtprijzen.mjs', import.meta.url), 'utf8').split('\n')) {
  const m = line.match(/^([^=#`]+) = ([\d.]+)((?: \S+)*)$/);
  if (m)
    for (const n of m[1].split(', '))
      if (!LIST.has(n)) LIST.set(n, { p: +m[2], unit: (m[3].match(/ (l|st)\b/) || [])[1] || 'kg' });
}
const price = n => {
  if (!LIST.has(n)) throw new Error(`Geen richtprijs voor ${n} (tools/site-blog-inkoopprijzen.mjs)`);
  return LIST.get(n);
};
const money = (x, lang) => {
  const s = x.toFixed(2);
  return lang === 'en' ? `€${s}` : lang === 'nl' ? `€ ${s.replace('.', ',')}` : `${s.replace('.', ',')} €`;
};
const UNIT = {
  nl: { kg: 'per kilo', l: 'per liter', st: 'per stuk' },
  en: { kg: 'per kilo', l: 'per litre', st: 'each' },
  de: { kg: 'pro Kilo', l: 'pro Liter', st: 'pro Stück' },
  es: { kg: 'por kilo', l: 'por litro', st: 'por unidad' },
  fr: { kg: 'le kilo', l: 'le litre', st: 'la pièce' }
};
// [naam in de richtprijzenlijst, en, de, es, fr]; nl is de eerste naam (of nl: eigen label als zesde).
const FISH = [
  ['kabeljauwfilet', 'Cod fillet', 'Kabeljaufilet', 'Filete de bacalao fresco', 'Filet de cabillaud'],
  ['zalmfilet', 'Salmon fillet', 'Lachsfilet', 'Filete de salmón', 'Filet de saumon'],
  ['zeebaarsfilet', 'Sea bass fillet', 'Wolfsbarschfilet', 'Filete de lubina', 'Filet de bar'],
  ['tonijnfilet', 'Tuna loin', 'Thunfischfilet', 'Lomo de atún', 'Longe de thon'],
  ['garnalen', 'Prawns', 'Garnelen', 'Gambas', 'Crevettes'],
  ['coquilles', 'Scallops', 'Jakobsmuscheln', 'Vieiras', 'Noix de Saint-Jacques'],
  ['oesters', 'Oysters', 'Austern', 'Ostras', 'Huîtres']
];
const MEAT = [
  ['ossenhaas', 'Beef fillet', 'Rinderfilet', 'Solomillo de ternera', 'Filet de bœuf'],
  ['entrecote', 'Sirloin', 'Entrecôte', 'Entrecot', 'Entrecôte'],
  ['bavette', 'Bavette', 'Bavette', 'Bavette', 'Bavette'],
  ['rundergehakt', 'Beef mince', 'Rinderhack', 'Carne picada de ternera', 'Bœuf haché'],
  ['varkenshaas', 'Pork tenderloin', 'Schweinefilet', 'Solomillo de cerdo', 'Filet mignon de porc'],
  ['kipfilet', 'Chicken breast', 'Hähnchenbrust', 'Pechuga de pollo', 'Blanc de poulet'],
  [
    'kippendijen',
    'Chicken thigh, boneless',
    'Hähnchenschenkel ohne Knochen',
    'Contramuslo de pollo',
    'Haut de cuisse de poulet'
  ],
  ['eendenborst', 'Duck breast', 'Entenbrust', 'Magret de pato', 'Magret de canard'],
  ['lamsrack', 'Rack of lamb', 'Lammkarree', 'Costillar de cordero', 'Carré d’agneau']
];
const VEG = [
  ['aardappelen', 'Potatoes', 'Kartoffeln', 'Patatas', 'Pommes de terre'],
  ['uien', 'Onions', 'Zwiebeln', 'Cebollas', 'Oignons'],
  ['wortelen', 'Carrots', 'Karotten', 'Zanahorias', 'Carottes'],
  ['prei', 'Leek', 'Lauch', 'Puerro', 'Poireau'],
  ['tomaten', 'Tomatoes', 'Tomaten', 'Tomates', 'Tomates'],
  ['sjalotten', 'Shallots', 'Schalotten', 'Chalotas', 'Échalotes'],
  ['champignons', 'Button mushrooms', 'Champignons', 'Champiñones', 'Champignons de Paris'],
  ['spinazie', 'Spinach', 'Spinat', 'Espinacas', 'Épinards'],
  ['citroenen', 'Lemons', 'Zitronen', 'Limones', 'Citrons'],
  ['knoflook', 'Garlic', 'Knoblauch', 'Ajo', 'Ail'],
  ['basilicum', 'Basil', 'Basilikum', 'Albahaca', 'Basilic']
];
const DRY = [
  ['boter', 'Butter', 'Butter', 'Mantequilla', 'Beurre'],
  ['slagroom', 'Cream', 'Sahne', 'Nata', 'Crème'],
  ['melk', 'Milk', 'Milch', 'Leche', 'Lait'],
  ['parmezaan', 'Parmesan', 'Parmesan', 'Parmesano', 'Parmesan'],
  ['mozzarella', 'Mozzarella', 'Mozzarella', 'Mozzarella', 'Mozzarella'],
  ['eieren', 'Eggs', 'Eier', 'Huevos', 'Œufs'],
  ['bloem', 'Flour', 'Mehl', 'Harina', 'Farine'],
  ['suiker', 'Sugar', 'Zucker', 'Azúcar', 'Sucre'],
  ['olijfolie', 'Olive oil', 'Olivenöl', 'Aceite de oliva', 'Huile d’olive'],
  ['zonnebloemolie', 'Sunflower oil', 'Sonnenblumenöl', 'Aceite de girasol', 'Huile de tournesol'],
  ['rijst', 'Rice', 'Reis', 'Arroz', 'Riz'],
  ['pasta', 'Dried pasta', 'Getrocknete Pasta', 'Pasta seca', 'Pâtes sèches'],
  ['pure chocolade', 'Dark chocolate', 'Zartbitterschokolade', 'Chocolate negro', 'Chocolat noir']
];
const LANGS = ['nl', 'en', 'de', 'es', 'fr'];
const cap = s => s[0].toUpperCase() + s.slice(1);
const table = (rows, lang, head, note) => ({
  head,
  rows: rows.map(r => {
    const x = price(r[0]);
    return [cap(r[LANGS.indexOf(lang)]), `${money(x.p, lang)} ${UNIT[lang][x.unit]}`];
  }),
  ...(note ? { note } : {})
});
const PLATE = [
  ['zalmfilet', 160],
  ['kipfilet', 160],
  ['ossenhaas', 160],
  ['aardappelen', 200]
];
const plate = (lang, head, note) => ({
  head,
  rows: PLATE.map(([n, g]) => {
    const r = [...FISH, ...MEAT, ...VEG].find(x => x[0] === n);
    return [cap(r[LANGS.indexOf(lang)]), `${g} g`, money((price(n).p * g) / 1000, lang)];
  }),
  note
});
const leek = lang => [money(price('prei').p, lang), money(price('prei').p / 0.65, lang)];

export const BUY_POST = {
  id: 'inkoopprijzen',
  date: '2026-12-27',
  photo: 'hout',
  rich: true,
  nl: {
    slug: 'blog/inkoopprijzen-horeca',
    title: 'Inkoopprijzen horeca: wat kosten 40 producten per kilo?',
    desc: 'Richtprijzen voor vis, vlees, groente, zuivel en droge waren: wat betaalt een keuken per kilo, zonder btw? Met de kosten per bord en het schoonmaakverlies.',
    h1: 'Inkoopprijzen in de horeca: wat kosten 40 producten per kilo?',
    lead: 'Betaal jij te veel voor je zalm? Zonder vergelijking weet je het niet. Hier staan richtprijzen voor 40 producten die in bijna elke keuken liggen.',
    brief: [
      `Zalmfilet kost ongeveer ${money(price('zalmfilet').p, 'nl')} per kilo, kipfilet ${money(price('kipfilet').p, 'nl')} en ossenhaas ${money(price('ossenhaas').p, 'nl')}, zonder btw.`,
      'Het zijn afgeronde richtprijzen van december 2026. Je eigen prijs hangt af van volume, kwaliteit en afspraken.',
      'Reken met wat er op het bord ligt, niet met wat er in de doos zit.'
    ],
    sections: [
      [
        'Vis en schaaldieren',
        'Vis verschilt het meest per week. Zie deze prijzen dus als een gemiddelde, niet als dagprijs. Bij vis gaat het om filet.',
        table(FISH, 'nl', ['Product', 'Richtprijs zonder btw'])
      ],
      [
        'Vlees en gevogelte',
        'Bij vlees maakt de herkomst en de snit het verschil: tussen gehakt en ossenhaas zit bijna een factor vijf, van hetzelfde dier.',
        table(MEAT, 'nl', ['Product', 'Richtprijs zonder btw'])
      ],
      [
        'Groente, fruit en kruiden',
        'Goedkoop per kilo, maar let op het seizoen en op wat je weggooit.',
        table(VEG, 'nl', ['Product', 'Richtprijs zonder btw'])
      ],
      [
        'Zuivel, eieren en droge waren',
        'Hier zit je volume. Tien procent verschil op boter en olie merk je over een jaar meer dan op saffraan.',
        table(
          DRY,
          'nl',
          ['Product', 'Richtprijs zonder btw'],
          'Afgeronde horecaprijzen, december 2026. Geen offerte en niet van één leverancier.'
        )
      ],
      [
        'Van kiloprijs naar prijs per bord',
        'Een kiloprijs zegt weinig tot je hem omrekent naar een portie: kiloprijs × gram ÷ 1.000.',
        plate('nl', ['Product', 'Portie', 'Kosten per bord'], 'Schoon gewicht, zonder btw en zonder garnituur.'),
        `En dan het verlies. Prei kost ${leek('nl')[0]} per kilo. Gooi je 35% weg, dan houd je 650 gram over en kost een kilo schone prei in werkelijkheid ${leek('nl')[1]}. Weeg het een keer na in je eigen keuken.`,
        'Wat zo’n bord moet opbrengen, reken je uit met de [gratis foodcost-calculator](@tool:foodcost). De uitleg staat in [foodcost berekenen](@post:en/blog/how-to-calculate-food-cost).'
      ],
      [
        'Zo weet je of je te veel betaalt',
        'Vergelijk niet alles. Bij de meeste keukens maakt een klein deel van de producten het grootste deel van de rekening.',
        {
          steps: [
            ['Pak je facturen van één maand', 'Zet je tien grootste posten op een rij.'],
            ['Reken alles om naar kilo, liter of stuk', 'Een doos van 4,5 kilo vergelijkt niet met een krat.'],
            ['Leg ze naast deze lijst', 'Zit je er meer dan 15% boven, vraag dan waarom.'],
            ['Vergelijk dezelfde kwaliteit', 'Diepvries is geen vers, en 30% vet is geen 35%.'],
            ['Bel met een getal', '"Ik zie elders € 18 voor hetzelfde" werkt beter dan "kan het goedkoper?"']
          ]
        },
        'Savour kent van ruim 2.400 productnamen een richtprijs en rekent daarmee meteen elk recept door. Je eigen prijzen gaan voor, bijvoorbeeld uit een pakbon of factuur. Zie [kostprijs in Savour](@feature:foodcost).'
      ],
      [
        'Veelgestelde vragen',
        'Kort antwoord, om snel op te zoeken.',
        {
          faq: [
            [
              'Zijn deze inkoopprijzen met of zonder btw?',
              'Zonder btw. Je rekent in de keuken altijd zonder btw, ook bij je verkoopprijs, anders klopt je foodcost niet.'
            ],
            [
              'Waarom betaal ik een andere prijs?',
              'Volume, kwaliteit, herkomst, seizoen en je afspraken met de groothandel. Een richtprijs is een vergelijking, geen norm.'
            ],
            [
              'Hoeveel procent van de omzet gaat naar inkoop?',
              'Bij Nederlandse restaurants was dat in 2024 gemiddeld 31% (CBS). De hele verdeling staat in [wat kost een restaurant](@post:en/blog/restaurant-costs-and-margins).'
            ]
          ]
        }
      ]
    ],
    outro:
      'Benieuwd wat jouw gerecht kost? In de [demo](@demo) zie je het meteen, zonder account en zonder eerst prijzen in te vullen.'
  },
  en: {
    slug: 'en/blog/restaurant-food-prices-per-kilo',
    title: 'Restaurant food prices: what 40 ingredients cost per kilo',
    desc: 'Guide prices for fish, meat, vegetables, dairy and dry goods: what does a kitchen pay per kilo, excluding VAT? With cost per plate and trimming loss.',
    h1: 'Restaurant food prices: what 40 ingredients cost per kilo',
    lead: 'Are you paying too much for your salmon? Without something to compare it with, you can’t know. Here are guide prices for 40 products found in almost every kitchen.',
    brief: [
      `Salmon fillet costs around ${money(price('zalmfilet').p, 'en')} per kilo, chicken breast ${money(price('kipfilet').p, 'en')} and beef fillet ${money(price('ossenhaas').p, 'en')}, excluding VAT.`,
      'These are rounded guide prices from December 2026, based on Dutch hospitality prices. Yours depend on country, volume and quality.',
      'Calculate with what lands on the plate, not with what is in the box.'
    ],
    sections: [
      [
        'Fish and shellfish',
        'Fish changes most from week to week, so read these as an average and not as today’s price. For fish, the price is for fillet.',
        table(FISH, 'en', ['Product', 'Guide price excl. VAT'])
      ],
      [
        'Meat and poultry',
        'With meat, origin and cut make the difference: from mince to fillet is almost a factor of five, from the same animal.',
        table(MEAT, 'en', ['Product', 'Guide price excl. VAT'])
      ],
      [
        'Vegetables, fruit and herbs',
        'Cheap per kilo, but watch the season and what you throw away.',
        table(VEG, 'en', ['Product', 'Guide price excl. VAT'])
      ],
      [
        'Dairy, eggs and dry goods',
        'This is where your volume is. Over a year, ten per cent on butter and oil matters more than ten per cent on saffron.',
        table(
          DRY,
          'en',
          ['Product', 'Guide price excl. VAT'],
          'Rounded hospitality prices in euros, the Netherlands, December 2026. Not a quote and not from one supplier.'
        )
      ],
      [
        'From price per kilo to cost per plate',
        'A price per kilo says little until you turn it into a portion: price per kilo × grams ÷ 1,000.',
        plate('en', ['Product', 'Portion', 'Cost per plate'], 'Trimmed weight, excluding VAT and garnish.'),
        `Then there is the loss. Leek costs ${leek('en')[0]} per kilo. If you throw away 35%, 650 grams are left, and a kilo of clean leek really costs ${leek('en')[1]}. Weigh it once in your own kitchen.`,
        'What such a plate should sell for? Work it out with the [free food cost calculator](@tool:foodcost). The method is in [how to calculate food cost](@post:en/blog/how-to-calculate-food-cost).'
      ],
      [
        'How to tell if you are paying too much',
        'Don’t compare everything. In most kitchens a small share of the products makes up most of the bill.',
        {
          steps: [
            ['Take one month of invoices', 'List your ten biggest items.'],
            ['Convert everything to kilo, litre or piece', 'A 4.5 kilo box doesn’t compare with a crate.'],
            ['Put them next to this list', 'More than 15% above it? Ask why.'],
            ['Compare the same quality', 'Frozen isn’t fresh, and 30% fat isn’t 35%.'],
            ['Call with a number', '"I see €18 elsewhere for the same thing" works better than "can you go lower?"']
          ]
        },
        'Savour has a guide price for over 2,400 product names and costs every recipe with them straight away. Your own prices come first, for example from a delivery note or invoice. See [food cost in Savour](@feature:foodcost).'
      ],
      [
        'Frequently asked questions',
        'Short answers, quick to look up.',
        {
          faq: [
            [
              'Do these prices include VAT?',
              'No. In the kitchen you always calculate without VAT, for your selling price too, or your food cost will be wrong.'
            ],
            [
              'Why do I pay a different price?',
              'Country, volume, quality, origin, season and what you agreed with your wholesaler. A guide price is a comparison, not a standard.'
            ],
            [
              'What share of revenue goes on food and drink?',
              'For Dutch restaurants it was 31% on average in 2024 (Statistics Netherlands). The full split is in [what a restaurant costs](@post:en/blog/restaurant-costs-and-margins).'
            ]
          ]
        }
      ]
    ],
    outro:
      'Curious what your dish costs? The [demo](@demo) shows you straight away, without an account and without entering prices first.'
  },
  de: {
    slug: 'de/blog/einkaufspreise-gastronomie',
    title: 'Einkaufspreise Gastronomie: 40 Zutaten im Vergleich',
    desc: 'Richtpreise für Fisch, Fleisch, Gemüse, Milchprodukte und Trockenware: Was zahlt eine Küche pro Kilo, ohne MwSt.? Mit Kosten pro Teller und Putzverlust.',
    h1: 'Einkaufspreise in der Gastronomie: Was kosten 40 Zutaten?',
    lead: 'Zahlst du zu viel für deinen Lachs? Ohne Vergleich weißt du es nicht. Hier stehen Richtpreise für 40 Produkte, die in fast jeder Küche liegen.',
    brief: [
      `Lachsfilet kostet etwa ${money(price('zalmfilet').p, 'de')} pro Kilo, Hähnchenbrust ${money(price('kipfilet').p, 'de')} und Rinderfilet ${money(price('ossenhaas').p, 'de')}, ohne MwSt.`,
      'Es sind gerundete Richtpreise vom Dezember 2026 auf Basis niederländischer Gastronomiepreise. Dein Preis hängt von Land, Menge und Qualität ab.',
      'Rechne mit dem, was auf dem Teller liegt, nicht mit dem, was in der Kiste ist.'
    ],
    sections: [
      [
        'Fisch und Meeresfrüchte',
        'Fisch schwankt von Woche zu Woche am stärksten. Lies die Preise also als Durchschnitt, nicht als Tagespreis. Bei Fisch ist Filet gemeint.',
        table(FISH, 'de', ['Produkt', 'Richtpreis ohne MwSt.'])
      ],
      [
        'Fleisch und Geflügel',
        'Beim Fleisch entscheiden Herkunft und Zuschnitt: Zwischen Hack und Filet liegt fast der Faktor fünf, beim selben Tier.',
        table(MEAT, 'de', ['Produkt', 'Richtpreis ohne MwSt.'])
      ],
      [
        'Gemüse, Obst und Kräuter',
        'Günstig pro Kilo, aber achte auf die Saison und auf das, was im Abfall landet.',
        table(VEG, 'de', ['Produkt', 'Richtpreis ohne MwSt.'])
      ],
      [
        'Milchprodukte, Eier und Trockenware',
        'Hier steckt deine Menge. Zehn Prozent bei Butter und Öl merkst du übers Jahr mehr als zehn Prozent bei Safran.',
        table(
          DRY,
          'de',
          ['Produkt', 'Richtpreis ohne MwSt.'],
          'Gerundete Gastronomiepreise, Niederlande, Dezember 2026. Kein Angebot und nicht von einem einzelnen Lieferanten.'
        )
      ],
      [
        'Vom Kilopreis zum Preis pro Teller',
        'Ein Kilopreis sagt wenig, bis du ihn auf die Portion umrechnest: Kilopreis × Gramm ÷ 1.000.',
        plate('de', ['Produkt', 'Portion', 'Kosten pro Teller'], 'Geputztes Gewicht, ohne MwSt. und ohne Beilage.'),
        `Dazu kommt der Verlust. Lauch kostet ${leek('de')[0]} pro Kilo. Wirfst du 35 % weg, bleiben 650 Gramm, und ein Kilo geputzter Lauch kostet in Wahrheit ${leek('de')[1]}. Wieg es einmal in deiner eigenen Küche nach.`,
        'Was so ein Teller kosten muss, rechnest du mit dem [kostenlosen Wareneinsatz-Rechner](@tool:foodcost) aus. Die Methode steht in [Wareneinsatz berechnen](@post:en/blog/how-to-calculate-food-cost).'
      ],
      [
        'So merkst du, ob du zu viel zahlst',
        'Vergleich nicht alles. In den meisten Küchen macht ein kleiner Teil der Produkte den größten Teil der Rechnung aus.',
        {
          steps: [
            ['Nimm die Rechnungen eines Monats', 'Notiere deine zehn größten Posten.'],
            [
              'Rechne alles auf Kilo, Liter oder Stück um',
              'Ein Karton mit 4,5 Kilo lässt sich nicht mit einer Kiste vergleichen.'
            ],
            ['Leg sie neben diese Liste', 'Mehr als 15 % darüber? Frag nach dem Grund.'],
            ['Vergleich gleiche Qualität', 'Tiefkühl ist nicht frisch, und 30 % Fett sind nicht 35 %.'],
            ['Ruf mit einer Zahl an', '„Woanders sehe ich 18 € für dasselbe“ wirkt besser als „Geht das günstiger?“']
          ]
        },
        'Savour kennt für mehr als 2.400 Produktnamen einen Richtpreis und kalkuliert damit sofort jedes Rezept. Deine eigenen Preise gehen vor, zum Beispiel aus Lieferschein oder Rechnung. Siehe [Wareneinsatz in Savour](@feature:foodcost).'
      ],
      [
        'Häufige Fragen',
        'Kurze Antworten zum schnellen Nachschlagen.',
        {
          faq: [
            [
              'Sind die Preise mit oder ohne Mehrwertsteuer?',
              'Ohne. In der Küche rechnest du immer ohne Mehrwertsteuer, auch beim Verkaufspreis, sonst stimmt dein Wareneinsatz nicht.'
            ],
            [
              'Warum zahle ich einen anderen Preis?',
              'Land, Menge, Qualität, Herkunft, Saison und deine Absprachen mit dem Großhandel. Ein Richtpreis ist ein Vergleich, keine Norm.'
            ],
            [
              'Wie viel Prozent vom Umsatz gehen in den Einkauf?',
              'Bei niederländischen Restaurants waren es 2024 im Schnitt 31 % (CBS). Die ganze Aufteilung steht in [Was kostet ein Restaurant](@post:en/blog/restaurant-costs-and-margins).'
            ]
          ]
        }
      ]
    ],
    outro:
      'Was kostet dein Gericht? In der [Demo](@demo) siehst du es sofort, ohne Konto und ohne vorher Preise einzutragen.'
  },
  es: {
    slug: 'es/blog/precios-ingredientes-hosteleria',
    title: 'Precios en hostelería: cuánto cuestan 40 ingredientes',
    desc: 'Precios orientativos de pescado, carne, verdura, lácteos y secos: ¿cuánto paga una cocina por kilo, sin IVA? Con el coste por plato y la merma.',
    h1: 'Precios de compra en hostelería: cuánto cuestan 40 ingredientes',
    lead: '¿Pagas demasiado por el salmón? Sin comparar no lo sabes. Aquí tienes precios orientativos de 40 productos que hay en casi todas las cocinas.',
    brief: [
      `El filete de salmón cuesta unos ${money(price('zalmfilet').p, 'es')} por kilo, la pechuga de pollo ${money(price('kipfilet').p, 'es')} y el solomillo de ternera ${money(price('ossenhaas').p, 'es')}, sin IVA.`,
      'Son precios redondeados de diciembre de 2026, basados en la hostelería neerlandesa. El tuyo depende del país, del volumen y de la calidad.',
      'Calcula con lo que llega al plato, no con lo que viene en la caja.'
    ],
    sections: [
      [
        'Pescado y marisco',
        'El pescado es lo que más cambia de una semana a otra: tómalo como media, no como precio del día. En pescado, el precio es del filete.',
        table(FISH, 'es', ['Producto', 'Precio orientativo sin IVA'])
      ],
      [
        'Carne y aves',
        'En la carne mandan el origen y el corte: de la carne picada al solomillo hay casi cinco veces, del mismo animal.',
        table(MEAT, 'es', ['Producto', 'Precio orientativo sin IVA'])
      ],
      [
        'Verdura, fruta y hierbas',
        'Baratas por kilo, pero atento a la temporada y a lo que tiras.',
        table(VEG, 'es', ['Producto', 'Precio orientativo sin IVA'])
      ],
      [
        'Lácteos, huevos y secos',
        'Aquí está tu volumen. En un año, un diez por ciento en mantequilla y aceite se nota más que en el azafrán.',
        table(
          DRY,
          'es',
          ['Producto', 'Precio orientativo sin IVA'],
          'Precios redondeados de hostelería, Países Bajos, diciembre de 2026. No es un presupuesto ni procede de un solo proveedor.'
        )
      ],
      [
        'Del precio por kilo al coste por plato',
        'El precio por kilo dice poco hasta que lo pasas a la ración: precio por kilo × gramos ÷ 1.000.',
        plate('es', ['Producto', 'Ración', 'Coste por plato'], 'Peso limpio, sin IVA y sin guarnición.'),
        `Y luego está la merma. El puerro cuesta ${leek('es')[0]} por kilo. Si tiras el 35 %, quedan 650 gramos y un kilo de puerro limpio cuesta en realidad ${leek('es')[1]}. Pésalo una vez en tu propia cocina.`,
        '¿A cuánto debes vender ese plato? Calcúlalo con la [calculadora gratuita](@tool:foodcost). El método está en [cómo calcular el food cost](@post:en/blog/how-to-calculate-food-cost).'
      ],
      [
        'Cómo saber si pagas de más',
        'No lo compares todo. En la mayoría de las cocinas, unos pocos productos suman la mayor parte de la factura.',
        {
          steps: [
            ['Coge las facturas de un mes', 'Apunta tus diez partidas más grandes.'],
            ['Pásalo todo a kilo, litro o unidad', 'Una caja de 4,5 kilos no se compara con un cajón.'],
            ['Ponlo junto a esta lista', '¿Más de un 15 % por encima? Pregunta por qué.'],
            ['Compara la misma calidad', 'Congelado no es fresco, y 30 % de grasa no es 35 %.'],
            [
              'Llama con una cifra',
              '"En otro sitio veo 18 € por lo mismo" funciona mejor que "¿me lo dejas más barato?"'
            ]
          ]
        },
        'Savour tiene un precio orientativo para más de 2.400 nombres de productos y con él calcula cada receta al momento. Tus propios precios mandan, por ejemplo los de un albarán o una factura. Mira [food cost en Savour](@feature:foodcost).'
      ],
      [
        'Preguntas frecuentes',
        'Respuestas cortas para consultar rápido.',
        {
          faq: [
            [
              '¿Los precios llevan IVA?',
              'No. En cocina se calcula siempre sin IVA, también el precio de venta; si no, tu food cost no cuadra.'
            ],
            [
              '¿Por qué pago otro precio?',
              'Por el país, el volumen, la calidad, el origen, la temporada y lo acordado con tu mayorista. Un precio orientativo sirve para comparar, no es una norma.'
            ],
            [
              '¿Qué parte de las ventas se va en compras?',
              'En los restaurantes neerlandeses fue de media el 31 % en 2024 (CBS). El reparto completo está en [cuánto cuesta un restaurante](@post:en/blog/restaurant-costs-and-margins).'
            ]
          ]
        }
      ]
    ],
    outro: '¿Cuánto cuesta tu plato? En la [demo](@demo) lo ves al momento, sin cuenta y sin meter precios antes.'
  },
  fr: {
    slug: 'fr/blog/prix-achat-restauration',
    title: 'Prix d’achat en restauration : 40 produits au kilo',
    desc: 'Prix indicatifs du poisson, de la viande, des légumes et de la crèmerie : que paie une cuisine au kilo, hors TVA ? Avec le coût par assiette et les pertes.',
    h1: 'Prix d’achat en restauration : combien coûtent 40 produits ?',
    lead: 'Paies-tu ton saumon trop cher ? Sans comparaison, impossible de le savoir. Voici des prix indicatifs pour 40 produits présents dans presque toutes les cuisines.',
    brief: [
      `Le filet de saumon coûte environ ${money(price('zalmfilet').p, 'fr')} le kilo, le blanc de poulet ${money(price('kipfilet').p, 'fr')} et le filet de bœuf ${money(price('ossenhaas').p, 'fr')}, hors TVA.`,
      'Ce sont des prix arrondis de décembre 2026, basés sur la restauration néerlandaise. Le tien dépend du pays, du volume et de la qualité.',
      'Calcule avec ce qui arrive dans l’assiette, pas avec ce qui est dans le carton.'
    ],
    sections: [
      [
        'Poissons et fruits de mer',
        'Le poisson varie le plus d’une semaine à l’autre : lis ces prix comme une moyenne, pas comme le cours du jour. Pour le poisson, il s’agit de filet.',
        table(FISH, 'fr', ['Produit', 'Prix indicatif hors TVA'])
      ],
      [
        'Viandes et volailles',
        'Pour la viande, l’origine et le morceau font la différence : du haché au filet, il y a presque un facteur cinq, sur le même animal.',
        table(MEAT, 'fr', ['Produit', 'Prix indicatif hors TVA'])
      ],
      [
        'Légumes, fruits et herbes',
        'Peu chers au kilo, mais surveille la saison et ce que tu jettes.',
        table(VEG, 'fr', ['Produit', 'Prix indicatif hors TVA'])
      ],
      [
        'Crèmerie, œufs et épicerie',
        'C’est ici que se trouve ton volume. Sur un an, dix pour cent sur le beurre et l’huile comptent plus que sur le safran.',
        table(
          DRY,
          'fr',
          ['Produit', 'Prix indicatif hors TVA'],
          'Prix arrondis de la restauration, Pays-Bas, décembre 2026. Ce n’est pas un devis et cela ne vient pas d’un seul fournisseur.'
        )
      ],
      [
        'Du prix au kilo au coût par assiette',
        'Un prix au kilo dit peu de chose tant que tu ne l’as pas ramené à la portion : prix au kilo × grammes ÷ 1 000.',
        plate('fr', ['Produit', 'Portion', 'Coût par assiette'], 'Poids net, hors TVA et sans garniture.'),
        `Et puis il y a la perte. Le poireau coûte ${leek('fr')[0]} le kilo. Si tu en jettes 35 %, il reste 650 grammes, et un kilo de poireau paré coûte en réalité ${leek('fr')[1]}. Pèse-le une fois dans ta propre cuisine.`,
        'À quel prix vendre cette assiette ? Utilise le [calculateur gratuit](@tool:foodcost). La méthode est dans [calculer son food cost](@post:en/blog/how-to-calculate-food-cost).'
      ],
      [
        'Comment savoir si tu paies trop cher',
        'Ne compare pas tout. Dans la plupart des cuisines, quelques produits font l’essentiel de la facture.',
        {
          steps: [
            ['Prends les factures d’un mois', 'Liste tes dix plus gros postes.'],
            ['Ramène tout au kilo, au litre ou à la pièce', 'Un carton de 4,5 kilos ne se compare pas à une caisse.'],
            ['Mets-les à côté de cette liste', 'Plus de 15 % au-dessus ? Demande pourquoi.'],
            ['Compare la même qualité', 'Du surgelé n’est pas du frais, et 30 % de matière grasse n’est pas 35 %.'],
            [
              'Appelle avec un chiffre',
              '« Je vois 18 € ailleurs pour la même chose » marche mieux que « vous pouvez baisser ? »'
            ]
          ]
        },
        'Savour a un prix indicatif pour plus de 2 400 noms de produits et chiffre ainsi chaque recette tout de suite. Tes propres prix passent avant, par exemple ceux d’un bon de livraison ou d’une facture. Voir [le food cost dans Savour](@feature:foodcost).'
      ],
      [
        'Questions fréquentes',
        'Des réponses courtes, faciles à retrouver.',
        {
          faq: [
            [
              'Ces prix sont-ils avec ou sans TVA ?',
              'Sans TVA. En cuisine, on calcule toujours hors TVA, y compris le prix de vente ; sinon, ton food cost est faux.'
            ],
            [
              'Pourquoi est-ce que je paie un autre prix ?',
              'Le pays, le volume, la qualité, l’origine, la saison et tes accords avec le grossiste. Un prix indicatif sert à comparer, ce n’est pas une norme.'
            ],
            [
              'Quelle part du chiffre d’affaires part dans les achats ?',
              'Pour les restaurants néerlandais, 31 % en moyenne en 2024 (CBS). La répartition complète est dans [ce que coûte un restaurant](@post:en/blog/restaurant-costs-and-margins).'
            ]
          ]
        }
      ]
    ],
    outro:
      'Combien coûte ton plat ? Dans la [démo](@demo), tu le vois tout de suite, sans compte et sans saisir de prix avant.'
  }
};
