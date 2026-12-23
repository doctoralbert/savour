// Blogartikelen (naast de twee in tools/site-content.mjs). Praktisch, uit de keuken, en eerlijk over wat
// Savour wel en (nog) niet kan. tools/build-seo.mjs maakt er pagina's van in het Nederlands en Engels;
// de Duitse en Spaanse versies staan in tools/site-pages-de.mjs en tools/site-pages-es.mjs.
import { TEMP_POSTS } from './site-blog-temperaturen.mjs';

export const BLOG = [
  ...TEMP_POSTS,
  {
    id: 'vergelijking',
    date: '2026-11-02',
    nl: {
      slug: 'blog/savour-paprika-meez-galley-vergelijken',
      title: 'Savour, Paprika, Meez en Galley vergeleken: welke receptenapp past bij jouw keuken?',
      desc: 'Paprika, Meez, Galley en Savour naast elkaar: voor wie elke app gemaakt is, wat ze kunnen, wat ze kosten en welke past bij een thuiskok, een restaurantgroep, een grootkeuken of een brigade.',
      h1: 'Savour, Paprika, Meez en Galley vergeleken: welke receptenapp past bij jouw keuken?',
      lead: 'Vier apps die allemaal ‘recepten beheren’, maar voor heel verschillende keukens. De belangrijkste vraag is niet welke het meest kan, maar voor wie hij gemaakt is.',
      sections: [
        [
          'Vier apps, vier doelgroepen',
          'Paprika is gemaakt voor de thuiskok. Meez voor restaurantgroepen met meerdere vestigingen. Galley voor grootkeukens, contractcatering en restaurantketens die op grote schaal koken. Savour voor de chef en de brigade in één professionele keuken. Ze overlappen op papier, maar lossen elk een ander probleem op. Wie een app kiest die voor een andere keuken is gebouwd, betaalt voor functies die je nooit gebruikt, of mist juist wat je elke dag nodig hebt.'
        ],
        [
          'Paprika: voor de thuiskok',
          'Paprika is een receptenapp voor thuis. Je bewaart recepten van websites met de ingebouwde browser, maakt weekmenu’s en boodschappenlijstjes die per schap worden gesorteerd, houdt een voorraadkast bij en rekent porties om, ook tussen metrisch en Amerikaanse maten. Er zijn versies voor iPhone en iPad, Android, Mac en Windows. Met Paprika 4 is de app gratis tot 50 recepten; synchroniseren tussen je apparaten, delen met je gezin en kookboeken delen horen bij Premium, met een abonnement. Keukenteams met rollen zijn er niet.'
        ],
        [
          'Meez: voor restaurantgroepen met meerdere vestigingen',
          'Meez noemt zichzelf receptbeheer en kostprijsberekening voor restaurantgroepen, met als doelgroep groepen en merken van 5 tot meer dan 100 vestigingen: executive chefs, culinair directeuren, finance en training. Naast recepten, opschalen en training met foto’s en video’s draait het om geld: kostprijs per recept die meebeweegt met de inkoopprijzen, de negen belangrijkste allergenen (de Amerikaanse lijst), voorraadbeheer, facturen inlezen en koppelingen met systemen zoals Restaurant365. Meez werkt in de browser en is Engelstalig, met prijzen in dollars.'
        ],
        [
          'Galley: voor grootkeukens en catering op schaal',
          'Galley noemt zich een ‘Culinary Resource Planning’-platform voor onsite foodservice (bedrijfsrestaurants, campussen, zorg en contractcatering) en restaurantgroepen met veel vestigingen. Recepten zijn daar het begin van een keten: realtime kostprijs, menuplanning, productieplanning op basis van aantallen gasten, voedingswaarden en allergenen, facturen, voorraad en inkoop, met koppelingen naar groothandels. Galley verkoopt via een gesprek met een adviseur en een demo, met onboarding door hun eigen team.'
        ],
        [
          'Savour: voor de chef en de brigade',
          'Savour is gemaakt door koks voor de professionele keuken zelf: de chef, de souschef en de brigade die elke dag uit dezelfde recepten werken. Het draait om je bestaande receptenmap snel en foutloos digitaal krijgen, overzichtelijk ordenen en op elke telefoon in de keuken bij de hand hebben. Savour werkt in de browser op computer, tablet en telefoon, opent ook zonder internet en is er in het Nederlands, Engels, Duits, Spaans en Frans.'
        ],
        [
          'Vergelijkingspunt: je recepten erin krijgen',
          'Paprika is gebouwd om recepten van websites te bewaren. Meez heeft een AI-importer en een uploadservice; Galley regelt het overzetten bij de onboarding. Savour leest Word, PDF en tekst gratis in met de eigen Savour-lezer, ook hele mappen in één keer (een keuken zette 1.400 recepten uit Word over in ongeveer 2 minuten). Met Savour Pro leest AI ook foto’s van handgeschreven kladjes. Belangrijkste regel: Savour verzint nooit hoeveelheden, ingrediënten of stappen; bij twijfel zie je het en beslis jij.'
        ],
        [
          'Vergelijkingspunt: kostprijs, allergenen en voorraad',
          'Hier zijn Meez en Galley het sterkst: kostprijs die meebeweegt met facturen, allergenen, voedingswaarden, voorraad en inkoop. Paprika doet dat niet, op een voorraadkast voor thuis na. Allergenen per recept heeft Savour sinds november 2026; de kostprijs van een gerecht reken je in de app al uit met Snel rekenen (Foodcost); kostprijs met prijslijsten van leveranciers testen we nog. Draait jouw keuken vooral om marges over tientallen vestigingen, dan is Meez of Galley op dit moment de betere keuze.'
        ],
        [
          'Vergelijkingspunt: samenwerken met je team',
          'Paprika is gemaakt voor één persoon of één huishouden. Meez en Galley zijn ingericht op organisaties, met rechten per locatie, rol of concept. Savour zit daartussen: keukenteams met drie rollen, eigenaar (beheert), bewerker (voegt toe en bewerkt) en kijker (leest alleen). Je nieuwe commis kan dus alles opzoeken, maar niet per ongeluk je hollandaise aanpassen. Wijzig je een saus voor het nieuwe menu, dan ziet iedereen het meteen op de eigen telefoon.'
        ],
        [
          'Vergelijkingspunt: wat het kost',
          'Paprika: gratis tot 50 recepten. Paprika 4 vervangt Paprika 3; synchroniseren, delen en importeren van foto’s horen bij Premium, als abonnement. Wie Paprika 3 had, krijgt gratis een Standard-versie met onbeperkt recepten en synchroniseren (gecontroleerd op 12 november 2026; zie ook [Alternatief voor Paprika](/alternatief-voor-paprika)). Meez: geen gratis versie, wel 14 dagen proberen; Starter vanaf $19 per maand (bij een jaar), Pro vanaf $89 en Premium vanaf $179 per maand, Enterprise op maat. Galley: een bedrijfslicentie plus een vast bedrag per locatie per maand en eenmalige onboarding, op offerte. Savour: gratis tot 100 recepten, Savour Pro €2,99 per maand, €8,49 per 3 maanden of €29,99 per jaar, keukenteams voor 5, 10 of 25 mensen voor €8,99, €14,99 of €29,99 per maand. Nieuwe accounts krijgen 7 dagen Pro gratis, zonder betaalgegevens. Stop je met Pro, dan blijven al je recepten staan.'
        ],
        [
          'Welke past bij jou?',
          'Kook je thuis en wil je weekmenu’s en boodschappenlijstjes: Paprika. Leid je een restaurantgroep met meerdere vestigingen en draait alles om kostprijs en marge: Meez. Kook je op grote schaal voor bedrijven, scholen of zorg, met productieplanning en inkoop: Galley. Werk je in één professionele keuken en wil je vooral dat je hele brigade uit dezelfde, kloppende recepten werkt, zonder groot project of hoge maandprijs: probeer Savour.'
        ]
      ],
      outro:
        'Functies en prijzen van Paprika, Meez en Galley komen van hun eigen websites en zijn gecontroleerd op 2 november 2026. Die kunnen veranderen; kijk voor de actuele stand op hun sites.'
    },
    en: {
      slug: 'en/blog/savour-vs-paprika-meez-galley',
      title: 'Savour vs Paprika, Meez and Galley: which recipe app fits your kitchen?',
      desc: 'Paprika, Meez, Galley and Savour side by side: who each app is made for, what it does, what it costs, and which fits a home cook, a restaurant group, a large-scale kitchen or a brigade.',
      h1: 'Savour vs Paprika, Meez and Galley: which recipe app fits your kitchen?',
      lead: 'Four apps that all ‘manage recipes’, but for very different kitchens. The key question is not which one does the most, but who it was made for.',
      sections: [
        [
          'Four apps, four audiences',
          'Paprika is made for home cooks. Meez for restaurant groups with multiple locations. Galley for large-scale kitchens, contract catering and restaurant chains cooking at volume. Savour for the chef and the brigade in one professional kitchen. On paper they overlap, but each solves a different problem. Pick an app built for another kind of kitchen and you either pay for features you never use, or miss the one thing you need every day.'
        ],
        [
          'Paprika: for the home cook',
          'Paprika is a recipe app for home. You save recipes from websites with the built-in browser, make weekly meal plans and grocery lists sorted by aisle, keep track of your pantry and scale servings, including between metric and imperial. There are versions for iPhone and iPad, Android, Mac and Windows. With Paprika 4 the app is free up to 50 recipes; syncing between your devices, family sharing and cookbook sharing are part of Premium, with a subscription. There are no kitchen teams with roles.'
        ],
        [
          'Meez: for restaurant groups with multiple locations',
          'Meez describes itself as recipe management and food costing for restaurant groups, aimed at groups and brands with 5 to over 100 locations: executive chefs, culinary directors, finance and training. Next to recipes, scaling and training with photos and videos, it is about money: cost per recipe that follows purchase prices, the nine major allergens (the US list), inventory, invoice processing and integrations with systems such as Restaurant365. Meez runs in the browser and is in English, with prices in dollars.'
        ],
        [
          'Galley: for large-scale kitchens and catering',
          'Galley calls itself a ‘Culinary Resource Planning’ platform for onsite foodservice (corporate dining, campuses, healthcare and contract catering) and restaurant groups with many locations. Recipes are the start of a chain: real-time costing, menu planning, production planning based on guest numbers, nutrition and allergens, invoices, inventory and purchasing, connected to distributors. Galley sells through a conversation with an advisor and a demo, with onboarding by its own team.'
        ],
        [
          'Savour: for the chef and the brigade',
          'Savour is made by chefs for the professional kitchen itself: the head chef, the sous chef and the brigade who cook from the same recipes every day. It is about getting your existing recipe folder digital quickly and without mistakes, keeping it organised, and having it on every phone in the kitchen. Savour runs in the browser on computer, tablet and phone, opens without internet too, and is available in English, Dutch, German, Spanish and French.'
        ],
        [
          'Comparison: getting your recipes in',
          'Paprika is built to save recipes from websites. Meez has an AI importer and an upload service; Galley handles migration during onboarding. Savour reads Word, PDF and text for free with its own Savour reader, including whole folders at once (one kitchen moved 1,400 recipes from Word in about 2 minutes). With Savour Pro, AI also reads photos of handwritten notes. The one rule: Savour never invents quantities, ingredients or steps; when in doubt, you see it and you decide.'
        ],
        [
          'Comparison: costing, allergens and inventory',
          'This is where Meez and Galley are strongest: costs that follow your invoices, allergens, nutrition, inventory and purchasing. Paprika does not do this, apart from a pantry for home. Savour has had allergens per recipe since November 2026; you can already work out the cost of a dish in the app with Quick calculation (Food cost); costing with supplier price lists is still being tested. If your kitchen is mainly about margins across dozens of locations, Meez or Galley is the better choice today.'
        ],
        [
          'Comparison: working with your team',
          'Paprika is made for one person or one household. Meez and Galley are set up for organisations, with permissions per location, role or concept. Savour sits in between: kitchen teams with three roles, owner (manages), editor (adds and edits) and viewer (reads only). So your new commis can look everything up, but can’t accidentally change your hollandaise. Change a sauce for the new menu and everyone sees it right away on their own phone.'
        ],
        [
          'Comparison: what it costs',
          'Paprika: free up to 50 recipes. Paprika 4 replaces Paprika 3; syncing, sharing and importing from photos are part of Premium, as a subscription. If you had Paprika 3, you get a free Standard version with unlimited recipes and syncing (checked on 12 November 2026; see also [Paprika alternative](/en/paprika-alternative)). Meez: no free plan, but a 14-day trial; Starter from $19 a month (billed yearly), Pro from $89 and Premium from $179 a month, Enterprise custom. Galley: a corporate licence plus a flat monthly rate per location and one-time onboarding, by quote. Savour: free up to 100 recipes, Savour Pro €2.99 a month, €8.49 per 3 months or €29.99 a year, kitchen teams for 5, 10 or 25 people at €8.99, €14.99 or €29.99 a month. New accounts get 7 days of Pro for free, no card needed. Stop Pro and all your recipes stay.'
        ],
        [
          'Which one fits you?',
          'You cook at home and want meal plans and grocery lists: Paprika. You run a restaurant group with multiple locations and everything revolves around cost and margin: Meez. You cook at scale for companies, schools or healthcare, with production planning and purchasing: Galley. You work in one professional kitchen and mainly want your whole brigade cooking from the same, correct recipes, without a big project or a high monthly price: try Savour.'
        ]
      ],
      outro:
        'Features and prices of Paprika, Meez and Galley come from their own websites and were checked on 2 November 2026. They can change; check their sites for the latest.'
    }
  },
  {
    id: 'overzetten',
    date: '2026-10-27',
    nl: {
      slug: 'blog/receptenmap-laten-overzetten',
      title: 'Je receptenmap laten overzetten: waarom keukens het uitstellen en hoe het wél lukt',
      desc: 'Waarom keukens hun receptenmap blijven uitstellen, wat er misgaat als je het half doet en hoe de koks achter Savour je recepten inladen en de omgeving klaarzetten voor je brigade.',
      h1: 'Je receptenmap laten overzetten: waarom keukens het uitstellen en hoe het wél lukt',
      lead: 'Bijna elke chef wil zijn recepten digitaal hebben. Bijna niemand heeft tijd om ze over te zetten. Daarom doen de koks achter Savour het voor je.',
      sections: [
        [
          'Waarom het blijft liggen',
          'Een receptenmap overzetten is geen klus voor tussen de service door. Honderden recepten, verspreid over Word-bestanden, schriften en foto’s, en elk recept moet worden overgenomen, gecontroleerd en een plek krijgen. Dus blijft de map liggen, tot iemand vertrekt of de map kwijt is.'
        ],
        [
          'Wat er misgaat als je het half doet',
          'Een stagiair laten overtypen levert tikfouten in hoeveelheden op. Een scanner zonder controle maakt van 1 el ongemerkt 1 l. Half digitaliseren is erger dan niet digitaliseren: niemand vertrouwt de app meer en de papieren map komt terug aan de pass.'
        ],
        [
          'Jij kiest de indeling',
          'Je kiest een pakket en vraagt de import service aan. Na goedkeuring betaal je en lever je alles aan: Word, PDF, foto’s van schriften en kladjes of exports uit een andere app. Je geeft zelf je mappenstructuur door, per partie, per soort of per menu, precies zoals jouw keuken werkt.'
        ],
        [
          'Elk recept nagekeken',
          'We lezen alles in met de Savour-lezer en leggen elk recept naast het origineel: hoeveelheden, eenheden, opbrengst en bereiding. Waar de bron twijfel laat, kijken we extra goed. Er wordt nooit iets verzonnen; wat er niet staat, vullen we niet in.'
        ],
        [
          'De omgeving klaar voor je brigade',
          'Je geeft de e-mailadressen van je collega’s door. Iedereen krijgt een account met Savour Pro, toegang tot de recepten en een mail om zelf een wachtwoord te kiezen. Op dag één opent je hele brigade hetzelfde receptenboek, op de telefoon, de tablet aan de pass en de computer op kantoor.'
        ],
        [
          'Je recepten blijven van jou',
          'Aangeleverde bestanden staan in een afgeschermde opslag die alleen Savour kan zien, en worden gewist zodra je keukenteam klaarstaat. Daarna staan je recepten alleen nog in jouw keukenteam.'
        ],
        [
          'Wat het kost',
          'Eenmalig €85 tot 100 recepten, €100 tot 500 recepten en €164,99 tot 1000 recepten, samen met een jaarabonnement voor je team van 5, 10 of 25 personen. Meer recepten kan in overleg. De eerste vijf keukens laden we gratis in.'
        ]
      ],
      outro: 'Meer weten of aanvragen? Kijk bij “Import service” op savour.page.'
    },
    en: {
      slug: 'en/blog/have-your-recipe-folder-moved-over',
      title: 'Having your recipe folder moved over: why kitchens put it off and how it does get done',
      desc: 'Why kitchens keep putting off their recipe folder, what goes wrong when you do it halfway, and how the chefs behind Savour import your recipes and set everything up for your brigade.',
      h1: 'Having your recipe folder moved over: why kitchens put it off and how it does get done',
      lead: 'Almost every chef wants their recipes digital. Almost nobody has the time to move them over. That is why the chefs behind Savour do it for you.',
      sections: [
        [
          'Why it keeps waiting',
          'Moving a recipe folder over is not a job for between services. Hundreds of recipes spread across Word files, notebooks and photos, and every recipe has to be copied, checked and given a place. So the folder waits, until someone leaves or the folder is lost.'
        ],
        [
          'What goes wrong when you do it halfway',
          'Letting an intern retype everything leads to typos in quantities. A scanner without checks quietly turns 1 tbsp into 1 l. Going digital halfway is worse than not at all: nobody trusts the app any more and the paper binder comes back to the pass.'
        ],
        [
          'You choose the structure',
          'You choose a package and request the import service. Once approved, you pay and send us everything: Word, PDF, photos of notebooks and notes, or exports from another app. You tell us your own folder structure, by section, by type or by menu, exactly the way your kitchen works.'
        ],
        [
          'Every recipe checked',
          'We read everything with the Savour reader and lay every recipe next to the original: quantities, units, yield and method. Where the source leaves doubt, we look extra carefully. Nothing is ever made up; what is not there, we do not fill in.'
        ],
        [
          'Everything ready for your brigade',
          'You give us the email addresses of your colleagues. Everyone gets an account with Savour Pro, access to the recipes and an email to choose their own password. On day one your whole brigade opens the same recipe book, on the phone, the tablet at the pass and the office computer.'
        ],
        [
          'Your recipes stay yours',
          'The files you send are kept in private storage that only Savour can see, and are deleted as soon as your team is ready. After that your recipes only live in your team.'
        ],
        [
          'What it costs',
          'One-off €85 up to 100 recipes, €100 up to 500 and €164.99 up to 1,000, together with a yearly plan for your team of 5, 10 or 25 people. More recipes by arrangement. The first five kitchens are imported for free.'
        ]
      ],
      outro: 'Want to know more or request it? See “Import service” on savour.page.'
    }
  },
  {
    id: 'database',
    date: '2026-10-26',
    nl: {
      slug: 'blog/receptendatabase-in-de-cloud',
      title: 'Een receptendatabase voor je keuken: online, offline en in de cloud',
      desc: 'Waarom elke professionele keuken een receptendatabase nodig heeft, waarom die in de cloud hoort, hoe je ook offline bij je recepten kunt en hoe je een receptenarchief opbouwt.',
      h1: 'Een receptendatabase voor je keuken: online, offline en in de cloud',
      lead: 'De meeste keukens hebben hun recepten op tien plekken tegelijk. Een receptendatabase brengt dat terug naar één plek, die je overal kunt openen.',
      sections: [
        [
          'Het probleem: recepten op tien plekken',
          'Word-bestanden op de laptop van de vorige chef, foto’s op drie telefoons, een map met vlekken bij de pass. Elk van die plekken kan verdwijnen: een kapotte telefoon, een collega die vertrekt, een map die in de spoelkeuken belandt.'
        ],
        [
          'Wat een goede receptendatabase doet',
          'Alle recepturen op één plek, doorzoekbaar op titel, ingrediënt en bereiding. Elk recept in dezelfde vorm: titel, opbrengst, ingrediënten en stappen. En met mappen en categorieën, zodat je niet door honderden recepten hoeft te scrollen.'
        ],
        [
          'Waarom in de cloud',
          'Staat je database in de cloud, dan is hij overal hetzelfde: op de computer op kantoor, op de tablet aan de pass en op je telefoon thuis. Een aanpassing is meteen overal zichtbaar, en een nieuwe telefoon betekent alleen opnieuw inloggen.'
        ],
        [
          'En offline in de keuken',
          'Keukens zijn slecht voor wifi: staal, koelcellen, kelders. Kies daarom een receptenapp die ook zonder verbinding werkt. In Savour open je je recepten in de koelcel of op een evenement, als je de app één keer online hebt geopend.'
        ],
        [
          'Een archief, geen prullenbak',
          'Gooi oude menu’s niet weg. Een archief met vorige seizoenen is goud waard als een gerecht terugkomt of een gast naar een oud dessert vraagt. Zet ze in een archiefmap: uit het zicht, maar altijd vindbaar.'
        ]
      ],
      outro:
        'Savour is je receptendatabase en receptenarchief in de cloud, op computer, tablet en telefoon, en ook offline te openen.'
    },
    en: {
      slug: 'en/blog/recipe-database-in-the-cloud',
      title: 'A recipe database for your kitchen: online, offline and in the cloud',
      desc: 'Why every professional kitchen needs a recipe database, why it belongs in the cloud, how to reach your recipes offline and how to build a recipe archive.',
      h1: 'A recipe database for your kitchen: online, offline and in the cloud',
      lead: 'Most kitchens keep their recipes in ten places at once. A recipe database brings that back to one place that you can open anywhere.',
      sections: [
        [
          'The problem: recipes in ten places',
          'Word files on the previous chef’s laptop, photos on three phones, a stained binder at the pass. Each of those places can disappear: a broken phone, a colleague who leaves, a binder that ends up in the dish room.'
        ],
        [
          'What a good recipe database does',
          'All recipes in one place, searchable by title, ingredient and method. Every recipe in the same shape: title, yield, ingredients and steps. And with folders and categories, so you do not have to scroll through hundreds of recipes.'
        ],
        [
          'Why in the cloud',
          'When your database is in the cloud, it is the same everywhere: on the office computer, on the tablet at the pass and on your phone at home. A change is visible everywhere at once, and a new phone just means logging in again.'
        ],
        [
          'And offline in the kitchen',
          'Kitchens are bad for wifi: steel, walk-ins, basements. So choose a recipe app that also works without a connection. In Savour you open your recipes in the walk-in or at an event, once you have opened the app online.'
        ],
        [
          'An archive, not a bin',
          'Do not throw old menus away. An archive of past seasons is gold when a dish comes back or a guest asks about an old dessert. Put them in an archive folder: out of sight, but always findable.'
        ]
      ],
      outro:
        'Savour is your recipe database and recipe archive in the cloud, on computer, tablet and phone, and available offline.'
    }
  },
  {
    id: 'messy',
    date: '2026-10-26',
    nl: {
      slug: 'blog/rommelige-receptenmap-ordenen',
      title: 'Een rommelige receptenmap ordenen met AI, en daarna in één keer printen',
      desc: 'Zo maak je van een map vol getypte, gescande en handgeschreven recepten een geordend receptenboek: inlezen, AI voor kladjes, controleren, ordenen in mappen en de complete map printen.',
      h1: 'Een rommelige receptenmap ordenen met AI, en daarna in één keer printen',
      lead: 'Jaren aan recepten in één map: getypt, gescand, handgeschreven en vol nummers. Overtypen kost weken. Met de juiste hulp duurt het een middag.',
      sections: [
        [
          'Waar het meestal begint',
          'Een map met recepten van verschillende chefs, met dubbele titels, losse kopjes en een recept dat halverwege een pagina doorloopt. Niemand weet meer welke versie klopt, en zoeken kost meer tijd dan koken.'
        ],
        [
          'Laat de lezer het zware werk doen',
          'Zet het hele bestand in één keer in Savour. De Savour-lezer splitst het in losse recepten, haalt nummers voor titels weg, herkent onderdelen zoals deeg en vulling en verbetert bekende schrijffouten. Wat hij niet zeker weet, markeert hij.'
        ],
        [
          'AI voor kladjes en twijfelgevallen',
          'Foto’s van handgeschreven kladjes en recepten waar de lezer aan twijfelt, leest de AI (Savour Pro). Belangrijk: een goede AI verzint nooit hoeveelheden. Wat niet leesbaar is, staat erbij om te controleren.'
        ],
        [
          'Eén keer nalopen, dan opslaan',
          'Je ziet alle recepten in één overzicht, met per recept een voorgestelde categorie. Pas aan wat niet klopt en sla alles in één keer op.'
        ],
        [
          'Ordenen in mappen',
          'Maak mappen per partie, menu of seizoen. Een recept kan in meerdere mappen staan, zonder dat het dubbel bestaat. Deel een map met je brigade en iedereen werkt met dezelfde versie.'
        ],
        [
          'De complete map in één keer printen',
          'Moet de nieuwe map in de klapper aan de pass? Print de complete receptenmap in één keer, met een inhoudsopgave en netjes opgemaakt. Met Savour Pro staat het logo van je restaurant op elke pagina.'
        ]
      ],
      outro:
        'In Savour importeer je een hele receptenmap in één keer, orden je alles in mappen en print je een complete map met één klik.'
    },
    en: {
      slug: 'en/blog/sorting-out-a-messy-recipe-folder',
      title: 'Sorting out a messy recipe folder with AI, then printing it in one go',
      desc: 'How to turn a binder full of typed, scanned and handwritten recipes into an organised recipe book: import, AI for notes, review, organise in folders and print the complete folder.',
      h1: 'Sorting out a messy recipe folder with AI, then printing it in one go',
      lead: 'Years of recipes in one binder: typed, scanned, handwritten and full of numbers. Retyping takes weeks. With the right help it takes an afternoon.',
      sections: [
        [
          'Where it usually starts',
          'A binder with recipes from different chefs, with duplicate titles, loose headings and a recipe that runs on halfway down a page. Nobody knows which version is right any more, and searching takes longer than cooking.'
        ],
        [
          'Let the reader do the heavy lifting',
          'Put the whole file into Savour at once. The Savour reader splits it into separate recipes, removes numbers before titles, recognises parts such as dough and filling and corrects common spelling mistakes. Whatever it is unsure about, it flags.'
        ],
        [
          'AI for notes and doubtful cases',
          'Photos of handwritten notes and recipes the reader is unsure about are read by the AI (Savour Pro). Important: a good AI never invents quantities. Anything unreadable is marked for you to check.'
        ],
        [
          'Review once, then save',
          'You see all recipes in one overview, each with a suggested category. Fix what is wrong and save everything at once.'
        ],
        [
          'Organise in folders',
          'Create folders per section, menu or season. A recipe can sit in several folders without existing twice. Share a folder with your brigade and everyone works from the same version.'
        ],
        [
          'Print the complete folder at once',
          'Does the new folder need to go in the binder at the pass? Print the complete recipe folder at once, with a table of contents and a clean layout. With Savour Pro your restaurant’s logo is on every page.'
        ]
      ],
      outro:
        'In Savour you import a whole recipe folder at once, organise everything in folders and print a complete folder with one click.'
    }
  },
  {
    id: 'sharedfolders',
    date: '2026-10-25',
    nl: {
      slug: 'blog/gedeelde-mappen-uitgelegd',
      title: 'Keukenteams in Savour: zo werkt je gedeelde receptenboek',
      desc: 'Alles wat je kunt met een keukenteam in Savour: rollen, recepten en mappen toevoegen, mappen per partie of menu beheren, team uitnodigen, printen en recepten overnemen.',
      h1: 'Keukenteams: zo werkt je gedeelde receptenboek',
      lead: 'Een keukenteam is het hart van Savour: één receptenboek voor je hele keuken, op ieders telefoon, altijd dezelfde versie. Dit is alles wat je ermee kunt.',
      sections: [
        [
          'Eén receptenboek voor je team',
          'Iedereen die lid is van een keukenteam, ziet dezelfde recepten op zijn eigen telefoon, tablet of computer. Past de maker een recept aan, dan ziet het hele team meteen de nieuwe versie. Geen losse kopieën, geen oude printjes meer aan de muur.'
        ],
        [
          'Rollen: eigenaar, sous-chef en kok',
          'De eigenaar beheert de map, de leden en hun rol. Een sous-chef voegt recepten en mappen toe, haalt ze eruit en beheert de mappen. Een kok bekijkt, print en rekent om. Een recept bewerken kan altijd alleen de maker van dat recept: zo verandert niemand per ongeluk andermans receptuur.'
        ],
        [
          'Recepten toevoegen',
          'Kies “Recept toevoegen” en vink recepten uit je eigen bibliotheek aan. Het recept blijft van jou: het staat in het keukenteam en in je eigen recepten tegelijk.'
        ],
        [
          'Mappen per partie of per menu',
          'Deel het keukenteam op in mappen: een map per partie (garde manger, saucier, patisserie) of een map per menu. Met “Mappen beheren” wijzig je de naam, zet je de mappen in de volgorde van je keuken en archiveer je mappen die je niet meer gebruikt, zoals het menu van vorig seizoen. Gearchiveerde mappen en hun recepten blijven bewaard onder “Archief”.'
        ],
        [
          'Je team uitnodigen',
          'Nodig collega’s uit via WhatsApp, Telegram, e-mail of de uitnodigingslink. Bij het uitnodigen kies je of iemand sous-chef of kok wordt; als eigenaar pas je dat later altijd aan. Lid zijn van een keukenteam is gratis, ook zonder Savour Pro.'
        ],
        [
          'Printen voor de klapper',
          'Print de hele keukenteam, één map of een eigen selectie in één keer. Je krijgt een inhoudsopgave, het nummer van elk recept onderaan de pagina zodat je snel bladert, en met Savour Pro het logo van je restaurant bovenaan.'
        ],
        [
          'Omrekenen en kookmodus',
          'Reken elk recept om naar de opbrengst die je nodig hebt. De kookmodus toont alleen het recept in grote letters en houdt je scherm aan; vink ingrediënten en stappen af terwijl je werkt.'
        ],
        [
          'Een recept overnemen',
          'Bij elk recept van een collega in het keukenteam zie je “Toevoegen aan mijn recepten”. Je krijgt een eigen kopie die je zelf kunt aanpassen, terwijl het origineel van de maker blijft.'
        ],
        [
          'Ook zonder internet',
          'Recepten die je hebt geopend, blijven op je telefoon beschikbaar. Ook in een kelderkeuken zonder wifi kun je ze lezen.'
        ],
        [
          'Verlaten of verwijderen',
          'Een lid kan een keukenteam altijd verlaten. Alleen de eigenaar kan de map verwijderen; de recepten zelf blijven dan gewoon in de bibliotheek van hun maker.'
        ]
      ],
      outro:
        'Een keukenteam maak je met Savour Pro; lid zijn kan iedereen gratis. In elk keukenteam vind je deze uitleg ook achter het i-knopje.'
    },
    en: {
      slug: 'en/blog/shared-folders-explained',
      title: 'Kitchen teams in Savour: how your shared recipe book works',
      desc: 'Everything you can do with a kitchen team in Savour: roles, adding recipes and folders, managing folders per section or menu, inviting your team, printing and copying recipes.',
      h1: 'Kitchen teams: how your shared recipe book works',
      lead: 'A kitchen team is the heart of Savour: one recipe book for your whole kitchen, on everyone’s phone, always the same version. This is everything you can do with it.',
      sections: [
        [
          'One recipe book for your team',
          'Everyone who is a member of a kitchen team sees the same recipes on their own phone, tablet or computer. When the creator changes a recipe, the whole team sees the new version straight away. No loose copies, no old printouts on the wall.'
        ],
        [
          'Roles: owner, sous-chef and cook',
          'The owner manages the folder, the members and their roles. A sous-chef adds recipes and folders, removes them and manages the folders. A cook can view, print and scale. Only the creator of a recipe can edit it, so nobody changes someone else’s recipe by accident.'
        ],
        [
          'Adding recipes',
          'Choose “Add recipe” and tick recipes from your own library. The recipe stays yours: it is in the kitchen team and in your own recipes at the same time.'
        ],
        [
          'Folders per section or per menu',
          'Split the kitchen team into folders: one per section (garde manger, saucier, pastry) or one per menu. With “Manage folders” you rename them, put them in your kitchen’s order and archive folders you no longer use, like last season’s menu. Archived folders and their recipes are kept under “Archive”.'
        ],
        [
          'Inviting your team',
          'Invite colleagues via WhatsApp, Telegram, email or the invitation link. When you invite someone, you choose whether they become a sous-chef or a cook; as the owner you can always change that later. Being a member of a kitchen team is free, also without Savour Pro.'
        ],
        [
          'Printing for the binder',
          'Print the whole kitchen team, one folder or your own selection in one go. You get a table of contents, the number of each recipe at the bottom of the page so you can leaf through quickly, and with Savour Pro your restaurant’s logo at the top.'
        ],
        [
          'Scaling and cook mode',
          'Scale any recipe to the yield you need. Cook mode shows only the recipe in large type and keeps your screen on; tick off ingredients and steps as you work.'
        ],
        [
          'Copying a recipe',
          'On every colleague’s recipe in the kitchen team you see “Add to my recipes”. You get your own copy to change, while the original stays with its creator.'
        ],
        [
          'Also without internet',
          'Recipes you have opened stay available on your phone. Even in a basement kitchen without wifi you can read them.'
        ],
        [
          'Leaving or deleting',
          'A member can always leave a kitchen team. Only the owner can delete it; the recipes themselves simply stay in their creator’s library.'
        ]
      ],
      outro:
        'You create a kitchen team with Savour Pro; anyone can be a member for free. In every kitchen team you also find this explanation behind the i button.'
    }
  },
  {
    id: 'standard',
    date: '2026-10-24',
    nl: {
      slug: 'blog/standaardrecepturen-in-de-keuken',
      title: 'Standaardrecepturen: waarom elke keuken ze nodig heeft',
      desc: 'Wat een standaardreceptuur is, wat erin hoort en waarom het in de professionele keuken het verschil maakt voor constantheid, inwerken en kostprijs.',
      h1: 'Standaardrecepturen: waarom elke keuken ze nodig heeft',
      lead: 'Een standaardreceptuur is niet iets voor de bedrijfskantine. Juist in een keuken met hoge ambities zorgt het ervoor dat elk bord smaakt zoals bedoeld, wie er ook op de partie staat.',
      sections: [
        [
          'Wat een standaardreceptuur is',
          'Een standaardreceptuur is de vastgelegde versie van een recept waar iedereen mee werkt. Geen spiekbriefje, maar de afspraak van de keuken: zo doen we het hier.'
        ],
        [
          'Wat erin hoort',
          'Minimaal een duidelijke titel, de opbrengst (bijvoorbeeld 2 liter of 40 porties), alle ingrediënten met hoeveelheid en eenheid en de bereiding in stappen. Goed om aan te vullen: kritische punten zoals temperaturen en tijden, en een foto van het eindresultaat.'
        ],
        [
          'Constantheid op het bord',
          'Als iedereen met dezelfde receptuur werkt, smaakt de saus op dinsdag hetzelfde als op zaterdag. Afwijkingen vallen op, omdat er een vaste basis is om mee te vergelijken.'
        ],
        [
          'Sneller inwerken',
          'Nieuwe koks leren de manier van jouw keuken uit de recepturen, in plaats van uit vragen tijdens de service. Dat scheelt de rest van de brigade tijd en zenuwen.'
        ],
        [
          'Opschalen en kostprijs',
          'Met een vaste opbrengst reken je betrouwbaar op en af. En zodra de hoeveelheden kloppen, is de receptuur ook de basis voor de kostprijs per portie.'
        ],
        [
          'Zo begin je',
          'Begin met de basisrecepten die dagelijks gemaakt worden: fonds, sauzen, degen. Leg ze vast in één vaste vorm, op één plek die iedereen kan openen, en spreek af wie ze mag aanpassen.'
        ]
      ],
      outro:
        'In Savour heeft elk recept dezelfde vorm: titel, opbrengst, ingrediënten en bereiding. Deel je recepturen met het team in een keukenteam.'
    },
    en: {
      slug: 'en/blog/standardised-recipes',
      title: 'Standardised recipes: why every kitchen needs them',
      desc: 'What a standardised recipe is, what goes into it and why it makes the difference for consistency, onboarding and costing in a professional kitchen.',
      h1: 'Standardised recipes: why every kitchen needs them',
      lead: 'A standardised recipe is not just for canteens. In an ambitious kitchen it makes sure every plate tastes as intended, whoever is on the section.',
      sections: [
        [
          'What a standardised recipe is',
          'A standardised recipe is the agreed version of a recipe that everyone works from. Not a cheat sheet, but the kitchen’s agreement: this is how we do it here.'
        ],
        [
          'What goes into it',
          'At least a clear title, the yield (for example 2 litres or 40 portions), every ingredient with quantity and unit, and the method in steps. Worth adding: critical points such as temperatures and times, and a photo of the result.'
        ],
        [
          'Consistency on the plate',
          'When everyone works from the same recipe, the sauce on Tuesday tastes the same as on Saturday. Deviations stand out, because there is a fixed base to compare with.'
        ],
        [
          'Faster onboarding',
          'New cooks learn your kitchen’s way from the recipes, instead of from questions during service. That saves the rest of the brigade time and nerves.'
        ],
        [
          'Scaling and costing',
          'With a fixed yield you can scale up and down reliably. And once the quantities are right, the recipe is also the basis for the cost per portion.'
        ],
        [
          'How to start',
          'Start with the base recipes made every day: stocks, sauces, doughs. Put them in one fixed format, in one place everyone can open, and agree who may change them.'
        ]
      ],
      outro:
        'In Savour every recipe has the same shape: title, yield, ingredients and method. Share your recipes with the team in a kitchen team.'
    }
  },
  {
    id: 'logo',
    date: '2026-10-24',
    nl: {
      slug: 'blog/receptenboek-met-eigen-logo',
      title: 'Een receptenboek met het logo van je restaurant printen',
      desc: 'Recepten en hele mappen printen met het logo en de naam van je restaurant, op A4 of A5, met printdatum. Voor de klapper in de keuken of voor een opleiding.',
      h1: 'Een receptenboek met het logo van je restaurant',
      lead: 'Ook met alle recepten op je telefoon blijft papier in veel keukens belangrijk. Dan mag het er ook uitzien als jouw zaak.',
      sections: [
        [
          'Je logo en naam op elke pagina',
          'Met Savour Pro stel je één keer het logo en de naam van je restaurant in. Daarna staan ze bovenaan elke geprinte pagina: het logo links, de naam in het midden. Voor keukenprinters kun je het logo in zwart-wit laten printen.'
        ],
        [
          'Voor je hele team',
          'Met Savour Zakelijk geldt het logo van de eigenaar voor iedereen in het team. Iedereen print dus in dezelfde stijl, wie er ook print. Bij een keukenteam geldt het logo van het restaurant dat de map beheert.'
        ],
        [
          'Een hele map als boek',
          'Print je een map, dan kun je een voorblad toevoegen met het logo, de naam van de map en een inhoudsopgave. Kies A4 voor de klapper in de keuken of A5 voor een kleine map aan de pass.'
        ],
        [
          'Altijd te zien of het actueel is',
          'Onderaan elke pagina staat de printdatum. Zo ziet iedereen in de keuken of een map nog de nieuwste versie is. De kop- en voettekst van de browser vallen weg, zodat de pagina rustig blijft.'
        ],
        [
          'Zelf kiezen wat je print',
          'In een keukenteam kies je vóór het printen zelf welke recepten je wilt, gegroepeerd per map. Alleen wat nodig is voor die partie of dat evenement.'
        ]
      ],
      outro:
        'Printen met je eigen logo is onderdeel van Savour Pro. Je stelt het in onder Instellingen → Logo op prints.'
    },
    en: {
      slug: 'en/blog/recipe-book-with-your-logo',
      title: 'Print a recipe book with your restaurant’s logo',
      desc: 'Print recipes and whole folders with your restaurant’s logo and name, in A4 or A5, with the print date. For the kitchen binder or for training.',
      h1: 'A recipe book with your restaurant’s logo',
      lead: 'Even with every recipe on your phone, paper still matters in many kitchens. Then it may as well look like your restaurant.',
      sections: [
        [
          'Your logo and name on every page',
          'With Savour Pro you set your restaurant’s logo and name once. After that they appear at the top of every printed page: the logo on the left, the name in the centre. For kitchen printers you can print the logo in black and white.'
        ],
        [
          'For your whole team',
          'With Savour Business the owner’s logo applies to everyone in the team. So everyone prints in the same style, whoever prints. In a kitchen team the logo of the restaurant that manages the folder is used.'
        ],
        [
          'A whole folder as a book',
          'When you print a folder, you can add a cover page with the logo, the folder name and a table of contents. Choose A4 for the kitchen binder or A5 for a small folder at the pass.'
        ],
        [
          'Always clear whether it is current',
          'The print date is at the bottom of every page, so everyone in the kitchen can see whether a binder is still the latest version. The browser’s headers and footers are left out, so the page stays calm.'
        ],
        [
          'Choose what you print',
          'In a kitchen team you choose which recipes to print before printing, grouped by folder. Only what that section or that event needs.'
        ]
      ],
      outro: 'Printing with your own logo is part of Savour Pro. You set it up under Settings → Subscription and team.'
    }
  },
  {
    id: 'offline',
    date: '2026-10-24',
    nl: {
      slug: 'blog/recepten-zonder-wifi',
      title: 'Recepten zonder wifi: offline werken in de keuken',
      desc: 'In de koelcel, de kelder of op een evenement valt de wifi vaak weg. Zo open je je recepten en vink je je mep-lijst af, ook zonder internet of bereik.',
      h1: 'Recepten zonder wifi: offline werken in de keuken',
      lead: 'Keukens zijn slecht voor wifi: staal, koelcellen, kelders. En net als je een recept nodig hebt, laadt er niets.',
      sections: [
        [
          'Installeer Savour als app',
          'Je hebt geen app store nodig. Open savour.page en zet het op je beginscherm: op de iPhone via Delen → Zet op beginscherm, op Android via het menu → App installeren, op de computer via het icoontje in de adresbalk.'
        ],
        [
          'Eén keer online openen',
          'Log één keer in met internet, met “Ingelogd blijven” aangevinkt, en open je recepten. Savour bewaart je bibliotheek dan op het toestel.'
        ],
        [
          'Zonder verbinding',
          'Valt de wifi weg, open Savour dan via het icoon op je beginscherm. Je ziet je laatst bewaarde recepten, met een melding dat je offline bent. Opzoeken en koken gaat gewoon door.'
        ],
        [
          'Wat offline niet kan',
          'Aanpassen en importeren hebben verbinding nodig, zodat iedereen in het team dezelfde versie houdt. Zodra de verbinding terug is, laadt Savour vanzelf opnieuw.'
        ],
        [
          'Gedeelde keukencomputers',
          'Op een computer die meerdere mensen gebruiken, laat je “Ingelogd blijven” uit. Dan bewaart Savour bewust niets op het toestel en ben je uitgelogd zodra het venster dicht gaat.'
        ]
      ],
      outro: 'Offline werken zit in elk Savour-account, gratis en met Pro.'
    },
    en: {
      slug: 'en/blog/recipes-without-wifi',
      title: 'Recipes without wifi: working offline in the kitchen',
      desc: 'In the walk-in, the basement or at an event the wifi often drops. This is how you still open your recipes, even without internet.',
      h1: 'Recipes without wifi: working offline in the kitchen',
      lead: 'Kitchens are bad for wifi: steel, cold rooms, basements. And just when you need a recipe, nothing loads.',
      sections: [
        [
          'Install Savour as an app',
          'You do not need an app store. Open savour.page and add it to your home screen: on iPhone via Share → Add to Home Screen, on Android via the menu → Install app, on a computer via the icon in the address bar.'
        ],
        [
          'Open it online once',
          'Log in once with internet, with “Stay signed in” ticked, and open your recipes. Savour then keeps your library on the device.'
        ],
        [
          'Without a connection',
          'If the wifi drops, open Savour from the icon on your home screen. You see your last saved recipes, with a notice that you are offline. Looking things up and cooking simply carry on.'
        ],
        [
          'What does not work offline',
          'Editing and importing need a connection, so everyone in the team keeps the same version. As soon as the connection is back, Savour reloads by itself.'
        ],
        [
          'Shared kitchen computers',
          'On a computer several people use, leave “Stay signed in” unticked. Savour then deliberately keeps nothing on the device and you are signed out as soon as the window closes.'
        ]
      ],
      outro: 'Working offline is included in every Savour account, free and with Pro.'
    }
  },
  {
    id: 'choose',
    date: '2026-10-24',
    nl: {
      slug: 'blog/recepten-app-kiezen-restaurant',
      title: 'Een recepten-app kiezen voor je restaurant: waar let je op?',
      desc: 'Zeven vragen om een recepten-app voor je restaurant te stellen: importeren, nauwkeurigheid, telefoon, team, printen, offline en wat er met je recepten gebeurt.',
      h1: 'Een recepten-app kiezen voor je restaurant',
      lead: 'Veel recepten-apps zijn gemaakt voor thuiskoks. In de professionele keuken gelden andere eisen. Deze zeven vragen helpen je kiezen.',
      sections: [
        [
          '1. Krijg je je bestaande recepten erin?',
          'Een app waarin je alles moet overtypen, gebruikt uiteindelijk niemand. Kijk of je Word, PDF en foto’s van handgeschreven recepten in één keer kunt importeren.'
        ],
        [
          '2. Blijft je recept precies zoals het was?',
          'Vraag wat de app doet als hij twijfelt. Een goede app verzint geen hoeveelheden of stappen, maar laat zien wat je moet controleren.'
        ],
        [
          '3. Werkt het op je telefoon in de keuken?',
          'Grote letters, snel zoeken, te bedienen met natte handen. Probeer het midden in je eigen mise-en-place, niet achter een bureau.'
        ],
        [
          '4. Kun je delen met rechten?',
          'Het team moet kunnen meekijken, maar niet iedereen hoeft alles te kunnen aanpassen. Let op rollen zoals eigenaar, bewerker en kijker.'
        ],
        [
          '5. Kun je netjes printen?',
          'Een hele map in één keer, rustig opgemaakt, het liefst met het logo van je restaurant.'
        ],
        [
          '6. Wat gebeurt er zonder internet?',
          'Koelcellen en kelders hebben zelden goede wifi. Kijk of je je recepten offline kunt openen.'
        ],
        [
          '7. Wat gebeurt er met je recepten als je opzegt?',
          'Je recepten zijn jouw kennis. Lees na of je ze houdt als je stopt met betalen. Bij Savour blijft alles bewaard; zonder Pro zijn je eerste 100 recepten open.'
        ]
      ],
      outro: 'Savour probeer je gratis met tot 100 recepten, met 7 dagen Savour Pro. Geen betaalgegevens nodig.'
    },
    en: {
      slug: 'en/blog/choosing-a-recipe-app',
      title: 'Choosing a recipe app for your restaurant: what to look for',
      desc: 'Seven questions to ask a recipe app for your restaurant: importing, accuracy, phone, team, printing, offline and what happens to your recipes.',
      h1: 'Choosing a recipe app for your restaurant',
      lead: 'Many recipe apps are made for home cooks. A professional kitchen has other needs. These seven questions help you choose.',
      sections: [
        [
          '1. Can you get your existing recipes in?',
          'An app where you have to retype everything ends up unused. Check whether you can import Word, PDF and photos of handwritten recipes in one go.'
        ],
        [
          '2. Does your recipe stay exactly as it was?',
          'Ask what the app does when it is unsure. A good app does not invent quantities or steps, but shows you what to check.'
        ],
        [
          '3. Does it work on a phone in the kitchen?',
          'Large text, quick search, usable with wet hands. Try it in the middle of your own mise en place, not at a desk.'
        ],
        [
          '4. Can you share with rights?',
          'The team needs to be able to read, but not everyone needs to change everything. Look for roles such as owner, editor and viewer.'
        ],
        ['5. Can you print neatly?', 'A whole folder at once, calmly laid out, ideally with your restaurant’s logo.'],
        [
          '6. What happens without internet?',
          'Cold rooms and basements rarely have good wifi. Check whether you can open your recipes offline.'
        ],
        [
          '7. What happens to your recipes if you cancel?',
          'Your recipes are your knowledge. Check whether you keep them when you stop paying. In Savour everything is kept; without Pro your first 100 recipes are open.'
        ]
      ],
      outro: 'You can try Savour free with up to 100 recipes, with 7 days of Savour Pro. No payment details needed.'
    }
  },
  {
    id: 'hospitality',
    date: '2026-10-23',
    nl: {
      slug: 'blog/receptbeheer-in-de-horeca',
      title: 'Receptbeheer in de horeca: software en waar je begint',
      desc: 'Receptbeheer-software voor restaurants, hotels en catering: hoe je recepturen centraal beheert, deelt met je keukenteam en actueel houdt.',
      h1: 'Receptbeheer in de horeca: waar begin je?',
      lead: 'In de meeste restaurants is receptbeheer geen systeem, maar een verzameling: mappen, bestanden, foto’s en wat de chef onthoudt. Dat werkt, tot iemand vertrekt of het menu wisselt.',
      sections: [
        [
          'Wat is receptbeheer eigenlijk?',
          'Receptbeheer, of recepten management, betekent dat elke receptuur van je zaak op één plek staat, in één vaste vorm, en dat iedereen in de keuken dezelfde versie gebruikt. Het gaat niet om een mooi programma, maar om afspraken: waar staat het, wie mag het aanpassen en hoe vind je het terug.'
        ],
        [
          'Stap 1: verzamel wat je hebt',
          'Begin niet met een leeg systeem. Haal je Word-bestanden, PDF’s en kladjes bij elkaar en importeer ze in één keer. Een receptenapp die zelf recepten herkent, scheelt weken overtypen.'
        ],
        [
          'Stap 2: kies een indeling',
          'Kies een indeling die past bij je restaurant: per partie, per menu of basis apart van gerechten. Houd het simpel; je kunt later altijd uitbreiden. Voorbeelden staan in ons artikel over receptenmappen indelen.'
        ],
        [
          'Stap 3: bepaal wie wat mag',
          'Spreek af wie recepturen mag aanpassen, meestal de chef en de sous-chef, en laat de rest van het keukenteam meekijken. Zo voorkom je drie versies van dezelfde saus.'
        ],
        [
          'Stap 4: maak het makkelijk in de keuken',
          'Receptbeheer werkt alleen als het in de keuken sneller is dan het oude briefje. Recepten moeten op de telefoon openen, met grote letters, en een hele map moet in één keer te printen zijn.'
        ],
        [
          'Meerdere zaken of vestigingen',
          'Werk je met meerdere restaurants of een cateringtak? Maak per zaak een keukenteam, met dezelfde basisrecepten erin. Een aanpassing aan de basis staat dan direct overal goed.'
        ]
      ],
      outro:
        'Savour is gebouwd voor receptbeheer in de professionele keuken: importeren, ordenen, delen met je keukenteam en printen.'
    },
    en: {
      slug: 'en/blog/recipe-management-for-restaurants',
      title: 'Recipe management software for restaurants: where to start',
      desc: 'Recipe management for restaurants, hotels and catering: how to keep recipes in one place, share them with your kitchen team and keep them up to date.',
      h1: 'Recipe management for restaurants: where to start',
      lead: 'In most restaurants recipe management is not a system but a collection: binders, files, photos and whatever the chef remembers. That works, until someone leaves or the menu changes.',
      sections: [
        [
          'What is recipe management?',
          'Recipe management means every recipe of your restaurant is in one place, in one fixed format, and everyone in the kitchen uses the same version. It is not about fancy software but about agreements: where it is, who may change it and how you find it.'
        ],
        [
          'Step 1: gather what you have',
          'Do not start with an empty system. Collect your Word files, PDFs and notes and import them in one go. A recipe app that recognises recipes itself saves weeks of retyping.'
        ],
        [
          'Step 2: choose a structure',
          'Pick a structure that fits your restaurant: by section, by menu, or base recipes separate from dishes. Keep it simple; you can always expand later. Examples are in our article on organising recipe folders.'
        ],
        [
          'Step 3: decide who may do what',
          'Agree who may change recipes, usually the chef and sous-chef, and let the rest of the kitchen team view. That prevents three versions of the same sauce.'
        ],
        [
          'Step 4: make it easy in the kitchen',
          'Recipe management only works if it is faster in the kitchen than the old note. Recipes must open on a phone, in large text, and a whole folder must print in one go.'
        ],
        [
          'Several restaurants or locations',
          'Running several restaurants or a catering arm? Create a kitchen team per location, with the same base recipes in it. A change to the base is then right everywhere at once.'
        ]
      ],
      outro:
        'Savour is built for recipe management in professional kitchens: import, organise, share with your kitchen team and print.'
    }
  },
  {
    id: 'team',
    date: '2026-10-23',
    nl: {
      slug: 'blog/gedeeld-receptenboek-keukenteam',
      title: 'Wat een gedeeld receptenboek doet met je keukenteam',
      desc: 'Eén versie van elk recept, voor iedereen in de keuken. Wat dat verandert aan rust, kwaliteit en inwerken, en hoe je het opzet.',
      h1: 'Wat een gedeeld receptenboek doet met je keukenteam',
      lead: 'In veel keukens zit het belangrijkste recept in het hoofd van één persoon. Gaat die persoon op vakantie, dan proef je dat op het bord.',
      sections: [
        [
          'Minder vragen tijdens de service',
          'Als iedereen het recept op de eigen telefoon kan openen, hoeft niemand midden in de service te vragen hoeveel dragon er in de béarnaise gaat. De chef houdt zijn handen en zijn hoofd vrij voor de pas.'
        ],
        [
          'Hetzelfde bord, elke dag',
          'Drie versies van dezelfde saus ontstaan vanzelf: iemand past iets aan en schrijft het op een eigen briefje. Met één gedeeld recept is de laatste versie altijd de enige versie. Dat merk je aan de consistentie, ook op de drukste avond.'
        ],
        [
          'Verantwoordelijkheid zonder chaos',
          'Niet iedereen hoeft alles te kunnen aanpassen. Geef je sous-chef of chef de partie rechten om recepten te bewerken, en laat commis en stagiairs alleen meekijken. Zo blijft het receptenboek van de keuken, en niet van wie er toevallig als laatste aan zat.'
        ],
        [
          'Kennis die blijft',
          'Als een kok vertrekt, vertrekt de kennis niet mee. Wat in het keukenteam staat, blijft van de keuken. Voor een nieuwe kok is dat de snelste manier om te leren hoe het hier gedaan wordt.'
        ],
        [
          'Zo begin je',
          'Begin klein: één keukenteam met de basisrecepten die iedereen dagelijks gebruikt, zoals fonds, sauzen en vaste garnituren. Nodig je team uit en spreek af wie wat mag aanpassen. Breid daarna uit per partie of per menu.'
        ]
      ],
      outro: 'In Savour maak je keukenteams met de rechten die jij kiest. Lid zijn van een keukenteam is gratis.'
    },
    en: {
      slug: 'en/blog/shared-recipe-book-kitchen-team',
      title: 'What a shared recipe book does for your kitchen team',
      desc: 'One version of every recipe, for everyone in the kitchen. What that changes for calm, quality and onboarding, and how to set it up.',
      h1: 'What a shared recipe book does for your kitchen team',
      lead: 'In many kitchens the most important recipe lives in one person’s head. When that person goes on holiday, you taste it on the plate.',
      sections: [
        [
          'Fewer questions during service',
          'When everyone can open the recipe on their own phone, nobody has to ask in the middle of service how much tarragon goes into the béarnaise. The chef keeps hands and head free for the pass.'
        ],
        [
          'The same plate, every day',
          'Three versions of the same sauce appear by themselves: someone tweaks something and writes it on their own note. With one shared recipe the latest version is always the only version. You notice it in consistency, even on the busiest night.'
        ],
        [
          'Responsibility without chaos',
          'Not everyone needs to be able to change everything. Give your sous-chef or chef de partie rights to edit recipes, and let commis and interns only view. The recipe book stays the kitchen’s, not whoever touched it last.'
        ],
        [
          'Knowledge that stays',
          'When a cook leaves, the knowledge does not leave with them. What is in the kitchen team belongs to the kitchen. For a new cook it is the fastest way to learn how things are done here.'
        ],
        [
          'How to start',
          'Start small: one kitchen team with the base recipes everyone uses daily, such as stocks, sauces and standard garnishes. Invite your team and agree who may change what. Then expand per section or per menu.'
        ]
      ],
      outro: 'In Savour you create kitchen teams with the rights you choose. Being a member of a kitchen team is free.'
    }
  },
  {
    id: 'folders',
    date: '2026-10-23',
    nl: {
      slug: 'blog/receptenmappen-indelen-voorbeelden',
      title: 'Receptenmappen indelen: vijf voorbeelden uit de praktijk',
      desc: 'Per partie, per menu, basis apart, patisserie of evenementen: vijf manieren om je receptenmappen in te delen, en wanneer welke werkt.',
      h1: 'Receptenmappen indelen: vijf voorbeelden uit de praktijk',
      lead: 'Er is geen indeling die voor elke keuken werkt. Wel een paar die zich in de praktijk bewezen hebben. Kies wat past bij hoe jouw keuken draait.',
      sections: [
        [
          '1. Per partie',
          'Garde manger, saucier, entremetier, patisserie. Iedereen opent tijdens de service alleen wat voor die post nodig is. Werkt goed in keukens met een vaste brigade en vaste posten.'
        ],
        [
          '2. Per menu of seizoen',
          'Een map voor het lunchmenu, een voor de proeverij, een voor het najaarsmenu. Handig als je menu vaak wisselt. Zet oude menu’s na het seizoen in een archiefmap, zodat je actuele boek overzichtelijk blijft.'
        ],
        [
          '3. Basis apart van gerechten',
          'Een map met de basis die zelden verandert, zoals fonds, jus, deeg en moedersauzen, en daarnaast mappen met de gerechten die erop voortbouwen. Zo pas je de kalfsjus één keer aan en klopt hij overal.'
        ],
        [
          '4. Patisserie per onderdeel',
          'Deeg, crèmes, ijs en sorbet, glazuren, decoratie en bonbons. In de patisserie zoek je vaak op onderdeel, niet op gerecht. Een recept kan in meerdere mappen staan, dus je crème pâtissière hoort zowel bij de crèmes als bij het dessert waarin hij zit.'
        ],
        [
          '5. Per evenement of klant',
          'Voor catering en banqueting: een map per evenement of vaste klant, met precies de recepten die die dag gemaakt worden. Schaal ze op naar het aantal gasten en print de hele map in één keer voor de keuken.'
        ],
        [
          'Combineer mappen met categorieën',
          'Gebruik categorieën voor wat een recept is (saus, garnituur, dessert) en mappen voor waar je het gebruikt. Zo kun je altijd op twee manieren zoeken, zonder dat een recept dubbel bestaat.'
        ]
      ],
      outro: 'In Savour maak je zelf mappen en categorieën, en kan een recept in meerdere mappen tegelijk staan.'
    },
    en: {
      slug: 'en/blog/recipe-folder-examples',
      title: 'Organising recipe folders: five examples from real kitchens',
      desc: 'By section, by menu, base separate, pastry or events: five ways to organise your recipe folders, and when each one works.',
      h1: 'Organising recipe folders: five examples from real kitchens',
      lead: 'No single structure works for every kitchen. A few have proven themselves in practice, though. Pick what fits the way your kitchen runs.',
      sections: [
        [
          '1. By section',
          'Garde manger, saucier, entremetier, pastry. During service everyone opens only what their station needs. Works well in kitchens with a fixed brigade and fixed stations.'
        ],
        [
          '2. By menu or season',
          'A folder for the lunch menu, one for the tasting menu, one for the autumn menu. Useful when your menu changes often. Move old menus to an archive folder after the season so your current book stays clear.'
        ],
        [
          '3. Base separate from dishes',
          'One folder with the base that rarely changes, such as stocks, jus, doughs and mother sauces, and folders for the dishes built on it. Change the veal jus once and it is right everywhere.'
        ],
        [
          '4. Pastry by component',
          'Doughs, creams, ice cream and sorbet, glazes, decoration and bonbons. In pastry you often search by component, not by dish. A recipe can sit in several folders, so your crème pâtissière belongs to both the creams and the dessert it is part of.'
        ],
        [
          '5. By event or client',
          'For catering and banqueting: a folder per event or regular client, with exactly the recipes made that day. Scale them to the number of guests and print the whole folder at once for the kitchen.'
        ],
        [
          'Combine folders with categories',
          'Use categories for what a recipe is (sauce, garnish, dessert) and folders for where you use it. You can always search two ways, without a recipe existing twice.'
        ]
      ],
      outro: 'In Savour you create your own folders and categories, and a recipe can sit in several folders at once.'
    }
  },
  {
    id: 'sharing',
    date: '2026-10-23',
    nl: {
      slug: 'blog/recepten-delen-met-je-team',
      title: 'Recepten delen met je team, zonder foto’s van foto’s',
      desc: 'Recepten delen via de groepsapp levert vage foto’s en oude versies op. Zo deel je recepten en mappen met je team, met de juiste rechten.',
      h1: 'Recepten delen met je team, zonder foto’s van foto’s',
      lead: 'Een foto van een recept, doorgestuurd in de groepsapp, opnieuw gefotografeerd van een ander scherm. Herkenbaar. En niemand weet welke versie de goede is.',
      sections: [
        [
          'Een hele map delen',
          'Maak een keukenteam, bijvoorbeeld “Saucier” of “Najaarsmenu”, en nodig je collega’s uit. Iedereen ziet dezelfde recepten, en een aanpassing staat direct bij iedereen.'
        ],
        [
          'Kies per persoon wat mag',
          'Er zijn drie rollen. De eigenaar beheert de map. Een sous-chef mag recepten toevoegen en aanpassen, met Savour Pro. Een kok kan alles lezen, maar niets veranderen. Zo bepaal jij wie aan de recepturen komt.'
        ],
        [
          'Eén recept doorsturen',
          'Wil je één recept delen, bijvoorbeeld met een collega in een andere zaak of een leverancier? Deel het met een link. De ontvanger ziet het recept netjes, zonder account.'
        ],
        [
          'Collega’s die meebouwen',
          'Een keukenteam hoeft niet alleen van jou te komen. Geef je sous-chef bewerkrechten en laat het team zelf recepten toevoegen. Zo groeit het receptenboek mee met de keuken.'
        ],
        [
          'Wat het kost',
          'Lid zijn van een keukenteam is gratis: je bekijkt, print en rekent om. Zelf een keukenteam maken, en recepten toevoegen of aanpassen, is onderdeel van Savour Pro. Met Savour Zakelijk krijgt iedereen in je keuken Pro.'
        ]
      ],
      outro: 'Keukenteams met rollen staan in Savour onder “Keukenteams”.'
    },
    en: {
      slug: 'en/blog/sharing-recipes-with-your-team',
      title: 'Sharing recipes with your team, without photos of photos',
      desc: 'Sharing recipes in the group chat leads to blurry photos and old versions. How to share recipes and folders with your team, with the right rights.',
      h1: 'Sharing recipes with your team, without photos of photos',
      lead: 'A photo of a recipe, forwarded in the group chat, photographed again from another screen. Sounds familiar. And nobody knows which version is right.',
      sections: [
        [
          'Share a whole folder',
          'Create a kitchen team, for example “Saucier” or “Autumn menu”, and invite your colleagues. Everyone sees the same recipes, and a change shows up for everyone straight away.'
        ],
        [
          'Choose what each person may do',
          'There are three roles. The owner manages the folder. A sous-chef can add and change recipes, with Savour Pro. A cook can read everything but change nothing. You decide who touches the recipes.'
        ],
        [
          'Send a single recipe',
          'Want to share one recipe, for example with a colleague at another restaurant or a supplier? Share it with a link. The recipient sees the recipe neatly, without an account.'
        ],
        [
          'Colleagues who build along',
          'A kitchen team does not have to come from you alone. Give your sous-chef edit rights and let the team add recipes themselves. The recipe book grows with the kitchen.'
        ],
        [
          'What it costs',
          'Being a member of a kitchen team is free: you view, print and scale. Creating a kitchen team yourself, and adding or editing recipes, is part of Savour Pro. With Savour Business everyone in your kitchen gets Pro.'
        ]
      ],
      outro: 'Kitchen teams with roles are under “Kitchen teams” in Savour.'
    }
  },
  {
    id: 'roadmap',
    date: '2026-10-23',
    nl: {
      slug: 'blog/roadmap',
      title: 'Roadmap: waar we aan werken in Savour',
      desc: 'Net live: allergenen die Savour zelf invult, mep-lijsten en de community. Daarna: foodcost calculator, menu engineering en receptgeschiedenis.',
      h1: 'Roadmap: waar we aan werken',
      lead: 'Savour wordt gebouwd door een chef, voor chefs. Dat betekent ook dat we bouwen wat in de keuken echt nodig is, niet wat leuk klinkt in een presentatie.',
      sections: [
        [
          'Net live in Savour',
          'Allergenen per recept, die Savour zelf invult uit de Savour-lijst, ook via basisrecepten. Mep-lijsten per post, die je brigade live afvinkt en die je op één A4 print. Een community waar koks vragen stellen en ideeën delen. En eigen pagina’s voor patissiers en banketbakkers, cateraars, en bartenders en barista’s. Savour leert bovendien van wat koks verbeteren, alleen als "Help de Savour-lezer verbeteren" aan staat; er verandert niets vanzelf.'
        ],
        [
          'Foodcost calculator',
          'Zien wat een gerecht, een portie en je hele menu kost, met de prijzen van je leverancier, en wat er gebeurt als een prijs stijgt. Dit is de meest gevraagde functie en staat bovenaan.'
        ],
        [
          'Menu engineering',
          'Welke gerechten verkopen goed én verdienen goed? Gekoppeld aan je recepten en allergenen.'
        ],
        [
          'Geschiedenis van elk recept',
          'Zie wie wat heeft aangepast in een gedeeld recept, en zet zo nodig een eerdere versie terug.'
        ],
        [
          'Een eigen app',
          'Savour werkt in de browser op computer, tablet en telefoon, ook offline en op je beginscherm. Een losse app voor iPhone en Android overwegen we. Of die de investering waard is, hangt af van wat chefs ervan vinden.'
        ],
        [
          'Hoe we kiezen',
          'We kijken naar wat chefs ons vertellen en naar wat de meeste tijd scheelt in de keuken. Heb je een idee of mis je iets? Schrijf het in de community of mail ons op contact@savour.page. We lezen alles.'
        ]
      ],
      outro: 'Deze roadmap is een richting, geen belofte met datums. We houden hem hier bij.'
    },
    en: {
      slug: 'en/blog/roadmap',
      title: 'Roadmap: what we are working on in Savour',
      desc: 'Just launched: allergens Savour fills in itself, prep lists and the community. Next: food cost calculator, menu engineering and recipe history.',
      h1: 'Roadmap: what we are working on',
      lead: 'Savour is built by a chef, for chefs. That also means we build what the kitchen really needs, not what sounds good in a presentation.',
      sections: [
        [
          'Just launched in Savour',
          'Allergens per recipe, which Savour fills in itself from the Savour list, including through base recipes. Prep lists per section, which your brigade ticks off live and which you print on one A4 page. A community where cooks ask questions and share ideas. And pages of their own for pastry chefs and bakers, caterers, and bartenders and baristas. Savour also learns from what cooks correct, only when "Help improve the Savour reader" is on; nothing changes by itself.'
        ],
        [
          'Food cost calculator',
          'See what a dish, a portion and your whole menu cost, with your supplier’s prices, and what happens when a price goes up. This is the most requested feature and sits at the top.'
        ],
        ['Menu engineering', 'Which dishes sell well and earn well? Linked to your recipes and allergens.'],
        [
          'History of every recipe',
          'See who changed what in a shared recipe, and restore an earlier version when needed.'
        ],
        [
          'An app of our own',
          'Savour works in the browser on computer, tablet and phone, also offline and on your home screen. We are considering a separate app for iPhone and Android. Whether it is worth the investment depends on what chefs think.'
        ],
        [
          'How we choose',
          'We look at what chefs tell us and at what saves the most time in the kitchen. Have an idea or missing something? Post it in the community or email us at contact@savour.page. We read everything.'
        ]
      ],
      outro: 'This roadmap is a direction, not a promise with dates. We keep it up to date here.'
    }
  },
  {
    id: 'onboarding',
    date: '2026-10-23',
    nl: {
      slug: 'blog/nieuwe-kok-inwerken',
      title: 'Een nieuwe kok inwerken met vaste recepturen',
      desc: 'De eerste weken van een nieuwe kok kosten de hele brigade tijd. Met vaste, gedeelde recepturen gaat inwerken sneller en rustiger.',
      h1: 'Een nieuwe kok inwerken met vaste recepturen',
      lead: 'Een nieuwe kok wil het goed doen, maar weet nog niet hoe het hier gaat. Elke vraag tijdens de service kost iemand anders aandacht.',
      sections: [
        [
          'Geef ze de recepten vóór de eerste dienst',
          'Voeg een nieuwe kok toe aan het keukenteam van de partie, als kijker. Dan kan die thuis al lezen wat er gemaakt wordt en hoe, in de versie die jij hebt goedgekeurd.'
        ],
        [
          'Laat ze koken vanaf de telefoon',
          'In de kookmodus staat het recept met grote letters op het scherm. Afvinken wat klaar is, scrollen met natte handen. Geen vette uitdraai die halverwege de service onleesbaar is.'
        ],
        [
          'Eén manier van werken',
          'Wie leert van een vast recept, leert de manier van jouw keuken. Niet die van de vorige zaak of van de collega die toevallig naast hem of haar stond.'
        ],
        [
          'Vraag om feedback',
          'Nieuwe mensen zien wat vaste krachten niet meer zien: een hoeveelheid die niet klopt, een stap die ontbreekt. Laat ze dat melden, en pas het recept aan voor iedereen.'
        ]
      ],
      outro: 'In Savour voeg je nieuwe koks toe aan een keukenteam met kijkrechten. Dat is voor hen gratis.'
    },
    en: {
      slug: 'en/blog/onboarding-new-cooks',
      title: 'Onboarding a new cook with standard recipes',
      desc: 'A new cook’s first weeks cost the whole brigade time. With standard, shared recipes and a prep list per section, onboarding is faster and calmer.',
      h1: 'Onboarding a new cook with standard recipes',
      lead: 'A new cook wants to get it right, but does not yet know how things work here. Every question during service costs someone else attention.',
      sections: [
        [
          'Give them the recipes before the first shift',
          'Add a new cook to the section’s kitchen team as a viewer. They can read at home what gets made and how, in the version you approved.'
        ],
        [
          'Let them cook from their phone',
          'In cook mode the recipe is on screen in large text. Tick off what is done, scroll with wet hands. No greasy printout that is unreadable halfway through service.'
        ],
        [
          'One way of working',
          'Whoever learns from a standard recipe learns your kitchen’s way. Not that of their previous restaurant or of the colleague who happened to stand next to them.'
        ],
        [
          'Ask for feedback',
          'New people see what regulars no longer see: a quantity that is off, a step that is missing. Let them report it, and update the recipe for everyone.'
        ]
      ],
      outro: 'In Savour you add new cooks to a kitchen team with view rights. That is free for them.'
    }
  },
  {
    id: 'scaling',
    date: '2026-10-23',
    nl: {
      slug: 'blog/recepten-opschalen-zonder-fouten',
      title: 'Recepten opschalen zonder rekenfouten',
      desc: 'Van 8 naar 120 couverts, of van 50 naar 1.000 stuks. Waar het misgaat bij opschalen, en hoe je het betrouwbaar doet, met eenheden die meegaan.',
      h1: 'Recepten opschalen zonder rekenfouten',
      lead: 'Opschalen lijkt simpel: alles keer vijftien. Tot je om vijf uur ’s middags ontdekt dat de gelatine niet is meegerekend.',
      sections: [
        [
          'Waar het misgaat',
          'Rekenen uit het hoofd onder tijdsdruk, eenheden die door elkaar lopen (gram, dl, stuks) en het origineel dat wordt overschreven met de opgeschaalde versie. Daarna weet niemand meer wat het basisrecept was.'
        ],
        [
          'Reken met de opbrengst',
          'Schrijf bij elk recept wat het oplevert: 0,5 liter, 40 porties of 50 stuks. Dan reken je niet met “keer vijftien”, maar met wat je nodig hebt.'
        ],
        [
          'Laat het origineel staan',
          'Schaal een kopie of reken alleen op het scherm om. Het basisrecept blijft dan precies zoals het was, voor de volgende keer.'
        ],
        [
          'Let op bij gelei en deeg',
          'Gelatine, agar, rijsmiddel en zout schalen in de praktijk niet altijd één op één mee, zeker bij grote hoeveelheden. Proef en test een grote batch altijd voordat je erop rekent.'
        ]
      ],
      outro:
        'In Savour vul je de opbrengst in die je nodig hebt en rekent Savour alle hoeveelheden om. Het originele recept blijft staan.'
    },
    en: {
      slug: 'en/blog/scaling-recipes-without-errors',
      title: 'Scaling recipes without calculation errors',
      desc: 'From 8 to 120 covers, or from 50 to 1,000 pieces. Where scaling goes wrong, and how to do it reliably, with units, plurals and the original kept intact.',
      h1: 'Scaling recipes without calculation errors',
      lead: 'Scaling looks simple: everything times fifteen. Until you find out at five in the afternoon that the gelatine was not included.',
      sections: [
        [
          'Where it goes wrong',
          'Mental arithmetic under pressure, mixed units (grams, decilitres, pieces) and the original being overwritten with the scaled version. After that nobody knows what the base recipe was.'
        ],
        [
          'Calculate from the yield',
          'Write down what each recipe makes: 0.5 litre, 40 portions or 50 pieces. Then you do not calculate “times fifteen”, but with what you need.'
        ],
        [
          'Keep the original',
          'Scale a copy or only convert on screen. The base recipe stays exactly as it was, for next time.'
        ],
        [
          'Careful with gels and doughs',
          'Gelatine, agar, raising agents and salt do not always scale one to one in practice, especially in large quantities. Always taste and test a big batch before relying on it.'
        ]
      ],
      outro:
        'In Savour you enter the yield you need and Savour converts every quantity. The original recipe stays as it is.'
    }
  },
  {
    id: 'import',
    date: '2026-10-23',
    nl: {
      slug: 'blog/van-word-naar-receptenboek',
      title: 'Van Word-document naar receptenboek in een paar minuten',
      desc: 'Honderden recepten in één Word-bestand? Zo leest Savour ze in, wat de lezer zelf herkent en opruimt, en wanneer je even moet nakijken.',
      h1: 'Van Word-document naar receptenboek in een paar minuten',
      lead: 'Veel chefs hebben het al: één groot Word-bestand met jaren aan recepten. Overtypen kost weken. Dat hoeft niet.',
      sections: [
        [
          'Sleep het bestand erin',
          'Kies je Word-bestand of PDF in Savour. De Savour-lezer gaat het hele document door en splitst het zelf op in losse recepten, ook als het er honderden zijn.'
        ],
        [
          'Wat de lezer herkent',
          'Titels, ook als ze vet of genummerd zijn, ingrediënten met hoeveelheid en eenheid, en de bereiding in stappen. Nummers voor titels en kleine typfouten, zoals 18oc in plaats van 180°C, worden netjes opgeruimd.'
        ],
        [
          'Als de lezer twijfelt',
          'Niet elk document is netjes opgemaakt. Twijfelt de lezer bij een recept, dan zie je dat gemarkeerd en kijk je het zelf na voordat het wordt opgeslagen. Met Savour Pro leest de AI die twijfelgevallen automatisch na.'
        ],
        [
          'Hoe snel het gaat',
          'Een chef importeerde zo 1.400 recepten uit Word in ongeveer twee minuten. Daarna kun je ze direct in mappen zetten, aanvullen en delen.'
        ],
        [
          'Gratis of Pro',
          'Word, PDF en tekst lees je gratis in met de Savour-lezer, tot 100 recepten. Met Savour Pro bewaar je onbeperkt en leest de AI ook foto’s en handgeschreven kladjes.'
        ]
      ],
      outro: 'Importeren vind je in Savour onder “Recept toevoegen”.'
    },
    en: {
      slug: 'en/blog/from-word-to-recipe-book',
      title: 'From Word document to recipe book in a few minutes',
      desc: 'Hundreds of recipes in one Word file? How Savour reads them, what the reader recognises and cleans up, and when you need to check.',
      h1: 'From Word document to recipe book in a few minutes',
      lead: 'Many chefs already have it: one big Word file with years of recipes. Retyping takes weeks. It does not have to.',
      sections: [
        [
          'Drop the file in',
          'Choose your Word file or PDF in Savour. The Savour reader goes through the whole document and splits it into separate recipes itself, even if there are hundreds.'
        ],
        [
          'What the reader recognises',
          'Titles, also when bold or numbered, ingredients with quantity and unit, and the method in steps. Numbers before titles and small typos, such as 18oc instead of 180°C, are cleaned up.'
        ],
        [
          'When the reader is unsure',
          'Not every document is neatly formatted. If the reader is unsure about a recipe, it is flagged and you check it yourself before it is saved. With Savour Pro the AI reads those doubtful cases automatically.'
        ],
        [
          'How fast it is',
          'One chef imported 1,400 recipes from Word this way in about two minutes. Then you can put them in folders, complete them and share them straight away.'
        ],
        [
          'Free or Pro',
          'You import Word, PDF and text for free with the Savour reader, up to 100 recipes. With Savour Pro you store unlimited recipes and the AI also reads photos and handwritten notes.'
        ]
      ],
      outro: 'You find importing in Savour under “Add recipe”.'
    }
  },
  {
    id: 'trust',
    date: '2026-10-23',
    nl: {
      slug: 'blog/ai-mag-je-recept-niet-verzinnen',
      title: 'Waarom AI je recepten nooit mag verzinnen',
      desc: 'AI kan handschrift lezen en rommelige documenten ordenen. Maar een receptuur moet kloppen. Waarom Savour bij twijfel stopt in plaats van gokt.',
      h1: 'Waarom AI je recepten nooit mag verzinnen',
      lead: 'AI is goed in invullen wat er waarschijnlijk staat. In een keuken is “waarschijnlijk” niet goed genoeg.',
      sections: [
        [
          'Het probleem met gokken',
          'Lees een vage foto van een kladje en je kunt raden dat er 150 gram suiker staat. Maar als het 150 gram glucose was, klopt je marshmallow niet meer. Een slimme gok ziet er net zo overtuigend uit als het juiste antwoord.'
        ],
        [
          'Wat Savour anders doet',
          'Savour verzint nooit hoeveelheden, ingrediënten of stappen. Staat de bereiding niet op het kladje, dan staat hij ook niet in het recept. Je vult hem zelf aan.'
        ],
        [
          'Twijfel zichtbaar maken',
          'Als de lezer of de AI niet zeker is, zie je dat. Het recept wordt gemarkeerd en jij kijkt het na voordat het wordt opgeslagen. Liever een vraag aan jou dan een fout op het bord.'
        ],
        [
          'De chef beslist',
          'AI is een hulpmiddel om sneller te werken, geen vervanging van vakmanschap. Het laatste woord over een receptuur ligt altijd bij de kok die hem gemaakt heeft.'
        ]
      ],
      outro: 'Dit is een van de kernwaardes van Savour: een recept moet kloppen.'
    },
    en: {
      slug: 'en/blog/ai-should-never-invent-recipes',
      title: 'Why AI should never invent your recipes',
      desc: 'AI can read handwriting and tidy up messy documents. But a recipe has to be right. Why Savour stops when in doubt instead of guessing.',
      h1: 'Why AI should never invent your recipes',
      lead: 'AI is good at filling in what is probably there. In a kitchen, “probably” is not good enough.',
      sections: [
        [
          'The problem with guessing',
          'Read a blurry photo of a note and you might guess it says 150 grams of sugar. But if it was 150 grams of glucose, your marshmallow is no longer right. A smart guess looks just as convincing as the right answer.'
        ],
        [
          'What Savour does differently',
          'Savour never invents quantities, ingredients or steps. If the method is not on the note, it is not in the recipe either. You add it yourself.'
        ],
        [
          'Making doubt visible',
          'When the reader or the AI is not sure, you see it. The recipe is flagged and you check it before it is saved. Better a question to you than a mistake on the plate.'
        ],
        [
          'The chef decides',
          'AI is a tool to work faster, not a replacement for craft. The last word on a recipe always belongs to the cook who made it.'
        ]
      ],
      outro: 'This is one of Savour’s core values: a recipe has to be right.'
    }
  }
];
