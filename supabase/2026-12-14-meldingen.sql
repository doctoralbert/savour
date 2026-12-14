-- Pop-upmeldingen voor de beheerder (2026-12-14): nieuwe mail, nieuwe gebruiker, nieuwe betalende gebruiker.
-- Zie api/_lib/push.js. Mail en betalingen meldt de server zelf; een nieuw account meldt de database via pg_net
-- (een seintje naar /api/admin?taak=melding met het geheim uit admin_settings 'push_hook_secret').

create table if not exists public.admin_push_subs (
  id bigserial primary key,
  endpoint text unique not null,
  sub jsonb not null,
  device text,
  created_at timestamptz default now()
);
alter table public.admin_push_subs enable row level security;

create extension if not exists pg_net with schema extensions;

insert into public.admin_settings (key, value)
select 'push_hook_secret', encode(extensions.gen_random_bytes(24), 'hex')
where not exists (select 1 from public.admin_settings where key = 'push_hook_secret');

create or replace function public.savour_new_user_push() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
declare secret text;
begin
  select value into secret from public.admin_settings where key = 'push_hook_secret';
  if secret is null or coalesce(new.email, '') ilike '%@medewerker.savour.page' then return new; end if;
  perform net.http_post(
    url := 'https://savour.page/api/admin?taak=melding',
    body := jsonb_build_object('soort', 'gebruiker', 'email', new.email,
      'name', coalesce(new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'full_name', '')),
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-savour-hook', secret)
  );
  return new;
exception when others then
  return new; -- een melding mag een aanmelding nooit tegenhouden
end $$;

drop trigger if exists savour_new_user_push on auth.users;
create trigger savour_new_user_push after insert on auth.users
  for each row execute function public.savour_new_user_push();
