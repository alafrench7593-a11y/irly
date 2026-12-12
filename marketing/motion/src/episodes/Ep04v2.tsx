import React from 'react';
import lines from '../../episodes/04-network/voix-lignes.json';
import capsJson from '../../episodes/04-network/sous-titres.json';
import type { CaptionLine } from '../components/Captions';
import { ramp, mix, pop } from '../lib/motion';
import { Photo, Shade } from '../v2/Photo';
import { PhonePro } from '../v2/PhonePro';
import { Capture } from '../v2/Capture';
import { Thread } from '../v2/Kit';
import { Episode, sec, timing, type EpisodeSpec } from '../v2/Episode';

const caps = capsJson as CaptionLine[];
const { at, end, word } = timing(lines, caps);

export const EP04V2_FRAMES = end('cta') + sec(1.9);

// IRLY Network with example profiles (app2 list, app3 profile, request and café).
const LIST = { src: 'app2/network-long.png', h: 3762 };
const PRO = { camille: 920, nadia: 1538, julien: 1832 };
const PRO_H = { camille: 312, nadia: 280, julien: 280 };

const C = end('id2') + 5;
const D = at('disc') - 4;
const G = at('emo');
const H = at('cta') - 9;
const fondAt = word('demo1', 'fondateurs');
const freeAt = word('demo1', 'freelances');
const invAt = word('demo1', 'investisseurs');
const seeAt = at('demo2');
const F = at('obj');
const askAt = word('obj', 'demande');
const cafeAt = word('obj', 'café') - 4;

const scroll = (f: number) => {
  if (f < freeAt) return mix(260, PRO.camille - 200, ramp(f, fondAt - 8, fondAt + 6));
  if (f < invAt) return mix(PRO.camille - 200, PRO.nadia - 200, ramp(f, freeAt - 4, freeAt + 8));
  return mix(PRO.nadia - 200, PRO.julien - 200, ramp(f, invAt - 4, invAt + 8));
};

const spec: EpisodeSpec = {
  frames: EP04V2_FRAMES,
  caps,
  voice: 'ep04/voix.wav',
  emphasis: { business: '1', qui: '1', réponse: '1', personne: '1', network: '1', pros: '1', fondateurs: '1', freelances: '1', investisseurs: '1', demande: '1', café: '1', rencontre: '1' },
  intro: [
    {
      from: 0,
      render: (f) => (
        <>
          <Photo name="networkingGirl" frame={f} from={0} dur={at('id1')} zoom={[1.02, 1.14]} drift={[0, -30]} tone="cold" />
          <Shade top={0.45} bottom={0.3} />
        </>
      ),
    },
    {
      // Messages sent to people met nowhere: seen, no answer.
      from: at('id1') - 4,
      render: (f) => (
        <>
          <Photo name="skylineGirl" frame={f} from={at('id1') - 4} dur={at('id2') - at('id1') + 10} zoom={[1.04, 1.12]} tone="night" blur={6} />
          <Shade top={0.5} bottom={0.3} />
          <PhonePro width={640} y={1160} rotateY={mix(-14, -4, ramp(f, at('id1'), at('id1') + 30))} rotateX={6} rotateZ={-1.5} scale={0.96 + pop(f, at('id1') - 4, 16, 140) * 0.04}>
            <Thread
              frame={f}
              title="Marc D. · Investisseur"
              subtitle="vu il y a 3 jours"
              messages={[
                { from: 'Moi', text: 'Bonjour Marc, je viens de m’installer à Dubaï, ravi d’échanger 🙂', at: at('id1'), me: true },
                { from: 'Moi', text: 'Je me permets de vous relancer.', at: word('id1', 'sans'), me: true },
                { from: 'Moi', text: 'Un café cette semaine ?', at: word('id1', 'réponse') + 4, me: true },
              ]}
            />
          </PhonePro>
        </>
      ),
    },
    {
      from: at('id2') - 2,
      render: (f) => (
        <>
          <Photo name="nightDinner" frame={f} from={at('id2') - 2} dur={C - at('id2') + 8} zoom={[1.1, 1.02]} drift={[20, 0]} tone="lonely" />
          <Shade top={0.45} bottom={0.4} />
        </>
      ),
    },
  ],
  C,
  D,
  G,
  H,
  rupture: ['500 CONTACTS.', '0 RENCONTRE.'],
  screens: [
    { from: D, render: (f) => <Capture src="app3/network.png" focus={{ x: 195, y: 420, zoom: mix(1, 1.06, ramp(f, D + 20, fondAt)) }} /> },
    { from: fondAt - 8, render: (f) => <Capture src={LIST.src} h={LIST.h} scroll={scroll(f)} /> },
    { from: seeAt - 2, render: (f) => <Capture src="app3/pro-profil.png" ring={{ x: 14, y: 484, w: 362, h: 216, t: ramp(f, word('demo2', 'cherchent') - 4, word('demo2', 'cherchent') + 8) }} /> },
    { from: F, render: (f) => <Capture src="app3/pro-profil.png" tap={{ x: 195, y: 793, t: ramp(f, askAt - 2, askAt + 10, (x) => x) }} /> },
    { from: askAt + 6, render: () => <Capture src="app3/pro-demande.png" /> },
    { from: cafeAt, render: (f) => <Capture src="app3/cafe-detail.png" ring={{ x: 6, y: 606, w: 378, h: 98, t: ramp(f, cafeAt + 14, cafeAt + 26) }} /> },
  ],
  bgs: [
    { from: D, photo: 'networkingGirl', blur: 6 },
    { from: fondAt, photo: 'dinnerView' },
    { from: seeAt, photo: 'skylineGirl', blur: 6 },
    { from: F, photo: 'networkingGirl', blur: 6 },
    { from: cafeAt, photo: 'brunchGirl' },
  ],
  cards: [
    { at: fondAt + 4, src: LIST.src, capH: LIST.h, crop: { y: PRO.camille, h: PRO_H.camille }, rotate: -2, width: 720 },
    { at: freeAt + 4, src: LIST.src, capH: LIST.h, crop: { y: PRO.nadia, h: PRO_H.nadia }, rotate: 2, width: 720 },
    { at: invAt + 4, src: LIST.src, capH: LIST.h, crop: { y: PRO.julien, h: PRO_H.julien }, rotate: -2, width: 720 },
  ],
  montage: ['networkingGirl', 'dinnerView', 'yachtGirl', 'nightDinner', 'skylineGirl', 'restaurantGirl', 'marinaYachtGirl'],
  endTitle: ['TON RÉSEAU À DUBAÏ', 'COMMENCE', 'SUR IRLY.'],
  endScreen: 'app3/network.png',
  sfx: [
    { at: 0, name: 'ville', vol: 0.3, dur: at('id2') },
    { at: at('id1'), name: 'message', vol: 0.45 },
    { at: word('id1', 'sans'), name: 'message', vol: 0.45 },
    { at: word('id1', 'réponse') + 4, name: 'message', vol: 0.4 },
    { at: at('id2'), name: 'foule', vol: 0.3, dur: C - at('id2') },
    { at: askAt, name: 'tap', vol: 0.7 },
    { at: askAt + 6, name: 'succes', vol: 0.5 },
    { at: cafeAt, name: 'foule', vol: 0.18, dur: G - cafeAt },
  ],
};

export const Ep04v2: React.FC = () => <Episode spec={spec} />;
