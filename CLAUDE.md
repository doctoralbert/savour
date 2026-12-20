# Savour — werkafspraken voor Claude

Savour is een receptbeheer-app voor professionele koks (Nederlands). Lees eerst `README.md` voor de structuur.

## Kernwaardes (van de eigenaar, bepalen elke ontwerpkeuze)

1. **Betrouwbaar**: een recept staat er precies zoals de kok het bedoelde. De AI verzint nooit hoeveelheden,
   ingrediënten of stappen; bij twijfel `needs_review`. Geen stille datawijzigingen zonder dat de gebruiker het ziet.
2. **Georganiseerd en overzichtelijk**: rustige, duidelijke schermen; snel het juiste recept vinden.
3. **Op elk apparaat**: laptop/desktop (importeren, beheren, printen) én telefoon/tablet in de keuken zijn even belangrijk.
4. **Snel in de keuken**: weinig klikken, grote leesbare tekst bij het raadplegen.
5. **Samenwerken**: keukenteams met rollen owner (beheert), editor (voegt toe en bewerkt) en viewer (bekijkt).
6. **Premium uitstraling**: standaard donker met goud (#e8ca8d). De publieke site (`css/site.css`, laag "Nieuwe stijl"; het menu bovenin blijft DM Sans)
   gebruikt Inter, zachte gouden kleurverlopen, kaarten zonder omlijning (alleen schaduw) en gecentreerde koppen zonder
   foto; het logo blijft Playfair Display. In de app nog Playfair Display voor koppen. Een licht thema is optioneel (Instellingen); lichte varianten staan onderaan `css/components.css` onder `body.savour-light`. Controleer nieuwe schermen in beide thema's.

Verdienmodel: gratis basis + Savour Pro (€2,99 p/m, €8,49 per 3 maanden of €29,99 p/j, via Stripe) + organisaties (in de code nog "team"; 5/10/25 plekken,
€8,99/€14,99/€29,99 p/m, €25,49/€42,49/€84,99 per 3 maanden, €89,99/€149,99/€299,99 p/j). Per maand en per 3 maanden komt er per betaling
€0,29 transactiekosten bij (aparte regel op de Stripe-factuur). Prijzen staan op twee plekken: `PLAN_PRICES` in `api/_lib/stripe.js` en
`PLAN_CENTS` in `js/features/pro.js`; lopende abonnementen houden hun oude prijs. Prijspagina: `proPlansHtml` (maand / 3 maanden / jaar). Gratis = tot 100 recepten, Savour-lezer, lid van keukenteams (alleen bekijken, printen en omrekenen; toevoegen en bewerken
in een team vraagt zelf Pro, ook als sous-chef of eigenaar: `supabase/2026-11-09-keukenteam-bewerken-alleen-met-pro.sql`, `canEditShared`). Pro = onbeperkt
recepten, zelf keukenteams maken, AI-import (max. 150 per maand), printen met het logo van je restaurant
(`js/features/print.js`, `supabase/2026-10-24-logo-op-prints.sql`; bij een team geldt het logo van de eigenaar). Nieuwe accounts: 7 dagen Pro gratis, maar ook dan tot 100 recepten
(`supabase/2026-10-23-proef-7-dagen.sql`: savour_paid_pro voor onbeperkt bewaren).
Wie stopt met Pro houdt alles bewaard, maar alleen de eerste 100 eigen recepten (oudste eerst) zijn open; de rest staat op slot tot hij weer Pro heeft (`lockedRecipeIds` in js/features/pro.js; niet openen, niet printen). Toevoegen boven de grens kan niet. Mislukte betaling (past_due): melding met betaalknop, 3 dagen om te betalen, daarna Pro op pauze tot de betaling rond is (`renderPaymentDueBanner`, `supabase/2026-12-10-betaling-mislukt.sql`). Een keukenteam werkt alleen zolang de eigenaar Pro heeft (ook proefperiode); daarna staat het op slot maar blijft alles bewaard (`supabase/2026-11-01-keukenteam-alleen-met-pro.sql`). Regels in de database:
`supabase/2026-10-22-gratis-pro-teams.sql` (savour_is_pro, savour_my_plan). Beheer: /admin (api/admin.js). Importeren gaat altijd eerst via de eigen lezer
(`js/features/recipe-reader.js`, test: `npm run test:lezer`); alleen bij twijfel en met Pro naar de AI.
De server (`api/ai-import.js`) controleert Pro en de limiet. Foto rechtop zetten telt ook als AI-import, max. 10 per uur (`savour_reserve_ai_orient`, `supabase/2026-12-13-foto-rechtop-telt-mee.sql`). Instellen: `docs/savour-pro-instellen.md`.
Importeren mag nooit iets kwijtraken (`supabase/2026-11-11-import-nooit-kwijt.sql`): elk bestand gaat naar de privé-bucket `import-uploads` (tabel `import_uploads`,
Beheer → AI → Geïmporteerde bestanden), de server bewaart elk AI-resultaat meteen in `ai_import_results` en Savour biedt niet-opgeslagen
resultaten bij het openen opnieuw aan (`offerPendingAiImports`). Elke AI-aanvraag heeft een vaste `request_key`: opnieuw proberen na een
weggevallen verbinding geeft het bewaarde resultaat (niet dubbel betalen). Wat OpenAI rekent, telt altijd als AI-import. Tijdens importeren
staat er een venster zonder kruisje (`showImportBusyBar`) en waarschuwt de browser bij afsluiten (`importNeedsWarning`).
Tekst in markdown/ChatGPT-opmaak (`# Ingredients`, `**Method**`, `(Source: …)`, alle ingrediënten op één regel) leest de lezer netjes
(`readerClean`, `readerSplitRunOn`, `readerIsNote`); AI-resultaten en bestaande recepten gaan door `tidyRecipeLines` (zelfde regels, geen woord
anders; een hoeveelheid achteraan gaat naar voren, `readerQtyFirst`, "Boter 250 g" → "250 g boter", zodat omrekenen werkt). Oostenrijkse allergeenletters achter ingrediënten ("Eier C", "Butter G") haalt `tidyRecipeLines` alleen bij importeren weg (optie
`allergenCodes`, minstens twee regels; ze komen in de beschrijving). De kok ziet het en kan met "Letters laten staan" kiezen ze te houden
(`keepAllergenCodes`, onthouden in de browser); bestaande recepten houden hun letters altijd. Stapnummers vooraan gaan weg. Ingrediënten die de AI uit een zin van de bereiding haalde
gaan eruit (`aiStepOnlyIngredients`, de kok ziet welke); "twijfel" met twee gelijke lezingen vervalt (`withoutEmptyDoubts`); een tweede foto
zonder titel en ingrediënten hoort bij het recept ervoor (`mergeContinuationPages`). Savour vraagt één keer of het oude recepten met zulke resten mag opschonen (`offerRecipeTidy`, back-up in `recipe_tidy_backups`,
`supabase/2026-11-11-recepten-opschonen.sql`).
Wat de kok zelf verbetert is de belangrijkste les voor de lezer: per geïmporteerd recept bewaart `recipe_import_origins` wat de lezer/AI las
(`as_read`) en wat de kok opsloeg (`as_saved`); verschil met het recept nu = latere verbeteringen (`saveImportOrigins`, alleen met
"Help de Savour-lezer verbeteren", `supabase/2026-11-11-import-herkomst.sql`). Claude controleert elke avond de imports en de
ingrediëntnamen (cloud-routine "Savour: dagelijks rapport per mail"), schrijft een rapport met verbeterpunten en een kant-en-klare
opdracht in `daily_reports` (`supabase/2026-11-17-dagrapport.sql`), en Savour mailt dat naar het contactadres
(`api/_lib/onderhoud.js` → `sendDailyReports`, cron `/api/admin?taak=rapport`). Geen pull requests meer.
Weergaven per pagina: /admin → Pagina's (`pageViews` in api/admin.js, uit `site_visits`; titels uit `site/paginas.json` van
build-seo), blogartikelen apart. Eigen apparaten (elk apparaat dat /admin opent), testbrowsers en robots tellen niet mee.
Blogdatums: de oude artikelen zijn eenmalig gespreid (`tools/blog-datums.json`, nooit vroeger dan de echte datum).
Op 13 december 2026 zijn alle artikelen opnieuw gespreid (22 oktober tot die dag, `spreadBlogDates`, opnieuw met `BLOG_RESPREAD=1`). Nieuwe artikelen gaan op verschillende dagen live, één per dag, niet in groepjes, en krijgen de echte datum van die dag.
Blog: elk artikel heeft Jop Schreurs als schrijver (`BLOG_AUTHOR` in `tools/build-seo.mjs`, ook als author in schema.org).
Covers: `node tools/build-seo.mjs` schrijft `tools/blog-covers.json` (foto per artikel), daarna `py -3 tools/blog-afbeeldingen.py`
(nieuw artikel: regel in ONDERWERP) en nog een keer build-seo. Nieuwe sfeerfoto's: prompts in `docs/beelden-gemini.md`.
Vindbaarheid: het nachtelijk onderhoud haalt Google Search Console en Bing op (`api/_lib/zoekmachines.js`, tabellen
`seo_daily`/`seo_items`, `supabase/2026-11-23-zoekmachines.sql`); /admin → Zoekmachines (grafiek per land) en een trend
onder elk dagrapport. Instellen: `docs/zoekmachines-volgen.md`.
Opslag: originele kladjes staan in de privé-bucket `recipe-sources` (`recipe_sources.image_path`; oude in `image` verhuizen 's nachts),
geïmporteerde bestanden blijven 60 dagen. Nachtelijk onderhoud: `api/_lib/onderhoud.js` (Vercel Cron, `CRON_SECRET`), met de opruimlijst
`storage_cleanup_queue` voor bestanden van verwijderde recepten en accounts (`supabase/2026-11-11-opslag-ontlasten.sql`).
Lezer leren (`js/features/reader-learning.js`, `supabase/2026-11-10-lezer-leren.sql`): anonieme tellingen van elke import (geen inhoud) en voorbeelden met inhoud van accounts met "Help de Savour-lezer verbeteren" (standaard aan, Instellingen; alleen tekstbronnen). Beheer → Savour-lezer: bekijken en downloaden; daarvan maak je lezer-tests. De lezer verandert nooit vanzelf.
Mep-lijsten (onder Menu's in het hoofdmenu, `js/features/mep.js`, `supabase/2026-11-17-mep-lijsten.sql` + `-herstel.sql`): per post kaarten → kopjes → onderdelen;
Lijst (fotoband met couverts per kaart, hokjes, live via Realtime, offline wachtrij, kookmodus, ⋯ Lijst leegmaken), Bewerken, printen op één A4.
Ook als blok op het keukenteam-scherm (renderTeamMep). Maken en beheren alleen met Pro (`supabase/2026-11-17-mep-alleen-pro.sql`), afvinken voor iedereen. Importeren uit Excel/Word/tekst/foto via de MEP-lezer (`js/features/mep-reader.js`,
test: `npm run test:mep`) en `js/features/mep-import.js`; de kok keurt alles goed in het controlescherm. Teksten die Savour opslaat via `mepTr`.
Publieke pagina in vijf talen: `tools/site-mep-functie.mjs` (/mep-lijsten), met schermen `assets/app/[licht/]mep-*.jpg`; handleiding: eigen hoofdstuk; blog `tools/site-blog-mep.mjs`.
Doelgroepen (voor-wiepagina's + blog, vijf talen): koks, patissiers en banketbakkers (`tools/site-patisserie.mjs`),
keukenbrigades, cateraars (`tools/site-catering.mjs`), bartenders en barista's, ijsmakers (`tools/site-ijs.mjs`, /voor-ijsmakers;
foto's `assets/keuken/ijs-*.jpg`). Vakjargon per doelgroep: extra blok uit `tools/site-vakjargon.mjs`. Opdracht en fotoprompts: `docs/opdracht-doelgroepen.md`.
Bartenders en barista's: voor-wiepagina `tools/site-bar.mjs` (/voor-bartenders); omrekenen kent dashes, barspoons en oz bij een drank
(blijft oz, `BAR_LIQUID` in `js/features/scale.js`); cocktails vallen onder Dranken; barproducten: `supabase/2026-11-19-ingredienten-bar.sql`.
Keukenteam: rollen Sous-chef, Kok en Werkvloer (werkvloer ziet hetzelfde menu, met de recepten en mappen van de zaak; `werkvloerMenuData`). Categorieën per team: `recipes.team_category` + `shared_maps.settings.categories` (`supabase/2026-12-06-keukenteam-categorieen.sql`, `teamCategories`); een recept kan in meer categorieën staan (`recipes.team_categories`, hoofdcategorie eerst, editor "Ook in", `recipeTeamCats`, `supabase/2026-12-07-teamrecept-meer-categorieen.sql`). Een eigen recept kan ook in meer categorieën (`recipes.extra_category_ids`, `recipeOwnCats`, `supabase/2026-12-08-eigen-recept-meer-categorieen.sql`); "in het keukenteam zetten" neemt notities en categorieën mee (`saveSharedMapSelection`). Gegevens van een medewerker (naam, wachtwoord, inlognaam) wijzigt de eigenaar alleen als hij het account zelf aanmaakte (api/team-invite.js).
Gedeeld recept (/r/...) zonder account opent in hetzelfde receptscherm als de app (`body.guest-recipe`, `openPublicRecipeBySlug`); overnemen of toestemming vragen (`recipe_copy_requests`, `supabase/2026-12-13-recept-overnemen-vragen.sql`, verzoek bij het belletje). Herinneringsmails (nachtelijk onderhoud): na een dag zonder recepten één keer, een concept na 2 dagen één keer; aan of test in Beheer → Nieuwsbrief. Beheer v2: Overzicht begint met vandaag (`renderAdminHome`); bezoeken blijven anoniem, dus nooit bezoeker aan account koppelen zonder de privacyverklaring aan te passen.
Rondleiding zonder account (`/rondleiding`, `/en/tour`, `/de/rundgang`, `/es/recorrido`, `/fr/visite`; `?voor=Bedrijfsnaam`): teksten in `rondleiding/stappen.json`, schermen met `npm run rondleiding`, uitleg `tools/rondleiding/LEESMIJ.md`. Staat op noindex. Op het beginscherm vul je de naam van je zaak in (mag leeg); de naam gaat als lead naar `tour_leads` (`savour_tour_lead`, `supabase/2026-12-14-rondleiding-leads.sql`, alleen naam en taal, alleen op savour.page) en staat in Beheer → Groei → Rondleiding. Knop naar de rondleiding: startpagina naast de demo en onderaan in de footer (`TOUR_CTA` in `tools/build-seo.mjs`).
Beheer v3 (14 december 2026): licht met Savour-goud en menu links (`css/admin-licht.css`, laadt als laatste, alleen binnen `.admin-shell`). Samengevoegd: Groei (rondleiding, nieuwsbrief, referral), Website (bezoekers, pagina's, zoekmachines), Import & AI (lezer, ingrediënten, AI-gebruik); AdSense staat onder Financiën. Oude tabnamen werken nog (`ADMIN_TAB_GROUP`). Overzicht: omzet, kosten en bruto winst deze maand, Acties (alles wat goedkeuring of aandacht vraagt, ook elke open mail en verstuurde herinneringsmails; goedkeuren of afvinken met ✓ Klaar, afgevinkt staat in admin_settings `acties_afgevinkt`, `adminActionList`), de rechtse kaart is winst of verlies sinds de start, en de grafiek omzet & winst per maand. Licht/donker-knop onderin het menu (`adminToggleTheme`, localStorage `savour_admin_theme`): alle kleuren via `--a-*`-variabelen in `css/admin-licht.css`; de oude vaste kleuren staan als variabelen in `css/admin-kleuren.css`, gemaakt door `tools/admin-kleuren.py` (opnieuw draaien na CSS-wijzigingen in het beheer). Bovenin elk tabblad wie er online is (`renderAdminOnlineTop`). Website → Rondleiding: openen, starten, hoofdstukken en einde uit `site_visits` (`tourStats`). Keukenteam verwijderen alleen na het woord VERWIJDEREN (`deleteTeam`, cascade: teamrecepten, MEP-lijsten, leden). Testaccounts (`testAccountIds` in onderhoud.js: beheerder, accounts op eigen apparaten, Beheer → Accounts → Testaccount) en werkvloer krijgen nooit een herinneringsmail; per persoon gaat er ooit maar één herinneringsmail (welke soort ook). Afgevinkte acties: tabel `admin_actions_done` (een rij per actie). Berichten = mailbox (`api/_lib/mailbox.js`, `supabase/2026-12-14-mailbox.sql`): Postvak IN (contactformulier en bugs, prullenbak via `deleted_at`), Verzonden, Concepten (`admin_mails`), nieuwe mail, beantwoorden, doorsturen, cc/bcc, bijlagen tot 3 MB, handtekening (admin_settings `mail_signature`, afbeelding standaard `assets/mail/handtekening-jop.jpg`, eigen afbeelding in de openbare bucket `mail-public`). Afzender `Jop Schreurs | Savour <contact@savour.page>` (of `MAIL_FROM_PERSONAL`); echte binnenkomende mail staat niet in het beheer, alleen in het postvak van contact@savour.page.
Keukenteam gekoppeld (14 december 2026): een eigen recept in het keukenteam zetten maakt een teamrecept met `source_recipe_id` naar het eigen recept; triggers zetten de inhoud beide kanten op door (`savour_recipe_sync`, alleen titel t/m koppelingen, niet de teamcategorieën), koppelen mag alleen aan je eigen recept (`savour_recipe_link_check`). Eigen recept weg = teamrecept blijft los staan (`supabase/2026-12-14-keukenteam-gekoppeld.sql`, back-ups in `recipe_link_backups`).
Pop-upmeldingen voor de beheerder (web push, `api/_lib/push.js`, `supabase/2026-12-14-meldingen.sql`): knop 🔔 in /admin per apparaat (`adminPushToggle`, iPhone alleen vanaf het beginscherm), `sw.js` toont ze. Nieuwe mail (inbound, contactformulier, bug, import service), nieuwe betalende gebruiker (`notifySubscriptionChange` 'nieuw') en nieuwe gebruiker (trigger op auth.users via pg_net → `/api/admin?taak=melding`, geheim `push_hook_secret`; werkvloer nooit).
Rondleidingen per scherm (17 december 2026, `js/features/tour.js`): de eerste keer op een scherm (bibliotheek, recept, toevoegen, mappen, keukenteam, MEP-lijsten en een MEP-lijst, allergenen, foodcost, instellingen) een korte rondleiding met uitgelicht vlak. Vanzelf alleen voor accounts van na `TOUR_SINCE` en in de demo; iedereen kan hem starten via het i-knopje (`HELP_TOURS`). Onthouden per account en apparaat (`onboardingFlag('tour_…')`). Nieuw scherm of knop? Zet de stap in `TOURS`; een stap waarvan het element ontbreekt valt vanzelf weg.
Hoofdmenu (20 december 2026, `js/features/app-menu.js`): drie knoppen en een brede zoekbalk: Recepten (met mappen en allergenen) · Menu's (alle menu's, foodcost, mep-lijsten) · Keukenteams, en rechts Mijn Savour (daar ook taal en licht/donker); geen verticaal menu. Telefoon onderin (`renderBottomNav`): Recepten, Menu's, Toevoegen, Keukenteams, Meer. Waar Menu's nog niet aan staat (savour.page, `foodcostTestOn`) heet de knop "Foodcost en mep" en komt onderin Mappen; werkvloer heeft alleen Recepten, Mep-lijsten en Keukenteams. Schrijf "mep-lijst" met kleine letters, nooit MEP in hoofdletters (in het Nederlands). Eén geheel: elk scherm heeft hetzelfde kader, dezelfde kop (`.section-head.photo-band`, 160 px hoog, 36 px titel), dezelfde tabbladen (`.kp-tabs`) en vlakken (`.mn-panel`); die regels staan op één plek onderaan `css/app-nav.css`. Nieuw scherm? Zet het daar in de lijst met kaders. Een open menu heeft vier tabbladen (`menusTab`: Kaart, Kostprijs, MEP, Allergenen); Foodcost → Menu's opent een menu daar (`openCostMenu`). Bij een recept zet "In menu zetten" (`recipeToMenu`) het in een gerecht van een menu; op de telefoon in het ⋯-menu.
Menu's (18 december 2026, `js/features/menus.js`, voorlopig alleen waar de volledige foodcost aan staat, `foodcostTestOn`): menu → gerechten → componenten zonder prijzen, dezelfde gegevens als Foodcost → Menu's en Gerechten (`cost_menus`, `cost_menu_items`, `cost_dishes`). Een open menu staat als menukaart (gangen onder elkaar, `menusCourseHtml`); een klik klapt een gerecht open om in te vullen. De partie (`components[].post`) kiest de kok pas in het venster MEP-lijsten maken (`menusMakeMep`), niet op de kaart; dat zet alles in één MEP-lijst per partie (kaart: een MEP-kaart per gerecht, arrangement: één kaart met een kopje per gerecht), vult een lijst met dezelfde naam aan en haalt nooit iets weg. Een nieuw gerecht in Foodcost vraagt in welk menu het staat.
Nieuw menu: Savour vraagt eerst gangenmenu (`kind` arrangement) of à la carte kaart (`kind` kaart, `menusCreate`). De kaart heeft een eigen vormgeving (`menusCardHtml`): koppen (`cost_menu_items.section`, `supabase/2026-12-20-kaart-met-koppen.sql`), twee kolommen en de prijs met btw (dezelfde `sell_price` als in Foodcost). Foodcost → Gerechten bundelt de gerechten per menu, uitklapbaar (`costDishGroups`); losse gerechten staan apart in een eigen blok met een eigen knop. Foodcost opent op Overzicht (20 december 2026): drie stappen (prijzen, koppelen, eerste gerecht), voortgang en "Nog te doen" (`costTodos`: prijs, opbrengst, gewicht, hoeveelheid, elk met een knop). Hoeveelheid per bord vul je in de lijst zelf in (`costAmountInput`, gerecht en Menu's). Savour stelt alleen voor: opbrengst uit de som van de ingrediënten (`askCostYield`, `fcIngredientSum`), gangbare gewichten met bron USDA (`FC_WEIGHT_HINTS`, alleen aanvullen met een bron). Zout en peper zonder hoeveelheid: één vast bedrag in Foodcost → Instellingen (`cost_settings.seasoning_cost`, `supabase/2026-12-20-foodcost-zout-en-peper.sql`); kraanwater is € 0. Heet een ingrediënt hetzelfde als een recept, dan kiest de kok "Dit is een ingrediënt, geen recept" (`setCostLineRecipe`).
Menu's staan als kaartjes (`menusTilesHtml`, naam via `menusRenameMenu`). Een gangenmenu heeft een prijs per aantal gangen (3 t/m 7, `menusGangsHtml`, `cost_menus.course_prices`, `supabase/2026-12-20-gangenprijzen.sql`); bij minder gangen kiest de kok zelf welke gerechten meetellen.
Savour-richtprijzen (20 december 2026): zonder eigen prijs rekent Savour met een afgeronde horecaprijs uit `tools/richtprijzen.mjs` (met de hand, per kg, liter of stuk, met gemiddeld gewicht per stuk; nooit een leverancier noemen, nooit een prijs verzinnen). Aangepast? `node tools/richtprijzen.mjs` en `supabase/2026-12-20-richtprijzen.sql` opnieuw draaien (tabel `cost_base_prices`, vertaalde namen via `ingredient_list`). Delen 5 keukens hun prijs, dan wint de mediaan. Wat nog geen richtprijs heeft: Beheer → Import & AI → Ingrediënten zonder prijs.
Pakbon of factuur lezen (20 december 2026, Foodcost → Ingrediënten en Overzicht): `js/features/delivery-reader.js` (zonder scherm, test: `npm run test:pakbon`, alleen verzonnen bonnen) leest PDF, Excel, csv en geplakte tekst en rekent elke regel na (aantal × prijs = bedrag); `js/features/delivery-import.js` is het controlescherm. Een foto of scan schrijft de AI over (mode `pakbon` in `api/ai-import.js`, opdracht in `api/_lib/pakbon.js`, telt als AI-import, twee lezingen vergeleken). Alleen zekere regels staan aangevinkt; opslaan en ongedaan maken gaan via de prijslijst-import, met de datum van de bon, dus een oude bon verdringt nooit een nieuwere prijs.
Community: forum voor alle ingelogde accounts (Mijn Savour → Community, `js/features/community.js`,
`supabase/2026-11-10-community-forum.sql`); naam uit het profiel, nooit e-mail; beheerder verbergt, zet vast, sluit.
Vercel bouwt alleen `main` en de testtak `savour-3` (`vercel.json` → `git.deploymentEnabled`): opslag en builds sparen.

## Technische afspraken

- Geen build-stap: gewone `<script>`-bestanden die globale functies delen. De laadvolgorde staat in `index.html`;
  `js/main.js` als laatste. Topniveau-code die iets uitvoert hoort in `main.js`, niet in feature-bestanden.
- **Nooit een bestaande functie overschrijven** met een nieuwe laag (`window.x = function` of `const old = x`).
  Pas de functie aan waar hij staat. Elke functienaam bestaat precies één keer.
- Escaping: `esc()` voor HTML-tekst en attributen, `escJs()` voor tekst in `onclick="fn('...')"`.
- Pop-ups hebben één vormgeving (`css/dialogs.css`): kleine vragen gecentreerd met een rond teken en gouden lijntje, werkvensters links uitgelijnd, op de telefoon van onderen. Keuzes in `askChoice` krijgen waar het kan een `icon` uit `js/core/icons.js`.
- Geen `confirm()`/`prompt()`: gebruik `askConfirm()` en `askText()` uit `js/core/dialog.js` (werken ook in ingebouwde browsers).
- Foto's altijd via `compressPhoto()` voordat ze worden opgeslagen of naar de AI gaan.
- Rechten in de interface (`canEditShared` e.d.) zijn alleen gemak; de echte beveiliging moet in Supabase RLS zitten.
- API-routes in `api/` controleren het Supabase-token via `api/_lib/auth.js` als ze iets kosten of gegevens raken.
- Teksten in de interface en code-commentaar zijn Nederlands. De app is ook in het Engels, Duits, Spaans en Frans
  (taalknop bovenin, `js/core/i18n.js`). Nieuwe interfacetekst? Voeg een regel toe in `tools/vertalingen.mjs`
  en de Franse regel in `tools/vertalingen-fr.mjs`, en draai `node tools/build-i18n.mjs`. Recepten en namen van gebruikers worden nooit vertaald.
- Vindbaarheid (zoekmachines en AI): de losse pagina's (`/over-savour`, `/en/about`, ...) en `sitemap.xml` worden
  gemaakt door `node tools/build-seo.mjs` uit de teksten in `public-pages.js` en de Pro-pagina. Teksten daar
  aangepast? Draai daarna `node tools/build-i18n.mjs && node tools/build-seo.mjs`. Verder: `robots.txt`, `llms.txt`,
  de kop van `index.html` (beschrijving, Open Graph, schema.org) en de deelafbeelding `assets/savour-og.png`
  (`tools/og-image.html`).
- Eigen foto's (`assets/keuken`, `assets/kladjes`) hebben een keurmerkje rechtsonder (donker plaatje met woordmerk): nieuwe
  foto erin zetten en `node tools/keurmerk.mjs` draaien. Waar de site een foto bijsnijdt (bovenaan een pagina, duo's)
  staat hetzelfde keurmerkje als laag erop (`PHOTO_MARK` in `tools/build-seo.mjs`, `.photo-mark` in `css/site.css`). De originelen staan in `beelden-origineel/` (niet online, `.vercelignore`).
  Prompts voor nieuwe sfeerfoto's: `docs/beelden-gemini.md`.
- Live gezet? Draai daarna `npm run indexnow`: dat meldt nieuwe en gewijzigde adressen uit `sitemap.xml` bij Bing aan (`npm run indexnow -- --kijk` toont ze eerst).
- Wijzigingsdatum in de sitemap: alleen als de tekst van de pagina zelf verandert (`tools/sitemap-datum.mjs`), niet door menu, footer of "Lees ook".
- Links tussen artikelen ("Lees ook"), de lijst "Handig in elke keuken" op de startpagina en extra regels onder pagina's: `tools/site-handig.mjs`. Nieuw artikel? Geef het daar een regel en zet het bij twee of drie andere.
- Gratis gereedschap (14 december 2026, vijf talen, zonder account): losse pagina's `/recept-omrekenen` (`js/recept-omrekenen.js`, rekent met `js/features/scale.js`) en `/foodcost-calculator` (`js/foodcost-calc.js`), teksten in `tools/site-gereedschap.mjs`. Nieuw gereedschap: daar toevoegen; footer, startpagina en `llms.txt` volgen vanzelf. Er wordt niets naar Savour gestuurd.
- Savour verwijdert nooit zelf gegevens zonder dat de gebruiker daarom vraagt (zie `js/data/duplicates.js`).
- Links uit e-mails (bevestigen, wachtwoord herstellen) worden afgehandeld in `readAuthRedirect`/`handleAuthRedirect` (`js/features/auth.js`).

## Werkwijze bij elke wijziging

1. `npm start` en de regressietest draaien vóór je begint (zie README).
2. Wijziging maken, `npm run format`.
3. Regressietest opnieuw: onverwachte verschillen eerst verklaren. Bedoelde verschillen: `tests/expected.json` bijwerken.
4. Kleine, duidelijke Git-commit met Nederlandse uitleg van het waarom.
