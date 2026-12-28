// Blog: mep-lijst voorbeeld per post, om te printen, vijf talen (2026-12-28). Zoektermen: "mep lijst keuken voorbeeld",
// "mise en place lijst", "mep lijsten horeca". De lijsten komen uit tools/mep-voorbeelden.mjs (ook in de PDF die
// tools/blog-mep-pdf.mjs maakt), zodat tekst en PDF gelijk blijven. Het blog "Mep-lijsten in Savour" legt de functie uit.
import { STATIONS, HEAD, stationRows, LANGS } from './mep-voorbeelden.mjs';

const pdf = l => `/assets/blog/mep-lijst-voorbeeld-${l}.pdf`;
const list = (i, lang) => ({ head: HEAD[lang], rows: stationRows(STATIONS[i], lang) });
const lists = (lang, texts) => texts.map((t, i) => [STATIONS[i].name[LANGS.indexOf(lang)], t, list(i, lang)]);

export const MEP_EXAMPLE_POST = {
  id: 'mep-voorbeeld',
  date: '2026-12-28',
  photo: 'mepPass',
  rich: true,
  nl: {
    slug: 'blog/mep-lijst-voorbeeld',
    title: 'Mep-lijst voorbeeld: 5 ingevulde lijsten + gratis PDF',
    desc: 'Mep-lijst voorbeeld voor garde-manger, garnituur, vlees en vis, patisserie en bar, met hoeveelheden. Plus een lege mep-lijst als PDF om te printen.',
    h1: 'Mep-lijst voorbeeld: vijf ingevulde lijsten en een lege om te printen',
    lead: 'Een goede mep-lijst zegt niet alleen wát er klaar moet staan, maar ook hoeveel. Hieronder vijf voorbeelden per post, met de rekensom erbij. Neem over wat past.',
    brief: [
      `[Download de mep-lijst als PDF](${pdf('nl')}): een lege lijst en vijf ingevulde voorbeelden, elk op één A4.`,
      'De som is altijd dezelfde: hoeveelheid per bord × aantal borden.',
      'Eén lijst per post, en alleen wat vóór de service af moet zijn.'
    ],
    sections: [
      [
        'Wat zet je op een mep-lijst?',
        'Mep is kort voor mise-en-place: alles op zijn plaats voordat de eerste bon binnenkomt. Vijf dingen maken een lijst bruikbaar.',
        {
          check: [
            'De post en de dag',
            'Elk onderdeel in één duidelijke naam, zoals het op de bak staat',
            'Hoeveel er klaar moet staan, in gram, liter of stuks',
            'Wat er van gisteren nog goed is, dan hoef je minder te maken',
            'Een hokje, en ruimte voor wie het deed'
          ]
        }
      ],
      ...lists('nl', [
        'De koude kant heeft veel kleine onderdelen. Schrijf op of iets al gewassen, gesneden of alleen gemarineerd moet zijn.',
        'Weeg de aardappelmousseline een keer na op het bord. Op gevoel zit een portie er snel twintig gram naast, en dat is op 40 borden 800 gram.',
        'Hier reken je niet met het totaal aantal gasten, maar met wat er per gerecht verwacht wordt: 22 keer zalm en 18 keer eend.',
        'Niet iedereen neemt een dessert. In dit voorbeeld rekenen we op 35 van de 40 gasten; kijk in je kassa wat bij jou klopt.',
        'Ook een bar heeft mep. Tel in cocktails, niet in gasten. Vers citroensap maak je per dag.'
      ]),
      [
        'Je eigen mep-lijst maken in vijf stappen',
        'Met de lege lijst uit de PDF ben je er in een kwartier.',
        {
          steps: [
            ['Loop je kaart langs', 'Welke onderdelen maak je vooraf, en welke à la minute?'],
            ['Verdeel ze over de posten', 'Elk onderdeel heeft één eigenaar.'],
            ['Weeg de portie', 'Drie borden wegen en het gemiddelde nemen is genoeg.'],
            ['Vul de aantallen in', 'Reserveringen plus wat je normaal aan walk-ins krijgt.'],
            ['Trek de restanten eraf', 'Klaarzetten min wat er nog goed is, is wat je maakt.']
          ]
        },
        {
          tip: [
            'Zet de langste klus bovenaan',
            'Een jus trekt uren, croutons zijn zo klaar. Wie van boven naar beneden werkt, begint dan vanzelf met het goede.'
          ]
        }
      ],
      [
        'Papier of digitaal?',
        'Papier werkt, zolang het aantal gasten niet verandert. Komen er om drie uur tien bij, dan reken je alles opnieuw. Digitaal pas je één getal aan.\n\nIn Savour maak je dezelfde lijst per post: je vult de couverts in, Savour rekent, en je brigade vinkt live af op de eigen telefoon. Printen op één A4 kan ook. Maken hoort bij Savour Pro, afvinken is voor iedereen in je team gratis. Zie [mep-lijsten](@feature:mep) of lees [hoe mep-lijsten in Savour werken](@post:en/blog/prep-lists-in-savour).'
      ],
      [
        'Veelgestelde vragen',
        'Kort antwoord, om snel op te zoeken.',
        {
          faq: [
            [
              'Waar staat mep voor in de keuken?',
              'Voor mise-en-place, Frans voor "op zijn plaats gezet". Het is alles wat je voorbereidt vóór de service, zodat je tijdens de service alleen nog afmaakt.'
            ],
            [
              'Hoe bereken ik hoeveel mep ik nodig heb?',
              'Vermenigvuldig de hoeveelheid per bord met het aantal borden dat je verwacht. 90 gram mousseline voor 40 borden is 3,6 kilo. Trek eraf wat er nog goed is.'
            ],
            [
              'Hoe lang van tevoren maak je mep?',
              'Dat verschilt per onderdeel. Fonds en sauzen kunnen vaak eerder, gesneden kruiden en dressings het liefst dezelfde dag. Zet een datum op elke bak en houd je aan je HACCP-plan.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Wil je een mep-lijst die zelf rekent? In de [demo](@demo) staat er een klaar om mee te spelen, zonder account.'
  },
  en: {
    slug: 'en/blog/kitchen-prep-list-template',
    title: 'Kitchen prep list template: 5 examples + free PDF',
    desc: 'Restaurant prep list examples for cold section, vegetables, meat and fish, pastry and bar, with quantities. Plus a blank prep list as a printable PDF.',
    h1: 'Kitchen prep list template: five completed examples and a blank one',
    lead: 'A good prep list doesn’t only say what has to be ready, but also how much. Here are five examples, one per section, with the sums. Take what fits.',
    brief: [
      `[Download the prep list as a PDF](${pdf('en')}): one blank list and five completed examples, each on a single A4.`,
      'The sum is always the same: quantity per plate × number of plates.',
      'One list per section, with only what has to be finished before service.'
    ],
    sections: [
      [
        'What goes on a prep list?',
        'Mise en place means everything in its place before the first ticket comes in. Five things make a list useful.',
        {
          check: [
            'The section and the day',
            'Every item under one clear name, the same as on the container',
            'How much has to be ready, in grams, litres or pieces',
            'What is still good from yesterday, so you make less',
            'A box to tick and room for who did it'
          ]
        }
      ],
      ...lists('en', [
        'The cold section has many small items. Note whether something must be washed, sliced or only marinated.',
        'Weigh the potato mousseline on the plate once. By feel you are easily twenty grams off, and over 40 plates that is 800 grams.',
        'Here you don’t use the total number of guests but what you expect per dish: 22 salmon and 18 duck.',
        'Not everyone orders dessert. This example assumes 35 out of 40 guests; check your till for your own number.',
        'A bar needs prep too. Count cocktails, not guests. Squeeze lemon juice fresh every day.'
      ]),
      [
        'Make your own prep list in five steps',
        'With the blank list from the PDF it takes about a quarter of an hour.',
        {
          steps: [
            ['Go through your menu', 'Which parts do you make ahead, and which to order?'],
            ['Divide them between sections', 'Every item has one owner.'],
            ['Weigh the portion', 'Weighing three plates and taking the average is enough.'],
            ['Fill in the numbers', 'Bookings plus your usual walk-ins.'],
            ['Subtract the leftovers', 'What must be ready minus what is still good is what you make.']
          ]
        },
        {
          tip: [
            'Put the longest job at the top',
            'A jus takes hours, croutons are done in no time. Anyone who works from top to bottom then starts with the right thing.'
          ]
        }
      ],
      [
        'Paper or digital?',
        'Paper works as long as the number of guests stays the same. If ten more book at three o’clock, you redo every sum. Digitally you change one number.\n\nIn Savour you build the same list per section: you enter the covers, Savour does the sums and your brigade ticks off live on their own phones. You can print it on one A4 too. Creating lists is part of Savour Pro, ticking off is free for everyone in your team. See [prep lists](@feature:mep) or read [how prep lists work in Savour](@post:en/blog/prep-lists-in-savour).'
      ],
      [
        'Frequently asked questions',
        'Short answers, quick to look up.',
        {
          faq: [
            [
              'What is a prep list in a restaurant?',
              'A list of everything that must be prepared before service starts, usually one per section, with the quantity for that day.'
            ],
            [
              'How do I work out how much to prep?',
              'Multiply the quantity per plate by the number of plates you expect. 90 grams of mousseline for 40 plates is 3.6 kilos. Subtract what is still good.'
            ],
            [
              'How far ahead can you prep?',
              'It depends on the item. Stocks and sauces can often be made earlier, cut herbs and dressings preferably the same day. Date every container and follow your food safety plan.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Want a prep list that does its own sums? There is one ready to play with in the [demo](@demo), no account needed.'
  },
  de: {
    slug: 'de/blog/mise-en-place-liste-vorlage',
    title: 'Mise-en-place-Liste: Vorlage mit 5 Beispielen (PDF)',
    desc: 'Mise-en-place-Liste als Vorlage: ausgefüllte Beispiele für kalte Küche, Beilagen, Fleisch und Fisch, Patisserie und Bar. Leere Liste als PDF zum Drucken.',
    h1: 'Mise-en-place-Liste: Vorlage mit fünf ausgefüllten Beispielen',
    lead: 'Eine gute Mise-en-place-Liste sagt nicht nur, was bereitstehen muss, sondern auch wie viel. Hier sind fünf Beispiele, eines pro Posten, samt Rechnung. Übernimm, was passt.',
    brief: [
      `[Vorlage als PDF herunterladen](${pdf('de')}): eine leere Liste und fünf ausgefüllte Beispiele, jeweils auf einer A4-Seite.`,
      'Die Rechnung ist immer dieselbe: Menge pro Teller × Anzahl Teller.',
      'Eine Liste pro Posten, und nur das, was vor dem Service fertig sein muss.'
    ],
    sections: [
      [
        'Was gehört auf eine Mise-en-place-Liste?',
        'Mise en place heißt: Alles steht an seinem Platz, bevor der erste Bon kommt. Fünf Dinge machen eine Liste brauchbar.',
        {
          check: [
            'Posten und Tag',
            'Jede Komponente unter einem klaren Namen, so wie er auf dem Behälter steht',
            'Wie viel bereitstehen muss, in Gramm, Liter oder Stück',
            'Was von gestern noch gut ist, dann musst du weniger machen',
            'Ein Kästchen und Platz für den Namen'
          ]
        }
      ],
      ...lists('de', [
        'Die kalte Küche hat viele kleine Komponenten. Schreib dazu, ob etwas gewaschen, geschnitten oder nur mariniert sein muss.',
        'Wieg das Kartoffelpüree einmal auf dem Teller nach. Nach Gefühl liegst du schnell zwanzig Gramm daneben, bei 40 Tellern sind das 800 Gramm.',
        'Hier zählt nicht die Gesamtzahl der Gäste, sondern was du pro Gericht erwartest: 22-mal Lachs und 18-mal Ente.',
        'Nicht jeder nimmt ein Dessert. Das Beispiel rechnet mit 35 von 40 Gästen; schau in deiner Kasse nach, was bei dir stimmt.',
        'Auch eine Bar braucht Mise en place. Zähl Cocktails, nicht Gäste. Zitronensaft presst du täglich frisch.'
      ]),
      [
        'Eigene Liste erstellen, in fünf Schritten',
        'Mit der leeren Liste aus dem PDF dauert das etwa eine Viertelstunde.',
        {
          steps: [
            ['Geh deine Karte durch', 'Was machst du vorher, was à la minute?'],
            ['Auf die Posten verteilen', 'Jede Komponente hat genau einen Verantwortlichen.'],
            ['Portion wiegen', 'Drei Teller wiegen und den Durchschnitt nehmen reicht.'],
            ['Anzahl eintragen', 'Reservierungen plus deine üblichen Laufgäste.'],
            ['Reste abziehen', 'Bedarf minus das, was noch gut ist, ergibt, was du machst.']
          ]
        },
        {
          tip: [
            'Die längste Aufgabe nach oben',
            'Eine Jus braucht Stunden, Croûtons sind schnell fertig. Wer von oben nach unten arbeitet, fängt dann automatisch richtig an.'
          ]
        }
      ],
      [
        'Papier oder digital?',
        'Papier funktioniert, solange sich die Gästezahl nicht ändert. Kommen um drei Uhr zehn dazu, rechnest du alles neu. Digital änderst du eine Zahl.\n\nIn Savour legst du dieselbe Liste pro Posten an: Du trägst die Gedecke ein, Savour rechnet, und deine Brigade hakt live am eigenen Handy ab. Drucken auf einer A4-Seite geht auch. Das Erstellen gehört zu Savour Pro, Abhaken ist für alle im Team kostenlos. Siehe [MEP-Listen](@feature:mep) oder lies, [wie MEP-Listen in Savour funktionieren](@post:en/blog/prep-lists-in-savour).'
      ],
      [
        'Häufige Fragen',
        'Kurze Antworten zum schnellen Nachschlagen.',
        {
          faq: [
            [
              'Was bedeutet Mise en place in der Küche?',
              'Französisch für „an seinen Platz gestellt“. Gemeint ist alles, was vor dem Service vorbereitet wird, damit du im Service nur noch fertigstellst.'
            ],
            [
              'Wie berechne ich die Mengen?',
              'Menge pro Teller mal erwartete Teller. 90 Gramm Püree für 40 Teller sind 3,6 Kilo. Zieh ab, was noch gut ist.'
            ],
            [
              'Wie lange im Voraus kann man vorbereiten?',
              'Das hängt von der Komponente ab. Fonds und Saucen gehen oft früher, geschnittene Kräuter und Dressings am besten am selben Tag. Schreib ein Datum auf jeden Behälter und halte dich an dein HACCP-Konzept.'
            ]
          ]
        }
      ]
    ],
    outro: 'Lieber eine Liste, die selbst rechnet? In der [Demo](@demo) steht eine zum Ausprobieren bereit, ohne Konto.'
  },
  es: {
    slug: 'es/blog/plantilla-mise-en-place',
    title: 'Lista de mise en place: plantilla y 5 ejemplos (PDF)',
    desc: 'Plantilla de mise en place con ejemplos para cuarto frío, guarniciones, carne y pescado, pastelería y barra, con cantidades. Lista en blanco en PDF gratis.',
    h1: 'Lista de mise en place: plantilla con cinco ejemplos completos',
    lead: 'Una buena lista de mise en place no solo dice qué debe estar listo, sino también cuánto. Aquí tienes cinco ejemplos, uno por partida, con el cálculo. Quédate con lo que te sirva.',
    brief: [
      `[Descarga la plantilla en PDF](${pdf('es')}): una lista en blanco y cinco ejemplos completos, cada uno en un solo A4.`,
      'La cuenta es siempre la misma: cantidad por plato × número de platos.',
      'Una lista por partida, solo con lo que debe estar acabado antes del servicio.'
    ],
    sections: [
      [
        '¿Qué lleva una lista de mise en place?',
        'Mise en place es tenerlo todo en su sitio antes de la primera comanda. Cinco cosas hacen útil una lista.',
        {
          check: [
            'La partida y el día',
            'Cada elemento con un nombre claro, igual que en el recipiente',
            'Cuánto debe estar listo, en gramos, litros o unidades',
            'Lo que aún está bien de ayer, para hacer menos',
            'Una casilla y sitio para quién lo hizo'
          ]
        }
      ],
      ...lists('es', [
        'El cuarto frío tiene muchos elementos pequeños. Anota si algo debe estar lavado, cortado o solo marinado.',
        'Pesa una vez el puré en el plato. A ojo es fácil desviarse veinte gramos, y en 40 platos son 800 gramos.',
        'Aquí no cuentas todos los comensales, sino lo que esperas por plato: 22 de salmón y 18 de pato.',
        'No todo el mundo pide postre. El ejemplo cuenta con 35 de 40 comensales; mira en tu caja cuál es tu cifra.',
        'La barra también necesita mise en place. Cuenta cócteles, no clientes. El zumo de limón, exprimido cada día.'
      ]),
      [
        'Haz tu propia lista en cinco pasos',
        'Con la lista en blanco del PDF tardas un cuarto de hora.',
        {
          steps: [
            ['Repasa tu carta', '¿Qué haces antes y qué al momento?'],
            ['Repártelo por partidas', 'Cada elemento tiene un solo responsable.'],
            ['Pesa la ración', 'Basta con pesar tres platos y hacer la media.'],
            ['Pon las cantidades', 'Reservas más los clientes sin reserva habituales.'],
            ['Resta lo que sobró', 'Lo necesario menos lo que sigue bien es lo que preparas.']
          ]
        },
        {
          tip: [
            'Lo más largo, arriba',
            'Un jugo tarda horas; los picatostes, un momento. Quien trabaja de arriba abajo empieza así por lo correcto.'
          ]
        }
      ],
      [
        '¿En papel o en digital?',
        'El papel funciona mientras no cambie el número de comensales. Si a las tres se apuntan diez más, rehaces todas las cuentas. En digital cambias una cifra.\n\nEn Savour haces la misma lista por partida: pones los comensales, Savour calcula y tu brigada marca en directo desde su móvil. También se imprime en un A4. Crear listas forma parte de Savour Pro; marcar es gratis para todo el equipo. Mira [listas MEP](@feature:mep) o lee [cómo funcionan en Savour](@post:en/blog/prep-lists-in-savour).'
      ],
      [
        'Preguntas frecuentes',
        'Respuestas cortas para consultar rápido.',
        {
          faq: [
            [
              '¿Qué significa mise en place?',
              'Es francés y quiere decir "puesto en su sitio". Es todo lo que se prepara antes del servicio, para que durante el servicio solo haya que terminar.'
            ],
            [
              '¿Cómo calculo cuánto preparar?',
              'Multiplica la cantidad por plato por los platos que esperas. 90 gramos de puré para 40 platos son 3,6 kilos. Resta lo que sigue bien.'
            ],
            [
              '¿Con cuánta antelación se prepara?',
              'Depende de cada elemento. Fondos y salsas suelen poder hacerse antes; hierbas cortadas y vinagretas, mejor el mismo día. Pon fecha en cada recipiente y sigue tu plan APPCC.'
            ]
          ]
        }
      ]
    ],
    outro: '¿Prefieres una lista que calcule sola? En la [demo](@demo) hay una lista para probar, sin cuenta.'
  },
  fr: {
    slug: 'fr/blog/modele-liste-mise-en-place',
    title: 'Liste de mise en place : modèle PDF et 5 exemples',
    desc: 'Modèle de liste de mise en place : exemples remplis pour le froid, les garnitures, viande et poisson, pâtisserie et bar. Liste vierge en PDF à imprimer.',
    h1: 'Liste de mise en place : un modèle et cinq exemples remplis',
    lead: 'Une bonne liste de mise en place ne dit pas seulement ce qui doit être prêt, mais aussi combien. Voici cinq exemples, un par poste, avec le calcul. Prends ce qui te convient.',
    brief: [
      `[Télécharge le modèle en PDF](${pdf('fr')}) : une liste vierge et cinq exemples remplis, chacun sur une page A4.`,
      'Le calcul est toujours le même : quantité par assiette × nombre d’assiettes.',
      'Une liste par poste, avec seulement ce qui doit être fini avant le service.'
    ],
    sections: [
      [
        'Que met-on sur une liste de mise en place ?',
        'La mise en place, c’est tout avoir à sa place avant le premier bon. Cinq éléments rendent une liste utile.',
        {
          check: [
            'Le poste et le jour',
            'Chaque élément sous un nom clair, le même que sur le bac',
            'La quantité à préparer, en grammes, litres ou pièces',
            'Ce qui est encore bon de la veille, pour en faire moins',
            'Une case, et de la place pour le nom'
          ]
        }
      ],
      ...lists('fr', [
        'Le froid compte beaucoup de petits éléments. Note si une chose doit être lavée, taillée ou seulement marinée.',
        'Pèse une fois la mousseline dans l’assiette. À l’œil, on se trompe vite de vingt grammes, soit 800 grammes sur 40 assiettes.',
        'Ici, on ne compte pas tous les couverts, mais ce que tu attends par plat : 22 saumons et 18 canards.',
        'Tout le monde ne prend pas de dessert. L’exemple compte 35 clients sur 40 ; regarde ta caisse pour trouver ton chiffre.',
        'Un bar a aussi sa mise en place. Compte les cocktails, pas les clients. Le jus de citron se presse chaque jour.'
      ]),
      [
        'Faire ta propre liste en cinq étapes',
        'Avec la liste vierge du PDF, il faut un quart d’heure.',
        {
          steps: [
            ['Parcours ta carte', 'Que prépares-tu à l’avance, et quoi à la minute ?'],
            ['Répartis entre les postes', 'Chaque élément a un seul responsable.'],
            ['Pèse la portion', 'Pèse trois assiettes et prends la moyenne.'],
            ['Indique les quantités', 'Les réservations, plus tes clients de passage habituels.'],
            ['Retire les restes', 'Le besoin moins ce qui est encore bon, c’est ce que tu prépares.']
          ]
        },
        {
          tip: [
            'Le plus long en haut',
            'Un jus demande des heures, des croûtons quelques minutes. Qui travaille de haut en bas commence alors par le bon bout.'
          ]
        }
      ],
      [
        'Papier ou numérique ?',
        'Le papier marche tant que le nombre de couverts ne bouge pas. Si dix personnes s’ajoutent à quinze heures, tu refais tous les calculs. En numérique, tu changes un chiffre.\n\nDans Savour, tu fais la même liste par poste : tu indiques les couverts, Savour calcule et ta brigade coche en direct sur son téléphone. L’impression sur une page A4 est possible aussi. Créer des listes fait partie de Savour Pro ; cocher est gratuit pour toute l’équipe. Voir [listes MEP](@feature:mep) ou lis [comment elles fonctionnent dans Savour](@post:en/blog/prep-lists-in-savour).'
      ],
      [
        'Questions fréquentes',
        'Des réponses courtes, faciles à retrouver.',
        {
          faq: [
            [
              'Que veut dire MEP en cuisine ?',
              'MEP est l’abréviation de mise en place : tout ce qui se prépare avant le service, pour n’avoir plus qu’à terminer pendant le service.'
            ],
            [
              'Comment calculer les quantités ?',
              'Multiplie la quantité par assiette par le nombre d’assiettes prévues. 90 grammes de mousseline pour 40 assiettes font 3,6 kilos. Retire ce qui est encore bon.'
            ],
            [
              'Combien de temps à l’avance préparer ?',
              'Cela dépend de l’élément. Fonds et sauces peuvent souvent se faire plus tôt ; herbes taillées et vinaigrettes, plutôt le jour même. Date chaque bac et suis ton plan HACCP.'
            ]
          ]
        }
      ]
    ],
    outro: 'Tu préfères une liste qui calcule toute seule ? Il y en a une à essayer dans la [démo](@demo), sans compte.'
  }
};
