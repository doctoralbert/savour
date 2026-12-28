// Uitbreiding van de voor-wiepagina's, groep 5 (28 december 2026): patissiers, bartenders en ijsmakers, in vijf talen,
// op vragen uit Search Console. Zelfde opbouw en regels als tools/site-verdieping-groep1.mjs. Bedragen, grammen en
// milliliters zijn rekenvoorbeelden en staan ook zo op de pagina.
export const GROEP5 = {
  patisserie: {
    nl: {
      kop: {
        title: 'Patisserie recepten omrekenen op stuks en gram | Savour',
        desc: 'Bakkerspercentages naar gram, een taart in een andere vorm en de planning van een entremet. Met rekenvoorbeelden en een app voor patissiers en banketbakkers.'
      },
      faq: [
        [
          'Hoe reken ik een taart om naar een grotere vorm?',
          'Deel de nieuwe diameter door de oude en vermenigvuldig de uitkomst met zichzelf. Van 20 naar 24 cm is dat 1,44 keer het recept, bij dezelfde hoogte.'
        ],
        [
          'Hoe reken ik eieren om naar gram?',
          'Weeg ze zonder schaal, dan klopt elke serie. De gangbare gewichten staan in [hoeveel weegt een ei](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ]
      ],
      sections: [
        [
          'Van bakkerspercentages naar gram',
          'Bij bakkerspercentages is de bloem altijd 100% en reken je de rest daarvan uit. Tel alle percentages op, deel je deeggewicht door dat totaal en je weet hoeveel bloem je nodig hebt.',
          {
            head: ['Ingrediënt', 'Percentage', 'Voor 10 kg deeg'],
            rows: [
              ['Bloem', '100%', '5.882 g'],
              ['Water', '65%', '3.824 g'],
              ['Zout', '2%', '118 g'],
              ['Gist', '3%', '176 g'],
              ['Samen', '170%', '10.000 g']
            ],
            note: 'Rekenvoorbeeld: 10.000 ÷ 1,70 = 5.882 g bloem.'
          },
          'Savour rekent niet met percentages. Zet het recept één keer in gram neer, daarna rekent Savour elke serie om. Weet je hoeveel bloem je hebt, vul die dan in bij “Ik heb”.'
        ],
        [
          'Dezelfde taart in een andere vorm',
          'Een vorm van 24 cm lijkt weinig groter dan een van 20 cm, maar er gaat bijna anderhalf keer zoveel in. Vul deze factor in bij het omrekenen.',
          {
            head: ['Van 20 cm naar', 'Factor', '500 g beslag wordt'],
            rows: [
              ['18 cm', '0,81', '405 g'],
              ['22 cm', '1,21', '605 g'],
              ['24 cm', '1,44', '720 g'],
              ['26 cm', '1,69', '845 g'],
              ['28 cm', '1,96', '980 g']
            ],
            note: 'Voor ronde vormen met dezelfde hoogte. Een grotere taart bakt anders: kijk naar de gaarheid, niet naar de klok.'
          },
          'Snel iets uitrekenen zonder account kan met de gratis [omrekenhulp](@tool:omrekenen). Meer handvatten staan in [recepten opschalen zonder fouten](@post:en/blog/scaling-recipes-without-errors).'
        ],
        [
          'Een entremet plannen',
          'Een entremet maak je niet op één dag. Zet per dag op de [mep-lijst](@feature:mep) wat er klaar moet zijn.',
          {
            head: ['Wanneer', 'Wat je doet'],
            rows: [
              ['Dag 1', 'Biscuit bakken, insert maken en invriezen'],
              ['Dag 2', 'Mousse maken, opbouwen in de ring en invriezen'],
              ['Dag 3', 'Glaceren, afwerken en rustig laten ontdooien in de koeling'],
              ['Dag van uitgifte', 'Snijden, garneren en de vitrine vullen']
            ],
            note: 'Voorbeeld van een planning. Pas hem aan op je eigen recept en vriezer.'
          }
        ],
        [
          'Zo schrijf je een patisserierecept dat iedereen kan maken',
          'In de patisserie maken kleine verschillen een groot verschil. Schrijf daarom op wat jij vanzelf doet.',
          {
            check: [
              'Alles in gram, ook eieren, vanille en water.',
              'Bij chocolade het cacaopercentage en de temperaturen.',
              'Bij gelatine het soort en het aantal gram, niet alleen “3 blaadjes”.',
              'De maat van de vorm of ring, en het gewicht per stuk.',
              'De oventemperatuur en of het hetelucht is.',
              'Waaraan je ziet dat het goed is: kleur, glans of dikte.'
            ]
          },
          'Een vaste indeling vind je in [receptkaart: een sjabloon](@post:en/blog/recipe-card-template).'
        ],
        [
          'Wat kost één gebakje?',
          'Reken per stuk, met de verpakking erbij. Daarna weet je of je verkoopprijs klopt.',
          {
            head: ['Onderdeel', 'Per stuk'],
            rows: [
              ['Deeg en vulling', '€ 0,62'],
              ['Garnituur', '€ 0,18'],
              ['Kartonnetje en doosje', '€ 0,10'],
              ['Samen', '€ 0,90']
            ],
            note: 'Voorbeeld. Verkoop je het voor € 3,60 zonder btw, dan is je foodcost 25%.'
          },
          'Je eigen gebak reken je uit met [kostprijs in Savour](@feature:foodcost) of met de gratis [foodcost calculator](@tool:foodcost). Vergeet ook je uren niet: zie [kosten en marges in de horeca](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Pastry recipes: scale by pieces and tin size | Savour',
        desc: 'Baker’s percentages to grams, a cake in another tin and planning an entremet. With worked examples and a recipe app for pastry chefs and bakers.'
      },
      faq: [
        [
          'How do I scale a cake to a bigger tin?',
          'Divide the new diameter by the old one and multiply the result by itself. From 20 to 24 cm that is 1.44 times the recipe, at the same height.'
        ],
        [
          'How do I convert eggs to grams?',
          'Weigh them without the shell, so every batch is right. Usual weights are in [how much does an egg weigh](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ]
      ],
      sections: [
        [
          'From baker’s percentages to grams',
          'In baker’s percentages the flour is always 100% and everything else is worked out from it. Add up all percentages, divide your dough weight by that total and you know how much flour you need.',
          {
            head: ['Ingredient', 'Percentage', 'For 10 kg of dough'],
            rows: [
              ['Flour', '100%', '5,882 g'],
              ['Water', '65%', '3,824 g'],
              ['Salt', '2%', '118 g'],
              ['Yeast', '3%', '176 g'],
              ['Total', '170%', '10,000 g']
            ],
            note: 'Worked example: 10,000 ÷ 1.70 = 5,882 g of flour.'
          },
          'Savour does not calculate with percentages. Enter the recipe in grams once, and Savour scales every batch from there. If you know how much flour you have, enter it under “I have”.'
        ],
        [
          'The same cake in another tin',
          'A 24 cm tin looks only slightly bigger than a 20 cm one, but it holds almost one and a half times as much. Use this factor when you scale.',
          {
            head: ['From 20 cm to', 'Factor', '500 g of batter becomes'],
            rows: [
              ['18 cm', '0.81', '405 g'],
              ['22 cm', '1.21', '605 g'],
              ['24 cm', '1.44', '720 g'],
              ['26 cm', '1.69', '845 g'],
              ['28 cm', '1.96', '980 g']
            ],
            note: 'For round tins of the same height. A larger cake bakes differently: go by doneness, not by the clock.'
          },
          'For a quick sum without an account, use the free [recipe converter](@tool:omrekenen). More pointers are in [scaling recipes without errors](@post:en/blog/scaling-recipes-without-errors).'
        ],
        [
          'Planning an entremet',
          'You do not make an entremet in one day. Put on the [prep list](@feature:mep) what has to be ready each day.',
          {
            head: ['When', 'What you do'],
            rows: [
              ['Day 1', 'Bake the sponge, make the insert and freeze it'],
              ['Day 2', 'Make the mousse, assemble in the ring and freeze'],
              ['Day 3', 'Glaze, finish and thaw slowly in the fridge'],
              ['Day of service', 'Cut, garnish and fill the display case']
            ],
            note: 'An example schedule. Adapt it to your own recipe and freezer.'
          }
        ],
        [
          'How to write a pastry recipe anyone can make',
          'In pastry small differences matter a lot. So write down what you do without thinking.',
          {
            check: [
              'Everything in grams, including eggs, vanilla and water.',
              'For chocolate, the cocoa percentage and the temperatures.',
              'For gelatine, the type and the grams, not just “3 leaves”.',
              'The size of the tin or ring, and the weight per piece.',
              'The oven temperature and whether the fan is on.',
              'How you can tell it is right: colour, shine or thickness.'
            ]
          },
          'For a fixed layout, see our [recipe card template](@post:en/blog/recipe-card-template).'
        ],
        [
          'What does one pastry cost?',
          'Work it out per piece, packaging included. Then you know whether your selling price is right.',
          {
            head: ['Component', 'Per piece'],
            rows: [
              ['Dough and filling', '€0.62'],
              ['Garnish', '€0.18'],
              ['Card and box', '€0.10'],
              ['Total', '€0.90']
            ],
            note: 'Example. If you sell it for €3.60 excluding VAT, your food cost is 25%.'
          },
          'Work out your own pastries with [food cost in Savour](@feature:foodcost) or the free [food cost calculator](@tool:foodcost). Do not forget your hours: see [restaurant costs and margins](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Patisserie-Rezepte umrechnen: Stück und Form | Savour',
        desc: 'Bäckerprozente in Gramm, eine Torte in einer anderen Form und die Planung eines Entremets. Mit Rechenbeispielen und Rezept-App für Patissiers und Konditoren.'
      },
      faq: [
        [
          'Wie rechne ich eine Torte auf eine größere Form um?',
          'Teile den neuen Durchmesser durch den alten und nimm das Ergebnis mit sich selbst mal. Von 20 auf 24 cm ist das 1,44-mal das Rezept, bei gleicher Höhe.'
        ],
        [
          'Wie rechne ich Eier in Gramm um?',
          'Wiege sie ohne Schale, dann stimmt jede Charge. Übliche Gewichte stehen in [wie viel wiegt ein Ei](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ]
      ],
      sections: [
        [
          'Von Bäckerprozenten zu Gramm',
          'Bei Bäckerprozenten ist das Mehl immer 100 %, alles andere wird davon berechnet. Zähle alle Prozente zusammen, teile dein Teiggewicht durch diese Summe und du weißt, wie viel Mehl du brauchst.',
          {
            head: ['Zutat', 'Prozent', 'Für 10 kg Teig'],
            rows: [
              ['Mehl', '100 %', '5.882 g'],
              ['Wasser', '65 %', '3.824 g'],
              ['Salz', '2 %', '118 g'],
              ['Hefe', '3 %', '176 g'],
              ['Zusammen', '170 %', '10.000 g']
            ],
            note: 'Rechenbeispiel: 10.000 ÷ 1,70 = 5.882 g Mehl.'
          },
          'Savour rechnet nicht mit Prozenten. Trag das Rezept einmal in Gramm ein, danach rechnet Savour jede Charge um. Weißt du, wie viel Mehl du hast, trag es bei „Ich habe“ ein.'
        ],
        [
          'Dieselbe Torte in einer anderen Form',
          'Eine Form mit 24 cm wirkt kaum größer als eine mit 20 cm, fasst aber fast anderthalbmal so viel. Nimm diesen Faktor beim Umrechnen.',
          {
            head: ['Von 20 cm auf', 'Faktor', 'Aus 500 g Masse werden'],
            rows: [
              ['18 cm', '0,81', '405 g'],
              ['22 cm', '1,21', '605 g'],
              ['24 cm', '1,44', '720 g'],
              ['26 cm', '1,69', '845 g'],
              ['28 cm', '1,96', '980 g']
            ],
            note: 'Für runde Formen mit gleicher Höhe. Eine größere Torte bäckt anders: Achte auf den Garpunkt, nicht auf die Uhr.'
          },
          'Schnell etwas ausrechnen geht ohne Konto mit dem kostenlosen [Rezeptrechner](@tool:omrekenen). Mehr dazu in [Rezepte hochrechnen ohne Fehler](@post:en/blog/scaling-recipes-without-errors).'
        ],
        [
          'Ein Entremet planen',
          'Ein Entremet entsteht nicht an einem Tag. Schreib auf die [MEP-Liste](@feature:mep), was an welchem Tag fertig sein muss.',
          {
            head: ['Wann', 'Was du machst'],
            rows: [
              ['Tag 1', 'Biskuit backen, Insert herstellen und einfrieren'],
              ['Tag 2', 'Mousse herstellen, im Ring aufbauen und einfrieren'],
              ['Tag 3', 'Glasieren, fertigstellen und langsam im Kühlschrank auftauen'],
              ['Tag der Ausgabe', 'Schneiden, garnieren und die Vitrine füllen']
            ],
            note: 'Beispiel für eine Planung. Passe sie an dein Rezept und deinen Froster an.'
          }
        ],
        [
          'So schreibst du ein Patisserie-Rezept, das jeder umsetzen kann',
          'In der Patisserie machen kleine Unterschiede viel aus. Schreib deshalb auf, was du von selbst machst.',
          {
            check: [
              'Alles in Gramm, auch Eier, Vanille und Wasser.',
              'Bei Schokolade den Kakaoanteil und die Temperaturen.',
              'Bei Gelatine die Sorte und das Gewicht, nicht nur „3 Blatt“.',
              'Die Größe von Form oder Ring und das Gewicht pro Stück.',
              'Die Ofentemperatur und ob mit Umluft gebacken wird.',
              'Woran man sieht, dass es stimmt: Farbe, Glanz oder Konsistenz.'
            ]
          },
          'Einen festen Aufbau findest du in der [Vorlage für Rezeptkarten](@post:en/blog/recipe-card-template).'
        ],
        [
          'Was kostet ein einzelnes Törtchen?',
          'Rechne pro Stück, mit Verpackung. Dann weißt du, ob dein Verkaufspreis passt.',
          {
            head: ['Komponente', 'Pro Stück'],
            rows: [
              ['Teig und Füllung', '0,62 €'],
              ['Garnitur', '0,18 €'],
              ['Unterlage und Schachtel', '0,10 €'],
              ['Zusammen', '0,90 €']
            ],
            note: 'Beispiel. Verkaufst du es für 3,60 € netto, liegt dein Wareneinsatz bei 25 %.'
          },
          'Deine eigenen Stücke berechnest du mit dem [Wareneinsatz in Savour](@feature:foodcost) oder mit dem kostenlosen [Wareneinsatzrechner](@tool:foodcost). Vergiss deine Arbeitszeit nicht: siehe [Kosten und Margen im Restaurant](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Recetas de pastelería: escalar por piezas y molde | Savour',
        desc: 'Del porcentaje panadero a gramos, una tarta en otro molde y la planificación de un entremet. Con ejemplos y una app para pasteleros y reposteros.'
      },
      faq: [
        [
          '¿Cómo adapto una tarta a un molde más grande?',
          'Divide el diámetro nuevo entre el antiguo y multiplica el resultado por sí mismo. De 20 a 24 cm son 1,44 veces la receta, con la misma altura.'
        ],
        [
          '¿Cómo paso los huevos a gramos?',
          'Pésalos sin cáscara y cada tanda saldrá igual. Los pesos habituales están en [cuánto pesa un huevo](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ]
      ],
      sections: [
        [
          'Del porcentaje panadero a gramos',
          'En el porcentaje panadero la harina es siempre el 100 % y el resto se calcula a partir de ella. Suma todos los porcentajes, divide el peso de la masa entre ese total y sabrás cuánta harina necesitas.',
          {
            head: ['Ingrediente', 'Porcentaje', 'Para 10 kg de masa'],
            rows: [
              ['Harina', '100 %', '5882 g'],
              ['Agua', '65 %', '3824 g'],
              ['Sal', '2 %', '118 g'],
              ['Levadura', '3 %', '176 g'],
              ['Total', '170 %', '10 000 g']
            ],
            note: 'Ejemplo: 10 000 ÷ 1,70 = 5882 g de harina.'
          },
          'Savour no calcula con porcentajes. Escribe la receta una vez en gramos y Savour calcula cada tanda. Si sabes cuánta harina tienes, escríbela en «Tengo».'
        ],
        [
          'La misma tarta en otro molde',
          'Un molde de 24 cm parece poco más grande que uno de 20 cm, pero le cabe casi una vez y media. Usa este factor al escalar.',
          {
            head: ['De 20 cm a', 'Factor', '500 g de masa pasan a'],
            rows: [
              ['18 cm', '0,81', '405 g'],
              ['22 cm', '1,21', '605 g'],
              ['24 cm', '1,44', '720 g'],
              ['26 cm', '1,69', '845 g'],
              ['28 cm', '1,96', '980 g']
            ],
            note: 'Para moldes redondos de la misma altura. Una tarta más grande se hornea de otra manera: guíate por la cocción, no por el reloj.'
          },
          'Para un cálculo rápido sin cuenta, usa el [conversor de recetas](@tool:omrekenen) gratuito. Más consejos en [escalar recetas sin errores](@post:en/blog/scaling-recipes-without-errors).'
        ],
        [
          'Planificar un entremet',
          'Un entremet no se hace en un día. Pon en la [lista MEP](@feature:mep) lo que debe estar listo cada día.',
          {
            head: ['Cuándo', 'Qué haces'],
            rows: [
              ['Día 1', 'Hornear el bizcocho, hacer el inserto y congelarlo'],
              ['Día 2', 'Hacer la mousse, montar en el aro y congelar'],
              ['Día 3', 'Glasear, decorar y descongelar despacio en la nevera'],
              ['Día de venta', 'Cortar, decorar y llenar la vitrina']
            ],
            note: 'Ejemplo de planificación. Adáptala a tu receta y a tu congelador.'
          }
        ],
        [
          'Cómo escribir una receta de pastelería que cualquiera pueda hacer',
          'En pastelería las pequeñas diferencias cuentan mucho. Por eso, escribe lo que tú haces sin pensar.',
          {
            check: [
              'Todo en gramos, también los huevos, la vainilla y el agua.',
              'En el chocolate, el porcentaje de cacao y las temperaturas.',
              'En la gelatina, el tipo y los gramos, no solo «3 hojas».',
              'El tamaño del molde o del aro y el peso por pieza.',
              'La temperatura del horno y si lleva ventilador.',
              'Cómo se ve que está bien: color, brillo o textura.'
            ]
          },
          'Tienes una estructura fija en la [plantilla de ficha de receta](@post:en/blog/recipe-card-template).'
        ],
        [
          '¿Cuánto cuesta un pastelito?',
          'Calcula por pieza, con el envase incluido. Así sabes si tu precio de venta es correcto.',
          {
            head: ['Parte', 'Por pieza'],
            rows: [
              ['Masa y relleno', '0,62 €'],
              ['Decoración', '0,18 €'],
              ['Base y caja', '0,10 €'],
              ['Total', '0,90 €']
            ],
            note: 'Ejemplo. Si lo vendes a 3,60 € sin IVA, tu food cost es del 25 %.'
          },
          'Calcula tus propias piezas con el [food cost en Savour](@feature:foodcost) o con la [calculadora de food cost](@tool:foodcost) gratuita. No olvides tus horas: mira [costes y márgenes del restaurante](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Recettes de pâtisserie : convertir par pièce | Savour',
        desc: 'Du pourcentage du boulanger aux grammes, un gâteau dans un autre moule et le planning d’un entremets. Avec exemples de calcul, pour pâtissiers et boulangers.'
      },
      faq: [
        [
          'Comment adapter un gâteau à un moule plus grand ?',
          'Divise le nouveau diamètre par l’ancien et multiplie le résultat par lui-même. De 20 à 24 cm, cela fait 1,44 fois la recette, à hauteur égale.'
        ],
        [
          'Comment convertir les œufs en grammes ?',
          'Pèse-les sans coquille et chaque fournée sera juste. Les poids courants sont dans [combien pèse un œuf](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ]
      ],
      sections: [
        [
          'Du pourcentage du boulanger aux grammes',
          'Dans le pourcentage du boulanger, la farine vaut toujours 100 % et le reste se calcule à partir d’elle. Additionne tous les pourcentages, divise le poids de pâte par ce total et tu sais combien de farine il te faut.',
          {
            head: ['Ingrédient', 'Pourcentage', 'Pour 10 kg de pâte'],
            rows: [
              ['Farine', '100 %', '5 882 g'],
              ['Eau', '65 %', '3 824 g'],
              ['Sel', '2 %', '118 g'],
              ['Levure', '3 %', '176 g'],
              ['Total', '170 %', '10 000 g']
            ],
            note: 'Exemple : 10 000 ÷ 1,70 = 5 882 g de farine.'
          },
          'Savour ne calcule pas en pourcentages. Note la recette une fois en grammes, ensuite Savour convertit chaque fournée. Si tu sais combien de farine tu as, indique-la à « J’ai ».'
        ],
        [
          'Le même gâteau dans un autre moule',
          'Un moule de 24 cm semble à peine plus grand qu’un moule de 20 cm, mais il contient presque une fois et demie plus. Utilise ce facteur pour convertir.',
          {
            head: ['De 20 cm à', 'Facteur', '500 g d’appareil deviennent'],
            rows: [
              ['18 cm', '0,81', '405 g'],
              ['22 cm', '1,21', '605 g'],
              ['24 cm', '1,44', '720 g'],
              ['26 cm', '1,69', '845 g'],
              ['28 cm', '1,96', '980 g']
            ],
            note: 'Pour des moules ronds de même hauteur. Un gâteau plus grand cuit autrement : fie-toi à la cuisson, pas à l’horloge.'
          },
          'Pour un calcul rapide sans compte, utilise le [convertisseur de recettes](@tool:omrekenen) gratuit. Plus de repères dans [convertir les recettes sans erreur](@post:en/blog/scaling-recipes-without-errors).'
        ],
        [
          'Planifier un entremets',
          'Un entremets ne se fait pas en un jour. Mets dans la [liste MEP](@feature:mep) ce qui doit être prêt chaque jour.',
          {
            head: ['Quand', 'Ce que tu fais'],
            rows: [
              ['Jour 1', 'Cuire le biscuit, préparer l’insert et le congeler'],
              ['Jour 2', 'Faire la mousse, monter en cercle et congeler'],
              ['Jour 3', 'Glacer, finir et décongeler doucement au frais'],
              ['Jour de vente', 'Couper, décorer et remplir la vitrine']
            ],
            note: 'Exemple de planning. Adapte-le à ta recette et à ton congélateur.'
          }
        ],
        [
          'Écrire une recette de pâtisserie que tout le monde peut réaliser',
          'En pâtisserie, de petits écarts comptent beaucoup. Note donc ce que tu fais sans y penser.',
          {
            check: [
              'Tout en grammes, y compris les œufs, la vanille et l’eau.',
              'Pour le chocolat, le pourcentage de cacao et les températures.',
              'Pour la gélatine, le type et les grammes, pas seulement « 3 feuilles ».',
              'La taille du moule ou du cercle, et le poids par pièce.',
              'La température du four et si la chaleur est tournante.',
              'À quoi on voit que c’est bon : couleur, brillance ou texture.'
            ]
          },
          'Tu trouveras une structure fixe dans le [modèle de fiche recette](@post:en/blog/recipe-card-template).'
        ],
        [
          'Combien coûte une pâtisserie ?',
          'Calcule à la pièce, emballage compris. Tu sais alors si ton prix de vente est juste.',
          {
            head: ['Élément', 'Par pièce'],
            rows: [
              ['Pâte et garniture', '0,62 €'],
              ['Décor', '0,18 €'],
              ['Support et boîte', '0,10 €'],
              ['Total', '0,90 €']
            ],
            note: 'Exemple. Si tu la vends 3,60 € hors TVA, ton food cost est de 25 %.'
          },
          'Calcule tes propres pièces avec le [food cost dans Savour](@feature:foodcost) ou avec le [calculateur de food cost](@tool:foodcost) gratuit. N’oublie pas tes heures : voir [coûts et marges au restaurant](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ]
    }
  },
  bar: {
    nl: {
      kop: {
        title: 'Cocktailrecepten beheren en batchen voor je bar | Savour',
        desc: 'Hoe batch je 40 Negroni’s, wat hoort niet in de batch en wat kost een cocktail? Met rekenvoorbeelden en een receptenapp voor bartenders en barista’s.'
      },
      faq: [
        [
          'Hoeveel water moet er in een cocktailbatch?',
          'Begin met ongeveer 20% van het volume en proef de batch ijskoud. Schenk je alsnog op ijs of roer je per glas, laat het water dan weg.'
        ],
        [
          'Hoeveel ml is 1 oz?',
          'Een Amerikaanse fluid ounce is 29,57 ml. Achter de bar rekent bijna iedereen met 30 ml.'
        ]
      ],
      sections: [
        [
          'Rekenvoorbeeld: 40 Negroni’s in één batch',
          'Een Negroni is een goede eerste batch: gelijke delen, geen citrus en geen koolzuur.',
          {
            head: ['Ingrediënt', 'Per glas', '40 glazen'],
            rows: [
              ['Gin', '30 ml', '1,2 l'],
              ['Rode vermout', '30 ml', '1,2 l'],
              ['Campari', '30 ml', '1,2 l'],
              ['Water (20%)', '18 ml', '720 ml'],
              ['Samen', '108 ml', '4,32 l']
            ],
            note: 'Het water vervangt het smeltwater van het roeren. Zet de batch koud weg en schenk hem zonder verder roeren.'
          },
          'In Savour vul je 40 glazen in en rekenen alle hoeveelheden mee. Zonder account kan het met de gratis [omrekenhulp](@tool:omrekenen).'
        ],
        [
          'Wat gaat wel in de batch en wat niet?',
          'Niet alles blijft goed in een fles. Deze indeling voorkomt een vlakke of bittere batch.',
          {
            head: ['Ingrediënt', 'In de batch?', 'Waarom'],
            rows: [
              ['Sterke drank, likeur, vermout', 'Ja', 'Blijft stabiel; vermout wel koud bewaren'],
              ['Suikersiroop', 'Ja', 'Mengt goed en maakt elk glas gelijk'],
              ['Bitters', 'Voorzichtig', 'Kan in een grote batch sterker smaken: begin met minder en proef'],
              ['Citrussap', 'Pas op de dag zelf', 'Verliest snel zijn frisheid'],
              ['Eiwit en room', 'Nee', 'Per glas shaken, gekoeld bewaren'],
              ['Soda, tonic, prosecco', 'Nee', 'Per glas afmaken, anders is het koolzuur weg']
            ]
          }
        ],
        [
          'Zo ziet een goede spec eruit',
          'Staat alles erop, dan smaakt de drank bij iedere bartender hetzelfde.',
          {
            check: [
              'Elke maat in dezelfde eenheid: ml, cl of oz, niet door elkaar.',
              'Dashes en barspoons als aantal, niet omgerekend naar ml.',
              'De techniek: shaken, roeren of bouwen, en hoe lang.',
              'Het glas, het soort ijs en de garnituur.',
              'Het merk, als de smaak daarvan afhangt.',
              'Een foto van de drank zoals hij uitgaat.'
            ]
          },
          'Zo blijven de recepten ook gelijk als er iemand nieuw begint. Lees ook [gestandaardiseerde recepten](@post:en/blog/standardised-recipes) en [nieuwe koks inwerken](@post:en/blog/onboarding-new-cooks).'
        ],
        [
          'Wat kost een cocktail?',
          'Reken de fles terug naar wat er in het glas gaat en tel de rest erbij op.',
          {
            head: ['Onderdeel', 'Berekening', 'Per glas'],
            rows: [
              ['Sterke drank', '50 ml uit een fles van 700 ml à € 20', '€ 1,43'],
              ['Limoensap', '25 ml', '€ 0,15'],
              ['Suikersiroop', '20 ml', '€ 0,04'],
              ['Garnituur', '1 stuk', '€ 0,10'],
              ['Samen', '', '€ 1,72']
            ],
            note: 'Voorbeeld. Bij een prijs van € 9 zonder btw is dat 19%. Morsen en gratis bijschenken komen er nog bij.'
          },
          'Voor je eigen kaart gebruik je [kostprijs in Savour](@feature:foodcost) of de gratis [foodcost calculator](@tool:foodcost).'
        ],
        [
          'Ook voor de koffiebar',
          'Een espresso heeft net zo goed een spec: 18 gram koffie erin en 36 gram espresso eruit is een verhouding van 1 op 2. Zet er de tijd en de maling bij, en je hebt een beginpunt voor elke dienst.',
          'Je siropen en seizoensdranken deel je met het team in een [keukenteam](@feature:share). Wat gasten over melk, noten en soja willen weten, staat bij de [allergenen](@feature:allergens).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Cocktail recipe app: specs and batching for bars | Savour',
        desc: 'How do you batch 40 Negronis, what stays out of the batch and what does a cocktail cost? With worked examples and a recipe app for bartenders and baristas.'
      },
      faq: [
        [
          'How much water goes into a cocktail batch?',
          'Start with about 20% of the volume and taste the batch ice cold. If you still pour over ice to dilute or stir per glass, leave the water out.'
        ],
        ['How many ml is 1 oz?', 'A US fluid ounce is 29.57 ml. Behind the bar almost everyone uses 30 ml.']
      ],
      sections: [
        [
          'Worked example: 40 Negronis in one batch',
          'A Negroni is a good first batch: equal parts, no citrus and no bubbles.',
          {
            head: ['Ingredient', 'Per glass', '40 glasses'],
            rows: [
              ['Gin', '30 ml', '1.2 l'],
              ['Red vermouth', '30 ml', '1.2 l'],
              ['Campari', '30 ml', '1.2 l'],
              ['Water (20%)', '18 ml', '720 ml'],
              ['Total', '108 ml', '4.32 l']
            ],
            note: 'The water replaces the dilution from stirring. Chill the batch well and pour it without stirring again.'
          },
          'In Savour you enter 40 glasses and every quantity follows. Without an account, use the free [recipe converter](@tool:omrekenen).'
        ],
        [
          'What goes in the batch and what does not?',
          'Not everything keeps well in a bottle. This split prevents a flat or bitter batch.',
          {
            head: ['Ingredient', 'In the batch?', 'Why'],
            rows: [
              ['Spirits, liqueurs, vermouth', 'Yes', 'Stable; do keep vermouth cold'],
              ['Sugar syrup', 'Yes', 'Mixes well and makes every glass the same'],
              ['Bitters', 'With care', 'Can taste stronger in a large batch: start with less and taste'],
              ['Citrus juice', 'Only on the day', 'Loses its freshness quickly'],
              ['Egg white and cream', 'No', 'Shake per glass, keep chilled'],
              ['Soda, tonic, prosecco', 'No', 'Top up per glass, or the bubbles are gone']
            ]
          }
        ],
        [
          'What a good spec looks like',
          'With everything on it, the drink tastes the same with every bartender.',
          {
            check: [
              'Every measure in the same unit: ml, cl or oz, not mixed.',
              'Dashes and barspoons as a count, not converted to ml.',
              'The technique: shake, stir or build, and for how long.',
              'The glass, the type of ice and the garnish.',
              'The brand, if the taste depends on it.',
              'A photo of the drink as it leaves the bar.'
            ]
          },
          'It also keeps drinks consistent when someone new starts. Read more in [standardised recipes](@post:en/blog/standardised-recipes) and [onboarding new cooks](@post:en/blog/onboarding-new-cooks).'
        ],
        [
          'What does a cocktail cost?',
          'Work back from the bottle to what goes in the glass and add the rest.',
          {
            head: ['Component', 'Calculation', 'Per glass'],
            rows: [
              ['Spirit', '50 ml from a 700 ml bottle at €20', '€1.43'],
              ['Lime juice', '25 ml', '€0.15'],
              ['Sugar syrup', '20 ml', '€0.04'],
              ['Garnish', '1 piece', '€0.10'],
              ['Total', '', '€1.72']
            ],
            note: 'Example. At a price of €9 excluding VAT that is 19%. Spillage and free pours come on top.'
          },
          'For your own menu, use [food cost in Savour](@feature:foodcost) or the free [food cost calculator](@tool:foodcost).'
        ],
        [
          'For the coffee bar too',
          'An espresso has a spec as well: 18 grams of coffee in and 36 grams of espresso out is a ratio of 1 to 2. Add the time and the grind, and you have a starting point for every shift.',
          'Share your syrups and seasonal drinks in a [kitchen team](@feature:share). What guests want to know about milk, nuts and soy is under [allergens](@feature:allergens).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Cocktail-Rezepte verwalten und batchen | Savour',
        desc: 'Wie batchst du 40 Negronis, was gehört nicht in den Batch und was kostet ein Cocktail? Mit Rechenbeispielen und Rezept-App für Bartender und Baristas.'
      },
      faq: [
        [
          'Wie viel Wasser gehört in einen Cocktail-Batch?',
          'Beginne mit etwa 20 % des Volumens und probiere den Batch eiskalt. Verdünnst du noch auf Eis oder rührst jedes Glas, lass das Wasser weg.'
        ],
        ['Wie viel ml sind 1 oz?', 'Eine US-Flüssigunze sind 29,57 ml. Hinter der Bar rechnen fast alle mit 30 ml.']
      ],
      sections: [
        [
          'Rechenbeispiel: 40 Negronis in einem Batch',
          'Ein Negroni eignet sich gut als erster Batch: gleiche Teile, kein Zitrussaft, keine Kohlensäure.',
          {
            head: ['Zutat', 'Pro Glas', '40 Gläser'],
            rows: [
              ['Gin', '30 ml', '1,2 l'],
              ['Roter Wermut', '30 ml', '1,2 l'],
              ['Campari', '30 ml', '1,2 l'],
              ['Wasser (20 %)', '18 ml', '720 ml'],
              ['Zusammen', '108 ml', '4,32 l']
            ],
            note: 'Das Wasser ersetzt das Schmelzwasser vom Rühren. Kühle den Batch gut und schenke ihn ohne weiteres Rühren aus.'
          },
          'In Savour trägst du 40 Gläser ein und alle Mengen rechnen mit. Ohne Konto geht es mit dem kostenlosen [Rezeptrechner](@tool:omrekenen).'
        ],
        [
          'Was gehört in den Batch und was nicht?',
          'Nicht alles hält sich in der Flasche. Diese Aufteilung verhindert einen schalen oder bitteren Batch.',
          {
            head: ['Zutat', 'In den Batch?', 'Warum'],
            rows: [
              ['Spirituosen, Liköre, Wermut', 'Ja', 'Bleibt stabil; Wermut aber kalt lagern'],
              ['Zuckersirup', 'Ja', 'Mischt sich gut und macht jedes Glas gleich'],
              ['Bitters', 'Vorsichtig', 'Kann im großen Batch stärker schmecken: weniger nehmen und probieren'],
              ['Zitrussaft', 'Erst am selben Tag', 'Verliert schnell an Frische'],
              ['Eiweiß und Sahne', 'Nein', 'Pro Glas shaken, gekühlt lagern'],
              ['Soda, Tonic, Prosecco', 'Nein', 'Pro Glas auffüllen, sonst ist die Kohlensäure weg']
            ]
          }
        ],
        [
          'So sieht eine gute Spec aus',
          'Steht alles drauf, schmeckt der Drink bei jedem Bartender gleich.',
          {
            check: [
              'Jedes Maß in derselben Einheit: ml, cl oder oz, nicht gemischt.',
              'Dashes und Barlöffel als Anzahl, nicht in ml umgerechnet.',
              'Die Technik: shaken, rühren oder bauen, und wie lange.',
              'Das Glas, die Art von Eis und die Garnitur.',
              'Die Marke, wenn der Geschmack davon abhängt.',
              'Ein Foto vom fertigen Drink.'
            ]
          },
          'So bleiben die Drinks auch gleich, wenn jemand neu anfängt. Mehr dazu in [standardisierte Rezepte](@post:en/blog/standardised-recipes) und [neue Köche einarbeiten](@post:en/blog/onboarding-new-cooks).'
        ],
        [
          'Was kostet ein Cocktail?',
          'Rechne von der Flasche auf das zurück, was ins Glas kommt, und zähle den Rest dazu.',
          {
            head: ['Komponente', 'Rechnung', 'Pro Glas'],
            rows: [
              ['Spirituose', '50 ml aus einer 700-ml-Flasche für 20 €', '1,43 €'],
              ['Limettensaft', '25 ml', '0,15 €'],
              ['Zuckersirup', '20 ml', '0,04 €'],
              ['Garnitur', '1 Stück', '0,10 €'],
              ['Zusammen', '', '1,72 €']
            ],
            note: 'Beispiel. Bei einem Nettopreis von 9 € sind das 19 %. Schankverlust kommt noch dazu.'
          },
          'Für deine eigene Karte nimmst du den [Wareneinsatz in Savour](@feature:foodcost) oder den kostenlosen [Wareneinsatzrechner](@tool:foodcost).'
        ],
        [
          'Auch für die Kaffeebar',
          'Auch ein Espresso hat eine Spec: 18 Gramm Kaffee rein und 36 Gramm Espresso raus sind ein Verhältnis von 1 zu 2. Schreib Zeit und Mahlgrad dazu, und du hast einen Startpunkt für jede Schicht.',
          'Deine Sirupe und Saisondrinks teilst du in einem [Küchenteam](@feature:share). Was Gäste über Milch, Nüsse und Soja wissen wollen, steht bei den [Allergenen](@feature:allergens).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Recetas de cócteles: specs y batches para tu bar | Savour',
        desc: '¿Cómo preparar un batch de 40 Negronis, qué dejar fuera y cuánto cuesta un cóctel? Con ejemplos y una app de recetas para bartenders y baristas.'
      },
      faq: [
        [
          '¿Cuánta agua lleva un batch de cócteles?',
          'Empieza con un 20 % del volumen y pruébalo helado. Si después diluyes con hielo o remueves cada copa, no pongas agua.'
        ],
        ['¿Cuántos ml son 1 oz?', 'Una onza líquida estadounidense son 29,57 ml. En la barra casi todos usan 30 ml.']
      ],
      sections: [
        [
          'Ejemplo: 40 Negronis en un batch',
          'El Negroni es un buen primer batch: partes iguales, sin cítricos y sin gas.',
          {
            head: ['Ingrediente', 'Por copa', '40 copas'],
            rows: [
              ['Ginebra', '30 ml', '1,2 l'],
              ['Vermut rojo', '30 ml', '1,2 l'],
              ['Campari', '30 ml', '1,2 l'],
              ['Agua (20 %)', '18 ml', '720 ml'],
              ['Total', '108 ml', '4,32 l']
            ],
            note: 'El agua sustituye la dilución de remover con hielo. Enfría bien el batch y sírvelo sin volver a remover.'
          },
          'En Savour indicas 40 copas y todas las cantidades se recalculan. Sin cuenta puedes usar el [conversor de recetas](@tool:omrekenen) gratuito.'
        ],
        [
          '¿Qué va en el batch y qué no?',
          'No todo aguanta bien en una botella. Este reparto evita un batch plano o amargo.',
          {
            head: ['Ingrediente', '¿En el batch?', 'Por qué'],
            rows: [
              ['Destilados, licores, vermut', 'Sí', 'Es estable; el vermut, eso sí, en frío'],
              ['Sirope de azúcar', 'Sí', 'Se mezcla bien e iguala todas las copas'],
              ['Bitters', 'Con cuidado', 'En un batch grande puede saber más fuerte: pon menos y prueba'],
              ['Zumo de cítricos', 'Solo el mismo día', 'Pierde frescura rápido'],
              ['Clara de huevo y nata', 'No', 'Agitar por copa y guardar en frío'],
              ['Soda, tónica, prosecco', 'No', 'Se añade por copa; si no, pierde el gas']
            ]
          }
        ],
        [
          'Cómo es una buena spec',
          'Si lo lleva todo, la bebida sabe igual con cada bartender.',
          {
            check: [
              'Todas las medidas en la misma unidad: ml, cl u oz, sin mezclar.',
              'Dashes y barspoons por número, sin pasarlos a ml.',
              'La técnica: agitar, remover o montar en copa, y cuánto tiempo.',
              'La copa, el tipo de hielo y la decoración.',
              'La marca, si el sabor depende de ella.',
              'Una foto de la bebida tal como sale.'
            ]
          },
          'Así las bebidas también salen igual cuando entra alguien nuevo. Lee también [recetas estandarizadas](@post:en/blog/standardised-recipes) e [incorporar a cocineros nuevos](@post:en/blog/onboarding-new-cooks).'
        ],
        [
          '¿Cuánto cuesta un cóctel?',
          'Calcula de la botella a lo que va en la copa y suma el resto.',
          {
            head: ['Parte', 'Cálculo', 'Por copa'],
            rows: [
              ['Destilado', '50 ml de una botella de 700 ml a 20 €', '1,43 €'],
              ['Zumo de lima', '25 ml', '0,15 €'],
              ['Sirope de azúcar', '20 ml', '0,04 €'],
              ['Decoración', '1 unidad', '0,10 €'],
              ['Total', '', '1,72 €']
            ],
            note: 'Ejemplo. Con un precio de 9 € sin IVA es un 19 %. Las mermas al servir van aparte.'
          },
          'Para tu propia carta usa el [food cost en Savour](@feature:foodcost) o la [calculadora de food cost](@tool:foodcost) gratuita.'
        ],
        [
          'También para la barra de café',
          'Un espresso también tiene su spec: 18 gramos de café y 36 gramos de espresso en taza son una proporción de 1 a 2. Añade el tiempo y la molienda y tendrás un punto de partida para cada turno.',
          'Comparte tus siropes y bebidas de temporada en un [equipo de cocina](@feature:share). Lo que los clientes quieren saber sobre leche, frutos secos y soja está en [alérgenos](@feature:allergens).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Recettes de cocktails : specs et batches au bar | Savour',
        desc: 'Comment batcher 40 Negronis, que laisser hors du batch et combien coûte un cocktail ? Avec exemples et une appli de recettes pour bartenders et baristas.'
      },
      faq: [
        [
          'Combien d’eau dans un batch de cocktails ?',
          'Commence avec environ 20 % du volume et goûte le batch glacé. Si tu dilues encore sur glace ou remues chaque verre, ne mets pas d’eau.'
        ],
        [
          'Combien de ml fait 1 oz ?',
          'Une once liquide américaine fait 29,57 ml. Derrière le bar, presque tout le monde compte 30 ml.'
        ]
      ],
      sections: [
        [
          'Exemple : 40 Negronis en un batch',
          'Le Negroni est un bon premier batch : parts égales, pas d’agrumes et pas de bulles.',
          {
            head: ['Ingrédient', 'Par verre', '40 verres'],
            rows: [
              ['Gin', '30 ml', '1,2 l'],
              ['Vermouth rouge', '30 ml', '1,2 l'],
              ['Campari', '30 ml', '1,2 l'],
              ['Eau (20 %)', '18 ml', '720 ml'],
              ['Total', '108 ml', '4,32 l']
            ],
            note: 'L’eau remplace la dilution obtenue en remuant. Garde le batch bien froid et sers-le sans remuer à nouveau.'
          },
          'Dans Savour, tu indiques 40 verres et toutes les quantités suivent. Sans compte, utilise le [convertisseur de recettes](@tool:omrekenen) gratuit.'
        ],
        [
          'Que mettre dans le batch, et que laisser de côté ?',
          'Tout ne se garde pas bien en bouteille. Ce partage évite un batch plat ou amer.',
          {
            head: ['Ingrédient', 'Dans le batch ?', 'Pourquoi'],
            rows: [
              ['Spiritueux, liqueurs, vermouth', 'Oui', 'Stable ; garde quand même le vermouth au froid'],
              ['Sirop de sucre', 'Oui', 'Se mélange bien et rend chaque verre identique'],
              ['Bitters', 'Avec prudence', 'Peut ressortir davantage dans un grand batch : mets-en moins et goûte'],
              ['Jus d’agrumes', 'Seulement le jour même', 'Perd vite sa fraîcheur'],
              ['Blanc d’œuf et crème', 'Non', 'À shaker au verre, à garder au frais'],
              ['Soda, tonic, prosecco', 'Non', 'À ajouter au verre, sinon les bulles disparaissent']
            ]
          }
        ],
        [
          'À quoi ressemble une bonne spec',
          'Quand tout y est, la boisson a le même goût avec chaque bartender.',
          {
            check: [
              'Toutes les mesures dans la même unité : ml, cl ou oz, sans mélanger.',
              'Les dashes et barspoons en nombre, sans les convertir en ml.',
              'La technique : au shaker, à la cuillère ou au verre, et combien de temps.',
              'Le verre, le type de glace et la garniture.',
              'La marque, si le goût en dépend.',
              'Une photo de la boisson telle qu’elle est servie.'
            ]
          },
          'Les boissons restent ainsi les mêmes quand quelqu’un de nouveau arrive. À lire aussi : [recettes standardisées](@post:en/blog/standardised-recipes) et [former les nouveaux cuisiniers](@post:en/blog/onboarding-new-cooks).'
        ],
        [
          'Combien coûte un cocktail ?',
          'Pars de la bouteille pour arriver à ce qui va dans le verre, puis ajoute le reste.',
          {
            head: ['Élément', 'Calcul', 'Par verre'],
            rows: [
              ['Spiritueux', '50 ml d’une bouteille de 700 ml à 20 €', '1,43 €'],
              ['Jus de citron vert', '25 ml', '0,15 €'],
              ['Sirop de sucre', '20 ml', '0,04 €'],
              ['Garniture', '1 pièce', '0,10 €'],
              ['Total', '', '1,72 €']
            ],
            note: 'Exemple. Pour un prix de 9 € hors TVA, cela fait 19 %. Les pertes au service s’y ajoutent.'
          },
          'Pour ta propre carte, utilise le [food cost dans Savour](@feature:foodcost) ou le [calculateur de food cost](@tool:foodcost) gratuit.'
        ],
        [
          'Aussi pour le bar à café',
          'Un espresso a aussi sa spec : 18 grammes de café et 36 grammes d’espresso en tasse, c’est un rapport de 1 pour 2. Ajoute le temps et la mouture, et tu as un point de départ pour chaque service.',
          'Partage tes sirops et boissons de saison dans une [équipe de cuisine](@feature:share). Ce que les clients veulent savoir sur le lait, les fruits à coque et le soja se trouve dans les [allergènes](@feature:allergens).'
        ]
      ]
    }
  },
  ijs: {
    nl: {
      kop: {
        title: 'IJsrecepten omrekenen: basismix en overrun | Savour',
        desc: 'Van 1 kg basismix naar 25 kg, overrun berekenen en de kostprijs per bol. Met rekenvoorbeelden en een receptenapp voor ijsmakers en ijssalons.'
      },
      faq: [
        [
          'Hoe bereken ik de overrun van ijs?',
          'Weeg 1 liter mix en 1 liter gedraaid ijs. Trek het gewicht van het ijs af van dat van de mix, deel door het gewicht van het ijs en vermenigvuldig met 100.'
        ],
        [
          'Kan ik ijsrecepten in een app bewaren?',
          'Ja. In Savour bewaar je basismixen en smaken, reken je ze om per batch en zie je de [allergenen](@feature:allergens) per smaak.'
        ]
      ],
      sections: [
        [
          'Van 1 kilo basismix naar je batch',
          'Schrijf je basismix op per 1.000 gram. Dan zie je meteen het aandeel van elk ingrediënt en reken je elke batch makkelijk uit.',
          {
            head: ['Ingrediënt', 'Per 1.000 g', 'Voor 25 kg'],
            rows: [
              ['Volle melk', '600 g', '15 kg'],
              ['Slagroom', '170 g', '4,25 kg'],
              ['Suiker', '150 g', '3,75 kg'],
              ['Dextrose', '35 g', '875 g'],
              ['Magere melkpoeder', '40 g', '1 kg'],
              ['Stabilisator', '5 g', '125 g'],
              ['Samen', '1.000 g', '25 kg']
            ],
            note: 'Dit is een rekenvoorbeeld, geen uitgebalanceerd recept. Volg voor de stabilisator de dosering van je leverancier.'
          },
          'In Savour vul je 25 kg in en rekent alles mee. Balanceren (PAC, POD en droge stof) doe je in je eigen rekenprogramma; de uitkomst bewaar je in Savour.'
        ],
        [
          'Overrun berekenen in drie stappen',
          'Overrun is de lucht die je tijdens het draaien in het ijs slaat. Je meet hem met een maatbeker en een weegschaal.',
          {
            steps: [
              ['Weeg 1 liter mix', 'Bijvoorbeeld 1.100 gram.'],
              ['Weeg 1 liter ijs, vers uit de machine', 'Bijvoorbeeld 815 gram. Vul de beker zonder luchtgaten.'],
              ['Reken uit', '(1.100 − 815) ÷ 815 × 100 = 35% overrun.']
            ]
          },
          'Schrijf de overrun bij het recept. Verandert hij ineens, dan weet je dat er iets anders is aan de mix, de temperatuur of de machine.'
        ],
        [
          'Wat kost een bol ijs?',
          'IJs verkoop je per bol en koop je in per kilo. Weeg daarom een paar keer wat er echt op de lepel ligt.',
          {
            head: ['Onderdeel', 'Berekening', 'Per bol'],
            rows: [
              ['IJs', '70 g van een mix van € 3,20 per kg', '€ 0,22'],
              ['Hoorntje', '1 stuk', '€ 0,08'],
              ['Samen', '', '€ 0,30']
            ],
            note: 'Voorbeeld. Schept iemand 90 g in plaats van 70 g, dan kost het ijs € 0,29: bijna een derde meer.'
          },
          'Je eigen smaken reken je door met [kostprijs in Savour](@feature:foodcost) of met de gratis [foodcost calculator](@tool:foodcost). Hoe je op je prijs komt, lees je in [foodcost berekenen](@post:en/blog/how-to-calculate-food-cost).'
        ],
        [
          'Allergenen aan de vitrine',
          'Bij ijs ligt alles naast elkaar en gaat dezelfde lepel snel van bak naar bak.',
          {
            check: [
              'Geef elke bak een eigen lepel, zeker bij noten en pinda.',
              'Leg smaken zonder melk of noten niet naast smaken met.',
              'Draai sorbets vóór de melksmaken en maak de machine tussendoor schoon.',
              'Hang de allergenen per smaak zichtbaar op, ook voor de seizoenskrachten.',
              'Zeg eerlijk dat er sporen in kunnen zitten als je dat niet kunt uitsluiten.'
            ]
          },
          'Wat je verplicht bent te vertellen, staat in [allergenenregels voor de horeca](@post:en/blog/allergen-information-rules-restaurants).'
        ],
        [
          'Klaar voor het seizoen',
          'In de winter heb je tijd, in juli niet. Doe dit voordat de eerste warme dag er is.',
          {
            head: ['Wanneer', 'Wat je doet'],
            rows: [
              ['Winter', 'Nieuwe smaken testen en de recepten vastleggen'],
              ['Twee maanden ervoor', 'Kostprijzen nalopen en je kaart kiezen'],
              ['Een maand ervoor', 'Seizoenskrachten een [werkvloer-account](@feature:werkvloer) geven'],
              ['Een week ervoor', 'Vaste [mep-lijst](@feature:mep) klaarzetten en een proefdag draaien'],
              ['Tijdens het seizoen', 'Bijhouden welke smaken snel op zijn']
            ]
          },
          'Staan je recepten nog in een schrift? Lees [oude receptnotities digitaliseren](@post:en/blog/digitise-old-recipe-notes).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Ice cream recipes: scale mix and overrun | Savour',
        desc: 'From 1 kg of base mix to 25 kg, calculating overrun and the cost per scoop. With worked examples and a recipe app for ice cream makers and gelato shops.'
      },
      faq: [
        [
          'How do I calculate ice cream overrun?',
          'Weigh 1 litre of mix and 1 litre of churned ice cream. Subtract the ice cream weight from the mix weight, divide by the ice cream weight and multiply by 100.'
        ],
        [
          'Can I keep ice cream recipes in an app?',
          'Yes. Savour keeps your base mixes and flavours, scales them per batch and shows the [allergens](@feature:allergens) per flavour.'
        ]
      ],
      sections: [
        [
          'From 1 kilo of base mix to your batch',
          'Write your base mix per 1,000 grams. You see the share of each ingredient at once and every batch is easy to work out.',
          {
            head: ['Ingredient', 'Per 1,000 g', 'For 25 kg'],
            rows: [
              ['Whole milk', '600 g', '15 kg'],
              ['Cream', '170 g', '4.25 kg'],
              ['Sugar', '150 g', '3.75 kg'],
              ['Dextrose', '35 g', '875 g'],
              ['Skimmed milk powder', '40 g', '1 kg'],
              ['Stabiliser', '5 g', '125 g'],
              ['Total', '1,000 g', '25 kg']
            ],
            note: 'This is a worked example, not a balanced recipe. Follow your supplier’s dosage for the stabiliser.'
          },
          'In Savour you enter 25 kg and everything follows. Balancing (PAC, POD and solids) you do in your own balancing tool; the result you keep in Savour.'
        ],
        [
          'Calculate overrun in three steps',
          'Overrun is the air you churn into the ice cream. You measure it with a measuring jug and a scale.',
          {
            steps: [
              ['Weigh 1 litre of mix', 'For example 1,100 grams.'],
              [
                'Weigh 1 litre of ice cream straight from the machine',
                'For example 815 grams. Fill the jug without air pockets.'
              ],
              ['Do the sum', '(1,100 − 815) ÷ 815 × 100 = 35% overrun.']
            ]
          },
          'Write the overrun with the recipe. If it suddenly changes, you know something is different in the mix, the temperature or the machine.'
        ],
        [
          'What does a scoop cost?',
          'You sell ice cream by the scoop and buy it by the kilo. So weigh what is really on the scoop a few times.',
          {
            head: ['Component', 'Calculation', 'Per scoop'],
            rows: [
              ['Ice cream', '70 g of a mix at €3.20 per kg', '€0.22'],
              ['Cone', '1 piece', '€0.08'],
              ['Total', '', '€0.30']
            ],
            note: 'Example. If someone scoops 90 g instead of 70 g, the ice cream costs €0.29: almost a third more.'
          },
          'Work out your own flavours with [food cost in Savour](@feature:foodcost) or the free [food cost calculator](@tool:foodcost). How to get to your price is in [how to calculate food cost](@post:en/blog/how-to-calculate-food-cost).'
        ],
        [
          'Allergens at the display case',
          'With ice cream everything sits side by side, and one scoop quickly goes from pan to pan.',
          {
            check: [
              'Give every pan its own scoop, certainly with nuts and peanuts.',
              'Do not put flavours without milk or nuts next to flavours with them.',
              'Churn sorbets before the milk flavours and clean the machine in between.',
              'Show the allergens per flavour where everyone can see them, seasonal staff included.',
              'Be honest about possible traces if you cannot rule them out.'
            ]
          },
          'What you have to tell guests is in [allergen information rules](@post:en/blog/allergen-information-rules-restaurants).'
        ],
        [
          'Ready for the season',
          'You have time in winter, not in July. Do this before the first warm day.',
          {
            head: ['When', 'What you do'],
            rows: [
              ['Winter', 'Test new flavours and write the recipes down'],
              ['Two months before', 'Check your costs and choose your menu'],
              ['One month before', 'Give seasonal staff a [shop floor account](@feature:werkvloer)'],
              ['One week before', 'Set up your fixed [prep list](@feature:mep) and run a trial day'],
              ['During the season', 'Keep track of which flavours sell out fast']
            ]
          },
          'Are your recipes still in a notebook? Read [digitising old recipe notes](@post:en/blog/digitise-old-recipe-notes).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Eisrezepte umrechnen: Grundmix und Overrun | Savour',
        desc: 'Von 1 kg Grundmix auf 25 kg, Overrun berechnen und die Kosten pro Kugel. Mit Rechenbeispielen und Rezept-App für Eismacher und Eisdielen.'
      },
      faq: [
        [
          'Wie berechne ich den Overrun von Eis?',
          'Wiege 1 Liter Mix und 1 Liter fertiges Eis. Zieh das Gewicht des Eises vom Gewicht des Mixes ab, teile durch das Gewicht des Eises und nimm es mal 100.'
        ],
        [
          'Kann ich Eisrezepte in einer App speichern?',
          'Ja. In Savour speicherst du Grundmixe und Sorten, rechnest sie pro Charge um und siehst die [Allergene](@feature:allergens) pro Sorte.'
        ]
      ],
      sections: [
        [
          'Von 1 Kilo Grundmix zu deiner Charge',
          'Schreib deinen Grundmix pro 1.000 Gramm auf. So siehst du sofort den Anteil jeder Zutat und rechnest jede Charge leicht aus.',
          {
            head: ['Zutat', 'Pro 1.000 g', 'Für 25 kg'],
            rows: [
              ['Vollmilch', '600 g', '15 kg'],
              ['Sahne', '170 g', '4,25 kg'],
              ['Zucker', '150 g', '3,75 kg'],
              ['Dextrose', '35 g', '875 g'],
              ['Magermilchpulver', '40 g', '1 kg'],
              ['Stabilisator', '5 g', '125 g'],
              ['Zusammen', '1.000 g', '25 kg']
            ],
            note: 'Das ist ein Rechenbeispiel, kein ausbilanziertes Rezept. Halte dich beim Stabilisator an die Dosierung deines Lieferanten.'
          },
          'In Savour trägst du 25 kg ein und alles rechnet mit. Bilanzieren (PAC, POD und Trockenmasse) machst du in deinem eigenen Programm; das Ergebnis speicherst du in Savour.'
        ],
        [
          'Overrun in drei Schritten berechnen',
          'Overrun ist die Luft, die beim Gefrieren ins Eis geschlagen wird. Du misst ihn mit Messbecher und Waage.',
          {
            steps: [
              ['1 Liter Mix wiegen', 'Zum Beispiel 1.100 Gramm.'],
              [
                '1 Liter Eis direkt aus der Maschine wiegen',
                'Zum Beispiel 815 Gramm. Fülle den Becher ohne Luftlöcher.'
              ],
              ['Ausrechnen', '(1.100 − 815) ÷ 815 × 100 = 35 % Overrun.']
            ]
          },
          'Schreib den Overrun zum Rezept. Ändert er sich plötzlich, weißt du, dass am Mix, an der Temperatur oder an der Maschine etwas anders ist.'
        ],
        [
          'Was kostet eine Kugel Eis?',
          'Eis verkaufst du pro Kugel und kaufst du pro Kilo ein. Wiege deshalb ein paarmal, was wirklich auf dem Portionierer liegt.',
          {
            head: ['Komponente', 'Rechnung', 'Pro Kugel'],
            rows: [
              ['Eis', '70 g von einem Mix für 3,20 € pro kg', '0,22 €'],
              ['Waffel', '1 Stück', '0,08 €'],
              ['Zusammen', '', '0,30 €']
            ],
            note: 'Beispiel. Sind es 90 g statt 70 g, kostet das Eis 0,29 €: fast ein Drittel mehr.'
          },
          'Deine eigenen Sorten berechnest du mit dem [Wareneinsatz in Savour](@feature:foodcost) oder mit dem kostenlosen [Wareneinsatzrechner](@tool:foodcost). Wie du auf deinen Preis kommst, steht in [Wareneinsatz berechnen](@post:en/blog/how-to-calculate-food-cost).'
        ],
        [
          'Allergene an der Vitrine',
          'Beim Eis liegt alles nebeneinander, und derselbe Portionierer wandert schnell von Wanne zu Wanne.',
          {
            check: [
              'Gib jeder Wanne einen eigenen Portionierer, vor allem bei Nüssen und Erdnüssen.',
              'Leg Sorten ohne Milch oder Nüsse nicht neben Sorten mit.',
              'Mach Sorbets vor den Milchsorten und reinige die Maschine dazwischen.',
              'Häng die Allergene pro Sorte gut sichtbar auf, auch für Saisonkräfte.',
              'Sag offen, dass Spuren enthalten sein können, wenn du sie nicht ausschließen kannst.'
            ]
          },
          'Was du angeben musst, steht in [Allergenkennzeichnung in der Gastronomie](@post:en/blog/allergen-information-rules-restaurants).'
        ],
        [
          'Bereit für die Saison',
          'Im Winter hast du Zeit, im Juli nicht. Erledige das vor dem ersten warmen Tag.',
          {
            head: ['Wann', 'Was du machst'],
            rows: [
              ['Winter', 'Neue Sorten testen und die Rezepte festhalten'],
              ['Zwei Monate vorher', 'Kosten prüfen und das Sortiment wählen'],
              ['Einen Monat vorher', 'Saisonkräften ein [Mitarbeiterkonto](@feature:werkvloer) geben'],
              ['Eine Woche vorher', 'Feste [MEP-Liste](@feature:mep) anlegen und einen Probetag machen'],
              ['In der Saison', 'Notieren, welche Sorten schnell weg sind']
            ]
          },
          'Stehen deine Rezepte noch im Heft? Lies [alte Rezeptnotizen digitalisieren](@post:en/blog/digitise-old-recipe-notes).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Recetas de helado: escalar la base y el overrun | Savour',
        desc: 'De 1 kg de base a 25 kg, calcular el overrun y el coste por bola. Con ejemplos y una app de recetas para heladeros y heladerías.'
      },
      faq: [
        [
          '¿Cómo calculo el overrun del helado?',
          'Pesa 1 litro de mezcla y 1 litro de helado mantecado. Resta el peso del helado al de la mezcla, divide entre el peso del helado y multiplica por 100.'
        ],
        [
          '¿Puedo guardar recetas de helado en una app?',
          'Sí. En Savour guardas tus bases y sabores, los calculas por lote y ves los [alérgenos](@feature:allergens) de cada sabor.'
        ]
      ],
      sections: [
        [
          'De 1 kilo de base a tu lote',
          'Escribe tu base por 1000 gramos. Ves enseguida la parte de cada ingrediente y calculas cualquier lote con facilidad.',
          {
            head: ['Ingrediente', 'Por 1000 g', 'Para 25 kg'],
            rows: [
              ['Leche entera', '600 g', '15 kg'],
              ['Nata', '170 g', '4,25 kg'],
              ['Azúcar', '150 g', '3,75 kg'],
              ['Dextrosa', '35 g', '875 g'],
              ['Leche desnatada en polvo', '40 g', '1 kg'],
              ['Estabilizante', '5 g', '125 g'],
              ['Total', '1000 g', '25 kg']
            ],
            note: 'Es un ejemplo de cálculo, no una receta equilibrada. Para el estabilizante, sigue la dosis de tu proveedor.'
          },
          'En Savour indicas 25 kg y todo se recalcula. El equilibrado (PAC, POD y sólidos) lo haces en tu propio programa; el resultado lo guardas en Savour.'
        ],
        [
          'Calcular el overrun en tres pasos',
          'El overrun es el aire que entra en el helado al mantecar. Se mide con una jarra medidora y una báscula.',
          {
            steps: [
              ['Pesa 1 litro de mezcla', 'Por ejemplo, 1100 gramos.'],
              [
                'Pesa 1 litro de helado recién salido de la máquina',
                'Por ejemplo, 815 gramos. Llena la jarra sin dejar huecos.'
              ],
              ['Haz la cuenta', '(1100 − 815) ÷ 815 × 100 = 35 % de overrun.']
            ]
          },
          'Anota el overrun en la receta. Si cambia de repente, sabes que algo es distinto en la mezcla, la temperatura o la máquina.'
        ],
        [
          '¿Cuánto cuesta una bola de helado?',
          'Vendes el helado por bola y lo compras por kilo. Pesa varias veces lo que hay de verdad en la cuchara.',
          {
            head: ['Parte', 'Cálculo', 'Por bola'],
            rows: [
              ['Helado', '70 g de una mezcla a 3,20 € el kg', '0,22 €'],
              ['Cucurucho', '1 unidad', '0,08 €'],
              ['Total', '', '0,30 €']
            ],
            note: 'Ejemplo. Si alguien sirve 90 g en lugar de 70 g, el helado cuesta 0,29 €: casi un tercio más.'
          },
          'Calcula tus propios sabores con el [food cost en Savour](@feature:foodcost) o con la [calculadora de food cost](@tool:foodcost) gratuita. Cómo llegar a tu precio está en [cómo calcular el food cost](@post:en/blog/how-to-calculate-food-cost).'
        ],
        [
          'Alérgenos en la vitrina',
          'En una heladería todo está junto, y la misma cuchara pasa rápido de una cubeta a otra.',
          {
            check: [
              'Pon una cuchara propia en cada cubeta, sobre todo con frutos secos y cacahuete.',
              'No coloques sabores sin leche o sin frutos secos junto a los que sí los llevan.',
              'Manteca los sorbetes antes que los sabores con leche y limpia la máquina entre medias.',
              'Deja a la vista los alérgenos de cada sabor, también para el personal de temporada.',
              'Avisa de posibles trazas si no puedes descartarlas.'
            ]
          },
          'Lo que estás obligado a informar está en [normas sobre alérgenos](@post:en/blog/allergen-information-rules-restaurants).'
        ],
        [
          'Listo para la temporada',
          'En invierno tienes tiempo, en julio no. Haz esto antes del primer día de calor.',
          {
            head: ['Cuándo', 'Qué haces'],
            rows: [
              ['Invierno', 'Probar sabores nuevos y dejar las recetas escritas'],
              ['Dos meses antes', 'Revisar costes y elegir la carta'],
              ['Un mes antes', 'Dar al personal de temporada una [cuenta de personal](@feature:werkvloer)'],
              ['Una semana antes', 'Preparar la [lista MEP](@feature:mep) fija y hacer un día de prueba'],
              ['En temporada', 'Anotar qué sabores se acaban antes']
            ]
          },
          '¿Tus recetas siguen en un cuaderno? Lee [digitalizar notas de recetas antiguas](@post:en/blog/digitise-old-recipe-notes).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Recettes de glace : mix de base et foisonnement | Savour',
        desc: 'De 1 kg de mix à 25 kg, calculer le foisonnement et le coût par boule. Avec exemples de calcul et une appli de recettes pour glaciers.'
      },
      faq: [
        [
          'Comment calculer le foisonnement d’une glace ?',
          'Pèse 1 litre de mix et 1 litre de glace turbinée. Soustrais le poids de la glace de celui du mix, divise par le poids de la glace et multiplie par 100.'
        ],
        [
          'Puis-je garder mes recettes de glace dans une appli ?',
          'Oui. Dans Savour, tu gardes tes mix et tes parfums, tu les convertis par turbinage et tu vois les [allergènes](@feature:allergens) de chaque parfum.'
        ]
      ],
      sections: [
        [
          'De 1 kilo de mix à ta production',
          'Note ton mix de base pour 1 000 grammes. Tu vois tout de suite la part de chaque ingrédient et chaque production se calcule facilement.',
          {
            head: ['Ingrédient', 'Pour 1 000 g', 'Pour 25 kg'],
            rows: [
              ['Lait entier', '600 g', '15 kg'],
              ['Crème', '170 g', '4,25 kg'],
              ['Sucre', '150 g', '3,75 kg'],
              ['Dextrose', '35 g', '875 g'],
              ['Poudre de lait écrémé', '40 g', '1 kg'],
              ['Stabilisant', '5 g', '125 g'],
              ['Total', '1 000 g', '25 kg']
            ],
            note: 'C’est un exemple de calcul, pas une recette équilibrée. Pour le stabilisant, suis le dosage de ton fournisseur.'
          },
          'Dans Savour, tu indiques 25 kg et tout suit. L’équilibrage (PAC, POD et extrait sec) se fait dans ton propre logiciel ; tu gardes le résultat dans Savour.'
        ],
        [
          'Calculer le foisonnement en trois étapes',
          'Le foisonnement est l’air incorporé à la glace pendant le turbinage. Il se mesure avec un verre doseur et une balance.',
          {
            steps: [
              ['Pèse 1 litre de mix', 'Par exemple 1 100 grammes.'],
              [
                'Pèse 1 litre de glace à la sortie de la turbine',
                'Par exemple 815 grammes. Remplis le verre sans poches d’air.'
              ],
              ['Calcule', '(1 100 − 815) ÷ 815 × 100 = 35 % de foisonnement.']
            ]
          },
          'Note le foisonnement avec la recette. S’il change d’un coup, tu sais que quelque chose diffère dans le mix, la température ou la machine.'
        ],
        [
          'Combien coûte une boule de glace ?',
          'Tu vends la glace à la boule et tu l’achètes au kilo. Pèse donc plusieurs fois ce qu’il y a vraiment dans la cuillère.',
          {
            head: ['Élément', 'Calcul', 'Par boule'],
            rows: [
              ['Glace', '70 g d’un mix à 3,20 € le kg', '0,22 €'],
              ['Cornet', '1 pièce', '0,08 €'],
              ['Total', '', '0,30 €']
            ],
            note: 'Exemple. Si quelqu’un sert 90 g au lieu de 70 g, la glace coûte 0,29 € : presque un tiers de plus.'
          },
          'Calcule tes propres parfums avec le [food cost dans Savour](@feature:foodcost) ou avec le [calculateur de food cost](@tool:foodcost) gratuit. Pour fixer ton prix, lis [calculer le food cost](@post:en/blog/how-to-calculate-food-cost).'
        ],
        [
          'Les allergènes en vitrine',
          'Chez un glacier, tout est côte à côte et la même cuillère passe vite d’un bac à l’autre.',
          {
            check: [
              'Donne à chaque bac sa propre cuillère, surtout avec les fruits à coque et l’arachide.',
              'Ne place pas les parfums sans lait ou sans fruits à coque à côté de ceux qui en contiennent.',
              'Turbine les sorbets avant les parfums au lait et nettoie la machine entre les deux.',
              'Affiche les allergènes de chaque parfum bien en vue, aussi pour les saisonniers.',
              'Signale les traces possibles si tu ne peux pas les exclure.'
            ]
          },
          'Ce que tu dois indiquer se trouve dans [règles sur les allergènes](@post:en/blog/allergen-information-rules-restaurants).'
        ],
        [
          'Prêt pour la saison',
          'En hiver tu as le temps, en juillet non. Fais ceci avant le premier jour de chaleur.',
          {
            head: ['Quand', 'Ce que tu fais'],
            rows: [
              ['Hiver', 'Tester de nouveaux parfums et noter les recettes'],
              ['Deux mois avant', 'Vérifier les coûts et choisir la carte'],
              ['Un mois avant', 'Donner un [compte du personnel](@feature:werkvloer) aux saisonniers'],
              ['Une semaine avant', 'Préparer la [liste MEP](@feature:mep) fixe et faire une journée test'],
              ['Pendant la saison', 'Noter quels parfums partent le plus vite']
            ]
          },
          'Tes recettes sont encore dans un cahier ? Lis [numériser ses anciennes notes de recettes](@post:en/blog/digitise-old-recipe-notes).'
        ]
      ]
    }
  }
};
