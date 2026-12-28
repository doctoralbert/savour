// De eigen receptlezer van Savour: maakt van platte tekst (uit Word, PDF, tekst) één of meer recepten,
// zonder AI. Deze lezer verzint nooit iets: hij verdeelt alleen wat er staat over titel, opbrengst,
// ingrediënten en bereiding. Per recept geeft hij aan hoe zeker hij is (readerConfidence), zodat Savour
// bij twijfel de AI kan inschakelen (Pro) of de chef extra laat controleren.
//
// Dit bestand gebruikt geen pagina-elementen, zodat tests/lezer.test.mjs het ook buiten de browser kan testen.

// Ook "Ingrediënten (4 personen)" en "Ingrediënten voor 4 personen": de opbrengst staat dan in groep 1 of 2.
// En de kolomkop van een tabel (2026-12-22): "Amount Ingredient", "Qty Ingredient", "Hoeveelheid Ingrediënt".
const READER_INGREDIENTS_HEADING =
  /^(?:(?:amounts?|qty|quantity|quantities|hoeveelheid|aantal|menge|cantidad|quantit[eé])\s+(?:ingredients?|ingredi[eë]nt(?:en)?|zutat(?:en)?|ingredientes?|ingr[eé]dients?)|ingredi[eë]nten|ingredients?|benodigdheden|benodigd|nodig|wat heb je nodig\??|boodschappen(?:lijst)?|(?:here[’']?s\s+)?what\s+you[’']?ll\s+need|you[’']?ll\s+need|you\s+will\s+need|what\s+you\s+need|zutaten|ingredientes|ingr[eé]dients)\s*(?:\(([^)]*)\)|\s(voor\s+\d[^:]*))?\s*[:=-]?\s*$/i;
// "Bereiding: Meng alles." of "Ingrediënten: 200 g boter" op één regel.
const READER_INLINE_HEADING =
  /^(ingredi[eë]nten|ingredients?|benodigdheden|bereiding(?:swijze)?|werkwijze|methode|method|instructies|zutaten|zubereitung|ingredientes|elaboraci[oó]n|preparaci[oó]n|ingr[eé]dients|pr[eé]paration)\s*:\s*(\S.*)$/i;
// Kopjes ook in het Duits, Spaans en Frans (2026-12-13): "Zubereitung" kwam anders bij de ingrediënten terecht.
const READER_STEPS_HEADING =
  /^(?:bereiding(?:swijze)?|werkwijze|methode|method|instructies|instructions|directions|pr[eé]paration|zubereitung|anleitung|arbeitsschritte|elaboraci[oó]n|(?:modo de )?preparaci[oó]n|instrucciones|pasos|[eé]tapes|zo maak je het|aan de slag|stappen(?:plan)?|steps?)\s*[:=-]?\s*$/i;
// Ook in het Engels, Duits, Spaans en Frans: "serves 4", "for 10 covers", "für 6 Personen", "para 4 personas",
// "pour 8 couverts". Een getal is altijd nodig: "For the sauce" is geen opbrengst.
const READER_YIELD_LABEL =
  /^(?:opbrengst|yield|porties?|personen|couverts|aantal(?: personen| porties| stuks)?|serves|makes|recept (?:is )?voor|hoeveelheid|voor|for|ergibt|ausbeute|für|rendimiento|para|raciones|rendement|pour)\s*[:=-]?\s*(.+)$/i;
const READER_YIELD_PLAIN =
  /^\(?\s*(?:voor|for|serves|makes|für|para|pour)?\s*\d+(?:[.,-]\d+)?\s*(?:personen|persoon|pers\.?|porties?|couverts|covers|cover|people|persons|portions?|portionen|servings?|stück|stuks|st\.?|pieces|personas|raciones|porciones|comensales|personnes|parts|liter|l|kg|gram|g)\s*\)?\.?$/i;
const READER_META_LINE =
  /^(?:bereidingstijd|voorbereidingstijd|kooktijd|baktijd|oventijd|wachttijd|rusttijd|tijd|oven(?:temperatuur)?|temperatuur|moeilijkheid(?:sgraad)?|allergenen|houdbaarheid|bewaren|tip|tips|opmerking(?:en)?|let op|notitie|note)s?\s*[:=-]/i;

const READER_UNIT =
  '(?:g|gr|gm|gms|gram|grams|kg|kilo|mg|ml|cl|dl|l|ltr|liter|liters|deciliter|centiliter|milliliter|el|eetlepels?|tl|theelepels?|kl|koffielepels?|st|stuks?|stk|bosjes?|bos|takjes?|teentjes?|tenen|blaadjes?|blad|plakjes?|plakken|snufjes?|snuf|mespuntjes?|mespunt|scheutjes?|scheut|handjes?|handvol|blikjes?|blik|pakjes?|pak|zakjes?|kopjes?|kop|cups?|tbsp|tsp|oz|lb|stengels?|vellen|vel)';
// Ook een Zwitsers/Oostenrijks duizendtal met apostrof ("3'157", "1’260").
const READER_QTY =
  "(?:\\d{1,3}(?:['’]\\d{3})+|\\d+(?:[.,]\\d+)?(?:\\s*[-–/]\\s*\\d+(?:[.,]\\d+)?)?\\s*[½¼¾⅓⅔]?|[½¼¾⅓⅔])";
const READER_STARTS_WITH_QTY = new RegExp(`^${READER_QTY}\\s*(?:${READER_UNIT}\\b\\.?)?\\s*\\S`, 'i');
const READER_QUALITATIVE =
  /^(?:snufje|snuf|scheutje|scheut|mespunt(?:je)?|handje|handvol|beetje|wat|een paar|enkele|naar smaak|zout|peper|zout en peper|peper en zout|olie|olijfolie|boter|suiker|water|bloem)\b|\b(?:naar smaak|naar behoefte|eventueel|optioneel)\)?\.?$/i;
const READER_ARROWS = /^[↓↑→←⇓⇒\s]+$/;
const READER_BULLET = /^[-–•*·▪◦●]\s*/;
const READER_STEP_NUMBER = /^(?:stap\s*\d+\s*[:.)-]?|\d+\s*[.)]\s+(?=\D))\s*/i;
const READER_STARTS_WITH_TIME =
  /^\d+(?:[.,]\d+)?\s*(?:minuten|minuut|min\.?|uur|uren|seconden|sec\.?|dagen|dag|nachten|nacht|weken|graden)\b/i;
// Genummerde receptnaam zonder spatie, zoals koks die in een receptenboek zetten: "211.Aardappel crème",
// of zelfs zonder punt: "465Gado gado saus" (minstens twee cijfers en een hoofdletter erna).
const READER_NUMBERED_TITLE = /^(?:\d{1,4}\.(?=\p{L})|\d{2,4}(?=\p{Lu}\p{Ll}))/u;
// "Zachte" kop uit Word (vetgedrukt of kop 2/3): een receptnaam óf een onderdeel ("Deel 1", "Deeg").
// splitRecipeText beslist welke van de twee; daarna verdwijnt het teken.
const READER_SOFT_HEADING = /^#b\s+/;

// ---- Kleine hulpfuncties ----

function readerClean(line) {
  let x = String(line || '')
    .replace(/ /g, ' ')
    .replace(/\t+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  // Opmaak uit ChatGPT en andere markdown-tekst (2026-11-11): "**Ingredients**", "**Yield:** 40", "*(Source: …)*"
  // en een scheidingslijn "---". De tekst zelf blijft precies staan; alleen de opmaaktekens gaan weg.
  if (/^([-*_])(?:\s*\1){2,}$/.test(x)) return '';
  // Een tabelrij in markdown: "| 45g | Water |" wordt "45g Water"; de streepjesrij "|---|---|" valt weg.
  if (/^\|.*\|$/.test(x)) {
    if (/^[|\s:-]+$/.test(x)) return '';
    x = x
      .split('|')
      .map(c => c.trim())
      .filter(Boolean)
      .join(' ');
  }
  x = x.replace(/\*\*(?=\S)(.+?)(?<=\S)\*\*/g, '$1').replace(/__(?=\S)(.+?)(?<=\S)__/g, '$1');
  const italic = x.match(/^([*_])(?=\S)(.+?)(?<=\S)\1$/);
  if (italic) x = italic[2];
  return x.trim();
}

// Een notitie over de bron, geen ingrediënt of stap: "(Source: Omas Kochbuch)", "Bron: oma",
// "(No method provided.)", "(Summarised & standardised)". Gaat naar de beschrijving van het recept.
const READER_NOTE_LINE =
  /^\(?\s*(?:(?:source|bron|quelle|fuente|origine|from|uit)\s*:\s*\S.*|no (?:method|ingredients?|quantities)\b.*|summari[sz]ed\b.*|standardi[sz]ed\b.*|(?:already|these (?:come|recipes))\b.*)\)?\.?$/i;

function readerIsNote(line) {
  const x = readerClean(line);
  // Alleen een hele regel tussen haakjes, of een regel die met "Bron:" e.d. begint.
  return READER_NOTE_LINE.test(x) && (/^\(.*\)\.?$/.test(x) || /^(?:source|bron|quelle|fuente|origine)\s*:/i.test(x));
}

function readerNoteText(line) {
  return readerClean(line)
    .replace(/^\(\s*|\s*\)\.?$/g, '')
    .trim();
}

// Hoeveelheid achteraan ("Boter zacht 250 gm", "Eiwit 6 stuks", "Coconut cream – 400 ml"): vooraan zetten, zoals
// Savour en de omreken-tool het verwachten ("250 gm boter zacht"). Alleen als de regel eindigt op een hoeveelheid
// (eventueel met eenheid) en de naam zelf geen getal bevat, behalve een percentage ("Sahne 35% 3'157 g"); de woorden
// blijven dezelfde.
const READER_QTY_LAST = new RegExp(
  `^(\\p{L}(?:[^\\d½¼¾⅓⅔]|\\d+(?:[.,]\\d+)?\\s?%)*?)(?:\\s*[–—:-]\\s*|\\s+)(${READER_QTY}\\s*(?:${READER_UNIT}\\b\\.?)?)\\s*$`,
  'iu'
);
// Duits schrijft zelfstandige naamwoorden met een hoofdletter: "Senf 50 g" wordt "50 g Senf", niet "50 g senf".
// Duits als er minstens twee verschillende Duitse woorden in het recept staan.
function readerIsGerman(lines) {
  const words = lines
    .join(' ')
    .toLowerCase()
    .match(
      /(?<!\p{L})(?:und|für|mit|das|oder|zum|zur|auf|nicht|zucker|mehl|salz|pfeffer|eier|eigelb|eiweiß|milch|sahne|öl|essig|zwiebeln?|wasser|zutaten|zubereitung)(?!\p{L})/gu
    );
  return new Set(words || []).size >= 2;
}

function readerQtyFirst(line, keepCapital = false) {
  const x = String(line ?? '').trim();
  if (!x || READER_STARTS_WITH_QTY.test(x)) return x;
  const m = x.match(READER_QTY_LAST);
  if (!m) return x;
  let name = m[1].replace(/[\s–—:,-]+$/, '').trim();
  if (!/\p{L}{2}/u.test(name) || name.length > 60 || /[.!?]/.test(name)) return x;
  // "Eendenborsten à 200 gram" (per stuk), "lavas → 1/2", "Dragon, tijm 1-1": de hoeveelheid hoort niet bij de hele
  // naam. Dan laten we de regel liever zoals hij is.
  if (/(?:^|\s)(?:a|à|per|van|ca|circa|ongeveer|±|x|of|tot|ieder|elk|each)$/i.test(name) || /[,→=+*/;]/.test(name))
    return x;
  // Geen ingrediënt maar een temperatuur of tijd ("Oven 180", "Rusten 10 min").
  if (/\b(?:oven|temp|temperatuur|kern|graden|minuten|min|uur|uren|sec|rusten|bakken|garen|stand)\b/i.test(name))
    return x;
  // Eerste letter klein zoals in een gewone ingrediëntregel, behalve bij een afkorting ("BH").
  // (Niet bij een eigennaam: "Granny Smith appel" blijft zo.)
  if (!keepCapital && /^\p{Lu}\p{Ll}/u.test(name) && !/\s\p{Lu}/u.test(name))
    name = name[0].toLowerCase() + name.slice(1);
  return `${m[2].trim()} ${name}`;
}

// Alle ingrediënten aan één stuk op één regel (uit een PDF of samenvatting):
// "400ml coconut cream 200g green curry paste 2.5kg chicken breast" of
// "Coconut cream – 400 ml Green curry paste – 200 g Chicken breast – 2.5 kg".
// Alleen splitsen als het overduidelijk is (minstens drie ingrediënten met elk een hoeveelheid); de woorden
// blijven precies zoals ze er staan, er komt niets bij en er gaat niets af.
function readerSplitRunOn(line) {
  const x = readerClean(line);
  // Streepjes tussen ingrediënten op één regel, zoals op een kladje: "-500gr tomaat - 500gr venkel - 2 uien".
  // Alleen als elk stuk met een hoeveelheid begint en een woord heeft; "1,2 - 1,5g agar" (een bereik) blijft heel.
  const byDash = x
    .replace(READER_BULLET, '')
    .split(/\s+[-–—•·]\s*(?=[\d½¼¾])/)
    .map(p => p.trim());
  if (byDash.length >= 2 && byDash.every(p => READER_STARTS_WITH_QTY.test(p) && /\p{L}{2}/u.test(p) && p.length <= 70))
    return byDash;
  if (x.length < 25 || /\p{L}[.!?]\s+\p{L}/u.test(x) || /[.!?]$/.test(x)) return [x];
  const qty = `${READER_QTY}\\s*(?:${READER_UNIT}\\b\\.?)?`;
  // Nooit splitsen binnen haakjes: "750 gram avocado (vruchtvlees van 20 stuks, 15 minuten gegaard)".
  let depth = 0;
  const masked = [...x]
    .map(ch => (ch === '(' ? (depth++, ch) : ch === ')' ? (depth--, ch) : depth > 0 ? '_' : ch))
    .join('');
  // Ingrediënten met komma's ertussen, zoals ChatGPT ze op één regel zet: "1 bloemkool, 1 ui, 50 g boter, zout".
  // Alleen bij minstens drie korte stukken waarvan de meeste met een hoeveelheid beginnen; "1 tonkaboon, geraspt"
  // en "nootmuskaat, zout, peper" blijven zo heel. De komma's zelf verdwijnen, de woorden niet.
  const commaCuts = [...masked.matchAll(/,\s*/g)];
  if (commaCuts.length >= 2) {
    const pieces = [];
    let from = 0;
    for (const m of commaCuts) {
      pieces.push(x.slice(from, m.index).trim());
      from = m.index + m[0].length;
    }
    pieces.push(x.slice(from).trim());
    const withQty = pieces.filter(p => READER_STARTS_WITH_QTY.test(p)).length;
    if (
      pieces.every(p => p && p.length <= 60 && /\p{L}/u.test(p)) &&
      READER_STARTS_WITH_QTY.test(pieces[0]) &&
      withQty >= 3 &&
      withQty * 2 > pieces.length
    )
      return pieces;
  }
  const cuts = [
    ...masked.matchAll(new RegExp(`\\s+(?=${qty}\\s*[\\p{L}(])(?!${READER_QTY}\\s*(?:inch|cm|mm)\\b)`, 'giu'))
  ].map(m => m.index);
  const qtyFirst = [0, ...cuts]
    .map((from, i) => x.slice(from, i < cuts.length ? cuts[i] : x.length).trim())
    .filter(Boolean)
    // "Zest of" + "10 oranges": eindigt een stuk op een voorzetsel, dan hoort het volgende erbij.
    .reduce((out, p) => {
      if (out.length && /\b(?:of|van|von|de|du|des|der|met|with|mit|from|uit)$/i.test(out[out.length - 1]))
        out[out.length - 1] += ` ${p}`;
      else out.push(p);
      return out;
    }, []);
  if (
    READER_STARTS_WITH_QTY.test(x) &&
    qtyFirst.length >= 3 &&
    qtyFirst.every(
      p => READER_STARTS_WITH_QTY.test(p) && !READER_STARTS_WITH_TIME.test(p) && p.length <= 70 && /\p{L}{2}/u.test(p)
    )
  )
    return qtyFirst;
  // Knippen na "– 300 g" (eventueel met een opmerking tussen haakjes erachter) als er een hoofdletter volgt.
  // Nooit een eenheid aan het eind afknippen ("Oats – 300" + "g"): daarom geen eenheid direct na de knip, en
  // de hoofdletter wordt apart gecontroleerd (met de vlag i telt \p{Lu} ook kleine letters mee).
  const nameFirst = x
    .replace(
      new RegExp(`([–—]\\s*${qty}(?:\\s*\\([^()]*\\))?)\\s+(?!${READER_UNIT}\\b)(?=(\\p{L}))`, 'giu'),
      (m, head, next) => (/\p{Lu}/u.test(next) ? `${head}\n` : m)
    )
    .split('\n');
  // Elk stuk precies één streepje: anders hoort er iets bij dat de lezer niet zeker weet, en blijft de regel heel.
  if (
    nameFirst.length >= 3 &&
    nameFirst.every(
      p => /^\p{L}/u.test(p) && (p.match(/[–—]/g) || []).length === 1 && /[–—]\s*\S/.test(p) && p.length <= 70
    )
  )
    return nameFirst;
  return [x];
}

// Regels opschonen en een kopje met tekst erachter ("Bereiding: Meng alles.") in twee regels splitsen.
function readerLines(text) {
  return (Array.isArray(text) ? text : String(text || '').split(/\r?\n/)).map(readerClean).flatMap(l => {
    // Markdown-kop: "# Ingredients", "#### Method" of "## Yield: 4" is een gewoon kopje; een andere kop
    // ("#### Sauce") wordt een kop van hoogstens niveau 3 (receptnaam of onderdeel, zie splitRecipeText).
    const md = l.match(/^#{1,6}\s+(\S.*)$/);
    if (md) {
      const rest = readerClean(md[1]);
      if (readerIsHeading(rest) || READER_INLINE_HEADING.test(rest) || readerYieldFrom(rest)) l = rest;
      else if (/^#{4,6}\s/.test(l)) l = `### ${rest}`;
    }
    const m = l.match(READER_INLINE_HEADING);
    if (m) return [m[1], ...readerSplitRunOn(m[2].trim())];
    return readerSplitRunOn(l);
  });
}

// Opbrengst uit een ingrediëntenkopje ("Ingrediënten (4 personen)", "Ingrediënten voor 4 personen").
function readerHeadingYield(match) {
  const inside = match && (match[1] || match[2]);
  if (!inside) return '';
  return match[2] ? inside.trim() : readerYieldFrom(inside);
}

function readerIsHeading(line) {
  return READER_INGREDIENTS_HEADING.test(line) || READER_STEPS_HEADING.test(line);
}

// Stapnummer of opsommingsteken weg: Savour nummert de stappen zelf.
function readerCleanStep(line) {
  return line.replace(READER_BULLET, '').replace(READER_STEP_NUMBER, '');
}

// Een zin (stap) eindigt op een punt, bevat twee zinnen ("Opkoken, rest erin oplossen. 50 gram per glas")
// of is lang; een ingrediënt is kort en zonder punt.
function readerLooksLikeSentence(line) {
  return /[.!?]$/.test(line) || line.length > 70 || (line.length > 30 && /\p{L}[.!?]\s+\S/u.test(line));
}

// Keukenwerkwoorden. In koksnotities staat het werkwoord vaak achteraan ("Fijn draaien in de cutter",
// "Room en kardemom laten trekken"); zo herkent de lezer een stap ook zonder punt.
const READER_KITCHEN_VERB =
  /\b(?:(?:op|af|in|door|aan|bij|uit|terug|los|fijn|kort|koud)?(?:koken|draaien|mengen|zeven|bakken|braden|garen|roeren|kloppen|spatelen|snijden|schillen|smelten|verwarmen|oplossen|toevoegen|trekken|koelen|vriezen|ontdooien|vacumeren|vacümeren|frituren|cutteren|blenden|mixen|pureren|pocheren|stomen|roosteren|karamelliseren|monteren|binden|afbinden|afblussen|blussen|marineren|wellen|weken|zetten|spuiten|maken|strooien|bestrooien|smeren|insmeren|uitsmeren|steken|uitsteken|vullen|rollen|drogen|laten|brengen|halen|doen|gieten|storten|dresseren|serveren|bekleden|leggen|schrapen|spoelen|deppen|vouwen|wassen|schoonmaken|fruiten|raspen|hakken|snipperen|persen|wegen|verdelen|portioneren|bestrijken|oprollen|inpakken|uitrekken|opwarmen|afdekken)\b)/i;

// Sterk signaal voor een ingrediënt: opsommingsteken, begint met een hoeveelheid of is kwalitatief
// ("zout naar smaak"), en is geen zin.
function readerIsIngredientLine(line) {
  const x = line.replace(READER_BULLET, '');
  if (!x || READER_STEP_NUMBER.test(line) || READER_NUMBERED_TITLE.test(x)) return false;
  // "2 minuten doorkoken", "1 nacht marineren": een tijd is geen hoeveelheid.
  if (READER_STARTS_WITH_TIME.test(x)) return false;
  // "mosterdzaad, peperkorrel, koriander, laurier, kruidnagel, knoflook": een opsomming is één ingrediëntregel.
  if ((x.match(/,/g) || []).length >= 4 && !/[.!?]$/.test(x) && !READER_KITCHEN_VERB.test(x)) return true;
  // "100 verse gember in de blender met de suiker doordraaien. Vervolgens alles …": meerdere zinnen of heel
  // lang is bereiding, ook als de regel met een hoeveelheid begint.
  if (x.length > 90 || /\p{L}[.!?]\s+\p{L}/u.test(x)) return false;
  // Een zin is bereiding ("Boter smelten in een pan."), behalve iets korts als "250 g boter.".
  if (/[.!?]$/.test(x) && !(READER_STARTS_WITH_QTY.test(x) && x.length <= 30)) return false;
  if (READER_BULLET.test(line) || READER_STARTS_WITH_QTY.test(x)) return true;
  // "Olie kruiden en pepers in robokook draaien. Alles mengen…" en "Suiker koken tot 121c en erbij gieten"
  // beginnen met een ingrediënt, maar zijn een stap.
  if (READER_KITCHEN_VERB.test(x) && (/\d/.test(x) || x.split(/\s+/).length >= 5)) return false;
  return READER_QUALITATIVE.test(x) && x.length <= 50 && !/[.!?]\s/.test(x);
}

// Regel zonder hoeveelheid die op een werkwoord lijkt: "Alles koud mengen", "Mixen met staafmixer",
// "Opkoken tot 116C". Zonder kopjes kan de lezer dan niet zeker zijn dat het een ingrediënt is.
function readerLooksLikeStepStart(line) {
  const first = line
    .replace(READER_BULLET, '')
    .split(/\s+/)[0]
    .toLowerCase()
    .replace(/[^\p{L}]+$/u, '');
  // Ook "Daarna onderstaande toevoegen", "Wanneer ingekookt afmaken met": stappen die met een tijdwoord beginnen.
  const stepWords = ['alles', 'daarna', 'dan', 'wanneer', 'als', 'eerst', 'vervolgens', 'tot', 'nu', 'zodra'];
  return !READER_STARTS_WITH_QTY.test(line) && (stepWords.includes(first) || (first.length >= 5 && /en$/.test(first)));
}

// Zeker een stap, ook zonder punt: begint met "Alles", of noemt een temperatuur of tijd zonder met een
// hoeveelheid te beginnen ("Bakken op 240C", "Siroop inkoken tot 107C", "Alles in blender").
// In het Engels staat het werkwoord vooraan ("Bring to full pressure", "reduce to 1000g"). Alleen met een verbindingswoord
// erbij: "Mix spice" en "Strain yoghurt" kunnen ook een ingrediënt zijn.
const READER_ENGLISH_STEP =
  /^(?:all (?:the )?ingredients\b|(?:add|bake|blend|blitz|boil|braise|bring|chill|combine|cook|cool|cover|cut|drain|fold|fry|heat|infuse|leave|melt|mix|pass|place|pour|pre-?heat|put|reduce|remove|roast|season|seal|simmer|soak|stir|strain|sweat|toast|transfer|whisk)\b(?! of\b).*\b(?:to|the|for|in|into|on|onto|with|until|and|all|through|over|from|by|down|off|it|them)\b)/i;
function readerIsSureStep(line) {
  if (READER_STARTS_WITH_QTY.test(line) && !READER_STARTS_WITH_TIME.test(line)) return false;
  return (
    /^alles\b/i.test(line) ||
    READER_ENGLISH_STEP.test(line) ||
    READER_KITCHEN_VERB.test(line) ||
    READER_STARTS_WITH_TIME.test(line) ||
    /\d\s*(?:°|’|')?\s*c\b/i.test(line) ||
    /\b\d+\s*(?:minuten|min|uur|seconden|sec)\b/i.test(line)
  );
}

// Waarschijnlijk een stap zonder punt: een werkwoord vooraan en minstens drie woorden ("Mengen en koud zetten"),
// of een langere regel die op een werkwoord eindigt ("Werkbank bekleden met folie hierop zijde zalm leggen").
function readerLooksLikeStepLine(line) {
  const words = line.split(/\s+/);
  const last = (words[words.length - 1] || '').toLowerCase().replace(/[^\p{L}]+$/u, '');
  return (
    readerIsSureStep(line) ||
    (readerLooksLikeStepStart(line) && words.length >= 3) ||
    (!READER_STARTS_WITH_QTY.test(line) &&
      !line.includes(',') &&
      words.length >= 5 &&
      last.length >= 5 &&
      /en$/.test(last))
  );
}

// In Word of PDF afgebroken zinnen weer aan elkaar: een stap die niet eindigt op een leesteken en eindigt op een
// komma of een verbindingswoord ("…garen op 54c voor" + "een half uur."), of waarvan de volgende regel met
// "en", "tot", … begint ("…met marinade" + "en 1 nacht marineren"). Een onderdeelkopje ("Deeg:") blijft los.
// Ook in het Engels ("…brew into a" + "cozy mug"), na een getal ("…and 1/4" + "cup of milk") en binnen open
// haakjes ("(or brew into a" + "cozy mug …)"), als de volgende regel met een kleine letter begint.
const READER_JOIN_END =
  /(?:,|\b(?:met|en|op|in|van|de|het|een|tot|voor|uit|om|te|aan|naar|bij|door|als|of|zodat|totdat|onder|over|zonder|tegen|tijdens|a|an|the|and|or|with|into|onto|for|to|on|at|from|your|until|about|than))$/i;
const READER_JOIN_START = /^(?:en|of|tot|totdat|zodat|maar|and|or|until|but)\b/;
function readerJoinBrokenSteps(steps) {
  const out = [];
  for (const s of steps) {
    const prev = out[out.length - 1];
    const openParen = prev && (prev.match(/\(/g) || []).length > (prev.match(/\)/g) || []).length;
    const canJoin =
      prev &&
      !/[.!?;:]$/.test(prev) &&
      /^[\p{Ll}\d]/u.test(s) &&
      (READER_JOIN_END.test(prev) ||
        READER_JOIN_START.test(s) ||
        ((openParen || /[\d½¼¾⅓⅔]$/.test(prev)) && /^\p{Ll}/u.test(s)));
    if (canJoin) out[out.length - 1] = `${prev} ${s}`;
    else out.push(s);
  }
  return out;
}

// Onderdeel van een samengesteld recept ("147.Aardappelstrudel" met daaronder "Deeg" en "Vulling"); zie splitRecipeText.
const READER_PART_MARK = /^#part\s+/;
// Tips na de bereiding (2026-11-30): na een lege regel een alinea die begint als een tip of variatie ("As written,
// this drink is super creamy…", "For a lighter version…", "If you want…"). Alles vanaf daar gaat naar de
// beschrijving, woord voor woord, in plaats van als extra stappen in de bereiding. splitRecipeText zet het teken.
const READER_TIPS_MARK = '#tips';
const READER_TIP_START =
  /^(?:as written\b|tips?\b|notes?\b|variations?\b|substitutions?\b|make ahead\b|storage\b|to store\b|for a (?:less|more|lighter|richer|sweeter|stronger|vegan|vegetarian)\b|if you (?:want|prefer|like)\b|you can (?:also|use|swap|replace|make)\b|serving suggestions?\b)/i;

function readerYieldFrom(line) {
  if (READER_YIELD_PLAIN.test(line)) return line.replace(/^\(|\)\.?$/g, '').trim();
  const m = line.match(READER_YIELD_LABEL);
  if (m && /\d/.test(m[1]) && line.length <= 60) {
    // "Voor de saus" is geen opbrengst; "Voor 4 personen" wel. Zo ook "for", "für", "para" en "pour".
    if (/^(?:voor|for|für|para|pour)\b/i.test(line) && !/^(?:voor|for|für|para|pour)\s+\d/i.test(line)) return '';
    return /^(?:voor|for|für|para|pour)\s/i.test(line) ? line : m[1].trim();
  }
  return '';
}

// Nummer uit een receptenboek vóór de naam: "10.Asperges koken", "131. Witlof", "7) Saus", "12 - Jus",
// "465Gado gado saus". Niet: "12-uurs varkensbuik", "1.5 kg …", "3 kruiden" of "7Up".
const READER_TITLE_NUMBER = /^\d{1,4}\s*[.)]\s*(?=\D)|^\d{1,4}\s+[-–]\s+|^\d{2,4}(?=\p{Lu}\p{Ll})/u;

function stripTitleNumber(t) {
  const x = String(t || '').trim();
  const stripped = x.replace(READER_TITLE_NUMBER, '').trim();
  return stripped || x;
}

// Receptnaam opschonen: "1. Beurre blanc", "# Beurre blanc", "Recept: Beurre blanc".
function cleanBatchTitle(t) {
  return readerClean(t)
    .replace(/^#{1,3}\s*/, '')
    .replace(/^(?:recept|recipe)\s*[:#-]\s*/i, '')
    .replace(READER_TITLE_NUMBER, '')
    .replace(/^[-–•*]\s*/, '')
    .replace(/([^.])\.$/, '$1')
    .trim();
}

// Lijkt deze regel op een receptnaam? Kort, geen hoeveelheid, geen zin, geen kopje.
function readerLooksLikeTitle(line) {
  const x = readerClean(line);
  if (!x || x.length > 80 || x.length < 2) return false;
  if (readerIsHeading(x) || READER_META_LINE.test(x) || readerYieldFrom(x)) return false;
  if (/^#{1,3}\s+\S/.test(x)) return true;
  // "488.Algenpoeder crumble." : een genummerde naam met een punt erachter is nog steeds een naam.
  if (/[.!?;,:]$/.test(x) && !(READER_NUMBERED_TITLE.test(x) && x.length <= 60 && /[^.]\.$/.test(x))) return false;
  return !readerIsIngredientLine(x);
}

// Ook gebruikt om lange teksten op een receptgrens in stukken te knippen (zie import.js).
function looksLikeRecipeHeading(line, nextLine = '') {
  const x = readerClean(line);
  // "# Ingredients" of "## Method" is een kopje binnen een recept, geen nieuw recept: daar nooit knippen.
  const md = x.match(/^#{1,6}\s+(\S.*)$/);
  if (md) {
    const rest = readerClean(md[1]);
    return !(readerIsHeading(rest) || READER_INLINE_HEADING.test(rest) || readerYieldFrom(rest));
  }
  if (/^(?:recept|recipe)\s*[:#-]/i.test(x)) return true;
  const next = readerClean(nextLine);
  return readerLooksLikeTitle(x) && (READER_INGREDIENTS_HEADING.test(next) || readerIsIngredientLine(next));
}

// ---- Eén recept uit een blok regels ----

// Opbrengst tussen haakjes achter de naam: "(voor 4 personen)", "(5 potten)", "(per zijde zalm 4/5)",
// "(1 recept = 50 kleine ringen)". Niet: "(vega versie)" of "(Boiron)" (geen getal).
function readerTitleYield(inside) {
  const x = readerClean(inside);
  if (readerYieldFrom(x)) return readerYieldFrom(x);
  if (x.length <= 40 && /\d/.test(x) && (/^\d/.test(x) || /^per\s/i.test(x) || /=/.test(x))) return x;
  return '';
}

// Samengesteld recept (onderdelen met "#part "): elk onderdeel apart lezen en samenvoegen, met de naam van het
// onderdeel als kopje boven de ingrediënten en boven de bereiding ("Deeg:", zoals bij "Deel 1:").
function parseCompositeBlock(lines) {
  const parts = [];
  let current = null;
  for (const l of lines.slice(1)) {
    if (READER_PART_MARK.test(l)) {
      current = { name: l.replace(READER_PART_MARK, '').replace(/:$/, '').trim(), lines: [] };
      parts.push(current);
    } else {
      if (!current) {
        current = { name: '', lines: [] };
        parts.push(current);
      }
      current.lines.push(l);
    }
  }
  const head = parseRecipeBlock([lines[0]]) || { title: cleanBatchTitle(lines[0]), yield: '' };
  const read = parts.map(p => ({ name: p.name, r: parseRecipeBlock([p.name || head.title, ...p.lines]) }));
  const ingredients = [];
  const steps = [];
  const described = [];
  let yieldText = head.yield || '';
  const rank = { high: 2, medium: 1, low: 0 };
  let confidence = 'high';
  for (const { name, r } of read) {
    if (!r) continue;
    if (!yieldText && r.yield) yieldText = r.yield;
    if (r.description) described.push(r.description);
    if (r.ingredients.length) ingredients.push(...(name ? [`${name}:`] : []), ...r.ingredients);
    if (r.steps.length) steps.push(...(name ? [`${name}:`] : []), ...r.steps);
    // Een onderdeel zonder ingrediënten (alleen bereiding) maakt het geheel niet onzeker.
    const c = !r.ingredients.length && r.steps.length ? 'high' : r.readerConfidence;
    if (rank[c] < rank[confidence]) confidence = c;
  }
  return {
    title: head.title,
    ingredients,
    steps,
    yield: yieldText,
    ...(described.length ? { description: described.join(' · ') } : {}),
    readerConfidence: ingredients.length || steps.length ? confidence : 'low',
    source: lines.map(l => l.replace(READER_PART_MARK, '')).join('\n')
  };
}

// Ingrediënten zonder opsommingsteken en daarna regels mét ("500g Water" en dan "- Clean and cut the shallots"):
// de opsomming is de bereiding, ook zonder punt en zonder kopje. Niet bij een hoeveelheid of een paar losse woorden
// ("- zeezout"). Ook een regel die de oven voorverwarmt is nooit een ingrediënt.
function readerIsBulletStep(line, bare) {
  const x = line.replace(READER_BULLET, '');
  if (!bare || READER_STARTS_WITH_QTY.test(x)) return false;
  if (/^(?:pre-?\s?heat\b|(?:verwarm|heiz)\b.*\b(?:oven|ofen)\b)/i.test(x)) return true;
  return READER_BULLET.test(line) && x.split(/\s+/).length >= 3;
}

function parseRecipeBlock(block) {
  const lines0 = readerLines(block).filter(Boolean);
  // Markeringen van readerPercentSheets: twijfel en notities (zoals "26 brix") voor de beschrijving.
  // Losse pijltjes op een kladje ("↓") zeggen alleen dat er een volgorde is: geen ingrediënt, wel reden om na te kijken.
  const doubt = lines0.includes(READER_DOUBT_MARK) || lines0.some(l => READER_ARROWS.test(l));
  const fromSheet = lines0.includes(READER_SHEET_MARK);
  const marked = lines0.filter(l => READER_NOTE_MARK.test(l)).map(l => l.replace(READER_NOTE_MARK, ''));
  const all = lines0.filter(
    l => l !== READER_DOUBT_MARK && l !== READER_SHEET_MARK && !READER_NOTE_MARK.test(l) && !READER_ARROWS.test(l)
  );
  if (!all.length) return null;
  if (all.some(l => READER_PART_MARK.test(l))) {
    const whole = parseCompositeBlock(all);
    const description = [...marked, whole.description].filter(Boolean).join(' · ');
    return {
      ...whole,
      ...(description ? { description } : {}),
      readerConfidence: doubt && whole.readerConfidence === 'high' ? 'medium' : whole.readerConfidence
    };
  }
  // Notities over de bron ("(Source: …)", "(No method provided.)") zijn geen ingrediënt of stap.
  const tipsAt = all.indexOf(READER_TIPS_MARK);
  const tips = tipsAt > 0 ? readerJoinBrokenSteps(all.slice(tipsAt + 1)) : [];
  const body = tipsAt > 0 ? all.slice(0, tipsAt) : all;
  const notes = [...marked, ...body.slice(1).filter(readerIsNote).map(readerNoteText), ...tips];
  const lines = [body[0], ...body.slice(1).filter(l => !readerIsNote(l))];
  let title = cleanBatchTitle(lines[0]);
  let yieldText = '';
  // "Beurre blanc (voor 4 personen)", "Cacaosorbetijs (5 potten)": opbrengst tussen haakjes in de titel.
  const inTitle = title.match(/\s*\(([^)]*\d[^)]*)\)\s*$/);
  if (inTitle && readerTitleYield(inTitle[1])) {
    yieldText = readerTitleYield(inTitle[1]);
    title = title.slice(0, inTitle.index).trim();
  }
  const rest = lines.slice(1);
  const ingredients = [];
  const steps = [];
  const intro = [];
  const hasIngredientsHeading = rest.some(l => READER_INGREDIENTS_HEADING.test(l));
  const hasStepsHeading = rest.some(l => READER_STEPS_HEADING.test(l));
  let cleanWithoutHeadings = false;
  let onlyClearSteps = false;
  let headingsLookWrong = false;

  if (hasIngredientsHeading || hasStepsHeading) {
    // Met kopjes: de kopjes bepalen waar alles hoort.
    let mode = hasIngredientsHeading ? 'before' : 'ingredients';
    let bare = false; // alle ingrediënten tot nu toe staan zonder opsommingsteken
    for (const l of rest) {
      const ingHead = l.match(READER_INGREDIENTS_HEADING);
      if (ingHead) {
        if (!yieldText) yieldText = readerHeadingYield(ingHead);
        mode = 'ingredients';
        continue;
      }
      if (READER_STEPS_HEADING.test(l)) {
        mode = 'steps';
        continue;
      }
      if (mode !== 'steps' && !yieldText && readerYieldFrom(l)) {
        yieldText = readerYieldFrom(l);
        continue;
      }
      if (mode === 'before') intro.push(l);
      else if (mode === 'ingredients') {
        // Zonder kopje "Bereiding": de eerste echte zin na de ingrediënten begint de bereiding.
        if (!hasStepsHeading && ingredients.length && readerLooksLikeSentence(l) && !readerIsIngredientLine(l)) {
          mode = 'steps';
          steps.push(readerCleanStep(l));
        } else if (!hasStepsHeading && readerIsBulletStep(l, bare)) {
          mode = 'steps';
          steps.push(readerCleanStep(l));
        } else if (READER_META_LINE.test(l)) intro.push(l);
        // Alleen een kopje "Werkwijze": een duidelijke stap ervóór ("Au bain-marie verwarmen tot 40c") is geen ingrediënt.
        else if (!hasIngredientsHeading && readerIsSureStep(l) && !readerIsIngredientLine(l)) intro.push(l);
        else {
          bare = !READER_BULLET.test(l) && (bare || !ingredients.length);
          ingredients.push(l.replace(READER_BULLET, ''));
        }
      } else steps.push(readerCleanStep(l));
    }
    // Staan onder "Bereiding" vooral ingrediëntregels ("- 2 L JDV", "- 4 kg ui"), dan klopt het kopje in de
    // bron waarschijnlijk niet: twijfel, ook al zijn er kopjes.
    const ingredientLikeSteps = steps.filter(readerIsIngredientLine).length;
    headingsLookWrong = ingredientLikeSteps >= 2 && ingredientLikeSteps * 2 > steps.length;
    // Staat er onder "Bereiding" uitsluitend ingrediënten ("Albufeira saus": kopje op de verkeerde plek), dan
    // horen ze bij de ingrediënten en heeft het recept geen bereiding. Dat is duidelijk, dus geen twijfel.
    if (headingsLookWrong && ingredientLikeSteps === steps.length) {
      ingredients.push(...steps.map(s => s.replace(READER_BULLET, '')));
      steps.length = 0;
      headingsLookWrong = false;
    }
  } else {
    // Zonder kopjes: alles tot en met het laatste duidelijke ingrediënt hoort bij de ingrediënten
    // (zinnen daartussen zijn een inleiding), alles daarna is bereiding.
    const kinds = rest.map(l => {
      if (!yieldText && readerYieldFrom(l)) return 'yield';
      if (READER_META_LINE.test(l)) return 'meta';
      if (readerIsIngredientLine(l)) return 'ingredient';
      if (READER_STEP_NUMBER.test(l) || readerLooksLikeSentence(l)) return 'step';
      if (readerLooksLikeStepLine(l)) return 'stepish';
      return 'short';
    });
    let lastIngredient = -1;
    kinds.forEach((k, i) => {
      if (k === 'ingredient') lastIngredient = i;
    });
    // Korte regels direct na het laatste ingrediënt ("olijfolie", "zout") horen er nog bij.
    while (kinds[lastIngredient + 1] === 'short') lastIngredient++;
    // Zeker zonder kopjes: elke regel tussen de ingrediënten is duidelijk een ingrediënt ("bieslook",
    // "zout en peper") of duidelijk een stap: een zin met punt ("Dit opkoken.") of een zekere stap
    // ("Bakken op 240C"). Twijfel bij een stap zonder punt ("Mengen en koud zetten", "aardappels koken, afgieten").
    cleanWithoutHeadings = rest.every((l, i) => {
      const k = kinds[i];
      if (i > lastIngredient || k === 'yield') return true;
      if (k === 'step') return /[.!?:]$/.test(l) || l.length > 70;
      // "Wanneer ingekookt afmaken met" (of "Toevoegen:") gevolgd door nog meer ingrediënten: duidelijk.
      if (k === 'stepish') return readerIsSureStep(l) || (/(?:\bmet|:)$/i.test(l) && kinds[i + 1] === 'ingredient');
      if (readerLooksLikeStepStart(l)) return false;
      return k === 'ingredient' || (k === 'short' && !l.includes(',') && l.split(/\s+/).length <= 4);
    });
    // Recept van alleen bereiding ("Ananas konfijt": de bron heeft geen ingrediëntenlijst): zeker als
    // elke regel duidelijk een stap is. De lezer laat dan niets weg en verzint niets.
    onlyClearSteps =
      lastIngredient === -1 &&
      rest.length > 0 &&
      rest.every(
        (l, i) => ['step', 'meta', 'yield'].includes(kinds[i]) || (kinds[i] === 'stepish' && readerIsSureStep(l))
      );
    rest.forEach((l, i) => {
      const k = kinds[i];
      if (k === 'yield' && !yieldText) yieldText = readerYieldFrom(l);
      else if (i <= lastIngredient) {
        if (k === 'ingredient' || k === 'short') ingredients.push(l.replace(READER_BULLET, ''));
        // "papje maken met" + nieuwe ingrediënten: blijft een eigen regel, niet vastgeplakt aan de volgende stap.
        else intro.push(/\bmet$/i.test(l) && kinds[i + 1] === 'ingredient' ? `${l}:` : l);
      } else steps.push(readerCleanStep(l));
    });
  }

  // Inleiding en notities (bijv. "Oven: 180 °C") gaan voorop in de bereiding, zodat niets verloren gaat.
  // In Word afgebroken zinnen worden weer één stap.
  const allSteps = readerJoinBrokenSteps([...intro.map(l => l.replace(READER_BULLET, '')), ...steps].filter(Boolean));
  const name = title || 'Onbenoemd recept';
  const structured =
    ((hasIngredientsHeading || hasStepsHeading) && !headingsLookWrong) || cleanWithoutHeadings || fromSheet;
  const read = onlyClearSteps
    ? 'high'
    : !ingredients.length
      ? 'low'
      : structured
        ? 'high'
        : allSteps.length
          ? 'medium'
          : 'low';
  // Eerlijke zekerheid (2026-12-04): regels van alleen getallen ("60,0 2400") zijn geen ingrediënt dat de lezer
  // begrijpt; zijn het alle regels, dan weet hij het niet. Een "totaal" zonder getal of een twijfel uit een
  // %-gram-blad maakt het recept ook nooit zeker.
  const numbersOnly = ingredients.filter(l => !/\p{L}/u.test(l)).length;
  // Ook een regel "totaal 100 1000" die tussen de ingrediënten blijft staan (dagrapport 06-12-2026).
  const looseTotal = ingredients.some(l => /^(?:totaal|total|gesamt|summe)(?:$|[\s:]+[\d.,\s]*$)/i.test(l.trim()));
  const confidence =
    numbersOnly && numbersOnly === ingredients.length
      ? 'low'
      : (numbersOnly || looseTotal || doubt) && read === 'high'
        ? 'medium'
        : read;
  // source: de oorspronkelijke regels, zodat Savour alleen twijfelgevallen opnieuw (met AI) kan laten lezen.
  return {
    title: name,
    ingredients,
    steps: allSteps,
    yield: yieldText,
    ...(notes.length ? { description: notes.join(' · ') } : {}),
    readerConfidence: confidence,
    source: all.join('\n')
  };
}

// ---- Kleine tikfouten zelf verbeteren ----
//
// Alleen fouten die zeker zijn, en altijd zichtbaar voor de chef (r.fixes: [{ from, to }]):
// 1. letter o in een getal: "14oc" → "140c", "1oo gram" → "100 gram";
// 2. vergeten spatie na een eenheid: "600 gramkippenfond" → "600 gram kippenfond";
// 3. alleen in titel en ingrediënten: een woord (7+ letters) dat één letter afwijkt van een woord dat in hetzelfde document vaak voorkomt (of een
//    bekend keukenwoord is), terwijl het zelf maar één keer voorkomt: "buikspel" → "buikspek".

const READER_O_IN_NUMBER =
  /\b(\d+[oO][\doO]*)(?=\s*(?:°|c\b|graden|gram|gr\b|g\b|ml\b|cl\b|dl\b|kg\b|kilo|liter|min\b|minuten|sec|%))/gi;
const READER_GLUED_UNIT =
  /(\d(?:[.,]\d+)?\s*)(gram|kilo|liter|deciliter|centiliter|milliliter|stuks|eetlepels?|theelepels?|blaadjes|takjes|teentjes)(\p{L}{4,})/giu;
const READER_UNIT_WORD = new RegExp(`^${READER_UNIT}$`, 'i');

function readerWordsOf(text) {
  return String(text || '').match(/\p{L}+/gu) || [];
}

// Eén letter anders (vervangen) of twee buren omgewisseld; hoofdletters tellen niet.
// Niet: een accent weghalen ("fraîche" → "fraiche") of een klinker aan het eind wisselen
// ("albumine" / "albumina", "amarene" / "amarena"): dat zijn allebei bestaande spellingen.
function readerOneLetterOff(a, b) {
  if (a.length !== b.length || a === b) return false;
  const diff = [];
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) diff.push(i);
  if (diff.length === 1) {
    const [i] = diff;
    if (a[i].normalize('NFD')[0] === b[i] && a[i] !== b[i]) return false;
    if (i === a.length - 1 && /[aeiou]/.test(a[i]) && /[aeiou]/.test(b[i])) return false;
    return true;
  }
  return diff.length === 2 && diff[1] === diff[0] + 1 && a[diff[0]] === b[diff[1]] && a[diff[1]] === b[diff[0]];
}

// Maakt de woordenlijst voor regel 3: woorden uit de hele bron met hoe vaak ze voorkomen, plus bekende keukenwoorden.
function readerVocabulary(sourceText, knownWords = []) {
  const counts = new Map();
  for (const w of readerWordsOf(sourceText)) {
    const k = w.toLowerCase();
    counts.set(k, (counts.get(k) || 0) + 1);
  }
  const known = new Set(knownWords.flatMap(readerWordsOf).map(w => w.toLowerCase()));
  return { counts, known };
}

// Keukenwoorden die in echte receptbestanden vaak verkeerd geschreven staan. Alleen hele woorden; de
// hoofdletter blijft zoals de kok hem schreef. Elke verbetering is zichtbaar in de controle (fixes).
const READER_KNOWN_MISSPELLINGS = {
  vinaigraitte: 'vinaigrette',
  vinaigrete: 'vinaigrette',
  vinaigraite: 'vinaigrette',
  mousee: 'mousse',
  mouse: 'mousse',
  patiserrie: 'patisserie',
  patisserrie: 'patisserie',
  patiserie: 'patisserie',
  bavorois: 'bavarois',
  baveroise: 'bavaroise',
  cremeaux: 'crémeux',
  tuille: 'tuile',
  tuilles: 'tuiles',
  duxcelle: 'duxelles',
  duxelle: 'duxelles',
  putanesca: 'puttanesca',
  rozeval: 'roseval',
  alceto: 'aceto',
  gastronorn: 'gastronorm',
  rawitt: 'rawit'
};
// Geen lookbehind (oudere Safari op iPhone kent die niet): het teken vóór het woord vangen we mee en zetten we terug.
const READER_MISSPELLING_WORD = new RegExp(
  `(^|[^\\p{L}])(${Object.keys(READER_KNOWN_MISSPELLINGS).join('|')})(?![\\p{L}])`,
  'giu'
);

function readerFixKnownMisspellings(text, fixes) {
  return text.replace(READER_MISSPELLING_WORD, (match, before, word) => {
    let to = READER_KNOWN_MISSPELLINGS[word.toLowerCase()];
    if (word === word.toUpperCase()) to = to.toUpperCase();
    else if (word[0] === word[0].toUpperCase()) to = to[0].toUpperCase() + to.slice(1);
    fixes.push({ from: word, to });
    return before + to;
  });
}

// words: false voor de bereiding. Daar staan veel werkwoorden die één letter van elkaar verschillen en
// allebei kloppen ("uitrekken" / "uitlekken", "opvangen" / "ophangen"); daar verbeteren we alleen getallen.
function readerFixText(text, vocab, fixes, words = true) {
  let out = readerFixKnownMisspellings(String(text || ''), fixes);
  out = out.replace(READER_O_IN_NUMBER, m => {
    const to = m.replace(/[oO]/g, '0');
    fixes.push({ from: m, to });
    return to;
  });
  out = out.replace(READER_GLUED_UNIT, (m, qty, unit, rest) => {
    // "kilogram" is geen vergeten spatie, en een woord dat zo in de bron vaker voorkomt ook niet.
    if (READER_UNIT_WORD.test(rest) || (vocab.counts.get((unit + rest).toLowerCase()) || 0) > 1) return m;
    fixes.push({ from: unit + rest, to: `${unit} ${rest}` });
    return `${qty}${unit} ${rest}`;
  });
  if (!words || !vocab.counts.size) return out;
  // Pas vanaf 7 letters: kortere woorden lijken te vaak op elkaar ("vallen" / "vullen").
  return out.replace(/\p{L}{7,}/gu, word => {
    const k = word.toLowerCase();
    // Woorden op -en zijn meestal werkwoorden of meervouden ("plukken" / "plakken"): die laten we staan.
    if (k.endsWith('en') || vocab.known.has(k) || (vocab.counts.get(k) || 0) > 1) return word;
    const candidates = new Set();
    for (const [w, n] of vocab.counts) if (n >= 3 && readerOneLetterOff(k, w)) candidates.add(w);
    for (const w of vocab.known) if (readerOneLetterOff(k, w)) candidates.add(w);
    if (candidates.size !== 1) return word;
    let to = [...candidates][0];
    if (word[0] === word[0].toUpperCase()) to = to[0].toUpperCase() + to.slice(1);
    fixes.push({ from: word, to });
    return to;
  });
}

// Verbetert titel, opbrengst, ingrediënten en bereiding van één recept; geeft een nieuw object terug.
function readerAutoFix(recipe, vocab) {
  const fixes = [];
  const fix = t => readerFixText(t, vocab, fixes);
  const fixed = {
    ...recipe,
    title: fix(recipe.title),
    yield: fix(recipe.yield),
    ingredients: (recipe.ingredients || []).map(fix),
    steps: (recipe.steps || []).map(t => readerFixText(t, vocab, fixes, false))
  };
  const seen = new Set();
  fixed.fixes = fixes.filter(f => {
    const key = `${f.from}→${f.to}`;
    return !seen.has(key) && seen.add(key);
  });
  return fixed;
}

// ---- Rommelige ingrediëntregels (2026-11-03) ----
// Savour neemt een recept letterlijk over, maar ziet wel als een regel rommelig is: een hoeveelheid die nog niet
// is ingevuld ("…. gram wasabi poeder"), een getal tegen de naam ("5limoenblad"), een omrekening uit een Engels
// recept ("Of 100 grams of butter ="), of een stukje bereiding tussen de ingrediënten. De chef krijgt per regel een
// voorstel en kiest zelf; er verandert niets vanzelf. Geeft [{ line, to, why, action }], met action 'replace' (to
// is de nieuwe regel), 'step' (naar de bereiding) of 'remove'.
const READER_STEP_IN_LINE =
  /(^|\s)(mengen|meng|laten trekken|laat trekken|leggen|snijden|verwijderen|besmeren|verwarmen|inkoken|koken tot|doordraaien|pureren|afkoelen|opkloppen|bakken tot|roosteren tot|maak hiervan|maak van|aanmaken|spatelen|verwerken)($|\s|\.)/;

function readerLineChecks(ingredients) {
  const out = [];
  const seen = new Set();
  const add = check => {
    if (seen.has(check.line)) return;
    seen.add(check.line);
    out.push(check);
  };
  for (const raw of ingredients || []) {
    const line = String(raw || '').trim();
    // Kopjes ("Voor de saus:") en lege regels laten we met rust.
    if (!line || /:$/.test(line)) continue;
    const lower = line.toLowerCase();
    if (/^[a-zà-ÿ]{1,2}\.?$/i.test(line) && !/^(ei|ui)$/i.test(line)) {
      add({ line, to: '', why: 'Geen ingrediënt, waarschijnlijk een tikfout', action: 'remove' });
      continue;
    }
    if (/=\s*$/.test(line) || /^(of|or)\s/i.test(line)) {
      add({ line, to: '', why: 'Lijkt een omrekening of alternatief voor een andere regel', action: 'remove' });
      continue;
    }
    // Een opmerking tussen haakjes ("5 rawit peper (mee laten trekken)") maakt er geen bereidingsstap van.
    const plain = lower.replace(/\([^)]*\)?/g, ' ').trim();
    if (READER_STEP_IN_LINE.test(plain) && plain.split(/\s+/).length >= 4) {
      add({ line, to: line, why: 'Lijkt een stap van de bereiding', action: 'step' });
      continue;
    }
    let to = line;
    let why = '';
    if (/^[….·_]+/.test(to)) {
      // "…. gram wasabi poeder": de hoeveelheid is nooit ingevuld.
      to = to.replace(/^[….·_]+\s*(?:(?:gram|gr|g|ml|cl|dl|kg|stuks?)\s+)?/i, '');
      why = 'De hoeveelheid ontbreekt; vul die zelf in';
    } else if (/^\+-?\s*\S/.test(to)) {
      to = to.replace(/^\+-?\s*/, '');
      why = 'Teken vooraan weggehaald';
    } else if (/^x\s+[a-zà-ÿ]/i.test(to)) {
      to = to.replace(/^x\s+/i, '');
      why = 'Het aantal ontbreekt (x); vul dat zelf in';
    } else if (
      /^\d+(?:[.,]\d+)?[a-zà-ÿ]{3,}/i.test(to) &&
      !/^\d+(?:[.,]\d+)?(gram|gr|kg|ml|cl|dl|liter|st)\b/i.test(to)
    ) {
      // "5limoenblad" → "5 limoenblad"; "100gr suiker" is gewoon een hoeveelheid.
      to = to.replace(/^(\d+(?:[.,]\d+)?)/, '$1 ');
      why = 'Spatie tussen getal en naam';
    } else if (/^(\d+(?:[.,]\d+)?\s?)?(gram|kilo)(?=[a-zà-ÿ]{4,})/i.test(to)) {
      // "gramslagroom" → "gram slagroom".
      to = to.replace(/^(\d+(?:[.,]\d+)?\s?)?(gram|kilo)/i, '$1$2 ');
      why = 'Spatie tussen maat en naam';
    }
    if (why && to && to !== line) add({ line, to, why, action: 'replace' });
  }
  return out;
}

// ---- Receptbladen met een kolom % en een kolom gram (2026-12-04) ----
//
// IJsmakers, patissiers en bakkers rekenen vaak in een Excel-blad per recept: een kop "Vanille roomijs % gram",
// per regel "suiker 15 600" (naam, percentage, gram), lege sjabloonregels "0 0", een regel "totaal 100 4000" en
// daaronder de bereiding. Zo gelezen kan Savour niet omrekenen ("suiker 15 600" heeft geen eenheid) en de lezer
// zag de kop en "totaal" niet. Nu wordt het: "600 g suiker (15%)", opbrengst "4000 g". Elk getal blijft staan.
// Zeker is het pas als de grammen overal hetzelfde veelvoud van het percentage zijn (op een afronding na);
// anders twijfelt de lezer (#twijfel) en kijkt de AI of de kok mee.

const READER_PG_NUM = '\\d+(?:[.,]\\d+)?';
// Rij "naam % gram", met eventueel een los getal vooraan of een aantekening erachter uit een kolom ernaast
// ("2 zeven"). Het percentage kan leeg zijn in Excel: dan staat er alleen "water 0".
const READER_PG_ROW = new RegExp(
  String.raw`^(?:(\d+)\s+(?=\p{L}))?(\p{L}.*?)\s+(${READER_PG_NUM})\s+(${READER_PG_NUM})(?:\s+(\S.*))?$`,
  'u'
);
const READER_PG_ZERO_ROW = /^(\p{L}.*?)\s+0(?:[.,]0+)?$/u;
const READER_PG_EMPTY = /^0(?:[.,]0+)?(?:\s+0(?:[.,]0+)?)*$/;
const READER_PG_HEAD = /%\s*(?:gram|gr|g)\b\.?/gi;
const READER_PG_HEAD_ONE = /%\s*(?:gram|gr|g)\b\.?/i;
const READER_PG_TOTAL = /^(?:totaal|total|gesamt|summe)\b([\s\d.,]*)$/i;
// Markeringen voor parseRecipeBlock: twijfel, en een notitie voor de beschrijving ("26 brix").
const READER_DOUBT_MARK = '#twijfel';
// Dit recept komt uit een %-gram-blad: de structuur is zeker, ook als een aantekening eronder op een ingrediënt lijkt.
const READER_SHEET_MARK = '#blad';
const READER_NOTE_MARK = /^#note\s+/;

function readerNum(s) {
  return parseFloat(String(s).replace(',', '.'));
}

// Rijen "naam % gram": samen een tabel als de grammen hetzelfde veelvoud van het percentage zijn (een verschil
// van hooguit 1 gram of 3% telt als afronding). Geeft null als het geen duidelijke tabel is.
function readerPercentTable(rows) {
  const ratios = rows
    .filter(r => readerNum(r.pct) > 0 && readerNum(r.qty) > 0)
    .map(r => readerNum(r.qty) / readerNum(r.pct))
    .sort((a, b) => a - b);
  if (ratios.length < 2) return null;
  const median = ratios[Math.floor(ratios.length / 2)];
  const fits = rows.every(r => {
    const want = readerNum(r.pct) * median;
    const got = readerNum(r.qty);
    return Math.abs(got - want) <= Math.max(1, want * 0.03);
  });
  return fits ? { factor: median } : null;
}

// "600 g suiker (15%)"; een aantekening of los getal uit een kolom ernaast komt mee tussen de haakjes.
function readerPercentLine(r) {
  const extra = [r.extra, r.lead].filter(Boolean).join('; ');
  return `${r.qty} g ${r.name} (${r.pct}%${extra ? `; ${extra}` : ''})`;
}

// Eén regel uit een %-gram-tabel lezen.
function readerPercentRow(l) {
  const m = l.match(READER_PG_ROW);
  if (m && !/[.!?]$/.test(l)) return { lead: m[1] || '', name: m[2].trim(), pct: m[3], qty: m[4], extra: m[5] || '' };
  return null;
}

// Twee ingrediënten op één regel ("inuline 3 30 kaneel 2,5 25", dagrapport 06-12-2026): wat achter de eerste rij
// staat is zelf een volledige rij "naam % gram". Dan zijn het aparte ingrediënten, nooit een opmerking.
// Geeft de rijen terug (één rij als er niets te splitsen is). Elk getal blijft precies zoals het er staat.
function readerPercentSplit(r) {
  const out = [r];
  let last = r;
  while (last.extra) {
    const next = readerPercentRow(last.extra);
    if (!next || next.lead || !/\p{L}{2}/u.test(next.name)) break;
    last.extra = '';
    out.push(next);
    last = next;
  }
  return out;
}

// Tellen de percentages op tot meer dan 100 (op een afronding na)? Dan klopt het blad niet zeker.
function readerPercentTooMuch(rows) {
  const sum = rows.reduce((n, r) => n + (readerNum(r.pct) || 0), 0);
  return sum > 100.5;
}

// Een productnummer in de naam ("melkchocolade 823 16,7 1670", "wpc 80 1,1 44"): drie getallen op een rij. Eerst
// leest de lezer het eerste getal als percentage; past "823 hoort bij de naam" beter bij de rest van de tabel
// (grammen = vast veelvoud van het percentage), dan wordt het zo gelezen. Een aantekening "1" achter een kloppende
// rij ("glucose 5,1 51 1") blijft gewoon een aantekening.
function readerPercentProductCodes(rows, total) {
  const num = new RegExp(`^${READER_PG_NUM}$`);
  const fits = (r, f) => {
    const want = readerNum(r.pct) * f;
    return readerNum(r.qty) > 0 && Math.abs(readerNum(r.qty) - want) <= Math.max(1, want * 0.03);
  };
  const plain = rows.filter(r => !num.test(r.extra));
  const table = readerPercentTable(plain);
  const factor = table ? table.factor : total ? readerNum(total) / 100 : 0;
  if (!factor) return;
  for (const r of rows) {
    if (!num.test(r.extra) || fits(r, factor)) continue;
    const alt = { name: `${r.name} ${r.pct}`, pct: r.qty, qty: r.extra };
    if (fits(alt, factor)) Object.assign(r, alt, { extra: '' });
  }
}

// Eén blad: kop, rijen, totaal en bereiding → regels in de vorm die de lezer al kent. De tabel loopt tot
// "totaal"; staat er geen totaal, dan tot de laatste regel die een rij is.
function readerPercentSheet(title, body) {
  const head = title.match(/^(.*?)\s+(\d+(?:[.,]\d+)?\s*(?:brix|bx|°\s*brix)\b.*)$/i);
  const out = [`# ${head ? head[1] : title}`];
  if (head) out.push(`#note ${head[2]}`);
  const lines = body.filter(Boolean);
  const oneNumber = /^\d+(?:[.,]\d+)?$/;
  for (let i = 0; i < lines.length - 1; i++) {
    // "totaal" met het getal op de regel eronder.
    if (/^(?:totaal|total)$/i.test(lines[i]) && oneNumber.test(lines[i + 1]))
      lines.splice(i, 2, `${lines[i]} ${lines[i + 1]}`);
    // Het percentage net een regel hoger dan de naam en de grammen ("0,1" + "bindmiddel koud 1"): samen één rij.
    else if (
      oneNumber.test(lines[i]) &&
      !readerPercentRow(lines[i + 1]) &&
      new RegExp(String.raw`^\p{L}.*\s${READER_PG_NUM}$`, 'u').test(lines[i + 1])
    ) {
      const m = lines[i + 1].match(new RegExp(String.raw`^(.*\S)\s+(${READER_PG_NUM})$`));
      lines.splice(i, 2, `${m[1]} ${lines[i]} ${m[2]}`);
    }
  }
  let end = lines.findIndex(l => READER_PG_TOTAL.test(l) && /\d/.test(l));
  let total = '';
  if (end >= 0) {
    const nums = lines[end].match(/\d+(?:[.,]\d+)?/g) || [];
    total = nums[nums.length - 1] || '';
  } else {
    end = -1;
    lines.forEach((l, i) => {
      if (readerPercentRow(l) || READER_PG_EMPTY.test(l)) end = i;
    });
    end++;
  }
  const table = lines.slice(0, Math.max(0, end));
  // Een los "totaal" of "." onder de tabel is een lege regel uit het sjabloon, geen bereiding.
  // Ook een tweede "totaal" met hetzelfde getal (een herhaalde rij uit het blad).
  const steps = lines
    .slice(total ? end + 1 : end)
    .filter(l => !/^(?:totaal|total|[.,·]+)$/i.test(l))
    .filter(l => !(total && new RegExp(String.raw`^(?:totaal|total)\s+${total}$`, 'i').test(l)));
  const items = [];
  let doubt = false;
  for (const l of table) {
    if (READER_PG_EMPTY.test(l) || /^(?:totaal|total)$/i.test(l)) continue; // lege sjabloonregel
    const r = readerPercentRow(l);
    if (r && !readerNum(r.qty) && !r.extra) {
      // "zout 0 0" of "citroen rasp + sap 1 op 8 0": 0 gram, dus geen hoeveelheid; de tekst blijft staan.
      items.push({ line: readerNum(r.pct) ? `${r.name} ${r.pct}` : r.name });
      continue;
    }
    if (r) {
      items.push(...readerPercentSplit(r));
      continue;
    }
    const zero = l.match(READER_PG_ZERO_ROW);
    if (zero) {
      // Percentage leeg en 0 gram: staat in het blad zonder hoeveelheid (of het is een aantekening in de
      // naamkolom, "als laatste toevoegen"). Alleen de tekst, zonder de 0: Savour verzint geen hoeveelheid.
      const name = zero[1].trim();
      items.push({ line: name });
      continue;
    }
    // Kopje binnen de tabel ("mais massa:") blijft een kopje; iets anders begrijpt de lezer niet zeker.
    items.push({ line: l });
    if (!/^\p{L}[^\d]*:$/u.test(l)) doubt = true;
  }
  const rows = items.filter(r => r.name);
  if (!rows.length) return null;
  readerPercentProductCodes(rows, total);
  if (!readerPercentTable(rows)) doubt = true;
  // Percentages samen boven 100 (60 + 20 + 30 bij totaal 100): de getallen blijven staan, de kok kijkt mee.
  if (readerPercentTooMuch(rows)) doubt = true;
  // Bereiding met tabelresten ("cmc 50 100 guargom 14 28 totaal 100 200"): de lezer weet het niet zeker.
  const rowsInLine = l =>
    (l.match(new RegExp(String.raw`\p{L}[\p{L}()\s]*\s${READER_PG_NUM}\s+${READER_PG_NUM}(?=\s|$)`, 'gu')) || [])
      .length;
  if (steps.some(l => /\b(?:totaal|total)\s+\d/i.test(l) || rowsInLine(l) >= 2)) doubt = true;
  out.push('Ingrediënten', ...items.map(r => (r.name ? readerPercentLine(r) : r.line)));
  if (total) out.push(`Opbrengst: ${total} g`);
  if (steps.length) out.push('Bereiding', ...steps);
  out.push(READER_SHEET_MARK);
  if (doubt) out.push(READER_DOUBT_MARK);
  return out;
}

// Een kop met twee of drie recepten naast elkaar ("mango roomijs % gram mango sorbet % gram"): elke rij moet dan
// precies uit evenveel stukken "naam % gram" bestaan (een leeg vak "0 0" telt mee). Lukt dat bij één rij niet,
// dan blijft het één recept met twijfel: liever de kok laten kijken dan verkeerd uit elkaar halen.
function readerPercentSideBySide(titles, body) {
  const k = titles.length;
  const cols = titles.map(() => []);
  const totals = titles.map(() => '');
  const extra = [];
  let inTable = true;
  for (const l of body) {
    if (!l) continue;
    const tokens = l.split(/\s+/);
    const isNum = s => new RegExp(`^${READER_PG_NUM}$`).test(s);
    if (inTable && /^(?:totaal|total)\b/i.test(l)) {
      const parts = l.split(/\b(?:totaal|total)\b/i).slice(1);
      parts.forEach((p, i) => {
        const nums = p.trim().split(/\s+/).filter(isNum);
        if (i < k && nums.length) totals[i] = nums[nums.length - 1];
      });
      inTable = false;
      continue;
    }
    if (!inTable) {
      extra.push(l);
      continue;
    }
    // Stukken: woorden tot twee getallen op rij.
    const segs = [];
    let words = [];
    let ok = true;
    for (let i = 0; i < tokens.length; i++) {
      if (isNum(tokens[i]) && isNum(tokens[i + 1] || '')) {
        segs.push({ name: words.join(' '), pct: tokens[i], qty: tokens[i + 1] });
        words = [];
        i++;
      } else words.push(tokens[i]);
    }
    if (words.length) ok = false;
    if (!ok || segs.length !== k) return null;
    segs.forEach((s, i) => {
      if (s.name) cols[i].push(s);
      else if (readerNum(s.pct) || readerNum(s.qty)) ok = false; // getallen zonder naam
    });
    if (!ok) return null;
  }
  const out = [];
  titles.forEach((t, i) => {
    if (!cols[i].length) return;
    out.push(`# ${t}`, 'Ingrediënten', ...cols[i].map(readerPercentLine));
    if (totals[i]) out.push(`Opbrengst: ${totals[i]} g`);
    // De bereiding eronder hoort bij één van de recepten, maar welke weet de lezer niet: bij het eerste, met twijfel.
    if (i === 0 && extra.length) out.push('Bereiding', ...extra);
    out.push(READER_DOUBT_MARK);
  });
  return out;
}

// Een tabel zonder kop "% gram" in een kolom met aantekeningen: een titel, regels "naam getal getal" en "totaal
// getal getal" ("bindmiddel koud (cmc/guargom/xantaan)", "cmc 50 100", ..., "totaal 100 200"). Is het eerste
// totaal 100, dan is het een %-gram-tabel. Is de tweede kolom overal hetzelfde veelvoud van de eerste en tellen
// de regels op tot het totaal, dan zijn het twee hoeveelheden van hetzelfde recept ("witte trappist 3000 6000",
// "totaal 4990 9980"): de eerste is de hoeveelheid, de tweede kolom gaat weg (Savour rekent zelf om; zoals de
// AI-regel voor batchkolommen) en de beschrijving noemt hem. Anders niets.
// Begint op regel i de volgende tabel? Een titel zonder getal aan het eind, met direct een rij "naam getal getal"
// eronder. In Excel staat het volgende recept vaak meteen onder de aantekeningen van het vorige, zonder lege rij
// (ijszaak, 2026-12-08); dan is die titel geen stap van het recept erboven.
function readerTableTitle(lines, i) {
  const title = lines[i];
  if (!title || !/\p{L}{2}/u.test(title) || readerPercentRow(title) || READER_PG_TOTAL.test(title)) return false;
  if (/[.!?:,;]$/.test(title) || /\d/.test(title)) return false;
  const r = readerPercentRow(lines[i + 1] || '');
  return !!(r && !r.extra && !r.lead);
}

// Geeft { end, out } (end = eerste regel na de tabel en de bereiding eronder) of null.
function readerHeaderlessTable(lines, i) {
  const title = lines[i];
  if (!title || !/\p{L}{2}/u.test(title) || readerPercentRow(title) || READER_PG_TOTAL.test(title)) return null;
  if (READER_PG_HEAD_ONE.test(title) || /[.!?:]$/.test(title) || /\d\s*$/.test(title)) return null;
  const single = new RegExp(String.raw`^(\p{L}.*?)\s+(${READER_PG_NUM})$`, 'u');
  const rows = [];
  let loose = 0; // regels met maar één getal ("inuline 300"): de tabel is dan niet volledig ingevuld
  let j = i + 1;
  for (; j < lines.length; j++) {
    const l = lines[j];
    if (READER_PG_TOTAL.test(l)) break;
    // Een lege regel midden in de tabel (een lege rij in Excel) als er daarna nog rijen komen.
    if (!l) {
      if (!rows.length) break; // de titel staat los: geen tabel eronder
      const next = lines.slice(j + 1).find(Boolean) || '';
      if (readerPercentRow(next) || READER_PG_TOTAL.test(next)) continue;
      break;
    }
    if (READER_PG_EMPTY.test(l)) continue;
    const r = readerPercentRow(l);
    if (r && !r.extra && !r.lead) rows.push(r);
    else if (single.test(l) && rows.length) loose++;
    else break;
  }
  const tot = (lines[j] || '').match(
    new RegExp(String.raw`^(?:totaal|total)\s+(${READER_PG_NUM})(?:\s+(${READER_PG_NUM}))?$`, 'i')
  );
  if (rows.length < 2 || !tot) return null;
  let end = j + 1;
  while (end < lines.length && lines[end] && !READER_PG_HEAD_ONE.test(lines[end]) && !readerTableTitle(lines, end))
    end++;
  const table = lines.slice(i + 1, j).filter(Boolean);
  const steps = lines.slice(j + 1, end);
  const [a, b] = [readerNum(tot[1]), readerNum(tot[2] || 0)];
  if (Math.abs(a - 100) < 0.5 && !loose) return { end, out: readerPercentSheet(title, lines.slice(i + 1, end)) };
  const k = b / a;
  const near = (got, want) => Math.abs(got - want) <= Math.max(1, want * 0.03);
  const sum = rows.reduce((n, r) => n + readerNum(r.pct), 0);
  const twice = !loose && k > 1 && near(sum, a) && rows.every(r => near(readerNum(r.qty), readerNum(r.pct) * k));
  if (!twice) {
    // Duidelijk een eigen recept (titel, rijen, totaal), maar de getallen kloppen niet zeker als gram: de regels
    // blijven staan zoals ze zijn en de kok kijkt mee.
    const out = [`# ${title}`, 'Ingrediënten', ...table.filter(l => !READER_PG_EMPTY.test(l))];
    if (steps.length) out.push('Bereiding', ...steps);
    out.push(`#note ${lines[j]}`, READER_DOUBT_MARK);
    return { end, out };
  }
  const out = [`# ${title}`, `#note Tweede kolom: hetzelfde recept voor ${tot[2]} g`, 'Ingrediënten'];
  for (const l of table) {
    const r = readerPercentRow(l);
    if (r) out.push(`${r.pct} g ${r.name}`);
    else if (!READER_PG_EMPTY.test(l)) out.push(l.replace(/\s+0(?:[.,]0+)?$/, ''));
  }
  out.push(`Opbrengst: ${tot[1]} g`);
  if (steps.length) out.push('Bereiding', ...steps);
  out.push(READER_SHEET_MARK);
  return { end, out };
}

// Een kop zonder %-teken ("lemon merengue gram") is ook een kop als er direct een rij "naam % gram" onder staat.
// Niet bij twee hoeveelheidskolommen ("citroen sorbet gram gram"): dan is geen van beide een percentage
// (dagrapport 06-12-2026), zie readerTwoQtyHead.
function readerPercentHeadFix(lines) {
  return lines.map((l, i) => {
    const m = l.match(/^(\p{L}[^\d%]*?)\s+(?:gram|gr)$/iu);
    if (!m || readerTwoQtyHead(l)) return l;
    const next = lines.slice(i + 1).find(Boolean) || '';
    return readerPercentRow(next) ? `${m[1]} % gram` : l;
  });
}

// ---- Receptbladen met twee hoeveelheidskolommen zonder %-teken (dagrapport 06-12-2026) ----
//
// "citroen sorbet gram gram" of "aardbeien sorbet 5 liter 10 liter", met rijen "water 120 240" en "totaal 1220 2440":
// hetzelfde recept in twee hoeveelheden. Alleen een kop met een %-teken maakt van de eerste kolom een percentage;
// hier is er geen percentage. De eerste kolom wordt de hoeveelheid (in gram, zoals de rijen in zo'n blad), de
// tweede kolom komt getal voor getal in de beschrijving. Geen getal wordt verzonnen of omgerekend. De kok kijkt
// altijd mee (#twijfel): de eenheid staat niet bij de getallen zelf.
const READER_TQ_UNIT = String.raw`(?:gram|gr|g|kilo|kg|liter|ltr|l)\b\.?`;
const READER_TQ_HEAD = new RegExp(
  String.raw`^(\p{L}.*?)\s+((?:${READER_PG_NUM}\s*)?${READER_TQ_UNIT})\s+((?:${READER_PG_NUM}\s*)?${READER_TQ_UNIT})$`,
  'iu'
);

// Kop met twee hoeveelheidskolommen: { title, first, second } of null. De titel moet een woord zijn dat geen eenheid is.
function readerTwoQtyHead(l) {
  const m = String(l || '').match(READER_TQ_HEAD);
  if (!m || l.includes('%')) return null;
  const title = m[1].trim();
  if (!/\p{L}{2}/u.test(title) || new RegExp(String.raw`(?:^|\s)${READER_TQ_UNIT}$`, 'iu').test(title)) return null;
  return { title, first: m[2].trim(), second: m[3].trim() };
}

// Het blad onder zo'n kop: rijen "naam getal getal" tot "totaal getal getal", daarna de bereiding.
// Geeft regels in de vorm die de lezer kent, of null als het geen duidelijke tabel is.
function readerTwoQtySheet(head, body) {
  const lines = body.filter(Boolean);
  const end = lines.findIndex(l => READER_PG_TOTAL.test(l) && /\d/.test(l));
  if (end < 2) return null;
  const tot = lines[end].match(new RegExp(String.raw`^\S+\s+(${READER_PG_NUM})\s+(${READER_PG_NUM})$`));
  if (!tot) return null;
  const rows = [];
  for (const l of lines.slice(0, end)) {
    if (READER_PG_EMPTY.test(l)) continue; // lege sjabloonregel "0 0"
    const r = readerPercentRow(l);
    if (!r || r.lead || r.extra || READER_PG_TOTAL.test(r.name)) return null;
    rows.push(r);
  }
  if (rows.length < 2) return null;
  const withNumber = /\d/.test(head.first);
  const second = rows.map(r => `${r.qty} g ${r.name}`).join(', ');
  const out = [`# ${head.title}`];
  if (withNumber) out.push(`#note Eerste hoeveelheid: ${head.first}`);
  out.push(
    `#note Tweede hoeveelheid${/\d/.test(head.second) ? ` (${head.second})` : ''}: ${second}; totaal ${tot[2]} g`,
    'Ingrediënten',
    ...rows.map(r => `${r.pct} g ${r.name}`),
    `Opbrengst: ${tot[1]} g`
  );
  const steps = lines.slice(end + 1).filter(l => !/^(?:totaal|total|[.,·]+)$/i.test(l));
  if (steps.length) out.push('Bereiding', ...steps);
  out.push(READER_SHEET_MARK, READER_DOUBT_MARK);
  return out;
}

// Alle bladen in een tekst omzetten. Andere tekst blijft precies zoals hij is.
function readerPercentSheets(lines0) {
  const lines = readerPercentHeadFix(lines0);
  const heads = lines.map(l => (l.match(READER_PG_HEAD) || []).length);
  // Kop met twee hoeveelheidskolommen, alleen als er direct een rij "naam getal getal" onder staat.
  const twoQty = lines.map((l, i) => {
    const h = readerTwoQtyHead(l);
    return h && readerPercentRow(lines.slice(i + 1).find(Boolean) || '') ? h : null;
  });
  // Een tabel zonder kop beëindigt de bereiding van het blad erboven. Ook een blad met alleen zulke tabellen
  // (variegato's van een ijszaak: titel, "naam 6000 12000", "totaal 12480 24960", geen kop) wordt zo gelezen.
  const loose = lines.map((l, i) => (heads[i] || twoQty[i] ? null : readerHeaderlessTable(lines, i)));
  if (!heads.some(Boolean) && !twoQty.some(Boolean) && !loose.some(Boolean)) return lines0;
  const out = [];
  for (let i = 0; i < lines.length; ) {
    const n = heads[i];
    if (loose[i]) {
      out.push('', ...loose[i].out, '');
      i = loose[i].end;
      continue;
    }
    if (twoQty[i]) {
      let j = i + 1;
      while (j < lines.length && !heads[j] && !twoQty[j] && !loose[j]) j++;
      const sheet = readerTwoQtySheet(twoQty[i], lines.slice(i + 1, j));
      // Geen duidelijke tabel: de regels blijven zoals ze zijn, met twijfel.
      out.push('', ...(sheet || [...lines.slice(i, j), READER_DOUBT_MARK]), '');
      i = j;
      continue;
    }
    if (!n) {
      out.push(lines[i++]);
      continue;
    }
    let j = i + 1;
    while (j < lines.length && !heads[j] && !twoQty[j] && !loose[j]) j++;
    const body = lines.slice(i + 1, j);
    const head = lines[i];
    const titles = head
      .split(READER_PG_HEAD)
      .map(t => t.trim())
      .filter(Boolean);
    const named = n === 1 && titles.length === 1 && /\p{L}/u.test(titles[0]);
    let sheet = null;
    if (named) sheet = readerPercentSheet(titles[0], body);
    else if (n >= 2 && titles.length === n) sheet = readerPercentSideBySide(titles, body);
    else if (n === 1 && !titles.length) {
      // Kop "% gram" zonder naam. Alleen getallen of een leeg sjabloon ("% gram", "totaal"): de namen ontbreken,
      // daar kan niemand iets mee; weglaten. Wel namen en getallen: een eigen recept waarvan de naam niet is
      // ingevuld (de kok ziet "Onbenoemd recept" en twijfel).
      if (!body.some(l => /\p{L}/u.test(l.replace(/^(?:totaal|total)\b/i, '')))) {
        i = j;
        continue;
      }
      const s = readerPercentSheet('Onbenoemd recept', body);
      if (s) sheet = [...s.filter(l => l !== READER_DOUBT_MARK), READER_DOUBT_MARK];
    }
    if (!sheet && named) {
      // Wel een naam, geen enkele rij met getallen (alleen namen met 0): een eigen recept zonder hoeveelheden.
      const names = body.filter(l => l && !READER_PG_EMPTY.test(l) && !READER_PG_TOTAL.test(l));
      const tot = body.find(l => READER_PG_TOTAL.test(l) && /\d/.test(l));
      if (names.length && tot) {
        sheet = [
          `# ${titles[0]}`,
          'Ingrediënten',
          ...names.map(l => l.replace(/\s+0(?:[.,]0+)?$/, '')),
          `#note ${tot}`,
          READER_DOUBT_MARK
        ];
        const after = body.slice(body.indexOf(tot) + 1).filter(Boolean);
        if (after.length) sheet.splice(sheet.length - 2, 0, 'Bereiding', ...after);
      }
    }
    if (sheet) out.push('', ...sheet, '');
    else {
      // Geen duidelijke tabel: de kop is nooit een receptnaam. De regels blijven bij het recept erboven, met
      // twijfel, zodat de kok of de AI meekijkt.
      const name = head.replace(READER_PG_HEAD, ' ').replace(/\s+/g, ' ').trim();
      if (/\p{L}{2}/u.test(name) && n === 1) out.push(name);
      out.push(...body.filter(l => !/^0(?:[.,]0+)?(?:\s+0(?:[.,]0+)?)?$/.test(l)), READER_DOUBT_MARK);
    }
    i = j;
  }
  return out;
}

// ---- Uitgetypte foto's en scans (2026-12-22) ----
//
// Een map foto's of scans die met AI is uitgetypt heeft boven elke bladzijde een label: "Image 4 — Beef Stock",
// "Foto 7 & 8: Bisque", "Page 3 - Duck sauce / Pickled orange". Dat label is de receptgrens. Per bladzijde:
// - "A / B" in het label, met A en B als kopje op de bladzijde: losse recepten;
// - andere kopjes met een eigen ingrediëntentabel of eigen stappen: onderdelen van hetzelfde recept;
// - "(continuation)": de regels horen bij het recept van de bladzijde ervoor;
// - datum met initialen, seizoen, opmerkingen van de uittyper en eigendomsregels: naar de beschrijving.
// Alleen bij minstens twee van zulke labels; elke andere tekst leest splitRecipeText zoals altijd.
const READER_PAGE_LABEL =
  /^(?:#b\s+|#{1,3}\s+)?(?:image|photo|picture|foto|afbeelding|page|pagina|bild|seite|imagen|p[aá]gina)s?\s+\d+(?:\s*(?:,|&|-|–|\+|and|en|und|y|et)\s*\d+)*\s*(?:\([^)]*\)\s*)?[—–:-]\s*(\S.*)$/i;
const READER_CONTENTS_HEADING =
  /^(?:#b\s+|#{1,3}\s+)?(?:table of contents|contents|inhoud(?:sopgave)?|inhaltsverzeichnis|inhalt|[ií]ndice|table des mati[eè]res|sommaire)\s*:?$/i;
const READER_PAGE_CONTINUED = /\b(?:continuation|continued|vervolg|fortsetzung|continuaci[oó]n|suite)\b/i;
const READER_PAGE_CUT = /\b(?:cut off|afgesneden|abgeschnitten|unreadable|illegible|onleesbaar|unleserlich)\b/i;
const READER_PAGE_NOTE =
  /^(?:\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}(?:\s*,\s*\p{L}{1,4})?|(?:spring|summer|autumn|fall|winter|lente|zomer|herfst|frühling|sommer|herbst)\s+\d{4}|the information in this document is the property of\b.*)$/iu;

const readerPageKey = t =>
  String(t || '')
    .replace(/\([^)]*\)/g, ' ')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '');

// Een inhoudsopgave is geen recept. Alleen regels die eindigen op een paginanummer én verderop echt als titel
// terugkomen gaan weg; al het andere blijft staan.
function readerWithoutContents(lines) {
  const at = lines.findIndex(l => READER_CONTENTS_HEADING.test(l));
  if (at < 0) return lines;
  const all = new Map();
  const plain = l => l.replace(/^#(?:b|#{0,2})\s+/, '').trim();
  lines.forEach((l, i) => all.set(plain(l), i));
  let end = at + 1;
  while (end < lines.length) {
    const m = lines[end].match(/^(\S.*?)[\s.…]+\d{1,4}$/);
    if (lines[end] && !(m && all.get(plain(m[1])) > end)) break;
    end++;
  }
  const entries = lines.slice(at + 1, end).filter(Boolean).length;
  return entries >= 3 ? [...lines.slice(0, at), ...lines.slice(end)] : lines;
}

// Eén bladzijde naar blokken regels, elk met de naam vooraan (zie hierboven).
function readerPageBlocks(label, body) {
  const pieces = label.split(/\s+\/\s+/).filter(Boolean);
  const several = pieces.length > 1;
  // Opmerkingen over de foto zelf ("(handwritten)") horen niet in de naam, wel in de beschrijving.
  const asBlock = name => {
    const notes = [];
    let title = name.replace(/\s*\(((?:handwritten|handgeschreven|handschriftlich|cookbook page)[^)]*)\)/gi, (m, n) => {
      notes.push(`#note ${n}`);
      return '';
    });
    const cut =
      READER_PAGE_CONTINUED.test(title) ||
      READER_PAGE_CUT.test(title) ||
      /\b(?:mep list|general notes|information)\b/i.test(title);
    title = title.replace(/^\((.*)\)$/, '$1').replace(/^(?:for the|voor de|voor het|für die|für den)\s+(?=\S)/i, '');
    title = title.charAt(0).toUpperCase() + title.slice(1);
    return [title, ...notes, ...(cut ? [READER_DOUBT_MARK] : [])];
  };
  let lines = body.filter(Boolean);
  // De naam staat vaak nog eens bovenaan de bladzijde zelf, soms over twee regels.
  if (!several)
    for (const n of [1, 2])
      if (lines.length > n && readerPageKey(lines.slice(0, n).join(' ')) === readerPageKey(label)) {
        lines = lines.slice(n);
        break;
      }
  const blocks = [asBlock(pieces[0])];
  const used = new Set();
  let current = blocks[0];
  // Binnen een tabel (vanaf de kolomkop tot de eerste stap) is "To taste Salt" een ingrediënt, geen kopje.
  let inTable = false;
  lines.forEach((l, i) => {
    const next = lines[i + 1] || '';
    if (/^\[[^\]]*\bnotes?\]$/i.test(l)) return; // leeg sjabloonkopje "[Recipe Notes]"
    if (READER_PAGE_NOTE.test(l) || /^\(.{12,}\)$/.test(l)) {
      current.push(`#note ${readerNoteText(l)}`);
      if (READER_PAGE_CUT.test(l)) current.push(READER_DOUBT_MARK);
      return;
    }
    const name = l.replace(/^#(?:b|#{0,2})\s+/, '');
    const named = name.replace(/:$/, '');
    const plain = !READER_BULLET.test(l) && !readerIsHeading(l) && readerLooksLikeTitle(named);
    const piece =
      several && plain ? pieces.findIndex((p, k) => !used.has(k) && readerPageKey(p) === readerPageKey(named)) : -1;
    if (piece >= 0) {
      used.add(piece);
      if (piece > 0 || current.length > 1) blocks.push((current = asBlock(pieces[piece])));
      if (READER_BULLET.test(next)) current.push('Bereiding');
      inTable = false;
      return;
    }
    const isPart =
      plain &&
      (READER_INGREDIENTS_HEADING.test(next) || (READER_BULLET.test(next) && !inTable && !readerIsSureStep(named)));
    // Een kopje met direct een opsomming eronder, zonder tabel: dat zijn stappen, geen ingrediënten.
    if (isPart) current.push(`#part ${named}`, ...(READER_BULLET.test(next) ? ['Bereiding'] : []));
    else current.push(l);
    if (READER_INGREDIENTS_HEADING.test(l)) inTable = true;
    else if (READER_BULLET.test(l)) inTable = false;
  });
  // Losse zinnen tussen de naam en de eerste tabel ("Must be made fresh every day.") zijn een toelichting.
  for (const b of blocks) {
    const table = b.findIndex(l => READER_PART_MARK.test(l) || readerIsHeading(l));
    for (let i = 1; i < table; i++)
      if (!/^#/.test(b[i]) && !READER_BULLET.test(b[i]) && !readerIsIngredientLine(b[i]) && !readerYieldFrom(b[i]))
        b[i] = `#note ${b[i]}`;
  }
  return blocks;
}

// Geeft { before, blocks } of null als de tekst geen bladzijdelabels heeft.
function readerPhotoPages(lines0) {
  if (lines0.filter(l => READER_PAGE_LABEL.test(l)).length < 2) return null;
  const lines = readerWithoutContents(lines0);
  const at = lines.map((l, i) => (READER_PAGE_LABEL.test(l) ? i : -1)).filter(i => i >= 0);
  if (at.length < 2) return null;
  const blocks = [];
  at.forEach((from, n) => {
    const label = lines[from].match(READER_PAGE_LABEL)[1].trim();
    const page = readerPageBlocks(label, lines.slice(from + 1, at[n + 1]));
    // "(continuation)" zonder eigen naam: de bladzijde begint midden in het recept ervoor.
    const first = label.split(/\s+\/\s+/)[0];
    if (blocks.length && /^\(?\s*\p{L}+\s*\)?$/u.test(first) && READER_PAGE_CONTINUED.test(first))
      blocks[blocks.length - 1].push(...page.shift().slice(1));
    blocks.push(...page);
  });
  return { before: lines.slice(0, at[0]), blocks };
}

// ---- Tekst met mogelijk meerdere recepten ----

// Splitst tekst in recepten. Een nieuw recept begint bij een Word-kop (# ), bij een receptnaam die
// gevolgd wordt door een nieuw ingrediëntenkopje, of bij een receptnaam na een witregel als het vorige
// recept al een bereiding had. Tussenkopjes binnen de ingrediënten ("Voor de saus") splitsen niet.
function splitRecipeText(text) {
  const raw = String(text || '')
    .replace(/\r/g, '')
    .replace(/ /g, ' ');
  const cleaned = raw.split('\n').map(readerClean);
  const pages = readerPhotoPages(cleaned);
  if (pages)
    return [
      ...splitRecipeText(pages.before.join('\n')),
      ...pages.blocks.map(parseRecipeBlock).filter(r => r && (r.ingredients.length || r.steps.length))
    ];
  const lines = readerLines(readerPercentSheets(cleaned));
  const nextFilled = from => {
    for (let j = from; j < lines.length; j++) if (lines[j]) return { line: lines[j], index: j };
    return { line: '', index: -1 };
  };
  const blocks = [];
  let current = [];
  // headings: dit recept heeft een kopje Ingrediënten of Bereiding; openIngredients: na "Ingrediënten",
  // nog vóór "Bereiding" (een vet kopje daar is een onderdeel, geen nieuw recept).
  const fresh = () => ({ ingredients: 0, steps: 0, inSteps: false, headings: false, openIngredients: false });
  let state = fresh();
  let blankBefore = false;
  const start = () => {
    if (current.length) blocks.push(current);
    current = [];
    state = fresh();
  };
  for (let i = 0; i < lines.length; i++) {
    let l = lines[i];
    if (!l) {
      blankBefore = true;
      continue;
    }
    const next = nextFilled(i + 1).line.replace(READER_SOFT_HEADING, '');
    const hasContent = state.ingredients > 0 || state.steps > 0;
    // Een vet of als kop opgemaakt "Ingrediënten" of "Bereiding" is gewoon een sectiekopje, nooit een receptnaam.
    if (READER_SOFT_HEADING.test(l) && readerIsHeading(l.replace(READER_SOFT_HEADING, '').replace(/:$/, '')))
      l = l.replace(READER_SOFT_HEADING, '');
    // Zachte kop ("#b ": vet of Word-kop 2/3): een nieuw recept, of een onderdeel van het huidige
    // ("Deel 1", "Deeg", "Boemboe"). Een onderdeel staat tussen "Ingrediënten" en "Bereiding", of na
    // "Bereiding" zonder ingrediënten erachter.
    if (READER_SOFT_HEADING.test(l)) {
      l = l.replace(READER_SOFT_HEADING, '');
      const nextIsIngredients =
        readerIsIngredientLine(next) || READER_INGREDIENTS_HEADING.test(next) || Boolean(readerYieldFrom(next));
      // Genummerd recept met daaronder ongenummerde vette kopjes ("147.Aardappelstrudel", "Deeg", "Vulling"):
      // de kopjes zijn onderdelen van dat recept, geen losse recepten.
      if (
        current.length &&
        state.numberedTitle &&
        !READER_NUMBERED_TITLE.test(l) &&
        (current.length === 1 || state.composite)
      ) {
        current.push(`#part ${l}`);
        state.composite = true;
        blankBefore = false;
        continue;
      }
      const isPart = current.length && (state.openIngredients || (state.headings && !nextIsIngredients));
      if (isPart) {
        current.push(/:$/.test(l) ? l : `${l}:`);
        blankBefore = false;
        continue;
      }
      // Ook na een recept van alleen zinnen ("Aardpeer wassen en in stukken snijden…").
      if (current.length > 1 || (current.length && nextIsIngredients)) start();
      current.push(l);
      if (current.length === 1) state.numberedTitle = READER_NUMBERED_TITLE.test(l);
      blankBefore = false;
      continue;
    }
    // Een Word-kop die eigenlijk een ingrediënt is ("380 gram pecannoten" per ongeluk als Kop 1) is gewoon een regel.
    if (/^#{1,3}\s+\S/.test(l) && current.length && readerIsIngredientLine(l.replace(/^#{1,3}\s+/, '')))
      l = l.replace(/^#{1,3}\s+/, '');
    const isDocHeading = /^#{1,3}\s+\S/.test(l) && !readerIsHeading(l.replace(/^#{1,3}\s+/, ''));
    const titleBeforeIngredients = readerLooksLikeTitle(l) && READER_INGREDIENTS_HEADING.test(next);
    const titleAfterMethod =
      blankBefore &&
      state.inSteps &&
      state.steps > 0 &&
      readerLooksLikeTitle(l) &&
      (readerIsIngredientLine(next) || readerYieldFrom(next) || READER_INGREDIENTS_HEADING.test(next));
    // Koksnotities zonder kopjes: een naam met direct een hoeveelheid eronder start een nieuw recept, na een lege
    // regel of na een volle zin ("…stomen op 100 graden." + "Polenta ( per plaat)"). Een aanloop als "papje maken
    // met" of een regel die een stap is, hoort nog bij het huidige recept.
    const previous = current[current.length - 1] || '';
    const afterBreak = blankBefore || /[.!?]$/.test(previous) || previous.length > 70;
    const namesIngredients =
      readerIsIngredientLine(next) ||
      (blankBefore &&
        readerLooksLikeTitle(next) &&
        readerIsIngredientLine(nextFilled(nextFilled(i + 1).index + 1).line));
    const titleInNotes =
      current.length > 1 &&
      !state.headings &&
      state.ingredients > 0 &&
      afterBreak &&
      namesIngredients &&
      readerLooksLikeTitle(l) &&
      !readerLooksLikeStepLine(l) &&
      !/\b(?:met|en|of|van|in|op|aan|voor|tot|de|het|een)$/i.test(l);
    const repeatedIngredientsHeading = READER_INGREDIENTS_HEADING.test(l) && state.inSteps && state.steps > 0;
    // Vanaf nummer 10 ook als er direct bereiding volgt ("598.Roseval gepoft" + "Was de Roseval…"):
    // stappen zonder spatie na het nummer ("1.Snijd de ui") komen zelden zo ver.
    const numberedTitle =
      READER_NUMBERED_TITLE.test(l) &&
      readerLooksLikeTitle(l) &&
      (readerIsIngredientLine(next) || READER_INGREDIENTS_HEADING.test(next) || (hasContent && parseInt(l, 10) >= 10));
    // Zonder inhoud (bijv. receptnaam + ondertitel vóór "Ingrediënten") splitsen we niet: de eerste regel blijft de naam.
    if (
      current.length &&
      (isDocHeading || numberedTitle || titleAfterMethod || titleInNotes || (titleBeforeIngredients && hasContent))
    )
      start();
    else if (repeatedIngredientsHeading) {
      start();
      current.push('Onbenoemd recept');
    }
    // Tips na de bereiding: zie READER_TIP_START. Eén keer per recept.
    if (blankBefore && state.inSteps && state.steps > 0 && !state.tips && READER_TIP_START.test(l)) {
      current.push(READER_TIPS_MARK);
      state.tips = true;
    }
    current.push(l);
    blankBefore = false;
    if (READER_INGREDIENTS_HEADING.test(l))
      Object.assign(state, { inSteps: false, headings: true, openIngredients: true });
    else if (READER_STEPS_HEADING.test(l))
      Object.assign(state, { inSteps: true, headings: true, openIngredients: false });
    else if (current.length > 1) {
      if (state.inSteps) state.steps++;
      else if (readerIsIngredientLine(l)) state.ingredients++;
      else if (state.ingredients && readerLooksLikeSentence(l)) {
        state.inSteps = true;
        state.steps++;
      }
    }
  }
  start();
  // Blokken zonder ingrediënten en zonder bereiding (zoals een losse documenttitel) zijn geen recept.
  return blocks.map(parseRecipeBlock).filter(r => r && (r.ingredients.length || r.steps.length));
}

// ---- Een al gelezen recept opschonen (2026-11-11) ----
//
// Voor AI-resultaten en voor recepten die al in Savour staan: opmaakresten uit een import weghalen, zonder
// één woord of hoeveelheid te veranderen.
// 1. kopjes als "# Ingredients", "**Method**" of "Bereiding" tussen de regels: weg (Savour heeft eigen kopjes);
// 2. een andere markdown-kop ("# Saus") wordt een onderdeel ("Saus:"), zoals Savour dat zelf schrijft;
// 3. "(Source: …)", "(No method provided.)": naar de beschrijving;
// 4. alle ingrediënten aan één stuk op één regel: elk op een eigen regel (readerSplitRunOn);
// 5. opmaaktekens ("**", "*…*", "---") weg.
// Geeft { ingredients, steps, description, changed } terug; changed = aantal aangepaste regels.
// ---- Allergeencodes achter ingrediënten (2026-11-15) ----
// Oostenrijkse recepten (Allergeninformationsverordnung) zetten de allergenen als letter achter het ingrediënt:
// "1.200 g Eier C", "960 g Butter G", "Mehl (glatt) A", "Rotwein O". Dat zijn geen woorden van het ingrediënt.
// Alleen als het recept duidelijk deze codes gebruikt (minstens twee regels, elke letter een geldige code)
// halen we ze weg en zetten we ze in de beschrijving, zodat er niets verloren gaat. "Vitamine C" in een gewoon
// recept blijft dus staan. Savour bepaalt de allergenen daarna zelf via de producten.
const ALLERGEN_CODES = {
  A: ['gluten', 'Gluten'],
  B: ['schaaldieren', 'Krebstiere'],
  C: ['ei', 'Ei'],
  D: ['vis', 'Fisch'],
  E: ["pinda's", 'Erdnüsse'],
  F: ['soja', 'Soja'],
  G: ['melk', 'Milch'],
  H: ['noten', 'Schalenfrüchte'],
  L: ['selderij', 'Sellerie'],
  M: ['mosterd', 'Senf'],
  N: ['sesam', 'Sesam'],
  O: ['sulfiet', 'Sulfite'],
  P: ['lupine', 'Lupinen'],
  R: ['weekdieren', 'Weichtiere']
};
const READER_ALLERGEN_TAIL = /\s+([ABCDEFGHLMNOPR](?:\s*[,/]\s*[ABCDEFGHLMNOPR])*)$/;

function readerAllergenCodes(lines) {
  const list = Array.isArray(lines) ? lines : [];
  const strip = l => {
    const x = String(l ?? '').trim();
    if (/:$/.test(x)) return null;
    const m = x.match(READER_ALLERGEN_TAIL);
    if (!m) return null;
    const name = x.slice(0, m.index).trim();
    // Er moet een echt ingrediënt overblijven (geen losse "A").
    // "Vitamine C" is geen allergeencode.
    if (/vitamine?$/i.test(name)) return null;
    return /\p{L}{2}/u.test(name) ? { name, codes: m[1].replace(/[^A-Z]/g, '').split('') } : null;
  };
  if (list.filter(strip).length < 2) return { lines: list, codes: [] };
  const codes = new Set();
  const out = list.map(l => {
    const hit = strip(l);
    if (!hit) return l;
    hit.codes.forEach(c => codes.add(c));
    return hit.name;
  });
  return { lines: out, codes: [...codes].sort() };
}

// Tekst voor in de beschrijving, in de taal van het recept (Duits, anders Nederlands).
function readerAllergenNote(codes, sample = '') {
  if (!codes.length) return '';
  const german = /\b(?:und|mit|Zucker|Mehl|Eier|Sahne|Butter|Milch|Salz|backen)\b/.test(sample);
  const parts = codes.map(c => `${c} ${ALLERGEN_CODES[c][german ? 1 : 0]}`);
  return `${german ? 'Allergene laut Rezept' : 'Allergenen volgens het recept'}: ${parts.join(', ')}`;
}

// Zie tidyRecipeLines: een opgeslagen %-gram-tabel omzetten. Geeft null als het geen duidelijke tabel is.
// Dezelfde regels als de lezer (dagrapport 06-12-2026): twee ingrediënten op één regel worden twee regels, en
// zonder kop weet Savour alleen dat het percentages zijn als ze samen op 100 uitkomen (of op minder, bij een
// regel "totaal 100 ..."). "water 120 240" uit een blad met twee gramkolommen wordt dus nooit "240 g water (120%)".
function readerPercentTidy(list) {
  const lines = list.map(l => readerClean(String(l ?? '')));
  const rows = lines
    .map(l => readerPercentRow(l))
    .filter(r => r && !r.lead && !/^(?:totaal|total)$/i.test(r.name))
    .flatMap(r => readerPercentSplit({ ...r }))
    .filter(r => !r.extra);
  if (rows.length < 3 || rows.length < lines.filter(Boolean).length * 0.6 || !readerPercentTable(rows)) return null;
  const sum = rows.reduce((n, r) => n + (readerNum(r.pct) || 0), 0);
  const totalPct = lines
    .map(l => (READER_PG_TOTAL.test(l) ? l.match(/\d+(?:[.,]\d+)?/g) : null))
    .find(nums => nums && nums.length === 2);
  const hundred =
    Math.abs(sum - 100) <= 1 || (totalPct && Math.abs(readerNum(totalPct[0]) - 100) < 0.5 && sum <= 100.5);
  if (!hundred) return null;
  const out = [];
  const notes = [];
  let changed = 0;
  for (const l of lines) {
    const total = l.match(READER_PG_TOTAL);
    const r = readerPercentRow(l);
    const split = r && !r.lead ? readerPercentSplit({ ...r }) : [];
    if (total && /\d/.test(l)) {
      const nums = l.match(/\d+(?:[.,]\d+)?/g);
      notes.push(`Totaal ${nums[nums.length - 1]} g`);
    } else if (READER_PG_EMPTY.test(l) || /^(?:totaal|total)$/i.test(l)) {
      // lege sjabloonregel
    } else if (split.length && split.every(x => !x.extra && readerNum(x.qty)))
      out.push(...split.map(readerPercentLine));
    else {
      out.push(l);
      continue;
    }
    changed++;
  }
  return { lines: out, notes, changed };
}

// Al opgeslagen met de oude lezer (vóór 06-12-2026): "30 g inuline (3%; kaneel 2,5 25)" (een tweede ingrediënt in
// de opmerking) wordt twee regels; en een blad met twee gramkolommen dat als "240 g water (120%)" werd gelezen
// (de percentages samen ver boven 100) verliest de verzonnen percentages: de grammen blijven, de andere kolom
// gaat naar de beschrijving. Geen getal verandert.
function readerPercentTidyOld(list) {
  const PCT_LINE = new RegExp(String.raw`^(${READER_PG_NUM}) g (\p{L}.*?) \((${READER_PG_NUM})%(?:; (.+))?\)$`, 'u');
  let changed = 0;
  let lines = [];
  for (const raw of list) {
    const l = readerClean(String(raw ?? ''));
    const m = l.match(PCT_LINE);
    const rest = m && m[4] ? readerPercentSplit({ name: '', pct: '', qty: '', extra: m[4] }).slice(1) : [];
    if (rest.length && rest.every(x => !x.extra && readerNum(x.qty))) {
      lines.push(`${m[1]} g ${m[2]} (${m[3]}%)`, ...rest.map(readerPercentLine));
      changed++;
    } else lines.push(raw);
  }
  const notes = [];
  const parsed = lines.map(l => readerClean(String(l ?? '')).match(PCT_LINE));
  const pct = parsed.filter(m => m && !m[4]);
  const sum = pct.reduce((n, m) => n + readerNum(m[3]), 0);
  const filled = lines.filter(l => readerClean(String(l ?? ''))).length;
  if (pct.length >= 2 && pct.length >= filled * 0.6 && sum > 150) {
    const ratios = pct.map(m => readerNum(m[1]) / readerNum(m[3]));
    const k = ratios[0];
    if (k > 1 && ratios.every(x => Math.abs(x - k) <= k * 0.03)) {
      notes.push(`Kolom ernaast in het blad: ${pct.map(m => `${m[3]} g ${m[2]}`).join(', ')}`);
      lines = lines.map((l, i) => (parsed[i] && !parsed[i][4] ? `${parsed[i][1]} g ${parsed[i][2]}` : l));
      changed += pct.length;
    }
  }
  return { lines, notes, changed };
}

function tidyRecipeLines(recipe, options = {}) {
  const notes = [];
  let changed = 0;
  // Uit ChatGPT-opmaak (2026-11-11): bij ingrediënten staat alleen "# Ingredients", en de ingrediënten zelf
  // (aan één stuk) staan bij de bereiding vóór het kopje "# Method". Dan horen de regels vóór dat kopje bij
  // de ingrediënten. Alleen als er verder geen ingrediënt is en die regels geen zinnen zijn; geen woord anders.
  let ingredientsIn = Array.isArray(recipe?.ingredients) ? recipe.ingredients : [];
  let stepsIn = Array.isArray(recipe?.steps) ? recipe.steps : [];
  const headingText = raw => {
    const x = readerClean(raw);
    const md = x.match(/^#{1,6}\s+(\S.*)$/);
    return readerClean(md ? md[1] : x).replace(/:$/, '');
  };
  const onlyLabels = ingredientsIn.every(l => {
    const x = readerClean(l);
    return !x || readerIsHeading(headingText(l)) || readerIsNote(x);
  });
  const methodAt = stepsIn.findIndex(l => READER_STEPS_HEADING.test(headingText(l)));
  if (
    onlyLabels &&
    methodAt > 0 &&
    stepsIn.slice(0, methodAt).every(l => {
      const x = readerClean(l);
      return x && !/[.!?]$/.test(x) && !/\p{L}[.!?]\s+\p{L}/u.test(x) && !readerIsHeading(headingText(l));
    })
  ) {
    ingredientsIn = [...ingredientsIn, ...stepsIn.slice(0, methodAt)];
    stepsIn = stepsIn.slice(methodAt);
    changed += methodAt;
  }
  // Regels uit een %-gram-blad die al zo zijn opgeslagen of zo uit de AI kwamen ("suiker 15 600"): zelfde vorm als
  // de lezer ("600 g suiker (15%)"), zodat omrekenen werkt. Alleen als de grammen overal hetzelfde veelvoud van het
  // percentage zijn; "totaal 100 4000" gaat naar de beschrijving, lege sjabloonregels "0 0" gaan weg.
  const old = readerPercentTidyOld(ingredientsIn);
  if (old.changed) {
    ingredientsIn = old.lines;
    changed += old.changed;
    notes.push(...old.notes);
  }
  const sheet = readerPercentTidy(ingredientsIn);
  if (sheet) {
    ingredientsIn = sheet.lines;
    changed += sheet.changed;
    notes.push(...sheet.notes);
  }
  const german = readerIsGerman([...ingredientsIn, ...stepsIn]);
  const tidy = (list, isIngredients) => {
    const out = [];
    for (const raw of Array.isArray(list) ? list : []) {
      const line = String(raw ?? '');
      // Een opsommingsteken vooraan ("-130 olie", "• 2 eieren") hoort niet bij het ingrediënt of de stap.
      const x = readerClean(line).replace(READER_BULLET, '').trim();
      if (!x) {
        if (line.trim()) changed++;
        continue;
      }
      const md = x.match(/^#{1,6}\s+(\S.*)$/);
      const head = readerClean(md ? md[1] : x).replace(/:$/, '');
      if (readerIsHeading(head) && !/\d/.test(head)) {
        changed++;
        continue;
      }
      if (readerIsNote(x)) {
        notes.push(readerNoteText(x));
        changed++;
        continue;
      }
      if (md) {
        out.push(`${head}:`);
        changed++;
        continue;
      }
      // Stapnummers vooraan ("4. Forme den Teig", "(2) Mengen"): Savour nummert de stappen zelf.
      const pieces = isIngredients
        ? readerSplitRunOn(x).map(p => readerQtyFirst(p, german))
        : [x.replace(/^\(?\d{1,2}[.)]\)?\s+(?=\p{L})/u, '')];
      // Alleen spaties anders ("400g          Sahne")? Dan de regel laten zoals hij is: dat is geen opschonen.
      if (pieces.length === 1 && pieces[0] === line.replace(/\s+/g, ' ').trim()) {
        out.push(line);
        continue;
      }
      changed++;
      out.push(...pieces);
    }
    return out;
  };
  const tidied = tidy(ingredientsIn, true);
  const steps = tidy(stepsIn, false);
  // Allergeencodes achteraan ("Eier C"): alleen bij importeren en als de kok ze niet wil houden
  // (options.allergenCodes). Bestaande recepten houden ze altijd: zo heeft de kok ze opgeslagen.
  const coded = options.allergenCodes ? readerAllergenCodes(tidied) : { lines: tidied, codes: [] };
  const before = String(recipe?.description || '').trim();
  const join = list => [before, ...list.filter(n => !before.includes(n))].filter(Boolean).join(' · ');
  const descriptionWithCodes = join(notes);
  if (coded.codes.length) {
    changed += coded.lines.filter((l, i) => l !== tidied[i]).length;
    notes.push(readerAllergenNote(coded.codes, [...tidied, ...steps].join(' ')));
  }
  const ingredients = coded.lines;
  const description = join(notes);
  // Met de letters, om ze terug te zetten als de kok ze toch wil houden (import.js, keepAllergenCodes).
  const withCodes = coded.codes.length ? { ingredients: tidied, description: descriptionWithCodes } : null;
  return { ingredients, steps, description, changed, allergenCodes: coded.codes, withCodes };
}
