// Functiepagina's "Foodcost" en "Menu's" (live sinds 2026-12-21), in vijf talen. tools/build-seo.mjs zet ze tussen
// de functies, direct na "Mep-lijsten". Alles wat hier staat, klopt met js/features/foodcost*.js, menus.js,
// delivery-*.js en tools/richtprijzen.mjs: alles is Savour Pro (costCanEdit, savour_i_am_pro), richtprijzen voor
// ruim 1.000 producten (zonder btw, afgerond, met ≈), eigen prijzen gaan voor zodra het product gekoppeld is,
// korting per leverancier werkt op al zijn prijzen, een oudere bon verdringt nooit een nieuwere prijs.
// Nooit een leverancier noemen en nooit cijfers verzinnen.
// FOODCOST_FEATURE / MENUS_FEATURE[lang]: de pagina; *_RICH[lang]: voordelen, schermen uit de demo en vragen.
// Beelden: assets/app/foodcost-gerecht-<taal>.jpg, foodcost-telefoon-<taal>.jpg, menu-kaart-<taal>.jpg en
// menu-allergenen-<taal>.jpg, uit de schermen van de rondleiding (npm run rondleiding).

const shot = (name, alt, title, text) => ({ shot: `/assets/app/${name}-{lang}.jpg`, alt, title, text });

export const FOODCOST_FEATURE = {
  nl: {
    slug: 'foodcost',
    menu: 'Kostprijs (foodcost)',
    short: 'De kostprijs van elk recept en gerecht, meteen, ook zonder eigen prijslijst. Savour Pro.',
    title: 'Foodcost berekenen vanuit je recepten, meteen met prijzen | Savour',
    desc: 'Savour rekent de kostprijs van je recepten, gerechten en menu’s uit. Je hoeft niet eerst prijzen in te vullen: Savour kent de prijs van ruim 1.000 producten. Je eigen prijzen en leverancierskorting gaan voor. Savour Pro.',
    h1: 'Kostprijs (foodcost), zonder eerst prijzen in te tikken',
    lead: 'Bij de meeste foodcost-programma’s begin je met een middag prijzen invullen. Bij Savour niet: je opent een recept en ziet meteen wat het kost. Wil je het precies, dan laad je je eigen prijzen in. Foodcost hoort bij Savour Pro.',
    sections: [
      [
        'Meteen een kostprijs, ook zonder eigen prijzen',
        'Savour heeft voor ruim 1.000 producten uit de professionele keuken een richtprijs: een afgeronde horecaprijs zonder btw, per kilo, liter of stuk. Daarmee rekent Savour meteen de kostprijs van je recepten uit. Je ziet altijd dat het een richtprijs is, aan het teken ≈. Staat er een product in je recept waar Savour nog geen prijs van kent? Dan vullen wij die aan.'
      ],
      [
        'Je eigen prijzen gaan voor',
        'Laad de prijslijst van je leverancier in (Excel of csv), lees een pakbon of factuur in (PDF, Excel, csv of een foto) of vul een prijs zelf in. Savour stelt voor welk product bij welk ingrediënt hoort; jij keurt het goed, ook alles in één keer. Vanaf dat moment rekent dat ingrediënt met jouw prijs in plaats van de richtprijs. Een oude bon verdringt nooit een nieuwere prijs.'
      ],
      [
        'Korting bij je leverancier telt meteen mee',
        'Heb je met een leverancier een percentage korting afgesproken? Vul het één keer in bij die leverancier. Elke prijs van die leverancier, in elk recept, gerecht en menu, rekent meteen met de korting.'
      ],
      [
        'Door je basisrecepten heen',
        'Een gerecht bestaat uit componenten: de saus, de garnituur, de basis. Savour rekent door je basisrecepten heen en rekent elk recept terug naar de portie op het bord. Een prei, een teen knoflook of een laurierblad zonder gewicht? Savour gebruikt een gangbaar gewicht met bron, tot je zelf een gewicht invult. Zout en peper zonder hoeveelheid tellen als één vast bedrag dat jij kiest.'
      ],
      [
        'Wat je moet vragen en wat je overhoudt',
        'Per gerecht zie je de kostprijs per portie, je foodcost-percentage, de verkoopprijs met en zonder btw en wat je eraan overhoudt. Geef je een doel op, bijvoorbeeld 30% foodcost, dan zegt Savour welke verkoopprijs daarbij hoort.'
      ],
      [
        'Jouw prijzen zijn van jou',
        'Je eigen inkoopprijzen ziet alleen jij, ook in een keukenteam. Wil je helpen de richtprijzen beter te maken, dan kun je je prijzen anoniem delen; Savour rekent pas met een gedeelde prijs als die van minstens vijf keukens komt.'
      ],
      [
        'Savour Pro',
        'Foodcost hoort bij Savour Pro, net als Menu’s, onbeperkt recepten en de AI-import. Nieuwe accounts krijgen 7 dagen Pro gratis. In de demo zie je zonder account hoe het werkt.'
      ]
    ]
  },
  en: {
    slug: 'en/food-cost',
    menu: 'Food cost',
    short: 'The cost of every recipe and dish, straight away, even without your own price list. Savour Pro.',
    title: 'Food cost from your own recipes, with prices from day one | Savour',
    desc: 'Savour works out the cost of your recipes, dishes and menus. You do not have to enter prices first: Savour knows the price of over 1,000 products. Your own prices and supplier discount come first. Savour Pro.',
    h1: 'Food cost, without typing in prices first',
    lead: 'With most food cost software you start with an afternoon of entering prices. Not with Savour: you open a recipe and see straight away what it costs. Want it exact? Load your own prices. Food cost is part of Savour Pro.',
    sections: [
      [
        'A cost price straight away, even without your own prices',
        'Savour has a guide price for over 1,000 products used in professional kitchens: a rounded trade price excluding VAT, per kilo, litre or piece. Savour uses it to work out the cost of your recipes straight away. You can always tell it is a guide price by the ≈ sign. Is there a product in your recipe Savour has no price for yet? We add it.'
      ],
      [
        'Your own prices come first',
        'Load your supplier’s price list (Excel or csv), read a delivery note or invoice (PDF, Excel, csv or a photo) or enter a price yourself. Savour suggests which product belongs to which ingredient; you approve it, all at once if you like. From then on that ingredient uses your price instead of the guide price. An old invoice never replaces a newer price.'
      ],
      [
        'Supplier discount counts straight away',
        'Agreed a percentage discount with a supplier? Enter it once for that supplier. Every price from that supplier, in every recipe, dish and menu, includes the discount straight away.'
      ],
      [
        'Through your base recipes',
        'A dish is made of components: the sauce, the garnish, the base. Savour calculates through your base recipes and works every recipe back to the portion on the plate. A leek, a clove of garlic or a bay leaf without a weight? Savour uses a common weight with a source until you enter your own. Salt and pepper without an amount count as one fixed amount you choose.'
      ],
      [
        'What to charge and what you keep',
        'For every dish you see the cost per portion, your food cost percentage, the selling price with and without VAT and what you keep. Set a target, for example 30% food cost, and Savour tells you the selling price that goes with it.'
      ],
      [
        'Your prices are yours',
        'Only you see your own purchase prices, also in a kitchen team. If you want to help improve the guide prices, you can share your prices anonymously; Savour only uses a shared price once it comes from at least five kitchens.'
      ],
      [
        'Savour Pro',
        'Food cost is part of Savour Pro, just like Menus, unlimited recipes and the AI import. New accounts get 7 days of Pro for free. The demo shows how it works without an account.'
      ]
    ]
  },
  de: {
    slug: 'de/wareneinsatz',
    menu: 'Wareneinsatz',
    short: 'Die Kosten jedes Rezepts und Gerichts, sofort, auch ohne eigene Preisliste. Savour Pro.',
    title: 'Wareneinsatz aus deinen Rezepten berechnen, sofort mit Preisen | Savour',
    desc: 'Savour berechnet die Kosten deiner Rezepte, Gerichte und Menüs. Du musst nicht erst Preise eintragen: Savour kennt den Preis von über 1.000 Produkten. Deine eigenen Preise und Lieferantenrabatte gehen vor. Savour Pro.',
    h1: 'Wareneinsatz, ohne erst Preise einzutippen',
    lead: 'Bei den meisten Kalkulationsprogrammen fängst du mit einem Nachmittag Preise eintragen an. Bei Savour nicht: Du öffnest ein Rezept und siehst sofort, was es kostet. Willst du es genau, lädst du deine eigenen Preise. Der Wareneinsatz gehört zu Savour Pro.',
    sections: [
      [
        'Sofort ein Preis, auch ohne eigene Preise',
        'Savour hat für über 1.000 Produkte aus der Profiküche einen Richtpreis: einen gerundeten Gastro-Preis ohne MwSt., pro Kilo, Liter oder Stück. Damit berechnet Savour sofort die Kosten deiner Rezepte. Am Zeichen ≈ siehst du immer, dass es ein Richtpreis ist. Steht in deinem Rezept ein Produkt, für das Savour noch keinen Preis kennt? Dann ergänzen wir ihn.'
      ],
      [
        'Deine eigenen Preise gehen vor',
        'Lade die Preisliste deines Lieferanten (Excel oder CSV), lies einen Lieferschein oder eine Rechnung ein (PDF, Excel, CSV oder ein Foto) oder trag einen Preis selbst ein. Savour schlägt vor, welches Produkt zu welcher Zutat gehört; du bestätigst, auch alles auf einmal. Ab dann rechnet diese Zutat mit deinem Preis statt mit dem Richtpreis. Eine alte Rechnung verdrängt nie einen neueren Preis.'
      ],
      [
        'Lieferantenrabatt zählt sofort mit',
        'Hast du mit einem Lieferanten einen Rabatt in Prozent vereinbart? Trag ihn einmal bei diesem Lieferanten ein. Jeder Preis dieses Lieferanten, in jedem Rezept, Gericht und Menü, rechnet sofort mit dem Rabatt.'
      ],
      [
        'Durch deine Grundrezepte hindurch',
        'Ein Gericht besteht aus Komponenten: die Sauce, die Garnitur, die Basis. Savour rechnet durch deine Grundrezepte hindurch und rechnet jedes Rezept auf die Portion auf dem Teller zurück. Eine Lauchstange, eine Knoblauchzehe oder ein Lorbeerblatt ohne Gewicht? Savour nimmt ein übliches Gewicht mit Quelle, bis du selbst eins einträgst. Salz und Pfeffer ohne Menge zählen als ein fester Betrag, den du wählst.'
      ],
      [
        'Was du verlangen solltest und was dir bleibt',
        'Pro Gericht siehst du die Kosten pro Portion, deinen Wareneinsatz in Prozent, den Verkaufspreis mit und ohne MwSt. und was dir bleibt. Gib ein Ziel an, zum Beispiel 30 % Wareneinsatz, und Savour nennt den passenden Verkaufspreis.'
      ],
      [
        'Deine Preise gehören dir',
        'Deine Einkaufspreise siehst nur du, auch in einem Küchenteam. Wenn du die Richtpreise verbessern willst, kannst du deine Preise anonym teilen; Savour rechnet erst mit einem geteilten Preis, wenn er von mindestens fünf Küchen kommt.'
      ],
      [
        'Savour Pro',
        'Der Wareneinsatz gehört zu Savour Pro, genau wie Menüs, unbegrenzt Rezepte und der KI-Import. Neue Konten bekommen 7 Tage Pro gratis. In der Demo siehst du ohne Konto, wie es funktioniert.'
      ]
    ]
  },
  es: {
    slug: 'es/escandallo',
    menu: 'Escandallo',
    short: 'El coste de cada receta y plato, al momento, también sin tu propia lista de precios. Savour Pro.',
    title: 'Escandallo desde tus recetas, con precios desde el primer día | Savour',
    desc: 'Savour calcula el coste de tus recetas, platos y cartas. No tienes que meter precios primero: Savour conoce el precio de más de 1.000 productos. Tus propios precios y el descuento de tu proveedor van primero. Savour Pro.',
    h1: 'Escandallo, sin teclear precios primero',
    lead: 'Con la mayoría de programas de escandallo empiezas con una tarde metiendo precios. Con Savour no: abres una receta y ves al momento lo que cuesta. ¿Lo quieres exacto? Carga tus propios precios. El escandallo forma parte de Savour Pro.',
    sections: [
      [
        'Un coste al momento, también sin tus precios',
        'Savour tiene un precio orientativo para más de 1.000 productos de la cocina profesional: un precio de hostelería redondeado sin IVA, por kilo, litro o unidad. Con él Savour calcula al momento el coste de tus recetas. Siempre ves que es un precio orientativo por el signo ≈. ¿Hay un producto en tu receta del que Savour aún no tiene precio? Lo añadimos nosotros.'
      ],
      [
        'Tus propios precios van primero',
        'Carga la lista de precios de tu proveedor (Excel o csv), lee un albarán o una factura (PDF, Excel, csv o una foto) o escribe un precio tú mismo. Savour propone qué producto va con qué ingrediente; tú lo apruebas, también todo a la vez. A partir de ahí ese ingrediente usa tu precio en lugar del orientativo. Una factura antigua nunca sustituye un precio más reciente.'
      ],
      [
        'El descuento del proveedor cuenta al momento',
        '¿Has pactado un descuento en porcentaje con un proveedor? Escríbelo una vez en ese proveedor. Cada precio de ese proveedor, en cada receta, plato y carta, ya incluye el descuento.'
      ],
      [
        'A través de tus recetas base',
        'Un plato se compone de elaboraciones: la salsa, la guarnición, la base. Savour calcula a través de tus recetas base y lleva cada receta a la ración en el plato. ¿Un puerro, un diente de ajo o una hoja de laurel sin peso? Savour usa un peso habitual con fuente, hasta que pongas el tuyo. La sal y la pimienta sin cantidad cuentan como un importe fijo que eliges tú.'
      ],
      [
        'Cuánto cobrar y cuánto te queda',
        'Por plato ves el coste por ración, tu porcentaje de food cost, el precio de venta con y sin IVA y lo que te queda. Indica un objetivo, por ejemplo un 30 % de food cost, y Savour te dice el precio de venta que corresponde.'
      ],
      [
        'Tus precios son tuyos',
        'Tus precios de compra solo los ves tú, también en un equipo de cocina. Si quieres ayudar a mejorar los precios orientativos, puedes compartir tus precios de forma anónima; Savour solo usa un precio compartido cuando viene de al menos cinco cocinas.'
      ],
      [
        'Savour Pro',
        'El escandallo forma parte de Savour Pro, igual que las cartas, recetas ilimitadas y la importación con IA. Las cuentas nuevas tienen 7 días de Pro gratis. En la demo ves cómo funciona sin cuenta.'
      ]
    ]
  },
  fr: {
    slug: 'fr/food-cost',
    menu: 'Food cost',
    short: 'Le coût de chaque recette et plat, tout de suite, même sans ta propre liste de prix. Savour Pro.',
    title: 'Food cost à partir de tes recettes, avec des prix dès le premier jour | Savour',
    desc: 'Savour calcule le coût de tes recettes, plats et cartes. Pas besoin de saisir des prix d’abord : Savour connaît le prix de plus de 1 000 produits. Tes propres prix et la remise de ton fournisseur passent en premier. Savour Pro.',
    h1: 'Le food cost, sans saisir de prix d’abord',
    lead: 'Avec la plupart des logiciels de food cost, tu commences par un après-midi de saisie de prix. Pas avec Savour : tu ouvres une recette et tu vois tout de suite ce qu’elle coûte. Tu veux être précis ? Charge tes propres prix. Le food cost fait partie de Savour Pro.',
    sections: [
      [
        'Un coût tout de suite, même sans tes prix',
        'Savour a un prix indicatif pour plus de 1 000 produits de la cuisine professionnelle : un prix CHR arrondi hors TVA, au kilo, au litre ou à la pièce. Savour s’en sert pour calculer tout de suite le coût de tes recettes. Le signe ≈ t’indique toujours qu’il s’agit d’un prix indicatif. Un produit de ta recette n’a pas encore de prix dans Savour ? Nous l’ajoutons.'
      ],
      [
        'Tes propres prix passent en premier',
        'Charge la liste de prix de ton fournisseur (Excel ou csv), lis un bon de livraison ou une facture (PDF, Excel, csv ou une photo) ou saisis un prix toi-même. Savour propose quel produit va avec quel ingrédient ; tu valides, tout d’un coup si tu veux. Dès lors, cet ingrédient utilise ton prix au lieu du prix indicatif. Une vieille facture ne remplace jamais un prix plus récent.'
      ],
      [
        'La remise du fournisseur compte tout de suite',
        'Tu as négocié une remise en pourcentage avec un fournisseur ? Saisis-la une fois pour ce fournisseur. Chaque prix de ce fournisseur, dans chaque recette, plat et carte, tient compte de la remise tout de suite.'
      ],
      [
        'À travers tes recettes de base',
        'Un plat se compose d’éléments : la sauce, la garniture, la base. Savour calcule à travers tes recettes de base et ramène chaque recette à la portion dans l’assiette. Un poireau, une gousse d’ail ou une feuille de laurier sans poids ? Savour utilise un poids courant avec sa source, jusqu’à ce que tu saisisses le tien. Le sel et le poivre sans quantité comptent comme un montant fixe que tu choisis.'
      ],
      [
        'Ce qu’il faut facturer et ce qui te reste',
        'Pour chaque plat, tu vois le coût par portion, ton pourcentage de food cost, le prix de vente TTC et HT et ce qui te reste. Fixe un objectif, par exemple 30 % de food cost, et Savour t’indique le prix de vente qui va avec.'
      ],
      [
        'Tes prix t’appartiennent',
        'Tes prix d’achat, toi seul les vois, même dans une équipe de cuisine. Si tu veux aider à améliorer les prix indicatifs, tu peux partager tes prix de façon anonyme ; Savour n’utilise un prix partagé que s’il vient d’au moins cinq cuisines.'
      ],
      [
        'Savour Pro',
        'Le food cost fait partie de Savour Pro, comme les cartes, les recettes illimitées et l’import par IA. Les nouveaux comptes ont 7 jours de Pro offerts. La démo te montre comment ça marche, sans compte.'
      ]
    ]
  }
};

export const FOODCOST_FEATURE_RICH = {
  nl: {
    benefits: [
      ['Meteen prijzen', 'Ruim 1.000 richtprijzen: je ziet direct wat een recept kost.'],
      ['Jouw prijzen gaan voor', 'Prijslijst, pakbon of factuur inladen, met je eigen korting.'],
      ['Savour Pro', 'Foodcost en Menu’s horen bij Pro. 7 dagen gratis proberen.']
    ],
    showcase: [
      shot(
        'foodcost-gerecht',
        'Een gerecht in Savour met de kostprijs per component, het foodcost-percentage en de verkoopprijs',
        'Per gerecht, per component',
        'Wat elke component kost, je foodcost-percentage en wat je eraan overhoudt. [Probeer het in de demo](@demo).'
      ),
      shot(
        'foodcost-telefoon',
        'De gerechten van een menu met hun kostprijs in Savour op een telefoon',
        'Ook op je telefoon',
        'Alle gerechten per menu, met kostprijs en foodcost-percentage. Even nakijken tussen twee services door.'
      )
    ],
    faq: [
      [
        'Moet ik eerst al mijn prijzen invullen?',
        'Nee. Savour rekent meteen met richtprijzen: afgeronde horecaprijzen zonder btw, te herkennen aan ≈. Je eigen prijzen voeg je toe wanneer je wilt, en die gaan dan voor.'
      ],
      [
        'Waar komen de richtprijzen vandaan?',
        'We stellen ze met de hand samen uit gangbare horecaprijzen, afgerond en zonder btw. We noemen geen leverancier en verzinnen nooit een prijs. Mist er een product? Dan vullen wij het aan.'
      ],
      [
        'Hoe laad ik mijn eigen prijzen in?',
        'Met de prijslijst van je leverancier (Excel of csv), een pakbon of factuur (PDF, Excel, csv of een foto) of met de hand. Je kijkt alles na voordat er iets wordt opgeslagen. Een foto of scan leest de AI; dat telt als AI-import.'
      ],
      [
        'Wat kost het?',
        'Foodcost hoort bij Savour Pro: €2,99 per maand, €8,49 per 3 maanden of €29,99 per jaar. Nieuwe accounts krijgen 7 dagen Pro gratis.'
      ]
    ]
  },
  en: {
    benefits: [
      ['Prices straight away', 'Over 1,000 guide prices: you see at once what a recipe costs.'],
      ['Your prices first', 'Load a price list, delivery note or invoice, with your own discount.'],
      ['Savour Pro', 'Food cost and Menus are part of Pro. Try it free for 7 days.']
    ],
    showcase: [
      shot(
        'foodcost-gerecht',
        'A dish in Savour with the cost per component, the food cost percentage and the selling price',
        'Per dish, per component',
        'What every component costs, your food cost percentage and what you keep. [Try it in the demo](@demo).'
      ),
      shot(
        'foodcost-telefoon',
        'The dishes of a menu with their cost in Savour on a phone',
        'On your phone too',
        'Every dish per menu, with cost and food cost percentage. A quick check between two services.'
      )
    ],
    faq: [
      [
        'Do I have to enter all my prices first?',
        'No. Savour calculates straight away with guide prices: rounded trade prices excluding VAT, marked with ≈. You add your own prices whenever you like, and they come first.'
      ],
      [
        'Where do the guide prices come from?',
        'We put them together by hand from common trade prices, rounded and excluding VAT. We never name a supplier and never make up a price. Missing a product? We add it.'
      ],
      [
        'How do I load my own prices?',
        'With your supplier’s price list (Excel or csv), a delivery note or invoice (PDF, Excel, csv or a photo) or by hand. You check everything before anything is saved. A photo or scan is read by the AI; that counts as an AI import.'
      ],
      [
        'What does it cost?',
        'Food cost is part of Savour Pro: €2.99 a month, €8.49 per 3 months or €29.99 a year. New accounts get 7 days of Pro for free.'
      ]
    ]
  },
  de: {
    benefits: [
      ['Sofort Preise', 'Über 1.000 Richtpreise: Du siehst sofort, was ein Rezept kostet.'],
      ['Deine Preise zuerst', 'Preisliste, Lieferschein oder Rechnung laden, mit deinem Rabatt.'],
      ['Savour Pro', 'Wareneinsatz und Menüs gehören zu Pro. 7 Tage gratis testen.']
    ],
    showcase: [
      shot(
        'foodcost-gerecht',
        'Ein Gericht in Savour mit den Kosten pro Komponente, dem Wareneinsatz in Prozent und dem Verkaufspreis',
        'Pro Gericht, pro Komponente',
        'Was jede Komponente kostet, dein Wareneinsatz und was dir bleibt. [Probier es in der Demo](@demo).'
      ),
      shot(
        'foodcost-telefoon',
        'Die Gerichte eines Menüs mit ihren Kosten in Savour auf dem Handy',
        'Auch auf dem Handy',
        'Alle Gerichte pro Menü, mit Kosten und Wareneinsatz. Kurz nachsehen zwischen zwei Services.'
      )
    ],
    faq: [
      [
        'Muss ich erst alle Preise eintragen?',
        'Nein. Savour rechnet sofort mit Richtpreisen: gerundete Gastro-Preise ohne MwSt., erkennbar an ≈. Deine eigenen Preise fügst du hinzu, wann du willst, und sie gehen dann vor.'
      ],
      [
        'Woher kommen die Richtpreise?',
        'Wir stellen sie von Hand aus üblichen Gastro-Preisen zusammen, gerundet und ohne MwSt. Wir nennen keinen Lieferanten und erfinden nie einen Preis. Fehlt ein Produkt? Dann ergänzen wir es.'
      ],
      [
        'Wie lade ich meine eigenen Preise?',
        'Mit der Preisliste deines Lieferanten (Excel oder CSV), einem Lieferschein oder einer Rechnung (PDF, Excel, CSV oder ein Foto) oder von Hand. Du prüfst alles, bevor etwas gespeichert wird. Ein Foto oder Scan liest die KI; das zählt als KI-Import.'
      ],
      [
        'Was kostet es?',
        'Der Wareneinsatz gehört zu Savour Pro: 2,99 € pro Monat, 8,49 € pro 3 Monate oder 29,99 € pro Jahr. Neue Konten bekommen 7 Tage Pro gratis.'
      ]
    ]
  },
  es: {
    benefits: [
      ['Precios al momento', 'Más de 1.000 precios orientativos: ves enseguida lo que cuesta una receta.'],
      ['Tus precios primero', 'Carga una lista de precios, un albarán o una factura, con tu descuento.'],
      ['Savour Pro', 'El escandallo y las cartas forman parte de Pro. 7 días gratis.']
    ],
    showcase: [
      shot(
        'foodcost-gerecht',
        'Un plato en Savour con el coste por elaboración, el porcentaje de food cost y el precio de venta',
        'Por plato, por elaboración',
        'Lo que cuesta cada elaboración, tu food cost y lo que te queda. [Pruébalo en la demo](@demo).'
      ),
      shot(
        'foodcost-telefoon',
        'Los platos de una carta con su coste en Savour en el móvil',
        'También en el móvil',
        'Todos los platos por carta, con coste y food cost. Un vistazo rápido entre dos servicios.'
      )
    ],
    faq: [
      [
        '¿Tengo que meter primero todos mis precios?',
        'No. Savour calcula al momento con precios orientativos: precios de hostelería redondeados sin IVA, marcados con ≈. Añades tus propios precios cuando quieras, y entonces van primero.'
      ],
      [
        '¿De dónde salen los precios orientativos?',
        'Los reunimos a mano a partir de precios habituales de hostelería, redondeados y sin IVA. Nunca nombramos un proveedor ni inventamos un precio. ¿Falta un producto? Lo añadimos.'
      ],
      [
        '¿Cómo cargo mis propios precios?',
        'Con la lista de precios de tu proveedor (Excel o csv), un albarán o una factura (PDF, Excel, csv o una foto) o a mano. Revisas todo antes de guardar nada. Una foto o un escaneo lo lee la IA; eso cuenta como importación con IA.'
      ],
      [
        '¿Cuánto cuesta?',
        'El escandallo forma parte de Savour Pro: 2,99 € al mes, 8,49 € cada 3 meses o 29,99 € al año. Las cuentas nuevas tienen 7 días de Pro gratis.'
      ]
    ]
  },
  fr: {
    benefits: [
      ['Des prix tout de suite', 'Plus de 1 000 prix indicatifs : tu vois aussitôt ce que coûte une recette.'],
      ['Tes prix d’abord', 'Charge une liste de prix, un bon de livraison ou une facture, avec ta remise.'],
      ['Savour Pro', 'Le food cost et les cartes font partie de Pro. 7 jours offerts.']
    ],
    showcase: [
      shot(
        'foodcost-gerecht',
        'Un plat dans Savour avec le coût par élément, le pourcentage de food cost et le prix de vente',
        'Par plat, par élément',
        'Ce que coûte chaque élément, ton food cost et ce qui te reste. [Essaie-le dans la démo](@demo).'
      ),
      shot(
        'foodcost-telefoon',
        'Les plats d’une carte avec leur coût dans Savour sur un téléphone',
        'Sur ton téléphone aussi',
        'Tous les plats par carte, avec coût et food cost. Un coup d’œil entre deux services.'
      )
    ],
    faq: [
      [
        'Dois-je d’abord saisir tous mes prix ?',
        'Non. Savour calcule tout de suite avec des prix indicatifs : des prix CHR arrondis hors TVA, signalés par ≈. Tu ajoutes tes propres prix quand tu veux, et ils passent alors en premier.'
      ],
      [
        'D’où viennent les prix indicatifs ?',
        'Nous les établissons à la main à partir de prix CHR courants, arrondis et hors TVA. Nous ne citons jamais de fournisseur et n’inventons jamais de prix. Un produit manque ? Nous l’ajoutons.'
      ],
      [
        'Comment charger mes propres prix ?',
        'Avec la liste de prix de ton fournisseur (Excel ou csv), un bon de livraison ou une facture (PDF, Excel, csv ou une photo) ou à la main. Tu vérifies tout avant l’enregistrement. Une photo ou un scan est lu par l’IA ; cela compte comme un import par IA.'
      ],
      [
        'Combien ça coûte ?',
        'Le food cost fait partie de Savour Pro : 2,99 € par mois, 8,49 € par 3 mois ou 29,99 € par an. Les nouveaux comptes ont 7 jours de Pro offerts.'
      ]
    ]
  }
};

export const MENUS_FEATURE = {
  nl: {
    slug: 'menu-maken',
    menu: 'Menu’s',
    short: 'Je kaart of gangenmenu opbouwen uit je recepten, met kostprijs, mep-lijsten en allergenen. Savour Pro.',
    title: 'Menu maken: à la carte of gangenmenu, met kostprijs en allergenen | Savour',
    desc: 'Bouw in Savour je à la carte kaart of gangenmenu op uit je eigen recepten. Per gerecht de componenten, de kostprijs, mep-lijsten per partie en een allergenenkaart voor de bediening. Savour Pro.',
    h1: 'Je menu, opgebouwd uit je eigen recepten',
    lead: 'Een menu is meer dan een lijst gerechten. Elk gerecht bestaat uit componenten, elke component is een recept, en daaruit volgen de kostprijs, de mep en de allergenen. In Savour zet je dat één keer neer. Menu’s horen bij Savour Pro.',
    sections: [
      [
        'Gangenmenu of à la carte',
        'Bij een nieuw menu kies je: een gangenmenu of een à la carte kaart. Een kaart krijgt koppen (voorgerechten, hoofdgerechten, desserts) en een prijs per gerecht met btw. Een gangenmenu krijgt een prijs per aantal gangen, van 3 tot en met 7; bij minder gangen kies je zelf welke gerechten meetellen.'
      ],
      [
        'Gerechten uit componenten',
        'Een gerecht bestaat uit componenten: de saus, de garnituur, het vlees. Koppel elke component aan een recept uit Savour en vul de hoeveelheid per bord in. Vanuit elk recept zet je het met "In menu zetten" ook meteen in een gerecht.'
      ],
      [
        'Kostprijs per gerecht en per menu',
        'Omdat elk gerecht uit je recepten bestaat, rekent Savour meteen de kostprijs per bord en je foodcost-percentage uit, ook voor het hele menu. Met de richtprijzen van Savour of met je eigen inkoopprijzen.'
      ],
      [
        'Mep-lijsten per partie',
        'Kies per component welke partie hem maakt. Savour zet alles in één mep-lijst per partie, met de hoeveelheid per couvert. Bestaat die lijst al, dan vult Savour hem aan en haalt er nooit iets uit.'
      ],
      [
        'Allergenen voor de bediening',
        'Savour zet de allergenen van elk gerecht op een rij, uit de recepten van de componenten. Print de allergenenkaart van je hele menu voor de bediening, zodat ze aan tafel meteen antwoord hebben.'
      ],
      [
        'Archief',
        'Een menu van vorig seizoen gooi je niet weg: zet het in het archief en haal het terug wanneer je wilt. Mep-lijsten kun je ook archiveren.'
      ],
      [
        'Savour Pro',
        'Menu’s horen bij Savour Pro, net als foodcost, onbeperkt recepten en de AI-import. Nieuwe accounts krijgen 7 dagen Pro gratis. In de demo zie je zonder account een voorbeeldkaart.'
      ]
    ]
  },
  en: {
    slug: 'en/menus',
    menu: 'Menus',
    short:
      'Build your à la carte menu or tasting menu from your recipes, with cost, prep lists and allergens. Savour Pro.',
    title: 'Build a menu: à la carte or tasting menu, with cost and allergens | Savour',
    desc: 'Build your à la carte menu or set menu in Savour from your own recipes. Per dish the components, the cost, prep lists per section and an allergen card for front of house. Savour Pro.',
    h1: 'Your menu, built from your own recipes',
    lead: 'A menu is more than a list of dishes. Every dish is made of components, every component is a recipe, and from that follow the cost, the prep and the allergens. In Savour you set it up once. Menus are part of Savour Pro.',
    sections: [
      [
        'Set menu or à la carte',
        'For a new menu you choose: a set menu of courses or an à la carte menu. An à la carte menu gets headings (starters, mains, desserts) and a price per dish including VAT. A set menu gets a price per number of courses, from 3 to 7; with fewer courses you choose which dishes count.'
      ],
      [
        'Dishes made of components',
        'A dish is made of components: the sauce, the garnish, the meat. Link every component to a recipe in Savour and enter the amount per plate. From any recipe, "Add to menu" puts it straight into a dish.'
      ],
      [
        'Cost per dish and per menu',
        'Because every dish is made of your recipes, Savour works out the cost per plate and your food cost percentage straight away, for the whole menu too. With Savour’s guide prices or with your own purchase prices.'
      ],
      [
        'Prep lists per section',
        'Choose for every component which section makes it. Savour puts everything into one prep list per section, with the amount per cover. If that list already exists, Savour adds to it and never takes anything out.'
      ],
      [
        'Allergens for front of house',
        'Savour lists the allergens of every dish, from the recipes of its components. Print the allergen card for your whole menu for front of house, so they have the answer at the table straight away.'
      ],
      [
        'Archive',
        'You do not throw away last season’s menu: put it in the archive and bring it back whenever you like. Prep lists can be archived too.'
      ],
      [
        'Savour Pro',
        'Menus are part of Savour Pro, just like food cost, unlimited recipes and the AI import. New accounts get 7 days of Pro for free. The demo shows a sample menu without an account.'
      ]
    ]
  },
  de: {
    slug: 'de/menues',
    menu: 'Menüs',
    short: 'Deine Karte oder dein Menü aus deinen Rezepten, mit Kosten, MEP-Listen und Allergenen. Savour Pro.',
    title: 'Menü erstellen: à la carte oder Menü in Gängen, mit Kosten und Allergenen | Savour',
    desc: 'Baue in Savour deine À-la-carte-Karte oder dein Gängemenü aus deinen eigenen Rezepten. Pro Gericht die Komponenten, die Kosten, MEP-Listen pro Posten und eine Allergenkarte für den Service. Savour Pro.',
    h1: 'Dein Menü, aus deinen eigenen Rezepten',
    lead: 'Ein Menü ist mehr als eine Liste von Gerichten. Jedes Gericht besteht aus Komponenten, jede Komponente ist ein Rezept, und daraus folgen die Kosten, die MEP und die Allergene. In Savour legst du das einmal an. Menüs gehören zu Savour Pro.',
    sections: [
      [
        'Gängemenü oder à la carte',
        'Bei einem neuen Menü wählst du: ein Menü in Gängen oder eine À-la-carte-Karte. Eine Karte bekommt Überschriften (Vorspeisen, Hauptgerichte, Desserts) und einen Preis pro Gericht mit MwSt. Ein Gängemenü bekommt einen Preis pro Anzahl Gänge, von 3 bis 7; bei weniger Gängen wählst du selbst, welche Gerichte zählen.'
      ],
      [
        'Gerichte aus Komponenten',
        'Ein Gericht besteht aus Komponenten: die Sauce, die Garnitur, das Fleisch. Verknüpfe jede Komponente mit einem Rezept in Savour und trag die Menge pro Teller ein. Aus jedem Rezept setzt du es mit „In Menü setzen“ direkt in ein Gericht.'
      ],
      [
        'Kosten pro Gericht und pro Menü',
        'Weil jedes Gericht aus deinen Rezepten besteht, berechnet Savour sofort die Kosten pro Teller und deinen Wareneinsatz, auch für das ganze Menü. Mit den Richtpreisen von Savour oder mit deinen eigenen Einkaufspreisen.'
      ],
      [
        'MEP-Listen pro Posten',
        'Wähle pro Komponente, welcher Posten sie macht. Savour setzt alles in eine MEP-Liste pro Posten, mit der Menge pro Gedeck. Gibt es die Liste schon, ergänzt Savour sie und nimmt nie etwas heraus.'
      ],
      [
        'Allergene für den Service',
        'Savour listet die Allergene jedes Gerichts auf, aus den Rezepten seiner Komponenten. Druck die Allergenkarte deines ganzen Menüs für den Service, damit er am Tisch sofort Antwort hat.'
      ],
      [
        'Archiv',
        'Das Menü der letzten Saison wirfst du nicht weg: Leg es ins Archiv und hol es zurück, wann du willst. MEP-Listen kannst du auch archivieren.'
      ],
      [
        'Savour Pro',
        'Menüs gehören zu Savour Pro, genau wie der Wareneinsatz, unbegrenzt Rezepte und der KI-Import. Neue Konten bekommen 7 Tage Pro gratis. In der Demo siehst du ohne Konto eine Beispielkarte.'
      ]
    ]
  },
  es: {
    slug: 'es/cartas',
    menu: 'Cartas',
    short: 'Tu carta o menú degustación a partir de tus recetas, con coste, listas MEP y alérgenos. Savour Pro.',
    title: 'Crear una carta: à la carte o menú por pasos, con coste y alérgenos | Savour',
    desc: 'Crea en Savour tu carta à la carte o tu menú por pasos a partir de tus propias recetas. Por plato las elaboraciones, el coste, listas MEP por partida y una carta de alérgenos para sala. Savour Pro.',
    h1: 'Tu carta, hecha con tus propias recetas',
    lead: 'Una carta es más que una lista de platos. Cada plato se compone de elaboraciones, cada elaboración es una receta, y de ahí salen el coste, la MEP y los alérgenos. En Savour lo montas una vez. Las cartas forman parte de Savour Pro.',
    sections: [
      [
        'Menú por pasos o à la carte',
        'Para una carta nueva eliges: un menú por pasos o una carta à la carte. Una carta tiene apartados (entrantes, principales, postres) y un precio por plato con IVA. Un menú por pasos tiene un precio por número de pasos, de 3 a 7; con menos pasos eliges tú qué platos cuentan.'
      ],
      [
        'Platos hechos de elaboraciones',
        'Un plato se compone de elaboraciones: la salsa, la guarnición, la carne. Vincula cada elaboración a una receta de Savour e indica la cantidad por plato. Desde cualquier receta, con «Añadir a un menú» la pones directamente en un plato.'
      ],
      [
        'Coste por plato y por carta',
        'Como cada plato está hecho de tus recetas, Savour calcula al momento el coste por plato y tu porcentaje de food cost, también para toda la carta. Con los precios orientativos de Savour o con tus propios precios de compra.'
      ],
      [
        'Listas MEP por partida',
        'Elige para cada elaboración qué partida la hace. Savour lo pone todo en una lista MEP por partida, con la cantidad por cubierto. Si esa lista ya existe, Savour la completa y nunca quita nada.'
      ],
      [
        'Alérgenos para sala',
        'Savour reúne los alérgenos de cada plato a partir de las recetas de sus elaboraciones. Imprime la carta de alérgenos de toda tu carta para sala, para que tengan la respuesta en la mesa al momento.'
      ],
      [
        'Archivo',
        'La carta de la temporada pasada no se tira: ponla en el archivo y recupérala cuando quieras. Las listas MEP también se pueden archivar.'
      ],
      [
        'Savour Pro',
        'Las cartas forman parte de Savour Pro, igual que el escandallo, recetas ilimitadas y la importación con IA. Las cuentas nuevas tienen 7 días de Pro gratis. En la demo ves una carta de ejemplo sin cuenta.'
      ]
    ]
  },
  fr: {
    slug: 'fr/cartes-et-menus',
    menu: 'Cartes et menus',
    short:
      'Ta carte ou ton menu en plusieurs services à partir de tes recettes, avec coût, listes MEP et allergènes. Savour Pro.',
    title: 'Créer une carte ou un menu, avec coût et allergènes | Savour',
    desc: 'Construis dans Savour ta carte ou ton menu en plusieurs services à partir de tes propres recettes. Par plat les éléments, le coût, des listes MEP par poste et une carte des allergènes pour la salle. Savour Pro.',
    h1: 'Ta carte, construite à partir de tes recettes',
    lead: 'Une carte, c’est plus qu’une liste de plats. Chaque plat se compose d’éléments, chaque élément est une recette, et de là découlent le coût, la mise en place et les allergènes. Dans Savour, tu le construis une fois. Les cartes et menus font partie de Savour Pro.',
    sections: [
      [
        'Menu en services ou à la carte',
        'Pour une nouvelle carte, tu choisis : un menu en plusieurs services ou une carte. Une carte a des rubriques (entrées, plats, desserts) et un prix TTC par plat. Un menu a un prix par nombre de services, de 3 à 7 ; avec moins de services, tu choisis quels plats comptent.'
      ],
      [
        'Des plats faits d’éléments',
        'Un plat se compose d’éléments : la sauce, la garniture, la viande. Relie chaque élément à une recette de Savour et indique la quantité par assiette. Depuis n’importe quelle recette, « Mettre dans un menu » la place directement dans un plat.'
      ],
      [
        'Coût par plat et par carte',
        'Comme chaque plat est fait de tes recettes, Savour calcule tout de suite le coût par assiette et ton pourcentage de food cost, aussi pour toute la carte. Avec les prix indicatifs de Savour ou avec tes propres prix d’achat.'
      ],
      [
        'Listes MEP par poste',
        'Choisis pour chaque élément quel poste le prépare. Savour met tout dans une liste MEP par poste, avec la quantité par couvert. Si la liste existe déjà, Savour la complète et n’en retire jamais rien.'
      ],
      [
        'Allergènes pour la salle',
        'Savour rassemble les allergènes de chaque plat à partir des recettes de ses éléments. Imprime la carte des allergènes de toute ta carte pour la salle, pour qu’elle ait la réponse tout de suite à table.'
      ],
      [
        'Archives',
        'La carte de la saison dernière ne part pas à la poubelle : mets-la aux archives et ressors-la quand tu veux. Les listes MEP aussi peuvent être archivées.'
      ],
      [
        'Savour Pro',
        'Les cartes et menus font partie de Savour Pro, comme le food cost, les recettes illimitées et l’import par IA. Les nouveaux comptes ont 7 jours de Pro offerts. La démo montre une carte d’exemple, sans compte.'
      ]
    ]
  }
};

export const MENUS_FEATURE_RICH = {
  nl: {
    benefits: [
      ['Kaart of gangen', 'À la carte met koppen, of een gangenmenu met een prijs per aantal gangen.'],
      ['Alles uit je recepten', 'Kostprijs, mep-lijsten en allergenen volgen vanzelf uit de componenten.'],
      ['Savour Pro', 'Menu’s en foodcost horen bij Pro. 7 dagen gratis proberen.']
    ],
    showcase: [
      shot(
        'menu-kaart',
        'Een à la carte kaart in Savour met koppen, gerechten en prijzen',
        'Je kaart zoals de gast hem ziet',
        'Koppen, gerechten en prijzen met btw; een klik op een gerecht klapt de componenten open. [Bekijk de voorbeeldkaart in de demo](@demo).'
      ),
      shot(
        'menu-allergenen',
        'De allergenen van alle gerechten van een menu in Savour op een telefoon',
        'Allergenen per gerecht',
        'Uit de recepten van de componenten, klaar om te printen voor de bediening.'
      )
    ],
    faq: [
      [
        'Moet ik eerst mijn recepten invoeren?',
        'Een component kun je aan een recept koppelen, maar het hoeft niet meteen. Zonder recept staat de component er gewoon; kostprijs en allergenen komen erbij zodra je hem koppelt.'
      ],
      [
        'Kan ik de prijs van een gangenmenu zelf bepalen?',
        'Ja. Je vult zelf de prijs in per aantal gangen, van 3 tot en met 7. Savour laat ernaast zien wat de gerechten kosten.'
      ],
      [
        'Wat kost het?',
        'Menu’s horen bij Savour Pro: €2,99 per maand, €8,49 per 3 maanden of €29,99 per jaar. Nieuwe accounts krijgen 7 dagen Pro gratis.'
      ]
    ]
  },
  en: {
    benefits: [
      ['Menu or courses', 'À la carte with headings, or a set menu with a price per number of courses.'],
      ['All from your recipes', 'Cost, prep lists and allergens follow from the components.'],
      ['Savour Pro', 'Menus and food cost are part of Pro. Try it free for 7 days.']
    ],
    showcase: [
      shot(
        'menu-kaart',
        'An à la carte menu in Savour with headings, dishes and prices',
        'Your menu as the guest sees it',
        'Headings, dishes and prices including VAT; click a dish to open its components. [See the sample menu in the demo](@demo).'
      ),
      shot(
        'menu-allergenen',
        'The allergens of every dish on a menu in Savour on a phone',
        'Allergens per dish',
        'From the recipes of the components, ready to print for front of house.'
      )
    ],
    faq: [
      [
        'Do I have to enter my recipes first?',
        'You can link a component to a recipe, but you do not have to straight away. Without a recipe the component is simply there; cost and allergens follow once you link it.'
      ],
      [
        'Can I set the price of a set menu myself?',
        'Yes. You enter the price per number of courses yourself, from 3 to 7. Savour shows what the dishes cost next to it.'
      ],
      [
        'What does it cost?',
        'Menus are part of Savour Pro: €2.99 a month, €8.49 per 3 months or €29.99 a year. New accounts get 7 days of Pro for free.'
      ]
    ]
  },
  de: {
    benefits: [
      ['Karte oder Gänge', 'À la carte mit Überschriften oder ein Menü mit Preis pro Anzahl Gänge.'],
      ['Alles aus deinen Rezepten', 'Kosten, MEP-Listen und Allergene folgen aus den Komponenten.'],
      ['Savour Pro', 'Menüs und Wareneinsatz gehören zu Pro. 7 Tage gratis testen.']
    ],
    showcase: [
      shot(
        'menu-kaart',
        'Eine À-la-carte-Karte in Savour mit Überschriften, Gerichten und Preisen',
        'Deine Karte, wie der Gast sie sieht',
        'Überschriften, Gerichte und Preise mit MwSt.; ein Klick auf ein Gericht öffnet die Komponenten. [Sieh dir die Beispielkarte in der Demo an](@demo).'
      ),
      shot(
        'menu-allergenen',
        'Die Allergene aller Gerichte eines Menüs in Savour auf dem Handy',
        'Allergene pro Gericht',
        'Aus den Rezepten der Komponenten, fertig zum Drucken für den Service.'
      )
    ],
    faq: [
      [
        'Muss ich erst meine Rezepte eingeben?',
        'Du kannst eine Komponente mit einem Rezept verknüpfen, musst es aber nicht sofort. Ohne Rezept steht die Komponente einfach da; Kosten und Allergene kommen dazu, sobald du sie verknüpfst.'
      ],
      [
        'Kann ich den Preis eines Gängemenüs selbst festlegen?',
        'Ja. Du trägst den Preis pro Anzahl Gänge selbst ein, von 3 bis 7. Savour zeigt daneben, was die Gerichte kosten.'
      ],
      [
        'Was kostet es?',
        'Menüs gehören zu Savour Pro: 2,99 € pro Monat, 8,49 € pro 3 Monate oder 29,99 € pro Jahr. Neue Konten bekommen 7 Tage Pro gratis.'
      ]
    ]
  },
  es: {
    benefits: [
      ['Carta o pasos', 'À la carte con apartados, o un menú con precio por número de pasos.'],
      ['Todo desde tus recetas', 'Coste, listas MEP y alérgenos salen de las elaboraciones.'],
      ['Savour Pro', 'Las cartas y el escandallo forman parte de Pro. 7 días gratis.']
    ],
    showcase: [
      shot(
        'menu-kaart',
        'Una carta à la carte en Savour con apartados, platos y precios',
        'Tu carta como la ve el cliente',
        'Apartados, platos y precios con IVA; un clic en un plato abre sus elaboraciones. [Mira la carta de ejemplo en la demo](@demo).'
      ),
      shot(
        'menu-allergenen',
        'Los alérgenos de todos los platos de una carta en Savour en el móvil',
        'Alérgenos por plato',
        'A partir de las recetas de las elaboraciones, listos para imprimir para sala.'
      )
    ],
    faq: [
      [
        '¿Tengo que meter primero mis recetas?',
        'Puedes vincular una elaboración a una receta, pero no hace falta de entrada. Sin receta la elaboración simplemente está; el coste y los alérgenos llegan cuando la vinculas.'
      ],
      [
        '¿Puedo fijar yo el precio de un menú por pasos?',
        'Sí. Tú pones el precio por número de pasos, de 3 a 7. Savour muestra al lado lo que cuestan los platos.'
      ],
      [
        '¿Cuánto cuesta?',
        'Las cartas forman parte de Savour Pro: 2,99 € al mes, 8,49 € cada 3 meses o 29,99 € al año. Las cuentas nuevas tienen 7 días de Pro gratis.'
      ]
    ]
  },
  fr: {
    benefits: [
      ['Carte ou services', 'À la carte avec rubriques, ou un menu avec un prix par nombre de services.'],
      ['Tout depuis tes recettes', 'Coût, listes MEP et allergènes découlent des éléments.'],
      ['Savour Pro', 'Les cartes et le food cost font partie de Pro. 7 jours offerts.']
    ],
    showcase: [
      shot(
        'menu-kaart',
        'Une carte dans Savour avec rubriques, plats et prix',
        'Ta carte comme le client la voit',
        'Rubriques, plats et prix TTC ; un clic sur un plat ouvre ses éléments. [Vois la carte d’exemple dans la démo](@demo).'
      ),
      shot(
        'menu-allergenen',
        'Les allergènes de tous les plats d’une carte dans Savour sur un téléphone',
        'Allergènes par plat',
        'À partir des recettes des éléments, prêts à imprimer pour la salle.'
      )
    ],
    faq: [
      [
        'Dois-je d’abord saisir mes recettes ?',
        'Tu peux relier un élément à une recette, mais pas forcément tout de suite. Sans recette, l’élément est simplement là ; le coût et les allergènes arrivent dès que tu le relies.'
      ],
      [
        'Puis-je fixer moi-même le prix d’un menu ?',
        'Oui. Tu saisis toi-même le prix par nombre de services, de 3 à 7. Savour affiche à côté ce que coûtent les plats.'
      ],
      [
        'Combien ça coûte ?',
        'Les cartes et menus font partie de Savour Pro : 2,99 € par mois, 8,49 € par 3 mois ou 29,99 € par an. Les nouveaux comptes ont 7 jours de Pro offerts.'
      ]
    ]
  }
};
