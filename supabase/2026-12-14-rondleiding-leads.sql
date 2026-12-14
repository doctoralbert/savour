-- Rondleiding: de naam van de zaak als lead (2026-12-14)
-- Wie op /rondleiding (of /en/tour, /de/rundgang, /es/recorrido, /fr/visite) de naam van zijn zaak invult, komt hier
-- terecht. Alleen de naam en de taal, geen e-mail of andere gegevens. Dezelfde naam (hoofdletters en spaties maken
-- niet uit) telt op in `opens`. Bekijken: Beheer → Groei → Rondleiding (api/admin.js met de service-sleutel).
-- Bezoekers kunnen niets lezen: geen policies, alleen de functie hieronder mag schrijven.

create table if not exists public.tour_leads (
  id bigint generated always as identity primary key,
  name text not null,
  name_key text not null unique,
  lang text,
  opens integer not null default 1,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now()
);

alter table public.tour_leads enable row level security;

create or replace function public.savour_tour_lead(p_name text, p_lang text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text := left(regexp_replace(btrim(coalesce(p_name, '')), '\s+', ' ', 'g'), 60);
  v_lang text := case when p_lang in ('nl', 'en', 'de', 'es', 'fr') then p_lang else null end;
begin
  if length(v_name) < 2 then
    return;
  end if;
  insert into public.tour_leads (name, name_key, lang)
  values (v_name, lower(v_name), v_lang)
  on conflict (name_key) do update
    set opens = public.tour_leads.opens + 1,
        last_seen = now(),
        lang = coalesce(excluded.lang, public.tour_leads.lang);
end;
$$;

revoke all on function public.savour_tour_lead(text, text) from public;
grant execute on function public.savour_tour_lead(text, text) to anon, authenticated;
