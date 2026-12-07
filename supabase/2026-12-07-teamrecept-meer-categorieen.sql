-- Een teamrecept in meer categorieën (2026-12-07).
-- Tot nu had een recept van een keukenteam precies één categorie (team_category, 2026-12-06-keukenteam-categorieen.sql).
-- Sommige recepten horen in twee categorieën (bv. een slushmix die ook bij "alcohol" staat). team_categories
-- bewaart alle categorieën van het recept; team_category blijft de eerste (de hoofdcategorie), zodat oudere
-- versies van Savour het recept gewoon in die categorie blijven zien. De bestaande regels (RLS) voor het bewerken
-- van teamrecepten gelden ook voor deze kolom. Bestaande recepten krijgen hun huidige categorie als lijst mee;
-- verder verandert er niets.

alter table public.recipes add column if not exists team_categories text[];

-- Hoogstens 20 categorieën, elk 1 tot 60 tekens (zoals team_category). Een CHECK mag geen subquery
-- bevatten; daarom deze functie.
create or replace function public.savour_valid_team_categories(cats text[])
returns boolean
language sql
immutable
set search_path = ''
as $$
  select cats is null
    or (
      cardinality(cats) between 1 and 20
      and not exists (select 1 from unnest(cats) c where c is null or length(c) not between 1 and 60)
    );
$$;

alter table public.recipes drop constraint if exists recipes_team_categories_check;
alter table public.recipes add constraint recipes_team_categories_check
  check (public.savour_valid_team_categories(team_categories));

update public.recipes
set team_categories = array[team_category]
where team_category is not null and team_categories is null;
