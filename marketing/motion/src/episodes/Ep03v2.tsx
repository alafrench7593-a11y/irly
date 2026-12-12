import React from 'react';
import lines from '../../episodes/03-girl/voix-lignes.json';
import capsJson from '../../episodes/03-girl/sous-titres.json';
import type { CaptionLine } from '../components/Captions';
import { ramp, mix } from '../lib/motion';
import { Photo, Shade } from '../v2/Photo';
import { Capture } from '../v2/Capture';
import { NotifFlood, type Notif } from '../v2/Kit';
import { Episode, sec, timing, type EpisodeSpec } from '../v2/Episode';

const caps = capsJson as CaptionLine[];
const { at, end, word } = timing(lines, caps);

export const EP03V2_FRAMES = end('cta') + sec(1.9);

// IRLY Girl, women-only activities (app3: Sara's account, example data).
const LIST = { src: 'app3/girl-activites-long.png', h: 1492 };
const CARD = { pilates: 436, beach: 580, brunch: 724 };
const CARD_H = 132;
const DETAIL = { src: 'app3/girl-detail.png', participants: 606, join: { x: 126, y: 803 } };

const C = end('id2') + 5;
const D = at('disc') - 4;
const G = at('emo');
const H = at('cta') - 9;
const girlAt = word('disc', 'girl');
const d1 = at('demo1');
const d2 = at('demo2');
const d3 = at('demo3');
const F = at('obj');
const joinAt = word('obj', 'rejoins');
const chatAt = word('obj', 'connaissance') - 4;

const scroll = (f: number) => {
  if (f < d2) return mix(0, CARD.beach - 300, ramp(f, d1 - 6, d1 + 8));
  if (f < d3) return mix(CARD.beach - 300, CARD.brunch - 300, ramp(f, d2 - 4, d2 + 8));
  return mix(CARD.brunch - 300, CARD.pilates - 300, ramp(f, d3 - 4, d3 + 8));
};
const ring = (f: number) => {
  const [y, a] = f < d2 ? [CARD.beach, d1] : f < d3 ? [CARD.brunch, d2] : [CARD.pilates, d3];
  return { x: 16, y, w: 358, h: CARD_H, t: ramp(f, a + 6, a + 16) };
};

// Messages anyone gets in big mixed groups (illustration, no app shown).
const DMS: Notif[] = [
  ['Inconnu', 'Coucou toi 😏'],
  ['Sorties Dubaï (412 membres)', 'Marc : Que des filles ce soir svp 😉'],
  ['Inconnu', 'T’es seule ce soir ?'],
  ['Inconnu', 'Pourquoi tu réponds pas ?'],
  ['Expats Marina (288 membres)', 'Alex : Qui vient au rooftop ? 😏'],
].map(([group, body], i) => ({ group, body, at: at('id1') + [0, 10, 22, 34, 46][i] }));

const spec: EpisodeSpec = {
  frames: EP03V2_FRAMES,
  caps,
  voice: 'ep03/voix.wav',
  emphasis: { "n'importe": '1', mixtes: '1', bizarres: '1', seule: '1', girl: '1', filles: '1', beach: '1', brunch: '1', pilates: '1', chat: '1', copines: '1' },
  intro: [
    {
      from: 0,
      render: (f) => (
        <>
          <Photo name="nightDinner" frame={f} from={0} dur={at('id1')} zoom={[1.02, 1.14]} drift={[0, -30]} tone="night" />
          <Shade top={0.45} bottom={0.3} />
        </>
      ),
    },
    {
      from: at('id1') - 4,
      render: (f) => (
        <>
          <Photo name="skylineGirl" frame={f} from={at('id1') - 4} dur={at('id2') - at('id1') + 10} zoom={[1.06, 1.14]} tone="night" blur={8} />
          <Shade top={0.55} bottom={0.3} />
          <NotifFlood frame={f} items={DMS} top={560} out={ramp(f, at('id2') - 4, at('id2') + 4)} />
        </>
      ),
    },
    {
      from: at('id2') - 2,
      render: (f) => (
        <>
          <Photo name="waterfrontGirl" frame={f} from={at('id2') - 2} dur={C - at('id2') + 8} zoom={[1.1, 1.02]} drift={[20, 0]} tone="night" />
          <Shade top={0.4} bottom={0.2} />
        </>
      ),
    },
  ],
  C,
  D,
  G,
  H,
  rupture: ['ENTRE FILLES.', 'EN CONFIANCE.'],
  screens: [
    { from: D, render: () => <Capture src="app3/accueil.png" /> },
    { from: girlAt, render: (f) => <Capture src="app3/girl-home.png" focus={{ x: 195, y: 420, zoom: mix(1, 1.08, ramp(f, girlAt, d1)) }} /> },
    { from: d1 - 6, render: (f) => <Capture src={LIST.src} h={LIST.h} scroll={scroll(f)} ring={ring(f)} /> },
    { from: F, render: (f) => <Capture src={DETAIL.src} ring={{ x: 6, y: DETAIL.participants, w: 378, h: 98, t: ramp(f, F + 8, F + 20) }} tap={{ ...DETAIL.join, t: ramp(f, joinAt - 2, joinAt + 10, (x) => x) }} /> },
    { from: chatAt, render: (f) => <Capture src="shots/girl-group.jpg" focus={{ x: 195, y: 360, zoom: mix(1, 1.1, ramp(f, chatAt, chatAt + 30)) }} /> },
  ],
  bgs: [
    { from: D, photo: 'girlsOut', blur: 6 },
    { from: d1, photo: 'beachClubGirl' },
    { from: d2, photo: 'brunchGirl' },
    { from: d3, photo: 'runGirl' },
    { from: F, photo: 'girlsOut', blur: 6 },
  ],
  cards: [
    { at: d1 + 8, src: LIST.src, capH: LIST.h, crop: { y: CARD.beach, h: CARD_H }, rotate: -2 },
    { at: d2 + 6, src: LIST.src, capH: LIST.h, crop: { y: CARD.brunch, h: CARD_H }, rotate: 2 },
    { at: d3 + 6, src: LIST.src, capH: LIST.h, crop: { y: CARD.pilates, h: CARD_H }, rotate: -2 },
  ],
  montage: ['beachClubGirl', 'brunchGirl', 'yachtGirl', 'girlsOut', 'desertSunsetGirl', 'marinaYachtGirl', 'restaurantGirl'],
  endTitle: ['TES SORTIES', 'ENTRE FILLES', 'SONT SUR IRLY GIRL.'],
  endScreen: 'app3/girl-home.png',
  sfx: [
    { at: 0, name: 'ville', vol: 0.3, dur: at('id2') },
    ...DMS.map((n, i) => ({ at: n.at, name: 'notif', vol: 0.4 - i * 0.02 })),
    { at: d1 + 2, name: 'mer', vol: 0.28, dur: d2 - d1 },
    { at: d2 + 2, name: 'foule', vol: 0.2, dur: d3 - d2 },
    { at: joinAt, name: 'tap', vol: 0.7 },
    { at: joinAt + 4, name: 'succes', vol: 0.5 },
    { at: chatAt + 4, name: 'message', vol: 0.45 },
  ],
  subY: (f) => (f >= at('id1') - 4 && f < at('id2') - 2 ? 330 : undefined),
};

export const Ep03v2: React.FC = () => <Episode spec={spec} />;
