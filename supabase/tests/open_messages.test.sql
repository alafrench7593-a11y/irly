-- Messages without being friends first, and the photos of a profile
-- (migration 20261204000000_irly_open_messages). Runs after irly_test.sql on
-- the same database (scripts/test-db.sh). TEST accounts only, ids prefixed
-- 0de40000-….
--
--   a1 Ava  woman, default settings
--   a2 Ben  man, a stranger to everyone here
--   a3 Cy   man: only friends may message him
--   a4 Dee  woman: nobody may message her
--   a5 Eli  man: blocked Ben
--   a6 Flo  woman: her profile is visible to nobody
--   a7 Gil  man: two photos and an IRLY avatar on his profile
--   b01 … b21: members Ben writes to, one after the other
\set ON_ERROR_STOP 1

grant select, insert, update, delete on all tables in schema public to anon, authenticated;
select private.restrict_profile_columns();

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
    raise exception 'FAIL open_messages: %', label;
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
insert into auth.users (id) select ('0de40000-0000-0000-0000-0000000000a' || n)::uuid from generate_series(1, 7) n;
insert into auth.users (id) select ('0de40000-0000-0000-0000-000000000b' || to_char(n, 'FM00'))::uuid from generate_series(1, 21) n;
insert into public.profiles (id, first_name, birthdate, gender, city_id) values
  ('0de40000-0000-0000-0000-0000000000a1', 'Ava', '1994-02-02', 'woman', 'dubai'),
  ('0de40000-0000-0000-0000-0000000000a2', 'Ben', '1992-03-03', 'man', 'dubai'),
  ('0de40000-0000-0000-0000-0000000000a3', 'Cy', '1991-04-04', 'man', 'dubai'),
  ('0de40000-0000-0000-0000-0000000000a4', 'Dee', '1995-05-05', 'woman', 'dubai'),
  ('0de40000-0000-0000-0000-0000000000a5', 'Eli', '1990-06-06', 'man', 'dubai'),
  ('0de40000-0000-0000-0000-0000000000a6', 'Flo', '1996-07-07', 'woman', 'dubai'),
  ('0de40000-0000-0000-0000-0000000000a7', 'Gil', '1993-08-08', 'man', 'dubai');
insert into public.profiles (id, first_name, birthdate, gender, city_id)
  select ('0de40000-0000-0000-0000-000000000b' || to_char(n, 'FM00'))::uuid, 'Member' || n, '1990-01-01', 'man', 'dubai' from generate_series(1, 21) n;
insert into public.safety_settings (user_id, who_can_message) values
  ('0de40000-0000-0000-0000-0000000000a3', 'friends'), ('0de40000-0000-0000-0000-0000000000a4', 'nobody');
insert into public.safety_settings (user_id, profile_visibility) values ('0de40000-0000-0000-0000-0000000000a6', 'nobody');
insert into public.blocks (blocker_id, blocked_id) values ('0de40000-0000-0000-0000-0000000000a5', '0de40000-0000-0000-0000-0000000000a2');
update public.profiles set photo_paths = array['0de40000-0000-0000-0000-0000000000a7/one.jpg', 'irly-avatar:sun', '0de40000-0000-0000-0000-0000000000a7/two.jpg']
  where id = '0de40000-0000-0000-0000-0000000000a7';

-- ───────── 1. The default ─────────
select pg_temp.check((select who_can_message from public.safety_settings where user_id = '0de40000-0000-0000-0000-0000000000a6') = 'everyone',
  'default: a settings row written without the choice says « everyone »');
select pg_temp.check(not exists (select 1 from public.safety_settings where who_can_message = 'matches' and user_id::text like '0de40000%'),
  'default: no new row carries the old default');

-- ───────── 2. A stranger writes to a member with default settings ─────────
select pg_temp.as_user('0de40000-0000-0000-0000-0000000000a2');
select pg_temp.check((select can_message from public.public_profile('0de40000-0000-0000-0000-0000000000a1')), 'Ben sees « Message » on Ava (no settings row, not friends)');
select public.open_direct('0de40000-0000-0000-0000-0000000000a1') as ava_chat \gset
select pg_temp.check(public.open_direct('0de40000-0000-0000-0000-0000000000a1') = :'ava_chat', 'Ben opens the chat with Ava: one chat, twice the same');
select pg_temp.check(pg_temp.fails($$insert into public.messages (conversation_id, sender_id, body) values ('$$ || :'ava_chat' || $$', '0de40000-0000-0000-0000-0000000000a2', '0de4 hello Ava')$$) is null,
  'Ben writes to Ava without being her friend');

-- ───────── 3. What still closes the door ─────────
select pg_temp.check(not (select can_message from public.public_profile('0de40000-0000-0000-0000-0000000000a3')), 'friends only (Cy): no « Message » for a stranger');
select pg_temp.check(pg_temp.fails($$select public.open_direct('0de40000-0000-0000-0000-0000000000a3')$$) = '42501', 'friends only (Cy): the server refuses the chat');
select pg_temp.check(pg_temp.fails($$select public.open_direct('0de40000-0000-0000-0000-0000000000a4')$$) = '42501', 'nobody (Dee): the server refuses the chat');
select pg_temp.check(pg_temp.fails($$select public.open_direct('0de40000-0000-0000-0000-0000000000a5')$$) = 'P0002', 'blocked by Eli: he reads as not available');
select pg_temp.check((select count(*) from public.public_profile('0de40000-0000-0000-0000-0000000000a6')) = 0, 'hidden profile (Flo): no profile to open');
select pg_temp.check(pg_temp.fails($$select public.open_direct('0de40000-0000-0000-0000-0000000000a6')$$) = '42501', 'hidden profile (Flo): the server refuses the chat');
select pg_temp.as_admin();
select pg_temp.check(pg_temp.fails($$set local role anon; select public.open_direct('0de40000-0000-0000-0000-0000000000a1')$$) = '42501', 'signed out: no chat');

-- ───────── 4. Twenty new chats a day with people who are not friends ─────────
select pg_temp.as_user('0de40000-0000-0000-0000-0000000000a2');
select public.open_direct(('0de40000-0000-0000-0000-000000000b' || to_char(n, 'FM00'))::uuid) from generate_series(1, 19) n;
select pg_temp.check(pg_temp.fails($$select public.open_direct('0de40000-0000-0000-0000-000000000b20')$$) = '54000', 'limit: the 21st new chat of the day with a stranger is refused');
select pg_temp.check(public.open_direct('0de40000-0000-0000-0000-0000000000a1') = :'ava_chat', 'limit: a chat that already exists still opens');
-- A friend is not counted, and not limited.
select public.follow_user('0de40000-0000-0000-0000-000000000b21');
select pg_temp.as_user('0de40000-0000-0000-0000-000000000b21');
select public.follow_user('0de40000-0000-0000-0000-0000000000a2');
select pg_temp.as_user('0de40000-0000-0000-0000-0000000000a2');
select pg_temp.check(pg_temp.fails($$select public.open_direct('0de40000-0000-0000-0000-000000000b21')$$) is null, 'limit: a friend is written to all the same');
-- Ava answers: her chat no longer counts, one more stranger fits.
select pg_temp.as_user('0de40000-0000-0000-0000-0000000000a1');
insert into public.messages (conversation_id, sender_id, body) values (:'ava_chat', '0de40000-0000-0000-0000-0000000000a1', '0de4 hello Ben');
select pg_temp.as_user('0de40000-0000-0000-0000-0000000000a2');
select pg_temp.check(pg_temp.fails($$select public.open_direct('0de40000-0000-0000-0000-000000000b20')$$) is null, 'limit: once Ava answered, Ben may open one more');

-- ───────── 5. The photos of a profile ─────────
select pg_temp.check(public.profile_photos('0de40000-0000-0000-0000-0000000000a7')
  = array['0de40000-0000-0000-0000-0000000000a7/one.jpg', '0de40000-0000-0000-0000-0000000000a7/two.jpg'],
  'photos: a member reads Gil''s photos in order, without the avatar');
select pg_temp.check(public.profile_photos('0de40000-0000-0000-0000-0000000000a1') = '{}'::text[], 'photos: a profile without photos reads as an empty list');
select pg_temp.check(public.profile_photos('0de40000-0000-0000-0000-0000000000a6') = '{}'::text[], 'photos: a hidden profile shows none');
select pg_temp.check(public.profile_photos('0de40000-0000-0000-0000-0000000000a5') = '{}'::text[], 'photos: none between blocked members');
select pg_temp.as_user('0de40000-0000-0000-0000-0000000000a7');
insert into public.safety_settings (user_id, profile_visibility) values (auth.uid(), 'friends')
  on conflict (user_id) do update set profile_visibility = 'friends';
select pg_temp.check(cardinality(public.profile_photos('0de40000-0000-0000-0000-0000000000a7')) = 2, 'photos: Gil always reads his own');
select pg_temp.as_user('0de40000-0000-0000-0000-0000000000a2');
select pg_temp.check(public.profile_photos('0de40000-0000-0000-0000-0000000000a7') = '{}'::text[], 'photos: friends-only profile, a stranger reads none');
select pg_temp.check(not private.can_read_profile_photo('0de40000-0000-0000-0000-0000000000a7/two.jpg'), 'photos: … and may not download the file either');
select pg_temp.as_admin();
select pg_temp.check(pg_temp.fails($$set local role anon; select public.profile_photos('0de40000-0000-0000-0000-0000000000a7')$$) = '42501', 'photos: signed out, nothing');

-- Leave nothing behind for the files that run after this one.
select pg_temp.as_admin();
delete from public.messages where body like '0de4 %';
