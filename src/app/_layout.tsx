import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from '@expo-google-fonts/manrope';
import { InstrumentSerif_400Regular, InstrumentSerif_400Regular_Italic } from '@expo-google-fonts/instrument-serif';
import { useFonts } from 'expo-font';
import { Stack, usePathname, type ErrorBoundaryProps } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ReducedMotionConfig, ReduceMotion } from 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppFrame } from '@/components/layout/AppFrame';
import { ScreenColumn, WIDE_ROUTES } from '@/components/layout/responsive';
import { ErrorScreen } from '@/components/layout/ErrorScreen';
import { ToastHost } from '@/components/ui/Toast';
import { CreateHost } from '@/features/create/CreateHost';
import { girl } from '@/features/girl/theme';
import { GirlSpaceGuard } from '@/features/girl/access';
import { DestinationTransition } from '@/features/destination/DestinationTransition';
import { RegionChangeSheet } from '@/features/region/RegionChangeSheet';
import { HeroHost } from '@/features/hero/HeroHost';
import { AppIntro } from '@/features/intro/AppIntro';
import { DiscoveryTour } from '@/features/tour/DiscoveryTour';
import { FlightHost } from '@/features/flight/FlightHost';
import { PhotoViewerHost } from '@/features/photo/PhotoViewerHost';
import { DemoBadge } from '@/features/demo/DemoBadge';
import { MatchHost } from '@/features/match/IrlyMatch';
import { usePush } from '@/features/push/push';
import { ReportHost } from '@/features/moderation/ReportSheet';
import { UnreadSync } from '@/features/server/chat';
import { BellSync } from '@/features/server/social';
import { FaceSync } from '@/features/server/faces';
import { SyncBridge } from '@/features/server/sync';
import { PhotoOverridesBridge } from '@/features/photo/overrides';
import { OfflineBar } from '@/features/server/OfflineBar';
import { useLangHydrated } from '@/i18n';
import { useAppSpace, useSpaceStore } from '@/state/appSpace';
import { useStore } from '@/state/store';
import { Flavor } from '@/theme/flavor';
import { useTheme } from '@/theme/useTheme';
import { watchWebUpdates } from '@/lib/webUpdate';
import { guardNavigation } from '@/lib/navGuard';
import { installCrashReporting, setCrashRoute } from '@/lib/crashReport';
import { crumb, crumbRoute, startCrumbs } from '@/lib/breadcrumbs';

// A double tap on Back pops one page; a link tapped twice opens its page once.
guardNavigation();

// Errors no screen catches (event handlers, timers) are reported too (lib/crashReport).
installCrashReporting();
startCrumbs();
crumb('CRUMB_BOOT');

SplashScreen.preventAutoHideAsync().catch(() => undefined);
SplashScreen.setOptions({ duration: 250, fade: true });

// Web (phone browsers): an input is ~200 px wide by default and does not
// shrink in a flex row, so narrow fields overflowed under their neighbours
// and could not be tapped on iPhone. Inputs also keep 16 px text so iOS
// Safari does not zoom in on focus. Inputs are positioned so they paint
// above the glass pane laid behind them (an absolutely positioned layer
// would otherwise cover, and blur, the typed text).
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  // An open tab or a home-screen app picks up a new release by itself.
  watchWebUpdates();
  const css = document.createElement('style');
  css.textContent = 'input,textarea{min-width:0;max-width:100%;font-size:16px;position:relative}';
  document.head.appendChild(css);
}

/** The longest the splash waits for fonts and stored settings: past it, the app opens with what it has. */
const SPLASH_MAX_MS = 6000;

/** A crash of the whole app shows Try again and a way home, never a frozen or blank screen. */
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => undefined);
  }, []);
  return (
    <SafeAreaProvider>
      <ErrorScreen error={error} retry={retry} where="root" />
    </SafeAreaProvider>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Manrope_800ExtraBold,
    // IRLY Girl's editorial titles (bundled, SIL OFL).
    InstrumentSerif_400Regular,
    InstrumentSerif_400Regular_Italic,
  });
  const hydrated = useStore((s) => s.hydrated);
  const spaceHydrated = useSpaceHydrated();
  const langHydrated = useLangHydrated();
  // A store that never finishes reading (storage error) or fonts that never load keep no one on the splash.
  const [late, setLate] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setLate(true), SPLASH_MAX_MS);
    return () => clearTimeout(timer);
  }, []);
  // On the web the page does not wait for the fonts (about 280 KB): text shows in the fallback face, then swaps.
  const fontsOk = fontsLoaded || Boolean(fontError) || Platform.OS === 'web';
  const ready = late || (fontsOk && hydrated && spaceHydrated && langHydrated);

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => undefined);
  }, [ready]);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <ReducedMotionConfig mode={ReduceMotion.System} />
        {ready ? <SpaceApp /> : <View style={[styles.root, { backgroundColor: '#000000' }]} />}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

/** The stored app space has been read (IRLY or IRLY Girl): the first frame already wears the right look. */
function useSpaceHydrated(): boolean {
  return useSyncExternalStore(subscribeSpaceHydration, spaceHydrated, spaceHydrated);
}
const subscribeSpaceHydration = (done: () => void) => useSpaceStore.persist.onFinishHydration(done);
const spaceHydrated = () => useSpaceStore.persist.hasHydrated();

/**
 * One app, two looks: in IRLY Girl (state/appSpace) every tab, page, sheet
 * and flow renders in the Girl flavor; the content follows the space too.
 */
function SpaceApp() {
  const space = useAppSpace();
  return (
    <Flavor value={space}>
      <App />
    </Flavor>
  );
}

function App() {
  const t = useTheme();
  usePush();
  const pathname = usePathname();
  useEffect(() => {
    setCrashRoute(pathname);
    crumbRoute(pathname);
  }, [pathname]);
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(t.c.bg).catch(() => undefined);
  }, [t.c.bg]);

  return (
    <AppFrame>
      <StatusBar style={t.isDay ? 'dark' : 'light'} />
      <Stack
        screenLayout={({ children, route }) => <ScreenColumn wide={WIDE_ROUTES.has(route.name)}>{children}</ScreenColumn>}
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: t.c.bg },
          // One push transition on every platform (iOS feel on Android and web too),
          // and the back swipe follows the finger.
          animation: 'ios_from_right',
          animationMatchesGesture: true,
          gestureEnabled: true,
        }}
      >
        <Stack.Screen name="index" options={{ animation: 'none' }} />
        <Stack.Screen name="welcome" options={{ animation: 'fade' }} />
        <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
        <Stack.Screen name="(tabs)" options={{ animation: 'fade', gestureEnabled: false }} />
        <Stack.Screen name="match" options={{ animation: 'slide_from_bottom' }} />
        {/* IRLY Girl: the door (server check, then the same tabs in the Girl look). */}
        <Stack.Screen name="girl/index" options={{ animation: 'fade', contentStyle: { backgroundColor: girl.bg } }} />
        <Stack.Screen name="girl/match" options={{ animation: 'slide_from_right', contentStyle: { backgroundColor: girl.bg } }} />
        <Stack.Screen name="girl/onboarding" options={{ animation: 'slide_from_bottom', contentStyle: { backgroundColor: girl.bg } }} />
        <Stack.Screen name="girl/moving" options={{ animation: 'slide_from_right', contentStyle: { backgroundColor: girl.bg } }} />
        <Stack.Screen name="girl/moms" options={{ animation: 'slide_from_right', contentStyle: { backgroundColor: girl.bg } }} />
        <Stack.Screen name="comments" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="post/new" options={{ animation: 'slide_from_bottom', gestureEnabled: false }} />
        {/* Unsaved changes are asked about on Back: a swipe would drop them without asking. */}
        <Stack.Screen name="edit-profile" options={{ gestureEnabled: false }} />
        <Stack.Screen name="share" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="assistant" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="a/[id]" options={{ animation: 'fade_from_bottom' }} />
        {/* The face flies from the bubble into the profile while the page fades in. */}
        <Stack.Screen name="person/[id]" options={{ animation: 'fade' }} />
        <Stack.Screen name="story" options={{ animation: 'fade', contentStyle: { backgroundColor: '#050506' } }} />
        <Stack.Screen name="girl/new-community" options={{ animation: 'slide_from_bottom', contentStyle: { backgroundColor: girl.bg } }} />
        <Stack.Screen name="c/[id]" options={{ animation: 'fade_from_bottom' }} />
        <Stack.Screen name="notifications" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="search" options={{ animation: 'fade' }} />
        <Stack.Screen name="girl/profile" options={{ animation: 'slide_from_right', contentStyle: { backgroundColor: girl.bg } }} />
      </Stack>
      <HeroHost />
      <FlightHost />
      <PhotoViewerHost />
      <MatchHost />
      <ReportHost />
      <SyncBridge />
      <PhotoOverridesBridge />
      <UnreadSync />
      <BellSync />
      <FaceSync />
      <CreateHost />
      <GirlSpaceGuard />
      <DestinationTransition />
      <RegionChangeSheet />
      <DiscoveryTour />
      <AppIntro />
      <ToastHost />
      <OfflineBar />
      <DemoBadge />
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
