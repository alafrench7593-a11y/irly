import React from 'react';
import { AbsoluteFill } from 'remotion';

type Props = {
  /** 0 → 1: the lens grows from `origin` until it covers the frame. */
  progress: number;
  origin?: { x: number; y: number };
  /** The scene revealed through the glass. */
  children: React.ReactNode;
  id?: string;
};

/**
 * Liquid Glass transition: a drop of glass swells from a point, magnifies and
 * bends what is behind its rim, and reveals the next scene through it. The
 * rim is a real refraction (SVG displacement) plus a specular edge, the way
 * iOS draws its glass.
 */
export const LiquidGlassReveal: React.FC<Props> = ({ progress, origin = { x: 540, y: 960 }, children, id = 'lg' }) => {
  if (progress <= 0) return null;
  const maxR = Math.hypot(Math.max(origin.x, 1080 - origin.x), Math.max(origin.y, 1920 - origin.y)) + 80;
  const r = progress * maxR;
  // The drop wobbles slightly as it grows, like a liquid.
  const wob = (k: number) => 1 + 0.035 * Math.sin(progress * 9 + k) * (1 - progress);
  const rx = r * wob(0);
  const ry = r * wob(1.7);
  const lens = 1 + 0.12 * (1 - progress);
  const rim = Math.max(10, 46 * (1 - progress * 0.6));
  return (
    <AbsoluteFill>
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <defs>
          <filter id={`${id}-bend`} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.008" numOctaves={2} seed={4} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={60 * (1 - progress)} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      {/* The next scene, seen through the drop (slightly magnified, bent at first). */}
      <AbsoluteFill style={{ clipPath: `ellipse(${rx}px ${ry}px at ${origin.x}px ${origin.y}px)` }}>
        <AbsoluteFill style={{ transform: `scale(${lens})`, transformOrigin: `${origin.x}px ${origin.y}px`, filter: progress < 0.98 ? `url(#${id}-bend)` : undefined }}>{children}</AbsoluteFill>
      </AbsoluteFill>
      {progress < 0.995 && (
        <>
          {/* Frosted rim: blurs what is under the edge of the drop. */}
          <div
            style={{
              position: 'absolute',
              left: origin.x - rx,
              top: origin.y - ry,
              width: rx * 2,
              height: ry * 2,
              borderRadius: '50%',
              boxShadow: `inset 0 0 ${rim}px ${rim * 0.35}px rgba(255,255,255,.28), 0 0 ${rim * 1.2}px rgba(255,255,255,.18)`,
              border: '1.5px solid rgba(255,255,255,.55)',
              backdropFilter: 'blur(2px) saturate(1.6)',
              WebkitMaskImage: `radial-gradient(closest-side, transparent ${100 - rim / 6}%, black 100%)`,
            }}
          />
          {/* Specular highlight on the upper-left of the drop. */}
          <div
            style={{
              position: 'absolute',
              left: origin.x - rx * 0.75,
              top: origin.y - ry * 0.85,
              width: rx * 0.9,
              height: ry * 0.5,
              borderRadius: '50%',
              background: 'radial-gradient(closest-side, rgba(255,255,255,.35), rgba(255,255,255,0))',
              transform: 'rotate(-28deg)',
              opacity: 1 - progress,
              mixBlendMode: 'screen',
            }}
          />
        </>
      )}
    </AbsoluteFill>
  );
};

/** A static panel of glass (cards, chips, the end screen buttons). */
export const GlassPanel: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tint?: string }> = ({ children, style, tint = 'rgba(255,255,255,.12)' }) => (
  <div
    style={{
      background: tint,
      backdropFilter: 'blur(28px) saturate(1.6)',
      border: '1.5px solid rgba(255,255,255,.26)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,.35), 0 24px 60px rgba(0,0,0,.35)',
      borderRadius: 40,
      ...style,
    }}
  >
    {children}
  </div>
);
