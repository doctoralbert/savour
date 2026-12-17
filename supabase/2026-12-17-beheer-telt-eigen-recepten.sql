-- Beheer: het aantal recepten per account telt alleen de eigen recepten (2026-12-17).
-- Een eigen recept in het keukenteam zetten maakt een gekoppeld teamrecept met dezelfde user_id
-- (2026-12-14-keukenteam-gekoppeld.sql). savour_admin_user_stats telde die teamkopieën mee, waardoor een
-- account met 328 recepten in een eigen team 656 liet zien. De grens van 100 (savour_check_recipe_limit) en
-- savour_my_plan telden al alleen team_id is null; nu doet het beheer dat ook. Teamrecepten staan per team
-- onder Beheer → Keukenteams.

create or replace function public.savour_admin_user_stats()
returns table(user_id uuid, recipes bigint, ai_this_month integer)
language sql
stable security definer
set search_path to 'public'
as $function$
  select u.id,
         (select count(*) from public.recipes r where r.user_id = u.id and r.team_id is null),
         coalesce((select a.count from public.ai_usage a
                   where a.user_id = u.id and a.month = to_char(now() at time zone 'Europe/Amsterdam', 'YYYY-MM')), 0)
  from auth.users u;
$function$;
