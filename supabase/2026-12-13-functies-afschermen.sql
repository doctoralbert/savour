-- Controle 2026-12-10, K1 en K2.
-- K1: drie hulpfuncties gaven met een bekend id informatie over anderen (proefweek, jaarplan Zakelijk, gebruikte plekken).
-- De app roept ze niet zelf aan; alleen andere SECURITY DEFINER-functies (eigenaar postgres) en de server (service-rol)
-- gebruiken ze. Daarom: niet meer aan te roepen door bezoekers en gewone accounts.
revoke execute on function public.savour_ai_trial_only(uuid) from public, anon, authenticated;
revoke execute on function public.savour_org_seats_used(uuid) from public, anon, authenticated;
revoke execute on function public.savour_owner_has_business_year(uuid) from public, anon, authenticated;
grant execute on function public.savour_ai_trial_only(uuid) to service_role;
grant execute on function public.savour_org_seats_used(uuid) to service_role;
grant execute on function public.savour_owner_has_business_year(uuid) to service_role;

-- K2: vaste search_path, zodat de functie nooit een tabel uit een ander schema pakt.
do $$
declare f record;
begin
  for f in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
           where n.nspname = 'public' and p.proname in ('savour_valid_batches', 'savour_werkvloer_viewer')
  loop
    execute format('alter function %s set search_path = public', f.sig);
  end loop;
end $$;
