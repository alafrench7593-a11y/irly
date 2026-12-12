import { useEffect, useState } from 'react';
import { cancelRender, continueRender, delayRender } from 'remotion';
import { FACES } from './fonts-data';

const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer;

let ready: Promise<void> | null = null;
/** Loads the embedded fonts once per page (Manrope and TikTok Sans, both SIL OFL). */
const loadFonts = () => {
  ready ??= Promise.all(
    FACES.map(([family, weight, data]) =>
      new FontFace(family, bytes(data), { weight: String(weight) }).load().then((f) => {
        (document.fonts as unknown as { add: (x: FontFace) => void }).add(f);
      }),
    ),
  ).then(() => undefined);
  return ready;
};

/**
 * Holds the frame until the fonts are in. The wait is opened inside the
 * component, so Remotion tracks and clears it in every render tab.
 */
export const useFonts = () => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    loadFonts()
      .then(() => continueRender(handle))
      // A broken font stops the render instead of passing with a fallback face.
      .catch((e) => cancelRender(e));
  }, [handle]);
};
