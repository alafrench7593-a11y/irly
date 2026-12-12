import { cancelRender, continueRender, delayRender } from 'remotion';
import { FACES } from './fonts-data';

const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer;

let loaded = false;
/**
 * Loads the fonts once before the first frame (Manrope and TikTok Sans, both SIL OFL).
 * They are embedded in the bundle: under render load a font fetch could stall a frame.
 */
export const loadFonts = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const handle = delayRender('fonts');
  Promise.all(
    FACES.map(([family, weight, data]) => new FontFace(family, bytes(data), { weight: String(weight) }).load().then((f) => (document.fonts as unknown as { add: (x: FontFace) => void }).add(f))),
  )
    .then(() => continueRender(handle))
    // A broken font stops the render instead of passing with a fallback face.
    .catch((e) => cancelRender(e));
};
