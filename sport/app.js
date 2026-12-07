// Sport-app voor Jop: schema, training met timers, voortgang en wekker. Alles blijft op dit apparaat (localStorage).

const KEY = 'sport-v1';
const DAYNAMES = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
const DAYSHORT = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
const MONTHS = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];

const DEFAULTS = {
  start: '2026-12-09',
  days: { ...DEFAULT_DAYS },
  levels: {},
  log: [],
  weights: [],
  schema: 2,
  walkMin: 60,
  lifts: {},
  routine: {},
  alarmOn: true,
  alarmTimes: { 0: '08:30', 1: '08:30', 2: '08:30', 3: '08:30', 4: '08:30', 5: '08:30', 6: '08:30' },
  sunriseMin: 20,
  preMin: 4,
  preSound: true,
  mission: true,
  snooze: false,
  sleepHours: 8,
  steps: 8000,
};

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { ...structuredClone(DEFAULTS), ...s };
  } catch (e) {
    return structuredClone(DEFAULTS);
  }
}
let S = load();
// Schema 2 (7 dec): alle trainingen op wo t/m za, zo t/m di wandelen met de kinderen.
if ((S.schema || 1) < 2) {
  S.days = { ...DEFAULT_DAYS };
  S.schema = 2;
  localStorage.setItem(KEY, JSON.stringify(S));
}
function save() {
  localStorage.setItem(KEY, JSON.stringify(S));
}

const $ = sel => document.querySelector(sel);
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
function dkey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function parseKey(k) {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
}
function hhmm(d) {
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
function niceDate(d) {
  return `${DAYNAMES[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}
function weekNo(d = new Date()) {
  const days = Math.floor((parseKey(dkey(d)) - parseKey(S.start)) / 86400000);
  return days < 0 ? 0 : Math.floor(days / 7) + 1;
}
function sessionFor(d = new Date()) {
  const id = S.days[d.getDay()];
  return id ? SESSIONS[id] : null;
}
function doneOn(k) {
  return S.log.filter(l => l.date === k);
}
function level(ex) {
  return Math.min(S.levels[ex] ?? 0, EXERCISES[ex].ladder.length - 1);
}
function fmtSecs(s) {
  s = Math.max(0, Math.round(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// ---------- Gewichten en herhalingen per oefening ----------
// Dubbele progressie: eerst meer herhalingen tot de bovenkant van de range bij alle sets, dan zwaarder.
const INC = { squat: 2.5, lunge: 2.5, hinge: 2.5, slhinge: 2.5, stepup: 2.5 }; // benen: grotere stap
function kgTxt(v) {
  return String(Math.round(v * 10) / 10).replace('.', ',');
}
function range(ph, time) {
  return (time ? ph.secs : ph.reps).split('-').map(Number);
}
function lastLift(ex) {
  const arr = S.lifts[ex] || [];
  return arr[arr.length - 1] || null;
}
function setsTxt(entry, time) {
  const unit = time ? ' sec' : '';
  return entry.sets.map(x => (x.kg ? `${kgTxt(x.kg)} kg × ${x.reps}${unit}` : `${x.reps}${unit}`)).join(', ');
}
// Score om twee keer te vergelijken: met gewicht kilo × herhalingen, zonder gewicht het totaal aantal herhalingen.
function score(sets) {
  const kg = sets.some(x => x.kg > 0);
  return sets.reduce((a, x) => a + (kg ? (x.kg || 0) * x.reps : x.reps), 0);
}
function bestKg(ex) {
  return Math.max(0, ...(S.lifts[ex] || []).flatMap(x => x.sets.map(y => y.kg || 0)));
}
// Doel om vandaag te verslaan: precies wat je vorige keer deed, plus een klein beetje.
function goalTxt(ex, ph) {
  const a = advice(ex, ph);
  if (!a) return 'Eerste keer met deze variant: noteer wat je doet, dat is je startpunt.';
  if (a.kind === 'up') return a.kg > 0 ? `Doel: ${kgTxt(a.next)} kg. Nieuw gewicht = nieuwe uitdaging!` : a.text;
  if (a.kind === 'down') return a.text;
  const tot = a.last.sets.reduce((x, y) => x + y.reps, 0);
  return a.kg > 0 ? `Doel: vorige keer verslaan. ${kgTxt(a.kg)} kg en samen meer dan ${tot} herhalingen.` : `Doel: vorige keer verslaan. Samen meer dan ${tot} ${EXERCISES[ex].ladder[a.last.lv].time ? 'seconden' : 'herhalingen'}.`;
}
// Vergelijk een afgeronde oefening met de keer ervoor (zelfde variant).
function compareLast(ex, sets, lv) {
  const arr = S.lifts[ex] || [];
  const prev = [...arr].reverse().find(x => x.lv === lv);
  const kgNow = Math.max(0, ...sets.map(x => x.kg || 0));
  const record = kgNow > 0 && kgNow > bestKg(ex);
  if (!prev) return { kind: 'first', text: 'Startpunt genoteerd. Volgende keer ga je dit verslaan.', record: false };
  const a = score(prev.sets);
  const b = score(sets);
  if (record) return { kind: 'beat', text: `Nieuw record: ${kgTxt(kgNow)} kg! 🏆`, record: true };
  if (b > a) return { kind: 'beat', text: `Sterker dan vorige keer (+${kgTxt(b - a)}${sets.some(x => x.kg > 0) ? ' kg totaal' : ''}) 💪`, record: false };
  if (b === a) return { kind: 'same', text: 'Precies gelijk aan vorige keer. Volgende keer één herhaling meer!', record: false };
  return { kind: 'less', text: 'Iets minder dan vorige keer. Geeft niks: een mindere dag hoort erbij, volgende keer weer aanvallen.', record: false };
}

// Advies voor de volgende keer op basis van de vorige keer met dezelfde variant.
function advice(ex, ph) {
  const last = lastLift(ex);
  const lv = level(ex);
  const step = EXERCISES[ex].ladder[lv];
  if (!last || last.lv !== lv) return null;
  const [lo, hi] = range(ph, step.time);
  const kg = Math.max(...last.sets.map(x => x.kg || 0));
  const inc = INC[ex] || 1;
  const top = last.sets.every(x => x.reps >= hi);
  const low = last.sets.filter(x => x.reps < lo).length;
  let kind, text, next = kg;
  if (top) {
    kind = 'up';
    if (kg > 0) {
      next = kg + inc;
      text = `Pak zwaarder: ${kgTxt(next)} kg (+${kgTxt(inc)} kg). Reken op wat minder herhalingen, dat is goed.`;
    } else text = step.time ? 'Je haalt de volle tijd: kies de zwaardere variant (+) of houd een rugzak vast.' : 'Alle sets bovenin: kies de zwaardere variant (+) of neem een rugzak als gewicht.';
  } else if (low >= 2) {
    kind = 'down';
    if (kg > 0) {
      next = Math.max(0, kg - inc);
      text = `Was te zwaar: probeer ${kgTxt(next)} kg en haal minstens ${lo} per set.`;
    } else text = 'Was te zwaar: kies de makkelijkere variant (−) en haal minstens ' + lo + ' per set.';
  } else {
    kind = 'same';
    text = kg > 0 ? `Zelfde gewicht (${kgTxt(kg)} kg), probeer per set 1 herhaling meer. Bij ${hi} in alle sets: zwaarder.` : `Zelfde variant, probeer per set 1 ${step.time ? 'paar seconden' : 'herhaling'} meer.`;
  }
  return { kind, text, next, last, kg };
}

// ---------- Geluid en spraak tijdens de training ----------
function beep(freq = 880, len = 0.15, vol = 0.4) {
  if (!Wake.ctx) return;
  const c = Wake.ctx;
  const o = c.createOscillator();
  const g = c.createGain();
  o.frequency.value = freq;
  g.gain.setValueAtTime(vol, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + len);
  o.connect(g).connect(Wake.master);
  o.start();
  o.stop(c.currentTime + len + 0.02);
}
function say(text) {
  try {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'nl-NL';
    u.rate = 1.02;
    speechSynthesis.speak(u);
  } catch (e) {}
}

// ---------- Navigatie ----------
let view = 'today';
function go(v) {
  view = v;
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  render();
  window.scrollTo(0, 0);
}

function render() {
  const main = $('#main');
  if (view === 'today') main.innerHTML = viewToday();
  if (view === 'plan') main.innerHTML = viewPlan();
  if (view === 'alarm') main.innerHTML = viewAlarm();
  if (view === 'progress') main.innerHTML = viewProgress();
  if (view === 'info') main.innerHTML = viewInfo();
}

// ---------- Vandaag ----------
const ROUTINE = [
  ['8.30', 'Opstaan, gordijnen open, groot glas water'],
  ['8.35', 'Sportkleren aan (lagen al klaar)'],
  ['8.40', 'Sporten, pas daarna de telefoon'],
  ['9.25', 'Douchen en aankleden'],
  ['9.45', 'Ontbijt met eiwit (kwark, yoghurt of eieren)'],
  ['10.05', 'Lunch en snacks inpakken, fles water vullen'],
  ['10.15', '3 dingen opschrijven: hoe voel ik me, één doel vandaag'],
  ['10.20', 'Spullen pakken, naar de auto'],
];
const ROUTINE_FREE = [
  ['8.30', 'Opstaan, gordijnen open, glas water'],
  ['', 'Ontbijt met eiwit'],
  ['', 'Een uur wandelen met de kinderen'],
  ['', 'Di: boodschappen en eten voor de werkdagen plannen'],
];
function isWorkday(d) {
  return [3, 4, 5, 6].includes(d.getDay());
}

function weekStrip() {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  let html = '<div class="strip">';
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const k = dkey(d);
    const s = sessionFor(d);
    const done = doneOn(k).length > 0;
    const cls = [k === dkey(today) ? 'today' : '', done ? 'done' : '', s ? 'train' : ''].join(' ');
    html += `<div class="day ${cls}"><span>${DAYSHORT[d.getDay()]}</span><b>${done ? '✓' : s ? s.id : '·'}</b></div>`;
  }
  return html + '</div>';
}

function viewToday() {
  const now = new Date();
  const w = weekNo(now);
  const ph = phaseForWeek(w || 1);
  const s = sessionFor(now);
  const done = doneOn(dkey(now));
  const nextAl = Wake.next(S);
  const h = now.getHours();
  const hello = h < 12 ? 'Goedemorgen' : h < 18 ? 'Goedemiddag' : 'Goedenavond';
  const started = w > 0;
  const startD = parseKey(S.start);
  let html = `<header class="top"><p class="muted">${niceDate(now)}</p><h1>${hello}, Jop</h1>`;
  html += started
    ? `<p class="pill">Week ${w} · fase ${ph.id}: ${ph.name}</p></header>`
    : `<p class="pill">Start: ${niceDate(startD)}</p></header>`;

  // Training van vandaag
  html += '<section class="card hero">';
  if (done.length) {
    html += `<p class="kicker">Vandaag gedaan</p><h2>✓ ${esc(done.map(l => l.name).join(', '))}</h2>
      <p>Goed bezig. Rest van de dag: gewoon in beweging blijven, doel ${S.steps.toLocaleString('nl-NL')} stappen.</p>`;
  } else if (s) {
    const detail = `${ph.sets} sets × ${ph.reps} · ${s.exercises.length} oefeningen`;
    html += `<p class="kicker">Training van vandaag</p><h2>${s.name}</h2><p class="muted">${s.sub}</p>
      <p class="big">± ${s.minutes} min · ${detail}</p>${todayGoal(s)}
      <button class="btn primary" onclick="startWorkout('${s.id}')">Start training</button>
      <button class="btn ghost" onclick="logMinimal()">Slechte ochtend: minimale versie gedaan</button>`;
  } else {
    html += `<p class="kicker">Dag met de kinderen</p><h2>Een uur wandelen</h2>
      <p>Geen training vandaag. Wel: een uur wandelen met de kinderen. Dat telt mee voor je beweegminuten, en je spieren herstellen voor woensdag.</p>
      <button class="btn ghost" onclick="logWalk()">Wandeling gedaan</button>
      <button class="btn link" onclick="pickWorkout()">Toch een training doen</button>`;
  }
  html += '</section>';

  html += `<section class="card">${weekStrip()}</section>`;

  // Wekker
  html += '<section class="card">';
  if (nextAl) {
    const bed = new Date(nextAl.getTime() - (S.sleepHours * 60 + 15) * 60000);
    html += `<p class="kicker">Wekker</p><h3>${DAYNAMES[nextAl.getDay()]} ${hhmm(nextAl)}</h3>
      <p class="muted">Lichtwekker begint om ${hhmm(new Date(nextAl - S.sunriseMin * 60000))}. Voor ${S.sleepHours} uur slaap: in bed om ${hhmm(bed)}.</p>
      <button class="btn primary" onclick="startNight()">🌙 Welterusten: nachtkastje-modus</button>`;
  } else {
    html += '<p class="kicker">Wekker</p><p>De wekker staat uit.</p><button class="btn ghost" onclick="go(\'alarm\')">Wekker instellen</button>';
  }
  html += '</section>';

  // Ochtendroutine
  const k = dkey(now);
  const list = isWorkday(now) ? ROUTINE : ROUTINE_FREE;
  const checked = S.routine[k] || [];
  html += `<section class="card"><p class="kicker">Ochtendroutine ${isWorkday(now) ? 'werkdag' : 'dag met de kinderen'}</p><ul class="checks">`;
  list.forEach(([t, txt], i) => {
    html += `<li class="${checked.includes(i) ? 'on' : ''}" onclick="toggleRoutine(${i})"><span class="box"></span><b>${t}</b> ${txt}</li>`;
  });
  html += '</ul>';
  html += `<p class="muted small">${checked.length}/${list.length} gedaan. ${MINIMUM.text}</p></section>`;
  return html;
}

function todayGoal(s) {
  const prev = [...S.log].reverse().find(l => l.session === s.id && l.beat);
  const lines = s.exercises
    .map(ex => {
      const a = advice(ex, phaseForWeek(Math.max(weekNo(), 1)));
      if (!a) return '';
      const step = EXERCISES[ex].ladder[level(ex)];
      return `<li>${esc(step.n)}: ${a.kind === 'up' && a.kg > 0 ? `<b>${kgTxt(a.next)} kg</b>` : a.kind === 'up' ? '<b>zwaardere variant</b>' : `meer dan ${esc(setsTxt(a.last, step.time))}`}</li>`;
    })
    .join('');
  return `<div class="advbox up"><p><b>🎯 Doel: sterker dan vorige keer</b>${prev ? ` <span class="muted small">(vorige ${s.name}: ${prev.beat.beat}/${prev.beat.of} verbeterd)</span>` : ''}</p>${lines ? `<ul class="plain small">${lines}</ul>` : '<p class="small muted">Eerste keer: wat je vandaag doet is je startpunt.</p>'}</div>`;
}

function toggleRoutine(i) {
  const k = dkey();
  const arr = S.routine[k] || [];
  S.routine[k] = arr.includes(i) ? arr.filter(x => x !== i) : [...arr, i];
  // Alleen de laatste 60 dagen bewaren
  const keys = Object.keys(S.routine).sort();
  while (keys.length > 60) delete S.routine[keys.shift()];
  save();
  render();
}

function addLog(entry) {
  S.log.push({ date: dkey(), time: hhmm(new Date()), ...entry });
  save();
}
function logMinimal() {
  const s = sessionFor();
  addLog({ session: s ? s.id : 'M', name: 'Minimale versie', min: 10, rpe: 4, minimal: true });
  toast('Genoteerd. Dat telt. Volgende keer weer het hele schema.');
  render();
}
function logWalk() {
  sheet(`<h2>Hoe lang heb je gewandeld?</h2><div class="three">${[30, 45, 60, 90]
    .map(m => `<button class="btn ghost" onclick="closeSheet();saveWalk(${m})">${m} min</button>`)
    .join('')}</div><button class="btn link" onclick="closeSheet()">Annuleren</button>`);
}
function saveWalk(m) {
  addLog({ session: 'W', name: 'Wandeling', min: m, rpe: 3 });
  toast('Wandeling genoteerd.');
  render();
}
function pickWorkout() {
  const opts = Object.values(SESSIONS)
    .map(s => `<button class="btn ghost" onclick="closeSheet();startWorkout('${s.id}')">${s.name} <span class="muted">· ${s.sub}</span></button>`)
    .join('');
  sheet(`<h2>Welke training?</h2>${opts}<button class="btn link" onclick="closeSheet()">Annuleren</button>`);
}

// ---------- Schema ----------
function exerciseLine(ex, ph) {
  const e = EXERCISES[ex];
  const lv = level(ex);
  const step = e.ladder[lv];
  const amount = step.time ? `${ph.secs} sec` : `${ph.reps}`;
  return `<li><div><b>${esc(step.n)}</b><span class="muted"> · ${ph.sets} × ${amount}</span>
    <p class="small muted">${esc(step.t)}</p>${adviceLine(ex, ph)}</div>
    <div class="lv"><button onclick="setLevel('${ex}',-1)" aria-label="Makkelijker">−</button><span>${lv + 1}/${e.ladder.length}</span><button onclick="setLevel('${ex}',1)" aria-label="Zwaarder">+</button></div></li>`;
}
function adviceLine(ex, ph) {
  const a = advice(ex, ph);
  if (!a) return '';
  return `<p class="small adv ${a.kind}">Laatst: ${esc(setsTxt(a.last, EXERCISES[ex].ladder[a.last.lv].time))} → ${esc(a.text)}</p>`;
}
function setLevel(ex, d) {
  S.levels[ex] = Math.max(0, Math.min(EXERCISES[ex].ladder.length - 1, level(ex) + d));
  save();
  render();
}

function viewPlan() {
  const w = Math.max(weekNo(), 1);
  const ph = phaseForWeek(w);
  let html = `<header class="top"><h1>Schema</h1><p class="muted">4 trainingen per week · thuis en buiten · zonder sportschool</p></header>`;
  html += `<section class="card"><p class="kicker">Nu: week ${Math.min(w, 8)} · fase ${ph.id} ${ph.name}</p><p>${ph.goal}</p>
    <p class="small muted">Sets: ${ph.sets} · herhalingen: ${ph.reps} · rust: ${ph.rest} sec · zwaarte: ${ph.rpe}</p>
    <div class="phases">${PHASES.map(p => `<div class="${p.id === ph.id ? 'on' : ''}"><b>${p.name}</b><span>week ${p.weeks[0]}-${p.weeks[p.weeks.length - 1]}</span></div>`).join('')}</div></section>`;

  // Weekindeling
  html += '<section class="card"><p class="kicker">Jouw week</p><ul class="weekplan">';
  [3, 4, 5, 6, 0, 1, 2].forEach(d => {
    const id = S.days[d];
    html += `<li><span>${DAYNAMES[d]}</span><select onchange="setDay(${d},this.value)">
      <option value="">Wandelen / rust</option>
      ${Object.values(SESSIONS).map(s => `<option value="${s.id}" ${id === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}
    </select></li>`;
  });
  html += `</ul><p class="small muted">Om en om onder- en bovenlichaam, zodat elke spiergroep 48 uur herstelt. Zondag t/m dinsdag: een uur wandelen met de kinderen, dat telt mee.</p></section>`;

  // Trainingen
  Object.values(SESSIONS).forEach(s => {
    html += `<section class="card"><p class="kicker">${s.id} · ± ${s.minutes} min</p><h3>${s.name}</h3><p class="muted">${s.sub}</p>`;
    html += `<p class="small muted">Warming-up 5 min · daarna:</p><ul class="exlist">${s.exercises.map(ex => exerciseLine(ex, ph)).join('')}</ul>`;
    if (s.cardioBlock) html += `<p class="small"><b>Conditie:</b> ${CARDIO[Math.min(w, 8)].label}. Hard = nog maar een paar woorden kunnen zeggen.</p>`;
    else if (ph.finisher) html += `<p class="small"><b>Finisher:</b> ${ph.finisherRounds || FINISHER.rounds} × ${FINISHER.label}. ${FINISHER.options}</p>`;
    html += `<button class="btn ghost" onclick="startWorkout('${s.id}')">Start ${s.name}</button></section>`;
  });

  html += `<section class="card"><p class="kicker">Zo word je sterker</p>
    <p>Met − en + kies je de variant. Haal je bij alle sets de bovenkant van de herhalingen en had je nog 2 tot 3 over? Dan volgende keer een trede zwaarder (+). Lukt de onderkant niet? Een trede terug (−). Zo blijft het precies zwaar genoeg.</p>
    <label class="row">Startdatum week 1 <input type="date" value="${S.start}" onchange="S.start=this.value;save();render()"></label></section>`;
  return html;
}
function setDay(d, v) {
  if (v) S.days[d] = v;
  else delete S.days[d];
  save();
}

// ---------- Training (speler) ----------
let W = null; // lopende training
function startWorkout(id) {
  Wake.unlockAudio().catch(() => {});
  Wake.requestLock();
  const s = SESSIONS[id];
  const w = Math.max(weekNo(), 1);
  const ph = phaseForWeek(w);
  const steps = [];
  {
    steps.push({ type: 'warmup' });
    s.exercises.forEach(ex => steps.push({ type: 'ex', ex, sets: [] }));
    if (s.cardioBlock) {
      const c = CARDIO[Math.min(w, 8)];
      const segs = [];
      for (let i = 0; i < c.rounds; i++) {
        segs.push({ name: `${c.workName} (${i + 1}/${c.rounds})`, secs: c.work, hard: true });
        segs.push({ name: 'Rustig', secs: c.rest });
      }
      segs.pop();
      steps.push({ type: 'timer', title: 'Conditie: ' + c.label, note: 'Binnen: traplopen, knieheffen of jumping jacks. Buiten: joggen of sprintjes bergop.', segs });
    } else if (ph.finisher) {
      const segs = [];
      const fr = ph.finisherRounds || FINISHER.rounds;
      for (let i = 0; i < fr; i++) {
        segs.push({ name: `Hard (${i + 1}/${fr})`, secs: FINISHER.work, hard: true });
        segs.push({ name: 'Rustig', secs: FINISHER.rest });
      }
      segs.pop();
      steps.push({ type: 'timer', title: `Finisher: ${fr} × ${FINISHER.label}`, note: FINISHER.options, segs, optional: true });
    }
  }
  steps.push({ type: 'finish' });
  W = { s, ph, w, steps, i: 0, t0: Date.now(), rest: null };
  $('#player').classList.add('open');
  document.body.classList.add('noscroll');
  drawStep();
}

function closeWorkout() {
  stopTimer();
  W = null;
  $('#player').classList.remove('open');
  document.body.classList.remove('noscroll');
  if (Wake.lock && Wake.state === 'off') Wake.lock.release().catch(() => {});
  render();
}
function askClose() {
  sheet(`<h2>Training stoppen?</h2><p>Je voortgang van deze training wordt niet bewaard.</p>
    <button class="btn primary" onclick="closeSheet()">Doorgaan met trainen</button>
    <button class="btn ghost" onclick="closeSheet();closeWorkout()">Stoppen</button>`);
}

function nextStep() {
  stopTimer();
  W.i++;
  drawStep();
}

function drawStep() {
  const st = W.steps[W.i];
  const total = W.steps.length;
  let html = `<div class="phead"><button class="x" onclick="askClose()" aria-label="Stoppen">✕</button>
    <span>${W.s.name} · stap ${W.i + 1}/${total}</span></div><div class="pbar"><i style="width:${(W.i / (total - 1)) * 100}%"></i></div><div class="pbody">`;
  if (st.type === 'warmup') {
    html += `<p class="kicker">Warming-up · 5 min</p><h2>Rustig opwarmen</h2><ul class="plain">${WARMUP.map(x => `<li>${x}</li>`).join('')}</ul>
      <button class="btn primary" onclick="nextStep()">Klaar, eerste oefening</button>`;
  } else if (st.type === 'ex') {
    const e = EXERCISES[st.ex];
    const lv = level(st.ex);
    const step = e.ladder[lv];
    const unit = step.time ? 'sec' : 'herhalingen';
    const amount = step.time ? `${W.ph.secs} sec` : `${W.ph.reps} herhalingen`;
    const a = advice(st.ex, W.ph);
    const done = st.sets.length;
    html += `<p class="kicker">${e.name} · trede ${lv + 1}/${e.ladder.length}</p><h2>${esc(step.n)}</h2><p>${esc(step.t)}</p>
      <p class="big">${W.ph.sets} sets × ${amount}</p><p class="small muted">${W.ph.rpe}</p>`;
    if (done < W.ph.sets) html += `<div class="advbox ${a ? a.kind : 'same'}">${a ? `<p class="small muted">Vorige keer: ${esc(setsTxt(a.last, step.time))}</p>` : ''}<p><b>🎯 ${esc(goalTxt(st.ex, W.ph))}</b></p></div>`;
    html += `<ul class="setlist">${Array.from({ length: W.ph.sets }, (_, i) => {
      const x = st.sets[i];
      return `<li class="${x ? 'on' : ''}"><span>${i + 1}</span>${x ? (x.kg ? `${kgTxt(x.kg)} kg × ${x.reps} ${unit}` : `${x.reps} ${unit}`) : ''}</li>`;
    }).join('')}</ul>`;
    if (W.rest) {
      html += `<div class="rest"><p>Rust</p><b id="restT">${fmtSecs(W.rest.left)}</b><button class="btn link" onclick="skipRest()">Rust overslaan</button></div>`;
    } else if (done < W.ph.sets) {
      const prev = st.sets[done - 1];
      const kgVal = prev ? prev.kg : a && a.next ? a.next : '';
      if (step.time) html += `<button class="btn ghost" onclick="holdTimer()">⏱ Tijd starten</button>`;
      html += `<div class="inputs"><label>Gewicht (kg)<input id="inKg" type="number" step="0.5" min="0" inputmode="decimal" placeholder="geen" value="${kgVal ? String(kgVal) : ''}"></label>
        <label>${step.time ? 'Seconden' : 'Herhalingen'}<input id="inReps" type="number" min="0" inputmode="numeric" placeholder="${range(W.ph, step.time).join('-')}" value="${prev ? prev.reps : ''}"></label></div>
        <p class="small muted">Gewicht leeg laten = zonder extra gewicht. Rugzak? Weeg hem één keer op de weegschaal.</p>
        <button class="btn primary" onclick="setDone()">Set ${done + 1} opslaan</button>`;
    } else {
      const now = advice(st.ex, W.ph);
      const r = st.result || {};
      html += `<div class="result ${r.kind}"><b>${esc(r.text || '')}</b></div>
        <div class="advbox ${now ? now.kind : ''}"><p class="kicker">Volgende keer</p><p><b>${now ? esc(now.text) : ''}</b></p></div>
        <button class="btn primary" onclick="nextStep()">Volgende oefening</button>`;
    }
    html += `<div class="lvrow"><button class="btn link" onclick="setLevel('${st.ex}',-1);drawStep()">− makkelijkere variant</button><button class="btn link" onclick="setLevel('${st.ex}',1);drawStep()">zwaardere variant +</button></div>`;
  } else if (st.type === 'timer') {
    if (!st.started) {
      html += `<p class="kicker">${st.optional ? 'Optioneel' : 'Intervallen'}</p><h2>${esc(st.title)}</h2>${st.note ? `<p>${esc(st.note)}</p>` : ''}
        <p class="muted">Totaal ${fmtSecs(st.segs.reduce((a, b) => a + b.secs, 0))} min. De app piept en zegt wanneer je wisselt; je mag het scherm uit je hand leggen.</p>
        <button class="btn primary" onclick="runTimer()">Start timer</button>
        ${st.optional ? '<button class="btn ghost" onclick="nextStep()">Overslaan</button>' : ''}`;
    } else {
      const seg = st.segs[st.k];
      const nxt = st.segs[st.k + 1];
      html += `<div class="timer ${seg.hard ? 'hard' : ''}"><p>${esc(seg.name)}</p><b id="tT">${fmtSecs(st.left)}</b>
        <p class="muted">${nxt ? 'Hierna: ' + esc(nxt.name) : 'Laatste stuk'}</p></div>
        <div class="three"><button class="btn ghost" onclick="pauseTimer()">${st.paused ? 'Verder' : 'Pauze'}</button>
        <button class="btn ghost" onclick="skipSeg()">Volgende ›</button></div>`;
    }
  } else if (st.type === 'finish') {
    const mins = Math.max(1, Math.round((Date.now() - W.t0) / 60000));
    const exs = W.steps.filter(x => x.type === 'ex' && x.result);
    const beat = exs.filter(x => x.result.kind === 'beat').length;
    const recs = exs.filter(x => x.result.record).length;
    W.beat = exs.some(x => x.result.kind !== 'first') ? { beat, of: exs.filter(x => x.result.kind !== 'first').length, recs } : null;
    let sum = '';
    if (exs.length && exs.every(x => x.result.kind === 'first')) sum = 'Je startpunt staat erin. Vanaf de volgende keer ga je jezelf verslaan.';
    else if (exs.length) sum = `Sterker dan vorige keer bij <b>${beat} van ${exs.filter(x => x.result.kind !== 'first').length}</b> oefeningen${recs ? ` en ${recs} ${recs === 1 ? 'nieuw record' : 'nieuwe records'} 🏆` : ''}. ${beat >= exs.length / 2 ? 'Zo word je elke week sterker!' : 'Volgende keer pak je er meer.'}`;
    html += `<p class="kicker">Klaar!</p><h2>Training gedaan 💪</h2>${sum ? `<div class="result beat"><b>${sum}</b></div>` : ''}<p>${mins} ${mins === 1 ? 'minuut' : 'minuten'}. Hoe zwaar was het in totaal?</p>
      <input type="range" min="1" max="10" value="7" id="rpe" oninput="$('#rpeV').textContent=this.value"><p class="center">Zwaarte <b id="rpeV">7</b>/10</p>
      <textarea id="note" placeholder="Notitie (optioneel): hoe voelde je je?"></textarea>
      <button class="btn primary" onclick="finishWorkout(${mins})">Opslaan</button>
      <p class="small muted">${COOLDOWN}</p>`;
  }
  html += '</div>';
  $('#player').innerHTML = html;
}

function setDone() {
  const st = W.steps[W.i];
  const reps = parseInt($('#inReps').value, 10);
  const kg = parseFloat(String($('#inKg').value || '0').replace(',', '.')) || 0;
  if (!(reps > 0)) {
    $('#inReps').classList.add('shake');
    setTimeout(() => $('#inReps')?.classList.remove('shake'), 400);
    return toast('Vul in hoeveel je er deed.');
  }
  st.sets.push({ kg: Math.max(0, kg), reps });
  beep(660, 0.1, 0.3);
  if (st.sets.length >= W.ph.sets) {
    // Oefening klaar: vergelijken met vorige keer, dan bewaren voor het advies van de volgende keer
    st.result = compareLast(st.ex, st.sets, level(st.ex));
    if (st.result.kind === 'beat') {
      beep(784, 0.15, 0.4);
      setTimeout(() => beep(1046, 0.3, 0.4), 160);
      if (navigator.vibrate) navigator.vibrate([80, 60, 80]);
    }
    S.lifts[st.ex] = [...(S.lifts[st.ex] || []), { date: dkey(), lv: level(st.ex), sets: st.sets }].slice(-30);
    save();
  }
  if (st.sets.length < W.ph.sets) {
    W.rest = { left: W.ph.rest, end: Date.now() + W.ph.rest * 1000 };
    tickRest();
  }
  drawStep();
}
function tickRest() {
  clearInterval(W.restTimer);
  W.restTimer = setInterval(() => {
    if (!W || !W.rest) return;
    W.rest.left = (W.rest.end - Date.now()) / 1000;
    const el = $('#restT');
    if (el) el.textContent = fmtSecs(W.rest.left);
    if (W.rest.left <= 3.5 && W.rest.left > 0 && !W.rest.warned) {
      W.rest.warned = true;
      beep(660, 0.12);
    }
    if (W.rest.left <= 0) {
      beep(990, 0.3, 0.5);
      say('Volgende set');
      skipRest();
    }
  }, 250);
}
function skipRest() {
  clearInterval(W.restTimer);
  W.rest = null;
  drawStep();
}
function holdTimer() {
  // Telt af voor oefeningen op tijd (plank), met piepjes
  const secs = parseInt(W.ph.secs.split('-')[1] || W.ph.secs, 10);
  sheet(`<div class="timer"><p>Houd vast</p><b id="hT">${fmtSecs(secs)}</b><button class="btn ghost" onclick="closeSheet()">Klaar</button></div>`);
  const end = Date.now() + secs * 1000;
  beep(880, 0.15);
  const t = setInterval(() => {
    const el = $('#hT');
    if (!el) return clearInterval(t);
    const left = (end - Date.now()) / 1000;
    el.textContent = fmtSecs(left);
    if (left <= 0) {
      clearInterval(t);
      beep(990, 0.4, 0.5);
      el.textContent = 'Klaar!';
    }
  }, 200);
}
// Intervaltimer
function runTimer() {
  const st = W.steps[W.i];
  st.started = true;
  st.k = 0;
  st.left = st.segs[0].secs;
  st.end = Date.now() + st.left * 1000;
  say(st.segs[0].name);
  beep(880, 0.2);
  drawStep();
  clearInterval(W.timer);
  W.timer = setInterval(() => {
    if (!W || st.paused) return;
    st.left = (st.end - Date.now()) / 1000;
    const el = $('#tT');
    if (el) el.textContent = fmtSecs(st.left);
    const whole = Math.ceil(st.left);
    if (whole <= 3 && whole >= 1 && st.lastBeep !== whole) {
      st.lastBeep = whole;
      beep(660, 0.1, 0.35);
    }
    if (st.left <= 0) advanceSeg(st);
  }, 200);
}
function advanceSeg(st) {
  st.k++;
  st.lastBeep = null;
  if (st.k >= st.segs.length) {
    beep(1046, 0.5, 0.5);
    say('Klaar. Goed gedaan.');
    clearInterval(W.timer);
    nextStep();
    return;
  }
  const seg = st.segs[st.k];
  st.left = seg.secs;
  st.end = Date.now() + seg.secs * 1000;
  beep(seg.hard ? 990 : 523, 0.35, 0.5);
  say(seg.name.replace(/\(\d+\/\d+\)/, ''));
  if (navigator.vibrate) navigator.vibrate(300);
  drawStep();
}
function pauseTimer() {
  const st = W.steps[W.i];
  if (st.paused) {
    st.paused = false;
    st.end = Date.now() + st.left * 1000;
  } else st.paused = true;
  drawStep();
}
function skipSeg() {
  advanceSeg(W.steps[W.i]);
}
function stopTimer() {
  if (!W) return;
  clearInterval(W.timer);
  clearInterval(W.restTimer);
}
function finishWorkout(mins) {
  addLog({ session: W.s.id, name: W.s.name, min: mins, rpe: +$('#rpe').value, note: $('#note').value.trim(), week: W.w, beat: W.beat });
  closeWorkout();
  toast('Opgeslagen. Trots op je!');
}

// ---------- Wekker ----------
function viewAlarm() {
  const n = Wake.next(S);
  let html = `<header class="top"><h1>Wekker</h1><p class="muted">Lichtwekker + melodie die langzaam harder wordt</p></header>`;
  html += `<section class="card hero"><label class="switch"><input type="checkbox" ${S.alarmOn ? 'checked' : ''} onchange="S.alarmOn=this.checked;save();render()"><span></span> Wekker aan</label>
    ${n ? `<h2>${DAYNAMES[n.getDay()]} ${hhmm(n)}</h2>` : '<p>Geen wektijd.</p>'}
    <button class="btn primary" onclick="startNight()" ${n ? '' : 'disabled'}>🌙 Nachtkastje-modus starten</button>
    <button class="btn ghost" onclick="testAlarm()">Test (40 seconden)</button>
    <p class="small muted"><b>Belangrijk:</b> een website kan je telefoon niet wekken als hij dicht is. Laat de app 's nachts open op het scherm (telefoon aan de lader, scherm naar boven). Het scherm blijft zwart tot de zonsopkomst begint.</p></section>`;

  html += '<section class="card"><p class="kicker">Wektijden</p><ul class="weekplan">';
  [3, 4, 5, 6, 0, 1, 2].forEach(d => {
    const t = S.alarmTimes[d];
    html += `<li><span>${DAYNAMES[d]}</span><span class="row"><input type="time" value="${t || ''}" ${t ? '' : 'disabled'} onchange="S.alarmTimes[${d}]=this.value;save()">
      <input type="checkbox" ${t ? 'checked' : ''} onchange="S.alarmTimes[${d}]=this.checked?'08:30':null;save();render()"></span></li>`;
  });
  html += `</ul><p class="small muted">Elke dag dezelfde tijd, ook op vrije dagen, maakt opstaan na een week of twee het makkelijkst.</p></section>`;

  html += `<section class="card"><p class="kicker">Hoe je wakker wordt</p>
    <label class="row">Zonsopkomst vooraf <select onchange="S.sunriseMin=+this.value;save()">${[10, 15, 20, 30]
      .map(v => `<option ${S.sunriseMin === v ? 'selected' : ''} value="${v}">${v} min</option>`)
      .join('')}</select></label>
    <label class="row"><span>Zachte voorwekker (belletjes) in de laatste ${S.preMin} min</span><input type="checkbox" ${S.preSound ? 'checked' : ''} onchange="S.preSound=this.checked;save()"></label>
    <label class="row"><span>Uitzetten met 2 sommetjes</span><input type="checkbox" ${S.mission ? 'checked' : ''} onchange="S.mission=this.checked;save()"></label>
    <label class="row"><span>Sluimerknop (5 min)</span><input type="checkbox" ${S.snooze ? 'checked' : ''} onchange="S.snooze=this.checked;save()"></label>
    <label class="row">Uren slaap (voor bedtijd) <select onchange="S.sleepHours=+this.value;save()">${[7, 7.5, 8, 8.5, 9]
      .map(v => `<option ${S.sleepHours === v ? 'selected' : ''} value="${v}">${String(v).replace('.', ',')} uur</option>`)
      .join('')}</select></label></section>`;

  const t = (n ? S.alarmTimes[n.getDay()] : null) || '08:30';
  const android = /Android/i.test(navigator.userAgent);
  html += `<section class="card"><p class="kicker">Reservewekker (aanrader)</p>
    <p>Zet ook een gewone wekker in je klok-app, 5 minuten later. Dan sta je altijd op tijd op, ook als de telefoon de app 's nachts toch afsluit.</p>
    ${
      android
        ? `<a class="btn ghost" href="${androidAlarmIntent(addMin(t, 5), 'Reserve: sporten!')}">Reservewekker ${addMin(t, 5)} zetten in Klok</a>`
        : `<p class="small muted">iPhone: open Klok → Wekker → + en kies ${addMin(t, 5)}.</p>`
    }</section>
    <section class="card"><p class="kicker">iPhone: echte Klok-wekker + deze app</p>
    <p>Wil je liever de gewone Klok-wekker (werkt altijd, ook vergrendeld)? Laat je iPhone dan na het uitzetten meteen het ochtendscherm met je training openen:</p>
    <ol class="plain small"><li>Open de app <b>Opdrachten</b> → tab <b>Automatisering</b> → <b>+</b>.</li>
    <li>Kies <b>Wekker</b> → <b>Wordt gestopt</b> → kies je wekker(s) of "Elke wekker".</li>
    <li>Zet <b>Voer onmiddellijk uit</b> aan → Volgende.</li>
    <li>Nieuwe lege opdracht → actie <b>Open URL's</b> → <code>https://savour.page/sport/?wake=1</code></li></ol>
    <p class="small muted">Dat opent in Safari (niet in de beginscherm-app) en werkt het best als je telefoon al ontgrendeld is. Tip: kies in Klok een rustig geluid zoals "Opgang" en zet je telefoon buiten handbereik.</p></section>`;
  return html;
}
function addMin(t, m) {
  const [h, mm] = t.split(':').map(Number);
  const d = new Date(2000, 0, 1, h, mm + m);
  return hhmm(d);
}

// Nachtkastje-modus
const NightUI = {
  render(state, p, target, now) {
    const el = $('#night');
    const clock = hhmm(new Date(now));
    if (state === 'night') {
      el.style.background = '#000';
      el.style.color = '';
      el.className = 'open dark';
      el.innerHTML = `<div class="nclock">${clock}</div><p class="nsub">Wekker ${hhmm(target)} · lichtwekker vanaf ${hhmm(new Date(target - (Wake.test ? 20000 : S.sunriseMin * 60000)))}</p>
        <p class="nsub">Laat dit scherm open en de telefoon aan de lader.</p>
        <button class="nstop" onclick="stopNight()">Stoppen</button>`;
    } else if (state === 'sunrise') {
      el.style.background = Wake.sunriseColor(p);
      el.style.color = p > 0.6 ? '' : 'rgba(255, 196, 150, 0.5)';
      el.className = 'open ' + (p > 0.6 ? 'light' : 'dark');
      el.innerHTML = `<div class="nclock">${clock}</div><p class="nsub">De zon komt op…</p><button class="nstop" onclick="stopNight()">Stoppen</button>`;
    } else if (state === 'ringing') {
      el.style.background = Wake.sunriseColor(1);
      el.style.color = '';
      el.className = 'open light';
      if (!el.querySelector('.ring')) {
        el.innerHTML = `<div class="ring"><div class="nclock">${clock}</div><h1>Goedemorgen, Jop ☀️</h1>
          <p>Voeten op de grond. Gordijnen open. Glas water.</p>
          <button class="btn primary huge" onclick="wakeDismiss()">Ik ben wakker</button>
          ${S.snooze && Wake.snoozed < 1 ? '<button class="btn ghost" onclick="Wake.snooze()">Nog 5 minuten (één keer)</button>' : ''}</div>`;
      } else el.querySelector('.nclock').textContent = clock;
    }
  },
};

async function startNight() {
  const r = await Wake.start(S, NightUI, false);
  if (!r.ok) return toast(r.reason);
  document.documentElement.requestFullscreen?.().catch(() => {});
  if (!r.locked) toast('Let op: dit toestel houdt het scherm misschien niet aan. Zet automatische vergrendeling op "Nooit" voor vannacht.', 7000);
}
async function testAlarm() {
  const r = await Wake.start(S, NightUI, true);
  if (!r.ok) return toast(r.reason);
}
function stopNight() {
  Wake.stop();
  $('#night').className = '';
  $('#night').innerHTML = '';
  document.exitFullscreen?.().catch(() => {});
  render();
}
let mission = null;
function wakeDismiss() {
  if (!S.mission) return wakeDone();
  Wake.state = 'mission';
  mission = { qs: makeMission(), i: 0 };
  drawMission();
}
function drawMission() {
  const q = mission.qs[mission.i];
  $('#night').innerHTML = `<div class="ring"><p class="kicker">Som ${mission.i + 1} van ${mission.qs.length}</p><h1>${q.q} = ?</h1>
    <input id="mAns" type="number" inputmode="numeric" autocomplete="off" class="bigin">
    <button class="btn primary huge" onclick="checkMission()">Controleer</button></div>`;
  setTimeout(() => $('#mAns')?.focus(), 50);
}
function checkMission() {
  const v = +$('#mAns').value;
  if (v === mission.qs[mission.i].a) {
    mission.i++;
    if (mission.i >= mission.qs.length) return wakeDone();
    drawMission();
  } else {
    $('#mAns').value = '';
    $('#mAns').classList.add('shake');
    setTimeout(() => $('#mAns')?.classList.remove('shake'), 400);
  }
}
function wakeDone() {
  Wake.state = 'done';
  Wake.ringStart = 0;
  const wasTest = Wake.test;
  const s = sessionFor();
  $('#night').innerHTML = `<div class="ring"><h1>Je bent wakker ☀️</h1>
    <ul class="plain left"><li>Gordijnen open, naar het licht</li><li>Groot glas water</li><li>Sportkleren aan</li></ul>
    ${s ? `<p>Vandaag: <b>${s.name}</b>, ± ${s.minutes} min</p><button class="btn primary huge" onclick="stopNight();startWorkout('${s.id}')">Start training</button>` : '<p>Vandaag: actieve rustdag, ga even naar buiten.</p>'}
    <button class="btn ghost" onclick="stopNight()">Naar de app</button></div>`;
  if (!wasTest) S.lastWake = { date: dkey(), time: hhmm(new Date()) };
  save();
}

// Geopend door de iPhone-automatisering na het uitzetten van de Klok-wekker: meteen het ochtendscherm, fel licht.
function showMorning() {
  const el = $('#night');
  el.style.background = Wake.sunriseColor(1);
  el.style.color = '';
  el.className = 'open light';
  wakeDone();
  history.replaceState(null, '', location.pathname);
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && Wake.state !== 'off') {
    Wake.requestLock();
    Wake.ctx?.resume();
  }
});

// ---------- Voortgang ----------
function viewProgress() {
  const now = new Date();
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const mk = dkey(monday);
  const weekCount = S.log.filter(l => l.date >= mk && !['W'].includes(l.session)).length;
  const total = S.log.filter(l => l.session !== 'W').length;
  // Weken op rij met minstens 3 trainingen
  let streak = 0;
  for (let i = 1; i < 60; i++) {
    const a = new Date(monday);
    a.setDate(monday.getDate() - 7 * i);
    const b = new Date(a);
    b.setDate(a.getDate() + 7);
    const n = S.log.filter(l => l.date >= dkey(a) && l.date < dkey(b) && l.session !== 'W').length;
    if (n >= 3) streak++;
    else break;
  }
  if (weekCount >= 3) streak++;
  const weekMin = S.log.filter(l => l.date >= mk).reduce((a, l) => a + (+l.min || 0), 0);
  let html = `<header class="top"><h1>Voortgang</h1></header>
    <section class="card stats"><div><b>${weekCount}/4</b><span>deze week</span></div><div><b>${total}</b><span>trainingen totaal</span></div><div><b>${streak}</b><span>weken op rij (3+)</span></div></section>
    <section class="card"><p class="kicker">Beweegminuten deze week</p><div class="meter"><i style="width:${Math.min(100, (weekMin / 250) * 100)}%"></i></div>
    <p class="small muted">${weekMin} van 250 minuten (trainingen + wandelingen). Boven 250 minuten per week is in onderzoek het verschil voor afvallen het duidelijkst.</p></section>`;

  // Gewicht
  const ws = [...S.weights].sort((a, b) => (a.date < b.date ? -1 : 1));
  html += `<section class="card"><p class="kicker">Gewicht (1× per week, zelfde ochtend)</p>
    <div class="row"><input id="kg" type="number" step="0.1" inputmode="decimal" placeholder="kg"><button class="btn ghost small" onclick="addWeight()">Opslaan</button></div>
    ${ws.length > 1 ? sparkline(ws) : ''}
    ${ws.length ? `<p class="small muted">Start ${String(ws[0].kg).replace('.', ',')} kg · nu ${String(ws[ws.length - 1].kg).replace('.', ',')} kg (${diffKg(ws)})</p>` : '<p class="small muted">Het gewicht schommelt per dag. Kijk naar de lijn over weken, niet naar één meting.</p>'}
  </section>`;

  const liftKeys = Object.keys(S.lifts).filter(k => EXERCISES[k] && S.lifts[k].length);
  if (liftKeys.length) {
    html += '<section class="card"><p class="kicker">Kracht: laatste keer en beste</p><ul class="log">';
    liftKeys.forEach(k => {
      const arr = S.lifts[k];
      const last = arr[arr.length - 1];
      const step = EXERCISES[k].ladder[last.lv];
      const best = Math.max(...arr.filter(x => x.lv === last.lv).flatMap(x => x.sets.map(y => y.kg || 0)));
      html += `<li><b>${esc(step.n)}</b><span class="muted"> · ${niceDate(parseKey(last.date))}</span><p class="small">${esc(setsTxt(last, step.time))}${best ? ` · zwaarste: ${kgTxt(best)} kg` : ''}</p></li>`;
    });
    html += '</ul></section>';
  }
  html += '<section class="card"><p class="kicker">Logboek</p>';
  if (!S.log.length) html += '<p class="muted">Nog niets. Je eerste training komt hier te staan.</p>';
  html += '<ul class="log">';
  [...S.log]
    .reverse()
    .slice(0, 40)
    .forEach(l => {
      html += `<li><b>${esc(l.name)}</b><span class="muted"> · ${niceDate(parseKey(l.date))} · ${l.min} min · zwaarte ${l.rpe}/10${l.beat ? ` · ${l.beat.beat}/${l.beat.of} sterker` : ''}</span>${l.note ? `<p class="small">${esc(l.note)}</p>` : ''}</li>`;
    });
  html += `</ul></section>
    <section class="card"><p class="kicker">Gegevens</p><p class="small muted">Alles staat alleen op deze telefoon. Maak af en toe een back-up.</p>
    <button class="btn ghost" onclick="exportData()">Back-up downloaden</button>
    <label class="btn ghost">Back-up terugzetten<input type="file" accept="application/json" hidden onchange="importData(this.files[0])"></label></section>`;
  return html;
}
function diffKg(ws) {
  const d = ws[ws.length - 1].kg - ws[0].kg;
  return (d > 0 ? '+' : '') + d.toFixed(1).replace('.', ',') + ' kg';
}
function sparkline(ws) {
  const vals = ws.map(w => w.kg);
  const min = Math.min(...vals) - 0.5;
  const max = Math.max(...vals) + 0.5;
  const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * 300},${80 - ((v - min) / (max - min)) * 70 - 5}`).join(' ');
  return `<svg viewBox="0 0 300 80" class="spark"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
}
function addWeight() {
  const v = parseFloat(String($('#kg').value).replace(',', '.'));
  if (!v || v < 30 || v > 300) return toast('Vul je gewicht in kilo in.');
  S.weights = S.weights.filter(w => w.date !== dkey());
  S.weights.push({ date: dkey(), kg: v });
  save();
  render();
}
function exportData() {
  const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `sport-backup-${dkey()}.json`;
  a.click();
}
function importData(f) {
  if (!f) return;
  f.text().then(t => {
    try {
      const d = JSON.parse(t);
      if (!d || !Array.isArray(d.log)) throw new Error();
      S = { ...structuredClone(DEFAULTS), ...d };
      save();
      render();
      toast('Back-up teruggezet.');
    } catch (e) {
      toast('Dit bestand is geen back-up van deze app.');
    }
  });
}

// ---------- Uitleg ----------
function viewInfo() {
  return `<header class="top"><h1>Waarom zo</h1><p class="muted">Het schema en de wekker, kort uitgelegd</p></header>
  <section class="card"><p class="kicker">Afvallen</p>
    <p><b>Afvallen gebeurt vooral in de keuken; sporten zorgt dat het vet is dat verdwijnt, niet je spieren.</b> Daarom kracht én conditie.</p>
    <ul class="plain"><li><b>Kracht + conditie samen</b> werkt het best voor je lichaamssamenstelling: conditie verbrandt meer vet, kracht houdt en bouwt spieren. Samen geeft het beide.</li>
    <li><b>4× kracht op wo t/m za, om en om onder- en bovenlichaam</b>: elke spiergroep 2 keer per week met 48 uur herstel. Hoeveel sets je in totaal doet telt het meest; vanaf fase 2 zit je op ongeveer 10 sets per spiergroep per week.</li>
    <li><b>Elke training zwaarder</b>: je noteert gewicht en herhalingen, en de app geeft je elke keer een doel om te verslaan. Steeds iets meer vragen van je spieren (progressieve overbelasting) is wat je sterker maakt.</li>
    <li><b>Intervallen</b> (na elke krachttraining, zaterdag het langst) geven ongeveer evenveel of iets meer vetverlies dan rustig duurwerk, in minder tijd. Dat past bij jouw ochtend.</li>
    <li><b>Een uur wandelen met de kinderen</b> op zo, ma en di: samen met de trainingen kom je ruim boven 250 beweegminuten per week. Daarboven is het effect op afvallen in onderzoek het duidelijkst.</li>
    <li><b>Eten</b>: elke maaltijd eiwit (ongeveer 1,6 gram per kilo per dag) en groente, een klein tekort, geen crashdieet. <b>Slaap</b>: met te weinig slaap eet je meer.</li></ul></section>
  <section class="card"><p class="kicker">De opbouw</p>
    <p>Elke oefening heeft treden van makkelijk naar zwaar. Je traint steeds op een niveau waarbij je nog 1 tot 4 herhalingen over hebt. Lukt het makkelijk: een trede omhoog. Zo word je sterker zonder sportschool, en zonder dat het te veel wordt op een dag dat je je minder voelt.</p></section>
  <section class="card"><p class="kicker">De wekker</p>
    <ul class="plain"><li><b>Lichtwekker</b>: het scherm kleurt in 20 minuten van zwart via rood en oranje naar warm wit. Licht voor het wakker worden maakt je wakkerder en minder suf.</li>
    <li><b>Melodie in plaats van piepjes</b>: een vrolijke melodie geeft in onderzoek minder slaapdronkenheid dan een harde piep. Het volume loopt in een minuut op; na 2 minuten wordt het sneller en hoger.</li>
    <li><b>Sommetjes</b> om uit te zetten: je hoofd moet even aan, zodat je niet zonder het te merken weer wegzakt.</li>
    <li><b>Geen sluimeren</b> (staat standaard uit): sluimeren geeft geen echte rust.</li>
    <li><b>Elke dag dezelfde tijd</b>: het grootste effect op makkelijk opstaan.</li></ul>
    <p class="small muted"><b>Eerlijk over de grenzen:</b> een website kan geen wekker afspelen als de app dicht is of de telefoon vergrendeld; dat kan alleen een gewone app. Ook "slimme" wekkers die je slaapfase meten zijn met een telefoon onbetrouwbaar, daarom zit dat er niet in. Gebruik de nachtkastje-modus en zet altijd een reservewekker in je klok-app.</p></section>
  <section class="card"><p class="kicker">Aannames</p>
    <ul class="plain"><li>Je bent beginner of al een tijd niet actief, zonder blessures. Heb je pijn (niet: spierpijn)? Stop met die oefening en kies een makkelijkere trede.</li>
    <li>Thuis en buiten, zonder sportschool. Een rugzak met boeken of flessen water dient als gewicht.</li>
    <li>Voel je je langere tijd somber of niet goed? Praat erover met iemand, bijvoorbeeld je huisarts. Bewegen helpt, maar hoeft het niet alleen te doen.</li></ul></section>
  <section class="card"><p class="kicker">Op je beginscherm zetten</p>
    <p class="small">iPhone: in Safari op Deel tikken → "Zet op beginscherm". Android: in Chrome het menu ⋮ → "App installeren". Dan opent hij zonder adresbalk, ook offline.</p></section>
  <section class="card small muted"><p class="kicker">Bronnen</p>
    <ul class="plain">
    <li><a href="https://pubmed.ncbi.nlm.nih.gov/23019316/" target="_blank" rel="noopener">Willis e.a. 2012: kracht, conditie of beide bij overgewicht</a></li>
    <li><a href="https://pubmed.ncbi.nlm.nih.gov/30765340/" target="_blank" rel="noopener">Viana e.a. 2019: intervallen vs. duurtraining voor vetverlies (meta-analyse)</a></li>
    <li><a href="https://pubmed.ncbi.nlm.nih.gov/28401638/" target="_blank" rel="noopener">Wewege e.a. 2017: intervallen vs. duurtraining bij overgewicht</a></li>
    <li><a href="https://pubmed.ncbi.nlm.nih.gov/27102172/" target="_blank" rel="noopener">Schoenfeld e.a. 2016: hoe vaak per week per spiergroep</a></li>
    <li><a href="https://sportrxiv.org/index.php/server/preprint/view/460" target="_blank" rel="noopener">Pelland e.a.: aantal sets en frequentie (meta-regressie)</a></li>
    <li><a href="https://pubmed.ncbi.nlm.nih.gov/19127177/" target="_blank" rel="noopener">ACSM 2009: hoeveel beweging voor afvallen</a></li>
    <li><a href="https://pubmed.ncbi.nlm.nih.gov/28698222/" target="_blank" rel="noopener">Morton e.a. 2018: eiwit en krachttraining</a></li>
    <li><a href="https://pubmed.ncbi.nlm.nih.gov/20653451/" target="_blank" rel="noopener">Kunstmatige dageraad en slaapdronkenheid</a></li>
    <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10969141/" target="_blank" rel="noopener">Licht- en geluidwekker in de slaapkamer</a></li>
    </ul></section>`;
}

// ---------- Kleine hulpjes ----------
let toastT;
function toast(msg, ms = 3200) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), ms);
}
function sheet(html) {
  $('#sheet').innerHTML = `<div class="sheetbox">${html}</div>`;
  $('#sheet').classList.add('open');
}
function closeSheet() {
  $('#sheet').classList.remove('open');
  $('#sheet').innerHTML = '';
}

// ---------- Start ----------
if (location.pathname === '/sport') history.replaceState(null, '', '/sport/' + location.search + location.hash);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sport/sw.js', { scope: '/sport/' }).catch(() => {});
const params = new URLSearchParams(location.search);
const startView = params.get('v');
go(['today', 'plan', 'alarm', 'progress', 'info'].includes(startView) ? startView : 'today');
if (params.has('wake')) showMorning();
// Elke minuut opnieuw tekenen (datum en wekker blijven kloppen), behalve tijdens training of nacht.
setInterval(() => {
  if (!W && Wake.state === 'off' && !document.querySelector('#sheet.open') && !['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) render();
}, 60000);
