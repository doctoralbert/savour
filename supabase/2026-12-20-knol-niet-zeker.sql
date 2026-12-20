-- "Knol" is geen zeker ingrediënt (2026-12-20)
--
-- Waarom: "knol" stond in de Savour-lijst als goedgekeurd ingrediënt zonder allergenen. In een keuken is "knol"
-- meestal knolselderij (selderij!), maar het kan ook koolraap of knolraap zijn. Met de oude regel zei Savour bij
-- "knol gestoofd" dat er geen selderij in zat. Nu is "knol" onbekend: Savour zet een vraagteken en de kok kiest
-- zelf wat het is (in een menu: Allergenen → klik op de naam), en dat onthoudt Savour voor al zijn recepten.
--
-- Uitvoeren: Supabase-dashboard → SQL Editor → plakken → Run. Veilig om vaker uit te voeren.

update public.ingredient_list
set status = 'rejected', reviewed_at = now()
where lang = 'nl' and key = 'knol' and status = 'approved';

-- Controle: moet 'rejected' geven.
select key, status from public.ingredient_list where lang = 'nl' and key = 'knol';
