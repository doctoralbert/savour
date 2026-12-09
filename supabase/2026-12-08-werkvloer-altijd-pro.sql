-- Werkvloer-accounts hebben altijd Savour Pro zolang de zaak betaalt.
-- Tot nu toe kreeg alleen een account dat de eigenaar zelf aanmaakte Pro (created_by). Een bestaand account dat
-- de eigenaar als werkvloer aan zijn keukenteam toevoegde, kreeg dan toch Pro-meldingen.
-- Nieuw: lid met werkvloer = true van een keukenteam waarvan de eigenaar betaalt (eigen abonnement of organisatie).
-- Wat werkvloer mag, blijft zoals het was (alleen bekijken en afvinken); dit gaat alleen over de status Pro.

create or replace function public.savour_paid_pro(_user uuid)
returns boolean
language sql
stable security definer
set search_path to 'public'
as $function$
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
    -- Medewerker van een eigenaar die betaalt (eigen abonnement of organisatie van die eigenaar).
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
    )
    -- Nieuw: werkvloer-lid van een keukenteam waarvan de eigenaar betaalt.
    or exists (
      select 1 from public.shared_map_members x
      join public.shared_maps sm on sm.id = x.shared_map_id
      where x.user_id = _user
        and x.werkvloer
        and (
          exists (
            select 1 from public.subscriptions s
            where s.user_id = sm.owner_id
              and s.status in ('active', 'trialing', 'past_due')
              and (s.current_period_end is null or s.current_period_end > now())
          )
          or exists (
            select 1 from public.organizations o
            where o.owner_id = sm.owner_id
              and public.savour_org_active(o)
          )
        )
    );
$function$;
