// Trainingsschema: 4 trainingen per week, thuis, zonder sportschool. Gericht op vetverlies met behoud van spieren.
// Opbouw in drie fases (8 weken). Elke oefening heeft een "ladder": van makkelijk naar zwaar. De app onthoudt per
// oefening op welke trede je zit; haal je alle sets aan de bovenkant van de herhalingen met nog 2 tot 3 herhalingen
// over, dan ga je een trede omhoog (dubbele progressie).

const EXERCISES = {
  squat: {
    name: 'Squat',
    ladder: [
      { n: 'Squat naar een stoel', t: 'Ga zitten tot je billen de stoel raken, sta direct weer op. Knieën in de richting van je tenen.' },
      { n: 'Squat met eigen gewicht', t: 'Voeten op heupbreedte, borst omhoog, zak tot je dijen ongeveer horizontaal zijn.' },
      { n: 'Squat met 3 tellen zakken', t: 'Zak in 3 tellen, 1 tel stil onderin, krachtig omhoog.' },
      { n: 'Squat met rugzak', t: 'Rugzak met boeken of flessen water tegen je borst. Zelfde techniek.' },
      { n: 'Bulgaarse split squat', t: 'Achterste voet op een stoel of bank. Zak recht naar beneden. Per been.' },
    ],
  },
  pushup: {
    name: 'Push-up',
    ladder: [
      { n: 'Push-up tegen het aanrecht', t: 'Handen op de rand van het aanrecht, lichaam in een rechte lijn, borst naar de rand.' },
      { n: 'Push-up op een bank of tafel', t: 'Lager steunpunt = zwaarder. Ellebogen schuin naar achteren, niet wijd.' },
      { n: 'Push-up op je knieën', t: 'Rechte lijn van knieën tot hoofd. Borst bijna naar de grond.' },
      { n: 'Push-up', t: 'Romp strak als een plank, borst bijna naar de grond, volledig uitduwen.' },
      { n: 'Push-up met 3 tellen zakken', t: 'Zak langzaam in 3 tellen, duw explosief omhoog.' },
      { n: 'Push-up voeten verhoogd', t: 'Voeten op een stoel. Zwaarder voor borst en schouders.' },
    ],
  },
  hinge: {
    name: 'Bilbrug',
    ladder: [
      { n: 'Glute bridge', t: 'Op je rug, knieën gebogen. Duw je heupen omhoog met je billen, niet met je onderrug.' },
      { n: 'Glute bridge, 2 tellen vasthouden', t: 'Bovenin 2 tellen je billen aanspannen.' },
      { n: 'Hip thrust tegen de bank', t: 'Schouderbladen tegen de bank, heupen omhoog tot een rechte lijn.' },
      { n: 'Eenbenige glute bridge', t: 'Eén voet op de grond, het andere been omhoog. Per been.' },
      { n: 'Eenbenige hip thrust', t: 'Schouders tegen de bank, op één been. Per been.' },
    ],
  },
  row: {
    name: 'Rug (trekken)',
    ladder: [
      { n: 'Y-raise op je buik', t: 'Op je buik, armen in een Y. Til armen en borst een paar centimeter op, schouderbladen naar achteren.' },
      { n: 'Rugzak-row, twee handen', t: 'Voorovergebogen met rechte rug, trek een zware rugzak naar je navel.' },
      { n: 'Eenarmige rugzak-row', t: 'Eén hand op een stoel, trek de rugzak met de andere arm naar je heup. Per arm.' },
      { n: 'Tafel-row, knieën gebogen', t: 'Alleen onder een zware, stevige tafel. Trek je borst naar de rand.' },
      { n: 'Tafel-row, benen gestrekt', t: 'Zelfde, met gestrekte benen: zwaarder.' },
    ],
  },
  core: {
    name: 'Buik',
    ladder: [
      { n: 'Dead bug', t: 'Op je rug, onderrug tegen de grond. Strek langzaam tegenovergestelde arm en been.', time: true },
      { n: 'Plank op je knieën', t: 'Op ellebogen en knieën, rechte lijn, buik aangespannen.', time: true },
      { n: 'Plank', t: 'Op ellebogen en tenen. Billen aanspannen, niet doorhangen.', time: true },
      { n: 'Plank met schoudertikken', t: 'In opdruk-houding, tik om en om je schouder aan zonder te kantelen.', time: true },
    ],
  },
  lunge: {
    name: 'Lunge',
    ladder: [
      { n: 'Achterwaartse lunge met steun', t: 'Hand aan een stoel of muur. Stap naar achteren, zak recht naar beneden. Per been.' },
      { n: 'Achterwaartse lunge', t: 'Zonder steun. Voorste knie boven je voet. Per been.' },
      { n: 'Split squat', t: 'Voeten blijven staan in spreidstand, zak en kom omhoog. Per been.' },
      { n: 'Bulgaarse split squat', t: 'Achterste voet op een stoel. Per been.' },
      { n: 'Bulgaarse split squat met rugzak', t: 'Zelfde, met rugzak op. Per been.' },
    ],
  },
  slhinge: {
    name: 'Achterkant benen',
    ladder: [
      { n: 'Good morning', t: 'Handen achter je hoofd, knieën licht gebogen. Buig voorover vanuit je heupen met rechte rug.' },
      { n: 'Eenbenige RDL met steun', t: 'Hand aan de muur. Kantel voorover op één been, ander been naar achteren. Per been.' },
      { n: 'Eenbenige RDL', t: 'Zonder steun, rustig en gecontroleerd. Per been.' },
      { n: 'Eenbenige RDL met rugzak', t: 'Rugzak in de hand aan de kant van het standbeen. Per been.' },
    ],
  },
  shoulder: {
    name: 'Schouders',
    ladder: [
      { n: 'Wall slides', t: 'Rug en armen tegen de muur, schuif je armen omhoog en omlaag.' },
      { n: 'Pike push-up op een bank', t: 'Handen op de grond, voeten op de bank, heupen hoog. Hoofd naar de grond.' },
      { n: 'Pike push-up', t: 'Handen en voeten op de grond, heupen hoog, hoofd richting de grond.' },
    ],
  },
  stepup: {
    name: 'Step-up',
    ladder: [
      { n: 'Step-up op de traptrede', t: 'Stap op met één been, duw jezelf omhoog met dat been. Per been.' },
      { n: 'Step-up op een stevige stoel', t: 'Hoger = zwaarder. Alleen een stoel die niet kan wegglijden. Per been.' },
      { n: 'Step-up met rugzak', t: 'Zelfde, met rugzak op. Per been.' },
    ],
  },
  sideplank: {
    name: 'Zijkant romp',
    ladder: [
      { n: 'Zijplank op je knieën', t: 'Op je onderarm en knie, heupen omhoog. Per kant.', time: true },
      { n: 'Zijplank', t: 'Op onderarm en voeten. Per kant.', time: true },
      { n: 'Zijplank met heupdips', t: 'Laat je heup zakken en duw hem weer omhoog. Per kant.', time: true },
    ],
  },
  back: {
    name: 'Onderrug',
    ladder: [
      { n: 'Superman', t: 'Op je buik, til armen en benen een klein stukje op, 2 tellen vast.' },
      { n: 'Y-T-W op je buik', t: 'Armen om en om in een Y, T en W, steeds schouderbladen samen.' },
    ],
  },
};

// Fases. Week 1 begint op de startdatum (standaard woensdag 9 december 2026).
const PHASES = [
  {
    id: 1,
    name: 'Fundament',
    weeks: [1, 2],
    sets: 2,
    reps: '8-12',
    secs: '20-30',
    rpe: 'Licht tot matig: nog 4 herhalingen over',
    rest: 75,
    finisher: true,
    finisherRounds: 4,
    goal: 'Wennen, techniek leren, zonder spierpijn de week door. Afmaken is belangrijker dan zwaar.',
  },
  {
    id: 2,
    name: 'Opbouw',
    weeks: [3, 4, 5],
    sets: 3,
    reps: '8-15',
    secs: '30-45',
    rpe: 'Pittig: nog 2 tot 3 herhalingen over',
    rest: 75,
    finisher: true,
    goal: 'Meer volume. Als je alle sets bovenin de herhalingen haalt: een trede zwaarder.',
  },
  {
    id: 3,
    name: 'Sterker',
    weeks: [6, 7, 8],
    sets: 3,
    reps: '6-12',
    secs: '40-60',
    rpe: 'Zwaar: nog 1 tot 2 herhalingen over',
    rest: 90,
    finisher: true,
    goal: 'Zwaardere varianten, laatste set dicht bij je max. Week 8 sluit je af met een korte test.',
  },
];

// Vier trainingen op vier dagen achter elkaar (wo t/m za): om en om onderlichaam en bovenlichaam. Zo traint elke
// spiergroep 2× per week met 48 uur herstel ertussen. Elke training eindigt met een kort intervalblok (vetverbranding);
// zaterdag het langste. Zondag t/m dinsdag (met de kinderen): een uur wandelen.
const SESSIONS = {
  A: {
    id: 'A',
    name: 'Onder A',
    sub: 'Benen, billen en buik + korte intervallen',
    minutes: 40,
    exercises: ['squat', 'hinge', 'stepup', 'core'],
  },
  B: {
    id: 'B',
    name: 'Boven A',
    sub: 'Borst, rug en schouders + korte intervallen',
    minutes: 40,
    exercises: ['pushup', 'row', 'shoulder', 'sideplank'],
  },
  C: {
    id: 'C',
    name: 'Onder B',
    sub: 'Benen op één been, billen + korte intervallen',
    minutes: 40,
    exercises: ['lunge', 'slhinge', 'squat', 'back'],
  },
  D: {
    id: 'D',
    name: 'Boven B + conditie',
    sub: 'Bovenlichaam en het langste intervalblok van de week',
    minutes: 45,
    exercises: ['pushup', 'row', 'shoulder', 'core'],
    cardioBlock: true,
  },
};

// Zaterdag: intervalblok na de kracht, binnen of buiten (traplopen, joggen, knieheffen, fietsen).
// "hard" = je kunt nog maar een paar woorden zeggen; "rustig" = gewoon kunnen praten.
const CARDIO = {
  1: { label: '6 × 30 sec hard / 60 sec rustig', rounds: 6, work: 30, rest: 60, workName: 'Hard' },
  2: { label: '8 × 30 sec hard / 60 sec rustig', rounds: 8, work: 30, rest: 60, workName: 'Hard' },
  3: { label: '8 × 40 sec hard / 40 sec rustig', rounds: 8, work: 40, rest: 40, workName: 'Hard' },
  4: { label: '10 × 40 sec hard / 40 sec rustig', rounds: 10, work: 40, rest: 40, workName: 'Hard' },
  5: { label: '6 × 1 min hard / 1 min rustig', rounds: 6, work: 60, rest: 60, workName: 'Hard' },
  6: { label: '7 × 1 min hard / 1 min rustig', rounds: 7, work: 60, rest: 60, workName: 'Hard' },
  7: { label: '4 × 2 min hard / 1 min rustig', rounds: 4, work: 120, rest: 60, workName: 'Hard' },
  8: { label: '5 × 2 min hard / 1 min rustig', rounds: 5, work: 120, rest: 60, workName: 'Hard' },
};

// Finisher na elke krachttraining (fase 1: 4 rondes, daarna 6): kort en intens, zonder springen als je dat liever niet doet.
const FINISHER = {
  label: '20 sec hard / 40 sec rustig',
  // Op zaterdag vervangen door het langere conditieblok (CARDIO).
  rounds: 6,
  work: 20,
  rest: 40,
  options: 'Kies één: snelle knieheffen op de plek, jumping jacks, squat naar tenen, of mountain climbers.',
};

const WARMUP = [
  '1 min op de plek lopen of trap op en af',
  '10 × armen draaien naar voren en naar achteren',
  '10 × heupen draaien',
  '10 × squat naar een stoel, rustig',
  '5 × push-up tegen de muur',
];

const COOLDOWN = 'Rustig uitwandelen en 2 minuten wat je stijf voelt losmaken. Daarna: douchen en een ontbijt met eiwit.';

const MINIMUM = {
  title: 'Minimale versie',
  text: 'Slechte ochtend? Doe 1 ronde van de training van vandaag, of 10 minuten buiten wandelen. Dat telt als een geslaagde dag. Volgende keer pak je het schema gewoon weer op.',
};

// Standaard: dagen van de week (0 = zondag) met de training. Wo t/m za; zo t/m di een uur wandelen met de kinderen.
const DEFAULT_DAYS = { 3: 'A', 4: 'B', 5: 'C', 6: 'D' };

function phaseForWeek(week) {
  const w = Math.min(Math.max(week, 1), 8);
  return PHASES.find(p => p.weeks.includes(w)) || PHASES[2];
}
