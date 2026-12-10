// Beurre blanc voor de animatie bovenaan de startpagina (tools/build-seo.mjs, heroLive): hetzelfde recept als in de
// demo (js/data/demo-recipes.js, key 'beurre'), met de knoppen en koppen zoals de app ze in elke taal toont
// (tools/vertalingen.mjs). Per ingrediënt: [aantal, eenheid, rest]; bij 2× rekent Savour alleen het getal om
// (gecontroleerd met scaleIngredient in de demo: "2 sjalotten" → "4 sjalotten", "250 gram" → "500 gram").
// all/find/library: de bibliotheek zoals in de demo (alfabetisch zoals de app sorteert, de eerste dertien recepten;
// 1 = favoriet, gouden ster), met het aantal, de knop "Alle" boven de letters en "Kookmodus sluiten" voor de telefoon.
// x4: de hoeveelheden bij Eigen factor 4, precies zoals de app ze in de demo toont (de app rekent eenheden soms om:
// 5 eetlepels × 4 = 300 ml, in het Engels 1 ¼ cups).
export const HERO_BEURRE = {
  nl: {
    all: 'Alle recepten',
    find: 'Zoek in al je recepten...',
    library: [
      ['Beurre blanc', 1],
      ['Beurre noisette', 0],
      ['Bloemkoolcrème', 0],
      ['Brioche', 0],
      ['Chocolademousse', 0],
      ['Citroengel', 0],
      ['Crème anglaise', 1],
      ['Dashi vinaigrette', 0],
      ['Eendenjus', 0],
      ['Financiers', 0],
      ['Garnalenbisque', 0],
      ['Gazpacho', 0],
      ['Gepekelde rode ui', 0]
    ],
    count: '21 recepten',
    alle: 'Alle',
    closeCook: 'Kookmodus sluiten',
    cat: 'Sauzen',
    yieldLabel: 'Opbrengst',
    yieldUnit: 'personen',
    x4: ['8', '4 deciliter', '300 ml', '1000 gram', '', ''],
    ingredients: [
      [2, '', 'sjalotten, fijngesnipperd'],
      [1, 'deciliter', 'droge witte wijn'],
      [5, 'eetlepels', 'witte wijnazijn'],
      [250, 'gram', 'koude roomboter, in blokjes'],
      [0, '', 'zout naar smaak'],
      [0, '', 'witte peper naar smaak']
    ],
    steps: [
      'Breng sjalot, wijn en azijn aan de kook en laat inkoken tot er ongeveer 2 eetlepels vocht over is.',
      'Zet het vuur laag en klop de boter blokje voor blokje erdoor, tot de saus gebonden en glanzend is.',
      'Laat de saus niet meer koken. Passeer door een fijne zeef en breng op smaak met zout en peper.',
      'Direct serveren of maximaal een uur au bain-marie warm houden.'
    ],
    ui: {
      cook: 'Kookmodus',
      edit: 'Bewerken',
      print: 'Printen',
      share: 'Delen',
      convert: 'Omrekenen',
      original: 'Origineel',
      ingredients: 'Ingrediënten',
      method: 'Bereiding',
      nav: ['Recepten', 'Mappen', 'Keukenteams', 'Tools'],
      search: 'Zoek recepten, ingrediënten, componenten, technieken...',
      add: 'Recept toevoegen',
      mine: 'Mijn Savour',
      sync: 'Live op laptop en telefoon'
    }
  },
  en: {
    all: 'All recipes',
    find: 'Search all your recipes...',
    library: [
      ['Beurre blanc', 1],
      ['Brioche', 0],
      ['Brown butter', 0],
      ['Buttermilk ice cream', 0],
      ['Cauliflower purée', 0],
      ['Chocolate mousse', 0],
      ['Crème anglaise', 1],
      ['Dashi vinaigrette', 0],
      ['Duck jus', 0],
      ['Financiers', 0],
      ['Gazpacho', 0],
      ['Herb oil', 0],
      ['Hollandaise', 0]
    ],
    count: '21 recipes',
    alle: 'All',
    closeCook: 'Exit cooking mode',
    cat: 'Sauces',
    yieldLabel: 'Yield',
    yieldUnit: 'portions',
    x4: ['8', '4 decilitre', '1 ¼ cups', '1000 grams', '', ''],
    ingredients: [
      [2, '', 'shallots, finely chopped'],
      [1, 'decilitre', 'dry white wine'],
      [5, 'tablespoons', 'white wine vinegar'],
      [250, 'grams', 'cold butter, diced'],
      [0, '', 'salt to taste'],
      [0, '', 'white pepper to taste']
    ],
    steps: [
      'Bring the shallot, wine and vinegar to the boil and reduce until about 2 tablespoons of liquid remain.',
      'Turn the heat down low and whisk in the butter cube by cube until the sauce is bound and glossy.',
      'Do not let the sauce boil again. Pass through a fine sieve and season with salt and pepper.',
      'Serve straight away or keep warm in a bain-marie for up to an hour.'
    ],
    ui: {
      cook: 'Cooking mode',
      edit: 'Edit',
      print: 'Print',
      share: 'Share',
      convert: 'Convert',
      original: 'Original',
      ingredients: 'Ingredients',
      method: 'Method',
      nav: ['Recipes', 'Folders', 'Kitchen teams', 'Tools'],
      search: 'Search recipes, ingredients, components, techniques...',
      add: 'Add recipe',
      mine: 'My Savour',
      sync: 'Live on laptop and phone'
    }
  },
  de: {
    all: 'Alle Rezepte',
    find: 'In allen Rezepten suchen...',
    library: [
      ['Beurre blanc', 1],
      ['Blumenkohlcreme', 0],
      ['Brioche', 0],
      ['Buttermilcheis', 0],
      ['Dashi-Vinaigrette', 0],
      ['Eingelegte rote Zwiebeln', 0],
      ['Entenjus', 0],
      ['Financiers', 0],
      ['Garnelenbisque', 0],
      ['Gazpacho', 0],
      ['Gemüsebrühe', 0],
      ['Graved Lachs', 0],
      ['Kalbsfond', 1]
    ],
    count: '21 Rezepte',
    alle: 'Alle',
    closeCook: 'Kochmodus beenden',
    cat: 'Saucen',
    yieldLabel: 'Ergibt',
    yieldUnit: 'Personen',
    x4: ['8', '4 Deziliter', '300 ml', '1000 Gramm', '', ''],
    ingredients: [
      [2, '', 'Schalotten, fein gewürfelt'],
      [1, 'Deziliter', 'trockener Weißwein'],
      [5, 'Esslöffel', 'Weißweinessig'],
      [250, 'Gramm', 'kalte Butter, in Würfeln'],
      [0, '', 'Salz nach Geschmack'],
      [0, '', 'weißer Pfeffer nach Geschmack']
    ],
    steps: [
      'Schalotte, Wein und Essig aufkochen und einkochen, bis etwa 2 Esslöffel Flüssigkeit übrig sind.',
      'Die Hitze reduzieren und die Butter Würfel für Würfel einrühren, bis die Sauce gebunden und glänzend ist.',
      'Die Sauce nicht mehr kochen lassen. Durch ein feines Sieb passieren und mit Salz und Pfeffer abschmecken.',
      'Sofort servieren oder höchstens eine Stunde im Wasserbad warm halten.'
    ],
    ui: {
      cook: 'Kochmodus',
      edit: 'Bearbeiten',
      print: 'Drucken',
      share: 'Teilen',
      convert: 'Umrechnen',
      original: 'Original',
      ingredients: 'Zutaten',
      method: 'Zubereitung',
      nav: ['Rezepte', 'Ordner', 'Küchenteams', 'Werkzeuge'],
      search: 'Rezepte, Zutaten, Komponenten, Techniken suchen...',
      add: 'Rezept hinzufügen',
      mine: 'Mein Savour',
      sync: 'Live auf Laptop und Handy'
    }
  },
  es: {
    all: 'Todas las recetas',
    find: 'Buscar en todas tus recetas...',
    library: [
      ['Aceite de hierbas', 0],
      ['Beurre blanc', 1],
      ['Bisque de gambas', 0],
      ['Brioche', 0],
      ['Caldo de verduras', 0],
      ['Cebolla roja encurtida', 0],
      ['Crema de coliflor', 0],
      ['Crema inglesa', 1],
      ['Financiers', 0],
      ['Fondo de ternera', 1],
      ['Gazpacho', 0],
      ['Gel de limón', 0],
      ['Gravlax de salmón', 0]
    ],
    count: '21 recetas',
    alle: 'Todas',
    closeCook: 'Salir del modo cocina',
    cat: 'Salsas',
    yieldLabel: 'Rendimiento',
    yieldUnit: 'personas',
    x4: ['8', '4 decilitro', '300 ml', '1000 gramos', '', ''],
    ingredients: [
      [2, '', 'chalotas, picadas finas'],
      [1, 'decilitro', 'de vino blanco seco'],
      [5, 'cucharadas', 'de vinagre de vino blanco'],
      [250, 'gramos', 'de mantequilla fría, en dados'],
      [0, '', 'sal al gusto'],
      [0, '', 'pimienta blanca al gusto']
    ],
    steps: [
      'Lleva a ebullición la chalota, el vino y el vinagre y reduce hasta que queden unas 2 cucharadas de líquido.',
      'Baja el fuego y monta la mantequilla dado a dado, hasta que la salsa esté ligada y brillante.',
      'No dejes que la salsa vuelva a hervir. Cuela por un colador fino y sazona con sal y pimienta.',
      'Sirve enseguida o mantén al baño maría como máximo una hora.'
    ],
    ui: {
      cook: 'Modo cocina',
      edit: 'Editar',
      print: 'Imprimir',
      share: 'Compartir',
      convert: 'Recalcular',
      original: 'Original',
      ingredients: 'Ingredientes',
      method: 'Preparación',
      nav: ['Recetas', 'Carpetas', 'Equipos de cocina', 'Herramientas'],
      search: 'Buscar recetas, ingredientes, componentes, técnicas...',
      add: 'Añadir receta',
      mine: 'Mi Savour',
      sync: 'En directo en portátil y móvil'
    }
  },
  fr: {
    all: 'Toutes les recettes',
    find: 'Rechercher dans toutes tes recettes...',
    library: [
      ['Beurre blanc', 1],
      ['Beurre noisette', 0],
      ['Bisque de crevettes', 0],
      ['Bouillon de légumes', 0],
      ['Brioche', 0],
      ['Crème anglaise', 1],
      ['Crème de chou-fleur', 0],
      ['Financiers', 0],
      ['Fond de veau', 1],
      ['Gaspacho', 0],
      ['Gel de citron', 0],
      ['Glace au lait ribot', 0],
      ['Gravlax de saumon', 0]
    ],
    count: '21 recettes',
    alle: 'Alle',
    closeCook: 'Quitter le mode cuisine',
    cat: 'Sauces',
    yieldLabel: 'Rendement',
    yieldUnit: 'personnes',
    x4: ['8', '4 décilitre', '300 ml', '1000 grammes', '', ''],
    ingredients: [
      [2, '', 'échalotes, finement ciselées'],
      [1, 'décilitre', 'de vin blanc sec'],
      [5, 'cuillères à soupe', 'de vinaigre de vin blanc'],
      [250, 'grammes', 'de beurre froid, en dés'],
      [0, '', 'sel à volonté'],
      [0, '', 'poivre blanc à volonté']
    ],
    steps: [
      'Porte à ébullition l’échalote, le vin et le vinaigre et fais réduire jusqu’à environ 2 cuillères à soupe de liquide.',
      'Baisse le feu et monte le beurre dé par dé au fouet, jusqu’à ce que la sauce soit liée et brillante.',
      'Ne fais plus bouillir la sauce. Passe au chinois fin et assaisonne de sel et de poivre.',
      'Sers aussitôt ou garde au bain-marie une heure au maximum.'
    ],
    ui: {
      cook: 'Mode cuisine',
      edit: 'Modifier',
      print: 'Imprimer',
      share: 'Partager',
      convert: 'Convertir',
      original: 'Original',
      ingredients: 'Ingrédients',
      method: 'Préparation',
      nav: ['Recettes', 'Dossiers', 'Équipes de cuisine', 'Outils'],
      search: 'Rechercher recettes, ingrédients, composants, techniques...',
      add: 'Ajouter une recette',
      mine: 'Mon Savour',
      sync: 'En direct sur ordinateur et téléphone'
    }
  }
};
