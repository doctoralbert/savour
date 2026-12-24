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
kabeljauw, kabeljauwfilet, kabeljauw filet, atlantische kabeljauw, pacifische kabeljauw, kabeljauw als voedsel = 27
kabeljauwhaas, kabeljauwrug, kabeljauwloin = 35
skrei, skreifilet = 32
schelvis, schelvisfilet = 22.5
wijting, wijtingfilet, blauwe wijting = 23
leng, lengfilet = 17
zeewolf, zeewolffilet = 25
zeeduivel, zeeduivelfilet, lotte = 36
zeeduivelstaart = 26
heilbot, heilbotfilet, witte heilbot, atlantische heilbot = 38
zwarte heilbot, zwarte heilbotfilet, groenlandse heilbot = 26
tarbotfilet = 80
tarbot = 26 s39
tong, zeetong, tong vis = 45 w450
tongfilet, zeetongfilet = 60
schol, scholfilet = 29 s4.70
rog, rogvleugel = 18
zalm, zalmfilet, atlantische zalm, rauwe zalm, kweekzalm, schotse zalm = 18
zalmhaas = 22
gerookte zalm = 30
zeebaars, zeebaarsfilet, europese zeebaars = 23 s6.20
dorade, doradefilet, zeebrasem, zeebrasemfilet, goudbrasem, brasem, zeebrasems, dorades = 21 s5.90
wilde zeebaars = 16
mul, rode mul, mulfilet, rode mulfilet = 28
poon, rode poon, ponen = 13
roodbaars, roodbaarsfilet, diepzeeroodbaars = 23
snoekbaars, snoekbaarsfilet = 29
forelfilet = 25
forel, regenboogforel = 13 w300
gerookte forel, gerookte forelfilet = 28
makreel, atlantische makreel, spaanse makreel = 14 w400
makreelfilet, spaanse makreelfilets = 17
gerookte makreel, gerookte makreelfilet = 26
sardine, sardines, verse sardines, sardinefilets = 7.5
zoute haring, hollandse nieuwe, maatjesharing, haring, haringfilet, zure haring, panharing = 1.30 st
zwaardvis, zwaardvisfilet = 24
tonijn, tonijnfilet, geelvintonijn = 28
gerookte paling, gerookte palingfilet = 60
tonijn uit blik, tonijn in blik, tonijn op olie, tonijn natuur = 11.5
ansjovis, ansjovisfilet, ansjovisfilets = 80
visgraten = 1.5
viskuit, forelleneitjes, foreleitjes = 100
griet = 34.5
grietfilet = 85
heek, heekfilet, argentijnse heek, europese heek, gewone heek, pacifische heek, zuid-afrikaanse heek = 8.2
koolvis, koolvisfilet, alaska koolvisfilet, alaskakoolvis, alaska pollak, koolvis alaska, koolvis atlantisch = 19
koolvishaas = 25.5
tongschar = 22 w400
tongscharfilet = 58
pangasius, pangasiusfilet, pangasiusfilets = 4.2
zalmforel = 11 w700
zalmforelfilet = 21
pieterman, pietermanfilet, pietermannen = 20
lenghaas = 29.5
verse ansjovis = 10
paling, verse paling = 38
kaviaar = 1000

# Schaaldieren
kreeft, europese kreeft, zeekreeften = 29 w550
kreeftenvlees, gekookt kreeftenvlees = 65
langoustine, langoustines, noorse kreeft = 24 w75
langoustinevlees = 30
langoustinekoppen = 5.7
rivierkreeft, rivierkreeftjes, rivierkreeftenvlees, rode rivierkreeft = 35
noordzeekrab = 14.5 w1000
krab, krabvlees = 35
king crab, koningskrab, kingkrab = 130
snowkrab, sneeuwkrab = 75
softshell krab, softshell crab = 35 w83
strandkrab, strandkrabben = 5
hollandse garnalen, hollandse garnaal, noordzeegarnalen, grijze garnalen = 40
garnaal, garnalen, gamba, gamba's, gambas, garnalen roze, wokgarnalen, knoflookgarnaal, knoflookgarnalen = 18 w25
black tiger garnaal, black tiger garnalen = 18.5 w25
witpootgarnaal, vannamei garnaal, vannamei garnalen = 15 w25
roze garnalen, roze garnaal = 18.5
garnalendoppen, garnalenkoppen, garnalenschalen, garnalenkoppen en -schalen, garnalenkoppen en schalen = 6.8
surimi = 6.3
langoest, langoesten = 96 w1500

# Schelpdieren en inktvis
coquille, coquilles, coquille st. jacques, st. jakobsschelp, st. jakobsschelpen, sint-jakobsschelp, sint-jakobsschelpen, sint jakobsschelp, sint jakobsschelpen, coquille st jacques, jacobsschelpen, wijde mantel = 50 w18
oester, oesters, japanse oester = 1.05 st
mossel, mosselen, diepwatermossel = 6.5
bouchotmosselen, bouchot mosselen = 8
kokkel, kokkels = 11
vongole, vongola = 20
venusschelp, venusschelpen, clam = 5.2
mesheft, mesheften, scheermes, scheermessen = 10
octopus, pulpo, gewone octopus, muskus achtarm = 16
inktvis, inktvissen, pijlinktvis, pijlinktvissen, calamaris, calamares, gekookte inktvis = 12.5
inktvisringen = 12.5
inktvisinkt, inktvis inkt = 32
wulk, wulken = 25
alikruik, alikruiken = 17.5
sepia = 4.3
zeekat, zeekatten, gewone zeekat = 8

# Rund
ossenhaas, runderhaas, filet pur = 48
tournedos, rundertournedos = 60
entrecote, entrecôte, runderentrecote, runderentrecôte, dunne lende, sirloin steak = 30
ribeye, rib-eye, rib eye, rib eye steak, runder ribeye steak = 38
cote de boeuf, côte de boeuf = 33
biefstuk, runderbiefstuk = 24
kogelbiefstuk = 26
rosbief, runderrosbief = 22
bavette, runderbavette, vinkenlap = 24
picanha = 24
diamanthaas = 26
longhaas, onglet = 19.5
staartstuk, runderstaartstuk, tafelspitz = 26
sukade, rundersukade, sucade, rundersukadelappen = 19
riblap, riblappen, runderriblappen, runderriblap, runder doorregen lappen, runderbaklappen = 20
runderlap, runderlappen, rundvlees, stooflap, stooflappen, stoofvlees, rund = 18
runderpoulet, rundvlees poulet = 16.5
rundernek = 16
brisket, runderborst, puntborst, runderborstlappen, klapstuk, runderklapstuk = 18.5
short rib, short ribs, shortrib = 16
runderschenkel = 14.5
runderwang, runderwangen, ossenwang = 20.5
ossenstaart, runderstaart = 18
rundergehakt, gehakt, puur rundvlees = 10
rundertartaar, tartaar = 24
rundermerg, merg = 55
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
buikspek, varkensbuik, varkens borst = 9.5
speklap, speklappen, varkenslappen = 9.5
spareribs, sparerib, varkensspareribs, krabbetje, varkenskrabbetjes = 9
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
kip, kipfilet, kippenborst, kippenborstfilet, kippenvlees, vlees van gevogelte = 9 s7
hele kip, soepkip = 6 w1150
maiskip, maïskip = 6.8
kippendij, kippendijen, kipdij, kippendijenvlees, kipdijenvlees, kipdijfilet, kippendijfilet = 8.2
kippenbout, kippenbouten, kippenpoot, kippenpoten, kipdrumstick = 5
kippenvleugel, kippenvleugels, kipvleugel, kipvleugels = 4
kippengehakt, kipgehakt = 9.8
kippenlever, kippenlevers = 4.9
kippenkarkas, kippenkarkassen, kipkarkas, karkassen, kippenbeenderen = 1.4
kalkoen, hele kalkoen, kalkoenvlees, kalkoenhenvlees = 9
kalkoenfilet = 14
eendenborst, eendenborstfilet, eendenfilet, eendefilet, hollandse boerderij eendenborsten = 17 w225
magret de canard = 22
eendenbout, eendenbouten = 12 w225
gekonfijte eendenbout, eendenconfit, confit de canard = 16 w267
eendenlever, foie gras, foie, doorgevreven foie = 50
eendenvet = 8.5
parelhoen, parelhoenfilet, parelhoensupreme = 19
parelhoenbout, parelhoenbouten = 16
duif, duiven = 25
duivenborst = 52
kwartel, kwartels = 18 w190
kwartelfilet = 27
ganzenborst, gansfilet, ganzenfilet = 11
ganzenlever = 67
gans, hele gans, ganzenvlees = 11.75 st

# Wild
hert, hertenbiefstuk, hertevlees = 27
hertenrugfilet, hertenrug = 39
hertensukade = 18
reerug = 35
reerugfilet = 60
reebiefstuk = 39
reebout = 15.5
haas, hazenbout, hazenbouten = 13.5
hazenrug = 25
hazenrugfilet = 36
konijn, konijnenbout, konijnenbouten, konijn tam, konijnenvlees = 14
konijnenrug = 22.5
wild zwijn, wildzwijn, wildzwijnfilet = 18
wildzwijnsukade = 18
wildzwijnwang = 19
fazant = 10 st
fazantfilet, fazantenfilet = 22
fazantenbout = 7
patrijs = 5.4 st

# Vleeswaren
spek, ontbijtspek, katenspek, rookspek, speklardons mooi fijn en uitgebakken = 11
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
aardappel, aardappels, aardappelen, kruimige aardappel, kruimige aardappelen, vastkokende aardappel, vastkokende aardappelen, nieuwe aardappelen, oude aardappelen, bildstar aardappels, droge aardappel, aardappelpartjes = 0.9
roseval, roseval aardappel = 1.7
ratte, la ratte, ratte aardappel = 3.2
krieltjes, kriel, krielaardappel, krielaardappelen = 2.3
zoete aardappel, zoete aardappelen, bataat, zoete bataat = 2.1 w114
ui, uien, gele ui, gele uien, witte ui, witte uien = 1.1 w110
rode ui, rode uien = 2.3 w110
sjalot, sjalotten, shallot, zz sjalot = 2.1
bosui, bosuitjes, lente-ui, lente-uitjes, lenteui, bosuien, spring onion, slaui, slauien, stengelui, pijpajuin = 13
knoflook, tenenknoflook = 7
wortel, wortels, wortelen, winterpeen, winterwortel, peen, wortel winterpeen, worteltjes, gele wortel, wortel/bospeen = 1.2 w61
bospeen, wortel bospeen = 2.4 st
prei = 1.8 w89
zilverui, zilveruitjes, zilveruien, zilverui zoetzuur, zilveruitjes zoetzuur, amsterdamse uien = 4

# Wortels en knollen
knolselderij = 2 s2.25
selderijknol = 2 s2.25
pastinaak, pastinaken = 2.3
schorseneer, schorseneren = 2.4
aardpeer, aardperen, topinamboer, topinambour, jeruzalem artisjok = 2.6
koolraap = 1.6
koolrabi = 1.9 s0.85
meiraap, meiraapjes, meiknol, meiknolletjes, raap, raapjes, knolraap, meiknolletje = 3.2
peterseliewortel, wortelpeterselie = 4.3
rode biet, rode bieten, biet, bieten, kroten, gekookte rode bieten hanos = 1
gele biet, gele bieten, chioggia biet, chioggia bieten = 2
rettich, daikon, rammenas, witte rammenas = 2.2 st
radijs, radijsjes, radijzen = 2.8
mierikswortel, verse mierikswortel, mierik = 11
gember, verse gember, gember rasp, geraspte gember, djahe = 4
crosne, crosnes = 57
cassave, maniok, maniokwortel = 3.5

# Kool
bloemkool = 3 s2.50
bloemkoolroosjes = 3
romanesco = 3.5 st
broccoli, broccoliroosjes = 2.7
bimi = 10
witte kool = 0.8
rode kool = 1
groene kool, savooiekool, savooikool, kool savooie = 1.6
spitskool = 1.8
chinese kool = 1.7 st
paksoi = 1.2 st
boerenkool = 2.9
palmkool, cavolo nero = 6
spruitjes, spruiten = 2.3
zuurkool, zuurkool nat = 2

# Bladgroente en sla
spinazie, wilde spinazie, bladspinazie = 6
babyspinazie, baby spinazie = 8
andijvie = 3
witlof = 3.6
roodlof, radicchio = 14
veldsla = 16
rucola, raketsla = 6.7
waterkers, witte waterkers = 2 st
postelein = 9
raapstelen, raapsteeltjes = 4.9
ijsbergsla = 1.3 st
kropsla, kropandijvie, boterblad = 1.7 st
little gem = 0.4 st
romeinse sla, bindsla, romaanse sla, sla romaine, sla romeinse = 1.7 st
eikenbladsla, lollo rosso, lollo bianco, rode sla = 1.8 st
frisee, frisée, friseesla, frisée sla, krulandijvie = 2.1 st
mesclun, mesclune, gemengde sla, slamix = 8.4
zeekraal = 18
zeesla = 27
bleekselderij, bleekselderie, stengel bleekselderij = 6 s2.05
venkel, venkelknol = 2.9
artisjokbodem, artisjokbodems = 7.5
mini artisjok, kleine artisjok = 0.85 st
artisjok, artisjokken = 5 st
snijbiet = 10
zuring = 39

# Vruchtgroente
tomaat, tomaten, tomaat gewoon, tomaten gewoon = 2.1 w123
trostomaat, trostomaten = 3.5 w123
vleestomaat, vleestomaten, coeur de boeuf tomaat, coeur de boeuf, kannibaaltomaat = 5.2
cherrytomaat, cherrytomaten, cherrytomaatjes, kerstomaat, kerstomaatjes, rivolo cherrytomaatjes, dadel-cherrytomaten = 7
san marzano, pomodori, pruimtomaat, pruimtomaten, san marzano-tomaat = 3.2
rode paprika, rode paprika's, paprika, paprika's, paprika rood = 5 w119
gele paprika, gele paprika's, paprika geel, paprika oranje, oranje paprika = 8 w119
groene paprika, groene paprika's, paprika groen = 4.6 w119
puntpaprika, puntpaprika's, rode puntpaprika = 6.5
komkommer, komkommers = 1.9 s0.85
aubergine, aubergines = 3
courgette, courgettes = 2.2 s0.75
gele courgette = 4.7 st
pompoen, flespompoen, butternut, butternutpompoen, hokkaido, hokkaidopompoen, hokkaido-pompoen, reuzenpompoen, vijgenbladpompoen = 1.6
avocado, avocado's = 8.8 w201
rode peper, rode pepers, rode chilipeper, spaanse peper, pepers, chili, chili pepers, chilli s, balinese chili s, groene chilipepers, groene spitspepers = 11
groene peper, groene pepers = 8
jalapeno, jalapeño, jalapeno pepers, galapeno pepers = 9.7
okra = 5.5
mais, maïs, maiskorrels, suikermais, suikermaïs, zoete maïskorrels, gele maïs, maïskorrels, witte maïs = 2.9
maiskolf = 1.5 st
kousenband = 23

# Bonen, erwten en asperges
sperziebonen, sperzieboon, haricots verts, haricot verts, haricot vert, zeer fijne sperziebonen = 7
snijbonen, snijboon = 6
doperwt, doperwten, erwten, tuinerwten, zoete doperwten, groene erwt = 3
verse doperwten = 18
peul, peulen, peultjes, sugarsnaps = 9.6
tuinboon, tuinbonen, tuinbonnen = 5
edamame, edamamebonen = 5.2
groene asperge, groene asperges = 12
tauge, taugé, sojaspruiten = 3.5
kikkererwt, kikkererwten, gedroogde kikkererwten, gewelde kikkererwten, pedrosillano kikkererwten = 2.8
witte boon, witte bonen, cannellini bonen, witte haricotboon = 2.7
bruine boon, bruine bonen = 4.5
linzen, beluga linzen, belugalinzen, groene linzen, zwarte linzen = 4
rode linzen = 3

# Paddenstoelen
champignon, champignons, witte champignon, witte champignons, hollandse champignons, gekweekte paddestoelen, paddestoel, paddenstoel, paddenstoelen, bruine champignon = 4
kastanjechampignon, kastanjechampignons = 4.5
portobello, portobello's = 5
oesterzwam, oesterzwammen, gewone oesterzwam = 9.7
shiitake, shiitakes, shiitake paddenstoel, xo shitakje = 11
cantharel, cantharellen, girolles, girolle = 32
eekhoorntjesbrood, porcini, cepes, cèpes = 20
gedroogd eekhoorntjesbrood = 110
enoki = 18
beukenzwam, beukenzwammen, shimeji = 17.5
king oyster, koningsoesterzwam, eryngii = 15
morille, morilles, gedroogde morilles = 49
verse morilles, gewone morielje = 125
zomertruffel, zomertruffels = 295
wintertruffel, wintertruffels, zwarte truffel, zwarte truffels, zwarte wintertruffel = 1400

# Verse kruiden
peterselie, bladpeterselie, platte peterselie = 17
bieslook = 27
basilicum = 21
dille = 23
dragon = 24
kervel = 27
koriander, korianderblad = 21
munt, kruizemunt, pepermunt, aarmunt = 16
tijm = 17.5
rozemarijn = 21
salie = 21
bladselderij, selderij, snijselderij = 16
sereh, citroengras, sereh stokken = 17.5
laos, galanga = 24

# Fruit
citroen, citroenen = 2.7 w84
limoen, limoenen = 4.5 w67
sinaasappel, sinaasappels, sinaasappelen, eetsinaasappel, sapsinaasappel, geperste sinaasappels = 2.6 w131
bloedsinaasappel, bloedsinaasappels = 3.2 w131
mandarijn, mandarijnen, clementine, satsuma = 4.5
appel, appels, elstar, jonagold, appel elstar, appel jonagold, gala appel, royal gala appel, pink lady appels = 2 w182
goudreinet, goudreinetten, kookappel = 1.6 w182
granny smith = 2.5 w182
peer, peren, conference, conference peer, williams peren, doyenne du comice peren, handperen = 2.1 w178
stoofpeer, stoofperen = 2.1
banaan, bananen = 1.9 w118
# Een hele ananas weegt 905 g (USDA)
ananas = 3.2 st w905
mango, mango's = 1.6 st
aardbei, aardbeien = 6.5
framboos, frambozen = 20
braam, bramen, gewone braam = 22
blauwe bes, blauwe bessen = 18
rode bes, rode bessen, aalbessen = 17.5
cranberry, cranberry's, cranberries, veenbessen = 11
druif, druiven, witte druiven, blauwe druiven, druif blauw, rode druif, witte druif = 6.7
pruim, pruimen = 4.9
kweepeer, kweeperen = 3.7
rabarber = 2.3
lychee, lychees = 7.3
watermeloen = 1.5
meloen, galiameloen, meloen cantaloupe, meloen kantaloep, cantaloupe meloen, netmeloen, ogenmeloen, charentais, suikermeloen = 4.3 st
kiwi, kiwi's, groene kiwi, gele kiwi = 0.9 st
kaki, kaki's, persimon = 1 st
duindoornbes, duindoornbessen = 15.5
# Een middelgrote verse vijg weegt 50 g (USDA)
vijg, vijgen, verse vijgen = 1.45 st w50
gedroogde vijgen, vijgen gedroogd = 30
passievrucht, passievruchten = 12.3
papaja, papaja's, rode papaya = 10 s3.75
yuzu, verse yuzu = 75

# Zuivel en ei
boter, roomboter, ongezouten boter, ongezouten roomboter, butter, melkerijboter, gekarnde boter = 6.4
geklaarde boter, ghee, boterolie = 7.5
melk, volle melk, boerenmelk, koemelk, melk rauwe, magere melk, halfvolle melk, koksmelk = 0.9 l d1.03
karnemelk = 1.4 l d1.03
room, slagroom, vloeibare room, volle room = 4.3 l d1.01
kookroom, lichte room = 3.3 l d1.01
creme fraiche, crème fraîche, crème fraiche = 6.7
zure room = 6.7
mascarpone = 12.5
ricotta, ricotta fresca, ricotta romana = 6.7
roomkaas, philadelphia = 9
yoghurt, griekse yoghurt, volle yoghurt, magere yoghurt, halfvolle yoghurt, milde yogurt, roomyoghurt, griekse volle yoghurt, griekse magere yoghurt, yoghurt bulgaarse volle = 3
kwark, magere kwark, volle kwark, halfvolle kwark = 3.6
parmezaan, parmezaanse kaas, parmigiano reggiano, parmigiano, parmazaanse kaas, parmazaansekaas = 24
mozzarella = 13
burrata = 17
gorgonzola, blauwschimmel gorgonzola = 13.5
manchego = 19.5
geitenkaas, zachte geitenkaas, geitenkaas jong = 17.5
oude kaas = 16.5
cheddar = 7.5
ei, eieren, scharrelei, scharreleieren, kippenei, kippeneieren, maisei, maiskippeneieren, kippenei mais = 0.25 st w50
eidooier, eidooiers, eigeel, dooier, dooiers, kippe-eigeel, kippeneidooier, vloeibaar eigeel = 12 s0.20
eiwit, eiwitten, kippeneiwit, ei-eiwit = 4.3 s0.14
magere melkpoeder, mager melkpoeder, melkpoeder, mmp = 11.5

# Voorraad
wit brood, witbrood, casino wit, casinobrood, korst loos witbrood = 2.9
visfond, visbouillon, fumet, fumet de poisson = 6.7 l
kalfsfond = 18.3 l
# Dashi uit concentraat: 1 tot 2% verdunnen volgens de verpakking; met 2% gerekend
dashi, kombu dashi = 0.37 l
bloem, tarwebloem, patisseriebloem, patentbloem, tarwemeel = 1.5
zelfrijzend bakmeel, bakmeel zelfrijzend = 1.5
semola, griesmeel, gries, tarwegries, tarwegriesmeel, griesmeel tarwe, harde tarwe griesmeel, gebroken harde tarwe = 4
maizena, maiszetmeel, maïzena, maïszetmeel, cornstarch = 3.6
aardappelzetmeel = 3
rijstmeel, rijstbloem, rijstebloem, rice flower, rijstmeel volkoren, volkoren rijstmeel = 5.3
amandelmeel, amandelpoeder, amandelbloem = 17.5
panko = 5.6
paneermeel, broodkruim, hardbroodpoeder = 2.3
suiker, kristalsuiker, fijne kristalsuiker, witte suiker, geraffineerde suiker, sacharose, suikerbietsuiker = 1.3
poedersuiker = 2.4
basterdsuiker, witte basterdsuiker, bruine basterdsuiker, lichte basterdsuiker, donkere basterdsuiker, bruine suiker = 2.3
rietsuiker, ruwe rietsuiker, bruine rietsuiker, ongeraffineerde rietsuiker, ongeraffineerde suiker, blonde suiker, cassonadesuiker = 2.7
honing, vloeibare honing, bloemenhoning, honig = 9 d1.43
glucose, glucosestroop, glucosesiroop, glucose d21 = 7.2
suikerstroop = 2.1
fructose, vruchtensuiker = 14
inuline = 11
# Emulgator E471 (mono- en diglyceriden), zoals voor ijs: rond € 28 per kilo
emulgator, ijsemulgator, glicemul, emulgator+ = 28
cacaopoeder, cacao poeder, cacao poeder puur = 15
# Kant-en-klare ijsstabilisator (zoals Cremodan): rond € 52 per kilo bij de banketgroothandel
ijsstabilisator, cremodan, bindmiddel cremodan, bindmiddel roomijs, bindmiddel sorbet, cremodan se, cremodan warm, cremodan ice pro = 52
amandelpasta, amandel pasta = 17
invertsuiker = 8.7
ahornsiroop = 37 l d1.33
zout, zeezout, keukenzout, fijn zout, geraffineerd zout, gejodeerd zout, steenzout, salt, ongeraffineerd zeezout = 1.7
gelatine, gelatineblaadjes = 47
agar agar, agar-agar, agar = 125
xantana, xanthaan, xanthaangom, xantaan, xanthan, xantaangom = 70
bakpoeder = 9.5
gist, verse gist, bakkersgist = 2.8
olijfolie, extra vierge olijfolie, ongeraffineerde olijfolie = 7.2 l d0.91
zonnebloemolie, olie zonnebloem, sunflower oil, neutrale olie, olie, high oleic zonnebloemolie, ontgeurde zonnebloemolie = 2.1 l d0.92
arachideolie, pindaolie, arachide olie = 4.5 l d0.91
koolzaadolie, raapzaadolie, canola olie = 6 l d0.92
druivenpitolie, druiven pit olie = 6 l d0.92
sesamolie = 6.6 l d0.92
natuurazijn, azijn, witte azijn, azijn - witte, alcoholazijn, tafelazijn, vinegar = 0.7 l d1.01
witte wijnazijn, wijnazijn = 2.1 l d1.01
rode wijnazijn = 2.3 l d1.01
balsamico, balsamicoazijn, aceto balsamico = 8.5 l d1.08
cabernet sauvignon azijn, cabernet sauvignonazijn, cabernet azijn, azijn cabernet sauvignon, azijn cabernet, cabarnet sauvignon azijn, cabarnet azijn = 19.7 l d1.01
chardonnay azijn, chardonnayazijn, chardonney azijn = 25.6 l d1.01
rijstazijn, sushi azijn, sushiazijn, suhsi azijn, sushi vinegar = 4.8 l d1.01
appelciderazijn, appelazijn = 7.4 l d1.01
sherryazijn = 9.5 l d1.01
sojasaus = 4.5 l d1.08
mirin = 6.5 l
sake = 13.7 l d0.98
vissaus = 5.7 l
oestersaus = 10
ketjap, ketjap manis = 4.2 l
worcestersaus, worcestershire saus, worchester, worschester saus, worcestershiresaus = 18 l
mosterd, dijon mosterd, dijonmosterd, mosterd grof, limburgse mosterd = 5.2
mayonaise = 2.6
tomatenpuree = 3.6
gepelde tomaten, tomaten uit blik, tomatenblokjes, tomaat pak, tomaten pak, tomaten hele, gepelde hele tomaten, geplette tomaten, tomatenpulp = 2.4
kokosmelk = 3.5 l d1
kokosroom = 3.8 l d1
rijst, pandanrijst, witte rijst, langkorrelige rijst, langkorrelige thaise rijst, rijst basis, thaise rijst, parboiled rijst, gebroken rijst, panda rijst, hom mali = 2.6
basmatirijst, langkorrelige basmatirijst, witte basmatirijst = 4.9
sushirijst = 1.8
risottorijst, arborio, carnarolirijst = 4.5
couscous, bulgur, fijne bulgur, tarwe gebroken bulgur, couscous volkoren = 2.7
parelcouscous = 5.4
polenta, polenta meel, maïsgrits, geel maïsmeel, maismeel, maïsmeel, gemalen maïs, wit maïsmeel = 2.5
gnocchi = 4.2
witte wijn, droge witte wijn = 2.2 l d1
rode wijn = 2.2 l d1
rode port, port, witte port = 10.3 l
madeira = 11.7 l
cognac = 24 l d0.94
citroensap, citroensap sicilie = 4 l d1.03
limoensap = 6 l d1.03
sinaasappelsap, sinaasappelsap zonder vruchtvlees = 3.9 l d1.04
appelsap, groene appel sap gezeefd! = 2.3 l d1.04
kappertjes, kappertje = 10.8
kalamata olijven, zwarte olijven, olijven, groene olijven = 6.3
pure chocolade, donkere chocolade, chocolade puur, pure chocolade chips, chocostukjes, choco, chocolade = 13
melkchocolade, callebaut melk chocolade, chocolade melk = 12
witte chocolade, witte chocolade cw2 = 11
cacaoboter = 25
amandel, amandelen, amandel zonder vlies, geroosterde amandelen, gemalen amandelen = 17.5
amandelschaafsel, amandelstukjes, amandelschilfers = 27
hazelnoot, hazelnoten, hele gegrilde hazelnoten = 29
walnoot, walnoten, gepelde walnoot = 21
pistache, pistachenoten, pistache pitten, pistachepitten, pistachenootjes = 51
pijnboompitten = 44
cashewnoten, cashew, cashews = 16
pecannoten, pecannoten gebrand, pecannoten ongebrand = 30
pinda, pinda's, geroosterde pinda's, zoute pinda's, pinda's dry roasted, aardnoten dry roasted, geroosterde germalen pinda's = 8.9
sesamzaad, wit sesamzaad, witte sesam = 11.8
zwart sesamzaad = 12
pompoenpitten = 9
zonnebloempitten = 6
amandelspijs = 10.4
rozijnen, krenten, krent = 13.6
dadel, dadels, deglet nour dadels = 9.7
gedroogde abrikozen = 19
kastanje, kastanjes = 19.5
vanillestokje, vanillestokjes, vanillepeul, vanillepeulen, vanille stok, vanillestok, vanille merg, vanillemerg = 600
peperkorrels, zwarte peper, zwarte peperkorrels, peper, gemalen peper = 37
witte peper = 41
laurier, laurierblad, laurierblaadjes = 37
paprikapoeder, pimentón de mallorca = 25
gerookt paprikapoeder, gerookte paprikapoeder, pimentón de la vera = 40
kerriepoeder, kerrie, curry poeder, hot curry = 15.5
kurkuma = 19
komijn, komijnpoeder, gemalen komijn, komijnzaad, djintan = 34
korianderpoeder = 21
korianderzaad = 14
venkelzaad = 21
mosterdzaad = 10.7
nootmuskaat = 46
fleur de sel = 17.8
kaneel, kaneelpoeder, gemalen kaneel, kaneel gemalen, kaneel granulees, kaneel granules = 20
tonkaboon, tonkabonen, tonkaboon poeder = 125
matcha, matchapoeder, matcha poeder = 46
# Rozenwater is water met een beetje rozenolie: 1 g per ml
rozenwater = 5.7 l d1
steranijs = 43
kardemom, kardemom peulen, kardemon peulen, kardemomzaden, cardemon poeder = 135
kruidnagel = 60
cayennepeper, rode cayennepeper, cayennepeper rood = 21
jeneverbes, jeneverbessen = 33
saffraan = 3300
nori, nori vellen = 0.42 st
roze peper = 76
szechuanpeper, cichuan peper, huajiao = 121
ras el hanout = 36
vijfkruidenpoeder, 5 spice poeder = 58
speculaaskruiden, speculaaspoeder = 35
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
kokos, geraspte kokos, kokosrasp, kokosschilfers = 17
havermout, volkoren haver, volkorenhavermeel, havermeel, havermeel volkoren, haver = 3.6
kikkererwtenmeel = 4.8
tapioca, tapiocameel, tapiocazetmeel = 3.9
parelgort, gort, parelgerst = 2.5
orzo = 4.6
fregola = 6.8
amarant = 5.3
kataifi, kadayıf = 12.6
filodeeg, filo = 14
lijnzaad, bruin lijnzaad, geel lijnzaad = 4.9
tahin, tahini, sesampasta = 10.6
miso, witte miso, shiro miso, miso rood = 11
sambal, sambal oelek = 5.2
trassi, trasi = 47
ponzu = 9.8 l
kombu, kombu vellen = 150
bonito, bonitovlokken, katsuobushi = 90
wakame, goma wakame = 3.7
tabasco = 50 l
tofu = 3.7
kokosolie = 13 l d0.92
hazelnootolie = 32 l d0.92
walnootolie, walnotenolie = 22 l d0.92
sojaolie = 2.8 l d0.92
hazelnootpasta = 33
pistachepasta, pistach pasta = 89
augurk, augurken, cornichon, cornichons, augurk zoetzuur, augurk zuur, augurken op azijn = 5
ketchup, tomatenketchup = 4.1
amaretto = 17.3 l
cointreau = 27.6 l
grand marnier, grand magnier = 28.5 l
# Sterke drank van 40%: 27,8 g per fl oz (USDA), dus 0,94 g per ml
rum, bruine rum = 12.5 l d0.94
wodka, vodka, vodka goedkoop = 16 l d0.94
gin = 17.5 l d0.94
whisky, whiskey = 19 l d0.94
pernod = 21 l
noilly prat = 19.3 l
limoncello = 18 l
calvados = 26 l
# Wijn en mousserende wijn: 147 g per 5 fl oz (USDA, tafelwijn), dus ongeveer 0,99 g per ml
champagne = 34 l d0.99
cava, cava brut = 6.7 l d0.99
prosecco = 7.9 l d0.99
# Tonic: 366 g per 12 fl oz (USDA)
tonic = 2 l d1.03
ginger ale = 2 l d1.03
ginger beer, gemberbier, gember beer = 5.9 l d1.03
# Siroop met ongeveer 60% suiker weegt 1,3 g per ml
kokossiroop, kokos siroop, kokos monin = 10 l d1.3
gembersiroop, gember siroop = 6.2 l d1.3
sojamelk = 2.3 l d1.03
havermelk, havermelk oatly = 2.3 l d1.03
amandelmelk = 3 l d1
frambozenpuree, framboos puree, framboos coelie, lg framboos couli = 14
aardbeienpuree, aardbei puree, aardbei coelie, aardbeien coulis van boiron = 8.7
mangopuree, mango puree, mango coelie = 10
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
witte perzikpuree, witte perzik puree, perzikpuree, perzik coelie, gele perzik puree = 8.8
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
passievruchtpuree, passievrucht puree, passie puree, passiepuree, passievruchtjus, passievruchtsap, passievrucht coelie, passie coulis boiron = 11
perenpuree, peer puree, peer coelie = 8.4
citroenpuree, citroen puree = 8.3
kersenpuree, kersen puree, zure kers puree, zure kersen puree, zure kers coelie = 15.5
abrikozenpuree, abrikoos puree, abrikoospuree = 9.2

# Aangevuld op 24 december 2026: granen, meel en zaden
quinoa, witte quinoa, zwarte quinoa, rode quinoa = 8
zilvervliesrijst, volkoren rijst, volkorenrijst, langkorrelige zilvervliesrijst, biozilvervliesrijst, volkoren basmati rijst, volkoren ronde rijst, halfvolkoren ronde rijst = 4
wilde rijst, zwarte wilde rijst = 25
zwarte rijst = 9
rode rijst, rode cargo rijst = 7.2
kleefrijst, plakrijst = 2.5
jasmijnrijst = 3.5
gepofte rijst, rice crisps = 15.5
rijstvlokken = 8.3
boekweit, boekweitgrutten, boekweitgrut = 3.6
boekweitmeel, volkoren boekweitmeel = 5.6
gierst, gierstkorrels = 4
roggemeel, volkoren roggemeel = 3.5
volkorenmeel, volkorentarwemeel, tarwemeel volkoren, tarwevolkorenmeel = 1.8
freekeh = 8.2
popcornmais, popcorn mais = 2.8
cornflakes = 5.4
maanzaad, blauw maanzaad = 18.5
chiazaad, chia, witte chiazaad = 11
hennepzaad = 14.5
nigellazaad, nigelle, nichella zaad, zwarte komijn = 17
droge gist, gedroogde gist, instantgist = 11.5

# Peulvruchten
kidneybonen, kidneyboon, rode kidneybonen, rode bonen = 2.5
zwarte bonen = 3.3
borlotti bonen, borlottibonen, borlotti = 2.9
mungbonen, mungboon = 3.8
spliterwten, spliterwt, groene spliterwten, gele spliterwten = 2.3
kapucijners = 4.2

# Pasta, deeg en brood
pasta, spaghetti, penne, tagliatelle, droge pasta = 3
bucatini = 5.5
orecchiette = 5
lasagnebladen, lasagnevellen, lasagneblad = 6.8
tortellini = 7.2
mie, mienestjes, eiermie = 4
bami = 1.7
udon, udonnoedels = 2.8
soba, sobanoedels = 6.4
mihoen = 5.3
rijstnoedels = 7.2
loempiavellen, loempiavel = 6.2
bladerdeeg = 4
roomboterbladerdeeg, roomboter bladerdeeg = 7
pasteitje, pasteitjes, pasteibakje, pasteibakjes, roomboterpasteibakje = 0.35 st
croissant, croissants = 0.6 st w70
brioche, briochebrood = 10
roggebrood = 4
naan, naanbrood = 0.5 st
pitabrood, pita = 0.55 st w80
taco schelpen, tacoschelpen = 17
tortilla, tortillawrap, wrap, wraps, tarwetortilla = 0.35 st
tempurameel, tempurabeslag, tempura = 4.3
ontbijtkoek = 4
speculaas, speculaasjes, speculaaskoeken, speculaas koeken = 15
bitterkoekjes, amaretti = 8
pepernoten, strooigoed = 4.2
oreo, oreo koekjes, oreo crumbs = 11.5
bastogne, bastogne koeken = 8.7
feuilletine, paillete feuilletine = 12.5
pretzel, pretzels = 13

# Groente
knolkervel = 19
bakbanaan, bakbanaan rijp, bakbananen = 4
lotuswortel = 11
waterkastanje, waterkastanjes = 6
palmharten, palmhart = 9
oca, oca klaverzuring = 14.5
artisjokharten, artisjokhart = 4.5
jackfruit = 4.7
alfalfa, alfalfa kiemen = 14
tuinkers = 0.75 st
kimchi = 11
zongedroogde tomaat, zongedroogde tomaten, zongedroogde tomaten olie = 9
gebakken uitjes, gebakken ui, krokante uitjes = 5
zwarte knoflook = 84
wasabi, wasabipasta = 46
wasabipoeder = 9.4
piccalilly = 5

# Kruiden en specerijen
lavas, maggikruid = 26
bonenkruid = 26
citroenmelisse = 26
shisoblad, shisoblaadjes = 0.25 st
shiso, shiso cress, shiso purple = 1.6 st
limoenblad, limoenblaadjes, kaffir limoenblad = 20
gedroogde oregano, oregano = 13
marjolein = 118
piment, pimentbessen = 72
sumak = 55
zaatar, za'atar = 22.5
gochugaru, gochugaru peper, chili poeder gochugaru = 23
chilivlokken, chili flakes = 27
karwij, karwijzaad = 27
fenegriek, fenegriekzaad = 19
anijszaad = 36
selderijzout, selderij zout = 8.7
knoflookpoeder = 22
foelie = 155
foeliepoeder = 100
kaneelstokje, kaneelstokjes, kaneelstok, kaneelstokken = 105
lange peper = 94
vadouvan = 115
cajunkruiden, cajun = 14
provençaalse kruiden, provencaalse kruiden = 24
italiaanse kruiden = 28
harissa = 14
chimichurri = 18
himalayazout, himalayazeezout, himalaya zout = 12
furikake = 72
shichimi togarashi, shichimi = 125
hibiscus, hibiscusbloem = 85
lavendel, lavendelbloem = 160
zoethout, zoethoutwortel = 50
zoethoutpoeder, zoethout poeder = 32
kemirinoot, kemirinoten, kemiri noot, kerimi noten = 15.5
rookaroma = 46

# Fruit
nectarine, nectarines = 7.3 w142
granaatappel, granaatappels = 2.65 st
granaatappelpitten, granaatappelpitjes = 12
grapefruit, rode grapefruit, witte grapefruit, grapefruits = 0.8 st
pomelo, gele pomelo, rode pomelo = 2.8 st
bergamot = 6.5
kumquat, kumquats = 13.5
cactusvijg, cactusvijgen = 13
kruisbes, kruisbessen, stekelbes = 14
zwarte bes, zwarte bessen = 11
zure kersen, zure kers, morellen, morellen ontpit = 17.5
moerbei, moerbeien, moerbeibessen = 18.5
bosvruchten, bosvruchtenmix, rood fruit = 8.5
kokosnoot, kokosnoten, cocosnoot = 1.1 st
medjool dadels, medjool dadel = 14
gojibessen, gojibes = 20
gevriesdroogde framboos, gevriesdroogde frambozen = 140
amarena kersen, amarena, amarenakersen = 15
appelmoes = 1.9
appelcompote = 3

# Noten
macadamia, macadamianoten, macadamianoot, macademianoten = 24
gemengde noten, notenmix, luxe noten mix, noten = 9

# Zoetwaren en patisserie
agavesiroop, agave siroop = 8 d1.35
melasse, rietsuikermelasse = 8.8
palmsuiker, arenga bossuiker = 7.4
kandijsuiker = 4.8
geleisuiker = 3.2
maltose = 4.7
knettersuiker = 22.5
karamelsaus, caramelsaus, karamel saus = 13
dulce de leche, dulche de leche = 17.5
praliné, praline, hazelnootpraliné, amandelen-hazelnotenpraliné = 20
nougatine = 13.7
cacaonibs = 23
ruby chocolade, ruby choco = 18
nutella = 9
pindakaas = 5
marshmallow, marshmallows = 9.3
gelatinepoeder = 28
guargom, guarpitmeel = 36
lecithine, lecite = 113
gellan = 370
iota, iota (texturas) = 129
kappa = 158
calcic = 45
citras, citras (texturas) = 50
vanille-extract, vanille extract, vanilleextract, bourbon vanille-extract = 64 l
ouwel, ouwel vellen = 0.17 st
walnotenpasta, walnootpasta = 33

# Olie, azijn en sauzen
rijstolie = 4.1 l d0.92
maïsolie, maisolie = 3.6 l d0.92
avocado-olie, avocado olie = 34 l d0.92
pompoenpitolie, pompoenpit olie = 42 l d0.92
amandelolie = 57 l d0.92
chiliolie = 26 l d0.92
truffelolie = 72 l d0.92
dragonazijn, dragon azijn = 6.8 l d1.01
frambozenazijn, framboos azijn = 5.7 l d1.01
champagneazijn = 2.8 l d1.01
tamari = 10.3 l d1.08
sriracha = 5.6 l
hoisin, hoisinsaus = 4.4
currypasta, curry pasta, rode currypasta, groene currypasta, gele currypasta, thaise curry pasta, rode curry pasta, groene curry pasta, thaise gele curry, yellow thai curry, groene curry massa, curry massa = 10
tamarindepasta, tamarinde pasta = 15
tamarinde = 11
satésaus, satesaus = 4
hummus = 7
pesto, basilicumpesto, basilicum pesto = 11.5
tapenade = 13
aioli = 9
remouladesaus, remoulade = 5
bearnaisesaus, bearnaise = 8.3 l
hollandaisesaus, hollandaise = 5.6 l
verjus = 14 l
oranjebloesemwater = 5.4 l d1

# Bouillon en fond
kippenbouillon, gevogeltebouillon = 7.1 l d1
runderbouillon, rundvleesbouillon, runderbuillon = 7.4 l d1
groentebouillon = 8.5 l d1
wildfond = 7.2 l d1
demi glace, demi-glace = 12 l
kalfsjus, jus de veau = 13.5
bouillonpoeder, kippenbouillonpoeder, groentebouillonpoeder, runderbouillonpoeder = 26

# Zuivel en ei
geitenmelk, volle geitenmelk, volle geitemelk = 2.4 l d1.03
geitenyoghurt, volle geitenyoghurt = 2.9
schapenyoghurt = 3.8
kefir = 2.4 l d1.03
vanilleyoghurt, vanilleyoghurt halfvol, vanilleyoghurt mager, halfvolle vanilleyoghurt = 1.9
vanillevla, vla = 1.9
koffiemelk = 2.4 l d1.07
gecondenseerde melk, melk gecondenseerde = 7.1
clotted cream = 23
chocolademelk = 1.7 l
sojayoghurt = 4.3
vanille-ijs, vanilleijs, roomijs vanille, vanille roomijs = 3 l
kwartelei, kwarteleitje, kwarteleitjes, kwarteleieren = 0.18 st w10
heel ei vloeibaar, vloeibaar heel ei, vloeibaar ei = 5.2

# Kaas
jonge kaas, jong belegen kaas, goudse kaas, gouda, belegen kaas = 11.6
boerenkaas = 18
komijnekaas, komijnenkaas = 11.5
fenegriekkaas = 13
feta = 15
brie = 13
brie de meaux = 22.5
camembert = 14
camembert de normandie = 20
grana padano = 20
pecorino, pecorino romano = 21.5
gruyère, gruyere, le gruyère = 36
comté, comte, comté aoc = 25
beaufort = 41
emmentaler, emmental = 15.4
blauwe kaas, blauwschimmelkaas, blauwschimmel kaas = 17
danish blue = 20
bleu d'auvergne = 16.5
fourme d'ambert = 17
stilton, blue stilton = 26
roquefort, roquefort kaas, blauwschimmel roquefort = 24
saint agur = 29
halloumi, challoumi = 14.5
buffelmozzarella, mozzarella di bufala, buffel mozzarella = 18
taleggio = 14.6
provolone = 14
raclette, raclettekaas, raclette de savoie, raclette du valais = 21
raclette suisse = 30
reblochon, reblochon fermier = 26
munster, petit munster = 18
morbier = 21
chaource = 22
livarot = 28
pont-l'évêque, pont-l’évêque = 23.5
tomme de savoie = 25.5
epoisses, époisses = 32
langres = 31
maroilles = 28
selles-sur-cher = 49
crottin de chavignol, chavignol = 3.1 st
appenzeller = 34
tête de moine, tete de moine = 26
vacherin mont d'or, mont d'or, vacherin du haut-doubs, mont d’or = 26
fontina = 23.5
scamorza = 17
robiola = 30
idiazábal, idiazabal cheese, idiazabal = 30
port salut = 13
kernhem = 19.7
délice de bourgogne = 21
ricotta salata = 13
mimolette = 32
schapenkaas = 19
oude schapenkaas = 21
paneer = 8.3

# Vis, schaal- en schelpdieren
noordse garnalen, noorse garnaal, noorse garnalen = 17
victoriabaars, victoriabaarsfilet, nijlbaars = 16
meerval, meervalfilet = 15.5
kabeljauwlever = 27
zalmeitjes, zalmkuit = 210
slak, slakken, escargots, escargot = 40
kikkerbil, kikkerbillen = 13
vissticks, visstick = 6
kingfish, kingfishfilet, yellowtail kingfish = 37

# Vlees en vleeswaren
chateaubriand = 58
kalfsribeye, kalfsrib-eye = 30
kalfsriblap, kalfsriblappen = 19
kalfspoulet = 19
kalfsrollade = 27
kalfsnier, kalfsnieren = 4.35 st
kalfshersenen = 5.75 st
runderrollade = 22
rundervink, rundervinken = 12.5
slavink, slavinken = 12
t-bone steak, runder t-bone steak, t-bone = 33
tomahawk, tomahawk steak = 35
varkensoester, varkensoesters = 12
varkensribkarbonade, varkenshaaskarbonade, ribkarbonade, haaskarbonade, varkenskotelet, varkenskoteletten = 9
casselerrib = 10.5
varkensfricandeau = 9.3
varkensfiletlapje, varkensfiletlappen, varkensfiletlapjes = 10.5
varkenshamlap, varkenshamlappen, hamlap, hamlappen = 10
varkenspoulet = 10.8
varkensschouderlap, varkensschouderlappen = 9
shoarmavlees, varkensshoarmavlees, shoarma = 10.5
schnitzel, varkensschnitzel = 12
zuurkoolspek = 11.6
kipshoarma = 11.5
kippenhart, kippenharten = 4.8
kippenvel = 2.5
kipnek, kippennek, kippennekken = 3
kiprollade = 15.5
kangoeroe, kangoeroefilet, kangoeroevlees, kangaroovlees, kangaroo = 16.5
eendenkarkas, eendenkarkassen = 4
döner, dönervlees = 11
merguez, merguezworst = 18
salami = 13.5
prosciutto, prosciutto crudo = 18
pastrami = 20
rookvlees, runderrookvlees = 24.5
leverworst = 6.5
bloedworst = 6.5
balkenbrij = 11

# Dranken
koffie, koffiebonen = 20.5
gemalen koffie, filterkoffie = 17
rooibos, rooibos thee, rooibosthee = 54
cola = 2.2 l
red bull = 5.3 l
bronwater, mineraalwater = 1.5 l d1
bruiswater, spa rood = 1.5 l d1
ijsblokjes, ijsklontjes, crushed ice = 1.2
kokoswater, kokosnootwater = 3.5 l
tomatensap = 1.4 l
ananassap = 2.7 l
cranberrysap = 2 l
rode druivensap, druivensap = 2.2 l
grapefruitsap = 2.6 l
bietensap = 4 l
wortelsap = 4.2 l
kersensap = 8.2 l
gembersap = 11 l
yuzusap, yuzu sap = 50 l d1.03
bier, pils = 2.2 l d1
cider, appelcider = 8.2 l d1
riesling = 9 l d0.99
sauternes = 30 l
marsala = 10.5 l
sherry, medium sherry, fino sherry = 7 l
pedro ximénez, pedro ximenez = 11.7 l
vermout, vermouth, rode vermout, witte vermout = 10.6 l
brandy = 14.5 l d0.94
bourbon = 22 l d0.94
witte rum = 13 l d0.94
tequila = 22 l d0.94
mezcal = 45 l d0.94
cachaça, cachaca = 23 l d0.94
grappa = 30 l
pisco = 26 l
armagnac = 27 l d0.94
kirsch, frambozen eau de vie = 35 l
jenever = 12.5 l
absint, absinth = 33 l
campari = 21.3 l
aperol = 15.8 l
amaro = 22 l
lillet = 17.5 l
crème de cassis, creme de cassis = 16 l
baileys = 17 l
kahlúa, kahlua, koffielikeur = 21.5 l
tia maria = 18.5 l
malibu = 15.8 l
triple sec, curaçao = 19 l
blue curaçao, blue curacao = 16.6 l
likeur 43, licor 43 = 19.5 l
frangelico = 23.8 l
galliano = 31.6 l
drambuie = 30 l
strega, stega likeur = 34 l
bénédictine = 31.4 l
sambuca = 19.5 l
pisang ambon = 15.5 l
vlierbloesemlikeur = 16 l
kaneellikeur, kaneel likeur = 23.5 l
advocaat, eierlikeur = 11 l
glühwein = 4.5 l d1
boerenjongens = 15
grenadine = 9.5 l d1.3
vlierbloesemsiroop, vlierbloesem siroop = 11 l d1.3
siroop, monin siroop, lycheesiroop, watermeloensiroop, pumpkinspice van monin, monin aardbei siroop, violetsiroop = 14.5 l d1.3
cocktailbitter, angostura, angostura bitter = 66 l
# Overig, zelfde ronde (abrikoos: diepvries, buiten het seizoen)
abrikoos, abrikozen = 8.5
pinda's in de dop, pinda in de dop = 5
acaciahoning = 10 d1.43
chutney, mangochutney = 10
relish = 9.5
rösti, rosti = 2.8
seitan = 10
lamsvlees, lamspoulet, lamsgoulash = 21.8
schaaldierenbouillon, schaaldierenfond = 13.3 l d1
dulse = 143
bananenblad = 24
chipotle, gedroogde chipotle = 67
tapiocaparels, tapioca parels, tapioca parels droog = 4.9
zuurdesembrood, zuur desem brood = 4
zoete dessertwijn, zoete dessert wijn = 13 l
kippenbouillonpasta, kippenbouillon pasta = 21.5
fior di latte = 13
wilde eend = 8.8 st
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
