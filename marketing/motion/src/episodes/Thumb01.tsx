import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, FONT_CAPTION } from '../theme';
import { useFonts } from '../lib/fonts';
import { Backdrop, Finish } from '../components/Backdrop';
import { Phone3D } from '../components/Phone3D';
import { GroupThread } from '../components/Messages';


/**
 * Cover image. Text stays in the middle 1080 × 1350 band so the Instagram
 * grid crop (4:5) and the TikTok profile grid both keep it whole.
 */
export const Thumb01: React.FC = () => {
  useFonts();
  return (
  <AbsoluteFill style={{ background: C.night }}>
    <Backdrop m={0.1} frame={0} light={{ x: 50, y: 60 }} />
    <Phone3D width={600} y={1240} rotateY={-14} rotateX={10} rotateZ={-4} finish="black">
      <GroupThread
        frame={999}
        title="Brunch Club"
        subtitle="Karim, Léa, Tom, Inès, Sam, Nadia, Max…"
        messages={[
          { from: 'Karim', text: 'On se fait un truc ce week-end ? 🙌', at: 0, color: '#f4a261' },
          { from: 'Léa', text: 'Grave 🔥', at: 0, color: '#e76f51' },
          { from: 'Tom', text: 'Chaud !', at: 0, color: '#2a9d8f' },
          { from: 'Inès', text: 'Grave, dispo samedi', at: 0, color: '#e9c46a' },
          { from: 'Nadia', text: 'Grave !!', at: 0, color: '#cdb4db' },
        ]}
        seen={{ at: 0, text: 'Vu par 23' }}
        fade={0.35}
      />
    </Phone3D>
    <AbsoluteFill style={{ alignItems: 'center', paddingTop: 330, fontFamily: FONT_CAPTION, textAlign: 'center' }}>
      <div style={{ fontSize: 150, fontWeight: 800, color: '#fff', letterSpacing: -5, lineHeight: 0.95, textShadow: '0 10px 40px rgba(0,0,0,.6)' }}>
        12 groupes.
        <br />
        <span style={{ color: C.green }}>0 plan.</span>
      </div>
    </AbsoluteFill>
    <Finish m={0.1} frame={3} />
  </AbsoluteFill>
  );
};
