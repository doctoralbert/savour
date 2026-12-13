-- Gedeeld recept (/r/<slug>): wie het recept niet mag overnemen, kan de maker om toestemming vragen.
-- De maker ziet het verzoek bij het belletje en kiest Toestaan of Nee. Toestaan = Savour zet een eigen kopie
-- in de recepten van de vrager (de grens van 100 recepten zonder Pro geldt gewoon). Eén open verzoek per recept per persoon.
create table if not exists public.recipe_copy_requests (
  id uuid primary key default gen_random_uuid(),
  recipe_id uuid not null references public.recipes(id) on delete cascade,
  owner_id uuid not null,
  requester_id uuid not null,
  requester_name text,
  recipe_title text,
  status text not null default 'open' check (status in ('open', 'ok', 'nee')),
  copy_id uuid,
  created_at timestamptz not null default now(),
  answered_at timestamptz
);
create unique index if not exists recipe_copy_requests_open
  on public.recipe_copy_requests (recipe_id, requester_id) where status = 'open';
create index if not exists recipe_copy_requests_owner on public.recipe_copy_requests (owner_id, status);
alter table public.recipe_copy_requests enable row level security;
drop policy if exists "eigen verzoeken zien" on public.recipe_copy_requests;
create policy "eigen verzoeken zien" on public.recipe_copy_requests for select to authenticated
  using (owner_id = auth.uid() or requester_id = auth.uid());
-- Schrijven alleen via de functies hieronder.

create or replace function public.request_recipe_copy(_slug text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  rec record;
  who text;
begin
  if me is null then return 'login'; end if;
  select r.id, r.user_id, r.title into rec
  from public.public_recipe_shares s join public.recipes r on r.id = s.recipe_id
  where s.slug = _slug and s.enabled and (s.expires_at is null or s.expires_at > now()) and r.status is null
  limit 1;
  if rec.id is null then return 'niet_gevonden'; end if;
  if rec.user_id = me then return 'eigen'; end if;
  if exists (select 1 from public.recipe_copy_requests where recipe_id = rec.id and requester_id = me and status = 'open') then
    return 'al_gevraagd';
  end if;
  select coalesce(nullif(trim(p.name), ''), 'Een Savour-gebruiker') into who
  from public.profiles p where p.id = me;
  insert into public.recipe_copy_requests (recipe_id, owner_id, requester_id, requester_name, recipe_title)
  values (rec.id, rec.user_id, me, coalesce(who, 'Een Savour-gebruiker'), rec.title);
  return 'gevraagd';
end;
$$;

create or replace function public.answer_recipe_copy(_id uuid, _allow boolean)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  req public.recipe_copy_requests;
  new_id uuid;
begin
  select * into req from public.recipe_copy_requests where id = _id and owner_id = auth.uid() and status = 'open';
  if req.id is null then return 'niet_gevonden'; end if;
  if not _allow then
    update public.recipe_copy_requests set status = 'nee', answered_at = now() where id = _id;
    return 'nee';
  end if;
  begin
    insert into public.recipes (user_id, title, description, yield_text, ingredients, steps, notes, photo_url)
    select req.requester_id, r.title, r.description, r.yield_text, r.ingredients, r.steps, '', r.photo_url
    from public.recipes r where r.id = req.recipe_id
    returning id into new_id;
  exception when others then
    -- Bijvoorbeeld de grens van 100 recepten bij de vrager: verzoek blijft open.
    return 'kon_niet';
  end;
  update public.recipe_copy_requests set status = 'ok', answered_at = now(), copy_id = new_id where id = _id;
  return 'ok';
end;
$$;

revoke execute on function public.request_recipe_copy(text) from public, anon;
revoke execute on function public.answer_recipe_copy(uuid, boolean) from public, anon;
grant execute on function public.request_recipe_copy(text) to authenticated;
grant execute on function public.answer_recipe_copy(uuid, boolean) to authenticated;
