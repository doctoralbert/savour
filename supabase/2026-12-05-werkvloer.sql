-- Werkvloer, teaminstellingen en eigen batchknoppen (2026-12-05)
--
-- Waarom: een ijszaak of bakkerij wil dat medewerkers meteen alle recepten van de zaak zien, zonder per ongeluk
-- iets te kunnen veranderen. De eigenaar van een keukenteam kiest per lid:
--   werkvloer = true  → het lid ziet alleen de recepten van het keukenteam (Werkvloer-weergave: bekijken,
--                       omrekenen, printen en delen; niets bewerken);
--   werkvloer = false → het lid heeft daarnaast een eigen receptenbibliotheek, zoals in gewone Savour.
-- Daarnaast per keukenteam instellingen (MEP-lijsten aan/uit, eigen batchknoppen) en per account eigen batchknoppen
-- (Instellingen → Weergave, met Savour Pro).
--
-- Beveiliging: een werkvloer-lid is altijd 'viewer'; bewerken blijft via de bestaande regels (savour_team_can_edit)
-- alleen voor eigenaar en sous-chef. Alleen de eigenaar kan leden en teaminstellingen wijzigen (bestaande RLS op
-- shared_map_members en shared_maps). De trigger hieronder zorgt dat een werkvloer-lid nooit sous-chef wordt.
--
-- Uitvoeren: Supabase-dashboard → SQL Editor → dit hele bestand plakken → Run. Veilig om vaker uit te voeren.

begin;

alter table public.profiles add column if not exists batch_sizes jsonb;
alter table public.shared_maps add column if not exists settings jsonb not null default '{}'::jsonb;
alter table public.shared_map_members add column if not exists werkvloer boolean not null default false;

-- Batchknoppen: hooguit 8, elk een korte tekst ("2×", "4 kg").
create or replace function public.savour_valid_batches(_b jsonb)
returns boolean language sql immutable as $$
  select _b is null or (
    jsonb_typeof(_b) = 'array' and jsonb_array_length(_b) <= 8
    and not exists (select 1 from jsonb_array_elements(_b) e
                    where jsonb_typeof(e) <> 'string' or length(e #>> '{}') > 12)
  );
$$;

alter table public.profiles drop constraint if exists profiles_batch_sizes_check;
alter table public.profiles add constraint profiles_batch_sizes_check check (public.savour_valid_batches(batch_sizes));
alter table public.shared_maps drop constraint if exists shared_maps_settings_check;
alter table public.shared_maps add constraint shared_maps_settings_check
  check (jsonb_typeof(settings) = 'object' and public.savour_valid_batches(settings -> 'batches'));

-- Een werkvloer-lid is altijd 'viewer'.
create or replace function public.savour_werkvloer_viewer()
returns trigger language plpgsql as $$
begin
  if new.werkvloer and new.role <> 'owner' then new.role := 'viewer'; end if;
  if new.role = 'owner' then new.werkvloer := false; end if;
  return new;
end;
$$;

drop trigger if exists savour_werkvloer_viewer on public.shared_map_members;
create trigger savour_werkvloer_viewer before insert or update on public.shared_map_members
  for each row execute function public.savour_werkvloer_viewer();

commit;
