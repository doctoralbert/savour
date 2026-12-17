// Gratis gereedschap "Recept omrekenen" op de website (tools/site-gereedschap.mjs). Wordt door js/site.js alleen geladen
// op een pagina met <div class="rs-calc">, samen met js/features/scale.js en js/features/recipe-reader.js: dezelfde
// rekenregels en dezelfde lezer als de app. De bezoeker plakt een heel recept; de lezer verdeelt het over titel,
// opbrengst, ingrediënten en bereiding (elke regel is één ingrediënt of één stap) en het recept staat eronder zoals
// in de app, met dezelfde knoppen om om te rekenen.
// Er wordt niets verstuurd of bewaard: de tekst blijft in het venster staan tot de bezoeker de pagina sluit.
// Wat niet zeker omgerekend kan worden ("naar smaak", een regel zonder hoeveelheid, een tweede gewicht in de regel),
// blijft letterlijk staan en krijgt een opmerking. De bereiding wordt nooit veranderd.
(function () {
  var T = {
    nl: {
      paste: 'Plak je recept',
      hint: 'Titel, ingrediënten en bereiding, zoals het in je Word-bestand, je notities of op een website staat. Elke regel is één ingrediënt of één stap.',
      ph: 'Crème anglaise\nVoor 8 personen\n\nIngrediënten\n500 ml melk\n120 g eigeel\n...\n\nBereiding\nBreng de melk aan de kook.\n...',
      example: 'Voorbeeld',
      reset: 'Leegmaken',
      small: 'Er wordt niets bewaard of verstuurd.',
      waiting: 'Plak hierboven een recept. Het verschijnt hier zoals in Savour.',
      noIng: 'Er staan nog geen ingrediënten in. Zet elk ingrediënt op een eigen regel, met de hoeveelheid ervoor.',
      check: 'Kijk even na of alles op de goede plek staat: de lezer twijfelde hier en daar.',
      found: 'recepten gevonden',
      kicker: 'Recept',
      untitled: 'Je recept',
      yieldWord: 'Opbrengst',
      ingWord: ['ingrediënt', 'ingrediënten'],
      stepWord: ['stap', 'stappen'],
      scale: 'Omrekenen',
      own: 'Eigen factor',
      orig: 'Origineel',
      want: 'Ik wil maken',
      from: 'Het recept maakt',
      fromPh: '8 personen',
      toPh: '60 personen',
      have: 'Ik heb',
      havePh: '3,5 kg',
      of: 'van',
      ingredients: 'Ingrediënten',
      steps: 'Bereiding',
      bad: 'Dit kon niet worden omgerekend. Controleer wat je hebt ingevuld: de eenheden moeten bij elkaar passen.',
      asIs: 'niet omgerekend',
      none: 'geen hoeveelheid',
      second: 'tweede hoeveelheid niet omgerekend',
      copy: 'Kopiëren',
      copied: 'Gekopieerd',
      print: 'Printen',
      printed: 'Geprint op',
      factor: 'factor',
      made: 'Omgerekend met het gratis gereedschap van Savour',
      ex: 'Crème anglaise\nVoor 8 personen\n\nIngrediënten\n500 ml melk\n120 g eigeel\n100 g suiker\n1 vanillestokje\nsnuf zout\n\nBereiding\nBreng de melk met het opengesneden vanillestokje aan de kook.\nKlop het eigeel met de suiker en het zout luchtig.\nGiet de hete melk al roerend bij het eigeel.\nBind de saus op laag vuur tot 82 °C en zeef hem.'
    },
    en: {
      paste: 'Paste your recipe',
      hint: 'Title, ingredients and method, as it is in your Word file, your notes or on a website. Every line is one ingredient or one step.',
      ph: 'Crème anglaise\nServes 8\n\nIngredients\n500 ml milk\n120 g egg yolk\n...\n\nMethod\nBring the milk to the boil.\n...',
      example: 'Example',
      reset: 'Clear',
      small: 'Nothing is saved or sent.',
      waiting: 'Paste a recipe above. It shows up here the way it looks in Savour.',
      noIng: 'No ingredients yet. Put every ingredient on its own line, with the amount first.',
      check: 'Check that everything is in the right place: the reader was unsure here and there.',
      found: 'recipes found',
      kicker: 'Recipe',
      untitled: 'Your recipe',
      yieldWord: 'Yield',
      ingWord: ['ingredient', 'ingredients'],
      stepWord: ['step', 'steps'],
      scale: 'Scale',
      own: 'Own factor',
      orig: 'Original',
      want: 'I want to make',
      from: 'The recipe makes',
      fromPh: '8 portions',
      toPh: '60 portions',
      have: 'I have',
      havePh: '3.5 kg',
      of: 'of',
      ingredients: 'Ingredients',
      steps: 'Method',
      bad: 'This could not be scaled. Check what you entered: the units need to match.',
      asIs: 'not scaled',
      none: 'no amount',
      second: 'second amount not scaled',
      copy: 'Copy',
      copied: 'Copied',
      print: 'Print',
      printed: 'Printed on',
      factor: 'factor',
      made: 'Scaled with the free tool from Savour',
      ex: 'Crème anglaise\nServes 8\n\nIngredients\n500 ml milk\n120 g egg yolk\n100 g sugar\n1 vanilla pod\npinch of salt\n\nMethod\nBring the milk to the boil with the split vanilla pod.\nWhisk the egg yolk with the sugar and salt until light.\nPour the hot milk onto the yolks, stirring.\nThicken over a low heat to 82 °C and strain.'
    },
    de: {
      paste: 'Füge dein Rezept ein',
      hint: 'Titel, Zutaten und Zubereitung, so wie es in deiner Word-Datei, deinen Notizen oder auf einer Website steht. Jede Zeile ist eine Zutat oder ein Schritt.',
      ph: 'Crème anglaise\nFür 8 Personen\n\nZutaten\n500 ml Milch\n120 g Eigelb\n...\n\nZubereitung\nMilch aufkochen.\n...',
      example: 'Beispiel',
      reset: 'Leeren',
      small: 'Es wird nichts gespeichert oder gesendet.',
      waiting: 'Füge oben ein Rezept ein. Es erscheint hier so wie in Savour.',
      noIng: 'Noch keine Zutaten. Schreib jede Zutat in eine eigene Zeile, mit der Menge davor.',
      check: 'Prüfe kurz, ob alles an der richtigen Stelle steht: Der Leser war sich nicht überall sicher.',
      found: 'Rezepte gefunden',
      kicker: 'Rezept',
      untitled: 'Dein Rezept',
      yieldWord: 'Ergibt',
      ingWord: ['Zutat', 'Zutaten'],
      stepWord: ['Schritt', 'Schritte'],
      scale: 'Umrechnen',
      own: 'Eigener Faktor',
      orig: 'Original',
      want: 'Ich brauche',
      from: 'Das Rezept ergibt',
      fromPh: '8 Personen',
      toPh: '60 Personen',
      have: 'Ich habe',
      havePh: '3,5 kg',
      of: 'von',
      ingredients: 'Zutaten',
      steps: 'Zubereitung',
      bad: 'Das ließ sich nicht umrechnen. Prüfe deine Eingabe: Die Einheiten müssen zusammenpassen.',
      asIs: 'nicht umgerechnet',
      none: 'keine Menge',
      second: 'zweite Menge nicht umgerechnet',
      copy: 'Kopieren',
      copied: 'Kopiert',
      print: 'Drucken',
      printed: 'Gedruckt am',
      factor: 'Faktor',
      made: 'Umgerechnet mit dem kostenlosen Werkzeug von Savour',
      ex: 'Crème anglaise\nFür 8 Personen\n\nZutaten\n500 ml Milch\n120 g Eigelb\n100 g Zucker\n1 Vanilleschote\nPrise Salz\n\nZubereitung\nDie Milch mit der aufgeschnittenen Vanilleschote aufkochen.\nEigelb mit Zucker und Salz schaumig schlagen.\nDie heiße Milch unter Rühren zum Eigelb gießen.\nBei schwacher Hitze bis 82 °C abziehen und passieren.'
    },
    es: {
      paste: 'Pega tu receta',
      hint: 'Título, ingredientes y elaboración, tal como están en tu Word, tus notas o una web. Cada línea es un ingrediente o un paso.',
      ph: 'Crema inglesa\nPara 8 personas\n\nIngredientes\n500 ml leche\n120 g yema de huevo\n...\n\nElaboración\nLleva la leche a ebullición.\n...',
      example: 'Ejemplo',
      reset: 'Vaciar',
      small: 'No se guarda ni se envía nada.',
      waiting: 'Pega una receta arriba. Aparece aquí tal como en Savour.',
      noIng: 'Todavía no hay ingredientes. Pon cada ingrediente en su propia línea, con la cantidad delante.',
      check: 'Revisa que todo esté en su sitio: el lector tuvo dudas en algún punto.',
      found: 'recetas encontradas',
      kicker: 'Receta',
      untitled: 'Tu receta',
      yieldWord: 'Rinde',
      ingWord: ['ingrediente', 'ingredientes'],
      stepWord: ['paso', 'pasos'],
      scale: 'Convertir',
      own: 'Factor propio',
      orig: 'Original',
      want: 'Quiero hacer',
      from: 'La receta es para',
      fromPh: '8 personas',
      toPh: '60 personas',
      have: 'Tengo',
      havePh: '3,5 kg',
      of: 'de',
      ingredients: 'Ingredientes',
      steps: 'Elaboración',
      bad: 'No se ha podido convertir. Revisa lo que has escrito: las unidades deben coincidir.',
      asIs: 'sin convertir',
      none: 'sin cantidad',
      second: 'segunda cantidad sin convertir',
      copy: 'Copiar',
      copied: 'Copiado',
      print: 'Imprimir',
      printed: 'Impreso el',
      factor: 'factor',
      made: 'Convertida con la herramienta gratuita de Savour',
      ex: 'Crema inglesa\nPara 8 personas\n\nIngredientes\n500 ml leche\n120 g yema de huevo\n100 g azúcar\n1 vaina de vainilla\npizca de sal\n\nElaboración\nLleva la leche a ebullición con la vaina de vainilla abierta.\nBate las yemas con el azúcar y la sal hasta blanquear.\nVierte la leche caliente sobre las yemas sin dejar de remover.\nCuece a fuego suave hasta 82 °C y cuela.'
    },
    fr: {
      paste: 'Colle ta recette',
      hint: 'Titre, ingrédients et préparation, comme dans ton fichier Word, tes notes ou sur un site. Chaque ligne est un ingrédient ou une étape.',
      ph: 'Crème anglaise\nPour 8 personnes\n\nIngrédients\n500 ml lait\n120 g jaunes d’œufs\n...\n\nPréparation\nPorter le lait à ébullition.\n...',
      example: 'Exemple',
      reset: 'Vider',
      small: 'Rien n’est enregistré ni envoyé.',
      waiting: 'Colle une recette ci-dessus. Elle apparaît ici comme dans Savour.',
      noIng: 'Pas encore d’ingrédients. Mets chaque ingrédient sur sa propre ligne, avec la quantité devant.',
      check: 'Vérifie que tout est à sa place : le lecteur a hésité par endroits.',
      found: 'recettes trouvées',
      kicker: 'Recette',
      untitled: 'Ta recette',
      yieldWord: 'Pour',
      ingWord: ['ingrédient', 'ingrédients'],
      stepWord: ['étape', 'étapes'],
      scale: 'Convertir',
      own: 'Facteur libre',
      orig: 'Original',
      want: 'Je veux faire',
      from: 'La recette donne',
      fromPh: '8 personnes',
      toPh: '60 personnes',
      have: 'J’ai',
      havePh: '3,5 kg',
      of: 'de',
      ingredients: 'Ingrédients',
      steps: 'Préparation',
      bad: 'La conversion n’a pas pu se faire. Vérifie ce que tu as saisi : les unités doivent correspondre.',
      asIs: 'non converti',
      none: 'sans quantité',
      second: 'deuxième quantité non convertie',
      copy: 'Copier',
      copied: 'Copié',
      print: 'Imprimer',
      printed: 'Imprimé le',
      factor: 'facteur',
      made: 'Convertie avec l’outil gratuit de Savour',
      ex: 'Crème anglaise\nPour 8 personnes\n\nIngrédients\n500 ml lait\n120 g jaunes d’œufs\n100 g sucre\n1 gousse de vanille\npincée de sel\n\nPréparation\nPorter le lait à ébullition avec la gousse de vanille fendue.\nFouetter les jaunes avec le sucre et le sel jusqu’à blanchiment.\nVerser le lait chaud sur les jaunes en remuant.\nCuire à feu doux jusqu’à 82 °C et passer au chinois.'
    }
  };
  var FACTORS = [
    [0.5, '½×'],
    [1, '1×'],
    [2, '2×'],
    [5, '5×'],
    [10, '10×']
  ];
  var MAX_CHARS = 60000;
  var lang = (document.documentElement.lang || 'nl').slice(0, 2);
  if (!T[lang]) lang = 'nl';
  var t = T[lang];
  var locale = { nl: 'nl-NL', en: 'en-GB', de: 'de-DE', es: 'es-ES', fr: 'fr-FR' }[lang];
  // js/features/scale.js kijkt hiernaar voor de komma of punt in getallen.
  window.currentLanguage = lang;

  function html(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // In het Engels is de komma een duizendtal en de punt altijd het decimaalteken ("1,000 g", "1.250 kg"); in de andere
  // talen andersom. De rekenkern leest "1.250" als duizendtal, dus zetten we Engelse getallen eerst om.
  function numbers(s) {
    s = String(s || '')
      .replace(/[   ]/g, ' ')
      .replace(/⁄/g, '/');
    if (lang === 'en')
      s = s
        .replace(/\d{1,3}(?:,\d{3})+(?!\d)/g, function (m) {
          return m.replace(/,/g, '');
        })
        .replace(/(\d)\.(\d{3})(?!\d)/g, '$1,$2');
    // "1 250 g" met een spatie als duizendtal (Frans).
    if (lang === 'fr') s = s.replace(/^(\D{0,3}\d{1,3}) (\d{3})(?=\s*(?:g|gr|kg|ml|cl|l)\b)/i, '$1$2');
    return s;
  }
  function plural(words, n) {
    return n + ' ' + words[n === 1 ? 0 : 1];
  }
  function num(f) {
    return new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }).format(f);
  }
  // Leest de geplakte tekst met de lezer van de app. Zonder titel maakt de lezer van de eerste regel de titel, ook
  // als dat een ingrediënt is ("500 ml room"): die regel hoort dan gewoon bij de ingrediënten.
  function read(text) {
    var clean = String(text || '')
      .slice(0, MAX_CHARS)
      .split(/\r?\n/)
      .map(numbers)
      .join('\n');
    if (!clean.trim()) return [];
    var list = splitRecipeText(clean) || [];
    return list.map(function (r) {
      var title = String(r.title || '').trim();
      var ingredients = (r.ingredients || []).slice();
      if (title && parseIngredientAmount(title) && readerIsIngredientLine(title)) {
        ingredients.unshift(title);
        title = '';
      }
      // "Voor 8 personen", "Serves 8": omrekenen gaat vanaf het getal.
      var y = String(r.yield || '').trim();
      var bare = y.replace(/^[^\d½¼¾⅓⅔]*?(?=[\d½¼¾⅓⅔])/, '');
      if (!parseYield(y) && parseYield(bare)) y = bare;
      return {
        title: title,
        yield: y,
        ingredients: ingredients,
        steps: r.steps || [],
        sure: r.readerConfidence !== 'low'
      };
    });
  }
  // "2 liter" naar "500 ml" = 0,25. Zonder eenheid in één van de twee: gewoon delen.
  function yieldFactor(from, to) {
    var a = parseIngredientAmount(numbers(from).trim());
    var b = parseIngredientAmount(numbers(to).trim());
    if (!a || !b || !(a.value > 0) || !(b.value > 0)) return null;
    if (a.unit && b.unit)
      return a.unit.family === b.unit.family ? (b.value * b.unit.base) / (a.value * a.unit.base) : NaN;
    if ((a.unit && b.rest.trim()) || (b.unit && a.rest.trim())) return NaN;
    return b.value / a.value;
  }
  // Zelfde regel als "Ik heb" in de app, maar botsende eenheden ("3 l" van iets in gram) geven een melding.
  function haveFactor(line, have) {
    var a = parseIngredientAmount(line);
    var b = parseIngredientAmount(numbers(have).trim());
    if (a && b && b.unit && (!a.unit || a.unit.family !== b.unit.family)) return NaN;
    var f = factorFromIngredient(line, numbers(have).trim());
    return f == null ? NaN : f;
  }
  function scaleOne(line, f) {
    if (recipePartName(line)) return { head: recipePartName(line) };
    var r = scaleIngredient(line, f);
    var note = '';
    if (r.note === 'qualitative' || (!r.qty && QUALITATIVE_AMOUNT.test(line))) note = f !== 1 ? t.asIs : '';
    else if (!r.qty) note = f !== 1 ? t.none : '';
    else if (f !== 1) {
      // "400 g tomaat (14 oz)": het tweede getal rekent niet mee. "2 x 400 g" wel: dat is de inhoud van één blik.
      var more = r.rest.match(/(^|[^\dx×])\s*(\d[\d.,]*)\s*([a-zA-Z]+)\b/);
      if (more && UNIT_INFO.get(more[3].toLowerCase()) && !/^\s*[x×]/i.test(r.rest)) note = t.second;
    }
    return { qty: r.qty, rest: r.rest, note: note };
  }

  function setup(root) {
    var recipes = [];
    var pick = 0;
    var f = 1;
    var bad = false;
    var timer = 0;
    root.innerHTML =
      '<div class="rs-paste"><label class="rs-paste-label" for="rsText"><b>' +
      html(t.paste) +
      '</b><span>' +
      html(t.hint) +
      '</span></label><textarea id="rsText" data-text rows="8" spellcheck="false" placeholder="' +
      html(t.ph) +
      '"></textarea><div class="rs-paste-foot"><button type="button" class="fc-link" data-example>' +
      html(t.example) +
      '</button><button type="button" class="fc-link" data-reset>' +
      html(t.reset) +
      '</button><span class="fc-small">' +
      html(t.small) +
      '</span></div></div><div class="rs-recipe" data-recipe aria-live="polite"></div>';
    var $ = function (k) {
      return root.querySelector('[data-' + k + ']');
    };
    var box = $('recipe');
    function current() {
      return recipes[pick] || null;
    }
    function base() {
      var r = current();
      return r && r.yield ? parseYield(r.yield) : null;
    }
    // Opbrengst na omrekenen: "8 personen" × 7,5 = "60 personen".
    function yieldNow() {
      var r = current();
      var b = base();
      if (!r || !r.yield) return '';
      if (!b || f === 1) return r.yield;
      return num(b.value * f) + (b.unit ? ' ' + b.unit : '');
    }
    function setFactor(x, keep) {
      bad = !(typeof x === 'number' && isFinite(x) && x >= 0.001 && x <= 10000);
      if (!bad) f = x;
      if (keep !== 'own')
        root.querySelectorAll('[data-own]').forEach(function (i) {
          i.value = '';
        });
      if (keep !== 'want')
        root.querySelectorAll('[data-want], [data-from], [data-to]').forEach(function (i) {
          i.value = '';
        });
      if (keep !== 'have')
        root.querySelectorAll('[data-have]').forEach(function (i) {
          i.value = '';
        });
      paint();
    }
    function render() {
      var r = current();
      if (!recipes.length) {
        box.innerHTML = '<p class="rs-waiting">' + html(t.waiting) + '</p>';
        return;
      }
      var b = base();
      var options = r.ingredients
        .map(function (l, i) {
          return parseIngredientAmount(l) && !recipePartName(l)
            ? '<option value="' + i + '">' + html(ingredientNameOf(l)) + '</option>'
            : '';
        })
        .join('');
      var chips =
        recipes.length > 1
          ? '<div class="rs-chips" role="group" aria-label="' +
            html(recipes.length + ' ' + t.found) +
            '">' +
            recipes
              .map(function (x, i) {
                return (
                  '<button type="button" data-pick="' +
                  i +
                  '" aria-pressed="' +
                  (i === pick) +
                  '">' +
                  html(x.title || t.untitled + ' ' + (i + 1)) +
                  '</button>'
                );
              })
              .join('') +
            '</div>'
          : '';
      var nums = recipeStepNumbers(r.steps);
      box.innerHTML =
        chips +
        '<header class="rs-r-head"><span class="rs-r-kicker">' +
        html(t.kicker) +
        '</span><h2 class="rs-r-title" translate="no">' +
        html(r.title || t.untitled) +
        '</h2><p class="rs-r-meta" data-meta></p>' +
        (r.sure ? '' : '<p class="rs-r-check">' + html(t.check) + '</p>') +
        '</header>' +
        '<div class="rs-scale" role="group" aria-label="' +
        html(t.scale) +
        '"><span class="rs-scale-label">' +
        html(t.scale) +
        '</span><div class="rs-mult">' +
        FACTORS.map(function (x) {
          return '<button type="button" data-f="' + x[0] + '">' + x[1] + '</button>';
        }).join('') +
        '<label class="rs-own" title="' +
        html(t.own) +
        '"><input data-own inputmode="decimal" autocomplete="off" aria-label="' +
        html(t.own) +
        '"><span aria-hidden="true">×</span></label></div><b class="rs-factor" data-factor></b><button type="button" class="rs-orig" data-orig hidden>↺ ' +
        html(t.orig) +
        '</button></div>' +
        '<div class="rs-more">' +
        (b
          ? '<label class="rs-more-field"><span>' +
            html(t.want) +
            '</span><span class="rs-unit-input"><input data-want inputmode="decimal" autocomplete="off" placeholder="' +
            html(num(b.value)) +
            '">' +
            (b.unit ? '<small translate="no">' + html(b.unit) + '</small>' : '') +
            '</span></label>'
          : '<label class="rs-more-field"><span>' +
            html(t.from) +
            '</span><input data-from autocomplete="off" placeholder="' +
            html(t.fromPh) +
            '"></label><label class="rs-more-field"><span>' +
            html(t.want) +
            '</span><input data-to autocomplete="off" placeholder="' +
            html(t.toPh) +
            '"></label>') +
        (options
          ? '<div class="rs-more-field rs-have"><span>' +
            html(t.have) +
            '</span><span class="rs-have-row"><input data-have autocomplete="off" placeholder="' +
            html(t.havePh) +
            '" aria-label="' +
            html(t.have) +
            '"><i>' +
            html(t.of) +
            '</i><select data-line translate="no" aria-label="' +
            html(t.ingredients) +
            '">' +
            options +
            '</select></span></div>'
          : '') +
        '</div><p class="rs-warn" data-warn role="status"></p>' +
        '<div class="rs-cols"><section><h3>' +
        html(t.ingredients) +
        '</h3><ul class="rs-ings" data-ings translate="no"></ul>' +
        (r.ingredients.length ? '' : '<p class="rs-empty">' + html(t.noIng) + '</p>') +
        '</section>' +
        (r.steps.length
          ? '<section><h3>' +
            html(t.steps) +
            '</h3><ol class="rs-steps" translate="no">' +
            r.steps
              .map(function (s, i) {
                return recipePartName(s)
                  ? '<li class="rs-part">' + html(recipePartName(s)) + '</li>'
                  : '<li><label><input type="checkbox"><span class="rs-step-n">' +
                      nums[i] +
                      '</span><span class="rs-step-t">' +
                      html(s) +
                      '</span></label></li>';
              })
              .join('') +
            '</ol></section>'
          : '') +
        '</div><div class="rs-buttons"><button type="button" class="fc-btn" data-copy>' +
        html(t.copy) +
        '</button><button type="button" class="fc-btn" data-print>' +
        html(t.print) +
        '</button></div>';
      paint();
    }
    // Alles wat met de factor verandert: opbrengst, knoppen, ingrediënten.
    function paint() {
      var r = current();
      if (!r) return;
      var meta = [];
      if (r.yield)
        meta.push(
          html(t.yieldWord) +
            ' <b' +
            (f !== 1 && base() ? ' class="is-scaled"' : '') +
            ' translate="no">' +
            html(yieldNow()) +
            '</b>'
        );
      meta.push(
        html(
          plural(
            t.ingWord,
            r.ingredients.filter(function (l) {
              return !recipePartName(l);
            }).length
          )
        )
      );
      if (r.steps.length)
        meta.push(
          html(
            plural(
              t.stepWord,
              r.steps.filter(function (s) {
                return !recipePartName(s);
              }).length
            )
          )
        );
      $('meta').innerHTML = meta.join(' · ');
      var preset = false;
      root.querySelectorAll('[data-f]').forEach(function (b) {
        var on = Math.abs(Number(b.getAttribute('data-f')) - f) < 1e-9 && !bad;
        if (on) preset = true;
        b.classList.toggle('is-on', on);
      });
      root.querySelector('.rs-own').classList.toggle('is-on', !preset && !bad);
      $('factor').textContent = f !== 1 && !bad ? '× ' + num(f) : '';
      $('orig').hidden = f === 1 && !bad;
      $('warn').textContent = bad ? t.bad : '';
      $('ings').innerHTML = r.ingredients
        .map(function (l) {
          var x = scaleOne(l, f);
          if (x.head) return '<li class="rs-part">' + html(x.head) + '</li>';
          return (
            '<li><label><input type="checkbox"><span>' +
            (x.qty ? '<strong class="rs-qty">' + html(x.qty) + '</strong> ' : '') +
            html(x.rest) +
            (x.note ? ' <small>(' + html(x.note) + ')</small>' : '') +
            '</span></label></li>'
          );
        })
        .join('');
    }
    function update() {
      var text = $('text').value;
      var before = current();
      recipes = read(text);
      // Zelfde recept blijft gekozen en omgerekend terwijl je de tekst aanpast.
      if (pick >= recipes.length) pick = 0;
      if (!before || !current() || before.title !== current().title) f = 1;
      bad = false;
      render();
    }
    // Als platte tekst (kopiëren): titel, opbrengst, ingrediënten en bereiding.
    function lines() {
      var r = current();
      var out = [r.title || t.untitled];
      if (r.yield) out.push(t.yieldWord + ' ' + yieldNow() + (f !== 1 ? ' (' + t.factor + ' ' + num(f) + ')' : ''));
      out.push('', t.ingredients);
      r.ingredients.forEach(function (l) {
        var x = scaleOne(l, f);
        out.push(
          x.head
            ? x.head + ':'
            : (x.qty ? x.qty + ' ' : '') + x.rest + (x.note && x.note !== t.none ? ' (' + x.note + ')' : '')
        );
      });
      if (r.steps.length) {
        var nums = recipeStepNumbers(r.steps);
        out.push('', t.steps);
        r.steps.forEach(function (s, i) {
          out.push(nums[i] ? nums[i] + '. ' + s : recipePartName(s) + ':');
        });
      }
      return out.join('\n');
    }
    function copy() {
      var text = lines();
      var btn = $('copy');
      var done = function () {
        btn.textContent = t.copied;
        setTimeout(function () {
          btn.textContent = t.copy;
        }, 1600);
      };
      var old = function () {
        var a = document.createElement('textarea');
        a.value = text;
        document.body.appendChild(a);
        a.select();
        if (document.execCommand('copy')) done();
        a.remove();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, old);
      else old();
    }
    // Printen: het omgerekende recept op staand A4 (zelfde blad als de foodcost-calculator, .fc-sheet).
    function print() {
      var r = current();
      var nums = recipeStepNumbers(r.steps);
      var sheet = document.createElement('div');
      sheet.className = 'fc-sheet rs-sheet';
      sheet.innerHTML =
        '<header><div class="fc-sheet-logo">SAVOUR</div><div class="fc-sheet-date">' +
        html(
          t.printed + ' ' + new Date().toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
        ) +
        '</div></header><h1>' +
        html(r.title || t.untitled) +
        '</h1><p>' +
        html(
          [r.yield ? t.yieldWord + ' ' + yieldNow() : '', f !== 1 ? '× ' + num(f) : ''].filter(Boolean).join(' · ')
        ) +
        '</p><h2>' +
        html(t.ingredients) +
        '</h2><table><tbody>' +
        r.ingredients
          .map(function (l) {
            var x = scaleOne(l, f);
            return x.head
              ? '<tr><th colspan="2">' + html(x.head) + '</th></tr>'
              : '<tr><td class="rs-q">' +
                  html(x.qty) +
                  '</td><td>' +
                  html(x.rest + (x.note && x.note !== t.none ? ' (' + x.note + ')' : '')) +
                  '</td></tr>';
          })
          .join('') +
        '</tbody></table>' +
        (r.steps.length
          ? '<h2>' +
            html(t.steps) +
            '</h2><ol>' +
            r.steps
              .map(function (s, i) {
                return nums[i]
                  ? '<li value="' + nums[i] + '">' + html(s) + '</li>'
                  : '<li class="rs-sheet-part">' + html(recipePartName(s)) + '</li>';
              })
              .join('') +
            '</ol>'
          : '') +
        '<footer>' +
        html(t.made) +
        ' · savour.page</footer>';
      var page = document.createElement('style');
      page.textContent = '@page { size: A4 portrait; margin: 15mm; }';
      document.head.appendChild(page);
      document.body.appendChild(sheet);
      document.documentElement.classList.add('fc-printing');
      window.addEventListener(
        'afterprint',
        function () {
          sheet.remove();
          page.remove();
          document.documentElement.classList.remove('fc-printing');
        },
        { once: true }
      );
      window.print();
    }
    // Eén manier tegelijk, zoals in de app: wat je als laatste invult telt, de andere velden worden leeg.
    root.addEventListener('input', function (e) {
      var el = e.target;
      if (el.hasAttribute('data-text')) {
        clearTimeout(timer);
        timer = setTimeout(update, 120);
      } else if (el.hasAttribute('data-own')) {
        if (!el.value.trim()) return setFactor(1, 'own');
        setFactor(parseAmount(numbers(el.value).trim()), 'own');
      } else if (el.hasAttribute('data-want')) {
        var b = base();
        if (!el.value.trim()) return setFactor(1, 'want');
        setFactor(parseAmount(numbers(el.value).trim()) / b.value, 'want');
      } else if (el.hasAttribute('data-from') || el.hasAttribute('data-to')) {
        var from = $('from').value.trim();
        var to = $('to').value.trim();
        if (!from || !to) return setFactor(1, 'want');
        setFactor(yieldFactor(from, to), 'want');
      } else if (el.hasAttribute('data-have') || el.hasAttribute('data-line')) {
        var have = $('have').value.trim();
        if (!have) return setFactor(1, 'have');
        setFactor(haveFactor(current().ingredients[Number($('line').value)], have), 'have');
      }
    });
    root.addEventListener('change', function (e) {
      if (e.target.hasAttribute('data-line') && $('have').value.trim())
        setFactor(haveFactor(current().ingredients[Number($('line').value)], $('have').value), 'have');
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-f')) setFactor(Number(b.getAttribute('data-f')));
      else if (b.hasAttribute('data-orig')) setFactor(1);
      else if (b.hasAttribute('data-pick')) {
        pick = Number(b.getAttribute('data-pick'));
        f = 1;
        bad = false;
        render();
      } else if (b.hasAttribute('data-example') || b.hasAttribute('data-reset')) {
        $('text').value = b.hasAttribute('data-example') ? t.ex : '';
        pick = 0;
        f = 1;
        update();
        if (b.hasAttribute('data-reset')) $('text').focus();
      } else if (b.hasAttribute('data-copy')) copy();
      else if (b.hasAttribute('data-print')) print();
    });
    update();
  }

  document.querySelectorAll('.rs-calc').forEach(setup);
})();
