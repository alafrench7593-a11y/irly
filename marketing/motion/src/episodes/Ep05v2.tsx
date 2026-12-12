import React from 'react';
import lines from '../../episodes/05-propose/voix-lignes.json';
import capsJson from '../../episodes/05-propose/sous-titres.json';
import type { CaptionLine } from '../components/Captions';
import { ramp, mix, pop } from '../lib/motion';
import { Photo, Shade } from '../v2/Photo';
import { PhonePro } from '../v2/PhonePro';
import { Capture } from '../v2/Capture';
import { Thread } from '../v2/Kit';
import { Episode, sec, timing, type EpisodeSpec } from '../v2/Episode';

const caps = capsJson as CaptionLine[];
const { at, end, word } = timing(lines, caps);

export const EP05V2_FRAMES = end('cta') + sec(1.9);

const C = end('id2') + 5;
const D = at('disc') - 4;
const G = at('emo');
const H = at('cta') - 9;
const proposeAt = word('disc', 'proposes');
const quoiAt = word('demo1', 'quoi');
const ouAt = word('demo1', 'où');
const combienAt = word('demo1', 'combien');
const onlineAt = at('demo2');
const voientAt = word('obj', 'voient');
const joinAt = word('obj', 'rejoignent') - 6;
const tap = (f: number, a: number) => ramp(f, a - 2, a + 10, (x) => x);

const spec: EpisodeSpec = {
  frames: EP05V2_FRAMES,
  caps,
  voice: 'ep05/voix.wav',
  emphasis: { personne: '1', jamais: '1', lance: '1', irly: '1', quatre: '1', quoi: '1', où: '1', quand: '1', combien: '1', ligne: '1', rejoignent: '1', bande: '1' },
  intro: [
    {
      // The group where everyone waits for someone else.
      from: 0,
      render: (f) => (
        <>
          <Photo name="beachMix" frame={f} from={0} dur={at('id2')} zoom={[1.04, 1.14]} drift={[0, -30]} tone="night" blur={4} />
          <Shade top={0.5} bottom={0.3} />
          <PhonePro width={640} y={1160} rotateY={mix(-14, -4, ramp(f, 0, 30))} rotateX={6} rotateZ={-1.5} scale={0.96 + pop(f, 0, 16, 140) * 0.04}>
            <Thread
              frame={f}
              title="Sorties Dubaï 🇫🇷"
              subtitle="Julie, Karim, Léa, Tom et 84 autres"
              messages={[
                { from: 'Julie', text: 'Quelqu’un organise un truc samedi ?', at: 4, color: '#FF8FB1' },
                { from: 'Karim', text: 'Chaud si quelqu’un organise', at: word('hook', "n'organise"), color: '#F7B267' },
                { from: 'Léa', text: 'Pareil 🙋‍♀️', at: at('id1'), color: '#C3A6FF' },
                { from: 'Tom', text: 'Moi aussi, dites-moi', at: word('id1', 'quelqu'), color: '#53BDEB' },
              ]}
              typing={{ from: word('id1', 'lance'), to: at('id2') }}
            />
          </PhonePro>
        </>
      ),
    },
    {
      from: at('id2') - 2,
      render: (f) => (
        <>
          <Photo name="dinnerView" frame={f} from={at('id2') - 2} dur={C - at('id2') + 8} zoom={[1.1, 1.02]} drift={[20, 0]} tone="lonely" />
          <Shade top={0.45} bottom={0.4} />
        </>
      ),
    },
  ],
  C,
  D,
  G,
  H,
  rupture: ['ET SI C’ÉTAIT', 'TOI ?'],
  // The real creation flow, four steps (app3, example activity « Beach volley entre francophones »).
  screens: [
    { from: D, render: () => <Capture src="app3/accueil.png" /> },
    { from: proposeAt, render: (f) => <Capture src="app3/creer-1.png" tap={{ x: 195, y: 224, t: tap(f, quoiAt + 6) }} /> },
    { from: quoiAt + 14, render: (f) => <Capture src="app3/creer-2.png" tap={{ x: 160, y: 709, t: tap(f, ouAt - 8) }} /> },
    { from: ouAt - 2, render: (f) => <Capture src="app3/creer-3.png" tap={{ x: 160, y: 709, t: tap(f, combienAt - 8) }} /> },
    { from: combienAt - 2, render: (f) => <Capture src="app3/creer-4.png" tap={{ x: 174, y: 317, t: tap(f, combienAt + 8) }} /> },
    { from: onlineAt - 14, render: (f) => <Capture src="app3/creer-4b.png" tap={{ x: 160, y: 709, t: tap(f, onlineAt - 4) }} /> },
    { from: onlineAt + 6, render: () => <Capture src="app3/creer-ok.png" /> },
    { from: voientAt - 4, render: (f) => <Capture src="app2/activites.png" focus={{ x: 195, y: 420, zoom: mix(1, 1.06, ramp(f, voientAt, joinAt)) }} /> },
    { from: joinAt, render: (f) => <Capture src="app3/creer-detail.png" ring={{ x: 6, y: 606, w: 378, h: 98, t: ramp(f, joinAt + 8, joinAt + 20) }} /> },
  ],
  bgs: [
    { from: D, photo: 'beachMix', blur: 6 },
    { from: quoiAt, photo: 'kiteBeach', blur: 4 },
    { from: onlineAt, photo: 'beachMix' },
    { from: voientAt, photo: 'swimMix', blur: 6 },
  ],
  montage: ['beachMix', 'padelMix', 'footballMix', 'buggyMix', 'swimMix', 'dinnerMix', 'girlsOut'],
  endTitle: ['TON PREMIER PLAN', 'COMMENCE', 'SUR IRLY.'],
  endScreen: 'app3/accueil.png',
  sfx: [
    { at: 4, name: 'message', vol: 0.5 },
    { at: word('hook', "n'organise"), name: 'message', vol: 0.5 },
    { at: at('id1'), name: 'message', vol: 0.45 },
    { at: word('id1', 'quelqu'), name: 'message', vol: 0.45 },
    { at: 0, name: 'ville', vol: 0.3, dur: at('id2') },
    { at: quoiAt + 6, name: 'tap', vol: 0.6 },
    { at: ouAt - 8, name: 'tap', vol: 0.6 },
    { at: combienAt - 8, name: 'tap', vol: 0.6 },
    { at: combienAt + 8, name: 'tap', vol: 0.5 },
    { at: onlineAt - 4, name: 'tap', vol: 0.7 },
    { at: onlineAt + 4, name: 'succes', vol: 0.55 },
    { at: onlineAt, name: 'mer', vol: 0.25, dur: G - onlineAt },
  ],
  subY: (f) => (f >= at('id2') - 2 && f < C ? 1330 : undefined),
};

export const Ep05v2: React.FC = () => <Episode spec={spec} />;
