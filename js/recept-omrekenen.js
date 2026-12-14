// Gratis gereedschap "Recept omrekenen" op de website (tools/site-gereedschap.mjs). Wordt door js/site.js alleen geladen
// op een pagina met <div class="rs-calc">, samen met js/features/scale.js: dezelfde rekenregels als de app,
// alleen kilo's en liters nauwkeuriger (exactQty).
// Er wordt niets verstuurd of bewaard: de tekst blijft in het venster staan tot de bezoeker de pagina sluit.
// Wat niet zeker omgerekend kan worden ("naar smaak", een regel zonder hoeveelheid, een tweede gewicht in de regel),
// blijft letterlijk staan en krijgt een opmerking.
(function () {
  var T = {
    nl: {
      paste: 'Je ingrediënten, één per regel',
      ph: '500 ml melk\n120 g eigeel\n100 g suiker\n1 vanillestokje',
      from: 'Het recept maakt',
      fromPh: '8 personen',
      to: 'Ik wil maken',
      toPh: '60 personen',
      or: 'Of keer',
      have: 'Of ik heb',
      havePh: '3,5 kg',
      of: 'van',
      example: 'Voorbeeld',
      reset: 'Leegmaken',
      result: 'Omgerekend',
      empty: 'Plak links je ingrediënten.',
      need: 'Vul in voor hoeveel het recept is en hoeveel je wilt maken.',
      bad: 'Dit kon niet worden omgerekend. Controleer de twee hoeveelheden: ze moeten dezelfde soort eenheid hebben.',
      asIs: 'niet omgerekend',
      none: 'geen hoeveelheid',
      second: 'tweede hoeveelheid niet omgerekend',
      copy: 'Kopiëren',
      copied: 'Gekopieerd',
      print: 'Printen',
      title: 'Omgerekend recept',
      printed: 'Geprint op',
      made: 'Omgerekend met het gratis gereedschap van Savour',
      small: 'Er wordt niets bewaard of verstuurd.',
      ex: ['500 ml melk\n120 g eigeel\n100 g suiker\n1 vanillestokje\nsnuf zout', '8 personen', '60 personen']
    },
    en: {
      paste: 'Your ingredients, one per line',
      ph: '500 ml milk\n120 g egg yolk\n100 g sugar\n1 vanilla pod',
      from: 'The recipe makes',
      fromPh: '8 portions',
      to: 'I want to make',
      toPh: '60 portions',
      or: 'Or times',
      have: 'Or I have',
      havePh: '3.5 kg',
      of: 'of',
      example: 'Example',
      reset: 'Clear',
      result: 'Scaled',
      empty: 'Paste your ingredients on the left.',
      need: 'Enter how much the recipe makes and how much you want to make.',
      bad: 'This could not be scaled. Check the two amounts: they need the same kind of unit.',
      asIs: 'not scaled',
      none: 'no amount',
      second: 'second amount not scaled',
      copy: 'Copy',
      copied: 'Copied',
      print: 'Print',
      title: 'Scaled recipe',
      printed: 'Printed on',
      made: 'Scaled with the free tool from Savour',
      small: 'Nothing is saved or sent.',
      ex: ['500 ml milk\n120 g egg yolk\n100 g sugar\n1 vanilla pod\npinch of salt', '8 portions', '60 portions']
    },
    de: {
      paste: 'Deine Zutaten, eine pro Zeile',
      ph: '500 ml Milch\n120 g Eigelb\n100 g Zucker\n1 Vanilleschote',
      from: 'Das Rezept ergibt',
      fromPh: '8 Personen',
      to: 'Ich brauche',
      toPh: '60 Personen',
      or: 'Oder mal',
      have: 'Oder ich habe',
      havePh: '3,5 kg',
      of: 'von',
      example: 'Beispiel',
      reset: 'Leeren',
      result: 'Umgerechnet',
      empty: 'Füge links deine Zutaten ein.',
      need: 'Trag ein, für wie viel das Rezept ist und wie viel du brauchst.',
      bad: 'Das ließ sich nicht umrechnen. Prüfe die beiden Mengen: Sie brauchen dieselbe Art von Einheit.',
      asIs: 'nicht umgerechnet',
      none: 'keine Menge',
      second: 'zweite Menge nicht umgerechnet',
      copy: 'Kopieren',
      copied: 'Kopiert',
      print: 'Drucken',
      title: 'Umgerechnetes Rezept',
      printed: 'Gedruckt am',
      made: 'Umgerechnet mit dem kostenlosen Werkzeug von Savour',
      small: 'Es wird nichts gespeichert oder gesendet.',
      ex: ['500 ml Milch\n120 g Eigelb\n100 g Zucker\n1 Vanilleschote\nPrise Salz', '8 Personen', '60 Personen']
    },
    es: {
      paste: 'Tus ingredientes, uno por línea',
      ph: '500 ml leche\n120 g yema de huevo\n100 g azúcar\n1 vaina de vainilla',
      from: 'La receta es para',
      fromPh: '8 personas',
      to: 'Quiero hacer',
      toPh: '60 personas',
      or: 'O por',
      have: 'O tengo',
      havePh: '3,5 kg',
      of: 'de',
      example: 'Ejemplo',
      reset: 'Vaciar',
      result: 'Convertida',
      empty: 'Pega tus ingredientes a la izquierda.',
      need: 'Indica para cuánto es la receta y cuánto quieres hacer.',
      bad: 'No se ha podido convertir. Revisa las dos cantidades: deben tener el mismo tipo de unidad.',
      asIs: 'sin convertir',
      none: 'sin cantidad',
      second: 'segunda cantidad sin convertir',
      copy: 'Copiar',
      copied: 'Copiado',
      print: 'Imprimir',
      title: 'Receta convertida',
      printed: 'Impreso el',
      made: 'Convertida con la herramienta gratuita de Savour',
      small: 'No se guarda ni se envía nada.',
      ex: [
        '500 ml leche\n120 g yema de huevo\n100 g azúcar\n1 vaina de vainilla\npizca de sal',
        '8 personas',
        '60 personas'
      ]
    },
    fr: {
      paste: 'Tes ingrédients, un par ligne',
      ph: '500 ml lait\n120 g jaunes d’œufs\n100 g sucre\n1 gousse de vanille',
      from: 'La recette donne',
      fromPh: '8 personnes',
      to: 'Je veux faire',
      toPh: '60 personnes',
      or: 'Ou fois',
      have: 'Ou j’ai',
      havePh: '3,5 kg',
      of: 'de',
      example: 'Exemple',
      reset: 'Vider',
      result: 'Convertie',
      empty: 'Colle tes ingrédients à gauche.',
      need: 'Indique pour combien est la recette et combien tu veux en faire.',
      bad: 'La conversion n’a pas pu se faire. Vérifie les deux quantités : il leur faut le même type d’unité.',
      asIs: 'non converti',
      none: 'sans quantité',
      second: 'deuxième quantité non convertie',
      copy: 'Copier',
      copied: 'Copié',
      print: 'Imprimer',
      title: 'Recette convertie',
      printed: 'Imprimé le',
      made: 'Convertie avec l’outil gratuit de Savour',
      small: 'Rien n’est enregistré ni envoyé.',
      ex: [
        '500 ml lait\n120 g jaunes d’œufs\n100 g sucre\n1 gousse de vanille\npincée de sel',
        '8 personnes',
        '60 personnes'
      ]
    }
  };
  var MAX_LINES = 200;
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
      .replace(/[   ]/g, ' ')
      .replace(/⁄/g, '/');
    if (lang === 'en')
      s = s
        .replace(/\d{1,3}(?:,\d{3})+(?!\d)/g, function (m) {
          return m.replace(/,/g, '');
        })
        .replace(/(\d)\.(\d{3})(?!\d)/g, '$1,$2');
    // "1 250 g" met een spatie als duizendtal (Frans).
    if (lang === 'fr') s = s.replace(/^(\D{0,3}\d{1,3}) (\d{3})(?=\s*(?:g|gr|kg|ml|cl|l)\b)/i, '$1$2');
    return s.trim();
  }
  // Opsommingsteken weg en "Boter 250 g" → "250 g boter", alleen met een bekende gewichts- of volumemaat achteraan.
  function cleanLine(raw) {
    var s = numbers(raw.replace(/^\s*(?:[•·▪◦‣*]|[-–—](?=\s))\s*/, ''));
    if (!s || parseIngredientAmount(s)) return s;
    var m = s.match(/^([^\d½⅓⅔¼¾]{2,60}?)[\s:–—-]+(\d[\d.,]*|[½⅓⅔¼¾])\s*([a-zA-Z]+)\.?$/);
    if (!m || !UNIT_INFO.get(m[3].toLowerCase()) || /(?:^|\s)(?:à|a|per|van|ca|circa|oven)$/i.test(m[1])) return s;
    return m[2] + ' ' + m[3] + ' ' + m[1].trim();
  }
  // "2 liter" naar "500 ml" = 0,25. Zonder eenheid in één van de twee (of allebei stuks): gewoon delen.
  function yieldFactor(from, to) {
    var a = parseIngredientAmount(numbers(from));
    var b = parseIngredientAmount(numbers(to));
    if (!a || !b || !(a.value > 0) || !(b.value > 0)) return null;
    if (a.unit && b.unit)
      return a.unit.family === b.unit.family ? (b.value * b.unit.base) / (a.value * a.unit.base) : NaN;
    // "8 personen" en "60 kg": dat is niet te delen. Een kaal getal krijgt de eenheid van het andere.
    if ((a.unit && b.rest.trim()) || (b.unit && a.rest.trim())) return NaN;
    return b.value / a.value;
  }
  function factorText(f) {
    return new Intl.NumberFormat(locale, { maximumFractionDigits: f < 1 ? 3 : 2 }).format(f);
  }

  function setup(root) {
    var mode = 'yield';
    var own = null;
    var out = [];
    root.innerHTML =
      '<div class="rs-grid"><div class="rs-main">' +
      '<label class="rs-field"><span>' +
      html(t.paste) +
      '</span><textarea data-text rows="9" spellcheck="false" placeholder="' +
      html(t.ph) +
      '"></textarea></label>' +
      '<div class="rs-yield"><label class="rs-field"><span>' +
      html(t.from) +
      '</span><input data-from autocomplete="off" placeholder="' +
      html(t.fromPh) +
      '"></label><i aria-hidden="true">→</i><label class="rs-field"><span>' +
      html(t.to) +
      '</span><input data-to autocomplete="off" placeholder="' +
      html(t.toPh) +
      '"></label></div>' +
      '<div class="rs-row"><span>' +
      html(t.or) +
      '</span><div class="rs-quick">' +
      [0.5, 2, 5, 10]
        .map(function (f) {
          return (
            '<button type="button" data-f="' + f + '" aria-pressed="false">' + (f === 0.5 ? '½' : f) + '×</button>'
          );
        })
        .join('') +
      '</div></div>' +
      '<div class="rs-row"><span>' +
      html(t.have) +
      '</span><div class="rs-have"><input data-have autocomplete="off" aria-label="' +
      html(t.have) +
      '" placeholder="' +
      html(t.havePh) +
      '"><span>' +
      html(t.of) +
      '</span><select data-line aria-label="' +
      html(t.paste) +
      '"></select></div></div>' +
      '<div class="rs-actions"><button type="button" class="fc-link" data-example>' +
      html(t.example) +
      '</button><button type="button" class="fc-link" data-reset>' +
      html(t.reset) +
      '</button></div></div>' +
      '<div class="rs-side"><div class="rs-head"><span class="fc-kicker">' +
      html(t.result) +
      '</span><b data-factor></b></div>' +
      '<p class="rs-note" data-note role="status"></p><ul class="rs-list" data-list translate="no"></ul>' +
      '<div class="rs-buttons"><button type="button" class="fc-btn" data-copy>' +
      html(t.copy) +
      '</button><button type="button" class="fc-btn" data-print>' +
      html(t.print) +
      '</button></div><p class="fc-small">' +
      html(t.small) +
      '</p></div></div>';
    var $ = function (k) {
      return root.querySelector('[data-' + k + ']');
    };
    function lines() {
      return $('text').value.split(/\r?\n/).map(cleanLine).filter(Boolean).slice(0, MAX_LINES);
    }
    // Keuzelijst "ik heb … van": alleen ingrediënten met een hoeveelheid; de keuze blijft staan als de tekst verandert.
    function fillSelect(list) {
      var sel = $('line');
      var now = sel.value;
      sel.innerHTML = list
        .map(function (l, i) {
          return parseIngredientAmount(l) ? '<option value="' + i + '">' + html(ingredientNameOf(l)) + '</option>' : '';
        })
        .join('');
      if (sel.querySelector('option[value="' + now + '"]')) sel.value = now;
    }
    function factor(list) {
      if (mode === 'factor') return own;
      if (mode === 'have') {
        var line = list[Number($('line').value)];
        return $('have').value.trim() && line ? yieldLike(line, numbers($('have').value)) : null;
      }
      return $('from').value.trim() && $('to').value.trim() ? yieldFactor($('from').value, $('to').value) || NaN : null;
    }
    // Zelfde regel als "Ik heb" in de app, maar botsende eenheden ("3 l" van iets in gram) geven een melding.
    function yieldLike(line, have) {
      var a = parseIngredientAmount(line);
      var b = parseIngredientAmount(have);
      if (a && b && b.unit && a.unit && a.unit.family !== b.unit.family) return NaN;
      if (a && b && b.unit && !a.unit) return NaN;
      var f = factorFromIngredient(line, have);
      return f == null ? NaN : f;
    }
    // Kilo's en liters tot op de gram en milliliter: de app rondt die af op wat je snel afleest (11,25 kg wordt 11,5 kg).
    function exactQty(line, f) {
      var p = parseIngredientAmount(line);
      if (f === 1 || !p || !p.unit || !/^(mass|volume)$/.test(p.unit.family)) return '';
      var range = p.value2 != null && isFinite(p.value2);
      var pick = range
        ? { value: p.value * f, word: p.unitText }
        : pickUnit(p.value * f * p.unit.base, p.unit, p.unitText);
      var info = UNIT_INFO.get(String(pick.word).toLowerCase());
      if (!info || info.base !== 1000) return '';
      var fmt = function (v) {
        return new Intl.NumberFormat(locale, { maximumFractionDigits: 3, useGrouping: false }).format(v);
      };
      return fmt(pick.value) + (range ? '-' + fmt(p.value2 * f) : '') + ' ' + pick.word;
    }
    function scaleOne(line, f) {
      if (recipePartName(line)) return { qty: '', rest: line, head: true, note: '' };
      var r = scaleIngredient(line, f);
      var note = '';
      if (r.note === 'qualitative' || (!r.qty && QUALITATIVE_AMOUNT.test(line))) note = t.asIs;
      else if (!r.qty) note = t.none;
      else if (f !== 1) {
        // "400 g tomaat (14 oz)": het tweede getal rekent niet mee. "2 x 400 g" wel: dat is de inhoud van één blik.
        var more = r.rest.match(/(^|[^\dx×])\s*(\d[\d.,]*)\s*([a-zA-Z]+)\b/);
        if (more && UNIT_INFO.get(more[3].toLowerCase()) && !/^\s*[x×]/i.test(r.rest)) note = t.second;
      }
      return { qty: (note !== t.asIs && exactQty(line, f)) || r.qty, rest: r.rest, note: note };
    }
    function update() {
      var list = lines();
      fillSelect(list);
      var f = factor(list);
      var ok = typeof f === 'number' && isFinite(f) && f >= 0.001 && f <= 10000;
      root.querySelectorAll('[data-f]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(mode === 'factor' && Number(b.getAttribute('data-f')) === own));
      });
      $('factor').textContent = ok && list.length ? '× ' + factorText(f) : '';
      $('note').textContent = !list.length ? t.empty : f == null ? t.need : ok ? '' : t.bad;
      $('note').classList.toggle('is-warn', !!list.length && f != null && !ok);
      out = ok
        ? list.map(function (l) {
            return scaleOne(l, f);
          })
        : [];
      $('list').innerHTML = out
        .map(function (r) {
          return (
            '<li' +
            (r.head ? ' class="is-head"' : '') +
            '>' +
            (r.qty ? '<b>' + html(r.qty) + '</b> ' : '') +
            '<span>' +
            html(r.rest) +
            '</span>' +
            (r.note ? ' <small>(' + html(r.note) + ')</small>' : '') +
            '</li>'
          );
        })
        .join('');
      $('copy').disabled = $('print').disabled = !out.length;
    }
    function text() {
      return out
        .map(function (r) {
          return (
            (r.qty ? r.qty + ' ' : '') + r.rest + (r.note === t.asIs || r.note === t.second ? ' (' + r.note + ')' : '')
          );
        })
        .join('\n');
    }
    function copy() {
      var done = function () {
        $('copy').textContent = t.copied;
        setTimeout(function () {
          $('copy').textContent = t.copy;
        }, 1600);
      };
      var old = function () {
        var a = document.createElement('textarea');
        a.value = text();
        document.body.appendChild(a);
        a.select();
        if (document.execCommand('copy')) done();
        a.remove();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text()).then(done, old);
      else old();
    }
    // Printen: alleen de omgerekende lijst, staand A4 (zelfde blad als de foodcost-calculator, .fc-sheet).
    function print() {
      var to = mode === 'yield' ? $('to').value.trim() : '';
      var sheet = document.createElement('div');
      sheet.className = 'fc-sheet rs-sheet';
      sheet.innerHTML =
        '<header><div class="fc-sheet-logo">SAVOUR</div><div class="fc-sheet-date">' +
        html(
          t.printed + ' ' + new Date().toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
        ) +
        '</div></header><h1>' +
        html(t.title) +
        '</h1><p>' +
        html((to ? to + ' · ' : '') + $('factor').textContent) +
        '</p><table><tbody>' +
        out
          .map(function (r) {
            return r.head
              ? '<tr><th colspan="2">' + html(r.rest) + '</th></tr>'
              : '<tr><td class="rs-q">' +
                  html(r.qty) +
                  '</td><td>' +
                  html(r.rest + (r.note === t.asIs || r.note === t.second ? ' (' + r.note + ')' : '')) +
                  '</td></tr>';
          })
          .join('') +
        '</tbody></table><footer>' +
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
    // Eén manier tegelijk: wat je als laatste invult, telt; de andere manier wordt leeg.
    root.addEventListener('input', function (e) {
      var el = e.target;
      if (el.hasAttribute('data-to') || el.hasAttribute('data-from')) {
        mode = 'yield';
        $('have').value = '';
      } else if (el.hasAttribute('data-have') || el.hasAttribute('data-line')) {
        mode = $('have').value.trim() ? 'have' : 'yield';
        if (mode === 'have') $('to').value = '';
      }
      update();
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-f')) {
        mode = 'factor';
        own = Number(b.getAttribute('data-f'));
        $('to').value = $('have').value = '';
        update();
      } else if (b.hasAttribute('data-example') || b.hasAttribute('data-reset')) {
        var ex = b.hasAttribute('data-example') ? t.ex : ['', '', ''];
        mode = 'yield';
        $('text').value = ex[0];
        $('from').value = ex[1];
        $('to').value = ex[2];
        $('have').value = '';
        update();
      } else if (b.hasAttribute('data-copy')) copy();
      else if (b.hasAttribute('data-print')) print();
    });
    update();
  }

  document.querySelectorAll('.rs-calc').forEach(setup);
})();
