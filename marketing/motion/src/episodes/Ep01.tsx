import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import lines from '../../episodes/01-groupes-whatsapp/voix-lignes.json';
import caps from '../../episodes/01-groupes-whatsapp/sous-titres.json';
import { C, FONT_CAPTION, FONT_UI, FPS, SAFE } from '../theme';
import { mix, pop, ramp } from '../lib/motion';
import { useFonts } from '../lib/fonts';
import { Backdrop, Finish } from '../components/Backdrop';
import { Phone3D } from '../components/Phone3D';
import { AppScreen } from '../components/AppScreen';
import { GroupList, GroupThread, NotificationStack, type Msg } from '../components/Messages';
import { DayCard, WeekCalendar } from '../components/Calendar';
import { DubaiMap } from '../components/DubaiMap';
import { GlassPanel, LiquidGlassReveal } from '../components/LiquidGlass';
import { Captions, type CaptionLine } from '../components/Captions';
import { EndCard } from '../components/EndCard';


type Id = (typeof lines)[number]['id'];
const L = Object.fromEntries(lines.map((l) => [l.id, l])) as Record<Id, (typeof lines)[number]>;
const at = (id: Id) => Math.round(L[id].start * FPS);
/** Frame at which a given word of a line is spoken. */
const word = (id: Id, w: string) => {
  const line = (caps as CaptionLine[]).find((c) => c.id === id)!;
  const hit = line.words.find((x) => x.w.toLowerCase().replace(/[^a-zà-ÿ0-9/]/g, '').startsWith(w.toLowerCase()));
  return Math.round((hit ? hit.s : line.start) * FPS);
};

export const EP01_FRAMES = Math.round((L.end.end + 1.6) * FPS);

const EMPHASIS: Record<string, string> = {
  douze: '#9FB0C6',
  grave: '#9FB0C6',
  personne: '#7f93ad',
  vide: '#7f93ad',
  date: '#FFFFFF',
  irly: C.green,
  heure: C.green,
  lieu: C.green,
  places: C.green,
  rejoindre: C.green,
  calendrier: C.green,
  inscrits: C.green,
  moments: C.sunset,
  messages: '#9FB0C6',
  gratuit: C.green,
};

const GROUPS = [
  { name: 'Français à Dubaï', last: 'Julie : quelqu’un pour un brunch ?', unread: 48, time: '22:41', hue: 210 },
  { name: 'Marina Runners', last: 'Ben : qui est chaud samedi ?', unread: 12, time: '22:13', hue: 160 },
  { name: 'Brunch Club', last: 'Karim : on se fait un truc ce week-end ?', unread: 7, time: '21:58', hue: 25 },
  { name: 'Padel JLT', last: 'Ali : un 4e pour jeudi ?', unread: 23, time: '21:30', hue: 280 },
  { name: 'Expats JVC', last: 'Sam : on s’organise un dîner ?', unread: 5, time: '20:02', hue: 340 },
  { name: 'Afterwork DIFC', last: 'Nadia : on se dit la semaine pro', unread: 31, time: '19:47', hue: 45 },
  { name: 'Yoga Kite Beach', last: 'Lina : quelqu’un demain matin ?', unread: 2, time: '18:20', hue: 185 },
  { name: 'Nouveaux à Dubaï', last: 'Tom : on fait un groupe pour sortir ?', unread: 64, time: '17:55', hue: 120 },
  { name: 'Desert Weekend', last: 'Inès : on cale une date ?', unread: 9, time: 'hier', hue: 15 },
  { name: 'Board games', last: 'Hugo : dispo un soir ?', unread: 3, time: 'hier', hue: 260 },
  { name: 'Coloc Marina', last: 'Léa : qui sort ce soir ?', unread: 0, time: 'hier', hue: 300 },
  { name: 'Foot du mardi', last: 'Max : on joue toujours ?', unread: 14, time: 'mar.', hue: 95 },
];

/** Big statement at the top of the frame, inside the safe area. */
const Kicker: React.FC<{ children: React.ReactNode; o: number; y?: number; size?: number }> = ({ children, o, y = SAFE.top + 30, size = 92 }) => (
  <div style={{ position: 'absolute', top: y, left: SAFE.left, right: SAFE.right - 40, textAlign: 'center', fontFamily: FONT_CAPTION, fontWeight: 800, fontSize: size, lineHeight: 1.02, color: '#fff', letterSpacing: -2, opacity: o, transform: `translateY(${(1 - o) * 18}px)`, textShadow: '0 8px 30px rgba(0,0,0,.5)' }}>
    {children}
  </div>
);

const Chip: React.FC<{ text: string; o: number; x: number; y: number; tone?: 'cold' | 'green' }> = ({ text, o, x, y, tone = 'green' }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.7 + o * 0.3})`, opacity: Math.min(1, o * 1.3) }}>
    <GlassPanel style={{ padding: '18px 30px', borderRadius: 30 }} tint={tone === 'green' ? 'rgba(48,209,88,.22)' : 'rgba(120,140,170,.16)'}>
      <div style={{ fontFamily: FONT_UI, fontSize: 40, fontWeight: 800, color: tone === 'green' ? '#d9ffe4' : '#c9d4e3', whiteSpace: 'nowrap' }}>{text}</div>
    </GlassPanel>
  </div>
);

const DemoTag: React.FC<{ o: number }> = ({ o }) => (
  <div style={{ position: 'absolute', top: SAFE.top - 70, left: SAFE.left, fontFamily: FONT_UI, fontSize: 24, fontWeight: 700, color: 'rgba(255,255,255,.62)', opacity: o, letterSpacing: 0.2 }}>
    Écrans réels de l’app · données de démonstration
  </div>
);

export const Ep01: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const t = f / FPS;

  // Emotional curve: cold until the truth line, light through the glass, warm at the end.
  const m = interpolate(f, [0, at('truth'), at('irly'), at('when'), EP01_FRAMES], [0, 0.05, 0.5, 0.95, 1], { extrapolateRight: 'clamp' });

  // --- Scene A/B/C: the phone with the groups, then the group that never decides.
  const phoneOut = ramp(f, at('empty') - 4, at('empty') + 10);
  const listToThread = ramp(f, at('ask') - 3, at('ask') + 6);
  const dying = ramp(f, word('nobody', 'personne') + 8, at('empty'));
  const ask = at('ask');
  const yes = at('yes');
  const thread: Msg[] = [
    { from: 'Karim', text: 'On se fait un truc ce week-end ? 🙌', at: ask + 10, color: '#f4a261' },
    { from: 'Léa', text: 'Grave 🔥', at: yes + 4, color: '#e76f51' },
    { from: 'Tom', text: 'Chaud !', at: yes + 9, color: '#2a9d8f' },
    { from: 'Inès', text: 'Grave, dispo samedi', at: yes + 14, color: '#e9c46a' },
    { from: 'Sam', text: 'Pareil 👍', at: yes + 19, color: '#8ecae6' },
    { from: 'Nadia', text: 'Grave !!', at: yes + 24, color: '#cdb4db', reactions: '👍 ❤️ 4' },
    { from: 'Max', text: 'Qui organise ?', at: yes + 31, color: '#90be6d' },
  ];
  const phoneA = {
    rotY: mix(-24, -8, ramp(f, 0, 40)) + Math.sin(f / 40) * 2,
    rotX: 8 - ramp(f, 0, 40) * 4,
    y: mix(1120, 1060, ramp(f, 0, 30)) + dying * 30,
    scale: mix(1, 1.08, dying),
  };

  // --- Scene D: the empty week.
  const calIn = ramp(f, at('empty') - 2, at('empty') + 14);
  const calOut = ramp(f, at('truth') + 18, at('truth') + 34);

  // --- Scene E → F: the truth, then the glass opens on IRLY.
  const glass = ramp(f, word('truth', 'plan') + 6, at('irly') + 8, (x) => x * x * (3 - 2 * x));

  // --- Scene F/G/H: the real app.
  const appStart = at('irly');
  const zoomIn = ramp(f, appStart + 4, appStart + 26);
  const zoomOut = ramp(f, word('chat', 'calendrier') + 4, word('chat', 'calendrier') + 22);
  const focus = { x: 195, y: mix(422, 512, zoomIn * (1 - zoomOut)), zoom: mix(1, 1.04, zoomIn * (1 - zoomOut)) };
  const hHour = ramp(f, word('irly', 'heure') - 2, word('irly', 'heure') + 10);
  const hPlace = ramp(f, word('irly', 'lieu') - 2, word('irly', 'lieu') + 10);
  const hSeats = ramp(f, word('irly', 'places') - 6, word('irly', 'places') + 6);
  const tapAt = word('join', 'rejoindre') + 4;
  const tap = { x: 315, y: 541, t: ramp(f, tapAt, tapAt + 12, (x) => x) };
  const joined = f >= tapAt + 3;
  const toChat = ramp(f, word('chat', 'chat') - 2, word('chat', 'chat') + 10);
  const appPhone = {
    rotY: mix(14, -6, ramp(f, appStart - 10, appStart + 30)) + Math.sin(f / 50) * 1.5,
    rotX: mix(10, 3, ramp(f, appStart - 10, appStart + 30)),
    y: mix(1060, 1030, ramp(f, appStart, appStart + 30)) + ramp(f, word('chat', 'calendrier') - 4, word('chat', 'calendrier') + 10) * 60,
  };
  const appOut = ramp(f, at('when') - 6, at('when') + 8);
  const miniCal = ramp(f, word('chat', 'calendrier') - 2, word('chat', 'calendrier') + 2) * (1 - ramp(f, at('when') - 10, at('when')));

  // --- Scene I/J/K.
  const mapIn = ramp(f, at('when') - 6, at('when') + 10);
  const mapOut = ramp(f, at('moments') - 4, at('moments') + 8);
  const photosOut = ramp(f, at('end') - 6, at('end') + 6);
  const photos = ['img/runMix-1200.jpg', 'img/padelMix-1200.jpg', 'img/dinnerView-1200.jpg', 'img/kiteBeach-1200.jpg'];
  const pStep = Math.max(10, Math.round((at('end') - at('moments')) / photos.length));

  return (
    <AbsoluteFill style={{ background: C.night }}>
      <Backdrop m={m} frame={f} light={{ x: 50, y: f < at('irly') ? 28 : 40 }} />

      {/* A · B · C — the groups, the thread, the silence. */}
      {f < at('empty') + 12 && (
        <AbsoluteFill style={{ opacity: 1 - phoneOut, transform: `translateY(${phoneOut * 120}px)` }}>
          <Phone3D width={700} y={phoneA.y} rotateY={phoneA.rotY} rotateX={phoneA.rotX} scale={phoneA.scale} finish="black">
            <AbsoluteFill style={{ opacity: 1 - listToThread }}>
              <GroupList frame={f} groups={GROUPS} start={-6} stagger={1} />
            </AbsoluteFill>
            {listToThread > 0 && (
              <AbsoluteFill style={{ opacity: listToThread }}>
                <GroupThread
                  frame={f}
                  title="Brunch Club"
                  subtitle="Karim, Léa, Tom, Inès, Sam, Nadia, Max…"
                  messages={thread}
                  typing={{ from: at('nobody') + 4, to: word('nobody', 'personne') + 20, who: 'Max écrit' }}
                  seen={{ at: word('nobody', 'choisit'), text: 'Vu par 23' }}
                  fade={dying}
                />
              </AbsoluteFill>
            )}
          </Phone3D>
          {/* Other groups keep asking the same thing. */}
          <NotificationStack
            frame={f}
            top={SAFE.top + 40}
            width={380}
            scale={2.15}
            items={[
              { app: 'Marina Runners', title: 'Ben', body: 'Qui est chaud ce week-end ?', at: ask + 22 },
              { app: 'Français à Dubaï', title: 'Julie', body: 'Brunch samedi, quelqu’un ?', at: ask + 38 },
              { app: 'Padel JLT', title: 'Ali', body: 'On se fait un match ce week-end ?', at: ask + 54 },
              { app: 'Expats JVC', title: 'Sam', body: 'On s’organise un truc ?', at: ask + 70 },
            ].map((n) => ({ ...n, at: f > yes + 20 ? 99999 : n.at }))}
          />
          <Chip text="Heure : ?" tone="cold" o={pop(f, word('nobody', 'heure'), 14, 160) * (1 - phoneOut)} x={260} y={SAFE.top + 260} />
          <Chip text="Lieu : ?" tone="cold" o={pop(f, word('nobody', 'lieu'), 14, 160) * (1 - phoneOut)} x={780} y={SAFE.top + 380} />
        </AbsoluteFill>
      )}

      {/* The hook stays on screen from the very first frame. */}
      <Kicker o={1 - ramp(f, at('ask') + 10, at('ask') + 20)}>
        12 groupes.
        <br />
        <span style={{ color: '#9FB0C6' }}>Combien de plans ?</span>
      </Kicker>

      {/* D — the empty Saturday. */}
      {calIn > 0 && f < at('irly') && (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: 1 - calOut, transform: `scale(${1 - calOut * 0.06})` }}>
          <div style={{ marginTop: -40 }}>
            <WeekCalendar frame={f} days={['LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM', 'DIM']} dates={[7, 8, 9, 10, 11, 12, 13]} spotlight={{ day: 5, at: word('empty', 'samedi'), label: 'Aucun plan' }} enter={calIn} cold={1} />
          </div>
          <Kicker o={ramp(f, word('empty', 'vide') - 4, word('empty', 'vide') + 8)} size={110}>
            12 groupes.
            <br />
            <span style={{ color: '#7f93ad' }}>0 plan.</span>
          </Kicker>
        </AbsoluteFill>
      )}

      {/* E — the line that turns the story. */}
      {f >= at('truth') + 20 && f < at('irly') + 10 && (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: FONT_CAPTION, fontWeight: 800, color: '#fff', fontSize: 120, textAlign: 'center', lineHeight: 1.02, letterSpacing: -3, marginTop: -260, opacity: ramp(f, at('truth') + 20, at('truth') + 30) }}>
            Un plan
            <br />
            <span style={{ position: 'relative' }}>
              sans date
              <span style={{ position: 'absolute', left: -10, right: -10, top: '52%', height: 12, borderRadius: 6, background: C.live, transformOrigin: 'left', transform: `scaleX(${ramp(f, word('truth', 'plan') - 2, word('truth', 'plan') + 10)})` }} />
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* F · G · H — through the glass: the real app. */}
      <LiquidGlassReveal progress={glass} origin={{ x: 540, y: 1000 }} id="ep01">
        <AbsoluteFill>
          <Backdrop m={Math.max(m, 0.55)} frame={f} light={{ x: 50, y: 40 }} />
          {f < at('when') + 10 && (
            <AbsoluteFill style={{ opacity: 1 - appOut, transform: `scale(${1 + appOut * 0.08})` }}>
              <Phone3D width={640} y={appPhone.y} rotateY={appPhone.rotY} rotateX={appPhone.rotX} finish="natural">
                <AppScreen
                  src={toChat > 0.5 ? 'app/v4-chat.png' : joined ? (f < tapAt + 75 ? 'app/v2-toast.png' : 'app/v3-rejoint.png') : 'app/v1-activites.png'}
                  focus={toChat > 0.5 ? { x: 195, y: 422, zoom: 1 } : focus}
                  tap={tap}
                  highlights={
                    joined
                      ? []
                      : [
                          { x: 136, y: 472, w: 132, h: 20, t: hHour },
                          { x: 136, y: 498, w: 128, h: 20, t: hPlace },
                          { x: 136, y: 531, w: 44, h: 20, t: hSeats },
                        ]
                  }
                />
                {toChat > 0 && toChat < 1 && <AbsoluteFill style={{ background: `rgba(255,255,255,${0.25 * (1 - Math.abs(toChat - 0.5) * 2)})` }} />}
              </Phone3D>
              <Chip text="dim. · 18:00" o={pop(f, word('irly', 'heure'), 14, 170) * (1 - ramp(f, at('join'), at('join') + 8))} x={250} y={SAFE.top + 170} />
              <Chip text="JBR" o={pop(f, word('irly', 'lieu'), 14, 170) * (1 - ramp(f, at('join'), at('join') + 8))} x={800} y={SAFE.top + 260} />
              <Chip text="4 / 12 places" o={pop(f, word('irly', 'places') - 4, 14, 170) * (1 - ramp(f, at('join'), at('join') + 8))} x={430} y={SAFE.top + 360} />
              {/* The activity drops into the week: the plan now has a date. */}
              {miniCal > 0.01 && (
                <div style={{ position: 'absolute', left: 540, top: SAFE.top + 10, transform: 'translateX(-50%)', opacity: Math.min(1, miniCal * 1.5) }}>
                  <DayCard frame={f} at={word('chat', 'calendrier') - 2} weekday="DIM." day={13} title="Run au coucher du soleil" time="18:00" place="JBR" />
                </div>
              )}
              <DemoTag o={ramp(f, appStart + 10, appStart + 20) * (1 - appOut)} />
            </AbsoluteFill>
          )}

          {/* I — the map. */}
          {mapIn > 0 && f < at('moments') + 10 && (
            <AbsoluteFill style={{ opacity: mapIn * (1 - mapOut) }}>
              <DubaiMap frame={f} labelsAt={at('when') - 4} pin={{ place: 'jbr', at: word('when', 'jbr') - 4, card: { title: 'Run au coucher du soleil', sub: 'Demain · 18 h · JBR' } }} zoom={ramp(f, at('when'), at('moments'))} warmth={1} />
            </AbsoluteFill>
          )}

          {/* J — moments, in warm light. */}
          {f >= at('moments') - 4 && f < at('end') + 8 && (
            <AbsoluteFill style={{ opacity: ramp(f, at('moments') - 4, at('moments') + 4) * (1 - photosOut) }}>
              {photos.map((p, i) => {
                const s0 = at('moments') + i * pStep;
                if (f < s0 - 2 || f > s0 + pStep + 6) return null;
                const k = ramp(f, s0, s0 + pStep + 6, (x) => x);
                const inn = pop(f, s0 - 2, 16, 170);
                return (
                  <AbsoluteFill key={p} style={{ alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: 800, height: 960, marginTop: -330, borderRadius: 60, overflow: 'hidden', transform: `scale(${0.86 + inn * 0.14}) rotate(${(i % 2 ? 1 : -1) * (1 - inn) * 6}deg)`, boxShadow: '0 40px 120px rgba(0,0,0,.5), 0 0 0 2px rgba(255,255,255,.2)' }}>
                      <Img src={staticFile(p)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.08 + k * 0.08})`, filter: 'saturate(1.15) contrast(1.04) sepia(.12)' }} />
                    </div>
                  </AbsoluteFill>
                );
              })}
            </AbsoluteFill>
          )}

          {/* K — download. */}
          {f >= at('end') - 4 && <EndCard frame={f} start={at('end') - 4} line="Moins de messages. Plus de moments." />}
        </AbsoluteFill>
      </LiquidGlassReveal>

      <Captions t={t} fps={FPS} lines={caps as CaptionLine[]} emphasis={EMPHASIS} y={1330} hidden={(id) => id === 'end'} />
      <Finish m={m} frame={f} />

      {/* Sound: voice, original bed, effects placed on the story beats. */}
      <Audio src={staticFile('ep01/voix.wav')} />
      <Audio src={staticFile('ep01/nappe.wav')} volume={0.55} />
      {[ask + 10, ask + 22, ask + 38, ask + 54, ask + 70].map((a) => (
        <Sequence key={a} from={a}>
          <Audio src={staticFile('ep01/ping.wav')} volume={0.32} />
        </Sequence>
      ))}
      <Sequence from={word('truth', 'plan') + 4}>
        <Audio src={staticFile('ep01/verre.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={tapAt}>
        <Audio src={staticFile('ep01/tap.wav')} volume={0.6} />
      </Sequence>
      <Sequence from={tapAt + 4}>
        <Audio src={staticFile('ep01/succes.wav')} volume={0.42} />
      </Sequence>
      <Sequence from={at('end') - 4}>
        <Audio src={staticFile('ep01/final.wav')} volume={0.4} />
      </Sequence>
    </AbsoluteFill>
  );
};
