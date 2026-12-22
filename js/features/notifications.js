// Meldingen: het belletje in de bovenbalk (computer en telefoon). Alleen wat nu telt, geen pop-ups die de kok
// onderbreken. De meldingen worden bepaald uit wat Savour al geladen heeft; er is geen eigen tabel.
//   1. recepten in concept (import.js, storeBatchAsConcepts)
//   2. een AI-import die nog wacht (alleen zonder concepten, zie offerPendingAiImports)
//   3. lid geworden van een keukenteam (laatste 14 dagen) dat je nog niet opende
//   4. de proefperiode van Savour Pro loopt over 2 dagen of minder af
//   5. iemand vraagt toestemming om een gedeeld recept over te nemen (copyRequests, js/features/recipe-copy.js)
// "Gezien" onthoudt de browser: de teller telt alleen wat nieuw is sinds je het lijstje opende.

const NOTIF_SEEN_KEY = 'savour_notif_seen';
const TEAM_SEEN_KEY = 'savour_teams_opened';

// Aantal AI-recepten dat nog wacht op opslaan (gezet door offerPendingAiImports als de kok "Later" kiest).
let pendingAiImportCount = 0;

function readStoredList(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(list) ? list.map(String) : [];
  } catch {
    return [];
  }
}

function writeStoredList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify([...new Set(list)].slice(-200)));
  } catch {}
}

// Keukenteam geopend: de melding "Je bent toegevoegd aan …" is dan klaar.
function markTeamOpened(id) {
  if (!id) return;
  const list = readStoredList(TEAM_SEEN_KEY);
  if (list.includes(String(id))) return;
  writeStoredList(TEAM_SEEN_KEY, [...list, String(id)]);
  renderNotifications();
}

function notificationItems() {
  if (!currentUser || demoMode) return [];
  const items = [];
  const concepts = typeof conceptRecipes === 'function' ? conceptRecipes().length : 0;
  if (concepts)
    items.push({
      key: `concept:${concepts}`,
      text:
        concepts === 1
          ? t('Nog 1 recept in concept. Bekijk en keur goed.')
          : t(`Nog ${concepts} recepten in concept. Bekijk en keur goed.`),
      run: () => showConcepts(true)
    });
  if (pendingAiImportCount)
    items.push({
      key: `ai:${pendingAiImportCount}`,
      text: t(`${pendingAiImportCount} recepten van een AI-import wachten nog op je.`),
      run: () => offerPendingAiImports()
    });
  const opened = readStoredList(TEAM_SEEN_KEY);
  for (const m of sharedMaps || []) {
    if (!m.joinedAt || String(m.ownerId) === String(currentUser.id) || opened.includes(String(m.id))) continue;
    if (Date.now() - new Date(m.joinedAt).getTime() > 14 * 86400000) continue;
    items.push({
      key: `team:${m.id}`,
      text: t(`Je bent toegevoegd aan keukenteam ${m.name}.`),
      run: () => openShared(m.id)
    });
  }
  for (const q of copyRequests || [])
    items.push({
      key: `copy:${q.id}`,
      text: t(`${q.requester_name || 'Een Savour-gebruiker'} wil “${q.recipe_title || 'je recept'}” graag overnemen.`),
      run: () => answerCopyRequest(q.id)
    });
  const end = savourPlan?.trialEnd instanceof Date ? savourPlan.trialEnd.getTime() : 0;
  const left = end - Date.now();
  if (savourPlan?.source === 'trial' && end && left > 0 && left <= 2 * 86400000) {
    const days = Math.max(1, Math.ceil(left / 86400000));
    items.push({
      key: `trial:${new Date(end).toISOString().slice(0, 10)}`,
      text:
        days === 1 ? t('Je proefperiode Pro loopt morgen af.') : t(`Je proefperiode Pro loopt over ${days} dagen af.`),
      run: () => openPublicInfo('pro')
    });
  }
  return items;
}

// Teller en lijstje bijwerken (aanroepen na laden, importeren, goedkeuren).
function renderNotifications() {
  const items = notificationItems();
  const seen = readStoredList(NOTIF_SEEN_KEY);
  const fresh = items.filter(x => !seen.includes(x.key)).length;
  document.querySelectorAll('[data-notif-btn]').forEach(btn => {
    btn.hidden = !currentUser || demoMode;
    btn.classList.toggle('has-items', items.length > 0);
    const count = btn.querySelector('.notif-count');
    if (count) {
      count.hidden = !fresh;
      count.textContent = fresh > 9 ? '9+' : String(fresh);
    }
    btn.setAttribute('aria-label', fresh ? `${t('Meldingen')} (${fresh})` : t('Meldingen'));
  });
  const panel = $('notifPanel');
  if (panel && !panel.hidden) panel.innerHTML = notificationPanelHtml(items);
}

function notificationPanelHtml(items) {
  return `<div class="notif-head">${esc(t('Meldingen'))}</div>${
    items.length
      ? `<ul class="notif-list">${items
          .map(
            x =>
              `<li><button type="button" class="notif-item" onclick="openNotification(&quot;${esc(x.key)}&quot;)"><span>${esc(x.text)}</span><span class="notif-arrow" aria-hidden="true">›</span></button></li>`
          )
          .join('')}</ul>`
      : `<p class="notif-empty">${esc(t('Geen meldingen. Alles is bijgewerkt.'))}</p>`
  }`;
}

function toggleNotifications(event, open) {
  event?.stopPropagation();
  const panel = $('notifPanel');
  if (!panel) return;
  const show = open ?? panel.hidden;
  if (!show) {
    panel.hidden = true;
    document.querySelectorAll('[data-notif-btn]').forEach(b => b.setAttribute('aria-expanded', 'false'));
    return;
  }
  const items = notificationItems();
  panel.innerHTML = notificationPanelHtml(items);
  // Onder het belletje waarop is geklikt (computer of telefoon).
  const btn = event?.currentTarget?.closest?.('[data-notif-btn]') || document.querySelector('[data-notif-btn]');
  const box = btn?.getBoundingClientRect();
  if (box) {
    panel.style.top = `${Math.round(box.bottom + 8)}px`;
    panel.style.right = `${Math.max(8, Math.round(window.innerWidth - box.right - 8))}px`;
  }
  panel.hidden = false;
  btn?.setAttribute('aria-expanded', 'true');
  // Wat je nu ziet, telt niet meer als nieuw.
  writeStoredList(NOTIF_SEEN_KEY, [...readStoredList(NOTIF_SEEN_KEY), ...items.map(x => x.key)]);
  renderNotifications();
}

function openNotification(key) {
  const item = notificationItems().find(x => x.key === key);
  toggleNotifications(null, false);
  item?.run();
}

// Klik buiten het lijstje of Escape: dicht.
function closeNotificationsOnOutside(event) {
  const panel = $('notifPanel');
  if (!panel || panel.hidden) return;
  if (event.type === 'keydown' ? event.key !== 'Escape' : panel.contains(event.target)) return;
  if (event.type !== 'keydown' && event.target.closest?.('[data-notif-btn]')) return;
  toggleNotifications(null, false);
}

// Persoonlijke melding van Savour aan deze gebruiker (tabel personal_notices, supabase/2026-12-22-persoonlijke-meldingen.sql):
// één venster bij het openen. Pas als de gebruiker het sluit telt het als gezien; daarna komt het nooit terug.
async function offerPersonalNotice() {
  if (!currentUser || demoMode) return;
  const userId = currentUser.id;
  const { data, error } = await supabaseClient
    .from('personal_notices')
    .select('id,title,body,show_concepts')
    .eq('user_id', userId)
    .is('seen_at', null)
    .order('created_at')
    .limit(1);
  const notice = data?.[0];
  if (error || !notice) return;
  // Staat er al een ander venster of een rondleiding open? Even wachten, anders sluiten we dat af.
  for (let i = 0; i < 60 && (dialogResolve || tourState); i++) await new Promise(r => setTimeout(r, 1000));
  if (dialogResolve || tourState || currentUser?.id !== userId) return;
  const message = `${notice.title}\n\n${notice.body}`;
  const toConcepts = notice.show_concepts && conceptRecipes().length > 0;
  const choice = await askChoice(
    message,
    toConcepts ? [{ value: 'bekijk', label: t('Recepten bekijken'), primary: true, icon: 'book' }] : [],
    { icon: 'info', cancelLabel: t('Sluiten') }
  );
  await supabaseClient.rpc('savour_notice_seen', { _id: notice.id });
  if (choice === 'bekijk') showConcepts(true);
}
