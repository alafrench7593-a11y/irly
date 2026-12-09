import { useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, Platform, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { Glass } from '@/components/ui/Glass';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { CITIES } from '@/data/destinations';
import { openCreate } from '@/features/create/createStore';
import { useGirlEntry } from '@/features/profile/girlEntry';
import { tourNode, useTour, useTourStage, type TourStage } from '@/features/tour/tourStore';
import { t as tx } from '@/i18n';
import { track } from '@/lib/analytics';
import { FEATURES } from '@/lib/features';
import { enter } from '@/motion/enter';
import { haptic } from '@/motion/haptics';
import { PressableScale } from '@/motion/PressableScale';
import { spring } from '@/motion/tokens';
import { useAppSpace } from '@/state/appSpace';
import { useCityId, useStore } from '@/state/store';
import { radius, space } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { crumb } from '@/lib/breadcrumbs';

/**
 * « Discover IRLY »: a visit of the Home, on the Home itself. The page dims,
 * one real piece of it stays lit (a door, the composer, who is live), the
 * Home scrolls to it, and a card says what it is for. The lit piece is the
 * real one: tapping it opens its page, and the visit goes on at the next
 * step when the member comes back. Nothing is read from the server: the
 * steps come from the profile this phone already holds.
 *
 * Starts by itself once (features/tour/tourStore, the Home starts it), is
 * resumed where it was left, and is offered again in Settings › Discover IRLY.
 */
/** `fixed`: the piece is not in the Home's scroll (the tab bar): the page does not move to it. */
type Step = { id: string; target?: string; fixed?: boolean; overline: string; title: string; body: string };

/** What a woman is shown first, and what everyone else is: the same app, in the order that fits. */
const PATH_WOMAN = ['IRLY Girl', 'Girls-only activities', 'Expat women communities', 'New friendships', 'Professional networking', 'Mixed activities'];
const PATH_ALL = ['Sport and social activities', 'Expat communities', 'Professional networking', 'Outings and events', 'New connections'];

type Action = { id: string; label: string; icon: IconName };
const ACTIONS: Action[] = [
  { id: 'join', label: 'Join an activity', icon: 'calendar' },
  { id: 'create', label: 'Create my first activity', icon: 'plus' },
  { id: 'people', label: 'Meet the expats of my city', icon: 'compass' },
  { id: 'post', label: 'Post an introduction', icon: 'edit' },
  { id: 'community', label: 'Join a community', icon: 'users' },
];

function useSteps(): Step[] {
  const girlDoor = useGirlEntry();
  const inGirl = useAppSpace() === 'girl';
  return useMemo(() => {
    const steps: Step[] = [{ id: 'welcome', overline: '', title: 'Welcome to IRLY 👋', body: 'Your new social life starts here.' }];
    if (girlDoor && !inGirl) steps.push({ id: 'girl', target: 'girl', overline: 'Women only', title: 'IRLY Girl', body: 'A space between women: friends, outings and a network. Tap the card to step in.' });
    steps.push(
      { id: 'activities', target: 'activities', overline: 'Everything to do', title: 'Join or create an activity', body: 'Sport, restaurants, beach clubs, weekends: join a plan or propose yours in a minute.' },
      { id: 'community', target: 'community', overline: 'Your people', title: 'Join a community', body: 'Groups by city, passion or life stage. Their chat and their outings open as soon as you join.' },
      { id: 'networking', target: 'networking', overline: 'Business', title: 'Grow your professional network', body: 'Entrepreneurs, pros and business events around you.' },
      // The news feed is on the Home only while its flag is on (lib/features); else it lives in the Live tab.
      ...(FEATURES.homeFeed ? [{ id: 'post', target: 'feed', overline: 'News feed', title: 'Post in the news feed', body: 'A question, an outing, a moment: what you post is seen by your city for 24 hours.' }] : []),
      // Points at the Discover tab: only while Discover is in the bar (lib/features).
      ...(FEATURES.discoverTab ? [{ id: 'people', target: 'discover', fixed: true, overline: 'No follow needed', title: 'Discover profiles and write to them', body: 'Discover lists the people of your city. Open a profile and send a private message straight away, without following first.' }] : []),
      { id: 'around', target: 'live', overline: 'Right now', title: 'People and activities around you', body: 'Who is out at this moment, and what you can join today.' },
      { id: 'action', overline: 'Your turn', title: 'Don’t stay a spectator.', body: 'Your next encounter starts now.' },
    );
    return steps;
  }, [girlDoor, inGirl]);
}

/** Mounted once, above the app (app/_layout): shows only while the visit runs and the Home is in front. */
export function DiscoveryTour() {
  const running = useTour((s) => s.status === 'running');
  useEffect(() => {
    if (running) crumb('CRUMB_TOUR');
  }, [running]);
  const stage = useTourStage((s) => s.stage);
  if (!running || !stage) return null;
  return <Overlay stage={stage} />;
}

type Rect = { x: number; y: number; w: number; h: number };

/** The step the member left the Home from (by tapping the lit piece): back on the Home, the visit moves on. */
let leftAt: string | null = null;

/** A pane that takes the taps and shows nothing (kept by Android although it draws nothing). */
const BLOCK = { collapsable: false, onStartShouldSetResponder: () => true } as const;

const PAD = 6;
const HOLE_RADIUS = radius.xl + PAD;
const DIM = 'rgba(0,0,0,0.66)';

function Overlay({ stage }: { stage: TourStage }) {
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const steps = useSteps();
  const stepId = useTour((s) => s.step);
  const go = useTour((s) => s.go);
  const skip = useTour((s) => s.skip);
  const finish = useTour((s) => s.finish);
  const name = useStore((s) => s.profile.name);
  const woman = useStore((s) => s.profile.gender === 'woman');
  const city = CITIES[useCityId()];

  const found = steps.findIndex((s) => s.id === stepId);
  const index = found < 0 ? 0 : found;
  const step = steps[index];

  // The first step, or the one after the piece the member went to see.
  useEffect(() => {
    if (found < 0) return go(steps[0].id);
    if (leftAt === stepId && index < steps.length - 1) go(steps[index + 1].id);
    leftAt = null;
    // Once, as the visit comes (back) on screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const current = useRef(step);
  useEffect(() => {
    current.current = step;
  }, [step]);
  useEffect(
    () => () => {
      if (useTour.getState().status === 'running' && current.current.target) leftAt = current.current.id;
    },
    [],
  );

  // Where this layer sits in the window (the web's phone preview is a centred column), and its size.
  const root = useRef<View>(null);
  const [box, setBox] = useState<Rect | null>(null);
  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    root.current?.measureInWindow((x, y) => setBox({ x: x || 0, y: y || 0, w: width, h: height }));
  }, []);

  // The lit piece, in this layer's coordinates. null: nothing lit (a step with no piece, or the Home still scrolling to it).
  const [rect, setRect] = useState<Rect | null>(null);
  const hx = useSharedValue(0);
  const hy = useSharedValue(0);
  const hw = useSharedValue(0);
  const hh = useSharedValue(0);
  const light = useCallback(
    (r: Rect) => {
      const move = (v: typeof hx, to: number) => v.set(reduced ? to : withSpring(to, spring.medium));
      move(hx, r.x);
      move(hy, r.y);
      move(hw, r.w);
      move(hh, r.h);
    },
    [hx, hy, hw, hh, reduced],
  );

  useEffect(() => {
    if (!box) return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const dark = () => {
      setRect(null);
      // The light closes where it was (or at the centre, the first time).
      const at = hw.get() ? { x: hx.get() + hw.get() / 2, y: hy.get() + hh.get() / 2 } : { x: box.w / 2, y: box.h / 2 };
      light({ ...at, w: 0, h: 0 });
    };
    const node = step.target ? tourNode(step.target) : undefined;
    if (!node) {
      dark();
      return;
    }
    const settle = () =>
      node.measureInWindow((x, y, w, h) => {
        if (!alive) return;
        if (!w || !h) return dark();
        // A small piece (a tab) gets more air around it than a card.
        const pad = w < 80 ? 16 : PAD;
        const r = { x: x - box.x - pad, y: y - box.y - pad, w: w + pad * 2, h: h + pad * 2 };
        setRect(r);
        light(r);
      });
    node.measureInWindow((_x, y) => {
      if (!alive) return;
      // The piece comes under the header, with room for the card below it.
      const delta = y - box.y - (insets.top + 92);
      if (step.fixed || Math.abs(delta) <= 8) return settle();
      dark();
      stage.scrollTo(Math.max(0, stage.y() + delta), !reduced);
      timer = setTimeout(settle, reduced ? 90 : 560);
    });
    return () => {
      alive = false;
      if (timer) clearTimeout(timer);
    };
    // The step and the layer's place decide; the rest is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step.id, box]);

  // The dimmed page is four plain panes around the light, and a small frame that rounds its corners.
  // It used to be one pane with an edge 4 000 points wide: an iPhone draws such an edge as a picture
  // of the whole pane (over two gigabytes), and iOS closed the app as soon as the visit started.
  const topStyle = useAnimatedStyle(() => ({ height: Math.max(0, hy.value) }));
  const bottomStyle = useAnimatedStyle(() => ({ top: Math.max(0, hy.value + hh.value) }));
  const leftStyle = useAnimatedStyle(() => ({ top: Math.max(0, hy.value), width: Math.max(0, hx.value), height: Math.max(0, hh.value) }));
  const rightStyle = useAnimatedStyle(() => ({ top: Math.max(0, hy.value), left: Math.max(0, hx.value + hw.value), height: Math.max(0, hh.value) }));
  const cornersStyle = useAnimatedStyle(() => ({ left: hx.value, top: hy.value, width: Math.max(0, hw.value), height: Math.max(0, hh.value) }));

  const to = useCallback(
    (i: number) => {
      haptic('select');
      go(steps[i].id);
    },
    [go, steps],
  );
  const last = index === steps.length - 1;
  const act = (id: string) => {
    haptic('success');
    track('TOUR_ACTION', { action: id });
    finish();
    if (id === 'join') router.push('/categories');
    else if (id === 'create') openCreate(null);
    else if (id === 'people') router.push('/discover');
    else if (id === 'post' && FEATURES.homeFeed) useTourStage.getState().askPost();
    else if (id === 'post') router.push('/live');
    else router.push('/communities');
  };

  // Android's back: the step before, or out of the visit.
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (index > 0) go(steps[index - 1].id);
      else skip();
      return true;
    });
    return () => sub.remove();
  }, [index, steps, go, skip]);

  // The card: under the lit piece when there is room, else above it, else at the bottom. No piece: in the middle.
  const [cardH, setCardH] = useState(260);
  const W = box?.w ?? 0;
  const H = box?.h ?? 0;
  const cardW = Math.min(W - space.gutter * 2, 440);
  let top = Math.max(insets.top + 12, (H - cardH) / 2);
  if (rect) {
    const below = rect.y + rect.h + 14;
    const above = rect.y - 14 - cardH;
    const floor = H - insets.bottom - 12 - cardH;
    top = below <= floor ? below : above >= insets.top + 8 ? above : floor;
  }

  return (
    <View ref={root} onLayout={onLayout} style={styles.root} pointerEvents="box-none" testID="tour">
      <Animated.View pointerEvents="none" style={[styles.dim, styles.dimTop, topStyle]} />
      <Animated.View pointerEvents="none" style={[styles.dim, styles.dimBottom, bottomStyle]} />
      <Animated.View pointerEvents="none" style={[styles.dim, styles.dimLeft, leftStyle]} />
      <Animated.View pointerEvents="none" style={[styles.dim, styles.dimRight, rightStyle]} />
      <Animated.View pointerEvents="none" style={[styles.corners, cornersStyle]}>
        <View style={styles.cornersFrame} />
      </Animated.View>
      {/* The dimmed page takes the taps; the lit piece keeps its own. */}
      {rect ? (
        <>
          <View {...BLOCK} style={[styles.block, { left: 0, top: 0, right: 0, height: Math.max(0, rect.y) }]} />
          <View {...BLOCK} style={[styles.block, { left: 0, top: rect.y + rect.h, right: 0, bottom: 0 }]} />
          <View {...BLOCK} style={[styles.block, { left: 0, top: rect.y, width: Math.max(0, rect.x), height: rect.h }]} />
          <View {...BLOCK} style={[styles.block, { left: rect.x + rect.w, top: rect.y, right: 0, height: rect.h }]} />
        </>
      ) : (
        <View {...BLOCK} style={[styles.block, StyleSheet.absoluteFill]} />
      )}

      {box ? (
        <Animated.View
          key={step.id}
          entering={reduced ? undefined : enter.fade()}
          onLayout={(e) => setCardH(e.nativeEvent.layout.height)}
          style={[styles.cardWrap, { top, left: (W - cardW) / 2, width: cardW }]}
        >
          <Glass level="thick" lifted style={styles.card}>
            <View style={styles.dots} accessibilityLabel={tx('Step {n} of {total}', { n: index + 1, total: steps.length })}>
              {steps.map((s, i) => (
                <View key={s.id} style={[styles.dot, { backgroundColor: i === index ? t.c.text : t.c.lineStrong, width: i === index ? 16 : 6 }]} />
              ))}
            </View>
            {step.id === 'welcome' ? (
              <Text variant="overline" tone="secondary" raw>
                {name ? `${name} · ${city.name}` : city.name}
              </Text>
            ) : step.overline ? (
              <Text variant="overline" tone="secondary">
                {step.overline}
              </Text>
            ) : null}
            <Text variant="titleL" accessibilityRole="header">
              {step.title}
            </Text>
            <Text variant="body" tone="secondary">
              {step.body}
            </Text>

            {step.id === 'welcome' ? (
              <View style={styles.path}>
                {(woman ? PATH_WOMAN : PATH_ALL).map((label) => (
                  <View key={label} style={[styles.chip, { borderColor: t.c.lineStrong }]}>
                    <Text variant="caption">{label}</Text>
                  </View>
                ))}
              </View>
            ) : null}

            {step.id === 'action' ? (
              <View style={styles.actions}>
                {ACTIONS.map((a) => (
                  <PressableScale key={a.id} haptic={false} scaleTo={0.98} onPress={() => act(a.id)} accessibilityRole="button" style={[styles.action, { borderColor: t.c.lineStrong }]} testID={`tour-action-${a.id}`}>
                    <Icon name={a.icon} size={18} color={t.c.text} />
                    <Text variant="label" style={{ flex: 1 }}>
                      {a.label}
                    </Text>
                    <Icon name="chevronRight" size={16} color={t.c.textTertiary} />
                  </PressableScale>
                ))}
              </View>
            ) : null}

            <View style={styles.buttons}>
              {last ? (
                <Button label="Later" variant="ghost" size="sm" haptic={false} onPress={finish} />
              ) : (
                <Button label="Skip" variant="ghost" size="sm" haptic={false} onPress={skip} />
              )}
              <View style={{ flex: 1 }} />
              {index > 0 ? <Button label="Previous" variant="secondary" size="sm" haptic={false} onPress={() => to(index - 1)} /> : null}
              {last ? null : <Button label={index === 0 ? 'Start the tour' : 'Next'} variant="primary" size="sm" haptic={false} onPress={() => to(index + 1)} />}
            </View>
          </Glass>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, overflow: 'hidden' },
  dim: { position: 'absolute', backgroundColor: DIM },
  dimTop: { left: 0, top: 0, right: 0 },
  dimBottom: { left: 0, right: 0, bottom: 0 },
  dimLeft: { left: 0 },
  dimRight: { right: 0 },
  // The light's own box, clipped: only the frame's corners show inside it.
  corners: { position: 'absolute', overflow: 'hidden' },
  cornersFrame: { position: 'absolute', left: -HOLE_RADIUS, top: -HOLE_RADIUS, right: -HOLE_RADIUS, bottom: -HOLE_RADIUS, borderWidth: HOLE_RADIUS, borderRadius: HOLE_RADIUS * 2, borderColor: DIM },
  block: { position: 'absolute' },
  cardWrap: { position: 'absolute' },
  card: { borderRadius: radius.xl, overflow: 'hidden', padding: 18, gap: 8 },
  dots: { flexDirection: 'row', gap: 5, marginBottom: 6 },
  dot: { height: 6, borderRadius: 3 },
  path: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 },
  chip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14, borderWidth: StyleSheet.hairlineWidth * 2 },
  actions: { gap: 8, marginTop: 6 },
  action: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, height: 48, borderRadius: 16, borderWidth: StyleSheet.hairlineWidth * 2 },
  buttons: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
});
