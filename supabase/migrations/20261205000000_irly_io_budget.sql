-- Disk I/O budget (Supabase alert, 4 December). Measured on the live project
-- with scripts/db-diagnostics.mjs: the database is 121 MB, of which 85 MB is
-- the history of scheduled jobs (489 000 rows since October, never purged);
-- seven jobs run every minute, each writing five times to that history; and
-- register_push_token was called 128 000 times for 21 phones, rewriting two
-- rows on every call. All three are writes that buy nothing. Nothing members
-- own is touched; no table, policy or grant changes.
--
-- 1. One job a minute instead of seven. private.minute_tick() runs the same
--    seven functions, each in its own block: one that fails is undone alone,
--    the others still run, and the failure is kept in private.tick_failures
--    (job, error, when) rather than lost.
-- 2. The scheduled jobs' history keeps three days. Purged hourly, 20 000 rows
--    at most per run, so the backlog goes in about a day without a burst.
-- 3. register_push_token writes only when something changes, or when the
--    registration is older than six hours (updated_at still says when the
--    phone was last seen). Checks, lock and refusals are exactly as before.
--
-- Rollback: schedule the seven jobs again (their functions are untouched),
-- unschedule irly-minute and irly-cron-history, and recreate
-- register_push_token from 20261020001600.

-- ───────── 1. One tick a minute ─────────

create table if not exists private.tick_failures (
  id bigint generated always as identity primary key,
  job text not null,
  error text not null,
  at timestamptz not null default now()
);
revoke all on table private.tick_failures from public, anon, authenticated;

create or replace function private.minute_tick() returns integer
language plpgsql security definer set search_path = public as $$
declare
  job text;
  failed integer := 0;
begin
  foreach job in array array[
    'select private.send_activity_reminders()',
    'select private.push_housekeeping()',
    'select private.games_sweep()',
    'select private.purge_join_greetings()',
    'select private.geo_collect()',
    'select private.geo_dispatch()',
    'select private.news_go_live()'
  ] loop
    begin
      execute job;
    exception when others then
      failed := failed + 1;
      insert into private.tick_failures (job, error) values (job, sqlstate || ': ' || sqlerrm);
    end;
  end loop;
  -- A week of failures is enough to see a pattern.
  if failed > 0 then
    delete from private.tick_failures where at < now() - interval '7 days';
  end if;
  return failed;
end $$;
revoke all on function private.minute_tick() from public, anon, authenticated;

do $$
begin
  create extension if not exists pg_cron;
  perform cron.unschedule(jobid) from cron.job where jobname in (
    'irly-activity-reminders', 'irly-push-housekeeping', 'irly-games-sweep', 'irly-join-greetings-expire',
    'irly-geo-collect', 'irly-geo-dispatch', 'irly-news-live', 'irly-minute', 'irly-cron-history'
  );
  perform cron.schedule('irly-minute', '* * * * *', 'select private.minute_tick()');
  -- ───────── 2. Three days of job history ─────────
  perform cron.schedule(
    'irly-cron-history', '23 * * * *',
    $job$delete from cron.job_run_details where runid in (select runid from cron.job_run_details where end_time < now() - interval '3 days' order by runid limit 20000)$job$
  );
exception when others then
  raise notice 'pg_cron not available: the minute jobs are not scheduled here';
end $$;

-- ───────── 3. A registration that changes nothing writes nothing ─────────

create or replace function public.register_push_token(p_token text, p_platform text, p_lang text default 'en', p_install text default null)
returns void
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  h text;
  bound text;
  holder uuid;
  lang_in text := case when p_lang = 'fr' then 'fr' else 'en' end;
begin
  if me is null then
    raise exception 'sign in required' using errcode = '42501';
  end if;
  if p_token is null or char_length(p_token) > 300 or p_token !~ '^Expo(nent)?PushToken\[[^]\s]{1,250}\]$' then
    raise exception 'invalid push token' using errcode = '22023';
  end if;
  if p_platform is null or p_platform not in ('ios', 'android') then
    raise exception 'invalid platform' using errcode = '22023';
  end if;
  if p_install is not null then
    if p_install !~ '^[A-Za-z0-9_-]{32,128}$' then
      raise exception 'invalid install id' using errcode = '22023';
    end if;
    h := private.push_install_hash(p_token, p_install);
  end if;
  -- One registration of a token at a time (two accounts racing for it).
  perform pg_advisory_xact_lock(hashtextextended('push_token:' || p_token, 0));
  select install_hash into bound from private.push_installs where token = p_token;
  select user_id into holder from public.push_tokens where token = p_token;

  -- (coalesce: a missing secret compares as null, which must mean "no", never "unknown".)
  if not coalesce(
    holder = me                  -- my own registration: refreshed, whatever the install says
    or bound is null             -- never bound (new token, or registered before installs had a secret)
    or bound = h,                -- the same install: an account switch on this phone
    false
  ) then
    raise exception 'this notification token belongs to another app install' using errcode = '42501';
  end if;

  insert into public.push_tokens as t (token, user_id, platform, lang)
  values (p_token, me, p_platform, lang_in)
  on conflict (token) do update set user_id = excluded.user_id, platform = excluded.platform, lang = excluded.lang, updated_at = now()
    where t.user_id is distinct from excluded.user_id or t.platform is distinct from excluded.platform
       or t.lang is distinct from excluded.lang or t.updated_at < now() - interval '6 hours';

  -- Bound to this install only when nobody else held it, I held it already, or it
  -- was bound to this very install: claiming another member's unbound token never
  -- locks that member's own phone out.
  if h is not null and (holder is null or holder = me or bound is not null) then
    insert into private.push_installs as i (token, install_hash) values (p_token, h)
    on conflict (token) do update set install_hash = excluded.install_hash, updated_at = now()
      where i.install_hash is distinct from excluded.install_hash or i.updated_at < now() - interval '6 hours';
  end if;
end $$;
revoke all on function public.register_push_token(text, text, text, text) from public, anon;
grant execute on function public.register_push_token(text, text, text, text) to authenticated;
