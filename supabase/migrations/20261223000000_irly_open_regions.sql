-- Open regions: a member moves freely between IRLY Emirates and IRLY Bali
-- (owner, 2026-12-23). Since 20261125000000 each account was held to one
-- region: lists asked for another country answered for her own, nothing was
-- joined or created outside it, and a move (once every 90 days) left the
-- communities and the coming activities of the region left behind.
--
-- From here:
--  1. Reads      every country is readable again; a list is for the country
--                of the city asked for (as 20261006002400 had it).
--  2. Writes     joining, creating and taking a seat work in every region.
--  3. Profile    the city of a profile may be set to any open city; its
--                region follows the city.
--  4. Moving     change_region moves the account and leaves nothing: her
--                communities, her seats and her requests stay hers. No wait.
--  5. Games      public tables of every region are listed and joined.
--
-- Nothing is deleted. The residency declaration stays recorded and cannot be
-- written by the API. IRLY Girl and every other rule are unchanged: only the
-- region rules are lifted. Private chats were never regional.

-- ───────── 1. Reads ─────────
drop policy if exists activities_region on public.activities;
drop policy if exists communities_region on public.communities;
drop policy if exists irl_posts_region on public.irl_posts;
drop policy if exists news_articles_region on public.news_articles;

/** Every city: content is no longer held to the member's region. */
create or replace function private.my_region_cities() returns text[]
language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(c.id order by c.id), '{}'::text[]) from public.cities c
$$;

/** Every city of the same country as p_city (p_city alone if unknown), whoever asks. */
create or replace function private.city_scope(p_city text) returns text[]
language sql stable security definer set search_path = public as $$
  select coalesce(
    (select array_agg(c.id order by c.id)
     from public.cities c join public.regions r on r.id = c.region_id
     where r.country_id = private.country_of(p_city)),
    array[p_city])
$$;

/** The city a list is for: the one asked for. */
create or replace function private.region_city(p_city text) returns text
language sql stable security definer set search_path = public as $$
  select p_city
$$;

-- ───────── 2. Writes ─────────
/** Every city is open to every member (the create, member and seat guards ask this). */
create or replace function private.region_allows(uid uuid, p_city text) returns boolean
language sql stable security definer set search_path = public as $$
  select true
$$;
revoke all on function private.region_allows(uuid, text) from public, anon, authenticated;

-- ───────── 3. Profile ─────────
/**
 * The region follows the city, in every region. The residency declaration
 * is still written by the server only. Not security definer, so that
 * current_user is the role that writes.
 */
create or replace function private.profile_region_guard() returns trigger
language plpgsql set search_path = public as $$
declare
  api boolean := current_user in ('anon', 'authenticated');
  country text := private.country_of(new.city_id);
begin
  if tg_op = 'INSERT' then
    new.region_id := country;
    if api then new.residency_declared_at := null; end if;
    return new;
  end if;
  if api and new.residency_declared_at is distinct from old.residency_declared_at then
    raise exception 'the residency declaration cannot be changed' using errcode = '42501';
  end if;
  if new.city_id is distinct from old.city_id then
    new.region_id := coalesce(country, old.region_id);
  elsif api then
    new.region_id := coalesce(old.region_id, country);
  end if;
  return new;
end $$;
revoke all on function private.profile_region_guard() from public;
grant execute on function private.profile_region_guard() to anon, authenticated;

-- ───────── 4. Moving ─────────
/** No wait between two moves any more. */
create or replace function private.region_change_wait() returns interval
language sql immutable as $$ select interval '0 days' $$;
revoke all on function private.region_change_wait() from public, anon, authenticated;

/**
 * She moved: her city, her region and her declaration change. Everything
 * else stays hers: communities (owned or joined), seats, requests, chats.
 */
create or replace function public.change_region(p_region text, p_city text, p_resident boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  old_region text;
begin
  if me is null then raise exception 'sign in required' using errcode = '42501'; end if;
  perform private.require_profile(me);
  if private.is_sanctioned(me) then
    raise exception 'your account is suspended' using errcode = '42501';
  end if;
  select p.region_id into old_region from public.profiles p where p.id = me for update;
  if p_region is null or p_city is null or private.country_of(p_city) is distinct from p_region
     or not exists (select 1 from public.cities c where c.id = p_city and c.live) then
    raise exception 'this region is not open' using errcode = '22023';
  end if;
  if p_region is not distinct from old_region then
    raise exception 'you already live in this region' using errcode = '22023';
  end if;
  if not coalesce(p_resident, false) then
    raise exception 'confirm that you live there' using errcode = '22023';
  end if;
  update public.profiles set city_id = p_city, region_id = p_region, residency_declared_at = now() where id = me;
  insert into public.region_declarations (user_id, region_id, previous_region, source) values (me, p_region, old_region, 'change');
  return public.my_region() || jsonb_build_object('left_communities', 0, 'left_activities', 0);
end $$;
revoke all on function public.change_region(text, text, boolean) from public, anon;
grant execute on function public.change_region(text, text, boolean) to authenticated;

-- ───────── 5. Games ─────────
/** A public table of any region may be joined. */
create or replace function private.game_seat_region_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  return new;
end $$;
revoke all on function private.game_seat_region_guard() from public, anon, authenticated;

-- The list of open tables: the region line added by 20261125000000 is taken out.
do $$
declare
  def text;
  line constant text := '(r.region_id is null or private.my_region() is null or r.region_id = private.my_region() or private.is_moderator(me)'
    || ' or exists (select 1 from public.game_participants gq where gq.room_id = r.id and gq.user_id = me and gq.left_at is null)) and ';
begin
  select pg_get_functiondef(p.oid) into strict def
  from pg_proc p join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname = 'game_rooms_open';
  if position(line in def) = 0 then return; end if;
  execute replace(def, line, '');
end $$;
