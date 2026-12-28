// Menu's (2026-12-18): een menu uitwerken, het middelpunt van kaart, kostprijs, mep en allergenen (tabbladen). Menu → gerechten → componenten (recepten en
// losse ingrediënten met de hoeveelheid per bord). Dezelfde gegevens als Foodcost → Gerechten
// (cost_menus, cost_menu_items, cost_dishes); Foodcost → Menu's opent een menu hier, op het tabblad Kostprijs.
// "Mep-lijsten maken" vraagt per component de partie (bijv. Garde, Saucier) en zet de componenten in één mep-lijst per
// partie (js/features/mep.js). Savour voegt alleen toe, nooit iets weg.
let menusOpenId = null;
let menusTab = 'card'; // tabblad van het open menu: card, cost, mep of allergens
let menusDishOpen = null; // het gerecht dat op de menukaart openstaat om te bewerken
let menusFromCost = false; // geopend vanuit Kostprijs → Menu's: Terug gaat daar weer heen
let menusShowArchive = false; // archief onder de menu's open of dicht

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
  const head = `<div class="section-head photo-band"><div><h2 class="has-help">${esc(t('Menu’s'))}<button type="button" class="help-btn" onclick="openHelp('menus')" aria-label="${esc(t('Uitleg'))}" title="${esc(t('Uitleg'))}">i</button></h2><p class="muted">${esc(t('Je gangenmenu’s en je kaart, per gerecht uitgewerkt. Daaruit maak je je mep-lijsten en je kostprijs.'))}</p></div>${edit && menus.length ? `<button type="button" class="btn gold" onclick="menusNewMenu()">${icon('plus')}<span>${esc(t('Menu maken'))}</span></button>` : ''}</div>`;
  // Archief: gearchiveerde menu's blijven bewaard en zijn hier terug te zetten (Menu aanpassen → Terugzetten).
  const old = costData.menus.filter(m => m.archived);
  const archive = old.length
    ? `<details class="mn-archive"${menusShowArchive ? ' open' : ''} ontoggle="menusShowArchive=this.open"><summary>${icon('archive', { size: 16 })}<span>${esc(t('Archief'))}</span> <span class="kp-n">${old.length}</span></summary>${menusTilesHtml(old, 'menusOpen')}</details>`
    : '';
  if (menus.length) return head + menusTilesHtml(menus, 'menusOpen') + archive;
  // Leeg: in drie stappen wat een menu je oplevert, zodat een nieuwe klant weet waarom hij er een maakt.
  const how = [
    ['utensils', 'Maak een gangenmenu of een à la carte kaart.'],
    ['book', 'Zet je gerechten erop, met je eigen recepten als componenten.'],
    ['list', 'Savour maakt er mep-lijsten per partie van en rekent de kostprijs en de allergenen uit.']
  ];
  return `${head}<div class="mn-none"><p class="mn-none-title">${esc(t('Nog geen menu’s.'))}</p><ol class="mn-how">${how.map(([ic, s]) => `<li><span class="mn-how-ic" aria-hidden="true">${icon(ic, { size: 18 })}</span><span>${esc(t(s))}</span></li>`).join('')}</ol>${edit ? `<button type="button" class="btn gold" onclick="menusNewMenu()">${icon('plus')}<span>${esc(t('Menu maken'))}</span></button>` : ''}</div>${archive}`;
}

// Elk menu als een klein menukaartje met de eerste gerechten (ook gebruikt door Foodcost → Menu's).
// open is de naam van de functie die het menu opent.
// extra(m): eigen regel onder een kaartje, bijvoorbeeld de kostprijs.
function menusTilesHtml(menus, open, extra = null) {
  const edit = costCanEdit();
  return `<ul class="mn-tiles">${menus
    .map(m => {
      const id = escJs(String(m.id));
      const dishes = menusDishesOf(m.id);
      const more = dishes.length - 4;
      const lines = dishes.length
        ? dishes
            .slice(0, more === 1 ? 5 : 4)
            .map(x => `<span translate="no">${esc(x.d.name)}</span>`)
            .join('') + (more > 1 ? `<span class="mn-tile-more">+ <span class="kp-n">${more}</span></span>` : '')
        : `<span class="mn-tile-more">${esc(t('nog geen gerechten'))}</span>`;
      return `<li class="mn-tile${m.kind === 'arrangement' ? '' : ' is-carte'}"><button type="button" class="mn-tile-open" onclick="${open}('${id}')"><small>${esc(t(m.kind === 'arrangement' ? 'Gangenmenu' : 'À la carte'))}</small><b translate="no">${esc(m.name)}</b><span class="mn-tile-dishes">${lines}</span><small><span class="kp-n">${dishes.length}</span> <span>${esc(t(dishes.length === 1 ? 'gerecht' : 'gerechten'))}</span>${m.period ? ` · <span translate="no">${esc(m.period)}</span>` : ''}</small>${extra ? extra(m) : ''}</button>${edit ? `<button type="button" class="mn-tile-edit" onclick="editCostMenu('${id}')" aria-label="${esc(t('Menu aanpassen'))}" title="${esc(t('Menu aanpassen'))}">${icon('more')}</button>` : ''}</li>`;
    })
    .join('')}</ul>`;
}

function menusOpen(id) {
  menusOpenId = id ? String(id) : null;
  menusDishOpen = null;
  menusFromCost = false;
  menusTab = 'card';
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
  const back = `<button type="button" class="btn-quiet kp-back" onclick="${menusFromCost ? 'backToCostMenus()' : 'menusOpen(null)'}">← <span>${esc(menusFromCost ? costName() : t('Menu’s'))}</span></button>`;
  const tabs = [
    ['card', 'Kaart'],
    ['cost', 'Kostprijs'],
    ['mep', 'Mep'],
    ['allergens', 'Allergenen']
  ];
  const actions = `<div class="kp-head-actions">${edit ? `<button type="button" class="btn gold" onclick="menusAddDish('${mid}')">${esc(t('Gerecht toevoegen'))}</button>` : ''}${edit ? `<button type="button" class="btn" onclick="editCostMenu('${mid}')">${esc(t('Menu aanpassen'))}</button>` : ''}</div>`;
  const isCard = m.kind !== 'arrangement';
  const count = `<span class="kp-n">${dishes.length}</span> <span>${esc(t(isCard ? (dishes.length === 1 ? 'gerecht' : 'gerechten') : dishes.length === 1 ? 'gang' : 'gangen'))}</span>`;
  const top = `${back}<div class="section-head photo-band mn-band"><div><div class="eyebrow">${esc(t(isCard ? 'À la carte' : 'Gangenmenu'))}${m.archived ? ` · ${esc(t('In het archief'))}` : ''}</div><h2 translate="no">${esc(m.name)}</h2><p class="muted">${menusSumHtml(m, dishes, count)}</p></div>${actions}</div><div class="kp-tabs mn-tabs" role="tablist">${tabs.map(([id, label]) => `<button type="button" role="tab" aria-selected="${menusTab === id}" class="${menusTab === id ? 'is-on' : ''}" onclick="menusSetTab('${id}')">${esc(t(label))}</button>`).join('')}</div>`;
  if (menusTab !== 'card') {
    if (menusTab === 'cost') return `${top}<div class="mn-panel">${costMenuHtml(m)}</div>`;
    return `${top}<div class="mn-panel">${menusTab === 'mep' ? menusMepHtml(m) : menusAllergensHtml(m)}</div>`;
  }
  const body = isCard
    ? menusCardHtml(m.id)
    : `<div class="mn-courses">${dishes.map((x, n) => menusCourseHtml(x, n + 1, n === 0, n === dishes.length - 1)).join('')}</div>`;
  const note = !dishes.length
    ? 'Voeg je eerste gerecht toe.'
    : edit && !menusDishOpen
      ? 'Klik op een gerecht om de componenten en hoeveelheden in te vullen.'
      : '';
  return `${top}<section class="mn-card${isCard ? ' is-carte' : ''}"><header class="mn-card-head"><h2 translate="no">${edit ? `<button type="button" onclick="menusRenameMenu('${mid}')" title="${esc(t('Naam aanpassen'))}">${esc(m.name)}${icon('edit', { size: 18 })}</button>` : esc(m.name)}</h2><p><span>${esc(t(m.kind === 'arrangement' ? 'Gangenmenu' : 'À la carte'))}</span> · ${count}${m.period ? ` · <span translate="no">${esc(m.period)}</span>` : ''}</p></header>${body}${isCard ? '' : `<p class="mn-gang-line" data-gang-line>${menusGangLine(m)}</p>`}${note ? `<p class="mn-card-note">${esc(t(note))}</p>` : ''}</section>`;
}

// Onder de naam: hoeveel gerechten, en bij een gangenmenu de kostprijs per persoon.
function menusSumHtml(m, dishes, count) {
  if (m.kind !== 'arrangement' || !dishes.length) return count;
  const costs = dishes.map(x => costOfDish(x.d).c);
  const total = costs.reduce((s, c) => s + (c.total || 0), 0);
  return `${count} · <span>${esc(t('Kostprijs'))}</span> <span class="kp-n">${(costs.every(c => c.complete) ? '' : '≥ ') + fcMoney(total)}</span>`;
}

function menusSetTab(tab) {
  menusTab = tab;
  renderMenus();
}

// ---- Tabblad Mep: welke lijsten er al uit dit menu zijn gemaakt ----
// Herkend zoals menusBuildMep ze maakt: bij een gangenmenu een kaart met de naam van het menu, bij een à la carte
// kaart een kaart per gerecht met de naam van het menu als kopje.
function menusMepCards(m) {
  const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
  const dishes = menusDishesOf(m.id).map(x => x.d.name.slice(0, 80));
  return mepLists
    .filter(l => !l.archived)
    .map(l => ({
      l,
      cards: mepCardsOf(l.id).filter(c =>
        m.kind === 'arrangement'
          ? same(c.name, m.name.slice(0, 80))
          : dishes.some(d => same(d, c.name)) && mepSectionsOf(c.id).some(s => same(s.name, m.name.slice(0, 160)))
      )
    }))
    .filter(x => x.cards.length);
}

function menusMepHtml(m) {
  if (!mepLoaded) {
    loadMep().then(renderMenus, e => {
      console.error(e);
      const host = $('menusMepWait');
      if (host) host.textContent = mepError(e);
    });
    return `<p class="muted" id="menusMepWait">${esc(t('Laden…'))}</p>`;
  }
  const found = menusMepCards(m);
  const parts = menusDishesOf(m.id).flatMap(x => x.d.components);
  const open = parts.filter(c => !c.post).length;
  const rows = found
    .map(({ l, cards }) => {
      const items = cards.flatMap(c => mepSectionsOf(c.id).flatMap(s => mepItemsOf(s.id)));
      const n = items.length;
      return `<li><button type="button" class="mep-list-row" onclick="menusOpenMep('${escJs(l.id)}','${escJs(cards[0].id)}')"><span class="mep-list-name" translate="no">${esc(l.name)}</span><span class="mep-list-meta"><span class="kp-n">${n}</span> <span>${esc(t(n === 1 ? 'onderdeel' : 'onderdelen'))}</span></span>${icon('chevron')}</button></li>`;
    })
    .join('');
  const note = !parts.length
    ? t('Voeg eerst componenten toe aan een gerecht.')
    : found.length
      ? t('Iets veranderd aan het menu? Maak de lijsten opnieuw: Savour vult aan en haalt nooit iets weg.')
      : t('Kies per gerecht welke partie wat maakt. Elke partie krijgt een eigen mep-lijst.');
  return `<section class="kp-section"><div class="kp-section-head"><h3>${esc(t('Mep-lijsten'))}</h3>${parts.length && mepCanCreate() ? `<div class="kp-head-actions"><button type="button" class="btn btn-sm${found.length ? '' : ' gold'}" onclick="menusMakeMep('${escJs(m.id)}')">${esc(t(found.length ? 'Mep-lijsten aanvullen' : 'Mep-lijsten maken'))}</button></div>` : ''}</div>${rows ? `<ul class="mep-lists">${rows}</ul>` : ''}<p class="muted">${esc(note)}</p>${found.length && open ? `<p class="kp-note"><span class="kp-n">${open}</span> <span>${esc(t(open === 1 ? 'component heeft nog geen partie en staat op geen enkele lijst.' : 'componenten hebben nog geen partie en staan op geen enkele lijst.'))}</span></p>` : ''}</section>`;
}

function menusOpenMep(listId, cardId) {
  mepOpenId = listId;
  mepCardId = cardId;
  go('mep');
}

// ---- Tabblad Allergenen: het hele menu in één tabel ----
// Per gerecht wat Savour weet (recipeAllergenInfo op het gerecht als recept); empty: nog geen componenten.
function menusAllergenRows(m) {
  return menusDishesOf(m.id).map(({ i, d }) => ({
    d,
    section: i.section || '',
    info: recipeAllergenInfo(costDishAsRecipe(d)),
    empty: !d.components.length
  }));
}

// Een onbekende componentnaam koppelen aan een ingrediënt uit je lijst (linkIngredientToProduct in products.js);
// de naam wordt een alias, dus het geldt daarna overal in Savour.
async function menusLinkIngredient(dishId, key, name) {
  const d = costDish(dishId);
  if (!d) return;
  if (await linkIngredientToProduct(productScopeOf(costDishAsRecipe(d)), key, name)) renderMenus();
}

// Allergenenoverzicht op één A4 liggend voor de bediening: alle 14 wettelijke allergenen als kolom (extra's alleen
// als ze voorkomen), een vinkje waar het in zit. Nog niet compleet? Dan eerst vragen, en een vraagteken op papier,
// nooit een leeg vakje dat op "zit er niet in" lijkt.
async function menusPrintAllergens(menuId) {
  const m = costData.menus.find(x => String(x.id) === String(menuId));
  if (!m) return;
  await ensureCentralList();
  let rows = menusAllergenRows(m);
  if (!rows.length) return toast(t('Voeg je eerste gerecht toe.'));
  // Bij een kaart per kop bij elkaar, in de volgorde van de kaart (een kop komt zo maar één keer op het vel).
  if (m.kind !== 'arrangement') {
    const order = [...new Set(rows.map(x => x.section))];
    rows = rows
      .map((x, n) => ({ x, n }))
      .sort((a, b) => order.indexOf(a.x.section) - order.indexOf(b.x.section) || a.n - b.n)
      .map(y => y.x);
  }
  const open = rows.filter(x => x.empty || x.info.unknown.length);
  if (
    open.length &&
    !(await askConfirm(
      `${t('Nog niet compleet')}\n\n${t('Bij een paar gerechten weet Savour nog niet alles wat erin zit. Die krijgen een vraagteken op de print. Vul ze eerst aan, of print toch.')}\n\n${open.map(x => x.d.name).join(', ')}`,
      { confirmLabel: t('Toch printen'), icon: 'alert' }
    ))
  )
    return;
  const brand = await fetchPrintBrand(null);
  const codes = ALLERGENS.filter(([c, , extra]) => !extra || rows.some(x => x.info.allergens.includes(c)));
  const full = label => translateText(label) || label;
  const locale = { nl: 'nl-NL', en: 'en-GB', de: 'de-DE', es: 'es-ES', fr: 'fr-FR' }[currentLanguage] || 'nl-NL';
  const date = new Date().toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  let lastSection = null;
  const body = rows
    .map(({ d, section, info, empty }) => {
      const unsure = empty || info.unknown.length;
      const head =
        m.kind !== 'arrangement' && section && section !== lastSection
          ? `<tr class="al-sec"><th colspan="${codes.length + 1}" translate="no">${esc(section)}</th></tr>`
          : '';
      lastSection = section;
      return `${head}<tr><th scope="row" translate="no">${esc(d.name)}</th>${codes
        .map(([c]) => `<td>${info.allergens.includes(c) ? '✓' : unsure ? '?' : ''}</td>`)
        .join('')}</tr>`;
    })
    .join('');
  const sheet = `<div class="al-sheet">${brand?.logo ? `<img class="al-logo" src="${esc(brand.logo)}" alt="">` : ''}<p class="al-name" translate="no">${esc(brand?.name || '')}</p><h1>${esc(t('Allergenenoverzicht'))}</h1><p class="al-menu" translate="no">${esc(m.name)}</p><p class="al-date">${esc(t('Bijgewerkt op'))}: ${esc(date)}</p><table><thead><tr><th>${esc(t('Gerecht'))}</th>${codes.map(([, label]) => `<th><span>${esc(full(t(label)))}</span></th>`).join('')}</tr></thead><tbody>${body}</tbody></table><p class="al-foot">${esc(t('Gemaakt met Savour op basis van de ingrediënten van elk gerecht. Controleer bij twijfel het recept en de verpakking.'))}${open.length ? ` ${esc(t('? = nog niet zeker, vraag het na in de keuken.'))}` : ''}</p></div>`;
  document.getElementById('allergenPrint')?.remove();
  const el = document.createElement('div');
  el.id = 'allergenPrint';
  el.className = 'al-print';
  el.innerHTML = sheet;
  document.body.appendChild(el);
  await Promise.all(
    [...el.querySelectorAll('img')].map(img => (img.complete ? null : new Promise(r => (img.onload = img.onerror = r))))
  );
  const page = document.createElement('style');
  page.id = 'allergenPrintPage';
  page.textContent = '@page { size: A4 landscape; margin: 0; }';
  document.head.appendChild(page);
  document.body.classList.add('al-printing');
  const pageTitle = document.title;
  document.title = `${t('Allergenen')} ${m.name}`;
  const cleanup = () => {
    el.remove();
    page.remove();
    document.body.classList.remove('al-printing');
    document.title = pageTitle;
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);
  setTimeout(() => window.print(), 80);
}

// Zelfde regels als bij een recept (recipeAllergenInfo): wat Savour niet zeker weet krijgt een vraagteken, nooit een
// leeg vakje dat op "zit er niet in" lijkt.
function menusAllergensHtml(m) {
  const dishes = menusDishesOf(m.id);
  if (!dishes.length) return `<p class="muted">${esc(t('Voeg je eerste gerecht toe.'))}</p>`;
  if (!demoMode && !centralListTried)
    ensureCentralList().then(() => {
      if (document.querySelector('#appShell .view.active')?.id === 'menus' && menusTab === 'allergens') renderMenus();
    });
  const rows = menusAllergenRows(m);
  const codes = ALLERGENS.filter(([c, , extra]) => !extra || rows.some(x => x.info.allergens.includes(c)));
  const full = label => translateText(label) || label;
  const head = codes
    .map(
      ([, label]) =>
        `<th scope="col" class="ac-col"><span class="ac-head" translate="no">${esc(full(t(label)))}</span></th>`
    )
    .join('');
  const edit = costCanEdit();
  const body = rows
    .map(({ d, info, empty }) => {
      const unsure = empty || info.unknown.length;
      // Elke onbekende naam is een knop: "knol gestoofd" koppelen aan Knolselderij, dan weet Savour de allergenen.
      const seenKeys = new Set();
      const names = info.unknown
        .filter(u => !seenKeys.has(u.key) && seenKeys.add(u.key))
        .map(u => {
          const name = ingredientNameOf(u.line);
          return edit
            ? `<button type="button" class="mn-al-link" onclick="menusLinkIngredient('${escJs(d.id)}','${escJs(u.key)}','${escJs(name)}')" title="${esc(fcT('Kies wat dit is'))}" translate="no">${esc(name)}</button>`
            : `<span translate="no">${esc(name)}</span>`;
        })
        .join(', ');
      return `<tr><th scope="row"><b translate="no">${esc(d.name)}</b>${unsure ? `<small>${empty ? esc(t('nog geen componenten')) : `${esc(t('nog onbekend'))}: ${names}`}</small>` : ''}</th>${codes
        .map(
          ([c]) =>
            `<td>${info.allergens.includes(c) ? `<span class="ac-dot" aria-label="${esc(t('bevat'))}"></span>` : unsure ? `<span class="ac-maybe" aria-label="${esc(t('nog niet zeker'))}">?</span>` : ''}</td>`
        )
        .join('')}</tr>`;
    })
    .join('');
  const open = rows.some(x => x.empty || x.info.unknown.length);
  const how =
    open && edit
      ? `<p class="muted mn-al-how">${esc(t('Schrijf je componenten zoals op de mep-lijst, bijvoorbeeld “knol gestoofd”. Klik op een onbekende naam en kies wat het is (Knolselderij): Savour onthoudt het voor al je recepten en gerechten.'))}</p>`
      : '';
  return `<section class="kp-section"><div class="kp-section-head"><h3>${esc(t('Allergenen'))}</h3><div class="kp-head-actions"><button type="button" class="btn btn-sm" onclick="menusPrintAllergens('${escJs(m.id)}')">${icon('print')}<span>${esc(t('Printen voor de bediening'))}</span></button></div></div>${how}<div class="ac-wrap"><table class="ac-table mn-allergens"><thead><tr><th></th>${head}</tr></thead><tbody>${body}</tbody></table></div><p class="ac-note">${open ? `${icon('alert', { size: 14 })}<span>${esc(t('Nog niet compleet. Bij een vraagteken weet Savour nog niet wat erin zit.'))}</span>` : esc(t('Compleet: alle ingrediënten zijn nagekeken.'))}</p></section>`;
}

async function menusRenameMenu(id) {
  if (!costCanEdit()) return costProNotice();
  const m = costData.menus.find(x => String(x.id) === String(id));
  if (!m) return;
  const name = (await askText(t('Naam van het menu of de kaart'), m.name))?.trim();
  if (!name || name === m.name) return;
  if (!(await costWrite('cost_menus', { name }, { id: demoMode ? null : id }))) return;
  m.name = name;
  renderMenus();
}

// ---- Gangenmenu: een prijs voor 3 t/m 7 gangen (cost_menus.course_prices) ----
// Per aantal gangen: { price: zonder btw, items: [id's uit cost_menu_items] }. Zonder eigen keuze hoort alles bij het
// volledige menu; bij minder gangen kiest de kok zelf welke gerechten meedoen. Savour raadt dat niet.
function menusGangCounts(m) {
  const n = menusDishesOf(m.id).length;
  return [3, 4, 5, 6, 7].filter(x => x <= n);
}
function menusGang(m, n) {
  const dishes = menusDishesOf(m.id);
  const own = m.course_prices?.[n] || {};
  const rows = Array.isArray(own.items)
    ? dishes.filter(x => own.items.includes(String(x.i.id)))
    : n === dishes.length
      ? dishes
      : [];
  const costs = rows.map(x => costOfDish(x.d).c);
  const cost = rows.length ? costs.reduce((s, c) => s + (c.total || 0), 0) : null;
  const sell = Number(own.price) > 0 ? Number(own.price) : null;
  return {
    rows,
    cost,
    complete: costs.every(c => c.complete),
    sell,
    pct: cost != null ? fcFoodcostPct(cost, sell) : null
  };
}
function menusGangPrice(g) {
  return menusPriceText({ sell_price: g.sell });
}
function menusGangLine(m) {
  return menusGangCounts(m)
    .map(n => ({ n, g: menusGang(m, n) }))
    .filter(x => x.g.sell)
    .map(
      ({ n, g }) =>
        `<span><span class="kp-n">${n}</span> <span>${esc(t('gangen'))}</span> <b>${esc(menusGangPrice(g))}</b></span>`
    )
    .join('');
}
function menusGangCells(g, n) {
  const min = g.complete ? '' : '≥ ';
  const target = Number(costData.settings.target_pct) || 30;
  return {
    picked: `${g.rows.length}/${n}`,
    cost: g.cost == null ? '–' : min + fcMoney(g.cost),
    pct: g.pct == null ? '–' : min + fcPct(g.pct),
    margin: g.cost != null && g.sell && g.complete ? fcMoney(g.sell - g.cost) : '–',
    over: g.pct != null && g.pct > target
  };
}

function menusGangsHtml(m) {
  const counts = menusGangCounts(m);
  const title = `<h3>${esc(t('Prijs per aantal gangen'))}</h3>`;
  if (!counts.length)
    return `<section class="mn-gangs">${title}<p>${esc(t('Zet minstens drie gerechten in dit menu. Dan vul je hier per aantal gangen een prijs in.'))}</p></section>`;
  if (!demoMode && !('course_prices' in m))
    return `<section class="mn-gangs">${title}<p>${esc(t('De database is nog niet bijgewerkt. Probeer het later nog eens.'))}</p></section>`;
  const edit = costCanEdit();
  const mid = escJs(String(m.id));
  const all = counts.map(n => ({ n, g: menusGang(m, n) }));
  const label = n => `${n} ${t('gangen')}`;
  const row = (name, key) =>
    `<tr><th scope="row">${esc(t(name))}</th>${all
      .map(({ n, g }) => {
        const c = menusGangCells(g, n);
        return `<td data-gang="${n}" data-cell="${key}"${key === 'pct' && c.over ? ' class="is-over"' : ''}>${esc(c[key])}</td>`;
      })
      .join('')}</tr>`;
  const dishes = menusDishesOf(m.id)
    .map(
      x =>
        `<tr><th scope="row" translate="no">${esc(x.d.name)}</th>${all.map(({ n, g }) => `<td><label class="mn-tick"><input type="checkbox" ${g.rows.some(r => r.i === x.i) ? 'checked' : ''} ${edit ? '' : 'disabled'} onchange="menusGangPick('${mid}', ${n}, '${escJs(String(x.i.id))}', this.checked)" aria-label="${esc(`${label(n)}: ${x.d.name}`)}"></label></td>`).join('')}</tr>`
    )
    .join('');
  const prices = `<tr class="mn-gang-price"><th scope="row">${esc(t('Prijs met btw'))}</th>${all.map(({ n, g }) => `<td><input inputmode="decimal" value="${esc(menusGangPrice(g))}" placeholder="–" ${edit ? '' : 'readonly'} onchange="menusGangSetPrice('${mid}', ${n}, this)" aria-label="${esc(`${t('Prijs met btw')}, ${label(n)}`)}"></td>`).join('')}</tr>`;
  return `<section class="mn-gangs" data-menu="${esc(String(m.id))}">${title}<p>${esc(t('Vink per aantal gangen aan welke gerechten erbij horen en vul de prijs in. Savour rekent de kostprijs uit.'))}</p><div class="mn-gangs-scroll"><table><thead><tr><td></td>${all.map(({ n }) => `<th scope="col"><b>${n}</b><span>${esc(t('gangen'))}</span></th>`).join('')}</tr></thead><tbody>${dishes}</tbody><tfoot>${row('Gekozen', 'picked')}${prices}${row('Kostprijs', 'cost')}${row('Foodcost %', 'pct')}${row('Marge', 'margin')}</tfoot></table></div></section>`;
}

// Alleen de getallen bijwerken: opnieuw tekenen zou een klik op het volgende vakje laten wegvallen.
function menusGangPaint(m) {
  document.querySelectorAll('.mn-gangs [data-cell]').forEach(td => {
    const n = Number(td.dataset.gang);
    const c = menusGangCells(menusGang(m, n), n);
    td.textContent = c[td.dataset.cell];
    td.classList.toggle('is-over', td.dataset.cell === 'pct' && c.over);
  });
  const line = document.querySelector('[data-gang-line]');
  if (line) line.innerHTML = menusGangLine(m);
}

let menusGangSaving = Promise.resolve(); // één tegelijk, zodat de laatste keuze wint
async function menusGangSave(m, n, changes) {
  const before = m.course_prices || {};
  m.course_prices = { ...before, [n]: { ...before[n], ...changes } };
  menusGangPaint(m);
  const save = async () => costWrite('cost_menus', { course_prices: m.course_prices }, { id: demoMode ? null : m.id });
  const saved = await (menusGangSaving = menusGangSaving.then(save, save));
  if (saved) return true;
  m.course_prices = { ...m.course_prices, [n]: before[n] || {} };
  costRefresh();
  return false;
}
async function menusGangPick(menuId, n, itemId, on) {
  if (!costCanEdit()) return costProNotice();
  const m = costData.menus.find(x => String(x.id) === String(menuId));
  if (!m) return;
  const now = menusGang(m, n).rows.map(x => String(x.i.id));
  return menusGangSave(m, n, { items: on ? [...new Set([...now, itemId])] : now.filter(x => x !== itemId) });
}
async function menusGangSetPrice(menuId, n, input) {
  if (!costCanEdit()) return costProNotice();
  const m = costData.menus.find(x => String(x.id) === String(menuId));
  if (!m) return;
  const v = String(input.value).trim() === '' ? null : fcInputNumber(input.value);
  if (v !== null && !(v >= 0)) return toast(t('Vul een bedrag in, bijvoorbeeld 24,50.'));
  const price = v ? Math.round(fcWithoutVat(v, Number(costData.settings.vat_pct ?? 9)) * 10000) / 10000 : null;
  await menusGangSave(m, n, { price });
  input.value = menusGangPrice(menusGang(m, n));
}

// ---- À la carte kaart: gerechten onder koppen (cost_menu_items.section), met de prijs erachter ----
const MENU_SECTIONS = ['Voorgerechten', 'Tussengerechten', 'Hoofdgerechten', 'Bijgerechten', 'Nagerechten'];

// De koppen in de volgorde van de kaart, elk met zijn gerechten. Wat geen kop heeft, staat achteraan.
function menusSectionsOf(menuId) {
  const groups = new Map();
  menusDishesOf(menuId).forEach(x => {
    const name = String(x.i.section || '').trim();
    if (!groups.has(name.toLowerCase())) groups.set(name.toLowerCase(), { name, rows: [] });
    groups.get(name.toLowerCase()).rows.push(x);
  });
  const list = [...groups.values()];
  return [...list.filter(g => g.name), ...list.filter(g => !g.name)];
}

// Twee kolommen op een breed scherm. De verdeling hangt alleen af van het aantal gerechten, zodat er niets
// verspringt als je een gerecht openklapt.
function menusCardHtml(menuId) {
  const groups = menusSectionsOf(menuId);
  const edit = costCanEdit();
  const size = g => g.rows.length + 1;
  const all = groups.reduce((s, g) => s + size(g), 0);
  const columns = [[], []];
  let used = 0;
  groups.forEach((g, n) => {
    columns[n > 0 && used + size(g) / 2 > all / 2 ? 1 : 0].push(g);
    used += size(g);
  });
  const section = g => {
    const title = g.name
      ? `<h3 class="mn-section">${edit ? `<button type="button" onclick="menusEditSection('${escJs(String(menuId))}', '${escJs(g.name)}')" title="${esc(fcT('Kop aanpassen'))}" translate="no">${esc(g.name)}</button>` : `<span translate="no">${esc(g.name)}</span>`}</h3>`
      : groups.length > 1
        ? `<h3 class="mn-section is-none"><span>${esc(t('Nog zonder kop'))}</span></h3>`
        : '';
    return `<section>${title}${g.rows.map((x, n) => menusCourseHtml(x, 0, n === 0, n === g.rows.length - 1, true)).join('')}</section>`;
  };
  const filled = columns.filter(c => c.length);
  return `<div class="mn-carte${filled.length > 1 ? ' is-two' : ''}">${filled.map(c => `<div>${c.map(section).join('')}</div>`).join('')}</div>`;
}

// De prijs zoals de gast hem ziet: met btw. Het is dezelfde verkoopprijs als in Foodcost (daar zonder btw).
function menusPriceIn(d) {
  const sell = Number(d.sell_price);
  return sell > 0 ? Math.round(fcWithVat(sell, Number(costData.settings.vat_pct ?? 9)) * 100) / 100 : null;
}
function menusPriceText(d) {
  const v = menusPriceIn(d);
  return v == null ? '' : fcMoney(v).replace(/[^\d.,]/g, '');
}

async function menusSetPrice(dishId, value) {
  if (!costCanEdit()) return costProNotice();
  const d = costDish(dishId);
  if (!d) return;
  const n = String(value).trim() === '' ? null : fcInputNumber(value);
  if (n !== null && !(n >= 0)) return toast(t('Vul een bedrag in, bijvoorbeeld 24,50.'));
  const vat = Number(costData.settings.vat_pct ?? 9);
  const sell_price = n ? Math.round(fcWithoutVat(n, vat) * 10000) / 10000 : null;
  if (!(await saveCostDish(d, { sell_price }))) return;
  // Alleen de prijs op de kaart bijwerken: opnieuw tekenen zou een klik op een knop ernaast laten wegvallen.
  const tag = [...document.querySelectorAll('.mn-course')]
    .find(x => x.dataset.dish === String(dishId))
    ?.querySelector('.mn-price-tag');
  if (tag) tag.textContent = menusPriceText(d);
}

async function menusSaveOrder(items) {
  for (const [n, x] of items.entries()) {
    if (x.position === n) continue;
    if (!(await costWrite('cost_menu_items', { position: n }, { id: x.id }))) return false;
    x.position = n;
  }
  return true;
}

// Vraagt de kop. Geeft de naam, '' voor geen kop, of null bij annuleren.
async function menusAskSection(menuId, current = '') {
  const used = menusSectionsOf(menuId)
    .map(g => g.name)
    .filter(Boolean);
  const has = name => used.some(x => x.toLowerCase() === name.toLowerCase());
  const names = [...used, ...MENU_SECTIONS.map(x => t(x)).filter(x => !has(x))];
  const pick = await askChoice(t('Onder welke kop staat dit gerecht?'), [
    ...names.map(x => ({ value: 'n:' + x, label: x, primary: x.toLowerCase() === current.toLowerCase() })),
    { value: 'new', label: t('Andere kop…'), icon: 'plus' },
    { value: 'none', label: t('Zonder kop') }
  ]);
  if (pick == null) return null;
  if (pick === 'none') return '';
  if (pick !== 'new') return pick.slice(2);
  const name = await askText(t('Naam van de kop, bijvoorbeeld Om te delen'), '');
  return name === null ? null : name.trim().slice(0, 80);
}

// Een gerecht onder een kop zetten: achteraan in die kop. Een nieuwe vaste kop komt op zijn logische plek
// (Voorgerechten vóór Hoofdgerechten), een eigen kop achteraan.
async function menusPutInSection(item, name) {
  if (String(item.section || '') !== name) {
    if (!(await costWrite('cost_menu_items', { section: name }, { id: item.id }))) return false;
    item.section = name;
  }
  const groups = menusSectionsOf(item.menu_id).map(g => ({ name: g.name, items: g.rows.map(x => x.i) }));
  const at = groups.findIndex(g => g.items.includes(item));
  const own = groups[at];
  own.items = [...own.items.filter(x => x !== item), item];
  const rank = x => MENU_SECTIONS.findIndex(s => t(s).toLowerCase() === x.toLowerCase());
  if (own.items.length === 1 && rank(name) >= 0) {
    groups.splice(at, 1);
    const next = groups.findIndex(g => rank(g.name) > rank(name));
    groups.splice(next < 0 ? at : next, 0, own);
  }
  return menusSaveOrder(groups.flatMap(g => g.items));
}

async function menusChangeSection(itemId) {
  if (!costCanEdit()) return costProNotice();
  const it = costData.menuItems.find(i => String(i.id) === String(itemId));
  if (!it) return;
  const name = await menusAskSection(it.menu_id, it.section || '');
  if (name === null || name === String(it.section || '')) return;
  await menusPutInSection(it, name);
  renderMenus();
}

async function menusEditSection(menuId, name) {
  if (!costCanEdit()) return costProNotice();
  const groups = menusSectionsOf(menuId);
  const at = groups.findIndex(g => g.name === name);
  if (at < 0) return;
  const pick = await askChoice(name, [
    { value: 'name', label: t('Naam aanpassen'), icon: 'edit', primary: true },
    ...(at > 0 ? [{ value: 'up', label: t('Omhoog'), icon: 'up' }] : []),
    ...(groups[at + 1]?.name ? [{ value: 'down', label: t('Omlaag'), icon: 'down' }] : [])
  ]);
  if (pick == null) return;
  if (pick === 'name') {
    const v = await askText(t('Naam van de kop'), name);
    const next = v?.trim().slice(0, 80);
    if (!next || next === name) return;
    for (const { i } of groups[at].rows) {
      if (!(await costWrite('cost_menu_items', { section: next }, { id: i.id }))) break;
      i.section = next;
    }
  } else {
    groups.splice(at + (pick === 'up' ? -1 : 1), 0, groups.splice(at, 1)[0]);
    await menusSaveOrder(groups.flatMap(g => g.rows.map(x => x.i)));
  }
  renderMenus();
}

// Een gerecht op de menukaart: de naam met daaronder de componenten in één rustige regel (het stuk vóór de komma,
// zonder hoeveelheid). Een klik klapt het open; er staat er altijd maar één open.
function menusCourseHtml({ i, d }, number, first, last, carte = false) {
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
  const head = `<button type="button" class="mn-course-head" aria-expanded="${open}" onclick="menusToggleDish('${did}')">${number ? `<span class="mn-course-n"><span>${esc(t('Gang'))}</span> <span class="kp-n">${number}</span></span>` : ''}${carte ? `<span class="mn-dish-line"><b translate="no">${esc(d.name)}</b><i></i><span class="mn-price-tag">${esc(menusPriceText(d))}</span></span>` : `<b translate="no">${esc(d.name)}</b>`}${open ? '' : `<span class="mn-course-line">${line || esc(t('nog geen componenten'))}</span>${state}`}</button>`;
  return `<article class="mn-course${open ? ' is-open' : ''}" data-dish="${esc(d.id)}">${head}${open ? menusDishHtml(i, d, first, last, carte) : ''}</article>`;
}

// Het opengeklapte gerecht: per component de hoeveelheid en de naam. De partie kiest de kok pas bij mep-lijsten maken.
function menusDishHtml(i, d, first, last, carte) {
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
    ? `<div class="mn-dish-actions"><button type="button" class="btn btn-sm" onclick="menusAddRecipe('${did}')">${esc(t('Recept toevoegen'))}</button><button type="button" class="btn btn-sm" onclick="menusAddIngredient('${did}')">${esc(t('Ingrediënt toevoegen'))}</button></div><div class="mn-dish-more"><button type="button" class="btn-quiet" onclick="menusMoveDish('${item}', -1)" ${first ? 'disabled' : ''}>↑ <span>${esc(t('Omhoog'))}</span></button><button type="button" class="btn-quiet" onclick="menusMoveDish('${item}', 1)" ${last ? 'disabled' : ''}>↓ <span>${esc(t('Omlaag'))}</span></button>${carte ? `<button type="button" class="btn-quiet" onclick="menusChangeSection('${item}')">${esc(t('Andere kop'))}</button>` : ''}<button type="button" class="btn-quiet" onclick="menusRenameDish('${did}')">${esc(t('Naam aanpassen'))}</button><button type="button" class="btn-quiet kp-danger" onclick="menusRemoveDish('${item}')">${esc(t('Uit dit menu halen'))}</button></div>`
    : '';
  const price =
    carte && edit
      ? `<label class="mn-price"><span>${esc(t('Prijs op de kaart, met btw'))}</span><input inputmode="decimal" value="${esc(menusPriceText(d))}" placeholder="${esc(fcT('bijv. 24,50'))}" onchange="menusSetPrice('${did}', this.value)"></label>`
      : '';
  return `<div class="mn-dish">${price}${parts}${actions}</div>`;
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
  const isCard = costData.menus.find(x => String(x.id) === String(it.menu_id))?.kind !== 'arrangement';
  const order = (isCard ? menusSectionsOf(it.menu_id).flatMap(g => g.rows) : menusDishesOf(it.menu_id)).map(x => x.i);
  const from = order.indexOf(it);
  if (!order[from + dir]) return;
  order.splice(from + dir, 0, order.splice(from, 1)[0]);
  await menusSaveOrder(order);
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
  const saved = await menusCreate();
  if (saved) menusOpen(saved.id);
}

// Eerst de soort: een gangenmenu en een à la carte kaart zien er anders uit en rekenen anders.
function menusAskKind(message) {
  return askChoice(message, [
    {
      value: 'arrangement',
      icon: 'utensils',
      label: t('Gangenmenu'),
      hint: t('Iedereen eet dezelfde gangen, met één vaste prijs.')
    },
    {
      value: 'kaart',
      icon: 'book',
      label: t('À la carte kaart'),
      hint: t('Losse gerechten onder koppen als Voorgerechten en Hoofdgerechten, elk met een eigen prijs.')
    }
  ]);
}

// Nieuw menu (ook gebruikt door Foodcost → Menu's).
async function menusCreate() {
  if (!costCanEdit()) return costProNotice();
  const kind = await menusAskKind(t('Wat wil je maken?'));
  if (kind == null) return null;
  const name = await askText(t(kind === 'kaart' ? 'Naam van de kaart' : 'Naam van het menu'), '');
  if (name === null || !name.trim()) return null;
  const row = { name: name.trim(), kind };
  if (!demoMode) row.user_id = currentUser.id;
  const saved = await costWrite('cost_menus', row);
  if (saved) costData.menus.push(saved);
  return saved;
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
  // Op een à la carte kaart meteen de kop vragen; annuleren mag, dan staat het gerecht onder 'Nog zonder kop'.
  if (costData.menus.find(m => String(m.id) === String(menuId))?.kind !== 'arrangement') {
    const name = await menusAskSection(menuId);
    if (name) await menusPutInSection(saved, name);
  }
  return true;
}

async function menusAddDish(menuId) {
  if (!costCanEdit()) return costProNotice();
  const inMenu = new Set(menusDishesOf(menuId).map(x => x.d.id));
  const free = costData.dishes.filter(d => !d.archived && !inMenu.has(d.id));
  let id = 'new';
  if (free.length) {
    id = await askChoice(t('Welk gerecht?'), [
      { value: 'new', label: t('Nieuw gerecht'), icon: 'plus', primary: true },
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
      `${d?.name || ''}\n\n${t('Dit gerecht uit dit menu halen? Het gerecht zelf blijft bestaan, ook bij Kostprijs.')}`,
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
  const part = r ? await menusAskPart(r) : null;
  if (part) await menusSaveParts(d, [...d.components, part]);
}

// Hoeveel van dit recept op één bord? Geeft het component, of null bij annuleren.
async function menusAskPart(r) {
  const y = fcYieldAmount(r.yield);
  const suggestion = y && (y.kind === 'g' || y.kind === 'ml') ? '' : '1 ' + t('portie');
  const amount = await askText(
    `${r.title}\n\n${t('Hoeveel gaat er op één bord? Bijvoorbeeld 1 portie, 40 ml of 120 g. Het recept levert:')} ${r.yield || '–'}`,
    suggestion
  );
  if (amount === null || !amount.trim()) return null;
  if (!parseIngredientAmount(amount.trim())) {
    toast(t('Begin met een hoeveelheid, bijvoorbeeld 1 portie of 40 ml.'));
    return null;
  }
  const post = menusLastPost(r.id);
  return { line: `${amount.trim()} ${r.title}`, recipe_id: String(r.id), ...(post ? { post } : {}) };
}

// Knop "In menu zetten" bij een recept: welk menu, welk gerecht, hoeveel per bord. Pas als alles is ingevuld wordt er
// iets opgeslagen.
async function recipeToMenu(recipeId) {
  const r = findRecipe(recipeId);
  if (!r) return;
  if (!costCanEdit()) return costProNotice();
  await ensureFoodcost();
  if (costData.missing || costData.dishesMissing)
    return toast(t('De database is nog niet bijgewerkt. Probeer het later nog eens.'));
  const menus = costData.menus.filter(m => !m.archived);
  let menuId = 'new';
  if (menus.length) {
    menuId = await askChoice(t('In welk menu?'), [
      ...menus.map(m => ({ value: String(m.id), label: m.name })),
      { value: 'new', label: t('Nieuw menu'), icon: 'plus' }
    ]);
    if (menuId == null) return;
  }
  if (menuId === 'new') {
    const made = await menusCreate();
    if (!made) return;
    menuId = String(made.id);
  }
  const dishes = menusDishesOf(menuId).map(x => x.d);
  let dishId = 'new';
  if (dishes.length) {
    dishId = await askChoice(`${r.title}\n\n${t('Bij welk gerecht hoort dit?')}`, [
      { value: 'new', label: t('Nieuw gerecht'), icon: 'plus', primary: true },
      ...dishes.map(d => ({ value: String(d.id), label: d.name }))
    ]);
    if (dishId == null) return;
  }
  let name = '';
  if (dishId === 'new') {
    name = (await askText(t('Naam van het gerecht, zoals op de kaart'), r.title))?.trim();
    if (!name) return;
  }
  const part = await menusAskPart(r);
  if (!part) return;
  if (dishId === 'new') {
    const d = await saveCostDish({ id: '', name, components: [], choices: {} }, { name, components: [part] });
    if (!d || !(await menusPutDish(menuId, d.id))) return;
    dishId = String(d.id);
  } else {
    const d = costDish(dishId);
    if (!d || !(await saveCostDish(d, { components: [...d.components, part] }))) return;
  }
  const m = costData.menus.find(x => String(x.id) === String(menuId));
  const next = await askChoice(`${r.title}\n\n${t('Staat nu in het menu:')} ${m.name}`, [
    { value: 'open', label: t('Menu openen'), icon: 'utensils', primary: true },
    { value: 'stay', label: t('Verder met dit recept'), icon: 'book' }
  ]);
  if (next !== 'open') return;
  menusOpenId = String(menuId);
  menusDishOpen = dishId;
  menusTab = 'card';
  go('menus');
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

// Bekende partieën: uit je gerechten en de namen van je eigen mep-lijsten.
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

// mep-lijsten maken: per partie een eigen mep-lijst (bestaande lijst met dezelfde naam wordt aangevuld).
// Kaart (à la carte): in de lijst een kaart per gerecht, zodat je per gerecht de couverts invult.
// Arrangement: één kaart met de naam van het menu (iedereen eet alles) en een kopje per gerecht.
// De partieën vult de kok hier in, niet op de menukaart: per gerecht in één keer, of per component apart.
// Wat leeg blijft, komt niet op een mep-lijst. Savour onthoudt de keuze bij het component.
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
    `<h2 class="sv-dialog-title">${esc(t('Mep-lijsten maken'))}</h2><p class="kp-why">${esc(t('Welke partie maakt wat? Elke partie krijgt een eigen mep-lijst; een lijst met dezelfde naam vult Savour aan. Wat leeg blijft, komt niet op een lijst.'))}</p><form class="mn-mep" novalidate onsubmit="event.preventDefault();menusMepSubmit(this, '${escJs(m.id)}')"><datalist id="mnPosts">${menusKnownPosts()
      .map(p => `<option value="${esc(p)}"></option>`)
      .join(
        ''
      )}</datalist>${groups}<div class="kp-actions mn-mep-actions"><button type="submit" class="btn gold">${esc(t('Mep-lijsten maken'))}</button></div></form>`,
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
    `${t('Mep-lijsten klaar')}: ${done.map(l => l.name).join(', ')}. ${added} ${t(added === 1 ? 'onderdeel toegevoegd; wat er al stond, bleef staan.' : 'onderdelen toegevoegd; wat er al stond, bleef staan.')}`,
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
