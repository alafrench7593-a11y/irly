import React from 'react';
import lines from '../../episodes/02-nouveau/voix-lignes.json';
import capsJson from '../../episodes/02-nouveau/sous-titres.json';
import type { CaptionLine } from '../components/Captions';
import { ramp, mix, pop } from '../lib/motion';
import { Photo, Shade } from '../v2/Photo';
import { PhonePro } from '../v2/PhonePro';
import { Capture } from '../v2/Capture';
import { LockClock, Thread } from '../v2/Kit';
import { Episode, sec, timing, type EpisodeSpec } from '../v2/Episode';

const caps = capsJson as CaptionLine[];
const { at, end, word } = timing(lines, caps);

export const EP02V2_FRAMES = end('cta') + sec(1.9);

const LIST = { src: 'app2/activites-long.png', h: 1932 };
const CARD = { running: 437, football: 725, restaurant: 1013 };
const CARD_H = 130;
const DETAIL = { src: 'app2/detail-padel.png', participants: 606, join: { x: 126, y: 803 } };
const JOINED = { src: 'app2/rejoint.png', chat: { x: 141, y: 803 } };

const C = end('id2') + 5;
const D = at('disc') - 4;
const G = at('emo');
const H = at('cta') - 9;
const d1 = at('demo1');
const d2 = at('demo2');
const d3 = at('demo3');
const F = at('obj');
const joinAt = word('obj', 'rejoins');
const joinedAt = joinAt + 16;
const openChat = word('obj', 'chat');
const chatAt = openChat + 8;
const knowAt = word('obj', 'sais') - 4;

const smooth = (x: number) => x * x * (3 - 2 * x);
const listScroll = (f: number) => {
  if (f < d1) return mix(0, CARD.running - 300, smooth(ramp(f, D + 40, d1 - 2, (x) => x)));
  if (f < d2) return CARD.running - 300;
  if (f < d3) return mix(CARD.running - 300, CARD.football - 300, ramp(f, d2 - 4, d2 + 8));
  return mix(CARD.football - 300, CARD.restaurant - 300, ramp(f, d3 - 4, d3 + 8));
};
const ringFor = (f: number) => {
  const [y, a] = f < d2 ? [CARD.running, d1] : f < d3 ? [CARD.football, d2] : [CARD.restaurant, d3];
  return f >= d1 ? { x: 20, y, w: 350, h: CARD_H, t: ramp(f, a + 6, a + 16) } : undefined;
};

const spec: EpisodeSpec = {
  frames: EP02V2_FRAMES,
  caps,
  voice: 'ep02/voix.wav',
  emphasis: { semaines: '1', agent: '1', immobilier: '1', scrolles: '1', irly: '1', francophones: '1', running: '1', foot: '1', resto: '1', seul: '1', amis: '1' },
  intro: [
    {
      // Two weeks in Dubai: the only conversation is with the estate agent.
      from: 0,
      render: (f) => (
        <>
          <Photo name="newcomerGirl" frame={f} from={0} dur={at('id1')} zoom={[1.04, 1.14]} drift={[0, -30]} tone="night" blur={3} />
          <Shade top={0.5} bottom={0.3} />
          <PhonePro width={640} y={1160} rotateY={mix(-14, -4, ramp(f, 0, 30))} rotateX={6} rotateZ={-1.5} scale={0.96 + pop(f, 0, 16, 140) * 0.04}>
            <Thread
              frame={f}
              title="Karim · Agent immobilier"
              subtitle="en ligne"
              messages={[
                { from: 'Karim', text: 'Bienvenue à Dubaï ! Les clés sont à la réception 🔑', at: 4, color: '#F7B267' },
                { from: 'Karim', text: 'Pensez au virement du dépôt de garantie.', at: word('hook', 'seul'), color: '#F7B267' },
                { from: 'Karim', text: 'Bonne installation 🙂', at: word('hook', 'immobilier'), color: '#F7B267' },
              ]}
            />
          </PhonePro>
        </>
      ),
    },
    // Work, flat, gym: three quick cuts.
    { from: word('id1', 'boulot'), render: (f) => <Photo name="skylineGirl" frame={f} from={word('id1', 'boulot')} dur={30} zoom={[1.1, 1.02]} tone="cold" /> },
    { from: word('id1', "l'appart"), render: (f) => <Photo name="burjPortraitGirl" frame={f} from={word('id1', "l'appart")} dur={30} zoom={[1.02, 1.1]} tone="cold" /> },
    { from: word('id1', 'salle'), render: (f) => <Photo name="runGirl" frame={f} from={word('id1', 'salle')} dur={40} zoom={[1.1, 1.02]} tone="cold" /> },
    {
      // Evening: home, scrolling alone.
      from: at('id2') - 2,
      render: (f) => (
        <>
          <Photo name="promenadeGirl" frame={f} from={at('id2') - 2} dur={C - at('id2') + 8} zoom={[1.1, 1.02]} drift={[20, 0]} tone="lonely" />
          <Shade top={0.45} bottom={0.45} />
          <LockClock frame={f} at={at('id2')} day="mardi 9 décembre" time="22:14" />
        </>
      ),
    },
  ],
  C,
  D,
  G,
  H,
  rupture: ['2 SEMAINES.', '0 AMI.'],
  screens: [
    { from: D, render: (f) => <Capture src={LIST.src} h={LIST.h} scroll={listScroll(f)} ring={ringFor(f)} /> },
    { from: F, render: (f) => <Capture src={DETAIL.src} tap={{ ...DETAIL.join, t: ramp(f, joinAt - 2, joinAt + 10, (x) => x) }} /> },
    { from: joinAt + 3, render: () => <Capture src="app2/rejoindre-toast.png" /> },
    { from: joinedAt, render: (f) => <Capture src={JOINED.src} tap={{ ...JOINED.chat, t: ramp(f, openChat - 2, openChat + 8, (x) => x) }} /> },
    { from: chatAt, render: () => <Capture src="app2/chat.png" focus={{ x: 195, y: 300, zoom: 1 }} /> },
    { from: knowAt, render: (f) => <Capture src={DETAIL.src} ring={{ x: 6, y: DETAIL.participants, w: 378, h: 98, t: ramp(f, knowAt + 8, knowAt + 20) }} /> },
  ],
  bgs: [
    { from: D, photo: 'newcomerGirl', blur: 6 },
    { from: d1, photo: 'runMix' },
    { from: d2, photo: 'footballMix' },
    { from: d3, photo: 'dinnerMix' },
    { from: F, photo: 'padelMix', blur: 6 },
  ],
  cards: [
    { at: d1 + 8, src: LIST.src, capH: LIST.h, crop: { y: CARD.running, h: CARD_H }, rotate: -2 },
    { at: d2 + 6, src: LIST.src, capH: LIST.h, crop: { y: CARD.football, h: CARD_H }, rotate: 2 },
    { at: d3 + 6, src: LIST.src, capH: LIST.h, crop: { y: CARD.restaurant, h: CARD_H }, rotate: -2 },
  ],
  bare: [chatAt + 2, knowAt],
  montage: ['girlsOut', 'footballMix', 'dinnerMix', 'beachMix', 'swimMix', 'restaurantGirl', 'yachtGirl'],
  endTitle: ['NOUVEAU À DUBAÏ ?', 'TES PREMIERS PLANS', 'SONT SUR IRLY.'],
  endScreen: 'shots/home.jpg',
  sfx: [
    { at: 4, name: 'message', vol: 0.5 },
    { at: word('hook', 'seul'), name: 'message', vol: 0.5 },
    { at: word('hook', 'immobilier'), name: 'message', vol: 0.45 },
    { at: 0, name: 'ville', vol: 0.3, dur: at('id2') },
    { at: d1 + 2, name: 'mer', vol: 0.25, dur: d2 - d1 },
    { at: d2 + 2, name: 'foule', vol: 0.22, dur: d3 - d2 },
    { at: joinAt, name: 'tap', vol: 0.7 },
    { at: joinAt + 4, name: 'succes', vol: 0.5 },
    { at: openChat, name: 'tap', vol: 0.6 },
    { at: chatAt + 4, name: 'message', vol: 0.45 },
  ],
  subY: (f) => (f >= at('id2') - 2 && f < C ? 1330 : undefined),
};

export const Ep02v2: React.FC = () => <Episode spec={spec} />;
