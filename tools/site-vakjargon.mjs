// Vakjargon per voor-wiepagina (2026-12-05): één extra blok onderaan elke pagina, in vijf talen, met de woorden die
// de doelgroep zelf gebruikt (banqueting, chef de partie, entremets, pre-batch, ...). tools/build-seo.mjs voegt het
// toe aan de secties. Alleen wat Savour echt doet: recepten met onderdelen en basisrecepten, omrekenen op
// porties/stuks/opbrengst, MEP-lijsten per post met couverts, rollen in een keukenteam, kookmodus en printen.
// De ijsmakerspagina (tools/site-ijs.mjs) heeft het jargon al in de tekst.

export const AUDIENCE_JARGON = {
  chefs: {
    nl: [
      'In de taal van jouw keuken',
      'Fond brun, jus de veau, beurre blanc, een sauce vierge: koppel je basisrecepten aan je gerechten, dan tellen ook hun allergenen mee. Elk gerecht is een receptuur of fiche technique met een opbrengst in porties of couverts. Je chef de partie op de saucier-post of het garde-manger zet zijn mise-en-place op een MEP-lijst, en tijdens de rush leest iedereen het recept groot in de kookmodus, gewoon aan de pass.'
    ],
    en: [
      'In the language of your kitchen',
      'Fond brun, veal jus, beurre blanc, a sauce vierge: link your base recipes to your dishes and their allergens count too. Every dish is a recipe spec or fiche technique with a yield in portions or covers. Your chef de partie on sauce or garde manger puts their mise en place on a prep list, and during the rush everyone reads the recipe in large text in cook mode, right at the pass.'
    ],
    de: [
      'In der Sprache deiner Küche',
      'Fond brun, Kalbsjus, Beurre blanc, eine Sauce vierge: verknüpfe deine Grundrezepte mit deinen Gerichten, dann zählen auch ihre Allergene mit. Jedes Gericht ist eine Rezeptur mit einer Menge in Portionen oder Couverts. Dein Chef de Partie am Saucier-Posten oder im Garde-Manger setzt seine Mise en place auf eine MEP-Liste, und im Stress liest jeder das Rezept groß im Kochmodus, direkt am Pass.'
    ],
    es: [
      'En el idioma de tu cocina',
      'Fondo oscuro, jugo de ternera, beurre blanc, una sauce vierge: vincula tus recetas base a tus platos y sus alérgenos también cuentan. Cada plato es una ficha técnica con un rendimiento en raciones o cubiertos. Tu jefe de partida en salsas o en cuarto frío pone su mise en place en una lista MEP, y en pleno servicio todos leen la receta en grande en el modo cocina, junto al pase.'
    ],
    fr: [
      'Dans la langue de ta cuisine',
      'Fond brun, jus de veau, beurre blanc, une sauce vierge : relie tes recettes de base à tes plats et leurs allergènes comptent aussi. Chaque plat est une fiche technique avec un rendement en portions ou en couverts. Ton chef de partie au poste saucier ou au garde-manger met sa mise en place sur une liste MEP, et pendant le coup de feu chacun lit la recette en grand en mode cuisine, directement au passe.'
    ]
  },
  brigade: {
    nl: [
      'Van chef tot commis',
      'Executive chef, sous-chef, chef de partie, commis en stagiair: in een keukenteam kies je per persoon wat die mag, van bewerken tot alleen bekijken. Elke post (garde-manger, entremetier, saucier, patisserie) heeft zijn eigen MEP-lijst die live wordt afgevinkt tot de pass klaar is voor de eerste bon. Bij de briefing of de overdracht tussen lunch- en dinerservice staat alles er al: niemand hoeft het uit zijn hoofd te weten.'
    ],
    en: [
      'From chef to commis',
      'Executive chef, sous-chef, chef de partie, commis and intern: in a kitchen team you choose per person what they may do, from editing to viewing only. Every section (garde manger, entremetier, sauce, pastry) has its own prep list, ticked off live until the pass is ready for the first ticket. At the briefing or the handover between lunch and dinner service everything is already there: nobody has to know it by heart.'
    ],
    de: [
      'Vom Chef bis zum Commis',
      'Küchenchef, Sous-Chef, Chef de Partie, Commis und Praktikant: in einem Küchenteam wählst du pro Person, was sie darf, vom Bearbeiten bis nur Ansehen. Jeder Posten (Garde-Manger, Entremetier, Saucier, Pâtisserie) hat seine eigene MEP-Liste, die live abgehakt wird, bis der Pass für den ersten Bon bereit ist. Beim Briefing oder bei der Übergabe zwischen Mittag- und Abendservice steht alles schon da: niemand muss es auswendig wissen.'
    ],
    es: [
      'Del jefe de cocina al commis',
      'Jefe de cocina, segundo, jefe de partida, commis y practicante: en un equipo de cocina eliges por persona qué puede hacer, desde editar hasta solo consultar. Cada partida (cuarto frío, entremetier, salsas, pastelería) tiene su propia lista MEP, que se marca en directo hasta que el pase está listo para la primera comanda. En la reunión previa o en el relevo entre el servicio de mediodía y el de noche todo está ya ahí: nadie tiene que saberlo de memoria.'
    ],
    fr: [
      'Du chef au commis',
      'Chef de cuisine, second, chef de partie, commis et stagiaire : dans une équipe de cuisine, tu choisis pour chaque personne ce qu’elle peut faire, de modifier à seulement consulter. Chaque poste (garde-manger, entremetier, saucier, pâtisserie) a sa propre liste MEP, cochée en direct jusqu’à ce que le passe soit prêt pour le premier bon. Au briefing ou à la relève entre le service du midi et celui du soir, tout est déjà là : personne ne doit le connaître par cœur.'
    ]
  },
  patisserie: {
    nl: [
      'Van entremets tot viennoiserie',
      'Een entremet bouw je op uit onderdelen: biscuit, insert, crémeux, mousse en glaçage miroir, elk met een eigen basisrecept. Zo ook je petits fours, je ganache voor bonbons, je pâte à choux, sablé breton en de tourage van je croissantdeeg. Reken om op het aantal stuks of taarten, en zet in de MEP-lijst wat er vandaag moet: afwegen, lamineren, rijzen, afbakken en afwerken.'
    ],
    en: [
      'From entremets to viennoiserie',
      'You build an entremet from components: sponge, insert, crémeux, mousse and mirror glaze, each with its own base recipe. The same goes for your petits fours, your ganache for bonbons, your choux pastry, sablé breton and the lamination of your croissant dough. Scale by the number of pieces or cakes, and put today’s jobs on the prep list: scaling, laminating, proving, baking off and finishing.'
    ],
    de: [
      'Von Entremets bis Viennoiserie',
      'Ein Entremet baust du aus Komponenten auf: Biskuit, Einlage, Crémeux, Mousse und Spiegelglasur, jede mit eigenem Grundrezept. Genauso deine Petits Fours, deine Ganache für Pralinen, Brandteig, Sablé breton und das Tourieren deines Croissantteigs. Rechne nach Stück oder Torten um und setz auf die MEP-Liste, was heute ansteht: abwiegen, tourieren, gehen lassen, abbacken und fertigstellen.'
    ],
    es: [
      'De los entremets a la bollería',
      'Un entremet lo montas por elaboraciones: bizcocho, inserción, cremoso, mousse y glaseado espejo, cada uno con su propia receta base. Igual tus petits fours, tu ganache para bombones, la pasta choux, el sablé bretón y el laminado de tu masa de cruasán. Convierte por unidades o por tartas, y pon en la lista MEP lo que toca hoy: pesar, laminar, fermentar, hornear y terminar.'
    ],
    fr: [
      'De l’entremets à la viennoiserie',
      'Tu montes un entremets par éléments : biscuit, insert, crémeux, mousse et glaçage miroir, chacun avec sa propre recette de base. De même pour tes petits fours, ta ganache pour bonbons, ta pâte à choux, ton sablé breton et le tourage de ta pâte à croissant. Convertis à la pièce ou au nombre de gâteaux, et mets sur la liste MEP ce qu’il faut aujourd’hui : peser, tourer, pousser, cuire et finir.'
    ]
  },
  catering: {
    nl: [
      'Van banqueting tot walking dinner',
      'Banqueting, walking dinner, buffet, staand diner, bruiloft of bedrijfsfeest: elk event heeft zijn eigen aantallen. Zet per event de couverts per kaart, van amuses en fingerfood tot hoofdgang en dessert, en zet de productie in de centrale keuken en het regenereren en uitserveren op locatie in je MEP-lijst. Gastronorms vullen, chafing dishes klaarzetten, de koelwagen laden: je team vinkt af. Wijzigen de aantallen van de offerte, dan pas je de couverts aan en de lijst rekent mee.'
    ],
    en: [
      'From banqueting to walking dinner',
      'Banqueting, walking dinner, buffet, standing dinner, wedding or corporate event: every event has its own numbers. Set the covers per menu for each event, from canapés and finger food to main course and dessert, and put production in the central kitchen and regenerating and plating on site on your prep list. Filling gastronorms, setting up chafing dishes, loading the refrigerated van: your team ticks it off. When the numbers in the quote change, adjust the covers and the list follows.'
    ],
    de: [
      'Vom Bankett bis zum Walking Dinner',
      'Bankett, Walking Dinner, Buffet, Stehempfang, Hochzeit oder Firmenfeier: jedes Event hat seine eigenen Zahlen. Lege pro Event die Couverts pro Karte fest, von Amuse-Bouches und Fingerfood bis Hauptgang und Dessert, und setz die Produktion in der Zentralküche und das Regenerieren und Anrichten vor Ort auf deine MEP-Liste. Gastronormbehälter füllen, Chafing Dishes aufbauen, den Kühlwagen beladen: dein Team hakt ab. Ändern sich die Zahlen im Angebot, passt du die Couverts an und die Liste rechnet mit.'
    ],
    es: [
      'Del banquete al walking dinner',
      'Banquetes, walking dinner, bufé, cóctel, boda o evento de empresa: cada evento tiene sus propias cifras. Fija por evento los cubiertos por menú, de los aperitivos y el finger food al principal y el postre, y pon en tu lista MEP la producción en la cocina central y la regeneración y el emplatado en el lugar. Llenar gastronorms, montar los chafing dishes, cargar el camión frigorífico: tu equipo lo marca. Si cambian las cifras del presupuesto, ajustas los cubiertos y la lista se recalcula.'
    ],
    fr: [
      'Du banquet au walking dinner',
      'Banquet, walking dinner, buffet, cocktail dînatoire, mariage ou séminaire : chaque événement a ses propres chiffres. Fixe par événement les couverts par carte, des amuse-bouches et pièces cocktail au plat et au dessert, et mets sur ta liste MEP la production en cuisine centrale ainsi que la remise en température et le dressage sur place. Remplir les bacs gastronormes, installer les chafing dishes, charger le camion frigorifique : ton équipe coche. Si les chiffres du devis changent, tu ajustes les couverts et la liste suit.'
    ]
  },
  bar: {
    nl: [
      'Achter de bar',
      'Build, stir, shake of throw; cordials, oleo saccharum, shrubs, fat washes en clarified punch: je specs staan in Savour zoals je ze maakt. Reken je pre-batch om voor de service, met de dilution erbij als die in je spec staat, en zet citrus persen, garnish snijden, ijs en de back bar aanvullen in je MEP-lijst voor de opening. Voor de barista: dosering, ratio en extractietijd van je espresso of cold brew bewaar je gewoon bij het recept.'
    ],
    en: [
      'Behind the bar',
      'Build, stir, shake or throw; cordials, oleo saccharum, shrubs, fat washes and clarified punch: your specs are in Savour the way you make them. Scale your pre-batch for service, with the dilution included if it is in your spec, and put squeezing citrus, cutting garnish, ice and restocking the back bar on your prep list before opening. For the barista: keep the dose, ratio and extraction time of your espresso or cold brew right with the recipe.'
    ],
    de: [
      'Hinter der Bar',
      'Build, Stir, Shake oder Throw; Cordials, Oleo Saccharum, Shrubs, Fat Washes und Clarified Punch: deine Specs stehen in Savour so, wie du sie machst. Rechne deinen Pre-Batch für den Service um, mit der Verwässerung, wenn sie in deiner Spec steht, und setz Zitrus pressen, Garnitur schneiden, Eis und das Auffüllen der Backbar auf deine MEP-Liste vor der Öffnung. Für Baristas: Dosis, Ratio und Extraktionszeit deines Espressos oder Cold Brews bewahrst du einfach beim Rezept.'
    ],
    es: [
      'Detrás de la barra',
      'Directo, refrescado, agitado o lanzado; cordiales, oleo saccharum, shrubs, fat washes y clarified punch: tus specs están en Savour tal como las preparas. Convierte tu pre-batch para el servicio, con la dilución incluida si está en tu spec, y pon en tu lista MEP exprimir cítricos, cortar garnish, el hielo y reponer la contrabarra antes de abrir. Para el barista: guarda la dosis, el ratio y el tiempo de extracción de tu espresso o cold brew junto a la receta.'
    ],
    fr: [
      'Derrière le bar',
      'Build, stir, shake ou throw ; cordials, oleo saccharum, shrubs, fat washes et clarified punch : tes specs sont dans Savour comme tu les fais. Convertis ton pré-batch pour le service, avec la dilution si elle figure dans ta spec, et mets presser les agrumes, couper les garnitures, la glace et le réassort du back bar sur ta liste MEP avant l’ouverture. Pour le barista : garde la dose, le ratio et le temps d’extraction de ton espresso ou de ton cold brew avec la recette.'
    ]
  }
};
