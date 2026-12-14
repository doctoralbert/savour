// Keukenteams: samenwerken met collega's.

// Rechten binnen een keukenteam: owner beheert, editor voegt toe en bewerkt, viewer bekijkt.
// Let op: dit bepaalt alleen wat de interface toont. De database (Supabase RLS) moet dezelfde regels afdwingen.
function isSharedMapOwner(m) {
  return !!currentUser && !!m && String(m.ownerId) === String(currentUser.id);
}

// Bewerken in een keukenteam: de rol sous-chef of eigenaar én Savour Pro (zelf, proefweek of Savour Zakelijk).
// Gratis leden kunnen alleen bekijken, printen en omrekenen (supabase/2026-11-09-keukenteam-bewerken-alleen-met-pro.sql).
function canEditShared(m) {
  if (werkvloerPreviewId) return false;
  return sharedRoleCanEdit(m) && (demoMode || isPro());
}

// Alleen de rol, zonder abonnement: om een gratis sous-chef uit te leggen waarom bewerken niet kan.
function sharedRoleCanEdit(m) {
  return (
    isSharedMapOwner(m) ||
    !!m?.members?.some(
      x => String(x.userId) === String(currentUser?.id) && ['owner', 'editor'].includes(String(x.role))
    )
  );
}

// Melding op de teampagina voor wie de rol wel heeft, maar Savour Pro niet.
function sharedProNoticeHtml(m) {
  // Niet op de werkvloer (ook niet bij Bekijk als medewerker): daar is bewerken bewust uit, niet door een abonnement.
  if (isWerkvloer() || !sharedRoleCanEdit(m) || canEditShared(m)) return '';
  return `<div class="kt-pro-notice"><div><b>${esc(t('Bekijken met een gratis account'))}</b><span>${esc(t('Je bent sous-chef of eigenaar in dit keukenteam. Recepten toevoegen, aanpassen en mappen beheren kan met Savour Pro, of met Savour Zakelijk van je keuken.'))}</span></div><button type="button" class="btn small gold" onclick="openPublicInfo('pro')">${esc(t('Bekijk Savour Pro'))}</button></div>`;
}

// Het keukenteam van een recept (recept van het team, of een recept dat in een teammap staat).
function teamOfRecipe(r) {
  if (!r || !Array.isArray(sharedMaps)) return null;
  if (r.teamId) return findSharedMap(r.teamId) || null;
  if (!r.shared) return null;
  const id = String(r.id);
  return (
    sharedMaps.find(
      m => m.recipeIds.some(x => String(x) === id) || m.folders.some(f => f.recipeIds.some(x => String(x) === id))
    ) || null
  );
}

// Werkvloer (supabase/2026-12-05-werkvloer.sql): de eigenaar zette jou in een keukenteam op "alleen het
// keukenteam". Dan opent Savour meteen in de recepten van dat team en zie je geen eigen bibliotheek.
// Iemand met een eigen receptenboek raakt dat nooit kwijt door deze keuze: alleen zonder eigen recepten.
function werkvloerTeam() {
  if (werkvloerPreviewId) return (sharedMaps || []).find(m => String(m.id) === String(werkvloerPreviewId)) || null;
  if (demoMode || !currentUser || (recipes || []).some(r => !r.concept)) return null;
  return (sharedMaps || []).find(m => m.werkvloer && !m.locked) || null;
}
function isWerkvloer() {
  return !!werkvloerTeam();
}

// Bekijk als medewerker: de eigenaar (ook in de demo) ziet Savour zoals een werkvloer-account het ziet, met een
// balk bovenin om terug te gaan. Alleen weergave; er verandert niets aan het team of de rechten.
// (werkvloerPreviewId staat in js/core/state.js)
function startWerkvloerPreview(id) {
  const m = findSharedMap(id);
  if (!m || !(demoMode || isSharedMapOwner(m))) return;
  werkvloerPreviewId = String(m.id);
  refreshSidebar();
  syncWerkvloerPreviewBar();
  go('recipes');
  window.scrollTo(0, 0);
}
function stopWerkvloerPreview() {
  const id = werkvloerPreviewId;
  werkvloerPreviewId = '';
  refreshSidebar();
  syncWerkvloerPreviewBar();
  if (id && findSharedMap(id)) openShared(id);
  else go('recipes');
}
function syncWerkvloerPreviewBar() {
  let bar = $('werkvloerPreviewBar');
  const m = werkvloerPreviewId ? werkvloerTeam() : null;
  document.body.classList.toggle('savour-werkvloer-preview', !!m);
  if (!m) return bar?.remove();
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'werkvloerPreviewBar';
    bar.className = 'werkvloer-preview-bar';
    bar.setAttribute('role', 'status');
    document.body.prepend(bar);
  }
  bar.innerHTML = `<span>${icon('users', { size: 16 })}<b>${esc(t('Bekijk als medewerker'))}</b> · ${esc(m.name)}</span><span class="werkvloer-preview-note">${esc(t('Zo ziet een werkvloer-account Savour: alleen bekijken, omrekenen en printen.'))}</span><button type="button" class="btn small gold" onclick="stopWerkvloerPreview()">${esc(t('Terug naar mijn Savour'))}</button>`;
}

// De recepten van het keukenteam: op de werkvloer is dat "Alle recepten" (js/features/library.js).
function werkvloerRecipes(m = werkvloerTeam()) {
  return m ? (m.recipeIds || []).map(rid => findRecipe(rid)).filter(Boolean) : [];
}

// Schermen die een werkvloer-lid ziet (hetzelfde menu als gewoon Savour, js/features/app-menu.js); toevoegen,
// bewerken, beheren en Savour Pro openen de recepten van de zaak. Allergenen en Foodcost (ingrediëntenlijst, prijzen)
// horen bij de eigenaar en zijn er op de werkvloer niet. Geeft true als go() moet stoppen.
const WERKVLOER_VIEWS = [
  'recipes',
  'favorites',
  'categories',
  'folders',
  'shared',
  'sharedFolderDetail',
  'detail',
  'settings',
  'community',
  'mep'
];
function werkvloerRoute(id) {
  const m = werkvloerTeam();
  if (!m) return false;
  if (WERKVLOER_VIEWS.includes(id) && (id !== 'mep' || teamMepOn(m))) return false;
  go('recipes');
  return true;
}

// Werkvloer aan of uit: body-klasse (css: body.savour-werkvloer verbergt eigen bibliotheek, bewerken en Pro) en
// de knoppen onderin op de telefoon zoals gewoon Savour: Recepten en Receptenmappen (van de zaak), Keukenteams
// (het team) en, in plaats van Recept toevoegen, de MEP-lijsten als het team die gebruikt.
let regularBottomNav = '';
function syncWerkvloerMode() {
  const m = werkvloerTeam();
  document.body.classList.toggle('savour-werkvloer', !!m);
  const nav = document.querySelector('.mobile-bottom-nav');
  if (!nav) return;
  if (!regularBottomNav) regularBottomNav = nav.innerHTML;
  if (!m) {
    if (nav.dataset.floor) {
      nav.innerHTML = regularBottomNav;
      nav.style.removeProperty('grid-template-columns');
      delete nav.dataset.floor;
    }
    return;
  }
  const btn = (action, ico, label) =>
    `<button type="button" onclick="${action}">${icon(ico, { size: 22 })}<small>${esc(label)}</small></button>`;
  const items = [
    btn("go('recipes')", 'book', t('Recepten')),
    btn("go('folders')", 'folder', t('Mappen')),
    btn(`openShared('${escJs(m.id)}')`, 'users', t('Keukenteams')),
    ...(teamMepOn(m) ? [btn("go('mep')", 'list', t('MEP-lijsten'))] : [])
  ];
  nav.innerHTML = items.join('');
  nav.dataset.floor = '1';
  nav.style.setProperty('grid-template-columns', `repeat(${items.length}, 1fr)`, 'important');
}

// Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk 5, 10 of 25 (api/team-invite.js en
// supabase/2026-12-08-werkvloer-alleen-zakelijk-jaar.sql controleren het echt). In de demo mag alles.
function hasBusinessYear() {
  if (demoMode) return true;
  const team = savourPlan?.team;
  return !!team?.owner && !!team.active && /_year$/.test(String(team.plan || ''));
}
function werkvloerNeedsYearHtml() {
  return `<p class="muted member-year-note">${esc(t('Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk 5, 10 of 25.'))} <button type="button" class="kt-link" onclick="closeMemberForm(); openBrigadePlans()">${esc(t('Bekijk Savour Zakelijk'))}</button></p>`;
}

// Werkvloer: de mappen van het keukenteam als overzicht (scherm Receptenmappen, js/features/folders.js).
function werkvloerFoldersHtml(m) {
  const mid = escJs(m.id);
  const active = (m.folders || []).filter(f => !f.archived);
  if (!active.length) return `<div class="empty">${esc(t('Nog geen mappen in dit keukenteam.'))}</div>`;
  return `<div class="kt-folder-grid">${active
    .map(
      f =>
        `<div class="kt-folder-wrap"><button type="button" class="kt-folder" onclick="openSharedFolder('${mid}','${escJs(f.id)}')">${icon('folder', { size: 24 })}<span><b>${esc(f.name)}</b><small>${sharedFolderCount(m, f)} ${esc(t('recepten'))}</small></span></button></div>`
    )
    .join('')}</div>`;
}

// Mappen van je keukenteams, om naast je eigen mappen te tonen (Receptenmappen, menu, telefoonknop). Altijd met de
// naam van het team erbij, zodat duidelijk is dat de map van het team is. In de volgorde van Instellingen → Menu.
function teamFolderEntries() {
  return getOrderedSharedMaps()
    .filter(m => !m.locked)
    .flatMap(m => (m.folders || []).filter(f => !f.archived).map(f => ({ m, f })));
}
function teamFolderLabel(m) {
  return `${t('Keukenteam')} · ${m.name}`;
}

// MEP-lijsten: de eigenaar kan ze per keukenteam uitzetten (teaminstellingen).
function teamMepOn(m) {
  return m?.settings?.mep !== false;
}

// Categorieën van een keukenteam (supabase/2026-12-06-keukenteam-categorieen.sql): de lijst van de eigenaar
// (settings.categories) plus wat al bij een recept van het team staat, op alfabet.
// Alle categorieën van een teamrecept (de eerste is de hoofdcategorie, teamCategory). Zonder de SQL van
// 2026-12-07 alleen teamCategory.
function recipeTeamCats(r) {
  if (!r) return [];
  const list = r.teamCategoryList?.length ? r.teamCategoryList : r.teamCategory ? [r.teamCategory] : [];
  return [...new Set(list)];
}

function teamCategories(m) {
  if (!m) return [];
  const used = (m.recipeIds || []).flatMap(rid => recipeTeamCats(findRecipe(rid)));
  return [...new Set([...(m.settings?.categories || []), ...used])].sort((a, b) =>
    a.localeCompare(b, 'nl', { sensitivity: 'base' })
  );
}

// Teaminstellingen: de categorieën beheren (alleen de eigenaar; RLS op shared_maps).
function teamCategoriesHtml(m) {
  const mid = escJs(m.id);
  const cats = teamCategories(m);
  const n = c => (m.recipeIds || []).filter(rid => recipeTeamCats(findRecipe(rid)).includes(c)).length;
  return `<div class="team-setting team-setting-wide"><div><b>${esc(t('Categorieën'))}</b><span class="muted">${esc(t('De categorieën van dit keukenteam. Wie recepten bewerkt, kiest er een in de editor; iedereen kan erop filteren.'))}</span><div class="team-cat-list">${cats
    .map(
      c =>
        `<div class="team-cat"><span><b>${esc(c)}</b><small class="muted">${esc(n(c) === 1 ? t('1 recept') : `${n(c)} ${t('recepten')}`)}</small></span><span><button type="button" class="btn small" onclick="renameTeamCategory('${mid}','${escJs(c)}')">${esc(t('Naam wijzigen'))}</button><button type="button" class="btn small" onclick="removeTeamCategory('${mid}','${escJs(c)}')">${esc(t('Verwijderen'))}</button></span></div>`
    )
    .join(
      ''
    )}</div><button type="button" class="btn" onclick="addTeamCategory('${mid}')">＋ ${esc(t('Categorie toevoegen'))}</button></div></div>`;
}

async function saveTeamCategoryList(m, list) {
  const clean = [...new Set(list.map(c => String(c).trim()).filter(Boolean))].slice(0, 200);
  await setTeamSetting(m.id, 'categories', clean);
}

async function addTeamCategory(mapId) {
  const m = findSharedMap(mapId);
  if (!m || !canManageShared(m)) return;
  const name = ((await askText(t('Naam van de nieuwe categorie'), '', { confirmLabel: t('Toevoegen') })) || '')
    .trim()
    .slice(0, 60);
  if (!name) return;
  if (teamCategories(m).some(c => c.toLowerCase() === name.toLowerCase())) return toast(t('Deze categorie bestaat al'));
  await saveTeamCategoryList(m, [...(m.settings?.categories || []), name]);
  renderTeamSettings(mapId);
}

// Naam wijzigen: ook bij elk recept van het team met deze categorie (de kok ziet hoeveel).
async function renameTeamCategory(mapId, oldName) {
  const m = findSharedMap(mapId);
  if (!m || !canManageShared(m)) return;
  const next = ((await askText(t('Nieuwe naam voor deze categorie'), oldName)) || '').trim().slice(0, 60);
  if (!next || next === oldName) return;
  if (!(await setTeamRecipeCategory(m, oldName, next))) return;
  await saveTeamCategoryList(m, (m.settings?.categories || []).map(c => (c === oldName ? next : c)).concat(next));
  renderTeamSettings(mapId);
  if (currentShared) renderTeamLibrary();
}

// Verwijderen: de categorie gaat van de lijst en van de recepten; de recepten zelf blijven staan.
async function removeTeamCategory(mapId, name) {
  const m = findSharedMap(mapId);
  if (!m || !canManageShared(m)) return;
  const n = (m.recipeIds || []).filter(rid => recipeTeamCats(findRecipe(rid)).includes(name)).length;
  const ok = await askConfirm(
    n
      ? `${t('Categorie verwijderen?')}\n\n${name}: ${n} ${t('recepten')}. ${t('De recepten blijven staan, alleen zonder categorie.')}`
      : `${t('Categorie verwijderen?')}\n\n${name}`,
    { confirmLabel: t('Verwijderen') }
  );
  if (!ok) return;
  if (n && !(await setTeamRecipeCategory(m, name, null))) return;
  await saveTeamCategoryList(
    m,
    (m.settings?.categories || []).filter(c => c !== name)
  );
  renderTeamSettings(mapId);
}

// Categorie oldName bij alle teamrecepten vervangen door next (null = categorie eraf). Een recept met meer
// categorieën houdt de andere; team_category blijft de eerste van de lijst.
async function setTeamRecipeCategory(m, oldName, next) {
  const hits = (m.recipeIds || []).map(rid => findRecipe(rid)).filter(r => recipeTeamCats(r).includes(oldName));
  if (!hits.length) return true;
  const changes = hits.map(r => {
    const list = [
      ...new Set(
        recipeTeamCats(r)
          .map(c => (c === oldName ? next : c))
          .filter(Boolean)
      )
    ];
    return { r, list };
  });
  if (!demoMode) {
    let failed = null;
    if (teamCategoryListReady) {
      // Per recept, want elk recept kan een andere lijst hebben (tien tegelijk).
      for (let i = 0; i < changes.length && !failed; i += 10) {
        const results = await Promise.all(
          changes.slice(i, i + 10).map(({ r, list }) =>
            supabaseClient
              .from('recipes')
              .update({ team_category: list[0] || null, team_categories: list.length ? list : null })
              .eq('id', r.id)
              .eq('team_id', m.id)
          )
        );
        failed = results.find(x => x.error)?.error || null;
      }
    } else {
      ({ error: failed } = await supabaseClient
        .from('recipes')
        .update({ team_category: next })
        .eq('team_id', m.id)
        .eq('team_category', oldName));
    }
    if (failed) {
      console.warn(failed);
      toast(t('Opslaan lukte niet. Probeer het later opnieuw.'));
      return false;
    }
  }
  changes.forEach(({ r, list }) => {
    r.teamCategory = list[0] || '';
    r.teamCategoryList = list;
  });
  return true;
}

// Teamscherm: filteren op categorie.
function filterTeamCategory(name) {
  window.sharedCategoryFilter = name || '';
  renderShared(currentShared);
}

function canManageShared(m) {
  return isSharedMapOwner(m);
}

function findSharedMap(id) {
  return (sharedMaps || []).find(m => String(m.id) === String(id));
}

function newSharedMap() {
  // Zelf een keukenteam maken is Pro; lid zijn van andermans map blijft gratis.
  if (!demoMode && !isPro()) return askForProSharedMap();
  const trial = savourPlan.source === 'trial' && !demoMode;
  $('newSharedTrial').style.display = trial ? 'block' : 'none';
  if (trial) $('newSharedTrial').innerHTML = teamTrialText(savourPlan.trialEnd, true);
  $('newSharedName').value = '';
  $('newSharedModal').classList.add('open');
  setTimeout(() => $('newSharedName')?.focus(), 30);
}

// Proefperiode: het keukenteam werkt tot de einddatum en daarna pas weer als de eigenaar Pro heeft. Er gaat niets weg.
function teamTrialText(end, mine) {
  return `<b>Proefperiode tot</b> <b translate="no">${esc(formatProDate(end))}</b> <span>${mine ? 'Daarna blijft alles bewaard, maar is dit keukenteam niet te gebruiken tot je Savour Pro neemt.' : 'Daarna blijft alles bewaard, maar is dit keukenteam niet te gebruiken tot de eigenaar Savour Pro neemt.'}</span> <span>${t('In de proefweek kan een keukenteam hooguit 10 recepten hebben.')}</span>`;
}

// In de proefweek van de eigenaar kan een keukenteam hooguit 10 recepten hebben; met betaald Pro is er geen grens.
// De database bewaakt dit ook (supabase/2026-11-17-keukenteam-proef-10-recepten.sql, savour_team_room).
const TEAM_TRIAL_RECIPES = 10;
function teamRoomLeft(m) {
  if (!m?.trialEnd) return Infinity;
  return Math.max(0, TEAM_TRIAL_RECIPES - (m.recipeIds || []).length);
}
// Meer gekozen dan er ruimte is: uitleggen, en false. Anders true.
async function teamHasRoomFor(m, count) {
  const room = teamRoomLeft(m);
  if (count <= room) return true;
  const mine = isSharedMapOwner(m);
  const text =
    room === 0
      ? t('Dit keukenteam heeft al 10 recepten. In de proefweek kan een keukenteam hooguit 10 recepten hebben.')
      : `${t('In de proefweek kan een keukenteam hooguit 10 recepten hebben. Er is nog ruimte voor')} ${room}.`;
  if (
    await askConfirm(
      `${t('Keukenteam in de proefweek')}\n\n${text} ${mine ? t('Met Savour Pro is er geen grens.') : t('Met Savour Pro van de eigenaar is er geen grens.')}`,
      { confirmLabel: t('Bekijk Savour Pro') }
    )
  )
    openPublicInfo('pro');
  return false;
}

function teamTrialBanner(m) {
  if (!m.trialEnd) return '';
  const mine = isSharedMapOwner(m);
  return `<div class="team-seats"><div>${teamTrialText(m.trialEnd, mine)}</div>${mine ? `<button class="btn gold" onclick="openPublicInfo('pro')">Bekijk Savour Pro</button>` : ''}</div>`;
}

// Eigenaar zonder Pro: het keukenteam staat op slot. Alles blijft bewaard, verwijderen of verlaten kan nog wel.
function teamLockedHtml(m) {
  const mine = isSharedMapOwner(m);
  const mid = escJs(m.id);
  return `<div class="panel team-page kt"><div class="eyebrow shared-eyebrow">Keukenteam</div><h1>${esc(m.name)}</h1><div class="team-seats"><div><b>Dit keukenteam staat op slot</b><span class="muted">${mine ? 'Een keukenteam werkt alleen met Savour Pro. Er is niets weg: alle recepten, mappen en leden blijven bewaard. Neem je Savour Pro, dan gaat het meteen weer open.' : 'De eigenaar heeft geen Savour Pro meer. Er is niets weg: zodra de eigenaar weer Pro heeft, gaat dit keukenteam meteen weer open.'}</span></div>${mine ? `<button class="btn gold" onclick="openPublicInfo('pro')">Bekijk Savour Pro</button>` : ''}</div>${mine ? `<button type="button" class="kt-link" onclick="deleteSharedMap('${mid}')">Keukenteam verwijderen</button>` : `<button type="button" class="kt-link" onclick="leaveSharedMap('${mid}')">Keukenteam verlaten</button>`}</div>`;
}

function closeNewShared() {
  $('newSharedModal').classList.remove('open');
}

async function createSharedMap() {
  if (!currentUser) return;
  let name = $('newSharedName').value.trim();
  if (!name) return;
  const { data: m, error } = await supabaseClient
    .from('shared_maps')
    .insert({ owner_id: currentUser.id, name })
    .select('id,name,owner_id,photo_url')
    .single();
  if (error) {
    console.error(error);
    if (/savour_pro_required/.test(error.message || '')) {
      closeNewShared();
      return askForProSharedMap();
    }
    toast('Keukenteam kon niet worden aangemaakt');
    return;
  }
  const { error: me } = await supabaseClient
    .from('shared_map_members')
    .insert({ shared_map_id: m.id, user_id: currentUser.id, role: 'owner' });
  if (me) {
    console.error(me);
    toast('Eigenaar kon niet worden toegevoegd');
    return;
  }
  await loadDatabaseState();
  closeNewShared();
  currentShared = m.id;
  renderSharedNav();
  refreshSidebar();
  currentTeamTab = 'home';
  go('shared');
  toast('Keukenteam aangemaakt');
  // Stap 2 uit het venster: meteen koks uitnodigen (overslaan kan met Sluiten).
  inviteShared(m.id);
}

async function openShared(id) {
  currentShared = String(id);
  markTeamOpened(currentShared);
  const m = sharedMaps.find(x => String(x.id) === currentShared);
  if (!m) {
    const { data: map, error } = await supabaseClient
      .from('shared_maps')
      .select('id,owner_id,name,photo_url,created_at')
      .eq('id', currentShared)
      .maybeSingle();
    if (error) {
      console.error(error);
      toast(error.message || 'Keukenteam kon niet worden geladen');
      return;
    }
    if (!map) {
      toast('Dit keukenteam bestaat niet meer of je hebt geen toegang.');
      return;
    }
    const [{ data: smr }, { data: smf }, { data: smfr }, { data: smm }] = await Promise.all([
      supabaseClient.from('shared_map_recipes').select('shared_map_id,recipe_id').eq('shared_map_id', currentShared),
      supabaseClient.from('shared_folders').select('id,shared_map_id,name').eq('shared_map_id', currentShared),
      supabaseClient.from('shared_folder_recipes').select('shared_folder_id,recipe_id'),
      supabaseClient.from('shared_map_members').select('shared_map_id,user_id,role').eq('shared_map_id', currentShared)
    ]);
    const recipeIds = (smr || []).map(x => x.recipe_id);
    const foldersForMap = (smf || [])
      .filter(f => f.name !== 'A t/m Z')
      .map(f => ({
        id: f.id,
        name: f.name,
        recipeIds: (smfr || []).filter(x => x.shared_folder_id === f.id).map(x => x.recipe_id),
        system: false
      }));
    sharedMaps = [
      {
        id: map.id,
        name: map.name,
        recipeIds,
        folders: foldersForMap,
        photo: map.photo_url || '',
        members: (smm || []).map(x => ({
          name: x.user_id === currentUser.id ? 'Jij' : 'Teamlid',
          email: '',
          role: x.role,
          account: true,
          userId: x.user_id
        })),
        publicKey: (await loadMySharedMapKeys())[map.id] || '',
        ownerId: map.owner_id
      },
      ...sharedMaps.filter(x => String(x.id) !== currentShared)
    ];
  }
  renderSharedNav();
  go('shared');
}

function sharedFolderCount(m, f) {
  return f.recipeIds.length;
}

// Eén map in een keukenteam als compacte rij, zodat ook 20+ mappen (per partie, per menu) overzichtelijk blijven.
function openSharedFolderManage(mapId) {
  const m = findSharedMap(mapId);
  if (!m || !canEditShared(m)) return;
  if (!sharedFoldersManageable) {
    toast('Mappen beheren is nog niet beschikbaar');
    return;
  }
  currentShared = String(mapId);
  let modal = $('sharedFolderManageModal');
  if (!modal) {
    document.body.insertAdjacentHTML(
      'beforeend',
      `<div class="modal" id="sharedFolderManageModal" onclick="if(event.target===this)closeSharedFolderManage()"><div class="modalbox folder-manage-box"><h2>${t('Mappen beheren')}</h2><p class="muted">${t('Pas de naam aan, zet de mappen in jouw volgorde of archiveer mappen die je niet meer gebruikt. Recepten in een gearchiveerde map blijven bewaard.')}</p><div id="sfmList" class="sfm-list"></div><div class="actions"><button class="btn gold" onclick="closeSharedFolderManage()">${t('Klaar')}</button></div></div></div>`
    );
    modal = $('sharedFolderManageModal');
  }
  renderSharedFolderManage();
  modal.classList.add('open');
}

function closeSharedFolderManage() {
  $('sharedFolderManageModal')?.classList.remove('open');
  if (currentShared) renderShared(currentShared);
}

function renderSharedFolderManage() {
  const m = findSharedMap(currentShared);
  const host = $('sfmList');
  if (!m || !host) return;
  const active = m.folders.filter(f => !f.archived);
  const archived = m.folders.filter(f => f.archived);
  const row = (f, i, list) => {
    const fid = escJs(f.id);
    return `<div class="sfm-row${f.archived ? ' is-archived' : ''}"><input value="${esc(f.name)}" aria-label="${esc(t('Naam van de map'))}" maxlength="80" onchange="renameSharedFolderInline('${fid}', this)"><span class="sfm-count">${f.recipeIds.length}</span>${
      f.archived
        ? ''
        : `<button type="button" class="sfm-move" onclick="moveSharedFolder('${fid}', -1)" aria-label="${esc(t('Omhoog'))}"${i === 0 ? ' disabled' : ''}>↑</button><button type="button" class="sfm-move" onclick="moveSharedFolder('${fid}', 1)" aria-label="${esc(t('Omlaag'))}"${i === list.length - 1 ? ' disabled' : ''}>↓</button>`
    }<button type="button" class="sfm-archive" onclick="archiveSharedFolder('${fid}', ${!f.archived})">${f.archived ? t('Terugzetten') : t('Archiveren')}</button></div>`;
  };
  host.innerHTML =
    (active.length ? active.map(row).join('') : `<p class="muted">${t('Geen actieve mappen.')}</p>`) +
    (archived.length ? `<h3 class="sfm-head">${t('Archief')}</h3>` + archived.map(row).join('') : '');
}

async function updateSharedFolder(folderId, changes) {
  const { error } = await supabaseClient.rpc('savour_update_shared_folder', { _folder_id: folderId, ...changes });
  if (error) {
    console.error('Map bijwerken mislukt', error);
    toast(
      /not_allowed/.test(error.message || '')
        ? 'Alleen de eigenaar of een editor kan mappen beheren'
        : 'De map kon niet worden bijgewerkt'
    );
    return false;
  }
  return true;
}

async function renameSharedFolderInline(folderId, input) {
  const m = findSharedMap(currentShared);
  const f = m?.folders.find(x => String(x.id) === String(folderId));
  const name = String(input.value || '').trim();
  if (!f || !name || name === f.name) {
    if (f) input.value = f.name;
    return;
  }
  if (await updateSharedFolder(f.id, { _name: name })) {
    f.name = name;
    toast('Naam gewijzigd');
  } else input.value = f.name;
}

// Naam wijzigen vanuit de map zelf.
async function renameSharedFolder(mapId, folderId) {
  const m = findSharedMap(mapId);
  const f = m?.folders.find(x => String(x.id) === String(folderId));
  if (!f || !canEditShared(m)) return;
  const raw = await askText('Nieuwe naam voor deze receptenmap', f.name);
  const name = String(raw ?? '').trim();
  if (!name || name === f.name) return;
  if (!demoMode && !(await updateSharedFolder(f.id, { _name: name }))) return;
  f.name = name;
  renderSharedNav();
  renderSharedFolderDetail();
  toast('Naam gewijzigd');
}

async function moveSharedFolder(folderId, step) {
  const m = findSharedMap(currentShared);
  if (!m) return;
  const active = m.folders.filter(f => !f.archived);
  const i = active.findIndex(f => String(f.id) === String(folderId));
  const j = i + step;
  if (i < 0 || j < 0 || j >= active.length) return;
  [active[i], active[j]] = [active[j], active[i]];
  // Nieuwe volgorde vastleggen voor alle actieve mappen (10, 20, 30, ...).
  const results = await Promise.all(active.map((f, k) => updateSharedFolder(f.id, { _position: (k + 1) * 10 })));
  if (results.every(Boolean)) active.forEach((f, k) => (f.position = (k + 1) * 10));
  m.folders = [...active, ...m.folders.filter(f => f.archived)];
  renderSharedFolderManage();
}

async function archiveSharedFolder(folderId, archived) {
  const m = findSharedMap(currentShared);
  const f = m?.folders.find(x => String(x.id) === String(folderId));
  if (!f || !(await updateSharedFolder(f.id, { _archived: archived }))) return;
  f.archived = archived;
  m.folders = [...m.folders.filter(x => !x.archived), ...m.folders.filter(x => x.archived)];
  renderSharedFolderManage();
  toast(archived ? 'Map gearchiveerd' : 'Map teruggezet');
}

function newSharedFolder(mapId) {
  currentShared = String(mapId);
  $('newSharedFolderName').value = '';
  $('newSharedFolderModal').classList.add('open');
  setTimeout(() => $('newSharedFolderName')?.focus(), 30);
}

function closeSharedFolderModal() {
  $('newSharedFolderModal').classList.remove('open');
}

// Foto bovenaan het keukenteam. Na het kiezen opent een venster met het kader zoals de foto bovenaan staat: de
// eigenaar sleept de foto op de juiste plek en maakt hem eventueel groter. Plek en grootte staan in
// shared_maps.settings.photoPos; dezelfde foto staat op de werkvloer boven de recepten en de mappen.
async function saveSharedPhoto(mapId, input) {
  if ((!currentUser && !demoMode) || !input?.files?.[0]) return;
  const m = findSharedMap(mapId);
  if (!m || !(demoMode || isSharedMapOwner(m))) {
    toast(t('Je hebt geen rechten om de foto te wijzigen'));
    return;
  }
  // Verkleind tot max. 1600px JPEG, zodat de foto de database niet onnodig zwaar maakt.
  let photo;
  try {
    photo = await compressPhoto(input.files[0], 1600);
  } catch {
    toast(t('Foto kon niet worden gelezen'));
    return;
  } finally {
    input.value = '';
  }
  openTeamPhotoEditor(mapId, photo, true);
}

function teamPhotoPos(m) {
  const p = m?.settings?.photoPos || {};
  const num = (v, lo, hi, d) => (Number.isFinite(Number(v)) ? Math.min(hi, Math.max(lo, Number(v))) : d);
  return { x: num(p.x, 0, 100, 50), y: num(p.y, 0, 100, 55), zoom: num(p.zoom, 100, 250, 100) };
}

// Het venster: zelfde kader als de fotoband (foto rechts, titel links), slepen en een schuif voor de grootte.
let teamPhotoDraft = null;
function openTeamPhotoEditor(mapId, photo, isNew = false) {
  const m = findSharedMap(mapId);
  if (!m || !photo) return;
  teamPhotoDraft = { mapId: String(m.id), photo, isNew, pos: isNew ? { x: 50, y: 55, zoom: 100 } : teamPhotoPos(m) };
  $('teamPhotoEditor')?.remove();
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div class="modal sv-dialog open" id="teamPhotoEditor" role="dialog" aria-modal="true" aria-labelledby="teamPhotoTitle"><div class="sv-dialog-box team-photo-box"><button type="button" class="sv-dialog-close" onclick="closeTeamPhotoEditor()" aria-label="${esc(t('Sluiten'))}" title="${esc(t('Sluiten'))}">×</button><h2 class="sv-dialog-title" id="teamPhotoTitle">${esc(t('Foto bovenaan het keukenteam'))}</h2><p class="sv-dialog-text">${esc(t('Sleep de foto naar de juiste plek. Zo staat hij bovenaan het keukenteam en bij je medewerkers boven de recepten.'))}</p><div class="team-photo-frame" id="teamPhotoFrame"><div class="team-photo-frame-text"><span>${esc(t('Keukenteam'))}</span><b translate="no">${esc(m.name)}</b></div></div><label class="team-photo-zoom"><span>${esc(t('Grootte'))}</span><input type="range" min="100" max="250" value="${teamPhotoDraft.pos.zoom}" oninput="setTeamPhotoZoom(this.value)"></label><div class="sv-dialog-actions"><button type="button" class="btn" onclick="centerTeamPhoto()">${esc(t('In het midden'))}</button><button type="button" class="btn" onclick="closeTeamPhotoEditor()">${esc(t('Annuleren'))}</button><button type="button" class="btn gold" onclick="saveTeamPhoto()">${esc(t('Opslaan'))}</button></div></div></div>`
  );
  const frame = $('teamPhotoFrame');
  frame.style.setProperty('--view-photo', `url("${String(photo).replace(/["\\]/g, '')}")`);
  drawTeamPhotoDraft();
  // Slepen met muis of vinger. Hoe ver de foto meeschuift hangt af van hoeveel er buiten het kader valt.
  const img = new Image();
  img.src = photo;
  let start = null;
  frame.addEventListener('pointerdown', e => {
    start = { x: e.clientX, y: e.clientY, pos: { ...teamPhotoDraft.pos } };
    frame.setPointerCapture(e.pointerId);
    frame.classList.add('is-dragging');
  });
  frame.addEventListener('pointermove', e => {
    if (!start || !img.naturalWidth) return;
    const area = frame.getBoundingClientRect();
    const aw = area.width * 0.62 + 24;
    const ah = area.height + 24;
    const scale = Math.max(aw / img.naturalWidth, ah / img.naturalHeight);
    const z = start.pos.zoom / 100;
    const overX = Math.max(1, img.naturalWidth * scale - aw);
    const overY = Math.max(1, img.naturalHeight * scale - ah);
    const clamp = v => Math.min(100, Math.max(0, Math.round(v)));
    teamPhotoDraft.pos.x = clamp(start.pos.x - ((e.clientX - start.x) / overX / z) * 100);
    teamPhotoDraft.pos.y = clamp(start.pos.y - ((e.clientY - start.y) / overY / z) * 100);
    drawTeamPhotoDraft();
  });
  const stop = () => {
    start = null;
    frame.classList.remove('is-dragging');
  };
  frame.addEventListener('pointerup', stop);
  frame.addEventListener('pointercancel', stop);
}
function drawTeamPhotoDraft() {
  const frame = $('teamPhotoFrame');
  if (frame && teamPhotoDraft) setPhotoPosVars(frame, teamPhotoDraft.pos);
}
// De plek en grootte als CSS-variabelen op een fotoband (css/components.css, .photo-band::before).
function setPhotoPosVars(el, pos) {
  if (!el) return;
  if (!pos) {
    el.style.removeProperty('--view-photo-pos');
    el.style.removeProperty('--view-photo-zoom');
    return;
  }
  el.style.setProperty('--view-photo-pos', `${pos.x}% ${pos.y}%`);
  el.style.setProperty('--view-photo-zoom', String(pos.zoom / 100));
}
function setTeamPhotoZoom(value) {
  if (!teamPhotoDraft) return;
  teamPhotoDraft.pos.zoom = Number(value) || 100;
  drawTeamPhotoDraft();
}
function centerTeamPhoto() {
  if (!teamPhotoDraft) return;
  teamPhotoDraft.pos.x = 50;
  teamPhotoDraft.pos.y = 50;
  drawTeamPhotoDraft();
}
function closeTeamPhotoEditor() {
  teamPhotoDraft = null;
  $('teamPhotoEditor')?.remove();
}
async function saveTeamPhoto() {
  const d = teamPhotoDraft;
  const m = d && findSharedMap(d.mapId);
  if (!m) return closeTeamPhotoEditor();
  // Konden de instellingen niet worden gelezen, dan zou bewaren de andere instellingen wissen.
  if (!demoMode && m.settingsLoaded === false) return toast(t('Opslaan lukte niet. Probeer het later opnieuw.'));
  const settings = { ...(m.settings || {}), photoPos: d.pos };
  const patch = { settings };
  if (d.isNew) patch.photo_url = d.photo;
  if (!demoMode) {
    const { error } = await supabaseClient
      .from('shared_maps')
      .update(patch)
      .eq('id', m.id)
      .eq('owner_id', currentUser.id);
    if (error) {
      console.error('saveTeamPhoto', error);
      return toast(error.message || t('Foto kon niet worden opgeslagen'));
    }
  }
  m.settings = settings;
  if (d.isNew) m.photo = d.photo;
  closeTeamPhotoEditor();
  currentShared = String(m.id);
  renderShared(m.id);
  toast(t('Foto opgeslagen'));
}

// Werkvloer: de foto van het keukenteam bovenaan "Alle recepten", met een korte uitleg (js/features/library.js).
function renderWerkvloerHead(floor) {
  const head = document.querySelector('#recipes .recipe-page-head');
  if (!head) return;
  let intro = $('werkvloerIntro');
  head.classList.toggle('werkvloer-head', !!floor);
  head.classList.toggle('team-photo-head', !!floor?.photo);
  if (!floor || !floor.photo) {
    head.style.removeProperty('--view-photo');
    setPhotoPosVars(head, null);
  } else {
    setViewPhoto(head, 'werkvloer', floor.photo, teamPhotoPos(floor));
  }
  if (!floor) return intro?.remove();
  if (!intro) {
    intro = document.createElement('p');
    intro.id = 'werkvloerIntro';
    intro.className = 'muted werkvloer-intro';
    $('recipeCount')?.after(intro);
  }
  intro.textContent = t('Hier staan alle recepten van de zaak. Zoek op naam of kies een categorie.');
}

function openSharedFolder(mapId, folderId) {
  currentShared = mapId;
  currentFolder = 'sharedfolder:' + folderId;
  window.sharedFolderAlphabet = '';
  go('sharedFolderDetail');
}

// Keukenteam: één receptenboek voor de hele brigade. De startpagina toont alleen de mappen en de gezamenlijke
// receptenbibliotheek (zoeken, per map en A t/m Z); de brigade zit achter de knop bovenin.
// Brigade beheren en Instellingen (alleen de eigenaar) zijn aparte schermen met een terugknop.
let currentTeamTab = 'home';
function showTeamTab(tab) {
  currentTeamTab = tab;
  if (currentShared) renderShared(currentShared);
  window.scrollTo?.(0, 0);
}

// Savour Zakelijk (Zakelijk 5/10/25) van de eigenaar, als het bij dit keukenteam hoort.
function teamBrigade(m) {
  const t = savourPlan.team;
  if (!t?.owner || !isSharedMapOwner(m)) return null;
  const linked = String(t.team_id || '') === String(m.id);
  // Het abonnement hoort bij precies één keukenteam. Bestaat dat nog, dan kan het niet ook hier gekoppeld worden.
  const elsewhere = !linked && t.team_id ? findSharedMap(t.team_id) : null;
  // Pro-plekken tellen alleen voor mensen die echt in dit keukenteam zitten.
  const inTeam = new Set((m.members || []).map(x => String(x.email || '').toLowerCase()).filter(Boolean));
  const pro = new Set((t.members || []).map(e => String(e).toLowerCase()).filter(e => !linked || inTeam.has(e)));
  // Bezette plekken: het getal uit de database (teamSeatsUsed in js/features/pro.js).
  return { plan: t, linked, elsewhere, active: !!t.active, seats: t.seats || 0, used: teamSeatsUsed(t), pro };
}

// Zoeken in titel en ingrediënten, zonder op hoofdletters of accenten te letten.
function teamSearchText(r) {
  const ing = (r.ingredients || [])
    .map(i => (typeof i === 'string' ? i : i?.name || i?.text || i?.item || ''))
    .join(' ');
  return (recipeTitleOf(r) + ' ' + ing).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function teamLibraryList(m) {
  const folder = window.sharedFolderFilter && m.folders.find(f => String(f.id) === String(window.sharedFolderFilter));
  const base = (folder ? folder.recipeIds : m.recipeIds || []).map(rid => findRecipe(rid)).filter(Boolean);
  const q = String(window.sharedSearch || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
  const searched = q ? base.filter(r => q.split(/\s+/).every(w => teamSearchText(r).includes(w))) : base;
  const cat = window.sharedCategoryFilter;
  return filterRecipesByLetter(
    cat ? searched.filter(r => recipeTeamCats(r).includes(cat)) : searched,
    window.sharedAlphabet
  );
}

// Alleen de lijst opnieuw tekenen, zodat het zoekveld de focus houdt tijdens het typen.
function renderTeamLibrary() {
  const m = findSharedMap(currentShared);
  const host = $('ktLibList');
  if (!m || !host) return;
  const all = (m.recipeIds || []).map(rid => findRecipe(rid)).filter(Boolean);
  const list = teamLibraryList(m);
  const filtering =
    window.sharedSearch || window.sharedAlphabet || window.sharedFolderFilter || window.sharedCategoryFilter;
  $('ktLibCount').textContent = filtering ? `${list.length} van ${all.length} recepten` : `${all.length} recepten`;
  host.innerHTML = list.length
    ? '<div class="savour-v13-list">' +
      contextRecipeRowsHtml(
        list,
        'shared',
        canEditShared(m) && !window.sharedFolderFilter ? 'removeRecipeFromShared' : ''
      ) +
      '</div>'
    : `<div class="empty">${all.length ? 'Geen recepten gevonden.' : canEditShared(m) ? 'Nog geen recepten in dit keukenteam. Voeg ze toe met “Recept toevoegen”.' : 'Nog geen recepten in dit keukenteam.'}</div>`;
}

function filterTeamSearch(value) {
  window.sharedSearch = String(value || '');
  renderTeamLibrary();
}

function filterTeamFolder(folderId) {
  window.sharedFolderFilter = folderId ? String(folderId) : '';
  renderShared(currentShared);
}

function renderShared(id) {
  const m = findSharedMap(id);
  if (!m) {
    $('sharedTitle').textContent = 'Keukenteams';
    $('sharedWrap').innerHTML =
      '<div class="empty">Nog geen keukenteam. Maak er een met “Keukenteam maken”, of word lid via een uitnodiging.</div>';
    return;
  }
  if (m.locked) {
    $('sharedTitle').textContent = m.name;
    $('sharedWrap').innerHTML = teamLockedHtml(m);
    return;
  }
  const canEdit = canEditShared(m);
  // Bekijk als medewerker: de eigenaar ziet het team zoals de werkvloer, zonder Brigade en Instellingen.
  const preview = String(werkvloerPreviewId) === String(m.id);
  const isOwner = isSharedMapOwner(m) && !preview;
  const floor = !!m.werkvloer || preview;
  const mid = escJs(m.id);
  if (!['home', 'brigade', 'instellingen'].includes(currentTeamTab)) currentTeamTab = 'home';
  if (floor) currentTeamTab = 'home';
  if (currentTeamTab === 'instellingen' && !isOwner) currentTeamTab = 'home';
  // Mappen openen als eigen pagina (kaartjes boven de lijst); de lijst zelf filtert niet meer op een map.
  window.sharedFolderFilter = '';
  $('sharedTitle').textContent = m.name;
  const photoInput = `<input type="file" accept="image/*" onchange="saveSharedPhoto('${mid}',this)" style="display:none">`;

  // Brigade beheren en Instellingen: eigen scherm met een duidelijke weg terug.
  if (currentTeamTab !== 'home') {
    const title = currentTeamTab === 'brigade' ? 'Brigade' : 'Instellingen';
    const body = currentTeamTab === 'brigade' ? teamBrigadeHtml(m) : teamSettingsHtml(m, photoInput);
    $('sharedWrap').innerHTML =
      `<div class="panel team-page kt"><button type="button" class="back kt-back" onclick="showTeamTab('home')">← ${esc(m.name)}</button><div class="kt-sub-head"><div class="eyebrow shared-eyebrow">Keukenteam · ${esc(m.name)}</div><h1>${title}</h1></div>${body}</div>`;
    if (currentTeamTab === 'instellingen') syncTeamLogoToggle(m.id);
    return;
  }

  const all = (m.recipeIds || []).map(rid => findRecipe(rid)).filter(Boolean);
  const active = (m.folders || []).filter(f => !f.archived);
  const archived = (m.folders || []).filter(f => f.archived);
  const actions =
    (floor
      ? ''
      : `<button class="btn compact-action kt-tool" onclick="showTeamTab('brigade')" aria-label="Brigade" title="Brigade">${icon('users')}<span>Brigade</span></button>`) +
    (all.length
      ? `<button class="btn compact-action kt-tool" onclick="printSharedMap('${mid}')" aria-label="Printen" title="Printen">${icon('print')}<span>Printen</span></button>`
      : '') +
    (isOwner && !floor
      ? `<button class="btn compact-action kt-tool" onclick="startWerkvloerPreview('${mid}')" aria-label="${esc(t('Bekijk als medewerker'))}" title="${esc(t('Bekijk als medewerker'))}">${icon('eye')}<span>${esc(t('Als medewerker'))}</span></button>`
      : '') +
    (isOwner
      ? `<button class="btn compact-action kt-tool" onclick="showTeamTab('instellingen')" aria-label="Instellingen" title="Instellingen">${icon('settings')}<span>Instellingen</span></button>`
      : '') +
    (canEdit
      ? `<button class="btn compact-action kt-tool kt-new-folder-phone" onclick="newSharedFolder('${mid}')" aria-label="Receptenmap toevoegen" title="Receptenmap toevoegen">${icon('folderPlus')}<span>Nieuwe map</span></button><button class="btn gold compact-action kt-add-desktop" onclick="openSharedRecipePicker('${mid}')">＋<span>Recept toevoegen</span></button>`
      : '');

  // Mappen als kaartjes (map-icoon, naam, aantal) in een eigen rij "Mappen", zodat ze niet op de categorie-knopjes
  // lijken: een categorie filtert de lijst, een map opent als eigen pagina (openSharedFolder, met printen en terug).
  const folderLinks =
    (canEdit
      ? `<button type="button" class="kt-link kt-new-folder" onclick="newSharedFolder('${mid}')">＋ ${esc(t('Receptenmap toevoegen'))}</button>`
      : '') +
    (canEdit && m.folders.length && sharedFoldersManageable
      ? `<button type="button" class="kt-link" onclick="openSharedFolderManage('${mid}')">${esc(t('Mappen beheren'))}</button>`
      : '');
  const archive = archived.length
    ? `<details class="shared-folder-archive"><summary>Archief (${archived.length})</summary><div class="shared-folder-list">${archived.map(f => sharedFolderCard(m, f)).join('')}</div></details>`
    : '';

  // Rechts in dezelfde rij: de MEP-lijsten van het team als kaartjes in dezelfde stijl (js/features/mep.js,
  // renderTeamMep), zodat koks ze makkelijk vinden.
  const mepCol = teamMepOn(m) ? teamMepHtml(m) : '';
  const folderCol =
    active.length || folderLinks
      ? `<div class="kt-folders-col" role="group" aria-label="${esc(t('Mappen'))}"><div class="kt-folders-head"><span class="kt-folders-title">${esc(t('Mappen'))}</span>${folderLinks ? `<span class="kt-chip-links">${folderLinks}</span>` : ''}</div>${
          active.length
            ? `<div class="kt-folder-strip">${active
                .map(
                  f =>
                    `<button type="button" class="kt-folder-card" onclick="openSharedFolder('${mid}','${escJs(f.id)}')">${icon('folder', { size: 20 })}<span><b>${esc(f.name)}</b><small>${sharedFolderCount(m, f)} ${esc(t('recepten'))}</small></span></button>`
                )
                .join('')}</div>`
            : ''
        }</div>`
      : '';
  const chips = (folderCol || mepCol ? `<div class="kt-folders">${folderCol}${mepCol}</div>` : '') + archive;
  const cats = teamCategories(m);
  if (window.sharedCategoryFilter && !cats.includes(window.sharedCategoryFilter)) window.sharedCategoryFilter = '';
  const catChips = cats.length
    ? `<div class="kt-chips kt-cat-chips" role="group" aria-label="${esc(t('Categorieën'))}"><button type="button" class="${window.sharedCategoryFilter ? '' : 'is-on'}" onclick="filterTeamCategory('')">${esc(t('Alle categorieën'))}</button>${cats
        .map(
          c =>
            `<button type="button" class="${window.sharedCategoryFilter === c ? 'is-on' : ''}" onclick="filterTeamCategory('${escJs(c)}')">${icon('tag', { size: 13 })}${esc(c)}</button>`
        )
        .join('')}</div>`
    : '';
  const library =
    `<section class="kt-library" aria-label="Receptenbibliotheek"><div class="kt-section-head kt-lib-head"><h2>Receptenbibliotheek</h2><div class="kt-lib-side"><span class="muted" id="ktLibCount"></span></div></div>` +
    `<label class="kt-search"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg><input type="search" id="ktSearch" placeholder="Zoek in ${all.length} recepten" aria-label="Zoek in de receptenbibliotheek" value="${esc(window.sharedSearch || '')}" oninput="filterTeamSearch(this.value)"></label>` +
    chips +
    catChips +
    (canEdit
      ? `<button class="btn gold kt-add-phone" onclick="openSharedRecipePicker('${mid}')">＋ Recept toevoegen</button>`
      : '') +
    contextAlphabetHtml(window.sharedAlphabet, 'filterSharedAlphabet') +
    '<div id="ktLibList"></div></section>';

  $('sharedWrap').innerHTML =
    `${teamTrialBanner(m)}<div class="panel team-page kt"><div class="folder-detail-head shared-main-head kt-head"><div><div class="eyebrow shared-eyebrow">${floor ? esc(t('Receptenmappen')) : `Keukenteam ${helpButton('shared')}`}</div><h1>${esc(m.name)}</h1><p class="muted kt-sub">${floor ? esc(t('Alle recepten van de zaak. Bekijken, omrekenen, printen en delen.')) : 'Eén receptenboek voor de hele brigade.'}</p></div><div class="shared-map-actions kt-actions">${actions}</div></div>` +
    (floor ? '' : sharedProNoticeHtml(m)) +
    library +
    (isOwner || floor
      ? ''
      : `<div class="kt-foot"><button type="button" class="kt-link" onclick="leaveSharedMap('${mid}')">Keukenteam verlaten</button></div>`) +
    '</div>';
  renderTeamLibrary();
  if (teamMepOn(m)) renderTeamMep(m);
  // Fotoband met de eigen foto van het keukenteam (of een keukenfoto).
  setViewPhoto(
    document.querySelector('#sharedWrap .shared-main-head'),
    'gedeeld:' + m.id,
    m.photo,
    m.photo && teamPhotoPos(m)
  );
  document.querySelector('#sharedWrap .shared-main-head')?.classList.toggle('team-photo-head', floor && !!m.photo);
}

// Team: wie er in het keukenteam zit, met rol en (bij Savour Zakelijk) Pro.
function teamBrigadeHtml(m) {
  const mid = escJs(m.id);
  const isOwner = isSharedMapOwner(m);
  const b = teamBrigade(m);
  const proOn = b?.linked && b.active;
  const members = (m.members || [])
    .map((x, i) => {
      const owner = x.role === 'owner' || String(x.userId) === String(m.ownerId);
      // Werkvloer heeft altijd Pro via de zaak (savour_paid_pro) en telt mee als plek (teamBrigade).
      const floorPro = !owner && !!x.werkvloer;
      const hasPro = floorPro || (proOn && (owner || b.pro.has(String(x.email || '').toLowerCase())));
      const proControl =
        proOn && isOwner && !owner && !floorPro && x.email
          ? hasPro
            ? `<button class="btn small" onclick="takeBrigadePro('${mid}','${escJs(x.email)}')">Pro-plek vrijgeven</button>`
            : b.used < b.seats
              ? `<button class="btn small gold" onclick="giveBrigadePro('${mid}','${escJs(x.email)}')">Pro geven</button>`
              : ''
          : '';
      const editLogin =
        isOwner && !owner
          ? `<button class="btn small" onclick="editMemberLogin('${mid}','${escJs(x.userId)}')">${esc(t('Gegevens wijzigen'))}</button>`
          : '';
      const remove =
        isOwner && !owner
          ? `<button class="btn small" onclick="removeSharedMember('${mid}','${escJs(x.userId)}')">Verwijderen</button>`
          : '';
      return `<div class="member"><div><b>${esc(x.name)}</b><small class="muted member-sub"><span>${esc(memberLoginLabel(x.email) || memberRoleLabel(m, x))}</span>${hasPro ? (floorPro ? ` · <span>${esc(t('Pro via de zaak'))}</span>` : ' · Pro') : ''}</small></div><div class="member-actions">${memberRoleControl(m, x, i)}${proControl}${editLogin}${remove}</div></div>`;
    })
    .join('');
  let proBlock = '';
  if (isOwner && proOn)
    proBlock = `<div class="team-seats"><div><b>Zakelijk ${esc(b.seats)}</b><span class="muted">${esc(b.used)} van ${esc(b.seats)} plekken met Pro (jij en de werkvloer tellen mee)</span></div><div class="team-seats-bar"><i style="width:${Math.min(100, Math.round((b.used / b.seats) * 100))}%"></i></div></div>`;
  else if (isOwner && b?.active && b.elsewhere)
    proBlock = `<div class="team-seats"><div><b>Je Zakelijk ${esc(b.seats)} hoort bij ${esc(b.elsewhere.name)}</b><span class="muted">Savour Zakelijk hoort bij één keukenteam. Wil je ook hier Pro voor iedereen, neem dan een tweede abonnement of verwijder eerst dat keukenteam.</span></div><button class="btn" onclick="openTeamNav()">Naar ${esc(b.elsewhere.name)}</button></div>`;
  else if (isOwner && b?.active && !b.linked)
    proBlock = `<div class="team-seats"><div><b>Je hebt Zakelijk ${esc(b.seats)}</b><span class="muted">Koppel het aan dit keukenteam, dan krijgt je team hier Pro.</span></div><button class="btn gold" onclick="linkBrigade('${mid}')">Koppelen aan ${esc(m.name)}</button></div>`;
  else if (isOwner && b && !b.active)
    proBlock = `<div class="team-seats"><div><b>Je Zakelijk ${esc(b.seats)} is gestopt</b><span class="muted">Je team heeft geen Pro meer via dit abonnement. Je eigen recepten en dit keukenteam blijven gewoon staan.</span></div><button class="btn gold" onclick="openBrigadePlans()">Savour Zakelijk opnieuw nemen</button></div>`;
  else if (isOwner)
    proBlock = `<div class="team-seats"><div><b>Pro voor je hele team</b><span class="muted">${isPro() ? 'Jij hebt Savour Pro. ' : ''}Met Savour Zakelijk 5, 10 of 25 krijgt iedereen in dit keukenteam Savour Pro: onbeperkt recepten en AI voor kladjes.</span></div><button class="btn gold" onclick="openBrigadePlans()">Savour Zakelijk kiezen</button></div>`;
  return (
    proBlock +
    `<div class="team-members">${members}</div>` +
    (isOwner
      ? `<div class="team-member-add"><button class="btn gold" onclick="createTeamMember('${mid}')">＋ ${esc(t('Medewerker aanmaken'))}</button><button class="btn" onclick="inviteShared('${mid}')">＋ Iemand uitnodigen</button><button class="btn" onclick="startWerkvloerPreview('${mid}')">${icon('eye', { size: 16 })} ${esc(t('Bekijk als medewerker'))}</button></div><p class="muted team-rights">${esc(t('Medewerker aanmaken: met een eigen e-mailadres of alleen een inlognaam. Het wachtwoord kies jij meteen, of de medewerker zelf via de mail. Kies Werkvloer voor iemand die alleen de recepten van de zaak hoeft te zien.'))}</p>`
      : `<button class="btn" style="margin-top:12px" onclick="leaveSharedMap('${mid}')">Keukenteam verlaten</button>`) +
    `<p class="muted team-rights">${SHARED_RIGHTS_TEXT}</p>`
  );
}

// Instellingen (alleen eigenaar): naam, foto, uitnodigingslink en verwijderen.
function teamSettingsHtml(m, photoInput) {
  const mid = escJs(m.id);
  return (
    `<div class="team-settings">` +
    `<div class="team-setting"><div><b>Naam</b><span class="muted">${esc(m.name)}</span></div><button class="btn" onclick="renameSharedMap('${mid}')">Naam wijzigen</button></div>` +
    `<div class="team-setting"><div><b>Foto</b><span class="muted">${esc(t('Staat bovenaan het keukenteam en bij je medewerkers boven de recepten.'))}</span></div><div class="team-setting-actions">${m.photo ? `<button class="btn" onclick="openTeamPhotoEditor('${mid}', findSharedMap('${mid}')?.photo)">${esc(t('Plek aanpassen'))}</button>` : ''}<label class="btn">${m.photo ? 'Foto wijzigen' : 'Foto toevoegen'}${photoInput}</label></div></div>` +
    (m.publicKey
      ? `<div class="team-setting"><div><b>Uitnodigingslink</b><span class="muted sharelink">https://savour.page/join/${esc(m.publicKey)}</span></div><button class="btn" onclick="inviteShared('${mid}')">Link delen</button></div>`
      : '') +
    `<div class="team-setting"><div><b>Logo op prints</b><span class="muted">Het logo van je zaak bovenaan elke print, voor het hele team.</span><label class="print-option" data-team-logo-row="${esc(m.id)}" hidden><input type="checkbox" data-team-logo="${esc(m.id)}" onchange="setTeamPrintLogo('${mid}', this.checked, this)"><span>Logo op de prints van dit keukenteam</span></label></div><button class="btn" onclick="go('settings');showSettingsTab('logo')">Logo instellen</button></div>` +
    `<div id="teamSettingsExtra-${esc(m.id)}">${teamSettingsExtraHtml(m)}</div>` +
    teamProSettingHtml(m) +
    `<div class="team-setting danger"><div><b>Keukenteam verwijderen</b><span class="muted">Alle recepten en mappen van dit keukenteam worden voor iedereen verwijderd.</span></div><button class="btn danger-action" onclick="deleteSharedMap('${mid}')">Verwijderen</button></div>` +
    `</div>`
  );
}

// Instellingen voor het hele team (supabase/2026-12-05-werkvloer.sql): MEP-lijsten aan of uit, en de omrekenknoppen
// bij de recepten van dit team.
function teamSettingsExtraHtml(m) {
  const mid = escJs(m.id);
  return (
    `<div class="team-setting"><div><b>${esc(t('MEP-lijsten'))}</b><span class="muted">${esc(t('Uit: het team ziet geen MEP-lijsten. Er wordt niets verwijderd.'))}</span><label class="print-option"><input type="checkbox" ${teamMepOn(m) ? 'checked' : ''} onchange="setTeamSetting('${mid}', 'mep', this.checked)"><span>${esc(t('MEP-lijsten gebruiken in dit keukenteam'))}</span></label></div></div>` +
    teamCategoriesHtml(m) +
    `<div class="team-setting team-setting-wide"><div><b>${esc(t('Omrekenknoppen'))}</b><span class="muted">${esc(t('De snelknoppen bij elk recept van dit team. Een factor (2×) of een hoeveelheid (4 kg) voor recepten met een opbrengst in gram of liter.'))}</span>${batchEditorHtml(m.id)}</div></div>`
  );
}

function renderTeamSettings(id) {
  const m = findSharedMap(id);
  const host = m && document.getElementById(`teamSettingsExtra-${m.id}`);
  if (host) host.innerHTML = teamSettingsExtraHtml(m);
}

async function setTeamSetting(id, key, value) {
  const m = findSharedMap(id);
  if (!m || !canManageShared(m)) return;
  // Konden de instellingen niet worden gelezen, dan zou bewaren de andere instellingen wissen.
  if (!demoMode && m.settingsLoaded === false) return toast(t('Opslaan lukte niet. Probeer het later opnieuw.'));
  const settings = { ...(m.settings || {}), [key]: value };
  if (key === 'mep' && value) delete settings.mep;
  if (demoMode) {
    m.settings = settings;
    return toast(t('Instelling bewaard'));
  }
  const { error } = await supabaseClient.from('shared_maps').update({ settings }).eq('id', m.id);
  if (error) {
    console.warn(error);
    renderTeamSettings(id);
    return toast(t('Opslaan lukte niet. Probeer het later opnieuw.'));
  }
  m.settings = settings;
  toast(t('Instelling bewaard'));
}

// Savour Pro voor iedereen: wat het abonnement Savour Zakelijk geeft en hoe het er nu voor staat.
function teamProSettingHtml(m) {
  const mid = escJs(m.id);
  const b = teamBrigade(m);
  let status = '';
  let action = `<button class="btn gold" onclick="openBrigadePlans()">Savour Zakelijk kiezen</button>`;
  if (b?.linked && b.active) {
    status = `<p class="team-pro-status">Zakelijk ${esc(b.seats)}: ${esc(b.used)} van ${esc(b.seats)} plekken met Pro.</p>`;
    action = `<button class="btn" onclick="showTeamTab('brigade')">Plekken beheren</button>`;
  } else if (b?.active && b.elsewhere) {
    status = `<p class="team-pro-status">Je Zakelijk ${esc(b.seats)} hoort bij ${esc(b.elsewhere.name)}.</p>`;
    action = `<button class="btn" onclick="openTeamNav()">Naar ${esc(b.elsewhere.name)}</button>`;
  } else if (b?.active) {
    status = `<p class="team-pro-status">Je hebt Zakelijk ${esc(b.seats)}.</p>`;
    action = `<button class="btn gold" onclick="linkBrigade('${mid}')">Koppelen aan ${esc(m.name)}</button>`;
  }
  const plans = TEAM_PLANS.map(
    p => `<li><b>Zakelijk ${p.seats}</b><span>${p.month} per maand</span><small>${p.perPerson} per persoon</small></li>`
  ).join('');
  return `<section class="team-pro"><h3>Savour Pro voor iedereen</h3><p class="muted">Met Savour Zakelijk krijgt iedereen in je keuken Savour Pro: onbeperkt recepten, AI voor handgeschreven kladjes, eigen keukenteams en je logo op prints. Jij regelt het abonnement; je collega's betalen niets en houden hun eigen account.</p><ul class="team-pro-plans">${plans}</ul><p class="muted team-pro-small">Jij telt zelf als eerste plek mee. Een plek geef je altijd door aan iemand anders. Per 3 maanden of per jaar betalen kan ook, en is voordeliger.</p>${status}<div class="team-pro-action">${action}</div></section>`;
}

// Pro-plek in het team geven of vrijgeven (savour_team_add_member / savour_team_remove_member).
// Naar de abonnementen Savour Zakelijk op de Pro-pagina (niet de bovenkant met je eigen Pro).
function openBrigadePlans() {
  go('pro');
  setTimeout(() => $('proBrigade')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 250);
}

async function giveBrigadePro(mapId, email) {
  const { error } = await supabaseClient.rpc('savour_team_add_member', { _email: email });
  if (error)
    return toast(/team_full/.test(error.message || '') ? 'Alle Pro-plekken zijn bezet' : 'Pro geven lukte niet');
  await loadPlanState();
  renderShared(mapId);
  toast(`${email} heeft nu Pro via het team`);
}

async function takeBrigadePro(mapId, email) {
  if (
    !(await askConfirm(
      `Pro-plek van ${email} vrijgeven?\n\nDiegene blijft in het team, maar heeft geen Pro meer via jouw abonnement.`
    ))
  )
    return;
  const { error } = await supabaseClient.rpc('savour_team_remove_member', { _email: email });
  if (error) return toast('Vrijgeven lukte niet');
  await loadPlanState();
  renderShared(mapId);
}

async function linkBrigade(mapId) {
  const { error } = await supabaseClient.rpc('savour_link_brigade', { _team: mapId });
  if (error)
    return toast(
      /already_linked/.test(error.message || '')
        ? 'Je abonnement Savour Zakelijk hoort al bij een ander keukenteam'
        : 'Koppelen lukte niet'
    );
  await loadPlanState();
  currentTeamTab = 'brigade';
  openShared(mapId);
  toast('Je abonnement Savour Zakelijk hoort nu bij dit keukenteam');
}

// Terug uit een map naar het keukenteam waar die in zit (bijv. "← Kasteel Maurick").
function backToSharedMap() {
  if (currentShared && findSharedMap(currentShared)) openShared(currentShared);
  else go('sharedManage');
}

function renderSharedFolderDetail() {
  if (!currentUser) return;
  const m = findSharedMap(currentShared);
  const f = m?.folders?.find(x => String(x.id) === String(currentFolder).replace(/^sharedfolder:/, ''));
  if (!m || !f) {
    go('shared');
    return;
  }
  if ($('sharedFolderBack')) $('sharedFolderBack').textContent = `← ${m.name}`;
  const list = (f.recipeIds || []).map(id => findRecipe(id)).filter(Boolean);
  const filtered = filterRecipesByLetter(list, window.sharedFolderAlphabet);
  const body = filtered.length
    ? '<div class="savour-v13-list">' +
      contextRecipeRowsHtml(
        filtered,
        'sharedFolder',
        canEditShared(m) && !f.system ? 'removeRecipeFromSharedFolder' : ''
      ) +
      '</div>'
    : '<div class="empty">Dit keukenteam bevat geen recepten voor deze selectie.</div>';
  $('sharedFolderDetailWrap').innerHTML =
    '<div class="shared-folder-head"><div><div class="eyebrow">Keukenteam · ' +
    esc(m.name) +
    '</div><h1>' +
    esc(f.name) +
    '</h1><span class="pill">' +
    list.length +
    ' recepten</span></div><div class="folder-map-actions">' +
    (list.length
      ? '<button class="btn compact-action kt-tool" onclick="printSharedFolder(\'' +
        escJs(m.id) +
        "','" +
        escJs(f.id) +
        '\')">' +
        icon('print') +
        '<span>Map printen</span></button>'
      : '') +
    (canEditShared(m) && !f.system && (demoMode || sharedFoldersManageable)
      ? '<button class="btn compact-action" onclick="renameSharedFolder(\'' +
        escJs(m.id) +
        "','" +
        escJs(f.id) +
        '\')">✎<span>Naam wijzigen</span></button>'
      : '') +
    (f.system
      ? ''
      : '<button class="btn gold compact-action" onclick="openSharedFolderRecipePicker(\'' +
        escJs(m.id) +
        "','" +
        escJs(f.id) +
        '\')">＋<span>Recept toevoegen</span></button>') +
    '</div></div><div style="margin-top:18px">' +
    contextAlphabetHtml(window.sharedFolderAlphabet, 'filterSharedFolderAlphabet') +
    '</div><div class="savour-v13-context-tools"><span class="mini">' +
    filtered.length +
    ' recepten' +
    (window.sharedFolderAlphabet ? ' · ' + window.sharedFolderAlphabet : '') +
    '</span></div>' +
    body;
  // Werkvloer: ook in een map de foto van de zaak.
  const floorPhoto = werkvloerTeam()?.photo ? m : null;
  setViewPhoto(
    document.querySelector('#sharedFolderDetailWrap .shared-folder-head'),
    'gedeeldemap:' + f.id,
    floorPhoto?.photo,
    floorPhoto && teamPhotoPos(floorPhoto)
  );
  document
    .querySelector('#sharedFolderDetailWrap .shared-folder-head')
    ?.classList.toggle('team-photo-head', !!floorPhoto);
}

function openSharedRecipePicker(id) {
  const m = findSharedMap(id);
  if (!m) return;
  if (!canEditShared(m)) {
    toast('Je hebt geen rechten om recepten toe te voegen aan dit keukenteam');
    return;
  }
  currentFolder = 'shared:' + id;
  $('folderModalTitle').textContent = 'Recepten aan keukenteam toevoegen';
  // Eén recept, twee plekken (2026-12-14): zeg vooraf dat aanpassen op beide plekken doorwerkt.
  $('folderModalNote').textContent = t(
    'Je recept blijft van jou en staat ook in het keukenteam. Pas je het aan, dan verandert het op beide plekken.'
  );
  $('folderModalNote').hidden = false;
  $('pickerSearch').value = '';
  filterPicker('');
  $('folderModal').classList.add('open');
  folderTargetRecipe = null;
}

function openSharedFolderRecipePicker(mapId, folderId) {
  const m = findSharedMap(mapId),
    f = m?.folders?.find(x => String(x.id) === String(folderId));
  if (!m || !f) return;
  if (!canEditShared(m)) {
    toast('Je hebt geen rechten om recepten toe te voegen aan dit keukenteam');
    return;
  }
  folderTargetRecipe = null;
  currentShared = mapId;
  currentFolder = 'sharedfolderpick:' + folderId;
  $('folderModalTitle').textContent = 'Recepten aan keukenteam toevoegen';
  // Eén recept, twee plekken (2026-12-14): zeg vooraf dat aanpassen op beide plekken doorwerkt.
  $('folderModalNote').textContent = t(
    'Je recept blijft van jou en staat ook in het keukenteam. Pas je het aan, dan verandert het op beide plekken.'
  );
  $('folderModalNote').hidden = false;
  $('pickerSearch').value = '';
  filterPicker('');
  $('folderModal').classList.add('open');
}

async function createSharedFolder() {
  const m = findSharedMap(currentShared);
  // Owner en editor mogen submappen maken.
  if (!currentUser || !m || !canEditShared(m)) {
    toast('Alleen de eigenaar of een editor kan een map aanmaken');
    return;
  }
  const name = $('newSharedFolderName').value.trim();
  if (!name) return;
  if (m.folders.some(f => String(f.name).trim().toLowerCase() === name.toLowerCase())) {
    toast(t('Deze map bestaat al'));
    return;
  }
  const { error } = await supabaseClient.from('shared_folders').insert({ shared_map_id: m.id, name });
  if (error) {
    console.error('createSharedFolder', error);
    toast(error.message || t('Map kon niet worden aangemaakt'));
    return;
  }
  closeSharedFolderModal();
  await loadDatabaseState();
  currentShared = m.id;
  renderShared(m.id);
  toast(t('Map aangemaakt'));
}

async function saveSharedMapSelection() {
  const id = String(currentFolder).slice(7);
  if (!canEditShared(findSharedMap(id))) {
    toast('Je hebt geen rechten om recepten toe te voegen');
    return;
  }
  const ids = [...document.querySelectorAll('[data-shared-check]:checked')].map(x => x.dataset.sharedCheck);
  // Een eigen recept in het keukenteam zetten = een teamrecept (team_id) dat gekoppeld is aan je eigen recept
  // (source_recipe_id, supabase/2026-12-14-keukenteam-gekoppeld.sql): pas je het ene aan, dan verandert het andere
  // mee. Verwijder je je eigen recept, dan blijft het teamrecept staan: recepten van de zaak blijven bij de zaak.
  // Wat al gekoppeld in dit team staat, komt er niet nog een keer in.
  const linked = new Set(
    sharedRecipes.filter(r => String(r.teamId) === String(id) && r.sourceId).map(r => String(r.sourceId))
  );
  const picked = ids.map(rid => recipes.find(r => String(r.id) === String(rid))).filter(Boolean);
  const chosen = picked.filter(r => !linked.has(String(r.id)));
  if (!chosen.length) {
    closeFolderModal();
    toast(t('Deze recepten staan al in het keukenteam'));
    return;
  }
  if (!(await teamHasRoomFor(findSharedMap(id), chosen.length))) return;
  // In de proefweek één voor één: de database telt per keer, zo komt er nooit een 11e recept bij.
  const step = Number.isFinite(teamRoomLeft(findSharedMap(id))) ? 1 : 50;
  // De kopie neemt ook de notities en je eigen categorieën mee. Een categorie die het team al heeft (ook met
  // andere hoofdletters) krijgt de naam van het team; een nieuwe verschijnt vanzelf in de lijst (teamCategories).
  const teamCats = teamCategories(findSharedMap(id));
  const asTeamCat = c => teamCats.find(x => x.toLowerCase() === c.toLowerCase()) || c.slice(0, 60);
  const catsOf = r => [
    ...new Set(
      recipeOwnCats(r)
        .filter(c => c && c !== 'Eigen recepten')
        .map(asTeamCat)
    )
  ];
  let withCats = true;
  // Zonder de SQL van het koppelen: een losse kopie, zoals voorheen.
  let withLink = true;
  for (let i = 0; i < chosen.length; i += step) {
    const block = chosen.slice(i, i + step);
    const rowsFor = () =>
      block.map(r => {
        const cats = catsOf(r).slice(0, 20);
        const row = {
          user_id: currentUser.id,
          team_id: id,
          title: r.title,
          description: r.description || null,
          yield_text: r.yield || null,
          ingredients: r.ingredients || [],
          steps: r.steps || [],
          notes: r.notes || '',
          photo_url: r.photo || null
        };
        if (withLink) row.source_recipe_id = r.id;
        if (withCats)
          Object.assign(row, { team_category: cats[0] || null, team_categories: cats.length ? cats : null });
        return row;
      });
    let { data: copies, error } = await supabaseClient.from('recipes').insert(rowsFor()).select('id');
    // Zonder de SQL van de teamcategorieën: kopiëren zonder categorie, zoals voorheen.
    if (error && withLink && /source_recipe_id/.test(error.message || '')) {
      withLink = false;
      ({ data: copies, error } = await supabaseClient.from('recipes').insert(rowsFor()).select('id'));
    }
    if (error && withCats && /team_categor/.test(error.message || '')) {
      withCats = false;
      ({ data: copies, error } = await supabaseClient.from('recipes').insert(rowsFor()).select('id'));
    }
    if (!error && copies?.length)
      ({ error } = await supabaseClient
        .from('shared_map_recipes')
        .insert(copies.map(c => ({ shared_map_id: id, recipe_id: c.id }))));
    if (error) {
      console.error(error);
      toast(error.message || 'Recept kon niet aan het keukenteam worden toegevoegd');
      await loadDatabaseState();
      return renderShared(id);
    }
  }
  closeFolderModal();
  await loadDatabaseState();
  renderShared(id);
  toast(
    chosen.length === 1
      ? t('1 recept in het keukenteam gezet')
      : `${chosen.length} ${t('recepten in het keukenteam gezet')}`
  );
}

async function saveSharedFolderSelection() {
  if (!canEditShared(findSharedMap(currentShared))) {
    toast('Je hebt geen rechten om recepten toe te voegen');
    return;
  }
  const fid = String(currentFolder).slice(17);
  const ids = [...document.querySelectorAll('[data-shared-folder-check]:checked')].map(
    x => x.dataset.sharedFolderCheck
  );
  // Alleen recepten die nog niet in het keukenteam staan, tellen mee voor de grens van de proefweek.
  const m = findSharedMap(currentShared);
  const inTeam = new Set((m?.recipeIds || []).map(String));
  if (!(await teamHasRoomFor(m, ids.filter(rid => !inTeam.has(String(rid))).length))) return;
  for (const recipeId of ids)
    await supabaseClient
      .from('shared_folder_recipes')
      .upsert({ shared_folder_id: fid, recipe_id: recipeId }, { onConflict: 'shared_folder_id,recipe_id' });
  closeFolderModal();
  await loadDatabaseState();
  renderSharedFolderDetail();
  toast('Recepten toegevoegd aan keukenteam');
}

// Keukenteams in de zijbalk (alleen de gekozen mappen, in eigen volgorde), plus snelknop.
function renderSharedNav() {
  const el = $('sharedNav');
  if (!el) return;
  const s = getSharedMenuSettings();
  const map = new Map(sharedMaps.map(m => [String(m.id), m]));
  const chosen = s.order
    .map(id => map.get(id))
    .filter(Boolean)
    .filter(m => s.selected.includes(String(m.id)));
  // Per keukenteam de eigen mappen eronder, zodat je in één klik bij een partie of menu bent.
  syncWerkvloerMode();
  const floor = werkvloerTeam();
  el.innerHTML = (floor ? [floor] : chosen)
    .map(
      m =>
        `<button onclick="openShared('${escJs(m.id)}')"><span class="ico">▱</span>${esc(floor ? `${m.name} ${t('receptenmappen')}` : m.name)}</button>` +
        (m.folders || [])
          .filter(f => !f.archived)
          .map(
            f =>
              `<button class="nav-team-folder" onclick="openSharedFolder('${escJs(m.id)}','${escJs(f.id)}')"><span class="ico">•</span>${esc(f.name)}</button>`
          )
          .join('')
    )
    .join('');
  if (floor) return;
  if (showsExampleTeam()) el.innerHTML = exampleNavButton('team', EXAMPLE_TEAM.name);
  addQuickButton('sharedNav', 'Keukenteam maken', () => newSharedMap());
}

function renderSharedManage() {
  if (!currentUser) return;
  const host = $('manageSharedMaps');
  if (!host) return;
  const list = getOrderedSharedMaps();
  host.innerHTML = list.length
    ? list
        .map(m => managerItemHtml('shared', m, (getSharedMenuSettings()?.selected || []).includes(String(m.id))))
        .join('')
    : `<div class="empty">${esc(t('Nog geen keukenteams. Maak je eerste keukenteam met ＋ Nieuw keukenteam.'))}</div>`;
}

// Beheerpagina van één keukenteam: naam, foto, deellink en leden met rechten.
function renderSharedMapManage(id) {
  id = id || currentShared;
  currentShared = id;
  const m = findSharedMap(id),
    host = $('sharedMapManageWrap');
  if (!host) return;
  if (!m) {
    host.innerHTML = '<div class="empty">Keukenteam niet gevonden.</div>';
    return;
  }
  const own = isSharedMapOwner(m),
    members = m.members || [],
    mid = escJs(m.id),
    cover = m.photo
      ? '<img class="savour-v30-cover" src="' + esc(m.photo) + '" alt="Foto van ' + esc(m.name) + '">'
      : '<div class="savour-v30-cover-empty">Nog geen foto voor dit keukenteam.</div>',
    shareUrl = 'https://savour.page/join/' + encodeURIComponent(m.publicKey || m.id);
  host.innerHTML =
    '<div class="section-head"><div><div class="eyebrow">Keukenteam beheren</div><h1 style="font-family:Playfair Display;margin:6px 0 4px">' +
    esc(m.name) +
    '</h1><p class="muted" style="margin:0">' +
    members.length +
    ' leden · ' +
    (m.recipeIds || []).length +
    ' recepten</p></div><button class="btn" onclick="go(\'shared\')">← Terug</button></div><div class="savour-v30-manage-grid"><div class="savour-v30-manage-card"><h3>Algemeen</h3>' +
    cover +
    '<div class="savour-v30-manage-actions">' +
    (own
      ? '<button class="btn" onclick="renameSharedMap(\'' +
        mid +
        '\')">Naam wijzigen</button><label class="btn">Afbeelding wijzigen<input type="file" accept="image/*" onchange="saveSharedPhoto(\'' +
        mid +
        '\',this)" style="display:none"></label><button class="btn" style="border-color:#704a43;color:#d5aaa0" onclick="deleteSharedMap(\'' +
        mid +
        '\')">Keukenteam verwijderen</button>'
      : '<span class="muted">Alleen de eigenaar kan de mapinstellingen wijzigen.</span>') +
    '</div><div style="margin-top:18px"><h3>Delen</h3><div class="sharelink">' +
    esc(shareUrl) +
    '</div><div class="savour-v30-manage-actions" style="margin-top:10px"><button class="btn gold" onclick="inviteShared(\'' +
    mid +
    '\')">Delen / uitnodigen</button><button class="btn" onclick="navigator.clipboard?.writeText(\'' +
    escJs(shareUrl) +
    '\').then(()=>toast(\'Link gekopieerd\'))">Link kopiëren</button></div></div></div><div class="savour-v30-manage-card"><h3>Leden & rechten</h3><p class="muted" style="font-size:12px;line-height:1.5">' +
    SHARED_RIGHTS_TEXT +
    '</p><div>' +
    members
      .map(
        (x, i) =>
          '<div class="savour-v30-member"><div><b>' +
          esc(x.name || 'Teamlid') +
          '</b><small class="muted" style="display:block">' +
          esc(x.email || memberRoleLabel(m, x)) +
          '</small></div><div class="member-actions">' +
          memberRoleControl(m, x, i) +
          (own && String(x.userId) !== String(m.ownerId)
            ? '<button class="btn small" onclick="removeSharedMember(\'' +
              mid +
              "','" +
              escJs(x.userId) +
              '\')">Verwijderen</button>'
            : '') +
          '</div></div>'
      )
      .join('') +
    '</div>' +
    (own
      ? '<button class="btn" style="margin-top:12px;width:100%" onclick="inviteShared(\'' +
        mid +
        '\')">＋ Iemand uitnodigen</button>'
      : '<button class="btn" style="margin-top:12px;width:100%" onclick="leaveSharedMap(\'' +
        mid +
        '\')">Map verlaten</button>') +
    '</div></div>';
}

// Een recept van het keukenteam hoort bij het team: "uit het keukenteam halen" is het recept verwijderen.
// Wie het wil bewaren, voegt het eerst toe aan de eigen recepten (kopie).
async function deleteTeamRecipe(r) {
  const m = findSharedMap(r.teamId);
  if (!m || !canEditShared(m)) return toast('Je hebt geen rechten om dit recept te verwijderen');
  if (
    !(await askConfirm(
      `“${r.title}” verwijderen uit ${m.name}?

Dit recept hoort bij het keukenteam en wordt voor het hele team verwijderd. Wil je het zelf bewaren? Voeg het dan eerst toe aan je eigen recepten.`,
      { confirmLabel: 'Verwijderen', danger: true }
    ))
  )
    return;
  const { error } = await supabaseClient.from('recipes').delete().eq('id', r.id).eq('team_id', m.id);
  if (error) {
    console.error('deleteTeamRecipe', error);
    return toast(error.message || 'Recept kon niet worden verwijderd');
  }
  await loadDatabaseState();
  if (currentId === r.id) currentId = null;
  refreshSidebar();
  openShared(m.id);
  toast('Recept verwijderd uit het keukenteam');
}

async function removeRecipeFromShared(id) {
  const m = sharedMaps.find(x => x.id === currentShared);
  if (!m || !currentUser || !canEditShared(m)) return;
  const teamRecipe = findRecipe(id);
  if (teamRecipe?.teamId) return deleteTeamRecipe(teamRecipe);
  // Eigen recept of dat van een collega: het verdwijnt alleen uit dit keukenteam, nooit uit de bibliotheek van de maker.
  const own = recipes.some(r => String(r.id) === String(id));
  if (
    !(await askConfirm(
      own
        ? 'Recept uit dit keukenteam halen?\n\nHet blijft beschikbaar in Alle recepten.'
        : 'Recept uit dit keukenteam halen?\n\nHet blijft gewoon in de eigen recepten van de maker.',
      { confirmLabel: 'Uit map halen', danger: false }
    ))
  )
    return;

  // Alleen de koppeling met dit keukenteam verwijderen. Het recept zelf
  // wordt hier NOOIT uit public.recipes verwijderd.
  const { error } = await supabaseClient
    .from('shared_map_recipes')
    .delete()
    .eq('shared_map_id', m.id)
    .eq('recipe_id', id);
  if (error) {
    console.error(error);
    toast(error.message || 'Recept kon niet uit het keukenteam worden verwijderd');
    return;
  }

  // Verwijder eventuele koppelingen met submappen binnen alleen deze map.
  const { data: mapFolders } = await supabaseClient.from('shared_folders').select('id').eq('shared_map_id', m.id);
  for (const f of mapFolders || []) {
    const { error: fe } = await supabaseClient
      .from('shared_folder_recipes')
      .delete()
      .eq('shared_folder_id', f.id)
      .eq('recipe_id', id);
    if (fe) {
      console.error(fe);
      toast(fe.message || 'Recept kon niet uit een keukenteam worden verwijderd');
      return;
    }
  }

  // Extra veiligheidscontrole (alleen bij je eigen recept): het persoonlijke recept moet nog bestaan.
  if (!own) {
    await loadDatabaseState();
    renderShared(m.id);
    toast('Recept uit keukenteam gehaald; de maker houdt het in de eigen recepten');
    return;
  }
  const { data: stillThere, error: checkError } = await supabaseClient
    .from('recipes')
    .select('id')
    .eq('id', id)
    .eq('user_id', currentUser.id)
    .maybeSingle();
  if (checkError) {
    console.error(checkError);
    toast('Controle van het persoonlijke recept is mislukt');
    return;
  }
  if (!stillThere) {
    toast('WAARSCHUWING: het persoonlijke recept kon niet worden gevonden');
    await loadDatabaseState();
    renderRecipes();
    return;
  }

  await loadDatabaseState();
  renderShared(m.id);
  toast('Recept uit keukenteam verwijderd; persoonlijke recept behouden');
}

async function removeRecipeFromSharedFolder(id) {
  const m = sharedMaps.find(x => x.id === currentShared);
  const f = m?.folders?.find(x => x.id === String(currentFolder).replace(/^sharedfolder:/, ''));
  if (!m || !f || f.system) return;
  if (
    !(await askConfirm('Recept uit deze map halen?\n\nHet blijft in het keukenteam en in Alle recepten.', {
      confirmLabel: 'Uit map halen',
      danger: false
    }))
  )
    return;
  const { error } = await supabaseClient
    .from('shared_folder_recipes')
    .delete()
    .eq('shared_folder_id', f.id)
    .eq('recipe_id', id);
  if (error) {
    console.error(error);
    toast('Recept kon niet uit het keukenteam worden verwijderd');
    return;
  }
  await loadDatabaseState();
  renderSharedFolderDetail();
  toast('Recept uit deze map gehaald');
}

async function renameSharedMap(id) {
  if (!currentUser) return;
  const m = sharedMaps.find(x => String(x.id) === String(id));
  if (!m || String(m.ownerId) !== String(currentUser.id)) {
    toast(t('Je hebt geen rechten om dit keukenteam te wijzigen'));
    return;
  }
  let next = await askText('Nieuwe naam voor dit keukenteam', m.name);
  if (next === null) return;
  next = next.trim();
  if (!next || next === m.name) return;
  if (sharedMaps.some(x => String(x.id) !== String(id) && x.name.toLowerCase() === next.toLowerCase())) {
    toast('Dit keukenteam bestaat al');
    return;
  }
  if (demoMode) {
    m.name = next;
    renderSharedManage();
    renderSharedNav();
    refreshSidebar();
    return;
  }
  const { error } = await supabaseClient
    .from('shared_maps')
    .update({ name: next })
    .eq('id', id)
    .eq('owner_id', currentUser.id);
  if (error) {
    toast(error.message || 'Keukenteam kon niet worden hernoemd');
    return;
  }
  await loadDatabaseState();
  currentShared = String(id);
  renderSharedManage();
  renderSharedNav();
  refreshSidebar();
  renderShared(id);
  toast('Keukenteam hernoemd');
}

async function deleteSharedMap(id) {
  if (!currentUser) return;
  const m = sharedMaps.find(x => String(x.id) === String(id));
  if (!m || String(m.ownerId) !== String(currentUser.id)) return;
  if (
    !(await askConfirm(
      `Weet je zeker dat je het keukenteam “${m.name}” wilt verwijderen?\n\nAlle recepten en mappen van dit keukenteam worden voor iedereen verwijderd. Je persoonlijke recepten blijven behouden.${teamBrigade(m)?.linked ? '\n\nJe abonnement Savour Zakelijk wordt losgekoppeld en de Pro-plekken komen vrij. Je kunt het daarna aan een ander of nieuw keukenteam koppelen.' : ''}`,
      { confirmLabel: 'Verwijderen', danger: true }
    ))
  )
    return;
  if (demoMode) {
    sharedMaps = sharedMaps.filter(x => String(x.id) !== String(id));
    if (String(currentShared) === String(id)) currentShared = null;
    renderSharedManage();
    refreshSidebar();
    go('sharedManage');
    return;
  }
  const { error } = await supabaseClient.from('shared_maps').delete().eq('id', id).eq('owner_id', currentUser.id);
  if (error) {
    console.error(error);
    toast(error.message || 'Keukenteam kon niet worden verwijderd');
    return;
  }
  if (String(currentShared) === String(id)) currentShared = null;
  // Hoorde het abonnement Savour Zakelijk erbij, dan is het nu losgekoppeld (de database regelt dat).
  await loadPlanState();
  await loadDatabaseState();
  renderSharedManage();
  renderSharedNav();
  refreshSidebar();
  go('sharedManage');
  toast('Keukenteam verwijderd');
}

const sharedOrderStorageKey = () => `savour_shared_map_order_${currentUser?.id || 'local'}`;

function getOrderedSharedMaps() {
  return orderedByStoredIds(sharedMaps, sharedOrderStorageKey());
}

function getSharedMenuSettings() {
  const ids = sharedMaps.map(x => String(x.id));
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(`savour_shared_menu_${currentUser?.id || 'local'}`) || 'null');
  } catch (e) {}
  if (!saved) return { selected: ids, order: ids };
  const valid = new Set(ids);
  let order = Array.isArray(saved.order) ? saved.order.map(String).filter(id => valid.has(id)) : [];
  ids.forEach(id => {
    if (!order.includes(id)) order.push(id);
  });
  let selected = Array.isArray(saved.selected) ? saved.selected.map(String).filter(id => valid.has(id)) : [];
  const known = new Set(Array.isArray(saved.known) ? saved.known.map(String) : []);
  ids.forEach(id => {
    if (!known.has(id) && !selected.includes(id)) selected.push(id);
  });
  return { selected: [...new Set(selected)], order };
}

function saveSharedMenuSettings(selected, order) {
  const ids = sharedMaps.map(x => String(x.id));
  const valid = new Set(ids);
  const cleanOrder = [...new Set((order || ids).map(String).filter(id => valid.has(id)))];
  ids.forEach(id => {
    if (!cleanOrder.includes(id)) cleanOrder.push(id);
  });
  const cleanSelected = [...new Set((selected || []).map(String).filter(id => valid.has(id)))];
  localStorage.setItem(
    `savour_shared_menu_${currentUser?.id || 'local'}`,
    JSON.stringify({ selected: cleanSelected, order: cleanOrder, known: ids })
  );
}

function inviteShared(id) {
  let m = sharedMaps.find(x => x.id === id);
  if (!m) return;
  currentShared = id;
  activeInviteTitle = m.name;
  const base = 'https://savour.page/join/' + encodeURIComponent(m.publicKey || m.id);
  $('inviteLink').textContent = base;
  $('inviteEmail').value = '';
  const viewer = document.querySelector('input[name="inviteRole"][value="viewer"]');
  if (viewer) viewer.checked = true;
  // Bij Savour Zakelijk zie je meteen hoeveel Pro-plekken er nog vrij zijn.
  const b = teamBrigade(m);
  $('inviteSub').textContent =
    b?.linked && b.active ? `Voor ${m.name} · nog ${Math.max(0, b.seats - b.used)} Pro-plekken vrij` : `Voor ${m.name}`;
  $('inviteModal').querySelector('.kt-invite-link')?.removeAttribute('open');
  $('inviteModal').classList.add('open');
  setTimeout(() => $('inviteEmail')?.focus(), 30);
}

// Teamlid direct toevoegen op e-mailadres. Bestaat er nog geen account, dan gaat er via het eigen
// mailprogramma van de eigenaar een uitnodiging met de link (Savour verstuurt zelf niets).
async function addMemberByEmail() {
  const m = findSharedMap(currentShared);
  const email = $('inviteEmail').value.trim();
  const role = document.querySelector('input[name="inviteRole"]:checked')?.value === 'editor' ? 'editor' : 'viewer';
  if (!m || !isSharedMapOwner(m)) return toast('Alleen de eigenaar kan teamleden toevoegen');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast('Vul een geldig e-mailadres in');
  let result;
  if (demoMode) {
    result = { status: 'added', name: email.split('@')[0], role };
    m.members.push({ name: result.name, role, userId: 'demo-' + Date.now(), email });
  } else {
    const { data, error } = await supabaseClient.rpc('add_shared_map_member_by_email', {
      _map_id: m.id,
      _email: email,
      _role: role
    });
    if (error) {
      console.error(error);
      return toast(
        /function|schema cache/i.test(error.message || '')
          ? 'Toevoegen via e-mail is nog niet beschikbaar: voer eerst de Supabase-update uit'
          : 'Teamlid kon niet worden toegevoegd'
      );
    }
    result = data || {};
  }
  if (result.status === 'added') {
    $('inviteEmail').value = '';
    // Hoort er Savour Zakelijk bij dit keukenteam en is er een plek vrij, dan meteen Pro.
    const b = teamBrigade(m);
    let pro = false;
    if (!demoMode && b?.linked && b.active && b.used < b.seats)
      pro = !(await supabaseClient.rpc('savour_team_add_member', { _email: email })).error;
    if (!demoMode) {
      await loadPlanState();
      await loadDatabaseState();
    }
    if ($('sharedMapManage')?.classList.contains('active')) renderSharedMapManage(m.id);
    if ($('shared')?.classList.contains('active')) renderShared(m.id);
    return toast(
      `${result.name} zit nu in het team als ${result.role === 'editor' ? 'sous-chef' : 'kok'}${pro ? ', met Pro' : ''}`
    );
  }
  if (result.status === 'already') return toast(`${result.name} is al lid van deze map`);
  if (result.status === 'owner') return toast('Dit is je eigen e-mailadres');
  if (
    await askConfirm(
      `Nog geen Savour-account voor ${email}\n\nStuur een uitnodiging per e-mail? Je eigen mailprogramma opent met de link. Na het aanmaken van een account opent de link de map.`,
      { confirmLabel: 'Uitnodiging mailen' }
    )
  )
    shareInviteEmail(email);
}

function closeInvite() {
  $('inviteModal').classList.remove('open');
}

function copyInvite() {
  navigator.clipboard?.writeText($('inviteLink').textContent);
  toast('Uitnodigingslink gekopieerd');
}

function shareInviteWhatsApp() {
  const u = $('inviteLink').textContent;
  window.open(
    'https://wa.me/?text=' +
      encodeURIComponent('Uitnodiging voor ' + activeInviteTitle + ' in Savour: ' + linkWithSource(u, 'whatsapp')),
    '_blank',
    'noopener'
  );
}

function shareInviteTelegram() {
  const u = $('inviteLink').textContent;
  window.open(
    'https://t.me/share/url?url=' +
      encodeURIComponent(linkWithSource(u, 'telegram')) +
      '&text=' +
      encodeURIComponent('Uitnodiging voor ' + activeInviteTitle + ' in Savour'),
    '_blank',
    'noopener'
  );
}

function shareInviteEmail(to = '') {
  const u = $('inviteLink').textContent;
  window.location.href =
    'mailto:' +
    String(to).replace(/[^\w.@+-]/g, '') +
    '?subject=' +
    encodeURIComponent('Uitnodiging voor ' + activeInviteTitle + ' in Savour') +
    '&body=' +
    encodeURIComponent(
      'Je bent uitgenodigd voor het keukenteam ' + activeInviteTitle + ' in Savour.\n\n' + linkWithSource(u, 'email')
    );
}

// De eigenaar maakt zelf een account voor een medewerker (api/team-invite.js, actie "lid-maken"). Met een eigen
// e-mailadres, of alleen een inlognaam (geen e-mail nodig). Het wachtwoord kiest de eigenaar meteen, of bij een
// e-mailadres de medewerker zelf via de mail.
let memberFormTeam = null;

function memberLoginSuggestion(name, team) {
  const slug = v =>
    String(v || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 18);
  const first = slug(String(name || '').split(/\s+/)[0]);
  return first ? `${first}.${slug(team)}` : '';
}

function createTeamMember(id) {
  const m = findSharedMap(id);
  if (!m || !canManageShared(m)) return;
  if (demoMode) return toast(t('In de demo kun je geen accounts aanmaken.'));
  memberFormTeam = m.id;
  let modal = $('memberModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'memberModal';
    // Geen sluiten bij een klik naast het venster: dan zou ingevuld werk verdwijnen (× of Annuleren sluit).
    document.body.appendChild(modal);
  }
  const year = hasBusinessYear();
  modal.innerHTML = `<form class="modalbox member-form" onsubmit="event.preventDefault();submitMemberForm()" autocomplete="off"><button type="button" class="kt-close" aria-label="${esc(t('Sluiten'))}" onclick="closeMemberForm()">×</button><div class="eyebrow">${esc(m.name)}</div><h2>${esc(t('Medewerker aanmaken'))}</h2>
<div class="field"><label>${esc(t('Naam'))}</label><input id="memberName" autocomplete="off" oninput="syncMemberLogin()"></div>
<div class="member-group"><div class="member-group-label">${esc(t('Inloggen met'))}</div><div class="member-choice"><label><input type="radio" name="memberHow" value="login" checked onchange="syncMemberForm()"><span>${esc(t('Inlognaam (geen e-mail nodig)'))}</span></label><label><input type="radio" name="memberHow" value="email" onchange="syncMemberForm()"><span>${esc(t('Eigen e-mailadres'))}</span></label></div></div>
<div class="field" id="memberLoginField"><label>${esc(t('Inlognaam'))}</label><input id="memberLogin" autocapitalize="none" spellcheck="false" autocomplete="off" oninput="this.dataset.touched='1'"><small class="muted">${esc(t('Hiermee logt de medewerker in, in plaats van een e-mailadres.'))}</small></div>
<div class="field" id="memberEmailField" hidden><label>${esc(t('E-mailadres'))}</label><input id="memberEmail" type="text" inputmode="email" autocapitalize="none" spellcheck="false" autocomplete="off"></div>
<div class="field"><label>${esc(t('Wachtwoord'))} <span class="muted" id="memberPasswordHint"></span></label><input id="memberPassword" type="text" autocomplete="new-password" spellcheck="false"><small class="muted" id="memberPasswordNote"></small></div>
<div class="member-group"><div class="member-group-label">${esc(t('Wat ziet de medewerker?'))}</div><div class="member-choice"><label><input type="radio" name="memberKind" value="werkvloer"${year ? ' checked' : ' disabled'}><span><b>${esc(t('Werkvloer'))}</b> · ${esc(t('alleen de recepten van'))} ${esc(m.name)}</span></label><label><input type="radio" name="memberKind" value="kok"${year ? '' : ' checked'}><span><b>${esc(t('Kok'))}</b> · ${esc(t('ook een eigen receptenboek'))}</span></label></div>${year ? '' : werkvloerNeedsYearHtml()}</div>
<div class="actions"><button type="submit" class="btn gold" id="memberSubmit">${esc(t('Aanmaken'))}</button><button type="button" class="btn" onclick="closeMemberForm()">${esc(t('Annuleren'))}</button></div></form>`;
  modal.classList.add('open');
  syncMemberForm();
  setTimeout(() => $('memberName')?.focus(), 30);
}

function closeMemberForm() {
  $('memberModal')?.classList.remove('open');
}

function memberHow() {
  return document.querySelector('input[name="memberHow"]:checked')?.value || 'login';
}

function syncMemberLogin() {
  const input = $('memberLogin');
  const m = findSharedMap(memberFormTeam);
  if (input && !input.dataset.touched) input.value = memberLoginSuggestion($('memberName')?.value, m?.name);
}

// Inlognaam: wachtwoord verplicht. E-mail: mag leeg, dan kiest de medewerker het zelf via de mail.
function syncMemberForm() {
  const byLogin = memberHow() === 'login';
  $('memberLoginField').hidden = !byLogin;
  $('memberEmailField').hidden = byLogin;
  $('memberPasswordHint').textContent = byLogin ? '' : t('(mag leeg)');
  $('memberPasswordNote').textContent = byLogin
    ? t('Minstens 8 tekens. Geef het door aan de medewerker; die kan het later zelf veranderen.')
    : t('Leeg laten: de medewerker krijgt een mail en kiest zelf een wachtwoord.');
  syncMemberLogin();
}

async function submitMemberForm() {
  const m = findSharedMap(memberFormTeam);
  if (!m) return;
  const byLogin = memberHow() === 'login';
  const name = $('memberName').value.trim();
  const login = $('memberLogin').value.trim().toLowerCase();
  const email = $('memberEmail').value.trim();
  const password = $('memberPassword').value;
  if (byLogin && !/^[a-z0-9][a-z0-9._-]{1,38}[a-z0-9]$/.test(login))
    return toast(t('Kies een inlognaam van 3 tot 40 tekens: letters, cijfers, punt of streepje.'));
  if (!byLogin && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast(t('Vul een geldig e-mailadres in.'));
  if ((byLogin || password) && password.length < 8) return toast(t('Kies een wachtwoord van minstens 8 tekens.'));
  const btn = $('memberSubmit');
  btn.disabled = true;
  try {
    const result = await proApi('/api/team-invite', {
      action: 'lid-maken',
      map_id: m.id,
      name,
      login: byLogin ? login : '',
      email: byLogin ? '' : email,
      password,
      werkvloer: document.querySelector('input[name="memberKind"]:checked')?.value !== 'kok'
    });
    closeMemberForm();
    await loadDatabaseState();
    renderShared(m.id);
    if (result.login)
      await askConfirm(
        `${t('Account aangemaakt')}\n\n${t('Inlognaam')}: ${result.login}\n${t('Wachtwoord')}: ${t('zoals je het net hebt ingevuld')}\n\n${t('Geef dit door aan de medewerker. Inloggen kan op savour.page met de inlognaam in plaats van een e-mailadres.')}`,
        { confirmLabel: t('Klaar') }
      );
    else
      toast(
        result.existed
          ? t('Toegevoegd. Deze persoon had al een account en kan gewoon inloggen.')
          : password
            ? t('Account aangemaakt. De medewerker kan inloggen met het wachtwoord dat je koos.')
            : result.sent
              ? t('Account aangemaakt. De medewerker krijgt een mail om een wachtwoord te kiezen.')
              : t('Account aangemaakt, maar de mail kon niet worden verstuurd.')
      );
  } catch (e) {
    toast(e.code === 'not_configured' ? t('Werkvloer is nog niet ingesteld. Probeer het later opnieuw.') : e.message);
  } finally {
    btn.disabled = false;
  }
}

// Gegevens van een medewerker wijzigen: naam, wachtwoord en (bij een inlognaam) de inlognaam. Alleen bij accounts die
// de eigenaar zelf voor dit team aanmaakte; dat controleert de server (api/team-invite.js, action "inlog"). Het huidige
// wachtwoord kan niemand zien (alleen versleuteld bewaard); de eigenaar kiest een nieuw en ziet dat dan wel.
function editMemberLogin(mapId, userId) {
  const m = findSharedMap(mapId);
  const x = m?.members?.find(p => String(p.userId) === String(userId));
  if (!m || !x || !canManageShared(m)) return;
  const byLogin = isLoginNameEmail(x.email);
  const loginName = memberLoginName(x);
  memberFormTeam = m.id;
  let modal = $('memberModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'memberModal';
    // Geen sluiten bij een klik naast het venster: dan zou ingevuld werk verdwijnen (× of Annuleren sluit).
    document.body.appendChild(modal);
  }
  modal.innerHTML = `<form class="modalbox member-form" onsubmit="event.preventDefault();submitMemberLogin('${escJs(m.id)}','${escJs(x.userId)}')" autocomplete="off"><button type="button" class="kt-close" aria-label="${esc(t('Sluiten'))}" onclick="closeMemberForm()">×</button><div class="eyebrow">${esc(m.name)}</div><h2>${esc(x.name || memberLoginLabel(x.email))}</h2>
<div class="field"><label>${esc(t('Naam'))}</label><input id="memberName" autocomplete="off" value="${esc(x.name || '')}"></div>
<div class="field"><label>${esc(t('Inlognaam'))}${byLogin ? '' : ` <span class="muted">${esc(t('(mag leeg)'))}</span>`}</label><input id="memberLogin" autocapitalize="none" spellcheck="false" autocomplete="off" value="${esc(loginName)}"></div>
<div class="field"><label>${esc(t('E-mailadres'))}${byLogin ? ` <span class="muted">${esc(t('(mag leeg)'))}</span>` : ''}</label><input id="memberEmail" type="email" autocapitalize="none" spellcheck="false" autocomplete="off" value="${esc(byLogin ? '' : x.email || '')}"><small class="muted">${esc(t('Met een inlognaam en een e-mailadres kan de medewerker met allebei inloggen.'))}</small></div>
<div class="field"><label>${esc(t('Nieuw wachtwoord'))} <span class="muted">${esc(t('(mag leeg)'))}</span></label><input id="memberPassword" type="text" autocomplete="new-password" spellcheck="false"><small class="muted">${esc(t('Het huidige wachtwoord kan niemand zien, ook Savour niet. Vul een nieuw in om het te veranderen (minstens 8 tekens).'))}</small></div>
<div class="actions"><button type="submit" class="btn gold" id="memberSubmit">${esc(t('Opslaan'))}</button><button type="button" class="btn" onclick="closeMemberForm()">${esc(t('Annuleren'))}</button></div></form>`;
  modal.classList.add('open');
  setTimeout(() => $('memberLogin')?.focus(), 30);
}

async function submitMemberLogin(mapId, userId) {
  const m = findSharedMap(mapId);
  const x = m?.members?.find(p => String(p.userId) === String(userId));
  if (!m || !x) return;
  const byLogin = isLoginNameEmail(x.email);
  const currentLogin = memberLoginName(x);
  const login = ($('memberLogin')?.value || '').trim().toLowerCase();
  const name = $('memberName').value.trim();
  const password = $('memberPassword').value;
  const email = ($('memberEmail')?.value || '').trim().toLowerCase();
  const changedEmail = !!email && email !== (byLogin ? '' : String(x.email || '').toLowerCase());
  const changedLogin = !!login && login !== currentLogin;
  const changedName = !!name && name !== (x.name || '');
  if (changedEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return toast(t('Ongeldig e-mailadres.'));
  if ((login || (byLogin && !changedEmail)) && !/^[a-z0-9][a-z0-9._-]{1,38}[a-z0-9]$/.test(login))
    return toast(t('Kies een inlognaam van 3 tot 40 tekens: letters, cijfers, punt of streepje.'));
  if (password && password.length < 8) return toast(t('Kies een wachtwoord van minstens 8 tekens.'));
  if (!changedEmail && !changedLogin && !changedName && !password) return closeMemberForm();
  const btn = $('memberSubmit');
  btn.disabled = true;
  try {
    await proApi('/api/team-invite', {
      action: 'inlog',
      map_id: mapId,
      user_id: userId,
      login: changedLogin ? login : '',
      ...(changedEmail ? { email } : {}),
      ...(changedName ? { name } : {}),
      password
    });
    closeMemberForm();
    await loadDatabaseState();
    renderShared(mapId);
    const finalEmail = changedEmail ? email : byLogin ? '' : x.email;
    const finalLogin = login || currentLogin;
    const loginLine = [
      finalLogin && `${t('Inlognaam')}: ${finalLogin}`,
      finalEmail && `${t('E-mailadres')}: ${finalEmail}`
    ]
      .filter(Boolean)
      .join('\n');
    await askConfirm(
      `${t('Gegevens bewaard')}\n\n${loginLine}${password ? `\n${t('Wachtwoord')}: ${password}` : ''}\n\n${t('Geef dit door aan de medewerker.')}`,
      { confirmLabel: t('Klaar') }
    );
  } catch (e) {
    toast(e.message);
  } finally {
    btn.disabled = false;
  }
}

// De inlognaam van een medewerker: uit het interne adres, of de gekoppelde inlognaam bij een eigen e-mailadres
// (app_metadata.login_name, via get_my_shared_map_members).
function memberLoginName(x) {
  return isLoginNameEmail(x?.email) ? memberLoginLabel(x.email) : x?.loginName || '';
}

// Inlognaam in plaats van het interne adres (lisa.ijsboerinneke@medewerker.savour.page → lisa.ijsboerinneke).
function memberLoginLabel(email) {
  const e = String(email || '');
  return isLoginNameEmail(e) ? e.split('@')[0] : e;
}

// role: 'editor' (sous-chef), 'viewer' (kok, met eigen bibliotheek) of 'werkvloer' (alleen het keukenteam).
async function changeMemberRole(id, index, role) {
  const m = findSharedMap(id);
  if (!m || !canManageShared(m) || !['editor', 'viewer', 'werkvloer'].includes(role)) return;
  const member = m.members[index];
  if (!member?.userId || String(member.userId) === String(m.ownerId)) return;
  const werkvloer = role === 'werkvloer';
  if (werkvloer && !member.werkvloer && !hasBusinessYear()) {
    toast(t('Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk 5, 10 of 25.'));
    renderShared(id);
    return;
  }
  // Werkvloer neemt een plek in; wie al Pro heeft via zijn e-mailadres niet opnieuw.
  const b = teamBrigade(m);
  if (
    werkvloer &&
    !member.werkvloer &&
    b?.linked &&
    !b.pro.has(String(member.email || '').toLowerCase()) &&
    b.used >= b.seats
  ) {
    toast(t('Alle Pro-plekken zijn bezet. Geef eerst een plek vrij.'));
    renderShared(id);
    return;
  }
  if (demoMode) {
    member.role = werkvloer ? 'viewer' : role;
    member.werkvloer = werkvloer;
    toast('Rechten aangepast');
    return;
  }
  const update = q => q.eq('shared_map_id', id).eq('user_id', member.userId);
  let { error } = await update(
    supabaseClient.from('shared_map_members').update({ role: werkvloer ? 'viewer' : role, werkvloer })
  );
  // Zonder supabase/2026-12-05-werkvloer.sql bestaat de kolom werkvloer nog niet.
  if (error && !werkvloer && /werkvloer/.test(error.message || ''))
    ({ error } = await update(supabaseClient.from('shared_map_members').update({ role })));
  if (error) {
    console.error(error);
    if (/team_full/.test(error.message || '')) {
      toast(t('Alle Pro-plekken zijn bezet. Geef eerst een plek vrij.'));
      return renderShared(id);
    }
    toast('Rechten konden niet worden aangepast');
    return;
  }
  // Werkvloer telt mee als plek: ook de telling uit de database opnieuw ophalen.
  await Promise.all([loadDatabaseState(), loadPlanState()]);
  if ($('sharedMapManage')?.classList.contains('active')) renderSharedMapManage(id);
  else renderShared(id);
  toast('Rechten aangepast');
}

// ---- Lid worden via een uitnodigingslink (/join/<sleutel>) ----
// De sleutel wordt bewaard tot de gebruiker is ingelogd. Dat kan ook na het aanmaken en bevestigen van een
// nieuw account in een ander tabblad; daarom localStorage, en hooguit 7 dagen geldig.
const PENDING_INVITE_KEY = 'savour_pending_invite';

function rememberInvite(key) {
  try {
    localStorage.setItem(PENDING_INVITE_KEY, JSON.stringify({ key, at: Date.now() }));
  } catch (e) {}
}

function takePendingInvite() {
  try {
    const saved = JSON.parse(localStorage.getItem(PENDING_INVITE_KEY) || 'null');
    localStorage.removeItem(PENDING_INVITE_KEY);
    if (saved?.key && Date.now() - Number(saved.at || 0) < 7 * 24 * 60 * 60 * 1000) return String(saved.key);
  } catch (e) {}
  return '';
}

// Voegt de ingelogde gebruiker toe aan het keukenteam uit de bewaarde uitnodiging (als viewer).
async function acceptPendingInvite() {
  const key = takePendingInvite();
  if (!key || demoMode || !currentUser) return false;
  const { data, error } = await supabaseClient.rpc('join_shared_map', { _public_key: key });
  if (location.pathname.startsWith('/join/')) history.replaceState(null, '', '/');
  if (error || !data?.id) {
    console.error('Lid worden mislukt:', error);
    toast('Je kon niet aan het keukenteam worden toegevoegd. Vraag een nieuwe uitnodigingslink.');
    return false;
  }
  await loadDatabaseState();
  await openShared(data.id);
  const m = findSharedMap(data.id);
  toast(
    m && isSharedMapOwner(m)
      ? 'Dit is je eigen keukenteam.'
      : `Je bent lid van ${data.name}. De eigenaar bepaalt of je ook recepten mag toevoegen.`
  );
  return true;
}

// ---- Leden beheren ----

async function removeSharedMember(mapId, userId) {
  const m = findSharedMap(mapId);
  if (!m || !isSharedMapOwner(m) || String(userId) === String(m.ownerId)) return;
  const member = m.members.find(x => String(x.userId) === String(userId));
  if (
    !(await askConfirm(
      `${member?.name || 'Dit lid'} verwijderen uit het team van “${m.name}”?\n\nDe recepten die in het keukenteam staan, blijven van het keukenteam.`
    ))
  )
    return;
  if (demoMode) {
    m.members = m.members.filter(x => String(x.userId) !== String(userId));
    renderSharedMapManage(mapId);
    return;
  }
  const { error } = await supabaseClient
    .from('shared_map_members')
    .delete()
    .eq('shared_map_id', mapId)
    .eq('user_id', userId);
  if (error) {
    console.error(error);
    toast('Lid kon niet worden verwijderd');
    return;
  }
  // Had diegene een Pro-plek via het team, dan komt die vrij.
  const b = teamBrigade(m);
  if (b?.linked && member?.email && b.pro.has(member.email.toLowerCase()))
    await supabaseClient.rpc('savour_team_remove_member', { _email: member.email });
  await loadPlanState();
  await loadDatabaseState();
  if ($('sharedMapManage')?.classList.contains('active')) renderSharedMapManage(mapId);
  else renderShared(mapId);
  toast('Verwijderd uit het team');
}

async function leaveSharedMap(mapId) {
  const m = findSharedMap(mapId);
  if (!m || !currentUser || isSharedMapOwner(m)) return;
  if (
    !(await askConfirm(
      `Weet je zeker dat je “${m.name}” wilt verlaten?\n\nJe eigen recepten blijven in je bibliotheek.`
    ))
  )
    return;
  if (!demoMode) {
    const { error } = await supabaseClient
      .from('shared_map_members')
      .delete()
      .eq('shared_map_id', mapId)
      .eq('user_id', currentUser.id);
    if (error) {
      console.error(error);
      toast('Je kon het keukenteam niet verlaten');
      return;
    }
    await loadDatabaseState();
  } else sharedMaps = sharedMaps.filter(x => String(x.id) !== String(mapId));
  currentShared = null;
  renderSharedNav();
  go('sharedManage');
  toast('Je hebt het keukenteam verlaten');
}
const SHARED_RIGHTS_TEXT =
  'De eigenaar beheert het keukenteam en het team. Een sous-chef met Savour Pro voegt recepten en mappen toe en bewerkt ze. Een kok bekijkt, print en rekent om. Recepten in het keukenteam blijven van het keukenteam, ook als iemand vertrekt.';

function memberRoleLabel(m, x) {
  if (x.role === 'owner' || String(x.userId) === String(m.ownerId)) return 'Eigenaar';
  if (x.werkvloer) return t('Werkvloer');
  return x.role === 'editor' ? 'Sous-chef' : 'Kok';
}

// Rolkeuze voor één teamlid. Alleen de eigenaar kiest, en de eigenaar zelf heeft geen keuze.
function memberRoleControl(m, x, i) {
  const isMapOwner = x.role === 'owner' || String(x.userId) === String(m.ownerId);
  if (isMapOwner || !canManageShared(m)) return `<span class="member-role">${memberRoleLabel(m, x)}</span>`;
  const now = x.werkvloer ? 'werkvloer' : x.role === 'editor' ? 'editor' : 'viewer';
  const opt = (value, label) => `<option value="${value}" ${now === value ? 'selected' : ''}>${esc(label)}</option>`;
  return `<select title="${esc(t('Werkvloer: ziet alleen de recepten van dit keukenteam, zonder eigen bibliotheek, en kan niets bewerken.'))}" onchange="changeMemberRole('${escJs(m.id)}',${i},this.value)">${opt('editor', 'Sous-chef')}${opt('viewer', 'Kok')}${x.werkvloer || hasBusinessYear() ? opt('werkvloer', t('Werkvloer')) : ''}</select>`;
}
