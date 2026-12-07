// Receptcategorieën beheren.

// Alle eigen categorieën van een recept: de hoofdcategorie eerst, dan "Ook in"
// (supabase/2026-12-08-eigen-recept-meer-categorieen.sql). Voor teamrecepten: recipeTeamCats.
function recipeOwnCats(r) {
  if (!r) return [];
  return [...new Set([r.category || 'Eigen recepten', ...(r.extraCategories || [])])];
}

function renderCategories() {
  if (!currentUser) return;
  const el = $('categoryPageList');
  if (!el) return;
  // Werkvloer: de categorieën van het keukenteam, om op te filteren (beheren doet de eigenaar in het team).
  const floor = werkvloerTeam();
  if (floor) {
    const cats = teamCategories(floor);
    const list = werkvloerRecipes(floor);
    el.innerHTML = cats.length
      ? cats
          .map(
            c =>
              `<div class="category-page-item"><div><b>${esc(c)}</b><small>${list.filter(r => recipeTeamCats(r).includes(c)).length} ${esc(t('recepten'))}</small></div><div class="category-page-actions"><button class="btn small" onclick="filterCat('${escJs(c)}')">${esc(t('Bekijken'))}</button></div></div>`
          )
          .join('')
      : `<div class="empty">${esc(t('Nog geen categorieën in dit keukenteam.'))}</div>`;
    return;
  }
  const translations = categoryTranslationsFor();
  const offer = translations.length
    ? `<div class="panel category-translate"><div><b>${esc(t('Standaardcategorieën in je eigen taal'))}</b><p class="muted" translate="no">${translations.map(x => `${esc(x.from)} → ${esc(x.to)}`).join(' · ')}</p></div><button type="button" class="btn gold small" onclick="runCategoryTranslation()">${esc(t('Vertalen'))}</button></div>`
    : '';
  el.innerHTML =
    offer +
    (categories.length
      ? categories
          .map(
            c =>
              `<div class="category-page-item"><div><b>${esc(c)}</b><small>${recipes.filter(r => recipeOwnCats(r).includes(c)).length} recepten</small>${
                keywordsOf(c).length
                  ? `<div class="category-keywords" translate="no">${keywordsOf(c)
                      .map(k => `<span>${esc(k)}</span>`)
                      .join('')}</div>`
                  : '<small class="category-keywords-empty">Geen trefwoorden</small>'
              }</div><div class="category-page-actions"><button class="btn small" onclick="editCategoryKeywords('${escJs(c)}')">Trefwoorden</button><button class="btn small" onclick="renameCategory('${escJs(c)}')">Naam wijzigen</button><button class="btn small delete-recipe" onclick="removeCategory('${escJs(c)}')">Verwijderen</button></div></div>`
          )
          .join('')
      : `<div class="empty">Nog geen categorieën. Voeg je eerste categorie toe.</div>`);
}

async function addCategory() {
  if (!currentUser) return;
  let name = await askText('Naam van de nieuwe categorie', '', { confirmLabel: 'Toevoegen' });
  if (!name) return;
  name = name.trim();
  if (!name) return;
  if (categories.includes(name)) {
    toast('Deze categorie bestaat al');
    return;
  }
  const { error } = await supabaseClient.from('categories').insert({ user_id: currentUser.id, name });
  if (error) {
    console.error(error);
    toast('Categorie kon niet worden toegevoegd');
    return;
  }
  await loadDatabaseState();
  renderCategoryBar();
  renderSettings();
  renderCategories();
  toast('Categorie toegevoegd');
}

async function renameCategory(oldName) {
  if (!currentUser) return;
  let next = await askText('Nieuwe naam voor deze categorie', oldName);
  if (next === null) return;
  next = next.trim();
  if (!next || next === oldName) return;
  if (categories.includes(next)) {
    toast('Deze categorie bestaat al');
    return;
  }
  const { data: cat } = await supabaseClient
    .from('categories')
    .select('id')
    .eq('user_id', currentUser.id)
    .eq('name', oldName)
    .maybeSingle();
  if (!cat) {
    toast('Categorie niet gevonden');
    return;
  }
  const { error } = await supabaseClient
    .from('categories')
    .update({ name: next })
    .eq('id', cat.id)
    .eq('user_id', currentUser.id);
  if (error) {
    console.error(error);
    toast('Categorie kon niet worden hernoemd');
    return;
  }
  await loadDatabaseState();
  renderCategoryBar();
  renderSettings();
  renderCategories();
  renderRecipes();
  toast('Categorie hernoemd');
}

async function removeCategory(name) {
  if (!currentUser) return;
  if (!(await askConfirm(`Weet je zeker dat je de categorie “${name}” wilt verwijderen?`))) return;
  const { data: cat } = await supabaseClient
    .from('categories')
    .select('id')
    .eq('user_id', currentUser.id)
    .eq('name', name)
    .maybeSingle();
  if (!cat) {
    toast('Categorie niet gevonden');
    return;
  }
  const { error } = await supabaseClient.from('categories').delete().eq('id', cat.id).eq('user_id', currentUser.id);
  if (error) {
    console.error(error);
    toast('Categorie kon niet worden verwijderd');
    return;
  }
  await loadDatabaseState();
  renderCategoryBar();
  renderSettings();
  renderCategories();
  renderRecipes();
  toast('Categorie verwijderd');
}
