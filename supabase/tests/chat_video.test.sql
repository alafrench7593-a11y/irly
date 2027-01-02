-- 20270102100000: videos in chats. A member sends a video with its preview, both
-- from their own folder; photos and the other kinds of message are unchanged.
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
  if not coalesce(ok, false) then raise exception 'FAIL chat_video: %', label; end if;
  raise notice 'ok  %', label;
end $$;
-- True when the statement is refused.
create or replace function pg_temp.refused(q text) returns boolean language plpgsql as $$
begin
  execute q;
  return false;
exception when others then
  return true;
end $$;

select pg_temp.as_admin();
insert into auth.users (id) values ('c4e10000-0000-0000-0000-0000000000a1'), ('c4e10000-0000-0000-0000-0000000000a2');
insert into public.profiles (id, first_name, birthdate, gender, city_id) values
  ('c4e10000-0000-0000-0000-0000000000a1', 'Nora', '1994-01-01', 'woman', 'dubai'),
  ('c4e10000-0000-0000-0000-0000000000a2', 'Adam', '1990-01-01', 'man', 'dubai');
insert into public.communities (id, city_id, name, created_by, girl_only, category_id) values
  ('c4e10000-0000-0000-0000-0000000000f1', 'dubai', 'c4e marina runners', 'c4e10000-0000-0000-0000-0000000000a2', false, 'sport');
insert into public.community_members (community_id, user_id, role) values
  ('c4e10000-0000-0000-0000-0000000000f1', 'c4e10000-0000-0000-0000-0000000000a2', 'owner'),
  ('c4e10000-0000-0000-0000-0000000000f1', 'c4e10000-0000-0000-0000-0000000000a1', 'member');
select private.ensure_conversation('community', 'c4e10000-0000-0000-0000-0000000000f1', 'c4e marina runners');
create temp table c4e as select id as conv from public.conversations where community_id = 'c4e10000-0000-0000-0000-0000000000f1';
grant select on c4e to authenticated;

select pg_temp.as_user('c4e10000-0000-0000-0000-0000000000a1');
insert into public.messages (id, conversation_id, sender_id, kind, body, media_path, thumb_path)
select 'c4e10000-0000-0000-0000-0000000000b1', conv, 'c4e10000-0000-0000-0000-0000000000a1', 'video', 'Video',
  'c4e10000-0000-0000-0000-0000000000a1/c4e10000-0000-0000-0000-0000000000b1.mp4',
  'c4e10000-0000-0000-0000-0000000000a1/c4e10000-0000-0000-0000-0000000000b1-poster.jpg' from c4e;
select pg_temp.check((select kind = 'video' and thumb_path like '%-poster.jpg' from public.messages where id = 'c4e10000-0000-0000-0000-0000000000b1'),
  'a member sends a video with its preview');

select pg_temp.check(pg_temp.refused($q$
  insert into public.messages (conversation_id, sender_id, kind, body) select conv, 'c4e10000-0000-0000-0000-0000000000a1', 'video', 'Video' from c4e
$q$), 'a video message without its video is refused');
select pg_temp.check(pg_temp.refused($q$
  insert into public.messages (conversation_id, sender_id, kind, body, media_path, thumb_path) select conv, 'c4e10000-0000-0000-0000-0000000000a1', 'video', 'Video',
    'c4e10000-0000-0000-0000-0000000000a1/v2.mp4', 'c4e10000-0000-0000-0000-0000000000a2/stolen.jpg' from c4e
$q$), 'a preview from someone else''s folder is refused');
select pg_temp.check(pg_temp.refused($q$
  insert into public.messages (conversation_id, sender_id, kind, body, media_path, thumb_path) select conv, 'c4e10000-0000-0000-0000-0000000000a1', 'photo', 'Photo',
    'c4e10000-0000-0000-0000-0000000000a1/p1.jpg', 'c4e10000-0000-0000-0000-0000000000a1/p1-poster.jpg' from c4e
$q$), 'a photo takes no preview');
select pg_temp.check(pg_temp.refused($q$
  update public.messages set thumb_path = 'c4e10000-0000-0000-0000-0000000000a1/other.jpg' where id = 'c4e10000-0000-0000-0000-0000000000b1'
$q$), 'a sent video''s preview cannot be swapped');

insert into public.messages (id, conversation_id, sender_id, kind, body, media_path)
select 'c4e10000-0000-0000-0000-0000000000b2', conv, 'c4e10000-0000-0000-0000-0000000000a1', 'photo', 'Photo',
  'c4e10000-0000-0000-0000-0000000000a1/c4e10000-0000-0000-0000-0000000000b2.jpg' from c4e;
insert into public.messages (id, conversation_id, sender_id, body)
select 'c4e10000-0000-0000-0000-0000000000b3', conv, 'c4e10000-0000-0000-0000-0000000000a1', 'hello' from c4e;
select pg_temp.check((select count(*) = 2 from public.messages where id in ('c4e10000-0000-0000-0000-0000000000b2', 'c4e10000-0000-0000-0000-0000000000b3')),
  'photos and texts are sent as before');

select pg_temp.as_user('c4e10000-0000-0000-0000-0000000000a2');
select pg_temp.check((select media_path is not null and thumb_path is not null from public.messages where id = 'c4e10000-0000-0000-0000-0000000000b1'),
  'another member of the chat sees the video and its preview');

select pg_temp.as_admin();
select pg_temp.check(private.photo_in_use('chat-media', 'c4e10000-0000-0000-0000-0000000000a1/c4e10000-0000-0000-0000-0000000000b1-poster.jpg')
  and private.photo_in_use('chat-media', 'c4e10000-0000-0000-0000-0000000000a1/c4e10000-0000-0000-0000-0000000000b1.mp4')
  and not private.photo_in_use('chat-media', 'c4e10000-0000-0000-0000-0000000000a1/unknown.jpg'),
  'the purge keeps a video and its preview while the message exists');

do $$
begin
  if exists (select 1 from information_schema.tables where table_schema = 'storage' and table_name = 'buckets') then
    perform pg_temp.check((select 'video/mp4' = any (allowed_mime_types) and 'image/jpeg' = any (allowed_mime_types) and file_size_limit = 26214400
      from storage.buckets where id = 'chat-media'), 'chat-media takes videos up to 25 MB, and photos as before');
  end if;
end $$;

rollback;
