// Krachtschema sportschool: 4 trainingen per week op woensdag t/m zaterdag, om en om onderlichaam en bovenlichaam.
// Voor iemand die licht ervaren is (bankdrukken ±75 kg) en vet wil verliezen terwijl hij sterker wordt.
// Opbouw in blokken van 8 weken: 3 weken instap, 4 weken opbouw, 1 lichte week (deload). Daarna begint het blok
// opnieuw met de zwaardere gewichten. Progressie per oefening: dubbele progressie (eerst de bovenkant van de
// herhalingen halen in alle sets, dan zwaarder).

// kind: main = basisoefening (zwaar, lange rust), acc = hulpoefening, arm = kleine spieren en buik.
// from + ratio: startgewicht afleiden van een ingevulde max (1 herhaling). inc = stap in kg als je zwaarder mag.
const EXERCISES = {
  bench: {
    name: 'Bankdrukken',
    kind: 'main',
    reps: '5-8',
    rest: 180,
    inc: 2.5,
    from: 'bench',
    ladder: [
      { n: 'Bankdrukken (stang)', t: 'Schouderbladen naar achteren en omlaag, voeten stevig op de grond. Stang naar je onderste borst, 1 tel stil, krachtig omhoog. Gebruik de veiligheidsstangen of een spotter.', q: 'barbell bench press form' },
      { n: 'Bankdrukken met dumbbells', t: 'Zelfde houding, dumbbells tot naast je borst. Gewicht per dumbbell.', q: 'dumbbell bench press form' },
      { n: 'Chest press (machine)', t: 'Handgrepen op borsthoogte, schouderbladen tegen de rugleuning.', q: 'chest press machine how to' },
    ],
  },
  ohp: {
    name: 'Schouderdrukken',
    kind: 'acc',
    reps: '6-10',
    rest: 150,
    inc: 2.5,
    from: 'ohp',
    ladder: [
      { n: 'Overhead press (stang, staand)', t: 'Billen en buik aanspannen, stang vanaf je borst recht omhoog, hoofd door je armen naar voren.', q: 'standing barbell overhead press form' },
      { n: 'Schouderdrukken met dumbbells (zittend)', t: 'Rugleuning bijna rechtop. Gewicht per dumbbell.', q: 'seated dumbbell shoulder press form' },
      { n: 'Shoulder press (machine)', t: 'Handgrepen op schouderhoogte, recht omhoog.', q: 'shoulder press machine how to' },
    ],
  },
  rdl: {
    name: 'Roemeense deadlift',
    kind: 'main',
    reps: '6-10',
    rest: 150,
    inc: 2.5,
    ladder: [
      { n: 'Roemeense deadlift (stang)', t: 'Je knieën blijven licht gebogen en bewegen nauwelijks: het werk zit in je heupen. Heupen naar achteren tot je flinke rek in je hamstrings voelt, rug recht. Stang langs je benen.', q: 'barbell romanian deadlift form' },
      { n: 'Roemeense deadlift (dumbbells)', t: 'Zelfde beweging met twee dumbbells. Gewicht per dumbbell.', q: 'dumbbell romanian deadlift form' },
    ],
  },
  legpress: {
    name: 'Leg press',
    kind: 'acc',
    reps: '10-12',
    rest: 120,
    inc: 5,
    ladder: [
      { n: 'Leg press, voeten hoog', t: 'Voeten hoog en breed op het plateau: minder druk op je knieën. Zak alleen zo diep als pijnvrij gaat (vaak tot knieën op 90 graden).', q: 'leg press high foot placement glutes' },
      { n: 'Leg extension, beperkt bereik', t: 'Licht gewicht, rustig. Alleen het deel van de beweging dat pijnvrij is.', q: 'leg extension machine how to' },
      { n: 'Spanish squat (isometrisch, band)', t: 'Band achter je knieën om een paal, leun achterover en zak een stukje. 30 tot 45 seconden vasthouden telt als 1 set; vul seconden in als herhalingen. Vaak goed voor gevoelige knieën.', q: 'spanish squat isometric knee' },
    ],
  },
  legcurl: {
    name: 'Leg curl',
    kind: 'acc',
    reps: '10-15',
    rest: 90,
    inc: 2.5,
    ladder: [
      { n: 'Leg curl zittend', t: 'Knieën in lijn met het draaipunt. Rustig terug, 2 tellen.', q: 'seated leg curl machine how to' },
      { n: 'Leg curl liggend', t: 'Heupen op de bank houden.', q: 'lying leg curl machine how to' },
    ],
  },


  hipthrust: {
    name: 'Hip thrust',
    kind: 'main',
    reps: '6-10',
    rest: 150,
    inc: 5,
    ladder: [
      { n: 'Hip thrust (stang)', t: 'Schouders tegen de bank, stang op je heupen (met kussen). Duw omhoog tot een rechte lijn, 1 tel billen aanspannen.', q: 'barbell hip thrust form' },
      { n: 'Hip thrust (machine)', t: 'Zelfde beweging in de machine.', q: 'hip thrust machine how to' },
    ],
  },
  backext: {
    name: 'Rugstrekken',
    kind: 'acc',
    reps: '10-15',
    rest: 90,
    inc: 2.5,
    ladder: [
      { n: 'Back extension 45 graden (billen)', t: 'Heupen net boven het kussen, rug licht gebold, kom omhoog door je billen aan te spannen. Gewicht tegen je borst als het makkelijk wordt.', q: '45 degree back extension glute focus' },
      { n: 'Cable pull-through', t: 'Met je rug naar de kabel, touw tussen je benen, heupen naar achteren en krachtig naar voren.', q: 'cable pull through form' },
    ],
  },
  abductor: {
    name: 'Heupen (zijkant)',
    kind: 'arm',
    reps: '12-15',
    rest: 60,
    inc: 5,
    ladder: [
      { n: 'Hip abduction (machine)', t: 'Knieën naar buiten duwen, 1 tel vasthouden. Sterke heupen helpen je knieën stabiel te houden.', q: 'hip abduction machine how to' },
      { n: 'Zijwaarts lopen met band', t: 'Band boven je knieën, licht door de knieën, 15 stappen per kant telt als 1 set.', q: 'banded lateral walk' },
    ],
  },
  calf: {
    name: 'Kuiten',
    kind: 'arm',
    reps: '10-15',
    rest: 60,
    inc: 5,
    ladder: [
      { n: 'Kuitheffen staand (machine)', t: 'Diep zakken, 1 tel rek onderin, helemaal op je tenen.', q: 'standing calf raise machine form' },
      { n: 'Kuitheffen op de leg press', t: 'Alleen je voorvoeten op het plateau.', q: 'calf raise on leg press' },
    ],
  },
  row: {
    name: 'Roeien',
    kind: 'acc',
    reps: '8-10',
    rest: 120,
    inc: 2.5,
    from: 'bench',
    ratio: 0.75,
    ladder: [
      { n: 'Barbell row', t: 'Voorovergebogen met rechte rug, stang naar je navel trekken, ellebogen langs je lichaam.', q: 'barbell row form' },
      { n: 'Chest-supported row (machine of schuine bank)', t: 'Borst tegen de steun, trek je ellebogen naar achteren. Spaart je onderrug.', q: 'chest supported row form' },
    ],
  },
  cablerow: {
    name: 'Kabelroeien',
    kind: 'acc',
    reps: '10-12',
    rest: 90,
    inc: 2.5,
    ladder: [{ n: 'Kabelroeien zittend', t: 'Rechtop zitten, handgreep naar je buik, schouderbladen samen. Rustig terug.', q: 'seated cable row form' }],
  },
  pulldown: {
    name: 'Latpulldown',
    kind: 'acc',
    reps: '8-12',
    rest: 90,
    inc: 2.5,
    ladder: [
      { n: 'Latpulldown', t: 'Stang naar je bovenborst, borst omhoog, ellebogen naar beneden en achteren.', q: 'lat pulldown form' },
      { n: 'Pull-ups (eventueel assisted)', t: "Kin boven de stang. Bij de assisted machine: kilo's = hulp, dus minder kilo's is zwaarder.", q: 'assisted pull up machine how to' },
    ],
  },
  inclinedb: {
    name: 'Schuin drukken',
    kind: 'acc',
    reps: '8-10',
    rest: 120,
    inc: 2,
    ladder: [
      { n: 'Schuin bankdrukken met dumbbells', t: 'Bank op ±30 graden. Dumbbells tot naast je borst. Gewicht per dumbbell.', q: 'incline dumbbell press form' },
      { n: 'Incline chest press (machine)', t: 'Zelfde hoek in de machine.', q: 'incline chest press machine how to' },
    ],
  },
  fly: {
    name: 'Borst (fly)',
    kind: 'acc',
    reps: '10-15',
    rest: 90,
    inc: 2.5,
    ladder: [
      { n: 'Cable fly (kabel)', t: 'Kabels op schouderhoogte, armen licht gebogen, breng je handen voor je borst samen. Rustig terug tot je rek voelt.', q: 'cable chest fly form' },
      { n: 'Pec deck (machine)', t: 'Ellebogen licht gebogen, armen naar elkaar toe, 1 tel knijpen.', q: 'pec deck machine how to' },
    ],
  },
  reardelt: {
    name: 'Achterkant schouders',
    kind: 'arm',
    reps: '12-15',
    rest: 60,
    inc: 1,
    ladder: [{ n: 'Reverse fly (machine of dumbbells)', t: 'Op de pec deck met je borst naar het kussen, of voorovergebogen met dumbbells. Armen wijd naar achteren.', q: 'rear delt reverse fly form' }],
  },
  hammer: {
    name: 'Hamer curl',
    kind: 'arm',
    reps: '10-12',
    rest: 60,
    inc: 1,
    ladder: [{ n: 'Hammer curl (dumbbells)', t: 'Duimen omhoog, ellebogen stil. Traint ook je onderarmen. Gewicht per dumbbell.', q: 'dumbbell hammer curl form' }],
  },
  lateral: {
    name: 'Zijwaarts heffen',
    kind: 'arm',
    reps: '12-15',
    rest: 60,
    inc: 1,
    ladder: [
      { n: 'Lateral raise (dumbbells)', t: 'Armen licht gebogen, til tot schouderhoogte, rustig zakken. Gewicht per dumbbell.', q: 'dumbbell lateral raise form' },
      { n: 'Lateral raise (kabel)', t: 'Eén arm tegelijk, kabel laag. Herhalingen per arm.', q: 'cable lateral raise form' },
    ],
  },
  facepull: {
    name: 'Face pull',
    kind: 'arm',
    reps: '12-15',
    rest: 60,
    inc: 2.5,
    ladder: [{ n: 'Face pull (kabel, touw)', t: 'Kabel op ooghoogte, touw naar je gezicht, handen uit elkaar. Goed voor je schouders bij veel drukken.', q: 'cable face pull form' }],
  },
  curl: {
    name: 'Biceps',
    kind: 'arm',
    reps: '10-12',
    rest: 60,
    inc: 1,
    ladder: [
      { n: 'Biceps curl (dumbbells)', t: 'Ellebogen stil naast je lichaam, niet zwaaien. Gewicht per dumbbell.', q: 'dumbbell biceps curl form' },
      { n: 'EZ-bar curl', t: 'Zelfde, met de gebogen stang.', q: 'ez bar curl form' },
    ],
  },
  triceps: {
    name: 'Triceps',
    kind: 'arm',
    reps: '10-12',
    rest: 60,
    inc: 2.5,
    ladder: [
      { n: 'Triceps pushdown (kabel)', t: 'Ellebogen tegen je zij, helemaal uitstrekken.', q: 'cable triceps pushdown form' },
      { n: 'Overhead triceps extension (kabel)', t: 'Met je rug naar de kabel, armen boven je hoofd uitstrekken.', q: 'cable overhead triceps extension form' },
    ],
  },
  abs: {
    name: 'Buik',
    kind: 'arm',
    reps: '10-15',
    rest: 60,
    inc: 2.5,
    ladder: [
      { n: 'Cable crunch', t: 'Op je knieën, touw naast je hoofd, rol je romp naar beneden met je buikspieren.', q: 'cable crunch form' },
      { n: 'Hanging knee raise', t: 'Hangend aan de stang, knieën naar je borst, niet zwaaien. Lukt het makkelijk: benen gestrekt.', q: 'hanging knee raise form' },
    ],
  },
};

// Blok van 8 weken. Week 9 = week 1 van het volgende blok, met je zwaardere gewichten.
// mainSets/accSets/armSets: aantal sets per soort oefening.
const PHASES = [
  {
    id: 1,
    name: 'Instap',
    weeks: [1, 2, 3],
    mainSets: 3,
    accSets: 3,
    armSets: 2,
    rpe: 'Nog 2 tot 3 herhalingen over (RIR 2-3)',
    goal: 'Techniek strak, gewichten vinden. Elke training probeer je iets meer dan de vorige keer.',
  },
  {
    id: 2,
    name: 'Opbouw',
    weeks: [4, 5, 6, 7],
    mainSets: 4,
    accSets: 3,
    armSets: 3,
    rpe: 'Nog 1 tot 2 herhalingen over (RIR 1-2), laatste set mag zwaar',
    goal: 'Meer sets, dichter bij je grens. Hier word je het sterkst.',
  },
  {
    id: 3,
    name: 'Lichte week',
    weeks: [8],
    mainSets: 2,
    accSets: 2,
    armSets: 2,
    deload: true,
    rpe: 'Rustig: ±90% van je gewicht, nog 3 tot 4 herhalingen over',
    goal: 'Herstel. Je lichaam bouwt nu op wat je 7 weken getraind hebt. Volgende week begint een nieuw blok, zwaarder dan dit.',
  },
];

// Vier trainingen, woensdag t/m zaterdag, met de nadruk op het bovenlichaam: borst en rug 2× per week (wo en vr,
// 48 uur ertussen), schouders en armen 3×, onderlichaam 1× knievriendelijk plus hip thrust op zaterdag.
// Onderlichaam zonder squat en deadlift (slechte knie): heup-oefeningen waarbij de knie weinig buigt, en leg press
// alleen in het pijnvrije bereik. Op de bovenlichaam-dagen 10 minuten intervallen op de fiets of crosstrainer.
const SESSIONS = {
  A: {
    id: 'A',
    name: 'Boven A',
    sub: 'Bankdruk-dag: borst, schouders, rug, triceps + 10 min intervallen',
    minutes: 60,
    exercises: ['bench', 'row', 'ohp', 'pulldown', 'lateral', 'triceps'],
    cardioBlock: true,
  },
  B: {
    id: 'B',
    name: 'Onder',
    sub: 'Billen, achterkant benen, buik (knievriendelijk)',
    minutes: 50,
    exercises: ['hipthrust', 'rdl', 'legpress', 'legcurl', 'calf', 'abs'],
  },
  C: {
    id: 'C',
    name: 'Boven B',
    sub: 'Rug en schuin drukken, borst, biceps + 10 min intervallen',
    minutes: 60,
    exercises: ['inclinedb', 'pulldown', 'cablerow', 'fly', 'facepull', 'curl'],
    cardioBlock: true,
  },
  D: {
    id: 'D',
    name: 'Armen & schouders',
    sub: 'Schouders, biceps, triceps, billen + 10 min intervallen',
    minutes: 50,
    exercises: ['lateral', 'reardelt', 'hammer', 'triceps', 'hipthrust', 'abs'],
    cardioBlock: true,
  },
};

// Intervallen na de bovenlichaam-trainingen: fiets of crosstrainer (roeien buigt je knieën diep, liever niet).
// "hard" = je kunt nog maar een paar woorden zeggen; "rustig" = gewoon doortrappen.
const CARDIO = {
  1: { label: '6 × 30 sec hard / 60 sec rustig', rounds: 6, work: 30, rest: 60, workName: 'Hard' },
  2: { label: '7 × 30 sec hard / 60 sec rustig', rounds: 7, work: 30, rest: 60, workName: 'Hard' },
  3: { label: '8 × 30 sec hard / 45 sec rustig', rounds: 8, work: 30, rest: 45, workName: 'Hard' },
  4: { label: '8 × 40 sec hard / 40 sec rustig', rounds: 8, work: 40, rest: 40, workName: 'Hard' },
  5: { label: '9 × 40 sec hard / 40 sec rustig', rounds: 9, work: 40, rest: 40, workName: 'Hard' },
  6: { label: '6 × 1 min hard / 1 min rustig', rounds: 6, work: 60, rest: 60, workName: 'Hard' },
  7: { label: '7 × 1 min hard / 1 min rustig', rounds: 7, work: 60, rest: 60, workName: 'Hard' },
  8: { label: '10 min rustig fietsen (lichte week)', rounds: 1, work: 600, rest: 0, workName: 'Rustig fietsen' },
};

const WARMUP = [
  '5 min fietsen, rustig tot je warm bent (ook goed om je knie los te maken)',
  '10 × armen draaien, 10 × heupen draaien',
  'Bij de eerste oefening: opwarmsets met lichter gewicht (staan bij de oefening)',
];

const COOLDOWN = 'Even uitlopen, douchen en een maaltijd met eiwit (bijvoorbeeld kwark, eieren of kip) binnen een paar uur.';

const MINIMUM = {
  title: 'Minimale versie',
  text: 'Slechte ochtend? Doe alleen de eerste basisoefening en ga dan naar huis. Dat telt. Volgende keer pak je het schema weer op.',
};

// Dagen van de week (0 = zondag). Wo t/m za trainen; zo t/m di een uur wandelen met de kinderen.
const DEFAULT_DAYS = { 3: 'A', 4: 'B', 5: 'C', 6: 'D' };

// Week binnen het blok van 8 (week 9 = week 1 van blok 2).
function blockWeek(week) {
  return ((Math.max(week, 1) - 1) % 8) + 1;
}
function phaseForWeek(week) {
  return PHASES.find(p => p.weeks.includes(blockWeek(week))) || PHASES[0];
}
