// De schermen van de rondleiding: hoe zet je de demo klaar voordat er een schermafdruk wordt gemaakt?
// Elk scherm begint met een verse demo (/?demo=1). "klaarzetten" draait in de pagina zelf, met de echte functies
// van de app. Wat de demo niet kan (een foto laten lezen, een import opslaan) vullen we hier aan met verzonnen
// gegevens; de demo in de app blijft zoals hij is. Er wordt nooit iets opgeslagen.
//
// print: true = de pagina zoals de printer hem krijgt, als vel papier op een donkere ondergrond.
// scroll: dit onderdeel komt net onder de bovenbalk te staan. Weglaten = bovenaan de pagina.

// Het Word-bestand waarmee de rondleiding begint (wordt echt door de Savour-lezer gelezen). Eén hoeveelheid is
// in het bestand nooit ingevuld.
export const WORD = {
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
};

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
const ZAAK = `{ name: 'Naam van je zaak', logo: 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 24 24" fill="none" stroke="#222" stroke-width="1" stroke-linecap="round"><circle cx="12" cy="12" r="11"/><circle cx="12" cy="12" r="4.2"/><path d="M5 7v3.2M6.2 7v3.2M3.8 7v3.2M3.8 10.2c0 2 2.4 2 2.4 0M5 11.8V17M19 17V7c-1.6 1-1.8 4-1.4 5.6H19"/></svg>') }`;
// Printen zonder printvenster: de app maakt het vel zelf, met deze keuzes. Alleen het logo komt uit de rondleiding.
const printen = `window.print = () => {}; fetchPrintBrand = async () => (${ZAAK});`;

// Het keukenteam van de demo, aangevuld met mappen en met een kok en een werkvloer-account (verzonnen namen).
const team = `
  const m = sharedMaps[0];
  m.folders = [
    { id: 'rl-warm', name: 'Warme kant', recipeIds: ['demo-beurre', 'demo-hollandaise', 'demo-kalfsfond', 'demo-eendenjus', 'demo-bisque'], system: false },
    { id: 'rl-pat', name: 'Patisserie', recipeIds: ['demo-mousse', 'demo-anglaise', 'demo-anna-brulee', 'demo-anna-peer'], system: false }
  ];
  m.members.push({ name: 'Sam', role: 'viewer', userId: 'rl-sam' }, { name: 'Noor', role: 'viewer', werkvloer: true, userId: 'rl-noor' });
  ${lijst}`;

const mep = `go('mep'); await loadMep(); await wacht(400);`;
const mepLijst = mode =>
  `${mep} openMepList('demo-mep-pat'); await wacht(500); setMepMode('${mode}'); await wacht(400);`;

export const SCHERMEN = {
  bibliotheek: { klaarzetten: `go('recipes');` },
  'import-bronnen': { klaarzetten: bronnen, scroll: { computer: '#importPanel', telefoon: '#importOptionText' } },
  'import-twijfel': { klaarzetten: leesWord, scroll: { computer: '#batchStatus', telefoon: "[data-batch-card='0']" } },
  'import-klaar': {
    klaarzetten: `${leesWord}
      syncBatchDrafts();
      batchDrafts[0].ingredients = batchDrafts[0].ingredients.map(r => r.replace(/^…\\. gram/, '60 gram'));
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
        title: 'Citruscurd', yield: '', category: 'Patisserie', needs_review: true,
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
      veld.value = 'citroen';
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
    scroll: "#appShell select[title^='Werkvloer']"
  },
  werkvloer: { klaarzetten: `${team} startWerkvloerPreview('demo-shared'); await wacht(400);` },
  'werkvloer-recept': {
    klaarzetten: `${team} startWerkvloerPreview('demo-shared'); await wacht(300); openRecipe('demo-mousse'); await wacht(400);`
  },

  // ---- MEP-lijsten ----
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
  // "Snel rekenen" met het voorbeeld dat in Savour zelf zit. De regel onderaan is alleen voor beheerders.
  foodcost: {
    klaarzetten: `go('foodcost'); await wacht(900);
      [...document.querySelectorAll('.fc-link')].find(b => b.textContent.trim() === 'Voorbeeld').click();
      document.querySelectorAll('.kp-live-switch').forEach(x => x.remove());
      await wacht(500);`,
    scroll: { computer: '.fc-dish', telefoon: '.fc-side' }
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
      $('shareLink').textContent = 'https://savour.page/r/chocolademousse';
      $('shareModal').classList.add('open');
      renderShareLinkState('demo-mousse', { slug: 'chocolademousse', enabled: true, expires_at: null });
      await wacht(300);`
  },
  // Wat iemand zonder account ziet als hij op de link tikt: hetzelfde recept via de echte gastpagina.
  'gedeeld-recept': {
    klaarzetten: `${lijst}
      const r = recipes.find(x => x.id === 'demo-mousse');
      supabaseClient.rpc = async () => ({ data: { id: 'rondleiding', title: r.title, yield_text: r.yield, ingredients: r.ingredients, steps: r.steps } });
      await openPublicRecipeBySlug('chocolademousse');
      await wacht(500);`
  }
};
