-- Categorieën in een keukenteam (2026-12-06).
-- Een recept van een keukenteam had geen categorie: de persoonlijke categorieën (tabel categories) horen bij één
-- account. Nu krijgt een teamrecept een eigen categorie als tekst. De lijst van het team staat in
-- shared_maps.settings -> 'categories' (de eigenaar beheert die, js/features/shared-maps.js); wie het recept mag
-- bewerken (eigenaar, sous-chef) kiest de categorie in de editor. De bestaande regels (RLS) voor het bewerken van
-- teamrecepten gelden ook voor deze kolom. Er verandert niets aan bestaande recepten.

alter table public.recipes add column if not exists team_category text;

alter table public.recipes drop constraint if exists recipes_team_category_check;
alter table public.recipes add constraint recipes_team_category_check
  check (team_category is null or (length(team_category) between 1 and 60));
