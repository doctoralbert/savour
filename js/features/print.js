// Printen van recepten en mappen.
// Met Pro of een team staat bovenaan het logo (links) en de naam van je restaurant (midden) (Instellingen → Logo op prints).
// Database: supabase/2026-10-24-logo-op-prints.sql. Zonder die SQL print Savour zoals voorheen, zonder logo.

const PRINT_OPTIONS_KEY = 'savour_print_options';
const PRINT_LOGO_MAX = 600; // px, langste zijde; genoeg voor scherp printen bovenaan de pagina

// Eigen logo-instellingen (rij in print_brands). undefined = nog niet geladen, false = SQL nog niet uitgevoerd.
let printBrandOwn;

function uniqueRecipes(list) {
  const seen = new Set();
  return list.filter(r => {
    if (!r || seen.has(r.id)) return false;
    seen.add(r.id);
    return true;
  });
}

// Het logo dat bij deze print hoort: dat van je team of jezelf, of bij een keukenteam dat van wie hem beheert.
async function fetchPrintBrand(mapId) {
  if (!currentUser || demoMode) return null;
  try {
    const { data, error } = await supabaseClient.rpc('savour_print_brand', { _map: mapId ? String(mapId) : null });
    return error ? null : data || null;
  } catch (_) {
    return null;
  }
}

function savedPrintOptions() {
  try {
    return {
      photos: true,
      cover: true,
      notes: true,
      size: 'a4',
      ...JSON.parse(localStorage.getItem(PRINT_OPTIONS_KEY) || '{}')
    };
  } catch (_) {
    return { photos: true, cover: true, notes: true, size: 'a4' };
  }
}

// Klein venster vlak voor het printen: foto's, voorblad (alleen bij meerdere recepten) en A4 of A5.
// Geeft de keuzes, of null bij annuleren. De laatste keuze wordt onthouden.
function askPrintOptions(list) {
  const o = savedPrintOptions();
  const hasPhotos = list.some(r => r.photo);
  const many = list.length > 1;
  const hasNotes = list.some(r => r.notes);
  const hasAllergens = list.some(r => printAllergensHtml(r));
  document.getElementById('printOptions')?.remove();
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div class="modal sv-dialog open" id="printOptions" role="dialog" aria-modal="true" aria-labelledby="printOptionsTitle"><form class="sv-dialog-box print-options" novalidate>${modalCloseHtml()}<h2 id="printOptionsTitle" class="sv-dialog-title">${many ? `${list.length} recepten printen` : 'Recept printen'}</h2>${
      hasPhotos
        ? `<label class="print-option"><input type="checkbox" name="photos"${o.photos ? ' checked' : ''}><span>Met foto's</span></label>`
        : ''
    }${
      many
        ? `<label class="print-option"><input type="checkbox" name="cover"${o.cover ? ' checked' : ''}><span>Met voorblad en inhoud</span></label>`
        : ''
    }${
      hasNotes
        ? `<label class="print-option"><input type="checkbox" name="notes"${o.notes ? ' checked' : ''}><span>Met notities</span></label>`
        : ''
    }${
      hasAllergens
        ? `<label class="print-option"><input type="checkbox" name="allergens"${o.allergens !== false ? ' checked' : ''}><span>Met allergenen</span></label>`
        : ''
    }<div class="print-sizes" role="radiogroup" aria-label="Papierformaat"><label class="print-option"><input type="radio" name="size" value="a4"${o.size !== 'a5' ? ' checked' : ''}><span>A4</span></label><label class="print-option"><input type="radio" name="size" value="a5"${o.size === 'a5' ? ' checked' : ''}><span>A5, voor een kleine map aan de pass</span></label></div><div class="sv-dialog-actions"><button type="button" class="btn" data-cancel>Annuleren</button><button type="submit" class="btn gold">Printen</button></div></form></div>`
  );
  const el = document.getElementById('printOptions');
  const form = el.querySelector('form');
  return new Promise(resolve => {
    const done = value => {
      el.remove();
      resolve(value);
    };
    form.addEventListener('submit', e => {
      e.preventDefault();
      const chosen = {
        photos: form.photos ? form.photos.checked : o.photos,
        cover: form.cover ? form.cover.checked : o.cover,
        notes: form.notes ? form.notes.checked : o.notes,
        allergens: form.allergens ? form.allergens.checked : o.allergens !== false,
        size: form.querySelector('input[name="size"]:checked')?.value === 'a5' ? 'a5' : 'a4'
      };
      try {
        localStorage.setItem(PRINT_OPTIONS_KEY, JSON.stringify(chosen));
      } catch (_) {}
      done(chosen);
    });
    el.querySelectorAll('[data-cancel], [data-x]').forEach(b => b.addEventListener('click', () => done(null)));
    el.addEventListener('mousedown', e => {
      if (e.target === el) done(null);
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Escape') done(null);
    });
    setTimeout(() => form.querySelector('[type="submit"]').focus(), 0);
  });
}

async function openPrintBundle(list, { title = '', mapId = null } = {}) {
  list = uniqueRecipes(list);
  // Een concept (nog niet goedgekeurd, import.js) gaat nooit op papier.
  const concepts = list.filter(r => r.concept).length;
  list = list.filter(r => !r.concept);
  if (!list.length && concepts) {
    toast(t('Keur het recept eerst goed om het te printen.'));
    return;
  }
  if (concepts) toast(t(`${concepts} recepten in concept niet meegeprint: keur ze eerst goed.`));
  if (!list.length) {
    toast('Geen recepten om te printen');
    return;
  }
  // Allergenen op de print: eerst de Savour-lijst, anders ontbreken ze.
  await ensureCentralList();
  const [brand, options] = await Promise.all([fetchPrintBrand(mapId), askPrintOptions(list)]);
  if (!options) return;
  let old = document.getElementById('printBundle');
  if (old) old.remove();
  let el = document.createElement('div');
  el.id = 'printBundle';
  el.className = 'print-bundle' + (options.size === 'a5' ? ' print-a5' : '');
  el.innerHTML = printBundleHtml(list, { brand, options, title });
  document.body.appendChild(el);
  // Papierformaat voor de printer.
  const page = document.createElement('style');
  page.id = 'printPageSize';
  // Marge 0: dan zet de browser er geen eigen kop- en voettekst bij (datum, paginatitel, webadres). De ruimte rond
  // de tekst komt uit de opmaak (css/app-style.css).
  page.textContent = `@page { size: ${options.size === 'a5' ? 'A5' : 'A4'}; margin: 0; }`;
  document.head.appendChild(page);
  // De browser gebruikt de paginatitel als bestandsnaam van een PDF (en eventueel in zijn kopregel): dus de receptnaam.
  const pageTitle = document.title;
  document.title = list.length === 1 ? list[0].title : title || 'Recepten';
  let cleanup = () => {
    el.remove();
    page.remove();
    document.title = pageTitle;
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);
  // Wachten tot het logo en de foto's geladen zijn, anders ontbreken ze soms op papier.
  await Promise.all(
    [...el.querySelectorAll('img')].map(img => (img.complete ? null : new Promise(r => (img.onload = img.onerror = r))))
  );
  setTimeout(() => window.print(), 80);
}

// Een recept dat niet van jou is, komt uit een keukenteam: dan hoort het logo van die map erbij.
function printRecipe(id) {
  let r = findRecipe(id);
  if (!r) return;
  const map = recipes.some(x => x.id === r.id) ? null : sharedMaps.find(m => m.recipeIds.includes(r.id));
  openPrintBundle([r], { mapId: map?.id || null });
}

// Kopregel: logo links, naam van het restaurant in het midden.
function printBrandHtml(brand) {
  if (!brand) return '';
  return `<header class="print-brand${brand.bw ? ' is-bw' : ''}"><div class="print-brand-logo">${brand.logo ? `<img src="${esc(brand.logo)}" alt="">` : ''}</div><div class="print-brand-name" translate="no">${esc(brand.name || '')}</div><div></div></header>`;
}

function printBundleHtml(list, { brand = null, options = {}, title = '' } = {}) {
  // Recepten die zonder Pro op slot staan, gaan niet mee (lockedRecipeIds in js/features/pro.js).
  list = uniqueRecipes(list).filter(r => !isRecipeLocked(r.id));
  const top = printBrandHtml(brand);
  const day = new Date().toLocaleDateString(currentLanguage === 'nl' ? 'nl-NL' : currentLanguage, {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  // Eén voettekst, die de printer onderaan elke pagina zet.
  const foot = `<div class="print-page-foot"><span>Gemaakt met Savour</span><span>Geprint op ${esc(day)}</span></div>`;
  const cover =
    options.cover && list.length > 1
      ? `<section class="print-cover">${
          brand?.logo ? `<img class="print-cover-logo${brand.bw ? ' is-bw' : ''}" src="${esc(brand.logo)}" alt="">` : ''
        }${brand?.name ? `<div class="print-cover-name" translate="no">${esc(brand.name)}</div>` : ''}<h1 translate="no">${esc(
          title || 'Recepten'
        )}</h1><div class="print-cover-count">${list.length} recepten</div><ol class="print-cover-list">${list
          .map((r, i) => `<li><b>${i + 1}</b><span translate="no">${esc(r.title)}</span></li>`)
          .join('')}</ol></section>`
      : '';
  return (
    foot +
    cover +
    list
      .map((r, index) => {
        const ingredients = r.ingredients?.length ? r.ingredients : [];
        const steps = r.steps?.length ? r.steps : [];
        const photo =
          r.photo && options.photos !== false ? `<img class="print-photo" src="${esc(r.photo)}" alt="">` : '';
        // Met inhoudsopgave: het nummer uit de inhoudsopgave onderaan de pagina, om snel te zoeken.
        const number = cover ? `<div class="print-recipe-number">${index + 1}</div>` : '';
        const note =
          r.notes && options.notes !== false ? `<div class="print-note"><b>Notitie</b><br>${esc(r.notes)}</div>` : '';
        return `<article class="print-bundle-recipe${cover ? ' has-number' : ''}">${number}${top}${photo}<h1>${esc(r.title)}</h1>${r.yield ? `<div class="print-yield"><span>Opbrengst</span> · <b>${esc(r.yield)}</b></div>` : ''}<div class="print-bundle-columns"><div><h3>Ingrediënten</h3>${
          ingredients.length
            ? ingredients
                .map(x => {
                  if (recipePartName(x)) return `<div class="ingredient print-part">${esc(recipePartName(x))}</div>`;
                  const [q, rest] = quantityParts(x);
                  return `<div class="ingredient">${q ? `<b>${esc(q)}</b>` : ''}${esc(rest)}</div>`;
                })
                .join('')
            : `<div class="muted">Geen ingrediënten vastgelegd.</div>`
        }${options.allergens === false ? '' : printAllergensHtml(r)}${note}</div>${steps.length ? `<div><h3>Bereiding</h3>${steps.map((x, i) => (recipePartName(x) ? `<div class="step print-part">${esc(recipePartName(x))}</div>` : `<div class="step"><b>${recipeStepNumbers(steps)[i]}.</b> ${esc(x)}</div>`)).join('')}</div>` : ''}</div></article>`;
      })
      .join('')
  );
}

function printFolder(id) {
  if (!currentUser) return;
  let f = folders.find(x => x.id === id);
  if (!f) return;
  let list = f.system && f.name === 'A t/m Z' ? [...recipes] : recipes.filter(r => f.recipeIds.includes(r.id));
  if (!list.length) {
    toast('Deze map bevat nog geen recepten');
    return;
  }
  openPrintBundle(list, { title: f.name });
}

// Keukenteam: eerst zelf kiezen welke recepten je print, per map gegroepeerd.
async function printSharedMap(id) {
  let m = sharedMaps.find(x => x.id === id);
  if (!m) return;
  let list = m.recipeIds.map(rid => findRecipe(rid)).filter(Boolean);
  if (!list.length) {
    toast('Dit keukenteam bevat nog geen recepten');
    return;
  }
  const chosen = await pickRecipesToPrint(m, list);
  if (!chosen?.length) return;
  openPrintBundle(chosen, { title: m.name, mapId: m.id });
}

// Venster met alle recepten van een keukenteam, gegroepeerd per map, met vinkjes. Alles staat aan.
// Geeft de gekozen recepten in de volgorde van de groepen, of null bij annuleren.
function pickRecipesToPrint(m, list) {
  const byId = new Map(list.map(r => [String(r.id), r]));
  const groups = (m.folders || [])
    .filter(f => !f.system)
    .map(f => ({ name: f.name, ids: (f.recipeIds || []).map(String).filter(id => byId.has(id)) }))
    .filter(g => g.ids.length);
  const inGroup = new Set(groups.flatMap(g => g.ids));
  const rest = list.map(r => String(r.id)).filter(id => !inGroup.has(id));
  if (rest.length)
    groups.push({ name: inOwnLanguage(groups.length ? 'Overige recepten' : 'Alle recepten'), ids: rest });
  const row = id =>
    `<label class="print-pick-row"><input type="checkbox" data-pick="${esc(id)}" checked><span translate="no">${esc(byId.get(id).title)}</span></label>`;
  const html = groups
    .map(
      (g, i) =>
        `<div class="print-pick-group"><label class="print-pick-head"><input type="checkbox" data-pick-group="${i}" checked><b translate="no">${esc(g.name)}</b><small>${g.ids.length}</small></label>${g.ids.map(row).join('')}</div>`
    )
    .join('');
  document.getElementById('printPicker')?.remove();
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div class="modal sv-dialog open" id="printPicker" role="dialog" aria-modal="true" aria-labelledby="printPickerTitle"><form class="sv-dialog-box print-picker" novalidate>${modalCloseHtml()}<h2 id="printPickerTitle" class="sv-dialog-title">Welke recepten wil je printen?</h2><div class="print-pick-tools"><input type="search" placeholder="Zoek een recept" aria-label="Zoek een recept" data-pick-search><button type="button" class="btn small" data-pick-all>Alles</button><button type="button" class="btn small" data-pick-none>Niets</button></div><div class="print-pick-list">${html}</div><div class="sv-dialog-actions"><span class="print-pick-count" data-pick-count></span><button type="button" class="btn" data-cancel>Annuleren</button><button type="submit" class="btn gold">Verder</button></div></form></div>`
  );
  const el = document.getElementById('printPicker');
  const boxes = () => [...el.querySelectorAll('[data-pick]')];
  const update = () => {
    const ids = new Set(
      boxes()
        .filter(b => b.checked)
        .map(b => b.dataset.pick)
    );
    el.querySelector('[data-pick-count]').textContent = `${ids.size} van ${list.length} recepten`;
    groups.forEach((g, i) => {
      const head = el.querySelector(`[data-pick-group="${i}"]`);
      const on = g.ids.filter(id => ids.has(id)).length;
      head.checked = on === g.ids.length;
      head.indeterminate = on > 0 && on < g.ids.length;
    });
    return ids;
  };
  // Een recept kan in meerdere mappen staan: alle vinkjes van dat recept gaan samen aan of uit.
  const setRecipe = (id, on) => boxes().forEach(b => b.dataset.pick === id && (b.checked = on));
  el.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.pick) setRecipe(t.dataset.pick, t.checked);
    if (t.dataset.pickGroup) groups[t.dataset.pickGroup].ids.forEach(id => setRecipe(id, t.checked));
    update();
  });
  el.querySelector('[data-pick-all]').addEventListener(
    'click',
    () => (boxes().forEach(b => (b.checked = true)), update())
  );
  el.querySelector('[data-pick-none]').addEventListener(
    'click',
    () => (boxes().forEach(b => (b.checked = false)), update())
  );
  el.querySelector('[data-pick-search]').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    el.querySelectorAll('.print-pick-row').forEach(r => (r.hidden = !!q && !r.textContent.toLowerCase().includes(q)));
    el.querySelectorAll('.print-pick-group').forEach(
      g => (g.hidden = !!q && !g.querySelector('.print-pick-row:not([hidden])'))
    );
  });
  update();
  return new Promise(resolve => {
    const done = value => {
      el.remove();
      resolve(value);
    };
    el.querySelector('form').addEventListener('submit', e => {
      e.preventDefault();
      const ids = update();
      if (!ids.size) {
        toast('Kies minstens één recept');
        return;
      }
      const order = [...new Set(groups.flatMap(g => g.ids))].filter(id => ids.has(id));
      done(order.map(id => byId.get(id)));
    });
    el.querySelectorAll('[data-cancel], [data-x]').forEach(b => b.addEventListener('click', () => done(null)));
    el.addEventListener('mousedown', e => {
      if (e.target === el) done(null);
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Escape') done(null);
    });
  });
}

function printSharedFolder(mapId, folderId) {
  let m = sharedMaps.find(x => x.id === mapId);
  let f = m?.folders?.find(x => x.id === folderId);
  if (!m || !f) return;
  let list = (f.system && f.name === 'A t/m Z' ? m.recipeIds : f.recipeIds).map(rid => findRecipe(rid)).filter(Boolean);
  if (!list.length) {
    toast('Dit keukenteam bevat nog geen recepten');
    return;
  }
  openPrintBundle(list, { title: f.system ? m.name : `${m.name} · ${f.name}`, mapId: m.id });
}

// ---- Instellingen: logo op prints ----

// Logo aan/uit voor eigen prints en per keukenteam (supabase/2026-11-02-logo-persoonlijk-en-keukenteam.sql).
// false = die SQL is nog niet uitgevoerd: dan zonder schakelaars, en staat het logo overal aan zoals voorheen.
let printLogoToggles = true;

async function loadOwnPrintBrand() {
  printBrandOwn = null;
  if (!currentUser || demoMode) return;
  let { data, error } = await supabaseClient
    .from('print_brands')
    .select('name,logo,bw,on_personal')
    .eq('user_id', currentUser.id)
    .maybeSingle();
  if (error && /on_personal/.test(error.message || '')) {
    printLogoToggles = false;
    ({ data, error } = await supabaseClient
      .from('print_brands')
      .select('name,logo,bw')
      .eq('user_id', currentUser.id)
      .maybeSingle());
  }
  printBrandOwn = error ? false : data || null;
}

// Per eigen keukenteam: staat het logo op de prints? { mapId: true/false }, of null als dat niet kan worden gelezen.
async function loadTeamPrintLogos() {
  if (!currentUser || demoMode || !printLogoToggles) return null;
  const { data, error } = await supabaseClient
    .from('shared_maps')
    .select('id,print_logo')
    .eq('owner_id', currentUser.id);
  if (error) {
    if (/print_logo/.test(error.message || '')) printLogoToggles = false;
    return null;
  }
  return Object.fromEntries((data || []).map(r => [String(r.id), r.print_logo !== false]));
}

async function setTeamPrintLogo(mapId, on, input) {
  if (demoMode) {
    toast(t('In de demo wordt niets opgeslagen'));
    return;
  }
  const { error } = await supabaseClient
    .from('shared_maps')
    .update({ print_logo: !!on })
    .eq('id', mapId)
    .eq('owner_id', currentUser.id);
  if (error) {
    console.warn('Logo-instelling van keukenteam niet opgeslagen:', error);
    if (input) input.checked = !on;
    toast(t('Opslaan lukte niet. Probeer het opnieuw.'));
    return;
  }
  document.querySelectorAll(`[data-team-logo="${CSS.escape(String(mapId))}"]`).forEach(x => (x.checked = !!on));
  toast(on ? t('Logo staat op de prints van dit keukenteam') : t('Prints van dit keukenteam zonder logo'));
}

// Schakelaar in de instellingen van een keukenteam; wordt na het tekenen ingevuld.
async function syncTeamLogoToggle(mapId) {
  const box = document.querySelector(`[data-team-logo-row="${CSS.escape(String(mapId))}"]`);
  if (!box) return;
  const logos = await loadTeamPrintLogos();
  const input = box.querySelector('input');
  if (!logos || !(String(mapId) in logos)) {
    box.hidden = true;
    return;
  }
  input.checked = logos[String(mapId)];
  box.hidden = false;
}

async function renderPrintBrandSettings() {
  const host = $('printBrandSettings');
  if (!host) return;
  const s = savourPlan;
  if (demoMode || !currentUser) {
    host.innerHTML = `<p class="muted">Met Savour Pro print je recepten en mappen met het logo en de naam van je restaurant bovenaan. In de demo kun je dit niet instellen.</p>`;
    return;
  }
  if (s.source === 'team_member') {
    host.innerHTML = `<p class="muted">Je print met het logo van je team (${esc(s.team?.name || '')}). Dat logo stelt de eigenaar van het team in.</p>`;
    return;
  }
  if (!isPro()) {
    host.innerHTML = `<p class="muted">Print je recepturen als eigen receptenboek, met het logo en de naam van je restaurant bovenaan elke pagina. Dit is onderdeel van Savour Pro.</p><div class="actions"><button class="btn gold" onclick="openPublicInfo('pro')">Bekijk Savour Pro</button></div>`;
    return;
  }
  if (printBrandOwn === undefined) await loadOwnPrintBrand();
  if (printBrandOwn === false) {
    host.innerHTML = `<p class="muted">Logo op prints is binnenkort beschikbaar.</p>`;
    return;
  }
  const b = printBrandOwn || {};
  const name = b.name ?? (account?.organization || s.team?.name || '');
  host.innerHTML = `<p class="muted">${s.source === 'team_owner' ? 'Dit logo staat op de prints van iedereen in je team.' : 'Dit logo staat bovenaan elke pagina die je print: het logo links, de naam in het midden.'}</p><div class="print-brand-setup"><div class="print-sheet-frame" id="printBrandPreview" aria-label="Voorbeeld van een geprinte pagina">${printSheetHtml({ name, logo: b.logo, bw: b.bw })}</div><div class="print-brand-fields"><div class="field"><label>Naam op de print</label><input id="printBrandName" value="${esc(name)}" placeholder="Bijv. Restaurant De Zwaan" maxlength="120" autocomplete="organization" oninput="previewPrintBrand()"></div><div class="actions"><label class="btn">${b.logo ? 'Ander logo kiezen' : 'Logo kiezen'}<input type="file" id="printBrandFile" accept="image/png,image/jpeg,image/webp" onchange="choosePrintLogo(this)" style="display:none"></label>${b.logo ? '<button class="btn" onclick="removePrintLogo()">Logo weghalen</button>' : ''}</div><label class="print-option"><input type="checkbox" id="printBrandBw"${b.bw ? ' checked' : ''} onchange="previewPrintBrand()"><span>Logo in zwart-wit printen (beter op een keukenprinter)</span></label>${printLogoToggles ? `<label class="print-option"><input type="checkbox" id="printBrandPersonal"${b.on_personal === false ? '' : ' checked'}><span>Logo op mijn eigen prints (recepten en mappen buiten een keukenteam)</span></label>` : ''}<div class="actions"><button class="btn gold" onclick="savePrintBrand()">Opslaan</button></div></div></div><div id="printBrandTeams"></div>`;
  renderPrintBrandTeams();
}

// Per eigen keukenteam: logo op de prints van dat team aan of uit (direct opgeslagen).
async function renderPrintBrandTeams() {
  const host = $('printBrandTeams');
  if (!host) return;
  const own = sharedMaps.filter(m => String(m.ownerId) === String(currentUser?.id));
  const logos = own.length ? await loadTeamPrintLogos() : null;
  if (!logos) {
    host.innerHTML = '';
    return;
  }
  host.innerHTML = `<h4 class="print-brand-teams-title">Keukenteams</h4><p class="muted">Kies per keukenteam of het logo op de prints van dat team staat. Dit kan ook in de instellingen van het keukenteam.</p>${own
    .map(
      m =>
        `<label class="print-option"><input type="checkbox" data-team-logo="${esc(m.id)}"${logos[String(m.id)] === false ? '' : ' checked'} onchange="setTeamPrintLogo('${escJs(m.id)}', this.checked, this)"><span translate="no">${esc(m.name)}</span></label>`
    )
    .join('')}`;
}

// Nieuw gekozen logo, nog niet opgeslagen.
let printLogoDraft = null;

async function choosePrintLogo(input) {
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  try {
    // PNG houdt een doorzichtige achtergrond; foto's als JPG.
    printLogoDraft = await compressPhoto(file, PRINT_LOGO_MAX, file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png');
    if (printLogoDraft.length > 400000) {
      printLogoDraft = await compressPhoto(file, 400, 'image/jpeg');
    }
    previewPrintBrand();
  } catch (e) {
    toast(e.message || 'Dit logo kan niet worden gelezen. Gebruik PNG of JPG.');
  }
}

// Echt voorbeeld van een geprinte pagina: een A4 in de printopmaak, verkleind. Met een eigen recept als dat er is.
function printSheetHtml(brand) {
  const sample = recipes.find(r => r.ingredients?.length >= 3 && r.steps?.length) || {
    title: 'Aalbessenroomijs',
    yield: '3 liter',
    ingredients: [
      '1000 gram slagroom',
      '1000 gram aalbessenpuree',
      '650 gram suiker',
      '50 gram glucose',
      '350 gram eidooier'
    ],
    steps: [
      'Alles in de thermomix draaien tot 85 graden.',
      'Door een zeef halen.',
      'Een nacht laten rijpen en draaien.'
    ]
  };
  return `<div class="print-bundle print-sheet">${printBundleHtml([sample], { brand, options: { photos: false } })}</div>`;
}

function previewPrintBrand() {
  const box = $('printBrandPreview');
  if (!box) return;
  box.innerHTML = printSheetHtml({
    name: $('printBrandName')?.value || '',
    logo: printLogoDraft || printBrandOwn?.logo || '',
    bw: !!$('printBrandBw')?.checked
  });
}

async function savePrintBrand(removeLogo = false) {
  const row = {
    user_id: currentUser.id,
    name: ($('printBrandName')?.value || '').trim().slice(0, 120) || null,
    logo: removeLogo ? null : printLogoDraft || printBrandOwn?.logo || null,
    bw: !!$('printBrandBw')?.checked,
    updated_at: new Date().toISOString()
  };
  if (printLogoToggles && $('printBrandPersonal')) row.on_personal = $('printBrandPersonal').checked;
  const { error } = await supabaseClient.from('print_brands').upsert(row, { onConflict: 'user_id' });
  if (error) {
    console.warn('Logo kon niet worden opgeslagen:', error);
    toast('Opslaan lukte niet. Probeer een kleiner logo.');
    return;
  }
  printBrandOwn = { name: row.name, logo: row.logo, bw: row.bw, on_personal: row.on_personal };
  printLogoDraft = null;
  toast(removeLogo ? 'Logo weggehaald' : 'Opgeslagen. Je volgende print heeft dit logo.');
  renderPrintBrandSettings();
}

async function removePrintLogo() {
  if (
    !(await askConfirm('Logo weghalen?\n\nJe prints krijgen dan alleen de naam van je restaurant.', {
      confirmLabel: 'Weghalen'
    }))
  )
    return;
  savePrintBrand(true);
}
