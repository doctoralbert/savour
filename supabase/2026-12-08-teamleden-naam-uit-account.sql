-- Ledenlijst van een keukenteam: naam en e-mailadres ook als het profiel (nog) leeg is.
-- Een medewerker die de eigenaar net aanmaakte en die nog nooit inlogde, stond als "Teamlid" zonder adres in de lijst;
-- dan kon de eigenaar bij "Gegevens wijzigen" niets met het adres. Nu valt de lijst terug op het account zelf
-- (auth.users). Het adres ziet alleen de eigenaar van het keukenteam, zoals voorheen.
-- Eenmalig draaien in de SQL Editor van Supabase.

create or replace function public.get_my_shared_map_members()
returns table(shared_map_id uuid, user_id uuid, role text, name text, email text)
language sql
stable
security definer
set search_path to 'public'
as $$
  select mm.shared_map_id, mm.user_id, mm.role,
         coalesce(nullif(trim(p.name), ''), nullif(trim(u.raw_user_meta_data ->> 'name'), ''), 'Teamlid') as name,
         case when sm.owner_id = auth.uid() then coalesce(nullif(p.email, ''), u.email) else null end as email
  from public.shared_map_members mm
  join public.shared_maps sm on sm.id = mm.shared_map_id
  left join public.profiles p on p.id = mm.user_id
  left join auth.users u on u.id = mm.user_id
  where sm.owner_id = auth.uid()
     or exists (select 1 from public.shared_map_members me where me.shared_map_id = sm.id and me.user_id = auth.uid());
$$;
