// Blog: foodcost in Savour is live, en waarom je niet eerst prijzen hoeft in te vullen (2026-12-21), vijf talen.
// Alles klopt met tools/site-foodcost-functie.mjs: Savour Pro, richtprijzen voor ruim 1.000 producten (642 op
// 21-12-2026, tools/richtprijzen.mjs), ≈ bij een richtprijs, eigen prijzen gaan voor zodra het product gekoppeld is,
// korting per leverancier, pakbon of factuur inlezen, een oudere bon verdringt nooit een nieuwere prijs.
// Rekensom korting: € 18,90 × 0,96 = € 18,14 (afgerond). Nooit een leverancier noemen.

const KEY = 'en/blog/food-cost-without-entering-prices';

export const FOODCOST_LIVE_POST = {
  id: 'foodcost-live',
  date: '2026-12-21',
  photo: 'pageFoodcost',
  rich: true,
  nl: {
    slug: 'blog/foodcost-zonder-prijzen-invullen',
    title: 'Foodcost zonder eerst prijzen in te vullen: zo werkt het in Savour',
    desc: 'Foodcost staat in Savour. Je ziet meteen wat een recept kost, ook zonder eigen prijslijst: Savour kent de prijs van ruim 1.000 producten. Je eigen prijzen en leverancierskorting gaan voor. Savour Pro.',
    h1: 'Foodcost zonder eerst prijzen in te vullen',
    lead: 'De meeste koks beginnen nooit aan foodcost, omdat je eerst honderden prijzen moet intikken. Daarom werkt het in Savour andersom: je ziet meteen een kostprijs, en maakt hem daarna precies.',
    brief: [
      'Savour kent een richtprijs voor ruim 1.000 producten. Je ziet dus direct wat een recept kost.',
      'Je eigen prijzen gaan voor, en een korting bij je leverancier telt meteen mee.',
      'Foodcost en Menu’s horen bij Savour Pro. Nieuwe accounts krijgen 7 dagen Pro gratis.'
    ],
    sections: [
      [
        'Waarom foodcost vaak blijft liggen',
        'Een foodcost-programma is pas iets waard als het je prijzen kent. Dus begin je met een prijslijst overtikken, elk product koppelen aan je recepten, en pas daarna zie je het eerste getal. Midden in het seizoen komt daar niemand aan toe. Het blijft liggen, en de kostprijs blijft een schatting op de achterkant van een bon.'
      ],
      [
        'Wij doen het andersom',
        'Savour heeft voor ruim 1.000 producten uit de professionele keuken een richtprijs: een afgeronde horecaprijs zonder btw, per kilo, liter of stuk. Open een recept en je ziet meteen wat het kost. Een richtprijs herken je aan het teken ≈, zodat je altijd weet waar je naar kijkt. Staat er een product in je recept waar Savour nog geen prijs van kent? Dan vullen wij die aan.',
        {
          tip: [
            'Ook wat je nooit weegt',
            'Een prei, een teen knoflook of een laurierblad staat zelden in grammen in een recept. Savour rekent dan met een gangbaar gewicht met een bron, tot je zelf een gewicht invult. Zout en peper zonder hoeveelheid tellen als één vast bedrag dat jij kiest, en kraanwater kost niets.'
          ]
        }
      ],
      [
        'Je eigen prijzen gaan voor',
        'Richtprijzen zijn een begin. Je eigen inkoop is de waarheid. Daarom kun je je prijzen op drie manieren toevoegen, en vanaf dat moment rekent Savour met jouw prijs in plaats van de richtprijs.',
        {
          steps: [
            [
              'Prijslijst inladen',
              'De prijslijst van je leverancier als Excel of csv. Savour leest de kolommen; jij keurt elke regel goed.'
            ],
            [
              'Pakbon of factuur lezen',
              'Een PDF, Excel, csv of een foto. Savour rekent elke regel na: aantal keer prijs moet het bedrag zijn. Alleen wat zeker klopt, staat aangevinkt.'
            ],
            ['Zelf invullen', 'Eén prijs aanpassen kan altijd, ook vanuit een recept.']
          ]
        },
        'Savour stelt voor welk product bij welk ingrediënt hoort, en jij keurt het goed, desnoods alles in één keer. Er verandert niets zonder dat jij het ziet. En een oude bon verdringt nooit een nieuwere prijs.'
      ],
      [
        'Korting bij je leverancier telt meteen mee',
        'Veel keukens hebben met hun groothandel een vaste korting afgesproken. Vul dat percentage één keer in bij die leverancier, en elke prijs van die leverancier rekent er meteen mee: in elk recept, elk gerecht en elk menu.',
        {
          head: ['Op de prijslijst', 'Korting', 'Waar Savour mee rekent'],
          rows: [['€ 18,90', '4%', '€ 18,14']],
          note: 'Rekenvoorbeeld: € 18,90 × 0,96, afgerond op een cent.'
        }
      ],
      [
        'Van recept naar gerecht naar menu',
        'Een gerecht bestaat uit componenten, en elke component is een recept. Savour rekent door je basisrecepten heen terug naar de portie op het bord. Per gerecht zie je de kostprijs, je foodcost-percentage en wat je eraan overhoudt; geef je een doel op, dan zegt Savour welke verkoopprijs daarbij hoort. In [Menu’s](/menu-maken) zet je die gerechten op je kaart of in een gangenmenu, met kostprijs, mep-lijsten per partie en een allergenenkaart voor de bediening.'
      ],
      [
        'Veelgestelde vragen',
        'Kort antwoord, om snel op te zoeken.',
        {
          faq: [
            [
              'Moet ik eerst al mijn prijzen invullen?',
              'Nee. Savour rekent meteen met richtprijzen, te herkennen aan ≈. Je eigen prijzen voeg je toe wanneer je wilt.'
            ],
            [
              'Ziet iemand anders mijn prijzen?',
              'Nee. Je inkoopprijzen ziet alleen jij, ook in een keukenteam. Je kunt ze anoniem delen om de richtprijzen beter te maken; Savour rekent pas met een gedeelde prijs als die van minstens vijf keukens komt.'
            ],
            [
              'Wat kost foodcost in Savour?',
              'Foodcost hoort bij Savour Pro: €2,99 per maand, €8,49 per 3 maanden of €29,99 per jaar. Nieuwe accounts krijgen 7 dagen Pro gratis.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Alles over de functie staat op [Foodcost](/foodcost). Wil je eerst kijken? In de [demo](/?demo=1) rekent Savour zonder account met dezelfde richtprijzen.'
  },
  en: {
    slug: KEY,
    title: 'Food cost without entering prices first: how it works in Savour',
    desc: 'Food cost is in Savour. You see straight away what a recipe costs, even without your own price list: Savour knows the price of over 1,000 products. Your own prices and supplier discount come first. Savour Pro.',
    h1: 'Food cost without entering prices first',
    lead: 'Most chefs never start on food cost, because you first have to type in hundreds of prices. That is why Savour works the other way round: you see a cost straight away, and make it exact afterwards.',
    brief: [
      'Savour knows a guide price for over 1,000 products, so you see straight away what a recipe costs.',
      'Your own prices come first, and a supplier discount counts straight away.',
      'Food cost and Menus are part of Savour Pro. New accounts get 7 days of Pro for free.'
    ],
    sections: [
      [
        'Why food cost often never gets done',
        'Food cost software is only worth something once it knows your prices. So you start by copying a price list, linking every product to your recipes, and only then do you see the first number. In the middle of the season nobody gets round to it. It stays on the shelf, and your cost price stays a guess on the back of a receipt.'
      ],
      [
        'We do it the other way round',
        'Savour has a guide price for over 1,000 products used in professional kitchens: a rounded trade price excluding VAT, per kilo, litre or piece. Open a recipe and you see straight away what it costs. You recognise a guide price by the ≈ sign, so you always know what you are looking at. Is there a product in your recipe Savour has no price for yet? We add it.',
        {
          tip: [
            'Even what you never weigh',
            'A leek, a clove of garlic or a bay leaf is rarely in grams in a recipe. Savour then uses a common weight with a source until you enter your own. Salt and pepper without an amount count as one fixed amount you choose, and tap water costs nothing.'
          ]
        }
      ],
      [
        'Your own prices come first',
        'Guide prices are a start. Your own purchasing is the truth. So you can add your prices in three ways, and from then on Savour uses your price instead of the guide price.',
        {
          steps: [
            [
              'Load a price list',
              'Your supplier’s price list as Excel or csv. Savour reads the columns; you approve every line.'
            ],
            [
              'Read a delivery note or invoice',
              'A PDF, Excel, csv or a photo. Savour checks every line: quantity times price must be the amount. Only what certainly adds up is ticked.'
            ],
            ['Enter it yourself', 'You can always change a single price, also from a recipe.']
          ]
        },
        'Savour suggests which product belongs to which ingredient, and you approve it, all at once if you like. Nothing changes without you seeing it. And an old invoice never replaces a newer price.'
      ],
      [
        'Supplier discount counts straight away',
        'Many kitchens have agreed a fixed discount with their wholesaler. Enter that percentage once for that supplier, and every price from that supplier includes it straight away: in every recipe, every dish and every menu.',
        {
          head: ['On the price list', 'Discount', 'What Savour uses'],
          rows: [['€18.90', '4%', '€18.14']],
          note: 'Worked example: €18.90 × 0.96, rounded to the cent.'
        }
      ],
      [
        'From recipe to dish to menu',
        'A dish is made of components, and every component is a recipe. Savour calculates through your base recipes back to the portion on the plate. For every dish you see the cost, your food cost percentage and what you keep; set a target and Savour tells you the selling price that goes with it. In [Menus](/en/menus) you put those dishes on your à la carte menu or in a set menu, with cost, prep lists per section and an allergen card for front of house.'
      ],
      [
        'Frequently asked questions',
        'Short answers, quick to look up.',
        {
          faq: [
            [
              'Do I have to enter all my prices first?',
              'No. Savour calculates straight away with guide prices, marked with ≈. You add your own prices whenever you like.'
            ],
            [
              'Can anyone else see my prices?',
              'No. Only you see your purchase prices, also in a kitchen team. You can share them anonymously to improve the guide prices; Savour only uses a shared price once it comes from at least five kitchens.'
            ],
            [
              'What does food cost in Savour cost?',
              'Food cost is part of Savour Pro: €2.99 a month, €8.49 per 3 months or €29.99 a year. New accounts get 7 days of Pro for free.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Everything about the feature is on [Food cost](/en/food-cost). Want to look first? In the [demo](/en?demo=1) Savour calculates with the same guide prices, without an account.'
  }
};

export const FOODCOST_LIVE_POST_DE = {
  [KEY]: {
    slug: 'de/blog/wareneinsatz-ohne-preise-eintragen',
    title: 'Wareneinsatz, ohne erst Preise einzutragen: so geht es in Savour',
    desc: 'Der Wareneinsatz ist in Savour. Du siehst sofort, was ein Rezept kostet, auch ohne eigene Preisliste: Savour kennt den Preis von über 1.000 Produkten. Deine eigenen Preise und dein Lieferantenrabatt gehen vor. Savour Pro.',
    h1: 'Wareneinsatz, ohne erst Preise einzutragen',
    lead: 'Die meisten Köche fangen nie mit der Kalkulation an, weil man erst Hunderte Preise eintippen muss. Deshalb geht Savour den umgekehrten Weg: Du siehst sofort einen Preis und machst ihn danach genau.',
    brief: [
      'Savour kennt einen Richtpreis für über 1.000 Produkte. Du siehst also sofort, was ein Rezept kostet.',
      'Deine eigenen Preise gehen vor, und ein Lieferantenrabatt zählt sofort mit.',
      'Wareneinsatz und Menüs gehören zu Savour Pro. Neue Konten bekommen 7 Tage Pro gratis.'
    ],
    sections: [
      [
        'Warum die Kalkulation oft liegen bleibt',
        'Ein Kalkulationsprogramm ist erst etwas wert, wenn es deine Preise kennt. Also tippst du zuerst eine Preisliste ab, verknüpfst jedes Produkt mit deinen Rezepten, und erst dann siehst du die erste Zahl. Mitten in der Saison kommt niemand dazu. Es bleibt liegen, und dein Wareneinsatz bleibt eine Schätzung auf der Rückseite eines Lieferscheins.'
      ],
      [
        'Wir machen es umgekehrt',
        'Savour hat für über 1.000 Produkte aus der Profiküche einen Richtpreis: einen gerundeten Gastro-Preis ohne MwSt., pro Kilo, Liter oder Stück. Öffne ein Rezept und du siehst sofort, was es kostet. Einen Richtpreis erkennst du am Zeichen ≈, damit du immer weißt, was du siehst. Steht in deinem Rezept ein Produkt, für das Savour noch keinen Preis kennt? Dann ergänzen wir ihn.',
        {
          tip: [
            'Auch was du nie wiegst',
            'Eine Lauchstange, eine Knoblauchzehe oder ein Lorbeerblatt steht selten in Gramm im Rezept. Savour nimmt dann ein übliches Gewicht mit Quelle, bis du selbst eins einträgst. Salz und Pfeffer ohne Menge zählen als ein fester Betrag, den du wählst, und Leitungswasser kostet nichts.'
          ]
        }
      ],
      [
        'Deine eigenen Preise gehen vor',
        'Richtpreise sind ein Anfang. Dein eigener Einkauf ist die Wahrheit. Deshalb kannst du deine Preise auf drei Arten hinzufügen, und ab dann rechnet Savour mit deinem Preis statt mit dem Richtpreis.',
        {
          steps: [
            [
              'Preisliste laden',
              'Die Preisliste deines Lieferanten als Excel oder CSV. Savour liest die Spalten; du bestätigst jede Zeile.'
            ],
            [
              'Lieferschein oder Rechnung lesen',
              'Ein PDF, Excel, CSV oder ein Foto. Savour rechnet jede Zeile nach: Menge mal Preis muss der Betrag sein. Nur was sicher stimmt, ist angehakt.'
            ],
            ['Selbst eintragen', 'Einen einzelnen Preis kannst du immer ändern, auch aus einem Rezept heraus.']
          ]
        },
        'Savour schlägt vor, welches Produkt zu welcher Zutat gehört, und du bestätigst, auch alles auf einmal. Nichts ändert sich, ohne dass du es siehst. Und eine alte Rechnung verdrängt nie einen neueren Preis.'
      ],
      [
        'Lieferantenrabatt zählt sofort mit',
        'Viele Küchen haben mit ihrem Großhändler einen festen Rabatt vereinbart. Trag den Prozentsatz einmal bei diesem Lieferanten ein, und jeder Preis dieses Lieferanten rechnet sofort damit: in jedem Rezept, jedem Gericht und jedem Menü.',
        {
          head: ['Auf der Preisliste', 'Rabatt', 'Womit Savour rechnet'],
          rows: [['18,90 €', '4 %', '18,14 €']],
          note: 'Rechenbeispiel: 18,90 € × 0,96, auf den Cent gerundet.'
        }
      ],
      [
        'Vom Rezept zum Gericht zum Menü',
        'Ein Gericht besteht aus Komponenten, und jede Komponente ist ein Rezept. Savour rechnet durch deine Grundrezepte hindurch zurück auf die Portion auf dem Teller. Pro Gericht siehst du die Kosten, deinen Wareneinsatz und was dir bleibt; gib ein Ziel an, und Savour nennt den passenden Verkaufspreis. In [Menüs](/de/menues) setzt du diese Gerichte auf deine Karte oder in ein Gängemenü, mit Kosten, MEP-Listen pro Posten und einer Allergenkarte für den Service.'
      ],
      [
        'Häufige Fragen',
        'Kurze Antworten zum schnellen Nachschlagen.',
        {
          faq: [
            [
              'Muss ich erst alle Preise eintragen?',
              'Nein. Savour rechnet sofort mit Richtpreisen, erkennbar an ≈. Deine eigenen Preise fügst du hinzu, wann du willst.'
            ],
            [
              'Sieht jemand anders meine Preise?',
              'Nein. Deine Einkaufspreise siehst nur du, auch in einem Küchenteam. Du kannst sie anonym teilen, um die Richtpreise zu verbessern; Savour rechnet erst mit einem geteilten Preis, wenn er von mindestens fünf Küchen kommt.'
            ],
            [
              'Was kostet der Wareneinsatz in Savour?',
              'Er gehört zu Savour Pro: 2,99 € pro Monat, 8,49 € pro 3 Monate oder 29,99 € pro Jahr. Neue Konten bekommen 7 Tage Pro gratis.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Alles über die Funktion steht unter [Wareneinsatz](/de/wareneinsatz). Willst du erst schauen? In der [Demo](/de?demo=1) rechnet Savour ohne Konto mit denselben Richtpreisen.'
  }
};

export const FOODCOST_LIVE_POST_ES = {
  [KEY]: {
    slug: 'es/blog/escandallo-sin-meter-precios',
    title: 'Escandallo sin meter precios primero: así funciona en Savour',
    desc: 'El escandallo ya está en Savour. Ves al momento lo que cuesta una receta, también sin tu propia lista de precios: Savour conoce el precio de más de 1.000 productos. Tus precios y el descuento de tu proveedor van primero. Savour Pro.',
    h1: 'Escandallo sin meter precios primero',
    lead: 'La mayoría de los cocineros nunca empieza con el escandallo, porque primero hay que teclear cientos de precios. Por eso Savour lo hace al revés: ves un coste al momento y luego lo afinas.',
    brief: [
      'Savour conoce un precio orientativo de más de 1.000 productos, así que ves al momento lo que cuesta una receta.',
      'Tus propios precios van primero, y el descuento de tu proveedor cuenta al momento.',
      'El escandallo y las cartas forman parte de Savour Pro. Las cuentas nuevas tienen 7 días de Pro gratis.'
    ],
    sections: [
      [
        'Por qué el escandallo suele quedarse a medias',
        'Un programa de escandallo solo sirve cuando conoce tus precios. Así que empiezas copiando una lista de precios, vinculando cada producto a tus recetas, y solo entonces ves la primera cifra. En plena temporada nadie llega. Se queda a medias, y tu coste sigue siendo un cálculo en el reverso de un albarán.'
      ],
      [
        'Nosotros lo hacemos al revés',
        'Savour tiene un precio orientativo para más de 1.000 productos de la cocina profesional: un precio de hostelería redondeado sin IVA, por kilo, litro o unidad. Abre una receta y ves al momento lo que cuesta. Un precio orientativo se reconoce por el signo ≈, para que siempre sepas lo que estás viendo. ¿Hay un producto en tu receta del que Savour aún no tiene precio? Lo añadimos nosotros.',
        {
          tip: [
            'También lo que nunca pesas',
            'Un puerro, un diente de ajo o una hoja de laurel rara vez están en gramos en una receta. Savour usa entonces un peso habitual con fuente, hasta que pongas el tuyo. La sal y la pimienta sin cantidad cuentan como un importe fijo que eliges tú, y el agua del grifo no cuesta nada.'
          ]
        }
      ],
      [
        'Tus propios precios van primero',
        'Los precios orientativos son un comienzo. Tu propia compra es la verdad. Por eso puedes añadir tus precios de tres maneras, y desde ese momento Savour usa tu precio en lugar del orientativo.',
        {
          steps: [
            [
              'Cargar una lista de precios',
              'La lista de tu proveedor en Excel o csv. Savour lee las columnas; tú apruebas cada línea.'
            ],
            [
              'Leer un albarán o una factura',
              'Un PDF, Excel, csv o una foto. Savour comprueba cada línea: cantidad por precio debe dar el importe. Solo lo que seguro cuadra queda marcado.'
            ],
            ['Escribirlo tú', 'Siempre puedes cambiar un precio suelto, también desde una receta.']
          ]
        },
        'Savour propone qué producto va con qué ingrediente, y tú lo apruebas, también todo a la vez. Nada cambia sin que lo veas. Y una factura antigua nunca sustituye un precio más reciente.'
      ],
      [
        'El descuento del proveedor cuenta al momento',
        'Muchas cocinas tienen pactado un descuento fijo con su mayorista. Escribe ese porcentaje una vez en ese proveedor, y cada precio de ese proveedor lo incluye al momento: en cada receta, cada plato y cada carta.',
        {
          head: ['En la lista de precios', 'Descuento', 'Con lo que calcula Savour'],
          rows: [['18,90 €', '4 %', '18,14 €']],
          note: 'Ejemplo: 18,90 € × 0,96, redondeado al céntimo.'
        }
      ],
      [
        'De la receta al plato y a la carta',
        'Un plato se compone de elaboraciones, y cada elaboración es una receta. Savour calcula a través de tus recetas base hasta la ración en el plato. Por plato ves el coste, tu food cost y lo que te queda; indica un objetivo y Savour te dice el precio de venta que corresponde. En [Cartas](/es/cartas) pones esos platos en tu carta o en un menú por pasos, con coste, listas MEP por partida y una carta de alérgenos para sala.'
      ],
      [
        'Preguntas frecuentes',
        'Respuestas cortas, para consultar rápido.',
        {
          faq: [
            [
              '¿Tengo que meter primero todos mis precios?',
              'No. Savour calcula al momento con precios orientativos, marcados con ≈. Añades tus propios precios cuando quieras.'
            ],
            [
              '¿Alguien más ve mis precios?',
              'No. Tus precios de compra solo los ves tú, también en un equipo de cocina. Puedes compartirlos de forma anónima para mejorar los precios orientativos; Savour solo usa un precio compartido cuando viene de al menos cinco cocinas.'
            ],
            [
              '¿Cuánto cuesta el escandallo en Savour?',
              'Forma parte de Savour Pro: 2,99 € al mes, 8,49 € cada 3 meses o 29,99 € al año. Las cuentas nuevas tienen 7 días de Pro gratis.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Todo sobre la función está en [Escandallo](/es/escandallo). ¿Quieres verlo primero? En la [demo](/es?demo=1) Savour calcula sin cuenta con los mismos precios orientativos.'
  }
};

export const FOODCOST_LIVE_POST_FR = {
  [KEY]: {
    slug: 'fr/blog/food-cost-sans-saisir-de-prix',
    title: 'Le food cost sans saisir de prix d’abord : comment ça marche dans Savour',
    desc: 'Le food cost est dans Savour. Tu vois tout de suite ce que coûte une recette, même sans ta propre liste de prix : Savour connaît le prix de plus de 1 000 produits. Tes prix et la remise de ton fournisseur passent en premier. Savour Pro.',
    h1: 'Le food cost sans saisir de prix d’abord',
    lead: 'La plupart des chefs ne commencent jamais le food cost, parce qu’il faut d’abord saisir des centaines de prix. C’est pourquoi Savour fait l’inverse : tu vois un coût tout de suite, puis tu l’affines.',
    brief: [
      'Savour connaît un prix indicatif pour plus de 1 000 produits : tu vois tout de suite ce que coûte une recette.',
      'Tes propres prix passent en premier, et la remise de ton fournisseur compte tout de suite.',
      'Le food cost et les cartes font partie de Savour Pro. Les nouveaux comptes ont 7 jours de Pro offerts.'
    ],
    sections: [
      [
        'Pourquoi le food cost reste souvent en plan',
        'Un logiciel de food cost ne vaut quelque chose que s’il connaît tes prix. Alors tu commences par recopier une liste de prix, relier chaque produit à tes recettes, et seulement ensuite tu vois le premier chiffre. En pleine saison, personne n’y arrive. Ça reste en plan, et ton coût reste une estimation au dos d’un bon de livraison.'
      ],
      [
        'Nous faisons l’inverse',
        'Savour a un prix indicatif pour plus de 1 000 produits de la cuisine professionnelle : un prix CHR arrondi hors TVA, au kilo, au litre ou à la pièce. Ouvre une recette et tu vois tout de suite ce qu’elle coûte. Le signe ≈ indique un prix indicatif, pour que tu saches toujours ce que tu regardes. Un produit de ta recette n’a pas encore de prix dans Savour ? Nous l’ajoutons.',
        {
          tip: [
            'Même ce que tu ne pèses jamais',
            'Un poireau, une gousse d’ail ou une feuille de laurier figurent rarement en grammes dans une recette. Savour utilise alors un poids courant avec sa source, jusqu’à ce que tu saisisses le tien. Le sel et le poivre sans quantité comptent comme un montant fixe que tu choisis, et l’eau du robinet ne coûte rien.'
          ]
        }
      ],
      [
        'Tes propres prix passent en premier',
        'Les prix indicatifs sont un début. Tes propres achats sont la vérité. Tu peux donc ajouter tes prix de trois façons, et dès lors Savour utilise ton prix au lieu du prix indicatif.',
        {
          steps: [
            [
              'Charger une liste de prix',
              'La liste de ton fournisseur en Excel ou csv. Savour lit les colonnes ; tu valides chaque ligne.'
            ],
            [
              'Lire un bon de livraison ou une facture',
              'Un PDF, Excel, csv ou une photo. Savour vérifie chaque ligne : quantité fois prix doit donner le montant. Seul ce qui est sûr est coché.'
            ],
            ['Le saisir toi-même', 'Tu peux toujours modifier un prix, aussi depuis une recette.']
          ]
        },
        'Savour propose quel produit va avec quel ingrédient, et tu valides, tout d’un coup si tu veux. Rien ne change sans que tu le voies. Et une vieille facture ne remplace jamais un prix plus récent.'
      ],
      [
        'La remise du fournisseur compte tout de suite',
        'Beaucoup de cuisines ont négocié une remise fixe avec leur grossiste. Saisis ce pourcentage une fois pour ce fournisseur, et chaque prix de ce fournisseur en tient compte tout de suite : dans chaque recette, chaque plat et chaque carte.',
        {
          head: ['Sur la liste de prix', 'Remise', 'Ce que Savour utilise'],
          rows: [['18,90 €', '4 %', '18,14 €']],
          note: 'Exemple : 18,90 € × 0,96, arrondi au centime.'
        }
      ],
      [
        'De la recette au plat et à la carte',
        'Un plat se compose d’éléments, et chaque élément est une recette. Savour calcule à travers tes recettes de base jusqu’à la portion dans l’assiette. Pour chaque plat, tu vois le coût, ton food cost et ce qui te reste ; fixe un objectif et Savour t’indique le prix de vente qui va avec. Dans [Cartes et menus](/fr/cartes-et-menus), tu places ces plats sur ta carte ou dans un menu en plusieurs services, avec coût, listes MEP par poste et une carte des allergènes pour la salle.'
      ],
      [
        'Questions fréquentes',
        'Des réponses courtes, à consulter vite.',
        {
          faq: [
            [
              'Dois-je d’abord saisir tous mes prix ?',
              'Non. Savour calcule tout de suite avec des prix indicatifs, signalés par ≈. Tu ajoutes tes propres prix quand tu veux.'
            ],
            [
              'Quelqu’un d’autre voit-il mes prix ?',
              'Non. Tes prix d’achat, toi seul les vois, même dans une équipe de cuisine. Tu peux les partager de façon anonyme pour améliorer les prix indicatifs ; Savour n’utilise un prix partagé que s’il vient d’au moins cinq cuisines.'
            ],
            [
              'Combien coûte le food cost dans Savour ?',
              'Il fait partie de Savour Pro : 2,99 € par mois, 8,49 € par 3 mois ou 29,99 € par an. Les nouveaux comptes ont 7 jours de Pro offerts.'
            ]
          ]
        }
      ]
    ],
    outro:
      'Tout sur la fonction se trouve sur [Food cost](/fr/food-cost). Tu veux d’abord regarder ? Dans la [démo](/fr?demo=1), Savour calcule sans compte avec les mêmes prix indicatifs.'
  }
};
