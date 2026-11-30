# Opdracht: groei (december 2026)

Voor Claude, in een nieuwe sessie. Lees eerst `CLAUDE.md` en `README.md`. Werk op tak `concepten`, test op
`savour-3`, live alleen na "zet live" van de eigenaar. Doe één onderdeel per keer: bouwen, testen, committen, laten zien.
Begin met A en B (de grootste lekken), daarna C, D en E.

## Waarom (onderzoek 29 november)

- Er komen 3 à 5 echte bezoekers per dag. De hoge cijfers in /admin van eind oktober en begin november waren vooral robots;
  sinds 10 november tellen we alleen mensen.
- Nieuwe accounts komen vooral via ChatGPT en gedeelde links. Google toont Savour 100–200 keer per dag op plek 15–30, wat
  0–4 klikken per dag oplevert.
- Grootste lek na het aanmelden: recepten worden wel gelezen maar niet opgeslagen. Op 13 november werden twee foto's gelezen
  op een telefoon (0 opgeslagen). Op 19 november vond Savour 10 recepten in een groot Word-bestand (0 opgeslagen); de AI gaf
  daarvoor 0 recepten terug. Daarna kwamen die gebruikers niet meer terug: de meeste nieuwe accounts zijn één dag actief.
- Het nachtelijk ophalen van Google Search Console loopt sinds ongeveer 21 november niet meer (`seo_daily`).

## Wat live mag en wat in test blijft

| Onderdeel | Waar |
|---|---|
| A. Concept-recepten en meldingen | eerst `savour-3`; live na akkoord van de eigenaar |
| B. Herinneringsmail na 1 dag | eerst `savour-3`, met een testmail naar het contactadres; live na akkoord |
| C. Foodcost "Snel rekenen" + tabblad "Binnenkort in Savour" | **live** (na test op `savour-3`) |
| C. De rest van foodcost (prijslijsten, koppelen, gerechten, menu's, Savour-indicatie) | **alleen test** |
| D. Vindbaarheid: Search Console herstellen, pagina's verbeteren | live (gewone site-wijzigingen) |
| D. Aanmelden bij vergelijkingssites | de eigenaar meldt zich zelf aan; Claude zoekt uit en schrijft de teksten |
| E. Meta-advertentie | de eigenaar zet hem zelf aan; Claude helpt stap voor stap, maakt geen account en vult geen betaalgegevens in |

## A. Concept-recepten en meldingen

Doel: nooit meer een gelezen recept kwijt. Alles wat Savour leest (lezer of AI) wordt meteen bewaard als **concept**. De
kok keurt het daarna goed, wanneer het hem uitkomt.

- **Database:** een nieuw SQL-bestand in `supabase/`, dat de eigenaar zelf draait. Bijvoorbeeld een kolom `status` op `recipes`
  (`concept` of leeg). RLS blijft zoals hij is.
- **Importeren:** zodra er iets gelezen is, de recepten opslaan met status `concept`. Het controlescherm blijft, maar
  "Opslaan" wordt "Goedkeuren". Sluit de kok het scherm of de browser, dan blijft alles als concept bewaard.
  - Sluit aan op wat er al is: `ai_import_results`, `offerPendingAiImports`, `import_uploads.recipes_saved`.
  - De bewaarde AI-resultaten moeten ook concept worden.
- **Concept in de app:** een duidelijk label "Concept, nog controleren" bij het recept en in de lijst.
  - Een concept staat niet in keukenteams, gedeelde links, exports en prints, tot het is goedgekeurd.
  - Telt een concept mee voor de grens van 100 recepten? Leg dat voor aan de eigenaar; mijn advies is ja, anders is de grens te omzeilen.
- **Meldingen:** een belletje in de bovenbalk (computer en telefoon) met een teller en een lijstje, bijvoorbeeld:
  - "Nog 3 recepten in concept. Bekijk en keur goed."
  - een AI-import die nog wacht;
  - een uitnodiging voor een keukenteam;
  - "Je proefperiode Pro loopt over 2 dagen af".
  Elke melding verwijst naar de juiste plek. Alleen meldingen die er nu toe doen; geen pop-ups die de kok onderbreken.
- **Uitzoeken:** waarom de AI op 19 november 0 recepten gaf terwijl de lezer er 10 vond (Word-bestand van 17 MB). Kijk
  naar de bestandsgegevens in `import_uploads` en `ai_import_results`, niet naar de inhoud van het recept.
- **Controleren:** licht en donker thema, telefoon en computer, vijf talen (`tools/vertalingen.mjs`,
  `tools/vertalingen-fr.mjs`, daarna `node tools/build-i18n.mjs`), de lezer-tests (`npm run test:lezer`).

## B. Herinneringsmail na 1 dag

- In het nachtelijk onderhoud (`api/_lib/onderhoud.js`, met `api/_lib/mail.js`) een mail aan wie al langer dan 24 uur
  recepten in concept heeft staan.
- **Maximaal één keer per reeks concepten.** Leg vast wat er verstuurd is (een kleine tabel, SQL voor de eigenaar), zodat
  niemand twee keer dezelfde mail krijgt.
- **Inhoud:**
  - "Je hebt nog 10 recepten in concept staan", met een knop die meteen het concept opent;
  - daaronder kort hoe je Savour verder gebruikt: omrekenen, kookmodus, mappen, je team uitnodigen.
  - Rustig en in de huisstijl, in de taal van de gebruiker. Onderaan een link om deze mails uit te zetten.
- **Ook voor wie na 1 dag 0 recepten heeft:** dezelfde soort mail ("Zet je eerste recepten erin, zo werkt het"). Eén keer.
- **Testen:** eerst alleen naar het contactadres van de eigenaar. Laat de mail zien voordat hij aan gaat voor iedereen.

## C. Foodcost: "Snel rekenen" live, de rest in test

Het foodcost-werk staat op tak `claude/sad-antonelli-9369c6` (ook op `savour-3`, nog niet in `concepten` of `main`).

- **Samenvoegen:** voeg die tak samen met `concepten`. Zet alles behalve "Snel rekenen" achter een testschakelaar, zodat
  het op savour.page niet zichtbaar is. Zichtbaar wél op de testsite en voor de beheerder.
  - Voorbeeld: een functie `foodcostTestOn()` die kijkt naar de host of het beheerdersaccount.
  - Één functie, niet op meerdere plekken een eigen check.
- **Live, onder Tools → Foodcost:**
  1. Tabblad **Snel rekenen**: het handmatige formulier, zoals de gratis calculator op de website.
  2. Tabblad **Binnenkort in Savour**, met een korte, eerlijke uitleg van wat we testen:
     - prijslijsten van leveranciers inladen;
     - producten en recepten aan prijzen koppelen;
     - automatisch de kostprijs van een gerecht en een menu uitrekenen, en bijwerken als een prijs verandert.
     Geen datums beloven. Een link "Laat het ons weten" naar contact mag.
- De SQL voor de Savour-indicatie (`supabase/2026-11-24-foodcost-indicatie.sql`) is niet nodig voor wat er live gaat.
  Werkt "Snel rekenen" zonder database? Controleer dat.
- **Controleren:** vijf talen, licht en donker, telefoon. Op savour.page geen spoor van de testonderdelen, ook niet in het menu
  of in de zoekfunctie.

## D. Vindbaarheid

1. **Search Console herstellen:** uitzoeken waarom `seo_daily` voor Google stopt rond 21 november
   (`api/_lib/zoekmachines.js`, de logs van de nachtelijke taak). Herstellen. De ontbrekende dagen ophalen als dat kan.
2. **Pagina's die bijna scoren:** haal uit `seo_items` de zoekopdrachten en pagina's met veel vertoningen op plek 8–30.
   Kies er vijf en verbeter per pagina:
   - de titel en de beschrijving;
   - een kop die precies de zoekvraag beantwoordt;
   - een paar alinea's met echte inhoud.
   Geen verzonnen cijfers. Laat het plan eerst zien.
3. **AI-assistenten (ChatGPT is nu de beste bron):** controleer of `llms.txt` en de vergelijkings- en voor-wiepagina's
   actueel zijn: map uploaden, kladjes, MEP-lijsten, foodcost "Snel rekenen", vijf talen.
4. **Vergelijkingssites:** Savour staat al op Capterra, G2, Software Advice, GetApp, Product Hunt, AlternativeTo en
   Wikidata. Zoek uit welke van deze bestaan, gratis zijn en passen. Maak per site een kant-en-klare tekst om te plakken:
   - SaaSHub, SourceForge, Slant, TrustRadius, Crozdesk, SaaSworthy, BetaList, Indie Hackers;
   - AI-gidsen: There's An AI For That, Futurepedia;
   - lijsten voor de horeca en voor koks in Nederland, België, Duitsland en het Verenigd Koninkrijk.
   De eigenaar meldt zich zelf aan; Claude maakt geen accounts. Zet geplaatste vermeldingen daarna als `sameAs` in
   `index.html`.

## E. Meta-advertentie: zo goedkoop en doelgericht mogelijk

Help de eigenaar stap voor stap in Meta Advertentiebeheer, in de browser op de laptop: zo betaal je geen Apple-kosten, en
het btw-nummer staat bij de facturering. Claude klikt alleen mee als de eigenaar dat vraagt, en vult nooit betaalgegevens in.

- **Beelden en teksten:** `advertenties/instagram-2026-11/en/` (notes, folder, library) en de README daar. Elke
  advertentie heeft een eigen `?bron=`-link.
- **Beslissing voor de eigenaar: Meta Pixel ja of nee.**
  - **Zonder pixel:** doel "Verkeer", optimaliseren op linkklikken. Simpel, maar Meta zoekt dan klikkers, niet mensen die een
    account maken.
  - **Met pixel:** de pixel meldt "account gemaakt". Meta zoekt dan mensen die zich aanmelden, wat goedkoper per aanmelding is.
    Dat kan alleen met toestemming via de cookiemelding (AVG) en een regel in de privacyverklaring. Bouw dat alleen na akkoord.
- **Doelgroep:** koks. Gebruik Advantage+ doelgroep met suggesties (professioneel koken, chef, patisserie, horeca,
  koksopleiding), leeftijd 20–55. Begin met één groep landen: de Engelstalige versie samen met Nederland en België,
  of apart. Leg de keuze voor.
- **Plaatsingen:** Instagram (feed, Stories, Reels) en Facebook. Laat Meta kiezen (Advantage+ plaatsingen); dat is meestal
  goedkoper. De beelden zijn er al in 4:5 en 9:16.
- **Budget:** een klein dagbudget, 7 dagen, drie advertenties in één set. Na 3 à 4 dagen de slechtste stoppen.
- **Meten:** /admin → Bezoekers en "Eigen links (?bron=)", nieuwe accounts in die week, en (na A) hoeveel daarvan
  recepten goedkeuren. Na de week een kort overzicht: wat kostte één nieuw account, en welke boodschap werkte.

## Afspraken

- Nooit zelf gegevens verwijderen, niets verzinnen, geen stille wijzigingen (zie `CLAUDE.md`).
- SQL schrijft Claude als bestand; de eigenaar draait het. Controleren gebeurt alleen lezend.
- Na elke wijziging: `npm run format`, `node tools/build-seo.mjs` bij JS/CSS, regressietest, Nederlandse commit.
- Laat bij A en B eerst het plan zien (datamodel en hoe het scherm eruitziet), en bouw pas na akkoord.
