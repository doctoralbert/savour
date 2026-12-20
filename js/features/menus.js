// Tools → Menu's (2026-12-18): een menu uitwerken zonder prijzen. Menu → gerechten → componenten (recepten en
// losse ingrediënten met de hoeveelheid per bord). Dezelfde gegevens als Foodcost → Menu's en Gerechten
// (cost_menus, cost_menu_items, cost_dishes): daar staan dezelfde menu's met de cijfers erbij.
// "MEP-lijsten maken" vraagt per component de partie (bijv. Garde, Saucier) en zet de componenten in één MEP-lijst per
// partie (js/features/mep.js). Savour voegt alleen toe, nooit iets weg.
let menusOpenId = null;
let menusDishOpen = null; // het gerecht dat op de menukaart openstaat om te bewerken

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
  // Een open menu is zelf de pagina: de grote kop "Menu's" valt dan weg.
  $('menus')?.classList.toggle('is-menu-open', !!menusOpenId);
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
  menusDishOpen = null;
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
  const rows = dishes
    .map((x, n) => menusCourseHtml(x, m.kind === 'arrangement' ? n + 1 : 0, n === 0, n === dishes.length - 1))
    .join('');
  const count = `<span class="kp-n">${dishes.length}</span> <span>${esc(t(m.kind === 'arrangement' ? (dishes.length === 1 ? 'gang' : 'gangen') : dishes.length === 1 ? 'gerecht' : 'gerechten'))}</span>`;
  const note = !dishes.length
    ? 'Voeg je eerste gerecht toe.'
    : edit && !menusDishOpen
      ? 'Klik op een gerecht om de componenten en hoeveelheden in te vullen.'
      : '';
  return `<div class="mn-bar">${back}${actions}</div><section class="mn-card"><header class="mn-card-head"><h2 translate="no">${esc(m.name)}</h2><p><span>${esc(t(m.kind === 'arrangement' ? 'Arrangement' : 'Kaart'))}</span> · ${count}${m.period ? ` · <span translate="no">${esc(m.period)}</span>` : ''}</p></header><div class="mn-courses">${rows}</div>${note ? `<p class="mn-card-note">${esc(t(note))}</p>` : ''}</section>`;
}

// Een gerecht op de menukaart: de naam met daaronder de componenten in één rustige regel (het stuk vóór de komma,
// zonder hoeveelheid). Een klik klapt het open; er staat er altijd maar één open.
function menusCourseHtml({ i, d }, number, first, last) {
  const edit = costCanEdit();
  const did = escJs(d.id);
  const open = menusDishOpen === d.id;
  const line = d.components
    .map(c => fcLineParts(c.line).name.split(',')[0].trim())
    .filter(Boolean)
    .map(x => `<span translate="no">${esc(x)}</span>`)
    .join('<i>·</i>');
  const noAmount = d.components.filter(c => !fcLineParts(c.line).amount).length;
  const state =
    edit && noAmount
      ? `<small class="mn-course-state"><span class="kp-n">${noAmount}</span> <span>${esc(t('zonder hoeveelheid'))}</span></small>`
      : '';
  const head = `<button type="button" class="mn-course-head" aria-expanded="${open}" onclick="menusToggleDish('${did}')">${number ? `<span class="mn-course-n"><span>${esc(t('Gang'))}</span> <span class="kp-n">${number}</span></span>` : ''}<b translate="no">${esc(d.name)}</b>${open ? '' : `<span class="mn-course-line">${line || esc(t('nog geen componenten'))}</span>${state}`}</button>`;
  return `<article class="mn-course${open ? ' is-open' : ''}" data-dish="${esc(d.id)}">${head}${open ? menusDishHtml(i, d, first, last) : ''}</article>`;
}

// Het opengeklapte gerecht: per component de hoeveelheid en de naam. De partie kiest de kok pas bij MEP-lijsten maken.
function menusDishHtml(i, d, first, last) {
  const edit = costCanEdit();
  const did = escJs(d.id);
  const item = escJs(String(i.id));
  const parts = d.components.length
    ? `<div class="mn-parts-head"><span>${esc(t('Per bord'))}</span><span>${esc(t('Component'))}</span></div><ul class="mn-parts">${d.components
        .map((c, n) => {
          const r = c.recipe_id ? findRecipe(c.recipe_id) : null;
          const { amount, name } = fcLineParts(c.line);
          return `<li>${edit ? costAmountInput(d.id, n, c.line) : `<span class="mn-amount" translate="no">${esc(amount)}</span>`}<span class="mn-name"><span translate="no">${esc(name)}</span>${r ? `<button type="button" class="mn-recipe" onclick="openRecipe('${escJs(String(r.id))}', 'menus')">${esc(t('Recept'))}</button>` : ''}</span>${edit ? `<button type="button" class="btn-quiet mn-x" onclick="menusRemovePart('${did}', ${n})" aria-label="${esc(t('Verwijderen'))}">×</button>` : ''}</li>`;
        })
        .join('')}</ul>`
    : `<p class="muted mn-empty">${esc(t('Nog geen componenten. Voeg een recept toe (bijvoorbeeld 1 portie beurre blanc) of een ingrediënt (bijvoorbeeld 160 g kabeljauwfilet).'))}</p>`;
  const actions = edit
    ? `<div class="mn-dish-actions"><button type="button" class="btn btn-sm" onclick="menusAddRecipe('${did}')">${esc(t('Recept toevoegen'))}</button><button type="button" class="btn btn-sm" onclick="menusAddIngredient('${did}')">${esc(t('Ingrediënt toevoegen'))}</button></div><div class="mn-dish-more"><button type="button" class="btn-quiet" onclick="menusMoveDish('${item}', -1)" ${first ? 'disabled' : ''}>↑ <span>${esc(t('Omhoog'))}</span></button><button type="button" class="btn-quiet" onclick="menusMoveDish('${item}', 1)" ${last ? 'disabled' : ''}>↓ <span>${esc(t('Omlaag'))}</span></button><button type="button" class="btn-quiet" onclick="menusRenameDish('${did}')">${esc(t('Naam aanpassen'))}</button><button type="button" class="btn-quiet kp-danger" onclick="menusRemoveDish('${item}')">${esc(t('Uit dit menu halen'))}</button></div>`
    : '';
  return `<div class="mn-dish">${parts}${actions}</div>`;
}

// Openklappen of dichtdoen; het aangeklikte gerecht blijft op dezelfde plek op het scherm staan.
function menusToggleDish(id) {
  const at = () =>
    [...document.querySelectorAll('.mn-course')].find(x => x.dataset.dish === String(id))?.getBoundingClientRect().top;
  const before = at();
  menusDishOpen = menusDishOpen === String(id) ? null : String(id);
  renderMenus();
  const after = at();
  if (before != null && after != null) window.scrollBy(0, after - before);
}

async function menusMoveDish(itemId, dir) {
  if (!costCanEdit()) return costProNotice();
  const it = costData.menuItems.find(i => String(i.id) === String(itemId));
  if (!it) return;
  const order = costData.menuItems
    .filter(i => String(i.menu_id) === String(it.menu_id))
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
  const from = order.indexOf(it);
  if (!order[from + dir]) return;
  order.splice(from + dir, 0, order.splice(from, 1)[0]);
  for (const [n, x] of order.entries()) {
    if (x.position === n) continue;
    if (!(await costWrite('cost_menu_items', { position: n }, { id: x.id }))) break;
    x.position = n;
  }
  renderMenus();
}

async function menusRenameDish(dishId) {
  if (!costCanEdit()) return costProNotice();
  const d = costDish(dishId);
  if (!d) return;
  const name = await askText(t('Naam van het gerecht, zoals op de kaart'), d.name);
  if (name && name.trim() && (await saveCostDish(d, { name: name.trim() }))) renderMenus();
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
  if (!(await menusPutDish(menuId, id))) return;
  menusDishOpen = String(id);
  renderMenus();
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

function menusToFoodcost(menuId) {
  costTab = 'menus';
  costMenuOpen = String(menuId);
  go('foodcost');
}

// MEP-lijsten maken: per partie een eigen MEP-lijst (bestaande lijst met dezelfde naam wordt aangevuld).
// Kaart (à la carte): in de lijst een kaart per gerecht, zodat je per gerecht de couverts invult.
// Arrangement: één kaart met de naam van het menu (iedereen eet alles) en een kopje per gerecht.
// De partieën vult de kok hier in, niet op de menukaart: per gerecht in één keer, of per component apart.
// Wat leeg blijft, komt niet op een MEP-lijst. Savour onthoudt de keuze bij het component.
async function menusMakeMep(menuId) {
  if (!mepCanCreate()) return mepAskForPro();
  const m = costData.menus.find(x => String(x.id) === String(menuId));
  if (!m) return;
  await costAmountQueue;
  await loadMep();
  const dishes = menusDishesOf(menuId)
    .map(x => x.d)
    .filter(d => d.components.length);
  if (!dishes.length) return toast(t('Voeg eerst componenten toe aan een gerecht.'));
  const input = (attrs, value, label) =>
    `<input class="sv-dialog-input" list="mnPosts" autocomplete="off" maxlength="120" ${attrs} value="${esc(value)}" placeholder="${esc(fcT('Partie'))}" aria-label="${esc(label)}" translate="no">`;
  const groups = dishes
    .map(d => {
      const posts = d.components.map(c => c.post || (c.recipe_id && menusLastPost(c.recipe_id)) || '');
      const same = posts[0] && posts.every(p => p === posts[0]) ? posts[0] : '';
      return `<fieldset class="mn-mep-dish"><div class="mn-mep-head"><b translate="no">${esc(d.name)}</b><label><small>${esc(t('Hele gerecht'))}</small>${input(`data-was="${esc(same)}" oninput="menusFillPosts(this)"`, same, d.name)}</label></div><ul>${d.components
        .map((c, n) => {
          const { name } = fcLineParts(c.line);
          return `<li><span translate="no">${esc(name)}</span>${input(`data-dish="${esc(d.id)}" data-n="${n}"`, posts[n], name)}</li>`;
        })
        .join('')}</ul></fieldset>`;
    })
    .join('');
  costDialog(
    `<h2 class="sv-dialog-title">${esc(t('MEP-lijsten maken'))}</h2><p class="kp-why">${esc(t('Welke partie maakt wat? Elke partie krijgt een eigen MEP-lijst; een lijst met dezelfde naam vult Savour aan. Wat leeg blijft, komt niet op een lijst.'))}</p><form class="mn-mep" novalidate onsubmit="event.preventDefault();menusMepSubmit(this, '${escJs(m.id)}')"><datalist id="mnPosts">${menusKnownPosts()
      .map(p => `<option value="${esc(p)}"></option>`)
      .join(
        ''
      )}</datalist>${groups}<div class="kp-actions mn-mep-actions"><button type="submit" class="btn gold">${esc(t('MEP-lijsten maken'))}</button></div></form>`,
    'kp-import'
  );
}

// "Hele gerecht": vult alle componenten die leeg zijn of nog de vorige keuze van dit veld hebben.
function menusFillPosts(input) {
  input
    .closest('fieldset')
    .querySelectorAll('[data-dish]')
    .forEach(x => {
      if (!x.value.trim() || x.value === input.dataset.was) x.value = input.value;
    });
  input.dataset.was = input.value;
}

async function menusMepSubmit(form, menuId) {
  const m = costData.menus.find(x => String(x.id) === String(menuId));
  const fields = [...form.querySelectorAll('[data-dish]')].map(x => ({
    id: x.dataset.dish,
    n: Number(x.dataset.n),
    post: x.value.trim()
  }));
  if (!m || !fields.some(x => x.post)) return toast(t('Vul minstens één partie in.'));
  const button = form.querySelector('button[type=submit]');
  if (button.disabled) return;
  button.disabled = true;
  for (const { d } of menusDishesOf(menuId)) {
    const components = d.components.map((c, n) => {
      const { post, ...rest } = c;
      const next = fields.find(x => x.id === d.id && x.n === n)?.post;
      return next ? { ...rest, post: next } : rest;
    });
    if (components.every((c, n) => (c.post || '') === (d.components[n].post || ''))) continue;
    if (!(await saveCostDish(d, { components }))) {
      button.disabled = false;
      return;
    }
  }
  closeCostDialog();
  await menusBuildMep(m);
}

async function menusBuildMep(m) {
  const byPost = new Map();
  menusDishesOf(m.id).forEach(({ d }) =>
    d.components
      .filter(c => c.post)
      .forEach(c => {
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
      const parts = fcLineParts(c.line);
      const r = c.recipe_id ? findRecipe(c.recipe_id) : null;
      const itemName = (r?.title || parts.name || c.line).slice(0, 200);
      // "1 portie Beurre blanc": portie is de eenheid, ook al kent de rekenkern dat woord niet als maat.
      const unit = p.unitText ? String(p.unitText) : parts.amount.slice(String(p.amount || '').length).trim();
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
