import React from 'react';
import { Composition, Still } from 'remotion';
import { FPS, H, W } from './theme';
import { EP01_FRAMES, Ep01 } from './episodes/Ep01';
import { Thumb01 } from './episodes/Thumb01';
import { EP01V2_FRAMES, Ep01v2 } from './episodes/Ep01v2';
import { EP02V2_FRAMES, Ep02v2 } from './episodes/Ep02v2';

export const Root: React.FC = () => (
  <>
    <Composition id="Ep01-GroupesWhatsApp" component={Ep01} durationInFrames={EP01_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ep01v2-GroupesWhatsApp" component={Ep01v2} durationInFrames={EP01V2_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ep02v2-NouveauADubai" component={Ep02v2} durationInFrames={EP02V2_FRAMES} fps={FPS} width={W} height={H} />
    <Still id="Thumb01" component={Thumb01} width={W} height={H} />
  </>
);
