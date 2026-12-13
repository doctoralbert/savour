# Rondleiding (`/rondleiding`)

## Teksten aanpassen

Alles staat in `rondleiding/stappen.json`, per hoofdstuk en per stap. Pas `kop` en `tekst` aan en sla op: klaar.
Hoofdstuk- en knopteksten staan in hetzelfde bestand. Start- en eindscherm staan in `rondleiding/index.html`.

## Schermen opnieuw vastleggen

```
npm run rondleiding
```

Dit opent de demo onzichtbaar op computer- en telefoonformaat, maakt alle schermafdrukken en zoekt van elke
klikplek de positie op. Alleen één hoofdstuk: `npm run rondleiding importeren`. Nodig: Node en Chrome (of Edge).

Klopt er iets niet (een knop heet anders of staat buiten beeld), dan zegt het script bij welk scherm en verandert er
niets. Samen blijven de beelden onder 5 MB; het script meldt het totaal.

## Een stap toevoegen of verplaatsen

1. Zet de stap op zijn plaats in `rondleiding/stappen.json`:
   - `id`: eigen naam, komt maar één keer voor;
   - `scherm`: welk scherm (uit `tools/rondleiding/schermen.mjs`);
   - `klik`: waar geklikt wordt (CSS-selector), eventueel apart voor `computer` en `telefoon`;
   - `toon`: wat verder in beeld moet blijven (mag weg);
   - `toestel`: `"telefoon"` laat ook op de computer het telefoonscherm zien (mag weg);
   - `zoom`: op een telefoonscherm toch inzoomen, bijv. `1.6` (voor geprinte vellen; mag weg);
   - `heel`: `true` laat het hele scherm zien, zonder inzoomen (mag weg);
   - `nl`: `kop`, `tekst` en `beeld` (beschrijving voor schermlezers).
2. Nieuw scherm? Voeg het toe in `tools/rondleiding/schermen.mjs`, met de stappen om de demo klaar te zetten.
3. Draai `npm run rondleiding`.

## Links

- Persoonlijk: `/rondleiding?voor=Bedrijfsnaam`
- Direct naar een onderwerp: `/rondleiding#importeren` (de `id` van het hoofdstuk)
- Samen: `/rondleiding?voor=Bedrijfsnaam#importeren`

## Telling

Met de bestaande bezoektelling, als losse paden: `/rondleiding/start`, `/rondleiding/<hoofdstuk>` en
`/rondleiding/einde`. De bedrijfsnaam gaat niet mee.
