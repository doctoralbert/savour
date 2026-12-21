// Gratis gereedschap op een eigen pagina (2026-12-14), in vijf talen: recept omrekenen en de foodcost-calculator.
// tools/build-seo.mjs maakt er losse pagina's van, met het gereedschap bovenaan en daaronder korte uitleg en vragen (ook
// als FAQPage). Het gereedschap zelf: js/recept-omrekenen.js (rekent met js/features/scale.js, net als de app) en
// js/foodcost-calc.js. De calculator stond eerst in het blog "Gratis foodcost calculator"; dat artikel gaat nu over de
// verkoopprijs en verwijst hierheen, zodat er geen twee pagina's over hetzelfde zijn.
// Savour zelf rekent sinds 21-12-2026 de foodcost vanuit je recepten uit (Savour Pro): verwijs naar /foodcost.

// Kop van de lijst in de footer.
export const TOOLS_TITLE = {
  nl: 'Gratis gereedschap',
  en: 'Free tools',
  de: 'Kostenlose Werkzeuge',
  es: 'Herramientas gratis',
  fr: 'Outils gratuits'
};
// Blogartikelen die bovenaan naar een stuk gereedschap verwijzen: post-id → gereedschap.
export const POST_TOOL = {
  omrekenen: 'omrekenen',
  scaling: 'omrekenen',
  verkoopprijs: 'foodcost',
  'foodcost-berekenen': 'foodcost'
};

export const TOOLS = [
  {
    id: 'omrekenen',
    photo: 'gidsOmrekenen',
    box: 'rs-calc',
    nl: {
      slug: 'recept-omrekenen',
      menu: 'Recept omrekenen',
      short: 'Plak je recept en reken het om naar elk aantal. Gratis, zonder account.',
      title: 'Recept omrekenen naar meer of minder personen: gratis | Savour',
      desc: 'Plak je recept, vul in voor hoeveel personen je kookt en zie meteen de nieuwe hoeveelheden. Werkt met gram, liter, lepels en stuks. Gratis, zonder account.',
      h1: 'Recept omrekenen',
      lead: 'Plak je hele recept, kies hoeveel je wilt maken en zie het zoals in Savour. Gratis en zonder account.',
      noscript: 'Zet JavaScript aan om dit gereedschap te gebruiken.',
      sections: [
        [
          'Zo werkt het',
          'Plak je recept: titel, ingrediënten en bereiding mogen er allemaal in, elke regel is één ingrediënt of één stap. Daarna kies je een van drie manieren.',
          {
            steps: [
              [
                'Op aantal',
                'Vul in wat het recept maakt en wat je nodig hebt, zoals 8 en 60 personen, of 2 liter en 500 ml.'
              ],
              ['Keer een getal', 'Dubbele batch of de helft? Tik op 2× of ½×, of vul een eigen factor in.'],
              [
                'Op wat je hebt',
                'Komt er 3,5 kg asperges binnen? Vul dat in en kies het ingrediënt. De rest rekent mee.'
              ]
            ]
          }
        ],
        [
          'Wat je zelf even nakijkt',
          'De rekensom klopt, maar een grote pan gedraagt zich anders dan een kleine. Let op bij:',
          [
            'zout, kruiden en specerijen: begin lager en proef;',
            'gelatine, agar en rijsmiddel: maak eerst een kleine proef;',
            'kook- en baktijden: die rekenen niet mee.'
          ]
        ],
        [
          'Altijd kunnen omrekenen?',
          'Bewaar je recepten in Savour en je rekent ze met één tik om, ook op je telefoon in de keuken. Het originele recept blijft altijd staan. Tot 100 recepten is gratis. Meer over [omrekenen in Savour](@scale).'
        ]
      ],
      faq: [
        [
          'Hoe reken ik een recept om naar meer personen?',
          'Deel het aantal personen dat je wilt door het aantal van het recept. Vermenigvuldig elk ingrediënt met die uitkomst. Van 4 naar 10 personen is alles keer 2,5.'
        ],
        [
          'Welke eenheden worden herkend?',
          'Gram, kilo, milliliter, centiliter, deciliter, liter, theelepel, eetlepel, cup, ounce en pond (lb), en ook stuks en breuken zoals 1 ½.'
        ],
        [
          'Wat gebeurt er met “naar smaak”?',
          'Dat blijft staan zoals jij het schreef, met de opmerking dat het niet is omgerekend. Ook een regel zonder hoeveelheid verandert niet.'
        ],
        ['Wordt mijn recept bewaard?', 'Nee. Je tekst blijft op je eigen apparaat. Sluit je de pagina, dan is hij weg.']
      ]
    },
    en: {
      slug: 'en/recipe-converter',
      menu: 'Recipe converter',
      short: 'Paste your recipe and scale it to any number. Free, no account.',
      title: 'Recipe converter: scale a recipe up or down, free | Savour',
      desc: 'Paste your recipe, enter how many portions you need and see the new quantities right away. Works with grams, litres, cups, spoons and pieces. Free, no account.',
      h1: 'Recipe converter',
      lead: 'Paste your whole recipe, choose how much you want to make and see it the way Savour shows it. Free, no account.',
      noscript: 'Turn on JavaScript to use this tool.',
      sections: [
        [
          'How it works',
          'Paste your recipe: title, ingredients and method can all go in, every line is one ingredient or one step. Then pick one of three ways.',
          {
            steps: [
              [
                'By yield',
                'Enter what the recipe makes and what you need, such as 8 and 60 portions, or 2 litres and 500 ml.'
              ],
              ['Times a number', 'Double batch or half? Tap 2× or ½×.'],
              ['By what you have', '3.5 kg of asparagus came in? Enter it and choose the ingredient. The rest follows.']
            ]
          }
        ],
        [
          'What to check yourself',
          'The maths is right, but a big pan behaves differently from a small one. Watch out for:',
          [
            'salt, herbs and spices: start lower and taste;',
            'gelatine, agar and raising agents: make a small test first;',
            'cooking and baking times: these are not scaled.'
          ]
        ],
        [
          'Want to scale any time?',
          'Keep your recipes in Savour and scale them with one tap, also on your phone in the kitchen. The original recipe always stays. Up to 100 recipes is free. More about [scaling in Savour](@scale).'
        ]
      ],
      faq: [
        [
          'How do I scale a recipe for more people?',
          'Divide the number of people you need by the number in the recipe. Multiply every ingredient by the result. From 4 to 10 people means everything times 2.5.'
        ],
        [
          'Which units does it recognise?',
          'Grams, kilos, millilitres, centilitres, decilitres, litres, teaspoons, tablespoons, cups, ounces and pounds, plus pieces and fractions such as 1 ½.'
        ],
        [
          'What happens to “to taste”?',
          'It stays exactly as you wrote it, with a note that it was not scaled. A line without an amount does not change either.'
        ],
        ['Is my recipe saved?', 'No. Your text stays on your own device. Close the page and it is gone.']
      ]
    },
    de: {
      slug: 'de/rezept-umrechnen',
      menu: 'Rezept umrechnen',
      short: 'Rezept einfügen und auf jede Menge umrechnen. Kostenlos, ohne Konto.',
      title: 'Rezept umrechnen auf mehr oder weniger Personen | Savour',
      desc: 'Füge dein Rezept ein, gib die Personenzahl an und sieh sofort die neuen Mengen. Für Gramm, Liter, Löffel und Stück. Kostenlos, ohne Konto.',
      h1: 'Rezept umrechnen',
      lead: 'Ganzes Rezept einfügen, Menge wählen und es so sehen wie in Savour. Kostenlos und ohne Konto.',
      noscript: 'Aktiviere JavaScript, um dieses Werkzeug zu nutzen.',
      sections: [
        [
          'So funktioniert es',
          'Füge dein Rezept ein: Titel, Zutaten und Zubereitung dürfen alle hinein, jede Zeile ist eine Zutat oder ein Schritt. Dann wählst du einen von drei Wegen.',
          {
            steps: [
              [
                'Nach Menge',
                'Trag ein, was das Rezept ergibt und was du brauchst, zum Beispiel 8 und 60 Personen oder 2 Liter und 500 ml.'
              ],
              ['Mal eine Zahl', 'Doppelte Menge oder die Hälfte? Tipp auf 2× oder ½×.'],
              [
                'Nach dem, was du hast',
                'Es kommen 3,5 kg Spargel? Trag das ein und wähle die Zutat. Der Rest rechnet mit.'
              ]
            ]
          }
        ],
        [
          'Was du selbst prüfst',
          'Die Rechnung stimmt, aber ein großer Topf verhält sich anders als ein kleiner. Achte auf:',
          [
            'Salz, Kräuter und Gewürze: niedriger anfangen und abschmecken;',
            'Gelatine, Agar und Triebmittel: erst eine kleine Probe machen;',
            'Koch- und Backzeiten: Sie werden nicht umgerechnet.'
          ]
        ],
        [
          'Jederzeit umrechnen?',
          'Bewahre deine Rezepte in Savour auf und rechne sie mit einem Tipp um, auch auf dem Handy in der Küche. Das Original bleibt immer erhalten. Bis 100 Rezepte ist es kostenlos. Mehr über das [Umrechnen in Savour](@scale).'
        ]
      ],
      faq: [
        [
          'Wie rechne ich ein Rezept auf mehr Personen um?',
          'Teile die gewünschte Personenzahl durch die Personenzahl im Rezept. Nimm jede Zutat mal das Ergebnis. Von 4 auf 10 Personen heißt: alles mal 2,5.'
        ],
        [
          'Welche Einheiten werden erkannt?',
          'Gramm, Kilo, Milliliter, Zentiliter, Deziliter, Liter, Teelöffel, Esslöffel, Cup, Unze (oz) und Pfund (lb), dazu Stück und Brüche wie 1 ½.'
        ],
        [
          'Was passiert mit „nach Geschmack“?',
          'Das bleibt so stehen, wie du es geschrieben hast, mit dem Hinweis, dass es nicht umgerechnet wurde. Auch eine Zeile ohne Menge ändert sich nicht.'
        ],
        [
          'Wird mein Rezept gespeichert?',
          'Nein. Dein Text bleibt auf deinem eigenen Gerät. Schließt du die Seite, ist er weg.'
        ]
      ]
    },
    es: {
      slug: 'es/convertir-receta',
      menu: 'Convertir receta',
      short: 'Pega tu receta y conviértela a cualquier cantidad. Gratis, sin cuenta.',
      title: 'Convertir una receta a más o menos personas: gratis | Savour',
      desc: 'Pega tu receta, indica para cuántas personas cocinas y ve al momento las nuevas cantidades. Con gramos, litros, cucharadas y unidades. Gratis, sin cuenta.',
      h1: 'Convertir una receta',
      lead: 'Pega tu receta entera, elige cuánto quieres hacer y mírala como en Savour. Gratis y sin cuenta.',
      noscript: 'Activa JavaScript para usar esta herramienta.',
      sections: [
        [
          'Cómo funciona',
          'Pega tu receta: título, ingredientes y elaboración pueden ir todos, cada línea es un ingrediente o un paso. Después eliges una de tres formas.',
          {
            steps: [
              [
                'Por cantidad',
                'Indica lo que da la receta y lo que necesitas, como 8 y 60 personas, o 2 litros y 500 ml.'
              ],
              ['Por un número', '¿El doble o la mitad? Toca 2× o ½×.'],
              [
                'Por lo que tienes',
                '¿Han llegado 3,5 kg de espárragos? Indícalo y elige el ingrediente. El resto se calcula solo.'
              ]
            ]
          }
        ],
        [
          'Lo que revisas tú',
          'La cuenta es correcta, pero una olla grande no se comporta como una pequeña. Ojo con:',
          [
            'la sal, las hierbas y las especias: empieza con menos y prueba;',
            'la gelatina, el agar y los impulsores: haz antes una prueba pequeña;',
            'los tiempos de cocción y horneado: no se convierten.'
          ]
        ],
        [
          '¿Quieres convertir siempre que quieras?',
          'Guarda tus recetas en Savour y conviértelas de un toque, también en el móvil en la cocina. La receta original siempre se queda. Hasta 100 recetas es gratis. Más sobre [escalar recetas en Savour](@scale).'
        ]
      ],
      faq: [
        [
          '¿Cómo convierto una receta para más personas?',
          'Divide las personas que necesitas entre las de la receta. Multiplica cada ingrediente por el resultado. De 4 a 10 personas, todo por 2,5.'
        ],
        [
          '¿Qué unidades reconoce?',
          'Gramos, kilos, mililitros, centilitros, decilitros, litros, cucharaditas, cucharadas, cups, onzas (oz) y libras (lb), además de unidades y fracciones como 1 ½.'
        ],
        [
          '¿Qué pasa con “al gusto”?',
          'Se queda tal como lo escribiste, con la nota de que no se ha convertido. Una línea sin cantidad tampoco cambia.'
        ],
        ['¿Se guarda mi receta?', 'No. Tu texto se queda en tu propio dispositivo. Si cierras la página, desaparece.']
      ]
    },
    fr: {
      slug: 'fr/convertir-une-recette',
      menu: 'Convertir une recette',
      short: 'Colle ta recette et convertis-la à toute quantité. Gratuit, sans compte.',
      title: 'Convertir une recette pour plus ou moins de personnes | Savour',
      desc: 'Colle ta recette, indique le nombre de personnes et vois aussitôt les nouvelles quantités. En grammes, litres, cuillères et pièces. Gratuit, sans compte.',
      h1: 'Convertir une recette',
      lead: 'Colle ta recette entière, choisis combien tu veux en faire et vois-la comme dans Savour. Gratuit et sans compte.',
      noscript: 'Active JavaScript pour utiliser cet outil.',
      sections: [
        [
          'Comment ça marche',
          'Colle ta recette : titre, ingrédients et préparation peuvent tous y être, chaque ligne est un ingrédient ou une étape. Ensuite, choisis une des trois façons.',
          {
            steps: [
              [
                'Par quantité',
                'Indique ce que donne la recette et ce qu’il te faut, par exemple 8 et 60 personnes, ou 2 litres et 500 ml.'
              ],
              ['Fois un nombre', 'Le double ou la moitié ? Touche 2× ou ½×.'],
              ['Selon ce que tu as', 'Tu reçois 3,5 kg d’asperges ? Indique-le et choisis l’ingrédient. Le reste suit.']
            ]
          }
        ],
        [
          'Ce que tu vérifies toi-même',
          'Le calcul est juste, mais une grande casserole ne se comporte pas comme une petite. Fais attention :',
          [
            'au sel, aux herbes et aux épices : commence plus bas et goûte ;',
            'à la gélatine, à l’agar et aux levures : fais d’abord un petit essai ;',
            'aux temps de cuisson : ils ne sont pas convertis.'
          ]
        ],
        [
          'Convertir quand tu veux ?',
          'Garde tes recettes dans Savour et convertis-les d’un geste, aussi sur ton téléphone en cuisine. La recette d’origine reste toujours là. Jusqu’à 100 recettes, c’est gratuit. En savoir plus sur [la conversion dans Savour](@scale).'
        ]
      ],
      faq: [
        [
          'Comment convertir une recette pour plus de personnes ?',
          'Divise le nombre de personnes voulu par celui de la recette. Multiplie chaque ingrédient par le résultat. De 4 à 10 personnes, tout est multiplié par 2,5.'
        ],
        [
          'Quelles unités sont reconnues ?',
          'Grammes, kilos, millilitres, centilitres, décilitres, litres, cuillères à café et à soupe, cups, onces (oz) et livres (lb), ainsi que les pièces et les fractions comme 1 ½.'
        ],
        [
          'Que devient « selon le goût » ?',
          'Cela reste tel que tu l’as écrit, avec la mention que ce n’est pas converti. Une ligne sans quantité ne change pas non plus.'
        ],
        [
          'Ma recette est-elle enregistrée ?',
          'Non. Ton texte reste sur ton appareil. Si tu fermes la page, il disparaît.'
        ]
      ]
    }
  },
  {
    id: 'foodcost',
    photo: 'blogVerkoopprijs',
    box: 'fc-calc',
    nl: {
      slug: 'foodcost-calculator',
      menu: 'Foodcost-calculator',
      short: 'Reken kostprijs, verkoopprijs en marge per bord uit. Gratis, zonder account.',
      title: 'Gratis foodcost-calculator: kostprijs per gerecht | Savour',
      desc: 'Reken de kostprijs per portie uit, met snijverlies. Kies je doel-foodcost en zie meteen de adviesprijs en de marge per bord. Gratis, zonder account.',
      h1: 'Gratis foodcost-calculator',
      lead: 'Vul je ingrediënten in en zie meteen wat een portie kost, welke prijs erbij past en wat je per bord overhoudt. Gratis en zonder account.',
      noscript: 'Zet JavaScript aan om de calculator te gebruiken.',
      sections: [
        [
          'Zo gebruik je hem',
          'Weet je niet waar je moet beginnen? Kies Voorbeeld.',
          {
            steps: [
              [
                'Ingrediënten',
                'Per ingrediënt de hoeveelheid, de inkoopprijs en waar die prijs voor geldt (per kilo, liter of stuk).'
              ],
              [
                'Opbrengst',
                'Het deel dat overblijft na schoonmaken of uitbenen. Haal je 850 gram uit een kilo, vul dan 85 in.'
              ],
              ['Porties', 'Voor hoeveel porties het recept is. De calculator deelt de kosten daardoor.'],
              [
                'Doel en prijs',
                'Schuif je doel-foodcost en lees de adviesprijs af, of vul je eigen kaartprijs in voor je foodcost en marge.'
              ]
            ]
          }
        ],
        [
          'Verder lezen',
          'Hoe je de bordkost opbouwt, met een volledig voorbeeld: [foodcost berekenen](/blog/foodcost-berekenen). Wat je daarna voor het bord vraagt: [verkoopprijs berekenen](/blog/gratis-foodcost-calculator). Savour rekent het met Savour Pro vanuit je eigen recepten uit, meteen met richtprijzen: [Foodcost](/foodcost).'
        ]
      ],
      faq: [
        [
          'Hoe bereken je de foodcost van een gerecht?',
          'Tel de kosten van alle ingrediënten per portie op en deel dat door de verkoopprijs zonder btw. Keer 100 is je foodcostpercentage. Een bord van € 6,40 dat je voor € 21,50 verkoopt, heeft 29,8% foodcost.'
        ],
        ['Moet ik met of zonder btw rekenen?', 'Zonder btw, aan beide kanten: de inkoopprijs en de verkoopprijs.'],
        [
          'Welke foodcost is goed?',
          'Dat hangt af van je concept, je kaart en je andere kosten. Daarom kies je het doel zelf. De 30% waarmee de calculator begint is een startpunt, geen norm.'
        ],
        [
          'Worden mijn gegevens bewaard?',
          'Alleen in je eigen browser, zodat je later verder kunt. Savour krijgt ze niet. Met Leegmaken zijn ze weg.'
        ]
      ]
    },
    en: {
      slug: 'en/food-cost-calculator',
      menu: 'Food cost calculator',
      short: 'Work out cost, menu price and margin per plate. Free, no account.',
      title: 'Free food cost calculator: cost per dish | Savour',
      desc: 'Work out the cost per portion, including trim loss. Choose your target food cost and see the suggested price and margin per plate. Free, no account.',
      h1: 'Free food cost calculator',
      lead: 'Enter your ingredients and see right away what a portion costs, which price fits and what you keep per plate. Free, no account.',
      noscript: 'Turn on JavaScript to use the calculator.',
      sections: [
        [
          'How to use it',
          'Not sure where to start? Choose Example.',
          {
            steps: [
              [
                'Ingredients',
                'Per ingredient the quantity, the purchase price and what that price is for (per kilo, litre or piece).'
              ],
              ['Yield', 'The share left after trimming or boning. If you get 850 grams from a kilo, enter 85.'],
              ['Portions', 'How many portions the recipe makes. The calculator divides the cost by it.'],
              [
                'Target and price',
                'Slide your target food cost and read the suggested price, or enter your own menu price for your food cost and margin.'
              ]
            ]
          }
        ],
        [
          'Read more',
          'How to build up the plate cost, with a full example: [how to calculate food cost](/en/blog/how-to-calculate-food-cost). What to charge for the plate: [menu pricing](/en/blog/free-food-cost-calculator). With Savour Pro, Savour works it out from your own recipes, straight away with guide prices: [Food cost](/en/food-cost).'
        ]
      ],
      faq: [
        [
          'How do you calculate the food cost of a dish?',
          'Add up the cost of all ingredients per portion and divide it by the selling price before tax. Times 100 is your food cost percentage. A plate that costs 6.40 and sells for 21.50 has a food cost of 29.8%.'
        ],
        [
          'Do I calculate with or without tax?',
          'Without tax, on both sides: the purchase price and the selling price.'
        ],
        [
          'What is a good food cost?',
          'That depends on your concept, your menu and your other costs. So you choose the target yourself. The 30% the calculator starts with is a starting point, not a rule.'
        ],
        [
          'Is my data saved?',
          'Only in your own browser, so you can carry on later. Savour does not receive it. Clear removes it.'
        ]
      ]
    },
    de: {
      slug: 'de/wareneinsatz-rechner',
      menu: 'Wareneinsatz-Rechner',
      short: 'Kosten, Verkaufspreis und Rohertrag pro Teller berechnen. Kostenlos, ohne Konto.',
      title: 'Kostenloser Wareneinsatz-Rechner pro Gericht | Savour',
      desc: 'Kosten pro Portion mit Putzverlust berechnen, Ziel-Wareneinsatz wählen und sofort Preisvorschlag und Rohertrag pro Teller sehen. Kostenlos, ohne Konto.',
      h1: 'Kostenloser Wareneinsatz-Rechner',
      lead: 'Trag deine Zutaten ein und sieh sofort, was eine Portion kostet, welcher Preis passt und was pro Teller übrig bleibt. Kostenlos und ohne Konto.',
      noscript: 'Aktiviere JavaScript, um den Rechner zu nutzen.',
      sections: [
        [
          'So nutzt du ihn',
          'Unsicher, wo du anfangen sollst? Wähle Beispiel.',
          {
            steps: [
              [
                'Zutaten',
                'Pro Zutat die Menge, den Einkaufspreis und wofür dieser Preis gilt (pro Kilo, Liter oder Stück).'
              ],
              [
                'Ausbeute',
                'Der Teil, der nach dem Putzen oder Auslösen übrig bleibt. Bekommst du 850 Gramm aus einem Kilo, trag 85 ein.'
              ],
              ['Portionen', 'Für wie viele Portionen das Rezept ist. Der Rechner teilt die Kosten dadurch.'],
              [
                'Ziel und Preis',
                'Schiebe deinen Ziel-Wareneinsatz und lies den Preisvorschlag ab, oder trag deinen eigenen Kartenpreis für Wareneinsatz und Rohertrag ein.'
              ]
            ]
          }
        ],
        [
          'Weiterlesen',
          'Wie du die Kosten pro Teller aufbaust, mit vollständigem Beispiel: [Wareneinsatz berechnen](/de/blog/wareneinsatz-berechnen). Was du danach für den Teller verlangst: [Verkaufspreis berechnen](/de/blog/wareneinsatz-rechner-kostenlos). Mit Savour Pro rechnet Savour es aus deinen eigenen Rezepten aus, sofort mit Richtpreisen: [Wareneinsatz](/de/wareneinsatz).'
        ]
      ],
      faq: [
        [
          'Wie berechnet man den Wareneinsatz eines Gerichts?',
          'Zähl die Kosten aller Zutaten pro Portion zusammen und teile sie durch den Netto-Verkaufspreis. Mal 100 ist dein Wareneinsatz in Prozent. Ein Teller für 6,40 €, den du für 21,50 € verkaufst, hat 29,8 % Wareneinsatz.'
        ],
        ['Rechne ich netto oder brutto?', 'Netto, auf beiden Seiten: beim Einkaufspreis und beim Verkaufspreis.'],
        [
          'Welcher Wareneinsatz ist gut?',
          'Das hängt von deinem Konzept, deiner Karte und deinen übrigen Kosten ab. Darum wählst du das Ziel selbst. Die 30 %, mit denen der Rechner beginnt, sind ein Startpunkt, keine Norm.'
        ],
        [
          'Werden meine Daten gespeichert?',
          'Nur in deinem eigenen Browser, damit du später weitermachen kannst. Savour erhält sie nicht. Mit Leeren sind sie weg.'
        ]
      ]
    },
    es: {
      slug: 'es/calculadora-food-cost',
      menu: 'Calculadora de food cost',
      short: 'Calcula el coste, el precio de venta y el margen por plato. Gratis, sin cuenta.',
      title: 'Calculadora de food cost gratis: coste por plato | Savour',
      desc: 'Calcula el coste por ración, con la merma incluida. Elige tu food cost objetivo y ve el precio sugerido y el margen por plato. Gratis, sin cuenta.',
      h1: 'Calculadora de food cost gratis',
      lead: 'Introduce tus ingredientes y ve al momento lo que cuesta una ración, qué precio encaja y cuánto te queda por plato. Gratis y sin cuenta.',
      noscript: 'Activa JavaScript para usar la calculadora.',
      sections: [
        [
          'Cómo se usa',
          '¿No sabes por dónde empezar? Elige Ejemplo.',
          {
            steps: [
              [
                'Ingredientes',
                'Por ingrediente, la cantidad, el precio de compra y a qué se refiere ese precio (por kilo, litro o unidad).'
              ],
              [
                'Rendimiento',
                'La parte que queda después de limpiar o deshuesar. Si sacas 850 gramos de un kilo, introduce 85.'
              ],
              ['Raciones', 'Cuántas raciones da la receta. La calculadora divide el coste entre ellas.'],
              [
                'Objetivo y precio',
                'Mueve tu food cost objetivo y lee el precio sugerido, o introduce tu propio precio de carta para ver tu food cost y margen.'
              ]
            ]
          }
        ],
        [
          'Sigue leyendo',
          'Cómo calcular el coste del plato, con un ejemplo completo: [calcular el food cost](/es/blog/como-calcular-food-cost). Cuánto cobrar después: [calcular el precio de venta](/es/blog/calculadora-food-cost-gratis). Con Savour Pro, Savour lo calcula a partir de tus propias recetas, al momento con precios orientativos: [Escandallo](/es/escandallo).'
        ]
      ],
      faq: [
        [
          '¿Cómo se calcula el food cost de un plato?',
          'Suma el coste de todos los ingredientes por ración y divídelo entre el precio de venta sin IVA. Por 100 es tu porcentaje de food cost. Un plato que cuesta 6,40 € y se vende a 21,50 € tiene un food cost del 29,8 %.'
        ],
        ['¿Calculo con o sin IVA?', 'Sin IVA, en ambos lados: el precio de compra y el de venta.'],
        [
          '¿Qué food cost es bueno?',
          'Depende de tu concepto, tu carta y tus otros gastos. Por eso eliges tú el objetivo. El 30 % con el que empieza la calculadora es un punto de partida, no una norma.'
        ],
        [
          '¿Se guardan mis datos?',
          'Solo en tu propio navegador, para que puedas seguir después. Savour no los recibe. Con Vaciar desaparecen.'
        ]
      ]
    },
    fr: {
      slug: 'fr/calculateur-food-cost',
      menu: 'Calculateur de food cost',
      short: 'Calcule le coût, le prix de vente et la marge par assiette. Gratuit, sans compte.',
      title: 'Calculateur de food cost gratuit : coût par plat | Savour',
      desc: 'Calcule le coût par portion, pertes au parage comprises. Choisis ton food cost cible et vois le prix conseillé et la marge par assiette. Gratuit, sans compte.',
      h1: 'Calculateur de food cost gratuit',
      lead: 'Saisis tes ingrédients et vois aussitôt ce que coûte une portion, quel prix convient et ce qu’il te reste par assiette. Gratuit et sans compte.',
      noscript: 'Active JavaScript pour utiliser le calculateur.',
      sections: [
        [
          'Comment l’utiliser',
          'Tu ne sais pas par où commencer ? Choisis Exemple.',
          {
            steps: [
              [
                'Ingrédients',
                'Pour chaque ingrédient, la quantité, le prix d’achat et l’unité de ce prix (au kilo, au litre ou à la pièce).'
              ],
              [
                'Rendement',
                'La part qui reste après parage ou désossage. Si tu obtiens 850 grammes d’un kilo, saisis 85.'
              ],
              ['Portions', 'Le nombre de portions de la recette. Le calculateur divise le coût par ce nombre.'],
              [
                'Objectif et prix',
                'Fais glisser ton food cost cible et lis le prix conseillé, ou saisis ton propre prix carte pour ton food cost et ta marge.'
              ]
            ]
          }
        ],
        [
          'À lire ensuite',
          'Comment établir le coût de l’assiette, avec un exemple complet : [calculer le food cost](/fr/blog/calculer-food-cost). Combien demander ensuite : [calculer le prix de vente](/fr/blog/calculateur-food-cost-gratuit). Avec Savour Pro, Savour le calcule à partir de tes propres recettes, tout de suite avec des prix indicatifs : [Food cost](/fr/food-cost).'
        ]
      ],
      faq: [
        [
          'Comment calculer le food cost d’un plat ?',
          'Additionne le coût de tous les ingrédients par portion et divise-le par le prix de vente HT. Fois 100, c’est ton food cost en pourcentage. Une assiette à 6,40 € vendue 21,50 € a un food cost de 29,8 %.'
        ],
        ['Je calcule avec ou sans TVA ?', 'Sans TVA, des deux côtés : le prix d’achat et le prix de vente.'],
        [
          'Quel est un bon food cost ?',
          'Cela dépend de ton concept, de ta carte et de tes autres coûts. Tu choisis donc la cible toi-même. Les 30 % du départ sont un point de repère, pas une norme.'
        ],
        [
          'Mes données sont-elles enregistrées ?',
          'Seulement dans ton propre navigateur, pour que tu puisses reprendre plus tard. Savour ne les reçoit pas. Vider les efface.'
        ]
      ]
    }
  }
];
