import React from 'react';
import { Composition, Still } from 'remotion';
import { FPS, H, W } from './theme';
import { EP01_FRAMES, Ep01 } from './episodes/Ep01';
import { Thumb01 } from './episodes/Thumb01';
import { EP01V2_FRAMES, Ep01v2 } from './episodes/Ep01v2';
import { EP02V2_FRAMES, Ep02v2 } from './episodes/Ep02v2';
import { EP03V2_FRAMES, Ep03v2 } from './episodes/Ep03v2';
import { EP04V2_FRAMES, Ep04v2 } from './episodes/Ep04v2';
import { EP05V2_FRAMES, Ep05v2 } from './episodes/Ep05v2';

export const Root: React.FC = () => (
  <>
    <Composition id="Ep01-GroupesWhatsApp" component={Ep01} durationInFrames={EP01_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ep01v2-GroupesWhatsApp" component={Ep01v2} durationInFrames={EP01V2_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ep02v2-NouveauADubai" component={Ep02v2} durationInFrames={EP02V2_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ep03v2-IRLYGirl" component={Ep03v2} durationInFrames={EP03V2_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ep04v2-Networking" component={Ep04v2} durationInFrames={EP04V2_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ep05v2-ProposeTonPlan" component={Ep05v2} durationInFrames={EP05V2_FRAMES} fps={FPS} width={W} height={H} />
    <Still id="Thumb01" component={Thumb01} width={W} height={H} />
  </>
);
