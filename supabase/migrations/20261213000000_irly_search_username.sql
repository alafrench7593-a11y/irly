-- Search: a member is found by their @username too (last defined in
-- 20261020000600_irly_search_speed.sql, by first name only).
--
-- « @mari » finds the usernames starting with « mari »; « mari » (no @)
-- finds the first names and the usernames starting with it. The same checks
-- as before: never you, never someone blocked either way, only members who
-- can be discovered. search_all and search_all_girl call this function and
-- keep their own rules (IRLY Girl: women only). Only the function changes:
-- no table, no data.

create or replace function private.search_people(p_raw text, p_limit integer)
returns table (id uuid, first_name text, city_id text)
language sql stable security definer set search_path = public as $$
  with h as (
    select left(p_raw, 1) = '@' as at, lower(ltrim(coalesce(p_raw, ''), '@')) as handle
  ),
  cand as materialized (
    -- First names, as before (a query that starts with @ is a username only).
    select p.id, p.first_name, p.city_id
    from public.profiles p, h
    where not h.at and p.deleted_at is null and char_length(p_raw) >= 2
      and p_raw !~ '[%_\\]'
      and lower(p.first_name) ~>=~ p_raw
      and lower(p.first_name) ~<~ (p_raw || chr(1114111))
      and p.first_name ilike p_raw || '%'
    union
    select p.id, p.first_name, p.city_id
    from public.profiles p, h
    where not h.at and p.deleted_at is null and char_length(p_raw) >= 2
      and p_raw ~ '[%_\\]'
      and p.first_name ilike p_raw || '%'
    union
    -- Usernames (lowercase, letters, digits, dots and underscores): a plain prefix, no wildcard.
    select p.id, p.first_name, p.city_id
    from public.profiles p, h
    where p.deleted_at is null and p.username is not null
      and char_length(h.handle) >= case when h.at then 1 else 2 end
      and starts_with(p.username, h.handle)
  )
  select c.id, c.first_name,
    -- Never you, so the city follows the member's location setting.
    case when private.precision_of(c.id) <> 'hidden' then c.city_id end
  from (select * from cand order by cand.first_name offset 0) c
  where auth.uid() is not null
    and c.id <> auth.uid()
    and not private.blocked_unchecked(auth.uid(), c.id)
    and private.discoverable(c.id)
  order by c.first_name
  limit least(greatest(coalesce(p_limit, 30), 1), 100)
$$;
revoke all on function private.search_people(text, integer) from public, anon;
grant execute on function private.search_people(text, integer) to authenticated;
