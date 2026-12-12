import { cancelRender, continueRender, delayRender, staticFile } from 'remotion';

const faces: [string, number, string][] = [
  ['Manrope', 500, 'fonts/Manrope_500Medium.ttf'],
  ['Manrope', 600, 'fonts/Manrope_600SemiBold.ttf'],
  ['Manrope', 700, 'fonts/Manrope_700Bold.ttf'],
  ['Manrope', 800, 'fonts/Manrope_800ExtraBold.ttf'],
  ['TikTok Sans', 700, 'fonts/tiktok-sans-latin-700-normal.woff2'],
  ['TikTok Sans', 800, 'fonts/tiktok-sans-latin-800-normal.woff2'],
  ['TikTok Sans Ext', 700, 'fonts/tiktok-sans-latin-ext-700-normal.woff2'],
  ['TikTok Sans Ext', 800, 'fonts/tiktok-sans-latin-ext-800-normal.woff2'],
];

/** One font, retried: under render load a fetch can stall without failing. */
const loadFace = async (family: string, weight: number, file: string) => {
  for (let attempt = 1; ; attempt++) {
    try {
      const face = new FontFace(family, `url(${staticFile(file)}?a=${attempt})`, { weight: String(weight) });
      const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error(`font timeout: ${file}`)), 15000));
      return await Promise.race([face.load(), timeout]);
    } catch (e) {
      if (attempt >= 5) throw e;
    }
  }
};

let loaded = false;
/** Loads the fonts once before the first frame (Manrope and TikTok Sans, both SIL OFL). */
export const loadFonts = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const handle = delayRender('fonts');
  Promise.all(
    faces.map(([family, weight, file]) => loadFace(family, weight, file).then((f) => (document.fonts as unknown as { add: (x: FontFace) => void }).add(f))),
  )
    .then(() => continueRender(handle))
    // A missing font stops the render instead of passing with a fallback face.
    .catch((e) => cancelRender(e));
};
