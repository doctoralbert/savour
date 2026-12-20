// Rondleidingen (2026-12-17): de eerste keer op een scherm een korte uitleg, stap voor stap. Een vlak op het scherm
// licht op en een kaartje vertelt wat je daar kunt. Vanzelf alleen voor nieuwe accounts (vanaf TOUR_SINCE) en in de
// demo; wie Savour al gebruikte krijgt geen verrassing, maar kan elke rondleiding starten via het i-knopje.
// Per account en per apparaat onthouden (onboardingFlag 'tour_<naam>', ook bij Overslaan).
// Een stap met een element dat er niet is of niet zichtbaar is, valt weg; een stap zonder element staat in het midden.
// el mag een lijst zijn: de eerste die zichtbaar is telt (bijvoorbeeld de menuknop op de telefoon).

const TOUR_SINCE = '2026-12-17';

const TOURS = {
  recipes: {
    view: 'recipes',
    steps: [
      {
        title: 'Welkom in je receptenbibliotheek',
        text: 'Hier staan al je eigen recepten. In een minuut zie je wat je hier allemaal kunt. Je kunt altijd overslaan.'
      },
      {
        el: ['#appShell .topbar .search', '#mobileRecipeSearch'],
        title: 'Zoeken',
        text: 'Zoek op receptnaam, ingrediënt, component of techniek. Zo vind je ook het recept waar die ene saus in zit.'
      },
      {
        el: ['#appShell .topbar .app-add-btn', '#recipes .recipe-page-actions .btn.gold'],
        title: 'Recepten toevoegen',
        text: 'Zet je recepten erin vanuit Word, PDF, Excel, een webpagina of een foto van een kladje, of typ er zelf een. Savour leest het en jij controleert alles voordat het wordt opgeslagen.'
      },
      {
        el: '#recipeAlphabet',
        title: 'Op beginletter',
        text: 'Met de letters spring je meteen naar recepten die met die letter beginnen.'
      },
      {
        el: '#categoryBar',
        title: 'Categorieën en mappen',
        text: 'Toon alleen één soort recept, zoals sauzen of desserts, of open een map. Met “Categorieën aanpassen” maak je je eigen indeling.'
      },
      {
        el: '#recipeGrid',
        title: 'Je recepten',
        text: 'Tik op een recept om het te openen: kookmodus, omrekenen, printen en delen. Met het sterretje zet je het bij je favorieten.'
      },
      {
        el: ['#appNav > [data-nav-group="recipes"] > .app-nav-btn', '#mobileMenuBtn'],
        title: 'Mappen',
        text: 'Onder Recepten staan ook je mappen: orden recepten per partie, menu of seizoen. Een recept kan in meer mappen staan.'
      },
      {
        el: ['#appNav > [data-nav-group="menus"] > .app-nav-btn', '.mobile-bottom-nav button[onclick*="menus"]'],
        title: 'Menu’s',
        text: 'Zet je gerechten in een menu of kaart. Daar zie je ook de kostprijs, de MEP en de allergenen.'
      },
      {
        el: ['#appNav > [data-nav-group="mep"] > .app-nav-btn', '.mobile-bottom-nav button[onclick*="mep"]'],
        title: 'MEP',
        text: 'Per post een lijst met alles wat vandaag klaar moet staan. Iedereen vinkt af op de eigen telefoon.'
      },
      {
        el: ['#appNav > [data-nav-group="foodcost"] > .app-nav-btn'],
        title: 'Foodcost',
        text: 'Reken uit wat een gerecht kost en wat je eraan overhoudt.'
      },
      {
        el: ['#appNav > [data-nav-group="teams"] > .app-nav-btn', '#mobileMenuBtn'],
        title: 'Keukenteams',
        text: 'Deel een receptenboek met je brigade. Iedereen kookt van dezelfde versie, op de eigen telefoon.'
      },
      {
        el: ['#appNavMine', '#appShell .topbar .profile'],
        title: 'Mijn Savour',
        text: 'Je account, Savour Pro, instellingen, taal en licht of donker. Uitleg nodig? Op elk scherm staat naast de titel een i-knopje, met daarin ook deze rondleiding.'
      }
    ]
  },
  detail: {
    view: 'detail',
    steps: [
      {
        el: '#detail .rp-head',
        title: 'Je recept',
        text: 'Het recept staat er precies zoals jij het hebt ingevoerd. Hier zie je de opbrengst en hoeveel ingrediënten en stappen het heeft.'
      },
      {
        el: '#detail .rp-actions .btn.gold',
        title: 'Kookmodus',
        text: 'Grote letters en het scherm blijft aan. Handig met natte handen in de keuken.'
      },
      {
        el: '#detail .rp-yield',
        title: 'Omrekenen',
        text: 'Kies ½×, 2×, 5× of 10×, typ een eigen factor, of reken om naar het aantal porties of de hoeveelheid van één ingrediënt die je hebt. Het origineel blijft altijd bewaard.'
      },
      {
        el: '#rpIngredients',
        title: 'Ingrediënten',
        text: 'Vink af wat je klaar hebt staan. De hoeveelheden rekenen mee als je omrekent.'
      },
      {
        el: '#detail .rp-actions',
        title: 'Bewerken, printen en delen',
        text: 'Pas het recept aan, print het netjes op A4 of deel een link, ook met iemand zonder account.'
      },
      {
        el: '#detail .rp-more',
        title: 'Meer',
        text: 'Onder deze knop zet je het recept in een map, maak je een kopie of verwijder je het.'
      }
    ]
  },
  import: {
    view: 'import',
    steps: [
      {
        el: '#import .import-shell',
        title: 'Recepten toevoegen',
        text: 'Kies importeren of zelf invoeren. Importeren kan uit Word, PDF, Excel, tekst, een webpagina of een andere recepten-app; met Pro ook uit foto’s van kladjes.'
      },
      {
        title: 'Jij controleert alles',
        text: 'De Savour-lezer zet ingrediënten en bereiding op de goede plek. Je ziet elk recept eerst in een controlescherm: wat twijfel geeft is gemarkeerd, en pas als jij akkoord geeft wordt het opgeslagen.'
      },
      {
        title: 'Veel tegelijk',
        text: 'Kies meerdere bestanden of een hele map tegelijk. Honderden recepten zijn zo binnen.'
      }
    ]
  },
  folders: {
    view: 'folders',
    steps: [
      {
        el: '#folders .section-head .btn.gold',
        title: 'Een map maken',
        text: 'Maak een map per partie, menu of seizoen, precies zoals jouw keuken werkt.'
      },
      {
        el: '#folderOverview',
        title: 'Je mappen',
        text: 'Open een map om recepten toe te voegen of te verwijderen. Een recept kan in meer mappen staan; het blijft één recept.'
      }
    ]
  },
  shared: {
    view: 'shared',
    steps: [
      {
        el: '#shared .kt-head',
        title: 'Je keukenteam',
        text: 'Eén receptenboek voor de hele brigade. Past iemand een recept aan, dan ziet iedereen dat meteen.'
      },
      {
        el: '#shared .kt-tool[onclick*="brigade"]',
        title: 'Brigade',
        text: 'Nodig collega’s uit en kies hun rol: sous-chef beheert mee, kok voegt toe en bewerkt, werkvloer bekijkt alleen.'
      },
      {
        el: ['#shared .kt-add-desktop', '#shared .btn.gold.compact-action'],
        title: 'Recepten in het team zetten',
        text: 'Zet je eigen recepten in het team. Ze blijven gekoppeld: pas je je eigen recept aan, dan verandert het teamrecept mee.'
      },
      {
        el: ['#ktSearch', '#shared .kt-lib-head'],
        title: 'Receptenbibliotheek van het team',
        text: 'Alle recepten van het team, met zoeken. Een recept openen werkt hetzelfde als in je eigen bibliotheek.'
      },
      {
        el: '#shared .kt-folders-head',
        title: 'Mappen in het team',
        text: 'Orden de teamrecepten in mappen, bijvoorbeeld per partie of per menukaart.'
      },
      {
        el: '#ktMep',
        title: 'MEP-lijsten van het team',
        text: 'Elke post zijn eigen MEP-lijst. Wat iemand afvinkt, zien de anderen meteen.'
      },
      {
        el: '#shared .kt-tool[onclick*="startWerkvloerPreview"]',
        title: 'Als medewerker bekijken',
        text: 'Zie het team zoals een medewerker het ziet, zonder iets aan te passen.'
      },
      {
        el: '#shared .kt-tool[onclick*="printSharedMap"]',
        title: 'Printen',
        text: 'Print de recepten van het team, bijvoorbeeld als map voor op de pass.'
      },
      {
        el: '#shared .kt-tool[onclick*="instellingen"]',
        title: 'Instellingen',
        text: 'Naam, foto en categorieën van het team.'
      }
    ]
  },
  menus: {
    view: 'menus',
    steps: [
      {
        title: 'Menu’s',
        text: 'Hier staan je gangenmenu’s en je à la carte kaart, per gerecht uitgewerkt met je eigen recepten.'
      },
      {
        el: '#menusBody .btn.gold',
        title: 'Menu maken',
        text: 'Kies een gangenmenu of een à la carte kaart en voeg je gerechten toe.'
      },
      {
        el: '#menusBody .mn-tiles',
        title: 'Open een menu',
        text: 'In een menu zie je bovenin vier tabbladen: de kaart, de kostprijs, de MEP en de allergenen. Alles over één menu op één plek.'
      }
    ]
  },
  mep: {
    view: 'mep',
    steps: [
      {
        title: 'MEP-lijsten',
        text: 'Per post een lijst met alles wat vandaag klaar moet staan: per kaart, met kopjes en onderdelen. Iedereen vinkt af op de eigen telefoon.'
      },
      {
        el: '#mepHeadActions .btn.gold',
        title: 'Nieuwe MEP-lijst',
        text: 'Begin een lijst voor een post, zelf of voor je keukenteam.'
      },
      {
        el: '#mepHeadActions .btn:not(.gold)',
        title: 'Importeren',
        text: 'Heb je al een MEP-lijst in Excel, Word of op papier? Savour leest hem in en jij keurt alles goed voordat hij wordt opgeslagen.'
      },
      {
        el: '#mepBody .mep-lists',
        title: 'Je lijsten',
        text: 'Open een lijst om af te vinken, te bewerken of te printen. Lijsten van je keukenteam staan eronder.'
      }
    ]
  },
  mepList: {
    view: 'mep',
    steps: [
      {
        el: '#mepBand .mep-modes',
        title: 'Lijst en Bewerken',
        text: 'In Lijst vink je af. In Bewerken voeg je kaarten, kopjes en onderdelen toe en zet je ze in de goede volgorde.'
      },
      {
        el: '#mepPageBody .mep-cover-mini',
        title: 'Couverts',
        text: 'Vul per kaart het aantal couverts in. Zo weet iedereen hoeveel er vandaag nodig is.'
      },
      {
        el: '#mepPageBody .mep-page-sec',
        title: 'Afvinken',
        text: 'Tik een onderdeel aan als het klaar is. Je collega’s zien het meteen, ook als je even geen internet hebt: Savour stuurt het later door.'
      },
      {
        el: '#mepPage .mep-filter',
        title: 'Alleen wat nog moet',
        text: 'Verberg wat al klaar is, zodat je alleen ziet wat nog gedaan moet worden.'
      },
      {
        el: '#mepBand .mep-tool',
        title: 'Kookmodus en printen',
        text: 'Kookmodus geeft grote letters en houdt het scherm aan. Printen zet de hele lijst op één A4.'
      },
      {
        el: '#mepBand .mep-more',
        title: 'Meer',
        text: 'Maak de lijst leeg voor een nieuwe dag, geef hem een andere naam, maak een kopie of archiveer hem.'
      }
    ]
  },
  products: {
    view: 'products',
    steps: [
      {
        title: 'Allergenen',
        text: 'Savour herkent per recept de allergenen uit de ingrediënten. Jij kijkt ze na en vult aan waar nodig.'
      },
      {
        el: '#productsWrap .products-tabs',
        title: 'Nakijken, ingrediënten en allergenen',
        text: 'Onder Nakijken staat wat Savour niet zeker weet. Bij Ingrediënten leg je per product de allergenen vast; dat geldt dan voor al je recepten.'
      },
      {
        el: '#productSearchInput',
        title: 'Zoeken en toevoegen',
        text: 'Zoek een ingrediënt of voeg er een toe, bijvoorbeeld een eigen product van je leverancier.'
      }
    ]
  },
  foodcost: {
    view: 'foodcost',
    steps: [
      {
        title: 'Foodcost',
        text: 'Reken uit wat een gerecht kost, wat je ervoor moet vragen en wat je eraan overhoudt. Jouw prijzen zie alleen jij.'
      },
      {
        el: '#foodcostBody .kp-tabs',
        title: 'Tabbladen',
        text: 'Onder Snel rekenen vul je de ingrediënten en hun inkoopprijs in en zie je meteen wat een portie kost.'
      },
      {
        el: '#foodcostBody .kp-steps',
        title: 'Drie stappen',
        text: 'Inkoopprijzen erin, ingrediënten koppelen en je eerste gerecht maken. De stap die aan de beurt is, licht op.'
      },
      {
        el: '#foodcostBody .kp-todos',
        title: 'Nog te doen',
        text: 'Hier staat alles wat nog ontbreekt voor een complete kostprijs, met een knop om het meteen in te vullen.'
      },
      {
        el: '#foodcostBody .fc-mode',
        title: 'Gerecht of basisrecept',
        text: 'Een gerecht reken je per portie. Een basisrecept, zoals een saus of fond, reken je per kilo, liter of stuk, zodat je het in je gerechten kunt gebruiken.'
      },
      {
        el: '#foodcostBody .fcx-panel',
        title: 'Live berekening',
        text: 'Hier zie je meteen de kostprijs, de verkoopprijs met en zonder btw, je foodcost en je marge. Met het slotje kies je zelf een prijs.'
      }
    ]
  },
  settings: {
    view: 'settings',
    steps: [
      {
        el: '#settings .settings-tabs',
        title: 'Instellingen',
        text: 'Je account, Savour Pro, het logo op je prints, de weergave, het menu, categorieën en het opschonen van dubbele recepten.'
      }
    ]
  }
};

// Welke rondleiding hoort bij een i-knopje (js/features/help.js).
const HELP_TOURS = {
  library: 'recipes',
  import: 'import',
  folders: 'folders',
  shared: 'shared',
  mep: 'mep',
  settings: 'settings'
};

let tourState = null; // { name, steps, i }
let tourTimer = null;
let tourTries = 0;

// Vanzelf alleen voor accounts van na de start van de rondleidingen, en in de demo.
function toursAutoOn() {
  if (!currentUser || document.body.classList.contains('guest-recipe')) return false;
  if (demoMode) return true;
  const made = String(currentUser.created_at || '').slice(0, 10);
  return !!made && made >= TOUR_SINCE;
}

function queueTour(name) {
  clearTimeout(tourTimer);
  tourTries = 0;
  if (!TOURS[name] || tourState || !toursAutoOn() || onboardingFlag('tour_' + name)) return;
  tourTimer = setTimeout(() => maybeStartTour(name), 700);
}

function tourBlocked() {
  return (
    !!document.querySelector('#welcomeFlow, .modal.open, .welcome-flow, .import-busy') ||
    document.body.classList.contains('cook-mode') ||
    document.body.classList.contains('mobile-menu-open')
  );
}

function maybeStartTour(name) {
  const tour = TOURS[name];
  if (!tour || tourState || onboardingFlag('tour_' + name)) return;
  if (!$(tour.view)?.classList.contains('active')) return;
  if (tourBlocked()) {
    // Eerst het venster dat open staat; daarna nog een paar keer proberen.
    if (++tourTries < 20) tourTimer = setTimeout(() => maybeStartTour(name), 1500);
    return;
  }
  startTour(name);
}

function tourTarget(sel) {
  for (const s of [].concat(sel || [])) {
    const el = document.querySelector(s);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden') return el;
  }
  return null;
}

function startTour(name) {
  const tour = TOURS[name];
  if (!tour) return;
  closeHelp();
  const steps = tour.steps.filter(s => !s.el || tourTarget(s.el));
  if (!steps.length) return;
  tourState = { name, steps, i: 0 };
  document.addEventListener('keydown', tourKey);
  window.addEventListener('resize', placeTour);
  window.addEventListener('scroll', placeTour, { passive: true });
  renderTourStep();
}

// Stoppen zonder te onthouden: hij komt terug (bijvoorbeeld als het welkomstscherm ervoor komt).
function dropTour() {
  if (!tourState) return;
  const name = tourState.name;
  endTour();
  try {
    localStorage.removeItem(onboardingKey('tour_' + name));
  } catch {}
}

function tourGo(delta) {
  if (!tourState) return;
  const i = tourState.i + delta;
  if (i >= tourState.steps.length) return endTour();
  if (i < 0) return;
  tourState.i = i;
  renderTourStep();
}

function endTour() {
  if (!tourState) return;
  setOnboardingFlag('tour_' + tourState.name);
  tourState = null;
  document.removeEventListener('keydown', tourKey);
  window.removeEventListener('resize', placeTour);
  window.removeEventListener('scroll', placeTour);
  $('tourLayer')?.remove();
}

function tourKey(e) {
  if (e.key === 'Escape') endTour();
  else if (e.key === 'ArrowRight') tourGo(1);
  else if (e.key === 'ArrowLeft') tourGo(-1);
}

function renderTourStep() {
  const { steps, i } = tourState;
  const s = steps[i];
  let layer = $('tourLayer');
  if (!layer) {
    document.body.insertAdjacentHTML(
      'beforeend',
      '<div id="tourLayer" class="tour-layer"><div class="tour-spot"></div><div class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tourTitle" tabindex="-1"></div></div>'
    );
    layer = $('tourLayer');
  }
  const last = i === steps.length - 1;
  layer.querySelector('.tour-card').innerHTML =
    `<div class="tour-count"><span>${i + 1} / ${steps.length}</span><button type="button" class="tour-skip" onclick="endTour()">${esc(t('Overslaan'))}</button></div>` +
    `<h3 id="tourTitle">${esc(t(s.title))}</h3><p>${esc(t(s.text))}</p>` +
    `<div class="tour-dots" aria-hidden="true">${steps.map((_, n) => `<i class="${n === i ? 'is-on' : ''}"></i>`).join('')}</div>` +
    `<div class="tour-actions">${i > 0 ? `<button type="button" class="btn" onclick="tourGo(-1)">${esc(t('Vorige'))}</button>` : ''}<button type="button" class="btn gold" onclick="tourGo(1)">${esc(t(last ? 'Klaar' : 'Volgende'))}</button></div>`;
  const el = s.el && tourTarget(s.el);
  if (el) el.scrollIntoView({ block: 'center', behavior: 'instant' });
  placeTour();
  setTimeout(placeTour, 400); // na het scrollen nog een keer goed zetten
  layer.querySelector('.tour-card .btn.gold')?.focus({ preventScroll: true });
}

// Uitgelicht vlak om het element, kaartje eronder of erboven (op de telefoon altijd onderin).
function placeTour() {
  if (!tourState) return;
  const layer = $('tourLayer');
  if (!layer) return;
  const s = tourState.steps[tourState.i];
  const el = s.el && tourTarget(s.el);
  const spot = layer.querySelector('.tour-spot');
  const card = layer.querySelector('.tour-card');
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  layer.classList.toggle('is-center', !el);
  card.style.left = card.style.top = '';
  if (!el) {
    spot.style.cssText = '';
    return;
  }
  const r = el.getBoundingClientRect();
  const pad = 6;
  const top = Math.max(4, r.top - pad);
  const left = Math.max(4, r.left - pad);
  const height = Math.min(vh - 8, r.bottom + pad) - top;
  const width = Math.min(vw - 8, r.right + pad) - left;
  spot.style.cssText = `top:${top}px;left:${left}px;width:${width}px;height:${height}px`;
  if (vw < 760) return; // telefoon: kaartje vast onderin (css)
  const cw = card.offsetWidth;
  const ch = card.offsetHeight;
  let y = top + height + 12;
  if (y + ch > vh - 12) y = top - ch - 12;
  if (y < 12) y = Math.min(vh - ch - 12, Math.max(12, top + 12));
  const x = Math.min(vw - cw - 12, Math.max(12, left + width / 2 - cw / 2));
  card.style.left = `${x}px`;
  card.style.top = `${y}px`;
}
