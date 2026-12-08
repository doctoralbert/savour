-- Teaminstellingen weer leesbaar (2026-12-07).
-- 2026-10-27-uitnodigen-alleen-eigenaar.sql gaf ingelogde gebruikers leesrecht op een vaste lijst kolommen van
-- shared_maps. De kolom settings (2026-12-05-werkvloer.sql: categorieën, MEP-lijsten, batchknoppen) kwam later en
-- stond niet in die lijst. Gevolg: de app las de teaminstellingen altijd als leeg, en elke bewaarde instelling
-- overschreef de andere (setTeamSetting voegt één sleutel toe aan wat hij gelezen heeft).
-- Wie een keukenteam mag zien (RLS op shared_maps, ongewijzigd), mag nu ook de instellingen lezen.
-- print_logo en public_key blijven onleesbaar, zoals bedoeld.

grant select (settings) on public.shared_maps to authenticated;
