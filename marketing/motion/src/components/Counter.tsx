import React from 'react';
import { interpolate } from 'remotion';
import { FONT_CAPTION } from '../theme';

/** A number that counts to its value (tabular digits, so it never jitters). */
export const Counter: React.FC<{ frame: number; from?: number; to: number; start: number; duration: number; size?: number; color?: string; suffix?: string; label?: string }> = ({
  frame,
  from = 0,
  to,
  start,
  duration,
  size = 260,
  color = '#fff',
  suffix = '',
  label,
}) => {
  const v = Math.round(interpolate(frame, [start, start + duration], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (t) => 1 - Math.pow(1 - t, 3) }));
  const settle = interpolate(frame, [start + duration, start + duration + 6], [1.08, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ textAlign: 'center', fontFamily: FONT_CAPTION, color }}>
      <div style={{ fontSize: size, fontWeight: 800, lineHeight: 0.9, fontVariantNumeric: 'tabular-nums', letterSpacing: -size * 0.04, transform: `scale(${settle})` }}>
        {v}
        {suffix}
      </div>
      {label && <div style={{ fontSize: size * 0.17, fontWeight: 700, opacity: 0.75, marginTop: size * 0.06 }}>{label}</div>}
    </div>
  );
};
