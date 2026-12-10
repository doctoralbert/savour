-- Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk 5, 10 of 25 (in de code: organisatie, plan
-- team5_year / team10_year / team25_year). Iemand nieuw op "werkvloer" zetten kan alleen als de eigenaar van het
-- keukenteam zo'n lopend jaarabonnement heeft. Wie al op de werkvloer staat, blijft gewoon werken.
-- De server (api/team-invite.js, hasYearlyBusiness) en de app controleren hetzelfde; dit is de echte beveiliging.

create or replace function public.savour_owner_has_business_year(_owner uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
  select exists (
    select 1 from public.organizations o
    where o.owner_id = _owner
      and o.plan like '%\_year'
      and public.savour_org_active(o)
  );
$$;

create or replace function public.savour_werkvloer_needs_business_year()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  _owner uuid;
begin
  if new.werkvloer is true and (tg_op = 'INSERT' or old.werkvloer is distinct from true) then
    select owner_id into _owner from public.shared_maps where id = new.shared_map_id;
    if not public.savour_owner_has_business_year(_owner) then
      raise exception 'Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk 5, 10 of 25.'
        using errcode = 'P0001';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists savour_werkvloer_business_year on public.shared_map_members;
create trigger savour_werkvloer_business_year
  before insert or update of werkvloer on public.shared_map_members
  for each row execute function public.savour_werkvloer_needs_business_year();

revoke all on function public.savour_owner_has_business_year(uuid) from public, anon;
grant execute on function public.savour_owner_has_business_year(uuid) to service_role;
