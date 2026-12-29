-- 20261229220000: the inbox tells each chat's destination, and a member who
-- moves to Bali still has every chat of Dubai.
\set ON_ERROR_STOP 1

begin;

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
  if not coalesce(ok, false) then raise exception 'FAIL chat_destination: %', label; end if;
  raise notice 'ok  %', label;
end $$;
create or replace function pg_temp.inbox() returns text[] language sql as $$
  select coalesce(array(select title || ':' || coalesce(ref_country, '-') from public.my_conversations() order by title collate "C"), '{}')
$$;

select pg_temp.as_admin();
insert into auth.users (id) values ('c4d10000-0000-0000-0000-0000000000a1'), ('c4d10000-0000-0000-0000-0000000000a2');
insert into public.profiles (id, first_name, birthdate, gender, city_id) values
  ('c4d10000-0000-0000-0000-0000000000a1', 'Nora', '1994-01-01', 'woman', 'dubai'),
  ('c4d10000-0000-0000-0000-0000000000a2', 'Adam', '1990-01-01', 'man', 'dubai');
insert into public.communities (id, city_id, name, created_by, girl_only, category_id) values
  ('c4d10000-0000-0000-0000-0000000000f1', 'dubai', 'c4d marina runners', 'c4d10000-0000-0000-0000-0000000000a2', false, 'sport'),
  ('c4d10000-0000-0000-0000-0000000000f2', 'bali', 'c4d canggu surfers', 'c4d10000-0000-0000-0000-0000000000a2', false, 'sport'),
  ('c4d10000-0000-0000-0000-0000000000f3', 'phuket', 'c4d patong divers', 'c4d10000-0000-0000-0000-0000000000a2', false, 'sport');
insert into public.community_members (community_id, user_id, role) values
  ('c4d10000-0000-0000-0000-0000000000f1', 'c4d10000-0000-0000-0000-0000000000a2', 'owner'),
  ('c4d10000-0000-0000-0000-0000000000f1', 'c4d10000-0000-0000-0000-0000000000a1', 'member'),
  ('c4d10000-0000-0000-0000-0000000000f2', 'c4d10000-0000-0000-0000-0000000000a2', 'owner'),
  ('c4d10000-0000-0000-0000-0000000000f2', 'c4d10000-0000-0000-0000-0000000000a1', 'member'),
  ('c4d10000-0000-0000-0000-0000000000f3', 'c4d10000-0000-0000-0000-0000000000a2', 'owner'),
  ('c4d10000-0000-0000-0000-0000000000f3', 'c4d10000-0000-0000-0000-0000000000a1', 'member');
insert into public.conversations (id, kind) values ('c4d10000-0000-0000-0000-0000000000d1', 'direct');
insert into public.conversation_members (conversation_id, user_id) values
  ('c4d10000-0000-0000-0000-0000000000d1', 'c4d10000-0000-0000-0000-0000000000a1'), ('c4d10000-0000-0000-0000-0000000000d1', 'c4d10000-0000-0000-0000-0000000000a2');
select private.ensure_conversation('community', id, name) from public.communities where id::text like 'c4d1%';

select pg_temp.as_user('c4d10000-0000-0000-0000-0000000000a1');
select pg_temp.check(pg_temp.inbox() = array['Adam:-', 'c4d canggu surfers:id', 'c4d marina runners:ae', 'c4d patong divers:th'],
  'each community chat says its destination, the private chat none');

-- Nora moves to Bali: every chat stays, Dubai's included.
select pg_temp.as_admin();
update public.profiles set city_id = 'bali' where id = 'c4d10000-0000-0000-0000-0000000000a1';
select pg_temp.as_user('c4d10000-0000-0000-0000-0000000000a1');
select pg_temp.check(pg_temp.inbox() = array['Adam:-', 'c4d canggu surfers:id', 'c4d marina runners:ae', 'c4d patong divers:th'],
  'in Bali, the chats of Dubai and Phuket are still there');

-- Adam, in Dubai, has the same chats: the destination never hides one.
select pg_temp.as_user('c4d10000-0000-0000-0000-0000000000a2');
select pg_temp.check(pg_temp.inbox() = array['Nora:-', 'c4d canggu surfers:id', 'c4d marina runners:ae', 'c4d patong divers:th'],
  'Adam sees his chats of every destination too');

rollback;
