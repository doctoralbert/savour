-- Persoonlijke melding: een bericht van Savour aan één gebruiker, als venster bij het openen van de app
-- (offerPersonalNotice in js/features/notifications.js). Verschijnt tot de gebruiker het venster sluit, daarna nooit meer.
-- De tekst staat in de taal van de gebruiker en wordt niet vertaald. Schrijven alleen vanuit het beheer (service role).
-- Veilig om opnieuw te draaien.
create table if not exists public.personal_notices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (length(title) between 1 and 120),
  body text not null check (length(body) between 1 and 2000),
  show_concepts boolean not null default false, -- knop "Recepten bekijken" naar de concepten
  created_at timestamptz not null default now(),
  seen_at timestamptz
);
create index if not exists personal_notices_open on public.personal_notices (user_id) where seen_at is null;
alter table public.personal_notices enable row level security;
revoke all on public.personal_notices from anon, authenticated;
grant select on public.personal_notices to authenticated;
drop policy if exists "eigen meldingen zien" on public.personal_notices;
create policy "eigen meldingen zien" on public.personal_notices for select to authenticated
  using (user_id = (select auth.uid()));

-- Venster gesloten: de melding is gezien. Alleen de eigen melding, en alleen dit veld.
create or replace function public.savour_notice_seen(_id uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.personal_notices set seen_at = now() where id = _id and user_id = auth.uid() and seen_at is null;
$$;
revoke all on function public.savour_notice_seen(uuid) from public, anon;
grant execute on function public.savour_notice_seen(uuid) to authenticated;
