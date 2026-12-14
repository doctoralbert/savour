// Blog: recepten omrekenen met de omrekenfactor, rekenvoorbeelden en een omrekentabel voor eenheden (2026-11-30), in
// vijf talen. Geïnspireerd door het onderwerp van "Recipe scaling conversions 101" van meez, in eigen woorden en met
// eigen voorbeelden; geen cijfers of percentages van hen overgenomen. Aanvulling op "Recepten opschalen zonder fouten"
// (waar het misgaat): dit artikel is de rekenkant, met een tabel om te bewaren.
// De omrekeningen in de tabel zijn de vaste waarden waarmee Savour zelf rekent (js/features/scale.js, UNIT_DEFS):
// tl 5 ml, el 15 ml, cup 240 ml, fl oz 30 ml, oz 28,35 g, lb 453,6 g. Alle receptgetallen zijn rekenvoorbeelden.
// Live op 15 december 2026 (één artikel per dag; 14 december werd het blog over de rondleiding). Bijgewerkt naar de huidige opmaak:
// "Omrekenen in Savour" nu met stappen (post-steps) en het scherm Omrekenen (assets/app/meer-omrekenen-*.jpg), en
// klopt met js/features/scale.js (RECIPE_FACTORS ½× 1× 2× 5× 10×, eigen factor, Omrekenen op opbrengst of Ik heb,
// eigen batchknoppen met Pro of per keukenteam, nette eenheden en breuken).

const KEY = 'en/blog/recipe-scaling-conversion-chart';

// Rekenvoorbeeld crème anglaise 8 → 60 couverts: factor 7,5. 500 ml melk → 3,75 l; 120 g eigeel → 900 g;
// 100 g suiker → 750 g; 1 vanillestokje → 7,5 (afronden en proeven). Asperges: 1 kg voor 4, je hebt 3,5 kg → 3,5×, 14.
// Kleiner: 2 l fond → 500 ml = 0,25×.

export const SCALE_POST = {
  id: 'omrekenen',
  date: '2026-12-15',
  photo: 'gidsOmrekenen',
  rich: true,
  nl: {
    slug: 'blog/recepten-omrekenen-omrekentabel',
    title: 'Recepten omrekenen: omrekenfactor, voorbeelden en omrekentabel',
    desc: 'Zo reken je een recept om naar meer of minder couverts: de omrekenfactor in één formule, rekenvoorbeelden uit de keuken, een omrekentabel voor tl, el, cups, oz en pond, en wat je beter proeft dan vermenigvuldigt.',
    h1: 'Recepten omrekenen: de omrekenfactor en een omrekentabel',
    lead: 'Van 8 naar 60 couverts, of van een grote fond naar een kleine proefbatch: omrekenen is één deling en daarna vermenigvuldigen. Hier staat hoe, met voorbeelden en een tabel om te bewaren.',
    brief: [
      'Omrekenfactor = gewenste opbrengst ÷ opbrengst van het recept.',
      'Vermenigvuldig elk ingrediënt met die factor, ook als hij kleiner is dan 1.',
      'Reken in gram en milliliter, en proef bij zout, kruiden, gelatine en rijsmiddel.'
    ],
    sections: [
      [
        'De omrekenfactor',
        'Alles begint bij één getal: de omrekenfactor. Deel wat je nodig hebt door wat het recept maakt. Met die factor vermenigvuldig je elk ingrediënt.',
        {
          example: [
            'Formule',
            [
              'Omrekenfactor = **gewenste opbrengst ÷ opbrengst van het recept**',
              'Nieuwe hoeveelheid = **oude hoeveelheid × omrekenfactor**'
            ]
          ]
        },
        {
          tip: [
            'Zonder opbrengst geen factor',
            'Staat er bij een recept niet voor hoeveel het is (4 personen, 1,5 liter, 40 stuks), dan kun je niet goed omrekenen. Zet de opbrengst er altijd bij, ook bij basisrecepten.'
          ]
        }
      ],
      [
        'Rekenvoorbeeld: van 8 naar 60 couverts',
        'Een crème anglaise voor 8 couverts moet voor een groep van 60. De factor is 60 ÷ 8 = 7,5.',
        {
          head: ['Ingrediënt', 'Recept (8 couverts)', '× 7,5', 'Nieuw (60 couverts)'],
          rows: [
            ['Melk', '500 ml', '× 7,5', '3,75 l'],
            ['Eigeel', '120 g', '× 7,5', '900 g'],
            ['Suiker', '100 g', '× 7,5', '750 g'],
            ['Vanillestokje', '1', '× 7,5', '7 à 8, proeven']
          ],
          note: 'Rekenvoorbeeld. Bij hele stuks rond je af en proef je.'
        }
      ],
      [
        'Rekenen vanuit wat je hebt',
        'Soms is niet het aantal gasten de vraag, maar wat er binnenkomt. Het recept vraagt 1 kg asperges voor 4 personen en de leverancier brengt 3,5 kg. Deel wat je hebt door wat het recept vraagt: 3,5 ÷ 1 = 3,5. Alles gaat keer 3,5, en je kookt voor 14 personen.'
      ],
      [
        'Kleiner maken',
        'Omlaag werkt precies hetzelfde, alleen is de factor kleiner dan 1. Van een recept voor 2 liter fond wil je 500 ml om te testen: 0,5 ÷ 2 = 0,25. Elk ingrediënt gaat keer 0,25, oftewel gedeeld door 4.',
        {
          head: ['Je wilt', 'Factor'],
          rows: [
            ['de helft', '0,5'],
            ['een derde', '0,33'],
            ['een kwart', '0,25'],
            ['driekwart', '0,75']
          ]
        }
      ],
      [
        'Omrekentabel voor eenheden',
        'Recepten uit Engelse of Amerikaanse bronnen staan vaak in cups, ounces en ponden. Reken die eerst om naar gram en milliliter, dan klopt de rest vanzelf.',
        {
          head: ['Van', 'Naar', 'Reken'],
          rows: [
            ['1 theelepel (tl, tsp)', 'milliliter', '5 ml'],
            ['1 eetlepel (el, tbsp)', 'theelepels', '3 tl = 15 ml'],
            ['1 cup', 'milliliter', '240 ml (16 el)'],
            ['1 fluid ounce (fl oz)', 'milliliter', '± 30 ml'],
            ['1 ounce (oz)', 'gram', '28,35 g'],
            ['1 pound (lb)', 'gram', '453,6 g (16 oz)'],
            ['1 kilogram', 'gram', '1.000 g'],
            ['1 liter', 'milliliter', '1.000 ml = 10 dl = 100 cl']
          ],
          note: 'Een Amerikaanse cup is precies 236,6 ml; in de keuken en in Savour rekenen we met 240 ml. Een cup bloem of suiker weegt per product anders: weeg die liever.'
        }
      ],
      [
        'Waarom gewicht beter werkt dan volume',
        'Een lepel of cup is nooit twee keer hetzelfde gevuld: losgeschept, aangedrukt of afgestreken. Op de weegschaal weegt 250 gram altijd 250 gram, en 250 gram keer 7,5 is gewoon 1.875 gram. Hoe groter de batch, hoe meer dat uitmaakt. Werk daarom in gram en milliliter, en zet oude recepten in cups en lepels één keer goed om.'
      ],
      [
        'Wat je niet blind vermenigvuldigt',
        'De rekensom klopt altijd, maar een grote pan gedraagt zich anders dan een kleine. Proef en test vooral bij:',
        [
          'zout, peper en specerijen: begin wat lager en breng op smaak;',
          'gelatine, agar en andere bindmiddelen: maak eerst een kleine proef op de nieuwe hoeveelheid;',
          'rijsmiddelen zoals bakpoeder en gist: test een grote batch voordat je erop vertrouwt;',
          'kook- en baktijden: een grotere hoeveelheid is niet even snel gaar, kijk naar de kerntemperatuur en de structuur;',
          'pannen en bakvormen: liever twee normale vormen dan één die te vol staat.'
        ],
        {
          tip: [
            'Schrijf het op',
            'Heb je een grote batch eenmaal goed gekregen, zet dan in het recept wat je hebt aangepast. Zo hoeft de volgende kok het niet opnieuw uit te zoeken.'
          ]
        }
      ],
      [
        'Omrekenen in Savour',
        'In Savour hoef je de som niet zelf te maken. Het originele recept verandert nooit: je rekent op het scherm om, en met Origineel staat alles weer terug. Waar het in de praktijk misgaat, lees je in [Recepten opschalen zonder fouten](/blog/recepten-opschalen-zonder-fouten). Of [open de demo](/?demo=1) en probeer het zelf.',
        {
          steps: [
            [
              'Snelknoppen',
              'Tik onder het recept op ½×, 1×, 2×, 5× of 10×, of typ je eigen factor in het vakje ernaast, bijvoorbeeld 7,5.'
            ],
            [
              'Op opbrengst of op wat je hebt',
              'Tik op Omrekenen voor meer. Vul de opbrengst in die je nodig hebt, zoals 60 couverts, of kies bij Ik heb een ingrediënt en hoeveel je ervan hebt, zoals 3,5 kg asperges.'
            ],
            [
              'Handige eenheden',
              'Na het omrekenen kiest Savour een eenheid die je kunt afwegen: 0,25 kg wordt 250 g en 20 tl wordt 6 ⅔ el. Naar smaak en een snufje blijven staan zoals ze staan.'
            ],
            [
              'Eigen knoppen en printen',
              'Met Savour Pro, of in je keukenteam, maak je eigen knoppen: een factor of een vaste hoeveelheid, zoals 5 kg voor je vaste batch. Print je het omgerekende recept, dan staan precies die hoeveelheden op papier.'
            ]
          ]
        },
        {
          shot: '/assets/app/meer-omrekenen-nl.jpg',
          alt: 'Het venster Omrekenen in Savour met factor, opbrengst en Ik heb',
          caption: 'Omrekenen op een factor, op de opbrengst of op wat je hebt van één ingrediënt.'
        }
      ],
      [
        'Veelgestelde vragen',
        'Kort antwoord op wat koks het vaakst vragen.',
        {
          faq: [
            [
              'Hoe reken ik een recept om naar meer personen?',
              'Deel het aantal personen dat je nodig hebt door het aantal in het recept. Vermenigvuldig elk ingrediënt met die uitkomst.'
            ],
            [
              'Hoe maak ik een recept kleiner?',
              'Op dezelfde manier: de factor is dan kleiner dan 1. Voor de helft is dat 0,5, voor een kwart 0,25.'
            ],
            [
              'Hoeveel milliliter is een cup?',
              'Een Amerikaanse cup is 236,6 ml. In de keuken rekenen we meestal met 240 ml; Savour doet dat ook.'
            ],
            ['Hoeveel gram is een ounce?', 'Een ounce is 28,35 gram. Een pound (lb) is 16 ounces, 453,6 gram.'],
            [
              'Kan ik zout en specerijen gewoon mee vermenigvuldigen?',
              'Reken ze mee, maar begin bij een grote batch wat lager en breng op smaak. Proeven gaat voor de rekensom.'
            ]
          ]
        }
      ]
    ],
    outro:
      'De receptgetallen in dit artikel zijn rekenvoorbeelden. Reken met je eigen recepten, en proef altijd voordat je een grote batch uitgeeft.'
  },
  en: {
    slug: KEY,
    title: 'Recipe scaling: conversion factor, examples and a conversion chart',
    desc: 'How to scale a recipe up or down: the conversion factor in one formula, kitchen examples, a conversion chart for teaspoons, tablespoons, cups, ounces and pounds, and what to taste rather than multiply.',
    h1: 'Recipe scaling: the conversion factor and a conversion chart',
    lead: 'From 8 to 60 covers, or from a big stock down to a small test batch: scaling is one division and then multiplying. Here is how, with examples and a chart to keep.',
    brief: [
      'Conversion factor = the yield you need ÷ the yield of the recipe.',
      'Multiply every ingredient by that factor, also when it is below 1.',
      'Work in grams and millilitres, and taste for salt, spices, gelatine and raising agents.'
    ],
    sections: [
      [
        'The conversion factor',
        'It all starts with one number: the conversion factor. Divide what you need by what the recipe makes. Multiply every ingredient by that factor.',
        {
          example: [
            'Formula',
            [
              'Conversion factor = **yield you need ÷ yield of the recipe**',
              'New quantity = **old quantity × conversion factor**'
            ]
          ]
        },
        {
          tip: [
            'No yield, no factor',
            'If a recipe does not say what it makes (4 people, 1.5 litres, 40 pieces), you cannot scale it properly. Always write the yield down, also for base recipes.'
          ]
        }
      ],
      [
        'Example: from 8 to 60 covers',
        'A crème anglaise for 8 covers has to go to a group of 60. The factor is 60 ÷ 8 = 7.5.',
        {
          head: ['Ingredient', 'Recipe (8 covers)', '× 7.5', 'New (60 covers)'],
          rows: [
            ['Milk', '500 ml', '× 7.5', '3.75 l'],
            ['Egg yolk', '120 g', '× 7.5', '900 g'],
            ['Sugar', '100 g', '× 7.5', '750 g'],
            ['Vanilla pod', '1', '× 7.5', '7 or 8, taste']
          ],
          note: 'Worked example. For whole pieces you round and taste.'
        }
      ],
      [
        'Scaling from what you have',
        'Sometimes the question is not the number of guests but what came in. The recipe asks for 1 kg of asparagus for 4 people and the supplier brings 3.5 kg. Divide what you have by what the recipe asks: 3.5 ÷ 1 = 3.5. Everything goes times 3.5, and you cook for 14.'
      ],
      [
        'Scaling down',
        'Down works exactly the same, the factor is just below 1. From a recipe for 2 litres of stock you want 500 ml to test: 0.5 ÷ 2 = 0.25. Every ingredient goes times 0.25, in other words divided by 4.',
        {
          head: ['You want', 'Factor'],
          rows: [
            ['half', '0.5'],
            ['a third', '0.33'],
            ['a quarter', '0.25'],
            ['three quarters', '0.75']
          ]
        }
      ],
      [
        'Conversion chart for units',
        'Recipes from American sources often use cups, ounces and pounds. Convert them to grams and millilitres first, and the rest follows.',
        {
          head: ['From', 'To', 'Equals'],
          rows: [
            ['1 teaspoon (tsp)', 'millilitres', '5 ml'],
            ['1 tablespoon (tbsp)', 'teaspoons', '3 tsp = 15 ml'],
            ['1 cup', 'millilitres', '240 ml (16 tbsp)'],
            ['1 fluid ounce (fl oz)', 'millilitres', 'about 30 ml'],
            ['1 ounce (oz)', 'grams', '28.35 g'],
            ['1 pound (lb)', 'grams', '453.6 g (16 oz)'],
            ['1 kilogram', 'grams', '1,000 g'],
            ['1 litre', 'millilitres', '1,000 ml = 10 dl = 100 cl']
          ],
          note: 'A US cup is exactly 236.6 ml; in the kitchen and in Savour we work with 240 ml. A cup of flour or sugar weighs differently per product: better to weigh it.'
        }
      ],
      [
        'Why weight works better than volume',
        'A spoon or cup is never filled the same way twice: loose, packed or levelled. On the scale, 250 grams is always 250 grams, and 250 grams times 7.5 is simply 1,875 grams. The bigger the batch, the more that matters. So work in grams and millilitres, and convert old recipes in cups and spoons once, properly.'
      ],
      [
        'What not to multiply blindly',
        'The maths is always right, but a big pot behaves differently from a small one. Taste and test, especially for:',
        [
          'salt, pepper and spices: start a little lower and adjust to taste;',
          'gelatine, agar and other setting agents: make a small test at the new quantity first;',
          'raising agents such as baking powder and yeast: test a big batch before you rely on it;',
          'cooking and baking times: a larger quantity does not cook as fast, go by core temperature and texture;',
          'pans and tins: two normal tins rather than one that is overfilled.'
        ],
        {
          tip: [
            'Write it down',
            'Once you have a big batch right, note in the recipe what you changed. Then the next cook does not have to work it out again.'
          ]
        }
      ],
      [
        'Scaling in Savour',
        'In Savour you do not have to do the maths yourself. The original recipe never changes: you scale on screen, and Original puts everything back. Where it goes wrong in practice, read [Scaling recipes without calculation errors](/en/blog/scaling-recipes-without-errors). Or [open the demo](/en?demo=1) and try it yourself.',
        {
          steps: [
            [
              'Quick buttons',
              'Below the recipe, tap ½×, 1×, 2×, 5× or 10×, or type your own factor in the box next to them, for example 7.5.'
            ],
            [
              'By yield or by what you have',
              'Tap Convert for more. Enter the yield you need, such as 60 covers, or choose an ingredient under I have and how much of it you have, such as 3.5 kg of asparagus.'
            ],
            [
              'Sensible units',
              'After scaling, Savour picks a unit you can weigh out: 0.25 kg becomes 250 g and 24 tbsp becomes 1 ½ cups. To taste and a pinch stay as they are.'
            ],
            [
              'Your own buttons and printing',
              'With Savour Pro, or in your kitchen team, you make your own buttons: a factor or a fixed quantity, such as 5 kg for your usual batch. Print the scaled recipe and exactly those quantities are on paper.'
            ]
          ]
        },
        {
          shot: '/assets/app/meer-omrekenen-en.jpg',
          alt: 'The Convert window in Savour with factor, yield and I have',
          caption: 'Scale by a factor, by yield or by what you have of one ingredient.'
        }
      ],
      [
        'Frequently asked questions',
        'Short answers to what chefs ask most.',
        {
          faq: [
            [
              'How do I scale a recipe for more people?',
              'Divide the number of people you need by the number in the recipe. Multiply every ingredient by the result.'
            ],
            [
              'How do I make a recipe smaller?',
              'The same way: the factor is then below 1. For half it is 0.5, for a quarter 0.25.'
            ],
            [
              'How many millilitres is a cup?',
              'A US cup is 236.6 ml. In the kitchen we usually work with 240 ml; so does Savour.'
            ],
            ['How many grams is an ounce?', 'An ounce is 28.35 grams. A pound (lb) is 16 ounces, 453.6 grams.'],
            [
              'Can I simply multiply salt and spices?',
              'Scale them, but for a big batch start a little lower and adjust to taste. Tasting comes before the maths.'
            ]
          ]
        }
      ]
    ],
    outro:
      'The recipe figures in this article are worked examples. Use your own recipes, and always taste before you send out a big batch.'
  }
};

export const SCALE_POST_DE = {
  [KEY]: {
    slug: 'de/blog/rezepte-umrechnen-umrechnungstabelle',
    title: 'Rezepte umrechnen: Umrechnungsfaktor, Beispiele und Umrechnungstabelle',
    desc: 'So rechnest du ein Rezept auf mehr oder weniger Gedecke um: der Umrechnungsfaktor in einer Formel, Beispiele aus der Küche, eine Umrechnungstabelle für TL, EL, Cups, Unzen und Pfund und was du besser abschmeckst als multiplizierst.',
    h1: 'Rezepte umrechnen: der Umrechnungsfaktor und eine Umrechnungstabelle',
    lead: 'Von 8 auf 60 Gedecke oder vom großen Fond zur kleinen Probecharge: Umrechnen ist eine Division und danach Multiplizieren. Hier steht, wie es geht, mit Beispielen und einer Tabelle zum Aufheben.',
    brief: [
      'Umrechnungsfaktor = gewünschte Menge ÷ Ausbeute des Rezepts.',
      'Multipliziere jede Zutat mit diesem Faktor, auch wenn er kleiner als 1 ist.',
      'Rechne in Gramm und Milliliter und schmecke bei Salz, Gewürzen, Gelatine und Triebmitteln ab.'
    ],
    sections: [
      [
        'Der Umrechnungsfaktor',
        'Alles beginnt mit einer Zahl: dem Umrechnungsfaktor. Teile, was du brauchst, durch das, was das Rezept ergibt. Mit diesem Faktor multiplizierst du jede Zutat.',
        {
          example: [
            'Formel',
            [
              'Umrechnungsfaktor = **gewünschte Menge ÷ Ausbeute des Rezepts**',
              'Neue Menge = **alte Menge × Umrechnungsfaktor**'
            ]
          ]
        },
        {
          tip: [
            'Ohne Ausbeute kein Faktor',
            'Steht bei einem Rezept nicht, wofür es reicht (4 Personen, 1,5 Liter, 40 Stück), kannst du es nicht sauber umrechnen. Schreib die Ausbeute immer dazu, auch bei Grundrezepten.'
          ]
        }
      ],
      [
        'Rechenbeispiel: von 8 auf 60 Gedecke',
        'Eine Crème anglaise für 8 Gedecke soll für eine Gruppe von 60 reichen. Der Faktor ist 60 ÷ 8 = 7,5.',
        {
          head: ['Zutat', 'Rezept (8 Gedecke)', '× 7,5', 'Neu (60 Gedecke)'],
          rows: [
            ['Milch', '500 ml', '× 7,5', '3,75 l'],
            ['Eigelb', '120 g', '× 7,5', '900 g'],
            ['Zucker', '100 g', '× 7,5', '750 g'],
            ['Vanilleschote', '1', '× 7,5', '7 bis 8, abschmecken']
          ],
          note: 'Rechenbeispiel. Bei ganzen Stücken rundest du und schmeckst ab.'
        }
      ],
      [
        'Rechnen mit dem, was da ist',
        'Manchmal ist nicht die Zahl der Gäste die Frage, sondern was geliefert wurde. Das Rezept verlangt 1 kg Spargel für 4 Personen, der Lieferant bringt 3,5 kg. Teile, was du hast, durch das, was das Rezept verlangt: 3,5 ÷ 1 = 3,5. Alles mal 3,5, und du kochst für 14 Personen.'
      ],
      [
        'Kleiner machen',
        'Nach unten geht es genauso, nur ist der Faktor kleiner als 1. Von einem Rezept für 2 Liter Fond willst du 500 ml zum Testen: 0,5 ÷ 2 = 0,25. Jede Zutat mal 0,25, also geteilt durch 4.',
        {
          head: ['Du willst', 'Faktor'],
          rows: [
            ['die Hälfte', '0,5'],
            ['ein Drittel', '0,33'],
            ['ein Viertel', '0,25'],
            ['drei Viertel', '0,75']
          ]
        }
      ],
      [
        'Umrechnungstabelle für Einheiten',
        'Rezepte aus amerikanischen Quellen stehen oft in Cups, Unzen und Pfund. Rechne sie zuerst in Gramm und Milliliter um, dann stimmt der Rest von selbst.',
        {
          head: ['Von', 'Nach', 'Ergibt'],
          rows: [
            ['1 Teelöffel (TL, tsp)', 'Milliliter', '5 ml'],
            ['1 Esslöffel (EL, tbsp)', 'Teelöffel', '3 TL = 15 ml'],
            ['1 Cup', 'Milliliter', '240 ml (16 EL)'],
            ['1 Flüssigunze (fl oz)', 'Milliliter', 'etwa 30 ml'],
            ['1 Unze (oz)', 'Gramm', '28,35 g'],
            ['1 Pfund (lb, US)', 'Gramm', '453,6 g (16 oz)'],
            ['1 Kilogramm', 'Gramm', '1.000 g'],
            ['1 Liter', 'Milliliter', '1.000 ml = 10 dl = 100 cl']
          ],
          note: 'Ein US-Cup hat genau 236,6 ml; in der Küche und in Savour rechnen wir mit 240 ml. Ein Cup Mehl oder Zucker wiegt je nach Produkt anders: lieber wiegen. Das amerikanische Pfund (lb) ist nicht das deutsche Pfund von 500 g.'
        }
      ],
      [
        'Warum Gewicht besser ist als Volumen',
        'Ein Löffel oder Cup ist nie zweimal gleich gefüllt: locker, angedrückt oder abgestrichen. Auf der Waage sind 250 Gramm immer 250 Gramm, und 250 Gramm mal 7,5 sind einfach 1.875 Gramm. Je größer die Charge, desto mehr zählt das. Arbeite deshalb in Gramm und Milliliter und rechne alte Rezepte in Cups und Löffeln einmal sauber um.'
      ],
      [
        'Was du nicht blind multiplizierst',
        'Die Rechnung stimmt immer, aber ein großer Topf verhält sich anders als ein kleiner. Abschmecken und testen vor allem bei:',
        [
          'Salz, Pfeffer und Gewürzen: etwas niedriger anfangen und abschmecken;',
          'Gelatine, Agar und anderen Bindemitteln: zuerst eine kleine Probe in der neuen Menge;',
          'Triebmitteln wie Backpulver und Hefe: eine große Charge testen, bevor du dich darauf verlässt;',
          'Koch- und Backzeiten: eine größere Menge gart nicht gleich schnell, achte auf Kerntemperatur und Struktur;',
          'Töpfen und Backformen: lieber zwei normale Formen als eine zu volle.'
        ],
        {
          tip: [
            'Schreib es auf',
            'Hast du eine große Charge einmal richtig hinbekommen, notiere im Rezept, was du angepasst hast. Dann muss der nächste Koch es nicht neu herausfinden.'
          ]
        }
      ],
      [
        'Umrechnen in Savour',
        'In Savour musst du nicht selbst rechnen. Das Originalrezept ändert sich nie: Du rechnest auf dem Bildschirm um, und mit Original ist alles wieder wie vorher. Wo es in der Praxis schiefgeht, liest du in [Rezepte hochrechnen ohne Fehler](/de/blog/rezepte-hochrechnen-ohne-fehler). Oder [öffne die Demo](/de?demo=1) und probier es selbst.',
        {
          steps: [
            [
              'Schnelltasten',
              'Tippe unter dem Rezept auf ½×, 1×, 2×, 5× oder 10×, oder gib deinen eigenen Faktor in das Feld daneben ein, zum Beispiel 7,5.'
            ],
            [
              'Nach Ausbeute oder nach dem, was da ist',
              'Tippe auf Umrechnen für mehr. Trag die Menge ein, die du brauchst, etwa 60 Gedecke, oder wähle bei Ich habe eine Zutat und wie viel du davon hast, etwa 3,5 kg Spargel.'
            ],
            [
              'Passende Einheiten',
              'Nach dem Umrechnen wählt Savour eine Einheit, die du abwiegen kannst: 0,25 kg wird 250 g. Nach Geschmack und eine Prise bleiben, wie sie sind.'
            ],
            [
              'Eigene Tasten und Drucken',
              'Mit Savour Pro, oder in deinem Küchenteam, legst du eigene Tasten an: einen Faktor oder eine feste Menge, etwa 5 kg für deine übliche Charge. Druckst du das umgerechnete Rezept, stehen genau diese Mengen auf dem Papier.'
            ]
          ]
        },
        {
          shot: '/assets/app/meer-omrekenen-de.jpg',
          alt: 'Das Fenster Umrechnen in Savour mit Faktor, Ausbeute und Ich habe',
          caption: 'Umrechnen nach Faktor, nach Ausbeute oder nach dem, was du von einer Zutat hast.'
        }
      ],
      [
        'Häufige Fragen',
        'Kurze Antworten auf das, was Köche am häufigsten fragen.',
        {
          faq: [
            [
              'Wie rechne ich ein Rezept auf mehr Personen um?',
              'Teile die Zahl der Personen, die du brauchst, durch die Zahl im Rezept. Multipliziere jede Zutat mit dem Ergebnis.'
            ],
            [
              'Wie mache ich ein Rezept kleiner?',
              'Genauso: Der Faktor ist dann kleiner als 1. Für die Hälfte ist das 0,5, für ein Viertel 0,25.'
            ],
            [
              'Wie viele Milliliter hat ein Cup?',
              'Ein US-Cup hat 236,6 ml. In der Küche rechnen wir meist mit 240 ml; Savour auch.'
            ],
            [
              'Wie viel Gramm hat eine Unze?',
              'Eine Unze hat 28,35 Gramm. Ein amerikanisches Pfund (lb) hat 16 Unzen, 453,6 Gramm.'
            ],
            [
              'Kann ich Salz und Gewürze einfach mitmultiplizieren?',
              'Rechne sie mit, aber fang bei einer großen Charge etwas niedriger an und schmecke ab. Abschmecken geht vor die Rechnung.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Die Rezeptzahlen in diesem Artikel sind Rechenbeispiele. Rechne mit deinen eigenen Rezepten und schmecke immer ab, bevor eine große Charge rausgeht.'
  }
};

export const SCALE_POST_ES = {
  [KEY]: {
    slug: 'es/blog/convertir-recetas-tabla-de-conversion',
    title: 'Escalar recetas: factor de conversión, ejemplos y tabla de conversión',
    desc: 'Cómo escalar una receta a más o menos cubiertos: el factor de conversión en una fórmula, ejemplos de cocina, una tabla de conversión para cucharaditas, cucharadas, cups, onzas y libras, y qué conviene probar en lugar de multiplicar.',
    h1: 'Escalar recetas: el factor de conversión y una tabla de conversión',
    lead: 'De 8 a 60 cubiertos, o de un fondo grande a una pequeña tanda de prueba: escalar es una división y después multiplicar. Aquí tienes cómo, con ejemplos y una tabla para guardar.',
    brief: [
      'Factor de conversión = rendimiento que necesitas ÷ rendimiento de la receta.',
      'Multiplica cada ingrediente por ese factor, también cuando es menor que 1.',
      'Trabaja en gramos y mililitros, y prueba la sal, las especias, la gelatina y los gasificantes.'
    ],
    sections: [
      [
        'El factor de conversión',
        'Todo empieza con un número: el factor de conversión. Divide lo que necesitas entre lo que da la receta. Multiplica cada ingrediente por ese factor.',
        {
          example: [
            'Fórmula',
            [
              'Factor de conversión = **rendimiento que necesitas ÷ rendimiento de la receta**',
              'Nueva cantidad = **cantidad original × factor de conversión**'
            ]
          ]
        },
        {
          tip: [
            'Sin rendimiento no hay factor',
            'Si una receta no dice para cuánto es (4 personas, 1,5 litros, 40 unidades), no puedes escalarla bien. Anota siempre el rendimiento, también en las elaboraciones base.'
          ]
        }
      ],
      [
        'Ejemplo: de 8 a 60 cubiertos',
        'Una crema inglesa para 8 cubiertos tiene que llegar a un grupo de 60. El factor es 60 ÷ 8 = 7,5.',
        {
          head: ['Ingrediente', 'Receta (8 cubiertos)', '× 7,5', 'Nueva (60 cubiertos)'],
          rows: [
            ['Leche', '500 ml', '× 7,5', '3,75 l'],
            ['Yema', '120 g', '× 7,5', '900 g'],
            ['Azúcar', '100 g', '× 7,5', '750 g'],
            ['Vaina de vainilla', '1', '× 7,5', '7 u 8, probar']
          ],
          note: 'Ejemplo de cálculo. Con piezas enteras redondeas y pruebas.'
        }
      ],
      [
        'Calcular a partir de lo que tienes',
        'A veces la pregunta no es el número de comensales, sino lo que ha llegado. La receta pide 1 kg de espárragos para 4 personas y el proveedor trae 3,5 kg. Divide lo que tienes entre lo que pide la receta: 3,5 ÷ 1 = 3,5. Todo por 3,5, y cocinas para 14 personas.'
      ],
      [
        'Reducir una receta',
        'Hacia abajo funciona igual, solo que el factor es menor que 1. De una receta de 2 litros de fondo quieres 500 ml para probar: 0,5 ÷ 2 = 0,25. Cada ingrediente por 0,25, es decir, dividido entre 4.',
        {
          head: ['Quieres', 'Factor'],
          rows: [
            ['la mitad', '0,5'],
            ['un tercio', '0,33'],
            ['un cuarto', '0,25'],
            ['tres cuartos', '0,75']
          ]
        }
      ],
      [
        'Tabla de conversión de unidades',
        'Las recetas de fuentes estadounidenses suelen usar cups, onzas y libras. Pásalas primero a gramos y mililitros, y el resto sale solo.',
        {
          head: ['De', 'A', 'Equivale'],
          rows: [
            ['1 cucharadita (tsp)', 'mililitros', '5 ml'],
            ['1 cucharada (tbsp)', 'cucharaditas', '3 cucharaditas = 15 ml'],
            ['1 cup', 'mililitros', '240 ml (16 cucharadas)'],
            ['1 onza líquida (fl oz)', 'mililitros', 'unos 30 ml'],
            ['1 onza (oz)', 'gramos', '28,35 g'],
            ['1 libra (lb)', 'gramos', '453,6 g (16 oz)'],
            ['1 kilogramo', 'gramos', '1.000 g'],
            ['1 litro', 'mililitros', '1.000 ml = 10 dl = 100 cl']
          ],
          note: 'Una cup estadounidense tiene exactamente 236,6 ml; en cocina y en Savour trabajamos con 240 ml. Una cup de harina o azúcar pesa distinto según el producto: mejor pesarla.'
        }
      ],
      [
        'Por qué el peso funciona mejor que el volumen',
        'Una cuchara o una cup nunca se llenan igual dos veces: suelta, apretada o enrasada. En la báscula, 250 gramos son siempre 250 gramos, y 250 gramos por 7,5 son simplemente 1.875 gramos. Cuanto mayor la tanda, más importa. Trabaja en gramos y mililitros, y convierte bien, una sola vez, las recetas antiguas en cups y cucharas.'
      ],
      [
        'Lo que no se multiplica a ciegas',
        'La cuenta siempre sale, pero una olla grande se comporta distinto que una pequeña. Prueba y testea sobre todo con:',
        [
          'sal, pimienta y especias: empieza un poco por debajo y ajusta al gusto;',
          'gelatina, agar y otros gelificantes: haz primero una pequeña prueba con la nueva cantidad;',
          'gasificantes como levadura química y levadura: prueba una tanda grande antes de confiar en ella;',
          'tiempos de cocción y horneado: una cantidad mayor no se hace igual de rápido, guíate por la temperatura central y la textura;',
          'ollas y moldes: mejor dos moldes normales que uno demasiado lleno.'
        ],
        {
          tip: [
            'Apúntalo',
            'Cuando una tanda grande te salga bien, anota en la receta lo que cambiaste. Así el siguiente cocinero no tiene que volver a averiguarlo.'
          ]
        }
      ],
      [
        'Escalar en Savour',
        'En Savour no tienes que hacer la cuenta tú. La receta original nunca cambia: escalas en pantalla y con Original todo vuelve a como estaba. Dónde suele fallar en la práctica lo lees en [Escalar recetas sin errores](/es/blog/escalar-recetas-sin-errores). O [abre la demo](/es?demo=1) y pruébalo tú mismo.',
        {
          steps: [
            [
              'Botones rápidos',
              'Debajo de la receta, toca ½×, 1×, 2×, 5× o 10×, o escribe tu propio factor en la casilla de al lado, por ejemplo 7,5.'
            ],
            [
              'Por rendimiento o por lo que tienes',
              'Toca Recalcular para más opciones. Escribe el rendimiento que necesitas, como 60 cubiertos, o elige en Tengo un ingrediente y cuánto tienes, como 3,5 kg de espárragos.'
            ],
            [
              'Unidades prácticas',
              'Después de escalar, Savour elige una unidad que puedas pesar: 0,25 kg pasa a 250 g. Al gusto y una pizca se quedan como están.'
            ],
            [
              'Tus propios botones e imprimir',
              'Con Savour Pro, o en tu equipo de cocina, creas tus propios botones: un factor o una cantidad fija, como 5 kg para tu tanda habitual. Si imprimes la receta escalada, salen justo esas cantidades en el papel.'
            ]
          ]
        },
        {
          shot: '/assets/app/meer-omrekenen-es.jpg',
          alt: 'La ventana Recalcular en Savour con factor, rendimiento y Tengo',
          caption: 'Escala por un factor, por rendimiento o por lo que tienes de un ingrediente.'
        }
      ],
      [
        'Preguntas frecuentes',
        'Respuestas cortas a lo que más preguntan los cocineros.',
        {
          faq: [
            [
              '¿Cómo escalo una receta para más personas?',
              'Divide el número de personas que necesitas entre el de la receta. Multiplica cada ingrediente por el resultado.'
            ],
            [
              '¿Cómo reduzco una receta?',
              'Igual: el factor es entonces menor que 1. Para la mitad es 0,5, para un cuarto 0,25.'
            ],
            [
              '¿Cuántos mililitros tiene una cup?',
              'Una cup estadounidense tiene 236,6 ml. En cocina solemos trabajar con 240 ml; Savour también.'
            ],
            [
              '¿Cuántos gramos tiene una onza?',
              'Una onza son 28,35 gramos. Una libra (lb) son 16 onzas, 453,6 gramos.'
            ],
            [
              '¿Puedo multiplicar sin más la sal y las especias?',
              'Escálalas, pero en una tanda grande empieza un poco por debajo y ajusta al gusto. Probar va antes que la cuenta.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Las cifras de recetas de este artículo son ejemplos de cálculo. Trabaja con tus propias recetas y prueba siempre antes de servir una tanda grande.'
  }
};

export const SCALE_POST_FR = {
  [KEY]: {
    slug: 'fr/blog/convertir-recettes-tableau-de-conversion',
    title: 'Adapter une recette : coefficient, exemples et tableau de conversion',
    desc: 'Comment adapter une recette à plus ou moins de couverts : le coefficient en une formule, des exemples de cuisine, un tableau de conversion pour cuillères, cups, onces et livres, et ce qu’il vaut mieux goûter que multiplier.',
    h1: 'Adapter une recette : le coefficient et un tableau de conversion',
    lead: 'De 8 à 60 couverts, ou d’un grand fond à un petit essai : adapter une recette, c’est une division puis une multiplication. Voici comment, avec des exemples et un tableau à garder.',
    brief: [
      'Coefficient = quantité voulue ÷ rendement de la recette.',
      'Multiplie chaque ingrédient par ce coefficient, même quand il est inférieur à 1.',
      'Travaille en grammes et millilitres, et goûte pour le sel, les épices, la gélatine et les poudres levantes.'
    ],
    sections: [
      [
        'Le coefficient',
        'Tout commence par un nombre : le coefficient. Divise ce dont tu as besoin par ce que donne la recette. Multiplie chaque ingrédient par ce coefficient.',
        {
          example: [
            'Formule',
            [
              'Coefficient = **quantité voulue ÷ rendement de la recette**',
              'Nouvelle quantité = **ancienne quantité × coefficient**'
            ]
          ]
        },
        {
          tip: [
            'Sans rendement, pas de coefficient',
            'Si une recette ne dit pas pour combien elle est (4 personnes, 1,5 litre, 40 pièces), tu ne peux pas l’adapter correctement. Note toujours le rendement, aussi pour les préparations de base.'
          ]
        }
      ],
      [
        'Exemple : de 8 à 60 couverts',
        'Une crème anglaise pour 8 couverts doit passer à un groupe de 60. Le coefficient est 60 ÷ 8 = 7,5.',
        {
          head: ['Ingrédient', 'Recette (8 couverts)', '× 7,5', 'Nouveau (60 couverts)'],
          rows: [
            ['Lait', '500 ml', '× 7,5', '3,75 l'],
            ['Jaune d’œuf', '120 g', '× 7,5', '900 g'],
            ['Sucre', '100 g', '× 7,5', '750 g'],
            ['Gousse de vanille', '1', '× 7,5', '7 ou 8, goûter']
          ],
          note: 'Exemple de calcul. Pour les pièces entières, tu arrondis et tu goûtes.'
        }
      ],
      [
        'Calculer à partir de ce que tu as',
        'Parfois la question n’est pas le nombre de convives, mais ce qui a été livré. La recette demande 1 kg d’asperges pour 4 personnes et le fournisseur en apporte 3,5 kg. Divise ce que tu as par ce que demande la recette : 3,5 ÷ 1 = 3,5. Tout fois 3,5, et tu cuisines pour 14 personnes.'
      ],
      [
        'Réduire une recette',
        'Vers le bas, c’est pareil, le coefficient est simplement inférieur à 1. D’une recette de 2 litres de fond, tu veux 500 ml pour un essai : 0,5 ÷ 2 = 0,25. Chaque ingrédient fois 0,25, autrement dit divisé par 4.',
        {
          head: ['Tu veux', 'Coefficient'],
          rows: [
            ['la moitié', '0,5'],
            ['un tiers', '0,33'],
            ['un quart', '0,25'],
            ['trois quarts', '0,75']
          ]
        }
      ],
      [
        'Tableau de conversion des unités',
        'Les recettes de sources américaines utilisent souvent des cups, des onces et des livres. Convertis-les d’abord en grammes et millilitres, le reste suit.',
        {
          head: ['De', 'En', 'Égale'],
          rows: [
            ['1 cuillère à café (càc, tsp)', 'millilitres', '5 ml'],
            ['1 cuillère à soupe (càs, tbsp)', 'cuillères à café', '3 càc = 15 ml'],
            ['1 cup', 'millilitres', '240 ml (16 càs)'],
            ['1 once liquide (fl oz)', 'millilitres', 'environ 30 ml'],
            ['1 once (oz)', 'grammes', '28,35 g'],
            ['1 livre (lb, US)', 'grammes', '453,6 g (16 oz)'],
            ['1 kilogramme', 'grammes', '1 000 g'],
            ['1 litre', 'millilitres', '1 000 ml = 10 dl = 100 cl']
          ],
          note: 'Une cup américaine fait exactement 236,6 ml ; en cuisine et dans Savour, on compte 240 ml. Une cup de farine ou de sucre pèse différemment selon le produit : mieux vaut la peser. La livre américaine (lb) n’est pas la livre de 500 g.'
        }
      ],
      [
        'Pourquoi le poids vaut mieux que le volume',
        'Une cuillère ou une cup n’est jamais remplie deux fois pareil : en vrac, tassée ou arasée. Sur la balance, 250 grammes font toujours 250 grammes, et 250 grammes fois 7,5 font simplement 1 875 grammes. Plus la production est grande, plus cela compte. Travaille donc en grammes et millilitres, et convertis une bonne fois les anciennes recettes en cups et cuillères.'
      ],
      [
        'Ce qu’on ne multiplie pas à l’aveugle',
        'Le calcul est toujours juste, mais une grande marmite ne se comporte pas comme une petite. Goûte et teste surtout pour :',
        [
          'le sel, le poivre et les épices : commence un peu en dessous et rectifie ;',
          'la gélatine, l’agar et les autres gélifiants : fais d’abord un petit essai à la nouvelle quantité ;',
          'les poudres levantes et la levure : teste une grande production avant de t’y fier ;',
          'les temps de cuisson : une plus grande quantité ne cuit pas aussi vite, fie-toi à la température à cœur et à la texture ;',
          'les casseroles et les moules : plutôt deux moules normaux qu’un seul trop plein.'
        ],
        {
          tip: [
            'Note-le',
            'Quand une grande production est réussie, note dans la recette ce que tu as ajusté. Le prochain cuisinier n’aura pas à tout recommencer.'
          ]
        }
      ],
      [
        'Adapter dans Savour',
        'Dans Savour, tu n’as pas à faire le calcul toi-même. La recette d’origine ne change jamais : tu convertis à l’écran, et avec Original tout revient comme avant. Là où ça coince en pratique, tu le lis dans [Adapter ses recettes sans erreur](/fr/blog/adapter-recettes-sans-erreur). Ou [ouvre la démo](/fr?demo=1) et essaie toi-même.',
        {
          steps: [
            [
              'Boutons rapides',
              'Sous la recette, touche ½×, 1×, 2×, 5× ou 10×, ou saisis ton propre coefficient dans la case à côté, par exemple 7,5.'
            ],
            [
              'Selon le rendement ou ce que tu as',
              'Touche Convertir pour plus d’options. Saisis le rendement dont tu as besoin, comme 60 couverts, ou choisis sous J’ai un ingrédient et la quantité que tu en as, comme 3,5 kg d’asperges.'
            ],
            [
              'Des unités pratiques',
              'Après la conversion, Savour choisit une unité que tu peux peser : 0,25 kg devient 250 g. Selon le goût et une pincée restent tels quels.'
            ],
            [
              'Tes propres boutons et l’impression',
              'Avec Savour Pro, ou dans ton équipe de cuisine, tu crées tes propres boutons : un coefficient ou une quantité fixe, comme 5 kg pour ta fournée habituelle. Si tu imprimes la recette convertie, ce sont exactement ces quantités qui sont sur le papier.'
            ]
          ]
        },
        {
          shot: '/assets/app/meer-omrekenen-fr.jpg',
          alt: 'La fenêtre Convertir dans Savour avec coefficient, rendement et J’ai',
          caption: 'Convertis selon un coefficient, le rendement ou ce que tu as d’un ingrédient.'
        }
      ],
      [
        'Questions fréquentes',
        'Des réponses courtes à ce que les chefs demandent le plus.',
        {
          faq: [
            [
              'Comment adapter une recette pour plus de personnes ?',
              'Divise le nombre de personnes voulu par celui de la recette. Multiplie chaque ingrédient par le résultat.'
            ],
            [
              'Comment réduire une recette ?',
              'De la même façon : le coefficient est alors inférieur à 1. Pour la moitié, c’est 0,5 ; pour un quart, 0,25.'
            ],
            [
              'Combien de millilitres dans une cup ?',
              'Une cup américaine fait 236,6 ml. En cuisine, on compte en général 240 ml ; Savour aussi.'
            ],
            [
              'Combien de grammes dans une once ?',
              'Une once fait 28,35 grammes. Une livre américaine (lb) fait 16 onces, soit 453,6 grammes.'
            ],
            [
              'Puis-je simplement multiplier le sel et les épices ?',
              'Adapte-les, mais pour une grande production commence un peu en dessous et rectifie. Goûter passe avant le calcul.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Les chiffres de recettes de cet article sont des exemples de calcul. Travaille avec tes propres recettes, et goûte toujours avant d’envoyer une grande production.'
  }
};
