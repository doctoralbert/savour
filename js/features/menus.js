// Tools → Menu's (2026-12-18): een menu uitwerken zonder prijzen. Menu → gerechten → componenten (recepten en
// losse ingrediënten met de hoeveelheid per bord). Dezelfde gegevens als Foodcost → Menu's en Gerechten
// (cost_menus, cost_menu_items, cost_dishes): daar staan dezelfde menu's met de cijfers erbij.
// Per component een partie (bijv. Garde, Saucier); "MEP-lijsten maken" zet de componenten in één MEP-lijst per
// partie (js/features/mep.js). Savour voegt alleen toe, nooit iets weg.
let menusOpenId = null;

function renderMenus() {
  const host = $('menusBody');
  if (!host) return;
  if (!costData.ready || costData.user !== (currentUser?.id || null)) {
    host.innerHTML = `<p class="muted">${esc(t('Laden…'))}</p>`;
    ensureFoodcost().then(() => document.querySelector('#appShell .view.active')?.id === 'menus' && renderMenus());
    return;
  }
  if (costData.missing || costData.dishesMissing) {
    host.innerHTML = `<p class="muted">${esc(t('De database is nog niet bijgewerkt. Probeer het later nog eens.'))}</p>`;
    return;
  }
  host.innerHTML = menusOpenId ? menusMenuHtml(menusOpenId) : menusListHtml();
  rememberViewState();
}

function menusDishesOf(menuId) {
  return costData.menuItems
    .filter(i => String(i.menu_id) === String(menuId))
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map(i => ({ i, d: i.dish_id ? costDish(i.dish_id) : null }))
    .filter(x => x.d);
}

function menusListHtml() {
  const edit = costCanEdit();
  const menus = costData.menus.filter(m => !m.archived);
  const head = `<div class="kp-section-head"><h3>${esc(t('Menu’s'))}</h3>${edit ? `<div class="kp-head-actions"><button type="button" class="btn btn-sm gold" onclick="menusNewMenu()">${esc(t('Menu maken'))}</button></div>` : ''}</div><p class="muted">${esc(t('Werk je menu uit: de gerechten en per gerecht de componenten. Daaruit maak je je MEP-lijsten per partie, en in Foodcost zie je meteen wat het kost.'))}</p>`;
  const list = menus.length
    ? `<ul class="kp-menus">${menus
        .map(m => {
          const n = menusDishesOf(m.id).length;
          return `<li><button type="button" onclick="menusOpen('${escJs(m.id)}')"><b translate="no">${esc(m.name)}</b><small><span>${esc(t(m.kind === 'arrangement' ? 'Arrangement' : 'Kaart'))}</span> · <span class="kp-n">${n}</span> <span>${esc(t(n === 1 ? 'gerecht' : 'gerechten'))}</span>${m.period ? ` · <span translate="no">${esc(m.period)}</span>` : ''}</small></button></li>`;
        })
        .join('')}</ul>`
    : `<p class="muted">${esc(t('Nog geen menu’s.'))}</p>`;
  return `<section class="kp-section">${head}${list}</section>`;
}

function menusOpen(id) {
  menusOpenId = id ? String(id) : null;
  renderMenus();
  window.scrollTo({ top: 0 });
}

function menusMenuHtml(menuId) {
  const m = costData.menus.find(x => String(x.id) === String(menuId));
  if (!m) {
    menusOpenId = null;
    return menusListHtml();
  }
  const edit = costCanEdit();
  const mid = escJs(m.id);
  const dishes = menusDishesOf(m.id);
  const back = `<button type="button" class="btn-quiet kp-back" onclick="menusOpen(null)">← ${esc(t('Menu’s'))}</button>`;
  const actions = `<div class="kp-head-actions">${edit ? `<button type="button" class="btn btn-sm gold" onclick="menusAddDish('${mid}')">${esc(t('Gerecht toevoegen'))}</button>` : ''}${dishes.length && edit ? `<button type="button" class="btn btn-sm" onclick="menusMakeMep('${mid}')">${esc(t('MEP-lijsten maken'))}</button>` : ''}<button type="button" class="btn btn-sm" onclick="menusToFoodcost('${mid}')">${esc(t('Foodcost bekijken'))}</button></div>`;
  const cards = dishes
    .map(({ i, d }) => {
      const did = escJs(d.id);
      const parts = d.components.length
        ? `<ul class="mn-parts">${d.components
            .map((c, n) => {
              const r = c.recipe_id ? findRecipe(c.recipe_id) : null;
              const text = esc(edit ? fcLineParts(c.line).name : c.line);
              const name = r
                ? `<button type="button" class="btn-quiet mn-recipe" onclick="openRecipe('${escJs(String(r.id))}', 'menus')" translate="no">${text}</button>`
                : `<span class="mn-name" translate="no">${text}</span>`;
              const post = c.post
                ? `<span translate="no">${esc(c.post)}</span>`
                : `<span class="mn-post-none">${esc(t('partie?'))}</span>`;
              return `<li>${edit ? costAmountInput(d.id, n, c.line) : ''}${name}${edit ? `<button type="button" class="mn-post${c.post ? '' : ' is-empty'}" onclick="menusSetPost('${did}', ${n})" title="${esc(t('Partie kiezen'))}">${post}</button><button type="button" class="btn-quiet mn-x" onclick="menusRemovePart('${did}', ${n})" aria-label="${esc(t('Verwijderen'))}">×</button>` : c.post ? `<span class="mn-post">${post}</span>` : ''}</li>`;
            })
            .join('')}</ul>`
        : `<p class="muted mn-empty">${esc(t('Nog geen componenten. Voeg een recept toe (bijvoorbeeld 1 portie beurre blanc) of een ingrediënt (bijvoorbeeld 160 g kabeljauwfilet).'))}</p>`;
      return `<article class="mn-dish"><div class="mn-dish-head"><h3 translate="no">${esc(d.name)}</h3>${edit ? `<button type="button" class="btn-quiet mn-x" onclick="menusRemoveDish('${escJs(String(i.id))}')" aria-label="${esc(t('Uit dit menu halen'))}" title="${esc(t('Uit dit menu halen'))}">×</button>` : ''}</div>${parts}${edit ? `<div class="mn-dish-actions"><button type="button" class="btn btn-sm" onclick="menusAddRecipe('${did}')">${esc(t('Recept toevoegen'))}</button><button type="button" class="btn btn-sm" onclick="menusAddIngredient('${did}')">${esc(t('Ingrediënt toevoegen'))}</button></div>` : ''}</article>`;
    })
    .join('');
  const note = dishes.length
    ? `<p class="kp-note">${esc(t('Geef elk component een partie (de post die het maakt). Met MEP-lijsten maken komt alles in één MEP-lijst per partie; een lijst met dezelfde naam vult Savour aan.'))}</p>`
    : `<p class="muted">${esc(t('Voeg je eerste gerecht toe.'))}</p>`;
  return `${back}<section class="kp-section"><div class="kp-section-head"><h3 translate="no">${esc(m.name)} <small>${esc(t(m.kind === 'arrangement' ? 'Arrangement' : 'Kaart'))}</small></h3>${actions}</div>${note}<div class="mn-dishes">${cards}</div></section>`;
}

async function menusNewMenu() {
  if (!costCanEdit()) return costProNotice();
  const name = await askText(t('Naam van het menu of de kaart'), '');
  if (name === null || !name.trim()) return;
  const kind = await askChoice(t('Wat voor menu?'), [
    { value: 'kaart', label: t('Kaart'), hint: t('Losse gerechten, met menu engineering'), primary: true },
    { value: 'arrangement', label: t('Arrangement'), hint: t('Vaste prijs voor alle gangen samen') }
  ]);
  if (kind == null) return;
  const row = { name: name.trim(), kind };
  if (!demoMode) row.user_id = currentUser.id;
  const saved = await costWrite('cost_menus', row);
  if (!saved) return;
  costData.menus.push(saved);
  menusOpen(saved.id);
}

// Een gerecht in een menu zetten (ook gebruikt door Foodcost → Gerecht maken).
async function menusPutDish(menuId, dishId) {
  const inMenu = costData.menuItems.filter(i => String(i.menu_id) === String(menuId));
  if (inMenu.some(i => String(i.dish_id) === String(dishId))) return true;
  const row = { menu_id: menuId, dish_id: dishId, position: inMenu.length };
  if (!demoMode) row.user_id = currentUser.id;
  const saved = await costWrite('cost_menu_items', row);
  if (!saved) return false;
  costData.menuItems.push(saved);
  return true;
}

async function menusAddDish(menuId) {
  if (!costCanEdit()) return costProNotice();
  const inMenu = new Set(menusDishesOf(menuId).map(x => x.d.id));
  const free = costData.dishes.filter(d => !d.archived && !inMenu.has(d.id));
  let id = 'new';
  if (free.length) {
    id = await askChoice(t('Welk gerecht?'), [
      { value: 'new', label: t('Nieuw gerecht'), primary: true },
      ...free.map(d => ({ value: d.id, label: d.name }))
    ]);
    if (id == null) return;
  }
  if (id === 'new') {
    const name = await askText(t('Naam van het gerecht, zoals op de kaart'), '');
    if (name === null || !name.trim()) return;
    const d = await saveCostDish(
      { id: '', name: name.trim(), components: [], choices: {} },
      { name: name.trim(), components: [] }
    );
    if (!d) return;
    id = d.id;
  }
  if (await menusPutDish(menuId, id)) renderMenus();
}

async function menusRemoveDish(itemId) {
  const it = costData.menuItems.find(i => String(i.id) === String(itemId));
  const d = it ? costDish(it.dish_id) : null;
  if (
    !(await askConfirm(
      `${d?.name || ''}\n\n${t('Dit gerecht uit dit menu halen? Het gerecht zelf blijft bestaan, ook in Foodcost.')}`,
      { confirmLabel: t('Uit menu halen') }
    ))
  )
    return;
  if (!(await costDelete('cost_menu_items', itemId))) return;
  costData.menuItems = costData.menuItems.filter(i => String(i.id) !== String(itemId));
  renderMenus();
}

async function menusSaveParts(d, components) {
  if (await saveCostDish(d, { components })) renderMenus();
}

async function menusAddRecipe(dishId) {
  const d = costDish(dishId);
  if (!d) return;
  const rid = await pickLinkedRecipe({ id: '' }, t('Recept toevoegen'), null);
  const r = rid ? findRecipe(rid) : null;
  if (!r) return;
  const y = fcYieldAmount(r.yield);
  const suggestion = y && (y.kind === 'g' || y.kind === 'ml') ? '' : '1 ' + t('portie');
  const amount = await askText(
    `${r.title}\n\n${t('Hoeveel gaat er op één bord? Bijvoorbeeld 1 portie, 40 ml of 120 g. Het recept levert:')} ${r.yield || '–'}`,
    suggestion
  );
  if (amount === null || !amount.trim()) return;
  if (!parseIngredientAmount(amount.trim()))
    return toast(t('Begin met een hoeveelheid, bijvoorbeeld 1 portie of 40 ml.'));
  await menusSaveParts(d, [
    ...d.components,
    {
      line: `${amount.trim()} ${r.title}`,
      recipe_id: String(r.id),
      ...(menusLastPost(r.id) ? { post: menusLastPost(r.id) } : {})
    }
  ]);
}

async function menusAddIngredient(dishId) {
  const d = costDish(dishId);
  if (!d) return;
  const line = await askText(
    t('Ingrediënt met de hoeveelheid per bord, bijvoorbeeld 160 g kabeljauwfilet of 3 blaadjes shiso.'),
    ''
  );
  if (line === null || !line.trim()) return;
  if (!parseIngredientAmount(line.trim()))
    return toast(t('Begin met een hoeveelheid, bijvoorbeeld 160 g kabeljauwfilet.'));
  await menusSaveParts(d, [...d.components, { line: line.trim() }]);
}

async function menusRemovePart(dishId, n) {
  const d = costDish(dishId);
  if (!d) return;
  await menusSaveParts(
    d,
    d.components.filter((_, i) => i !== n)
  );
}

// Partie van een recept dat al eerder in een gerecht stond: die stelt Savour voor bij een nieuw gerecht.
function menusLastPost(recipeId) {
  for (const d of costData.dishes) {
    const c = d.components.find(x => x.post && String(x.recipe_id || '') === String(recipeId));
    if (c) return c.post;
  }
  return '';
}

// Bekende partieën: uit je gerechten en de namen van je eigen MEP-lijsten.
function menusKnownPosts() {
  const seen = new Map();
  const add = name => {
    const s = String(name || '').trim();
    if (s && !seen.has(s.toLowerCase())) seen.set(s.toLowerCase(), s);
  };
  costData.dishes.forEach(d => d.components.forEach(c => add(c.post)));
  if (typeof mepLists !== 'undefined') mepLists.filter(l => !l.archived && !l.team_id).forEach(l => add(l.name));
  return [...seen.values()].sort((a, b) => a.localeCompare(b));
}

async function menusAskPost(question, current = '') {
  if (!demoMode) await loadMep().catch(() => {});
  const posts = menusKnownPosts();
  let post = posts.length
    ? await askChoice(question, [
        ...posts.map(p => ({ value: p, label: p, primary: p === current })),
        { value: '__new', label: t('Andere partie…') },
        ...(current ? [{ value: '__none', label: t('Geen partie') }] : [])
      ])
    : '__new';
  if (post == null) return null;
  if (post === '__none') return '';
  if (post === '__new') {
    post = await askText(t('Naam van de partie, bijvoorbeeld Garde, Saucier of Patisserie'), '');
    if (post === null || !post.trim()) return null;
  }
  return post.trim().slice(0, 120);
}

async function menusSetPost(dishId, n) {
  if (!costCanEdit()) return costProNotice();
  const d = costDish(dishId);
  const c = d?.components[n];
  if (!c) return;
  const post = await menusAskPost(`${c.line}\n\n${t('Welke partie maakt dit?')}`, c.post || '');
  if (post === null) return;
  const next = d.components.map((x, i) => {
    if (i !== n) return x;
    const y = { ...x };
    if (post) y.post = post;
    else delete y.post;
    return y;
  });
  await menusSaveParts(d, next);
}

function menusToFoodcost(menuId) {
  costTab = 'menus';
  costMenuOpen = String(menuId);
  go('foodcost');
}

// MEP-lijsten maken: per partie een eigen MEP-lijst (bestaande lijst met dezelfde naam wordt aangevuld).
// Kaart (à la carte): in de lijst een kaart per gerecht, zodat je per gerecht de couverts invult.
// Arrangement: één kaart met de naam van het menu (iedereen eet alles) en een kopje per gerecht.
async function menusMakeMep(menuId) {
  if (!mepCanCreate()) return mepAskForPro();
  const m = costData.menus.find(x => String(x.id) === String(menuId));
  if (!m) return;
  await loadMep();
  const dishes = menusDishesOf(menuId).map(x => x.d);
  const open = dishes.reduce((s, d) => s + d.components.filter(c => !c.post).length, 0);
  if (open) {
    const post = await menusAskPost(
      `${open} ${t(open === 1 ? 'component heeft nog geen partie. Voor welke partie is het?' : 'componenten hebben nog geen partie. Voor welke partie zijn ze?')}`
    );
    if (!post) return;
    for (const d of dishes) {
      if (!d.components.some(c => !c.post)) continue;
      if (!(await saveCostDish(d, { components: d.components.map(c => (c.post ? c : { ...c, post })) }))) return;
    }
  }
  const byPost = new Map();
  menusDishesOf(menuId).forEach(({ d }) =>
    d.components.forEach(c => {
      const key = c.post.toLowerCase();
      if (!byPost.has(key)) byPost.set(key, { name: c.post, rows: [] });
      byPost.get(key).rows.push({ d, c });
    })
  );
  const done = [];
  let added = 0;
  for (const { name, rows } of byPost.values()) {
    let list = mepLists.find(l => !l.archived && !l.team_id && l.name.trim().toLowerCase() === name.toLowerCase());
    if (!list) {
      list = {
        id: mepNewId(),
        owner_id: currentUser?.id || 'demo',
        team_id: null,
        name: name.slice(0, 120),
        archived: false,
        position: mepLists.length,
        created_by: currentUser?.id || null
      };
      if (!(await mepInsert('mep_lists', list))) return;
    }
    for (const { d, c } of rows) {
      const cardName = (m.kind === 'arrangement' ? m.name : d.name).slice(0, 80);
      let card = mepCardsOf(list.id).find(x => x.name.trim().toLowerCase() === cardName.trim().toLowerCase());
      if (!card) {
        card = { id: mepNewId(), list_id: list.id, name: cardName, position: mepCardsOf(list.id).length };
        if (!(await mepInsert('mep_cards', card))) return;
      }
      const sectionName = (m.kind === 'arrangement' ? d.name : m.name).slice(0, 160);
      let sec = mepSectionsOf(card.id).find(x => x.name.trim().toLowerCase() === sectionName.trim().toLowerCase());
      if (!sec) {
        sec = {
          id: mepNewId(),
          list_id: list.id,
          card_id: card.id,
          name: sectionName,
          position: mepSectionsOf(card.id).length
        };
        if (!(await mepInsert('mep_sections', sec))) return;
      }
      const p = parseIngredientAmount(c.line) || {};
      const r = c.recipe_id ? findRecipe(c.recipe_id) : null;
      const itemName = (r?.title || String(p.rest || c.line).trim() || c.line).slice(0, 200);
      // "1 portie Beurre blanc": de eenheid is wat tussen de hoeveelheid en de receptnaam staat (portie, bak, ...).
      let unit = p.unitText ? String(p.unitText) : '';
      if (!unit && r && p.rest && p.rest.trim().toLowerCase().endsWith(r.title.toLowerCase()))
        unit = p.rest.trim().slice(0, -r.title.length).trim();
      if (mepItemsOf(sec.id).some(x => x.name.trim().toLowerCase() === itemName.toLowerCase())) continue;
      const item = {
        id: mepNewId(),
        list_id: list.id,
        section_id: sec.id,
        name: itemName,
        portion_qty: Number.isFinite(p.value) && p.value > 0 ? p.value : null,
        portion_unit: unit ? unit.slice(0, 20) : null,
        note: null,
        recipe_id: r ? String(r.id) : null,
        position: mepItemsOf(sec.id).length
      };
      if (!(await mepInsert('mep_items', item))) return;
      added++;
    }
    done.push(list);
  }
  renderMenus();
  if (!done.length) return;
  const pick = await askChoice(
    `${t('MEP-lijsten klaar')}: ${done.map(l => l.name).join(', ')}. ${added} ${t(added === 1 ? 'onderdeel toegevoegd; wat er al stond, bleef staan.' : 'onderdelen toegevoegd; wat er al stond, bleef staan.')}`,
    [
      ...done.map((l, i) => ({ value: l.id, label: `${t('Openen')}: ${l.name}`, primary: i === 0 })),
      { value: '', label: t('Niet nu') }
    ]
  );
  if (!pick) return;
  mepMode = 'bewerken';
  go('mep');
  openMepList(pick);
}
