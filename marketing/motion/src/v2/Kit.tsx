import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { C, FONT } from '../theme';
import { pop, ramp } from '../lib/motion';

/** A generic green chat icon (not any brand's logo) for message banners. */
const ChatIcon: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.24, background: 'linear-gradient(#5BE37D,#1EB64A)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24">
      <path fill="#fff" d="M12 3C6.9 3 3 6.6 3 11c0 2.2 1 4.2 2.7 5.6L5 21l4.1-2.2c.9.2 1.9.3 2.9.3 5.1 0 9-3.6 9-8.1S17.1 3 12 3z" />
    </svg>
  </div>
);

export type Notif = { group: string; body: string; at: number };

/**
 * Message banners that pile up and take over the screen: the newest drops in
 * at the top and pushes the others down.
 */
export const NotifFlood: React.FC<{ frame: number; items: Notif[]; top?: number; width?: number; gap?: number; out?: number }> = ({ frame, items, top = 470, width = 900, gap = 18, out = 0 }) => {
  const shown = items.filter((n) => frame >= n.at);
  const rowH = 132;
  return (
    <div style={{ position: 'absolute', left: 540 - width / 2, top, width, fontFamily: FONT, opacity: 1 - out, transform: `translateY(${-out * 40}px)` }}>
      {shown
        .slice()
        .reverse()
        .map((n, i) => {
          const p = pop(frame, n.at, 15, 190);
          return (
            <div
              key={n.at}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: i * (rowH + gap) - (1 - p) * (rowH + gap),
                height: rowH,
                opacity: Math.min(1, p * 1.6) * Math.max(0, 1 - Math.max(0, i - 6) * 0.3),
                transform: `scale(${0.96 + p * 0.04})`,
                display: 'flex',
                gap: 22,
                alignItems: 'center',
                padding: '0 28px',
                borderRadius: 40,
                background: 'rgba(245,245,247,.72)',
                backdropFilter: 'blur(30px) saturate(1.6)',
                boxShadow: '0 18px 40px rgba(0,0,0,.22)',
              }}
            >
              <ChatIcon size={72} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontSize: 32, fontWeight: 600, color: '#111', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{n.group}</span>
                  <span style={{ fontSize: 24, fontWeight: 500, color: 'rgba(0,0,0,.45)', marginLeft: 16 }}>maintenant</span>
                </div>
                <div style={{ fontSize: 30, fontWeight: 500, color: 'rgba(0,0,0,.78)', marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{n.body}</div>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export type Bubble = { from: string; text: string; at: number; me?: boolean; color?: string };

/**
 * A group conversation in a messaging app, drawn for the story in the night
 * colours of a chat (not a copy of a particular app).
 */
export const Thread: React.FC<{ frame: number; title: string; subtitle: string; messages: Bubble[]; typing?: { from: number; to: number } }> = ({ frame, title, subtitle, messages, typing }) => (
  <AbsoluteFill style={{ background: '#0B141A', fontFamily: FONT }}>
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 112, background: '#1F2C34', display: 'flex', alignItems: 'flex-end', gap: 12, padding: '0 16px 12px' }}>
      <div style={{ width: 40, height: 40, borderRadius: 20, background: 'linear-gradient(135deg,#2a9d8f,#e9c46a)', color: '#fff', fontWeight: 700, fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{title.slice(0, 1)}</div>
      <div>
        <div style={{ color: '#E9EDEF', fontSize: 17, fontWeight: 600 }}>{title}</div>
        <div style={{ color: '#8696A0', fontSize: 12.5, fontWeight: 500 }}>{subtitle}</div>
      </div>
    </div>
    <div style={{ position: 'absolute', top: 128, left: 12, right: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {messages
        .filter((m) => frame >= m.at)
        .map((m, i) => {
          const p = pop(frame, m.at, 13, 200);
          return (
            <div key={i} style={{ alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: '80%', transformOrigin: m.me ? 'right bottom' : 'left bottom', transform: `translateY(${(1 - p) * 22}px) scale(${0.9 + p * 0.1})`, opacity: Math.min(1, p * 1.5) }}>
              <div style={{ background: m.me ? '#005C4B' : '#202C33', borderRadius: 16, padding: '7px 12px 8px', boxShadow: '0 1px 1px rgba(0,0,0,.3)' }}>
                {!m.me && <div style={{ color: m.color ?? '#53BDEB', fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{m.from}</div>}
                <div style={{ color: '#E9EDEF', fontSize: 17, fontWeight: 500, lineHeight: 1.3 }}>{m.text}</div>
              </div>
            </div>
          );
        })}
      {typing && frame >= typing.from && frame < typing.to && (
        <div style={{ alignSelf: 'flex-start', background: '#202C33', borderRadius: 16, padding: '12px 14px', display: 'flex', gap: 5 }}>
          {[0, 1, 2].map((d) => (
            <div key={d} style={{ width: 7, height: 7, borderRadius: 4, background: '#8696A0', opacity: 0.35 + 0.65 * Math.abs(Math.sin((frame - typing.from) / 5 + d)) }} />
          ))}
        </div>
      )}
    </div>
    <div style={{ position: 'absolute', left: 10, right: 10, bottom: 26, height: 44, borderRadius: 22, background: '#1F2C34', color: '#8696A0', fontSize: 16, display: 'flex', alignItems: 'center', padding: '0 18px' }}>Message</div>
  </AbsoluteFill>
);

/** The small, readable label on every scene that shows example data. */
export const DemoTag: React.FC<{ opacity?: number; x?: number; y?: number }> = ({ opacity = 1, x = 72, y = 236 }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: '#fff', padding: '8px 16px', borderRadius: 99, background: 'rgba(0,0,0,.38)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.22)', letterSpacing: 0.2 }}>
    Démonstration
  </div>
);

/**
 * A crop of a real capture (a card of the app) pulled out of the screen and
 * floating in front of the photo.
 */
export const CaptureCard: React.FC<{ src: string; capH: number; crop: { y: number; h: number; x?: number; w?: number }; width: number; x: number; y: number; frame: number; at: number; rotate?: number; out?: number }> = ({ src, capH, crop, width, x, y, frame, at, rotate = 0, out = 0 }) => {
  const cx = crop.x ?? 12;
  const cw = crop.w ?? 366;
  const k = width / cw;
  const p = pop(frame, at, 14, 170);
  if (frame < at - 1) return null;
  return (
    <div style={{ position: 'absolute', left: x - width / 2, top: y - (crop.h * k) / 2, width, height: crop.h * k, borderRadius: 18 * k, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,.45)', transform: `translateY(${(1 - p) * 60 + out * -40}px) scale(${0.8 + p * 0.2}) rotate(${rotate * (1 - out)}deg)`, opacity: Math.min(1, p * 1.5) * (1 - out) }}>
      <Img src={staticFile(src)} style={{ position: 'absolute', left: -cx * k, top: -crop.y * k, width: 390 * k, height: capH * k }} />
    </div>
  );
};

/** The App Store badge, rebuilt with Apple's French wording (black, Apple logo, two lines). */
export const AppStoreBadge: React.FC<{ height?: number }> = ({ height = 110 }) => {
  const k = height / 40;
  return (
    <div style={{ height, display: 'inline-flex', alignItems: 'center', gap: 6 * k, padding: `0 ${11 * k}px 0 ${9 * k}px`, borderRadius: 8 * k, background: '#000', border: `${Math.max(1, k * 0.7)}px solid #A6A6A6`, fontFamily: "-apple-system, 'SF Pro Display', Inter, sans-serif", color: '#fff' }}>
      <svg width={22 * k} height={26 * k} viewBox="0 0 24 24">
        <path fill="#fff" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.6-1.9-1.5-.2-3 .9-3.7.9-.8 0-2-.9-3.2-.9-1.7 0-3.2 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.2.8c1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.3-.9-2.3-3.8zM14 5.3c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z" />
      </svg>
      <div style={{ lineHeight: 1 }}>
        <div style={{ fontSize: 8.6 * k, fontWeight: 500, letterSpacing: 0.1 * k }}>Télécharger dans</div>
        <div style={{ fontSize: 17.5 * k, fontWeight: 600, letterSpacing: -0.4 * k, marginTop: 1.5 * k }}>l’App Store</div>
      </div>
    </div>
  );
};

/** IRLY's dot-matrix logo (the app icon). */
export const Logo: React.FC<{ size: number; glow?: number }> = ({ size, glow = 0.6 }) => (
  <Img src={staticFile('img/logo-512.png')} style={{ width: size, height: size, borderRadius: size * 0.225, boxShadow: `0 ${size * 0.12}px ${size * 0.4}px rgba(0,0,0,.45), 0 0 ${size * 0.5}px rgba(48,209,88,${glow * 0.35})` }} />
);

/** Big title words that rise in one by one (Inter Bold, tight tracking). */
export const Title: React.FC<{ frame: number; lines: { text: string; at: number; color?: string }[]; size?: number; y: number; out?: number; weight?: number }> = ({ frame, lines, size = 150, y, out = 0, weight = 700 }) => (
  <div style={{ position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', fontFamily: FONT, opacity: 1 - out, transform: `scale(${1 + out * 0.25})`, filter: out > 0 ? `blur(${out * 12}px)` : undefined }}>
    {lines.map((l, i) => {
      const p = pop(frame, l.at, 18, 160);
      return (
        <div key={i} style={{ fontSize: size, fontWeight: weight, lineHeight: size < 100 ? 1.14 : 1.02, letterSpacing: -size * 0.035, color: l.color ?? '#fff', opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * size * 0.4}px)`, textShadow: '0 6px 40px rgba(0,0,0,.4)' }}>
          {l.text}
        </div>
      );
    })}
  </div>
);

/** Lock-screen clock over a photo (the empty Saturday night). */
export const LockClock: React.FC<{ frame: number; at: number; day: string; time: string }> = ({ frame, at, day, time }) => {
  const a = ramp(frame, at, at + 12);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: FONT, color: '#fff', opacity: a, transform: `translateY(${(1 - a) * 20}px)` }}>
      <div style={{ fontSize: 44, fontWeight: 600, opacity: 0.9 }}>{day}</div>
      <div style={{ fontSize: 230, fontWeight: 600, letterSpacing: -8, lineHeight: 1, textShadow: '0 8px 50px rgba(0,0,0,.3)' }}>{time}</div>
    </div>
  );
};

export { C };
