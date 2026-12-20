-- Foodcost: vast bedrag voor regels met alleen zout en peper zonder hoeveelheid (Foodcost → Instellingen).
-- Leeg (null) = niet gebruiken. Uitvoeren in Supabase → SQL Editor. Veilig om vaker uit te voeren.
alter table public.cost_settings
  add column if not exists seasoning_cost numeric(8, 4)
  check (seasoning_cost is null or (seasoning_cost >= 0 and seasoning_cost < 100));
notify pgrst, 'reload schema';
