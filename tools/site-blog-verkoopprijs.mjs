// Blog: verkoopprijs berekenen (2026-11-24), in vijf talen. Was tot 14 december 2026 "Gratis foodcost calculator", met de
// calculator bovenaan. Die heeft nu een eigen pagina (tools/site-gereedschap.mjs); dit artikel gaat over de prijs op de
// kaart en verwijst bovenaan naar de calculator (POST_TOOL). De adressen zijn hetzelfde gebleven.
// Aanvulling op "Foodcost berekenen" (formules en opbrengst staan daar). Geïnspireerd door de onderwerpen van de
// foodcost-calculator van Apicbase, in eigen woorden en met eigen voorbeelden; geen cijfers van hen overgenomen.
// Btw alleen voor Nederland (9% op eten); in de andere talen "de btw van je land" (niet nagekeken per land).
// Alle bedragen zijn rekenvoorbeelden. Savour rekent nog geen foodcost vanuit recepten: alleen verwijzen naar het
// artikel "binnenkort".

const KEY = 'en/blog/free-food-cost-calculator';

// Rekenvoorbeeld (zonder btw): A bordkost 6,40, doel 30% → 21,33, gekozen 21,50 → 29,8%, marge 15,10.
// B bordkost 2,10, prijs 14,50 → 14,5%, marge 12,40.

export const PRICE_POST = {
  id: 'verkoopprijs',
  date: '2026-11-24',
  photo: 'blogVerkoopprijs',
  rich: true,
  nl: {
    slug: 'blog/gratis-foodcost-calculator',
    title: "Verkoopprijs berekenen: van kostprijs naar menuprijs",
    desc: "Zo bereken je de verkoopprijs van een gerecht: de bordkost gedeeld door je doel-foodcost, dan btw en afronden. Met rekenvoorbeeld, marge per bord en wanneer je opnieuw rekent.",
    h1: "Verkoopprijs berekenen: van kostprijs naar menuprijs",
    lead: "Je weet wat een bord kost. Maar wat vraag je ervoor? Zo kom je van de kostprijs bij een prijs op je kaart, en zie je wat je per bord overhoudt.",
    brief: ["Verkoopprijs zonder btw = bordkost ÷ doel-foodcost.", "Reken altijd zonder btw en tel die er pas daarna bij.", "Kijk naar de marge in euro’s, niet alleen naar het percentage."],
    sections: [
      [
        'Eerst de bordkost',
        'Alles begint bij wat één portie kost: elk ingrediënt met zijn hoeveelheid, de inkoopprijs en de opbrengst na schoonmaken, opgeteld. Hoe je dat precies uitrekent, met een volledig voorbeeld, staat in [Foodcost berekenen](/blog/foodcost-berekenen). Hier gaan we verder waar dat artikel ophoudt: wat vraag je voor dat bord?'
      ],
      [
        'Van bordkost naar verkoopprijs',
        'Kies eerst welk deel van de prijs naar ingrediënten mag gaan: je doel-foodcost. Deel de bordkost daardoor en je hebt de verkoopprijs zonder btw.',
        {
          example: [
            'Rekenvoorbeeld',
            [
              'Bordkost entrecote met frites: **€ 6,40**',
              'Doel-foodcost: **30%**',
              '6,40 ÷ 0,30 = **€ 21,33** zonder btw',
              'Gekozen prijs zonder btw: **€ 21,50** → 6,40 ÷ 21,50 = **29,8%** foodcost'
            ]
          ]
        },
        { tip: ['Een voorbeeld, geen norm', 'De bedragen en de 30% zijn een rekenvoorbeeld. Welk percentage bij jouw zaak past, hangt af van je concept, je kaart en je andere kosten.'] }
      ],
      [
        'Btw en afronden',
        'Reken altijd zonder btw: die is niet van jou. Daarna komt de btw erbij; in Nederland is dat 9% op eten. Rond af naar een prijs die bij je kaart past en reken het foodcostpercentage daarna nog één keer na, want afronden verandert het percentage een beetje.'
      ],
      [
        'Kijk naar euro’s, niet alleen naar procenten',
        'Een laag foodcostpercentage voelt goed, maar je betaalt je huur met euro’s. Vergelijk twee gerechten uit hetzelfde voorbeeld:',
        {
          head: ['Gerecht', 'Bordkost', 'Prijs zonder btw', 'Foodcost', 'Marge per bord'],
          rows: [
            ['Entrecote met frites', '€ 6,40', '€ 21,50', '29,8%', '€ 15,10'],
            ['Pasta met tomaat', '€ 2,10', '€ 14,50', '14,5%', '€ 12,40']
          ],
          note: 'Rekenvoorbeeld. De pasta heeft het laagste percentage, maar de entrecote laat per bord meer over.'
        },
        { tip: ["Marge per bord", 'Marge per bord = verkoopprijs zonder btw − bordkost. Als percentage: marge ÷ verkoopprijs × 100; dat is 100% min je foodcost. Welke gerechten je kaart dragen, zie je pas als je beide naast elkaar zet: hoeveel een bord oplevert en hoe vaak het verkocht wordt.'] }
      ],
      [
        'Wanneer je opnieuw rekent',
        'Een prijs die vorig jaar klopte, klopt nu misschien niet meer. Reken een gerecht opnieuw door als:',
        [
          'je leverancier de prijs van een belangrijk ingrediënt verandert;',
          'het recept verandert, ook als het maar een andere garnituur is;',
          'de portie groter of kleiner wordt;',
          'er een vast moment is afgesproken, bijvoorbeeld bij elke kaartwissel.'
        ]
      ],
      [
        'Bezorging en afhalen',
        'Verkoop je ook via een bezorgplatform, reken dan de commissie en de verpakking mee in je bordkost voor dat kanaal. Hetzelfde gerecht kan aan tafel een goede marge hebben en via bezorging bijna niets opleveren.'
      ],
      [
        'Zo helpt Savour',
        'Een goede prijs begint bij een recept dat klopt: vaste hoeveelheden, een vaste opbrengst en de juiste portie. Dat is wat Savour vandaag doet, met [standaardrecepturen](/blog/standaardrecepturen-in-de-keuken) die je omrekent naar elke hoeveelheid. De [gratis foodcost-calculator](/foodcost-calculator) rekent één gerecht tegelijk. In Savour komt een uitgebreide foodcost calculator die rekent vanuit je eigen recepten, met de prijslijst van je leverancier en je eigen korting, door basisrecepten heen: [lees wat er komt](/blog/foodcost-calculator).'
      ],
      [
        'Veelgestelde vragen',
        'Kort antwoord op wat koks het vaakst vragen.',
        {
          faq: [
            ['Hoe bereken ik de verkoopprijs van een gerecht?', 'Deel de bordkost door je doel-foodcost (als getal, dus 30% = 0,30). Dat is de prijs zonder btw. Tel de btw erbij en rond af.'],
            ['Wat is het verschil tussen foodcost en marge?', 'Foodcost is het deel van de prijs dat naar ingrediënten gaat; de marge is wat er per bord overblijft. Samen zijn ze 100% van de prijs zonder btw.'],
            ['Moet ik met of zonder btw rekenen?', 'Zonder btw, aan beide kanten: inkoopprijzen zonder btw en de verkoopprijs zonder btw.'],
            ['Hoe vaak moet ik mijn prijzen narekenen?', 'Bij elke prijswijziging van een belangrijk ingrediënt, bij elke receptwijziging en op een vast moment, zoals bij een nieuwe kaart.']
          ]
        }
      ]
    ],
    outro: 'De bedragen in dit artikel zijn rekenvoorbeelden. Reken met je eigen recepten en je eigen inkoopprijzen.'
  },
  en: {
    slug: KEY,
    title: "Menu pricing: from plate cost to menu price",
    desc: "How to price a dish: divide the plate cost by your target food cost, then add tax and round. With a worked example, margin per plate and when to recalculate.",
    h1: "Menu pricing: from plate cost to menu price",
    lead: "You know what a plate costs. But what do you charge for it? This is how you get from cost to a price on your menu, and see what you keep per plate.",
    brief: ["Price before tax = plate cost ÷ target food cost.", "Always calculate without tax and add it afterwards.", "Look at the margin in money, not only at the percentage."],
    sections: [
      [
        'Start with the plate cost',
        'It all starts with what one portion costs: every ingredient with its quantity, the purchase price and the yield after trimming, added up. How to work that out, with a full example, is in [How to calculate food cost](/en/blog/how-to-calculate-food-cost). Here we carry on where that article stops: what do you charge for that plate?'
      ],
      [
        'From plate cost to selling price',
        'First choose how much of the price may go to ingredients: your target food cost. Divide the plate cost by it and you have the selling price before tax.',
        {
          example: [
            'Worked example',
            [
              'Plate cost steak and fries: **€6.40**',
              'Target food cost: **30%**',
              '6.40 ÷ 0.30 = **€21.33** before tax',
              'Chosen price before tax: **€21.50** → 6.40 ÷ 21.50 = **29.8%** food cost'
            ]
          ]
        },
        { tip: ['An example, not a norm', 'The amounts and the 30% are a worked example. Which percentage suits your place depends on your concept, your menu and your other costs.'] }
      ],
      [
        'Tax and rounding',
        'Always calculate before tax: it is not yours. Then add the sales tax that applies in your country. Round to a price that fits your menu and check the food cost percentage once more, because rounding changes it slightly.'
      ],
      [
        'Look at money, not only at percentages',
        'A low food cost percentage feels good, but you pay the rent in money. Compare two dishes from the same example:',
        {
          head: ['Dish', 'Plate cost', 'Price before tax', 'Food cost', 'Margin per plate'],
          rows: [
            ['Steak and fries', '€6.40', '€21.50', '29.8%', '€15.10'],
            ['Tomato pasta', '€2.10', '€14.50', '14.5%', '€12.40']
          ],
          note: 'Worked example. The pasta has the lowest percentage, but the steak leaves more per plate.'
        },
        { tip: ["Margin per plate", 'Margin per plate = selling price before tax − plate cost. As a percentage: margin ÷ selling price × 100, which is 100% minus your food cost. You only see which dishes carry your menu when you put both side by side: how much a plate earns and how often it sells.'] }
      ],
      [
        'When to recalculate',
        'A price that was right last year may not be right now. Recalculate a dish when:',
        [
          'your supplier changes the price of an important ingredient;',
          'the recipe changes, even if it is only a different garnish;',
          'the portion gets bigger or smaller;',
          'at an agreed moment, for example at every menu change.'
        ]
      ],
      [
        'Delivery and takeaway',
        'If you also sell through a delivery platform, add the commission and the packaging to your plate cost for that channel. The same dish can have a good margin at the table and earn almost nothing through delivery.'
      ],
      [
        'How Savour helps',
        'A good price starts with a recipe that is right: fixed quantities, a fixed yield and the right portion. That is what Savour does today, with [standardised recipes](/en/blog/standardised-recipes) you scale to any quantity. The [free food cost calculator](/en/food-cost-calculator) works out one dish at a time. Savour is getting a full food cost calculator that works from your own recipes, with your supplier’s price list and your own discount, through base recipes: [read what is coming](/en/blog/food-cost-calculator).'
      ],
      [
        'Frequently asked questions',
        'Short answers to what chefs ask most.',
        {
          faq: [
            ['How do I calculate the selling price of a dish?', 'Divide the plate cost by your target food cost (as a number, so 30% = 0.30). That is the price before tax. Add the tax and round.'],
            ['What is the difference between food cost and margin?', 'Food cost is the share of the price that goes to ingredients; the margin is what is left per plate. Together they are 100% of the price before tax.'],
            ['Do I calculate with or without tax?', 'Without tax, on both sides: purchase prices without tax and the selling price without tax.'],
            ['How often should I recalculate my prices?', 'With every price change of an important ingredient, every recipe change and at a fixed moment, such as a new menu.']
          ]
        }
      ]
    ],
    outro: 'The amounts in this article are worked examples. Calculate with your own recipes and your own purchase prices.'
  }
};

export const PRICE_POST_DE = {
  [KEY]: {
    slug: 'de/blog/wareneinsatz-rechner-kostenlos',
    title: "Verkaufspreis berechnen: vom Wareneinsatz zum Kartenpreis",
    desc: "So berechnest du den Verkaufspreis eines Gerichts: Kosten pro Teller durch den Ziel-Wareneinsatz, dann Mehrwertsteuer und Runden. Mit Rechenbeispiel und Rohertrag pro Teller.",
    h1: "Verkaufspreis berechnen: vom Wareneinsatz zum Kartenpreis",
    lead: "Du weißt, was ein Teller kostet. Aber was verlangst du dafür? So kommst du von den Kosten zum Preis auf der Karte und siehst, was pro Teller übrig bleibt.",
    brief: ["Netto-Verkaufspreis = Kosten pro Teller ÷ Ziel-Wareneinsatz.", "Rechne immer netto und schlag die Mehrwertsteuer erst danach auf.", "Schau auf den Rohertrag in Euro, nicht nur auf den Prozentsatz."],
    sections: [
      [
        'Zuerst der Wareneinsatz pro Teller',
        'Alles beginnt mit dem, was eine Portion kostet: jede Zutat mit Menge, Einkaufspreis und Ausbeute nach dem Putzen, zusammengezählt. Wie du das genau berechnest, mit einem vollständigen Beispiel, steht in [Wareneinsatz berechnen](/de/blog/wareneinsatz-berechnen). Hier geht es dort weiter, wo dieser Artikel aufhört: Was verlangst du für den Teller?'
      ],
      [
        'Vom Wareneinsatz zum Verkaufspreis',
        'Lege zuerst fest, welcher Teil des Preises für Zutaten sein darf: deinen Ziel-Wareneinsatz. Teile den Wareneinsatz pro Teller dadurch und du hast den Nettoverkaufspreis.',
        {
          example: [
            'Rechenbeispiel',
            [
              'Wareneinsatz Entrecôte mit Pommes: **6,40 €**',
              'Ziel-Wareneinsatz: **30 %**',
              '6,40 ÷ 0,30 = **21,33 €** netto',
              'Gewählter Nettopreis: **21,50 €** → 6,40 ÷ 21,50 = **29,8 %** Wareneinsatz'
            ]
          ]
        },
        { tip: ['Ein Beispiel, keine Norm', 'Die Beträge und die 30 % sind ein Rechenbeispiel. Welcher Prozentsatz zu deinem Betrieb passt, hängt von Konzept, Karte und deinen übrigen Kosten ab.'] }
      ],
      [
        'Mehrwertsteuer und Runden',
        'Rechne immer netto: Die Mehrwertsteuer gehört nicht dir. Danach kommt der Steuersatz dazu, der in deinem Land gilt. Runde auf einen Preis, der zu deiner Karte passt, und prüfe den Wareneinsatz danach noch einmal, denn Runden verändert ihn ein wenig.'
      ],
      [
        'Auf Euro schauen, nicht nur auf Prozente',
        'Ein niedriger Wareneinsatz fühlt sich gut an, aber die Miete zahlst du in Euro. Vergleiche zwei Gerichte aus demselben Beispiel:',
        {
          head: ['Gericht', 'Wareneinsatz', 'Preis netto', 'Wareneinsatz %', 'Rohertrag pro Teller'],
          rows: [
            ['Entrecôte mit Pommes', '6,40 €', '21,50 €', '29,8 %', '15,10 €'],
            ['Pasta mit Tomate', '2,10 €', '14,50 €', '14,5 %', '12,40 €']
          ],
          note: 'Rechenbeispiel. Die Pasta hat den niedrigsten Prozentsatz, aber das Entrecôte bringt pro Teller mehr.'
        },
        { tip: ["Rohertrag pro Teller", 'Rohertrag pro Teller = Nettoverkaufspreis − Wareneinsatz. In Prozent: Rohertrag ÷ Verkaufspreis × 100, also 100 % minus Wareneinsatz. Welche Gerichte deine Karte tragen, siehst du erst, wenn du beides nebeneinanderlegst: wie viel ein Teller bringt und wie oft er verkauft wird.'] }
      ],
      [
        'Wann du neu rechnest',
        'Ein Preis, der letztes Jahr gestimmt hat, stimmt heute vielleicht nicht mehr. Rechne ein Gericht neu, wenn:',
        [
          'dein Lieferant den Preis einer wichtigen Zutat ändert;',
          'sich die Rezeptur ändert, auch wenn es nur eine andere Garnitur ist;',
          'die Portion größer oder kleiner wird;',
          'ein fester Zeitpunkt vereinbart ist, zum Beispiel bei jedem Kartenwechsel.'
        ]
      ],
      [
        'Lieferung und Abholung',
        'Verkaufst du auch über eine Lieferplattform, rechne die Provision und die Verpackung für diesen Kanal in den Wareneinsatz ein. Dasselbe Gericht kann am Tisch einen guten Rohertrag haben und über die Lieferung fast nichts bringen.'
      ],
      [
        'So hilft Savour',
        'Ein guter Preis beginnt mit einer Rezeptur, die stimmt: feste Mengen, feste Ausbeute und die richtige Portion. Das macht Savour heute, mit [Standardrezepturen](/de/blog/standardrezepturen-gastronomie), die du auf jede Menge hochrechnest, und der [Rezepturverwaltung](/de/rezepturverwaltung). Der [kostenlose Wareneinsatz-Rechner](/de/wareneinsatz-rechner) rechnet ein Gericht nach dem anderen. In Savour kommt ein umfassender Wareneinsatz-Rechner, der aus deinen eigenen Rezepturen rechnet, mit der Preisliste deines Lieferanten und deinem eigenen Rabatt, auch über Grundrezepte: [lies, was kommt](/de/blog/wareneinsatz-rechner).'
      ],
      [
        'Häufige Fragen',
        'Kurze Antworten auf das, was Köche am häufigsten fragen.',
        {
          faq: [
            ['Wie berechne ich den Verkaufspreis eines Gerichts?', 'Teile den Wareneinsatz pro Teller durch deinen Ziel-Wareneinsatz (als Zahl, also 30 % = 0,30). Das ist der Nettopreis. Rechne die Mehrwertsteuer dazu und runde.'],
            ['Was ist der Unterschied zwischen Wareneinsatz und Rohertrag?', 'Der Wareneinsatz ist der Teil des Preises, der in Zutaten geht; der Rohertrag ist, was pro Teller übrig bleibt. Zusammen sind sie 100 % des Nettopreises.'],
            ['Rechne ich mit oder ohne Mehrwertsteuer?', 'Ohne, auf beiden Seiten: Einkaufspreise netto und Verkaufspreis netto.'],
            ['Wie oft sollte ich meine Preise neu rechnen?', 'Bei jeder Preisänderung einer wichtigen Zutat, bei jeder Rezepturänderung und zu einem festen Zeitpunkt, etwa bei einer neuen Karte.']
          ]
        }
      ]
    ],
    outro: 'Die Beträge in diesem Artikel sind Rechenbeispiele. Rechne mit deinen eigenen Rezepturen und Einkaufspreisen.'
  }
};

export const PRICE_POST_ES = {
  [KEY]: {
    slug: 'es/blog/calculadora-food-cost-gratis',
    title: "Calcular el precio de venta: del coste al precio de carta",
    desc: "Cómo calcular el precio de venta de un plato: el coste por ración entre tu food cost objetivo, luego el IVA y el redondeo. Con ejemplo, margen por plato y cuándo recalcular.",
    h1: "Calcular el precio de venta: del coste al precio de carta",
    lead: "Sabes lo que cuesta un plato. Pero ¿cuánto cobras por él? Así pasas del coste al precio de tu carta y ves cuánto te queda por plato.",
    brief: ["Precio sin IVA = coste por ración ÷ food cost objetivo.", "Calcula siempre sin IVA y súmalo después.", "Mira el margen en euros, no solo el porcentaje."],
    sections: [
      [
        'Primero el coste por ración',
        'Todo empieza por lo que cuesta una ración: cada ingrediente con su cantidad, su precio de compra y el rendimiento después de limpiar, sumados. Cómo se calcula, con un ejemplo completo, está en [Cómo calcular el food cost](/es/blog/como-calcular-food-cost). Aquí seguimos donde termina ese artículo: ¿cuánto cobras por ese plato?'
      ],
      [
        'Del coste al precio de venta',
        'Primero decide qué parte del precio puede ir a ingredientes: tu food cost objetivo. Divide el coste por ración entre ese porcentaje y tienes el precio de venta sin IVA.',
        {
          example: [
            'Ejemplo de cálculo',
            [
              'Coste entrecot con patatas: **6,40 €**',
              'Food cost objetivo: **30 %**',
              '6,40 ÷ 0,30 = **21,33 €** sin IVA',
              'Precio elegido sin IVA: **21,50 €** → 6,40 ÷ 21,50 = **29,8 %** de food cost'
            ]
          ]
        },
        { tip: ['Un ejemplo, no una norma', 'Los importes y el 30 % son un ejemplo. El porcentaje adecuado para tu local depende de tu concepto, tu carta y tus otros costes.'] }
      ],
      [
        'IVA y redondeo',
        'Calcula siempre sin IVA: no es tuyo. Después se suma el IVA que corresponda. Redondea a un precio que encaje en tu carta y vuelve a comprobar el food cost, porque redondear lo cambia un poco.'
      ],
      [
        'Mira los euros, no solo los porcentajes',
        'Un food cost bajo da buena sensación, pero el alquiler se paga en euros. Compara dos platos del mismo ejemplo:',
        {
          head: ['Plato', 'Coste por ración', 'Precio sin IVA', 'Food cost', 'Margen por plato'],
          rows: [
            ['Entrecot con patatas', '6,40 €', '21,50 €', '29,8 %', '15,10 €'],
            ['Pasta con tomate', '2,10 €', '14,50 €', '14,5 %', '12,40 €']
          ],
          note: 'Ejemplo de cálculo. La pasta tiene el porcentaje más bajo, pero el entrecot deja más por plato.'
        },
        { tip: ["Margen por plato", 'Margen por plato = precio de venta sin IVA − coste por ración. En porcentaje: margen ÷ precio de venta × 100, es decir, 100 % menos el food cost. Qué platos sostienen tu carta solo se ve si pones las dos cosas juntas: cuánto deja un plato y cuántas veces se vende.'] }
      ],
      [
        'Cuándo volver a calcular',
        'Un precio que era correcto el año pasado puede no serlo hoy. Recalcula un plato cuando:',
        [
          'tu proveedor cambia el precio de un ingrediente importante;',
          'cambia la receta, aunque solo sea otra guarnición;',
          'la ración se hace más grande o más pequeña;',
          'llegue un momento acordado, por ejemplo en cada cambio de carta.'
        ]
      ],
      [
        'Delivery y para llevar',
        'Si también vendes por una plataforma de reparto, suma la comisión y el envase al coste de ese canal. El mismo plato puede tener buen margen en sala y dejar casi nada a domicilio.'
      ],
      [
        'Cómo ayuda Savour',
        'Un buen precio empieza con una receta correcta: cantidades fijas, un rendimiento fijo y la ración adecuada. Eso es lo que hace Savour hoy, con [fichas técnicas](/es/blog/fichas-tecnicas-de-cocina) que escalas a cualquier cantidad. La [calculadora de food cost gratis](/es/calculadora-food-cost) calcula un plato cada vez. Savour tendrá una calculadora de food cost completa que calcula a partir de tus propias recetas, con la lista de precios de tu proveedor y tu propio descuento, también a través de las elaboraciones base: [lee lo que viene](/es/blog/calculadora-food-cost).'
      ],
      [
        'Preguntas frecuentes',
        'Respuestas cortas a lo que más preguntan los cocineros.',
        {
          faq: [
            ['¿Cómo calculo el precio de venta de un plato?', 'Divide el coste por ración entre tu food cost objetivo (en número, 30 % = 0,30). Es el precio sin IVA. Suma el IVA y redondea.'],
            ['¿Qué diferencia hay entre food cost y margen?', 'El food cost es la parte del precio que va a ingredientes; el margen es lo que queda por plato. Juntos son el 100 % del precio sin IVA.'],
            ['¿Calculo con o sin IVA?', 'Sin IVA, en los dos lados: precios de compra sin IVA y precio de venta sin IVA.'],
            ['¿Cada cuánto debo revisar mis precios?', 'Con cada cambio de precio de un ingrediente importante, con cada cambio de receta y en un momento fijo, como una carta nueva.']
          ]
        }
      ]
    ],
    outro: 'Los importes de este artículo son ejemplos de cálculo. Calcula con tus propias recetas y tus propios precios de compra.'
  }
};

export const PRICE_POST_FR = {
  [KEY]: {
    slug: 'fr/blog/calculateur-food-cost-gratuit',
    title: "Calculer le prix de vente : du coût matière au prix carte",
    desc: "Comment calculer le prix de vente d’un plat : le coût par portion divisé par ton food cost cible, puis la TVA et l’arrondi. Avec un exemple, la marge par assiette et quand recalculer.",
    h1: "Calculer le prix de vente : du coût matière au prix carte",
    lead: "Tu sais ce que coûte une assiette. Mais combien la vends-tu ? Voici comment passer du coût au prix sur ta carte, et voir ce qu’il te reste par assiette.",
    brief: ["Prix HT = coût matière par portion ÷ food cost cible.", "Calcule toujours hors taxes et ajoute la TVA ensuite.", "Regarde la marge en euros, pas seulement le pourcentage."],
    sections: [
      [
        'D’abord le coût matière',
        'Tout commence par ce que coûte une portion : chaque ingrédient avec sa quantité, son prix d’achat et le rendement après parage, additionnés. Comment le calculer, avec un exemple complet : [Calculer le food cost](/fr/blog/calculer-food-cost). Ici, on reprend là où cet article s’arrête : combien demandes-tu pour cette assiette ?'
      ],
      [
        'Du coût matière au prix de vente',
        'Décide d’abord quelle part du prix peut aller aux ingrédients : ton food cost cible. Divise le coût matière par ce pourcentage et tu obtiens le prix de vente HT.',
        {
          example: [
            'Exemple chiffré',
            [
              'Coût matière entrecôte-frites : **6,40 €**',
              'Food cost cible : **30 %**',
              '6,40 ÷ 0,30 = **21,33 €** HT',
              'Prix HT choisi : **21,50 €** → 6,40 ÷ 21,50 = **29,8 %** de food cost'
            ]
          ]
        },
        { tip: ['Un exemple, pas une norme', 'Les montants et les 30 % sont un exemple. Le pourcentage qui convient à ton établissement dépend de ton concept, de ta carte et de tes autres charges.'] }
      ],
      [
        'TVA et arrondi',
        'Calcule toujours hors taxes : la TVA n’est pas à toi. Ajoute ensuite le taux qui s’applique dans ton pays. Arrondis à un prix qui va avec ta carte et vérifie une dernière fois le food cost, car l’arrondi le modifie un peu.'
      ],
      [
        'Regarde les euros, pas seulement les pourcentages',
        'Un food cost bas rassure, mais le loyer se paie en euros. Compare deux plats du même exemple :',
        {
          head: ['Plat', 'Coût matière', 'Prix HT', 'Food cost', 'Marge par assiette'],
          rows: [
            ['Entrecôte-frites', '6,40 €', '21,50 €', '29,8 %', '15,10 €'],
            ['Pâtes à la tomate', '2,10 €', '14,50 €', '14,5 %', '12,40 €']
          ],
          note: 'Exemple chiffré. Les pâtes ont le pourcentage le plus bas, mais l’entrecôte laisse plus par assiette.'
        },
        { tip: ["Marge par assiette", 'Marge par assiette = prix de vente HT − coût matière. En pourcentage : marge ÷ prix de vente × 100, soit 100 % moins le food cost. On ne voit quels plats portent la carte qu’en mettant les deux côte à côte : ce que rapporte une assiette et combien de fois elle se vend.'] }
      ],
      [
        'Quand recalculer',
        'Un prix juste l’an dernier ne l’est peut-être plus aujourd’hui. Recalcule un plat quand :',
        [
          'ton fournisseur change le prix d’un ingrédient important ;',
          'la recette change, même s’il ne s’agit que d’une autre garniture ;',
          'la portion devient plus grande ou plus petite ;',
          'arrive un moment convenu, par exemple à chaque changement de carte.'
        ]
      ],
      [
        'Livraison et vente à emporter',
        'Si tu vends aussi via une plateforme de livraison, ajoute la commission et l’emballage au coût de ce canal. Le même plat peut avoir une bonne marge en salle et ne presque rien rapporter en livraison.'
      ],
      [
        'Comment Savour aide',
        'Un bon prix commence par une recette juste : des quantités fixes, un rendement fixe et la bonne portion. C’est ce que fait Savour aujourd’hui, avec des [fiches techniques](/fr/blog/fiches-techniques-cuisine) que tu adaptes à toute quantité. Le [calculateur de food cost gratuit](/fr/calculateur-food-cost) calcule un plat à la fois. Savour aura un calculateur de food cost complet qui part de tes propres recettes, avec la liste de prix de ton fournisseur et ta propre remise, y compris les préparations de base : [découvre ce qui arrive](/fr/blog/calculateur-food-cost).'
      ],
      [
        'Questions fréquentes',
        'Des réponses courtes à ce que les cuisiniers demandent le plus.',
        {
          faq: [
            ['Comment calculer le prix de vente d’un plat ?', 'Divise le coût matière par ton food cost cible (en nombre, 30 % = 0,30). C’est le prix HT. Ajoute la TVA et arrondis.'],
            ['Quelle différence entre food cost et marge ?', 'Le food cost est la part du prix qui va aux ingrédients ; la marge est ce qui reste par assiette. Ensemble, ils font 100 % du prix HT.'],
            ['Je calcule avec ou sans TVA ?', 'Hors taxes, des deux côtés : prix d’achat HT et prix de vente HT.'],
            ['À quelle fréquence recalculer mes prix ?', 'À chaque changement de prix d’un ingrédient important, à chaque changement de recette et à un moment fixe, comme une nouvelle carte.']
          ]
        }
      ]
    ],
    outro: 'Les montants de cet article sont des exemples chiffrés. Calcule avec tes propres recettes et tes propres prix d’achat.'
  }
};
