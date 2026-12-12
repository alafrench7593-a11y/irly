import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';

type Props = {
  /** A real capture of the app, 390 points wide (any height: tall captures scroll). */
  src: string;
  /** Height of the capture in points (844 for one screen). */
  h?: number;
  /** Scroll offset in points. */
  scroll?: number;
  /** Zoom on a point of the visible screen (points), 1 = none. */
  focus?: { x: number; y: number; zoom: number };
  /** A finger tap (points, in the capture's own coordinates) and its progress 0 → 1. */
  tap?: { x: number; y: number; t: number };
  /** A soft ring around an element (capture coordinates), progress 0 → 1. */
  ring?: { x: number; y: number; w: number; h: number; t: number };
};

const PW = 390;
const PH = 844;

/**
 * A real screen of the app, laid out at 390 × 844 points. The capture is only
 * framed (scroll, zoom, tap, ring): its pixels are never redrawn.
 */
export const Capture: React.FC<Props> = ({ src, h = PH, scroll = 0, focus, tap, ring }) => {
  const sy = Math.max(0, Math.min(h - PH, scroll));
  const z = focus?.zoom ?? 1;
  const fx = focus?.x ?? PW / 2;
  const fy = focus?.y ?? PH / 2;
  const tx = Math.min(0, Math.max(PW - PW * z, PW / 2 - fx * z));
  const ty = Math.min(0, Math.max(PH - PH * z, PH / 2 - fy * z));
  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: PW, height: PH, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${z})` }}>
        <div style={{ position: 'absolute', left: 0, top: -sy, width: PW, height: h }}>
          <Img src={staticFile(src)} style={{ width: PW, height: h, display: 'block' }} />
          {ring && ring.t > 0 && (
            <div style={{ position: 'absolute', left: ring.x - 5, top: ring.y - 5, width: ring.w + 10, height: ring.h + 10, borderRadius: 18, border: '2.5px solid #30D158', boxShadow: '0 0 24px rgba(48,209,88,.55)', opacity: ring.t, transform: `scale(${1.06 - ring.t * 0.06})` }} />
          )}
          {tap && tap.t > 0 && tap.t < 1 && (
            <>
              <div style={{ position: 'absolute', left: tap.x - 26, top: tap.y - 26, width: 52, height: 52, borderRadius: 26, background: 'rgba(255,255,255,.42)', transform: `scale(${1 - tap.t * 0.4})`, opacity: 1 - tap.t }} />
              <div style={{ position: 'absolute', left: tap.x - 26, top: tap.y - 26, width: 52, height: 52, borderRadius: 26, border: '2px solid rgba(255,255,255,.9)', transform: `scale(${0.5 + tap.t * 1.4})`, opacity: 1 - tap.t }} />
            </>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** A capture shown without the phone, at full width, to read the interface comfortably. */
export const FullBleed: React.FC<Props & { width?: number; y?: number; radius?: number; opacity?: number; scale?: number }> = ({ width = 1000, y = 960, radius = 54, opacity = 1, scale = 1, ...rest }) => {
  const k = width / PW;
  const hh = PH * k;
  return (
    <div style={{ position: 'absolute', left: 540 - width / 2, top: y - hh / 2, width, height: hh, borderRadius: radius, overflow: 'hidden', opacity, transform: `scale(${scale})`, boxShadow: '0 40px 120px rgba(0,0,0,.45)' }}>
      <div style={{ width: PW, height: PH, transform: `scale(${k})`, transformOrigin: '0 0', position: 'relative' }}>
        <Capture {...rest} />
      </div>
    </div>
  );
};
