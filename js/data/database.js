// Laden van de bibliotheek uit Supabase en opbouwen van de sessie na inloggen.

async function ensureProfile(user) {
  if (!user) return;
  currentUser = user;
  const meta = user.user_metadata || {};
  const { data: profile } = await supabaseClient.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (!profile) {
    const name = (meta.name || '').trim() || '';
    // Alleen toevoegen als het profiel er echt nog niet is: mislukte de controle hierboven (verbinding, twee tabbladen
    // tegelijk), dan bestaat het misschien al en mag er niets worden overschreven.
    const { error } = await supabaseClient
      .from('profiles')
      .upsert({ id: user.id, email: user.email || '', name }, { onConflict: 'id', ignoreDuplicates: true });
    if (error) console.error('Profiel kon niet worden aangemaakt:', error);
    // Apart, zodat een profiel ook wordt aangemaakt als de kolom organization nog niet bestaat.
    if (meta.organization)
      await supabaseClient.from('profiles').update({ organization: meta.organization }).eq('id', user.id);
    // Nieuw account: start met de standaardcategorieën (alleen als er nog geen enkele categorie is).
    try {
      const { data: cats, error: catError } = await loadCategoryRows();
      if (!catError && !(cats || []).length) await addDefaultCategories([]);
    } catch (e) {
      console.error('Standaardcategorieën konden niet worden toegevoegd:', e);
    }
  }
  // Land voor het vlaggetje in /admin (geschat uit de tijdzone, js/country.js). Alleen bijwerken als het anders
  // is; zonder de kolom country (supabase/2026-10-27-land.sql) gebeurt er niets.
  const country = window.savourCountry ? window.savourCountry() : null;
  if (country && (!profile || ('country' in profile && profile.country !== country)))
    await supabaseClient.from('profiles').update({ country }).eq('id', user.id);
  // Nieuwe accounts starten leeg. A–Z is een filterfunctie, geen fysieke map.
  // Bestaande oude A t/m Z-mappen blijven in de database staan maar worden in de UI verborgen.
}

async function migrateLegacySharedMaps() {
  if (!currentUser) return;
  let legacy = [];
  try {
    legacy = JSON.parse(localStorage.getItem('receptenapp_sharedmaps') || '[]');
  } catch (e) {
    legacy = [];
  }
  if (!Array.isArray(legacy) || !legacy.length) return;
  const { data: existing } = await supabaseClient.from('shared_maps').select('id,name').eq('owner_id', currentUser.id);
  const existingNames = new Set((existing || []).map(x => x.name));
  const { data: dbRecipes } = await supabaseClient.from('recipes').select('id,title').eq('user_id', currentUser.id);
  const byTitle = new Map((dbRecipes || []).map(r => [r.title.toLowerCase(), r.id]));
  for (const lm of legacy) {
    if (!lm?.name || existingNames.has(lm.name)) continue;
    const { data: m, error } = await supabaseClient
      .from('shared_maps')
      .insert({ owner_id: currentUser.id, name: lm.name, photo_url: lm.photo || null })
      .select('id')
      .single();
    if (error || !m) continue;
    await supabaseClient
      .from('shared_map_members')
      .insert({ shared_map_id: m.id, user_id: currentUser.id, role: 'owner' });
    const oldIds = Array.isArray(lm.recipeIds) ? lm.recipeIds : [];
    const mapped = [];
    for (const oldId of oldIds) {
      const rid = byTitle.get(String(oldId).toLowerCase());
      if (rid) mapped.push(rid);
    }
    if (mapped.length)
      await supabaseClient.from('shared_map_recipes').upsert(
        mapped.map(recipe_id => ({ shared_map_id: m.id, recipe_id })),
        { onConflict: 'shared_map_id,recipe_id' }
      );
    for (const lf of lm.folders || []) {
      if (!lf?.name || (lf.system && lf.name === 'A t/m Z')) continue;
      const { data: sf } = await supabaseClient
        .from('shared_folders')
        .insert({ shared_map_id: m.id, name: lf.name })
        .select('id')
        .single();
      if (!sf) continue;
      const ids = (lf.recipeIds || []).map(oldId => byTitle.get(String(oldId).toLowerCase())).filter(Boolean);
      if (ids.length)
        await supabaseClient.from('shared_folder_recipes').upsert(
          ids.map(recipe_id => ({ shared_folder_id: sf.id, recipe_id })),
          { onConflict: 'shared_folder_id,recipe_id' }
        );
    }
    existingNames.add(lm.name);
  }
  localStorage.removeItem('receptenapp_sharedmaps');
}

// Mappen in keukenteams, met volgorde en archief (supabase/2026-10-25-mappen-beheren.sql). Zonder die SQL
// zoals voorheen: dan kunnen ze nog niet worden geordend of gearchiveerd.
async function selectSharedFolders() {
  const res = await selectAllRows('shared_folders', 'id,shared_map_id,name,position,archived');
  sharedFoldersManageable = !res.error;
  return res.error ? selectAllRows('shared_folders', 'id,shared_map_id,name') : res;
}

async function selectAllRows(table, select = '*', build = q => q, pageSize = 1000) {
  let all = [];
  for (let offset = 0; ; offset += pageSize) {
    let q = supabaseClient.from(table).select(select);
    q = build(q);
    const { data, error } = await q.range(offset, offset + pageSize - 1);
    if (error) return { data: all, error };
    const rows = data || [];
    all.push(...rows);
    if (rows.length < pageSize) break;
  }
  return { data: all, error: null };
}

// Categorieën met trefwoorden. Is supabase/2026-10-21-categorie-trefwoorden.sql nog niet uitgevoerd,
// dan bestaat de kolom keywords niet: dan laden we alleen de namen, zodat de app gewoon blijft werken.
let categoryKeywordsAvailable = true;
async function loadCategoryRows() {
  const byUser = q => q.eq('user_id', currentUser.id).order('name');
  const res = await selectAllRows('categories', 'id,name,keywords', byUser);
  categoryKeywordsAvailable = !res.error;
  return res.error ? selectAllRows('categories', 'id,name', byUser) : res;
}

// Taal van de gebruiker in het profiel (profiles.language), voor de herinneringsmail (api/_lib/onderhoud.js).
// De kolom komt uit hetzelfde SQL-bestand als de concepten; zonder die SQL doen we niets.
let profileLanguage = null;
function saveProfileLanguage() {
  if (!currentUser || demoMode || !conceptsAvailable || profileLanguage === currentLanguage) return;
  profileLanguage = currentLanguage;
  supabaseClient
    .from('profiles')
    .update({ language: currentLanguage })
    .eq('id', currentUser.id)
    .then(({ error }) => error && console.warn('Taal bewaren mislukt', error.message));
}

// Eigen recepten, met de status (concept) als de kolom al bestaat; zonder de SQL zoals vroeger.
async function loadOwnRecipeRows() {
  const cols =
    'id,title,description,yield_text,ingredients,steps,photo_url,category_id,created_at,updated_at,notes,ingredient_links';
  const own = q => q.eq('user_id', currentUser.id).is('team_id', null).order('title', { ascending: true });
  // Met de extra categorieën als die kolom er al is (supabase/2026-12-08-eigen-recept-meer-categorieen.sql).
  const withExtra = await selectAllRows('recipes', cols + ',status,extra_category_ids', own);
  ownCategoryListReady = !withExtra.error;
  if (!withExtra.error) {
    conceptsAvailable = true;
    return withExtra;
  }
  const res = await selectAllRows('recipes', cols + ',status', own);
  if (!res.error) {
    conceptsAvailable = true;
    return res;
  }
  if (!/status/.test(res.error.message || '')) return res;
  conceptsAvailable = false;
  return selectAllRows('recipes', cols, own);
}

// Laadt de volledige bibliotheek van de ingelogde gebruiker: recepten, categorieën, mappen, favorieten,
// profiel en keukenteams.
async function loadDatabaseState() {
  if (!currentUser) throw new Error('Geen ingelogde gebruiker');
  const [recipesRes, categoriesRes, foldersRes, folderRecipesRes, favoritesRes, profileRes] = await Promise.all([
    // Alleen je eigen recepten; recepten van een keukenteam (team_id) komen via loadSharedRecipes.
    loadOwnRecipeRows(),
    loadCategoryRows(),
    selectAllRows('folders', 'id,name', q => q.eq('user_id', currentUser.id).order('name')),
    selectAllRows('folder_recipes', 'folder_id,recipe_id'),
    selectAllRows('favorites', 'recipe_id', q => q.eq('user_id', currentUser.id)),
    supabaseClient.from('profiles').select('*').eq('id', currentUser.id).maybeSingle()
  ]);
  const coreErr =
    recipesRes.error ||
    categoriesRes.error ||
    foldersRes.error ||
    folderRecipesRes.error ||
    favoritesRes.error ||
    profileRes.error;
  if (coreErr) {
    console.error('Savour core database load error:', coreErr);
    throw coreErr;
  }
  const rs = recipesRes.data || [],
    cs = categoriesRes.data || [],
    fs = foldersRes.data || [],
    fr = folderRecipesRes.data || [],
    favs = favoritesRes.data || [],
    prof = profileRes.data;
  categories = cs.map(c => c.name);
  categoryKeywords = Object.fromEntries(cs.map(c => [c.name, Array.isArray(c.keywords) ? c.keywords : []]));
  const catMap = Object.fromEntries(cs.map(c => [c.id, c.name]));
  recipes = rs.map(r => ({
    id: r.id,
    title: r.title,
    description: r.description || '',
    yield: r.yield_text || '',
    ingredients: Array.isArray(r.ingredients) ? r.ingredients : [],
    steps: Array.isArray(r.steps) ? r.steps : [],
    category: catMap[r.category_id] || 'Eigen recepten',
    categoryId: r.category_id || null,
    // Ook in: de andere eigen categorieën (namen; verwijderde categorieën vallen weg). Zie recipeOwnCats.
    extraCategories: [
      ...new Set(
        (Array.isArray(r.extra_category_ids) ? r.extra_category_ids : []).map(id => catMap[id]).filter(Boolean)
      )
    ].filter(n => n !== catMap[r.category_id]),
    photo: r.photo_url || '',
    createdAt: r.created_at || '',
    updatedAt: r.updated_at || '',
    notes: r.notes || '',
    links: r.ingredient_links || {},
    // Gelezen door de lezer of de AI, nog niet goedgekeurd (import.js, storeBatchAsConcepts).
    concept: r.status === 'concept',
    dbId: r.id
  }));
  const seenFolderNames = new Set();
  folders = fs
    .filter(f => f.name !== 'A t/m Z')
    .filter(f => {
      if (seenFolderNames.has(f.name)) return false;
      seenFolderNames.add(f.name);
      return true;
    })
    .map(f => ({
      id: f.id,
      name: f.name,
      recipeIds: fr.filter(x => x.folder_id === f.id && recipes.some(r => r.id === x.recipe_id)).map(x => x.recipe_id),
      system: false
    }));
  favorites = favs.map(x => x.recipe_id);
  if (prof) {
    account = {
      ...account,
      name: prof.name || '',
      organization: prof.organization || '',
      email: prof.email || currentUser.email || '',
      photo: prof.avatar_url || '',
      // Help de Savour-lezer verbeteren (reader-learning.js): standaard aan, uit te zetten bij Instellingen.
      helpReader: prof.help_reader !== false,
      // Eigen batchknoppen (Instellingen → Weergave, Pro): ["2×", "4 kg"]. Leeg = de standaardknoppen.
      batches: Array.isArray(prof.batch_sizes) ? prof.batch_sizes : null
    };
    applyTheme(prof.theme || currentTheme());
    profileLanguage = prof.language || null;
    saveProfileLanguage();
  }
  try {
    await loadSharedMapsState();
  } catch (e) {
    console.error('Savour shared-map load warning:', e);
    sharedMaps = [];
    sharedRecipes = [];
    toast(t('Keukenteams konden niet worden geladen.'));
  }
  renderCategoryNav();
  renderSharedNav();
  renderNotifications();
  // Verzoeken om een gedeeld recept over te nemen (js/features/recipe-copy.js); los, zodat het laden niet wacht.
  loadCopyRequests();
  return true;
}

window.showDatabaseError = function showDatabaseError(error) {
  console.error('Savour database error:', error);
  try {
    if ($('landingView')) $('landingView').style.display = 'none';
    if ($('publicInfoShell')) $('publicInfoShell').style.display = 'none';
    if ($('publicRecipeShell')) $('publicRecipeShell').style.display = 'none';
    if ($('publicInviteShell')) $('publicInviteShell').style.display = 'none';
    if ($('appShell')) $('appShell').style.display = 'grid';
    if ($('appShell')) $('appShell').classList.remove('public-info-mode');
    activateView('recipes');
    if ($('recipeGrid')) {
      $('recipeGrid').innerHTML =
        `<div class=\"empty\" style=\"grid-column:1/-1\"><strong>Je bent ingelogd, maar je recepten konden niet worden geladen.</strong><br><span class=\"muted\">Controleer de verbinding met je receptenbibliotheek en probeer het opnieuw.</span><br><button class=\"btn\" style=\"margin-top:14px\" onclick=\"retryDatabaseSession()\">Opnieuw proberen</button></div>`;
    }
  } catch (uiError) {
    console.error('Savour database error UI failed:', uiError);
  }
};

async function startDatabaseSession(user) {
  if (sessionStartPromise) return sessionStartPromise;
  sessionStartPromise = (async () => {
    currentUser = user;
    demoMode = false;
    recipes = [];
    folders = [];
    favorites = [];
    sharedMaps = [];
    sharedRecipes = [];
    categories = [];
    account = {
      name: user?.user_metadata?.name || '',
      organization: user?.user_metadata?.organization || '',
      email: user?.email || '',
      password: '',
      photo: ''
    };
    try {
      await ensureProfile(user);
      await migrateLegacySharedMaps();
      // Tegelijk in plaats van na elkaar: recepten, abonnement, originelen en ingrediënten hangen niet van elkaar af.
      await Promise.all([loadDatabaseState(), loadPlanState(), loadRecipeSourceIds(), loadProducts()]);
      // Wat Savour zeker weet, koppelt het vanzelf aan de allergenen (js/features/product-review.js).
      setTimeout(() => autoLinkQuietly('own'), 2500);
      saveOfflineSnapshot();
      renderProNav();
      renderAdminNav();
      // Na abonnement en bibliotheek: de proefperiode kan nu ook een melding geven.
      renderNotifications();
      // Eerst eventueel het welkom van het team, daarna (bij een lege bibliotheek) het algemene welkom.
      greetTeamMember()
        .then(claimReferral)
        .then(greetReferralRewards)
        .then(() => setTimeout(welcomeNewUser, 600));
      if (window.__proRoute) openPublicInfo('pro');
      else if (window.__infoRoute) openPublicInfo(window.__infoRoute);
      // Vernieuwd: hetzelfde scherm als ervoor (Foodcost, een menu, een mep-lijst, ...), anders Alle recepten.
      else restoreReloadedView();
      // Vernieuwd of een link naar een recept (/?recept=<id>): dat recept weer openen.
      const params = new URLSearchParams(location.search);
      const recept = params.get('recept');
      if (recept && findRecipe(recept) && !($('detail')?.classList.contains('active') && String(currentId) === recept))
        openRecipe(recept);
      // Uit de herinneringsmail (api/_lib/mail.js, reminderMail): meteen de concepten, of meteen importeren.
      if (params.has('concepten') || params.has('toevoegen')) {
        history.replaceState(null, '', location.pathname);
        if (params.has('concepten')) showConcepts(true);
        else {
          go('import');
          showImportPanel();
        }
      }
      setTimeout(() => offerCategoryTranslation(), 1500);
      if (window.__teamRoute) {
        window.__teamRoute = false;
        history.replaceState(null, '', location.pathname);
        openTeamNav();
      }
      refreshSidebar();
      updateProfileHeader();
      // De bibliotheek staat klaar: meteen tonen. Uitnodigingen, de terugkeer van Stripe en de rest hieronder lopen
      // daarna; anders blijft het laadscherm staan tot alles klaar is (2026-12-07, merkbaar trager met veel recepten).
      document.body.classList.remove('auth-restoring', 'auth-booting');
      // Kwam de gebruiker binnen via een gedeelde receptlink (/r/...)? Dan dat recept openen (alleen-lezen).
      if (window.__publicRecipeRoute) await openLinkRecipe(window.__publicRecipeRoute);
      // Kwam de gebruiker binnen via een uitnodigingslink? Dan nu lid worden en de map openen.
      await acceptPendingInvite();
      // Terug van Stripe, of koos de gebruiker Pro vóór het aanmaken van een account?
      await handleProReturn();
      await resumeProIntent();
      touchAccountActivity(true, true);
      sendAccountSource();
      askSignupSource();
      refreshCommunityUnread();
      // Een persoonlijk bericht van Savour (personal_notices)? Eén keer als venster.
      setTimeout(() => offerPersonalNotice().catch(e => console.warn('Persoonlijke melding', e)), 1500);
      // Recepten die de AI al las maar die nooit zijn opgeslagen (venster dicht tijdens importeren)? Aanbieden.
      setTimeout(() => offerPendingAiImports().catch(e => console.warn('Openstaande imports', e)), 2500);
      // Recepten met opmaakresten van een import? Eén keer vragen of Savour ze mag opschonen.
      setTimeout(() => offerRecipeTidy().catch(e => console.warn('Recepten opschonen', e)), 6000);
      return true;
    } catch (error) {
      console.error('Savour sessie kon niet worden opgebouwd:', error);
      // Geen verbinding (bijv. wifi weg in de keuken)? Dan de bewaarde bibliotheek van dit toestel openen.
      if (looksOffline(error) && (await startOfflineSession(user?.id))) return true;
      window.showDatabaseError(error);
      return false;
    }
  })().finally(() => {
    sessionStartPromise = null;
  });
  return sessionStartPromise;
}

async function retryDatabaseSession() {
  if (!currentUser) return;
  const ok = await startDatabaseSession(currentUser);
  if (ok) toast(t('Bibliotheek geladen'));
}

// Uitnodigingscodes (public_key) van de eigen keukenteams: { mapId: code }. Leden krijgen ze niet te zien
// (supabase/2026-10-27-uitnodigen-alleen-eigenaar.sql). Bestaat die functie nog niet, dan rechtstreeks uit de tabel.
async function loadMySharedMapKeys() {
  if (!currentUser || demoMode) return {};
  let { data, error } = await supabaseClient.rpc('savour_my_shared_map_keys');
  if (error)
    ({ data } = await supabaseClient.from('shared_maps').select('id,public_key').eq('owner_id', currentUser.id));
  return Object.fromEntries((data || []).map(r => [r.id, r.public_key]));
}

// Laadt de keukenteams waar de gebruiker eigenaar of lid van is, met submappen, leden (met naam)
// en de recepten die teamleden erin hebben gezet.
async function loadSharedMapsState() {
  const [smsRes, smrRes, smfRes, smfrRes, smmRes, keys, setRes, floorRes] = await Promise.all([
    selectAllRows('shared_maps', 'id,owner_id,name,photo_url,created_at', q => q.order('name')),
    selectAllRows('shared_map_recipes', 'shared_map_id,recipe_id'),
    selectSharedFolders(),
    selectAllRows('shared_folder_recipes', 'shared_folder_id,recipe_id'),
    selectAllRows('shared_map_members', 'shared_map_id,user_id,role,created_at'),
    loadMySharedMapKeys(),
    // Teaminstellingen en werkvloer per lid (supabase/2026-12-05-werkvloer.sql). Zonder die SQL: standaard.
    selectAllRows('shared_maps', 'id,settings'),
    selectAllRows('shared_map_members', 'shared_map_id,user_id,werkvloer')
  ]);
  const settingsOf = new Map((setRes.error ? [] : setRes.data || []).map(x => [x.id, x.settings || {}]));
  const floorRows = floorRes.error ? [] : floorRes.data || [];
  const onFloor = (mapId, userId) =>
    floorRows.some(x => x.shared_map_id === mapId && x.user_id === userId && x.werkvloer);
  const loadError = smsRes.error || smrRes.error || smfRes.error || smfrRes.error || smmRes.error;
  if (loadError) throw loadError;
  const sms = smsRes.data || [],
    smr = smrRes.data || [],
    smf = smfRes.data || [],
    smfr = smfrRes.data || [];
  let memberRows = smmRes.data || [];

  // Eigenaars horen zelf ook als lid in de ledentabel te staan; herstel dat waar het ontbreekt.
  const missingOwner = sms.filter(
    m =>
      m.owner_id === currentUser.id && !memberRows.some(x => x.shared_map_id === m.id && x.user_id === currentUser.id)
  );
  for (const map of missingOwner) {
    const { error } = await supabaseClient
      .from('shared_map_members')
      .upsert(
        { shared_map_id: map.id, user_id: currentUser.id, role: 'owner' },
        { onConflict: 'shared_map_id,user_id' }
      );
    if (error) console.warn('Eigenaar kon niet als lid worden hersteld:', error);
    else memberRows = [...memberRows, { shared_map_id: map.id, user_id: currentUser.id, role: 'owner' }];
  }

  // Volledige ledenlijst met namen (een gewoon lid ziet via de tabel alleen zichzelf).
  const { data: namedMembers, error: membersError } = await supabaseClient.rpc('get_my_shared_map_members');
  if (membersError) console.warn('Ledenlijst met namen niet beschikbaar:', membersError);
  const allMembers = membersError ? memberRows : namedMembers || [];

  const visibleMaps = sms.filter(
    m => m.owner_id === currentUser.id || memberRows.some(x => x.shared_map_id === m.id && x.user_id === currentUser.id)
  );
  // Op slot als de eigenaar geen Pro heeft (supabase/2026-11-01-keukenteam-alleen-met-pro.sql); zonder die SQL alles open.
  const { data: teamStatus } = await supabaseClient.rpc('savour_team_status');
  const statusOf = new Map((teamStatus || []).map(s => [s.id, s]));
  sharedMaps = visibleMaps.map(m => {
    const status = statusOf.get(m.id);
    const locked = !!status?.locked;
    const members = allMembers
      .filter(x => x.shared_map_id === m.id)
      .map(x => ({
        name: x.user_id === currentUser.id ? 'Jij' : x.name || 'Teamlid',
        email: x.email || '',
        loginName: x.login_name || '',
        role: x.user_id === m.owner_id ? 'owner' : x.role,
        account: true,
        userId: x.user_id,
        werkvloer: onFloor(m.id, x.user_id)
      }))
      // Eigenaar bovenaan, daarna op naam.
      .sort((a, b) => (a.role === 'owner' ? -1 : b.role === 'owner' ? 1 : a.name.localeCompare(b.name, 'nl')));
    if (!members.some(x => x.userId === currentUser.id))
      members.unshift({
        name: 'Jij',
        email: currentUser.email || '',
        role: m.owner_id === currentUser.id ? 'owner' : 'viewer',
        account: true,
        userId: currentUser.id
      });
    return {
      id: m.id,
      name: m.name,
      locked,
      trialEnd: status?.trial_end ? new Date(status.trial_end) : null,
      recipeIds: locked ? [] : smr.filter(x => x.shared_map_id === m.id).map(x => x.recipe_id),
      folders: smf
        .filter(x => !locked && x.shared_map_id === m.id && x.name !== 'A t/m Z')
        .map(f => ({
          id: f.id,
          name: f.name,
          position: f.position ?? null,
          archived: !!f.archived,
          recipeIds: smfr.filter(x => x.shared_folder_id === f.id).map(x => x.recipe_id),
          system: false
        }))
        // In de gekozen volgorde; mappen zonder plek (nieuw) achteraan op naam.
        .sort((a, b) => (a.position ?? 1e9) - (b.position ?? 1e9) || a.name.localeCompare(b.name, 'nl')),
      photo: m.photo_url || '',
      members,
      publicKey: keys[m.id] || '',
      ownerId: m.owner_id,
      settings: settingsOf.get(m.id) || {},
      // Niet kunnen lezen (bv. geen leesrecht op de kolom): dan ook niet bewaren, anders wist één instelling de rest.
      settingsLoaded: !setRes.error,
      // Werkvloer: jij ziet in dit keukenteam alleen bekijken, omrekenen, printen en delen.
      werkvloer: m.owner_id !== currentUser.id && onFloor(m.id, currentUser.id),
      // Wanneer jij lid werd (voor de melding "Je bent toegevoegd aan …", js/features/notifications.js).
      joinedAt: memberRows.find(x => x.shared_map_id === m.id && x.user_id === currentUser.id)?.created_at || null
    };
  });
  await loadSharedRecipes();
}

// Haalt de recepten van je keukenteams op (en, in oude keukenteams, die van collega's).
async function loadSharedRecipes() {
  const own = new Set(recipes.map(r => String(r.id)));
  const ids = [
    ...new Set(sharedMaps.flatMap(m => [...m.recipeIds, ...m.folders.flatMap(f => f.recipeIds)]).map(String))
  ].filter(id => !own.has(id));
  const rows = [];
  // updated_by, notes en ingredient_links bestaan pas na supabase/2026-10-29-net-bijgewerkt.sql en
  // supabase/2026-11-01-notities-koppelingen.sql; zonder kan het ook.
  let cols =
    'id,user_id,team_id,created_by,title,description,yield_text,ingredients,steps,photo_url,created_at,updated_at';
  let withEditor = true;
  // team_category bestaat pas na supabase/2026-12-06-keukenteam-categorieen.sql, team_categories (meer
  // categorieën per recept) pas na supabase/2026-12-07-teamrecept-meer-categorieen.sql.
  let withTeamCat = true;
  let withTeamCats = true;
  let withSource = true;
  for (let i = 0; i < ids.length; i += 100) {
    const teamCols = () => (withTeamCat ? ',team_category' + (withTeamCats ? ',team_categories' : '') : '');
    let { data, error } = await supabaseClient
      .from('recipes')
      .select(
        (withEditor ? cols + ',updated_by,notes,ingredient_links' : cols) +
          teamCols() +
          (withSource ? ',source_recipe_id' : '')
      )
      .in('id', ids.slice(i, i + 100));
    // source_recipe_id bestaat pas na supabase/2026-12-14-keukenteam-gekoppeld.sql.
    if (error && withSource && /source_recipe_id/.test(error.message || '')) {
      withSource = false;
      ({ data, error } = await supabaseClient
        .from('recipes')
        .select((withEditor ? cols + ',updated_by,notes,ingredient_links' : cols) + teamCols())
        .in('id', ids.slice(i, i + 100)));
    }
    if (error && withTeamCats && /team_categories/.test(error.message || '')) {
      withTeamCats = false;
      ({ data, error } = await supabaseClient
        .from('recipes')
        .select((withEditor ? cols + ',updated_by,notes,ingredient_links' : cols) + teamCols())
        .in('id', ids.slice(i, i + 100)));
    }
    if (error && withTeamCat && /team_category/.test(error.message || '')) {
      withTeamCat = false;
      ({ data, error } = await supabaseClient
        .from('recipes')
        .select(withEditor ? cols + ',updated_by,notes,ingredient_links' : cols)
        .in('id', ids.slice(i, i + 100)));
    }
    if (error && withEditor && /updated_by|notes|ingredient_links/.test(error.message || '')) {
      withEditor = false;
      ({ data, error } = await supabaseClient
        .from('recipes')
        .select(cols)
        .in('id', ids.slice(i, i + 100)));
    }
    if (error) {
      console.warn('Gedeelde recepten konden niet worden geladen:', error);
      break;
    }
    rows.push(...(data || []));
  }
  teamCategoryListReady = withTeamCat && withTeamCats;
  const authorName = userId => {
    if (String(userId) === String(currentUser?.id)) return account?.name || 'Jij';
    for (const m of sharedMaps) {
      const member = m.members.find(x => String(x.userId) === String(userId));
      if (member && member.name !== 'Jij') return member.name;
    }
    return 'Teamlid';
  };
  sharedRecipes = rows.map(r => ({
    id: r.id,
    title: r.title,
    description: r.description || '',
    yield: r.yield_text || '',
    ingredients: Array.isArray(r.ingredients) ? r.ingredients : [],
    steps: Array.isArray(r.steps) ? r.steps : [],
    // Recept van het keukenteam (blijft van het team) of, in oude keukenteams, van een collega zelf.
    category: r.team_id
      ? sharedMaps.find(m => String(m.id) === String(r.team_id))?.name || 'Keukenteam'
      : 'Gedeeld door ' + authorName(r.user_id),
    addedBy: r.team_id && r.created_by ? authorName(r.created_by) : '',
    updatedBy: r.updated_by ? authorName(r.updated_by) : '',
    createdAt: r.created_at || '',
    updatedAt: r.updated_at || '',
    photo: r.photo_url || '',
    notes: r.notes || '',
    links: r.ingredient_links || {},
    shared: true,
    teamId: r.team_id || null,
    // Het eigen recept waaraan dit teamrecept gekoppeld is (zelfde inhoud, past mee aan).
    sourceId: r.source_recipe_id || null,
    // Categorie binnen het keukenteam (leeg = geen); de teamnaam blijft in category. Een recept kan in meer
    // categorieën staan (teamCategoryList, de eerste is teamCategory); zie recipeTeamCats.
    teamCategory: r.team_category || '',
    // team_category gaat voor: een oudere versie van Savour past alleen die aan.
    teamCategoryList: r.team_category
      ? [
          r.team_category,
          ...(Array.isArray(r.team_categories) ? r.team_categories : []).filter(c => c && c !== r.team_category)
        ]
      : [],
    ownerId: r.user_id
  }));
}
