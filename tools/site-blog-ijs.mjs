// Blog voor ijsmakers (2026-12-14), in vijf talen. Live op 16 december 2026. Aanvulling op de voor-wiepagina
// (tools/site-ijs.mjs): dit artikel is de praktische kant, met een rekenvoorbeeld en wat je bij een ijsrecept noteert.
// Algemeen vakjargon; geen details van een bestaande klant (afspraak van de eigenaar). Klopt met js/features/scale.js
// (factor, gewicht als knop, "Ik heb"), gekoppelde basisrecepten, allergenen (Pro), mep-lijsten (maken met Pro) en
// werkvloer-accounts. Savour rekent geen PAC, POD of balans uit: dat staat er eerlijk bij.
// Rekenvoorbeeld: 1.200 + 400 + 300 + 90 + 10 = 2.000 g; × 2,5 = 3.000 + 1.000 + 750 + 225 + 25 = 5.000 g.

const KEY = 'en/blog/savour-for-ice-cream-makers';
const photo = (alt, caption) => ({ shot: '/assets/keuken/ijs-vitrine.jpg', wide: true, alt, caption });

export const IJS_POST = {
  id: 'ijs',
  date: '2026-12-16',
  photo: 'ijsHero',
  rich: true,
  nl: {
    slug: 'blog/savour-voor-ijsmakers',
    title: 'IJsrecepten bijhouden: van basismix tot vitrine',
    desc: 'Hoe je als ijsmaker je recepten op orde houdt: één basismix voor al je smaken, omrekenen naar de batch van vandaag, allergenen per smaak en een lijst van pasteur tot vitrine. Met rekenvoorbeeld.',
    h1: 'IJsrecepten bijhouden: van basismix tot vitrine',
    lead: 'In een ijsrecept telt elke gram. Een beetje te veel suiker en het ijs blijft zacht, te weinig stabilisator en je proeft ijskristallen. Zo houd je al je smaken op één plek, en draait iedereen in je zaak dezelfde mix.',
    brief: [
      'Leg je basismix één keer vast en koppel je smaken eraan.',
      'Geef elk recept een opbrengst in gram, dan reken je het om naar elke batch.',
      'Schrijf rijptijd, brix en draaitijd bij het recept, niet op een los briefje.'
    ],
    sections: [
      [
        'Eén basismix, al je smaken',
        'De meeste smaken beginnen bij dezelfde basis: een witte, een gele of een vaste sorbetsiroop. Toch staat die basis vaak in elk recept opnieuw uitgeschreven. Pas je hem aan, dan moet je alle recepten langs.\n\nIn Savour maak je van de basis een eigen recept en koppel je hem aan de smaken die erop bouwen. Vanuit pistache open je met één tik de basis. Wijzig je de basis, dan klopt hij overal waar je hem gebruikt.'
      ],
      [
        'Omrekenen naar de batch van vandaag',
        'Je recept is geschreven voor 2 kilo mix, maar vandaag draai je er 5. Deel wat je nodig hebt door wat het recept maakt: 5.000 ÷ 2.000 = 2,5. Elk ingrediënt gaat keer 2,5, ook de paar gram stabilisator.',
        {
          head: ['Ingrediënt', 'Recept (2 kg)', 'Batch (5 kg)'],
          rows: [
            ['Melk', '1.200 g', '3.000 g'],
            ['Room', '400 g', '1.000 g'],
            ['Suiker', '300 g', '750 g'],
            ['Dextrose', '90 g', '225 g'],
            ['Stabilisator', '10 g', '25 g']
          ],
          note: 'Dit is een rekenvoorbeeld, geen recept om te draaien. Werk met je eigen, uitgebalanceerde mix.'
        },
        {
          tip: [
            'Zet je vaste batches als knop',
            'Draai je altijd dezelfde hoeveelheden? Maak er in Savour omrekenknoppen van, zoals 5 kg. Staat de opbrengst van het recept in gram, dan is omrekenen één tik. Eigen knoppen horen bij Savour Pro.'
          ]
        }
      ],
      [
        'Wat je bij een ijsrecept opschrijft',
        'De ingrediënten zijn maar de helft. De rest zit vaak in het hoofd van één ijsmaker. Zet het bij het recept:',
        [
          'de temperatuur en tijd waarop je pasteuriseert;',
          'hoe lang de mix rijpt;',
          'de brix van je sorbet, als je die meet;',
          'hoe lang een batch draait en hoe het ijs eruit moet komen;',
          'wat er pas bij het afvullen bij komt: variegato, inclusies, saus;',
          'de temperatuur van de vitrine en hoe lang de smaak mooi blijft.'
        ]
      ],
      [
        'Allergenen per smaak',
        'Een klant met een notenallergie wijst naar de vitrine. Dan wil je het zeker weten. Savour zoekt bij de ingrediënten de 14 allergenen op en telt ook de basismix mee: melk en ei zitten dan vanzelf in elke smaak die erop bouwt. Pasta’s die per merk verschillen, zie je gemarkeerd. Allergenen horen bij Savour Pro.',
        photo('Een ijsvitrine met bakken ijs in verschillende smaken', 'Per smaak weten wat erin zit, ook via de basis.'),
        {
          warn: [
            'Let op kruisbesmetting',
            'Savour kijkt naar wat er in je recept staat. Een spatel die van hazelnoot naar vanille gaat, ziet het niet. Maak daar in je zaak vaste afspraken over, en controleer altijd het etiket.'
          ]
        }
      ],
      [
        'Van pasteur tot vitrine in één lijst',
        'IJs maken loopt over meer dagen: vandaag pasteuriseren, morgen draaien, daarna harden en de vitrine vullen. Zet het in een mep-lijst en je team vinkt af op de telefoon. De volgende ploeg ziet meteen welke mix nog rijpt en wat er op moet. Een lijst maken gaat met Savour Pro, afvinken kan iedereen in het team.'
      ],
      [
        'Iedereen draait dezelfde mix',
        'In het seizoen werk je met nieuwe mensen. Met een werkvloer-account zien ze alleen de recepten van jouw zaak. Ze kunnen omrekenen en printen, maar niets veranderen. Een e-mailadres is niet nodig: jij kiest een inlognaam. Meer daarover lees je in [werkvloer-accounts](/blog/werkvloer-accounts).'
      ],
      [
        'Wat Savour niet doet',
        'Savour rekent je mix niet door. PAC, POD en de balans van vet, suiker en droge stof bereken je in je eigen rekenblad of balanceerprogramma. Het resultaat bewaar je in Savour, met je notities erbij. Savour verandert nooit zelf iets aan je verhoudingen.'
      ],
      [
        'Zo begin je',
        'Je hoeft niet alles in één keer over te zetten.',
        {
          steps: [
            ['Begin met je basis', 'Zet je witte, gele en sorbetbasis in Savour, met de opbrengst in gram.'],
            ['Neem je vitrine mee', 'Importeer de smaken die er nu liggen. Excel, Word, PDF en tekst leest Savour gratis; een foto van je schrift met Savour Pro.'],
            ['Koppel en controleer', 'Koppel de basis aan elke smaak en kijk de grammen na.'],
            ['Deel het met je team', 'Maak een keukenteam en kies wie mag aanpassen en wie alleen kijkt. Daarvoor heb je Savour Pro nodig.']
          ]
        }
      ],
      [
        'Vragen van ijsmakers',
        'Meer over wat Savour voor een ijszaak doet, lees je op [Voor ijsmakers](/voor-ijsmakers).',
        {
          faq: [
            ['Kan Savour mijn mix balanceren?', 'Nee. PAC, POD en droge stof bereken je zelf. Savour bewaart het recept en rekent de hoeveelheden om.'],
            ['Kan ik omrekenen vanuit wat ik nog heb?', 'Ja. Vul bijvoorbeeld in hoeveel pistachepasta je nog hebt, en Savour rekent het hele recept daarop terug.'],
            ['Wat kost het?', 'Tot 100 recepten is gratis. Savour Pro kost €2,99 per maand, €8,49 per 3 maanden of €29,99 per jaar. Nieuwe accounts krijgen 7 dagen Pro gratis.'],
            ['Moet mijn personeel betalen?', 'Nee. Meekijken, omrekenen, printen en afvinken in jouw team is gratis.']
          ]
        }
      ]
    ],
    outro: 'De hoeveelheden in dit artikel zijn rekenvoorbeelden. Werk met je eigen recepten en je eigen voedselveiligheidsplan.'
  },
  en: {
    slug: 'en/blog/savour-for-ice-cream-makers',
    title: 'Keeping ice cream recipes in order: from base mix to display case',
    desc: 'How to keep your recipes in order as an ice cream maker: one base mix for all your flavours, scaling to today’s batch, allergens per flavour and one list from pasteuriser to display case. With a worked example.',
    h1: 'Keeping ice cream recipes in order: from base mix to display case',
    lead: 'In an ice cream recipe every gram counts. A little too much sugar and it stays soft, too little stabiliser and you taste ice crystals. This is how you keep all your flavours in one place, and have everyone in the shop churning the same mix.',
    brief: [
      'Write your base mix down once and link your flavours to it.',
      'Give every recipe a yield in grams, and you can scale it to any batch.',
      'Keep ageing time, brix and churning time with the recipe, not on a loose note.'
    ],
    sections: [
      [
        'One base mix, all your flavours',
        'Most flavours start from the same base: a white one, a yellow one or a fixed sorbet syrup. Still, that base is often written out again in every recipe. Change it, and you have to go through all of them.\n\nIn Savour the base is a recipe of its own, linked to the flavours built on it. From pistachio you open the base with one tap. Change the base, and it is right everywhere you use it.'
      ],
      [
        'Scaling to today’s batch',
        'Your recipe is written for 2 kilos of mix, but today you are churning 5. Divide what you need by what the recipe makes: 5,000 ÷ 2,000 = 2.5. Every ingredient goes times 2.5, including those few grams of stabiliser.',
        {
          head: ['Ingredient', 'Recipe (2 kg)', 'Batch (5 kg)'],
          rows: [
            ['Milk', '1,200 g', '3,000 g'],
            ['Cream', '400 g', '1,000 g'],
            ['Sugar', '300 g', '750 g'],
            ['Dextrose', '90 g', '225 g'],
            ['Stabiliser', '10 g', '25 g']
          ],
          note: 'This is a calculation example, not a recipe to churn. Work with your own balanced mix.'
        },
        {
          tip: [
            'Make a button of your fixed batches',
            'Do you always churn the same amounts? Turn them into scaling buttons in Savour, such as 5 kg. If the recipe’s yield is in grams, scaling is one tap. Your own buttons come with Savour Pro.'
          ]
        }
      ],
      [
        'What to write down with an ice cream recipe',
        'The ingredients are only half of it. The rest is often in one ice cream maker’s head. Put it with the recipe:',
        [
          'the temperature and time you pasteurise at;',
          'how long the mix ages;',
          'the brix of your sorbet, if you measure it;',
          'how long a batch churns and how the ice cream should come out;',
          'what only goes in when filling the pans: variegate, inclusions, sauce;',
          'the temperature of the display case and how long the flavour stays at its best.'
        ]
      ],
      [
        'Allergens per flavour',
        'A customer with a nut allergy points at the display case. Then you want to be sure. Savour looks up the 14 allergens for the ingredients and includes the base mix: milk and egg are then automatically part of every flavour built on it. Pastes that differ by brand are marked. Allergens come with Savour Pro.',
        photo('An ice cream display case with pans in different flavours', 'Knowing what is in every flavour, also through the base.'),
        {
          warn: [
            'Watch out for cross-contact',
            'Savour looks at what is in your recipe. It does not see a spatula going from hazelnut to vanilla. Make fixed rules about that in your shop, and always check the label.'
          ]
        }
      ],
      [
        'From pasteuriser to display case on one list',
        'Making ice cream runs over several days: pasteurise today, churn tomorrow, then harden and fill the display case. Put it on a prep list and your team ticks it off on their phones. The next shift sees at once which mix is still ageing and what needs doing. Creating a list comes with Savour Pro, anyone in the team can tick it off.'
      ],
      [
        'Everyone churns the same mix',
        'In season you work with new people. With a shop floor account they only see your shop’s recipes. They can scale and print, but not change anything. They don’t need an email address: you choose a login name. Read more in [shop floor accounts](/en/blog/shop-floor-accounts).'
      ],
      [
        'What Savour does not do',
        'Savour does not calculate your mix. You work out PAC, POD and the balance of fat, sugar and solids in your own spreadsheet or balancing software. You keep the result in Savour, with your notes. Savour never changes your ratios by itself.'
      ],
      [
        'How to start',
        'You don’t have to move everything at once.',
        {
          steps: [
            ['Start with your base', 'Put your white, yellow and sorbet base in Savour, with the yield in grams.'],
            ['Bring your display case', 'Import the flavours that are in it now. Savour reads Excel, Word, PDF and text for free; a photo of your notebook comes with Savour Pro.'],
            ['Link and check', 'Link the base to every flavour and check the grams.'],
            ['Share it with your team', 'Create a kitchen team and choose who can edit and who only looks. You need Savour Pro for that.']
          ]
        }
      ],
      [
        'Questions from ice cream makers',
        'Read more about what Savour does for an ice cream shop on [For ice cream makers](/en/for-ice-cream-makers).',
        {
          faq: [
            ['Can Savour balance my mix?', 'No. You calculate PAC, POD and solids yourself. Savour keeps the recipe and scales the quantities.'],
            ['Can I scale from what I have left?', 'Yes. Fill in how much pistachio paste you have left, for example, and Savour works the whole recipe back from that.'],
            ['What does it cost?', 'Up to 100 recipes is free. Savour Pro is €2.99 a month, €8.49 per 3 months or €29.99 a year. New accounts get 7 days of Pro for free.'],
            ['Do my staff have to pay?', 'No. Reading, scaling, printing and ticking off in your team is free.']
          ]
        }
      ]
    ],
    outro: 'The quantities in this article are calculation examples. Work with your own recipes and your own food safety plan.'
  }
};

export const IJS_POST_DE = {
  [KEY]: {
    slug: 'de/blog/savour-fuer-eismacher',
    title: 'Eisrezepte im Griff: von der Grundmischung bis zur Vitrine',
    desc: 'Wie du als Eismacher deine Rezepte in Ordnung hältst: eine Grundmischung für alle Sorten, Umrechnen auf die Charge von heute, Allergene pro Sorte und eine Liste vom Pasteur bis zur Vitrine. Mit Rechenbeispiel.',
    h1: 'Eisrezepte im Griff: von der Grundmischung bis zur Vitrine',
    lead: 'In einem Eisrezept zählt jedes Gramm. Etwas zu viel Zucker und das Eis bleibt weich, zu wenig Stabilisator und du schmeckst Eiskristalle. So hast du alle Sorten an einem Ort, und alle im Betrieb frieren dieselbe Mischung.',
    brief: [
      'Schreib deine Grundmischung einmal auf und verknüpfe deine Sorten damit.',
      'Gib jedem Rezept eine Ausbeute in Gramm, dann rechnest du es auf jede Charge um.',
      'Reifezeit, Brix und Frierzeit gehören zum Rezept, nicht auf einen losen Zettel.'
    ],
    sections: [
      [
        'Eine Grundmischung, alle Sorten',
        'Die meisten Sorten beginnen mit derselben Basis: einer weißen, einer gelben oder einem festen Sorbetsirup. Trotzdem steht diese Basis oft in jedem Rezept neu ausgeschrieben. Änderst du sie, musst du alle Rezepte durchgehen.\n\nIn Savour ist die Basis ein eigenes Rezept, verknüpft mit den Sorten, die darauf aufbauen. Von Pistazie aus öffnest du die Basis mit einem Tipp. Änderst du die Basis, stimmt sie überall, wo du sie verwendest.'
      ],
      [
        'Umrechnen auf die Charge von heute',
        'Dein Rezept ist für 2 Kilo Mischung geschrieben, heute frierst du 5. Teile, was du brauchst, durch das, was das Rezept ergibt: 5.000 ÷ 2.000 = 2,5. Jede Zutat wird mal 2,5 genommen, auch die paar Gramm Stabilisator.',
        {
          head: ['Zutat', 'Rezept (2 kg)', 'Charge (5 kg)'],
          rows: [
            ['Milch', '1.200 g', '3.000 g'],
            ['Sahne', '400 g', '1.000 g'],
            ['Zucker', '300 g', '750 g'],
            ['Dextrose', '90 g', '225 g'],
            ['Stabilisator', '10 g', '25 g']
          ],
          note: 'Das ist ein Rechenbeispiel, kein Rezept zum Frieren. Arbeite mit deiner eigenen, ausbalancierten Mischung.'
        },
        {
          tip: [
            'Leg deine festen Chargen als Knopf an',
            'Frierst du immer dieselben Mengen? Mach in Savour Umrechnungsknöpfe daraus, zum Beispiel 5 kg. Steht die Ausbeute des Rezepts in Gramm, ist das Umrechnen ein Tipp. Eigene Knöpfe gehören zu Savour Pro.'
          ]
        }
      ],
      [
        'Was du zu einem Eisrezept aufschreibst',
        'Die Zutaten sind nur die Hälfte. Der Rest steckt oft im Kopf eines einzigen Eismachers. Schreib ihn zum Rezept:',
        [
          'Temperatur und Zeit beim Pasteurisieren;',
          'wie lange die Mischung reift;',
          'den Brix deines Sorbets, wenn du ihn misst;',
          'wie lange eine Charge friert und wie das Eis herauskommen soll;',
          'was erst beim Abfüllen dazukommt: Variegato, Einlagen, Sauce;',
          'die Temperatur der Vitrine und wie lange die Sorte schön bleibt.'
        ]
      ],
      [
        'Allergene pro Sorte',
        'Ein Gast mit Nussallergie zeigt auf die Vitrine. Dann willst du sicher sein. Savour sucht zu den Zutaten die 14 Allergene heraus und zählt auch die Grundmischung mit: Milch und Ei stecken dann von selbst in jeder Sorte, die darauf aufbaut. Pasten, die je nach Marke abweichen, sind markiert. Allergene gehören zu Savour Pro.',
        photo('Eine Eisvitrine mit Wannen in verschiedenen Sorten', 'Pro Sorte wissen, was drin ist, auch über die Basis.'),
        {
          warn: [
            'Achte auf Kreuzkontamination',
            'Savour schaut auf das, was in deinem Rezept steht. Einen Spatel, der von Haselnuss zu Vanille wandert, sieht es nicht. Triff dafür feste Absprachen im Betrieb und prüfe immer das Etikett.'
          ]
        }
      ],
      [
        'Vom Pasteur bis zur Vitrine auf einer Liste',
        'Eismachen geht über mehrere Tage: heute pasteurisieren, morgen frieren, danach härten und die Vitrine füllen. Setz es auf eine MEP-Liste und dein Team hakt auf dem Handy ab. Die nächste Schicht sieht sofort, welche Mischung noch reift und was zu tun ist. Eine Liste erstellst du mit Savour Pro, abhaken kann jeder im Team.'
      ],
      [
        'Alle frieren dieselbe Mischung',
        'In der Saison arbeitest du mit neuen Leuten. Mit einem Mitarbeiterkonto sehen sie nur die Rezepte deines Betriebs. Sie können umrechnen und drucken, aber nichts ändern. Eine E-Mail-Adresse ist nicht nötig: Du wählst einen Anmeldenamen. Mehr dazu unter [Mitarbeiterkonten](/de/blog/mitarbeiterkonten).'
      ],
      [
        'Was Savour nicht macht',
        'Savour rechnet deine Mischung nicht durch. PAC, POD und die Balance von Fett, Zucker und Trockenmasse berechnest du in deiner eigenen Tabelle oder in einem Bilanzierungsprogramm. Das Ergebnis bewahrst du in Savour auf, mit deinen Notizen. Savour ändert nie von selbst etwas an deinen Verhältnissen.'
      ],
      [
        'So fängst du an',
        'Du musst nicht alles auf einmal übertragen.',
        {
          steps: [
            ['Beginne mit der Basis', 'Leg deine weiße, gelbe und Sorbetbasis in Savour an, mit der Ausbeute in Gramm.'],
            ['Nimm deine Vitrine mit', 'Importiere die Sorten, die gerade darin liegen. Excel, Word, PDF und Text liest Savour kostenlos; ein Foto deines Hefts mit Savour Pro.'],
            ['Verknüpfen und prüfen', 'Verknüpfe die Basis mit jeder Sorte und prüfe die Grammangaben.'],
            ['Mit dem Team teilen', 'Erstelle ein Küchenteam und wähle, wer ändern darf und wer nur schaut. Dafür brauchst du Savour Pro.']
          ]
        }
      ],
      [
        'Fragen von Eismachern',
        'Mehr darüber, was Savour für eine Eisdiele tut, liest du unter [Für Eismacher](/de/fuer-eismacher).',
        {
          faq: [
            ['Kann Savour meine Mischung bilanzieren?', 'Nein. PAC, POD und Trockenmasse berechnest du selbst. Savour bewahrt das Rezept auf und rechnet die Mengen um.'],
            ['Kann ich von dem ausgehen, was ich noch habe?', 'Ja. Gib zum Beispiel ein, wie viel Pistazienpaste noch da ist, und Savour rechnet das ganze Rezept darauf zurück.'],
            ['Was kostet es?', 'Bis 100 Rezepte ist es kostenlos. Savour Pro kostet 2,99 € im Monat, 8,49 € alle 3 Monate oder 29,99 € im Jahr. Neue Konten bekommen 7 Tage Pro gratis.'],
            ['Müssen meine Mitarbeiter zahlen?', 'Nein. Mitlesen, umrechnen, drucken und abhaken in deinem Team ist kostenlos.']
          ]
        }
      ]
    ],
    outro: 'Die Mengen in diesem Artikel sind Rechenbeispiele. Arbeite mit deinen eigenen Rezepten und deinem eigenen HACCP-Konzept.'
  }
};

export const IJS_POST_ES = {
  [KEY]: {
    slug: 'es/blog/savour-para-heladeros',
    title: 'Recetas de helado en orden: de la base a la vitrina',
    desc: 'Cómo tener tus recetas en orden si haces helado: una base para todos los sabores, escalar al lote de hoy, alérgenos por sabor y una lista del pasteurizador a la vitrina. Con ejemplo de cálculo.',
    h1: 'Recetas de helado en orden: de la base a la vitrina',
    lead: 'En una receta de helado cuenta cada gramo. Un poco de azúcar de más y el helado queda blando, poco estabilizante y notas cristales de hielo. Así tienes todos tus sabores en un solo lugar, y todos en la heladería mantecan la misma mezcla.',
    brief: [
      'Escribe tu base una sola vez y vincula tus sabores a ella.',
      'Pon a cada receta un rendimiento en gramos y podrás escalarla a cualquier lote.',
      'La maduración, los brix y el tiempo de mantecado van con la receta, no en un papel suelto.'
    ],
    sections: [
      [
        'Una base, todos tus sabores',
        'La mayoría de los sabores parten de la misma base: una blanca, una amarilla o un jarabe fijo para sorbetes. Aun así, esa base suele estar escrita de nuevo en cada receta. Si la cambias, tienes que repasarlas todas.\n\nEn Savour la base es una receta propia, vinculada a los sabores que parten de ella. Desde el pistacho abres la base de un toque. Cambias la base y queda bien en todas partes donde la usas.'
      ],
      [
        'Escalar al lote de hoy',
        'Tu receta está escrita para 2 kilos de mezcla, pero hoy mantecas 5. Divide lo que necesitas entre lo que da la receta: 5.000 ÷ 2.000 = 2,5. Cada ingrediente se multiplica por 2,5, también esos pocos gramos de estabilizante.',
        {
          head: ['Ingrediente', 'Receta (2 kg)', 'Lote (5 kg)'],
          rows: [
            ['Leche', '1.200 g', '3.000 g'],
            ['Nata', '400 g', '1.000 g'],
            ['Azúcar', '300 g', '750 g'],
            ['Dextrosa', '90 g', '225 g'],
            ['Estabilizante', '10 g', '25 g']
          ],
          note: 'Es un ejemplo de cálculo, no una receta para mantecar. Trabaja con tu propia mezcla equilibrada.'
        },
        {
          tip: [
            'Convierte tus lotes fijos en un botón',
            '¿Mantecas siempre las mismas cantidades? Haz con ellas botones para escalar en Savour, como 5 kg. Si el rendimiento de la receta está en gramos, escalar es un toque. Los botones propios son de Savour Pro.'
          ]
        }
      ],
      [
        'Qué anotar en una receta de helado',
        'Los ingredientes son solo la mitad. El resto suele estar en la cabeza de un solo heladero. Ponlo con la receta:',
        [
          'la temperatura y el tiempo de pasteurización;',
          'cuánto madura la mezcla;',
          'los brix de tu sorbete, si los mides;',
          'cuánto manteca un lote y cómo debe salir el helado;',
          'lo que se añade al llenar las cubetas: variegato, inclusiones, salsa;',
          'la temperatura de la vitrina y cuánto tiempo aguanta bien el sabor.'
        ]
      ],
      [
        'Alérgenos por sabor',
        'Un cliente con alergia a los frutos secos señala la vitrina. Entonces quieres estar seguro. Savour busca los 14 alérgenos de los ingredientes y cuenta también la base: la leche y el huevo aparecen solos en cada sabor que parte de ella. Las pastas que varían según la marca salen marcadas. Los alérgenos son de Savour Pro.',
        photo('Una vitrina de helados con cubetas de distintos sabores', 'Saber qué lleva cada sabor, también a través de la base.'),
        {
          warn: [
            'Cuidado con la contaminación cruzada',
            'Savour mira lo que pone en tu receta. No ve una espátula que pasa de la avellana a la vainilla. Acuerda normas fijas en tu heladería y comprueba siempre la etiqueta.'
          ]
        }
      ],
      [
        'Del pasteurizador a la vitrina en una lista',
        'Hacer helado lleva varios días: hoy pasteurizar, mañana mantecar, después endurecer y llenar la vitrina. Ponlo en una lista MEP y tu equipo lo marca en el móvil. El siguiente turno ve enseguida qué mezcla sigue madurando y qué hay que hacer. Crear una lista es con Savour Pro; marcarla puede todo el equipo.'
      ],
      [
        'Todos mantecan la misma mezcla',
        'En temporada trabajas con gente nueva. Con una cuenta de personal solo ven las recetas de tu heladería. Pueden escalar e imprimir, pero no cambiar nada. No hace falta correo electrónico: tú eliges un nombre de usuario. Más información en [cuentas de personal](/es/blog/cuentas-de-personal).'
      ],
      [
        'Lo que Savour no hace',
        'Savour no calcula tu mezcla. El PAC, el POD y el equilibrio de grasa, azúcar y sólidos los calculas en tu propia hoja o en un programa de balanceo. El resultado lo guardas en Savour, con tus notas. Savour nunca cambia tus proporciones por su cuenta.'
      ],
      [
        'Cómo empezar',
        'No tienes que pasarlo todo de una vez.',
        {
          steps: [
            ['Empieza por la base', 'Pon en Savour tu base blanca, la amarilla y la de sorbete, con el rendimiento en gramos.'],
            ['Llévate la vitrina', 'Importa los sabores que hay ahora. Savour lee gratis Excel, Word, PDF y texto; una foto de tu cuaderno, con Savour Pro.'],
            ['Vincula y revisa', 'Vincula la base a cada sabor y comprueba los gramos.'],
            ['Compártelo con tu equipo', 'Crea un equipo de cocina y elige quién puede editar y quién solo mira. Para eso necesitas Savour Pro.']
          ]
        }
      ],
      [
        'Preguntas de heladeros',
        'Lee más sobre lo que hace Savour por una heladería en [Para heladeros](/es/para-heladeros).',
        {
          faq: [
            ['¿Savour puede equilibrar mi mezcla?', 'No. El PAC, el POD y los sólidos los calculas tú. Savour guarda la receta y escala las cantidades.'],
            ['¿Puedo calcular a partir de lo que me queda?', 'Sí. Indica, por ejemplo, cuánta pasta de pistacho te queda y Savour recalcula toda la receta a partir de ahí.'],
            ['¿Cuánto cuesta?', 'Hasta 100 recetas es gratis. Savour Pro cuesta 2,99 € al mes, 8,49 € cada 3 meses o 29,99 € al año. Las cuentas nuevas tienen 7 días de Pro gratis.'],
            ['¿Tiene que pagar mi personal?', 'No. Consultar, escalar, imprimir y marcar en tu equipo es gratis.']
          ]
        }
      ]
    ],
    outro: 'Las cantidades de este artículo son ejemplos de cálculo. Trabaja con tus propias recetas y tu propio plan de seguridad alimentaria.'
  }
};

export const IJS_POST_FR = {
  [KEY]: {
    slug: 'fr/blog/savour-pour-glaciers',
    title: 'Recettes de glace en ordre : du mix de base à la vitrine',
    desc: 'Comment garder tes recettes en ordre quand tu es glacier : un mix de base pour tous les parfums, la conversion au lot du jour, les allergènes par parfum et une liste du pasteurisateur à la vitrine. Avec un exemple de calcul.',
    h1: 'Recettes de glace en ordre : du mix de base à la vitrine',
    lead: 'Dans une recette de glace, chaque gramme compte. Un peu trop de sucre et la glace reste molle, pas assez de stabilisant et tu sens les cristaux. Voici comment garder tous tes parfums au même endroit, et faire turbiner le même mix à toute l’équipe.',
    brief: [
      'Écris ton mix de base une seule fois et relie tes parfums à ce mix.',
      'Donne à chaque recette un rendement en grammes, et tu la convertis à n’importe quel lot.',
      'Le temps de maturation, le brix et le temps de turbinage vont avec la recette, pas sur un papier volant.'
    ],
    sections: [
      [
        'Un mix de base, tous tes parfums',
        'La plupart des parfums partent de la même base : une blanche, une jaune ou un sirop fixe pour sorbets. Pourtant, cette base est souvent réécrite dans chaque recette. Si tu la changes, tu dois toutes les reprendre.\n\nDans Savour, la base est une recette à part, reliée aux parfums qui en partent. Depuis la pistache, tu ouvres la base d’un geste. Tu modifies la base, et elle est juste partout où tu l’utilises.'
      ],
      [
        'Convertir au lot du jour',
        'Ta recette est écrite pour 2 kilos de mix, mais aujourd’hui tu en turbines 5. Divise ce qu’il te faut par ce que donne la recette : 5 000 ÷ 2 000 = 2,5. Chaque ingrédient est multiplié par 2,5, même les quelques grammes de stabilisant.',
        {
          head: ['Ingrédient', 'Recette (2 kg)', 'Lot (5 kg)'],
          rows: [
            ['Lait', '1 200 g', '3 000 g'],
            ['Crème', '400 g', '1 000 g'],
            ['Sucre', '300 g', '750 g'],
            ['Dextrose', '90 g', '225 g'],
            ['Stabilisant', '10 g', '25 g']
          ],
          note: 'C’est un exemple de calcul, pas une recette à turbiner. Travaille avec ton propre mix équilibré.'
        },
        {
          tip: [
            'Fais un bouton de tes lots fixes',
            'Tu turbines toujours les mêmes quantités ? Fais-en des boutons de conversion dans Savour, par exemple 5 kg. Si le rendement de la recette est en grammes, la conversion se fait d’un geste. Les boutons personnels font partie de Savour Pro.'
          ]
        }
      ],
      [
        'Ce que tu notes avec une recette de glace',
        'Les ingrédients ne sont que la moitié. Le reste est souvent dans la tête d’un seul glacier. Mets-le avec la recette :',
        [
          'la température et le temps de pasteurisation ;',
          'la durée de maturation du mix ;',
          'le brix de ton sorbet, si tu le mesures ;',
          'le temps de turbinage d’un lot et la texture attendue à la sortie ;',
          'ce qui s’ajoute au remplissage des bacs : variegato, inclusions, sauce ;',
          'la température de la vitrine et combien de temps le parfum reste beau.'
        ]
      ],
      [
        'Les allergènes par parfum',
        'Un client allergique aux fruits à coque montre la vitrine. Là, tu veux être sûr. Savour cherche les 14 allergènes des ingrédients et compte aussi le mix de base : le lait et l’œuf figurent alors d’office dans chaque parfum qui en part. Les pâtes qui varient selon la marque sont signalées. Les allergènes font partie de Savour Pro.',
        photo('Une vitrine à glaces avec des bacs de différents parfums', 'Savoir ce que contient chaque parfum, base comprise.'),
        {
          warn: [
            'Attention à la contamination croisée',
            'Savour regarde ce qui est écrit dans ta recette. Il ne voit pas une spatule qui passe de la noisette à la vanille. Fixe des règles claires dans ta boutique, et vérifie toujours l’étiquette.'
          ]
        }
      ],
      [
        'Du pasteurisateur à la vitrine sur une seule liste',
        'Faire de la glace prend plusieurs jours : pasteuriser aujourd’hui, turbiner demain, puis durcir et remplir la vitrine. Mets-le sur une liste MEP et ton équipe coche sur son téléphone. L’équipe suivante voit aussitôt quel mix est encore en maturation et ce qu’il reste à faire. Créer une liste se fait avec Savour Pro, toute l’équipe peut cocher.'
      ],
      [
        'Tout le monde turbine le même mix',
        'En saison, tu travailles avec de nouvelles personnes. Avec un compte du personnel, elles ne voient que les recettes de ta boutique. Elles peuvent convertir et imprimer, mais rien modifier. Pas besoin d’adresse e-mail : tu choisis un identifiant. Plus de détails dans [comptes du personnel](/fr/blog/comptes-du-personnel).'
      ],
      [
        'Ce que Savour ne fait pas',
        'Savour ne calcule pas ton mix. Le PAC, le POD et l’équilibre entre matière grasse, sucres et extrait sec, tu les calcules dans ton tableur ou ton logiciel d’équilibrage. Tu gardes le résultat dans Savour, avec tes notes. Savour ne change jamais tes proportions de lui-même.'
      ],
      [
        'Comment commencer',
        'Tu n’as pas besoin de tout transférer d’un coup.',
        {
          steps: [
            ['Commence par la base', 'Mets ta base blanche, ta base jaune et ta base sorbet dans Savour, avec le rendement en grammes.'],
            ['Prends ta vitrine', 'Importe les parfums qui s’y trouvent en ce moment. Savour lit gratuitement Excel, Word, PDF et texte ; une photo de ton cahier, avec Savour Pro.'],
            ['Relie et vérifie', 'Relie la base à chaque parfum et vérifie les grammes.'],
            ['Partage avec ton équipe', 'Crée une équipe de cuisine et choisis qui peut modifier et qui consulte seulement. Pour cela, il te faut Savour Pro.']
          ]
        }
      ],
      [
        'Questions de glaciers',
        'Pour voir ce que Savour apporte à une glacerie, lis [Pour les glaciers](/fr/pour-glaciers).',
        {
          faq: [
            ['Savour peut-il équilibrer mon mix ?', 'Non. Le PAC, le POD et l’extrait sec, tu les calcules toi-même. Savour garde la recette et convertit les quantités.'],
            ['Puis-je partir de ce qu’il me reste ?', 'Oui. Indique par exemple combien de pâte de pistache il te reste, et Savour recalcule toute la recette à partir de là.'],
            ['Combien ça coûte ?', 'Jusqu’à 100 recettes, c’est gratuit. Savour Pro coûte 2,99 € par mois, 8,49 € par 3 mois ou 29,99 € par an. Les nouveaux comptes ont 7 jours de Pro offerts.'],
            ['Mon personnel doit-il payer ?', 'Non. Consulter, convertir, imprimer et cocher dans ton équipe est gratuit.']
          ]
        }
      ]
    ],
    outro: 'Les quantités de cet article sont des exemples de calcul. Travaille avec tes propres recettes et ton propre plan de maîtrise sanitaire.'
  }
};
