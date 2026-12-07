import { webLink } from '@/config/app';
import { useRouter } from 'expo-router';
import { cityDayKey, cityWhen } from '@/lib/time';
import { t as tx } from '@/i18n';
import { formatAmount } from '@/lib/format';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ActionBar } from '@/components/social/ActionBar';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/Controls';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { toast } from '@/components/ui/Toast';
import { Film } from '@/components/visual/Film';
import { Photo } from '@/components/visual/Photo';
import { filmFor } from '@/data/photos';
import { CATEGORY_BY_ID, ideaPhoto, type CategoryKey } from '@/data/catalog/categories';
import { areaName, CITIES } from '@/data/destinations';
import type { CityId } from '@/data/types';
import { useAccount, useAuthStatus } from '@/features/auth/account';
import { CoverEditor, type CoverLibrary } from '@/components/visual/CoverEditor';
import { isLibraryUrl, libraryFor, libraryKindOf } from '@/features/create/photoLibrary';
import { isContentStaff, useStaffRole } from '@/features/admin/api';
import { setActivityCover } from '@/features/server/covers';
import { cancelServerActivity, deleteServerActivity, icsFor, joinServerActivity, leaveServerActivity, updateServerActivity, useServerActivity } from '@/features/server/activities';
import { Sheet } from '@/components/ui/Sheet';
import { openEditActivity } from '@/features/create/createStore';
import { confirm } from '@/lib/confirm';
import { openReport } from '@/features/moderation/reportStore';
import { hideItem, openDirect, useEngagement } from '@/features/server/engage';
import { useActivityCards } from '@/features/server/activityCards';
import { displayCommunityName } from '@/features/community/name';
import { CommunityThumb } from '@/features/community/CommunityThumb';
import { findEvent } from '@/data/repo';
import { useActivityEventKey } from '@/features/events/goTogether';
import { openHero } from '@/features/hero/heroStore';
import { PressableScale } from '@/motion/PressableScale';
import { track } from '@/lib/analytics';
import { haptic } from '@/motion/haptics';
import { addToPhoneCalendar } from '@/lib/phoneCalendar';
import { useNow } from '@/lib/useNow';
import { radius, space } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { useBusy } from '@/lib/useBusy';
import { GlassLayer } from '@/components/ui/GlassLayer';
import { Ambient } from '@/components/visual/Ambient';
import { enter } from '@/motion/enter';
import { ActivityPeople } from './ActivityPeople';

// The activity's own city time, wherever the phone is: « Saturday 25 October, 19:30 – 21:30 », the end marked when it is the next day.
const when = (startsAt: number, endsAt: number | null, cityId: string) => {
  const start = cityWhen(startsAt, cityId, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  if (!endsAt) return start;
  const end = cityWhen(endsAt, cityId, { hour: '2-digit', minute: '2-digit' });
  return `${start} – ${end}${cityDayKey(endsAt, cityId) !== cityDayKey(startsAt, cityId) ? ` ${tx('(next day)')}` : ''}`;
};

/**
 * The canonical page of a member activity or event (one id, linked from
 * Home, Discover, the map, chats, the calendar, notifications, shares and
 * the assistant). Join is capacity-safe and opens the activity chat.
 *
 * The route (app/a/[id]) shows it full screen on phones; a list + detail
 * screen on a wide screen shows it in its right pane (`pane`): no Back
 * there (the list stays beside it), the action still pinned at the bottom.
 */
export function ActivityDetailView(props: { id: string; pane?: boolean; onClose?: () => void }) {
  // Another activity starts fresh (join confirmation, host sheet), even in a pane that stays on screen.
  return <ActivityDetail key={props.id} {...props} />;
}

function ActivityDetail({ id, pane = false, onClose }: { id: string; pane?: boolean; onClose?: () => void }) {
  const reducedMotion = useReducedMotion();
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const account = useAccount();
  const { detail: a, loading, error, refresh } = useServerActivity(id);
  const contentStaff = isContentStaff(useStaffRole());
  const eng = useEngagement('activity', a ? [a.id] : []);
  // Its live card: the origin community's name and whether its organiser accepts a message from me.
  const card = useActivityCards(a ? [a.id] : []).get(id);
  // Made from an IRLY event (« Go together »): that event, one tap away.
  const eventKey = useActivityEventKey(id);
  const [busy, setBusy] = useState(false);
  // Right after joining: the button confirms ("You're in") until the page knows you are going,
  // and at least a beat, so it never flashes back to Join while the detail refreshes.
  const [confirming, setConfirming] = useState(false);
  const [held, setHeld] = useState(false);
  const [managing, setManaging] = useState(false);
  const now = useNow();
  const auth = useAuthStatus();

  // Back to where the page came from; in a pane, the screen around it decides (or there is nothing to go back to).
  const back = pane ? onClose : () => (router.canGoBack() ? router.back() : router.replace('/'));

  useEffect(() => {
    if (a) track(a.format === 'event' ? 'EVENT_VIEW' : 'ACTIVITY_VIEW', { category: a.categoryId });
  }, [a?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Never a bare spinner: on a slow answer the page still says what it is (as the place and community pages do).
  if (auth === 'unknown') {
    return (
      <Centered>
        <ActivityIndicator />
        <Text variant="body" tone="secondary" align="center">
          Loading the activity…
        </Text>
      </Centered>
    );
  }
  if (!eng.signedIn) {
    return (
      <Centered>
        <Text variant="titleM" align="center">
          Sign in to see this activity
        </Text>
        <Button label="Sign in" onPress={() => router.push('/account')} />
        {back ? <Button label="Back" variant="secondary" onPress={back} /> : null}
      </Centered>
    );
  }
  if (loading) {
    return (
      <Centered>
        <ActivityIndicator color={t.c.text} />
        <Text variant="body" tone="secondary" align="center">
          Loading the activity…
        </Text>
      </Centered>
    );
  }
  if (!a && error) {
    return (
      <Centered>
        <Text variant="titleM" align="center">
          Can’t reach IRLY right now
        </Text>
        <Text variant="body" tone="secondary" align="center">
          Check your connection and try again.
        </Text>
        <Button label="Try again" onPress={refresh} />
        {back ? <Button label="Back" variant="secondary" onPress={back} /> : null}
      </Centered>
    );
  }
  if (!a) {
    return (
      <Centered>
        <Text variant="titleM" align="center">
          This activity is no longer available
        </Text>
        {back ? <Button label="Back" variant="secondary" onPress={back} /> : null}
      </Centered>
    );
  }

  const city = CITIES[a.cityId as CityId];
  const category = CATEGORY_BY_ID[a.categoryId as CategoryKey];
  const going = a.myStatus === 'going';
  const hosting = a.creatorId === account?.userId;
  const full = a.capacity != null && a.going >= a.capacity && !going;
  // Same cutoff as the server's join: two hours after the start when no end is set.
  const over = (a.endsAt ?? a.startsAt + 2 * 3600_000) < now;
  const isEvent = a.format === 'event';
  // Only an event this app knows (the catalogue): an unknown key shows nothing.
  const linkedEvent = eventKey ? findEvent(eventKey) : undefined;
  const target = { type: 'activity' as const, id: a.id, title: a.title };

  const confirmingNow = confirming && (held || !going);
  // The host can also pick from the IRLY library (the type's photos, as when the activity was created); staff keep the upload.
  const coverLibrary: CoverLibrary | undefined = hosting
    ? {
        urls: libraryFor(libraryKindOf((category?.id ?? 'sport') as CategoryKey, a.title, a.placeName ?? undefined, category?.subs.find((s) => s.id === a.subId)?.label), { girl: t.flavor === 'girl' || a.girlOnly }),
        title: a.title,
        current: isLibraryUrl(a.coverUrl) ? a.coverUrl : null,
        choose: (url) => updateServerActivity(a.id, { libraryCover: url }),
      }
    : undefined;

  const join = async () => {
    // One join at a time (a second tap while the first is on its way does nothing).
    if (busy || confirming) return;
    setBusy(true);
    try {
      const res = await joinServerActivity(a.id);
      if (res === 'full') toast('Just filled up', 'x', 'live');
      else {
        haptic('success');
        track(isEvent ? 'EVENT_JOIN' : 'ACTIVITY_JOIN', { category: a.categoryId });
        toast("You're in. It's in your calendar and the chat is open", 'check', 'positive');
        setConfirming(true);
        setHeld(true);
        setTimeout(() => setHeld(false), 1400);
        // Never stuck on the confirmation if the refresh does not come back.
        setTimeout(() => setConfirming(false), 6000);
      }
      refresh();
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Could not join', 'x', 'live');
    } finally {
      setBusy(false);
    }
  };

  const leave = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await leaveServerActivity(a.id);
      track('ACTIVITY_LEAVE', { category: a.categoryId });
      toast('You left. Spot released', 'check', 'brand');
      refresh();
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Could not leave', 'x', 'live');
    } finally {
      setBusy(false);
    }
  };

  const addToCalendar = async () => {
    try {
      const res = await addToPhoneCalendar({
        title: a.title,
        startsAt: a.startsAt,
        endsAt: a.endsAt,
        location: `${a.placeName ? `${a.placeName}, ` : ''}${city ? areaName(city, a.areaId) : a.areaId}`,
        url: webLink(`/a/${a.id}`),
        ics: icsFor(a),
      });
      if (res === 'saved') toast('Added to your calendar', 'calendar', 'positive');
    } catch {
      toast('Could not open your calendar', 'x', 'live');
    }
  };

  // « Contact the organiser »: her private chat (opened or reused), when her settings allow it (the server checks again).
  const contact = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const conv = await openDirect(a.creatorId);
      router.push(`/messages/${conv}`);
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Could not open the chat', 'x', 'live');
    } finally {
      setBusy(false);
    }
  };
  const shareInChat = () => router.push(`/share?type=activity&id=${encodeURIComponent(a.id)}&title=${encodeURIComponent(a.title)}`);

  const more = () => {
    hideItem(target)
      .then(() => toast("Hidden. We won't suggest it again", 'eye', 'brand'))
      .catch(() => toast('Could not hide it', 'x', 'live'));
  };

  return (
    <View style={[styles.root, { backgroundColor: t.c.bg }]}>
      <Ambient />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 120 }} showsVerticalScrollIndicator={false}>
        <View style={styles.cover}>
          <Photo visual={{ photo: ideaPhoto((category?.id ?? 'sport') as CategoryKey, a.title, a.placeName ?? undefined, a.subId), uri: a.coverUrl }} light={city?.light} scrim="strong" style={StyleSheet.absoluteFill} width={1000} recyclingKey={`a-${a.id}`} drift />
          {!a.coverUrl && !reducedMotion && filmFor(ideaPhoto((category?.id ?? 'sport') as CategoryKey, a.title, a.placeName ?? undefined, a.subId)) ? (
            <Film uri={filmFor(ideaPhoto((category?.id ?? 'sport') as CategoryKey, a.title, a.placeName ?? undefined, a.subId))!} dim={0.4} />
          ) : null}
          {hosting || contentStaff ? (
            <CoverEditor style={[styles.coverEdit, { top: insets.top + 56 }]} hasOwn={Boolean(a.coverUrl)} staff={contentStaff && !hosting} save={(picked) => setActivityCover(a.id, picked)} library={coverLibrary} onChanged={refresh} />
          ) : null}
          <View style={[styles.coverText, { paddingBottom: space[5] }]}>
            <Text variant="overline" color="#FFFFFF">
              {[tx(isEvent ? 'Event' : (category?.label ?? 'Activity')), a.girlOnly ? 'IRLY Girl' : null].filter(Boolean).join(' · ')}
            </Text>
            <Text variant="displayM" color="#FFFFFF" numberOfLines={3} raw>
              {a.title}
            </Text>
          </View>
        </View>

        <Animated.View entering={enter.rise(0, 80)} style={styles.body}>
          {a.cancelled ? (
            <View style={[styles.banner, { backgroundColor: 'transparent', overflow: 'hidden' }]}>
              <GlassLayer radius={radius.lg} />
              <Icon name="x" size={18} color={t.c.live} />
              <Text variant="body">This activity was cancelled.</Text>
            </View>
          ) : null}
          <ActionBar target={target} eng={eng} />
          <Fact index={0} icon="clock" text={when(a.startsAt, a.endsAt, a.cityId)} />
          <Fact index={1} icon="pin" text={`${a.placeName ? `${a.placeName} · ` : ''}${city ? areaName(city, a.areaId) : a.areaId}`} />
          <Fact index={2} icon="users" text={`${a.going}${a.capacity ? ` / ${a.capacity}` : ''} ${tx('going')}${full ? ` · ${tx('Full')}` : ''}`} />
          <Fact index={3} icon="banknote" text={a.priceMinor ? `${a.currency} ${formatAmount(a.priceMinor / 100)}` : tx('Free')} />
          {a.creatorName ? (
            // The host's profile, one tap away.
            <PressableScale haptic="select" onPress={() => router.push(`/person/${a.creatorId}`)} style={styles.fact} accessibilityRole="button" accessibilityLabel={tx('Open {name}’s profile', { name: a.creatorName })} testID="activity-host">
              <Icon name="user" size={18} color={t.c.textSecondary} />
              <Text variant="body" style={{ flex: 1 }} numberOfLines={1}>
                {tx('Hosted by {name}', { name: a.creatorName })}
              </Text>
              <Icon name="chevronRight" size={16} color={t.c.textSecondary} />
            </PressableScale>
          ) : null}
          <ActivityPeople activityId={a.id} stamp={a} />
          {a.communityId && card?.communityName ? (
            // Its origin community (one activity, shown there too): one tap back to it.
            <PressableScale haptic="select" onPress={() => router.push(`/c/${a.communityId}`)} style={styles.fact} accessibilityLabel={tx('Open {title}', { title: card.communityName })}>
              {/* Its community's photo (its own, else IRLY's photo of its subject), as everywhere else. */}
              <CommunityThumb id={a.communityId} name={card.communityName} light={city?.light ?? 'dubai'} size={22} />
              <Text variant="body" style={{ flex: 1 }} numberOfLines={1}>
                {tx('Proposed in {name}', { name: tx(displayCommunityName({ name: card.communityName })) })}
              </Text>
              <Icon name="chevronRight" size={16} color={t.c.textSecondary} />
            </PressableScale>
          ) : null}
          {linkedEvent ? (
            // The event it was made for: its page lists this plan under « Going together ».
            <PressableScale haptic="select" onPress={() => openHero({ kind: 'event', id: linkedEvent.id })} style={styles.fact} accessibilityLabel={tx('Open {title}', { title: tx(linkedEvent.title) })}>
              <Icon name="ticket" size={18} color={t.c.textSecondary} />
              <Text variant="body" style={{ flex: 1 }} numberOfLines={1}>
                {tx('For the event {name}', { name: tx(linkedEvent.title) })}
              </Text>
              <Icon name="chevronRight" size={16} color={t.c.textSecondary} />
            </PressableScale>
          ) : null}
          {a.description ? (
            <View style={styles.about}>
              <Text variant="overline" tone="secondary">
                About
              </Text>
              <Text variant="body" raw>
                {a.description}
              </Text>
            </View>
          ) : null}
          <Text variant="caption" tone="tertiary">
            The exact meeting point is shared in the activity chat.
          </Text>
          <View style={styles.row}>
            {!a.cancelled ? <Button label="Share in a chat" icon="send" size="sm" variant="secondary" onPress={shareInChat} /> : null}
            {/* The Map tab, centred on it with its card open (its neighbourhood if it is not on the map). */}
            {!a.cancelled && !over ? (
              <Button label="See on the map" icon="map" size="sm" variant="secondary" onPress={() => router.push(`/map?activity=${encodeURIComponent(a.id)}&area=${encodeURIComponent(a.areaId)}`)} />
            ) : null}
            {!hosting && card?.canMessageHost ? <Button label="Contact the organiser" icon="message" size="sm" variant="secondary" loading={busy} onPress={contact} /> : null}
            <Button label="Add to my calendar" icon="calendar" size="sm" variant="secondary" onPress={addToCalendar} />
            <Button label="Not for me" icon="eye" size="sm" variant="ghost" onPress={more} />
          </View>
          {hosting ? null : (
            // Reporting stays one tap away (App Store guideline 1.2), out of the options above: a quiet
            // line at the end of the page, the same report sheet (with « also block »), sent to the team.
            <PressableScale
              haptic="select"
              onPress={() => openReport({ kind: 'activity', id: a.id, userId: a.creatorId }, a.creatorName ?? undefined)}
              style={styles.safety}
              accessibilityRole="button"
              accessibilityLabel={tx('Something wrong with this activity? Report it')}
              testID="activity-report"
            >
              <Icon name="flag" size={14} color={t.c.textTertiary} />
              <Text variant="caption" tone="tertiary" style={{ flexShrink: 1 }}>
                Something wrong with this activity?
              </Text>
              <Text variant="caption" tone="secondary" style={styles.safetyLink}>
                Report it
              </Text>
            </PressableScale>
          )}
        </Animated.View>
      </ScrollView>

      <View style={[styles.cta, { paddingBottom: Math.max(insets.bottom, 14), backgroundColor: 'transparent', borderColor: 'transparent', overflow: 'hidden' }]}>
        <GlassLayer level="thick" />
        {/* Each state of the action rises in, so joining reads as one gesture: Join → You're in → Open chat. */}
        <Animated.View key={confirmingNow ? 'done' : going ? 'in' : 'out'} entering={reducedMotion ? undefined : enter.rise(0)} style={styles.ctaRow}>
          {confirmingNow ? (
            <Button label="You're in" icon="check" variant="done" full haptic={false} onPress={() => undefined} />
          ) : going && a.conversationId ? (
            <>
              <View style={{ flex: 1 }}>
                <Button label="Open chat" icon="message" full onPress={() => router.push(`/messages/${a.conversationId}`)} />
              </View>
              {hosting ? null : <Button label="Leave" variant="secondary" loading={busy} onPress={leave} />}
            </>
          ) : a.primed && error ? (
            // Just created, but the full detail did not load: offer to try again (never a dead spinner).
            <Button label="Try again" full onPress={refresh} />
          ) : a.primed ? (
            // Just created: the page opened before its chat id arrived (a moment later).
            <Button label="Open chat" icon="message" full loading disabled onPress={() => undefined} />
          ) : a.cancelled ? (
            <Button label="Cancelled" disabled full onPress={() => undefined} />
          ) : over ? (
            <Button label="Ended" disabled full onPress={() => undefined} />
          ) : (
            <Button label={full ? 'Full' : isEvent ? 'Join event' : 'Join the activity'} icon="plus" full disabled={full} loading={busy} onPress={join} />
          )}
        </Animated.View>
      </View>

      <View style={[styles.top, { paddingTop: insets.top + 6 }]}>
        {back ? <IconButton icon="chevronLeft" label="Back" variant="glass" onPress={back} /> : <View />}
        {hosting ? <IconButton icon="settings" label="Manage your activity" variant="glass" onPress={() => setManaging(true)} /> : null}
      </View>
      {hosting ? (
        <HostSheet
          key={a.id}
          visible={managing}
          onClose={() => setManaging(false)}
          a={a}
          over={over}
          onEdit={() => {
            setManaging(false);
            // After the sheet has left: the form grows over the page, filled with the activity as it is now.
            setTimeout(
              () =>
                openEditActivity({
                  id: a.id,
                  title: a.title,
                  description: a.description,
                  categoryId: a.categoryId,
                  subId: a.subId,
                  cityId: a.cityId,
                  areaId: a.areaId,
                  placeName: a.placeName,
                  startsAt: a.startsAt,
                  endsAt: a.endsAt,
                  priceMinor: a.priceMinor,
                  currency: a.currency,
                  capacity: a.capacity,
                  going: a.going,
                  girlOnly: a.girlOnly,
                  coverUrl: a.coverUrl,
                }),
              250,
            );
          }}
          onCancelled={() => {
            toast('Cancelled. Participants were notified', 'check', 'brand');
            refresh();
          }}
          onDeleted={() => {
            toast('Activity deleted', 'check', 'brand');
            back?.();
          }}
        />
      ) : null}
    </View>
  );
}

/**
 * The organiser's tools: edit, cancel, delete. « Edit » opens the creation form
 * on this activity (features/create, edit mode); every screen showing it
 * (lists, map, calendar, chat title, search) follows through the sync channel.
 */
function HostSheet({ visible, onClose, a, over, onEdit, onCancelled, onDeleted }: { visible: boolean; onClose: () => void; a: { id: string; cancelled: boolean }; over: boolean; onEdit: () => void; onCancelled: () => void; onDeleted: () => void }) {
  // Cancel / Delete wait for the server: one at a time, a spinner meanwhile (a second tap asked again, then failed).
  const ending = useBusy<'cancel' | 'delete'>();
  return (
    <Sheet visible={visible} onClose={onClose} title="Your activity" subtitle="You organise it" scroll>
      <View style={{ gap: 12, paddingBottom: 12 }}>
        {!a.cancelled && !over ? (
          <Button label="Edit" icon="edit" full haptic="select" disabled={ending.busy !== null} onPress={onEdit} />
        ) : (
          // The server refuses it too (public.update_activity): what people saw is what stays.
          <Text variant="caption" tone="secondary" align="center">
            {a.cancelled ? 'A cancelled activity can no longer be edited.' : 'This activity is over: it can no longer be edited.'}
          </Text>
        )}
        {!a.cancelled && !over ? (
          <Button
            label="Cancel activity"
            icon="x"
            variant="secondary"
            full
            loading={ending.busy === 'cancel'}
            disabled={ending.busy !== null}
            onPress={() =>
              ending.isRunning() ||
              confirm('Cancel this activity? Participants will be notified.', () =>
                void ending.run('cancel', () =>
                  cancelServerActivity(a.id)
                    .then(() => {
                      onClose();
                      onCancelled();
                    })
                    .catch((e: unknown) => toast(e instanceof Error ? e.message : 'Could not cancel', 'x', 'live')),
                ),
              'Cancel activity')
            }
          />
        ) : null}
        <Button
          label="Delete activity"
          icon="x"
          variant="danger"
          full
          loading={ending.busy === 'delete'}
          disabled={ending.busy !== null}
          onPress={() =>
            ending.isRunning() ||
            confirm('Delete this activity? It disappears for everyone, with its chat.', () =>
              void ending.run('delete', () =>
                deleteServerActivity(a.id)
                  .then(() => {
                    onClose();
                    onDeleted();
                  })
                  .catch((e) => toast(e instanceof Error ? e.message : 'Could not delete', 'x', 'live')),
              ),
            )
          }
        />
      </View>
    </Sheet>
  );
}

function Fact({ index, icon, text }: { index: number; icon: IconName; text: string }) {
  const t = useTheme();
  const reduced = useReducedMotion();
  return (
    <Animated.View entering={reduced ? undefined : enter.rise(index, 140)} style={styles.fact}>
      <Icon name={icon} size={18} color={t.c.textSecondary} />
      <Text variant="body" style={{ flex: 1 }}>
        {text}
      </Text>
    </Animated.View>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  const t = useTheme();
  return (
    <View style={[styles.centered, { backgroundColor: t.c.bg }]}>
      <Ambient />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  cover: { height: 360, justifyContent: 'flex-end' },
  coverEdit: { position: 'absolute', right: space.gutter },
  coverText: { paddingHorizontal: space.gutter, gap: 6 },
  body: { padding: space.gutter, gap: 14 },
  fact: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  about: { gap: 4 },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: radius.lg },
  cta: { position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', gap: 10, paddingHorizontal: space.gutter, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth },
  ctaRow: { flex: 1, flexDirection: 'row', gap: 10 },
  top: { position: 'absolute', left: space.gutter, right: space.gutter, top: 0, flexDirection: 'row', justifyContent: 'space-between' },
  safety: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 6, rowGap: 2, alignSelf: 'flex-start', paddingVertical: 10, marginTop: 4 },
  safetyLink: { textDecorationLine: 'underline' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: space.gutter },
});
