// Voedingsplan (versie 1, 7 dec 2026). Vrije dagen = zo, ma, di (kinderen, wandelen, geen training).
// Werkdagen = wo t/m za (sporten, op het werk eten wat de pot schaft).

const FOOD_TIMES = [
  ['8.30', 'Opstaan', 'Groot glas water'],
  ['9.45', 'Ontbijt', ''],
  ['12.30', 'Lunch', ''],
  ['15.30', 'Tussendoortje', ''],
  ['18.00', 'Avondeten', ''],
  ['20.30', 'Avondsnack', 'Daarna is de keuken dicht: alleen water, thee of light'],
];

// Index = dag van de week (0 zondag, 1 maandag, 2 dinsdag). Volgorde: ontbijt, lunch, 15.30, 18.00, 20.30.
const FOOD_MENU = {
  0: [
    'Brinta met melk en een banaan',
    '2 volkoren boterhammen met kipfilet en komkommer + een kom tomatensoep',
    'Appel + 20 g ongezouten noten',
    'Kip-roerbak met wokgroente en zilvervliesrijst',
    'Thee + 2 blokjes pure chocolade',
  ],
  1: [
    '250 g magere kwark of skyr + 30 g havermout + blauwe bessen',
    'Volkoren wrap met tonijn (op water), sla, mais en light yoghurtdressing',
    'Bakje skyr of kwark met kaneel',
    'Zalm of kabeljauw uit de oven + krieltjes + broccoli',
    'Zelfgepofte popcorn, 1 kom, zonder boter',
  ],
  2: [
    '2 volkoren boterhammen + 2 eieren + tomaat',
    'Omelet van 3 eieren met paprika, ui en spinazie + 1 volkoren boterham',
    'Snoeptomaatjes + worteltjes + 2 plakjes 30+ kaas',
    'Volkoren pasta met mager rundergehakt, tomatensaus, courgette en paprika',
    'Thee + 2 blokjes pure chocolade',
  ],
};

const FOOD_BASICS = [
  '3 maaltijden + 2 geplande tussendoortjes, ongeveer elke 3 uur. Dan krijg je geen razende honger.',
  'Bij elke maaltijd eiwit en groente: dat vult het langst.',
  'Bordregel: half groente, kwart eiwit (vlees, vis, ei, kwark), kwart koolhydraten (rijst, pasta, aardappel, brood).',
  'Drinken: water, thee, koffie of light. Frisdrank, sap en alcohol zijn extra’s.',
  '80/20: houd je 80% van de tijd aan het plan, dan val je af. Perfect hoeft niet.',
];

const FOOD_PORTIONS = [
  'Rijst of pasta: 75 g droog',
  'Krieltjes: ± 250 g',
  'Vlees of vis: 125 tot 150 g',
  'Groente: minstens 250 g',
  'Nog honger? Neem extra groente.',
];

const FOOD_WORK = [
  'Ontbijt thuis: Brinta met melk en een banaan.',
  'Op het werk de bordregel: half groente, kwart eiwit, kwart koolhydraten.',
  'Eén keer opscheppen, dan 10 minuten wachten. Vaak is de honger dan weg.',
  'Saus apart. Gefrituurd: neem een kleinere portie.',
  'Water drinken. Maximaal één traktatie per dag.',
  'Neem een appel of bakje kwark mee voor de middag.',
  'Na de training heb je eiwit nodig: zorg dat de werkmaaltijd vlees, vis, ei of kwark heeft.',
];

const FOOD_SNACK = [
  ['Niet in huis', 'Wat er niet is, eet je niet. Koop alleen wat op de lijst staat.'],
  ['Gezond vooraan', 'Fruit en kwark vooraan in de koelkast, de rest uit het zicht.'],
  ['Niet overslaan', 'Sla geen maaltijd over: dan komt de honger later dubbel terug.'],
  ['10-minutenregel', 'Trek? Drink water of thee, doe 10 minuten iets anders. Nog steeds trek? Pak iets van de vrije lijst: komkommer, worteltjes, snoeptomaatjes, augurk.'],
  ['HALT-check', 'Heb ik Honger, of ben ik Angry (boos), Lonely (alleen) of Tired (moe)? Dan helpt eten niet echt. Wees mild voor jezelf.'],
  ['Naar buiten', 'Plan na de lunch één ding buiten met de kinderen. Het wandeluur telt ook als afleiding.'],
  ['Aan tafel', 'Eet aan tafel, zonder telefoon of tv. Dan merk je dat je vol zit.'],
  ['Ging het mis?', 'Geen schuld en niet compenseren door minder te eten. Schrijf kort op wat er gebeurde en pak de volgende maaltijd gewoon weer op. Eetbuien vaak, of voel je je langere tijd somber? Bespreek het met de huisarts.'],
];

const FOOD_HOLIDAYS = [
  'Kerst (vr 25 en za 26 dec) en oudjaar (do 31 dec): ontbijt en lunch gewoon eten, niet "sparen".',
  'Eén bord hapjes, daarna stoppen.',
  'Eerst groente en vlees. Tweede keer opscheppen? Alleen groente.',
  'Alcohol: om en om met water, en spreek vooraf een maximum af.',
  'Oliebollen: 1 of 2.',
  'Restjes weggeven of invriezen. Zondag 27 dec weer gewoon volgens het schema.',
  'Trainingen gewoon doorlaten gaan.',
];

const FOOD_SHOP = [
  ['Groente en fruit', ['3 bananen', '3 appels', 'Blauwe bessen', 'Wokgroente', 'Komkommer', '2 tomaten', 'Snoeptomaatjes', 'Worteltjes', "2 paprika's", 'Courgette', 'Ui', 'Spinazie', 'Sla', 'Broccoli']],
  ['Eiwit', ['6 eieren', 'Kipfilet (beleg)', '300 g kipfilet stukjes', 'Zalm of kabeljauw ± 150 g', '150 g mager rundergehakt', 'Tonijn op water', '2 bakken magere kwark of skyr (500 g)', '30+ kaas plakjes']],
  ['Brood, granen en voorraad', ['Volkoren brood', 'Volkoren wraps', 'Zilvervliesrijst', 'Volkoren pasta', 'Krieltjes', 'Havermout', 'Brinta', 'Halfvolle melk', 'Popcornmaïs', 'Ongezouten noten', 'Pure chocolade 70%+', 'Tomatensoep', 'Tomatensaus zonder suiker', 'Light yoghurtdressing', 'Mais (blik)', 'Kaneel', 'Thee']],
];

const FOOD_OPEN = [
  'Je lengte, gewicht en streefgewicht (dan kan het plan preciezer).',
  'Wat je niet lust of niet mag eten.',
  'Hoe graag en hoe goed je kookt.',
  'Wanneer je het meest snaait.',
  'Hoeveel alcohol je drinkt.',
  'Wat voor eten er op je werk is, en hoe laat.',
  'Of je werkt met Kerst en op 1 januari.',
];

let foodDay = null;

function isFreeDay(d = new Date()) {
  return [0, 1, 2].includes(d.getDay());
}

// Welk moment is nu of het eerstvolgende (index in FOOD_TIMES)?
function foodNowIndex(d = new Date()) {
  const m = d.getHours() * 60 + d.getMinutes();
  const mins = FOOD_TIMES.map(([t]) => {
    const [h, mm] = t.split('.').map(Number);
    return h * 60 + mm;
  });
  for (let i = mins.length - 1; i >= 0; i--) if (m >= mins[i] - 30) return i;
  return 0;
}

function foodChecks(k) {
  S.meals = S.meals || {};
  return S.meals[k] || [];
}

function toggleMeal(i) {
  const k = dkey();
  const arr = foodChecks(k);
  S.meals[k] = arr.includes(i) ? arr.filter(x => x !== i) : [...arr, i];
  const keys = Object.keys(S.meals).sort();
  while (keys.length > 60) delete S.meals[keys.shift()];
  save();
  render();
}

function dayMenuList(day, interactive) {
  const menu = FOOD_MENU[day];
  const k = dkey();
  const checked = interactive ? foodChecks(k) : [];
  const now = interactive ? foodNowIndex() : -1;
  let html = '<ul class="checks meals">';
  FOOD_TIMES.forEach(([t, name, note], i) => {
    const what = i === 0 ? note : menu[i - 1] + (note ? `<br><span class="muted small">${note}</span>` : '');
    const cls = [checked.includes(i) ? 'on' : '', i === now && !checked.includes(i) ? 'now' : ''].join(' ');
    html += interactive
      ? `<li class="${cls}" onclick="toggleMeal(${i})"><span class="box"></span><b>${t}</b><span><span class="mname">${name}</span><br>${what}</span></li>`
      : `<li class="static"><b>${t}</b><span><span class="mname">${name}</span><br>${what}</span></li>`;
  });
  return html + '</ul>';
}

// Kaartje op het Vandaag-scherm
function foodTodayCard() {
  const now = new Date();
  if (isFreeDay(now)) {
    const i = foodNowIndex(now);
    const checked = foodChecks(dkey(now));
    const [t, name] = FOOD_TIMES[i];
    const what = i === 0 ? FOOD_TIMES[0][2] : FOOD_MENU[now.getDay()][i - 1];
    return `<section class="card"><p class="kicker">Eten vandaag · ${DAYNAMES[now.getDay()]}</p>
      <h3>${t} ${name}</h3><p>${esc(what)}</p>
      <p class="muted small">${checked.length}/${FOOD_TIMES.length} momenten afgevinkt. Na 20.30 is de keuken dicht.</p>
      <button class="btn ghost" onclick="go('food')">🍽️ Hele dagmenu en boodschappenlijst</button></section>`;
  }
  return `<section class="card"><p class="kicker">Eten vandaag · werkdag</p>
    <p>Ontbijt: Brinta met melk en een banaan. Op het werk: half groente, kwart eiwit, kwart koolhydraten. Eén keer opscheppen.</p>
    <button class="btn ghost" onclick="go('food')">🍽️ Voedingsplan</button></section>`;
}

function toggleShop(g, i) {
  const item = FOOD_SHOP[g][1][i];
  S.shop = S.shop || {};
  if (S.shop[item]) delete S.shop[item];
  else S.shop[item] = 1;
  save();
  render();
}
function clearShop() {
  S.shop = {};
  save();
  render();
  toast('Lijst weer leeg, klaar voor de volgende boodschappen');
}
function pickFoodDay(d) {
  foodDay = d;
  render();
}

function viewFood() {
  const now = new Date();
  const free = isFreeDay(now);
  if (foodDay === null) foodDay = free ? now.getDay() : 0;
  let html = `<header class="top"><p class="muted">Voedingsplan</p><h1>Eten</h1>
    <p class="pill">Doel: ± 0,5 kg per week, geen crashdieet</p></header>`;

  // Vandaag
  if (free) {
    html += `<section class="card hero"><p class="kicker">Vandaag · ${DAYNAMES[now.getDay()]} met de kinderen</p>
      <p class="muted small">Tik een moment aan als je het gegeten hebt.</p>${dayMenuList(now.getDay(), true)}</section>`;
  } else {
    html += `<section class="card hero"><p class="kicker">Vandaag · werkdag</p><h2>Eten op je werk</h2>
      <ul class="plain">${FOOD_WORK.map(t => `<li>${t}</li>`).join('')}</ul></section>`;
  }

  // Menu zo/ma/di
  html += `<section class="card"><p class="kicker">Menu vrije dagen</p><h3>Zondag, maandag, dinsdag</h3>
    <p class="muted small">Op deze dagen is snaaien het lastigst. Daarom staat alles vast: je hoeft niet na te denken.</p>
    <div class="seg">${[0, 1, 2].map(d => `<button class="${foodDay === d ? 'on' : ''}" onclick="pickFoodDay(${d})">${DAYNAMES[d]}</button>`).join('')}</div>
    ${dayMenuList(foodDay, false)}</section>`;

  if (free) {
    html += `<section class="card"><p class="kicker">Werkdagen (wo t/m za)</p>
      <ul class="plain">${FOOD_WORK.map(t => `<li>${t}</li>`).join('')}</ul></section>`;
  }

  // Boodschappen
  S.shop = S.shop || {};
  const all = FOOD_SHOP.flatMap(([, items]) => items);
  const have = all.filter(x => S.shop[x]).length;
  html += `<section class="card"><p class="kicker">Boodschappenlijst</p><h3>${have}/${all.length} in het mandje</h3>
    <p class="muted small">Boodschappen doen op zaterdag na het werk of zondagochtend. Alleen wat op de lijst staat.</p>`;
  FOOD_SHOP.forEach(([group, items], g) => {
    html += `<p class="sub">${group}</p><ul class="checks shop">`;
    items.forEach((x, i) => {
      html += `<li class="${S.shop[x] ? 'on' : ''}" onclick="toggleShop(${g},${i})"><span class="box"></span>${esc(x)}</li>`;
    });
    html += '</ul>';
  });
  html += `<button class="btn ghost" onclick="clearShop()">Nieuwe week: lijst leegmaken</button></section>`;

  html += `<section class="card"><p class="kicker">Uitgangspunten</p><ul class="plain">${FOOD_BASICS.map(t => `<li>${t}</li>`).join('')}</ul>
    <p class="sub">Porties</p><ul class="plain">${FOOD_PORTIONS.map(t => `<li>${t}</li>`).join('')}</ul></section>`;

  html += `<section class="card"><p class="kicker">Trek? Zo voorkom je snaaien</p><ul class="plain">${FOOD_SNACK.map(([h, t]) => `<li><b>${h}.</b> ${t}</li>`).join('')}</ul></section>`;

  html += `<section class="card"><p class="kicker">Feestdagen</p><ul class="plain">${FOOD_HOLIDAYS.map(t => `<li>${t}</li>`).join('')}</ul></section>`;

  html += `<section class="card"><p class="kicker">Nog niet bekend</p><p class="small">Het plan rekent nog niet met calorieën. Laat het weten als je dit wilt invullen, dan maak ik het preciezer:</p>
    <ul class="plain small">${FOOD_OPEN.map(t => `<li>${t}</li>`).join('')}</ul></section>`;
  return html;
}
