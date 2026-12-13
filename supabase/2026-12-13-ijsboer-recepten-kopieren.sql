-- Eenmalig (2026-12-13, op verzoek van de eigenaar): de eigen recepten van het account "Marc" (de ijsboer) als kopie
-- in het account van de eigenaar, met dezelfde categorieën (nieuw aangemaakt, zelfde namen) en allemaal in de map
-- "Ijsboer recepten". Het account van Marc verandert niet. Draait niet twee keer: staat er al iets in de map, dan stopt het.
do $$
declare
  _from uuid := '881f2520-a130-4cbb-b0c0-47519608477c';
  _to uuid := '13bd304d-5644-4748-90d0-94934df913ca';
  _folder uuid := 'fe8e8bae-a6b5-4139-b5be-5bb26ab49c46';
begin
  if not exists (select 1 from folders where id = _folder and user_id = _to) then
    raise exception 'Map Ijsboer recepten niet gevonden bij dit account';
  end if;
  if exists (select 1 from folder_recipes where folder_id = _folder) then
    raise notice 'De map heeft al recepten: niets gedaan.';
    return;
  end if;

  create temp table _cat_map on commit drop as
    select c.id as old_id, gen_random_uuid() as new_id, c.name, c.keywords, c.created_at
    from categories c where c.user_id = _from;
  insert into categories (id, user_id, name, keywords, created_at)
    select new_id, _to, name, keywords, created_at from _cat_map;

  create temp table _rec_map on commit drop as
    select r.id as old_id, gen_random_uuid() as new_id
    from recipes r where r.user_id = _from and r.team_id is null;
  insert into recipes (id, user_id, title, description, yield_text, ingredients, steps, category_id, photo_url,
                       created_at, updated_at, created_by, updated_by, notes, ingredient_links, status,
                       extra_category_ids)
    select m.new_id, _to, r.title, r.description, r.yield_text, r.ingredients, r.steps,
           (select cm.new_id from _cat_map cm where cm.old_id = r.category_id), r.photo_url,
           now(), now(), _to, _to, r.notes, r.ingredient_links, r.status,
           (select array_agg(cm.new_id) from unnest(r.extra_category_ids) e join _cat_map cm on cm.old_id = e)
    from recipes r join _rec_map m on m.old_id = r.id;
  insert into folder_recipes (folder_id, recipe_id) select _folder, new_id from _rec_map;
end $$;
