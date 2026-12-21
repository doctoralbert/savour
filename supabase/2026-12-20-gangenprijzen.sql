-- Gangenmenu: een prijs voor 3 t/m 7 gangen (20 december 2026).
-- Per aantal gangen de prijs zonder btw en welke gerechten meedoen: {"3": {"price": 45.41, "items": ["…"]}}.
-- Verandert niets aan bestaande menu's. Draaien in Supabase → SQL Editor; mag vaker.
alter table public.cost_menus
  add column if not exists course_prices jsonb not null default '{}'::jsonb
  check (jsonb_typeof(course_prices) = 'object' and length(course_prices::text) <= 20000);
notify pgrst, 'reload schema';
