-- Two additions, nothing removed or rewritten in place:
-- 1. An IRLY News item (public.irly_news, the team's news) can be shared into
--    a chat, a community's chat included, as any other shared thing: one
--    'share' message pointing at the item. Only an item the sender may read
--    now (published, its time reached, not deleted; an IRLY Girl item only
--    for an IRLY Girl member), and an IRLY Girl item only into an IRLY Girl
--    chat (the existing messages_girl_ref_guard, through girl_target).
-- 2. A community's welcome message (communities.welcome), written by its
--    owner or a co-admin with settings through community_update_info, shown
--    first in « About ». 600 characters at most.

-- ───────── 1. Sharing IRLY News ─────────

/** Can the caller read this IRLY News item now? (The table is closed to the API.) */
create or replace function private.irly_news_visible(p_id uuid) returns boolean
language sql stable security definer set search_path = public, private as $$
  select exists (select 1 from public.irly_news n where n.id = p_id and private.news_visible_to(n, auth.uid()))
$$;
revoke all on function private.irly_news_visible(uuid) from public, anon;
grant execute on function private.irly_news_visible(uuid) to authenticated;

alter table public.shares drop constraint if exists shares_type_check;
alter table public.shares add constraint shares_type_check check (target_type in
  ('irl_post', 'activity', 'community', 'community_post', 'comment', 'profile', 'place', 'catalog', 'news', 'irly_news'));

-- Last defined in 20261024009600_irly_content_delete (plan setting of 20261121000000_irly_scale). One more type.
create or replace function private.can_see(p_type text, p_id text)
returns boolean
language plpgsql stable set search_path = public set plan_cache_mode to force_generic_plan as $$
begin
  if p_type in ('place', 'catalog') then
    return p_id is not null and char_length(p_id) between 1 and 120;
  end if;
  if not private.is_uuid(p_id) then
    return false;
  end if;
  return case p_type
    when 'irl_post' then exists (select 1 from public.irl_posts where id = p_id::uuid)
    when 'activity' then exists (select 1 from public.activities where id = p_id::uuid)
    when 'community' then exists (select 1 from public.communities where id = p_id::uuid)
    -- Removed: its author (and its moderators) still read it, nobody adds to it.
    when 'community_post' then exists (select 1 from public.community_posts where id = p_id::uuid and deleted_at is null)
    when 'comment' then exists (select 1 from public.comments where id = p_id::uuid and deleted_at is null)
    when 'news' then exists (select 1 from public.news_articles where id = p_id::uuid)
    when 'irly_news' then private.irly_news_visible(p_id::uuid)
    when 'profile' then exists (select 1 from public.profiles_public where id = p_id::uuid)
      and not private.is_blocked(auth.uid(), p_id::uuid)
      and (p_id::uuid = auth.uid() or private.discoverable(p_id::uuid))
    else false
  end;
end $$;

-- Last defined in 20261025000100_irly_girl_isolation (plan setting of 20261121000000_irly_scale).
-- An IRLY Girl news item is IRLY Girl content: messages_girl_ref_guard keeps it out of other chats.
create or replace function private.girl_target(p_type text, p_id text)
returns boolean
language plpgsql stable security definer set search_path = public set plan_cache_mode to force_generic_plan as $$
begin
  if not private.is_uuid(p_id) then return false; end if;
  return case p_type
    when 'activity' then coalesce((select a.girl_only from public.activities a where a.id = p_id::uuid), false)
    when 'community' then coalesce((select c.girl_only from public.communities c where c.id = p_id::uuid), false)
    when 'community_post' then coalesce((select c.girl_only from public.community_posts p join public.communities c on c.id = p.community_id where p.id = p_id::uuid), false)
    when 'irl_post' then coalesce((select p.app_scope = 'irly_girl' or coalesce(c.girl_only, false)
                                   from public.irl_posts p left join public.communities c on c.id = p.community_id where p.id = p_id::uuid), false)
    -- (A comment never targets a comment: comments_target_type_check.)
    when 'comment' then coalesce((select private.girl_target(k.target_type, k.target_id)
                                  from public.comments k where k.id = p_id::uuid and k.target_type <> 'comment'), false)
    when 'irly_news' then coalesce((select n.audience = 'girl' from public.irly_news n where n.id = p_id::uuid), false)
    else false
  end;
end $$;

-- ───────── 2. A community's welcome message ─────────

alter table public.communities add column if not exists welcome text;
alter table public.communities drop constraint if exists communities_welcome_length;
alter table public.communities add constraint communities_welcome_length check (welcome is null or char_length(welcome) <= 600);

-- Last defined in 20261108000000_irly_community_space, one more field. The
-- old five-argument version is replaced (not kept beside it: two versions
-- would make a call by name ambiguous); every earlier call still works, the
-- new argument defaults to « unchanged ». The answer keeps its shape and
-- carries 'welcome' only when there is one.
drop function if exists public.community_update_info(uuid, text, text, text, text);
create or replace function public.community_update_info(p_community uuid, p_name text default null, p_tagline text default null,
  p_description text default null, p_rules text default null, p_welcome text default null)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  r jsonb;
  c public.communities;
  v_name text;
  v_tagline text;
  v_description text;
  v_rules text;
  v_welcome text;
  changed text[] := '{}';
begin
  r := private.community_act(p_community);
  if not coalesce((r ->> 'can_settings')::boolean, false) then
    raise exception 'only the owner or a co-admin in charge of settings can edit the community' using errcode = '42501';
  end if;
  select * into c from public.communities where id = p_community for update;
  v_name := coalesce(btrim(p_name), c.name);
  v_tagline := case when p_tagline is null then c.tagline else nullif(btrim(p_tagline), '') end;
  v_description := case when p_description is null then c.description else nullif(btrim(p_description), '') end;
  v_rules := case when p_rules is null then c.rules else nullif(btrim(p_rules), '') end;
  v_welcome := case when p_welcome is null then c.welcome else nullif(btrim(p_welcome), '') end;
  if char_length(v_name) not between 3 and 60 then
    raise exception 'a name has 3 to 60 characters' using errcode = '22023';
  end if;
  if v_rules is not null and char_length(v_rules) > 4000 then
    raise exception 'rules have 4000 characters at most' using errcode = '22023';
  end if;
  if v_welcome is not null and char_length(v_welcome) > 600 then
    raise exception 'a welcome message has 600 characters at most' using errcode = '22023';
  end if;
  -- IRLY's official communities: the name and texts are IRLY's (admin_official_texts).
  if c.official and c.topic is not null and c.parent_id is null then
    if v_name is distinct from c.name then
      raise exception 'the names of IRLY''s official communities are fixed' using errcode = '22023';
    end if;
    if v_tagline is distinct from c.tagline or v_description is distinct from c.description or v_welcome is distinct from c.welcome then
      raise exception 'the texts of IRLY''s official communities are set by IRLY' using errcode = '22023';
    end if;
  end if;
  if v_name is distinct from c.name then changed := array_append(changed, 'name'); end if;
  if v_tagline is distinct from c.tagline then changed := array_append(changed, 'tagline'); end if;
  if v_description is distinct from c.description then changed := array_append(changed, 'description'); end if;
  if v_rules is distinct from c.rules then changed := array_append(changed, 'rules'); end if;
  if v_welcome is distinct from c.welcome then changed := array_append(changed, 'welcome'); end if;
  if cardinality(changed) > 0 then
    -- Through the table's own guards (reserved names, text limits, sanctions).
    update public.communities set name = v_name, tagline = v_tagline, description = v_description, rules = v_rules, welcome = v_welcome
    where id = p_community;
    perform private.community_log(p_community, 'community.edit', null, p_community, null,
      jsonb_build_object('fields', to_jsonb(changed)));
  end if;
  return jsonb_build_object('name', v_name, 'tagline', v_tagline, 'description', v_description, 'rules', v_rules)
    || case when v_welcome is null then '{}'::jsonb else jsonb_build_object('welcome', v_welcome) end;
end $$;
revoke all on function public.community_update_info(uuid, text, text, text, text, text) from public, anon;
grant execute on function public.community_update_info(uuid, text, text, text, text, text) to authenticated;
