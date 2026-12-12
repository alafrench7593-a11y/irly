import React from 'react';
import { AbsoluteFill } from 'remotion';

type Props = {
  /** Width of the phone on the 1080 canvas; height follows the iPhone 15 Pro ratio. */
  width?: number;
  x?: number;
  y?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  scale?: number;
  /** Titanium tone of the frame. */
  finish?: 'natural' | 'black';
  children: React.ReactNode;
};

// The screen keeps the app's own ratio (390 × 844 points) inside a 3.4 % bezel.
const RATIO = 0.932 * (844 / 390) + 0.068;
const DEPTH = 14; // px of visible edge thickness

/**
 * A realistic iPhone built in CSS 3D: stacked layers give the frame a real
 * thickness when it turns, the glass catches a highlight that follows the
 * rotation, and the screen is any React tree (live UI or a real capture).
 */
export const Phone3D: React.FC<Props> = ({ width = 600, x = 540, y = 960, rotateX = 0, rotateY = 0, rotateZ = 0, scale = 1, finish = 'natural', children }) => {
  const h = width * RATIO;
  const r = width * 0.155;
  const bezel = width * 0.034;
  const metal =
    finish === 'natural'
      ? 'linear-gradient(135deg,#9a968f 0%,#d9d6cf 18%,#6f6b65 40%,#c8c4bc 62%,#55524d 82%,#a9a59d 100%)'
      : 'linear-gradient(135deg,#2b2c2f 0%,#5a5c61 20%,#161719 45%,#4a4c50 70%,#121314 100%)';
  // The highlight slides across the glass as the phone turns.
  const glareX = 50 - rotateY * 2.2;
  const glareY = 30 + rotateX * 1.6;
  const layers = Array.from({ length: DEPTH }, (_, i) => i);
  return (
    <AbsoluteFill style={{ perspective: 2600, perspectiveOrigin: `${x}px ${y}px` }}>
      <div
        style={{
          position: 'absolute',
          left: x - width / 2,
          top: y - h / 2,
          width,
          height: h,
          transformStyle: 'preserve-3d',
          transform: `scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
        }}
      >
        {/* Contact shadow, far behind the body. */}
        <div style={{ position: 'absolute', inset: '6% 4%', borderRadius: r, transform: `translateZ(${-DEPTH - 60}px)`, background: 'rgba(0,0,0,.65)', filter: `blur(${width * 0.09}px)` }} />
        {/* Thickness: the titanium band, layer by layer. */}
        {layers.map((i) => (
          <div key={i} style={{ position: 'absolute', inset: 0, borderRadius: r, background: metal, transform: `translateZ(${-i}px)`, filter: `brightness(${0.62 + (i / DEPTH) * 0.18})` }} />
        ))}
        {/* Side buttons. */}
        <div style={{ position: 'absolute', left: -width * 0.012, top: h * 0.2, width: width * 0.014, height: h * 0.05, borderRadius: 4, background: metal, transform: 'translateZ(-6px)' }} />
        <div style={{ position: 'absolute', left: -width * 0.012, top: h * 0.29, width: width * 0.014, height: h * 0.085, borderRadius: 4, background: metal, transform: 'translateZ(-6px)' }} />
        <div style={{ position: 'absolute', left: -width * 0.012, top: h * 0.39, width: width * 0.014, height: h * 0.085, borderRadius: 4, background: metal, transform: 'translateZ(-6px)' }} />
        <div style={{ position: 'absolute', right: -width * 0.012, top: h * 0.3, width: width * 0.014, height: h * 0.13, borderRadius: 4, background: metal, transform: 'translateZ(-6px)' }} />
        {/* Front: black bezel and the screen. */}
        <div style={{ position: 'absolute', inset: 0, borderRadius: r, background: '#050505', transform: 'translateZ(1px)', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,.18)' }}>
          <div style={{ position: 'absolute', inset: bezel, borderRadius: r - bezel, overflow: 'hidden', background: '#000' }}>
            {/* The screen is laid out in app points (390 × 844), then scaled to the glass. */}
            <div style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 844, transformOrigin: '0 0', transform: `scale(${(width - bezel * 2) / 390})` }}>{children}</div>
            {/* Dynamic Island. */}
            <div style={{ position: 'absolute', top: width * 0.03, left: '50%', width: width * 0.3, height: width * 0.088, marginLeft: -width * 0.15, borderRadius: 99, background: '#000', boxShadow: '0 0 0 1px rgba(255,255,255,.04)' }} />
          </div>
          {/* Glass highlight. */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: r,
              pointerEvents: 'none',
              background: `radial-gradient(120% 60% at ${glareX}% ${glareY}%, rgba(255,255,255,.16) 0%, rgba(255,255,255,.04) 35%, rgba(255,255,255,0) 60%)`,
              mixBlendMode: 'screen',
            }}
          />
          <div style={{ position: 'absolute', inset: 0, borderRadius: r, pointerEvents: 'none', background: `linear-gradient(${115 + rotateY * 3}deg, rgba(255,255,255,0) 40%, rgba(255,255,255,.07) 48%, rgba(255,255,255,0) 56%)` }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Inner size of the screen for a phone of this width (to lay out content 1:1). */
export const screenSize = (width: number) => {
  const bezel = width * 0.034;
  return { w: width - bezel * 2, h: width * RATIO - bezel * 2 };
};
