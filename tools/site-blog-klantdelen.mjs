// Blog: recepten delen met klanten of online zetten, vijf talen (2026-12-28). Zoektermen: "recepten delen met klanten",
// "recepten publiceren online", "hoe kan ik als foodbedrijf recepten delen op mijn eigen website".
// Over Savour (handleiding, js/features/recipe-copy.js): link 1 uur, 1 dag, 1 week of onbeperkt, uit te zetten, overnemen
// mag of niet, ontvanger zonder account rekent om en kookt. Gedeelde links staan bewust niet in Google (robots.txt, /r/).
// Rekenvoorbeeld dressing: 2 l voor 40 porties van 50 ml; voor 4 porties 200 ml, dus : 10.

const GOOGLE = 'https://developers.google.com/search/docs/appearance/structured-data/recipe';

export const CLIENT_POST = {
  id: 'klantdelen',
  date: '2026-12-24',
  photo: 'cateringPass',
  rich: true,
  nl: {
    slug: 'blog/recepten-delen-met-klanten',
    title: 'Recepten delen met klanten of online zetten: 4 manieren',
    desc: 'Een gast vraagt je recept, of je wilt recepten op je website. Vier manieren vergeleken, wat je eerst nakijkt en hoe Google je recept wél vindt.',
    h1: 'Recepten delen met klanten of online zetten: 4 manieren',
    lead: 'Een gast wil het recept van je dressing, een klant wil weten hoe hij je saus opwarmt, of je wilt recepten op je eigen website. Elke vraag heeft een andere beste manier.',
    brief: [
      'Eén klant: stuur een link die je weer uit kunt zetten.',
      'Iedereen: zet het recept op je eigen website, met foto en vaste receptopmaak voor Google.',
      'Reken altijd eerst terug naar een thuishoeveelheid en zet de allergenen erbij.'
    ],
    sections: [
      [
        'Welke manier past bij jou?',
        'Kies op twee vragen: wie mag het zien, en moet je het later kunnen intrekken?',
        {
          head: ['Manier', 'Handig voor', 'Weer intrekken?', 'Vindbaar in Google?'],
          rows: [
            ['Een link', 'Eén gast of opdrachtgever', 'Ja', 'Nee'],
            ['Geprint kaartje', 'Mee in de tas of bij de kassa', 'Nee', 'Nee'],
            ['Pdf per mail', 'Een klant die wil bewaren', 'Nee', 'Nee'],
            ['Je eigen website', 'Iedereen, en nieuwe klanten', 'Ja, maar kopieën blijven', 'Ja']
          ]
        }
      ],
      [
        'Eerst terug naar een thuishoeveelheid',
        'Je recept is voor een hele service. Een gast heeft daar niets aan. Een dressing van 2 liter is goed voor 40 porties van 50 ml. Voor 4 personen heb je 200 ml nodig, dus deel je alles door 10.',
        {
          head: ['Ingrediënt', 'Keuken (2 l)', 'Thuis (200 ml)'],
          rows: [
            ['Olie', '1,2 l', '120 ml'],
            ['Azijn', '500 ml', '50 ml'],
            ['Mosterd', '200 g', '20 g'],
            ['Honing', '100 g', '10 g']
          ],
          note: 'Rekenvoorbeeld. In grammen op een keukenweegschaal gaat het nauwkeuriger dan met lepels.'
        },
        'Snel doen? De [gratis omrekentool](@tool:omrekenen) rekent je hele recept in één keer terug.'
      ],
      [
        'Dit kijk je na voordat je deelt',
        'Een recept dat de deur uit gaat, kun je niet meer uitleggen aan de pass.',
        {
          check: [
            'Staan alle 14 allergenen erbij, ook die uit een basisrecept?',
            'Verwijst het naar "basis 3" of "onze fond"? Schrijf dat uit of geef een vervanger',
            'Klopt de bereiding zonder combisteamer of vacuümmachine?',
            'Staan bewaartijd en opwarmen erbij?',
            'Zit er iets in dat je liever voor jezelf houdt?'
          ]
        },
        'Over dat laatste: een recept als idee is meestal niet beschermd, je eigen tekst en foto wel. Wil je iets echt geheim houden, deel het dan niet. Twijfel je over een contract met een klant, vraag het een jurist.'
      ],
      [
        'Eén klant: deel een link',
        'In Savour open je het recept en kies je Delen. De ontvanger opent het zonder account, rekent het zelf om en gebruikt de kookmodus met grote letters. Aanpassen kan niet.',
        {
          steps: [
            ['Maak een kopie voor klanten', 'Met de thuishoeveelheid en zonder verwijzingen naar je eigen keuken.'],
            ['Kies hoelang de link werkt', '1 uur, 1 dag, 1 week of onbeperkt.'],
            ['Bepaal of overnemen mag', 'Staat dat aan, dan bewaart iemand met een account een eigen kopie.'],
            ['Stuur de link', 'Via WhatsApp, mail of als QR-code op een kaartje.'],
            ['Klaar? Zet hem uit', 'Dan opent de link niet meer.']
          ]
        },
        'Zo’n link staat bewust niet in Google: alleen wie hem krijgt, ziet het recept. Een losse link delen kan ook met een gratis account. Meer over [recepten delen](@feature:share).'
      ],
      [
        'Iedereen: recepten op je eigen website',
        'Wil je gevonden worden, dan hoort het recept op een eigen pagina van je site. Eén recept per pagina, met een eigen foto en een titel die mensen intikken: "honing-mosterddressing" werkt beter dan "onze huisdressing".\n\nGoogle kan een recept opvallend tonen, met foto, als de pagina de vaste receptopmaak heeft (schema.org Recipe). Veel websitebouwers hebben daar een receptblok of plug-in voor. Vul minstens de naam, een foto, de ingrediënten, de stappen en de opbrengst in. De volledige lijst staat in de [uitleg van Google](' +
          GOOGLE +
          ').',
        {
          tip: [
            'Laat mensen iets doen',
            'Zet onder het recept waar je de saus kunt kopen of een tafel reserveert. Een recept online is leuk; een recept dat een gast oplevert is beter.'
          ]
        }
      ],
      [
        'Veelgestelde vragen',
        'Kort antwoord, om snel op te zoeken.',
        {
          faq: [
            [
              'Kan een klant mijn gedeelde recept aanpassen?',
              'Nee. Met een link uit Savour kan iemand kijken, omrekenen en koken. Jouw recept verandert nooit. Overnemen als eigen kopie kan alleen als jij dat toestaat.'
            ],
            [
              'Kan ik Savour gebruiken als receptenpagina op mijn site?',
              'Je kunt vanaf je site naar een gedeeld recept linken. Voor vindbaarheid in Google zet je het recept op een eigen pagina van je website; een gedeelde link houden we daar bewust buiten.'
            ],
            [
              'Hoe deel ik recepten met mijn eigen team?',
              'Niet met losse links, maar met een keukenteam: één versie, met rollen. Zie [recepten delen met je team](@post:en/blog/sharing-recipes-with-your-team).'
            ]
          ]
        }
      ]
    ],
    outro: 'Zien wat een klant ziet? Open de [demo](@demo), of begin gratis en deel je eerste recept vandaag nog.'
  },
  en: {
    slug: 'en/blog/sharing-recipes-with-customers',
    title: 'Sharing recipes with customers or online: 4 ways compared',
    desc: 'A guest asks for your recipe, or you want recipes on your website. Four ways compared, what to check first and how to get your recipe found on Google.',
    h1: 'Sharing recipes with customers or online: 4 ways compared',
    lead: 'A guest wants your dressing recipe, a client wants to know how to reheat your sauce, or you want recipes on your own website. Each question has its own best answer.',
    brief: [
      'One customer: send a link that you can switch off again.',
      'Everyone: put the recipe on your own website, with a photo and recipe markup for Google.',
      'Always scale back to a home quantity first and add the allergens.'
    ],
    sections: [
      [
        'Which way suits you?',
        'Decide with two questions: who may see it, and do you need to be able to take it back?',
        {
          head: ['Way', 'Good for', 'Can you take it back?', 'Found on Google?'],
          rows: [
            ['A link', 'One guest or client', 'Yes', 'No'],
            ['A printed card', 'In the bag or at the till', 'No', 'No'],
            ['A PDF by email', 'A client who wants to keep it', 'No', 'No'],
            ['Your own website', 'Everyone, and new customers', 'Yes, but copies remain', 'Yes']
          ]
        }
      ],
      [
        'First, scale back to a home quantity',
        'Your recipe is made for a full service. A guest can’t use that. A 2-litre dressing serves 40 portions of 50 ml. For 4 people you need 200 ml, so divide everything by 10.',
        {
          head: ['Ingredient', 'Kitchen (2 l)', 'At home (200 ml)'],
          rows: [
            ['Oil', '1.2 l', '120 ml'],
            ['Vinegar', '500 ml', '50 ml'],
            ['Mustard', '200 g', '20 g'],
            ['Honey', '100 g', '10 g']
          ],
          note: 'Worked example. Grams on a kitchen scale are more precise than spoons.'
        },
        'In a hurry? The [free scaling tool](@tool:omrekenen) converts the whole recipe in one go.'
      ],
      [
        'Check this before you share',
        'Once a recipe has left the building, you can’t explain it at the pass any more.',
        {
          check: [
            'Are all 14 allergens listed, including those from a base recipe?',
            'Does it refer to "base 3" or "our stock"? Write it out or offer a substitute',
            'Does the method work without a combi oven or vacuum machine?',
            'Are storage time and reheating included?',
            'Is there anything you would rather keep to yourself?'
          ]
        },
        'About that last one: a recipe as an idea is usually not protected, your own text and photo are. If something has to stay secret, don’t share it. If you are unsure about a contract with a client, ask a lawyer.'
      ],
      [
        'One customer: share a link',
        'In Savour, open the recipe and choose Share. The recipient opens it without an account, scales it and can use cooking mode with large text. They can’t edit it.',
        {
          steps: [
            ['Make a customer copy', 'With the home quantity and without references to your own kitchen.'],
            ['Choose how long the link works', '1 hour, 1 day, 1 week or unlimited.'],
            ['Decide whether copying is allowed', 'If so, someone with an account can keep their own copy.'],
            ['Send the link', 'By WhatsApp, by email or as a QR code on a card.'],
            ['Done? Switch it off', 'The link will no longer open.']
          ]
        },
        'A shared link is deliberately kept out of Google: only the person who gets it sees the recipe. You can share a link with a free account too. More about [sharing recipes](@feature:share).'
      ],
      [
        'Everyone: recipes on your own website',
        'If you want to be found, the recipe belongs on its own page of your site. One recipe per page, with your own photo and a title people actually type: "honey mustard dressing" works better than "our house dressing".\n\nGoogle can show a recipe with a photo in the results if the page uses recipe markup (schema.org Recipe). Many website builders have a recipe block or plug-in for that. Fill in at least the name, a photo, the ingredients, the steps and the yield. The full list is in [Google’s guide](' +
          GOOGLE +
          ').',
        {
          tip: [
            'Give people a next step',
            'Below the recipe, say where they can buy the sauce or book a table. A recipe online is nice; a recipe that brings in a guest is better.'
          ]
        }
      ],
      [
        'Frequently asked questions',
        'Short answers, quick to look up.',
        {
          faq: [
            [
              'Can a customer change my shared recipe?',
              'No. With a link from Savour people can view, scale and cook. Your recipe never changes. Saving a copy is only possible if you allow it.'
            ],
            [
              'Can I use Savour as the recipe page of my website?',
              'You can link from your site to a shared recipe. To be found on Google, put the recipe on a page of your own website; we deliberately keep shared links out of search.'
            ],
            [
              'How do I share recipes with my own team?',
              'Not with separate links but with a kitchen team: one version, with roles. See [sharing recipes with your team](@post:en/blog/sharing-recipes-with-your-team).'
            ]
          ]
        }
      ]
    ],
    outro: 'Curious? Open the [demo](@demo), or start for free and share your first recipe today.'
  },
  de: {
    slug: 'de/blog/rezepte-mit-kunden-teilen',
    title: 'Rezepte mit Kunden teilen oder online stellen: 4 Wege',
    desc: 'Ein Gast fragt nach deinem Rezept, oder du willst Rezepte auf deiner Website zeigen. Vier Wege im Vergleich und was du vorher prüfen solltest.',
    h1: 'Rezepte mit Kunden teilen oder online stellen: 4 Wege',
    lead: 'Ein Gast möchte das Rezept für dein Dressing, ein Kunde fragt, wie er deine Sauce erwärmt, oder du willst Rezepte auf deiner Website zeigen. Für jede Frage gibt es einen besten Weg.',
    brief: [
      'Ein Kunde: Schick einen Link, den du wieder abschalten kannst.',
      'Alle: Stell das Rezept auf deine eigene Website, mit Foto und Rezept-Auszeichnung für Google.',
      'Rechne immer zuerst auf eine Haushaltsmenge herunter und gib die Allergene an.'
    ],
    sections: [
      [
        'Welcher Weg passt zu dir?',
        'Zwei Fragen entscheiden: Wer darf es sehen, und willst du es später zurücknehmen können?',
        {
          head: ['Weg', 'Gut für', 'Rücknehmbar?', 'Bei Google auffindbar?'],
          rows: [
            ['Ein Link', 'Einen Gast oder Auftraggeber', 'Ja', 'Nein'],
            ['Gedruckte Karte', 'Zum Mitgeben oder an der Kasse', 'Nein', 'Nein'],
            ['PDF per E-Mail', 'Kunden, die es aufheben wollen', 'Nein', 'Nein'],
            ['Eigene Website', 'Alle, auch neue Kunden', 'Ja, aber Kopien bleiben', 'Ja']
          ]
        }
      ],
      [
        'Zuerst auf eine Haushaltsmenge herunterrechnen',
        'Deine Rezeptur reicht für einen ganzen Service. Damit kann ein Gast nichts anfangen. 2 Liter Dressing ergeben 40 Portionen à 50 ml. Für 4 Personen brauchst du 200 ml, also teilst du alles durch 10.',
        {
          head: ['Zutat', 'Küche (2 l)', 'Zu Hause (200 ml)'],
          rows: [
            ['Öl', '1,2 l', '120 ml'],
            ['Essig', '500 ml', '50 ml'],
            ['Senf', '200 g', '20 g'],
            ['Honig', '100 g', '10 g']
          ],
          note: 'Rechenbeispiel. Gramm auf der Küchenwaage sind genauer als Löffel.'
        },
        'Schnell erledigt: Der [kostenlose Umrechner](@tool:omrekenen) rechnet die ganze Rezeptur auf einmal um.'
      ],
      [
        'Das prüfst du vor dem Teilen',
        'Ist ein Rezept aus dem Haus, kannst du es am Pass nicht mehr erklären.',
        {
          check: [
            'Sind alle 14 Allergene angegeben, auch die aus einem Grundrezept?',
            'Verweist es auf „Basis 3“ oder „unseren Fond“? Ausschreiben oder Ersatz nennen',
            'Klappt die Zubereitung ohne Kombidämpfer oder Vakuumierer?',
            'Stehen Haltbarkeit und Erwärmen dabei?',
            'Steht etwas drin, das du lieber für dich behältst?'
          ]
        },
        'Zum letzten Punkt: Ein Rezept als Idee ist meist nicht geschützt, dein eigener Text und dein Foto schon. Was geheim bleiben muss, teilst du besser nicht. Bei Verträgen mit Kunden fragst du im Zweifel juristisch nach.'
      ],
      [
        'Ein Kunde: per Link teilen',
        'In Savour öffnest du das Rezept und wählst Teilen. Der Empfänger öffnet es ohne Konto, rechnet selbst um und nutzt den Kochmodus mit großer Schrift. Ändern kann er nichts.',
        {
          steps: [
            ['Eine Kopie für Kunden anlegen', 'Mit der Haushaltsmenge und ohne Verweise auf deine Küche.'],
            ['Laufzeit des Links wählen', '1 Stunde, 1 Tag, 1 Woche oder unbegrenzt.'],
            ['Übernehmen erlauben oder nicht', 'Wenn ja, speichert jemand mit Konto eine eigene Kopie.'],
            ['Link senden', 'Per WhatsApp, E-Mail oder als QR-Code auf einer Karte.'],
            ['Fertig? Abschalten', 'Dann öffnet der Link nicht mehr.']
          ]
        },
        'Ein geteilter Link steht bewusst nicht bei Google: Nur wer ihn bekommt, sieht das Rezept. Einzelne Links teilst du auch mit einem kostenlosen Konto. Mehr zum [Teilen von Rezepten](@feature:share).'
      ],
      [
        'Alle: Rezepte auf der eigenen Website',
        'Willst du gefunden werden, gehört das Rezept auf eine eigene Seite deiner Website. Ein Rezept pro Seite, mit eigenem Foto und einem Titel, den Menschen wirklich eintippen: „Honig-Senf-Dressing“ funktioniert besser als „Unser Hausdressing“.\n\nGoogle kann ein Rezept mit Foto hervorheben, wenn die Seite die Rezept-Auszeichnung nutzt (schema.org Recipe). Viele Website-Baukästen haben dafür einen Rezeptblock oder ein Plug-in. Trag mindestens Name, Foto, Zutaten, Schritte und Ausbeute ein. Die vollständige Liste steht in der [Anleitung von Google](' +
          GOOGLE +
          ').',
        {
          tip: [
            'Gib den nächsten Schritt vor',
            'Schreib unter das Rezept, wo es die Sauce zu kaufen gibt oder wie man einen Tisch reserviert. Ein Rezept online ist schön; ein Rezept, das einen Gast bringt, ist besser.'
          ]
        }
      ],
      [
        'Häufige Fragen',
        'Kurze Antworten zum schnellen Nachschlagen.',
        {
          faq: [
            [
              'Kann ein Kunde mein geteiltes Rezept ändern?',
              'Nein. Mit einem Link aus Savour kann man ansehen, umrechnen und kochen. Dein Rezept ändert sich nie. Eine eigene Kopie ist nur möglich, wenn du es erlaubst.'
            ],
            [
              'Kann ich Savour als Rezeptseite meiner Website nutzen?',
              'Du kannst von deiner Website auf ein geteiltes Rezept verlinken. Um bei Google gefunden zu werden, stellst du das Rezept auf eine eigene Seite; geteilte Links halten wir bewusst aus der Suche heraus.'
            ],
            [
              'Wie teile ich Rezepte mit meinem Team?',
              'Nicht mit einzelnen Links, sondern mit einem Küchenteam: eine Version, mit Rollen. Siehe [Rezepte mit dem Team teilen](@post:en/blog/sharing-recipes-with-your-team).'
            ]
          ]
        }
      ]
    ],
    outro: 'Neugierig? Öffne die [Demo](@demo) oder starte kostenlos und teile heute dein erstes Rezept.'
  },
  es: {
    slug: 'es/blog/compartir-recetas-con-clientes',
    title: 'Compartir recetas con clientes o publicarlas: 4 formas',
    desc: 'Un cliente te pide la receta o quieres publicar recetas en tu web. Cuatro formas comparadas, qué revisar antes y cómo lograr que Google las encuentre.',
    h1: 'Compartir recetas con clientes o publicarlas online: 4 formas',
    lead: 'Un cliente quiere la receta de tu vinagreta, otro pregunta cómo calentar tu salsa, o quieres recetas en tu propia web. Cada caso tiene su mejor solución.',
    brief: [
      'Un solo cliente: envía un enlace que puedas desactivar.',
      'Todo el mundo: publica la receta en tu web, con foto y marcado de receta para Google.',
      'Antes de nada, pásala a cantidades de casa e indica los alérgenos.'
    ],
    sections: [
      [
        '¿Qué forma te conviene?',
        'Decide con dos preguntas: ¿quién puede verla y necesitas poder retirarla después?',
        {
          head: ['Forma', 'Ideal para', '¿Se puede retirar?', '¿Aparece en Google?'],
          rows: [
            ['Un enlace', 'Un cliente concreto', 'Sí', 'No'],
            ['Tarjeta impresa', 'En la bolsa o junto a la caja', 'No', 'No'],
            ['PDF por correo', 'Quien quiere guardarla', 'No', 'No'],
            ['Tu propia web', 'Todos, también clientes nuevos', 'Sí, pero quedan copias', 'Sí']
          ]
        }
      ],
      [
        'Primero, cantidades para casa',
        'Tu receta es para un servicio entero. A un cliente no le sirve. Una vinagreta de 2 litros da 40 raciones de 50 ml. Para 4 personas hacen falta 200 ml, así que divides todo entre 10.',
        {
          head: ['Ingrediente', 'Cocina (2 l)', 'En casa (200 ml)'],
          rows: [
            ['Aceite', '1,2 l', '120 ml'],
            ['Vinagre', '500 ml', '50 ml'],
            ['Mostaza', '200 g', '20 g'],
            ['Miel', '100 g', '10 g']
          ],
          note: 'Ejemplo de cálculo. Los gramos en una báscula son más exactos que las cucharadas.'
        },
        '¿Con prisa? La [herramienta gratuita](@tool:omrekenen) convierte la receta entera de una vez.'
      ],
      [
        'Qué revisar antes de compartir',
        'Cuando la receta sale de tu cocina, ya no puedes explicarla en el pase.',
        {
          check: [
            '¿Están los 14 alérgenos, también los de una receta base?',
            '¿Dice "base 3" o "nuestro fondo"? Explícalo o propón un sustituto',
            '¿Sale bien sin horno mixto ni envasadora al vacío?',
            '¿Indica cuánto se conserva y cómo se calienta?',
            '¿Hay algo que prefieras guardarte?'
          ]
        },
        'Sobre lo último: una receta como idea no suele estar protegida; tu texto y tu foto, sí. Si algo debe seguir siendo secreto, no lo compartas. Ante dudas con el contrato de un cliente, consulta a un abogado.'
      ],
      [
        'Un cliente: comparte un enlace',
        'En Savour abres la receta y eliges Compartir. Quien la recibe la abre sin cuenta, la adapta a sus raciones y usa el modo cocina con letra grande. No puede modificarla.',
        {
          steps: [
            ['Haz una copia para clientes', 'Con cantidades de casa y sin referencias a tu cocina.'],
            ['Elige cuánto dura el enlace', '1 hora, 1 día, 1 semana o sin límite.'],
            ['Decide si se puede copiar', 'Si lo permites, quien tenga cuenta guarda su propia copia.'],
            ['Envía el enlace', 'Por WhatsApp, correo o como código QR en una tarjeta.'],
            ['¿Terminado? Desactívalo', 'El enlace deja de abrirse.']
          ]
        },
        'Un enlace compartido no aparece en Google a propósito: solo lo ve quien lo recibe. También puedes compartir enlaces con una cuenta gratuita. Más sobre [compartir recetas](@feature:share).'
      ],
      [
        'Todo el mundo: recetas en tu propia web',
        'Si quieres que te encuentren, la receta debe tener su propia página en tu web. Una receta por página, con foto propia y un título que la gente escriba de verdad: "vinagreta de miel y mostaza" funciona mejor que "nuestra vinagreta".\n\nGoogle puede destacar una receta con foto si la página usa el marcado de recetas (schema.org Recipe). Muchos creadores de webs tienen un bloque o complemento para eso. Rellena al menos el nombre, una foto, los ingredientes, los pasos y el rendimiento. La lista completa está en la [guía de Google](' +
          GOOGLE +
          ').',
        {
          tip: [
            'Da el siguiente paso',
            'Debajo de la receta, di dónde comprar la salsa o cómo reservar mesa. Una receta online está bien; una receta que trae un cliente es mejor.'
          ]
        }
      ],
      [
        'Preguntas frecuentes',
        'Respuestas cortas para consultar rápido.',
        {
          faq: [
            [
              '¿Puede un cliente cambiar la receta que comparto?',
              'No. Con un enlace de Savour se puede ver, adaptar y cocinar. Tu receta no cambia nunca. Guardar una copia solo es posible si tú lo permites.'
            ],
            [
              '¿Puedo usar Savour como página de recetas de mi web?',
              'Puedes enlazar desde tu web a una receta compartida. Para aparecer en Google, publica la receta en una página propia; los enlaces compartidos los dejamos fuera del buscador a propósito.'
            ],
            [
              '¿Cómo comparto recetas con mi equipo?',
              'No con enlaces sueltos, sino con un equipo de cocina: una sola versión, con permisos. Mira [compartir recetas con tu equipo](@post:en/blog/sharing-recipes-with-your-team).'
            ]
          ]
        }
      ]
    ],
    outro: '¿Quieres probar? Abre la [demo](@demo) o empieza gratis y comparte hoy tu primera receta.'
  },
  fr: {
    slug: 'fr/blog/partager-recettes-avec-clients',
    title: 'Partager ses recettes avec des clients ou en ligne',
    desc: 'Un client te demande une recette, ou tu veux en publier sur ton site ? Quatre façons comparées, quoi vérifier avant et comment être trouvé sur Google.',
    h1: 'Partager ses recettes avec des clients ou en ligne : 4 façons',
    lead: 'Un client veut la recette de ta vinaigrette, un autre demande comment réchauffer ta sauce, ou tu veux des recettes sur ton propre site. À chaque question sa meilleure réponse.',
    brief: [
      'Un seul client : envoie un lien que tu peux désactiver.',
      'Tout le monde : publie la recette sur ton site, avec photo et balisage de recette pour Google.',
      'Commence toujours par la ramener à des quantités pour la maison et indique les allergènes.'
    ],
    sections: [
      [
        'Quelle façon te convient ?',
        'Deux questions suffisent : qui peut la voir, et dois-tu pouvoir la retirer plus tard ?',
        {
          head: ['Façon', 'Pratique pour', 'Peut-on la retirer ?', 'Visible sur Google ?'],
          rows: [
            ['Un lien', 'Un client précis', 'Oui', 'Non'],
            ['Une carte imprimée', 'Dans le sac ou à la caisse', 'Non', 'Non'],
            ['Un PDF par e-mail', 'Un client qui veut la garder', 'Non', 'Non'],
            ['Ton propre site', 'Tout le monde, et de nouveaux clients', 'Oui, mais des copies restent', 'Oui']
          ]
        }
      ],
      [
        'D’abord, des quantités pour la maison',
        'Ta recette est prévue pour un service entier. Un client ne peut rien en faire. 2 litres de vinaigrette donnent 40 portions de 50 ml. Pour 4 personnes, il faut 200 ml : tu divises tout par 10.',
        {
          head: ['Ingrédient', 'Cuisine (2 l)', 'À la maison (200 ml)'],
          rows: [
            ['Huile', '1,2 l', '120 ml'],
            ['Vinaigre', '500 ml', '50 ml'],
            ['Moutarde', '200 g', '20 g'],
            ['Miel', '100 g', '10 g']
          ],
          note: 'Exemple de calcul. Des grammes sur une balance sont plus précis que des cuillères.'
        },
        'Pressé ? L’[outil gratuit](@tool:omrekenen) convertit toute la recette d’un coup.'
      ],
      [
        'À vérifier avant de partager',
        'Une fois la recette partie, tu ne peux plus l’expliquer au passe.',
        {
          check: [
            'Les 14 allergènes sont-ils indiqués, y compris ceux d’une recette de base ?',
            'Renvoie-t-elle à « base 3 » ou « notre fond » ? Écris-le en entier ou propose un remplaçant',
            'La recette fonctionne-t-elle sans four mixte ni machine sous vide ?',
            'La conservation et le réchauffage sont-ils indiqués ?',
            'Contient-elle quelque chose que tu préfères garder pour toi ?'
          ]
        },
        'Sur ce dernier point : une recette, en tant qu’idée, n’est généralement pas protégée ; ton texte et ta photo, si. Ce qui doit rester secret, ne le partage pas. En cas de doute sur un contrat avec un client, demande à un juriste.'
      ],
      [
        'Un client : partage un lien',
        'Dans Savour, ouvre la recette et choisis Partager. Le destinataire l’ouvre sans compte, convertit les quantités et utilise le mode cuisine en grands caractères. Il ne peut rien modifier.',
        {
          steps: [
            ['Fais une copie pour les clients', 'Avec des quantités pour la maison et sans renvoi à ta cuisine.'],
            ['Choisis la durée du lien', '1 heure, 1 jour, 1 semaine ou sans limite.'],
            ['Décide si la copie est permise', 'Si oui, une personne avec un compte garde sa propre copie.'],
            ['Envoie le lien', 'Par WhatsApp, par e-mail ou en QR code sur une carte.'],
            ['Terminé ? Désactive-le', 'Le lien ne s’ouvre plus.']
          ]
        },
        'Un lien partagé n’apparaît volontairement pas sur Google : seule la personne qui le reçoit voit la recette. Un compte gratuit suffit pour partager un lien. En savoir plus sur le [partage de recettes](@feature:share).'
      ],
      [
        'Tout le monde : des recettes sur ton site',
        'Pour être trouvé, chaque recette a besoin de sa propre page sur ton site. Une recette par page, avec ta photo et un titre que les gens tapent vraiment : « vinaigrette miel-moutarde » marche mieux que « notre vinaigrette maison ».\n\nGoogle peut mettre une recette en avant avec une photo si la page utilise le balisage de recette (schema.org Recipe). Beaucoup d’outils de création de sites ont un bloc ou une extension pour cela. Indique au moins le nom, une photo, les ingrédients, les étapes et le rendement. La liste complète est dans le [guide de Google](' +
          GOOGLE +
          ').',
        {
          tip: [
            'Propose la suite',
            'Sous la recette, indique où acheter la sauce ou comment réserver. Une recette en ligne, c’est bien ; une recette qui amène un client, c’est mieux.'
          ]
        }
      ],
      [
        'Questions fréquentes',
        'Des réponses courtes, faciles à retrouver.',
        {
          faq: [
            [
              'Un client peut-il modifier ma recette partagée ?',
              'Non. Avec un lien Savour, on peut lire, convertir et cuisiner. Ta recette ne change jamais. En garder une copie n’est possible que si tu l’autorises.'
            ],
            [
              'Savour peut-il servir de page de recettes pour mon site ?',
              'Tu peux mettre sur ton site un lien vers une recette partagée. Pour être trouvé sur Google, publie la recette sur une page de ton site ; nous gardons volontairement les liens partagés hors de la recherche.'
            ],
            [
              'Comment partager des recettes avec mon équipe ?',
              'Pas avec des liens isolés, mais avec une équipe de cuisine : une seule version, avec des droits. Voir [partager des recettes avec son équipe](@post:en/blog/sharing-recipes-with-your-team).'
            ]
          ]
        }
      ]
    ],
    outro: 'Curieux ? Ouvre la [démo](@demo), ou commence gratuitement et partage ta première recette aujourd’hui.'
  }
};
