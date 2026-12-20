// De schermen van de rondleiding: hoe zet je de demo klaar voordat er een schermafdruk wordt gemaakt?
// Elk scherm begint met een verse demo (/?demo=1). "klaarzetten" draait in de pagina zelf, met de echte functies
// van de app. Wat de demo niet kan (een foto laten lezen, een import opslaan) vullen we hier aan met verzonnen
// gegevens; de demo in de app blijft zoals hij is. Er wordt nooit iets opgeslagen.
//
// print: true = de pagina zoals de printer hem krijgt, als vel papier op een donkere ondergrond.
// scroll: dit onderdeel komt net onder de bovenbalk te staan. Weglaten = bovenaan de pagina.

// Alles in de demo staat al in vijf talen; dit is wat de rondleiding daar zelf aan toevoegt.
// word: het Word-bestand waarmee de rondleiding begint (wordt echt door de Savour-lezer gelezen). Eén hoeveelheid
// is in het bestand nooit ingevuld.
const EIGEN = {
  nl: {
    zoek: 'citroen',
    voorbeeld: 'Voorbeeld',
    zaak: 'Naam van je zaak',
    warm: 'Warme kant',
    patisserie: 'Patisserie',
    slug: 'chocolademousse',
    word: {
      naam: 'Recepten koude kant.docx',
      regels: [
        ['kop', 'Chimichurri'],
        'Opbrengst: 5 dl',
        '…. gram bladpeterselie',
        '3 dl olijfolie',
        '1 dl rode wijnazijn',
        '4 tenen knoflook',
        '1 rode peper',
        'Bereiding',
        'Hak de peterselie, knoflook en peper fijn. Meng met de olie en azijn.',
        'Laat minstens een uur trekken.',
        ['kop', 'Mosterdvinaigrette'],
        'Opbrengst: 5 dl',
        '50 gram Dijonmosterd',
        '1 dl witte wijnazijn',
        '3,5 dl zonnebloemolie',
        '10 gram honing',
        'Bereiding',
        'Klop mosterd, azijn en honing glad.',
        'Monteer met de olie.'
      ]
    }
  },
  en: {
    zoek: 'lemon',
    voorbeeld: 'Example',
    zaak: 'Your business name',
    warm: 'Hot section',
    patisserie: 'Pastry',
    slug: 'chocolate-mousse',
    word: {
      naam: 'Cold section recipes.docx',
      regels: [
        ['kop', 'Chimichurri'],
        'Yield: 500 ml',
        '…. g flat-leaf parsley',
        '300 ml olive oil',
        '100 ml red wine vinegar',
        '4 cloves garlic',
        '1 red chilli',
        'Method',
        'Finely chop the parsley, garlic and chilli. Mix with the oil and vinegar.',
        'Leave to infuse for at least an hour.',
        ['kop', 'Mustard vinaigrette'],
        'Yield: 500 ml',
        '50 g Dijon mustard',
        '100 ml white wine vinegar',
        '350 ml sunflower oil',
        '10 g honey',
        'Method',
        'Whisk the mustard, vinegar and honey until smooth.',
        'Emulsify with the oil.'
      ]
    }
  },
  de: {
    zoek: 'zitrone',
    voorbeeld: 'Beispiel',
    zaak: 'Name deines Betriebs',
    warm: 'Warme Küche',
    patisserie: 'Patisserie',
    slug: 'mousse-au-chocolat',
    word: {
      naam: 'Rezepte kalte Küche.docx',
      regels: [
        ['kop', 'Chimichurri'],
        'Ergibt: 500 ml',
        '…. g glatte Petersilie',
        '300 ml Olivenöl',
        '100 ml Rotweinessig',
        '4 Knoblauchzehen',
        '1 rote Chili',
        'Zubereitung',
        'Petersilie, Knoblauch und Chili fein hacken. Mit Öl und Essig mischen.',
        'Mindestens eine Stunde ziehen lassen.',
        ['kop', 'Senfvinaigrette'],
        'Ergibt: 500 ml',
        '50 g Dijonsenf',
        '100 ml Weißweinessig',
        '350 ml Sonnenblumenöl',
        '10 g Honig',
        'Zubereitung',
        'Senf, Essig und Honig glatt rühren.',
        'Mit dem Öl aufschlagen.'
      ]
    }
  },
  es: {
    zoek: 'limón',
    voorbeeld: 'Ejemplo',
    zaak: 'Nombre de tu negocio',
    warm: 'Cocina caliente',
    patisserie: 'Pastelería',
    slug: 'mousse-de-chocolate',
    word: {
      naam: 'Recetas cuarto frío.docx',
      regels: [
        ['kop', 'Chimichurri'],
        'Rendimiento: 500 ml',
        '…. g de perejil',
        '300 ml de aceite de oliva',
        '100 ml de vinagre de vino tinto',
        '4 dientes de ajo',
        '1 guindilla roja',
        'Elaboración',
        'Pica fino el perejil, el ajo y la guindilla. Mezcla con el aceite y el vinagre.',
        'Deja reposar al menos una hora.',
        ['kop', 'Vinagreta de mostaza'],
        'Rendimiento: 500 ml',
        '50 g de mostaza de Dijon',
        '100 ml de vinagre de vino blanco',
        '350 ml de aceite de girasol',
        '10 g de miel',
        'Elaboración',
        'Bate la mostaza, el vinagre y la miel.',
        'Emulsiona con el aceite.'
      ]
    }
  },
  fr: {
    zoek: 'citron',
    voorbeeld: 'Exemple',
    zaak: 'Nom de ta maison',
    warm: 'Partie chaude',
    patisserie: 'Pâtisserie',
    slug: 'mousse-au-chocolat',
    word: {
      naam: 'Recettes garde-manger.docx',
      regels: [
        ['kop', 'Chimichurri'],
        'Rendement : 500 ml',
        '…. g de persil plat',
        '300 ml d’huile d’olive',
        '100 ml de vinaigre de vin rouge',
        '4 gousses d’ail',
        '1 piment rouge',
        'Préparation',
        'Hacher finement le persil, l’ail et le piment. Mélanger avec l’huile et le vinaigre.',
        'Laisser infuser au moins une heure.',
        ['kop', 'Vinaigrette à la moutarde'],
        'Rendement : 500 ml',
        '50 g de moutarde de Dijon',
        '100 ml de vinaigre de vin blanc',
        '350 ml d’huile de tournesol',
        '10 g de miel',
        'Préparation',
        'Fouetter la moutarde, le vinaigre et le miel.',
        'Monter avec l’huile.'
      ]
    }
  }
};

export function schermenVoor(taal) {
  const E = EIGEN[taal];
  // Zoals een keuken met Savour Pro het ziet (alleen voor de schermafdruk; er gaat niets naar de server).
  const pro = `savourPlan = { ...savourPlan, pro: true, loaded: true, source: 'subscription', used: 0, limit: 150 };`;
  const bronnen = `go('import'); showImportPanel(); await wacht(500);`;

  // Het Word-bestand inlezen. Daarna een concept, zoals in een echt account (de demo slaat geen concepten op).
  const leesWord = `${bronnen}
  setImportFiles([await wordBestand()]);
  await processImport();
  if (batchDrafts.length !== 2) throw new Error('Het Word-bestand gaf ' + batchDrafts.length + ' recepten in plaats van 2.');
  batchDrafts.forEach((d, i) => (d._conceptId = 'rondleiding-' + i));
  renderBatchDrafts();
  await wacht(400);`;

  // Een recept openen. Eerst wachten op de allergenenlijst van Savour: zodra die er is, tekent de demo het open recept
  // opnieuw.
  const lijst = `await Promise.race([loadIngredientList(), wacht(15000)]); await wacht(300);`;
  const mousse = `${lijst} openRecipe('demo-mousse'); await wacht(400);`;

  // Een verzonnen logo: het teken van een bord met bestek, zonder naam van een bestaande zaak.
  const ZAAK = `{ name: '${E.zaak}', logo: 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 24 24" fill="none" stroke="#222" stroke-width="1" stroke-linecap="round"><circle cx="12" cy="12" r="11"/><circle cx="12" cy="12" r="4.2"/><path d="M5 7v3.2M6.2 7v3.2M3.8 7v3.2M3.8 10.2c0 2 2.4 2 2.4 0M5 11.8V17M19 17V7c-1.6 1-1.8 4-1.4 5.6H19"/></svg>') }`;
  // Printen zonder printvenster: de app maakt het vel zelf, met deze keuzes. Alleen het logo komt uit de rondleiding.
  const printen = `window.print = () => {}; fetchPrintBrand = async () => (${ZAAK});`;

  // Het keukenteam van de demo, aangevuld met mappen en met een kok en een werkvloer-account (verzonnen namen).
  const team = `
  const m = sharedMaps[0];
  m.folders = [
    { id: 'rl-warm', name: '${E.warm}', recipeIds: ['demo-beurre', 'demo-hollandaise', 'demo-kalfsfond', 'demo-eendenjus', 'demo-bisque'], system: false },
    { id: 'rl-pat', name: '${E.patisserie}', recipeIds: ['demo-mousse', 'demo-anglaise', 'demo-anna-brulee', 'demo-anna-peer'], system: false }
  ];
  m.members.push({ name: 'Sam', role: 'viewer', userId: 'rl-sam' }, { name: 'Noor', role: 'viewer', werkvloer: true, userId: 'rl-noor' });
  ${lijst}`;

  const mep = `go('mep'); await loadMep(); await wacht(400);`;
  // Volledige foodcost en Menu's (anders toont de demo de weergave van savour.page).
  const vol = `localStorage.removeItem(FOODCOST_LIVE_VIEW_KEY);`;
  const mepLijst = mode =>
    `${mep} openMepList('demo-mep-pat'); await wacht(500); setMepMode('${mode}'); await wacht(400);`;

  const SCHERMEN = {
    bibliotheek: { klaarzetten: `go('recipes');` },
    'import-bronnen': { klaarzetten: bronnen, scroll: { computer: '#importPanel', telefoon: '#importOptionText' } },
    'import-twijfel': {
      klaarzetten: leesWord,
      scroll: { computer: '#batchStatus', telefoon: "[data-batch-card='0']" }
    },
    'import-klaar': {
      klaarzetten: `${leesWord}
      syncBatchDrafts();
      batchDrafts[0].ingredients = batchDrafts[0].ingredients.map(r => r.replace(/^…\\. /, '60 '));
      renderBatchDrafts();`,
      scroll: { telefoon: '#batchImport .section-head' }
    },
    // Deze keuze hoort bij Savour Pro: dan ook het scherm zoals iemand met Pro het ziet.
    'import-foto': { klaarzetten: pro + bronnen, scroll: { computer: '#importPanel', telefoon: '#importOptionUrl' } },
    // De demo kan geen foto laten lezen. Dit is precies wat er op het kladje staat, in de vorm waarin de server het
    // teruggeeft (api/ai-import.js): twee lezingen van één cijfer verschillen, dus Savour vraagt het aan de kok.
    'import-kladje': {
      klaarzetten: `
      const foto = await (await fetch('/assets/kladjes/curd.jpg')).blob();
      const url = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(foto); });
      batchDrafts = [normalizeAiRecipe({
        title: 'Citruscurd', yield: '', category: categories[3], needs_review: true,
        ingredients: ['400 suiker', '8 eieren', '200 boter', '125 citroensap', '125 sinaasappelsap'], steps: [],
        unclear: ['8 eieren (of: 6 eieren)']
      }, { photo: url, _fromPhoto: true, sourceFile: 'kladje.jpg', _importIndex: 0, _conceptId: 'rondleiding-kladje' })];
      $('batchStatus').textContent = '1 recept uit 1 bestand verwerkt.';
      renderBatchDrafts(); go('batchImport'); await wacht(400);`,
      scroll: { computer: '#batchStatus', telefoon: '#batchStatus' }
    },

    // ---- Terugvinden ----
    zoeken: { klaarzetten: `go('recipes');` },
    gevonden: {
      klaarzetten: `go('recipes');
      const veld = $('mobileRecipeSearch');
      veld.value = '${E.zoek}';
      veld.dispatchEvent(new Event('input', { bubbles: true }));
      await wacht(600);`
    },
    map: { klaarzetten: `openFolder('demo-pat'); await wacht(300);` },

    // ---- In de keuken ----
    recept: { klaarzetten: mousse },
    omgerekend: { klaarzetten: `${mousse} setRecipeFactor(5); await wacht(300);` },
    kookmodus: {
      klaarzetten: `${mousse} setRecipeFactor(5); await wacht(200); await toggleCookMode(true); await wacht(300);`
    },

    // ---- Samenwerken ----
    team: { klaarzetten: `${team} await openShared('demo-shared'); await wacht(400);` },
    brigade: {
      klaarzetten: `${team} await openShared('demo-shared'); showTeamTab('brigade'); await wacht(400);`,
      scroll: "#appShell select[onchange*='changeMemberRole']"
    },
    werkvloer: {
      klaarzetten: `${team} startWerkvloerPreview('demo-shared'); await wacht(400);`,
      // In deze talen begint het recept met een M en staat het lager in de lijst.
      scroll: ['de', 'es', 'fr'].includes(taal) ? '#mobileRecipeSearch' : ''
    },
    'werkvloer-recept': {
      klaarzetten: `${team} startWerkvloerPreview('demo-shared'); await wacht(300); openRecipe('demo-mousse'); await wacht(400);`
    },

    // ---- mep-lijsten ----
    'mep-lijsten': { klaarzetten: mep },
    'mep-bewerken': { klaarzetten: mepLijst('bewerken'), scroll: { telefoon: '.mep-sec-name' } },
    'mep-lijst': { klaarzetten: mepLijst('overzicht') },
    'mep-print': {
      print: true,
      klaarzetten: `${printen} askChoice = async () => 'staand'; ${mepLijst('overzicht')} await printMepList(); await wacht(400);`
    },

    // ---- Allergenen en foodcost ----
    'allergenen-menu': { klaarzetten: `${mousse} document.querySelector('.rp-more').open = true; await wacht(200);` },
    allergenenkaart: { klaarzetten: `${mousse} await openAllergenCard(); await wacht(400);` },

    // ---- Menu's en foodcost ----
    // De voorbeeldkaart van de demo (demoCostData in js/features/foodcost-data.js). Deze schermen tonen de volledige
    // foodcost en Menu's, ook al staat de rest van de rondleiding op de weergave van savour.page (foodcostTestOn).
    // De regel onderaan met de live-weergave is alleen voor beheerders.
    'menu-kaart': {
      klaarzetten: `${vol} ${lijst} go('menus'); await ensureFoodcost(); menusOpen('demo-m-0'); await wacht(500);`
    },
    'menu-allergenen': {
      klaarzetten: `${vol} ${lijst} go('menus'); await ensureFoodcost(); menusOpen('demo-m-0'); menusSetTab('allergens'); await wacht(500);`
    },
    'menu-allergenen-print': {
      print: true,
      klaarzetten: `${vol} ${printen} askConfirm = async () => true; ${lijst} go('menus'); await ensureFoodcost(); menusOpen('demo-m-0'); menusSetTab('allergens'); await wacht(300); await menusPrintAllergens('demo-m-0'); await wacht(400);`
    },
    'foodcost-gerechten': {
      klaarzetten: `${vol} go('foodcost'); await ensureFoodcost(); setCostTab('dishes'); toggleCostDishGroup('demo-m-0'); await wacht(600);
      document.querySelectorAll('.kp-live-switch').forEach(x => x.remove());`
    },
    'foodcost-gerecht': {
      klaarzetten: `${vol} go('foodcost'); await ensureFoodcost(); setCostTab('dishes'); await wacht(300); openDishEditor('demo-d-0'); await wacht(600);
      document.querySelectorAll('.kp-live-switch').forEach(x => x.remove());`,
      scroll: { telefoon: '#costDialog .kp-lines' }
    },

    // ---- Printen en delen ----
    'print-keuze': { klaarzetten: `${mousse} printCurrentRecipe(); await wacht(700);` },
    'print-recept': {
      print: true,
      klaarzetten: `${printen} askPrintOptions = async () => ({ photos: true, notes: true, allergens: true, size: 'a4' });
      ${mousse} printCurrentRecipe(); await wacht(900);`
    },
    // De demo maakt geen echte link aan; dit is hetzelfde venster, met de link die de server anders teruggeeft.
    delen: {
      klaarzetten: `${mousse}
      $('shareLink').textContent = 'https://savour.page/r/${E.slug}';
      $('shareModal').classList.add('open');
      renderShareLinkState('demo-mousse', { slug: '${E.slug}', enabled: true, expires_at: null });
      await wacht(300);`
    },
    // Wat iemand zonder account ziet als hij op de link tikt: hetzelfde recept via de echte gastpagina.
    'gedeeld-recept': {
      klaarzetten: `${lijst}
      const r = recipes.find(x => x.id === 'demo-mousse');
      supabaseClient.rpc = async () => ({ data: { id: 'rondleiding', title: r.title, yield_text: r.yield, ingredients: r.ingredients, steps: r.steps } });
      await openPublicRecipeBySlug('${E.slug}');
      await wacht(500);`
    }
  };
  return { WORD: E.word, SCHERMEN };
}
