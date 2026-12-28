// Uitbreiding van het gratis gereedschap, groep 6 (28 december 2026): recept omrekenen en de foodcost-calculator, in vijf
// talen, op vragen uit Search Console (recept omrekenen, foodcost berekenen, kostprijsberekening horeca, food cost
// formula). Zelfde opbouw als tools/site-verdieping-groep1.mjs, zonder kop; tools/build-seo.mjs zet de secties vóór de
// laatste sectie van tools/site-gereedschap.mjs. Bedragen en hoeveelheden zijn rekenvoorbeelden. De tabel "Wat gebeurt
// er met een regel" is nagekeken in het gereedschap zelf: verandert js/recept-omrekenen.js, kijk hem dan opnieuw na.
export const GROEP6 = {
  omrekenen: {
    nl: {
      sections: [
        [
          'Van 4 personen naar elk aantal',
          'De factor is altijd: wat je nodig hebt, gedeeld door wat het recept maakt. Daarmee vermenigvuldig je elke regel.',
          {
            head: ['Van 4 naar', 'Factor', '300 g rijst wordt'],
            rows: [
              ['2 personen', '0,5', '150 g'],
              ['6 personen', '1,5', '450 g'],
              ['10 personen', '2,5', '750 g'],
              ['25 personen', '6,25', '1,875 kg'],
              ['50 personen', '12,5', '3,75 kg'],
              ['100 personen', '25', '7,5 kg']
            ]
          },
          'Een tabel voor lepels, cups en ounces staat in de [omrekentabel](@post:en/blog/recipe-scaling-conversion-chart).'
        ],
        [
          'Wat gebeurt er met elke regel?',
          'Savour rekent alleen om wat zeker is. Bij de rest staat erbij dat het niet is omgerekend.',
          {
            head: ['Jij plakt', 'Bij 2×', 'Uitleg'],
            rows: [
              ['1 ½ el olie', '3 el olie', 'Breuken tellen mee'],
              ['2-3 uien', '4-6 uien', 'Allebei de getallen gaan mee'],
              ['1 blik tomaten van 400 g', '2 blikken tomaten van 400 g', 'Het gewicht per blik blijft staan'],
              ['snufje zout', 'snufje zout', 'Niet omgerekend: proef zelf'],
              [
                '1 kg wortels, 200 g uien',
                '2 kg wortels, 200 g uien',
                'Alleen de eerste hoeveelheid. Zet elk ingrediënt op een eigen regel'
              ]
            ]
          }
        ],
        [
          'Een half ei? Weeg het af',
          'Soms komt een aantal niet rond uit. Een recept voor 8 met 5 eieren heeft voor 12 personen 7,5 ei nodig. Reken dan met gewicht: een ei zonder schaal weegt ongeveer 50 gram, dus je weegt 375 gram af.',
          'Gewichten van knoflook, gelatine, vanille en meer staan in [hoeveel weegt een ei](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ],
        [
          'Voor hoeveel personen kook je echt?',
          'Bij een groep is het aantal gasten niet altijd het aantal porties. Tel eerst op, reken dan pas om.',
          {
            head: ['Wie', 'Aantal', 'Porties'],
            rows: [
              ['Volwassenen', '45', '45'],
              ['Kinderen, halve portie', '10', '5'],
              ['Personeel', '6', '6'],
              ['Samen', '61', '56']
            ],
            note: 'Voorbeeld. Staan er meer gerechten op een buffet, maak dan per gerecht kleinere porties.'
          },
          'Kook je vaker voor grote groepen? Kijk bij [Savour voor cateraars](@audience:catering).'
        ],
        [
          'Past het in je pan?',
          'Voor 120 gasten met 300 ml soep maak je 36 liter. Een pan van 20 liter vul je voor ongeveer driekwart, dus met 15 liter. Dan heb je drie pannen van 12 liter nodig.',
          'Reken het recept daarom om naar één pan, en maak die drie keer. Zo blijven kooktijd en smaak beter voorspelbaar. Meer hierover in [recepten opschalen zonder fouten](@post:en/blog/scaling-recipes-without-errors).'
        ]
      ],
      faq: [
        [
          'Kan ik ook een foto of Word-bestand omrekenen?',
          'Op deze pagina plak je tekst. In Savour kun je ook Word, PDF, Excel en foto’s inladen: zie [recepten digitaliseren](@feature:digitise).'
        ],
        ['Kan ik het omgerekende recept printen?', 'Ja. Onder het recept staan knoppen om te printen en te kopiëren.'],
        [
          'Wat kost het recept na het omrekenen?',
          'De kosten per portie blijven ongeveer gelijk. Reken ze uit met de gratis [foodcost-calculator](@tool:foodcost).'
        ]
      ]
    },
    en: {
      sections: [
        [
          'From 4 people to any number',
          'The factor is always what you need divided by what the recipe makes. Multiply every line by it.',
          {
            head: ['From 4 to', 'Factor', '300 g of rice becomes'],
            rows: [
              ['2 people', '0.5', '150 g'],
              ['6 people', '1.5', '450 g'],
              ['10 people', '2.5', '750 g'],
              ['25 people', '6.25', '1.875 kg'],
              ['50 people', '12.5', '3.75 kg'],
              ['100 people', '25', '7.5 kg']
            ]
          },
          'For spoons, cups and ounces, see the [conversion chart](@post:en/blog/recipe-scaling-conversion-chart).'
        ],
        [
          'What happens to each line?',
          'Savour only scales what is certain. Everything else gets a note saying it was not scaled.',
          {
            head: ['You paste', 'At 2×', 'Explanation'],
            rows: [
              ['1 ½ tbsp oil', '3 tbsp oil', 'Fractions work'],
              ['2-3 onions', '4-6 onions', 'Both numbers are scaled'],
              ['1 kg flour', '2 kg flour', 'Weights and volumes always follow'],
              ['pinch of salt', 'pinch of salt', 'Not scaled: taste it yourself'],
              [
                '1 kg carrots, 200 g onions',
                '2 kg carrots, 200 g onions',
                'Only the first quantity. Put each ingredient on its own line'
              ]
            ]
          }
        ],
        [
          'Half an egg? Weigh it',
          'Sometimes a number does not come out even. A recipe for 8 with 5 eggs needs 7.5 eggs for 12 people. Work by weight instead: an egg without its shell weighs about 50 grams, so you weigh out 375 grams.',
          'Weights for garlic, gelatine, vanilla and more are in [how much does an egg weigh](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ],
        [
          'How many people are you really cooking for?',
          'With a group, the number of guests is not always the number of portions. Add up first, then scale.',
          {
            head: ['Who', 'Number', 'Portions'],
            rows: [
              ['Adults', '45', '45'],
              ['Children, half portion', '10', '5'],
              ['Staff', '6', '6'],
              ['Total', '61', '56']
            ],
            note: 'Example. If there are several dishes on a buffet, make smaller portions of each.'
          },
          'Do you often cook for large groups? See [Savour for caterers](@audience:catering).'
        ],
        [
          'Does it fit in your pot?',
          'For 120 guests at 300 ml of soup each you make 36 litres. You fill a 20 litre pot to about three quarters, so 15 litres. That means three pots of 12 litres.',
          'So scale the recipe to one pot and make it three times. Cooking time and taste stay easier to predict. More in [scaling recipes without errors](@post:en/blog/scaling-recipes-without-errors).'
        ]
      ],
      faq: [
        [
          'Can I convert a photo or Word file too?',
          'On this page you paste text. In Savour you can also import Word, PDF, Excel and photos: see [digitising recipes](@feature:digitise).'
        ],
        ['Can I print the scaled recipe?', 'Yes. Below the recipe there are buttons to print and copy it.'],
        [
          'What does the recipe cost after scaling?',
          'The cost per portion stays about the same. Work it out with the free [food cost calculator](@tool:foodcost).'
        ]
      ]
    },
    de: {
      sections: [
        [
          'Von 4 Personen auf jede Menge',
          'Der Faktor ist immer: was du brauchst, geteilt durch das, was das Rezept ergibt. Damit nimmst du jede Zeile mal.',
          {
            head: ['Von 4 auf', 'Faktor', 'Aus 300 g Reis werden'],
            rows: [
              ['2 Personen', '0,5', '150 g'],
              ['6 Personen', '1,5', '450 g'],
              ['10 Personen', '2,5', '750 g'],
              ['25 Personen', '6,25', '1,875 kg'],
              ['50 Personen', '12,5', '3,75 kg'],
              ['100 Personen', '25', '7,5 kg']
            ]
          },
          'Für Löffel, Cups und Unzen gibt es die [Umrechnungstabelle](@post:en/blog/recipe-scaling-conversion-chart).'
        ],
        [
          'Was passiert mit jeder Zeile?',
          'Savour rechnet nur um, was sicher ist. Beim Rest steht dabei, dass es nicht umgerechnet wurde.',
          {
            head: ['Du fügst ein', 'Bei 2×', 'Erklärung'],
            rows: [
              ['1 ½ EL Öl', '3 EL Öl', 'Brüche zählen mit'],
              ['2-3 Zwiebeln', '4-6 Zwiebeln', 'Beide Zahlen werden umgerechnet'],
              ['1 kg Mehl', '2 kg Mehl', 'Gewicht und Volumen gehen immer mit'],
              ['Prise Salz', 'Prise Salz', 'Nicht umgerechnet: selbst abschmecken'],
              [
                '1 kg Karotten, 200 g Zwiebeln',
                '2 kg Karotten, 200 g Zwiebeln',
                'Nur die erste Menge. Schreib jede Zutat in eine eigene Zeile'
              ]
            ]
          }
        ],
        [
          'Ein halbes Ei? Abwiegen',
          'Manchmal geht eine Stückzahl nicht auf. Ein Rezept für 8 mit 5 Eiern braucht für 12 Personen 7,5 Eier. Rechne dann mit Gewicht: Ein Ei ohne Schale wiegt etwa 50 Gramm, du wiegst also 375 Gramm ab.',
          'Gewichte von Knoblauch, Gelatine, Vanille und mehr stehen in [wie viel wiegt ein Ei](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ],
        [
          'Für wie viele Personen kochst du wirklich?',
          'Bei Gruppen ist die Zahl der Gäste nicht immer die Zahl der Portionen. Erst zusammenzählen, dann umrechnen.',
          {
            head: ['Wer', 'Anzahl', 'Portionen'],
            rows: [
              ['Erwachsene', '45', '45'],
              ['Kinder, halbe Portion', '10', '5'],
              ['Personal', '6', '6'],
              ['Zusammen', '61', '56']
            ],
            note: 'Beispiel. Stehen mehrere Gerichte auf dem Buffet, mach pro Gericht kleinere Portionen.'
          },
          'Kochst du öfter für große Gruppen? Schau bei [Savour für Caterer](@audience:catering).'
        ],
        [
          'Passt es in den Topf?',
          'Für 120 Gäste mit je 300 ml Suppe kochst du 36 Liter. Einen 20-Liter-Topf füllst du zu etwa drei Vierteln, also mit 15 Litern. Du brauchst dann drei Töpfe mit je 12 Litern.',
          'Rechne das Rezept deshalb auf einen Topf um und koch es dreimal. So bleiben Kochzeit und Geschmack besser vorhersehbar. Mehr dazu in [Rezepte hochrechnen ohne Fehler](@post:en/blog/scaling-recipes-without-errors).'
        ]
      ],
      faq: [
        [
          'Kann ich auch ein Foto oder eine Word-Datei umrechnen?',
          'Auf dieser Seite fügst du Text ein. In Savour kannst du auch Word, PDF, Excel und Fotos importieren: siehe [Rezepte digitalisieren](@feature:digitise).'
        ],
        ['Kann ich das umgerechnete Rezept drucken?', 'Ja. Unter dem Rezept gibt es Knöpfe zum Drucken und Kopieren.'],
        [
          'Was kostet das Rezept nach dem Umrechnen?',
          'Die Kosten pro Portion bleiben etwa gleich. Berechne sie mit dem kostenlosen [Wareneinsatz-Rechner](@tool:foodcost).'
        ]
      ]
    },
    es: {
      sections: [
        [
          'De 4 personas a cualquier cantidad',
          'El factor es siempre lo que necesitas dividido entre lo que da la receta. Multiplica cada línea por él.',
          {
            head: ['De 4 a', 'Factor', '300 g de arroz pasan a'],
            rows: [
              ['2 personas', '0,5', '150 g'],
              ['6 personas', '1,5', '450 g'],
              ['10 personas', '2,5', '750 g'],
              ['25 personas', '6,25', '1,875 kg'],
              ['50 personas', '12,5', '3,75 kg'],
              ['100 personas', '25', '7,5 kg']
            ]
          },
          'Para cucharadas, tazas y onzas tienes la [tabla de conversión](@post:en/blog/recipe-scaling-conversion-chart).'
        ],
        [
          '¿Qué pasa con cada línea?',
          'Savour solo convierte lo que es seguro. En el resto indica que no se ha convertido.',
          {
            head: ['Tú pegas', 'Con 2×', 'Explicación'],
            rows: [
              ['1 ½ cda de aceite', '3 cda de aceite', 'Las fracciones cuentan'],
              ['2-3 cebollas', '4-6 cebollas', 'Se convierten los dos números'],
              ['1 kg de harina', '2 kg de harina', 'Peso y volumen siempre se convierten'],
              ['pizca de sal', 'pizca de sal', 'Sin convertir: pruébalo tú'],
              [
                '1 kg de zanahorias, 200 g de cebollas',
                '2 kg de zanahorias, 200 g de cebollas',
                'Solo la primera cantidad. Pon cada ingrediente en su propia línea'
              ]
            ]
          }
        ],
        [
          '¿Medio huevo? Pésalo',
          'A veces el número no sale redondo. Una receta para 8 con 5 huevos necesita 7,5 huevos para 12 personas. Calcula entonces por peso: un huevo sin cáscara pesa unos 50 gramos, así que pesas 375 gramos.',
          'Los pesos del ajo, la gelatina, la vainilla y más están en [cuánto pesa un huevo](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ],
        [
          '¿Para cuántas personas cocinas de verdad?',
          'En un grupo, el número de invitados no siempre es el número de raciones. Primero suma y después convierte.',
          {
            head: ['Quién', 'Cantidad', 'Raciones'],
            rows: [
              ['Adultos', '45', '45'],
              ['Niños, media ración', '10', '5'],
              ['Personal', '6', '6'],
              ['Total', '61', '56']
            ],
            note: 'Ejemplo. Si hay varios platos en un bufé, haz raciones más pequeñas de cada uno.'
          },
          '¿Cocinas a menudo para grupos grandes? Mira [Savour para catering](@audience:catering).'
        ],
        [
          '¿Cabe en tu olla?',
          'Para 120 invitados con 300 ml de sopa haces 36 litros. Una olla de 20 litros se llena hasta unas tres cuartas partes, es decir, 15 litros. Necesitas entonces tres ollas de 12 litros.',
          'Convierte la receta para una olla y hazla tres veces. Así el tiempo de cocción y el sabor son más previsibles. Más en [escalar recetas sin errores](@post:en/blog/scaling-recipes-without-errors).'
        ]
      ],
      faq: [
        [
          '¿Puedo convertir también una foto o un archivo de Word?',
          'En esta página pegas texto. En Savour también puedes importar Word, PDF, Excel y fotos: mira [digitalizar recetas](@feature:digitise).'
        ],
        ['¿Puedo imprimir la receta convertida?', 'Sí. Debajo de la receta hay botones para imprimir y copiar.'],
        [
          '¿Cuánto cuesta la receta después de convertirla?',
          'El coste por ración queda más o menos igual. Calcúlalo con la [calculadora de food cost](@tool:foodcost) gratuita.'
        ]
      ]
    },
    fr: {
      sections: [
        [
          'De 4 personnes à n’importe quel nombre',
          'Le facteur est toujours ce qu’il te faut divisé par ce que donne la recette. Multiplie chaque ligne par ce chiffre.',
          {
            head: ['De 4 à', 'Facteur', '300 g de riz deviennent'],
            rows: [
              ['2 personnes', '0,5', '150 g'],
              ['6 personnes', '1,5', '450 g'],
              ['10 personnes', '2,5', '750 g'],
              ['25 personnes', '6,25', '1,875 kg'],
              ['50 personnes', '12,5', '3,75 kg'],
              ['100 personnes', '25', '7,5 kg']
            ]
          },
          'Pour les cuillères, cups et onces, voir le [tableau de conversion](@post:en/blog/recipe-scaling-conversion-chart).'
        ],
        [
          'Que devient chaque ligne ?',
          'Savour ne convertit que ce qui est sûr. Pour le reste, il indique que ce n’est pas converti.',
          {
            head: ['Tu colles', 'À 2×', 'Explication'],
            rows: [
              ['1 ½ c. à s. d’huile', '3 c. à s. d’huile', 'Les fractions comptent'],
              ['2-3 oignons', '4-6 oignons', 'Les deux chiffres sont convertis'],
              ['1 kg de farine', '2 kg de farine', 'Poids et volumes suivent toujours'],
              ['pincée de sel', 'pincée de sel', 'Non converti : goûte toi-même'],
              [
                '1 kg de carottes, 200 g d’oignons',
                '2 kg de carottes, 200 g d’oignons',
                'Seulement la première quantité. Mets chaque ingrédient sur sa propre ligne'
              ]
            ]
          }
        ],
        [
          'Un demi-œuf ? Pèse-le',
          'Parfois, le compte ne tombe pas juste. Une recette pour 8 avec 5 œufs demande 7,5 œufs pour 12 personnes. Calcule alors au poids : un œuf sans coquille pèse environ 50 grammes, tu en pèses donc 375.',
          'Les poids de l’ail, de la gélatine, de la vanille et d’autres produits sont dans [combien pèse un œuf](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ],
        [
          'Pour combien de personnes cuisines-tu vraiment ?',
          'Pour un groupe, le nombre de convives n’est pas toujours le nombre de portions. Additionne d’abord, convertis ensuite.',
          {
            head: ['Qui', 'Nombre', 'Portions'],
            rows: [
              ['Adultes', '45', '45'],
              ['Enfants, demi-portion', '10', '5'],
              ['Personnel', '6', '6'],
              ['Total', '61', '56']
            ],
            note: 'Exemple. S’il y a plusieurs plats au buffet, prévois des portions plus petites de chacun.'
          },
          'Tu cuisines souvent pour de grands groupes ? Regarde [Savour pour les traiteurs](@audience:catering).'
        ],
        [
          'Est-ce que ça tient dans la marmite ?',
          'Pour 120 convives à 300 ml de soupe, il te faut 36 litres. Une marmite de 20 litres se remplit aux trois quarts environ, donc 15 litres. Il te faut alors trois marmites de 12 litres.',
          'Convertis donc la recette pour une marmite et fais-la trois fois. Le temps de cuisson et le goût restent plus prévisibles. Plus dans [convertir les recettes sans erreur](@post:en/blog/scaling-recipes-without-errors).'
        ]
      ],
      faq: [
        [
          'Puis-je aussi convertir une photo ou un fichier Word ?',
          'Sur cette page, tu colles du texte. Dans Savour, tu peux aussi importer Word, PDF, Excel et des photos : voir [numériser ses recettes](@feature:digitise).'
        ],
        [
          'Puis-je imprimer la recette convertie ?',
          'Oui. Sous la recette, des boutons permettent de l’imprimer et de la copier.'
        ],
        [
          'Combien coûte la recette après conversion ?',
          'Le coût par portion reste à peu près le même. Calcule-le avec le [calculateur de food cost](@tool:foodcost) gratuit.'
        ]
      ]
    }
  },
  foodcost: {
    nl: {
      sections: [
        [
          'De formules achter de calculator',
          'Een kostprijsberekening in de horeca bestaat uit vier korte sommen. De calculator maakt ze voor je, maar zo reken je ze na.',
          {
            head: ['Wat', 'Formule', 'Voorbeeld'],
            rows: [
              [
                'Kosten per ingrediënt',
                'hoeveelheid × inkoopprijs ÷ deel dat overblijft',
                '0,150 kg × € 20 ÷ 0,80 = € 3,75'
              ],
              ['Foodcostpercentage', 'kostprijs ÷ verkoopprijs × 100', '€ 5,40 ÷ € 18,00 × 100 = 30%'],
              ['Verkoopprijs', 'kostprijs ÷ doel-foodcost', '€ 5,40 ÷ 0,30 = € 18,00'],
              ['Marge per bord', 'verkoopprijs − kostprijs', '€ 18,00 − € 5,40 = € 12,60']
            ],
            note: 'Alles zonder btw. De btw komt er pas bij als je de prijs op de kaart zet.'
          }
        ],
        [
          'Van factuur naar prijs per kilo',
          'Je leverancier rekent per doos, fles of tray. Vul bij Verpakking in hoeveel erin zit, dan rekent de calculator het terug.',
          {
            head: ['Op de factuur', 'Som', 'Prijs om mee te rekenen'],
            rows: [
              ['Doos van 5 kg voor € 18,50', '18,50 ÷ 5', '€ 3,70 per kilo'],
              ['Fles van 750 ml voor € 9,00', '9,00 ÷ 0,75', '€ 12,00 per liter'],
              ['Tray van 30 eieren voor € 7,50', '7,50 ÷ 30', '€ 0,25 per stuk'],
              ['6 blikken van 2,5 kg voor € 36,00', '36,00 ÷ 15', '€ 2,40 per kilo']
            ],
            note: 'Voorbeeldprijzen.'
          }
        ],
        [
          'Wat afval met je kostprijs doet',
          'Wat je weggooit, heb je wel betaald. Zo loopt een product van € 12,00 per kilo op.',
          {
            head: ['Afval', 'Blijft over van 1 kg', 'Echte prijs per kilo'],
            rows: [
              ['0%', '1.000 g', '€ 12,00'],
              ['15%', '850 g', '€ 14,12'],
              ['30%', '700 g', '€ 17,14'],
              ['50%', '500 g', '€ 24,00']
            ]
          },
          'Weet je je afval niet? Weeg één keer vóór en na het schoonmaken. Dat getal kun je daarna steeds gebruiken.'
        ],
        [
          'Een saus of fond doorrekenen',
          'Kies bovenaan voor Basisrecept. Inkoken maakt een jus duurder per liter, en dat wordt vaak vergeten.',
          {
            steps: [
              ['Tel de ingrediënten op', 'Samen € 24,00 voor 10 liter jus vóór het inkoken.'],
              ['Zet Inkoken aan', 'Er blijft 40% over: 4 liter.'],
              ['Lees de prijs per liter af', '€ 24,00 ÷ 4 = € 6,00 per liter.'],
              ['Reken terug naar het bord', '50 ml jus kost € 0,30. Zonder het inkoken was je op € 0,12 uitgekomen.']
            ]
          }
        ],
        [
          'Boven je doel? Twee wegen, een andere marge',
          'Een bord kost € 6,00 en je vraagt € 18,00 zonder btw. Dat is 33,3% foodcost, terwijl je 30% wilt.',
          {
            head: ['Wat je doet', 'Kostprijs', 'Prijs zonder btw', 'Foodcost', 'Marge'],
            rows: [
              ['Niets', '€ 6,00', '€ 18,00', '33,3%', '€ 12,00'],
              ['Bord goedkoper maken', '€ 5,40', '€ 18,00', '30%', '€ 12,60'],
              ['Prijs verhogen', '€ 6,00', '€ 20,00', '30%', '€ 14,00']
            ],
            note: 'Rekenvoorbeeld. Of je gasten € 20 willen betalen, weet jij het best.'
          },
          'Kijk dus naar het percentage én naar de euro’s. Wat er verder van je omzet af gaat, staat in [kosten en marges van een restaurant](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ],
      faq: [
        [
          'Hoe bereken ik mijn foodcost over een hele maand?',
          'Tel je beginvoorraad en je inkopen op, haal je eindvoorraad eraf en deel dat door je omzet zonder btw. Voorbeeld: (€ 4.000 + € 9.000 − € 3.500) ÷ € 32.000 = 29,7%.'
        ],
        [
          'Is dit handiger dan Excel?',
          'Voor één gerecht wel: de formules staan klaar. Voor je hele kaart is het handiger als de prijzen in je recepten zelf meerekenen, zoals bij [foodcost in Savour](@feature:foodcost).'
        ],
        [
          'Kan ik de berekening printen?',
          'Ja. Met Printen krijg je een net blad op één liggend A4, met de bereiding erbij als je die invult.'
        ]
      ]
    },
    en: {
      sections: [
        [
          'The food cost formulas behind the calculator',
          'Costing a dish comes down to four short sums. The calculator does them for you, but this is how you check them.',
          {
            head: ['What', 'Formula', 'Example'],
            rows: [
              [
                'Cost per ingredient',
                'quantity × purchase price ÷ share that is left',
                '0.150 kg × €20 ÷ 0.80 = €3.75'
              ],
              ['Food cost percentage', 'cost ÷ selling price × 100', '€5.40 ÷ €18.00 × 100 = 30%'],
              ['Selling price', 'cost ÷ target food cost', '€5.40 ÷ 0.30 = €18.00'],
              ['Margin per plate', 'selling price − cost', '€18.00 − €5.40 = €12.60']
            ],
            note: 'All before tax. Tax only comes in when you put the price on the menu.'
          }
        ],
        [
          'From invoice to price per kilo',
          'Your supplier charges per case, bottle or tray. Under Pack size, enter how much is in it and the calculator works it back.',
          {
            head: ['On the invoice', 'Sum', 'Price to work with'],
            rows: [
              ['5 kg case at €18.50', '18.50 ÷ 5', '€3.70 per kilo'],
              ['750 ml bottle at €9.00', '9.00 ÷ 0.75', '€12.00 per litre'],
              ['Tray of 30 eggs at €7.50', '7.50 ÷ 30', '€0.25 each'],
              ['6 tins of 2.5 kg at €36.00', '36.00 ÷ 15', '€2.40 per kilo']
            ],
            note: 'Example prices.'
          }
        ],
        [
          'What waste does to your cost',
          'You paid for what you throw away. This is how a product at €12.00 per kilo adds up, also called the edible portion cost.',
          {
            head: ['Waste', 'Left from 1 kg', 'Real price per kilo'],
            rows: [
              ['0%', '1,000 g', '€12.00'],
              ['15%', '850 g', '€14.12'],
              ['30%', '700 g', '€17.14'],
              ['50%', '500 g', '€24.00']
            ]
          },
          'Not sure about your waste? Weigh once before and once after trimming. You can keep using that number.'
        ],
        [
          'Costing a sauce or stock',
          'Choose Base recipe at the top. Reducing makes a jus more expensive per litre, and that is often forgotten.',
          {
            steps: [
              ['Add up the ingredients', '€24.00 in total for 10 litres of jus before reducing.'],
              ['Turn on Reduce', '40% is left: 4 litres.'],
              ['Read the price per litre', '€24.00 ÷ 4 = €6.00 per litre.'],
              [
                'Work back to the plate',
                '50 ml of jus costs €0.30. Without the reduction you would have ended up at €0.12.'
              ]
            ]
          }
        ],
        [
          'Above your target? Two routes, a different margin',
          'A plate costs €6.00 and you charge €18.00 before tax. That is a food cost of 33.3%, while you want 30%.',
          {
            head: ['What you do', 'Cost', 'Price before tax', 'Food cost', 'Margin'],
            rows: [
              ['Nothing', '€6.00', '€18.00', '33.3%', '€12.00'],
              ['Make the plate cheaper', '€5.40', '€18.00', '30%', '€12.60'],
              ['Raise the price', '€6.00', '€20.00', '30%', '€14.00']
            ],
            note: 'Worked example. You know best whether your guests will pay €20.'
          },
          'So look at the percentage and at the money. What else comes off your sales is in [restaurant costs and margins](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ],
      faq: [
        [
          'How do I calculate monthly food cost?',
          'Add your opening stock and your purchases, subtract your closing stock and divide by your sales before tax. Example: (€4,000 + €9,000 − €3,500) ÷ €32,000 = 29.7%.'
        ],
        [
          'Is this easier than Excel?',
          'For one dish it is: the formulas are ready. For a whole menu it helps when prices are part of your recipes, as with [food cost in Savour](@feature:foodcost).'
        ],
        [
          'Can I print the calculation?',
          'Yes. Print gives you a clean landscape A4 sheet, with the method if you fill it in.'
        ]
      ]
    },
    de: {
      sections: [
        [
          'Die Formeln hinter dem Rechner',
          'Den Wareneinsatz in der Gastronomie berechnest du mit vier kurzen Rechnungen. Der Rechner macht sie für dich, so prüfst du sie nach.',
          {
            head: ['Was', 'Formel', 'Beispiel'],
            rows: [
              [
                'Kosten pro Zutat',
                'Menge × Einkaufspreis ÷ Anteil, der übrig bleibt',
                '0,150 kg × 20 € ÷ 0,80 = 3,75 €'
              ],
              ['Wareneinsatzquote', 'Kosten ÷ Nettopreis × 100', '5,40 € ÷ 18,00 € × 100 = 30 %'],
              ['Verkaufspreis netto', 'Kosten ÷ Ziel-Wareneinsatz', '5,40 € ÷ 0,30 = 18,00 €'],
              ['Rohertrag pro Teller', 'Nettopreis − Kosten', '18,00 € − 5,40 € = 12,60 €']
            ],
            note: 'Alles netto. Die MwSt. kommt erst dazu, wenn du den Preis auf die Karte setzt.'
          }
        ],
        [
          'Von der Rechnung zum Kilopreis',
          'Dein Lieferant berechnet pro Karton, Flasche oder Lage. Trag bei Packung ein, wie viel drin ist, dann rechnet der Rechner es zurück.',
          {
            head: ['Auf der Rechnung', 'Rechnung', 'Preis zum Rechnen'],
            rows: [
              ['Karton mit 5 kg für 18,50 €', '18,50 ÷ 5', '3,70 € pro Kilo'],
              ['Flasche mit 750 ml für 9,00 €', '9,00 ÷ 0,75', '12,00 € pro Liter'],
              ['Eierhöcker mit 30 Eiern für 7,50 €', '7,50 ÷ 30', '0,25 € pro Stück'],
              ['6 Dosen à 2,5 kg für 36,00 €', '36,00 ÷ 15', '2,40 € pro Kilo']
            ],
            note: 'Beispielpreise.'
          }
        ],
        [
          'Was Abfall mit deinen Kosten macht',
          'Was du wegwirfst, hast du trotzdem bezahlt. So steigt ein Produkt für 12,00 € pro Kilo.',
          {
            head: ['Abfall', 'Bleibt von 1 kg', 'Echter Kilopreis'],
            rows: [
              ['0 %', '1.000 g', '12,00 €'],
              ['15 %', '850 g', '14,12 €'],
              ['30 %', '700 g', '17,14 €'],
              ['50 %', '500 g', '24,00 €']
            ]
          },
          'Du kennst deinen Abfall nicht? Wiege einmal vor und einmal nach dem Putzen. Mit dieser Zahl kannst du weiterrechnen.'
        ],
        [
          'Eine Sauce oder einen Fond kalkulieren',
          'Wähle oben Grundrezept. Durch das Einkochen wird eine Jus pro Liter teurer, und das wird oft vergessen.',
          {
            steps: [
              ['Zutaten zusammenzählen', 'Zusammen 24,00 € für 10 Liter Jus vor dem Einkochen.'],
              ['Einkochen einschalten', 'Es bleiben 40 % übrig: 4 Liter.'],
              ['Literpreis ablesen', '24,00 € ÷ 4 = 6,00 € pro Liter.'],
              [
                'Auf den Teller zurückrechnen',
                '50 ml Jus kosten 0,30 €. Ohne das Einkochen wärst du auf 0,12 € gekommen.'
              ]
            ]
          }
        ],
        [
          'Wareneinsatz zu hoch: was tun?',
          'Ein Teller kostet 6,00 € und du verlangst 18,00 € netto. Das sind 33,3 % Wareneinsatz, du willst aber 30 %.',
          {
            head: ['Was du machst', 'Kosten', 'Nettopreis', 'Wareneinsatz', 'Rohertrag'],
            rows: [
              ['Nichts', '6,00 €', '18,00 €', '33,3 %', '12,00 €'],
              ['Teller günstiger machen', '5,40 €', '18,00 €', '30 %', '12,60 €'],
              ['Preis erhöhen', '6,00 €', '20,00 €', '30 %', '14,00 €']
            ],
            note: 'Rechenbeispiel. Ob deine Gäste 20 € zahlen, weißt du am besten.'
          },
          'Schau also auf den Prozentsatz und auf die Euro. Was sonst noch vom Umsatz abgeht, steht in [Kosten und Margen im Restaurant](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ],
      faq: [
        [
          'Wie berechne ich den Wareneinsatz für einen ganzen Monat?',
          'Zähle Anfangsbestand und Einkäufe zusammen, zieh den Endbestand ab und teile durch deinen Nettoumsatz. Beispiel: (4.000 € + 9.000 € − 3.500 €) ÷ 32.000 € = 29,7 %.'
        ],
        [
          'Ist das praktischer als Excel?',
          'Für ein Gericht ja: Die Formeln sind fertig. Für die ganze Karte ist es praktischer, wenn die Preise in deinen Rezepten mitrechnen, wie beim [Wareneinsatz in Savour](@feature:foodcost).'
        ],
        [
          'Kann ich die Berechnung drucken?',
          'Ja. Mit Drucken bekommst du ein sauberes Blatt im A4-Querformat, auf Wunsch mit der Zubereitung.'
        ]
      ]
    },
    es: {
      sections: [
        [
          'Las fórmulas de la calculadora',
          'El escandallo de un plato son cuatro cuentas cortas. La calculadora las hace por ti, pero así puedes comprobarlas.',
          {
            head: ['Qué', 'Fórmula', 'Ejemplo'],
            rows: [
              [
                'Coste por ingrediente',
                'cantidad × precio de compra ÷ parte que queda',
                '0,150 kg × 20 € ÷ 0,80 = 3,75 €'
              ],
              ['Porcentaje de food cost', 'coste ÷ precio de venta × 100', '5,40 € ÷ 18,00 € × 100 = 30 %'],
              ['Precio de venta', 'coste ÷ food cost objetivo', '5,40 € ÷ 0,30 = 18,00 €'],
              ['Margen por plato', 'precio de venta − coste', '18,00 € − 5,40 € = 12,60 €']
            ],
            note: 'Todo sin IVA. El IVA se suma al poner el precio en la carta.'
          }
        ],
        [
          'De la factura al precio por kilo',
          'Tu proveedor cobra por caja, botella o bandeja. En Envase indicas cuánto trae y la calculadora hace la cuenta.',
          {
            head: ['En la factura', 'Cuenta', 'Precio para calcular'],
            rows: [
              ['Caja de 5 kg a 18,50 €', '18,50 ÷ 5', '3,70 € el kilo'],
              ['Botella de 750 ml a 9,00 €', '9,00 ÷ 0,75', '12,00 € el litro'],
              ['Bandeja de 30 huevos a 7,50 €', '7,50 ÷ 30', '0,25 € la unidad'],
              ['6 latas de 2,5 kg a 36,00 €', '36,00 ÷ 15', '2,40 € el kilo']
            ],
            note: 'Precios de ejemplo.'
          }
        ],
        [
          'Qué hace la merma con tu coste',
          'Lo que tiras también lo has pagado. Así sube un producto de 12,00 € el kilo.',
          {
            head: ['Merma', 'Queda de 1 kg', 'Precio real por kilo'],
            rows: [
              ['0 %', '1000 g', '12,00 €'],
              ['15 %', '850 g', '14,12 €'],
              ['30 %', '700 g', '17,14 €'],
              ['50 %', '500 g', '24,00 €']
            ]
          },
          '¿No conoces tu merma? Pesa una vez antes y otra después de limpiar. Ese número te sirve para las próximas veces.'
        ],
        [
          'Calcular el coste de una salsa o un fondo',
          'Elige Receta base arriba. Al reducir, un jugo sale más caro por litro, y eso se olvida a menudo.',
          {
            steps: [
              ['Suma los ingredientes', 'En total 24,00 € para 10 litros de jugo antes de reducir.'],
              ['Activa Reducir', 'Queda el 40 %: 4 litros.'],
              ['Lee el precio por litro', '24,00 € ÷ 4 = 6,00 € el litro.'],
              ['Vuelve al plato', '50 ml de jugo cuestan 0,30 €. Sin contar la reducción te habrían salido 0,12 €.']
            ]
          }
        ],
        [
          '¿Por encima del objetivo? Dos caminos, otro margen',
          'Un plato cuesta 6,00 € y cobras 18,00 € sin IVA. Es un food cost del 33,3 %, y tú quieres un 30 %.',
          {
            head: ['Qué haces', 'Coste', 'Precio sin IVA', 'Food cost', 'Margen'],
            rows: [
              ['Nada', '6,00 €', '18,00 €', '33,3 %', '12,00 €'],
              ['Abaratar el plato', '5,40 €', '18,00 €', '30 %', '12,60 €'],
              ['Subir el precio', '6,00 €', '20,00 €', '30 %', '14,00 €']
            ],
            note: 'Ejemplo. Si tus clientes pagarían 20 €, lo sabes tú mejor que nadie.'
          },
          'Mira el porcentaje y también los euros. Qué más sale de tus ventas está en [costes y márgenes del restaurante](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ],
      faq: [
        [
          '¿Cómo calculo el food cost de un mes entero?',
          'Suma las existencias iniciales y las compras, resta las existencias finales y divide entre tus ventas sin IVA. Ejemplo: (4000 € + 9000 € − 3500 €) ÷ 32 000 € = 29,7 %.'
        ],
        [
          '¿Es más práctico que Excel?',
          'Para un plato, sí: las fórmulas ya están hechas. Para toda la carta es más práctico que los precios cuenten en tus propias recetas, como en el [food cost de Savour](@feature:foodcost).'
        ],
        [
          '¿Puedo imprimir el cálculo?',
          'Sí. Con Imprimir obtienes una hoja A4 horizontal y clara, con la elaboración si la escribes.'
        ]
      ]
    },
    fr: {
      sections: [
        [
          'Les formules derrière le calculateur',
          'Le calcul du food cost tient en quatre petites opérations. Le calculateur les fait pour toi, mais voici comment les vérifier.',
          {
            head: ['Quoi', 'Formule', 'Exemple'],
            rows: [
              ['Coût par ingrédient', 'quantité × prix d’achat ÷ part qui reste', '0,150 kg × 20 € ÷ 0,80 = 3,75 €'],
              ['Pourcentage de food cost', 'coût ÷ prix de vente HT × 100', '5,40 € ÷ 18,00 € × 100 = 30 %'],
              ['Prix de vente HT', 'coût ÷ food cost cible', '5,40 € ÷ 0,30 = 18,00 €'],
              ['Marge par assiette', 'prix de vente HT − coût', '18,00 € − 5,40 € = 12,60 €']
            ],
            note: 'Tout est HT. La TVA s’ajoute quand tu mets le prix à la carte.'
          }
        ],
        [
          'De la facture au prix au kilo',
          'Ton fournisseur facture au carton, à la bouteille ou au plateau. Sous Conditionnement, indique combien il contient et le calculateur fait le reste.',
          {
            head: ['Sur la facture', 'Calcul', 'Prix à utiliser'],
            rows: [
              ['Carton de 5 kg à 18,50 €', '18,50 ÷ 5', '3,70 € le kilo'],
              ['Bouteille de 750 ml à 9,00 €', '9,00 ÷ 0,75', '12,00 € le litre'],
              ['Plateau de 30 œufs à 7,50 €', '7,50 ÷ 30', '0,25 € la pièce'],
              ['6 boîtes de 2,5 kg à 36,00 €', '36,00 ÷ 15', '2,40 € le kilo']
            ],
            note: 'Prix donnés en exemple.'
          }
        ],
        [
          'L’effet des pertes sur ton coût',
          'Ce que tu jettes, tu l’as payé aussi. Voici comment grimpe un produit à 12,00 € le kilo.',
          {
            head: ['Perte', 'Reste de 1 kg', 'Vrai prix au kilo'],
            rows: [
              ['0 %', '1 000 g', '12,00 €'],
              ['15 %', '850 g', '14,12 €'],
              ['30 %', '700 g', '17,14 €'],
              ['50 %', '500 g', '24,00 €']
            ]
          },
          'Tu ne connais pas tes pertes ? Pèse une fois avant et une fois après le parage. Ce chiffre te servira ensuite.'
        ],
        [
          'Chiffrer une sauce ou un fond',
          'Choisis Recette de base en haut. En réduisant, un jus coûte plus cher au litre, et on l’oublie souvent.',
          {
            steps: [
              ['Additionne les ingrédients', '24,00 € au total pour 10 litres de jus avant réduction.'],
              ['Active Réduire', 'Il reste 40 % : 4 litres.'],
              ['Lis le prix au litre', '24,00 € ÷ 4 = 6,00 € le litre.'],
              ['Reviens à l’assiette', '50 ml de jus coûtent 0,30 €. Sans la réduction, tu serais arrivé à 0,12 €.']
            ]
          }
        ],
        [
          'Au-dessus de ta cible ? Deux voies, une autre marge',
          'Une assiette coûte 6,00 € et tu demandes 18,00 € HT. Cela fait 33,3 % de food cost, alors que tu vises 30 %.',
          {
            head: ['Ce que tu fais', 'Coût', 'Prix HT', 'Food cost', 'Marge'],
            rows: [
              ['Rien', '6,00 €', '18,00 €', '33,3 %', '12,00 €'],
              ['Alléger le coût de l’assiette', '5,40 €', '18,00 €', '30 %', '12,60 €'],
              ['Augmenter le prix', '6,00 €', '20,00 €', '30 %', '14,00 €']
            ],
            note: 'Exemple. Tu sais mieux que personne si tes clients paieraient 20 €.'
          },
          'Regarde donc le pourcentage et les euros. Ce qui part encore de ton chiffre d’affaires est dans [coûts et marges au restaurant](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ],
      faq: [
        [
          'Comment calculer le food cost d’un mois entier ?',
          'Additionne le stock de départ et les achats, retire le stock final et divise par ton chiffre d’affaires HT. Exemple : (4 000 € + 9 000 € − 3 500 €) ÷ 32 000 € = 29,7 %.'
        ],
        [
          'Est-ce plus pratique qu’Excel ?',
          'Pour un plat, oui : les formules sont prêtes. Pour toute la carte, c’est plus pratique quand les prix suivent dans tes recettes, comme avec le [food cost dans Savour](@feature:foodcost).'
        ],
        [
          'Puis-je imprimer le calcul ?',
          'Oui. Imprimer te donne une feuille A4 paysage bien nette, avec la préparation si tu la remplis.'
        ]
      ]
    }
  }
};
