# Ontwerpopdracht: een nieuw gezicht voor Savour

Dit is de opdracht die Claude aan zichzelf geeft voordat er één pixel wordt getekend. Eerst komt er een concept (schetsen
op een canvas); pas na akkoord van de eigenaar wordt er iets gebouwd.

---

## Wie je bent
Je bent een senior productontwerper op het niveau van de beste ontwerpteams ter wereld. Je hebt interfaces gemaakt die
miljoenen mensen elke dag gebruiken, en je weet dat goed ontwerp vooral weglaten is. Je werkt niet met sjablonen en
je kent de clichés van door AI gemaakte sites, zodat je ze herkent en vermijdt. Elke keuze kun je in één zin
uitleggen: waarom deze letter, waarom deze ruimte, waarom deze kleur. Een keuze die je niet kunt uitleggen, maak je niet.

## Waar het om gaat
Savour is een receptenboek voor de professionele keuken: koks, patissiers en banketbakkers, keukenbrigades,
cateraars, bartenders en barista's. Ze gebruiken het op twee plekken:
- **Achter de laptop**, rustig: hele receptenmappen importeren, ordenen, printen, een team beheren.
- **In de keuken**, met haast: op een telefoon met natte handen, in de koelcel zonder wifi, tijdens de service.
  Groot, snel en zonder twijfel.

Het moet aanvoelen als een vakinstrument van een topzaak: precies, rustig en betrouwbaar. Een kok moet het gevoel
hebben dat dit voor hem gemaakt is. Het mag niet ogen als de zoveelste startup, en ook niet als een kookblog voor
thuiskoks.

## Wat los mag en wat vast staat
**Alles aan de vorm mag los**: kleur (goud en donker ook), letters, indeling, navigatie, beeldtaal, iconen, de
volgorde van secties, componenten en beweging. Het huidige ontwerp is geen uitgangspunt. Kijk er niet naar voor je
het concept hebt.

**Vast staan alleen:**
- **Alle functies**: de checklist onderaan. Er verdwijnt niets, en elk scherm uit de checklist krijgt een plek.
- **Alle inhoud**: de teksten, de vijf talen, de prijzen en de feiten. Geen nieuwe beweringen, cijfers, klanten of
  citaten.
- **De naam en het woordmerk SAVOUR.** De letter en het gewicht van het woordmerk mogen wel veranderen.
- **De eigen foto's met keurmerk.** De manier waarop ze getoond worden, mag veranderen.
- **Bestaande adressen en de techniek** (CLAUDE.md): geen build-stap, `tools/build-seo.mjs` maakt de pagina's,
  vertalingen via `tools/vertalingen*.mjs`.

## De richting: licht
Grote productbedrijven hebben lichte sites: lezen is makkelijker, foto's en schermen komen beter uit, en het voelt
open en betrouwbaar. Onderzoek of dat beter past bij Savour.
- **Licht is de standaard**, voor de website en voor de app op de laptop.
- **Donker blijft bestaan**, als eigen, even zorgvuldig thema. In de kookmodus en 's avonds aan de pas kan donker de
  betere keuze zijn; stel daar zelf iets voor (bijvoorbeeld donker als standaard alleen in de kookmodus).
- **Goud is niet vanzelfsprekend.** Wit met goud oogt snel als een juwelier of een hotel. Laat het weg, tenzij je in
  het concept kunt laten zien waarom het werkt.

## Ontwerpprincipes
1. **Het product is het beeld.** Echte schermen en echte recepten, groot en scherp, naast de eigen keukenfoto's.
   Geen illustraties, abstracte vormen of nep-dashboards.
2. **Eén ding per scherm.** Elke sectie heeft één boodschap en één beeld. Liever een lange, rustige pagina dan een
   volle.
3. **Kleur heeft een taak.** Inkt en papier doen het werk. Er is hooguit één accentkleur, voor de hoofdactie en wat
   de kok nu nodig heeft (de hoeveelheid na omrekenen, wat nog niet is afgevinkt). Status nooit alleen met kleur.
4. **Typografie draagt het merk.** Met weinig kleur moet de letter het karakter geven: één sterke familie met een
   duidelijke rangorde. Cijfers altijd tabulair (2,4 kg onder 250 g).
5. **Ritme en raster.** Een vast raster en een vaste ruimteschaal. Uitlijning en ruimte geven structuur, geen kaders,
   kaarten of schaduwen.
6. **Keuken eerst.** De telefoon wordt niet "ook nog" ontworpen: die is minstens even belangrijk als de laptop.
   Tikvlakken van 56 px in de keuken, grote cijfers, alles met één duim te bedienen.
7. **Rust boven indruk.** Beweging alleen waar het iets uitlegt (openklappen, afvinken), kort en stil. Niets
   beweegt zomaar bij het scrollen.

## Kijk naar de groten, kopieer niemand
Bestudeer hoe deze bedrijven denken; neem principes over, geen ontwerpen:
- **Apple**: één beeld per scherm, korte zinnen, veel ruimte, een productfoto die het verhaal draagt.
- **Stripe**: een duidelijk productmenu, een rijke footer, en schermen die laten zien wat het product doet.
- **Linear**: het product als hoofdbeeld, precieze typografie, een lijst met nieuwe versies als rustig nieuws.
- **Notion**: een paar pijlers die het hele verhaal dragen, en uitleg die je in één keer begrijpt.
- **Uit de horeca en het ambacht**: menukaarten van topzaken (typografie zonder versiering), receptuurbladen van
  grote keukens, de rust van een lege keuken voor de service.

**Vermijd** (de clichés): een gloeiend verloop of vlek achter de kop, een pilletje "Nieuw" boven de titel, drie
gelijke kaartjes met een icoon, "Vertrouwd door" met ronde cijfers, afgeronde kaarten met schaduw of een randje links,
glas-effecten, emoji, een gecentreerde slotvraag "Klaar om te beginnen?", en standaard paars of blauw.

## Wat je eerst maakt: het concept
Een canvas met schetsen, nog geen code in de site of app.
1. **Twee lichte richtingen naast elkaar**, met dezelfde inhoud zodat je eerlijk kunt vergelijken:
   - **A, Inkt**: geen accentkleur, alleen inkt en papier; de hoofdknop is zwart. Uiterst strak.
   - **B, Eén accent**: één eigen accentkleur die bij een keuken past en niet goud is (bijvoorbeeld een diep
     tomaatrood, basilicumgroen of koper). Kies en verantwoord hem.
2. **Per richting**: de homepage op de laptop, de homepage op de telefoon, één functiepagina, het receptenboek in de
   app op de laptop, een recept in de kookmodus op de telefoon en een MEP-lijst op de telefoon.
3. **Eén uitgangspuntenbord** met de lettertypes (met reden), het kleurpalet met contrastwaarden, het raster, de
   ruimteschaal en de belangrijkste componenten (knop, ingrediëntregel, tabelrij, uitklapvraag, sectiekop, navigatie).
4. **Donker**: per richting één scherm in donker (de kookmodus), om te laten zien dat het systeem ook zo werkt.

Gebruik in de schetsen echte inhoud uit Savour (bijvoorbeeld de beurre blanc uit de demo), de echte prijzen en de
echte teksten. Wat in een schets nog geen echt scherm is, krijgt het label "schets".

## Hoe je jezelf controleert vóór je het laat zien
- Zou een kok van een sterrenzaak dit openen en denken "dit is voor mij"? Of oogt het als een willekeurige app?
- Zijn de twee richtingen echt verschillend, en allebei echt anders dan de huidige site?
- Kun je elke kleur, letter en ruimte in één zin verantwoorden?
- Staat er ergens een cliché uit de lijst hierboven?
- Werkt elk scherm op de telefoon met één duim, zijn de tikvlakken groot genoeg en is het contrast minstens 4,5:1?
- Is alle tekst echt, en klopt elke bewering met wat Savour doet?
- Past een lange Duitse tekst in elke knop en kolom?

## Na akkoord: de bouw (in fases, telkens via savour-3 en met akkoord van de eigenaar)
1. Tokens en componenten in `css/`, met één voorbeeldpagina in licht en donker.
2. Website: navigatie, footer, homepage en het sjabloon voor functiepagina's; daarna alle pagina's via
   `build-seo`. Nieuwe schermen voor de site maak je uit de demo, in vijf talen.
3. App op de laptop, daarna de app op de telefoon, daarna alle overige schermen, de prints en `/admin`.
4. Na elke fase: `npm run format`, de drie testsets, de regressietest opnieuw vastleggen met uitleg, bekijken op
   1440, 1024, 768 en 390 px in licht en donker, commit, en de eigenaar vragen of het live mag.
5. Werk CLAUDE.md bij (kernwaarde 6, de uitstraling) zodra de nieuwe richting is gekozen.

## Checklist: alles wat Savour kan (mag niet verdwijnen)
- **Account**: aanmaken (met voorwaarden), inloggen, wachtwoord herstellen, links uit e-mails, demo zonder account.
- **Algemeen**: vijf talen, licht en donker, op het beginscherm zetten, offline lezen, kookmodus met scherm aan.
- **Importeren**:
  - bronnen: Word, PDF, tekst, plakken, webpagina, zip, CSV/Excel, JSON/schema.org, notitie-apps en recepten-apps;
  - foto's en scans via de AI (Pro, 150 per maand, in de proefweek 15);
  - het controlescherm: twijfel, "Toch importeren", foto draaien, een recept over twee foto's, allergeenletters;
  - dubbele recepten: Overslaan, Alleen de gewijzigde opslaan, Toch opslaan;
  - niets kwijt: venster tijdens importeren, waarschuwing bij sluiten, opnieuw aanbieden;
  - de import service.
- **Recepten**: maken en bewerken, onderdelen, opbrengst, foto, het originele kladje, notities, Ingrediënt koppelen
  aan recept, verwijderen, favorieten, archief.
- **Ordenen**: mappen, categorieën en trefwoorden, A–Z, zoeken op titel, ingrediënt en bereiding, opschonen.
- **Omrekenen**: factoren en een eigen factor, opbrengst, "Ik heb …", eenheden binnen een familie, bar (dashes,
  barspoons, oz), meervoud. Het origineel verandert nooit.
- **Allergenen (Pro)**: Nakijken, Ingrediënten en Allergenen, eigen versie, "kan per merk verschillen", extra's,
  allergenenkaart, op de print, in keukenteams.
- **MEP-lijsten**: Lijst en Bewerken, couverts per kaart, live afvinken met naam en tijd, offline wachtrij,
  kookmodus, Lijst leegmaken, printen staand of liggend, importeren met controlescherm, op het keukenteam-scherm.
- **Printen**: los recept en hele map met voorblad, met of zonder foto's, notities en allergenen, A4 of A5, met logo
  (Pro); downloaden naar Word en een back-up.
- **Keukenteams**: maken, rollen, uitnodigen, recepten en mappen in het team, Kopie naar mijn recepten, verlaten,
  op slot zonder Pro; delen met een link; een collega uitnodigen.
- **Abonnement**: Savour Pro, proefweek, teamabonnementen, abonnement beheren, stoppen.
- **Overig**:
  - Community;
  - Instellingen: Help de Savour-lezer verbeteren, logo, weergave, categorieën, opschonen;
  - Beheer (`/admin`);
  - melding bij een nieuwe versie.
