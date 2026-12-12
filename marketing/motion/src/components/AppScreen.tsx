import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';

type Focus = { x: number; y: number; zoom: number };

type Props = {
  /** A real capture of the app (390 × 844 points, taken at 3×). */
  src: string;
  /** Point of the capture (in app points) to keep centred, and how much to zoom on it. */
  focus?: Focus;
  /** A finger tap: where (app points) and its progress 0 → 1. */
  tap?: { x: number; y: number; t: number };
  /** Areas to light up (app points), each with its own progress. */
  highlights?: { x: number; y: number; w: number; h: number; t: number; color?: string }[];
  dim?: number;
};

const PW = 390;
const PH = 844;

/**
 * A real screen of the app inside the phone. The capture is never redrawn:
 * the camera only frames it (zoom on a field, a tap, a highlight).
 */
export const AppScreen: React.FC<Props> = ({ src, focus = { x: PW / 2, y: PH / 2, zoom: 1 }, tap, highlights = [], dim = 0 }) => {
  const z = focus.zoom;
  // Keep the focus point at the centre, without showing outside the capture.
  const tx = Math.min(0, Math.max(PW - PW * z, PW / 2 - focus.x * z));
  const ty = Math.min(0, Math.max(PH - PH * z, PH / 2 - focus.y * z));
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <svg viewBox={`0 0 ${PW} ${PH}`} preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
        <g transform={`translate(${tx} ${ty}) scale(${z})`}>
          <foreignObject width={PW} height={PH}>
            <Img src={staticFile(src)} style={{ width: PW, height: PH, display: 'block' }} />
          </foreignObject>
          {highlights.map((h, i) => (
            <rect
              key={i}
              x={h.x - 4}
              y={h.y - 3}
              width={h.w + 8}
              height={h.h + 6}
              rx={10}
              fill="none"
              stroke={h.color ?? '#30D158'}
              strokeWidth={2.2 / z}
              opacity={h.t}
              strokeDasharray={`${(h.w + h.h) * 2 * h.t} 9999`}
            />
          ))}
          {tap && tap.t > 0 && tap.t < 1 && (
            <>
              <circle cx={tap.x} cy={tap.y} r={6 + tap.t * 26} fill="none" stroke="rgba(255,255,255,.9)" strokeWidth={2 / z} opacity={1 - tap.t} />
              <circle cx={tap.x} cy={tap.y} r={14 * (1 - tap.t * 0.4)} fill="rgba(255,255,255,.35)" opacity={1 - tap.t} />
            </>
          )}
        </g>
      </svg>
      {dim > 0 && <AbsoluteFill style={{ background: `rgba(0,0,0,${dim})` }} />}
    </AbsoluteFill>
  );
};
