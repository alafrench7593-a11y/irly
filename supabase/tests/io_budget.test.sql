-- The I/O budget migration (20261205000000_irly_io_budget): one tick a minute
-- that isolates a failing job, and a push registration that writes nothing
-- when nothing changes. Runs after irly_test.sql on the same database
-- (scripts/test-db.sh). TEST accounts only, ids prefixed 10b0d6e7-….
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
    raise exception 'FAIL io_budget: %', label;
  end if;
  raise notice 'ok  %', label;
end $$;
create or replace function pg_temp.fails(stmt text) returns text language plpgsql as $$
begin
  execute stmt;
  return null;
exception when others then
  return sqlstate;
end $$;

select pg_temp.as_admin();
insert into auth.users (id) values ('10b0d6e7-0000-4000-8000-0000000000a1'), ('10b0d6e7-0000-4000-8000-0000000000a2');
insert into public.profiles (id, first_name, birthdate, gender, city_id) values
  ('10b0d6e7-0000-4000-8000-0000000000a1', 'Ivo', '1992-03-03', 'man', 'dubai'),
  ('10b0d6e7-0000-4000-8000-0000000000a2', 'Jo', '1994-02-02', 'woman', 'dubai');

-- ───────── The tick ─────────
-- This throwaway database has no pg_net: the jobs that read its tables fail here, and only those
-- (the tick records them, which is the point). `base` is that count; anything else is a real failure.
delete from private.tick_failures;
select private.minute_tick() as base \gset
select pg_temp.check((select count(*) from private.tick_failures where error not like '%net.%') = 0, 'the tick runs the seven jobs: none fails for a reason of its own');
select pg_temp.check((select count(*) from private.tick_failures) = :base, 'every failure counted is recorded, nothing more');
select pg_temp.check(pg_temp.fails($$set role authenticated; select private.minute_tick()$$) is not null, 'a member cannot run the tick');
select pg_temp.as_admin();
select pg_temp.check(pg_temp.fails($$set role authenticated; select * from private.tick_failures$$) is not null, 'a member cannot read the failures');
select pg_temp.as_admin();

-- One job breaks: it is recorded, the others still run, the tick does not fail.
alter function private.purge_join_greetings() rename to purge_join_greetings_kept;
create function private.purge_join_greetings() returns void language plpgsql as $$ begin raise exception 'broken on purpose'; end $$;
select pg_temp.check(private.minute_tick() = :base + 1, 'a failing job is counted, the tick itself succeeds');
select pg_temp.check((select count(*) from private.tick_failures where job like '%purge_join_greetings%' and error like '%broken on purpose%') = 1, 'the failure is kept with its job and its error');
drop function private.purge_join_greetings();
alter function private.purge_join_greetings_kept() rename to purge_join_greetings;
delete from private.tick_failures;
select pg_temp.check(private.minute_tick() = :base, 'restored: the tick is as before');
delete from private.tick_failures;

-- ───────── Push registration ─────────
select pg_temp.as_user('10b0d6e7-0000-4000-8000-0000000000a1');
select public.register_push_token('ExponentPushToken[io-budget-1]', 'ios', 'en', repeat('a', 40));
select pg_temp.as_admin();
select pg_temp.check((select user_id from public.push_tokens where token = 'ExponentPushToken[io-budget-1]') = '10b0d6e7-0000-4000-8000-0000000000a1', 'a new token is registered');
update public.push_tokens set updated_at = now() - interval '1 hour' where token = 'ExponentPushToken[io-budget-1]';
update private.push_installs set updated_at = now() - interval '1 hour' where token = 'ExponentPushToken[io-budget-1]';

select pg_temp.as_user('10b0d6e7-0000-4000-8000-0000000000a1');
select public.register_push_token('ExponentPushToken[io-budget-1]', 'ios', 'en', repeat('a', 40));
select pg_temp.as_admin();
select pg_temp.check((select updated_at < now() - interval '50 minutes' from public.push_tokens where token = 'ExponentPushToken[io-budget-1]'), 'the same registration again writes nothing (token)');
select pg_temp.check((select updated_at < now() - interval '50 minutes' from private.push_installs where token = 'ExponentPushToken[io-budget-1]'), 'the same registration again writes nothing (install)');

select pg_temp.as_user('10b0d6e7-0000-4000-8000-0000000000a1');
select public.register_push_token('ExponentPushToken[io-budget-1]', 'ios', 'fr', repeat('a', 40));
select pg_temp.as_admin();
select pg_temp.check((select lang = 'fr' and updated_at > now() - interval '1 minute' from public.push_tokens where token = 'ExponentPushToken[io-budget-1]'), 'a change of language is written');

update public.push_tokens set updated_at = now() - interval '7 hours' where token = 'ExponentPushToken[io-budget-1]';
select pg_temp.as_user('10b0d6e7-0000-4000-8000-0000000000a1');
select public.register_push_token('ExponentPushToken[io-budget-1]', 'ios', 'fr', repeat('a', 40));
select pg_temp.as_admin();
select pg_temp.check((select updated_at > now() - interval '1 minute' from public.push_tokens where token = 'ExponentPushToken[io-budget-1]'), 'after six hours the registration is refreshed');

-- The refusals are unchanged.
select pg_temp.as_user('10b0d6e7-0000-4000-8000-0000000000a2');
select pg_temp.check(pg_temp.fails($$select public.register_push_token('ExponentPushToken[io-budget-1]', 'ios', 'en', repeat('b', 40))$$) = '42501', 'another install cannot take the token');
select pg_temp.check(pg_temp.fails($$select public.register_push_token('nope', 'ios', 'en', null)$$) = '22023', 'an invalid token is refused');
-- The same phone, another account: the token follows the account that signs in.
select public.register_push_token('ExponentPushToken[io-budget-1]', 'ios', 'en', repeat('a', 40));
select pg_temp.as_admin();
select pg_temp.check((select user_id from public.push_tokens where token = 'ExponentPushToken[io-budget-1]') = '10b0d6e7-0000-4000-8000-0000000000a2', 'an account switch on the same install is written');

delete from public.push_tokens where token = 'ExponentPushToken[io-budget-1]';
delete from private.push_installs where token = 'ExponentPushToken[io-budget-1]';
delete from auth.users where id in ('10b0d6e7-0000-4000-8000-0000000000a1', '10b0d6e7-0000-4000-8000-0000000000a2');
