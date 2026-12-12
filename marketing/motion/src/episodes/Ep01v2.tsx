import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import lines from '../../episodes/01-v2/voix-lignes.json';
import caps from '../../episodes/01-v2/sous-titres.json';
import { C, FONT, FPS } from '../theme';
import { mix, pop, ramp } from '../lib/motion';
import { useFonts } from '../lib/fonts';
import type { CaptionLine } from '../components/Captions';
import { Photo, Shade } from '../v2/Photo';
import { PhonePro } from '../v2/PhonePro';
import { Capture } from '../v2/Capture';
import { Subtitles } from '../v2/Subtitles';
import { AppStoreBadge, CaptureCard, DemoTag, LockClock, Logo, NotifFlood, Thread, Title, type Notif } from '../v2/Kit';

type Id = (typeof lines)[number]['id'];
const L = Object.fromEntries(lines.map((l) => [l.id, l])) as Record<Id, (typeof lines)[number]>;
const at = (id: Id) => Math.round(L[id].start * FPS);
const sec = (x: number) => Math.round(x * FPS);
/** Frame at which a word of a line is spoken. */
const word = (id: Id, w: string) => {
  const line = (caps as CaptionLine[]).find((c) => c.id === id)!;
  const hit = line.words.find((x) => x.w.toLowerCase().replace(/[^a-zà-ÿ0-9']/g, '').startsWith(w));
  return Math.round((hit ?? line.words[0]).s * FPS);
};

export const EP01V2_FRAMES = sec(41);

// Real captures of the app with example data (public/app2: demo mode; public/shots: the app's own demo screens).
const LIST = { src: 'app2/activites-long.png', h: 1932 };
// Cards of the list, top and height in points.
const CARD = { running: 437, padel: 581, football: 725, cafe: 869, restaurant: 1013, velo: 1157, networking: 1301, loup: 1453, safari: 1597 };
const CARD_H = 130;
const DETAIL = { src: 'app2/detail-padel.png', h: 844, participants: 606, join: { x: 126, y: 803 } };
const TOAST = 'app2/rejoindre-toast.png';
const JOINED = { src: 'app2/rejoint.png', chat: { x: 141, y: 803 } };
const NETWORK = { src: 'app2/network-long.png', h: 3762 };
const CHAT = 'app2/chat.png';
const CREATE = 'app2/creer.png';
const CREATE_BTN = { x: 325, y: 1845 };

const EMPHASIS: Record<string, string> = {
  douze: '#FF6B5E',
  soir: C.sunset,
  chaud: C.sunset,
  personne: '#FF6B5E',
  samedi: C.sunset,
  irly: C.green,
  francophones: C.green,
  padel: C.green,
  café: C.green,
  filles: '#FF8FB1',
  rejoindre: C.green,
  proposer: C.green,
  franchement: C.sunset,
  kilomètres: C.sunset,
};

const NOTIFS: Notif[] = [
  ['Français à Dubaï', 'Julie : On fait un truc ce week-end ?'],
  ['Padel Dubai FR', 'Karim : Qui est chaud samedi ?'],
  ['Brunch Club', 'Léa : Grave ! 🙌'],
  ['Expats JLT', 'Tom : On se tient au courant'],
  ['Les Françaises de Dubaï', 'Inès : Quelqu’un connaît un bon resto ?'],
  ['Afterwork DIFC', 'Hugo : Ce soir ou demain ?'],
  ['Marina Runners', 'Sam : Chaud mais je confirme plus tard'],
  ['Foot du mardi', 'Yanis : +12 messages'],
  ['Business FR Dubai', 'Camille : On cale une date ?'],
  ['Plage & Chill', 'Nadia : Grave, dispo samedi'],
  ['Coloc Marina', 'Julien : Qui sort ce soir ?'],
  ['Sorties Dubaï', 'Sara : On se dit ça plus tard 😅'],
].map(([group, body], i) => ({ group, body, at: [0, 9, 17, 24, 30, 36, 41, 46, 50, 54, 58, 62][i] }));

/** 1 while the voice speaks (with soft edges), 0 between phrases: the music steps back under the words. */
const voiceOn = (fr: number) =>
  Math.max(0, ...(caps as CaptionLine[]).map((l) => Math.min(ramp(fr, sec(l.start) - 8, sec(l.start) - 2), 1 - ramp(fr, sec(l.end) + 2, sec(l.end) + 10))));

const MONTAGE = ['beachMix', 'padelGirl', 'footballMix', 'dinnerMix', 'bikeGirl', 'kiteBeach', 'yachtGirl', 'desertSunsetGirl', 'buggyMix', 'swimMix', 'restaurantGirl', 'runGirl'];

export const Ep01v2: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const t = f / FPS;

  // Scene boundaries (frames).
  const B = sec(4.4); // the group chat
  const B2 = word('samedi', 'samedi') - 4; // Saturday night, alone
  const Cc = sec(9.9); // 12 groupes, 0 plan
  const D = sec(11.4); // IRLY
  const E = at('padel'); // what you could do
  const F = at('objection'); // join, chat, create
  const G = at('km'); // the life you came for
  const Hh = sec(37.1); // download

  // --- D/E/F: the phone in front of the photos.
  const rise = pop(f, D + 18, 16, 120);
  const phoneOut = ramp(f, G - 8, G + 4);
  const cafeAt = at('cafe');
  const fillesAt = at('filles');
  const netAt = sec(22.75);
  // Scroll of the activity list (points).
  const scroll =
    f < E
      ? interpolate(f, [D + 40, E - 4], [0, 330], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => x * x * (3 - 2 * x) })
      : f < cafeAt
        ? mix(330, CARD.padel - 300, ramp(f, E - 4, E + 10))
        : mix(CARD.padel - 300, CARD.cafe - 300, ramp(f, cafeAt - 4, cafeAt + 12));
  // The real path: Rejoindre → confirmation → Ouvrir le chat → the activity chat → Créer.
  const joinAt = sec(25.6);
  const joinedAt = joinAt + 16;
  const openChat = joinedAt + 6;
  const chatAt = openChat + 6;
  const createTap = sec(28.2);
  const createAt = createTap + 9;
  const commAt = sec(23.6);
  let screen: React.ReactNode;
  if (f < fillesAt) screen = <Capture src={LIST.src} h={LIST.h} scroll={scroll} ring={f >= E ? { x: 20, y: f < cafeAt ? CARD.padel : CARD.cafe, w: 350, h: CARD_H, t: ramp(f, f < cafeAt ? E + 6 : cafeAt + 10, (f < cafeAt ? E : cafeAt) + 18) } : undefined} />;
  else if (f < word('filles', 'week')) screen = <Capture src="shots/girl-home.jpg" focus={{ x: 195, y: 520, zoom: mix(1, 1.12, ramp(f, fillesAt, fillesAt + 40)) }} />;
  else if (f < netAt) screen = <Capture src="shots/girl-communities.jpg" focus={{ x: 195, y: 420, zoom: 1.08 }} />;
  else if (f < commAt) screen = <Capture src={NETWORK.src} h={NETWORK.h} scroll={interpolate(f, [netAt, commAt], [0, 980], { extrapolateRight: 'clamp', easing: (x) => x * x * (3 - 2 * x) })} />;
  else if (f < F) screen = <Capture src="app2/communautes.png" focus={{ x: 195, y: 560, zoom: mix(1, 1.08, ramp(f, commAt, F)) }} />;
  else if (f < joinAt + 3)
    screen = <Capture src={DETAIL.src} h={DETAIL.h} ring={{ x: 6, y: DETAIL.participants, w: 378, h: 98, t: ramp(f, F + 8, F + 20) }} tap={{ ...DETAIL.join, t: ramp(f, joinAt - 2, joinAt + 10, (x) => x) }} />;
  else if (f < joinedAt) screen = <Capture src={TOAST} />;
  else if (f < chatAt) screen = <Capture src={JOINED.src} tap={{ ...JOINED.chat, t: ramp(f, openChat - 2, openChat + 8, (x) => x) }} />;
  else if (f < createTap - 10) screen = <Capture src={CHAT} focus={{ x: 195, y: 300, zoom: 1.0 }} />;
  else if (f < createAt) screen = <Capture src={LIST.src} h={LIST.h} scroll={LIST.h} tap={{ ...CREATE_BTN, t: ramp(f, createTap, createTap + 10, (x) => x) }} />;
  else screen = <Capture src={CREATE} />;

  // The chat is read without the phone: the frame dissolves and the screen grows.
  const bare = ramp(f, chatAt + 2, chatAt + 14) * (1 - ramp(f, createTap - 16, createTap - 6));
  const phoneW = 660 + bare * 200;

  // Background photo behind the phone: each activity comes alive behind it.
  const bgD = f < E ? 'newcomerGirl' : f < cafeAt ? 'padelMix' : f < fillesAt ? 'brunchGirl' : f < word('filles', 'week') ? 'girlsOut' : f < netAt ? 'beachClubGirl' : f < F ? 'networkingGirl' : 'padelGirl';
  const bgStart = f < E ? D : f < cafeAt ? E : f < fillesAt ? cafeAt : f < word('filles', 'week') ? fillesAt : f < netAt ? word('filles', 'week') : f < F ? netAt : F;
  const bgFade = ramp(f, bgStart, bgStart + 6);
  const bgPrev = f < E ? 'burjNight' : f < cafeAt ? 'newcomerGirl' : f < fillesAt ? 'padelMix' : f < word('filles', 'week') ? 'brunchGirl' : f < netAt ? 'girlsOut' : f < F ? 'beachClubGirl' : 'networkingGirl';

  // Activity cards that leave the screen and float in front of their photo.
  const cardOut = (a: number) => ramp(f, a + 34, a + 44);

  const montageStep = Math.round((Hh - G) / MONTAGE.length);

  return (
    <AbsoluteFill style={{ background: '#05070B', fontFamily: FONT }}>
      {/* A — 12 groups at night, the banners take the screen. */}
      {f < B + 6 && (
        <AbsoluteFill style={{ opacity: 1 - ramp(f, B, B + 6) }}>
          <Photo name="burjNight" frame={f} from={0} dur={B + 6} zoom={[1.02, 1.18]} drift={[0, -50]} tone="night" />
          <Shade top={0.55} bottom={0.25} />
          <NotifFlood frame={f} items={NOTIFS} top={520} out={ramp(f, B - 4, B + 4)} />
        </AbsoluteFill>
      )}

      {/* B — the group chat: everyone is up for it, nobody sets a date. */}
      {f >= B - 2 && f < B2 + 6 && (
        <AbsoluteFill style={{ opacity: ramp(f, B - 2, B + 4) * (1 - ramp(f, B2, B2 + 6)) }}>
          <Photo name="skylineGirl" frame={f} from={B} dur={B2 - B + 6} zoom={[1.04, 1.12]} drift={[-30, 0]} tone="night" blur={4} />
          <Shade top={0.5} bottom={0.3} />
          <PhonePro width={640} y={1160} rotateY={mix(-14, -4, ramp(f, B, B + 30))} rotateX={6} rotateZ={-1.5} scale={0.96 + pop(f, B - 2, 16, 140) * 0.04}>
            <Thread
              frame={f}
              title="Brunch Club 🇫🇷"
              subtitle="Karim, Léa, Tom, Inès, Sam, Nadia et 41 autres"
              messages={[
                { from: 'Karim', text: 'On fait quelque chose ce week-end ?', at: B + 2, color: '#F7B267' },
                { from: 'Léa', text: 'Grave !', at: word('chaud', 'chaud') - 4, color: '#FF8FB1' },
                { from: 'Tom', text: 'Chaud ! 🔥', at: word('chaud', 'chaud') + 4, color: '#53BDEB' },
                { from: 'Inès', text: 'Grave, dispo samedi', at: word('date', 'personne') - 2, color: '#C3A6FF' },
                { from: 'Sam', text: 'On se tient au courant.', at: word('date', 'date') - 2, color: '#7BE0AD' },
              ]}
              typing={{ from: word('date', 'date') + 8, to: B2 - 2 }}
            />
          </PhonePro>
        </AbsoluteFill>
      )}

      {/* B2 — Saturday, 21:47: still at home. */}
      {f >= B2 && f < Cc + 6 && (
        <AbsoluteFill style={{ opacity: ramp(f, B2, B2 + 6) * (1 - ramp(f, Cc, Cc + 6)) }}>
          <Photo name="promenadeGirl" frame={f} from={B2} dur={Cc - B2 + 6} zoom={[1.1, 1.02]} drift={[20, 0]} tone="lonely" />
          <Shade top={0.45} bottom={0.45} />
          <LockClock frame={f} at={B2 + 2} day="samedi 12 décembre" time="21:47" />
        </AbsoluteFill>
      )}

      {/* C — the break: 12 groupes, 0 plan, almost silent. */}
      {f >= Cc && f < D + 26 && (
        <AbsoluteFill style={{ opacity: ramp(f, Cc, Cc + 6) }}>
          <Photo name="burjNight" frame={f} from={Cc} dur={D - Cc + 26} zoom={[1.15, 1.22]} blur={28} tone="lonely" />
          <Shade all={0.35} />
          <Title frame={f} y={700} size={170} out={ramp(f, D - 2, D + 10)} lines={[{ text: '12 GROUPES.', at: Cc + 4 }, { text: '0 PLAN.', at: Cc + 22, color: C.green }]} />
        </AbsoluteFill>
      )}

      {/* D/E/F — IRLY in front of Dubai: the logo, then the app. */}
      {f >= D && f < G + 6 && (
        <AbsoluteFill style={{ opacity: ramp(f, D, D + 8) * (1 - phoneOut) }}>
          <Photo name={bgPrev} frame={f} from={bgStart - 40} dur={60} zoom={[1.06, 1.12]} blur={f < E ? 6 : 0} tone="warm" />
          <AbsoluteFill style={{ opacity: bgFade }}>
            <Photo name={bgD} frame={f} from={bgStart} dur={80} zoom={[1.04, 1.14]} drift={[0, -30]} blur={f < E || f >= F ? 6 : 0} tone="warm" />
          </AbsoluteFill>
          <Shade top={0.55} bottom={0.25} all={bare * 0.25} />
          {/* The logo opens the reveal, then makes room for the phone. */}
          {f < D + 40 && (
            <div style={{ position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, opacity: pop(f, D, 14, 150) * (1 - ramp(f, D + 22, D + 34)), transform: `scale(${0.8 + pop(f, D, 14, 150) * 0.2 - ramp(f, D + 22, D + 34) * 0.3}) translateY(${-ramp(f, D + 22, D + 34) * 200}px)` }}>
              <Logo size={230} glow={1} />
              <div style={{ color: '#fff', fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>IRLY</div>
            </div>
          )}
          <PhonePro width={phoneW} y={mix(2700, 1140, rise) + bare * 300} rotateX={mix(28, 4, rise) * (1 - bare)} rotateY={(mix(-16, -5, rise) + Math.sin(f / 45) * 1.5) * (1 - bare)} rotateZ={mix(4, 0, rise)} bare={bare}>
            {screen}
          </PhonePro>
          {/* Cards pulled out of the screen in front of their photo. */}
          {f >= E && f < E + 46 && <CaptureCard src={LIST.src} capH={LIST.h} crop={{ y: CARD.padel, h: CARD_H }} width={900} x={540} y={1460} frame={f} at={E + 8} rotate={-2} out={cardOut(E)} />}
          {f >= cafeAt && f < cafeAt + 46 && <CaptureCard src={LIST.src} capH={LIST.h} crop={{ y: CARD.cafe, h: CARD_H }} width={900} x={540} y={1460} frame={f} at={cafeAt + 10} rotate={2} out={cardOut(cafeAt)} />}
          {f >= netAt && f < commAt + 4 && <CaptureCard src={LIST.src} capH={LIST.h} crop={{ y: CARD.networking, h: 140 }} width={860} x={540} y={1470} frame={f} at={netAt + 4} rotate={-2} out={ramp(f, commAt - 6, commAt + 2)} />}
          <DemoTag opacity={ramp(f, D + 30, D + 40) * (1 - phoneOut)} />
        </AbsoluteFill>
      )}

      {/* G — the life you came for: own photos of Dubai, cut on the voice. */}
      {f >= G - 4 && f < Hh + 8 && (
        <AbsoluteFill style={{ opacity: ramp(f, G - 4, G + 4) * (1 - ramp(f, Hh, Hh + 8)) }}>
          {MONTAGE.map((name, i) => {
            const a = G + i * montageStep;
            if (f < a - 3 || f > a + montageStep + 3) return null;
            const fadeIn = i === 0 ? 1 : ramp(f, a - 3, a + 2);
            return (
              <AbsoluteFill key={name} style={{ opacity: fadeIn }}>
                <Photo name={name} frame={f} from={a - 3} dur={montageStep + 6} zoom={i % 2 ? [1.14, 1.04] : [1.02, 1.14]} drift={[i % 3 === 0 ? 30 : -30, i % 2 ? 20 : -20]} tone="warm" />
              </AbsoluteFill>
            );
          })}
          <Shade bottom={0.55} top={0.2} />
        </AbsoluteFill>
      )}

      {/* H — download: the app's home in front of the Burj Al Arab at sunset. */}
      {f >= Hh && (
        <AbsoluteFill style={{ opacity: ramp(f, Hh, Hh + 8) }}>
          <Photo name="burjArabSunset" frame={f} from={Hh} dur={EP01V2_FRAMES - Hh} zoom={[1.04, 1.12]} drift={[0, -40]} tone="warm" />
          <Shade top={0.7} bottom={0.35} />
          <Title
            frame={f}
            y={250}
            size={70}
            lines={[
              { text: 'T’AS CHANGÉ DE PAYS.', at: Hh + 4 },
              { text: 'MAINTENANT, TROUVE', at: Hh + 14, color: C.green },
              { text: 'LES GENS AVEC QUI', at: Hh + 18, color: C.green },
              { text: 'LE VIVRE.', at: Hh + 22, color: C.green },
            ]}
          />
          <PhonePro width={420} x={760} y={1060} rotateY={mix(-30, -14, pop(f, Hh + 6, 16, 120))} rotateX={4} rotateZ={3} scale={0.9 + pop(f, Hh + 6, 16, 120) * 0.1}>
            <Capture src="shots/home.jpg" />
          </PhonePro>
          <div style={{ position: 'absolute', left: 72, top: 760, width: 440, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22, opacity: ramp(f, Hh + 20, Hh + 32), transform: `translateY(${(1 - ramp(f, Hh + 20, Hh + 32)) * 30}px)` }}>
            <Logo size={150} />
            <div style={{ color: '#fff', fontSize: 78, fontWeight: 700, letterSpacing: -2, lineHeight: 1, textShadow: '0 4px 24px rgba(0,0,0,.35)' }}>IRLY</div>
            <div style={{ color: 'rgba(255,255,255,.92)', fontSize: 32, fontWeight: 500, lineHeight: 1.25, textShadow: '0 2px 14px rgba(0,0,0,.4)' }}>Gratuit sur iPhone</div>
            <div style={{ marginTop: 14 }}>
              <AppStoreBadge height={104} />
            </div>
          </div>
        </AbsoluteFill>
      )}

      <Subtitles t={t} fps={FPS} lines={caps as CaptionLine[]} emphasis={EMPHASIS} hidden={f >= Hh} y={f >= B2 && f < Cc ? 1330 : f >= G && f < Hh ? 1300 : f >= D ? 360 : 330} />

      {/* Sound: voice, no music; only the sounds of the places. */}
      <Audio src={staticFile('ep01v2/voix.wav')} />
      {/* Music: quiet under the hook, cut dead for « 12 groupes. 0 plan. », back with IRLY, up in the montage. */}
      <Sequence durationInFrames={Cc}>
        <Audio src={staticFile('ep01v2/musique.mp3')} volume={(x) => mix(0.16, 0.07, voiceOn(x)) * (1 - ramp(x, Cc - 6, Cc))} />
      </Sequence>
      <Sequence from={D - 4}>
        <Audio
          src={staticFile('ep01v2/musique.mp3')}
          startFrom={Cc}
          volume={(x) => {
            const fr = x + D - 4;
            const base = fr >= G && fr < Hh ? 0.3 : 0.22;
            return mix(base, 0.085, voiceOn(fr)) * ramp(fr, D - 4, D + 4) * (1 - ramp(fr, EP01V2_FRAMES - 30, EP01V2_FRAMES));
          }}
        />
      </Sequence>
      <Sequence durationInFrames={Cc}>
        <Audio src={staticFile('ep01v2/ville.wav')} volume={(x) => 0.4 * (1 - ramp(x, Cc - 12, Cc))} />
      </Sequence>
      {NOTIFS.map((n, i) => (
        <Sequence key={n.at} from={n.at}>
          <Audio src={staticFile('ep01v2/notif.wav')} volume={0.42 - i * 0.012} />
        </Sequence>
      ))}
      {[B + 2, word('chaud', 'chaud') - 4, word('chaud', 'chaud') + 4, word('date', 'personne') - 2, word('date', 'date') - 2].map((a) => (
        <Sequence key={`m${a}`} from={a}>
          <Audio src={staticFile('ep01v2/message.wav')} volume={0.5} />
        </Sequence>
      ))}
      {[Cc + 4, Cc + 22].map((a) => (
        <Sequence key={`i${a}`} from={a}>
          <Audio src={staticFile('ep01v2/impact.wav')} volume={0.55} />
        </Sequence>
      ))}
      <Sequence from={D - 14}>
        <Audio src={staticFile('ep01v2/whoosh.wav')} volume={0.6} />
      </Sequence>
      <Sequence from={D + 10} durationInFrames={E - D - 10}>
        <Audio src={staticFile('ep01v2/foule.wav')} volume={0.16} />
      </Sequence>
      {[E + 2, E + 12, E + 22].map((a) => (
        <Sequence key={`p${a}`} from={a}>
          <Audio src={staticFile('ep01v2/padel.wav')} volume={0.45} />
        </Sequence>
      ))}
      <Sequence from={fillesAt} durationInFrames={F - fillesAt}>
        <Audio src={staticFile('ep01v2/mer.wav')} volume={0.3} />
      </Sequence>
      {[joinAt, createTap].map((a) => (
        <Sequence key={`t${a}`} from={a}>
          <Audio src={staticFile('ep01v2/tap.wav')} volume={0.7} />
        </Sequence>
      ))}
      <Sequence from={joinAt + 4}>
        <Audio src={staticFile('ep01v2/succes.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={chatAt + 4}>
        <Audio src={staticFile('ep01v2/message.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={G - 6}>
        <Audio src={staticFile('ep01v2/whoosh.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={G} durationInFrames={Hh - G}>
        <Audio src={staticFile('ep01v2/mer.wav')} volume={0.32} />
        <Audio src={staticFile('ep01v2/foule.wav')} volume={0.28} />
      </Sequence>
      <Sequence from={G + montageStep + 1}>
        <Audio src={staticFile('ep01v2/padel.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={Hh - 8}>
        <Audio src={staticFile('ep01v2/whoosh.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={Hh}>
        <Audio src={staticFile('ep01v2/ville.wav')} volume={0.14} />
      </Sequence>
    </AbsoluteFill>
  );
};
