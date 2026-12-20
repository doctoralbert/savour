-- Gedeelde inkoopprijzen eerst nakijken (2026-12-20)
--
-- Waarom: een keuken die zijn prijzen anoniem deelt (Foodcost → Instellingen) kan een tikfout hebben, of een prijs
-- per doos die als prijs per kilo is ingelezen. Zo'n prijs mag de Savour-indicatie van anderen niet scheef trekken.
-- Daarom telt een gedeelde prijs pas mee als de beheerder hem in /admin (Import & AI → Gedeelde prijzen) heeft
-- goedgekeurd. Verandert de prijs van die keuken later meer dan 25%, dan moet hij opnieuw worden nagekeken.
--
-- De beheerder ziet nooit wie: per keuken alleen een code van 6 tekens, per prijs een vingerafdruk (ref).
--
-- Uitvoeren: Supabase-dashboard → SQL Editor → dit hele bestand plakken → Run. Veilig om vaker uit te voeren.
-- Vereist: 2026-11-24-foodcost-indicatie.sql en 2026-12-20-richtprijzen.sql.

begin;

create table if not exists public.cost_shared_checks (
  user_id uuid not null references auth.users (id) on delete cascade,
  key text not null,
  unit text not null,
  per_unit numeric not null,
  status text not null check (status in ('goed', 'afgekeurd')),
  checked_at timestamptz not null default now(),
  primary key (user_id, key, unit)
);
alter table public.cost_shared_checks enable row level security;
-- Geen policies: alleen de server (service role) en de functies hieronder komen erbij.

-- Per keuken, ingrediënt en eenheid de gedeelde prijs (mediaan van die keuken, laatste 90 dagen, na korting).
create or replace function public.savour_cost_shared_values()
returns table (user_id uuid, key text, unit text, value numeric, newest date)
language sql stable security definer
set search_path = public
as $$
  with latest as (
    select distinct on (pr.product_id)
      pr.product_id, pr.user_id, pr.pack_qty, pr.pack_unit, pr.price, pr.valid_from,
      coalesce(s.discount_pct, 0) as discount_pct
    from public.cost_prices pr
    left join public.cost_suppliers s on s.id = pr.supplier_id
    where pr.valid_from >= current_date - 90 and pr.pack_qty > 0
    order by pr.product_id, pr.valid_from desc, pr.created_at desc
  )
  select l.user_id, lower(btrim(a.key)), l.pack_unit,
    (percentile_cont(0.5) within group (order by l.price * (1 - l.discount_pct / 100) / l.pack_qty))::numeric,
    max(l.valid_from)
  from latest l
  join public.cost_settings cs on cs.user_id = l.user_id and cs.share_prices
  join public.cost_products p on p.id = l.product_id
  cross join lateral unnest(p.aliases) as a(key)
  where length(btrim(a.key)) between 2 and 80
  group by 1, 2, 3;
$$;
revoke all on function public.savour_cost_shared_values() from public, anon, authenticated;

-- Voor /admin: alle gedeelde prijzen met de richtprijs ernaast en wat de beheerder ervan vond.
create or replace function public.savour_cost_shared_list()
returns table (ref text, kitchen text, key text, unit text, per_unit numeric, newest date, base numeric,
  status text, approved numeric)
language sql stable security definer
set search_path = public
as $$
  select md5(v.user_id::text || '|' || v.key || '|' || v.unit), substr(md5('keuken|' || v.user_id::text), 1, 6),
    v.key, v.unit, round(v.value, 6), v.newest, b.per_unit,
    case
      when c.status = 'afgekeurd' then 'afgekeurd'
      when c.status = 'goed' and abs(v.value / nullif(c.per_unit, 0) - 1) <= 0.25 then 'goed'
      when c.status = 'goed' then 'veranderd'
      else 'nieuw'
    end,
    c.per_unit
  from public.savour_cost_shared_values() v
  left join public.cost_base_prices b on b.key = v.key and b.unit = v.unit
  left join public.cost_shared_checks c on c.user_id = v.user_id and c.key = v.key and c.unit = v.unit
  order by v.key, v.unit;
$$;
revoke all on function public.savour_cost_shared_list() from public, anon, authenticated;
grant execute on function public.savour_cost_shared_list() to service_role;

-- Voor /admin: prijzen goedkeuren of afkeuren op hun ref. Geeft het aantal bijgewerkte prijzen.
create or replace function public.savour_cost_shared_check(_refs text[], _status text)
returns integer
language plpgsql security definer
set search_path = public
as $$
declare n integer;
begin
  if _status not in ('goed', 'afgekeurd') then raise exception 'onbekende status'; end if;
  insert into public.cost_shared_checks (user_id, key, unit, per_unit, status, checked_at)
  select v.user_id, v.key, v.unit, v.value, _status, now()
  from public.savour_cost_shared_values() v
  where md5(v.user_id::text || '|' || v.key || '|' || v.unit) = any (_refs)
  on conflict (user_id, key, unit) do update
    set per_unit = excluded.per_unit, status = excluded.status, checked_at = excluded.checked_at;
  get diagnostics n = row_count;
  return n;
end;
$$;
revoke all on function public.savour_cost_shared_check(text[], text) from public, anon, authenticated;
grant execute on function public.savour_cost_shared_check(text[], text) to service_role;

-- De indicatie: alleen goedgekeurde prijzen (binnen 25% van wat is goedgekeurd), minstens 5 keukens; anders de
-- Savour-richtprijs.
create or replace function public.savour_cost_indications()
returns table (key text, unit text, per_unit numeric, kitchens integer, newest date)
language sql stable security definer
set search_path = public
as $$
  with checked as (
    select v.*
    from public.savour_cost_shared_values() v
    join public.cost_shared_checks c on c.user_id = v.user_id and c.key = v.key and c.unit = v.unit
    where c.status = 'goed' and abs(v.value / nullif(c.per_unit, 0) - 1) <= 0.25
  ),
  shared as (
    select k.key, k.unit, round(percentile_cont(0.5) within group (order by k.value)::numeric, 6) as per_unit,
      count(*)::integer as kitchens, max(k.newest) as newest
    from checked k
    group by k.key, k.unit
    having count(*) >= 5
  ),
  alles as (
    select * from shared
    union all
    select b.key, b.unit, b.per_unit, 0, b.updated_on
    from public.cost_base_prices b
    where not exists (select 1 from shared s where s.key = b.key and s.unit = b.unit)
  )
  select alles.key, alles.unit, alles.per_unit, alles.kitchens, alles.newest
  from alles
  where public.savour_i_am_pro()
  order by alles.key, alles.unit;
$$;
revoke all on function public.savour_cost_indications() from public, anon;
grant execute on function public.savour_cost_indications() to authenticated;

commit;
notify pgrst, 'reload schema';

-- Controle: moet true, true geven.
select has_function_privilege('service_role', 'public.savour_cost_shared_list()', 'execute') as lijst,
  has_function_privilege('authenticated', 'public.savour_cost_indications()', 'execute') as indicatie;
