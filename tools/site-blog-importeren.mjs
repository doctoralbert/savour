// Blog: recepten importeren uit PDF, foto of link, vijf talen (2026-12-28). Zoektermen: "foto rezept importieren",
// "url rezept importieren", "mealie import pdf", "save recipe from pdf".
// Over Savour (handleiding Importeren): PDF met tekst gratis, gescande PDF en foto via de AI (Savour Pro, max. 150 per
// maand), webpagina's via schema.org of de lezer, niet achter een inlog; HEIC niet, wel jpg/png/webp.
// Over Mealie, nagezocht op 28 december 2026: link plakken zit erin, een foto alleen met een zelf gekoppelde AI-dienst (release
// v1.12.0), pdf niet rechtstreeks (GitHub-discussie 1588; daar raden ze aan de pagina's eerst als foto op te slaan).

const MEALIE_IMG = 'https://github.com/mealie-recipes/mealie/releases/tag/v1.12.0';
const MEALIE_PDF = 'https://github.com/mealie-recipes/mealie/discussions/1588';

export const IMPORT_HOW_POST = {
  id: 'importeren',
  date: '2026-12-25',
  photo: 'gidsImporteren',
  rich: true,
  nl: {
    slug: 'blog/recepten-importeren-pdf-foto-link',
    title: 'Recept importeren uit een PDF, foto of link: zo werkt het',
    desc: 'Een recept uit een PDF, van een foto of van een website overnemen zonder typen. Wat lukt meteen, wat niet, en hoe je fouten in hoeveelheden voorkomt.',
    h1: 'Recepten importeren uit PDF, foto of link, zonder overtypen',
    lead: 'De ene PDF staat in tien seconden goed in je receptenapp, de andere geeft onzin. Dat ligt zelden aan jou. Dit bepaalt of het lukt, en zo krijg je lastige recepten er toch in.',
    brief: [
      'Kun je de tekst in de PDF selecteren? Dan leest een app hem direct. Zo niet, dan is het een foto.',
      'Van een website is de link het snelst; lukt dat niet, plak dan de tekst.',
      'Kijk na elke import de getallen na: een 1 en een 7 zijn zo verwisseld.'
    ],
    sections: [
      [
        'Wat heb je, en wat werkt?',
        'Zoek je bron op en je weet meteen waar je aan toe bent.',
        {
          head: ['Je bron', 'Beste manier', 'In Savour'],
          rows: [
            ['PDF met tekst', 'Bestand direct inlezen', 'Gratis'],
            ['Gescande PDF', 'Laten lezen door AI', 'Savour Pro'],
            ['Foto of handschrift', 'Laten lezen door AI', 'Savour Pro'],
            ['Link naar een recept', 'Link plakken', 'Gratis'],
            ['Word of Excel', 'Bestand direct inlezen', 'Gratis'],
            ['Andere receptenapp', 'Exportbestand gebruiken', 'Gratis']
          ],
          note: 'Gratis bewaar je tot 100 recepten. Met Savour Pro onbeperkt, met tot 150 AI-imports per maand.'
        }
      ],
      [
        'Een recept uit een PDF halen',
        'Doe eerst de selecteertest: open de PDF en probeer één regel tekst te selecteren. Lukt dat, dan zit er echte tekst in en kan een app hem lezen. Lukt het niet, dan is het een foto in een PDF-jasje.',
        {
          steps: [
            ['Kies het bestand', 'Ook een PDF met honderden recepten mag in één keer.'],
            ['Laat splitsen', 'De Savour-lezer zoekt waar een recept begint en eindigt.'],
            ['Let op twee kolommen', 'Daar kan de volgorde van regels verspringen. Kijk die recepten extra goed na.'],
            ['Sla op', 'Pas als jij het hebt gezien.']
          ]
        },
        'Heb je het Word-bestand nog waar de PDF van is gemaakt? Gebruik dat: dan is er minder dat verspringt. Zie [van Word naar receptenboek](@post:en/blog/from-word-to-recipe-book).'
      ],
      [
        'Een recept importeren van een foto',
        'Handschrift, een vlek of een pagina uit een oud schrift: AI leest het verrassend goed, als de foto goed is.',
        {
          check: [
            'Leg het blad plat, bij daglicht',
            'Eén recept per foto, met alle hoeken in beeld',
            'Geen schaduw van je telefoon, geen flits op glanzend papier',
            'Loopt het door op de achterkant? Fotografeer die er meteen na',
            'iPhone: zet Camera → Formaten op "Meest compatibel", dan krijg je .jpg in plaats van HEIC'
          ]
        },
        {
          tip: [
            'Kijk eerst de getallen na',
            'Een fout woord zie je zo. Een 3 die een 8 werd, zie je pas als de cake inzakt. Savour markeert wat niet goed leesbaar is en vult nooit zelf een hoeveelheid in.'
          ]
        }
      ],
      [
        'Een recept importeren met een link',
        'Veel receptensites zetten een recept ook in een vaste, onzichtbare vorm op de pagina. Een app haalt daar titel, ingrediënten en stappen uit, zonder reclame en levensverhaal. Plak de link in Savour bij Webpagina en je hebt het recept.\n\nLukt het niet, dan is dit meestal de reden:',
        [
          'De pagina zit achter een inlog of betaalmuur. Kopieer de tekst en plak die.',
          'Het recept staat in een video of alleen als afbeelding. Maak er een foto van.',
          'De site blokkeert automatisch bezoek. Sla de pagina op als .html en importeer dat bestand.'
        ],
        'Overnemen voor eigen gebruik in je keuken is iets anders dan andermans tekst en foto opnieuw publiceren. Dat laatste doe je niet zonder toestemming.'
      ],
      [
        'En met Mealie, Paprika of een andere app?',
        'Veel mensen zoeken hoe je een PDF in Mealie krijgt. Een link plakken zit erin. Een foto kan ook, maar dan moet je er [zelf een AI-dienst aan koppelen](' +
          MEALIE_IMG +
          '). Een PDF rechtstreeks inlezen vonden we niet terug; in de [discussie van Mealie](' +
          MEALIE_PDF +
          ') is het advies om de pagina’s eerst als afbeelding op te slaan. (Nagezocht in december 2026.)\n\nWil je juist weg uit een andere app? Maak daar een export. Savour leest onder meer die van Mealie, Paprika, Tandoor en Recipe Keeper. Zie [overstappen van Paprika](@post:en/blog/paprika-alternative).'
      ],
      [
        'Na het importeren: twee minuten nakijken',
        'Een recept dat bijna klopt, is gevaarlijker dan een recept dat ontbreekt.',
        {
          check: [
            'Kloppen alle hoeveelheden en eenheden?',
            'Staat de opbrengst erbij? Zonder opbrengst kun je niet omrekenen',
            'Staan ingrediënten en stappen op de goede plek?',
            'Is er niets weggevallen onderaan de pagina?'
          ]
        },
        'Alles over het inlezen van hele mappen staat bij [recepten digitaliseren](@feature:digitise). Geen tijd? Onze [import service](@service) doet het voor je.'
      ],
      [
        'Veelgestelde vragen',
        'Kort antwoord, om snel op te zoeken.',
        {
          faq: [
            [
              'Kan ik een PDF met veel recepten in één keer importeren?',
              'Ja. Savour splitst een PDF met tekst zelf in losse recepten. Je ziet ze allemaal in één overzicht voordat er iets wordt opgeslagen.'
            ],
            [
              'Is een recept van een foto importeren gratis?',
              'In Savour hoort dat bij Pro, omdat AI de foto leest. Nieuwe accounts krijgen 7 dagen Pro gratis, met 15 AI-imports. PDF met tekst, Word, Excel en links zijn gratis.'
            ],
            [
              'Raak ik mijn originele bestand kwijt?',
              'Nee. Importeren verandert niets aan je eigen bestand, en Savour laat eerst zien wat er is gelezen.'
            ]
          ]
        }
      ]
    ],
    outro: 'Heb je een PDF bij de hand? Maak gratis een account en kijk wat de lezer ervan maakt.'
  },
  en: {
    slug: 'en/blog/import-recipes-from-pdf-photo-url',
    title: 'Import recipes from a PDF, photo or URL: what works',
    desc: 'Get a recipe out of a PDF, a photo or a web page without retyping. What works straight away, what doesn’t (also in Mealie) and how to avoid wrong amounts.',
    h1: 'Import recipes from a PDF, photo or URL without retyping',
    lead: 'One PDF lands in your recipe app perfectly in ten seconds, the next one turns to nonsense. That is rarely your fault. Here is what decides whether it works, and how to get the difficult ones in anyway.',
    brief: [
      'Can you select the text in the PDF? Then an app can read it directly. If not, it is a picture.',
      'From a website, the link is quickest; if that fails, paste the text.',
      'Check the numbers after every import: a 1 and a 7 are easily mixed up.'
    ],
    sections: [
      [
        'What do you have, and what works?',
        'Find your source and you know where you stand.',
        {
          head: ['Your source', 'Best way', 'In Savour'],
          rows: [
            ['PDF with text', 'Read the file directly', 'Free'],
            ['Scanned PDF', 'Have AI read it', 'Savour Pro'],
            ['Photo or handwriting', 'Have AI read it', 'Savour Pro'],
            ['Link to a recipe', 'Paste the link', 'Free'],
            ['Word or Excel', 'Read the file directly', 'Free'],
            ['Another recipe app', 'Use its export file', 'Free']
          ],
          note: 'Free accounts keep up to 100 recipes. Savour Pro is unlimited, with up to 150 AI imports a month.'
        }
      ],
      [
        'Getting a recipe out of a PDF',
        'Start with the selection test: open the PDF and try to select one line of text. If that works, there is real text inside and an app can read it. If not, it is a photo dressed up as a PDF.',
        {
          steps: [
            ['Choose the file', 'A PDF with hundreds of recipes is fine too, all at once.'],
            ['Let it split', 'The Savour reader finds where each recipe starts and ends.'],
            ['Watch out for two columns', 'Lines can end up in a different order. Check those recipes twice.'],
            ['Save', 'Only once you have seen it.']
          ]
        },
        'Do you still have the Word file the PDF came from? Use that one, because less can shift. See [from Word to recipe book](@post:en/blog/from-word-to-recipe-book).'
      ],
      [
        'Importing a recipe from a photo',
        'Handwriting, a stain or a page from an old notebook: AI reads it surprisingly well, as long as the photo is good.',
        {
          check: [
            'Lay the page flat, in daylight',
            'One recipe per photo, with all corners visible',
            'No shadow from your phone, no flash on glossy paper',
            'Does it continue on the back? Photograph that straight after',
            'iPhone: set Camera → Formats to "Most Compatible" to get .jpg instead of HEIC'
          ]
        },
        {
          tip: [
            'Check the numbers first',
            'You spot a wrong word at once. You only notice a 3 that became an 8 when the cake collapses. Savour flags what it can’t read properly and never fills in a quantity by itself.'
          ]
        }
      ],
      [
        'Importing a recipe from a URL',
        'Many recipe sites also store the recipe in a fixed, invisible form on the page. An app can pull the title, ingredients and steps from it, without the ads and the life story. Paste the link under Web page in Savour and you have the recipe.\n\nIf it doesn’t work, this is usually why:',
        [
          'The page is behind a login or paywall. Copy the text and paste that.',
          'The recipe is in a video or only in an image. Take a photo of it.',
          'The site blocks automated visits. Save the page as .html and import that file.'
        ],
        'Saving a recipe for use in your own kitchen is not the same as republishing someone else’s text and photos. Don’t do the latter without permission.'
      ],
      [
        'Can Mealie import a PDF? And what about Paprika?',
        'Many people search for a way to get a PDF into Mealie. Pasting a URL is built in. A photo works too, but you have to [connect an AI service yourself](' +
          MEALIE_IMG +
          '). We found no direct PDF import; the advice in [Mealie’s own discussion](' +
          MEALIE_PDF +
          ') is to save the pages as images first. (Checked in December 2026.)\n\nWant to leave another app? Make an export there. Savour reads exports from Mealie, Paprika, Tandoor, Recipe Keeper and others. See [switching from Paprika](@post:en/blog/paprika-alternative).'
      ],
      [
        'After importing: two minutes of checking',
        'A recipe that is almost right is more dangerous than one that is missing.',
        {
          check: [
            'Are all quantities and units right?',
            'Is the yield there? Without it you can’t scale',
            'Are ingredients and steps in the right place?',
            'Has nothing dropped off the bottom of the page?'
          ]
        },
        'Everything about importing whole folders is on [digitising recipes](@feature:digitise). No time? Our [import service](@service) does it for you.'
      ],
      [
        'Frequently asked questions',
        'Short answers, quick to look up.',
        {
          faq: [
            [
              'Can I import a PDF with many recipes at once?',
              'Yes. Savour splits a PDF with text into separate recipes. You see them all in one overview before anything is saved.'
            ],
            [
              'Is importing a recipe from a photo free?',
              'In Savour it is part of Pro, because AI reads the photo. New accounts get 7 days of Pro for free, with 15 AI imports. PDFs with text, Word, Excel and links are free.'
            ],
            [
              'Will I lose my original file?',
              'No. Importing changes nothing in your own file, and Savour shows you what it read first.'
            ]
          ]
        }
      ]
    ],
    outro: 'Got a PDF to hand? Create a free account and see what the reader makes of it.'
  },
  de: {
    slug: 'de/blog/rezepte-importieren-pdf-foto-url',
    title: 'Rezept aus Foto, PDF oder URL importieren: so klappt’s',
    desc: 'Rezepte aus Foto, PDF oder URL importieren, ohne abzutippen. Was sofort klappt, was nicht (auch bei Mealie) und wie du falsche Mengen vermeidest.',
    h1: 'Rezepte aus Foto, PDF oder URL importieren, ohne abzutippen',
    lead: 'Das eine PDF steht in zehn Sekunden richtig in der Rezept-App, das nächste ergibt nur Zeichensalat. Das liegt selten an dir. Hier steht, wovon es abhängt und wie du auch schwierige Rezepte hineinbekommst.',
    brief: [
      'Lässt sich der Text im PDF markieren? Dann liest eine App ihn direkt. Wenn nicht, ist es ein Bild.',
      'Von einer Website ist der Link am schnellsten; klappt das nicht, füg den Text ein.',
      'Prüfe nach jedem Import die Zahlen: Eine 1 und eine 7 sind schnell verwechselt.'
    ],
    sections: [
      [
        'Was hast du, und was klappt?',
        'Such deine Quelle, dann weißt du sofort Bescheid.',
        {
          head: ['Deine Quelle', 'Bester Weg', 'In Savour'],
          rows: [
            ['PDF mit Text', 'Datei direkt einlesen', 'Kostenlos'],
            ['Gescanntes PDF', 'Von KI lesen lassen', 'Savour Pro'],
            ['Foto oder Handschrift', 'Von KI lesen lassen', 'Savour Pro'],
            ['Link zu einem Rezept', 'Link einfügen', 'Kostenlos'],
            ['Word oder Excel', 'Datei direkt einlesen', 'Kostenlos'],
            ['Andere Rezept-App', 'Exportdatei verwenden', 'Kostenlos']
          ],
          note: 'Kostenlos speicherst du bis zu 100 Rezepte. Mit Savour Pro unbegrenzt, mit bis zu 150 KI-Importen im Monat.'
        }
      ],
      [
        'Rezept aus einem PDF übernehmen',
        'Mach zuerst den Markiertest: Öffne das PDF und versuch, eine Zeile zu markieren. Klappt das, steckt echter Text darin und eine App kann ihn lesen. Klappt es nicht, ist es ein Foto im PDF-Mantel.',
        {
          steps: [
            ['Datei auswählen', 'Auch ein PDF mit Hunderten Rezepten geht auf einmal.'],
            ['Trennen lassen', 'Der Savour-Leser findet, wo ein Rezept anfängt und aufhört.'],
            [
              'Vorsicht bei zwei Spalten',
              'Dort kann die Reihenfolge der Zeilen verrutschen. Diese Rezepte genau prüfen.'
            ],
            ['Speichern', 'Erst, wenn du es gesehen hast.']
          ]
        },
        'Hast du noch die Word-Datei, aus der das PDF stammt? Nimm die, da verrutscht weniger. Siehe [von Word zum Rezeptbuch](@post:en/blog/from-word-to-recipe-book).'
      ],
      [
        'Rezept von einem Foto importieren',
        'Handschrift, ein Fleck oder eine Seite aus einem alten Heft: KI liest das erstaunlich gut, wenn das Foto stimmt.',
        {
          check: [
            'Blatt flach hinlegen, bei Tageslicht',
            'Ein Rezept pro Foto, alle Ecken im Bild',
            'Kein Schatten vom Handy, kein Blitz auf glänzendem Papier',
            'Geht es auf der Rückseite weiter? Direkt danach fotografieren',
            'iPhone: Kamera → Formate auf „Maximale Kompatibilität“, dann entsteht .jpg statt HEIC'
          ]
        },
        {
          tip: [
            'Zuerst die Zahlen prüfen',
            'Ein falsches Wort siehst du sofort. Eine 3, die zur 8 wurde, bemerkst du erst, wenn der Kuchen zusammenfällt. Savour markiert, was schlecht lesbar ist, und trägt nie selbst eine Menge ein.'
          ]
        }
      ],
      [
        'Rezept per URL importieren',
        'Viele Rezeptseiten legen das Rezept auch in einer festen, unsichtbaren Form ab. Eine App holt daraus Titel, Zutaten und Schritte, ohne Werbung und Lebensgeschichte. Füg den Link in Savour unter Webseite ein, und das Rezept ist da.\n\nKlappt es nicht, liegt es meist daran:',
        [
          'Die Seite liegt hinter einem Login oder einer Bezahlschranke. Kopier den Text und füg ihn ein.',
          'Das Rezept steckt in einem Video oder nur in einem Bild. Mach ein Foto davon.',
          'Die Seite sperrt automatische Zugriffe. Speichere sie als .html und importiere diese Datei.'
        ],
        'Ein Rezept für die eigene Küche zu speichern ist etwas anderes, als fremde Texte und Fotos neu zu veröffentlichen. Das machst du nicht ohne Erlaubnis.'
      ],
      [
        'Mealie, Paprika und andere Apps',
        'Viele suchen einen Weg, ein PDF in Mealie zu importieren. Eine URL einzufügen ist eingebaut. Ein Foto geht auch, dafür musst du aber [selbst einen KI-Dienst anbinden](' +
          MEALIE_IMG +
          '). Einen direkten PDF-Import haben wir nicht gefunden; in der [Diskussion von Mealie](' +
          MEALIE_PDF +
          ') wird geraten, die Seiten erst als Bild zu speichern. (Geprüft im Dezember 2026.)\n\nDu willst aus einer anderen App wechseln? Mach dort einen Export. Savour liest unter anderem Exporte aus Mealie, Paprika, Tandoor und Recipe Keeper. Siehe [Alternative zu Paprika](@post:en/blog/paprika-alternative).'
      ],
      [
        'Nach dem Import: zwei Minuten prüfen',
        'Ein Rezept, das fast stimmt, ist gefährlicher als eines, das fehlt.',
        {
          check: [
            'Stimmen alle Mengen und Einheiten?',
            'Steht die Ausbeute dabei? Ohne sie kannst du nicht umrechnen',
            'Stehen Zutaten und Schritte an der richtigen Stelle?',
            'Fehlt unten auf der Seite nichts?'
          ]
        },
        'Alles zum Einlesen ganzer Ordner steht unter [Rezepte digitalisieren](@feature:digitise). Keine Zeit? Unser [Import-Service](@service) übernimmt das.'
      ],
      [
        'Häufige Fragen',
        'Kurze Antworten zum schnellen Nachschlagen.',
        {
          faq: [
            [
              'Kann ich ein PDF mit vielen Rezepten auf einmal importieren?',
              'Ja. Savour trennt ein PDF mit Text selbst in einzelne Rezepte. Du siehst alle in einer Übersicht, bevor etwas gespeichert wird.'
            ],
            [
              'Ist der Import von einem Foto kostenlos?',
              'In Savour gehört er zu Pro, weil eine KI das Foto liest. Neue Konten bekommen 7 Tage Pro kostenlos, mit 15 KI-Importen. PDF mit Text, Word, Excel und Links sind kostenlos.'
            ],
            [
              'Verliere ich meine Originaldatei?',
              'Nein. Der Import ändert nichts an deiner Datei, und Savour zeigt dir zuerst, was gelesen wurde.'
            ]
          ]
        }
      ]
    ],
    outro: 'Hast du ein PDF zur Hand? Leg ein kostenloses Konto an und schau, was der Leser daraus macht.'
  },
  es: {
    slug: 'es/blog/importar-recetas-pdf-foto-enlace',
    title: 'Importar recetas desde un PDF, una foto o un enlace',
    desc: 'Pasa una receta de un PDF, una foto o una web a tu recetario sin teclear. Qué funciona al momento, qué no, y cómo evitar cantidades equivocadas.',
    h1: 'Importar recetas desde un PDF, una foto o un enlace sin teclear',
    lead: 'Un PDF queda perfecto en tu app en diez segundos y el siguiente sale ilegible. Pocas veces es culpa tuya. Aquí ves de qué depende y cómo meter también las recetas difíciles.',
    brief: [
      '¿Puedes seleccionar el texto del PDF? Entonces una app lo lee directamente. Si no, es una imagen.',
      'Desde una web, lo más rápido es el enlace; si falla, pega el texto.',
      'Revisa los números después de cada importación: un 1 y un 7 se confunden enseguida.'
    ],
    sections: [
      [
        '¿Qué tienes y qué funciona?',
        'Busca tu fuente y sabrás a qué atenerte.',
        {
          head: ['Tu fuente', 'La mejor forma', 'En Savour'],
          rows: [
            ['PDF con texto', 'Leer el archivo directamente', 'Gratis'],
            ['PDF escaneado', 'Que lo lea la IA', 'Savour Pro'],
            ['Foto o letra a mano', 'Que lo lea la IA', 'Savour Pro'],
            ['Enlace a una receta', 'Pegar el enlace', 'Gratis'],
            ['Word o Excel', 'Leer el archivo directamente', 'Gratis'],
            ['Otra app de recetas', 'Usar su archivo exportado', 'Gratis']
          ],
          note: 'Gratis guardas hasta 100 recetas. Con Savour Pro, sin límite y con hasta 150 importaciones con IA al mes.'
        }
      ],
      [
        'Sacar una receta de un PDF',
        'Empieza con la prueba de selección: abre el PDF e intenta seleccionar una línea. Si puedes, contiene texto de verdad y una app lo puede leer. Si no, es una foto disfrazada de PDF.',
        {
          steps: [
            ['Elige el archivo', 'También un PDF con cientos de recetas, de una vez.'],
            ['Deja que lo separe', 'El lector de Savour encuentra dónde empieza y acaba cada receta.'],
            ['Cuidado con las dos columnas', 'El orden de las líneas puede cambiar. Revisa bien esas recetas.'],
            ['Guarda', 'Solo cuando la hayas visto.']
          ]
        },
        '¿Aún tienes el Word del que salió el PDF? Usa ese: se descoloca menos. Mira [de Word a recetario](@post:en/blog/from-word-to-recipe-book).'
      ],
      [
        'Importar una receta desde una foto',
        'Letra a mano, una mancha o la página de un cuaderno viejo: la IA lo lee sorprendentemente bien si la foto es buena.',
        {
          check: [
            'Pon la hoja plana, con luz natural',
            'Una receta por foto, con todas las esquinas visibles',
            'Sin la sombra del móvil ni flash sobre papel brillante',
            '¿Sigue por detrás? Haz la foto justo después',
            'iPhone: en Cámara → Formatos elige "El más compatible" para obtener .jpg en lugar de HEIC'
          ]
        },
        {
          tip: [
            'Revisa primero los números',
            'Una palabra mal leída se ve enseguida. Un 3 convertido en 8 solo se nota cuando el bizcocho se hunde. Savour marca lo que no lee bien y nunca inventa una cantidad.'
          ]
        }
      ],
      [
        'Importar una receta con un enlace',
        'Muchas webs de recetas guardan también la receta en un formato fijo e invisible. Una app saca de ahí el título, los ingredientes y los pasos, sin anuncios ni la historia de la abuela. Pega el enlace en Savour, en Página web, y ya la tienes.\n\nSi no funciona, suele ser por esto:',
        [
          'La página pide iniciar sesión o pagar. Copia el texto y pégalo.',
          'La receta está en un vídeo o solo en una imagen. Hazle una foto.',
          'La web bloquea las visitas automáticas. Guarda la página como .html e importa ese archivo.'
        ],
        'Guardar una receta para tu cocina no es lo mismo que volver a publicar el texto y las fotos de otro. Eso no se hace sin permiso.'
      ],
      [
        '¿Y con Mealie, Paprika u otra app?',
        'Mucha gente busca cómo meter un PDF en Mealie. Pegar un enlace viene incluido. Una foto también se puede, pero tienes que [conectar tú un servicio de IA](' +
          MEALIE_IMG +
          '). No encontramos una importación directa de PDF; en el [foro de Mealie](' +
          MEALIE_PDF +
          ') aconsejan guardar antes las páginas como imagen. (Comprobado en diciembre de 2026.)\n\n¿Quieres dejar otra app? Haz una exportación. Savour lee las de Mealie, Paprika, Tandoor y Recipe Keeper, entre otras. Mira [alternativa a Paprika](@post:en/blog/paprika-alternative).'
      ],
      [
        'Después de importar: dos minutos de revisión',
        'Una receta casi correcta es más peligrosa que una que falta.',
        {
          check: [
            '¿Son correctas todas las cantidades y unidades?',
            '¿Está el rendimiento? Sin él no puedes escalar',
            '¿Están los ingredientes y los pasos en su sitio?',
            '¿No se ha perdido nada al final de la página?'
          ]
        },
        'Todo sobre importar carpetas enteras está en [digitalizar recetas](@feature:digitise). ¿Sin tiempo? Lo hace nuestro [servicio de importación](@service).'
      ],
      [
        'Preguntas frecuentes',
        'Respuestas cortas para consultar rápido.',
        {
          faq: [
            [
              '¿Puedo importar de una vez un PDF con muchas recetas?',
              'Sí. Savour separa un PDF con texto en recetas sueltas. Las ves todas en un resumen antes de guardar nada.'
            ],
            [
              '¿Es gratis importar una receta desde una foto?',
              'En Savour forma parte de Pro, porque la foto la lee la IA. Las cuentas nuevas tienen 7 días de Pro gratis, con 15 importaciones con IA. PDF con texto, Word, Excel y enlaces son gratis.'
            ],
            [
              '¿Pierdo mi archivo original?',
              'No. Importar no cambia nada en tu archivo, y Savour te enseña primero lo que ha leído.'
            ]
          ]
        }
      ]
    ],
    outro: '¿Tienes un PDF a mano? Crea una cuenta gratis y mira qué hace el lector con él.'
  },
  fr: {
    slug: 'fr/blog/importer-recettes-pdf-photo-lien',
    title: 'Importer une recette depuis un PDF, une photo, un lien',
    desc: 'Récupère une recette d’un PDF, d’une photo ou d’un site sans la retaper. Ce qui marche tout de suite, ce qui coince et comment éviter les erreurs de quantité.',
    h1: 'Importer des recettes depuis un PDF, une photo ou un lien',
    lead: 'Un PDF arrive parfaitement dans ton appli en dix secondes, le suivant devient illisible. C’est rarement ta faute. Voici de quoi cela dépend, et comment faire entrer aussi les recettes difficiles.',
    brief: [
      'Peux-tu sélectionner le texte du PDF ? Alors une appli le lit directement. Sinon, c’est une image.',
      'Depuis un site, le lien est le plus rapide ; si cela échoue, colle le texte.',
      'Vérifie les chiffres après chaque import : un 1 et un 7 se confondent vite.'
    ],
    sections: [
      [
        'Qu’as-tu, et qu’est-ce qui marche ?',
        'Trouve ta source et tu sais à quoi t’attendre.',
        {
          head: ['Ta source', 'La meilleure façon', 'Dans Savour'],
          rows: [
            ['PDF avec du texte', 'Lire le fichier directement', 'Gratuit'],
            ['PDF scanné', 'Le faire lire par l’IA', 'Savour Pro'],
            ['Photo ou écriture à la main', 'La faire lire par l’IA', 'Savour Pro'],
            ['Lien vers une recette', 'Coller le lien', 'Gratuit'],
            ['Word ou Excel', 'Lire le fichier directement', 'Gratuit'],
            ['Autre appli de recettes', 'Utiliser son fichier d’export', 'Gratuit']
          ],
          note: 'Gratuitement, tu gardes jusqu’à 100 recettes. Avec Savour Pro, c’est illimité, avec jusqu’à 150 imports par IA par mois.'
        }
      ],
      [
        'Récupérer une recette d’un PDF',
        'Commence par le test de sélection : ouvre le PDF et essaie de sélectionner une ligne. Si cela marche, il contient du vrai texte qu’une appli peut lire. Sinon, c’est une photo déguisée en PDF.',
        {
          steps: [
            ['Choisis le fichier', 'Un PDF de plusieurs centaines de recettes passe aussi en une fois.'],
            ['Laisse séparer', 'Le lecteur Savour trouve où chaque recette commence et finit.'],
            ['Attention aux deux colonnes', 'L’ordre des lignes peut changer. Relis bien ces recettes.'],
            ['Enregistre', 'Seulement après l’avoir vue.']
          ]
        },
        'Tu as encore le fichier Word d’origine ? Prends-le : il y a moins de risques de décalage. Voir [de Word au livre de recettes](@post:en/blog/from-word-to-recipe-book).'
      ],
      [
        'Importer une recette depuis une photo',
        'Écriture à la main, tache ou page d’un vieux cahier : l’IA lit étonnamment bien, si la photo est bonne.',
        {
          check: [
            'Pose la feuille à plat, à la lumière du jour',
            'Une recette par photo, avec tous les coins visibles',
            'Pas d’ombre du téléphone, pas de flash sur du papier brillant',
            'La suite est au dos ? Photographie-la juste après',
            'iPhone : dans Appareil photo → Formats, choisis « Le plus compatible » pour obtenir du .jpg au lieu du HEIC'
          ]
        },
        {
          tip: [
            'Vérifie d’abord les chiffres',
            'Un mot faux se voit tout de suite. Un 3 devenu 8 ne se remarque que lorsque le gâteau retombe. Savour signale ce qui est mal lisible et n’ajoute jamais une quantité de lui-même.'
          ]
        }
      ],
      [
        'Importer une recette avec un lien',
        'Beaucoup de sites enregistrent aussi la recette sous une forme fixe et invisible. Une appli en tire le titre, les ingrédients et les étapes, sans publicité ni récit de vacances. Colle le lien dans Savour, sous Page web, et la recette est là.\n\nSi cela ne marche pas, voici souvent pourquoi :',
        [
          'La page demande une connexion ou un abonnement. Copie le texte et colle-le.',
          'La recette est dans une vidéo ou seulement en image. Prends-la en photo.',
          'Le site bloque les visites automatiques. Enregistre la page en .html et importe ce fichier.'
        ],
        'Garder une recette pour ta cuisine n’est pas la même chose que republier le texte et les photos de quelqu’un d’autre. Cela ne se fait pas sans autorisation.'
      ],
      [
        'Et avec Mealie, Paprika ou une autre appli ?',
        'Beaucoup cherchent à importer un PDF dans Mealie. Coller un lien est prévu. Une photo marche aussi, mais il faut [relier soi-même un service d’IA](' +
          MEALIE_IMG +
          '). Nous n’avons pas trouvé d’import direct de PDF ; dans la [discussion de Mealie](' +
          MEALIE_PDF +
          '), on conseille d’enregistrer d’abord les pages en images. (Vérifié en décembre 2026.)\n\nTu veux quitter une autre appli ? Fais-y un export. Savour lit entre autres ceux de Mealie, Paprika, Tandoor et Recipe Keeper. Voir [alternative à Paprika](@post:en/blog/paprika-alternative).'
      ],
      [
        'Après l’import : deux minutes de vérification',
        'Une recette presque juste est plus dangereuse qu’une recette absente.',
        {
          check: [
            'Toutes les quantités et unités sont-elles justes ?',
            'Le rendement est-il indiqué ? Sans lui, impossible de convertir',
            'Ingrédients et étapes sont-ils au bon endroit ?',
            'Rien n’a disparu en bas de page ?'
          ]
        },
        'Tout sur l’import de dossiers entiers est dans [numériser ses recettes](@feature:digitise). Pas le temps ? Notre [service d’import](@service) s’en charge.'
      ],
      [
        'Questions fréquentes',
        'Des réponses courtes, faciles à retrouver.',
        {
          faq: [
            [
              'Puis-je importer en une fois un PDF avec beaucoup de recettes ?',
              'Oui. Savour sépare un PDF avec du texte en recettes distinctes. Tu les vois toutes dans un aperçu avant d’enregistrer.'
            ],
            [
              'L’import depuis une photo est-il gratuit ?',
              'Dans Savour, il fait partie de Pro, car l’IA lit la photo. Les nouveaux comptes ont 7 jours de Pro gratuits, avec 15 imports par IA. Les PDF avec du texte, Word, Excel et les liens sont gratuits.'
            ],
            [
              'Est-ce que je perds mon fichier d’origine ?',
              'Non. L’import ne change rien à ton fichier, et Savour te montre d’abord ce qu’il a lu.'
            ]
          ]
        }
      ]
    ],
    outro: 'Un PDF sous la main ? Crée un compte gratuit et regarde ce que le lecteur en fait.'
  }
};
