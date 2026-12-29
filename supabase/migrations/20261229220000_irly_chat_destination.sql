-- Messages by destination (the owner, 2026-12-29): « if I am in Bali but
-- have a Dubai account, the app must sort both so I reach every message ».
--
-- The inbox already lists every chat of the member, wherever they are; it
-- now also tells each community or activity chat's destination
-- (ref_country: ae for the Emirates, id for Bali, th for Thailand), so the
-- app sorts them by destination. A private chat has none: it is shown in
-- every destination. Same rows, same order, same read rules and unread
-- counts as 20261110100000_irly_chat_universe; an app without this update
-- ignores the new column. Idempotent.

-- The return type changes (one more column): dropped and created again, with its grants.
drop function if exists public.my_conversations();
create function public.my_conversations()
returns table (conversation_id uuid, kind text, title text, other_user_id uuid, other_name text, last_body text, last_sender uuid,
  last_at timestamptz, unread integer, ref_id uuid, other_photo text, photo_path text, photo_bucket text, members integer,
  last_kind text, last_sender_name text, archived boolean,
  universe text, women_only boolean, ref_topic text, ref_category text, ref_sub text, ref_place text, ref_country text)
language sql stable security definer set search_path = public as $$
  select
    c.id,
    c.kind,
    coalesce(com.name, act.title, c.title, other.first_name, 'IRLY'),
    other.id,
    other.first_name,
    lm.body,
    lm.sender_id,
    coalesce(lm.created_at, c.created_at),
    (select count(*)::int from (
       select 1 from public.messages x
       where x.conversation_id = c.id and x.deleted_at is null
         and x.sender_id is distinct from auth.uid()
         and x.created_at > greatest(coalesce(me.last_read_at, 'epoch'::timestamptz), coalesce(me.cleared_at, 'epoch'::timestamptz))
         and (x.sender_id is null or x.sender_id <> all (array(
           select b.blocked_id from public.blocks b where b.blocker_id = auth.uid()
           union all select b.blocker_id from public.blocks b where b.blocked_id = auth.uid())))
         and not exists (select 1 from public.message_hides h where h.user_id = auth.uid() and h.message_id = x.id)
       limit 100
     ) u),
    coalesce(c.activity_id, c.community_id, c.match_id),
    other.photo,
    coalesce(com.cover_path, c.photo_path, act.cover_path),
    case when coalesce(com.cover_path, c.photo_path, act.cover_path) is null then null else 'activity-photos' end,
    (select count(*)::int from public.conversation_members x where x.conversation_id = c.id),
    lm.kind,
    lm.first_name,
    me.archived_at is not null,
    -- The universe (null: a private chat, shared by every universe) and the women-only side.
    case when c.community_id is not null or c.activity_id is not null then private.conversation_universe(c.id) end,
    coalesce(com.girl_only, actcom.girl_only, act.girl_only, false),
    coalesce(com.topic, actcom.topic),
    coalesce(com.category_id, act.category_id),
    act.sub_id,
    act.place_name,
    -- Its destination (ae, id, th): the community's city, else the activity's. Null: a private chat, every destination.
    private.country_of(coalesce(com.city_id, act.city_id))
  from public.conversation_members me
  join public.conversations c on c.id = me.conversation_id
  left join public.communities com on com.id = c.community_id
  left join public.activities act on act.id = c.activity_id
  left join public.communities actcom on actcom.id = act.community_id
  left join lateral (
    select p.id, p.first_name, p.photo_paths[1] as photo from public.conversation_members o
    join public.profiles p on p.id = o.user_id
    where o.conversation_id = c.id and o.user_id <> auth.uid() and c.kind in ('direct', 'match')
    limit 1
  ) other on true
  left join lateral (
    select m.body, m.sender_id, m.created_at, m.kind, sp.first_name from public.messages m
    left join public.profiles sp on sp.id = m.sender_id
    where m.conversation_id = c.id and m.deleted_at is null
      and (m.sender_id is null or not private.blocked_unchecked(auth.uid(), m.sender_id))
      and m.created_at > coalesce(me.cleared_at, '-infinity'::timestamptz)
      and not exists (select 1 from public.message_hides h where h.user_id = auth.uid() and h.message_id = m.id)
    order by m.created_at desc limit 1
  ) lm on true
  where me.user_id = auth.uid()
    and not (c.kind in ('direct', 'match') and other.id is not null and private.blocked_unchecked(auth.uid(), other.id))
    and (me.cleared_at is null or lm.created_at is not null)
    -- IRLY Girl chats (Match, girls-only community or activity) only with IRLY Girl access.
    and ((select private.is_girl_eligible())
         or not (c.kind = 'match' or coalesce(com.girl_only, false) or coalesce(act.girl_only, false) or coalesce(actcom.girl_only, false)))
    -- A removed group's chat (groups were removed on 2026-11-06).
    and not (com.parent_id is not null and com.deleted_at is not null)
    -- Group chats were removed on 2026-11-06 (kept, never listed).
    and not exists (select 1 from private.removed_group_chats g where g.conversation_id = c.id)
  order by coalesce(lm.created_at, c.created_at) desc
$$;
revoke all on function public.my_conversations() from public, anon;
grant execute on function public.my_conversations() to authenticated;
