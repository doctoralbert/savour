// Test van de eigen receptlezer (js/features/recipe-reader.js), zonder browser.
// Draaien: node tests/lezer.test.mjs
// Elk geval legt precies vast wat er uit een stuk tekst moet komen. Faalt er één, dan toont de test wat
// er wél uitkwam. Nieuw lastig recept tegengekomen? Voeg het hier toe vóór je de lezer aanpast.
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../js/features/recipe-reader.js', import.meta.url), 'utf8');
const ctx = vm.createContext({});
vm.runInContext(source, ctx);
const { splitRecipeText } = ctx;

// t = titel, y = opbrengst, i = ingrediënten (exact), s = bereiding (exact of aantal), c = zekerheid
const cases = [
  // Uitgetypte foto's (2026-12-22), nagemaakt met verzonnen recepten: een Pro-klant leverde een map foto's aan die
  // met AI was uitgetypt. De lezer herkende daar 2 van de 92 recepten.
  {
    name: 'Uitgetypte foto’s: label per bladzijde is de receptgrens, kolomkop, tabel met streepjes en inhoudsopgave',
    text: `Table of Contents
Image 1 — Tomato Water 2
Image 2 — Fennel Jam / Pickled Radish 2
Image 3 — (continuation) / For the herb oil 3

#b Image 1 — Tomato Water
03/02/24, Jd
[Recipe Notes]
Amounts Ingredients
2kg Ripe tomatoes
To taste Salt
To taste White pepper
- Blitz the tomatoes and hang them overnight in a cloth
- Season and chill.

Image 2 — Fennel Jam / Pickled Radish
FENNEL JAM
Qty Ingredient
500g Fennel
50g Sugar
- Cook everything slowly until sticky.
PICKLED RADISH
Qty Ingredient
200g Radish
100g Rice vinegar
- Warm the vinegar.

Image 3 — (continuation) / For the herb oil
- Pour over the radish and leave for one day.
For the herb oil
| Amount | Ingredient |
|---|---|
| 100g | Parsley |
| 300g | Grapeseed oil |
- Blend at 70 degrees and strain.`,
    expect: [
      {
        t: 'Tomato Water',
        i: ['2kg Ripe tomatoes', 'To taste Salt', 'To taste White pepper'],
        s: ['Blitz the tomatoes and hang them overnight in a cloth', 'Season and chill.'],
        c: 'high'
      },
      { t: 'Fennel Jam', i: ['500g Fennel', '50g Sugar'], s: ['Cook everything slowly until sticky.'] },
      {
        t: 'Pickled Radish',
        i: ['200g Radish', '100g Rice vinegar'],
        s: ['Warm the vinegar.', 'Pour over the radish and leave for one day.']
      },
      { t: 'Herb oil', i: ['100g Parsley', '300g Grapeseed oil'], s: ['Blend at 70 degrees and strain.'] }
    ]
  },
  {
    name: 'Uitgetypte foto’s: kopjes op één bladzijde zijn onderdelen, afgesneden bladzijde geeft twijfel',
    text: `Foto 1: Celery Tart
Celery cream
Amount Ingredient
300g Celeriac
100g Cream
- Cook until soft.
For the base:
Amount Ingredient
200g Flour
90g Butter
- Rub together and rest.
To serve:
- Fill the base with the cream.

Foto 2: (Onion broth, top cut off)
400g Onion
- Simmer for 1 hour.`,
    expect: [
      {
        t: 'Celery Tart',
        i: ['Celery cream:', '300g Celeriac', '100g Cream', 'For the base:', '200g Flour', '90g Butter'],
        s: [
          'Celery cream:',
          'Cook until soft.',
          'For the base:',
          'Rub together and rest.',
          'To serve:',
          'Fill the base with the cream.'
        ]
      },
      { t: 'Onion broth, top cut off', i: ['400g Onion'], s: ['Simmer for 1 hour.'], c: 'medium' }
    ]
  },
  {
    name: 'Kolomkop en stappen met streepjes zonder punt, ook zonder bladzijdelabels',
    text: `Radish butter
Amount Ingredient
250g Butter
80g Radish, sliced 2inch by 2inch
- Clean and grate the radish
- Fold into the soft butter`,
    expect: [
      {
        t: 'Radish butter',
        i: ['250g Butter', '80g Radish, sliced 2inch by 2inch'],
        s: ['Clean and grate the radish', 'Fold into the soft butter'],
        c: 'high'
      }
    ]
  },
  {
    name: 'Kladje in het Engels: pijltje is geen ingrediënt en geeft twijfel',
    text: `Shallot reduction
500g Shallots
1000g Red wine
↓
Reduce to 300g`,
    expect: [{ t: 'Shallot reduction', i: ['500g Shallots', '1000g Red wine'], s: ['Reduce to 300g'], c: 'medium' }]
  },
  {
    name: 'Koksnotities zonder kopjes: lege regels, tussenstappen en kale getallen',
    text: `Rode biet gel
6000 liter bietensap in koken tot 3000
250 kalamansi coulis erbij
opsmaak brengen met zout
35 gram agar erop
1 minuut doorkoken en doodraaien

Rode  biet tartaar
10 kg gekookte biet
140 graden 1 uur in de oven
doordraaien
20 gram zout
3 limoenen rasp.

Pastrami
pastrami pekelen
3000 water
150 zout
mosterdzaad,, peperkorel, koriander, laurier, kruidnagel, knoflook
3 dagen pekelen.

Loh pak ho
6000 rettich
in gaatjes bak met en bestrooien met zout
2000 sjalot
papje maken met
666 rijstebloem
dan rettich aan bakken. Hier het papje in garen.
Polenta ( per plaat)
4,5 Liter water
1350 polenta
alles apart afwegen.`,
    expect: [
      {
        t: 'Rode biet gel',
        i: ['6000 liter bietensap in koken tot 3000', '250 kalamansi coulis erbij', '35 gram agar erop'],
        s: ['opsmaak brengen met zout', '1 minuut doorkoken en doodraaien']
      },
      {
        t: 'Rode biet tartaar',
        i: ['10 kg gekookte biet', '20 gram zout', '3 limoenen rasp.'],
        s: ['140 graden 1 uur in de oven', 'doordraaien']
      },
      {
        t: 'Pastrami',
        i: [
          'pastrami pekelen',
          '3000 water',
          '150 zout',
          'mosterdzaad,, peperkorel, koriander, laurier, kruidnagel, knoflook'
        ],
        s: ['3 dagen pekelen.']
      },
      {
        t: 'Loh pak ho',
        i: ['6000 rettich', '2000 sjalot', '666 rijstebloem'],
        s: [
          'in gaatjes bak met en bestrooien met zout',
          'papje maken met:',
          'dan rettich aan bakken. Hier het papje in garen.'
        ]
      },
      { t: 'Polenta ( per plaat)', i: ['4,5 Liter water', '1350 polenta'], s: ['alles apart afwegen.'] }
    ]
  },
  {
    name: 'Cocktailkaart: cl, oz, dashes en barspoon, drie recepten zonder kopjes',
    text: `Whiskey Sour
Ingrediënten
5 cl bourbon
2,5 cl citroensap
2 cl suikersiroop
1 eiwit
2 dashes Angostura bitters
Bereiding
Dry shake alle ingrediënten zonder ijs.
Voeg ijs toe en shake opnieuw.

Espresso Martini
4 cl vodka
2 cl koffielikeur
3 cl espresso
1 barspoon suikersiroop

Shake hard met ijs en dubbel zeef in een coupe.

Negroni
1 oz gin
1 oz Campari
1 oz rode vermouth
Roer op ijs en schenk in een tumbler.`,
    expect: [
      {
        t: 'Whiskey Sour',
        i: ['5 cl bourbon', '2,5 cl citroensap', '2 cl suikersiroop', '1 eiwit', '2 dashes Angostura bitters'],
        s: 2,
        c: 'high'
      },
      {
        t: 'Espresso Martini',
        i: ['4 cl vodka', '2 cl koffielikeur', '3 cl espresso', '1 barspoon suikersiroop'],
        s: 1,
        c: 'high'
      },
      { t: 'Negroni', i: ['1 oz gin', '1 oz Campari', '1 oz rode vermouth'], s: 1, c: 'high' }
    ]
  },
  {
    name: 'Kopjes Ingrediënten/Bereiding met opbrengst',
    text: `Beurre blanc
Voor 4 personen
Ingrediënten
2 sjalotten, fijngesnipperd
1 dl droge witte wijn
5 el witte wijnazijn
250 g koude roomboter, in blokjes
zout naar smaak
Bereiding
Breng sjalot, wijn en azijn aan de kook en laat inkoken tot 2 eetlepels.
Klop de boter blokje voor blokje erdoor.
Passeer en breng op smaak.`,
    expect: [
      {
        t: 'Beurre blanc',
        y: 'Voor 4 personen',
        i: [
          '2 sjalotten, fijngesnipperd',
          '1 dl droge witte wijn',
          '5 el witte wijnazijn',
          '250 g koude roomboter, in blokjes',
          'zout naar smaak'
        ],
        s: 3,
        c: 'high'
      }
    ]
  },
  {
    name: 'Kopjes met dubbele punt en hoofdletters',
    text: `CITROENSORBET
Opbrengst: 1 liter
INGREDIËNTEN:
500 ml water
300 g suiker
250 ml citroensap
BEREIDINGSWIJZE:
Kook water en suiker tot siroop.
Voeg citroensap toe en laat afkoelen.
Draai in de ijsmachine.`,
    expect: [
      { t: 'CITROENSORBET', y: '1 liter', i: ['500 ml water', '300 g suiker', '250 ml citroensap'], s: 3, c: 'high' }
    ]
  },
  {
    name: 'Engelse kopjes',
    text: `Hollandaise
Serves 6
Ingredients
3 egg yolks
200 g clarified butter
Method
Whisk the yolks au bain-marie.
Slowly add the butter.`,
    expect: [{ t: 'Hollandaise', y: '6', i: ['3 egg yolks', '200 g clarified butter'], s: 2 }]
  },
  {
    name: 'Duitse kopjes',
    text: `Chimichurri
Ergibt: 500 ml
Zutaten
300 ml Olivenöl
4 Knoblauchzehen
1 rote Chili
Zubereitung
Knoblauch und Chili fein hacken.
Mit dem Öl mischen.`,
    expect: [{ t: 'Chimichurri', y: '500 ml', i: ['300 ml Olivenöl', '4 Knoblauchzehen', '1 rote Chili'], s: 2 }]
  },
  {
    name: 'Spaanse kopjes',
    text: `Chimichurri
Rendimiento: 500 ml
Ingredientes
300 ml de aceite de oliva
4 dientes de ajo
1 guindilla roja
Elaboración
Pica fino el ajo y la guindilla.
Mezcla con el aceite.`,
    expect: [
      {
        t: 'Chimichurri',
        y: '500 ml',
        i: ['300 ml de aceite de oliva', '4 dientes de ajo', '1 guindilla roja'],
        s: 2
      }
    ]
  },
  {
    name: 'Franse kopjes, zonder kopje boven de ingrediënten',
    text: `Chimichurri
Rendement : 500 ml
300 ml d’huile d’olive
4 gousses d’ail
1 piment rouge
Préparation
Hacher finement l’ail et le piment.
Mélanger avec l’huile.`,
    expect: [
      { t: 'Chimichurri', y: '500 ml', i: ['300 ml d’huile d’olive', '4 gousses d’ail', '1 piment rouge'], s: 2 }
    ]
  },
  {
    name: 'Opsommingstekens en genummerde stappen',
    text: `Kalfsjus
Ingrediënten
- 2 kg kalfsbotten
• 1 ui
* 2 wortels
- 2 l kalfsfond
Bereiding
1. Rooster de botten goudbruin.
2. Voeg groenten en fond toe en trek 6 uur.
3) Zeef en reduceer tot jus.`,
    expect: [
      {
        t: 'Kalfsjus',
        i: ['2 kg kalfsbotten', '1 ui', '2 wortels', '2 l kalfsfond'],
        s: ['Rooster de botten goudbruin.', 'Voeg groenten en fond toe en trek 6 uur.', 'Zeef en reduceer tot jus.']
      }
    ]
  },
  {
    name: 'Stap-nummering "Stap 1:"',
    text: `Pommes Anna
Ingrediënten
1 kg vastkokende aardappel
150 g geklaarde boter
Bereiding
Stap 1: Schaaf de aardappels dun.
Stap 2: Leg dakpansgewijs in de pan met boter.`,
    expect: [{ t: 'Pommes Anna', s: ['Schaaf de aardappels dun.', 'Leg dakpansgewijs in de pan met boter.'] }]
  },
  {
    name: 'Zonder kopjes: korte regels en zinnen',
    text: `Gepofte sjalotten
8 sjalotten
olijfolie
zout
Pof de sjalotten 40 minuten op 180 graden.`,
    expect: [{ t: 'Gepofte sjalotten', i: ['8 sjalotten', 'olijfolie', 'zout'], s: 1, c: 'high' }]
  },
  {
    name: 'Receptenboek: genummerde namen zonder spatie en zonder witregels',
    text: `2.Aardappel crème
200 gram bintjes
2 deciliter room
1 takje tijm
aardappels koken, room met kruiden trekken, doorwrijven
135.Aardappel mousseline
1000 gram droge aardappelpuree
100 gram melk
488.Algenpoeder crumble.
1 kilo panko
100 gram algenpoeder
Panko frituren in olie.
598.Roseval gepoft
Was de Roseval en dep deze droog.`,
    expect: [
      // Stap zonder punt, herkend aan het keukenwerkwoord ("koken", "trekken").
      {
        t: 'Aardappel crème',
        i: ['200 gram bintjes', '2 deciliter room', '1 takje tijm'],
        s: ['aardappels koken, room met kruiden trekken, doorwrijven'],
        c: 'high'
      },
      { t: 'Aardappel mousseline', i: ['1000 gram droge aardappelpuree', '100 gram melk'], s: 0, c: 'high' },
      { t: 'Algenpoeder crumble', i: ['1 kilo panko', '100 gram algenpoeder'], s: 1, c: 'high' },
      // Alleen bereiding, in duidelijke zinnen: zeker.
      { t: 'Roseval gepoft', i: [], s: 1, c: 'high' }
    ]
  },
  // Testronde 2026-11-17: ChatGPT zet ingrediënten met komma's op één regel; de komma's bleven staan.
  {
    name: "ChatGPT: ingrediënten met komma's op één regel worden losse regels, zonder komma",
    text: `# Bloemkoolcrème met hazelnoot

**Ingredients:** 1 bloemkool, 1 ui, 50 g boter, 500 ml groentebouillon, 200 ml room, 40 g geroosterde hazelnoten, zout, nootmuskaat

**Method**
1. Snijd de bloemkool en ui grof en stoof ze 5 minuten in de boter.
2. Voeg de bouillon toe en kook 20 minuten gaar.`,
    expect: [
      {
        t: 'Bloemkoolcrème met hazelnoot',
        i: [
          '1 bloemkool',
          '1 ui',
          '50 g boter',
          '500 ml groentebouillon',
          '200 ml room',
          '40 g geroosterde hazelnoten',
          'zout',
          'nootmuskaat'
        ],
        s: 2
      }
    ]
  },
  {
    name: "Komma's zonder hoeveelheden blijven één regel (zo stond het op het kladje)",
    text: `Pommes duchesse
1 kg kruimige aardappel
60 g boter
3 eidooiers
nootmuskaat, zout, peper
1 tonkaboon, geraspt

Aardappels koken en goed laten uitdampen.`,
    expect: [
      {
        t: 'Pommes duchesse',
        i: ['1 kg kruimige aardappel', '60 g boter', '3 eidooiers', 'nootmuskaat, zout, peper', '1 tonkaboon, geraspt'],
        s: 1
      }
    ]
  },
  {
    name: 'Duitse opbrengst "4 Portionen" is de opbrengst, geen ingrediënt',
    text: `Kaiserschmarrn
4 Portionen

4 Eier
250 ml Milch
120 g Mehl

Eier trennen und alles glatt rühren.`,
    expect: [{ t: 'Kaiserschmarrn', y: '4 Portionen', i: ['4 Eier', '250 ml Milch', '120 g Mehl'], s: 1 }]
  },
  // "#b " = vette regel of Word-kop 2/3 (zie htmlToRecipeText in import.js).
  {
    // Testronde 2026-11-17: Word met Kop 1 als titel en Kop 2 "Ingrediënten"/"Bereiding" raakte de titels kwijt.
    name: 'Word: Kop 2 "Ingrediënten" en "Bereiding" zijn sectiekopjes, de receptnaam blijft',
    text: `# Sauce hollandaise
#b Ingrediënten
3 eidooiers
250 g geklaarde boter
2 el water
#b Bereiding
Klop de dooiers met het water au bain-marie tot een luchtige sabayon.
Voeg van het vuur de warme boter in een dun straaltje toe, al kloppend.

# Vinaigrette
#b Ingrediënten:
1 el dijonmosterd
9 el zonnebloemolie
#b Bereiding:
Meng mosterd en azijn en klop de olie er in een straaltje door.`,
    expect: [
      { t: 'Sauce hollandaise', i: ['3 eidooiers', '250 g geklaarde boter', '2 el water'], s: 2 },
      { t: 'Vinaigrette', i: ['1 el dijonmosterd', '9 el zonnebloemolie'], s: 1 }
    ]
  },
  {
    name: 'Echt bestand: vette onderdeelkopjes binnen Ingrediënten zijn geen nieuwe recepten',
    text: `#b Beurre blanc saus Maurick
Ingrediënten:
#b Deel 1
- 60 l witte wijn
- 10 kg witte uien
#b Deel 2
- 30 L room
#b Deel 3
- 15 kg boter
- Zout naar smaak
Bereidingswijze
Kook deel 1 geheel samen in tot 15 liter over is. Voeg dan deel 2 toe.`,
    expect: [
      {
        t: 'Beurre blanc saus Maurick',
        i: [
          'Deel 1:',
          '60 l witte wijn',
          '10 kg witte uien',
          'Deel 2:',
          '30 L room',
          'Deel 3:',
          '15 kg boter',
          'Zout naar smaak'
        ],
        s: 1,
        c: 'high'
      }
    ]
  },
  {
    name: 'Echt bestand: vette onderdeelkopjes in ingrediënten én bereiding',
    text: `#b Rode curry mouse
Ingrediënten:
#b Boemboe
- 1 st rode peper
- 2 l kokos room
#b Mouse
- 1600 gr curry massa
- 20 bl gelatine
Bereidingswijze
#b Boemboe
Doe alles van de boemboe in de thermo blender.
#b Mouse
Leg de gelatine in koud water.`,
    expect: [
      {
        t: 'Rode curry mouse',
        i: ['Boemboe:', '1 st rode peper', '2 l kokos room', 'Mouse:', '1600 gr curry massa', '20 bl gelatine'],
        s: ['Boemboe:', 'Doe alles van de boemboe in de thermo blender.', 'Mouse:', 'Leg de gelatine in koud water.'],
        c: 'high'
      }
    ]
  },
  // ---- Uit de receptenmap van Kasteel Maurick (oktober 2026) ----
  {
    name: 'Echt bestand: genummerd recept met onderdelen (Deeg, Vulling) blijft één recept',
    text: `#b 147.Aardappelstrudel

#b Deeg
250 gram bloem
125 gram water
2 stuks eidooier
20 gram olijfolie
Alles tot deeg draaien half uur laten rusten en op laken met de hand uitrekken.

#b Vulling
1000 gram rozeval aardappel brunoise
500 gram slagroom ingekookt tot 300 gram
Sjalot en knoflook aanfruiten, aardappel er bij en mee fruiten.
In spuitzak doen en op deeg spuiten, deeg bestrijken met gesmolten boter en oprollen

#b 402.Aardpeer
Aardpeer wassen en in stukken snijden.`,
    expect: [
      {
        t: 'Aardappelstrudel',
        i: [
          'Deeg:',
          '250 gram bloem',
          '125 gram water',
          '2 stuks eidooier',
          '20 gram olijfolie',
          'Vulling:',
          '1000 gram rozeval aardappel brunoise',
          '500 gram slagroom ingekookt tot 300 gram'
        ],
        s: [
          'Deeg:',
          'Alles tot deeg draaien half uur laten rusten en op laken met de hand uitrekken.',
          'Vulling:',
          'Sjalot en knoflook aanfruiten, aardappel er bij en mee fruiten.',
          'In spuitzak doen en op deeg spuiten, deeg bestrijken met gesmolten boter en oprollen'
        ],
        c: 'high'
      },
      { t: 'Aardpeer', i: [], s: 1, c: 'high' }
    ]
  },
  {
    name: 'Echt bestand: in Word afgebroken zinnen in de bereiding worden weer één zin',
    text: `#b 367. Bulgogi diamanthaas
De diamanthaas schoonmaken. Vacumeren met marinade
en 1 nacht marineren. In de oven garen op 54c voor
een half uur. Terug koelen op ijswater.
Wanneer nodig aanbakken en plakken snijden 70 gram per persoon.

#b 2.Aardappel crème
200 gram bintjes
2 deciliter room
5 gram gelatine
aardappels koken, crème fraiche met kruiden trekken, aardappels toevoegen en doorwrijven,
gelatine toevoegen, als koud slagroom doorheen spatelen`,
    expect: [
      {
        t: 'Bulgogi diamanthaas',
        i: [],
        s: [
          'De diamanthaas schoonmaken. Vacumeren met marinade en 1 nacht marineren. In de oven garen op 54c voor een half uur. Terug koelen op ijswater.',
          'Wanneer nodig aanbakken en plakken snijden 70 gram per persoon.'
        ],
        c: 'high'
      },
      {
        t: 'Aardappel crème',
        i: ['200 gram bintjes', '2 deciliter room', '5 gram gelatine'],
        s: [
          'aardappels koken, crème fraiche met kruiden trekken, aardappels toevoegen en doorwrijven, gelatine toevoegen, als koud slagroom doorheen spatelen'
        ]
      }
    ]
  },
  {
    // Echte import 30-11-2026 (Engelse PDF): kopje "Here's what you'll need", aan het eind van de regel afgebroken
    // zinnen, en tips na een lege regel die in de beschrijving horen, niet in de bereiding.
    name: 'Echt bestand: Engelse PDF met afgebroken zinnen en tips onderaan',
    text: `Maple Pecan Pumpkin

Here’s what you’ll need:

1 1/2 Tablespoons maple syrup
2 Tablespoons pecan halves (or a small handful, about 8 pecan halves)
1/2 teaspoon cinnamon (optional but so good)
1/2 teaspoon vanilla extract
1/3 milk ( @fairlife for more protein)
1 double shot espresso

Instructions:
Blend the maple syrup, pecans, cinnamon, and vanilla together in a small blender.
Add in the milk and blend until completely smooth and frothy.
Fill a glass with ice and brew a double shot of espresso over it. (or brew into a
cozy mug with no ice for a warm version)
Pour the milk mixture over the coffee and stir. Add any toppings you want and
enjoy !

As written, this drink is super creamy. Use 1 tablespoon of maple syrup and 1/4
cup of milk for a less creamy option.
Use 1 tablespoon of pecan butter instead of pecan halves if you want !
30-second DIY pecan butter hack: Microwave 3 Tbsp pecans on a plate for 30–45
sec (warms oils). Process in a mini-chopper with 1 tsp coconut oil or melted butter
and a pinch of salt until creamy (about 60–90 sec, scrape once). Use 1 Tbsp for
the latte; stash the rest.`,
    expect: [
      {
        t: 'Maple Pecan Pumpkin',
        i: [
          '1 1/2 Tablespoons maple syrup',
          '2 Tablespoons pecan halves (or a small handful, about 8 pecan halves)',
          '1/2 teaspoon cinnamon (optional but so good)',
          '1/2 teaspoon vanilla extract',
          '1/3 milk ( @fairlife for more protein)',
          '1 double shot espresso'
        ],
        s: [
          'Blend the maple syrup, pecans, cinnamon, and vanilla together in a small blender.',
          'Add in the milk and blend until completely smooth and frothy.',
          'Fill a glass with ice and brew a double shot of espresso over it. (or brew into a cozy mug with no ice for a warm version)',
          'Pour the milk mixture over the coffee and stir. Add any toppings you want and enjoy !'
        ],
        d: 'As written, this drink is super creamy. Use 1 tablespoon of maple syrup and 1/4 cup of milk for a less creamy option. · Use 1 tablespoon of pecan butter instead of pecan halves if you want ! · 30-second DIY pecan butter hack: Microwave 3 Tbsp pecans on a plate for 30–45 sec (warms oils). Process in a mini-chopper with 1 tsp coconut oil or melted butter and a pinch of salt until creamy (about 60–90 sec, scrape once). Use 1 Tbsp for the latte; stash the rest.',
        c: 'high'
      }
    ]
  },
  {
    name: 'Echt bestand: eerste stap zonder punt en zonder werkwoord vooraan is geen ingrediënt',
    text: `#b 41.Gemarineerde zalm met kruiden (per zijde zalm 4/5)
50 gram grof zeezout
30 gram suiker
20 gram watermunt
Werkbank bekleden met folie hierop zijde zalm leggen
Alles fijn draaien in de cutter en op de zalm smeren
Folie dicht vouwen zodat er geen vloeistof uit kan
24 uur onder druk zetten, marinade er af schrapen en zalm spoelen onder de kraan
Goed drogen deppen en onafgedekt laten drogen in koeling.`,
    expect: [
      {
        t: 'Gemarineerde zalm met kruiden',
        y: 'per zijde zalm 4/5',
        i: ['50 gram grof zeezout', '30 gram suiker', '20 gram watermunt'],
        s: 5,
        c: 'high'
      }
    ]
  },
  {
    name: 'Echt bestand: "afmaken met" gevolgd door nog meer ingrediënten is zeker',
    text: `#b 291.Rode wijn jus
4000 gram rode wijn
250 gram prei
5 gram laurier
Groente fijn snijden en alles in koken tot 1000 gram.
Wanneer ingekookt afmaken met
75 gram mirin
10 gram zout`,
    expect: [
      {
        t: 'Rode wijn jus',
        i: ['4000 gram rode wijn', '250 gram prei', '5 gram laurier', '75 gram mirin', '10 gram zout'],
        s: ['Groente fijn snijden en alles in koken tot 1000 gram.', 'Wanneer ingekookt afmaken met:'],
        c: 'high'
      }
    ]
  },
  {
    name: 'Echt bestand: alleen ingrediënten onder "Bereidingswijze" (kopje op de verkeerde plek)',
    text: `#b Albufeira saus
Ingrediënten:
- 2 L kip jus
Bereidingswijze
- 2 L JDV
- 2 fl witte port
- 4 kg ui
- 350 gr boter`,
    expect: [
      {
        t: 'Albufeira saus',
        i: ['2 L kip jus', '2 L JDV', '2 fl witte port', '4 kg ui', '350 gr boter'],
        s: 0,
        c: 'high'
      }
    ]
  },
  {
    name: 'Echt bestand: opbrengst tussen haakjes in de titel',
    text: `#b 12.Cacaosorbetijs (5 potten)
1000 gram water
300 gram suiker
Alles koken en draaien.

#b 13.Rabarber bavaroise (1 recept = 50 kleine ringen)
500 gram rabarber
Rabarber garen en pureren.`,
    expect: [
      { t: 'Cacaosorbetijs', y: '5 potten', i: ['1000 gram water', '300 gram suiker'], s: 1 },
      { t: 'Rabarber bavaroise', y: '1 recept = 50 kleine ringen' }
    ]
  },
  {
    name: 'Echt bestand: ingrediënt per ongeluk als Word-kop',
    text: `# Pecan roomijs
1000 gram melk
200 gram suiker
# 380 gram pecannoten
De suiker karamelliseren, de pecannoten er bij afblussen met melk.`,
    expect: [{ t: 'Pecan roomijs', i: ['1000 gram melk', '200 gram suiker', '380 gram pecannoten'], s: 1, c: 'high' }]
  },
  {
    name: 'Echt bestand: korte stappen zonder punt',
    text: `10.Amandel biscuit
1000 gram ei heel
1375 gram amandel poeder
Bakken op 240C
368.Ananas limoen jus
1000 gram ananas coulis
2,5 gram xantana
Alles opkoken en afbinden met xantana`,
    expect: [
      { t: 'Amandel biscuit', i: ['1000 gram ei heel', '1375 gram amandel poeder'], s: ['Bakken op 240C'], c: 'high' },
      { t: 'Ananas limoen jus', i: ['1000 gram ananas coulis', '2,5 gram xantana'], s: 1, c: 'high' }
    ]
  },
  {
    name: 'Echt bestand: bereiding tussen de ingrediënten (zin met punt)',
    text: `20.Banketbakkers room
1000 gram melk
220 gram suiker
Dit opkoken.
160 gram eidooier
25 gram zetmeel
Mengen met de melk en afroeren.`,
    expect: [
      {
        t: 'Banketbakkers room',
        i: ['1000 gram melk', '220 gram suiker', '160 gram eidooier', '25 gram zetmeel'],
        s: ['Dit opkoken.', 'Mengen met de melk en afroeren.'],
        c: 'high'
      }
    ]
  },
  {
    name: 'Bereiding tussen de ingrediënten zonder punt, met keukenwerkwoord',
    text: `50.Wasabi ijs
250 gram yoghurt
60 gram wasabi
Mengen en koud zetten
400 gram room
Bij elkaar en verwarmen`,
    expect: [
      {
        t: 'Wasabi ijs',
        i: ['250 gram yoghurt', '60 gram wasabi', '400 gram room'],
        s: ['Mengen en koud zetten', 'Bij elkaar en verwarmen'],
        c: 'high'
      }
    ]
  },
  {
    name: 'Bereiding tussen de ingrediënten zonder werkwoord blijft twijfel',
    text: `Parfait
5 stuks eieren
350 gram suiker
Room lobbig, rest bij elkaar
500 gram slagroom`,
    expect: [{ t: 'Parfait', c: 'low' }]
  },
  {
    name: 'Echt bestand: recept van alleen zinnen is zeker',
    text: `279.Ananas konfijt
Batonettes snijden van ananas (1x1x8). Vacümeren met klein beetje geklaarde boter.
Een uur op 95C 100% in de oven, dan uit vacuüm en droog deppen.`,
    expect: [{ t: 'Ananas konfijt', i: [], s: 2, c: 'high' }]
  },
  {
    name: 'Echt bestand: werkwoord achteraan en "Recept is voor"',
    text: `228.Frambozensoep
1200 gram rode wijn
150 gram suiker
18 gram gelatine
Recept is voor 27 glazen (50 gram per glas)
267.Dadelcrème
250 gram dadels zonder pit
250 gram abrikozen coulis
Fijn draaien in de cutter en door een zeef`,
    expect: [
      {
        t: 'Frambozensoep',
        y: '27 glazen (50 gram per glas)',
        i: ['1200 gram rode wijn', '150 gram suiker', '18 gram gelatine'],
        s: 0,
        c: 'high'
      },
      {
        t: 'Dadelcrème',
        i: ['250 gram dadels zonder pit', '250 gram abrikozen coulis'],
        s: ['Fijn draaien in de cutter en door een zeef'],
        c: 'high'
      }
    ]
  },
  {
    name: 'Echt bestand: alleen ingrediënten onder Bereidingswijze horen bij de ingrediënten',
    text: `Albufeira saus
Ingrediënten:
- 2 L kip jus
Bereidingswijze
- 2 L JDV
- 2 fl witte port
- 4 kg ui
- 350 gr boter`,
    expect: [
      {
        t: 'Albufeira saus',
        i: ['2 L kip jus', '2 L JDV', '2 fl witte port', '4 kg ui', '350 gr boter'],
        s: 0,
        c: 'high'
      }
    ]
  },
  {
    name: 'Echt bestand: stap vóór het kopje Werkwijze is geen ingrediënt',
    text: `347.Doorhaalchocolade
2400 gram witte chocolade
1200 gram cacaoboter
Au bain-marie verwarmen tot max 40c
Werkwijze
Doorhaal chocolade er over gieten.`,
    expect: [
      {
        t: 'Doorhaalchocolade',
        i: ['2400 gram witte chocolade', '1200 gram cacaoboter'],
        s: ['Au bain-marie verwarmen tot max 40c', 'Doorhaal chocolade er over gieten.'],
        c: 'high'
      }
    ]
  },
  {
    name: 'Echt bestand: stap die met een product begint ("Suiker koken tot 121c")',
    text: `218.IJzerkruid siroop
50 gram ijzerkruid
250 gram suiker
IJzer kruid en ijsklontjes in de blender.
Suiker koken tot 121c en draaiend er bij gieten`,
    expect: [
      {
        t: 'IJzerkruid siroop',
        i: ['50 gram ijzerkruid', '250 gram suiker'],
        s: ['IJzer kruid en ijsklontjes in de blender.', 'Suiker koken tot 121c en draaiend er bij gieten'],
        c: 'high'
      }
    ]
  },
  {
    name: 'Echt bestand: lange bereidingszin die met een hoeveelheid begint',
    text: `Gember crumble
1000 gram bloem
600 gram zachte boter
100 verse gember in de blender met de suiker doordraaien. Vervolgens alles tot een crumble mixen met de hand`,
    expect: [
      {
        t: 'Gember crumble',
        i: ['1000 gram bloem', '600 gram zachte boter'],
        s: 1,
        c: 'high'
      }
    ]
  },
  {
    name: 'Rommelige omschrijving zonder hoeveelheden blijft twijfel',
    text: `Saus van oma
boter wijn en sjalot, ongeveer een halve liter, lekker bij vis en zo
alles samen even laten pruttelen tot het goed is`,
    expect: [{ t: 'Saus van oma', c: 'medium' }]
  },
  {
    name: '"Afmaken met" gevolgd door ingrediënten is duidelijk',
    text: `Rode wijn jus
2000 gram rode wijn
500 gram kalfsfond
Wanneer ingekookt afmaken met
50 gram boter`,
    expect: [{ t: 'Rode wijn jus', i: ['2000 gram rode wijn', '500 gram kalfsfond', '50 gram boter'], s: 1, c: 'high' }]
  },
  {
    name: 'Tijd is geen hoeveelheid',
    text: `Gekookt ei
4 eieren
6 minuten koken in water.`,
    expect: [{ t: 'Gekookt ei', i: ['4 eieren'], s: 1, c: 'high' }]
  },
  {
    name: 'Vette receptnaam na een recept van alleen zinnen',
    text: `#b 402.Aardpeer
De aardperen goed wassen. In stukken snijden en garen in de oven op 220c.
#b 550.Aardpeer wedges
Aardpeer wassen en in wedges snijden.`,
    expect: [
      { t: 'Aardpeer', i: [], s: 1 },
      { t: 'Aardpeer wedges', i: [], s: 1 }
    ]
  },
  {
    name: 'Vette receptnamen met kopjes: wél losse recepten',
    text: `#b Beurre blanc
Ingrediënten
200 g boter
Bereiding
Monteren.
#b Hollandaise
Ingrediënten
3 eidooiers
Bereiding
Kloppen.`,
    expect: [
      { t: 'Beurre blanc', i: ['200 g boter'], s: 1, c: 'high' },
      { t: 'Hollandaise', i: ['3 eidooiers'], s: 1, c: 'high' }
    ]
  },
  {
    name: 'Zonder kopjes: "Alles ..." zonder punt is een stap, geen ingrediënt',
    text: `Passievrucht coulis
500 gram passievrucht pulp
100 gram suiker
Alles koud mengen`,
    expect: [
      {
        t: 'Passievrucht coulis',
        i: ['500 gram passievrucht pulp', '100 gram suiker'],
        s: ['Alles koud mengen'],
        c: 'high'
      }
    ]
  },
  {
    name: 'Zonder kopjes: lange zin die met een product begint is geen ingrediënt',
    text: `Gemarineerde olijven
1000 gram olijven
50 gram knoflook
Olie kruiden en pepers in robokook draaien. Alles zonder vocht mengen en 1 nacht marineren`,
    expect: [{ t: 'Gemarineerde olijven', i: ['1000 gram olijven', '50 gram knoflook'], s: 1, c: 'high' }]
  },
  {
    name: 'Zonder kopjes: zin die met een product begint is bereiding',
    text: `Beurre noisette
250 g boter
Boter smelten in een pan.
Laat bruin kleuren tot het nootachtig ruikt.`,
    expect: [
      {
        t: 'Beurre noisette',
        i: ['250 g boter'],
        s: ['Boter smelten in een pan.', 'Laat bruin kleuren tot het nootachtig ruikt.']
      }
    ]
  },
  {
    name: 'Hoeveelheden in allerlei vormen',
    text: `Crème anglaise
Ingrediënten
½ liter melk
1/2 vanillestokje
2-3 eidooiers
1,5 dl room
75g suiker
snufje zout
1 bosje munt
3 st. eieren
Bereiding
Verwarm melk met vanille.`,
    expect: [
      {
        t: 'Crème anglaise',
        i: [
          '½ liter melk',
          '1/2 vanillestokje',
          '2-3 eidooiers',
          '1,5 dl room',
          '75g suiker',
          'snufje zout',
          '1 bosje munt',
          '3 st. eieren'
        ],
        s: 1
      }
    ]
  },
  {
    name: 'Tussenkopjes binnen de ingrediënten (componenten)',
    text: `Gebakken coquilles
Ingrediënten
Voor de saus:
200 ml room
1 sjalot
Voor de garnituur:
1 appel
Bereiding
Maak de saus.
Bak de coquilles.`,
    expect: [
      {
        t: 'Gebakken coquilles',
        i: ['Voor de saus:', '200 ml room', '1 sjalot', 'Voor de garnituur:', '1 appel'],
        s: 2
      }
    ]
  },
  {
    name: 'Inleiding vóór de ingrediënten blijft bewaard (voorop in de bereiding)',
    text: `Bouillabaisse
Een klassieke vissoep uit Marseille, rijk aan saffraan.
Ingrediënten
1 kg vis
1 g saffraan
Bereiding
Trek een fumet van de graten.`,
    expect: [
      {
        t: 'Bouillabaisse',
        i: ['1 kg vis', '1 g saffraan'],
        s: ['Een klassieke vissoep uit Marseille, rijk aan saffraan.', 'Trek een fumet van de graten.']
      }
    ]
  },
  {
    name: 'Bereidingstijd en oven als notitie, niet als ingrediënt',
    text: `Tarte tatin
Ingrediënten
6 appels
150 g suiker
Bereidingstijd: 45 minuten
Bereiding
Karamelliseer de suiker.`,
    expect: [
      {
        t: 'Tarte tatin',
        i: ['6 appels', '150 g suiker'],
        s: ['Bereidingstijd: 45 minuten', 'Karamelliseer de suiker.']
      }
    ]
  },
  {
    name: 'Opbrengst tussen haakjes in de titel',
    text: `Mayonaise (voor 4 personen)
Ingrediënten
1 eidooier
250 ml zonnebloemolie
Bereiding
Klop de olie druppelsgewijs erdoor.`,
    expect: [{ t: 'Mayonaise', y: 'voor 4 personen', i: ['1 eidooier', '250 ml zonnebloemolie'], s: 1 }]
  },
  {
    name: 'Opbrengst in het ingrediëntenkopje',
    text: `Gnocchi
Ingrediënten (10 porties)
1 kg aardappel
300 g bloem
Bereiding
Pureer de aardappels.`,
    expect: [{ t: 'Gnocchi', y: '10 porties', i: ['1 kg aardappel', '300 g bloem'], s: 1 }]
  },
  {
    name: 'Titel met nummer of "Recept:"',
    text: `Recept: Kruidenolie
Ingrediënten
100 g bladpeterselie
200 ml zonnebloemolie`,
    expect: [{ t: 'Kruidenolie', i: ['100 g bladpeterselie', '200 ml zonnebloemolie'], s: [] }]
  },
  {
    name: 'Geen bereiding in de bron: niets verzinnen',
    text: `Kruidenolie
100 g bladpeterselie
200 ml zonnebloemolie`,
    expect: [{ t: 'Kruidenolie', i: ['100 g bladpeterselie', '200 ml zonnebloemolie'], s: [] }]
  },
  {
    name: 'Alleen kopje Bereiding, ingrediënten erboven',
    text: `Pesto
50 g basilicum
30 g pijnboompitten
100 ml olijfolie
Bereiding
Maal alles fijn in de vijzel.`,
    expect: [{ t: 'Pesto', i: ['50 g basilicum', '30 g pijnboompitten', '100 ml olijfolie'], s: 1, c: 'high' }]
  },
  {
    name: 'Alleen kopje Ingrediënten, stappen zonder kopje',
    text: `Panna cotta
Ingrediënten
500 ml room
3 blaadjes gelatine
80 g suiker
Week de gelatine in koud water.
Verwarm de room met suiker en los de gelatine erin op.`,
    expect: [{ t: 'Panna cotta', i: ['500 ml room', '3 blaadjes gelatine', '80 g suiker'], s: 2 }]
  },
  {
    name: 'Tabel uit Word (hoeveelheid, eenheid, product gescheiden door tabs)',
    text: `Gazpacho
Ingrediënten
1\tkg\ttomaten
1\tst\tkomkommer
50\tml\tolijfolie
Bereiding
Pureer alles en zeef.`,
    expect: [{ t: 'Gazpacho', i: ['1 kg tomaten', '1 st komkommer', '50 ml olijfolie'], s: 1 }]
  },
  {
    name: 'Bereiding als één lange alinea blijft één stap',
    text: `Risotto
Ingrediënten
300 g risottorijst
1 l bouillon
Bereiding
Fruit de sjalot, voeg de rijst toe en blus af met wijn, voeg dan scheut voor scheut de bouillon toe tot de rijst beetgaar is en monteer met boter en parmezaan.`,
    expect: [{ t: 'Risotto', i: ['300 g risottorijst', '1 l bouillon'], s: 1 }]
  },
  {
    name: 'Tip aan het eind blijft in de bereiding',
    text: `Sabayon
Ingrediënten
4 eidooiers
100 ml marsala
Bereiding
Klop au bain-marie luchtig.
Tip: serveer direct.`,
    expect: [
      { t: 'Sabayon', i: ['4 eidooiers', '100 ml marsala'], s: ['Klop au bain-marie luchtig.', 'Tip: serveer direct.'] }
    ]
  },
  {
    name: 'Twee recepten met kopjes, zonder witregel ertussen',
    text: `Bloemkoolpuree
Ingrediënten
1 bloemkool
100 ml room
Bereiding
Kook en pureer.
Gepofte sjalotten
Ingrediënten
8 sjalotten
Bereiding
Pof 40 minuten op 180 graden.`,
    expect: [
      { t: 'Bloemkoolpuree', i: ['1 bloemkool', '100 ml room'], s: 1 },
      { t: 'Gepofte sjalotten', i: ['8 sjalotten'], s: 1 }
    ]
  },
  {
    name: 'Drie recepten zonder kopjes, gescheiden door witregels',
    text: `Vinaigrette
3 el olijfolie
1 el azijn
Klop alles samen.

Aioli
2 teentjes knoflook
200 ml olijfolie
Wrijf de knoflook fijn en monteer met olie.

Salsa verde
1 bosje peterselie
2 ansjovisfilets
Hak alles fijn.`,
    expect: [
      { t: 'Vinaigrette', i: ['3 el olijfolie', '1 el azijn'], s: 1 },
      { t: 'Aioli', i: ['2 teentjes knoflook', '200 ml olijfolie'], s: 1 },
      { t: 'Salsa verde', i: ['1 bosje peterselie', '2 ansjovisfilets'], s: 1 }
    ]
  },
  {
    name: 'Word-koppen (# ) als receptgrens',
    text: `# Jus de veau
Ingrediënten
2 kg kalfsbotten
Bereiding
Rooster en trek.
# Fond blanc
Ingrediënten
2 kg kippenkarkassen
Bereiding
Trek 4 uur.`,
    expect: [
      { t: 'Jus de veau', i: ['2 kg kalfsbotten'], s: 1 },
      { t: 'Fond blanc', i: ['2 kg kippenkarkassen'], s: 1 }
    ]
  },
  {
    name: 'Recept zonder bereiding gevolgd door een tweede recept (met kopjes)',
    text: `Kruidenzout
Ingrediënten
100 g zeezout
10 g tijm
Citroenolie
Ingrediënten
200 ml olijfolie
1 citroen
Bereiding
Laat 24 uur trekken.`,
    expect: [
      { t: 'Kruidenzout', i: ['100 g zeezout', '10 g tijm'], s: [] },
      { t: 'Citroenolie', i: ['200 ml olijfolie', '1 citroen'], s: 1 }
    ]
  },
  {
    name: 'Receptnaam met ondertitel: eerste regel blijft de naam',
    text: `Beurre blanc
Klassieke Franse botersaus
Ingrediënten
250 g boter
Bereiding
Monteer de boter.`,
    expect: [{ t: 'Beurre blanc', i: ['250 g boter'], s: ['Klassieke Franse botersaus', 'Monteer de boter.'] }]
  },
  {
    name: 'Lege regels en spaties worden opgeruimd',
    text: `   Crème brûlée


Ingrediënten

500 ml   room

5 eidooiers


Bereiding

Gaar au bain-marie op 100 graden.`,
    expect: [{ t: 'Crème brûlée', i: ['500 ml room', '5 eidooiers'], s: 1 }]
  },
  {
    name: 'Kwalitatieve hoeveelheden letterlijk bewaard',
    text: `Gegrilde asperges
Ingrediënten
1 kg witte asperges
scheutje olijfolie
zout en peper naar smaak
eventueel citroenrasp
Bereiding
Grill de asperges.`,
    expect: [
      {
        t: 'Gegrilde asperges',
        i: ['1 kg witte asperges', 'scheutje olijfolie', 'zout en peper naar smaak', 'eventueel citroenrasp'],
        s: 1
      }
    ]
  },
  {
    name: 'Zonder kopjes met inleidende zin',
    text: `Tomatensalade
Een frisse salade voor de zomer.
4 tomaten
1 rode ui
2 el olijfolie
Snijd alles en meng.`,
    expect: [
      {
        t: 'Tomatensalade',
        i: ['4 tomaten', '1 rode ui', '2 el olijfolie'],
        s: ['Een frisse salade voor de zomer.', 'Snijd alles en meng.']
      }
    ]
  },
  {
    name: 'Stappen met hoeveelheden blijven stappen',
    text: `Brioche
Ingrediënten
500 g bloem
6 eieren
Bereiding
1. Kneed 500 g bloem met de eieren tot een soepel deeg.
2. Werk 250 g boter erdoor.`,
    expect: [
      {
        t: 'Brioche',
        i: ['500 g bloem', '6 eieren'],
        s: ['Kneed 500 g bloem met de eieren tot een soepel deeg.', 'Werk 250 g boter erdoor.']
      }
    ]
  },
  {
    name: 'Leeg of alleen een titel: geen recept',
    text: `Mijn receptenmap`,
    expect: []
  },
  {
    name: 'Zonder ingrediënten: lage zekerheid',
    text: `Bereidingswijze voor de chef
Bereiding
Doe alles volgens het boekje.`,
    expect: [{ t: 'Bereidingswijze voor de chef', i: [], s: 1, c: 'low' }]
  },
  {
    name: 'Opbrengst "4 porties" los',
    text: `Rösti
4 porties
Ingrediënten
600 g aardappel
Bereiding
Rasp en bak goudbruin.`,
    expect: [{ t: 'Rösti', y: '4 porties', i: ['600 g aardappel'], s: 1 }]
  },
  {
    name: 'Ingrediënt met eenheid zonder spatie en met punt-afkorting',
    text: `Dashi
Ingrediënten
1l water
20gr kombu
15 gr. katsuobushi
Bereiding
Trek de kombu op 60 graden.`,
    expect: [{ t: 'Dashi', i: ['1l water', '20gr kombu', '15 gr. katsuobushi'], s: 1 }]
  },
  {
    name: 'Kopje "Wat heb je nodig?" en "Zo maak je het"',
    text: `Pannenkoeken
Wat heb je nodig?
250 g bloem
500 ml melk
Zo maak je het
Klop een glad beslag.`,
    expect: [{ t: 'Pannenkoeken', i: ['250 g bloem', '500 ml melk'], s: 1, c: 'high' }]
  },
  {
    name: 'Hoeveelheid áchter het product (chefnotatie), zonder kopjes',
    text: `Beurre blanc
Sjalot 2 st
Witte wijn 1 dl
Boter 250 gr
Monteer de boter in de reductie.`,
    expect: [{ t: 'Beurre blanc', i: ['Sjalot 2 st', 'Witte wijn 1 dl', 'Boter 250 gr'], s: 1 }]
  },
  {
    name: 'Hoeveelheid na dubbele punt of puntjes',
    text: `Fond brun
Ingrediënten
Kalfsbotten: 3 kg
Ui ........ 2 st
Tomatenpuree - 50 g
Bereiding
Rooster de botten.`,
    expect: [{ t: 'Fond brun', i: ['Kalfsbotten: 3 kg', 'Ui ........ 2 st', 'Tomatenpuree - 50 g'], s: 1 }]
  },
  {
    name: '"Ingrediënten voor 4 personen" als kopje met opbrengst',
    text: `Tiramisu
Ingrediënten voor 4 personen
250 g mascarpone
3 eieren
Bereiding
Klop de dooiers met suiker.`,
    expect: [{ t: 'Tiramisu', y: 'voor 4 personen', i: ['250 g mascarpone', '3 eieren'], s: 1 }]
  },
  {
    name: '"Bereiding:" met tekst op dezelfde regel',
    text: `Vinaigrette
Ingrediënten:
3 el olie
1 el azijn
Bereiding: Klop alles samen met een snuf zout.`,
    expect: [{ t: 'Vinaigrette', i: ['3 el olie', '1 el azijn'], s: ['Klop alles samen met een snuf zout.'] }]
  },
  {
    name: 'INGREDIENTEN zonder trema en "Personen: 4"',
    text: `Soufflé
Personen: 4
INGREDIENTEN
4 eiwitten
50 g suiker
BEREIDING
Klop de eiwitten stijf.`,
    expect: [{ t: 'Soufflé', y: '4', i: ['4 eiwitten', '50 g suiker'], s: 1 }]
  },
  {
    name: 'Steekwoord-stappen zonder punt (onder kopje Bereiding)',
    text: `Beurre blanc
Ingrediënten
2 sjalotten
250 g boter
Bereiding
Sjalot zweten
Blussen met wijn
Inkoken
Boter monteren`,
    expect: [
      {
        t: 'Beurre blanc',
        i: ['2 sjalotten', '250 g boter'],
        s: ['Sjalot zweten', 'Blussen met wijn', 'Inkoken', 'Boter monteren']
      }
    ]
  },
  {
    name: 'Stappen met opsommingstekens',
    text: `Coulis
Ingrediënten
300 g frambozen
50 g suiker
Bereiding
- Kook de frambozen met suiker.
- Pureer en zeef.`,
    expect: [
      { t: 'Coulis', i: ['300 g frambozen', '50 g suiker'], s: ['Kook de frambozen met suiker.', 'Pureer en zeef.'] }
    ]
  },
  {
    name: 'Ingrediënten "2x" en "2 x 100 g"',
    text: `Tournedos
Ingrediënten
2x tournedos van 180 g
2 x 100 g eendenlever
Bereiding
Bak de tournedos rosé.`,
    expect: [{ t: 'Tournedos', i: ['2x tournedos van 180 g', '2 x 100 g eendenlever'], s: 1 }]
  },
  {
    name: 'Twee recepten zonder kopjes, eerste zonder bereiding mag niet samenvloeien met tweede',
    text: `Gremolata
1 citroen, rasp
1 teentje knoflook
1 bosje peterselie
Hak alles fijn.

Ossobuco
4 plakken kalfsschenkel
2 dl witte wijn
Stoof 2 uur zacht.`,
    expect: [
      { t: 'Gremolata', i: ['1 citroen, rasp', '1 teentje knoflook', '1 bosje peterselie'], s: 1 },
      { t: 'Ossobuco', i: ['4 plakken kalfsschenkel', '2 dl witte wijn'], s: 1 }
    ]
  },
  {
    // Opbrengst in het Engels op de tweede regel (feedback 2026-11-08): geen ingrediënt maar de opbrengst.
    name: 'opbrengst "for 10 covers"',
    text: `Hollandaise
for 10 covers
6 egg yolks
500 g clarified butter
Whisk the yolks over a bain-marie and mount with the butter.`,
    expect: [{ t: 'Hollandaise', y: 'for 10 covers', i: ['6 egg yolks', '500 g clarified butter'], s: 1 }]
  },
  {
    name: 'opbrengst "Serves 4" en "für 6 Personen"',
    text: `Pommes purée
Serves 4
1 kg potatoes
200 g butter
Boil and mash the potatoes.

Kartoffelsalat
für 6 Personen
1 kg Kartoffeln
Kochen und schneiden.`,
    expect: [
      { t: 'Pommes purée', y: '4', i: ['1 kg potatoes', '200 g butter'], s: 1 },
      { t: 'Kartoffelsalat', y: 'für 6 Personen', i: ['1 kg Kartoffeln'], s: 1 }
    ]
  },
  {
    name: 'Receptblad met kolommen % en gram (Excel): sjabloonregels, totaal en bereiding',
    text: `vanille roomijs 32 brix % gram
melk 60 2400
room 20 800
suiker 15 600
dextrose 5 200
0 0
0 0
totaal 100 4000
alles mixen, 85 graden pasteuriseren
een nacht laten rijpen`,
    expect: [
      {
        t: 'vanille roomijs',
        d: '32 brix',
        y: '4000 g',
        i: ['2400 g melk (60%)', '800 g room (20%)', '600 g suiker (15%)', '200 g dextrose (5%)'],
        s: 2,
        c: 'high'
      }
    ]
  },
  {
    name: 'Receptblad: productnummer in de naam en een regel zonder hoeveelheid',
    text: `chocolade ijs % gram
melk 70 700
chocolade 811 20 200
suiker 10 100
vanille 0
totaal 100 1000`,
    expect: [
      {
        t: 'chocolade ijs',
        y: '1000 g',
        i: ['700 g melk (70%)', '200 g chocolade 811 (20%)', '100 g suiker (10%)', 'vanille'],
        c: 'high'
      }
    ]
  },
  {
    name: 'Receptblad: grammen passen niet bij de percentages, dan twijfelt de lezer',
    text: `sorbet % gram
water 50 500
suiker 30 900
puree 20 200
totaal 100 1000`,
    expect: [{ t: 'sorbet', y: '1000 g', c: 'medium' }]
  },
  {
    name: 'Twee receptbladen naast elkaar',
    text: `mango sorbet % gram citroen sorbet % gram
mango 60 600 citroensap 30 300
suiker 40 400 suiker 70 700
totaal 100 1000 totaal 100 1000`,
    expect: [
      { t: 'mango sorbet', y: '1000 g', i: ['600 g mango (60%)', '400 g suiker (40%)'] },
      { t: 'citroen sorbet', y: '1000 g', i: ['300 g citroensap (30%)', '700 g suiker (70%)'] }
    ]
  },
  {
    name: 'Receptbladen: kop zonder %, recept zonder naam, los sjabloon en een blad zonder hoeveelheden',
    text: `citroen ijs % gram
basis ijsmix 90 900
citroenpasta 10 100
totaal 1000
lemon merengue gram
basis ijsmix 90 900
lemon pasta 10 100
totaal 1000
limoenrasp niet vergeten

% gram
melk 60 600
honing 40 400
totaal 1000
goede honing gebruiken

% gram
50
16,5

% gram
totaal

carrot cake ijs % gram
monchou 0
wortel variegato 0
totaal 4000`,
    expect: [
      { t: 'citroen ijs', y: '1000 g', c: 'high' },
      { t: 'lemon merengue', y: '1000 g', s: ['limoenrasp niet vergeten'], c: 'high' },
      { t: 'Onbenoemd recept', y: '1000 g', i: ['600 g melk (60%)', '400 g honing (40%)'], c: 'medium' },
      { t: 'carrot cake ijs', i: ['monchou', 'wortel variegato'], c: 'medium' }
    ]
  },
  {
    name: 'Receptblad: aantekeningen die op ingrediënten lijken maken het blad niet onzeker',
    text: `champagne sorbet % gram
champagne 25 250
water 75 750
totaal 1000
gelato hot 50
100 suiker
400 vlierbloesem ipv`,
    expect: [{ t: 'champagne sorbet', y: '1000 g', s: 3, c: 'high' }]
  },
  {
    name: 'Tabel zonder kop met een lege rij erin en een rij met maar één getal',
    text: `basis sorbet % gram
water 50 500
suiker 50 500
totaal 1000

karamel
glucose 2000 4000
suiker 6000 12000

boter 1200 2400
totaal 9200 18400
180 graden

bessensaus
bes 3000 6000
inuline 300
suiker 1750 3500
totaal 5050 9800`,
    expect: [
      { t: 'basis sorbet', c: 'high' },
      {
        t: 'karamel',
        y: '9200 g',
        i: ['2000 g glucose', '6000 g suiker', '1200 g boter'],
        s: ['180 graden'],
        c: 'high'
      },
      { t: 'bessensaus', i: ['bes 3000 6000', 'inuline 300', 'suiker 1750 3500'], c: 'medium' }
    ]
  },
  {
    name: 'Tabel zonder kop in de aantekeningen: twee hoeveelheden van hetzelfde recept',
    text: `basis sorbet % gram
water 50 500
suiker 50 500
totaal 100 1000
goed mixen

frambozensaus
framboos 600 1200
suiker 400 800
totaal 1000 2000
inkoken tot 65 brix`,
    expect: [
      { t: 'basis sorbet', y: '1000 g', s: ['goed mixen'], c: 'high' },
      {
        t: 'frambozensaus',
        d: 'Tweede kolom: hetzelfde recept voor 2000 g',
        y: '1000 g',
        i: ['600 g framboos', '400 g suiker'],
        s: ['inkoken tot 65 brix'],
        c: 'high'
      }
    ]
  },
  // ---- Excel van een ijszaak (2026-12-08), nagemaakt: alleen tabellen zonder kop, direct onder elkaar ----
  {
    name: 'Blad zonder koppen: recepten met twee kolommen direct onder elkaar, zonder lege regel',
    text: `bessen variegato
bessenpuree 4000 8000
suiker 2000 4000
pectine 50 100
totaal 6050 12100
inkoken tot 65 brix
citroen variegato
citroensap 1000 2000
suiker 800 1600
totaal 1800 3600
koud wegzetten`,
    expect: [
      {
        t: 'bessen variegato',
        d: 'Tweede kolom: hetzelfde recept voor 12100 g',
        y: '6050 g',
        i: ['4000 g bessenpuree', '2000 g suiker', '50 g pectine'],
        s: ['inkoken tot 65 brix'],
        c: 'high'
      },
      {
        t: 'citroen variegato',
        d: 'Tweede kolom: hetzelfde recept voor 3600 g',
        y: '1800 g',
        i: ['1000 g citroensap', '800 g suiker'],
        s: ['koud wegzetten'],
        c: 'high'
      }
    ]
  },
  // ---- Dagrapport 06-12-2026 ----
  {
    name: 'Twee gramkolommen zonder %-teken: geen percentage, tweede kolom in de beschrijving',
    text: `citroen sorbet gram gram
water 120 240
suiker 600 1200
citroensap 500 1000
totaal 1220 2440`,
    expect: [
      {
        t: 'citroen sorbet',
        d: 'Tweede hoeveelheid: 240 g water, 1200 g suiker, 1000 g citroensap; totaal 2440 g',
        y: '1220 g',
        i: ['120 g water', '600 g suiker', '500 g citroensap'],
        c: 'medium'
      }
    ]
  },
  {
    name: 'Twee kolommen met liters in de kop: eerste kolom vooraan, 10 liter in de beschrijving, geen "totaal"',
    text: `aardbeien sorbet 5 liter 10 liter
aardbei coulis 3000 6000
suiker 1500 3000
glucose 750 1500
totaal 5250 10500`,
    expect: [
      {
        t: 'aardbeien sorbet',
        d: 'Eerste hoeveelheid: 5 liter · Tweede hoeveelheid (10 liter): 6000 g aardbei coulis, 3000 g suiker, 1500 g glucose; totaal 10500 g',
        y: '5250 g',
        i: ['3000 g aardbei coulis', '1500 g suiker', '750 g glucose'],
        c: 'medium'
      }
    ]
  },
  {
    name: '%-gram-blad dat klopt blijft zeker',
    text: `kaneel ijs % gram
melk 60 600
room 20 200
suiker 10 100
totaal 100 1000`,
    expect: [
      { t: 'kaneel ijs', y: '1000 g', i: ['600 g melk (60%)', '200 g room (20%)', '100 g suiker (10%)'], c: 'high' }
    ]
  },
  {
    name: '%-gram-blad: percentages samen boven 100, dan twijfelt de lezer (getallen blijven staan)',
    text: `kaneel ijs % gram
melk 60 600
room 20 200
suiker 30 300
totaal 100 1000`,
    expect: [
      { t: 'kaneel ijs', y: '1000 g', i: ['600 g melk (60%)', '200 g room (20%)', '300 g suiker (30%)'], c: 'medium' }
    ]
  },
  {
    name: 'Regel "totaal" die tussen de ingrediënten blijft staan: niet zeker',
    text: `Kaneelsiroop
Ingrediënten
100 g suiker
200 g water
totaal 300
Bereiding
Samen koken.`,
    expect: [{ t: 'Kaneelsiroop', c: 'medium' }]
  },
  {
    name: '%-gram-blad: twee ingrediënten op één regel worden twee ingrediënten',
    text: `kaneel ijs % gram
melk 60 600
emulgator 0,2 2
inuline 3 30 kaneel 2,5 25
totaal 100 1000`,
    expect: [
      {
        t: 'kaneel ijs',
        y: '1000 g',
        i: ['600 g melk (60%)', '2 g emulgator (0,2%)', '30 g inuline (3%)', '25 g kaneel (2,5%)']
      }
    ]
  },
  {
    name: '%-gram-blad: tweede ingrediënt op de regel past niet bij de tabel, dan twijfel (maar wel apart)',
    text: `kaneel ijs % gram
melk 60 600
emulgator 0,2 2
inuline 3 30 kaneel 2,5 90
totaal 100 1000`,
    expect: [
      {
        t: 'kaneel ijs',
        i: ['600 g melk (60%)', '2 g emulgator (0,2%)', '30 g inuline (3%)', '90 g kaneel (2,5%)'],
        c: 'medium'
      }
    ]
  }
];

let failed = 0;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// ---- Tekst in ChatGPT-opmaak (2026-11-11): een klant zette PDF's eerst met ChatGPT om naar tekst ----
cases.push(
  {
    name: 'Markdown-koppen, (Source: …) en een scheidingslijn',
    text: `# Schweinegulasch (Pork Goulash)
(Source: Familienkochbuch – Seite 12)

# Ingredients
- 500 g pork
- 2 onions
- Paprika powder
- Salt & pepper

# Method
1. Brown meat and onions.
2. Add paprika and tomato paste.
3. Add broth and simmer until tender.

---

# Bündner Gerstensuppe (Swiss Barley Soup)
(Source: Omas Kochbuch)

# Ingredients
- 100 g barley
- 1 carrot
- 1 L broth

# Method
1. Sauté bacon and vegetables.
2. Simmer for 1 hour.`,
    expect: [
      {
        t: 'Schweinegulasch (Pork Goulash)',
        d: 'Source: Familienkochbuch – Seite 12',
        i: ['500 g pork', '2 onions', 'Paprika powder', 'Salt & pepper'],
        s: ['Brown meat and onions.', 'Add paprika and tomato paste.', 'Add broth and simmer until tender.'],
        c: 'high'
      },
      {
        t: 'Bündner Gerstensuppe (Swiss Barley Soup)',
        d: 'Source: Omas Kochbuch',
        i: ['100 g barley', '1 carrot', '1 L broth'],
        s: 2,
        c: 'high'
      }
    ]
  },
  {
    name: 'Vetgedrukte kopjes en alle ingrediënten op één regel (hoeveelheid vooraan)',
    text: `## Treacle Tart
**Ingredients**
1kg pastry 1kg flour 500g butter 2kg bread 7kg golden syrup

**Method**
Line tart foil with pastry. Blind bake 15 minutes. Fill tarts. Bake 30 minutes.`,
    expect: [
      {
        t: 'Treacle Tart',
        i: ['1kg pastry', '1kg flour', '500g butter', '2kg bread', '7kg golden syrup'],
        s: 1,
        c: 'high'
      }
    ]
  },
  {
    name: 'Opbrengst vetgedrukt en "Product – hoeveelheid" aan één stuk',
    text: `## Thai Green Chicken Curry
**Yield:** 40 portions
**Ingredients:**
Coconut cream – 400 ml Green curry paste – 200 g Chicken breast – 2.5 kg Red pepper – 1
**Method:**
1. Fry curry paste in oil until fragrant.
2. Add coconut cream and simmer.`,
    expect: [
      {
        t: 'Thai Green Chicken Curry',
        y: '40 portions',
        i: ['Coconut cream – 400 ml', 'Green curry paste – 200 g', 'Chicken breast – 2.5 kg', 'Red pepper – 1'],
        s: 2,
        c: 'high'
      }
    ]
  },
  {
    name: '"Product – hoeveelheid" aan één stuk, laatste hoeveelheid met eenheid',
    text: `## Hazel Bars
**Ingredients**
Butter – 120 g Dark brown sugar – 130 g Golden syrup – 5 tbsp Oats – 300 g Blueberries – 90 g
**Method**
Melt butter with sugar and syrup. Stir in oats and berries. Bake 20 minutes.`,
    expect: [
      {
        t: 'Hazel Bars',
        i: [
          'Butter – 120 g',
          'Dark brown sugar – 130 g',
          'Golden syrup – 5 tbsp',
          'Oats – 300 g',
          'Blueberries – 90 g'
        ],
        s: 1,
        c: 'high'
      }
    ]
  },
  {
    name: '"Product – hoeveelheid" met een opmerking tussen haakjes',
    text: `## Trout Spread
# Ingredients
Smoked trout – 1.5 kg Quark – 700 g (notes: maybe 600 g) Lemon juice – 400 ml Pepper – 5 g
# Method
Blend everything smooth. Season.`,
    expect: [
      {
        t: 'Trout Spread',
        i: ['Smoked trout – 1.5 kg', 'Quark – 700 g (notes: maybe 600 g)', 'Lemon juice – 400 ml', 'Pepper – 5 g'],
        s: 1,
        c: 'high'
      }
    ]
  },
  {
    name: 'Geen splitsing als een stuk twee streepjes zou krijgen',
    text: `## Tomato Base
# Ingredients
Tomatoes – 2 kg Blik tomaten – 1 Basil – 1 bos
# Method
Cook down slowly.`,
    expect: [
      {
        t: 'Tomato Base',
        i: ['Tomatoes – 2 kg Blik tomaten – 1 Basil – 1 bos'],
        s: 1
      }
    ]
  },
  {
    name: 'Kop van niveau 4, cursieve bronregel en "(No method provided.)"',
    text: `### Sellerie in Holländischer Soße
*(Source: Familienkochbuch – Gemüse)*
#### Ingredients
* Celery root
* Hollandaise sauce
* Salt
#### Method
(No method provided.)`,
    expect: [
      {
        t: 'Sellerie in Holländischer Soße',
        d: 'Source: Familienkochbuch – Gemüse · No method provided.',
        i: ['Celery root', 'Hollandaise sauce', 'Salt'],
        s: [],
        c: 'high'
      }
    ]
  },
  {
    name: 'Kladje met streepjes, en streepjes tussen ingrediënten op één regel',
    text: `Antiboise
- 130 olie
-500g sjalot
- 30g bieslook
-500gr tomaat - 500gr venkel - 2 uien`,
    expect: [
      {
        t: 'Antiboise',
        i: ['130 olie', '500g sjalot', '30g bieslook', '500gr tomaat', '500gr venkel', '2 uien'],
        s: []
      }
    ]
  },
  {
    name: 'Gewone regels met getallen worden niet gesplitst',
    text: `Kersenrijst
Ingrediënten
1 jar sour cherries (300 g)
Juice of ½ lemon
2 tbsp olive oil 1 garlic clove
250 g butter, softened 2 eggs
1 pack fish fingers (8–12 pieces)
Bereiding
Kook de rijst 20 minuten en serveer met 2 eetlepels boter.`,
    expect: [
      {
        t: 'Kersenrijst',
        i: [
          '1 jar sour cherries (300 g)',
          'Juice of ½ lemon',
          '2 tbsp olive oil 1 garlic clove',
          '250 g butter, softened 2 eggs',
          '1 pack fish fingers (8–12 pieces)'
        ],
        s: 1
      }
    ]
  }
);

for (const c of cases) {
  const got = JSON.parse(JSON.stringify(splitRecipeText(c.text)));
  const problems = [];
  if (got.length !== c.expect.length) problems.push(`aantal recepten ${got.length}, verwacht ${c.expect.length}`);
  c.expect.forEach((e, n) => {
    const r = got[n];
    if (!r) return;
    if (e.t !== undefined && r.title !== e.t) problems.push(`#${n + 1} titel "${r.title}", verwacht "${e.t}"`);
    if (e.d !== undefined && (r.description || '') !== e.d)
      problems.push(`#${n + 1} beschrijving "${r.description || ''}", verwacht "${e.d}"`);
    if (e.y !== undefined && r.yield !== e.y) problems.push(`#${n + 1} opbrengst "${r.yield}", verwacht "${e.y}"`);
    if (e.i !== undefined && !eq(r.ingredients, e.i))
      problems.push(`#${n + 1} ingrediënten ${JSON.stringify(r.ingredients)}`);
    if (typeof e.s === 'number' && r.steps.length !== e.s)
      problems.push(`#${n + 1} ${r.steps.length} stappen, verwacht ${e.s}: ${JSON.stringify(r.steps)}`);
    if (Array.isArray(e.s) && !eq(r.steps, e.s)) problems.push(`#${n + 1} bereiding ${JSON.stringify(r.steps)}`);
    if (e.c !== undefined && r.readerConfidence !== e.c)
      problems.push(`#${n + 1} zekerheid ${r.readerConfidence}, verwacht ${e.c}`);
  });
  if (problems.length) {
    failed++;
    console.log(`✗ ${c.name}\n   ${problems.join('\n   ')}`);
  } else console.log(`✓ ${c.name}`);
}

// ---- Automatische tikfout-correcties (readerAutoFix) ----
// from = tekst zoals in de bron, to = verwacht na correctie, bron = rest van het document (voor regel 3).
const fixCases = [
  { name: 'Letter o in temperatuur', from: 'Bakken op 14oc met de klep open.', to: 'Bakken op 140c met de klep open.' },
  { name: 'Letter o in hoeveelheid', from: '1oo gram suiker', to: '100 gram suiker' },
  { name: 'Vergeten spatie na eenheid', from: '600 gramkippenfond', to: '600 gram kippenfond' },
  { name: 'Kilogram blijft kilogram', from: '2 kilogram aardappel', to: '2 kilogram aardappel' },
  {
    name: 'Eén letter fout, juiste woord komt vaak voor',
    from: 'Gepekeld buikspel zonder zwoerd',
    to: 'Gepekeld buikspek zonder zwoerd',
    bron: 'buikspek buikspek buikspek'
  },
  {
    name: 'Woord dat zelf vaker voorkomt blijft staan',
    from: 'proespuma en rapsodie',
    to: 'proespuma en rapsodie',
    bron: 'proespuma proespuma rapsodie rapsodie'
  },
  { name: 'Kort woord wordt nooit verbeterd', from: 'laten vallen', to: 'laten vallen', bron: 'vullen vullen vullen' },
  { name: 'Gewone getallen blijven staan', from: '2 ons boter, 10 stuks ei', to: '2 ons boter, 10 stuks ei' }
];
fixCases.push(
  {
    name: 'Werkwoord in de bereiding blijft staan',
    step: true,
    from: 'Deeg uitrekken en vocht opvangen',
    to: 'Deeg uitrekken en vocht opvangen',
    bron: 'uitlekken uitlekken uitlekken ophangen ophangen ophangen'
  },
  { name: 'Getal in de bereiding wordt wel verbeterd', step: true, from: 'Bakken op 18oc', to: 'Bakken op 180c' },
  // De woordenlijst komt in import.js alleen uit namen en ingrediënten; hier de bron zoals die daar zou zijn.
  { name: 'Productnaam blijft staan (elastic)', from: '10 gram elastic', to: '10 gram elastic', bron: '' },
  {
    name: 'Bekende spelfout: vinaigraitte',
    from: 'Mosterd Vinaigraitte 1 liter',
    to: 'Mosterd Vinaigrette 1 liter',
    bron: ''
  },
  {
    name: 'Bekende spelfout in de bereiding',
    step: true,
    from: 'In de mouse spuiten',
    to: 'In de mousse spuiten',
    bron: ''
  },
  {
    name: 'Langer woord met spelfout erin blijft staan',
    from: '10 gram mousefilter',
    to: '10 gram mousefilter',
    bron: ''
  },
  {
    name: 'Accent wordt nooit weggehaald',
    from: '100 gram crème fraîche',
    to: '100 gram crème fraîche',
    bron: 'fraiche fraiche fraiche'
  },
  {
    name: 'Spellingvariant blijft staan',
    from: '5 gram albumine',
    to: '5 gram albumine',
    bron: 'albumina albumina albumina'
  },
  { name: 'Accent toevoegen mag', from: 'Genoise', to: 'Génoise', bron: 'génoise génoise génoise' },
  {
    name: 'Werkwoord in een ingrediëntregel blijft staan',
    from: 'Roodlof plukken',
    to: 'Roodlof plukken',
    bron: 'plakken plakken plakken'
  }
);
const { readerAutoFix, readerVocabulary } = ctx;
for (const c of fixCases) {
  const vocab = readerVocabulary(`${c.bron || ''} ${c.from}`, []);
  const fixed = readerAutoFix(
    { title: 'x', yield: '', ingredients: c.step ? [] : [c.from], steps: c.step ? [c.from] : [] },
    vocab
  );
  const got = c.step ? fixed.steps[0] : fixed.ingredients[0];
  if (got !== c.to) {
    failed++;
    console.log(`✗ ${c.name}\n   kreeg "${got}", verwacht "${c.to}"`);
  } else console.log(`✓ ${c.name}`);
}
// ---- Nummer vóór de receptnaam (stripTitleNumber, ook voor "Receptnamen opschonen") ----
const titleCases = [
  ['10.Asperges koken', 'Asperges koken'],
  ['131. Witlof sous vide', 'Witlof sous vide'],
  ['7) Beurre blanc', 'Beurre blanc'],
  ['12 - Rode wijn jus', 'Rode wijn jus'],
  ['465Gado gado saus', 'Gado gado saus'],
  ['91Spätzle', 'Spätzle'],
  ['7Up granité', '7Up granité'],
  ['12-uurs varkensbuik', '12-uurs varkensbuik'],
  ['3 kruiden olie', '3 kruiden olie'],
  ['1.5 kg brood', '1.5 kg brood'],
  ['Beurre blanc', 'Beurre blanc']
];
for (const [from, to] of titleCases) {
  const got = ctx.stripTitleNumber(from);
  if (got !== to) {
    failed++;
    console.log(`✗ Receptnaam "${from}"\n   kreeg "${got}", verwacht "${to}"`);
  } else console.log(`✓ Receptnaam "${from}"`);
}
// ---- Rommelige ingrediëntregels (readerLineChecks): voorstel per regel, er verandert niets vanzelf ----
const lineCases = [
  ['…. gram wasabi poeder', 'replace', 'wasabi poeder'],
  ['5limoenblad', 'replace', '5 limoenblad'],
  ['gramslagroom', 'replace', 'gram slagroom'],
  ['200 gramwater', 'replace', '200 gram water'],
  ['+ beetje boter', 'replace', 'beetje boter'],
  ['x citroenrasp', 'replace', 'citroenrasp'],
  ['Of 100 grams of butter =', 'remove', ''],
  ['a', 'remove', ''],
  ['suiker met beetje water verwarmen tot', 'step', 'suiker met beetje water verwarmen tot'],
  ['100gr suiker', null],
  ['250 gram boter', null],
  ['2 ei', null],
  ['ui', null],
  ['Voor de saus:', null],
  ['500 ml melk, lauw', null],
  ['3 kroppen kropsla', null],
  ['5 rawit peper (5 minuten mee laten trekken in het vocht)', null],
  ['…gram kipkarkassen', 'replace', 'kipkarkassen']
];
for (const [from, action, to] of lineCases) {
  const got = ctx.readerLineChecks([from])[0] || null;
  const ok = action === null ? !got : got && got.action === action && got.to === to;
  if (!ok) {
    failed++;
    console.log(
      `✗ Regel "${from}"\n   kreeg ${JSON.stringify(got)}, verwacht ${action ? `${action} "${to}"` : 'niets'}`
    );
  } else console.log(`✓ Regel "${from}"`);
}
// ---- Knippen van lange teksten voor de AI (looksLikeRecipeHeading): nooit midden in een recept ----
const headingCases = [
  ['# Schweinegulasch', '', true],
  ['#### Pralinen', '', true],
  ['# Ingredients', '', false],
  ['## Method', '', false],
  ['**Ingredients**', '', false],
  ['### Yield: 40 portions', '', false],
  ['Beurre blanc', 'Ingrediënten', true]
];
for (const [line, next, want] of headingCases) {
  const got = ctx.looksLikeRecipeHeading(line, next);
  if (got !== want) {
    failed++;
    console.log(`✗ Knippen bij "${line}"\n   kreeg ${got}, verwacht ${want}`);
  } else console.log(`✓ Knippen bij "${line}"`);
}
// ---- Al gelezen recept opschonen (tidyRecipeLines): AI-resultaten en bestaande recepten ----
const tidyCases = [
  {
    name: 'Allergeencodes achter ingrediënten gaan bij importeren naar de beschrijving',
    options: { allergenCodes: true },
    from: {
      ingredients: ['Teig:', '500 g Eier C', '250 g Butter G', '300 g Mehl A', '100 g Zucker', '1 dl Weißwein O, A'],
      steps: ['Alles mit Zucker verrühren.']
    },
    to: {
      ingredients: ['Teig:', '500 g Eier', '250 g Butter', '300 g Mehl', '100 g Zucker', '1 dl Weißwein'],
      steps: ['Alles mit Zucker verrühren.'],
      description: 'Allergene laut Rezept: A Gluten, C Ei, G Milch, O Sulfite'
    },
    changed: 4
  },
  {
    name: 'Bestaand recept houdt zijn allergeencodes',
    from: { ingredients: ['500 g Eier C', '250 g Butter G'], steps: [] },
    to: { ingredients: ['500 g Eier C', '250 g Butter G'], steps: [], description: '' },
    changed: 0
  },
  {
    name: 'Eén letter achteraan is nog geen allergeencode; vitamine C blijft',
    options: { allergenCodes: true },
    from: { ingredients: ['1 tablet Vitamine C', '2 g Vitamine E', '200 g suiker'], steps: [] },
    to: { ingredients: ['1 tablet Vitamine C', '2 g Vitamine E', '200 g suiker'], steps: [], description: '' },
    changed: 0
  },
  {
    name: 'Stapnummers vooraan gaan weg, getallen in de stap blijven',
    from: { ingredients: ['200 g suiker'], steps: ['4. Deeg vormen', '(5) Bakken op 180 graden', '2 eieren erdoor'] },
    to: {
      ingredients: ['200 g suiker'],
      steps: ['Deeg vormen', 'Bakken op 180 graden', '2 eieren erdoor'],
      description: ''
    },
    changed: 2
  },
  {
    name: 'Kopjes, bronregel en "geen bereiding" uit een ChatGPT-recept',
    from: {
      ingredients: ['(Source: Backbuch – Kuchen)', '# Ingredients', 'Sponge base', 'Canned peaches', '# Method'],
      steps: ['# Method', 'Arrange peaches on sponge.', '(No method provided.)']
    },
    to: {
      ingredients: ['Sponge base', 'Canned peaches'],
      steps: ['Arrange peaches on sponge.'],
      description: 'Source: Backbuch – Kuchen · No method provided.'
    },
    changed: 5
  },
  {
    name: 'Ingrediënten aan één stuk, onderdeelkop en vetgedrukte tekst',
    from: {
      ingredients: [
        '# Posset',
        '400ml coconut cream 200g green curry paste 2.5kg chicken breast',
        '500g mixed peel 500g almonds Zest of 10 oranges 1.5L brandy',
        '**Salt**'
      ],
      steps: ['Fry curry paste in oil.'],
      description: 'Oma'
    },
    to: {
      ingredients: [
        'Posset:',
        '400ml coconut cream',
        '200g green curry paste',
        '2.5kg chicken breast',
        '500g mixed peel',
        '500g almonds Zest of 10 oranges',
        '1.5L brandy',
        'Salt'
      ],
      steps: ['Fry curry paste in oil.'],
      description: 'Oma'
    },
    changed: 4
  },
  {
    name: 'Opsommingsstreepjes van een kladje (AI nam "-130 olie" over)',
    from: {
      ingredients: [
        '-130 olie',
        '- 500g sjalot',
        '–30g bieslook',
        '• 2 eieren',
        '-500gr tomaat - 500gr venkel - 2 uien'
      ],
      steps: ['- Alles snijden.', '-Mengen en 10 minuten laten staan.']
    },
    to: {
      ingredients: ['130 olie', '500g sjalot', '30g bieslook', '2 eieren', '500gr tomaat', '500gr venkel', '2 uien'],
      steps: ['Alles snijden.', 'Mengen en 10 minuten laten staan.'],
      description: ''
    },
    changed: 7
  },
  {
    name: 'Hoeveelheid achteraan gaat naar voren (omrekenen werkt dan)',
    from: {
      ingredients: [
        'Boter zacht 250 gm',
        'Suiker 250 gm',
        'eiwit 6 stuks',
        'Bloem 225 gm',
        '1 eetlepel 5 spice poeder',
        'Water: 200 ml',
        'Eieren 3-4',
        'Granny Smith appel 600 gm'
      ],
      steps: []
    },
    to: {
      ingredients: [
        '250 gm boter zacht',
        '250 gm suiker',
        '6 stuks eiwit',
        '225 gm bloem',
        '1 eetlepel 5 spice poeder',
        '200 ml water',
        '3-4 eieren',
        '600 gm Granny Smith appel'
      ],
      steps: [],
      description: ''
    },
    changed: 7
  },
  {
    name: 'Geen hoeveelheid achteraan: regel blijft zoals hij is',
    from: {
      ingredients: [
        'Vitamine B12',
        'Oven 180',
        'Salt – pinch',
        'zout naar smaak',
        'BH',
        'Eendenborsten à 200 gram',
        'Dragon, tijm 1-1',
        'bosje lavas → 1/2'
      ],
      steps: []
    },
    to: {
      ingredients: [
        'Vitamine B12',
        'Oven 180',
        'Salt – pinch',
        'zout naar smaak',
        'BH',
        'Eendenborsten à 200 gram',
        'Dragon, tijm 1-1',
        'bosje lavas → 1/2'
      ],
      steps: [],
      description: ''
    },
    changed: 0
  },
  {
    name: 'Een bereik met streepje blijft één regel',
    from: { ingredients: ['1,2 - 1,5g agar agar', '2-3 teentjes knoflook', 'peper - zout'], steps: [] },
    to: { ingredients: ['1,2 - 1,5g agar agar', '2-3 teentjes knoflook', 'peper - zout'], steps: [], description: '' },
    changed: 0
  },
  {
    name: 'Haakjes, tijden en extra spaties blijven ongemoeid',
    from: {
      ingredients: [
        '750 gram avocado (vruchtvlees van +/- 20 stuks avocado 15 minuten gegaard op 70c stoom)',
        '400g          Sahne',
        '2 eieren 15 minuten 3 dagen'
      ],
      steps: []
    },
    to: {
      ingredients: [
        '750 gram avocado (vruchtvlees van +/- 20 stuks avocado 15 minuten gegaard op 70c stoom)',
        '400g          Sahne',
        '2 eieren 15 minuten 3 dagen'
      ],
      steps: [],
      description: ''
    },
    changed: 0
  },
  {
    name: 'Ingrediënten aan één stuk die vóór "# Method" bij de bereiding stonden',
    from: {
      ingredients: ['# Ingredients'],
      steps: [
        'Butter – 120 g Dark brown sugar – 130 g Golden syrup – 5 tbsp Oats – 300 g',
        '# Method',
        'Melt butter with sugar and syrup. Stir in oats. Bake 20 minutes.'
      ]
    },
    to: {
      // Hoeveelheid vooraan (readerQtyFirst), zodat omrekenen werkt.
      ingredients: ['120 g butter', '130 g dark brown sugar', '5 tbsp golden syrup', '300 g oats'],
      steps: ['Melt butter with sugar and syrup. Stir in oats. Bake 20 minutes.'],
      description: ''
    },
    changed: 4
  },
  {
    name: 'Ingrediënten zonder hoeveelheden vóór "# Method": verplaatst, niet gesplitst',
    from: {
      ingredients: ['# Ingredients'],
      steps: ['Beetroot Muscovado sugar Spelt flour Cocoa Oat milk', '# Method', 'Mix wet and dry. Bake.']
    },
    to: {
      ingredients: ['Beetroot Muscovado sugar Spelt flour Cocoa Oat milk'],
      steps: ['Mix wet and dry. Bake.'],
      description: ''
    },
    changed: 3
  },
  {
    name: 'Stappen vóór een kopje blijven stappen als er al ingrediënten zijn',
    from: {
      ingredients: ['200 g boter', '2 eieren'],
      steps: ['Oven voorverwarmen op 180 graden.', 'Bereiding', 'Boter smelten.']
    },
    to: {
      ingredients: ['200 g boter', '2 eieren'],
      steps: ['Oven voorverwarmen op 180 graden.', 'Boter smelten.'],
      description: ''
    },
    changed: 1
  },
  {
    name: 'Een zin vóór "# Method" blijft een stap',
    from: {
      ingredients: ['# Ingredients'],
      steps: ['Weigh everything first.', '# Method', 'Mix and bake.']
    },
    to: {
      ingredients: [],
      steps: ['Weigh everything first.', 'Mix and bake.'],
      description: ''
    },
    changed: 2
  },
  {
    name: 'Een net recept blijft precies zoals het is',
    from: {
      ingredients: ['Voor de saus:', '250 g boter', '2 eieren', 'zout naar smaak'],
      steps: ['Boter smelten.', 'Ingrediënten mengen en 10 minuten laten staan.'],
      description: 'Klassieker'
    },
    to: {
      ingredients: ['Voor de saus:', '250 g boter', '2 eieren', 'zout naar smaak'],
      steps: ['Boter smelten.', 'Ingrediënten mengen en 10 minuten laten staan.'],
      description: 'Klassieker'
    },
    changed: 0
  },
  {
    // Dagrapport 22-11-2026: Zwitsers/Oostenrijks duizendtal met apostrof, en een percentage in de naam.
    name: 'Hoeveelheid vooraan: duizendtal met apostrof en percentage in de naam',
    from: {
      ingredients: [
        "Milch 3'157 g",
        "1'260 g Eigelb",
        "Sahne 35% 3'157 g",
        'Schokolade 72% 208',
        'weiße Schokolade 34% 730 g',
        'Farina 2862 3'
      ],
      steps: ['Oven 180', 'Rusten 10 min']
    },
    to: {
      ingredients: [
        "3'157 g Milch",
        "1'260 g Eigelb",
        "3'157 g Sahne 35%",
        '208 Schokolade 72%',
        '730 g weiße Schokolade 34%',
        'Farina 2862 3'
      ],
      steps: ['Oven 180', 'Rusten 10 min'],
      description: ''
    },
    changed: 4
  },
  {
    name: 'Opgeslagen %-gram-tabel: gram vooraan, totaal naar de beschrijving',
    from: {
      ingredients: ['melk 60 2400', 'room 20 800', 'suiker 15 600', 'dextrose 5 200', '0 0', 'totaal 100 4000'],
      steps: ['mixen']
    },
    to: {
      ingredients: ['2400 g melk (60%)', '800 g room (20%)', '600 g suiker (15%)', '200 g dextrose (5%)'],
      steps: ['mixen'],
      description: 'Totaal 4000 g'
    },
    changed: 6
  },
  // ---- Dagrapport 06-12-2026: dezelfde regels bij opschonen ----
  {
    name: 'Opgeslagen blad met twee gramkolommen: geen percentage verzinnen',
    from: {
      ingredients: ['water 120 240', 'suiker 600 1200', 'citroensap 500 1000', 'totaal 1220 2440'],
      steps: ['mixen']
    },
    to: {
      ingredients: ['water 120 240', 'suiker 600 1200', 'citroensap 500 1000', 'totaal 1220 2440'],
      steps: ['mixen'],
      description: ''
    },
    changed: 0
  },
  {
    name: 'Met de oude lezer opgeslagen: verzonnen percentages eraf, andere kolom naar de beschrijving',
    from: { ingredients: ['240 g water (120%)', '1200 g suiker (600%)', '1000 g citroensap (500%)'], steps: ['mixen'] },
    to: {
      ingredients: ['240 g water', '1200 g suiker', '1000 g citroensap'],
      steps: ['mixen'],
      description: 'Kolom ernaast in het blad: 120 g water, 600 g suiker, 500 g citroensap'
    },
    changed: 3
  },
  {
    name: 'Opgeslagen %-gram-tabel met twee ingrediënten op één regel',
    from: {
      ingredients: ['melk 60 600', 'emulgator 0,2 2', 'inuline 3 30 kaneel 2,5 25', 'totaal 100 1000'],
      steps: []
    },
    to: {
      ingredients: ['600 g melk (60%)', '2 g emulgator (0,2%)', '30 g inuline (3%)', '25 g kaneel (2,5%)'],
      steps: [],
      description: 'Totaal 1000 g'
    },
    changed: 4
  },
  {
    name: 'Met de oude lezer opgeslagen: tweede ingrediënt uit de opmerking wordt een eigen regel',
    from: { ingredients: ['600 g melk (60%)', '2 g emulgator (0,2%)', '30 g inuline (3%; kaneel 2,5 25)'], steps: [] },
    to: {
      ingredients: ['600 g melk (60%)', '2 g emulgator (0,2%)', '30 g inuline (3%)', '25 g kaneel (2,5%)'],
      steps: [],
      description: ''
    },
    changed: 1
  },
  {
    name: 'Opgeslagen %-gram-tabel met percentages boven 100: blijft zoals hij is',
    from: { ingredients: ['melk 60 600', 'room 20 200', 'suiker 30 300', 'totaal 100 1000'], steps: [] },
    to: { ingredients: ['melk 60 600', 'room 20 200', 'suiker 30 300', 'totaal 100 1000'], steps: [], description: '' },
    changed: 0
  }
];
for (const c of tidyCases) {
  const got = JSON.parse(JSON.stringify(ctx.tidyRecipeLines(c.from, c.options || {})));
  const ok =
    eq(got.ingredients, c.to.ingredients) &&
    eq(got.steps, c.to.steps) &&
    got.description === c.to.description &&
    got.changed === c.changed;
  if (!ok) {
    failed++;
    console.log(`✗ Opschonen: ${c.name}\n   kreeg ${JSON.stringify(got)}`);
  } else console.log(`✓ Opschonen: ${c.name}`);
}
// Excel-blad als tekst (xlsxSheetText in js/features/import.js): twee tabellen zonder lege kolom ertussen
// (kolom A-C en D-F, elk met "totaal" in de eerste kolom) worden twee blokken, niet één regel per rij.
const importSource = fs.readFileSync(new URL('../js/features/import.js', import.meta.url), 'utf8');
const fnStart = importSource.indexOf('function xlsxSheetText(');
let fnEnd = importSource.indexOf('{', fnStart);
for (let depth = 0; fnEnd < importSource.length; fnEnd++) {
  if (importSource[fnEnd] === '{') depth++;
  else if (importSource[fnEnd] === '}' && !--depth) break;
}
vm.runInContext(importSource.slice(fnStart, fnEnd + 1), ctx);
const sheetCells = [
  ['melkijs', '%', 'gram', 'room ijs', '%', 'gram'],
  ['melk', '60', '600', 'room', '40', '400'],
  ['suiker', '40', '400', 'suiker', '60', '600'],
  ['totaal', '100', '1000', 'totaal', '100', '1000']
].flatMap((row, r) => row.map((text, c) => ({ row: r + 1, col: c + 1, text, bold: false })));
const sheetText = ctx.xlsxSheetText(sheetCells);
const sheetWant =
  'melkijs % gram\nmelk 60 600\nsuiker 40 400\ntotaal 100 1000\n\n\nroom ijs % gram\nroom 40 400\nsuiker 60 600\ntotaal 100 1000';
const sheetCases = [sheetText];
if (sheetText !== sheetWant) {
  failed++;
  console.log(`✗ Excel: tabellen tegen elkaar aan worden twee blokken\n   kreeg ${JSON.stringify(sheetText)}`);
} else console.log('✓ Excel: tabellen tegen elkaar aan worden twee blokken');

// Het Excel-sjabloon uit het blog: alleen het recept, zonder prijzen, factor en totalen.
const templateRows = [
  ['Tomatensoep'],
  ['Opbrengst (porties)', '10', 'Vul de witte vakken in.'],
  ['Gewenst (porties)', '25'],
  ['Factor', '2,5'],
  [],
  ['Ingrediënt', 'Hoeveelheid', 'Eenheid', 'Prijs per eenheid', 'Kosten', 'Nodig'],
  ['Tomaten', '1,5', 'kg', '2,1', '3,15', '3,75'],
  ['Zout'],
  ['Totaal', '', '', '', '3,15'],
  ['Per portie', '', '', '', '0,315'],
  [],
  ['Allergenen', 'Melk'],
  [],
  ['Bereiding'],
  ['1. Kook de tomaten.']
];
const templateCells = rows =>
  rows.flatMap((row, r) => row.map((text, c) => ({ row: r + 1, col: c + 1, text })).filter(c => c.text));
const headStart = importSource.indexOf('const XLSX_TEMPLATE_HEADS');
vm.runInContext(
  importSource.slice(headStart, importSource.indexOf('// Naam van een blad als categorie')).replace(/^const/, 'var'),
  ctx
);
const templateGot = JSON.stringify([
  ctx.xlsxTemplateText(templateCells(templateRows)),
  ctx.xlsxTemplateText(templateCells(templateRows.filter((_, i) => i !== 6 && i !== 7))),
  ctx.xlsxTemplateText(sheetCells)
]);
const templateWant = JSON.stringify([
  {
    text: 'Tomatensoep\nOpbrengst: 10 porties\n\nIngrediënten\n1,5 kg Tomaten\nZout\n\nBereiding\n1. Kook de tomaten.',
    note: 'Allergenen: Melk'
  },
  '',
  null
]);
if (templateGot !== templateWant) {
  failed++;
  console.log(`✗ Excel: het Savour-sjabloon\n   kreeg ${templateGot}`);
} else console.log('✓ Excel: het Savour-sjabloon');

// Het voorbeeldrecept in het welkom (READER_EXAMPLE in js/features/onboarding.js): de echte lezer moet het in alle
// vijf talen foutloos lezen, anders ziet een nieuw account meteen een slecht resultaat.
vm.runInContext(fs.readFileSync(new URL('../js/features/onboarding.js', import.meta.url), 'utf8'), ctx);
const exampleNotes = vm.runInContext('READER_EXAMPLE', ctx);
const exampleCases = Object.entries(exampleNotes);
for (const [lang, note] of exampleCases) {
  const read = splitRecipeText(note);
  const tidy = ctx.tidyRecipeLines(read[0]);
  const ok =
    read.length === 1 &&
    read[0].title === note.split('\n')[0] &&
    read[0].yield &&
    tidy.ingredients.length === 5 &&
    tidy.ingredients.slice(0, 4).every(x => /^\d/.test(x)) &&
    // Duitse zelfstandige naamwoorden houden hun hoofdletter.
    (lang !== 'de' || tidy.ingredients[0] === '50 g Senf') &&
    tidy.steps.length === 3;
  if (!ok) {
    failed++;
    console.log(`✗ Voorbeeldrecept (${lang})\n   kreeg ${JSON.stringify({ ...read[0], ...tidy })}`);
  } else console.log(`✓ Voorbeeldrecept (${lang})`);
}

const total =
  cases.length +
  fixCases.length +
  titleCases.length +
  lineCases.length +
  tidyCases.length +
  headingCases.length +
  sheetCases.length +
  exampleCases.length;
console.log(`\n${total - failed} van ${total} geslaagd`);
process.exit(failed ? 1 : 0);
