-- Thailand uses the open-region model. Preserve all existing memberships
-- and the Dubai-only official catalog. Coordinates are neighbourhood centres.
insert into public.countries (id, name, sort) values ('th', 'Thailand', 2)
on conflict (id) do nothing;

insert into public.regions (id, country_id, name, sort) values
  ('th-bangkok', 'th', 'Bangkok', 0),
  ('th-phuket', 'th', 'Phuket', 1),
  ('th-pattaya', 'th', 'Chon Buri', 2),
  ('th-chiangmai', 'th', 'Chiang Mai', 3),
  ('th-kohsamui', 'th', 'Surat Thani', 4),
  ('th-huahin', 'th', 'Prachuap Khiri Khan', 5)
on conflict (id) do nothing;

insert into public.cities (id, region_id, name, timezone, live, sort) values
  ('bangkok', 'th-bangkok', 'Bangkok', 'Asia/Bangkok', true, 0),
  ('phuket', 'th-phuket', 'Phuket', 'Asia/Bangkok', true, 1),
  ('pattaya', 'th-pattaya', 'Pattaya', 'Asia/Bangkok', true, 2),
  ('chiangmai', 'th-chiangmai', 'Chiang Mai', 'Asia/Bangkok', true, 3),
  ('kohsamui', 'th-kohsamui', 'Koh Samui', 'Asia/Bangkok', true, 4),
  ('huahin', 'th-huahin', 'Hua Hin', 'Asia/Bangkok', true, 5)
on conflict (id) do nothing;

insert into public.areas (city_id, id, name, lat, lng) values
  ('bangkok', 'asok', 'Asok', 13.737, 100.561),
  ('bangkok', 'thonglor', 'Thong Lor', 13.731, 100.582),
  ('bangkok', 'sathon', 'Sathon', 13.721, 100.53),
  ('bangkok', 'silom', 'Silom', 13.727, 100.535),
  ('bangkok', 'ari', 'Ari', 13.78, 100.544),
  ('phuket', 'rawai', 'Rawai', 7.772, 98.325),
  ('phuket', 'chalong', 'Chalong', 7.842, 98.339),
  ('phuket', 'bangtao', 'Bang Tao', 7.993, 98.293),
  ('phuket', 'patong', 'Patong', 7.896, 98.296),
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
  ('huahin', 'hinlekfai', 'Hin Lek Fai', 12.57, 99.935)
on conflict (city_id, id) do nothing;

do $$
begin
  if (select count(*) from public.cities c join public.regions r on c.region_id = r.id
      where r.country_id = 'th' and c.live and c.timezone = 'Asia/Bangkok'
        and c.id in ('bangkok', 'phuket', 'pattaya', 'chiangmai', 'kohsamui', 'huahin')) <> 6 then
    raise exception 'Thailand city registry conflict';
  end if;
end $$;
