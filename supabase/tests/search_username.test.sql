-- Search by @username (20261213000000_irly_search_username): a member is
-- found by their username too, with the same checks as before.
-- Runs after irly_test.sql on the same database (scripts/test-db.sh).
-- TEST accounts only, ids prefixed ae000000-….
--
--   b1 Ines   username « ines.dxb », the one searched
--   b2 Omar   searches
--   b3 Lea    blocked by Ines: never finds her
\set ON_ERROR_STOP 1

create or replace function pg_temp.as_user(uid uuid) returns void language plpgsql as $$
begin
  execute 'reset role';
  perform set_config('request.jwt.claim.sub', uid::text, false);
  execute 'set role authenticated';
end $$;
create or replace function pg_temp.as_admin() returns void language plpgsql as $$
begin
  execute 'reset role';
  perform set_config('request.jwt.claim.sub', '', false);
end $$;
create or replace function pg_temp.check(ok boolean, label text) returns void language plpgsql as $$
begin
  if not coalesce(ok, false) then
    raise exception 'FAIL %', label;
  end if;
  raise notice 'ok  %', label;
end $$;
create or replace function pg_temp.finds(q text, who uuid) returns boolean language sql as $$
  select exists (select 1 from public.search_all(q, null, 50) where kind = 'person' and id = who::text)
$$;

select pg_temp.as_admin();
insert into auth.users (id) values
  ('ae000000-0000-0000-0000-0000000000b1'), ('ae000000-0000-0000-0000-0000000000b2'), ('ae000000-0000-0000-0000-0000000000b3');
insert into public.profiles (id, first_name, birthdate, gender, city_id) values
  ('ae000000-0000-0000-0000-0000000000b1', 'Inesusr', '1992-02-02', 'woman', 'dubai'),
  ('ae000000-0000-0000-0000-0000000000b2', 'Omarusr', '1990-03-03', 'man', 'dubai'),
  ('ae000000-0000-0000-0000-0000000000b3', 'Leausr', '1994-04-04', 'woman', 'dubai');
update public.profiles set username = 'ines.dxb' where id = 'ae000000-0000-0000-0000-0000000000b1';
insert into public.blocks (blocker_id, blocked_id) values ('ae000000-0000-0000-0000-0000000000b1', 'ae000000-0000-0000-0000-0000000000b3');

select pg_temp.as_user('ae000000-0000-0000-0000-0000000000b2');
select pg_temp.check(pg_temp.finds('@ines.dxb', 'ae000000-0000-0000-0000-0000000000b1'), 'the full @username finds her');
select pg_temp.check(pg_temp.finds('@ines', 'ae000000-0000-0000-0000-0000000000b1'), 'the start of an @username finds her');
select pg_temp.check(pg_temp.finds('@INES.D', 'ae000000-0000-0000-0000-0000000000b1'), 'capitals do not matter');
select pg_temp.check(pg_temp.finds('ines.dx', 'ae000000-0000-0000-0000-0000000000b1'), 'the username without @ finds her too');
select pg_temp.check(pg_temp.finds('Inesusr', 'ae000000-0000-0000-0000-0000000000b1'), 'her first name still finds her');
select pg_temp.check(not pg_temp.finds('@inesusr', 'ae000000-0000-0000-0000-0000000000b1'), 'an @ is a username only, not a first name');
select pg_temp.check(not pg_temp.finds('@dxb', 'ae000000-0000-0000-0000-0000000000b1'), 'only the start of a username matches');
select pg_temp.check(not pg_temp.finds('@', 'ae000000-0000-0000-0000-0000000000b1'), 'an @ alone finds nobody');
select pg_temp.check((select count(*) from public.search_all('@ines.dxb', null, 50) where kind = 'person' and id = 'ae000000-0000-0000-0000-0000000000b1') = 1,
  'found once, not twice (first name and username)');

select pg_temp.as_user('ae000000-0000-0000-0000-0000000000b1');
select pg_temp.check(not pg_temp.finds('@ines.dxb', 'ae000000-0000-0000-0000-0000000000b1'), 'never yourself');

select pg_temp.as_user('ae000000-0000-0000-0000-0000000000b3');
select pg_temp.check(not pg_temp.finds('@ines.dxb', 'ae000000-0000-0000-0000-0000000000b1'), 'blocked: her @username does not find her');

select pg_temp.as_admin();
