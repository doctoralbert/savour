// Blog: werkvloer-accounts (2026-12-08), in vijf talen. Klopt met js/features/shared-maps.js (werkvloerTeam,
// werkvloerRoute, createTeamMember, editMemberLogin, teamSettingsExtraHtml: mep-lijsten aan/uit, categorieën en
// omrekenknoppen per team), api/team-invite.js (lid-maken met inlognaam of e-mail, inlog wijzigen, inlognaam én
// e-mail) en js/features/recipe.js (werkvloer: niet bewerken of kopiëren, delen alleen binnen het team).
// Het voorbeeld van de ijssalon is algemeen: geen klant noemen (afspraak van de eigenaar).
// Foto's: assets/keuken/ijs-vitrine.jpg en ijs-mix.jpg (Gemini, prompts in docs/beelden-gemini.md).

const KEY = 'en/blog/shop-floor-accounts';
const mix = { shot: '/assets/keuken/ijs-mix.jpg', wide: true };

export const WERKVLOER_POST = {
  id: 'werkvloer',
  date: '2026-12-08',
  rich: true,
  photo: 'ijsVitrine',
  nl: {
    slug: 'blog/werkvloer-accounts',
    title: 'Werkvloer-accounts: je medewerkers zien precies de recepten die jij kiest',
    desc: 'Maak zelf accounts voor je medewerkers, zonder e-mailadres als dat makkelijker is. Ze zien alleen de recepten die jij klaarzet, kunnen omrekenen en printen, maar niets veranderen. Ingericht naar de wensen van je zaak.',
    h1: 'Werkvloer-accounts: de recepten van je zaak, zonder gedoe',
    lead: 'Niet iedereen in je zaak hoeft een eigen receptenboek. De meeste medewerkers willen één ding: het juiste recept, snel, in de versie die jij hebt goedgekeurd. Daarvoor is het werkvloer-account.',
    brief: [
      'Je maakt het account zelf aan, met een inlognaam of een e-mailadres. De medewerker hoeft niets in te stellen.',
      'De medewerker ziet alleen de recepten die jij in het keukenteam zet, en kan ze niet veranderen.',
      'Jij richt het in voor jouw zaak: eigen categorieën, mappen en omrekenknoppen, bijvoorbeeld in de batchgroottes die je altijd draait.'
    ],
    sections: [
      [
        'Wat is een werkvloer-account?',
        'Een werkvloer-account maak je als eigenaar van een keukenteam zelf aan voor een medewerker. Logt die in, dan opent Savour meteen in de recepten van jouw zaak. Er is geen eigen receptenboek, er zijn geen abonnementen en geen instellingen om in te verdwalen. Het menu ziet eruit zoals gewoon Savour: Recepten met de mappen, Mep-lijsten en Keukenteams. Alles daarin is van de zaak.'
      ],
      [
        'Jij bepaalt wat er te zien is',
        'De medewerker ziet alleen de recepten die jij in het keukenteam zet. Een seizoensrecept zet je erbij als het seizoen begint en haal je eruit als het voorbij is. Je deelt alles in met je eigen categorieën, en een recept mag in meer categorieën tegelijk staan. Mappen gebruik je voor wat bij elkaar hoort, zoals een menu of een vitrine. Gebruik je mep-lijsten? Dan zet je ze aan voor het team, en anders blijven ze uit beeld.',
        {
          tip: [
            'Eén versie voor iedereen',
            'Pas je een recept aan, dan werkt iedereen op de werkvloer meteen met de nieuwe versie. Er zwerven geen oude prints of foto’s in de groepsapp meer rond.'
          ]
        }
      ],
      [
        'Kijken, omrekenen en printen, niet veranderen',
        'Op de werkvloer kan een medewerker een recept openen, omrekenen, printen en in de kookmodus met grote letters aan de werkbank lezen. Een recept doorsturen naar een collega kan ook: die link opent alleen voor wie in het keukenteam zit. Bewerken, verwijderen of kopiëren kan niet. Wat jij hebt vastgelegd, blijft precies zo staan.'
      ],
      [
        'Ingericht op jouw manier',
        'Elke zaak werkt anders, en dat zie je terug in de instellingen van het keukenteam. Neem de omrekenknoppen: de snelknoppen bij elk recept. Standaard rekent Savour met factoren zoals 2× of 3×. Een ijssalon draait zijn basismix liever in vaste batches voor de batchvriezer, bijvoorbeeld 5 kg en 10 kg. Zet die hoeveelheden als knop, dan rekent een medewerker elk recept met één tik om naar de batch van vandaag. Hetzelfde geldt voor een bakkerij met vaste deegmaten of een keuken die altijd in liters saus werkt.',
        {
          ...mix,
          alt: 'Een basismix voor ijs in een mengkom met een staafmixer',
          caption: 'Eén tik op 10 kg en het hele recept rekent mee.'
        },
        {
          tip: [
            'Factor of hoeveelheid',
            'Een knop kan een factor zijn (2×) of een hoeveelheid (4 kg). Een hoeveelheid werkt bij recepten met een opbrengst in gram of liter.'
          ]
        }
      ],
      [
        'Inloggen zonder e-mailadres',
        'Niet iedere medewerker wil een werkmail, en een vakantiekracht heeft er vaak geen. Daarom kan een werkvloer-account ook met alleen een inlognaam, zoals "lisa.vitrine". Jij kiest het wachtwoord en geeft het door. Heeft de medewerker later toch een e-mailadres, vul het dan in: daarna werken de inlognaam en het e-mailadres allebei, en kan de medewerker zelf een nieuw wachtwoord aanvragen. De naam, het wachtwoord en de inlognaam pas je als eigenaar zelf aan.',
        {
          steps: [
            ['Open je keukenteam', 'Kies Brigade.'],
            ['Medewerker aanmaken', 'Vul de naam in en kies een inlognaam of een e-mailadres.'],
            ['Kies Werkvloer', 'Bij "Wat ziet de medewerker?": alleen de recepten van je zaak.'],
            [
              'Geef het door',
              'Savour laat de inlognaam zien. Met een e-mailadres krijgt de medewerker een mail om zelf een wachtwoord te kiezen, als jij er geen invulde.'
            ]
          ]
        }
      ],
      [
        'Wat kost het?',
        'Werkvloer-accounts horen bij een jaarabonnement [Savour Zakelijk](/savour-pro) 5, 10 of 25. Alleen Savour Pro is daarvoor niet genoeg. Een medewerker op de werkvloer heeft geen eigen abonnement nodig. Stopt je abonnement, dan gaat het keukenteam op slot en blijft alles bewaard. Alles over de functie staat op [Werkvloer-accounts](/werkvloer-accounts).'
      ],
      [
        'We richten het graag samen met je in',
        'Een werkvloer werkt pas echt als alles vanaf de eerste dag klopt. Daar zijn we nooit te beroerd voor: we kijken persoonlijk mee tot alles van A tot Z goed staat, van het overzetten van je recepten tot de categorieën, de mappen, de omrekenknoppen en de accounts van jouw zaak. Dat persoonlijke inrichten hoort bij de [import service](/recepten-laten-inladen); de eerste 5 keukens laden we gratis in. [Neem contact op](/contact) als je eerst wilt overleggen. Meer over werken met je team lees je op [Recepten delen](/recepten-delen) en [Voor ijsmakers](/voor-ijsmakers).'
      ]
    ],
    outro:
      'Deze uitleg beschrijft het werkvloer-account zoals het nu live staat. Mis je iets voor jouw zaak? Laat het ons weten.'
  },
  en: {
    slug: KEY,
    title: 'Shop floor accounts: your staff see exactly the recipes you choose',
    desc: 'Create accounts for your staff yourself, without an email address if that is easier. They only see the recipes you put out, can scale and print them, but cannot change anything. Set up the way your business works.',
    h1: 'Shop floor accounts: your recipes, without the hassle',
    lead: 'Not everyone in your business needs their own recipe book. Most staff want one thing: the right recipe, quickly, in the version you approved. That is what the shop floor account is for.',
    brief: [
      'You create the account yourself, with a username or an email address. Your staff member does not have to set anything up.',
      'They only see the recipes you put in the kitchen team, and they cannot change them.',
      'You set it up for your business: your own categories, folders and scaling buttons, for example in the batch sizes you always run.'
    ],
    sections: [
      [
        'What is a shop floor account?',
        'As the owner of a kitchen team, you create a shop floor account for a staff member yourself. When they sign in, Savour opens straight in your business’s recipes. There is no personal recipe book, no subscriptions and no settings to get lost in. The menu looks like regular Savour: Recipes with the folders, Prep lists and Kitchen teams. Everything in it belongs to the business.'
      ],
      [
        'You decide what can be seen',
        'Your staff only see the recipes you put in the kitchen team. Add a seasonal recipe when the season starts and remove it when it is over. Organise everything with your own categories; a recipe can sit in several categories at once. Use folders for things that belong together, such as a menu or a display counter. Using prep lists? Switch them on for the team, or keep them out of sight.',
        {
          tip: [
            'One version for everyone',
            'When you change a recipe, everyone on the shop floor works from the new version straight away. No more old printouts or photos in the group chat.'
          ]
        }
      ],
      [
        'View, scale and print, not change',
        'On the shop floor, a staff member can open a recipe, scale it, print it and read it in large text in cook mode at the bench. They can also send a recipe to a colleague: that link only opens for people in the kitchen team. Editing, deleting or copying is not possible. What you set down stays exactly as it is.'
      ],
      [
        'Set up your way',
        'Every business works differently, and the kitchen team settings reflect that. Take the scaling buttons, the quick buttons on every recipe. By default Savour uses factors such as 2× or 3×. An ice cream parlour would rather run its base mix in fixed batches for the batch freezer, for example 5 kg and 10 kg. Set those amounts as buttons and staff scale any recipe to today’s batch with one tap. The same goes for a bakery with fixed dough sizes or a kitchen that always works in litres of sauce.',
        {
          ...mix,
          alt: 'An ice cream base mix in a mixing bowl with a stick blender',
          caption: 'One tap on 10 kg and the whole recipe follows.'
        },
        {
          tip: [
            'Factor or amount',
            'A button can be a factor (2×) or an amount (4 kg). An amount works for recipes with a yield in grams or litres.'
          ]
        }
      ],
      [
        'Sign in without an email address',
        'Not every staff member wants a work email, and seasonal staff often do not have one. That is why a shop floor account can also use just a username, such as "lisa.counter". You choose the password and pass it on. If the staff member gets an email address later, add it: from then on both the username and the email address work, and they can request a new password themselves. As the owner, you can change the name, password and username yourself.',
        {
          steps: [
            ['Open your kitchen team', 'Choose Brigade.'],
            ['Create staff member', 'Enter the name and choose a username or an email address.'],
            ['Choose Shop floor', 'Under "What does the staff member see?": only your business’s recipes.'],
            [
              'Pass it on',
              'Savour shows the username. With an email address, the staff member gets an email to choose a password, unless you entered one.'
            ]
          ]
        }
      ],
      [
        'What does it cost?',
        'Shop floor accounts come with a yearly [Savour Business](/en/pro) 5, 10 or 25 plan. Savour Pro alone is not enough for them. A staff member on the shop floor does not need a subscription of their own. If your plan stops, the kitchen team is locked and everything is kept. Everything about the feature is on [Shop floor accounts](/en/shop-floor-accounts).'
      ],
      [
        'We are happy to set it up with you',
        'A shop floor only really works when everything is right from day one. We never mind going the extra mile: we personally check with you until everything is right from A to Z, from moving your recipes to the categories, folders, scaling buttons and accounts of your business. That personal setup is part of the [import service](/en/recipe-import-service); the first 5 kitchens are imported for free. [Get in touch](/en/contact) if you would like to talk it through first. Read more about working with your team on [Share recipes](/en/share-recipes) and [For ice cream makers](/en/for-ice-cream-makers).'
      ]
    ],
    outro: 'This explains the shop floor account as it is live now. Missing something for your business? Let us know.'
  }
};

export const WERKVLOER_POST_DE = {
  [KEY]: {
    slug: 'de/blog/mitarbeiterkonten',
    title: 'Mitarbeiterkonten: dein Team sieht genau die Rezepte, die du auswählst',
    desc: 'Lege Konten für deine Mitarbeiter selbst an, auch ohne E-Mail-Adresse. Sie sehen nur die Rezepte, die du bereitstellst, können umrechnen und drucken, aber nichts ändern. Eingerichtet so, wie dein Betrieb arbeitet.',
    h1: 'Mitarbeiterkonten: die Rezepte deines Betriebs, ohne Aufwand',
    lead: 'Nicht jeder in deinem Betrieb braucht ein eigenes Rezeptbuch. Die meisten Mitarbeiter wollen nur eines: das richtige Rezept, schnell, in der Version, die du freigegeben hast. Dafür gibt es das Mitarbeiterkonto für den Arbeitsplatz.',
    brief: [
      'Du legst das Konto selbst an, mit einem Benutzernamen oder einer E-Mail-Adresse. Der Mitarbeiter muss nichts einrichten.',
      'Er sieht nur die Rezepte, die du ins Küchenteam stellst, und kann sie nicht ändern.',
      'Du richtest es für deinen Betrieb ein: eigene Kategorien, Ordner und Umrechnungstasten, zum Beispiel in den Chargengrößen, die du immer produzierst.'
    ],
    sections: [
      [
        'Was ist ein Mitarbeiterkonto?',
        'Als Inhaber eines Küchenteams legst du ein Mitarbeiterkonto selbst an. Meldet sich der Mitarbeiter an, öffnet Savour direkt die Rezepte deines Betriebs. Es gibt kein eigenes Rezeptbuch, keine Abos und keine Einstellungen, in denen man sich verliert. Das Menü sieht aus wie das normale Savour: Rezepte mit den Ordnern, MEP-Listen und Küchenteams. Alles darin gehört dem Betrieb.'
      ],
      [
        'Du bestimmst, was zu sehen ist',
        'Der Mitarbeiter sieht nur die Rezepte, die du ins Küchenteam stellst. Ein Saisonrezept nimmst du zu Saisonbeginn auf und danach wieder heraus. Du ordnest alles mit deinen eigenen Kategorien; ein Rezept kann in mehreren Kategorien zugleich stehen. Ordner nutzt du für Zusammengehöriges, etwa eine Karte oder eine Vitrine. Arbeitest du mit MEP-Listen? Dann schaltest du sie fürs Team ein, sonst bleiben sie unsichtbar.',
        {
          tip: [
            'Eine Version für alle',
            'Änderst du ein Rezept, arbeiten alle am Arbeitsplatz sofort mit der neuen Version. Keine alten Ausdrucke oder Fotos im Gruppenchat mehr.'
          ]
        }
      ],
      [
        'Ansehen, umrechnen und drucken, nicht ändern',
        'Am Arbeitsplatz kann ein Mitarbeiter ein Rezept öffnen, umrechnen, drucken und im Kochmodus mit großer Schrift an der Arbeitsfläche lesen. Ein Rezept an einen Kollegen schicken geht auch: Der Link öffnet sich nur für Mitglieder des Küchenteams. Bearbeiten, löschen oder kopieren geht nicht. Was du festgelegt hast, bleibt genau so.'
      ],
      [
        'Eingerichtet auf deine Art',
        'Jeder Betrieb arbeitet anders, und das zeigen die Einstellungen des Küchenteams. Nimm die Umrechnungstasten, die Schnelltasten bei jedem Rezept. Standardmäßig rechnet Savour mit Faktoren wie 2× oder 3×. Eine Eisdiele produziert ihren Basismix lieber in festen Chargen für die Eismaschine, zum Beispiel 5 kg und 10 kg. Lege diese Mengen als Tasten an, und deine Mitarbeiter rechnen jedes Rezept mit einem Tipp auf die heutige Charge um. Dasselbe gilt für eine Bäckerei mit festen Teigmengen oder eine Küche, die Saucen immer in Litern ansetzt.',
        {
          ...mix,
          alt: 'Ein Eis-Basismix in einer Rührschüssel mit Stabmixer',
          caption: 'Ein Tipp auf 10 kg, und das ganze Rezept rechnet mit.'
        },
        {
          tip: [
            'Faktor oder Menge',
            'Eine Taste kann ein Faktor sein (2×) oder eine Menge (4 kg). Eine Menge funktioniert bei Rezepten mit einer Ausbeute in Gramm oder Liter.'
          ]
        }
      ],
      [
        'Anmelden ohne E-Mail-Adresse',
        'Nicht jeder Mitarbeiter möchte eine dienstliche E-Mail, und Aushilfen haben oft keine. Darum geht ein Mitarbeiterkonto auch nur mit einem Benutzernamen, etwa „lisa.vitrine“. Du wählst das Passwort und gibst es weiter. Bekommt der Mitarbeiter später doch eine E-Mail-Adresse, trägst du sie ein: Danach funktionieren Benutzername und E-Mail-Adresse beide, und er kann selbst ein neues Passwort anfordern. Name, Passwort und Benutzername änderst du als Inhaber selbst.',
        {
          steps: [
            ['Öffne dein Küchenteam', 'Wähle Brigade.'],
            ['Mitarbeiter anlegen', 'Gib den Namen ein und wähle einen Benutzernamen oder eine E-Mail-Adresse.'],
            ['Wähle Arbeitsplatz', 'Bei „Was sieht der Mitarbeiter?“: nur die Rezepte deines Betriebs.'],
            [
              'Weitergeben',
              'Savour zeigt den Benutzernamen. Mit E-Mail-Adresse bekommt der Mitarbeiter eine Mail, um selbst ein Passwort zu wählen, falls du keines eingetragen hast.'
            ]
          ]
        }
      ],
      [
        'Was kostet es?',
        'Mitarbeiterkonten gehören zu einem Jahres-Abo [Savour Business](/de/preise) 5, 10 oder 25. Savour Pro allein reicht dafür nicht. Ein Mitarbeiter am Arbeitsplatz braucht kein eigenes Abo. Endet dein Abo, wird das Küchenteam gesperrt und alles bleibt gespeichert. Alles über die Funktion steht unter [Mitarbeiterkonten](/de/mitarbeiterkonten).'
      ],
      [
        'Wir richten es gern mit dir ein',
        'Ein Arbeitsplatz funktioniert erst richtig, wenn vom ersten Tag an alles stimmt. Dafür ist uns kein Aufwand zu groß: Wir schauen persönlich mit dir, bis alles von A bis Z passt, von der Übernahme deiner Rezepte bis zu den Kategorien, Ordnern, Umrechnungstasten und Konten deines Betriebs. Dieses persönliche Einrichten gehört zum [Import-Service](/de/rezepte-einpflegen-lassen); die ersten 5 Küchen pflegen wir kostenlos ein. [Nimm Kontakt auf](/de/kontakt), wenn du es erst besprechen willst. Mehr zur Arbeit mit deinem Team liest du unter [Rezepte teilen](/de/rezepte-teilen) und [Für Eismacher](/de/fuer-eismacher).'
      ]
    ],
    outro:
      'Diese Erklärung beschreibt das Mitarbeiterkonto so, wie es jetzt live ist. Fehlt dir etwas für deinen Betrieb? Sag uns Bescheid.'
  }
};

export const WERKVLOER_POST_ES = {
  [KEY]: {
    slug: 'es/blog/cuentas-de-personal',
    title: 'Cuentas de personal: tu equipo ve exactamente las recetas que tú eliges',
    desc: 'Crea tú mismo las cuentas de tu personal, también sin correo electrónico. Solo ven las recetas que preparas para ellos, pueden escalarlas e imprimirlas, pero no cambiar nada. Configurado según tu negocio.',
    h1: 'Cuentas de personal: las recetas de tu negocio, sin complicaciones',
    lead: 'No todo el mundo en tu negocio necesita su propio recetario. La mayoría del personal quiere una cosa: la receta correcta, rápido, en la versión que tú aprobaste. Para eso está la cuenta de personal.',
    brief: [
      'Creas la cuenta tú mismo, con un nombre de usuario o un correo electrónico. El empleado no tiene que configurar nada.',
      'Solo ve las recetas que pones en el equipo de cocina, y no puede cambiarlas.',
      'Lo configuras para tu negocio: tus propias categorías, carpetas y botones de escalado, por ejemplo en los tamaños de lote que siempre produces.'
    ],
    sections: [
      [
        '¿Qué es una cuenta de personal?',
        'Como propietario de un equipo de cocina, creas tú mismo una cuenta de personal para un empleado. Al iniciar sesión, Savour se abre directamente en las recetas de tu negocio. No hay recetario propio, ni suscripciones, ni ajustes en los que perderse. El menú es como el de Savour normal: Recetas con las carpetas, Listas MEP y Equipos de cocina. Todo pertenece al negocio.'
      ],
      [
        'Tú decides qué se ve',
        'El empleado solo ve las recetas que pones en el equipo de cocina. Añades una receta de temporada cuando empieza y la quitas cuando termina. Lo ordenas todo con tus propias categorías; una receta puede estar en varias categorías a la vez. Las carpetas sirven para lo que va junto, como una carta o una vitrina. ¿Usas listas MEP? Actívalas para el equipo; si no, quedan fuera de la vista.',
        {
          tip: [
            'Una versión para todos',
            'Si cambias una receta, todo el personal trabaja al instante con la nueva versión. Se acabaron las copias impresas antiguas y las fotos en el chat del grupo.'
          ]
        }
      ],
      [
        'Ver, escalar e imprimir, no cambiar',
        'El empleado puede abrir una receta, escalarla, imprimirla y leerla con letra grande en el modo cocina, junto a la mesa de trabajo. También puede enviar una receta a un compañero: ese enlace solo se abre para quien está en el equipo de cocina. No puede editar, borrar ni copiar. Lo que tú estableces queda exactamente así.'
      ],
      [
        'Configurado a tu manera',
        'Cada negocio trabaja de forma distinta, y eso se refleja en los ajustes del equipo de cocina. Por ejemplo, los botones de escalado, los botones rápidos de cada receta. Por defecto, Savour usa factores como 2× o 3×. Una heladería prefiere producir su mezcla base en lotes fijos para la mantecadora, por ejemplo 5 kg y 10 kg. Pon esas cantidades como botones y tu personal escala cualquier receta al lote de hoy con un toque. Lo mismo vale para una panadería con tamaños de masa fijos o una cocina que siempre trabaja con litros de salsa.',
        {
          ...mix,
          alt: 'Una mezcla base para helado en un bol con batidora de mano',
          caption: 'Un toque en 10 kg y toda la receta se ajusta.'
        },
        {
          tip: [
            'Factor o cantidad',
            'Un botón puede ser un factor (2×) o una cantidad (4 kg). Una cantidad funciona en recetas con un rendimiento en gramos o litros.'
          ]
        }
      ],
      [
        'Iniciar sesión sin correo electrónico',
        'No todos los empleados quieren un correo de trabajo, y el personal de temporada a menudo no tiene. Por eso una cuenta de personal también funciona solo con un nombre de usuario, como «lisa.vitrina». Tú eliges la contraseña y se la das. Si más adelante el empleado tiene correo, lo añades: a partir de entonces funcionan tanto el nombre de usuario como el correo, y puede pedir él mismo una contraseña nueva. Como propietario, cambias tú mismo el nombre, la contraseña y el nombre de usuario.',
        {
          steps: [
            ['Abre tu equipo de cocina', 'Elige Brigada.'],
            ['Crear empleado', 'Escribe el nombre y elige un nombre de usuario o un correo.'],
            ['Elige Planta', 'En «¿Qué ve el empleado?»: solo las recetas de tu negocio.'],
            [
              'Compártelo',
              'Savour muestra el nombre de usuario. Con correo, el empleado recibe un mensaje para elegir su contraseña, si tú no pusiste ninguna.'
            ]
          ]
        }
      ],
      [
        '¿Cuánto cuesta?',
        'Las cuentas de personal van con un plan anual [Savour Empresa](/es/precios) 5, 10 o 25. Solo Savour Pro no basta para ellas. Un empleado en planta no necesita suscripción propia. Si tu plan termina, el equipo de cocina se bloquea y todo se conserva. Todo sobre la función está en [Cuentas de personal](/es/cuentas-de-personal).'
      ],
      [
        'Lo configuramos contigo encantados',
        'Una cuenta de personal solo funciona de verdad cuando todo está bien desde el primer día. Para eso no nos importa el esfuerzo: lo revisamos personalmente contigo hasta que todo esté bien de la A a la Z, desde pasar tus recetas hasta las categorías, carpetas, botones de escalado y cuentas de tu negocio. Esa configuración personal forma parte del [servicio de importación](/es/servicio-de-carga-de-recetas); las primeras 5 cocinas las cargamos gratis. [Ponte en contacto](/es/contacto) si prefieres hablarlo antes. Más sobre trabajar en equipo en [Compartir recetas](/es/compartir-recetas) y [Para heladeros](/es/para-heladeros).'
      ]
    ],
    outro:
      'Esta explicación describe la cuenta de personal tal como está ahora. ¿Te falta algo para tu negocio? Cuéntanoslo.'
  }
};

export const WERKVLOER_POST_FR = {
  [KEY]: {
    slug: 'fr/blog/comptes-du-personnel',
    title: 'Comptes du personnel : ton équipe voit exactement les recettes que tu choisis',
    desc: 'Crée toi-même les comptes de ton personnel, même sans adresse e-mail. Ils ne voient que les recettes que tu mets à disposition, peuvent les convertir et les imprimer, mais rien modifier. Configuré selon ton établissement.',
    h1: 'Comptes du personnel : les recettes de ton établissement, sans complications',
    lead: 'Tout le monde dans ton établissement n’a pas besoin de son propre livre de recettes. La plupart du personnel veut une chose : la bonne recette, vite, dans la version que tu as validée. C’est à cela que sert le compte Atelier.',
    brief: [
      'Tu crées le compte toi-même, avec un nom d’utilisateur ou une adresse e-mail. Le collaborateur n’a rien à configurer.',
      'Il ne voit que les recettes que tu mets dans l’équipe de cuisine, et ne peut pas les modifier.',
      'Tu le configures pour ton établissement : tes catégories, tes dossiers et tes boutons de conversion, par exemple dans les tailles de lot que tu produis toujours.'
    ],
    sections: [
      [
        'Qu’est-ce qu’un compte du personnel ?',
        'En tant que propriétaire d’une équipe de cuisine, tu crées toi-même un compte Atelier pour un collaborateur. À la connexion, Savour s’ouvre directement sur les recettes de ton établissement. Pas de livre de recettes personnel, pas d’abonnement, pas de réglages où se perdre. Le menu ressemble au Savour habituel : Recettes avec les dossiers, Listes MEP et Équipes de cuisine. Tout appartient à l’établissement.'
      ],
      [
        'Tu décides de ce qui est visible',
        'Le collaborateur ne voit que les recettes que tu mets dans l’équipe de cuisine. Tu ajoutes une recette de saison quand elle commence et tu la retires quand elle se termine. Tu classes tout avec tes propres catégories ; une recette peut figurer dans plusieurs catégories à la fois. Les dossiers servent à regrouper, comme une carte ou une vitrine. Tu utilises les listes MEP ? Active-les pour l’équipe, sinon elles restent masquées.',
        {
          tip: [
            'Une seule version pour tous',
            'Quand tu modifies une recette, tout le personnel travaille aussitôt avec la nouvelle version. Fini les vieilles impressions et les photos dans le groupe de discussion.'
          ]
        }
      ],
      [
        'Consulter, convertir et imprimer, sans modifier',
        'Le collaborateur peut ouvrir une recette, la convertir, l’imprimer et la lire en grands caractères en mode cuisine, au plan de travail. Il peut aussi envoyer une recette à un collègue : ce lien ne s’ouvre que pour les membres de l’équipe de cuisine. Modifier, supprimer ou copier est impossible. Ce que tu as fixé reste exactement ainsi.'
      ],
      [
        'Configuré à ta façon',
        'Chaque établissement travaille différemment, et les réglages de l’équipe de cuisine le reflètent. Prends les boutons de conversion, les raccourcis sur chaque recette. Par défaut, Savour utilise des facteurs comme 2× ou 3×. Un glacier préfère produire son mix de base en lots fixes pour la turbine, par exemple 5 kg et 10 kg. Définis ces quantités comme boutons et ton personnel convertit chaque recette au lot du jour d’un seul geste. Il en va de même pour une boulangerie aux pâtes de taille fixe ou une cuisine qui travaille toujours en litres de sauce.',
        {
          ...mix,
          alt: 'Un mix de base pour glace dans un bol avec un mixeur plongeant',
          caption: 'Un geste sur 10 kg et toute la recette suit.'
        },
        {
          tip: [
            'Facteur ou quantité',
            'Un bouton peut être un facteur (2×) ou une quantité (4 kg). Une quantité fonctionne pour les recettes avec un rendement en grammes ou en litres.'
          ]
        }
      ],
      [
        'Se connecter sans adresse e-mail',
        'Tous les collaborateurs ne veulent pas d’adresse e-mail professionnelle, et les saisonniers n’en ont souvent pas. C’est pourquoi un compte Atelier fonctionne aussi avec un simple nom d’utilisateur, comme « lisa.vitrine ». Tu choisis le mot de passe et tu le transmets. Si le collaborateur a plus tard une adresse e-mail, ajoute-la : le nom d’utilisateur et l’adresse e-mail fonctionnent alors tous les deux, et il peut demander lui-même un nouveau mot de passe. En tant que propriétaire, tu modifies toi-même le nom, le mot de passe et le nom d’utilisateur.',
        {
          steps: [
            ['Ouvre ton équipe de cuisine', 'Choisis Brigade.'],
            ['Créer un employé', 'Saisis le nom et choisis un nom d’utilisateur ou une adresse e-mail.'],
            ['Choisis Atelier', 'Sous « Que voit l’employé ? » : uniquement les recettes de ton établissement.'],
            [
              'Transmets-le',
              'Savour affiche le nom d’utilisateur. Avec une adresse e-mail, le collaborateur reçoit un e-mail pour choisir son mot de passe, si tu n’en as pas saisi.'
            ]
          ]
        }
      ],
      [
        'Combien ça coûte ?',
        'Les comptes du personnel font partie d’un abonnement annuel [Savour Entreprise](/fr/tarifs) 5, 10 ou 25. Savour Pro seul ne suffit pas. Un collaborateur en atelier n’a pas besoin de son propre abonnement. Si ton abonnement s’arrête, l’équipe de cuisine est verrouillée et tout est conservé. Tout sur la fonction se trouve sur [Comptes du personnel](/fr/comptes-du-personnel).'
      ],
      [
        'On le configure volontiers avec toi',
        'Un compte du personnel ne fonctionne vraiment que si tout est juste dès le premier jour. Pour cela, aucun effort ne nous coûte : on vérifie personnellement avec toi jusqu’à ce que tout soit parfait de A à Z, du transfert de tes recettes aux catégories, dossiers, boutons de conversion et comptes de ton établissement. Cette configuration personnelle fait partie du [service d’importation](/fr/service-importation-recettes) ; nous chargeons gratuitement les 5 premières cuisines. [Contacte-nous](/fr/contact) si tu veux d’abord en parler. Pour en savoir plus sur le travail en équipe : [Partager des recettes](/fr/partager-recettes) et [Pour les glaciers](/fr/pour-glaciers).'
      ]
    ],
    outro:
      'Cette explication décrit le compte du personnel tel qu’il est en ligne aujourd’hui. Il te manque quelque chose ? Dis-le-nous.'
  }
};
