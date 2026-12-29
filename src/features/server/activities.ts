import { webLink } from '@/config/app';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NONE } from '@/lib/none';
import { together } from '@/lib/together';
import type { CityId } from '@/data/types';
import { CITIES, cityScope } from '@/data/destinations';
import { useCityFilter } from './scope';
import { dateFor, dayOf, guessCategory } from '@/features/ai/intent';
import { useAccount, withProfile } from '@/features/auth/account';
import { coverFiles, signedLinks, uploadCoverThumb } from '@/features/server/media';
import { friendlyError, liveChannel, supabase, whenListening } from '@/lib/supabase';
import { changed, useRefreshOn, useSyncVersion } from './sync';
import { uuid } from '@/lib/uuid';
import type { MyPlan } from '@/state/store';
import { cleanImage } from '@/lib/media';
import { CATEGORY_BY_ID, type CategoryKey } from '@/data/catalog/categories';
import { lastLibraryPhoto, rememberLibraryPhoto } from '@/features/create/lastPhoto';
import { libraryFor, libraryKindOf, surprise } from '@/features/create/photoLibrary';
import { askPushInContext } from '@/features/push/push';
import { useAppSpace, useSpaceStore } from '@/state/appSpace';
import { displayCommunityName } from '@/features/community/name';

/**
 * Activities on the server (signed in). Creating a session in the app also
 * creates it here, so other members see it, can join it, and its chat is
 * shared. Joining goes through `join_activity` (capacity-safe).
 */

const PRIVACY: Record<NonNullable<MyPlan['privacy']>, string> = { public: 'public', connections: 'friends', community: 'community', invite: 'invite' };

/** "Today" / "Tomorrow" / "This weekend" / "Next week" / "Monday" + "19:30" → an instant, in the city's time. */
export function startsAt(day: string, time: string, now = new Date(), utcOffset?: number): Date {
  return dateFor(dayOf(day), time, now, utcOffset);
}

/** Extras that tie an activity to a place, a type (PLAYDATE, DINNER…) and an audience. */
export type ActivityExtras = {
  placeId?: string | null;
  activityType?: string | null;
  audience?: 'all' | 'girls' | 'moms' | 'families';
  communityId?: string | null;
  girlOnly?: boolean;
  /** A local photo, cleaned and uploaded during the publish. */
  coverUri?: string | null;
  /** A photo already uploaded while the form was filled (covers.stageCover): the caller owns and cleans it up. */
  coverPath?: string | null;
  /** A photo of the IRLY library (its link, see features/create/photoLibrary), saved as the activity's photo when it has none of its own. */
  libraryCover?: string | null;
  address?: string | null;
  /** When it ends (optional): after the start, as the server's check requires. */
  endsAt?: Date | null;
  /** The request's id, chosen by the caller (a Live passes its own id): the server keeps one activity per id. */
  clientRef?: string;
  /** Made from an IRLY event (« Go together »): the event's key (features/events/goTogether), listed on its page. */
  eventKey?: string | null;
  /** Made from a post (« Create an activity »): its id, kept as activities.source_post_id (public.post_activities lists it). */
  sourcePostId?: string | null;
};

/** Signed links for uploaded activity photos (private bucket); other values pass through. */
// Through the shared link cache: a refresh keeps the same link, so the image cache keeps the photo.
export const coverLinks = (paths: (string | null | undefined)[]): Promise<Record<string, string>> => signedLinks('activity-photos', paths);

// One tap = one activity: the same plan sent twice (double tap, retry after a
// network error) reuses the same request and the same client_ref, and the
// server refuses a second row with that ref.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const inFlight = new Map<string, { at: number; ref: string; promise: Promise<string | null> }>();

export function createServerActivity(plan: Omit<MyPlan, 'id' | 'createdAt'>, at?: Date, given: ActivityExtras = {}): Promise<string | null> {
  // Not said by the caller (the assistant, a quick plan from a place…): made in IRLY Girl, it is an
  // IRLY Girl plan, so it shows in the space it was made in (its lists read girl_only = the space).
  const extras: ActivityExtras = given.girlOnly === undefined ? { ...given, girlOnly: useSpaceStore.getState().space === 'girl' } : given;
  // Everything the member chose: changing anything (photo, spots, privacy…) is a new plan, not a replay.
  const key = JSON.stringify([plan, at?.getTime() ?? null, extras]);
  const now = Date.now();
  for (const [k, v] of inFlight) if (now - v.at > 120_000) inFlight.delete(k);
  const prev = inFlight.get(key);
  if (prev && now - prev.at < 10_000) return prev.promise;
  const ref = extras.clientRef ?? prev?.ref ?? uuid();
  const promise = withProfile(() => insertActivity(plan, at, extras, ref)).catch((e: unknown) => {
    // Refused by a rule while the profile exists: say which rule, not "something went wrong".
    const m = e instanceof Error ? e.message : '';
    if (/row-level security/i.test(m)) {
      if (extras.communityId) throw new Error('Join this community to plan in it');
      if (extras.girlOnly || extras.audience === 'girls' || extras.audience === 'moms') throw new Error('IRLY Girl plans are for women members');
    }
    throw e;
  });
  inFlight.set(key, { at: now, ref, promise });
  // A failed try is not replayed to the next tap: it reaches the server again (same ref, so never twice).
  // A created one is forgotten after the double-tap window: the same plan made again later is a new activity.
  promise.then(
    () =>
      setTimeout(() => {
        if (inFlight.get(key)?.promise === promise) inFlight.delete(key);
      }, 10_000),
    () => {
      const cur = inFlight.get(key);
      if (cur?.promise === promise) inFlight.set(key, { ...cur, at: 0 });
    },
  );
  return promise;
}

async function insertActivity(plan: Omit<MyPlan, 'id' | 'createdAt'>, at: Date | undefined, extras: ActivityExtras, clientRef: string): Promise<string | null> {
  if (!supabase) return null;
  const { data: session } = await supabase.auth.getSession();
  const uid = session.session?.user.id;
  if (!uid) return null;
  // The member's own photo: usually already uploaded while the form was filled; otherwise it goes up first, into their folder.
  let coverPath: string | null = extras.coverPath ?? null;
  const staged = Boolean(coverPath);
  if (!coverPath && extras.coverUri) {
    const img = await cleanImage(extras.coverUri);
    coverPath = `${uid}/${Date.now()}.${img.ext}`;
    // Its small copy (lists, rows) goes up at the same time.
    const [up] = await Promise.all([supabase.storage.from('activity-photos').upload(coverPath, img.body, { contentType: img.contentType }), uploadCoverThumb(coverPath, extras.coverUri)]);
    if (up.error) {
      supabase.storage.from('activity-photos').remove(coverFiles(coverPath)).catch(() => undefined);
      throw new Error('Could not upload the photo');
    }
  }
  // No photo given at all (the assistant, a Live, a quick plan): one of the IRLY library for its type,
  // drawn at random. `libraryCover: null` is « no photo » on purpose: nothing is drawn then.
  const drawn = !coverPath && extras.libraryCover === undefined ? drawCover(plan, Boolean(extras.girlOnly || extras.audience === 'girls' || extras.audience === 'moms')) : null;
  const libraryCover = extras.libraryCover ?? drawn?.url ?? null;
  const { data, error } = await supabase
    .from('activities')
    .insert({
      creator_id: uid,
      // The member's own photo, else the library photo she chose (the server only accepts IRLY library links).
      cover_path: coverPath ?? libraryCover,
      ...activityColumns(plan, at),
      ends_at: extras.endsAt ? extras.endsAt.toISOString() : null,
      place_id: extras.placeId ?? null,
      activity_type: extras.activityType ?? null,
      audience: extras.audience ?? 'all',
      // Girls and moms plans are IRLY Girl plans (enforced server-side).
      girl_only: extras.girlOnly || extras.audience === 'girls' || extras.audience === 'moms',
      community_id: extras.communityId ?? null,
      // An exact address puts it on the map once the server's geocoder matched it precisely (never a guess).
      ...(extras.address?.trim() ? { address: extras.address.trim().slice(0, 200) } : {}),
      // The event it is for: only a key in the server's format (a bad one would refuse the whole plan).
      ...(extras.eventKey && extras.eventKey.length <= 64 && /^e-[a-z0-9]+(-[a-z0-9]+)*$/.test(extras.eventKey) ? { event_key: extras.eventKey } : {}),
      ...(extras.sourcePostId && UUID.test(extras.sourcePostId) ? { source_post_id: extras.sourcePostId } : {}),
      client_ref: clientRef,
    })
    // The row as the server stored it (its triggers may set girl_only…): the activity page opens with it at once.
    .select(DETAIL_COLUMNS)
    .single();
  // Not saved (refused, or the first tap already saved it with its own photo): this photo is not left behind.
  // A staged photo stays with the form, which sends it again on retry (and removes it if abandoned).
  if (error && coverPath && !staged) await supabase.storage.from('activity-photos').remove(coverFiles(coverPath)).catch(() => undefined);
  if (error?.code === '23505') {
    // Already created by the first tap: hand back that one (same request, or the same post a moment ago).
    const { data: byRef } = await supabase.from('activities').select('id').eq('creator_id', uid).eq('client_ref', clientRef).is('cancelled_at', null).maybeSingle();
    const same =
      byRef ??
      (extras.sourcePostId
        ? (await supabase.from('activities').select('id').eq('creator_id', uid).eq('source_post_id', extras.sourcePostId).is('cancelled_at', null).order('created_at', { ascending: false }).limit(1).maybeSingle()).data
        : null);
    if (same) {
      // Its chat too (the first answer, lost, never said so).
      changed('activities', 'inbox');
      return same.id as string;
    }
  }
  if (error) throw new Error(error.message);
  if (!data) throw new Error('Could not create');
  const row = data as unknown as InsertedRow;
  prime(row, extras.coverUri ?? (coverPath ? null : libraryCover));
  if (drawn) rememberLibraryPhoto(drawn.kind, drawn.url);
  // Its chat is new too.
  changed('activities', 'inbox');
  return row.id;
}

/**
 * A library photo for a plan that came without one: its type read from its
 * words (as the form does), drawn uniformly at random, never the photo last
 * used for that type on this phone. Women-only plans skip photos of mixed groups.
 */
function drawCover(plan: Omit<MyPlan, 'id' | 'createdAt'>, girl: boolean): { kind: string; url: string } | null {
  const id = activityColumns(plan).category_id;
  const categoryId = (id in CATEGORY_BY_ID ? id : 'entertainment') as CategoryKey;
  const kind = libraryKindOf(categoryId, plan.title ?? '', plan.place);
  const url = surprise(libraryFor(kind, { girl }), [lastLibraryPhoto(kind)]);
  return url ? { kind, url } : null;
}

/**
 * The columns of a plan as the server stores them (title and description within
 * its limits, a category read from the title when none was chosen, the start
 * in the city's time). Shared by a plain activity and the one a Live makes.
 */
export function activityColumns(plan: Omit<MyPlan, 'id' | 'createdAt'>, at?: Date) {
  const guess = guessCategory(`${plan.title ?? ''} ${plan.description ?? ''} ${plan.place ?? ''}`);
  return {
    format: plan.format ?? 'session',
    // Within the server's limits (3–80 characters, 1,000 for the description): never refused for its length.
    title: fitTitle(plan.title),
    description: plan.description?.trim().slice(0, 1000) || null,
    // No category chosen (IRL « anyone want to join? », the assistant…): read it from the title.
    category_id: plan.categoryId ?? guess.category ?? 'entertainment',
    sub_id: plan.subId ?? null,
    catalog_activity_id: plan.activityId ?? (plan.categoryId ? null : (guess.activity ?? null)),
    city_id: plan.cityId,
    area_id: plan.areaId,
    place_name: plan.place ?? null,
    starts_at: (at ?? startsAt(plan.day, plan.time, new Date(), CITIES[plan.cityId as CityId]?.utcOffset)).toISOString(),
    timezone: CITIES[plan.cityId as CityId]?.destinationId === 'thailand' ? 'Asia/Bangkok' : CITIES[plan.cityId as CityId]?.utcOffset === 8 ? 'Asia/Makassar' : 'Asia/Dubai',
    price_minor: Math.max(0, Math.round((plan.price ?? 0) * 100)),
    // The city's own currency (IDR in Bali) when the plan names none.
    currency: plan.currency ?? CITIES[plan.cityId as CityId]?.currency ?? 'AED',
    capacity: plan.spots ? Math.min(1000, Math.max(2, Math.round(plan.spots))) : null,
    privacy: PRIVACY[plan.privacy ?? 'public'],
  };
}

const DETAIL_COLUMNS = 'id, creator_id, format, title, description, category_id, city_id, area_id, place_name, sub_id, starts_at, ends_at, price_minor, currency, capacity, girl_only, community_id, cancelled_at';
type InsertedRow = {
  id: string;
  creator_id: string;
  format: string;
  title: string;
  description: string | null;
  category_id: string;
  city_id: string;
  area_id: string;
  place_name: string | null;
  sub_id: string | null;
  starts_at: string;
  ends_at: string | null;
  price_minor: number;
  currency: string;
  capacity: number | null;
  girl_only: boolean;
  community_id: string | null;
  cancelled_at: string | null;
};

/**
 * Activities this phone just created, as the server returned them: their page
 * shows at once (no spinner while it asks again), then loads the full detail
 * (chat, host name, signed photo link) in the background.
 */
const primed = new Map<string, ActivityDetail>();
function prime(r: InsertedRow, localCover: string | null) {
  if (primed.size > 20) primed.clear();
  primed.set(r.id, {
    id: r.id,
    creatorId: r.creator_id,
    creatorName: null,
    format: r.format,
    title: r.title,
    description: r.description,
    categoryId: r.category_id,
    cityId: r.city_id,
    areaId: r.area_id,
    placeName: r.place_name,
    subId: r.sub_id,
    startsAt: Date.parse(r.starts_at),
    endsAt: r.ends_at ? Date.parse(r.ends_at) : null,
    priceMinor: r.price_minor,
    currency: r.currency,
    capacity: r.capacity,
    // The creator is its first participant (server trigger).
    going: 1,
    girlOnly: r.girl_only,
    communityId: r.community_id,
    coverUrl: localCover,
    myStatus: 'going',
    // Known once the background load returns.
    conversationId: null,
    cancelled: r.cancelled_at != null,
    primed: true,
  });
}

function fitTitle(title: string | undefined): string {
  const t = (title ?? '').trim().slice(0, 80);
  return t.length >= 3 ? t : 'IRLY session';
}

/** Activities changed (created, joined, left, edited, cancelled, deleted): every screen showing them reloads. */
export const bumpActivities = () => changed('activities');

export type ServerActivity = {
  id: string;
  title: string;
  categoryId: string;
  subId: string | null;
  areaId: string;
  placeName: string | null;
  startsAt: number;
  /** When it ends, if the host said (else null): the Activities tab hides it once over. */
  endsAt: number | null;
  capacity: number | null;
  going: number;
  priceMinor: number;
  currency: string;
  creatorId: string;
  joined: boolean;
  /** The creator's own photo (signed link), when they added one. */
  coverUrl: string | null;
  /** Its emirate (or Bali): lists cover every city of the destination. */
  cityId: string;
  /** IRLY Girl (girls and moms) sessions: only women see them. */
  girlOnly: boolean;
  /** Who it is for: everyone, girls, moms (with children) or families. */
  audience: 'all' | 'girls' | 'moms' | 'families';
};

/** Upcoming activities members created in this destination (all seven emirates, or Bali), your city first. */
export function useServerActivities(
  cityId: CityId,
  only: { categoryId?: string; girlOnly?: boolean; skip?: boolean } = {},
): { activities: ServerActivity[]; refresh: () => void; loading: boolean; error: string | null } {
  // skip: the screen does not show this list right now (IRLY Girl's plans on a page seen in IRLY): nothing is asked.
  const { categoryId, skip } = only;
  // In IRLY Girl every list shows IRLY Girl sessions (the server returns them to eligible women only).
  const space = useAppSpace();
  const girlOnly = Boolean(only.girlOnly) || space === 'girl';
  const account = useAccount();
  const uid = account?.userId;
  const [activities, setActivities] = useState<ServerActivity[]>([]);
  // Which question the list on screen answers: until the first answer for this one, it is loading
  // (an empty list then means "none", not "not loaded yet"). A failure keeps what is shown and says so.
  const ask = `${uid ?? ''}|${cityId}|${categoryId ?? ''}|${girlOnly ? 1 : 0}|${skip ? 'skip' : ''}`;
  const [status, setStatus] = useState<{ for: string; error: string | null }>({ for: '', error: null });

  const load = useCallback((): Promise<ServerActivity[]> => {
    if (!supabase || !uid || skip) return Promise.resolve([]);
    const sb = supabase;
    // Home asks for the same list from several sections as it opens (and again on each sync bump): one read.
    return together(`activities:${ask}`, async () => {
      let q = sb
        .from('activities')
        .select('id, title, category_id, sub_id, area_id, city_id, girl_only, audience, place_name, starts_at, ends_at, capacity, price_minor, currency, creator_id, going, cover_path, activity_participants(user_id, status)')
        .in('city_id', cityScope(cityId))
        // Only your own participation comes along (for « joined »): the count is `going`, exact on the server.
        // Embedding every participant ran their privacy rule once per row (measured ×17 slower for 60 × 40).
        .eq('activity_participants.user_id', uid)
        .is('cancelled_at', null)
        // Upcoming and happening now (started less than two hours ago).
        .gte('starts_at', new Date(Date.now() - 2 * 3600_000).toISOString());
      // A category or IRLY Girl page asks the server for its own sessions, not the first 60 of everything.
      if (categoryId) q = q.eq('category_id', categoryId);
      // Each space lists its own sessions: IRLY Girl's women-only ones there, none of them in IRLY.
      q = q.eq('girl_only', girlOnly);
      const { data, error } = await q.order('starts_at').limit(60);
      if (error) throw new Error(error.message);
      const links = await coverLinks((data ?? []).map((a) => a.cover_path as string | null));
      return (
        (data ?? []).map((a) => {
          const parts = (a.activity_participants ?? []) as { user_id: string; status: string }[];
          return {
            id: a.id,
            title: a.title,
            categoryId: a.category_id,
            subId: a.sub_id,
            areaId: a.area_id,
            cityId: a.city_id as string,
            girlOnly: Boolean(a.girl_only),
            audience: ((a.audience as ServerActivity['audience'] | null) ?? 'all'),
            placeName: a.place_name,
            startsAt: Date.parse(a.starts_at),
            endsAt: a.ends_at ? Date.parse(a.ends_at as string) : null,
            capacity: a.capacity,
            // Exact count (participant rows are filtered by each member's privacy).
            going: (a.going as number | null) ?? parts.filter((p) => p.status === 'going').length,
            priceMinor: a.price_minor,
            currency: a.currency,
            creatorId: a.creator_id,
            coverUrl: a.cover_path ? (links[a.cover_path as string] ?? null) : null,
            joined: parts.some((p) => p.user_id === uid && p.status === 'going'),
          };
        })
          // Your own emirate first, then the others, each by time.
          .sort((x, y) => Number(y.cityId === cityId) - Number(x.cityId === cityId) || x.startsAt - y.startsAt)
      );
    });
  }, [cityId, uid, categoryId, girlOnly, skip, ask]);

  const refresh = useCallback(() => {
    load()
      .then((list) => {
        setActivities(list);
        setStatus({ for: ask, error: null });
      })
      .catch((e: unknown) => setStatus({ for: ask, error: e instanceof Error ? e.message : 'offline' }));
  }, [load, ask]);

  useRefreshOn(['activities'], refresh);

  useEffect(() => {
    let alive = true;
    // A failed load keeps what is on screen.
    load()
      .then((list) => {
        if (!alive) return;
        setActivities(list);
        setStatus({ for: ask, error: null });
      })
      .catch((e: unknown) => alive && setStatus({ for: ask, error: e instanceof Error ? e.message : 'offline' }));
    return () => {
      alive = false;
    };
  }, [load, ask]);

  const { keep } = useCityFilter(cityId);
  const shown = useMemo(() => activities.filter((a) => keep(a.cityId)), [activities, keep]);
  const answered = status.for === ask;
  return { activities: uid ? shown : NONE, refresh, loading: Boolean(uid && supabase) && !answered, error: uid && answered ? status.error : null };
}

/** Join (capacity-checked server-side). Returns the activity chat id, or 'full'. */
export async function joinServerActivity(activityId: string): Promise<string | 'full'> {
  if (!supabase) throw new Error('The IRLY server is not configured');
  const sb = supabase;
  const data = await withProfile(async () => {
    const { data: res, error } = await sb.rpc('join_activity', { p_activity: activityId, p_status: 'going' });
    // Cancelled, deleted or not visible to you: said in words, not as the server's code text.
    if (error) throw new Error(activityError(error.message));
    return res;
  });
  changed('activities', 'inbox');
  if (data === 'full') return 'full';
  void askPushInContext();
  const { data: conv } = await supabase.from('conversations').select('id').eq('activity_id', activityId).maybeSingle();
  return (conv?.id as string) ?? '';
}

/** What the member reads when the server refuses a community (never its code text). */
function communityError(m: string): string {
  if (/up to 3 communities a day/i.test(m)) return 'You can create up to 3 communities a day. Try again tomorrow.';
  if (/girls-only/i.test(m)) return 'Only IRLY Girl members can create a women-only community';
  if (/communities_name_check/i.test(m)) return 'The name needs 3 to 60 characters';
  if (/sign in required|jwt/i.test(m)) return 'Your session has ended. Sign in again';
  return friendlyError(m);
}

/** Creates the community (or gets back the one this same request already made) and returns its id and the id of its chat. */
export async function createServerCommunity(input: {
  name: string;
  cityId: string;
  tagline?: string;
  description?: string;
  categoryId?: string;
  girlOnly?: boolean;
  /** Private, by application (with up to three questions for applicants). Left out: open, as before. */
  access?: 'open' | 'application';
  questions?: string[];
}): Promise<{ id: string; conversationId: string; accessError?: string }> {
  if (!supabase) throw new Error('The IRLY server is not configured');
  const sb = supabase;
  const { data: session } = await sb.auth.getSession();
  if (!session.session) throw new Error('Sign in to create a community');
  // A member whose profile never reached the server (offline at signup) has it published, then the
  // community is created; the server gives back the same community for the same name within 2 minutes,
  // so a retry after a lost answer never makes a second one.
  const id = await withProfile(async () => {
    const { data, error } = await sb.rpc('create_community', {
      p_name: input.name,
      p_city: input.cityId,
      p_tagline: input.tagline ?? null,
      p_description: input.description ?? null,
      p_category: input.categoryId ?? null,
      p_girl_only: Boolean(input.girlOnly),
    });
    if (error) throw new Error(/created_by_fkey/i.test(error.message) ? error.message : communityError(error.message));
    return data as string;
  });
  // Private from its first minute: set right after it exists (nobody but its owner is in it yet). If that
  // fails the community stays, open, and the caller says so: it is set again from Manage → Settings.
  let accessError: string | undefined;
  if (input.access === 'application') {
    const { error } = await sb.rpc('community_set_access', { p_community: id, p_access: 'application', p_questions: (input.questions ?? []).map((q) => q.trim()).filter(Boolean) });
    if (error) accessError = friendlyError(error.message);
  }
  changed('communities', 'inbox');
  const { data: conv } = await sb.from('conversations').select('id').eq('community_id', id).maybeSingle();
  return { id, conversationId: (conv?.id as string) ?? '', accessError };
}

export type ActivityDetail = {
  /** Shown from the row just inserted on this phone, before the full detail arrived. */
  primed?: boolean;
  id: string;
  creatorId: string;
  creatorName: string | null;
  format: string;
  title: string;
  description: string | null;
  categoryId: string;
  cityId: string;
  areaId: string;
  placeName: string | null;
  /** Catalog subcategory (photo choice); null for older servers. */
  subId: string | null;
  startsAt: number;
  endsAt: number | null;
  priceMinor: number;
  currency: string;
  capacity: number | null;
  going: number;
  girlOnly: boolean;
  communityId: string | null;
  coverUrl: string | null;
  myStatus: string | null;
  conversationId: string | null;
  cancelled: boolean;
};

type DetailRow = {
  id: string;
  creator_id: string;
  creator_name: string | null;
  format: string;
  title: string;
  description: string | null;
  category_id: string;
  city_id: string;
  area_id: string;
  place_name: string | null;
  sub_id?: string | null;
  starts_at: string;
  ends_at: string | null;
  price_minor: number;
  currency: string;
  capacity: number | null;
  going: number;
  girl_only: boolean;
  community_id: string | null;
  cover_url: string | null;
  my_status: string | null;
  conversation_id: string | null;
  cancelled: boolean;
};

/** One activity or event, live: participant count and my status update as people join. */
export function useServerActivity(id: string): { detail: ActivityDetail | null; loading: boolean; error: string | null; refresh: () => void } {
  const account = useAccount();
  const uid = account?.userId;
  // Just created on this phone: shown at once from what the server returned, refreshed below.
  const [detail, setDetail] = useState<ActivityDetail | null>(() => primed.get(id) ?? null);
  const [loading, setLoading] = useState(() => !primed.has(id));
  const [error, setError] = useState<string | null>(null);
  // Same screen, another activity: never show (or join) the previous one while the new one loads.
  const [shownId, setShownId] = useState(id);
  if (shownId !== id) {
    setShownId(id);
    setDetail(primed.get(id) ?? null);
    setLoading(!primed.has(id));
    setError(null);
  }

  const load = useCallback(async (): Promise<ActivityDetail | null> => {
    if (!supabase || !uid) return null;
    const { data, error: e } = await supabase.rpc('activity_detail', { p_id: id });
    // Network or server failure: say so, never "this activity no longer exists".
    if (e) throw new Error(e.message);
    const r = ((data as DetailRow[]) ?? [])[0];
    primed.delete(id);
    if (!r) return null;
    return {
      id: r.id,
      creatorId: r.creator_id,
      creatorName: r.creator_name,
      format: r.format,
      title: r.title,
      description: r.description,
      categoryId: r.category_id,
      cityId: r.city_id,
      areaId: r.area_id,
      placeName: r.place_name,
      subId: r.sub_id ?? null,
      startsAt: Date.parse(r.starts_at),
      endsAt: r.ends_at ? Date.parse(r.ends_at) : null,
      priceMinor: r.price_minor,
      currency: r.currency,
      capacity: r.capacity,
      going: r.going,
      girlOnly: r.girl_only,
      communityId: r.community_id,
      coverUrl: r.cover_url ? ((await coverLinks([r.cover_url]))[r.cover_url] ?? null) : null,
      myStatus: r.my_status,
      conversationId: r.conversation_id,
      cancelled: r.cancelled,
    };
  }, [id, uid]);

  // One read at a time: a join reaches this page three ways at once (the button's own refresh,
  // the app's sync bump, this page's realtime event); asks made during a read become ONE
  // more read after it, never one each, and an older answer never overwrites a newer one.
  const reading = useRef<{ load: typeof load; again: boolean } | null>(null);
  const alive = useRef(true);
  const readAgain = useRef<() => void>(() => undefined);
  const read = useCallback(() => {
    if (reading.current?.load === load) {
      reading.current.again = true;
      return;
    }
    const mine = { load, again: false };
    reading.current = mine;
    load()
      .then((d) => {
        if (!alive.current || reading.current !== mine) return;
        setDetail(d);
        setError(null);
      })
      .catch((e) => alive.current && reading.current === mine && setError(e instanceof Error ? e.message : 'offline'))
      .finally(() => {
        if (reading.current !== mine) return;
        reading.current = null;
        if (alive.current) setLoading(false);
        if (mine.again && alive.current) readAgain.current();
      });
  }, [load]);
  useEffect(() => {
    readAgain.current = read;
  }, [read]);

  useEffect(() => {
    alive.current = true;
    if (!supabase || !uid) return;
    read();
    const channel = liveChannel(`activity-${id}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'activity_participants', filter: `activity_id=eq.${id}` }, read)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'activities', filter: `id=eq.${id}` }, read)
      // Listening: a join or edit made before then is in no event (read() folds into one in flight).
      .subscribe(whenListening(read));
    return () => {
      alive.current = false;
      reading.current = null;
      supabase?.removeChannel(channel);
    };
  }, [id, uid, read]);

  useRefreshOn(['activities'], read);
  const refresh = read;
  return { detail: uid ? detail : null, loading: uid ? loading : false, error: uid ? error : null, refresh };
}

export async function leaveServerActivity(activityId: string): Promise<void> {
  if (!supabase) throw new Error('The IRLY server is not configured');
  const { error } = await supabase.rpc('leave_activity', { p_activity: activityId });
  if (error) throw new Error(error.message);
  changed('activities', 'inbox');
}

/** The server's refusals about an activity, in the app's words. */
function activityError(m: string): string {
  if (/activity not found/i.test(m)) return 'This activity is no longer available';
  if (/reserved for IRLY Girl/i.test(m)) return 'IRLY Girl plans are for women members';
  return m;
}

export async function cancelServerActivity(activityId: string): Promise<void> {
  if (!supabase) throw new Error('The IRLY server is not configured');
  // .select: row level security can match no row without any error (not the host), and nothing was cancelled.
  const { data, error } = await supabase.from('activities').update({ cancelled_at: new Date().toISOString() }).eq('id', activityId).select('id');
  if (error) throw new Error(activityError(error.message));
  if (!data?.length) throw new Error('Only the host can cancel this activity');
  changed('activities', 'inbox');
}

/** What the host may change on a plan (public.update_activity): only what is given is changed. */
export type ActivityPatch = {
  title?: string;
  description?: string | null;
  placeName?: string | null;
  areaId?: string;
  startsAt?: Date;
  endsAt?: Date | null;
  /** 0: free. In the activity's own currency, which never changes. */
  priceMinor?: number;
  /** null: unlimited. Never under the number of people going (the server checks). */
  capacity?: number | null;
  /** An IRLY library photo link, or null for the app's photo. */
  libraryCover?: string | null;
  /** One of her own uploads (covers.stageCover): its stored path. */
  coverPath?: string;
};

/**
 * The host edits a plan: every screen showing it (lists, map, calendar, chat) gets the new version.
 * The server holds the rules (public.update_activity): only its creator, not once it is over or
 * cancelled, capacity never under the people going; a new time or place tells them, once.
 */
export async function updateServerActivity(activityId: string, patch: ActivityPatch): Promise<void> {
  if (!supabase) throw new Error('The IRLY server is not configured');
  const row: Record<string, unknown> = {};
  if (patch.title !== undefined) row.title = patch.title.trim().slice(0, 80);
  if (patch.description !== undefined) row.description = patch.description;
  if (patch.placeName !== undefined) row.place_name = patch.placeName;
  if (patch.areaId !== undefined) row.area_id = patch.areaId;
  if (patch.startsAt !== undefined) row.starts_at = patch.startsAt.toISOString();
  if (patch.endsAt !== undefined) row.ends_at = patch.endsAt ? patch.endsAt.toISOString() : null;
  if (patch.priceMinor !== undefined) row.price_minor = patch.priceMinor;
  if (patch.capacity !== undefined) row.capacity = patch.capacity;
  if (patch.libraryCover !== undefined) row.cover_path = patch.libraryCover;
  if (patch.coverPath !== undefined) row.cover_path = patch.coverPath;
  if (!Object.keys(row).length) return;
  const { error } = await supabase.rpc('update_activity', { p_activity: activityId, p_patch: row });
  if (error && (error.code === 'PGRST202' || error.code === '42883')) {
    // A server that does not have update_activity yet: the row itself, under the host's own rule, as before.
    // .select: row level security can match no row without any error (not the host), and nothing was saved.
    const direct = await supabase.from('activities').update(row).eq('id', activityId).select('id');
    if (direct.error) throw new Error(activityError(direct.error.message));
    if (!direct.data?.length) throw new Error('Only the host can edit this activity');
  } else if (error) {
    throw new Error(/activity not found/i.test(error.message) ? 'Only the host can edit this activity' : activityError(error.message));
  }
  changed('activities', 'inbox');
}

/** The host deletes a plan: gone from every list, the map, calendars and inboxes (its chat goes with it). */
export async function deleteServerActivity(activityId: string): Promise<void> {
  if (!supabase) throw new Error('The IRLY server is not configured');
  const { error } = await supabase.rpc('delete_activity', { p_activity: activityId });
  if (error) throw new Error(activityError(error.message));
  changed('activities', 'inbox', 'notifs');
}

export type CalendarItem = {
  id: string;
  title: string;
  format: string;
  categoryId: string;
  cityId: string;
  areaId: string;
  placeName: string | null;
  startsAt: number;
  endsAt: number | null;
  hosting: boolean;
  conversationId: string | null;
};

/** Everything I'm going to, soonest first. Live when I join or leave. */
export function useCalendar(): { items: CalendarItem[]; loading: boolean; error: string | null; signedIn: boolean } {
  const version = useSyncVersion('activities');
  const account = useAccount();
  const uid = account?.userId;
  const [items, setItems] = useState<CalendarItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(async (): Promise<CalendarItem[]> => {
    if (!supabase || !uid) return [];
    const { data, error: e } = await supabase.rpc('my_calendar', {});
    if (e) throw new Error(e.message);
    return ((data as Record<string, string | boolean | null>[]) ?? []).map((r) => ({
      id: r.id as string,
      title: r.title as string,
      format: r.format as string,
      categoryId: r.category_id as string,
      cityId: r.city_id as string,
      areaId: r.area_id as string,
      placeName: (r.place_name as string) ?? null,
      startsAt: Date.parse(r.starts_at as string),
      endsAt: r.ends_at ? Date.parse(r.ends_at as string) : null,
      hosting: Boolean(r.hosting),
      conversationId: (r.conversation_id as string) ?? null,
    }));
  }, [uid]);
  useEffect(() => {
    if (!supabase || !uid) return;
    let alive = true;
    const reload = () =>
      load()
        .then((list) => {
          if (!alive) return;
          setItems(list);
          setError(null);
        })
        .catch((e) => alive && setError(e instanceof Error ? e.message : 'offline'))
        .finally(() => alive && setLoading(false));
    reload();
    return () => {
      alive = false;
    };
    // Joins, leaves, edits and cancellations reach it through the app's sync channel.
  }, [uid, load, version]);
  return { items: uid ? items : NONE, loading: uid ? loading : false, error: uid ? error : null, signedIn: Boolean(uid) };
}

/** An .ics file for the phone's own calendar (Apple, Google, Outlook). */
export function icsFor(a: { id: string; title: string; startsAt: number; endsAt: number | null; placeName: string | null; areaId: string }): string {
  const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const end = a.endsAt ?? a.startsAt + 2 * 3600 * 1000;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//IRLY//EN',
    'BEGIN:VEVENT',
    `UID:${a.id}@irly.app`,
    `DTSTAMP:${stamp(Date.now())}`,
    `DTSTART:${stamp(a.startsAt)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${a.title.replace(/[,;\n]/g, ' ')}`,
    `LOCATION:${(a.placeName ?? a.areaId).replace(/[,;\n]/g, ' ')}`,
    `URL:${webLink(`/a/${a.id}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export type Recommendation = { id: string; title: string; format: string; categoryId: string; areaId: string; cityId: string; startsAt: number; going: number; friendsGoing: number; reason: string };

/** Ranked for me: interests, friends going, what I liked before, never what I hid. */
export function useRecommendations(cityId: string): Recommendation[] {
  const version = useSyncVersion('activities');
  const account = useAccount();
  const uid = account?.userId;
  // In the IRLY Girl space: women-only plans only (recommend_activities_girl, checked by the server).
  const girlSpace = useAppSpace() === 'girl';
  const [list, setList] = useState<Recommendation[]>([]);
  useEffect(() => {
    if (!supabase || !uid) return;
    let alive = true;
    supabase.rpc(girlSpace ? 'recommend_activities_girl' : 'recommend_activities', { p_city: cityId, p_limit: 12 }).then(({ data, error }) => {
      // Refused or not on this server yet: nothing rather than the other space's picks.
      if (error) {
        if (alive) setList([]);
        return;
      }
      if (!alive) return;
      setList(
        ((data as Record<string, string | number>[]) ?? []).map((r) => ({
          id: r.id as string,
          title: r.title as string,
          format: r.format as string,
          categoryId: r.category_id as string,
          areaId: r.area_id as string,
          cityId: (r.city_id as string) ?? cityId,
          startsAt: Date.parse(r.starts_at as string),
          going: Number(r.going),
          friendsGoing: Number(r.friends_going),
          reason: r.reason as string,
        })),
      );
    });
    return () => {
      alive = false;
    };
  }, [cityId, uid, version, girlSpace]);
  const { keep } = useCityFilter(cityId as CityId);
  const shown = useMemo(() => list.filter((r) => keep(r.cityId)), [list, keep]);
  return uid ? shown : NONE;
}

/**
 * Asked each time the Create form opens, but rarely different: kept for the
 * session (per account), so opening the form costs no request after the
 * first. Community choices are asked again when communities change.
 */
let geocoderKnown: { uid: string; on: boolean } | null = null;

/** Is the address search for the map switched on (an IRLY admin set up the geocoder)? */
export function useGeocoderOn(): boolean {
  const uid = useAccount()?.userId;
  const [on, setOn] = useState(() => (geocoderKnown && geocoderKnown.uid === uid ? geocoderKnown.on : false));
  useEffect(() => {
    if (!uid || !supabase) return;
    // Known this session: the value below comes from it.
    if (geocoderKnown?.uid === uid) return;
    let alive = true;
    supabase.rpc('geocoder_on').then(
      ({ data, error }) => {
        if (!error) geocoderKnown = { uid, on: data === true };
        if (alive) setOn(data === true);
      },
      () => undefined,
    );
    return () => {
      alive = false;
    };
  }, [uid]);
  return geocoderKnown && geocoderKnown.uid === uid ? geocoderKnown.on : on;
}

export type MyCommunityOption = { id: string; name: string; groupOf: string | null; girlOnly: boolean };
let optionsKnown: { key: string; list: MyCommunityOption[] } | null = null;

/** Communities I belong to, for attaching an activity to one (optional). Communities have no groups. */
export function useMyCommunityOptions(): MyCommunityOption[] {
  const uid = useAccount()?.userId;
  const version = useSyncVersion('communities');
  const key = `${uid ?? ''}|${version}`;
  const [list, setList] = useState<MyCommunityOption[]>(() => (optionsKnown && optionsKnown.key.startsWith(`${uid ?? ''}|`) ? optionsKnown.list : []));
  useEffect(() => {
    if (!uid || !supabase) return;
    // Known for this account and this version of its communities: the value below comes from it.
    if (optionsKnown?.key === key) return;
    let alive = true;
    supabase
      .from('community_members')
      .select('community_id, communities!inner(id, name, girl_only, deleted_at, parent:parent_id(name))')
      .eq('user_id', uid)
      .is('communities.deleted_at', null)
      .is('communities.parent_id', null)
      .limit(100)
      .then(
        ({ data, error }) => {
          if (error) return;
          type R = { communities: { id: string; name: string; girl_only: boolean; parent: { name: string } | { name: string }[] | null } | { id: string; name: string; girl_only: boolean; parent: { name: string } | { name: string }[] | null }[] };
          const rows = ((data as R[] | null) ?? []).map((r) => (Array.isArray(r.communities) ? r.communities[0] : r.communities)).filter(Boolean);
          const next = rows
            .map((c) => {
              const parent = Array.isArray(c.parent) ? c.parent[0] : c.parent;
              return { id: c.id, name: displayCommunityName(c), girlOnly: Boolean(c.girl_only), groupOf: parent ? displayCommunityName(parent) : null };
            })
            .sort((a, b) => (a.groupOf ?? a.name).localeCompare(b.groupOf ?? b.name) || (a.groupOf ? 1 : 0) - (b.groupOf ? 1 : 0));
          optionsKnown = { key, list: next };
          if (alive) setList(next);
        },
        () => undefined,
      );
    return () => {
      alive = false;
    };
  }, [uid, key]);
  return optionsKnown && optionsKnown.key === key ? optionsKnown.list : list;
}

/** Signed out or account deleted: the previous member's just-created activities and form choices are forgotten. */
export function clearActivityCache(): void {
  primed.clear();
  inFlight.clear();
  geocoderKnown = null;
  optionsKnown = null;
}
