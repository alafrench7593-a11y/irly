import { useRouter } from 'expo-router';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import { Glass } from '@/components/ui/Glass';
import { toast } from '@/components/ui/Toast';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { Photo } from '@/components/visual/Photo';
import type { LightId } from '@/theme/lights';
import type { PhotoKey } from '@/data/photos';
import { GIRL_DOOR } from '@/features/girl/doors';
import { girl } from '@/features/girl/theme';
import { useGirlEntry } from '@/features/profile/girlEntry';
import { tourTarget } from '@/features/tour/tourStore';
import { t as tx } from '@/i18n';
import { enter } from '@/motion/enter';
import { PressableScale } from '@/motion/PressableScale';
import { setAppSpace, useAppSpace } from '@/state/appSpace';
import { radius, space } from '@/theme/tokens';

/** `route`: the page the door opens. No route: the door back to IRLY (Mixte), which is the space switch itself (features/girl/doors). */
type Card = { id: string; title: string; overline: string; line: string; photo: PhotoKey; icon: IconName; route?: string; girl?: boolean };

/** IRLY's own photographs (data/photos, OWN): women out together, a padel game, friends at a table, a meeting. */
const GIRL: Card = { id: 'girl', title: 'IRLY Girl', overline: 'Women only', line: 'Friends, outings and a network between women.', photo: 'girlsOut', icon: 'sparkles', route: GIRL_DOOR, girl: true };
const MIXTE: Card = { id: 'mixte', title: 'IRLY Mixte', overline: 'Everyone', line: 'The same app, for everyone. Come back to IRLY Girl anytime.', photo: 'beachMix', icon: 'globe' };
const ACTIVITIES: Card = { id: 'activities', title: 'IRLY Activities', overline: 'Everything to do', line: 'Sport, restaurants, beach clubs, shopping, weekends. Join or plan one.', photo: 'padelMix', icon: 'calendar', route: '/categories' };
const COMMUNITY: Card = { id: 'community', title: 'IRLY Community', overline: 'Your people', line: 'Find and join your communities.', photo: 'dinnerMix', icon: 'users', route: '/communities' };
const NETWORKING: Card = { id: 'networking', title: 'IRLY Networking', overline: 'Business', line: 'Entrepreneurs, pros and business events.', photo: 'meetingMix', icon: 'briefcase', route: '/network' };

/**
 * What IRLY is for, right under the greeting: one door per space, each on a
 * real photograph. IRLY Girl first, for women only (the same rule as every
 * other IRLY Girl door: features/profile/girlEntry; the server decides at the
 * door, /girl); inside IRLY Girl that place is the door back to IRLY Mixte.
 * Then every activity behind one card, the communities behind one, and IRLY
 * Networking. Each opens the page that already exists.
 */
export const SpaceCards = memo(function SpaceCards({ light, width }: { light: LightId; width: number }) {
  const woman = useGirlEntry();
  // Already in IRLY Girl: its own door would lead nowhere, the way back to IRLY Mixte takes its place.
  const inGirl = useAppSpace() === 'girl';
  const half = (width - space.gutter * 2 - GAP) / 2;
  const full = width - space.gutter * 2;
  return (
    <View style={styles.root}>
      {woman && !inGirl ? <Door card={GIRL} light={light} width={full} height={156} index={0} /> : null}
      {inGirl ? <Door card={MIXTE} light={light} width={full} height={156} index={0} /> : null}
      <Door card={ACTIVITIES} light={light} width={full} height={156} index={1} />
      <View style={styles.pair}>
        <Door card={COMMUNITY} light={light} width={half} height={188} index={2} />
        <Door card={NETWORKING} light={light} width={half} height={188} index={3} />
      </View>
    </View>
  );
});

const GAP = 12;

function Door({ card, light, width, height, index }: { card: Card; light: LightId; width: number; height: number; index: number }) {
  const router = useRouter();
  const reduced = useReducedMotion();
  const wide = width > 260;
  const open = () => {
    if (card.route) return router.push(card.route as never);
    setAppSpace('mixte');
    toast('Back to IRLY', 'globe', 'brand');
  };
  return (
    <Animated.View ref={tourTarget(card.id === 'mixte' ? 'girl' : card.id)} collapsable={false} entering={reduced ? undefined : enter.rise(index)}>
      <PressableScale haptic="select" scaleTo={0.98} onPress={open} accessibilityRole="button" accessibilityLabel={`${tx(card.title)}. ${tx(card.line)}`} testID={`home-space-${card.id}`}>
        <Photo visual={{ photo: card.photo }} light={light} scrim="strong" style={[styles.card, { width, minHeight: height }]} width={wide ? 900 : 600} recyclingKey={`home-space-${card.id}`} pinned>
          {/* IRLY Girl wears its own rose over the photograph. */}
          {card.girl ? <View style={[StyleSheet.absoluteFill, { backgroundColor: girl.rose, opacity: 0.18 }]} pointerEvents="none" /> : null}
          <View style={styles.top}>
            <Glass dark level="thin" style={styles.icon}>
              <Icon name={card.icon} size={16} color="#FFFFFF" />
            </Glass>
            <Glass dark level="thin" style={styles.icon}>
              <Icon name="chevronRight" size={16} color="#FFFFFF" />
            </Glass>
          </View>
          <View style={styles.bottom}>
            <Text variant="overline" color={card.girl ? girl.pink : 'rgba(255,255,255,0.78)'}>
              {card.overline}
            </Text>
            {/* Half-width cards: the name on one line, scaled down rather than cut. */}
            <Text variant={wide ? 'titleL' : 'titleM'} tone="onDark" numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
              {card.title}
            </Text>
            <Text variant="bodyS" color="rgba(255,255,255,0.86)" numberOfLines={2}>
              {card.line}
            </Text>
          </View>
        </Photo>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { paddingHorizontal: space.gutter, gap: GAP },
  pair: { flexDirection: 'row', gap: GAP },
  card: { borderRadius: radius.xl, overflow: 'hidden', justifyContent: 'space-between' },
  top: { padding: 12, flexDirection: 'row', justifyContent: 'space-between' },
  icon: { width: 34, height: 34, borderRadius: 17, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  bottom: { padding: 14, gap: 3 },
});
