# Opdracht: volledige controle van Savour (site, app en backend)

Je controleert Savour van voor tot achter. Lees eerst `CLAUDE.md` en `README.md`; de kernwaardes en afspraken daarin gelden voor alles wat je doet.

## Spelregels

- **Eerst alleen kijken, niets veranderen.** Je maakt een rapport. Niets aanpassen, committen, pushen of in de database schrijven tot Jop per punt akkoord geeft.
- **Alleen melden wat je zelf hebt gezien.** Per bevinding: het bestand met regelnummer, of de URL, wat er staat, wat het zou moeten zijn en hoe je het hebt gecontroleerd. Weet je iets niet zeker, schrijf dan "niet zeker" en wat er nog nodig is om het te controleren. Nooit iets verzinnen: geen cijfers, datums, prijzen of oorzaken.
- **Database:** alleen lezen (Supabase MCP, project `qmzfqfmpylkgcnxsedse`). SQL die iets wijzigt, schrijf je als voorstel in een bestand in `supabase/`; Jop draait die zelf.
- **Testen in de app:** alleen in de demo (`/?demo=1`), uitgelogd, of met het testaccount claude-test1 (Jop logt zelf in). Nooit inloggen op het account van Jop of van klanten. Geen wachtwoorden typen, geen betalingen doen, geen accounts aanmaken.
- **Privacy:** recepten en gegevens van klanten zijn vertrouwelijk. Kijk alleen naar tellingen en structuur, niet naar de inhoud van privé-recepten. Zet geen klantgegevens in het rapport.
- **Geheimen:** nooit sleutels, tokens of wachtwoorden in het rapport, de chat of een bestand zetten.
- **Vercel:** zo min mogelijk builds. Niets pushen tijdens de controle.

## 1. Inhoud van de publieke site (vijf talen: NL, EN, DE, ES, FR)

Controleer:

1. **Prijzen**
   - Ze zijn overal gelijk aan `PLAN_PRICES` in `api/_lib/stripe.js` en `PLAN_CENTS` in `js/features/pro.js`.
   - Pro: €2,99 per maand, €8,49 per 3 maanden, €29,99 per jaar.
   - Organisaties met 5, 10 of 25 plekken, per maand, per 3 maanden en per jaar.
   - Bij maand- en kwartaalbetalingen staat de transactiekost van €0,29 vermeld.
   - Controleer dit op de prijspagina (`proPlansHtml`), in de FAQ, in `llms.txt`, in schema.org in `index.html`, op alle losse pagina's in `site/` en in de blogs.
2. **Wat gratis is en wat Pro is**
   - Gratis: tot 100 recepten, de Savour-lezer, lid van een keukenteam met alleen bekijken, printen en omrekenen.
   - Pro: onbeperkt recepten, zelf keukenteams maken, AI-import (max. 150 per maand), logo op prints, MEP-lijsten maken.
   - Nieuwe accounts krijgen 7 dagen Pro, maar ook dan tot 100 recepten.
   - De tekst moet overal kloppen met de code (`savour_is_pro`, `canEditShared`, de limieten in `api/ai-import.js`).
3. **Beloftes en feiten**
   - Elke bewering over wat Savour kan, moet in de code terug te vinden zijn.
   - Geen verzonnen cijfers, klantaantallen, reviews of datums.
   - Elk getal op de site (bijvoorbeeld "1.400 recepten in 2 minuten") moet een bron hebben, anders melden.
4. **Namen**
   - Nergens de naam of het gezicht van de eigenaar, behalve Jop Schreurs als schrijver van de blogs (`BLOG_AUTHOR`).
   - Geen namen van klanten of zaken die Savour gebruiken.
5. **Vertalingen**
   - Ontbrekende of onvertaalde teksten: draai `node tools/build-i18n.mjs` en lees wat het meldt.
   - Nederlandse tekst op een Engelse, Duitse, Spaanse of Franse pagina.
   - Vertalingen die iets anders beweren dan het Nederlands.
   - Recepten en namen van gebruikers mogen niet vertaald zijn.
6. **Blog**
   - Elk artikel heeft een datum die niet in de toekomst ligt en niet vroeger is dan de echte datum (`tools/blog-datums.json`).
   - Elk artikel heeft de schrijver, een cover, werkende links en geen dubbele artikelen.
   - Er staan nooit twee nieuwe artikelen op dezelfde dag.
7. **Links en afbeeldingen**
   - Alle interne links werken (geen 404). Elke pagina in `sitemap.xml` bestaat.
   - `robots.txt` en `llms.txt` kloppen.
   - Elke afbeelding bestaat en heeft een alt-tekst.
   - Eigen foto's hebben het keurmerkje (`tools/keurmerk.mjs`, `PHOTO_MARK`).
8. **Vindbaarheid**
   - Elke pagina heeft een titel, een beschrijving, een canonical en hreflang voor de vijf talen.
   - Open Graph klopt. Schema.org is geldige JSON.
   - Er zijn geen dubbele titels.
9. **Opmaak**
   - Steekproef van de belangrijkste pagina's op telefoon (375px), tablet en computer, in het donkere en het lichte thema.
   - Let op tekst die overloopt, knoppen die wegvallen en slecht leesbaar contrast.

## 2. De app (in de demo en met claude-test1)

Loop de belangrijkste stromen door en noteer wat misgaat:

- **Recepten:** toevoegen, bewerken, omrekenen (ook oz, dashes en barspoons bij dranken), printen, delen, favorieten, categorieën (ook meer per recept), mappen, zoeken, de letters A–Z, conceptrecepten.
- **Importeren:** tekst, Word, PDF, Excel, foto.
  - Draai `npm run test:lezer`, `npm run test:mep`, `npm run test:schaal` en `npm run test:foodcost`. Alles moet slagen.
  - Er gaat nooit iets verloren en de AI verzint niets: bij twijfel staat er `needs_review`.
- **Keukenteams:**
  - Rollen owner, sous-chef, kok en werkvloer. Elke rol ziet en mag alleen wat hoort.
  - Gratis leden kunnen niet bewerken.
  - Een team staat op slot zonder Pro, maar alles blijft bewaard.
  - Bekijk als medewerker; de plekken van Zakelijk komen uit de database (`seats_used`).
- **MEP-lijsten:** maken, kaarten, kopjes, regels, koppelen aan een recept, afvinken, printen, importeren, en hoe ze in het keukenteam staan.
- **Overig:** instellingen, licht en donker thema, de vijf talen, offline, Savour als app, community, foodcost en allergenen.
- **Console:** geen fouten in de browserconsole en geen mislukte netwerkverzoeken.

Draai ook de regressietest uit de README: `npm start` en daarna de regressietest. Leg elk onverwacht verschil uit.

## 3. Backend en database

1. **API-routes in `api/`**
   - Elke route die iets kost of gegevens raakt, controleert het Supabase-token via `api/_lib/auth.js`.
   - Beheerroutes zijn alleen voor beheerders.
   - Foutmeldingen laten geen geheimen of interne details zien.
   - Er staan geen geheime sleutels in de code die naar de browser gaat.
2. **Supabase RLS**
   - Voor elke tabel: staat RLS aan en kloppen de policies met de rechten uit `CLAUDE.md`? Kan een gebruiker gegevens van een ander lezen of wijzigen?
   - Draai `get_advisors` (security en performance) en beoordeel elke melding.
   - Controleer de opslagbuckets `recipe-sources` en `import-uploads`: zijn ze privé?
3. **Functies**
   - `savour_is_pro`, `savour_paid_pro`, `savour_my_plan`, `savour_org_seats_used` en de keukenteam-triggers.
   - Kloppen ze met de regels (proef, betaald, werkvloer, plekken)? Lees de SQL-bestanden in `supabase/` en vergelijk ze met wat er echt in de database staat.
4. **Stripe**
   - De prijzen en plannen in `api/_lib/stripe.js` kloppen.
   - De webhook controleert de handtekening.
   - Lopende abonnementen houden hun oude prijs.
   - Opzeggen werkt en je houdt al je recepten.
   - Niet echt betalen: alleen de code lezen, of testmodus als Jop dat goedkeurt.
5. **AI-import**
   - Er wordt gecontroleerd op Pro en de limiet van 150 per maand.
   - De `request_key` voorkomt dat dezelfde import twee keer wordt betaald.
   - Elk resultaat wordt bewaard in `ai_import_results`.
6. **Nachtelijk onderhoud (`api/_lib/onderhoud.js`)**
   - De cron is beveiligd met `CRON_SECRET`.
   - De opruimlijst wist alleen wat weg mag. Bestanden blijven 60 dagen bewaard.
   - Het dagrapport wordt gemaild.
   - Zoekmachines: Search Console en Bing worden opgehaald.
   - Kijk in de Vercel-logs van de laatste week of er fouten zijn.
7. **Vercel**
   - `vercel.json` laat alleen `main` en `savour-3` bouwen.
   - Er draaien geen builds van andere takken.
   - `.vercelignore` laat geen bestanden meegaan die niet online horen.
8. **Gegevens**
   - Savour verwijdert nooit zelf iets zonder dat de gebruiker erom vraagt (`js/data/duplicates.js`).
   - Back-ups bij het opschonen (`recipe_tidy_backups`).

## 4. Code

- **Dubbele functies:** elke functienaam bestaat precies één keer. Er zijn geen overschreven functies (`window.x = function`, `const old = x`).
- **Escaping:** nergens `innerHTML` met tekst van gebruikers zonder `esc()` of `escJs()`.
- **Dialogen:** geen `confirm()` of `prompt()`.
- **Foto's:** foto's gaan altijd eerst door `compressPhoto()`.
- **Opmaak:** draai `npm run format` en kijk of er iets verandert, maar commit niets.

## Het rapport

Schrijf het rapport in `docs/controle-AAAA-MM-DD.md`, met de echte datum van vandaag.

1. **Samenvatting:** hoeveel bevindingen per ernst:
   - **kritiek:** veiligheid, verlies van gegevens, verkeerde prijs, betalingen;
   - **belangrijk:** iets klopt niet of werkt niet;
   - **klein:** tekst, opmaak.
2. **Bevindingen, de ergste eerst.** Per bevinding:
   - waar het zit;
   - wat er mis is;
   - hoe je het hebt gecontroleerd;
   - een voorstel om het op te lossen;
   - of het zeker of niet zeker is.
3. **Wat je hebt gecontroleerd en in orde vond**, kort per onderdeel, zodat duidelijk is wat wel bekeken is.
4. **Wat je niet kon controleren en waarom.**

Stop daarna en vraag Jop welke punten je mag oplossen. Werk dan per oplossing volgens de werkwijze uit `CLAUDE.md`:
- eerst op savour-3;
- de regressietest;
- een kleine commit in het Nederlands;
- pas na "Goedgekeurd, live" naar main.
