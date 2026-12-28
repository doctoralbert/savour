// Blog: recepten beheren in een grootkeuken (zorg, hotel, bedrijfsrestaurant), vijf talen (2026-12-28).
// Zoektermen uit Search Console: "rezeptverwaltung großküche", "rezeptverwaltung software großküche".
// Rekenvoorbeeld: 100 porties van 250 ml = 25 l, 320 porties = 80 l, factor 3,2. Zout: 150 g × 3,2 = 480 g, driekwart
// daarvan = 360 g. Ketel met 60 l bruikbaar: 80 l = 2 × 40 l. Eerlijk: Savour maakt geen weekmenu op voedingswaarden,
// bestelt niet en houdt geen voorraad bij (ook zo in tools/site-verdieping-groep4.mjs).

export const LARGE_POST = {
  id: 'grootkeuken',
  date: '2026-12-22',
  photo: 'cateringBuffet',
  rich: true,
  nl: {
    slug: 'blog/recepten-beheren-grootkeuken',
    title: 'Recepten beheren in de grootkeuken: zo pak je het aan',
    desc: 'Van 100 naar 320 porties zonder rekenfout, één geldige versie en allergenen die kloppen. Met rekenvoorbeeld, stappenplan en checklist voor software.',
    h1: 'Recepten beheren in de grootkeuken: van 100 naar 320 porties',
    lead: 'In een zorgkeuken, hotel of bedrijfsrestaurant kost een foutje in een recept geen bord, maar een hele ketel. Zo houd je honderden recepten kloppend, ook als er elke dag iemand anders aan de kookketel staat.',
    brief: [
      'Eén geldige versie per recept, met opbrengst in kilo’s of liters én in porties.',
      'Reken op met één factor, behalve bij zout, scherpe kruiden, bindmiddel en kooktijd: die proef of test je.',
      'Kies software op wat er op de werkvloer gebeurt: vinden, omrekenen, allergenen en rollen.'
    ],
    sections: [
      [
        'Wat is er anders aan een grootkeuken?',
        'Een restaurant kookt per bord, een grootkeuken per batch. Daardoor verandert wat je van een recept nodig hebt.',
        {
          head: ['Onderdeel', 'Restaurant', 'Grootkeuken'],
          rows: [
            ['Hoeveelheid', '10 tot 80 porties', 'Honderden, elke dag een ander aantal'],
            ['Opbrengst', 'Aantal borden', 'Liters of kilo’s én portiegrootte'],
            ['Wie kookt', 'Vaste brigade', 'Wisselende diensten, invallers, leerlingen'],
            ['Diëten', 'Op verzoek', 'Dagelijks: zoutarm, gemalen, glutenvrij'],
            ['Eén fout', 'Een bord terug', 'Een hele ketel opnieuw']
          ]
        }
      ],
      [
        'Rekenvoorbeeld: tomatensoep van 100 naar 320 porties',
        'Je recept is voor 100 porties van 250 ml, dus 25 liter. Vandaag eten er 320 mensen: 320 × 250 ml is 80 liter. De factor is 80 : 25 = 3,2.',
        {
          head: ['Ingrediënt', '100 porties (25 l)', '320 porties (80 l)'],
          rows: [
            ['Tomaten', '15 kg', '48 kg'],
            ['Uien', '2 kg', '6,4 kg'],
            ['Groentebouillon', '10 l', '32 l'],
            ['Zout', '150 g', '480 g: begin met 360 g en proef']
          ],
          note: 'Rekenvoorbeeld, om de opbouw te laten zien.'
        },
        {
          tip: [
            'Vergeet je ketel niet',
            'Kun je 60 liter per ketel koken, dan past 80 liter niet in één keer. Maak er twee batches van 40 liter van en zet dat in het recept: dat scheelt een discussie om negen uur ’s ochtends.'
          ]
        },
        'Niet alles schaalt één op één. Verdamping, kooktijd, zout en bindmiddel gedragen zich in een ketel anders dan in een pan. Meer daarover in [recepten opschalen zonder fouten](@post:en/blog/scaling-recipes-without-errors), en je rekent een recept direct om met de [gratis omrekentool](@tool:omrekenen).'
      ],
      [
        'Wat hoort er op een grootkeukenrecept?',
        'Een recept is pas af als iemand die het nooit maakte, hetzelfde resultaat krijgt.',
        {
          check: [
            'Opbrengst in liters of kilo’s, en de portiegrootte in gram of milliliter',
            'Hoeveelheden in gram, kilo en liter, nooit in "een bak" of "een zak"',
            'Schoongemaakt of bruto gewicht: spreek één manier af',
            'Kerntemperatuur, oven- of ketelstand en tijd',
            'Hoe je terugkoelt, bewaart en opwarmt',
            'De 14 allergenen, ook die uit bouillon, roux en kruidenmix'
          ]
        },
        'Een leeg voorbeeld om over te nemen staat bij [receptuurblad](@post:en/blog/recipe-card-template). De temperaturen vind je in [kerntemperaturen](@post:en/blog/core-temperatures-meat-fish-shellfish).'
      ],
      [
        'Orde in honderden recepten, in vijf stappen',
        'Begin niet met alles. Begin met wat er volgende week op het menu staat.',
        {
          steps: [
            ['Verzamel', 'Word, Excel, PDF en de klapper bij de ketel. Schrap dubbele versies.'],
            ['Kies de geldige versie', 'Eén persoon beslist. De rest gaat naar het archief.'],
            ['Splits basisrecepten af', 'Bouillon, roux en tomatensaus beheer je één keer en gebruik je overal.'],
            ['Deel in zoals je werkt', 'Per menucyclus, per soort of per keuken, niet alle drie door elkaar.'],
            ['Verdeel de rollen', 'Wie past aan, wie leest mee? Leg dat vast voordat je recepten deelt.']
          ]
        },
        'Voorbeelden van indelingen staan in [recepten organiseren](@feature:organise).'
      ],
      [
        'Allergenen en diëten: hier mag niets misgaan',
        'In Europa moet je gasten kunnen vertellen welke van de 14 allergenen in een gerecht zitten, ook als het niet voorverpakt is. In een grootkeuken zit het gevaar zelden in het hoofdingrediënt. Het zit in de bouillon met selderij, de roux met gluten of de vervanger die iemand pakte omdat het merk op was.\n\nKoppel allergenen daarom aan het recept, en niet aan een los lijstje. Verandert de bouillon, dan verandert elk gerecht mee. De regels per land staan in [allergenenregels in de horeca](@post:en/blog/allergen-information-rules-restaurants).'
      ],
      [
        'Software kiezen: waar let je op?',
        'Er zijn grote pakketten die ook bestellen, voorraad bijhouden en menucycli op voedingswaarde berekenen. Heb je dat nodig, kies dan zo’n pakket. Gaat het je vooral om recepten die kloppen en gevonden worden, dan is iets lichters sneller in gebruik.',
        {
          check: [
            'Kun je bestaande Word-, Excel- en PDF-bestanden inlezen zonder overtypen?',
            'Rekent het om naar elk aantal porties?',
            'Kunnen medewerkers zonder eigen e-mailadres inloggen?',
            'Zie je allergenen ook via basisrecepten?',
            'Werkt het op een telefoon of tablet naast de ketel?',
            'Kun je printen, en kun je je recepten er weer uit halen?'
          ]
        },
        'Savour doet deze zes. Je leest je map in ([recepten digitaliseren](@feature:digitise)), rekent om, deelt met rollen en maakt [werkvloer-accounts](@feature:werkvloer) voor medewerkers die alleen mogen kijken. Wat Savour niet doet: een weekmenu samenstellen op voedingswaarde, bestellen of je voorraad bijhouden.'
      ],
      [
        'Veelgestelde vragen',
        'Kort antwoord, om snel op te zoeken.',
        {
          faq: [
            [
              'Hoe reken ik een recept om naar meer porties?',
              'Deel de gewenste opbrengst door de opbrengst van het recept en vermenigvuldig elk ingrediënt met die factor. Van 100 naar 320 porties is × 3,2. Proef zout en scherpe kruiden apart af.'
            ],
            [
              'Wat kost Savour voor een grootkeuken?',
              'Kijken en uitproberen is gratis, tot 100 recepten. Voor een team is er Savour Zakelijk voor 5, 10 of 25 personen, vanaf €8,99 per maand. De actuele prijzen staan op de [prijspagina](/savour-pro).'
            ],
            [
              'Kan iemand mijn recepten overzetten?',
              'Ja. Met de [import service](@service) zetten wij je map voor je over en kijken elk recept na.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Wil je zien hoe het werkt? Open de [demo](@demo), kies een recept en zet het op 320 porties. Zonder account.'
  },
  en: {
    slug: 'en/blog/recipe-management-large-kitchens',
    title: 'Recipe management for large kitchens: a practical guide',
    desc: 'Scale from 100 to 320 portions without errors, keep one valid version and get allergens right. With a worked example, a step plan and a software checklist.',
    h1: 'Recipe management for large kitchens: from 100 to 320 portions',
    lead: 'In a hospital, hotel or staff canteen, a small mistake in a recipe doesn’t cost you a plate, it costs you a whole kettle. Here is how to keep hundreds of recipes right, even when someone different is cooking every day.',
    brief: [
      'One valid version per recipe, with the yield in kilos or litres and in portions.',
      'Scale with one factor, except for salt, hot spices, thickeners and cooking time: taste or test those.',
      'Choose software on what happens on the floor: finding, scaling, allergens and roles.'
    ],
    sections: [
      [
        'What makes a large kitchen different?',
        'A restaurant cooks by the plate, a large kitchen by the batch. That changes what you need from a recipe.',
        {
          head: ['Part', 'Restaurant', 'Large kitchen'],
          rows: [
            ['Quantity', '10 to 80 portions', 'Hundreds, a different number every day'],
            ['Yield', 'Number of plates', 'Litres or kilos plus portion size'],
            ['Who cooks', 'A fixed brigade', 'Changing shifts, agency staff, trainees'],
            ['Diets', 'On request', 'Daily: low salt, puréed, gluten-free'],
            ['One mistake', 'One plate sent back', 'A whole kettle to redo']
          ]
        }
      ],
      [
        'Worked example: tomato soup from 100 to 320 portions',
        'Your recipe serves 100 portions of 250 ml, so 25 litres. Today you feed 320 people: 320 × 250 ml is 80 litres. The factor is 80 ÷ 25 = 3.2.',
        {
          head: ['Ingredient', '100 portions (25 l)', '320 portions (80 l)'],
          rows: [
            ['Tomatoes', '15 kg', '48 kg'],
            ['Onions', '2 kg', '6.4 kg'],
            ['Vegetable stock', '10 l', '32 l'],
            ['Salt', '150 g', '480 g: start with 360 g and taste']
          ],
          note: 'Worked example, to show how it is built up.'
        },
        {
          tip: [
            'Don’t forget your kettle',
            'If your kettle takes 60 litres, 80 litres won’t fit in one go. Make it two batches of 40 litres and write that in the recipe. It saves an argument at nine in the morning.'
          ]
        },
        'Not everything scales one to one. Evaporation, cooking time, salt and thickeners behave differently in a kettle than in a pan. Read more in [scaling recipes without errors](@post:en/blog/scaling-recipes-without-errors), or convert a recipe right now with the [free scaling tool](@tool:omrekenen).'
      ],
      [
        'What belongs on a large-kitchen recipe?',
        'A recipe is only finished when someone who has never made it gets the same result.',
        {
          check: [
            'Yield in litres or kilos, and the portion size in grams or millilitres',
            'Quantities in grams, kilos and litres, never "a tray" or "a bag"',
            'Trimmed or gross weight: agree on one way',
            'Core temperature, oven or kettle setting, and time',
            'How to cool, store and reheat',
            'The 14 allergens, including those in stock, roux and spice mixes'
          ]
        },
        'You will find a blank example to copy in the [recipe card template](@post:en/blog/recipe-card-template), and the temperatures in [core temperatures](@post:en/blog/core-temperatures-meat-fish-shellfish).'
      ],
      [
        'Order in hundreds of recipes, in five steps',
        'Don’t start with everything. Start with what is on next week’s menu.',
        {
          steps: [
            ['Collect', 'Word, Excel, PDF and the binder next to the kettle. Drop the duplicates.'],
            ['Pick the valid version', 'One person decides. The rest goes to the archive.'],
            ['Split off base recipes', 'Manage stock, roux and tomato sauce once and use them everywhere.'],
            ['Sort the way you work', 'By menu cycle, by type or by kitchen, not all three at once.'],
            ['Assign roles', 'Who edits, who only reads? Settle that before you share.']
          ]
        },
        'You will find example layouts in [organising recipes](@feature:organise).'
      ],
      [
        'Allergens and diets: no room for error',
        'In the UK and the EU you must be able to tell guests which of the 14 allergens are in a dish, even when it isn’t prepacked. In a large kitchen the danger is rarely in the main ingredient. It is in the stock with celery, the roux with gluten or the substitute someone grabbed because the usual brand had run out.\n\nSo tie allergens to the recipe, not to a separate list. When the stock changes, every dish changes with it. The rules are in [allergen rules for restaurants](@post:en/blog/allergen-information-rules-restaurants).'
      ],
      [
        'Choosing software: what to look for',
        'There are large systems that also handle ordering, stock and menu cycles based on nutrition. If you need that, choose one of those. If you mainly want recipes that are right and easy to find, something lighter gets you going faster.',
        {
          check: [
            'Can it read your Word, Excel and PDF files without retyping?',
            'Does it scale to any number of portions?',
            'Can staff without their own email address log in?',
            'Do you see allergens through base recipes too?',
            'Does it work on a phone or tablet next to the kettle?',
            'Can you print, and can you get your recipes out again?'
          ]
        },
        'Savour does all six. You import your folder ([digitising recipes](@feature:digitise)), scale, share with roles and create [shop-floor accounts](@feature:werkvloer) for staff who only need to read. What Savour does not do: plan weekly menus by nutrition, place orders or track your stock.'
      ],
      [
        'Frequently asked questions',
        'Short answers, quick to look up.',
        {
          faq: [
            [
              'How do I scale a recipe to more portions?',
              'Divide the yield you want by the yield of the recipe and multiply every ingredient by that factor. From 100 to 320 portions is × 3.2. Season salt and hot spices separately, by taste.'
            ],
            [
              'What does Savour cost for a large kitchen?',
              'Trying it is free, up to 100 recipes. For a team there is Savour Business for 5, 10 or 25 people, from €8.99 a month. Current prices are on the [pricing page](/en/pro).'
            ],
            [
              'Can someone transfer my recipes for me?',
              'Yes. With the [import service](@service) we move your folder for you and check every recipe.'
            ]
          ]
        }
      ]
    ],
    outro: 'Want to see it work? Open the [demo](@demo), pick a recipe and set it to 320 portions. No account needed.'
  },
  de: {
    slug: 'de/blog/rezeptverwaltung-grosskueche',
    title: 'Rezeptverwaltung in der Großküche: Software und Aufbau',
    desc: 'Rezeptverwaltung für die Großküche: von 100 auf 320 Portionen ohne Rechenfehler, eine gültige Version, sichere Allergene. Mit Checkliste für Software.',
    h1: 'Rezeptverwaltung in der Großküche: von 100 auf 320 Portionen',
    lead: 'In Klinik, Hotel oder Betriebsrestaurant kostet ein kleiner Fehler im Rezept keinen Teller, sondern einen ganzen Kessel. So bleiben Hunderte Rezepturen richtig, auch wenn jeden Tag jemand anderes kocht.',
    brief: [
      'Eine gültige Version pro Rezeptur, mit Ausbeute in Kilo oder Liter und in Portionen.',
      'Rechne mit einem Faktor hoch, außer bei Salz, scharfen Gewürzen, Bindemittel und Garzeit: Die schmeckst du ab oder testest sie.',
      'Wähle Software danach, was in der Küche passiert: finden, umrechnen, Allergene und Rollen.'
    ],
    sections: [
      [
        'Was ist in der Großküche anders?',
        'Ein Restaurant kocht pro Teller, eine Großküche pro Charge. Damit ändert sich, was eine Rezeptur leisten muss.',
        {
          head: ['Punkt', 'Restaurant', 'Großküche'],
          rows: [
            ['Menge', '10 bis 80 Portionen', 'Hunderte, jeden Tag eine andere Zahl'],
            ['Ausbeute', 'Anzahl Teller', 'Liter oder Kilo und Portionsgröße'],
            ['Wer kocht', 'Feste Brigade', 'Wechselnde Schichten, Aushilfen, Azubis'],
            ['Kostformen', 'Auf Wunsch', 'Täglich: salzarm, püriert, glutenfrei'],
            ['Ein Fehler', 'Ein Teller zurück', 'Ein ganzer Kessel von vorn']
          ]
        }
      ],
      [
        'Rechenbeispiel: Tomatensuppe von 100 auf 320 Portionen',
        'Deine Rezeptur gilt für 100 Portionen à 250 ml, also 25 Liter. Heute essen 320 Personen: 320 × 250 ml sind 80 Liter. Der Faktor ist 80 : 25 = 3,2.',
        {
          head: ['Zutat', '100 Portionen (25 l)', '320 Portionen (80 l)'],
          rows: [
            ['Tomaten', '15 kg', '48 kg'],
            ['Zwiebeln', '2 kg', '6,4 kg'],
            ['Gemüsebrühe', '10 l', '32 l'],
            ['Salz', '150 g', '480 g: mit 360 g beginnen und abschmecken']
          ],
          note: 'Rechenbeispiel, um den Aufbau zu zeigen.'
        },
        {
          tip: [
            'Denk an deinen Kessel',
            'Fasst dein Kessel 60 Liter, passen 80 Liter nicht auf einmal hinein. Mach zwei Chargen à 40 Liter daraus und schreib das in die Rezeptur. Das spart die Diskussion um neun Uhr morgens.'
          ]
        },
        'Nicht alles lässt sich eins zu eins hochrechnen. Verdunstung, Garzeit, Salz und Bindemittel verhalten sich im Kessel anders als im Topf. Mehr dazu in [Rezepte hochrechnen ohne Fehler](@post:en/blog/scaling-recipes-without-errors). Eine Rezeptur rechnest du sofort um mit dem [kostenlosen Umrechner](@tool:omrekenen).'
      ],
      [
        'Was gehört in eine Großküchenrezeptur?',
        'Eine Rezeptur ist erst fertig, wenn jemand, der sie noch nie gekocht hat, dasselbe Ergebnis bekommt.',
        {
          check: [
            'Ausbeute in Liter oder Kilo und die Portionsgröße in Gramm oder Milliliter',
            'Mengen in Gramm, Kilo und Liter, nie „ein Blech“ oder „ein Beutel“',
            'Geputztes oder Bruttogewicht: einigt euch auf eine Angabe',
            'Kerntemperatur, Einstellung von Ofen oder Kessel und Zeit',
            'Wie abgekühlt, gelagert und regeneriert wird',
            'Die 14 Allergene, auch die aus Brühe, Roux und Gewürzmischung'
          ]
        },
        'Eine leere Vorlage zum Übernehmen steht im Beitrag [Rezepturblatt](@post:en/blog/recipe-card-template), die Temperaturen unter [Kerntemperaturen](@post:en/blog/core-temperatures-meat-fish-shellfish).'
      ],
      [
        'Ordnung in Hunderten Rezepturen, in fünf Schritten',
        'Fang nicht mit allem an, sondern mit dem Speiseplan der nächsten Woche.',
        {
          steps: [
            ['Sammeln', 'Word, Excel, PDF und der Ordner neben dem Kessel. Doppelte Versionen aussortieren.'],
            ['Gültige Version festlegen', 'Eine Person entscheidet. Der Rest kommt ins Archiv.'],
            ['Grundrezepte abtrennen', 'Brühe, Roux und Tomatensauce pflegst du einmal und nutzt sie überall.'],
            ['So ordnen, wie ihr arbeitet', 'Nach Menüzyklus, nach Art oder nach Küche, nicht alles gemischt.'],
            ['Rollen verteilen', 'Wer ändert, wer liest nur? Klärt das, bevor ihr teilt.']
          ]
        },
        'Beispiele für die Einteilung stehen unter [Rezepte organisieren](@feature:organise).'
      ],
      [
        'Allergene und Kostformen: hier darf nichts schiefgehen',
        'In der EU musst du Gästen sagen können, welche der 14 Allergene in einem Gericht stecken, auch bei loser Ware. In der Großküche liegt die Gefahr selten in der Hauptzutat. Sie steckt in der Brühe mit Sellerie, der Roux mit Gluten oder dem Ersatzprodukt, weil die gewohnte Marke aus war.\n\nVerknüpfe Allergene deshalb mit der Rezeptur und nicht mit einer separaten Liste. Ändert sich die Brühe, ändert sich jedes Gericht mit. Die Regeln für Deutschland, Österreich und die Schweiz stehen in [Allergenkennzeichnung](@post:en/blog/allergen-information-rules-restaurants).'
      ],
      [
        'Software für die Rezeptverwaltung: worauf achten?',
        'Es gibt große Systeme mit Warenwirtschaft, Bestellwesen und Speiseplanung nach Nährwerten. Brauchst du das, nimm so ein System. Geht es dir vor allem um Rezepturen, die stimmen und gefunden werden, bist du mit etwas Leichterem schneller am Ziel.',
        {
          check: [
            'Liest sie vorhandene Word-, Excel- und PDF-Dateien ein, ohne Abtippen?',
            'Rechnet sie auf jede Portionszahl um?',
            'Können sich Mitarbeitende ohne eigene E-Mail-Adresse anmelden?',
            'Siehst du Allergene auch über Grundrezepte?',
            'Läuft sie auf Handy oder Tablet direkt am Kessel?',
            'Kannst du drucken, und bekommst du deine Rezepturen wieder heraus?'
          ]
        },
        'Savour kann alle sechs. Du liest deinen Ordner ein ([Rezepte digitalisieren](@feature:digitise)), rechnest um, teilst mit Rollen und legst [Mitarbeiterkonten](@feature:werkvloer) für alle an, die nur lesen sollen. Was Savour nicht macht: Speisepläne nach Nährwerten, Bestellungen und Lagerbestand. Alles zur Software steht unter [Rezepturverwaltung](/de/rezepturverwaltung).'
      ],
      [
        'Häufige Fragen',
        'Kurze Antworten zum schnellen Nachschlagen.',
        {
          faq: [
            [
              'Wie rechne ich eine Rezeptur auf mehr Portionen um?',
              'Teile die gewünschte Ausbeute durch die Ausbeute der Rezeptur und multipliziere jede Zutat mit diesem Faktor. Von 100 auf 320 Portionen ist das × 3,2. Salz und scharfe Gewürze schmeckst du separat ab.'
            ],
            [
              'Was kostet Savour für eine Großküche?',
              'Ausprobieren ist kostenlos, bis 100 Rezepte. Für Teams gibt es Savour Business für 5, 10 oder 25 Personen, ab 8,99 € im Monat. Die aktuellen Preise stehen auf der [Preisseite](/de/preise).'
            ],
            [
              'Kann jemand meine Rezepturen übertragen?',
              'Ja. Mit dem [Import-Service](@service) übertragen wir deinen Ordner und prüfen jede Rezeptur.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Willst du es ausprobieren? Öffne die [Demo](@demo), wähle ein Rezept und stell es auf 320 Portionen. Ohne Konto.'
  },
  es: {
    slug: 'es/blog/gestion-recetas-cocina-colectiva',
    title: 'Gestión de recetas en cocinas colectivas: guía práctica',
    desc: 'De 100 a 320 raciones sin errores, una sola versión válida y alérgenos bajo control. Con ejemplo de cálculo, pasos y lista para elegir software.',
    h1: 'Gestión de recetas en cocinas colectivas: de 100 a 320 raciones',
    lead: 'En un hospital, un hotel o un comedor de empresa, un pequeño error en la receta no cuesta un plato: cuesta una marmita entera. Así mantienes cientos de recetas correctas, aunque cada día cocine alguien distinto.',
    brief: [
      'Una sola versión válida por receta, con el rendimiento en kilos o litros y en raciones.',
      'Multiplica por un factor, salvo la sal, los picantes, los espesantes y el tiempo de cocción: eso se prueba.',
      'Elige el software por lo que pasa en la cocina: encontrar, escalar, alérgenos y permisos.'
    ],
    sections: [
      [
        '¿Qué tiene de distinto una cocina colectiva?',
        'Un restaurante cocina por plato; una cocina colectiva, por lote. Eso cambia lo que necesitas de una receta.',
        {
          head: ['Aspecto', 'Restaurante', 'Cocina colectiva'],
          rows: [
            ['Cantidad', 'De 10 a 80 raciones', 'Cientos, cada día un número distinto'],
            ['Rendimiento', 'Número de platos', 'Litros o kilos y gramaje por ración'],
            ['Quién cocina', 'Brigada fija', 'Turnos, suplentes y aprendices'],
            ['Dietas', 'Bajo petición', 'A diario: baja en sal, triturada, sin gluten'],
            ['Un error', 'Un plato devuelto', 'Una marmita entera otra vez']
          ]
        }
      ],
      [
        'Ejemplo: sopa de tomate de 100 a 320 raciones',
        'Tu receta es para 100 raciones de 250 ml, es decir, 25 litros. Hoy comen 320 personas: 320 × 250 ml son 80 litros. El factor es 80 : 25 = 3,2.',
        {
          head: ['Ingrediente', '100 raciones (25 l)', '320 raciones (80 l)'],
          rows: [
            ['Tomate', '15 kg', '48 kg'],
            ['Cebolla', '2 kg', '6,4 kg'],
            ['Caldo de verduras', '10 l', '32 l'],
            ['Sal', '150 g', '480 g: empieza con 360 g y prueba']
          ],
          note: 'Ejemplo de cálculo, para mostrar cómo se hace.'
        },
        {
          tip: [
            'No olvides la marmita',
            'Si en tu marmita caben 60 litros, 80 no entran de una vez. Haz dos lotes de 40 litros y escríbelo en la receta: te ahorras la discusión a las nueve de la mañana.'
          ]
        },
        'No todo se multiplica igual. La evaporación, el tiempo, la sal y los espesantes se comportan de otra forma en una marmita que en una cazuela. Más en [escalar recetas sin errores](@post:en/blog/scaling-recipes-without-errors), o convierte una receta ahora mismo con la [herramienta gratuita](@tool:omrekenen).'
      ],
      [
        '¿Qué debe llevar una ficha para cocina colectiva?',
        'Una receta está terminada cuando alguien que nunca la ha hecho obtiene el mismo resultado.',
        {
          check: [
            'Rendimiento en litros o kilos, y el gramaje de la ración',
            'Cantidades en gramos, kilos y litros, nunca "una bandeja" o "una bolsa"',
            'Peso limpio o bruto: acordad una sola forma',
            'Temperatura interna, ajuste del horno o la marmita y tiempo',
            'Cómo se enfría, se conserva y se regenera',
            'Los 14 alérgenos, también los del caldo, el roux y las mezclas de especias'
          ]
        },
        'Tienes una plantilla en blanco en [hoja de receta](@post:en/blog/recipe-card-template) y las temperaturas en [temperaturas internas](@post:en/blog/core-temperatures-meat-fish-shellfish).'
      ],
      [
        'Orden en cientos de recetas, en cinco pasos',
        'No empieces por todo. Empieza por el menú de la semana que viene.',
        {
          steps: [
            ['Reúne', 'Word, Excel, PDF y la carpeta junto a la marmita. Quita las versiones repetidas.'],
            ['Elige la versión válida', 'Decide una persona. El resto va al archivo.'],
            [
              'Separa las recetas base',
              'Caldo, roux y salsa de tomate se mantienen una vez y se usan en todas partes.'
            ],
            ['Ordena como trabajas', 'Por ciclo de menú, por tipo o por cocina, no todo mezclado.'],
            ['Reparte los permisos', '¿Quién modifica y quién solo lee? Decídelo antes de compartir.']
          ]
        },
        'Hay ejemplos en [organizar recetas](@feature:organise).'
      ],
      [
        'Alérgenos y dietas: aquí no puede fallar nada',
        'En la UE debes poder decir qué alérgenos de los 14 lleva un plato, aunque no esté envasado. En una cocina colectiva el peligro rara vez está en el ingrediente principal. Está en el caldo con apio, en el roux con gluten o en el sustituto que alguien cogió porque se acabó la marca de siempre.\n\nPor eso conviene unir los alérgenos a la receta y no a una lista aparte. Si cambia el caldo, cambian todos los platos. Las normas están en [normativa de alérgenos](@post:en/blog/allergen-information-rules-restaurants).'
      ],
      [
        'Cómo elegir el software',
        'Hay sistemas grandes que también hacen pedidos, stock y ciclos de menú por valores nutricionales. Si lo necesitas, elige uno de esos. Si buscas sobre todo recetas correctas y fáciles de encontrar, algo más ligero se pone en marcha antes.',
        {
          check: [
            '¿Lee tus archivos de Word, Excel y PDF sin teclear de nuevo?',
            '¿Calcula para cualquier número de raciones?',
            '¿Puede entrar el personal sin correo electrónico propio?',
            '¿Ves también los alérgenos de las recetas base?',
            '¿Funciona en el móvil o la tableta junto a la marmita?',
            '¿Puedes imprimir y volver a sacar tus recetas?'
          ]
        },
        'Savour cumple las seis. Importas tu carpeta ([digitalizar recetas](@feature:digitise)), escalas, compartes con permisos y creas [cuentas para el personal](@feature:werkvloer) que solo debe consultar. Lo que Savour no hace: menús semanales por valores nutricionales, pedidos ni control de stock.'
      ],
      [
        'Preguntas frecuentes',
        'Respuestas cortas para consultar rápido.',
        {
          faq: [
            [
              '¿Cómo paso una receta a más raciones?',
              'Divide el rendimiento que quieres entre el de la receta y multiplica cada ingrediente por ese factor. De 100 a 320 raciones es × 3,2. La sal y los picantes se ajustan probando.'
            ],
            [
              '¿Cuánto cuesta Savour para una cocina colectiva?',
              'Probarlo es gratis, hasta 100 recetas. Para equipos está Savour Empresa, para 5, 10 o 25 personas, desde 8,99 € al mes. Los precios actuales están en la [página de precios](/savour-pro).'
            ],
            [
              '¿Puede alguien pasar mis recetas?',
              'Sí. Con el [servicio de importación](@service) pasamos tu carpeta y revisamos cada receta.'
            ]
          ]
        }
      ]
    ],
    outro: '¿Quieres verlo? Abre la [demo](@demo), elige una receta y ponla a 320 raciones. Sin cuenta.'
  },
  fr: {
    slug: 'fr/blog/gestion-recettes-restauration-collective',
    title: 'Fiches recettes en restauration collective : le guide',
    desc: 'De 100 à 320 portions sans erreur, une seule version valable et des allergènes fiables. Avec exemple de calcul, étapes et critères pour choisir un logiciel.',
    h1: 'Gérer les recettes en restauration collective : de 100 à 320 portions',
    lead: 'À l’hôpital, à l’hôtel ou au restaurant d’entreprise, une petite erreur dans une recette ne coûte pas une assiette, mais toute une marmite. Voici comment garder des centaines de recettes justes, même quand l’équipe change chaque jour.',
    brief: [
      'Une seule version valable par recette, avec le rendement en kilos ou litres et en portions.',
      'Multiplie par un seul facteur, sauf pour le sel, les épices fortes, les liants et la cuisson : ceux-là se goûtent ou se testent.',
      'Choisis le logiciel selon ce qui se passe en cuisine : retrouver, convertir, allergènes et droits.'
    ],
    sections: [
      [
        'Qu’est-ce qui change en restauration collective ?',
        'Un restaurant cuisine à l’assiette, une cuisine collective par lot. Cela change ce que tu attends d’une recette.',
        {
          head: ['Point', 'Restaurant', 'Cuisine collective'],
          rows: [
            ['Quantité', '10 à 80 portions', 'Des centaines, un nombre différent chaque jour'],
            ['Rendement', 'Nombre d’assiettes', 'Litres ou kilos et grammage par portion'],
            ['Qui cuisine', 'Une brigade fixe', 'Équipes tournantes, remplaçants, apprentis'],
            ['Régimes', 'Sur demande', 'Chaque jour : pauvre en sel, mixé, sans gluten'],
            ['Une erreur', 'Une assiette renvoyée', 'Toute une marmite à refaire']
          ]
        }
      ],
      [
        'Exemple : une soupe de tomates de 100 à 320 portions',
        'Ta recette donne 100 portions de 250 ml, soit 25 litres. Aujourd’hui, tu sers 320 personnes : 320 × 250 ml font 80 litres. Le facteur est 80 : 25 = 3,2.',
        {
          head: ['Ingrédient', '100 portions (25 l)', '320 portions (80 l)'],
          rows: [
            ['Tomates', '15 kg', '48 kg'],
            ['Oignons', '2 kg', '6,4 kg'],
            ['Bouillon de légumes', '10 l', '32 l'],
            ['Sel', '150 g', '480 g : commence à 360 g et goûte']
          ],
          note: 'Exemple de calcul, pour montrer la méthode.'
        },
        {
          tip: [
            'Pense à ta marmite',
            'Si ta marmite contient 60 litres, 80 litres n’y entrent pas d’un coup. Fais deux lots de 40 litres et note-le dans la recette : cela évite la discussion à neuf heures du matin.'
          ]
        },
        'Tout ne se multiplie pas à l’identique. L’évaporation, la cuisson, le sel et les liants se comportent autrement en marmite qu’en casserole. Plus de détails dans [adapter les quantités sans erreur](@post:en/blog/scaling-recipes-without-errors), ou convertis une recette tout de suite avec l’[outil gratuit](@tool:omrekenen).'
      ],
      [
        'Que doit contenir une fiche en cuisine collective ?',
        'Une recette est terminée quand quelqu’un qui ne l’a jamais faite obtient le même résultat.',
        {
          check: [
            'Le rendement en litres ou en kilos, et le grammage de la portion',
            'Des quantités en grammes, kilos et litres, jamais « un bac » ou « un sachet »',
            'Poids net ou poids brut : choisissez une seule règle',
            'Température à cœur, réglage du four ou de la marmite et durée',
            'Comment refroidir, conserver et remettre en température',
            'Les 14 allergènes, y compris ceux du bouillon, du roux et des mélanges d’épices'
          ]
        },
        'Un modèle vierge t’attend dans [fiche recette](@post:en/blog/recipe-card-template), et les températures dans [températures à cœur](@post:en/blog/core-temperatures-meat-fish-shellfish).'
      ],
      [
        'De l’ordre dans des centaines de recettes, en cinq étapes',
        'Ne commence pas par tout. Commence par le menu de la semaine prochaine.',
        {
          steps: [
            ['Rassemble', 'Word, Excel, PDF et le classeur à côté de la marmite. Écarte les doublons.'],
            ['Choisis la version valable', 'Une personne décide. Le reste part aux archives.'],
            ['Isole les recettes de base', 'Bouillon, roux et sauce tomate se gèrent une fois et servent partout.'],
            ['Classe comme tu travailles', 'Par cycle de menus, par type ou par cuisine, pas tout à la fois.'],
            ['Répartis les droits', 'Qui modifie, qui lit seulement ? Décide-le avant de partager.']
          ]
        },
        'Tu trouveras des exemples dans [organiser ses recettes](@feature:organise).'
      ],
      [
        'Allergènes et régimes : aucune place pour l’erreur',
        'Dans l’UE, tu dois pouvoir dire quels allergènes, parmi les 14, contient un plat, même non préemballé. En cuisine collective, le danger est rarement dans l’ingrédient principal. Il est dans le bouillon au céleri, le roux au gluten ou le produit de remplacement pris parce que la marque habituelle manquait.\n\nRattache donc les allergènes à la recette, pas à une liste à part. Si le bouillon change, tous les plats changent avec lui. Les règles sont dans [règles sur les allergènes](@post:en/blog/allergen-information-rules-restaurants).'
      ],
      [
        'Choisir un logiciel de fiches recettes',
        'Il existe de gros logiciels qui gèrent aussi les commandes, les stocks et les cycles de menus selon la valeur nutritionnelle. Si tu en as besoin, prends-en un. Si tu veux surtout des recettes justes et faciles à retrouver, un outil plus léger se met en place plus vite.',
        {
          check: [
            'Lit-il tes fichiers Word, Excel et PDF sans tout retaper ?',
            'Convertit-il vers n’importe quel nombre de portions ?',
            'Le personnel sans adresse e-mail peut-il se connecter ?',
            'Vois-tu aussi les allergènes des recettes de base ?',
            'Fonctionne-t-il sur téléphone ou tablette, à côté de la marmite ?',
            'Peux-tu imprimer, et récupérer tes recettes ?'
          ]
        },
        'Savour fait les six. Tu importes ton dossier ([numériser ses recettes](@feature:digitise)), tu convertis, tu partages avec des droits et tu crées des [comptes pour le personnel](@feature:werkvloer) qui doit seulement lire. Ce que Savour ne fait pas : les menus selon la valeur nutritionnelle, les commandes et les stocks.'
      ],
      [
        'Questions fréquentes',
        'Des réponses courtes, faciles à retrouver.',
        {
          faq: [
            [
              'Comment convertir une recette pour plus de portions ?',
              'Divise le rendement voulu par celui de la recette et multiplie chaque ingrédient par ce facteur. De 100 à 320 portions, c’est × 3,2. Le sel et les épices fortes s’ajustent en goûtant.'
            ],
            [
              'Combien coûte Savour pour une cuisine collective ?',
              'L’essai est gratuit, jusqu’à 100 recettes. Pour une équipe, il y a Savour Entreprise pour 5, 10 ou 25 personnes, à partir de 8,99 € par mois. Les prix actuels sont sur la [page des tarifs](/savour-pro).'
            ],
            [
              'Quelqu’un peut-il transférer mes recettes ?',
              'Oui. Avec le [service d’import](@service), nous transférons ton dossier et vérifions chaque recette.'
            ]
          ]
        }
      ]
    ],
    outro: 'Envie de voir ? Ouvre la [démo](@demo), choisis une recette et passe-la à 320 portions. Sans compte.'
  }
};
