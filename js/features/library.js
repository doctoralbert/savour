// Receptenbibliotheek: lijst, zoeken, alfabetfilter, categoriefilter, favorieten en bulk verwijderen.

const ALPHABET_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function recipeLetters() {
  return ALPHABET_LETTERS.slice();
}

// ---- Alfabetfilter boven "Alle recepten" en "Favorieten" ----

function drawAlphabet(hostId, kind) {
  const host = document.getElementById(hostId);
  if (!host) return;
  const active = (window.savourAlphabet && window.savourAlphabet[kind]) || '';
  host.innerHTML =
    `<button type="button" class="${!active ? 'active' : ''}" onclick="window.setSavourAlphabet('${kind}','')">Alle</button>` +
    ALPHABET_LETTERS.map(
      l =>
        `<button type="button" class="${active === l ? 'active' : ''}" onclick="window.setSavourAlphabet('${kind}','${l}')">${l}</button>`
    ).join('');
}

function filterByAlphabet(list, kind) {
  const active = (window.savourAlphabet && window.savourAlphabet[kind]) || '';
  return active
    ? list.filter(r =>
        String(r.title ?? '')
          .trim()
          .toLocaleUpperCase('nl-NL')
          .startsWith(active)
      )
    : list;
}

function setSavourAlphabet(kind, letter) {
  window.savourAlphabet = window.savourAlphabet || { library: '', favorite: '' };
  window.savourAlphabet[kind] = String(letter || '').toUpperCase();
  if (kind === 'library') renderRecipes();
  else renderFavorites();
}

// ---- Receptenlijst (genummerde rijen met favorietster) ----

function recipeRowHtml(r, i, context) {
  const id = escJs(r.id),
    title = String(r?.title || ''),
    fav = Array.isArray(favorites) && favorites.includes(r.id);
  return (
    '<div class="savour-v13-row savour-v27-row' +
    (isRecipeLocked(r.id) ? ' is-locked' : '') +
    '" role="button" tabindex="0" onclick="openRecipe(\'' +
    id +
    "','" +
    context +
    "')\" onkeydown=\"if(event.key==='Enter'||event.key===' '){event.preventDefault();openRecipe('" +
    id +
    "','" +
    context +
    '\')}" aria-label="Open ' +
    esc(title) +
    '"><span class="savour-v13-number">' +
    String(i + 1).padStart(3, '0') +
    '</span><span class="savour-v13-name">' +
    esc(title) +
    (r.concept ? ' <span class="concept-label">' + esc(t('Concept · nog controleren')) + '</span>' : '') +
    (isRecipeLocked(r.id) ? ' <span class="concept-label recipe-lock-label">' + esc(t('Op slot')) + '</span>' : '') +
    '</span><button class="savour-v27-favorite" title="' +
    (fav ? 'Verwijder uit favorieten' : 'Toevoegen aan favorieten') +
    '" aria-label="' +
    (fav ? 'Verwijder uit favorieten' : 'Toevoegen aan favorieten') +
    '" onclick="event.stopPropagation();toggleFavorite(\'' +
    id +
    '\')">' +
    (fav ? '★' : '☆') +
    '</button><span class="savour-v13-arrow">›</span></div>'
  );
}

function renderRecipeList(list, hostId, countId, context) {
  const host = $(hostId);
  if (!host) return;
  const title = r => String(r?.title || '');
  const sorted = (list || []).slice().sort((a, b) => title(a).localeCompare(title(b), 'nl', { sensitivity: 'base' }));
  if ($(countId)) $(countId).textContent = sorted.length + ' ' + (context === 'favorite' ? 'favorieten' : 'recepten');
  host.className = 'savour-v13-list savour-v27-list';
  // Nog helemaal geen recepten (niet: niets gevonden bij zoeken): een welkom met foto en één duidelijke stap.
  // Werkvloer: de lijst zijn de recepten van de zaak, zonder welkomstblok.
  if (context === 'library' && !recipes.length && !isWerkvloer()) {
    // Lid van het keukenteam van een ander: daar staan de recepten van de keuken. Dat eerst, eigen import daarna.
    const team = (sharedMaps || []).find(m => m.ownerId && m.ownerId !== currentUser?.id);
    if (team) {
      host.innerHTML = `<div class="library-welcome" style="--welcome-photo:url('/assets/keuken/vuur-grill.jpg')"><div><h3>${esc(t('De recepten van je keuken staan in het keukenteam'))}</h3><p><span>${esc(t('Je bent lid van'))}</span> <b translate="no">${esc(team.name)}</b>. <span>${esc(t('Je eigen receptenboek is nog leeg; daar zet je recepten die alleen van jou zijn.'))}</span></p><div class="library-welcome-actions"><button type="button" class="btn gold" onclick="openShared('${escJs(team.id)}')"><span>${esc(t('Open'))}</span> <span translate="no">${esc(team.name)}</span></button><button type="button" class="btn" onclick="go('import');showImportPanel()">${esc(t('Eigen recepten importeren'))}</button></div></div></div>`;
      return;
    }
    const starts = [
      ['file', 'upload', t('Bestanden kiezen')],
      ['camera', 'camera', t('Foto maken')],
      ['text', 'paste', t('Tekst plakken')]
    ];
    if (onPhone() && isPro()) starts.unshift(...starts.splice(1, 1));
    host.innerHTML = `<div class="library-welcome" style="--welcome-photo:url('/assets/keuken/vuur-grill.jpg')"><div><h3>${esc(t('Je receptenboek is nog leeg'))}</h3><p>${esc(t('De Savour-lezer zet ingrediënten en bereiding op de goede plek. Jij kijkt het na voordat het wordt opgeslagen.'))}</p><div class="library-welcome-actions">${starts.map(([key, sign, label], i) => `<button type="button" class="btn${i ? '' : ' gold'}" onclick="welcomeChoice('${key}')">${icon(sign, { size: 18 })}<span>${esc(label)}</span>${key === 'camera' && !isPro() ? ' <span class="pro-tag">Pro</span>' : ''}</button>`).join('')}</div><div class="library-welcome-links"><button type="button" onclick="welcomeChoice('example')">${esc(t('Probeer met een voorbeeldrecept'))}</button><button type="button" onclick="welcomeChoice('new')">${esc(t('Zelf een recept typen'))}</button></div></div></div>`;
    return;
  }
  host.innerHTML = sorted.length
    ? sorted.map((r, i) => recipeRowHtml(r, i, context)).join('')
    : '<div class="empty">' +
      (context === 'favorite'
        ? 'Je hebt nog geen favorieten. Klik op ☆ bij een recept om het toe te voegen.'
        : 'Geen recepten gevonden.') +
      '</div>';
}

function renderRecipes() {
  drawAlphabet('recipeAlphabet', 'library');
  if (!currentUser) return;
  // Werkvloer: "Kasteel Maurick recepten", de recepten van de zaak (js/features/shared-maps.js).
  const floor = werkvloerTeam();
  // De naam apart, zodat "recepten" wordt vertaald en de naam van de zaak niet.
  if ($('recipesTitle'))
    $('recipesTitle').innerHTML = floor
      ? `<span translate="no">${esc(floor.name)}</span> <span>${esc(t('recepten'))}</span>`
      : esc(t('Alle recepten'));
  $('recipes')?.classList.toggle('library-empty', !demoMode && !floor && !recipes.length);
  renderWerkvloerHead(floor);
  renderStartChecklist();
  renderRecipeProHint();
  renderConceptBar();
  renderCategoryBar();
  renderRecipeList(filteredLibraryRecipes(), 'recipeGrid', 'recipeCount', 'library');
}

// Bibliotheek gefilterd op zoekterm (titel, ingrediënten, bereiding), gekozen map, categorie en beginletter.
function filteredLibraryRecipes() {
  const text = v => String(v ?? '');
  const q = (
    document.getElementById('mobileRecipeSearch')?.value ||
    document.getElementById('globalSearch')?.value ||
    ''
  )
    .toLowerCase()
    .trim();
  let list = (isWerkvloer() ? werkvloerRecipes() : recipes || []).filter(
    r =>
      !q ||
      text(r.title).toLowerCase().includes(q) ||
      text(r.ingredients?.join(' ')).toLowerCase().includes(q) ||
      text(r.steps?.join(' ')).toLowerCase().includes(q)
  );
  if (activeFolderCategory) {
    list = list.filter(r =>
      folders?.some(
        f =>
          String(f.id) === String(activeFolderCategory) &&
          ((f.system && f.name === 'A t/m Z') || (f.recipeIds || []).some(id => String(id) === String(r.id)))
      )
    );
  }
  // Werkvloer: de categorie binnen het keukenteam (js/features/shared-maps.js, teamCategories).
  const floorCats = isWerkvloer();
  if (activeCat) list = list.filter(r => (floorCats ? recipeTeamCats(r) : recipeOwnCats(r)).includes(activeCat));
  if (showOnlyConcepts) list = list.filter(r => r.concept);
  return filterByAlphabet(list, 'library');
}

// ---- Concepten (gelezen, nog niet goedgekeurd; import.js) ----
// Rustige balk boven de lijst: hoeveel concepten er zijn, met een knop om alleen die te tonen en alles goed te keuren.
let showOnlyConcepts = false;

function renderConceptBar() {
  const host = $('conceptBar');
  if (!host) return;
  const n = conceptRecipes().length;
  if (!n) showOnlyConcepts = false;
  host.innerHTML = n
    ? `<div class="concept-bar${showOnlyConcepts ? ' is-on' : ''}"><span class="concept-bar-text"><b>${esc(n === 1 ? t('Je recept staat klaar') : t(`Je ${n} recepten staan klaar`))}</b><span>${esc(t(n === 1 ? 'Savour heeft het bewaard als concept. Kijk het na en keur het goed.' : 'Savour heeft ze bewaard als concept. Kijk ze na en keur ze goed.'))}</span></span><span class="concept-bar-actions">${showOnlyConcepts ? `<button type="button" class="btn small gold" onclick="approveAllConcepts()">${esc(t('Alles goedkeuren'))}</button><button type="button" class="btn small" onclick="showConcepts(false)">${esc(t('Alle recepten'))}</button>` : `<button type="button" class="btn small gold" onclick="showConcepts(true)">${esc(t('Nu nakijken'))}</button>`}</span></div>`
    : '';
}

function showConcepts(on = true) {
  if (!$('recipes')?.classList.contains('active')) go('recipes');
  showOnlyConcepts = !!on && conceptRecipes().length > 0;
  if (showOnlyConcepts) {
    activeCat = '';
    if (window.savourAlphabet) window.savourAlphabet.library = '';
  }
  renderRecipes();
}

// Alle concepten in één keer goedkeuren: eerst vragen, want de kok zegt daarmee dat ze kloppen.
async function approveAllConcepts() {
  const list = conceptRecipes();
  if (!list.length) return;
  const ok = await askConfirm(
    `${list.length === 1 ? t('1 recept goedkeuren?') : t(`${list.length} recepten goedkeuren?`)}

${t('Heb je ze nagekeken? Daarna staan ze gewoon in je receptenboek en kun je ze delen, printen en exporteren.')}`,
    { confirmLabel: t('Goedkeuren') }
  );
  if (!ok) return;
  const n = await approveConcepts(list.map(r => r.id));
  if (n) toast(n === 1 ? t('1 recept goedgekeurd') : t(`${n} recepten goedgekeurd`));
  showOnlyConcepts = false;
  renderRecipes();
}

function renderFavorites() {
  drawAlphabet('favoriteAlphabet', 'favorite');
  const list = filterByAlphabet(
    // Ook favorieten uit een keukenteam (findRecipe zoekt in je eigen en gedeelde recepten).
    (favorites || []).map(id => findRecipe(id)).filter(Boolean),
    'favorite'
  );
  renderRecipeList(list, 'favoriteGrid', 'favoriteCount', 'favorite');
}

// De recepten die nu in "Alle recepten" zichtbaar zijn, alfabetisch gesorteerd.
function visibleRecipeList() {
  const title = r => String(r?.title || '');
  return filteredLibraryRecipes()
    .slice()
    .sort((a, b) => title(a).localeCompare(title(b), 'nl', { sensitivity: 'base' }));
}

// Op de telefoon staan Recepten verwijderen en Categorieën aanpassen achter ⋯: één grote knop blijft over.
async function recipesMoreMenu() {
  const choice = await askChoice(
    t('Meer'),
    [
      { value: 'cats', label: t('Categorieën aanpassen'), icon: 'tag' },
      { value: 'delete', label: t('Recepten verwijderen'), icon: 'trash' }
    ],
    { icon: 'more' }
  );
  if (choice === 'cats') go('categories');
  else if (choice === 'delete') openBulkDeleteModal();
}

// ---- Meerdere recepten tegelijk verwijderen ----

// Opent het verwijdervenster met de recepten die nu in de lijst zichtbaar zijn ("Recepten verwijderen" in de
// bibliotheek, naast "Categorieën aanpassen").
function openBulkDeleteModal() {
  bulkSelectedIds.clear();
  window.bulkLastIndex = null;
  bulkDeleteModal().classList.add('open');
  renderBulkDeleteList();
}

// Verwijdervenster met selectievakjes (Shift-klik selecteert een reeks).
function bulkDeleteRowsHtml(list) {
  return list
    .map((r, i) => {
      const id = escJs(r.id);
      return `<label class="savour-v12-bulk-row"><input type="checkbox" data-bulk-id="${id}" ${bulkSelectedIds.has(String(r.id)) ? 'checked' : ''} onclick="event.stopPropagation();bulkShiftSelect(event,${i},'${id}')"><span><b>${esc(r.title || 'Zonder titel')}</b></span></label>`;
    })
    .join('');
}

function bulkShiftSelect(event, index, id) {
  const list = visibleRecipeList();
  const key = String(id);
  const checked = event.currentTarget.checked;
  if (event.shiftKey && Number.isInteger(window.bulkLastIndex)) {
    const start = Math.min(window.bulkLastIndex, index);
    const end = Math.max(window.bulkLastIndex, index);
    for (let i = start; i <= end; i++) {
      if (checked) bulkSelectedIds.add(String(list[i].id));
      else bulkSelectedIds.delete(String(list[i].id));
    }
  } else {
    if (checked) bulkSelectedIds.add(key);
    else bulkSelectedIds.delete(key);
  }
  window.bulkLastIndex = index;
  renderBulkDeleteList();
}

function renderBulkDeleteList() {
  const list = visibleRecipeList();
  const host = document.getElementById('bulkDeleteList');
  if (!host) return;
  host.innerHTML = list.length
    ? `<div class="savour-v12-bulk-list">${bulkDeleteRowsHtml(list)}</div>`
    : '<div class="empty">Geen recepten gevonden.</div>';
}

function bulkModalSelectAll() {
  visibleRecipeList().forEach(r => bulkSelectedIds.add(String(r.id)));
  window.bulkLastIndex = null;
  renderBulkDeleteList();
}

function bulkModalClear() {
  bulkSelectedIds.clear();
  window.bulkLastIndex = null;
  renderBulkDeleteList();
}

// Maakt het verwijdervenster één keer aan en geeft het terug.
function bulkDeleteModal() {
  let m = document.getElementById('bulkDeleteDialog');
  if (m) return m;
  m = document.createElement('div');
  m.id = 'bulkDeleteDialog';
  m.className = 'modal savour-bulk-modal';
  m.innerHTML =
    '<div class="modalbox"><div class="section-head"><div><h2>Verwijder recepten</h2><p class="muted" style="margin:4px 0 0">Selecteer recepten die je definitief uit je persoonlijke bibliotheek wilt verwijderen.</p></div><button class="btn" onclick="closeBulkDeleteModal()">Sluiten</button></div><div class="bulk-modal-list" id="bulkDeleteList"></div><div class="bulk-modal-actions"><div><button class="btn small" onclick="bulkModalSelectAll()">Alles selecteren</button><button class="btn small" onclick="bulkModalClear()">Selectie wissen</button></div><button class="btn small delete-recipe" onclick="deleteBulkModalSelection()">Selectie verwijderen</button></div></div>';
  document.body.appendChild(m);
  return m;
}

function closeBulkDeleteModal() {
  document.getElementById('bulkDeleteDialog')?.classList.remove('open');
}

async function deleteBulkModalSelection() {
  if (!currentUser || !bulkSelectedIds.size) return;
  const ids = [...bulkSelectedIds];
  const list = recipes.filter(r => ids.includes(String(r.id)));
  if (!list.length) return;
  if (
    !(await askConfirm(
      `${list.length} recepten verwijderen?\n\nDeze recepten worden definitief uit je persoonlijke bibliotheek verwijderd.`
    ))
  )
    return;
  if (demoMode) {
    recipes = recipes.filter(r => !ids.includes(String(r.id)));
    favorites = favorites.filter(id => !ids.includes(String(id)));
    folders.forEach(f => (f.recipeIds = f.recipeIds.filter(id => !ids.includes(String(id)))));
    bulkSelectedIds.clear();
    closeBulkDeleteModal();
    renderRecipes();
    refreshSidebar();
    return;
  }
  const btn = document.querySelector('#bulkDeleteDialog .delete-recipe');
  if (btn) btn.disabled = true;
  const deleted = await deleteOwnRecipes(
    list.map(r => r.id),
    (done, total) => btn && (btn.textContent = `Verwijderen… ${done} / ${total}`)
  );
  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Selectie verwijderen';
  }
  bulkSelectedIds.clear();
  closeBulkDeleteModal();
  await loadDatabaseState();
  renderRecipes();
  refreshSidebar();
  if (deleted.failed) toast(`${deleted.done} recepten verwijderd · ${deleted.failed} niet; probeer het opnieuw`);
  else toast(`${deleted.done} recepten verwijderd`);
}

// Eigen recepten verwijderen, ook als ze in mappen, keukenteams of een openbare link staan. In delen, zodat
// ook 1.800 recepten in één keer lukken. Via savour_delete_my_recipes (supabase/2026-10-25-recepten-verwijderen.sql)
// ruimt de database eerst alle koppelingen op; zonder die functie doet de app het zelf, in kleinere delen.
// Geeft { done, failed }.
async function deleteOwnRecipes(ids, onProgress = () => {}) {
  const total = ids.length;
  let done = 0,
    failed = 0,
    useRpc = true;
  for (let i = 0; i < ids.length; ) {
    const size = useRpc ? 200 : 100;
    const part = ids.slice(i, i + size);
    if (useRpc) {
      const { data, error } = await supabaseClient.rpc('savour_delete_my_recipes', { _ids: part });
      if (error && /savour_delete_my_recipes|PGRST202|function/i.test(`${error.code} ${error.message}`)) {
        useRpc = false;
        continue;
      }
      if (error) {
        console.error('Recepten verwijderen mislukt', error);
        failed += part.length;
      } else done += Number(data) || 0;
    } else {
      for (const table of [
        'folder_recipes',
        'favorites',
        'shared_map_recipes',
        'shared_folder_recipes',
        'recipe_sources'
      ]) {
        const { error } = await supabaseClient.from(table).delete().in('recipe_id', part);
        if (error) console.warn(`Koppelingen in ${table} konden niet worden verwijderd`, error);
      }
      const { error } = await supabaseClient.from('recipes').delete().in('id', part).eq('user_id', currentUser.id);
      if (error) {
        console.error('Recepten verwijderen mislukt', error);
        failed += part.length;
      } else done += part.length;
    }
    i += part.length;
    onProgress(Math.min(i, total), total);
  }
  return { done, failed };
}

// Categorieën en mappen boven de lijst kun je verbergen; de keuze blijft bewaard in deze browser.
function chipRowHidden(kind) {
  try {
    return localStorage.getItem(`savour_hide_${kind}`) === '1';
  } catch (_) {
    return false;
  }
}

function toggleChipRow(kind) {
  const hide = !chipRowHidden(kind);
  try {
    if (hide) localStorage.setItem(`savour_hide_${kind}`, '1');
    else localStorage.removeItem(`savour_hide_${kind}`);
  } catch (_) {}
  // Verberg je de categorieën terwijl er één gekozen is, dan weer alle recepten tonen.
  if (hide && kind === 'categories' && activeCat) {
    activeCat = '';
    return renderRecipes();
  }
  renderCategoryBar();
}

function renderCategoryBar() {
  const hideIcon = icon('close', { size: 12 });
  const hideCats = chipRowHidden('categories');
  const hideFolders = chipRowHidden('folders');
  // Werkvloer: de categorieën van het keukenteam, niet je eigen lijst.
  const floor = isWerkvloer();
  const cats = floor ? teamCategories(werkvloerTeam()) : categories;
  const all = ['Alles', ...cats];
  const catRow = hideCats
    ? ''
    : all
        .map(
          c =>
            `<button class="btn ${(c === 'Alles' && activeCat === '') || c === activeCat ? 'gold' : ''}" onclick="filterCat('${escJs(c === 'Alles' ? '' : c)}')">${c === 'Alles' ? '' : `<span class="cat-chip-ico" aria-hidden="true">${icon('tag', { size: 13 })}</span>`}${esc(c)}</button>`
        )
        .join('') +
      `<button type="button" class="chip-toggle" onclick="toggleChipRow('categories')" title="${esc(t('Categorieën verbergen'))}">${hideIcon}${esc(t('Verbergen'))}</button>`;
  // Computer (bovenbalk zonder zijbalk): je mappen als snelknoppen onder de categorieën, in één klik open.
  const settings = getCategorySettings();
  const byId = new Map(getOrderedPersonalFolders().map(f => [String(f.id), f]));
  const chosen = floor
    ? []
    : settings.order
        .map(id => byId.get(String(id)))
        .filter(Boolean)
        .filter(f => settings.selected.includes(String(f.id)));
  const folderRow =
    chosen.length && !hideFolders
      ? `<div class="folder-chips" role="group" aria-label="${esc(t('Recepten mappen'))}"><span>${esc(t('Mappen'))}</span>${chosen
          .map(
            f =>
              `<button type="button" class="btn" onclick="filterFolderCategory('${escJs(f.id)}')"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/></svg>${esc(f.name)}</button>`
          )
          .join(
            ''
          )}<button type="button" class="chip-toggle" onclick="toggleChipRow('folders')" title="${esc(t('Mappen verbergen'))}">${hideIcon}${esc(t('Verbergen'))}</button></div>`
      : '';
  // Wat verborgen is, kun je met één klik terughalen.
  const back = [
    hideCats
      ? `<button type="button" class="chip-toggle" onclick="toggleChipRow('categories')"><span aria-hidden="true">＋</span>&nbsp;<span>${esc(t('Categorieën tonen'))}</span></button>`
      : '',
    hideFolders && chosen.length
      ? `<button type="button" class="chip-toggle folder-chips-back" onclick="toggleChipRow('folders')"><span aria-hidden="true">＋</span>&nbsp;<span>${esc(t('Mappen tonen'))}</span></button>`
      : ''
  ].join('');
  $('categoryBar').innerHTML = catRow + folderRow + (back ? `<div class="chip-hidden-row">${back}</div>` : '');
}

function filterCat(c) {
  go('recipes');
  activeCat = c;
  activeFolderCategory = '';
  renderRecipes();
}

async function toggleFavorite(id) {
  if (demoMode) {
    const exists = favorites.includes(id);
    favorites = exists ? favorites.filter(x => String(x) !== String(id)) : [...favorites, id];
    refreshSidebar();
    renderRecipes();
    if ($('favorites').classList.contains('active')) renderFavorites();
    toast(exists ? 'Verwijderd uit favorieten' : 'Toegevoegd aan favorieten');
    return;
  }
  if (!currentUser) return;
  const exists = favorites.includes(id);
  const result = exists
    ? await supabaseClient.from('favorites').delete().eq('user_id', currentUser.id).eq('recipe_id', id)
    : await supabaseClient.from('favorites').insert({ user_id: currentUser.id, recipe_id: id });
  if (result.error) {
    console.error(result.error);
    toast('Favoriet kon niet worden opgeslagen: ' + result.error.message);
    return;
  }
  await loadDatabaseState();
  toast(exists ? 'Verwijderd uit favorieten' : 'Toegevoegd aan favorieten');
  refreshSidebar();
  if ($('favorites').classList.contains('active')) renderFavorites();
  if ($('recipes').classList.contains('active')) renderRecipes();
  if ($('detail').classList.contains('active')) openRecipe(id);
}
