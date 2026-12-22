// Gratis foodcost calculator op de website (eigen pagina, tools/site-gereedschap.mjs). Wordt door js/site.js
// alleen geladen op een pagina met <div class="fc-calc">. Eenvoudig en los van de app: niets wordt opgeslagen behalve
// in deze browser (localStorage). De uitgebreide calculator in Savour (vanuit recepten, prijslijsten van leveranciers)
// is een apart project (docs/opdracht-foodcost-calculator.md).
// Opbouw: links de invoer in compacte rijen, rechts het resultaat dat meeschuift. Printen geeft een net blad op één
// liggend A4 (tabel en uitkomsten als tekst, geen invulvakken).
// Rekenregels: kosten van een regel = hoeveelheid (in g, ml of stuks) × inkoopprijs per g/ml/stuk ÷ opbrengst.
// Een regel zonder prijs of hoeveelheid, of met een eenheid die niet bij de prijs past, geeft geen uitkomst.
(function () {
  var T = {
    nl: {
      dish: 'Gerecht',
      dishPh: 'Bijv. risotto met paddenstoelen',
      portions: 'Porties',
      currency: 'Valuta',
      ing: 'Ingrediënt',
      qty: 'Hoeveelheid',
      unit: 'Eenheid',
      price: 'Inkoopprijs',
      per: 'Per',
      yield: 'Opbrengst',
      cost: 'Kosten',
      add: '+ Ingrediënt',
      remove: 'Verwijderen',
      example: 'Voorbeeld',
      reset: 'Leegmaken',
      print: 'Printen',
      result: 'Resultaat',
      total: 'Kosten recept',
      perPortion: 'Kostprijs per portie',
      target: 'Doel-foodcost',
      advice: 'Adviesprijs zonder btw',
      vat: 'Btw',
      adviceVat: 'Adviesprijs met btw',
      menu: 'Je kaartprijs zonder btw',
      menuPh: '0,00',
      actual: 'Foodcost met jouw prijs',
      margin: 'Marge per bord',
      incomplete: function (n) {
        return n === 1
          ? '1 regel mist nog een prijs of hoeveelheid; de uitkomst volgt als alles compleet is.'
          : n + ' regels missen nog een prijs of hoeveelheid; de uitkomst volgt als alles compleet is.';
      },
      mismatch: 'Eenheid past niet bij de prijs',
      empty: 'Vul links je ingrediënten in.',
      piece: 'stuk',
      pieceShort: 'st',
      exampleNote: 'Voorbeeld met verzonnen inkoopprijzen, uit het artikel Foodcost berekenen.',
      saved: 'Wordt alleen in deze browser bewaard.',
      ingPh: 'Bijv. boter',
      vatDefault: '9',
      made: 'Gemaakt met de gratis foodcost calculator van Savour',
      printed: 'Geprint op',
      excl: 'zonder btw',
      modeDish: 'Gerecht',
      modeBase: 'Basisrecept',
      basePh: 'Bijv. kalfsjus',
      name: 'Naam',
      pack: 'Verpakking',
      waste: 'Afval',
      ings: 'Ingrediënten',
      steps: 'Bereiding',
      addStep: '+ Stap',
      stepPh: 'Beschrijf deze stap',
      noSteps: 'Zet de bereiding erbij, dan staat alles bij elkaar op de print.',
      makes: 'Dit recept maakt',
      reduce: 'Inkoken',
      reduceHint: 'Voor sauzen, fonds en confit: hoeveel blijft er na het inkoken over?',
      left: 'Blijft over',
      baseHint:
        'Een basisrecept verkoop je niet los: je ziet wat het kost per kilo, liter of stuk, om in je gerechten te gebruiken.',
      costPer: 'Kostprijs per',
      live: 'Live berekening',
      priceEx: 'Verkoopprijs zonder btw',
      priceIn: 'Verkoopprijs met btw',
      auto: 'Auto',
      ownShort: 'Eigen',
      autoHint: 'Uitgerekend met je doel-foodcost. Tik op het slotje om zelf een prijs te kiezen.',
      ownHint: 'Je eigen kaartprijs met btw. Tik op het slotje om weer uit te rekenen.',
      lockAuto: 'Zelf een prijs kiezen',
      lockOwn: 'Weer uitrekenen',
      fc: 'Foodcost',
      within: 'Binnen je doel',
      above: 'Boven je doel',
      settings: 'Instellingen',
      round: 'Afgeronde prijzen met btw',
      perDay: 'Porties per dag',
      marginDay: 'Marge per dag',
      marginMonth: 'Marge per maand (30 dagen)',
      portionsHint: 'Hoeveel porties maak je van deze hoeveelheden?'
    },
    en: {
      dish: 'Dish',
      dishPh: 'E.g. mushroom risotto',
      portions: 'Portions',
      currency: 'Currency',
      ing: 'Ingredient',
      qty: 'Quantity',
      unit: 'Unit',
      price: 'Purchase price',
      per: 'Per',
      yield: 'Yield',
      cost: 'Cost',
      add: '+ Ingredient',
      remove: 'Remove',
      example: 'Example',
      reset: 'Clear',
      print: 'Print',
      result: 'Result',
      total: 'Recipe cost',
      perPortion: 'Cost per portion',
      target: 'Target food cost',
      advice: 'Suggested price before tax',
      vat: 'Tax',
      adviceVat: 'Suggested price with tax',
      menu: 'Your menu price before tax',
      menuPh: '0.00',
      actual: 'Food cost at your price',
      margin: 'Margin per plate',
      incomplete: function (n) {
        return n === 1
          ? '1 line is missing a price or quantity; the result follows once everything is complete.'
          : n + ' lines are missing a price or quantity; the result follows once everything is complete.';
      },
      mismatch: 'Unit does not match the price',
      empty: 'Enter your ingredients on the left.',
      piece: 'piece',
      pieceShort: 'pc',
      exampleNote: 'Example with made-up purchase prices, from the article How to calculate food cost.',
      saved: 'Only saved in this browser.',
      ingPh: 'E.g. butter',
      vatDefault: '',
      made: 'Made with the free food cost calculator by Savour',
      printed: 'Printed on',
      excl: 'before tax',
      modeDish: 'Dish',
      modeBase: 'Base recipe',
      basePh: 'E.g. veal jus',
      name: 'Name',
      pack: 'Pack size',
      waste: 'Waste',
      ings: 'Ingredients',
      steps: 'Method',
      addStep: '+ Step',
      stepPh: 'Describe this step',
      noSteps: 'Add the method, so everything is together on the printout.',
      makes: 'This recipe makes',
      reduce: 'Reduce',
      reduceHint: 'For sauces, stocks and confit: how much is left after reducing?',
      left: 'Remaining',
      baseHint:
        'You don’t sell a base recipe on its own: you see what it costs per kilo, litre or piece, to use in your dishes.',
      costPer: 'Cost per',
      live: 'Live calculation',
      priceEx: 'Selling price before tax',
      priceIn: 'Selling price with tax',
      auto: 'Auto',
      ownShort: 'Own',
      autoHint: 'Calculated from your target food cost. Tap the lock to set your own price.',
      ownHint: 'Your own menu price with tax. Tap the lock to calculate again.',
      lockAuto: 'Set your own price',
      lockOwn: 'Calculate again',
      fc: 'Food cost',
      within: 'Within your target',
      above: 'Above your target',
      settings: 'Settings',
      round: 'Rounded prices with tax',
      perDay: 'Portions per day',
      marginDay: 'Margin per day',
      marginMonth: 'Margin per month (30 days)',
      portionsHint: 'How many portions do these quantities make?'
    },
    de: {
      dish: 'Gericht',
      dishPh: 'Z. B. Pilzrisotto',
      portions: 'Portionen',
      currency: 'Währung',
      ing: 'Zutat',
      qty: 'Menge',
      unit: 'Einheit',
      price: 'Einkaufspreis',
      per: 'Pro',
      yield: 'Ausbeute',
      cost: 'Kosten',
      add: '+ Zutat',
      remove: 'Entfernen',
      example: 'Beispiel',
      reset: 'Leeren',
      print: 'Drucken',
      result: 'Ergebnis',
      total: 'Kosten Rezeptur',
      perPortion: 'Wareneinsatz pro Portion',
      target: 'Ziel-Wareneinsatz',
      advice: 'Preisvorschlag netto',
      vat: 'MwSt.',
      adviceVat: 'Preisvorschlag brutto',
      menu: 'Dein Kartenpreis netto',
      menuPh: '0,00',
      actual: 'Wareneinsatz mit deinem Preis',
      margin: 'Rohertrag pro Teller',
      incomplete: function (n) {
        return n === 1
          ? '1 Zeile hat noch keinen Preis oder keine Menge; das Ergebnis folgt, sobald alles vollständig ist.'
          : n + ' Zeilen haben noch keinen Preis oder keine Menge; das Ergebnis folgt, sobald alles vollständig ist.';
      },
      mismatch: 'Einheit passt nicht zum Preis',
      empty: 'Trag links deine Zutaten ein.',
      piece: 'Stück',
      pieceShort: 'Stk',
      exampleNote: 'Beispiel mit ausgedachten Einkaufspreisen, aus dem Artikel Wareneinsatz berechnen.',
      saved: 'Wird nur in diesem Browser gespeichert.',
      ingPh: 'Z. B. Butter',
      vatDefault: '',
      made: 'Erstellt mit dem kostenlosen Wareneinsatz-Rechner von Savour',
      printed: 'Gedruckt am',
      excl: 'netto',
      modeDish: 'Gericht',
      modeBase: 'Grundrezept',
      basePh: 'Z. B. Kalbsjus',
      name: 'Name',
      pack: 'Packung',
      waste: 'Abfall',
      ings: 'Zutaten',
      steps: 'Zubereitung',
      addStep: '+ Schritt',
      stepPh: 'Beschreibe diesen Schritt',
      noSteps: 'Füge die Zubereitung hinzu, dann steht alles zusammen auf dem Ausdruck.',
      makes: 'Dieses Rezept ergibt',
      reduce: 'Einkochen',
      reduceHint: 'Für Saucen, Fonds und Confit: Wie viel bleibt nach dem Einkochen übrig?',
      left: 'Bleibt übrig',
      baseHint:
        'Ein Grundrezept verkaufst du nicht einzeln: Du siehst, was es pro Kilo, Liter oder Stück kostet, für deine Gerichte.',
      costPer: 'Kosten pro',
      live: 'Live-Berechnung',
      priceEx: 'Verkaufspreis netto',
      priceIn: 'Verkaufspreis brutto',
      auto: 'Auto',
      ownShort: 'Eigen',
      autoHint: 'Aus deinem Ziel-Wareneinsatz berechnet. Tippe auf das Schloss, um selbst einen Preis zu wählen.',
      ownHint: 'Dein eigener Kartenpreis brutto. Tippe auf das Schloss, um wieder zu berechnen.',
      lockAuto: 'Selbst einen Preis wählen',
      lockOwn: 'Wieder berechnen',
      fc: 'Wareneinsatz',
      within: 'Innerhalb deines Ziels',
      above: 'Über deinem Ziel',
      settings: 'Einstellungen',
      round: 'Gerundete Bruttopreise',
      perDay: 'Portionen pro Tag',
      marginDay: 'Marge pro Tag',
      marginMonth: 'Marge pro Monat (30 Tage)',
      portionsHint: 'Wie viele Portionen ergeben diese Mengen?'
    },
    es: {
      dish: 'Plato',
      dishPh: 'P. ej. risotto de setas',
      portions: 'Raciones',
      currency: 'Moneda',
      ing: 'Ingrediente',
      qty: 'Cantidad',
      unit: 'Unidad',
      price: 'Precio de compra',
      per: 'Por',
      yield: 'Rendimiento',
      cost: 'Coste',
      add: '+ Ingrediente',
      remove: 'Quitar',
      example: 'Ejemplo',
      reset: 'Vaciar',
      print: 'Imprimir',
      result: 'Resultado',
      total: 'Coste de la receta',
      perPortion: 'Coste por ración',
      target: 'Food cost objetivo',
      advice: 'Precio sugerido sin IVA',
      vat: 'IVA',
      adviceVat: 'Precio sugerido con IVA',
      menu: 'Tu precio de carta sin IVA',
      menuPh: '0,00',
      actual: 'Food cost con tu precio',
      margin: 'Margen por plato',
      incomplete: function (n) {
        return n === 1
          ? 'A 1 línea le falta precio o cantidad; el resultado aparece cuando todo esté completo.'
          : 'A ' + n + ' líneas les falta precio o cantidad; el resultado aparece cuando todo esté completo.';
      },
      mismatch: 'La unidad no encaja con el precio',
      empty: 'Introduce tus ingredientes a la izquierda.',
      piece: 'unidad',
      pieceShort: 'ud',
      exampleNote: 'Ejemplo con precios de compra inventados, del artículo Cómo calcular el food cost.',
      saved: 'Solo se guarda en este navegador.',
      ingPh: 'P. ej. mantequilla',
      vatDefault: '',
      made: 'Hecho con la calculadora de food cost gratuita de Savour',
      printed: 'Impreso el',
      excl: 'sin IVA',
      modeDish: 'Plato',
      modeBase: 'Receta base',
      basePh: 'P. ej. jugo de ternera',
      name: 'Nombre',
      pack: 'Envase',
      waste: 'Merma',
      ings: 'Ingredientes',
      steps: 'Elaboración',
      addStep: '+ Paso',
      stepPh: 'Describe este paso',
      noSteps: 'Añade la elaboración y todo quedará junto en la impresión.',
      makes: 'Esta receta da',
      reduce: 'Reducir',
      reduceHint: 'Para salsas, fondos y confit: ¿cuánto queda después de reducir?',
      left: 'Queda',
      baseHint:
        'Una receta base no se vende sola: ves lo que cuesta por kilo, litro o unidad, para usarla en tus platos.',
      costPer: 'Coste por',
      live: 'Cálculo en directo',
      priceEx: 'Precio de venta sin IVA',
      priceIn: 'Precio de venta con IVA',
      auto: 'Auto',
      ownShort: 'Propio',
      autoHint: 'Calculado con tu food cost objetivo. Toca el candado para elegir tu propio precio.',
      ownHint: 'Tu propio precio de carta con IVA. Toca el candado para volver a calcular.',
      lockAuto: 'Elegir tu propio precio',
      lockOwn: 'Volver a calcular',
      fc: 'Food cost',
      within: 'Dentro de tu objetivo',
      above: 'Por encima de tu objetivo',
      settings: 'Ajustes',
      round: 'Precios redondeados con IVA',
      perDay: 'Raciones al día',
      marginDay: 'Margen al día',
      marginMonth: 'Margen al mes (30 días)',
      portionsHint: '¿Cuántas raciones salen de estas cantidades?'
    },
    fr: {
      dish: 'Plat',
      dishPh: 'Ex. risotto aux champignons',
      portions: 'Portions',
      currency: 'Devise',
      ing: 'Ingrédient',
      qty: 'Quantité',
      unit: 'Unité',
      price: 'Prix d’achat',
      per: 'Par',
      yield: 'Rendement',
      cost: 'Coût',
      add: '+ Ingrédient',
      remove: 'Supprimer',
      example: 'Exemple',
      reset: 'Vider',
      print: 'Imprimer',
      result: 'Résultat',
      total: 'Coût de la recette',
      perPortion: 'Coût matière par portion',
      target: 'Food cost cible',
      advice: 'Prix conseillé HT',
      vat: 'TVA',
      adviceVat: 'Prix conseillé TTC',
      menu: 'Ton prix carte HT',
      menuPh: '0,00',
      actual: 'Food cost à ton prix',
      margin: 'Marge par assiette',
      incomplete: function (n) {
        return n === 1
          ? '1 ligne n’a pas encore de prix ou de quantité ; le résultat s’affiche quand tout est complet.'
          : n + ' lignes n’ont pas encore de prix ou de quantité ; le résultat s’affiche quand tout est complet.';
      },
      mismatch: 'L’unité ne correspond pas au prix',
      empty: 'Saisis tes ingrédients à gauche.',
      piece: 'pièce',
      pieceShort: 'pce',
      exampleNote: 'Exemple avec des prix d’achat inventés, tiré de l’article Calculer le food cost.',
      saved: 'Enregistré seulement dans ce navigateur.',
      ingPh: 'Ex. beurre',
      vatDefault: '',
      made: 'Réalisé avec le calculateur de food cost gratuit de Savour',
      printed: 'Imprimé le',
      excl: 'HT',
      modeDish: 'Plat',
      modeBase: 'Recette de base',
      basePh: 'Par ex. jus de veau',
      name: 'Nom',
      pack: 'Conditionnement',
      waste: 'Perte',
      ings: 'Ingrédients',
      steps: 'Préparation',
      addStep: '+ Étape',
      stepPh: 'Décris cette étape',
      noSteps: 'Ajoute la préparation, tout sera réuni sur l’impression.',
      makes: 'Cette recette donne',
      reduce: 'Réduire',
      reduceHint: 'Pour les sauces, fonds et confits : combien reste-t-il après réduction ?',
      left: 'Reste',
      baseHint:
        'Une recette de base ne se vend pas seule : tu vois son coût au kilo, au litre ou à la pièce, pour tes plats.',
      costPer: 'Coût par',
      live: 'Calcul en direct',
      priceEx: 'Prix de vente HT',
      priceIn: 'Prix de vente TTC',
      auto: 'Auto',
      ownShort: 'Libre',
      autoHint: 'Calculé avec ton coût matière cible. Touche le cadenas pour choisir ton prix.',
      ownHint: 'Ton prix de carte TTC. Touche le cadenas pour recalculer.',
      lockAuto: 'Choisir ton prix',
      lockOwn: 'Recalculer',
      fc: 'Coût matière',
      within: 'Dans ton objectif',
      above: 'Au-dessus de ton objectif',
      settings: 'Réglages',
      round: 'Prix arrondis TTC',
      perDay: 'Portions par jour',
      marginDay: 'Marge par jour',
      marginMonth: 'Marge par mois (30 jours)',
      portionsHint: 'Combien de portions avec ces quantités ?'
    }
  };
  // Eenheden: soort (m = massa in g, v = volume in ml, p = stuk) en factor naar g, ml of stuk.
  var QTY = { g: ['m', 1], kg: ['m', 1000], ml: ['v', 1], cl: ['v', 10], dl: ['v', 100], l: ['v', 1000], st: ['p', 1] };
  var PER = { kg: ['m', 1000], g: ['m', 1], l: ['v', 1000], ml: ['v', 1], st: ['p', 1] };
  // Het rekenvoorbeeld uit "Foodcost berekenen" (risotto, verzonnen prijzen): € 4,10 per portie, 22,9% bij € 17,89.
  var EXAMPLE = {
    nl: [
      'Risotto met paddenstoelen',
      [
        'Paddenstoelenmix',
        'Parmezaan',
        'Kippenbouillon',
        'Arborio-rijst',
        'Witte wijn',
        'Sjalot, knoflook, kruiden',
        'Boter'
      ]
    ],
    en: [
      'Mushroom risotto',
      ['Mushroom mix', 'Parmesan', 'Chicken stock', 'Arborio rice', 'White wine', 'Shallot, garlic, herbs', 'Butter']
    ],
    de: [
      'Pilzrisotto',
      ['Pilzmischung', 'Parmesan', 'Hühnerbrühe', 'Arborio-Reis', 'Weißwein', 'Schalotte, Knoblauch, Kräuter', 'Butter']
    ],
    es: [
      'Risotto de setas',
      [
        'Mezcla de setas',
        'Parmesano',
        'Caldo de pollo',
        'Arroz arborio',
        'Vino blanco',
        'Chalota, ajo, hierbas',
        'Mantequilla'
      ]
    ],
    fr: [
      'Risotto aux champignons',
      [
        'Mélange de champignons',
        'Parmesan',
        'Bouillon de volaille',
        'Riz arborio',
        'Vin blanc',
        'Échalote, ail, herbes',
        'Beurre'
      ]
    ]
  };
  var EXAMPLE_ROWS = [
    ['120', 'g', '14', 'kg', '85'],
    ['25', 'g', '24', 'kg', '100'],
    ['350', 'ml', '1,2', 'l', '100'],
    ['90', 'g', '4,2', 'kg', '100'],
    ['50', 'ml', '6', 'l', '100'],
    ['1', 'st', '0,25', 'st', '100'],
    ['20', 'g', '9', 'kg', '100']
  ];
  var KEY = 'savour_fc_calc';

  function num(v) {
    var s = String(v == null ? '' : v)
      .trim()
      .replace(/\s/g, '');
    if (!s) return null;
    // 1.234,56 en 1,234.56 en 1234,56: de laatste komma of punt is het decimaalteken.
    var last = Math.max(s.lastIndexOf(','), s.lastIndexOf('.'));
    if (last >= 0) s = s.slice(0, last).replace(/[.,]/g, '') + '.' + s.slice(last + 1);
    var n = Number(s);
    return isFinite(n) ? n : null;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Opbouw (2026-12-17): links Gerecht/Basisrecept, ingrediënten (met verpakking en afval %), inkoken en bereiding;
  // rechts de live berekening met het slotje voor de verkoopprijs (Auto = uit de doel-foodcost, Eigen = zelf ingevuld).
  function setup(root) {
    var lang = (document.documentElement.lang || 'nl').slice(0, 2);
    var t = T[lang] || T.nl;
    var locale = { nl: 'nl-NL', en: 'en-GB', de: 'de-DE', es: 'es-ES', fr: 'fr-FR' }[lang] || 'nl-NL';
    // In de app (Kostprijs → Calculator): euro, met het doel en de btw uit je instellingen, en opslaan als gerecht.
    var app = root.hasAttribute('data-app');
    var key = app ? KEY + '_app' : KEY;
    var appVat =
      lang === 'en' ? root.getAttribute('data-vat') : String(root.getAttribute('data-vat')).replace('.', ',');
    var state = load() || blank();
    if (app) {
      state.currency = 'EUR';
      state.vat = appVat;
    }
    function blank() {
      return {
        mode: 'dish',
        dish: '',
        portions: '1',
        currency: 'EUR',
        target: (app && num(root.getAttribute('data-target'))) || 30,
        vat: app ? appVat : t.vatDefault,
        lock: 'auto',
        own: '',
        perDay: '',
        makes: '',
        makesUnit: 'l',
        reduce: false,
        left: '',
        steps: [],
        rows: [row(), row(), row()]
      };
    }
    function row(v) {
      v = v || [];
      return {
        name: v[0] || '',
        qty: v[1] || '',
        unit: v[2] || 'g',
        price: v[3] || '',
        pack: v[4] || '1',
        per: v[5] || 'kg',
        waste: v[6] || ''
      };
    }
    // Ook een opgeslagen berekening van vóór 17 december: opbrengst % wordt afval %, de kaartprijs een eigen prijs.
    function load() {
      try {
        var s = JSON.parse(localStorage.getItem(key) || (app && localStorage.getItem(KEY)) || 'null');
        if (!s || !Array.isArray(s.rows)) return null;
        s.rows = s.rows.map(function (r) {
          if (r.waste == null) {
            var y = num(r.yield);
            r.waste = y != null && y > 0 && y < 100 ? String(Math.round((100 - y) * 100) / 100) : '';
          }
          if (r.pack == null) r.pack = '1';
          delete r.yield;
          return r;
        });
        if (!s.mode) s.mode = 'dish';
        if (!Array.isArray(s.steps)) s.steps = [];
        if (!s.lock) {
          var menu = num(s.menu);
          var vat = num(s.vat) || 0;
          s.lock = menu ? 'own' : 'auto';
          s.own = menu ? dec2(menu * (1 + vat / 100)) : '';
          delete s.menu;
        }
        return s;
      } catch (e) {
        return null;
      }
    }
    function save() {
      try {
        localStorage.setItem(key, JSON.stringify(state));
      } catch (e) {}
    }
    // Getal met twee decimalen zoals je het intypt (komma, behalve in het Engels).
    function dec2(v) {
      var s = (Math.round(v * 100) / 100).toFixed(2);
      return lang === 'en' ? s : s.replace('.', ',');
    }
    function money(v) {
      try {
        return new Intl.NumberFormat(locale, { style: 'currency', currency: state.currency || 'EUR' }).format(v);
      } catch (e) {
        return v.toFixed(2);
      }
    }
    function pct(v) {
      return new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(v) + '%';
    }
    function unitLabel(u) {
      return u === 'st' ? t.piece : u;
    }
    // Kort, voor de smalle keuzelijst (pc, Stk, ...); het hele woord staat op de print.
    function unitShort(u) {
      return u === 'st' ? t.pieceShort : u;
    }
    // Kosten van één regel, of null als er iets ontbreekt; 'x' als eenheid en prijs niet bij elkaar passen.
    // De prijs hoort bij de verpakking: € 12 voor 2,5 kg is € 4,80 per kg. Afval: 20% weg = je koopt 1/0,8 zoveel in.
    function lineCost(r) {
      var q = num(r.qty);
      var p = num(r.price);
      var pack = num(r.pack);
      var w = num(r.waste);
      if (q == null || p == null || q < 0 || p < 0) return null;
      if (pack == null) pack = 1;
      if (pack <= 0) return null;
      var qu = QTY[r.unit];
      var pu = PER[r.per];
      if (!qu || !pu || qu[0] !== pu[0]) return 'x';
      var keep = w != null && w > 0 && w < 100 ? 1 - w / 100 : 1;
      return (q * qu[1] * (p / (pack * pu[1]))) / keep;
    }
    // Wat het basisrecept oplevert, in g, ml of stuks (na inkoken), of null.
    function baseOut() {
      var m = num(state.makes);
      var u = QTY[state.makesUnit];
      if (!m || m <= 0 || !u) return null;
      var left = num(state.left);
      if (state.reduce) {
        if (!left || left <= 0 || left > 100) return null;
        m = (m * left) / 100;
      }
      return { amount: m * u[1], kind: u[0] };
    }
    // Ronde verkoopprijzen met btw net boven de uitgerekende prijs: op ,50, op ,95 en op een heel bedrag.
    function roundPrices(v) {
      if (!(v > 0)) return [];
      var list = [
        Math.ceil(v * 2) / 2,
        Math.floor(v) + 0.95 >= v ? Math.floor(v) + 0.95 : Math.floor(v) + 1.95,
        Math.ceil(v)
      ];
      return list
        .filter(function (x, i) {
          return x >= v - 0.001 && list.indexOf(x) === i;
        })
        .sort(function (a, b) {
          return a - b;
        });
    }
    // Alle uitkomsten in één keer; complete = er is iets ingevuld en niets ontbreekt of botst.
    function compute() {
      var total = 0;
      var missing = 0;
      var wrong = 0;
      var used = 0;
      var lines = state.rows.map(function (r) {
        var c = lineCost(r);
        var hasAny = !!(r.name || r.qty || r.price);
        if (c === 'x') {
          if (hasAny) wrong++;
        } else if (c == null) {
          if (hasAny) missing++;
        } else {
          total += c;
          used++;
        }
        return { r: r, c: c, hasAny: hasAny };
      });
      var complete = used > 0 && !missing && !wrong;
      var portions = num(state.portions);
      var perPortion = complete && portions && portions > 0 ? total / portions : null;
      var vat = num(state.vat);
      var vatF = 1 + (vat != null && vat >= 0 ? vat : 0) / 100;
      var target = num(state.target);
      var autoEx = perPortion != null && target > 0 && target < 100 ? perPortion / (target / 100) : null;
      var own = num(state.own);
      var priceIn = state.lock === 'own' ? (own > 0 ? own : null) : autoEx != null ? autoEx * vatF : null;
      var priceEx = priceIn != null ? priceIn / vatF : null;
      var fc = perPortion != null && priceEx ? (perPortion / priceEx) * 100 : null;
      var margin = perPortion != null && priceEx != null ? priceEx - perPortion : null;
      var perDay = num(state.perDay);
      var out = state.mode === 'base' ? baseOut() : null;
      return {
        lines: lines,
        total: total,
        used: used,
        missing: missing,
        wrong: wrong,
        complete: complete,
        perPortion: perPortion,
        autoIn: autoEx != null ? autoEx * vatF : null,
        priceIn: priceIn,
        priceEx: priceEx,
        fc: fc,
        margin: margin,
        marginDay: margin != null && perDay > 0 ? margin * perDay : null,
        out: out,
        unitCost: complete && out ? (total / out.amount) * (out.kind === 'p' ? 1 : 1000) : null,
        unitName: out ? (out.kind === 'm' ? 'kg' : out.kind === 'v' ? 'l' : t.piece) : ''
      };
    }
    function options(sel, list) {
      return list
        .map(function (u) {
          return '<option value="' + u + '"' + (u === sel ? ' selected' : '') + '>' + esc(unitShort(u)) + '</option>';
        })
        .join('');
    }
    function cell(cap, html) {
      return '<label class="fc-cell"><span class="fc-cap">' + esc(cap) + '</span>' + html + '</label>';
    }
    function input(attr, value, ph, label) {
      return (
        '<input ' +
        attr +
        ' inputmode="decimal" value="' +
        esc(value) +
        '"' +
        (ph ? ' placeholder="' + esc(ph) + '"' : '') +
        (label ? ' aria-label="' + esc(label) + '"' : '') +
        '>'
      );
    }
    function rowHtml(r, i) {
      return (
        '<div class="fc-row" role="row" data-i="' +
        i +
        '">' +
        '<input class="fc-name" aria-label="' +
        esc(t.ing) +
        '" data-r="name" value="' +
        esc(r.name) +
        '" placeholder="' +
        esc(t.ingPh) +
        '">' +
        cell(t.qty, input('data-r="qty"', r.qty, '0', t.qty)) +
        cell(
          t.unit,
          '<select aria-label="' +
            esc(t.unit) +
            '" data-r="unit">' +
            options(r.unit, ['g', 'kg', 'ml', 'cl', 'dl', 'l', 'st']) +
            '</select>'
        ) +
        cell(t.price, input('data-r="price"', r.price, '0,00', t.price)) +
        cell(t.pack, input('data-r="pack"', r.pack, '1', t.pack)) +
        cell(
          t.per,
          '<select aria-label="' +
            esc(t.per) +
            '" data-r="per">' +
            options(r.per, ['kg', 'g', 'l', 'ml', 'st']) +
            '</select>'
        ) +
        cell(t.waste + ' %', input('data-r="waste"', r.waste, '0', t.waste + ' %')) +
        '<output class="fc-cost fc-num" data-cost></output>' +
        '<button type="button" class="fc-del" data-del aria-label="' +
        esc(t.remove) +
        '" title="' +
        esc(t.remove) +
        '">×</button></div>'
      );
    }
    function stepsHtml() {
      return state.steps.length
        ? '<ol class="fc-steps">' +
            state.steps
              .map(function (s, i) {
                return (
                  '<li data-s="' +
                  i +
                  '"><span class="fc-step-n">' +
                  (i + 1) +
                  '</span><textarea rows="2" data-step placeholder="' +
                  esc(t.stepPh) +
                  '" aria-label="' +
                  esc(t.steps + ' ' + (i + 1)) +
                  '">' +
                  esc(s) +
                  '</textarea><button type="button" class="fc-del" data-delstep aria-label="' +
                  esc(t.remove) +
                  '" title="' +
                  esc(t.remove) +
                  '">×</button></li>'
                );
              })
              .join('') +
            '</ol>'
        : '<p class="fc-empty">' + esc(t.noSteps) + '</p>';
    }
    function render() {
      var base = state.mode === 'base';
      root.classList.toggle('is-base', base);
      root.innerHTML =
        '<div class="fc-grid"><div class="fc-main">' +
        '<div class="fc-mode" role="tablist">' +
        ['dish', 'base']
          .map(function (m) {
            return (
              '<button type="button" role="tab" data-mode="' +
              m +
              '" aria-selected="' +
              (state.mode === m) +
              '" class="' +
              (state.mode === m ? 'is-on' : '') +
              '">' +
              esc(m === 'dish' ? t.modeDish : t.modeBase) +
              '</button>'
            );
          })
          .join('') +
        '</div>' +
        '<section class="fc-card"><label class="fc-field fc-dish"><span>' +
        esc(base ? t.modeBase : t.dish) +
        '</span><input data-k="dish" value="' +
        esc(state.dish) +
        '" placeholder="' +
        esc(base ? t.basePh : t.dishPh) +
        '"></label></section>' +
        '<section class="fc-card"><div class="fc-card-head"><h3>' +
        esc(t.ings) +
        '</h3><button type="button" class="fc-btn" data-add>' +
        esc(t.add) +
        '</button></div>' +
        '<div class="fc-table fcx-lines" role="table">' +
        '<div class="fc-row fc-th" role="row"><span>' +
        esc(t.ing) +
        '</span><span>' +
        esc(t.qty) +
        '</span><span></span><span>' +
        esc(t.price) +
        '</span><span>' +
        esc(t.pack) +
        '</span><span></span><span>' +
        esc(t.waste) +
        ' %</span><span class="fc-num">' +
        esc(t.cost) +
        '</span><span></span></div>' +
        state.rows.map(rowHtml).join('') +
        '</div>' +
        '<div class="fc-actions"><p class="fc-note" data-note></p><span class="fc-spacer"></span>' +
        '<button type="button" class="fc-link" data-example>' +
        esc(t.example) +
        '</button><button type="button" class="fc-link" data-reset>' +
        esc(t.reset) +
        '</button></div></section>' +
        (base
          ? '<section class="fc-card fc-base"><div class="fc-base-row"><label class="fc-field"><span>' +
            esc(t.makes) +
            '</span><span class="fc-pair">' +
            input('data-k="makes"', state.makes, '0', t.makes) +
            '<select data-k="makesUnit" aria-label="' +
            esc(t.unit) +
            '">' +
            options(state.makesUnit, ['g', 'kg', 'ml', 'cl', 'dl', 'l', 'st']) +
            '</select></span></label>' +
            '<label class="fc-check"><input type="checkbox" data-k="reduce"' +
            (state.reduce ? ' checked' : '') +
            '><span><b>' +
            esc(t.reduce) +
            '</b><small>' +
            esc(t.reduceHint) +
            '</small></span></label>' +
            (state.reduce
              ? '<label class="fc-field fc-left"><span>' +
                esc(t.left) +
                '</span><span class="fc-pair">' +
                input('data-k="left"', state.left, '50', t.left) +
                '<em>%</em></span></label>'
              : '') +
            '</div><p class="fc-small">' +
            esc(t.baseHint) +
            '</p></section>'
          : '') +
        '<section class="fc-card"><div class="fc-card-head"><h3>' +
        esc(t.steps) +
        '</h3><button type="button" class="fc-btn" data-addstep>' +
        esc(t.addStep) +
        '</button></div>' +
        stepsHtml() +
        '</section>' +
        '</div>' +
        '<aside class="fc-side fcx-panel" aria-live="polite">' +
        '<div class="fc-kicker">' +
        esc(t.live) +
        '</div>' +
        (base
          ? '<div class="fc-tile"><span>' +
            esc(t.total) +
            '</span><b data-total>—</b></div>' +
            '<div class="fc-tile fc-tile-main"><span data-unitlabel>' +
            esc(t.costPer) +
            '</span><b data-unitcost>—</b></div>'
          : '<div class="fc-tile fc-tile-main"><span>' +
            esc(t.perPortion) +
            '</span><b data-portion>—</b></div>' +
            '<div class="fc-tile"><span>' +
            esc(t.priceEx) +
            '</span><b data-priceex>—</b></div>' +
            '<div class="fc-tile fc-tile-price"><div class="fc-tile-top"><span>' +
            esc(t.priceIn + (app ? ' (' + pct(num(state.vat) || 0) + ')' : '')) +
            '</span><button type="button" class="fc-lock' +
            (state.lock === 'own' ? ' is-own' : '') +
            '" data-lock title="' +
            esc(state.lock === 'own' ? t.lockOwn : t.lockAuto) +
            '" aria-label="' +
            esc(state.lock === 'own' ? t.lockOwn : t.lockAuto) +
            '">' +
            (state.lock === 'own'
              ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>' +
                esc(t.ownShort)
              : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>' +
                esc(t.auto)) +
            '</button></div>' +
            (state.lock === 'own'
              ? '<span class="fc-own"><em data-cur></em>' +
                input('data-k="own"', state.own, '0,00', t.priceIn) +
                '</span>'
              : '<b data-pricein>—</b>') +
            '<small>' +
            esc(state.lock === 'own' ? t.ownHint : t.autoHint) +
            '</small></div>' +
            '<div class="fc-tile fc-tile-fc" data-fcbox><span>' +
            esc(t.fc) +
            '</span><b data-fc>—</b><small data-status></small></div>' +
            '<div class="fc-line"><span>' +
            esc(t.margin) +
            '</span><b data-margin>—</b></div>' +
            '<div class="fc-rounds" data-rounds></div>') +
        '<div class="fc-set fcx-settings"><div class="fc-kicker">' +
        esc(t.settings) +
        '</div><div class="fc-set-grid">' +
        (base
          ? ''
          : '<label class="fc-field"><span>' +
            esc(t.target) +
            '</span><span class="fc-pair">' +
            input('data-k="target"', state.target, '30', t.target) +
            '<em>%</em></span></label>' +
            (app
              ? ''
              : '<label class="fc-field"><span>' +
                esc(t.vat) +
                '</span><span class="fc-pair">' +
                input('data-k="vat"', state.vat, '0', t.vat) +
                '<em>%</em></span></label>')) +
        '<label class="fc-field"><span>' +
        esc(t.portions) +
        '</span>' +
        input('data-k="portions"', state.portions, '1', t.portions) +
        '</label>' +
        (app
          ? ''
          : '<label class="fc-field"><span>' +
            esc(t.currency) +
            '</span><select data-k="currency">' +
            ['EUR', 'GBP', 'USD', 'CHF']
              .map(function (c) {
                return '<option' + (c === state.currency ? ' selected' : '') + '>' + c + '</option>';
              })
              .join('') +
            '</select></label>') +
        '</div>' +
        (base
          ? ''
          : '<label class="fc-field fc-perday"><span>' +
            esc(t.perDay) +
            '</span>' +
            input('data-k="perDay"', state.perDay, '0', t.perDay) +
            '</label>' +
            '<div class="fc-line" data-dayline><span>' +
            esc(t.marginDay) +
            '</span><b data-marginday>—</b></div>' +
            '<div class="fc-line" data-monthline><span>' +
            esc(t.marginMonth) +
            '</span><b data-marginmonth>—</b></div>') +
        '</div>' +
        (root.getAttribute('data-app') === 'save' && !base
          ? '<button type="button" class="fc-btn fc-save" data-savedish>' +
            esc(root.getAttribute('data-save')) +
            '</button>' +
            (hasSteps() ? '<p class="fc-small">' + esc(root.getAttribute('data-steps')) + '</p>' : '')
          : '') +
        '<button type="button" class="fc-btn fc-print" data-print>' +
        esc(t.print) +
        '</button>' +
        '<p class="fc-small">' +
        esc(t.saved) +
        '</p>' +
        '</aside></div>';
      calc();
    }
    function calc() {
      var d = compute();
      root.querySelectorAll('.fc-row[data-i]').forEach(function (el) {
        var l = d.lines[+el.getAttribute('data-i')];
        var out = el.querySelector('[data-cost]');
        el.classList.toggle('is-bad', l.c === 'x' && l.hasAny);
        el.classList.toggle('is-missing', l.c == null && l.hasAny);
        out.textContent = l.c === 'x' ? '!' : l.c == null ? '—' : money(l.c);
        out.title = l.c === 'x' ? t.mismatch : '';
      });
      var note = root.querySelector('[data-note]');
      note.textContent =
        !d.used && !d.missing && !d.wrong
          ? t.empty
          : [d.wrong ? t.mismatch + ' (' + d.wrong + ')' : '', d.missing ? t.incomplete(d.missing) : '']
              .filter(Boolean)
              .join(' · ');
      note.classList.toggle('is-warn', !!(d.missing || d.wrong));
      var set = function (k, v) {
        var el = root.querySelector('[data-' + k + ']');
        if (el) el.textContent = v;
      };
      if (state.mode === 'base') {
        set('total', d.complete ? money(d.total) : '—');
        set('unitlabel', t.costPer + (d.unitName ? ' ' + d.unitName : ''));
        set('unitcost', d.unitCost != null ? money(d.unitCost) : '—');
      } else {
        set('portion', d.perPortion != null ? money(d.perPortion) : '—');
        set('priceex', d.priceEx != null ? money(d.priceEx) : '—');
        set('pricein', d.priceIn != null ? money(d.priceIn) : '—');
        set('fc', d.fc != null ? pct(d.fc) : '—');
        set('margin', d.margin != null ? money(d.margin) : '—');
        var target = num(state.target);
        var box = root.querySelector('[data-fcbox]');
        var ok = d.fc != null && target > 0 ? d.fc <= target + 0.05 : null;
        box.classList.toggle('is-ok', ok === true);
        box.classList.toggle('is-high', ok === false);
        set('status', ok == null ? '' : (ok ? t.within : t.above) + ' (' + pct(target) + ')');
        set('marginday', d.marginDay != null ? money(d.marginDay) : '—');
        set('marginmonth', d.marginDay != null ? money(d.marginDay * 30) : '—');
        var cur = root.querySelector('[data-cur]');
        if (cur) cur.textContent = money(0).replace(/[\d\s., ]/g, '');
        var rounds = root.querySelector('[data-rounds]');
        var list = state.lock === 'auto' ? roundPrices(d.autoIn) : [];
        rounds.innerHTML = list.length
          ? '<span class="fc-cap-line">' +
            esc(t.round) +
            '</span>' +
            list
              .map(function (v) {
                return (
                  '<button type="button" class="fc-chip" data-pick="' +
                  v +
                  '">' +
                  esc(money(v)) +
                  '<small>' +
                  esc(pct((d.perPortion / (v / (1 + (num(state.vat) || 0) / 100))) * 100)) +
                  '</small></button>'
                );
              })
              .join('')
          : '';
      }
      save();
    }
    function hasSteps() {
      return state.steps.some(function (s) {
        return String(s).trim();
      });
    }
    // Opslaan als gerecht (saveQuickDish in js/features/foodcost-screens.js). Daarna is de calculator weer leeg voor het
    // volgende gerecht; een ingevulde bereiding blijft staan, want die gaat niet mee.
    var saving = false;
    function saveDish() {
      if (saving || typeof window.saveQuickDish !== 'function') return;
      saving = true;
      var d = compute();
      var own = state.lock === 'own' ? d.priceEx : null;
      window
        .saveQuickDish({
          name: state.dish,
          portions: num(state.portions),
          target: num(state.target),
          sellEx: own,
          total: d.perPortion,
          rows: state.rows.map(function (r) {
            return {
              name: r.name,
              qty: num(r.qty),
              unit: r.unit,
              price: num(r.price),
              pack: num(r.pack),
              per: r.per,
              waste: num(r.waste)
            };
          })
        })
        .then(function (ok) {
          if (!ok || hasSteps()) return;
          state = blank();
          save();
          if (root.isConnected) render();
        })
        .finally(function () {
          saving = false;
        });
    }
    // Printen: een net blad op één liggend A4, los van de invulvakken.
    function printSheet() {
      var d = compute();
      var base = state.mode === 'base';
      var day = new Date().toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
      var rows = d.lines
        .filter(function (l) {
          return l.hasAny;
        })
        .map(function (l) {
          var r = l.r;
          var pack = num(r.pack);
          return (
            '<tr><td>' +
            esc(r.name) +
            '</td><td class="fc-num">' +
            esc(r.qty) +
            ' ' +
            esc(unitLabel(r.unit)) +
            '</td><td class="fc-num">' +
            (num(r.price) != null ? money(num(r.price)) : '—') +
            ' / ' +
            (pack && pack !== 1 ? esc(r.pack) + ' ' : '') +
            esc(unitLabel(r.per)) +
            '</td><td class="fc-num">' +
            esc(num(r.waste) ? r.waste + '%' : '—') +
            '</td><td class="fc-num">' +
            (typeof l.c === 'number' ? money(l.c) : '—') +
            '</td></tr>'
          );
        })
        .join('');
      var line = function (label, value, strong) {
        return (
          '<tr' +
          (strong ? ' class="is-strong"' : '') +
          '><th>' +
          esc(label) +
          '</th><td class="fc-num">' +
          esc(value) +
          '</td></tr>'
        );
      };
      var res =
        line(t.total, d.complete ? money(d.total) : '—') +
        (base
          ? (d.out
              ? line(
                  t.makes,
                  state.makes +
                    ' ' +
                    unitLabel(state.makesUnit) +
                    (state.reduce && num(state.left) ? ' · ' + t.left + ' ' + state.left + '%' : '')
                )
              : '') + line(t.costPer + ' ' + d.unitName, d.unitCost != null ? money(d.unitCost) : '—', true)
          : line(t.portions, state.portions || '—') +
            line(t.perPortion, d.perPortion != null ? money(d.perPortion) : '—', true) +
            line(t.target, pct(num(state.target) || 0)) +
            line(t.priceEx, d.priceEx != null ? money(d.priceEx) : '—') +
            line(
              t.priceIn + (num(state.vat) != null ? ' (' + state.vat + '%)' : ''),
              d.priceIn != null ? money(d.priceIn) : '—'
            ) +
            line(t.fc, d.fc != null ? pct(d.fc) : '—') +
            line(t.margin, d.margin != null ? money(d.margin) : '—'));
      var steps = state.steps.filter(function (s) {
        return String(s).trim();
      });
      var sheet = document.createElement('div');
      sheet.className = 'fc-sheet';
      sheet.innerHTML =
        '<header><div class="fc-sheet-logo">SAVOUR</div><div class="fc-sheet-date">' +
        esc(t.printed) +
        ' ' +
        esc(day) +
        '</div></header>' +
        '<h1>' +
        esc(state.dish || (base ? t.modeBase : t.dish)) +
        '</h1>' +
        '<div class="fc-sheet-body"><table class="fc-sheet-ing"><thead><tr><th>' +
        esc(t.ing) +
        '</th><th class="fc-num">' +
        esc(t.qty) +
        '</th><th class="fc-num">' +
        esc(t.price) +
        '</th><th class="fc-num">' +
        esc(t.waste) +
        '</th><th class="fc-num">' +
        esc(t.cost) +
        '</th></tr></thead><tbody>' +
        rows +
        '</tbody></table>' +
        '<table class="fc-sheet-res"><tbody>' +
        res +
        '</tbody></table></div>' +
        (steps.length
          ? '<h2 class="fc-sheet-h2">' +
            esc(t.steps) +
            '</h2><ol class="fc-sheet-steps">' +
            steps
              .map(function (s) {
                return '<li>' + esc(s) + '</li>';
              })
              .join('') +
            '</ol>'
          : '') +
        (d.missing || d.wrong
          ? '<p class="fc-sheet-warn">' + esc(root.querySelector('[data-note]').textContent) + '</p>'
          : '') +
        '<footer>' +
        esc(t.made) +
        ' · savour.page</footer>';
      var page = document.createElement('style');
      page.textContent = '@page { size: A4 landscape; margin: 12mm; }';
      document.head.appendChild(page);
      document.body.appendChild(sheet);
      document.documentElement.classList.add('fc-printing');
      var done = function () {
        sheet.remove();
        page.remove();
        document.documentElement.classList.remove('fc-printing');
        window.removeEventListener('afterprint', done);
      };
      window.addEventListener('afterprint', done);
      window.print();
    }
    function take(el) {
      var k = el.getAttribute('data-k');
      var r = el.getAttribute('data-r');
      if (k) state[k] = el.type === 'checkbox' ? el.checked : el.value;
      if (r) state.rows[+el.closest('[data-i]').getAttribute('data-i')][r] = el.value;
      if (el.hasAttribute('data-step')) state.steps[+el.closest('[data-s]').getAttribute('data-s')] = el.value;
      // Iets dat de opbouw verandert (inkoken aan/uit): opnieuw tekenen.
      if (k === 'reduce') return render();
      calc();
    }
    root.addEventListener('input', function (e) {
      take(e.target);
    });
    root.addEventListener('change', function (e) {
      take(e.target);
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-mode')) {
        state.mode = b.getAttribute('data-mode');
        render();
      } else if (b.hasAttribute('data-add')) {
        state.rows.push(row());
        render();
        var inputs = root.querySelectorAll('.fc-row[data-i] input[data-r="name"]');
        if (inputs.length) inputs[inputs.length - 1].focus();
      } else if (b.hasAttribute('data-del')) {
        state.rows.splice(+b.closest('[data-i]').getAttribute('data-i'), 1);
        if (!state.rows.length) state.rows.push(row());
        render();
      } else if (b.hasAttribute('data-addstep')) {
        state.steps.push('');
        render();
        var steps = root.querySelectorAll('[data-step]');
        if (steps.length) steps[steps.length - 1].focus();
      } else if (b.hasAttribute('data-delstep')) {
        state.steps.splice(+b.closest('[data-s]').getAttribute('data-s'), 1);
        render();
      } else if (b.hasAttribute('data-lock')) {
        // Van Auto naar Eigen: begin met de uitgerekende prijs, dan hoef je alleen bij te stellen.
        if (state.lock === 'auto') {
          var d = compute();
          state.lock = 'own';
          if (d.autoIn != null) state.own = dec2(d.autoIn);
        } else state.lock = 'auto';
        render();
        if (state.lock === 'own') root.querySelector('[data-k="own"]').focus();
      } else if (b.hasAttribute('data-pick')) {
        state.lock = 'own';
        state.own = dec2(+b.getAttribute('data-pick'));
        render();
      } else if (b.hasAttribute('data-reset')) {
        state = blank();
        render();
      } else if (b.hasAttribute('data-example')) {
        var ex = EXAMPLE[lang] || EXAMPLE.nl;
        var dec = function (x) {
          return lang === 'en' ? String(x).replace(',', '.') : x;
        };
        state = blank();
        state.dish = ex[0];
        state.portions = '1';
        state.vat = app ? appVat : '9';
        state.lock = 'own';
        state.own = dec('19,50');
        state.rows = EXAMPLE_ROWS.map(function (v, i) {
          return row([ex[1][i], dec(v[0]), v[1], dec(v[2]), '1', v[3], v[4] === '100' ? '' : String(100 - num(v[4]))]);
        });
        render();
        root.querySelector('[data-note]').textContent = t.exampleNote;
      } else if (b.hasAttribute('data-savedish')) {
        saveDish();
      } else if (b.hasAttribute('data-print')) {
        printSheet();
      }
    });
    render();
  }

  function init() {
    document.querySelectorAll('.fc-calc').forEach(function (root) {
      if (root.getAttribute('data-ready')) return;
      root.setAttribute('data-ready', '1');
      setup(root);
    });
  }
  // Ook in de app (Foodcost → Snel rekenen): daar komt het blok pas later op het scherm; dan roept
  // js/features/foodcost-screens.js deze functie aan.
  window.savourFoodcostCalc = init;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
