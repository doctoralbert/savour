// Uitbreiding van de functiepagina's, groep 1 (27 december 2026): foodcost, menu's, receptendatabase en organiseren, in
// vijf talen. Onderwerpen gekozen op de zoektermen in Search Console (foodcost berekenen, recepten database software,
// Rezeptverwaltung Großküche, gestión digital de recetas, recipe management software). Geen verzonnen klanten;
// bedragen zijn rekenvoorbeelden en staan ook zo in de tekst. tools/build-seo.mjs voegt de secties toe (bij foodcost en
// menus vóór "Savour Pro") en de vragen bij de rest. kop: titel en beschrijving voor Google. Links als code: @post:, @feature:, @audience:,
// @tool:, @service, @list, @demo (richLink in build-seo).
export const GROEP1 = {
  foodcost: {
    nl: {
      kop: {
        title: 'Foodcost berekenen: kostprijsberekening horeca',
        desc: 'Foodcost berekenen vanuit je eigen recepten: kostprijs per portie, verkoopprijs en marge. Meteen met ruim 1.000 richtprijzen, daarna met je eigen inkoopprijzen.'
      },
      faq: [
        [
          'Hoe bereken je de foodcost van een gerecht?',
          'Deel de kostprijs van het gerecht door de verkoopprijs zonder btw en vermenigvuldig met 100. Kost een bord € 4,90 en vraag je € 17,50 zonder btw, dan is je foodcost 28%.'
        ],
        [
          'Wat is een goed foodcost-percentage?',
          'Er is geen getal dat voor elke zaak klopt; het hangt af van je concept, je personeel en je huur. Savour begint met een doel van 30%. Dat pas je zelf aan.'
        ]
      ],
      sections: [
        [
          'Kostprijsberekening in de horeca: een voorbeeld',
          'De kostprijs van een gerecht is alles wat er op het bord ligt, inclusief wat je bij het schoonmaken weggooit. Neem een bord zeebaars met beurre blanc, venkel en aardappel. De beurre blanc is een eigen recept; daarvan telt alleen de 50 ml die op het bord gaat.',
          {
            head: ['Component', 'Per bord', 'Inkoopprijs', 'Opbrengst', 'Kosten'],
            rows: [
              ['Zeebaarsfilet', '140 g', '€ 26,00/kg', '100%', '€ 3,64'],
              ['Beurre blanc (basisrecept)', '50 ml', '€ 9,00/l', '100%', '€ 0,45'],
              ['Venkel', '120 g', '€ 3,50/kg', '80%', '€ 0,53'],
              ['Aardappel', '100 g', '€ 1,50/kg', '85%', '€ 0,18'],
              ['Olie en kruiden', 'vast bedrag', '–', '–', '€ 0,10'],
              ['Totaal per bord', '', '', '', '€ 4,90']
            ],
            note: 'Rekenvoorbeeld: de prijzen zijn verzonnen om de som te laten zien.'
          },
          {
            example: [
              'Van kostprijs naar verkoopprijs',
              [
                'Doel: 28% foodcost',
                '4,90 ÷ 0,28 = € 17,50 zonder btw',
                'Met 9% btw: € 19,08 op de kaart',
                'Marge per bord: 17,50 − 4,90 = € 12,60'
              ]
            ]
          },
          'De formules stap voor stap staan in [foodcost berekenen](@post:en/blog/how-to-calculate-food-cost). Wat je daarna vraagt, lees je in [verkoopprijs berekenen](@post:en/blog/free-food-cost-calculator).'
        ],
        [
          'Excel of een foodcost-programma?',
          'Een spreadsheet werkt prima voor tien gerechten. Het gaat mis zodra je kaart wisselt: het recept staat in een ander bestand dan de som, en een nieuwe boterprijs moet je op elke regel zelf aanpassen. In Savour is het recept zelf de berekening.',
          {
            head: ['', 'Excel', 'Savour'],
            rows: [
              ['Boter wordt duurder', 'Elk blad nalopen', 'Eén prijs aanpassen, alle gerechten rekenen mee'],
              ['Saus verandert', 'Recept én som bijwerken', 'Alleen het recept'],
              ['Nieuw gerecht', 'Alles opnieuw intypen', 'Bestaande recepten koppelen'],
              ['In de keuken bekijken', 'Lastig op een telefoon', 'Op elk apparaat']
            ]
          },
          'Wil je eerst één gerecht narekenen? Dat kan met de [gratis foodcost-calculator](@tool:foodcost), zonder account.'
        ],
        [
          'Zo begin je: van recept naar kostprijs',
          'Je hoeft niet je hele kaart in één keer te doen. Begin met de gerechten die je het vaakst verkoopt; daar scheelt een fout het meest.',
          {
            steps: [
              [
                'Zet je recepten in Savour',
                'Uit Word, Excel, PDF of met een foto: [recepten digitaliseren](@feature:digitise).'
              ],
              [
                'Geef elk basisrecept een opbrengst',
                'Hoeveel liter of kilo komt eruit? Zonder opbrengst kan niemand terugrekenen naar een portie.'
              ],
              ['Bouw het gerecht op', 'Koppel de componenten en vul in hoeveel er per bord op gaat.'],
              [
                'Vervang de duurste richtprijzen',
                'Vlees, vis, boter en kaas bepalen meestal het bedrag. Zet daar je eigen inkoopprijs bij.'
              ],
              ['Kies je doel', 'Savour zegt welke verkoopprijs erbij hoort en wat je per bord overhoudt.']
            ]
          }
        ],
        [
          'Waar de berekening vaak misgaat',
          'Een foodcost die op papier klopt en in de kassa niet, heeft bijna altijd een van deze oorzaken.',
          {
            check: [
              '**Snijverlies vergeten.** Van een kilo venkel houd je geen kilo over. Vul de opbrengst na schoonmaken in.',
              '**Met btw gerekend.** Reken inkoop en verkoop allebei zonder btw.',
              '**Garnituur en olie niet meegeteld.** Kleine posten, maar op elk bord.',
              '**Porties op gevoel.** Zonder [standaardrecepturen](@post:en/blog/standardised-recipes) is elk bord anders.',
              '**Oude prijzen.** Lees af en toe een pakbon in, dan blijft het kloppen.',
              '**Stuks zonder gewicht.** Hoe zwaar is een ei zonder schaal? Zie [gewichten per stuk](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
            ]
          }
        ],
        [
          'Van losse gerechten naar je hele kaart',
          'Eén gerecht mag best een hogere foodcost hebben, als de rest van de kaart het opvangt. Daarom rekent Savour ook per [menu](@feature:menus): je ziet welke gerechten de marge dragen en welke niet. Hoe inkoop zich verhoudt tot personeel en huur, staat met bronnen in [wat kost een restaurant](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Food cost software for restaurants, from your recipes',
        desc: 'Work out food cost from your own recipes: cost per portion, selling price and margin. Starts with over 1,000 guide prices, then uses your own purchase prices.'
      },
      faq: [
        [
          'How do you calculate the food cost of a dish?',
          'Divide the cost of the dish by the selling price without VAT and multiply by 100. If a plate costs €4.90 and you charge €17.50 without VAT, your food cost is 28%.'
        ],
        [
          'What is a good food cost percentage?',
          'No single number is right for every place; it depends on your concept, staff and rent. Savour starts with a target of 30%, which you can change.'
        ]
      ],
      sections: [
        [
          'Food costing: a worked example',
          'The cost of a dish is everything on the plate, including what you trim away. Take sea bass with beurre blanc, fennel and potato. The beurre blanc is a recipe of its own; only the 50 ml that goes on the plate counts.',
          {
            head: ['Component', 'Per plate', 'Purchase price', 'Yield', 'Cost'],
            rows: [
              ['Sea bass fillet', '140 g', '€26.00/kg', '100%', '€3.64'],
              ['Beurre blanc (base recipe)', '50 ml', '€9.00/l', '100%', '€0.45'],
              ['Fennel', '120 g', '€3.50/kg', '80%', '€0.53'],
              ['Potato', '100 g', '€1.50/kg', '85%', '€0.18'],
              ['Oil and seasoning', 'fixed amount', '–', '–', '€0.10'],
              ['Total per plate', '', '', '', '€4.90']
            ],
            note: 'An example: the prices are made up to show the sum.'
          },
          {
            example: [
              'From cost to selling price',
              [
                'Target: 28% food cost',
                '4.90 ÷ 0.28 = €17.50 excluding VAT',
                'With 20% VAT: €21.00 on the menu',
                'Margin per plate: 17.50 − 4.90 = €12.60'
              ]
            ]
          },
          'The formulas are explained step by step in [how to calculate food cost](@post:en/blog/how-to-calculate-food-cost). What to charge next is in [from cost to menu price](@post:en/blog/free-food-cost-calculator).'
        ],
        [
          'Spreadsheet or food cost software?',
          'A spreadsheet is fine for ten dishes. It goes wrong when the menu changes: the recipe lives in one file and the sum in another, and a new butter price has to be updated line by line. In Savour the recipe is the calculation.',
          {
            head: ['', 'Spreadsheet', 'Savour'],
            rows: [
              ['Butter gets more expensive', 'Check every sheet', 'Change one price, every dish follows'],
              ['The sauce changes', 'Update recipe and sum', 'Only the recipe'],
              ['A new dish', 'Type everything again', 'Link existing recipes'],
              ['Looking it up in the kitchen', 'Awkward on a phone', 'On any device']
            ]
          },
          'Just want to check one dish? Use the [free food cost calculator](@tool:foodcost), no account needed.'
        ],
        [
          'How to start: from recipe to cost',
          'You do not have to do the whole menu at once. Start with the dishes you sell most; that is where a mistake costs most.',
          {
            steps: [
              [
                'Get your recipes into Savour',
                'From Word, Excel, PDF or a photo: [digitise recipes](@feature:digitise).'
              ],
              [
                'Give every base recipe a yield',
                'How many litres or kilos does it make? Without a yield nobody can work back to a portion.'
              ],
              ['Build the dish', 'Link the components and enter how much goes on each plate.'],
              [
                'Replace the most expensive guide prices',
                'Meat, fish, butter and cheese usually decide the total. Enter your own purchase price there.'
              ],
              ['Choose your target', 'Savour shows the selling price that goes with it and what you keep per plate.']
            ]
          }
        ],
        [
          'Where the calculation often goes wrong',
          'When food cost is right on paper but not in the till, it is nearly always one of these.',
          {
            check: [
              '**Trim forgotten.** A kilo of fennel does not leave a kilo. Enter the yield after cleaning.',
              '**VAT included.** Calculate purchases and sales both without VAT.',
              '**Garnish and oil left out.** Small amounts, but on every plate.',
              '**Portions by feel.** Without [standardised recipes](@post:en/blog/standardised-recipes) every plate is different.',
              '**Old prices.** Read in a delivery note now and then to keep it right.',
              '**Pieces without a weight.** What does an egg weigh without its shell? See [weights per piece](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
            ]
          }
        ],
        [
          'From single dishes to the whole menu',
          'One dish can have a higher food cost if the rest of the menu makes up for it. That is why Savour also calculates per [menu](@feature:menus): you see which dishes carry the margin and which do not. How purchasing compares with staff and rent is covered, with sources, in [what a restaurant costs](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Wareneinsatz berechnen: Kalkulation für die Gastronomie',
        desc: 'Wareneinsatz aus deinen eigenen Rezepten berechnen: Kosten pro Portion, Verkaufspreis und Marge. Sofort mit über 1.000 Richtpreisen, dann mit deinen Preisen.'
      },
      faq: [
        [
          'Wie berechnet man den Wareneinsatz eines Gerichts?',
          'Teile die Kosten des Gerichts durch den Verkaufspreis ohne MwSt. und multipliziere mit 100. Kostet ein Teller 4,90 € und verlangst du 17,50 € ohne MwSt., liegt der Wareneinsatz bei 28 %.'
        ],
        [
          'Was ist ein guter Wareneinsatz?',
          'Eine Zahl, die für jeden Betrieb stimmt, gibt es nicht; es hängt von Konzept, Personal und Miete ab. Savour beginnt mit einem Ziel von 30 %, das du selbst änderst.'
        ]
      ],
      sections: [
        [
          'Gerichte kalkulieren: ein Rechenbeispiel',
          'Die Kosten eines Gerichts sind alles, was auf dem Teller liegt, samt dem, was beim Putzen wegfällt. Nimm Wolfsbarsch mit Beurre blanc, Fenchel und Kartoffel. Die Beurre blanc ist ein eigenes Rezept; davon zählen nur die 50 ml auf dem Teller.',
          {
            head: ['Komponente', 'Pro Teller', 'Einkaufspreis', 'Ausbeute', 'Kosten'],
            rows: [
              ['Wolfsbarschfilet', '140 g', '26,00 €/kg', '100 %', '3,64 €'],
              ['Beurre blanc (Grundrezept)', '50 ml', '9,00 €/l', '100 %', '0,45 €'],
              ['Fenchel', '120 g', '3,50 €/kg', '80 %', '0,53 €'],
              ['Kartoffel', '100 g', '1,50 €/kg', '85 %', '0,18 €'],
              ['Öl und Gewürze', 'fester Betrag', '–', '–', '0,10 €'],
              ['Summe pro Teller', '', '', '', '4,90 €']
            ],
            note: 'Rechenbeispiel: Die Preise sind erfunden, um den Rechenweg zu zeigen.'
          },
          {
            example: [
              'Vom Wareneinsatz zum Verkaufspreis',
              [
                'Ziel: 28 % Wareneinsatz',
                '4,90 ÷ 0,28 = 17,50 € ohne MwSt.',
                'Mit 7 % MwSt.: 18,73 € auf der Karte',
                'Marge pro Teller: 17,50 − 4,90 = 12,60 €'
              ]
            ]
          },
          'Die Formeln Schritt für Schritt findest du in [Wareneinsatz berechnen](@post:en/blog/how-to-calculate-food-cost), den Weg zum Kartenpreis in [Verkaufspreis berechnen](@post:en/blog/free-food-cost-calculator).'
        ],
        [
          'Excel oder Kalkulationssoftware?',
          'Für zehn Gerichte reicht eine Tabelle. Schwierig wird es beim Kartenwechsel: Das Rezept liegt in einer Datei, die Rechnung in einer anderen, und einen neuen Butterpreis trägst du Zeile für Zeile nach. In Savour ist das Rezept selbst die Kalkulation.',
          {
            head: ['', 'Excel', 'Savour'],
            rows: [
              ['Butter wird teurer', 'Jedes Blatt prüfen', 'Einen Preis ändern, alle Gerichte rechnen mit'],
              ['Die Sauce ändert sich', 'Rezept und Rechnung anpassen', 'Nur das Rezept'],
              ['Neues Gericht', 'Alles neu eintippen', 'Vorhandene Rezepte verknüpfen'],
              ['In der Küche nachsehen', 'Umständlich auf dem Handy', 'Auf jedem Gerät']
            ]
          },
          'Du willst nur ein Gericht nachrechnen? Dafür gibt es den [kostenlosen Wareneinsatz-Rechner](@tool:foodcost), ohne Konto.'
        ],
        [
          'So fängst du an: vom Rezept zur Kalkulation',
          'Du musst nicht die ganze Karte auf einmal kalkulieren. Beginne mit den Gerichten, die du am häufigsten verkaufst; dort kostet ein Fehler am meisten.',
          {
            steps: [
              [
                'Rezepte in Savour holen',
                'Aus Word, Excel, PDF oder per Foto: [Rezepte digitalisieren](@feature:digitise).'
              ],
              [
                'Jedem Grundrezept eine Ausbeute geben',
                'Wie viele Liter oder Kilo ergibt es? Ohne Ausbeute lässt sich nichts auf die Portion zurückrechnen.'
              ],
              ['Das Gericht aufbauen', 'Verknüpfe die Komponenten und trag ein, wie viel auf den Teller kommt.'],
              [
                'Die teuersten Richtpreise ersetzen',
                'Fleisch, Fisch, Butter und Käse bestimmen meist die Summe. Trag dort deinen Einkaufspreis ein.'
              ],
              ['Dein Ziel wählen', 'Savour nennt den passenden Verkaufspreis und was dir pro Teller bleibt.']
            ]
          }
        ],
        [
          'Wo die Kalkulation oft schiefgeht',
          'Stimmt der Wareneinsatz auf dem Papier, aber nicht in der Kasse, liegt es fast immer an einem dieser Punkte.',
          {
            check: [
              '**Putzverlust vergessen.** Von einem Kilo Fenchel bleibt kein Kilo übrig. Trag die Ausbeute nach dem Putzen ein.',
              '**Mit MwSt. gerechnet.** Rechne Einkauf und Verkauf beide ohne MwSt.',
              '**Garnitur und Öl fehlen.** Kleine Posten, aber auf jedem Teller.',
              '**Portionen nach Gefühl.** Ohne [Standardrezepturen](@post:en/blog/standardised-recipes) ist jeder Teller anders.',
              '**Alte Preise.** Lies ab und zu einen Lieferschein ein, dann stimmt es weiter.',
              '**Stückware ohne Gewicht.** Wie viel wiegt ein Ei ohne Schale? Siehe [Gewichte pro Stück](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
            ]
          }
        ],
        [
          'Vom einzelnen Gericht zur ganzen Karte',
          'Ein Gericht darf einen höheren Wareneinsatz haben, wenn der Rest der Karte es auffängt. Deshalb rechnet Savour auch pro [Menü](@feature:menus): Du siehst, welche Gerichte die Marge tragen und welche nicht. Wie sich Einkauf zu Personal und Miete verhält, steht mit Quellen in [Was kostet ein Restaurant](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Escandallo de platos: calcula el coste de tus recetas',
        desc: 'Haz el escandallo desde tus propias recetas: coste por ración, precio de venta y margen. Empieza con más de 1.000 precios orientativos y sigue con los tuyos.'
      },
      faq: [
        [
          '¿Cómo se calcula el food cost de un plato?',
          'Divide el coste del plato entre el precio de venta sin IVA y multiplica por 100. Si un plato cuesta 4,90 € y cobras 17,50 € sin IVA, tu food cost es del 28 %.'
        ],
        [
          '¿Qué food cost es bueno?',
          'No hay una cifra válida para todos los locales; depende del concepto, del personal y del alquiler. Savour empieza con un objetivo del 30 %, que puedes cambiar.'
        ]
      ],
      sections: [
        [
          'Cómo hacer un escandallo: ejemplo',
          'El coste de un plato es todo lo que hay en él, incluido lo que se pierde al limpiar. Toma una lubina con beurre blanc, hinojo y patata. La beurre blanc es una receta propia; solo cuentan los 50 ml que van al plato.',
          {
            head: ['Componente', 'Por plato', 'Precio de compra', 'Rendimiento', 'Coste'],
            rows: [
              ['Filete de lubina', '140 g', '26,00 €/kg', '100 %', '3,64 €'],
              ['Beurre blanc (receta base)', '50 ml', '9,00 €/l', '100 %', '0,45 €'],
              ['Hinojo', '120 g', '3,50 €/kg', '80 %', '0,53 €'],
              ['Patata', '100 g', '1,50 €/kg', '85 %', '0,18 €'],
              ['Aceite y condimentos', 'importe fijo', '–', '–', '0,10 €'],
              ['Total por plato', '', '', '', '4,90 €']
            ],
            note: 'Es un ejemplo: los precios son inventados para mostrar el cálculo.'
          },
          {
            example: [
              'Del coste al precio de venta',
              [
                'Objetivo: 28 % de food cost',
                '4,90 ÷ 0,28 = 17,50 € sin IVA',
                'Con 10 % de IVA: 19,25 € en la carta',
                'Margen por plato: 17,50 − 4,90 = 12,60 €'
              ]
            ]
          },
          'Las fórmulas paso a paso están en [cómo calcular el food cost](@post:en/blog/how-to-calculate-food-cost). Y para poner el precio, lee [calcular el precio de venta](@post:en/blog/free-food-cost-calculator).'
        ],
        [
          '¿Excel o un programa de escandallos?',
          'Una hoja de cálculo basta para diez platos. El problema llega al cambiar la carta: la receta está en un archivo y la cuenta en otro, y el nuevo precio de la mantequilla hay que cambiarlo línea a línea. En Savour, la propia receta es el escandallo.',
          {
            head: ['', 'Excel', 'Savour'],
            rows: [
              ['Sube la mantequilla', 'Revisar cada hoja', 'Cambias un precio y se recalculan todos los platos'],
              ['Cambia la salsa', 'Actualizar receta y cuenta', 'Solo la receta'],
              ['Un plato nuevo', 'Teclear todo otra vez', 'Vincular recetas que ya tienes'],
              ['Consultarlo en cocina', 'Incómodo en el móvil', 'En cualquier dispositivo']
            ]
          },
          '¿Solo quieres comprobar un plato? Usa la [calculadora de food cost gratuita](@tool:foodcost), sin cuenta.'
        ],
        [
          'Por dónde empezar: de la receta al coste',
          'No hace falta hacer toda la carta de una vez. Empieza por los platos que más vendes; ahí es donde más cuesta un error.',
          {
            steps: [
              [
                'Pasa tus recetas a Savour',
                'Desde Word, Excel, PDF o una foto: [digitalizar recetas](@feature:digitise).'
              ],
              [
                'Pon un rendimiento a cada receta base',
                '¿Cuántos litros o kilos salen? Sin ese dato nadie puede calcular la ración.'
              ],
              ['Monta el plato', 'Vincula los componentes e indica cuánto va en cada plato.'],
              [
                'Sustituye los precios orientativos más caros',
                'Carne, pescado, mantequilla y queso suelen decidir el total. Pon ahí tu precio de compra.'
              ],
              ['Elige tu objetivo', 'Savour te dice el precio de venta que corresponde y lo que te queda por plato.']
            ]
          }
        ],
        [
          'Errores habituales en un escandallo',
          'Si el coste cuadra en el papel pero no en la caja, casi siempre es por uno de estos motivos.',
          {
            check: [
              '**Olvidar la merma.** De un kilo de hinojo no queda un kilo. Indica el rendimiento después de limpiar.',
              '**Calcular con IVA.** Compras y ventas, siempre sin IVA.',
              '**No contar guarnición ni aceite.** Son importes pequeños, pero están en todos los platos.',
              '**Raciones a ojo.** Sin [recetas estandarizadas](@post:en/blog/standardised-recipes) cada plato sale distinto.',
              '**Precios antiguos.** Lee un albarán de vez en cuando y seguirá cuadrando.',
              '**Unidades sin peso.** ¿Cuánto pesa un huevo sin cáscara? Mira los [pesos por unidad](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
            ]
          }
        ],
        [
          'De platos sueltos a toda la carta',
          'Un plato puede tener un food cost más alto si el resto de la carta lo compensa. Por eso Savour también calcula por [carta](@feature:menus): ves qué platos sostienen el margen y cuáles no. Cómo se reparten compras, personal y alquiler lo tienes, con fuentes, en [cuánto cuesta un restaurante](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Calcul du food cost et du coût de revient d’une recette',
        desc: 'Calcule ton food cost à partir de tes recettes : coût par portion, prix de vente et marge. Avec plus de 1 000 prix indicatifs, puis tes propres prix d’achat.'
      },
      faq: [
        [
          'Comment calculer le food cost d’un plat ?',
          'Divise le coût du plat par le prix de vente hors taxes et multiplie par 100. Si une assiette coûte 4,90 € et que tu la vends 17,50 € HT, ton food cost est de 28 %.'
        ],
        [
          'Quel est un bon food cost ?',
          'Aucun chiffre ne convient à tous les établissements ; cela dépend du concept, du personnel et du loyer. Savour part d’un objectif de 30 %, que tu peux changer.'
        ]
      ],
      sections: [
        [
          'Calculer le coût d’une recette : un exemple',
          'Le coût d’un plat, c’est tout ce qui est dans l’assiette, y compris ce que tu perds à l’épluchage. Prends un bar au beurre blanc, fenouil et pomme de terre. Le beurre blanc est une recette à part ; seuls les 50 ml servis comptent.',
          {
            head: ['Composant', 'Par assiette', 'Prix d’achat', 'Rendement', 'Coût'],
            rows: [
              ['Filet de bar', '140 g', '26,00 €/kg', '100 %', '3,64 €'],
              ['Beurre blanc (recette de base)', '50 ml', '9,00 €/l', '100 %', '0,45 €'],
              ['Fenouil', '120 g', '3,50 €/kg', '80 %', '0,53 €'],
              ['Pomme de terre', '100 g', '1,50 €/kg', '85 %', '0,18 €'],
              ['Huile et assaisonnement', 'montant fixe', '–', '–', '0,10 €'],
              ['Total par assiette', '', '', '', '4,90 €']
            ],
            note: 'C’est un exemple : les prix sont inventés pour montrer le calcul.'
          },
          {
            example: [
              'Du coût au prix de vente',
              [
                'Objectif : 28 % de food cost',
                '4,90 ÷ 0,28 = 17,50 € HT',
                'Avec 10 % de TVA : 19,25 € sur la carte',
                'Marge par assiette : 17,50 − 4,90 = 12,60 €'
              ]
            ]
          },
          'Les formules pas à pas sont dans [calculer son food cost](@post:en/blog/how-to-calculate-food-cost). Pour fixer le prix ensuite, lis [calculer le prix de vente](@post:en/blog/free-food-cost-calculator).'
        ],
        [
          'Excel ou logiciel de food cost ?',
          'Un tableur suffit pour dix plats. Ça se complique au changement de carte : la recette est dans un fichier, le calcul dans un autre, et le nouveau prix du beurre se corrige ligne par ligne. Dans Savour, la recette est elle-même le calcul.',
          {
            head: ['', 'Excel', 'Savour'],
            rows: [
              ['Le beurre augmente', 'Vérifier chaque feuille', 'Un seul prix à changer, tous les plats suivent'],
              ['La sauce change', 'Corriger la recette et le calcul', 'Seulement la recette'],
              ['Un nouveau plat', 'Tout ressaisir', 'Lier des recettes existantes'],
              ['Le consulter en cuisine', 'Peu pratique sur un téléphone', 'Sur tous les appareils']
            ]
          },
          'Tu veux juste vérifier un plat ? Utilise le [calculateur de food cost gratuit](@tool:foodcost), sans compte.'
        ],
        [
          'Par où commencer : de la recette au coût',
          'Inutile de faire toute la carte d’un coup. Commence par les plats que tu vends le plus ; c’est là qu’une erreur coûte le plus cher.',
          {
            steps: [
              [
                'Mets tes recettes dans Savour',
                'Depuis Word, Excel, PDF ou une photo : [numériser ses recettes](@feature:digitise).'
              ],
              [
                'Donne un rendement à chaque recette de base',
                'Combien de litres ou de kilos obtiens-tu ? Sans rendement, impossible de revenir à la portion.'
              ],
              ['Construis le plat', 'Lie les composants et indique la quantité par assiette.'],
              [
                'Remplace les prix indicatifs les plus élevés',
                'Viande, poisson, beurre et fromage font souvent le total. Mets-y ton prix d’achat.'
              ],
              ['Choisis ton objectif', 'Savour donne le prix de vente correspondant et ce qu’il te reste par assiette.']
            ]
          }
        ],
        [
          'Les erreurs fréquentes',
          'Quand le food cost est juste sur le papier mais pas en caisse, c’est presque toujours pour une de ces raisons.',
          {
            check: [
              '**Les pertes oubliées.** D’un kilo de fenouil, il ne reste pas un kilo. Indique le rendement après parage.',
              '**Un calcul TTC.** Achats et ventes se calculent hors taxes.',
              '**La garniture et l’huile oubliées.** De petits montants, mais dans chaque assiette.',
              '**Des portions à l’œil.** Sans [recettes standardisées](@post:en/blog/standardised-recipes), chaque assiette est différente.',
              '**Des prix anciens.** Lis un bon de livraison de temps en temps et le calcul reste juste.',
              '**Des pièces sans poids.** Combien pèse un œuf sans coquille ? Vois les [poids par pièce](@post:en/blog/how-much-does-an-egg-weigh-without-shell).'
            ]
          }
        ],
        [
          'Du plat à toute la carte',
          'Un plat peut avoir un food cost plus élevé si le reste de la carte compense. C’est pourquoi Savour calcule aussi par [carte](@feature:menus) : tu vois quels plats portent la marge et lesquels non. La part des achats, du personnel et du loyer est détaillée, sources à l’appui, dans [combien coûte un restaurant](@post:en/blog/restaurant-costs-and-margins).'
        ]
      ]
    }
  },
  menus: {
    nl: {
      kop: {
        title: 'Menukaart maken voor je restaurant, met kostprijs',
        desc: 'Bouw je menukaart of gangenmenu op uit je eigen recepten. Per gerecht de kostprijs, de mep-lijst per partie en een allergenenkaart voor de bediening.'
      },
      faq: [
        [
          'Kan ik één recept in meer gerechten gebruiken?',
          'Ja. Je jus kan bij drie gerechten staan. Pas je het recept aan, dan rekenen al die gerechten mee.'
        ]
      ],
      sections: [
        [
          'Een menukaart opbouwen in vijf stappen',
          'Of je nu een nieuwe seizoenskaart schrijft of één gerecht vervangt: de volgorde blijft hetzelfde.',
          {
            steps: [
              [
                'Begin bij wat je al hebt',
                'Zoek in je [receptendatabase](@feature:cloud) op het product van het seizoen. Vaak ligt de helft van een gerecht er al.'
              ],
              ['Zet de gerechten neer', 'Eerst de namen en de volgorde. De componenten mogen later.'],
              [
                'Vul de componenten in',
                'Koppel saus, garnituur en hoofdproduct aan je recepten, met de hoeveelheid per bord.'
              ],
              [
                'Kijk naar de cijfers',
                'Klopt de [kostprijs](@feature:foodcost) bij de prijs die je wilt vragen? Pas dan de portie, de garnituur of de prijs aan.'
              ],
              ['Zet het klaar voor de keuken', 'Maak de [mep-lijsten](@feature:mep) en print de allergenenkaart.']
            ]
          }
        ],
        [
          'Kaart in balans: waar je op let',
          'Een goede kaart is niet alleen lekker, maar ook te maken op een drukke zaterdag. Loop deze punten na voordat je hem laat drukken.',
          {
            check: [
              'Zijn de gerechten verdeeld over de partijen, of hangt alles aan één kok?',
              'Gebruik je dure producten op meer plekken, zodat er minder overblijft?',
              'Zit er per gang iets in zonder vlees, zonder gluten en zonder melk?',
              'Houden de gerechten met een hoge kostprijs genoeg euro’s over? Zie [verkoopprijs berekenen](@post:en/blog/free-food-cost-calculator).',
              'Weet de bediening welke allergenen erin zitten? Zie [de regels voor allergenen](@post:en/blog/allergen-information-rules-restaurants).'
            ]
          }
        ],
        [
          'Voorbeeld: één gerecht, alles in één keer',
          'Stel, je zet eendenborst met rode biet en jus op de kaart. De jus en de bietencrème zijn eigen recepten, de eend koop je in.',
          {
            head: ['Component', 'Partie', 'Wat Savour ermee doet'],
            rows: [
              ['Eendenborst', 'Vlees', 'Telt mee in de kostprijs per bord'],
              ['Bietencrème (recept)', 'Garde-manger', 'Komt op de mep-lijst; melk komt op de allergenenkaart'],
              ['Eendenjus (recept)', 'Saucier', 'Ook de selderij uit de fond telt mee bij de allergenen']
            ]
          },
          'Verander je later de bietencrème, dan rekenen kostprijs en allergenen vanzelf mee. Je past dus nooit drie lijstjes aan.'
        ],
        [
          'Gangenmenu voor een groep of event',
          'Bij een groep tel je niet borden, maar couverts. Vul het aantal in op de mep-lijst en Savour rekent per onderdeel uit wat er klaar moet staan. De recepten zelf reken je om met [opschalen](@feature:scale). Werk je vooral op locatie? Kijk dan bij [Savour voor cateraars](@audience:catering).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Restaurant menu planning software, from your recipes',
        desc: 'Build your à la carte or set menu from your own recipes. For every dish the cost, a prep list per section and an allergen card for the front of house.'
      },
      faq: [
        [
          'Can I use one recipe in several dishes?',
          'Yes. Your jus can be part of three dishes. Change the recipe and all of them follow.'
        ]
      ],
      sections: [
        [
          'Building a menu in five steps',
          'Whether you write a new seasonal menu or replace a single dish, the order is the same.',
          {
            steps: [
              [
                'Start with what you have',
                'Search your [recipe database](@feature:cloud) for this season’s produce. Half a dish is often there already.'
              ],
              ['Put the dishes down', 'Names and order first. The components can wait.'],
              [
                'Add the components',
                'Link sauce, garnish and main product to your recipes, with the amount per plate.'
              ],
              [
                'Look at the numbers',
                'Does the [food cost](@feature:foodcost) fit the price you want to charge? If not, change the portion, the garnish or the price.'
              ],
              ['Get the kitchen ready', 'Make the [prep lists](@feature:mep) and print the allergen card.']
            ]
          }
        ],
        [
          'A balanced menu: what to check',
          'A good menu is not only delicious, it can also be cooked on a busy Saturday. Go through these points before it goes to print.',
          {
            check: [
              'Are the dishes spread across the sections, or does it all depend on one cook?',
              'Do you use expensive products in more than one place, so less is left over?',
              'Does every course have something without meat, without gluten and without milk?',
              'Do dishes with a high cost still leave enough money per plate? See [from cost to menu price](@post:en/blog/free-food-cost-calculator).',
              'Does the front of house know which allergens are in there? See [allergen rules for restaurants](@post:en/blog/allergen-information-rules-restaurants).'
            ]
          }
        ],
        [
          'Example: one dish, everything at once',
          'Say you put duck breast with beetroot and jus on the menu. The jus and the beetroot cream are your own recipes; the duck you buy in.',
          {
            head: ['Component', 'Section', 'What Savour does with it'],
            rows: [
              ['Duck breast', 'Meat', 'Counts towards the cost per plate'],
              ['Beetroot cream (recipe)', 'Garde manger', 'Goes on the prep list; milk goes on the allergen card'],
              ['Duck jus (recipe)', 'Saucier', 'The celery in the stock counts for the allergens too']
            ]
          },
          'Change the beetroot cream later and the cost and allergens follow. You never update three separate lists.'
        ],
        [
          'Set menus for groups and events',
          'For a group you count covers, not plates. Enter the number on the prep list and Savour works out how much of each item has to be ready. Scale the recipes themselves with [recipe scaling](@feature:scale). Mostly working on location? See [Savour for caterers](@audience:catering).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Speisekarte erstellen: Menüplanung mit Kalkulation',
        desc: 'Baue Speisekarte oder Gängemenü aus deinen eigenen Rezepten. Pro Gericht der Wareneinsatz, die MEP-Liste pro Posten und eine Allergenkarte für den Service.'
      },
      faq: [
        [
          'Kann ich ein Rezept in mehreren Gerichten verwenden?',
          'Ja. Deine Jus kann zu drei Gerichten gehören. Änderst du das Rezept, rechnen alle drei mit.'
        ]
      ],
      sections: [
        [
          'Eine Speisekarte aufbauen in fünf Schritten',
          'Ob neue Saisonkarte oder nur ein neues Gericht: Die Reihenfolge bleibt gleich.',
          {
            steps: [
              [
                'Fang mit dem an, was da ist',
                'Such in deiner [Rezeptdatenbank](@feature:cloud) nach dem Produkt der Saison. Oft gibt es das halbe Gericht schon.'
              ],
              ['Setz die Gerichte ein', 'Zuerst Namen und Reihenfolge. Die Komponenten können warten.'],
              [
                'Ergänze die Komponenten',
                'Verknüpfe Sauce, Garnitur und Hauptprodukt mit deinen Rezepten, mit der Menge pro Teller.'
              ],
              [
                'Schau auf die Zahlen',
                'Passt der [Wareneinsatz](@feature:foodcost) zum gewünschten Preis? Sonst änderst du Portion, Garnitur oder Preis.'
              ],
              ['Mach die Küche startklar', 'Erstell die [MEP-Listen](@feature:mep) und druck die Allergenkarte.']
            ]
          }
        ],
        [
          'Eine ausgewogene Karte: worauf du achtest',
          'Eine gute Karte schmeckt nicht nur, sie lässt sich auch an einem vollen Samstag kochen. Geh diese Punkte durch, bevor sie in den Druck geht.',
          {
            check: [
              'Sind die Gerichte auf die Posten verteilt, oder hängt alles an einem Koch?',
              'Verwendest du teure Produkte an mehreren Stellen, damit weniger übrig bleibt?',
              'Gibt es in jedem Gang etwas ohne Fleisch, ohne Gluten und ohne Milch?',
              'Bleibt bei Gerichten mit hohem Wareneinsatz genug pro Teller übrig? Siehe [Verkaufspreis berechnen](@post:en/blog/free-food-cost-calculator).',
              'Weiß der Service, welche Allergene enthalten sind? Siehe [Allergenkennzeichnung in der Gastronomie](@post:en/blog/allergen-information-rules-restaurants).'
            ]
          }
        ],
        [
          'Beispiel: ein Gericht, alles auf einmal',
          'Angenommen, du setzt Entenbrust mit Roter Bete und Jus auf die Karte. Jus und Rote-Bete-Creme sind eigene Rezepte, die Ente kaufst du ein.',
          {
            head: ['Komponente', 'Posten', 'Was Savour daraus macht'],
            rows: [
              ['Entenbrust', 'Fleisch', 'Zählt in den Wareneinsatz pro Teller'],
              [
                'Rote-Bete-Creme (Rezept)',
                'Garde-Manger',
                'Kommt auf die MEP-Liste; Milch kommt auf die Allergenkarte'
              ],
              ['Entenjus (Rezept)', 'Saucier', 'Auch der Sellerie aus dem Fond zählt bei den Allergenen']
            ]
          },
          'Änderst du später die Rote-Bete-Creme, ziehen Wareneinsatz und Allergene mit. Du pflegst nie drei Listen nebeneinander.'
        ],
        [
          'Gängemenü für Gruppen und Veranstaltungen',
          'Bei einer Gruppe zählst du nicht Teller, sondern Gedecke. Trag die Zahl auf der MEP-Liste ein, und Savour rechnet aus, wie viel von jeder Position bereitstehen muss. Die Rezepte selbst rechnest du mit [Rezepte hochrechnen](@feature:scale) um. Arbeitest du vor allem außer Haus? Dann schau bei [Savour für Caterer](@audience:catering).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Crear la carta de tu restaurante, con el coste incluido',
        desc: 'Monta tu carta o menú degustación con tus propias recetas. De cada plato, el escandallo, la lista de mise en place por partida y los alérgenos para sala.'
      },
      faq: [
        [
          '¿Puedo usar una receta en varios platos?',
          'Sí. Tu jugo puede formar parte de tres platos. Si cambias la receta, los tres se recalculan.'
        ]
      ],
      sections: [
        [
          'Montar una carta en cinco pasos',
          'Tanto si escribes la carta de temporada como si cambias un solo plato, el orden es el mismo.',
          {
            steps: [
              [
                'Parte de lo que ya tienes',
                'Busca en tu [base de datos de recetas](@feature:cloud) el producto de temporada. Muchas veces medio plato ya está hecho.'
              ],
              ['Coloca los platos', 'Primero los nombres y el orden. Los componentes pueden esperar.'],
              [
                'Añade los componentes',
                'Vincula salsa, guarnición y producto principal a tus recetas, con la cantidad por plato.'
              ],
              [
                'Mira los números',
                '¿Encaja el [escandallo](@feature:foodcost) con el precio que quieres cobrar? Si no, ajusta la ración, la guarnición o el precio.'
              ],
              ['Prepara la cocina', 'Crea las [listas de mise en place](@feature:mep) e imprime la ficha de alérgenos.']
            ]
          }
        ],
        [
          'Una carta equilibrada: qué revisar',
          'Una buena carta no solo está rica: también se puede sacar un sábado a tope. Repasa estos puntos antes de imprimirla.',
          {
            check: [
              '¿Están los platos repartidos entre las partidas, o depende todo de una persona?',
              '¿Usas los productos caros en más de un plato, para que sobre menos?',
              '¿Hay en cada pase algo sin carne, sin gluten y sin leche?',
              '¿Dejan suficiente margen por plato los que tienen un coste alto? Lee [calcular el precio de venta](@post:en/blog/free-food-cost-calculator).',
              '¿Sabe la sala qué alérgenos lleva cada plato? Lee [la normativa de alérgenos](@post:en/blog/allergen-information-rules-restaurants).'
            ]
          }
        ],
        [
          'Ejemplo: un plato, todo de una vez',
          'Imagina que pones en carta un magret de pato con remolacha y su jugo. El jugo y la crema de remolacha son recetas tuyas; el pato lo compras.',
          {
            head: ['Componente', 'Partida', 'Qué hace Savour'],
            rows: [
              ['Magret de pato', 'Carnes', 'Suma en el coste por plato'],
              [
                'Crema de remolacha (receta)',
                'Cuarto frío',
                'Va a la lista de mise en place; la leche va a los alérgenos'
              ],
              ['Jugo de pato (receta)', 'Salsas', 'También cuenta el apio del fondo en los alérgenos']
            ]
          },
          'Si más adelante cambias la crema, el coste y los alérgenos cambian con ella. Nunca tienes que actualizar tres listas.'
        ],
        [
          'Menús para grupos y eventos',
          'En un grupo no cuentas platos, sino comensales. Indica el número en la lista de mise en place y Savour calcula cuánto tiene que estar listo de cada cosa. Las recetas las ajustas con [escalar recetas](@feature:scale). ¿Trabajas sobre todo fuera? Mira [Savour para catering](@audience:catering).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Créer la carte de ton restaurant, avec coût et allergènes',
        desc: 'Construis ta carte ou ton menu à partir de tes recettes. Pour chaque plat : le coût, la liste de mise en place par poste et les allergènes pour la salle.'
      },
      faq: [
        [
          'Puis-je utiliser une recette dans plusieurs plats ?',
          'Oui. Ton jus peut figurer dans trois plats. Si tu modifies la recette, les trois sont recalculés.'
        ]
      ],
      sections: [
        [
          'Construire une carte en cinq étapes',
          'Que tu écrives une carte de saison ou que tu remplaces un seul plat, l’ordre reste le même.',
          {
            steps: [
              [
                'Pars de ce que tu as',
                'Cherche le produit de saison dans ta [base de données de recettes](@feature:cloud). La moitié d’un plat existe souvent déjà.'
              ],
              ['Pose les plats', 'D’abord les noms et l’ordre. Les composants peuvent attendre.'],
              [
                'Ajoute les composants',
                'Lie la sauce, la garniture et le produit principal à tes recettes, avec la quantité par assiette.'
              ],
              [
                'Regarde les chiffres',
                'Le [food cost](@feature:foodcost) colle-t-il au prix voulu ? Sinon, change la portion, la garniture ou le prix.'
              ],
              [
                'Prépare la cuisine',
                'Crée les [listes de mise en place](@feature:mep) et imprime la fiche des allergènes.'
              ]
            ]
          }
        ],
        [
          'Une carte équilibrée : ce qu’il faut vérifier',
          'Une bonne carte n’est pas seulement bonne : elle doit aussi tenir un samedi complet. Passe ces points en revue avant l’impression.',
          {
            check: [
              'Les plats sont-ils répartis entre les postes, ou tout repose-t-il sur une personne ?',
              'Utilises-tu les produits chers à plusieurs endroits, pour en perdre moins ?',
              'Y a-t-il à chaque service un plat sans viande, sans gluten et sans lait ?',
              'Les plats coûteux laissent-ils assez d’euros par assiette ? Voir [calculer le prix de vente](@post:en/blog/free-food-cost-calculator).',
              'La salle connaît-elle les allergènes ? Voir [les obligations sur les allergènes](@post:en/blog/allergen-information-rules-restaurants).'
            ]
          }
        ],
        [
          'Exemple : un plat, tout d’un coup',
          'Tu mets à la carte un magret de canard, betterave et jus. Le jus et la crème de betterave sont tes recettes ; le canard, tu l’achètes.',
          {
            head: ['Composant', 'Poste', 'Ce que Savour en fait'],
            rows: [
              ['Magret de canard', 'Viandes', 'Compte dans le coût par assiette'],
              [
                'Crème de betterave (recette)',
                'Garde-manger',
                'Va sur la liste de mise en place ; le lait va dans les allergènes'
              ],
              ['Jus de canard (recette)', 'Saucier', 'Le céleri du fond compte aussi dans les allergènes']
            ]
          },
          'Si tu changes la crème plus tard, le coût et les allergènes suivent. Tu ne tiens jamais trois listes à la fois.'
        ],
        [
          'Un menu pour un groupe ou un événement',
          'Pour un groupe, on ne compte pas les assiettes mais les couverts. Indique le nombre sur la liste de mise en place et Savour calcule la quantité à préparer pour chaque élément. Les recettes s’ajustent avec [adapter les recettes](@feature:scale). Tu travailles surtout à l’extérieur ? Vois [Savour pour les traiteurs](@audience:catering).'
        ]
      ]
    }
  },
  cloud: {
    nl: {
      kop: {
        title: 'Recepten database software voor de horeca, ook offline',
        desc: 'Een receptendatabase voor je hele keuken: zoeken op ingrediënt, mappen, allergenen en delen met je team. Werkt ook zonder wifi. Gratis tot 100 recepten.'
      },
      faq: [
        [
          'Wat kost een receptendatabase voor de horeca?',
          'Savour is gratis tot 100 recepten. Met Savour Pro bewaar je er onbeperkt veel: €2,99 per maand, €8,49 per 3 maanden of €29,99 per jaar.'
        ]
      ],
      sections: [
        [
          'Wat hoort er in een receptendatabase?',
          'Een database is pas bruikbaar als elk recept dezelfde velden heeft. Dan weet elke kok waar hij moet kijken, en kan de software ermee rekenen.',
          {
            head: ['Veld', 'Waarom het erin hoort'],
            rows: [
              ['Titel', 'Zoals jullie het in de keuken noemen, anders vindt niemand het'],
              ['Opbrengst', 'Zonder opbrengst kun je niet [opschalen](@feature:scale) of een kostprijs berekenen'],
              ['Ingrediënten met hoeveelheid', 'Bij voorkeur in gram of milliliter'],
              ['Bereiding in stappen', 'Kort genoeg om tijdens de service te lezen'],
              ['Allergenen', 'Zodat de bediening meteen antwoord heeft'],
              ['Notities', 'Bewaartijd, leverancier, wat je de volgende keer anders doet']
            ]
          },
          'Een ingevuld voorbeeld staat in [receptuurblad: wat erop moet](@post:en/blog/recipe-card-template).'
        ],
        [
          'Excel, een notitie-app of receptensoftware?',
          'Veel keukens beginnen met een gedeelde map of een spreadsheet. Dat is beter dan niets, maar het loopt vast zodra er meer mensen mee werken.',
          {
            compare: [
              [
                'Losse bestanden',
                [
                  'Zoeken gaat op bestandsnaam, niet op ingrediënt',
                  'Er ontstaan kopieën: “jus_nieuw_definitief2”',
                  'Omrekenen doe je met de hand',
                  'Op een telefoon nauwelijks te lezen'
                ]
              ],
              [
                'Een receptendatabase',
                [
                  'Zoeken in titel, ingrediënten en bereiding',
                  'Eén versie, voor iedereen dezelfde',
                  'Elke hoeveelheid in één keer omgerekend',
                  'Grote letters aan het fornuis, ook zonder wifi'
                ]
              ]
            ]
          },
          'Twijfel je welk programma past? Lees [een recepten-app kiezen](@post:en/blog/choosing-a-recipe-app) of de [vergelijking van Savour, Paprika, Meez en Galley](@post:en/blog/savour-vs-paprika-meez-galley).'
        ],
        [
          'Zo verhuis je je recepten',
          'Je hoeft niets over te typen. De meeste keukens zijn het langst bezig met kiezen wat mee mag.',
          {
            steps: [
              ['Verzamel', 'Word, Excel, PDF, foto’s en exports uit andere apps. Alles in één map mag.'],
              [
                'Laad het in',
                'Kies in één keer de hele map. De Savour-lezer splitst de recepten; foto’s en handschrift leest de AI met Savour Pro.'
              ],
              ['Kijk na', 'Bij twijfel vraagt Savour het aan jou. Hoeveelheden worden nooit verzonnen.'],
              [
                'Deel in',
                'Begin met je partijen als map en verfijn later: [mappen indelen, vijf voorbeelden](@post:en/blog/recipe-folder-examples).'
              ],
              ['Nodig je team uit', 'Iedereen werkt vanaf dan met dezelfde versie: [recepten delen](@feature:share).']
            ]
          },
          'Honderden recepten en geen tijd? Dan [zetten wij ze voor je over](@service).'
        ],
        [
          'Van opslag naar gereedschap',
          'Staat je database er eenmaal, dan komt de rest er bijna vanzelf uit: de [kostprijs van een gerecht](@feature:foodcost), de [allergenen per recept](@feature:allergens), een [menukaart](@feature:menus) en [mep-lijsten](@feature:mep) voor de brigade. Allemaal uit dezelfde recepten, dus je past iets maar één keer aan.'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Recipe database software for professional kitchens',
        desc: 'One recipe database for the whole kitchen: search by ingredient, folders, allergens and sharing with your team. Works without wifi. Free up to 100 recipes.'
      },
      faq: [
        [
          'What does recipe database software cost?',
          'Savour is free up to 100 recipes. With Savour Pro there is no limit: €2.99 a month, €8.49 per 3 months or €29.99 a year.'
        ]
      ],
      sections: [
        [
          'What belongs in a recipe database?',
          'A database is only useful when every recipe has the same fields. Then every cook knows where to look, and the software can calculate with it.',
          {
            head: ['Field', 'Why it belongs there'],
            rows: [
              ['Title', 'The name your kitchen uses, or nobody will find it'],
              ['Yield', 'Without a yield you cannot [scale](@feature:scale) or work out a cost'],
              ['Ingredients with amounts', 'Preferably in grams or millilitres'],
              ['Method in steps', 'Short enough to read during service'],
              ['Allergens', 'So the front of house has an answer straight away'],
              ['Notes', 'Shelf life, supplier, what you would change next time']
            ]
          },
          'There is a completed example in [recipe card template](@post:en/blog/recipe-card-template).'
        ],
        [
          'Spreadsheet, notes app or recipe software?',
          'Many kitchens start with a shared folder or a spreadsheet. Better than nothing, but it gets stuck as soon as more people work with it.',
          {
            compare: [
              [
                'Separate files',
                [
                  'You search by file name, not by ingredient',
                  'Copies appear: “jus_new_final2”',
                  'You scale by hand',
                  'Hard to read on a phone'
                ]
              ],
              [
                'A recipe database',
                [
                  'Search title, ingredients and method',
                  'One version, the same for everyone',
                  'Every amount scaled in one go',
                  'Large text at the stove, even without wifi'
                ]
              ]
            ]
          },
          'Not sure which program fits? Read [choosing a recipe app](@post:en/blog/choosing-a-recipe-app) or the [comparison of Savour, Paprika, Meez and Galley](@post:en/blog/savour-vs-paprika-meez-galley).'
        ],
        [
          'How to move your recipes',
          'Nothing needs retyping. For most kitchens, deciding what to keep takes longest.',
          {
            steps: [
              ['Collect', 'Word, Excel, PDF, photos and exports from other apps. One folder with everything is fine.'],
              [
                'Load it',
                'Choose the whole folder at once. The Savour reader splits the recipes; the AI reads photos and handwriting with Savour Pro.'
              ],
              ['Check', 'When in doubt, Savour asks you. Amounts are never made up.'],
              [
                'Organise',
                'Start with your sections as folders and refine later: [five folder examples](@post:en/blog/recipe-folder-examples).'
              ],
              [
                'Invite your team',
                'From then on everyone works with the same version: [share recipes](@feature:share).'
              ]
            ]
          },
          'Hundreds of recipes and no time? [We move them for you](@service).'
        ],
        [
          'From storage to tool',
          'Once your database is there, the rest follows from it: the [cost of a dish](@feature:foodcost), [allergens per recipe](@feature:allergens), a [menu](@feature:menus) and [prep lists](@feature:mep) for the brigade. All from the same recipes, so you change something only once.'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Rezeptdatenbank für Gastronomie und Großküche',
        desc: 'Eine Rezeptdatenbank für die ganze Küche: Suche nach Zutat, Ordner, Allergene und Teilen im Team. Auch ohne WLAN nutzbar. Kostenlos bis 100 Rezepte.'
      },
      faq: [
        [
          'Was kostet eine Rezeptdatenbank für die Gastronomie?',
          'Savour ist kostenlos bis 100 Rezepte. Mit Savour Pro speicherst du unbegrenzt viele: 2,99 € im Monat, 8,49 € alle 3 Monate oder 29,99 € im Jahr.'
        ]
      ],
      sections: [
        [
          'Was gehört in eine Rezeptdatenbank?',
          'Eine Datenbank hilft erst, wenn jedes Rezept dieselben Felder hat. Dann weiß jeder Koch, wo er nachsieht, und die Software kann damit rechnen.',
          {
            head: ['Feld', 'Warum es hineingehört'],
            rows: [
              ['Titel', 'So, wie ihr es in der Küche nennt, sonst findet es niemand'],
              ['Ausbeute', 'Ohne Ausbeute kannst du nicht [hochrechnen](@feature:scale) und nicht kalkulieren'],
              ['Zutaten mit Menge', 'Am besten in Gramm oder Milliliter'],
              ['Zubereitung in Schritten', 'Kurz genug, um sie im Service zu lesen'],
              ['Allergene', 'Damit der Service sofort Auskunft geben kann'],
              ['Notizen', 'Haltbarkeit, Lieferant, was du nächstes Mal anders machst']
            ]
          },
          'Ein ausgefülltes Beispiel findest du in [Rezepturblatt: Vorlage](@post:en/blog/recipe-card-template).'
        ],
        [
          'Excel, Notiz-App oder Rezeptsoftware?',
          'Viele Küchen beginnen mit einem gemeinsamen Ordner oder einer Tabelle. Das ist besser als nichts, stockt aber, sobald mehrere Leute damit arbeiten.',
          {
            compare: [
              [
                'Einzelne Dateien',
                [
                  'Du suchst nach Dateinamen, nicht nach Zutat',
                  'Es entstehen Kopien: „jus_neu_final2“',
                  'Umrechnen von Hand',
                  'Auf dem Handy kaum lesbar'
                ]
              ],
              [
                'Eine Rezeptdatenbank',
                [
                  'Suche in Titel, Zutaten und Zubereitung',
                  'Eine Version, für alle dieselbe',
                  'Alle Mengen auf einmal umgerechnet',
                  'Große Schrift am Herd, auch ohne WLAN'
                ]
              ]
            ]
          },
          'Unsicher, welches Programm passt? Lies [Rezept-App für die Gastronomie wählen](@post:en/blog/choosing-a-recipe-app) oder den [Vergleich von Savour, Paprika, Meez und Galley](@post:en/blog/savour-vs-paprika-meez-galley).'
        ],
        [
          'So ziehen deine Rezepte um',
          'Abtippen musst du nichts. Am längsten dauert in den meisten Küchen die Frage, was überhaupt mitkommt.',
          {
            steps: [
              ['Sammeln', 'Word, Excel, PDF, Fotos und Exporte aus anderen Apps. Ein Ordner mit allem reicht.'],
              [
                'Einlesen',
                'Wähl den ganzen Ordner auf einmal. Der Savour-Leser trennt die Rezepte; Fotos und Handschrift liest die KI mit Savour Pro.'
              ],
              ['Prüfen', 'Im Zweifel fragt Savour dich. Mengen werden nie erfunden.'],
              [
                'Einteilen',
                'Beginne mit deinen Posten als Ordner und verfeinere später: [fünf Beispiele für Rezeptordner](@post:en/blog/recipe-folder-examples).'
              ],
              ['Team einladen', 'Ab dann arbeiten alle mit derselben Version: [Rezepte teilen](@feature:share).']
            ]
          },
          'Hunderte Rezepte und keine Zeit? [Wir pflegen sie für dich ein](@service).'
        ],
        [
          'Vom Speicher zum Werkzeug',
          'Steht die Datenbank, ergibt sich der Rest daraus: der [Wareneinsatz eines Gerichts](@feature:foodcost), die [Allergene pro Rezept](@feature:allergens), eine [Speisekarte](@feature:menus) und [MEP-Listen](@feature:mep) für die Brigade. Alles aus denselben Rezepten, du änderst also nur einmal.'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Base de datos de recetas para restaurantes, sin conexión',
        desc: 'Una base de datos de recetas para toda la cocina: busca por ingrediente, carpetas, alérgenos y equipo. Funciona sin wifi. Gratis hasta 100 recetas.'
      },
      faq: [
        [
          '¿Cuánto cuesta una base de datos de recetas?',
          'Savour es gratis hasta 100 recetas. Con Savour Pro no hay límite: 2,99 € al mes, 8,49 € cada 3 meses o 29,99 € al año.'
        ]
      ],
      sections: [
        [
          '¿Qué debe llevar una base de datos de recetas?',
          'Una base de datos solo sirve si todas las recetas tienen los mismos campos. Así cada cocinero sabe dónde mirar y el programa puede calcular con ella.',
          {
            head: ['Campo', 'Por qué hace falta'],
            rows: [
              ['Título', 'El nombre que usáis en cocina; si no, nadie la encuentra'],
              ['Rendimiento', 'Sin él no puedes [escalar](@feature:scale) ni hacer un escandallo'],
              ['Ingredientes con cantidad', 'Mejor en gramos o mililitros'],
              ['Elaboración por pasos', 'Lo bastante corta para leerla en pleno servicio'],
              ['Alérgenos', 'Para que la sala pueda responder al momento'],
              ['Notas', 'Conservación, proveedor, qué cambiarías la próxima vez']
            ]
          },
          'Tienes un ejemplo completo en la [plantilla de hoja de receta](@post:en/blog/recipe-card-template).'
        ],
        [
          '¿Excel, una app de notas o un programa de recetas?',
          'Muchas cocinas empiezan con una carpeta compartida o una hoja de cálculo. Es mejor que nada, pero se atasca en cuanto trabaja más gente con ella.',
          {
            compare: [
              [
                'Archivos sueltos',
                [
                  'Buscas por nombre de archivo, no por ingrediente',
                  'Aparecen copias: «jugo_nuevo_final2»',
                  'Escalas a mano',
                  'En el móvil casi no se lee'
                ]
              ],
              [
                'Una base de datos de recetas',
                [
                  'Buscas en título, ingredientes y elaboración',
                  'Una sola versión, igual para todos',
                  'Todas las cantidades ajustadas a la vez',
                  'Letra grande junto al fuego, también sin wifi'
                ]
              ]
            ]
          },
          '¿Dudas entre programas? Lee [cómo elegir una app de recetas](@post:en/blog/choosing-a-recipe-app) o la [comparativa de Savour, Paprika, Meez y Galley](@post:en/blog/savour-vs-paprika-meez-galley).'
        ],
        [
          'Cómo trasladar tus recetas',
          'No tienes que volver a teclear nada. Lo que más tarda suele ser decidir qué recetas se quedan.',
          {
            steps: [
              ['Reúne', 'Word, Excel, PDF, fotos y exportaciones de otras apps. Vale una carpeta con todo.'],
              [
                'Cárgalo',
                'Elige la carpeta entera de una vez. El lector de Savour separa las recetas; la IA lee fotos y manuscritos con Savour Pro.'
              ],
              ['Revisa', 'Si hay dudas, Savour te pregunta. Nunca se inventa cantidades.'],
              [
                'Ordena',
                'Empieza con tus partidas como carpetas y afina después: [cinco ejemplos de carpetas](@post:en/blog/recipe-folder-examples).'
              ],
              [
                'Invita al equipo',
                'Desde ese momento todos trabajan con la misma versión: [compartir recetas](@feature:share).'
              ]
            ]
          },
          '¿Cientos de recetas y poco tiempo? [Las pasamos por ti](@service).'
        ],
        [
          'De archivo a herramienta',
          'Con la base de datos lista, el resto sale de ella: el [escandallo de un plato](@feature:foodcost), los [alérgenos por receta](@feature:allergens), una [carta](@feature:menus) y las [listas de mise en place](@feature:mep) para la brigada. Todo parte de las mismas recetas, así que cada cambio lo haces una sola vez.'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Base de données de recettes pour restaurants, hors ligne',
        desc: 'Gère les données de tes recettes au même endroit : recherche par ingrédient, dossiers, allergènes et équipe. Marche sans wifi. Gratuit jusqu’à 100 recettes.'
      },
      faq: [
        [
          'Combien coûte une base de données de recettes ?',
          'Savour est gratuit jusqu’à 100 recettes. Avec Savour Pro, il n’y a plus de limite : 2,99 € par mois, 8,49 € tous les 3 mois ou 29,99 € par an.'
        ]
      ],
      sections: [
        [
          'Quelles données pour une base de recettes ?',
          'Une base de données n’est utile que si chaque recette a les mêmes champs. Chaque cuisinier sait alors où regarder, et le logiciel peut calculer avec.',
          {
            head: ['Champ', 'Pourquoi il est utile'],
            rows: [
              ['Titre', 'Le nom utilisé en cuisine, sinon personne ne la trouve'],
              ['Rendement', 'Sans lui, impossible d’[adapter les quantités](@feature:scale) ou de calculer un coût'],
              ['Ingrédients avec quantité', 'De préférence en grammes ou en millilitres'],
              ['Préparation par étapes', 'Assez courte pour être lue pendant le service'],
              ['Allergènes', 'Pour que la salle réponde tout de suite'],
              ['Notes', 'Conservation, fournisseur, ce que tu changerais la prochaine fois']
            ]
          },
          'Un exemple rempli se trouve dans le [modèle de fiche recette](@post:en/blog/recipe-card-template).'
        ],
        [
          'Excel, application de notes ou logiciel de recettes ?',
          'Beaucoup de cuisines commencent par un dossier partagé ou un tableur. C’est mieux que rien, mais ça coince dès que plusieurs personnes s’en servent.',
          {
            compare: [
              [
                'Des fichiers séparés',
                [
                  'Tu cherches un nom de fichier, pas un ingrédient',
                  'Les copies s’accumulent : « jus_nouveau_final2 »',
                  'Tu convertis à la main',
                  'Presque illisible sur un téléphone'
                ]
              ],
              [
                'Une base de données de recettes',
                [
                  'Recherche dans le titre, les ingrédients et la préparation',
                  'Une seule version, la même pour tous',
                  'Toutes les quantités adaptées d’un coup',
                  'De grandes lettres au piano, même sans wifi'
                ]
              ]
            ]
          },
          'Tu hésites entre plusieurs logiciels ? Lis [choisir une application de recettes](@post:en/blog/choosing-a-recipe-app) ou le [comparatif Savour, Paprika, Meez et Galley](@post:en/blog/savour-vs-paprika-meez-galley).'
        ],
        [
          'Comment transférer tes recettes',
          'Rien à ressaisir. Le plus long, c’est souvent de décider quelles recettes garder.',
          {
            steps: [
              ['Rassemble', 'Word, Excel, PDF, photos et exports d’autres applications. Un seul dossier suffit.'],
              [
                'Importe',
                'Choisis tout le dossier d’un coup. Le lecteur Savour sépare les recettes ; l’IA lit les photos et l’écriture manuscrite avec Savour Pro.'
              ],
              ['Vérifie', 'En cas de doute, Savour te demande. Les quantités ne sont jamais inventées.'],
              [
                'Range',
                'Commence avec tes postes comme dossiers et affine ensuite : [cinq exemples de dossiers](@post:en/blog/recipe-folder-examples).'
              ],
              [
                'Invite ton équipe',
                'Tout le monde travaille alors avec la même version : [partager ses recettes](@feature:share).'
              ]
            ]
          },
          'Des centaines de recettes et pas le temps ? [On les transfère pour toi](@service).'
        ],
        [
          'Du stockage à l’outil',
          'Une fois la base en place, le reste en découle : le [coût d’un plat](@feature:foodcost), les [allergènes par recette](@feature:allergens), une [carte](@feature:menus) et les [listes de mise en place](@feature:mep) pour la brigade. Tout part des mêmes recettes : tu ne changes les choses qu’une fois.'
        ]
      ]
    }
  },
  organise: {
    nl: {
      kop: {
        title: 'Receptbeheer voor de horeca: recepten organiseren',
        desc: 'Receptenplatform voor bedrijven en keukens: één receptenboek met eigen mappen en categorieën, zoeken op ingrediënt en samenwerken. Gratis tot 100 recepten.'
      },
      faq: [
        [
          'Kan ik recepten delen met klanten of collega’s van buiten?',
          'Ja, met een link naar één recept. Wie de link opent, ziet het recept zonder account. Voor je eigen brigade gebruik je een [keukenteam](@feature:share).'
        ]
      ],
      sections: [
        [
          'Welke indeling past bij jouw keuken?',
          'Er is geen beste indeling, wel een die past bij hoe jullie werken. In Savour mag een recept in meerdere mappen staan, dus je hoeft niet te kiezen.',
          {
            head: ['Indeling', 'Werkt goed voor', 'Let op'],
            rows: [
              ['Per partie', 'Brigades met vaste posten', 'Zet gedeelde fonds en sauzen in een eigen map'],
              ['Per menu of seizoen', 'Zaken die vaak van kaart wisselen', 'Verplaats een oud menu naar het archief'],
              ['Per soort gerecht', 'Kleine keukens en bakkerijen', 'Houd het bij acht tot tien mappen'],
              ['Per locatie of event', 'Cateraars en ketens', 'Bewaar de basisrecepten op één plek']
            ]
          },
          'Uitgewerkte voorbeelden staan in [receptenmappen indelen](@post:en/blog/recipe-folder-examples).'
        ],
        [
          'Geef recepten een naam die je terugvindt',
          'Zoeken werkt alleen als de naam klopt met wat er in de keuken geroepen wordt. Drie afspraken helpen al veel.',
          {
            check: [
              '**Hoofdwoord eerst.** “Jus, kalf” en “jus, eend” staan dan onder elkaar in de lijst.',
              '**Geen versies in de naam.** Pas het recept aan in plaats van “beurre blanc nieuw 2” te maken.',
              '**Notities apart.** “Minder zout bij grote batch” hoort in een notitie, niet in de titel.'
            ]
          }
        ],
        [
          'Een rommelige map opruimen in een middag',
          'Begin niet met perfect indelen. Eerst alles erin, dan pas ordenen.',
          {
            steps: [
              [
                'Laad alles in',
                'Ook een hele map met Word, PDF en Excel door elkaar: [recepten digitaliseren](@feature:digitise).'
              ],
              [
                'Haal dubbele eruit',
                'Savour laat bij het importeren zien wat er al staat. Jij kiest welke versie blijft.'
              ],
              ['Markeer je vaste recepten', 'Geef de twintig recepten van elke week een ster.'],
              ['Maak vijf mappen', 'Meer heb je de eerste week niet nodig.'],
              ['Vraag het je team', 'Kan iedereen de hollandaise vinden? Dan is het goed.']
            ]
          },
          'Lees ook [een rommelige receptenmap ordenen](@post:en/blog/sorting-out-a-messy-recipe-folder).'
        ],
        [
          'Receptbeheer met meer mensen',
          'In je eentje onthoud je waar alles staat. Met een team heb je afspraken nodig: wie past recepten aan, en wie kijkt alleen mee? In een [keukenteam](@feature:share) krijgt iedereen een rol. Voor medewerkers zonder e-mailadres zijn er [werkvloer-accounts](@feature:werkvloer). Hoe je als zaak begint, staat in [receptbeheer in de horeca](@post:en/blog/recipe-management-for-restaurants).'
        ]
      ]
    },
    en: {
      kop: {
        title: 'Recipe management software for chefs and restaurants',
        desc: 'Professional recipe management software for restaurants: one recipe book with folders, ingredient search, scaling and teams. Free up to 100 recipes.'
      },
      faq: [
        [
          'Can I share recipes with people outside my kitchen?',
          'Yes, with a link to a single recipe. Anyone who opens it sees the recipe without an account. For your own brigade you use a [kitchen team](@feature:share).'
        ]
      ],
      sections: [
        [
          'Which structure suits your kitchen?',
          'There is no best structure, only one that fits how you work. In Savour a recipe can sit in several folders, so you do not have to choose.',
          {
            head: ['Structure', 'Works well for', 'Watch out for'],
            rows: [
              ['By section', 'Brigades with fixed stations', 'Give shared stocks and sauces their own folder'],
              ['By menu or season', 'Places that change menus often', 'Move an old menu to the archive'],
              ['By type of dish', 'Small kitchens and bakeries', 'Keep it to eight to ten folders'],
              ['By site or event', 'Caterers and groups', 'Keep base recipes in one place']
            ]
          },
          'Worked examples are in [recipe folder examples](@post:en/blog/recipe-folder-examples).'
        ],
        [
          'Name recipes so you can find them',
          'Search only works if the name matches what people call out in the kitchen. Three agreements go a long way.',
          {
            check: [
              '**Main word first.** “Jus, veal” and “jus, duck” then sit together in the list.',
              '**No versions in the name.** Change the recipe instead of creating “beurre blanc new 2”.',
              '**Keep notes separate.** “Less salt for a big batch” belongs in a note, not in the title.'
            ]
          }
        ],
        [
          'Clean up a messy folder in an afternoon',
          'Do not start with the perfect structure. Get everything in first, then organise.',
          {
            steps: [
              [
                'Load everything',
                'Even a whole folder with Word, PDF and Excel mixed together: [digitise recipes](@feature:digitise).'
              ],
              [
                'Remove duplicates',
                'While importing, Savour shows what is already there. You choose which version stays.'
              ],
              ['Mark your regulars', 'Give the twenty recipes you make every week a star.'],
              ['Make five folders', 'You will not need more in the first week.'],
              ['Ask your team', 'Can everyone find the hollandaise? Then it works.']
            ]
          },
          'Also read [sorting out a messy recipe folder](@post:en/blog/sorting-out-a-messy-recipe-folder).'
        ],
        [
          'What restaurant recipe management software should do',
          'On your own you remember where everything is. With a team you need agreements: who edits recipes and who only views? In a [kitchen team](@feature:share) everyone gets a role, and staff without an email address use [shop floor accounts](@feature:werkvloer). Also look for [scaling](@feature:scale), [allergens](@feature:allergens) and [food cost](@feature:foodcost) from the same recipe. More on where to begin: [recipe management for restaurants](@post:en/blog/recipe-management-for-restaurants).'
        ]
      ]
    },
    de: {
      kop: {
        title: 'Professionelle Rezeptverwaltung für Gastro und Großküche',
        desc: 'Professionelle Rezeptverwaltung: alle Rezepte in einer Software, mit Ordnern, Suche nach Zutat, Hochrechnen, Allergenen und Rollen im Team. Gratis bis 100.'
      },
      faq: [
        [
          'Welche Software eignet sich für die Rezeptverwaltung in der Großküche?',
          'Eine, die deine vorhandenen Dateien einliest, Mengen sicher hochrechnet und Rollen im Team kennt. Savour kann das für Teams von 5, 10 oder 25 Personen.'
        ],
        [
          'Kann ich Rezepte mit Externen teilen?',
          'Ja, mit einem Link zu einem einzelnen Rezept. Wer ihn öffnet, sieht das Rezept ohne Konto. Für die eigene Brigade nutzt du ein [Küchenteam](@feature:share).'
        ]
      ],
      sections: [
        [
          'Welche Ordnung passt zu deiner Küche?',
          'Die eine beste Ordnung gibt es nicht, wohl aber eine, die zu eurer Arbeit passt. In Savour darf ein Rezept in mehreren Ordnern stehen, du musst dich also nicht entscheiden.',
          {
            head: ['Ordnung', 'Passt gut zu', 'Achte auf'],
            rows: [
              ['Nach Posten', 'Brigaden mit festen Posten', 'Gemeinsame Fonds und Saucen in einen eigenen Ordner'],
              ['Nach Menü oder Saison', 'Häusern mit häufigem Kartenwechsel', 'Alte Menüs ins Archiv verschieben'],
              ['Nach Art des Gerichts', 'Kleinen Küchen und Bäckereien', 'Höchstens acht bis zehn Ordner'],
              ['Nach Standort oder Veranstaltung', 'Caterern und Großküchen', 'Grundrezepte nur an einem Ort pflegen']
            ]
          },
          'Ausgearbeitete Beispiele stehen in [Rezeptordner ordnen](@post:en/blog/recipe-folder-examples).'
        ],
        [
          'Rezepte so benennen, dass man sie findet',
          'Die Suche hilft nur, wenn der Name dem entspricht, was in der Küche gerufen wird. Drei Absprachen bringen schon viel.',
          {
            check: [
              '**Hauptwort zuerst.** „Jus, Kalb“ und „Jus, Ente“ stehen dann in der Liste beieinander.',
              '**Keine Versionen im Namen.** Ändere das Rezept, statt „Beurre blanc neu 2“ anzulegen.',
              '**Notizen getrennt.** „Weniger Salz bei großer Menge“ gehört in eine Notiz, nicht in den Titel.'
            ]
          }
        ],
        [
          'Einen chaotischen Ordner an einem Nachmittag aufräumen',
          'Fang nicht mit der perfekten Struktur an. Erst alles hinein, dann ordnen.',
          {
            steps: [
              [
                'Alles einlesen',
                'Auch einen ganzen Ordner mit Word, PDF und Excel durcheinander: [Rezepte digitalisieren](@feature:digitise).'
              ],
              ['Doppelte entfernen', 'Beim Import zeigt Savour, was schon da ist. Du wählst, welche Version bleibt.'],
              ['Stammrezepte markieren', 'Gib den zwanzig Rezepten der Woche einen Stern.'],
              ['Fünf Ordner anlegen', 'Mehr brauchst du in der ersten Woche nicht.'],
              ['Das Team fragen', 'Findet jeder die Hollandaise? Dann passt es.']
            ]
          },
          'Lies auch [einen chaotischen Rezeptordner ordnen](@post:en/blog/sorting-out-a-messy-recipe-folder).'
        ],
        [
          'Rezeptverwaltung in der Großküche',
          'Allein weiß man noch, wo alles liegt. In der Großküche braucht es klare Zuständigkeiten: Wer ändert Rezepte, wer liest nur mit? Im [Küchenteam](@feature:share) bekommt jeder eine Rolle, und Mitarbeitende ohne E-Mail-Adresse nutzen [Mitarbeiterkonten](@feature:werkvloer). Große Mengen rechnest du mit [Hochrechnen](@feature:scale) um, die [Allergene](@feature:allergens) laufen über die Grundrezepte mit.\n\nWenn du feste Rezepturen mit genauen Mengen pflegst, lies weiter bei [Rezepturverwaltung](/de/rezepturverwaltung). Wo du als Betrieb anfängst, steht in [Rezeptverwaltung in der Gastronomie](@post:en/blog/recipe-management-for-restaurants).'
        ]
      ]
    },
    es: {
      kop: {
        title: 'Gestión digital de recetas para restaurantes y hostelería',
        desc: 'Gestión digital de recetas para cocinas profesionales: un recetario con carpetas, búsqueda por ingrediente, escalado y equipo. Gratis hasta 100 recetas.'
      },
      faq: [
        [
          '¿Puedo compartir recetas con gente de fuera?',
          'Sí, con un enlace a una sola receta. Quien lo abre la ve sin cuenta. Para tu propia brigada usas un [equipo de cocina](@feature:share).'
        ]
      ],
      sections: [
        [
          '¿Qué es la gestión digital de recetas?',
          'Es tener todas las recetas de la cocina en un solo sitio, siempre en su última versión, en vez de repartidas entre libretas, documentos de Word y fotos en el móvil. Cualquiera del equipo encuentra la receta, la ajusta a los comensales de hoy y ve los alérgenos, sin preguntar.'
        ],
        [
          '¿Qué organización encaja con tu cocina?',
          'No hay una organización perfecta, sino la que encaja con vuestra forma de trabajar. En Savour una receta puede estar en varias carpetas, así que no tienes que elegir.',
          {
            head: ['Organización', 'Funciona bien en', 'Ten en cuenta'],
            rows: [
              ['Por partida', 'Brigadas con puestos fijos', 'Pon fondos y salsas comunes en su propia carpeta'],
              ['Por carta o temporada', 'Locales que cambian mucho de carta', 'Pasa la carta antigua al archivo'],
              ['Por tipo de plato', 'Cocinas pequeñas y obradores', 'No pases de ocho o diez carpetas'],
              ['Por local o evento', 'Catering y grupos', 'Guarda las recetas base en un solo sitio']
            ]
          },
          'Hay ejemplos desarrollados en [organizar carpetas de recetas](@post:en/blog/recipe-folder-examples).'
        ],
        [
          'Pon nombres que se encuentren',
          'La búsqueda solo funciona si el nombre coincide con lo que se dice en cocina. Tres acuerdos ayudan mucho.',
          {
            check: [
              '**Primero la palabra principal.** «Jugo de ternera» y «jugo de pato» quedan juntos en la lista.',
              '**Sin versiones en el nombre.** Cambia la receta en lugar de crear «beurre blanc nueva 2».',
              '**Las notas, aparte.** «Menos sal en cantidades grandes» va en una nota, no en el título.'
            ]
          }
        ],
        [
          'Ordenar una carpeta caótica en una tarde',
          'No empieces por la estructura perfecta. Primero mételo todo; después ordenas.',
          {
            steps: [
              [
                'Cárgalo todo',
                'También una carpeta con Word, PDF y Excel mezclados: [digitalizar recetas](@feature:digitise).'
              ],
              [
                'Quita los duplicados',
                'Al importar, Savour te muestra lo que ya existe. Tú eliges qué versión se queda.'
              ],
              ['Marca las habituales', 'Pon una estrella a las veinte recetas de cada semana.'],
              ['Crea cinco carpetas', 'La primera semana no necesitas más.'],
              ['Pregunta al equipo', '¿Todos encuentran la holandesa? Entonces funciona.']
            ]
          },
          'Lee también [ordenar una carpeta de recetas caótica](@post:en/blog/sorting-out-a-messy-recipe-folder).'
        ],
        [
          'Gestionar recetas con más personas',
          'Tú solo recuerdas dónde está todo. Con un equipo hacen falta acuerdos: ¿quién cambia recetas y quién solo mira? En un [equipo de cocina](@feature:share) cada persona tiene su función, y quien no tiene correo usa una [cuenta de personal](@feature:werkvloer). Por dónde empezar: [gestión de recetas en restaurantes](@post:en/blog/recipe-management-for-restaurants).'
        ]
      ]
    },
    fr: {
      kop: {
        title: 'Gestion des recettes : logiciel pour cuisines pro',
        desc: 'Logiciel de gestion des fiches recettes pour restaurants et traiteurs : dossiers, recherche par ingrédient, quantités et équipe. Gratuit jusqu’à 100 recettes.'
      },
      faq: [
        [
          'Puis-je partager une recette avec des personnes extérieures ?',
          'Oui, avec un lien vers une seule recette. Toute personne qui l’ouvre voit la recette sans compte. Pour ta brigade, utilise une [équipe de cuisine](@feature:share).'
        ]
      ],
      sections: [
        [
          'Quel classement pour ta cuisine ?',
          'Il n’y a pas de classement idéal, seulement celui qui colle à votre façon de travailler. Dans Savour, une recette peut être dans plusieurs dossiers : tu n’as donc pas à choisir.',
          {
            head: ['Classement', 'Convient bien à', 'À surveiller'],
            rows: [
              ['Par poste', 'Brigades aux postes fixes', 'Mets les fonds et sauces communs dans un dossier à part'],
              ['Par carte ou saison', 'Maisons qui changent souvent de carte', 'Déplace l’ancienne carte aux archives'],
              ['Par type de plat', 'Petites cuisines et boulangeries', 'Reste à huit ou dix dossiers'],
              ['Par site ou événement', 'Traiteurs et groupes', 'Garde les recettes de base à un seul endroit']
            ]
          },
          'Des exemples détaillés sont dans [organiser ses dossiers de recettes](@post:en/blog/recipe-folder-examples).'
        ],
        [
          'Des noms de recettes qu’on retrouve',
          'La recherche ne marche que si le nom correspond à ce qui se dit en cuisine. Trois règles aident déjà beaucoup.',
          {
            check: [
              '**Le mot principal d’abord.** « Jus de veau » et « jus de canard » se suivent alors dans la liste.',
              '**Pas de version dans le nom.** Modifie la recette au lieu de créer « beurre blanc nouveau 2 ».',
              '**Les notes à part.** « Moins de sel en grande quantité » va dans une note, pas dans le titre.'
            ]
          }
        ],
        [
          'Remettre de l’ordre en un après-midi',
          'Ne commence pas par le classement parfait. D’abord tout importer, ensuite ranger.',
          {
            steps: [
              [
                'Importe tout',
                'Même un dossier entier qui mélange Word, PDF et Excel : [numériser ses recettes](@feature:digitise).'
              ],
              ['Enlève les doublons', 'À l’import, Savour montre ce qui existe déjà. Tu choisis la version à garder.'],
              ['Marque les habituelles', 'Donne une étoile aux vingt recettes de chaque semaine.'],
              ['Crée cinq dossiers', 'Tu n’as pas besoin de plus la première semaine.'],
              ['Demande à l’équipe', 'Tout le monde trouve la hollandaise ? Alors c’est bon.']
            ]
          },
          'Lis aussi [ranger un dossier de recettes en désordre](@post:en/blog/sorting-out-a-messy-recipe-folder).'
        ],
        [
          'Gérer les fiches recettes à plusieurs',
          'Seul, tu sais où tout se trouve. En équipe, il faut des règles : qui modifie les recettes, et qui ne fait que consulter ? Dans une [équipe de cuisine](@feature:share), chacun a son rôle, et les personnes sans adresse e-mail utilisent un [compte du personnel](@feature:werkvloer). Par où commencer : [gestion des recettes au restaurant](@post:en/blog/recipe-management-for-restaurants).'
        ]
      ]
    }
  }
};
