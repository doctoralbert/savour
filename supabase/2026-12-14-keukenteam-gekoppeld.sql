-- Keukenteam: één recept, twee plekken (2026-12-14, op verzoek van de eigenaar).
-- Zet je een eigen recept in een keukenteam, dan blijft dat recept van jou (eigen beheer) en is het teamrecept
-- eraan gekoppeld (source_recipe_id). Pas je je eigen recept aan, dan verandert het teamrecept mee; past iemand
-- met rechten het teamrecept aan, dan verandert je eigen recept mee. Alleen de inhoud (titel, beschrijving,
-- opbrengst, ingrediënten, bereiding, notities, foto, koppelingen), niet de categorieën van het team.
-- Verwijder je je eigen recept, dan blijft het teamrecept bestaan (los, recepten van de zaak blijven bij de zaak).

alter table public.recipes add column if not exists source_recipe_id uuid references public.recipes(id) on delete set null;
create index if not exists recipes_source_recipe_id_idx on public.recipes(source_recipe_id) where source_recipe_id is not null;

-- Wat het koppelen bij bestaande recepten veranderde (alleen de beheerder/server leest dit).
create table if not exists public.recipe_link_backups (
  id bigserial primary key,
  recipe_id uuid,
  before jsonb,
  created_at timestamptz default now()
);
alter table public.recipe_link_backups enable row level security;

-- Koppelen mag alleen aan je eigen recept (niet aan dat van een ander, ook niet van de eigenaar van het team).
create or replace function public.savour_recipe_link_check() returns trigger
language plpgsql security definer set search_path = public as $$
declare src record;
begin
  if new.source_recipe_id is null then return new; end if;
  if tg_op = 'UPDATE' and new.source_recipe_id is not distinct from old.source_recipe_id then return new; end if;
  if new.team_id is null then raise exception 'savour_link_only_team'; end if;
  select id, user_id, team_id into src from public.recipes where id = new.source_recipe_id;
  if src.id is null or src.team_id is not null then raise exception 'savour_link_not_own'; end if;
  if auth.uid() is not null and src.user_id <> auth.uid() then raise exception 'savour_link_not_own'; end if;
  if auth.uid() is null and src.user_id is distinct from coalesce(new.created_by, new.user_id) then
    raise exception 'savour_link_not_own';
  end if;
  return new;
end $$;

drop trigger if exists savour_recipe_link_check on public.recipes;
create trigger savour_recipe_link_check before insert or update of source_recipe_id on public.recipes
  for each row execute function public.savour_recipe_link_check();

-- Inhoud doorzetten tussen eigen recept en teamrecepten (beide kanten op, één stap diep).
create or replace function public.savour_recipe_sync() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if pg_trigger_depth() > 1 then return new; end if;
  if row(new.title, new.description, new.yield_text, new.ingredients, new.steps, new.notes, new.photo_url, new.ingredient_links)
     is not distinct from row(old.title, old.description, old.yield_text, old.ingredients, old.steps, old.notes, old.photo_url, old.ingredient_links)
  then return new; end if;
  if new.team_id is null then
    update public.recipes r set title = new.title, description = new.description, yield_text = new.yield_text,
      ingredients = new.ingredients, steps = new.steps, notes = new.notes, photo_url = new.photo_url,
      ingredient_links = new.ingredient_links
    where r.source_recipe_id = new.id;
  elsif new.source_recipe_id is not null then
    update public.recipes r set title = new.title, description = new.description, yield_text = new.yield_text,
      ingredients = new.ingredients, steps = new.steps, notes = new.notes, photo_url = new.photo_url,
      ingredient_links = new.ingredient_links
    where (r.id = new.source_recipe_id or r.source_recipe_id = new.source_recipe_id) and r.id <> new.id;
  end if;
  return new;
end $$;

drop trigger if exists savour_recipe_sync on public.recipes;
create trigger savour_recipe_sync after update on public.recipes
  for each row execute function public.savour_recipe_sync();

-- Bestaande teamrecepten koppelen aan het eigen recept van wie ze erin zette, als de inhoud precies gelijk is.
-- Bij meerdere gelijke recepten in volgorde van aanmaken, één op één.
with o as (
  select id, user_id, md5(coalesce(title,'')||coalesce(description,'')||coalesce(yield_text,'')||coalesce(ingredients::text,'')||coalesce(steps::text,'')||coalesce(notes,'')) h,
    row_number() over (partition by user_id, md5(coalesce(title,'')||coalesce(description,'')||coalesce(yield_text,'')||coalesce(ingredients::text,'')||coalesce(steps::text,'')||coalesce(notes,'')) order by created_at, id) n
  from public.recipes where team_id is null
), t as (
  select id, team_id, coalesce(created_by, user_id) by_user,
    md5(coalesce(title,'')||coalesce(description,'')||coalesce(yield_text,'')||coalesce(ingredients::text,'')||coalesce(steps::text,'')||coalesce(notes,'')) h,
    row_number() over (partition by team_id, coalesce(created_by, user_id), md5(coalesce(title,'')||coalesce(description,'')||coalesce(yield_text,'')||coalesce(ingredients::text,'')||coalesce(steps::text,'')||coalesce(notes,'')) order by created_at, id) n
  from public.recipes where team_id is not null and source_recipe_id is null
)
update public.recipes r set source_recipe_id = o.id
from t join o on o.user_id = t.by_user and o.h = t.h and o.n = t.n
where r.id = t.id;
