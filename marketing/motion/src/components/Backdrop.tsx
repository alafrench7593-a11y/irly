import React from 'react';
import { AbsoluteFill } from 'remotion';
import { mood } from '../theme';

/**
 * The world behind every scene: a gradient that follows the emotional palette,
 * the dot grid of the IRLY logo, a slow light, film grain and a vignette.
 */
export const Backdrop: React.FC<{ m: number; frame: number; light?: { x: number; y: number } }> = ({ m, frame, light = { x: 50, y: 30 } }) => {
  const c = mood(m);
  const drift = Math.sin(frame / 90) * 4;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${c.bgTop}, ${c.bgBottom})` }}>
      <AbsoluteFill style={{ background: `radial-gradient(60% 40% at ${light.x + drift}% ${light.y}%, ${c.glow}55 0%, ${c.glow}00 70%)` }} />
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.075) 2.4px, transparent 2.8px)',
          backgroundSize: '30px 30px',
          backgroundPosition: `${(frame * 0.15) % 30}px 0px`,
          WebkitMaskImage: 'radial-gradient(70% 55% at 50% 45%, black 0%, transparent 100%)',
        }}
      />
    </AbsoluteFill>
  );
};

/** Grain and vignette, on top of everything (film texture, keeps the image from looking flat). */
export const Finish: React.FC<{ m: number; frame: number }> = ({ m, frame }) => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <AbsoluteFill
      style={{
        opacity: mood(m).grain,
        mixBlendMode: 'overlay',
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' seed='${frame % 7}' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
      }}
    />
    <AbsoluteFill style={{ background: 'radial-gradient(120% 90% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,.55) 100%)' }} />
  </AbsoluteFill>
);
