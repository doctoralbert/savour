// Uitbreiding van de voor-wiepagina's, groep 4 (27 december 2026): cateraars, koks en keukenbrigades, in vijf talen,
// op vragen uit Search Console. Zelfde opbouw en regels als tools/site-verdieping-groep1.mjs. Bedragen en grammen zijn
// rekenvoorbeelden en staan ook zo op de pagina.
export const GROEP4 = {
  catering: {
    nl: {
      kop: {
        title: 'Recepten voor catering omrekenen per gast | Savour',
        desc: 'Hoe pas je een recept aan voor 250 gasten? Met rekenvoorbeeld per gast, planning, allergenen en kostprijs. Savour rekent je cateringrecepten om.'
      },
      faq: [
        [
          'Hoe pas ik een restaurantrecept aan voor catering?',
          'Reken vanuit gram per gast in plaats van per bord, vermenigvuldig met het aantal gasten en maak eerst een proefbatch. Zout, binding en garing pas je op smaak en gevoel aan.'
        ],
        [
          'Kan ik per event een eigen lijst maken?',
          'Ja. In een mep-lijst krijgt elke kaart zijn eigen aantal couverts. Zie [mep-lijsten](@feature:mep).'
        ]
      ],
      sections: [
        [
          'Zo pas je een recept aan voor een groot aantal gasten',
          'Een recept voor vier borden is nog geen cateringrecept. Dit is de volgorde die werkt.',
          {
            steps: [
              [
                'Reken in gram per gast',
                'Niet in “een schep” of “een bord”. Bij een walking dinner is een gang kleiner dan aan tafel.'
              ],
              ['Vermenigvuldig met het aantal gasten', 'Savour doet dat voor alle ingrediënten tegelijk.'],
              ['Kijk apart naar zout, kruiden en binding', 'Begin met minder, proef en vul aan.'],
              [
                'Denk aan je pannen en ovens',
                'Een grote batch gaart anders. Verdeel hem als hij niet in één keer past.'
              ],
              ['Maak een proefbatch', 'En schrijf op wat je hebt aangepast, voor het volgende event.']
            ]
          },
          'Meer hierover in [recepten opschalen zonder fouten](@post:en/blog/scaling-recipes-without-errors). Snel iets omrekenen kan gratis met de [omrekenhulp](@tool:omrekenen).'
        ],
        [
          'Rekenvoorbeeld: hoofdgerecht voor 250 gasten',
          'Vul je eigen grammen in; de rekensom blijft hetzelfde.',
          {
            head: ['Onderdeel', 'Per gast', '250 gasten'],
            rows: [
              ['Vlees, gegaard', '130 g', '32,5 kg'],
              ['Aardappelpuree', '120 g', '30 kg'],
              ['Groente', '90 g', '22,5 kg'],
              ['Saus', '40 g', '10 kg']
            ],
            note: 'Verliest het vlees 20% bij het garen? Dan bestel je 32,5 ÷ 0,8 = 40,6 kg rauw.'
          }
        ],
        [
          'Van offerte tot opruimen',
          'Bij catering gaat het zelden mis aan het fornuis. Het gaat mis omdat iets niet op de lijst stond.',
          {
            head: ['Wanneer', 'Wat je doet'],
            rows: [
              ['Bij de offerte', '[Kostprijs per gast](@feature:foodcost) berekenen en dieetwensen vragen'],
              ['Een week ervoor', 'Aantallen vastzetten en bestellen'],
              ['Twee dagen ervoor', 'Fonds, sauzen en alles wat beter wordt van een nacht rust'],
              ['De dag ervoor', 'Snijden, portioneren en labelen'],
              ['Op de dag', 'Laden aan de hand van de [mep-lijst](@feature:mep), op locatie afvinken'],
              ['Erna', 'Noteren wat over was, dat scheelt de volgende keer']
            ]
          },
          'Een kant-en-klare aanpak staat in [mep-lijsten in Savour](@post:en/blog/prep-lists-in-savour).'
        ],
        [
          'Wat kost het per gast?',
          'Tel de kostprijs per gang op en je ziet meteen of je prijs klopt.',
          {
            head: ['Gang', 'Kostprijs per gast'],
            rows: [
              ['Amuse', '€ 0,85'],
              ['Voorgerecht', '€ 2,10'],
              ['Hoofdgerecht', '€ 5,40'],
              ['Dessert', '€ 1,65'],
              ['Samen', '€ 10,00']
            ],
            note: 'Voorbeeld. Voor 250 gasten is dat € 2.500 aan ingrediënten. Vraag je € 40 per gast zonder btw, dan is je foodcost 25%.'
          },
          'Zelf rekenen kan gratis met de [foodcost calculator](@tool:foodcost). Personeel, huur en vervoer komen er nog bij: zie [kosten en marges in de horeca](@post:en/blog/restaurant-costs-and-margins).'
        ],
        [
          'Allergenen op locatie',
          'Je staat niet in je eigen keuken, en de bediening is vaak ingehuurd. Regel dit vooraf.',
          {
            check: [
              'Vraag dieetwensen op tegelijk met het definitieve aantal gasten.',
              'Neem per gerecht een allergenenlijst mee, geprint en op de telefoon.',
              'Label elke bak met de naam van het gerecht en de allergenen.',
              'Geef apart gemaakte borden een eigen plek en eigen bestek.',
              'Spreek af wie vragen van gasten beantwoordt.'
            ]
          },
          'Wat je verplicht bent, lees je in [allergenenregels voor de horeca](@post:en/blog/allergen-information-rules-restaurants).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Catering recipes: scale quantities per guest | Savour',
        desc: 'How do you adapt a recipe for 250 guests? With a worked example per guest, planning, allergens and cost. Savour scales your catering recipes.'
      },
      faq: [
        [
          'How do I adapt a restaurant recipe for catering?',
          'Work in grams per guest instead of per plate, multiply by the number of guests and make a trial batch first. Adjust salt, thickening and cooking by taste and feel.'
        ],
        [
          'Can I make a separate list per event?',
          'Yes. In a prep list every menu has its own number of covers. See [prep lists](@feature:mep).'
        ]
      ],
      sections: [
        [
          'How to adapt a recipe for a large number of guests',
          'A recipe for four plates is not a catering recipe yet. This is the order that works.',
          {
            steps: [
              [
                'Work in grams per guest',
                'Not in “a scoop” or “a plate”. At a walking dinner a course is smaller than at the table.'
              ],
              ['Multiply by the number of guests', 'Savour does this for all ingredients at once.'],
              ['Look at salt, spices and thickening separately', 'Start with less, taste and add.'],
              [
                'Think of your pans and ovens',
                'A large batch cooks differently. Split it if it does not fit in one go.'
              ],
              ['Make a trial batch', 'And write down what you changed, for the next event.']
            ]
          },
          'More in [scaling recipes without errors](@post:en/blog/scaling-recipes-without-errors). For a quick conversion, use the free [recipe converter](@tool:omrekenen).'
        ],
        [
          'Worked example: main course for 250 guests',
          'Fill in your own grams; the sum stays the same.',
          {
            head: ['Component', 'Per guest', '250 guests'],
            rows: [
              ['Meat, cooked', '130 g', '32.5 kg'],
              ['Mashed potato', '120 g', '30 kg'],
              ['Vegetables', '90 g', '22.5 kg'],
              ['Sauce', '40 g', '10 kg']
            ],
            note: 'Does the meat lose 20% while cooking? Then you order 32.5 ÷ 0.8 = 40.6 kg raw.'
          }
        ],
        [
          'From quote to clearing up',
          'Catering rarely goes wrong at the stove. It goes wrong because something was not on the list.',
          {
            head: ['When', 'What you do'],
            rows: [
              ['With the quote', 'Work out the [cost per guest](@feature:foodcost) and ask about dietary needs'],
              ['A week before', 'Fix the numbers and order'],
              ['Two days before', 'Stocks, sauces and anything that gets better overnight'],
              ['The day before', 'Cut, portion and label'],
              ['On the day', 'Load from the [prep list](@feature:mep), tick off on site'],
              ['Afterwards', 'Note what was left over; it helps next time']
            ]
          },
          'A ready-made approach is in [prep lists in Savour](@post:en/blog/prep-lists-in-savour).'
        ],
        [
          'What does it cost per guest?',
          'Add up the cost per course and you see at once whether your price is right.',
          {
            head: ['Course', 'Cost per guest'],
            rows: [
              ['Amuse-bouche', '€0.85'],
              ['Starter', '€2.10'],
              ['Main course', '€5.40'],
              ['Dessert', '€1.65'],
              ['Total', '€10.00']
            ],
            note: 'Example. For 250 guests that is €2,500 in ingredients. If you charge €40 per guest excluding VAT, your food cost is 25%.'
          },
          'Do your own sums for free with the [food cost calculator](@tool:foodcost). Staff, hire and transport come on top: see [restaurant costs and margins](@post:en/blog/restaurant-costs-and-margins).'
        ],
        [
          'Allergens on site',
          'You are not in your own kitchen, and the service staff are often hired in. Sort this out beforehand.',
          {
            check: [
              'Ask for dietary needs together with the final number of guests.',
              'Bring an allergen list per dish, printed and on your phone.',
              'Label every container with the dish and its allergens.',
              'Give separately made plates their own place and their own utensils.',
              'Agree who answers guests’ questions.'
            ]
          },
          'What the law asks of you is in [allergen rules for restaurants](@post:en/blog/allergen-information-rules-restaurants).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Catering-Rezepte pro Gast umrechnen | Savour',
        desc: 'Wie passt du ein Rezept für 250 Gäste an? Mit Rechenbeispiel pro Gast, Planung, Allergenen und Wareneinsatz. Savour rechnet deine Rezepte um.'
      },
      faq: [
        [
          'Wie passe ich ein Restaurantrezept fürs Catering an?',
          'Rechne in Gramm pro Gast statt pro Teller, multipliziere mit der Gästezahl und mach zuerst eine Probecharge. Salz, Bindung und Garzeit passt du nach Geschmack und Gefühl an.'
        ],
        [
          'Kann ich pro Veranstaltung eine eigene Liste anlegen?',
          'Ja. In einer Mise-en-place-Liste bekommt jede Karte ihre eigene Zahl an Couverts. Siehe [Mise-en-place-Listen](@feature:mep).'
        ]
      ],
      sections: [
        [
          'So passt du ein Rezept für viele Gäste an',
          'Ein Rezept für vier Teller ist noch kein Catering-Rezept. Diese Reihenfolge funktioniert.',
          {
            steps: [
              [
                'In Gramm pro Gast rechnen',
                'Nicht in „einer Kelle“ oder „einem Teller“. Beim Flying Dinner ist ein Gang kleiner als am Tisch.'
              ],
              ['Mit der Gästezahl multiplizieren', 'Savour macht das für alle Zutaten auf einmal.'],
              ['Salz, Gewürze und Bindung gesondert ansehen', 'Fang mit weniger an, probier und gib nach.'],
              [
                'An Töpfe und Öfen denken',
                'Eine große Charge gart anders. Teile sie auf, wenn sie nicht auf einmal passt.'
              ],
              ['Eine Probecharge machen', 'Und aufschreiben, was du geändert hast, für die nächste Veranstaltung.']
            ]
          },
          'Mehr dazu in [Rezepte ohne Fehler hochrechnen](@post:en/blog/scaling-recipes-without-errors). Schnell etwas umrechnen geht kostenlos mit dem [Rezeptumrechner](@tool:omrekenen).'
        ],
        [
          'Rechenbeispiel: Hauptgang für 250 Gäste',
          'Setz deine eigenen Grammzahlen ein; die Rechnung bleibt gleich.',
          {
            head: ['Komponente', 'Pro Gast', '250 Gäste'],
            rows: [
              ['Fleisch, gegart', '130 g', '32,5 kg'],
              ['Kartoffelpüree', '120 g', '30 kg'],
              ['Gemüse', '90 g', '22,5 kg'],
              ['Sauce', '40 g', '10 kg']
            ],
            note: 'Verliert das Fleisch beim Garen 20 %? Dann bestellst du 32,5 ÷ 0,8 = 40,6 kg roh.'
          }
        ],
        [
          'Vom Angebot bis zum Aufräumen',
          'Beim Catering geht selten am Herd etwas schief, sondern weil etwas nicht auf der Liste stand.',
          {
            head: ['Wann', 'Was du machst'],
            rows: [
              ['Beim Angebot', '[Wareneinsatz pro Gast](@feature:foodcost) berechnen und Unverträglichkeiten abfragen'],
              ['Eine Woche vorher', 'Zahlen festlegen und bestellen'],
              ['Zwei Tage vorher', 'Fonds, Saucen und alles, was über Nacht besser wird'],
              ['Am Vortag', 'Schneiden, portionieren und beschriften'],
              ['Am Tag selbst', 'Nach der [Mise-en-place-Liste](@feature:mep) laden, vor Ort abhaken'],
              ['Danach', 'Notieren, was übrig blieb; das hilft beim nächsten Mal']
            ]
          },
          'Wie das praktisch geht, steht in [Mise-en-place-Listen in Savour](@post:en/blog/prep-lists-in-savour).'
        ],
        [
          'Was kostet es pro Gast?',
          'Zähl den Wareneinsatz pro Gang zusammen, und du siehst sofort, ob dein Preis stimmt.',
          {
            head: ['Gang', 'Wareneinsatz pro Gast'],
            rows: [
              ['Amuse-Gueule', '0,85 €'],
              ['Vorspeise', '2,10 €'],
              ['Hauptgang', '5,40 €'],
              ['Dessert', '1,65 €'],
              ['Zusammen', '10,00 €']
            ],
            note: 'Beispiel. Bei 250 Gästen sind das 2.500 € an Zutaten. Verlangst du 40 € netto pro Gast, liegt dein Wareneinsatz bei 25 %.'
          },
          'Selbst rechnen kannst du kostenlos mit dem [Wareneinsatz-Rechner](@tool:foodcost). Personal, Miete und Transport kommen noch dazu: siehe [Kosten und Margen in der Gastronomie](@post:en/blog/restaurant-costs-and-margins).'
        ],
        [
          'Allergene vor Ort',
          'Du stehst nicht in deiner eigenen Küche, und der Service ist oft gebucht. Klär das vorher.',
          {
            check: [
              'Frag Unverträglichkeiten zusammen mit der endgültigen Gästezahl ab.',
              'Nimm pro Gericht eine Allergenliste mit, gedruckt und auf dem Handy.',
              'Beschrifte jeden Behälter mit Gericht und Allergenen.',
              'Gib gesondert zubereiteten Tellern einen eigenen Platz und eigenes Besteck.',
              'Legt fest, wer Fragen der Gäste beantwortet.'
            ]
          },
          'Was Pflicht ist, liest du in [Allergenregeln für die Gastronomie](@post:en/blog/allergen-information-rules-restaurants).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Recetas para catering: calcular por invitado | Savour',
        desc: '¿Cómo adaptar una receta para 250 invitados? Con ejemplo por invitado, planificación, alérgenos y coste. Savour escala tus recetas de catering.'
      },
      faq: [
        [
          '¿Cómo adapto una receta de restaurante para catering?',
          'Calcula en gramos por invitado y no por plato, multiplica por el número de invitados y haz antes una prueba. La sal, el espesante y la cocción se ajustan probando.'
        ],
        [
          '¿Puedo hacer una lista para cada evento?',
          'Sí. En una lista de mise en place cada carta tiene su propio número de cubiertos. Mira las [listas de mise en place](@feature:mep).'
        ]
      ],
      sections: [
        [
          'Cómo adaptar una receta para muchos invitados',
          'Una receta para cuatro platos todavía no es una receta de catering. Este es el orden que funciona.',
          {
            steps: [
              [
                'Calcula en gramos por invitado',
                'No en «una cucharada» o «un plato». En un cóctel, la ración es más pequeña que en la mesa.'
              ],
              ['Multiplica por el número de invitados', 'Savour lo hace con todos los ingredientes a la vez.'],
              ['Mira aparte la sal, las especias y el espesante', 'Empieza con menos, prueba y añade.'],
              [
                'Piensa en tus ollas y hornos',
                'Una cantidad grande se cocina de otra manera. Divídela si no cabe de una vez.'
              ],
              ['Haz una prueba', 'Y apunta lo que has cambiado, para el próximo evento.']
            ]
          },
          'Más en [escalar recetas sin errores](@post:en/blog/scaling-recipes-without-errors). Para una conversión rápida tienes el [conversor de recetas](@tool:omrekenen) gratuito.'
        ],
        [
          'Ejemplo: plato principal para 250 invitados',
          'Pon tus propios gramos; el cálculo es el mismo.',
          {
            head: ['Elemento', 'Por invitado', '250 invitados'],
            rows: [
              ['Carne, cocinada', '130 g', '32,5 kg'],
              ['Puré de patata', '120 g', '30 kg'],
              ['Verdura', '90 g', '22,5 kg'],
              ['Salsa', '40 g', '10 kg']
            ],
            note: '¿La carne pierde un 20 % al cocinarse? Entonces pides 32,5 ÷ 0,8 = 40,6 kg en crudo.'
          }
        ],
        [
          'Del presupuesto a la recogida',
          'En un catering pocas veces falla la cocina. Falla que algo no estaba en la lista.',
          {
            head: ['Cuándo', 'Qué haces'],
            rows: [
              [
                'Con el presupuesto',
                'Calcular el [coste por invitado](@feature:foodcost) y preguntar por alergias y dietas'
              ],
              ['Una semana antes', 'Cerrar el número de invitados y hacer el pedido'],
              ['Dos días antes', 'Fondos, salsas y todo lo que mejora con el reposo'],
              ['El día antes', 'Cortar, racionar y etiquetar'],
              ['El mismo día', 'Cargar con la [lista de mise en place](@feature:mep) y marcar en el lugar'],
              ['Después', 'Apuntar lo que ha sobrado; ayuda la próxima vez']
            ]
          },
          'Cómo hacerlo paso a paso: [listas de mise en place en Savour](@post:en/blog/prep-lists-in-savour).'
        ],
        [
          '¿Cuánto cuesta por invitado?',
          'Suma el coste de cada pase y verás enseguida si tu precio es correcto.',
          {
            head: ['Pase', 'Coste por invitado'],
            rows: [
              ['Aperitivo', '0,85 €'],
              ['Entrante', '2,10 €'],
              ['Plato principal', '5,40 €'],
              ['Postre', '1,65 €'],
              ['Total', '10,00 €']
            ],
            note: 'Ejemplo. Para 250 invitados son 2.500 € en ingredientes. Si cobras 40 € por invitado sin IVA, tu food cost es del 25 %.'
          },
          'Haz tus propios cálculos gratis con la [calculadora de food cost](@tool:foodcost). Personal, alquiler y transporte van aparte: mira [costes y márgenes en hostelería](@post:en/blog/restaurant-costs-and-margins).'
        ],
        [
          'Alérgenos fuera de tu cocina',
          'No estás en tu propia cocina y el servicio suele ser contratado. Déjalo resuelto antes.',
          {
            check: [
              'Pide las alergias y dietas junto con el número definitivo de invitados.',
              'Lleva una lista de alérgenos por plato, impresa y en el móvil.',
              'Etiqueta cada recipiente con el plato y sus alérgenos.',
              'Da a los platos especiales su propio sitio y sus propios utensilios.',
              'Acordad quién responde a las preguntas de los invitados.'
            ]
          },
          'Lo que exige la ley está en [normas de alérgenos en hostelería](@post:en/blog/allergen-information-rules-restaurants).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Traiteur : adapter une recette à 250 invités | Savour',
        desc: 'Comment adapter une recette pour un service traiteur ? Quantités par invité, exemple pour 250 personnes, planning, allergènes et coût. Essai gratuit.'
      },
      faq: [
        [
          'Comment adapter une recette pour un service de traiteur ?',
          'Compte en grammes par invité et non par assiette, multiplie par le nombre d’invités et fais d’abord un essai. Le sel, la liaison et la cuisson s’ajustent au goût et à l’œil.'
        ],
        [
          'Puis-je faire une liste par événement ?',
          'Oui. Dans une liste de mise en place, chaque carte a son propre nombre de couverts. Vois les [listes de mise en place](@feature:mep).'
        ]
      ],
      sections: [
        [
          'Comment adapter une recette à un grand nombre d’invités',
          'Une recette pour quatre assiettes n’est pas encore une recette de traiteur. Voici l’ordre qui marche.',
          {
            steps: [
              [
                'Compte en grammes par invité',
                'Pas en « une cuillère » ou « une assiette ». Dans un cocktail dînatoire, une portion est plus petite qu’à table.'
              ],
              ['Multiplie par le nombre d’invités', 'Savour le fait pour tous les ingrédients à la fois.'],
              ['Regarde à part le sel, les épices et la liaison', 'Commence avec moins, goûte et ajoute.'],
              [
                'Pense à tes casseroles et à tes fours',
                'Une grande quantité cuit autrement. Divise-la si elle ne tient pas en une fois.'
              ],
              ['Fais un essai', 'Et note ce que tu as changé, pour le prochain événement.']
            ]
          },
          'Plus de détails dans [adapter les quantités sans erreur](@post:en/blog/scaling-recipes-without-errors). Pour un calcul rapide, utilise le [convertisseur de recettes](@tool:omrekenen) gratuit.'
        ],
        [
          'Exemple : un plat principal pour 250 invités',
          'Mets tes propres grammages ; le calcul reste le même.',
          {
            head: ['Élément', 'Par invité', '250 invités'],
            rows: [
              ['Viande, cuite', '130 g', '32,5 kg'],
              ['Purée de pommes de terre', '120 g', '30 kg'],
              ['Légumes', '90 g', '22,5 kg'],
              ['Sauce', '40 g', '10 kg']
            ],
            note: 'La viande perd 20 % à la cuisson ? Commande alors 32,5 ÷ 0,8 = 40,6 kg de viande crue.'
          }
        ],
        [
          'Du devis au rangement',
          'Chez un traiteur, le problème vient rarement des fourneaux. Il vient de ce qui n’était pas sur la liste.',
          {
            head: ['Quand', 'Ce que tu fais'],
            rows: [
              ['Au devis', 'Calculer le [coût par invité](@feature:foodcost) et demander les allergies et régimes'],
              ['Une semaine avant', 'Fixer le nombre d’invités et commander'],
              ['Deux jours avant', 'Fonds, sauces et tout ce qui gagne à reposer'],
              ['La veille', 'Tailler, portionner et étiqueter'],
              ['Le jour même', 'Charger avec la [liste de mise en place](@feature:mep), cocher sur place'],
              ['Après', 'Noter ce qui est resté ; c’est utile la fois suivante']
            ]
          },
          'La méthode pas à pas : [les listes de mise en place dans Savour](@post:en/blog/prep-lists-in-savour).'
        ],
        [
          'Combien ça coûte par invité ?',
          'Additionne le coût de chaque plat et tu vois tout de suite si ton prix est juste.',
          {
            head: ['Plat', 'Coût par invité'],
            rows: [
              ['Amuse-bouche', '0,85 €'],
              ['Entrée', '2,10 €'],
              ['Plat principal', '5,40 €'],
              ['Dessert', '1,65 €'],
              ['Total', '10,00 €']
            ],
            note: 'Exemple. Pour 250 invités, cela fait 2 500 € d’ingrédients. Si tu factures 40 € HT par invité, ton food cost est de 25 %.'
          },
          'Fais tes propres calculs gratuitement avec le [calculateur de food cost](@tool:foodcost). Personnel, location et transport s’ajoutent : vois [coûts et marges en restauration](@post:en/blog/restaurant-costs-and-margins).'
        ],
        [
          'Les allergènes sur place',
          'Tu n’es pas dans ta propre cuisine et le service est souvent assuré par des extras. Règle cela avant.',
          {
            check: [
              'Demande les allergies et régimes en même temps que le nombre définitif d’invités.',
              'Emporte une liste d’allergènes par plat, imprimée et sur ton téléphone.',
              'Étiquette chaque bac avec le plat et ses allergènes.',
              'Donne aux assiettes spéciales leur propre place et leurs propres ustensiles.',
              'Décidez qui répond aux questions des invités.'
            ]
          },
          'Ce que la loi demande : [règles sur les allergènes en restauration](@post:en/blog/allergen-information-rules-restaurants).'
        ]
      ]
    }
  },
  chefs: {
    nl: {
      kop: {
        title: 'Receptenapp voor koks en chefs in de horeca | Savour',
        desc: 'De receptenapp voor koks: recepten bewaren, omrekenen, allergenen en kostprijs. Met een voorbeeld van een goed keukenrecept en een plan voor een nieuw gerecht.'
      },
      faq: [
        [
          'Wat moet er in een professioneel recept staan?',
          'Opbrengst, hoeveelheden in gram, bereiding in korte stappen, temperatuur en tijd, bewaren en de allergenen.'
        ],
        [
          'Kan ik Savour zonder account proberen?',
          'Ja, in de [demo](@demo). Je klikt door een gevuld receptenboek en er wordt niets van je gevraagd.'
        ]
      ],
      sections: [
        [
          'Wat hoort er in een goed keukenrecept?',
          'Een recept is goed als een collega het zonder jou kan maken. Daarvoor heb je dit nodig.',
          {
            head: ['Onderdeel', 'Zo niet', 'Zo wel'],
            rows: [
              ['Opbrengst', 'Voor een bak', '4 liter, 80 porties van 50 g'],
              ['Hoeveelheid', 'Flinke scheut room', '250 g room'],
              ['Garing', 'Tot het gaar is', '58 °C kern'],
              ['Bereiding', 'Zoals altijd', 'Korte stappen, één handeling per stap'],
              ['Bewaren', 'In de koeling', 'Afgedekt, met datum en houdbaarheid']
            ]
          },
          'Een invulbare opzet staat in [het receptenblad](@post:en/blog/recipe-card-template), en waarom vaste recepten werken in [standaardrecepturen](@post:en/blog/standardised-recipes).'
        ],
        [
          'Van idee naar kaart',
          'Een nieuw gerecht begint met proeven, maar het eindigt op papier. In deze volgorde vergeet je niets.',
          {
            steps: [
              ['Weeg tijdens het proefkoken', 'Achteraf schatten gaat mis. Zet het meteen in Savour.'],
              [
                'Splits het in onderdelen',
                'Saus, garnituur en krokantje worden losse basisrecepten die je hergebruikt.'
              ],
              ['Reken de kostprijs uit', 'Per bord, met [foodcost](@feature:foodcost).'],
              ['Loop de allergenen na', 'Savour stelt ze voor bij [elk recept](@feature:allergens); jij controleert.'],
              ['Zet het op de kaart', 'In [Menu’s](@feature:menus), en van daaruit op de mep-lijst per partie.']
            ]
          }
        ],
        [
          'Waar loop je tegenaan?',
          'Je hoeft niet alles tegelijk te gebruiken. Begin bij wat je nu tijd kost.',
          {
            head: ['Herkenbaar?', 'Begin hier'],
            rows: [
              ['Recepten staan overal en nergens', '[Recepten digitaliseren](@feature:digitise)'],
              ['Ik kan nooit iets terugvinden', '[Recepten organiseren](@feature:organise)'],
              ['Elke avond met de rekenmachine', '[Recepten opschalen](@feature:scale)'],
              ['Iedereen maakt de saus anders', '[Recepten delen](@feature:share)'],
              ['Ik weet niet wat een bord kost', '[Foodcost berekenen](@feature:foodcost)']
            ]
          }
        ],
        [
          'Naslag voor elke dag',
          'Dit zoekt een kok steeds opnieuw op. Bewaar het bij je favorieten.',
          [
            '[Kerntemperaturen van vlees, vis en schaaldieren](@post:en/blog/core-temperatures-meat-fish-shellfish)',
            '[Sous-videtemperaturen en -tijden](@post:en/blog/sous-vide-temperatures-and-times)',
            '[Omrekentabel voor recepten](@post:en/blog/recipe-scaling-conversion-chart)',
            '[Hoeveel weegt een ei zonder schaal](@post:en/blog/how-much-does-an-egg-weigh-without-shell)',
            '[Een receptenapp kiezen: waar let je op](@post:en/blog/choosing-a-recipe-app)'
          ]
        ]
      ]
    },
    en: {
      kop: {
        title: 'Recipe app for chefs and professional cooks | Savour',
        desc: 'The recipe app for chefs: store recipes, scale them, track allergens and food cost. With an example of a good kitchen recipe and a plan for new dishes.'
      },
      faq: [
        [
          'What should a professional recipe contain?',
          'Yield, amounts in grams, short steps, temperature and time, storage and the allergens.'
        ],
        [
          'Can I try Savour without an account?',
          'Yes, in the [demo](@demo). You click through a filled recipe book and nothing is asked of you.'
        ]
      ],
      sections: [
        [
          'What belongs in a good kitchen recipe?',
          'A recipe is good when a colleague can make it without you. This is what that takes.',
          {
            head: ['Part', 'Not like this', 'Like this'],
            rows: [
              ['Yield', 'One tub', '4 litres, 80 portions of 50 g'],
              ['Amount', 'A good splash of cream', '250 g cream'],
              ['Cooking', 'Until done', '58 °C core'],
              ['Method', 'As always', 'Short steps, one action per step'],
              ['Storage', 'In the fridge', 'Covered, with date and shelf life']
            ]
          },
          'A layout to fill in is in [the recipe card template](@post:en/blog/recipe-card-template), and why fixed recipes work in [standardised recipes](@post:en/blog/standardised-recipes).'
        ],
        [
          'From idea to menu',
          'A new dish starts with tasting, but it ends on paper. In this order you forget nothing.',
          {
            steps: [
              ['Weigh while you test', 'Guessing afterwards goes wrong. Put it in Savour straight away.'],
              ['Split it into components', 'Sauce, garnish and crisp become separate base recipes you can reuse.'],
              ['Work out the cost', 'Per plate, with [food cost](@feature:foodcost).'],
              ['Go through the allergens', 'Savour suggests them on [every recipe](@feature:allergens); you check.'],
              ['Put it on the menu', 'In [Menus](@feature:menus), and from there on the prep list per section.']
            ]
          }
        ],
        [
          'What is slowing you down?',
          'You do not have to use everything at once. Start with what costs you time now.',
          {
            head: ['Sound familiar?', 'Start here'],
            rows: [
              ['My recipes are all over the place', '[Digitise recipes](@feature:digitise)'],
              ['I can never find anything', '[Organise recipes](@feature:organise)'],
              ['Out comes the calculator every night', '[Scale recipes](@feature:scale)'],
              ['Everyone makes the sauce differently', '[Share recipes](@feature:share)'],
              ['I do not know what a plate costs', '[Calculate food cost](@feature:foodcost)']
            ]
          }
        ],
        [
          'Everyday reference',
          'The things a cook looks up again and again. Worth a bookmark.',
          [
            '[Core temperatures for meat, fish and shellfish](@post:en/blog/core-temperatures-meat-fish-shellfish)',
            '[Sous vide temperatures and times](@post:en/blog/sous-vide-temperatures-and-times)',
            '[Recipe conversion chart](@post:en/blog/recipe-scaling-conversion-chart)',
            '[How much an egg weighs without its shell](@post:en/blog/how-much-does-an-egg-weigh-without-shell)',
            '[Choosing a recipe app: what to look for](@post:en/blog/choosing-a-recipe-app)'
          ]
        ]
      ]
    },
    de: {
      kop: {
        title: 'Rezept-App für Köche in der Gastronomie | Savour',
        desc: 'Die Rezept-App für Köche: Rezepte speichern, umrechnen, Allergene und Wareneinsatz. Mit Beispiel für ein gutes Küchenrezept und Plan für neue Gerichte.'
      },
      faq: [
        [
          'Was gehört in ein professionelles Rezept?',
          'Ausbeute, Mengen in Gramm, kurze Arbeitsschritte, Temperatur und Zeit, Lagerung und die Allergene.'
        ],
        [
          'Kann ich Savour ohne Konto ausprobieren?',
          'Ja, in der [Demo](@demo). Du klickst dich durch ein gefülltes Rezeptbuch, ohne etwas anzugeben.'
        ]
      ],
      sections: [
        [
          'Was gehört in ein gutes Küchenrezept?',
          'Ein Rezept ist gut, wenn es jemand ohne dich kochen kann. Dafür brauchst du das hier.',
          {
            head: ['Teil', 'So nicht', 'Sondern so'],
            rows: [
              ['Ausbeute', 'Für einen Behälter', '4 Liter, 80 Portionen à 50 g'],
              ['Menge', 'Ein guter Schuss Sahne', '250 g Sahne'],
              ['Garen', 'Bis es gar ist', '58 °C Kerntemperatur'],
              ['Zubereitung', 'Wie immer', 'Kurze Schritte, ein Handgriff pro Schritt'],
              ['Lagerung', 'In der Kühlung', 'Abgedeckt, mit Datum und Haltbarkeit']
            ]
          },
          'Eine Vorlage zum Ausfüllen steht in [das Rezepturblatt](@post:en/blog/recipe-card-template), und warum feste Rezepte wirken, in [Standardrezepturen](@post:en/blog/standardised-recipes).'
        ],
        [
          'Von der Idee auf die Karte',
          'Ein neues Gericht beginnt mit dem Probieren und endet auf dem Papier. In dieser Reihenfolge vergisst du nichts.',
          {
            steps: [
              ['Beim Probekochen wiegen', 'Hinterher schätzen geht schief. Trag es gleich in Savour ein.'],
              [
                'In Komponenten aufteilen',
                'Sauce, Garnitur und Crunch werden eigene Grundrezepte, die du wiederverwendest.'
              ],
              ['Den Wareneinsatz berechnen', 'Pro Teller, mit [Foodcost](@feature:foodcost).'],
              ['Die Allergene durchgehen', 'Savour schlägt sie bei [jedem Rezept](@feature:allergens) vor; du prüfst.'],
              [
                'Auf die Karte setzen',
                'In [Menüs](@feature:menus) und von dort auf die Mise-en-place-Liste pro Posten.'
              ]
            ]
          }
        ],
        [
          'Wo hakt es bei dir?',
          'Du musst nicht alles auf einmal nutzen. Fang mit dem an, was dich jetzt Zeit kostet.',
          {
            head: ['Kommt dir das bekannt vor?', 'Hier anfangen'],
            rows: [
              ['Meine Rezepte liegen überall', '[Rezepte digitalisieren](@feature:digitise)'],
              ['Ich finde nie etwas wieder', '[Rezepte organisieren](@feature:organise)'],
              ['Jeden Abend mit dem Taschenrechner', '[Rezepte umrechnen](@feature:scale)'],
              ['Jeder macht die Sauce anders', '[Rezepte teilen](@feature:share)'],
              ['Ich weiß nicht, was ein Teller kostet', '[Wareneinsatz berechnen](@feature:foodcost)']
            ]
          }
        ],
        [
          'Zum Nachschlagen für jeden Tag',
          'Das sucht man in der Küche immer wieder. Leg es dir als Lesezeichen an.',
          [
            '[Kerntemperaturen für Fleisch, Fisch und Schalentiere](@post:en/blog/core-temperatures-meat-fish-shellfish)',
            '[Sous-vide-Temperaturen und -Zeiten](@post:en/blog/sous-vide-temperatures-and-times)',
            '[Umrechnungstabelle für Rezepte](@post:en/blog/recipe-scaling-conversion-chart)',
            '[Wie viel wiegt ein Ei ohne Schale](@post:en/blog/how-much-does-an-egg-weigh-without-shell)',
            '[Eine Rezept-App wählen: worauf es ankommt](@post:en/blog/choosing-a-recipe-app)'
          ]
        ]
      ]
    },
    es: {
      kop: {
        title: 'App de recetas para cocineros y chefs | Savour',
        desc: 'La app de recetas para cocineros: guarda, escala, controla alérgenos y costes. Con ejemplo de ficha técnica de cocina y un plan para platos nuevos.'
      },
      faq: [
        [
          '¿Qué debe llevar una ficha técnica de cocina?',
          'Rendimiento, cantidades en gramos, pasos cortos, temperatura y tiempo, conservación y alérgenos.'
        ],
        [
          '¿Puedo probar Savour sin cuenta?',
          'Sí, en la [demo](@demo). Recorres un recetario lleno y no se te pide nada.'
        ]
      ],
      sections: [
        [
          '¿Qué lleva una buena ficha técnica de cocina?',
          'Una receta es buena cuando un compañero puede hacerla sin ti. Para eso hace falta esto.',
          {
            head: ['Parte', 'Así no', 'Así sí'],
            rows: [
              ['Rendimiento', 'Para una cubeta', '4 litros, 80 raciones de 50 g'],
              ['Cantidad', 'Un buen chorro de nata', '250 g de nata'],
              ['Cocción', 'Hasta que esté hecho', '58 °C en el centro'],
              ['Elaboración', 'Como siempre', 'Pasos cortos, una acción por paso'],
              ['Conservación', 'En la cámara', 'Tapado, con fecha y caducidad']
            ]
          },
          'Tienes una plantilla en [la ficha de receta](@post:en/blog/recipe-card-template), y por qué funcionan las recetas fijas en [recetas estandarizadas](@post:en/blog/standardised-recipes).'
        ],
        [
          'De la idea a la carta',
          'Un plato nuevo empieza probando, pero termina en papel. En este orden no se te olvida nada.',
          {
            steps: [
              ['Pesa mientras haces la prueba', 'Calcular después a ojo sale mal. Ponlo en Savour en el momento.'],
              ['Divídelo en elaboraciones', 'Salsa, guarnición y crujiente son recetas base que puedes reutilizar.'],
              ['Calcula el coste', 'Por plato, con el [escandallo](@feature:foodcost).'],
              ['Repasa los alérgenos', 'Savour los propone en [cada receta](@feature:allergens); tú compruebas.'],
              ['Ponlo en la carta', 'En [Menús](@feature:menus), y de ahí a la lista de mise en place de cada partida.']
            ]
          }
        ],
        [
          '¿Qué te quita tiempo?',
          'No tienes que usarlo todo a la vez. Empieza por lo que más tiempo te cuesta ahora.',
          {
            head: ['¿Te suena?', 'Empieza aquí'],
            rows: [
              ['Tengo recetas por todas partes', '[Digitalizar recetas](@feature:digitise)'],
              ['Nunca encuentro nada', '[Organizar recetas](@feature:organise)'],
              ['Cada noche con la calculadora', '[Escalar recetas](@feature:scale)'],
              ['Cada uno hace la salsa a su manera', '[Compartir recetas](@feature:share)'],
              ['No sé cuánto cuesta un plato', '[Calcular el escandallo](@feature:foodcost)']
            ]
          }
        ],
        [
          'Para consultar cada día',
          'Lo que un cocinero busca una y otra vez. Guárdalo en favoritos.',
          [
            '[Temperaturas internas de carne, pescado y marisco](@post:en/blog/core-temperatures-meat-fish-shellfish)',
            '[Temperaturas y tiempos de sous vide](@post:en/blog/sous-vide-temperatures-and-times)',
            '[Tabla de conversión de recetas](@post:en/blog/recipe-scaling-conversion-chart)',
            '[Cuánto pesa un huevo sin cáscara](@post:en/blog/how-much-does-an-egg-weigh-without-shell)',
            '[Elegir una app de recetas: en qué fijarse](@post:en/blog/choosing-a-recipe-app)'
          ]
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Application de recettes pour cuisiniers et chefs | Savour',
        desc: 'L’application de recettes pour cuisiniers : garder, convertir, suivre allergènes et coûts. Avec un exemple de fiche technique et un plan pour un nouveau plat.'
      },
      faq: [
        [
          'Que contient une fiche technique de cuisine ?',
          'Le rendement, les quantités en grammes, des étapes courtes, température et temps, la conservation et les allergènes.'
        ],
        [
          'Puis-je essayer Savour sans compte ?',
          'Oui, dans la [démo](@demo). Tu parcours un livre de recettes rempli, sans rien devoir donner.'
        ]
      ],
      sections: [
        [
          'Que contient une bonne fiche technique ?',
          'Une recette est bonne quand un collègue peut la faire sans toi. Voici ce qu’il faut.',
          {
            head: ['Partie', 'Pas comme ça', 'Comme ça'],
            rows: [
              ['Rendement', 'Pour un bac', '4 litres, 80 portions de 50 g'],
              ['Quantité', 'Une bonne dose de crème', '250 g de crème'],
              ['Cuisson', 'Jusqu’à ce que ce soit cuit', '58 °C à cœur'],
              ['Préparation', 'Comme d’habitude', 'Des étapes courtes, un geste par étape'],
              ['Conservation', 'Au frigo', 'Couvert, avec la date et la durée']
            ]
          },
          'Un modèle à remplir se trouve dans [la fiche recette](@post:en/blog/recipe-card-template), et l’intérêt des recettes fixes dans [recettes standardisées](@post:en/blog/standardised-recipes).'
        ],
        [
          'De l’idée à la carte',
          'Un nouveau plat commence par des essais et finit sur le papier. Dans cet ordre, tu n’oublies rien.',
          {
            steps: [
              ['Pèse pendant les essais', 'Estimer après coup, ça rate. Note-le tout de suite dans Savour.'],
              [
                'Découpe-le en préparations',
                'Sauce, garniture et croustillant deviennent des recettes de base réutilisables.'
              ],
              ['Calcule le coût', 'Par assiette, avec le [food cost](@feature:foodcost).'],
              [
                'Passe les allergènes en revue',
                'Savour les propose pour [chaque recette](@feature:allergens) ; tu vérifies.'
              ],
              [
                'Mets-le à la carte',
                'Dans [Menus](@feature:menus), puis sur la liste de mise en place de chaque poste.'
              ]
            ]
          }
        ],
        [
          'Qu’est-ce qui te prend du temps ?',
          'Inutile de tout utiliser d’un coup. Commence par ce qui te coûte du temps aujourd’hui.',
          {
            head: ['Ça te parle ?', 'Commence ici'],
            rows: [
              ['Mes recettes sont partout', '[Numériser ses recettes](@feature:digitise)'],
              ['Je ne retrouve jamais rien', '[Organiser ses recettes](@feature:organise)'],
              ['Tous les soirs avec la calculatrice', '[Convertir les quantités](@feature:scale)'],
              ['Chacun fait la sauce à sa façon', '[Partager ses recettes](@feature:share)'],
              ['Je ne sais pas ce que coûte une assiette', '[Calculer le food cost](@feature:foodcost)']
            ]
          }
        ],
        [
          'À consulter tous les jours',
          'Ce qu’un cuisinier cherche encore et encore. À garder dans tes favoris.',
          [
            '[Températures à cœur : viande, poisson, crustacés](@post:en/blog/core-temperatures-meat-fish-shellfish)',
            '[Températures et temps sous vide](@post:en/blog/sous-vide-temperatures-and-times)',
            '[Tableau de conversion des recettes](@post:en/blog/recipe-scaling-conversion-chart)',
            '[Combien pèse un œuf sans coquille](@post:en/blog/how-much-does-an-egg-weigh-without-shell)',
            '[Choisir une application de recettes](@post:en/blog/choosing-a-recipe-app)'
          ]
        ]
      ]
    }
  },
  brigade: {
    nl: {
      kop: {
        title: 'Recepten delen met je keukenbrigade | Savour',
        desc: 'Zo kookt je hele brigade volgens hetzelfde recept: welke hulpmiddelen helpen, hoe je een nieuwe kok inwerkt en wie wat mag aanpassen. Lid zijn is gratis.'
      },
      faq: [
        [
          'Hoe werk ik een nieuwe kok in op onze recepten?',
          'Laat de kok op dag één de recepten van de eigen partie lezen, maak ze in de eerste week samen en laat ze in week twee zelfstandig maken, met het recept erbij. Proef steeds mee.'
        ],
        [
          'Welke hulpmiddelen helpen een brigade om recepten te volgen?',
          'Eén gedeeld receptenboek, een mep-lijst per post en vaste maten. Een app heeft als voordeel dat iedereen altijd de laatste versie ziet.'
        ]
      ],
      sections: [
        [
          'Welke hulpmiddelen helpen een brigade?',
          'Elke keuken heeft wel iets. De vraag is of het nog klopt na de derde wijziging.',
          {
            head: ['Hulpmiddel', 'Goed aan', 'Let op'],
            rows: [
              ['Map op de werkbank', 'Altijd bij de hand', 'Oude versies blijven hangen'],
              ['Groepsapp', 'Snel gedeeld', 'Na een week niet meer te vinden'],
              ['Bestanden in de cloud', 'Eén plek', 'Lastig lezen op een telefoon, iedereen kan alles wijzigen'],
              ['Receptenapp', 'Laatste versie, omrekenen, rollen', 'Je moet de recepten er één keer in zetten']
            ]
          },
          'Wat het met een team doet, lees je in [een gedeeld receptenboek](@post:en/blog/shared-recipe-book-kitchen-team). Voor dat ene keer inzetten helpt [recepten digitaliseren](@feature:digitise).'
        ],
        [
          'Een nieuwe kok inwerken op jullie recepten',
          'Meekijken is niet genoeg. Laat het lezen, samen doen en daarna zelf doen.',
          {
            head: ['Wanneer', 'Wat de nieuwe kok doet'],
            rows: [
              ['Voor dag 1', 'Krijgt toegang tot het keukenteam en leest de recepten van de partie'],
              ['Dag 1', 'Kijkt mee en zoekt zelf de recepten op'],
              ['Week 1', 'Maakt de vijf belangrijkste recepten samen met een collega'],
              ['Week 2', 'Maakt ze zelf, met het recept ernaast; jij proeft'],
              ['Na een maand', 'Zegt welke recepten niet duidelijk waren, en jij past ze aan']
            ]
          },
          'Een uitgebreid plan staat in [een nieuwe kok inwerken](@post:en/blog/onboarding-new-cooks).'
        ],
        [
          'Wie doet wat in Savour?',
          'Zo past een brigade in de rollen van een keukenteam.',
          {
            head: ['In de keuken', 'Rol in Savour', 'Mag'],
            rows: [
              ['Chef', 'Eigenaar', 'Alles, ook mensen toevoegen'],
              ['Sous-chef', 'Sous-chef', 'Recepten toevoegen en aanpassen, met Savour Pro'],
              ['Chef de partie en commis', 'Kok', 'Bekijken, omrekenen en printen, plus een eigen receptenboek'],
              [
                'Oproepkracht of afwas die meehelpt',
                '[Werkvloer](@feature:werkvloer)',
                'Alleen de recepten van de zaak, ook zonder e-mailadres'
              ]
            ]
          }
        ],
        [
          'Zo houdt iedereen zich aan het recept',
          'Vaste recepten werken pas als ze ook echt gebruikt worden.',
          {
            check: [
              'Eén persoon past recepten aan, de rest geeft het door.',
              'Zeg bij de briefing welk recept veranderd is.',
              'Haal oude prints van de muur.',
              'Zet een weegschaal op elke post.',
              'Laat koks meedenken: een recept dat van hen is, volgen ze eerder.'
            ]
          },
          'Verder lezen: [standaardrecepturen](@post:en/blog/standardised-recipes) en [recepten delen met je team](@post:en/blog/sharing-recipes-with-your-team).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Share recipes with your kitchen brigade | Savour',
        desc: 'Get your whole brigade cooking from the same recipe: which tools help, how to train a new cook and who may change what. Joining a team is free.'
      },
      faq: [
        [
          'How do I train a new cook on our recipes?',
          'Have them read the recipes of their section on day one, make them together in the first week and alone in the second, with the recipe at hand. Keep tasting along.'
        ],
        [
          'Which tools help a brigade follow recipes?',
          'One shared recipe book, a prep list per section and fixed measures. The advantage of an app is that everyone always sees the latest version.'
        ]
      ],
      sections: [
        [
          'Which tools help a brigade?',
          'Every kitchen has something. The question is whether it is still right after the third change.',
          {
            head: ['Tool', 'Good at', 'Watch out'],
            rows: [
              ['Folder on the bench', 'Always at hand', 'Old versions stay around'],
              ['Group chat', 'Shared quickly', 'Impossible to find after a week'],
              ['Files in the cloud', 'One place', 'Hard to read on a phone, anyone can change anything'],
              ['Recipe app', 'Latest version, scaling, roles', 'You have to put the recipes in once']
            ]
          },
          'What it does for a team is in [a shared recipe book](@post:en/blog/shared-recipe-book-kitchen-team). For putting them in that one time, see [digitise recipes](@feature:digitise).'
        ],
        [
          'Training a new cook on your recipes',
          'Watching is not enough. Have them read it, do it together, then do it alone.',
          {
            head: ['When', 'What the new cook does'],
            rows: [
              ['Before day 1', 'Gets access to the kitchen team and reads the recipes of the section'],
              ['Day 1', 'Watches and looks up the recipes themselves'],
              ['Week 1', 'Makes the five main recipes together with a colleague'],
              ['Week 2', 'Makes them alone, recipe at hand; you taste'],
              ['After a month', 'Says which recipes were unclear, and you improve them']
            ]
          },
          'A full plan is in [onboarding new cooks](@post:en/blog/onboarding-new-cooks).'
        ],
        [
          'Who does what in Savour?',
          'This is how a brigade fits the roles of a kitchen team.',
          {
            head: ['In the kitchen', 'Role in Savour', 'May'],
            rows: [
              ['Head chef', 'Owner', 'Everything, including adding people'],
              ['Sous-chef', 'Sous-chef', 'Add and edit recipes, with Savour Pro'],
              ['Chef de partie and commis', 'Cook', 'View, scale and print, plus a recipe book of their own'],
              [
                'Temporary staff or helping kitchen porter',
                '[Shop floor](@feature:werkvloer)',
                'Only the house recipes, even without an email address'
              ]
            ]
          }
        ],
        [
          'Getting everyone to stick to the recipe',
          'Fixed recipes only work when they are really used.',
          {
            check: [
              'One person changes recipes, the rest pass it on.',
              'Mention changed recipes at the briefing.',
              'Take old prints off the wall.',
              'Put scales on every section.',
              'Let cooks contribute: they follow a recipe sooner when it is theirs too.'
            ]
          },
          'Read on: [standardised recipes](@post:en/blog/standardised-recipes) and [sharing recipes with your team](@post:en/blog/sharing-recipes-with-your-team).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Rezeptverwaltung für Großküche und Brigade | Savour',
        desc: 'Rezeptverwaltung für Großküchen und Küchenbrigaden: alle kochen nach demselben Rezept. Mit Einarbeitungsplan, Rollen und Vergleich der Hilfsmittel.'
      },
      faq: [
        [
          'Wie arbeite ich einen neuen Koch in unsere Rezepte ein?',
          'Lass ihn am ersten Tag die Rezepte seines Postens lesen, sie in der ersten Woche gemeinsam kochen und in der zweiten allein, mit dem Rezept daneben. Probier immer mit.'
        ],
        [
          'Eignet sich Savour für eine Großküche?',
          'Ja, für Rezepte, Umrechnung auf hohe Portionszahlen, Allergene, Wareneinsatz und Mise-en-place-Listen. Einen Speiseplan nach Nährwerten erstellt Savour nicht.'
        ]
      ],
      sections: [
        [
          'Welche Hilfsmittel helfen einer Brigade?',
          'Irgendetwas hat jede Küche. Die Frage ist, ob es nach der dritten Änderung noch stimmt.',
          {
            head: ['Hilfsmittel', 'Gut daran', 'Achtung'],
            rows: [
              ['Ordner am Arbeitstisch', 'Immer zur Hand', 'Alte Versionen bleiben liegen'],
              ['Gruppenchat', 'Schnell geteilt', 'Nach einer Woche nicht mehr zu finden'],
              ['Dateien in der Cloud', 'Ein Ort', 'Auf dem Handy schwer zu lesen, jeder kann alles ändern'],
              ['Rezept-App', 'Neueste Version, Umrechnen, Rollen', 'Die Rezepte müssen einmal hinein']
            ]
          },
          'Was das mit einem Team macht, liest du in [ein gemeinsames Rezeptbuch](@post:en/blog/shared-recipe-book-kitchen-team). Beim einmaligen Einlesen hilft [Rezepte digitalisieren](@feature:digitise).'
        ],
        [
          'Einen neuen Koch in eure Rezepte einarbeiten',
          'Zuschauen reicht nicht. Erst lesen, dann gemeinsam machen, dann allein.',
          {
            head: ['Wann', 'Was der neue Koch macht'],
            rows: [
              ['Vor Tag 1', 'Bekommt Zugang zum Küchenteam und liest die Rezepte des Postens'],
              ['Tag 1', 'Schaut zu und sucht die Rezepte selbst heraus'],
              ['Woche 1', 'Kocht die fünf wichtigsten Rezepte mit einem Kollegen'],
              ['Woche 2', 'Kocht sie allein, mit dem Rezept daneben; du probierst'],
              ['Nach einem Monat', 'Sagt, welche Rezepte unklar waren, und du verbesserst sie']
            ]
          },
          'Einen ausführlichen Plan findest du in [neue Köche einarbeiten](@post:en/blog/onboarding-new-cooks).'
        ],
        [
          'Wer macht was in Savour?',
          'So passt eine Brigade in die Rollen eines Küchenteams.',
          {
            head: ['In der Küche', 'Rolle in Savour', 'Darf'],
            rows: [
              ['Küchenchef', 'Eigentümer', 'Alles, auch Leute hinzufügen'],
              ['Sous-Chef', 'Sous-Chef', 'Rezepte hinzufügen und ändern, mit Savour Pro'],
              ['Chef de Partie und Commis', 'Koch', 'Lesen, umrechnen und drucken, plus eigenes Rezeptbuch'],
              [
                'Aushilfe oder Küchenhilfe',
                '[Mitarbeiterkonto](@feature:werkvloer)',
                'Nur die Rezepte des Betriebs, auch ohne E-Mail'
              ]
            ]
          }
        ],
        [
          'So halten sich alle ans Rezept',
          'Feste Rezepte wirken erst, wenn sie wirklich benutzt werden.',
          {
            check: [
              'Eine Person ändert Rezepte, die anderen geben Hinweise weiter.',
              'Sag bei der Besprechung, welches Rezept sich geändert hat.',
              'Nimm alte Ausdrucke von der Wand.',
              'Stell auf jeden Posten eine Waage.',
              'Lass die Köche mitdenken: Ein Rezept, das auch ihres ist, befolgen sie eher.'
            ]
          },
          'Weiterlesen: [Standardrezepturen](@post:en/blog/standardised-recipes) und [Rezepte mit dem Team teilen](@post:en/blog/sharing-recipes-with-your-team).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Gestión de recetas para tu brigada de cocina | Savour',
        desc: 'Que toda la brigada cocine con la misma receta: qué herramientas ayudan, cómo formar a un cocinero nuevo y quién puede cambiar qué. Unirse es gratis.'
      },
      faq: [
        [
          '¿Cómo formo a un cocinero nuevo en nuestras recetas?',
          'El primer día lee las recetas de su partida, la primera semana las hace con un compañero y la segunda las hace solo, con la receta al lado. Prueba siempre el resultado.'
        ],
        [
          '¿Qué herramientas ayudan a una brigada a seguir las recetas?',
          'Un recetario compartido, una lista de mise en place por partida y medidas fijas. La ventaja de una app es que todos ven siempre la última versión.'
        ]
      ],
      sections: [
        [
          '¿Qué herramientas ayudan a una brigada?',
          'Todas las cocinas tienen algo. La cuestión es si sigue siendo correcto después del tercer cambio.',
          {
            head: ['Herramienta', 'Lo bueno', 'Cuidado'],
            rows: [
              ['Carpeta en la mesa', 'Siempre a mano', 'Se quedan versiones viejas'],
              ['Grupo de mensajes', 'Se comparte rápido', 'A la semana ya no se encuentra'],
              ['Archivos en la nube', 'Un solo sitio', 'Difícil de leer en el móvil, cualquiera puede cambiarlo todo'],
              ['App de recetas', 'Última versión, escalar, funciones', 'Hay que meter las recetas una vez']
            ]
          },
          'Lo que aporta a un equipo está en [un recetario compartido](@post:en/blog/shared-recipe-book-kitchen-team). Para meterlas esa única vez, mira [digitalizar recetas](@feature:digitise).'
        ],
        [
          'Formar a un cocinero nuevo en vuestras recetas',
          'Mirar no basta. Primero leer, luego hacerlo juntos y después solo.',
          {
            head: ['Cuándo', 'Qué hace el cocinero nuevo'],
            rows: [
              ['Antes del día 1', 'Recibe acceso al equipo de cocina y lee las recetas de su partida'],
              ['Día 1', 'Observa y busca las recetas por su cuenta'],
              ['Semana 1', 'Hace las cinco recetas principales con un compañero'],
              ['Semana 2', 'Las hace solo, con la receta al lado; tú pruebas'],
              ['Al mes', 'Dice qué recetas no estaban claras y tú las mejoras']
            ]
          },
          'Un plan completo en [formar a cocineros nuevos](@post:en/blog/onboarding-new-cooks).'
        ],
        [
          '¿Quién hace qué en Savour?',
          'Así encaja una brigada en las funciones de un equipo de cocina.',
          {
            head: ['En la cocina', 'Función en Savour', 'Puede'],
            rows: [
              ['Jefe de cocina', 'Propietario', 'Todo, también añadir personas'],
              ['Segundo de cocina', 'Segundo de cocina', 'Añadir y cambiar recetas, con Savour Pro'],
              ['Jefe de partida y ayudante', 'Cocinero', 'Ver, escalar e imprimir, además de su propio recetario'],
              [
                'Personal temporal o de apoyo',
                '[Cuenta de personal](@feature:werkvloer)',
                'Solo las recetas del negocio, también sin correo'
              ]
            ]
          }
        ],
        [
          'Que todos sigan la receta',
          'Las recetas fijas solo funcionan si se usan de verdad.',
          {
            check: [
              'Una persona cambia las recetas, los demás avisan.',
              'Di en la reunión qué receta ha cambiado.',
              'Quita de la pared las hojas viejas.',
              'Pon una báscula en cada partida.',
              'Deja que los cocineros aporten: siguen antes una receta que también es suya.'
            ]
          },
          'Sigue leyendo: [recetas estandarizadas](@post:en/blog/standardised-recipes) y [compartir recetas con tu equipo](@post:en/blog/sharing-recipes-with-your-team).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Brigade de cuisine : former et partager les recettes | Savour',
        desc: 'Toute la brigade suit la même recette : quels outils aident, comment former un nouveau cuisinier et qui peut modifier quoi. Rejoindre une équipe est gratuit.'
      },
      faq: [
        [
          'Comment former un nouveau cuisinier aux recettes du restaurant ?',
          'Le premier jour, il lit les recettes de son poste. La première semaine, il les fait avec un collègue, et la deuxième tout seul, avec la recette sous les yeux. Goûte à chaque fois.'
        ],
        [
          'Quels outils aident une brigade à suivre les recettes ?',
          'Un livre de recettes partagé, une liste de mise en place par poste et des mesures fixes. L’avantage d’une application : tout le monde voit toujours la dernière version.'
        ]
      ],
      sections: [
        [
          'Quels outils aident une brigade à suivre les recettes ?',
          'Chaque cuisine a quelque chose. Reste à savoir si c’est encore juste après la troisième modification.',
          {
            head: ['Outil', 'Point fort', 'Attention'],
            rows: [
              ['Classeur sur le plan de travail', 'Toujours à portée de main', 'Les vieilles versions restent'],
              ['Groupe de messagerie', 'Vite partagé', 'Introuvable après une semaine'],
              [
                'Fichiers dans le cloud',
                'Un seul endroit',
                'Difficile à lire sur un téléphone, chacun peut tout modifier'
              ],
              [
                'Application de recettes',
                'Dernière version, conversion, rôles',
                'Il faut y mettre les recettes une fois'
              ]
            ]
          },
          'Ce que cela change pour une équipe : [un livre de recettes partagé](@post:en/blog/shared-recipe-book-kitchen-team). Pour les y mettre cette seule fois, vois [numériser ses recettes](@feature:digitise).'
        ],
        [
          'Former un nouveau cuisinier à vos recettes',
          'Regarder ne suffit pas. D’abord lire, ensuite faire ensemble, puis faire seul.',
          {
            head: ['Quand', 'Ce que fait le nouveau cuisinier'],
            rows: [
              ['Avant le jour 1', 'Reçoit l’accès à l’équipe de cuisine et lit les recettes de son poste'],
              ['Jour 1', 'Observe et cherche lui-même les recettes'],
              ['Semaine 1', 'Fait les cinq recettes principales avec un collègue'],
              ['Semaine 2', 'Les fait seul, la recette sous les yeux ; tu goûtes'],
              ['Après un mois', 'Dit quelles recettes n’étaient pas claires, et tu les améliores']
            ]
          },
          'Un plan complet se trouve dans [former les nouveaux cuisiniers](@post:en/blog/onboarding-new-cooks).'
        ],
        [
          'Qui fait quoi dans Savour ?',
          'Voici comment une brigade s’inscrit dans les rôles d’une équipe de cuisine.',
          {
            head: ['En cuisine', 'Rôle dans Savour', 'Peut'],
            rows: [
              ['Chef', 'Propriétaire', 'Tout, y compris ajouter des personnes'],
              ['Sous-chef', 'Sous-chef', 'Ajouter et modifier des recettes, avec Savour Pro'],
              [
                'Chef de partie et commis',
                'Cuisinier',
                'Consulter, convertir et imprimer, avec son propre livre de recettes'
              ],
              [
                'Extra ou aide de cuisine',
                '[Compte du personnel](@feature:werkvloer)',
                'Seulement les recettes de la maison, même sans e-mail'
              ]
            ]
          }
        ],
        [
          'Pour que tout le monde suive la recette',
          'Des recettes fixes ne servent que si on les utilise vraiment.',
          {
            check: [
              'Une seule personne modifie les recettes, les autres signalent.',
              'Annonce au briefing quelle recette a changé.',
              'Enlève les vieilles impressions du mur.',
              'Mets une balance à chaque poste.',
              'Laisse les cuisiniers participer : on suit mieux une recette qui est aussi la sienne.'
            ]
          },
          'À lire aussi : [recettes standardisées](@post:en/blog/standardised-recipes) et [partager les recettes avec son équipe](@post:en/blog/sharing-recipes-with-your-team).'
        ]
      ]
    }
  }
};
