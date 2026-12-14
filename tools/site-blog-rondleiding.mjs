// Blog: rondleiding door Savour, met de naam van je eigen zaak (2026-12-15), in vijf talen. Klopt met
// rondleiding/stappen.json (zeven onderwerpen, 3 tot 4 minuten) en rondleiding/speler.js (?voor=, alleen op het
// begin- en eindscherm; alleen de naam wordt als lead bewaard, api/rondleiding.js). De knop is het blok { tour: … } in tools/build-seo.mjs: een gewoon formulier
// dat de rondleiding opent, werkt dus ook zonder JavaScript op deze pagina.
// Beelden: assets/blog/rondleiding/start-<taal>.webp en stap-<taal>.webp, met een verzonnen zaaknaam.

const KEY = 'en/blog/savour-product-tour';
const shot = (name, lang, alt, caption) => ({
  shot: `/assets/blog/rondleiding/${name}-${lang}.webp`,
  alt,
  caption,
  wide: true
});

// Het vak met de knop, twee keer in het artikel.
const TOUR = {
  nl: {
    path: '/rondleiding',
    label: 'Naam van je zaak',
    placeholder: 'Restaurant Voorbeeld',
    button: 'Start mijn rondleiding',
    note: 'We bewaren alleen de naam van je zaak, zodat we weten welke zaken Savour bekijken. Geen e-mail, geen andere gegevens.'
  },
  en: {
    path: '/en/tour',
    label: 'Name of your business',
    placeholder: 'Example Restaurant',
    button: 'Start my tour',
    note: 'We only keep the name of your business, so we know which businesses look at Savour. No email, no other details.'
  },
  de: {
    path: '/de/rundgang',
    label: 'Name deines Betriebs',
    placeholder: 'Restaurant Beispiel',
    button: 'Meinen Rundgang starten',
    note: 'Wir speichern nur den Namen deines Betriebs, damit wir wissen, welche Betriebe sich Savour ansehen. Keine E-Mail, keine anderen Daten.'
  },
  es: {
    path: '/es/recorrido',
    label: 'Nombre de tu negocio',
    placeholder: 'Restaurante Ejemplo',
    button: 'Empezar mi recorrido',
    note: 'Solo guardamos el nombre de tu negocio, para saber qué negocios ven Savour. Sin correo ni otros datos.'
  },
  fr: {
    path: '/fr/visite',
    label: 'Nom de ton établissement',
    placeholder: 'Restaurant Exemple',
    button: 'Commencer ma visite',
    note: 'Nous gardons uniquement le nom de ton établissement, pour savoir quels établissements découvrent Savour. Pas d’e-mail, aucune autre donnée.'
  }
};

export const TOUR_POST = {
  id: 'rondleiding',
  date: '2026-12-15',
  rich: true,
  photo: 'blogRondleiding',
  nl: {
    slug: 'blog/rondleiding-door-savour',
    title: 'Rondleiding door Savour: klik zelf rond, met de naam van je zaak',
    desc: 'Bekijk Savour in 3 tot 4 minuten, zonder account. Vul de naam van je restaurant in en je krijgt meteen een rondleiding op naam van je zaak.',
    h1: 'Klik zelf door Savour, met een rondleiding voor jouw zaak',
    lead: 'Wil je weten of Savour bij je keuken past? Dan wil je het zien, niet erover lezen. Daarom is er nu een rondleiding waarin je zelf door Savour klikt. Vul de naam van je restaurant in en hij staat voor je klaar.',
    brief: [
      'Je klikt zelf door echte schermen van Savour. Dat duurt 3 tot 4 minuten.',
      'Je hebt geen account nodig en hoeft niets te installeren.',
      'Met de naam van je zaak erbij kun je de link ook doorsturen naar je chef of je team.'
    ],
    sections: [
      [
        'Start je eigen rondleiding',
        'Typ de naam van je restaurant, bakkerij, bar of cateringbedrijf en druk op de knop. De rondleiding opent meteen.',
        { tour: TOUR.nl },
        shot(
          'start',
          'nl',
          'Beginscherm van de rondleiding met de tekst Rondleiding voor Restaurant Voorbeeld',
          'De naam van je zaak staat op het begin- en het eindscherm.'
        )
      ],
      [
        'Zo werkt het',
        'Je ziet telkens één scherm met een korte uitleg en een plek die oplicht. Klik daarop en je gaat verder.',
        {
          steps: [
            ['Vul de naam van je zaak in', 'Of laat het vak leeg, dan krijg je de algemene rondleiding.'],
            ['Klik op wat oplicht', 'Op de telefoon tik je, op de computer kun je ook de pijltjestoetsen gebruiken.'],
            [
              'Spring naar wat jij wilt weten',
              'Via de hoofdstukken ga je meteen naar bijvoorbeeld MEP-lijsten of allergenen.'
            ],
            ['Stuur hem door', 'Kopieer het adres uit de adresbalk. Wie de link opent, ziet ook de naam van je zaak.']
          ]
        },
        shot(
          'stap',
          'nl',
          'Een stap in de rondleiding: het recept Chocolademousse met de uitleg Van 8 naar 40 personen',
          'Eén klik en Savour rekent het recept om van 8 naar 40 personen.'
        )
      ],
      [
        'Wat je te zien krijgt',
        'De rondleiding loopt langs het werk in de keuken, van het oude Word-bestand tot de geprinte versie aan de pass.',
        [
          '**Importeren:** recepten uit Word, Excel, PDF of van een handgeschreven kladje. Ontbreekt er een hoeveelheid, dan vraagt Savour het aan jou.',
          '**Terugvinden:** zoeken op naam of ingrediënt, en mappen per post.',
          '**In de keuken:** omrekenen met één klik en grote tekst in de kookmodus.',
          '**Samenwerken:** één receptenboek voor het team, met voor iedereen een eigen rol.',
          '**MEP-lijsten:** couverts invullen, hoeveelheden laten uitrekenen en afvinken.',
          '**Allergenen en foodcost:** zien in welk ingrediënt een allergeen zit, en snel een kostprijs berekenen.',
          '**Printen en delen:** op A4 of A5, of als link voor iemand zonder account.'
        ]
      ],
      [
        'Eerlijk over wat erbij hoort',
        'Je ziet schermen uit de demo van Savour, met voorbeeldrecepten. Het zijn dus niet jouw eigen recepten, en je kunt niets kapotmaken of opslaan. Hoort een onderdeel bij Savour Pro of Savour Zakelijk, dan staat dat erbij. Wat gratis is en wat niet, lees je op de [prijspagina](/savour-pro).',
        {
          tip: [
            'Liever zelf iets proberen?',
            'In de [demo](/?demo=1) kun je vrij rondkijken, een recept openen en omrekenen. Ook daarvoor heb je geen account nodig.'
          ]
        }
      ],
      [
        'Veelgestelde vragen',
        'Kort antwoord op wat je misschien nog wilt weten.',
        {
          faq: [
            ['Kost de rondleiding iets?', 'Nee. Je hebt ook geen account nodig en we vragen geen e-mailadres.'],
            [
              'Werkt het op mijn telefoon?',
              'Ja. Op de telefoon zie je de telefoonschermen van Savour, op de computer de grote schermen.'
            ],
            [
              'In welke talen is hij er?',
              'Nederlands, Engels, Duits, Spaans en Frans. Op het beginscherm wissel je van taal; de naam van je zaak blijft staan.'
            ],
            [
              'Bewaren jullie de naam die ik invul?',
              'Alleen de naam van je zaak, zodat we weten welke zaken Savour bekijken. Geen e-mail en geen andere gegevens. De naam staat ook in de link: wie die link krijgt, kan hem lezen.'
            ]
          ]
        }
      ],
      [
        'Bekijk Savour voor jouw zaak',
        'Een paar minuten is genoeg om te zien of het bij je keuken past. Heb je daarna vragen, [neem dan contact op](/contact).',
        { tour: TOUR.nl }
      ]
    ],
    outro: 'Mis je iets in de rondleiding? Laat het ons weten, dan kijken we of we het kunnen toevoegen.'
  },
  en: {
    slug: KEY,
    title: 'A tour of Savour: click through it, with your restaurant’s name',
    desc: 'See Savour in 3 to 4 minutes, no account needed. Enter the name of your restaurant and you get a tour in the name of your business straight away.',
    h1: 'Click through Savour, with a tour for your business',
    lead: 'Wondering whether Savour suits your kitchen? Then you want to see it, not read about it. That is why there is now a tour in which you click through Savour yourself. Enter the name of your restaurant and it is ready for you.',
    brief: [
      'You click through real Savour screens yourself. It takes 3 to 4 minutes.',
      'You don’t need an account and there is nothing to install.',
      'With your business’s name on it, you can also forward the link to your chef or your team.'
    ],
    sections: [
      [
        'Start your own tour',
        'Type the name of your restaurant, bakery, bar or catering company and press the button. The tour opens right away.',
        { tour: TOUR.en },
        shot(
          'start',
          'en',
          'Start screen of the tour with the text Tour for Example Restaurant',
          'Your business’s name appears on the first and the last screen.'
        )
      ],
      [
        'How it works',
        'You see one screen at a time, with a short explanation and a spot that lights up. Click it to move on.',
        {
          steps: [
            ['Enter the name of your business', 'Or leave the field empty and you get the general tour.'],
            ['Click what lights up', 'On a phone you tap; on a computer you can also use the arrow keys.'],
            [
              'Jump to what you want to know',
              'Use the chapters to go straight to prep lists or allergens, for example.'
            ],
            [
              'Forward it',
              'Copy the address from the address bar. Anyone who opens the link also sees your business’s name.'
            ]
          ]
        },
        shot(
          'stap',
          'en',
          'A step in the tour: the Chocolate mousse recipe with an explanation about scaling from 8 to 40 portions',
          'One click and Savour scales the recipe from 8 to 40 portions.'
        )
      ],
      [
        'What you will see',
        'The tour follows the work in the kitchen, from the old Word file to the printed version at the pass.',
        [
          '**Importing:** recipes from Word, Excel, PDF or a handwritten note. If an amount is missing, Savour asks you.',
          '**Finding:** search by name or ingredient, and folders for each section.',
          '**In the kitchen:** scale with one click and read large text in cooking mode.',
          '**Working together:** one recipe book for the team, with a role for everyone.',
          '**Prep lists:** enter the covers, let Savour work out the amounts and tick things off.',
          '**Allergens and food cost:** see which ingredient contains an allergen, and quickly work out a cost price.',
          '**Printing and sharing:** on A4 or A5, or as a link for someone without an account.'
        ]
      ],
      [
        'Clear about what is included',
        'You see screens from the Savour demo, with sample recipes. They are not your own recipes, and you cannot break or save anything. If something is part of Savour Pro or Savour Business, it says so. The [pricing page](/savour-pro) shows what is free and what is not.',
        {
          tip: [
            'Rather try things yourself?',
            'In the [demo](/?demo=1) you can look around freely, open a recipe and scale it. You don’t need an account for that either.'
          ]
        }
      ],
      [
        'Frequently asked questions',
        'Short answers to what you may still want to know.',
        {
          faq: [
            [
              'Does the tour cost anything?',
              'No. You don’t need an account either, and we don’t ask for an email address.'
            ],
            [
              'Does it work on my phone?',
              'Yes. On a phone you see Savour’s phone screens, on a computer the large screens.'
            ],
            [
              'Which languages is it available in?',
              'Dutch, English, German, Spanish and French. You switch language on the start screen; your business’s name stays.'
            ],
            [
              'Do you store the name I enter?',
              'Only the name of your business, so we know which businesses look at Savour. No email and no other details. The name is also in the link: anyone who receives that link can read it.'
            ]
          ]
        }
      ],
      [
        'See Savour for your business',
        'A few minutes is enough to see whether it suits your kitchen. Questions afterwards? [Get in touch](/contact).',
        { tour: TOUR.en }
      ]
    ],
    outro: 'Is something missing from the tour? Let us know and we will see if we can add it.'
  }
};

export const TOUR_POST_DE = {
  [KEY]: {
    slug: 'de/blog/rundgang-durch-savour',
    title: 'Rundgang durch Savour: selbst durchklicken, mit dem Namen deines Betriebs',
    desc: 'Sieh dir Savour in 3 bis 4 Minuten an, ohne Konto. Gib den Namen deines Restaurants ein und du bekommst sofort einen Rundgang auf den Namen deines Betriebs.',
    h1: 'Klick dich durch Savour, mit einem Rundgang für deinen Betrieb',
    lead: 'Passt Savour zu deiner Küche? Das willst du sehen und nicht nur lesen. Deshalb gibt es jetzt einen Rundgang, bei dem du dich selbst durch Savour klickst. Gib den Namen deines Restaurants ein, und er steht für dich bereit.',
    brief: [
      'Du klickst dich selbst durch echte Bildschirme von Savour. Das dauert 3 bis 4 Minuten.',
      'Du brauchst kein Konto und musst nichts installieren.',
      'Mit dem Namen deines Betriebs kannst du den Link auch an deinen Küchenchef oder dein Team weiterleiten.'
    ],
    sections: [
      [
        'Starte deinen eigenen Rundgang',
        'Gib den Namen deines Restaurants, deiner Bäckerei, deiner Bar oder deines Cateringbetriebs ein und klick auf den Button. Der Rundgang öffnet sich sofort.',
        { tour: TOUR.de },
        shot(
          'start',
          'de',
          'Startbildschirm des Rundgangs mit dem Text Rundgang für Restaurant Beispiel',
          'Der Name deines Betriebs steht auf dem ersten und dem letzten Bildschirm.'
        )
      ],
      [
        'So funktioniert es',
        'Du siehst immer einen Bildschirm mit einer kurzen Erklärung und einer Stelle, die aufleuchtet. Klick darauf, und es geht weiter.',
        {
          steps: [
            [
              'Gib den Namen deines Betriebs ein',
              'Oder lass das Feld leer, dann bekommst du den allgemeinen Rundgang.'
            ],
            [
              'Klick auf das, was aufleuchtet',
              'Auf dem Handy tippst du, am Computer kannst du auch die Pfeiltasten benutzen.'
            ],
            [
              'Spring zu dem, was dich interessiert',
              'Über die Kapitel kommst du direkt zum Beispiel zu MEP-Listen oder Allergenen.'
            ],
            [
              'Leite ihn weiter',
              'Kopiere die Adresse aus der Adressleiste. Wer den Link öffnet, sieht auch den Namen deines Betriebs.'
            ]
          ]
        },
        shot(
          'stap',
          'de',
          'Ein Schritt im Rundgang: das Rezept Mousse au Chocolat mit der Erklärung zum Umrechnen von 8 auf 40 Personen',
          'Ein Klick, und Savour rechnet das Rezept von 8 auf 40 Personen um.'
        )
      ],
      [
        'Das bekommst du zu sehen',
        'Der Rundgang folgt der Arbeit in der Küche, von der alten Word-Datei bis zum Ausdruck am Pass.',
        [
          '**Importieren:** Rezepte aus Word, Excel, PDF oder von einem handgeschriebenen Zettel. Fehlt eine Menge, fragt Savour dich.',
          '**Wiederfinden:** Suche nach Name oder Zutat, und Ordner pro Posten.',
          '**In der Küche:** Umrechnen mit einem Klick und große Schrift im Kochmodus.',
          '**Zusammenarbeiten:** ein Rezeptbuch für das Team, in dem jeder seine eigene Rolle hat.',
          '**MEP-Listen:** Gedecke eintragen, Mengen berechnen lassen und abhaken.',
          '**Allergene und Wareneinsatz:** sehen, in welcher Zutat ein Allergen steckt, und schnell einen Wareneinsatz berechnen.',
          '**Drucken und teilen:** auf A4 oder A5, oder als Link für jemanden ohne Konto.'
        ]
      ],
      [
        'Ehrlich, was dazugehört',
        'Du siehst Bildschirme aus der Demo von Savour mit Beispielrezepten. Es sind also nicht deine eigenen Rezepte, und du kannst nichts kaputt machen oder speichern. Gehört etwas zu Savour Pro oder Savour Business, steht das dabei. Was kostenlos ist und was nicht, liest du auf der [Preisseite](/savour-pro).',
        {
          tip: [
            'Lieber selbst ausprobieren?',
            'In der [Demo](/?demo=1) kannst du dich frei umsehen, ein Rezept öffnen und umrechnen. Auch dafür brauchst du kein Konto.'
          ]
        }
      ],
      [
        'Häufige Fragen',
        'Kurze Antworten auf das, was du vielleicht noch wissen möchtest.',
        {
          faq: [
            [
              'Kostet der Rundgang etwas?',
              'Nein. Du brauchst auch kein Konto, und wir fragen nicht nach einer E-Mail-Adresse.'
            ],
            [
              'Funktioniert er auf meinem Handy?',
              'Ja. Auf dem Handy siehst du die Handy-Bildschirme von Savour, am Computer die großen.'
            ],
            [
              'In welchen Sprachen gibt es ihn?',
              'Niederländisch, Englisch, Deutsch, Spanisch und Französisch. Auf dem Startbildschirm wechselst du die Sprache; der Name deines Betriebs bleibt stehen.'
            ],
            [
              'Speichert ihr den Namen, den ich eingebe?',
              'Nur den Namen deines Betriebs, damit wir wissen, welche Betriebe sich Savour ansehen. Keine E-Mail und keine anderen Daten. Der Name steht auch im Link: Wer den Link bekommt, kann ihn lesen.'
            ]
          ]
        }
      ],
      [
        'Sieh dir Savour für deinen Betrieb an',
        'Ein paar Minuten reichen, um zu sehen, ob es zu deiner Küche passt. Hast du danach Fragen? [Nimm Kontakt auf](/contact).',
        { tour: TOUR.de }
      ]
    ],
    outro: 'Fehlt dir etwas im Rundgang? Sag uns Bescheid, dann schauen wir, ob wir es ergänzen können.'
  }
};

export const TOUR_POST_ES = {
  [KEY]: {
    slug: 'es/blog/recorrido-por-savour',
    title: 'Recorrido por Savour: haz clic tú mismo, con el nombre de tu negocio',
    desc: 'Descubre Savour en 3 o 4 minutos, sin cuenta. Escribe el nombre de tu restaurante y tendrás al momento un recorrido a nombre de tu negocio.',
    h1: 'Recorre Savour tú mismo, con un recorrido para tu negocio',
    lead: '¿Quieres saber si Savour encaja en tu cocina? Entonces quieres verlo, no leer sobre ello. Por eso ahora hay un recorrido en el que tú mismo haces clic por Savour. Escribe el nombre de tu restaurante y lo tendrás listo.',
    brief: [
      'Haces clic tú mismo por pantallas reales de Savour. Dura de 3 a 4 minutos.',
      'No necesitas una cuenta ni instalar nada.',
      'Con el nombre de tu negocio, también puedes reenviar el enlace a tu chef o a tu equipo.'
    ],
    sections: [
      [
        'Empieza tu propio recorrido',
        'Escribe el nombre de tu restaurante, panadería, bar o empresa de catering y pulsa el botón. El recorrido se abre al momento.',
        { tour: TOUR.es },
        shot(
          'start',
          'es',
          'Pantalla inicial del recorrido con el texto Recorrido para Restaurante Ejemplo',
          'El nombre de tu negocio aparece en la primera y en la última pantalla.'
        )
      ],
      [
        'Así funciona',
        'Ves una pantalla cada vez, con una breve explicación y un punto que se ilumina. Haz clic en él para seguir.',
        {
          steps: [
            ['Escribe el nombre de tu negocio', 'O deja el campo vacío y verás el recorrido general.'],
            [
              'Haz clic en lo que se ilumina',
              'En el teléfono tocas la pantalla; en el ordenador también puedes usar las flechas del teclado.'
            ],
            [
              'Salta a lo que te interesa',
              'Con los capítulos vas directamente, por ejemplo, a las listas MEP o a los alérgenos.'
            ],
            [
              'Reenvíalo',
              'Copia la dirección de la barra de direcciones. Quien abra el enlace también verá el nombre de tu negocio.'
            ]
          ]
        },
        shot(
          'stap',
          'es',
          'Un paso del recorrido: la receta Mousse de chocolate con la explicación para pasar de 8 a 40 personas',
          'Un clic y Savour adapta la receta de 8 a 40 personas.'
        )
      ],
      [
        'Lo que vas a ver',
        'El recorrido sigue el trabajo en la cocina, desde el viejo archivo de Word hasta la versión impresa en el pase.',
        [
          '**Importar:** recetas de Word, Excel, PDF o de una nota escrita a mano. Si falta una cantidad, Savour te la pregunta.',
          '**Encontrar:** busca por nombre o ingrediente, y usa carpetas por partida.',
          '**En la cocina:** escala con un clic y lee en letra grande en el modo cocina.',
          '**Trabajar juntos:** un recetario para el equipo, con un rol para cada persona.',
          '**Listas MEP:** indica los cubiertos, deja que Savour calcule las cantidades y marca lo que está listo.',
          '**Alérgenos y escandallo:** mira qué ingrediente contiene un alérgeno y calcula rápido un coste.',
          '**Imprimir y compartir:** en A4 o A5, o como enlace para alguien sin cuenta.'
        ]
      ],
      [
        'Claros con lo que incluye',
        'Ves pantallas de la demo de Savour, con recetas de ejemplo. No son tus propias recetas, y no puedes estropear ni guardar nada. Si algo forma parte de Savour Pro o Savour Empresa, se indica. En la [página de precios](/savour-pro) ves qué es gratis y qué no.',
        {
          tip: [
            '¿Prefieres probarlo tú mismo?',
            'En la [demo](/?demo=1) puedes moverte con libertad, abrir una receta y escalarla. Tampoco necesitas una cuenta.'
          ]
        }
      ],
      [
        'Preguntas frecuentes',
        'Respuestas breves a lo que quizá aún quieras saber.',
        {
          faq: [
            ['¿El recorrido cuesta algo?', 'No. Tampoco necesitas una cuenta, y no te pedimos tu dirección de correo.'],
            [
              '¿Funciona en mi teléfono?',
              'Sí. En el teléfono ves las pantallas de Savour para teléfono; en el ordenador, las grandes.'
            ],
            [
              '¿En qué idiomas está?',
              'Neerlandés, inglés, alemán, español y francés. Cambias de idioma en la pantalla inicial; el nombre de tu negocio se mantiene.'
            ],
            [
              '¿Guardáis el nombre que escribo?',
              'Solo el nombre de tu negocio, para saber qué negocios ven Savour. Sin correo ni otros datos. El nombre también está en el enlace: quien lo reciba puede leerlo.'
            ]
          ]
        }
      ],
      [
        'Mira Savour para tu negocio',
        'Unos minutos bastan para ver si encaja en tu cocina. ¿Tienes preguntas después? [Ponte en contacto](/contact).',
        { tour: TOUR.es }
      ]
    ],
    outro: '¿Echas algo en falta en el recorrido? Cuéntanoslo y veremos si podemos añadirlo.'
  }
};

export const TOUR_POST_FR = {
  [KEY]: {
    slug: 'fr/blog/visite-de-savour',
    title: 'Visite de Savour : clique toi-même, avec le nom de ton établissement',
    desc: 'Découvre Savour en 3 à 4 minutes, sans compte. Saisis le nom de ton restaurant et tu obtiens aussitôt une visite au nom de ton établissement.',
    h1: 'Parcours Savour toi-même, avec une visite pour ton établissement',
    lead: 'Tu veux savoir si Savour convient à ta cuisine ? Alors tu veux le voir, pas seulement lire à son sujet. C’est pourquoi il existe maintenant une visite où tu cliques toi-même dans Savour. Saisis le nom de ton restaurant et elle est prête pour toi.',
    brief: [
      'Tu cliques toi-même dans de vrais écrans de Savour. Cela dure 3 à 4 minutes.',
      'Tu n’as pas besoin de compte et il n’y a rien à installer.',
      'Avec le nom de ton établissement, tu peux aussi transférer le lien à ton chef ou à ton équipe.'
    ],
    sections: [
      [
        'Commence ta propre visite',
        'Saisis le nom de ton restaurant, de ta boulangerie, de ton bar ou de ton entreprise de traiteur et clique sur le bouton. La visite s’ouvre aussitôt.',
        { tour: TOUR.fr },
        shot(
          'start',
          'fr',
          'Écran de départ de la visite avec le texte Visite pour Restaurant Exemple',
          'Le nom de ton établissement apparaît sur le premier et le dernier écran.'
        )
      ],
      [
        'Comment ça marche',
        'Tu vois un écran à la fois, avec une courte explication et un endroit qui s’illumine. Clique dessus pour continuer.',
        {
          steps: [
            ['Saisis le nom de ton établissement', 'Ou laisse le champ vide, et tu obtiens la visite générale.'],
            [
              'Clique sur ce qui s’illumine',
              'Sur le téléphone, tu touches l’écran ; sur l’ordinateur, tu peux aussi utiliser les flèches du clavier.'
            ],
            [
              'Va directement à ce qui t’intéresse',
              'Avec les chapitres, tu passes par exemple tout de suite aux listes MEP ou aux allergènes.'
            ],
            [
              'Transfère-la',
              'Copie l’adresse dans la barre d’adresse. La personne qui ouvre le lien voit aussi le nom de ton établissement.'
            ]
          ]
        },
        shot(
          'stap',
          'fr',
          'Une étape de la visite : la recette Mousse au chocolat avec l’explication pour passer de 8 à 40 personnes',
          'Un clic et Savour adapte la recette de 8 à 40 personnes.'
        )
      ],
      [
        'Ce que tu vas voir',
        'La visite suit le travail en cuisine, de l’ancien fichier Word à la version imprimée au passe.',
        [
          '**Importer :** des recettes depuis Word, Excel, PDF ou une note manuscrite. S’il manque une quantité, Savour te la demande.',
          '**Retrouver :** la recherche par nom ou par ingrédient, et des dossiers par poste.',
          '**En cuisine :** convertir en un clic et lire en grands caractères dans le mode cuisine.',
          '**Travailler ensemble :** un livre de recettes pour l’équipe, avec un rôle pour chacun.',
          '**Listes MEP :** indiquer les couverts, laisser Savour calculer les quantités et cocher.',
          '**Allergènes et coût matière :** voir quel ingrédient contient un allergène et calculer vite un coût.',
          '**Imprimer et partager :** en A4 ou A5, ou par un lien pour quelqu’un sans compte.'
        ]
      ],
      [
        'Clair sur ce qui est inclus',
        'Tu vois des écrans de la démo de Savour, avec des recettes d’exemple. Ce ne sont donc pas tes propres recettes, et tu ne peux rien casser ni enregistrer. Si un élément fait partie de Savour Pro ou de Savour Entreprise, c’est précisé. La [page des tarifs](/savour-pro) montre ce qui est gratuit et ce qui ne l’est pas.',
        {
          tip: [
            'Tu préfères essayer toi-même ?',
            'Dans la [démo](/?demo=1), tu peux regarder librement, ouvrir une recette et la convertir. Là non plus, tu n’as pas besoin de compte.'
          ]
        }
      ],
      [
        'Questions fréquentes',
        'Des réponses courtes à ce que tu veux peut-être encore savoir.',
        {
          faq: [
            [
              'La visite est-elle payante ?',
              'Non. Tu n’as pas non plus besoin de compte, et nous ne demandons pas d’adresse e-mail.'
            ],
            [
              'Fonctionne-t-elle sur mon téléphone ?',
              'Oui. Sur le téléphone, tu vois les écrans de Savour pour téléphone ; sur l’ordinateur, les grands écrans.'
            ],
            [
              'Dans quelles langues existe-t-elle ?',
              'Néerlandais, anglais, allemand, espagnol et français. Tu changes de langue sur l’écran de départ ; le nom de ton établissement reste affiché.'
            ],
            [
              'Enregistrez-vous le nom que je saisis ?',
              'Uniquement le nom de ton établissement, pour savoir quels établissements découvrent Savour. Pas d’e-mail ni d’autres données. Le nom figure aussi dans le lien : la personne qui le reçoit peut le lire.'
            ]
          ]
        }
      ],
      [
        'Découvre Savour pour ton établissement',
        'Quelques minutes suffisent pour voir si cela convient à ta cuisine. Des questions ensuite ? [Contacte-nous](/contact).',
        { tour: TOUR.fr }
      ]
    ],
    outro: 'Il manque quelque chose dans la visite ? Dis-le-nous, et nous verrons si nous pouvons l’ajouter.'
  }
};
