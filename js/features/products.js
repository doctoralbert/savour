// Producten en allergenen (live sinds 2026-11-08).
//
// Een product is een ingrediënt zoals de keuken het inkoopt (roomboter, slagroom, bloem), met de allergenen uit de
// EU-lijst en de namen waaronder het in recepten staat. Receptregels worden op naam gekoppeld: "250 g koude
// roomboter, in blokjes" hoort bij het product met de naam of het alias "koude roomboter". Zo telt Savour de
// allergenen van een recept op, ook via gekoppelde basisrecepten.
//
// Betrouwbaar: Savour zegt nooit dat een recept vrij is van allergenen zolang er regels zonder (gecontroleerd)
// product zijn. Voorstellen op basis van de naam bevestigt de kok altijd zelf.
//
// Eigen producten horen bij je eigen recepten (Pro); een keukenteam heeft een eigen lijst die het hele team ziet
// en die eigenaar en sous-chefs beheren (supabase/2026-11-03-producten-allergenen.sql).

const ALLERGENS = [
  ['gluten', 'Gluten'],
  ['schaaldieren', 'Schaaldieren'],
  ['ei', 'Eieren'],
  ['vis', 'Vis'],
  ['pinda', "Pinda's"],
  ['soja', 'Soja'],
  ['melk', 'Melk'],
  ['noten', 'Noten'],
  ['selderij', 'Selderij'],
  ['mosterd', 'Mosterd'],
  ['sesam', 'Sesamzaad'],
  ['sulfiet', 'Sulfiet'],
  ['lupine', 'Lupine'],
  ['weekdieren', 'Weekdieren'],
  // Extra, niet wettelijk verplicht: gasten vragen ernaar (geloof, dieet, intolerantie). Savour meldt alleen wat
  // erin zit en zegt nooit dat een recept er vrij van is. Lactose staat los van melk: lactosevrije room bevat nog
  // wel melkeiwit.
  ['lactose', 'Lactose', true],
  ['varkensvlees', 'Varkensvlees', true],
  ['rundvlees', 'Rundvlees', true],
  ['lam', 'Lam en schaap', true],
  ['wild', 'Wild', true],
  ['gevogelte', 'Gevogelte', true],
  ['alcohol', 'Alcohol', true],
  ['ui', 'Uiachtigen', true], // ui, sjalot, prei, bieslook, daslook, knoflook ...
  ['knoflook', 'Knoflook', true],
  ['peulvruchten', 'Peulvruchten', true],
  ['mais', 'Maïs', true],
  ['nachtschade', 'Nachtschade', true],
  ['paddenstoelen', 'Paddenstoelen', true],
  ['pijnboompitten', 'Pijnboompitten', true],
  ['kokos', 'Kokos', true],
  ['maanzaad', 'Maanzaad', true],
  ['kiwi', 'Kiwi', true],
  ['steenfruit', 'Steenfruit', true],
  ['koriander', 'Koriander', true],
  ['glutamaat', 'Glutamaat (E621)', true],
  ['histamine', 'Histamine', true],
  ['fructose', 'Fructose', true],
  ['fodmap', 'FODMAP', true]
];
const ALLERGEN_LABEL = new Map(ALLERGENS);
const ALLERGEN_EXTRA = new Set(ALLERGENS.filter(a => a[2]).map(a => a[0]));
const allergensEu = codes => codes.filter(c => !ALLERGEN_EXTRA.has(c));
const allergensExtra = codes => codes.filter(c => ALLERGEN_EXTRA.has(c));
// De extra kenmerken in groepen, voor het keuzevenster.
const ALLERGEN_EXTRA_GROUPS = [
  ['Melk', ['lactose']],
  ['Vlees', ['varkensvlees', 'rundvlees', 'lam', 'wild', 'gevogelte']],
  [
    'Groente, fruit en zaden',
    [
      'ui',
      'knoflook',
      'peulvruchten',
      'mais',
      'nachtschade',
      'paddenstoelen',
      'pijnboompitten',
      'kokos',
      'maanzaad',
      'kiwi',
      'steenfruit',
      'koriander'
    ]
  ],
  ['Intoleranties en overig', ['alcohol', 'glutamaat', 'histamine', 'fructose', 'fodmap']]
];

// Voorstellen op basis van de productnaam. Alleen een begin: de kok controleert altijd het etiket.
// Uitzonderingen eerst (nootmuskaat is geen noot).
const ALLERGEN_HINT_SKIP =
  /nootmuskaat|notenmuskaat|muskaatnoot|boekweit|cacao\s?boter|cocoa butter|cacao butter|pindakaas-?vrij/;
const ALLERGEN_HINTS = [
  [/amandelmelk|amandeldrink/, ['noten']],
  [/havermelk|haverdrink/, ['gluten']],
  [/sojamelk|sojadrink|sojaroom/, ['soja']],
  [
    /melk(?!ruid|örner)|(?<!mush)room|boter|beurre|kaas|pesto|yoghurt|kwark|crème fraîche|creme fraiche|mascarpone|ricotta|mozzarella|parmezaan|parmigiano|zuivel|ghee|milk|cream|butter(?!head|bohne|pilz|salat)|cheese|yogurt|yoghurt|burrata|brie($|[^a-zà-ÿ])|gruyère|gruyere|comté|comte|feta|chocolade|chocolat|schokolade|(^|[^a-zà-ÿ])choco($|[^a-zà-ÿ])|hangop|custard|bailey|bearnaise|béarnaise|hollandaise|rommedou|rommedoe|limburger|manchego|mimolette/,
    ['melk']
  ],
  // Advocaat, bearnaise, hollandaise en custard: eieren.
  [/advocaat|bearnaise|béarnaise|hollandaise|custard|bitterkoek|amaretti|croissant/, ['ei']],
  // Croissants zijn met boter gemaakt.
  [/croissant/, ['melk']],
  [
    /(^|[^a-zà-ÿ])eieren|(^|[^a-zà-ÿ])ei($|[^a-zà-ÿ])|eidooier|dooier|eiwit|(kippen|eenden|kwartel|ganzen|scharrel|mais)-?ei(eren)?($|[^a-zà-ÿ])|(^|[^a-zà-ÿ])egg(?!plant)|yolk|mayonaise|mayonnaise|meringue/,
    ['ei']
  ],
  [
    /(^|[^a-zà-ÿ])(patent|tarwe|spelt|rogge|zelfrijzende?\s?)?bloem($|[^a-zà-ÿ])|tarwe|meel|brood|(mehl|weizen|dinkel|roggen|farine|harina|trigo|farina|semola)($|[^a-zà-ÿ])|(^|[^a-zà-ÿ])blé($|[^a-zà-ÿ])|paneermeel|pasta|spelt|rogge|gerst|haver|couscous|bulgur|seitan|flour|wheat|(?<!sweet)bread|panko|(?<!mor)bier|(^|[^a-zà-ÿ])beers?($|[^a-zà-ÿ])|croissant|bladerdeeg|brioche|noedel|noodle|vermicelli|soja ?saus|soya ?saus|soy ?sauce|shoyu|ketjap|fregola|(^|[^a-zà-ÿ])orzo|griesmeel|semolina|gort|(^|[^a-zà-ÿ])filo|kataifi|wonton|tempura|bastogne|speculaas|ontbijtkoek|peperkoek|kruidno|pepernot|(^|[^a-zà-ÿ])roux|oestersaus|oyster ?sauce|ponzu|spaghetti|espagueti|macaroni|macarrones|tagliatelle|tallarines|lasagne|lasagna|lasaña|(^|[^a-zà-ÿ])(penne|udon|soba|naan|pita)($|[^a-zà-ÿ])|loempia|spring roll|gyoza|frühlingsroll|spekulatius|speculoos|spéculoos|röstzwiebel|crispy (fried )?onion|weizentortilla|hoisin|teriyaki|fusilli|farfalle|linguine|pappardelle|tortellini|ravioli|cannelloni|rigatoni|gnocchi|(^|[^a-zà-ÿ])mie($|[^a-zà-ÿ])|crouton|beschuit|cracker|biscuit|pannenkoek|wafel/,
    ['gluten']
  ],
  [
    /(^|[^a-zà-ÿ])vis|zalm|kabeljauw|tonijn|ansjovis|makreel|forel|tarbot|zeebaars|heilbot|schol|zeetong|snoekbaars|bonito|(?<!shell|cray|craw|cuttle|jelly)fish|salmon|(^|[^a-zà-ÿ])cod(fish)?($|[^a-zà-ÿ])|(^|[^a-zà-ÿ])tuna|anchov|vissaus|wor[cs]{1,2}h?este?r/,
    ['vis']
  ],
  [
    /garnaal|garnalen|kreeft|krab|schaaldier|langoustine|scampi|shrimp|prawn|lobster|crab|trasi|terasi|belacan|tom ?yam|kimchi/,
    ['schaaldieren']
  ],
  // Gewone producten die alleen in één taal herkend werden (24-12-2026): sauzen, zachte kazen, ijs en versterkte wijn.
  [/aioli|aïoli|alioli|r[eé]moulade|holandesa|bearnesa|eiernudel|eierlikör|flüssig-?ei($|[^a-zà-ÿ])/, ['ei']],
  [
    /reblochon|raclette|morbier|taleggio|(^|[^a-zà-ÿ])paneer|joghurt|yaourt|holandesa|bearnesa|vanille-?(ijs|eis)|roomijs|helado|(^|[^a-zà-ÿ])ice ?cream|glace (à|au) (la )?(vanille|chocolat|caramel|café|pistache)/,
    ['melk']
  ],
  // Slavinken, blinde vinken en bloedworst: paneermeel of meel in het vlees. Een losse tortilla is meestal een wrap.
  [/slavink|(runder|blinde)\s?vink|bloedworst|black pudding|^tortillas?$/, ['gluten']],
  [/hoisin|teriyaki/, ['soja']],
  [/satay/, ['pinda']],
  [/nussmischung|gemischte nüsse|walnuss|notenmix/, ['noten']],
  [
    /(^|[^a-zà-ÿ])(wels(filet)?|catfish|bagre|siluro|silure|poisson-?chat|viktoriabarsch|kingfish)($|[^a-zà-ÿ])|furikake/,
    ['vis']
  ],
  [/furikake/, ['sesam']],
  [/krustentier|crustáceos|crustacés|marisco/, ['schaaldieren']],
  [/schnecke(n)?($|[^a-zà-ÿ])/, ['weekdieren']],
  [/(^|[^a-zà-ÿ])(marsala|vermouth?|vermut|wermut)($|[^a-zà-ÿ])/, ['sulfiet']],
  // Tom yam en kimchi bevatten meestal vissaus.
  [/tom ?yam|kimchi/, ['vis']],
  [
    /mossel|oester|inktvis|octopus|jakobsschelp|coquille|kokkel|alikruik|slak|squid|mussel|oyster|scallop|clam/,
    ['weekdieren']
  ],
  [/pinda|peanut|saté|gado.?gado/, ['pinda']],
  [
    /amandel|hazelno|walno|cashew|pistach|pecan|macadamia|parano|almond|hazelnut|walnut|praliné|praline|frangipane|marsepein|gianduja|nougat|(^|[^a-zà-ÿ])noga|bitterkoek|amaretti|(^|[^a-zà-ÿ])noten/,
    ['noten']
  ],
  [
    /soja|tofu|miso|edamame|tamari(?!n)|ketjap|kecap|shoyu|kikk?oman|oestersaus|oyster ?sauce|(^|[^a-zà-ÿ])soy/,
    ['soja']
  ],
  [/selderij|celery|celeriac/, ['selderij']],
  [/mosterd|mustard|wasabi|piccalil/, ['mosterd']], // wasabipoeder en -pasta bevatten bijna altijd mosterd
  [/sesam|tahin|sesame|togarashi|hummus|humus|za.?atar|zatar|bulgogi/, ['sesam']],
  // Bulgogi-marinade: sojasaus. Soezen- en choux-beslag: bloem, ei en boter. Drop bevat tarwebloem.
  [/bulgogi/, ['soja', 'gluten']],
  [/soezen|p[âa]te [àa] choux|choux\s?(pastry|beslag|deeg|bun|puff|paste)|^choux$/, ['gluten', 'ei', 'melk']],
  [/(^|[^a-zà-ÿ])drop($|[^a-zà-ÿ])|katjes drop/, ['gluten']],
  [/piri.?piri/, ['nachtschade']],
  [/pocini/, ['paddenstoelen']],
  [
    /wijn|azijn|port($|[^a-zà-ÿ])|sherry|cognac|madeira|wine|vinegar|gedroogde abrikoos|gedroogde abrikozen|verjus|malaga|sauternes|auslese|aceto|gastri(c|que)|(^|[^a-zà-ÿ])px($|[^a-zà-ÿ])|pedro xim|noilly|nouilly|nolly|(^|[^a-zà-ÿ])vieux(?! fromage)|mizkan|mitsukan|sushi su/,
    ['sulfiet']
  ],
  [/lupine|lupin/, ['lupine']],
  // Dezelfde 14 allergenen in het Duits, Frans en Spaans (24-12-2026): een kok die een recept in een van die talen
  // heeft, ziet ze ook bij namen die niet letterlijk in de Savour-lijst staan ("Lachstatar", "crème de homard").
  [
    /milch(?!ling)|sahne|k[äa]se($|[^a-zà-ÿ])|(^|[^a-zà-ÿ])(quark|schmand|obers|schlagobers|rahm|lait|fromage|leche|queso|nata|mantequilla|yogur|cuajada|requesón)($|[^a-zà-ÿ])/,
    ['melk']
  ],
  [/(^|[^a-zà-ÿ])(eier|eigelb|eiklar|eischnee|vollei|œufs?|oeufs?|huevos?|clara de huevo)|eigelb|mayonesa/, ['ei']],
  [
    /blätterteig|gerste|(^|[^a-zà-ÿ])(hafer(?!wurz)|grieß|nudeln?|semmel|knödelbrot|brösel|pain(?! de sucre)|orge(?![a-zà-ÿ])|seigle|épeautre|avoine|semoule|boulgour|chapelure|nouilles|bière|pan rallado|pan blanco|cebada|centeno|espelta|avena|cerveza|fideos|cuscús|hojaldre)|(?<!johannis)brot($|[^a-zà-ÿ])|feuilletée/,
    ['gluten']
  ],
  [
    /(^|[^a-zà-ÿ])(fisch|lachs|thunfisch|kabeljau|forelle|heilbutt|sardelle|matjes|makrele|hering|poisson|saumon|thon($|[^a-zà-ÿ])|cabillaud|anchois|truite|maquereau|hareng|flétan|pescado|salmón|atún|bacalao|anchoa|boquerón|trucha|merluza|caballa|lubina)|(^|[^a-zà-ÿ])(paling|haring|heek|dashi|katsuobushi|mackerel|herring|hake|trout|halibut|haddock|eel($|[^a-zà-ÿ]))/,
    ['vis']
  ],
  [
    /garnele|hummer(?!s)|(^|[^a-zà-ÿ])(krebs|flusskrebs|languste|crevettes?|homard|crabe|écrevisse|langouste|gambas?|bogavante|cangrejo|langostinos?|camar[óo]n|crayfish)/,
    ['schaaldieren']
  ],
  [
    /muschel(?!pilz)|(^|[^a-zà-ÿ])(auster(?!npilz|nseitling|npflanz)|tintenfisch|oktopus|moules?($|[^a-zà-ÿ])|huîtres?|poulpe|seiche|calamars?|palourde|saint-jacques|mejill[óo]n|ostras?($|[^a-zà-ÿ])|pulpo($|[^a-zà-ÿ])|calamar|almejas?|vieiras?|sepia)/,
    ['weekdieren']
  ],
  [/erdn[üu]ss|arachide|cacahu[eè]te/, ['pinda']],
  [
    /(?<!erd)mandel(?!n?kern)|haseln[üu]ss|waln[üu]ss|pekann|pistazie|marzipan|(^|[^a-zà-ÿ])(cashewkern|amandes?|noisettes?|noix(?![a-zà-ÿ])(?! de (coco|muscade|saint|bancoul))|massepain|almendras?|avellanas?|nue(z|ces)(?![a-zà-ÿ])(?! (moscada|de la india))|anacardos?|mazapán|pistachos?|tree nuts?|mixed nuts)/,
    ['noten']
  ],
  [/sellerie|(^|[^a-zà-ÿ])(céleri|apio($|[^a-zà-ÿ]))/, ['selderij']],
  [/(^|[^a-zà-ÿ])(senf|moutarde|mostaza)|senf($|[^a-zà-ÿ])/, ['mosterd']],
  [/(^|[^a-zà-ÿ])(sésame|sésamo|houmous)/, ['sesam']],
  [
    /essig($|[^a-zà-ÿ])|(^|[^a-zà-ÿ])(vinaigre|vinagre|vin($|[^a-zà-ÿ])|vino($|[^a-zà-ÿ])|xérès|jerez|oporto|cidre|sidra)|(rot|weiß|weiss|port|schaum)wein|(^|[^a-zà-ÿ])wein($|[^a-zà-ÿ])/,
    ['sulfiet']
  ],
  // Gelatine is van varken of rund (soms vis): beide als voorstel, de kok klikt weg wat niet bij zijn merk past.
  [/gelatine|gelatina|g[eé]latine|galatine/, ['varkensvlees', 'rundvlees']],
  [
    /varken|spek|(^|[^a-zà-ÿ])ham($|[^a-zà-ÿ])|chorizo|pancetta|lardo|guanciale|prosciutto|serrano|pata negra|salami|bacon|reuzel|pork|worst|saucijs/,
    ['varkensvlees']
  ],
  [
    /rund|biefstuk|ossenhaas|entrec[oô]te|rib-?eye|kalf|ossenstaart|ossenwang|picanha|bavette|beef|veal|(^|[^a-zà-ÿ])veau|boeuf|bœuf|(^|[^a-zà-ÿ])jdv($|[^a-zà-ÿ])|(^|[^a-zà-ÿ])(been)?merg($|[^a-zà-ÿ])|mergpijp|sukade|sucade/,
    ['rundvlees']
  ],
  [
    /wijn|bier|(^|[^a-zà-ÿ])port($|[^a-zà-ÿ])|sherry|cognac|armagnac|(^|[^a-zà-ÿ])rum|likeur|amaretto|vodka|(^|[^a-zà-ÿ])gin($|[^a-zà-ÿ])|whiske?y|calvados|madeira|(^|[^a-zà-ÿ])sake|mirin|marnier|cointreau|kirsch|advocaat|marsala|noilly|nouilly|nolly|pernod|pastis|champagne|prosecco|(^|[^a-zà-ÿ])cava($|[^a-zà-ÿ])|wine|(^|[^a-zà-ÿ])beers?($|[^a-zà-ÿ])|brandy|bailey|triple sec|strega|kahl?ua|kahula|grand ma|malibu|pisang ambon|limoncello|sambuca|ouzo|campari|aperol|(^|[^a-zà-ÿ])vermout|martini|vieux|malaga|sauternes|wodka|eau de vie|napoleon|cr[eè]me de (menthe|mint|cassis|cacao|p[eê]che|m[uû]re|framboise)|(^|[^a-zà-ÿ])px($|[^a-zà-ÿ])|pedro xim|liquor|liqueur|lik[öo]r|geist($|[^a-zà-ÿ])|auslese/,
    ['alcohol']
  ],
  [
    /(^|[^a-zà-ÿ])(ui|uien|uitjes|zilveruitjes)($|[^a-zà-ÿ])|sjalot|bosui|lente-?ui|prei|bieslook|daslook|knoflook|rocambole|onion|shallot|(^|[^a-zà-ÿ])leek|chive|ramson|garlic|aioli/,
    ['ui']
  ],
  [/knoflook|garlic|aioli/, ['knoflook']],
  [
    /bonen|bonnen|(^|[^a-zà-ÿ])boon($|[^a-zà-ÿ])|linzen|kikkererwt|erwt|peulvrucht|edamame|peultjes|(^|[^a-zà-ÿ])peulen|kapucijner|hummus|humus|falafel|bean|lentil|chickpea/,
    ['peulvruchten']
  ],
  [/ma[iï]s|maizena|maïzena|polenta|popcorn|cornflakes|(^|[^a-zà-ÿ])corn/, ['mais']],
  [/glutamaat|e ?621|(^|[^a-zà-ÿ])msg($|[^a-zà-ÿ])|ve-?tsin|ajinomoto|maggi/, ['glutamaat']],
  [
    /tomaat|tomaten|paprika|aardappel|aubergine|chili|chilli|gochugaru|galapeno|rawit|jalape|cayenne|espelette|spaanse peper|goji|sambal|harissa|tabasco|sriracha|potato|tomato/,
    ['nachtschade']
  ],
  [/kiwi/, ['kiwi']],
  [
    /perzik|abrikoos|abrikozen|(^|[^a-zà-ÿ])kers(en)?($|[^a-zà-ÿ])|kriek|pruim|nectarine|mirabel|amarena/,
    ['steenfruit']
  ],
  [/koriander|cilantro|coriander/, ['koriander']],
  [/(^|[^a-zà-ÿ])(lam|lams|schaap|schapen|mutton|lamb)/, ['lam']],
  [
    /(^|[^a-zà-ÿ])(hert|ree($|[^a-zà-ÿ])|reerug|reebout|reefilet|reebok|everzwijn|wild zwijn|haas($|[^a-zà-ÿ])|hazen|konijn|fazant|patrijs|wildbouillon|wildfond|venison)|(^|[^a-zà-ÿ])wild($|[^a-zà-ÿ])/,
    ['wild']
  ],
  [
    /(^|[^a-zà-ÿ])(kip|kippen|kuiken|kalkoen|eend|eenden|gans|ganzen|parelhoen|kwartel|duif|duiven|fazant|patrijs|poularde|poulet|poussin|hoen|volaille|chicken|turkey|duck|foie|gevogelte)/,
    ['gevogelte']
  ],
  [
    /champignon|paddenstoel|shiitake|oesterzwam|beukenzwam|cantharel|girolle|eekhoorntjesbrood|porcini|cèpe|cepe|morielje|morille|morel|truffel|truffe|enoki|shimeji|portobello|mushroom/,
    ['paddenstoelen']
  ],
  [/pijnboompit|pine ?nut|pinoli|(^|[^a-zà-ÿ])pignon|pesto/, ['pijnboompitten']],
  [/kokos|klapper|coconut/, ['kokos']],
  [/maanzaad|papaver|poppy/, ['maanzaad']],
  [
    /parmezaan|parmigiano|grana padano|pecorino|gruyère|gruyere|comté|comte|emmentaler|oude kaas|wijn|(^|[^a-zà-ÿ])port($|[^a-zà-ÿ])|champagne|bier|azijn|aceto|balsamico|tomaat|tomaten|spinazie|aubergine|avocado|zuurkool|kimchi|ansjovis|tonijn|makreel|haring|sardine|gerookt|salami|chorizo|rauwe ham|parmaham|serrano|sojasaus|soja saus|ketjap|miso|vissaus|tempeh|wine|vinegar/,
    ['histamine']
  ],
  [
    /honing|agave|fructose|(^|[^a-zà-ÿ])(appel|appels|peer|peren|mango|watermeloen|rozijn|dadel|vijg)|honey|apple|pear/,
    ['fructose']
  ],
  [
    /bloemkool|champignon|paddenstoel|asperge|artisjok|cashew|pistache|sorbitol|maltitol|xylitol|isomalt|inuline|(^|[^a-zà-ÿ])(tarwe|rogge|spelt|brood|pasta|couscous)|(^|[^a-zà-ÿ])bloem($|[^a-zà-ÿ])/,
    ['fodmap']
  ]
];
// "Pistache pasta", "curry pasta": een smeersel. "Verse pasta" en losse "pasta" zijn wel deegwaar.
const PASTE_NOT_NOODLE =
  /^(?!(verse|droge|gedroogde|gekookte|volkoren|glutenvrije|zelfgemaakte|italiaanse|witte|bruine|fresh( egg)?|dried|dry|cooked|egg|whole ?wheat|frische|getrocknete)\s?pasta$)[a-zà-ÿ].*[a-zà-ÿ][\s-]?pasta$/;
const PLANT_NOT_DAIRY =
  /pindakaas|roomse|(pure|puur)\s?choc|choc\w*\s(puur|pure)|zartbitter|chocolat noir|dark choc|chocolate negro|(amandel|haver|soja|soy|soya|rijst|rice|kokos|coconut|cashew|cashewnoot|noten|hazelnoot|erwten|(?<!g)oat|almond|hafer|mandel|reis|hanf|erbsen)\s?(melk|drink|room|milk|cream|yoghurt|yogurt|milch|joghurt|sahne)|(cacao|kakao)\s?(boter|butter)|cocoa butter|shea\s?(boter|butter)|(peanut|almond|cashew|hazelnut|nut|apple|erdnuss|haselnuss|mandel|nuss)\s?butter|beurre de (cacao|karit|cacahu|noix|noisette|amande)|(laitue|haricots?) beurre|boter(blad(?!er)|sla|boon|bonen)|alpro|plantaardige|vegan|lait de (coco|soja|riz|cajou|noisette)|lait d['’](amandes?|avoine)|leche de (coco|soja|almendras?|avena|arroz|anacardo|avellana)|nata de (soja|coco)|milchling/;
// Vegetarisch en vegan: geen vlees, ook als de naam van een vleeswaar erin staat ("boterhamworst vegetarisch").
const NO_MEAT = /vegetari|vegan|plantaardig|vleesvervanger/;
const GLUTEN_FREE_FLOUR = (() => {
  const plant =
    'ama?rant(h|he|e|o)?|bonen|boon|tuinbonen|bohnen|beans?|fèves?|habas|jud[íi]as|carob|johannisbrotkern|johannisbrot|caroube|algarroba|' +
    'cassave|cassava|maniok|manioc|mandioca|yuca|erwten|erbsen|peas?|pois( cass[ée]s| chiches?)?|guisantes( partidos)?|' +
    'chick\\s?peas?|kichererbsen|kikkererwten|garbanzos?|linzen|linsen|lentils?|lentilles?|lentejas?|' +
    'guar(kern|pit)?|graines de guar|hennep|hanf|hemp|chanvre|c[áa]ñamo|kastanje|kastanien|chestnut|ch[âa]taignes?|castañas?|' +
    'lupine|lupinen|lupin|altramuz|altramuces|sorghum|sorgho|sorgo|tapioca|tapioka|teff?|quinoa|gierst|hirse|millet|mijo|' +
    'pinda|erdnuss|peanut|arachides?|cacahuetes?|soja|soya?|rijst|reis|rice|riz|arroz|ma[iïí]s|corn|maize|ma[íi]z|polenta|' +
    'amandel|mandel|almond|amandes?|almendras?|hazelnoot|haselnuss|hazelnut|noisettes?|avellanas?|kokos|coconut|coco|' +
    'aardappel|kartoffel|potato|pommes? de terre|patatas?|boekweit|buckwheat|buchweizen|sarrasin|sarraceno|banaan|banana|lijnzaad|leinsamen';
  const flour = 'meel|bloem|zetmeel|griesmeel|vollkornmehl|mehl|st[äa]rke|flour|starch|semolina|grit';
  return new RegExp(
    '^(?!.*(brood|bread|(?<!johannis)brot|deeg|dough|teig|noed|nood|nudel|pannenkoek|pancake|tarwe|(^|[^k])wheat|gluten$)).*(' +
      `(${plant})[\\s-]?(volkoren\\s?|volkorengries)?(${flour})($|[^a-zà-ÿ])|` +
      `(farine|harina|s[ée]mola|farina)\\s(compl[èe]te\\s|integral\\s)?(de\\s|d['’]\\s?)?(${plant})($|[^a-zà-ÿ])|` +
      '(ma[iï]s|rijst)gries|floury potato|cornflour)|' +
      // Boekweit zelf, ook in de andere talen: geen tarwe, al staat er "wheat" of "weizen" in.
      '^(?!.*(brood|bread|brot|noed|nood|nudel|soba|pasta|pancake|galette)).*(buckwheat|buchweizen|trigo sarraceno)'
  );
})();
// Waar een trefwoord misleidt: azijn bevat geen alcohol meer, koffie- en vanillebonen zijn geen peulvruchten,
// en in harde, gerijpte kaas is de lactose afgebroken (het melkeiwit blijft, dus melk wel).
const ALLERGEN_HINT_NOT = [
  [/azijn|vinegar/, 'alcohol'],
  [/koffie|espresso|vanille|cacao|tonka/, 'peulvruchten'],
  [/lactosevrij|lactose-vrij/, 'lactose'],
  [/kokos|klapper|coconut/, 'melk'],
  [/kokos|klapper|coconut/, 'lactose'],
  [/schapen(kaas|melk|yoghurt)|lamsoor/, 'lam'],
  [/(varkens|ossen|kalfs|runder)\s?haas/, 'wild'],
  // Pindakaas, roomse kervel, pure chocolade en plantaardige melk zijn geen zuivel; beurre noisette is boter, geen
  // hazelnoot.
  [PLANT_NOT_DAIRY, 'melk'],
  [PLANT_NOT_DAIRY, 'lactose'],
  [/beurre noisette/, 'noten'],
  // Botersla, boterboon en sheaboter zijn geen zuivel (in PLANT_NOT_DAIRY); vegetarische vleeswaren geen vlees.
  [/(^|\s)(vegane?[rsn]?|végane?|vegan[ao])(\s|$)/, 'ei'],
  [NO_MEAT, 'varkensvlees'],
  [NO_MEAT, 'rundvlees'],
  [NO_MEAT, 'lam'],
  [NO_MEAT, 'wild'],
  [NO_MEAT, 'gevogelte'],
  // Planten met een misleidend woord erin: oesterzwam is een paddenstoel, haverwortel en broodvrucht zijn geen graan,
  // rumex en wijnruit geen drank, kemiri (kemirinoot) bevat geen mirin, duivenerwt is een peulvrucht.
  [/oesterzwam/, 'weekdieren'],
  [/hertshoorn/, 'wild'],
  [/haverwortel|broodboom|broodvrucht/, 'gluten'],
  [/rumex|wijnruit|kemiri/, 'alcohol'],
  [/wijnruit/, 'sulfiet'],
  [/wijnruit/, 'histamine'],
  [/spekboon|worstkruid/, 'varkensvlees'],
  [/viskruid/, 'vis'],
  [/sat[eé]\s?kruid/, 'pinda'],
  [/aardamandel/, 'noten'],
  [/duivenerwt|duivenboon/, 'gevogelte'],
  // Preiselbeeren zijn vossenbessen (geen bier of prei), een kippenoester is vlees, sake-rijst is rijst en
  // pastasaus is saus voor pasta.
  [/preiselbeer/, 'gluten'],
  [/preiselbeer/, 'alcohol'],
  [/preiselbeer/, 'ui'],
  // Duitse bessen zijn geen bier: Himbeeren, Erdbeeren, Heidelbeeren. Himbeergeist en Erdbeerlikör blijven drank.
  [/(him|erd|heidel|brom|johannis|stachel|holunder|blau|wacholder|maul|aronia|goji)beer/, 'gluten'],
  [
    /^(?!.*(geist|lik[öo]r)).*(him|erd|heidel|brom|johannis|stachel|holunder|blau|wacholder|maul|aronia|goji)beer/,
    'alcohol'
  ],
  // Butternut (pompoen) is geen boter.
  [/butternu(t|ss)/, 'melk'],
  [/butternu(t|ss)/, 'lactose'],
  [/(kippen|kalfs|varkens)oester/, 'weekdieren'],
  [/sake-?rijst/, 'alcohol'],
  [/pastasaus/, 'gluten'],
  // Meel, bloem en zetmeel van iets anders dan graan, in vijf talen (nagelopen op 24-12-2026): nooit gluten, tenzij er
  // ook brood, deeg of noedels in de naam staan.
  [GLUTEN_FREE_FLOUR, 'gluten'],
  [/stuifmeel|kameel/, 'gluten'],
  // Lorbeer is laurier, "sucre roux" is bruine suiker en "pasta de curry" een smeersel.
  [/lorbeer|sucres? roux|zeespaghetti|spaghetti de mer/, 'gluten'],
  [/^(?!.*(huevo|trigo|espelta|fresca|uovo)).*pasta\s(d[ei]|bumbu|boemboe)($|\s)/, 'gluten'],
  [/(vermicelli|fideos|nouilles|vermicelles)\s(de\s)?(arroz|riz)|rice vermicelli|reisnudel/, 'gluten'],
  [/speculaas spice|(especias|épices)\s.*speculaas/, 'gluten'],
  [/ingwerbier|bière de gingembre|cerveza de jengibre/, 'gluten'],
  [/ingwerbier|bière de gingembre|cerveza de jengibre/, 'alcohol'],
  [/semoule de ma[iï]s/, 'gluten'],
  [/(œufs?|oeufs?) de (poisson|saumon|truite|lump|cabillaud)/, 'ei'],
  // Port Salut is kaas, geen port.
  [/port[\s-]salut/, 'sulfiet'],
  [/port[\s-]salut/, 'alcohol'],
  [/morbier/, 'alcohol'],
  [/bambara/, 'pinda'],
  [/fish (seasoning|spice)|fischgewürz|(épices|especias) (pour|para) (poisson|pescado)|groseill|palingkruid/, 'vis'],
  [/oesterblad|oyster ?(mushroom|leaf)|austern-?seitling|champiñon ostra/, 'weekdieren'],
  [/melkzwam|melkdistel/, 'melk'],
  [/melkzwam|melkdistel/, 'lactose'],
  [/spekkoek/, 'varkensvlees'],
  // Een pasta van noten, curry of boemboe is een smeersel, geen deegwaar. Maïs-, rijst- en amandelmeel bevatten
  // geen gluten, eekhoorntjesbrood is een paddenstoel.
  [PASTE_NOT_NOODLE, 'gluten'],
  [
    /(mais|maïs|rijst|amandel|kikkererwten|boekweit|kokos|polenta|teff|quinoa|aardappel|hazelnoot|noten)\s?meel/,
    'gluten'
  ],
  // Hetzelfde in het Duits, Frans, Spaans en Italiaans (bloem van rijst, maïs, amandel, kokos, kastanje, kikkererwt).
  [
    /(reis|mais|ma[iï]s|mandel|kokos|kastanien|kichererbsen|buchweizen)mehl|farine\s(de\s(riz|ma[iï]s|pois\s?chiches|ch[aâ]taignes?|sarrasin|coco)|d['’]\s?amandes?)|harina\s(de\s)?(arroz|ma[ií]z|almendras?|garbanzos?|coco|casta[ñn]as?)|farina\s(di\s)?(riso|mais|mandorle|ceci|castagne|cocco)/,
    'gluten'
  ],
  [/eekhoorntjesbrood|sint-?jansbrood/, 'gluten'],
  // Rijst- en glasnoedels zijn van rijst of mungbonen; "glutenvrij" staat er met reden bij.
  [
    /(rijst|glas|glass|mungbonen|mung bean|konjac|shirataki)\s?(noedel|vermicelli|noodle)|rice noodle|glutenvrij|gluten[\s-]?free|(^|\s)g\.\s?f\.|glutenfrei|(sin|sans) gluten/,
    'gluten'
  ],
  // Zetmeel van aardappel, maïs, rijst of tapioca; speculaaskruiden zonder koek; ginger beer is frisdrank.
  [/(aardappel|mais|maïs|rijst|tapioca|pijlwortel)\s?zetmeel/, 'gluten'],
  [/speculaas\s?(poeder|kruiden)/, 'gluten'],
  [/ginger ?beer|gemberbier/, 'gluten'],
  [/ginger ?beer|gemberbier/, 'alcohol'],
  [/havermout/, 'alcohol'], // "vermout" staat in havermout
  [/(hert|herten|ree|wild|everzwijn)\s?su[kc]ade/, 'rundvlees'],
  [/amaretti|amaretto ?koek/, 'alcohol'],
  [/cacao\s?boter|cocoa butter|cacao butter/, 'fodmap'],
  [/cream(y)? sherry/, 'melk'],
  [/cream(y)? sherry/, 'lactose'],
  // Bonenkruid is een kruid, maggiplant (lavas) bevat geen glutamaat, en kastanjes zijn geen paddenstoelen.
  [/bon+enkruid/, 'peulvruchten'],
  [/maggiplant|lavas/, 'glutamaat'],
  [/^(tamme )?kastanjes?( puree| sous ?vide)?$|^kastanjes? (gepoft|gekookt)/, 'paddenstoelen'],
  [/cornichon/, 'mais'],
  [/(oost[- ]?indische?|water|tuin)\s?kers/, 'steenfruit'],
  [/fodmap-?arm|low.?fodmap|umeboshi|(curry|kerrie|tomaten|miso|sesam|tamarinde)\s?pasta/, 'fodmap'],
  [
    /parmezaan|parmigiano|grana padano|pecorino|gruyère|gruyere|comté|comte|emmentaler|gouda|goudse|edammer|maasdammer|oude kaas|belegen kaas/,
    'lactose'
  ]
];

let products = [];
// false als de tabel nog niet bestaat (SQL nog niet uitgevoerd).
let productsReady = true;
// Welke lijst het scherm Producten toont: 'own' of het id van een keukenteam.
let productScope = 'own';
let productSearch = '';
let productTodoAll = false;
// Welke extra kenmerken een productlijst bijhoudt, per lijst ('own' of een keukenteam): [] is alleen de 14 wettelijke
// allergenen. Nog niet gekozen: dan toont Savour alles wat er is. Wat verborgen is, blijft bewaard.
let productExtras = new Map();
let productSettingsReady = true; // false als de tabel product_settings nog niet bestaat.
// Namen die geen ingrediënt zijn, geleerd (supabase/2026-11-07-geen-ingredient-leren.sql): wat deze kok wegdrukte, en
// wat de beheerder voor iedereen bevestigde ("massa", "boiron coulis"). Savour stelt dan zelf voor ze weg te halen.
let notIngredientOwn = new Set();
let notIngredientAll = new Set();
// De gedeelde Savour-lijst (ingredient_list, goedgekeurd in /admin): telt direct voor elke keuken. Een keuken maakt
// alleen een eigen versie als het bij hen anders is; die gaat dan voor. Ingrediënten die per merk verschillen
// (BRAND_DEPENDENT) vraagt Savour één keer per keuken.
let centralIndex = new Map();
// Namen uit de andere talen: alleen als laatste redmiddel, en dan houdt het product het woord van de kok.
let centralForeign = new Map();
// De hele Savour-lijst in de taal van de kok, om door te bladeren (Allergenen → Ingrediënten → Hele Savour-lijst).
let centralRows = [];
// Cremodan en emulgator (dagrapport 06-12-2026): stabilisator- en emulgatormixen verschillen per merk (soms soja).
const BRAND_DEPENDENT =
  /cremodan|emulgator|gelatine|galatine|soja\s?saus|sojasaus|soy sauce|ketjap|kecap|chocolade|chocolat|schokolade|couverture|bouillon|fond($|\s)|br[üu]he($|\s)|(^|\s)(broth|stock|caldo)($|\s)|worst|vleeswaren|pesto|mayonaise|mayo($|\s)|paneermeel|panko|curry\s?pasta|kerriepasta|oestersaus|vissaus|fish sauce|worcester/;
function setCentralList(rows) {
  centralIndex = new Map();
  centralForeign = new Map();
  const entries = [];
  // Alleen de namen in de taal van de kok geven een ingrediënt zijn naam: "boter" is Boter, niet het Franse "beurre"
  // (dat "boter" als andere schrijfwijze heeft). De andere talen staan apart (centralForeign).
  const ownLang = typeof currentLanguage === 'string' && currentLanguage ? currentLanguage : 'nl';
  centralRows = (rows || []).filter(x => (!x.status || x.status === 'approved') && (!x.lang || x.lang === ownLang));
  for (const x of rows || []) {
    if (x.status && x.status !== 'approved') continue;
    const index = !x.lang || x.lang === ownLang ? centralIndex : centralForeign;
    const p = {
      id: `savour:${x.key}`,
      name: capitalizeFirst(x.name || x.key),
      aliases: x.aliases || [],
      allergens: x.allergens || [],
      known: true,
      note: '',
      central: true
    };
    entries.push([index, p, x]);
  }
  // Eerst de eigen naam van elk ingrediënt, dan pas de andere schrijfwijzen: "karamel" is Karamel (met melk), ook al
  // staat het woord ook bij Suiker als schrijfwijze.
  const put = (index, k, p) => k && !index.has(k) && index.set(k, p);
  for (const [index, p, x] of entries) put(index, x.key, p);
  for (const [index, p, x] of entries) put(index, productKey(x.name), p);
  for (const [index, p, x] of entries) for (const k of x.aliases || []) put(index, productKey(k), p);
}
// Het ingrediënt uit de Savour-lijst voor een naam, of null. Per merk verschillend: nog niet bevestigd.
function centralProduct(key, scope) {
  let hit = centralIndex.get(key) ? { p: centralIndex.get(key), sure: true } : centralNear(key);
  // Alleen bekend in een andere taal: de allergenen tellen wel, de naam blijft het woord van de kok.
  if (!hit) {
    const other = centralForeign.get(key)
      ? { p: centralForeign.get(key), sure: true }
      : centralNear(key, centralForeign);
    if (other) hit = { ...other, p: { ...other.p, name: capitalizeFirst(key) } };
  }
  if (!hit) return null;
  const { p, sure } = hit;
  const brand = BRAND_DEPENDENT.test(key) || BRAND_DEPENDENT.test(productKey(p.name));
  // Heet het precies zo als in de Savour-lijst, dan zijn de 14 wettelijke allergenen daar met de hand nagelopen.
  const exact = sure && p.id === `savour:${key}`;
  return { ...p, scope, known: sure && !brand, brand, exact };
}

// Staat een naam niet letterlijk in de Savour-lijst, dan zoekt Savour verder (2026-11-08):
//   zeker (telt meteen): het enkelvoud ("carrots" → carrot, "egg yolks" → egg yolk) en de naam zonder toevoeging
//     erachter ("zalmfilet met vel" → zalmfilet, "demerara sugar for glazing" → demerara sugar);
//   niet zeker (voorstel, de kok kijkt het na): zonder woorden ervoor ("rijpe trostomaten" → trostomaten,
//     "plain flour" → flour). Zo telt kokosmelk nooit stilletjes als melk.
const CENTRAL_TAIL =
  /\s(?:met|zonder|voor|om|van|with|without|for|to|mit|ohne|für|zum|zur|con|sin|para|avec|sans|pour)\s.*$/;
// Bijvoeglijke woorden ervoor die het ingrediënt niet veranderen: weglaten is zeker ("glatte petersilie").
const CENTRAL_SAFE_WORDS = new Set(
  (
    'vers verse koud koude warm warme rijp rijpe fijne grove droog droge zachte ' +
    'fresh cold warm ripe plain strong flat-leaf soft dried ' +
    'frisch frische frischer kalt kaltes kalte reif reife weich weiche glatt glatte ' +
    'fresco fresca frescos frescas frío fría maduro madura maduros maduras ' +
    'frais fraîche froid froide mûr mûre mûres plat plate liso lisa ' +
    // Bereid of afgemeten, maar hetzelfde ingrediënt: "grated ginger", "pincée de sel", "gemahlene Mandeln".
    'geraspte geraspt gemalen gehakte snuf snufje grated crushed ground chopped pinch of ' +
    'geriebener geriebene gemahlene gemahlen zerstoßene gehackte prise ' +
    'rallado rallada molido molida machacada machacado picado picada pizca de ' +
    'râpé râpée concassé concassée moulu moulue haché hachée pincée'
  ).split(' ')
);
// Enkelvoud van één woord (Engels, Spaans, Frans: -s/-es; Nederlands, Duits: -en/-n/-e).
function singularsOf(last) {
  const forms = new Set([last]);
  if (last.length > 3) {
    if (/ies$/.test(last)) forms.add(last.replace(/ies$/, 'y'));
    if (/(?:ch|sh|ss|x|o)es$/.test(last)) forms.add(last.replace(/es$/, ''));
    if (/s$/.test(last) && !/ss$/.test(last)) forms.add(last.replace(/s$/, ''));
    if (/en$/.test(last)) forms.add(last.replace(/en$/, ''));
    if (/([bcdfgklmnprstvz])\1en$/.test(last)) forms.add(last.replace(/([bcdfgklmnprstvz])\1en$/, '$1'));
    if (/n$/.test(last)) forms.add(last.replace(/n$/, ''));
    if (/e$/.test(last)) forms.add(last.replace(/e$/, ''));
    if (/eren$/.test(last)) forms.add(last.replace(/eren$/, 'eer'));
    // Nederlands met een open lettergreep: "abrikozen" → abrikoos, "frambozen" → framboos, "peren" → peer.
    if (/[^aeiou][aeiou][bdfgklmnprstvz]en$/.test(last))
      forms.add(last.replace(/([aeiou])([bdfgklmnprstvz])en$/, (m, v, c) => v + v + ({ z: 's', v: 'f' }[c] || c)));
  }
  return [...forms];
}

// Afgeleid van één ingrediënt (2026-11-17): jam, coulis, sorbet of gel van abrikoos is Abrikoos, in alle vijf talen
// ("abrikozensorbet", "apricot jam", "Aprikosenmarmelade", "coulis d'abricot", "mermelada de albaricoque").
// Bij deze vormen komen geen allergenen bij: meteen zeker. Bij mousse, crème, ijs en saus vaak wel (melk, ei):
// dan een voorstel dat de kok nakijkt.
// "coelie" is hoe veel ijsmakers coulis schrijven ("framboos coelie", dagrapport 06-12-2026).
const DERIVED_SURE = (
  'jam confituur gel gelei coulis coelie sorbet sorbetijs puree purée compote siroop stroop sap chips poeder pulp nectar ' +
  'jelly juice syrup powder ' +
  'marmelade konfitüre konfiture gelee püree mus kompott sirup saft pulver ' +
  'mermelada confitura sorbete gelatina puré compota sirope almíbar zumo jugo ' +
  'confiture gelée sirop jus poudre'
).split(' ');
// Variegato, sorbetmix en (smaak)pasta (dagrapport 06-12-2026): "amarena variegato" → Amarenakers, "pandan smaakpasta"
// → Pandan. Daar zit vaak meer in (suiker, glucose, soms melk): een voorstel dat de kok nakijkt.
const DERIVED_CHECK = (
  'mousse crème creme ijs roomijs saus sauce soße sosse eis helado crema salsa glace ' +
  'variegato sorbetmix smaakpasta pasta'
).split(' ');
const DERIVED_LINK = new Set('van de d del della di du des von vom aus of à a la al au aux le les'.split(' '));
function centralDerived(key, index = centralIndex) {
  const words = key.split(' ').filter(Boolean);
  if (!words.length) return null;
  // Enkelvoud eerst ("abrikozen" → Abrikoos, niet een los ingrediënt "Abrikozen"), de naam zoals hij is als laatste.
  const lookup = phrase => {
    if (!phrase || phrase.length < 3) return null;
    const forms = centralSingulars(phrase).sort((a, b) => (a === phrase) - (b === phrase) || a.length - b.length);
    for (const k of forms) if (k.length >= 3 && index.get(k)) return index.get(k);
    return null;
  };
  const formOf = w => (DERIVED_SURE.includes(w) ? 'sure' : DERIVED_CHECK.includes(w) ? 'check' : '');
  const tries = [];
  // "<vorm> van/de/d' <ingrediënt>": coulis d'abricot, mermelada de albaricoque, gel van passievrucht.
  if (words.length >= 3 && formOf(words[0]) && DERIVED_LINK.has(words[1])) {
    let i = 1;
    while (i < words.length - 1 && DERIVED_LINK.has(words[i])) i++;
    tries.push([words.slice(i).join(' '), formOf(words[0])]);
  }
  // "<ingrediënt> <vorm>": apricot jam, Aprikosen Marmelade.
  if (words.length >= 2 && formOf(words[words.length - 1]))
    tries.push([words.slice(0, -1).join(' '), formOf(words[words.length - 1])]);
  // Eén samengesteld woord (Nederlands, Duits): abrikozensorbet, Aprikosenmarmelade, kalfsjus.
  if (words.length === 1)
    for (const form of [...DERIVED_SURE, ...DERIVED_CHECK]) {
      const w = words[0];
      if (form.length < 3 || !w.endsWith(form) || w.length - form.length < 3) continue;
      const stem = w.slice(0, -form.length);
      // Met en zonder tussen-s ("kalfs-jus"), en met de -e die het Duits weglaat ("Himbeer-sorbet" → Himbeere).
      for (const s of new Set([stem, stem.replace(/s$/, ''), stem.replace(/-$/, ''), `${stem}e`]))
        tries.push([s, formOf(form)]);
    }
  for (const [phrase, kind] of tries) {
    const p = lookup(phrase);
    if (p) return { p, sure: kind === 'sure' };
  }
  return null;
}
// Alle vormen van een naam: het eerste en het laatste woord in enkelvoud ("yemas de huevo" → yema de huevo).
function centralSingulars(phrase) {
  const words = phrase.split(' ');
  const out = new Set();
  const firsts = singularsOf(words[0]);
  const lasts = words.length > 1 ? singularsOf(words[words.length - 1]) : [''];
  for (const a of firsts)
    for (const b of lasts) out.add(words.length > 1 ? [a, ...words.slice(1, -1), b].join(' ') : a);
  return [...out];
}
function centralNear(key, index = centralIndex) {
  if (!key || !index.size) return null;
  const find = phrase =>
    centralSingulars(phrase)
      .map(k => index.get(k))
      .find(Boolean);
  // Eerst de naam zelf (ook in enkelvoud), dan een afgeleide vorm van één ingrediënt ("abrikozensorbet" → Abrikoos).
  const self = find(key);
  if (self) return { p: self, sure: true };
  const derived = centralDerived(key, index);
  if (derived) return derived;
  // Ook bijvoeglijke woorden erachter, zoals in het Spaans en Frans: "jengibre rallado", "persil plat", "agua fría".
  const tail = key.replace(CENTRAL_TAIL, '').trim().split(' ');
  while (tail.length > 1 && CENTRAL_SAFE_WORDS.has(tail[tail.length - 1])) tail.pop();
  const base = tail.join(' ');
  for (const phrase of base === key ? [key] : [key, base]) {
    const p = find(phrase);
    if (p) return { p, sure: true };
  }
  const words = base.split(' ');
  for (let i = 1; i < words.length; i++) {
    const phrase = words.slice(i).join(' ');
    if (phrase.length < 3) continue;
    const p = find(phrase);
    if (p) return { p, sure: words.slice(0, i).every(w => CENTRAL_SAFE_WORDS.has(w)) };
  }
  return null;
}
const learnedNotIngredient = key => notIngredientOwn.has(key) || notIngredientAll.has(key);
// Geen ingrediënt: een stukje uitleg of bereiding (vaste regels in product-families.js) of geleerd.
const isNotIngredient = key => !!key && (productFamily(key)?.kind === 'junk' || learnedNotIngredient(key));

// Onthoudt dat een naam geen ingrediënt is, voor dit account. Lukt opslaan niet (tabel bestaat nog niet), dan
// alleen voor dit bezoek.
async function rememberNotIngredient(key) {
  if (!key || notIngredientOwn.has(key)) return;
  notIngredientOwn.add(key);
  if (demoMode || !currentUser) return;
  const { error } = await supabaseClient
    .from('ingredient_feedback')
    .upsert({ key, kind: 'not_ingredient' }, { onConflict: 'user_id,key,kind', ignoreDuplicates: true });
  if (error) console.warn('Geen ingrediënt onthouden:', error.message);
}

function allergenShown(code, scope) {
  if (!ALLERGEN_EXTRA.has(code)) return true;
  return (productExtras.get(scope) || []).includes(code);
}
const shownAllergens = (codes, scope) => codes.filter(c => allergenShown(c, scope));

function allergenHints(name) {
  return withDerived(productKey(name), allergenKeywords(name));
}

// Alleen wat de trefwoorden zelf vinden, zonder wat daaruit volgt (melk → lactose → FODMAP).
function allergenKeywords(name) {
  const key = productKey(name);
  if (!key || ALLERGEN_HINT_SKIP.test(key)) return [];
  const found = new Set();
  for (const [re, codes] of ALLERGEN_HINTS) if (re.test(key)) codes.forEach(c => found.add(c));
  return [...found];
}

// Wat uit een ander kenmerk volgt: melk doet lactose vermoeden (behalve bij lactosevrije producten en harde kaas),
// en lactose, fructose, ui, knoflook en peulvruchten zijn FODMAP's. Ook gebruikt voor de basislijst, die alleen de
// 14 wettelijke allergenen kent. Geeft de codes in de vaste volgorde.
function withDerived(key, codes) {
  const found = new Set(codes);
  if (found.has('melk')) found.add('lactose');
  for (const [re, code] of ALLERGEN_HINT_NOT) if (re.test(key)) found.delete(code);
  if (found.has('knoflook')) found.add('ui'); // knoflook is een uiachtige
  if (['lactose', 'fructose', 'ui', 'knoflook', 'peulvruchten'].some(c => found.has(c))) found.add('fodmap');
  for (const [re, code] of ALLERGEN_HINT_NOT) if (code === 'fodmap' && re.test(key)) found.delete(code);
  return ALLERGENS.map(a => a[0]).filter(c => found.has(c));
}

// Basislijst met ingrediënten uit Open Food Facts (tools/build-ingredient-base.mjs): namen in vijf talen en de
// allergenen. Pas geladen als iemand een product toevoegt; zonder internet werkt Savour met de trefwoorden hierboven.
let ingredientBase = null;
let ingredientBaseLoading = null;

function loadIngredientBase() {
  if (ingredientBase) return Promise.resolve(ingredientBase);
  if (!ingredientBaseLoading)
    ingredientBaseLoading = Promise.all([
      ...['/js/data/ingredient-base.json', '/js/data/ingredient-nevo.json', '/js/data/ingredient-extra.json'].map(url =>
        fetch(url)
          .then(r => (r.ok ? r.json() : null))
          .catch(() => null)
      ),
      approvedIngredients()
    ])
      .then(([data, nevo, extra, approved]) => {
        if (!data?.items) throw new Error('geen basislijst');
        const index = new Map();
        for (const item of data.items)
          for (let l = 1; l <= 5; l++)
            for (const n of String(item[l] || '').split('|')) {
              const k = productKey(n);
              if (k && !index.has(k)) index.set(k, item);
            }
        // Aanvulling met Savours eigen lijst (product-families.js): namen die Open Food Facts niet in het
        // Nederlands kent, zoals spitskool en kropsla. Apart gemarkeerd, zodat de bronvermelding klopt.
        for (const [n, head, allergens] of savourVocabulary()) {
          const k = productKey(n);
          if (k && !index.has(k)) index.set(k, [allergens.join(','), head, '', '', '', '', 0, 'savour']);
        }
        // Aanvulling met de Nederlandse namen uit NEVO (tools/build-ingredient-nevo.mjs). Elke NEVO-naam wijst naar
        // zijn kern: "pastinaak gekookt" en "kropsla rauw" vinden Pastinaak en Kropsla. Staat de kern al in de
        // basislijst, dan gelden die allergenen.
        const main = new Map();
        for (const [allergens, name, names] of nevo?.items || []) {
          const mainKey = productKey(name);
          if (!mainKey) continue;
          const item = index.get(mainKey) || [allergens, name, '', '', '', '', 0, 'nevo'];
          for (const k of [
            mainKey,
            ...String(names || '')
              .split('|')
              .map(productKey)
          ])
            if (k && !index.has(k)) {
              index.set(k, item);
              if (k !== mainKey) main.set(k, mainKey);
            }
        }
        // Aanvulling (tools/build-ingredient-extra.mjs): namen uit Wikipedia en Savours eigen controlelijst. Een naam
        // met een hoofdnaam is een andere schrijfwijze van wat Savour al kent ("Doyenné du Comice" → peer).
        const alias = new Map();
        for (const [allergens, name, names, source, head] of extra?.items || []) {
          const headKey = head ? productKey(head) : '';
          const item = (headKey && index.get(headKey)) || [allergens, name, '', '', '', '', 0, source];
          for (const k of [
            productKey(name),
            ...String(names || '')
              .split('|')
              .map(productKey)
          ])
            if (k && !index.has(k)) {
              index.set(k, item);
              if (headKey && k !== headKey) alias.set(k, main.get(headKey) || headKey);
            }
        }
        // Door de beheerder goedgekeurde namen uit recepten (/admin → Ingrediënten). Met een hoofdproduct ("kalfs jus"
        // → Kalf) wordt het product naar het hoofdproduct genoemd; de allergenen zijn wat de beheerder vastlegde.
        // Alleen namen in de taal van de kok geven een product zijn naam. Een goedgekeurde naam uit een andere taal
        // ("beurre", met "boter" als andere schrijfwijze) helpt wel bij herkennen, maar dan houdt Savour het woord van
        // de kok zelf aan: anders kreeg een Nederlandse kok "Beurre", "Oignon" en "Karfiol" (testronde 2026-11-17).
        const ownLang = typeof currentLanguage === 'string' && currentLanguage ? currentLanguage : 'nl';
        for (const x of approved || []) {
          const headKey = x.head ? productKey(x.head) : '';
          const nameKey = productKey(x.name);
          const item = [(x.allergens || []).join(','), x.name, '', '', '', '', 0, 'lijst'];
          if (x.lang && x.lang !== ownLang) {
            for (const k of [x.key, nameKey, ...(x.aliases || []).map(productKey)])
              if (k && !index.has(k)) index.set(k, item);
            continue;
          }
          // Goedgekeurd door de beheerder gaat voor de vaste lijsten: "gelatine" is dan wat Savour zelf vastlegde,
          // niet de naam uit Open Food Facts zonder allergenen.
          for (const k of [x.key, nameKey, ...(x.aliases || []).map(productKey)])
            if (k) {
              main.delete(k);
              alias.delete(k);
              index.set(k, item);
              if (headKey && k !== headKey) alias.set(k, headKey);
              else if (!headKey && nameKey && k !== nameKey) main.set(k, nameKey);
            }
        }
        ingredientBase = { index, main, alias, nevo: nevo?.version || '' };
        return ingredientBase;
      })
      .catch(() => {
        ingredientBaseLoading = null;
        return null;
      });
  return ingredientBaseLoading;
}

// Goedgekeurde ingrediënten uit de database (supabase/2026-11-06-ingredientenlijst-goedkeuren.sql). Zonder
// verbinding, in de demo of voordat de tabel bestaat: gewoon de vaste lijst.
function approvedIngredients() {
  if (demoMode || typeof supabaseClient === 'undefined') return Promise.resolve(null);
  return loadIngredientList().then(rows => (rows ? rows.filter(x => x.status === 'approved') : null));
}

// De hele Savour-lijst (goedgekeurd en "geen ingrediënt"), één keer per bezoek. De database geeft per vraag hooguit
// 1000 rijen; daarom in stukken, tegelijk opgehaald.
let ingredientListLoading = null;
function loadIngredientList() {
  if (ingredientListLoading) return ingredientListLoading;
  const page = 1000;
  // Alleen het eerste stuk telt het totaal; opnieuw tellen per stuk kostte de database bij elk stuk extra tijd.
  const query = (count = false) =>
    supabaseClient
      .from('ingredient_list')
      .select('key,name,head,aliases,allergens,status,lang', count ? { count: 'exact' } : undefined)
      .in('status', ['approved', 'junk'])
      .order('id');
  ingredientListLoading = query(true)
    .range(0, page - 1)
    .then(async first => {
      if (first.error) return null;
      const pages = Math.ceil((first.count || 0) / page);
      const rest = await Promise.all(
        Array.from({ length: Math.max(0, pages - 1) }, (_, i) => query().range((i + 1) * page, (i + 2) * page - 1))
      );
      return [...(first.data || []), ...rest.flatMap(r => r.data || [])];
    })
    .catch(() => null);
  ingredientListLoading.then(rows => rows || (ingredientListLoading = null));
  return ingredientListLoading;
}

// Zoekt een naam in de basislijst: eerst de hele naam, dan een deel ervan, van achteren ("koude roomboter" →
// "roomboter", "witte peper" → "peper"). Geeft { name, allergens } of null.
function ingredientBaseMatch(name) {
  const index = ingredientBase?.index;
  const words = productKey(name).split(' ').filter(Boolean);
  if (!index || !words.length) return null;
  for (let len = words.length; len > 0; len--)
    for (let start = words.length - len; start >= 0; start--) {
      const k = words.slice(start, start + len).join(' ');
      if (len < words.length && k.length < 4) continue;
      const item = index.get(k);
      // Een deel van de naam gevonden ("pasta" in "thaise curry pasta"): de uitzonderingen op de hele naam gelden
      // ook hier, anders krijgt currypasta de gluten van pasta.
      const whole = words.join(' ');
      if (item)
        return {
          name: ingredientBase.main?.get(k) || ingredientBase.alias?.get(k) || k,
          allergens: (item[0] ? item[0].split(',') : []).filter(
            c => !ALLERGEN_HINT_NOT.some(([re, code]) => code === c && re.test(whole))
          ),
          own: item[7] === 'savour' || item[7] === 'lijst',
          nevo: item[7] === 'nevo' || !!ingredientBase.main?.has(k),
          wiki: item[7] === 'wiki',
          // Een andere schrijfwijze: het product krijgt de hoofdnaam ("spruit" → Spruitjes).
          named: !!ingredientBase.alias?.has(k)
        };
    }
  // Geen losse naam gevonden, maar Savour kent het hoofdproduct: "spitskool" is Kool, "gepekeld buikspek" Varken.
  const fam = productFamily(name);
  if (fam && ['head', 'produce', 'fish', 'known'].includes(fam.kind))
    return { name: productKey(fam.name), allergens: fam.allergens || [], own: true };
  return null;
}

// Uitleg boven de allergenen bij een nieuw product, met de bronvermelding die de licentie van Open Food Facts vraagt.
function productHintHtml({ base, codes }) {
  if (!base && !codes.length) return '';
  const source = !base
    ? ''
    : base.nevo
      ? `<p class="product-source">Basislijst: <a href="https://www.rivm.nl/nederlands-voedingsstoffenbestand" target="_blank" rel="noopener">NEVO online versie ${esc(ingredientBase?.nevo || '')}, RIVM, Bilthoven</a></p>`
      : base.wiki
        ? '<p class="product-source">Basislijst: naam uit <a href="https://nl.wikipedia.org/wiki/Categorie:Lijsten_van_voedsel" target="_blank" rel="noopener">Wikipedia</a> (CC BY-SA) of <a href="https://www.wikidata.org" target="_blank" rel="noopener">Wikidata</a> (CC0)</p>'
        : !base.own
          ? '<p class="product-source">Basislijst: © <a href="https://world.openfoodfacts.org/terms-of-use" target="_blank" rel="noopener">Open Food Facts contributors</a>, ODbL</p>'
          : '';
  const found = base
    ? `<p class="product-hint"><span>Gevonden in de basislijst</span>: <b translate="no">${esc(base.name)}</b></p>`
    : '';
  const advice = codes.length
    ? '<p class="product-hint">Voorstel van Savour op basis van de naam. Pas het aan als het bij jouw merk anders is.</p>'
    : '<p class="product-hint">Savour kent hier geen allergenen bij. Weet je dat er wel iets in zit, vink het dan aan.</p>';
  return found + advice + source;
}

// Voorstel voor een nieuw product: de basislijst plus de eigen trefwoorden (die ook sulfiet in wijn en ei in
// mayonaise kennen). Altijd een voorstel; de kok controleert het etiket.
function allergenSuggestion(name) {
  const base = ingredientBaseMatch(name);
  return { base, codes: withDerived(productKey(name), [...(base?.allergens || []), ...allergenHints(name)]) };
}

// Bewerkingen en snijwijzen veranderen het product niet: gezeefde bloem is bloem, venkel brunoise is venkel.
const PRODUCT_PREP_WORDS =
  /(^|\s)(gezeefde?|gesmolten|(fijn|grof|rag)?\s?gehakte?|(fijn|grof|rag)?\s?gesneden|fijngesneden|fijngehakte?|geraspte?|geschilde?|gewassen|koude?|zachte?|lauwe?|ontdooide?|ingekookte?|gesnipperde?|gehalveerde?|gekneusde?|geplukte?|gecutterde?|op kamertemperatuur|in (blok|blokjes|blokken|reepjes|plakjes|stukjes|stukken|ringen|partjes|vieren)|brunoise|bruinoise|brunoïse|julienne|julliene|julienne|chiffonade|blokjes|blokken|reepjes|plakjes|schijfjes|schijf|schijven|ringen|partjes|stukjes|naturel|diepvries|d\/v|huisgemaakte?|zelfgemaakte?)(?=\s|$)/g;
// Woordjes die overblijven als de rest van de regel is weggehaald: "gelatine per (100 gram massa)".
const PRODUCT_TRAILING_WORDS = /(\s(in|van|a|à|per|tot|met|of|en|op|circa|ca\.?|\+\/-|±|x))+$/;
// Een hoeveelheid die nog niet is ingevuld, vóór de naam: "…. gram wasabi poeder", "b gram yuzu", "x bos kruiden".
// Ook "of butter =" (een alternatief uit een Engels recept) en "lavendel meringue:" houden alleen de naam.
const PRODUCT_EMPTY_AMOUNT =
  /^(?:[….·_+\-\s]+|\d+(?=[a-z])|[a-z]\s+(?=(?:gram|gr|ml|cl|dl|kg|stuks?|bos|bosje|el|tl)\s)|x\s+|(?:gram|kilo)(?=[a-z]{4,}))*(?:(?:gram|grams|gr|ml|cl|dl|kg|kilo|deciliter|liter|ltr|stuks?|bos|bosje|bosjes|bossen|el|tl|eetl|tsp|tbsp|fles|flessen|flesje|flesjes|pak|pakje|pakjes|pakken|pot|potten|potje|zak|zakken|zakje|zakjes|blik|blikken|krop|kroppen|plaat|platen|tak|takken|stokje|stokjes|teen|teentje|teentjes|tenen|bol|bollen|druppel|druppels|scheut|scheutje|beetje|halve|klein)\s+(?:of\s+)?(?=\S))*/;
// Hoeveelheden zonder getal, als heel woord: "snufje zout" wordt "zout", niet "je zout".
const PRODUCT_AMOUNT_WORDS =
  /(^|\s)(naar smaak|naar behoefte|scheutjes?|scheut|snufjes?|snuf|mespuntjes?|mespunt|eventueel|evt\.?|to taste|as needed|pinch|dash|nach geschmack|nach belieben|al gusto|à volonté|selon le goût)(?=\s|$)/gi;

// Engelse koks schrijven de bewerking en het aantal vóór de naam: "peeled and finely sliced onion", "tbd carrots",
// "pcs star anise", "splash of white wine vinegar", "n.2 bay leaves" (24-12-2026). Alleen woorden die het ingrediënt
// niet veranderen: "minced", "dried" en "smoked" blijven staan. Aan het begin, zodat "sliced bread" een naam houdt.
const PRODUCT_LEAD_EN =
  /^(?:\?+\s*|(?:tbd|pcs?|n°|no?\.\s?\d*|to cover|splash of|knob of|handful of|sprigs? of|(?:sticks|strips) (?=dried))\s+|n\s+(?=nori|bay)|(?:pre[\s-]?|re[\s-]?)?(?:peeled|hydrated)\s+(?!tomato|marcona|almond)|(?:(?:finely|roughly|thinly|freshly|coarsely)\s+)?(?:chopped|sliced|diced|trimmed|cubed|picked)\s+(?!bread|tomato|ham\b|beef|pork|veal|lamb\b)|(?:finely|coarsely)\s+(?=grated)|and\s+(?=(?:finely |roughly |thinly )?(?:chopped|sliced|diced|grated|trimmed|cubed))|medium sized\s+)+(?=\p{L}{3})/u;
// En wat er in het Engels achter een streepje staat: "salt - only if needed", "butter – cubed and softened".
const PRODUCT_TAIL_EN =
  /\s+[-–—]\s*(?:$|(?:as required|only if|cubed|chopped|sliced|softened|woody|pinch|picked).*$)|\s+(?:finely|roughly) chopped$|\s+cut in half$/;

// Naam van een product of ingrediënt om op te zoeken, zodat "Bloem 500 gm", "bloem gezeefd 300gm" en "250 gram
// bloem" allemaal "bloem" worden: kleine letters, zonder tekst tussen haakjes of na een komma, zonder "naar
// smaak", zonder maten ("3 mm"), zonder alles vanaf een getal ("peren 12 stuks", "gelatine per 100 gram") en zonder
// bewerkingen. "Type 405" en "tipo 00" blijven staan: dat is een soort bloem.
// Een scherm vraagt dit duizenden keren voor dezelfde namen; daarom onthoudt Savour de uitkomst.
const productKeyMemo = new Map();
function productKey(text) {
  const raw = String(text || '');
  let k = productKeyMemo.get(raw);
  if (k === undefined) {
    if (productKeyMemo.size > 50000) productKeyMemo.clear();
    k = computeProductKey(raw);
    productKeyMemo.set(raw, k);
  }
  return k;
}

function computeProductKey(text) {
  let s = text
    .toLocaleLowerCase('nl-NL')
    // Krul-apostrof en gewone apostrof zijn hetzelfde: "d’œuf" = "d'œuf".
    .replace(/[’‘`´]/g, "'")
    .replace(/\([^)]*\)?/g, ' ')
    .split(/[,;|]/)[0]
    .replace(PRODUCT_AMOUNT_WORDS, ' ')
    .replace(/[*•·]/g, ' ')
    .replace(/(^|\s)\d+(?:[.,]\d+)?\s?(mm|cm)(?=\s|$)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(PRODUCT_EMPTY_AMOUNT, '')
    .replace(PRODUCT_LEAD_EN, '')
    .replace(PRODUCT_TAIL_EN, '')
    .replace(/^of\s+/, '')
    .replace(/\s*[=:]+$/, '')
    .trim();
  const words = s.split(' ');
  const cut = words.findIndex(
    (w, i) => i > 0 && /^[\d½⅓⅔¼¾⅛⅜⅝⅞]/.test(w) && !/^(type|tipo|nr\.?|no\.?|nummer)$/.test(words[i - 1])
  );
  if (cut > 0)
    s = words
      .slice(0, cut)
      .join(' ')
      .replace(/\s+[-–—]$/, '');
  // "butter = 10 grams of moisture" wordt pas na het afknippen "butter =": ook dan het "=" weg, zodat de sleutel
  // van een regel en die van een opgeslagen schrijfwijze altijd gelijk zijn.
  for (let i = 0; i < 3; i++) {
    const next = s
      .replace(PRODUCT_PREP_WORDS, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(PRODUCT_TRAILING_WORDS, '')
      .replace(/\s*[=:]+$/, '');
    if (!next || next === s) break;
    s = next;
  }
  return s.trim();
}

// Een allergeencode achteraan ("1.200 g Eier C", "Butter G, A": Oostenrijkse recepten) hoort niet bij de naam;
// sommige koks houden die letters bewust in hun recept. "Vitamine C" is geen code; een eimaat ("eieren M") ook niet,
// maar die hoort evenmin bij de naam.

const ingredientKeyMemo = new Map();
function ingredientKey(line) {
  const raw = String(line || '');
  let key = ingredientKeyMemo.get(raw);
  if (key === undefined) {
    if (ingredientKeyMemo.size > 50000) ingredientKeyMemo.clear();
    key = computeIngredientKey(raw);
    ingredientKeyMemo.set(raw, key);
  }
  return key;
}
function computeIngredientKey(line) {
  const plain = String(line || '')
    .replace(/^\s*(circa|ca\.?|ongeveer|±|\+\/-)\s+/i, '')
    .replace(/(?<=\p{L}{2,}\)?)\s+[ABCDEFGHLMNOPR](?:\s*[,/]\s*[ABCDEFGHLMNOPR])*\s*$/u, m =>
      /vitamine?\s+\S+$/i.test(String(line).trim()) ? m : ''
    );
  return productKey(ingredientNameOf(plain));
}

// Voorstel voor een ingrediënt zonder product: een product waarvan de naam vooraan of achteraan staat ("patent
// bloem" en "bloem type 405" → Bloem). Nooit als de naam een allergeen doet vermoeden dat het product niet heeft:
// "pinda olie" is geen gewone olie. De kok bevestigt het voorstel altijd zelf.
function productSuggestionFor(scope, key) {
  const hints = allergensEu(allergenHints(key));
  let best = null;
  let bestLength = 0;
  for (const p of productsIn(scope))
    for (const n of [p.name, ...p.aliases]) {
      const k = productKey(n);
      if (!k || k.length <= bestLength || k === key) continue;
      if (!key.endsWith(' ' + k) && !key.startsWith(k + ' ')) continue;
      if (hints.some(c => !p.allergens.includes(c))) continue;
      best = p;
      bestLength = k.length;
    }
  return best;
}

async function loadProducts() {
  productsReady = true;
  productExtras = new Map();
  if (demoMode) {
    products = demoProducts();
    setCentralList(demoCentral());
    return;
  }
  products = [];
  if (!currentUser) return;
  // De Savour-lijst laadt hier niet meer: zie ensureCentralList.
  const [{ data, error }, settings, own] = await Promise.all([
    supabaseClient
      .from('products')
      .select('id,user_id,team_id,name,aliases,allergens,allergens_known,allergen_note,updated_at')
      .order('name'),
    supabaseClient.from('product_settings').select('user_id,team_id,allergen_extras'),
    supabaseClient.from('ingredient_feedback').select('key').eq('kind', 'not_ingredient')
  ]);
  notIngredientOwn = new Set((own.data || []).map(x => x.key));
  productSettingsReady = !settings.error;
  (settings.data || []).forEach(row =>
    productExtras.set(
      row.team_id ? String(row.team_id) : 'own',
      Array.isArray(row.allergen_extras) ? row.allergen_extras : []
    )
  );
  if (error) {
    productsReady = false;
    return;
  }
  products = (data || []).map(productFromRow);
}

// De Savour-lijst (± 15.000 namen, ± 2 MB) is alleen nodig voor allergenen. Sinds 7-11-2026 laadde hij bij elk
// openen van de app en dat maakte Savour merkbaar trager; nu pas bij het eerste scherm met allergenen (recept,
// Ingrediënten, allergenenkaart, printen). Lukt laden niet, dan zoals voorheen alleen je eigen ingrediënten.
// centralListTried: er is een poging gedaan (gelukt of niet); pas dan tonen schermen hun allergenen.
let centralListTried = false;
let centralListLoading = null;
function ensureCentralList() {
  if (demoMode || centralListTried) return Promise.resolve();
  if (!centralListLoading)
    centralListLoading = loadIngredientList().then(all => {
      centralListLoading = null;
      if (!currentUser || demoMode) return;
      centralListTried = true;
      if (all) {
        notIngredientAll = new Set(all.filter(x => x.status === 'junk').map(x => x.key));
        setCentralList(all);
      }
      refreshAllergenViews();
    });
  return centralListLoading;
}

// Na het laden van de Savour-lijst: alleen het allergenenblok van het open recept en het scherm Allergenen opnieuw
// tekenen, zodat niemand van zijn plek in een recept springt.
function refreshAllergenViews() {
  const active = document.querySelector('#appShell .view.active')?.id;
  if (active === 'detail' && currentId) renderRecipeAllergens(findRecipe(currentId));
  else if (active === 'products') renderProducts();
}

function productFromRow(row) {
  return {
    id: String(row.id),
    scope: row.team_id ? String(row.team_id) : 'own',
    name: row.name || '',
    aliases: Array.isArray(row.aliases) ? row.aliases : [],
    allergens: Array.isArray(row.allergens) ? row.allergens : [],
    known: !!row.allergens_known,
    note: row.allergen_note || ''
  };
}

// Een paar namen uit de Savour-lijst voor de demo: peper telt direct, gelatine vraagt Savour per keuken.
// demoCentral() geeft ze met de naam in de taal van de demo.
const DEMO_CENTRAL_NAMES = {
  peper: { en: 'Pepper', de: 'Pfeffer', es: 'Pimienta', fr: 'Poivre' },
  gelatine: { es: 'Gelatina', fr: 'Gélatine' }
};
function demoCentral() {
  const lang = typeof currentLanguage === 'undefined' ? 'nl' : currentLanguage;
  return DEMO_CENTRAL.map(x => ({ ...x, name: DEMO_CENTRAL_NAMES[x.key]?.[lang] || x.name }));
}
const DEMO_CENTRAL = [
  {
    key: 'peper',
    name: 'Peper',
    aliases: ['witte peper', 'zwarte peper', 'white pepper', 'weißer pfeffer', 'pimienta blanca', 'poivre blanc'],
    allergens: [],
    status: 'approved'
  },
  {
    key: 'gelatine',
    name: 'Gelatine',
    aliases: ['blad gelatine'],
    allergens: ['varkensvlees', 'rundvlees'],
    status: 'approved'
  }
];

// Voorbeeldproducten in de demo: de beurre blanc is bijna compleet, zodat je ziet wat er nog mist. Met de namen
// in elke taal van de demo (js/features/demo.js), zodat de allergenen ook in het Engels of Frans kloppen.
const DEMO_PRODUCT_NAMES = {
  sjalot: { nl: 'Sjalot', en: 'Shallot', de: 'Schalotte', es: 'Chalota', fr: 'Échalote' },
  wijn: {
    nl: 'Droge witte wijn',
    en: 'Dry white wine',
    de: 'Trockener Weißwein',
    es: 'Vino blanco seco',
    fr: 'Vin blanc sec'
  },
  azijn: {
    nl: 'Witte wijnazijn',
    en: 'White wine vinegar',
    de: 'Weißweinessig',
    es: 'Vinagre de vino blanco',
    fr: 'Vinaigre de vin blanc'
  },
  boter: { nl: 'Roomboter', en: 'Butter', de: 'Butter', es: 'Mantequilla', fr: 'Beurre' },
  zout: { nl: 'Zout', en: 'Salt', de: 'Salz', es: 'Sal', fr: 'Sel' }
};
function demoProducts() {
  const lang = DEMO_PRODUCT_NAMES.sjalot[currentLanguage] ? currentLanguage : 'en';
  const p = (id, allergens, aliases = []) => ({
    id: 'demo-p-' + id,
    scope: 'own',
    name: DEMO_PRODUCT_NAMES[id][lang],
    aliases,
    allergens,
    known: true,
    note: ''
  });
  return [
    p('sjalot', [], ['sjalotten', 'shallots', 'schalotten', 'chalotas', 'échalotes']),
    p(
      'wijn',
      ['sulfiet'],
      ['droge witte wijn', 'dry white wine', 'trockener weißwein', 'vino blanco seco', 'vin blanc sec']
    ),
    p(
      'azijn',
      ['sulfiet'],
      ['witte wijnazijn', 'white wine vinegar', 'weißweinessig', 'vinagre de vino blanco', 'vinaigre de vin blanc']
    ),
    p('boter', ['melk'], ['koude roomboter', 'cold butter', 'kalte butter', 'mantequilla fría', 'beurre froid']),
    p('zout', [], ['salt', 'salz', 'sal', 'sel', 'salz nach geschmack', 'sal al gusto', 'sel à volonté'])
  ];
}

// Bij welke productlijst hoort dit recept? Een recept van een keukenteam, of geopend vanuit een keukenteam:
// de lijst van dat team. Anders je eigen lijst.
function productScopeOf(r) {
  if (r?.teamId) return String(r.teamId);
  if (r && currentShared && ['shared', 'sharedFolder'].includes(recipeOpenContext)) return String(currentShared);
  return 'own';
}

function productsIn(scope) {
  return products.filter(p => p.scope === scope);
}

function canEditProducts(scope) {
  if (demoMode) return true;
  if (!productsReady) return false;
  if (scope === 'own') return isPro();
  const m = findSharedMap(scope);
  return !!m && !m.locked && canEditShared(m);
}

// Toont Savour allergenen bij recepten in deze lijst? Met Pro, in een keukenteam, of als er al producten zijn
// (wie stopt met Pro houdt alles).
function productsVisible(scope) {
  return productsReady && (canEditProducts(scope) || productsIn(scope).length > 0);
}

// Opzoeklijst naam → product. In een keukenteam eerst de lijst van het team, daarna je eigen lijst.
function productIndex(scope) {
  const map = new Map();
  const add = list =>
    list.forEach(p => {
      [p.name, ...p.aliases].forEach(n => {
        const k = productKey(n);
        if (k && !map.has(k)) map.set(k, p);
      });
    });
  add(productsIn(scope));
  if (scope !== 'own' && (demoMode || isPro())) add(productsIn('own'));
  return map;
}

// Twee producten op één regel ("zout en peper", "limoen rasp en sap"): telt mee als elk deel een bevestigd product
// is. Een los deel als "sap" hoort bij het product ervoor ("limoen rasp en sap" → limoen rasp, limoen sap).
function combinedProduct(index, key) {
  const parts = key.split(/\s+(?:en|\+|&)\s+|\s*[/+&]\s*/).filter(Boolean);
  if (parts.length < 2) return null;
  const found = [];
  for (let i = 0; i < parts.length; i++) {
    let p = index.get(parts[i]);
    if (!p && i > 0 && !parts[i].includes(' ')) p = index.get(parts[0].split(' ')[0] + ' ' + parts[i]);
    if (!p?.known) return null;
    found.push(p);
  }
  const unique = [...new Set(found)];
  return {
    id: '',
    name: unique.map(p => p.name).join(' + '),
    aliases: [],
    allergens: [...new Set(unique.flatMap(p => p.allergens))],
    known: true
  };
}

// Verwijst een regel naar een onderdeel van hetzelfde recept? "coulis" in een recept met het onderdeel "Bosbes
// coulis:": de regels van dat onderdeel tellen al mee. Alleen bij de hele naam van het onderdeel of een algemeen
// woord als "coulis" of "saus", zodat een echt ingrediënt nooit wegvalt.
function partOfRecipe(r, key) {
  const generic = FAMILY_GENERIC.has(key);
  return (r.ingredients || []).some(line => {
    const part = recipePartName(line);
    if (!part) return false;
    const k = productKey(part);
    return k === key || (generic && k.split(' ').includes(key));
  });
}

// Wat Savour zelf weet over een ingrediënt (2026-11-18): de kok hoeft niets te bevestigen. In deze volgorde:
//   1. de Savour-lijst (goedgekeurd in /admin): ook met een bijwoord ervoor ("koude boter"), in enkelvoud, als
//      afgeleide vorm ("abrikozencoulis") of alleen bekend in een andere taal (de naam blijft het woord van de kok);
//   2. de vaste families uit product-families.js ("limoenrasp" → Limoen, "kabeljauwfilet" → Kabeljauw).
// Bij twijfel liever een allergeen te veel dan te weinig: de trefwoorden in de naam tellen mee ("chocolademousse":
// ook ei en melk), en wat niet kan kloppen gaat eraf ("kokosmelk" is geen melk). Per merk verschillend (bouillon,
// sojasaus): de gebruikelijke allergenen, met de opmerking dat het per merk kan verschillen.
// Een eigen voorstel dat de kok nog niet bevestigde, telt mee zolang Savour het niet beter weet.
// Geeft een product { name, allergens, known: true, savour: true, brand } of null.
// Wat er per merk vaak in zit, bij ingrediënten die per merk verschillen. Liever een allergeen te veel dan te weinig;
// de kok ziet "kan per merk verschillen" en past het aan voor zijn eigen merk.
const BRAND_TYPICAL = [
  [/bouillon|fond($|\s)|fumet|consomm|br[üu]he($|\s)|(^|\s)(broth|stock|caldo)($|\s)/, ['selderij', 'gluten']],
  [/soja\s?saus|sojasaus|soy sauce|ketjap|kecap/, ['soja', 'gluten']],
  [/chocolade|chocolat|schokolade|couverture/, ['melk', 'soja']],
  [/pesto/, ['noten', 'melk']],
  [/mayonaise|mayo($|\s)/, ['ei', 'mosterd']],
  [/paneermeel|panko/, ['gluten']],
  [/curry\s?pasta|kerriepasta/, ['schaaldieren', 'vis']],
  [/oestersaus/, ['weekdieren', 'soja', 'gluten']],
  [/vissaus|fish sauce/, ['vis']],
  [/worcester/, ['vis', 'gluten']],
  [/emulgator/, ['soja']]
];
function brandTypical(key) {
  return BRAND_TYPICAL.filter(([re]) => re.test(key)).flatMap(([, codes]) => codes);
}

function savourAllergens(key, scope, own = null) {
  return productPassOnce(`savour:${scope}:${own?.id || ''}:${own?.name || ''}:${key}`, () =>
    computeSavourAllergens(key, scope, own)
  );
}
function computeSavourAllergens(key, scope, own) {
  if (!key || isNotIngredient(key)) return null;
  let hit = centralProduct(key, scope);
  if (!hit) {
    const fam = productFamily(key);
    if (fam && ['head', 'produce', 'fish', 'known'].includes(fam.kind) && fam.name)
      hit = { id: '', name: capitalizeFirst(fam.name), aliases: [], allergens: fam.allergens || [], brand: false };
  }
  if (!hit) return null;
  const brand = !!hit.brand || BRAND_DEPENDENT.test(key);
  const listed = [...(hit.allergens || []), ...(own?.allergens || [])];
  let codes = withDerived(key, [
    ...new Set([...listed, ...allergenKeywords(key), ...(brand ? brandTypical(key) : [])])
  ]);
  // Staat de naam precies zo in de Savour-lijst, dan beslist de lijst over de 14 wettelijke allergenen: een trefwoord
  // voegt er niets aan toe ("mushroom" is geen "room") en haalt er niets af ("goat milk" is geen "oat milk").
  if (hit.exact) {
    const keep = new Set([...allergensEu(listed), ...allergensExtra(codes)]);
    codes = ALLERGENS.map(a => a[0]).filter(c => keep.has(c));
  }
  return {
    ...hit,
    // De naam van een eigen product (in de taal van de kok) als die er is, anders die van de Savour-lijst.
    name: own?.name && !centralForeign.has(productKey(own.name)) ? own.name : hit.name,
    allergens: codes,
    known: true,
    savour: true,
    brand,
    ownId: own?.id || ''
  };
}

// Allergenen van een recept: per regel het product, het gekoppelde basisrecept of "onbekend".
function recipeAllergenInfo(
  r,
  scope = productScopeOf(r),
  seen = new Set(),
  byTitle = recipesByTitle(r),
  indexes = new Map()
) {
  // Eén productindex per lijst voor het hele recept en zijn basisrecepten (en voor alle recepten in productOverview).
  if (!indexes.has(scope)) indexes.set(scope, productIndex(scope));
  const index = indexes.get(scope);
  const found = new Set();
  const unknown = [];
  const lines = [];
  seen.add(String(r.id));
  (r.ingredients || []).forEach((line, i) => {
    if (recipePartName(line)) return;
    const key = ingredientKey(line);
    if (!key) return;
    const target = ingredientLinkTarget(r, line, byTitle);
    if (target) {
      if (seen.has(String(target.id))) {
        lines.push({ i, line, key, status: 'recipe', target, sub: null });
        return;
      }
      // Alleen het pad tot hier telt als "al gezien": zo herkent Savour een kring, maar telt een basisrecept dat
      // twee keer voorkomt wel twee keer mee in de weergave.
      const sub = recipeAllergenInfo(
        target,
        target.teamId ? String(target.teamId) : scope,
        new Set(seen),
        byTitle,
        indexes
      );
      sub.allergens.forEach(a => found.add(a));
      sub.unknown.forEach(u => unknown.push({ ...u, via: u.via || target.title }));
      lines.push({ i, line, key, status: 'recipe', target, sub });
      return;
    }
    const own = index.get(key) || combinedProduct(index, key);
    // Wat de kok zelf heeft ingevuld of bevestigd, gaat altijd voor. Anders weet Savour het zelf (savourAllergens):
    // de kok hoeft niets te doen.
    const product = own?.known ? own : savourAllergens(key, scope, own) || own;
    if (product?.known) {
      product.allergens.forEach(a => found.add(a));
      lines.push({ i, line, key, status: 'product', product });
    } else if (!product && partOfRecipe(r, key)) {
      lines.push({ i, line, key, status: 'part', product: null });
    } else {
      // Echt onbekend: Savour zegt dan nooit dat het recept vrij is van allergenen. Wat de trefwoorden wel vinden
      // ("bloem" → gluten), telt alvast mee.
      allergenKeywords(key).forEach(a => found.add(a));
      unknown.push({ key, line, product: product || null });
      lines.push({ i, line, key, status: product ? 'unchecked' : 'unknown', product: product || null });
    }
  });
  if (found.has('knoflook')) found.add('ui'); // knoflook is een uiachtige, ook als alleen knoflook is aangevinkt
  return { allergens: ALLERGENS.map(a => a[0]).filter(a => found.has(a) && allergenShown(a, scope)), unknown, lines };
}

// Kruisje rechtsboven in een venster.
function modalCloseHtml() {
  return `<button type="button" class="sv-dialog-x" data-x aria-label="${esc(t('Sluiten'))}">×</button>`;
}

// Sluiten met Escape (ook als de focus niet in het venster staat), het kruisje of een klik naast het venster. Bij
// vensters boven elkaar sluit Escape alleen het bovenste.
function closableModal(el, close) {
  const onKey = e => {
    if (e.key !== 'Escape' || !document.body.contains(el)) return;
    const open = [...document.querySelectorAll('.modal.sv-dialog.open')];
    if (open[open.length - 1] !== el) return;
    e.preventDefault();
    close();
  };
  document.addEventListener('keydown', onKey);
  const gone = new MutationObserver(() => {
    if (document.body.contains(el)) return;
    document.removeEventListener('keydown', onKey);
    gone.disconnect();
  });
  gone.observe(document.body, { childList: true });
  el.addEventListener('mousedown', e => {
    if (e.target === el) close();
  });
  el.querySelector('[data-x]')?.addEventListener('click', close);
}

function allergenChips(codes, cls = '') {
  return codes
    .map(
      c =>
        `<span class="allergen-chip ${ALLERGEN_EXTRA.has(c) ? 'is-extra ' : ''}${cls}">${esc(ALLERGEN_LABEL.get(c) || c)}</span>`
    )
    .join('');
}

// De wettelijke allergenen, en daaronder wat er verder in zit (ui, alcohol ...). "Bevat geen van de 14" alleen als
// alles gecontroleerd is; over de extra's zegt Savour nooit dat ze ontbreken.
function allergenSummaryHtml(info) {
  const eu = allergensEu(info.allergens);
  const extra = allergensExtra(info.allergens);
  return (
    (eu.length
      ? `<div class="allergen-chips">${allergenChips(eu)}</div>`
      : info.unknown.length
        ? ''
        : '<p>Bevat geen van de 14 allergenen.</p>') +
    (extra.length
      ? `<div class="allergen-extra"><span>Bevat ook</span><div class="allergen-chips">${allergenChips(extra)}</div></div>`
      : '')
  );
}

// Wat Savour nog niet kent (geen werk voor de kok: hij mag het invullen, maar het hoeft niet).
function allergenOpenText(n) {
  return n === 1 ? 'Savour kent 1 ingrediënt nog niet.' : `Savour kent ${n} ingrediënten nog niet.`;
}

// Merkafhankelijke ingrediënten in een recept (bouillon, sojasaus): Savour telt de gebruikelijke allergenen mee.
function allergenBrandNote(info) {
  const names = [...new Set(info.lines.filter(x => x.product?.brand).map(x => x.product.name))];
  return names.length
    ? `<p class="allergen-brand-note"><span>${esc(t('Kan per merk verschillen'))}:</span> <span translate="no">${esc(names.join(', '))}</span>. <span>${esc(t('Controleer het etiket van jouw merk.'))}</span></p>`
    : '';
}

// Blok "Allergenen" op de receptpagina, onder de ingrediënten.
function renderRecipeAllergens(r) {
  const host = $('rpAllergens');
  if (!host) return;
  host.innerHTML = '';
  if (!r || r.example || !(r.ingredients || []).some(x => !recipePartName(x))) return;
  const scope = productScopeOf(r);
  if (!productsVisible(scope)) return;
  // Nog geen Savour-lijst: niets tonen (nooit een onterecht "nog niet compleet"); zodra hij er is, komt het blok.
  if (!demoMode && !centralListTried) {
    ensureCentralList();
    return;
  }
  const info = recipeAllergenInfo(r, scope);
  const edit = canEditProducts(scope);
  const checked = info.lines.length - info.unknown.length;
  if (!checked && !info.allergens.length) {
    host.innerHTML = edit
      ? '<button type="button" class="rp-note-add" onclick="openRecipeAllergenCheck()">＋ Allergenen bepalen</button>'
      : '';
    return;
  }
  const body = allergenSummaryHtml(info) + allergenBrandNote(info);
  const open = info.unknown.length
    ? `<p class="rp-allergens-open">${icon('alert', { size: 14 })}<span>${esc(allergenOpenText(info.unknown.length))}</span></p>`
    : '';
  // Dicht: alleen het woord Allergenen met het aantal; open: alles. De keuze blijft bewaard in deze browser.
  const count = info.allergens.length;
  const summary = info.unknown.length
    ? `<small class="is-open">${t('nog niet compleet')}</small>`
    : `<small>${count ? (count === 1 ? t('1 allergeen') : t(`${count} allergenen`)) : t('geen van de 14')}</small>`;
  const expanded = recipeAllergensOpen();
  host.innerHTML = `<aside class="rp-allergens is-fold${expanded ? ' is-expanded' : ''}"><button type="button" class="rp-allergens-toggle" aria-expanded="${expanded}" onclick="toggleRecipeAllergens()"><span>Allergenen</span>${summary}<i aria-hidden="true">${expanded ? '−' : '+'}</i></button><div class="rp-allergens-body"${expanded ? '' : ' hidden'}>${body}${open}<p class="rp-allergens-source">${t('Volgens de Savour-lijst en je eigen ingrediënten. Controleer bij twijfel het etiket van jouw merk.')}</p><p class="rp-allergens-links"><button type="button" class="btn-quiet" onclick="openAllergenCard()">Allergenenkaart</button><button type="button" class="btn-quiet" onclick="openRecipeAllergenCheck()">${edit ? 'Controleren' : 'Details'}</button></p></div></aside>`;
}

// Venster per recept: elke ingrediëntregel met het product (of basisrecept) en de allergenen.
async function openRecipeAllergenCheck() {
  await ensureCentralList();
  const r = findRecipe(currentId);
  if (!r) return;
  const scope = productScopeOf(r);
  const edit = canEditProducts(scope);
  const info = recipeAllergenInfo(r, scope);
  const rows = info.lines
    .map(x => {
      const name = `<b translate="no">${esc(ingredientNameOf(x.line))}</b>`;
      let state = '';
      let action = '';
      if (x.status === 'recipe') {
        const sub = x.sub;
        state = `<span class="allergen-line-via">${icon('book', { size: 14 })}<span translate="no">${esc(x.target.title)}</span></span>${sub ? (sub.allergens.length ? allergenChips(sub.allergens) : sub.unknown.length ? '' : '<span class="allergen-none">Geen allergenen</span>') + (sub.unknown.length ? `<span class="allergen-open">${sub.unknown.length} open</span>` : '') : ''}`;
      } else if (x.status === 'product') {
        // Door Savour zelf ingevuld: een klein label, en bij merkafhankelijke ingrediënten een opmerking.
        const by = x.product.savour
          ? `<span class="allergen-by-savour" title="${esc(t('Door Savour ingevuld uit de Savour-lijst. Aanpassen mag altijd.'))}">Savour</span>`
          : '';
        const brand = x.product.brand
          ? `<span class="allergen-brand">${esc(t('kan per merk verschillen'))}</span>`
          : '';
        state = `<span class="allergen-line-product" translate="no">${esc(x.product.name)}</span>${by}${shownAllergens(x.product.allergens, scope).length ? allergenChips(shownAllergens(x.product.allergens, scope)) : '<span class="allergen-none">Geen allergenen</span>'}${brand}`;
        if (edit)
          action = `<button type="button" class="btn-quiet allergen-relink" data-relink="${esc(x.key)}">${x.product.savour ? 'Aanpassen' : 'Wijzigen'}</button>`;
      } else if (x.status === 'unchecked') {
        state = `<span class="allergen-line-product" translate="no">${esc(x.product.name)}</span><span class="allergen-open">Allergenen nog niet gecontroleerd</span>`;
        if (edit)
          action = `<button type="button" class="btn small gold" data-product="${esc(x.product.id)}">Invullen</button>`;
      } else if (x.status === 'part') {
        state = '<span class="allergen-none">Onderdeel van dit recept</span>';
      } else {
        state = '<span class="allergen-open">Kent Savour nog niet</span>';
        if (edit)
          action = `<span class="allergen-line-actions"><button type="button" class="btn small gold" data-link="${esc(x.key)}">Product kiezen</button><button type="button" class="btn small" data-recipe-line="${x.i}">Recept</button></span>`;
      }
      return `<li class="allergen-line"><div class="allergen-line-main">${name}<div class="allergen-line-state">${state}</div></div>${action}</li>`;
    })
    .join('');
  document.getElementById('allergenCheck')?.remove();
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div class="modal sv-dialog open" id="allergenCheck" role="dialog" aria-modal="true" aria-labelledby="allergenCheckTitle"><div class="sv-dialog-box allergen-check-box">${modalCloseHtml()}<h2 id="allergenCheckTitle" class="sv-dialog-title">Allergenen</h2><p class="sv-dialog-text"><span translate="no">${esc(r.title)}</span></p><div class="allergen-check-sum">${allergenSummaryHtml(info)}${info.unknown.length ? `<p class="rp-allergens-open">${icon('alert', { size: 14 })}<span>${esc(allergenOpenText(info.unknown.length))}</span></p>` : ''}</div><ul class="allergen-lines">${rows}</ul>${edit ? '<p class="muted allergen-check-tip">Een product geldt voor alle recepten met dezelfde ingrediëntnaam. Gebruikt een regel een eigen recept, zoals een fond? Koppel het via ⋯ Ingrediënt koppelen aan recept; dan tellen de allergenen van dat recept mee.</p>' : ''}<div class="sv-dialog-actions"><button type="button" class="btn" data-close>Sluiten</button></div></div></div>`
  );
  const el = $('allergenCheck');
  const close = () => el.remove();
  const after = async action => {
    const changed = await action();
    if (!changed) return;
    renderRecipeAllergens(findRecipe(currentId));
    openRecipeAllergenCheck();
  };
  closableModal(el, close);
  el.querySelector('[data-close]').addEventListener('click', close);
  el.querySelectorAll('[data-link],[data-relink]').forEach(b =>
    b.addEventListener('click', () => {
      const key = b.dataset.link || b.dataset.relink;
      const line = info.lines.find(x => x.key === key);
      after(() => linkIngredientToProduct(scope, key, ingredientNameOf(line?.line || key), line?.product || null));
    })
  );
  el.querySelectorAll('[data-product]').forEach(b =>
    b.addEventListener('click', () => {
      const p = products.find(x => x.id === b.dataset.product);
      after(() => openProductEditor({ product: p, scope }));
    })
  );
  // Een eigen recept kiezen voor deze ene regel, zoals bij ⋯ Ingrediënt koppelen aan recept.
  el.querySelectorAll('[data-recipe-line]').forEach(b =>
    b.addEventListener('click', () =>
      after(async () => {
        const line = r.ingredients[Number(b.dataset.recipeLine)];
        const id = await pickLinkedRecipe(r, ingredientNameOf(line), null);
        if (!id) return false;
        const links = { ...(r.links || {}), [ingredientNameOf(line).toLowerCase()]: String(id) };
        if (!(await saveRecipeFields(r, { ingredient_links: links }))) return false;
        r.links = links;
        renderIngredientLinks(r);
        return true;
      })
    )
  );
}

// Een ingrediëntnaam aan een product koppelen: bestaand product kiezen of een nieuw maken. Geeft true bij een wijziging.
async function linkIngredientToProduct(scope, key, name, current = null) {
  const choice = await pickProduct(scope, name, current);
  if (!choice) return false;
  if (choice.create) return !!(await openProductEditor({ scope, name: choice.create, alias: key }));
  const p = products.find(x => x.id === choice.id);
  if (!p) return false;
  if (productKey(p.name) === key || p.aliases.some(a => productKey(a) === key)) return false;
  return !!(await saveProduct({ ...p, aliases: [...p.aliases, key] }, { moveAliasesFrom: true }));
}

// Zoekvenster met de producten van deze lijst. Geeft { id }, { create: naam } of null bij annuleren.
async function pickProduct(scope, name, current) {
  await loadIngredientBase();
  const key = productKey(name);
  // Staat een deel van de naam in de basislijst ("roomboter" in "koude roomboter"), dan is dat het voor de hand
  // liggende nieuwe product; de volledige naam wordt dan een alias.
  const base = ingredientBaseMatch(key);
  const baseName = base && base.name !== key ? base.name.charAt(0).toLocaleUpperCase('nl-NL') + base.name.slice(1) : '';
  const words = key.split(' ').filter(w => w.length > 2);
  const list = productsIn(scope).sort((a, b) => a.name.localeCompare(b.name, 'nl'));
  // Voorstel: een product waarvan de naam in de ingrediëntnaam staat ("roomboter" in "koude roomboter") of andersom.
  const score = p => {
    const n = productKey(p.name);
    if ([n, ...p.aliases.map(productKey)].some(x => x && (key.includes(x) || x.includes(key)))) return 2;
    return words.some(w => n.includes(w)) ? 1 : 0;
  };
  document.getElementById('productPicker')?.remove();
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div class="modal sv-dialog open" id="productPicker" role="dialog" aria-modal="true" aria-labelledby="productPickerTitle"><form class="sv-dialog-box product-picker-box" novalidate>${modalCloseHtml()}<h2 id="productPickerTitle" class="sv-dialog-title" translate="no">${esc(name)}</h2><p class="sv-dialog-text">Kies het product dat bij dit ingrediënt hoort, of maak een nieuw product.</p><input class="sv-dialog-input" type="text" autocomplete="off" placeholder="${esc(t('Zoek een product'))}" aria-label="${esc(t('Zoek een product'))}"><div class="sv-dialog-choices product-results"></div><div class="sv-dialog-actions"><button type="button" class="btn" data-cancel>Annuleren</button></div></form></div>`
  );
  const el = $('productPicker');
  const input = el.querySelector('input');
  const results = el.querySelector('.product-results');
  const show = () => {
    const q = productKey(input.value);
    const found = q
      ? list.filter(p => [p.name, ...p.aliases].some(n => productKey(n).includes(q)))
      : list
          .map(p => [p, score(p)])
          .sort((a, b) => b[1] - a[1])
          .map(x => x[0]);
    const newName = input.value.trim() || key || name;
    const strong = !q && list.some(p => score(p) === 2);
    results.innerHTML =
      (!q && baseName && !list.some(p => productKey(p.name) === productKey(baseName))
        ? `<button type="button" class="sv-dialog-choice${strong ? '' : ' is-primary'}" data-create="${esc(baseName)}">＋ Nieuw product <span translate="no">${esc(baseName)}</span></button>`
        : '') +
      `<button type="button" class="sv-dialog-choice" data-create="${esc(newName)}">＋ Nieuw product <span translate="no">${esc(newName)}</span></button>` +
      found
        .slice(0, q ? 60 : 40)
        .map(
          p =>
            `<button type="button" class="sv-dialog-choice${(current && current.id === p.id) || (!q && score(p) === 2) ? ' is-primary' : ''}" data-id="${esc(p.id)}"><span translate="no">${esc(p.name)}</span><small>${
              shownAllergens(p.allergens, scope).length
                ? esc(
                    shownAllergens(p.allergens, scope)
                      .map(a => t(ALLERGEN_LABEL.get(a)))
                      .join(', ')
                  )
                : esc(t('Geen allergenen'))
            }</small></button>`
        )
        .join('');
  };
  show();
  input.addEventListener('input', show);
  return new Promise(resolve => {
    const done = value => {
      el.remove();
      resolve(value);
    };
    results.addEventListener('click', e => {
      const b = e.target.closest('[data-id],[data-create]');
      if (!b) return;
      done(b.dataset.id ? { id: b.dataset.id } : { create: b.dataset.create });
    });
    el.querySelector('form').addEventListener('submit', e => {
      e.preventDefault();
      (
        results.querySelector('.is-primary') ||
        results.querySelector('[data-id]') ||
        results.querySelector('[data-create]')
      )?.click();
    });
    el.querySelector('[data-cancel]').addEventListener('click', () => done(null));
    closableModal(el, () => done(null));
    setTimeout(() => input.focus(), 0);
  });
}

// Product toevoegen of wijzigen. Geeft het opgeslagen product, of null bij annuleren.
async function openProductEditor({ product = null, scope = productScope, name = '', alias = '' } = {}) {
  if (!product) await loadIngredientBase();
  const edit = canEditProducts(product?.scope || scope);
  const p = product || {
    id: '',
    scope,
    name: name ? name.charAt(0).toLocaleUpperCase('nl-NL') + name.slice(1) : '',
    aliases: [],
    allergens: [],
    known: false,
    note: ''
  };
  const aliases = [...p.aliases];
  if (alias && productKey(alias) !== productKey(p.name) && !aliases.some(a => productKey(a) === productKey(alias)))
    aliases.push(alias);
  // Nieuw product: voorstel op basis van de naam, nooit al als gecontroleerd aangevinkt.
  const suggestion = product ? { base: null, codes: [] } : allergenSuggestion(p.name);
  const hints = suggestion.codes;
  const listScope = product?.scope || scope;
  const chosen = new Set(product ? p.allergens : hints.filter(c => allergenShown(c, listScope)));
  // Extra kenmerken die deze lijst niet bijhoudt, zie je niet; staat er al een aangevinkt, dan wel.
  const pickable = ALLERGENS.filter(([code]) => allergenShown(code, listScope) || chosen.has(code));
  const hidden = p.allergens.filter(c => !pickable.some(a => a[0] === c));
  document.getElementById('productEditor')?.remove();
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div class="modal sv-dialog open" id="productEditor" role="dialog" aria-modal="true" aria-labelledby="productEditorTitle"><form class="sv-dialog-box product-editor-box" novalidate>${modalCloseHtml()}<h2 id="productEditorTitle" class="sv-dialog-title">${product ? 'Product' : 'Nieuw product'}</h2><label class="product-field"><span>Naam</span><input class="sv-dialog-input" name="name" value="${esc(p.name)}" autocomplete="off" required ${edit ? '' : 'readonly'} translate="no"></label><label class="product-field"><span>Ook in recepten als</span><input class="sv-dialog-input" name="aliases" value="${esc(aliases.join(', '))}" autocomplete="off" placeholder="${esc(t('Bijv. koude roomboter, boter'))}" ${edit ? '' : 'readonly'} translate="no"><small class="muted">Gescheiden door komma’s. Elke naam koppelt de ingrediëntregels met die naam aan dit product.</small></label><fieldset class="product-allergens"><legend>Allergenen</legend><div class="product-hints">${product ? '' : productHintHtml(suggestion)}</div>${[
      false,
      true
    ]
      .filter(extra => !extra || pickable.some(a => a[2]))
      .map(
        extra =>
          `${extra ? '<p class="allergen-pick-head">Extra, niet wettelijk verplicht</p>' : ''}<div class="allergen-pick">${pickable
            .filter(a => !!a[2] === extra)
            .map(
              ([code, label]) =>
                `<label class="allergen-pick-item"><input type="checkbox" name="allergen" value="${code}" ${chosen.has(code) ? 'checked' : ''} ${edit ? '' : 'disabled'}><span>${esc(label)}</span></label>`
            )
            .join('')}</div>`
      )
      .join(
        ''
      )}</fieldset><label class="product-field"><span>Opmerking</span><input class="sv-dialog-input" name="note" value="${esc(p.note)}" autocomplete="off" maxlength="300" placeholder="${esc(t('Bijv. kan sporen van noten bevatten'))}" ${edit ? '' : 'readonly'}></label><label class="product-known"><input type="checkbox" name="known" ${p.known || !product ? 'checked' : ''} ${edit ? '' : 'disabled'}><span>Allergenen kloppen</span></label><p class="muted product-known-tip">Zet dit uit als je het nog wilt nakijken; dan telt het product nog niet mee.</p><div class="sv-dialog-actions">${product && edit ? '<button type="button" class="btn product-delete" data-delete>Verwijderen</button>' : ''}<button type="button" class="btn" data-cancel>${edit ? 'Annuleren' : 'Sluiten'}</button>${edit ? '<button type="submit" class="btn gold">Opslaan</button>' : ''}</div></form></div>`
  );
  const el = $('productEditor');
  const form = el.querySelector('form');
  // Nieuw product: past de kok de naam aan en heeft hij nog niets zelf aangevinkt, dan volgt het voorstel de naam.
  if (!product && edit) {
    let touched = false;
    form.querySelectorAll('[name=allergen]').forEach(x => x.addEventListener('change', () => (touched = true)));
    form.name.addEventListener('change', () => {
      if (touched) return;
      const next = allergenSuggestion(form.name.value);
      form.querySelectorAll('[name=allergen]').forEach(x => (x.checked = next.codes.includes(x.value)));
      form.querySelector('.product-hints').innerHTML = productHintHtml(next);
    });
  }
  return new Promise(resolve => {
    const done = value => {
      el.remove();
      resolve(value);
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!edit) return done(null);
      const newName = form.name.value.trim().replace(/\s+/g, ' ');
      if (!newName) {
        form.name.focus();
        return toast('Vul een naam in');
      }
      const row = {
        ...p,
        name: newName.slice(0, 120),
        aliases: [
          ...new Set(
            form.aliases.value
              .split(',')
              .map(productKey)
              .filter(a => a && a !== productKey(newName))
          )
        ].slice(0, 500),
        allergens: [...form.querySelectorAll('[name=allergen]:checked')].map(x => x.value).concat(hidden),
        known: form.known.checked,
        note: form.note.value.trim().slice(0, 300)
      };
      if (!row.known && row.allergens.length && !p.known) {
        const ok = await askConfirm(
          'Product nog niet laten meetellen?\n\nDe aangevinkte allergenen worden bewaard. Het product telt pas mee als je "Allergenen kloppen" aanzet.',
          { confirmLabel: 'Zo bewaren' }
        );
        if (!ok) return;
      }
      const saved = await saveProduct(row, { moveAliasesFrom: true });
      if (saved) {
        // Wat de kok invulde of verbeterde, is een les voor de Savour-lijst (alleen bij een verschil met wat Savour
        // zelf dacht, en alleen met "Help de Savour-lezer verbeteren").
        if (row.known) learnAllergens(row, scope);
        done(saved);
      }
    });
    el.querySelector('[data-cancel]').addEventListener('click', () => done(null));
    el.querySelector('[data-delete]')?.addEventListener('click', async () => {
      if (
        !(await askConfirm(
          `${p.name} verwijderen?\n\nDe recepten blijven zoals ze zijn; de ingrediënten met deze naam hebben dan geen product meer.`,
          { confirmLabel: 'Verwijderen', danger: true }
        ))
      )
        return;
      if (await deleteProduct(p)) done(p);
    });
    closableModal(el, () => done(null));
    setTimeout(() => (product ? null : form.name.focus()), 0);
  });
}

// Savour leert (supabase/2026-11-18-savour-leert.sql): per naam van dit product wat de kok koos en wat Savour zelf
// dacht. Alleen namen waar die twee verschillen, of die Savour nog niet kende. De beheerder neemt het met één klik
// over in de Savour-lijst (/admin → Savour-lezer → Geleerd van koks). Nooit wie het was; alleen de naam en de allergenen.
function learnAllergens(p, scope) {
  if (demoMode || !currentUser || account?.helpReader === false) return;
  const chosen = [...new Set(p.allergens)].sort();
  const rows = [];
  for (const n of [p.name, ...p.aliases].slice(0, 20)) {
    const key = productKey(n);
    if (!key || key.length > 160) continue;
    const savour = savourAllergens(key, scope);
    const had = savour ? [...new Set(savour.allergens)].sort() : null;
    if (had && had.join(',') === chosen.join(',')) continue;
    rows.push({
      source: 'allergeen',
      lang: currentLanguage || 'nl',
      key,
      data: { name: p.name, allergens: chosen, savour: had }
    });
  }
  if (!rows.length) return;
  supabaseClient
    .from('learning_events')
    .insert(rows)
    .then(({ error }) => error && console.warn('Allergenen leren:', error.message));
}

// Opslaan. Een naam hoort bij één product per lijst: staat hij al bij een ander product, dan vraagt Savour of hij
// mag verhuizen. Geeft het opgeslagen product of null.
async function saveProduct(p, { moveAliasesFrom = false } = {}) {
  const keys = new Set([productKey(p.name), ...p.aliases.map(productKey)]);
  const others = productsIn(p.scope).filter(x => x.id !== p.id);
  const sameName = others.find(x => productKey(x.name) === productKey(p.name));
  if (sameName) {
    toast(`Er is al een product ${sameName.name}`);
    return null;
  }
  const clashes = others.filter(x => x.aliases.some(a => keys.has(productKey(a))));
  if (clashes.length) {
    if (!moveAliasesFrom) return null;
    const names = clashes.map(x => x.name).join(', ');
    const ok = await askConfirm(
      `Naam verplaatsen?\n\nEen van deze namen hoort nu bij ${names}. Na opslaan hoort hij bij ${p.name}.`,
      { confirmLabel: 'Verplaatsen' }
    );
    if (!ok) return null;
    for (const x of clashes) {
      const next = { ...x, aliases: x.aliases.filter(a => !keys.has(productKey(a))) };
      if (!(await writeProduct(next))) return null;
    }
  }
  // Een alias gelijk aan de naam van een ander product kan niet: dan is het eigenlijk dat product.
  const nameClash = others.find(x => p.aliases.some(a => productKey(a) === productKey(x.name)));
  if (nameClash) {
    toast(`${nameClash.name} is al een eigen product`);
    return null;
  }
  return writeProduct(p);
}

async function writeProduct(p) {
  if (demoMode) {
    const saved = { ...p, id: p.id || 'demo-p-' + Date.now() + Math.random().toString(36).slice(2, 6) };
    products = [...products.filter(x => x.id !== saved.id), saved];
    return saved;
  }
  const row = {
    name: p.name,
    aliases: p.aliases,
    allergens: p.allergens,
    allergens_known: p.known,
    allergen_note: p.note
  };
  const query = p.id
    ? supabaseClient.from('products').update(row).eq('id', p.id)
    : supabaseClient.from('products').insert({
        ...row,
        user_id: p.scope === 'own' ? currentUser.id : null,
        team_id: p.scope === 'own' ? null : p.scope
      });
  const { data, error } = await query
    .select('id,user_id,team_id,name,aliases,allergens,allergens_known,allergen_note')
    .single();
  if (error || !data) {
    // Tabel ontbreekt: SQL nog niet uitgevoerd. Geweigerd (geen rechten of geen Pro): dat zeggen we ook zo.
    const msg = error?.message || '';
    toast(
      /does not exist|schema cache|could not find the table/i.test(msg)
        ? 'Dit kan zodra de database is bijgewerkt.'
        : error?.code === '42501' || /row-level security|permission denied/i.test(msg)
          ? 'Opslaan is geweigerd. Controleer of je Savour Pro hebt of sous-chef bent in dit keukenteam.'
          : 'Opslaan lukte niet; probeer het opnieuw'
    );
    if (error) console.warn('Product opslaan:', error);
    return null;
  }
  const saved = productFromRow(data);
  products = [...products.filter(x => x.id !== saved.id), saved];
  saveOfflineSnapshot();
  return saved;
}

async function deleteProduct(p) {
  if (!demoMode) {
    const { error } = await supabaseClient.from('products').delete().eq('id', p.id);
    if (error) {
      toast('Verwijderen lukte niet; probeer het opnieuw');
      return false;
    }
  }
  products = products.filter(x => x.id !== p.id);
  saveOfflineSnapshot();
  return true;
}

// ---- Scherm Producten & allergenen ----

function productScopes() {
  const teams = (sharedMaps || []).filter(
    m => !m.locked && (demoMode || productsIn(String(m.id)).length || canEditShared(m))
  );
  return [{ id: 'own', name: 'Mijn recepten' }, ...teams.map(m => ({ id: String(m.id), name: m.name, team: true }))];
}

// Recepten die bij een lijst horen: je eigen recepten, of de recepten van dat keukenteam.
function recipesForProductScope(scope) {
  if (scope === 'own') return (recipes || []).filter(r => !r.teamId);
  const m = findSharedMap(scope);
  const ids = new Set([...(m?.recipeIds || []), ...(m?.folders || []).flatMap(f => f.recipeIds || [])].map(String));
  return [...(recipes || []), ...(sharedRecipes || [])].filter(
    r => String(r.teamId || '') === scope || ids.has(String(r.id))
  );
}

// Ingrediëntnamen zonder product, met het aantal recepten waarin ze staan.
function productTodo(scope) {
  return productOverview(scope).todo;
}

// In één keer door alle recepten: wat nog te koppelen is, en hoeveel recepten al complete allergenen hebben.
// Tijdens het tekenen van het scherm Allergenen verandert er niets. Wat daar meerdere keren nodig is (overzicht,
// gebruik, wat Savour van een ingrediënt weet), wordt dan één keer uitgerekend; daarna gaat het geheugen leeg.
let productPass = null;
function productPassOnce(id, compute) {
  if (!productPass) return compute();
  if (!productPass.has(id)) productPass.set(id, compute());
  return productPass.get(id);
}
function productOverview(scope) {
  return productPassOnce(`overview:${scope}`, () => computeProductOverview(scope));
}
function computeProductOverview(scope) {
  const counts = new Map();
  const byTitle = recipesByTitle({ id: null });
  let complete = 0;
  const indexes = new Map();
  let total = 0;
  for (const r of recipesForProductScope(scope)) {
    const info = recipeAllergenInfo(r, scope, new Set(), byTitle, indexes);
    if (info.lines.length) {
      total++;
      if (!info.unknown.length) complete++;
    }
    const seen = new Set();
    for (const x of info.lines) {
      if (x.status !== 'unknown' || seen.has(x.key)) continue;
      seen.add(x.key);
      const c = counts.get(x.key) || { key: x.key, name: ingredientNameOf(x.line), count: 0 };
      c.count++;
      counts.set(x.key, c);
    }
  }
  const todo = [...counts.values()].sort((a, b) => b.count - a.count || a.key.localeCompare(b.key, 'nl'));
  return { todo, complete, total };
}

// Het scherm Allergenen: bovenaan hoeveel recepten compleet zijn, daaronder drie tabbladen (js/features/product-review.js).
function renderProducts() {
  if (productPass) return drawProducts();
  productPass = new Map();
  try {
    drawProducts();
  } finally {
    productPass = null;
  }
}
function drawProducts() {
  const host = $('productsWrap');
  if (!host) return;
  const scopes = productScopes();
  if (!scopes.some(s => s.id === productScope)) productScope = 'own';
  const scope = productScope;
  const edit = canEditProducts(scope);
  if (!productsReady) {
    host.innerHTML = '<div class="panel"><p class="muted">Allergenen werken zodra de database is bijgewerkt.</p></div>';
    return;
  }
  // Eerst de Savour-lijst; daarna tekent refreshAllergenViews dit scherm opnieuw.
  if (!demoMode && !centralListTried) {
    host.innerHTML = `<div class="panel"><p class="muted">${esc(t('Laden…'))}</p></div>`;
    ensureCentralList();
    return;
  }
  if (scope === 'own' && !edit && !productsIn('own').length) {
    host.innerHTML = `${scopes.length > 1 ? productScopeTabs(scopes, scope) : ''}<div class="panel products-pro"><h3>Allergenen per recept <span class="pro-tag">Pro</span></h3><p class="muted">Savour zoekt bij elk ingrediënt in je recepten zelf de allergenen op en telt ze per recept op, ook via basisrecepten. Je hoeft niets te doen. De allergenen komen ook op je prints.</p><button class="btn gold" onclick="openProNav()">Savour Pro bekijken</button></div>`;
    return;
  }
  // Wat Savour zeker genoeg weet, koppelt het vanzelf (op de achtergrond; het scherm ververst daarna).
  if (edit) autoLinkQuietly(scope);
  const { complete, total } = productOverview(scope);
  const queue = edit ? reviewQueue(scope) : [];
  if (!productTab) productTab = queue.length ? 'review' : 'list';
  if (!edit && productTab === 'review') productTab = 'list';
  const pct = total ? Math.round((complete / total) * 100) : 0;
  const status = `<div class="panel products-status"><p class="products-status-line"><b>${complete}</b> <span>van</span> <b>${total}</b> <span>recepten hebben complete allergenen</span></p><div class="products-progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div><p class="muted products-how">Savour zoekt bij elk ingrediënt zelf de allergenen op. Je hoeft niets te doen; aanpassen mag altijd.</p></div><div class="products-brand-warning">${icon('alert', { size: 16 })}<p><b>${t('Let op: allergenen verschillen per merk.')}</b> <span>${t('Denk aan gelatine (varken, rund of vis), sojasaus (met of zonder gluten), chocolade (melk, soja, noten), bouillon en fond (selderij, gluten), worst en vleeswaren, pesto (noten), mayonaise (ei, mosterd) en paneermeel. Controleer het etiket van jouw merk en pas het ingrediënt zo nodig aan.')}</span></p></div>`;
  const tab = (id, label, count) =>
    `<button type="button" class="${productTab === id ? 'on' : ''}" onclick="productTab='${id}';renderProducts()">${t(label)}${count ? ` <span class="products-tab-count">${count}</span>` : ''}</button>`;
  const tabs = `<nav class="settings-tabs products-tabs" aria-label="Allergenen">${edit ? tab('review', 'Nakijken', queue.length) : ''}${tab('list', 'Ingrediënten')}${tab('allergens', 'Allergenen')}</nav>`;
  const body =
    productTab === 'review'
      ? reviewTabHtml(scope, queue)
      : productTab === 'allergens'
        ? allergensTabHtml(scope, edit && productSettingsReady)
        : ingredientsTabHtml(scope, edit);
  host.innerHTML = `${scopes.length > 1 ? productScopeTabs(scopes, scope) : ''}${status}${productsExplainHtml(scope)}${ownListOfferHtml(scope)}${foreignNamesOfferHtml(scope, edit)}${tabs}${body}`;
  if (productTab === 'list') renderProductList();
  rememberViewState();
}

// Ingrediënten met een naam in een andere taal ("Beurre" in een Nederlandse keuken, van vóór 17-11-2026): Savour
// biedt aan ze de naam uit de Savour-lijst in je eigen taal te geven. De oude naam blijft een andere schrijfwijze,
// zodat alle koppelingen blijven werken. Er verandert niets zonder dat de kok op "Namen omzetten" drukt.
function productOwnLanguageName(p) {
  const k = productKey(p.name);
  if (!k || centralIndex.has(k)) return null;
  if (!centralForeign.has(k)) return null;
  for (const n of [p.name, ...p.aliases]) {
    const key = productKey(n);
    const hit = centralIndex.get(key) || centralNear(key)?.p;
    if (hit && productKey(hit.name) !== k) return hit.name;
  }
  return null;
}

function foreignNameRenames(scope) {
  const taken = new Set(productsIn(scope).map(p => productKey(p.name)));
  return productsIn(scope)
    .map(p => ({ p, name: productOwnLanguageName(p) }))
    .filter(x => x.name && !taken.has(productKey(x.name)));
}

function foreignNamesOfferHtml(scope, edit) {
  if (!edit) return '';
  const list = foreignNameRenames(scope);
  if (!list.length) return '';
  const examples = list
    .slice(0, 3)
    .map(x => `${x.p.name} → ${x.name}`)
    .join(', ');
  return `<div class="panel products-rename"><p><b>${esc(list.length === 1 ? t('1 ingrediënt heeft een naam in een andere taal') : `${list.length} ingrediënten hebben een naam in een andere taal`)}</b> <span translate="no">(${esc(examples)}${list.length > 3 ? ', …' : ''})</span></p><button type="button" class="btn small gold" onclick="renameForeignProducts('${escJs(scope)}')">${esc(t('Namen omzetten'))}</button></div>`;
}

async function renameForeignProducts(scope) {
  const list = foreignNameRenames(scope);
  if (!list.length) return;
  const lines = list.map(x => `• ${x.p.name} → ${x.name}`).join('\n');
  if (
    !(await askConfirm(
      `${t('Namen omzetten naar je eigen taal?')}\n\n${lines}\n\n${t('De oude naam blijft bewaard als andere schrijfwijze. Allergenen en koppelingen veranderen niet.')}`,
      { confirmLabel: t('Omzetten') }
    ))
  )
    return;
  let done = 0;
  for (const x of list) {
    const aliases = [...new Set([...x.p.aliases, x.p.name.toLowerCase()])];
    if (await saveProduct({ ...x.p, name: x.name, aliases })) done++;
  }
  toast(done === 1 ? t('1 naam omgezet') : `${done} namen omgezet`);
  renderProducts();
}

function productScopeTabs(scopes, scope) {
  return `<nav class="settings-tabs products-scopes" aria-label="Productlijst">${scopes.map(s => `<button type="button" class="${s.id === scope ? 'on' : ''}" onclick="productScope='${escJs(s.id)}';productSearch='';productTodoAll=false;renderProducts()"${s.team ? ' translate="no"' : ''}>${esc(s.name)}</button>`).join('')}</nav>`;
}

function renderProductList() {
  const host = $('productList');
  if (!host) return;
  document
    .querySelectorAll('.products-filter button')
    .forEach((b, i) => b.classList.toggle('on', ['', 'open', 'known', 'central', 'all'][i] === productStatusFilter));
  const own = productsIn(productScope);
  // Uit de Savour-lijst, gebruikt in deze keuken en (nog) zonder eigen versie.
  const central = [...centralUsage(productScope).values()]
    .filter(u => !own.some(x => productKey(x.name) === productKey(u.product.name)))
    .map(u => ({ ...u.product, aliases: [...u.keys] }));
  // De hele Savour-lijst in de taal van de kok: om te zien wat Savour al kent, ook als het (nog) in geen recept staat.
  const all = productStatusFilter === 'all';
  const list = (
    all
      ? centralRows.map(x => {
          const name = capitalizeFirst(x.name || x.key);
          return {
            id: `savour:${x.key}`,
            name,
            aliases: x.aliases || [],
            allergens: x.allergens || [],
            known: true,
            central: true,
            brand: BRAND_DEPENDENT.test(productKey(name))
          };
        })
      : [...own, ...central]
  ).sort((a, b) => a.name.localeCompare(b.name, 'nl'));
  const q = productKey(productSearch);
  const found = list.filter(
    x =>
      (!q || [x.name, ...x.aliases].some(n => productKey(n).includes(q))) &&
      (!productStatusFilter ||
        all ||
        (productStatusFilter === 'central' ? x.central : !x.central && (productStatusFilter === 'known') === x.known))
  );
  // Duizenden regels tegelijk maakt een telefoon traag: de eerste 300, zoeken toont de rest.
  const shown = all ? found.slice(0, 300) : found;
  const more =
    found.length > shown.length
      ? `<p class="muted">${t(`${shown.length} van ${found.length} ingrediënten. Zoek om de rest te vinden.`)}</p>`
      : '';
  host.innerHTML = shown.length
    ? `<ul class="products-list">${shown
        .map(x => {
          const codes = shownAllergens(x.allergens, productScope);
          const chips = codes.length
            ? allergenChips(codes, x.known ? '' : 'is-suggested')
            : `<span class="allergen-none">${t('Geen allergenen')}</span>`;
          const state = x.central
            ? `<span class="products-state is-central">${t(x.brand ? 'Per merk nakijken' : 'Savour-lijst')}</span>`
            : x.known
              ? `<span class="products-state is-known">${t('Bevestigd')}</span>`
              : `<span class="products-state">${t('Voorstel')}</span>`;
          const open = x.central ? `openCentralProduct('${escJs(x.name)}')` : `openProductFromList('${escJs(x.id)}')`;
          return `<li><button type="button" onclick="${open}"><span class="products-name"><b translate="no">${esc(x.name)}</b>${x.aliases.length ? `<small translate="no">${esc(x.aliases.slice(0, 8).join(', '))}${x.aliases.length > 8 ? ' …' : ''}</small>` : ''}</span><span class="allergen-chips">${chips}</span>${state}</button></li>`;
        })
        .join('')}</ul>${more}`
    : `<p class="muted">${list.length ? t('Geen ingrediënten gevonden.') : t('Nog geen ingrediënten. Savour vult deze lijst vanzelf met de ingrediënten uit je recepten.')}</p>`;
}

async function openProductFromList(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  if (await openProductEditor({ product: p, scope: p.scope })) renderProducts();
}

async function addProduct() {
  if (await openProductEditor({ scope: productScope })) renderProducts();
}

function todoButtons(scope, key) {
  const p = productSuggestionFor(scope, key);
  const recipe =
    scope === 'own'
      ? `<button type="button" class="btn small" onclick="linkTodoRecipe('${escJs(key)}')">Recept</button>`
      : '';
  // Een tikfout ("a"), een begrip als "basis massa" of een andere onzinregel: die regel mag uit de recepten. Savour
  // vraagt altijd eerst en noemt de recepten.
  const remove =
    scope === 'own'
      ? `<button type="button" class="btn small" onclick="removeTodoLines('${escJs(key)}')">Weghalen</button>`
      : '';
  if (!p)
    return `<span class="products-todo-actions"><button type="button" class="btn small" onclick="linkTodoIngredient('${escJs(key)}')">Product</button>${recipe}${remove}</span>`;
  return `<span class="products-todo-actions"><button type="button" class="btn small gold" onclick="linkTodoTo('${escJs(key)}','${escJs(p.id)}')">Koppelen aan ${esc(p.name)}</button><button type="button" class="btn small" onclick="linkTodoIngredient('${escJs(key)}')">Ander product</button>${recipe}${remove}</span>`;
}

// Een naam uit de lijst aan een eigen recept koppelen, in al je recepten tegelijk ("beurre noisette" → je recept).
async function linkTodoRecipe(key) {
  const id = await pickLinkedRecipe({ id: null }, key, null);
  const target = id && findRecipe(id);
  if (!target) return;
  if (await linkNamesToRecipes(productScope, new Map([[key, target]]))) {
    toast(`${key} gekoppeld aan ${target.title}`);
    renderProducts();
  }
}

// Een regel die geen ingrediënt is (een tikfout als "a") uit je recepten halen. Savour zegt eerst in welke recepten.
async function removeTodoLines(key) {
  const hits = recipesForProductScope(productScope).filter(
    r => !r.teamId && (r.ingredients || []).some(line => !recipePartName(line) && ingredientKey(line) === key)
  );
  if (!hits.length) return;
  const titles =
    hits
      .slice(0, 5)
      .map(r => r.title)
      .join(', ') + (hits.length > 5 ? ' …' : '');
  const ok = await askConfirm(
    `Regel "${key}" weghalen?

Deze regel staat in ${hits.length === 1 ? '1 recept' : `${hits.length} recepten`}: ${titles}. Savour haalt alleen deze regel weg.`,
    { confirmLabel: 'Weghalen' }
  );
  if (!ok) return;
  // Savour leert ervan: bij nieuwe recepten stelt het zelf voor deze regel weg te halen.
  rememberNotIngredient(key);
  let done = 0;
  for (const r of hits) {
    const ingredients = r.ingredients.filter(line => recipePartName(line) || ingredientKey(line) !== key);
    if (await saveRecipeFields(r, { ingredients })) {
      r.ingredients = ingredients;
      done++;
    }
  }
  saveOfflineSnapshot();
  if (done) toast(done === 1 ? 'Weggehaald uit 1 recept' : `Weggehaald uit ${done} recepten`);
  renderProducts();
}

// Koppelt namen (productKey → recept) in alle eigen recepten van deze lijst. Een regel die al gekoppeld is, of het
// recept zelf, blijft zoals hij is. Geeft het aantal gekoppelde namen.
async function linkNamesToRecipes(scope, targets) {
  if (!targets.size) return 0;
  const linked = new Set();
  for (const r of recipesForProductScope(scope)) {
    if (r.teamId || !Array.isArray(r.ingredients)) continue;
    const links = { ...(r.links || {}) };
    let changed = false;
    for (const line of r.ingredients) {
      const key = ingredientKey(line);
      const target = targets.get(key);
      const name = ingredientNameOf(line).toLowerCase();
      if (!target || String(target.id) === String(r.id) || name in links) continue;
      links[name] = String(target.id);
      linked.add(key);
      changed = true;
    }
    if (changed && (await saveRecipeFields(r, { ingredient_links: links }))) r.links = links;
  }
  return linked.size;
}

async function linkTodoTo(key, id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  if (await saveProduct({ ...p, aliases: [...p.aliases, key] }, { moveAliasesFrom: true })) renderProducts();
}

async function linkTodoIngredient(key) {
  if (await linkIngredientToProduct(productScope, key, key)) renderProducts();
}

// ---- Welke allergenen houdt deze lijst bij? ----

// Eerste keer: de kok kiest tussen alleen de wettelijke allergenen of aanvullen. Pas daarna de startlijst.
function allergenChoicePanelHtml() {
  return `<div class="panel products-starter"><h3>Welke allergenen wil je bijhouden?</h3><p class="muted">Wettelijk verplicht zijn de 14 allergenen van de EU. Je kunt aanvullen met kenmerken waar gasten vaak naar vragen, zoals lactose, ui, gevogelte of histamine. Je kunt dit later altijd aanpassen.</p><div class="products-choice-actions"><button type="button" class="btn" onclick="setAllergenExtras(productScope, [])">Alleen de 14 wettelijke</button><button type="button" class="btn gold" onclick="chooseAllergenExtras()">Aanvullen</button></div></div>`;
}

function chooseAllergenExtras() {
  const scope = productScope;
  const current = new Set(productExtras.get(scope) || []);
  document.getElementById('extrasChoice')?.remove();
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div class="modal sv-dialog open" id="extrasChoice" role="dialog" aria-modal="true" aria-labelledby="extrasChoiceTitle"><form class="sv-dialog-box product-editor-box" novalidate>${modalCloseHtml()}<h2 id="extrasChoiceTitle" class="sv-dialog-title">Welke allergenen?</h2><p class="sv-dialog-text">De 14 wettelijke allergenen houdt Savour altijd bij. Vink aan wat je daarnaast wilt zien. Wat je uitzet, blijft bewaard maar zie je niet meer.</p>${ALLERGEN_EXTRA_GROUPS.map(([title, codes]) => `<p class="allergen-pick-head">${esc(title)}</p><div class="allergen-pick">${codes.map(code => `<label class="allergen-pick-item"><input type="checkbox" name="extra" value="${code}" ${current.has(code) ? 'checked' : ''}><span>${esc(ALLERGEN_LABEL.get(code))}</span></label>`).join('')}</div>`).join('')}<button type="button" class="btn-quiet extras-all" data-all>Alles aanvinken</button><div class="sv-dialog-actions"><button type="button" class="btn" data-cancel>Annuleren</button><button type="submit" class="btn gold">Opslaan</button></div></form></div>`
  );
  const el = $('extrasChoice');
  const form = el.querySelector('form');
  const boxes = [...form.querySelectorAll('[name=extra]')];
  const allBtn = form.querySelector('[data-all]');
  const syncAll = () => (allBtn.textContent = t(boxes.every(b => b.checked) ? 'Alles uitvinken' : 'Alles aanvinken'));
  syncAll();
  boxes.forEach(b => b.addEventListener('change', syncAll));
  allBtn.addEventListener('click', () => {
    const on = !boxes.every(b => b.checked);
    boxes.forEach(b => (b.checked = on));
    syncAll();
  });
  const close = () => el.remove();
  form.querySelector('[data-cancel]').addEventListener('click', close);
  closableModal(el, close);
  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    const picked = ALLERGENS.map(a => a[0]).filter(c => boxes.some(b => b.checked && b.value === c));
    if (await setAllergenExtras(scope, picked)) close();
  });
}

async function setAllergenExtras(scope, extras) {
  if (!canEditProducts(scope)) return false;
  if (!demoMode) {
    const forScope = q => (scope === 'own' ? q.eq('user_id', currentUser.id) : q.eq('team_id', scope));
    const { data, error } = await forScope(
      supabaseClient.from('product_settings').update({ allergen_extras: extras })
    ).select('user_id');
    let failed = error;
    if (!failed && !data?.length)
      ({ error: failed } = await supabaseClient.from('product_settings').insert({
        allergen_extras: extras,
        user_id: scope === 'own' ? currentUser.id : null,
        team_id: scope === 'own' ? null : scope
      }));
    if (failed) {
      console.warn('Allergenenkeuze opslaan:', failed);
      toast(
        /does not exist|schema cache|could not find the table|product_settings_extras_check/i.test(failed.message || '')
          ? 'Dit kan zodra de database is bijgewerkt.'
          : 'Opslaan lukte niet; probeer het opnieuw'
      );
      return false;
    }
  }
  productExtras.set(scope, extras);
  saveOfflineSnapshot();
  renderProducts();
  return true;
}

function openProducts() {
  go('products');
}

// Regel op de print: alleen als het recept al producten heeft, zodat wie dit niet gebruikt geen lege regel ziet.
function printAllergensHtml(r) {
  const scope = r.teamId ? String(r.teamId) : 'own';
  if (!productsVisible(scope)) return '';
  const info = recipeAllergenInfo(r, scope);
  if (info.lines.length === info.unknown.length) return '';
  // Elke naam een eigen <span>: de vertaling (js/core/i18n.js) vertaalt per tekstdeel, en "Melk, Sulfiet" als één
  // tekst staat niet in het woordenboek (op een Franse print stond anders "Melk, Sulfiet").
  const names = codes => codes.map(a => `<span>${esc(t(ALLERGEN_LABEL.get(a)))}</span>`).join(', ');
  const list = names(allergensEu(info.allergens));
  const extra = names(allergensExtra(info.allergens));
  const text = info.unknown.length
    ? `${list ? list + '. ' : ''}<i>${esc(t('Nog niet volledig gecontroleerd.'))}</i>`
    : list || esc(t('Bevat geen van de 14 allergenen.'));
  return `<div class="print-allergens"><b>Allergenen</b> ${text}${extra ? ` <b>${esc(t('Bevat ook'))}</b> ${extra}` : ''}</div>`;
}
