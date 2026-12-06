import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Avatar } from '@/components/ui/Avatar';
import { Text } from '@/components/ui/Text';
import { DEMO } from '@/config/app';
import { t as tx } from '@/i18n';
import { hueOf } from '@/lib/format';
import { supabase } from '@/lib/supabase';
import { PressableScale } from '@/motion/PressableScale';
import { space } from '@/theme/tokens';

type Person = { id: string; name: string };
/** Faces shown at most; the count above the list says how many are going. */
const MOST = 40;

/**
 * The members going to an activity, as the viewer may see them. The server
 * decides (participants_read: yourself, the host, the people also going, else
 * each member's own « who sees my activities » setting; profiles_public: never
 * a deleted account, never someone either of you blocked), so a member who
 * keeps it private is simply not in the list. `stamp` is the page's own
 * reading of the activity: a new one (a join, a leave) reads the list again.
 */
function useActivityPeople(activityId: string, stamp: unknown): Person[] {
  const [state, setState] = useState<{ id: string; people: Person[] }>({ id: '', people: [] });
  useEffect(() => {
    const sb = supabase;
    if (DEMO || !sb) return;
    let alive = true;
    (async () => {
      const { data: rows, error } = await sb.from('activity_participants').select('user_id, joined_at').eq('activity_id', activityId).eq('status', 'going').order('joined_at', { ascending: true }).limit(MOST);
      if (!alive || error) return;
      const ids = ((rows ?? []) as { user_id: string }[]).map((r) => r.user_id);
      if (!ids.length) return setState({ id: activityId, people: [] });
      const { data: names, error: e2 } = await sb.from('profiles_public').select('id, first_name').in('id', ids);
      if (!alive || e2) return;
      const byId = new Map(((names ?? []) as { id: string; first_name: string | null }[]).map((r) => [r.id, (r.first_name ?? '').trim()]));
      // In the order they joined; only the members whose name the viewer may read.
      setState({ id: activityId, people: ids.filter((id) => byId.get(id)).map((id) => ({ id, name: byId.get(id) as string })) });
    })().catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [activityId, stamp]);
  return state.id === activityId ? state.people : [];
}

/** « Who’s going »: each face opens that member's profile. Nothing is drawn when nobody can be shown. */
export function ActivityPeople({ activityId, stamp }: { activityId: string; stamp: unknown }) {
  const router = useRouter();
  const people = useActivityPeople(activityId, stamp);
  if (!people.length) return null;
  return (
    <View style={styles.wrap} testID="activity-people">
      <Text variant="overline" tone="secondary">
        Who’s going
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.list}>
        {people.map((p) => (
          <PressableScale
            key={p.id}
            haptic="select"
            scaleTo={0.94}
            onPress={() => router.push(`/person/${p.id}`)}
            style={styles.person}
            accessibilityRole="button"
            accessibilityLabel={tx('Open {name}’s profile', { name: p.name })}
            testID={`activity-person-${p.id}`}
          >
            <Avatar name={p.name} hue={hueOf(p.id)} size={52} userId={p.id} />
            <Text variant="caption" numberOfLines={1} style={styles.name} raw>
              {p.name}
            </Text>
          </PressableScale>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  bleed: { marginHorizontal: -space.gutter },
  list: { paddingHorizontal: space.gutter, gap: 14 },
  person: { width: 64, alignItems: 'center', gap: 6 },
  name: { maxWidth: 64, textAlign: 'center' },
});
