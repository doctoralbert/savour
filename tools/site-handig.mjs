import { TOOLS } from './site-gereedschap.mjs';
// Links tussen de artikelen en vanaf de startpagina. Google bezoekt vooral pagina's waar andere pagina's naar verwijzen:
// in december 2026 waren 35 nieuwere pagina's nog nooit bezocht, omdat bijna niets ernaar linkte (docs/plan-seo-geo-december-2026.md).

// "Lees ook" onder een artikel: wat bij het onderwerp past (post-id's, de eerste drie die live zijn). Een nieuw artikel? Geef het hier een regel en zet
// het bij twee of drie andere artikelen (een ingepland artikel mag ook: het verschijnt pas als het live is). Staat een artikel er niet in, dan komen de volgende drie uit het archief.
export const READ_NEXT = {
  'mep-voorbeeld': ['mep', 'omzet', 'grootkeuken', 'catering'],
  inkoopprijzen: ['foodcost-berekenen', 'omzet', 'foodcost-live', 'gewichten'],
  omzet: ['kosten', 'inkoopprijzen', 'mep-voorbeeld', 'cijfers'],
  importeren: ['import', 'notes', 'paprika', 'excel'],
  klantdelen: ['sharing', 'omrekenen', 'allergenregels', 'rezepturblatt'],
  excel: ['importeren', 'choose', 'rezepturblatt', 'grootkeuken'],
  grootkeuken: ['standard', 'scaling', 'excel', 'allergenregels'],
  'foodcost-live': ['foodcost-berekenen', 'inkoopprijzen', 'verkoopprijs', 'gewichten', 'kosten'],
  gewichten: ['omrekenen', 'scaling', 'patisserie', 'rezepturblatt'],
  rondleiding: ['import', 'mep', 'allergenen', 'werkvloer'],
  werkvloer: ['onboarding', 'sharing', 'rezepturblatt', 'team'],
  verkoopprijs: ['foodcost-live', 'foodcost-berekenen', 'kosten', 'rezepturblatt'],
  allergenregels: ['allergenen', 'rezepturblatt', 'catering'],
  rezepturblatt: ['standard', 'excel', 'allergenregels', 'verkoopprijs', 'scaling'],
  catering: ['mep', 'grootkeuken', 'allergenregels', 'bar'],
  patisserie: ['omrekenen', 'gewichten', 'ijs', 'bar', 'scaling', 'rezepturblatt', 'allergenregels', 'verkoopprijs'],
  ijs: ['omrekenen', 'patisserie', 'werkvloer', 'scaling'],
  bar: ['verkoopprijs', 'mep', 'catering', 'allergenregels'],
  mep: ['mep-voorbeeld', 'catering', 'bar', 'werkvloer', 'patisserie'],
  'foodcost-berekenen': ['foodcost-live', 'inkoopprijzen', 'verkoopprijs', 'kosten', 'rezepturblatt'],
  community: ['rondleiding', 'roadmap', 'sharing'],
  'ai-horeca': ['trust', 'notes', 'cijfers'],
  foodcost: ['foodcost-live', 'verkoopprijs', 'foodcost-berekenen', 'kosten'],
  kosten: ['omzet', 'verkoopprijs', 'inkoopprijzen', 'foodcost-berekenen', 'cijfers'],
  allergenen: ['allergenregels', 'rezepturblatt', 'ijs', 'patisserie'],
  cijfers: ['omzet', 'kosten', 'verkoopprijs', 'hospitality'],
  kerntemperaturen: ['sous-vide', 'allergenregels', 'rezepturblatt', 'verkoopprijs'],
  'sous-vide': ['kerntemperaturen', 'rezepturblatt', 'verkoopprijs'],
  paprika: ['vergelijking', 'overzetten', 'choose'],
  vergelijking: ['paprika', 'choose', 'overzetten', 'rondleiding'],
  overzetten: ['paprika', 'importeren', 'import', 'notes', 'rondleiding'],
  database: ['structure', 'offline', 'hospitality'],
  messy: ['folders', 'structure', 'rezepturblatt'],
  sharedfolders: ['sharing', 'werkvloer', 'team'],
  standard: ['rezepturblatt', 'grootkeuken', 'scaling', 'onboarding'],
  logo: ['rezepturblatt', 'standard', 'database'],
  offline: ['database', 'werkvloer', 'sharing'],
  choose: ['vergelijking', 'excel', 'paprika', 'rondleiding', 'hospitality'],
  hospitality: ['database', 'grootkeuken', 'choose', 'standard'],
  team: ['werkvloer', 'sharedfolders', 'onboarding'],
  folders: ['structure', 'messy', 'patisserie'],
  sharing: ['werkvloer', 'klantdelen', 'sharedfolders', 'team'],
  roadmap: ['community', 'rondleiding', 'foodcost'],
  onboarding: ['werkvloer', 'mep-voorbeeld', 'rezepturblatt', 'standard'],
  omrekenen: ['scaling', 'grootkeuken', 'gewichten', 'rezepturblatt', 'ijs', 'verkoopprijs', 'patisserie'],
  scaling: ['omrekenen', 'gewichten', 'rezepturblatt', 'bar', 'patisserie'],
  import: ['importeren', 'overzetten', 'excel', 'paprika', 'notes', 'rezepturblatt'],
  trust: ['ai-horeca', 'notes', 'import'],
  notes: ['importeren', 'import', 'trust', 'patisserie'],
  structure: ['folders', 'messy', 'rezepturblatt']
};

// Startpagina: naslag die ook zonder account werkt; het gratis gereedschap (tools/site-gereedschap.mjs) staat erboven. Per taal de kop, daarna [post-id, naam, korte uitleg].
export const HOME_HANDY = {
  nl: {
    title: 'Handig in elke keuken',
    items: [
      ['rezepturblatt', 'Receptuurblad', 'Wat erop hoort, met een leeg voorbeeld om over te nemen.'],
      ['allergenregels', 'Allergenenregels', 'De 14 allergenen en wat de wet vraagt in Nederland en België.'],
      ['kerntemperaturen', 'Kerntemperaturen', 'Vlees, gevogelte, vis en schaaldieren in één overzicht.'],
      ['sous-vide', 'Sous-vide', 'Temperaturen en tijden per product.']
    ]
  },
  en: {
    title: 'Handy in any kitchen',
    items: [
      ['rezepturblatt', 'Recipe card template', 'What belongs on it, with a blank template to copy.'],
      ['allergenregels', 'Allergen rules', 'The 14 allergens and what the law asks in the UK and EU.'],
      ['kerntemperaturen', 'Core temperatures', 'Meat, poultry, fish and shellfish at a glance.'],
      ['sous-vide', 'Sous vide', 'Temperatures and times per product.']
    ]
  },
  de: {
    title: 'Praktisch für jede Küche',
    items: [
      ['rezepturblatt', 'Rezepturblatt', 'Was darauf gehört, mit leerer Vorlage zum Übernehmen.'],
      ['allergenregels', 'Allergenkennzeichnung', 'Die 14 Allergene und die Regeln in DE, AT und CH.'],
      ['kerntemperaturen', 'Kerntemperaturen', 'Fleisch, Geflügel, Fisch und Meeresfrüchte auf einen Blick.'],
      ['sous-vide', 'Sous-vide', 'Temperaturen und Zeiten pro Produkt.']
    ]
  },
  es: {
    title: 'Útil en cualquier cocina',
    items: [
      ['rezepturblatt', 'Hoja de receta', 'Qué debe llevar, con una plantilla en blanco para copiar.'],
      ['allergenregels', 'Normativa de alérgenos', 'Los 14 alérgenos y lo que exige la ley en España.'],
      ['kerntemperaturen', 'Temperaturas internas', 'Carne, aves, pescado y marisco en un solo vistazo.'],
      ['sous-vide', 'Sous vide', 'Temperaturas y tiempos por producto.']
    ]
  },
  fr: {
    title: 'Utile dans toutes les cuisines',
    items: [
      ['rezepturblatt', 'Fiche recette', 'Ce qu’elle doit contenir, avec un modèle vierge à reprendre.'],
      [
        'allergenregels',
        'Règles sur les allergènes',
        'Les 14 allergènes et ce que demande la loi en France, en Belgique et en Suisse.'
      ],
      ['kerntemperaturen', 'Températures à cœur', 'Viande, volaille, poisson et fruits de mer en un coup d’œil.'],
      ['sous-vide', 'Sous vide', 'Températures et temps par produit.']
    ]
  }
};

// Extra regel onder een functiepagina (PAGE_MORE, op functie-id) of onder een artikel (POST_MORE, op post-id):
// [adres, naam, korte uitleg].
const MEP_GUIDE = {
  nl: ['handleiding-mep-lijsten', 'Handleiding mep-lijsten', 'Stap voor stap: een lijst maken, afvinken en printen.'],
  en: ['en/guide-prep-lists', 'Prep list guide', 'Step by step: make a list, tick it off and print it.'],
  de: ['de/handbuch-mep-listen', 'Handbuch MEP-Listen', 'Schritt für Schritt: Liste erstellen, abhaken und drucken.'],
  es: ['es/manual-listas-mep', 'Manual de listas MEP', 'Paso a paso: crear una lista, marcarla e imprimirla.'],
  fr: ['fr/manuel-listes-mep', 'Manuel des listes MEP', 'Pas à pas : créer une liste, la cocher et l’imprimer.']
};
export const ALLERGEN_LIST = {
  nl: [
    'ingredientenlijst-allergenen',
    'Ingrediëntenlijst met allergenen',
    'Zoek een ingrediënt op en zie welke allergenen erin zitten.'
  ],
  en: [
    'en/ingredient-list-allergens',
    'Ingredient list with allergens',
    'Look up an ingredient and see which allergens it contains.'
  ],
  de: [
    'de/zutatenliste-allergene',
    'Zutatenliste mit Allergenen',
    'Zutat nachschlagen und sehen, welche Allergene sie enthält.'
  ],
  es: [
    'es/lista-ingredientes-alergenos',
    'Lista de ingredientes con alérgenos',
    'Busca un ingrediente y mira qué alérgenos contiene.'
  ],
  fr: [
    'fr/liste-ingredients-allergenes',
    'Liste d’ingrédients avec allergènes',
    'Cherche un ingrédient et vois quels allergènes il contient.'
  ]
};
const PAPRIKA = {
  nl: [
    'alternatief-voor-paprika',
    'Alternatief voor Paprika',
    'Paprika en Savour naast elkaar, voor wie in een professionele keuken werkt.'
  ],
  en: [
    'en/paprika-alternative',
    'Paprika alternative',
    'Paprika and Savour side by side, for anyone working in a professional kitchen.'
  ],
  de: [
    'de/paprika-alternative',
    'Alternative zu Paprika',
    'Paprika und Savour nebeneinander, für alle in einer Profiküche.'
  ],
  es: [
    'es/alternativa-a-paprika',
    'Alternativa a Paprika',
    'Paprika y Savour lado a lado, para quien trabaja en una cocina profesional.'
  ],
  fr: [
    'fr/alternative-a-paprika',
    'Alternative à Paprika',
    'Paprika et Savour côte à côte, pour qui travaille en cuisine professionnelle.'
  ]
};
const tool = id =>
  Object.fromEntries(
    ['nl', 'en', 'de', 'es', 'fr'].map(l => {
      const x = TOOLS.find(q => q.id === id)[l];
      return [l, [x.slug, x.menu, x.short]];
    })
  );
export const PAGE_MORE = { scale: tool('omrekenen'), mep: MEP_GUIDE, allergens: ALLERGEN_LIST, digitise: PAPRIKA };
export const POST_MORE = {
  allergenregels: ALLERGEN_LIST,
  allergenen: ALLERGEN_LIST,
  vergelijking: PAPRIKA,
  choose: PAPRIKA,
  overzetten: PAPRIKA,
  import: PAPRIKA
};
