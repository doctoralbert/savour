// Navigatie tussen de schermen van de app, zoeken en de zijbalk.

// Pagina's die ook zonder account bereikbaar zijn.
const PUBLIC_PAGE_IDS = ['about', 'faq', 'guide', 'terms', 'privacy', 'contact', 'bug'];

// Adres en tabtitel volgen wat je ziet: een recept als /?recept=<id> met de receptnaam in de tab, de rest als /
// met "Savour". Zo landen vernieuwen en een gekopieerde link op het juiste recept, ook na een gedeelde link
// (/r/...). Alleen voor de app zelf; openbare pagina's hebben hun eigen adres.
// Elk scherm krijgt ook een stap in de geschiedenis van de browser, zodat de terugknop (en vegen op de telefoon)
// naar het vorige scherm of recept gaat in plaats van Savour te verlaten. Bewerken en importeren vervangen hun stap:
// na opslaan gaat terug dus naar de lijst, niet naar het bewerkscherm.
const APP_TITLE = document.title;
const HISTORY_REPLACE_VIEWS = ['editor', 'import'];
let restoringHistory = false;
function syncAppAddress(id) {
  if (!currentUser || location.pathname.startsWith('/admin')) return;
  const r = id === 'detail' && currentId ? findRecipe(currentId) : null;
  const path =
    !r || r.example
      ? '/'
      : r.linkSlug
        ? `/r/${encodeURIComponent(r.linkSlug)}`
        : `/?recept=${encodeURIComponent(currentId)}`;
  const state = {
    sv: id,
    r: r ? currentId : null,
    c: r ? recipeOpenContext : null,
    s: currentShared ?? null,
    f: currentFolder ?? null,
    x: viewSubState(id)
  };
  let now = history.state;
  // Nog geen eigen stap (net geladen of na een inloglink) en je opent een recept: eerst de lijst als stap ervoor.
  if (!now?.sv && id === 'detail' && !restoringHistory) {
    now = {
      sv: typeof recipeReturnView === 'string' ? recipeReturnView : 'recipes',
      r: null,
      c: null,
      s: state.s,
      f: state.f,
      x: recipeReturnSub
    };
    try {
      history.replaceState(now, '', '/');
    } catch (_) {}
  }
  const same =
    now?.sv === state.sv &&
    String(now?.r ?? '') === String(state.r ?? '') &&
    String(now?.f ?? '') === String(state.f ?? '') &&
    String(now?.s ?? '') === String(state.s ?? '');
  const replace =
    restoringHistory ||
    !now?.sv ||
    same ||
    HISTORY_REPLACE_VIEWS.includes(id) ||
    HISTORY_REPLACE_VIEWS.includes(now.sv);
  try {
    if (replace) history.replaceState(state, '', path);
    else history.pushState(state, '', path);
  } catch (_) {}
  document.title = r ? `${r.title} · Savour` : APP_TITLE;
}

// Terug of vooruit in de browser: het scherm uit die stap weer openen.
function restoreHistoryView(state) {
  restoringHistory = true;
  try {
    currentShared = state.s ?? null;
    currentFolder = state.f ?? null;
    if (state.sv === 'detail' && state.r && findRecipe(state.r)) {
      openRecipe(state.r, state.c || 'library');
      // Bij een recept bewaart de stap wat er open stond op het scherm ervoor (voor Terug).
      recipeReturnSub = state.x ?? null;
    } else {
      const id = state.sv === 'detail' ? 'recipes' : state.sv;
      setViewSubState(id, state.x);
      go(id);
    }
  } finally {
    restoringHistory = false;
  }
}

// Wat er binnen een scherm open staat, zodat vernieuwen, de terugknop van de browser en Terug vanuit een recept
// daar weer uitkomen: het tabblad en het open menu of gerecht in Foodcost, het open menu in Menu's, de open
// MEP-lijst, het tabblad in Instellingen en Allergenen. Bij een recept: wat er open stond op het scherm ervoor.
function viewSubState(id) {
  if (id === 'foodcost') return { t: costTab, m: costMenuOpen, o: [...costDishGroups], ...(costOpenFrom || {}) };
  if (id === 'menus') return { m: menusOpenId, g: menusDishOpen };
  if (id === 'mep') return { l: mepOpenId, k: mepCardId };
  if (id === 'settings') return { t: settingsTab };
  if (id === 'products') return { t: productTab || '' };
  if (id === 'detail') return recipeReturnSub;
  return null;
}

// Zet de stand van viewSubState terug, vóór het scherm wordt getekend.
function setViewSubState(id, x) {
  if (!x) return;
  if (id === 'foodcost') {
    if (x.t !== undefined) costTab = x.t;
    costMenuOpen = x.m ?? null;
    costDishGroups = new Set(x.o || []);
    // Een open gerecht (d) of de kostprijs van een recept (k) opent renderFoodcost zodra de prijzen er zijn.
    costReopen = x.d ? { d: x.d } : x.k ? { k: x.k } : null;
  } else if (id === 'menus') {
    menusOpenId = x.m ?? null;
    menusDishOpen = x.g ?? null;
  } else if (id === 'mep') {
    mepOpenId = x.l ?? null;
    mepCardId = x.k ?? null;
  } else if (id === 'settings' && x.t) settingsTab = x.t;
  else if (id === 'products' && x.t !== undefined) productTab = x.t;
}

// Binnen een scherm veranderd (ander tabblad, menu of gerecht geopend): de huidige stap in de geschiedenis
// bijwerken, zonder een nieuwe stap te maken.
function rememberViewState() {
  const id = document.querySelector('#appShell .view.active')?.id;
  const now = history.state;
  if (!currentUser || !id || now?.sv !== id || location.pathname.startsWith('/admin')) return;
  try {
    history.replaceState({ ...now, x: viewSubState(id) }, '', location.href);
  } catch (_) {}
}

// Na vernieuwen: de browser bewaart history.state, dus het scherm van vóór het vernieuwen weer openen
// (Foodcost met hetzelfde tabblad, een menu, een MEP-lijst, een recept met zijn Terug). Anders Alle recepten.
function restoreReloadedView() {
  const s = history.state;
  const recept = new URLSearchParams(location.search).get('recept');
  const ok =
    s?.sv &&
    location.pathname === '/' &&
    !HISTORY_REPLACE_VIEWS.includes(s.sv) &&
    (s.sv === 'detail' ? !!recept && String(s.r) === recept && !!findRecipe(recept) : !recept && !!$(s.sv));
  restoringHistory = true;
  try {
    showApp('recipes');
    if (ok && s.sv !== 'recipes') restoreHistoryView(s);
  } finally {
    restoringHistory = false;
  }
  return !!ok;
}

// Centrale navigatie: activeert een weergave in de app en tekent de inhoud ervan.
// ---- Balk bovenin op de telefoon (2026-11-11) ----
// Naar beneden scrollen: de balk met logo en menu schuift weg, zodat er meer recept in beeld is.
// Een stukje terug omhoog: hij komt meteen terug. Alleen op de telefoon; nooit als het menu openstaat of als je
// helemaal bovenaan bent. CSS: .topbar.is-hidden in css/mobile.css.
let topbarLastY = 0;
let topbarTicking = false;

function updateTopbarOnScroll() {
  topbarTicking = false;
  const y = Math.max(0, window.scrollY);
  const mobile = window.matchMedia('(max-width: 760px)').matches;
  const busy = document.body.classList.contains('mobile-menu-open') || document.activeElement?.closest?.('.topbar');
  // Alleen de balk zelf krijgt de klasse (niet de body): een wijziging aan de hele pagina tijdens het scrollen
  // laat Safari op de iPhone de vaste onderbalk even "meescrollen".
  const bar = document.querySelector('#appShell .topbar');
  if (!bar) return;
  if (!mobile || busy || y < 80) bar.classList.remove('is-hidden');
  else if (y > topbarLastY + 6) bar.classList.add('is-hidden');
  else if (y < topbarLastY - 6) bar.classList.remove('is-hidden');
  // Kleine trillingen (minder dan 6 pixels) tellen niet mee.
  if (Math.abs(y - topbarLastY) > 6 || y < 80) topbarLastY = y;
}

function onTopbarScroll() {
  if (topbarTicking) return;
  topbarTicking = true;
  requestAnimationFrame(updateTopbarOnScroll);
}

function go(id) {
  // Uitgelogd opent een informatiepagina in de publieke omgeving.
  if (PUBLIC_PAGE_IDS.includes(id) && !currentUser) {
    openPublicInfo(id);
    return;
  }
  // Werkvloer: alleen de recepten van het keukenteam (js/features/shared-maps.js, werkvloerRoute).
  if (werkvloerRoute(id)) return;
  // Mappen en keukenteams beheren (welke in het menu staan en in welke volgorde) staat in Instellingen → Menu.
  if (id === 'folderManage' || id === 'sharedManage') {
    go('settings');
    showSettingsTab('menu');
    return;
  }
  if (document.body.classList.contains('mobile-menu-open')) toggleMobileMenu(false);
  // Naar een ander scherm: de balk bovenin weer laten zien.
  document.querySelector('#appShell .topbar')?.classList.remove('is-hidden');
  closeAppNav();
  // Opnieuw naar een receptenlijst: altijd alle recepten, niet nog gefilterd op een letter, categorie of zoekwoord
  // van eerder (nieuwe gebruikers dachten dan dat ze recepten kwijt waren). Terug vanuit een recept houdt ze wel.
  if (LIST_VIEWS.includes(id) && !keepListFilters) resetListFilters();
  // "Alle recepten" toont altijd de volledige bibliotheek, zonder mapfilter of conceptfilter.
  if (id === 'recipes') {
    activeFolderCategory = '';
    showOnlyConcepts = false;
  }
  if (id !== 'detail' && document.body.classList.contains('cook-mode')) toggleCookMode(false);
  if (id !== 'import' && id !== 'editor') restoreEditorView();
  if ($('appShell')) $('appShell').classList.remove('public-info-mode');
  document.querySelectorAll('#appShell .view').forEach(v => v.classList.remove('active'));
  const view = $(id);
  if (!view) return;
  view.classList.add('active');
  syncAppAddress(id);
  document.querySelectorAll('[data-nav]').forEach(b => b.classList.toggle('active', b.dataset.nav === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderAppNav();
  if (id === 'recipes') renderRecipes();
  if (id === 'favorites') renderFavorites();
  if (id === 'folders' || id === 'folderManage') renderFolderManage();
  if (id === 'folders') renderFolders();
  if (id === 'categories') renderCategories();
  if (id === 'products') renderProducts();
  if (id === 'folderDetail') renderFolderDetail();
  if (id === 'shared') renderShared(currentShared);
  if (id === 'sharedManage') renderSharedManage();
  if (id === 'sharedFolderDetail') renderSharedFolderDetail();
  if (id === 'sharedMapManage') renderSharedMapManage(currentShared);
  if (id === 'settings') renderSettings();
  if (id === 'community') renderCommunity();
  if (id === 'mep') renderMep();
  if (id === 'foodcost') renderFoodcost();
  if (id === 'menus') renderMenus();
  if (id === 'pro') renderProPage($('proBody'));
  if (id === 'import') renderImportPlanNotice();
  // De eerste keer op dit scherm: korte rondleiding (js/features/tour.js).
  queueTour(id);
}

// Voegt eenmalig een snelknop ("+ ... toevoegen") toe onder een menulijst in de zijbalk.
// Keukenfoto's voor de fotoband boven mappen (css: .photo-band). Elke map krijgt op basis van zijn id altijd
// dezelfde foto uit de reeks; een keukenteam met een eigen foto gebruikt die.
const VIEW_PHOTOS = [
  'ingredienten-hout',
  'bord-pass',
  'ingredienten-keuken',
  'wortels',
  'uien',
  'eend-vuur',
  'brigade',
  'bloemen',
  'bloemenveld',
  'vuur-grill'
];

// pos: plek en grootte van een eigen foto (keukenteam, setPhotoPosVars in js/features/shared-maps.js).
function setViewPhoto(el, key, ownPhoto, pos = null) {
  if (!el) return;
  let h = 0;
  for (const ch of String(key)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const url = ownPhoto || `/assets/keuken/${VIEW_PHOTOS[h % VIEW_PHOTOS.length]}.jpg`;
  el.classList.add('photo-band');
  el.style.setProperty('--view-photo', `url("${String(url).replace(/["\\]/g, '')}")`);
  setPhotoPosVars(el, ownPhoto ? pos : null);
}

function addQuickButton(hostId, text, handler) {
  const host = $(hostId);
  if (!host) return;
  const old = host.parentElement?.querySelector('[data-quick-add="' + hostId + '"]');
  if (old) return;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'savour-v30-quick-add';
  b.dataset.quickAdd = hostId;
  b.innerHTML = '<span class="ico">＋</span>' + text;
  b.onclick = handler;
  host.insertAdjacentElement('afterend', b);
}

function activateView(id) {
  document.querySelectorAll('#appShell .view').forEach(v => v.classList.remove('active'));
  const view = $(id) || $('recipes');
  if (view) view.classList.add('active');
  document.querySelectorAll('[data-nav]').forEach(b => b.classList.toggle('active', b.dataset.nav === view?.id));
}

function renderActiveView(id) {
  if (id === 'recipes') renderRecipes();
  else if (id === 'favorites') renderFavorites();
  else if (id === 'folders') renderFolders();
  else if (id === 'categories') renderCategories();
  else if (id === 'folderDetail') renderFolderDetail();
  else if (id === 'shared') renderShared(currentShared);
  else if (id === 'sharedFolderDetail') renderSharedFolderDetail();
  else if (id === 'settings') renderSettings();
  else if (id === 'community') renderCommunity();
  else if (id === 'mep') renderMep();
  else if (['about', 'faq', 'terms', 'privacy', 'contact'].includes(id));
}

// Savour opent na inloggen direct de receptenbibliotheek ("Alle recepten").
function showApp(viewId = 'recipes') {
  $('landingView').style.display = 'none';
  $('publicInfoShell').style.display = 'none';
  $('publicRecipeShell').style.display = 'none';
  if ($('publicInviteShell')) $('publicInviteShell').style.display = 'none';
  $('appShell').style.display = 'grid';
  $('appShell').classList.remove('public-info-mode');
  activateView(viewId);
  renderActiveView(viewId);
  syncAppAddress(viewId);
  renderSharedNav();
  updateProfileHeader();
  queueTour(viewId);
}

function openMobileSearch() {
  const g = $('globalSearch'),
    input = $('mobileRecipeSearch');
  if (g && input) input.value = g.value;
  go('recipes');
  setTimeout(() => {
    const el = $('mobileRecipeSearch');
    if (el) {
      el.focus();
      el.select();
    }
  }, 80);
}

function searchAll(v) {
  if ($('recipes').classList.contains('active')) renderRecipes();
  else if (v.length > 1) {
    activeCat = '';
    activeFolderCategory = '';
    go('recipes');
    renderRecipes();
  }
}

function syncRecipeSearch(v) {
  const g = $('globalSearch'),
    m = $('mobileRecipeSearch');
  if (g) g.value = v;
  if (m && m.value !== v) m.value = v;
  activeCat = '';
  activeFolderCategory = '';
  renderRecipes();
}

// Schermen met een receptenlijst en filters (beginletter, categorie, zoeken in het keukenteam).
const LIST_VIEWS = ['recipes', 'favorites', 'folderDetail', 'shared', 'sharedFolderDetail'];
function resetListFilters() {
  window.savourAlphabet = { library: '', favorite: '' };
  window.folderAlphabet = '';
  window.sharedAlphabet = '';
  window.sharedFolderAlphabet = '';
  window.sharedSearch = '';
  window.sharedCategoryFilter = '';
  activeCat = '';
}

function backFromRecipe() {
  keepListFilters = true;
  try {
    backToRecipeList();
  } finally {
    keepListFilters = false;
  }
}
function backToRecipeList() {
  const view = recipeReturnView || 'recipes';
  // Foodcost, Menu's, MEP: hetzelfde tabblad, menu of gerecht als waar het recept vandaan kwam.
  setViewSubState(view, recipeReturnSub);
  if (view === 'sharedFolderDetail') {
    currentShared = recipeReturnShared;
    currentFolder = recipeReturnFolder;
    go('sharedFolderDetail');
  } else if (view === 'shared') {
    currentShared = recipeReturnShared;
    go('shared');
  } else if (view === 'folderDetail') {
    currentFolder = recipeReturnFolder;
    go('folderDetail');
  } else go(view);
  // Terug naar dezelfde plek in de lijst (go() springt eerst naar boven).
  const y = recipeReturnScroll;
  requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }));
}

function openSharedChooser() {
  if (!sharedMaps.length) {
    if (showsExampleTeam()) openExample('team');
    else newSharedMap();
    return;
  }
  const list = $('sharedChooserList');
  list.innerHTML = sharedMaps
    .map(
      m =>
        `<button class="shared-chooser-item" onclick="closeSharedChooser();openShared('${escJs(m.id)}')"><span class="chooser-ico">${icon('users')}</span><span><b>${esc(m.name)}</b><small>${m.recipeIds.length} recepten · ${m.folders.length} mappen</small></span><strong>${icon('chevron')}</strong></button>`
    )
    .join('');
  $('sharedChooserModal').classList.add('open');
}

function closeSharedChooser() {
  $('sharedChooserModal').classList.remove('open');
}

// Kiezer voor de eigen receptenmappen (onderste menu op de telefoon).
function openFolderChooser() {
  const own = getOrderedPersonalFolders().filter(f => !f.system);
  // Ook de mappen van je keukenteams, met de naam van het team erbij.
  const teamFolders = teamFolderEntries();
  if (!own.length && !teamFolders.length) {
    if (showsExampleFolder()) openExample('folder');
    else newFolder();
    return;
  }
  $('folderChooserList').innerHTML =
    own
      .map(
        f =>
          `<button class="shared-chooser-item" onclick="closeFolderChooser();openFolder('${escJs(f.id)}')"><span class="chooser-ico">${icon('folder')}</span><span><b>${esc(f.name)}</b><small>${folderCount(f)} recepten</small></span><strong>${icon('chevron')}</strong></button>`
      )
      .join('') +
    teamFolders
      .map(
        ({ m, f }) =>
          `<button class="shared-chooser-item is-team" onclick="closeFolderChooser();openSharedFolder('${escJs(m.id)}','${escJs(f.id)}')"><span class="chooser-ico">${icon('users')}</span><span><b>${esc(f.name)}</b><small>${esc(teamFolderLabel(m))} · ${sharedFolderCount(m, f)} ${esc(t('recepten'))}</small></span><strong>${icon('chevron')}</strong></button>`
      )
      .join('');
  $('folderChooserModal').classList.add('open');
}

function closeFolderChooser() {
  $('folderChooserModal').classList.remove('open');
}
