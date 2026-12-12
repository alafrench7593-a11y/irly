import { interpolate, interpolateColors } from 'remotion';

/** 1080×1920, 30 fps: the format every episode is cut in. */
export const W = 1080;
export const H = 1920;
export const FPS = 30;

/**
 * TikTok safe area (px). Nothing that must be read goes outside:
 * top tabs, the right action column, the caption and the buttons at the bottom.
 */
export const SAFE = { top: 220, bottom: 470, left: 72, right: 168 };

/** Colours taken from the app (src/theme/tokens.ts and lights.ts). */
export const C = {
  ink: '#0A0A0A',
  night: '#07090D',
  paper: '#F6F6F4',
  white: '#FFFFFF',
  green: '#30D158',
  greenDeep: '#1F9D45',
  live: '#FF3B30',
  sunset: '#FFAD80',
  sunsetDeep: '#D9622E',
  lagoon: '#6FD8CB',
  coldA: '#0C1320',
  coldB: '#1A2433',
  coldText: '#9FB0C6',
};

/**
 * The emotional palette of an episode, from 0 (alone, cold, repetitive)
 * to 1 (free, connected). Every scene asks for its colours at its own mood.
 */
export const mood = (m: number) => {
  const t = Math.max(0, Math.min(1, m));
  return {
    bgTop: interpolateColors(t, [0, 0.5, 1], ['#0B111B', '#151826', '#2A1610']),
    bgBottom: interpolateColors(t, [0, 0.5, 1], ['#05070B', '#0B0C14', '#120A08']),
    glow: interpolateColors(t, [0, 0.5, 1], ['#3A5A86', '#8C7BFF', C.sunset]),
    accent: interpolateColors(t, [0, 0.5, 1], [C.coldText, C.green, C.sunset]),
    saturation: interpolate(t, [0, 1], [0.35, 1.08]),
    grain: interpolate(t, [0, 1], [0.14, 0.07]),
  };
};

export const FONT_UI = 'Manrope, system-ui, sans-serif';
export const FONT_CAPTION = "'TikTok Sans', 'TikTok Sans Ext', Manrope, sans-serif";

/** V2: a single premium family (Inter, SIL OFL) for titles, captions and UI. */
export const FONT = "Inter, system-ui, sans-serif";
