// Functiepagina "Werkvloer-accounts" (2026-12-08), in vijf talen. tools/build-seo.mjs zet hem tussen de functies,
// na "Mep-lijsten". Alles wat hier staat, klopt met js/features/shared-maps.js (werkvloerTeam, Bekijk als medewerker,
// teaminstellingen), api/team-invite.js (medewerker aanmaken, inlognaam, alleen met een jaarabonnement Savour
// Zakelijk) en supabase/2026-12-08-werkvloer-alleen-zakelijk-jaar.sql. Inrichten door ons = de import service.
// WERKVLOER_FEATURE[lang]: de pagina; WERKVLOER_FEATURE_RICH[lang]: voordelen, schermen uit de demo en vragen.
// Beelden: assets/app/[licht/]werkvloer-telefoon-<taal>.jpg en werkvloer-bureau-<taal>.jpg, uit de demo
// (Keukenteams → Bekijk als medewerker).

const shot = (name, alt, title, text) => ({ shot: `/assets/app/${name}-{lang}.jpg`, alt, title, text });

export const WERKVLOER_FEATURE = {
  nl: {
    slug: 'werkvloer-accounts',
    menu: 'Werkvloer-accounts',
    short: 'Accounts voor je personeel: alleen de recepten van de zaak, alleen lezen, ook zonder e-mailadres.',
    title: 'Werkvloer-accounts: receptenboek voor je personeel, alleen lezen | Savour',
    desc: 'Maak zelf accounts voor je medewerkers, ook met alleen een inlognaam. Ze zien alleen de recepten die jij kiest, kunnen omrekenen en printen, maar niets veranderen. Bij Savour Zakelijk per jaar.',
    h1: 'Werkvloer-accounts voor je personeel',
    lead: 'Je medewerkers hebben geen eigen receptenboek nodig. Ze hebben de juiste recepten nodig, in de versie die jij hebt goedgekeurd, zonder dat er per ongeluk iets verandert. Daarvoor is het werkvloer-account.',
    sections: [
      [
        'Wat een werkvloer-account is',
        'Een werkvloer-account is een account voor een medewerker dat jij als eigenaar van een keukenteam zelf aanmaakt. Na het inloggen opent Savour meteen in de recepten van je zaak. Geen eigen bibliotheek, geen abonnement, geen instellingen om in te verdwalen. Het menu is hetzelfde als in gewoon Savour: Recepten met de mappen, Mep-lijsten en Keukenteams. Alles is van de zaak.'
      ],
      [
        'Alleen de recepten die jij kiest',
        'Een medewerker ziet alleen de recepten die jij in het keukenteam zet. Een seizoensrecept zet je erin als het seizoen begint en haal je eruit als het voorbij is. Met je eigen categorieën en mappen staat alles zoals jouw zaak werkt: per post, per vitrine, per menu. Gebruik je mep-lijsten, dan zet je die aan voor het team.'
      ],
      [
        'Alleen lezen: bekijken, omrekenen en printen',
        'Een medewerker kan een recept openen, omrekenen, printen en in de kookmodus met grote letters lezen aan de werkbank. Bewerken, verwijderen of kopiëren kan niet. Wat jij hebt vastgelegd, blijft precies zo. Pas jij een recept aan, dan werkt iedereen meteen met de nieuwe versie: geen oude prints of foto’s in de groepsapp meer.'
      ],
      [
        'Omrekenen in de maten van je zaak',
        'Standaard rekent Savour om met factoren zoals 2× en 3×. Werk je liever in vaste maten, dan stel je de omrekenknoppen in op jouw zaak: een ijssalon draait zijn basismix bijvoorbeeld altijd in 5 kilo of 10 kilo, een bakkerij werkt met vaste deegmaten. Je medewerkers rekenen elk recept dan met één tik om naar de batch van vandaag.'
      ],
      [
        'Inloggen zonder e-mailadres',
        'Niet iedere medewerker wil een zakelijk e-mailadres, en een seizoenskracht heeft er vaak geen. Daarom werkt een werkvloer-account ook met alleen een inlognaam. Jij kiest het wachtwoord en geeft het door. Krijgt de medewerker later een e-mailadres, dan vul je dat aan: dan werken de inlognaam én het e-mailadres. Naam, inlognaam en wachtwoord wijzig je als eigenaar zelf.'
      ],
      [
        'Bekijk als medewerker',
        'Wil je zien wat je personeel ziet? Kies in je keukenteam "Bekijk als medewerker". Je ziet Savour dan precies zoals een werkvloer-account, met een balk bovenin om terug te gaan. In de demo kun je het meteen proberen, zonder account.'
      ],
      [
        'Wat het kost',
        'Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk 5, 10 of 25. Daarmee heeft ook iedereen in je keuken die recepten maakt Savour Pro. Wil je dat wij alles voor je inrichten, van het overzetten van je recepten tot de categorieën, mappen en omrekenknoppen, dan doen we dat met de [import service](/recepten-laten-inladen). We kijken alles persoonlijk na tot het van A tot Z klopt. Meer lezen: [Werkvloer-accounts: de recepten van je zaak, zonder gedoe](/blog/werkvloer-accounts).'
      ]
    ]
  },
  en: {
    slug: 'en/shop-floor-accounts',
    menu: 'Shop floor accounts',
    short: 'Accounts for your staff: only the recipes of the business, read-only, even without an email address.',
    title: 'Shop floor accounts: a read-only recipe book for your staff | Savour',
    desc: 'Create accounts for your staff yourself, even with just a username. They only see the recipes you choose and can scale and print, but not change anything. With a yearly Savour Business plan.',
    h1: 'Shop floor accounts for your staff',
    lead: 'Your staff do not need a recipe book of their own. They need the right recipes, in the version you approved, without anything changing by accident. That is what the shop floor account is for.',
    sections: [
      [
        'What a shop floor account is',
        'A shop floor account is an account for a staff member that you, as the owner of a kitchen team, create yourself. After logging in, Savour opens straight in the recipes of your business. No personal library, no subscription, no settings to get lost in. The menu is the same as in regular Savour: Recipes with the folders, Prep lists and Kitchen teams. Everything belongs to the business.'
      ],
      [
        'Only the recipes you choose',
        'A staff member only sees the recipes you put in the kitchen team. You add a seasonal recipe when the season starts and remove it when it ends. With your own categories and folders, everything is set up the way your business works: per section, per display counter, per menu. Using prep lists? Switch them on for the team.'
      ],
      [
        'Read-only: view, scale and print',
        'A staff member can open a recipe, scale it, print it and read it in large type in cook mode at the workbench. Editing, deleting or copying is not possible. What you set stays exactly as it is. When you change a recipe, everyone works with the new version straight away: no more old printouts or photos in the group chat.'
      ],
      [
        'Scaling in the sizes of your business',
        'By default Savour scales with factors such as 2× and 3×. Prefer fixed sizes? Set the scaling buttons for your business: an ice cream parlour always makes its base mix in 5 or 10 kilos, a bakery works with fixed dough sizes. Your staff then scale any recipe to today’s batch with one tap.'
      ],
      [
        'Logging in without an email address',
        'Not every staff member wants a work email address, and seasonal staff often have none. That is why a shop floor account also works with just a username. You choose the password and pass it on. If the staff member gets an email address later, add it: then both the username and the email address work. As the owner you change the name, username and password yourself.'
      ],
      [
        'View as staff member',
        'Want to see what your staff see? In your kitchen team, choose "View as staff member". Savour then looks exactly like a shop floor account, with a bar at the top to go back. You can try it right away in the demo, without an account.'
      ],
      [
        'What it costs',
        'Shop floor accounts come with a yearly Savour Business 5, 10 or 25 plan. With it, everyone in your kitchen who creates recipes also has Savour Pro. Want us to set everything up, from moving your recipes over to the categories, folders and scaling buttons? We do that with the [import service](/en/recipe-import-service), and check everything personally until it is right from A to Z. Read more: [Shop floor accounts: your business’s recipes, without the hassle](/en/blog/shop-floor-accounts).'
      ]
    ]
  },
  de: {
    slug: 'de/mitarbeiterkonten',
    menu: 'Mitarbeiterkonten',
    short: 'Konten für dein Personal: nur die Rezepte des Betriebs, nur lesen, auch ohne E-Mail-Adresse.',
    title: 'Mitarbeiterkonten: Rezeptbuch für dein Personal, nur lesen | Savour',
    desc: 'Lege selbst Konten für dein Personal an, auch nur mit Benutzernamen. Sie sehen nur die Rezepte, die du auswählst, können umrechnen und drucken, aber nichts ändern. Mit Savour Business im Jahres-Abo.',
    h1: 'Mitarbeiterkonten für dein Personal',
    lead: 'Dein Personal braucht kein eigenes Rezeptbuch. Es braucht die richtigen Rezepte, in der Version, die du freigegeben hast, ohne dass sich versehentlich etwas ändert. Dafür gibt es das Mitarbeiterkonto.',
    sections: [
      [
        'Was ein Mitarbeiterkonto ist',
        'Ein Mitarbeiterkonto ist ein Konto für einen Mitarbeiter, das du als Inhaber eines Küchenteams selbst anlegst. Nach der Anmeldung öffnet Savour direkt die Rezepte deines Betriebs. Keine eigene Bibliothek, kein Abo, keine Einstellungen, in denen man sich verliert. Das Menü ist dasselbe wie im normalen Savour: Rezepte mit den Ordnern, MEP-Listen und Küchenteams. Alles gehört dem Betrieb.'
      ],
      [
        'Nur die Rezepte, die du auswählst',
        'Ein Mitarbeiter sieht nur die Rezepte, die du ins Küchenteam legst. Ein Saisonrezept legst du hinein, wenn die Saison beginnt, und nimmst es heraus, wenn sie vorbei ist. Mit deinen eigenen Kategorien und Ordnern ist alles so eingerichtet, wie dein Betrieb arbeitet: pro Posten, pro Theke, pro Menü. Nutzt du MEP-Listen, schaltest du sie für das Team ein.'
      ],
      [
        'Nur lesen: ansehen, umrechnen und drucken',
        'Ein Mitarbeiter kann ein Rezept öffnen, umrechnen, drucken und im Kochmodus in großer Schrift an der Arbeitsfläche lesen. Bearbeiten, löschen oder kopieren geht nicht. Was du festgelegt hast, bleibt genau so. Änderst du ein Rezept, arbeiten alle sofort mit der neuen Version: keine alten Ausdrucke oder Fotos im Gruppenchat mehr.'
      ],
      [
        'Umrechnen in den Größen deines Betriebs',
        'Standardmäßig rechnet Savour mit Faktoren wie 2× und 3× um. Arbeitest du lieber mit festen Größen, stellst du die Umrechnungstasten auf deinen Betrieb ein: Eine Eisdiele macht ihren Basismix zum Beispiel immer in 5 oder 10 Kilo, eine Bäckerei arbeitet mit festen Teiggrößen. Dein Personal rechnet jedes Rezept dann mit einem Tipp auf die Charge von heute um.'
      ],
      [
        'Anmelden ohne E-Mail-Adresse',
        'Nicht jeder Mitarbeiter will eine geschäftliche E-Mail-Adresse, und Saisonkräfte haben oft keine. Darum funktioniert ein Mitarbeiterkonto auch nur mit Benutzernamen. Du wählst das Passwort und gibst es weiter. Bekommt der Mitarbeiter später eine E-Mail-Adresse, ergänzt du sie: Dann funktionieren Benutzername und E-Mail-Adresse. Name, Benutzername und Passwort änderst du als Inhaber selbst.'
      ],
      [
        'Als Mitarbeiter ansehen',
        'Willst du sehen, was dein Personal sieht? Wähle in deinem Küchenteam „Als Mitarbeiter ansehen“. Savour sieht dann genau so aus wie ein Mitarbeiterkonto, mit einer Leiste oben, um zurückzugehen. In der Demo kannst du es sofort ausprobieren, ohne Konto.'
      ],
      [
        'Was es kostet',
        'Mitarbeiterkonten gehören zu einem Jahres-Abo Savour Business 5, 10 oder 25. Damit hat auch jeder in deiner Küche, der Rezepte anlegt, Savour Pro. Sollen wir alles für dich einrichten, vom Übertragen deiner Rezepte bis zu Kategorien, Ordnern und Umrechnungstasten? Das machen wir mit dem [Import-Service](/de/rezepte-einpflegen-lassen) und prüfen alles persönlich, bis es von A bis Z stimmt. Mehr lesen: [Mitarbeiterkonten](/de/blog/mitarbeiterkonten).'
      ]
    ]
  },
  es: {
    slug: 'es/cuentas-de-personal',
    menu: 'Cuentas de personal',
    short: 'Cuentas para tu personal: solo las recetas del negocio, solo lectura, también sin correo.',
    title: 'Cuentas de personal: recetario de solo lectura para tu equipo | Savour',
    desc: 'Crea tú mismo cuentas para tu personal, también solo con nombre de usuario. Solo ven las recetas que eliges, pueden escalar e imprimir, pero no cambiar nada. Con el plan anual Savour Empresa.',
    h1: 'Cuentas de personal para tu equipo',
    lead: 'Tu personal no necesita un recetario propio. Necesita las recetas correctas, en la versión que tú aprobaste, sin que nada cambie por error. Para eso está la cuenta de personal.',
    sections: [
      [
        'Qué es una cuenta de personal',
        'Una cuenta de personal es una cuenta para un empleado que tú, como propietario de un equipo de cocina, creas tú mismo. Al entrar, Savour abre directamente las recetas de tu negocio. Sin biblioteca propia, sin suscripción, sin ajustes en los que perderse. El menú es el mismo que en Savour normal: Recetas con las carpetas, Listas MEP y Equipos de cocina. Todo es del negocio.'
      ],
      [
        'Solo las recetas que tú eliges',
        'Un empleado solo ve las recetas que pones en el equipo de cocina. Una receta de temporada la añades cuando empieza la temporada y la quitas cuando termina. Con tus propias categorías y carpetas, todo está como trabaja tu negocio: por partida, por vitrina, por menú. ¿Usas listas MEP? Actívalas para el equipo.'
      ],
      [
        'Solo lectura: ver, escalar e imprimir',
        'Un empleado puede abrir una receta, escalarla, imprimirla y leerla con letra grande en el modo cocina, junto a la mesa de trabajo. Editar, borrar o copiar no es posible. Lo que tú fijaste se queda exactamente así. Cuando cambias una receta, todos trabajan enseguida con la nueva versión: se acabaron las copias viejas y las fotos en el grupo de chat.'
      ],
      [
        'Escalar en los tamaños de tu negocio',
        'Por defecto Savour escala con factores como 2× y 3×. ¿Prefieres tamaños fijos? Ajusta los botones de escalado a tu negocio: una heladería hace su mezcla base siempre en 5 o 10 kilos, una panadería trabaja con tamaños de masa fijos. Tu personal escala cualquier receta al lote de hoy con un toque.'
      ],
      [
        'Entrar sin correo electrónico',
        'No todos los empleados quieren un correo de trabajo, y el personal de temporada a menudo no tiene. Por eso una cuenta de personal también funciona solo con nombre de usuario. Tú eliges la contraseña y se la das. Si el empleado tiene correo más adelante, lo añades: entonces funcionan el nombre de usuario y el correo. Como propietario cambias tú mismo el nombre, el nombre de usuario y la contraseña.'
      ],
      [
        'Ver como empleado',
        '¿Quieres ver lo que ve tu personal? En tu equipo de cocina, elige «Ver como empleado». Savour se ve entonces exactamente como una cuenta de personal, con una barra arriba para volver. En la demo puedes probarlo enseguida, sin cuenta.'
      ],
      [
        'Cuánto cuesta',
        'Las cuentas de personal van con un plan anual Savour Empresa 5, 10 o 25. Con él, todos en tu cocina que crean recetas tienen también Savour Pro. ¿Quieres que lo configuremos todo, desde pasar tus recetas hasta las categorías, carpetas y botones de escalado? Lo hacemos con el [servicio de importación](/es/servicio-de-carga-de-recetas) y lo revisamos todo personalmente hasta que esté perfecto de la A a la Z. Más: [Cuentas de personal](/es/blog/cuentas-de-personal).'
      ]
    ]
  },
  fr: {
    slug: 'fr/comptes-du-personnel',
    menu: 'Comptes du personnel',
    short: 'Des comptes pour ton personnel : seulement les recettes de l’établissement, en lecture seule, même sans e-mail.',
    title: 'Comptes du personnel : un livre de recettes en lecture seule | Savour',
    desc: 'Crée toi-même des comptes pour ton personnel, même avec un simple nom d’utilisateur. Ils ne voient que les recettes que tu choisis, peuvent convertir et imprimer, mais rien modifier. Avec Savour Entreprise à l’année.',
    h1: 'Des comptes du personnel pour ton équipe',
    lead: 'Ton personnel n’a pas besoin de son propre livre de recettes. Il a besoin des bonnes recettes, dans la version que tu as validée, sans que rien ne change par erreur. C’est à cela que sert le compte du personnel.',
    sections: [
      [
        'Ce qu’est un compte du personnel',
        'Un compte du personnel est un compte pour un collaborateur que tu crées toi-même en tant que propriétaire d’une équipe de cuisine. À la connexion, Savour s’ouvre directement sur les recettes de ton établissement. Pas de bibliothèque personnelle, pas d’abonnement, pas de réglages où se perdre. Le menu est le même que dans Savour habituel : Recettes avec les dossiers, Listes MEP et Équipes de cuisine. Tout appartient à l’établissement.'
      ],
      [
        'Seulement les recettes que tu choisis',
        'Un collaborateur ne voit que les recettes que tu mets dans l’équipe de cuisine. Tu ajoutes une recette de saison quand la saison commence et tu la retires quand elle se termine. Avec tes propres catégories et dossiers, tout est organisé comme travaille ton établissement : par poste, par vitrine, par menu. Tu utilises des listes MEP ? Active-les pour l’équipe.'
      ],
      [
        'Lecture seule : consulter, convertir et imprimer',
        'Un collaborateur peut ouvrir une recette, la convertir, l’imprimer et la lire en grands caractères en mode cuisine, au plan de travail. Modifier, supprimer ou copier est impossible. Ce que tu as fixé reste exactement ainsi. Quand tu modifies une recette, tout le monde travaille aussitôt avec la nouvelle version : fini les vieilles impressions et les photos dans le groupe de discussion.'
      ],
      [
        'Convertir dans les tailles de ton établissement',
        'Par défaut, Savour convertit avec des facteurs comme 2× et 3×. Tu préfères des tailles fixes ? Règle les boutons de conversion sur ton établissement : un glacier prépare toujours son mix de base en 5 ou 10 kilos, une boulangerie travaille avec des tailles de pâte fixes. Ton personnel convertit alors chaque recette au lot du jour d’un seul geste.'
      ],
      [
        'Se connecter sans adresse e-mail',
        'Tous les collaborateurs ne veulent pas d’adresse e-mail professionnelle, et les saisonniers n’en ont souvent pas. C’est pourquoi un compte du personnel fonctionne aussi avec un simple nom d’utilisateur. Tu choisis le mot de passe et tu le transmets. Si le collaborateur a plus tard une adresse e-mail, ajoute-la : le nom d’utilisateur et l’adresse e-mail fonctionnent alors tous les deux. En tant que propriétaire, tu modifies toi-même le nom, le nom d’utilisateur et le mot de passe.'
      ],
      [
        'Voir comme un collaborateur',
        'Tu veux voir ce que voit ton personnel ? Dans ton équipe de cuisine, choisis « Voir comme un collaborateur ». Savour s’affiche alors exactement comme un compte du personnel, avec une barre en haut pour revenir. Dans la démo, tu peux l’essayer tout de suite, sans compte.'
      ],
      [
        'Combien ça coûte',
        'Les comptes du personnel font partie d’un abonnement annuel Savour Entreprise 5, 10 ou 25. Avec lui, toute personne de ta cuisine qui crée des recettes a aussi Savour Pro. Tu veux qu’on configure tout, du transfert de tes recettes aux catégories, dossiers et boutons de conversion ? On le fait avec le [service d’importation](/fr/service-importation-recettes) et on vérifie tout personnellement jusqu’à ce que tout soit parfait de A à Z. En savoir plus : [Comptes du personnel](/fr/blog/comptes-du-personnel).'
      ]
    ]
  }
};

export const WERKVLOER_FEATURE_RICH = {
  nl: {
    benefits: [
      ['Alleen wat jij kiest', 'Je medewerkers zien alleen de recepten van de zaak.'],
      ['Alleen lezen', 'Bekijken, omrekenen en printen; er verandert niets per ongeluk.'],
      ['Zonder e-mail', 'Inloggen met alleen een inlognaam, het wachtwoord kies jij.']
    ],
    showcase: [
      shot(
        'werkvloer-telefoon',
        'Savour op de telefoon van een medewerker: alleen de recepten van de zaak, met eigen omrekenknoppen',
        'Op de telefoon aan de werkbank',
        'Alleen de recepten van de zaak, groot en rustig. [Probeer het in de demo](@demo): kies bij Keukenteams "Bekijk als medewerker".'
      ),
      shot(
        'werkvloer-bureau',
        'Een keukenteam in Savour op de laptop, met de knop Bekijk als medewerker',
        'Jij beheert, zij koken',
        'Je zet recepten in het keukenteam, maakt accounts voor je medewerkers en bekijkt met één klik wat zij zien.'
      )
    ],
    faq: [
      [
        'Wat kost een werkvloer-account?',
        'Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk 5, 10 of 25. Met alleen Savour Pro kun je wel een keukenteam maken, maar geen werkvloer-accounts.'
      ],
      [
        'Heeft een medewerker een e-mailadres nodig?',
        'Nee. Een inlognaam is genoeg; jij kiest het wachtwoord. Een e-mailadres kun je later toevoegen, dan werken allebei.'
      ],
      [
        'Kan een medewerker recepten aanpassen?',
        'Nee. Een werkvloer-account kan recepten bekijken, omrekenen, printen en delen met collega’s in het keukenteam, maar niets bewerken, verwijderen of kopiëren.'
      ],
      [
        'Kunnen jullie het voor me inrichten?',
        'Ja, met de import service: we zetten je recepten over en richten de categorieën, mappen, omrekenknoppen en accounts in zoals jouw zaak werkt. De eerste 5 keukens laden we gratis in.'
      ]
    ]
  },
  en: {
    benefits: [
      ['Only what you choose', 'Your staff only see the recipes of the business.'],
      ['Read-only', 'View, scale and print; nothing changes by accident.'],
      ['No email needed', 'Log in with just a username; you choose the password.']
    ],
    showcase: [
      shot(
        'werkvloer-telefoon',
        'Savour on a staff member’s phone: only the recipes of the business, with custom scaling buttons',
        'On the phone at the workbench',
        'Only the recipes of the business, large and calm. [Try it in the demo](@demo): in Kitchen teams, choose "View as staff member".'
      ),
      shot(
        'werkvloer-bureau',
        'A kitchen team in Savour on a laptop, with the View as staff member button',
        'You manage, they cook',
        'You put recipes in the kitchen team, create accounts for your staff and see what they see with one click.'
      )
    ],
    faq: [
      [
        'What does a shop floor account cost?',
        'Shop floor accounts come with a yearly Savour Business 5, 10 or 25 plan. With Savour Pro alone you can create a kitchen team, but not shop floor accounts.'
      ],
      [
        'Does a staff member need an email address?',
        'No. A username is enough; you choose the password. You can add an email address later, then both work.'
      ],
      [
        'Can a staff member change recipes?',
        'No. A shop floor account can view, scale, print and share recipes with colleagues in the kitchen team, but not edit, delete or copy anything.'
      ],
      [
        'Can you set it up for me?',
        'Yes, with the import service: we move your recipes over and set up the categories, folders, scaling buttons and accounts the way your business works. The first 5 kitchens are imported for free.'
      ]
    ]
  },
  de: {
    benefits: [
      ['Nur was du auswählst', 'Dein Personal sieht nur die Rezepte des Betriebs.'],
      ['Nur lesen', 'Ansehen, umrechnen und drucken; nichts ändert sich aus Versehen.'],
      ['Ohne E-Mail', 'Anmelden nur mit Benutzernamen; das Passwort wählst du.']
    ],
    showcase: [
      shot(
        'werkvloer-telefoon',
        'Savour auf dem Telefon eines Mitarbeiters: nur die Rezepte des Betriebs, mit eigenen Umrechnungstasten',
        'Auf dem Telefon an der Arbeitsfläche',
        'Nur die Rezepte des Betriebs, groß und ruhig. [Probier es in der Demo](@demo): Wähle bei Küchenteams „Als Mitarbeiter ansehen“.'
      ),
      shot(
        'werkvloer-bureau',
        'Ein Küchenteam in Savour auf dem Laptop, mit der Taste Als Mitarbeiter ansehen',
        'Du verwaltest, sie kochen',
        'Du legst Rezepte ins Küchenteam, erstellst Konten für dein Personal und siehst mit einem Klick, was sie sehen.'
      )
    ],
    faq: [
      [
        'Was kostet ein Mitarbeiterkonto?',
        'Mitarbeiterkonten gehören zu einem Jahres-Abo Savour Business 5, 10 oder 25. Mit Savour Pro allein kannst du ein Küchenteam erstellen, aber keine Mitarbeiterkonten.'
      ],
      [
        'Braucht ein Mitarbeiter eine E-Mail-Adresse?',
        'Nein. Ein Benutzername reicht; das Passwort wählst du. Eine E-Mail-Adresse kannst du später ergänzen, dann funktionieren beide.'
      ],
      [
        'Kann ein Mitarbeiter Rezepte ändern?',
        'Nein. Ein Mitarbeiterkonto kann Rezepte ansehen, umrechnen, drucken und mit Kollegen im Küchenteam teilen, aber nichts bearbeiten, löschen oder kopieren.'
      ],
      [
        'Könnt ihr es für mich einrichten?',
        'Ja, mit dem Import-Service: Wir übertragen deine Rezepte und richten Kategorien, Ordner, Umrechnungstasten und Konten so ein, wie dein Betrieb arbeitet. Die ersten 5 Küchen pflegen wir kostenlos ein.'
      ]
    ]
  },
  es: {
    benefits: [
      ['Solo lo que eliges', 'Tu personal solo ve las recetas del negocio.'],
      ['Solo lectura', 'Ver, escalar e imprimir; nada cambia por error.'],
      ['Sin correo', 'Entrar solo con nombre de usuario; la contraseña la eliges tú.']
    ],
    showcase: [
      shot(
        'werkvloer-telefoon',
        'Savour en el teléfono de un empleado: solo las recetas del negocio, con botones de escalado propios',
        'En el teléfono junto a la mesa de trabajo',
        'Solo las recetas del negocio, grandes y tranquilas. [Pruébalo en la demo](@demo): en Equipos de cocina, elige «Ver como empleado».'
      ),
      shot(
        'werkvloer-bureau',
        'Un equipo de cocina en Savour en el portátil, con el botón Ver como empleado',
        'Tú gestionas, ellos cocinan',
        'Pones recetas en el equipo de cocina, creas cuentas para tu personal y ves con un clic lo que ven ellos.'
      )
    ],
    faq: [
      [
        '¿Cuánto cuesta una cuenta de personal?',
        'Las cuentas de personal van con un plan anual Savour Empresa 5, 10 o 25. Solo con Savour Pro puedes crear un equipo de cocina, pero no cuentas de personal.'
      ],
      [
        '¿Necesita correo un empleado?',
        'No. Basta con un nombre de usuario; la contraseña la eliges tú. Puedes añadir un correo más adelante y entonces funcionan los dos.'
      ],
      [
        '¿Puede un empleado cambiar recetas?',
        'No. Una cuenta de personal puede ver, escalar, imprimir y compartir recetas con compañeros del equipo de cocina, pero no editar, borrar ni copiar nada.'
      ],
      [
        '¿Lo podéis configurar por mí?',
        'Sí, con el servicio de importación: pasamos tus recetas y configuramos las categorías, carpetas, botones de escalado y cuentas como trabaja tu negocio. Las primeras 5 cocinas las cargamos gratis.'
      ]
    ]
  },
  fr: {
    benefits: [
      ['Seulement ce que tu choisis', 'Ton personnel ne voit que les recettes de l’établissement.'],
      ['Lecture seule', 'Consulter, convertir et imprimer ; rien ne change par erreur.'],
      ['Sans e-mail', 'Connexion avec un simple nom d’utilisateur ; tu choisis le mot de passe.']
    ],
    showcase: [
      shot(
        'werkvloer-telefoon',
        'Savour sur le téléphone d’un collaborateur : seulement les recettes de l’établissement, avec des boutons de conversion personnalisés',
        'Sur le téléphone au plan de travail',
        'Seulement les recettes de l’établissement, en grand et au calme. [Essaie-le dans la démo](@demo) : dans Équipes de cuisine, choisis « Voir comme un collaborateur ».'
      ),
      shot(
        'werkvloer-bureau',
        'Une équipe de cuisine dans Savour sur un ordinateur, avec le bouton Voir comme un collaborateur',
        'Tu gères, ils cuisinent',
        'Tu mets les recettes dans l’équipe de cuisine, tu crées des comptes pour ton personnel et tu vois en un clic ce qu’ils voient.'
      )
    ],
    faq: [
      [
        'Combien coûte un compte du personnel ?',
        'Les comptes du personnel font partie d’un abonnement annuel Savour Entreprise 5, 10 ou 25. Avec Savour Pro seul, tu peux créer une équipe de cuisine, mais pas de comptes du personnel.'
      ],
      [
        'Un collaborateur a-t-il besoin d’une adresse e-mail ?',
        'Non. Un nom d’utilisateur suffit ; tu choisis le mot de passe. Tu peux ajouter une adresse e-mail plus tard, et les deux fonctionnent alors.'
      ],
      [
        'Un collaborateur peut-il modifier des recettes ?',
        'Non. Un compte du personnel peut consulter, convertir, imprimer et partager des recettes avec les collègues de l’équipe de cuisine, mais rien modifier, supprimer ou copier.'
      ],
      [
        'Pouvez-vous tout configurer pour moi ?',
        'Oui, avec le service d’importation : nous transférons tes recettes et configurons les catégories, dossiers, boutons de conversion et comptes selon le fonctionnement de ton établissement. Les 5 premières cuisines sont chargées gratuitement.'
      ]
    ]
  }
};
