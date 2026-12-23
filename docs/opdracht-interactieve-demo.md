# Opdracht: interactieve rondleiding van Savour

Bouw een doorklikbare productdemo van Savour, van het soort dat je kent van Supademo: echte schermen van de app, een oplichtende plek waar je klikt, één korte uitleg per stap, en zo in een paar minuten door het hele product. Ik stuur de link naar restaurants, hotels, cateraars en andere horecabedrijven. Na afloop moeten zij begrijpen wat Savour voor hun keuken doet en contact willen opnemen of het zelf willen proberen.

Neem alleen het principe over. Naam, vormgeving, teksten en code zijn van Savour zelf.

Lees eerst `CLAUDE.md` en `README.md`. Bekijk daarna de demo (`/?demo=1`), de publieke site en de handleiding (`tools/handleiding/`), zodat je weet wat Savour kan en hoe we erover praten.

## Voor wie

De ontvanger is een eigenaar, chef-kok of F&B-manager. Die opent de link tussendoor, vaak op de telefoon, kent Savour niet en heeft weinig tijd. Er is geen account, installatie of uitleg van mij nodig.

## Wat je bouwt

Een eigen pagina, `/rondleiding`, die los van de app werkt:

- **Startscherm:** wat je gaat zien, hoe lang het duurt en één knop om te beginnen. Meet de duur zelf; schat hem niet.
- **Speler:** een scherm uit Savour met een zacht pulserende gouden plek. Klikken op die plek brengt je naar het volgende scherm, alsof je de app zelf gebruikt. Bij de plek staat een tekstballon met een korte kop en hooguit twee zinnen.
- **Inzoomen:** de speler beweegt rustig naar het deel van het scherm waar het om gaat, zodat tekst ook op een telefoon leesbaar is.
- **Navigatie:** vorige en volgende, pijltjestoetsen, swipen, een voortgangsbalk en een hoofdstukkenlijst waarmee je direct naar een onderwerp springt. Wie naast de plek klikt, ziet waar hij wel moet klikken.
- **Link naar een stap:** elk hoofdstuk heeft een eigen adres (bijvoorbeeld `/rondleiding#importeren`), zodat ik een cateraar direct naar het juiste deel kan sturen.
- **Persoonlijke link:** met `?voor=Bedrijfsnaam` staat er op het start- en eindscherm "Rondleiding voor Bedrijfsnaam". Behandel die naam als onveilige invoer: alleen als tekst tonen, met een maximale lengte. Zonder naam ziet de pagina er ook compleet uit.
- **Eindscherm:** een samenvatting in een paar regels en twee knoppen: contact opnemen en zelf proberen in de demo. Gebruik de bestaande contactweg van de site.

## De schermen

Gebruik vastgelegde schermen van de echte app in demomodus, geen nagetekende schermen en niet de draaiende app zelf. Zo werkt de rondleiding altijd hetzelfde en kan er niets stukgaan terwijl een klant kijkt.

- Maak een script dat alle schermen opnieuw vastlegt en ook de positie van elke klikplek uit de pagina zelf haalt. Verandert de app, dan is één commando genoeg om de rondleiding bij te werken.
- Leg computer- en telefoonschermen apart vast. Op de telefoon krijg je telefoonschermen te zien, geen verkleinde computerschermen.
- De stappen (scherm, klikplek, tekst) staan in één overzichtelijk bestand, zodat ik teksten en volgorde kan aanpassen zonder de speler aan te raken.
- Gebruik alleen de demorecepten en verzonnen demogegevens. Heeft de demo ergens te weinig inhoud voor een overtuigend scherm, zoals een keukenteam met maar één map, vul dat dan aan in het vastlegscript en niet in de demo zelf.

## Het verhaal

Vertel één doorlopend verhaal: een keuken die van losse kladjes en Word-bestanden naar één receptenboek voor het hele team gaat. Elke stap laat zien wat de kok eraan heeft, niet alleen welke knop er zit.

1. **Importeren:** een Word-bestand, Excel, PDF of foto van een kladje wordt een net recept. De kok kijkt het na voordat het wordt opgeslagen; bij twijfel zegt Savour dat.
2. **Terugvinden:** zoeken, categorieën en mappen.
3. **In de keuken:** een recept openen, omrekenen naar een andere hoeveelheid, en de kookmodus met grote tekst.
4. **Samenwerken:** het keukenteam met Sous-chef, Kok en Werkvloer. Laat zien dat de werkvloer alles kan bekijken en niets per ongeluk kan veranderen.
5. **MEP-lijsten:** een lijst maken, een recept koppelen, afvinken op de telefoon en printen op één A4.
6. **Allergenen en foodcost:** de allergenenkaart en de kostprijs van een gerecht.
7. **Printen en delen:** een recept met het logo van de zaak, en delen met een link.

Houd het op ongeveer 25 tot 30 klikken. Wie alleen hoofdstuk 1, 3 en 4 bekijkt, moet Savour ook al begrijpen. Sla je iets over of voeg je iets toe, leg dan uit waarom.

## Teksten

- Nederlands, in de taal van een kok: kort, concreet en zonder verkooppraat. Spreek de lezer aan met "je".
- Beweer alleen wat je in de app of de code hebt gezien. Geen verzonnen cijfers, reviews of klantnamen, en niet de naam van de eigenaar.
- Is iets alleen beschikbaar met Pro of Zakelijk, zeg dat dan eerlijk bij die stap. Neem prijzen alleen over uit de bestaande bron (zie `CLAUDE.md`).
- Maak eerst alleen de Nederlandse versie. Bouw hem zo dat Engels, Duits, Frans en Spaans er later bij kunnen zonder de speler te veranderen.

## Vormgeving

De rondleiding is vaak het eerste wat een bedrijf van Savour ziet. Sluit aan op de publieke site: donker, goud (`#e8ca8d`), Inter, zachte schaduwen en het logo in Playfair Display. Het scherm van de app is de hoofdrol; alles eromheen blijft rustig. Overgangen zijn vloeiend en kort. Wie in zijn systeem minder beweging heeft ingesteld, krijgt geen animaties.

## Randvoorwaarden

- Gewone HTML, CSS en JavaScript, zonder framework of externe dienst, zoals de rest van Savour.
- De rondleiding laadt snel op een telefoon via 4G: het eerste scherm direct, de volgende schermen vooruit geladen. Vercel zit bijna aan de opslaglimiet en bewaart elke build, dus houd alle beelden samen onder 5 MB.
- Volledig te bedienen met het toetsenbord, met een zichtbare focus, leesbaar contrast en bruikbare teksten voor schermlezers.
- Zet de pagina voorlopig op `noindex` en niet in de sitemap. Het is een link die ik zelf verstuur.
- Maak een nette deelafbeelding en beschrijving, want de link komt vaak via WhatsApp of e-mail binnen.
- Tel alleen anoniem hoeveel mensen starten, welk hoofdstuk ze bereiken en of ze het einde halen. Sluit aan op de bestaande bezoektelling. Sla de bedrijfsnaam uit de link niet op en zorg dat hij ook niet in de telling belandt. Is hier een databasewijziging voor nodig, schrijf dan de SQL in `supabase/`; ik draai die zelf.

## Werkwijze

1. Kom eerst met een kort plan: de stappenlijst met per stap het scherm, de klikplek en de tekst. Wacht op mijn akkoord, want het verhaal is het belangrijkste.
2. Bouw daarna hoofdstuk 1 helemaal af, op computer en telefoon, en laat me dat zien voordat je de rest maakt.
3. Maak de overige hoofdstukken.
4. Loop de hele rondleiding zelf door op 375, 768 en 1440 pixels breed. Controleer bij elke stap dat de klikplek precies op het juiste onderdeel staat, dat de tekstballon niets belangrijks bedekt en dat de tekst klopt met wat je ziet. Controleer ook `?voor=` met een lange naam en met HTML erin.
5. Zet het op savour-3 en geef me de link. Naar main gaat het pas na "Goedgekeurd, live". Push zo weinig mogelijk.

Test alleen in de demo. Log nergens in en gebruik geen gegevens van klanten.

## Klaar is het als

- iemand die Savour niet kent de rondleiding op zijn telefoon zonder hulp van begin tot eind kan doorlopen;
- alle zeven onderwerpen erin zitten en elke bewering klopt met de app;
- ik een persoonlijke link naar een bedrijf kan sturen;
- ik met één commando alle schermen opnieuw kan vastleggen, en in het kort beschreven staat hoe dat werkt en waar ik de teksten aanpas.
