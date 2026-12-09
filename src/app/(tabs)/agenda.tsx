import { useRouter } from 'expo-router';
import { memo, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, ScrollView, StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { Chip, Field, SectionHeader } from '@/components/ui/Controls';
import { GlassLayer } from '@/components/ui/GlassLayer';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { toast } from '@/components/ui/Toast';
import { InboxButtons, MapButton } from '@/components/navigation/Headers';
import { useTabBarSpace } from '@/components/navigation/TabBar';
import { Photo } from '@/components/visual/Photo';
import { Ambient } from '@/components/visual/Ambient';
import { cardPlace, cardPrice } from '@/components/cards/ActivityCards';
import { CATEGORIES, CATEGORY_BY_ID, type CategoryKey } from '@/data/catalog/categories';
import { DoorTile } from '@/features/discover/DiscoverPages';
import { CITIES } from '@/data/destinations';
import type { CityId } from '@/data/types';
import { openCreate } from '@/features/create/createStore';
import { joinServerActivity, useServerActivities, type ServerActivity } from '@/features/server/activities';
import { track } from '@/lib/analytics';
import { t as tx } from '@/i18n';
import { cityDayKey, cityWhen } from '@/lib/time';
import { enter } from '@/motion/enter';
import { haptic } from '@/motion/haptics';
import { PressableScale } from '@/motion/PressableScale';
import { useCityId } from '@/state/store';
import { radius, space } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

/** When an activity without an end time counts as over: two hours after it starts (as the server's list). */
const DEFAULT_LENGTH = 2 * 3600_000;
const DAY = 24 * 3600_000;

type FilterId = 'today' | 'tomorrow' | 'week' | 'sport' | 'outings' | 'food' | 'networking';
const FILTERS: { id: FilterId; label: string; icon: IconName; category?: CategoryKey }[] = [
  { id: 'today', label: 'Today', icon: 'clock' },
  { id: 'tomorrow', label: 'Tomorrow', icon: 'calendar' },
  { id: 'week', label: 'This week', icon: 'calendar' },
  { id: 'sport', label: 'Sport', icon: 'trophy', category: 'sport' },
  { id: 'outings', label: 'Going out', icon: 'sparkles', category: 'outings' },
  { id: 'food', label: 'Restaurants', icon: 'utensils', category: 'food' },
  { id: 'networking', label: 'Networking', icon: 'handshake', category: 'networking' },
];

/**
 * Activities: what members of your city are doing, to find, join or start
 * in a few seconds. One list from the server (`useServerActivities`: the
 * selected city's destination, IRLY Girl's women-only sessions in IRLY Girl
 * only, cancelled ones left out); finished ones are hidden here. Joining
 * goes through `join_activity` (capacity-safe) and opens the activity's
 * group chat as everywhere else; « Create » opens the usual composer.
 */
export default function ActivitiesTab() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const bottom = useTabBarSpace();
  const cityId = useCityId();
  const city = CITIES[cityId];
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<FilterId | null>(null);
  const { activities, loading, error, refresh } = useServerActivities(cityId);
  // The clock the list is read against: each minute, so an activity that ends leaves the list on its own.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);

  const shown = useMemo(() => {
    const today = cityDayKey(now, cityId);
    const tomorrow = cityDayKey(now + DAY, cityId);
    const term = q.trim().toLocaleLowerCase();
    const f = FILTERS.find((x) => x.id === filter);
    return activities.filter((a) => {
      if ((a.endsAt ?? a.startsAt + DEFAULT_LENGTH) <= now) return false;
      if (f?.category && a.categoryId !== f.category) return false;
      if (filter === 'today' && cityDayKey(a.startsAt, cityId) !== today) return false;
      if (filter === 'tomorrow' && cityDayKey(a.startsAt, cityId) !== tomorrow) return false;
      if (filter === 'week' && a.startsAt > now + 7 * DAY) return false;
      if (!term) return true;
      const label = CATEGORY_BY_ID[a.categoryId as CategoryKey]?.label ?? '';
      return [a.title, a.placeName ?? '', cardPlace(a), tx(label)].some((s) => s.toLocaleLowerCase().includes(term));
    });
  }, [activities, filter, q, cityId, now]);

  const create = (e?: GestureResponderEvent) => {
    haptic('select');
    const category = FILTERS.find((x) => x.id === filter)?.category;
    openCreate(e ? { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY } : null, category ? { categoryId: category } : null);
  };

  const header = (
    <View style={{ paddingTop: insets.top + space[3] }}>
      <View style={styles.headRow}>
        <MapButton />
        <View style={{ flex: 1 }}>
          <Text variant="overline" tone="secondary">
            {city.name}
          </Text>
          <Text variant="displayM" numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
            Activities
          </Text>
        </View>
        <InboxButtons />
      </View>
      <View style={styles.search}>
        <Field
          icon="search"
          placeholder="Search an activity or a place"
          value={q}
          onChangeText={setQ}
          accessibilityLabel="Search"
          trailing={
            q ? (
              <PressableScale onPress={() => setQ('')} haptic="select" accessibilityLabel="Clear search">
                <Icon name="x" size={18} color={t.c.textTertiary} />
              </PressableScale>
            ) : null
          }
        />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters} keyboardShouldPersistTaps="handled">
        {FILTERS.map((f) => (
          <Chip key={f.id} size="sm" icon={f.icon} label={f.label} selected={filter === f.id} onPress={() => setFilter(filter === f.id ? null : f.id)} />
        ))}
      </ScrollView>
      {/* Everything you can do here: every category of the catalogue, each opening its page (its kinds, people, communities, sessions). */}
      {q.trim() ? null : (
        <>
          <SectionHeader overline="Every kind of plan" title="Browse by category" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.doors}>
            {CATEGORIES.map((c) => (
              <DoorTile key={c.id} door={{ label: c.label, caption: c.tagline, icon: c.icon, photo: c.photo, href: `/category/${c.id}` }} width={150} height={120} light={city.light} />
            ))}
          </ScrollView>
          <SectionHeader overline="Join in" title="Happening soon" style={styles.soon} />
        </>
      )}
    </View>
  );

  const empty = loading ? (
    <View style={styles.empty}>
      <ActivityIndicator color={t.c.textSecondary} />
    </View>
  ) : error && !activities.length ? (
    <View style={styles.empty}>
      <Text variant="body" tone="secondary" style={styles.center}>
        Could not load activities
      </Text>
      <Button label="Try again" size="sm" variant="secondary" onPress={refresh} />
    </View>
  ) : (
    <View style={styles.empty}>
      <Icon name="calendar" size={28} color={t.c.textTertiary} />
      <Text variant="titleS" style={styles.center}>
        {q.trim() ? tx('Nothing found for “{q}”', { q: q.trim() }) : tx('Nothing planned yet')}
      </Text>
      <Text variant="bodyS" tone="secondary" style={styles.center}>
        Start one: it takes a minute.
      </Text>
      <Button label="Create an activity" icon="plus" size="sm" onPress={() => create()} />
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: t.c.bg }]}>
      <Ambient />
      <FlatList
        data={shown}
        keyExtractor={(a) => a.id}
        renderItem={({ item, index }) => <ActivityRow activity={item} index={index} />}
        ListHeaderComponent={header}
        ListEmptyComponent={empty}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottom + 72 }}
        ItemSeparatorComponent={Gap}
        initialNumToRender={6}
        windowSize={7}
      />
      <PressableScale
        haptic="select"
        scaleTo={0.94}
        onPress={create}
        accessibilityRole="button"
        accessibilityLabel="Create an activity"
        style={[styles.fab, { bottom: bottom + 8, backgroundColor: t.c.positive }]}
      >
        <Icon name="plus" size={20} color="#FFFFFF" />
        <Text variant="label" color="#FFFFFF">
          Create
        </Text>
      </PressableScale>
    </View>
  );
}

function Gap() {
  return <View style={{ height: 12 }} />;
}

/** One activity: photo, title, date and time, place, people, price, « Join ». */
const ActivityRow = memo(function ActivityRow({ activity: a, index }: { activity: ServerActivity; index: number }) {
  const t = useTheme();
  const router = useRouter();
  const reduced = useReducedMotion();
  const [joining, setJoining] = useState(false);
  const full = a.capacity != null && a.going >= a.capacity;
  const photo = CATEGORY_BY_ID[a.categoryId as CategoryKey]?.photo;
  const light = (CITIES[a.cityId as CityId] ?? CITIES.dubai).light;

  const join = async () => {
    if (joining) return;
    setJoining(true);
    try {
      const res = await joinServerActivity(a.id);
      if (res === 'full') toast('Just filled up', 'x', 'live');
      else {
        haptic('success');
        track('ACTIVITY_JOIN', { via: 'activities_tab' });
        toast("You're in. It's in your calendar and the chat is open", 'check', 'positive');
      }
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Could not join', 'x', 'live');
    } finally {
      setJoining(false);
    }
  };

  return (
    <Animated.View entering={reduced ? undefined : enter.rise(Math.min(index, 5))} style={styles.rowWrap}>
      <PressableScale haptic="select" scaleTo={0.985} onPress={() => router.push(`/a/${a.id}`)} style={[styles.card, styles.shadow]} accessibilityLabel={a.title}>
        <GlassLayer radius={radius.xl} />
        <View style={styles.photo}>
          <Photo visual={{ photo: photo ?? 'dinnerMix', uri: a.coverUrl ?? undefined }} light={light} width={300} style={StyleSheet.absoluteFill} recyclingKey={`card-${a.id}`} />
        </View>
        <View style={styles.body}>
          <Text variant="titleS" numberOfLines={2} raw>
            {a.title}
          </Text>
          <Line icon="clock" text={cityWhen(a.startsAt, a.cityId)} />
          <Line icon="pin" text={cardPlace(a)} />
          <View style={styles.foot}>
            <View style={styles.meta}>
              <Icon name="users" size={13} color={t.c.textSecondary} />
              <Text variant="caption" tone="secondary" raw>
                {a.capacity ? `${a.going}/${a.capacity}` : String(a.going)}
              </Text>
              <Text variant="caption" color={a.priceMinor ? t.c.textSecondary : t.c.positive} raw style={styles.price}>
                {cardPrice(a)}
              </Text>
            </View>
            {a.joined ? (
              <View style={[styles.joined, { borderColor: t.c.positive }]}>
                <Icon name="check" size={13} color={t.c.positive} />
                <Text variant="caption" color={t.c.positive}>
                  Joined
                </Text>
              </View>
            ) : full ? (
              <Text variant="caption" tone="secondary">
                Full
              </Text>
            ) : (
              <PressableScale
                haptic="select"
                scaleTo={0.92}
                onPress={() => void join()}
                accessibilityRole="button"
                accessibilityLabel="Join"
                style={[styles.join, { backgroundColor: t.c.positive }]}
                hitSlop={6}
              >
                {joining ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Text variant="label" color="#FFFFFF">
                    Join
                  </Text>
                )}
              </PressableScale>
            )}
          </View>
        </View>
      </PressableScale>
    </Animated.View>
  );
});

function Line({ icon, text }: { icon: IconName; text: string }) {
  const t = useTheme();
  return (
    <View style={styles.line}>
      <Icon name={icon} size={13} color={t.c.textSecondary} />
      <Text variant="caption" tone="secondary" numberOfLines={1} raw style={{ flex: 1 }}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  headRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 12, paddingHorizontal: space.gutter },
  search: { paddingHorizontal: space.gutter, marginTop: space[4] },
  filters: { gap: 8, paddingHorizontal: space.gutter, paddingVertical: space[4] },
  rowWrap: { paddingHorizontal: space.gutter },
  doors: { gap: 10, paddingHorizontal: space.gutter, paddingBottom: space[2] },
  soon: { marginTop: space[6] },
  card: { flexDirection: 'row', gap: 12, padding: 10, borderRadius: radius.xl, backgroundColor: 'transparent', overflow: 'hidden' },
  shadow: { shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  photo: { width: 96, height: 112, borderRadius: radius.lg, overflow: 'hidden' },
  body: { flex: 1, gap: 4, justifyContent: 'space-between' },
  line: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  foot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginTop: 2 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4, flexShrink: 1 },
  price: { marginLeft: 8 },
  join: { height: 32, minWidth: 84, paddingHorizontal: 14, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  joined: { flexDirection: 'row', alignItems: 'center', gap: 4, height: 32, paddingHorizontal: 12, borderRadius: radius.pill, borderWidth: 1 },
  empty: { alignItems: 'center', gap: 10, paddingHorizontal: space.gutter * 2, paddingTop: space[9] },
  center: { textAlign: 'center' },
  fab: { position: 'absolute', right: space.gutter, flexDirection: 'row', alignItems: 'center', gap: 6, height: 48, paddingHorizontal: 18, borderRadius: radius.pill, shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 5 },
});
