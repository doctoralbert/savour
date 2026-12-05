// Voor-wiepagina "Voor ijsmakers" (2026-12-05), in vijf talen. tools/build-seo.mjs zet hem na Patissiers.
// Algemeen vakjargon uit de ijsbereiding (basismix, pasteuriseren, rijpen, batchfreezer, harden, vitrine,
// variegato, inclusies, overrun, stabilisator, dextrose, invertsuiker, brix). Geen details van een bestaande
// klant: geen vaste opbrengst of vaste batchgroottes noemen. Alles klopt met de app:
// - omrekenen met de knoppen of een eigen factor (js/features/scale.js); basisrecepten koppelen;
// - importeren uit Excel, Word, PDF of foto via de Savour-lezer; de kok kijkt alles na vóór het opslaan;
// - keukenteam met Sous-chef, Kok of Werkvloer; medewerker met alleen een inlognaam (api/team-invite.js);
// - MEP-lijsten maken met Pro, afvinken voor iedereen; allergenen met Pro.
// Savour rekent geen PAC, POD of balans uit: dat staat eerlijk in de vragen.
// Foto's: nog geen eigen ijsfoto's (prompts in docs/beelden-gemini.md, ijs-*.jpg); tot die er zijn de patisseriefoto's.

const shot = (name, alt, title, text) => ({ shot: `/assets/app/${name}-{lang}.jpg`, alt, title, text });

export const IJS_AUDIENCE = {
  nl: {
    slug: 'voor-ijsmakers',
    menu: 'IJsmakers',
    short:
      'Van basismix tot vitrine: al je smaken op één plek, makkelijk te vermenigvuldigen en je hele zaak met dezelfde recepten.',
    title: 'Receptenapp voor ijsmakers en ijssalons | Savour',
    desc: 'Savour voor ijsmakers en ijssalons: basismixen, roomijs, gelato, sorbetto en semifreddo op één plek, recepten met dezelfde opbrengst die je met één tik vermenigvuldigt, allergenen per smaak en een MEP-lijst van pasteur tot vitrine.',
    h1: 'Voor ijsmakers',
    lead: 'Een ijsmix is een balans van suikers, vet, eiwit en droge stof, met de juiste stabilisator en emulgator. Savour bewaart elk recept precies zoals je het schreef, van de basis tot de variegato, en rekent het om naar de batch die je vandaag draait.',
    sections: [
      [
        'Van basismix tot vitrine',
        'Witte en gele basis, roomijs, gelato, sorbetto, semifreddo, ijstaarten en coupes, sauzen, variegati en inclusies: alles in één receptenboek, ingedeeld zoals jouw zaak werkt. Een map per seizoen, een voor de vitrine en een voor de basis. Koppel je basismix aan de smaken die erop voortbouwen, dan tellen de allergenen van de basis vanzelf mee.'
      ],
      [
        'Dezelfde opbrengst, makkelijk vermenigvuldigen',
        'Zet al je recepten op dezelfde opbrengst, dan vermenigvuldig je ze in Savour met één tik: twee keer, drie keer of met een eigen factor voor wat er vandaag in de batchfreezer moet. Alle grammen rekenen mee, ook de dextrose, de invertsuiker en de stabilisator waar het om een paar gram gaat. Het originele recept blijft altijd staan.'
      ],
      [
        'Van pasteur tot vitrine in je MEP-lijst',
        'Pasteuriseren, laten rijpen, draaien, afvullen in bakken, harden in de schokvriezer en de vitrine aanvullen: zet het in een MEP-lijst en je team vinkt af, live op elke telefoon. Zo ziet de volgende ploeg meteen welke mix nog rijpt en welke smaken op moeten. MEP-lijsten maak je met Savour Pro; afvinken kan iedereen.'
      ],
      [
        'Je recepten importeren',
        'Staan je recepten in Excel, Word, een PDF of in een schrift vol vlekken? De Savour-lezer leest ze in en jij kijkt alles na voordat er iets wordt opgeslagen. Notities als de brix van een sorbet, de rijptijd of de overrun zet je gewoon bij het recept. Savour verzint nooit een getal.'
      ],
      [
        'Iedereen in de zaak dezelfde recepten',
        'Maak een team voor je zaak (in Savour heet dat een keukenteam) en kies per medewerker wat die mag: Sous-chef bewerkt mee, Kok kijkt mee en heeft een eigen receptenboek, Werkvloer ziet alle recepten van de zaak en kan omrekenen en printen, maar niets per ongeluk veranderen. Heeft iemand geen e-mailadres voor het werk, dan maak je zelf een account met alleen een inlognaam. Zo draait iedereen dezelfde mix, ook de seizoenskracht.'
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
    short:
      'From base mix to display case: all your flavours in one place, easy to multiply, and your whole shop on the same recipes.',
    title: 'Recipe app for ice cream makers and gelato shops | Savour',
    desc: 'Savour for ice cream makers and gelato shops: base mixes, ice cream, gelato, sorbetto and semifreddo in one place, recipes with the same yield that you multiply with one tap, allergens per flavour and a prep list from pasteuriser to display case.',
    h1: 'For ice cream makers',
    lead: 'An ice cream mix is a balance of sugars, fat, protein and solids, with the right stabiliser and emulsifier. Savour keeps every recipe exactly as you wrote it, from the base to the variegato, and scales it to the batch you are churning today.',
    sections: [
      [
        'From base mix to display case',
        'White and yellow bases, ice cream, gelato, sorbetto, semifreddo, ice cream cakes and sundaes, sauces, variegates and inclusions: all in one recipe book, organised the way your shop works. A folder per season, one for the display case and one for your bases. Link your base mix to the flavours built on it, and the allergens of the base count along automatically.'
      ],
      [
        'Same yield, easy to multiply',
        'Give all your recipes the same yield and you multiply them in Savour with one tap: twice, three times or by your own factor for what has to go into the batch freezer today. Every gram follows, including the dextrose, invert sugar and stabiliser where only a few grams matter. The original recipe always stays.'
      ],
      [
        'From pasteuriser to display case on your prep list',
        'Pasteurising, ageing, churning, filling pans, hardening in the blast freezer and restocking the display case: put it on a prep list and your team ticks it off, live on every phone. The next shift sees at once which mix is still ageing and which flavours are running low. You create prep lists with Savour Pro; anyone can tick them off.'
      ],
      [
        'Import your recipes',
        'Are your recipes in Excel, Word, a PDF or a stained notebook? The Savour reader reads them in and you check everything before anything is saved. Notes such as the brix of a sorbet, the ageing time or the overrun simply go with the recipe. Savour never invents a number.'
      ],
      [
        'Everyone in the shop on the same recipes',
        'Create a team for your shop (in Savour it is called a kitchen team) and choose per person what they may do: a Sous-chef edits along, a Cook follows along and has their own recipe book, Shop floor sees all the shop’s recipes and can scale and print, but cannot change anything by accident. If someone has no work email address, you create an account with just a login name. So everyone churns the same mix, including the seasonal staff.'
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
    short:
      'Von der Grundmischung bis zur Vitrine: alle Sorten an einem Ort, leicht zu vervielfachen und dein ganzer Betrieb mit denselben Rezepten.',
    title: 'Rezept-App für Eismacher und Eisdielen | Savour',
    desc: 'Savour für Eismacher und Eisdielen: Grundmischungen, Milcheis, Gelato, Sorbetto und Semifreddo an einem Ort, Rezepte mit derselben Ausbeute, die du mit einem Tipp vervielfachst, Allergene pro Sorte und eine MEP-Liste vom Pasteur bis zur Vitrine.',
    h1: 'Für Eismacher',
    lead: 'Eine Eismischung ist eine Balance aus Zucker, Fett, Eiweiß und Trockenmasse, mit dem richtigen Stabilisator und Emulgator. Savour bewahrt jedes Rezept genau so, wie du es geschrieben hast, von der Basis bis zum Variegato, und rechnet es auf die Charge um, die du heute frierst.',
    sections: [
      [
        'Von der Grundmischung bis zur Vitrine',
        'Weiße und gelbe Basis, Milcheis, Gelato, Sorbetto, Semifreddo, Eistorten und Eisbecher, Saucen, Variegati und Einlagen: alles in einem Rezeptbuch, geordnet so, wie dein Betrieb arbeitet. Ein Ordner pro Saison, einer für die Vitrine und einer für die Basis. Verknüpfe deine Grundmischung mit den Sorten, die darauf aufbauen, dann zählen die Allergene der Basis von selbst mit.'
      ],
      [
        'Gleiche Ausbeute, leicht zu vervielfachen',
        'Gib allen Rezepten dieselbe Ausbeute, dann vervielfachst du sie in Savour mit einem Tipp: doppelt, dreifach oder mit einem eigenen Faktor für das, was heute in den Batchfreezer muss. Alle Gramm rechnen mit, auch Dextrose, Invertzucker und Stabilisator, wo es um wenige Gramm geht. Das Originalrezept bleibt immer stehen.'
      ],
      [
        'Vom Pasteur bis zur Vitrine in deiner MEP-Liste',
        'Pasteurisieren, reifen lassen, frieren, in Wannen abfüllen, im Schockfroster härten und die Vitrine auffüllen: setz es auf eine MEP-Liste und dein Team hakt ab, live auf jedem Handy. So sieht die nächste Schicht sofort, welche Mischung noch reift und welche Sorten nachmüssen. MEP-Listen erstellst du mit Savour Pro; abhaken kann jeder.'
      ],
      [
        'Deine Rezepte importieren',
        'Stehen deine Rezepte in Excel, Word, einem PDF oder einem fleckigen Heft? Der Savour-Leser liest sie ein und du prüfst alles, bevor etwas gespeichert wird. Notizen wie den Brix eines Sorbets, die Reifezeit oder den Aufschlag schreibst du einfach zum Rezept. Savour erfindet nie eine Zahl.'
      ],
      [
        'Alle im Betrieb mit denselben Rezepten',
        'Erstelle ein Team für deinen Betrieb (in Savour heißt das Küchenteam) und wähle pro Person, was sie darf: Sous-Chef bearbeitet mit, Koch schaut mit und hat ein eigenes Rezeptbuch, Arbeitsplatz sieht alle Rezepte des Betriebs und kann umrechnen und drucken, aber nichts aus Versehen ändern. Hat jemand keine dienstliche E-Mail-Adresse, legst du selbst ein Konto mit nur einem Anmeldenamen an. So friert jeder dieselbe Mischung, auch die Saisonkraft.'
      ],
      [
        'Allergene pro Sorte',
        'Milch und Ei in der Basis, Nüsse in Pistazie und Haselnuss, Erdnuss, Soja, Gluten aus Keksen und Waffeln: Savour sucht die Allergene jeder Zutat heraus und zählt sie pro Sorte zusammen, auch über deine Grundmischung. Pasten und Markenprodukte, die je nach Marke abweichen, werden markiert: prüfe das Etikett. Allergene gehören zu Savour Pro.'
      ]
    ]
  },
  es: {
    slug: 'es/para-heladeros',
    menu: 'Heladeros',
    short:
      'De la base a la vitrina: todos tus sabores en un solo lugar, fáciles de multiplicar y toda tu heladería con las mismas recetas.',
    title: 'App de recetas para heladeros y heladerías | Savour',
    desc: 'Savour para heladeros y heladerías: bases, helados, gelato, sorbetto y semifreddo en un solo lugar, recetas con el mismo rendimiento que multiplicas de un toque, alérgenos por sabor y una lista MEP del pasteurizador a la vitrina.',
    h1: 'Para heladeros',
    lead: 'Una mezcla de helado es un equilibrio de azúcares, grasa, proteína y sólidos, con el estabilizante y el emulgente adecuados. Savour guarda cada receta tal como la escribiste, de la base al variegato, y la convierte al lote que mantecas hoy.',
    sections: [
      [
        'De la base a la vitrina',
        'Base blanca y amarilla, helado, gelato, sorbetto, semifreddo, tartas heladas y copas, salsas, variegatos e inclusiones: todo en un recetario, ordenado como trabaja tu heladería. Una carpeta por temporada, una para la vitrina y otra para las bases. Vincula tu base a los sabores que parten de ella y los alérgenos de la base cuentan solos.'
      ],
      [
        'Mismo rendimiento, fácil de multiplicar',
        'Da a todas tus recetas el mismo rendimiento y en Savour las multiplicas de un toque: por dos, por tres o por tu propio factor para lo que hoy entra en la mantecadora. Todos los gramos se recalculan, también la dextrosa, el azúcar invertido y el estabilizante donde cuentan pocos gramos. La receta original siempre se queda.'
      ],
      [
        'Del pasteurizador a la vitrina en tu lista MEP',
        'Pasteurizar, madurar, mantecar, llenar cubetas, endurecer en el abatidor y reponer la vitrina: ponlo en una lista MEP y tu equipo lo marca, en directo en cada móvil. El siguiente turno ve enseguida qué mezcla sigue madurando y qué sabores faltan. Las listas MEP se crean con Savour Pro; marcarlas puede cualquiera.'
      ],
      [
        'Importa tus recetas',
        '¿Tienes tus recetas en Excel, Word, un PDF o un cuaderno lleno de manchas? El lector de Savour las lee y tú lo revisas todo antes de guardar nada. Notas como los brix de un sorbete, el tiempo de maduración o el overrun van simplemente con la receta. Savour nunca inventa un número.'
      ],
      [
        'Toda la heladería con las mismas recetas',
        'Crea un equipo para tu heladería (en Savour se llama equipo de cocina) y elige por persona lo que puede hacer: Segundo de cocina edita, Cocinero consulta y tiene su propio recetario, Planta ve todas las recetas de la heladería y puede convertir e imprimir, pero no cambiar nada sin querer. Si alguien no tiene correo del trabajo, creas tú una cuenta solo con un nombre de usuario. Así todos mantecan la misma mezcla, también el personal de temporada.'
      ],
      [
        'Alérgenos por sabor',
        'Leche y huevo en la base, frutos secos en el pistacho y la avellana, cacahuete, soja, gluten de galletas y barquillos: Savour busca los alérgenos de cada ingrediente y los suma por sabor, también a través de tu base. Las pastas y productos que cambian según la marca se marcan: revisa la etiqueta. Los alérgenos forman parte de Savour Pro.'
      ]
    ]
  },
  fr: {
    slug: 'fr/pour-glaciers',
    menu: 'Glaciers',
    short:
      'Du mix de base à la vitrine : tous tes parfums au même endroit, faciles à multiplier et toute ta maison avec les mêmes recettes.',
    title: 'Appli de recettes pour glaciers et glaceries | Savour',
    desc: 'Savour pour les glaciers : mix de base, crèmes glacées, gelato, sorbets et semifreddo au même endroit, des recettes au même rendement que tu multiplies en un geste, les allergènes par parfum et une liste MEP du pasteurisateur à la vitrine.',
    h1: 'Pour les glaciers',
    lead: 'Un mix de glace est un équilibre entre sucres, matière grasse, protéines et extrait sec, avec le bon stabilisant et le bon émulsifiant. Savour garde chaque recette exactement comme tu l’as écrite, de la base au variegato, et la convertit pour le turbinage du jour.',
    sections: [
      [
        'Du mix de base à la vitrine',
        'Base blanche et base jaune, crèmes glacées, gelato, sorbets, semifreddo, entremets glacés et coupes, sauces, marbrures et inclusions : tout dans un seul livre de recettes, rangé comme ta maison travaille. Un dossier par saison, un pour la vitrine et un pour les bases. Relie ton mix de base aux parfums qui en partent, et les allergènes de la base comptent d’eux-mêmes.'
      ],
      [
        'Même rendement, facile à multiplier',
        'Donne à toutes tes recettes le même rendement et tu les multiplies dans Savour en un geste : par deux, par trois ou avec ton propre facteur pour ce qui passe aujourd’hui en turbine. Tous les grammes suivent, y compris le dextrose, le sucre inverti et le stabilisant, là où quelques grammes comptent. La recette d’origine reste toujours.'
      ],
      [
        'Du pasteurisateur à la vitrine dans ta liste MEP',
        'Pasteuriser, laisser maturer, turbiner, remplir les bacs, durcir en cellule de surgélation et regarnir la vitrine : mets-le dans une liste MEP et ton équipe coche, en direct sur chaque téléphone. L’équipe suivante voit tout de suite quel mix est encore en maturation et quels parfums manquent. Les listes MEP se créent avec Savour Pro ; tout le monde peut cocher.'
      ],
      [
        'Importe tes recettes',
        'Tes recettes sont dans Excel, Word, un PDF ou un cahier taché ? Le lecteur Savour les lit et tu vérifies tout avant que rien ne soit enregistré. Des notes comme le brix d’un sorbet, le temps de maturation ou le foisonnement vont simplement avec la recette. Savour n’invente jamais un chiffre.'
      ],
      [
        'Toute la maison avec les mêmes recettes',
        'Crée une équipe pour ta maison (dans Savour, cela s’appelle une équipe de cuisine) et choisis pour chacun ce qu’il peut faire : Sous-chef modifie, Cuisinier consulte et a son propre livre de recettes, Atelier voit toutes les recettes de la maison et peut convertir et imprimer, sans rien changer par erreur. Quelqu’un n’a pas d’adresse e-mail professionnelle ? Tu crées toi-même un compte avec un simple identifiant. Ainsi tout le monde turbine le même mix, saisonniers compris.'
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
      ['Eén opbrengst', 'Al je recepten gelijk, met één tik vermenigvuldigd.'],
      ['Basis tot vitrine', 'Basismix, smaken, sauzen en variegati in één boek.'],
      ['Werkvloer', 'Medewerkers zien alles en kunnen niets per ongeluk veranderen.']
    ],
    showcase: [
      shot(
        'importeren',
        'Recept toevoegen in Savour op de telefoon: importeren of zelf invoeren',
        'Je recepten in één keer',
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
        'Nee. Savour bewaart je recept zoals je het schreef en rekent de hoeveelheden om. De balans maak jij; Savour verandert er niets aan.'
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
      ['One yield', 'All your recipes alike, multiplied with one tap.'],
      ['Base to display', 'Base mix, flavours, sauces and variegates in one book.'],
      ['Shop floor', 'Staff see everything and cannot change anything by accident.']
    ],
    showcase: [
      shot(
        'importeren',
        'Adding a recipe in Savour on a phone: import or enter it yourself',
        'Your recipes in one go',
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
        'No. Savour keeps your recipe as you wrote it and scales the quantities. You make the balance; Savour changes nothing about it.'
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
      ['Eine Ausbeute', 'Alle Rezepte gleich, mit einem Tipp vervielfacht.'],
      ['Basis bis Vitrine', 'Grundmischung, Sorten, Saucen und Variegati in einem Buch.'],
      ['Arbeitsplatz', 'Mitarbeiter sehen alles und können nichts aus Versehen ändern.']
    ],
    showcase: [
      shot(
        'importeren',
        'Rezept hinzufügen in Savour auf dem Handy: importieren oder selbst eingeben',
        'Deine Rezepte auf einmal',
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
        'Nein. Savour bewahrt dein Rezept so, wie du es geschrieben hast und rechnet die Mengen um. Die Balance machst du; Savour ändert nichts daran.'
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
      ['Un rendimiento', 'Todas tus recetas iguales, multiplicadas de un toque.'],
      ['Base a vitrina', 'Base, sabores, salsas y variegatos en un recetario.'],
      ['Planta', 'Los empleados lo ven todo y no pueden cambiar nada sin querer.']
    ],
    showcase: [
      shot(
        'importeren',
        'Añadir una receta en Savour en el móvil: importar o escribirla tú',
        'Tus recetas de una vez',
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
        'No. Savour guarda tu receta tal como la escribiste y convierte las cantidades. El equilibrio lo haces tú; Savour no cambia nada.'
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
      ['Un rendement', 'Toutes tes recettes pareilles, multipliées en un geste.'],
      ['Base à vitrine', 'Mix de base, parfums, sauces et marbrures dans un livre.'],
      ['Atelier', 'Les employés voient tout et ne peuvent rien changer par erreur.']
    ],
    showcase: [
      shot(
        'importeren',
        'Ajouter une recette dans Savour sur un téléphone : importer ou la saisir soi-même',
        'Tes recettes en une fois',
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
        'Non. Savour garde ta recette comme tu l’as écrite et convertit les quantités. L’équilibre, c’est toi qui le fais ; Savour n’y change rien.'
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
