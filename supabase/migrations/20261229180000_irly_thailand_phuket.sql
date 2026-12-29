-- IRLY Thailand opens with Phuket only (the owner, 2026-12-29).
--
-- The other eight Thai cities stay on record with their neighbourhoods
-- (nothing deleted), closed: nobody can pick them any more
-- (change_region needs a live city). A member already there keeps it.
--
-- IRLY Thailand's country communities were kept in Bangkok
-- (20261229120000): they move to Phuket as they are (same rows, same chats,
-- same members, same words). Les Français à Bangkok, Pattaya, Chiang Mai and
-- Koh Samui are retired, never deleted; Les Français à Phuket stays.

update public.cities set live = false
where id in ('bangkok', 'pattaya', 'chiangmai', 'kohsamui', 'huahin', 'kohphangan', 'krabi', 'kohtao');

-- Les Français à <ville>: Phuket only.
update public.community_topics
set cities = '{phuket}', local = jsonb_build_object('phuket', local -> 'phuket')
where topic = 'francais_ville' and local ? 'phuket';

-- Every other topic run from Bangkok: from Phuket, with the same words.
update public.community_topics
set cities = array_replace(cities, 'bangkok', 'phuket'),
    local = case when local ? 'bangkok' then (local - 'bangkok') || jsonb_build_object('phuket', local -> 'bangkok') else local end
where 'bangkok' = any (cities) and not ('phuket' = any (cities));

update public.communities c set city_id = 'phuket'
where c.official and c.parent_id is null and c.deleted_at is null and c.city_id = 'bangkok'
  and exists (select 1 from public.community_topics t where t.topic = c.topic and 'phuket' = any (t.cities))
  and not exists (select 1 from public.communities o where o.official and o.deleted_at is null and o.topic = c.topic and o.city_id = 'phuket');

select private.retire_official_communities();
select private.ensure_official_communities();

-- ───────── Checks ─────────
do $$
declare x record;
begin
  if (select array_agg(c.id order by c.id) from public.cities c join public.regions r on r.id = c.region_id where r.country_id = 'th' and c.live) is distinct from array['phuket'] then
    raise exception 'IRLY Thailand: Phuket must be the only open Thai city';
  end if;
  if (select count(*) from public.cities c join public.regions r on r.id = c.region_id where r.country_id = 'th') <> 9 then
    raise exception 'IRLY Thailand: a Thai city went missing';
  end if;
  if exists (select 1 from public.communities c join public.cities ci on ci.id = c.city_id join public.regions r on r.id = ci.region_id
      where r.country_id = 'th' and c.official and c.parent_id is null and c.deleted_at is null and c.retired_at is null and c.city_id <> 'phuket') then
    raise exception 'IRLY Thailand: an official community is listed outside Phuket';
  end if;
  for x in select c.name, c.members_count from public.communities c where c.official and c.city_id = 'phuket' and c.parent_id is null and c.retired_at is null and c.deleted_at is null order by c.name loop
    raise notice 'IRLY Phuket: % (% members)', x.name, x.members_count;
  end loop;
end $$;
