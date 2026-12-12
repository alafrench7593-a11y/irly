// Writes the .srt of a V2 episode, paged exactly like its on-screen subtitles (pages2).
import { readFileSync, writeFileSync } from 'node:fs';
import type { CaptionLine } from '../src/components/Captions';
import { pages2 } from '../src/v2/Subtitles';

const [, , input, output, maxChars = '22'] = process.argv;
const lines = JSON.parse(readFileSync(input, 'utf8')) as CaptionLine[];
const ts = (x: number) => {
  const ms = Math.round(x * 1000);
  const p = (n: number, l = 2) => String(n).padStart(l, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
const pages = lines.flatMap((l) => pages2(l.words, Number(maxChars)));
const srt = pages
  .map((page, i) => {
    const a = page[0][0].s;
    const last = page[page.length - 1];
    const next = pages[i + 1]?.[0][0].s ?? Infinity;
    const b = Math.min(last[last.length - 1].e + 0.1, next - 0.02);
    return `${i + 1}\n${ts(a)} --> ${ts(b)}\n${page.map((r) => r.map((w) => w.w).join(' ')).join('\n')}\n`;
  })
  .join('\n');
writeFileSync(output, srt);
