-- À la carte kaart met koppen (20 december 2026).
-- Een gerecht op een kaart staat onder een kop (Voorgerechten, Hoofdgerechten, ...). Leeg = zonder kop.
-- Verandert niets aan bestaande menu's. Draaien in Supabase → SQL Editor; mag vaker.
alter table public.cost_menu_items
  add column if not exists section text not null default ''
  check (length(section) <= 80);
notify pgrst, 'reload schema';
