// Blog: omzet per medewerker en per m² in de horeca, vijf talen (2026-12-28). Zoektermen: "gemiddelde omzet per medewerker
// horeca", "gemiddelde omzet per fte horeca", "omzet per m2 horeca", "kengetallen horeca", "horeca huur percentage omzet".
// Bron: CBS StatLine 81156ned (bijgewerkt 24 april 2026), 2024, opgehaald op 28 december 2026. Omzet = bedrijfsopbrengsten.
//   Restaurants (56101): 12.982 mln, 260.700 werkzame personen, 132.800 voltijdbanen (arbeidsvolume) = € 49.800 en € 97.800.
//   2019: 9.095 mln en 113.600 voltijdbanen = € 80.100. Stijging 80,1 naar 97,8 = 22%.
//   Fastfood, ijssalons e.d. (56102): 7.306 / 150,4 / 75,9 = 48.600 en 96.300. Cafés: 3.863 / 70,4 / 36,9 = 54.900 en 104.700.
//   Kantines en catering: 4.790 / 83,3 / 56,7 = 57.500 en 84.500. Hotels: 8.930 / 97,0 / 63,7 = 92.100 en 140.200.
//   Personeel, huisvesting: restaurants 31,9 en 8,8%, fastfood 23,2 en 9,6%, cafés 27,4 en 8,9%, catering 32,7 en 4,3%,
//   hotels 29,6 en 13,5%.
// Per m² publiceert het CBS niets; daarom de omgekeerde som: huur per m² ÷ 8,8% (150 → 1.705, 200 → 2.273, 300 → 3.409,
// 400 → 4.545, afgerond op honderd). Duitsland: BMEL-Statistik, 2024, 131 mld en 2,4 mln mensen = ongeveer 55.000.
// VS: National Restaurant Association, zie tools/site-blog-kosten.mjs. Nieuwe cijfers? Tekst en deze som aanpassen.

const CBS = 'https://opendata.cbs.nl/#/CBS/nl/dataset/81156ned/table';
const BMEL = 'https://www.bmel-statistik.de/ernaehrung/ernaehrungsgewerbe/gastgewerbe';
const NRA =
  'https://restaurant.org/research-and-media/research/restaurant-economic-insights/analysis-commentary/elevated-labor-costs-had-a-significant-impact-on-restaurant-profitability-in-2024/';

const n = (x, lang) =>
  lang === 'en'
    ? `€${x.toLocaleString('en-US')}`
    : lang === 'nl'
      ? `€ ${x.toLocaleString('de-DE')}`
      : lang === 'fr'
        ? `${String(x).replace(/\B(?=(\d{3})+$)/g, '\u00a0')} €`
        : `${x.toLocaleString('de-DE')} €`;
const pct = (x, lang) => (lang === 'en' ? `${x}%` : `${String(x).replace('.', ',')}${lang === 'nl' ? '' : '\u00a0'}%`);
// [per persoon, per voltijdbaan, personeel %, huisvesting %]
const DATA = [
  [49800, 97800, 31.9, 8.8],
  [48600, 96300, 23.2, 9.6],
  [54900, 104700, 27.4, 8.9],
  [57500, 84500, 32.7, 4.3],
  [92100, 140200, 29.6, 13.5]
];
const revenue = (lang, names, head, note) => ({
  head,
  rows: names.map((x, i) => [x, n(DATA[i][1], lang), n(DATA[i][0], lang)]),
  note
});
const shares = (lang, names, head, note) => ({
  head,
  rows: names.map((x, i) => [x, pct(DATA[i][2], lang), pct(DATA[i][3], lang)]),
  note
});
const RENT = [
  [150, 1700],
  [200, 2300],
  [300, 3400],
  [400, 4500]
];
const rent = (lang, head, note) => ({ head, rows: RENT.map(([a, b]) => [n(a, lang), n(b, lang)]), note });

export const REVENUE_POST = {
  id: 'omzet',
  date: '2026-12-26',
  photo: 'pageFoodcost',
  rich: true,
  nl: {
    slug: 'blog/omzet-per-medewerker-horeca',
    title: 'Omzet per medewerker en per m² in de horeca (cijfers)',
    desc: 'Een restaurant haalt gemiddeld € 98.000 omzet per fte (CBS). Vergelijk jouw zaak: omzet per medewerker en per m², personeelskosten en huur in procenten.',
    h1: 'Omzet per medewerker en per m² in de horeca: zo sta je ervoor',
    lead: 'Draai je genoeg omzet voor het aantal mensen dat je inzet? Op internet vind je de wildste normen, zelden met een bron. Hier staan de echte gemiddelden, en hoe je je eigen zaak er in vijf minuten naast legt.',
    brief: [
      `Restaurants haalden in 2024 gemiddeld ${n(97800, 'nl')} omzet per voltijdbaan (fte), tegen ${n(80100, 'nl')} in 2019.`,
      `Per werkzame persoon is dat ${n(49800, 'nl')}, omdat veel mensen parttime werken.`,
      'Voor omzet per m² bestaat geen officieel gemiddelde. Je huur vertelt wel wat je minimaal nodig hebt.'
    ],
    sections: [
      [
        'Gemiddelde omzet per medewerker in de horeca',
        'Let op het verschil tussen een persoon en een fte. Een student die twee avonden werkt telt als één persoon, maar als een klein stukje fte. Vergelijk daarom altijd per fte.',
        revenue(
          'nl',
          ['Restaurants', 'Fastfood, ijssalons', 'Cafés', 'Kantines en catering', 'Hotels'],
          ['Soort zaak', 'Omzet per fte', 'Omzet per persoon'],
          `Nederland, 2024, omzet zonder btw. Eigen berekening uit [CBS-tabel 81156ned](${CBS}): bedrijfsopbrengsten gedeeld door arbeidsvolume en werkzame personen, inclusief eigenaren en uitzendkrachten.`
        ),
        {
          fact: [
            '+22%',
            'Zoveel steeg de omzet per fte in restaurants tussen 2019 en 2024. Een deel daarvan is hogere menuprijzen, geen hogere productiviteit.'
          ]
        }
      ],
      [
        'Je eigen omzet per fte uitrekenen',
        'Neem een heel jaar, dan vallen drukke en stille maanden weg.',
        {
          steps: [
            ['Pak je jaaromzet zonder btw', 'Rekenvoorbeeld: € 600.000.'],
            ['Tel alle gewerkte uren', 'Ook die van jezelf, je partner en uitzendkrachten.'],
            [
              'Deel door de uren van een voltijdbaan',
              'Bij 38 uur per week zijn dat 1.976 uur per jaar. 12.844 uur is dan 6,5 fte.'
            ],
            ['Deel de omzet door je fte’s', '€ 600.000 : 6,5 is ruim € 92.000 per fte.']
          ]
        },
        {
          tip: [
            'Per dag werkt het ook',
            'Deel de dagomzet door de gewerkte uren. € 4.000 omzet met 52 uur werk is € 77 per uur. Zie je dat op maandag altijd de helft is, dan weet je waar je rooster te vol zit.'
          ]
        }
      ],
      [
        'Personeelskosten en huur als percentage van de omzet',
        'Een hoge omzet per fte zegt weinig als alles opgaat aan lonen en huur. Dit is de gemiddelde verdeling.',
        shares(
          'nl',
          ['Restaurants', 'Fastfood, ijssalons', 'Cafés', 'Kantines en catering', 'Hotels'],
          ['Soort zaak', 'Personeel', 'Huisvesting'],
          'Nederland, 2024, deel van de opbrengsten (CBS). Huisvesting is huur, onderhoud, schoonmaak en verzekering van het pand. Het loon van een eigenaar met een eenmanszaak of vof zit niet in de personeelskosten.'
        ),
        'De volledige verdeling, met inkoop, energie en winst, staat in [wat kost een restaurant](@post:en/blog/restaurant-costs-and-margins).'
      ],
      [
        'Omzet per m² in de horeca: wat is normaal?',
        'Hier moeten we eerlijk zijn: het CBS publiceert geen omzet per vierkante meter voor de horeca. De bedragen die je online vindt, lopen uiteen van een paar honderd tot een paar duizend euro, vaak zonder bron en zonder te zeggen of de keuken meetelt.\n\nWat wél kan: reken terug vanaf je huur. Gemiddeld gaat 8,8% van de omzet naar huisvesting. Deel je huisvestingskosten per m² per jaar door 0,088 en je weet welke omzet bij een gemiddeld restaurant hoort.',
        rent(
          'nl',
          ['Huisvesting per m² per jaar', 'Omzet per m² per jaar'],
          'Rekenvoorbeelden, afgerond op honderd euro. Tel alle meters mee, ook keuken en opslag.'
        ),
        'Betaal je € 300 per m² en draai je € 2.500 per m², dan gaat 12% van je omzet naar het pand. Dat kan, maar dan moet het ergens anders vandaan komen.'
      ],
      [
        'Meer omzet per medewerker, zonder harder te rennen',
        'Je krijgt het getal omhoog met meer omzet of met minder uren. In de keuken zit de winst vaak in dat tweede.',
        [
          'Verplaats werk naar rustige uren: een goede [mep-lijst](@post:en/blog/kitchen-prep-list-template) voorkomt gaten én paniek.',
          'Houd de kaart kort. Elk gerecht extra is voorbereiding, voorraad en uitleg.',
          'Laat een nieuwe kok zelf het recept openen in plaats van het drie keer te vragen. Zie [een nieuwe kok inwerken](@post:en/blog/onboarding-new-cooks).',
          'Kijk naar je prijs voordat je naar je mensen kijkt: [gratis foodcost-calculator](@tool:foodcost).'
        ]
      ],
      [
        'Veelgestelde vragen',
        'Kort antwoord, om snel op te zoeken.',
        {
          faq: [
            [
              'Wat is de gemiddelde omzet per medewerker in de horeca?',
              'Over de hele horeca was het in 2024 ongeveer € 108.000 per fte en € 60.000 per werkzame persoon. Voor restaurants alleen: € 98.000 en € 50.000 (berekend uit CBS-cijfers).'
            ],
            [
              'Hoeveel procent van de omzet mag personeel kosten?',
              'Er is geen norm. Restaurants zaten in 2024 gemiddeld op 31,9%, fastfood op 23,2%. Kijk altijd samen met je inkoop: bij restaurants waren die twee samen 63%.'
            ],
            [
              'Hoeveel procent van de omzet mag de huur zijn?',
              'Restaurants gaven in 2024 gemiddeld 8,8% uit aan huisvesting, inclusief onderhoud en verzekering. De kale huur ligt daar dus nog onder.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Veel van je resultaat wordt in de keuken bepaald. Zie in de [demo](@demo) wat een gerecht kost, zonder account.'
  },
  en: {
    slug: 'en/blog/restaurant-revenue-per-employee',
    title: 'Restaurant revenue per employee and per m²: real figures',
    desc: 'Restaurants average €98,000 in revenue per full-time job (official Dutch data). Compare yours: revenue per employee, per m², labour cost and rent.',
    h1: 'Restaurant revenue per employee and per m²: how do you compare?',
    lead: 'Do you bring in enough for the number of people you put on? Online you find the wildest benchmarks, rarely with a source. Here are official averages, and how to put your own place next to them in five minutes.',
    brief: [
      `Dutch restaurants averaged ${n(97800, 'en')} in revenue per full-time job in 2024, up from ${n(80100, 'en')} in 2019.`,
      `Per person working it is ${n(49800, 'en')}, because so many people work part-time.`,
      'There is no official average for revenue per square metre. Your rent does tell you the minimum you need.'
    ],
    sections: [
      [
        'Average revenue per employee in hospitality',
        'Mind the difference between a person and a full-time job (FTE). A student working two evenings counts as one person but only a small part of an FTE. So always compare per FTE.',
        revenue(
          'en',
          ['Restaurants', 'Fast food, ice cream parlours', 'Cafés and bars', 'Canteens and catering', 'Hotels'],
          ['Type of business', 'Revenue per FTE', 'Revenue per person'],
          `The Netherlands, 2024, excluding VAT. Our own calculation from [Statistics Netherlands table 81156ned](${CBS}): operating income divided by labour volume and by people working, including owners and agency staff.`
        ),
        {
          fact: [
            '+22%',
            'That is how much revenue per FTE in restaurants grew between 2019 and 2024. Part of it is higher menu prices, not higher productivity.'
          ]
        }
      ],
      [
        'Work out your own revenue per FTE',
        'Use a full year, so busy and quiet months even out.',
        {
          steps: [
            ['Take your annual revenue without VAT', 'Worked example: €600,000.'],
            ['Add up all hours worked', 'Including your own, your partner’s and agency staff.'],
            [
              'Divide by the hours of a full-time job',
              'At 38 hours a week that is 1,976 hours a year. 12,844 hours is then 6.5 FTE.'
            ],
            ['Divide revenue by your FTEs', '€600,000 ÷ 6.5 is just over €92,000 per FTE.']
          ]
        },
        {
          tip: [
            'It works per day too',
            'Divide the day’s revenue by the hours worked. €4,000 with 52 hours of work is €77 per hour. If Monday is always half that, you know where your rota is too full.'
          ]
        }
      ],
      [
        'Labour cost and rent as a percentage of revenue',
        'High revenue per FTE means little if wages and rent swallow it all. This is the average split.',
        shares(
          'en',
          ['Restaurants', 'Fast food, ice cream parlours', 'Cafés and bars', 'Canteens and catering', 'Hotels'],
          ['Type of business', 'Labour', 'Premises'],
          'The Netherlands, 2024, share of operating income (Statistics Netherlands). Premises covers rent, maintenance, cleaning and insurance of the building. An owner’s own income in a sole trade isn’t part of labour.'
        ),
        `Labour differs by country. In the United States, full-service restaurants spent a median 36.5% on labour in 2024, according to the [National Restaurant Association](${NRA}). The full split is in [what a restaurant costs](@post:en/blog/restaurant-costs-and-margins).`
      ],
      [
        'Revenue per square metre: what is normal?',
        'We have to be honest here: we found no official figure for revenue per square metre in restaurants. The amounts you see online range from a few hundred to several thousand, often without a source and without saying whether the kitchen counts.\n\nWhat you can do is work back from your rent. On average 8.8% of revenue goes on premises. Divide your premises cost per m² per year by 0.088 and you know the revenue that goes with an average restaurant.',
        rent(
          'en',
          ['Premises cost per m² per year', 'Revenue per m² per year'],
          'Worked examples, rounded to the nearest hundred. Count every metre, including kitchen and storage. One square metre is about 10.8 square feet.'
        ),
        'If you pay €300 per m² and turn over €2,500 per m², 12% of your revenue goes on the building. That can work, but the money has to come from somewhere else.'
      ],
      [
        'More revenue per employee without running harder',
        'The number goes up with more revenue or with fewer hours. In the kitchen, the gain is often in the hours.',
        [
          'Move work to quiet hours: a good [prep list](@post:en/blog/kitchen-prep-list-template) prevents both gaps and panic.',
          'Keep the menu short. Every extra dish means prep, stock and explaining.',
          'Let a new cook open the recipe instead of asking three times. See [onboarding new cooks](@post:en/blog/onboarding-new-cooks).',
          'Look at your prices before you look at your people: [free food cost calculator](@tool:foodcost).'
        ]
      ],
      [
        'Frequently asked questions',
        'Short answers, quick to look up.',
        {
          faq: [
            [
              'What is the average revenue per employee in a restaurant?',
              'In the Netherlands it was about €98,000 per FTE and €50,000 per person in 2024, calculated from official statistics. Other countries have different wages, prices and working hours.'
            ],
            [
              'What percentage of revenue should labour cost?',
              'There is no fixed norm. Dutch restaurants averaged 31.9% in 2024, fast food 23.2%. Always look at it together with purchasing: for restaurants the two came to 63%.'
            ],
            [
              'What percentage of revenue should rent be?',
              'Dutch restaurants spent 8.8% on premises in 2024, including maintenance and insurance. Rent alone is therefore lower.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Much of your result is decided in the kitchen. See what a dish costs in the [demo](@demo), no account needed.'
  },
  de: {
    slug: 'de/blog/umsatz-pro-mitarbeiter-gastronomie',
    title: 'Umsatz pro Mitarbeiter in der Gastronomie: Kennzahlen',
    desc: 'Rund 98.000 € Umsatz pro Vollzeitstelle: amtliche Zahlen für Restaurants. Vergleiche Umsatz pro Mitarbeiter und m², Personalkosten und Miete.',
    h1: 'Umsatz pro Mitarbeiter und pro m² in der Gastronomie',
    lead: 'Machst du genug Umsatz für die Zahl deiner Leute? Im Netz kursieren die wildesten Richtwerte, selten mit Quelle. Hier stehen amtliche Durchschnitte und wie du deinen Betrieb in fünf Minuten danebenlegst.',
    brief: [
      `Niederländische Restaurants kamen 2024 im Schnitt auf ${n(97800, 'de')} Umsatz pro Vollzeitstelle, 2019 waren es ${n(80100, 'de')}.`,
      `Pro beschäftigter Person sind es ${n(49800, 'de')}, weil viele in Teilzeit arbeiten.`,
      'Für den Umsatz pro m² gibt es keinen amtlichen Durchschnitt. Deine Miete zeigt aber, was du mindestens brauchst.'
    ],
    sections: [
      [
        'Durchschnittlicher Umsatz pro Mitarbeiter',
        'Achte auf den Unterschied zwischen Person und Vollzeitstelle. Eine Aushilfe an zwei Abenden zählt als eine Person, aber nur als kleiner Teil einer Vollzeitstelle. Vergleiche deshalb immer pro Vollzeitstelle.',
        revenue(
          'de',
          ['Restaurants', 'Fast Food, Eisdielen', 'Cafés und Kneipen', 'Kantinen und Catering', 'Hotels'],
          ['Betriebsart', 'Pro Vollzeitstelle', 'Pro Person'],
          `Niederlande, 2024, ohne MwSt. Eigene Berechnung aus der [CBS-Tabelle 81156ned](${CBS}): Betriebsertrag geteilt durch Arbeitsvolumen und Beschäftigte, einschließlich Inhabern und Leiharbeit.`
        ),
        `Und in Deutschland? 2024 setzte das gesamte Gastgewerbe rund 131 Milliarden Euro um, mit etwa 2,4 Millionen Beschäftigten ([BMEL-Statistik](${BMEL})). Das sind ungefähr 55.000 € pro Person, Hotels eingerechnet, und damit nahe am niederländischen Wert.`
      ],
      [
        'Den eigenen Umsatz pro Vollzeitstelle berechnen',
        'Nimm ein ganzes Jahr, dann gleichen sich starke und schwache Monate aus.',
        {
          steps: [
            ['Jahresumsatz ohne MwSt. nehmen', 'Rechenbeispiel: 600.000 €.'],
            ['Alle Arbeitsstunden zusammenzählen', 'Auch deine eigenen, die der Familie und der Leiharbeit.'],
            [
              'Durch die Stunden einer Vollzeitstelle teilen',
              'Bei 38 Stunden pro Woche sind das 1.976 im Jahr. 12.844 Stunden ergeben 6,5 Stellen.'
            ],
            ['Umsatz durch die Stellen teilen', '600.000 € : 6,5 sind gut 92.000 € pro Vollzeitstelle.']
          ]
        },
        {
          tip: [
            'Geht auch pro Tag',
            'Teile den Tagesumsatz durch die Arbeitsstunden. 4.000 € bei 52 Stunden sind 77 € pro Stunde. Liegt der Montag immer bei der Hälfte, weißt du, wo dein Dienstplan zu voll ist.'
          ]
        }
      ],
      [
        'Personalkosten und Miete in Prozent vom Umsatz',
        'Ein hoher Umsatz pro Stelle hilft wenig, wenn Löhne und Miete alles auffressen. So sieht der Durchschnitt aus.',
        shares(
          'de',
          ['Restaurants', 'Fast Food, Eisdielen', 'Cafés und Kneipen', 'Kantinen und Catering', 'Hotels'],
          ['Betriebsart', 'Personal', 'Räume'],
          'Niederlande, 2024, Anteil am Betriebsertrag (CBS). Räume umfasst Miete, Instandhaltung, Reinigung und Versicherung des Gebäudes. Das Einkommen von Einzelunternehmern steckt nicht in den Personalkosten.'
        ),
        'Die ganze Aufteilung mit Einkauf, Energie und Gewinn steht in [Was kostet ein Restaurant](@post:en/blog/restaurant-costs-and-margins).'
      ],
      [
        'Umsatz pro m² in der Gastronomie: Was ist normal?',
        'Ehrlich gesagt: Eine amtliche Zahl zum Umsatz pro Quadratmeter haben wir nicht gefunden. Was online steht, reicht von einigen Hundert bis zu mehreren Tausend Euro, oft ohne Quelle und ohne Hinweis, ob die Küche mitzählt.\n\nWas geht: von der Miete zurückrechnen. Im Schnitt fließen 8,8 % des Umsatzes in die Räume. Teile deine Raumkosten pro m² und Jahr durch 0,088, dann kennst du den Umsatz, der zu einem durchschnittlichen Restaurant gehört.',
        rent(
          'de',
          ['Raumkosten pro m² im Jahr', 'Umsatz pro m² im Jahr'],
          'Rechenbeispiele, auf hundert Euro gerundet. Zähl alle Flächen mit, auch Küche und Lager.'
        ),
        'Zahlst du 300 € pro m² und machst 2.500 € Umsatz pro m², gehen 12 % in die Räume. Das kann klappen, muss dann aber woanders herkommen.'
      ],
      [
        'Mehr Umsatz pro Mitarbeiter, ohne schneller zu rennen',
        'Die Zahl steigt durch mehr Umsatz oder weniger Stunden. In der Küche liegt der Gewinn oft bei den Stunden.',
        [
          'Verleg Arbeit in ruhige Stunden: Eine gute [Mise-en-place-Liste](@post:en/blog/kitchen-prep-list-template) verhindert Leerlauf und Panik.',
          'Halte die Karte kurz. Jedes zusätzliche Gericht kostet Vorbereitung, Lager und Erklärung.',
          'Lass neue Köche das Rezept selbst öffnen, statt dreimal zu fragen. Siehe [neue Köche einarbeiten](@post:en/blog/onboarding-new-cooks).',
          'Schau zuerst auf deine Preise, dann auf deine Leute: [kostenloser Wareneinsatz-Rechner](@tool:foodcost).'
        ]
      ],
      [
        'Häufige Fragen',
        'Kurze Antworten zum schnellen Nachschlagen.',
        {
          faq: [
            [
              'Wie hoch ist der Umsatz pro Mitarbeiter im Restaurant?',
              'In den Niederlanden 2024 rund 98.000 € pro Vollzeitstelle und 50.000 € pro Person, berechnet aus amtlichen Zahlen. Im deutschen Gastgewerbe insgesamt sind es ungefähr 55.000 € pro Person.'
            ],
            [
              'Wie viel Prozent vom Umsatz dürfen Personalkosten sein?',
              'Eine feste Norm gibt es nicht. Niederländische Restaurants lagen 2024 bei 31,9 %, Fast Food bei 23,2 %. Betrachte sie immer zusammen mit dem Einkauf: Bei Restaurants waren beide zusammen 63 %.'
            ],
            [
              'Wie viel Prozent vom Umsatz darf die Miete sein?',
              'Restaurants gaben 2024 im Schnitt 8,8 % für Räume aus, mit Instandhaltung und Versicherung. Die reine Miete liegt also darunter.'
            ]
          ]
        }
      ]
    ],
    outro: 'Viel entscheidet sich in der Küche. Schau in der [Demo](@demo), was ein Gericht kostet, ohne Konto.'
  },
  es: {
    slug: 'es/blog/facturacion-por-empleado-restaurante',
    title: 'Facturación por empleado en restaurantes: cifras reales',
    desc: 'Un restaurante factura de media 98.000 € por jornada completa (datos oficiales). Compara el tuyo: por empleado, por m², coste de personal y alquiler.',
    h1: 'Facturación por empleado y por m² en restaurantes: ¿cómo vas?',
    lead: '¿Facturas lo suficiente para la gente que tienes? En internet hay referencias de todo tipo, casi nunca con fuente. Aquí tienes medias oficiales y cómo comparar tu negocio en cinco minutos.',
    brief: [
      `Los restaurantes neerlandeses facturaron en 2024 una media de ${n(97800, 'es')} por jornada completa, frente a ${n(80100, 'es')} en 2019.`,
      `Por persona ocupada son ${n(49800, 'es')}, porque muchos trabajan a tiempo parcial.`,
      'No hay una media oficial de facturación por m². Tu alquiler sí te dice el mínimo que necesitas.'
    ],
    sections: [
      [
        'Facturación media por empleado',
        'Ojo con la diferencia entre persona y jornada completa. Un estudiante que trabaja dos noches cuenta como una persona, pero solo como una pequeña parte de una jornada. Compara siempre por jornada completa.',
        revenue(
          'es',
          ['Restaurantes', 'Comida rápida, heladerías', 'Cafés y bares', 'Comedores y catering', 'Hoteles'],
          ['Tipo de negocio', 'Por jornada completa', 'Por persona'],
          `Países Bajos, 2024, sin IVA. Cálculo propio con la [tabla 81156ned del CBS](${CBS}): ingresos de explotación entre volumen de trabajo y personas ocupadas, incluidos propietarios y personal de ETT.`
        ),
        {
          fact: [
            '+22 %',
            'Es lo que creció la facturación por jornada completa en restaurantes entre 2019 y 2024. Una parte son precios más altos en la carta, no más productividad.'
          ]
        }
      ],
      [
        'Calcula tu facturación por jornada completa',
        'Usa un año entero, así se compensan los meses fuertes y flojos.',
        {
          steps: [
            ['Toma la facturación anual sin IVA', 'Ejemplo: 600.000 €.'],
            ['Suma todas las horas trabajadas', 'También las tuyas, las de tu familia y las de ETT.'],
            [
              'Divide entre las horas de una jornada completa',
              'Con 38 horas semanales son 1.976 al año. 12.844 horas son 6,5 jornadas.'
            ],
            [
              'Divide la facturación entre las jornadas',
              '600.000 € : 6,5 son algo más de 92.000 € por jornada completa.'
            ]
          ]
        },
        {
          tip: [
            'También sirve por día',
            'Divide la caja del día entre las horas trabajadas. 4.000 € con 52 horas son 77 € por hora. Si el lunes siempre es la mitad, ya sabes dónde sobra gente en el turno.'
          ]
        }
      ],
      [
        'Personal y alquiler como porcentaje de las ventas',
        'Facturar mucho por persona sirve de poco si sueldos y alquiler se lo comen todo. Este es el reparto medio.',
        shares(
          'es',
          ['Restaurantes', 'Comida rápida, heladerías', 'Cafés y bares', 'Comedores y catering', 'Hoteles'],
          ['Tipo de negocio', 'Personal', 'Local'],
          'Países Bajos, 2024, parte de los ingresos (CBS). Local incluye alquiler, mantenimiento, limpieza y seguro del edificio. Los ingresos de un propietario autónomo no están en personal.'
        ),
        'El reparto completo, con compras, energía y beneficio, está en [cuánto cuesta un restaurante](@post:en/blog/restaurant-costs-and-margins).'
      ],
      [
        'Facturación por m²: ¿qué es normal?',
        'Seamos sinceros: no encontramos una cifra oficial de facturación por metro cuadrado en restaurantes. Lo que circula va de unos cientos a varios miles de euros, a menudo sin fuente y sin aclarar si cuenta la cocina.\n\nLo que sí puedes hacer es calcular desde el alquiler. De media, el 8,8 % de las ventas se va en el local. Divide el coste del local por m² al año entre 0,088 y sabrás qué facturación corresponde a un restaurante medio.',
        rent(
          'es',
          ['Coste del local por m² al año', 'Facturación por m² al año'],
          'Ejemplos de cálculo, redondeados a cien euros. Cuenta todos los metros, también cocina y almacén.'
        ),
        'Si pagas 300 € por m² y facturas 2.500 € por m², el 12 % se va en el local. Puede funcionar, pero tendrá que salir de otra partida.'
      ],
      [
        'Más facturación por empleado sin correr más',
        'La cifra sube con más ventas o con menos horas. En la cocina, la mejora suele estar en las horas.',
        [
          'Pasa trabajo a las horas tranquilas: una buena [lista de mise en place](@post:en/blog/kitchen-prep-list-template) evita huecos y pánico.',
          'Mantén la carta corta. Cada plato de más es preparación, stock y explicaciones.',
          'Que el cocinero nuevo abra la receta en lugar de preguntarla tres veces. Mira [formar a un cocinero nuevo](@post:en/blog/onboarding-new-cooks).',
          'Mira tus precios antes que a tu gente: [calculadora gratuita](@tool:foodcost).'
        ]
      ],
      [
        'Preguntas frecuentes',
        'Respuestas cortas para consultar rápido.',
        {
          faq: [
            [
              '¿Cuánto factura un restaurante por empleado?',
              'En los Países Bajos, unos 98.000 € por jornada completa y 50.000 € por persona en 2024, calculado con datos oficiales. En otros países cambian sueldos, precios y horarios.'
            ],
            [
              '¿Qué porcentaje de las ventas debe costar el personal?',
              'No hay una norma fija. Los restaurantes neerlandeses estaban en el 31,9 % en 2024 y la comida rápida en el 23,2 %. Míralo siempre junto con las compras: en restaurantes, ambos sumaban el 63 %.'
            ],
            [
              '¿Qué porcentaje de las ventas debe ser el alquiler?',
              'Los restaurantes gastaron de media un 8,8 % en el local, con mantenimiento y seguro. El alquiler solo queda, por tanto, por debajo.'
            ]
          ]
        }
      ]
    ],
    outro: 'Mucho se decide en la cocina. Mira en la [demo](@demo) cuánto cuesta un plato, sin cuenta.'
  },
  fr: {
    slug: 'fr/blog/chiffre-affaires-par-salarie-restaurant',
    title: 'Chiffre d’affaires par salarié en restauration : repères',
    desc: 'Un restaurant fait en moyenne 98 000 € par temps plein (données officielles). Compare le tien : par salarié, par m², masse salariale et loyer.',
    h1: 'Chiffre d’affaires par salarié et par m² en restauration',
    lead: 'Fais-tu assez de chiffre pour le nombre de personnes en service ? En ligne, on trouve des repères de toutes sortes, rarement avec une source. Voici des moyennes officielles, et comment y comparer ton établissement en cinq minutes.',
    brief: [
      `En 2024, les restaurants néerlandais ont réalisé en moyenne ${n(97800, 'fr')} par temps plein, contre ${n(80100, 'fr')} en 2019.`,
      `Par personne occupée, c’est ${n(49800, 'fr')}, car beaucoup travaillent à temps partiel.`,
      'Il n’existe pas de moyenne officielle par m². Ton loyer indique en revanche le minimum qu’il te faut.'
    ],
    sections: [
      [
        'Chiffre d’affaires moyen par salarié',
        'Attention à la différence entre une personne et un temps plein. Un étudiant qui travaille deux soirs compte pour une personne, mais pour une petite part de temps plein. Compare toujours par temps plein.',
        revenue(
          'fr',
          ['Restaurants', 'Restauration rapide, glaciers', 'Cafés et bars', 'Cantines et traiteurs', 'Hôtels'],
          ['Type d’établissement', 'Par temps plein', 'Par personne'],
          `Pays-Bas, 2024, hors TVA. Calcul maison à partir du [tableau 81156ned du CBS](${CBS}) : produits d’exploitation divisés par le volume de travail et par les personnes occupées, patrons et intérimaires compris.`
        ),
        {
          fact: [
            '+22 %',
            'C’est la hausse du chiffre d’affaires par temps plein dans les restaurants entre 2019 et 2024. Une partie vient de prix plus élevés, pas d’une meilleure productivité.'
          ]
        }
      ],
      [
        'Calculer ton chiffre d’affaires par temps plein',
        'Prends une année entière : les mois forts et creux s’équilibrent.',
        {
          steps: [
            ['Prends ton chiffre d’affaires annuel hors TVA', 'Exemple : 600 000 €.'],
            [
              'Additionne toutes les heures travaillées',
              'Les tiennes aussi, celles de tes proches et des intérimaires.'
            ],
            [
              'Divise par les heures d’un temps plein',
              'À 38 heures par semaine, cela fait 1 976 heures par an. 12 844 heures donnent 6,5 temps pleins.'
            ],
            ['Divise le chiffre par les temps pleins', '600 000 € : 6,5 font un peu plus de 92 000 € par temps plein.']
          ]
        },
        {
          tip: [
            'Cela marche aussi par jour',
            'Divise la recette du jour par les heures travaillées. 4 000 € pour 52 heures font 77 € de l’heure. Si le lundi est toujours à la moitié, tu sais où ton planning est trop chargé.'
          ]
        }
      ],
      [
        'Personnel et loyer en pourcentage du chiffre d’affaires',
        'Un bon chiffre par salarié ne sert à rien si salaires et loyer absorbent tout. Voici la répartition moyenne.',
        shares(
          'fr',
          ['Restaurants', 'Restauration rapide, glaciers', 'Cafés et bars', 'Cantines et traiteurs', 'Hôtels'],
          ['Type d’établissement', 'Personnel', 'Locaux'],
          'Pays-Bas, 2024, part des produits d’exploitation (CBS). Locaux comprend loyer, entretien, nettoyage et assurance du bâtiment. Le revenu d’un patron en entreprise individuelle n’est pas dans le personnel.'
        ),
        'La répartition complète, avec achats, énergie et résultat, est dans [ce que coûte un restaurant](@post:en/blog/restaurant-costs-and-margins).'
      ],
      [
        'Chiffre d’affaires par m² : qu’est-ce qui est normal ?',
        'Soyons honnêtes : nous n’avons pas trouvé de chiffre officiel par mètre carré pour les restaurants. Ce qui circule va de quelques centaines à plusieurs milliers d’euros, souvent sans source et sans préciser si la cuisine compte.\n\nCe que tu peux faire : partir du loyer. En moyenne, 8,8 % du chiffre d’affaires va aux locaux. Divise tes frais de locaux par m² et par an par 0,088 et tu obtiens le chiffre qui correspond à un restaurant moyen.',
        rent(
          'fr',
          ['Frais de locaux par m² et par an', 'Chiffre d’affaires par m² et par an'],
          'Exemples de calcul, arrondis à cent euros. Compte tous les mètres, cuisine et réserve comprises.'
        ),
        'Si tu paies 300 € par m² et réalises 2 500 € par m², 12 % part dans les locaux. C’est possible, mais il faut alors le trouver ailleurs.'
      ],
      [
        'Plus de chiffre par salarié sans courir plus vite',
        'Le résultat monte avec plus de ventes ou moins d’heures. En cuisine, le gain se trouve souvent dans les heures.',
        [
          'Déplace le travail vers les heures calmes : une bonne [liste de mise en place](@post:en/blog/kitchen-prep-list-template) évite les creux et la panique.',
          'Garde une carte courte. Chaque plat de plus, c’est de la préparation, du stock et des explications.',
          'Laisse le nouveau cuisinier ouvrir la recette au lieu de la demander trois fois. Voir [former un nouveau cuisinier](@post:en/blog/onboarding-new-cooks).',
          'Regarde tes prix avant de regarder ton équipe : [calculateur gratuit](@tool:foodcost).'
        ]
      ],
      [
        'Questions fréquentes',
        'Des réponses courtes, faciles à retrouver.',
        {
          faq: [
            [
              'Quel est le chiffre d’affaires par salarié d’un restaurant ?',
              'Aux Pays-Bas, environ 98 000 € par temps plein et 50 000 € par personne en 2024, calculés à partir de données officielles. Ailleurs, salaires, prix et horaires diffèrent.'
            ],
            [
              'Quelle part du chiffre d’affaires pour le personnel ?',
              'Il n’y a pas de norme fixe. Les restaurants néerlandais étaient à 31,9 % en 2024, la restauration rapide à 23,2 %. Regarde toujours avec les achats : pour les restaurants, les deux faisaient 63 %.'
            ],
            [
              'Quelle part du chiffre d’affaires pour le loyer ?',
              'Les restaurants ont consacré en moyenne 8,8 % aux locaux, entretien et assurance compris. Le loyer seul est donc en dessous.'
            ]
          ]
        }
      ]
    ],
    outro: 'Beaucoup se joue en cuisine. Vois dans la [démo](@demo) ce que coûte un plat, sans compte.'
  }
};
