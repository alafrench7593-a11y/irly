import React from 'react';
import { FONT_CAPTION, SAFE } from '../theme';
import { pop } from '../lib/motion';

export type Word = { w: string; s: number; e: number };
export type CaptionLine = { id: string; start: number; end: number; words: Word[] };

type Props = {
  /** Current time in seconds. */
  t: number;
  fps: number;
  lines: CaptionLine[];
  /** Words to colour (emotional words), lower case, without punctuation. */
  emphasis: Record<string, string>;
  /** Centre of the caption block (px from the top). */
  y?: number;
  maxChars?: number;
  hidden?: (id: string) => boolean;
};

const clean = (w: string) => w.toLowerCase().replace(/[^a-zà-ÿ0-9'’-]/g, '');

/** Splits a spoken line into pages of at most two short lines. */
export const paginate = (input: Word[], maxChars: number) => {
  // French punctuation (« répond : ») travels with the word before it, joined by a no-break space.
  const words = input.reduce<Word[]>((acc, w) => {
    const prev = acc[acc.length - 1];
    if (prev && /^[:;!?»]$/.test(w.w)) acc[acc.length - 1] = { ...prev, w: `${prev.w}\u00a0${w.w}`, e: w.e };
    else acc.push(w);
    return acc;
  }, []);
  const pages: Word[][][] = [];
  let page: Word[][] = [[]];
  let len = 0;
  for (const w of words) {
    const line = page[page.length - 1];
    // A short sentence end stays with its line.
    const closesSentence = /[.!?]$/.test(w.w) && len + w.w.length <= maxChars + 2;
    if (len + w.w.length > maxChars && line.length && !closesSentence) {
      if (page.length === 2) {
        pages.push(page);
        page = [[]];
      } else page.push([]);
      len = 0;
    }
    page[page.length - 1].push(w);
    len += w.w.length + 1;
    // A full stop closes the page: one idea per screen.
    if (/[.!?]$/.test(w.w) && page.flat().length > 2) {
      pages.push(page);
      page = [[]];
      len = 0;
    }
  }
  if (page.flat().length) pages.push(page);
  return pages;
};

/**
 * Captions in the TikTok style: two lines at most, word by word, the spoken
 * word lifted, emotional words in colour. They sit in the safe area, above
 * the caption and buttons of the app.
 */
export const Captions: React.FC<Props> = ({ t, fps, lines, emphasis, y = 1250, maxChars = 20, hidden }) => {
  const line = lines.find((l) => t >= l.start - 0.05 && t <= l.end + 0.25);
  if (!line || hidden?.(line.id)) return null;
  const pages = paginate(line.words, maxChars);
  const page = pages.find((p) => t <= p[p.length - 1][p[p.length - 1].length - 1].e + 0.12) ?? pages[pages.length - 1];
  const first = page[0][0].s;
  const f = Math.round(t * fps);
  const enter = pop(f, Math.round(first * fps) - 2, 15, 220);
  return (
    <div style={{ position: 'absolute', left: SAFE.left, right: SAFE.right, top: y, transform: `translateY(-50%) scale(${0.94 + enter * 0.06})`, opacity: Math.min(1, enter * 1.6), textAlign: 'center', fontFamily: FONT_CAPTION, isolation: 'isolate' }}>
      <div style={{ position: 'absolute', inset: '-26px -10px', borderRadius: 44, background: 'rgba(6,8,12,.46)', backdropFilter: 'blur(18px) saturate(1.2)', zIndex: -1 }} />
      {page.map((row, i) => (
        <div key={i} style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1, whiteSpace: 'nowrap' }}>
          {row.map((w, j) => {
            const said = t >= w.s - 0.03;
            const now = t >= w.s - 0.03 && t <= w.e + 0.05;
            const key = clean(w.w);
            const color = emphasis[key];
            const lift = now ? pop(f, Math.round(w.s * fps) - 1, 12, 260) : 0;
            return (
              <span
                key={j}
                style={{
                  display: 'inline-block',
                  margin: '0 9px',
                  color: color && said ? color : '#fff',
                  opacity: said ? 1 : 0.42,
                  transform: `translateY(${-lift * 6}px) scale(${1 + lift * 0.06})`,
                  textShadow: '0 4px 18px rgba(0,0,0,.65), 0 0 2px rgba(0,0,0,.9)',
                  WebkitTextStroke: '1.5px rgba(0,0,0,.35)',
                }}
              >
                {w.w}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Subtitles as an .srt file (one cue per caption page), for the platforms' own captions. */
export const toSrt = (lines: CaptionLine[], maxChars = 20) => {
  const ts = (x: number) => {
    const ms = Math.round(x * 1000);
    const p = (n: number, l = 2) => String(n).padStart(l, '0');
    return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
  };
  let n = 0;
  const pages = lines.flatMap((l) => paginate(l.words, maxChars));
  return pages
    .map((page, i) => {
      const a = page[0][0].s;
      const last = page[page.length - 1];
      const b = last[last.length - 1].e;
      const next = pages[i + 1]?.[0][0].s ?? Infinity;
      return `${++n}\n${ts(a)} --> ${ts(Math.min(b + 0.1, next - 0.02))}\n${page.map((r) => r.map((w) => w.w).join(' ')).join('\n')}\n`;
    })
    .join('\n');
};
