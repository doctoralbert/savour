-- Een eigen recept kan in meer categorieën staan (editor: "Ook in").
-- category_id blijft de hoofdcategorie; extra_category_ids zijn de andere eigen categorieën.
-- Een verwijderde categorie blijft als id in de lijst staan maar telt nergens meer mee (de app kent alleen
-- je eigen, bestaande categorieën). Eenmalig draaien in de SQL Editor van Supabase.

alter table public.recipes add column if not exists extra_category_ids uuid[];

alter table public.recipes drop constraint if exists recipes_extra_category_ids_check;
alter table public.recipes
  add constraint recipes_extra_category_ids_check
  check (extra_category_ids is null or cardinality(extra_category_ids) <= 20);

grant select (extra_category_ids), insert (extra_category_ids), update (extra_category_ids)
  on public.recipes to authenticated;
