-- Regions: IRLY Emirates and IRLY Bali (migrations 20261125000000_irly_regions
-- and 20261223000000_irly_open_regions). Account A lives in the Emirates,
-- account B in Bali: each reads, joins and creates in every region, a list is
-- for the country asked for, and moving keeps every community, seat and chat.
-- IRLY Girl stays women-only in every region.
-- Runs in one transaction rolled back at the end. Ids 4e910000-….
\set ON_ERROR_STOP 1

begin;

grant select, insert, update, delete on all tables in schema public to anon, authenticated;
revoke all on table public.region_declarations from anon, authenticated;
grant select on table public.region_declarations to authenticated;
select private.restrict_profile_columns();

create or replace function pg_temp.as_user(uid uuid) returns void language plpgsql as $$
begin
  execute 'reset role';
  perform set_config('request.jwt.claim.sub', uid::text, true);
  execute 'set local role authenticated';
end $$;

create or replace function pg_temp.as_admin() returns void language plpgsql as $$
begin
  execute 'reset role';
  perform set_config('request.jwt.claim.sub', '', true);
end $$;

create or replace function pg_temp.check(ok boolean, label text) returns void language plpgsql as $$
begin
  if not coalesce(ok, false) then raise exception 'FAIL regions: %', label; end if;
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

-- 01 Amir (A, Dubai), 02 Bayu (B, Bali), 03 Dana (Dubai, woman, will move to
-- Bali), 04 Elif (Abu Dhabi), 05 Wayan (Bali, woman), 06 Sam (IRLY admin, Dubai).
insert into auth.users (id) select ('4e910000-0000-0000-0000-00000000000' || g)::uuid from generate_series(1, 6) g;
insert into public.profiles (id, first_name, birthdate, gender, city_id, interests) values
  ('4e910000-0000-0000-0000-000000000001', 'Amir', '1990-01-01', 'man', 'dubai', '{padel,food}'),
  ('4e910000-0000-0000-0000-000000000002', 'Bayu', '1990-01-01', 'man', 'bali', '{padel,food}'),
  ('4e910000-0000-0000-0000-000000000003', 'Dana', '1990-01-01', 'woman', 'dubai', '{padel,food}'),
  ('4e910000-0000-0000-0000-000000000004', 'Elif', '1990-01-01', 'woman', 'abudhabi', '{padel,food}'),
  ('4e910000-0000-0000-0000-000000000005', 'Wayan', '1990-01-01', 'woman', 'bali', '{padel,food}'),
  ('4e910000-0000-0000-0000-000000000006', 'Sam', '1990-01-01', 'man', 'dubai', '{}');
-- Verified, with three photos: what the people suggestions ask of whoever reads them.
update public.profiles set created_at = now() - interval '90 days', verified_at = now(),
  photo_paths = array[id::text || '/1.jpg', id::text || '/2.jpg', id::text || '/3.jpg'] where id::text like '4e910000-%';
insert into public.staff_roles (user_id, role) values ('4e910000-0000-0000-0000-000000000006', 'admin');

select pg_temp.check((select string_agg(region_id, ',' order by id) from public.profiles where id::text like '4e910000-%') = 'ae,id,ae,ae,id,ae',
  'region: every profile has the country of its city');

insert into public.communities (id, city_id, name, created_by) values
  ('4e910000-0000-0000-0000-0000000000c1', 'dubai', 'Region Dubai Padel', '4e910000-0000-0000-0000-000000000001'),
  ('4e910000-0000-0000-0000-0000000000c2', 'bali', 'Region Bali Surf', '4e910000-0000-0000-0000-000000000002');
insert into public.communities (id, city_id, name, created_by, girl_only) values
  ('4e910000-0000-0000-0000-0000000000c3', 'bali', 'Region Bali Girls', '4e910000-0000-0000-0000-000000000005', true);
insert into public.community_members (community_id, user_id, role) values
  ('4e910000-0000-0000-0000-0000000000c1', '4e910000-0000-0000-0000-000000000001', 'owner'),
  ('4e910000-0000-0000-0000-0000000000c1', '4e910000-0000-0000-0000-000000000003', 'member'),
  ('4e910000-0000-0000-0000-0000000000c2', '4e910000-0000-0000-0000-000000000002', 'owner'),
  ('4e910000-0000-0000-0000-0000000000c3', '4e910000-0000-0000-0000-000000000005', 'owner')
  on conflict (community_id, user_id) do update set role = excluded.role;
insert into public.community_posts (id, community_id, author_id, body) values
  ('4e910000-0000-0000-0000-0000000000a1', '4e910000-0000-0000-0000-0000000000c1', '4e910000-0000-0000-0000-000000000001', 'REGION-AE post'),
  ('4e910000-0000-0000-0000-0000000000a2', '4e910000-0000-0000-0000-0000000000c2', '4e910000-0000-0000-0000-000000000002', 'REGION-ID post');
insert into public.activities (id, creator_id, title, category_id, city_id, area_id, starts_at) values
  ('4e910000-0000-0000-0000-0000000000d1', '4e910000-0000-0000-0000-000000000001', 'Region padel in Dubai', 'sport', 'dubai', 'jumeirah', now() + interval '2 days'),
  ('4e910000-0000-0000-0000-0000000000d2', '4e910000-0000-0000-0000-000000000002', 'Region surf in Bali', 'sport', 'bali', 'canggu', now() + interval '2 days'),
  ('4e910000-0000-0000-0000-0000000000d3', '4e910000-0000-0000-0000-000000000003', 'Region Dana brunch in Dubai', 'food', 'dubai', 'jumeirah', now() + interval '3 days');
insert into public.irl_posts (id, author_id, city_id, area_id, body, visibility) values
  ('4e910000-0000-0000-0000-0000000000e1', '4e910000-0000-0000-0000-000000000001', 'dubai', 'jumeirah', 'REGION-AE live', 'everyone'),
  ('4e910000-0000-0000-0000-0000000000e2', '4e910000-0000-0000-0000-000000000002', 'bali', 'canggu', 'REGION-ID live', 'everyone');
insert into public.news_articles (title, url, city_id, published_at) values
  ('Region news Dubai', 'https://example.ae/region-ae', 'dubai', now()),
  ('Region news Bali', 'https://example.id/region-id', 'bali', now());
-- A private chat between A and B, and one between Dana and B: they outlive every move.
insert into public.conversations (id, kind, title) values
  ('4e910000-0000-0000-0000-0000000000f1', 'direct', null), ('4e910000-0000-0000-0000-0000000000f2', 'direct', null);
insert into public.conversation_members (conversation_id, user_id, role) values
  ('4e910000-0000-0000-0000-0000000000f1', '4e910000-0000-0000-0000-000000000001', 'member'),
  ('4e910000-0000-0000-0000-0000000000f1', '4e910000-0000-0000-0000-000000000002', 'member'),
  ('4e910000-0000-0000-0000-0000000000f2', '4e910000-0000-0000-0000-000000000003', 'member'),
  ('4e910000-0000-0000-0000-0000000000f2', '4e910000-0000-0000-0000-000000000002', 'member');
insert into public.messages (conversation_id, sender_id, body) values
  ('4e910000-0000-0000-0000-0000000000f1', '4e910000-0000-0000-0000-000000000001', 'region hello from Dubai'),
  ('4e910000-0000-0000-0000-0000000000f2', '4e910000-0000-0000-0000-000000000003', 'region hello from Dana');
-- A public game table hosted in Bali.
insert into public.game_rooms (id, game, space, host_id, title, max_players, kind, status, visibility) values
  ('4e910000-0000-0000-0000-0000000000b1', 'werewolf', 'irly', '4e910000-0000-0000-0000-000000000002', 'Region Bali wolves', 8, 'online', 'waiting', 'public');
select pg_temp.check((select region_id from public.game_rooms where id = '4e910000-0000-0000-0000-0000000000b1') = 'id',
  'games: a table takes the region of its host');
-- Dana has a seat in A's activity.
select pg_temp.as_user('4e910000-0000-0000-0000-000000000003');
select public.join_activity('4e910000-0000-0000-0000-0000000000d1');

-- ───────── A (Emirates): every region is open ─────────
select pg_temp.as_user('4e910000-0000-0000-0000-000000000001');
select pg_temp.check((public.my_region() ->> 'region_id') = 'ae' and (public.my_region() -> 'regions') @> '[{"id": "id"}]'::jsonb,
  'A: my region is the Emirates, and Bali is among the open regions');
select pg_temp.check('bali' = any (private.city_scope('bali')) and not ('dubai' = any (private.city_scope('bali'))) and 'abudhabi' = any (private.city_scope('dubai')),
  'A: a list asked for Bali is for Bali, one asked for Dubai is for the Emirates');
select pg_temp.check((select count(*) from public.communities where id in ('4e910000-0000-0000-0000-0000000000c1', '4e910000-0000-0000-0000-0000000000c2')) = 2,
  'A: she reads the communities of both regions (table)');
select pg_temp.check(exists (select 1 from public.community_list('bali') where id = '4e910000-0000-0000-0000-0000000000c2')
  and not exists (select 1 from public.community_list('bali') where id = '4e910000-0000-0000-0000-0000000000c1'), 'A: the list asked for Bali shows the communities of Bali');
select pg_temp.check((select count(*) from public.activities where id = '4e910000-0000-0000-0000-0000000000d2') = 1
  and (select count(*) from public.search_all('Region surf', 'bali')) >= 1, 'A: the activities of Bali are readable, and found by the search asked for Bali');
select pg_temp.check(exists (select 1 from public.irl_feed('bali') where body = 'REGION-ID live'), 'A: the Lives of Bali are readable');
select pg_temp.check((select count(*) from public.news_feed('bali') where title = 'Region news Bali') = 1, 'A: and its news');
select pg_temp.check(exists (select 1 from public.people_match('dubai') where id = '4e910000-0000-0000-0000-000000000004'),
  'A (guard): people of another emirate are suggested');
select pg_temp.check(public.game_rooms_open('werewolf', 'irly') @> '[{"id": "4e910000-0000-0000-0000-0000000000b1"}]'::jsonb, 'A: the public table of Bali is listed');
select pg_temp.check(pg_temp.fails($q$select public.game_join('4e910000-0000-0000-0000-0000000000b1')$q$) is null,
  'A: she takes a seat at it');
-- Writes.
select pg_temp.check(pg_temp.fails($q$select public.join_activity('4e910000-0000-0000-0000-0000000000d2')$q$) is null, 'A: she joins an activity of Bali');
select pg_temp.check(pg_temp.fails($q$select public.join_community('4e910000-0000-0000-0000-0000000000c2')$q$) is null, 'A: and a community of Bali');
select pg_temp.check(pg_temp.fails($q$insert into public.activities (creator_id, title, category_id, city_id, area_id, starts_at) values (auth.uid(), 'Region A in Bali', 'sport', 'bali', 'canggu', now() + interval '2 days')$q$) is null,
  'A: she creates an activity in Bali');
select pg_temp.check(pg_temp.fails($q$update public.profiles set residency_declared_at = now() where id = auth.uid()$q$) = '42501', 'A (guard): her declaration is not hers to write');
select pg_temp.check(pg_temp.fails($q$update public.profiles set city_id = 'bali' where id = auth.uid()$q$) is null, 'A: she sets Bali as her city');
select pg_temp.check((public.my_region() ->> 'region_id') = 'id', 'A: and her region follows');
select pg_temp.check(exists (select 1 from public.community_members where community_id = '4e910000-0000-0000-0000-0000000000c1' and user_id = auth.uid())
  and (select count(*) from public.communities where id = '4e910000-0000-0000-0000-0000000000c1') = 1, 'A: in Bali she keeps and reads her community of Dubai');
update public.profiles set city_id = 'dubai' where id = auth.uid();
select pg_temp.check((public.my_region() ->> 'region_id') = 'ae', 'A: back in Dubai, back in the Emirates');
select pg_temp.check((select count(*) from public.messages where conversation_id = '4e910000-0000-0000-0000-0000000000f1') = 1, 'A (guard): her private chat with B is readable');

-- ───────── B (Bali) ─────────
select pg_temp.as_user('4e910000-0000-0000-0000-000000000002');
select pg_temp.check((public.my_region() ->> 'region_id') = 'id', 'B: my region is Bali');
select pg_temp.check(pg_temp.fails($q$select public.join_community('4e910000-0000-0000-0000-0000000000c1')$q$) is null, 'B: he joins a community of the Emirates');
select pg_temp.check((select (r ->> 'declared_at') is not null from public.declare_residency('id') r), 'B: he declares that he lives in Bali');
select pg_temp.check(pg_temp.fails($q$select public.declare_residency('ae')$q$) = '22023', 'B (guard): not for a region that is not his');

-- IRLY Girl stays women-only, in every region.
select pg_temp.as_user('4e910000-0000-0000-0000-000000000004');
select pg_temp.check((select count(*) from public.communities where id = '4e910000-0000-0000-0000-0000000000c3') = 1, 'girl: a woman of the Emirates sees the women-only community of Bali');
select pg_temp.as_user('4e910000-0000-0000-0000-000000000002');
select pg_temp.check((select count(*) from public.communities where id = '4e910000-0000-0000-0000-0000000000c3') = 0, 'girl (guard): a man does not');

-- ───────── Moving: Dana goes from Dubai to Bali, and keeps everything ─────────
select pg_temp.as_user('4e910000-0000-0000-0000-000000000003');
select pg_temp.check(pg_temp.fails($q$select public.change_region('id', 'bali', false)$q$) = '22023', 'move (guard): not without the declaration');
select pg_temp.check(pg_temp.fails($q$select public.change_region('id', 'dubai', true)$q$) = '22023', 'move (guard): the city belongs to the region');
select pg_temp.check((select (r ->> 'region_id') = 'id' and (r ->> 'left_communities')::int = 0 and (r ->> 'left_activities')::int = 0
  from public.change_region('id', 'bali', true) r), 'move: Dana lives in Bali now and left nothing');
select pg_temp.as_admin();
select pg_temp.check(exists (select 1 from public.community_members where community_id = '4e910000-0000-0000-0000-0000000000c1' and user_id = '4e910000-0000-0000-0000-000000000003')
  and exists (select 1 from public.activity_participants where activity_id = '4e910000-0000-0000-0000-0000000000d1' and user_id = '4e910000-0000-0000-0000-000000000003'),
  'move: her community of the Emirates and her seat there are kept');
select pg_temp.as_user('4e910000-0000-0000-0000-000000000003');
select pg_temp.check((select count(*) from public.messages where conversation_id = '4e910000-0000-0000-0000-0000000000f2') = 1, 'move: her private chat is kept');
select pg_temp.check((select (r ->> 'region_id') = 'ae' from public.change_region('ae', 'dubai', true) r), 'move: she may move back right away');
-- The owner of a community moves too, and stays its owner.
select pg_temp.as_user('4e910000-0000-0000-0000-000000000001');
select pg_temp.check((select (r ->> 'region_id') = 'id' from public.change_region('id', 'bali', true) r)
  and exists (select 1 from public.community_members where community_id = '4e910000-0000-0000-0000-0000000000c1' and user_id = auth.uid() and role = 'owner'),
  'move: an owner moves and keeps her community');

rollback;
