// De ingevulde mep-lijsten bij het blog "Mep-lijst voorbeeld" (tools/site-blog-mep-voorbeeld.mjs) en de PDF
// (tools/blog-mep-pdf.mjs). Rekenvoorbeelden: per bord × aantal = klaarzetten. De som staat hier, niet in de teksten.
// Een regel: [nl, en, de, es, fr, per bord, eenheid (g, ml of st), aantal].
export const LANGS = ['nl', 'en', 'de', 'es', 'fr'];
export const STATIONS = [
  {
    name: [
      'Garde-manger (koude kant)',
      'Garde manger (cold section)',
      'Garde-manger (kalte Küche)',
      'Cuarto frío',
      'Garde-manger (froid)'
    ],
    rows: [
      [
        'Gravlax, gesneden',
        'Gravlax, sliced',
        'Graved Lachs, geschnitten',
        'Gravlax, en lonchas',
        'Gravlax, tranché',
        60,
        'g',
        40
      ],
      [
        'Gemarineerde biet',
        'Marinated beetroot',
        'Marinierte Rote Bete',
        'Remolacha marinada',
        'Betterave marinée',
        50,
        'g',
        40
      ],
      [
        'Citroendressing',
        'Lemon dressing',
        'Zitronendressing',
        'Vinagreta de limón',
        'Vinaigrette au citron',
        20,
        'ml',
        40
      ],
      [
        'Kruidensalade, gewassen',
        'Herb salad, washed',
        'Kräutersalat, gewaschen',
        'Ensalada de hierbas, lavada',
        'Salade d’herbes, lavée',
        10,
        'g',
        40
      ],
      ['Croutons', 'Croutons', 'Croûtons', 'Picatostes', 'Croûtons', 5, 'g', 40]
    ]
  },
  {
    name: [
      'Groente en garnituur',
      'Vegetables and garnish',
      'Beilagen (Entremetier)',
      'Guarniciones',
      'Légumes et garnitures'
    ],
    rows: [
      [
        'Aardappelmousseline',
        'Potato mousseline',
        'Kartoffelpüree',
        'Puré de patata',
        'Mousseline de pommes de terre',
        90,
        'g',
        40
      ],
      [
        'Geglaceerde wortel',
        'Glazed carrots',
        'Glasierte Karotten',
        'Zanahoria glaseada',
        'Carottes glacées',
        3,
        'st',
        40
      ],
      [
        'Spinazie, gewassen',
        'Spinach, washed',
        'Spinat, gewaschen',
        'Espinacas, lavadas',
        'Épinards, lavés',
        80,
        'g',
        40
      ],
      ['Krokante ui', 'Crispy onions', 'Röstzwiebeln', 'Cebolla crujiente', 'Oignons frits', 8, 'g', 40],
      ['Kruidenolie', 'Herb oil', 'Kräuteröl', 'Aceite de hierbas', 'Huile aux herbes', 5, 'ml', 40]
    ]
  },
  {
    name: ['Vlees en vis', 'Meat and fish', 'Fleisch und Fisch', 'Carne y pescado', 'Viande et poisson'],
    rows: [
      [
        'Zalmfilet, geportioneerd',
        'Salmon fillet, portioned',
        'Lachsfilet, portioniert',
        'Salmón, en raciones',
        'Filet de saumon, portionné',
        160,
        'g',
        22
      ],
      [
        'Eendenborst, ingesneden',
        'Duck breast, scored',
        'Entenbrust, eingeschnitten',
        'Magret, con cortes en la piel',
        'Magret de canard, quadrillé',
        180,
        'g',
        18
      ],
      ['Beurre blanc', 'Beurre blanc', 'Beurre blanc', 'Beurre blanc', 'Beurre blanc', 30, 'ml', 22],
      ['Kalfsjus', 'Veal jus', 'Kalbsjus', 'Jugo de ternera', 'Jus de veau', 40, 'ml', 18],
      ['Citroenpartjes', 'Lemon wedges', 'Zitronenspalten', 'Gajos de limón', 'Quartiers de citron', 1, 'st', 22]
    ]
  },
  {
    name: ['Patisserie', 'Pastry', 'Patisserie', 'Pastelería', 'Pâtisserie'],
    rows: [
      [
        'Chocolademousse',
        'Chocolate mousse',
        'Mousse au Chocolat',
        'Mousse de chocolate',
        'Mousse au chocolat',
        80,
        'g',
        35
      ],
      [
        'Hazelnootcrumble',
        'Hazelnut crumble',
        'Haselnusscrumble',
        'Crumble de avellana',
        'Crumble noisette',
        15,
        'g',
        35
      ],
      ['Vanille-ijs', 'Vanilla ice cream', 'Vanilleeis', 'Helado de vainilla', 'Glace vanille', 50, 'g', 35],
      ['Karamelsaus', 'Caramel sauce', 'Karamellsauce', 'Salsa de caramelo', 'Sauce caramel', 20, 'ml', 35],
      [
        'Frambozencoulis',
        'Raspberry coulis',
        'Himbeercoulis',
        'Coulis de frambuesa',
        'Coulis de framboise',
        15,
        'ml',
        35
      ]
    ]
  },
  {
    name: ['Bar', 'Bar', 'Bar', 'Barra', 'Bar'],
    rows: [
      [
        'Citroensap, vers',
        'Lemon juice, fresh',
        'Zitronensaft, frisch',
        'Zumo de limón, natural',
        'Jus de citron, frais',
        25,
        'ml',
        30
      ],
      [
        'Suikersiroop 1:1',
        'Sugar syrup 1:1',
        'Zuckersirup 1:1',
        'Jarabe simple 1:1',
        'Sirop de sucre 1:1',
        20,
        'ml',
        30
      ],
      [
        'Negroni, voorgemengd',
        'Negroni, pre-mixed',
        'Negroni, vorgemischt',
        'Negroni, premezclado',
        'Negroni, prémélangé',
        90,
        'ml',
        15
      ],
      ['Sinaasappelzest', 'Orange zest', 'Orangenzesten', 'Piel de naranja', 'Zestes d’orange', 1, 'st', 15]
    ]
  }
];
const PIECES = { nl: 'stuks', en: 'pcs', de: 'Stück', es: 'uds.', fr: 'pièces' };
const dec = (x, lang) => (lang === 'en' ? String(x) : String(x).replace('.', ','));
export const amount = (x, unit, lang) => {
  if (unit === 'st')
    return `${x} ${x === 1 && lang === 'nl' ? 'stuk' : x === 1 && lang === 'en' ? 'pc' : x === 1 && lang === 'es' ? 'ud.' : x === 1 && lang === 'fr' ? 'pièce' : PIECES[lang]}`;
  if (x >= 1000) return `${dec(Math.round(x) / 1000, lang)} ${unit === 'g' ? 'kg' : 'l'}`;
  return `${x} ${unit}`;
};
export const stationRows = (s, lang) =>
  s.rows.map(r => [r[LANGS.indexOf(lang)], amount(r[5], r[6], lang), String(r[7]), amount(r[5] * r[7], r[6], lang)]);
export const HEAD = {
  nl: ['Onderdeel', 'Per bord', 'Aantal', 'Klaarzetten'],
  en: ['Item', 'Per plate', 'Number', 'To prepare'],
  de: ['Komponente', 'Pro Teller', 'Anzahl', 'Vorbereiten'],
  es: ['Elemento', 'Por plato', 'Número', 'Preparar'],
  fr: ['Élément', 'Par assiette', 'Nombre', 'À préparer']
};
