-- Sharing IRLY News into chats and a community's welcome message
-- (migration 20261207000000_irly_share_news_welcome).
-- Every check fails before that migration, except those marked (guard).
-- Runs in one transaction rolled back at the end: later files see nothing of it.
-- TEST accounts only, ids e7a00000-….
--   01 Wanda  woman, IRLY Girl access, owns the open club and the women-only club
--   02 Mike   man, member of the open club
--   03 Olive  woman, member of the open club, no host rights
\set ON_ERROR_STOP 1

begin;

grant select, insert, update, delete on all tables in schema public to anon, authenticated;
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
  if not coalesce(ok, false) then raise exception 'FAIL share_news_welcome: %', label; end if;
  raise notice 'ok  %', label;
end $$;

-- The SQLSTATE a statement fails with, or null when it runs.
create or replace function pg_temp.fails(stmt text) returns text language plpgsql as $$
begin
  execute stmt;
  return null;
exception when others then
  return sqlstate;
end $$;

select pg_temp.as_admin();
insert into auth.users (id) values
  ('e7a00000-0000-0000-0000-000000000001'), ('e7a00000-0000-0000-0000-000000000002'), ('e7a00000-0000-0000-0000-000000000003');
insert into public.profiles (id, first_name, birthdate, gender, city_id) values
  ('e7a00000-0000-0000-0000-000000000001', 'Wanda', '1990-01-01', 'woman', 'dubai'),
  ('e7a00000-0000-0000-0000-000000000002', 'Mike', '1990-01-01', 'man', 'dubai'),
  ('e7a00000-0000-0000-0000-000000000003', 'Olive', '1990-01-01', 'woman', 'dubai');
insert into public.communities (id, city_id, name, category_id, girl_only, created_by) values
  ('e7a00000-0000-0000-0000-0000000000c1', 'dubai', 'ShareNews Open Club', 'sport', false, 'e7a00000-0000-0000-0000-000000000001'),
  ('e7a00000-0000-0000-0000-0000000000c2', 'dubai', 'ShareNews Women Club', 'girl', true, 'e7a00000-0000-0000-0000-000000000001');
insert into public.community_members (community_id, user_id, role) values
  ('e7a00000-0000-0000-0000-0000000000c1', 'e7a00000-0000-0000-0000-000000000001', 'owner'),
  ('e7a00000-0000-0000-0000-0000000000c1', 'e7a00000-0000-0000-0000-000000000002', 'member'),
  ('e7a00000-0000-0000-0000-0000000000c1', 'e7a00000-0000-0000-0000-000000000003', 'member'),
  ('e7a00000-0000-0000-0000-0000000000c2', 'e7a00000-0000-0000-0000-000000000001', 'owner')
on conflict (community_id, user_id) do update set role = excluded.role;
select id as open_chat from public.conversations where community_id = 'e7a00000-0000-0000-0000-0000000000c1' \gset
select id as girl_chat from public.conversations where community_id = 'e7a00000-0000-0000-0000-0000000000c2' \gset
select pg_temp.check(:'open_chat' <> '' and :'girl_chat' <> '', 'setup (guard): both communities have their chat');

-- News: n1 for everyone, n2 IRLY Girl, n3 a draft, n4 scheduled, n5 deleted.
insert into public.irly_news (id, title, status, publish_at, audience, deleted_at) values
  ('e7a00000-0000-0000-0000-0000000000a1', 'ShareNews for all', 'published', now() - interval '1 hour', 'both', null),
  ('e7a00000-0000-0000-0000-0000000000a2', 'ShareNews for women', 'published', now() - interval '1 hour', 'girl', null),
  ('e7a00000-0000-0000-0000-0000000000a3', 'ShareNews draft', 'draft', null, 'both', null),
  ('e7a00000-0000-0000-0000-0000000000a4', 'ShareNews later', 'published', now() + interval '1 day', 'both', null),
  ('e7a00000-0000-0000-0000-0000000000a5', 'ShareNews gone', 'published', now() - interval '1 hour', 'both', now());

-- ───────── 1. Sharing IRLY News ─────────
select pg_temp.as_user('e7a00000-0000-0000-0000-000000000002');
select pg_temp.check(pg_temp.fails(format($q$select public.share_to_chat(%L, 'irly_news', 'e7a00000-0000-0000-0000-0000000000a1', 'ShareNews for all')$q$, :'open_chat')) is null,
  'news: any member shares a published item into the community chat');
select pg_temp.check((select count(*) from public.messages where conversation_id = :'open_chat' and kind = 'share' and ref_type = 'irly_news'
  and ref_id = 'e7a00000-0000-0000-0000-0000000000a1') = 1, 'news: one share message pointing at the item');
select pg_temp.check(pg_temp.fails(format($q$select public.share_to_chat(%L, 'irly_news', 'e7a00000-0000-0000-0000-0000000000a2', 'x')$q$, :'open_chat')) = 'P0002',
  'news: a man cannot share (nor read) an IRLY Girl item');
select pg_temp.check(pg_temp.fails(format($q$select public.share_to_chat(%L, 'irly_news', 'e7a00000-0000-0000-0000-0000000000a3', 'x')$q$, :'open_chat')) = 'P0002',
  'news: nor a draft');
select pg_temp.check(pg_temp.fails(format($q$select public.share_to_chat(%L, 'irly_news', 'e7a00000-0000-0000-0000-0000000000a4', 'x')$q$, :'open_chat')) = 'P0002',
  'news: nor an item not yet published');
select pg_temp.check(pg_temp.fails(format($q$select public.share_to_chat(%L, 'irly_news', 'e7a00000-0000-0000-0000-0000000000a5', 'x')$q$, :'open_chat')) = 'P0002',
  'news: nor a deleted one');
select pg_temp.check(pg_temp.fails(format($q$select public.share_to_chat(%L, 'irly_news', 'e7a00000-0000-0000-0000-0000000000a1', 'x')$q$, :'girl_chat')) is not null,
  'news (guard): nor into a chat he is not in');

select pg_temp.as_user('e7a00000-0000-0000-0000-000000000001');
select pg_temp.check(pg_temp.fails(format($q$select public.share_to_chat(%L, 'irly_news', 'e7a00000-0000-0000-0000-0000000000a2', 'ShareNews for women')$q$, :'open_chat')) = '42501',
  'news: an IRLY Girl item never goes into a mixed chat, even from a woman');
select pg_temp.check(pg_temp.fails(format($q$insert into public.messages (conversation_id, sender_id, kind, body, ref_type, ref_id)
  values (%L, auth.uid(), 'share', 'x', 'irly_news', 'e7a00000-0000-0000-0000-0000000000a2')$q$, :'open_chat')) is not null,
  'news: … nor by writing the message directly');
select pg_temp.check(pg_temp.fails(format($q$select public.share_to_chat(%L, 'irly_news', 'e7a00000-0000-0000-0000-0000000000a2', 'ShareNews for women')$q$, :'girl_chat')) is null,
  'news: it goes into an IRLY Girl chat');
select pg_temp.check(pg_temp.fails(format($q$select public.share_to_chat(%L, 'irly_news', 'e7a00000-0000-0000-0000-0000000000a1', 'ShareNews for all')$q$, :'girl_chat')) is null,
  'news: an item for everyone goes there too');

-- ───────── 2. The welcome message ─────────
select pg_temp.check((select public.community_update_info('e7a00000-0000-0000-0000-0000000000c1', p_welcome => '  Welcome! Say hi in the chat.  '))
  = jsonb_build_object('name', 'ShareNews Open Club', 'tagline', null, 'description', null, 'rules', null, 'welcome', 'Welcome! Say hi in the chat.'),
  'welcome: the owner writes it (trimmed)');
select pg_temp.check((select public.community_update_info('e7a00000-0000-0000-0000-0000000000c1', p_tagline => 'Every week'))
  ->> 'welcome' = 'Welcome! Say hi in the chat.', 'welcome: kept when another field changes');
select pg_temp.check(pg_temp.fails($q$select public.community_update_info('e7a00000-0000-0000-0000-0000000000c1', p_welcome => repeat('x', 601))$q$) = '22023',
  'welcome: 600 characters at most');
select pg_temp.as_user('e7a00000-0000-0000-0000-000000000003');
select pg_temp.check((select welcome from public.communities where id = 'e7a00000-0000-0000-0000-0000000000c1') = 'Welcome! Say hi in the chat.',
  'welcome: members read it');
select pg_temp.check(pg_temp.fails($q$select public.community_update_info('e7a00000-0000-0000-0000-0000000000c1', p_welcome => 'mine')$q$) = '42501',
  'welcome: a member without settings rights cannot write it');
select pg_temp.as_user('e7a00000-0000-0000-0000-000000000001');
select pg_temp.check((select public.community_update_info('e7a00000-0000-0000-0000-0000000000c1', p_welcome => '')) ? 'welcome' = false,
  'welcome: an empty text removes it');
select pg_temp.as_admin();
select pg_temp.check((select welcome is null from public.communities where id = 'e7a00000-0000-0000-0000-0000000000c1'), 'welcome: removed');
select pg_temp.check((select count(*) from public.community_audit where community_id = 'e7a00000-0000-0000-0000-0000000000c1'
  and action = 'community.edit' and meta -> 'fields' ? 'welcome') = 2, 'welcome: its changes are journaled');

rollback;
