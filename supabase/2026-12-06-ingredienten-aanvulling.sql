-- Dagrapport 06-12-2026: ingrediëntnamen uit recepten van ijsmakers aanvullen (alleen Nederlands, goedgekeurd).
--
-- Op 06-12-2026 gecontroleerd in de database welke namen er al waren:
--   - al aanwezig, alleen een andere schrijfwijze erbij: kardemom, fructose, pistache, roomkaas, kleurstof
--     ("kleurstof groen"), limoenblad ("kaffirlimoenblad": kaffir blad en djeroek poeroet stonden er al bij) en
--     amarena kersen ("amarena", zodat "amarena variegato" als voorstel Amarena kersen krijgt);
--   - kokosmelk ("kokos melk") en zonnebloemolie ("zonnebloem olie") hadden de schrijfwijze al: de update doet dan niets;
--   - karamel bestond nog niet: nieuw, met "caramel" als schrijfwijze. Melk en lactose erbij (liever één te veel:
--     karamel in een recept is meestal karamelsaus met room of boter);
--   - hoofdproducten die al bestaan: Melkpoeder, Bier, Witte wijn, Kokos, Tahin (zo heet sesampasta's hoofdproduct
--     in de lijst; "tahini" is daar een schrijfwijze van).
-- Geen ingrediënt, dus niet toegevoegd: ijsmix, basismix, basis ijsmix, sorbetmix, kokos sorbet basis, totaal (eigen
-- basisbereidingen of tabelregels).
--
-- Nieuwe namen: insert ... on conflict do nothing (een bestaande naam blijft precies zoals hij is). Daarna per naam
-- een aparte update die alleen ontbrekende schrijfwijzen toevoegt; verder verandert er niets.
-- Uitvoeren: Supabase-dashboard → SQL Editor → dit hele bestand plakken → Run. Veilig om vaker uit te voeren.

begin;

insert into public.ingredient_list (lang, key, name, head, aliases, allergens, status)
values
  ('nl', 'karamel', 'Karamel', null, array['caramel']::text[], array['melk','lactose']::text[], 'approved'),
  ('nl', 'olie', 'Olie', null, array[]::text[], array[]::text[], 'approved'),
  ('nl', 'boerenmelk', 'Boerenmelk', 'Melk', array[]::text[], array['melk','lactose']::text[], 'approved'),
  ('nl', 'zoute caramel', 'Zoute caramel', 'Karamel', array['zoute karamel']::text[], array['melk','lactose']::text[], 'approved'),
  ('nl', 'caramelsaus', 'Caramelsaus', 'Karamel', array['karamelsaus']::text[], array['melk','lactose']::text[], 'approved'),
  ('nl', 'walnoot caramel', 'Walnoot caramel', 'Karamel', array[]::text[], array['noten','melk','lactose']::text[], 'approved'),
  ('nl', 'mager melkpoeder', 'Mager melkpoeder', 'Melkpoeder', array['magere melkpoeder','mmp']::text[], array['melk','lactose']::text[], 'approved'),
  ('nl', 'wpc', 'WPC', null, array['wei-eiwitconcentraat','wei eiwit concentraat']::text[], array['melk','lactose']::text[], 'approved'),
  ('nl', 'cremodan', 'Cremodan', null, array['cremodan koud','cremodan warm']::text[], array[]::text[], 'approved'),
  ('nl', 'emulgator', 'Emulgator', null, array[]::text[], array[]::text[], 'approved'),
  ('nl', 'sucralose', 'Sucralose', null, array[]::text[], array[]::text[], 'approved'),
  ('nl', 'hojicha', 'Hojicha', null, array['hojicha poeder']::text[], array[]::text[], 'approved'),
  ('nl', 'glühwein', 'Glühwein', null, array['gluhwein']::text[], array['sulfiet','alcohol','histamine']::text[], 'approved'),
  ('nl', 'riesling', 'Riesling', 'Witte wijn', array[]::text[], array['sulfiet','alcohol','histamine']::text[], 'approved'),
  ('nl', 'witte trappist', 'Witte trappist', 'Bier', array['trappist']::text[], array['gluten','alcohol']::text[], 'approved'),
  ('nl', 'schrobbeler', 'Schrobbeler', null, array[]::text[], array['alcohol']::text[], 'approved'),
  ('nl', 'boerenjongens', 'Boerenjongens', null, array['boerenjongenssap','boerenjongens sap']::text[], array['alcohol','sulfiet']::text[], 'approved'),
  ('nl', 'sesampasta', 'Sesampasta', 'Tahin', array['sesam pasta']::text[], array['sesam']::text[], 'approved'),
  ('nl', 'kokospasta', 'Kokospasta', 'Kokos', array['kokos pasta']::text[], array['kokos']::text[], 'approved'),
  ('nl', 'spekkoekkruiden', 'Spekkoekkruiden', null, array['spekkoek poeder']::text[], array[]::text[], 'approved')
on conflict (lang, key) do nothing;

-- Alleen schrijfwijzen toevoegen die er nog niet bij staan (bestaande eerst, volgorde blijft).
-- Bestaande ingrediënten:
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['kardamom']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'kardemom' and not aliases @> array['kardamom']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['fructrose']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'fructose' and not aliases @> array['fructrose']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['kokos melk']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'kokosmelk' and not aliases @> array['kokos melk']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['zonnebloem olie']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'zonnebloemolie' and not aliases @> array['zonnebloem olie']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['pistache pitten']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'pistache' and not aliases @> array['pistache pitten']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['philadelphia']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'roomkaas' and not aliases @> array['philadelphia']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['kleurstof groen']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'kleurstof' and not aliases @> array['kleurstof groen']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['kaffirlimoenblad','kaffir blad','kaffier blad','djeroek poeroet']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'limoenblad' and not aliases @> array['kaffirlimoenblad','kaffir blad','kaffier blad','djeroek poeroet']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['amarena']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'amarena kersen' and not aliases @> array['amarena']::text[];
-- Nieuwe namen die er toch al waren (on conflict hierboven): dan alleen de schrijfwijzen erbij.
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['caramel']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'karamel' and not aliases @> array['caramel']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['zoute karamel']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'zoute caramel' and not aliases @> array['zoute karamel']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['karamelsaus']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'caramelsaus' and not aliases @> array['karamelsaus']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['magere melkpoeder','mmp']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'mager melkpoeder' and not aliases @> array['magere melkpoeder','mmp']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['wei-eiwitconcentraat','wei eiwit concentraat']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'wpc' and not aliases @> array['wei-eiwitconcentraat','wei eiwit concentraat']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['cremodan koud','cremodan warm']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'cremodan' and not aliases @> array['cremodan koud','cremodan warm']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['hojicha poeder']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'hojicha' and not aliases @> array['hojicha poeder']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['gluhwein']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'glühwein' and not aliases @> array['gluhwein']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['trappist']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'witte trappist' and not aliases @> array['trappist']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['boerenjongenssap','boerenjongens sap']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'boerenjongens' and not aliases @> array['boerenjongenssap','boerenjongens sap']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['sesam pasta']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'sesampasta' and not aliases @> array['sesam pasta']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['kokos pasta']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'kokospasta' and not aliases @> array['kokos pasta']::text[];
update public.ingredient_list set aliases = aliases || array(select a from unnest(array['spekkoek poeder']::text[]) a where a <> all(aliases)) where lang = 'nl' and key = 'spekkoekkruiden' and not aliases @> array['spekkoek poeder']::text[];

commit;
