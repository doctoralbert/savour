-- IJsrecepten (08-12-2026): ingrediëntnamen aanvullen, zodat Savour ze herkent (alleen Nederlands, goedgekeurd).
--
-- EERST supabase/2026-12-06-ingredienten-aanvulling.sql draaien (nog niet gedaan op 08-12-2026): daar staan o.a.
-- emulgator, cremodan, sucralose, boerenmelk, mager melkpoeder (mmp), WPC en zoute caramel in. Dit bestand vult aan.
--
-- Hoe gevonden: alle 2.262 ingrediëntregels uit de 328 ijsrecepten door Savours eigen herkenning (ingredientKey) gehaald
-- en vergeleken met de lijst in de database. Wat al goed herkend werd (o.a. "mango puree" → Mango, "framboos coelie"
-- → Framboos) blijft zoals het is. Toegevoegd:
--   - smaakpasta's voor ijs ("walnoot pasta", "lemon pasta"): kregen via "pasta" ten onrechte gluten;
--   - "soja melk" en "witte choco": werden Melk en Pure chocolade, nu Sojamelk en Witte chocolade;
--   - "red bull" werd Stier en "prosecco zero" kreeg alcohol: nu eigen namen;
--   - siropen, wijnazijnen, bieren, merkproducten (Nutella, Oreo, M&M's, Ferrero Rocher) en zoetstoffen;
--   - tikfouten als schrijfwijze bij het goede product (aparol → Aperol, kataffi → Kataifi, fuctose → Fructose).
-- Allergenen zijn een voorstel op basis van de naam (bij twijfel liever één te veel); de kok controleert het etiket.
-- Niet toegevoegd: eigen basisbereidingen (basismix, ijsmix, sorbetmix, softys mix, rijst basis), vage woorden
-- (bind, fiber, liq, licqeur) en onbekende namen (linda, lessenza, perzische liefde, appeltaart caramel).
--
-- Nieuwe namen: insert ... on conflict do nothing (een bestaande naam blijft precies zoals hij is). Daarna per naam
-- een aparte update die alleen ontbrekende schrijfwijzen toevoegt; verder verandert er niets.
-- Uitvoeren: Supabase-dashboard → SQL Editor → dit hele bestand plakken → Run. Veilig om vaker uit te voeren.

begin;

insert into public.ingredient_list (lang, key, name, head, aliases, allergens, status)
values
  ('nl', 'bindmiddel', 'Bindmiddel', null, array['bindmiddel roomijs','bindmiddel sorbet','bind sorbet']::text[], array[]::text[], 'approved'),
  ('nl', 'citroenpasta', 'Citroenpasta', null, array['lemon pasta']::text[], array[]::text[], 'approved'),
  ('nl', 'aardbeienpasta', 'Aardbeienpasta', null, array['aardbei pasta','aardbei pasta mec3']::text[], array[]::text[], 'approved'),
  ('nl', 'appelpasta', 'Appelpasta', null, array['appel pasta']::text[], array[]::text[], 'approved'),
  ('nl', 'walnotenpasta', 'Walnotenpasta', null, array['walnoot pasta']::text[], array['noten']::text[], 'approved'),
  ('nl', 'pecanpasta', 'Pecanpasta', null, array['pecan pasta']::text[], array['noten']::text[], 'approved'),
  ('nl', 'advocaatpasta', 'Advocaatpasta', null, array['advocaat pasta']::text[], array['ei','alcohol']::text[], 'approved'),
  ('nl', 'bokkepootpasta', 'Bokkepootpasta', null, array['bokkepoot pasta']::text[], array['noten','ei','melk','lactose']::text[], 'approved'),
  ('nl', 'kokosolie', 'Kokosolie', null, array['kokos olie']::text[], array['kokos']::text[], 'approved'),
  ('nl', 'kokossiroop', 'Kokossiroop', null, array['kokos monin','kokos siroop']::text[], array['kokos']::text[], 'approved'),
  ('nl', 'popcornsiroop', 'Popcornsiroop', null, array['popcorn siroop','popcorn monin']::text[], array[]::text[], 'approved'),
  ('nl', 'watermeloensiroop', 'Watermeloensiroop', null, array['watermeloen monin','watermeloen siroop']::text[], array[]::text[], 'approved'),
  ('nl', 'vlierbloesemsiroop', 'Vlierbloesemsiroop', null, array['vlierbloesem siroop']::text[], array[]::text[], 'approved'),
  ('nl', 'violetsiroop', 'Violetsiroop', null, array['violet siroop','viooltjessiroop']::text[], array[]::text[], 'approved'),
  ('nl', 'cabernet sauvignon azijn', 'Cabernet sauvignon azijn', 'Wijnazijn', array['cabernet azijn','cabernet sauvignonazijn','cabarnet sauvignon azijn','cabarnet azijn','azijn cabernet sauvignon','azijn cabernet']::text[], array['sulfiet','histamine']::text[], 'approved'),
  ('nl', 'chardonnay azijn', 'Chardonnay azijn', 'Wijnazijn', array['chardonney azijn','chardonnayazijn']::text[], array['sulfiet','histamine']::text[], 'approved'),
  ('nl', 'frambozenazijn', 'Frambozenazijn', 'Azijn', array['framboosazijn','framboos azijn']::text[], array['sulfiet','histamine']::text[], 'approved'),
  ('nl', 'zusto', 'Zusto', null, array[]::text[], array[]::text[], 'approved'),
  ('nl', 'cmc', 'CMC', null, array['carboxymethylcellulose']::text[], array[]::text[], 'approved'),
  ('nl', 'maltitol', 'Maltitol', null, array[]::text[], array['fodmap']::text[], 'approved'),
  ('nl', 'erythritol', 'Erythritol', null, array['erytritol']::text[], array[]::text[], 'approved'),
  ('nl', 'knettersuiker', 'Knettersuiker', null, array['knalsuiker','popping candy']::text[], array[]::text[], 'approved'),
  ('nl', 'rookaroma', 'Rookaroma', null, array['rook aroma','rookpoeder','vloeibare rook']::text[], array[]::text[], 'approved'),
  ('nl', 'zwart-wit poeder', 'Zwart-wit poeder', null, array['zwart wit poeder','zwartwit poeder']::text[], array[]::text[], 'approved'),
  ('nl', 'salmiaklikeur', 'Salmiaklikeur', null, array['salmiak liqeur','salmiak likeur']::text[], array['alcohol']::text[], 'approved'),
  ('nl', 'chicha de jora', 'Chicha de jora', null, array[]::text[], array['alcohol']::text[], 'approved'),
  ('nl', 'liefmans', 'Liefmans', 'Bier', array[]::text[], array['gluten','alcohol','histamine']::text[], 'approved'),
  ('nl', 'kasteel rouge', 'Kasteel Rouge', 'Bier', array['kasteel roughe']::text[], array['gluten','alcohol','histamine']::text[], 'approved'),
  ('nl', 'skuumkoppe', 'Skuumkoppe', 'Bier', array['skuum koppe']::text[], array['gluten','alcohol','histamine']::text[], 'approved'),
  ('nl', 'alcoholvrije prosecco', 'Alcoholvrije prosecco', null, array['prosecco zero']::text[], array['sulfiet']::text[], 'approved'),
  ('nl', 'alcoholvrije champagne', 'Alcoholvrije champagne', null, array['champagne zero']::text[], array['sulfiet']::text[], 'approved'),
  ('nl', 'red bull', 'Red Bull', null, array['energiedrank']::text[], array[]::text[], 'approved'),
  ('nl', 'nutella', 'Nutella', null, array['hazelnootpasta met cacao']::text[], array['noten','melk','lactose','soja']::text[], 'approved'),
  ('nl', 'oreo', 'Oreo', null, array['oreo koekjes']::text[], array['gluten','soja']::text[], 'approved'),
  ('nl', 'm&m', 'M&M''s', null, array['m & m','m&ms','m&m''s']::text[], array['melk','lactose','soja']::text[], 'approved'),
  ('nl', 'gianduja', 'Gianduja', null, array['gijanduja','gianduia']::text[], array['noten','melk','lactose','soja']::text[], 'approved'),
  ('nl', 'ferrero rocher', 'Ferrero Rocher', null, array['ferrero']::text[], array['noten','melk','lactose','gluten','soja']::text[], 'approved'),
  ('nl', 'caramelchocolade', 'Caramelchocolade', 'Witte chocolade', array['caramel chocolade','karamelchocolade']::text[], array['soja','melk','lactose']::text[], 'approved'),
  ('nl', 'valrhona p125', 'Valrhona P125', 'Pure chocolade', array[]::text[], array['soja']::text[], 'approved'),
  ('nl', 'geitenyoghurt', 'Geitenyoghurt', 'Yoghurt', array['geiten yoghurt']::text[], array['melk','lactose']::text[], 'approved'),
  ('nl', 'amsterdamse uien', 'Amsterdamse uien', null, array['amsterdamse ui','amsterdamse uitjes']::text[], array['ui','sulfiet']::text[], 'approved')
on conflict (lang, key) do nothing;

-- Alleen schrijfwijzen toevoegen die er nog niet bij staan (bestaande eerst, volgorde blijft).
-- Bestaande ingrediënten:
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['emugator','emulgator pasta']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'emulgator' and not aliases @> array['emugator','emulgator pasta']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['bindmiddel cremodan','binmiddel cremodan','cremodan se','cremodan ice pro']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'cremodan' and not aliases @> array['bindmiddel cremodan','binmiddel cremodan','cremodan se','cremodan ice pro']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['magermelkpoeder']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'mager melkpoeder' and not aliases @> array['magermelkpoeder']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['boeren melk']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'boerenmelk' and not aliases @> array['boeren melk']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['gezouten caramel','caramel zeezout','gezouten karamel']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'zoute caramel' and not aliases @> array['gezouten caramel','caramel zeezout','gezouten karamel']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['soja melk']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'sojamelk' and not aliases @> array['soja melk']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['witte choco']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'witte chocolade' and not aliases @> array['witte choco']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['vanillepeul','vanille peul']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'vanillestokje' and not aliases @> array['vanillepeul','vanille peul']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['philadelpia']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'roomkaas' and not aliases @> array['philadelpia']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['fuctose']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'fructose' and not aliases @> array['fuctose']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['maltodexrine']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'maltodextrine' and not aliases @> array['maltodexrine']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['kataffi','kutaffi']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'kataifi' and not aliases @> array['kataffi','kutaffi']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['kleurstof rood','kleustof rood']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'kleurstof' and not aliases @> array['kleurstof rood','kleustof rood']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['lavandel aroma','lavendel aroma']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'lavendel' and not aliases @> array['lavandel aroma','lavendel aroma']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['zouthout','zouthout poeder','gebrande zoethout']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'zoethout' and not aliases @> array['zouthout','zouthout poeder','gebrande zoethout']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['aparol','aparol drank']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'aperol' and not aliases @> array['aparol','aparol drank']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['amerreto']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'amaretto' and not aliases @> array['amerreto']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['bacardi']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'rum' and not aliases @> array['bacardi']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['gember beer']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'ginger beer' and not aliases @> array['gember beer']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['invertt suiker','invert suiker']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'invertsuiker' and not aliases @> array['invertt suiker','invert suiker']::text[];
-- Nieuwe namen die er toch al waren (on conflict hierboven): dan alleen de schrijfwijzen erbij.
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['bindmiddel roomijs','bindmiddel sorbet','bind sorbet']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'bindmiddel' and not aliases @> array['bindmiddel roomijs','bindmiddel sorbet','bind sorbet']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['lemon pasta']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'citroenpasta' and not aliases @> array['lemon pasta']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['aardbei pasta','aardbei pasta mec3']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'aardbeienpasta' and not aliases @> array['aardbei pasta','aardbei pasta mec3']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['appel pasta']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'appelpasta' and not aliases @> array['appel pasta']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['walnoot pasta']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'walnotenpasta' and not aliases @> array['walnoot pasta']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['pecan pasta']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'pecanpasta' and not aliases @> array['pecan pasta']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['advocaat pasta']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'advocaatpasta' and not aliases @> array['advocaat pasta']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['bokkepoot pasta']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'bokkepootpasta' and not aliases @> array['bokkepoot pasta']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['kokos olie']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'kokosolie' and not aliases @> array['kokos olie']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['kokos monin','kokos siroop']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'kokossiroop' and not aliases @> array['kokos monin','kokos siroop']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['popcorn siroop','popcorn monin']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'popcornsiroop' and not aliases @> array['popcorn siroop','popcorn monin']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['watermeloen monin','watermeloen siroop']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'watermeloensiroop' and not aliases @> array['watermeloen monin','watermeloen siroop']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['vlierbloesem siroop']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'vlierbloesemsiroop' and not aliases @> array['vlierbloesem siroop']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['violet siroop','viooltjessiroop']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'violetsiroop' and not aliases @> array['violet siroop','viooltjessiroop']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['cabernet azijn','cabernet sauvignonazijn','cabarnet sauvignon azijn','cabarnet azijn','azijn cabernet sauvignon','azijn cabernet']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'cabernet sauvignon azijn' and not aliases @> array['cabernet azijn','cabernet sauvignonazijn','cabarnet sauvignon azijn','cabarnet azijn','azijn cabernet sauvignon','azijn cabernet']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['chardonney azijn','chardonnayazijn']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'chardonnay azijn' and not aliases @> array['chardonney azijn','chardonnayazijn']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['framboosazijn','framboos azijn']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'frambozenazijn' and not aliases @> array['framboosazijn','framboos azijn']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['carboxymethylcellulose']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'cmc' and not aliases @> array['carboxymethylcellulose']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['erytritol']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'erythritol' and not aliases @> array['erytritol']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['knalsuiker','popping candy']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'knettersuiker' and not aliases @> array['knalsuiker','popping candy']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['rook aroma','rookpoeder','vloeibare rook']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'rookaroma' and not aliases @> array['rook aroma','rookpoeder','vloeibare rook']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['zwart wit poeder','zwartwit poeder']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'zwart-wit poeder' and not aliases @> array['zwart wit poeder','zwartwit poeder']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['salmiak liqeur','salmiak likeur']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'salmiaklikeur' and not aliases @> array['salmiak liqeur','salmiak likeur']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['kasteel roughe']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'kasteel rouge' and not aliases @> array['kasteel roughe']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['skuum koppe']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'skuumkoppe' and not aliases @> array['skuum koppe']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['prosecco zero']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'alcoholvrije prosecco' and not aliases @> array['prosecco zero']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['champagne zero']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'alcoholvrije champagne' and not aliases @> array['champagne zero']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['energiedrank']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'red bull' and not aliases @> array['energiedrank']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['hazelnootpasta met cacao']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'nutella' and not aliases @> array['hazelnootpasta met cacao']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['oreo koekjes']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'oreo' and not aliases @> array['oreo koekjes']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['m & m','m&ms','m&m''s']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'm&m' and not aliases @> array['m & m','m&ms','m&m''s']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['gijanduja','gianduia']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'gianduja' and not aliases @> array['gijanduja','gianduia']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['ferrero']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'ferrero rocher' and not aliases @> array['ferrero']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['caramel chocolade','karamelchocolade']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'caramelchocolade' and not aliases @> array['caramel chocolade','karamelchocolade']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['geiten yoghurt']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'geitenyoghurt' and not aliases @> array['geiten yoghurt']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['amsterdamse ui','amsterdamse uitjes']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'amsterdamse uien' and not aliases @> array['amsterdamse ui','amsterdamse uitjes']::text[];

commit;
