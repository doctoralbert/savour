// Foodcost: de schermen (2026-11-24). Rekenen: foodcost.js; laden en opslaan: foodcost-data.js.
//
// 1. Recept → blok "Kostprijs" onder de allergenen: prijs per portie, foodcost %, marge, verkoopprijs en doel, en
//    per regel het bedrag. Klik op een bedrag: waar het vandaan komt (openCostLine).
// 2. Venster per kostproduct: prijs per verpakking, leverancier, opbrengst, gewicht per stuk, historie.
// 3. Foodcost: gerechten, ingrediënten, leveranciers, menu's (met menu engineering) en instellingen.
//
// Betrouwbaar: een regel zonder prijs, opbrengst of omrekening is "nog niet compleet" en het totaal heet dan
// "minstens". Savour vult nooit zelf een prijs of hoeveelheid in; het recept verandert nooit door de calculator.

let costTab = null; // null: kies bij openen (Overzicht)
let costFilter = 'all';
let costDishGroups = new Set(); // menu's die op het tabblad Gerechten openstaan
// Open venster voor vernieuwen en Terug (viewSubState in navigation.js): { d: gerecht-id } of { k: recept-id }.
// Blijft staan als er een venster overheen komt (bijv. een regel van het gerecht) en verdwijnt bij sluiten.
let costOpenFrom = null;
let costReopen = null; // na vernieuwen of Terug: dit venster weer openen zodra de prijzen er zijn
let costSearch = ''; // zoeken in het tabblad Recepten
let costShowAll = false;
const COST_LIST_STEP = 150;

// Tekst voor een attribuut dat de vertaler niet vanzelf vertaalt (data-label op de telefoon).
const fcT = s => (typeof translateText === 'function' && translateText(s)) || s;

// ---- Getallen ----
function fcLocale() {
  return { nl: 'nl-NL', en: 'en-GB', de: 'de-DE', es: 'es-ES', fr: 'fr-FR' }[currentLanguage] || 'nl-NL';
}
function fcMoney(n, digits = 2) {
  if (!Number.isFinite(n)) return '–';
  return new Intl.NumberFormat(fcLocale(), {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(n);
}
// Prijs per gram of milliliter is klein: dan meer cijfers achter de komma.
function fcUnitMoney(n) {
  return fcMoney(n, n > 0 && n < 0.1 ? 4 : 2);
}
function fcPct(n) {
  return Number.isFinite(n) ? `${formatNumber(Math.round(n * 10) / 10)}%` : '–';
}
function fcQty(value, unit) {
  if (unit === 'g' && value >= 1000) return `${formatNumber(value / 1000)} kg`;
  if (unit === 'ml' && value >= 1000) return `${formatNumber(value / 1000)} l`;
  const v = formatNumber(Math.round(value * 100) / 100);
  return unit === 'stuk' ? `${v} ${t(value === 1 ? 'stuk' : 'stuks')}` : `${v} ${unit}`;
}
function fcInputNumber(v) {
  const n = parseAmount(String(v ?? '').replace(/[€\s%]/g, ''));
  return Number.isFinite(n) ? n : null;
}
function fcNum(v) {
  return v == null || v === '' ? '' : String(v).replace('.', scaleDecimalComma() ? ',' : '.');
}

function costTarget(rc) {
  return Number(rc?.target_pct) || Number(costData.settings.target_pct) || 30;
}
function costVat(rc) {
  return rc?.vat_pct != null ? Number(rc.vat_pct) : Number(costData.settings.vat_pct ?? 9);
}

// Korte uitleg van een open regel, voor naast de regel.
function costStatusText(x) {
  return (
    {
      'geen-prijs': 'prijs invullen',
      'geen-product': 'prijs invullen',
      'geen-hoeveelheid': 'geen hoeveelheid',
      eenheid:
        x.steps?.need === 'density'
          ? 'gewicht per liter?'
          : x.steps?.need === 'stuk'
            ? 'gewicht per stuk?'
            : x.steps?.need === 'opbrengst'
              ? 'omrekening?'
              : 'gewicht per ' + x.steps?.need + '?',
      'basisrecept-open': 'basisrecept niet compleet',
      indicatie: 'indicatie',
      'geen-opbrengst': 'opbrengst basisrecept?',
      kring: 'kring',
      overgeslagen: 'telt niet mee',
      vast: 'vast bedrag'
    }[x.status] || ''
  );
}

// ---- 1. Kostprijs van een recept: venster onder het ⋯-menu van het recept ----
// Niet op de receptpagina zelf (besluit eigenaar 24-11-2026): wie in de keuken een recept opent, ziet geen prijzen.
async function openRecipeCostDialog(id = currentId) {
  const r = findRecipe(id);
  if (!r) return;
  document.querySelector('.rp-more')?.removeAttribute('open');
  if (!costCanEdit() && !costVisible()) return costProNotice();
  await ensureFoodcost();
  if (costData.missing)
    return toast(
      t('De foodcost calculator staat klaar, maar de database is nog niet bijgewerkt. Probeer het later nog eens.')
    );
  const c = costOfRecipe(r);
  const rc = costRecipeSettings(r.id);
  const el = costDialog(
    `<h2 class="sv-dialog-title"><span>${esc(t('Kostprijs'))}</span> · <span translate="no">${esc(r.title)}</span></h2><div class="rp-cost">${recipeCostBody(r, c, rc)}</div>`,
    'kp-recipe'
  );
  el.dataset.recipe = String(r.id);
  costOpenFrom = { k: String(r.id) };
  rememberViewState();
}

function recipeCostBody(r, c, rc) {
  const edit = costCanEdit();
  const rid = escJs(r.id);
  const min = c.complete ? '' : `<em>${t('minstens')}</em>`;
  const per = c.perPortion;
  // Per liter of kilo: handig voor een basisrecept (fond, saus, deeg) dat in gerechten terugkomt.
  const y = fcYieldAmount(r.yield);
  const perBase = y && (y.kind === 'g' || y.kind === 'ml') ? (c.total / y.value) * 1000 : null;
  const figures = [
    `<div class="kp-fig"><span>${t('Per portie')}</span><b>${per != null ? min + fcMoney(per) : '–'}</b>${per != null ? `<small><span class="kp-n">${formatNumber(c.portions.value)}</span> <span>${esc(t('porties'))}</span></small>` : ''}</div>`,
    `<div class="kp-fig"><span>${t('Totaal')}</span><b>${min}${fcMoney(c.total)}</b>${r.yield ? `<small translate="no">${esc(r.yield)}</small>` : ''}</div>`,
    perBase != null &&
      `<div class="kp-fig"><span>${t(y?.kind === 'ml' ? 'Per liter' : 'Per kilo')}</span><b>${min + fcMoney(perBase)}</b></div>`
  ]
    .filter(Boolean)
    .join('');
  const portionsAsk =
    per == null
      ? `<p class="kp-ask">${icon('alert', { size: 14 })}<span>${esc(t('Hoeveel porties levert dit recept? Dan rekent Savour de prijs per portie uit.'))}</span>${edit ? `<button type="button" class="btn-quiet" onclick="askCostPortions('${rid}')">${t('Porties invullen')}</button>` : ''}</p>`
      : c.portions.source === 'kok' && edit
        ? `<p class="kp-note">${esc(t('Porties door jou ingevuld bij de kostprijs.'))} <button type="button" class="btn-quiet" onclick="askCostPortions('${rid}')">${t('Aanpassen')}</button></p>`
        : '';
  const scaled = window._savourScaled?.recipe?.id === r.id ? window._savourScaled.factor : 1;
  const scaledNote =
    scaled !== 1
      ? `<p class="kp-note kp-scaled"><span>${esc(t('Omgerekend'))}</span> × <span class="kp-n">${formatNumber(scaled)}</span>: <b>${c.complete ? '' : `<span>${esc(t('minstens'))}</span> `}<span class="kp-n">${fcMoney(c.total * scaled)}</span></b></p>`
      : '';
  return `<div class="kp-figures">${figures}</div>${portionsAsk}${scaledNote}${costLinesHtml(r, c, scaled)}<p class="rp-allergens-source">${esc(t('Prijzen zonder btw. Alleen jij ziet je prijzen, ook in een keukenteam.'))}</p><p class="rp-allergens-links"><button type="button" class="btn-quiet" onclick="closeCostDialog();go('foodcost')">${t('Alle prijzen')}</button></p>`;
}

// De regels van een recept of gerecht met hun bedrag; klik: waar het bedrag vandaan komt.
// removable: bij een gerecht een kruisje per onderdeel om het van het bord te halen.
function costLinesHtml(r, c, scaled = 1, removable = false) {
  const rid = escJs(r.id);
  const open = c.lines.filter(x => !FC_DONE.has(x.status)).length;
  const openNote = open
    ? `<p class="rp-allergens-open">${icon('alert', { size: 14 })}<span><span>${esc(t('Nog niet compleet'))}</span>: <b>${open}</b> <span>${esc(t(open === 1 ? 'regel' : 'regels'))}</span>. <span>${esc(t('Het totaal is daarom een ondergrens; Savour telt nooit een ontbrekende prijs als € 0.'))}</span></span></p>`
    : '';
  const indNote = c.indicated
    ? `<p class="kp-ind-note">${icon('info', { size: 14 })}<span><span class="kp-n">${c.indicated}</span> <span>${esc(t(c.indicated === 1 ? 'regel rust op een Savour-indicatie: een gemiddelde horecaprijs, niet je eigen inkoopprijs.' : 'regels rusten op een Savour-indicatie: een gemiddelde horecaprijs, niet je eigen inkoopprijs.'))}</span></span></p>`
    : '';
  return `${openNote}${indNote}<ul class="kp-lines">${c.lines
    .map(x => {
      const i = r.ingredients.indexOf(x.line);
      const done = FC_DONE.has(x.status);
      const amount =
        x.status === 'indicatie' || x.steps?.sub?.indicated
          ? `<span class="kp-ind">${esc(t('indicatie'))}</span><b>≈ ${fcMoney(x.cost * scaled)}</b>`
          : done && x.status !== 'overgeslagen'
            ? `<b>${fcMoney(x.cost * scaled)}</b>`
            : `<span class="${done ? 'kp-chip-quiet' : 'kp-chip'}">${esc(t(costStatusText(x)))}</span>`;
      const extra =
        x.status === 'vast'
          ? `<small>${esc(t('vast bedrag'))}</small>`
          : x.steps?.weightHint
            ? `<small>${esc(t('gangbaar gewicht'))}</small>`
            : '';
      const field = removable ? costAmountInput(r.id, i, x.line) : '';
      const name = removable ? fcLineParts(x.line).name : x.line;
      return `<li>${field}<button type="button" onclick="openCostLine('${rid}', ${i})"><span class="kp-line-name" translate="no">${esc(name)}</span>${extra}${amount}</button>${removable ? `<button type="button" class="btn-quiet kp-line-x" onclick="removeDishPart('${rid}', ${i})" aria-label="${esc(t('Verwijderen'))}">×</button>` : ''}</li>`;
    })
    .join('')}</ul>`;
}

async function askCostPortions(id) {
  if (!costCanEdit()) return costProNotice();
  const now = costRecipeSettings(id)?.portions;
  const v = await askText(
    t('Hoeveel porties levert dit recept? Leeg laten: Savour gebruikt de opbrengst van het recept.'),
    now ? fcNum(now) : ''
  );
  if (v === null) return;
  const n = v.trim() === '' ? null : fcInputNumber(v);
  if (n !== null && !(n > 0)) return toast(t('Vul een aantal in, bijvoorbeeld 12.'));
  if (await saveCostRecipe(id, { portions: n })) costRefresh();
}

function costProNotice() {
  toast(t('Prijzen invullen kan met Savour Pro.'));
}

// Alles wat kosten toont opnieuw tekenen (recept, Foodcost, MEP).
function costRefresh() {
  const active = document.querySelector('#appShell .view.active')?.id;
  // Het venster Kostprijs van een recept staat open: opnieuw tekenen met de nieuwe getallen.
  const open = $('costDialog');
  if (open?.querySelector('.kp-recipe') && open.dataset.recipe) openRecipeCostDialog(open.dataset.recipe);
  if (open?.querySelector('.kp-dish') && open.dataset.dish) openDishEditor(open.dataset.dish);
  if (active === 'foodcost') renderFoodcost();
  if (active === 'menus') renderMenus();
  if (active === 'mep') renderMepCost();
}

// ---- Herleiding van één regel ----
function openCostLine(recipeId, index) {
  const r = costFindRecipe(recipeId);
  if (!r) return;
  const line = r.ingredients[index];
  const c = costOfRecipe(r);
  const x = c.lines.find(l => l.line === line);
  if (!x) return;
  const edit = costCanEdit();
  const s = x.steps || {};
  const rid = escJs(r.id);
  const key = escJs(x.key);
  const rows = [];
  const row = (label, value) =>
    rows.push(`<div class="kp-trace-row"><span>${esc(t(label))}</span><span>${value}</span></div>`);
  if (s.recipe) {
    row(
      'Basisrecept',
      `<button type="button" class="btn-quiet" onclick="openRecipeFromCost('${escJs(s.recipe.id)}')" translate="no">${esc(s.recipe.title)}</button>`
    );
    if (s.sub) row('Kosten basisrecept', `${s.sub.complete ? '' : esc(t('minstens')) + ' '}${fcMoney(s.sub.total)}`);
    if (s.yieldAmount) row('Opbrengst basisrecept', `<span translate="no">${esc(s.recipe.yield)}</span>`);
    if (s.amount) row('Gebruikt', `<span translate="no">${esc(s.amount.text)}</span>`);
    if (s.share != null) row('Deel van het basisrecept', fcPct(s.share * 100));
  } else {
    if (s.product) row('Product', `<b translate="no">${esc(s.product.name)}</b>`);
    if (s.price) {
      const sup = s.supplier ? ` · <span translate="no">${esc(s.supplier.name)}</span>` : '';
      row(
        'Inkoopprijs',
        `<span class="kp-n">${fcMoney(Number(s.price.price))}</span> <span>${esc(t('voor'))}</span> <span translate="no">${esc(s.price.pack_text || fcQty(Number(s.price.pack_qty), s.price.pack_unit))}</span>${sup} <small>${esc(costDate(s.price.valid_from))}</small>`
      );
    }
    if (s.dishPrice) row('Geldt voor', esc(t('alleen dit gerecht')));
    if (s.unitPrice) {
      if (s.unitPrice.discount) row('Korting leverancier', fcPct(s.unitPrice.discount));
      const u = s.unitPrice.unit;
      row(
        'Prijs per eenheid',
        u === 'stuk'
          ? `<span class="kp-n">${fcUnitMoney(s.unitPrice.perUnit)}</span> <span>${esc(t('per stuk'))}</span>`
          : `<span class="kp-n">${fcMoney(s.unitPrice.perUnit * 1000)}</span> <span>${esc(t(u === 'g' ? 'per kg' : 'per liter'))}</span> <small>(${fcUnitMoney(s.unitPrice.perUnit)}/${u})</small>`
      );
    }
    if (s.amount)
      row(
        'In het recept',
        `<span translate="no">${esc(s.amount.text)}</span>${s.amount.range ? ` <small>${esc(t('(hoogste waarde)'))}</small>` : ''}`
      );
    if (s.weightHint)
      row(
        'Gangbaar gewicht',
        `<span class="kp-n">${esc(costWeightText(s.weightHint, s.weightHint.need))}</span>${s.weightHint.usda ? ' <small>(USDA)</small>' : ''}`
      );
    if (s.used != null && s.unitPrice) row('Omgerekend', fcQty(s.used, s.unitPrice.unit));
    if (s.indication) {
      const u = s.indication.unit;
      const per = u === 'stuk' ? s.indication.per_unit : s.indication.per_unit * 1000;
      row(
        'Savour-indicatie',
        `<span class="kp-n">${fcMoney(per)}</span> <span>${esc(t(u === 'g' ? 'per kg' : u === 'ml' ? 'per liter' : 'per stuk'))}</span> · ${s.indication.kitchens > 0 ? `<span>${esc(t('mediaan van'))}</span> <span class="kp-n">${s.indication.kitchens}</span> <span>${esc(t('keukens'))}</span>` : `<span>${esc(t('richtprijs van Savour'))}</span>`}${s.indication.newest ? ` · <small>${esc(costDate(s.indication.newest))}</small>` : ''}`
      );
      if (s.used != null) row('Omgerekend', fcQty(s.used, u));
    }
    if (x.status === 'ok')
      row(
        'Opbrengst na schoonmaken',
        s.yieldPct
          ? `<span class="kp-n">${fcPct(s.yieldPct)}</span> → <span>${esc(t('inkoop'))}</span> <span class="kp-n">${fcQty(s.bought, s.unitPrice.unit)}</span>`
          : `<small>${esc(t('niet ingevuld, gerekend met 100%'))}</small>`
      );
  }
  if (s.water) row('Kraanwater', esc(t('kost niets')));
  if (s.seasoning) row('Zout en peper', esc(t('vast bedrag uit je instellingen')));
  const total = FC_DONE.has(x.status)
    ? `<div class="kp-trace-total"><span>${esc(t(x.status === 'overgeslagen' ? 'Telt bewust niet mee' : x.status === 'indicatie' ? 'Indicatie voor deze regel' : 'Kosten van deze regel'))}</span><b>${x.status === 'overgeslagen' ? '' : (x.status === 'indicatie' ? '≈ ' : '') + fcMoney(x.cost)}</b></div>${x.status === 'indicatie' ? `<p class="kp-why">${esc(t('Je hebt hier zelf nog geen prijs voor. Savour rekent daarom met een gemiddelde horecaprijs. Vul je eigen inkoopprijs in voor een exacte kostprijs.'))}</p>` : ''}`
    : `<div class="kp-trace-total is-open"><span>${esc(t('Nog niet compleet'))}</span><b>${esc(t(costStatusText(x)))}</b></div>`;
  const why = {
    'geen-product': 'Savour weet nog niet wat je hiervoor betaalt. Vul de prijs in zoals op je factuur.',
    'geen-prijs': 'Er staat nog geen prijs bij dit product.',
    'geen-hoeveelheid':
      'Er staat geen hoeveelheid in deze regel. Kies of hij niet meetelt of een vast bedrag krijgt, of zet een hoeveelheid in het recept.',
    eenheid:
      s.need === 'density'
        ? 'Het recept rekent in liters of lepels, de prijs in kilo’s (of andersom). Vul in hoeveel 1 liter weegt.'
        : s.need === 'stuk'
          ? 'Het recept rekent in stuks, de prijs in kilo’s (of andersom). Vul in hoeveel 1 stuk weegt.'
          : s.need === 'opbrengst'
            ? 'De hoeveelheid past niet bij de opbrengst van het basisrecept (bijvoorbeeld gram tegenover liter). Vul bij het basisrecept in hoeveel 1 liter weegt.'
            : 'Vul in hoeveel deze eenheid weegt.',
    'basisrecept-open': 'Het basisrecept is zelf nog niet compleet. Open het en vul daar de ontbrekende prijzen in.',
    'geen-opbrengst': 'Het basisrecept heeft geen opbrengst die Savour kan lezen, zoals "2 liter" of "10 porties".',
    kring: 'Dit basisrecept gebruikt dit recept zelf weer. Savour telt het daarom niet mee.'
  }[x.status];
  const product = s.product || null;
  const actions = [
    r.dish
      ? `<button type="button" class="btn-quiet" onclick="openDishEditor('${rid}')">← ${esc(t('Gerecht'))}</button>`
      : `<button type="button" class="btn-quiet" onclick="openRecipeCostDialog('${rid}')">← ${esc(t('Kostprijs'))}</button>`
  ];
  if (edit && s.dishPrice)
    actions.push(
      `<button type="button" class="btn gold" onclick="askDishPrice('${rid}', '${key}')">${esc(t('Prijs aanpassen'))}</button>`,
      `<button type="button" class="btn" onclick="setCostChoice('${rid}', '${key}', null)">${esc(t('Mijn prijslijst gebruiken'))}</button>`
    );
  if (edit && !s.recipe && !s.dishPrice)
    actions.push(
      `<button type="button" class="btn gold" onclick="closeCostDialog();openCostProductEditor({ id: '${escJs(product?.id || '')}', key: '${key}', line: '${escJs(line)}', recipeId: '${rid}' })">${esc(t(product ? 'Prijs of product aanpassen' : 'Prijs invullen'))}</button>`
    );
  // Opbrengst van het basisrecept ontbreekt: hier meteen invullen.
  if (edit && s.recipe && x.status === 'geen-opbrengst' && isOwnRecipe(s.recipe))
    actions.push(
      `<button type="button" class="btn gold" onclick="askCostYield('${escJs(s.recipe.id)}')">${esc(t('Opbrengst invullen'))}</button>`
    );
  const weight = edit && product && s.weightHint?.need !== 'snufje' ? s.weightHint : null;
  if (weight)
    actions.push(
      `<button type="button" class="btn" onclick="useCostWeight('${escJs(product.id)}', '${escJs(weight.need)}', ${Number(weight.value)})">${esc(t('Gangbaar gewicht overnemen'))}: <span class="kp-n">${esc(costWeightText(weight, weight.need))}</span></button>`
    );
  if (edit && s.recipe && x.status === 'eenheid' && s.need === 'opbrengst')
    actions.push(
      `<button type="button" class="btn gold" onclick="closeCostDialog();askCostDensity('${escJs(s.recipe.id)}')">${esc(t('Gewicht per liter invullen'))}</button>`
    );
  if (edit) {
    if (x.status === 'overgeslagen' || x.status === 'vast')
      actions.push(
        `<button type="button" class="btn" onclick="setCostChoice('${rid}', '${key}', null)">${esc(t('Weer gewoon meetellen'))}</button>`
      );
    else {
      actions.push(
        `<button type="button" class="btn" onclick="setCostChoice('${rid}', '${key}', { skip: true })">${esc(t('Telt niet mee'))}</button>`
      );
      actions.push(
        `<button type="button" class="btn" onclick="askCostFixed('${rid}', '${key}')">${esc(t('Vast bedrag'))}</button>`
      );
    }
  }
  // Recept of los ingrediënt: "fregola" (droog) en je recept "Fregola" heten hetzelfde, dus dit kiest de kok zelf.
  if (edit && (r.dish || isOwnRecipe(r))) {
    if (r.dish)
      actions.push(
        `<button type="button" class="btn-quiet" onclick="renameDishPart('${rid}', ${index})">${esc(t('Naam aanpassen'))}</button>`
      );
    if (s.recipe)
      actions.push(
        `<button type="button" class="btn-quiet" onclick="setCostLineRecipe('${rid}', ${index}, '')">${esc(t('Dit is een ingrediënt, geen recept'))}</button>`
      );
    else
      actions.push(
        `<button type="button" class="btn-quiet" onclick="pickCostLineRecipe('${rid}', ${index})">${esc(t('Koppel aan een recept'))}</button>`
      );
  }
  costDialog(
    `<h2 class="sv-dialog-title" translate="no">${esc(line)}</h2>${why && !FC_DONE.has(x.status) ? `<p class="kp-why">${esc(t(why))}</p>` : ''}<div class="kp-trace">${rows.join('')}</div>${total}${actions.length ? `<div class="kp-actions">${actions.join('')}</div>` : ''}`
  );
}

function costDate(d) {
  if (!d) return '';
  const x = new Date(String(d).slice(0, 10) + 'T12:00:00');
  return Number.isNaN(x.getTime())
    ? ''
    : x.toLocaleDateString(fcLocale(), { day: 'numeric', month: 'short', year: 'numeric' });
}

function costDialog(html, cls = '') {
  // Niet closeCostDialog: een venster over een gerecht heen houdt het gerecht als plek om naar terug te gaan.
  $('costDialog')?.remove();
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div class="modal sv-dialog open" id="costDialog" role="dialog" aria-modal="true"><div class="sv-dialog-box kp-dialog ${cls}">${modalCloseHtml()}${html}</div></div>`
  );
  const el = $('costDialog');
  closableModal(el, closeCostDialog);
  return el;
}
// Basisrecept openen vanuit een kostprijsvenster. Terug gaat naar waar het venster openstond: Foodcost (met het
// gerecht of de kostprijs weer open), een mep-lijst, of het recept waar je was (openLinkedRecipe).
function openRecipeFromCost(id) {
  const from = document.querySelector('#appShell .view.active')?.id;
  if (from === 'detail') openLinkedRecipe(id);
  else openRecipe(id, from === 'foodcost' ? 'foodcost' : from === 'mep' ? 'mep' : 'library');
  closeCostDialog();
}
function closeCostDialog() {
  $('costDialog')?.remove();
  if (!costOpenFrom) return;
  costOpenFrom = null;
  rememberViewState();
}

async function setCostChoice(recipeId, key, choice) {
  if (!costCanEdit()) return costProNotice();
  const choices = { ...(costRecipeSettings(recipeId)?.choices || {}) };
  if (choice) choices[key] = choice;
  else delete choices[key];
  if (!(await saveCostRecipe(recipeId, { choices }))) return;
  closeCostDialog();
  costRefresh();
}
async function askCostFixed(recipeId, key) {
  const v = await askText(
    t('Vast bedrag voor deze regel in het hele recept (zonder btw), bijvoorbeeld 0,10 voor wat zout en peper.'),
    ''
  );
  if (v === null) return;
  const n = fcInputNumber(v);
  if (!(n >= 0)) return toast(t('Vul een bedrag in, bijvoorbeeld 0,10.'));
  await setCostChoice(recipeId, key, { fixed: n });
}
// Opbrengst van een basisrecept invullen vanuit de kostprijs. Savour stelt de som van de ingrediënten voor; de kok
// beslist, want bij inkoken of zeven blijft er minder over. Het komt in het recept zelf te staan.
async function askCostYield(recipeId) {
  if (!costCanEdit()) return costProNotice();
  const r = findRecipe(recipeId);
  if (!r) return;
  const world = costWorld(r);
  const sum = fcIngredientSum(r, line => world.costProductFor(ingredientKey(line), line));
  const note = [
    sum.grams > 0 && `${t('Alle ingrediënten samen:')} ${fcQty(sum.grams, 'g')}.`,
    sum.missing.length &&
      `${t('Niet meegeteld, want daar is geen gewicht van bekend:')} ${sum.missing.slice(0, 5).join(', ')}.`,
    t(
      'Kook je het in, zeef je het of lekt het uit? Vul dan in wat er echt overblijft. De opbrengst komt ook in je recept te staan.'
    )
  ]
    .filter(Boolean)
    .join(' ');
  const v = await askText(
    `${r.title}\n\n${t('Hoeveel levert dit recept op? Bijvoorbeeld 2 liter, 1500 gram of 10 porties.')} ${note}`,
    r.yield || (sum.grams > 0 && !sum.missing.length ? `${sum.grams} gram` : '')
  );
  if (v === null || !v.trim()) return;
  if (!fcYieldAmount(v.trim())) return toast(t('Begin met een getal, bijvoorbeeld 2 liter of 1500 gram.'));
  if (!(await saveRecipeFields(r, { yield_text: v.trim() }))) return;
  r.yield = v.trim();
  costBump();
  if (!$('costDialog')?.querySelector('.kp-recipe, .kp-dish')) closeCostDialog();
  costRefresh();
}

// Regel aan een recept koppelen, of juist niet (target ''). In een gerecht geldt het voor dat onderdeel; in een recept
// vraagt Savour of het ook voor de andere recepten met hetzelfde ingrediënt geldt.
async function setCostLineRecipe(recipeId, index, target) {
  if (!costCanEdit()) return costProNotice();
  const d = costDish(recipeId);
  if (d) {
    const components = d.components.map((c, n) => {
      if (n !== index) return c;
      const { recipe_id, ...rest } = c;
      return target ? { ...rest, recipe_id: String(target) } : rest;
    });
    return saveDishParts(d, components);
  }
  const r = findRecipe(recipeId);
  if (!r) return;
  const name = ingredientNameOf(r.ingredients[index]).toLowerCase();
  const byTitle = recipesByTitle(r);
  const now = ingredientLinkTarget(r, r.ingredients[index], byTitle);
  const others = recipes.filter(
    x =>
      x !== r &&
      isOwnRecipe(x) &&
      String(x.id) !== String(target) &&
      x.ingredients.some(
        l =>
          ingredientNameOf(l).toLowerCase() === name &&
          String(ingredientLinkTarget(x, l, byTitle)?.id || '') === String(now?.id || '')
      )
  );
  let all = [r];
  if (others.length) {
    const choice = await askChoice(
      `${name}\n\n${t('Dit ingrediënt staat ook in andere recepten. Waar geldt dit voor?')}`,
      [
        { value: 'all', label: `${t('Alle recepten met dit ingrediënt')} (${others.length + 1})`, primary: true },
        { value: 'one', label: t('Alleen dit recept') }
      ]
    );
    if (choice === null) return;
    if (choice === 'all') all = [r, ...others];
  }
  for (const x of all) {
    const links = { ...x.links, [name]: target ? String(target) : '' };
    if (!(await saveRecipeFields(x, { ingredient_links: links }))) break;
    x.links = links;
  }
  costBump();
  closeCostDialog();
  openRecipeCostDialog(recipeId);
}
async function pickCostLineRecipe(recipeId, index) {
  const r = costFindRecipe(recipeId);
  if (!r) return;
  const id = await pickLinkedRecipe(costDish(recipeId) ? { id: '' } : r, ingredientNameOf(r.ingredients[index]), null);
  if (id) await setCostLineRecipe(recipeId, index, id);
}

// Gangbaar gewicht (fcWeightHint) overnemen bij een product. Alleen na een klik van de kok; aanpassen kan altijd.
function costWeightText(hint, need) {
  return need === 'density'
    ? `1 l ≈ ${fcNum(hint.value)} kg`
    : `1 ${need === 'stuk' ? t('stuk') : need} ≈ ${fcNum(hint.value)} g`;
}
async function useCostWeight(productId, need, value) {
  if (!costCanEdit()) return costProNotice();
  const cp = costData.products.find(p => p.id === String(productId));
  if (!cp || !(value > 0)) return;
  const next = need === 'density' ? { ...cp, density: value } : { ...cp, units: { ...cp.units, [need]: value } };
  if (!(await saveCostProduct(next))) return;
  toast(t('Gewicht overgenomen. Aanpassen kan bij het product.'));
  if (!costOpenFrom) closeCostDialog();
  else if (costOpenFrom.k) return openRecipeCostDialog(costOpenFrom.k);
  else if (costOpenFrom.d) return openDishEditor(costOpenFrom.d);
  costRefresh();
}

async function askCostDensity(recipeId) {
  if (!costCanEdit()) return costProNotice();
  const now = costRecipeSettings(recipeId)?.density;
  const v = await askText(
    t('Hoeveel kilo weegt 1 liter van dit basisrecept? Bijvoorbeeld 1 voor een saus of fond, 1,3 voor een siroop.'),
    now ? fcNum(now) : ''
  );
  if (v === null) return;
  const n = v.trim() === '' ? null : fcInputNumber(v);
  if (n !== null && !(n > 0)) return toast(t('Vul een getal in, bijvoorbeeld 1,05.'));
  if (await saveCostRecipe(recipeId, { density: n })) costRefresh();
}

// ---- 2. Kostproduct: prijs, verpakking, opbrengst ----
// { id } bestaand product, of { key, line } voor een nieuw product vanuit een receptregel.
async function openCostProductEditor({ id = '', key = '', line = '', recipeId = '' } = {}) {
  if (!costCanEdit()) return costProNotice();
  await ensureFoodcost();
  let cp = id ? costData.products.find(p => p.id === String(id)) : null;
  if (!cp && key) cp = costWorld(findRecipe(recipeId) || { ingredients: [] }).costProductFor(key) || null;
  const name =
    cp?.name ||
    (line
      ? ingredientNameOf(line)
          .replace(/,.*$/, '')
          .replace(/\(.*?\)/g, '')
          .trim()
      : key);
  const p = cp || {
    id: '',
    name: name.charAt(0).toLocaleUpperCase() + name.slice(1),
    aliases: key ? [key] : [],
    yield_pct: null,
    density: null,
    units: {},
    preferred_supplier_id: null
  };
  if (key && cp && !cp.aliases.some(a => productKey(a) === key) && productKey(cp.name) !== key)
    p.aliases = [...cp.aliases, key];
  const amount = line ? fcLineAmount(line) : null;
  const word = amount?.kind === 'woord' ? amount.word : '';
  const words = [...new Set([...Object.keys(p.units || {}).filter(w => w !== 'stuk'), ...(word ? [word] : [])])];
  const current = cp ? costCurrentPrice(cp) : null;
  const history = cp ? costPricesOf(cp) : [];
  const hint = fcYieldHint(p.name);
  const supplierOptions = [`<option value="">${esc(t('Geen leverancier'))}</option>`]
    .concat(
      costData.suppliers.map(
        s =>
          `<option value="${esc(s.id)}"${String(current?.price?.supplier_id || p.preferred_supplier_id || '') === String(s.id) ? ' selected' : ''}>${esc(s.name)}${Number(s.discount_pct) ? ` (−${fcPct(Number(s.discount_pct))})` : ''}</option>`
      )
    )
    .concat(`<option value="new">${esc(t('Nieuwe leverancier…'))}</option>`)
    .join('');
  const hist = history.length
    ? `<details class="kp-history"${history.length > 1 ? '' : ''}><summary><span>${esc(t('Prijshistorie'))}</span> <span class="kp-n">${history.length}</span></summary><ul>${history
        .map(
          h =>
            `<li><span>${esc(costDate(h.valid_from))}</span><span translate="no">${esc(h.pack_text || fcQty(Number(h.pack_qty), h.pack_unit))}</span><b>${fcMoney(Number(h.price))}</b><span translate="no">${esc(costSupplier(h.supplier_id)?.name || '')}</span><button type="button" class="btn-quiet" onclick="removeCostPriceAsk('${escJs(h.id)}', '${escJs(p.id)}')" aria-label="${esc(t('Verwijderen'))}">×</button></li>`
        )
        .join('')}</ul></details>`
    : '';
  const el = costDialog(
    `<h2 class="sv-dialog-title">${esc(t(cp ? 'Prijs en product' : 'Prijs invullen'))}</h2>
    ${!cp && key && costData.products.length ? `<div class="kp-pick"><p class="kp-why">${esc(t('Staat dit ingrediënt al in je prijslijst, bijvoorbeeld uit een ingeladen lijst van je leverancier? Kies het daar; Savour onthoudt dat deze naam bij dat product hoort.'))}</p>${costSuggestionsHtml(key)}<button type="button" class="btn gold" onclick="pickCostProductFor('${escJs(key)}', '${escJs(line)}', '${escJs(recipeId)}')">${esc(t('Kies uit je prijslijst'))}</button><p class="kp-or">${esc(t('of vul een nieuwe prijs in:'))}</p></div>` : ''}
    <form class="kp-form" novalidate onsubmit="event.preventDefault();saveCostProductForm()">
      <input type="hidden" name="id" value="${esc(p.id)}">
      <label class="product-field"><span>${t('Product')}</span><input class="sv-dialog-input" name="name" value="${esc(p.name)}" required translate="no"></label>
      <label class="product-field"><span>${t('Ook in recepten als')}</span><input class="sv-dialog-input" name="aliases" value="${esc(p.aliases.join(', '))}" translate="no"><small class="muted">${esc(t('Gescheiden door komma’s. Elke naam koppelt de ingrediëntregels met die naam aan deze prijs.'))}</small></label>
      <fieldset class="kp-fieldset"><legend>${t(current ? 'Nieuwe prijs (de oude blijft bewaard)' : 'Prijs')}</legend>
        <label class="product-field"><span>${t('Leverancier')}</span><select class="sv-dialog-input" name="supplier">${supplierOptions}</select></label>
        <label class="product-field"><span>${t('Verpakking zoals op de factuur')}</span><input class="sv-dialog-input" name="pack" value="${esc(current?.price?.pack_text || '')}" placeholder="${esc(t('Bijv. doos 6 × 1 kg, fles 0,75 l, per stuk'))}" oninput="costPackPreview()" translate="no"></label>
        <div class="kp-row"><label class="product-field"><span>${t('Inhoud')}</span><input class="sv-dialog-input" name="qty" inputmode="decimal" value="${esc(current ? fcNum(costPackShown(current.price).qty) : '')}"></label><label class="product-field"><span>${t('Eenheid')}</span><select class="sv-dialog-input" name="unit">${['kg', 'g', 'l', 'ml', 'stuk'].map(u => `<option value="${u}"${current && costPackShown(current.price).unit === u ? ' selected' : ''}>${esc(t(u === 'stuk' ? 'stuks' : u))}</option>`).join('')}</select></label><label class="product-field"><span>${t('Prijs zonder btw')} (€)</span><input class="sv-dialog-input" name="price" inputmode="decimal" placeholder="${esc(current ? fcNum(Number(current.price.price)) : '')}"></label></div>
        <small class="muted" id="costPackNote">${current ? `<span>${esc(t('Nu'))}</span>: <span class="kp-n">${fcMoney(Number(current.price.price))}</span> · <span class="kp-n">${esc(costDate(current.price.valid_from))}</span>. <span>${esc(t('Laat de prijs leeg om niets te veranderen.'))}</span>` : ''}</small>
        <label class="product-field kp-date"><span>${t('Geldig vanaf')}</span><input class="sv-dialog-input" type="date" name="from" value="${new Date().toISOString().slice(0, 10)}"></label>
      </fieldset>
      <fieldset class="kp-fieldset"><legend>${t('Omrekenen')}</legend>
        <label class="product-field"><span>${t('Opbrengst na schoonmaken')} (%)</span><input class="sv-dialog-input" name="yield" inputmode="decimal" value="${esc(fcNum(p.yield_pct ?? ''))}" placeholder="100"><small class="muted"><span>${esc(t('Leeg: Savour rekent met 100% en zegt dat erbij.'))}</span>${hint ? ` <span>${esc(t('Gangbaar'))}</span>: <span class="kp-n">${esc(hint)}</span> (Apicbase).` : ''}</small></label>
        <div class="kp-row"><label class="product-field"><span>${t('1 stuk weegt')} (g)</span><input class="sv-dialog-input" name="piece" inputmode="decimal" value="${esc(fcNum(p.units?.stuk ?? ''))}"></label><label class="product-field"><span>${t('1 liter weegt')} (kg)</span><input class="sv-dialog-input" name="density" inputmode="decimal" value="${esc(fcNum(p.density ?? ''))}"></label></div>
        ${costWeightChips(p.name, ['stuk', 'density', ...words])}
        ${words.map(w => `<label class="product-field"><span>1 <span translate="no">${esc(w)}</span> ${t('weegt')} (g)</span><input class="sv-dialog-input" name="word:${esc(w)}" inputmode="decimal" value="${esc(fcNum(p.units?.[w] ?? ''))}"></label>`).join('')}
        <small class="muted">${esc(t('Alleen nodig als het recept in stuks of lepels rekent en de prijs in kilo’s (of andersom). Savour vult dit nooit zelf in.'))}</small>
      </fieldset>
      ${hist}
      <div class="kp-actions"><button type="submit" class="btn gold">${t('Opslaan')}</button>${cp ? `<button type="button" class="btn-quiet kp-danger" onclick="removeCostProductAsk('${escJs(cp.id)}')">${t('Product verwijderen')}</button>` : ''}</div>
    </form>`,
    'kp-editor'
  );
  el.dataset.recipe = recipeId;
  el.querySelector('select[name=supplier]').addEventListener('change', async e => {
    if (e.target.value !== 'new') return;
    const s = await askCostSupplier();
    if (!s) {
      e.target.value = '';
      return;
    }
    e.target.insertAdjacentHTML('beforeend', `<option value="${esc(s.id)}">${esc(s.name)}</option>`);
    e.target.value = s.id;
  });
  if (!current) el.querySelector('input[name=pack]').focus();
}

// Gangbare gewichten als knopjes onder "Omrekenen": een klik vult het veld in, opslaan doet de kok zelf.
function costWeightChips(name, needs) {
  const chips = needs
    .map(need => ({ need, hint: fcWeightHint(name, need) }))
    .filter(x => x.hint)
    .map(
      ({ need, hint }) =>
        `<button type="button" class="kp-suggestion" onclick="fillCostWeight(this, '${escJs(need)}', '${escJs(fcNum(hint.value))}')">${esc(costWeightText(hint, need))}</button>`
    );
  return chips.length
    ? `<span class="kp-suggestions"><small>${esc(t('Gangbaar'))}:</small>${chips.join('')}</span>`
    : '';
}
function fillCostWeight(button, need, value) {
  const name = need === 'stuk' ? 'piece' : need === 'density' ? 'density' : 'word:' + need;
  const input = [...button.closest('form').elements].find(x => x.name === name);
  if (input) input.value = value;
}

// Zoekvenster met je kostproducten (bijv. de ingeladen Hanos-lijst). Kiezen voegt de naam uit het recept toe als
// schrijfwijze van dat product: daarna telt die regel (en elke andere met dezelfde naam) met die prijs.
function pickCostProductFor(key, line, recipeId) {
  const list = [...costData.products].sort((a, b) => a.name.localeCompare(b.name, 'nl'));
  const words = productKey(ingredientNameOf(line) || key)
    .split(' ')
    .filter(w => w.length > 2);
  costDialog(
    `<h2 class="sv-dialog-title" translate="no">${esc(ingredientNameOf(line) || key)}</h2><p class="kp-why">${esc(t('Kies het product uit je prijslijst dat bij dit ingrediënt hoort.'))}</p><input class="sv-dialog-input" type="search" id="kpPickSearch" autocomplete="off" placeholder="${esc(t('Zoek in je prijslijst'))}" value="${esc(words[words.length - 1] || '')}"><div class="sv-dialog-choices kp-pick-results" id="kpPickResults"></div><div class="kp-actions"><button type="button" class="btn-quiet" onclick="openCostProductEditor({ key: '${escJs(key)}', line: '${escJs(line)}', recipeId: '${escJs(recipeId)}' })">← ${esc(t('Terug'))}</button></div>`,
    'kp-picker'
  );
  const input = $('kpPickSearch');
  const show = () => {
    const q = productKey(input.value);
    const found = list.filter(cp => !q || [cp.name, ...cp.aliases].some(n => productKey(n).includes(q)));
    $('kpPickResults').innerHTML =
      found
        .slice(0, 60)
        .map(cp => {
          const cur = costCurrentPrice(cp);
          const price = cur
            ? `${fcMoney(Number(cur.price.price))} · ${cur.price.pack_text || fcQty(Number(cur.price.pack_qty), cur.price.pack_unit)}`
            : t('geen prijs');
          return `<button type="button" class="sv-dialog-choice" onclick="linkCostProduct('${escJs(cp.id)}', '${escJs(key)}')"><span translate="no">${esc(cp.name)}</span><small translate="no">${esc(price)}</small></button>`;
        })
        .join('') || `<p class="muted">${esc(t('Niets gevonden. Probeer een ander woord.'))}</p>`;
  };
  input.addEventListener('input', show);
  show();
  input.focus();
}

async function linkCostProduct(id, key) {
  const cp = costData.products.find(p => p.id === String(id));
  if (!cp || !key) return;
  const saved = await saveCostProduct({ ...cp, aliases: [...cp.aliases, key] });
  if (!saved) return;
  closeCostDialog();
  toast(t('Gekoppeld'));
  costRefresh();
}

// Een verpakking zoals de kok hem leest: 6000 g → 6 kg.
function costPackShown(price) {
  const q = Number(price.pack_qty);
  if (price.pack_unit === 'g' && q >= 1000) return { qty: q / 1000, unit: 'kg' };
  if (price.pack_unit === 'ml' && q >= 1000) return { qty: q / 1000, unit: 'l' };
  return { qty: q, unit: price.pack_unit };
}

// Verpakking typen → inhoud en eenheid vanzelf invullen (en zichtbaar, zodat de kok het kan controleren).
function costPackPreview() {
  const form = document.querySelector('#costDialog .kp-form');
  if (!form) return;
  const parsed = fcParsePack(form.pack.value);
  if (!parsed) return;
  const shown = costPackShown({ pack_qty: parsed.qty, pack_unit: parsed.unit });
  form.qty.value = fcNum(Math.round(shown.qty * 1000) / 1000);
  form.unit.value = shown.unit;
}

// Niet twee keer tegelijk: een dubbele klik op Opslaan geeft anders twee producten.
let costFormSaving = false;
async function saveCostProductForm() {
  const form = document.querySelector('#costDialog .kp-form');
  if (!form || costFormSaving) return;
  costFormSaving = true;
  const btn = form.querySelector('button[type=submit]');
  if (btn) btn.disabled = true;
  try {
    await saveCostProductFormNow(form);
  } finally {
    costFormSaving = false;
    if (btn) btn.disabled = false;
  }
}
async function saveCostProductFormNow(form) {
  const id = form.id.value;
  const before = id ? costData.products.find(p => p.id === id) : null;
  const name = form.name.value.trim();
  if (!name) return toast(t('Vul een naam in.'));
  const num = (v, check) => {
    if (String(v).trim() === '') return null;
    const n = fcInputNumber(v);
    return check(n) ? n : NaN;
  };
  const yieldPct = num(form.yield.value, n => n > 0 && n <= 100);
  const piece = num(form.piece.value, n => n > 0);
  const density = num(form.density.value, n => n > 0);
  if ([yieldPct, piece, density].some(Number.isNaN))
    return toast(t('Controleer de getallen: opbrengst tussen 1 en 100%, gewichten groter dan 0.'));
  const units = { ...(before?.units || {}) };
  if (piece) units.stuk = piece;
  else delete units.stuk;
  for (const input of form.querySelectorAll('input[name^="word:"]')) {
    const w = input.name.slice(5);
    const g = num(input.value, n => n > 0);
    if (Number.isNaN(g)) return toast(t('Controleer de getallen: opbrengst tussen 1 en 100%, gewichten groter dan 0.'));
    if (g) units[w] = g;
    else delete units[w];
  }
  // Nieuwe prijs: alleen als er een bedrag staat.
  let price = null;
  if (form.price.value.trim()) {
    const amount = fcInputNumber(form.price.value);
    const qty = fcInputNumber(form.qty.value);
    if (!(amount >= 0)) return toast(t('Vul een prijs in, bijvoorbeeld 18,90.'));
    if (!(qty > 0)) return toast(t('Vul de inhoud van de verpakking in, bijvoorbeeld 6 kg.'));
    const unit = form.unit.value;
    const base = unit === 'kg' ? ['g', 1000] : unit === 'l' ? ['ml', 1000] : [unit, 1];
    price = {
      supplier_id: form.supplier.value && form.supplier.value !== 'new' ? form.supplier.value : null,
      pack_text: form.pack.value.trim(),
      pack_qty: qty * base[1],
      pack_unit: base[0],
      price: amount,
      valid_from: form.from.value || new Date().toISOString().slice(0, 10)
    };
  } else if (!before && !piece && !density && !yieldPct) return toast(t('Vul een prijs in, bijvoorbeeld 18,90.'));
  const saved = await saveCostProduct({
    ...(before || {}),
    id,
    name,
    aliases: form.aliases.value
      .split(',')
      .map(a => a.trim())
      .filter(Boolean),
    yield_pct: yieldPct,
    density,
    units,
    preferred_supplier_id: price?.supplier_id || before?.preferred_supplier_id || null
  });
  if (!saved) return;
  if (price && !(await addCostPrice({ ...price, product_id: saved.id }))) return;
  closeCostDialog();
  toast(t('Opgeslagen'));
  costRefresh();
}

async function removeCostPriceAsk(priceId, productId) {
  if (
    !(await askConfirm(
      t(
        'Deze prijs verwijderen? Gebruik dit alleen voor een vergissing: een nieuwe prijs voeg je toe, dan blijft de oude bewaard.'
      ),
      { danger: true, confirmLabel: t('Verwijderen') }
    ))
  )
    return;
  if (!(await removeCostPrice(priceId))) return;
  costRefresh();
  openCostProductEditor({ id: productId });
}
async function removeCostProductAsk(id) {
  const cp = costData.products.find(p => p.id === id);
  if (!cp) return;
  if (
    !(await askConfirm(`${cp.name}\n\n${t('Product en alle prijzen verwijderen? Je recepten veranderen niet.')}`, {
      danger: true,
      confirmLabel: t('Verwijderen')
    }))
  )
    return;
  if (!(await costDelete('cost_products', id))) return;
  costData.products = costData.products.filter(p => p.id !== id);
  costData.prices = costData.prices.filter(p => String(p.product_id) !== id);
  closeCostDialog();
  costRefresh();
}

async function askCostSupplier(s = null) {
  const name = await askText(t('Naam van de leverancier'), s?.name || '');
  if (name === null || !name.trim()) return null;
  const d = await askText(
    t('Korting die je bij deze leverancier hebt afgesproken, in procenten. Leeg of 0: geen korting.'),
    s ? fcNum(s.discount_pct) : ''
  );
  if (d === null) return null;
  const pct = d.trim() === '' ? 0 : fcInputNumber(d);
  if (!(pct >= 0 && pct < 100)) {
    toast(t('Vul een percentage tussen 0 en 99 in.'));
    return null;
  }
  return saveCostSupplier({ id: s?.id || null, name: name.trim(), discount_pct: pct, note: s?.note || '' });
}

// ---- 3. Foodcost ----
function renderFoodcost() {
  const host = $('foodcostBody');
  if (!host) return;
  const intro = $('foodcostIntro');
  if ($('foodcostTitle')) $('foodcostTitle').textContent = costName();
  // Op savour.page: alleen Snel rekenen en Binnenkort, zonder database en zonder Pro (foodcostTestOn).
  if (!foodcostTestOn()) {
    if (intro) intro.textContent = t('Reken snel de kostprijs van een gerecht uit.');
    return renderFoodcostLive(host);
  }
  if (intro)
    intro.textContent = t('Kostprijs per gerecht en per menu, met je eigen inkoopprijzen. Alleen jij ziet ze.');
  if (!costData.ready || costData.user !== (currentUser?.id || null)) {
    host.innerHTML = `<p class="muted">${esc(t('Laden…'))}</p>`;
    ensureFoodcost().then(
      () => document.querySelector('#appShell .view.active')?.id === 'foodcost' && renderFoodcost()
    );
    return;
  }
  if (
    costData.missing ||
    (costTab !== 'recipes' &&
      costTab !== 'overview' &&
      costTab !== 'quick' &&
      costTab !== 'ingredients' &&
      costTab !== 'suppliers' &&
      costTab !== 'settings' &&
      costData.dishesMissing)
  ) {
    host.innerHTML = `<div class="panel"><h3>${esc(costName())}</h3><p class="muted">${esc(t('De foodcost calculator staat klaar, maar de database is nog niet bijgewerkt. Probeer het later nog eens.'))}</p></div>`;
    return;
  }
  if (!costVisible()) {
    host.innerHTML = `<div class="panel products-pro"><h3>${t('Kostprijs per gerecht')} <span class="pro-tag">Pro</span></h3><p class="muted">${esc(t('Savour rekent de kostprijs van je gerechten uit met de recepten die er al staan: per portie, door basisrecepten heen, met je eigen inkoopprijzen en korting. Een ontbrekende prijs telt nooit als € 0. Alleen jij ziet je prijzen.'))}</p><button class="btn gold" onclick="openProNav()">${t('Savour Pro bekijken')}</button></div>`;
    return;
  }
  // Altijd beginnen bij het overzicht: de drie stappen en wat er nog openstaat. "Binnenkort" hoort bij savour.page.
  if (costTab === null || costTab === 'soon') costTab = 'overview';
  // Elk tabblad heeft één taak. Leveranciers (oude stand of link) staat onder Prijzen. Menu's (terug sinds
  // 2026-12-22) toont dezelfde menu's als het scherm Menu's; een menu opent daar, op het tabblad Kostprijs.
  if (costTab === 'suppliers') costTab = 'ingredients';
  const tabs = [
    ['overview', 'Overzicht'],
    ['quick', 'Calculator'],
    ['dishes', 'Gerechten'],
    ['menus', 'Menu’s'],
    ['recipes', 'Recepten'],
    ['ingredients', 'Prijzen'],
    // Op de telefoon een tandwiel, zodat alle tabbladen in één rij passen.
    ['settings', 'Instellingen', 'settings']
  ];
  const body =
    costTab === 'overview'
      ? costOverviewHtml()
      : costTab === 'ingredients'
        ? costIngredientsHtml() + costSuppliersHtml()
        : costTab === 'settings'
          ? costSettingsHtml()
          : costTab === 'recipes'
            ? costRecipesHtml()
            : costTab === 'quick'
              ? costQuickHtml()
              : costTab === 'menus'
                ? costMenusHtml()
                : costDishesHtml();
  host.innerHTML = `${costTabsHtml(tabs)}${body}${costLiveViewSwitchHtml(true)}`;
  if (costTab === 'quick') startCostQuick();
  // Op de telefoon schuift de rij tabbladen: het gekozen tabblad altijd in beeld.
  const row = host.querySelector('.kp-tabs');
  const tab = row?.querySelector('.is-on');
  if (tab) row.scrollLeft = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
  // Na vernieuwen of Terug vanuit een recept: het gerecht of de kostprijs die open stond weer openen.
  const reopen = costReopen;
  costReopen = null;
  if (reopen?.d && costDish(reopen.d)) openDishEditor(reopen.d);
  else if (reopen?.k && findRecipe(reopen.k)) openRecipeCostDialog(reopen.k);
  rememberViewState();
}

function costTabsHtml(tabs, on = costTab) {
  return `<div class="kp-tabs" role="tablist">${tabs.map(([id, label, ic]) => `<button type="button" role="tab" aria-selected="${on === id}" class="${on === id ? 'is-on' : ''}${ic ? ' kp-tab-ic' : ''}" onclick="setCostTab('${id}')"${ic ? ` title="${esc(t(label))}"` : ''}>${ic ? `<span class="kp-tab-icon" aria-hidden="true">${icon(ic)}</span><span class="kp-tab-label">${esc(t(label))}</span>` : esc(t(label))}</button>`).join('')}</div>`;
}

// De versie van savour.page: twee tabbladen, geen database nodig (Snel rekenen bewaart alleen in de browser).
function renderFoodcostLive(host) {
  // costTab zelf niet veranderen: na vernieuwen is de beheerder nog niet bekend (setAdminLink) en dan moet het
  // tabblad van de testversie (bijv. Gerechten) blijven staan.
  const on = costTab === 'soon' ? 'soon' : 'quick';
  const tabs = [
    ['quick', 'Snel rekenen'],
    ['soon', 'Binnenkort in Savour']
  ];
  host.innerHTML = `${costTabsHtml(tabs, on)}${on === 'soon' ? costSoonHtml() : costQuickHtml()}${costLiveViewSwitchHtml(false)}`;
  if (on === 'quick') startCostQuick();
}

// Eerlijke uitleg van wat we testen, zonder datums te beloven.
function costSoonHtml() {
  const items = [
    'Prijslijsten van je leveranciers inladen, bijvoorbeeld uit Excel.',
    'Producten en recepten aan je inkoopprijzen koppelen, ook door basisrecepten heen.',
    'Automatisch de kostprijs van een gerecht en een menu uitrekenen, en bijwerken als een prijs verandert.'
  ];
  return `<section class="kp-section kp-soon"><h3>${esc(t('Binnenkort in Savour'))}</h3><p>${esc(t('We testen een foodcost calculator die rekent met de recepten die al in Savour staan. Dit zit erin:'))}</p><ul>${items.map(x => `<li>${esc(t(x))}</li>`).join('')}</ul><p class="muted">${esc(t('Een datum noemen we nog niet: eerst moet het kloppen. Tot die tijd reken je met Snel rekenen.'))}</p><p><button type="button" class="btn" onclick="openPublicInfo('contact')">${esc(t('Wat zou jij erin willen? Laat het ons weten'))}</button></p></section>`;
}

// Alleen op de testsite: wisselen tussen de testversie en de versie van savour.page.
function costLiveViewSwitchHtml(testOn) {
  const onTestHost = !/^(www\.)?savour\.page$/i.test(location.hostname) || adminLinkVisible === true;
  if (!onTestHost) return '';
  return `<p class="kp-live-switch muted"><span>${esc(testOn ? t('Testversie: dit zie je alleen op de testsite en als beheerder.') : t('Zo ziet foodcost eruit op savour.page.'))}</span> <button type="button" class="btn-quiet" onclick="setFoodcostLiveView(${testOn})">${esc(testOn ? t('Bekijk zoals op savour.page') : t('Terug naar de testversie'))}</button></p>`;
}

function setFoodcostLiveView(on) {
  try {
    if (on) localStorage.setItem(FOODCOST_LIVE_VIEW_KEY, '1');
    else localStorage.removeItem(FOODCOST_LIVE_VIEW_KEY);
  } catch {}
  costTab = null;
  renderFoodcost();
}
function setCostTab(tab) {
  costTab = tab;
  costShowAll = false;
  costSearch = '';
  renderFoodcost();
}

// ---- Overzicht: drie stappen om te beginnen en één lijst met alles wat nog openstaat ----
let costTodoKind = ''; // '' = alles
let costTodoAll = false;

// Alles wat een kostprijs nog onvolledig maakt, per soort en vaakst voorkomend bovenaan.
function costTodos() {
  const out = { price: [], yield: [], weight: [], amount: [], seasoning: 0 };
  costMissingIngredients().forEach(m =>
    out[m.status === 'eenheid' ? 'weight' : 'price'].push({
      count: m.count,
      name: m.product?.name || m.key,
      m
    })
  );
  const base = new Map();
  const amounts = new Map();
  [...costAllRecipes(), ...costData.dishes.filter(d => !d.archived).map(costDishAsRecipe)].forEach(r => {
    costOfRecipe(r).lines.forEach(x => {
      const sub = x.steps?.recipe;
      if (sub && (x.status === 'geen-opbrengst' || x.status === 'eenheid')) {
        const k = x.status + sub.id;
        const b = base.get(k) || { count: 0, name: sub.title, recipe: sub, density: x.status === 'eenheid' };
        b.count++;
        base.set(k, b);
      } else if (x.status === 'geen-hoeveelheid') {
        if (!sub && fcIsSeasoning(x.line)) {
          out.seasoning++;
          return;
        }
        const a = amounts.get(x.key) || { count: 0, name: x.key, where: [] };
        a.count++;
        a.where.push({ id: String(r.id), index: r.ingredients.indexOf(x.line), dish: !!r.dish });
        amounts.set(x.key, a);
      }
    });
  });
  const byCount = (a, b) => b.count - a.count || a.name.localeCompare(b.name, 'nl');
  out.yield = [...base.values()].sort(byCount);
  out.amount = [...amounts.values()].sort(byCount);
  return out;
}

function costOverviewHtml() {
  const edit = costCanEdit();
  const all = costAllRecipes();
  const complete = all.filter(r => costOfRecipe(r).complete).length;
  const dishes = costData.dishes.filter(d => !d.archived);
  const priced = new Set(costData.prices.map(p => String(p.product_id))).size;
  const todo = costTodos();
  const unlinked = todo.price.length;
  const steps = [
    {
      done: priced > 0,
      title: 'Zet je inkoopprijzen erin',
      text: 'Laat Savour een pakbon of factuur lezen, laad de prijslijst van je leverancier in, of vul losse prijzen in.',
      count: priced
        ? `<span class="kp-n">${priced}</span> ${esc(t(priced === 1 ? 'product met prijs' : 'producten met prijs'))}`
        : '',
      actions: [
        ['Pakbon of factuur lezen', 'openDeliveryImport()'],
        ['Prijslijst inladen', 'openCostImport()'],
        ['Losse prijs invullen', 'openCostProductEditor({})']
      ]
    },
    {
      // Een paar losse ingrediënten zonder prijs houden de stap niet tegen; die staan onder Nog te doen.
      done: priced > 0 && (unlinked === 0 || complete / all.length >= 0.8),
      title: 'Koppel je ingrediënten',
      text: 'Savour zoekt bij elk ingrediënt uit je recepten het product uit je prijslijst. Jij keurt het goed.',
      count:
        priced && unlinked
          ? `<span class="kp-n">${unlinked}</span> ${esc(t(unlinked === 1 ? 'ingrediënt nog zonder prijs' : 'ingrediënten nog zonder prijs'))}`
          : '',
      actions: [['Ingrediënten koppelen', 'openCostBulkLink()']]
    },
    {
      done: dishes.some(d => d.components.length),
      title: 'Maak je eerste gerecht',
      text: 'Zet je recepten en ingrediënten bij elkaar zoals op het bord. Je ziet meteen de kostprijs en wat je moet vragen.',
      count: dishes.length
        ? `<span class="kp-n">${dishes.length}</span> ${esc(t(dishes.length === 1 ? 'gerecht' : 'gerechten'))}`
        : '',
      actions: [['Gerecht maken', 'newCostDish()']]
    }
  ];
  const now = steps.findIndex(s => !s.done);
  const stepsHtml = `<ol class="kp-steps">${steps
    .map(
      (s, i) =>
        `<li class="${s.done ? 'is-done' : i === now ? 'is-now' : ''}"><span class="kp-step-n">${s.done ? '✓' : i + 1}</span><div><h4>${esc(t(s.title))}</h4><p>${esc(t(s.text))}</p>${s.count ? `<small>${s.count}</small>` : ''}${edit ? `<div class="kp-step-actions">${s.actions.map(([label, run], n) => `<button type="button" class="btn btn-sm${i === now && !n ? ' gold' : ''}" onclick="${run}">${esc(t(label))}</button>`).join('')}</div>` : ''}</div></li>`
    )
    .join('')}</ol>`;
  const pct = all.length ? Math.round((complete / all.length) * 100) : 0;
  const progress = all.length
    ? `<div class="kp-progress"><div class="kp-progress-top"><b><span class="kp-n">${complete}</span> <span>${esc(t('van'))}</span> <span class="kp-n">${all.length}</span></b> <span>${esc(t('recepten compleet doorgerekend'))}</span></div><div class="kp-bar" role="img" aria-label="${pct}%"><i style="width:${pct}%"></i></div></div>`
    : '';
  return `${priced ? '' : costFirstResultHtml(all)}<section class="kp-section">${now >= 0 ? `<div class="kp-section-head"><h3>${esc(t('In drie stappen je kostprijs'))}</h3></div>` : `<div class="kp-section-head"><h3>${esc(t('Overzicht'))}</h3></div>`}${stepsHtml}${progress}</section>${priced ? costTodoHtml(todo) : ''}`;
}

// Eerst resultaat (2026-12-20): zonder eigen inkoopprijzen rekent Savour al met richtprijzen. Een nieuwe klant
// ziet zo meteen wat een recept kost, voordat hij pakbonnen of prijslijsten inlaadt. Alleen recepten waar
// richtprijzen echt iets uitrekenen; een recept met open regels staat er als ondergrens (≥).
function costFirstResultHtml(all) {
  if (costData.settings.use_indications === false || !costData.indications.size) return '';
  const rows = all
    .map(r => ({ r, c: costOfRecipe(r) }))
    .filter(x => x.c.indicated > 0 && (x.c.perPortion ?? x.c.total) >= 0.01);
  if (!rows.length) return '';
  const done = rows.filter(x => x.c.complete).length;
  const pick = rows
    // Compleet eerst, dan wat per portie rekent (zegt een kok meer dan een hele pan), dan het minst open.
    .sort(
      (a, b) =>
        b.c.complete - a.c.complete ||
        (b.c.perPortion != null) - (a.c.perPortion != null) ||
        a.c.open - b.c.open ||
        b.c.lines.length - a.c.lines.length
    )
    .slice(0, 4);
  const card = x => {
    const per = x.c.perPortion != null;
    const sign = x.c.complete ? '≈ ' : '≥ ';
    return `<button type="button" class="kp-first-card" onclick="openRecipeCostDialog('${escJs(x.r.id)}')"><b translate="no">${esc(x.r.title)}</b><span class="kp-first-sum">${sign}${fcMoney(per ? x.c.perPortion : x.c.total)}</span><small>${esc(t(per ? 'per portie' : 'voor het hele recept'))}${x.c.complete ? '' : ` · <span class="kp-n">${x.c.open}</span> ${esc(t('open'))}`}</small></button>`;
  };
  return `<section class="kp-section kp-first"><div class="kp-section-head"><h3>${esc(t('Je kostprijs, nu al'))}</h3></div><p class="muted">${esc(t('Je hebt nog geen eigen inkoopprijzen. Tot die tijd rekent Savour met richtprijzen: afgeronde horecaprijzen zonder btw, te herkennen aan ≈. Kies een recept en zie meteen wat het kost.'))}</p><div class="kp-first-list">${pick.map(card).join('')}</div><p class="muted kp-first-n">${
    done
      ? `<span class="kp-n">${done}</span> <span>${esc(t('van'))}</span> <span class="kp-n">${all.length}</span> <span>${esc(t('recepten rekent Savour nu al helemaal uit. Met je eigen prijzen klopt het precies voor jouw keuken.'))}</span>`
      : `<span class="kp-n">${rows.length}</span> <span>${esc(t(rows.length === 1 ? 'recept heeft al een deel van de prijs (≥). Wat nog open staat, vul je in onder Prijzen.' : 'recepten hebben al een deel van de prijs (≥). Wat nog open staat, vul je in onder Prijzen.'))}</span>`
  }</p></section>`;
}

function costTodoHtml(todo) {
  const edit = costCanEdit();
  const kinds = [
    ['price', 'Prijs', 'Savour weet nog niet wat je hiervoor betaalt.'],
    ['yield', 'Opbrengst', 'Deze basisrecepten zitten in andere recepten, maar Savour weet niet hoeveel ze opleveren.'],
    ['weight', 'Gewicht', 'Het recept rekent in stuks, lepels of liters en je prijs in kilo’s (of andersom).'],
    ['amount', 'Hoeveelheid', 'In het recept staat geen hoeveelheid bij deze regel.']
  ].map(([id, label, why]) => ({ id, label, why, list: todo[id] }));
  const total = kinds.reduce((s, k) => s + k.list.length, 0);
  const season =
    todo.seasoning && edit
      ? `<div class="kp-empty kp-season"><p><b>${esc(t('Zout en peper'))}</b>: <span class="kp-n">${todo.seasoning}</span> <span>${esc(t(todo.seasoning === 1 ? 'regel zonder hoeveelheid. Geef alle regels met alleen zout en peper in één keer een klein vast bedrag.' : 'regels zonder hoeveelheid. Geef alle regels met alleen zout en peper in één keer een klein vast bedrag.'))}</span></p><button type="button" class="btn gold" onclick="askCostSeasoning()">${esc(t('Bedrag kiezen'))}</button></div>`
      : '';
  if (!total && !season) return '';
  const chips = `<div class="kp-filters">${[['', 'Alles', total], ...kinds.map(k => [k.id, k.label, k.list.length])].map(([id, label, n]) => `<button type="button" class="kp-filter${costTodoKind === id ? ' is-on' : ''}" onclick="costTodoKind='${id}';costTodoAll=false;renderFoodcost()">${esc(t(label))} <small>${n}</small></button>`).join('')}</div>`;
  const action = (kind, x) => {
    if (!edit) return '';
    const b = (label, run) => `<button type="button" class="btn btn-sm" onclick="${run}">${esc(t(label))}</button>`;
    if (kind === 'price' || kind === 'weight') {
      const m = x.m;
      const open = `openCostProductEditor({ id: '${escJs(m.product?.id || '')}', key: '${escJs(m.key)}', line: '${escJs(m.line)}', recipeId: '${escJs(m.recipeId)}' })`;
      return `${b(kind === 'price' ? 'Prijs invullen' : 'Gewicht invullen', open)}${kind === 'price' && !m.product ? costSuggestionsHtml(m.key) : ''}`;
    }
    if (kind === 'yield') {
      if (x.density) return b('Gewicht per liter invullen', `askCostDensity('${escJs(x.recipe.id)}')`);
      return isOwnRecipe(x.recipe) ? b('Opbrengst invullen', `askCostYield('${escJs(x.recipe.id)}')`) : '';
    }
    return b('Kiezen', `askCostAmountChoice('${escJs(x.name)}')`);
  };
  const rows = k => {
    const step = costTodoKind ? 25 : 5;
    const list = costTodoAll ? k.list : k.list.slice(0, step);
    const more =
      k.list.length > list.length
        ? `<button type="button" class="btn-quiet kp-more" onclick="costTodoKind='${k.id}';costTodoAll=${!!costTodoKind};renderFoodcost()"><span>${esc(t('Toon alle'))}</span> <span class="kp-n">${k.list.length}</span></button>`
        : '';
    return `<div class="kp-todo-group"><h4>${esc(t(k.label))} <small>${k.list.length}</small></h4><p class="muted">${esc(t(k.why))}</p><ul class="kp-todo">${list
      .map(
        x =>
          `<li><span translate="no">${esc(x.name)}</span><small><span>${esc(t('in'))}</span> <span class="kp-n">${x.count}</span> <span>${esc(t(x.count === 1 ? 'recept' : 'recepten'))}</span></small>${action(k.id, x)}</li>`
      )
      .join('')}</ul>${more}</div>`;
  };
  const shown = kinds.filter(k => k.list.length && (!costTodoKind || k.id === costTodoKind));
  return `<section class="kp-section kp-todos"><div class="kp-section-head"><h3>${esc(t('Nog te doen'))} <small>${total}</small></h3></div><p class="muted">${esc(t('Alles wat een kostprijs nog onvolledig maakt. Het vaakst gebruikt staat bovenaan: daar levert invullen het meeste op.'))}</p>${season}${chips}${shown.map(rows).join('') || `<p class="muted">${esc(t('Niets meer te doen.'))}</p>`}</section>`;
}

// Regels zonder hoeveelheid ("knoflook", "laurier"): voor alle recepten tegelijk kiezen, of één voor één nakijken.
async function askCostAmountChoice(key) {
  if (!costCanEdit()) return costProNotice();
  const x = costTodos().amount.find(a => a.name === key);
  if (!x) return;
  const first = x.where[0];
  const open = () => {
    costDialogFor(first.id);
    openCostLine(first.id, first.index);
  };
  if (x.count === 1) return open();
  const choice = await askChoice(
    `${key}\n\n${t('Deze regel heeft in een aantal recepten geen hoeveelheid. Je recepten veranderen niet, alleen de kostprijs.')}`,
    [
      { value: 'open', label: t('Eén voor één bekijken'), primary: true },
      { value: 'fixed', label: `${t('Overal een vast bedrag')} (${x.count})` },
      { value: 'skip', label: `${t('Overal niet meetellen')} (${x.count})` }
    ]
  );
  if (choice === null) return;
  if (choice === 'open') return open();
  let set = { skip: true };
  if (choice === 'fixed') {
    const v = await askText(t('Vast bedrag per recept (zonder btw), bijvoorbeeld 0,05.'), '');
    if (v === null) return;
    const n = fcInputNumber(v);
    if (!(n >= 0)) return toast(t('Vul een bedrag in, bijvoorbeeld 0,10.'));
    set = { fixed: n };
  }
  for (const id of new Set(x.where.map(w => w.id))) {
    const choices = { ...(costRecipeSettings(id)?.choices || {}), [key]: set };
    if (!(await saveCostRecipe(id, { choices }))) break;
  }
  costRefresh();
}
function costDialogFor(id) {
  costOpenFrom = costDish(id) ? { d: String(id) } : { k: String(id) };
}

async function askCostSeasoning() {
  if (!costCanEdit()) return costProNotice();
  const now = costData.settings.seasoning_cost;
  const v = await askText(
    t(
      'Vast bedrag per regel met alleen zout en peper, bijvoorbeeld 0,02. Geldt voor al je recepten; leeg laten: niet gebruiken.'
    ),
    now != null ? fcNum(now) : '0,02'
  );
  if (v !== null) await setCostSeasoning(v);
}
async function setCostSeasoning(value) {
  if (!costCanEdit()) return costProNotice();
  const n = String(value).trim() === '' ? null : fcInputNumber(value);
  if (n !== null && !(n >= 0 && n < 100)) return toast(t('Vul een bedrag in, bijvoorbeeld 0,02.'));
  if (await saveCostSettings({ seasoning_cost: n })) {
    toast(t('Opgeslagen'));
    costRefresh();
  }
}

// Recepten waar de kok kosten van kan zien: eigen recepten en die uit keukenteams.
function costAllRecipes() {
  const seen = new Set();
  return [...recipes, ...(typeof sharedRecipes !== 'undefined' ? sharedRecipes : [])].filter(r => {
    if (!r || seen.has(String(r.id)) || !(r.ingredients || []).some(x => !recipePartName(x))) return false;
    seen.add(String(r.id));
    return true;
  });
}

function costRecipeRows() {
  return costAllRecipes()
    .map(r => {
      const c = costOfRecipe(r);
      const priced = c.lines.some(x => FC_DONE.has(x.status) && x.status !== 'overgeslagen');
      return { r, c, priced };
    })
    .sort((a, b) => a.r.title.localeCompare(b.r.title, 'nl'));
}

function costRecipesHtml() {
  const rows = costRecipeRows();
  const started = rows.filter(x => x.priced);
  const filters = [
    ['all', 'Met prijzen', started.length],
    ['open', 'Niet compleet', started.filter(x => !x.c.complete).length],
    ['none', 'Nog zonder prijzen', rows.length - started.length]
  ];
  const q = productKey(costSearch);
  const all = (
    costFilter === 'open'
      ? started.filter(x => !x.c.complete)
      : costFilter === 'none'
        ? rows.filter(x => !x.priced)
        : started
  ).filter(x => !q || productKey(x.r.title).includes(q));
  // Duizenden regels tekenen is traag: eerst een deel, de rest met "Toon alle" of via zoeken.
  const list = costShowAll ? all : all.slice(0, COST_LIST_STEP);
  const more =
    all.length > list.length
      ? `<button type="button" class="btn-quiet kp-more" onclick="costShowAll=true;renderFoodcost()"><span>${esc(t('Toon alle'))}</span> <span class="kp-n">${all.length}</span></button>`
      : '';
  const search = `<input class="sv-dialog-input kp-search" id="kpSearch" type="search" autocomplete="off" placeholder="${esc(fcT('Zoek een recept'))}" value="${esc(costSearch)}" oninput="setCostSearch(this.value)">`;
  const intro = started.length
    ? ''
    : `<div class="kp-empty"><p>${esc(t('Nog geen prijzen. Begin bij Prijzen: daar staan de ingrediënten die het vaakst in je recepten voorkomen. Of open een recept en kies in het menu ⋯ Kostprijs.'))}</p><button type="button" class="btn gold" onclick="setCostTab('ingredients')">${esc(t('Naar prijzen'))}</button></div>`;
  return `${intro}<div class="kp-filters">${filters.map(([id, label, n]) => `<button type="button" class="kp-filter${costFilter === id ? ' is-on' : ''}" onclick="costFilter='${id}';costShowAll=false;renderFoodcost()">${esc(t(label))} <small>${n}</small></button>`).join('')}${search}</div><div class="kp-table kp-recipes"><div class="kp-thead"><span>${t('Recept')}</span><span>${t('Per portie')}</span><span>${t('Totaal')}</span><span>${t('Opbrengst')}</span><span></span></div>${list
    .map(
      x =>
        `<button type="button" class="kp-trow" onclick="openRecipeCostDialog('${escJs(x.r.id)}')"><span class="kp-name" translate="no">${esc(x.r.title)}</span><span data-label="${esc(fcT('Per portie'))}">${x.priced && x.c.perPortion != null ? (x.c.complete ? '' : '≥ ') + fcMoney(x.c.perPortion) : '–'}</span><span data-label="${esc(fcT('Totaal'))}">${x.priced ? (x.c.complete ? '' : '≥ ') + fcMoney(x.c.total) : '–'}</span><span data-label="${esc(fcT('Opbrengst'))}" translate="no">${esc(x.r.yield || '')}</span><span>${x.priced && !x.c.complete ? `<span class="kp-chip">${x.c.open} ${esc(t('open'))}</span>` : ''}</span></button>`
    )
    .join(
      ''
    )}${list.length ? '' : `<p class="muted kp-none">${esc(t('Geen recepten in deze lijst.'))}</p>`}</div>${more}`;
}

// ---- Calculator: het formulier van de website (js/foodcost-calc.js), om snel een gerecht door te rekenen dat nog
// niet in Savour staat. Met data-app rekent hij in euro met je eigen doel en btw, en kun je opslaan als gerecht. ----
function costQuickHtml() {
  return `<section class="kp-section"><p class="muted">${esc(t('Reken snel een gerecht door: vul de ingrediënten met hun inkoopprijs in. Klopt het, sla het dan op als gerecht. De prijzen blijven bij dat gerecht; je prijslijst verandert niet.'))}</p><div class="kp-quick"><div class="fc-calc" translate="no" data-app="${foodcostTestOn() && costCanEdit() ? 'save' : 'view'}" data-vat="${esc(costData.settings?.vat_pct ?? 9)}" data-target="${esc(costData.settings?.target_pct ?? 30)}" data-save="${esc(fcT('Opslaan als gerecht'))}" data-steps="${esc(fcT('De bereiding hoort bij een recept en gaat niet mee; die blijft hier in de calculator staan.'))}"></div></div></section>`;
}
// Berekening uit de calculator bewaren als gerecht. calc: { name, portions, target, sellEx, total, rows } (getallen of
// null). Eerst rekent Savour het gerecht na: komt er iets anders uit dan de calculator liet zien, dan slaat hij niets
// op. Geeft true als het gerecht bewaard is.
async function saveQuickDish(calc) {
  if (!costCanEdit()) {
    costProNotice();
    return false;
  }
  if (costData.dishesMissing) {
    toast(t('De database is nog niet bijgewerkt. Probeer het later nog eens.'));
    return false;
  }
  const stop = text => {
    toast(fcT(text));
    return false;
  };
  if (!(calc.portions > 0)) return stop('Vul eerst het aantal porties in.');
  const parts = fcQuickParts(calc.rows, calc.portions, ingredientKey);
  if (parts.error) {
    const text = {
      naam: 'Geef elk ingrediënt een duidelijke naam.',
      eenheid: 'De eenheid past niet bij de prijs.',
      prijs: 'Kijk de prijs of de verpakking na.',
      dubbel: 'Dit ingrediënt staat er twee keer in met een andere prijs of eenheid. Geef ze een eigen naam.'
    }[parts.error];
    toast((parts.name ? parts.name + ': ' : '') + fcT(text));
    return false;
  }
  if (!parts.components.length) return stop('Vul eerst je ingrediënten in.');
  if (parts.components.length > 60) return stop('Een gerecht kan hoogstens 60 onderdelen hebben.');
  let name = calc.name.trim();
  if (!name) {
    const v = await askText(t('Naam van het gerecht, zoals op de kaart'), '');
    if (v === null || !v.trim()) return false;
    name = v.trim();
  }
  name = name.slice(0, 120);
  if (calc.total != null) {
    const r = costDishAsRecipe({ id: 'calculator', name, components: parts.components });
    const c = fcRecipeCost(r, { ...costWorld(r), settingsFor: () => ({ portions: 1, choices: parts.choices }) });
    if (!c.complete || Math.abs(c.total - calc.total) > Math.max(0.02, calc.total * 0.005))
      return stop('Savour kan deze berekening niet precies zo bewaren. Kijk de namen en eenheden na.');
  }
  const same = costData.dishes.some(d => !d.archived && d.name.toLowerCase() === name.toLowerCase());
  if (
    same &&
    !(await askConfirm(`${name}\n\n${t('Er is al een gerecht met deze naam. Toch als nieuw gerecht opslaan?')}`, {
      confirmLabel: t('Opslaan')
    }))
  )
    return false;
  const row = {
    name,
    components: parts.components,
    choices: parts.choices,
    sell_price: calc.sellEx > 0 ? Math.round(calc.sellEx * 10000) / 10000 : null,
    // Alleen een eigen doel als het afwijkt; anders volgt het gerecht je instelling.
    target_pct:
      calc.target > 0 && calc.target < 100 && calc.target !== (Number(costData.settings.target_pct) || 30)
        ? Math.round(calc.target * 100) / 100
        : null
  };
  const d = await saveCostDish({ id: '', ...row }, row);
  if (!d) return false;
  costTab = 'dishes';
  toast(t('Opgeslagen als gerecht'));
  // Het menu kiezen kan rustig hierna: het gerecht staat er al.
  placeCostDish(d);
  return true;
}
function startCostQuick() {
  if (window.savourFoodcostCalc) return window.savourFoodcostCalc();
  if (window.__svFcLoaded) return; // het script laadt al; het vindt het blok zelf
  window.__svFcLoaded = true;
  const v = (document
    .querySelector('script[src*="/js/main.js"]')
    ?.getAttribute('src')
    .match(/\?v=[^"&]*/) || [''])[0];
  const script = document.createElement('script');
  script.src = '/js/foodcost-calc.js' + v;
  document.head.appendChild(script);
}

let costSearchTimer = null;
function setCostSearch(value) {
  costSearch = value;
  costShowAll = false;
  clearTimeout(costSearchTimer);
  costSearchTimer = setTimeout(() => {
    renderFoodcost();
    const input = $('kpSearch');
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }, 180);
}

// ---- Gerechten: een bord uit recepten en ingrediënten ----
function costDishesHtml() {
  const edit = costCanEdit();
  const dishes = costData.dishes.filter(d => !d.archived).map(d => ({ d, ...costOfDish(d) }));
  const head = `<div class="kp-section-head"><h3>${esc(t('Gerechten'))} <small>${dishes.length}</small></h3>${edit ? `<div class="kp-head-actions"><button type="button" class="btn btn-sm gold" onclick="newCostDish()">${esc(t('Gerecht maken'))}</button></div>` : ''}</div><p class="muted">${esc(t('Een gerecht is een bord zoals het op de kaart staat: porties van je recepten en losse ingrediënten, met een verkoopprijs. Bijvoorbeeld 160 g kabeljauw, 1 portie beurre blanc en 1 portie bloemkoolcrème.'))}</p>`;
  if (!dishes.length) return `<section class="kp-section">${head}</section>`;
  const row = x =>
    `<button type="button" class="kp-trow${x.over ? ' is-over' : ''}" onclick="openDishEditor('${escJs(x.d.id)}')"><span class="kp-name" translate="no">${esc(x.d.name)}</span><span data-label="${esc(fcT('Kostprijs'))}">${x.d.components.length ? (x.c.complete ? (x.c.indicated ? '≈ ' : '') : '≥ ') + fcMoney(x.c.total) : '–'}${x.c.complete || !x.d.components.length ? '' : ` <span class="kp-chip">${x.c.open} ${esc(t('open'))}</span>`}</span><span data-label="${esc(fcT('Verkoopprijs'))}">${x.sell ? fcMoney(x.sell) : '–'}</span><span data-label="${esc(fcT('Foodcost %'))}">${x.pct != null ? `${(x.c.complete ? '' : '≥ ') + fcPct(x.pct)}${x.over || x.c.complete ? ` <small class="kp-verdict${x.over ? ' is-high' : ''}">${esc(t(x.over ? 'Boven je doel' : 'Binnen je doel'))}</small>` : ''}` : '–'}</span><span data-label="${esc(fcT('Marge'))}">${x.margin != null ? fcMoney(x.margin) : '–'}</span></button>`;
  const table = list =>
    `<div class="kp-table kp-dishes"><div class="kp-thead"><span>${t('Gerecht')}</span><span>${t('Kostprijs')}</span><span>${t('Verkoopprijs')}</span><span>${t('Foodcost %')}</span><span>${t('Marge')}</span></div>${list.map(row).join('')}</div>`;
  // Per menu gebundeld en uitklapbaar (2026-12-20), in de volgorde van het menu. Losse gerechten staan
  // apart, in een eigen blok eronder.
  const groups = costData.menus
    .filter(m => !m.archived)
    .map(m => ({
      id: String(m.id),
      m,
      list: menusDishesOf(m.id)
        .map(x => dishes.find(y => y.d === x.d))
        .filter(Boolean)
    }))
    .filter(g => g.list.length);
  if (!groups.length) return `<section class="kp-section">${head}${table(dishes)}</section>`;
  const inMenu = new Set(groups.flatMap(g => g.list));
  const loose = dishes.filter(x => !inMenu.has(x));
  return `<section class="kp-section">${head}<div class="kp-groups">${groups
    .map(g => {
      const open = costDishGroups.has(g.id);
      const n = g.list.length;
      // Arrangement: iedereen eet alle gangen, dus de kostprijs van het hele menu zegt iets. Bij een kaart niet.
      const total =
        g.m.kind === 'arrangement'
          ? `<span class="kp-group-sum"><small>${esc(t('Kostprijs'))}</small> <b>${(g.list.every(x => x.c.complete) ? '' : '≥ ') + fcMoney(g.list.reduce((sum, x) => sum + x.c.total, 0))}</b></span>`
          : '';
      return `<div class="kp-group${open ? ' is-open' : ''}"><button type="button" class="kp-group-head" aria-expanded="${open}" onclick="toggleCostDishGroup('${escJs(g.id)}')"><svg class="kp-group-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg><span class="kp-group-name"><b translate="no">${esc(g.m.name)}</b><small><span>${esc(t(g.m.kind === 'arrangement' ? 'Gangenmenu' : 'À la carte'))}</span> · <span class="kp-n">${n}</span> <span>${esc(t(n === 1 ? 'gerecht' : 'gerechten'))}</span></small></span>${total}</button>${open ? `${table(g.list)}<div class="kp-group-foot">${edit ? `<button type="button" class="btn btn-sm" onclick="newCostDish('${escJs(g.id)}')">${esc(t('Gerecht toevoegen'))}</button>` : ''}<button type="button" class="btn-quiet" onclick="openCostMenu('${escJs(g.id)}')">${esc(t('Menu openen'))}</button></div>` : ''}</div>`;
    })
    .join(
      ''
    )}</div></section><section class="kp-section kp-loose"><div class="kp-section-head"><h3>${esc(t('Losse gerechten'))} <small>${loose.length}</small></h3>${edit ? `<div class="kp-head-actions"><button type="button" class="btn btn-sm" onclick="newCostDish('')">${esc(t('Los gerecht maken'))}</button></div>` : ''}</div><p class="muted">${esc(t('Gerechten die in geen menu staan, bijvoorbeeld een dagschotel of een idee dat je wilt doorrekenen.'))}</p>${loose.length ? table(loose) : ''}</section>`;
}

function toggleCostDishGroup(id) {
  if (!costDishGroups.delete(id)) costDishGroups.add(id);
  renderFoodcost();
}

// Zonder menuId vraagt Savour in welk menu het gerecht komt; '' is een los gerecht.
async function newCostDish(menuId) {
  if (!costCanEdit()) return costProNotice();
  if (costData.dishesMissing)
    return toast(
      t('De foodcost calculator staat klaar, maar de database is nog niet bijgewerkt. Probeer het later nog eens.')
    );
  const name = await askText(t('Naam van het gerecht, zoals op de kaart'), '');
  if (name === null || !name.trim()) return;
  const d = await saveCostDish(
    { id: '', name: name.trim(), components: [], choices: {} },
    { name: name.trim(), components: [] }
  );
  if (d) await placeCostDish(d, menuId);
}

// Een nieuw gerecht meteen in een menu zetten (2026-12-18: de kok werkt meestal vanuit een menu) en openen.
async function placeCostDish(d, menuId) {
  const menus = costData.menus.filter(m => !m.archived);
  if (menuId === undefined && menus.length) {
    menuId = await askChoice(t('In welk menu staat dit gerecht?'), [
      ...menus.map((m, i) => ({ value: String(m.id), label: m.name, primary: i === menus.length - 1 })),
      { value: '', label: t('Nog in geen menu') }
    ]);
  }
  if (menuId && (await menusPutDish(menuId, d.id))) costDishGroups.add(String(menuId));
  if (document.querySelector('#appShell .view.active')?.id === 'foodcost') renderFoodcost();
  openDishEditor(d.id);
}

// Gerecht (2026-12-17): links de onderdelen per bord, rechts de live berekening zoals in Snel rekenen.
// Verkoopprijs: zonder eigen prijs rekent Savour hem uit met de doel-foodcost (Auto); met het slotje kies je zelf.
function openDishEditor(id) {
  const d = costDish(id);
  if (!d) return;
  const edit = costCanEdit();
  const x = costOfDish(d);
  const did = escJs(d.id);
  const min = x.c.complete ? '' : `<em>${t('minstens')}</em>`;
  const vat = Number(costData.settings.vat_pct ?? 9);
  const suggest = x.c.total > 0 ? fcSuggestedPrice(x.c.total, x.target) : null;
  const own = x.sell != null;
  const priceEx = own ? x.sell : suggest;
  const priceIn = priceEx != null ? fcWithVat(priceEx, vat) : null;
  const pct = priceEx ? fcFoodcostPct(x.c.total, priceEx) : null;
  const ok = pct != null ? pct <= x.target + 0.05 : null;
  const margin = priceEx != null ? priceEx - x.c.total : null;
  const lockIcon = open =>
    `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="${open ? 'M8 11V7a4 4 0 0 1 7.5-2' : 'M8 11V7a4 4 0 0 1 8 0v4'}"/></svg>`;
  const lock = edit
    ? `<button type="button" class="fc-lock${own ? ' is-own' : ''}" onclick="setDishLock('${did}')" title="${esc(t(own ? 'Weer uitrekenen' : 'Zelf een prijs kiezen'))}">${lockIcon(own)}${esc(t(own ? 'Eigen' : 'Auto'))}</button>`
    : '';
  const rounds =
    edit && !own && priceIn
      ? costRoundPrices(priceIn)
          .map(
            v =>
              `<button type="button" class="fc-chip" onclick="setDishPriceIn('${did}', ${v})">${esc(fcMoney(v))}<small>${esc(fcPct(fcFoodcostPct(x.c.total, fcWithoutVat(v, vat))))}</small></button>`
          )
          .join('')
      : '';
  const panel = `<aside class="kp-live fc-side">
    <div class="fc-kicker">${esc(t('Live berekening'))}</div>
    <div class="fc-tile fc-tile-main"><span>${esc(t('Kostprijs per bord'))}</span><b>${min}${fcMoney(x.c.total)}</b>${x.c.complete ? '' : `<small>${esc(t('Nog niet compleet: een onderdeel mist een prijs of hoeveelheid.'))}</small>`}</div>
    <div class="fc-tile"><div class="fc-tile-top"><span>${esc(t('Verkoopprijs zonder btw'))}</span>${lock}</div>${
      own && edit
        ? `<span class="fc-own"><em>€</em><input inputmode="decimal" value="${esc(fcNum(Math.round(x.sell * 100) / 100))}" onchange="setDishField('${did}', 'sell_price', this.value)" aria-label="${esc(t('Verkoopprijs zonder btw'))}"></span>`
        : `<b>${priceEx != null ? (x.c.complete || own ? '' : '≥ ') + fcMoney(priceEx) : '–'}</b>`
    }<small>${esc(t(own ? 'Je eigen kaartprijs. Tik op het slotje om weer uit te rekenen.' : 'Uitgerekend met je doel-foodcost. Tik op het slotje om zelf een prijs te kiezen.'))}</small></div>
    <div class="fc-tile"><span>${esc(t('Verkoopprijs met btw'))} (<span class="kp-n">${fcPct(vat)}</span>)</span><b>${priceIn != null ? fcMoney(priceIn) : '–'}</b></div>
    <div class="fc-tile fc-tile-fc${ok === true ? ' is-ok' : ok === false ? ' is-high' : ''}"><span>${esc(t('Foodcost'))}</span><b>${pct != null ? (x.c.complete ? '' : '≥ ') + fcPct(pct) : '–'}</b>${ok == null ? '' : `<small>${esc(t(ok ? 'Binnen je doel' : 'Boven je doel'))} (<span class="kp-n">${fcPct(x.target)}</span>)</small>`}</div>
    <div class="fc-line"><span>${esc(t('Marge per bord'))}</span><b>${margin != null ? (x.c.complete ? '' : '≤ ') + fcMoney(margin) : '–'}</b></div>
    ${rounds ? `<div class="fc-rounds"><span class="fc-cap-line">${esc(t('Afgeronde prijzen met btw'))}</span>${rounds}</div>` : ''}
    <div class="fc-set"><label class="fc-field"><span>${esc(t('Doel foodcost (%)'))}</span><input inputmode="decimal" value="${esc(fcNum(d.target_pct ?? ''))}" placeholder="${esc(fcNum(x.target))}" onchange="setDishField('${did}', 'target_pct', this.value)" ${edit ? '' : 'readonly'}></label></div>
  </aside>`;
  // Telefoon: de onderdelen staan bovenaan, met de belangrijkste cijfers in een smalle balk die blijft staan.
  const bar = `<div class="kp-dish-bar"><span>${esc(t('Kostprijs'))} <b>${x.c.complete ? '' : '≥ '}${fcMoney(x.c.total)}</b></span><span>${esc(t('Foodcost'))} <b class="${ok === false ? 'is-high' : ''}">${pct != null ? (x.c.complete ? '' : '≥ ') + fcPct(pct) : '–'}</b></span></div>`;
  let allergens = '';
  try {
    if (productsVisible(productScopeOf(x.r))) allergens = allergenChips(recipeAllergenInfo(x.r).allergens, 'is-small');
  } catch (e) {}
  const parts = d.components.length
    ? costLinesHtml(x.r, x.c, 1, edit)
    : `<p class="muted">${esc(t('Nog geen onderdelen. Voeg een recept toe (bijvoorbeeld 1 portie beurre blanc) of een ingrediënt (bijvoorbeeld 160 g kabeljauwfilet).'))}</p>`;
  const el = costDialog(
    `<h2 class="sv-dialog-title" translate="no">${esc(d.name)}</h2>${bar}<div class="kp-dish-grid"><div class="kp-dish-main rp-cost"><h3 class="kp-sub">${esc(t('Onderdelen per bord'))}</h3>${parts}${edit ? `<div class="kp-actions"><button type="button" class="btn" onclick="addDishRecipe('${did}')">${esc(t('Recept toevoegen'))}</button><button type="button" class="btn" onclick="addDishIngredient('${did}')">${esc(t('Ingrediënt toevoegen'))}</button></div>` : ''}${allergens ? `<h3 class="kp-sub">${esc(t('Allergenen'))}</h3><div class="kp-allergens kp-dish-allergens">${allergens}</div>` : ''}${edit ? `<div class="kp-actions kp-dish-more"><button type="button" class="btn-quiet" onclick="renameDish('${did}')">${esc(t('Naam aanpassen'))}</button><button type="button" class="btn-quiet kp-danger" onclick="removeDishAsk('${did}')">${esc(t('Gerecht verwijderen'))}</button></div>` : ''}<p class="rp-allergens-source">${esc(t('Prijzen zonder btw. Alleen jij ziet je prijzen, ook in een keukenteam.'))}</p></div>${panel}</div>`,
    'kp-dish'
  );
  el.dataset.dish = d.id;
  costOpenFrom = { d: String(d.id) };
  rememberViewState();
}

// Slotje: van Auto naar een eigen prijs (begint bij de uitgerekende prijs) of terug naar Auto.
async function setDishLock(id) {
  if (!costCanEdit()) return costProNotice();
  const d = costDish(id);
  if (!d) return;
  const x = costOfDish(d);
  const next = x.sell != null ? null : x.c.total > 0 ? fcSuggestedPrice(x.c.total, x.target) : null;
  if (x.sell == null && next == null) return toast(t('Voeg eerst onderdelen met een prijs toe.'));
  if (await saveCostDish(d, { sell_price: next == null ? null : Math.round(next * 10000) / 10000 })) {
    costRefresh();
    openDishEditor(id);
  }
}

// Een afgeronde prijs met btw overnemen; opgeslagen zonder btw (4 decimalen, zodat het met btw precies klopt).
async function setDishPriceIn(id, priceIn) {
  if (!costCanEdit()) return costProNotice();
  const d = costDish(id);
  if (!d) return;
  const vat = Number(costData.settings.vat_pct ?? 9);
  if (await saveCostDish(d, { sell_price: Math.round(fcWithoutVat(priceIn, vat) * 10000) / 10000 })) {
    costRefresh();
    openDishEditor(id);
  }
}

// Ronde prijzen met btw net boven de uitgerekende prijs: op ,50, op ,95 en op een heel bedrag.
function costRoundPrices(v) {
  if (!(v > 0)) return [];
  const list = [
    Math.ceil(v * 2) / 2,
    Math.floor(v) + 0.95 >= v ? Math.floor(v) + 0.95 : Math.floor(v) + 1.95,
    Math.ceil(v)
  ];
  return [...new Set(list.map(x => Math.round(x * 100) / 100))].filter(x => x >= v - 0.001).sort((a, b) => a - b);
}

async function setDishField(id, field, value) {
  if (!costCanEdit()) return costProNotice();
  const d = costDish(id);
  if (!d) return;
  const n = String(value).trim() === '' ? null : fcInputNumber(value);
  if (field === 'sell_price' && n !== null && !(n >= 0)) return toast(t('Vul een bedrag in, bijvoorbeeld 24,50.'));
  if (field === 'target_pct' && n !== null && !(n > 0 && n < 100))
    return toast(t('Vul een percentage tussen 1 en 99 in.'));
  if (await saveCostDish(d, { [field]: n })) costRefresh();
}

async function addDishRecipe(id) {
  const d = costDish(id);
  if (!d) return;
  const rid = await pickLinkedRecipe({ id: '' }, t('Recept toevoegen'), null);
  if (!rid) return openDishEditor(id);
  const r = findRecipe(rid);
  if (!r) return openDishEditor(id);
  const y = fcYieldAmount(r.yield);
  const suggestion = y && (y.kind === 'g' || y.kind === 'ml') ? '' : '1 ' + t('portie');
  const amount = await askText(
    `${r.title}\n\n${t('Hoeveel gaat er op één bord? Bijvoorbeeld 1 portie, 40 ml of 120 g. Het recept levert:')} ${r.yield || '–'}`,
    suggestion
  );
  if (amount === null || !amount.trim()) return openDishEditor(id);
  if (!parseIngredientAmount(amount.trim())) {
    toast(t('Begin met een hoeveelheid, bijvoorbeeld 1 portie of 40 ml.'));
    return openDishEditor(id);
  }
  await saveDishParts(d, [...d.components, { line: `${amount.trim()} ${r.title}`, recipe_id: String(r.id) }]);
}

async function addDishIngredient(id) {
  const d = costDish(id);
  if (!d) return;
  const line = await askText(
    t('Ingrediënt met de hoeveelheid per bord, bijvoorbeeld 160 g kabeljauwfilet of 3 blaadjes shiso.'),
    ''
  );
  if (line === null || !line.trim()) return openDishEditor(id);
  if (!parseIngredientAmount(line.trim())) {
    toast(t('Begin met een hoeveelheid, bijvoorbeeld 160 g kabeljauwfilet.'));
    return openDishEditor(id);
  }
  await saveDishParts(d, [...d.components, { line: line.trim() }]);
}

async function saveDishParts(d, components) {
  if (await saveCostDish(d, { components })) {
    costRefresh();
    openDishEditor(d.id);
  }
}
// Hoeveelheid per bord, in te vullen in de lijst zelf (Foodcost → gerecht en Menu's): typen, Enter of Tab en
// door naar het volgende onderdeel. Opslaan gaat één voor één (costAmountQueue), zodat snel invullen niets verliest.
let costAmountQueue = Promise.resolve();
function costAmountInput(dishId, i, line) {
  const { amount } = fcLineParts(line);
  return `<input class="kp-amount" inputmode="text" autocomplete="off" data-part="${esc(dishId)}:${i}" data-was="${esc(amount)}" value="${esc(amount)}" placeholder="${esc(fcT('bijv. 160 g'))}" aria-label="${esc(fcT('Hoeveelheid per bord'))}" onkeydown="costAmountKey(event, this)" onchange="saveCostAmount(this)" onblur="saveCostAmount(this)" translate="no">`;
}
function costAmountKey(e, input) {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  saveCostAmount(input);
  const all = [...input.closest('ul').querySelectorAll('.kp-amount')];
  const next = all[all.indexOf(input) + 1];
  if (next) {
    next.focus();
    next.select();
  } else input.blur();
}
function saveCostAmount(input) {
  const text = input.value.trim();
  if (text === input.dataset.was) return;
  input.dataset.was = text;
  const at = input.dataset.part.lastIndexOf(':');
  const id = input.dataset.part.slice(0, at);
  const i = Number(input.dataset.part.slice(at + 1));
  costAmountQueue = costAmountQueue.then(async () => {
    const d = costDish(id);
    const part = d?.components[i];
    if (!part) return;
    const line = fcSetLineAmount(part.line, text);
    if (line === null) toast(t('Begin met een getal, bijvoorbeeld 160 g, 40 ml of 1 portie.'));
    else if (line !== part.line)
      await saveCostDish(d, { components: d.components.map((c, n) => (n === i ? { ...c, line } : c)) });
    costKeepAmount(() =>
      document.querySelector('#appShell .view.active')?.id === 'menus' && !$('costDialog')
        ? renderMenus()
        : costRefresh()
    );
  });
}
// Opnieuw tekenen terwijl de kok al in het volgende veld typt: dat veld, de tekst en de plek op het scherm blijven.
function costKeepAmount(draw) {
  const a = document.activeElement;
  const part = a?.dataset?.part;
  const keep = part ? { value: a.value, start: a.selectionStart, end: a.selectionEnd } : null;
  if (keep) a.dataset.was = a.value;
  const top = document.querySelector('#costDialog .sv-dialog-box')?.scrollTop || 0;
  draw();
  const box = document.querySelector('#costDialog .sv-dialog-box');
  if (box) box.scrollTop = top;
  const next = keep && [...document.querySelectorAll('.kp-amount')].find(x => x.dataset.part === part);
  if (!next) return;
  next.focus({ preventScroll: true });
  next.value = keep.value;
  next.setSelectionRange(keep.start, keep.end);
}

// Tekst van een onderdeel aanpassen ("patrijs" → "patrijsfilet"); de hoeveelheid staat in het veld ervoor.
async function renameDishPart(id, i) {
  const d = costDish(id);
  const part = d?.components[i];
  if (!part) return;
  const { amount, name } = fcLineParts(part.line);
  const v = await askText(t('Naam van het onderdeel'), name);
  if (v === null || !v.trim() || v.trim() === name) return;
  const line = (amount ? amount + ' ' : '') + v.trim();
  const components = d.components.map((c, n) => (n === i ? { ...c, line } : c));
  // Een prijs of vast bedrag van dit onderdeel verhuist mee naar de nieuwe naam.
  const choices = { ...d.choices };
  const was = ingredientKey(part.line);
  const now = ingredientKey(line);
  if (choices[was] && was !== now && !choices[now]) {
    choices[now] = choices[was];
    if (!components.some(c => ingredientKey(c.line) === was)) delete choices[was];
  }
  if (await saveCostDish(d, { components, choices })) {
    costRefresh();
    openDishEditor(d.id);
  }
}

// De prijs die alleen bij dit gerecht hoort (uit de calculator) aanpassen; verpakking en afval blijven gelijk.
async function askDishPrice(dishId, key) {
  if (!costCanEdit()) return costProNotice();
  const p = costDish(dishId)?.choices?.[key]?.price;
  if (!p) return;
  const v = await askText(
    `${fcT('Inkoopprijs zonder btw voor')} ${fcQty(Number(p.pack_qty), p.pack_unit)}`,
    fcNum(Number(p.price))
  );
  if (v === null) return;
  const n = fcInputNumber(v);
  if (n === null || !(n >= 0)) return toast(t('Vul een bedrag in, bijvoorbeeld 24,50.'));
  await setCostChoice(dishId, key, { price: { ...p, price: n } });
}

async function removeDishPart(id, i) {
  const d = costDish(id);
  if (!d) return;
  await saveDishParts(
    d,
    d.components.filter((_, n) => n !== i)
  );
}
async function renameDish(id) {
  const d = costDish(id);
  if (!d) return;
  const name = await askText(t('Naam van het gerecht, zoals op de kaart'), d.name);
  if (name && name.trim() && (await saveCostDish(d, { name: name.trim() }))) costRefresh();
  openDishEditor(id);
}
async function removeDishAsk(id) {
  const d = costDish(id);
  if (!d) return;
  if (
    !(await askConfirm(
      `${d.name}\n\n${t('Dit gerecht verwijderen? Het gaat ook uit je menu’s. Je recepten veranderen niet.')}`,
      { danger: true, confirmLabel: t('Verwijderen') }
    ))
  )
    return openDishEditor(id);
  if (!(await costDelete('cost_dishes', id))) return;
  costData.dishes = costData.dishes.filter(x => x.id !== id);
  costData.menuItems = costData.menuItems.filter(i => String(i.dish_id) !== id);
  closeCostDialog();
  costRefresh();
}

// Welke ingrediënten missen een prijs, het vaakst gebruikt eerst: daar begint de kok.
function costMissingIngredients() {
  const map = new Map();
  [...costAllRecipes(), ...costData.dishes.filter(d => !d.archived).map(costDishAsRecipe)].forEach(r => {
    const c = costOfRecipe(r);
    c.lines.forEach(x => {
      if (!['geen-product', 'geen-prijs', 'eenheid'].includes(x.status) || x.steps?.recipe) return;
      const m = map.get(x.key) || {
        key: x.key,
        line: x.line,
        recipeId: r.id,
        group: x.status === 'geen-product' ? costAllergenProduct(x.key, productScopeOf(r)) : null,
        count: 0,
        status: x.status,
        product: x.steps?.product || null,
        need: x.steps?.need
      };
      m.count++;
      map.set(x.key, m);
    });
  });
  return [...map.values()].sort((a, b) => b.count - a.count || a.key.localeCompare(b.key, 'nl'));
}

// ---- Alles in één keer koppelen ----
// Duizenden ingrediëntregels één voor één koppelen is niet te doen. Savour groepeert de schrijfwijzen via het product
// voor de allergenen ("koude roomboter", "boter, zacht" → Roomboter), zoekt per groep het beste voorstel uit je
// prijslijst en zet alles in één overzicht. Zekere voorstellen staan aangevinkt, de rest kies je; pas na "Koppelen"
// wordt er iets opgeslagen. Wat niet klopt vink je uit; later aanpassen kan altijd bij het product.
let costBulk = null;

function openCostBulkLink() {
  if (!costCanEdit()) return costProNotice();
  const groups = new Map();
  costMissingIngredients()
    .filter(m => m.status === 'geen-product')
    .forEach(m => {
      const id = m.group ? 'p:' + m.group.id : 'k:' + m.key;
      const g = groups.get(id) || {
        id,
        name: m.group ? m.group.name : m.key,
        linkKey: m.group ? productKey(m.group.name) : m.key,
        keys: [],
        count: 0
      };
      g.keys.push(m.key);
      g.count += m.count;
      groups.set(id, g);
    });
  const rows = [...groups.values()].map(g => {
    let options = costSuggestionsScored(g.name, 5);
    if (!options.length) for (const k of g.keys) if ((options = costSuggestionsScored(k, 5)).length) break;
    // Alleen aangevinkt als er precies één duidelijke kandidaat is; bij twee slagrooms kiest de kok zelf.
    const sure = !!options[0]?.sure && options.filter(o => o.sure).length === 1;
    return { ...g, options, choice: options[0]?.cp.id || '', use: sure, sure };
  });
  rows.sort((a, b) => b.options.length - a.options.length || b.count - a.count);
  costBulk = { rows, saving: false };
  renderCostBulkLink();
}

function renderCostBulkLink() {
  const rows = costBulk.rows.filter(r => r.options.length);
  const none = costBulk.rows.length - rows.length;
  const chosen = rows.filter(r => r.use && r.choice).length;
  const option = (r, o) => {
    const cur = costCurrentPrice(o.cp);
    const price = cur
      ? ` · ${fcMoney(Number(cur.price.price))} ${cur.price.pack_text || fcQty(Number(cur.price.pack_qty), cur.price.pack_unit)}`
      : '';
    return `<option value="${esc(o.cp.id)}"${r.choice === o.cp.id ? ' selected' : ''}>${esc(o.cp.name + price)}</option>`;
  };
  const list = rows
    .map((r, i) => {
      const idx = costBulk.rows.indexOf(r);
      const variants =
        r.keys.length > 1
          ? `<small class="kp-bulk-keys" translate="no">${esc(r.keys.slice(0, 4).join(', '))}${r.keys.length > 4 ? ' …' : ''}</small>`
          : '';
      return `<li class="${r.use ? 'is-on' : ''}"><label><input type="checkbox" ${r.use ? 'checked' : ''} onchange="costBulk.rows[${idx}].use=this.checked;renderCostBulkLink()"><span><b translate="no">${esc(r.name)}</b><small><span class="kp-n">${r.count}</span> <span>${esc(t(r.count === 1 ? 'regel' : 'regels'))}</span>${r.sure ? '' : ` · <span>${esc(t('controleer'))}</span>`}</small>${variants}</span></label><select class="sv-dialog-input" onchange="costBulk.rows[${idx}].choice=this.value;costBulk.rows[${idx}].use=!!this.value;renderCostBulkLink()" translate="no"><option value="">– ${esc(t('niet koppelen'))}</option>${r.options.map(o => option(r, o)).join('')}</select></li>`;
    })
    .join('');
  const scroll = document.querySelector('#costDialog .kp-bulk-rows')?.scrollTop || 0;
  costDialog(
    `<h2 class="sv-dialog-title">${esc(t('Alles in één keer koppelen'))}</h2><p class="kp-why">${esc(t('Per ingrediënt uit je recepten het beste voorstel uit je prijslijst. Schrijfwijzen van hetzelfde product staan samen. Zekere voorstellen staan aangevinkt; kijk de rest na en kies zo nodig een ander product. Er wordt niets gekoppeld voordat je op Koppelen drukt.'))}</p><div class="kp-imp-tools"><button type="button" class="btn-quiet" onclick="costBulk.rows.forEach(r=>r.use=r.sure&&!!r.choice);renderCostBulkLink()">${esc(t('Alleen zekere aanvinken'))}</button><button type="button" class="btn-quiet" onclick="costBulk.rows.forEach(r=>r.use=!!r.choice);renderCostBulkLink()">${esc(t('Alles met een voorstel aanvinken'))}</button><button type="button" class="btn-quiet" onclick="costBulk.rows.forEach(r=>r.use=false);renderCostBulkLink()">${esc(t('Niets aanvinken'))}</button></div><ul class="kp-bulk-rows">${list || `<li class="muted">${esc(t('Geen voorstellen gevonden.'))}</li>`}</ul>${none ? `<p class="kp-note"><span class="kp-n">${none}</span> <span>${esc(t(none === 1 ? 'ingrediënt zonder voorstel: dat vul je later zelf in.' : 'ingrediënten zonder voorstel: die vul je later zelf in.'))}</span></p>` : ''}<div class="kp-actions"><button type="button" class="btn gold" onclick="saveCostBulkLink()" ${chosen && !costBulk.saving ? '' : 'disabled'}><span class="kp-n">${chosen}</span> <span>${esc(t(chosen === 1 ? 'ingrediënt koppelen' : 'ingrediënten koppelen'))}</span></button></div>`,
    'kp-import kp-bulk'
  );
  const box = document.querySelector('#costDialog .kp-bulk-rows');
  if (box) box.scrollTop = scroll;
}

async function saveCostBulkLink() {
  if (!costBulk || costBulk.saving) return;
  const chosen = costBulk.rows.filter(r => r.use && r.choice);
  if (!chosen.length) return;
  costBulk.saving = true;
  renderCostBulkLink();
  // Per product één keer opslaan, met alle namen die erbij horen.
  const byProduct = new Map();
  chosen.forEach(r => {
    if (!byProduct.has(r.choice)) byProduct.set(r.choice, []);
    byProduct.get(r.choice).push(r.linkKey);
  });
  let linked = 0;
  let full = 0;
  try {
    for (const [id, keys] of byProduct) {
      const cp = costData.products.find(x => x.id === id);
      if (!cp) continue;
      const names = [...new Set([...cp.aliases, ...keys])];
      if (names.length > 80) full += names.length - 80;
      const saved = await saveCostProduct({ ...cp, aliases: names.slice(0, 80) });
      if (!saved) break;
      linked += keys.length;
    }
  } finally {
    costBulk.saving = false;
  }
  closeCostDialog();
  toast(`${linked} ${t(linked === 1 ? 'ingrediënt gekoppeld' : 'ingrediënten gekoppeld')}`);
  if (full) toast(t('Een product heeft het maximum van 80 schrijfwijzen bereikt; de rest is niet gekoppeld.'));
  costRefresh();
}

// Melding bij producten zonder prijs die dezelfde naam hebben als een product met prijs.
function costMergeNoticeHtml() {
  const pairs = costMergeCandidates();
  if (!pairs.length || !costCanEdit()) return '';
  return `<div class="kp-empty kp-merge"><p><span class="kp-n">${pairs.length}</span> <span>${esc(t(pairs.length === 1 ? 'product zonder prijs heeft dezelfde naam als een product met prijs:' : 'producten zonder prijs hebben dezelfde naam als een product met prijs:'))}</span> <span translate="no">${esc(pairs.map(x => x.from.name).join(', '))}</span>. <span>${esc(t('Samenvoegen zet je koppelingen over naar het product met prijs.'))}</span></p><button type="button" class="btn gold" onclick="mergeCostProductsAsk()">${esc(t('Samenvoegen'))}</button></div>`;
}

async function mergeCostProductsAsk() {
  const pairs = costMergeCandidates();
  if (!pairs.length) return;
  if (
    !(await askConfirm(
      t(
        'Samenvoegen? De namen waaronder deze producten in je recepten staan gaan naar het product met prijs; het product zonder prijs verdwijnt. Je recepten veranderen niet.'
      ),
      { confirmLabel: t('Samenvoegen') }
    ))
  )
    return;
  const n = await mergeCostProducts(pairs);
  toast(`${n} ${t(n === 1 ? 'product samengevoegd' : 'producten samengevoegd')}`);
  costRefresh();
}

// Knopjes "Lijkt op: …" bij een ingrediënt zonder prijs: één klik koppelt het aan dat product uit je prijslijst.
function costSuggestionsHtml(key) {
  const list = costSuggestions(key, 3);
  if (!list.length) return '';
  return `<span class="kp-suggestions"><small>${esc(t('Lijkt op'))}:</small>${list
    .map(cp => {
      const cur = costCurrentPrice(cp);
      return `<button type="button" class="kp-suggestion" onclick="linkCostProduct('${escJs(cp.id)}', '${escJs(key)}')" title="${esc(cur ? fcMoney(Number(cur.price.price)) + ' · ' + (cur.price.pack_text || '') : '')}"><span translate="no">${esc(cp.name)}</span></button>`;
    })
    .join('')}</span>`;
}

function costIngredientsHtml() {
  const missing = costMissingIngredients();
  const edit = costCanEdit();
  const todo = missing.length
    ? `${costMergeNoticeHtml()}<section class="kp-section"><div class="kp-section-head"><h3>${esc(t('Nog in te vullen'))} <small>${missing.length}</small></h3>${edit && costData.products.length && missing.some(m => m.status === 'geen-product') ? `<div class="kp-head-actions"><button type="button" class="btn btn-sm gold" onclick="openCostBulkLink()">${esc(t('Alles in één keer koppelen'))}</button></div>` : ''}</div><p class="muted">${esc(t('Het vaakst gebruikt bovenaan: daar levert een prijs het meeste op.'))}</p><ul class="kp-todo">${missing
        .slice(0, 60)
        .map(
          m =>
            `<li><span translate="no">${esc(m.product?.name || m.key)}</span><small><span class="kp-n">${m.count}</span> <span>${esc(t(m.count === 1 ? 'recept' : 'recepten'))}</span> · <span>${esc(t(costStatusText({ status: m.status, steps: { need: m.need } })))}</span></small>${edit ? `<button type="button" class="btn btn-sm" onclick="openCostProductEditor({ id: '${escJs(m.product?.id || '')}', key: '${escJs(m.key)}', line: '${escJs(m.line)}', recipeId: '${escJs(m.recipeId)}' })">${esc(t(m.product ? 'Aanvullen' : 'Prijs invullen'))}</button>` : ''}${edit && !m.product ? costSuggestionsHtml(m.key) : ''}</li>`
        )
        .join('')}</ul></section>`
    : '';
  const q = productKey(costSearch);
  const found = costData.products.filter(cp => !q || [cp.name, ...cp.aliases].some(n => productKey(n).includes(q)));
  const products = costShowAll ? found : found.slice(0, COST_LIST_STEP);
  const more =
    found.length > products.length
      ? `<button type="button" class="btn-quiet kp-more" onclick="costShowAll=true;renderFoodcost()"><span>${esc(t('Toon alle'))}</span> <span class="kp-n">${found.length}</span></button>`
      : '';
  const search =
    costData.products.length > 20
      ? `<input class="sv-dialog-input kp-search" id="kpSearch" type="search" autocomplete="off" placeholder="${esc(fcT('Zoek in je prijslijst'))}" value="${esc(costSearch)}" oninput="setCostSearch(this.value)">`
      : '';
  const list = `<section class="kp-section"><div class="kp-section-head"><h3>${esc(t('Je prijzen'))} <small>${costData.products.length}</small></h3>${search}${edit ? `<div class="kp-head-actions"><button type="button" class="btn btn-sm gold" onclick="openDeliveryImport()">${esc(t('Pakbon of factuur lezen'))}</button><button type="button" class="btn btn-sm" onclick="openCostImport()">${esc(t('Prijslijst inladen'))}</button><button type="button" class="btn btn-sm" onclick="openCostProductEditor({})">${esc(t('Product toevoegen'))}</button></div>` : ''}</div>${
    products.length
      ? `<div class="kp-table kp-products"><div class="kp-thead"><span>${t('Product')}</span><span>${t('Inkoop')}</span><span>${t('Per eenheid')}</span><span>${t('Leverancier')}</span><span>${t('Opbrengst')}</span></div>${products
          .map(cp => {
            const cur = costCurrentPrice(cp);
            const unit = cur ? fcUnitPrice(cur.price, cur.supplier) : null;
            const per = unit ? (unit.unit === 'stuk' ? unit.perUnit : unit.perUnit * 1000) : null;
            const perLabel = unit
              ? unit.unit === 'stuk'
                ? t('per stuk')
                : unit.unit === 'g'
                  ? t('per kg')
                  : t('per liter')
              : '';
            return `<button type="button" class="kp-trow" onclick="openCostProductEditor({ id: '${escJs(cp.id)}' })"><span class="kp-name" translate="no">${esc(cp.name)}</span><span data-label="${esc(fcT('Inkoop'))}">${cur ? `${fcMoney(Number(cur.price.price))} <small translate="no">${esc(cur.price.pack_text || fcQty(Number(cur.price.pack_qty), cur.price.pack_unit))}</small>` : `<span class="kp-chip">${esc(t('geen prijs'))}</span>`}</span><span data-label="${esc(fcT('Per eenheid'))}">${per != null ? `${fcUnitMoney(per)} <small>${esc(perLabel)}</small>` : '–'}</span><span data-label="${esc(fcT('Leverancier'))}" translate="no">${esc(cur?.supplier?.name || '')}</span><span data-label="${esc(fcT('Opbrengst'))}">${cp.yield_pct ? fcPct(Number(cp.yield_pct)) : '–'}</span></button>`;
          })
          .join('')}</div>${more}`
      : `<p class="muted">${esc(t('Nog geen prijzen.'))}</p>`
  }</section>`;
  return todo + list;
}

function costSuppliersHtml() {
  const edit = costCanEdit();
  return `<section class="kp-section"><div class="kp-section-head"><h3>${esc(t('Leveranciers'))}</h3>${edit ? `<div class="kp-head-actions"><button type="button" class="btn btn-sm" onclick="addCostSupplierFromList()">${esc(t('Leverancier toevoegen'))}</button></div>` : ''}</div><p class="muted">${esc(t('De korting die je met een leverancier hebt afgesproken, telt bij elke prijs van die leverancier. De lijstprijs blijft zo herkenbaar.'))}</p>${
    costData.suppliers.length
      ? `<ul class="kp-suppliers">${costData.suppliers
          .map(s => {
            const n = costData.prices.filter(p => String(p.supplier_id) === String(s.id)).length;
            return `<li><b translate="no">${esc(s.name)}</b><span>${Number(s.discount_pct) ? `<span>${esc(t('korting'))}</span> <span class="kp-n">${fcPct(Number(s.discount_pct))}</span>` : esc(t('geen korting'))}</span><small><span class="kp-n">${n}</span> <span>${esc(t(n === 1 ? 'prijs' : 'prijzen'))}</span></small>${edit ? `<span class="kp-row-actions"><button type="button" class="btn btn-sm" onclick="openCostImport('${escJs(s.id)}')">${esc(t('Prijslijst inladen'))}</button><button type="button" class="btn-quiet" onclick="editCostSupplier('${escJs(s.id)}')">${esc(t('Aanpassen'))}</button></span>` : ''}</li>`;
          })
          .join('')}</ul>`
      : `<p class="muted">${esc(t('Nog geen leveranciers.'))}</p>`
  }</section>${costImportsHtml()}`;
}
async function addCostSupplierFromList() {
  if (await askCostSupplier()) renderFoodcost();
}
async function editCostSupplier(id) {
  const s = costSupplier(id);
  if (s && (await askCostSupplier(s))) costRefresh();
}

function costSettingsHtml() {
  const s = costData.settings;
  const edit = costCanEdit();
  return `<section class="kp-section kp-settings"><h3>${esc(t('Standaard voor al je gerechten'))}</h3><label class="product-field"><span>${t('Doel foodcost')} (%)</span><input class="sv-dialog-input" inputmode="decimal" value="${esc(fcNum(s.target_pct))}" onchange="setCostSetting('target_pct', this.value)" ${edit ? '' : 'readonly'}><small class="muted">${esc(t('30% is netjes voor fine dining; banqueting en grote aantallen zitten vaak lager. Per gerecht kun je een ander doel kiezen.'))}</small></label><label class="product-field"><span>${t('Btw op eten')} (%)</span><input class="sv-dialog-input" inputmode="decimal" value="${esc(fcNum(s.vat_pct))}" onchange="setCostSetting('vat_pct', this.value)" ${edit ? '' : 'readonly'}><small class="muted">${esc(t('Savour rekent altijd zonder btw. De btw gebruikt het alleen om de prijs op de kaart te tonen.'))}</small></label><label class="product-field"><span>${t('Zout en peper zonder hoeveelheid')} (€)</span><input class="sv-dialog-input" inputmode="decimal" value="${esc(fcNum(s.seasoning_cost ?? ''))}" placeholder="${esc(t('niet gebruiken'))}" onchange="setCostSeasoning(this.value)" ${edit ? '' : 'readonly'}><small class="muted">${esc(t('Vast bedrag per regel met alleen zout en peper, bijvoorbeeld 0,02. Leeg: die regels blijven open tot je kiest.'))}</small></label></section>${costIndicationSettingsHtml()}`;
}

// ---- Savour-indicatie: meedoen en gebruiken ----
function costIndicationSettingsHtml() {
  if (!costData.indicationsReady) return '';
  const s = costData.settings;
  const edit = costCanEdit();
  const n = costData.indications.size;
  return `<section class="kp-section kp-settings"><h3>${esc(t('Savour-indicatie'))}</h3><p class="muted">${esc(t('Voor ingrediënten waar je zelf nog geen prijs voor hebt, rekent Savour met een richtprijs: een afgeronde horecaprijs zonder btw. Delen minstens 5 keukens hun prijs anoniem, dan gebruikt Savour de mediaan daarvan. Niemand ziet ooit jouw prijzen of wie wat betaalt.'))}</p><label class="kp-check"><input type="checkbox" ${s.use_indications === false ? '' : 'checked'} onchange="setCostToggle('use_indications', this.checked)" ${edit ? '' : 'disabled'}><span><b>${esc(t('Indicaties gebruiken als ik zelf geen prijs heb'))}</b><small>${esc(t('Altijd zichtbaar als indicatie (≈). Je eigen prijs gaat altijd voor.'))} <span class="kp-n">${n}</span> <span>${esc(t('ingrediënten met een indicatie.'))}</span></small></span></label><label class="kp-check"><input type="checkbox" ${s.share_prices ? 'checked' : ''} onchange="setCostToggle('share_prices', this.checked)" ${edit ? '' : 'disabled'}><span><b>${esc(t('Mijn prijzen anoniem delen voor de Savour-indicatie'))}</b><small>${esc(t('Savour kijkt elke gedeelde prijs eerst na en gebruikt hem alleen samen met die van minstens 4 andere keukens, als mediaan. Je naam, leveranciers en losse prijzen worden nooit getoond. Zet je dit uit, dan telt je volgende berekening niet meer mee.'))}</small></span></label></section>`;
}
async function setCostToggle(field, on) {
  if (!costCanEdit()) return costProNotice();
  if (await saveCostSettings({ [field]: !!on })) {
    toast(t('Opgeslagen'));
    costRefresh();
  }
}
async function setCostSetting(field, value) {
  if (!costCanEdit()) return costProNotice();
  const n = fcInputNumber(value);
  const ok = field === 'target_pct' ? n > 0 && n < 100 : n >= 0 && n < 100;
  if (!ok) return toast(t('Vul een percentage tussen 1 en 99 in.'));
  if (await saveCostSettings({ [field]: n })) toast(t('Opgeslagen'));
}

// ---- Menu's ----
// Een menu staat op één plek: het scherm Menu's, met het tabblad Kostprijs (js/features/menus.js). Terug gaat naar
// Kostprijs → Menu's (menusFromCost).
function openCostMenu(id, tab = 'cost') {
  menusOpenId = String(id);
  menusDishOpen = null;
  menusTab = tab;
  menusFromCost = true;
  go('menus');
  window.scrollTo({ top: 0 });
}
function backToCostMenus() {
  menusOpenId = null;
  menusFromCost = false;
  costTab = 'menus';
  go('foodcost');
}

// Tabblad Menu's: dezelfde kaartjes als het scherm Menu's, met wat het menu kost. Bij een gangenmenu telt alles op
// (iedereen eet alles); bij een kaart zegt alleen de gemiddelde foodcost iets.
function costMenusHtml() {
  const menus = costData.menus.filter(m => !m.archived);
  const make = costCanEdit()
    ? `<div class="kp-head-actions"><button type="button" class="btn btn-sm gold" onclick="newCostMenu()">${esc(t('Menu maken'))}</button></div>`
    : '';
  const sum = m => {
    const items = costMenuItems(m.id);
    if (!items.length) return '';
    if (m.kind === 'arrangement')
      return `<span class="kp-tile-cost"><span>${esc(t('Kostprijs'))}</span> <b>${(items.every(x => x.c.complete) ? '' : '≥ ') + fcMoney(items.reduce((s, x) => s + x.c.total, 0))}</b></span>`;
    const priced = items.filter(x => x.sell && x.c.complete);
    return `<span class="kp-tile-cost"><span>${esc(t('Gemiddelde foodcost'))}</span> <b>${priced.length ? fcPct(priced.reduce((s, x) => s + fcFoodcostPct(x.c.total, x.sell), 0) / priced.length) : '–'}</b></span>`;
  };
  return `<section class="kp-section"><div class="kp-section-head"><h3>${esc(t('Menu’s'))} <small>${menus.length}</small></h3>${make}</div><p class="muted">${esc(t('Dezelfde menu’s als onder Functies → Menu’s. Wat je op de ene plek verandert, staat ook op de andere.'))}</p>${menus.length ? menusTilesHtml(menus, 'openCostMenu', sum) : `<p class="muted">${esc(t('Nog geen menu’s.'))}</p>`}</section>`;
}
async function newCostMenu() {
  const saved = await menusCreate();
  if (saved) openCostMenu(saved.id, 'card');
}

function costMenuItems(menuId) {
  return costData.menuItems
    .filter(i => String(i.menu_id) === String(menuId))
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map(i => {
      const d = i.dish_id ? costDish(i.dish_id) : null;
      if (!d) return null;
      const x = costOfDish(d);
      return { i, d, r: x.r, c: x.c, sell: x.sell, per: x.c.total, margin: x.margin };
    })
    .filter(Boolean);
}

// Tabblad Kostprijs van een menu: per gerecht de kosten, en bij een kaart de menu engineering.
function costMenuHtml(m) {
  const edit = costCanEdit();
  const items = costMenuItems(m.id);
  const head = `<div class="kp-section-head"><h3>${esc(t('Kostprijs'))}</h3></div>`;
  const allIn = items.every(x => x.c.complete);
  if (m.kind === 'arrangement') {
    const total = items.reduce((s, x) => s + (x.per ?? 0), 0);
    const price = Number(m.price) > 0 ? Number(m.price) : null;
    const pct = price ? fcFoodcostPct(total, price) : null;
    const target = Number(costData.settings.target_pct) || 30;
    const rows = items
      .map(
        x =>
          `<div class="kp-trow"><span class="kp-name"><button type="button" class="btn-quiet" onclick="openDishEditor('${escJs(x.d.id)}')" translate="no">${esc(x.d.name)}</button></span><span data-label="${esc(fcT('Kostprijs'))}">${(x.c.complete ? '' : '≥ ') + fcMoney(x.per)}</span>${edit ? `<button type="button" class="btn-quiet" onclick="removeCostMenuItem('${escJs(x.i.id)}')" aria-label="${esc(t('Verwijderen'))}">×</button>` : '<span></span>'}</div>`
      )
      .join('');
    return `<section class="kp-section">${head}<div class="kp-figures"><div class="kp-fig"><span>${t('Kostprijs gangenmenu')}</span><b>${allIn ? '' : `<em>${t('minstens')}</em>`}${fcMoney(total)}</b></div>${price ? `<div class="kp-fig${pct > target ? ' is-over' : ''}"><span>${t('Foodcost %')}</span><b>${(allIn ? '' : '≥ ') + fcPct(pct)}</b><small><span>${esc(t('doel'))}</span> <span class="kp-n">${fcPct(target)}</span></small></div>` : ''}${price || items.length < 3 ? `<div class="kp-fig"><span>${t('Prijs zonder btw')}</span><b>${price ? fcMoney(price) : '–'}</b>${edit ? `<small><button type="button" class="btn-quiet" onclick="setCostMenuPrice('${escJs(m.id)}')">${esc(t(price ? 'Aanpassen' : 'Invullen'))}</button></small>` : ''}</div>` : ''}</div><div class="kp-table kp-menu">${rows || `<p class="muted kp-none">${esc(t('Voeg de gangen toe.'))}</p>`}</div>${items.length < 3 ? '' : menusGangsHtml(m)}</section>`;
  }
  // Kaart: per gerecht marge en verkocht; menu engineering zodra er verkoopcijfers zijn.
  const me = fcMenuEngineering(
    items
      .filter(x => x.margin != null && x.i.sold != null)
      .map(x => ({ id: String(x.i.id), sold: Number(x.i.sold), margin: x.margin }))
  );
  const label = { star: 'Star', plowhorse: 'Plowhorse', puzzle: 'Puzzle', dog: 'Dog' };
  const rows = items
    .map(x => {
      const cls = me.classes[String(x.i.id)];
      const pct = x.per != null && x.sell ? fcFoodcostPct(x.per, x.sell) : null;
      return `<div class="kp-trow"><span class="kp-name"><button type="button" class="btn-quiet" onclick="openDishEditor('${escJs(x.d.id)}')" translate="no">${esc(x.d.name)}</button></span><span data-label="${esc(fcT('Kostprijs'))}">${(x.c.complete ? '' : '≥ ') + fcMoney(x.per)}</span><span data-label="${esc(fcT('Verkoopprijs'))}">${x.sell ? fcMoney(x.sell) : `<span class="kp-chip">${esc(t('prijs?'))}</span>`}</span><span data-label="Foodcost">${pct != null ? (x.c.complete ? '' : '≥ ') + fcPct(pct) : '–'}</span><span data-label="${esc(fcT('Marge'))}">${x.margin != null ? fcMoney(x.margin) : '–'}</span><span data-label="${esc(fcT('Verkocht'))}"><input class="kp-sold" inputmode="numeric" value="${x.i.sold ?? ''}" placeholder="0" onchange="setCostSold('${escJs(x.i.id)}', this.value)" ${edit ? '' : 'readonly'} aria-label="${esc(t('Verkocht'))}"></span><span>${cls ? `<span class="kp-class kp-${cls}">${label[cls]}</span>` : ''}</span>${edit ? `<button type="button" class="btn-quiet" onclick="removeCostMenuItem('${escJs(x.i.id)}')" aria-label="${esc(t('Verwijderen'))}">×</button>` : '<span></span>'}</div>`;
    })
    .join('');
  const notReady = items.filter(x => x.margin == null).length;
  // Overzicht bovenaan (2026-12-17): gemiddelde foodcost, en met verkoopcijfers omzet en marge van de kaart.
  const priced = items.filter(x => x.sell && x.c.complete);
  const counted = priced.filter(x => x.i.sold != null && Number(x.i.sold) > 0);
  const turnover = counted.reduce((s, x) => s + x.sell * Number(x.i.sold), 0);
  const avgPct = counted.length
    ? (counted.reduce((s, x) => s + x.per * Number(x.i.sold), 0) / turnover) * 100
    : priced.length
      ? priced.reduce((s, x) => s + fcFoodcostPct(x.per, x.sell), 0) / priced.length
      : null;
  const target = Number(costData.settings.target_pct) || 30;
  const summary = items.length
    ? `<div class="kp-figures kp-menu-sum"><div class="kp-fig"><span>${esc(t('Gerechten'))}</span><b>${items.length}</b></div><div class="kp-fig${avgPct != null && avgPct > target ? ' is-over' : ''}"><span>${esc(t(counted.length ? 'Foodcost van de verkoop' : 'Gemiddelde foodcost'))}</span><b>${avgPct != null ? fcPct(avgPct) : '–'}</b><small><span>${esc(t('doel'))}</span> <span class="kp-n">${fcPct(target)}</span></small></div>${counted.length ? `<div class="kp-fig"><span>${esc(t('Omzet zonder btw'))}</span><b>${fcMoney(turnover)}</b></div><div class="kp-fig"><span>${esc(t('Marge van de verkoop'))}</span><b>${fcMoney(counted.reduce((s, x) => s + x.margin * Number(x.i.sold), 0))}</b></div>` : ''}</div>`
    : '';
  // Matrix: populair boven, winstgevend rechts; per vak de gerechten.
  const inClass = c =>
    items
      .filter(x => me.classes[String(x.i.id)] === c)
      .map(x => `<li translate="no">${esc(x.d.name)}</li>`)
      .join('') || `<li class="muted">–</li>`;
  const cell = (c, text) =>
    `<div class="kp-mx-cell kp-mx-${c}"><span class="kp-class kp-${c}">${label[c]}</span><small>${esc(t(text))}</small><ul>${inClass(c)}</ul></div>`;
  const matrix =
    me.avgMargin != null
      ? `<div class="kp-mx" role="group" aria-label="${esc(t('Menu engineering'))}"><span class="kp-mx-y">${esc(t('Populariteit'))} →</span><div class="kp-mx-grid">${cell('plowhorse', 'populair, weinig marge: kijk naar portie of prijs')}${cell('star', 'populair en winstgevend: zo laten')}${cell('dog', 'weinig verkocht en weinig marge: vervangen?')}${cell('puzzle', 'winstgevend, weinig verkocht: betere plek of beschrijving')}</div><span class="kp-mx-x">${esc(t('Marge per bord'))} →</span></div>`
      : '';
  const meText =
    me.avgMargin != null
      ? `<div class="kp-me"><p><span>${esc(t('Menu engineering volgens Kasavana en Smith: populair is minstens 70% van een gelijk aandeel'))}</span> (<span class="kp-n">${fcPct(me.popularShare * 100)}</span> <span>${esc(t('van de verkoop'))}</span>); <span>${esc(t('winstgevend is een marge van minstens het gewogen gemiddelde'))}</span> (<span class="kp-n">${fcMoney(me.avgMargin)}</span>).</p>${notReady ? `<p class="kp-note"><span class="kp-n">${notReady}</span> ${esc(t(notReady === 1 ? 'gerecht telt nog niet mee: kostprijs niet compleet of geen verkoopprijs.' : 'gerechten tellen nog niet mee: kostprijs niet compleet of geen verkoopprijs.'))}</p>` : ''}</div>`
      : `<p class="kp-note">${esc(t('Vul per gerecht in hoe vaak het verkocht is (bijvoorbeeld uit je kassa over een maand). Dan deelt Savour je kaart in: Stars, Plowhorses, Puzzles en Dogs.'))}</p>`;
  return `<section class="kp-section">${head}${summary}<div class="kp-table kp-menu kp-card"><div class="kp-thead"><span>${t('Gerecht')}</span><span>${t('Kostprijs')}</span><span>${t('Verkoopprijs')}</span><span>Foodcost</span><span>${t('Marge')}</span><span>${t('Verkocht')}</span><span></span><span></span></div>${rows || `<p class="muted kp-none">${esc(t('Voeg gerechten toe.'))}</p>`}</div>${items.length ? matrix + meText : ''}</section>`;
}

async function removeCostMenuItem(id) {
  if (!(await costDelete('cost_menu_items', id))) return;
  costData.menuItems = costData.menuItems.filter(i => String(i.id) !== String(id));
  costRefresh();
}
async function setCostSold(id, value) {
  if (!costCanEdit()) return costProNotice();
  const n = String(value).trim() === '' ? null : Math.round(fcInputNumber(value));
  if (n !== null && !(n >= 0)) return toast(t('Vul een aantal in, bijvoorbeeld 120.'));
  const item = costData.menuItems.find(i => String(i.id) === String(id));
  if (!item) return;
  const saved = await costWrite('cost_menu_items', { sold: n }, { id: demoMode ? null : id });
  if (!saved) return;
  item.sold = n;
  costRefresh();
}
async function setCostMenuPrice(id) {
  const m = costData.menus.find(x => String(x.id) === String(id));
  if (!m) return;
  const v = await askText(t('Prijs van het gangenmenu per persoon, zonder btw'), m.price ? fcNum(m.price) : '');
  if (v === null) return;
  const n = v.trim() === '' ? null : fcInputNumber(v);
  if (n !== null && !(n >= 0)) return toast(t('Vul een bedrag in, bijvoorbeeld 24,50.'));
  const saved = await costWrite('cost_menus', { price: n }, { id: demoMode ? null : id });
  if (!saved) return;
  m.price = n;
  costRefresh();
}
async function editCostMenu(id) {
  const m = costData.menus.find(x => String(x.id) === String(id));
  if (!m) return;
  const choice = await askChoice(
    m.name,
    [
      { value: 'name', label: t('Naam aanpassen'), icon: 'edit' },
      { value: 'kind', label: t('Gangenmenu of à la carte'), icon: 'utensils' },
      ...(m.kind === 'arrangement'
        ? []
        : [{ value: 'period', label: t('Periode van de verkoopcijfers'), icon: 'chart' }]),
      m.archived
        ? { value: 'restore', label: t('Terugzetten uit archief'), icon: 'undo' }
        : { value: 'archive', label: t('Menu archiveren'), icon: 'archive' }
    ],
    { icon: 'book' }
  );
  if (choice == null) return;
  let changes = null;
  if (choice === 'name') {
    const v = await askText(t('Naam van het menu of de kaart'), m.name);
    if (v && v.trim()) changes = { name: v.trim() };
  } else if (choice === 'kind') {
    const kind = await menusAskKind(m.name);
    if (kind && kind !== m.kind) changes = { kind };
  } else if (choice === 'period') {
    const v = await askText(
      t('Over welke periode gaan de verkoopcijfers? Bijvoorbeeld: november 2026'),
      m.period || ''
    );
    if (v !== null) changes = { period: v.trim().slice(0, 80) };
  } else if (choice === 'restore') {
    changes = { archived: false };
  } else if (
    await askConfirm(t('Dit menu archiveren? Er wordt niets verwijderd.'), {
      confirmLabel: t('Menu archiveren'),
      danger: false,
      icon: 'archive'
    })
  )
    changes = { archived: true };
  if (!changes) return;
  const saved = await costWrite('cost_menus', changes, { id: demoMode ? null : id });
  if (!saved) return;
  Object.assign(m, changes);
  if (changes.archived) menusOpenId = null;
  costRefresh();
}

// ---- mep-lijst: kosten van vandaag ----
// Per kaart: de onderdelen met een recept en een portie per couvert, maal de couverts van vandaag.
// Onderdelen zonder recept of portie tellen niet mee (dat staat erbij); een onvolledig recept maakt het "minstens".
function mepCostSummary(listId, day) {
  if (!costData.ready || costData.missing || !costVisible() || !day) return null;
  const cards = mepCardsOf(listId);
  let total = 0;
  let complete = true;
  let skipped = 0;
  let counted = 0;
  let open = 0;
  const perCard = cards.map(card => {
    const covers = Number(day.covers?.[card.id]) || 0;
    let sum = 0;
    mepSectionsOf(card.id).forEach(s =>
      mepItemsOf(s.id).forEach(it => {
        const r = it.recipe_id ? findRecipe(it.recipe_id) : null;
        if (!r || !(Number(it.portion_qty) > 0) || !covers) {
          if (covers) skipped++;
          return;
        }
        const amount = fcAmountOf(
          covers * Number(it.portion_qty),
          UNIT_INFO.get(fcWord(it.portion_unit)) || null,
          it.portion_unit || ''
        );
        const c = costOfRecipe(r);
        const share = fcShareOf(amount, fcYieldAmount(r.yield), costRecipeSettings(r.id));
        if (share == null) {
          skipped++;
          return;
        }
        counted++;
        if (!c.complete) {
          complete = false;
          open++;
        }
        sum += c.total * share;
      })
    );
    total += sum;
    return { card, covers, sum };
  });
  return counted || skipped ? { total, complete, skipped, counted, open, perCard } : null;
}

function renderMepCost() {
  const host = $('mepCost');
  if (!host) return;
  // Kosten bij mep-lijsten horen bij de test (foodcostTestOn): op savour.page niet tonen.
  if (!foodcostTestOn()) {
    host.innerHTML = '';
    return;
  }
  const day = typeof mepDay !== 'undefined' ? mepDay : null;
  // Kostprijzen zijn voor de eigenaar, niet voor de werkvloer.
  if (!day || !mepOpenId || isWerkvloer()) {
    host.innerHTML = '';
    return;
  }
  if (!costData.ready) {
    host.innerHTML = '';
    if (demoMode || isPro()) ensureFoodcost().then(() => costData.ready && renderMepCost());
    return;
  }
  const s = mepCostSummary(mepOpenId, day);
  if (!s || !s.counted) {
    host.innerHTML = '';
    return;
  }
  // Nooit € 0 tonen: zonder een enkele bekende prijs zegt Savour dat er nog geen prijzen zijn.
  const sum =
    s.total > 0 ? `${s.complete ? '' : esc(t('minstens')) + ' '}${fcMoney(s.total)}` : esc(t('nog geen prijzen'));
  host.innerHTML = `<details class="kp-mep"><summary><span>${esc(t('Grondstoffen vandaag'))}</span><b>${sum}</b></summary>`;
  host.querySelector('details').insertAdjacentHTML(
    'beforeend',
    `<ul>${s.perCard
      .filter(x => x.covers)
      .map(
        x =>
          `<li><span translate="no">${esc(x.card.name)}</span><small><span class="kp-n">${x.covers}</span> <span>${esc(t('couverts'))}</span></small><b>${x.sum > 0 ? fcMoney(x.sum) : '–'}</b></li>`
      )
      .join(
        ''
      )}</ul><p class="kp-note"><span>${esc(t('Alleen onderdelen met een gekoppeld recept en een portie per couvert tellen mee.'))}</span>${s.skipped ? ` <span class="kp-n">${s.skipped}</span> <span>${esc(t(s.skipped === 1 ? 'onderdeel telt niet mee.' : 'onderdelen tellen niet mee.'))}</span>` : ''}${s.open ? ` <span class="kp-n">${s.open}</span> <span>${esc(t(s.open === 1 ? 'recept is nog niet compleet.' : 'recepten zijn nog niet compleet.'))}</span>` : ''} <span>${esc(t('Alleen jij ziet deze bedragen.'))}</span></p>`
  );
}

// ---- Prijslijst inladen (CSV of Excel) ----
let costImport = null;

function openCostImport(supplierId = '') {
  if (!costCanEdit()) return costProNotice();
  costImport = { supplierId, rows: [], cols: {}, vat: 0, fileName: '' };
  const suppliers = costData.suppliers
    .map(
      s =>
        `<option value="${esc(s.id)}"${String(s.id) === String(supplierId) ? ' selected' : ''}>${esc(s.name)}</option>`
    )
    .join('');
  costDialog(
    `<h2 class="sv-dialog-title">${esc(t('Prijslijst inladen'))}</h2><p class="kp-why">${esc(t('Een prijslijst van je leverancier als Excel (.xlsx) of CSV, of geplakt uit een e-mail. Savour leest de kolommen; daarna keur je elke regel zelf goed. Er wordt niets opgeslagen voordat jij dat doet.'))}</p><label class="product-field"><span>${esc(t('Leverancier'))}</span><select class="sv-dialog-input" id="costImportSupplier"><option value="">${esc(t('Geen leverancier'))}</option>${suppliers}</select></label><div class="kp-actions"><label class="btn gold">${esc(t('Bestand kiezen'))}<input type="file" accept=".xlsx,.csv,.txt" hidden onchange="readCostImportFile(this.files[0]);this.value=''"></label></div><label class="product-field"><span>${esc(t('Of plak de lijst hier'))}</span><textarea class="sv-dialog-input" id="costImportText" rows="6" placeholder="Roomboter;doos 10 x 250 g;18,90"></textarea></label><div class="kp-actions"><button type="button" class="btn" onclick="readCostImportText()">${esc(t('Lezen'))}</button></div>`,
    'kp-import'
  );
}

async function readCostImportFile(file) {
  if (!file) return;
  const name = file.name.toLowerCase();
  try {
    let grid;
    if (name.endsWith('.xlsx')) {
      await ensureJSZip();
      grid = await costReadXlsx(file);
    } else grid = costReadDelimited(await file.text());
    costImport.fileName = file.name;
    startCostImportReview(grid);
  } catch (e) {
    console.warn(e);
    toast(t('Dit bestand kon niet worden geopend. Sla het opnieuw op als .xlsx of .csv, of plak de tekst.'));
  }
}
function readCostImportText() {
  const text = $('costImportText')?.value || '';
  if (!text.trim()) return toast(t('Plak eerst de prijslijst.'));
  costImport.fileName = t('geplakte tekst');
  startCostImportReview(costReadDelimited(text));
}

// CSV met ; of , of tabs (geplakt uit Excel). Aanhalingstekens worden gerespecteerd.
function costReadDelimited(text) {
  const lines = String(text)
    .replace(/\r/g, '')
    .split('\n')
    .filter(l => l.trim());
  const first = lines[0] || '';
  const sep = first.includes('\t')
    ? '\t'
    : (first.match(/;/g) || []).length >= (first.match(/,/g) || []).length
      ? ';'
      : ',';
  return lines.map(line => {
    const cells = [];
    let cur = '';
    let quoted = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (quoted && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else quoted = !quoted;
      } else if (ch === sep && !quoted) {
        cells.push(cur.trim());
        cur = '';
      } else cur += ch;
    }
    cells.push(cur.trim());
    return cells;
  });
}

// Eerste blad van een .xlsx als rijen met cellen (zelfde aanpak als de mep-import, zonder opmaak).
async function costReadXlsx(file) {
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  const xml = async path => {
    const f = zip.file(path);
    return f ? new DOMParser().parseFromString(await f.async('string'), 'application/xml') : null;
  };
  const byTag = (doc, tag) => [...(doc?.getElementsByTagName(tag) || [])];
  const shared = byTag(await xml('xl/sharedStrings.xml'), 'si').map(si =>
    byTag(si, 't')
      .map(x => x.textContent)
      .join('')
  );
  const sheetPath = zip.file('xl/worksheets/sheet1.xml')
    ? 'xl/worksheets/sheet1.xml'
    : Object.keys(zip.files).find(p => /^xl\/worksheets\/[^/]+\.xml$/.test(p));
  const doc = await xml(sheetPath);
  const rows = [];
  for (const c of byTag(doc, 'c')) {
    const m = String(c.getAttribute('r') || '').match(/^([A-Z]+)(\d+)$/);
    if (!m) continue;
    const v = c.getElementsByTagName('v')[0];
    const type = c.getAttribute('t');
    let text = '';
    if (type === 's' && v) text = shared[Number(v.textContent)] || '';
    else if (type === 'inlineStr')
      text = byTag(c, 't')
        .map(x => x.textContent)
        .join('');
    else if (v) text = v.textContent;
    const r = Number(m[2]) - 1;
    const col = mepColNumber(m[1]) - 1;
    (rows[r] = rows[r] || [])[col] = String(text).trim();
  }
  return rows.filter(Boolean).map(r => Array.from(r, x => x || ''));
}

// Welke kolom is wat? Op de kopregel ("omschrijving", "prijs", "inhoud"), anders op de inhoud.
function costGuessColumns(grid) {
  const head = (grid[0] || []).map(x => String(x).toLowerCase());
  const find = re => head.findIndex(h => re.test(h));
  let cols = {
    name: find(
      /omschrijving|artikel(?!nr|nummer)|naam|product|description|name|bezeichnung|artículo|descripci|désignation|libell/
    ),
    pack: find(
      /verpak|inhoud|eenheid|pack|unit|size|inhalt|einheit|gebinde|envase|formato|unidad|condition|conditionnement/
    ),
    price: find(/prijs|price|preis|precio|prix|bedrag|tarif/),
    code: find(/artikelnr|artikelnummer|art\.?\s?nr|code|sku|ean|referen/)
  };
  const hasHead = cols.name >= 0 && cols.price >= 0;
  if (!hasHead) {
    // Zonder kopregel: tekst met letters = naam, het laatste getal = prijs, iets met een eenheid = verpakking.
    const sample = grid.slice(0, 20);
    const width = Math.max(...sample.map(r => r.length));
    const score = (i, test) => sample.filter(r => test(String(r[i] || ''))).length;
    const idx = [...Array(width).keys()];
    const priceCol = idx
      .filter(i => score(i, v => /^€?\s*\d+([.,]\d{1,4})?$/.test(v.trim())) > sample.length / 2)
      .pop();
    const packCol = idx.find(i => i !== priceCol && score(i, v => !!fcParsePack(v)) > sample.length / 3);
    const nameCol = idx.find(
      i => i !== priceCol && i !== packCol && score(i, v => /[a-zà-ÿ]{3}/i.test(v)) > sample.length / 2
    );
    cols = { name: nameCol ?? -1, pack: packCol ?? -1, price: priceCol ?? -1, code: -1 };
  }
  return { cols, hasHead };
}

function startCostImportReview(grid) {
  if (!grid.length) return toast(t('Savour vond geen regels in deze lijst.'));
  costImport.supplierId = $('costImportSupplier')?.value || costImport.supplierId || '';
  const { cols, hasHead } = costGuessColumns(grid);
  costImport.grid = grid;
  costImport.cols = cols;
  costImport.hasHead = hasHead;
  costImport.vat = 0;
  costImport.rows = costImportRows();
  renderCostImportReview();
}

// Elke regel die opgeslagen kan worden, staat ook in beeld: de kok keurt alles zelf goed.
const COST_IMPORT_MAX = 2000;
function costImportRows() {
  const { grid, cols, hasHead, vat } = costImport;
  const index = costProductIndex();
  const byCode = costCodeIndex(costImport.supplierId);
  // Een product met een artikelnummer van deze leverancier is een ander artikel: dan niet op naam koppelen.
  const hasCode = new Set([...byCode.values()].map(cp => cp.id));
  return grid
    .slice(hasHead ? 1 : 0)
    .map((cells, n) => {
      const name = String(cells[cols.name] ?? '').trim();
      const packText = cols.pack >= 0 ? String(cells[cols.pack] ?? '').trim() : '';
      const rawPrice = fcInputNumber(String(cells[cols.price] ?? '').replace(/[^\d.,-]/g, ''));
      if (!name || !(rawPrice >= 0)) return null;
      // De verpakking staat soms in de naam: "Roomboter 10 x 250 g".
      const pack =
        fcParsePack(packText) ||
        fcParsePack(
          name.match(/(\d+\s*[x×]\s*)?\d+(?:[.,]\d+)?\s*(kg|g|gr|l|ltr|liter|ml|cl|dl|stuks?|st)\b/i)?.[0] || ''
        );
      const price = vat ? fcWithoutVat(rawPrice, vat) : rawPrice;
      const code = cols.code >= 0 ? String(cells[cols.code] ?? '').trim() : '';
      const byName = index.get(productKey(name)) || null;
      const match = (code && byCode.get(code)) || (byName && !(code && hasCode.has(byName.id)) ? byName : null);
      return {
        n,
        name,
        code,
        packText: packText || '',
        pack,
        rawPrice,
        price,
        match,
        // Alleen wat Savour zeker weet staat aan: een bekend product met een leesbare verpakking.
        use: !!match && !!pack
      };
    })
    .filter(Boolean)
    .slice(0, COST_IMPORT_MAX);
}

function renderCostImportReview() {
  const ci = costImport;
  const header = ci.grid[0] || [];
  const colSelect = (field, label) =>
    `<label class="product-field"><span>${esc(t(label))}</span><select class="sv-dialog-input" onchange="setCostImportCol('${field}', this.value)"><option value="-1">–</option>${header.map((h, i) => `<option value="${i}"${ci.cols[field] === i ? ' selected' : ''}>${esc(ci.hasHead ? h : `${t('Kolom')} ${i + 1}: ${h}`)}</option>`).join('')}</select></label>`;
  const chosen = ci.rows.filter(r => r.use).length;
  const rows = ci.rows
    .map(
      (r, i) =>
        `<li class="${r.use ? 'is-on' : ''}"><label><input type="checkbox" ${r.use ? 'checked' : ''} ${r.pack ? '' : 'disabled'} onchange="costImport.rows[${i}].use=this.checked;renderCostImportReview()"><span class="kp-imp-name" translate="no">${esc(r.name)}</span></label><span translate="no">${r.pack ? esc(fcQty(r.pack.qty, r.pack.unit)) : `<span class="kp-chip">${esc(t('verpakking?'))}</span>`}</span><b>${fcMoney(r.price)}</b><span class="kp-imp-match">${r.match ? `→ <span translate="no">${esc(r.match.name)}</span>` : `<small>${esc(t('nieuw product'))}</small>`}</span></li>`
    )
    .join('');
  costDialog(
    `<h2 class="sv-dialog-title">${esc(t('Prijslijst controleren'))}</h2><p class="kp-why">${esc(t('Kijk na wat Savour las. Aangevinkt wordt opgeslagen als nieuwe prijs; de oude prijzen blijven bewaard. Vink alleen aan wat klopt. Een regel zonder leesbare verpakking kan niet: vul die prijs met de hand in.'))}</p><div class="kp-row">${colSelect('name', 'Naam')}${colSelect('pack', 'Verpakking')}${colSelect('price', 'Prijs')}</div><label class="product-field"><span>${esc(t('Prijzen in deze lijst'))}</span><select class="sv-dialog-input" onchange="setCostImportVat(this.value)">${[
      0, 9, 21, 7, 19, 10, 5.5
    ]
      .map(
        v =>
          `<option value="${v}"${ci.vat === v ? ' selected' : ''}>${v ? `${esc(t('met'))} ${fcPct(v)} ${esc(t('btw (Savour haalt die eraf)'))}` : esc(t('zonder btw'))}</option>`
      )
      .join(
        ''
      )}</select></label><div class="kp-imp-tools"><button type="button" class="btn-quiet" onclick="costImport.rows.forEach(r=>r.use=!!r.pack);renderCostImportReview()">${esc(t('Alles met verpakking aanvinken'))}</button><button type="button" class="btn-quiet" onclick="costImport.rows.forEach(r=>r.use=false);renderCostImportReview()">${esc(t('Niets aanvinken'))}</button></div><ul class="kp-imp-rows">${rows}</ul>${ci.rows.length >= COST_IMPORT_MAX ? `<p class="kp-note">${esc(t('Alleen de eerste 2000 regels van het bestand staan hier; de rest is niet ingelezen.'))}</p>` : ''}<div class="kp-actions"><button type="button" class="btn gold" onclick="saveCostImport()" ${chosen ? '' : 'disabled'}><span class="kp-n">${chosen}</span> <span>${esc(t(chosen === 1 ? 'prijs opslaan' : 'prijzen opslaan'))}</span></button></div>`,
    'kp-import'
  );
}
function setCostImportCol(field, value) {
  costImport.cols[field] = Number(value);
  costImport.rows = costImportRows();
  renderCostImportReview();
}
function setCostImportVat(value) {
  costImport.vat = Number(value) || 0;
  const use = new Map(costImport.rows.map(r => [r.n, r.use]));
  costImport.rows = costImportRows().map(r => ({ ...r, use: use.has(r.n) ? use.get(r.n) : r.use }));
  renderCostImportReview();
}

async function saveCostImport() {
  const ci = costImport;
  const chosen = ci.rows.filter(r => r.use && r.pack);
  if (!chosen.length || ci.saving) return;
  // Bezig: de knop gaat uit, zodat een tweede klik niet alles nog een keer opslaat.
  ci.saving = true;
  const btn = document.querySelector('#costDialog .kp-import .btn.gold, #costDialog .btn.gold');
  if (btn) {
    btn.disabled = true;
    btn.textContent = t('Bezig met opslaan…');
  }
  try {
    await saveCostImportRows(ci, chosen);
  } finally {
    ci.saving = false;
  }
}

async function saveCostImportRows(ci, chosen) {
  // Gerechten voor en na deze lijst: welke zijn duurder geworden, welke komen boven hun doel.
  const dishState = () => new Map(costData.dishes.filter(d => !d.archived).map(d => [d.id, costOfDish(d)]));
  const before = dishState();
  let importId = null;
  const record = {
    supplier_id: ci.supplierId || null,
    file_name: String(ci.fileName || '').slice(0, 200),
    rows: ci.grid.slice(0, 2000),
    vat_included: ci.vat || null,
    approved: chosen.length
  };
  if (!demoMode) record.user_id = currentUser.id;
  const saved = await costWrite('cost_imports', record);
  if (!saved) return;
  importId = saved.id;
  costData.imports = [saved, ...costData.imports];
  let ok = 0;
  // Twee regels met hetzelfde artikelnummer in één lijst: één product.
  const made = new Map();
  for (const r of chosen) {
    let cp = r.match || (r.code && made.get(r.code)) || null;
    if (!cp) cp = await saveCostProduct({ id: '', name: r.name, aliases: [], units: {} });
    if (!cp) break;
    if (r.code) made.set(r.code, cp);
    const price = await addCostPrice({
      product_id: cp.id,
      supplier_id: ci.supplierId || null,
      pack_text: r.packText || fcQty(r.pack.qty, r.pack.unit),
      pack_qty: r.pack.qty,
      pack_unit: r.pack.unit,
      price: Math.round(r.price * 10000) / 10000,
      // Een pakbon geldt vanaf zijn eigen datum: een oude bon verdringt nooit een nieuwere prijs.
      valid_from: ci.date || undefined,
      source: 'lijst',
      import_id: importId,
      code: r.code
    });
    if (!price) break;
    ok++;
  }
  // Wat veranderde er door deze lijst? Duurder geworden en boven doel gekomen.
  const after = [...dishState()];
  const dearer = after.filter(([id, x]) => before.has(id) && x.c.total > before.get(id).c.total + 0.005);
  const newlyOver = after.filter(([id, x]) => x.over && !before.get(id)?.over);
  closeCostDialog();
  costTab = dearer.length || newlyOver.length ? 'dishes' : 'ingredients';
  costFilter = 'all';
  if (document.querySelector('#appShell .view.active')?.id !== 'foodcost') go('foodcost');
  else renderFoodcost();
  toast(
    `${ok} ${t(ok === 1 ? 'prijs opgeslagen' : 'prijzen opgeslagen')} · ${dearer.length} ${t(dearer.length === 1 ? 'gerecht duurder' : 'gerechten duurder')} · ${newlyOver.length} ${t('boven doel')}`
  );
}

function costTime(d) {
  const x = new Date(d);
  return Number.isNaN(x.getTime()) ? '' : x.toLocaleTimeString(fcLocale(), { hour: '2-digit', minute: '2-digit' });
}

async function undoCostImportAsk(id) {
  const imp = costData.imports.find(i => String(i.id) === String(id));
  if (!imp) return;
  const f = costImportFootprint(id);
  const msg = `${imp.file_name || t('Prijslijst')}: ${f.prices.length} ${t('prijzen')}, ${f.products.length} ${t('producten')}

${t('Deze prijslijst ongedaan maken? De prijzen uit deze lijst en de producten die alleen uit deze lijst komen, worden verwijderd. Producten die je zelf hebt gekoppeld of die nog een andere prijs hebben, blijven staan. Je recepten veranderen niet.')}`;
  if (!(await askConfirm(msg, { danger: true, confirmLabel: t('Ongedaan maken') }))) return;
  if (await undoCostImport(id)) {
    toast(t('Prijslijst ongedaan gemaakt'));
    costRefresh();
  }
}

function costImportsHtml() {
  if (!costData.imports.length) return '';
  return `<section class="kp-section"><h3>${esc(t('Ingeladen prijslijsten'))}</h3><ul class="kp-suppliers">${costData.imports
    .slice(0, 20)
    .map(
      i =>
        `<li><span translate="no">${esc(i.file_name || '')}</span><span translate="no">${esc(costSupplier(i.supplier_id)?.name || '')}</span><small><span class="kp-n">${esc(costDate(i.created_at))} ${esc(costTime(i.created_at))}</span> · <span class="kp-n">${i.approved}</span> <span>${esc(t(i.approved === 1 ? 'prijs' : 'prijzen'))}</span></small>${costCanEdit() ? `<span class="kp-row-actions"><button type="button" class="btn-quiet kp-danger" onclick="undoCostImportAsk('${escJs(i.id)}')">${esc(t('Ongedaan maken'))}</button></span>` : ''}</li>`
    )
    .join('')}</ul></section>`;
}
