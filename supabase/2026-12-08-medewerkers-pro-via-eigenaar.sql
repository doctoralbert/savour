-- Medewerkers die de eigenaar van een keukenteam zelf aanmaakte (api/team-invite.js, app_metadata.created_by)
-- zijn Pro zolang die eigenaar betaalt: een eigen abonnement (ook cadeau) of een lopende organisatie. Daar is
-- voor betaald; zonder dit werden ze na de proefweek van 7 dagen "Gratis".
-- Een account dat iemand zelf al had, heeft geen created_by en verandert niet.
-- Beheer → Accounts toont ze bij hun keukenteam als "Pro · via keukenteam" (api/admin.js staffInfo).
-- Eenmalig draaien in de SQL Editor van Supabase.

create or replace function public.savour_paid_pro(_user uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
  select exists (
      select 1 from public.subscriptions s
      where s.user_id = _user
        and s.status in ('active', 'trialing', 'past_due')
        and (s.current_period_end is null or s.current_period_end > now())
    )
    or exists (
      select 1 from public.organizations o
      where public.savour_org_active(o)
        and (o.owner_id = _user
             or exists (select 1 from public.organization_members m join auth.users u on lower(u.email) = lower(m.email)
                        where m.organization_id = o.id and u.id = _user))
    )
    -- Nieuw: medewerker van een eigenaar die betaalt (eigen abonnement of organisatie van die eigenaar).
    or exists (
      select 1 from auth.users u
      where u.id = _user
        and coalesce(u.raw_app_meta_data ->> 'created_by', '') <> ''
        and (
          exists (
            select 1 from public.subscriptions s
            where s.user_id::text = u.raw_app_meta_data ->> 'created_by'
              and s.status in ('active', 'trialing', 'past_due')
              and (s.current_period_end is null or s.current_period_end > now())
          )
          or exists (
            select 1 from public.organizations o
            where o.owner_id::text = u.raw_app_meta_data ->> 'created_by'
              and public.savour_org_active(o)
          )
        )
    );
$$;
