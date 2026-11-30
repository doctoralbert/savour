# Meta-advertentie: stap voor stap (december 2026)

Op de laptop, in de browser: business.facebook.com → Advertentiebeheer. Zo betaal je geen Apple-kosten, en je btw-nummer
staat bij Facturering. Claude klikt alleen mee als je dat vraagt, en vult nooit betaalgegevens in.

## Twee keuzes vooraf

1. **Meta Pixel: ja of nee?**
   - *Zonder pixel (advies om mee te beginnen):* doel "Verkeer", optimaliseren op linkklikken. Vandaag te doen, niets
     te bouwen. Nadeel: Meta zoekt mensen die klikken, niet mensen die een account maken.
   - *Met pixel:* Meta ziet "account gemaakt" en zoekt mensen die zich aanmelden; meestal goedkoper per aanmelding. Kan
     alleen met toestemming in de cookiemelding (AVG) en een regel in de privacyverklaring. Claude bouwt dat pas na je
     akkoord; reken op een paar dagen eer Meta genoeg aanmeldingen heeft gezien.
2. **Landen:** de Engelse advertenties samen met Nederland en België in één advertentieset, of apart?
   Advies: begin met **één set: Nederland, België (Nederlandse beelden) apart van één Engelstalige set (VK, Ierland)**.
   Zo zie je per taal wat werkt, met weinig geld per set.

## Instellingen (zonder pixel)

1. **Campagne maken** → doel **Verkeer** → naam "Savour december".
2. **Advantage+ campagnebudget uit**; budget per advertentieset.
3. **Advertentieset**
   - Conversielocatie: **Website**. Optimaliseren voor: **Linkklikken**.
   - Budget: **€ 5 per dag**, looptijd **7 dagen** (samen € 35 per set).
   - Doelgroep: **Advantage+ doelgroep** met suggesties: professioneel koken, chef, patisserie, horeca, koksopleiding.
     Leeftijd 20–55.
   - Landen: zie keuze 2.
   - Plaatsingen: **Advantage+ plaatsingen** (Instagram feed, Stories, Reels en Facebook; Meta kiest de goedkoopste).
4. **Advertenties** (de beelden zijn er al in 4:5 en 9:16; teksten in `advertenties/instagram-2026-11/README.md`):
   - Nederlandse set, twee advertenties: `savour-a-*` (kladje naar recept) en `savour-b-*` (gratis foodcost
     calculator).
   - Engelse set, drie advertenties: `en/notes-*`, `en/folder-*` en `en/library-*`.
   - Elke advertentie heeft een eigen `?bron=`-link (staat in de README); zo zie je in /admin welke werkt.
5. **Publiceren.** Meta controleert de advertenties (meestal binnen een dag).

## Na 3 à 4 dagen

Zet in de Engelse set de advertentie met de hoogste kosten per linkklik uit; in de Nederlandse set alleen als de een duidelijk slechter is dan de ander.

## Na 7 dagen: kort overzicht (Claude maakt dat met je)

- Uitgegeven bedrag en klikken (Meta).
- Bezoeken per `?bron=` (/admin → Bezoekers → Eigen links).
- Nieuwe accounts in die week, en hoeveel daarvan recepten goedkeurden (concepten, /admin).
- Kosten per nieuw account, en welke boodschap het best werkte.
