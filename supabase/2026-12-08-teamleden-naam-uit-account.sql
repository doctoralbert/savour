-- Ledenlijst van een keukenteam: naam en e-mailadres ook als het profiel (nog) leeg is, plus de inlognaam.
-- Een medewerker die de eigenaar net aanmaakte en die nog nooit inlogde, stond als "Teamlid" zonder adres in de lijst;
-- dan kon de eigenaar bij "Gegevens wijzigen" niets met het adres. Nu valt de lijst terug op het account zelf
-- (auth.users). Adres en inlognaam ziet alleen de eigenaar van het keukenteam, zoals voorheen.
--
-- Inloggen met inlognaam én e-mailadres: krijgt een medewerker met een inlognaam later een eigen adres, dan wordt dat
-- adres het account (ook voor "Wachtwoord vergeten") en blijft de inlognaam bewaard in app_metadata.login_name.
-- savour_login_name_email zoekt bij een inlognaam het adres op; alleen de server mag die aanroepen (api/team-invite.js,
-- action "inlognaam", en die geeft het adres pas terug als het wachtwoord klopt).
-- Eenmalig draaien in de SQL Editor van Supabase.

drop function if exists public.get_my_shared_map_members();

create function public.get_my_shared_map_members()
returns table(shared_map_id uuid, user_id uuid, role text, name text, email text, login_name text)
language sql
stable
security definer
set search_path to 'public'
as $$
  select mm.shared_map_id, mm.user_id, mm.role,
         coalesce(nullif(trim(p.name), ''), nullif(trim(u.raw_user_meta_data ->> 'name'), ''), 'Teamlid') as name,
         case when sm.owner_id = auth.uid() then coalesce(nullif(p.email, ''), u.email) else null end as email,
         case when sm.owner_id = auth.uid() then nullif(u.raw_app_meta_data ->> 'login_name', '') else null end as login_name
  from public.shared_map_members mm
  join public.shared_maps sm on sm.id = mm.shared_map_id
  left join public.profiles p on p.id = mm.user_id
  left join auth.users u on u.id = mm.user_id
  where sm.owner_id = auth.uid()
     or exists (select 1 from public.shared_map_members me where me.shared_map_id = sm.id and me.user_id = auth.uid());
$$;

grant execute on function public.get_my_shared_map_members() to authenticated;

create or replace function public.savour_login_name_email(_login text)
returns text
language sql
stable
security definer
set search_path to 'public'
as $$
  select u.email from auth.users u
  where lower(u.raw_app_meta_data ->> 'login_name') = lower(trim(_login))
  limit 1;
$$;

revoke all on function public.savour_login_name_email(text) from public, anon, authenticated;
grant execute on function public.savour_login_name_email(text) to service_role;
