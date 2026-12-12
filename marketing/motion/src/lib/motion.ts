import { Easing, interpolate, spring } from 'remotion';
import { FPS } from '../theme';

/** Seconds to frames. */
export const s = (sec: number) => Math.round(sec * FPS);

/** 0 → 1 between two frames, eased (clamped). */
export const ramp = (f: number, from: number, to: number, ease: (t: number) => number = Easing.bezier(0.22, 1, 0.36, 1)) =>
  interpolate(f, [from, to], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });

/** A soft spring starting at `start` (frames). */
export const pop = (f: number, start: number, damping = 14, stiffness = 140) =>
  spring({ frame: f - start, fps: FPS, config: { damping, stiffness, mass: 0.8 } });

/** Mix two numbers. */
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
