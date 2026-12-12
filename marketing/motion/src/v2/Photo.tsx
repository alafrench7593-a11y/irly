import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile } from 'remotion';

export type Tone = 'none' | 'cold' | 'night' | 'warm' | 'lonely';

const TONES: Record<Tone, string> = {
  none: '',
  cold: 'saturate(.7) brightness(.82) hue-rotate(-8deg)',
  night: 'saturate(.9) brightness(.78) contrast(1.06)',
  warm: 'saturate(1.12) brightness(1.02) contrast(1.04)',
  lonely: 'saturate(.35) brightness(.62) contrast(1.08)',
};

type Props = {
  /** A photo from public/img2 (9:16, with a 10 % margin for camera moves). */
  name: string;
  frame: number;
  /** Frames of the move (the move runs from `from` to `from + dur`). */
  from: number;
  dur: number;
  /** Scale at the start and at the end of the move. */
  zoom?: [number, number];
  /** Drift in px (x, y) over the move. */
  drift?: [number, number];
  blur?: number;
  tone?: Tone;
  opacity?: number;
};

/**
 * One of IRLY's own photos of Dubai, full screen, with a slow camera move
 * (push-in and drift) and an optional depth blur when the app is in front.
 */
export const Photo: React.FC<Props> = ({ name, frame, from, dur, zoom = [1, 1.08], drift = [0, 0], blur = 0, tone = 'none', opacity = 1 }) => {
  const k = interpolate(frame, [from, from + dur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const z = zoom[0] + (zoom[1] - zoom[0]) * k;
  const filter = [TONES[tone], blur > 0 ? `blur(${blur}px)` : ''].filter(Boolean).join(' ');
  return (
    <AbsoluteFill style={{ overflow: 'hidden', opacity }}>
      <Img
        src={staticFile(`img2/${name}.jpg`)}
        style={{
          position: 'absolute',
          left: -54,
          top: -96,
          width: 1188,
          height: 2112,
          transform: `translate(${drift[0] * k}px, ${drift[1] * k}px) scale(${z * (blur > 0 ? 1.04 : 1)})`,
          filter: filter || undefined,
        }}
      />
    </AbsoluteFill>
  );
};

/** A soft gradient that keeps white text readable on any photo (top or bottom band). */
export const Shade: React.FC<{ top?: number; bottom?: number; all?: number }> = ({ top = 0, bottom = 0, all = 0 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    {all > 0 && <AbsoluteFill style={{ background: `rgba(4,6,10,${all})` }} />}
    {top > 0 && <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 760, background: `linear-gradient(rgba(4,6,10,${top}), rgba(4,6,10,0))` }} />}
    {bottom > 0 && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 900, background: `linear-gradient(rgba(4,6,10,0), rgba(4,6,10,${bottom}))` }} />}
  </AbsoluteFill>
);
