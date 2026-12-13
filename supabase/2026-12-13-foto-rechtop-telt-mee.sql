-- Controle 2026-12-10, B4: "foto rechtop zetten" (mode 'orient' in api/ai-import.js) kost OpenAI-geld.
-- Afspraak: wat OpenAI rekent telt altijd als AI-import. Daarnaast maximaal 10 keer per uur per account.
alter table public.ai_usage_log add column if not exists kind text not null default 'import';

-- Geeft het nieuwe aantal AI-imports terug, null als de maand- of proefgrens op is, of -1 als de uurgrens op is.
create or replace function public.savour_reserve_ai_orient(_user uuid, _limit integer default 150, _per_hour integer default 10)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  n integer;
begin
  perform pg_advisory_xact_lock(hashtext('savour_ai_use:' || _user::text));
  if (select count(*) from public.ai_usage_log
      where user_id = _user and kind = 'orient' and at > now() - interval '1 hour') >= _per_hour then
    return -1;
  end if;
  n := public.savour_reserve_ai_use(_user, _limit);
  if n is null then
    return null;
  end if;
  update public.ai_usage_log set kind = 'orient'
  where id = (select id from public.ai_usage_log where user_id = _user order by at desc, id desc limit 1);
  return n;
end;
$$;

revoke execute on function public.savour_reserve_ai_orient(uuid, integer, integer) from public, anon, authenticated;
grant execute on function public.savour_reserve_ai_orient(uuid, integer, integer) to service_role;
