// Savour-richtprijzen: een afgeronde inkoopprijs (zonder btw) voor gewone producten, voor koks die zelf nog geen prijs
// hebben ingevuld. Gebaseerd op horecaprijzen van december 2026, zonder leverancier. Met de hand samengesteld; nooit
// automatisch uit de prijzen van een gebruiker. Draaien: node tools/richtprijzen.mjs → supabase/2026-12-20-richtprijzen.sql
// en js/data/richtprijzen.json (voor de demo).
//
// Een regel: namen (de eerste is de hoofdnaam) = prijs per kg, daarna eventueel:
//   l      de prijs is per liter (met d: de dichtheid, dan werkt de regel ook in gram)
//   st     de prijs is per stuk (met w: het gewicht, dan werkt de regel ook in gram)
//   w123   een stuk weegt gemiddeld 123 gram
//   s1.20  een stuk kost 1,20 (bijvoorbeeld een hele vis, als de kiloprijs voor de filet geldt)
// Gewichten van vis en schaaldieren volgen uit de handelsmaat (coquille 20/30 per Engels pond = 18 gram, dorade 400/600 gram),
// die van groente en fruit uit USDA FoodData Central (dezelfde als FC_WEIGHT_HINTS in foodcost.js).
import fs from 'node:fs';
import vm from 'node:vm';

const LIST = `
# Vis: de gewone naam is de filet; een stuk is de hele vis
kabeljauw, kabeljauwfilet, kabeljauw filet = 27
kabeljauwhaas, kabeljauwrug, kabeljauwloin = 35
skrei, skreifilet = 32
schelvis, schelvisfilet = 22.5
wijting, wijtingfilet = 23
leng, lengfilet = 17
zeewolf, zeewolffilet = 25
zeeduivel, zeeduivelfilet, lotte = 36
zeeduivelstaart = 26
heilbot, heilbotfilet, witte heilbot = 38
zwarte heilbot, zwarte heilbotfilet = 26
tarbotfilet = 80
tarbot = 26 s39
tong, zeetong = 45 w450
tongfilet, zeetongfilet = 60
schol, scholfilet = 29 s4.70
rog, rogvleugel = 18
zalm, zalmfilet = 18
zalmhaas = 22
gerookte zalm = 30
zeebaars, zeebaarsfilet = 23 s6.20
dorade, doradefilet, zeebrasem, zeebrasemfilet, goudbrasem = 21 s5.90
wilde zeebaars = 16
mul, rode mul, mulfilet, rode mulfilet = 28
poon, rode poon = 13
roodbaars, roodbaarsfilet = 23
snoekbaars, snoekbaarsfilet = 29
forelfilet = 25
forel = 13 w300
gerookte forel, gerookte forelfilet = 28
makreel = 14 w400
makreelfilet = 17
gerookte makreel, gerookte makreelfilet = 26
sardine, sardines, verse sardines = 7.5
zoute haring, hollandse nieuwe, maatjesharing = 1.30 st
zwaardvis, zwaardvisfilet = 24
tonijn, tonijnfilet = 28
gerookte paling, gerookte palingfilet = 60
tonijn uit blik, tonijn in blik = 11.5
ansjovis, ansjovisfilet, ansjovisfilets = 80
visgraten = 1.5
viskuit, forelleneitjes, foreleitjes = 100
griet = 34.5
grietfilet = 85
heek, heekfilet = 8.2
koolvis, koolvisfilet = 19
koolvishaas = 25.5
tongschar = 22 w400
tongscharfilet = 58
pangasius, pangasiusfilet = 4.2
zalmforel = 11 w700
zalmforelfilet = 21
pieterman, pietermanfilet = 20
lenghaas = 29.5
verse ansjovis = 10
paling, verse paling = 38
kaviaar = 1000

# Schaaldieren
kreeft = 29 w550
kreeftenvlees, gekookt kreeftenvlees = 65
langoustine, langoustines, noorse kreeft = 24 w75
langoustinevlees = 30
langoustinekoppen = 5.7
rivierkreeft, rivierkreeftjes, rivierkreeftenvlees = 35
noordzeekrab = 14.5 w1000
krab, krabvlees = 35
king crab, koningskrab, kingkrab = 130
snowkrab, sneeuwkrab = 75
softshell krab, softshell crab = 35 w83
strandkrab, strandkrabben = 5
hollandse garnalen, hollandse garnaal, noordzeegarnalen, grijze garnalen = 40
garnaal, garnalen, gamba, gamba's, gambas = 18 w25
black tiger garnaal, black tiger garnalen = 18.5 w25
witpootgarnaal, vannamei garnaal, vannamei garnalen = 15 w25
roze garnalen, roze garnaal = 18.5
garnalendoppen, garnalenkoppen, garnalenschalen, garnalenkoppen en -schalen, garnalenkoppen en schalen = 6.8
surimi = 6.3
langoest, langoesten = 96 w1500

# Schelpdieren en inktvis
coquille, coquilles, coquille st. jacques, st. jakobsschelp, st. jakobsschelpen, sint-jakobsschelp, sint-jakobsschelpen, sint jakobsschelp, sint jakobsschelpen, coquille st jacques = 50 w18
oester, oesters = 1.05 st
mossel, mosselen = 6.5
bouchotmosselen, bouchot mosselen = 8
kokkel, kokkels = 11
vongole, vongola = 20
venusschelp, venusschelpen = 5.2
mesheft, mesheften, scheermes, scheermessen = 10
octopus, pulpo = 16
inktvis, inktvissen, pijlinktvis, pijlinktvissen, calamaris, calamares = 12.5
inktvisringen = 12.5
inktvisinkt, inktvis inkt = 32
wulk, wulken = 25
alikruik, alikruiken = 17.5
sepia = 4.3
zeekat, zeekatten = 8

# Rund
ossenhaas, runderhaas = 48
tournedos = 60
entrecote, entrecôte, runderentrecote, runderentrecôte, dunne lende = 30
ribeye, rib-eye, rib eye = 38
cote de boeuf, côte de boeuf = 33
biefstuk, runderbiefstuk = 24
kogelbiefstuk = 26
rosbief, runderrosbief = 22
bavette, runderbavette, vinkenlap = 24
picanha = 24
diamanthaas = 26
longhaas, onglet = 19.5
staartstuk, runderstaartstuk = 26
sukade, rundersukade, sucade, rundersukadelappen = 19
riblap, riblappen, runderriblappen, runderriblap = 20
runderlap, runderlappen, rundvlees, stooflap, stooflappen, stoofvlees = 18
runderpoulet, rundvlees poulet = 16.5
rundernek = 16
brisket, runderborst, puntborst = 18.5
short rib, short ribs, shortrib = 16
runderschenkel = 14.5
runderwang, runderwangen, ossenwang = 20.5
ossenstaart, runderstaart = 18
rundergehakt, gehakt = 10
rundertartaar, tartaar = 24
rundermerg = 55
rundervet = 2.4
runderlende = 30

# Kalf
kalfshaas = 41
kalfsentrecote, kalfsentrecôte, kalfslende = 33
kalfsoester, kalfsoesters = 33
kalfsmuis = 23
kalfssukade, kalfssukadelappen = 24
kalfswang, kalfswangen = 30
kalfsschenkel, ossobuco, ossenbuco = 24
kalfslever = 22
kalfszwezerik, zwezerik = 50
kalfstong = 12
kalfsgehakt = 15
kalfslonghaas = 17.5
kalfsbotten, kalfsbot = 1.8
kalfspoot, kalfspoten = 4.2

# Varken
varkenshaas = 13
varkensfilet = 9
varkensrack, varkenscarre, varkenscarré = 13
varkensnek, procureur, varkensprocureur = 8.5
varkensschouder, schouderkarbonade, varkensschouderkarbonade = 11.5
buikspek, varkensbuik = 9.5
speklap, speklappen = 9.5
spareribs, sparerib, varkensspareribs = 9
varkenswang, varkenswangen = 15.5
varkensgehakt = 8
varkenspoot, varkenspoten = 3.5
speenvarken = 11
iberico nek, varkensnek iberico = 17.5
iberico wang, iberico varkenswang = 25
secreto, iberico secreto = 36
varkenslever = 4.8

# Lam
lamsrack = 45
lamsbout = 19
lamsschouder = 18.5
lamsschenkel, lamsschenkels = 19
lamshaas = 40
lamsfilet = 34
lamsnek, lamsnekfilet = 19
lamsgehakt = 16
lamskotelet, lamskoteletten = 27.5
lamszwezerik = 26
lamsbotten = 5

# Gevogelte
kip, kipfilet, kippenborst, kippenborstfilet = 9 s7
hele kip, soepkip = 6 w1150
maiskip, maïskip = 6.8
kippendij, kippendijen, kipdij, kippendijenvlees, kipdijenvlees, kipdijfilet, kippendijfilet = 8.2
kippenbout, kippenbouten, kippenpoot, kippenpoten, kipdrumstick = 5
kippenvleugel, kippenvleugels, kipvleugel, kipvleugels = 4
kippengehakt, kipgehakt = 9.8
kippenlever, kippenlevers = 4.9
kippenkarkas, kippenkarkassen, kipkarkas, karkassen = 1.4
kalkoen, hele kalkoen = 9
kalkoenfilet = 14
eendenborst, eendenborstfilet, eendenfilet, eendefilet = 17 w225
magret de canard = 22
eendenbout, eendenbouten = 12 w225
gekonfijte eendenbout, eendenconfit, confit de canard = 16 w267
eendenlever, foie gras = 50
eendenvet = 8.5
parelhoen, parelhoenfilet, parelhoensupreme = 19
parelhoenbout, parelhoenbouten = 16
duif, duiven = 25
duivenborst = 52
kwartel, kwartels = 18 w190
kwartelfilet = 27
ganzenborst, gansfilet, ganzenfilet = 11
ganzenlever = 67
gans, hele gans = 11.75 st

# Wild
hert, hertenbiefstuk = 27
hertenrugfilet, hertenrug = 39
hertensukade = 18
reerug = 35
reerugfilet = 60
reebiefstuk = 39
reebout = 15.5
haas, hazenbout, hazenbouten = 13.5
hazenrug = 25
hazenrugfilet = 36
konijn, konijnenbout, konijnenbouten = 14
konijnenrug = 22.5
wild zwijn, wildzwijn, wildzwijnfilet = 18
wildzwijnsukade = 18
wildzwijnwang = 19
fazant = 10 st
fazantfilet, fazantenfilet = 22
fazantenbout = 7
patrijs = 5.4 st

# Vleeswaren
spek, ontbijtspek, katenspek, rookspek = 11
spekjes, gerookte spekreepjes = 10
bacon = 35
pancetta = 24
guanciale = 24
lardo = 21
serranoham, rauwe ham = 20
achterham, ham, gekookte ham = 20
chorizo = 13
mortadella = 12
nduja = 20
rookworst = 17.5
braadworst = 10

# Aardappel, ui en wortel
aardappel, aardappels, aardappelen, kruimige aardappel, kruimige aardappelen, vastkokende aardappel, vastkokende aardappelen = 0.9
roseval, roseval aardappel = 1.7
ratte, la ratte, ratte aardappel = 3.2
krieltjes, kriel, krielaardappel, krielaardappelen = 2.3
zoete aardappel, zoete aardappelen, bataat = 2.1 w114
ui, uien, gele ui, gele uien, witte ui, witte uien = 1.1 w110
rode ui, rode uien = 2.3 w110
sjalot, sjalotten = 2.1
bosui, bosuitjes, lente-ui, lente-uitjes, lenteui = 13
knoflook = 7
wortel, wortels, wortelen, winterpeen, winterwortel, peen = 1.2 w61
bospeen = 2.4 st
prei = 1.8 w89
zilverui, zilveruitjes, zilveruien = 4

# Wortels en knollen
knolselderij = 2 s2.25
selderijknol = 2 s2.25
pastinaak, pastinaken = 2.3
schorseneer, schorseneren = 2.4
aardpeer, aardperen, topinamboer, topinambour = 2.6
koolraap = 1.6
koolrabi = 1.9 s0.85
meiraap, meiraapjes, meiknol, meiknolletjes, raap, raapjes = 3.2
peterseliewortel, wortelpeterselie = 4.3
rode biet, rode bieten, biet, bieten = 1
gele biet, gele bieten, chioggia biet, chioggia bieten = 2
rettich, daikon = 2.2 st
radijs, radijsjes, radijzen = 2.8
mierikswortel, verse mierikswortel = 11
gember, verse gember, gember rasp, geraspte gember = 4
crosne, crosnes = 57
cassave = 3.5

# Kool
bloemkool = 3 s2.50
bloemkoolroosjes = 3
romanesco = 3.5 st
broccoli = 2.7
bimi = 10
witte kool = 0.8
rode kool = 1
groene kool, savooiekool, savooikool = 1.6
spitskool = 1.8
chinese kool = 1.7 st
paksoi = 1.2 st
boerenkool = 2.9
palmkool, cavolo nero = 6
spruitjes, spruiten = 2.3
zuurkool = 2

# Bladgroente en sla
spinazie, wilde spinazie = 6
babyspinazie, baby spinazie = 8
andijvie = 3
witlof = 3.6
roodlof, radicchio = 14
veldsla = 16
rucola = 6.7
waterkers = 2 st
postelein = 9
raapstelen, raapsteeltjes = 4.9
ijsbergsla = 1.3 st
kropsla = 1.7 st
little gem = 0.4 st
romeinse sla, bindsla = 1.7 st
eikenbladsla, lollo rosso, lollo bianco = 1.8 st
frisee, frisée, friseesla, frisée sla = 2.1 st
mesclun, mesclune, gemengde sla, slamix = 8.4
zeekraal = 18
zeesla = 27
bleekselderij, bleekselderie = 6 s2.05
venkel, venkelknol = 2.9
artisjokbodem, artisjokbodems = 7.5
mini artisjok, kleine artisjok = 0.85 st
artisjok, artisjokken = 5 st
snijbiet = 10
zuring = 39

# Vruchtgroente
tomaat, tomaten = 2.1 w123
trostomaat, trostomaten = 3.5 w123
vleestomaat, vleestomaten, coeur de boeuf tomaat, coeur de boeuf = 5.2
cherrytomaat, cherrytomaten, cherrytomaatjes, kerstomaat, kerstomaatjes = 7
san marzano, pomodori, pruimtomaat, pruimtomaten = 3.2
rode paprika, rode paprika's, paprika, paprika's = 5 w119
gele paprika, gele paprika's = 8 w119
groene paprika, groene paprika's = 4.6 w119
puntpaprika, puntpaprika's, rode puntpaprika = 6.5
komkommer, komkommers = 1.9 s0.85
aubergine, aubergines = 3
courgette, courgettes = 2.2 s0.75
gele courgette = 4.7 st
pompoen, flespompoen, butternut, butternutpompoen, hokkaido, hokkaidopompoen = 1.6
avocado, avocado's = 8.8 w201
rode peper, rode pepers, rode chilipeper, spaanse peper = 11
groene peper, groene pepers = 8
jalapeno, jalapeño = 9.7
okra = 5.5
mais, maïs, maiskorrels = 2.9
maiskolf = 1.5 st
kousenband = 23

# Bonen, erwten en asperges
sperziebonen, sperzieboon, haricots verts, haricot verts = 7
snijbonen, snijboon = 6
doperwt, doperwten, erwten, tuinerwten = 3
verse doperwten = 18
peul, peulen, peultjes, sugarsnaps = 9.6
tuinboon, tuinbonen = 5
edamame, edamamebonen = 5.2
groene asperge, groene asperges = 12
tauge, taugé = 3.5
kikkererwt, kikkererwten = 2.8
witte boon, witte bonen = 2.7
bruine boon, bruine bonen = 4.5
linzen, beluga linzen, belugalinzen = 4
rode linzen = 3

# Paddenstoelen
champignon, champignons, witte champignon, witte champignons = 4
kastanjechampignon, kastanjechampignons = 4.5
portobello, portobello's = 5
oesterzwam, oesterzwammen = 9.7
shiitake, shiitakes = 11
cantharel, cantharellen, girolles, girolle = 32
eekhoorntjesbrood, porcini, cepes, cèpes = 20
gedroogd eekhoorntjesbrood = 110
enoki = 18
beukenzwam, beukenzwammen, shimeji = 17.5
king oyster, koningsoesterzwam, eryngii = 15
morille, morilles, gedroogde morilles = 49
verse morilles = 125
zomertruffel, zomertruffels = 295
wintertruffel, wintertruffels, zwarte truffel, zwarte truffels, zwarte wintertruffel = 1400

# Verse kruiden
peterselie, bladpeterselie, platte peterselie = 17
bieslook = 27
basilicum = 21
dille = 23
dragon = 24
kervel = 27
koriander = 21
munt = 16
tijm = 17.5
rozemarijn = 21
salie = 21
bladselderij, selderij = 16
sereh, citroengras = 17.5
laos = 24

# Fruit
citroen, citroenen = 2.7 w84
limoen, limoenen = 4.5 w67
sinaasappel, sinaasappels, sinaasappelen = 2.6 w131
bloedsinaasappel, bloedsinaasappels = 3.2 w131
mandarijn, mandarijnen = 4.5
appel, appels, elstar, jonagold = 2 w182
goudreinet, goudreinetten = 1.6 w182
granny smith = 2.5 w182
peer, peren, conference, conference peer = 2.1 w178
stoofpeer, stoofperen = 2.1
banaan, bananen = 1.9 w118
# Een hele ananas weegt 905 g (USDA)
ananas = 3.2 st w905
mango, mango's = 1.6 st
aardbei, aardbeien = 6.5
framboos, frambozen = 20
braam, bramen = 22
blauwe bes, blauwe bessen = 18
rode bes, rode bessen, aalbessen = 17.5
cranberry, cranberry's, cranberries = 11
druif, druiven, witte druiven, blauwe druiven = 6.7
pruim, pruimen = 4.9
kweepeer, kweeperen = 3.7
rabarber = 2.3
lychee, lychees = 7.3
watermeloen = 1.5
meloen, galiameloen = 4.3 st
kiwi, kiwi's = 0.9 st
kaki, kaki's = 1 st
duindoornbes, duindoornbessen = 15.5
# Een middelgrote verse vijg weegt 50 g (USDA)
vijg, vijgen, verse vijgen = 1.45 st w50
gedroogde vijgen = 30
passievrucht, passievruchten = 12.3
papaja, papaja's = 10 s3.75
yuzu, verse yuzu = 75

# Zuivel en ei
boter, roomboter, ongezouten boter, ongezouten roomboter = 6.4
geklaarde boter = 7.5
melk, volle melk, boerenmelk = 0.9 l d1.03
karnemelk = 1.4 l d1.03
room, slagroom = 4.3 l d1.01
kookroom = 3.3 l d1.01
creme fraiche, crème fraîche, crème fraiche = 6.7
zure room = 6.7
mascarpone = 12.5
ricotta = 6.7
roomkaas, philadelphia = 9
yoghurt, griekse yoghurt = 3
kwark, magere kwark = 3.6
parmezaan, parmezaanse kaas, parmigiano reggiano, parmigiano = 24
mozzarella = 13
burrata = 17
gorgonzola = 13.5
manchego = 19.5
geitenkaas, zachte geitenkaas = 17.5
oude kaas = 16.5
cheddar = 7.5
ei, eieren, scharrelei, scharreleieren, kippenei, kippeneieren = 0.25 st w50
eidooier, eidooiers, eigeel, dooier, dooiers = 12 s0.20
eiwit, eiwitten = 4.3 s0.14
magere melkpoeder, mager melkpoeder, melkpoeder, mmp = 11.5

# Voorraad
wit brood, witbrood, casino wit, casinobrood = 2.9
visfond, visbouillon, fumet, fumet de poisson = 6.7 l
kalfsfond = 18.3 l
# Dashi uit concentraat: 1 tot 2% verdunnen volgens de verpakking; met 2% gerekend
dashi, kombu dashi = 0.37 l
bloem, tarwebloem, patisseriebloem, patentbloem = 1.5
zelfrijzend bakmeel = 1.5
semola, griesmeel = 4
maizena, maiszetmeel, maïzena, maïszetmeel = 3.6
aardappelzetmeel = 3
rijstmeel = 5.3
amandelmeel, amandelpoeder = 17.5
panko = 5.6
paneermeel = 2.3
suiker, kristalsuiker, fijne kristalsuiker = 1.3
poedersuiker = 2.4
basterdsuiker, witte basterdsuiker, bruine basterdsuiker, lichte basterdsuiker, donkere basterdsuiker = 2.3
rietsuiker = 2.7
honing = 9 d1.43
glucose, glucosestroop, glucosesiroop = 7.2
suikerstroop = 2.1
fructose, vruchtensuiker = 14
inuline = 11
# Emulgator E471 (mono- en diglyceriden), zoals voor ijs: rond € 28 per kilo
emulgator, ijsemulgator, glicemul = 28
cacaopoeder, cacao poeder, cacao poeder puur = 15
# Kant-en-klare ijsstabilisator (zoals Cremodan): rond € 52 per kilo bij de banketgroothandel
ijsstabilisator, cremodan, bindmiddel cremodan, bindmiddel roomijs, bindmiddel sorbet, cremodan se, cremodan warm, cremodan ice pro = 52
amandelpasta, amandel pasta = 17
invertsuiker = 8.7
ahornsiroop = 37 l d1.33
zout, zeezout, keukenzout = 1.7
gelatine, gelatineblaadjes = 47
agar agar, agar-agar, agar = 125
xantana, xanthaan, xanthaangom, xantaan, xanthan = 70
bakpoeder = 9.5
gist, verse gist = 2.8
olijfolie, extra vierge olijfolie = 7.2 l d0.91
zonnebloemolie = 2.1 l d0.92
arachideolie = 4.5 l d0.91
koolzaadolie, raapzaadolie = 6 l d0.92
druivenpitolie = 6 l d0.92
sesamolie = 6.6 l d0.92
natuurazijn, azijn = 0.7 l d1.01
witte wijnazijn = 2.1 l d1.01
rode wijnazijn = 2.3 l d1.01
balsamico, balsamicoazijn, aceto balsamico = 8.5 l d1.08
cabernet sauvignon azijn, cabernet sauvignonazijn, cabernet azijn, azijn cabernet sauvignon, azijn cabernet, cabarnet sauvignon azijn, cabarnet azijn = 19.7 l d1.01
chardonnay azijn, chardonnayazijn, chardonney azijn = 25.6 l d1.01
rijstazijn, sushi azijn, sushiazijn = 4.8 l d1.01
appelciderazijn, appelazijn = 7.4 l d1.01
sherryazijn = 9.5 l d1.01
sojasaus = 4.5 l d1.08
mirin = 6.5 l
sake = 13.7 l d0.98
vissaus = 5.7 l
oestersaus = 10
ketjap, ketjap manis = 4.2 l
worcestersaus, worcestershire saus = 18 l
mosterd, dijon mosterd, dijonmosterd = 5.2
mayonaise = 2.6
tomatenpuree = 3.6
gepelde tomaten, tomaten uit blik, tomatenblokjes = 2.4
kokosmelk = 3.5 l d1
kokosroom = 3.8 l d1
rijst, pandanrijst = 2.6
basmatirijst = 4.9
sushirijst = 1.8
risottorijst, arborio = 4.5
couscous, bulgur = 2.7
parelcouscous = 5.4
polenta = 2.5
gnocchi = 4.2
witte wijn, droge witte wijn = 2.2 l d1
rode wijn = 2.2 l d1
rode port, port, witte port = 10.3 l
madeira = 11.7 l
cognac = 24 l d0.94
citroensap = 4 l d1.03
limoensap = 6 l d1.03
sinaasappelsap = 3.9 l d1.04
appelsap = 2.3 l d1.04
kappertjes = 10.8
kalamata olijven, zwarte olijven, olijven, groene olijven = 6.3
pure chocolade, donkere chocolade, chocolade puur = 13
melkchocolade = 12
witte chocolade = 11
cacaoboter = 25
amandel, amandelen = 17.5
amandelschaafsel = 27
hazelnoot, hazelnoten = 29
walnoot, walnoten = 21
pistache, pistachenoten, pistache pitten, pistachepitten = 51
pijnboompitten = 44
cashewnoten, cashew, cashews = 16
pecannoten = 30
pinda, pinda's = 8.9
sesamzaad, wit sesamzaad = 11.8
zwart sesamzaad = 12
pompoenpitten = 9
zonnebloempitten = 6
amandelspijs = 10.4
rozijnen = 13.6
dadel, dadels = 9.7
gedroogde abrikozen = 19
kastanje, kastanjes = 19.5
vanillestokje, vanillestokjes, vanillepeul, vanillepeulen, vanille stok, vanillestok, vanille merg, vanillemerg = 600
peperkorrels, zwarte peper, zwarte peperkorrels, peper, gemalen peper = 37
witte peper = 41
laurier, laurierblad, laurierblaadjes = 37
paprikapoeder = 25
gerookt paprikapoeder, gerookte paprikapoeder = 40
kerriepoeder, kerrie = 15.5
kurkuma = 19
komijn, komijnpoeder, gemalen komijn = 34
korianderpoeder = 21
korianderzaad = 14
venkelzaad = 21
mosterdzaad = 10.7
nootmuskaat = 46
fleur de sel = 17.8
kaneel, kaneelpoeder, gemalen kaneel, kaneel gemalen = 20
tonkaboon, tonkabonen, tonkaboon poeder = 125
matcha, matchapoeder, matcha poeder = 46
# Rozenwater is water met een beetje rozenolie: 1 g per ml
rozenwater = 5.7 l d1
steranijs = 43
kardemom = 135
kruidnagel = 60
cayennepeper = 21
jeneverbes, jeneverbessen = 33
saffraan = 3300
nori, nori vellen = 0.42 st
roze peper = 76
szechuanpeper = 121
ras el hanout = 36
vijfkruidenpoeder = 58
speculaaskruiden = 35
citroenzuur = 13
maltodextrine = 2.4
dextrose = 13
isomalt = 11
trimoline = 8.7
pectine = 60
sucralose = 250
fondant = 6.9
marsepein = 10.4
vanillesuiker = 10
custardpoeder, custard = 4.6
kokos, geraspte kokos, kokosrasp = 17
havermout = 3.6
kikkererwtenmeel = 4.8
tapioca, tapiocameel, tapiocazetmeel = 3.9
parelgort = 2.5
orzo = 4.6
fregola = 6.8
amarant = 5.3
kataifi = 12.6
filodeeg = 14
lijnzaad = 4.9
tahin, tahini = 10.6
miso, witte miso, shiro miso = 11
sambal, sambal oelek = 5.2
trassi = 47
ponzu = 9.8 l
kombu = 150
bonito, bonitovlokken, katsuobushi = 90
wakame, goma wakame = 3.7
tabasco = 50 l
tofu = 3.7
kokosolie = 13 l d0.92
hazelnootolie = 32 l d0.92
walnootolie, walnotenolie = 22 l d0.92
sojaolie = 2.8 l d0.92
hazelnootpasta = 33
pistachepasta = 89
augurk, augurken, cornichon, cornichons = 5
ketchup, tomatenketchup = 4.1
amaretto = 17.3 l
cointreau = 27.6 l
grand marnier = 28.5 l
# Sterke drank van 40%: 27,8 g per fl oz (USDA), dus 0,94 g per ml
rum, bruine rum = 12.5 l d0.94
wodka, vodka = 16 l d0.94
gin = 17.5 l d0.94
whisky, whiskey = 19 l d0.94
pernod = 21 l
noilly prat = 19.3 l
limoncello = 18 l
calvados = 26 l
# Wijn en mousserende wijn: 147 g per 5 fl oz (USDA, tafelwijn), dus ongeveer 0,99 g per ml
champagne = 34 l d0.99
cava = 6.7 l d0.99
prosecco = 7.9 l d0.99
# Tonic: 366 g per 12 fl oz (USDA)
tonic = 2 l d1.03
ginger ale = 2 l d1.03
ginger beer, gemberbier, gember beer = 5.9 l d1.03
# Siroop met ongeveer 60% suiker weegt 1,3 g per ml
kokossiroop, kokos siroop, kokos monin = 10 l d1.3
gembersiroop, gember siroop = 6.2 l d1.3
sojamelk = 2.3 l d1.03
havermelk = 2.3 l d1.03
amandelmelk = 3 l d1
frambozenpuree, framboos puree = 14
aardbeienpuree, aardbei puree = 8.7
mangopuree, mango puree = 10
zwarte bessenpuree, zwarte bes puree, cassispuree = 11
mandarijnpuree = 8.5
bloedsinaasappelpuree = 9.5
braampuree, bramenpuree = 13
kalamansipuree = 14.7
bananenpuree, banaanpuree = 9.3
ananaspuree = 9.5
groene appelpuree, groene appel puree = 7.8
kokospuree = 12
limoenpuree = 9.1
witte perzikpuree, witte perzik puree, perzikpuree = 8.8
vijgenpuree = 13.7
pompoenpuree = 10.8
bosvruchtenpuree = 14.8
lycheepuree = 11.3
duindoornbespuree, duindoornpuree, duindoornbes puree = 14.3
bergamotpuree = 12.7
grapefruitpuree = 11
kiwipuree = 8.7
guavepuree = 8.6
rabarberpuree = 13
bosbessenpuree, blauwe bessenpuree, blauwe bes puree = 22.4
passievruchtpuree, passievrucht puree, passie puree, passiepuree, passievruchtjus, passievruchtsap = 11
perenpuree, peer puree = 8.4
citroenpuree, citroen puree = 8.3
kersenpuree, kersen puree = 15.5
abrikozenpuree, abrikoos puree, abrikoospuree = 9.2
`;

export function parseList(text) {
  const rows = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const m = /^(.+?) = (\d+(?:\.\d+)?)((?: (?:l|st|[wsd]\d+(?:\.\d+)?))*)$/.exec(line);
    if (!m) throw new Error('Regel klopt niet: ' + line);
    const names = m[1].split(',').map(x => x.trim());
    const price = Number(m[2]);
    const opts = m[3].trim().split(' ').filter(Boolean);
    const num = c => Number(opts.find(o => o[0] === c && /\d/.test(o[1]))?.slice(1)) || null;
    const [w, s, d] = [num('w'), num('s'), num('d')];
    const out = {};
    if (opts.includes('l')) {
      out.ml = price / 1000;
      if (d) out.g = out.ml / d;
    } else if (opts.includes('st')) {
      out.stuk = price;
      if (w) out.g = price / w;
    } else {
      out.g = price / 1000;
      if (d) out.ml = out.g * d;
      if (s) out.stuk = s;
      else if (w) out.stuk = out.g * w;
    }
    rows.push({ names, out });
  }
  return rows;
}

// Dezelfde sleutel als de app maakt van een ingrediëntregel.
function keyMaker() {
  const read = f => fs.readFileSync(new URL('../js/features/' + f, import.meta.url), 'utf8');
  const ctx = vm.createContext({ esc: s => String(s), t: s => s, currentLanguage: 'nl', window: {}, console });
  vm.runInContext(read('scale.js') + '\n' + read('products.js'), ctx);
  return n => vm.runInContext(`productKey(${JSON.stringify(n)})`, ctx);
}

export function priceRows() {
  const key = keyMaker();
  const seen = new Map();
  for (const { names, out } of parseList(LIST))
    for (const name of names) {
      const k = key(name);
      if (!k) throw new Error('Geen sleutel: ' + name);
      if (seen.has(k) && seen.get(k).names !== names)
        throw new Error(`Dubbel: ${name} (${k}) en ${seen.get(k).names[0]}`);
      if (!seen.has(k)) seen.set(k, { names, out });
    }
  return [...seen].flatMap(([k, { out }]) =>
    Object.entries(out).map(([unit, v]) => ({ key: k, unit, v: Number(v.toPrecision(4)) }))
  );
}

if (process.argv[1]?.endsWith('richtprijzen.mjs')) {
  const rows = priceRows();
  const values = rows.map(r => `  ('${r.key.replace(/'/g, "''")}', '${r.unit}', ${r.v})`).join(',\n');
  const file = new URL('../supabase/2026-12-20-richtprijzen.sql', import.meta.url);
  const sql = fs.readFileSync(file, 'utf8');
  const next = sql.replace(/(-- \[begin lijst\]\r?\n)[\s\S]*?(-- \[einde lijst\])/, (_, a, b) => a + values + '\n' + b);
  fs.writeFileSync(file, next);
  // Dezelfde lijst voor de demo (zonder database): [sleutel, eenheid, prijs per eenheid].
  fs.writeFileSync(
    new URL('../js/data/richtprijzen.json', import.meta.url),
    JSON.stringify(rows.map(r => [r.key, r.unit, r.v])) + '\n'
  );
  console.log(
    `${new Set(rows.map(r => r.key)).size} namen, ${rows.length} prijzen → supabase/2026-12-20-richtprijzen.sql`
  );
}
