import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { storageName } from '@/config/app';
import { NONE } from '@/lib/none';
import type { Conversation, Message } from '@/data/types';
import { useAccount } from '@/features/auth/account';
import type { RealtimeChannel } from '@supabase/supabase-js';
import { friendlyError, liveChannel, supabase, whenListening } from '@/lib/supabase';
import { allKnown, IN_FILTER_MAX, inFilters } from './live-filters';
import { changed, echoGate, expectEcho, heardConversation, heardMessage, resetSyncEchoes, syncNow, useRefreshOn, useSyncVersion } from './sync';
import { uuid } from '@/lib/uuid';
import { uploadChatPhoto, uploadChatVideo } from './media';
import { primeFaces } from './faces';
import { askPushInContext } from '@/features/push/push';
import { useBlocked } from '@/features/moderation/moderation';
import { t as tx } from '@/i18n';
import { useAppSpace, type AppSpace } from '@/state/appSpace';
import { universeInSpace } from '@/features/universe/universe';

/**
 * Server chats (signed in): the inbox from `my_conversations()` and live
 * threads over Supabase Realtime. Conversation ids are UUIDs, which is how
 * the thread screen tells them apart from on-device chats.
 */

/** What the server writes in a share of something since removed (private.gone_share_body): shown translated, never opened. */
const GONE_SHARE = 'This is no longer available';
const shownBody = (body: string) => (body === GONE_SHARE ? tx(GONE_SHARE) : body);

export const isServerId = (id: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

type InboxRow = {
  conversation_id: string;
  kind: 'direct' | 'match' | 'activity' | 'community' | 'group';
  title: string;
  other_user_id: string | null;
  other_name: string | null;
  last_body: string | null;
  last_sender: string | null;
  last_at: string;
  unread: number;
  ref_id: string | null;
  other_photo: string | null;
  photo_path: string | null;
  members: number | null;
  last_kind: string | null;
  last_sender_name: string | null;
  archived?: boolean;
  // From migration 20261110100000_irly_chat_universe (absent on an older server).
  universe?: 'mixte' | 'girl' | 'mom' | 'network' | null;
  women_only?: boolean;
  ref_topic?: string | null;
  ref_category?: string | null;
  ref_sub?: string | null;
  ref_place?: string | null;
  // From migration 20261229220000_irly_chat_destination: the chat's destination (ae, id, th); null for a private chat.
  ref_country?: string | null;
};

const KIND: Record<InboxRow['kind'], Conversation['kind']> = {
  direct: 'direct',
  match: 'direct',
  // Activity chats are their own category (event), apart from groups people make.
  activity: 'event',
  community: 'community',
  group: 'group',
};

/** Unread messages across your server chats (the badge on Messages), fed by <UnreadSync />. */
export const useServerUnread = create<{ n: number }>(() => ({ n: 0 }));

/**
 * Whether a chat is listed in an app space: a private chat (no universe) in
 * every space, a community or activity chat in its universe's space only
 * (features/universe). A server that does not tell the universe yet: everywhere.
 */
export function chatInSpace(c: Pick<Conversation, 'universe' | 'womenOnly'>, space: AppSpace): boolean {
  return !c.universe || universeInSpace(c.universe, Boolean(c.womenOnly), space);
}

/**
 * Mounted once at the root: keeps the unread count live for every header.
 * The badge counts the chats of the app space in use (every universe of it,
 * and private chats): the same chats Messages lists in that space.
 */
export function UnreadSync() {
  const { conversations } = useServerInbox();
  const space = useAppSpace();
  // Archived chats keep their own unread count but stay out of the badge.
  const n = conversations.reduce((sum, c) => sum + (c.archived || !chatInSpace(c, space) ? 0 : (c.unread ?? 0)), 0);
  useEffect(() => {
    useServerUnread.setState({ n });
  }, [n]);
  return null;
}

/**
 * The inbox, ONE copy for the whole app. The badge (<UnreadSync />, always
 * mounted), the Messages tab and the share sheet used to each read
 * my_conversations and each listen to every new message: every message or
 * read receipt cost one read per screen. Now one read serves them all, calls
 * made together are one read, and a change during a read is one more read
 * after it (never lost, never one per caller).
 */
type InboxState = { uid: string; rows: InboxRow[]; for: string; error: string | null };
const useInboxStore = create<InboxState>(() => ({ uid: '', rows: [], for: '', error: null }));
/** The last inbox seen this launch (also how a chat opened from it knows its header). */
const inboxRows = (uid: string) => {
  const st = useInboxStore.getState();
  return st.uid === uid ? st.rows : null;
};

let inboxRead: { uid: string; again: boolean } | null = null;
let inboxSoon: { uid: string; timer: ReturnType<typeof setTimeout> } | null = null;
/** When the last inbox read was sent (syncNow clock): realtime events committed before it are in it. */
let inboxReadAt = -Infinity;
/**
 * Chats read on this phone (mark_conversation_read answered), by when. The
 * inbox shows them read at once, without asking the server again; an inbox
 * read sent before that answer cannot know it yet, so it does not bring the
 * unread count back.
 */
const readHere = new Map<string, number>();
function readInbox(uid: string) {
  if (!supabase) return;
  // A read on its way started before this change: one more read once it is in.
  if (inboxRead?.uid === uid) {
    inboxRead.again = true;
    return;
  }
  const read = { uid, again: false };
  inboxRead = read;
  const sentAt = syncNow();
  inboxReadAt = sentAt;
  Promise.resolve(supabase.rpc('my_conversations'))
    .then(({ data, error }) => {
      // A late answer for a previous account is dropped; a failed refresh keeps the inbox.
      if (useInboxStore.getState().uid !== uid) return;
      if (error) useInboxStore.setState({ for: uid, error: /fetch|network/i.test(error.message) ? 'Can’t reach IRLY right now' : error.message });
      else {
        const now = syncNow();
        readHere.forEach((at, id) => at < now - 30_000 && readHere.delete(id));
        const rows = ((data as InboxRow[]) ?? []).map((r) => ((readHere.get(r.conversation_id) ?? -Infinity) > sentAt && r.unread ? { ...r, unread: 0 } : r));
        useInboxStore.setState({ rows, for: uid, error: null });
        if (inboxLive?.uid === uid) inboxLive.seen(rows.map((r) => r.conversation_id));
      }
    })
    .then(
      () => undefined,
      () => {
        if (useInboxStore.getState().uid === uid) useInboxStore.setState({ for: uid, error: 'Can’t reach IRLY right now' });
      },
    )
    .finally(() => {
      if (inboxRead === read) inboxRead = null;
      if (read.again && useInboxStore.getState().uid === uid) readInbox(uid);
    });
}
/** Shows a chat as read in the inbox (and the badge) as soon as the server has recorded it. */
function markedReadHere(uid: string, conversationId: string) {
  readHere.set(conversationId, syncNow());
  const st = useInboxStore.getState();
  if (st.uid !== uid || !st.rows.some((r) => r.conversation_id === conversationId && r.unread)) return;
  useInboxStore.setState({ rows: st.rows.map((r) => (r.conversation_id === conversationId ? { ...r, unread: 0 } : r)) });
}
/** True while a chat may have messages I have not read (unknown counts as maybe). */
function mayBeUnread(uid: string, conversationId: string): boolean {
  const row = inboxRows(uid)?.find((r) => r.conversation_id === conversationId);
  return !row || row.unread > 0;
}

/** On a busy chat, the least time between two inbox reads asked by incoming messages. */
const INBOX_EVERY_MS = 4000;
/** The least time between two mark_conversation_read calls for the chat on screen. */
const READ_EVERY_MS = 2500;

/** Every screen asking in the same moment (a sync bump reaches them all at once) is one read. */
function refreshInbox(uid: string) {
  if (inboxSoon?.uid === uid) return;
  if (inboxSoon) clearTimeout(inboxSoon.timer);
  inboxSoon = {
    uid,
    timer: setTimeout(() => {
      inboxSoon = null;
      readInbox(uid);
    }, 0),
  };
}

/** New messages and removals anywhere I am a member: one pair of channels, however many screens show the inbox. */
/** At most this many `in` filters per inbox channel (100 chats each); a member of more chats listens to all, as before. */
const INBOX_FILTERS = 3;
let inboxLive: { uid: string; users: number; seen: (ids: string[]) => void; stop: () => void } | null = null;
function listenInbox(uid: string): () => void {
  if (!supabase) return () => undefined;
  if (inboxLive && inboxLive.uid !== uid) {
    inboxLive.stop();
    inboxLive = null;
  }
  if (!inboxLive) {
    const sb = supabase;
    // A burst of messages (busy group chat) is one inbox read, not one per message,
    // and none when a read sent after them (your own action's) already has them.
    // A chat that stays busy: the first burst is read as before, then at most one inbox read
    // every 4 s, and always one after the last message (the inbox ends up current).
    let rereadAt = -Infinity;
    let owedSince = 0;
    let later: ReturnType<typeof setTimeout> | null = null;
    const reread = () => {
      const wait = rereadAt + INBOX_EVERY_MS - Date.now();
      if (wait <= 0) {
        rereadAt = Date.now();
        refreshInbox(uid);
        return;
      }
      owedSince = syncNow();
      later ??= setTimeout(() => {
        later = null;
        // An inbox read sent meanwhile (your own action's) already has these messages.
        if (inboxReadAt >= owedSince) return;
        rereadAt = Date.now();
        refreshInbox(uid);
      }, wait);
    };
    const gate = echoGate(reread, 800, () => inboxReadAt);
    // Only the chats I am in (see live-filters): the server no longer checks every message
    // of the app against every member. Joins and leaves arrive through the app's sync channel;
    // a chat I was just added to is then in the inbox read, which names it here (`seen`).
    let stopped = false;
    let started = false;
    let open: RealtimeChannel[] = [];
    // The chats the channels were opened for; null: every chat (they could not be named).
    let known: Set<string> | null = new Set();
    const listen = (name: string, table: string, event: 'INSERT' | 'UPDATE', filters: string[] | null, heard: (payload: { commit_timestamp?: unknown; new?: unknown }) => void) => {
      let c = liveChannel(`${name}-${uid}`);
      for (const filter of filters ?? [undefined]) c = c.on('postgres_changes', { event, schema: 'public', table, ...(filter ? { filter } : {}) }, heard);
      // Listening: a message sent before then is in no event (one coalesced inbox read,
      // none when the app's sync catch-up already read the inbox after this moment).
      open.push(c.subscribe(whenListening(gate.listening)));
    };
    const listenTo = (ids: string[] | null) => {
      if (stopped) return;
      const filters = ids && inFilters('conversation_id', ids, INBOX_FILTERS);
      const previous = open;
      open = [];
      known = ids && filters ? new Set(ids) : null;
      if (!filters || filters.length) {
        listen('inbox', 'messages', 'INSERT', filters, (payload) => {
          // Its conversation's last_message_at bump (same transaction) is not a second inbox reload.
          heardMessage(payload);
          gate.heard(payload);
        });
        // "Delete for everyone" elsewhere: the deleted message is hidden from you, so its
        // UPDATE never reaches you; the removal row does (members only), and the preview updates.
        // Its own channel: Realtime refuses a whole channel when one of its tables is missing,
        // and new messages must keep arriving whatever happens to this one.
        listen('inbox-removals', 'message_removals', 'INSERT', filters, gate.heard);
        // A chat renamed, or its photo changed (and every message's time, which the app's
        // sync layer knows not to reload for): the inbox, and an open chat's header.
        listen('inbox-chats', 'conversations', 'UPDATE', ids && filters ? inFilters('id', ids, INBOX_FILTERS) : null, heardConversation);
      }
      // The channels before go once the new ones are asked for: what is said in between is
      // read by the catch-up above when the new ones listen.
      previous.forEach((c) => void sb.removeChannel(c));
    };
    // Every chat I am a member of, also those the inbox does not list (a cleared chat comes back
    // with its next message). Unreadable, or too many to name: every chat, as before.
    let asking = false;
    let askAgain = false;
    // Chats the inbox lists that my list of chats did not name: never asked for twice.
    const unnamed = new Set<string>();
    let wanted: string[] = [];
    const name = () => {
      if (stopped) return;
      if (asking) {
        askAgain = true;
        return;
      }
      asking = true;
      Promise.resolve(
        sb
          .from('conversation_members')
          .select('conversation_id')
          .eq('user_id', uid)
          .limit(INBOX_FILTERS * IN_FILTER_MAX + 1),
      )
        .then(
          ({ data, error }) => (error || !data ? null : (data as { conversation_id: string }[]).map((r) => r.conversation_id)),
          () => null,
        )
        .then((ids) => {
          asking = false;
          if (ids) wanted.forEach((id) => !ids.includes(id) && unnamed.add(id));
          wanted = [];
          // The same chats as the channels already name: nothing to open again.
          const same = started && ids !== null && known !== null && ids.length === known.size && allKnown(known, ids);
          if (!same) listenTo(ids);
          started = true;
          if (askAgain) {
            askAgain = false;
            name();
          }
        });
    };
    name();
    inboxLive = {
      uid,
      users: 0,
      // A chat in the inbox that the channels do not name yet (I was just added to it).
      seen: (ids) => {
        if (!started || allKnown(known, ids)) return;
        const missing = ids.filter((id) => !known?.has(id) && !unnamed.has(id));
        if (!missing.length) return;
        wanted = [...wanted, ...missing];
        name();
      },
      stop: () => {
        stopped = true;
        gate.cancel();
        if (later) clearTimeout(later);
        open.forEach((c) => void sb.removeChannel(c));
        open = [];
      },
    };
  }
  const live = inboxLive;
  live.users += 1;
  return () => {
    live.users -= 1;
    if (live.users > 0 || inboxLive !== live) return;
    live.stop();
    inboxLive = null;
  };
}

/** The signed-in member's conversations, in the app's Conversation shape. */
export function useServerInbox(): { conversations: Conversation[]; refresh: () => void; loading: boolean; error: string | null } {
  const account = useAccount();
  const uid = account?.userId;
  const store = useInboxStore();
  // Another account on this phone: the previous one's inbox is never shown.
  const mine = Boolean(uid) && store.uid === uid;
  const rows: InboxRow[] = mine ? store.rows : NONE;

  const refresh = useCallback(() => {
    if (!uid) return;
    // The cache was emptied while this account stayed signed in (clearChatCache): the inbox is this
    // account's again before the read, or its answer would be dropped and the list would stay empty.
    if (useInboxStore.getState().uid !== uid) useInboxStore.setState({ uid, rows: [], for: '', error: null });
    refreshInbox(uid);
  }, [uid]);

  useEffect(() => {
    if (!supabase || !uid) return;
    // The last inbox seen (this launch, same account) shows at once while it refreshes.
    if (useInboxStore.getState().uid !== uid) useInboxStore.setState({ uid, rows: [], for: '', error: null });
    refreshInbox(uid);
    return listenInbox(uid);
  }, [uid]);
  useRefreshOn(['inbox', 'people'], refresh);

  // Memoised: a list rebuilt every render breaks any effect that depends on it.
  const conversations = useMemo(
    () =>
      rows.map(
        (r): Conversation => ({
      id: r.conversation_id,
      cityId: 'dubai',
      kind: KIND[r.kind],
      title: r.other_name ?? r.title,
      personIds: [],
      unread: r.unread,
      refId: r.ref_id ?? undefined,
      otherId: r.other_user_id ?? undefined,
      otherPhoto: r.other_photo ?? undefined,
      photoPath: r.photo_path ?? undefined,
      members: r.members ?? undefined,
      lastIsPhoto: r.last_kind === 'photo',
      lastIsVideo: r.last_kind === 'video',
      lastSenderName: r.last_sender_name ?? undefined,
      archived: Boolean(r.archived),
      universe: r.universe,
      womenOnly: Boolean(r.women_only),
      refTopic: r.ref_topic ?? undefined,
      refCategory: r.ref_category ?? undefined,
      refSub: r.ref_sub ?? undefined,
      refPlace: r.ref_place ?? undefined,
      country: r.ref_country ?? undefined,
      messages: r.last_body
        ? [{ id: `${r.conversation_id}-last`, from: r.last_sender === uid ? 'me' : r.last_sender ? 'member' : 'irly', text: shownBody(r.last_body), minAgo: 0, at: Date.parse(r.last_at) }]
        : [],
        }),
      ),
    [rows, uid],
  );
  return { conversations, refresh, loading: Boolean(uid) && !(mine && store.for === uid), error: mine && store.for === uid ? store.error : null };
}

/** A chat's universe, as the inbox told it (null: a private chat, every universe; undefined: not known here). */
export function useChatUniverse(conversationId: string): Conversation['universe'] {
  const uid = useAccount()?.userId;
  return useInboxStore((s) => (uid && s.uid === uid ? s.rows.find((r) => r.conversation_id === conversationId)?.universe : undefined));
}

/**
 * A chat's own row and my membership, as the thread and its photo (useChatPhoto)
 * both need them when a chat opens: asked once for both (they used to ask the
 * same two rows each, four requests for two). Shared only while on its way, so a
 * refresh always reads the server again.
 */
export type ConversationHead = {
  conv: {
    id: string;
    kind: InboxRow['kind'];
    title: string | null;
    community_id: string | null;
    activity_id: string | null;
    photo_path: string | null;
    activities: unknown;
    communities: unknown;
  } | null;
  error: string | null;
  me: { archived_at: string | null; role: string | null } | null;
};
const heads = new Map<string, Promise<ConversationHead>>();
export function conversationHead(conversationId: string, uid: string): Promise<ConversationHead> {
  if (!supabase) return Promise.resolve({ conv: null, error: 'The IRLY server is not configured', me: null });
  const k = `${uid}|${conversationId}`;
  const hit = heads.get(k);
  if (hit) return hit;
  const sb = supabase;
  const promise = Promise.all([
    sb
      .from('conversations')
      .select('id, kind, title, community_id, activity_id, photo_path, activities(category_id, title, sub_id, place_name, cover_path), communities(name, category_id, topic, cover_path)')
      .eq('id', conversationId)
      .maybeSingle(),
    sb.from('conversation_members').select('archived_at, role').eq('conversation_id', conversationId).eq('user_id', uid).maybeSingle(),
  ])
    .then(([c, m]): ConversationHead => ({ conv: (c.data as ConversationHead['conv']) ?? null, error: c.error?.message ?? null, me: (m.data as ConversationHead['me']) ?? null }))
    .finally(() => heads.delete(k));
  heads.set(k, promise);
  return promise;
}

type MemberRow = { user_id: string; first_name: string; photo_path: string | null; role: string };
type ThreadSnapshot = {
  rows: MessageRow[];
  names: Record<string, string>;
  people: Record<string, { name: string; photo: string | null; admin: boolean }>;
  refs: { community: string | null; activity: string | null };
  title: string;
  kind: InboxRow['kind'] | null;
  hasEarlier: boolean;
  archived: boolean;
};
/** Chats opened since launch (memory only, the 30 most recent), to reopen them instantly. */
const threadCache = new Map<string, ThreadSnapshot>();

type MessageRow = { id: string; sender_id: string | null; kind: string; body: string; created_at: string; ref_type?: string | null; ref_id?: string | null; media_path?: string | null; thumb_path?: string | null; reply_to?: string | null };

const PAGE = 50;
const COLS = 'id, sender_id, kind, body, created_at, ref_type, ref_id, media_path, thumb_path, reply_to';
// Oldest first; equal times (one transaction) keep a stable order, the same as the server's pages (created_at, id).
// Compared as times, not as text: the server drops trailing zeros ("…:36+00:00" for "…:36.000000"),
// and as text that exact second sorted after "…:36.5+00:00".
/** The microseconds below the millisecond (Date.parse stops at the millisecond). */
const subMs = (at: string) => {
  const f = /\.(\d+)/.exec(at);
  return f ? Number(f[1].padEnd(6, '0').slice(3, 6)) : 0;
};
const byTime = (a: MessageRow, b: MessageRow) =>
  Date.parse(a.created_at) - Date.parse(b.created_at) || subMs(a.created_at) - subMs(b.created_at) || a.id.localeCompare(b.id);
/** The messages before this one in that order: a page boundary inside equal times leaves no gap and no repeat. */
const olderThan = (m: MessageRow) => `created_at.lt."${m.created_at}",and(created_at.eq."${m.created_at}",id.lt.${m.id})`;
/** Adds rows (new or refetched) without duplicates, in time order. */
function merge(list: MessageRow[], more: MessageRow[]): MessageRow[] {
  if (!more.length) return list;
  const seen = new Map(list.map((m) => [m.id, m]));
  for (const m of more) seen.set(m.id, m);
  return [...seen.values()].sort(byTime);
}

/**
 * Your messages the server has not confirmed yet, by chat (`uid|conversation`):
 * kept when you leave the chat, so one still sending or failed (Retry) is there
 * when you come back. A confirmed one keeps its server row until the thread has it.
 * Kept on the phone too: a message not delivered when the app was closed (or
 * killed) is still there at the next start, as "Not sent. Retry" (never shown
 * as sent, never lost). A retry uses its own id, so one that did land is not
 * sent twice, and the thread drops it as soon as the server shows it.
 * Forgotten with the account's chats (clearChatCache: sign-out, another account).
 */
type Pending = Record<
  string,
  {
    body: string;
    at: string;
    failed: boolean;
    local?: string;
    media?: string | null;
    sent?: MessageRow;
    replyTo?: string;
    /** A video on its way: its file type, its preview (a local still, then its stored path). */
    video?: { type: string; poster?: string; thumb?: string | null };
  }
>;
type PendingByChat = Record<string, Pending>;
const usePendingStore = create<PendingByChat>()(
  persist(() => ({}) as PendingByChat, {
    name: storageName('irly-chat-pending'),
    storage: createJSONStorage(() => AsyncStorage),
    // Only what the server has not confirmed (a confirmed one is in the thread when it opens).
    partialize: (s) => {
      const out: PendingByChat = {};
      for (const [k, p] of Object.entries(s)) {
        const left = Object.entries(p).filter(([, m]) => !m.sent);
        if (left.length) out[k] = Object.fromEntries(left);
      }
      return out;
    },
    // Stored by an earlier run: whatever was "sending" then got no answer here, so it shows Retry.
    // Messages started in this run before the stored ones were read are kept alongside them.
    merge: (stored, current) => {
      const out: PendingByChat = {};
      for (const [k, p] of Object.entries((stored as PendingByChat | undefined) ?? {})) {
        out[k] = Object.fromEntries(Object.entries(p ?? {}).map(([id, m]) => [id, { ...m, failed: true }]));
      }
      for (const [k, p] of Object.entries(current)) out[k] = { ...out[k], ...p };
      return out;
    },
  }),
);
const NO_PENDING: Pending = {};

type Channel = ReturnType<NonNullable<typeof supabase>['channel']>;
/**
 * "Typing…" channels, one per conversation and shared by every open copy of
 * that chat: the client hands back the same channel for the same topic, so
 * it is removed only when the last screen using it goes.
 */
const typingChannels = new Map<string, { channel: Channel; listeners: Set<(who: string) => void> }>();
function joinTyping(typingTopic: string, onTyping: (who: string) => void): { channel: Channel; leave: () => void } {
  const sb = supabase!;
  let entry = typingChannels.get(typingTopic);
  if (!entry) {
    // A channel left behind (a reload during development) is replaced, not reused half set up.
    sb.getChannels()
      .filter((c) => c.topic === `realtime:${typingTopic}`)
      .forEach((c) => sb.removeChannel(c));
    const listeners = new Set<(who: string) => void>();
    const channel = sb
      // Public channel: the private one (migration 20261102000000 policies on realtime.messages)
      // delivered nothing on the live project; back to public until Realtime authorization is checked there.
      .channel(typingTopic, { config: { broadcast: { self: false } } })
      .on('broadcast', { event: 'typing' }, ({ payload }) => {
        const who = (payload as { uid?: string })?.uid;
        if (who) listeners.forEach((l) => l(who));
      })
      .subscribe();
    entry = { channel, listeners };
    typingChannels.set(typingTopic, entry);
  }
  const mine = entry;
  mine.listeners.add(onTyping);
  return {
    channel: mine.channel,
    leave: () => {
      mine.listeners.delete(onTyping);
      if (mine.listeners.size || typingChannels.get(typingTopic) !== mine) return;
      typingChannels.delete(typingTopic);
      void sb.removeChannel(mine.channel);
    },
  };
}

export type ServerMessage = Message & {
  at: number;
  name?: string;
  senderId: string | null;
  share?: { type: string; id: string | null };
  /** A photo or video message: its stored path in "chat-media", or a local file while it uploads. */
  media?: { path: string | null; local: string | null; video?: { thumb: string | null; localPoster: string | null } };
  /** Your own message on its way, or not delivered (offline, refused): never shown as sent when it is not. */
  status?: 'sending' | 'failed';
  /** The message this one answers (messages.reply_to), in the same chat. */
  replyTo?: string | null;
  /** Written by the IRLY team in an official community, signed IRLY (no sender, not a note). */
  official?: boolean;
};

export type ServerThread = {
  loading: boolean;
  error: string | null;
  title: string;
  kind: InboxRow['kind'] | null;
  /** The other member of a private chat (to report or block them). */
  otherId: string | null;
  /** Members by id: name, profile photo path, admin (from chat_members, kept live). */
  members: Record<string, { name: string; photo: string | null; admin: boolean }>;
  /** What the chat belongs to: its community or activity page. */
  communityId: string | null;
  activityId: string | null;
  /** Sends photos (each one message), shown at once and marked failed if the upload or send fails. */
  sendPhotos: (uris: string[]) => Promise<void>;
  /** Sends a video (one message), shown at once with its preview and marked failed if the upload or send fails. */
  sendVideo: (video: { uri: string; type?: string; poster?: string }) => Promise<void>;
  messages: ServerMessage[];
  /** True while older messages may exist above the first one shown. */
  hasEarlier: boolean;
  loadEarlier: () => Promise<void>;
  /** Sends a text, answering `replyTo` (a message of this chat) when given. */
  send: (text: string, replyTo?: string) => Promise<void>;
  /** Sends a message that failed again (same id: it can never arrive twice). */
  retry: (messageId: string) => Promise<void>;
  /** Reads the chat again after a load that failed (« Try again »). */
  reload: () => void;
  /** Deletes my message for everyone (author only). */
  remove: (messageId: string) => Promise<void>;
  /** Removes a message from my view only; the others keep it. */
  hideForMe: (messageId: string) => Promise<void>;
  /** This chat is archived in my list. */
  archived: boolean;
  /** Names of the members typing right now. */
  typing: string[];
  /** Call while the member types (sent at most every 2 seconds). */
  setTyping: () => void;
};

/**
 * One conversation, live: the latest messages, older ones on demand, new
 * ones as they arrive (and the ones missed while the app was in the
 * background or offline, fetched again on return), deletions, and who is
 * typing.
 */
export function useServerThread(conversationId: string): ServerThread {
  const account = useAccount();
  const uid = account?.userId;
  // A chat opened before (this launch) shows at once, then catches up with the server.
  const seen = uid ? threadCache.get(`${uid}|${conversationId}`) : undefined;
  // Opened from the inbox (or a chat listed there): its header (name, photo, kind) is known already.
  const [listed] = useState(() => (seen || !uid ? undefined : inboxRows(uid)?.find((r) => r.conversation_id === conversationId)));
  const [rows, setRows] = useState<MessageRow[]>(seen?.rows ?? []);
  const [names, setNames] = useState<Record<string, string>>(() => seen?.names ?? (listed?.other_user_id && listed.other_name ? { [listed.other_user_id]: listed.other_name } : {}));
  const [people, setPeople] = useState<Record<string, { name: string; photo: string | null; admin: boolean }>>(
    () => seen?.people ?? (listed?.other_user_id && listed.other_name ? { [listed.other_user_id]: { name: listed.other_name, photo: listed.other_photo, admin: false } } : {}),
  );
  const [refs, setRefs] = useState<{ community: string | null; activity: string | null }>(
    () => seen?.refs ?? { community: listed?.kind === 'community' ? listed.ref_id : null, activity: listed?.kind === 'activity' ? listed.ref_id : null },
  );
  const [title, setTitle] = useState(seen?.title ?? listed?.title ?? '');
  const [kind, setKind] = useState<InboxRow['kind'] | null>(seen?.kind ?? listed?.kind ?? null);
  const [loading, setLoading] = useState(!seen);
  const [error, setError] = useState<string | null>(null);
  // « Try again » after a load that failed: the whole read starts over.
  const [again, setAgain] = useState(0);
  const reload = useCallback(() => {
    // Asked again: also after « You are no longer in this chat », or the loader would never end.
    setGone(false);
    setError(null);
    setLoading(true);
    setAgain((n) => n + 1);
  }, []);
  const [hasEarlier, setHasEarlier] = useState(seen?.hasEarlier ?? false);
  const [archived, setArchived] = useState(seen?.archived ?? Boolean(listed?.archived));
  // Your messages not confirmed by the server yet: shown at once, marked "sending" or "failed".
  const pendingKey = `${uid ?? ''}|${conversationId}`;
  const pending = usePendingStore((s) => s[pendingKey] ?? NO_PENDING);
  const setPending = useCallback(
    (next: (p: Pending) => Pending) => usePendingStore.setState((s) => ({ [pendingKey]: next(s[pendingKey] ?? NO_PENDING) })),
    [pendingKey],
  );
  // Removed from the chat (left a group, community or activity elsewhere): its channels close.
  const [gone, setGone] = useState(false);
  const [typing, setTypingNames] = useState<Record<string, number>>({});
  const channelRef = useRef<Channel | null>(null);
  const lastTyping = useRef(0);
  // What is on screen, for the catch-up to see a gap without a stale closure.
  const rowsRef = useRef(rows);
  // Messages heard live or sent from here, by when (a count): a page asked before one arrived never drops it.
  const arrivedRef = useRef(new Map<string, number>());
  const arrivals = useRef(0);
  useEffect(() => {
    rowsRef.current = rows;
  }, [rows]);

  // Read only while this chat is actually seen: focused (no screen pushed on
  // top) and the app in front. A read skipped meanwhile is owed for the return.
  const focused = useRef(false);
  const owedRead = useRef(false);
  // A message from someone else since the last read (the inbox may not know it yet).
  const unseen = useRef(false);
  // One call per incoming message was one request per message on a busy chat. Now at most one
  // every 2.5 s and one at a time, and always a last one: the newest message ends up read
  // (the unread badge may be up to 2.5 s late). `flush`: send now what is still waiting.
  const reading = useRef({ chat: '', at: 0, busy: false, again: false, flush: false, timer: null as ReturnType<typeof setTimeout> | null });
  const markRead = useCallback(
    (flush = false) => {
      if (!supabase || !uid) return;
      const sb = supabase;
      const r = reading.current;
      const go = (now: boolean) => {
        if (!now && (!focused.current || AppState.currentState !== 'active')) {
          owedRead.current = true;
          return;
        }
        if (r.chat !== conversationId) {
          r.chat = conversationId;
          r.at = 0;
        }
        if (r.busy) {
          r.again = true;
          return;
        }
        const wait = now ? 0 : r.at + READ_EVERY_MS - Date.now();
        if (wait > 0) {
          r.timer ??= setTimeout(() => {
            r.timer = null;
            go(false);
          }, wait);
          return;
        }
        if (r.timer) clearTimeout(r.timer);
        r.timer = null;
        r.at = Date.now();
        r.busy = true;
        owedRead.current = false;
        const fresh = unseen.current || mayBeUnread(uid, conversationId);
        unseen.current = false;
        sb.rpc('mark_conversation_read', { p_conversation: conversationId })
          .then(
            ({ error: e }) => {
              if (e) {
                // Not recorded (a slow or unreachable server): still owed, the next read asks again.
                owedRead.current = true;
                unseen.current = true;
                return;
              }
              // Read here: the inbox shows it at once, and the echo of my own membership row
              // (which reloaded the inbox, this chat's photo, title and members) changes nothing more.
              markedReadHere(uid, conversationId);
              if (fresh) expectEcho('conversation_members', (row) => row.conversation_id === conversationId && row.user_id === uid);
            },
            () => {
              owedRead.current = true;
              unseen.current = true;
            },
          )
          // Whatever happened above, the next read is not blocked.
          .then(undefined, () => undefined)
          .then(() => {
            r.busy = false;
            if (!r.again) return;
            // A message arrived while this call was on its way: one more, for the last one.
            const last = r.flush;
            r.again = false;
            r.flush = false;
            go(last);
          });
      };
      if (!flush) go(false);
      else if (r.timer) go(true);
      else if (r.busy && r.again) r.flush = true;
    },
    [conversationId, uid],
  );
  useFocusEffect(
    useCallback(() => {
      focused.current = true;
      if (owedRead.current) markRead();
      return () => {
        focused.current = false;
        // Leaving the chat: a read still waiting for its turn is sent now, not lost.
        markRead(true);
      };
    }, [markRead]),
  );
  // Leaving the app: same, the system may close it before the wait is over.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s !== 'active') markRead(true);
    });
    return () => sub.remove();
  }, [markRead]);

  useEffect(() => {
    if (!supabase || !uid || gone) return;
    let alive = true;
    // The newest page, merged into what is on screen (first load, and after a gap).
    const latest = async () => {
      const { data, error: e } = await supabase!
        .from('messages')
        .select(COLS)
        .eq('conversation_id', conversationId)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })
        .order('id', { ascending: false })
        .limit(PAGE);
      if (e) throw new Error(e.message);
      return (data as MessageRow[]) ?? [];
    };
    // All at once: the chat, its newest messages, my own state and its members.
    // The messages show as soon as the chat and its newest page are in; the
    // member list (hundreds in a community) fills names and photos when it comes.
    // The chat's row and my membership: one read shared with the chat's photo (useChatPhoto).
    const head = conversationHead(conversationId, uid);
    const page = latest();
    const membersQ = supabase.rpc('chat_members', { p_conversation: conversationId });
    // The title: the chat's own, else (a private chat) the other member's name, once both answers are in.
    let otherName: string | undefined;
    let membersIn = false;
    let titled = false;
    let convTitle: string | null = null;
    const applyTitle = () => {
      if (!alive || !titled) return;
      if (convTitle) setTitle(convTitle);
      else if (otherName) setTitle(otherName);
      else if (membersIn) setTitle((t) => t || 'IRLY');
    };
    // Messages heard live (or sent) before the first page is in (the channel may join first).
    const arrived = arrivedRef.current;
    arrived.clear();
    membersQ.then(
      ({ data: members }) => {
        if (!alive) return;
        membersIn = true;
        if (!members) return applyTitle();
        const map: Record<string, string> = {};
        const full: Record<string, { name: string; photo: string | null; admin: boolean }> = {};
        (members as MemberRow[]).forEach((m) => {
          map[m.user_id] = m.first_name;
          full[m.user_id] = { name: m.first_name, photo: m.photo_path, admin: m.role === 'admin' };
        });
        primeFaces(Object.entries(full).map(([id, m]) => ({ id, path: m.photo })));
        setNames((old) => ({ ...old, ...map }));
        setPeople(full);
        otherName = Object.entries(map).find(([id]) => id !== uid)?.[1];
        applyTitle();
      },
      () => {
        membersIn = true;
        applyTitle();
      },
    );
    head.then(
      ({ me }) => {
        if (alive && me) setArchived(Boolean(me.archived_at));
      },
      () => undefined,
    );
    // The chat's own row, once read: its title, kind and what it belongs to.
    const applyHead = (conv: NonNullable<ConversationHead['conv']>) => {
      titled = true;
      convTitle = (conv.title as string | null) ?? null;
      applyTitle();
      setKind(conv.kind);
      setRefs({ community: (conv.community_id as string | null) ?? null, activity: (conv.activity_id as string | null) ?? null });
    };
    // The first load failed: the catch-up below reads the chat's row again, and clears the error when it works.
    let failed = false;
    const initial = (async () => {
      try {
        const [{ conv, error: e1 }, msgs] = await Promise.all([head, page]);
        if (!alive) return;
        if (e1 || !conv) {
          failed = true;
          setError(e1 ? friendlyError(e1) : 'This conversation is not available');
          setLoading(false);
          return;
        }
        applyHead(conv);
        setError(null);
        // The newest page replaces what was shown (deleted ones go), except messages that arrived live meanwhile.
        setRows((list) => merge(list.filter((x) => arrived.has(x.id)), msgs));
        setHasEarlier(msgs.length === PAGE);
        setLoading(false);
        markRead();
      } catch (e) {
        if (!alive) return;
        failed = true;
        // In the member's words (« No connection: try again »), never the raw « TypeError: Failed to fetch ».
        setError(e instanceof Error ? friendlyError(e.message) : 'Can’t reach IRLY right now');
        setLoading(false);
      }
    })();

    // Back from the background, a reconnection, or the channel starting to listen: fetch what was
    // missed. After the first page only, which would otherwise replace what this brought.
    const catchUp = () =>
      initial
        .then(async () => {
          if (!alive) return;
          // Heard live or sent after this moment: the page asked now cannot have it yet, so it stays.
          const asked = arrivals.current;
          // After a first load that failed: the chat's row too (its title and kind were never read).
          const [msgs, reread] = await Promise.all([latest(), failed ? conversationHead(conversationId, uid) : null]);
          if (!alive) return;
          if (reread) {
            // Still not readable: the error stays, with its « Try again ».
            if (reread.error || !reread.conv) return;
            failed = false;
            applyHead(reread.conv);
            setError(null);
          }
          const keep = (x: MessageRow) => (arrived.get(x.id) ?? 0) > asked;
          const shown = new Set(rowsRef.current.map((x) => x.id));
          const fromOthers = msgs.some((x) => x.sender_id !== uid && !shown.has(x.id));
          const newest = rowsRef.current[rowsRef.current.length - 1];
          const oldest = msgs.length === PAGE ? msgs[msgs.length - 1] : null;
          if (oldest && (!newest || byTime(oldest, newest) > 0)) {
            // More than a page missed: merging would leave a hole between the two.
            // The newest page is the chat now; older ones load on demand.
            setRows((list) => merge(list.filter((x) => keep(x) || byTime(x, msgs[0]) > 0), msgs));
            setHasEarlier(true);
          } else {
            // The newest page replaces its own span: messages deleted meanwhile go too.
            setRows((list) => merge(list.filter((x) => keep(x) || (oldest !== null && byTime(x, oldest) < 0)), msgs));
          }
          // Nothing new from the others: nothing to mark read (and no request).
          if (fromOthers || owedRead.current) {
            unseen.current = unseen.current || fromOthers;
            markRead();
          }
        })
        .catch(() => undefined);

    // Both channels start listening within moments of each other: one catch-up for the two.
    let soon: ReturnType<typeof setTimeout> | null = null;
    const catchUpSoon = () => {
      if (soon) return;
      soon = setTimeout(() => {
        soon = null;
        catchUp();
      }, 150);
    };
    // "Typing…" needs every member on the same topic (data changes do not):
    // one shared topic per conversation.
    const typingChannel = joinTyping(`typing:${conversationId}`, (who) => {
      if (who === uid) return;
      setTypingNames((t) => ({ ...t, [who]: Date.now() }));
    });
    channelRef.current = typingChannel.channel;
    const channel = liveChannel(`thread-${conversationId}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` }, (payload) => {
        const m = payload.new as MessageRow;
        arrived.set(m.id, ++arrivals.current);
        setRows((list) => merge(list, [m]));
        if (m.sender_id) setTypingNames((t) => (m.sender_id! in t ? Object.fromEntries(Object.entries(t).filter(([k]) => k !== m.sender_id)) : t));
        // My own message (sent from here or another phone) leaves nothing unread.
        if (m.sender_id === uid && !owedRead.current) return;
        unseen.current = true;
        markRead();
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` }, (payload) => {
        const m = payload.new as MessageRow & { deleted_at?: string | null };
        // A change to a message older than what is loaded stays out: added, it would become the oldest
        // one here and « load earlier » would skip everything between it and the rest.
        setRows((list) => (m.deleted_at ? list.filter((x) => x.id !== m.id) : !list.length || list.some((x) => x.id === m.id) || m.created_at >= list[0].created_at ? merge(list, [m]) : list));
      })
      // Listening (first time or after a dropped connection): the gap is filled from the server.
      .subscribe(whenListening(catchUpSoon));
    // Deleted for everyone by its sender: RLS hides the deleted row from the other members,
    // so they never get the UPDATE above. The removal row (members only) carries it instead.
    // Its own channel, so a problem with it can never stop new messages from arriving.
    const removals = liveChannel(`thread-removals-${conversationId}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'message_removals', filter: `conversation_id=eq.${conversationId}` }, (payload) => {
        const removed = (payload.new as { message_id?: string }).message_id;
        if (!removed) return;
        // A message heard live while the first page loads must not come back with it.
        arrived.delete(removed);
        setRows((list) => (list.some((x) => x.id === removed) ? list.filter((x) => x.id !== removed) : list));
        // The preview: the inbox hears this removal itself (listenInbox); only its list, not every inbox screen.
        if (inboxLive?.uid !== uid) refreshInbox(uid);
      })
      // A removal missed before listening: the newest page replaces its span (deleted ones go).
      .subscribe(whenListening(catchUpSoon));
    const app = AppState.addEventListener('change', (st) => {
      if (st === 'active') catchUp();
    });
    return () => {
      alive = false;
      if (soon) clearTimeout(soon);
      app.remove();
      channelRef.current = null;
      supabase?.removeChannel(channel);
      supabase?.removeChannel(removals);
      typingChannel.leave();
    };
  }, [conversationId, uid, markRead, gone, again]);

  // "Typing…" fades 4 seconds after the last signal.
  const typingCount = Object.keys(typing).length;
  useEffect(() => {
    if (!typingCount) return;
    const h = setInterval(() => {
      const now = Date.now();
      setTypingNames((t) => {
        const keep = Object.entries(t).filter(([, at]) => now - at < 4000);
        return keep.length === Object.keys(t).length ? t : Object.fromEntries(keep);
      });
    }, 1000);
    return () => clearInterval(h);
  }, [typingCount]);

  const loadEarlier = useCallback(async () => {
    if (!supabase || !rows.length) return;
    const { data, error: e } = await supabase
      .from('messages')
      .select(COLS)
      .eq('conversation_id', conversationId)
      .is('deleted_at', null)
      .or(olderThan(rows[0]))
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .limit(PAGE);
    if (e) throw new Error(e.message);
    const older = (data as MessageRow[]) ?? [];
    setRows((list) => merge(list, older));
    setHasEarlier(older.length === PAGE);
  }, [conversationId, rows]);

  // The id is made here, so the realtime echo, the insert's answer and a retry are one message.
  const deliver = useCallback(
    async (id: string, text: string, media?: string, replyTo?: string, video?: { thumb: string | null }) => {
      if (!supabase || !uid) {
        // Not left "sending" forever: the bubble shows Retry.
        setPending((p) => (p[id] ? { ...p, [id]: { ...p[id], failed: true } } : p));
        throw new Error('Sign in to send messages');
      }
      const row: Record<string, string> = { id, conversation_id: conversationId, sender_id: uid, body: text };
      if (media) Object.assign(row, { kind: video ? 'video' : 'photo', media_path: media });
      if (media && video?.thumb) row.thumb_path = video.thumb;
      if (replyTo) row.reply_to = replyTo;
      const { data, error: e } = await supabase.from('messages').insert(row).select(COLS).single();
      let sent = (data as MessageRow | null) ?? null;
      // Already there (a retry after a lost answer): that is a success, read back so it stays on screen.
      if (e?.code === '23505') sent = ((await supabase.from('messages').select(COLS).eq('id', id).maybeSingle()).data as MessageRow | null) ?? null;
      else if (e) {
        setPending((p) => (p[id] ? { ...p, [id]: { ...p[id], failed: true } } : p));
        throw new Error(
          /row-level|policy|blocked|not accept/i.test(e.message)
            ? // Refused in a group, activity or community chat: you are no longer in it (not "this member").
              kind && kind !== 'direct' && kind !== 'match'
              ? 'You are no longer in this chat'
              : 'This member does not accept messages from you'
            : /fetch|network/i.test(e.message)
              ? 'No connection: message not sent'
              : e.message,
        );
      }
      if (sent) {
        const done = sent;
        arrivedRef.current.set(done.id, ++arrivals.current);
        setRows((list) => merge(list, [done]));
      }
      // First message written: replies are worth a notification.
      void askPushInContext();
      // Shown from its server row until the thread has it (this screen, or the chat opened again meanwhile).
      setPending((p) => {
        const { [id]: mine, ...rest } = p;
        if (!mine) return rest;
        if (sent) return { ...rest, [id]: { ...mine, failed: false, sent } };
        // On the server already but not read back (a retry whose answer was lost twice): it stays on
        // screen, not failed, until the thread receives it.
        return e?.code === '23505' ? { ...rest, [id]: { ...mine, failed: false } } : rest;
      });
    },
    [conversationId, uid, kind, setPending],
  );
  const send = useCallback(
    async (text: string, replyTo?: string) => {
      const id = uuid();
      setPending((p) => ({ ...p, [id]: { body: text, at: new Date().toISOString(), failed: false, ...(replyTo ? { replyTo } : {}) } }));
      await deliver(id, text, undefined, replyTo);
    },
    [deliver, setPending],
  );
  // A photo: uploaded under the message's own id (a retry re-uses the same file), then sent.
  const deliverPhoto = useCallback(
    async (id: string, local: string) => {
      let path: string;
      try {
        path = await uploadChatPhoto(local, id);
      } catch (e) {
        setPending((p) => (p[id] ? { ...p, [id]: { ...p[id], failed: true } } : p));
        throw e;
      }
      setPending((p) => (p[id] ? { ...p, [id]: { ...p[id], media: path } } : p));
      await deliver(id, 'Photo', path);
    },
    [deliver, setPending],
  );
  const sendPhotos = useCallback(
    async (uris: string[]) => {
      const now = Date.now();
      const items = uris.map((local, i) => ({ id: uuid(), local, at: new Date(now + i).toISOString() }));
      setPending((p) => ({ ...p, ...Object.fromEntries(items.map((x) => [x.id, { body: 'Photo', at: x.at, failed: false, local: x.local, media: null }])) }));
      const results = await Promise.allSettled(items.map((x) => deliverPhoto(x.id, x.local)));
      const failed = results.find((r) => r.status === 'rejected') as PromiseRejectedResult | undefined;
      if (failed) throw failed.reason instanceof Error ? failed.reason : new Error('Photo not sent');
    },
    [deliverPhoto, setPending],
  );
  // A video: its preview first (a still, optional: the bubble shows a plain tile without it), then the
  // file, both named after the message's id (a retry re-uses them), then the message.
  const deliverVideo = useCallback(
    async (id: string, local: string, v: { type: string; poster?: string; thumb?: string | null }) => {
      let thumb = v.thumb ?? null;
      let path: string;
      try {
        if (v.poster && !thumb) {
          thumb = await uploadChatPhoto(v.poster, `${id}-poster`).catch(() => null);
          const kept = thumb;
          setPending((p) => (p[id]?.video ? { ...p, [id]: { ...p[id], video: { ...p[id].video!, thumb: kept } } } : p));
        }
        path = await uploadChatVideo(local, v.type, id);
      } catch (e) {
        setPending((p) => (p[id] ? { ...p, [id]: { ...p[id], failed: true } } : p));
        throw e;
      }
      setPending((p) => (p[id] ? { ...p, [id]: { ...p[id], media: path } } : p));
      await deliver(id, 'Video', path, undefined, { thumb });
    },
    [deliver, setPending],
  );
  const sendVideo = useCallback(
    async (video: { uri: string; type?: string; poster?: string }) => {
      const id = uuid();
      const v = { type: video.type ?? 'video/mp4', poster: video.poster };
      setPending((p) => ({ ...p, [id]: { body: 'Video', at: new Date().toISOString(), failed: false, local: video.uri, media: null, video: v } }));
      await deliverVideo(id, video.uri, v);
    },
    [deliverVideo, setPending],
  );
  const retry = useCallback(
    async (id: string) => {
      const m = pending[id];
      if (!m) return;
      setPending((p) => ({ ...p, [id]: { ...m, failed: false } }));
      if (m.video && m.local && !m.media) await deliverVideo(id, m.local, m.video);
      else if (m.local && !m.media) await deliverPhoto(id, m.local);
      else await deliver(id, m.body, m.media ?? undefined, m.replyTo, m.video ? { thumb: m.video.thumb ?? null } : undefined);
    },
    [deliver, deliverPhoto, deliverVideo, pending, setPending],
  );

  // A message that never reached the server (failed, shows Retry) is only on this phone: it goes from here.
  const discardUnsent = useCallback(
    (messageId: string) => {
      if (!pending[messageId]?.failed || rows.some((r) => r.id === messageId)) return false;
      setPending((p) => {
        const { [messageId]: _gone, ...rest } = p;
        return rest;
      });
      return true;
    },
    [pending, rows, setPending],
  );
  const remove = useCallback(async (messageId: string) => {
    if (!supabase || discardUnsent(messageId)) return;
    const { error: e } = await supabase.rpc('delete_my_message', { p_message: messageId });
    if (e) throw new Error(e.message);
    setRows((list) => list.filter((x) => x.id !== messageId));
    // Only the inbox's preview changed (its echo, the removal row, is then already read).
    if (uid) refreshInbox(uid);
  }, [discardUnsent, uid]);
  const hideForMe = useCallback(async (messageId: string) => {
    if (!supabase || discardUnsent(messageId)) return;
    const { error: e } = await supabase.rpc('hide_message_for_me', { p_message: messageId });
    if (e) throw new Error(/fetch|network/i.test(e.message) ? 'No connection: try again' : e.message);
    setRows((list) => list.filter((x) => x.id !== messageId));
    if (uid) refreshInbox(uid);
  }, [discardUnsent, uid]);

  const setTyping = useCallback(() => {
    const now = Date.now();
    if (!uid || now - lastTyping.current < 2000) return;
    lastTyping.current = now;
    channelRef.current?.send({ type: 'broadcast', event: 'typing', payload: { uid } }).catch(() => undefined);
  }, [uid]);

  // People you blocked stay out of shared chats too (the inbox already hides them in private ones).
  const blocked = useBlocked();
  useRefreshOn(['people'], blocked.refresh);
  const blockedIds = useMemo(() => new Set(blocked.list.map((b) => b.userId)), [blocked.list]);
  // In the thread (its server row, from the insert's answer, the realtime echo or a catch-up):
  // nothing left to keep for it. A send whose answer was lost but which did land shows as
  // sent, never as "Not sent. Retry" next to its own server copy.
  useEffect(() => {
    const done = Object.keys(pending).filter((id) => rows.some((r) => r.id === id));
    if (!done.length) return;
    setPending((p) => Object.fromEntries(Object.entries(p).filter(([id]) => !done.includes(id))));
  }, [pending, rows, setPending]);
  const inRows = useMemo(() => new Set(rows.map((r) => r.id)), [rows]);
  const messages = useMemo(
    () =>
      [
        // Sent from here and confirmed, but not in the thread yet (sent before this screen opened): their server rows.
        ...merge(rows, Object.values(pending).flatMap((p) => (p.sent ? [p.sent] : []))).filter((r) => !r.sender_id || !blockedIds.has(r.sender_id)),
        // Pending ones, until the server confirms them (then they are in rows with the same id).
        ...Object.entries(pending)
          .filter(([id, p]) => !p.sent && !rows.some((r) => r.id === id))
          .map(([id, p]): MessageRow & { local?: string } => ({ id, sender_id: uid ?? null, kind: p.video ? 'video' : p.local ? 'photo' : 'text', body: p.body, created_at: p.at, media_path: p.media ?? null, thumb_path: p.video?.thumb ?? null, local: p.local, reply_to: p.replyTo ?? null })),
      ].map(
        (r: MessageRow & { local?: string }): ServerMessage => ({
          id: r.id,
          from: r.sender_id === uid ? 'me' : r.sender_id ? r.sender_id : 'irly',
          senderId: r.sender_id,
          name: r.sender_id ? names[r.sender_id] : undefined,
          text: r.kind === 'share' ? shownBody(r.body) : r.body,
          minAgo: 0,
          at: Date.parse(r.created_at),
          // A share of something removed since (a deleted Live or post) says so and opens nothing.
          share: r.kind === 'share' && r.ref_type && r.body !== GONE_SHARE ? { type: r.ref_type, id: r.ref_id ?? null } : undefined,
          media:
            (r.kind === 'photo' || r.kind === 'video') && (r.media_path || r.local)
              ? {
                  path: r.media_path ?? null,
                  local: r.local ?? (r.id in pending ? (pending[r.id].local ?? null) : null),
                  video: r.kind === 'video' ? { thumb: r.thumb_path ?? null, localPoster: pending[r.id]?.video?.poster ?? null } : undefined,
                }
              : undefined,
          // Only while the server has not given it back: a row of the thread is a message sent.
          status: pending[r.id] && !pending[r.id].sent && !inRows.has(r.id) ? (pending[r.id].failed ? 'failed' : 'sending') : undefined,
          replyTo: r.reply_to ?? null,
          official: !r.sender_id && r.kind === 'text',
        }),
      ),
    [rows, names, uid, pending, blockedIds, inRows],
  );
  const otherId = kind === 'direct' || kind === 'match' ? (Object.keys(names).find((id) => id !== uid) ?? null) : null;
  const typingNames = useMemo(() => Object.keys(typing).map((id) => names[id] ?? 'Someone'), [typing, names]);
  // Names and the chat's title follow the server: someone who joins later, a new
  // first name, a renamed activity or community.
  const unknown = useMemo(() => [...new Set(rows.map((r) => r.sender_id).filter((id): id is string => Boolean(id) && !(id! in names)))].sort().join(','), [rows, names]);
  const peopleV = useSyncVersion('people');
  const inboxV = useSyncVersion('inbox');
  const membersAsked = useRef('');
  const membersAt = useRef(0);
  useEffect(() => {
    if (!supabase || !uid || loading || gone) return;
    // The first load brought the members already; asked again when someone new writes or a profile changes.
    const ask = `${conversationId}|${unknown}|${peopleV}|${inboxV}`;
    const first = !membersAsked.current;
    const same = membersAsked.current === ask;
    const onlyInbox = membersAsked.current.slice(0, membersAsked.current.lastIndexOf('|')) === ask.slice(0, ask.lastIndexOf('|'));
    membersAsked.current = ask;
    if (first) membersAt.current = Date.now();
    if (first || same) return;
    let alive = true;
    const sb = supabase;
    // Every message bumps the inbox: then the member list (hundreds in a community) is read at most every 15 s, never skipped.
    const wait = onlyInbox ? Math.max(0, membersAt.current + 15_000 - Date.now()) : 0;
    const timer = setTimeout(() => {
    membersAt.current = Date.now();
    Promise.all([
      sb.from('conversations').select('title').eq('id', conversationId).maybeSingle(),
      sb.rpc('chat_members', { p_conversation: conversationId }),
    ]).then(([{ data: conv, error: convError }, { data: members }]) => {
      if (!alive) return;
      // The chat answered, but not to me: I left it or was removed (elsewhere). Its channels close.
      if (!convError && !conv) {
        threadCache.delete(`${uid}|${conversationId}`);
        setError('You are no longer in this chat');
        setGone(true);
        return;
      }
      const map: Record<string, string> = {};
      const full: Record<string, { name: string; photo: string | null; admin: boolean }> = {};
      ((members as MemberRow[] | null) ?? []).forEach((m) => {
        map[m.user_id] = m.first_name;
        full[m.user_id] = { name: m.first_name, photo: m.photo_path, admin: m.role === 'admin' };
      });
      primeFaces(Object.entries(full).map(([id, m]) => ({ id, path: m.photo })));
      setNames((old) => ({ ...old, ...map }));
      setPeople(full);
      if (conv?.title) setTitle(conv.title);
    });
    }, wait);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [conversationId, uid, loading, gone, unknown, peopleV, inboxV]);
  // Kept for the next opening of this chat.
  useEffect(() => {
    if (!uid || loading || error) return;
    const k = `${uid}|${conversationId}`;
    threadCache.delete(k);
    threadCache.set(k, { rows: rows.slice(-PAGE), names, people, refs, title, kind, hasEarlier: hasEarlier || rows.length > PAGE, archived });
    if (threadCache.size > 30) threadCache.delete(threadCache.keys().next().value!);
  }, [uid, conversationId, loading, error, rows, names, people, refs, title, kind, hasEarlier, archived]);
  return {
    loading: uid ? loading : false,
    error,
    title,
    kind,
    otherId,
    members: people,
    communityId: refs.community,
    activityId: refs.activity,
    messages,
    hasEarlier,
    loadEarlier,
    send,
    sendPhotos,
    sendVideo,
    retry,
    reload,
    remove,
    hideForMe,
    archived,
    typing: typingNames,
    setTyping,
  };
}

/**
 * What you were writing in each chat, not sent yet: leaving the chat (a
 * profile, a photo, another chat) and coming back gives it back. Memory only,
 * and forgotten with the rest of the account's chats (clearChatCache).
 */
const drafts = new Map<string, string>();
export const chatDraft = {
  get: (conversationId: string): string => drafts.get(conversationId) ?? '',
  set: (conversationId: string, text: string): void => {
    if (text.trim()) drafts.set(conversationId, text);
    else drafts.delete(conversationId);
  },
};

/** Archives (or brings back) a conversation in MY list only; the others are not affected. */
export async function setConversationArchived(conversationId: string, archived: boolean): Promise<void> {
  if (!supabase) throw new Error('The IRLY server is not configured');
  const { error } = await supabase.rpc('set_conversation_archived', { p_conversation: conversationId, p_archived: archived });
  if (error) throw new Error(/fetch|network/i.test(error.message) ? 'No connection: try again' : error.message);
  changed('inbox');
}

/**
 * Removes a conversation and its history from MY list only. The others keep
 * everything; if someone writes again, it comes back with the new messages.
 */
export async function removeConversationForMe(conversationId: string): Promise<void> {
  if (!supabase) throw new Error('The IRLY server is not configured');
  const { error } = await supabase.rpc('remove_conversation_for_me', { p_conversation: conversationId });
  if (error) throw new Error(/fetch|network/i.test(error.message) ? 'No connection: try again' : error.message);
  changed('inbox');
}

/** Signed out or account deleted: the previous member's inbox and opened chats are forgotten on this phone. */
export function clearChatCache(): void {
  threadCache.clear();
  heads.clear();
  drafts.clear();
  readHere.clear();
  usePendingStore.setState({}, true);
  inboxRead = null;
  inboxReadAt = -Infinity;
  resetSyncEchoes();
  if (inboxSoon) clearTimeout(inboxSoon.timer);
  inboxSoon = null;
  useInboxStore.setState({ uid: '', rows: [], for: '', error: null });
  useServerUnread.setState({ n: 0 });
}
