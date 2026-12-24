// Gewone ingrediënten die nog niet in de Savour-lijst stonden (24 december 2026), in vijf talen met hun allergenen.
// Een regel: allergenen (van de 14) | nl | en | de | es | fr. Binnen een taal: hoofdnaam; andere namen.
// Samengestelde producten krijgen wat er gewoonlijk in zit: liever een allergeen te veel dan te weinig.
// Draaien: node tools/ingredienten-aanvulling.mjs → supabase/2026-12-24-ingredienten-aanvulling.sql.
// De Nederlandse namen staan bij de vertalingen als andere naam: zo krijgen die dezelfde richtprijs.
import fs from 'node:fs';
import vm from 'node:vm';

export const LIST = `
gluten | pasta; droge pasta | pasta; dried pasta | pasta; teigwaren; nudeln | pasta seca; pasta | pâtes; pâtes sèches
gluten | spaghetti | spaghetti | spaghetti | espaguetis; espagueti | spaghettis; spaghetti
gluten | penne; penne rigate | penne; penne rigate | penne | macarrones; penne | penne
gluten,ei | tagliatelle | tagliatelle | tagliatelle; bandnudeln | tagliatelle; tallarines | tagliatelles; tagliatelle
gluten,ei | verse pasta | fresh pasta; fresh egg pasta | frische pasta; frische nudeln | pasta fresca | pâtes fraîches
gluten,ei | lasagnebladen; lasagnevellen; lasagneblad | lasagne sheets; lasagna sheets | lasagneplatten; lasagneblätter | láminas de lasaña; placas de lasaña | feuilles de lasagne
gluten,ei | mie; mienestjes; eiermie | egg noodles; chinese egg noodles | eiernudeln; mie-nudeln | fideos de huevo; fideos chinos | nouilles aux œufs; nouilles chinoises
gluten | udon; udonnoedels | udon; udon noodles | udon; udonnudeln; udon-nudeln | udon; fideos udon | udon; nouilles udon
gluten | soba; sobanoedels | soba; soba noodles | soba; sobanudeln; soba-nudeln | soba; fideos soba | soba; nouilles soba
 | rijstnoedels; rijststicks | rice noodles; rice sticks | reisnudeln | fideos de arroz | nouilles de riz
gluten | loempiavellen; loempiavel | spring roll wrappers; spring roll pastry; spring roll sheets | frühlingsrollenteig; frühlingsrollenblätter | obleas para rollitos de primavera; masa para rollitos | feuilles pour rouleaux de printemps; galettes de rouleaux de printemps
gluten,melk | roomboterbladerdeeg; roomboter bladerdeeg | butter puff pastry; all-butter puff pastry | butterblätterteig; butter-blätterteig | hojaldre de mantequilla | pâte feuilletée au beurre; pâte feuilletée pur beurre
gluten,melk,ei | croissant; croissants | croissant; croissants | croissant; croissants | cruasán; croissant | croissant; croissants
gluten,melk,ei | brioche; briochebrood | brioche; brioche bread | brioche; brioche-brot | brioche; pan brioche | brioche; pain brioché
gluten | roggebrood | rye bread | roggenbrot | pan de centeno | pain de seigle
gluten,melk | naan; naanbrood | naan; naan bread | naan; naanbrot; naan-brot | naan; pan naan | naan; pain naan
gluten | pitabrood; pita; pitabroodje | pita bread; pita; pitta bread | pitabrot; pita; fladenbrot | pan de pita; pita | pain pita; pita
gluten | tortillawrap; wrap; wraps; tarwetortilla | flour tortilla; tortilla wrap; wheat tortilla | weizentortilla; tortilla-wrap; tortilla-fladen | tortilla de trigo; tortillas de trigo | tortilla de blé; galette de blé
 | tacoschelpen; taco schelpen; tacoschelp | taco shells; taco shell | taco-schalen; tacoschalen | conchas para tacos | coquilles à tacos; coques de tacos
gluten | tempurameel; tempurabeslag | tempura flour; tempura batter; tempura mix | tempuramehl; tempurateig | harina para tempura; masa de tempura | farine à tempura; pâte à tempura
gluten,melk | speculaas; speculaasjes; speculaaskoeken | speculoos; speculoos biscuits; speculaas biscuits | spekulatius | speculoos; galletas speculoos | spéculoos; speculoos
gluten,soja | oreo crumbs; oreokruimels | oreo crumbs; cookie crumbs | oreo-krümel; oreo krümel | migas de oreo; galleta oreo triturada | miettes d'oreo; brisures d'oreo
gluten | gebakken uitjes; gebakken ui; krokante uitjes | crispy onions; crispy fried onions; fried onions | röstzwiebeln | cebolla frita crujiente; cebolla crujiente | oignons frits; oignons croustillants
gluten | zuurdesembrood | sourdough loaf | sauerteiglaib | hogaza de masa madre; pan de masa madre | miche au levain
gluten | gyozavellen; gyozavel | gyoza wrappers; dumpling wrappers | gyoza-teigblätter; gyoza teigblätter | obleas para gyoza; obleas de gyoza | feuilles à gyoza; feuilles de gyoza
mosterd,sulfiet | piccalilly | piccalilli | piccalilli; senfgemüse | piccalilli | piccalilli
sesam | zaatar; za'atar | za'atar; zaatar | zatar; za'atar | zaatar; za'atar | zaatar; za'atar
sesam,vis,soja | furikake | furikake | furikake | furikake | furikake
soja,gluten,sesam | hoisinsaus; hoisin | hoisin sauce; hoisin | hoisinsauce; hoisin-sauce | salsa hoisin | sauce hoisin
soja,gluten | teriyakisaus; teriyaki | teriyaki sauce; teriyaki | teriyakisauce; teriyaki-sauce | salsa teriyaki | sauce teriyaki
pinda,soja,gluten | satésaus; satesaus; pindasaus | satay sauce; peanut sauce | satésauce; erdnusssauce; satay-sauce | salsa satay; salsa de cacahuete | sauce satay; sauce saté; sauce aux cacahuètes
melk,noten | pesto; basilicumpesto; groene pesto | pesto; basil pesto; green pesto | pesto; basilikumpesto; grünes pesto | pesto; pesto de albahaca | pesto; pesto au basilic; pesto vert
vis | tapenade; olijventapenade | tapenade; olive tapenade | tapenade; oliventapenade | tapenade; tapenade de aceitunas | tapenade; tapenade d'olives
ei,mosterd | aioli | aioli | aioli; knoblauchmayonnaise | alioli | aïoli; aioli
ei,mosterd | remouladesaus; remoulade | remoulade sauce; remoulade | remouladensauce; remoulade | salsa remoulade | sauce rémoulade; rémoulade
ei,melk | hollandaisesaus; hollandaise | hollandaise sauce; hollandaise | sauce hollandaise; hollandaise | salsa holandesa | sauce hollandaise; hollandaise
ei,melk | bearnaisesaus; bearnaise | béarnaise sauce; bearnaise sauce; bearnaise | sauce béarnaise; béarnaise; sauce bernaise | salsa bearnesa | sauce béarnaise; béarnaise
gluten,selderij | demi-glace; demi glace | demi-glace; demi glace | demi-glace; demi glace | demi-glace; demiglace | demi-glace; demi glace
gluten,selderij | bouillonpoeder; kippenbouillonpoeder; groentebouillonpoeder; runderbouillonpoeder | bouillon powder; stock powder | bouillonpulver; brühpulver; suppenpulver | caldo en polvo | bouillon en poudre
gluten,selderij | rundvleesbouillon | beef stock | rindfleischbrühe | caldo de ternera | bouillon de bœuf
gluten,selderij | wildfond; wildbouillon | game stock | wildbrühe; wildfond | fondo de caza; caldo de caza | fond de gibier
gluten,schaaldieren,selderij | schaaldierenfond; schaaldierenbouillon | shellfish stock; crustacean stock; lobster stock | krustentierfond; hummerfond | fondo de marisco; fondo de crustáceos; caldo de marisco | fond de crustacés
melk | schapenyoghurt | sheep's yogurt; sheep yoghurt; sheep yogurt | schafsjoghurt; schafjoghurt | yogur de oveja | yaourt de brebis; yaourt au lait de brebis
melk | vanillevla; vla | vanilla vla | vanillepudding | crema de postre de vainilla | crème dessert à la vanille
melk | vanilleyoghurt | vanilla yogurt; vanilla yoghurt | vanillejoghurt | yogur de vainilla | yaourt à la vanille
melk,soja | chocolademelk | chocolate milk | schokoladenmilch; kakaomilch | batido de chocolate; leche con chocolate | lait chocolaté; lait au chocolat
melk,ei | vanille-ijs; vanilleijs; vanille roomijs; roomijs vanille | vanilla ice cream | vanilleeis; vanille-eis | helado de vainilla | glace à la vanille; glace vanille
melk | clotted cream | clotted cream | clotted cream | clotted cream; nata cuajada | clotted cream; crème caillée
ei | kwarteleitjes; kwarteleitje; kwarteleieren | quail eggs; quail egg | wachteleier; wachtelei | huevos de codorniz; huevo de codorniz | œufs de caille; oeufs de caille; œuf de caille
ei | vloeibaar heel ei; heel ei vloeibaar; vloeibaar ei | liquid whole egg; liquid egg | flüssiges vollei; flüssigei; flüssig-ei | huevo líquido; huevo entero líquido | œuf entier liquide; œuf liquide; oeuf liquide
melk | raclettekaas; raclette | raclette cheese; raclette | raclettekäse; raclette | queso raclette; raclette | fromage à raclette; raclette
melk | reblochon | reblochon | reblochon | reblochon | reblochon
melk | morbier | morbier | morbier | morbier | morbier
melk | chaource | chaource | chaource | chaource | chaource
melk | livarot | livarot | livarot | livarot | livarot
melk | langres | langres | langres | langres | langres
melk | maroilles | maroilles | maroilles | maroilles | maroilles
melk | tomme de savoie | tomme de savoie | tomme de savoie | tomme de savoie | tomme de savoie
melk | fontina | fontina | fontina | fontina | fontina
melk | kernhem; kernhemmer | kernhem cheese; kernhem | kernhemer; kernhem | kernhem | kernhem
melk | paneer | paneer | paneer | paneer | paneer
melk | beaufort | beaufort | beaufort | beaufort | beaufort
melk | bleu d'auvergne | bleu d'auvergne | bleu d'auvergne | bleu d'auvergne | bleu d'auvergne
melk | fourme d'ambert | fourme d'ambert | fourme d'ambert | fourme d'ambert | fourme d'ambert
melk | saint agur | saint agur | saint agur | saint agur | saint agur
melk | port salut | port salut | port salut | port salut | port-salut; port salut
melk | taleggio | taleggio | taleggio | taleggio | taleggio
melk | stilton; blue stilton | stilton; blue stilton | stilton | stilton | stilton
melk | jonge kaas; jong belegen kaas; belegen kaas | young gouda; young cheese | junger gouda; mittelalter gouda | gouda joven; queso joven | gouda jeune; fromage jeune
melk | brie; brie de meaux | brie; brie de meaux | brie; brie de meaux | brie; brie de meaux | brie; brie de meaux
melk | camembert | camembert | camembert | camembert | camembert
melk | feta | feta | feta | feta; queso feta | feta
melk | pecorino | pecorino | pecorino | pecorino | pecorino
vis | kingfish; kingfishfilet; yellowtail kingfish | kingfish; yellowtail kingfish; yellowtail | gelbschwanzmakrele; kingfish | pez limón; hiramasa | sériole; kingfish
vis | victoriabaars; victoriabaarsfilet | nile perch; nile perch fillet; victoria perch | viktoriabarsch; victoriabarsch | perca del nilo; filete de perca del nilo | perche du nil; filet de perche du nil
vis | meerval; meervalfilet | catfish; catfish fillet | wels; welsfilet | bagre; siluro; pez gato | poisson-chat; silure
vis | zalmeitjes; zalmkuit | salmon roe; ikura | lachskaviar; lachsrogen; keta-kaviar | huevas de salmón | œufs de saumon; oeufs de saumon
vis,gluten | vissticks; visstick | fish fingers; fish sticks | fischstäbchen | palitos de pescado; varitas de merluza | bâtonnets de poisson; poisson pané
weekdieren | escargots; slakken; escargot | escargots; snails; snail | weinbergschnecken; schnecken | caracoles; caracol | escargots; escargot
schaaldieren | noorse garnalen; noordse garnalen; noorse garnaal | northern prawns; northern shrimp; coldwater prawns | eismeergarnelen; tiefseegarnelen | gambas del norte; camarón boreal; gamba nórdica | crevettes nordiques
gluten,ei | gepaneerde schnitzel | breaded schnitzel; breaded cutlet | paniertes schnitzel; schnitzel paniert | escalope empanado; escalope empanada | escalope panée
gluten | pils; pilsener | lager; pilsner | pils; pilsener; pilsner | cerveza rubia; cerveza pilsner | bière blonde; pils
sulfiet | cider; appelcider | cider; dry cider | cidre; apfelschaumwein | sidra | cidre
sulfiet | marsala | marsala; marsala wine | marsala; marsalawein | marsala; vino de marsala | marsala; vin de marsala
sulfiet | vermout; rode vermout; witte vermout | vermouth; dry vermouth; sweet vermouth | wermut | vermut | vermouth
sulfiet | champagneazijn | champagne vinegar | champagneressig | vinagre de champán | vinaigre de champagne
noten | walnootpasta | walnut paste | walnusspaste; walnussmus | pasta de nuez; crema de nueces | pâte de noix; purée de noix
noten,pinda | gemengde noten; notenmix | mixed nuts; nut mix | gemischte nüsse; nussmischung | frutos secos; mezcla de frutos secos | noix mélangées; mélange de noix
soja | lecithine; sojalecithine | lecithin; soy lecithin | lecithin; sojalecithin | lecitina; lecitina de soja | lécithine; lécithine de soja
mosterd | wasabipasta; wasabipoeder | wasabi paste; wasabi powder | wasabipaste; wasabipulver | pasta de wasabi; wasabi en polvo | pâte de wasabi; wasabi en poudre
vis,schaaldieren | kimchi | kimchi | kimchi; kimtschi | kimchi | kimchi
 | popcornmais; popcorn mais | popping corn; popcorn kernels | popcornmais | maíz para palomitas; maíz palomitero | maïs à popcorn; maïs à éclater
 | alfalfa; alfalfa kiemen | alfalfa sprouts; alfalfa | alfalfasprossen; luzernensprossen | brotes de alfalfa; germinados de alfalfa | pousses d'alfalfa; graines germées d'alfalfa
 | borlottibonen; borlotti bonen; borlotti | borlotti beans; cranberry beans | borlottibohnen; borlotti-bohnen | alubias borlotti; judías borlotti | haricots borlotti
 | granaatappelpitten; granaatappelpitjes | pomegranate seeds; pomegranate arils | granatapfelkerne | granos de granada | graines de grenade
 | harissa | harissa; harissa paste | harissa; harissa-paste | harissa | harissa
 | rijstvlokken | rice flakes | reisflocken | copos de arroz | flocons de riz
 | palmharten; palmhart | hearts of palm; palm hearts | palmherzen | palmitos; palmito | cœurs de palmier; coeurs de palmier
 | himalayazout; himalaya zout | himalayan salt; pink himalayan salt | himalayasalz | sal del himalaya; sal rosa del himalaya | sel de l'himalaya; sel rose de l'himalaya
 | tapiocaparels; tapioca parels | tapioca pearls | tapiokaperlen | perlas de tapioca | perles de tapioca; perles du japon
 | filterkoffie | filter coffee; ground coffee | filterkaffee; gemahlener kaffee | café de filtro; café molido | café filtre; café moulu
 | mineraalwater | mineral water; sparkling water | mineralwasser | agua mineral; agua con gas | eau minérale; eau gazeuse
 | kangoeroefilet; kangoeroe | kangaroo; kangaroo fillet | känguru; kängurufilet | canguro; filete de canguro | kangourou; filet de kangourou
ei,mosterd | mayonaise | mayonnaise; mayo | mayonnaise; mayo | mayonesa; mahonesa | mayonnaise
mosterd,soja | vegan mayonaise; vegan mayo | vegan mayonnaise; vegan mayo | vegane mayonnaise; vegane mayo | mayonesa vegana | mayonnaise végane; mayonnaise vegan
mosterd,sulfiet | grove mosterd; grove korrelmosterd | wholegrain mustard; whole grain mustard | grober senf; körniger senf | mostaza en grano; mostaza antigua | moutarde à l'ancienne; moutarde en grains
soja | glutenvrije sojasaus | gluten free soy sauce; gluten-free soy sauce; g.f. soy sauce | glutenfreie sojasauce; glutenfreie sojasoße | salsa de soja sin gluten | sauce soja sans gluten
soja,gluten,vis | ponzu met katsuo | ponzu katsuo; ponzu yuzu katsuo | ponzu mit katsuo | ponzu con katsuo | ponzu au katsuo
vis | visfilet; visfilets | fish fillet; fish fillets | fischfilet; fischfilets | filete de pescado; filetes de pescado | filet de poisson; filets de poisson
vis | gerookte schelvis | smoked haddock | geräucherter schellfisch | eglefino ahumado | haddock fumé; églefin fumé
weekdieren | scheermessen; scheermes | razor clams; razor clam | schwertmuscheln; schwertmuschel | navajas; navaja | couteaux de mer; couteau de mer
melk | kefirkorrels; kefirkorrel | kefir grains; kefir grain | kefirknollen; kefirknolle | gránulos de kéfir | grains de kéfir
 | gellan; gellangom | gellan gum; gellan; gellan f; gelan f; lt100 | gellan; gellangummi | goma gellan; gellan | gomme gellane; gellane
 | methylcellulose; methocel; metil | methylcellulose; methocel | methylcellulose; methocel | metilcelulosa; methocel | méthylcellulose; méthocel
 | natriumcitraat | sodium citrate | natriumcitrat | citrato de sodio; citrato sódico | citrate de sodium
 | ingelegde citroen; gezouten citroen | preserved lemon; preserved lemons | salzzitrone; eingelegte zitrone | limón encurtido; limón en salmuera | citron confit
 | citroentijm | lemon thyme | zitronenthymian | tomillo limón; tomillo limonero | thym citron
 | varkensoren; varkensoor | pig's ears; pigs ears; pig ears; pig's ear | schweineohren; schweineohr | orejas de cerdo; oreja de cerdo | oreilles de porc; oreille de porc
 | maïszijde; maisbaard | corn silk | maisseide; maisgriffel | barbas de maíz; pelo de elote | soies de maïs; barbe de maïs
 | hete saus; hot sauce | hot sauce; franks red hot; frank's red hot | scharfe sauce; hot sauce | salsa picante | sauce piquante
`;

// Andere schrijfwijzen in Engelse recepten van ingrediënten die al in de lijst staan (naam in de lijst: schrijfwijzen).
// Nagelopen op 24 december 2026 uit Beheer → Nieuwe ingrediënten: typefouten, merken, meervoud, vorm.
export const LINKS = `
salt: fine salt; xxg salt
sea salt: maldon; maldon salt
sugar: billigton sugar; bilington's caster sugar; billington's caster sugar; billington's golden sugar
kefir: milk kefir
semi-skimmed milk: semi skimmed milk
cream: elle & vire whipping cream; ivy farm cream; whipping cream
butter: unsalted french butter
parmesan: grated parmesan
spinach: baby spinach
beetroot: baby beetroot
carrot: sandy carrots; grated carrots
fennel: grated fennel
leek: leeks
onion: white onions; white spanish onions
potato: rooster potatoes
chard: swiss chard stalks
chicory: witloof chicory
parsley: flat parsley; flat-leaf parsley leaves; flat leaf parsley
rosemary: rosmary; rosemary leaves; rosemary sprigs
tarragon: tarragon leaves
nutmeg: nutmeg powder
cumin: ground cumin
clove: whole cloves; cloves
allspice: allspice berries
sichuan pepper: szechuan peppercorns; sichuan peppercorns; szechuan pepper
coriander seed: coriander seeds
caraway seed: caraway seeds
mustard seed: mustard seeds; black mustard seeds; yellow mustard seeds; mustard powder / mustard grain
dijon mustard: dijon
ketchup: tomato ketchup
chipotle: chipotle paste
za'atar: zahter
maple syrup: maple flavoured syrup
rum: captain morgan dark rhum
bourbon: knob greek bourbon
port: white port
white wine: chardonnay white wine
wine vinegar: chardonnay vinegar; white wine vinegar; red wine vinegar; la guinelle banyuls vinegar; cabernet franc ice grape & tomato vinegar
beer: bitter & twisted ale
water: cold water; filtered water; cold sparkling water; sparkling water
persimmon: persimmon purée; soft persimmon
blackcurrant: frozen blackcurrant; frozen blackcurrant puree
cranberry: frozen cranberries
blood orange: tarocco blood oranges; blood oranges
bitter orange: bigarade
orange zest: no large strips orange zest
lemon zest: grated zest
morel: dried morels
kombu: strips dried kombu; dried kombu
nori: nori sheet; nori sheets
grapeseed oil: grapeseeds oil
olive oil: extra. olive oil
olive: olives brine
egg white: pasteurized egg white; pastorized egg white
egg yolk: pastorized egg yolk; pasteurized egg yolk
flour: t45 flour
barley: toasted barley
breadcrumbs: panko breadcrumbs; fried panko
green bean: cooked green beans; fine green beans
vegetable broth: veg stock
gelatin: gelatine mass
lobster: lobster shells; lobster heads
scallop: scallop muscles
pigeon: pigeon thighs meat
venison: venison bones; venison trim; venison shoulder and trimmings
duck: duck/pigeon bones
chicken wing: middle joint wings
veal sweetbreads: sweetbread; sweetbreads
`;

const LANGS = ['nl', 'en', 'de', 'es', 'fr'];
export const parseLinks = () =>
  LINKS.split('\n')
    .filter(l => l.trim())
    .map(l => {
      const i = l.indexOf(':');
      const aliases = l
        .slice(i + 1)
        .split(';')
        .map(x => x.trim());
      return { key: l.slice(0, i).trim(), aliases };
    });
export function parse() {
  const ctx = vm.createContext({ console, window: {}, t: s => s, localStorage: { getItem() {} } });
  for (const f of ['scale.js', 'products.js', 'product-families.js'])
    vm.runInContext(fs.readFileSync(new URL('../js/features/' + f, import.meta.url), 'utf8'), ctx);
  const EU = vm.runInContext('ALLERGENS.map(a => a[0]).filter(c => !ALLERGEN_EXTRA.has(c))', ctx);
  const key = n => vm.runInContext(`productKey(${JSON.stringify(n)})`, ctx);
  const extras = (k, codes) =>
    vm.runInContext(
      `withDerived(${JSON.stringify(k)}, [...allergenKeywords(${JSON.stringify(k)}), ...${JSON.stringify(codes)}])`,
      ctx
    );
  const out = [];
  for (const line of LIST.split('\n')) {
    if (!line.trim()) continue;
    const [a, ...cols] = line.split('|').map(x => x.trim());
    if (cols.length !== 5) throw new Error('Geen vijf talen: ' + line);
    const codes = a ? a.split(',') : [];
    codes.forEach(c => {
      if (!EU.includes(c)) throw new Error('Onbekend allergeen: ' + c);
    });
    const nl = cols[0].split(';').map(x => x.trim());
    const nlKey = key(nl[0]);
    const all = [...new Set([...codes, ...extras(nlKey, codes).filter(c => !EU.includes(c))])];
    LANGS.forEach((lang, i) => {
      const names = cols[i].split(';').map(x => x.trim());
      const aliases = [...new Set([...names.slice(1), ...(i ? nl : [])])].filter(n => n !== names[0]);
      const name = names[0].charAt(0).toUpperCase() + names[0].slice(1);
      out.push({ lang, key: key(names[0]), name, aliases, allergens: all });
    });
  }
  return out;
}

if (process.argv[1]?.endsWith('ingredienten-aanvulling.mjs')) {
  const q = s => `'${s.replace(/'/g, "''")}'`;
  const arr = a => `array[${a.map(q).join(',')}]::text[]`;
  const rows = parse();
  const values = rows.map(r => `(${q(r.lang)},${q(r.key)},${q(r.name)},${arr(r.aliases)},${arr(r.allergens)})`);
  const links = parseLinks().map(l => `(${q(l.key)},${arr(l.aliases)})`);
  fs.writeFileSync(
    new URL('../supabase/2026-12-24-ingredienten-aanvulling.sql', import.meta.url),
    `-- Gewone ingrediënten die nog niet in de Savour-lijst stonden, in vijf talen met allergenen (24 december 2026).
-- Gemaakt door tools/ingredienten-aanvulling.mjs: daar aanpassen. Bestaat een naam al, dan komen
-- alleen ontbrekende schrijfwijzen en allergenen erbij (vissticks: gluten); er gaat niets af. Mag vaker.
with nieuw (lang, key, name, aliases, allergens) as (values
${values.join(',\n')}
)
insert into public.ingredient_list (lang, key, name, aliases, allergens, status)
select lang, key, name, aliases, allergens, 'approved'
from nieuw
on conflict (lang, key) do update set
  aliases = (select coalesce(array_agg(distinct a), '{}') from unnest(ingredient_list.aliases || excluded.aliases) a),
  allergens = (select coalesce(array_agg(distinct a), '{}') from unnest(ingredient_list.allergens || excluded.allergens) a);

-- Andere schrijfwijzen van Engelse ingrediënten die al in de lijst staan.
update public.ingredient_list l set
  aliases = (select coalesce(array_agg(distinct a), '{}') from unnest(l.aliases || v.aliases) a)
from (values
${links.join(',\n')}
) v (key, aliases)
where l.lang = 'en' and l.key = v.key and l.status = 'approved';
`
  );
  console.log(rows.length, 'regels → supabase/2026-12-24-ingredienten-aanvulling.sql');
}
