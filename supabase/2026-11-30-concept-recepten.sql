-- Savour: concept-recepten en herinneringsmail (2026-11-30)
-- Uitvoeren: Supabase-dashboard → SQL Editor → dit hele bestand plakken → Run. Veilig om vaker uit te voeren.
-- Alles in één transactie: lukt één stap niet, dan verandert er niets.
--
-- Waarom: recepten werden wel gelezen maar niet opgeslagen (13 en 19 november: 0 van 12 opgeslagen), en die koks
-- kwamen niet terug. Nu bewaart Savour alles wat gelezen is meteen als concept; de kok keurt het goed wanneer het
-- hem uitkomt. Bestaande recepten veranderen niet (status leeg = goedgekeurd). RLS verandert niet.

begin;

-- 1) Status van een recept: leeg = goedgekeurd, 'concept' = gelezen door de lezer of de AI, nog niet nagekeken.
alter table public.recipes add column if not exists status text;
alter table public.recipes drop constraint if exists recipes_status_check;
alter table public.recipes add constraint recipes_status_check check (status is null or status = 'concept');

-- Een concept is altijd van de kok zelf, nooit een recept van een keukenteam.
alter table public.recipes drop constraint if exists recipes_concept_not_team;
alter table public.recipes add constraint recipes_concept_not_team check (status is null or team_id is null);

create index if not exists recipes_concepts_idx on public.recipes (user_id, created_at) where status = 'concept';

-- Een concept telt mee voor de grens van 100 recepten: de trigger savour_check_recipe_limit telt alle rijen,
-- dus dat gebeurt vanzelf. Een AI-lezing telt altijd als AI-import, ook als het recept concept blijft of later
-- wordt verwijderd (api/ai-import.js telt vooraf).

-- 2) Een openbare link geeft nooit een concept.
create or replace function public.get_public_recipe_by_slug(_slug text)
returns jsonb
language sql
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'id', r.id,
    'title', r.title,
    'description', r.description,
    'yield_text', r.yield_text,
    'ingredients', r.ingredients,
    'steps', r.steps,
    'photo_url', r.photo_url,
    'slug', s.slug,
    'expires_at', s.expires_at
  )
  from public.public_recipe_shares s
  join public.recipes r on r.id = s.recipe_id
  where s.slug = _slug
    and s.enabled = true
    and (s.expires_at is null or s.expires_at > now())
    and r.status is null
  limit 1;
$$;

-- 3) AI-resultaten en geïmporteerde bestanden kennen de stand 'concept'.
alter table public.ai_import_results drop constraint if exists ai_import_results_handled_check;
alter table public.ai_import_results add constraint ai_import_results_handled_check
  check (handled = any (array['opgeslagen', 'al-opgeslagen', 'weggegooid', 'concept']));

alter table public.import_uploads drop constraint if exists import_uploads_status_check;
alter table public.import_uploads add constraint import_uploads_status_check
  check (status = any (array['bezig', 'gelezen', 'concept', 'opgeslagen', 'mislukt']));

create or replace function public.savour_mark_ai_results(_ids uuid[], _how text)
returns integer
language sql
security definer
set search_path = public
as $$
  with done as (
    update public.ai_import_results
    set handled_at = now(), handled = _how
    where id = any(_ids) and user_id = auth.uid() and handled_at is null
      and _how in ('opgeslagen', 'al-opgeslagen', 'weggegooid', 'concept')
    returning 1
  )
  select count(*)::integer from done;
$$;
revoke all on function public.savour_mark_ai_results(uuid[], text) from public, anon;
grant execute on function public.savour_mark_ai_results(uuid[], text) to authenticated;

-- 4) Taal van de gebruiker (nl, en, de, es, fr), zodat de herinneringsmail in die taal gaat. De app vult dit in.
alter table public.profiles add column if not exists language text;
alter table public.profiles drop constraint if exists profiles_language_check;
alter table public.profiles add constraint profiles_language_check
  check (language is null or language = any (array['nl', 'en', 'de', 'es', 'fr']));

-- 5) Verstuurde herinneringsmails: zo krijgt niemand twee keer dezelfde mail.
--    kind 'concept' = recepten in concept (één per reeks: alleen opnieuw voor concepten van na de vorige mail);
--    kind 'eerste-recepten' = na 1 dag nog 0 recepten (één keer). Alleen de server leest en schrijft hier.
create table if not exists public.reminder_mails (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('concept', 'eerste-recepten')),
  recipes integer,
  test boolean not null default false,
  sent_at timestamptz not null default now()
);
create index if not exists reminder_mails_user_idx on public.reminder_mails (user_id, kind, sent_at desc);
alter table public.reminder_mails enable row level security;
revoke all on public.reminder_mails from anon, authenticated;

commit;
