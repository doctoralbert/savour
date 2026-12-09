-- Werkvloer-accounts tellen mee als plek van Savour Zakelijk (5, 10 of 25 mensen met Pro, de eigenaar telt mee).
-- Ze hebben altijd Pro via de zaak (2026-12-08-werkvloer-altijd-pro.sql); hier wordt geregeld dat ze ook een plek
-- innemen. Pro geven aan iemand anders en iemand nieuw op werkvloer zetten kan alleen als er nog een plek vrij is.
-- Wie al op de werkvloer staat, blijft gewoon werken (ook als het team daardoor vol of te vol is).
-- Na 2026-12-08-werkvloer-alleen-zakelijk-jaar.sql draaien.

-- Hoeveel plekken bezet zijn: de eigenaar, de mensen met Pro (organization_members) en de werkvloer-leden van de
-- keukenteams van de eigenaar die niet al met hun e-mailadres meetellen.
create or replace function public.savour_org_seats_used(_org uuid)
returns integer
language sql
stable
security definer
set search_path to 'public'
as $$
  select 1
    + (select count(*) from public.organization_members m where m.organization_id = o.id)::int
    + (select count(distinct x.user_id)
         from public.shared_map_members x
         join public.shared_maps sm on sm.id = x.shared_map_id
         join auth.users u on u.id = x.user_id
        where sm.owner_id = o.owner_id
          and x.werkvloer
          and x.user_id <> o.owner_id
          and not exists (select 1 from public.organization_members m
                           where m.organization_id = o.id and lower(m.email) = lower(u.email)))::int
  from public.organizations o
  where o.id = _org;
$$;

-- Pro geven aan iemand in het team: werkvloer-leden tellen nu mee.
create or replace function public.savour_team_add_member(_email text)
returns void
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  org public.organizations;
  clean text := lower(trim(_email));
begin
  select * into org from public.organizations where owner_id = auth.uid();
  if org.id is null then raise exception 'savour_no_team'; end if;
  if clean !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'savour_bad_email'; end if;
  if clean = lower(auth.jwt() ->> 'email') then return; end if;
  if public.savour_org_seats_used(org.id) >= org.seats then
    raise exception 'savour_team_full';
  end if;
  insert into public.organization_members (organization_id, email) values (org.id, clean)
  on conflict do nothing;
end;
$function$;

-- Iemand nieuw op werkvloer zetten: jaarabonnement Zakelijk nodig (zoals al gold) én een vrije plek.
create or replace function public.savour_werkvloer_needs_business_year()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  _owner uuid;
  org public.organizations;
begin
  if new.werkvloer is true and (tg_op = 'INSERT' or old.werkvloer is distinct from true) then
    select owner_id into _owner from public.shared_maps where id = new.shared_map_id;
    if not public.savour_owner_has_business_year(_owner) then
      raise exception 'Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk 5, 10 of 25.'
        using errcode = 'P0001';
    end if;
    select * into org from public.organizations o
     where o.owner_id = _owner and o.plan like '%\_year' and public.savour_org_active(o)
     order by o.seats desc limit 1;
    -- Heeft deze persoon al een plek via zijn e-mailadres, dan neemt hij geen extra plek in.
    if org.id is not null
       and not exists (select 1 from public.organization_members m join auth.users u on lower(u.email) = lower(m.email)
                        where m.organization_id = org.id and u.id = new.user_id)
       and public.savour_org_seats_used(org.id) >= org.seats then
      raise exception 'savour_team_full: alle Pro-plekken van Savour Zakelijk zijn bezet.'
        using errcode = 'P0001';
    end if;
  end if;
  return new;
end;
$$;

revoke all on function public.savour_org_seats_used(uuid) from public, anon;
grant execute on function public.savour_org_seats_used(uuid) to service_role;
