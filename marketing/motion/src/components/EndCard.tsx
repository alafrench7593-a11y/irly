import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { FONT_UI, SAFE } from '../theme';
import { pop, ramp } from '../lib/motion';
import { GlassPanel } from './LiquidGlass';

type Props = { frame: number; start: number; line: string; sub?: string };

/**
 * The download screen. Only true statements: IRLY is free on the App Store for
 * iPhone; Android is announced as coming, never as available.
 */
export const EndCard: React.FC<Props> = ({ frame, start, line, sub = 'Gratuit sur iPhone · Android bientôt' }) => {
  const logo = pop(frame, start, 12, 120);
  const a = ramp(frame, start + 6, start + 20);
  const b = pop(frame, start + 14, 14, 160);
  return (
    <AbsoluteFill style={{ fontFamily: FONT_UI, alignItems: 'center', paddingTop: SAFE.top + 120 }}>
      <div style={{ width: 300, height: 300, borderRadius: 70, overflow: 'hidden', transform: `scale(${0.6 + logo * 0.4})`, opacity: Math.min(1, logo * 1.4), boxShadow: '0 30px 90px rgba(255,173,128,.35), 0 0 0 1.5px rgba(255,255,255,.18)' }}>
        <Img src={staticFile('img/logo-512.png')} style={{ width: '100%', height: '100%' }} />
      </div>
      <div style={{ marginTop: 56, color: '#fff', fontSize: 120, fontWeight: 800, letterSpacing: 6, opacity: a, transform: `translateY(${(1 - a) * 20}px)` }}>IRLY</div>
      <div style={{ marginTop: 10, color: 'rgba(255,255,255,.86)', fontSize: 44, fontWeight: 700, textAlign: 'center', maxWidth: 940, whiteSpace: 'nowrap', opacity: a }}>{line}</div>
      <GlassPanel style={{ marginTop: 70, padding: '30px 54px', transform: `scale(${0.8 + b * 0.2})`, opacity: Math.min(1, b * 1.3) }} tint="rgba(255,255,255,.16)">
        <div style={{ color: '#fff', fontSize: 44, fontWeight: 800 }}>Télécharger sur l’App Store</div>
      </GlassPanel>
      <div style={{ marginTop: 34, color: 'rgba(255,255,255,.7)', fontSize: 34, fontWeight: 700, opacity: ramp(frame, start + 22, start + 34) }}>{sub}</div>
      <div style={{ marginTop: 10, color: 'rgba(255,255,255,.5)', fontSize: 30, fontWeight: 700, opacity: ramp(frame, start + 26, start + 38) }}>getirly.com</div>
    </AbsoluteFill>
  );
};
