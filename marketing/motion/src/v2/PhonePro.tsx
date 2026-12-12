import React from 'react';
import { AbsoluteFill } from 'remotion';

type Props = {
  /** Width on the 1080 canvas; the height follows an iPhone 15 Pro (≈ 2.06 × the width). */
  width?: number;
  x?: number;
  y?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  scale?: number;
  /** 0 = phone fully drawn, 1 = frame gone (only the screen is left, to read the interface). */
  bare?: number;
  children: React.ReactNode;
};

// iPhone 15 Pro: 70.6 × 146.6 mm body, the screen inside a thin black border.
export const PRO_RATIO = 146.6 / 70.6;
const DEPTH = 16;
const BORDER = 0.026;

/**
 * A premium iPhone in CSS 3D: natural titanium band with real thickness,
 * bright screen, a glass that catches the light as the phone turns, a soft
 * contact shadow. The screen is laid out at 390 × 844 points.
 */
export const PhonePro: React.FC<Props> = ({ width = 640, x = 540, y = 960, rotateX = 0, rotateY = 0, rotateZ = 0, scale = 1, bare = 0, children }) => {
  const h = width * PRO_RATIO;
  const r = width * 0.17;
  const border = width * BORDER * (1 - bare);
  const titanium = 'linear-gradient(120deg,#cfccc6 0%,#f4f2ee 14%,#a9a59f 30%,#e9e6e0 47%,#8e8a84 64%,#dcd9d3 82%,#b3afa9 100%)';
  const glareX = 50 - rotateY * 2.4;
  const glareY = 18 + rotateX * 1.8;
  const screenW = width - border * 2;
  const screenH = h - border * 2;
  // The app (390 × 844) fills the screen width; the screen is a little taller, the app is centred.
  const k = screenW / 390;
  return (
    <AbsoluteFill style={{ perspective: 2800, perspectiveOrigin: `${x}px ${y}px` }}>
      <div style={{ position: 'absolute', left: x - width / 2, top: y - h / 2, width, height: h, transformStyle: 'preserve-3d', transform: `scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)` }}>
        {/* Contact shadow on whatever is behind. */}
        <div style={{ position: 'absolute', left: '8%', right: '8%', top: '10%', bottom: '-2%', borderRadius: r, transform: `translateZ(${-DEPTH - 80}px) translateY(${width * 0.06}px)`, background: 'rgba(0,0,0,.5)', filter: `blur(${width * 0.08}px)`, opacity: 1 - bare }} />
        {/* Titanium band, layer by layer, lit from the top left. */}
        {Array.from({ length: DEPTH }, (_, i) => (
          <div key={i} style={{ position: 'absolute', inset: 0, borderRadius: r, background: titanium, transform: `translateZ(${-i}px)`, filter: `brightness(${0.7 + (1 - i / DEPTH) * 0.3})`, opacity: 1 - bare }} />
        ))}
        {/* Buttons. */}
        {[
          [0.18, 0.04, 'l'],
          [0.25, 0.075, 'l'],
          [0.345, 0.075, 'l'],
          [0.27, 0.12, 'r'],
        ].map(([top, len, side], i) => (
          <div key={i} style={{ position: 'absolute', [side === 'l' ? 'left' : 'right']: -width * 0.011, top: h * (top as number), width: width * 0.013, height: h * (len as number), borderRadius: 3, background: titanium, transform: 'translateZ(-8px)', opacity: 1 - bare }} />
        ))}
        {/* Front glass: thin black border, then the lit screen. */}
        <div style={{ position: 'absolute', inset: 0, borderRadius: r, background: '#030303', transform: 'translateZ(1px)', boxShadow: `inset 0 0 0 ${Math.max(1, width * 0.004)}px rgba(255,255,255,${0.35 * (1 - bare)})` }}>
          <div style={{ position: 'absolute', inset: border, borderRadius: r - border, overflow: 'hidden', background: '#000' }}>
            <div style={{ position: 'absolute', left: 0, top: (screenH - 844 * k) / 2, width: 390, height: 844, transformOrigin: '0 0', transform: `scale(${k})`, filter: 'brightness(1.04) saturate(1.04)' }}>{children}</div>
            {/* Dynamic Island: 1/3 of the screen width, near the top. */}
            <div style={{ position: 'absolute', top: screenW * 0.032, left: '50%', width: screenW * 0.3, height: screenW * 0.088, marginLeft: -screenW * 0.15, borderRadius: 99, background: '#000', opacity: 1 - bare }} />
          </div>
          {/* Glass: a broad soft highlight that follows the rotation, a thin diagonal sheen, a lit rim. */}
          <div style={{ position: 'absolute', inset: 0, borderRadius: r, pointerEvents: 'none', opacity: 1 - bare * 0.8, background: `radial-gradient(110% 55% at ${glareX}% ${glareY}%, rgba(255,255,255,.18) 0%, rgba(255,255,255,.05) 38%, rgba(255,255,255,0) 62%)`, mixBlendMode: 'screen' }} />
          <div style={{ position: 'absolute', inset: 0, borderRadius: r, pointerEvents: 'none', opacity: 1 - bare, background: `linear-gradient(${118 + rotateY * 3}deg, rgba(255,255,255,0) 38%, rgba(255,255,255,.10) 46%, rgba(255,255,255,0) 53%)` }} />
          <div style={{ position: 'absolute', inset: 0, borderRadius: r, pointerEvents: 'none', opacity: 1 - bare, boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,.45), inset 0 -1px 0 rgba(255,255,255,.12)' }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
