import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useRef, type ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/Controls';
import { Text } from '@/components/ui/Text';
import { Ambient } from '@/components/visual/Ambient';
import { Photo } from '@/components/visual/Photo';
import { CITIES } from '@/data/destinations';
import type { PhotoKey } from '@/data/photos';
import { enter } from '@/motion/enter';
import { useKeyboardHeight } from '@/motion/keyboard';
import { useCaretInView } from '@/motion/useCaretInView';
import { spring } from '@/motion/tokens';
import { useCityId } from '@/state/store';
import { space } from '@/theme/tokens';

type Props = {
  step: number;
  total: number;
  overline: string;
  title: string;
  subtitle: string;
  cta: string;
  canContinue: boolean;
  onContinue: () => void;
  children: ReactNode;
  /** This step's photo in the Emirates (IRLY's own, a different one on each step); elsewhere the city's. */
  photo?: PhotoKey;
};

/** The sign-up steps' photos, in order: IRLY's own photos of mixed groups in Dubai, never the same twice in a row. */
export const STEP_PHOTOS: readonly PhotoKey[] = ['dinnerMix', 'padelMix', 'runMix', 'beachMix'];

function Dot({ active, done }: { active: boolean; done: boolean }) {
  const style = useAnimatedStyle(() => ({
    width: withSpring(active ? 26 : 8, spring.snappy),
    backgroundColor: active || done ? '#FFFFFF' : 'rgba(255,255,255,0.25)',
  }));
  return <Animated.View style={[styles.dot, style]} />;
}

/** Shared frame for onboarding steps: the city's light at the top, progress, a single clear action. */
export function StepShell({ step, total, overline, title, subtitle, cta, canContinue, onContinue, children, photo }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const keyboard = useKeyboardHeight();
  const scroller = useRef<ScrollView>(null);
  const scrolled = useRef(0);
  // The field being typed in (bio, first name) stays above the keyboard and the Continue button.
  const caret = useCaretInView(
    scroller,
    useCallback(() => scrolled.current, []),
  );
  const city = CITIES[useCityId()];
  const key = city.destinationId === 'emirates' ? (photo ?? STEP_PHOTOS[step % STEP_PHOTOS.length]) : city.photo;
  return (
    <View style={styles.root}>
      <Ambient variant="hero" />
      <View style={styles.sky}>
        <Photo visual={{ photo: key }} light={city.light} width={1200} style={StyleSheet.absoluteFill} pinned recyclingKey={`step-${step}`} />
        <LinearGradient colors={['rgba(0,0,0,0.35)', 'rgba(0,0,0,0.78)', 'rgba(5,5,6,0)']} locations={[0, 0.62, 1]} style={StyleSheet.absoluteFill} />
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'web' ? undefined : 'padding'}>
        <View style={[styles.top, { paddingTop: insets.top + 8 }]}>
          <IconButton icon="chevronLeft" label="Back" variant="glass" onPress={() => (router.canGoBack() ? router.back() : router.replace('/welcome'))} />
          <View style={styles.dots}>
            {Array.from({ length: total }, (_, i) => (
              <Dot key={i} active={i === step} done={i < step} />
            ))}
          </View>
          <View style={{ width: 40 }} />
        </View>
        <ScrollView
          ref={scroller}
          onScroll={(e) => {
            scrolled.current = e.nativeEvent.contentOffset.y;
          }}
          scrollEventThrottle={32}
          onContentSizeChange={caret.onContentSizeChange}
          onTouchStart={caret.onTouchStart}
          onTouchEnd={caret.onTouchEnd}
          contentContainerStyle={{ paddingBottom: space[8] + space[5] }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View entering={enter.rise(0, 60)} style={styles.head}>
            <Text variant="overline" color="rgba(255,255,255,0.7)">
              {overline}
            </Text>
            <Text variant="displayL" tone="onDark">
              {title}
            </Text>
            <Text variant="body" color="rgba(255,255,255,0.62)">
              {subtitle}
            </Text>
          </Animated.View>
          {children}
        </ScrollView>
        {/* In the flow, not floating over the list: the field being typed in (bio,
            first name) scrolled to the bottom of the list, which was under the
            Continue button once the keyboard was up. Only the fade overlaps. */}
        <View style={[styles.footer, { paddingBottom: (keyboard ? 0 : insets.bottom) + space[4] }]}>
          <LinearGradient colors={['rgba(5,5,6,0)', 'rgba(5,5,6,0.92)']} locations={[0, 0.45]} style={StyleSheet.absoluteFill} pointerEvents="none" />
          <Button label={cta} onPress={onContinue} disabled={!canContinue} full iconRight="arrowRight" haptic="press" />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000000' },
  sky: { position: 'absolute', top: 0, left: 0, right: 0, height: 340 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: space.gutter },
  dots: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  dot: { height: 8, borderRadius: 4 },
  head: { paddingHorizontal: space.gutter, paddingTop: space[9], gap: 8, marginBottom: space[7] },
  footer: { marginTop: -space[8], paddingHorizontal: space.gutter, paddingTop: space[8] },
});
