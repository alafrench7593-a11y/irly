import React from 'react';
import { FONT } from '../theme';
import { pop } from '../lib/motion';
import type { CaptionLine, Word } from '../components/Captions';

/** Punctuation that closes a phrase: a page never breaks inside a phrase when it can avoid it. */
const END = /[,.!?…:;]$/;

/**
 * Pages of at most two lines. Words are grouped in phrases (up to a comma or a
 * full stop); a page takes whole phrases while they fit, so a sentence is cut
 * at its natural pauses, never in the middle of a group of words.
 */
export const pages2 = (input: Word[], maxChars: number): Word[][][] => {
  // Punctuation alone (« : ») sticks to the word before it.
  const words = input.reduce<Word[]>((acc, w) => {
    const prev = acc[acc.length - 1];
    // So do the groups of a number (« 6 000 »).
    const glued = /^[:;!?»…]$/.test(w.w) || (!!prev && /^\d+$/.test(prev.w) && /^\d{3}/.test(w.w));
    if (prev && glued) acc[acc.length - 1] = { ...prev, w: `${prev.w} ${w.w}`, e: w.e };
    else acc.push(w);
    return acc;
  }, []);
  const phrases: Word[][] = [[]];
  for (const w of words) {
    phrases[phrases.length - 1].push(w);
    if (END.test(w.w)) phrases.push([]);
  }
  const len = (ws: Word[]) => ws.reduce((n, w) => n + w.w.length + 1, -1);
  // Lay a list of words out in lines of maxChars.
  const wrap = (ws: Word[]) => {
    const lines: Word[][] = [[]];
    for (const w of ws) {
      const cur = lines[lines.length - 1];
      if (cur.length && len([...cur, w]) > maxChars) lines.push([w]);
      else cur.push(w);
    }
    return lines;
  };
  const pages: Word[][][] = [];
  let cur: Word[] = [];
  for (const ph of phrases.filter((p) => p.length)) {
    if (cur.length && wrap([...cur, ...ph]).length > 2) {
      pages.push(wrap(cur));
      cur = [];
    }
    if (wrap(ph).length > 2) {
      // A phrase too long for one page: cut it into two-line pages.
      const lines = wrap(ph);
      for (let i = 0; i < lines.length; i += 2) pages.push(lines.slice(i, i + 2));
    } else cur = [...cur, ...ph];
    // A full stop ends the page: one idea per screen.
    if (/[.!?]$/.test(ph[ph.length - 1].w) && cur.length) {
      pages.push(wrap(cur));
      cur = [];
    }
  }
  if (cur.length) pages.push(wrap(cur));
  return pages;
};

const clean = (w: string) => w.toLowerCase().replace(/[^a-zà-ÿ0-9'’-]/g, '');

type Props = {
  t: number;
  fps: number;
  lines: CaptionLine[];
  /** Words set in bold once spoken (all text stays white). */
  emphasis: Record<string, string>;
  /** Vertical centre of the subtitle block. */
  y?: number;
  maxChars?: number;
  size?: number;
  hidden?: boolean;
};

/**
 * Subtitles V2: Inter Medium, white, a light shadow and a soft local shade
 * (no boxes). The whole page stays readable; the spoken word lifts a little and
 * the emotional words take the accent colour when they are said.
 */
export const Subtitles: React.FC<Props> = ({ t, fps, lines, emphasis, y = 330, maxChars = 22, size = 62, hidden }) => {
  if (hidden) return null;
  const line = lines.find((l) => t >= l.start - 0.08 && t <= l.end + 0.3);
  if (!line) return null;
  const pages = pages2(line.words, maxChars);
  const page = pages.find((p) => t <= p[p.length - 1][p[p.length - 1].length - 1].e + 0.12) ?? pages[pages.length - 1];
  const f = Math.round(t * fps);
  const enter = pop(f, Math.round(page[0][0].s * fps) - 3, 16, 220);
  return (
    <div style={{ position: 'absolute', left: 72, right: 168 - 96, top: y, transform: `translateY(-50%) translateY(${(1 - enter) * 14}px)`, opacity: Math.min(1, enter * 1.8), textAlign: 'center', fontFamily: FONT }}>
      {/* A soft local shade, wider than the text, that fades out at the edges. */}
      <div style={{ position: 'absolute', left: '-8%', right: '-8%', top: '-60%', bottom: '-60%', background: 'radial-gradient(closest-side, rgba(0,0,0,.34), rgba(0,0,0,0))', zIndex: 0 }} />
      {page.map((row, i) => (
        <div key={i} style={{ position: 'relative', fontSize: size, fontWeight: 600, lineHeight: 1.16, letterSpacing: -0.8, whiteSpace: 'nowrap', color: '#fff' }}>
          {row.map((w, j) => {
            const said = t >= w.s - 0.03;
            const now = said && t <= w.e + 0.05;
            const color = emphasis[clean(w.w)];
            const lift = now ? pop(f, Math.round(w.s * fps) - 1, 12, 260) : 0;
            return (
              <span key={j} style={{ display: 'inline-block', margin: `0 ${size * 0.13}px`, color: '#fff', fontWeight: color && said ? 800 : 600, transform: `translateY(${-lift * 5}px) scale(${1 + lift * 0.05})`, textShadow: '0 2px 14px rgba(0,0,0,.45), 0 1px 2px rgba(0,0,0,.35)' }}>
                {w.w}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
