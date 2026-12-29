-- The owner removed Lina's photo by mistake from the admin console
-- (2026-12-29) and asked to put it back.
--
-- A removed photo is only taken off the profile and queued for the purge
-- (admin_set_photo, 20261027700000_irly_admin_photos): the file stays in
-- storage until the purge job deletes it, which it never does while a
-- profile points at it again. So the photo goes back exactly as it was:
-- - the team's latest removal of a photo of a member named Lina, in the
--   last 7 days (the journal: profile.photo_removed or match.photo_removed);
-- - the file queued at that moment for that member, still in storage and
--   not yet purged;
-- - put back on her profile (first if she has no photo left, else last; the
--   profile keeps at most 6), its queue entries closed, the act journaled.
-- Nothing else is touched. Nothing to restore (already purged, already back,
-- no such removal): a notice, no error. Runs once; idempotent.

do $$
declare
  a record;
  f record;
  stored boolean;
  back integer := 0;
  tbl text;
begin
  select x.id, x.target_user, x.action, x.at into a
  from private.admin_audit x
  join public.profiles p on p.id = x.target_user
  where x.action in ('profile.photo_removed', 'match.photo_removed')
    and x.at > now() - interval '7 days'
    and lower(btrim(p.first_name)) = 'lina'
  order by x.at desc limit 1;
  if a.id is null then
    raise notice 'restore Lina photo: no removal of a photo of Lina in the last 7 days, nothing done';
    return;
  end if;
  tbl := case when a.action = 'match.photo_removed' then 'match-photos' else 'profile-photos' end;

  for f in
    select q.name from private.storage_cleanup q
    where q.bucket_id = tbl and q.user_id = a.target_user and q.reason = 'orphan' and q.done_at is null
      and q.queued_at between a.at - interval '1 minute' and a.at + interval '1 minute'
      -- The photo itself, not its small copy (queued with it, kept by photo_in_use once the photo is back).
      and (tbl <> 'profile-photos' or not exists (
        select 1 from private.storage_cleanup o
        where o.bucket_id = tbl and o.user_id = q.user_id and o.name <> q.name and private.photo_thumb(o.name) = q.name))
    order by q.queued_at
  loop
    stored := true;
    if to_regclass('storage.objects') is not null then
      execute 'select exists (select 1 from storage.objects where bucket_id = $1 and name = $2)' into stored using tbl, f.name;
    end if;
    if not stored then
      raise notice 'restore Lina photo: % is no longer in storage, cannot be restored', f.name;
      continue;
    end if;
    if tbl = 'profile-photos' then
      update public.profiles
        set photo_paths = case when cardinality(photo_paths) = 0 then array[f.name] else photo_paths || f.name end
        where id = a.target_user and not (f.name = any (photo_paths)) and cardinality(photo_paths) < 6;
    else
      update public.irly_match_profiles
        set photo_paths = photo_paths || f.name
        where user_id = a.target_user and not (f.name = any (photo_paths)) and cardinality(photo_paths) < 6;
    end if;
    if found then
      back := back + 1;
      -- Out of the purge queue (the photo and its small copy).
      delete from private.storage_cleanup q
        where q.bucket_id = tbl and q.done_at is null
          and (q.name = f.name or (tbl = 'profile-photos' and q.name = private.photo_thumb(f.name)));
      insert into private.admin_audit (actor, action, target_user, details)
        values (null, replace(a.action, 'removed', 'restored'), a.target_user,
                jsonb_build_object('kind', 'profile', 'id', a.target_user, 'reason', 'removed by mistake, restored at the owner''s request'));
    end if;
  end loop;
  raise notice 'restore Lina photo: % photo(s) put back on the % profile', back, case when tbl = 'match-photos' then 'IRLY Match' else 'IRLY' end;
end $$;
