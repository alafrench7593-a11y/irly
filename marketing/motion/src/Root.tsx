import React from 'react';
import { Composition, Still } from 'remotion';
import { FPS, H, W } from './theme';
import { EP01_FRAMES, Ep01 } from './episodes/Ep01';
import { Thumb01 } from './episodes/Thumb01';

export const Root: React.FC = () => (
  <>
    <Composition id="Ep01-GroupesWhatsApp" component={Ep01} durationInFrames={EP01_FRAMES} fps={FPS} width={W} height={H} />
    <Still id="Thumb01" component={Thumb01} width={W} height={H} />
  </>
);
