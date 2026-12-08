-- Import service: meekijken vóór het vrijgeven (api/admin.js → intakeHelpers).
-- De beheerder (en eventueel een extra bestaand account) komt als editor in het keukenteam van de aanlevering,
-- zodat alles in de gewone app nagekeken en bewerkt kan worden. Bij vrijgeven gaan ze er automatisch weer uit.
-- Hier staat wie er meekijkt (user-id's), zodat Savour precies die weer weghaalt.
alter table public.recipe_intakes add column if not exists helpers jsonb not null default '[]'::jsonb;
