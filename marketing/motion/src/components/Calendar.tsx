import React from 'react';
import { FONT_UI } from '../theme';
import { pop, ramp } from '../lib/motion';

type Event = { day: number; hour: number; title: string; place: string; at: number; color?: string };

type Props = {
  frame: number;
  /** Day labels, Monday first. */
  days: string[];
  dates: number[];
  /** The day to put a spotlight on (index), and when. */
  spotlight?: { day: number; at: number; label?: string };
  events?: Event[];
  /** 0 → 1: the grid draws in. */
  enter?: number;
  width?: number;
  cold?: number;
};

const HOURS = [8, 10, 12, 14, 16, 18, 20, 22];

/**
 * A week view. Empty, it says "nothing planned" without a word; an event
 * dropping into a day is the moment a plan becomes real.
 */
export const WeekCalendar: React.FC<Props> = ({ frame, days, dates, spotlight, events = [], enter = 1, width = 860, cold = 0 }) => {
  const colW = (width - 70) / 7;
  const rowH = 74;
  const height = 120 + HOURS.length * rowH;
  return (
    <div style={{ width, height, fontFamily: FONT_UI, position: 'relative', borderRadius: 44, background: `rgba(255,255,255,${0.05 - cold * 0.02})`, border: '1.5px solid rgba(255,255,255,.1)', backdropFilter: 'blur(30px)', overflow: 'hidden', opacity: enter, transform: `translateY(${(1 - enter) * 60}px)` }}>
      {days.map((d, i) => {
        const lit = spotlight && i === spotlight.day ? ramp(frame, spotlight.at, spotlight.at + 12) : 0;
        return (
          <div key={d} style={{ position: 'absolute', left: 70 + i * colW, top: 0, width: colW, height, background: `rgba(255,255,255,${lit * 0.06})` }}>
            <div style={{ position: 'absolute', top: 26, width: '100%', textAlign: 'center', color: lit ? '#fff' : 'rgba(255,255,255,.5)', fontSize: 22, fontWeight: 700, letterSpacing: 1 }}>{d}</div>
            <div style={{ position: 'absolute', top: 56, left: '50%', width: 46, height: 46, marginLeft: -23, borderRadius: 23, background: lit ? 'rgba(255,255,255,.92)' : 'transparent', color: lit ? '#0A0A0A' : '#fff', fontSize: 24, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{dates[i]}</div>
          </div>
        );
      })}
      {HOURS.map((h, i) => (
        <div key={h} style={{ position: 'absolute', left: 0, right: 0, top: 120 + i * rowH, height: rowH, borderTop: '1px solid rgba(255,255,255,.07)' }}>
          <div style={{ position: 'absolute', left: 14, top: -10, color: 'rgba(255,255,255,.35)', fontSize: 16, fontWeight: 600 }}>{h}h</div>
        </div>
      ))}
      {spotlight?.label && (
        <div style={{ position: 'absolute', left: 70 + spotlight.day * colW, width: colW, top: 120 + rowH * 3.4, textAlign: 'center', color: 'rgba(255,255,255,.7)', fontSize: 26, fontWeight: 800, letterSpacing: 2, opacity: ramp(frame, spotlight.at + 10, spotlight.at + 22), transform: 'rotate(-90deg)', whiteSpace: 'nowrap' }}>
          {spotlight.label}
        </div>
      )}
      {events.map((e) => {
        const p = pop(frame, e.at, 12, 160);
        if (frame < e.at) return null;
        const top = 120 + ((e.hour - HOURS[0]) / 2) * rowH;
        return (
          <div key={e.title} style={{ position: 'absolute', left: 70 + e.day * colW + 4, width: colW - 8, top, height: rowH * 1.1, borderRadius: 14, background: e.color ?? '#30D158', padding: '8px 8px', transform: `scale(${0.6 + p * 0.4})`, opacity: Math.min(1, p * 1.3), boxShadow: `0 0 ${40 * p}px ${e.color ?? '#30D158'}88`, overflow: 'hidden' }}>
            <div style={{ color: '#05210f', fontSize: 15, fontWeight: 800, lineHeight: 1.1 }}>{e.title}</div>
            <div style={{ color: 'rgba(5,33,15,.75)', fontSize: 13, fontWeight: 700, marginTop: 3 }}>{e.place}</div>
          </div>
        );
      })}
    </div>
  );
};

/** One day, the way a phone calendar shows it: the date and the plan that now has its place. */
export const DayCard: React.FC<{ frame: number; at: number; weekday: string; day: number; title: string; time: string; place: string }> = ({ frame, at, weekday, day, title, time, place }) => {
  const p = pop(frame, at, 14, 150);
  const e = pop(frame, at + 8, 12, 170);
  return (
    <div style={{ display: 'flex', gap: 22, alignItems: 'center', padding: '22px 30px 22px 22px', borderRadius: 40, background: 'rgba(255,255,255,.14)', backdropFilter: 'blur(28px) saturate(1.6)', border: '1.5px solid rgba(255,255,255,.26)', boxShadow: '0 24px 60px rgba(0,0,0,.35)', fontFamily: FONT_UI, transform: `translateY(${(1 - p) * -40}px) scale(${0.85 + p * 0.15})`, opacity: Math.min(1, p * 1.4) }}>
      <div style={{ width: 118, height: 124, borderRadius: 26, background: '#fff', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ background: '#FF3B30', color: '#fff', fontSize: 22, fontWeight: 800, padding: '6px 0', letterSpacing: 1 }}>{weekday}</div>
        <div style={{ color: '#0A0A0A', fontSize: 62, fontWeight: 800, lineHeight: '84px' }}>{day}</div>
      </div>
      <div style={{ borderLeft: '6px solid #30D158', paddingLeft: 18, transform: `translateX(${(1 - e) * 30}px)`, opacity: Math.min(1, e * 1.4) }}>
        <div style={{ color: '#fff', fontSize: 38, fontWeight: 800 }}>{title}</div>
        <div style={{ color: 'rgba(255,255,255,.78)', fontSize: 30, fontWeight: 700, marginTop: 4 }}>
          {time} · {place}
        </div>
      </div>
    </div>
  );
};
