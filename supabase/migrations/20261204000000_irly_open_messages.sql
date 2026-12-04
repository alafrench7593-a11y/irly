-- Owner's rule, 4 December 2026: a member may write to another member
-- without being friends first, and a profile shows the photos its owner
-- added (up to six, already stored in profiles.photo_paths).
--
--  A. who_can_message: « everyone » now means every member who may see
--     you (not blocked, your profile is not hidden from them), friends or
--     not. It becomes the default. No screen ever let a member choose this
--     setting, so every stored « matches » is the old default, not a
--     choice: it moves to « everyone ». « friends » and « nobody » keep
--     their meaning and are now offered in Settings.
--  B. open_direct: at most 20 new private chats a day with people who are
--     not your friends (a chat she answered no longer counts).
--  C. profile_photos: the photos of a profile, for whoever may see the
--     whole profile. The files themselves keep their storage rule
--     (private.can_read_profile_photo, 20261102000000).

-- ───────── A. who_can_message ─────────
alter table public.safety_settings alter column who_can_message set default 'everyone';
update public.safety_settings set who_can_message = 'everyone' where who_can_message = 'matches';

-- (Last defined in 20261005001600_irly_bug_hunt_3.)
create or replace function private.may_message(target uuid, conv uuid default null) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and target <> auth.uid()
    and not private.blocked_unchecked(auth.uid(), target)
    and (
      -- she already wrote in this chat: replying is always fine
      (conv is not null and exists (select 1 from public.messages x where x.conversation_id = conv and x.sender_id = target and x.deleted_at is null))
      or case coalesce((select s.who_can_message from public.safety_settings s where s.user_id = target), 'everyone')
        when 'nobody' then false
        when 'friends' then private.friends_unchecked(auth.uid(), target)
        when 'matches' then private.friends_unchecked(auth.uid(), target) or exists (select 1 from public.irly_matches m
          where m.removed_at is null and m.user_a = least(auth.uid(), target) and m.user_b = greatest(auth.uid(), target))
        when 'everyone' then private.friends_unchecked(auth.uid(), target) or private.profile_visible_unchecked(auth.uid(), target)
      end)
$$;
revoke all on function private.may_message(uuid, uuid) from public, anon;
grant execute on function private.may_message(uuid, uuid) to authenticated;

-- ───────── B. open_direct ─────────
-- (Last defined in 20261024009700_irly_messaging_audit.) Unchanged, plus the daily limit.
create or replace function public.open_direct(p_user uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  conv uuid;
begin
  if me is null then raise exception 'sign in required' using errcode = '42501'; end if;
  if p_user is null or p_user = me or private.blocked_unchecked(me, p_user)
     or not exists (select 1 from public.profiles where id = p_user and deleted_at is null) then
    raise exception 'not available' using errcode = 'P0002';
  end if;
  -- one chat per pair, even when both open it at the same time
  perform pg_advisory_xact_lock(hashtextextended(least(me, p_user)::text || greatest(me, p_user)::text, 0));
  select c.id into conv from public.conversations c
  where c.kind = 'direct'
    and exists (select 1 from public.conversation_members where conversation_id = c.id and user_id = me)
    and exists (select 1 from public.conversation_members where conversation_id = c.id and user_id = p_user)
  order by c.created_at, c.id
  limit 1;
  if conv is null and not private.may_message(p_user) then
    raise exception 'this member does not accept new messages from you' using errcode = '42501';
  end if;
  if conv is null and not private.friends_unchecked(me, p_user) and (
    select count(*) from public.conversations c
    join public.conversation_members mine on mine.conversation_id = c.id and mine.user_id = me
    join public.conversation_members other on other.conversation_id = c.id and other.user_id <> me
    where c.kind = 'direct' and c.created_at > now() - interval '1 day'
      and not private.friends_unchecked(me, other.user_id)
      and not exists (select 1 from public.messages x where x.conversation_id = c.id and x.sender_id = other.user_id)
  ) >= 20 then
    raise exception 'too many new conversations today' using errcode = '54000';
  end if;
  if conv is null then
    insert into public.conversations (kind) values ('direct') returning id into conv;
    insert into public.conversation_members (conversation_id, user_id) values (conv, me), (conv, p_user);
  end if;
  return conv;
end $$;
revoke all on function public.open_direct(uuid) from public, anon;
grant execute on function public.open_direct(uuid) to authenticated;

-- ───────── C. profile_photos ─────────
-- The photos of a profile, main picture first, avatars left out. Yours; or
-- those of a member whose whole profile you may see (the same test as the
-- bio in public_profile). Anyone else: an empty list, never an error that
-- would tell a hidden profile from an empty one.
create or replace function public.profile_photos(p_user uuid) returns text[]
language plpgsql stable security definer set search_path = public as $$
declare
  me uuid := auth.uid();
begin
  if me is null then raise exception 'sign in first' using errcode = '42501'; end if;
  if p_user is null
     or not exists (select 1 from public.profiles p where p.id = p_user and p.deleted_at is null)
     or (p_user <> me and private.blocked_unchecked(me, p_user)) then
    return '{}'::text[];
  end if;
  if p_user <> me and not private.visible_to(me, p_user, (select s.profile_visibility from public.safety_settings s where s.user_id = p_user)) then
    return '{}'::text[];
  end if;
  return coalesce((
    select array(select u.x from unnest(p.photo_paths) with ordinality u(x, n) where u.x not like 'irly-avatar:%' order by u.n)
    from public.profiles p where p.id = p_user), '{}'::text[]);
end $$;
revoke all on function public.profile_photos(uuid) from public, anon;
grant execute on function public.profile_photos(uuid) to authenticated;
