// Vertaaltest (28 december 2026, melding van een Engelstalige gebruiker): samengestelde meldingen en foutmeldingen van de
// server mogen in het Engels, Duits, Spaans en Frans niet in het Nederlands blijven staan.
// Draaien: npm run test:vertaling. Mist er iets? Regel toevoegen in tools/vertalingen.mjs en vertalingen-fr.mjs.
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = path => fs.readFileSync(new URL(path, root), 'utf8');

// De echte vertaler uit de app, los van het scherm.
const source = read('js/core/i18n.js');
const core = source.slice(source.indexOf('let i18nFound'), source.indexOf('function isTranslatable'));
globalThis.window = {};
const translators = {};
for (const lang of ['en', 'de', 'es', 'fr']) {
  await import(new URL(`js/i18n/${lang}.js`, root));
  const { strings, patterns } = window.SAVOUR_I18N[lang];
  const dictionary = {
    strings: new Map(Object.entries(strings)),
    patterns: patterns.map(([re, to]) => [new RegExp(re), to])
  };
  translators[lang] = new Function('i18nDictionary', 'currentLanguage', `${core}; return translateText;`)(
    dictionary,
    lang
  );
}

// Zoals ze op het scherm komen: met een getal, een naam of meer alinea's.
const SCREEN = [
  '1 recept begint met een nummer, bijvoorbeeld',
  '3 recepten beginnen met een nummer, bijvoorbeeld',
  '1 recept staat dubbel in je bibliotheek, bijvoorbeeld',
  '3 recepten staan dubbel in je bibliotheek, bijvoorbeeld',
  'Van elk recept blijft er één staan. Alleen kopieën die precies hetzelfde zijn (naam, opbrengst, ingrediënten en bereiding) worden verwijderd. Mappen, favorieten en keukenteams gaan over naar het recept dat blijft.\n\nTartaar (2×)\nSoep (3×)\n… en nog 4',
  '4 dubbele recepten verwijderd, 2 niet gelukt. Probeer het opnieuw.',
  'Nieuw: Vis, Vlees. Krijgen trefwoorden: Saus. Je eigen categorieën en trefwoorden blijven staan.',
  'Nieuw: Vis, Vlees. Je eigen categorieën en trefwoorden blijven staan.',
  'Krijgen trefwoorden: Saus. Je eigen categorieën en trefwoorden blijven staan.',
  '12 recepten uit Savour · 3 december 2026',
  'Opbrengst: ',
  'gewicht per bosje?',
  '3 ingrediënten gekoppeld',
  '1 ingrediënt gekoppeld',
  'Zout en peper zonder hoeveelheid (€)',
  'met 9% btw (Savour haalt die eraf)',
  '3 prijzen opgeslagen · 1 gerecht duurder · 2 boven doel',
  '1 prijs opgeslagen · 0 gerechten duurder · 0 boven doel',
  'De importmodule kon niet worden geladen.',
  'Ander bestand',
  '2 bestanden overgeslagen: hoort niet bij "Word". Kies "Bestanden kiezen" om alles mee te nemen.',
  '1 bestand overgeslagen: hoort niet bij "Word". Kies "Bestanden kiezen" om alles mee te nemen.',
  "2 bestanden overgeslagen: dit soort bestand (.mp3) kan Savour niet lezen. Recepten lezen gaat uit PDF, Word, tekst, foto's, webpagina's en exports van recepten-apps.",
  '1 bestand klaar om te verwerken.',
  '3 bestanden klaar om te verwerken.',
  '3 recepten die de AI al voor je heeft gelezen, zijn nog niet opgeslagen (a.pdf). Ze tellen al als AI-import: je hoeft ze niet opnieuw te laten lezen.',
  '3 bestanden overgeslagen: type wordt niet ondersteund.',
  '1 bestand overgeslagen: type wordt niet ondersteund.',
  '2 / 5 bestanden verwerkt · 1 mislukt · 40%',
  'Import mislukt',
  'Bestanden worden bewaard…',
  '1 recept staat al in je receptenboek',
  '3 recepten staan al in je receptenboek',
  '3 recepten overgeslagen: stonden er al',
  '1 recept overgeslagen: stond er al',
  '1 recept heeft geen ingrediënten',
  '3 recepten hebben geen ingrediënten',
  'Dat is meestal geen recept, bijvoorbeeld een webpagina zonder recept. Savour slaat dat recept niet op. De rest opslaan?',
  'Dat is meestal geen recept, bijvoorbeeld een webpagina zonder recept. Savour slaat die recepten niet op. De rest opslaan?',
  'In 1 recept stond tekst die de AI niet zeker kon lezen (geel gemarkeerd). Heb je die gecontroleerd en waar nodig verbeterd?',
  'In 3 recepten stond tekst die de AI niet zeker kon lezen (geel gemarkeerd). Heb je die gecontroleerd en waar nodig verbeterd?',
  'Goedkeuren mislukt',
  '3 recepten opgeslagen.',
  '3 recepten opgeschoond · 1 niet gelukt',
  '1. Tik onderaan in Safari op Delen (het vierkantje met de pijl omhoog).\n2. Kies “Zet op beginscherm”.\n3. Tik op “Voeg toe”.\n\nLog daarna één keer in met “Ingelogd blijven” aan. Dan werkt Savour ook zonder internet.',
  'Tik rechtsboven in Chrome op ⋮ en kies “App installeren” of “Toevoegen aan startscherm”.\n\nLog daarna één keer in met “Ingelogd blijven” aan. Dan werkt Savour ook zonder internet.',
  'In deze ingebouwde browser kun je niets installeren. Tik op ••• of het menu en kies “Open in browser” (Safari of Chrome). Kies daar opnieuw “App installeren”.',
  'Kies in Safari bovenin Archief → “Voeg toe aan Dock”.',
  'Klik rechts in de adresbalk op het installatie-icoon (een schermpje met een pijl), of kies in het menu van je browser “Savour installeren”.',
  'Verwijderen… 2 / 5',
  '3 recepten verwijderd · 1 niet; probeer het opnieuw',
  'Mep-lijsten klaar: Grill, Koud. 3 onderdelen toegevoegd; wat er al stond, bleef staan.',
  'Mep-lijsten klaar: Grill. 1 onderdeel toegevoegd; wat er al stond, bleef staan.',
  'Openen: Grill',
  'Mep-lijst opgeslagen: 5 onderdelen',
  'Een Savour-gebruiker wil “Soep” graag overnemen.',
  'Tom wil “je recept” graag overnemen.',
  'Een Savour-gebruiker wil “je recept” graag overnemen.',
  'Overige recepten',
  'Naar boven',
  'Tom wil “Soep” graag overnemen.',
  'Dit logo kan niet worden gelezen. Gebruik PNG of JPG.',
  'In de proefperiode bewaar je tot 100 recepten',
  'Je gratis account bewaart tot 100 recepten',
  'Met Savour Pro bewaar je onbeperkt recepten (vanaf €2,99 per maand). Je bestaande recepten blijven bewaard.',
  'Zonder Savour Pro zijn je eerste 100 recepten open. De rest blijft bewaard en gaat meteen weer open met Savour Pro.',
  'Betaal binnen 3 dagen, anders gaat Savour Pro op pauze tot de betaling rond is.',
  'Je eerste 100 recepten zijn open, de rest staat op slot.',
  'Op pauze zijn alleen je eerste 100 recepten open; de rest staat op slot, maar blijft bewaard.',
  'Bij welk keukenteam hoort je team?',
  'Iedereen in dat keukenteam kan Savour Pro krijgen.',
  'Naam van je keukenteam',
  'Bijvoorbeeld de naam van je restaurant. Je team ziet deze naam.',
  'Tot 3 december 2026, met maximaal 100 recepten. Daarna ga je vanzelf terug naar gratis; je betaalt niets zonder dat je zelf kiest.',
  'Tot 3 december 2026. 3 van 100 recepten; onbeperkt bewaren kan met Savour Pro. Daarna ga je vanzelf terug naar gratis, tenzij je zelf Pro kiest.',
  '3 van 150 AI-imports gebruikt deze maand.',
  '3 van 15 AI-imports gebruikt in de proefweek.',
  'Je probeert Savour Pro 7 dagen gratis, zonder betaalgegevens: AI-import en keukenteams, tot 100 recepten.',
  'Welkom bij het team van Rosa',
  'Via je team: Rosa. De eigenaar van het team beheert de plekken; je hoeft niets te betalen.',
  "Word, PDF en tekst lees je gratis in (nog 85 van 100 recepten in je gratis account). Foto's, handgeschreven en gescande recepten leest de AI: alleen in Savour Pro.",
  "Word, PDF en tekst lees je gratis in. Foto's, handgeschreven en gescande recepten leest de AI: alleen in Savour Pro.",
  "Foto's lezen gaat met AI",
  "Foto's lezen gaat met AI: alleen in Savour Pro.",
  'Dat is onderdeel van Savour Pro (vanaf €2,99 per maand). Met de gratis Savour-lezer importeer je Word, PDF en tekst.',
  'naar de bereiding',
  '3 ingrediënten naar het keukenteam kopiëren?',
  '1 ingrediënt naar het keukenteam kopiëren?',
  '“Soep” staat in je recepten.',
  'Grill: 3 recepten. De recepten blijven staan, alleen zonder categorie.',
  '3 van 10 plekken met Pro (jij en de werkvloer tellen mee)',
  'Pro-plek van a@b.nl vrijgeven?',
  'Diegene blijft in het team, maar heeft geen Pro meer via jouw abonnement.',
  '“Soep” verwijderen uit Rosa?',
  'Dit recept hoort bij het keukenteam en wordt voor het hele team verwijderd. Wil je het zelf bewaren? Voeg het dan eerst toe aan je eigen recepten.',
  'Recept kon niet worden verwijderd',
  'Controle van het persoonlijke recept is mislukt',
  'WAARSCHUWING: het persoonlijke recept kon niet worden gevonden',
  'Recept uit keukenteam verwijderd; persoonlijke recept behouden',
  'Inlognaam: ross\nWachtwoord: zoals je het net hebt ingevuld\n\nGeef dit door aan de medewerker. Inloggen kan op savour.page met de inlognaam in plaats van een e-mailadres.',
  'Wachtwoord: abc123',
  'Tom verwijderen uit het team van “Rosa”?',
  'Dit lid verwijderen uit het team van “Rosa”?',
  'De recepten die in het keukenteam staan, blijven van het keukenteam.',
  'Je bent uitgenodigd voor het keukenteam Rosa in Savour.',
  'Uitnodiging voor Rosa in Savour',
  'Sessie verlopen. Log opnieuw in.',
  'Je ziet je recepten zoals ze op 12 dec, 10:30 op dit toestel stonden. Wijzigen kan weer zodra je verbinding hebt.',
  'Je ziet je recepten zoals ze op dit toestel stonden. Wijzigen kan weer zodra je verbinding hebt.',
  'Deel 2',
  'Deel 2 verwijderen?',
  'Mijn account →',
  'Bereidingsstap 3',
  'Eén ingrediënt per regel',
  'Eén stap per regel',
  'Recepten aan Vis toevoegen',
  'Weet je zeker dat je de map “Vis” wilt verwijderen?',
  'Tom zit nu in het team als sous-chef, met Pro',
  '3 recepten opgeslagen · 1 overgeslagen (stond er al)',
  '3 recepten opgeslagen · 2 niet opgeslagen',
  'Savour-lezer: 5 zeker, 2 twijfel. AI leest de twijfelgevallen na: 1 van 2 delen…'
];

// Foutmeldingen die de app van de server overneemt.
const SERVER_FILES = ['ai-import', 'bug-report', 'import-url', 'pro-checkout', 'pro-portal', 'team-invite'];
const fromServer = SERVER_FILES.flatMap(file =>
  [...read(`api/${file}.js`).matchAll(/(?:error:|Error\()\s*(['"`])((?:\\.|(?!\1).)*)\1/g)].map(m =>
    m[2].replace(/\$\{[^}]*\}/g, '3').replace(/\\'/g, "'")
  )
).filter(text => / /.test(text) && !/^Method not allowed|^Invalid login|^OPENAI_/.test(text));

const DUTCH =
  /(^|[^\p{L}])(het|een|niet|wordt|recepten|ingrediënten|bestanden|naar|voor|je|jouw|graag)(?=$|[^\p{L}])/iu;
let failed = 0;
for (const text of [...SCREEN, ...fromServer])
  for (const [lang, translate] of Object.entries(translators)) {
    const shown = translate(text);
    if (shown !== null && !DUTCH.test(shown)) continue;
    failed++;
    console.error(`✗ ${lang}: ${text}${shown === null ? '' : ` → ${shown}`}`);
  }
console.log(`${SCREEN.length + fromServer.length} teksten in 4 talen, ${failed} fout`);
process.exit(failed ? 1 : 0);
