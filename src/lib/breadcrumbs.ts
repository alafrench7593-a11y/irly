import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import * as Updates from 'expo-updates';
import { Platform } from 'react-native';
import { DEMO } from '@/config/app';
import { scrubRoute } from '@/lib/crashScrub';
import { backend } from '@/lib/supabase';

/**
 * Launch breadcrumbs: a few events sent at once during the first seconds of
 * each launch, so a phone that iOS closes without a crash report (memory)
 * still says how far it got. They go straight to the server with the public
 * key, without the member's session: a launch that dies while the session is
 * being restored still reports. Each step is also written on the phone, and
 * a launch that ended before 13 seconds sends its steps at the next launch
 * (CRUMB_PREV). Nothing personal: no member id, screens scrubbed of ids.
 * Temporary, while the closing reported on 3.0.1 is found.
 */
const BOOT = Date.now();
const WINDOW_MS = 30000;
const MAX = 20;
const TRAIL = 'irly.crumbs.trail';
let sent = 0;
/** The previous launch's steps are read (and sent) before this launch writes its own. */
let previousRead: Promise<unknown> = Promise.resolve();
const trail: string[] = [];
const on = Platform.OS !== 'web' && !DEMO && backend.anonKey.length > 20;

const base = () => ({
  app: `${Constants.expoConfig?.version ?? '?'}`,
  ota: Updates.updateId ? Updates.updateId.slice(0, 8) : 'embedded',
  s: Math.round((Date.now() - BOOT) / 100) / 10,
});

function send(name: string, props: Record<string, string | number | boolean>): void {
  const row = { user_id: null, name, props, platform: Platform.OS, created_at: new Date().toISOString() };
  fetch(`${backend.url}/rest/v1/analytics_events`, {
    method: 'POST',
    headers: { apikey: backend.anonKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(row),
  }).catch(() => undefined);
}

export function crumb(name: string, props: Record<string, string | number | boolean> = {}): void {
  if (!on || sent >= MAX || Date.now() - BOOT > WINDOW_MS) return;
  sent += 1;
  const p = { ...base(), ...props };
  trail.push(`${name.replace('CRUMB_', '')}@${p.s}`);
  const steps = trail.join(' ').slice(-300);
  previousRead.then(() => AsyncStorage.setItem(TRAIL, JSON.stringify({ ota: p.ota, steps }))).catch(() => undefined);
  send(name, p);
}

export function crumbRoute(pathname: string): void {
  crumb('CRUMB_ROUTE', { screen: scrubRoute(pathname) });
}

/**
 * Called once at startup, before the first crumb: sends the steps of the
 * previous launch when it ended early, and forgets this launch's steps once
 * it has lived 15 seconds.
 */
export function startCrumbs(): void {
  if (!on) return;
  previousRead = AsyncStorage.getItem(TRAIL)
    .then((raw) => {
      if (!raw) return;
      const prev = JSON.parse(raw) as { ota?: string; steps?: string };
      send('CRUMB_PREV', { ...base(), prevOta: String(prev.ota ?? '?'), steps: String(prev.steps ?? '').slice(-300) });
    })
    .catch(() => undefined);
  setTimeout(() => {
    previousRead.then(() => AsyncStorage.removeItem(TRAIL)).catch(() => undefined);
  }, 15000);
}
