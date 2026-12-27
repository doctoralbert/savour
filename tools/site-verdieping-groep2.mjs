// Uitbreiding van de functiepagina's, groep 2 (27 december 2026): mep-lijsten, allergenen, printen, opschalen en delen,
// in vijf talen. Zelfde opbouw en regels als tools/site-verdieping-groep1.mjs (links als code, bedragen en hoeveelheden
// zijn rekenvoorbeelden). Zoektermen uit Search Console: mep lijst keuken voorbeeld, allergenen horeca, Allergene in
// Rezepturen verwalten, recept omrekenen, recepten delen met klanten, receptenplatform voor bedrijven.
export const GROEP2 = {
  mep: {
    nl: {
      kop: {
        title: 'Mep-lijst voor de keuken: voorbeeld en digitaal',
        desc: 'Een mep-lijst maken voor je keuken, met ingevuld voorbeeld per post. Vul de couverts in, Savour rekent de hoeveelheden uit en je brigade vinkt live af.'
      },
      faq: [
        [
          'Wat is een mep-lijst?',
          'Een lijst met alles wat klaar moet staan voordat de service begint. Mep is kort voor mise-en-place: Frans voor “op zijn plaats zetten”. Meestal heeft elke post een eigen lijst.'
        ],
        [
          'Hoe bereken je hoeveel mep je nodig hebt?',
          'Vermenigvuldig de hoeveelheid per couvert met het aantal couverts. 40 ml jus voor 45 couverts is 1,8 liter. Savour doet dat voor de hele lijst.'
        ]
      ],
      sections: [
        [
          'Mep-lijst keuken: een ingevuld voorbeeld',
          'Zo ziet een mep-lijst voor de warme kant eruit op een avond met 45 couverts. Links staat wat er per gast nodig is, rechts wat er klaar moet staan.',
          {
            head: ['Onderdeel', 'Per couvert', 'Voor 45 couverts'],
            rows: [
              ['Kalfsjus', '40 ml', '1,8 l'],
              ['Aardappelmousseline', '90 g', '4,05 kg'],
              ['Geglaceerde wortel', '3 stuks', '135 stuks'],
              ['Beurre blanc', '30 ml', '1,35 l'],
              ['Kruidenolie', '5 ml', '225 ml']
            ],
            note: 'Rekenvoorbeeld. Eet niet iedereen hetzelfde gerecht, vul dan het aantal borden in dat je per kaart verwacht.'
          },
          'Verandert het aantal gasten? Dan pas je één getal aan en klopt de hele lijst weer.'
        ],
        [
          'Zelf een mep-lijst maken in vijf stappen',
          'Begin met één post. Werkt het daar, dan volgt de rest vanzelf.',
          {
            steps: [
              ['Kies een post', 'Garde-manger, warme kant, saucier of patisserie: elke post krijgt een eigen lijst.'],
              [
                'Zet de gerechten neer',
                'Schrijf per gerecht op wat er vóór de service af moet zijn. Niet wat je à la minute doet.'
              ],
              ['Vul de hoeveelheid per couvert in', 'Weeg een paar borden na; op gevoel zit je er al snel naast.'],
              ['Koppel de recepten', 'Dan opent een nieuwe kok met één tik het juiste [recept](@feature:organise).'],
              ['Vul de couverts van vandaag in', 'Savour rekent de rest uit.']
            ]
          },
          'Staat je kaart al in Savour? Dan maak je de mep-lijsten per partie rechtstreeks vanuit je [menu](@feature:menus).'
        ],
        [
          'Papier, Excel of een app?',
          'Een lijst op papier werkt, zolang niemand hem kwijt is en het aantal gasten niet verandert.',
          {
            head: ['', 'Papier', 'Excel', 'Savour'],
            rows: [
              [
                'Meer gasten dan gepland',
                'Met de hand herrekenen',
                'Rekent mee als de formules kloppen',
                'Couverts aanpassen, klaar'
              ],
              ['Zien wat al af is', 'Naar de lijst lopen', 'Alleen op de computer', 'Live op ieders telefoon'],
              ['Recept erbij', 'Klapper zoeken', 'Ander bestand', 'Eén tik'],
              ['Aan de muur', 'Ja', 'Na printen', 'Na [printen](@feature:print), op één A4']
            ]
          }
        ],
        [
          'Waar het misgaat met mise-en-place',
          'De meeste misgrepen op een drukke avond zijn om vier uur ’s middags al gemaakt.',
          {
            check: [
              '**Alleen “jus” op de lijst.** Zet erbij hoeveel, anders maakt iedereen iets anders.',
              '**Geen marge.** Spreek af hoeveel extra je maakt, bijvoorbeeld voor walk-ins.',
              '**Restanten niet geteld.** Kijk eerst wat er van gisteren nog goed is.',
              '**Eén lijst voor de hele keuken.** Per post werkt sneller en overzichtelijker.'
            ]
          },
          'Werk je met events of grote groepen? Lees [Savour voor cateraars](@post:en/blog/savour-for-caterers). Nieuwe mensen op een post? Zie [koks inwerken](@post:en/blog/onboarding-new-cooks).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Kitchen prep list: example and digital prep app',
        desc: 'Make a kitchen prep list with a worked example per section. Enter the covers, Savour calculates the quantities and your brigade ticks items off live.'
      },
      faq: [
        [
          'What is a prep list?',
          'A list of everything that has to be ready before service starts, also called mise en place: French for “putting in place”. Usually every section has its own list.'
        ],
        [
          'How do you calculate prep quantities?',
          'Multiply the amount per cover by the number of covers. 40 ml of jus for 45 covers is 1.8 litres. Savour does this for the whole list.'
        ]
      ],
      sections: [
        [
          'Kitchen prep list: a worked example',
          'This is a prep list for the hot section on an evening with 45 covers. On the left what each guest needs, on the right what has to be ready.',
          {
            head: ['Item', 'Per cover', 'For 45 covers'],
            rows: [
              ['Veal jus', '40 ml', '1.8 l'],
              ['Potato mousseline', '90 g', '4.05 kg'],
              ['Glazed carrots', '3 pieces', '135 pieces'],
              ['Beurre blanc', '30 ml', '1.35 l'],
              ['Herb oil', '5 ml', '225 ml']
            ],
            note: 'An example. If not everyone has the same dish, enter the number of plates you expect per menu.'
          },
          'Number of guests changed? Adjust one figure and the whole list is right again.'
        ],
        [
          'Make your own prep list in five steps',
          'Start with one section. Once it works there, the rest follows.',
          {
            steps: [
              ['Choose a section', 'Garde manger, hot section, sauces or pastry: each gets its own list.'],
              [
                'Put the dishes down',
                'Write per dish what has to be finished before service. Not what you do à la minute.'
              ],
              ['Enter the amount per cover', 'Weigh a few plates; by feel you are soon off.'],
              ['Link the recipes', 'A new cook then opens the right [recipe](@feature:organise) with one tap.'],
              ['Enter today’s covers', 'Savour works out the rest.']
            ]
          },
          'Is your menu already in Savour? Then you create the prep lists per section straight from your [menu](@feature:menus).'
        ],
        [
          'Paper, spreadsheet or app?',
          'A paper list works as long as nobody loses it and the number of guests stays the same.',
          {
            head: ['', 'Paper', 'Spreadsheet', 'Savour'],
            rows: [
              [
                'More guests than planned',
                'Recalculate by hand',
                'Follows if the formulas are right',
                'Change the covers, done'
              ],
              ['Seeing what is ready', 'Walk to the list', 'Only on the computer', 'Live on everyone’s phone'],
              ['The recipe with it', 'Find the binder', 'Another file', 'One tap'],
              ['On the wall', 'Yes', 'After printing', 'After [printing](@feature:print), on one A4']
            ]
          }
        ],
        [
          'Where prep goes wrong',
          'Most mistakes on a busy evening were already made at four in the afternoon.',
          {
            check: [
              '**Only “jus” on the list.** Add how much, or everyone makes something different.',
              '**No margin.** Agree how much extra you make, for walk-ins for example.',
              '**Leftovers not counted.** Check first what is still good from yesterday.',
              '**One list for the whole kitchen.** A list per section is faster and clearer.'
            ]
          },
          'Working with events or large groups? Read [Savour for caterers](@post:en/blog/savour-for-caterers). New people on a section? See [onboarding new cooks](@post:en/blog/onboarding-new-cooks).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'MEP-Liste für die Küche: Beispiel und digitale Vorlage',
        desc: 'MEP-Liste für die Küche erstellen, mit ausgefülltem Beispiel pro Posten. Gedecke eintragen, Savour rechnet die Mengen aus und die Brigade hakt live ab.'
      },
      faq: [
        [
          'Was ist eine MEP-Liste?',
          'Eine Liste mit allem, was vor dem Service bereitstehen muss. MEP steht für Mise en place, französisch für „an seinen Platz stellen“. Meist hat jeder Posten eine eigene Liste.'
        ],
        [
          'Wie berechnet man die Mengen für die Mise en place?',
          'Menge pro Gedeck mal Anzahl der Gedecke. 40 ml Jus für 45 Gedecke sind 1,8 Liter. Savour rechnet das für die ganze Liste aus.'
        ]
      ],
      sections: [
        [
          'MEP-Liste: ein ausgefülltes Beispiel',
          'So sieht eine MEP-Liste für die warme Küche an einem Abend mit 45 Gedecken aus. Links steht, was pro Gast nötig ist, rechts, was bereitstehen muss.',
          {
            head: ['Position', 'Pro Gedeck', 'Für 45 Gedecke'],
            rows: [
              ['Kalbsjus', '40 ml', '1,8 l'],
              ['Kartoffelmousseline', '90 g', '4,05 kg'],
              ['Glasierte Karotten', '3 Stück', '135 Stück'],
              ['Beurre blanc', '30 ml', '1,35 l'],
              ['Kräuteröl', '5 ml', '225 ml']
            ],
            note: 'Rechenbeispiel. Isst nicht jeder dasselbe Gericht, trag die Zahl der Teller ein, die du pro Karte erwartest.'
          },
          'Ändert sich die Gästezahl? Dann passt du eine Zahl an, und die ganze Liste stimmt wieder.'
        ],
        [
          'In fünf Schritten zur eigenen MEP-Liste',
          'Beginne mit einem Posten. Klappt es dort, folgt der Rest von selbst.',
          {
            steps: [
              [
                'Posten wählen',
                'Garde-Manger, warme Küche, Saucier oder Patisserie: Jeder Posten bekommt eine eigene Liste.'
              ],
              [
                'Gerichte eintragen',
                'Notiere pro Gericht, was vor dem Service fertig sein muss. Nicht, was à la minute passiert.'
              ],
              ['Menge pro Gedeck angeben', 'Wieg ein paar Teller nach; nach Gefühl liegt man schnell daneben.'],
              [
                'Rezepte verknüpfen',
                'Ein neuer Koch öffnet dann mit einem Tipp das richtige [Rezept](@feature:organise).'
              ],
              ['Gedecke von heute eintragen', 'Savour rechnet den Rest aus.']
            ]
          },
          'Steht deine Karte schon in Savour? Dann erstellst du die MEP-Listen pro Posten direkt aus deinem [Menü](@feature:menus).'
        ],
        [
          'Papier, Excel oder App?',
          'Eine Liste auf Papier funktioniert, solange sie niemand verlegt und die Gästezahl gleich bleibt.',
          {
            head: ['', 'Papier', 'Excel', 'Savour'],
            rows: [
              [
                'Mehr Gäste als geplant',
                'Von Hand neu rechnen',
                'Rechnet mit, wenn die Formeln stimmen',
                'Gedecke ändern, fertig'
              ],
              ['Sehen, was fertig ist', 'Zur Liste gehen', 'Nur am Computer', 'Live auf jedem Handy'],
              ['Das Rezept dazu', 'Ordner suchen', 'Andere Datei', 'Ein Tipp'],
              ['An der Wand', 'Ja', 'Nach dem Drucken', 'Nach dem [Drucken](@feature:print), auf einem A4']
            ]
          }
        ],
        [
          'Wo es bei der Mise en place hakt',
          'Die meisten Pannen eines vollen Abends sind schon um vier Uhr nachmittags entstanden.',
          {
            check: [
              '**Nur „Jus“ auf der Liste.** Schreib dazu, wie viel, sonst macht jeder etwas anderes.',
              '**Keine Reserve.** Legt fest, wie viel ihr mehr macht, etwa für spontane Gäste.',
              '**Reste nicht gezählt.** Schau zuerst, was von gestern noch gut ist.',
              '**Eine Liste für die ganze Küche.** Pro Posten geht es schneller und bleibt übersichtlich.'
            ]
          },
          'Arbeitest du mit Veranstaltungen oder großen Gruppen? Lies [Savour für Caterer](@post:en/blog/savour-for-caterers). Neue Leute am Posten? Siehe [neue Köche einarbeiten](@post:en/blog/onboarding-new-cooks).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Lista de mise en place para cocina: ejemplo y app',
        desc: 'Haz la lista de mise en place de tu cocina, con un ejemplo por partida. Indica los cubiertos, Savour calcula las cantidades y la brigada marca en directo.'
      },
      faq: [
        [
          '¿Qué es una lista de mise en place?',
          'Una lista con todo lo que debe estar listo antes del servicio. Mise en place significa en francés «poner en su sitio». Lo habitual es que cada partida tenga la suya.'
        ],
        [
          '¿Cómo se calculan las cantidades?',
          'Multiplica la cantidad por cubierto por el número de cubiertos. 40 ml de jugo para 45 cubiertos son 1,8 litros. Savour lo hace para toda la lista.'
        ]
      ],
      sections: [
        [
          'Lista de mise en place: un ejemplo completo',
          'Así queda la lista de la partida caliente una noche de 45 cubiertos. A la izquierda, lo que necesita cada comensal; a la derecha, lo que debe estar listo.',
          {
            head: ['Elemento', 'Por cubierto', 'Para 45 cubiertos'],
            rows: [
              ['Jugo de ternera', '40 ml', '1,8 l'],
              ['Muselina de patata', '90 g', '4,05 kg'],
              ['Zanahoria glaseada', '3 unidades', '135 unidades'],
              ['Beurre blanc', '30 ml', '1,35 l'],
              ['Aceite de hierbas', '5 ml', '225 ml']
            ],
            note: 'Es un ejemplo. Si no todos comen el mismo plato, indica los platos que esperas por carta.'
          },
          '¿Cambia el número de comensales? Cambias una cifra y toda la lista vuelve a cuadrar.'
        ],
        [
          'Haz tu propia lista en cinco pasos',
          'Empieza por una partida. Si allí funciona, el resto viene solo.',
          {
            steps: [
              ['Elige una partida', 'Cuarto frío, partida caliente, salsas o pastelería: cada una con su lista.'],
              ['Coloca los platos', 'Anota qué debe estar terminado antes del servicio. No lo que haces al momento.'],
              ['Indica la cantidad por cubierto', 'Pesa algunos platos; a ojo es fácil equivocarse.'],
              [
                'Vincula las recetas',
                'Así un cocinero nuevo abre la [receta](@feature:organise) correcta con un toque.'
              ],
              ['Indica los cubiertos de hoy', 'Savour calcula el resto.']
            ]
          },
          '¿Ya tienes tu carta en Savour? Entonces creas las listas por partida directamente desde tu [carta](@feature:menus).'
        ],
        [
          '¿Papel, Excel o una app?',
          'Una lista en papel funciona mientras nadie la pierda y no cambie el número de comensales.',
          {
            head: ['', 'Papel', 'Excel', 'Savour'],
            rows: [
              [
                'Más gente de lo previsto',
                'Recalcular a mano',
                'Se ajusta si las fórmulas están bien',
                'Cambias los cubiertos y listo'
              ],
              ['Ver qué está hecho', 'Ir hasta la lista', 'Solo en el ordenador', 'En directo en cada móvil'],
              ['La receta a mano', 'Buscar la carpeta', 'Otro archivo', 'Un toque'],
              ['En la pared', 'Sí', 'Después de imprimir', 'Después de [imprimir](@feature:print), en un A4']
            ]
          }
        ],
        [
          'Dónde falla la mise en place',
          'La mayoría de los fallos de una noche a tope ya se habían cometido a las cuatro de la tarde.',
          {
            check: [
              '**Solo pone «jugo».** Añade cuánto, o cada uno hará una cantidad distinta.',
              '**Sin margen.** Acordad cuánto se hace de más, por ejemplo para clientes sin reserva.',
              '**No contar lo que queda.** Mira primero qué sigue bien de ayer.',
              '**Una lista para toda la cocina.** Por partidas es más rápido y más claro.'
            ]
          },
          '¿Haces eventos o grupos grandes? Lee [Savour para catering](@post:en/blog/savour-for-caterers). ¿Gente nueva en la partida? Mira [formar a cocineros nuevos](@post:en/blog/onboarding-new-cooks).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Liste de mise en place en cuisine : exemple et appli',
        desc: 'Fais la liste de mise en place de ta cuisine, avec un exemple par poste. Indique les couverts, Savour calcule les quantités et la brigade coche en direct.'
      },
      faq: [
        [
          'Qu’est-ce qu’une liste de mise en place ?',
          'La liste de tout ce qui doit être prêt avant le début du service. En général, chaque poste a la sienne.'
        ],
        [
          'Comment calculer les quantités à préparer ?',
          'Multiplie la quantité par couvert par le nombre de couverts. 40 ml de jus pour 45 couverts font 1,8 litre. Savour le fait pour toute la liste.'
        ]
      ],
      sections: [
        [
          'Liste de mise en place : un exemple rempli',
          'Voici la liste du chaud pour un soir à 45 couverts. À gauche, ce qu’il faut par personne ; à droite, ce qui doit être prêt.',
          {
            head: ['Élément', 'Par couvert', 'Pour 45 couverts'],
            rows: [
              ['Jus de veau', '40 ml', '1,8 l'],
              ['Mousseline de pomme de terre', '90 g', '4,05 kg'],
              ['Carottes glacées', '3 pièces', '135 pièces'],
              ['Beurre blanc', '30 ml', '1,35 l'],
              ['Huile aux herbes', '5 ml', '225 ml']
            ],
            note: 'C’est un exemple. Si tout le monde ne prend pas le même plat, indique le nombre d’assiettes prévues par carte.'
          },
          'Le nombre de clients change ? Tu modifies un seul chiffre et toute la liste est de nouveau juste.'
        ],
        [
          'Faire sa liste en cinq étapes',
          'Commence par un poste. Si ça marche là, le reste suivra.',
          {
            steps: [
              ['Choisis un poste', 'Garde-manger, chaud, saucier ou pâtisserie : chacun a sa liste.'],
              ['Pose les plats', 'Note ce qui doit être fini avant le service. Pas ce que tu fais à la minute.'],
              ['Indique la quantité par couvert', 'Pèse quelques assiettes ; à l’œil, on se trompe vite.'],
              [
                'Lie les recettes',
                'Un nouveau cuisinier ouvre alors la bonne [recette](@feature:organise) d’un geste.'
              ],
              ['Indique les couverts du jour', 'Savour calcule le reste.']
            ]
          },
          'Ta carte est déjà dans Savour ? Tu crées alors les listes par poste directement depuis ta [carte](@feature:menus).'
        ],
        [
          'Papier, Excel ou application ?',
          'Une liste papier fonctionne, tant que personne ne la perd et que le nombre de couverts ne bouge pas.',
          {
            head: ['', 'Papier', 'Excel', 'Savour'],
            rows: [
              [
                'Plus de clients que prévu',
                'Recalculer à la main',
                'Suit si les formules sont justes',
                'Changer les couverts, c’est tout'
              ],
              [
                'Voir ce qui est prêt',
                'Aller jusqu’à la liste',
                'Seulement sur l’ordinateur',
                'En direct sur chaque téléphone'
              ],
              ['La recette avec', 'Chercher le classeur', 'Un autre fichier', 'Un geste'],
              ['Au mur', 'Oui', 'Après impression', 'Après [impression](@feature:print), sur un A4']
            ]
          }
        ],
        [
          'Là où la mise en place dérape',
          'La plupart des ratés d’un soir complet se jouent déjà à quatre heures de l’après-midi.',
          {
            check: [
              '**Juste « jus » sur la liste.** Ajoute la quantité, sinon chacun fait autre chose.',
              '**Aucune marge.** Décidez combien vous faites en plus, par exemple pour les clients sans réservation.',
              '**Les restes non comptés.** Regarde d’abord ce qui est encore bon d’hier.',
              '**Une seule liste pour toute la cuisine.** Par poste, c’est plus rapide et plus clair.'
            ]
          },
          'Tu fais des événements ou de grands groupes ? Lis [Savour pour les traiteurs](@post:en/blog/savour-for-caterers). De nouvelles personnes au poste ? Vois [former les nouveaux cuisiniers](@post:en/blog/onboarding-new-cooks).'
        ]
      ]
    }
  },
  allergens: {
    nl: {
      kop: {
        title: 'Allergenen horeca: allergenen per recept bijhouden',
        desc: 'Allergenen in de horeca bijhouden zonder losse lijst: Savour vult de 14 allergenen per recept in, ook via basisrecepten. Met kaart voor de bediening.'
      },
      faq: [
        [
          'Laat Savour ook kruisbesmetting zien?',
          'Nee. Savour laat zien wat er in het recept zit. Of een plank, frituur of mes sporen achterlaat, hangt af van je keuken. Dat beoordeel en vertel je zelf.'
        ],
        [
          'Kan ik een allergenenoverzicht van mijn hele kaart maken?',
          'Ja. Staan je gerechten in een [menu](@feature:menus), dan zet Savour de allergenen van alle gerechten op een rij en print je ze voor de bediening.'
        ]
      ],
      sections: [
        [
          'Voorbeeld: allergenen in één gerecht',
          'Neem zalm met een mosterdsaus. Op het bord zie je vis. In de saus zit meer, en een deel komt uit een basisrecept dat een collega vorige week maakte.',
          {
            head: ['Ingrediënt', 'Waar het vandaan komt', 'Allergeen'],
            rows: [
              ['Zalm', 'Hoofdproduct', 'Vis'],
              ['Mosterd', 'Mosterdsaus', 'Mosterd'],
              ['Crème fraîche', 'Mosterdsaus', 'Melk'],
              ['Witte wijn', 'Mosterdsaus', 'Sulfiet (kijk op het etiket)'],
              ['Bleekselderij', 'Fond, het basisrecept onder de saus', 'Selderij']
            ]
          },
          'De selderij is de regel die iemand vergeet als hij de lijst met de hand maakt. Savour telt hem mee, omdat de fond aan de saus gekoppeld is.'
        ],
        [
          'Waar allergenen zich verstoppen',
          'Bij deze producten gaat het in de praktijk vaak mis, omdat je het er niet aan afziet.',
          {
            head: ['Product', 'Kan bevatten'],
            rows: [
              ['Sojasaus', 'Soja, en vaak tarwe'],
              ['Worcestersaus', 'Vis'],
              ['Bouillon en fond uit een pot', 'Selderij'],
              ['Oestersaus', 'Weekdieren'],
              ['Glutenvrij meel', 'Soms lupine'],
              ['Gedroogd fruit', 'Vaak sulfiet']
            ],
            note: 'Het verschilt per merk. Het etiket van jouw product gaat altijd voor.'
          },
          'Zoek een product op in de [ingrediëntenlijst met allergenen](@list), in vijf talen en zonder account.'
        ],
        [
          'Zo blijft je allergenenlijst kloppen',
          'Een lijst klopt op de dag dat je hem maakt. De kunst is dat hij over drie maanden nog klopt.',
          {
            steps: [
              ['Nieuw recept', 'Kijk de allergenen na zodra het erin staat, niet pas als een gast ernaar vraagt.'],
              [
                'Ander merk of andere leverancier',
                'Lees het etiket en pas het ingrediënt aan. Dat geldt dan voor al je recepten.'
              ],
              ['Kaartwissel', 'Print de kaart voor de bediening opnieuw en gooi de oude weg.'],
              ['Briefing', 'Noem bij een nieuw gerecht de allergenen erbij, vóór de service.']
            ]
          }
        ],
        [
          'Wat je volgens de regels moet kunnen vertellen',
          'Voor eten dat je los verkoopt, dus ook op een bord, moet je informatie over de 14 allergenen kunnen geven. Hoe je dat doet, verschilt per land. De uitleg met bronnen staat in [de regels voor allergenen in de horeca](@post:en/blog/allergen-information-rules-restaurants). Hoe het in de app werkt, lees je in [allergenen in Savour](@post:en/blog/allergens-in-savour).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Allergen management software for restaurants',
        desc: 'Manage allergens without a separate list: Savour fills in the 14 allergens per recipe, including through base recipes. With a card for front of house.'
      },
      faq: [
        [
          'Does Savour show cross-contamination?',
          'No. Savour shows what is in the recipe. Whether a board, fryer or knife leaves traces depends on your kitchen. You judge that and tell your guests yourself.'
        ],
        [
          'Can I make an allergen matrix for my whole menu?',
          'Yes. If your dishes are in a [menu](@feature:menus), Savour lists the allergens of every dish and you print them for front of house.'
        ]
      ],
      sections: [
        [
          'Example: the allergens in one dish',
          'Take salmon with a mustard sauce. On the plate you see fish. There is more in the sauce, and part of it comes from a base recipe a colleague made last week.',
          {
            head: ['Ingredient', 'Where it comes from', 'Allergen'],
            rows: [
              ['Salmon', 'Main product', 'Fish'],
              ['Mustard', 'Mustard sauce', 'Mustard'],
              ['Crème fraîche', 'Mustard sauce', 'Milk'],
              ['White wine', 'Mustard sauce', 'Sulphites (check the label)'],
              ['Celery', 'Stock, the base recipe under the sauce', 'Celery']
            ]
          },
          'The celery is the line that gets forgotten when someone makes the list by hand. Savour counts it, because the stock is linked to the sauce.'
        ],
        [
          'Where allergens hide',
          'These products often cause trouble, because you cannot tell by looking.',
          {
            head: ['Product', 'May contain'],
            rows: [
              ['Soy sauce', 'Soya, and often wheat'],
              ['Worcestershire sauce', 'Fish'],
              ['Ready-made stock', 'Celery'],
              ['Oyster sauce', 'Molluscs'],
              ['Gluten-free flour', 'Sometimes lupin'],
              ['Dried fruit', 'Often sulphites']
            ],
            note: 'It differs per brand. The label on your own product always comes first.'
          },
          'Look up a product in the [ingredient list with allergens](@list), in five languages and without an account.'
        ],
        [
          'Keeping your allergen list right',
          'A list is right on the day you make it. The trick is for it to be right three months later.',
          {
            steps: [
              ['New recipe', 'Check the allergens as soon as it is in, not when a guest asks.'],
              [
                'Different brand or supplier',
                'Read the label and adjust the ingredient. That then applies to all your recipes.'
              ],
              ['Menu change', 'Print the front-of-house card again and throw the old one away.'],
              ['Briefing', 'Name the allergens of a new dish before service.']
            ]
          }
        ],
        [
          'What the rules ask of you',
          'For food you sell loose, which includes food on a plate, you must be able to give information about the 14 allergens. How you do that differs per country. The explanation, with sources, is in [allergen information rules for restaurants](@post:en/blog/allergen-information-rules-restaurants). How it works in the app is in [allergens in Savour](@post:en/blog/allergens-in-savour).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Allergene in Rezepturen verwalten: Software für Gastro',
        desc: 'Allergene in Rezepturen verwalten: Savour füllt die 14 Allergene pro Rezept aus, auch über Grundrezepte. Mit Allergenkarte für den Service und zum Drucken.'
      },
      faq: [
        [
          'Zeigt Savour auch Kreuzkontaminationen?',
          'Nein. Savour zeigt, was im Rezept steckt. Ob Brett, Fritteuse oder Messer Spuren hinterlassen, hängt von deiner Küche ab. Das beurteilst du und gibst es selbst weiter.'
        ],
        [
          'Kann ich eine Allergenübersicht für die ganze Karte erstellen?',
          'Ja. Stehen deine Gerichte in einem [Menü](@feature:menus), listet Savour die Allergene aller Gerichte auf, und du druckst sie für den Service.'
        ]
      ],
      sections: [
        [
          'Beispiel: die Allergene in einem Gericht',
          'Nimm Lachs mit Senfsauce. Auf dem Teller siehst du Fisch. In der Sauce steckt mehr, und ein Teil kommt aus einem Grundrezept, das ein Kollege letzte Woche gemacht hat.',
          {
            head: ['Zutat', 'Woher sie kommt', 'Allergen'],
            rows: [
              ['Lachs', 'Hauptprodukt', 'Fisch'],
              ['Senf', 'Senfsauce', 'Senf'],
              ['Crème fraîche', 'Senfsauce', 'Milch'],
              ['Weißwein', 'Senfsauce', 'Sulfite (Etikett prüfen)'],
              ['Staudensellerie', 'Fond, das Grundrezept unter der Sauce', 'Sellerie']
            ]
          },
          'Der Sellerie ist die Zeile, die man vergisst, wenn man die Liste von Hand schreibt. Savour zählt ihn mit, weil der Fond mit der Sauce verknüpft ist.'
        ],
        [
          'Wo sich Allergene verstecken',
          'Bei diesen Produkten geht es in der Praxis oft schief, weil man es ihnen nicht ansieht.',
          {
            head: ['Produkt', 'Kann enthalten'],
            rows: [
              ['Sojasauce', 'Soja, oft auch Weizen'],
              ['Worcestersauce', 'Fisch'],
              ['Fertige Brühe und Fonds', 'Sellerie'],
              ['Austernsauce', 'Weichtiere'],
              ['Glutenfreies Mehl', 'Manchmal Lupine'],
              ['Trockenfrüchte', 'Oft Sulfite']
            ],
            note: 'Das ist je nach Marke verschieden. Das Etikett deines Produkts geht immer vor.'
          },
          'Such ein Produkt in der [Zutatenliste mit Allergenen](@list), in fünf Sprachen und ohne Konto.'
        ],
        [
          'So bleibt die Allergenliste aktuell',
          'Am Tag der Erstellung stimmt jede Liste. Sie soll aber auch in drei Monaten noch stimmen.',
          {
            steps: [
              ['Neue Rezeptur', 'Prüf die Allergene, sobald sie eingetragen ist, nicht erst, wenn ein Gast fragt.'],
              [
                'Andere Marke oder anderer Lieferant',
                'Lies das Etikett und pass die Zutat an. Das gilt dann für alle deine Rezepte.'
              ],
              ['Kartenwechsel', 'Druck die Karte für den Service neu und wirf die alte weg.'],
              ['Besprechung', 'Nenne bei einem neuen Gericht vor dem Service auch die Allergene.']
            ]
          }
        ],
        [
          'Was du Gästen sagen können musst',
          'Bei loser Ware, also auch bei Essen auf dem Teller, musst du über die 14 Allergene informieren können. Wie, ist je nach Land verschieden. Die Erklärung mit Quellen steht in [Allergenkennzeichnung in der Gastronomie](@post:en/blog/allergen-information-rules-restaurants). Wie es in der App geht, liest du in [Allergene in Savour](@post:en/blog/allergens-in-savour). Pflegst du feste Rezepturen, sieh dir auch die [Rezepturverwaltung](/de/rezepturverwaltung) an.'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Control de alérgenos en restaurantes, receta a receta',
        desc: 'Control de alérgenos sin listas aparte: Savour rellena los 14 alérgenos de cada receta, también por las recetas base. Con ficha para la sala.'
      },
      faq: [
        [
          '¿Muestra Savour la contaminación cruzada?',
          'No. Savour muestra lo que lleva la receta. Si una tabla, una freidora o un cuchillo dejan trazas depende de tu cocina. Eso lo valoras y lo comunicas tú.'
        ],
        [
          '¿Puedo hacer una tabla de alérgenos de toda la carta?',
          'Sí. Si tus platos están en una [carta](@feature:menus), Savour reúne los alérgenos de todos y los imprimes para la sala.'
        ]
      ],
      sections: [
        [
          'Ejemplo: los alérgenos de un plato',
          'Toma un salmón con salsa de mostaza. En el plato ves pescado. En la salsa hay más, y una parte viene de una receta base que hizo un compañero la semana pasada.',
          {
            head: ['Ingrediente', 'De dónde viene', 'Alérgeno'],
            rows: [
              ['Salmón', 'Producto principal', 'Pescado'],
              ['Mostaza', 'Salsa de mostaza', 'Mostaza'],
              ['Crème fraîche', 'Salsa de mostaza', 'Leche'],
              ['Vino blanco', 'Salsa de mostaza', 'Sulfitos (mira la etiqueta)'],
              ['Apio', 'Fondo, la receta base de la salsa', 'Apio']
            ]
          },
          'El apio es la línea que se olvida cuando la lista se hace a mano. Savour lo cuenta, porque el fondo está vinculado a la salsa.'
        ],
        [
          'Dónde se esconden los alérgenos',
          'Con estos productos suele haber errores, porque a simple vista no se nota.',
          {
            head: ['Producto', 'Puede contener'],
            rows: [
              ['Salsa de soja', 'Soja, y a menudo trigo'],
              ['Salsa Worcestershire', 'Pescado'],
              ['Caldos y fondos preparados', 'Apio'],
              ['Salsa de ostras', 'Moluscos'],
              ['Harina sin gluten', 'A veces altramuz'],
              ['Fruta desecada', 'A menudo sulfitos']
            ],
            note: 'Cambia según la marca. La etiqueta de tu producto siempre manda.'
          },
          'Busca un producto en la [lista de ingredientes con alérgenos](@list), en cinco idiomas y sin cuenta.'
        ],
        [
          'Cómo mantener la lista al día',
          'El día que la haces, cualquier lista es correcta. Lo difícil es que lo siga siendo dentro de tres meses.',
          {
            steps: [
              ['Receta nueva', 'Revisa los alérgenos en cuanto esté dentro, no cuando pregunte un cliente.'],
              [
                'Otra marca u otro proveedor',
                'Lee la etiqueta y ajusta el ingrediente. El cambio vale para todas tus recetas.'
              ],
              ['Cambio de carta', 'Vuelve a imprimir la ficha de la sala y tira la antigua.'],
              ['Reunión previa', 'Nombra los alérgenos de un plato nuevo antes del servicio.']
            ]
          }
        ],
        [
          'Qué debes poder decir a tus clientes',
          'Con los alimentos sin envasar, y eso incluye un plato servido, debes poder informar sobre los 14 alérgenos. La forma cambia según el país. La explicación, con fuentes, está en [la normativa de alérgenos en hostelería](@post:en/blog/allergen-information-rules-restaurants). Cómo funciona en la app lo lees en [alérgenos en Savour](@post:en/blog/allergens-in-savour).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Gestion des allergènes au restaurant, par recette',
        desc: 'Gère les allergènes sans liste à part : Savour remplit les 14 allergènes de chaque recette, même via les recettes de base. Avec une fiche pour la salle.'
      },
      faq: [
        [
          'Savour montre-t-il les contaminations croisées ?',
          'Non. Savour montre ce que contient la recette. Qu’une planche, une friteuse ou un couteau laisse des traces dépend de ta cuisine. C’est à toi de l’évaluer et de le dire.'
        ],
        [
          'Puis-je faire un tableau des allergènes de toute la carte ?',
          'Oui. Si tes plats sont dans une [carte](@feature:menus), Savour réunit les allergènes de tous les plats et tu les imprimes pour la salle.'
        ]
      ],
      sections: [
        [
          'Exemple : les allergènes d’un plat',
          'Prends un saumon sauce moutarde. Dans l’assiette, on voit du poisson. La sauce en contient d’autres, et une partie vient d’une recette de base faite par un collègue la semaine dernière.',
          {
            head: ['Ingrédient', 'D’où il vient', 'Allergène'],
            rows: [
              ['Saumon', 'Produit principal', 'Poisson'],
              ['Moutarde', 'Sauce moutarde', 'Moutarde'],
              ['Crème fraîche', 'Sauce moutarde', 'Lait'],
              ['Vin blanc', 'Sauce moutarde', 'Sulfites (voir l’étiquette)'],
              ['Céleri branche', 'Fond, la recette de base de la sauce', 'Céleri']
            ]
          },
          'Le céleri est la ligne qu’on oublie quand on fait la liste à la main. Savour le compte, parce que le fond est lié à la sauce.'
        ],
        [
          'Là où les allergènes se cachent',
          'Avec ces produits, les erreurs sont fréquentes, car rien ne se voit.',
          {
            head: ['Produit', 'Peut contenir'],
            rows: [
              ['Sauce soja', 'Soja, et souvent blé'],
              ['Sauce Worcestershire', 'Poisson'],
              ['Bouillons et fonds tout prêts', 'Céleri'],
              ['Sauce d’huître', 'Mollusques'],
              ['Farine sans gluten', 'Parfois lupin'],
              ['Fruits secs', 'Souvent sulfites']
            ],
            note: 'Cela varie selon la marque. L’étiquette de ton produit passe toujours en premier.'
          },
          'Cherche un produit dans la [liste d’ingrédients avec allergènes](@list), en cinq langues et sans compte.'
        ],
        [
          'Garder une liste juste',
          'Le jour où tu la fais, une liste est juste. Le plus dur, c’est qu’elle le soit encore dans trois mois.',
          {
            steps: [
              [
                'Nouvelle recette',
                'Vérifie les allergènes dès qu’elle est saisie, pas quand un client pose la question.'
              ],
              [
                'Autre marque ou fournisseur',
                'Lis l’étiquette et corrige l’ingrédient. Cela vaut alors pour toutes tes recettes.'
              ],
              ['Changement de carte', 'Réimprime la fiche de la salle et jette l’ancienne.'],
              ['Briefing', 'Pour un nouveau plat, cite aussi les allergènes avant le service.']
            ]
          }
        ],
        [
          'Ce que tu dois pouvoir dire aux clients',
          'Pour les aliments non emballés, donc aussi une assiette servie, tu dois pouvoir informer sur les 14 allergènes. La manière dépend du pays. L’explication, avec les sources, est dans [les obligations sur les allergènes au restaurant](@post:en/blog/allergen-information-rules-restaurants). Le fonctionnement dans l’application est décrit dans [les allergènes dans Savour](@post:en/blog/allergens-in-savour).'
        ]
      ]
    }
  },
  print: {
    nl: {
      kop: {
        title: 'Recepten printen voor je keuken: los of als klapper',
        desc: 'Print één recept of een complete receptenmap op A4 of A5, netjes opgemaakt voor de muur, de pass of de klapper. Met printdatum en je eigen logo.'
      },
      faq: [
        [
          'Is printen gratis?',
          'Ja, printen kan ook met een gratis account. Je eigen logo bovenaan de pagina hoort bij Savour Pro.'
        ],
        [
          'Kan ik een recept als PDF bewaren?',
          'Ja. Kies in het printvenster van je browser “Opslaan als PDF” in plaats van een printer.'
        ]
      ],
      sections: [
        [
          'Wat print je waarvoor?',
          'Niet alles hoeft op papier. Dit zijn de prints waar een keuken het meeste aan heeft.',
          {
            head: ['Print', 'Waar hij hangt of ligt', 'Wanneer opnieuw'],
            rows: [
              ['Eén recept', 'Op ooghoogte bij de post', 'Als het recept verandert'],
              ['Hele map', 'Klapper per partie', 'Bij elke kaartwissel'],
              ['Omgerekend recept', 'Bij de batch van vandaag', 'Elke keer; daarna weggooien'],
              ['[Mep-lijst](@feature:mep)', 'Aan de muur van de post', 'Elke dag'],
              ['Allergenen van je [menu](@feature:menus)', 'Bij de bediening', 'Bij elk nieuw gerecht']
            ]
          }
        ],
        [
          'Een receptenklapper maken in vier stappen',
          'Een klapper blijft alleen bruikbaar als hij klein en actueel is.',
          {
            steps: [
              [
                'Maak een map per partie',
                'Alleen wat op die post gemaakt wordt: [recepten organiseren](@feature:organise).'
              ],
              ['Kijk de recepten na', 'Staat overal een opbrengst bij? Kloppen de hoeveelheden nog?'],
              ['Print de hele map', 'Elk recept krijgt een eigen pagina, met een inhoudsopgave voorin.'],
              [
                'Vervang, vul niet aan',
                'Gooi bij een nieuwe print de oude weg. Zo zit er nooit twee keer hetzelfde recept in.'
              ]
            ]
          }
        ],
        [
          'Wat er op een goed receptenblad staat',
          'Een print is pas goed als een kok die het gerecht niet kent, ermee kan werken.',
          {
            check: [
              'Titel zoals jullie het gerecht noemen',
              'Opbrengst: hoeveel porties, liters of kilo’s',
              'Hoeveelheden in gram of milliliter, in de volgorde van gebruik',
              'Korte stappen, één handeling per stap',
              'Temperatuur en tijd waar het erop aankomt',
              'Datum, zodat je ziet of het nog de goede versie is'
            ]
          },
          'Een leeg voorbeeld vind je in [receptuurblad: wat erop moet](@post:en/blog/recipe-card-template). Waarom vaste recepten rust geven, lees je in [standaardrecepturen](@post:en/blog/standardised-recipes).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Print recipes for your kitchen: single or as a binder',
        desc: 'Print one recipe or a complete recipe folder on A4 or A5, neatly laid out for the wall, the pass or the binder. With print date and your own logo.'
      },
      faq: [
        [
          'Is printing free?',
          'Yes, you can print with a free account too. Your own logo at the top of the page is part of Savour Pro.'
        ],
        [
          'Can I save a recipe as a PDF?',
          'Yes. In your browser’s print window, choose “Save as PDF” instead of a printer.'
        ]
      ],
      sections: [
        [
          'What do you print, and for whom?',
          'Not everything needs to be on paper. These are the prints a kitchen uses most.',
          {
            head: ['Print', 'Where it goes', 'When to renew'],
            rows: [
              ['One recipe', 'At eye level on the section', 'When the recipe changes'],
              ['A whole folder', 'Binder per section', 'At every menu change'],
              ['A scaled recipe', 'With today’s batch', 'Every time; throw it away afterwards'],
              ['[Prep list](@feature:mep)', 'On the section wall', 'Every day'],
              ['Allergens of your [menu](@feature:menus)', 'With front of house', 'With every new dish']
            ]
          }
        ],
        [
          'Make a recipe binder in four steps',
          'A binder only stays useful if it is small and up to date.',
          {
            steps: [
              [
                'Make a folder per section',
                'Only what is made on that section: [organise recipes](@feature:organise).'
              ],
              ['Check the recipes', 'Does each one have a yield? Are the amounts still right?'],
              ['Print the whole folder', 'Every recipe gets its own page, with a table of contents at the front.'],
              [
                'Replace, do not add',
                'With a new print, throw the old one away. The same recipe is never in there twice.'
              ]
            ]
          }
        ],
        [
          'What belongs on a good recipe sheet',
          'A print is only good if a cook who does not know the dish can work with it.',
          {
            check: [
              'The name your kitchen uses',
              'Yield: how many portions, litres or kilos',
              'Amounts in grams or millilitres, in order of use',
              'Short steps, one action per step',
              'Temperature and time where it matters',
              'A date, so you can see whether it is still the right version'
            ]
          },
          'There is a blank example in [recipe card template](@post:en/blog/recipe-card-template). Why fixed recipes bring calm is in [standardised recipes](@post:en/blog/standardised-recipes).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Rezepte drucken für die Küche: einzeln oder als Ordner',
        desc: 'Drucke ein Rezept oder einen ganzen Rezeptordner auf A4 oder A5, sauber gestaltet für Wand, Pass oder Ordner. Mit Druckdatum und eigenem Logo.'
      },
      faq: [
        [
          'Ist das Drucken kostenlos?',
          'Ja, drucken kannst du auch mit einem kostenlosen Konto. Dein eigenes Logo oben auf der Seite gehört zu Savour Pro.'
        ],
        [
          'Kann ich ein Rezept als PDF speichern?',
          'Ja. Wähl im Druckfenster deines Browsers „Als PDF speichern“ statt eines Druckers.'
        ]
      ],
      sections: [
        [
          'Was druckst du wofür?',
          'Nicht alles muss auf Papier. Diese Ausdrucke bringen einer Küche am meisten.',
          {
            head: ['Ausdruck', 'Wo er hängt oder liegt', 'Wann erneuern'],
            rows: [
              ['Ein Rezept', 'Auf Augenhöhe am Posten', 'Wenn sich das Rezept ändert'],
              ['Ganzer Ordner', 'Mappe pro Posten', 'Bei jedem Kartenwechsel'],
              ['Umgerechnetes Rezept', 'Bei der Charge von heute', 'Jedes Mal; danach wegwerfen'],
              ['[MEP-Liste](@feature:mep)', 'An der Wand des Postens', 'Jeden Tag'],
              ['Allergene deines [Menüs](@feature:menus)', 'Beim Service', 'Bei jedem neuen Gericht']
            ]
          }
        ],
        [
          'In vier Schritten zur Rezeptmappe',
          'Eine Mappe bleibt nur brauchbar, wenn sie klein und aktuell ist.',
          {
            steps: [
              [
                'Ein Ordner pro Posten',
                'Nur, was dort wirklich gemacht wird: [Rezepte organisieren](@feature:organise).'
              ],
              ['Rezepte prüfen', 'Hat jedes eine Ausbeute? Stimmen die Mengen noch?'],
              [
                'Den ganzen Ordner drucken',
                'Jedes Rezept bekommt eine eigene Seite, vorn steht ein Inhaltsverzeichnis.'
              ],
              [
                'Ersetzen, nicht ergänzen',
                'Kommt ein neuer Ausdruck, wirf den alten weg. So steckt nie dasselbe Rezept zweimal drin.'
              ]
            ]
          }
        ],
        [
          'Was auf ein gutes Rezeptblatt gehört',
          'Ein Ausdruck ist erst gut, wenn ein Koch damit arbeiten kann, der das Gericht nicht kennt.',
          {
            check: [
              'Der Name, den eure Küche verwendet',
              'Ausbeute: wie viele Portionen, Liter oder Kilo',
              'Mengen in Gramm oder Milliliter, in der Reihenfolge der Verwendung',
              'Kurze Schritte, ein Handgriff pro Schritt',
              'Temperatur und Zeit, wo es darauf ankommt',
              'Ein Datum, damit man sieht, ob es noch die richtige Version ist'
            ]
          },
          'Ein leeres Beispiel steht in [Rezepturblatt: Vorlage](@post:en/blog/recipe-card-template). Warum feste Rezepte Ruhe bringen, liest du in [Standardrezepturen](@post:en/blog/standardised-recipes).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Imprimir recetas para la cocina: sueltas o en carpeta',
        desc: 'Imprime una receta o una carpeta completa en A4 o A5, con un diseño limpio para la pared, el pase o el archivador. Con fecha y tu propio logo.'
      },
      faq: [
        [
          '¿Imprimir es gratis?',
          'Sí, también puedes imprimir con una cuenta gratuita. Tu logo en la parte superior de la página forma parte de Savour Pro.'
        ],
        [
          '¿Puedo guardar una receta en PDF?',
          'Sí. En la ventana de impresión del navegador, elige «Guardar como PDF» en lugar de una impresora.'
        ]
      ],
      sections: [
        [
          '¿Qué imprimes y para qué?',
          'No todo tiene que estar en papel. Estas son las impresiones más útiles en una cocina.',
          {
            head: ['Impresión', 'Dónde va', 'Cuándo renovarla'],
            rows: [
              ['Una receta', 'A la altura de los ojos, en la partida', 'Cuando cambia la receta'],
              ['Una carpeta entera', 'Archivador de cada partida', 'En cada cambio de carta'],
              ['Una receta escalada', 'Junto a la elaboración de hoy', 'Cada vez; después se tira'],
              ['[Lista de mise en place](@feature:mep)', 'En la pared de la partida', 'Cada día'],
              ['Alérgenos de tu [carta](@feature:menus)', 'En la sala', 'Con cada plato nuevo']
            ]
          }
        ],
        [
          'Un archivador de recetas en cuatro pasos',
          'Un archivador solo sirve si es pequeño y está al día.',
          {
            steps: [
              ['Una carpeta por partida', 'Solo lo que se hace allí: [organizar recetas](@feature:organise).'],
              ['Revisa las recetas', '¿Todas tienen rendimiento? ¿Siguen siendo correctas las cantidades?'],
              ['Imprime la carpeta entera', 'Cada receta tiene su página, con un índice al principio.'],
              [
                'Sustituye, no añadas',
                'Con una impresión nueva, tira la antigua. Así nunca hay dos versiones de la misma receta.'
              ]
            ]
          }
        ],
        [
          'Qué lleva una buena hoja de receta',
          'Una hoja es buena cuando un cocinero que no conoce el plato puede trabajar con ella.',
          {
            check: [
              'El nombre que usáis en cocina',
              'Rendimiento: cuántas raciones, litros o kilos',
              'Cantidades en gramos o mililitros, en orden de uso',
              'Pasos cortos, una acción por paso',
              'Temperatura y tiempo donde importan',
              'Una fecha, para saber si sigue siendo la versión buena'
            ]
          },
          'Tienes un modelo en blanco en la [plantilla de hoja de receta](@post:en/blog/recipe-card-template). Por qué las recetas fijas dan tranquilidad: [recetas estandarizadas](@post:en/blog/standardised-recipes).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Imprimer ses fiches recettes, à l’unité ou en classeur',
        desc: 'Imprime une fiche recette ou un dossier complet en A4 ou A5, avec une mise en page nette pour le mur, le passe ou le classeur. Avec la date et ton logo.'
      },
      faq: [
        [
          'L’impression est-elle gratuite ?',
          'Oui, tu peux aussi imprimer avec un compte gratuit. Ton logo en haut de la page fait partie de Savour Pro.'
        ],
        [
          'Puis-je enregistrer une recette en PDF ?',
          'Oui. Dans la fenêtre d’impression du navigateur, choisis « Enregistrer au format PDF » à la place d’une imprimante.'
        ]
      ],
      sections: [
        [
          'Quoi imprimer, et pour qui ?',
          'Tout n’a pas besoin d’être sur papier. Voici les impressions les plus utiles en cuisine.',
          {
            head: ['Impression', 'Où elle va', 'Quand la refaire'],
            rows: [
              ['Une recette', 'À hauteur des yeux, au poste', 'Quand la recette change'],
              ['Un dossier entier', 'Classeur du poste', 'À chaque changement de carte'],
              ['Une recette adaptée', 'Avec la production du jour', 'À chaque fois ; à jeter ensuite'],
              ['[Liste de mise en place](@feature:mep)', 'Au mur du poste', 'Chaque jour'],
              ['Allergènes de ta [carte](@feature:menus)', 'En salle', 'À chaque nouveau plat']
            ]
          }
        ],
        [
          'Un classeur de recettes en quatre étapes',
          'Un classeur ne reste utile que s’il est petit et à jour.',
          {
            steps: [
              ['Un dossier par poste', 'Seulement ce qui s’y prépare : [organiser ses recettes](@feature:organise).'],
              ['Vérifie les recettes', 'Ont-elles toutes un rendement ? Les quantités sont-elles encore justes ?'],
              ['Imprime tout le dossier', 'Chaque recette a sa page, avec une table des matières au début.'],
              [
                'Remplace, n’ajoute pas',
                'À chaque nouvelle impression, jette l’ancienne. La même recette n’y est jamais deux fois.'
              ]
            ]
          }
        ],
        [
          'Ce qui figure sur une bonne fiche recette',
          'Une fiche est bonne quand un cuisinier qui ne connaît pas le plat peut travailler avec.',
          {
            check: [
              'Le nom utilisé dans ta cuisine',
              'Le rendement : combien de portions, de litres ou de kilos',
              'Les quantités en grammes ou millilitres, dans l’ordre d’utilisation',
              'Des étapes courtes, un geste par étape',
              'La température et le temps là où ça compte',
              'Une date, pour savoir si c’est toujours la bonne version'
            ]
          },
          'Un modèle vierge se trouve dans [modèle de fiche recette](@post:en/blog/recipe-card-template). Pourquoi des recettes fixes apportent du calme : [recettes standardisées](@post:en/blog/standardised-recipes).'
        ]
      ]
    }
  },
  scale: {
    nl: {
      kop: {
        title: 'Recept omrekenen en opschalen voor elke hoeveelheid',
        desc: 'Recept omrekenen naar meer of minder porties, stuks of kilo’s. Savour rekent alle hoeveelheden om, van 8 naar 120 couverts. Met rekenvoorbeeld.'
      },
      faq: [
        [
          'Hoe bereken je de omrekenfactor van een recept?',
          'Deel wat je nodig hebt door wat het recept oplevert. Heb je 30 porties nodig en geeft het recept er 4, dan is de factor 30 ÷ 4 = 7,5. Vermenigvuldig daar elk ingrediënt mee.'
        ],
        [
          'Kan ik een recept omrekenen zonder account?',
          'Ja, met het [gratis omrekenhulpje](@tool:omrekenen). Plak je recept erin en kies hoeveel je nodig hebt. Er wordt niets opgeslagen.'
        ]
      ],
      sections: [
        [
          'Recept omrekenen: een voorbeeld',
          'Je hebt een crème brûlée voor 4 personen en er komen er 30. De factor is 30 ÷ 4 = 7,5. Elk ingrediënt gaat daarmee maal.',
          {
            head: ['Ingrediënt', 'Voor 4', 'Maal 7,5', 'Zo weeg je het af'],
            rows: [
              ['Room', '400 ml', '3 l', '3 l'],
              ['Eidooiers', '5', '37,5', '38, of 640 g'],
              ['Suiker', '75 g', '562,5 g', '560 g'],
              ['Vanillestokje', '1', '7,5', '7 of 8, naar smaak']
            ],
            note: 'Rekenvoorbeeld; een eidooier weegt gemiddeld ongeveer 17 gram.'
          },
          'De rekensom is het makkelijke deel. De laatste kolom, het afronden, blijft het oordeel van de kok.'
        ],
        [
          'Omrekenen naar een andere bakvorm',
          'Bij taart en cake telt niet de doorsnede, maar de oppervlakte van de vorm. Van een ronde vorm van 20 cm naar een van 26 cm lijkt een kleine stap, maar je hebt ruim anderhalf keer zoveel beslag nodig.',
          {
            example: [
              'Van 20 naar 26 cm rond, even hoog',
              ['Factor = (nieuwe maat ÷ oude maat)²', '26 ÷ 20 = 1,3', '1,3 × 1,3 = 1,69', '500 g beslag wordt 845 g']
            ]
          },
          'Vul in Savour 1,69 in als eigen factor en alle ingrediënten rekenen mee. De baktijd controleer je in de oven.'
        ],
        [
          'Welke manier van omrekenen kies je?',
          'Je hoeft niet altijd met porties te werken. Kies wat bij je vraag past.',
          {
            head: ['Je vraag', 'Reken om op'],
            rows: [
              ['Er komen 120 gasten', 'Porties of couverts'],
              ['Ik heb 1.000 bonbons nodig', 'Stuks'],
              ['Er ligt nog 3 kilo biet', 'Eén ingrediënt'],
              ['Mijn ketel kan 40 liter aan', 'Opbrengst in liters'],
              ['Ik wil de helft proberen', 'Factor ½×']
            ]
          },
          'Hoeveel gaat er in een eetlepel of cup? Dat staat in de [omrekentabel](@post:en/blog/recipe-scaling-conversion-chart). Wat stuks wegen, vind je bij [gewichten per stuk](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ],
        [
          'Controle vóór je aan een grote batch begint',
          'Een foutje in een recept voor 4 kost je een pan. In een batch voor 120 kost het je de avond.',
          {
            check: [
              'Klopt de opbrengst van het basisrecept echt? Weeg één keer na.',
              'Past het in je grootste pan, ketel of mixer? Zo niet, maak twee batches.',
              'Heb je genoeg koelruimte om het snel terug te koelen?',
              'Heeft de saus meer tijd nodig om in te koken?'
            ]
          },
          'Meer over dit soort fouten: [recepten opschalen zonder rekenfouten](@post:en/blog/scaling-recipes-without-errors). Moet het per post klaarstaan? Gebruik dan een [mep-lijst](@feature:mep).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Recipe scaling app: convert any recipe to any yield',
        desc: 'Scale a recipe to more or fewer portions, pieces or kilos. Savour converts every quantity, from 8 to 120 covers. With a worked example.'
      },
      faq: [
        [
          'How do you calculate the scaling factor of a recipe?',
          'Divide what you need by what the recipe makes. If you need 30 portions and the recipe makes 4, the factor is 30 ÷ 4 = 7.5. Multiply every ingredient by it.'
        ],
        [
          'Can I scale a recipe without an account?',
          'Yes, with the [free recipe scaler](@tool:omrekenen). Paste your recipe and choose how much you need. Nothing is saved.'
        ]
      ],
      sections: [
        [
          'Scaling a recipe: an example',
          'You have a crème brûlée for 4 and 30 people are coming. The factor is 30 ÷ 4 = 7.5. Every ingredient is multiplied by it.',
          {
            head: ['Ingredient', 'For 4', 'Times 7.5', 'What you weigh'],
            rows: [
              ['Cream', '400 ml', '3 l', '3 l'],
              ['Egg yolks', '5', '37.5', '38, or 640 g'],
              ['Sugar', '75 g', '562.5 g', '560 g'],
              ['Vanilla pod', '1', '7.5', '7 or 8, to taste']
            ],
            note: 'An example; an egg yolk weighs about 17 grams on average.'
          },
          'The sum is the easy part. The last column, the rounding, remains the cook’s judgement.'
        ],
        [
          'Scaling to a different cake tin',
          'For cakes and tarts it is not the diameter that counts, but the area of the tin. Going from a round 20 cm tin to 26 cm looks like a small step, but you need more than one and a half times the batter.',
          {
            example: [
              'From 20 to 26 cm round, same height',
              ['Factor = (new size ÷ old size)²', '26 ÷ 20 = 1.3', '1.3 × 1.3 = 1.69', '500 g of batter becomes 845 g']
            ]
          },
          'Enter 1.69 as your own factor in Savour and every ingredient follows. Check the baking time in the oven.'
        ],
        [
          'Which way of scaling do you choose?',
          'You do not always have to work with portions. Choose what fits your question.',
          {
            head: ['Your question', 'Scale by'],
            rows: [
              ['120 guests are coming', 'Portions or covers'],
              ['I need 1,000 chocolates', 'Pieces'],
              ['There are 3 kilos of beetroot left', 'One ingredient'],
              ['My kettle holds 40 litres', 'Yield in litres'],
              ['I want to try half', 'Factor ½×']
            ]
          },
          'How much is in a tablespoon or a cup? See the [conversion chart](@post:en/blog/recipe-scaling-conversion-chart). What pieces weigh is in [weights per piece](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ],
        [
          'Check before you start a big batch',
          'A small mistake in a recipe for 4 costs you a pan. In a batch for 120 it costs you the evening.',
          {
            check: [
              'Is the yield of the base recipe really right? Weigh it once.',
              'Does it fit your largest pan, kettle or mixer? If not, make two batches.',
              'Do you have enough cold space to chill it quickly?',
              'Does the sauce need more time to reduce?'
            ]
          },
          'More about these mistakes: [scaling recipes without errors](@post:en/blog/scaling-recipes-without-errors). Does it have to be ready per section? Use a [prep list](@feature:mep).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Rezepte hochrechnen und umrechnen: Rechner für Köche',
        desc: 'Rezepte auf mehr oder weniger Portionen, Stück oder Kilo umrechnen. Savour rechnet jede Menge um, von 8 auf 120 Gedecke. Mit Rechenbeispiel.'
      },
      faq: [
        [
          'Wie berechnet man den Umrechnungsfaktor?',
          'Teile die benötigte Menge durch die Ausbeute des Rezepts. Brauchst du 30 Portionen und das Rezept ergibt 4, ist der Faktor 30 ÷ 4 = 7,5. Damit multiplizierst du jede Zutat.'
        ],
        [
          'Kann ich ein Rezept ohne Konto umrechnen?',
          'Ja, mit dem [kostenlosen Rezeptumrechner](@tool:omrekenen). Füg dein Rezept ein und wähl, wie viel du brauchst. Es wird nichts gespeichert.'
        ]
      ],
      sections: [
        [
          'Rezept hochrechnen: ein Beispiel',
          'Du hast eine Crème brûlée für 4 Personen, und es kommen 30. Der Faktor ist 30 ÷ 4 = 7,5. Jede Zutat wird damit multipliziert.',
          {
            head: ['Zutat', 'Für 4', 'Mal 7,5', 'So wiegst du ab'],
            rows: [
              ['Sahne', '400 ml', '3 l', '3 l'],
              ['Eigelb', '5', '37,5', '38 oder 640 g'],
              ['Zucker', '75 g', '562,5 g', '560 g'],
              ['Vanilleschote', '1', '7,5', '7 oder 8, nach Geschmack']
            ],
            note: 'Rechenbeispiel; ein Eigelb wiegt im Schnitt etwa 17 Gramm.'
          },
          'Die Rechnung ist der leichte Teil. Die letzte Spalte, das Runden, bleibt die Entscheidung des Kochs.'
        ],
        [
          'Auf eine andere Backform umrechnen',
          'Bei Torten und Kuchen zählt nicht der Durchmesser, sondern die Fläche der Form. Von 20 cm auf 26 cm wirkt wie ein kleiner Schritt, du brauchst aber mehr als anderthalbmal so viel Teig.',
          {
            example: [
              'Von 20 auf 26 cm rund, gleiche Höhe',
              [
                'Faktor = (neue Größe ÷ alte Größe)²',
                '26 ÷ 20 = 1,3',
                '1,3 × 1,3 = 1,69',
                'Aus 500 g Teig werden 845 g'
              ]
            ]
          },
          'Trag in Savour 1,69 als eigenen Faktor ein, und alle Zutaten rechnen mit. Die Backzeit prüfst du am Ofen.'
        ],
        [
          'Wonach rechnest du um?',
          'Es müssen nicht immer Portionen sein. Nimm, was zu deiner Frage passt.',
          {
            head: ['Deine Frage', 'Umrechnen nach'],
            rows: [
              ['Es kommen 120 Gäste', 'Portionen oder Gedecken'],
              ['Ich brauche 1.000 Pralinen', 'Stück'],
              ['Es sind noch 3 Kilo Rote Bete da', 'Einer Zutat'],
              ['Mein Kessel fasst 40 Liter', 'Ausbeute in Litern'],
              ['Ich will erst die Hälfte probieren', 'Faktor ½×']
            ]
          },
          'Wie viel passt in einen Esslöffel oder eine Tasse? Das steht in der [Umrechnungstabelle](@post:en/blog/recipe-scaling-conversion-chart). Was einzelne Stücke wiegen, findest du unter [Gewichte pro Stück](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ],
        [
          'Prüfen, bevor die große Charge beginnt',
          'Ein kleiner Fehler im Rezept für 4 kostet dich einen Topf. In einer Charge für 120 kostet er dich den Abend.',
          {
            check: [
              'Stimmt die Ausbeute des Grundrezepts wirklich? Wieg sie einmal nach.',
              'Passt alles in deinen größten Topf, Kessel oder Mixer? Sonst mach zwei Chargen.',
              'Hast du genug Kühlraum, um schnell herunterzukühlen?',
              'Braucht die Sauce mehr Zeit zum Einkochen?'
            ]
          },
          'Mehr über solche Fehler: [Rezepte hochrechnen ohne Fehler](@post:en/blog/scaling-recipes-without-errors). Muss es pro Posten bereitstehen? Dann nimm eine [MEP-Liste](@feature:mep).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Escalar recetas: calcula cantidades para más raciones',
        desc: 'Convierte una receta a más o menos raciones, unidades o kilos. Savour recalcula todas las cantidades, de 8 a 120 cubiertos. Con un ejemplo.'
      },
      faq: [
        [
          '¿Cómo se calcula el factor de conversión de una receta?',
          'Divide lo que necesitas entre lo que rinde la receta. Si necesitas 30 raciones y la receta da 4, el factor es 30 ÷ 4 = 7,5. Multiplica cada ingrediente por él.'
        ],
        [
          '¿Puedo convertir una receta sin cuenta?',
          'Sí, con el [conversor de recetas gratuito](@tool:omrekenen). Pega tu receta y elige cuánto necesitas. No se guarda nada.'
        ]
      ],
      sections: [
        [
          'Escalar una receta: un ejemplo',
          'Tienes una crème brûlée para 4 personas y vienen 30. El factor es 30 ÷ 4 = 7,5. Cada ingrediente se multiplica por él.',
          {
            head: ['Ingrediente', 'Para 4', 'Por 7,5', 'Lo que pesas'],
            rows: [
              ['Nata', '400 ml', '3 l', '3 l'],
              ['Yemas', '5', '37,5', '38, o 640 g'],
              ['Azúcar', '75 g', '562,5 g', '560 g'],
              ['Vaina de vainilla', '1', '7,5', '7 u 8, al gusto']
            ],
            note: 'Es un ejemplo; una yema pesa unos 17 gramos de media.'
          },
          'La cuenta es la parte fácil. La última columna, el redondeo, sigue siendo criterio del cocinero.'
        ],
        [
          'Pasar a otro molde',
          'En tartas y bizcochos no cuenta el diámetro, sino la superficie del molde. De un molde redondo de 20 cm a uno de 26 parece poco, pero necesitas más de una vez y media de masa.',
          {
            example: [
              'De 20 a 26 cm, redondo y de la misma altura',
              [
                'Factor = (medida nueva ÷ medida antigua)²',
                '26 ÷ 20 = 1,3',
                '1,3 × 1,3 = 1,69',
                '500 g de masa pasan a ser 845 g'
              ]
            ]
          },
          'Escribe 1,69 como factor propio en Savour y se ajustan todos los ingredientes. El tiempo de horno lo compruebas tú.'
        ],
        [
          '¿Según qué escalas?',
          'No siempre tienes que trabajar con raciones. Elige lo que encaje con tu pregunta.',
          {
            head: ['Tu pregunta', 'Escala por'],
            rows: [
              ['Vienen 120 comensales', 'Raciones o cubiertos'],
              ['Necesito 1.000 bombones', 'Unidades'],
              ['Quedan 3 kilos de remolacha', 'Un ingrediente'],
              ['En mi marmita caben 40 litros', 'Rendimiento en litros'],
              ['Quiero probar la mitad', 'Factor ½×']
            ]
          },
          '¿Cuánto cabe en una cucharada o en una taza? Está en la [tabla de conversión](@post:en/blog/recipe-scaling-conversion-chart). Lo que pesa cada pieza, en [pesos por unidad](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ],
        [
          'Qué revisar antes de una gran cantidad',
          'Un pequeño error en una receta para 4 te cuesta una olla. En una elaboración para 120 te cuesta la noche.',
          {
            check: [
              '¿Es correcto el rendimiento de la receta base? Pésalo una vez.',
              '¿Cabe en tu olla, marmita o batidora más grande? Si no, haz dos tandas.',
              '¿Tienes frío suficiente para enfriarlo rápido?',
              '¿Necesita la salsa más tiempo para reducir?'
            ]
          },
          'Más sobre estos errores: [escalar recetas sin fallos](@post:en/blog/scaling-recipes-without-errors). ¿Tiene que estar listo por partida? Usa una [lista de mise en place](@feature:mep).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Adapter une recette : calculer les quantités par portion',
        desc: 'Convertis une recette pour plus ou moins de portions, de pièces ou de kilos. Savour recalcule tout, de 8 à 120 couverts. Avec un exemple de calcul.'
      },
      faq: [
        [
          'Comment calculer le coefficient d’une recette ?',
          'Divise la quantité voulue par le rendement de la recette. S’il te faut 30 portions et que la recette en donne 4, le coefficient est 30 ÷ 4 = 7,5. Multiplie chaque ingrédient par ce chiffre.'
        ],
        [
          'Puis-je convertir une recette sans compte ?',
          'Oui, avec le [convertisseur de recettes gratuit](@tool:omrekenen). Colle ta recette et choisis la quantité voulue. Rien n’est enregistré.'
        ]
      ],
      sections: [
        [
          'Adapter une recette : un exemple',
          'Tu as une crème brûlée pour 4 et il y aura 30 personnes. Le coefficient est 30 ÷ 4 = 7,5. Chaque ingrédient est multiplié par ce chiffre.',
          {
            head: ['Ingrédient', 'Pour 4', 'Fois 7,5', 'Ce que tu pèses'],
            rows: [
              ['Crème', '400 ml', '3 l', '3 l'],
              ['Jaunes d’œuf', '5', '37,5', '38, ou 640 g'],
              ['Sucre', '75 g', '562,5 g', '560 g'],
              ['Gousse de vanille', '1', '7,5', '7 ou 8, selon le goût']
            ],
            note: 'C’est un exemple ; un jaune d’œuf pèse environ 17 grammes en moyenne.'
          },
          'Le calcul est la partie facile. La dernière colonne, l’arrondi, reste le choix du cuisinier.'
        ],
        [
          'Passer à un autre moule',
          'Pour une tarte ou un gâteau, ce n’est pas le diamètre qui compte, mais la surface du moule. De 20 à 26 cm, l’écart paraît faible, mais il te faut plus d’une fois et demie la pâte.',
          {
            example: [
              'De 20 à 26 cm, rond et de même hauteur',
              [
                'Coefficient = (nouvelle taille ÷ ancienne taille)²',
                '26 ÷ 20 = 1,3',
                '1,3 × 1,3 = 1,69',
                '500 g de pâte deviennent 845 g'
              ]
            ]
          },
          'Saisis 1,69 comme coefficient dans Savour et tous les ingrédients suivent. Le temps de cuisson se vérifie au four.'
        ],
        [
          'Sur quelle base convertir ?',
          'Tu n’es pas obligé de raisonner en portions. Choisis ce qui répond à ta question.',
          {
            head: ['Ta question', 'Convertir selon'],
            rows: [
              ['120 personnes arrivent', 'Les portions ou couverts'],
              ['Il me faut 1 000 chocolats', 'Les pièces'],
              ['Il reste 3 kilos de betterave', 'Un ingrédient'],
              ['Ma marmite fait 40 litres', 'Le rendement en litres'],
              ['Je veux essayer la moitié', 'Le coefficient ½×']
            ]
          },
          'Combien contient une cuillère à soupe ou une tasse ? Vois le [tableau de conversion](@post:en/blog/recipe-scaling-conversion-chart). Le poids de chaque pièce est dans [poids par pièce](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
        ],
        [
          'À vérifier avant une grande quantité',
          'Une petite erreur dans une recette pour 4 te coûte une casserole. Dans une production pour 120, elle te coûte la soirée.',
          {
            check: [
              'Le rendement de la recette de base est-il vraiment juste ? Pèse-le une fois.',
              'Est-ce que tout tient dans ta plus grande marmite ou ton plus grand batteur ? Sinon, fais deux tournées.',
              'As-tu assez de froid pour refroidir vite ?',
              'La sauce a-t-elle besoin de plus de temps pour réduire ?'
            ]
          },
          'Plus sur ces erreurs : [adapter ses recettes sans erreur](@post:en/blog/scaling-recipes-without-errors). Tout doit être prêt par poste ? Utilise une [liste de mise en place](@feature:mep).'
        ]
      ]
    }
  },
  share: {
    nl: {
      kop: {
        title: 'Recepten delen met je team, vestigingen en klanten',
        desc: 'Recepten delen binnen je bedrijf of met klanten: één versie voor iedereen, met rollen per persoon. Kijken is gratis, ook op de telefoon in de keuken.'
      },
      faq: [
        [
          'Is Savour ook een receptenplatform voor bedrijven?',
          'Ja. Met Savour Zakelijk werken 5, 10 of 25 mensen met Pro in dezelfde recepten. Heb je iets bijzonders nodig, dan denken we mee.'
        ],
        [
          'Kan ik een gedeelde link weer uitzetten?',
          'Ja. Zet je de link uit, dan opent hij niet meer. Je kunt ook vooraf kiezen hoe lang hij werkt.'
        ]
      ],
      sections: [
        [
          'Welke manier van delen past bij wie?',
          'Een sous-chef heeft iets anders nodig dan een klant die één recept wil. In Savour kies je per persoon.',
          {
            head: ['Voor wie', 'Hoe je deelt', 'Kan die persoon iets veranderen?'],
            rows: [
              ['Sous-chef, chef de partie', 'Keukenteam, rol sous-chef', 'Ja, met Savour Pro'],
              ['Koks en stagiairs', 'Keukenteam, rol kok', 'Nee, wel printen en omrekenen'],
              ['Medewerkers zonder e-mailadres', '[Werkvloer-account](@feature:werkvloer)', 'Nee'],
              ['Klant of collega van buiten', 'Link naar één recept', 'Nee'],
              ['Aan de muur', '[Printen](@feature:print)', 'Nee']
            ]
          }
        ],
        [
          'Een keukenteam opzetten in vijf stappen',
          'Je hoeft niet alles tegelijk te delen. Begin met de recepten waar de meeste vragen over komen.',
          {
            steps: [
              ['Maak het keukenteam', 'Geef het de naam van je zaak of partie.'],
              ['Zet er tien recepten in', 'De recepten die iedereen elke week maakt.'],
              ['Nodig één collega uit', 'Laat die meekijken: is het duidelijk genoeg?'],
              ['Verdeel de rollen', 'Wie past recepten aan en wie kijkt mee?'],
              ['Voeg de rest toe', 'En spreek af dat de groepsapp voortaan voor de roosters is.']
            ]
          },
          'De keuzes per rol staan uitgelegd in [keukenteams uitgelegd](@post:en/blog/shared-folders-explained).'
        ],
        [
          'Groepsapp of gedeeld receptenboek?',
          'Bijna elke keuken deelt recepten via een groepsapp. Dat gaat snel, tot iemand drie maanden later het recept zoekt.',
          {
            compare: [
              [
                'Foto in de groepsapp',
                [
                  'Verdwijnt tussen andere berichten',
                  'Niemand weet welke versie geldt',
                  'Omrekenen doe je uit je hoofd',
                  'Wie weggaat, neemt alles mee op zijn telefoon'
                ]
              ],
              [
                'Gedeeld receptenboek',
                [
                  'Zoeken op naam of ingrediënt',
                  'Eén versie, die jij beheert',
                  'Iedereen rekent om zonder het recept te veranderen',
                  'Je bepaalt wie toegang heeft'
                ]
              ]
            ]
          },
          'Meer hierover in [recepten delen met je team](@post:en/blog/sharing-recipes-with-your-team) en [wat een gedeeld receptenboek doet](@post:en/blog/shared-recipe-book-kitchen-team).'
        ],
        [
          'Meer vestigingen, dezelfde smaak',
          'Heb je meer zaken, dan wil je dat de hollandaise overal hetzelfde is. Beheer de basisrecepten op één plek en laat elke keuken ze lezen. Verandert er iets, dan heeft iedereen het meteen. Werk met [standaardrecepturen](@post:en/blog/standardised-recipes) en kijk wat een gerecht kost met de [kostprijs per recept](@feature:foodcost). Je eigen inkoopprijzen ziet alleen jij, ook in een keukenteam.'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Share recipes with your kitchen team, sites and clients',
        desc: 'Share recipes within your business or with clients: one version for everyone, with roles per person. Viewing is free, on the phone in the kitchen too.'
      },
      faq: [
        [
          'Is Savour a recipe platform for businesses too?',
          'Yes. With Savour Business, 5, 10 or 25 people work with Pro in the same recipes. If you need something special, we are happy to think along.'
        ],
        [
          'Can I switch off a shared link?',
          'Yes. Once you switch the link off, it no longer opens. You can also choose in advance how long it works.'
        ]
      ],
      sections: [
        [
          'Which way of sharing suits whom?',
          'A sous-chef needs something different from a client who wants a single recipe. In Savour you choose per person.',
          {
            head: ['For whom', 'How you share', 'Can they change anything?'],
            rows: [
              ['Sous-chef, chef de partie', 'Kitchen team, sous-chef role', 'Yes, with Savour Pro'],
              ['Cooks and interns', 'Kitchen team, cook role', 'No, but they can print and scale'],
              ['Staff without an email address', '[Shop floor account](@feature:werkvloer)', 'No'],
              ['Client or outside colleague', 'Link to one recipe', 'No'],
              ['On the wall', '[Print](@feature:print)', 'No']
            ]
          }
        ],
        [
          'Set up a kitchen team in five steps',
          'You do not have to share everything at once. Start with the recipes people ask about most.',
          {
            steps: [
              ['Create the kitchen team', 'Give it the name of your place or section.'],
              ['Add ten recipes', 'The ones everyone makes every week.'],
              ['Invite one colleague', 'Let them look: is it clear enough?'],
              ['Divide the roles', 'Who edits recipes and who only views?'],
              ['Add the rest', 'And agree that the group chat is for rotas from now on.']
            ]
          },
          'The choices per role are explained in [kitchen teams explained](@post:en/blog/shared-folders-explained).'
        ],
        [
          'Group chat or shared recipe book?',
          'Nearly every kitchen shares recipes in a group chat. It is quick, until someone looks for the recipe three months later.',
          {
            compare: [
              [
                'Photo in the group chat',
                [
                  'Disappears between other messages',
                  'Nobody knows which version counts',
                  'You scale in your head',
                  'Whoever leaves takes it all along on their phone'
                ]
              ],
              [
                'Shared recipe book',
                [
                  'Search by name or ingredient',
                  'One version, managed by you',
                  'Everyone scales without changing the recipe',
                  'You decide who has access'
                ]
              ]
            ]
          },
          'More in [sharing recipes with your team](@post:en/blog/sharing-recipes-with-your-team) and [what a shared recipe book does](@post:en/blog/shared-recipe-book-kitchen-team).'
        ],
        [
          'Several sites, the same taste',
          'With more than one place, you want the hollandaise to be the same everywhere. Manage the base recipes in one place and let every kitchen read them. When something changes, everyone has it straight away. Work with [standardised recipes](@post:en/blog/standardised-recipes) and see what a dish costs with [food cost per recipe](@feature:foodcost). Only you see your own purchase prices, also in a kitchen team.'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Rezepte im Team teilen: Küche, Standorte und Kunden',
        desc: 'Rezepte im Betrieb oder mit Kunden teilen: eine Version für alle, mit Rollen pro Person. Mitlesen ist kostenlos, auch auf dem Handy in der Küche.'
      },
      faq: [
        [
          'Ist Savour auch eine Rezeptplattform für Unternehmen?',
          'Ja. Mit Savour Business arbeiten 5, 10 oder 25 Personen mit Pro in denselben Rezepten. Brauchst du etwas Besonderes, denken wir gern mit.'
        ],
        [
          'Kann ich einen geteilten Link wieder abschalten?',
          'Ja. Schaltest du den Link ab, lässt er sich nicht mehr öffnen. Du kannst auch vorher wählen, wie lange er gilt.'
        ]
      ],
      sections: [
        [
          'Welche Art des Teilens passt zu wem?',
          'Ein Sous-Chef braucht etwas anderes als ein Kunde, der ein einziges Rezept möchte. In Savour wählst du pro Person.',
          {
            head: ['Für wen', 'Wie du teilst', 'Kann die Person etwas ändern?'],
            rows: [
              ['Sous-Chef, Chef de Partie', 'Küchenteam, Rolle Sous-Chef', 'Ja, mit Savour Pro'],
              ['Köche und Praktikanten', 'Küchenteam, Rolle Koch', 'Nein, aber drucken und umrechnen'],
              ['Mitarbeitende ohne E-Mail-Adresse', '[Mitarbeiterkonto](@feature:werkvloer)', 'Nein'],
              ['Kunde oder externer Kollege', 'Link zu einem Rezept', 'Nein'],
              ['An der Wand', '[Drucken](@feature:print)', 'Nein']
            ]
          }
        ],
        [
          'In fünf Schritten zum Küchenteam',
          'Du musst nicht alles auf einmal teilen. Beginne mit den Rezepten, nach denen am meisten gefragt wird.',
          {
            steps: [
              ['Küchenteam anlegen', 'Gib ihm den Namen deines Betriebs oder Postens.'],
              ['Zehn Rezepte hineinlegen', 'Die, die alle jede Woche machen.'],
              ['Eine Person einladen', 'Lass sie mitlesen: Ist alles verständlich?'],
              ['Rollen verteilen', 'Wer ändert Rezepte, wer liest nur mit?'],
              ['Den Rest hinzufügen', 'Und vereinbart, dass der Gruppenchat ab jetzt für Dienstpläne da ist.']
            ]
          },
          'Die Möglichkeiten pro Rolle stehen in [Küchenteams erklärt](@post:en/blog/shared-folders-explained).'
        ],
        [
          'Gruppenchat oder gemeinsames Rezeptbuch?',
          'Fast jede Küche teilt Rezepte im Gruppenchat. Das geht schnell, bis jemand das Rezept drei Monate später sucht.',
          {
            compare: [
              [
                'Foto im Gruppenchat',
                [
                  'Verschwindet zwischen anderen Nachrichten',
                  'Niemand weiß, welche Version gilt',
                  'Umgerechnet wird im Kopf',
                  'Wer geht, nimmt alles auf dem Handy mit'
                ]
              ],
              [
                'Gemeinsames Rezeptbuch',
                [
                  'Suche nach Name oder Zutat',
                  'Eine Version, die du verwaltest',
                  'Alle rechnen um, ohne das Rezept zu ändern',
                  'Du bestimmst, wer Zugang hat'
                ]
              ]
            ]
          },
          'Mehr dazu in [Rezepte mit dem Team teilen](@post:en/blog/sharing-recipes-with-your-team) und [was ein gemeinsames Rezeptbuch bewirkt](@post:en/blog/shared-recipe-book-kitchen-team).'
        ],
        [
          'Mehrere Standorte, derselbe Geschmack',
          'Mit mehreren Betrieben soll die Hollandaise überall gleich sein. Verwalte die Grundrezepte an einem Ort und lass jede Küche sie lesen. Ändert sich etwas, haben es alle sofort. Arbeite mit [Standardrezepturen](@post:en/blog/standardised-recipes) und sieh mit dem [Wareneinsatz pro Rezept](@feature:foodcost), was ein Gericht kostet. Deine eigenen Einkaufspreise siehst nur du, auch im Küchenteam.'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Compartir recetas con tu equipo, locales y clientes',
        desc: 'Comparte recetas en tu negocio o con clientes: una versión para todos, con permisos por persona. Consultarlas es gratis, también en el móvil.'
      },
      faq: [
        [
          '¿Sirve Savour como plataforma de recetas para empresas?',
          'Sí. Con Savour Business, 5, 10 o 25 personas trabajan con Pro en las mismas recetas. Si necesitas algo especial, lo pensamos contigo.'
        ],
        [
          '¿Puedo desactivar un enlace compartido?',
          'Sí. Si lo desactivas, deja de abrirse. También puedes elegir de antemano cuánto tiempo funciona.'
        ]
      ],
      sections: [
        [
          '¿Qué forma de compartir conviene a cada uno?',
          'Un segundo de cocina no necesita lo mismo que un cliente que quiere una sola receta. En Savour lo eliges por persona.',
          {
            head: ['Para quién', 'Cómo compartes', '¿Puede cambiar algo?'],
            rows: [
              ['Segundo de cocina, jefe de partida', 'Equipo de cocina, como segundo', 'Sí, con Savour Pro'],
              [
                'Cocineros y personal en prácticas',
                'Equipo de cocina, como cocinero',
                'No, pero puede imprimir y escalar'
              ],
              ['Personal sin correo electrónico', '[Cuenta de personal](@feature:werkvloer)', 'No'],
              ['Cliente o compañero de fuera', 'Enlace a una receta', 'No'],
              ['En la pared', '[Imprimir](@feature:print)', 'No']
            ]
          }
        ],
        [
          'Crear un equipo de cocina en cinco pasos',
          'No tienes que compartirlo todo a la vez. Empieza por las recetas que más te preguntan.',
          {
            steps: [
              ['Crea el equipo', 'Ponle el nombre de tu local o de la partida.'],
              ['Añade diez recetas', 'Las que todo el mundo hace cada semana.'],
              ['Invita a una persona', 'Que las mire: ¿se entienden bien?'],
              ['Reparte las funciones', '¿Quién cambia recetas y quién solo las consulta?'],
              ['Añade al resto', 'Y acordad que el grupo de mensajes queda para los turnos.']
            ]
          },
          'Las opciones de cada función están en [los equipos de cocina, explicados](@post:en/blog/shared-folders-explained).'
        ],
        [
          '¿Grupo de mensajes o recetario compartido?',
          'Casi todas las cocinas comparten recetas en un grupo. Es rápido, hasta que alguien busca la receta tres meses después.',
          {
            compare: [
              [
                'Foto en el grupo',
                [
                  'Se pierde entre otros mensajes',
                  'Nadie sabe qué versión vale',
                  'Las cuentas se hacen de cabeza',
                  'Quien se va se lo lleva todo en el móvil'
                ]
              ],
              [
                'Recetario compartido',
                [
                  'Buscas por nombre o ingrediente',
                  'Una sola versión, que gestionas tú',
                  'Todos escalan sin cambiar la receta',
                  'Tú decides quién tiene acceso'
                ]
              ]
            ]
          },
          'Más en [compartir recetas con tu equipo](@post:en/blog/sharing-recipes-with-your-team) y [qué aporta un recetario compartido](@post:en/blog/shared-recipe-book-kitchen-team).'
        ],
        [
          'Varios locales, el mismo sabor',
          'Si tienes más de un local, quieres que la holandesa sea igual en todos. Gestiona las recetas base en un solo sitio y deja que cada cocina las lea. Si algo cambia, todos lo tienen al momento. Trabaja con [recetas estandarizadas](@post:en/blog/standardised-recipes) y mira cuánto cuesta un plato con el [escandallo por receta](@feature:foodcost). Tus precios de compra solo los ves tú, también en un equipo de cocina.'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Partager ses recettes : équipe, établissements, clients',
        desc: 'Partage tes recettes dans ton entreprise ou avec des clients : une version pour tous, avec des rôles. La consultation est gratuite, aussi sur téléphone.'
      },
      faq: [
        [
          'Savour est-il aussi une plateforme de recettes pour entreprises ?',
          'Oui. Avec Savour Entreprise, 5, 10 ou 25 personnes travaillent avec Pro dans les mêmes recettes. Un besoin particulier ? On y réfléchit avec toi.'
        ],
        [
          'Puis-je désactiver un lien partagé ?',
          'Oui. Une fois désactivé, il ne s’ouvre plus. Tu peux aussi choisir à l’avance sa durée de validité.'
        ]
      ],
      sections: [
        [
          'Quel partage pour qui ?',
          'Un sous-chef n’a pas les mêmes besoins qu’un client qui veut une seule recette. Dans Savour, tu choisis pour chaque personne.',
          {
            head: ['Pour qui', 'Comment tu partages', 'Peut-elle modifier ?'],
            rows: [
              ['Sous-chef, chef de partie', 'Équipe de cuisine, rôle sous-chef', 'Oui, avec Savour Pro'],
              [
                'Cuisiniers et stagiaires',
                'Équipe de cuisine, rôle cuisinier',
                'Non, mais elle peut imprimer et convertir'
              ],
              ['Personnel sans adresse e-mail', '[Compte du personnel](@feature:werkvloer)', 'Non'],
              ['Client ou collègue extérieur', 'Lien vers une recette', 'Non'],
              ['Au mur', '[Imprimer](@feature:print)', 'Non']
            ]
          }
        ],
        [
          'Créer une équipe de cuisine en cinq étapes',
          'Pas besoin de tout partager d’un coup. Commence par les recettes qu’on te demande le plus.',
          {
            steps: [
              ['Crée l’équipe', 'Donne-lui le nom de ta maison ou de ton poste.'],
              ['Ajoute dix recettes', 'Celles que tout le monde fait chaque semaine.'],
              ['Invite une personne', 'Fais-la lire : est-ce assez clair ?'],
              ['Répartis les rôles', 'Qui modifie les recettes, qui les consulte ?'],
              ['Ajoute les autres', 'Et décidez que la messagerie de groupe sert désormais aux plannings.']
            ]
          },
          'Les choix pour chaque rôle sont détaillés dans [les équipes de cuisine expliquées](@post:en/blog/shared-folders-explained).'
        ],
        [
          'Messagerie de groupe ou livre de recettes partagé ?',
          'Presque toutes les cuisines partagent leurs recettes dans un groupe. C’est rapide, jusqu’au jour où quelqu’un cherche la recette trois mois plus tard.',
          {
            compare: [
              [
                'Photo dans le groupe',
                [
                  'Se perd parmi les autres messages',
                  'Personne ne sait quelle version compte',
                  'Les conversions se font de tête',
                  'Qui s’en va emporte tout sur son téléphone'
                ]
              ],
              [
                'Livre de recettes partagé',
                [
                  'Recherche par nom ou ingrédient',
                  'Une seule version, que tu gères',
                  'Chacun convertit sans changer la recette',
                  'Tu décides qui a accès'
                ]
              ]
            ]
          },
          'Plus de détails dans [partager ses recettes avec son équipe](@post:en/blog/sharing-recipes-with-your-team) et [ce qu’apporte un livre de recettes partagé](@post:en/blog/shared-recipe-book-kitchen-team).'
        ],
        [
          'Plusieurs établissements, le même goût',
          'Avec plusieurs maisons, tu veux la même hollandaise partout. Gère les recettes de base à un seul endroit et laisse chaque cuisine les lire. Si quelque chose change, tout le monde l’a aussitôt. Travaille avec des [recettes standardisées](@post:en/blog/standardised-recipes) et vois ce que coûte un plat avec le [food cost par recette](@feature:foodcost). Tes prix d’achat ne sont visibles que par toi, même dans une équipe de cuisine.'
        ]
      ]
    }
  }
};
