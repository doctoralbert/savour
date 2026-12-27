// Uitbreiding van de functiepagina's, groep 3 (27 december 2026): werkvloer-accounts, recepten digitaliseren en de
// import service, in vijf talen. Zelfde opbouw en regels als tools/site-verdieping-groep1.mjs. Bestandssoorten volgen
// IMPORT_SOURCES in js/features/import.js; nieuw formaat in de app? Zet het hier ook bij.
export const GROEP3 = {
  digitise: {
    nl: {
      kop: {
        title: 'Recepten digitaliseren: Word, Excel, PDF en foto',
        desc: 'Recepten digitaliseren zonder overtypen: kies Word, Excel, PDF of een hele map in één keer. Handgeschreven kladjes leest de AI. Niets wordt verzonnen.'
      },
      faq: [
        [
          'Kan ik een hele map in één keer digitaliseren?',
          'Ja. Kies de map op je computer en Savour leest alle bestanden erin. Daarna kijk je alles na in één overzicht.'
        ],
        [
          'Kan ik recepten uit Excel overzetten?',
          'Ja, je kiest het .xlsx-bestand rechtstreeks. Elk tabblad wordt een categorie. Een csv-bestand kan ook.'
        ]
      ],
      sections: [
        [
          'Welke bestanden kun je digitaliseren?',
          'Je hoeft niets om te zetten voordat je begint. Dit leest Savour zo uit je map.',
          {
            head: ['Wat je hebt', 'Bestandssoort', 'Wat je nodig hebt'],
            rows: [
              ['Word-document', '.doc, .docx', 'Gratis'],
              ['Excel-lijst', '.xlsx, .csv', 'Gratis'],
              ['PDF met tekst', '.pdf', 'Gratis'],
              ['Tekst en notities', '.txt, .md, .rtf, .odt, .html', 'Gratis'],
              ['Foto of handschrift', '.jpg, .png, .webp', 'Savour Pro (AI)'],
              ['Andere recepten-app', 'Het exportbestand van die app', 'Gratis']
            ],
            note: 'Gratis bewaar je tot 100 recepten; met Savour Pro onbeperkt.'
          },
          'Stap je over van Paprika? Lees dan [een alternatief voor Paprika](@post:en/blog/paprika-alternative). Alles over Word staat in [van Word naar receptenboek](@post:en/blog/from-word-to-recipe-book).'
        ],
        [
          'Voorbeeld: van rommelige regel naar net recept',
          'Koks schrijven zoals ze praten. De lezer zet dat in dezelfde vorm, zonder een woord te veranderen dat ertoe doet.',
          {
            head: ['Wat er stond', 'Wat Savour ervan maakt'],
            rows: [
              ['Boter 250 g', '250 g boter, zodat omrekenen werkt'],
              ['3. Week de gelatine', 'Een stap, zonder dubbel nummer'],
              ['Deeg: / Vulling:', 'Twee onderdelen in één recept'],
              ['Een hoeveelheid die niet te lezen is', 'Gemarkeerd; jij vult hem in']
            ]
          },
          'Waarom we daar zo streng op zijn, lees je in [waarom AI nooit recepten mag verzinnen](@post:en/blog/ai-should-never-invent-recipes).'
        ],
        [
          'Zo pak je een oude receptenmap aan',
          'Digitaliseren mislukt meestal omdat iemand alles in één weekend perfect wil hebben. Dit gaat beter.',
          {
            steps: [
              ['Begin met de computer', 'Word, Excel en PDF gaan het snelst en zijn gratis.'],
              [
                'Dan de recepten die je elke week maakt',
                'Ook als ze alleen op een kladje staan. Daar heeft je team het meeste aan.'
              ],
              [
                'Kijk na wat gemarkeerd is',
                'De rest lees je snel door; je hoeft niet elk recept woord voor woord te controleren.'
              ],
              ['Zet ze in mappen', 'Per partie of per menu: [recepten organiseren](@feature:organise).'],
              ['De oude schriften als laatste', 'Een schrift per week is genoeg.']
            ]
          }
        ],
        [
          'Zo maak je een foto die goed te lezen is',
          'Hoe beter de foto, hoe minder je hoeft na te kijken.',
          {
            check: [
              'Leg het blad plat, bij daglicht of onder een heldere lamp.',
              'Eén bladzijde per foto, met alle vier de hoeken in beeld.',
              'Let op je eigen schaduw en op glans van plastic hoesjes.',
              'Loopt het recept door op de volgende bladzijde? Fotografeer die er meteen achteraan.'
            ]
          },
          'Meer tips staan in [oude kladjes digitaliseren](@post:en/blog/digitise-old-recipe-notes). Heb je er de tijd niet voor? Dan [laden wij je recepten voor je in](@service).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Digitise recipes: from Word, Excel, PDF and photos',
        desc: 'Digitise recipes without retyping: choose Word, Excel, PDF or a whole folder at once. The AI reads handwritten notes. Nothing is ever made up.'
      },
      faq: [
        [
          'Can I digitise a whole folder at once?',
          'Yes. Choose the folder on your computer and Savour reads every file in it. Then you check everything in one overview.'
        ],
        [
          'Can I import recipes from Excel?',
          'Yes, you choose the .xlsx file directly. Every sheet becomes a category. A csv file works too.'
        ]
      ],
      sections: [
        [
          'Which files can you digitise?',
          'You do not have to convert anything first. This is what Savour reads straight from your folder.',
          {
            head: ['What you have', 'File type', 'What you need'],
            rows: [
              ['Word document', '.doc, .docx', 'Free'],
              ['Excel list', '.xlsx, .csv', 'Free'],
              ['PDF with text', '.pdf', 'Free'],
              ['Text and notes', '.txt, .md, .rtf, .odt, .html', 'Free'],
              ['Photo or handwriting', '.jpg, .png, .webp', 'Savour Pro (AI)'],
              ['Another recipe app', 'That app’s export file', 'Free']
            ],
            note: 'The free plan stores up to 100 recipes; Savour Pro has no limit.'
          },
          'Moving from Paprika? Read [an alternative to Paprika](@post:en/blog/paprika-alternative). Everything about Word is in [from Word to recipe book](@post:en/blog/from-word-to-recipe-book).'
        ],
        [
          'Example: from messy line to clean recipe',
          'Cooks write the way they talk. The reader puts that into one form, without changing a word that matters.',
          {
            head: ['What it said', 'What Savour makes of it'],
            rows: [
              ['Butter 250 g', '250 g butter, so scaling works'],
              ['3. Soak the gelatine', 'A step, without a double number'],
              ['Dough: / Filling:', 'Two parts in one recipe'],
              ['An amount nobody can read', 'Marked; you fill it in']
            ]
          },
          'Why we are so strict about this is in [why AI should never invent recipes](@post:en/blog/ai-should-never-invent-recipes).'
        ],
        [
          'How to tackle an old recipe folder',
          'Digitising usually fails because someone wants it all perfect in one weekend. This works better.',
          {
            steps: [
              ['Start with the computer', 'Word, Excel and PDF are the fastest, and free.'],
              [
                'Then the recipes you make every week',
                'Even if they only exist on a scrap of paper. Your team benefits most from those.'
              ],
              ['Check what is marked', 'Skim the rest; you do not have to check every recipe word for word.'],
              ['Put them in folders', 'By section or by menu: [organise recipes](@feature:organise).'],
              ['The old notebooks last', 'One notebook a week is enough.']
            ]
          }
        ],
        [
          'Taking a photo that reads well',
          'The better the photo, the less you have to check.',
          {
            check: [
              'Lay the page flat, in daylight or under a bright lamp.',
              'One page per photo, with all four corners in view.',
              'Watch your own shadow and the glare of plastic sleeves.',
              'Does the recipe continue on the next page? Photograph that one straight after.'
            ]
          },
          'More tips are in [digitising old recipe notes](@post:en/blog/digitise-old-recipe-notes). No time for it? [We load your recipes for you](@service).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Rezepte digitalisieren: Word, Excel, PDF und Foto',
        desc: 'Rezepte digitalisieren ohne Abtippen: Word, Excel, PDF oder einen ganzen Ordner auf einmal wählen. Handschrift liest die KI. Nichts wird erfunden.'
      },
      faq: [
        [
          'Kann ich einen ganzen Ordner auf einmal digitalisieren?',
          'Ja. Wähl den Ordner auf deinem Computer, und Savour liest alle Dateien darin. Danach prüfst du alles in einer Übersicht.'
        ],
        [
          'Kann ich Rezepte aus Excel übernehmen?',
          'Ja, du wählst die .xlsx-Datei direkt aus. Jedes Tabellenblatt wird eine Kategorie. Eine CSV-Datei geht auch.'
        ]
      ],
      sections: [
        [
          'Welche Dateien kannst du digitalisieren?',
          'Du musst vorher nichts umwandeln. Das liest Savour direkt aus deinem Ordner.',
          {
            head: ['Was du hast', 'Dateityp', 'Was du brauchst'],
            rows: [
              ['Word-Dokument', '.doc, .docx', 'Kostenlos'],
              ['Excel-Liste', '.xlsx, .csv', 'Kostenlos'],
              ['PDF mit Text', '.pdf', 'Kostenlos'],
              ['Text und Notizen', '.txt, .md, .rtf, .odt, .html', 'Kostenlos'],
              ['Foto oder Handschrift', '.jpg, .png, .webp', 'Savour Pro (KI)'],
              ['Andere Rezept-App', 'Die Exportdatei dieser App', 'Kostenlos']
            ],
            note: 'Kostenlos speicherst du bis 100 Rezepte, mit Savour Pro unbegrenzt.'
          },
          'Kommst du von Paprika? Lies [eine Alternative zu Paprika](@post:en/blog/paprika-alternative). Alles zu Word steht in [von Word zum Rezeptbuch](@post:en/blog/from-word-to-recipe-book).'
        ],
        [
          'Beispiel: von der wirren Zeile zum sauberen Rezept',
          'Köche schreiben, wie sie reden. Der Leser bringt das in eine Form, ohne ein Wort zu ändern, auf das es ankommt.',
          {
            head: ['Was dort stand', 'Was Savour daraus macht'],
            rows: [
              ['Butter 250 g', '250 g Butter, damit das Umrechnen klappt'],
              ['3. Gelatine einweichen', 'Ein Schritt, ohne doppelte Nummer'],
              ['Teig: / Füllung:', 'Zwei Teile in einem Rezept'],
              ['Eine Menge, die niemand lesen kann', 'Markiert; du trägst sie ein']
            ]
          },
          'Warum wir da so streng sind, steht in [warum KI nie Rezepte erfinden darf](@post:en/blog/ai-should-never-invent-recipes).'
        ],
        [
          'So gehst du einen alten Rezeptordner an',
          'Das Digitalisieren scheitert meist, weil jemand an einem Wochenende alles perfekt haben will. So geht es besser.',
          {
            steps: [
              ['Mit dem Computer anfangen', 'Word, Excel und PDF gehen am schnellsten und sind kostenlos.'],
              [
                'Dann die Rezepte jeder Woche',
                'Auch wenn sie nur auf einem Zettel stehen. Davon hat dein Team am meisten.'
              ],
              [
                'Prüfen, was markiert ist',
                'Den Rest überfliegst du; du musst nicht jedes Rezept Wort für Wort kontrollieren.'
              ],
              ['In Ordner legen', 'Nach Posten oder Menü: [Rezepte organisieren](@feature:organise).'],
              ['Die alten Hefte zuletzt', 'Ein Heft pro Woche reicht.']
            ]
          }
        ],
        [
          'So wird das Foto gut lesbar',
          'Je besser das Foto, desto weniger musst du nachsehen.',
          {
            check: [
              'Leg das Blatt flach hin, bei Tageslicht oder unter eine helle Lampe.',
              'Eine Seite pro Foto, alle vier Ecken im Bild.',
              'Achte auf deinen eigenen Schatten und auf spiegelnde Folien.',
              'Geht das Rezept auf der nächsten Seite weiter? Fotografier sie direkt danach.'
            ]
          },
          'Mehr Tipps stehen in [alte Rezeptnotizen digitalisieren](@post:en/blog/digitise-old-recipe-notes). Keine Zeit dafür? [Wir pflegen deine Rezepte für dich ein](@service).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Digitalizar recetas: Word, Excel, PDF y fotos',
        desc: 'Digitaliza tus recetas sin volver a teclear: elige Word, Excel, PDF o una carpeta entera. La IA lee las notas a mano. Nunca se inventa nada.'
      },
      faq: [
        [
          '¿Puedo digitalizar una carpeta entera de una vez?',
          'Sí. Elige la carpeta en tu ordenador y Savour lee todos los archivos. Después lo revisas todo en una sola pantalla.'
        ],
        [
          '¿Puedo pasar recetas desde Excel?',
          'Sí, eliges directamente el archivo .xlsx. Cada hoja se convierte en una categoría. También vale un archivo csv.'
        ]
      ],
      sections: [
        [
          '¿Qué archivos puedes digitalizar?',
          'No tienes que convertir nada antes de empezar. Esto es lo que Savour lee directamente de tu carpeta.',
          {
            head: ['Lo que tienes', 'Tipo de archivo', 'Lo que necesitas'],
            rows: [
              ['Documento de Word', '.doc, .docx', 'Gratis'],
              ['Lista de Excel', '.xlsx, .csv', 'Gratis'],
              ['PDF con texto', '.pdf', 'Gratis'],
              ['Texto y notas', '.txt, .md, .rtf, .odt, .html', 'Gratis'],
              ['Foto o texto a mano', '.jpg, .png, .webp', 'Savour Pro (IA)'],
              ['Otra app de recetas', 'El archivo exportado de esa app', 'Gratis']
            ],
            note: 'Gratis guardas hasta 100 recetas; con Savour Pro, sin límite.'
          },
          '¿Vienes de Paprika? Lee [una alternativa a Paprika](@post:en/blog/paprika-alternative). Todo sobre Word está en [de Word al recetario](@post:en/blog/from-word-to-recipe-book).'
        ],
        [
          'Ejemplo: de una línea confusa a una receta clara',
          'Los cocineros escriben como hablan. El lector lo pone todo en el mismo formato, sin cambiar ninguna palabra importante.',
          {
            head: ['Lo que ponía', 'Lo que hace Savour'],
            rows: [
              ['Mantequilla 250 g', '250 g de mantequilla, para poder escalar'],
              ['3. Hidratar la gelatina', 'Un paso, sin número repetido'],
              ['Masa: / Relleno:', 'Dos partes en una sola receta'],
              ['Una cantidad que no se lee', 'Marcada; la completas tú']
            ]
          },
          'Por qué somos tan estrictos lo explicamos en [por qué la IA no debe inventar recetas](@post:en/blog/ai-should-never-invent-recipes).'
        ],
        [
          'Cómo abordar una carpeta antigua',
          'Digitalizar suele fallar porque alguien lo quiere todo perfecto en un fin de semana. Así va mejor.',
          {
            steps: [
              ['Empieza por el ordenador', 'Word, Excel y PDF son lo más rápido, y es gratis.'],
              [
                'Después, las recetas de cada semana',
                'Aunque solo estén en un papel. Son las que más ayudan a tu equipo.'
              ],
              ['Revisa lo que está marcado', 'El resto lo lees por encima; no hace falta comprobar cada palabra.'],
              ['Ponlas en carpetas', 'Por partida o por carta: [organizar recetas](@feature:organise).'],
              ['Las libretas viejas, al final', 'Una libreta por semana es suficiente.']
            ]
          }
        ],
        [
          'Cómo hacer una foto que se lea bien',
          'Cuanto mejor es la foto, menos tienes que revisar.',
          {
            check: [
              'Pon la hoja plana, con luz natural o bajo una lámpara clara.',
              'Una página por foto, con las cuatro esquinas visibles.',
              'Cuidado con tu propia sombra y con el brillo de las fundas de plástico.',
              '¿La receta sigue en la página siguiente? Fotografíala justo después.'
            ]
          },
          'Más consejos en [digitalizar notas antiguas](@post:en/blog/digitise-old-recipe-notes). ¿No tienes tiempo? [Cargamos tus recetas por ti](@service).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Numériser ses recettes : Word, Excel, PDF et photo',
        desc: 'Numérise tes recettes sans les retaper : choisis Word, Excel, PDF ou un dossier entier. L’IA lit les notes manuscrites. Rien n’est jamais inventé.'
      },
      faq: [
        [
          'Puis-je numériser un dossier entier d’un coup ?',
          'Oui. Choisis le dossier sur ton ordinateur et Savour lit tous les fichiers. Ensuite, tu vérifies tout sur un seul écran.'
        ],
        [
          'Puis-je importer des recettes depuis Excel ?',
          'Oui, tu choisis directement le fichier .xlsx. Chaque feuille devient une catégorie. Un fichier csv fonctionne aussi.'
        ]
      ],
      sections: [
        [
          'Quels fichiers peux-tu numériser ?',
          'Rien à convertir avant de commencer. Voici ce que Savour lit directement dans ton dossier.',
          {
            head: ['Ce que tu as', 'Type de fichier', 'Ce qu’il te faut'],
            rows: [
              ['Document Word', '.doc, .docx', 'Gratuit'],
              ['Liste Excel', '.xlsx, .csv', 'Gratuit'],
              ['PDF avec du texte', '.pdf', 'Gratuit'],
              ['Texte et notes', '.txt, .md, .rtf, .odt, .html', 'Gratuit'],
              ['Photo ou écriture manuscrite', '.jpg, .png, .webp', 'Savour Pro (IA)'],
              ['Autre application de recettes', 'Le fichier d’export de cette application', 'Gratuit']
            ],
            note: 'Le compte gratuit garde jusqu’à 100 recettes ; Savour Pro n’a pas de limite.'
          },
          'Tu viens de Paprika ? Lis [une alternative à Paprika](@post:en/blog/paprika-alternative). Tout sur Word se trouve dans [de Word au livre de recettes](@post:en/blog/from-word-to-recipe-book).'
        ],
        [
          'Exemple : d’une ligne brouillonne à une recette nette',
          'Les cuisiniers écrivent comme ils parlent. Le lecteur met tout dans la même forme, sans changer un mot important.',
          {
            head: ['Ce qui était écrit', 'Ce que Savour en fait'],
            rows: [
              ['Beurre 250 g', '250 g de beurre, pour pouvoir convertir'],
              ['3. Ramollir la gélatine', 'Une étape, sans numéro en double'],
              ['Pâte : / Garniture :', 'Deux parties dans une seule recette'],
              ['Une quantité illisible', 'Signalée ; c’est toi qui la complètes']
            ]
          },
          'Pourquoi nous sommes si stricts : [l’IA ne doit jamais inventer de recettes](@post:en/blog/ai-should-never-invent-recipes).'
        ],
        [
          'Comment s’attaquer à un vieux dossier',
          'La numérisation échoue souvent parce qu’on veut tout parfait en un week-end. Voici ce qui marche mieux.',
          {
            steps: [
              ['Commence par l’ordinateur', 'Word, Excel et PDF sont les plus rapides, et c’est gratuit.'],
              [
                'Puis les recettes de chaque semaine',
                'Même si elles ne sont que sur un bout de papier. Ce sont les plus utiles à l’équipe.'
              ],
              ['Vérifie ce qui est signalé', 'Parcours le reste ; inutile de contrôler chaque mot.'],
              ['Range-les dans des dossiers', 'Par poste ou par carte : [organiser ses recettes](@feature:organise).'],
              ['Les vieux cahiers en dernier', 'Un cahier par semaine suffit.']
            ]
          }
        ],
        [
          'Prendre une photo bien lisible',
          'Plus la photo est bonne, moins tu as à vérifier.',
          {
            check: [
              'Pose la feuille à plat, à la lumière du jour ou sous une lampe claire.',
              'Une page par photo, avec les quatre coins visibles.',
              'Attention à ton ombre et aux reflets des pochettes en plastique.',
              'La recette continue page suivante ? Photographie-la juste après.'
            ]
          },
          'Plus de conseils dans [numériser de vieilles notes](@post:en/blog/digitise-old-recipe-notes). Pas le temps ? [On importe tes recettes pour toi](@service).'
        ]
      ]
    }
  },
  werkvloer: {
    nl: {
      kop: {
        title: 'Digitaal receptenboek voor personeel in je keuken',
        desc: 'Geef je medewerkers toegang tot de recepten van je zaak, ook zonder e-mailadres. Ze bekijken, rekenen om en printen, maar veranderen niets per ongeluk.'
      },
      faq: [
        [
          'Ziet mijn personeel de inkoopprijzen?',
          'Nee. Een werkvloer-account heeft geen kostprijs en geen menu’s in beeld. Je eigen inkoopprijzen ziet alleen jij.'
        ],
        [
          'Wat doe ik als iemand uit dienst gaat?',
          'Haal die persoon uit het keukenteam. De recepten blijven gewoon van de zaak.'
        ]
      ],
      sections: [
        [
          'Voor welke zaken is dit handig?',
          'Overal waar meer mensen met recepten werken dan er recepten bedenken.',
          {
            head: ['Zaak', 'Wat het personeel opent'],
            rows: [
              ['Bakkerij of patisserie', 'Het deeg van vandaag, in de batch die jullie draaien'],
              ['[IJssalon](@audience:ijs)', 'De basismix en de smaken in de vitrine'],
              ['[Cateraar](@audience:catering)', 'De recepten van dit event, ook voor uitzendkrachten'],
              ['Restaurant met seizoenskrachten', 'De recepten van hun partie'],
              ['Zaak met meer vestigingen', 'Overal hetzelfde recept']
            ]
          }
        ],
        [
          'Werkvloer-account of gewoon teamlid?',
          'Een kok die zelf recepten bewaart, is beter af met een eigen account. Voor wie alleen moet kunnen opzoeken, is het werkvloer-account rustiger.',
          {
            head: ['', 'Werkvloer', 'Kok in het team', 'Sous-chef'],
            rows: [
              ['Eigen receptenboek', 'Nee', 'Ja', 'Ja'],
              ['Inloggen zonder e-mailadres', 'Ja', 'Nee', 'Nee'],
              ['Recepten van de zaak lezen', 'Ja', 'Ja', 'Ja'],
              ['Omrekenen en printen', 'Ja', 'Ja', 'Ja'],
              ['Recepten van de zaak aanpassen', 'Nee', 'Nee', 'Ja, met Savour Pro']
            ]
          },
          'Alle rollen staan uitgelegd bij [recepten delen](@feature:share).'
        ],
        [
          'Zo stel je het in',
          'Reken op één rustig moment aan een tafel, niet tussen twee services door.',
          {
            steps: [
              ['Maak een keukenteam', 'Geef het de naam van je zaak.'],
              ['Zet de recepten klaar', 'Alleen wat op de vloer gemaakt wordt, met de versie die je hebt goedgekeurd.'],
              ['Kies categorieën en omrekenknoppen', 'Zoals jullie werken: per post, per vitrine, in jullie batches.'],
              ['Maak de accounts', 'Een inlognaam en een wachtwoord per medewerker.'],
              ['Kijk zelf mee', 'Met “Bekijk als medewerker” zie je precies wat zij zien.']
            ]
          }
        ],
        [
          'Nieuwe mensen sneller aan het werk',
          'Een nieuwe collega vraagt op de eerste dag twintig keer “hoeveel moest hierin?”. Met het recept op de telefoon is dat antwoord er al.',
          {
            check: [
              'Laat iemand op dag één zelf drie recepten opzoeken.',
              'Spreek af: eerst in Savour kijken, dan pas vragen.',
              'Zet een foto bij recepten waar het uiterlijk telt.',
              'Hoor je twee keer dezelfde vraag? Dan is het recept niet duidelijk genoeg.'
            ]
          },
          'Meer hierover in [een nieuwe kok inwerken](@post:en/blog/onboarding-new-cooks) en [standaardrecepturen](@post:en/blog/standardised-recipes).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Digital recipe book for kitchen staff, read-only',
        desc: 'Give your staff access to your recipes, even without an email address. They can view, scale and print, but never change anything by accident.'
      },
      faq: [
        [
          'Can my staff see purchase prices?',
          'No. A shop floor account does not show food cost or menus. Only you see your own purchase prices.'
        ],
        [
          'What do I do when someone leaves?',
          'Remove that person from the kitchen team. The recipes stay with the business.'
        ]
      ],
      sections: [
        [
          'Which businesses is this for?',
          'Anywhere more people work with recipes than write them.',
          {
            head: ['Business', 'What staff open'],
            rows: [
              ['Bakery or pastry shop', 'Today’s dough, in the batch you run'],
              ['[Ice cream shop](@audience:ijs)', 'The base mix and the flavours on display'],
              ['[Caterer](@audience:catering)', 'The recipes for this event, for temporary staff too'],
              ['Restaurant with seasonal staff', 'The recipes of their section'],
              ['Business with several sites', 'The same recipe everywhere']
            ]
          }
        ],
        [
          'Shop floor account or regular team member?',
          'A cook who keeps recipes of their own is better off with a regular account. For anyone who only needs to look things up, the shop floor account is calmer.',
          {
            head: ['', 'Shop floor', 'Cook in the team', 'Sous-chef'],
            rows: [
              ['Own recipe book', 'No', 'Yes', 'Yes'],
              ['Log in without email', 'Yes', 'No', 'No'],
              ['Read the house recipes', 'Yes', 'Yes', 'Yes'],
              ['Scale and print', 'Yes', 'Yes', 'Yes'],
              ['Edit the house recipes', 'No', 'No', 'Yes, with Savour Pro']
            ]
          },
          'All roles are explained under [sharing recipes](@feature:share).'
        ],
        [
          'How to set it up',
          'Do it at a quiet moment at a table, not between two services.',
          {
            steps: [
              ['Create a kitchen team', 'Give it the name of your business.'],
              ['Prepare the recipes', 'Only what is made on the floor, in the version you approved.'],
              ['Choose categories and scaling buttons', 'The way you work: by section, by display, in your batches.'],
              ['Create the accounts', 'A username and a password per person.'],
              ['Look for yourself', 'With “View as staff member” you see exactly what they see.']
            ]
          }
        ],
        [
          'Get new people working sooner',
          'On day one a new colleague asks “how much goes in here?” twenty times. With the recipe on their phone, the answer is already there.',
          {
            check: [
              'Have someone look up three recipes themselves on day one.',
              'Agree on it: check Savour first, then ask.',
              'Add a photo to recipes where looks matter.',
              'Hearing the same question twice? Then the recipe is not clear enough.'
            ]
          },
          'More in [onboarding new cooks](@post:en/blog/onboarding-new-cooks) and [standardised recipes](@post:en/blog/standardised-recipes).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Digitales Rezeptbuch für Küchenpersonal, nur lesen',
        desc: 'Gib deinem Personal Zugang zu den Rezepten deines Betriebs, auch ohne E-Mail. Sie lesen, rechnen um und drucken, ändern aber nichts aus Versehen.'
      },
      faq: [
        [
          'Sieht mein Personal die Einkaufspreise?',
          'Nein. Ein Mitarbeiterkonto zeigt weder Wareneinsatz noch Menüs. Deine eigenen Einkaufspreise siehst nur du.'
        ],
        [
          'Was mache ich, wenn jemand den Betrieb verlässt?',
          'Nimm die Person aus dem Küchenteam. Die Rezepte bleiben beim Betrieb.'
        ]
      ],
      sections: [
        [
          'Für welche Betriebe ist das praktisch?',
          'Überall, wo mehr Menschen mit Rezepten arbeiten, als welche zu schreiben.',
          {
            head: ['Betrieb', 'Was das Personal öffnet'],
            rows: [
              ['Bäckerei oder Konditorei', 'Den Teig von heute, in eurer Chargengröße'],
              ['[Eisdiele](@audience:ijs)', 'Die Grundmischung und die Sorten in der Vitrine'],
              ['[Caterer](@audience:catering)', 'Die Rezepte dieser Veranstaltung, auch für Aushilfen'],
              ['Restaurant mit Saisonkräften', 'Die Rezepte ihres Postens'],
              ['Betrieb mit mehreren Standorten', 'Überall dasselbe Rezept']
            ]
          }
        ],
        [
          'Mitarbeiterkonto oder normales Teammitglied?',
          'Wer eigene Rezepte sammelt, ist mit einem normalen Konto besser bedient. Wer nur nachschlagen muss, hat mit dem Mitarbeiterkonto mehr Ruhe.',
          {
            head: ['', 'Mitarbeiterkonto', 'Koch im Team', 'Sous-Chef'],
            rows: [
              ['Eigenes Rezeptbuch', 'Nein', 'Ja', 'Ja'],
              ['Anmelden ohne E-Mail', 'Ja', 'Nein', 'Nein'],
              ['Rezepte des Betriebs lesen', 'Ja', 'Ja', 'Ja'],
              ['Umrechnen und drucken', 'Ja', 'Ja', 'Ja'],
              ['Rezepte des Betriebs ändern', 'Nein', 'Nein', 'Ja, mit Savour Pro']
            ]
          },
          'Alle Rollen findest du unter [Rezepte teilen](@feature:share).'
        ],
        [
          'So richtest du es ein',
          'Nimm dir einen ruhigen Moment am Tisch, nicht zwischen zwei Services.',
          {
            steps: [
              ['Küchenteam anlegen', 'Gib ihm den Namen deines Betriebs.'],
              ['Rezepte bereitstellen', 'Nur, was dort gemacht wird, in der Version, die du freigegeben hast.'],
              [
                'Kategorien und Umrechnungsknöpfe wählen',
                'So, wie ihr arbeitet: nach Posten, nach Vitrine, in euren Chargen.'
              ],
              ['Konten anlegen', 'Ein Benutzername und ein Passwort pro Person.'],
              ['Selbst nachsehen', 'Mit „Als Mitarbeiter ansehen“ siehst du genau, was sie sehen.']
            ]
          }
        ],
        [
          'Neue Leute schneller einsatzbereit',
          'Am ersten Tag fragt eine neue Kraft zwanzigmal: „Wie viel kommt hier rein?“ Mit dem Rezept auf dem Handy ist die Antwort schon da.',
          {
            check: [
              'Lass neue Leute am ersten Tag selbst drei Rezepte heraussuchen.',
              'Vereinbart: erst in Savour nachsehen, dann fragen.',
              'Füg ein Foto hinzu, wenn das Aussehen zählt.',
              'Kommt dieselbe Frage zweimal? Dann ist das Rezept nicht klar genug.'
            ]
          },
          'Mehr dazu in [neue Köche einarbeiten](@post:en/blog/onboarding-new-cooks) und [Standardrezepturen](@post:en/blog/standardised-recipes).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Recetario digital para el personal de cocina',
        desc: 'Da a tu personal acceso a las recetas del negocio, también sin correo. Las consultan, escalan e imprimen, pero no cambian nada por error.'
      },
      faq: [
        [
          '¿Ve mi personal los precios de compra?',
          'No. Una cuenta de personal no muestra el escandallo ni las cartas. Tus precios de compra solo los ves tú.'
        ],
        [
          '¿Qué hago cuando alguien se va?',
          'Quita a esa persona del equipo de cocina. Las recetas se quedan en el negocio.'
        ]
      ],
      sections: [
        [
          '¿Para qué negocios es útil?',
          'Para cualquier sitio donde haya más gente trabajando con recetas que escribiéndolas.',
          {
            head: ['Negocio', 'Lo que abre el personal'],
            rows: [
              ['Panadería o pastelería', 'La masa de hoy, en la cantidad que hacéis'],
              ['[Heladería](@audience:ijs)', 'La mezcla base y los sabores de la vitrina'],
              ['[Catering](@audience:catering)', 'Las recetas de este evento, también para personal temporal'],
              ['Restaurante con personal de temporada', 'Las recetas de su partida'],
              ['Negocio con varios locales', 'La misma receta en todos']
            ]
          }
        ],
        [
          '¿Cuenta de personal o miembro del equipo?',
          'Quien guarda sus propias recetas está mejor con una cuenta normal. Para quien solo tiene que consultar, la cuenta de personal es más sencilla.',
          {
            head: ['', 'Cuenta de personal', 'Cocinero del equipo', 'Segundo de cocina'],
            rows: [
              ['Recetario propio', 'No', 'Sí', 'Sí'],
              ['Entrar sin correo', 'Sí', 'No', 'No'],
              ['Leer las recetas del negocio', 'Sí', 'Sí', 'Sí'],
              ['Escalar e imprimir', 'Sí', 'Sí', 'Sí'],
              ['Cambiar las recetas del negocio', 'No', 'No', 'Sí, con Savour Pro']
            ]
          },
          'Todas las funciones están en [compartir recetas](@feature:share).'
        ],
        [
          'Cómo se configura',
          'Hazlo en un momento tranquilo, no entre dos servicios.',
          {
            steps: [
              ['Crea un equipo de cocina', 'Ponle el nombre de tu negocio.'],
              ['Prepara las recetas', 'Solo lo que se hace allí, en la versión que has aprobado.'],
              [
                'Elige categorías y botones de escala',
                'Como trabajáis: por partida, por vitrina, en vuestras cantidades.'
              ],
              ['Crea las cuentas', 'Un nombre de usuario y una contraseña por persona.'],
              ['Míralo tú', 'Con «Ver como empleado» ves exactamente lo mismo que tu personal.']
            ]
          }
        ],
        [
          'Gente nueva lista antes',
          'El primer día, alguien nuevo pregunta veinte veces «¿cuánto lleva esto?». Con la receta en el móvil, la respuesta ya está ahí.',
          {
            check: [
              'Pide que busque tres recetas por su cuenta el primer día.',
              'Acordad: primero se mira en Savour, después se pregunta.',
              'Añade una foto cuando importe el aspecto.',
              '¿Oyes dos veces la misma pregunta? Entonces la receta no está bastante clara.'
            ]
          },
          'Más en [formar a cocineros nuevos](@post:en/blog/onboarding-new-cooks) y [recetas estandarizadas](@post:en/blog/standardised-recipes).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Livre de recettes numérique pour le personnel',
        desc: 'Donne à ton personnel l’accès aux recettes de la maison, même sans e-mail. Il consulte, convertit et imprime, sans rien modifier par erreur.'
      },
      faq: [
        [
          'Mon personnel voit-il les prix d’achat ?',
          'Non. Un compte du personnel n’affiche ni le food cost ni les cartes. Tes prix d’achat ne sont visibles que par toi.'
        ],
        [
          'Que faire quand quelqu’un s’en va ?',
          'Retire cette personne de l’équipe de cuisine. Les recettes restent à la maison.'
        ]
      ],
      sections: [
        [
          'Pour quels établissements ?',
          'Partout où plus de personnes utilisent les recettes qu’elles n’en écrivent.',
          {
            head: ['Établissement', 'Ce que le personnel ouvre'],
            rows: [
              ['Boulangerie ou pâtisserie', 'La pâte du jour, dans vos quantités'],
              ['[Glacier](@audience:ijs)', 'Le mix de base et les parfums en vitrine'],
              ['[Traiteur](@audience:catering)', 'Les recettes de l’événement, aussi pour les extras'],
              ['Restaurant avec des saisonniers', 'Les recettes de leur poste'],
              ['Maison à plusieurs adresses', 'La même recette partout']
            ]
          }
        ],
        [
          'Compte du personnel ou membre de l’équipe ?',
          'Qui garde ses propres recettes sera mieux avec un compte normal. Pour qui doit seulement consulter, le compte du personnel est plus simple.',
          {
            head: ['', 'Compte du personnel', 'Cuisinier de l’équipe', 'Sous-chef'],
            rows: [
              ['Livre de recettes personnel', 'Non', 'Oui', 'Oui'],
              ['Connexion sans e-mail', 'Oui', 'Non', 'Non'],
              ['Lire les recettes de la maison', 'Oui', 'Oui', 'Oui'],
              ['Convertir et imprimer', 'Oui', 'Oui', 'Oui'],
              ['Modifier les recettes de la maison', 'Non', 'Non', 'Oui, avec Savour Pro']
            ]
          },
          'Tous les rôles sont expliqués dans [partager ses recettes](@feature:share).'
        ],
        [
          'Comment le mettre en place',
          'Fais-le à un moment calme, pas entre deux services.',
          {
            steps: [
              ['Crée une équipe de cuisine', 'Donne-lui le nom de ta maison.'],
              ['Prépare les recettes', 'Seulement ce qui se fait sur place, dans la version que tu as validée.'],
              [
                'Choisis les catégories et les boutons de conversion',
                'Comme vous travaillez : par poste, par vitrine, dans vos quantités.'
              ],
              ['Crée les comptes', 'Un nom d’utilisateur et un mot de passe par personne.'],
              [
                'Regarde toi-même',
                'Avec « Voir comme un collaborateur », tu vois exactement ce que voit ton personnel.'
              ]
            ]
          }
        ],
        [
          'Les nouveaux plus vite au travail',
          'Le premier jour, une nouvelle recrue demande vingt fois « combien il en faut ? ». Avec la recette sur le téléphone, la réponse est déjà là.',
          {
            check: [
              'Fais-lui chercher trois recettes dès le premier jour.',
              'Mettez-vous d’accord : d’abord regarder dans Savour, ensuite demander.',
              'Ajoute une photo quand l’aspect compte.',
              'La même question revient deux fois ? La recette n’est pas assez claire.'
            ]
          },
          'Plus de détails dans [former les nouveaux cuisiniers](@post:en/blog/onboarding-new-cooks) et [recettes standardisées](@post:en/blog/standardised-recipes).'
        ]
      ]
    }
  },
  inladen: {
    nl: {
      kop: {
        title: 'Recepten laten inladen: je receptenmap overgezet',
        desc: 'Geen tijd om recepten over te zetten? De koks achter Savour laden je receptenmap in: geordend in mappen en elk recept nagekeken. Vanaf €85.'
      },
      faq: [
        [
          'Kan ik het ook zelf doen?',
          'Ja. Word, Excel, PDF en tekst lees je gratis zelf in, tot 100 recepten. Zie [recepten digitaliseren](@feature:digitise).'
        ]
      ],
      sections: [
        [
          'Zelf doen of laten doen?',
          'Zelf importeren gaat snel als je recepten netjes in Word of Excel staan. Is het een mengelmoes van schriften, foto’s en bestanden van drie chefs, dan scheelt het je veel tijd als wij het doen.',
          {
            head: ['', 'Zelf importeren', 'Laten inladen'],
            rows: [
              ['Wie kijkt na', 'Jij', 'Wij, naast het origineel'],
              ['Mappen maken', 'Jij', 'Wij, volgens jouw indeling'],
              ['Accounts voor je team', 'Jij nodigt uit', 'Wij zetten ze klaar'],
              ['Past goed bij', 'Eén kok, nette bestanden', 'Een brigade, veel of rommelige bronnen'],
              ['Kosten', 'Gratis tot 100 recepten', 'Vanaf €85 eenmalig, plus het jaarabonnement']
            ]
          }
        ],
        [
          'Zo maak je het aanleveren makkelijk',
          'Je hoeft vooraf niets op te ruimen. Dit helpt ons wel.',
          {
            check: [
              'Zeg welke versie geldt als een recept vaker voorkomt.',
              'Fotografeer schriften plat en scherp, één bladzijde per foto.',
              'Laat weg wat je echt nooit meer maakt.',
              'Schrijf op hoe je de mappen wilt: per partie, menu of vestiging.',
              'Noem afkortingen die alleen jullie keuken kent.'
            ]
          },
          'Nog geen idee voor een indeling? Kijk bij [vijf voorbeelden voor receptenmappen](@post:en/blog/recipe-folder-examples).'
        ],
        [
          'En als alles klaarstaat?',
          'Dan begint het gebruiken. De eerste week doe je dit.',
          {
            steps: [
              ['Open tien recepten die je goed kent', 'Zie je iets wat anders moet? Pas het aan.'],
              ['Laat je sous-chef hetzelfde doen', 'Vier ogen zien meer dan twee.'],
              ['Spreek af wie recepten aanpast', 'Zie [rollen in een keukenteam](@feature:share).'],
              ['Gebruik het één volle week', 'En doe de oude map in de kast, niet op de werkbank.']
            ]
          },
          'Waarom keukens dit vaak uitstellen, lees je in [je receptenmap laten overzetten](@post:en/blog/have-your-recipe-folder-moved-over).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Recipe import service: your recipe folder moved over',
        desc: 'No time to move your recipes? The chefs behind Savour load your recipe folder: organised in folders and every recipe checked. From €85.'
      },
      faq: [
        [
          'Can I do it myself too?',
          'Yes. You read in Word, Excel, PDF and text yourself for free, up to 100 recipes. See [digitise recipes](@feature:digitise).'
        ]
      ],
      sections: [
        [
          'Do it yourself or have it done?',
          'Importing yourself is quick if your recipes are neatly in Word or Excel. If it is a mix of notebooks, photos and files from three chefs, it saves you a lot of time when we do it.',
          {
            head: ['', 'Import yourself', 'Have it done'],
            rows: [
              ['Who checks', 'You', 'We do, next to the original'],
              ['Making folders', 'You', 'We do, following your structure'],
              ['Accounts for your team', 'You invite people', 'We set them up'],
              ['A good fit for', 'One cook, tidy files', 'A brigade, many or messy sources'],
              ['Cost', 'Free up to 100 recipes', 'From €85 once, plus the yearly plan']
            ]
          }
        ],
        [
          'Making it easy to hand over',
          'You do not have to tidy anything first. This does help us.',
          {
            check: [
              'Tell us which version counts if a recipe appears more than once.',
              'Photograph notebooks flat and sharp, one page per photo.',
              'Leave out what you will really never make again.',
              'Write down how you want the folders: by section, menu or site.',
              'Mention abbreviations only your kitchen knows.'
            ]
          },
          'No idea for a structure yet? See [five recipe folder examples](@post:en/blog/recipe-folder-examples).'
        ],
        [
          'And once everything is ready?',
          'Then you start using it. Do this in the first week.',
          {
            steps: [
              ['Open ten recipes you know well', 'See something that should be different? Change it.'],
              ['Have your sous-chef do the same', 'Four eyes see more than two.'],
              ['Agree who edits recipes', 'See [roles in a kitchen team](@feature:share).'],
              ['Use it for one full week', 'And put the old folder in the cupboard, not on the bench.']
            ]
          },
          'Why kitchens often put this off is in [having your recipe folder moved over](@post:en/blog/have-your-recipe-folder-moved-over).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Rezepte einpflegen lassen: Rezeptordner übertragen',
        desc: 'Keine Zeit zum Übertragen? Die Köche hinter Savour pflegen deinen Rezeptordner ein: in Ordnern sortiert, jedes Rezept geprüft. Ab 85 €.'
      },
      faq: [
        [
          'Kann ich es auch selbst machen?',
          'Ja. Word, Excel, PDF und Text liest du selbst kostenlos ein, bis 100 Rezepte. Siehe [Rezepte digitalisieren](@feature:digitise).'
        ]
      ],
      sections: [
        [
          'Selbst machen oder machen lassen?',
          'Selbst importieren geht schnell, wenn deine Rezepte ordentlich in Word oder Excel stehen. Ist es ein Mix aus Heften, Fotos und Dateien von drei Küchenchefs, sparst du viel Zeit, wenn wir es übernehmen.',
          {
            head: ['', 'Selbst importieren', 'Einpflegen lassen'],
            rows: [
              ['Wer prüft', 'Du', 'Wir, neben dem Original'],
              ['Ordner anlegen', 'Du', 'Wir, nach deiner Einteilung'],
              ['Konten für dein Team', 'Du lädst ein', 'Wir richten sie ein'],
              ['Passt gut zu', 'Ein Koch, saubere Dateien', 'Eine Brigade, viele oder chaotische Quellen'],
              ['Kosten', 'Kostenlos bis 100 Rezepte', 'Ab 85 € einmalig, plus Jahres-Abo']
            ]
          }
        ],
        [
          'So wird das Anliefern leicht',
          'Du musst vorher nichts aufräumen. Das hier hilft uns aber.',
          {
            check: [
              'Sag uns, welche Version gilt, wenn ein Rezept mehrfach vorkommt.',
              'Fotografier Hefte flach und scharf, eine Seite pro Foto.',
              'Lass weg, was du wirklich nie wieder machst.',
              'Schreib auf, wie du die Ordner möchtest: nach Posten, Menü oder Standort.',
              'Nenn Abkürzungen, die nur eure Küche kennt.'
            ]
          },
          'Noch keine Idee für die Einteilung? Schau dir [Beispiele für Rezeptordner](@post:en/blog/recipe-folder-examples) an.'
        ],
        [
          'Und wenn alles bereitsteht?',
          'Dann geht es ans Benutzen. Das machst du in der ersten Woche.',
          {
            steps: [
              ['Zehn Rezepte öffnen, die du gut kennst', 'Soll etwas anders sein? Ändere es.'],
              ['Deinen Sous-Chef dasselbe machen lassen', 'Vier Augen sehen mehr als zwei.'],
              ['Festlegen, wer Rezepte ändert', 'Siehe [Rollen im Küchenteam](@feature:share).'],
              [
                'Eine volle Woche damit arbeiten',
                'Und den alten Ordner in den Schrank legen, nicht auf den Arbeitstisch.'
              ]
            ]
          },
          'Warum Küchen das oft aufschieben, liest du in [den Rezeptordner übertragen lassen](@post:en/blog/have-your-recipe-folder-moved-over).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Servicio de carga de recetas: tu carpeta, pasada',
        desc: '¿Sin tiempo para pasar tus recetas? Los cocineros de Savour cargan tu recetario: ordenado en carpetas y con cada receta revisada. Desde 85 €.'
      },
      faq: [
        [
          '¿También puedo hacerlo yo?',
          'Sí. Word, Excel, PDF y texto los importas tú gratis, hasta 100 recetas. Mira [digitalizar recetas](@feature:digitise).'
        ]
      ],
      sections: [
        [
          '¿Hacerlo tú o encargarlo?',
          'Importar por tu cuenta es rápido si tus recetas están ordenadas en Word o Excel. Si es una mezcla de libretas, fotos y archivos de tres jefes de cocina, ahorras mucho tiempo si lo hacemos nosotros.',
          {
            head: ['', 'Importar tú', 'Encargarlo'],
            rows: [
              ['Quién revisa', 'Tú', 'Nosotros, junto al original'],
              ['Crear las carpetas', 'Tú', 'Nosotros, con tu organización'],
              ['Cuentas del equipo', 'Invitas tú', 'Las dejamos listas'],
              ['Encaja con', 'Un cocinero, archivos ordenados', 'Una brigada, muchas fuentes o desordenadas'],
              ['Coste', 'Gratis hasta 100 recetas', 'Desde 85 € una vez, más el plan anual']
            ]
          }
        ],
        [
          'Cómo facilitar la entrega',
          'No tienes que ordenar nada antes. Pero esto nos ayuda.',
          {
            check: [
              'Di qué versión vale si una receta aparece varias veces.',
              'Fotografía las libretas planas y nítidas, una página por foto.',
              'Deja fuera lo que de verdad ya nunca haces.',
              'Escribe cómo quieres las carpetas: por partida, carta o local.',
              'Explica las abreviaturas que solo conoce tu cocina.'
            ]
          },
          '¿Aún no sabes cómo organizarlas? Mira estos [ejemplos de carpetas de recetas](@post:en/blog/recipe-folder-examples).'
        ],
        [
          '¿Y cuando todo está listo?',
          'Entonces toca usarlo. Haz esto la primera semana.',
          {
            steps: [
              ['Abre diez recetas que conozcas bien', '¿Algo debe ser distinto? Cámbialo.'],
              ['Pide lo mismo a tu segundo de cocina', 'Cuatro ojos ven más que dos.'],
              ['Acordad quién cambia las recetas', 'Mira las [funciones en un equipo de cocina](@feature:share).'],
              ['Úsalo una semana entera', 'Y guarda la carpeta vieja en el armario, no en la mesa de trabajo.']
            ]
          },
          'Por qué muchas cocinas lo aplazan: [pasar tu carpeta de recetas](@post:en/blog/have-your-recipe-folder-moved-over).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Service d’importation de recettes : ton classeur transféré',
        desc: 'Pas le temps de transférer tes recettes ? Les cuisiniers de Savour importent ton classeur : rangé en dossiers, chaque recette vérifiée. Dès 85 €.'
      },
      faq: [
        [
          'Puis-je aussi le faire moi-même ?',
          'Oui. Tu importes gratuitement Word, Excel, PDF et texte, jusqu’à 100 recettes. Vois [numériser ses recettes](@feature:digitise).'
        ]
      ],
      sections: [
        [
          'Le faire soi-même ou nous le confier ?',
          'Importer soi-même est rapide si tes recettes sont bien rangées dans Word ou Excel. Si c’est un mélange de cahiers, de photos et de fichiers de trois chefs, tu gagnes beaucoup de temps en nous le confiant.',
          {
            head: ['', 'Importer soi-même', 'Nous le confier'],
            rows: [
              ['Qui vérifie', 'Toi', 'Nous, à côté de l’original'],
              ['Créer les dossiers', 'Toi', 'Nous, selon ton classement'],
              ['Comptes de l’équipe', 'Tu invites', 'Nous les préparons'],
              [
                'Convient à',
                'Un cuisinier, des fichiers propres',
                'Une brigade, des sources nombreuses ou en désordre'
              ],
              ['Coût', 'Gratuit jusqu’à 100 recettes', 'Dès 85 € une fois, plus l’abonnement annuel']
            ]
          }
        ],
        [
          'Faciliter la remise des recettes',
          'Rien à ranger avant. Mais ceci nous aide.',
          {
            check: [
              'Dis quelle version compte si une recette apparaît plusieurs fois.',
              'Photographie les cahiers à plat et nets, une page par photo.',
              'Laisse de côté ce que tu ne feras vraiment plus.',
              'Note comment tu veux les dossiers : par poste, carte ou adresse.',
              'Explique les abréviations que seule ta cuisine connaît.'
            ]
          },
          'Pas encore d’idée de classement ? Vois ces [exemples de dossiers de recettes](@post:en/blog/recipe-folder-examples).'
        ],
        [
          'Et une fois que tout est prêt ?',
          'Il reste à s’en servir. Voici quoi faire la première semaine.',
          {
            steps: [
              ['Ouvre dix recettes que tu connais bien', 'Quelque chose doit changer ? Modifie-le.'],
              ['Demande la même chose à ton sous-chef', 'Quatre yeux voient mieux que deux.'],
              ['Décidez qui modifie les recettes', 'Vois les [rôles dans une équipe de cuisine](@feature:share).'],
              [
                'Utilise-le une semaine entière',
                'Et range l’ancien classeur dans l’armoire, pas sur le plan de travail.'
              ]
            ]
          },
          'Pourquoi les cuisines repoussent souvent ce travail : [faire transférer son classeur](@post:en/blog/have-your-recipe-folder-moved-over).'
        ]
      ]
    }
  }
};
