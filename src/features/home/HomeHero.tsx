import { t as tx } from '@/i18n';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  FadeIn,
  FadeInDown,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  type SharedValue,
} from 'react-native-reanimated';
import { LiveDot } from '@/components/ui/Controls';
import { Glass } from '@/components/ui/Glass';
import { Icon } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import type { PhotoKey } from '@/data/photos';
import type { City, CityId } from '@/data/types';
import { useIntro } from '@/features/intro/introStore';
import { cityHour, localClock } from '@/lib/time';
import { FEATURES } from '@/lib/features';
import { PressableScale } from '@/motion/PressableScale';
import { motion } from '@/motion/tokens';
import { space, type } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

/** After dark the hero shows the city at night where we have the photo. */
// Phuket by night: dubaiNight is the street at night there (THAI_SWAP).
const NIGHT: Partial<Record<CityId, PhotoKey>> = { dubai: 'dubaiNight', abudhabi: 'abudhabiSkyline', phuket: 'dubaiNight' };

export function heroPhoto(city: City, now: number): PhotoKey {
  const h = cityHour(city, now);
  if ((h >= 18.5 || h < 5.5) && NIGHT[city.id]) return NIGHT[city.id]!;
  if (city.id === 'bali' && h >= 5.5 && h < 8.5) return 'baliDawn';
  return city.photo;
}

type Props = {
  city: City;
  now: number;
  /** Where the words start: right under the header (safe area + header + a small gap). */
  top: number;
  /** The hero's height, measured from its words (the page lays the backdrop's shade and the header on it). */
  height: number;
  onHeight: (height: number) => void;
  scrollY: SharedValue<number>;
  /** People live around you right now. */
  live: number;
  /** The member's name on this phone (shown as written, never translated), and whether her profile is a woman's. */
  name: string;
  woman: boolean;
  /** She or he said « Tourist » at sign-up: here for a short stay. */
  visiting: boolean;
  onDestination: () => void;
  onLive: () => void;
};

const WORD_STEP = 70;

/**
 * The Home opens on the city itself (the fixed HomeBackdrop behind the
 * whole page: at night, the city at night) and a greeting: the member's
 * first name, where she is, and in one sentence what IRLY is for her.
 *
 * Motion: the greeting arrives word by word, then the destination and the
 * live line. Scrolling lifts and fades the words. Transforms and opacity
 * only; with Reduce Motion everything is simply there.
 */
export const HomeHero = memo(function HomeHero({ city, now, top, height, onHeight, scrollY, live, name, woman, visiting, onDestination, onLive }: Props) {
  const t = useTheme();
  const introDone = useIntro((s) => s.done);
  const reduced = useReducedMotion();

  const words = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, height * 0.42], [1, 0], Extrapolation.CLAMP),
    transform: [{ translateY: interpolate(scrollY.value, [0, height * 0.42], [0, -28], Extrapolation.CLAMP) }],
  }));

  // The greeting: her first name, then what IRLY is for her (a woman's profile also has IRLY Girl).
  const first = name.trim().split(/\s+/)[0];
  const question = first ? tx('Hi {name}', { name: first }) : tx('Welcome to IRLY');
  const parts = question.split(' ');
  // A visitor (« Tourist » at sign-up) reads what IRLY does for a short stay; everyone else, for life here.
  const line = visiting
    ? woman
      ? tx('Here for a few days? See what is on this week, join an outing, discover IRLY Girl and meet people who live in {city}.', { city: city.name })
      : tx('Here for a few days? See what is on this week, join an outing and meet people who live in {city}.', { city: city.name })
    : woman
    ? tx('Meet new friends, discover IRLY Girl, plan your outings, join communities and grow your network.')
    : tx('Meet new people, plan your activities, grow your network and connect with the expats of your city.');
  const after = 160 + parts.length * WORD_STEP;

  // The words sit right under the header (no empty band above them) and the hero is as tall as they are.
  // Before the app's curtain lifts they are laid out but invisible, so the page never jumps when they arrive;
  // the key remounts them then, so they still come in word by word.
  return (
    <View style={{ paddingTop: top, paddingBottom: space[5] }} onLayout={(e) => onHeight(Math.round(e.nativeEvent.layout.height))}>
      {/* The city and the shade that carries the words are the page backdrop (HomeBackdrop). */}
      <Animated.View style={[styles.words, words]}>
        <View key={introDone ? 'on' : 'off'} style={[styles.stack, introDone ? null : styles.hidden]} pointerEvents={introDone ? 'box-none' : 'none'}>
            <Animated.View entering={reduced || !introDone ? undefined : FadeIn.duration(motion.slow).delay(after)} style={{ alignSelf: 'flex-start' }}>
              <PressableScale
                haptic="select"
                scaleTo={0.96}
                onPress={onDestination}
                accessibilityLabel={tx('{city}. Change destination', { city: city.name })}
              >
                <Glass level="thin" dark style={styles.meta}>
                  <Icon name="pin" size={13} color="#FFFFFF" />
                  <Text variant="label" color="#FFFFFF">
                    {city.name} · {localClock(city, now)} · {city.temperature}°C
                  </Text>
                  <Icon name="chevronDown" size={13} color="#FFFFFF" />
                </Glass>
              </PressableScale>
            </Animated.View>
            <View style={styles.title} accessible accessibilityRole="header" accessibilityLabel={question}>
              {parts.map((w, i) => (
                <Animated.View
                  key={`${w}-${i}`}
                  entering={reduced || !introDone ? undefined : FadeInDown.springify(640).dampingRatio(0.8).delay(140 + i * WORD_STEP)}
                  importantForAccessibility="no-hide-descendants"
                >
                  <Text raw variant="displayL" style={{ marginRight: i < parts.length - 1 ? type.displayL.fontSize * 0.24 : 0 }}>
                    {w}
                  </Text>
                </Animated.View>
              ))}
            </View>
            {/* The general sentence is switched off (lib/features, homeIntro); a visitor still reads theirs. */}
            {visiting || FEATURES.homeIntro ? (
              <Animated.View entering={reduced || !introDone ? undefined : FadeIn.duration(motion.slow).delay(after)}>
                <Text variant="body" tone="secondary" raw style={styles.line} testID="home-intro">
                  {line}
                </Text>
              </Animated.View>
            ) : null}
            {live ? (
              <Animated.View entering={reduced || !introDone ? undefined : FadeIn.duration(motion.slow).delay(after + 120)} style={{ alignSelf: 'flex-start' }}>
                <PressableScale haptic="select" scaleTo={0.97} onPress={onLive} style={styles.live} accessibilityLabel={tx('{n} people live right now. Open IRL', { n: live })}>
                  <LiveDot size={7} />
                  <Text variant="label" tone="secondary">
                    {tx('{n} people live right now', { n: live })}
                  </Text>
                  <Icon name="chevronRight" size={14} color={t.c.textSecondary} />
                </PressableScale>
              </Animated.View>
            ) : null}
        </View>
      </Animated.View>
    </View>
  );
});

const styles = StyleSheet.create({
  words: { paddingHorizontal: space.gutter },
  stack: { gap: 12 },
  hidden: { opacity: 0 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 32, paddingHorizontal: 12, borderRadius: 16 },
  title: { flexDirection: 'row', flexWrap: 'wrap', maxWidth: 360 },
  line: { maxWidth: 420 },
  live: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4 },
});
