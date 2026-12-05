// Voor-wiepagina "Voor ijsmakers" (2026-12-05), in vijf talen. tools/build-seo.mjs zet hem na Patissiers.
// Aanleiding: een ijszaak die met Savour werkt (naam nooit op de site). Alles klopt met de app:
// - eigen batchknoppen in kg of als factor bij recepten met een opbrengst in gram (js/features/scale.js,
//   parseBatchSize; per keukenteam door de eigenaar, per account met Pro);
// - receptbladen uit Excel met "naam % gram" en "totaal" lezen (Savour-lezer, Excel-import voor iedereen;
//   het tabblad wordt de categorie; brix gaat naar de beschrijving; twijfel zie je vóór het opslaan);
// - Werkvloer: per lid Sous-chef, Kok of Werkvloer (supabase/2026-12-05-werkvloer.sql); medewerker met alleen een
//   inlognaam, wachtwoord door de eigenaar (api/team-invite.js); MEP-lijsten per team uit te zetten;
// - categorie "IJs & sorbets" (js/data/default-categories.js); allergenen met Pro.
// Savour rekent geen PAC, POD of balans uit: dat staat eerlijk in de vragen.
// Schermen: de bestaande brigade- en importeerschermen. Foto's: nog geen eigen ijsfoto's (prompts in
// docs/beelden-gemini.md, ijs-*.jpg); tot die er zijn de patisseriefoto's.

const shot = (name, alt, title, text) => ({ shot: `/assets/app/${name}-{lang}.jpg`, alt, title, text });

export const IJS_AUDIENCE = {
  nl: {
    slug: 'voor-ijsmakers',
    menu: 'IJsmakers',
    short: 'Je ijsmixen per 1000 g, met één tik naar de batch en je hele zaak met dezelfde recepten.',
    title: 'Receptenapp voor ijsmakers en ijssalons | Savour',
    desc: 'Savour voor ijsmakers: al je basismixen, roomijs, sorbets en gelato op één plek, per 1000 g met eigen knoppen naar 4, 8 of 12 kg, receptbladen uit Excel met procenten en gram, en medewerkers die alleen kunnen bekijken.',
    h1: 'Voor ijsmakers',
    lead: 'Een ijsmix is een balans: suikers, vet, droge stof en stabilisator moeten kloppen, elke batch opnieuw. Savour bewaart elk recept precies zoals je het schreef en rekent het met één tik om naar de batch van vandaag.',
    sections: [
      [
        'Al je mixen op één plek',
        'Basismixen voor wit en geel, roomijs, gelato, sorbets, sauzen en variegati: alles in één receptenboek, ingedeeld zoals jouw zaak werkt. Een map per seizoen, een map voor de vitrine en een voor de basis. Wat in Savour als ijs of sorbet binnenkomt, komt vanzelf onder IJs & sorbets.'
      ],
      [
        'Per 1000 g, met één tik naar de batch',
        'Schrijf je recepten op 1000 g of op 1 liter mix? Geef ze die opbrengst en kies je eigen knoppen: 2 kg, 4 kg, 8 kg, 12 kg, of een factor als 3×. Eén tik en alle grammen rekenen mee, precies voor de batchfreezer of de pasteur die je vandaag vult. Het originele recept blijft altijd staan. De eigenaar stelt de knoppen in voor het hele team.'
      ],
      [
        'Je receptbladen uit Excel',
        'Staan je recepten in Excel, met per ingrediënt een percentage en een gewicht en onderaan het totaal? De Savour-lezer leest ze gratis in, ook als er meerdere bladen naast elkaar staan of de kolommen op een volgende pagina doorlopen. Elk tabblad wordt een categorie, het totaal wordt de opbrengst en de brix gaat naar de beschrijving. Klopt een gewicht niet bij het percentage, dan twijfelt Savour en zie je dat voordat er iets wordt opgeslagen. Savour verzint nooit een getal.'
      ],
      [
        'Iedereen in de zaak dezelfde recepten',
        'Maak een team voor je zaak (in Savour heet dat een keukenteam) en kies per medewerker wat die mag. Een sous-chef bewerkt mee; een kok kijkt mee en heeft daarnaast een eigen receptenboek. Op de werkvloer ziet een medewerker meteen alle recepten van de zaak, kan omrekenen, printen en delen, maar per ongeluk iets veranderen kan niet. Zo draait iedereen dezelfde mix, ook de vakantiekracht in juli.'
      ],
      [
        'Medewerkers zonder e-mailadres',
        'Niet elke medewerker heeft of wil een e-mailadres voor het werk. Als eigenaar maak je zelf een account met alleen een inlognaam en kies je meteen een wachtwoord. Vertrekt iemand of is het wachtwoord kwijt, dan wijzig je de inlog zelf. Het team werkt zolang de eigenaar Savour Pro heeft; de medewerkers betalen niets.'
      ],
      [
        'Allergenen per smaak',
        'Melk en ei in de basis, noten in pistache en hazelnoot, pinda, soja, gluten uit koekjes en wafels: Savour zoekt bij elk ingrediënt de allergenen op en telt ze op per smaak, ook via je basismix. Pasta’s en merkproducten die per merk verschillen, zie je gemarkeerd: controleer het etiket. Allergenen horen bij Savour Pro.'
      ]
    ]
  },
  en: {
    slug: 'en/for-ice-cream-makers',
    menu: 'Ice cream makers',
    short: 'Your mixes per 1000 g, one tap to the batch and your whole shop on the same recipes.',
    title: 'Recipe app for ice cream makers and gelato shops | Savour',
    desc: 'Savour for ice cream makers: all your base mixes, ice creams, sorbets and gelato in one place, per 1000 g with your own buttons to 4, 8 or 12 kg, recipe sheets from Excel with percentages and grams, and staff who can only view.',
    h1: 'For ice cream makers',
    lead: 'An ice cream mix is a balance: sugars, fat, solids and stabiliser have to be right, batch after batch. Savour keeps every recipe exactly as you wrote it and scales it with one tap to today’s batch.',
    sections: [
      [
        'All your mixes in one place',
        'White and yellow base mixes, ice cream, gelato, sorbets, sauces and variegates: all in one recipe book, organised the way your shop works. A folder per season, one for the display case and one for your bases. Whatever arrives in Savour as ice cream or sorbet lands under Ice cream & sorbets by itself.'
      ],
      [
        'Per 1000 g, one tap to the batch',
        'Do you write your recipes per 1000 g or per litre of mix? Give them that yield and choose your own buttons: 2 kg, 4 kg, 8 kg, 12 kg, or a factor such as 3×. One tap and every gram follows, exactly for the batch freezer or pasteuriser you are filling today. The original recipe always stays. The owner sets the buttons for the whole team.'
      ],
      [
        'Your recipe sheets from Excel',
        'Are your recipes in Excel, with a percentage and a weight for every ingredient and the total at the bottom? The Savour reader reads them for free, even with several sheets side by side or columns that continue on a later page. Every tab becomes a category, the total becomes the yield and the brix goes into the description. If a weight does not match its percentage, Savour flags a doubt and you see it before anything is saved. Savour never invents a number.'
      ],
      [
        'Everyone in the shop on the same recipes',
        'Create a team for your shop (in Savour it is called a kitchen team) and choose per person what they may do. A sous-chef edits along; a cook follows along and also has their own recipe book. On the shop floor a staff member sees all the shop’s recipes straight away and can scale, print and share, but cannot change anything by accident. So everyone churns the same mix, including the summer temp.'
      ],
      [
        'Staff without an email address',
        'Not every staff member has or wants a work email address. As the owner you create an account with just a login name and choose a password straight away. If someone leaves or forgets the password, you change the login yourself. The team works as long as the owner has Savour Pro; staff pay nothing.'
      ],
      [
        'Allergens per flavour',
        'Milk and egg in the base, nuts in pistachio and hazelnut, peanut, soy, gluten from biscuits and wafers: Savour looks up the allergens of every ingredient and adds them up per flavour, also through your base mix. Pastes and products that differ by brand are marked: check the label. Allergens are part of Savour Pro.'
      ]
    ]
  },
  de: {
    slug: 'de/fuer-eismacher',
    menu: 'Eismacher',
    short: 'Deine Eismischungen pro 1000 g, mit einem Tipp zur Charge und dein ganzer Betrieb mit denselben Rezepten.',
    title: 'Rezept-App für Eismacher und Eisdielen | Savour',
    desc: 'Savour für Eismacher: alle Grundmischungen, Milcheis, Sorbets und Gelato an einem Ort, pro 1000 g mit eigenen Tasten auf 4, 8 oder 12 kg, Rezeptblätter aus Excel mit Prozent und Gramm, und Mitarbeiter, die nur ansehen können.',
    h1: 'Für Eismacher',
    lead: 'Eine Eismischung ist eine Balance: Zucker, Fett, Trockenmasse und Stabilisator müssen stimmen, bei jeder Charge. Savour bewahrt jedes Rezept genau so, wie du es geschrieben hast, und rechnet es mit einem Tipp auf die Charge von heute um.',
    sections: [
      [
        'Alle Mischungen an einem Ort',
        'Grundmischungen für Weiß und Gelb, Milcheis, Gelato, Sorbets, Saucen und Variegati: alles in einem Rezeptbuch, geordnet so, wie dein Betrieb arbeitet. Ein Ordner pro Saison, einer für die Vitrine und einer für die Basis. Was in Savour als Eis oder Sorbet ankommt, landet von selbst unter Eis & Sorbets.'
      ],
      [
        'Pro 1000 g, mit einem Tipp zur Charge',
        'Schreibst du deine Rezepte auf 1000 g oder 1 Liter Mix? Gib ihnen diese Menge und wähle eigene Tasten: 2 kg, 4 kg, 8 kg, 12 kg oder einen Faktor wie 3×. Ein Tipp und alle Gramm rechnen mit, genau für den Batchfreezer oder Pasteur, den du heute füllst. Das Originalrezept bleibt immer stehen. Der Inhaber legt die Tasten für das ganze Team fest.'
      ],
      [
        'Deine Rezeptblätter aus Excel',
        'Stehen deine Rezepte in Excel, mit Prozent und Gewicht pro Zutat und der Summe unten? Der Savour-Leser liest sie kostenlos ein, auch wenn mehrere Blätter nebeneinander stehen oder die Spalten auf einer späteren Seite weiterlaufen. Jedes Tabellenblatt wird eine Kategorie, die Summe wird die Menge und der Brix kommt in die Beschreibung. Passt ein Gewicht nicht zum Prozentsatz, zweifelt Savour und du siehst es, bevor etwas gespeichert wird. Savour erfindet nie eine Zahl.'
      ],
      [
        'Alle im Betrieb mit denselben Rezepten',
        'Erstelle ein Team für deinen Betrieb (in Savour heißt das Küchenteam) und wähle pro Mitarbeiter, was er darf. Ein Sous-Chef bearbeitet mit; ein Koch schaut mit und hat daneben ein eigenes Rezeptbuch. Mit der Rolle Arbeitsplatz sieht ein Mitarbeiter sofort alle Rezepte des Betriebs, kann umrechnen, drucken und teilen, aber nichts aus Versehen ändern. So macht jeder dieselbe Mischung, auch die Aushilfe im Juli.'
      ],
      [
        'Mitarbeiter ohne E-Mail-Adresse',
        'Nicht jeder Mitarbeiter hat oder will eine E-Mail-Adresse für die Arbeit. Als Inhaber legst du selbst ein Konto mit nur einem Anmeldenamen an und wählst gleich ein Passwort. Geht jemand oder ist das Passwort weg, änderst du die Anmeldung selbst. Das Team funktioniert, solange der Inhaber Savour Pro hat; die Mitarbeiter zahlen nichts.'
      ],
      [
        'Allergene pro Sorte',
        'Milch und Ei in der Basis, Nüsse in Pistazie und Haselnuss, Erdnuss, Soja, Gluten aus Keksen und Waffeln: Savour sucht bei jeder Zutat die Allergene und zählt sie pro Sorte zusammen, auch über deine Grundmischung. Pasten und Markenprodukte, die je nach Marke abweichen, sind markiert: prüfe das Etikett. Allergene gehören zu Savour Pro.'
      ]
    ]
  },
  es: {
    slug: 'es/para-heladeros',
    menu: 'Heladeros',
    short: 'Tus mezclas por 1000 g, de un toque al lote y toda tu heladería con las mismas recetas.',
    title: 'App de recetas para heladeros y heladerías | Savour',
    desc: 'Savour para heladeros: todas tus bases, helados, sorbetes y gelato en un solo lugar, por 1000 g con tus propios botones a 4, 8 o 12 kg, fichas de Excel con porcentajes y gramos, y empleados que solo pueden consultar.',
    h1: 'Para heladeros',
    lead: 'Una mezcla de helado es un equilibrio: azúcares, grasa, sólidos y estabilizante tienen que cuadrar, lote tras lote. Savour guarda cada receta tal como la escribiste y la convierte de un toque al lote de hoy.',
    sections: [
      [
        'Todas tus mezclas en un lugar',
        'Bases blancas y amarillas, helado de crema, gelato, sorbetes, salsas y variegatos: todo en un recetario, ordenado como trabaja tu heladería. Una carpeta por temporada, una para la vitrina y otra para las bases. Lo que entra en Savour como helado o sorbete va solo a Helados y sorbetes.'
      ],
      [
        'Por 1000 g, de un toque al lote',
        '¿Escribes tus recetas por 1000 g o por 1 litro de mezcla? Dales ese rendimiento y elige tus propios botones: 2 kg, 4 kg, 8 kg, 12 kg o un factor como 3×. Un toque y todos los gramos se recalculan, justo para la mantecadora o el pasteurizador que llenas hoy. La receta original siempre se queda. El propietario configura los botones para todo el equipo.'
      ],
      [
        'Tus fichas desde Excel',
        '¿Tienes tus recetas en Excel, con un porcentaje y un peso por ingrediente y el total abajo? El lector de Savour las lee gratis, también con varias hojas una al lado de otra o columnas que siguen en una página posterior. Cada pestaña se convierte en una categoría, el total en el rendimiento y los brix van a la descripción. Si un peso no cuadra con su porcentaje, Savour marca la duda y la ves antes de guardar nada. Savour nunca inventa un número.'
      ],
      [
        'Toda la heladería con las mismas recetas',
        'Crea un equipo para tu negocio (en Savour se llama equipo de cocina) y elige por persona qué puede hacer. Un segundo de cocina edita contigo; un cocinero consulta y además tiene su propio recetario. Con el papel Planta, un empleado ve al momento todas las recetas del negocio, puede convertir, imprimir y compartir, pero no puede cambiar nada sin querer. Así todos hacen la misma mezcla, también el refuerzo de julio.'
      ],
      [
        'Empleados sin correo electrónico',
        'No todos los empleados tienen o quieren un correo para el trabajo. Como propietario creas tú mismo una cuenta solo con un nombre de usuario y eliges una contraseña al momento. Si alguien se va o pierde la contraseña, cambias el acceso tú mismo. El equipo funciona mientras el propietario tenga Savour Pro; los empleados no pagan nada.'
      ],
      [
        'Alérgenos por sabor',
        'Leche y huevo en la base, frutos de cáscara en el pistacho y la avellana, cacahuete, soja, gluten de galletas y barquillos: Savour busca los alérgenos de cada ingrediente y los suma por sabor, también a través de tu base. Las pastas y los productos que cambian según la marca aparecen marcados: revisa la etiqueta. Los alérgenos forman parte de Savour Pro.'
      ]
    ]
  },
  fr: {
    slug: 'fr/pour-glaciers',
    menu: 'Glaciers',
    short: 'Tes mix par 1000 g, en un geste vers la fournée et toute ta maison avec les mêmes recettes.',
    title: 'Appli de recettes pour glaciers et glaceries | Savour',
    desc: 'Savour pour les glaciers : tous tes mix de base, crèmes glacées, sorbets et gelato au même endroit, par 1000 g avec tes propres boutons vers 4, 8 ou 12 kg, fiches Excel avec pourcentages et grammes, et des employés qui peuvent seulement consulter.',
    h1: 'Pour les glaciers',
    lead: 'Un mix de glace est un équilibre : sucres, matière grasse, matière sèche et stabilisant doivent être justes, à chaque fournée. Savour garde chaque recette exactement comme tu l’as écrite et la convertit en un geste pour la fournée du jour.',
    sections: [
      [
        'Tous tes mix au même endroit',
        'Mix de base blancs et jaunes, crèmes glacées, gelato, sorbets, sauces et variegati : tout dans un seul livre de recettes, classé comme travaille ta maison. Un dossier par saison, un pour la vitrine et un pour les bases. Ce qui arrive dans Savour comme glace ou sorbet se range tout seul sous Glaces et sorbets.'
      ],
      [
        'Par 1000 g, en un geste vers la fournée',
        'Tu écris tes recettes pour 1000 g ou 1 litre de mix ? Donne-leur ce rendement et choisis tes propres boutons : 2 kg, 4 kg, 8 kg, 12 kg, ou un facteur comme 3×. Un geste et tous les grammes suivent, juste pour la turbine ou le pasteurisateur que tu remplis aujourd’hui. La recette d’origine reste toujours. Le propriétaire règle les boutons pour toute l’équipe.'
      ],
      [
        'Tes fiches depuis Excel',
        'Tes recettes sont dans Excel, avec un pourcentage et un poids par ingrédient et le total en bas ? Le lecteur Savour les lit gratuitement, même avec plusieurs feuilles côte à côte ou des colonnes qui continuent sur une page suivante. Chaque onglet devient une catégorie, le total devient le rendement et le brix va dans la description. Si un poids ne correspond pas à son pourcentage, Savour signale un doute et tu le vois avant tout enregistrement. Savour n’invente jamais un chiffre.'
      ],
      [
        'Toute la maison avec les mêmes recettes',
        'Crée une équipe pour ta maison (dans Savour, cela s’appelle une équipe de cuisine) et choisis pour chaque personne ce qu’elle peut faire. Un sous-chef modifie avec toi ; un cuisinier consulte et a en plus son propre livre de recettes. Avec le rôle Atelier, un employé voit tout de suite toutes les recettes de la maison, peut convertir, imprimer et partager, mais ne peut rien changer par erreur. Ainsi tout le monde turbine le même mix, y compris le renfort de juillet.'
      ],
      [
        'Des employés sans adresse e-mail',
        'Tous les employés n’ont pas, ou ne veulent pas, d’adresse e-mail pour le travail. En tant que propriétaire, tu crées toi-même un compte avec un simple identifiant et tu choisis tout de suite un mot de passe. Si quelqu’un part ou oublie son mot de passe, tu modifies l’accès toi-même. L’équipe fonctionne tant que le propriétaire a Savour Pro ; les employés ne paient rien.'
      ],
      [
        'Allergènes par parfum',
        'Lait et œuf dans la base, fruits à coque dans la pistache et la noisette, arachide, soja, gluten des biscuits et gaufrettes : Savour cherche les allergènes de chaque ingrédient et les additionne par parfum, y compris via ton mix de base. Les pâtes et produits qui varient selon la marque sont signalés : vérifie l’étiquette. Les allergènes font partie de Savour Pro.'
      ]
    ]
  }
};

export const IJS_RICH = {
  nl: {
    benefits: [
      ['Per 1000 g', 'Eén tik naar 4, 8 of 12 kg, met je eigen knoppen.'],
      ['Uit Excel', 'Procenten en gram netjes ingelezen, gratis.'],
      ['Werkvloer', 'Medewerkers zien alles en kunnen niets per ongeluk veranderen.']
    ],
    showcase: [
      shot(
        'importeren',
        'Recept toevoegen in Savour op de telefoon: importeren of zelf invoeren',
        'Je receptbladen in één keer',
        'Kies Recept importeren en zet je Excel-, Word- of PDF-bestand erin, ook met honderden recepten tegelijk. Je kijkt alles na voordat het wordt opgeslagen.'
      ),
      shot(
        'brigade',
        'Een keukenteam in Savour op de telefoon, met de eigenaar en een sous-chef',
        'Je team, je regels',
        'Nodig je medewerkers uit of maak zelf hun account, en kies per persoon Sous-chef, Kok of Werkvloer.'
      )
    ],
    faq: [
      [
        'Rekent Savour PAC, POD of de balans van mijn mix uit?',
        'Nee. Savour bewaart je recept zoals je het schreef, met je percentages, en rekent de hoeveelheden om. De balans maak jij; Savour verandert er niets aan.'
      ],
      [
        'Heeft elke medewerker Savour Pro nodig?',
        'Nee. Bekijken, omrekenen en printen in je team kan met een gratis account. Het team werkt zolang de eigenaar Savour Pro heeft. Wil je dat medewerkers ook bewerken, dan hebben zij Pro nodig of neem je een organisatieabonnement voor 5, 10 of 25 personen.'
      ],
      [
        'Wat kost het?',
        'Gratis tot 100 recepten. Savour Pro kost €2,99 per maand, €8,49 per 3 maanden of €29,99 per jaar (per maand en per 3 maanden komt er €0,29 transactiekosten bij). Nieuwe accounts krijgen 7 dagen Pro gratis.'
      ]
    ]
  },
  en: {
    benefits: [
      ['Per 1000 g', 'One tap to 4, 8 or 12 kg, with your own buttons.'],
      ['From Excel', 'Percentages and grams read in neatly, for free.'],
      ['Shop floor', 'Staff see everything and cannot change anything by accident.']
    ],
    showcase: [
      shot(
        'importeren',
        'Adding a recipe in Savour on a phone: import or enter it yourself',
        'Your recipe sheets in one go',
        'Choose Import recipe and add your Excel, Word or PDF file, even with hundreds of recipes at once. You check everything before it is saved.'
      ),
      shot(
        'brigade',
        'A kitchen team in Savour on a phone, with the owner and a sous-chef',
        'Your team, your rules',
        'Invite your staff or create their account yourself, and choose Sous-chef, Cook or Shop floor per person.'
      )
    ],
    faq: [
      [
        'Does Savour calculate PAC, POD or the balance of my mix?',
        'No. Savour keeps your recipe as you wrote it, with your percentages, and scales the quantities. You make the balance; Savour changes nothing about it.'
      ],
      [
        'Does every staff member need Savour Pro?',
        'No. Viewing, scaling and printing in your team work with a free account. The team works as long as the owner has Savour Pro. If staff should edit too, they need Pro or you take an organisation plan for 5, 10 or 25 people.'
      ],
      [
        'What does it cost?',
        'Free up to 100 recipes. Savour Pro costs €2.99 per month, €8.49 per 3 months or €29.99 per year (monthly and 3-monthly payments add a €0.29 transaction fee). New accounts get 7 days of Pro for free.'
      ]
    ]
  },
  de: {
    benefits: [
      ['Pro 1000 g', 'Ein Tipp auf 4, 8 oder 12 kg, mit deinen eigenen Tasten.'],
      ['Aus Excel', 'Prozent und Gramm sauber eingelesen, kostenlos.'],
      ['Arbeitsplatz', 'Mitarbeiter sehen alles und können nichts aus Versehen ändern.']
    ],
    showcase: [
      shot(
        'importeren',
        'Rezept hinzufügen in Savour auf dem Handy: importieren oder selbst eingeben',
        'Deine Rezeptblätter auf einmal',
        'Wähle Rezept importieren und füge deine Excel-, Word- oder PDF-Datei hinzu, auch mit Hunderten Rezepten auf einmal. Du prüfst alles, bevor es gespeichert wird.'
      ),
      shot(
        'brigade',
        'Ein Küchenteam in Savour auf dem Handy, mit Inhaber und Sous-Chef',
        'Dein Team, deine Regeln',
        'Lade deine Mitarbeiter ein oder lege ihr Konto selbst an, und wähle pro Person Sous-Chef, Koch oder Arbeitsplatz.'
      )
    ],
    faq: [
      [
        'Berechnet Savour PAC, POD oder die Balance meiner Mischung?',
        'Nein. Savour bewahrt dein Rezept so, wie du es geschrieben hast, mit deinen Prozenten, und rechnet die Mengen um. Die Balance machst du; Savour ändert nichts daran.'
      ],
      [
        'Braucht jeder Mitarbeiter Savour Pro?',
        'Nein. Ansehen, Umrechnen und Drucken im Team geht mit einem kostenlosen Konto. Das Team funktioniert, solange der Inhaber Savour Pro hat. Sollen Mitarbeiter auch bearbeiten, brauchen sie Pro oder du nimmst ein Organisationsabo für 5, 10 oder 25 Personen.'
      ],
      [
        'Was kostet es?',
        'Kostenlos bis 100 Rezepte. Savour Pro kostet 2,99 € pro Monat, 8,49 € pro 3 Monate oder 29,99 € pro Jahr (monatlich und vierteljährlich kommen 0,29 € Transaktionskosten hinzu). Neue Konten bekommen 7 Tage Pro gratis.'
      ]
    ]
  },
  es: {
    benefits: [
      ['Por 1000 g', 'De un toque a 4, 8 o 12 kg, con tus propios botones.'],
      ['Desde Excel', 'Porcentajes y gramos leídos con orden, gratis.'],
      ['Planta', 'Los empleados lo ven todo y no pueden cambiar nada sin querer.']
    ],
    showcase: [
      shot(
        'importeren',
        'Añadir una receta en Savour en el móvil: importar o escribirla tú',
        'Tus fichas de una vez',
        'Elige Importar receta y añade tu archivo de Excel, Word o PDF, también con cientos de recetas a la vez. Lo revisas todo antes de guardarlo.'
      ),
      shot(
        'brigade',
        'Un equipo de cocina en Savour en el móvil, con el propietario y un segundo de cocina',
        'Tu equipo, tus reglas',
        'Invita a tus empleados o crea tú su cuenta, y elige por persona Segundo de cocina, Cocinero o Planta.'
      )
    ],
    faq: [
      [
        '¿Savour calcula el PAC, el POD o el equilibrio de mi mezcla?',
        'No. Savour guarda tu receta tal como la escribiste, con tus porcentajes, y convierte las cantidades. El equilibrio lo haces tú; Savour no cambia nada.'
      ],
      [
        '¿Cada empleado necesita Savour Pro?',
        'No. Consultar, convertir e imprimir en tu equipo funciona con una cuenta gratuita. El equipo funciona mientras el propietario tenga Savour Pro. Si los empleados también deben editar, necesitan Pro o contratas un plan de organización para 5, 10 o 25 personas.'
      ],
      [
        '¿Cuánto cuesta?',
        'Gratis hasta 100 recetas. Savour Pro cuesta 2,99 € al mes, 8,49 € cada 3 meses o 29,99 € al año (en pagos mensuales y trimestrales se suman 0,29 € de gastos de transacción). Las cuentas nuevas tienen 7 días de Pro gratis.'
      ]
    ]
  },
  fr: {
    benefits: [
      ['Par 1000 g', 'En un geste vers 4, 8 ou 12 kg, avec tes propres boutons.'],
      ['Depuis Excel', 'Pourcentages et grammes lus proprement, gratuitement.'],
      ['Atelier', 'Les employés voient tout et ne peuvent rien changer par erreur.']
    ],
    showcase: [
      shot(
        'importeren',
        'Ajouter une recette dans Savour sur un téléphone : importer ou la saisir soi-même',
        'Tes fiches en une fois',
        'Choisis Importer une recette et ajoute ton fichier Excel, Word ou PDF, même avec des centaines de recettes à la fois. Tu vérifies tout avant l’enregistrement.'
      ),
      shot(
        'brigade',
        'Une équipe de cuisine dans Savour sur un téléphone, avec le propriétaire et un second',
        'Ton équipe, tes règles',
        'Invite tes employés ou crée toi-même leur compte, et choisis pour chacun Sous-chef, Cuisinier ou Atelier.'
      )
    ],
    faq: [
      [
        'Savour calcule-t-il le PAC, le POD ou l’équilibre de mon mix ?',
        'Non. Savour garde ta recette comme tu l’as écrite, avec tes pourcentages, et convertit les quantités. L’équilibre, c’est toi qui le fais ; Savour n’y change rien.'
      ],
      [
        'Chaque employé a-t-il besoin de Savour Pro ?',
        'Non. Consulter, convertir et imprimer dans ton équipe fonctionne avec un compte gratuit. L’équipe fonctionne tant que le propriétaire a Savour Pro. Si les employés doivent aussi modifier, ils ont besoin de Pro ou tu prends un abonnement organisation pour 5, 10 ou 25 personnes.'
      ],
      [
        'Combien ça coûte ?',
        'Gratuit jusqu’à 100 recettes. Savour Pro coûte 2,99 € par mois, 8,49 € par 3 mois ou 29,99 € par an (les paiements mensuels et trimestriels ajoutent 0,29 € de frais de transaction). Les nouveaux comptes ont 7 jours de Pro offerts.'
      ]
    ]
  }
};
