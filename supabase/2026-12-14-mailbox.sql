-- Beheer → Berichten als mailbox (2026-12-14): verzonden mails en concepten, prullenbak, handtekening, en acties
-- die je afvinkt (blijven weg, ook bij twee keer snel klikken). Alleen de server (service-sleutel) leest en schrijft.

-- Afgevinkte acties op het overzicht: één rij per actie, zodat gelijktijdig afvinken niets overschrijft.
create table if not exists public.admin_actions_done (
  key text primary key,
  done_at timestamptz not null default now()
);
alter table public.admin_actions_done enable row level security;

-- Wat al in admin_settings 'acties_afgevinkt' stond, overnemen.
insert into public.admin_actions_done (key)
select jsonb_array_elements_text(value::jsonb)
from public.admin_settings
where key = 'acties_afgevinkt' and value ~ '^\s*\['
on conflict do nothing;

-- Mails vanuit het beheer: verstuurd, concept of mislukt. Bij een antwoord: op welk bericht (contact_messages).
create table if not exists public.admin_mails (
  id bigint generated always as identity primary key,
  status text not null default 'concept' check (status in ('concept', 'verzonden', 'mislukt')),
  to_addr text not null default '',
  cc text not null default '',
  bcc text not null default '',
  subject text not null default '',
  body text not null default '',
  reply_to_message bigint references public.contact_messages (id) on delete set null,
  attachments jsonb not null default '[]'::jsonb,
  resend_id text,
  error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  sent_at timestamptz,
  deleted_at timestamptz
);
alter table public.admin_mails enable row level security;
create index if not exists admin_mails_status on public.admin_mails (status, sent_at desc);

-- Prullenbak voor binnengekomen berichten: eerst weg uit de inbox, pas daarna definitief.
alter table public.contact_messages add column if not exists deleted_at timestamptz;

-- Openbare map voor de afbeelding onder de handtekening (moet in elke mail te zien zijn).
insert into storage.buckets (id, name, public)
values ('mail-public', 'mail-public', true)
on conflict (id) do nothing;

-- Binnenkomende mail via Resend (api/_lib/mailbox.js → receiveInbound): de id van Resend (geen dubbele bij opnieuw
-- versturen van de webhook), de namen van bijlagen en aan welk adres de mail ging.
alter table public.contact_messages add column if not exists external_id text;
alter table public.contact_messages add column if not exists attachments jsonb not null default '[]'::jsonb;
alter table public.contact_messages add column if not exists to_addr text;
create unique index if not exists contact_messages_external_id on public.contact_messages (external_id) where external_id is not null;
alter table public.contact_messages drop constraint if exists contact_messages_kind_check;
alter table public.contact_messages add constraint contact_messages_kind_check check (kind in ('contact', 'bug', 'mail'));
