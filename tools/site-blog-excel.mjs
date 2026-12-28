// Blog: recepten beheren in Excel of met een programma, vijf talen (2026-12-28). Zoektermen: "rezepturverwaltung excel",
// "excel alternative rezepturverwaltung", "rezeptur software statt excel", "wie verwalte ich rezepturdaten ohne excel".
// Het sjabloon (assets/blog/recept-sjabloon-<taal>.xlsx) maakt tools/blog-bestanden.py; dezelfde cellen als in de tekst.
// Rekenvoorbeeld met de richtprijzen uit tools/richtprijzen.mjs: tomaten 1,5 kg × 2,10 = 3,15; uien 0,2 × 1,10 = 0,22;
// room 0,25 l × 4,30 = 1,08 (1,075); boter 0,05 × 6,40 = 0,32; samen 4,77 (4,765), per portie (10) 0,48.

const file = l => `/assets/blog/recept-sjabloon-${l}.xlsx`;

export const EXCEL_POST = {
  id: 'excel',
  date: '2026-12-23',
  photo: 'pageDatabase',
  rich: true,
  nl: {
    slug: 'blog/recepten-in-excel-of-programma',
    title: 'Recepten in Excel: gratis sjabloon, en wanneer je stopt',
    desc: 'Download een gratis Excel-sjabloon dat je recept omrekent en de kostprijs per portie geeft. Plus: zes signalen dat je keuken Excel ontgroeid is.',
    h1: 'Recepten in Excel beheren: gratis sjabloon en de grens ervan',
    lead: 'Excel is voor recepten beter dan zijn naam. Het rekent, iedereen heeft het en het kost niets extra. Tot de derde kok een eigen versie opslaat. Hier is een sjabloon dat werkt, en een eerlijk antwoord op de vraag wanneer je verder moet.',
    brief: [
      `[Download het gratis sjabloon (.xlsx)](${file('nl')}): het rekent om naar elk aantal porties en geeft de kostprijs per portie.`,
      'Excel is prima voor één kok met enkele tientallen recepten.',
      'Zodra meer mensen dezelfde recepten gebruiken, op een telefoon, met allergenen, loopt het vast.'
    ],
    sections: [
      [
        'Zo werkt het sjabloon',
        `In het [sjabloon](${file('nl')}) staat een ingevuld voorbeeld en een leeg blad. Je vult alleen de witte vakken in. De rest rekent zichzelf uit.`,
        {
          head: ['Ingrediënt', 'Hoeveelheid', 'Prijs per eenheid', 'Kosten'],
          rows: [
            ['Tomaten', '1,5 kg', '€ 2,10', '€ 3,15'],
            ['Uien', '0,2 kg', '€ 1,10', '€ 0,22'],
            ['Room', '0,25 l', '€ 4,30', '€ 1,08'],
            ['Boter', '0,05 kg', '€ 6,40', '€ 0,32'],
            ['Totaal voor 10 porties', '', '', '€ 4,77'],
            ['Per portie', '', '', '€ 0,48']
          ],
          note: 'Rekenvoorbeeld tomatensoep, met afgeronde richtprijzen zonder btw.'
        }
      ],
      [
        'Zelf bouwen? Dit zijn de drie formules',
        'Zet de opbrengst van je recept in B2, het gewenste aantal porties in B3 en de factor in B4. De ingrediënten beginnen op rij 7, met de hoeveelheid in B en de prijs in D.',
        {
          steps: [
            ['Factor: =B3/B2', 'Van 10 naar 25 porties wordt dat 2,5.'],
            [
              'Nodig: =B7*$B$4',
              'De dollartekens houden de factor vast als je de formule naar beneden trekt. Vergeten is fout nummer één.'
            ],
            ['Kosten: =B7*D7', 'Tel ze op met =SOM(E7:E26) en deel door B2 voor de prijs per portie.']
          ]
        },
        {
          tip: [
            'Hoeveelheid en eenheid apart',
            'Typ je "1,5 kg" in één vak, dan is het tekst en rekent Excel niet mee. Zet het getal in de ene kolom en kg in de volgende.'
          ]
        }
      ],
      [
        'Waar Excel goed in is',
        'Gooi een goed bestand niet weg omdat iemand zegt dat het moderner kan.',
        [
          'Eén persoon beheert alles en zit meestal achter een computer.',
          'Je hebt enkele tientallen recepten, geen honderden.',
          'Je wilt vooral rekenen: porties, kosten, een begroting voor een partij.',
          'Je wilt vrij zijn in hoe het eruitziet.'
        ]
      ],
      [
        'Zes signalen dat je Excel ontgroeid bent',
        'Herken je er drie of meer, dan kost het bestand je inmiddels tijd in plaats van dat het die scheelt.',
        {
          check: [
            'Er bestaat een "recepten_def_NIEUW2.xlsx"',
            'Koks maken een foto van het scherm om het recept mee te nemen',
            'Een formule is overschreven en niemand weet sinds wanneer',
            'Allergenen staan in een ander bestand, of nergens',
            'Verandert je fond, dan pas je dat in twaalf recepten met de hand aan',
            'Op een telefoon is het niet te lezen'
          ]
        }
      ],
      [
        'Excel of een receptenprogramma?',
        'Naast elkaar, zonder mooipraterij.',
        {
          head: ['Wat je nodig hebt', 'Excel', 'Receptenprogramma'],
          rows: [
            ['Omrekenen naar porties', 'Ja, als de formules kloppen', 'Ja'],
            ['Vrije indeling en eigen sommen', 'Ja', 'Beperkt'],
            ['Eén geldige versie voor het team', 'Lastig', 'Ja'],
            ['Lezen op een telefoon in de keuken', 'Nee', 'Ja'],
            ['Allergenen via basisrecepten', 'Zelf bouwen', 'Ja'],
            ['Rechten per persoon', 'Beperkt', 'Ja'],
            ['Kosten', 'Vaak heb je het al', 'Gratis tot een paar euro per maand']
          ],
          note: 'Receptenprogramma’s verschillen. De rechterkolom klopt voor Savour; vraag het bij een ander na.'
        },
        'Waar je op let als je er een kiest, staat in [een recepten-app kiezen voor je restaurant](@post:en/blog/choosing-a-recipe-app).'
      ],
      [
        'Overstappen zonder overtypen',
        'Je Excel-werk is niet voor niets geweest. Savour leest .xlsx-bestanden rechtstreeks in, en elk tabblad wordt een categorie.',
        {
          steps: [
            ['Ruim één keer op', 'Eén versie per recept, oude tabbladen eruit.'],
            [
              'Kies het bestand in Savour',
              'Onder Recept toevoegen, bij Excel. Gratis tot 100 recepten. Uit het sjabloon hierboven haalt Savour alleen het recept, niet de rekenvakken.'
            ],
            ['Kijk het na', 'Je ziet elk recept voordat het wordt opgeslagen.'],
            ['Bewaar je Excel-bestand', 'Je eigen bestand verandert niet. Zo kun je altijd terug.']
          ]
        },
        'Ook Word, PDF en foto’s kunnen mee: zie [recepten importeren uit PDF, foto of link](@post:en/blog/import-recipes-from-pdf-photo-url).'
      ],
      [
        'Veelgestelde vragen',
        'Kort antwoord, om snel op te zoeken.',
        {
          faq: [
            [
              'Werkt het sjabloon ook in Google Sheets?',
              'Ja, upload het bestand en open het als spreadsheet. Er zitten alleen gewone formules in, geen macro’s.'
            ],
            ['Is het sjabloon echt gratis?', 'Ja. Zonder account en zonder je e-mailadres. Pas het aan zoals je wilt.'],
            [
              'Hoe bereken ik de verkoopprijs?',
              'Neem de kosten per portie en deel door je foodcost-percentage. De [gratis foodcost-calculator](@tool:foodcost) doet dat voor je, inclusief btw.'
            ]
          ]
        }
      ]
    ],
    outro: 'Zien wat je Excel-map wordt in een receptenboek? Kijk eerst rond in de [demo](@demo), zonder account.'
  },
  en: {
    slug: 'en/blog/recipes-in-excel-or-software',
    title: 'Recipe costing in Excel: free template, and when to stop',
    desc: 'Download a free Excel recipe template that scales portions and gives the cost per portion. Plus six signs that your kitchen has outgrown Excel.',
    h1: 'Managing recipes in Excel: free template and its limits',
    lead: 'Excel is better for recipes than its reputation. It calculates, everyone has it and it costs nothing extra. Until the third cook saves their own version. Here is a template that works, and an honest answer to when you should move on.',
    brief: [
      `[Download the free template (.xlsx)](${file('en')}): it scales to any number of portions and gives the cost per portion.`,
      'Excel is fine for one chef with a few dozen recipes.',
      'Once more people use the same recipes, on a phone, with allergens, it gets stuck.'
    ],
    sections: [
      [
        'How the template works',
        `The [template](${file('en')}) has one completed example and one blank sheet. You only fill in the white cells. The rest works itself out.`,
        {
          head: ['Ingredient', 'Quantity', 'Price per unit', 'Cost'],
          rows: [
            ['Tomatoes', '1.5 kg', '€2.10', '€3.15'],
            ['Onions', '0.2 kg', '€1.10', '€0.22'],
            ['Cream', '0.25 l', '€4.30', '€1.08'],
            ['Butter', '0.05 kg', '€6.40', '€0.32'],
            ['Total for 10 portions', '', '', '€4.77'],
            ['Per portion', '', '', '€0.48']
          ],
          note: 'Worked example for tomato soup, with rounded guide prices excluding VAT.'
        }
      ],
      [
        'Building your own? These are the three formulas',
        'Put the yield of your recipe in B2, the portions you want in B3 and the factor in B4. Ingredients start on row 7, with the quantity in B and the price in D.',
        {
          steps: [
            ['Factor: =B3/B2', 'From 10 to 25 portions that is 2.5.'],
            [
              'Needed: =B7*$B$4',
              'The dollar signs lock the factor when you drag the formula down. Forgetting them is mistake number one.'
            ],
            ['Cost: =B7*D7', 'Add them up with =SUM(E7:E26) and divide by B2 for the cost per portion.']
          ]
        },
        {
          tip: [
            'Keep quantity and unit apart',
            'Type "1.5 kg" in one cell and it becomes text, so Excel can’t calculate with it. Put the number in one column and kg in the next.'
          ]
        }
      ],
      [
        'What Excel is good at',
        'Don’t throw away a good file because someone says it could be more modern.',
        [
          'One person manages everything and usually sits at a computer.',
          'You have a few dozen recipes, not hundreds.',
          'You mainly want to calculate: portions, costs, a budget for a party.',
          'You want full freedom over the layout.'
        ]
      ],
      [
        'Six signs that you have outgrown Excel',
        'If you recognise three or more, the file now costs you time instead of saving it.',
        {
          check: [
            'There is a "recipes_final_NEW2.xlsx"',
            'Cooks take a photo of the screen to take the recipe along',
            'A formula was overwritten and nobody knows when',
            'Allergens are in another file, or nowhere',
            'When your stock changes, you edit twelve recipes by hand',
            'You can’t read it on a phone'
          ]
        }
      ],
      [
        'Excel or recipe software?',
        'Side by side, without the sales talk.',
        {
          head: ['What you need', 'Excel', 'Recipe software'],
          rows: [
            ['Scaling portions', 'Yes, if the formulas are right', 'Yes'],
            ['Free layout and your own sums', 'Yes', 'Limited'],
            ['One valid version for the team', 'Difficult', 'Yes'],
            ['Reading on a phone in the kitchen', 'No', 'Yes'],
            ['Allergens through base recipes', 'Build it yourself', 'Yes'],
            ['Permissions per person', 'Limited', 'Yes'],
            ['Cost', 'You often have it already', 'Free to a few euros a month']
          ],
          note: 'Recipe software differs. The right-hand column is true for Savour; ask when you look at another.'
        },
        'What to look for when choosing is in [choosing a recipe app for your restaurant](@post:en/blog/choosing-a-recipe-app).'
      ],
      [
        'Switching without retyping',
        'Your work in Excel wasn’t for nothing. Savour reads .xlsx files directly, and every sheet becomes a category.',
        {
          steps: [
            ['Tidy up once', 'One version per recipe, old sheets out.'],
            [
              'Choose the file in Savour',
              'Under Add recipe, at Excel. Free up to 100 recipes. From the template above, Savour takes only the recipe, not the calculation cells.'
            ],
            ['Check it', 'You see every recipe before it is saved.'],
            ['Keep your Excel file', 'Your own file doesn’t change, so you can always go back.']
          ]
        },
        'Word, PDF and photos work too: see [importing recipes from a PDF, photo or URL](@post:en/blog/import-recipes-from-pdf-photo-url).'
      ],
      [
        'Frequently asked questions',
        'Short answers, quick to look up.',
        {
          faq: [
            [
              'Does the template work in Google Sheets?',
              'Yes, upload the file and open it as a spreadsheet. It only has ordinary formulas, no macros.'
            ],
            [
              'Is the template really free?',
              'Yes. No account and no email address needed. Change it any way you like.'
            ],
            [
              'How do I work out the selling price?',
              'Take the cost per portion and divide it by your food cost percentage. The [free food cost calculator](@tool:foodcost) does it for you, including VAT.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Want to see what your Excel folder could become? Have a look around the [demo](@demo) first, no account needed.'
  },
  de: {
    slug: 'de/blog/rezepturverwaltung-excel-alternative',
    title: 'Rezepturverwaltung mit Excel: Vorlage und Alternative',
    desc: 'Kostenlose Excel-Vorlage für Rezepturen: rechnet Portionen um und zeigt die Kosten pro Portion. Plus sechs Zeichen, dass du eine Excel-Alternative brauchst.',
    h1: 'Rezepturverwaltung mit Excel: kostenlose Vorlage und Alternative',
    lead: 'Excel ist für Rezepturen besser als sein Ruf. Es rechnet, jeder hat es und es kostet nichts extra. Bis der dritte Koch seine eigene Version speichert. Hier ist eine Vorlage, die funktioniert, und eine ehrliche Antwort darauf, wann du wechseln solltest.',
    brief: [
      `[Kostenlose Vorlage herunterladen (.xlsx)](${file('de')}): Sie rechnet auf jede Portionszahl um und zeigt die Kosten pro Portion.`,
      'Für eine Person mit einigen Dutzend Rezepturen reicht Excel völlig.',
      'Sobald mehrere Leute dieselben Rezepturen nutzen, am Handy und mit Allergenen, wird es eng.'
    ],
    sections: [
      [
        'So funktioniert die Vorlage',
        `Die [Vorlage](${file('de')}) enthält ein ausgefülltes Beispiel und ein leeres Blatt. Du füllst nur die weißen Felder aus. Der Rest rechnet sich selbst.`,
        {
          head: ['Zutat', 'Menge', 'Preis pro Einheit', 'Kosten'],
          rows: [
            ['Tomaten', '1,5 kg', '2,10 €', '3,15 €'],
            ['Zwiebeln', '0,2 kg', '1,10 €', '0,22 €'],
            ['Sahne', '0,25 l', '4,30 €', '1,08 €'],
            ['Butter', '0,05 kg', '6,40 €', '0,32 €'],
            ['Summe für 10 Portionen', '', '', '4,77 €'],
            ['Pro Portion', '', '', '0,48 €']
          ],
          note: 'Rechenbeispiel Tomatensuppe, mit gerundeten Richtpreisen ohne MwSt.'
        }
      ],
      [
        'Selbst bauen? Das sind die drei Formeln',
        'Schreib die Ausbeute der Rezeptur in B2, die gewünschten Portionen in B3 und den Faktor in B4. Die Zutaten beginnen in Zeile 7, mit der Menge in B und dem Preis in D.',
        {
          steps: [
            ['Faktor: =B3/B2', 'Von 10 auf 25 Portionen sind das 2,5.'],
            [
              'Benötigt: =B7*$B$4',
              'Die Dollarzeichen halten den Faktor fest, wenn du die Formel nach unten ziehst. Sie zu vergessen ist Fehler Nummer eins.'
            ],
            ['Kosten: =B7*D7', 'Mit =SUMME(E7:E26) addieren und durch B2 teilen, dann hast du die Kosten pro Portion.']
          ]
        },
        {
          tip: [
            'Menge und Einheit trennen',
            'Steht „1,5 kg“ in einer Zelle, ist das Text und Excel rechnet nicht damit. Die Zahl gehört in eine Spalte, kg in die nächste.'
          ]
        }
      ],
      [
        'Was Excel gut kann',
        'Wirf eine gute Datei nicht weg, nur weil es moderner geht.',
        [
          'Eine Person pflegt alles und sitzt meist am Computer.',
          'Du hast einige Dutzend Rezepturen, keine Hunderte.',
          'Du willst vor allem rechnen: Portionen, Kosten, Budget für eine Veranstaltung.',
          'Du willst die Gestaltung frei bestimmen.'
        ]
      ],
      [
        'Sechs Zeichen, dass du eine Excel-Alternative brauchst',
        'Erkennst du drei oder mehr, kostet dich die Datei inzwischen Zeit, statt welche zu sparen.',
        {
          check: [
            'Es gibt eine „Rezepturen_final_NEU2.xlsx“',
            'Köche fotografieren den Bildschirm, um das Rezept mitzunehmen',
            'Eine Formel wurde überschrieben, und niemand weiß, seit wann',
            'Allergene stehen in einer anderen Datei oder nirgends',
            'Ändert sich dein Fond, änderst du zwölf Rezepturen von Hand',
            'Am Handy ist nichts lesbar'
          ]
        }
      ],
      [
        'Excel oder Rezeptur-Software?',
        'Nebeneinander, ohne Verkaufssprüche.',
        {
          head: ['Was du brauchst', 'Excel', 'Rezeptur-Software'],
          rows: [
            ['Portionen umrechnen', 'Ja, wenn die Formeln stimmen', 'Ja'],
            ['Freies Layout, eigene Rechnungen', 'Ja', 'Begrenzt'],
            ['Eine gültige Version fürs Team', 'Schwierig', 'Ja'],
            ['Am Handy in der Küche lesen', 'Nein', 'Ja'],
            ['Allergene über Grundrezepte', 'Selbst bauen', 'Ja'],
            ['Rechte pro Person', 'Begrenzt', 'Ja'],
            ['Kosten', 'Oft schon vorhanden', 'Kostenlos bis wenige Euro im Monat']
          ],
          note: 'Programme unterscheiden sich. Die rechte Spalte gilt für Savour; frag bei anderen nach.'
        },
        'Was die Software können sollte, steht unter [Rezepturverwaltung Software](/de/rezepturverwaltung), für große Mengen unter [Rezeptverwaltung in der Großküche](@post:en/blog/recipe-management-large-kitchens).'
      ],
      [
        'Umsteigen ohne Abtippen',
        'Deine Arbeit in Excel war nicht umsonst. Savour liest .xlsx-Dateien direkt ein, und jedes Tabellenblatt wird zu einer Kategorie.',
        {
          steps: [
            ['Einmal aufräumen', 'Eine Version pro Rezeptur, alte Blätter löschen.'],
            [
              'Datei in Savour auswählen',
              'Unter Rezept hinzufügen, bei Excel. Kostenlos bis 100 Rezepte. Aus der Vorlage oben übernimmt Savour nur die Rezeptur, nicht die Rechenfelder.'
            ],
            ['Prüfen', 'Du siehst jedes Rezept, bevor es gespeichert wird.'],
            ['Excel-Datei behalten', 'Deine Datei ändert sich nicht. So kannst du jederzeit zurück.']
          ]
        },
        'Auch Word, PDF und Fotos gehen: siehe [Rezepte aus Foto, PDF oder URL importieren](@post:en/blog/import-recipes-from-pdf-photo-url).'
      ],
      [
        'Häufige Fragen',
        'Kurze Antworten zum schnellen Nachschlagen.',
        {
          faq: [
            [
              'Funktioniert die Vorlage auch in Google Sheets?',
              'Ja, lade die Datei hoch und öffne sie als Tabelle. Sie enthält nur normale Formeln, keine Makros.'
            ],
            [
              'Ist die Vorlage wirklich kostenlos?',
              'Ja. Ohne Konto und ohne E-Mail-Adresse. Du kannst sie beliebig anpassen.'
            ],
            [
              'Wie berechne ich den Verkaufspreis?',
              'Teile die Kosten pro Portion durch deinen Wareneinsatz in Prozent. Der [kostenlose Wareneinsatz-Rechner](@tool:foodcost) macht das für dich, mit MwSt.'
            ]
          ]
        }
      ]
    ],
    outro: 'Neugierig, was aus deinem Excel-Ordner werden kann? Schau dich zuerst in der [Demo](@demo) um, ohne Konto.'
  },
  es: {
    slug: 'es/blog/recetas-en-excel-o-programa',
    title: 'Plantilla de recetas en Excel gratis, y cuándo dejarla',
    desc: 'Descarga gratis una plantilla de Excel que calcula raciones y el coste por ración. Y seis señales de que tu cocina ya necesita algo más que Excel.',
    h1: 'Gestionar recetas en Excel: plantilla gratis y sus límites',
    lead: 'Excel es mejor para las recetas de lo que se dice. Calcula, todo el mundo lo tiene y no cuesta nada más. Hasta que el tercer cocinero guarda su propia versión. Aquí tienes una plantilla que funciona y una respuesta sincera a cuándo dar el paso.',
    brief: [
      `[Descarga la plantilla gratis (.xlsx)](${file('es')}): calcula para cualquier número de raciones y da el coste por ración.`,
      'Para una sola persona con unas decenas de recetas, Excel basta.',
      'Cuando varias personas usan las mismas recetas, en el móvil y con alérgenos, se queda corto.'
    ],
    sections: [
      [
        'Cómo funciona la plantilla',
        `La [plantilla](${file('es')}) trae un ejemplo completo y una hoja en blanco. Solo rellenas las casillas blancas. Lo demás se calcula solo.`,
        {
          head: ['Ingrediente', 'Cantidad', 'Precio por unidad', 'Coste'],
          rows: [
            ['Tomate', '1,5 kg', '2,10 €', '3,15 €'],
            ['Cebolla', '0,2 kg', '1,10 €', '0,22 €'],
            ['Nata', '0,25 l', '4,30 €', '1,08 €'],
            ['Mantequilla', '0,05 kg', '6,40 €', '0,32 €'],
            ['Total para 10 raciones', '', '', '4,77 €'],
            ['Por ración', '', '', '0,48 €']
          ],
          note: 'Ejemplo de sopa de tomate, con precios orientativos redondeados sin IVA.'
        }
      ],
      [
        '¿La haces tú? Estas son las tres fórmulas',
        'Pon el rendimiento de la receta en B2, las raciones que quieres en B3 y el factor en B4. Los ingredientes empiezan en la fila 7, con la cantidad en B y el precio en D.',
        {
          steps: [
            ['Factor: =B3/B2', 'De 10 a 25 raciones, es 2,5.'],
            [
              'Necesario: =B7*$B$4',
              'Los signos de dólar fijan el factor al arrastrar la fórmula. Olvidarlos es el error número uno.'
            ],
            ['Coste: =B7*D7', 'Súmalos con =SUMA(E7:E26) y divide entre B2 para el coste por ración.']
          ]
        },
        {
          tip: [
            'Cantidad y unidad, por separado',
            'Si escribes "1,5 kg" en una casilla, es texto y Excel no calcula. Pon el número en una columna y kg en la siguiente.'
          ]
        }
      ],
      [
        'Lo que Excel hace bien',
        'No tires un buen archivo porque alguien diga que hay algo más moderno.',
        [
          'Una persona lo gestiona todo y suele estar delante de un ordenador.',
          'Tienes unas decenas de recetas, no cientos.',
          'Quieres sobre todo calcular: raciones, costes, el presupuesto de un evento.',
          'Quieres libertad total en el diseño.'
        ]
      ],
      [
        'Seis señales de que Excel se te ha quedado pequeño',
        'Si reconoces tres o más, el archivo ya te quita tiempo en lugar de ahorrarlo.',
        {
          check: [
            'Existe un "recetas_final_NUEVO2.xlsx"',
            'Los cocineros hacen una foto a la pantalla para llevarse la receta',
            'Alguien borró una fórmula y nadie sabe desde cuándo',
            'Los alérgenos están en otro archivo, o en ninguno',
            'Si cambia tu fondo, corriges doce recetas a mano',
            'En el móvil no se lee'
          ]
        }
      ],
      [
        '¿Excel o un programa de recetas?',
        'Uno al lado del otro, sin discursos de venta.',
        {
          head: ['Lo que necesitas', 'Excel', 'Programa de recetas'],
          rows: [
            ['Calcular raciones', 'Sí, si las fórmulas están bien', 'Sí'],
            ['Diseño libre y cálculos propios', 'Sí', 'Limitado'],
            ['Una versión válida para el equipo', 'Difícil', 'Sí'],
            ['Leer en el móvil, en la cocina', 'No', 'Sí'],
            ['Alérgenos a través de recetas base', 'Hay que construirlo', 'Sí'],
            ['Permisos por persona', 'Limitados', 'Sí'],
            ['Coste', 'A menudo ya lo tienes', 'Desde gratis hasta unos euros al mes']
          ],
          note: 'Cada programa es distinto. La columna derecha vale para Savour; en otros, pregúntalo.'
        },
        'En qué fijarte al elegir está en [elegir una app de recetas para tu restaurante](@post:en/blog/choosing-a-recipe-app).'
      ],
      [
        'Cambiar sin volver a teclear',
        'Tu trabajo en Excel no ha sido en vano. Savour lee los archivos .xlsx directamente, y cada hoja se convierte en una categoría.',
        {
          steps: [
            ['Ordena una vez', 'Una versión por receta, fuera las hojas viejas.'],
            [
              'Elige el archivo en Savour',
              'En Añadir receta, en Excel. Gratis hasta 100 recetas. De la plantilla de arriba, Savour toma solo la receta, no las casillas de cálculo.'
            ],
            ['Revísalo', 'Ves cada receta antes de guardarla.'],
            ['Conserva tu Excel', 'Tu archivo no cambia, así que siempre puedes volver.']
          ]
        },
        'También Word, PDF y fotos: mira [importar recetas desde un PDF, una foto o un enlace](@post:en/blog/import-recipes-from-pdf-photo-url).'
      ],
      [
        'Preguntas frecuentes',
        'Respuestas cortas para consultar rápido.',
        {
          faq: [
            [
              '¿La plantilla funciona en Google Sheets?',
              'Sí, sube el archivo y ábrelo como hoja de cálculo. Solo tiene fórmulas normales, sin macros.'
            ],
            ['¿Es gratis de verdad?', 'Sí. Sin cuenta y sin correo electrónico. Cámbiala como quieras.'],
            [
              '¿Cómo calculo el precio de venta?',
              'Divide el coste por ración entre tu porcentaje de food cost. La [calculadora gratuita](@tool:foodcost) lo hace por ti, con IVA.'
            ]
          ]
        }
      ]
    ],
    outro:
      '¿Quieres ver en qué puede convertirse tu carpeta de Excel? Date antes una vuelta por la [demo](@demo), sin cuenta.'
  },
  fr: {
    slug: 'fr/blog/recettes-excel-ou-logiciel',
    title: 'Fiche recette Excel gratuite, et quand passer à autre chose',
    desc: 'Télécharge un modèle Excel gratuit qui convertit les portions et donne le coût par portion. Et six signes que ta cuisine a dépassé Excel.',
    h1: 'Gérer ses recettes dans Excel : modèle gratuit et limites',
    lead: 'Excel vaut mieux que sa réputation pour les recettes. Il calcule, tout le monde l’a et il ne coûte rien de plus. Jusqu’au jour où le troisième cuisinier enregistre sa propre version. Voici un modèle qui marche, et une réponse honnête sur le moment de changer.',
    brief: [
      `[Télécharge le modèle gratuit (.xlsx)](${file('fr')}) : il convertit vers n’importe quel nombre de portions et donne le coût par portion.`,
      'Pour une seule personne avec quelques dizaines de recettes, Excel suffit.',
      'Dès que plusieurs personnes utilisent les mêmes recettes, sur téléphone et avec les allergènes, ça coince.'
    ],
    sections: [
      [
        'Comment fonctionne le modèle',
        `Le [modèle](${file('fr')}) contient un exemple rempli et une feuille vierge. Tu ne remplis que les cases blanches. Le reste se calcule tout seul.`,
        {
          head: ['Ingrédient', 'Quantité', 'Prix par unité', 'Coût'],
          rows: [
            ['Tomates', '1,5 kg', '2,10 €', '3,15 €'],
            ['Oignons', '0,2 kg', '1,10 €', '0,22 €'],
            ['Crème', '0,25 l', '4,30 €', '1,08 €'],
            ['Beurre', '0,05 kg', '6,40 €', '0,32 €'],
            ['Total pour 10 portions', '', '', '4,77 €'],
            ['Par portion', '', '', '0,48 €']
          ],
          note: 'Exemple de soupe de tomates, avec des prix indicatifs arrondis hors TVA.'
        }
      ],
      [
        'Tu le construis toi-même ? Voici les trois formules',
        'Mets le rendement de la recette en B2, les portions voulues en B3 et le facteur en B4. Les ingrédients commencent à la ligne 7, avec la quantité en B et le prix en D.',
        {
          steps: [
            ['Facteur : =B3/B2', 'De 10 à 25 portions, cela donne 2,5.'],
            [
              'Nécessaire : =B7*$B$4',
              'Les dollars bloquent le facteur quand tu étires la formule. Les oublier est l’erreur numéro un.'
            ],
            ['Coût : =B7*D7', 'Additionne avec =SOMME(E7:E26) et divise par B2 pour le coût par portion.']
          ]
        },
        {
          tip: [
            'Sépare la quantité et l’unité',
            'Si tu écris « 1,5 kg » dans une case, c’est du texte et Excel ne calcule pas. Mets le nombre dans une colonne et kg dans la suivante.'
          ]
        }
      ],
      [
        'Ce qu’Excel fait bien',
        'Ne jette pas un bon fichier parce que quelqu’un dit qu’il existe plus moderne.',
        [
          'Une seule personne gère tout, le plus souvent devant un ordinateur.',
          'Tu as quelques dizaines de recettes, pas des centaines.',
          'Tu veux surtout calculer : portions, coûts, budget d’une réception.',
          'Tu veux être libre de la mise en page.'
        ]
      ],
      [
        'Six signes que tu as dépassé Excel',
        'Si tu en reconnais trois ou plus, le fichier te prend désormais du temps au lieu d’en gagner.',
        {
          check: [
            'Il existe un « recettes_final_NOUVEAU2.xlsx »',
            'Les cuisiniers photographient l’écran pour emporter la recette',
            'Une formule a été écrasée et personne ne sait depuis quand',
            'Les allergènes sont dans un autre fichier, ou nulle part',
            'Si ton fond change, tu corriges douze recettes à la main',
            'Sur un téléphone, c’est illisible'
          ]
        }
      ],
      [
        'Excel ou logiciel de recettes ?',
        'Côte à côte, sans discours commercial.',
        {
          head: ['Ce qu’il te faut', 'Excel', 'Logiciel de recettes'],
          rows: [
            ['Convertir les portions', 'Oui, si les formules sont justes', 'Oui'],
            ['Mise en page libre, calculs maison', 'Oui', 'Limité'],
            ['Une version valable pour l’équipe', 'Difficile', 'Oui'],
            ['Lire sur téléphone en cuisine', 'Non', 'Oui'],
            ['Allergènes via les recettes de base', 'À construire soi-même', 'Oui'],
            ['Droits par personne', 'Limités', 'Oui'],
            ['Coût', 'Souvent déjà là', 'De gratuit à quelques euros par mois']
          ],
          note: 'Les logiciels diffèrent. La colonne de droite vaut pour Savour ; pour les autres, pose la question.'
        },
        'Les critères de choix sont dans [choisir une appli de recettes pour ton restaurant](@post:en/blog/choosing-a-recipe-app).'
      ],
      [
        'Changer sans tout retaper',
        'Ton travail dans Excel n’est pas perdu. Savour lit directement les fichiers .xlsx, et chaque feuille devient une catégorie.',
        {
          steps: [
            ['Range une bonne fois', 'Une version par recette, les vieilles feuilles dehors.'],
            [
              'Choisis le fichier dans Savour',
              'Sous Ajouter une recette, à Excel. Gratuit jusqu’à 100 recettes. Du modèle ci-dessus, Savour ne reprend que la recette, pas les cases de calcul.'
            ],
            ['Vérifie', 'Tu vois chaque recette avant de l’enregistrer.'],
            ['Garde ton fichier Excel', 'Ton fichier ne change pas : tu peux toujours revenir.']
          ]
        },
        'Word, PDF et photos aussi : voir [importer une recette depuis un PDF, une photo ou un lien](@post:en/blog/import-recipes-from-pdf-photo-url).'
      ],
      [
        'Questions fréquentes',
        'Des réponses courtes, faciles à retrouver.',
        {
          faq: [
            [
              'Le modèle fonctionne-t-il dans Google Sheets ?',
              'Oui, importe le fichier et ouvre-le comme feuille de calcul. Il ne contient que des formules simples, sans macro.'
            ],
            ['Est-il vraiment gratuit ?', 'Oui. Sans compte et sans adresse e-mail. Modifie-le comme tu veux.'],
            [
              'Comment calculer le prix de vente ?',
              'Divise le coût par portion par ton pourcentage de food cost. Le [calculateur gratuit](@tool:foodcost) le fait pour toi, TVA comprise.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Envie de voir ce que ton dossier Excel peut devenir ? Fais d’abord un tour dans la [démo](@demo), sans compte.'
  }
};
