import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import type { View } from 'react-native';
import { Platform } from 'react-native';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { storageName } from '@/config/app';
import { track } from '@/lib/analytics';
import { safeStorage } from '@/lib/safeStorage';

/**
 * « Discover IRLY »: the guided visit of the Home (features/tour/DiscoveryTour).
 * What this phone remembers of it: whether the visit was offered, and where
 * it stopped. It starts by itself once (the first time the Home opens),
 * resumes where it was left, and after that only from Settings › Discover IRLY.
 * Nothing about the person is kept, and nothing is asked from the server.
 */
export type TourStatus = 'new' | 'running' | 'done' | 'skipped';

type TourState = {
  status: TourStatus;
  /** The id of the step the visit is on (features/tour/DiscoveryTour, STEPS). */
  step: string | null;
  start: (source: 'auto' | 'settings') => void;
  go: (step: string) => void;
  skip: () => void;
  finish: () => void;
};

export const useTour = create<TourState>()(
  persist(
    (set, get) => ({
      status: 'new',
      step: null,
      start: (source) => {
        track('TOUR_START', { source });
        set({ status: 'running', step: null });
      },
      go: (step) => {
        if (get().step !== step) track('TOUR_STEP', { step });
        set({ step });
      },
      skip: () => {
        track('TOUR_SKIP', { step: get().step });
        set({ status: 'skipped', step: null });
      },
      finish: () => {
        track('TOUR_DONE');
        set({ status: 'done', step: null });
      },
    }),
    { name: storageName('irly-tour'), storage: createJSONStorage(() => safeStorage), version: 1 },
  ),
);

/** What the visit points at: the pieces of the Home register themselves here while they are on screen. */
const targets = new Map<string, View>();

/** `ref={tourTarget('activities')}` on a plain View around the piece (collapsable={false}, so Android keeps it). */
export function tourTarget(id: string) {
  return (node: View | null) => {
    if (node) targets.set(id, node);
    else targets.delete(id);
  };
}

export const tourNode = (id: string): View | undefined => targets.get(id);

/** The Home's scroll, lent to the visit while the Home is in front. */
export type TourStage = { y: () => number; scrollTo: (y: number, animated: boolean) => void };

type StageState = {
  stage: TourStage | null;
  setStage: (stage: TourStage | null) => void;
  /** Counts the times the visit's last step asked for the Home's composer (« Post an introduction »). */
  postAsked: number;
  askPost: () => void;
};

/** Not kept: the Home in front right now, or nothing. The visit only shows over it. */
export const useTourStage = create<StageState>((set, get) => ({
  stage: null,
  setStage: (stage) => set({ stage }),
  postAsked: 0,
  askPost: () => set({ postAsked: get().postAsked + 1 }),
}));

/** A browser driven by a test (Playwright, the E2E suites) is never shown the visit by itself: it would sit over every page they check. */
const automated = typeof navigator !== 'undefined' && (navigator as { webdriver?: boolean }).webdriver === true;

/**
 * The Home lends its scroll to the visit while it is in front and settled
 * (`ready`: the entrance has played and nothing else is about to open), and
 * starts the visit the first time: once per phone, never again by itself.
 * `stage` must keep its identity between renders (useMemo).
 */
export function useTourOnHome(ready: boolean, stage: TourStage): void {
  const [hydrated, setHydrated] = useState(() => useTour.persist.hasHydrated());
  useEffect(() => useTour.persist.onFinishHydration(() => setHydrated(true)), []);
  const status = useTour((s) => s.status);
  useFocusEffect(
    useCallback(() => {
      if (!ready || !hydrated) return;
      useTourStage.getState().setStage(stage);
      return () => useTourStage.getState().setStage(null);
    }, [ready, hydrated, stage]),
  );
  useEffect(() => {
    // Not by itself on a phone while the closing reported on 3.0.1 is found (Settings › Discover IRLY still opens it).
    if (!ready || !hydrated || status !== 'new' || automated || Platform.OS !== 'web') return;
    // After the Home's own entrance.
    const timer = setTimeout(() => {
      if (useTour.getState().status === 'new') useTour.getState().start('auto');
    }, 900);
    return () => clearTimeout(timer);
  }, [ready, hydrated, status]);
}
