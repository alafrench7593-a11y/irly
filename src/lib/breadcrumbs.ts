import Constants from 'expo-constants';
import * as Updates from 'expo-updates';
import { Platform } from 'react-native';
import { trackNow } from '@/lib/analytics';
import { scrubRoute } from '@/lib/crashScrub';

/**
 * Launch breadcrumbs: a few events sent at once (not batched) during the
 * first seconds of each launch, so a phone that is closed by iOS without a
 * crash report still says how far it got. Each one names the app version,
 * the over-the-air update it runs and the seconds since launch. Nothing
 * personal: a screen is scrubbed (ids removed) like the crash reports.
 * Temporary, while the closing reported on 3.0.1 is found.
 */
const BOOT = Date.now();
const WINDOW_MS = 30000;
const MAX = 20;
let sent = 0;

const base = () => ({
  app: `${Constants.expoConfig?.version ?? '?'}`,
  ota: Updates.updateId ? Updates.updateId.slice(0, 8) : 'embedded',
  s: Math.round((Date.now() - BOOT) / 100) / 10,
});

export function crumb(name: string, props: Record<string, string | number | boolean> = {}): void {
  if (Platform.OS === 'web' || sent >= MAX || Date.now() - BOOT > WINDOW_MS) return;
  sent += 1;
  void trackNow(name, { ...base(), ...props });
}

export function crumbRoute(pathname: string): void {
  crumb('CRUMB_ROUTE', { screen: scrubRoute(pathname) });
}
