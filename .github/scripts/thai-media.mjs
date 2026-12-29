/**
 * Thailand photos for the app's photo library: what IRLY Thailand shows
 * instead of the Dubai photos of the same subject (same pipeline as
 * bali-media.mjs). From Pixabay (PIXABAY_API_KEY) and
 * Pexels (PEXELS_API_KEY): free for commercial use, no attribution required;
 * sources are listed anyway in public-photos/THAILAND.md. Files are downloaded
 * and served by IRLY, never hot-linked.
 *
 * For every key of thai-queries.json, searches "Thailand …" and keeps a photo
 * whose tags or page name both Thailand (or a place of Thailand) and the
 * subject. Without one the key has no Thai photo and the app keeps its
 * other rules.
 * Choices are frozen in thai-picks.json; ids listed in thai-exclude.json
 * (after looking at the contact sheets) are never used.
 *
 * Writes public-photos/thai_<key>-1200.jpg and -480.jpg (16:10),
 * src/data/thaiKeys.ts (keys with a Thai photo), public-photos/THAILAND.md
 * (sources) and contact sheets public-photos/_thai-*.png.
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const PIXABAY = process.env.PIXABAY_API_KEY;
const PEXELS = process.env.PEXELS_API_KEY;
if (!PIXABAY && !PEXELS) {
  console.error('Add PIXABAY_API_KEY (or PEXELS_API_KEY) in Settings → Secrets and variables → Actions.');
  process.exit(1);
}

const dir = '.github/scripts';
const read = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const queries = read(`${dir}/thai-queries.json`, {});
const picks = read(`${dir}/thai-picks.json`, {});
const exclude = read(`${dir}/thai-exclude.json`, {});
delete queries._note;
delete exclude._note;

const PLACE = /\bthai(land)?\b|bangkok|phuket|pattaya|chiang ?mai|chiang ?rai|samui|hua ?hin|phangan|krabi|koh ?tao|ao ?nang|railay|phi ?phi|patong|karon|kata beach|lanta|similan|ayutthaya|sukhothai|kanchanaburi|khao ?sok|phang ?nga|\bpai\b/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getJson(url, headers = {}) {
  for (let i = 0; i < 4; i++) {
    const r = await fetch(url, { headers, signal: AbortSignal.timeout(30000) }).catch(() => null);
    if (!r || r.status === 429 || r.status >= 500) {
      await sleep(20000 * (i + 1));
      continue;
    }
    if (!r.ok) throw new Error(`${r.status} ${url.replace(/key=[^&]+/, 'key=…')}`);
    return r.json();
  }
  throw new Error('rate limited');
}

/** One shape for both banks: { id, tags (what the photo shows), text (tags + page address), page, img, by, byUrl } */
async function pixabay(q) {
  const j = await getJson(`https://pixabay.com/api/?key=${PIXABAY}&q=${encodeURIComponent(q)}&image_type=photo&orientation=horizontal&safesearch=true&min_width=1200&per_page=80`);
  return (j.hits ?? []).map((h) => ({ id: `pixabay-${h.id}`, tags: h.tags, text: `${h.tags} ${h.pageURL.replace(/[-/]/g, ' ')}`, page: h.pageURL, img: h.largeImageURL, by: h.user, byUrl: `https://pixabay.com/users/${h.user}-${h.user_id}/` }));
}
async function pexels(q) {
  const j = await getJson(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=60&orientation=landscape`, { Authorization: PEXELS });
  return (j.photos ?? []).map((p) => {
    const words = `${p.alt ?? ''} ${decodeURIComponent(p.url ?? '').replace(/[-/]/g, ' ')}`;
    return { id: `pexels-${p.id}`, tags: words, text: words, page: p.url, img: p.src?.large2x ?? p.src?.original, by: p.photographer, byUrl: p.photographer_url };
  });
}
const SOURCES = [PIXABAY && pixabay, PEXELS && pexels].filter(Boolean);

const escape = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Whole words only; a list of lists needs one word of each list. */
const subjectTest = (words) => {
  const groups = (Array.isArray(words[0]) ? words : [words]).map((g) => new RegExp(`\\b(${g.map(escape).join('|')})\\b`, 'i'));
  return (tags) => groups.every((re) => re.test(tags));
};

fs.mkdirSync('public-photos', { recursive: true });
const file = (key, w) => `public-photos/thai_${key}-${w}.jpg`;
function save(key, src) {
  for (const [w, h] of [[1200, 750], [480, 300]]) {
    execFileSync('convert', [`${src}[0]`, '-auto-orient', '-resize', `${w}x${h}^`, '-gravity', 'center', '-extent', `${w}x${h}`, '-strip', '-quality', '76', file(key, w)]);
  }
}
async function download(url, to) {
  const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(90000) });
  if (!r.ok) throw new Error(`${r.status} download`);
  fs.writeFileSync(to, Buffer.from(await r.arrayBuffer()));
}

const used = new Set(Object.values(picks).map((p) => p.id));
const rejected = new Set(Object.values(exclude).flat());
const report = { picked: [], kept: [], none: [] };

for (const [key, [query, words]] of Object.entries(queries)) {
  const banned = new Set([...(exclude[key] ?? []), ...rejected]);
  const old = picks[key];
  if (old && !banned.has(old.id) && fs.existsSync(file(key, 1200))) {
    report.kept.push(key);
    continue;
  }
  if (old) used.delete(old.id);
  delete picks[key];
  for (const w of [1200, 480]) if (fs.existsSync(file(key, w))) fs.rmSync(file(key, w));
  const fits = subjectTest(words);
  let found;
  for (const source of SOURCES) {
    try {
      found = (await source(query)).find((c) => c.img && !banned.has(c.id) && !used.has(c.id) && PLACE.test(c.text) && fits(c.tags));
    } catch (e) {
      console.log(key, e.message);
    }
    if (found) break;
    await sleep(500);
  }
  if (!found) {
    report.none.push(key);
    continue;
  }
  const tmp = `/tmp/thai-${key}.jpg`;
  try {
    await download(found.img, tmp);
  } catch (e) {
    console.log(key, 'download failed', e.message);
    report.none.push(key);
    continue;
  }
  save(key, tmp);
  picks[key] = { id: found.id, tags: found.tags.slice(0, 160), page: found.page, by: found.by, byUrl: found.byUrl };
  used.add(found.id);
  report.picked.push(key);
  await sleep(700);
}

fs.writeFileSync(`${dir}/thai-picks.json`, JSON.stringify(picks, null, 1) + '\n');
const keys = Object.keys(picks).sort();
fs.writeFileSync(
  'src/data/thaiKeys.ts',
  `// Generated by .github/scripts/thai-media.mjs: photo keys with a Thai photo\n// (Pixabay or Pexels, served from the photo library as thai_<key>). Do not edit by hand.\nexport const THAI_KEYS: readonly string[] = ${JSON.stringify(keys)};\n`,
);

const credits = ['# Thailand photos', '', 'From Pixabay (https://pixabay.com/service/license-summary/) and Pexels (https://www.pexels.com/license/): free for commercial use, no attribution required. Credited with thanks.', ''];
for (const [k, p] of Object.entries(picks).sort()) credits.push(`- **${k}**: by [${p.by}](${p.byUrl}), ${p.page}`);
fs.writeFileSync('public-photos/THAILAND.md', credits.join('\n') + '\n');

for (const f of fs.readdirSync('public-photos').filter((f) => f.startsWith('_thai-'))) fs.rmSync(`public-photos/${f}`);
for (let i = 0; i < keys.length; i += 30) {
  const args = [];
  for (const k of keys.slice(i, i + 30)) if (fs.existsSync(file(k, 480))) args.push('-label', `${k} ${picks[k].id}`, file(k, 480));
  if (args.length) execFileSync('montage', [...args, '-tile', '5x', '-geometry', '320x200+6+6', '-pointsize', '15', '-background', '#111', '-fill', '#fff', `public-photos/_thai-${i / 30 + 1}.png`]);
}

console.log(`picked ${report.picked.length}: ${report.picked.join(' ')}`);
console.log(`kept ${report.kept.length}`);
console.log(`no Thai match ${report.none.length}: ${report.none.join(' ')}`);
