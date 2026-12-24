-- Handtekening per verzonden mail (24 december 2026). Verzonden toonde altijd de handtekening van nu, ook bij een mail
-- die zonder handtekening was verstuurd. Nu bewaart Savour per mail wat er echt onder stond.
-- null = van voor deze datum, onbekend; lege tekst en afbeelding = zonder handtekening verstuurd.
alter table public.admin_mails add column if not exists signature jsonb;
