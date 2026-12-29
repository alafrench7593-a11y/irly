-- IRLY Thailand (migrations 20261229120000_irly_thailand and
-- 20261229180000_irly_thailand_phuket): nine cities on record, Phuket the only
-- open one, their neighbourhoods, IRLY's official communities with Thailand's
-- own words, IRLY Girl for women only, and a free move between countries.
--   e1 Theo  man, Dubai, member of IRLY Expat (Dubai)
--   e2 Lina  woman, Phuket (verified), French speaker
--   e3 Max   content staff
-- TEST accounts only, ids prefixed d0e10000-…. Everything is rolled back.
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
  if not coalesce(ok, false) then
    raise exception 'FAIL thailand: %', label;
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

create temp view thai as
  select c.* from public.communities c join public.cities ci on ci.id = c.city_id join public.regions r on r.id = ci.region_id
  where r.country_id = 'th' and c.official and c.parent_id is null and c.deleted_at is null and c.retired_at is null;
grant select on thai to authenticated;

-- ───────── 1. Places ─────────
select pg_temp.as_admin();
select pg_temp.check((select array_agg(c.id order by c.sort) from public.cities c join public.regions r on r.id = c.region_id where r.country_id = 'th')
  = array['bangkok', 'phuket', 'pattaya', 'chiangmai', 'kohsamui', 'huahin', 'kohphangan', 'krabi', 'kohtao'], 'nine Thai cities');
select pg_temp.check((select bool_and(c.timezone = 'Asia/Bangkok') from public.cities c join public.regions r on r.id = c.region_id where r.country_id = 'th'),
  'all in Thai time');
select pg_temp.check((select array_agg(c.id) from public.cities c join public.regions r on r.id = c.region_id where r.country_id = 'th' and c.live) = array['phuket'],
  'Phuket is the only open Thai city (20261229180000)');
select pg_temp.check((select count(*) from public.areas where city_id in ('bangkok', 'phuket', 'pattaya', 'chiangmai', 'kohsamui', 'huahin', 'kohphangan', 'krabi', 'kohtao')
    and lat between 5 and 21 and lng between 97 and 106) = 44, 'their 44 neighbourhoods, each with its GPS centre in Thailand');
select pg_temp.check(private.country_of('kohtao') = 'th' and private.city_scope('krabi') @> array['bangkok', 'kohtao'], 'a Thai city lists for the whole country');

-- ───────── 2. Official communities ─────────
select pg_temp.check((select count(*) from thai) = 19 and (select bool_and(city_id = 'phuket') from thai), 'IRLY Thailand: 19 official communities, all in Phuket');
select pg_temp.check((select count(*) from public.communities where official and topic = 'francais_ville' and city_id in ('bangkok', 'pattaya', 'chiangmai', 'kohsamui')
    and retired_at is not null and deleted_at is null) = 4, 'Les Français à Bangkok, Pattaya, Chiang Mai, Koh Samui: retired, kept');
select pg_temp.check((select array_agg(name order by name collate "C") from thai where not girl_only)
  = array['Colocation en Thaïlande', 'Entrepreneurs et Digital Nomads', 'IRLY Activité', 'IRLY Expat', 'IRLY Network', 'IRLY Padel Club', 'IRLY Running Club',
    'IRLY Sport', 'IRLY Trip', 'Les Français en Thaïlande', 'Les Français à Phuket'], 'IRLY''s eleven, open to everyone');
select pg_temp.check((select array_agg(name order by name collate "C") from thai where girl_only)
  = array['Girl Activité', 'Girl CEO', 'Girl Expat', 'Girl Padel Club', 'Girl Running Club', 'Girl Sport', 'Girl Trip', 'Les Françaises en Thaïlande'],
  'IRLY Girl''s eight, women only');
select pg_temp.check((select bool_and(girl_only) from thai where topic like 'girl\_%') and (select bool_and(not girl_only) from thai where topic not like 'girl\_%'),
  'women only exactly where IRLY Girl is');
select pg_temp.check((select city_id from thai where topic = 'francais_ville' and name = 'Les Français à Phuket') = 'phuket', 'Les Français à Phuket is in Phuket');
select pg_temp.check((select coalesce(sum(members_count), 0) from thai) = 0 and not exists (select 1 from public.community_members m join thai t on t.id = m.community_id),
  'nobody is added: every one starts with zero members');
select pg_temp.check(not exists (select 1 from thai where concat_ws(' ', name, tagline, description) ~* '(dubai|dubaï|emirates|émirats)'),
  'no Thai community reads Dubai or the Emirates');
select pg_temp.check((select count(*) from public.conversations v join thai t on t.id = v.community_id) = 19, 'each has its chat');
select pg_temp.check((select name from public.communities where official and topic = 'francais' and city_id = 'dubai' and parent_id is null) = 'Les Français à Dubaï',
  'Dubai keeps Les Français à Dubaï');
select pg_temp.check(private.ensure_official_communities() = 0 and (select count(*) from thai) = 19, 'a second sync makes nothing more');

-- ───────── 3. Members ─────────
insert into auth.users (id) values ('d0e10000-0000-0000-0000-0000000000e1'), ('d0e10000-0000-0000-0000-0000000000e2'), ('d0e10000-0000-0000-0000-0000000000e3');
insert into public.profiles (id, first_name, birthdate, gender, city_id) values
  ('d0e10000-0000-0000-0000-0000000000e1', 'Theo', '1990-02-02', 'man', 'dubai'),
  ('d0e10000-0000-0000-0000-0000000000e2', 'Lina', '1994-03-03', 'woman', 'phuket'),
  ('d0e10000-0000-0000-0000-0000000000e3', 'Max', '1987-07-07', 'man', 'dubai');
update public.profiles set verified_at = now() where id = 'd0e10000-0000-0000-0000-0000000000e2';
insert into public.staff_roles (user_id, role) values ('d0e10000-0000-0000-0000-0000000000e3', 'content');
select pg_temp.check((select region_id from public.profiles where id = 'd0e10000-0000-0000-0000-0000000000e2') = 'th', 'Lina''s region follows her city: Thailand');

-- Theo joins IRLY Expat in Dubai, then moves to Phuket: he keeps it.
select pg_temp.as_user('d0e10000-0000-0000-0000-0000000000e1');
select public.join_communities(array[(select id from public.communities where official and topic = 'expats' and city_id = 'dubai' and parent_id is null)]);
select public.change_region('th', 'phuket', true);
select pg_temp.check(public.my_region() ->> 'city_id' = 'phuket' and public.my_region() ->> 'region_id' = 'th', 'Theo moves to Phuket');
select pg_temp.check(exists (select 1 from public.community_members m join public.communities c on c.id = m.community_id
    where m.user_id = auth.uid() and c.topic = 'expats' and c.city_id = 'dubai'), 'Theo keeps his Dubai community');
select pg_temp.check((select array_agg(distinct city_id) from public.community_recommend('phuket', array['lang:fr', 'newcomer', 'type:expat'], 20)) = array['phuket'],
  'in Phuket, recommendations are Phuket''s');
select pg_temp.check((select array_agg(name order by name collate "C") from public.community_recommend('phuket', array['lang:fr'], 20))
  = array['Les Français en Thaïlande', 'Les Français à Phuket'], 'a French speaker in Phuket: Les Français en Thaïlande and à Phuket');
select pg_temp.check(not exists (select 1 from public.communities where girl_only and official and city_id = 'phuket'), 'Theo sees no women-only community');
select pg_temp.check(pg_temp.fails($q$select public.change_region('th', 'bangkok', true)$q$) is not null, 'Bangkok can no longer be chosen');
select pg_temp.check(pg_temp.fails($q$select * from public.girl_official_communities_in('phuket')$q$) = '42501', 'IRLY Girl''s list is refused to a man');
select public.change_region('ae', 'dubai', true);
select pg_temp.check(public.my_region() ->> 'region_id' = 'ae', 'and back to Dubai, freely');

-- Lina, a woman in Phuket: IRLY Girl's list for the country shown.
select pg_temp.as_user('d0e10000-0000-0000-0000-0000000000e2');
select pg_temp.check((select array_agg(name order by ord) from public.girl_official_communities_in('phuket') with ordinality g(id, topic, name, tagline, emoji, members, is_member, city_id, cover_path, ord))
  = array['Girl Expat', 'Girl Activité', 'Girl Sport', 'Girl Running Club', 'Girl Padel Club', 'Girl Trip', 'Les Françaises en Thaïlande'], 'Lina: IRLY Girl''s seven of Thailand');
select pg_temp.check((select bool_and(city_id = 'phuket') from public.girl_official_communities_in('phuket')), '… all in Phuket');
select pg_temp.check((select array_agg(name order by ord) from public.girl_official_communities_in('dubai') with ordinality g(id, topic, name, tagline, emoji, members, is_member, city_id, cover_path, ord))
  = array['Girl Expat', 'Girl Activité', 'Girl Sport', 'Girl Running Club', 'Girl Padel Club', 'Girl Trip', 'Les Françaises à Dubaï'], 'Lina in Dubai: Dubai''s seven');
select pg_temp.check((select bool_and(city_id = 'dubai') from public.girl_official_communities_in('bali')), 'in Bali, Dubai''s list as before');
select pg_temp.check((select bool_and(city_id = 'dubai') from public.girl_official_communities()), 'the former list is unchanged: Dubai''s');
select public.join_communities(array[(select id from public.communities where official and topic = 'girl_newcomers' and city_id = 'phuket' and parent_id is null)]);
select pg_temp.check((select is_member from public.girl_official_communities_in('phuket') where topic = 'girl_newcomers'), 'Lina joins Girl Expat of Thailand, by her own choice');

-- ───────── 4. Back office ─────────
select pg_temp.as_user('d0e10000-0000-0000-0000-0000000000e3');
select public.admin_update_community((select id from public.communities where official and topic = 'trip' and city_id = 'phuket' and parent_id is null),
  'IRLY Trip', 'Islands, temples and boat trips together.', 'A community to plan trips together in Thailand, from the islands of the south to the hills of the north.', 'Thai wording');
select pg_temp.check((select tagline from public.communities where official and topic = 'trip' and city_id = 'phuket' and parent_id is null) = 'Islands, temples and boat trips together.',
  'a Thai community''s texts are edited there');
select pg_temp.check((select tagline from public.communities where official and topic = 'trip' and city_id = 'dubai' and parent_id is null) = 'Discover the Emirates and travel with others.',
  '… and Dubai''s stay as they were');
select pg_temp.as_admin();
select private.ensure_official_communities();
select pg_temp.check((select tagline from public.communities where official and topic = 'trip' and city_id = 'phuket' and parent_id is null) = 'Islands, temples and boat trips together.',
  'the edit survives the official sync');

rollback;
