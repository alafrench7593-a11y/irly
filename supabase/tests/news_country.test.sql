-- 20261229200000: IRLY Dubai, Bali and Phuket each have their own news, and
-- Bali its official French, Activité, Trip and Network communities.
\set ON_ERROR_STOP 1

begin;

grant select, insert, update, delete on all tables in schema public to anon, authenticated;
revoke all on public.irly_news from anon, authenticated;
select private.restrict_profile_columns();

create or replace function pg_temp.as_user(uid uuid) returns void language plpgsql as $$
begin
  execute 'reset role';
  perform set_config('request.jwt.claim.sub', uid::text, false);
  execute 'set role authenticated';
end $$;
create or replace function pg_temp.as_anon() returns void language plpgsql as $$
begin
  execute 'reset role';
  perform set_config('request.jwt.claim.sub', '', false);
  execute 'set role anon';
end $$;
create or replace function pg_temp.as_admin() returns void language plpgsql as $$
begin
  execute 'reset role';
  perform set_config('request.jwt.claim.sub', '', false);
end $$;
create or replace function pg_temp.check(ok boolean, label text) returns void language plpgsql as $$
begin
  if not coalesce(ok, false) then raise exception 'FAIL news_country: %', label; end if;
  raise notice 'ok  %', label;
end $$;
create or replace function pg_temp.why(stmt text) returns text language plpgsql as $$
begin
  execute stmt;
  return null;
exception when others then
  return sqlerrm;
end $$;
create or replace function pg_temp.titles(p_space text, p_city text) returns text[] language sql as $$
  select coalesce(array(select x ->> 'title' from jsonb_array_elements(public.home_feed_in(p_space, p_city) -> 'news') x order by 1), '{}')
$$;
create or replace function pg_temp.own_titles() returns text[] language sql as $$
  select coalesce(array(select x ->> 'title' from jsonb_array_elements(public.home_feed('mixte') -> 'news') x order by 1), '{}')
$$;

insert into auth.users (id) values ('d0f10000-0000-0000-0000-0000000000a1'), ('d0f10000-0000-0000-0000-0000000000a2'), ('d0f10000-0000-0000-0000-0000000000a3'), ('d0f10000-0000-0000-0000-0000000000a4');
insert into public.profiles (id, first_name, birthdate, gender, city_id) values
  ('d0f10000-0000-0000-0000-0000000000a1', 'Dina', '1990-01-01', 'woman', 'dubai'),
  ('d0f10000-0000-0000-0000-0000000000a2', 'Budi', '1991-02-02', 'man', 'bali'),
  ('d0f10000-0000-0000-0000-0000000000a3', 'Ploy', '1992-03-03', 'woman', 'phuket'),
  ('d0f10000-0000-0000-0000-0000000000a4', 'Cora', '1985-04-04', 'woman', 'dubai');
insert into public.staff_roles (user_id, role) values ('d0f10000-0000-0000-0000-0000000000a4', 'content');

-- ───────── The opening news ─────────
select pg_temp.check((select array_agg(country || ':' || title order by country) from public.irly_news where title like 'IRLY ouvre à %')
    = array['id:IRLY ouvre à Bali', 'th:IRLY ouvre à Phuket'], 'one opening news for Bali, one for Phuket');
select pg_temp.check(not exists (select 1 from public.irly_news where title like 'IRLY ouvre à %' and (notify or status <> 'published' or audience <> 'both')),
  'both published for everyone, with no push');
select pg_temp.check((select bool_and(body like '%Vous êtes autonomes%' and body like '%Comment utiliser l’app%') from public.irly_news where title like 'IRLY ouvre à %'),
  'both explain how to use the app and that members are autonomous');

-- ───────── Each destination its own news ─────────
select pg_temp.as_anon();
select pg_temp.check('IRLY ouvre à Bali' = any (pg_temp.titles('mixte', 'bali')) and not ('IRLY ouvre à Phuket' = any (pg_temp.titles('mixte', 'bali'))),
  'Bali shows Bali''s news, not Phuket''s');
select pg_temp.check('IRLY ouvre à Phuket' = any (pg_temp.titles('mixte', 'phuket')) and not ('IRLY ouvre à Bali' = any (pg_temp.titles('mixte', 'phuket'))),
  'Phuket shows Phuket''s news, not Bali''s');
select pg_temp.check(not ('IRLY ouvre à Bali' = any (pg_temp.titles('mixte', 'dubai'))) and not ('IRLY ouvre à Phuket' = any (pg_temp.titles('mixte', 'dubai')))
    and not ('IRLY ouvre à Bali' = any (pg_temp.titles('mixte', 'abudhabi'))),
  'IRLY Dubai (and the Emirates) shows neither');
select pg_temp.check(pg_temp.titles('mixte', 'nowhere') = pg_temp.titles('mixte', 'dubai'), 'an unknown city reads the Emirates');

-- An app without home_feed_in: the member's own destination.
select pg_temp.as_user('d0f10000-0000-0000-0000-0000000000a2');
select pg_temp.check('IRLY ouvre à Bali' = any (pg_temp.own_titles()) and not ('IRLY ouvre à Phuket' = any (pg_temp.own_titles())), 'home_feed: a member in Bali reads Bali');
select pg_temp.as_user('d0f10000-0000-0000-0000-0000000000a1');
select pg_temp.check(not ('IRLY ouvre à Bali' = any (pg_temp.own_titles())), 'home_feed: a member in Dubai does not read Bali');

-- ───────── The team writes for one destination ─────────
select pg_temp.check(pg_temp.why($q$select public.admin_news_set_country((select id from public.irly_news where title = 'IRLY ouvre à Bali'), 'ae')$q$) is not null,
  'a member cannot move a news item');
select pg_temp.as_user('d0f10000-0000-0000-0000-0000000000a4');
create temp table made as select public.admin_news_save(null, '{"title": "Padel night", "body": "Courts booked.", "notify": true}') as id;
select pg_temp.as_admin();
select pg_temp.check((select country from public.irly_news where id = (select id from made)) = 'ae', 'a new item is IRLY Dubai''s by default');
select pg_temp.as_user('d0f10000-0000-0000-0000-0000000000a4');
select pg_temp.check(pg_temp.why($q$select public.admin_news_set_country((select id from made), 'xx')$q$) = 'unknown destination', 'an unknown destination is refused');
select public.admin_news_set_country((select id from made), 'th');
select public.admin_news_save((select id from made), '{"subtitle": "Saved again"}');
select public.admin_news_publish((select id from made));
select pg_temp.as_admin();
select pg_temp.check((select country from public.irly_news where id = (select id from made)) = 'th', 'saved again, it stays in Phuket');
select pg_temp.check((select array_agg(user_id order by user_id) from public.notifications where kind = 'IRLY_NEWS' and payload ->> 'news_id' = (select id from made)::text)
    = array['d0f10000-0000-0000-0000-0000000000a3'::uuid], 'its notification reaches Phuket''s members only');
select pg_temp.as_user('d0f10000-0000-0000-0000-0000000000a4');
select pg_temp.check(pg_temp.why($q$select public.admin_news_set_country((select id from made), 'id')$q$) = 'this news item was already sent to its members',
  'once sent, its destination is fixed');
select pg_temp.check(((select x from jsonb_array_elements(public.admin_news_list()) x where x ->> 'id' = (select id from made)::text) ->> 'country') = 'th',
  'the back office sees the destination');

-- ───────── Bali's official communities ─────────
select pg_temp.as_admin();
select pg_temp.check((select array_agg(name order by name collate "C") from public.communities
    where official and parent_id is null and deleted_at is null and retired_at is null and city_id = 'bali')
  = array['IRLY Activité', 'IRLY Network', 'IRLY Trip', 'Les Français à Bali'], 'Bali: IRLY Activité, IRLY Trip, IRLY Network and Les Français à Bali');
select pg_temp.check((select count(*) from public.communities where official and city_id = 'bali' and deleted_at is null and retired_at is not null) = 12,
  'Bali''s other official communities stay retired, none deleted');
select pg_temp.check((select tagline from public.communities where official and city_id = 'bali' and topic = 'trip' and retired_at is null) like '%Bali%'
    and (select tagline from public.communities where official and city_id = 'dubai' and topic = 'trip') not like '%Bali%',
  'Bali keeps its own words, Dubai its own');
select pg_temp.check((select count(*) from public.communities where official and city_id = 'phuket' and parent_id is null and deleted_at is null and retired_at is null) = 19,
  'Phuket keeps its 19');

rollback;
