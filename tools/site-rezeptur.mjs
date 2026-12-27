// Duitse pagina "Rezepturverwaltung" (2026-11-23), alleen in het Duits: /de/rezepturverwaltung.
// Waarom: in Search Console zoeken Duitse vakmensen op "Rezepturverwaltung Software" (Rezeptur = vast recept met
// exacte hoeveelheden, het woord van Großküche, bakkerij en productie), terwijl de site vooral "Rezeptverwaltung"
// gebruikte. Op verzoek van de eigenaar staan beide woorden erin. Alles klopt met CLAUDE.md en de app; geen cijfers
// die we niet kunnen onderbouwen. Gebouwd door tools/build-seo.mjs (zelfde opbouw als de Paprika-pagina).

export const REZEPTUR_PAGE = {
  de: {
    slug: 'de/rezepturverwaltung',
    title: 'Rezepturverwaltung Software für Profi- und Großküchen',
    desc: 'Rezepturverwaltung Software für Profiküchen: Rezepturen aus Word, Excel und PDF einlesen, hochrechnen, Allergene zeigen und im Team teilen. Kostenlos bis 100 Rezepte.',
    crumb: 'Rezepturverwaltung',
    homeLink: 'Alle Rezepturen und Standardrezepturen an einem Ort, für die ganze Küche.',
    h1: 'Rezepturverwaltung Software: jede Rezeptur genau so, wie sie gemeint ist',
    lead: 'Alle Rezepturen und Rezepte deiner Küche an einem Ort, auf Computer, Tablet und Handy. Für Großküche, Restaurant, Catering und Konditorei.',
    sections: [
      [
        'Was Rezeptur­verwaltung ist',
        'Eine Rezeptur ist ein festes Rezept mit genauen Mengen: so, wie es in deiner Küche jedes Mal gleich gemacht wird. Rezepturverwaltung heißt, dass diese Rezepturen nicht mehr verstreut in Ordnern, Excel-Listen und Notizbüchern stehen, sondern an einem Ort, aktuell und für das ganze Team auffindbar.\n\nSavour ist eine Rezeptverwaltung und Rezepturverwaltung in einem: für das einzelne Rezept, das du schnell nachschlägst, und für die Standardrezeptur, die jeder in der Brigade gleich umsetzen muss.'
      ],
      [
        'So sieht eine gute Rezeptur aus',
        'Eine Rezeptur ist erst dann eine Rezeptur, wenn zwei Köche unabhängig voneinander dasselbe Ergebnis bekommen. Dafür braucht sie mehr als eine Zutatenliste.',
        {
          head: ['Angabe', 'Beispiel: Kartoffelpüree'],
          rows: [
            ['Ausbeute', '10 kg, 50 Portionen à 200 g'],
            ['Mengen', '7,5 kg Kartoffeln geschält, 1,5 l Milch, 1 kg Butter, 80 g Salz'],
            ['Schritte', 'Kochen, ausdampfen, pressen, heiße Milch und Butter unterziehen'],
            ['Temperatur und Zeit', 'Wann gar, wie heiß halten, wie lange haltbar'],
            ['Allergene', 'Milch']
          ],
          note: 'Rechenbeispiel, um den Aufbau zu zeigen; deine eigene Rezeptur kann anders aussehen.'
        },
        'Eine Vorlage zum Übernehmen steht in [Rezepturblatt: Vorlage](@post:en/blog/recipe-card-template), der Weg zu gleichbleibender Qualität in [Standardrezepturen in der Gastronomie](@post:en/blog/standardised-recipes).'
      ],
      [
        'Professionelle Rezeptverwaltung in der Großküche',
        'In der Großküche wiegt jeder kleine Fehler schwerer: Was bei zehn Portionen kaum auffällt, fehlt bei dreihundert. Drei Dinge machen den Unterschied.',
        {
          check: [
            '**Eine gültige Version.** Alle sehen dieselbe Rezeptur; eine Änderung steht sofort überall.',
            '**Klare Rollen.** Wer ändert, wer liest nur mit? Mitarbeitende ohne E-Mail-Adresse bekommen [Mitarbeiterkonten](@feature:werkvloer).',
            '**Grundrezepte als Baustein.** Fonds, Saucen und Pürees pflegst du einmal und verwendest sie in vielen Gerichten.'
          ]
        },
        'Mehr über den Einstieg im Betrieb: [Rezeptverwaltung in der Gastronomie](@post:en/blog/recipe-management-for-restaurants) und [Rezeptdatenbank in der Cloud](@post:en/blog/recipe-database-in-the-cloud).'
      ],
      [
        'Rezepturen übernehmen, ohne abzutippen',
        'Zieh Word-Dateien, Excel-Listen, PDFs oder Text in Savour, auch wenn Hunderte Rezepturen darin stehen. Der Savour-Leser trennt die Rezepte, setzt Titel, Zutaten und Zubereitung an die richtige Stelle und das kostenlos. Handschriftliche Notizen und Fotos liest mit Savour Pro die KI.\n\nSavour erfindet nie Mengen, Zutaten oder Schritte. Ist sich der Leser bei einer Rezeptur unsicher, markiert er sie und du prüfst sie selbst, bevor sie gespeichert wird. Mehr dazu: [Rezepte digitalisieren](/de/rezepte-digitalisieren).'
      ],
      [
        'Rezepturen hochrechnen',
        'Jede Rezeptur rechnest du auf die Menge um, die du brauchst: auf Portionen, Stück oder mit einem eigenen Faktor, für das Mittagsgeschäft oder eine große Veranstaltung. Die Rezeptur selbst bleibt dabei unverändert. Mehr dazu: [Rezepte hochrechnen](/de/rezepte-hochrechnen) und [Rezepte hochrechnen ohne Fehler](@post:en/blog/scaling-recipes-without-errors).'
      ],
      [
        'Allergene pro Rezeptur',
        'Mit Savour Pro siehst du bei jeder Rezeptur die 14 Allergene, die du kennzeichnen musst, abgeleitet aus den Zutaten. Du prüfst und ergänzt sie selbst; Savour ändert nichts ohne dich. Mehr dazu: [Allergene pro Rezept](/de/allergene-pro-rezept) und die öffentliche [Zutatenliste](/de/zutatenliste-allergene). Was gesetzlich gilt, liest du in [Allergenkennzeichnung in der Gastronomie](@post:en/blog/allergen-information-rules-restaurants).'
      ],
      [
        'Was eine Rezeptur kostet',
        'Aus denselben Mengen berechnet Savour den [Wareneinsatz](@feature:foodcost), auch durch die Grundrezepte hindurch. Eigene Einkaufspreise gehen vor; solange sie fehlen, rechnet Savour mit Richtpreisen für über 1.000 Produkte. Den Rechenweg erklärt [Wareneinsatz berechnen](@post:en/blog/how-to-calculate-food-cost).'
      ],
      [
        'Standardrezepturen für das ganze Team',
        'In einem Küchenteam arbeitet die ganze Brigade mit denselben Rezepturen, mit drei Rollen: der Inhaber verwaltet, Sous-Chefs fügen Rezepte hinzu und passen Rezepturen an, Köche schauen mit, ohne versehentlich etwas zu löschen. Ein Küchenteam erstellen und Rezepturen bearbeiten geht mit Savour Pro; mitlesen ist kostenlos. Mit den [MEP-Listen](/de/mep-listen) planst du pro Posten, was vorbereitet werden muss.'
      ],
      [
        'Das Rezepturblatt drucken',
        'Drucke eine Rezeptur sauber auf A4 für die Küchenwand oder den Ordner am Posten, mit Savour Pro auch mit dem Logo deines Betriebs. Mehr dazu: [Rezepte drucken](/de/rezepte-drucken).'
      ],
      [
        'In der Küche, auch offline',
        'Am Computer importierst und ordnest du deine Rezepturen, in der Küche öffnest du dasselbe Rezept auf Handy oder Tablet, mit großer Schrift im Kochmodus. Hast du Savour einmal mit Internet geöffnet, findest du deine Rezepte auch ohne WLAN, etwa im Kühlhaus oder auf einer Veranstaltung.'
      ],
      [
        'Worauf du bei einer Rezepturverwaltung Software achten solltest',
        'Wichtiger als jede Funktionsliste ist, wie deine bestehenden Rezepturen hineinkommen: Eine Software, die Word, Excel, PDF und Fotos selbst liest, spart Wochen Abtippen. Prüfe außerdem: Lassen sich Rezepturen ohne Rechenfehler hochrechnen? Gibt es Rollen im Team, damit nicht jeder alles ändert? Ist eine Rezeptur am Posten auf dem Handy gut lesbar, auch ohne WLAN? Kannst du ganze Ordner auf einmal drucken? Und was passiert mit deinen Rezepturen, wenn du kündigst? In Savour bleibt alles gespeichert: Beendest du Pro, bleiben deine ersten 100 Rezepte offen, die übrigen sind gesperrt, bis du wieder Pro hast. Mehr dazu: [Rezept-App für die Gastronomie wählen](@post:en/blog/choosing-a-recipe-app).'
      ],
      [
        'Was es kostet',
        'Kostenlos bis 100 Rezepte. Savour Pro kostet 2,99 € im Monat, 8,49 € alle 3 Monate oder 29,99 € im Jahr: unbegrenzt Rezepte und Rezepturen, die KI für Notizen und Fotos, Küchenteams und Drucken mit Logo. Neue Konten bekommen 7 Tage Pro gratis, ohne Zahlungsdaten. Beendest du Pro, bleibt alles gespeichert; die ersten 100 Rezepte bleiben offen. Alle Preise: [Preise](/de/preise).'
      ]
    ],
    showcase: [
      {
        title: 'Rezepturen importieren',
        text: 'Word, Excel, PDF oder Text: Savour trennt die Rezepturen und du prüfst alles in einer Übersicht, bevor es gespeichert wird.',
        shot: '/assets/app/importeren-de.jpg',
        alt: 'Rezepturen in Savour importieren und prüfen'
      },
      {
        title: 'Rezeptur hochrechnen',
        text: 'Auf Portionen, Stück oder mit einem eigenen Faktor, ohne die Rezeptur selbst zu verändern.',
        shot: '/assets/app/omrekenen-de.jpg',
        alt: 'Eine Rezeptur in Savour hochrechnen'
      },
      {
        title: 'Allergene auf einen Blick',
        text: 'Die 14 Allergene bei jeder Rezeptur, abgeleitet aus den Zutaten (Savour Pro).',
        shot: '/assets/app/allergenen-de.jpg',
        alt: 'Allergene einer Rezeptur in Savour'
      }
    ],
    faq: [
      [
        'Was ist der Unterschied zwischen Rezept und Rezeptur?',
        'Ein Rezept beschreibt, wie man etwas zubereitet. Eine Rezeptur ist ein festes Rezept mit genauen Mengen, das in einem Betrieb jedes Mal gleich umgesetzt wird. In Savour verwaltest du beides auf dieselbe Weise.'
      ],
      [
        'Kann ich meine Rezepturen aus Excel übernehmen?',
        'Ja, die Excel-Datei wählst du direkt aus. Excel, CSV, Word, PDF und Text liest der Savour-Leser kostenlos. Fotos von handschriftlichen Notizen liest die KI mit Savour Pro.'
      ],
      [
        'Verändert Savour meine Rezepturen?',
        'Nein. Savour übernimmt, was dasteht, und erfindet nie Mengen oder Zutaten. Ist sich der Leser unsicher, prüfst du die Rezeptur selbst. Deine Rezepte werden auch nie übersetzt.'
      ],
      [
        'Was kostet eine Rezepturverwaltung Software?',
        'Savour ist kostenlos bis 100 Rezepte. Savour Pro kostet 2,99 € im Monat, 8,49 € alle 3 Monate oder 29,99 € im Jahr, für unbegrenzt viele Rezepturen. Für ein Küchenteam gibt es Pakete für 5, 10 oder 25 Personen.'
      ],
      [
        'Ist Savour für eine Großküche oder Bäckerei geeignet?',
        'Savour ist für Profiküchen gemacht: Restaurants, Großküchen, Catering, Konditoreien und Bäckereien. Du rechnest Rezepturen auf große Mengen hoch und teilst sie im Küchenteam für 5, 10 oder 25 Personen.'
      ]
    ]
  }
};
