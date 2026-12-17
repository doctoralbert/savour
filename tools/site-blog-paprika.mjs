// Blog "Alternatief voor Paprika" (2026-12-14), in vijf talen. Datum 11 december 2026, gekozen door de eigenaar (die dag was nog vrij). Vervangt dan de
// losse pagina uit tools/site-paprika.mjs: build-seo laat de oude adressen doorverwijzen (PAPRIKA_MOVED).
// Over Paprika: paprikaapp.com en de handleiding van Paprika 4 (help/v4/ios: pricing en settings), gecontroleerd op
// 14 december 2026. Prijzen van Premium staan daar niet (verschillen per regio), dus noemen we ze niet. Over allergenen,
// rollen of professioneel gebruik staat er niets: we schrijven "staat niet op hun site", niet "kan niet".
// Over Savour: CLAUDE.md, js/features/import-apps.js (.paprikarecipes, foto gaat mee) en js/features/pro.js (gratis tot 100).

const KEY = 'en/blog/paprika-alternative';
const shot = (name, lang, alt, caption) => ({ shot: `/assets/app/${name}-${lang}.jpg`, alt, caption });

export const PAPRIKA_POST = {
  id: 'paprika',
  date: '2026-12-11',
  photo: 'pageKoks',
  rich: true,
  nl: {
    slug: 'blog/alternatief-voor-paprika',
    title: 'Alternatief voor Paprika: overstappen in een professionele keuken',
    desc: 'Paprika is een sterke app voor thuis. Waarom je in een restaurantkeuken beter overstapt naar Savour, wat je gratis krijgt, wat je mist en hoe je Paprika-recepten in een paar minuten meegaan.',
    h1: 'Alternatief voor Paprika: waarom je in een professionele keuken overstapt',
    lead: 'Paprika is een fijne receptenapp, gemaakt voor thuis. Maar een keuken met een brigade, couverts en allergenen vraagt iets anders. Dit zijn de redenen om over te stappen, en ook wanneer je dat beter niet doet.',
    brief: [
      'Kook je met een team, reken je in couverts en moet je allergenen bijhouden, dan past Savour beter.',
      'Kook je vooral thuis, met weekmenu’s en boodschappenlijstjes, blijf dan bij Paprika.',
      'Je recepten gaan mee met één bestand, inclusief de foto’s.'
    ],
    sections: [
      [
        'Wat er bij Paprika verandert',
        'Paprika 4 heeft Paprika 3 vervangen. De gratis versie bewaart tot 50 recepten en synchroniseert niet tussen je apparaten. Had je al een eerdere versie van Paprika gekocht, dan krijg je Standard gratis: onbeperkt recepten en synchroniseren. Kookboeken delen, een gezinsaccount en recepten inlezen vanaf een foto horen bij Premium, en dat is een abonnement.\n\nOverstappen moet dus niet. Het is wel een goed moment om te kijken wat je keuken nodig heeft.'
      ],
      [
        'Reden 1: je kookt met een brigade',
        'In Paprika deel je met je gezin. In een restaurant deel je met koks, hulpkrachten en een sous-chef, en die mogen niet allemaal hetzelfde. In Savour maak je een keukenteam met rollen: een sous-chef voegt recepten toe en past ze aan, een kok kijkt mee, rekent om en print. Pas jij de saus aan, dan ziet iedereen meteen de nieuwe versie. Niemand past per ongeluk jouw recept aan.',
        shot(
          'brigade',
          'nl',
          'Een keukenteam in Savour met de recepten van de zaak',
          'Eén versie van elk recept, voor de hele brigade.'
        )
      ],
      [
        'Reden 2: je rekent in couverts, niet in porties',
        'Van 8 naar 60 couverts, 40 stuks in plaats van 12, of terugrekenen vanuit de 3 kilo asperges die zijn binnengekomen: dat is dagelijks werk. Savour rekent het hele recept om op couverts, stuks, gewicht of op wat je nog hebt liggen. In de kookmodus staat het daarna groot op je telefoon of tablet.'
      ],
      [
        'Reden 3: allergenen horen bij het recept',
        'Een gast vraagt of er selderij in de jus zit. Met Savour Pro zie je de 14 allergenen bij elk recept, ook als ze in een basisrecept zitten, zoals de fond. Op de site van Paprika vonden we hierover niets. Controleer altijd ook het etiket van je eigen producten.'
      ],
      [
        'Reden 4: jouw recepten zoals jij ze schreef',
        'Paprika is groot geworden met recepten van websites. De recepten van een chef staan in Word, in een pdf of op een kladje. Word, PDF en tekst leest Savour gratis in, ook een hele map tegelijk. Foto’s van handgeschreven kladjes lezen gaat met Savour Pro. Savour verzint nooit een hoeveelheid of een stap: bij twijfel zie je dat, en beslis jij.'
      ],
      [
        'Paprika en Savour naast elkaar',
        'Wat elke app doet, op een rij.',
        {
          head: ['', 'Paprika 4', 'Savour'],
          rows: [
            ['Gemaakt voor', 'de thuiskok', 'de chef en de brigade'],
            ['Gratis', 'tot 50 recepten, zonder synchroniseren', 'tot 100 recepten, op al je apparaten'],
            [
              'Betaald',
              'Premium, als abonnement (prijs verschilt per land)',
              'Pro: €2,99 per maand, €8,49 per 3 maanden of €29,99 per jaar'
            ],
            ['Samenwerken', 'gezinsaccount en kookboeken delen (Premium)', 'keukenteams met rollen'],
            ['Omrekenen', 'ja', 'op couverts, stuks, gewicht of wat je nog hebt'],
            ['Allergenen per recept', 'niet genoemd op hun site', 'de 14 allergenen (Pro)'],
            ['Recepten van een foto', 'ja (Premium)', 'ja, ook handgeschreven kladjes (Pro)'],
            ['MEP-lijsten', 'niet genoemd op hun site', 'ja, maken met Pro, afvinken met het hele team'],
            ['Weekmenu, boodschappen en voorraadkast', 'ja', 'nee'],
            ['Werkt op', 'iPhone, iPad, Mac, Android en Windows', 'elke browser, en als app op telefoon en tablet']
          ],
          note: 'Gecontroleerd in december 2026, op paprikaapp.com en in Savour.'
        }
      ],
      [
        'Wanneer je beter bij Paprika blijft',
        'Savour heeft geen weekmenu’s, geen boodschappenlijstje per winkelpad en geen voorraadkast voor thuis. Bewaar je vooral recepten van websites en kook je voor je gezin, dan is Paprika de betere keus. Je kunt ze ook naast elkaar gebruiken: Paprika voor thuis, Savour voor je werk.'
      ],
      [
        'Zo stap je over',
        'Het duurt meestal een paar minuten. De stappen hieronder zijn die op een iPhone of iPad; op een computer kan het menu iets anders heten.',
        {
          steps: [
            [
              'Exporteer in Paprika',
              'Ga naar Settings en kies Export Recipes. Kies alle kookboeken en als formaat Paprika Recipe Format. Je krijgt een bestand dat eindigt op .paprikarecipes.'
            ],
            [
              'Maak een account in Savour',
              'Gratis, zonder betaalgegevens. Nieuwe accounts krijgen 7 dagen Savour Pro.'
            ],
            [
              'Kies het bestand',
              'Klik op Recept toevoegen en kies het bestand. Naam, ingrediënten, bereiding, opbrengst, notities en foto gaan mee.'
            ],
            [
              'Controleer en bewaar',
              'Je ziet de recepten voordat ze worden opgeslagen. Daarna deel je ze in mappen in.'
            ]
          ]
        },
        {
          tip: [
            'Heb je meer dan 100 recepten?',
            'Gratis en in de proefweek bewaar je er 100. Begin met de recepten die nu op de kaart staan. Voor je hele verzameling heb je Savour Pro nodig: daarmee is het aantal onbeperkt.'
          ]
        }
      ],
      [
        'Vragen over overstappen',
        'Meer lezen? In de handleiding staat [overstappen vanuit Paprika](/handleiding-overstappen-naar-savour#import-paprika) stap voor stap.',
        {
          faq: [
            [
              'Gaan mijn foto’s mee?',
              'Ja. De foto van een recept zit in het exportbestand van Paprika en komt mee, net als de notities en de opbrengst.'
            ],
            [
              'Verandert Savour iets aan mijn recepten?',
              'Savour verzint niets en vertaalt je recepten niet. Het kan de opmaak netter zetten, zoals een los stapnummer vooraan weghalen. Je controleert alles zelf.'
            ],
            [
              'Moet mijn hele team betalen?',
              'Nee. Meekijken, omrekenen en printen in een keukenteam is gratis. Wie een team maakt of recepten toevoegt en aanpast, heeft Savour Pro nodig.'
            ],
            [
              'Wat als ik terug wil of stop met Pro?',
              'Je recepten blijven van jou. Een back-up downloaden kan altijd. Stop je met Pro, dan blijft alles bewaard; de eerste 100 recepten blijven open en de rest gaat weer open als je Pro hebt.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Twijfel je? Zet tien recepten over die je deze week kookt en gebruik ze een paar dagen in de keuken. Dan weet je genoeg.'
  },
  en: {
    slug: 'en/blog/paprika-alternative',
    title: 'Paprika alternative: switching in a professional kitchen',
    desc: 'Paprika is a strong app for home. Why a restaurant kitchen is better off with Savour, what you get for free, what you will miss and how your Paprika recipes come along in a few minutes.',
    h1: 'Paprika alternative: why a professional kitchen switches',
    lead: 'Paprika is a lovely recipe app, made for home. But a kitchen with a brigade, covers and allergens needs something else. These are the reasons to switch, and when you are better off staying.',
    brief: [
      'If you cook with a team, count in covers and have to track allergens, Savour fits better.',
      'If you mostly cook at home, with meal plans and grocery lists, stay with Paprika.',
      'Your recipes come along in a single file, photos included.'
    ],
    sections: [
      [
        'What is changing at Paprika',
        'Paprika 4 has replaced Paprika 3. The free version keeps up to 50 recipes and does not sync between your devices. If you bought an earlier version of Paprika, you get Standard for free: unlimited recipes and syncing. Sharing cookbooks, a family account and reading recipes from a photo are part of Premium, which is a subscription.\n\nSo you don’t have to switch. It is a good moment to look at what your kitchen needs, though.'
      ],
      [
        'Reason 1: you cook with a brigade',
        'In Paprika you share with your family. In a restaurant you share with cooks, helpers and a sous-chef, and they should not all be able to do the same. In Savour you create a kitchen team with roles: a sous-chef adds and edits recipes, a cook looks them up, scales and prints. Change the sauce and everyone sees the new version right away. Nobody changes your recipe by accident.',
        shot(
          'brigade',
          'en',
          'A kitchen team in Savour with the recipes of the business',
          'One version of every recipe, for the whole brigade.'
        )
      ],
      [
        'Reason 2: you count in covers, not servings',
        'From 8 to 60 covers, 40 pieces instead of 12, or working back from the 3 kilos of asparagus that came in: that is daily work. Savour scales the whole recipe by covers, pieces, weight or by what you have left. In cook mode it is then on your phone or tablet in large text.'
      ],
      [
        'Reason 3: allergens belong with the recipe',
        'A guest asks whether there is celery in the jus. With Savour Pro you see the 14 allergens with every recipe, also when they sit in a base recipe such as the stock. We found nothing about this on Paprika’s website. Always check the label of your own products too.'
      ],
      [
        'Reason 4: your recipes the way you wrote them',
        'Paprika grew up on recipes from websites. A chef’s recipes are in Word, in a PDF or on a scribbled note. Savour reads Word, PDF and text for free, a whole folder at once if you like. Reading photos of handwritten notes comes with Savour Pro. Savour never invents a quantity or a step: when in doubt, you see it and you decide.'
      ],
      [
        'Paprika and Savour side by side',
        'What each app does, at a glance.',
        {
          head: ['', 'Paprika 4', 'Savour'],
          rows: [
            ['Made for', 'the home cook', 'the chef and the brigade'],
            ['Free', 'up to 50 recipes, without syncing', 'up to 100 recipes, on all your devices'],
            [
              'Paid',
              'Premium, as a subscription (price varies by region)',
              'Pro: €2.99 a month, €8.49 per 3 months or €29.99 a year'
            ],
            ['Working together', 'family account and cookbook sharing (Premium)', 'kitchen teams with roles'],
            ['Scaling', 'yes', 'by covers, pieces, weight or what you have left'],
            ['Allergens per recipe', 'not mentioned on their site', 'the 14 allergens (Pro)'],
            ['Recipes from a photo', 'yes (Premium)', 'yes, handwritten notes too (Pro)'],
            ['Prep lists', 'not mentioned on their site', 'yes, create with Pro, tick off with the whole team'],
            ['Meal plans, groceries and pantry', 'yes', 'no'],
            ['Works on', 'iPhone, iPad, Mac, Android and Windows', 'any browser, and as an app on phone and tablet']
          ],
          note: 'Checked in December 2026, on paprikaapp.com and in Savour.'
        }
      ],
      [
        'When to stay with Paprika',
        'Savour has no weekly meal plans, no grocery list sorted by aisle and no pantry for home. If you mostly save recipes from websites and cook for your family, Paprika is the better choice. You can also use both: Paprika for home, Savour for work.'
      ],
      [
        'How to switch',
        'It usually takes a few minutes. These are the steps on an iPhone or iPad; on a computer the menu may be named slightly differently.',
        {
          steps: [
            [
              'Export in Paprika',
              'Go to Settings and choose Export Recipes. Choose all cookbooks, and Paprika Recipe Format as the format. You get a file ending in .paprikarecipes.'
            ],
            ['Create an account in Savour', 'Free, no payment details. New accounts get 7 days of Savour Pro.'],
            [
              'Pick the file',
              'Click Add recipe and choose the file. Name, ingredients, method, yield, notes and photo come along.'
            ],
            ['Check and save', 'You see the recipes before they are saved. After that you sort them into folders.']
          ]
        },
        {
          tip: [
            'More than 100 recipes?',
            'On the free plan and during the trial week you can keep 100. Start with the recipes that are on the menu now. For your whole collection you need Savour Pro, which has no limit.'
          ]
        }
      ],
      [
        'Questions about switching',
        'Want to read more? The guide explains [moving from Paprika](/en/guide-moving-to-savour#import-paprika) step by step.',
        {
          faq: [
            [
              'Do my photos come along?',
              'Yes. The photo of a recipe is in Paprika’s export file and comes along, as do the notes and the yield.'
            ],
            [
              'Does Savour change anything in my recipes?',
              'Savour invents nothing and does not translate your recipes. It may tidy the layout, such as removing a loose step number at the start. You check everything yourself.'
            ],
            [
              'Does my whole team have to pay?',
              'No. Reading, scaling and printing in a kitchen team is free. Whoever creates a team, or adds and edits recipes, needs Savour Pro.'
            ],
            [
              'What if I want to go back, or stop Pro?',
              'Your recipes stay yours. You can always download a backup. If you stop Pro, everything is kept; the first 100 recipes stay open and the rest open again when you have Pro.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Not sure? Move ten recipes you are cooking this week and use them in the kitchen for a few days. Then you will know enough.'
  }
};

export const PAPRIKA_POST_DE = {
  [KEY]: {
    slug: 'de/blog/paprika-alternative',
    title: 'Paprika-Alternative: Umstieg in der Profiküche',
    desc: 'Paprika ist eine starke App für zu Hause. Warum eine Restaurantküche mit Savour besser fährt, was kostenlos ist, was dir fehlen wird und wie deine Paprika-Rezepte in ein paar Minuten mitkommen.',
    h1: 'Paprika-Alternative: warum sich der Umstieg in der Profiküche lohnt',
    lead: 'Paprika ist eine schöne Rezept-App, gemacht für zu Hause. Eine Küche mit Brigade, Gedecken und Allergenen braucht etwas anderes. Das sind die Gründe für den Umstieg, und wann du besser bleibst.',
    brief: [
      'Kochst du im Team, rechnest du in Gedecken und musst Allergene im Blick haben, passt Savour besser.',
      'Kochst du vor allem zu Hause, mit Wochenplan und Einkaufsliste, bleib bei Paprika.',
      'Deine Rezepte kommen mit einer einzigen Datei mit, samt Fotos.'
    ],
    sections: [
      [
        'Was sich bei Paprika ändert',
        'Paprika 4 hat Paprika 3 abgelöst. Die kostenlose Version speichert bis zu 50 Rezepte und synchronisiert nicht zwischen deinen Geräten. Hast du früher schon eine Version von Paprika gekauft, bekommst du Standard kostenlos: unbegrenzt Rezepte und Synchronisieren. Kochbücher teilen, ein Familienkonto und Rezepte vom Foto einlesen gehören zu Premium, und das ist ein Abo.\n\nDu musst also nicht wechseln. Es ist aber ein guter Moment, um zu schauen, was deine Küche braucht.'
      ],
      [
        'Grund 1: Du kochst mit einer Brigade',
        'In Paprika teilst du mit deiner Familie. Im Restaurant teilst du mit Köchen, Aushilfen und einem Sous-Chef, und nicht alle sollen dasselbe dürfen. In Savour erstellst du ein Küchenteam mit Rollen: Ein Sous-Chef fügt Rezepte hinzu und ändert sie, ein Koch liest mit, rechnet um und druckt. Änderst du die Sauce, sehen alle sofort die neue Version. Niemand ändert aus Versehen dein Rezept.',
        shot(
          'brigade',
          'de',
          'Ein Küchenteam in Savour mit den Rezepten des Betriebs',
          'Eine Version von jedem Rezept, für die ganze Brigade.'
        )
      ],
      [
        'Grund 2: Du rechnest in Gedecken, nicht in Portionen',
        'Von 8 auf 60 Gedecke, 40 Stück statt 12, oder zurückrechnen von den 3 Kilo Spargel, die geliefert wurden: Das ist tägliche Arbeit. Savour rechnet das ganze Rezept um, nach Gedecken, Stück, Gewicht oder nach dem, was du noch hast. Im Kochmodus steht es danach groß auf deinem Handy oder Tablet.'
      ],
      [
        'Grund 3: Allergene gehören zum Rezept',
        'Ein Gast fragt, ob Sellerie in der Jus ist. Mit Savour Pro siehst du die 14 Allergene bei jedem Rezept, auch wenn sie in einem Grundrezept stecken, etwa im Fond. Auf der Website von Paprika haben wir dazu nichts gefunden. Prüfe immer auch das Etikett deiner eigenen Produkte.'
      ],
      [
        'Grund 4: Deine Rezepte, so wie du sie geschrieben hast',
        'Paprika ist mit Rezepten von Websites groß geworden. Die Rezepte eines Küchenchefs stehen in Word, in einer PDF oder auf einem Zettel. Word, PDF und Text liest Savour kostenlos ein, auch einen ganzen Ordner auf einmal. Fotos von handgeschriebenen Zetteln lesen geht mit Savour Pro. Savour erfindet nie eine Menge oder einen Schritt: Im Zweifel siehst du es, und du entscheidest.'
      ],
      [
        'Paprika und Savour nebeneinander',
        'Was jede App kann, auf einen Blick.',
        {
          head: ['', 'Paprika 4', 'Savour'],
          rows: [
            ['Gemacht für', 'den Hobbykoch', 'den Küchenchef und die Brigade'],
            ['Kostenlos', 'bis 50 Rezepte, ohne Synchronisieren', 'bis 100 Rezepte, auf allen Geräten'],
            [
              'Kostenpflichtig',
              'Premium, als Abo (Preis je nach Region)',
              'Pro: 2,99 € im Monat, 8,49 € alle 3 Monate oder 29,99 € im Jahr'
            ],
            ['Zusammenarbeiten', 'Familienkonto und Kochbücher teilen (Premium)', 'Küchenteams mit Rollen'],
            ['Umrechnen', 'ja', 'nach Gedecken, Stück, Gewicht oder Restmenge'],
            ['Allergene pro Rezept', 'auf der Website nicht erwähnt', 'die 14 Allergene (Pro)'],
            ['Rezepte vom Foto', 'ja (Premium)', 'ja, auch handgeschriebene Zettel (Pro)'],
            ['MEP-Listen', 'auf der Website nicht erwähnt', 'ja, erstellen mit Pro, abhaken mit dem ganzen Team'],
            ['Wochenplan, Einkauf und Vorrat', 'ja', 'nein'],
            ['Läuft auf', 'iPhone, iPad, Mac, Android und Windows', 'jedem Browser, und als App auf Handy und Tablet']
          ],
          note: 'Geprüft im Dezember 2026, auf paprikaapp.com und in Savour.'
        }
      ],
      [
        'Wann du besser bei Paprika bleibst',
        'Savour hat keine Wochenpläne, keine Einkaufsliste nach Regalen und keinen Vorratsschrank für zu Hause. Speicherst du vor allem Rezepte von Websites und kochst für deine Familie, ist Paprika die bessere Wahl. Du kannst auch beide nutzen: Paprika für zu Hause, Savour für die Arbeit.'
      ],
      [
        'So steigst du um',
        'Das dauert meistens ein paar Minuten. Die Schritte gelten für iPhone und iPad; am Computer kann das Menü etwas anders heißen.',
        {
          steps: [
            [
              'In Paprika exportieren',
              'Öffne die Einstellungen (Settings) und wähle Export Recipes. Nimm alle Kochbücher und als Format Paprika Recipe Format. Du bekommst eine Datei mit der Endung .paprikarecipes.'
            ],
            ['Konto in Savour erstellen', 'Kostenlos, ohne Zahlungsdaten. Neue Konten bekommen 7 Tage Savour Pro.'],
            [
              'Datei wählen',
              'Klicke auf Rezept hinzufügen und wähle die Datei. Name, Zutaten, Zubereitung, Ausbeute, Notizen und Foto kommen mit.'
            ],
            [
              'Prüfen und speichern',
              'Du siehst die Rezepte, bevor sie gespeichert werden. Danach sortierst du sie in Ordner.'
            ]
          ]
        },
        {
          tip: [
            'Mehr als 100 Rezepte?',
            'Kostenlos und in der Probewoche speicherst du 100. Fang mit den Rezepten an, die gerade auf der Karte stehen. Für die ganze Sammlung brauchst du Savour Pro: Damit ist die Zahl unbegrenzt.'
          ]
        }
      ],
      [
        'Fragen zum Umstieg',
        'Mehr dazu? Im Handbuch steht der [Umstieg von Paprika](/de/handbuch-umstieg-auf-savour#import-paprika) Schritt für Schritt.',
        {
          faq: [
            [
              'Kommen meine Fotos mit?',
              'Ja. Das Foto eines Rezepts steckt in der Exportdatei von Paprika und kommt mit, ebenso die Notizen und die Ausbeute.'
            ],
            [
              'Ändert Savour etwas an meinen Rezepten?',
              'Savour erfindet nichts und übersetzt deine Rezepte nicht. Es kann die Darstellung aufräumen, zum Beispiel eine lose Schrittnummer am Anfang entfernen. Du prüfst alles selbst.'
            ],
            [
              'Muss mein ganzes Team zahlen?',
              'Nein. Mitlesen, umrechnen und drucken im Küchenteam ist kostenlos. Wer ein Team erstellt oder Rezepte hinzufügt und ändert, braucht Savour Pro.'
            ],
            [
              'Und wenn ich zurück will oder Pro beende?',
              'Deine Rezepte bleiben deine. Eine Sicherung kannst du immer herunterladen. Beendest du Pro, bleibt alles gespeichert; die ersten 100 Rezepte bleiben offen, der Rest öffnet sich wieder, sobald du Pro hast.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Unsicher? Nimm zehn Rezepte mit, die du diese Woche kochst, und nutze sie ein paar Tage in der Küche. Dann weißt du genug.'
  }
};

export const PAPRIKA_POST_ES = {
  [KEY]: {
    slug: 'es/blog/alternativa-a-paprika',
    title: 'Alternativa a Paprika: cambiarse en una cocina profesional',
    desc: 'Paprika es una gran app para casa. Por qué a una cocina de restaurante le conviene más Savour, qué es gratis, qué echarás de menos y cómo te llevas tus recetas de Paprika en unos minutos.',
    h1: 'Alternativa a Paprika: por qué cambiarse en una cocina profesional',
    lead: 'Paprika es una buena app de recetas, hecha para casa. Una cocina con brigada, cubiertos y alérgenos necesita otra cosa. Estas son las razones para cambiarte, y cuándo es mejor quedarte.',
    brief: [
      'Si cocinas en equipo, cuentas en cubiertos y tienes que controlar los alérgenos, Savour encaja mejor.',
      'Si cocinas sobre todo en casa, con menús semanales y lista de la compra, quédate con Paprika.',
      'Tus recetas se vienen en un solo archivo, con las fotos.'
    ],
    sections: [
      [
        'Qué cambia en Paprika',
        'Paprika 4 ha sustituido a Paprika 3. La versión gratuita guarda hasta 50 recetas y no sincroniza entre tus dispositivos. Si ya habías comprado una versión anterior de Paprika, recibes Standard gratis: recetas ilimitadas y sincronización. Compartir libros de recetas, una cuenta familiar y leer recetas desde una foto forman parte de Premium, que es una suscripción.\n\nNo tienes que cambiarte, por tanto. Pero es un buen momento para ver qué necesita tu cocina.'
      ],
      [
        'Razón 1: cocinas con una brigada',
        'En Paprika compartes con tu familia. En un restaurante compartes con cocineros, ayudantes y un sous-chef, y no todos deben poder hacer lo mismo. En Savour creas un equipo de cocina con roles: un sous-chef añade y edita recetas, un cocinero las consulta, las escala y las imprime. Cambias la salsa y todos ven la versión nueva al instante. Nadie modifica tu receta por error.',
        shot(
          'brigade',
          'es',
          'Un equipo de cocina en Savour con las recetas del negocio',
          'Una sola versión de cada receta, para toda la brigada.'
        )
      ],
      [
        'Razón 2: cuentas en cubiertos, no en raciones',
        'De 8 a 60 cubiertos, 40 piezas en vez de 12, o calcular a partir de los 3 kilos de espárragos que han llegado: es el trabajo de cada día. Savour escala la receta entera por cubiertos, piezas, peso o según lo que te queda. En el modo cocina la ves después en grande en el móvil o la tablet.'
      ],
      [
        'Razón 3: los alérgenos van con la receta',
        'Un cliente pregunta si la jus lleva apio. Con Savour Pro ves los 14 alérgenos en cada receta, también cuando están en una receta base, como el fondo. En la web de Paprika no encontramos nada sobre esto. Comprueba siempre también la etiqueta de tus propios productos.'
      ],
      [
        'Razón 4: tus recetas tal como las escribiste',
        'Paprika creció con recetas de páginas web. Las recetas de un chef están en Word, en un PDF o en una nota. Savour lee gratis Word, PDF y texto, incluso una carpeta entera a la vez. Leer fotos de notas escritas a mano es con Savour Pro. Savour nunca se inventa una cantidad ni un paso: si hay duda, la ves y decides tú.'
      ],
      [
        'Paprika y Savour, frente a frente',
        'Lo que hace cada app, de un vistazo.',
        {
          head: ['', 'Paprika 4', 'Savour'],
          rows: [
            ['Hecha para', 'el cocinero de casa', 'el chef y la brigada'],
            ['Gratis', 'hasta 50 recetas, sin sincronizar', 'hasta 100 recetas, en todos tus dispositivos'],
            [
              'De pago',
              'Premium, como suscripción (el precio varía según la región)',
              'Pro: 2,99 € al mes, 8,49 € cada 3 meses o 29,99 € al año'
            ],
            [
              'Trabajar juntos',
              'cuenta familiar y compartir libros de recetas (Premium)',
              'equipos de cocina con roles'
            ],
            ['Escalar', 'sí', 'por cubiertos, piezas, peso o lo que te queda'],
            ['Alérgenos por receta', 'no se menciona en su web', 'los 14 alérgenos (Pro)'],
            ['Recetas desde una foto', 'sí (Premium)', 'sí, también notas a mano (Pro)'],
            ['Listas MEP', 'no se menciona en su web', 'sí, se crean con Pro y las marca todo el equipo'],
            ['Menú semanal, compra y despensa', 'sí', 'no'],
            ['Funciona en', 'iPhone, iPad, Mac, Android y Windows', 'cualquier navegador, y como app en móvil y tablet']
          ],
          note: 'Comprobado en diciembre de 2026, en paprikaapp.com y en Savour.'
        }
      ],
      [
        'Cuándo es mejor quedarte con Paprika',
        'Savour no tiene menús semanales, ni lista de la compra por pasillos, ni despensa para casa. Si guardas sobre todo recetas de páginas web y cocinas para tu familia, Paprika es mejor opción. También puedes usar las dos: Paprika en casa, Savour en el trabajo.'
      ],
      [
        'Cómo cambiarte',
        'Suele llevar unos minutos. Estos son los pasos en un iPhone o iPad; en el ordenador el menú puede llamarse de otra forma.',
        {
          steps: [
            [
              'Exporta en Paprika',
              'Ve a los ajustes (Settings) y elige Export Recipes. Elige todos los libros de recetas y el formato Paprika Recipe Format. Obtienes un archivo que termina en .paprikarecipes.'
            ],
            ['Crea una cuenta en Savour', 'Gratis, sin datos de pago. Las cuentas nuevas tienen 7 días de Savour Pro.'],
            [
              'Elige el archivo',
              'Haz clic en Añadir receta y elige el archivo. Nombre, ingredientes, elaboración, rendimiento, notas y foto se vienen contigo.'
            ],
            ['Revisa y guarda', 'Ves las recetas antes de que se guarden. Después las ordenas en carpetas.']
          ]
        },
        {
          tip: [
            '¿Tienes más de 100 recetas?',
            'Gratis y durante la semana de prueba guardas 100. Empieza por las recetas que están ahora en la carta. Para toda tu colección necesitas Savour Pro, que no tiene límite.'
          ]
        }
      ],
      [
        'Preguntas sobre el cambio',
        '¿Quieres saber más? En el manual está explicado paso a paso cómo [cambiar desde Paprika](/es/manual-cambiar-a-savour#import-paprika).',
        {
          faq: [
            [
              '¿Se vienen mis fotos?',
              'Sí. La foto de una receta está en el archivo de exportación de Paprika y se viene contigo, igual que las notas y el rendimiento.'
            ],
            [
              '¿Savour cambia algo de mis recetas?',
              'Savour no se inventa nada ni traduce tus recetas. Puede ordenar el formato, como quitar un número de paso suelto al principio. Tú lo revisas todo.'
            ],
            [
              '¿Tiene que pagar todo mi equipo?',
              'No. Consultar, escalar e imprimir en un equipo de cocina es gratis. Quien crea un equipo, o añade y edita recetas, necesita Savour Pro.'
            ],
            [
              '¿Y si quiero volver o dejo Pro?',
              'Tus recetas siguen siendo tuyas. Siempre puedes descargar una copia de seguridad. Si dejas Pro, todo queda guardado; las primeras 100 recetas siguen abiertas y el resto se abre de nuevo cuando tengas Pro.'
            ]
          ]
        }
      ]
    ],
    outro:
      '¿Dudas? Pasa diez recetas que cocines esta semana y úsalas unos días en la cocina. Con eso ya sabrás lo suficiente.'
  }
};

export const PAPRIKA_POST_FR = {
  [KEY]: {
    slug: 'fr/blog/alternative-a-paprika',
    title: 'Alternative à Paprika : changer en cuisine professionnelle',
    desc: 'Paprika est une très bonne app pour la maison. Pourquoi Savour convient mieux à une cuisine de restaurant, ce qui est gratuit, ce qui te manquera et comment tes recettes Paprika suivent en quelques minutes.',
    h1: 'Alternative à Paprika : pourquoi changer en cuisine professionnelle',
    lead: 'Paprika est une belle app de recettes, faite pour la maison. Une cuisine avec une brigade, des couverts et des allergènes a besoin d’autre chose. Voici les raisons de changer, et quand il vaut mieux rester.',
    brief: [
      'Si tu cuisines en équipe, comptes en couverts et dois suivre les allergènes, Savour convient mieux.',
      'Si tu cuisines surtout à la maison, avec menus de la semaine et liste de courses, reste avec Paprika.',
      'Tes recettes suivent dans un seul fichier, photos comprises.'
    ],
    sections: [
      [
        'Ce qui change chez Paprika',
        'Paprika 4 a remplacé Paprika 3. La version gratuite garde jusqu’à 50 recettes et ne synchronise pas tes appareils. Si tu avais déjà acheté une version précédente de Paprika, tu reçois Standard gratuitement : recettes illimitées et synchronisation. Le partage de livres de recettes, le compte famille et la lecture de recettes depuis une photo font partie de Premium, qui est un abonnement.\n\nTu n’es donc pas obligé de changer. C’est quand même un bon moment pour voir ce dont ta cuisine a besoin.'
      ],
      [
        'Raison 1 : tu cuisines avec une brigade',
        'Dans Paprika, tu partages avec ta famille. Dans un restaurant, tu partages avec des cuisiniers, des extras et un sous-chef, et tous ne doivent pas pouvoir faire la même chose. Dans Savour, tu crées une équipe de cuisine avec des rôles : un sous-chef ajoute et modifie des recettes, un cuisinier les consulte, les convertit et les imprime. Tu changes la sauce, et tout le monde voit aussitôt la nouvelle version. Personne ne modifie ta recette par erreur.',
        shot(
          'brigade',
          'fr',
          'Une équipe de cuisine dans Savour avec les recettes de la maison',
          'Une seule version de chaque recette, pour toute la brigade.'
        )
      ],
      [
        'Raison 2 : tu comptes en couverts, pas en portions',
        'De 8 à 60 couverts, 40 pièces au lieu de 12, ou calculer à partir des 3 kilos d’asperges qui viennent d’arriver : c’est le travail de tous les jours. Savour convertit toute la recette par couverts, pièces, poids ou selon ce qu’il te reste. En mode cuisine, elle s’affiche ensuite en grand sur ton téléphone ou ta tablette.'
      ],
      [
        'Raison 3 : les allergènes vont avec la recette',
        'Un client demande s’il y a du céleri dans le jus. Avec Savour Pro, tu vois les 14 allergènes pour chaque recette, même quand ils viennent d’une recette de base comme le fond. Sur le site de Paprika, nous n’avons rien trouvé à ce sujet. Vérifie toujours aussi l’étiquette de tes propres produits.'
      ],
      [
        'Raison 4 : tes recettes telles que tu les as écrites',
        'Paprika a grandi avec les recettes de sites web. Celles d’un chef sont dans Word, dans un PDF ou sur un bout de papier. Savour lit gratuitement Word, PDF et texte, même un dossier entier d’un coup. La lecture de photos de notes manuscrites se fait avec Savour Pro. Savour n’invente jamais une quantité ni une étape : en cas de doute, tu le vois, et c’est toi qui décides.'
      ],
      [
        'Paprika et Savour côte à côte',
        'Ce que fait chaque app, en un coup d’œil.',
        {
          head: ['', 'Paprika 4', 'Savour'],
          rows: [
            ['Fait pour', 'le cuisinier amateur', 'le chef et la brigade'],
            ['Gratuit', 'jusqu’à 50 recettes, sans synchronisation', 'jusqu’à 100 recettes, sur tous tes appareils'],
            [
              'Payant',
              'Premium, en abonnement (prix variable selon la région)',
              'Pro : 2,99 € par mois, 8,49 € par 3 mois ou 29,99 € par an'
            ],
            [
              'Travailler ensemble',
              'compte famille et partage de livres de recettes (Premium)',
              'équipes de cuisine avec des rôles'
            ],
            ['Conversion', 'oui', 'par couverts, pièces, poids ou selon ce qu’il reste'],
            ['Allergènes par recette', 'pas mentionné sur leur site', 'les 14 allergènes (Pro)'],
            ['Recettes depuis une photo', 'oui (Premium)', 'oui, notes manuscrites comprises (Pro)'],
            ['Listes MEP', 'pas mentionné sur leur site', 'oui, à créer avec Pro, à cocher avec toute l’équipe'],
            ['Menus, courses et garde-manger', 'oui', 'non'],
            [
              'Fonctionne sur',
              'iPhone, iPad, Mac, Android et Windows',
              'tout navigateur, et en app sur téléphone et tablette'
            ]
          ],
          note: 'Vérifié en décembre 2026, sur paprikaapp.com et dans Savour.'
        }
      ],
      [
        'Quand il vaut mieux rester avec Paprika',
        'Savour n’a ni menus de la semaine, ni liste de courses par rayon, ni garde-manger pour la maison. Si tu enregistres surtout des recettes de sites web et cuisines pour ta famille, Paprika est le meilleur choix. Tu peux aussi garder les deux : Paprika à la maison, Savour au travail.'
      ],
      [
        'Comment changer',
        'Cela prend en général quelques minutes. Voici les étapes sur iPhone ou iPad ; sur ordinateur, le menu peut porter un autre nom.',
        {
          steps: [
            [
              'Exporte dans Paprika',
              'Va dans les réglages (Settings) et choisis Export Recipes. Prends tous les livres de recettes et le format Paprika Recipe Format. Tu obtiens un fichier qui se termine par .paprikarecipes.'
            ],
            [
              'Crée un compte Savour',
              'Gratuit, sans données de paiement. Les nouveaux comptes ont 7 jours de Savour Pro.'
            ],
            [
              'Choisis le fichier',
              'Clique sur Ajouter une recette et choisis le fichier. Le nom, les ingrédients, la préparation, le rendement, les notes et la photo suivent.'
            ],
            [
              'Vérifie et enregistre',
              'Tu vois les recettes avant qu’elles soient enregistrées. Ensuite, tu les classes dans des dossiers.'
            ]
          ]
        },
        {
          tip: [
            'Tu as plus de 100 recettes ?',
            'Avec la version gratuite et pendant la semaine d’essai, tu en gardes 100. Commence par les recettes qui sont à la carte en ce moment. Pour toute ta collection, il te faut Savour Pro, sans limite.'
          ]
        }
      ],
      [
        'Questions sur le changement',
        'Envie d’en savoir plus ? Le manuel explique pas à pas comment [passer de Paprika à Savour](/fr/manuel-passer-a-savour#import-paprika).',
        {
          faq: [
            [
              'Mes photos suivent-elles ?',
              'Oui. La photo d’une recette se trouve dans le fichier d’export de Paprika et suit, tout comme les notes et le rendement.'
            ],
            [
              'Savour modifie-t-il mes recettes ?',
              'Savour n’invente rien et ne traduit pas tes recettes. Il peut nettoyer la mise en page, par exemple enlever un numéro d’étape isolé au début. Tu vérifies tout toi-même.'
            ],
            [
              'Toute mon équipe doit-elle payer ?',
              'Non. Consulter, convertir et imprimer dans une équipe de cuisine est gratuit. Pour créer une équipe, ou ajouter et modifier des recettes, il faut Savour Pro.'
            ],
            [
              'Et si je veux revenir ou arrêter Pro ?',
              'Tes recettes restent à toi. Tu peux toujours télécharger une sauvegarde. Si tu arrêtes Pro, tout est conservé ; les 100 premières recettes restent ouvertes et les autres se rouvrent quand tu as Pro.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Tu hésites ? Transfère dix recettes que tu cuisines cette semaine et utilise-les quelques jours en cuisine. Tu en sauras assez.'
  }
};
