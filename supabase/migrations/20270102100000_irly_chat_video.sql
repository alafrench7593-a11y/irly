-- Videos in chats: a member sends a short video (60 s, 25 MB at most, MP4 or MOV),
-- the same way as a photo. Nothing existing changes: photos, the other kinds of
-- message, who can read a chat and who can write in it stay exactly as they were.
--
--  1. messages: a new kind 'video' (its file in media_path) and a preview still
--     (thumb_path), both in the sender's own folder of "chat-media" and never swapped
--     (the preview joins the columns frozen once a message is sent).
--  2. "chat-media": MP4 and MOV accepted as well as the image formats, up to 25 MB
--     (the same limit as videos in posts). Only the sender's own folder can be written.
--  3. Reading: a member of the chat can read the preview as well as the video.
--  4. Purge and cleanup know the preview: a preview in use is never deleted, and the
--     chat files of a deleted activity include the previews.
--  5. The staff view of an official IRLY Girl chat lists videos like photos.

alter table public.messages add column if not exists thumb_path text;

alter table public.messages drop constraint if exists messages_kind_check;
alter table public.messages add constraint messages_kind_check
  check (kind in ('text', 'system', 'starter', 'activity', 'location', 'photo', 'share', 'video'));

alter table public.messages drop constraint if exists messages_media_shape;
alter table public.messages add constraint messages_media_shape check (
  (media_path is null or (kind in ('photo', 'video') and media_path ~ '^[0-9a-f-]{36}/[A-Za-z0-9._-]{1,80}$'))
  and (thumb_path is null or (kind = 'video' and thumb_path ~ '^[0-9a-f-]{36}/[A-Za-z0-9._-]{1,80}$'))
);

-- Every column of a sent message but deleted_at stays frozen (20261109100000): the preview too.
drop trigger if exists messages_edit_guard on public.messages;
create trigger messages_edit_guard before update on public.messages
for each row execute function private.edit_guard(
  'id', 'conversation_id', 'sender_id', 'kind', 'created_at', 'ref_type', 'ref_id', 'body',
  'reply_to', 'edited_at', 'media_path', 'as_irly', 'thumb_path');

create index if not exists messages_thumb_path_idx on public.messages (thumb_path) where thumb_path is not null;

-- The same rule as before, with 'video' among the kinds a member may send.
drop policy if exists messages_send on public.messages;
create policy messages_send on public.messages for insert to authenticated
with check (
  sender_id = auth.uid()
  and kind = any (array['text', 'activity', 'location', 'photo', 'share', 'video'])
  and private.is_member(conversation_id)
  and not exists (
    select 1 from public.conversations c join public.conversation_members m on m.conversation_id = c.id
    where c.id = messages.conversation_id and c.kind = any (array['direct', 'match']) and m.user_id <> auth.uid()
      and ((c.kind = any (array['direct', 'match']) and private.is_blocked(auth.uid(), m.user_id))
        or (c.kind = 'direct' and not private.may_message(m.user_id, c.id)))
  )
);

CREATE OR REPLACE FUNCTION private.message_media_guard()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
begin
  if new.media_path is not null and split_part(new.media_path, '/', 1) <> coalesce(new.sender_id::text, '') then
    raise exception 'the photo must be one of your own uploads' using errcode = '42501';
  end if;
  if new.thumb_path is not null and split_part(new.thumb_path, '/', 1) <> coalesce(new.sender_id::text, '') then
    raise exception 'the video preview must be one of your own uploads' using errcode = '42501';
  end if;
  if tg_op = 'UPDATE' and (new.media_path is distinct from old.media_path or new.thumb_path is distinct from old.thumb_path) then
    raise exception 'a sent photo cannot be swapped' using errcode = '42501';
  end if;
  return new;
end $function$;

CREATE OR REPLACE FUNCTION private.message_photo_guard()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
begin
  if new.kind = 'photo' and new.media_path is null then
    raise exception 'a photo message needs its photo' using errcode = '23514';
  end if;
  if new.kind = 'video' and new.media_path is null then
    raise exception 'a video message needs its video' using errcode = '23514';
  end if;
  return new;
end $function$;

CREATE OR REPLACE FUNCTION private.photo_in_use(p_bucket text, p_name text)
 RETURNS boolean
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'private'
AS $function$
begin
  if p_name is null then return false; end if;
  return case p_bucket
    when 'activity-photos' then
      exists (select 1 from public.communities where cover_path in (p_name, private.cover_original(p_name)))
      or exists (select 1 from public.activities where cover_path in (p_name, private.cover_original(p_name)))
      or exists (select 1 from public.conversations where photo_path in (p_name, private.cover_original(p_name)))
    when 'app-photos' then exists (select 1 from public.app_photo_overrides where storage_path = p_name)
    when 'profile-photos' then
      exists (select 1 from public.profiles p, unnest(p.photo_paths) x where p_name in (x, private.photo_thumb(x)))
    when 'match-photos' then exists (select 1 from public.irly_match_profiles where p_name = any (photo_paths))
    when 'post-media' then exists (
      select 1 from public.community_posts p
      where (p.media_paths @> array[p_name] or p.thumb_path = p_name)
        and (p.deleted_at is null or private.is_held('community_post', p.id)
          or exists (select 1 from public.reports r where r.target_kind = 'community_post' and r.target_id = p.id)))
    when 'irl-media' then exists (select 1 from public.irl_posts where media_path = p_name or thumb_path = p_name)
    when 'chat-media' then exists (select 1 from public.messages where media_path = p_name or thumb_path = p_name)
    else true
  end;
end $function$;

CREATE OR REPLACE FUNCTION private.queue_activity_chat_media(p_activity uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'private'
AS $function$
declare
  f text;
begin
  for f in
    select distinct x from public.messages m cross join lateral (values (m.media_path), (m.thumb_path)) v(x)
    join public.conversations c on c.id = m.conversation_id
    where c.activity_id = p_activity and x is not null
      and not exists (select 1 from public.reports r where r.target_kind = 'message' and r.target_id = m.id)
  loop
    perform private.queue_removed_file('chat-media', f);
  end loop;
end $function$;

CREATE OR REPLACE FUNCTION public.staff_girl_chat(p_community uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'private'
AS $function$
declare
  c public.communities;
  conv uuid;
begin
  c := private.staff_girl_community_row(p_community);
  if not c.official then raise exception 'IRLY speaks only in its official communities' using errcode = '42501'; end if;
  perform private.staff_girl_need('chat', c.id);
  select v.id into conv from public.conversations v where v.community_id = c.id and v.kind = 'community';
  return coalesce((
    select jsonb_agg(x.j order by x.created_at) from (
      select m.created_at, jsonb_build_object('id', m.id, 'created_at', m.created_at, 'kind', m.kind,
        'first_name', case when m.sender_id is null then 'IRLY' else pr.first_name end,
        'as_irly', m.as_irly, 'body', case when m.kind in ('photo', 'video') then null else m.body end) as j
      from public.messages m left join public.profiles pr on pr.id = m.sender_id
      where m.conversation_id = conv and m.deleted_at is null and m.kind in ('text', 'photo', 'video', 'activity', 'location', 'share')
      order by m.created_at desc
      limit 50) x), '[]'::jsonb);
end $function$;

do $$
begin
  if exists (select 1 from information_schema.schemata where schema_name = 'storage') then
    update storage.buckets
      set file_size_limit = 26214400,
          allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/avif', 'video/mp4', 'video/quicktime']
      where id = 'chat-media';
    execute 'drop policy if exists chat_media_read on storage.objects';
    execute $p$
      create policy chat_media_read on storage.objects for select to authenticated
      using (bucket_id = 'chat-media' and (
        (storage.foldername(name))[1] = auth.uid()::text
        or exists (select 1 from public.messages m where (m.media_path = name or m.thumb_path = name) and m.deleted_at is null and private.is_member(m.conversation_id))
      ))
    $p$;
  end if;
end $$;
