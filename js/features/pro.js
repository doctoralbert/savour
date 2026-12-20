// Savour Pro: abonnement (Stripe), de Pro-pagina, de abonnementsstatus in Instellingen en de melding bij
// importeren.
// Gratis: tot 100 eigen recepten, de Savour-lezer, lid zijn van keukenteams.
// Pro: onbeperkt recepten, zelf keukenteams maken en je team uitnodigen, AI-import (150 per maand).
// Nieuwe accounts: 7 dagen Pro gratis, maar ook dan tot 100 recepten (onbeperkt bewaren is alleen betaald).
// Teams: een pakket plekken voor een organisatie.
// De echte controle zit in de database (supabase/2026-10-22-gratis-pro-teams.sql en 2026-10-23-proef-7-dagen.sql)
// en op de server.

// Prijzen in centen per betaling, gelijk aan PLAN_PRICES in api/_lib/stripe.js (2026-12-05). Per maand en per
// 3 maanden komt er per betaling TRANSACTION_FEE_CENTS bij (de kosten van Stripe); per jaar niet.
const PLAN_CENTS = {
  month: 299,
  quarter: 849,
  year: 2999,
  team5_month: 899,
  team5_quarter: 2549,
  team5_year: 8999,
  team10_month: 1499,
  team10_quarter: 4249,
  team10_year: 14999,
  team25_month: 2999,
  team25_quarter: 8499,
  team25_year: 29999
};
const TRANSACTION_FEE_CENTS = 29;
const PLAN_PERIODS = ['month', 'quarter', 'year'];
const PERIOD_MONTHS = { month: 1, quarter: 3, year: 12 };

// 299 → "€2,99"
function centsEuro(cents) {
  return `€${(Math.round(cents) / 100).toFixed(2).replace('.', ',')}`;
}

const PRO_PRICES = {
  month: centsEuro(PLAN_CENTS.month),
  quarter: centsEuro(PLAN_CENTS.quarter),
  year: centsEuro(PLAN_CENTS.year)
};
const FREE_RECIPE_LIMIT = 100;
// Teampakketten: hoe groter het team, hoe lager de prijs per persoon. Elke plek krijgt volledig Pro.
const TEAM_PLANS = [5, 10, 25].map(seats => {
  const id = `team${seats}`;
  return {
    id,
    seats,
    month: centsEuro(PLAN_CENTS[`${id}_month`]),
    quarter: centsEuro(PLAN_CENTS[`${id}_quarter`]),
    year: centsEuro(PLAN_CENTS[`${id}_year`]),
    perPerson: centsEuro(PLAN_CENTS[`${id}_month`] / seats)
  };
});

// Abonnement voor een soort en periode: ('', 'year') → 'year', ('team10', 'quarter') → 'team10_quarter'.
function planId(family, period) {
  return family ? `${family}_${period}` : period;
}

// Hoeveel voordeliger dan een jaar lang maandelijks betalen (met transactiekosten), in hele procenten.
function periodSaving(family, period) {
  const perYear = p =>
    (PLAN_CENTS[planId(family, p)] + (p === 'year' ? 0 : TRANSACTION_FEE_CENTS)) * (12 / PERIOD_MONTHS[p]);
  return Math.round((1 - perYear(period) / perYear('month')) * 100);
}
const PRO_INTENT_KEY = 'savour_pro_intent';

const TRIAL_DAYS = 7;

const EMPTY_PLAN = {
  pro: false,
  unlimited: false,
  source: 'free',
  status: '',
  plan: '',
  periodEnd: null,
  cancelAtEnd: false,
  trialEnd: null,
  team: null,
  recipeLimit: FREE_RECIPE_LIMIT,
  used: 0,
  limit: 150,
  // Mislukte betaling (past_due): sinds wanneer, betalen vóór, link naar de factuur, en of Pro al op pauze staat.
  paymentDueSince: null,
  payBefore: null,
  invoiceUrl: '',
  paused: false
};

// Zoveel dagen na een mislukte betaling gaat Savour Pro op pauze (zelfde als savour_sub_running in
// supabase/2026-12-10-betaling-mislukt.sql).
const PAY_GRACE_DAYS = 3;

// Status van de ingelogde gebruiker; geladen in loadPlanState().
let savourPlan = { ...EMPTY_PLAN };

// Een werkvloer-account hoort bij een zaak met Savour Pro: het krijgt nooit een Pro-melding (js/features/shared-maps.js).
function isPro() {
  // typeof: tools/build-seo.mjs bouwt de Pro-pagina zonder js/features/shared-maps.js.
  return !!savourPlan.pro || (typeof isWerkvloer === 'function' && isWerkvloer());
}

// Hoeveel eigen recepten mag deze gebruiker nog toevoegen? Infinity met betaald Pro (niet in de proefperiode).
function recipeRoomLeft() {
  return savourPlan.unlimited || demoMode ? Infinity : Math.max(0, savourPlan.recipeLimit - recipes.length);
}

// Melding als een gratis account (of proefperiode) aan de 100 recepten zit. Geeft true als er nog ruimte is.
async function checkRecipeRoom(count = 1) {
  const left = recipeRoomLeft();
  if (left >= count) return true;
  const who = savourPlan.source === 'trial' ? 'In de proefperiode bewaar je' : 'Je gratis account bewaart';
  if (
    await askConfirm(
      `${who} tot ${FREE_RECIPE_LIMIT} recepten\n\nMet Savour Pro bewaar je onbeperkt recepten (vanaf ${PRO_PRICES.month} per maand). Je bestaande recepten blijven altijd gewoon staan.`,
      { confirmLabel: 'Bekijk Savour Pro' }
    )
  )
    openPublicInfo('pro');
  return false;
}

// Leest het abonnement in één keer uit de database (savour_my_plan). Bestaat die functie nog niet (SQL niet
// uitgevoerd), dan zoals voorheen alleen het eigen abonnement en de AI-teller.
// "deze maand" of, in de proefweek met de grens van 15, "in de proefweek".
function aiUsagePeriod(s = savourPlan) {
  return s.source === 'trial' && s.limit < 150 ? 'in de proefweek' : 'deze maand';
}

async function loadPlanState() {
  savourPlan = { ...EMPTY_PLAN };
  printBrandOwn = undefined;
  if (!currentUser || demoMode) return renderPaymentDueBanner();
  const { data: p, error } = await supabaseClient.rpc('savour_my_plan');
  if (!error && p) {
    savourPlan = {
      loaded: true,
      ...EMPTY_PLAN,
      pro: !!p.pro,
      // Oude SQL zonder 'unlimited': toen gaf elke vorm van Pro onbeperkt recepten.
      unlimited: p.unlimited ?? !!p.pro,
      source: p.source || 'free',
      status: p.status || '',
      plan: p.plan || '',
      periodEnd: p.period_end ? new Date(p.period_end) : null,
      cancelAtEnd: !!p.cancel_at_period_end,
      hasCustomer: !!p.has_customer,
      trialEnd: p.trial_end ? new Date(p.trial_end) : null,
      team: p.team || null,
      recipeLimit: p.recipe_limit || FREE_RECIPE_LIMIT,
      used: p.used || 0,
      // In de proefweek 15 AI-imports in totaal, met Pro 150 per maand (supabase/2026-11-09-ai-proef-15.sql).
      limit: p.ai_limit || 150,
      paymentDueSince: p.payment_due_since ? new Date(p.payment_due_since) : null,
      payBefore: p.pay_before ? new Date(p.pay_before) : null,
      invoiceUrl: p.invoice_url || '',
      paused: !!p.paused
    };
    renderPaymentDueBanner();
    return;
  }
  try {
    const month = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit' })
      .format(new Date())
      .slice(0, 7);
    const [subRes, useRes] = await Promise.all([
      supabaseClient.from('subscriptions').select('*').eq('user_id', currentUser.id).maybeSingle(),
      supabaseClient.from('ai_usage').select('count').eq('user_id', currentUser.id).eq('month', month).maybeSingle()
    ]);
    const s = subRes.data;
    const periodEnd = s?.current_period_end ? new Date(s.current_period_end) : null;
    const running = !periodEnd || periodEnd > new Date();
    const dueSince = s?.status === 'past_due' && s.payment_due_since ? new Date(s.payment_due_since) : null;
    const payBefore = dueSince ? new Date(dueSince.getTime() + PAY_GRACE_DAYS * 86400000) : null;
    const paused = !!payBefore && payBefore <= new Date();
    savourPlan = {
      ...EMPTY_PLAN,
      pro: !!s && ['active', 'trialing', 'past_due'].includes(s.status) && running && !paused,
      paymentDueSince: dueSince,
      payBefore,
      invoiceUrl: (dueSince && s.invoice_url) || '',
      paused,
      unlimited: true,
      // Zonder de nieuwe SQL bestaat de recepten-limiet nog niet in de database; dan ook niet in de app.
      recipeLimit: Infinity,
      status: s?.status || '',
      plan: s?.plan || '',
      periodEnd,
      cancelAtEnd: !!s?.cancel_at_period_end,
      hasCustomer: !!s?.stripe_customer_id,
      used: useRes.data?.count || 0,
      limit: 150
    };
  } catch (e) {
    console.warn('Abonnement kon niet worden geladen:', e);
  }
  renderPaymentDueBanner();
}

// ---- Recepten op slot zonder Pro ----
// Zonder betaald Pro (gestopt, verlopen of op pauze na een mislukte betaling) zijn alleen de eerste
// 100 eigen recepten open (FREE_RECIPE_LIMIT): de oudste eerst. De rest staat op slot, maar blijft bewaard en gaat
// meteen weer open met Savour Pro. Er wordt nooit iets verwijderd.
let recipeLockCache = { key: '', ids: new Set() };

function lockedRecipeIds() {
  // Nog niet geladen, demo, werkvloer of onbeperkt: niets op slot.
  if (demoMode || !currentUser || !savourPlan.loaded || savourPlan.unlimited) return new Set();
  if (typeof isWerkvloer === 'function' && isWerkvloer()) return new Set();
  const own = recipes || [];
  if (own.length <= FREE_RECIPE_LIMIT) return new Set();
  const key = `${own.length}|${own[0]?.id}|${own[own.length - 1]?.id}`;
  if (recipeLockCache.key !== key) {
    const sorted = own
      .slice()
      .sort(
        (a, b) =>
          String(a.createdAt || '').localeCompare(String(b.createdAt || '')) || String(a.id).localeCompare(String(b.id))
      );
    recipeLockCache = { key, ids: new Set(sorted.slice(FREE_RECIPE_LIMIT).map(r => String(r.id))) };
  }
  return recipeLockCache.ids;
}

function isRecipeLocked(id) {
  return lockedRecipeIds().has(String(id));
}

// Klik op een recept dat op slot staat: uitleg, met betalen (openstaande factuur) of Savour Pro bekijken.
async function showRecipeLocked() {
  const pay = !!savourPlan.invoiceUrl;
  const ok = await askConfirm(
    `Dit recept staat op slot\n\nZonder Savour Pro zijn je eerste ${FREE_RECIPE_LIMIT} recepten open. De rest blijft bewaard en gaat meteen weer open met Savour Pro.`,
    { confirmLabel: pay ? 'Klik hier om te betalen' : 'Bekijk Savour Pro' }
  );
  if (!ok) return;
  if (pay) window.open(savourPlan.invoiceUrl, '_blank', 'noopener');
  else openPublicInfo('pro');
}

// ---- Melding bij een mislukte betaling, bovenaan elk scherm in de app ----
// Blijft staan (geen kruisje) tot de betaling rond is: dan zet Stripe het abonnement op active en verdwijnt hij.
// Eerst 3 dagen om te betalen; daarna staat Pro op pauze en zijn alleen de eerste 100 recepten open (lockedRecipeIds).

function renderPaymentDueBanner() {
  const host = $('paymentDueBanner');
  if (!host) return;
  const s = savourPlan;
  if (demoMode || !s.paymentDueSince || !s.payBefore) {
    host.innerHTML = '';
    return;
  }
  const msLeft = s.payBefore - Date.now();
  const paused = s.paused || msLeft <= 0;
  const daysLeft = Math.ceil(msLeft / 86400000);
  const when =
    daysLeft <= 1 && new Date(s.payBefore).toDateString() === new Date().toDateString()
      ? 'Betaal vandaag nog, anders gaat Savour Pro op pauze tot de betaling rond is.'
      : daysLeft === 1
        ? 'Betaal binnen 1 dag, anders gaat Savour Pro op pauze tot de betaling rond is.'
        : `Betaal binnen ${daysLeft} dagen, anders gaat Savour Pro op pauze tot de betaling rond is.`;
  const button = s.invoiceUrl
    ? `<a class="btn small gold" href="${esc(s.invoiceUrl)}" target="_blank" rel="noopener">Klik hier om te betalen</a>`
    : `<button type="button" class="btn small gold" onclick="openProPortal()">Klik hier om te betalen</button>`;
  host.innerHTML = paused
    ? `<div class="payment-due-banner is-paused" role="alert"><b>Savour Pro staat op pauze</b><span><span>Je betaling is nog niet binnen.</span> <span>${esc(`Je eerste ${FREE_RECIPE_LIMIT} recepten zijn open, de rest staat op slot.`)}</span> <span>Zodra je betaalt, staat Savour Pro meteen weer aan en zijn al je recepten weer open.</span></span>${button}</div>`
    : `<div class="payment-due-banner" role="alert"><b>Je betaling voor Savour Pro is niet gelukt</b><span><span>${esc(when)}</span> <span>${esc(`Op pauze zijn alleen je eerste ${FREE_RECIPE_LIMIT} recepten open; de rest staat op slot, maar blijft bewaard.`)}</span></span>${button}</div>`;
}

async function proApi(path, body = {}) {
  const { data } = await supabaseClient.auth.getSession();
  const token = data?.session?.access_token;
  if (!token) throw new Error('Log eerst in.');
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(body)
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw Object.assign(new Error(result.error || 'Er ging iets mis.'), { code: result.code });
  return result;
}

// Knop "Kies maand/jaar" of een teampakket ("team10_month"). Niet ingelogd? Eerst een account; daarna gaat
// het afrekenen vanzelf verder.
// Bij welk keukenteam hoort het abonnement Savour Zakelijk? Eén eigen keukenteam: dat. Meerdere: kiezen.
// Nog geen: een naam vragen; het keukenteam wordt dan bij het afrekenen aangemaakt.
async function chooseBrigadeTeam() {
  const own = (sharedMaps || []).filter(m => isSharedMapOwner(m));
  if (own.length === 1) return { id: own[0].id };
  if (own.length > 1)
    return askChoice(
      'Bij welk keukenteam hoort je team?\n\nIedereen in dat keukenteam kan Savour Pro krijgen.',
      own.map(m => ({ label: m.name, value: m.id }))
    ).then(id => (id ? { id } : null));
  const name = String(
    (await askText(
      'Naam van je keukenteam\n\nBijvoorbeeld de naam van je restaurant. Je team ziet deze naam.',
      account.organization || '',
      { confirmLabel: 'Verder naar betalen' }
    )) || ''
  ).trim();
  // Het keukenteam wordt bij het afrekenen aangemaakt (api/pro-checkout.js), ook zonder Pro.
  return name ? { name } : null;
}

async function choosePro(plan) {
  const isTeam = /^team(5|10|25)_(month|quarter|year)$/.test(plan);
  if (!isTeam) plan = PLAN_PERIODS.includes(plan) ? plan : 'month';
  if (demoMode) return toast('In de demo kun je Savour Pro niet afsluiten.');
  if (!currentUser) {
    try {
      localStorage.setItem(PRO_INTENT_KEY, plan);
    } catch (e) {}
    return openAuth('signup');
  }
  // Eigen Pro (betaald) beheer je in het Stripe-portaal; een team kun je ook naast een proefperiode nemen.
  if (!isTeam && ['subscription', 'gift', 'team_owner', 'team_member'].includes(savourPlan.source))
    return openProPortal();
  // Savour Zakelijk: hoort bij één keukenteam van jou. Kies er een, of maak er meteen een aan.
  let team = null;
  if (isTeam) {
    if (savourPlan.team?.owner && savourPlan.team.active) return openProPortal();
    team = await chooseBrigadeTeam();
    if (!team) return;
  }
  document.querySelectorAll('[data-pro-choose]').forEach(b => (b.disabled = true));
  try {
    const { url } = await proApi('/api/pro-checkout', { plan, team: team?.id, team_name: team?.name });
    location.href = url;
  } catch (e) {
    document.querySelectorAll('[data-pro-choose]').forEach(b => (b.disabled = false));
    if (e.code === 'already_pro') return openProPortal();
    toast(e.code === 'not_configured' ? 'Betalen is nog niet ingesteld. Probeer het later opnieuw.' : e.message);
  }
}

async function openProPortal() {
  try {
    const { url } = await proApi('/api/pro-portal');
    location.href = url;
  } catch (e) {
    toast(e.code === 'not_configured' ? 'Abonnement beheren is nog niet ingesteld.' : e.message);
  }
}

// Na inloggen: stond er een Pro-keuze klaar (gekozen voordat er een account was)? Dan nu afrekenen.
async function resumeProIntent() {
  let plan = '';
  try {
    plan = localStorage.getItem(PRO_INTENT_KEY) || '';
    localStorage.removeItem(PRO_INTENT_KEY);
  } catch (e) {}
  const paid = ['subscription', 'gift', 'team_owner', 'team_member'].includes(savourPlan.source);
  if (plan && currentUser && (plan.startsWith('team') || !paid)) await choosePro(plan);
}

// Terug van Stripe (?pro=success of ?pro=portal). De betaling komt via de webhook binnen; even opnieuw kijken.
async function handleProReturn() {
  const p = new URLSearchParams(location.search).get('pro');
  if (!p || !currentUser) return;
  history.replaceState(null, '', location.pathname);
  if (p === 'success') {
    toast('Bedankt! Je abonnement wordt geactiveerd…');
    // Tijdens de proefperiode is iemand al Pro: wacht op het betaalde abonnement zelf.
    // Betaald: eigen abonnement, of een lopend abonnement Savour Zakelijk (ook als je zelf al Pro had, bijv. als cadeau).
    const paid = () =>
      ['subscription', 'team_owner'].includes(savourPlan.source) ||
      !!(savourPlan.team?.owner && savourPlan.team.active);
    for (let i = 0; i < 8 && !paid(); i++) {
      await new Promise(r => setTimeout(r, 2000));
      await loadPlanState();
    }
    toast(paid() ? 'Welkom bij Savour Pro.' : 'Je betaling wordt nog verwerkt. Kijk zo nog even in Instellingen.');
    if (paid() && savourPlan.team?.owner) {
      renderProNav();
      showTeamReady();
    }
  } else await loadPlanState();
  renderPlanSettings();
  renderImportPlanNotice();
}

function formatProDate(d) {
  return d
    ? d.toLocaleDateString(document.documentElement.lang || 'nl', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';
}

// ---- Pro-pagina (publiek én in de app) ----

// Welke abonnementen zijn op deze site ingesteld (GET /api/pro-checkout)? null = nog onbekend: dan alles tonen.
let proAvailablePlans = null;

function proPlanAvailable(plan) {
  return !proAvailablePlans || proAvailablePlans.includes(plan);
}

// Prijskaarten met een keuze bovenaan: maandelijks, per 3 maanden of jaarlijks (zoals bij Guestplan). De keuze
// werkt met keuzerondjes en CSS (.pp:has(...)), dus ook op de losse SEO-pagina zonder JavaScript
// (tools/build-seo.mjs). Grote prijs = per maand; eronder wat je per betaling betaalt, met de transactiekosten.
let proPlansCount = 0;
function proPlansHtml(paid) {
  const name = `ppPeriod${++proPlansCount}`;
  const label = { month: 'Maandelijks', quarter: 'Per 3 maanden', year: 'Jaarlijks' };
  const num = v => `<span class="pp-num">${esc(v)}</span>`;
  const txt = v => `<span>${esc(v)}</span>`;
  const toggle = `<div class="pp-period" role="radiogroup" aria-label="${esc('Betaalperiode')}">${PLAN_PERIODS.map(
    p =>
      `<label><input type="radio" name="${name}" value="${p}"${p === 'year' ? ' checked' : ''}>${txt(label[p])}${p === 'year' ? `<em>${esc('voordeligst')}</em>` : ''}</label>`
  ).join('')}</div>`;
  const features = {
    pro: [
      'Onbeperkt recepten bewaren',
      'AI leest foto’s en handgeschreven recepten',
      'Zelf keukenteams maken',
      'De 14 allergenen bij je recepten',
      'MEP-lijsten maken en beheren',
      'Printen met het logo van je restaurant'
    ],
    team: [
      'Savour Pro voor iedereen in je keuken',
      'Iedereen kan recepten toevoegen en bewerken',
      'Jij regelt het abonnement; je collega’s betalen niets',
      'Een plek geef je altijd door aan iemand anders',
      'Werkvloer-accounts voor je medewerkers (bij een jaarabonnement)'
    ]
  };
  const priceBlock = (family, seats, p, featured) => {
    const plan = planId(family, p);
    const cents = PLAN_CENTS[plan];
    const perMonth = cents / PERIOD_MONTHS[p];
    const bill =
      p === 'month'
        ? `${num(`+ ${centsEuro(TRANSACTION_FEE_CENTS)}`)} ${txt('transactiekosten per maand')}`
        : p === 'quarter'
          ? `${num(centsEuro(cents))} ${txt('per 3 maanden')} ${num(`+ ${centsEuro(TRANSACTION_FEE_CENTS)}`)} ${txt('transactiekosten')}`
          : `${num(centsEuro(cents))} ${txt('per jaar, zonder transactiekosten')}`;
    const save =
      p === 'month'
        ? ''
        : `<p class="pp-save">${num(`${periodSaving(family, p)}%`)} ${txt('voordeliger dan maandelijks')}</p>`;
    const person = seats
      ? `<p class="pp-person">${num(centsEuro(perMonth / seats))} ${txt('per persoon per maand')}</p>`
      : '';
    // Betaald: abonnement beheren. Anders "Nu beginnen": een link, zodat hij ook op de losse prijspagina werkt
    // (/?auth=signup&plan=...: account maken en daarna meteen afrekenen, js/main.js en resumeProIntent).
    const button = !(paid || proPlanAvailable(plan))
      ? ''
      : paid
        ? `<button type="button" class="btn${featured ? ' gold' : ''}" data-pro-choose onclick="choosePro('${plan}')">${esc('Abonnement beheren')}</button>`
        : `<a class="btn site-btn${featured ? ' gold solid' : ''}" data-pro-choose href="/?auth=signup&amp;plan=${plan}" onclick="if (typeof choosePro === 'function') { event.preventDefault(); choosePro('${plan}'); }">${esc('Nu beginnen')}</a>`;
    return `<div class="pp-price" data-period="${p}"><div class="pp-amount"><strong>${esc(centsEuro(perMonth))}</strong>${txt('per maand')}</div><p class="pp-bill">${bill}</p>${save}${person}${button}</div>`;
  };
  const card = (family, title, intro, seats, featured) => {
    const list = features[family ? 'team' : 'pro'];
    return `<div class="pp-card${featured ? ' is-featured' : ''}">${featured ? `<span class="pp-badge">${esc('Meest gekozen')}</span>` : ''}<h3>${esc(title)}</h3><p class="pp-intro">${seats ? `${num(seats)} ${txt('personen')}` : txt(intro)}</p>${PLAN_PERIODS.map(p => priceBlock(family, seats, p, featured)).join('')}<ul class="pp-features">${list.map(f => `<li>${txt(f)}</li>`).join('')}</ul></div>`;
  };
  const cards = [
    card('', 'Savour Pro', 'Voor jezelf', 0, true),
    ...TEAM_PLANS.map(t => card(t.id, `Zakelijk ${t.seats}`, '', t.seats, false))
  ].join('');
  return `<div class="pp">${toggle}<div class="pp-cards">${cards}</div></div>`;
}

function renderProPage(host) {
  if (!host) return;
  if (proAvailablePlans === null && !host.dataset.plansRequested) {
    host.dataset.plansRequested = '1';
    fetch('/api/pro-checkout', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        // Lege lijst = Stripe nog helemaal niet ingesteld: dan alles tonen (afrekenen meldt het zelf).
        if (Array.isArray(d?.plans) && d.plans.length) {
          proAvailablePlans = d.plans;
          if (host.isConnected) renderProPage(host);
        }
      })
      .catch(() => {});
  }
  const paid = ['subscription', 'gift', 'team_owner', 'team_member'].includes(savourPlan.source);
  const current =
    savourPlan.source === 'trial'
      ? `<div class="pro-current"><b>Je probeert Savour Pro gratis.</b> <span>Tot ${esc(formatProDate(savourPlan.trialEnd))}, met maximaal ${FREE_RECIPE_LIMIT} recepten. Daarna ga je vanzelf terug naar gratis; je betaalt niets zonder dat je zelf kiest.</span></div>`
      : isPro()
        ? `<div class="pro-current"><b>Je hebt Savour Pro.</b> <span>${savourPlan.used} van ${savourPlan.limit} AI-imports gebruikt ${aiUsagePeriod()}.</span></div>`
        : '';
  // "Nieuw bij Savour?" alleen voor wie nog geen account heeft (de website); ingelogd staat de eigen stand erboven.
  const loggedIn = typeof currentUser !== 'undefined' && !!currentUser;
  host.innerHTML =
    current +
    `<p class="pro-trial-note"${loggedIn ? ' hidden' : ''}><strong>Nieuw bij Savour?</strong> Je probeert Savour Pro ${TRIAL_DAYS} dagen gratis, zonder betaalgegevens: AI-import en keukenteams, tot ${FREE_RECIPE_LIMIT} recepten. <span>In de proefweek leest de AI tot 15 imports.</span> <span>Een keukenteam uit je proefperiode blijft bewaard, maar werkt daarna pas weer met Savour Pro.</span> <span>In de proefweek kan een keukenteam hooguit 10 recepten hebben.</span></p>
    ${proPlansHtml(paid)}
    <p class="pro-pay muted">Betalen met iDEAL, creditcard, Apple Pay, Google Pay of PayPal. Per maand en per 3 maanden komt er per betaling €0,29 transactiekosten bij; per jaar niet. Er wordt geen btw gerekend (kleineondernemersregeling). Opzeggen kan altijd; je houdt Pro tot het einde van de betaalde periode.</p>
    <h2 id="proBrigade">Savour voor je hele team</h2>
    <div class="pro-explain"><p><strong>Keukenteam</strong><span>Een gedeeld receptenboek voor je brigade. De eigenaar heeft Savour Pro. Leden kijken gratis mee, printen en rekenen om; wie recepten toevoegt of bewerkt, heeft zelf Pro nodig.</span></p><p><strong>Savour Zakelijk</strong><span>Savour Pro voor iedereen in je keuken, zodat iedereen recepten kan toevoegen en bewerken. Voor 5, 10 of 25 personen.</span></p><p><strong>Werkvloer-accounts</strong><span>Bij een jaarabonnement Savour Zakelijk maak je zelf accounts voor je medewerkers, ook zonder e-mailadres. Ze zien alleen de recepten die jij in het keukenteam zet en kunnen omrekenen en printen, maar niets veranderen. De omrekenknoppen stel je in op de maten van je zaak.</span> <a href="/werkvloer-accounts">Meer over werkvloer-accounts</a></p></div>
    <p class="pro-pay muted">Groter dan 25 personen of meerdere vestigingen? Neem contact op voor een prijs op maat.</p>
    <h2>Wat zit erin?</h2>
    <table class="pro-compare">
      <thead><tr><th></th><th>Gratis</th><th>Pro</th></tr></thead>
      <tbody>
        <tr><td>Recepten bewaren</td><td>tot ${FREE_RECIPE_LIMIT}</td><td>onbeperkt</td></tr>
        <tr><td>Mappen, categorieën, zoeken en favorieten</td><td>✓</td><td>✓</td></tr>
        <tr><td>Omrekenen, printen, kookmodus en delen</td><td>✓</td><td>✓</td></tr>
        <tr><td>Je recepten openen zonder internet</td><td>✓</td><td>✓</td></tr>
        <tr><td>Importeren van Word, PDF en tekst met de Savour-lezer</td><td>✓</td><td>✓</td></tr>
        <tr><td>Lid zijn van een keukenteam van een ander</td><td>✓</td><td>✓</td></tr>
        <tr><td>Recepten toevoegen en bewerken in een keukenteam</td><td>–</td><td>✓</td></tr>
        <tr><td>Zelf een keukenteam maken en je team uitnodigen</td><td>–</td><td>✓</td></tr>
        <tr><td>AI leest foto's, handgeschreven en gescande recepten</td><td>–</td><td>✓</td></tr>
        <tr><td>De 14 allergenen bij je eigen recepten</td><td>–</td><td>✓</td></tr>
        <tr><td>Allergenen zien in een keukenteam van een eigenaar met Pro</td><td>✓</td><td>✓</td></tr>
        <tr><td>MEP-lijsten maken en beheren</td><td>–</td><td>✓</td></tr>
        <tr><td>Afvinken op een MEP-lijst in een keukenteam</td><td>✓</td><td>✓</td></tr>
        <tr><td>Printen met het logo van je restaurant</td><td>–</td><td>✓</td></tr>
        <tr><td>Een back-up van al je recepten downloaden</td><td>✓</td><td>✓</td></tr>
        <tr><td>Alle recepten downloaden naar Word</td><td>–</td><td>✓</td></tr>
        <tr><td>AI-imports per maand</td><td>–</td><td>150</td></tr>
      </tbody>
    </table>
    <h2>Hoe werkt importeren?</h2>
    <p>Iedereen gebruikt de <strong>Savour-lezer</strong>: die leest Word, PDF en tekst direct en gratis in. Met <strong>Savour Pro</strong> leest daarnaast de AI wat de lezer niet zeker weet: foto's, handgeschreven kladjes, gescande pagina's en documenten zonder duidelijke indeling. De AI verzint nooit hoeveelheden of stappen; je controleert elk recept voordat het wordt opgeslagen.</p>
    <h2>Vragen</h2>
    <div class="site-faq pro-faq">
    <details><summary>Wat gebeurt er als ik stop met Pro?</summary><p>Al je recepten en keukenteams blijven bewaard. Je eerste ${FREE_RECIPE_LIMIT} recepten blijven open; de rest staat op slot tot je weer Savour Pro hebt. Nieuwe recepten toevoegen boven de ${FREE_RECIPE_LIMIT} en nieuwe keukenteams maken kan dan niet. <span>Een keukenteam blijft bewaard, maar is pas weer te gebruiken als de eigenaar Savour Pro heeft.</span></p></details>
    <details><summary>Hoe krijgen mijn teamleden Pro?</summary><p>Je voegt ze toe via Mijn team in het menu, of op je telefoon via Mijn account → Savour Pro. Ze krijgen een uitnodiging per mail en hebben Savour Pro zodra ze inloggen of zich aanmelden met precies dat e-mailadres. Jij telt zelf als eerste plek mee.</p></details>
    <details><summary>Moeten mijn teamleden ook betalen?</summary><p>Nee. Lid zijn van een keukenteam is gratis. Wil je dat iedereen in je keuken Pro heeft, kies dan Savour Zakelijk. <span>Een keukenteam werkt zolang de eigenaar Savour Pro heeft.</span> <span>Met een gratis account kun je in een keukenteam de recepten bekijken, printen en omrekenen; recepten toevoegen en bewerken kan met Savour Pro.</span></p></details>
    <details><summary>Wat zijn werkvloer-accounts?</summary><p>Accounts die je als eigenaar zelf aanmaakt voor je medewerkers, met een inlognaam of een e-mailadres. Een medewerker ziet alleen de recepten van je keukenteam en kan ze omrekenen, printen en in de kookmodus lezen, maar niets veranderen. Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk 5, 10 of 25. <span>Wil je dat wij alles voor je inrichten? Dat hoort bij de import service.</span></p></details>
    <details><summary>Wat telt als een AI-import?</summary><p>Elke foto, gescande pagina of elk deel van een bestand dat de AI leest (ongeveer 8 recepten per deel). Wat de Savour-lezer zelf zeker leest, telt niet mee.</p></details>
    <details><summary>Wat als ik over de 150 heen ga?</summary><p>Dan leest de Savour-lezer verder en kun je de rest volgende maand met AI doen. Er komen nooit extra kosten bij.</p></details>
    <details><summary>Hoe zeg ik op?</summary><p>In Mijn account → Savour Pro → Abonnement beheren. Daar wijzig je ook je betaalmethode en download je facturen.</p></details>
    <details><summary>Werkt Savour zonder internet?</summary><p>Ja, en dat is gratis. Recepten die je eenmaal hebt geopend, lees je ook in de koelcel of op locatie. Zet Savour op je beginscherm, dan opent het als een app. Wat je zonder verbinding afvinkt op een MEP-lijst, gaat mee zodra je weer online bent.</p></details>
    <details><summary>Voor wie is Savour?</summary><p>Voor de professionele keuken, met dezelfde prijzen voor iedereen:</p><p><a href="/voor-koks">Koks</a> · <a href="/voor-patissiers-en-banketbakkers">Patissiers en banketbakkers</a> · <a href="/voor-keukenbrigades">Keukenbrigades</a> · <a href="/voor-cateraars">Cateraars en events</a> · <a href="/voor-bartenders">Bartenders en barista’s</a></p></details>
    </div>`;
}

// ---- Zijbalk: "Savour Pro" (upgraden of je abonnement), en Admin voor beheerders ----

function hasOwnPro() {
  return ['subscription', 'gift', 'team_owner', 'team_member'].includes(savourPlan.source);
}

function renderProNav() {
  const label = $('navProLabel');
  if (!label) return;
  label.textContent = 'Savour Pro';
  // "Mijn team" in het menu: alleen als je eigenaar of lid van een team bent. De eigenaar ziet hoeveel plekken bezet zijn.
  const team = savourPlan.team;
  const teamBtn = $('navTeam');
  if (teamBtn) {
    // Alleen bij een lopend abonnement Savour Zakelijk (eigenaar) of als lid van een team.
    teamBtn.style.display = team?.active ? '' : 'none';
    $('navTeamCount').textContent = team?.owner ? `${teamSeatsUsed(team)}/${team.seats}` : '';
  }
}

// Bezette plekken van Savour Zakelijk: het getal uit de database (savour_my_plan → team.seats_used, telt de
// eigenaar, de mensen met Pro en de werkvloer-accounts; supabase/2026-12-08-plekken-uit-database.sql).
// Zolang die SQL niet gedraaid is: de eigenaar en de mensen met Pro, zoals voorheen.
function teamSeatsUsed(team = savourPlan.team) {
  const n = Number(team?.seats_used);
  return Number.isFinite(n) && n > 0 ? n : (team?.members || []).length + 1;
}

// "Mijn team": naar het tabblad Team van het keukenteam waar het abonnement bij hoort.
function openTeamNav() {
  const teamId = savourPlan.team?.team_id;
  if (teamId && findSharedMap(teamId)) {
    currentTeamTab = 'brigade';
    return openShared(teamId);
  }
  settingsTab = 'plan';
  go('settings');
  showSettingsTab('plan');
  setTimeout(
    () => ($('teamManager') || $('settingsPlan'))?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    350
  );
}

// Melding na een teamaankoop: meteen uitleggen hoe collega's Pro krijgen.
async function showTeamReady() {
  const t = savourPlan.team;
  if (!t?.owner) return;
  if (
    await askConfirm(
      `Je team staat klaar\n\nJe hebt ${t.seats} plekken; jij telt zelf als eerste mee. Voeg je collega's toe op hun e-mailadres: zij krijgen een uitnodiging van ons en hebben Savour Pro zodra ze inloggen of zich aanmelden met dat adres.`,
      { confirmLabel: "Collega's toevoegen" }
    )
  )
    openTeamNav();
}

// Eén keer per organisatie: een nieuw lid laten weten dat die Pro heeft via de organisatie.
async function greetTeamMember() {
  const t = savourPlan.team;
  if (demoMode || savourPlan.source !== 'team_member' || !t?.id) return;
  const key = `savour_team_welcome_${t.id}`;
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, '1');
  } catch {
    return;
  }
  await askConfirm(
    `Welkom bij het team van ${t.name}\n\nJe hebt Savour Pro via je team: onbeperkt recepten, keukenteams en AI voor handgeschreven kladjes. Je hoeft niets te betalen; dat regelt je team.`,
    { confirmLabel: 'Aan de slag' }
  );
}

// Betaald (eigen abonnement of team-eigenaar): direct naar "Abonnement beheren" bij Stripe. Cadeau of plek in
// andermans team: niets te beheren, dus de abonnementsinfo in Instellingen.
function openProNav() {
  if (!hasOwnPro()) return go('pro');
  if (savourPlan.hasCustomer && ['subscription', 'team_owner'].includes(savourPlan.source)) return openProPortal();
  settingsTab = 'plan';
  go('settings');
  showSettingsTab('plan');
}

// De server (api/admin.js, ADMIN_EMAILS) beslist of iemand beheerder is; de knop is alleen een snelkoppeling.
function setAdminLink(show) {
  if (adminLinkVisible === show) return;
  adminLinkVisible = show;
  renderLanguageSwitches();
  // De beheerder ziet foodcost als testversie (foodcostTestOn): het menu en het open scherm opnieuw tekenen.
  if (currentUser) renderAppNav();
  if (document.querySelector('#appShell .view.active')?.id === 'foodcost') renderFoodcost();
}

// Beheer: knop in het menu links en, voor de telefoon, een blok onder Instellingen → Account.
// Alleen zichtbaar als de server bevestigt dat dit account beheerder is (ADMIN_EMAILS).
async function renderAdminNav() {
  const spots = [$('navAdmin'), $('settingsAdmin')].filter(Boolean);
  spots.forEach(el => (el.style.display = 'none'));
  setAdminLink(false);
  if (!currentUser || demoMode || !spots.length) return;
  try {
    // Met het bezoekers-id van dit apparaat: dan telt het niet mee in de bezoekerscijfers (api/admin.js).
    const me = await adminApi('whoami', { own_visitor: adminOwnVisitorId() });
    // Intussen uitgelogd of naar de demo? Dan geen Admin-knop meer tonen.
    if (!me.admin || demoMode || !currentUser) return;
    spots.forEach(el => (el.style.display = ''));
    setAdminLink(true);
    // Ongelezen berichten (contact en bugs): een gouden teller bij "Admin".
    const nav = $('navAdmin');
    if (nav) {
      nav.querySelector('.nav-count')?.remove();
      if (me.unread_messages)
        nav.insertAdjacentHTML(
          'beforeend',
          `<small class="nav-count nav-count-alert" title="Ongelezen berichten">${Number(me.unread_messages)}</small>`
        );
    }
  } catch {
    // Geen beheerder of server niet bereikbaar: knop blijft verborgen.
  }
}

// ---- Savour Pro in Instellingen ----

function renderPlanSettings() {
  renderProNav();
  const host = $('settingsPlan');
  if (!host) return;
  const s = savourPlan;
  const until = formatProDate(s.periodEnd);
  const ai = `<small>${s.used} van ${s.limit} AI-imports gebruikt ${aiUsagePeriod(s)}.</small>`;
  const manage = s.hasCustomer ? '<button class="btn" onclick="openProPortal()">Abonnement beheren</button>' : '';
  const more = '<button class="btn gold" onclick="openPublicInfo(\'pro\')">Bekijk Savour Pro</button>';
  let row;
  if (s.source === 'gift')
    row = `<b>Savour Pro</b><small>Savour Pro is voor jou kosteloos geactiveerd${s.periodEnd ? ` tot ${esc(until)}` : ''}.</small>${ai}`;
  else if (s.source === 'subscription')
    row = `<b>Savour Pro</b><small>${esc(s.cancelAtEnd ? `Opgezegd. Je houdt Pro tot ${until}.` : `${s.plan === 'year' ? 'Jaarabonnement' : s.plan === 'quarter' ? 'Abonnement per 3 maanden' : 'Maandabonnement'} · verlengt op ${until}`)}</small>${ai}`;
  else if (s.source === 'team_owner')
    row = `<b>Savour Pro · Zakelijk ${esc(s.team.seats)}</b><small>${esc(s.team.name)}${s.team.cancel_at_period_end ? ` · opgezegd, loopt tot ${esc(formatProDate(new Date(s.team.period_end)))}` : ''}</small>${ai}`;
  else if (s.source === 'team_member')
    row = `<b>Savour Pro</b><small>Via je team: ${esc(s.team.name)}. De eigenaar van het team beheert de plekken; je hoeft niets te betalen.</small>${ai}`;
  else if (s.source === 'trial')
    row = `<b>Savour Pro · gratis proefperiode</b><small>Tot ${esc(formatProDate(s.trialEnd))}. ${recipes.length} van ${s.recipeLimit} recepten; onbeperkt bewaren kan met Savour Pro. Daarna ga je vanzelf terug naar gratis, tenzij je zelf Pro kiest.</small>${ai}`;
  else
    row = `<b>Gratis</b><small>${recipes.length} van ${s.recipeLimit === Infinity ? '∞' : s.recipeLimit} recepten. Met Savour Pro onbeperkt recepten, je eigen keukenteams en AI-import.</small>`;
  const button = ['subscription', 'team_owner'].includes(s.source) || s.source === 'gift' ? manage : more;
  host.innerHTML = `<div class="plan-row"><div>${row}</div>${button}</div>${s.team?.owner ? renderTeamManager(s.team) : ''}`;
  renderPrintBrandSettings();
}

// Teamleden beheren: de eigenaar telt als eerste plek mee.
// In Instellingen: het team beheer je in het keukenteam (tabblad Team). Hier alleen waar het abonnement bij
// hoort, of (oud abonnement zonder keukenteam) bij welk keukenteam je het wilt koppelen.
function renderTeamManager(team) {
  // Gestopt abonnement Savour Zakelijk: niet doen alsof het nog loopt.
  if (!team.active)
    return `<div class="team-manager" id="teamManager"><h4>Je team</h4><p class="muted">Je Zakelijk ${esc(team.seats)} is gestopt. Je team heeft geen Pro meer via dit abonnement; je eigen Pro en je keukenteams blijven gewoon staan.</p><button class="btn gold" onclick="openBrigadePlans()">Savour Zakelijk opnieuw nemen</button></div>`;
  const used = teamSeatsUsed(team);
  const linked = team.team_id && findSharedMap(team.team_id);
  if (linked)
    return `<div class="team-manager" id="teamManager"><h4>Je team</h4><p class="muted">${used} van ${team.seats} plekken met Pro, in keukenteam ${esc(linked.name)}. Mensen toevoegen en Pro geven doe je in het keukenteam, op het tabblad Team.</p><button class="btn gold" onclick="openTeamNav()">Naar het team</button></div>`;
  const own = (sharedMaps || []).filter(m => isSharedMapOwner(m));
  return `<div class="team-manager" id="teamManager"><h4>Je team</h4><p class="muted">Koppel je abonnement Savour Zakelijk aan een keukenteam. Dan beheer je daar je team en geef je Pro.</p>${
    own.length
      ? own
          .map(
            m =>
              `<button class="btn" style="margin:4px 6px 0 0" onclick="linkBrigade('${escJs(m.id)}')">Koppelen aan ${esc(m.name)}</button>`
          )
          .join('')
      : '<button class="btn gold" onclick="newSharedMap()">Keukenteam maken</button>'
  }</div>`;
}

// ---- Kleine Pro-melding boven het alfabet in Alle recepten (alleen gratis en proefperiode) ----
// Wegklikken verbergt hem een week (per apparaat).

const PRO_HINT_KEY = 'savour_pro_hint_hidden';

function renderRecipeProHint() {
  const host = $('recipeProHint');
  if (!host) return;
  let hiddenAt = 0;
  try {
    hiddenAt = Number(localStorage.getItem(PRO_HINT_KEY)) || 0;
  } catch {}
  // Teameigenaar die nog niemand heeft toegevoegd: herinnering om collega's toe te voegen.
  if (savourPlan.paymentDueSince) {
    host.innerHTML = '';
    return;
  }
  const team = savourPlan.team;
  if (!demoMode && team?.owner && team.active && teamSeatsUsed(team) <= 1 && Date.now() - hiddenAt > 7 * 86400000) {
    host.innerHTML = `<div class="recipe-pro-hint"><b>Je team</b><span>1 van ${esc(team.seats)} plekken in gebruik. Voeg je collega's toe: zij krijgen een uitnodiging en hebben direct Savour Pro.</span><button class="btn small gold" onclick="openTeamNav()">Collega's toevoegen</button><button class="recipe-pro-hint-close" aria-label="Verbergen" title="Verbergen" onclick="hideRecipeProHint()">×</button></div>`;
    return;
  }
  const show = !demoMode && !savourPlan.unlimited && Date.now() - hiddenAt > 7 * 86400000;
  if (!show) {
    host.innerHTML = '';
    return;
  }
  const daysLeft = savourPlan.trialEnd ? Math.max(1, Math.ceil((savourPlan.trialEnd - Date.now()) / 86400000)) : 0;
  const title =
    savourPlan.source === 'trial'
      ? `Savour Pro · nog ${daysLeft} ${daysLeft === 1 ? 'dag' : 'dagen'} gratis`
      : 'Savour Pro';
  host.innerHTML = `<div class="recipe-pro-hint"><b>${title}</b><span>Onbeperkt recepten, AI die je kladjes en foto's leest, en keukenteams voor je team.</span><small>${recipes.length} van ${savourPlan.recipeLimit} recepten</small><button class="btn small gold" onclick="openPublicInfo('pro')">Bekijk Savour Pro</button><button class="recipe-pro-hint-close" aria-label="Verbergen" title="Verbergen" onclick="hideRecipeProHint()">×</button></div>`;
}

function hideRecipeProHint() {
  try {
    localStorage.setItem(PRO_HINT_KEY, String(Date.now()));
  } catch {}
  $('recipeProHint').innerHTML = '';
}

// ---- Melding bovenaan het importscherm ----

function renderImportPlanNotice() {
  const host = $('importPlanNotice');
  if (!host) return;
  const left = recipeRoomLeft();
  host.innerHTML = isPro()
    ? // Losse zinnen, zodat elke taal ze herkent (vertalen gaat per tekststuk).
      `<div class="import-plan is-pro"><b><span translate="no">Savour Pro</span>${savourPlan.source === 'trial' ? `&nbsp;<span aria-hidden="true">·</span>&nbsp;<span>${esc(t('proefperiode'))}</span>` : ''}</b><span><span>${esc(`${savourPlan.used} van ${savourPlan.limit} AI-imports gebruikt ${aiUsagePeriod()}.`)}</span> <span>${esc(t('Eerst leest de Savour-lezer alles, gratis. Alleen waar die twijfelt, leest de AI automatisch na: alleen dat telt mee.'))}</span>${left === Infinity ? '' : ` <span>${esc(`In de proefperiode bewaar je tot ${savourPlan.recipeLimit} recepten (nog ${left}).`)}</span>`}</span></div>`
    : `<div class="import-plan"><b>Je importeert met de Savour-lezer</b><span>Word, PDF en tekst lees je gratis in${left === Infinity ? '' : ` (nog ${left} van ${savourPlan.recipeLimit} recepten in je gratis account)`}. Foto's, handgeschreven en gescande recepten leest de AI: alleen in Savour Pro.</span><button class="btn small gold" onclick="openPublicInfo('pro')">Bekijk Savour Pro</button></div>`;
  document.querySelectorAll('[data-pro-only]').forEach(el => el.classList.toggle('is-locked', !isPro()));
}

// Melding wanneer een gratis gebruiker iets kiest dat alleen met Pro kan.
async function askForPro(what) {
  if (
    await askConfirm(
      `${what} lezen gaat met AI\n\nDat is onderdeel van Savour Pro (vanaf ${PRO_PRICES.month} per maand). Met de gratis Savour-lezer importeer je Word, PDF en tekst.`,
      {
        confirmLabel: 'Bekijk Savour Pro'
      }
    )
  )
    openPublicInfo('pro');
}

async function askForProSharedMap() {
  if (
    await askConfirm(
      `Een keukenteam maken is Savour Pro\n\nMet Pro maak je keukenteams en nodig je je team uit (vanaf ${PRO_PRICES.month} per maand). Lid zijn van het keukenteam van een ander blijft gratis.`,
      { confirmLabel: 'Bekijk Savour Pro' }
    )
  )
    openPublicInfo('pro');
}
