-- IRLY Thailand (owner, 2026-12-29): nine cities, their neighbourhoods and
-- IRLY's official communities, on the open-region model of 20261223000000
-- (a member moves freely between countries and keeps her communities, chats,
-- seats and requests).
--
--  1. Places     Thailand, its provinces, nine cities in Thai time
--                (Asia/Bangkok, UTC+7) and their neighbourhoods with their
--                GPS centre (the meeting zones of the app).
--  2. Texts      community_topics.local: a topic's name, tagline and
--                description for one city, when the country needs its own
--                words ("Discover Thailand", not "Discover the Emirates").
--                ensure_official_communities() writes them; without an entry
--                a community keeps its topic's text (Dubai unchanged). The
--                back office edits a city's own words on that city's
--                community only, and the topic's text everywhere else.
--  3. Topics     IRLY Expat, Activité, Sport, Running Club, Padel Club, Trip,
--                Network and Les Français en Thaïlande, in Bangkok (shown in
--                every Thai city: a list is for the whole country); Les
--                Français à Bangkok, Phuket, Pattaya, Chiang Mai and Koh
--                Samui, each in its city; Colocation en Thaïlande;
--                Entrepreneurs et Digital Nomads. IRLY Girl's eight, women
--                only as everywhere (girl_only, private.is_girl_eligible).
--  4. Girl list  girl_official_communities_in(p_city): IRLY Girl's list for
--                the country shown (Thailand's in Thailand, Dubai's
--                elsewhere, as before).
--
-- Every community starts with zero members: nobody is added, no member,
-- post or event is invented. Nothing is deleted; Dubai's communities, IRLY
-- Bali and IRLY Mom Community are unchanged. Idempotent.

-- ───────── 1. Places ─────────
insert into public.countries (id, name, sort) values ('th', 'Thailand', 2)
on conflict (id) do nothing;

insert into public.regions (id, country_id, name, sort) values
  ('th-bangkok', 'th', 'Bangkok', 0),
  ('th-phuket', 'th', 'Phuket', 1),
  ('th-chonburi', 'th', 'Chon Buri', 2),
  ('th-chiangmai', 'th', 'Chiang Mai', 3),
  ('th-suratthani', 'th', 'Surat Thani', 4),
  ('th-prachuap', 'th', 'Prachuap Khiri Khan', 5),
  ('th-krabi', 'th', 'Krabi', 6)
on conflict (id) do nothing;

insert into public.cities (id, region_id, name, timezone, live, sort) values
  ('bangkok', 'th-bangkok', 'Bangkok', 'Asia/Bangkok', true, 0),
  ('phuket', 'th-phuket', 'Phuket', 'Asia/Bangkok', true, 1),
  ('pattaya', 'th-chonburi', 'Pattaya', 'Asia/Bangkok', true, 2),
  ('chiangmai', 'th-chiangmai', 'Chiang Mai', 'Asia/Bangkok', true, 3),
  ('kohsamui', 'th-suratthani', 'Koh Samui', 'Asia/Bangkok', true, 4),
  ('huahin', 'th-prachuap', 'Hua Hin', 'Asia/Bangkok', true, 5),
  ('kohphangan', 'th-suratthani', 'Koh Phangan', 'Asia/Bangkok', true, 6),
  ('krabi', 'th-krabi', 'Krabi', 'Asia/Bangkok', true, 7),
  ('kohtao', 'th-suratthani', 'Koh Tao', 'Asia/Bangkok', true, 8)
on conflict (id) do nothing;

insert into public.areas (city_id, id, name, lat, lng) values
  ('bangkok', 'asok', 'Asok', 13.737, 100.561),
  ('bangkok', 'thonglor', 'Thong Lor', 13.731, 100.582),
  ('bangkok', 'ekkamai', 'Ekkamai', 13.7196, 100.5853),
  ('bangkok', 'sathon', 'Sathon', 13.721, 100.53),
  ('bangkok', 'silom', 'Silom', 13.727, 100.535),
  ('bangkok', 'siam', 'Siam', 13.7456, 100.534),
  ('bangkok', 'riverside', 'Riverside', 13.7236, 100.5145),
  ('bangkok', 'ari', 'Ari', 13.78, 100.544),
  ('phuket', 'rawai', 'Rawai', 7.772, 98.325),
  ('phuket', 'chalong', 'Chalong', 7.842, 98.339),
  ('phuket', 'bangtao', 'Bang Tao', 7.993, 98.293),
  ('phuket', 'patong', 'Patong', 7.896, 98.296),
  ('phuket', 'kata', 'Kata', 7.82, 98.298),
  ('phuket', 'oldtown', 'Phuket Old Town', 7.885, 98.389),
  ('pattaya', 'jomtien', 'Jomtien', 12.89, 100.877),
  ('pattaya', 'pratumnak', 'Pratumnak', 12.912, 100.862),
  ('pattaya', 'central', 'Central Pattaya', 12.933, 100.884),
  ('pattaya', 'naklua', 'Na Kluea', 12.973, 100.906),
  ('chiangmai', 'nimman', 'Nimman', 18.798, 98.967),
  ('chiangmai', 'oldcity', 'Old City', 18.788, 98.985),
  ('chiangmai', 'santitham', 'Santitham', 18.805, 98.978),
  ('chiangmai', 'watket', 'Wat Ket', 18.792, 99.006),
  ('kohsamui', 'lamai', 'Lamai', 9.464, 100.044),
  ('kohsamui', 'bophut', 'Bo Phut', 9.56, 100.031),
  ('kohsamui', 'chaweng', 'Chaweng', 9.53, 100.063),
  ('kohsamui', 'maenam', 'Mae Nam', 9.571, 99.995),
  ('kohsamui', 'nathon', 'Nathon', 9.537, 99.934),
  ('huahin', 'centre', 'Hua Hin Centre', 12.569, 99.958),
  ('huahin', 'nongkae', 'Nong Kae', 12.535, 99.964),
  ('huahin', 'khaotakiab', 'Khao Takiab', 12.517, 99.978),
  ('huahin', 'hinlekfai', 'Hin Lek Fai', 12.57, 99.935),
  ('kohphangan', 'thongsala', 'Thong Sala', 9.7135, 99.991),
  ('kohphangan', 'srithanu', 'Srithanu', 9.757, 99.97),
  ('kohphangan', 'haadrin', 'Haad Rin', 9.673, 100.0645),
  ('kohphangan', 'baantai', 'Baan Tai', 9.7095, 100.03),
  ('kohphangan', 'chaloklum', 'Chaloklum', 9.788, 100.03),
  ('krabi', 'aonang', 'Ao Nang', 8.032, 98.825),
  ('krabi', 'railay', 'Railay', 8.011, 98.838),
  ('krabi', 'krabitown', 'Krabi Town', 8.0863, 98.9063),
  ('krabi', 'klongmuang', 'Klong Muang', 8.056, 98.76),
  ('kohtao', 'sairee', 'Sairee', 10.0985, 99.827),
  ('kohtao', 'maehaad', 'Mae Haad', 10.088, 99.8235),
  ('kohtao', 'chalok', 'Chalok Baan Kao', 10.06, 99.832),
  ('kohtao', 'tanote', 'Tanote Bay', 10.087, 99.856)
on conflict (city_id, id) do nothing;

-- ───────── 2. Texts ─────────
alter table public.community_topics add column if not exists local jsonb not null default '{}'::jsonb;
comment on column public.community_topics.local is
  'City id -> {name, tagline, description}: the words of this topic''s community in that city, when they differ from the topic''s (IRLY Thailand). Empty: the topic''s text everywhere.';

/** Each active topic's community in each of its cities, made once, kept in step with the topic (and its words for that city). */
create or replace function private.ensure_official_communities() returns integer
language plpgsql security definer set search_path = public as $$
declare
  t public.community_topics;
  city text;
  cid uuid;
  gone timestamptz;
  conv uuid;
  made integer := 0;
  v_name text;
  v_tagline text;
  v_description text;
begin
  for t in select * from public.community_topics where active loop
    foreach city in array t.cities loop
      v_name := coalesce(t.local -> city ->> 'name', t.name);
      v_tagline := coalesce(t.local -> city ->> 'tagline', t.tagline);
      v_description := coalesce(t.local -> city ->> 'description', t.description);
      select id, retired_at into cid, gone from public.communities
      where official and topic = t.topic and city_id = city and parent_id is null and deleted_at is null;
      if cid is null then
        insert into public.communities (city_id, name, tagline, description, category_id, girl_only, created_by, official, topic)
        values (city, v_name, v_tagline, v_description, null, t.girl_only, null, true, t.topic)
        returning id into cid;
        conv := private.ensure_conversation('community', cid, v_name);
        insert into public.messages (conversation_id, sender_id, kind, body)
        values (conv, null, 'system', 'Welcome to ' || v_name || ' 👋 Introduce yourself, post your questions, tips and plans, join members'' activities or suggest your own. Be kind and help others feel welcome.');
        made := made + 1;
      elsif gone is null then
        update public.communities set name = v_name, tagline = v_tagline, description = coalesce(v_description, description)
        where id = cid and (name <> v_name or tagline is distinct from v_tagline
          or (v_description is not null and description is distinct from v_description));
      end if;
      cid := null;
      gone := null;
    end loop;
  end loop;
  return made;
end $$;
revoke all on function private.ensure_official_communities() from public, anon, authenticated;

/**
 * The back office's texts of an official topic: every city that has no
 * words of its own (Dubai), as before; a city with its own words (IRLY
 * Thailand) keeps them.
 */
create or replace function private.set_official_texts(p_topic text, p_tagline text, p_description text) returns boolean
language plpgsql security definer set search_path = public as $$
declare tag text := nullif(btrim(coalesce(p_tagline, '')), ''); body text := nullif(btrim(coalesce(p_description, '')), ''); t public.community_topics;
begin
  select * into t from public.community_topics where topic = p_topic and active for update;
  if t.topic is null then raise exception 'unknown official community' using errcode = '22023'; end if;
  if tag is not null and char_length(tag) > 140 then raise exception 'a tagline has at most 140 characters' using errcode = '22023'; end if;
  if body is null or char_length(body) not between 20 and 1500 then
    raise exception 'a description has 20 to 1500 characters' using errcode = '22023';
  end if;
  if tag is not distinct from t.tagline and body is not distinct from t.description then return false; end if;
  update public.community_topics set tagline = tag, description = body where topic = p_topic;
  update public.communities set tagline = tag, description = body
  where official and topic = p_topic and parent_id is null and deleted_at is null and not (t.local ? city_id);
  return true;
end $$;
revoke all on function private.set_official_texts(text, text, text) from public, anon, authenticated;

/** The texts of one city's official community, when that city has its own words: that community only. */
create or replace function private.set_official_local_texts(p_topic text, p_city text, p_tagline text, p_description text) returns boolean
language plpgsql security definer set search_path = public as $$
declare tag text := nullif(btrim(coalesce(p_tagline, '')), ''); body text := nullif(btrim(coalesce(p_description, '')), ''); t public.community_topics;
begin
  select * into t from public.community_topics where topic = p_topic and active for update;
  if t.topic is null or not (t.local ? p_city) then raise exception 'unknown official community' using errcode = '22023'; end if;
  if tag is not null and char_length(tag) > 140 then raise exception 'a tagline has at most 140 characters' using errcode = '22023'; end if;
  if body is null or char_length(body) not between 20 and 1500 then
    raise exception 'a description has 20 to 1500 characters' using errcode = '22023';
  end if;
  if tag is not distinct from coalesce(t.local -> p_city ->> 'tagline', t.tagline)
     and body is not distinct from coalesce(t.local -> p_city ->> 'description', t.description) then return false; end if;
  update public.community_topics
  set local = jsonb_set(local, array[p_city], (local -> p_city) || jsonb_strip_nulls(jsonb_build_object('tagline', tag, 'description', body)))
  where topic = p_topic;
  update public.communities set tagline = tag, description = body
  where official and topic = p_topic and city_id = p_city and parent_id is null and deleted_at is null;
  return true;
end $$;
revoke all on function private.set_official_local_texts(text, text, text, text) from public, anon, authenticated;

-- Same as in 20261029700000, except an official community of a city with its
-- own words (IRLY Thailand): its texts stay that city's.
create or replace function public.admin_update_community(p_id uuid, p_name text, p_tagline text, p_description text, p_reason text)
returns void language plpgsql security definer set search_path = public, private as $$
declare c public.communities; why text; changed text[] := '{}';
begin
  if not private.is_content_staff(auth.uid()) then raise exception 'IRLY content team only' using errcode = '42501'; end if;
  why := private.need_reason(p_reason);
  select * into c from public.communities where id = p_id and deleted_at is null for update;
  if c.id is null then raise exception 'this community no longer exists' using errcode = 'P0002'; end if;
  if c.official and c.topic is not null and c.parent_id is null then
    if btrim(coalesce(p_name, '')) is distinct from c.name then
      raise exception 'the names of IRLY''s official communities are fixed' using errcode = '22023';
    end if;
    if exists (select 1 from public.community_topics t where t.topic = c.topic and t.local ? c.city_id) then
      if private.set_official_local_texts(c.topic, c.city_id, p_tagline, p_description) then
        perform private.journal('official.texts_edited', null, null, 'community', p_id, why, jsonb_build_object('topic', c.topic, 'city', c.city_id));
      end if;
      return;
    end if;
    if private.set_official_texts(c.topic, p_tagline, p_description) then
      perform private.journal('official.texts_edited', null, null, 'community', p_id, why, jsonb_build_object('topic', c.topic));
    end if;
    return;
  end if;
  if char_length(btrim(coalesce(p_name, ''))) not between 3 and 60 then raise exception 'a name has 3 to 60 characters' using errcode = '22023'; end if;
  if btrim(p_name) is distinct from c.name then changed := array_append(changed, 'name'); end if;
  if nullif(btrim(coalesce(p_tagline, '')), '') is distinct from c.tagline then changed := array_append(changed, 'tagline'); end if;
  if nullif(btrim(coalesce(p_description, '')), '') is distinct from c.description then changed := array_append(changed, 'description'); end if;
  if cardinality(changed) = 0 then return; end if;
  update public.communities set name = btrim(p_name), tagline = nullif(btrim(coalesce(p_tagline, '')), ''),
    description = nullif(btrim(coalesce(p_description, '')), '') where id = p_id;
  perform private.journal('community.edited', c.created_by, null, 'community', p_id, why, jsonb_build_object('fields', to_jsonb(changed)));
end $$;
revoke all on function public.admin_update_community(uuid, text, text, text, text) from public, anon;
grant execute on function public.admin_update_community(uuid, text, text, text, text) to authenticated;

-- ───────── 3. Topics ─────────
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'IRLY Expat', 'tagline', 'Living in Thailand: share tips, languages and a sense of home.', 'description', 'A community for expats, newcomers and people living in Thailand, from Bangkok to the islands, who want to grow their social circle. Members can introduce themselves, share their experiences, swap tips and meet people who share their interests.'))
where topic = 'expats';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'IRLY Activité', 'tagline', 'Outings in Thailand: beach clubs, rooftops, restaurants, boat trips and more.', 'description', 'A community to suggest and discover outings to share in Thailand: restaurants, rooftops, the beach, beach clubs, island hopping, boat trips, night markets and other leisure. Members can suggest their own activities and invite others to join.'))
where topic = 'lifestyle';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'IRLY Sport', 'tagline', 'Play, train and stay active together in Thailand.', 'description', 'A community to find sports partners in Thailand, organise training sessions (Muay Thai, fitness, padel, football, yoga, diving, snorkelling), do physical activities together and meet people who share the same goals.'))
where topic = 'sport';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'IRLY Running Club', 'tagline', 'Run together in Thailand, from sunrise runs to race days.', 'description', 'A community for runners of every level who want to find running partners, join group runs, discover new routes in Thailand and prepare races together.'))
where topic = 'running';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'IRLY Padel Club', 'tagline', 'Find padel partners and play together in Thailand.'))
where topic = 'padel';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'IRLY Trip', 'tagline', 'Discover Thailand and its islands and travel with others.', 'description', 'A community to plan trips, weekends and excursions together in Thailand: island hopping, boat trips, hikes in the north, and to find travel companions.'))
where topic = 'trip';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'IRLY Network', 'tagline', 'Meet people interested in business and networking in Thailand.', 'description', 'A community for entrepreneurs, executives, freelancers and professionals in Thailand who want to grow their network, present their business, share their projects and create professional opportunities.'))
where topic = 'network';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'Les Français en Thaïlande', 'tagline', 'French speakers in Thailand: meetups, tips and plans in French.', 'description', 'A community for French speakers living in Thailand or newly arrived, from Bangkok to the islands, to meet, swap tips, share plans and help each other, in French.'))
where topic = 'francais';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'Girl Expat', 'tagline', 'Living in Thailand, between women: tips, friends and a sense of home.', 'description', 'A community for women who are expats, newly arrived or living in Thailand and want to grow their social circle. Members can introduce themselves, share their experiences, swap tips, discover the country and meet women who share their interests.'))
where topic = 'girl_newcomers';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'Girl Activité', 'tagline', 'Outings between women in Thailand: beach clubs, rooftops, restaurants, spas and more.', 'description', 'A community to suggest and discover outings to share between women in Thailand: restaurants, cafés, rooftops, beach clubs, spas, markets, island trips and other leisure. Members can suggest their own activities and invite other women to join.'))
where topic = 'girl_activity';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'Girl Sport', 'tagline', 'Play, train and stay active together in Thailand, between women.', 'description', 'A community for women in Thailand who want to find sports partners, organise training sessions (Muay Thai, fitness, yoga, padel), do physical activities together and meet women who share the same goals.'))
where topic = 'girl_sport';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'Girl Running Club', 'tagline', 'Run together in Thailand, between women, from sunrise runs to race days.', 'description', 'A community for women runners of every level who want to find running partners, join group runs, discover new routes in Thailand and prepare races together.'))
where topic = 'girl_running';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'Girl Padel Club', 'tagline', 'Find padel partners and play together in Thailand, between women.'))
where topic = 'girl_padel';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'Girl Trip', 'tagline', 'Discover Thailand and its islands and travel together, between women.', 'description', 'A community for women who want to plan trips, weekends and excursions together, discover Thailand and its islands, and find travel companions.'))
where topic = 'girl_trip';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || '{}'::jsonb
where topic = 'girl_network';
update public.community_topics set cities = (select array(select distinct x from unnest(cities || '{bangkok}'::text[]) x order by x)), local = local || jsonb_build_object('bangkok', jsonb_build_object('name', 'Les Françaises en Thaïlande', 'tagline', 'French-speaking women in Thailand: meetups, tips and plans in French.', 'description', 'A community for French-speaking women living in Thailand or newly arrived, to meet, swap tips, share plans and help each other, in French.'))
where topic = 'girl_francaise';

insert into public.community_topics (topic, name, tagline, emoji, match_tags, cities, girl_only, intro_first, sort, active, description, local) values
  ('francais_ville', 'Les Français à Bangkok', 'French speakers in Bangkok: meetups, tips and plans in French.', '🥐', '{lang:fr}', '{bangkok,phuket,pattaya,chiangmai,kohsamui}', false, false, 10, true, 'A community for French speakers living in Bangkok or newly arrived, to meet, swap tips, share plans and help each other, in French.',
   jsonb_build_object(
    'bangkok', jsonb_build_object('name', 'Les Français à Bangkok', 'tagline', 'French speakers in Bangkok: meetups, tips and plans in French.', 'description', 'A community for French speakers living in Bangkok or newly arrived, to meet, swap tips, share plans and help each other, in French.'),
    'phuket', jsonb_build_object('name', 'Les Français à Phuket', 'tagline', 'French speakers in Phuket: meetups, tips and plans in French.', 'description', 'A community for French speakers living in Phuket or newly arrived, to meet, swap tips, share plans and help each other, in French.'),
    'pattaya', jsonb_build_object('name', 'Les Français à Pattaya', 'tagline', 'French speakers in Pattaya: meetups, tips and plans in French.', 'description', 'A community for French speakers living in Pattaya or newly arrived, to meet, swap tips, share plans and help each other, in French.'),
    'chiangmai', jsonb_build_object('name', 'Les Français à Chiang Mai', 'tagline', 'French speakers in Chiang Mai: meetups, tips and plans in French.', 'description', 'A community for French speakers living in Chiang Mai or newly arrived, to meet, swap tips, share plans and help each other, in French.'),
    'kohsamui', jsonb_build_object('name', 'Les Français à Koh Samui', 'tagline', 'French speakers in Koh Samui: meetups, tips and plans in French.', 'description', 'A community for French speakers living in Koh Samui or newly arrived, to meet, swap tips, share plans and help each other, in French.'))),
  ('colocation', 'Colocation en Thaïlande', 'Find a flatmate or a room to share in Thailand.', '🏠', '{newcomer,type:expat,type:nomad,type:student,goal:help}', '{bangkok}', false, false, 11, true, 'A community for people looking for a flatmate, a room or a house to share in Thailand, or offering one. Members post what they are looking for, swap tips on areas and leases, and meet before deciding. Never send money before visiting and signing a lease.', '{}'::jsonb),
  ('nomads', 'Entrepreneurs et Digital Nomads', 'Entrepreneurs, freelancers and digital nomads in Thailand: coworking, projects and meetups.', '💻', '{type:nomad,type:entrepreneur,type:freelancer,interest:startups,interest:business,goal:business,goal:networking}', '{bangkok}', false, false, 12, true, 'A community for entrepreneurs, freelancers, remote workers and digital nomads living in Thailand, to find coworking spaces, share projects and opportunities, and meet people who work like them.', '{}'::jsonb)
on conflict (topic) do nothing;

select private.retire_official_communities();
select private.ensure_official_communities();

-- ───────── 4. IRLY Girl's list for the country shown ─────────
/**
 * IRLY Girl's official communities for the country of p_city, in IRLY's
 * order: one per topic, the one of that country first (else Dubai's, as
 * girl_official_communities()). Girl CEO stays in IRLY Network. Women only.
 */
create or replace function public.girl_official_communities_in(p_city text)
returns table (id uuid, topic text, name text, tagline text, emoji text, members integer, is_member boolean, city_id text, cover_path text)
language plpgsql stable security invoker set search_path = public as $$
#variable_conflict use_column
declare
  here text[] := private.city_scope(coalesce(p_city, 'dubai'));
begin
  if not private.is_girl_eligible(auth.uid()) then
    raise exception 'IRLY Girl is reserved for women' using errcode = '42501';
  end if;
  return query
  select x.id, x.topic, x.name, x.tagline, x.emoji, x.members_count, private.i_belong(x.id), x.city_id, x.cover_path
  from (
    select distinct on (t.sort, t.topic) c.id, c.topic, c.name, c.tagline, coalesce(c.emoji, t.emoji) as emoji, c.members_count,
      c.city_id, c.cover_path, t.sort
    from public.communities c
    join public.community_topics t on t.topic = c.topic and t.active and t.girl_only
    where c.official and c.deleted_at is null and c.retired_at is null and c.parent_id is null and c.girl_only
      and private.topic_space(t.topic, t.girl_only) = 'girl'
      and c.topic <> 'girl_network'
    order by t.sort, t.topic, (c.city_id = any (here)) desc, c.city_id = 'dubai' desc, c.created_at
  ) x
  order by x.sort, x.topic;
end $$;
revoke all on function public.girl_official_communities_in(text) from public, anon;
grant execute on function public.girl_official_communities_in(text) to authenticated;

-- ───────── Checks ─────────
do $$
declare x record;
begin
  if (select count(*) from public.cities c join public.regions r on c.region_id = r.id
      where r.country_id = 'th' and c.live and c.timezone = 'Asia/Bangkok'
        and c.id in ('bangkok', 'phuket', 'pattaya', 'chiangmai', 'kohsamui', 'huahin', 'kohphangan', 'krabi', 'kohtao')) <> 9 then
    raise exception 'Thailand city registry conflict';
  end if;
  if exists (select 1 from public.communities c join public.cities ci on ci.id = c.city_id join public.regions r on r.id = ci.region_id
      where r.country_id = 'th' and c.official and c.parent_id is null and c.deleted_at is null and c.retired_at is null
        and (c.name ilike '%dubai%' or c.name ilike '%dubaï%' or c.tagline ilike '%dubai%' or c.tagline ilike '%emirates%'
          or c.description ilike '%dubai%' or c.description ilike '%emirates%')) then
    raise exception 'a Thai community still reads Dubai or the Emirates';
  end if;
  for x in
    select c.city_id, c.name, c.girl_only, c.members_count from public.communities c
    join public.cities ci on ci.id = c.city_id join public.regions g on g.id = ci.region_id
    where g.country_id = 'th' and c.official and c.parent_id is null and c.deleted_at is null and c.retired_at is null
    order by c.girl_only, c.city_id, c.name
  loop
    raise notice 'IRLY Thailand: % % (women only: %), % members', x.city_id, x.name, x.girl_only, x.members_count;
  end loop;
end $$;
