-- Betaling mislukt: 3 dagen om te betalen, daarna staat Savour Pro op pauze tot de betaling rond is.
-- Stripe zet een abonnement op past_due als een verlenging niet lukt. Tot nu toe telde past_due gewoon als Pro,
-- zolang Stripe het opnieuw probeerde. Nu:
-- - de webhook (api/stripe-webhook.js) bewaart wanneer de openstaande factuur begon (payment_due_since) en de
--   betaallink van Stripe (invoice_url);
-- - de app toont bovenaan een melding die blijft staan, met een knop naar de factuur (renderPaymentDueBanner);
-- - na 3 dagen telt past_due niet meer als Pro (savour_sub_running). Betaalt de klant, dan zet Stripe het
--   abonnement op active en is Pro meteen terug. Recepten blijven altijd bewaard.
-- Ook medewerkers en werkvloer van een eigenaar met een gepauzeerd abonnement volgen die pauze.
-- Draai dit vóór de nieuwe code live gaat; zonder deze SQL werkt alles zoals eerst.

alter table public.subscriptions add column if not exists payment_due_since timestamptz;
alter table public.subscriptions add column if not exists invoice_url text;

-- Loopt dit abonnement (Pro)? Eén plek voor de regel, zodat app en database hetzelfde rekenen.
create or replace function public.savour_sub_running(s public.subscriptions)
returns boolean
language sql
stable
set search_path to 'public'
as $function$
  select s.user_id is not null
    and (s.current_period_end is null or s.current_period_end > now())
    and (
      s.status in ('active', 'trialing')
      or (s.status = 'past_due'
          and (s.payment_due_since is null or s.payment_due_since > now() - interval '3 days'))
    );
$function$;

create or replace function public.savour_paid_pro(_user uuid)
returns boolean
language sql
stable security definer
set search_path to 'public'
as $function$
  select exists (
      select 1 from public.subscriptions s
      where s.user_id = _user and public.savour_sub_running(s)
    )
    or exists (
      select 1 from public.organizations o
      where public.savour_org_active(o)
        and (o.owner_id = _user
             or exists (select 1 from public.organization_members m join auth.users u on lower(u.email) = lower(m.email)
                        where m.organization_id = o.id and u.id = _user))
    )
    -- Medewerker van een eigenaar die betaalt (eigen abonnement of organisatie van die eigenaar).
    or exists (
      select 1 from auth.users u
      where u.id = _user
        and coalesce(u.raw_app_meta_data ->> 'created_by', '') <> ''
        and (
          exists (
            select 1 from public.subscriptions s
            where s.user_id::text = u.raw_app_meta_data ->> 'created_by'
              and public.savour_sub_running(s)
          )
          or exists (
            select 1 from public.organizations o
            where o.owner_id::text = u.raw_app_meta_data ->> 'created_by'
              and public.savour_org_active(o)
          )
        )
    )
    -- Werkvloer-lid van een keukenteam waarvan de eigenaar betaalt.
    or exists (
      select 1 from public.shared_map_members x
      join public.shared_maps sm on sm.id = x.shared_map_id
      where x.user_id = _user
        and x.werkvloer
        and (
          exists (
            select 1 from public.subscriptions s
            where s.user_id = sm.owner_id
              and public.savour_sub_running(s)
          )
          or exists (
            select 1 from public.organizations o
            where o.owner_id = sm.owner_id
              and public.savour_org_active(o)
          )
        )
    );
$function$;

-- Zelfde als 2026-12-08-plekken-uit-database.sql, met savour_sub_running en de velden voor de melding
-- (payment_due_since, pay_before, invoice_url, paused).
create or replace function public.savour_my_plan()
returns jsonb
language plpgsql
stable security definer
set search_path to 'public'
as $function$
declare
  me uuid := auth.uid();
  my_email text;
  created timestamptz;
  s public.subscriptions;
  own_org public.organizations;
  member_org public.organizations;
  sub_running boolean;
  trial_only boolean;
  due boolean;
begin
  if me is null then return null; end if;
  select email, created_at into my_email, created from auth.users where id = me;
  select * into s from public.subscriptions where user_id = me;
  sub_running := public.savour_sub_running(s);
  due := s.user_id is not null and s.status = 'past_due' and s.payment_due_since is not null;
  select * into own_org from public.organizations where owner_id = me;
  select o.* into member_org from public.organizations o
    join public.organization_members m on m.organization_id = o.id
    where lower(m.email) = lower(my_email) and public.savour_org_active(o)
    limit 1;
  trial_only := public.savour_ai_trial_only(me);
  return jsonb_build_object(
    'pro', public.savour_is_pro(me),
    'unlimited', public.savour_paid_pro(me),
    'source', case
      when sub_running and s.plan = 'gift' then 'gift'
      when sub_running then 'subscription'
      when own_org.id is not null and public.savour_org_active(own_org) then 'team_owner'
      when member_org.id is not null then 'team_member'
      when created > now() - interval '7 days' then 'trial'
      else 'free' end,
    'plan', s.plan,
    'status', s.status,
    'period_end', s.current_period_end,
    'cancel_at_period_end', coalesce(s.cancel_at_period_end, false),
    'has_customer', s.stripe_customer_id is not null,
    'payment_due_since', case when due then s.payment_due_since end,
    'pay_before', case when due then s.payment_due_since + interval '3 days' end,
    'invoice_url', case when due then s.invoice_url end,
    'paused', due and not sub_running,
    'trial_end', created + interval '7 days',
    'recipes', (select count(*) from public.recipes where user_id = me and team_id is null),
    'recipe_limit', 100,
    'ai_limit', case when trial_only then 15 else public.savour_ai_monthly_limit(me, 150) end,
    'used', case
      when trial_only then coalesce((select sum(count) from public.ai_usage where user_id = me), 0)
      else coalesce((select count from public.ai_usage
                     where user_id = me and month = to_char(now() at time zone 'Europe/Amsterdam', 'YYYY-MM')), 0) end,
    'team', case
      when own_org.id is not null then jsonb_build_object(
        'id', own_org.id, 'name', own_org.name, 'seats', own_org.seats, 'plan', own_org.plan,
        'active', public.savour_org_active(own_org), 'owner', true, 'team_id', own_org.shared_map_id,
        'period_end', own_org.current_period_end, 'cancel_at_period_end', own_org.cancel_at_period_end,
        'seats_used', public.savour_org_seats_used(own_org.id),
        'members', coalesce((select jsonb_agg(m.email order by m.added_at) from public.organization_members m
                             where m.organization_id = own_org.id), '[]'::jsonb))
      when member_org.id is not null then jsonb_build_object(
        'id', member_org.id, 'name', member_org.name, 'owner', false, 'active', true,
        'team_id', member_org.shared_map_id)
      else null end
  );
end;
$function$;

-- Eenmalig: de verlenging van 9 december die al openstond toen dit erin kwam. Latere mislukte betalingen vult
-- de webhook zelf in.
update public.subscriptions
set payment_due_since = '2026-12-09 17:52:06+00',
    invoice_url = 'https://invoice.stripe.com/i/acct_1USwFF2HVpd6qtqk/live_YWNjdF8xVVN3RkYySFZwZDZxdHFrLF9WbU5vSkhlbEFoSEFtcU9qSVpMYUtTTDVXR2dac054LDE4NzQzMjcyMQ02003jHRHfqV?s=db'
where stripe_subscription_id = 'sub_1UZwjl2HVpd6qtqksFGuOxRR'
  and status = 'past_due'
  and payment_due_since is null;
