import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { FONT_UI } from '../theme';
import { pop, ramp } from '../lib/motion';

export type Msg = { from: string; text: string; at: number; me?: boolean; color?: string; reactions?: string };

type ThreadProps = {
  frame: number;
  title: string;
  subtitle: string;
  messages: Msg[];
  /** Frames during which someone is "typing…" and then stops. */
  typing?: { from: number; to: number; who: string };
  /** Seen counter under the last message. */
  seen?: { at: number; text: string };
  /** 0 = lively, 1 = drained of colour (the plan died). */
  fade?: number;
  /** Points per screen width (the screen is laid out at 390 points like a phone). */
};

/**
 * A generic group chat, drawn for the story (not a copy of any messaging app):
 * messages land one by one with a soft spring, names in colour, a typing
 * indicator that gives up, and a "seen by" line nobody answers.
 */
export const GroupThread: React.FC<ThreadProps> = ({ frame, title, subtitle, messages, typing, seen, fade = 0 }) => {
  const shown = messages.filter((m) => frame >= m.at);
  // The list scrolls up as messages arrive (newest at the bottom).
  const rowH = 62;
  const visible = 9;
  const scroll = Math.max(0, shown.length - visible) * rowH;
  return (
    <AbsoluteFill style={{ background: '#0E1116', fontFamily: FONT_UI, filter: `saturate(${1 - fade * 0.85}) brightness(${1 - fade * 0.25})` }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 108, background: 'rgba(22,26,33,.96)', borderBottom: '1px solid rgba(255,255,255,.06)', display: 'flex', alignItems: 'flex-end', padding: '0 18px 12px', gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: 20, background: 'linear-gradient(135deg,#3d5a80,#98c1d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 16 }}>{title.slice(0, 1)}</div>
        <div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 17 }}>{title}</div>
          <div style={{ color: '#8a94a3', fontSize: 12.5, fontWeight: 500 }}>{subtitle}</div>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 120, left: 0, right: 0, bottom: 70, overflow: 'hidden' }}>
        <div style={{ transform: `translateY(${-scroll}px)`, padding: '0 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {shown.map((m, i) => {
            const p = pop(frame, m.at, 13, 180);
            return (
              <div key={i} style={{ alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: '78%', transform: `translateY(${(1 - p) * 26}px) scale(${0.92 + p * 0.08})`, opacity: Math.min(1, p * 1.4), transformOrigin: m.me ? 'right bottom' : 'left bottom' }}>
                <div style={{ background: m.me ? '#2B5D5A' : '#1E242D', borderRadius: 18, borderBottomLeftRadius: m.me ? 18 : 6, borderBottomRightRadius: m.me ? 6 : 18, padding: '8px 13px 9px' }}>
                  {!m.me && <div style={{ color: m.color ?? '#f4a261', fontWeight: 700, fontSize: 12.5, marginBottom: 2 }}>{m.from}</div>}
                  <div style={{ color: '#E9EDF2', fontSize: 16, fontWeight: 500, lineHeight: 1.3 }}>{m.text}</div>
                </div>
                {m.reactions && <div style={{ marginTop: -6, marginLeft: 10, display: 'inline-block', background: '#262d37', borderRadius: 12, padding: '1px 7px', fontSize: 13, border: '2px solid #0E1116' }}>{m.reactions}</div>}
              </div>
            );
          })}
          {typing && frame >= typing.from && frame < typing.to && (
            <div style={{ alignSelf: 'flex-start', background: '#1E242D', borderRadius: 18, padding: '10px 14px', display: 'flex', gap: 5, alignItems: 'center' }}>
              <span style={{ color: '#8a94a3', fontSize: 12.5, marginRight: 6, fontWeight: 600 }}>{typing.who}</span>
              {[0, 1, 2].map((d) => (
                <div key={d} style={{ width: 7, height: 7, borderRadius: 4, background: '#8a94a3', opacity: 0.35 + 0.65 * Math.abs(Math.sin((frame - typing.from) / 5 + d)) }} />
              ))}
            </div>
          )}
          {seen && frame >= seen.at && <div style={{ alignSelf: 'flex-end', color: '#6b7685', fontSize: 12, fontWeight: 600, opacity: ramp(frame, seen.at, seen.at + 8) }}>{seen.text}</div>}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 12, right: 12, bottom: 16, height: 42, borderRadius: 21, background: '#1A1F27', color: '#5b6573', fontSize: 15, display: 'flex', alignItems: 'center', padding: '0 16px' }}>Message</div>
    </AbsoluteFill>
  );
};

export type Group = { name: string; last: string; unread: number; time: string; hue: number };

/** A list of group chats with unread badges: the "12 groups" picture. */
export const GroupList: React.FC<{ frame: number; groups: Group[]; start?: number; stagger?: number }> = ({ frame, groups, start = 0, stagger = 2 }) => (
  <AbsoluteFill style={{ background: '#0E1116', fontFamily: FONT_UI }}>
    <div style={{ position: 'absolute', top: 64, left: 20, color: '#fff', fontWeight: 800, fontSize: 30 }}>Discussions</div>
    <div style={{ position: 'absolute', top: 116, left: 0, right: 0 }}>
      {groups.map((g, i) => {
        const p = pop(frame, start + i * stagger, 16, 200);
        return (
          <div key={g.name} style={{ display: 'flex', alignItems: 'center', gap: 12, height: 64, padding: '0 16px', opacity: p, transform: `translateX(${(1 - p) * 40}px)` }}>
            <div style={{ width: 46, height: 46, borderRadius: 23, background: `linear-gradient(135deg,hsl(${g.hue} 45% 42%),hsl(${g.hue + 30} 55% 62%))`, color: '#fff', fontWeight: 800, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{g.name.slice(0, 1)}</div>
            <div style={{ flex: 1, minWidth: 0, borderBottom: '1px solid rgba(255,255,255,.05)', height: 64, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#fff', fontWeight: 700, fontSize: 15.5 }}>{g.name}</span>
                <span style={{ color: g.unread ? '#7fd1a8' : '#6b7685', fontSize: 12, fontWeight: 600 }}>{g.time}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 3 }}>
                <span style={{ color: '#8a94a3', fontSize: 13.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 230 }}>{g.last}</span>
                {g.unread > 0 && <span style={{ minWidth: 20, height: 20, borderRadius: 10, background: '#3fa37a', color: '#06140d', fontSize: 11.5, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 6px' }}>{g.unread}</span>}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </AbsoluteFill>
);

/** iOS-style notification banners stacking from the top of a screen. */
export const NotificationStack: React.FC<{ frame: number; items: { app: string; title: string; body: string; at: number }[]; top?: number; width?: number; scale?: number }> = ({ frame, items, top = 60, width = 360, scale = 1 }) => {
  const shown = items.filter((n) => frame >= n.at);
  return (
    <div style={{ position: 'absolute', top, left: '50%', width, marginLeft: -width / 2, fontFamily: FONT_UI, transform: `scale(${scale})`, transformOrigin: '50% 0' }}>
      {shown
        .slice()
        .reverse()
        .map((n, i) => {
          const p = pop(frame, n.at, 15, 170);
          const depth = Math.min(i, 3);
          return (
            <div
              key={n.at + n.title}
              style={{
                position: i === 0 ? 'relative' : 'absolute',
                top: i === 0 ? 0 : depth * 9,
                left: 0,
                right: 0,
                zIndex: 10 - i,
                transform: `translateY(${(1 - p) * -60}px) scale(${1 - depth * 0.045})`,
                opacity: interpolate(depth, [0, 3], [1, 0.35]) * Math.min(1, p * 1.5),
                background: 'rgba(40,44,52,.72)',
                backdropFilter: 'blur(24px) saturate(1.4)',
                borderRadius: 22,
                padding: '12px 14px',
                border: '1px solid rgba(255,255,255,.08)',
                boxShadow: '0 10px 30px rgba(0,0,0,.35)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,.55)', fontSize: 11.5, fontWeight: 700, letterSpacing: 0.3 }}>
                <span>{n.app.toUpperCase()}</span>
                <span>maintenant</span>
              </div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: 14.5, marginTop: 3 }}>{n.title}</div>
              <div style={{ color: 'rgba(255,255,255,.86)', fontSize: 14, marginTop: 1 }}>{n.body}</div>
            </div>
          );
        })}
    </div>
  );
};
