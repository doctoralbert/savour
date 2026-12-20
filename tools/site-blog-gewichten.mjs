// Blog: wat weegt een ei zonder schaal, en tien andere producten die in recepten per stuk staan (2026-12-20), vijf talen.
// Bronnen (nagekeken 20 december 2026), alleen aanvullen met een bron:
//   USDA FoodData Central, SR Legacy (porties per stuk): ei 50 g, dooier 17 g, eiwit 33 g; teen knoflook 3 g; sap van een
//   citroen 48 g en een limoen 44 g; theelepel citroenrasp 2 g; stengel bleekselderij 40 g (groot 64 g); bosui 15 g (groot
//   25 g); vel filodeeg 19 g; vruchtvlees van een passievrucht 18 g; 5 takjes dille 1 g; theelepel zout 6 g, snufje 0,4 g.
//   Gelatine: blaadje goud ± 2 g, zilver ± 2,5 g (verpakkingen van fabrikanten; verschilt per merk).
//   Vanille: 110 tot 150 stokjes per pond van 453,6 g, dus 3 tot 4 g per stokje (slofoodgroup.com).
//   Gewichtsklassen van eieren met schaal: EU-handelsnormen (S < 53, M 53-63, L 63-73, XL vanaf 73 g).
// Rekensommen: 1 kg ÷ 50 = 20, ÷ 17 = 59, ÷ 33 = 30. Van 10 naar 80 couverts = × 8: 6 eieren 300 g → 2,4 kg; 4 tenen
// 12 g → 96 g; sap van 2 citroenen 96 g → 768 g.

const KEY = 'en/blog/how-much-does-an-egg-weigh-without-shell';
const USDA = 'https://fdc.nal.usda.gov/';
const SCALING = '@post:en/blog/recipe-scaling-conversion-chart';
const photo = (alt, caption) => ({ shot: '/assets/keuken/ingredienten-hout.jpg', wide: true, alt, caption });

export const WEIGHT_POST = {
  id: 'gewichten',
  date: '2026-12-20',
  photo: 'pageOpschalen',
  rich: true,
  nl: {
    slug: 'blog/hoeveel-weegt-een-ei-zonder-schaal',
    title: 'Hoeveel weegt een ei zonder schaal? En 10 andere producten',
    desc: 'Een ei zonder schaal weegt ongeveer 50 gram: 17 gram dooier en 33 gram eiwit. Plus het gewicht van een teen knoflook, een blaadje gelatine, een vanillestokje en zeven andere producten uit je recepten.',
    h1: 'Hoeveel weegt een ei zonder schaal? En tien andere producten die je nooit weegt',
    lead: 'Zes eieren, twee tenen knoflook, het sap van een citroen. Zo staat het in bijna elk oud recept, en zo kun je het slecht omrekenen. Dit zijn de gewichten die je steeds opnieuw opzoekt, op één plek.',
    brief: [
      'Een ei zonder schaal is ongeveer 50 gram: 17 gram dooier en 33 gram eiwit.',
      'Een teen knoflook is 3 gram, een blaadje gelatine goud 2 gram, een vanillestokje 3 tot 4 gram.',
      'Het zijn gemiddelden. Weeg bij grote batches en in de patisserie altijd na.'
    ],
    sections: [
      [
        'Het ei: 50 gram zonder schaal',
        'Reken voor een gewoon ei, maat M, met 50 gram zonder schaal. Daarvan is 17 gram dooier en 33 gram eiwit. Handig als je met eieren uit een pak werkt, of als je van een bak eiwit wilt weten hoeveel eieren het waren.',
        {
          head: ['Wat', 'Per ei', 'Voor 1 kilo'],
          rows: [
            ['Heel ei, zonder schaal', '50 g', '20 eieren'],
            ['Dooier', '17 g', '59 eieren'],
            ['Eiwit', '33 g', '30 eieren']
          ],
          note: 'De aantallen voor 1 kilo zijn afgerond.'
        },
        {
          tip: [
            'De maat op de doos is mét schaal',
            'Een ei maat M weegt 53 tot 63 gram met schaal, een L 63 tot 73 gram. S zit daaronder, XL erboven. Gebruik je altijd L, weeg dan één keer tien eieren zonder schaal en deel door tien.'
          ]
        }
      ],
      [
        'Tien andere producten op een rij',
        'Deze staan in recepten bijna altijd per stuk, terwijl je ze in grammen nodig hebt zodra je gaat omrekenen of bestellen.',
        {
          head: ['Product', 'Gewicht', 'Goed om te weten'],
          rows: [
            ['1 teen knoflook', '3 g', 'Gepeld'],
            ['Sap van 1 citroen', '48 g', 'Een limoen geeft 44 g'],
            ['1 theelepel citroenrasp', '2 g', 'Alleen het geel'],
            ['1 blaadje gelatine', '2 g (goud)', 'Zilver is ongeveer 2,5 g'],
            ['1 vanillestokje', '3 tot 4 g', 'Verschilt per lengte en herkomst'],
            ['1 stengel bleekselderij', '40 g', 'Een grote stengel is 64 g'],
            ['1 bosui', '15 g', 'Een grote is 25 g'],
            ['1 vel filodeeg', '19 g', 'De maat van een vel verschilt per merk'],
            ['1 passievrucht', '18 g', 'Alleen het vruchtvlees met pitjes'],
            ['1 takje dille', '0,2 g', 'Vijf takjes zijn samen 1 g']
          ],
          note: 'Gemiddelden uit FoodData Central van het Amerikaanse ministerie van Landbouw (USDA). Gelatine en vanille komen van fabrikanten en verkopers.'
        },
        photo(
          'Verse ingrediënten op een houten werkbank: knoflook, citroenen, dille, wortels, vis en vlees',
          'Knoflook, citroen, dille: bijna altijd per stuk opgeschreven.'
        )
      ],
      [
        'En een snufje zout?',
        'Een theelepel fijn zout is ongeveer 6 gram. Een snufje is zo’n 0,4 gram, maar dat hangt van je vingers af. Grof zout en zoutvlokken zijn luchtiger: daarvan weegt een theelepel minder. Schrijf bij pekel, brood en worst daarom altijd grammen op, en geen lepels.'
      ],
      [
        'Waarom je dit wilt weten',
        'Eén ei meer of minder merk je niet in een pan soep. Wel als je van 10 naar 80 couverts gaat. Dan gaat alles keer 8, en wil niemand 32 tenen knoflook tellen.',
        {
          head: ['In het recept', 'In gram', 'Voor 80 couverts'],
          rows: [
            ['6 eieren', '300 g', '2,4 kg heel ei'],
            ['4 tenen knoflook', '12 g', '96 g'],
            ['Sap van 2 citroenen', '96 g', '768 g']
          ],
          note: 'Rekenvoorbeeld van 10 naar 80 couverts, factor 8.'
        },
        'Ook voor je inkoop scheelt het: je weet of je een pak vloeibaar ei bestelt of een doos eieren. Hoe je zo’n factor uitrekent, staat in [Recepten omrekenen](' +
          SCALING +
          ').'
      ],
      [
        'Zo zet je het goed in je recept',
        'Je hoeft niet al je recepten in één avond om te bouwen. Doe het bij het recept dat je vandaag toch maakt.',
        {
          steps: [
            [
              'Weeg wat jij gebruikt',
              'Weeg tien stuks, schoongemaakt, en deel door tien. Dat is nauwkeuriger dan elke tabel.'
            ],
            ['Schrijf de grammen vooraan', 'Dus 300 g heel ei, en zet in de bereiding dat dit ongeveer 6 eieren zijn.'],
            [
              'Schrijf erbij wat je weegt',
              'Zonder schaal, gepeld of alleen het sap. Anders weegt je collega iets anders.'
            ],
            ['Laat kleine dingen klein', 'Een snufje of naar smaak mag gewoon blijven staan. Daar proef je.']
          ]
        },
        'Staat het recept in gram, dan rekent Savour het in één tik om naar elk aantal. Dat kan ook zonder account: plak je recept in de [gratis receptomrekenaar](/recept-omrekenen).'
      ],
      [
        'Veelgestelde vragen',
        'Kort antwoord, om snel op te zoeken.',
        {
          faq: [
            [
              'Hoeveel gram is een ei zonder schaal?',
              'Ongeveer 50 gram voor een ei maat M: 17 gram dooier en 33 gram eiwit.'
            ],
            ['Hoeveel eieren zijn 100 gram eiwit?', 'Ongeveer 3 eieren. Eén ei geeft zo’n 33 gram eiwit.'],
            ['Hoeveel weegt een teen knoflook?', 'Gemiddeld 3 gram, gepeld. Grote tenen wegen meer.'],
            [
              'Hoeveel sap zit er in een citroen?',
              'Gemiddeld 48 gram, dat is bijna 50 milliliter. Een limoen geeft ongeveer 44 gram.'
            ],
            [
              'Hoeveel gram is een blaadje gelatine?',
              'Goud is meestal 2 gram en zilver ongeveer 2,5 gram. Het verschilt per merk, dus kijk op je verpakking.'
            ]
          ]
        }
      ]
    ],
    outro:
      'De gewichten komen uit [FoodData Central van de USDA](' +
      USDA +
      ') en van fabrikanten. Het zijn gemiddelden: jouw product kan zwaarder of lichter zijn.'
  },
  en: {
    slug: KEY,
    title: 'How much does an egg weigh without its shell? Plus 10 more',
    desc: 'An egg without its shell weighs about 50 grams: 17 grams of yolk and 33 grams of white. Plus the weight of a garlic clove, a gelatine leaf, a vanilla pod and seven more things from your recipes.',
    h1: 'How much does an egg weigh without its shell? And ten other things you never weigh',
    lead: 'Six eggs, two cloves of garlic, the juice of a lemon. That is how almost every old recipe is written, and it makes scaling hard. Here are the weights you keep looking up, all in one place.',
    brief: [
      'An egg without its shell is about 50 grams: 17 grams of yolk and 33 grams of white.',
      'A garlic clove is 3 grams, a gold gelatine leaf 2 grams, a vanilla pod 3 to 4 grams.',
      'These are averages. For large batches and pastry, always weigh.'
    ],
    sections: [
      [
        'The egg: 50 grams without the shell',
        'Count on 50 grams without the shell for an ordinary egg: an EU medium or a US large. Of that, 17 grams is yolk and 33 grams is white. Useful when you work with eggs from a carton, or want to know how many eggs a tub of whites stands for.',
        {
          head: ['What', 'Per egg', 'For 1 kilo'],
          rows: [
            ['Whole egg, no shell', '50 g', '20 eggs'],
            ['Yolk', '17 g', '59 eggs'],
            ['White', '33 g', '30 eggs']
          ],
          note: 'The numbers for 1 kilo are rounded.'
        },
        {
          tip: [
            'The size on the box includes the shell',
            'In the EU a medium egg weighs 53 to 63 grams in its shell, a large one 63 to 73 grams. Small is below that, extra large above. Always use the same size? Weigh ten shelled eggs once and divide by ten.'
          ]
        }
      ],
      [
        'Ten other products at a glance',
        'Recipes almost always list these by the piece, while you need grams as soon as you scale or order.',
        {
          head: ['Product', 'Weight', 'Good to know'],
          rows: [
            ['1 garlic clove', '3 g', 'Peeled'],
            ['Juice of 1 lemon', '48 g', 'A lime gives 44 g'],
            ['1 teaspoon lemon zest', '2 g', 'Only the yellow part'],
            ['1 gelatine leaf', '2 g (gold)', 'Silver is about 2.5 g'],
            ['1 vanilla pod', '3 to 4 g', 'Varies with length and origin'],
            ['1 celery stalk', '40 g', 'A large stalk is 64 g'],
            ['1 spring onion', '15 g', 'A large one is 25 g'],
            ['1 sheet of filo pastry', '19 g', 'Sheet size varies by brand'],
            ['1 passion fruit', '18 g', 'Only the pulp with seeds'],
            ['1 sprig of dill', '0.2 g', 'Five sprigs make 1 g']
          ],
          note: 'Averages from FoodData Central by the US Department of Agriculture (USDA). Gelatine and vanilla come from manufacturers and sellers.'
        },
        photo(
          'Fresh ingredients on a wooden workbench: garlic, lemons, dill, carrots, fish and meat',
          'Garlic, lemon, dill: almost always written down by the piece.'
        )
      ],
      [
        'And a pinch of salt?',
        'A teaspoon of fine salt is about 6 grams. A pinch is around 0.4 grams, but that depends on your fingers. Coarse salt and salt flakes are airier, so a teaspoon of those weighs less. For brines, bread and sausage, always write grams, never spoons.'
      ],
      [
        'Why you want to know this',
        'One egg more or less goes unnoticed in a pan of soup. Not when you go from 10 to 80 covers. Then everything goes times 8, and nobody wants to count 32 garlic cloves.',
        {
          head: ['In the recipe', 'In grams', 'For 80 covers'],
          rows: [
            ['6 eggs', '300 g', '2.4 kg whole egg'],
            ['4 garlic cloves', '12 g', '96 g'],
            ['Juice of 2 lemons', '96 g', '768 g']
          ],
          note: 'Worked example from 10 to 80 covers, factor 8.'
        },
        'It helps with ordering too: you know whether you need a carton of liquid egg or a tray of eggs. How to work out that factor is in [Recipe scaling](' +
          SCALING +
          ').'
      ],
      [
        'How to put it in your recipe',
        'You do not have to rework all your recipes in one evening. Start with the one you are making today anyway.',
        {
          steps: [
            ['Weigh what you use', 'Weigh ten pieces, cleaned, and divide by ten. That beats any table.'],
            ['Put the grams first', 'So 300 g whole egg, and note in the method that this is about 6 eggs.'],
            [
              'Say what you weighed',
              'Without shell, peeled or just the juice. Otherwise your colleague weighs something else.'
            ],
            ['Keep small things small', 'A pinch or to taste can simply stay. That is where you taste.']
          ]
        },
        'Once the recipe is in grams, Savour scales it to any number in one tap. It works without an account too: paste your recipe into the [free recipe converter](/en/recipe-converter).'
      ],
      [
        'Frequently asked questions',
        'Short answers for a quick check.',
        {
          faq: [
            [
              'How many grams is an egg without its shell?',
              'About 50 grams for an EU medium or US large egg: 17 grams of yolk and 33 grams of white.'
            ],
            ['How many eggs is 100 grams of egg white?', 'About 3 eggs. One egg gives around 33 grams of white.'],
            ['How much does a garlic clove weigh?', 'On average 3 grams, peeled. Large cloves weigh more.'],
            [
              'How much juice is in a lemon?',
              'On average 48 grams, which is almost 50 millilitres. A lime gives about 44 grams.'
            ],
            [
              'How many grams is a gelatine leaf?',
              'Gold is usually 2 grams and silver about 2.5 grams. It varies by brand, so check your pack.'
            ]
          ]
        }
      ]
    ],
    outro:
      'The weights come from [USDA FoodData Central](' +
      USDA +
      ') and from manufacturers. They are averages: your product may be heavier or lighter.'
  }
};

export const WEIGHT_POST_DE = {
  [KEY]: {
    slug: 'de/blog/wie-viel-wiegt-ein-ei-ohne-schale',
    title: 'Wie viel wiegt ein Ei ohne Schale? Und 10 weitere Produkte',
    desc: 'Ein Ei ohne Schale wiegt etwa 50 Gramm: 17 Gramm Eigelb und 33 Gramm Eiweiß. Dazu das Gewicht von Knoblauchzehe, Gelatineblatt, Vanilleschote und sieben weiteren Produkten aus deinen Rezepten.',
    h1: 'Wie viel wiegt ein Ei ohne Schale? Und zehn andere Produkte, die du nie wiegst',
    lead: 'Sechs Eier, zwei Knoblauchzehen, der Saft einer Zitrone. So steht es in fast jedem alten Rezept, und so lässt es sich schlecht umrechnen. Hier findest du die Gewichte, die du immer wieder nachschlägst, an einem Ort.',
    brief: [
      'Ein Ei ohne Schale sind etwa 50 Gramm: 17 Gramm Eigelb und 33 Gramm Eiweiß.',
      'Eine Knoblauchzehe wiegt 3 Gramm, ein Blatt Gelatine Gold 2 Gramm, eine Vanilleschote 3 bis 4 Gramm.',
      'Das sind Durchschnittswerte. Bei großen Mengen und in der Patisserie immer nachwiegen.'
    ],
    sections: [
      [
        'Das Ei: 50 Gramm ohne Schale',
        'Rechne für ein normales Ei der Größe M mit 50 Gramm ohne Schale. Davon sind 17 Gramm Eigelb und 33 Gramm Eiweiß. Praktisch, wenn du mit Ei aus dem Karton arbeitest oder wissen willst, wie viele Eier in einem Behälter Eiweiß stecken.',
        {
          head: ['Was', 'Pro Ei', 'Für 1 Kilo'],
          rows: [
            ['Vollei, ohne Schale', '50 g', '20 Eier'],
            ['Eigelb', '17 g', '59 Eier'],
            ['Eiweiß', '33 g', '30 Eier']
          ],
          note: 'Die Stückzahlen für 1 Kilo sind gerundet.'
        },
        {
          tip: [
            'Die Größe auf der Packung gilt mit Schale',
            'Ein Ei der Größe M wiegt mit Schale 53 bis 63 Gramm, ein L 63 bis 73 Gramm. S liegt darunter, XL darüber. Nimmst du immer L? Dann wiege einmal zehn Eier ohne Schale und teile durch zehn.'
          ]
        }
      ],
      [
        'Zehn weitere Produkte im Überblick',
        'Diese Zutaten stehen fast immer in Stück im Rezept. Beim Umrechnen oder Bestellen brauchst du sie aber in Gramm.',
        {
          head: ['Produkt', 'Gewicht', 'Gut zu wissen'],
          rows: [
            ['1 Knoblauchzehe', '3 g', 'Geschält'],
            ['Saft von 1 Zitrone', '48 g', 'Eine Limette ergibt 44 g'],
            ['1 Teelöffel Zitronenabrieb', '2 g', 'Nur das Gelbe'],
            ['1 Blatt Gelatine', '2 g (Gold)', 'Silber wiegt etwa 2,5 g'],
            ['1 Vanilleschote', '3 bis 4 g', 'Je nach Länge und Herkunft'],
            ['1 Stange Staudensellerie', '40 g', 'Eine große Stange wiegt 64 g'],
            ['1 Frühlingszwiebel', '15 g', 'Eine große wiegt 25 g'],
            ['1 Blatt Filoteig', '19 g', 'Die Blattgröße ist je nach Marke anders'],
            ['1 Passionsfrucht', '18 g', 'Nur das Fruchtfleisch mit Kernen'],
            ['1 Zweig Dill', '0,2 g', 'Fünf Zweige sind zusammen 1 g']
          ],
          note: 'Durchschnittswerte aus FoodData Central des US-Landwirtschaftsministeriums (USDA). Gelatine und Vanille stammen von Herstellern und Händlern.'
        },
        photo(
          'Frische Zutaten auf einer Arbeitsplatte aus Holz: Knoblauch, Zitronen, Dill, Möhren, Fisch und Fleisch',
          'Knoblauch, Zitrone, Dill: fast immer in Stück notiert.'
        )
      ],
      [
        'Und eine Prise Salz?',
        'Ein Teelöffel feines Salz wiegt etwa 6 Gramm. Eine Prise sind rund 0,4 Gramm, aber das hängt von deinen Fingern ab. Grobes Salz und Salzflocken sind luftiger, ein Teelöffel davon wiegt weniger. Schreib bei Lake, Brot und Wurst deshalb immer Gramm auf, keine Löffel.'
      ],
      [
        'Warum das wichtig ist',
        'Ein Ei mehr oder weniger fällt in einem Topf Suppe nicht auf. Wohl aber, wenn du von 10 auf 80 Gedecke gehst. Dann geht alles mal 8, und niemand will 32 Knoblauchzehen zählen.',
        {
          head: ['Im Rezept', 'In Gramm', 'Für 80 Gedecke'],
          rows: [
            ['6 Eier', '300 g', '2,4 kg Vollei'],
            ['4 Knoblauchzehen', '12 g', '96 g'],
            ['Saft von 2 Zitronen', '96 g', '768 g']
          ],
          note: 'Rechenbeispiel von 10 auf 80 Gedecke, Faktor 8.'
        },
        'Auch beim Einkauf hilft es: Du weißt, ob du Flüssigei bestellst oder einen Karton Eier. Wie du den Faktor berechnest, steht in [Rezepte umrechnen](' +
          SCALING +
          ').'
      ],
      [
        'So kommt es richtig ins Rezept',
        'Du musst nicht alle Rezepte an einem Abend umbauen. Fang mit dem an, das du heute sowieso machst.',
        {
          steps: [
            [
              'Wiege, was du verwendest',
              'Wiege zehn Stück, geputzt, und teile durch zehn. Das ist genauer als jede Tabelle.'
            ],
            [
              'Schreib die Gramm nach vorn',
              'Also 300 g Vollei, und in der Zubereitung steht, dass das etwa 6 Eier sind.'
            ],
            [
              'Schreib dazu, was du wiegst',
              'Ohne Schale, geschält oder nur der Saft. Sonst wiegt die nächste Person etwas anderes.'
            ],
            ['Lass Kleines klein', 'Eine Prise oder nach Geschmack darf stehen bleiben. Da wird probiert.']
          ]
        },
        'Steht das Rezept in Gramm, rechnet Savour es mit einem Tipp auf jede Menge um. Das geht auch ohne Konto: Füge dein Rezept in den [kostenlosen Rezept-Umrechner](/de/rezept-umrechnen) ein.'
      ],
      [
        'Häufige Fragen',
        'Kurze Antworten zum schnellen Nachschlagen.',
        {
          faq: [
            [
              'Wie viel Gramm hat ein Ei ohne Schale?',
              'Etwa 50 Gramm bei Größe M: 17 Gramm Eigelb und 33 Gramm Eiweiß.'
            ],
            ['Wie viele Eier sind 100 Gramm Eiweiß?', 'Etwa 3 Eier. Ein Ei ergibt rund 33 Gramm Eiweiß.'],
            ['Wie viel wiegt eine Knoblauchzehe?', 'Im Schnitt 3 Gramm, geschält. Große Zehen wiegen mehr.'],
            [
              'Wie viel Saft hat eine Zitrone?',
              'Im Schnitt 48 Gramm, also fast 50 Milliliter. Eine Limette ergibt etwa 44 Gramm.'
            ],
            [
              'Wie viel Gramm hat ein Blatt Gelatine?',
              'Gold hat meist 2 Gramm, Silber etwa 2,5 Gramm. Das ist je nach Marke anders, schau also auf deine Packung.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Die Gewichte stammen aus [FoodData Central der USDA](' +
      USDA +
      ') und von Herstellern. Es sind Durchschnittswerte: Dein Produkt kann schwerer oder leichter sein.'
  }
};

export const WEIGHT_POST_ES = {
  [KEY]: {
    slug: 'es/blog/cuanto-pesa-un-huevo-sin-cascara',
    title: '¿Cuánto pesa un huevo sin cáscara? Y otros 10 productos',
    desc: 'Un huevo sin cáscara pesa unos 50 gramos: 17 de yema y 33 de clara. Y también cuánto pesan un diente de ajo, una hoja de gelatina, una vaina de vainilla y otros siete productos de tus recetas.',
    h1: '¿Cuánto pesa un huevo sin cáscara? Y otros diez productos que nunca pesas',
    lead: 'Seis huevos, dos dientes de ajo, el zumo de un limón. Así están escritas casi todas las recetas antiguas, y así cuesta adaptarlas. Aquí tienes, en un solo lugar, los pesos que siempre acabas buscando.',
    brief: [
      'Un huevo sin cáscara son unos 50 gramos: 17 de yema y 33 de clara.',
      'Un diente de ajo pesa 3 gramos, una hoja de gelatina oro 2 gramos y una vaina de vainilla de 3 a 4 gramos.',
      'Son medias. En grandes cantidades y en pastelería, pesa siempre.'
    ],
    sections: [
      [
        'El huevo: 50 gramos sin cáscara',
        'Para un huevo normal, de talla M, calcula 50 gramos sin cáscara: 17 de yema y 33 de clara. Te sirve si trabajas con huevo líquido o si quieres saber a cuántos huevos equivale un recipiente de claras.',
        {
          head: ['Qué', 'Por huevo', 'Para 1 kilo'],
          rows: [
            ['Huevo entero, sin cáscara', '50 g', '20 huevos'],
            ['Yema', '17 g', '59 huevos'],
            ['Clara', '33 g', '30 huevos']
          ],
          note: 'Las cantidades para 1 kilo están redondeadas.'
        },
        {
          tip: [
            'La talla de la caja incluye la cáscara',
            'Un huevo M pesa de 53 a 63 gramos con cáscara, y un L de 63 a 73 gramos. El S pesa menos y el XL, más. ¿Usas siempre L? Pesa una vez diez huevos sin cáscara y divide entre diez.'
          ]
        }
      ],
      [
        'Otros diez productos de un vistazo',
        'En las recetas casi siempre aparecen por unidades, pero en cuanto adaptas cantidades o haces el pedido los necesitas en gramos.',
        {
          head: ['Producto', 'Peso', 'Conviene saber'],
          rows: [
            ['1 diente de ajo', '3 g', 'Pelado'],
            ['Zumo de 1 limón', '48 g', 'Una lima da 44 g'],
            ['1 cucharadita de ralladura de limón', '2 g', 'Solo la parte amarilla'],
            ['1 hoja de gelatina', '2 g (oro)', 'La plata pesa unos 2,5 g'],
            ['1 vaina de vainilla', 'de 3 a 4 g', 'Según el largo y el origen'],
            ['1 tallo de apio', '40 g', 'Un tallo grande pesa 64 g'],
            ['1 cebolleta', '15 g', 'Una grande pesa 25 g'],
            ['1 lámina de pasta filo', '19 g', 'El tamaño cambia según la marca'],
            ['1 maracuyá', '18 g', 'Solo la pulpa con semillas'],
            ['1 ramita de eneldo', '0,2 g', 'Cinco ramitas suman 1 g']
          ],
          note: 'Medias de FoodData Central, del Departamento de Agricultura de Estados Unidos (USDA). Los datos de gelatina y vainilla son de fabricantes y vendedores.'
        },
        photo(
          'Ingredientes frescos sobre una mesa de madera: ajos, limones, eneldo, zanahorias, pescado y carne',
          'Ajo, limón, eneldo: casi siempre anotados por unidades.'
        )
      ],
      [
        '¿Y una pizca de sal?',
        'Una cucharadita de sal fina pesa unos 6 gramos. Una pizca ronda los 0,4 gramos, pero depende de tus dedos. La sal gorda y la sal en escamas tienen más aire, así que una cucharadita pesa menos. En salmueras, pan y embutidos escribe siempre gramos, nunca cucharadas.'
      ],
      [
        'Por qué te interesa saberlo',
        'Un huevo más o menos no se nota en una olla de sopa. Sí se nota cuando pasas de 10 a 80 cubiertos. Todo se multiplica por 8, y nadie quiere contar 32 dientes de ajo.',
        {
          head: ['En la receta', 'En gramos', 'Para 80 cubiertos'],
          rows: [
            ['6 huevos', '300 g', '2,4 kg de huevo entero'],
            ['4 dientes de ajo', '12 g', '96 g'],
            ['Zumo de 2 limones', '96 g', '768 g']
          ],
          note: 'Ejemplo de cálculo de 10 a 80 cubiertos, factor 8.'
        },
        'También ayuda con las compras: sabes si pedir huevo líquido o una caja de huevos. Cómo se calcula ese factor está en [Convertir recetas](' +
          SCALING +
          ').'
      ],
      [
        'Cómo ponerlo bien en tu receta',
        'No hace falta rehacer todas tus recetas en una noche. Empieza por la que vas a hacer hoy.',
        {
          steps: [
            [
              'Pesa lo que usas tú',
              'Pesa diez unidades, ya limpias, y divide entre diez. Es más exacto que cualquier tabla.'
            ],
            [
              'Pon los gramos delante',
              'Es decir, 300 g de huevo entero, y en la elaboración anota que son unos 6 huevos.'
            ],
            [
              'Indica qué has pesado',
              'Sin cáscara, pelado o solo el zumo. Si no, la siguiente persona pesará otra cosa.'
            ],
            ['Lo pequeño, pequeño', 'Una pizca o al gusto puede quedarse como está. Ahí se prueba.']
          ]
        },
        'Con la receta en gramos, Savour la adapta a cualquier cantidad con un toque. También sin cuenta: pega tu receta en el [conversor de recetas gratuito](/es/convertir-receta).'
      ],
      [
        'Preguntas frecuentes',
        'Respuestas cortas para consultar rápido.',
        {
          faq: [
            [
              '¿Cuántos gramos tiene un huevo sin cáscara?',
              'Unos 50 gramos en un huevo de talla M: 17 de yema y 33 de clara.'
            ],
            ['¿Cuántos huevos son 100 gramos de clara?', 'Unos 3 huevos. Un huevo da alrededor de 33 gramos de clara.'],
            ['¿Cuánto pesa un diente de ajo?', 'De media 3 gramos, pelado. Los dientes grandes pesan más.'],
            ['¿Cuánto zumo tiene un limón?', 'De media 48 gramos, casi 50 mililitros. Una lima da unos 44 gramos.'],
            [
              '¿Cuántos gramos tiene una hoja de gelatina?',
              'La oro suele pesar 2 gramos y la plata unos 2,5 gramos. Cambia según la marca, así que mira tu envase.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Los pesos proceden de [FoodData Central del USDA](' +
      USDA +
      ') y de fabricantes. Son medias: tu producto puede pesar más o menos.'
  }
};

export const WEIGHT_POST_FR = {
  [KEY]: {
    slug: 'fr/blog/combien-pese-un-oeuf-sans-coquille',
    title: 'Combien pèse un œuf sans coquille ? Et 10 autres produits',
    desc: 'Un œuf sans coquille pèse environ 50 grammes : 17 grammes de jaune et 33 grammes de blanc. Avec aussi le poids d’une gousse d’ail, d’une feuille de gélatine, d’une gousse de vanille et de sept autres produits.',
    h1: 'Combien pèse un œuf sans coquille ? Et dix autres produits que tu ne pèses jamais',
    lead: 'Six œufs, deux gousses d’ail, le jus d’un citron. Presque toutes les vieilles recettes sont écrites ainsi, et c’est difficile à convertir. Voici, au même endroit, les poids que tu cherches toujours.',
    brief: [
      'Un œuf sans coquille fait environ 50 grammes : 17 grammes de jaune et 33 grammes de blanc.',
      'Une gousse d’ail pèse 3 grammes, une feuille de gélatine or 2 grammes, une gousse de vanille 3 à 4 grammes.',
      'Ce sont des moyennes. Pour les grandes quantités et en pâtisserie, pèse toujours.'
    ],
    sections: [
      [
        'L’œuf : 50 grammes sans coquille',
        'Pour un œuf courant, de calibre M, compte 50 grammes sans coquille : 17 grammes de jaune et 33 grammes de blanc. Pratique si tu travailles avec de l’œuf liquide, ou pour savoir à combien d’œufs correspond un bac de blancs.',
        {
          head: ['Quoi', 'Par œuf', 'Pour 1 kilo'],
          rows: [
            ['Œuf entier, sans coquille', '50 g', '20 œufs'],
            ['Jaune', '17 g', '59 œufs'],
            ['Blanc', '33 g', '30 œufs']
          ],
          note: 'Les nombres pour 1 kilo sont arrondis.'
        },
        {
          tip: [
            'Le calibre de la boîte compte la coquille',
            'Un œuf M pèse 53 à 63 grammes avec sa coquille, un L 63 à 73 grammes. Le S est en dessous, le XL au-dessus. Tu prends toujours du L ? Pèse une fois dix œufs sans coquille et divise par dix.'
          ]
        }
      ],
      [
        'Dix autres produits en un coup d’œil',
        'Dans les recettes, ils sont presque toujours notés à la pièce, alors qu’il te faut des grammes dès que tu convertis ou que tu commandes.',
        {
          head: ['Produit', 'Poids', 'Bon à savoir'],
          rows: [
            ['1 gousse d’ail', '3 g', 'Épluchée'],
            ['Jus de 1 citron', '48 g', 'Un citron vert donne 44 g'],
            ['1 cuillère à café de zeste de citron', '2 g', 'Seulement la partie jaune'],
            ['1 feuille de gélatine', '2 g (or)', 'L’argent pèse environ 2,5 g'],
            ['1 gousse de vanille', '3 à 4 g', 'Selon la longueur et l’origine'],
            ['1 branche de céleri', '40 g', 'Une grande branche pèse 64 g'],
            ['1 oignon nouveau', '15 g', 'Un grand pèse 25 g'],
            ['1 feuille de pâte filo', '19 g', 'La taille varie selon la marque'],
            ['1 fruit de la passion', '18 g', 'Seulement la pulpe avec les graines'],
            ['1 brin d’aneth', '0,2 g', 'Cinq brins font 1 g']
          ],
          note: 'Moyennes de FoodData Central, du ministère américain de l’Agriculture (USDA). Gélatine et vanille : données de fabricants et de vendeurs.'
        },
        photo(
          'Ingrédients frais sur un plan de travail en bois : ail, citrons, aneth, carottes, poisson et viande',
          'Ail, citron, aneth : presque toujours notés à la pièce.'
        )
      ],
      [
        'Et une pincée de sel ?',
        'Une cuillère à café de sel fin pèse environ 6 grammes. Une pincée fait à peu près 0,4 gramme, mais cela dépend de tes doigts. Le gros sel et la fleur de sel sont plus aérés : une cuillère à café pèse moins. Pour les saumures, le pain et la charcuterie, note toujours des grammes, jamais des cuillères.'
      ],
      [
        'Pourquoi c’est utile',
        'Un œuf de plus ou de moins ne se remarque pas dans une marmite de soupe. Mais si tu passes de 10 à 80 couverts, oui. Tout est multiplié par 8, et personne n’a envie de compter 32 gousses d’ail.',
        {
          head: ['Dans la recette', 'En grammes', 'Pour 80 couverts'],
          rows: [
            ['6 œufs', '300 g', '2,4 kg d’œuf entier'],
            ['4 gousses d’ail', '12 g', '96 g'],
            ['Jus de 2 citrons', '96 g', '768 g']
          ],
          note: 'Exemple de calcul de 10 à 80 couverts, facteur 8.'
        },
        'C’est utile aussi pour les achats : tu sais s’il faut commander de l’œuf liquide ou un carton d’œufs. Pour calculer ce facteur, lis [Convertir ses recettes](' +
          SCALING +
          ').'
      ],
      [
        'Comment bien l’écrire dans ta recette',
        'Pas besoin de reprendre toutes tes recettes en une soirée. Commence par celle que tu fais aujourd’hui.',
        {
          steps: [
            [
              'Pèse ce que tu utilises',
              'Pèse dix pièces, nettoyées, et divise par dix. C’est plus précis que n’importe quel tableau.'
            ],
            [
              'Mets les grammes devant',
              'Donc 300 g d’œuf entier, et note dans la préparation que cela fait environ 6 œufs.'
            ],
            [
              'Précise ce que tu pèses',
              'Sans coquille, épluché ou seulement le jus. Sinon la personne suivante pèsera autre chose.'
            ],
            ['Laisse petit ce qui est petit', 'Une pincée ou selon le goût peut rester tel quel. Là, on goûte.']
          ]
        },
        'Une fois la recette en grammes, Savour la convertit d’un geste pour n’importe quelle quantité. Cela marche aussi sans compte : colle ta recette dans le [convertisseur de recettes gratuit](/fr/convertir-une-recette).'
      ],
      [
        'Questions fréquentes',
        'Des réponses courtes pour vérifier vite.',
        {
          faq: [
            [
              'Combien de grammes fait un œuf sans coquille ?',
              'Environ 50 grammes pour un œuf de calibre M : 17 grammes de jaune et 33 grammes de blanc.'
            ],
            [
              'Combien d’œufs pour 100 grammes de blanc ?',
              'Environ 3 œufs. Un œuf donne à peu près 33 grammes de blanc.'
            ],
            ['Combien pèse une gousse d’ail ?', 'En moyenne 3 grammes, épluchée. Les grosses gousses pèsent plus.'],
            [
              'Combien de jus donne un citron ?',
              'En moyenne 48 grammes, soit presque 50 millilitres. Un citron vert donne environ 44 grammes.'
            ],
            [
              'Combien de grammes fait une feuille de gélatine ?',
              'L’or pèse en général 2 grammes et l’argent environ 2,5 grammes. Cela varie selon la marque : regarde ton emballage.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Les poids viennent de [FoodData Central de l’USDA](' +
      USDA +
      ') et de fabricants. Ce sont des moyennes : ton produit peut être plus lourd ou plus léger.'
  }
};
