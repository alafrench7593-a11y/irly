import React from 'react';
import { FONT_UI } from '../theme';
import { pop, ramp } from '../lib/motion';

/**
 * A stylised map of Dubai's coast (sea to the north-west, the city along the
 * shore). Places sit in their real order along the coast; the drawing is a
 * simplification, not a survey map.
 */
export const PLACES: Record<string, { x: number; y: number; label: string }> = {
  jebelAli: { x: 150, y: 1180, label: 'Jebel Ali' },
  jbr: { x: 330, y: 905, label: 'JBR' },
  marina: { x: 372, y: 952, label: 'Dubai Marina' },
  barsha: { x: 520, y: 1050, label: 'Al Barsha' },
  palm: { x: 380, y: 700, label: 'Palm Jumeirah' },
  downtown: { x: 790, y: 760, label: 'Downtown' },
  deira: { x: 930, y: 470, label: 'Deira' },
};

type Props = {
  frame: number;
  /** Place to pin and when. */
  pin?: { place: keyof typeof PLACES; at: number; card?: { title: string; sub: string } };
  /** Camera: 0 = whole coast, 1 = close on the pin. */
  zoom?: number;
  warmth?: number;
  labelsAt?: number;
};

const FRONDS = Array.from({ length: 16 }, (_, i) => -78 + i * 10.4);

/** Deterministic scatter of lights on the land side of the coast. */
const LIGHTS = (() => {
  const out: { x: number; y: number; r: number; o: number }[] = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  while (out.length < 140) {
    const x = rnd() * 1180 - 50;
    const y = rnd() * 1500 + 300;
    const coastY = 1330 - (1150 / 1180) * (x + 40);
    if (y > coastY + 50) out.push({ x, y, r: 1.5 + rnd() * 2.5, o: 0.15 + rnd() * 0.35 });
  }
  return out;
})();

const COAST = 'M -40 1330 C 120 1210, 230 1050, 300 935 C 360 840, 420 820, 470 780 C 560 700, 640 640, 720 590 C 800 540, 880 470, 960 380 C 1020 320, 1080 250, 1140 180';

export const DubaiMap: React.FC<Props> = ({ frame, pin, zoom = 0, warmth = 1, labelsAt = 0 }) => {
  const target = pin ? PLACES[pin.place] : { x: 540, y: 960 };
  const z = 1 + zoom * 1.25;
  const cx = 540 + (target.x - 540) * zoom;
  const cy = 960 + (target.y - 960) * zoom;
  const sea = warmth > 0.5 ? '#1d2b3a' : '#111a26';
  const land = warmth > 0.5 ? '#2a2019' : '#161b22';
  const p = pin ? pop(frame, pin.at, 11, 150) : 0;
  const pulse = pin ? ((frame - pin.at) % 36) / 36 : 0;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', fontFamily: FONT_UI }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `translate(${540 - cx}px, ${960 - cy}px) scale(${z})`, transformOrigin: `${cx}px ${cy}px` }}>
        <defs>
          <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="2.1" fill="rgba(255,255,255,.07)" />
          </pattern>
          <linearGradient id="shore" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={warmth > 0.5 ? '#ffad80' : '#6c8bb5'} stopOpacity=".9" />
            <stop offset="1" stopColor={warmth > 0.5 ? '#d9622e' : '#3a5a86'} stopOpacity=".9" />
          </linearGradient>
        </defs>
        <rect x="-400" y="-400" width="1900" height="2700" fill={sea} />
        <path d={`${COAST} L 1500 2300 L -400 2300 Z`} fill={land} />
        <rect x="-400" y="-400" width="1900" height="2700" fill="url(#dots)" />
        {/* City lights inland, a fixed scatter so every render matches. */}
        {LIGHTS.map((l, i) => (
          <circle key={i} cx={l.x} cy={l.y} r={l.r} fill={warmth > 0.5 ? '#ffcf9e' : '#8fb2e0'} opacity={l.o * ramp(frame, labelsAt + (i % 12), labelsAt + 14 + (i % 12))} />
        ))}
        {/* Palm Jumeirah: trunk from the shore, sixteen fronds, the crescent. */}
        <g transform="translate(372 800)">
          <rect x="-11" y="-30" width="22" height="120" rx="11" fill={land} />
          {FRONDS.map((a, i) => {
            const len = 118 - Math.abs(i - 7.5) * 5;
            return <line key={a} x1="0" y1="-24" x2={Math.sin((a * Math.PI) / 180) * len} y2={-24 - Math.cos((a * Math.PI) / 180) * len} stroke={land} strokeWidth="9" strokeLinecap="round" />;
          })}
          <path d="M -150 -50 A 162 162 0 1 1 150 -50" fill="none" stroke={land} strokeWidth="14" strokeLinecap="round" />
          <path d="M -150 -50 A 162 162 0 1 1 150 -50" fill="none" stroke="url(#shore)" strokeWidth="2.5" opacity=".55" />
        </g>
        <path d={COAST} fill="none" stroke="url(#shore)" strokeWidth="5" strokeDasharray="2400" strokeDashoffset={2400 * (1 - ramp(frame, labelsAt - 20, labelsAt + 25))} />
        {/* Main road parallel to the coast. */}
        <path d="M -40 1460 C 160 1300, 300 1120, 420 1030 C 560 920, 700 830, 820 740 C 900 680, 980 600, 1140 430" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="6" />
        {Object.entries(PLACES).map(([k, pl], i) => {
          const a = ramp(frame, labelsAt + i * 3, labelsAt + i * 3 + 12);
          const isPin = pin?.place === k;
          return (
            <g key={k} opacity={isPin ? 0 : a * 0.8 * (1 - ramp(zoom, 0.6, 0.9))}>
              <circle cx={pl.x} cy={pl.y} r="5" fill="rgba(255,255,255,.6)" />
              <text x={pl.x + 12} y={pl.y + 6} fill="rgba(255,255,255,.62)" fontSize="20" fontWeight="700">{pl.label}</text>
            </g>
          );
        })}
      </svg>
      {pin && (
        <div style={{ position: 'absolute', left: 540, top: 960, transform: `translate(-50%, -100%) scale(${p})`, transformOrigin: '50% 100%' }}>
          <div style={{ position: 'absolute', left: '50%', bottom: -12, width: 120, height: 120, marginLeft: -60, marginBottom: -60, borderRadius: 60, border: '3px solid #FFAD80', opacity: 1 - pulse, transform: `scale(${0.2 + pulse})` }} />
          {pin.card && (
            <div style={{ marginBottom: 18, padding: '18px 26px', borderRadius: 28, background: 'rgba(255,255,255,.14)', backdropFilter: 'blur(26px) saturate(1.5)', border: '1.5px solid rgba(255,255,255,.28)', color: '#fff', whiteSpace: 'nowrap', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,.4)' }}>
              <div style={{ fontSize: 34, fontWeight: 800 }}>{pin.card.title}</div>
              <div style={{ fontSize: 26, fontWeight: 600, opacity: 0.8, marginTop: 4 }}>{pin.card.sub}</div>
            </div>
          )}
          <div style={{ width: 34, height: 34, borderRadius: 17, margin: '0 auto', background: '#FFAD80', border: '6px solid #fff', boxShadow: '0 0 40px #FFAD80' }} />
        </div>
      )}
    </div>
  );
};
