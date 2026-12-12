import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { FONT, FPS } from '../theme';
import { mix, pop, ramp } from '../lib/motion';
import { useFonts } from '../lib/fonts';
import type { CaptionLine } from '../components/Captions';
import { Photo, Shade, type Tone } from './Photo';
import { PhonePro } from './PhonePro';
import { Capture } from './Capture';
import { Subtitles } from './Subtitles';
import { AppStoreBadge, CaptureCard, DemoTag, Logo, Title } from './Kit';

export const sec = (x: number) => Math.round(x * FPS);

type VoiceLine = { id: string; start: number; end: number };

/** Timing helpers bound to one episode's voice lines and word timings. */
export const timing = (lines: VoiceLine[], caps: CaptionLine[]) => {
  const L = Object.fromEntries(lines.map((l) => [l.id, l]));
  const at = (id: string) => sec(L[id].start);
  const end = (id: string) => sec(L[id].end);
  /** Frame at which a word of a line is spoken (first word starting with `w`). */
  const word = (id: string, w: string) => {
    const line = caps.find((c) => c.id === id)!;
    const hit = line.words.find((x) => x.w.toLowerCase().replace(/[^a-zà-ÿ0-9']/g, '').startsWith(w));
    if (!hit) throw new Error(`word « ${w} » not found in line ${id}`);
    return sec(hit.s);
  };
  return { at, end, word };
};

/** A timed piece of the story: shown from `from` until the next one starts. */
export type Beat = { from: number; render: (f: number) => React.ReactNode };
export type Bg = { from: number; photo: string; blur?: number; tone?: Tone };
export type Card = { at: number; src: string; capH: number; crop: { y: number; h: number }; rotate?: number; width?: number };
export type Sfx = { at: number; name: string; vol: number; dur?: number };

export type EpisodeSpec = {
  frames: number;
  caps: CaptionLine[];
  /** The voice, in public/. */
  voice: string;
  /** Words set in bold once spoken. */
  emphasis: Record<string, string>;
  /** Hook and identification scenes, full screen, before the break. */
  intro: Beat[];
  /** Break title (C), discovery (D), the life (G), download (H). */
  C: number;
  D: number;
  G: number;
  H: number;
  rupture: string[];
  /** Phone screens from D to G, and the photos behind the phone. */
  screens: Beat[];
  bgs: Bg[];
  cards?: Card[];
  /** Frames where the phone frame dissolves and the screen is read on its own. */
  bare?: [number, number];
  montage: string[];
  endTitle: string[];
  endScreen: string;
  sfx: Sfx[];
  /** Subtitle position for a frame, when the default does not suit a scene. */
  subY?: (f: number) => number | undefined;
};

const SFX = (n: string) => staticFile(`ep01v2/${n}.wav`);

const current = <T extends { from: number }>(list: T[], f: number) => {
  let i = 0;
  for (let k = 0; k < list.length; k++) if (list[k].from <= f) i = k;
  return i;
};

/**
 * The V2 episode: real photos of Dubai, the app's real screens in a premium
 * iPhone, white subtitles, the voice over a ducked beat.
 */
export const Episode: React.FC<{ spec: EpisodeSpec }> = ({ spec }) => {
  useFonts();
  const f = useCurrentFrame();
  const t = f / FPS;
  const { frames, caps, intro, C: Cc, D, G, H: Hh } = spec;

  const voiceOn = (fr: number) => Math.max(0, ...caps.map((l) => Math.min(ramp(fr, sec(l.start) - 8, sec(l.start) - 2), 1 - ramp(fr, sec(l.end) + 2, sec(l.end) + 10))));

  // Intro beats cross-fade into each other.
  const introEnd = (i: number) => (i + 1 < intro.length ? intro[i + 1].from : Cc);

  // Discovery: the phone rises after the logo.
  const rise = pop(f, D + 18, 16, 120);
  const phoneOut = ramp(f, G - 8, G + 4);
  const bare = spec.bare ? ramp(f, spec.bare[0], spec.bare[0] + 12) * (1 - ramp(f, spec.bare[1] - 10, spec.bare[1])) : 0;
  const si = current(spec.screens, f);
  const bi = current(spec.bgs, f);
  const bg = spec.bgs[bi];
  const bgPrev = spec.bgs[Math.max(0, bi - 1)];

  const montageStep = Math.round((Hh - G) / spec.montage.length);

  const defaultY = f >= G && f < Hh ? 1300 : f >= D ? 360 : 330;
  const subY = spec.subY?.(f) ?? defaultY;

  return (
    <AbsoluteFill style={{ background: '#05070B', fontFamily: FONT }}>
      {intro.map((b, i) => {
        const a = b.from;
        const z = introEnd(i);
        if (f < a - 2 || f >= z + 6) return null;
        return (
          <AbsoluteFill key={i} style={{ opacity: (i === 0 ? 1 : ramp(f, a - 2, a + 4)) * (1 - ramp(f, z, z + 6)) }}>
            {b.render(f)}
          </AbsoluteFill>
        );
      })}

      {/* C — the break, almost silent. */}
      {f >= Cc && f < D + 26 && (
        <AbsoluteFill style={{ opacity: ramp(f, Cc, Cc + 6) }}>
          <Photo name="burjNight" frame={f} from={Cc} dur={D - Cc + 26} zoom={[1.15, 1.22]} blur={28} tone="lonely" />
          <Shade all={0.35} />
          <Title frame={f} y={spec.rupture.length > 1 ? 700 : 800} size={Math.min(170, Math.floor(960 / (0.66 * Math.max(...spec.rupture.map((l) => l.length)))))} out={ramp(f, D - 2, D + 10)} lines={spec.rupture.map((text, i) => ({ text, at: Cc + 4 + i * 18 }))} />
        </AbsoluteFill>
      )}

      {/* D → G — IRLY in front of Dubai: the logo, then the app. */}
      {f >= D && f < G + 6 && (
        <AbsoluteFill style={{ opacity: ramp(f, D, D + 8) * (1 - phoneOut) }}>
          <Photo name={bgPrev.photo} frame={f} from={bgPrev.from} dur={Math.max(60, bg.from - bgPrev.from + 12)} zoom={[1.06, 1.12]} blur={bgPrev.blur ?? 0} tone={bgPrev.tone ?? 'warm'} />
          <AbsoluteFill style={{ opacity: bi === 0 ? 1 : ramp(f, bg.from, bg.from + 6) }}>
            <Photo name={bg.photo} frame={f} from={bg.from} dur={80} zoom={[1.04, 1.14]} drift={[0, -30]} blur={bg.blur ?? 0} tone={bg.tone ?? 'warm'} />
          </AbsoluteFill>
          <Shade top={0.55} bottom={0.25} all={bare * 0.25} />
          {f < D + 40 && (
            <div style={{ position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, opacity: pop(f, D, 14, 150) * (1 - ramp(f, D + 22, D + 34)), transform: `scale(${0.8 + pop(f, D, 14, 150) * 0.2 - ramp(f, D + 22, D + 34) * 0.3}) translateY(${-ramp(f, D + 22, D + 34) * 200}px)` }}>
              <Logo size={230} glow={1} />
              <div style={{ color: '#fff', fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>IRLY</div>
            </div>
          )}
          <PhonePro width={660 + bare * 200} y={mix(2700, 1140, rise) + bare * 300} rotateX={mix(28, 4, rise) * (1 - bare)} rotateY={(mix(-16, -5, rise) + Math.sin(f / 45) * 1.5) * (1 - bare)} rotateZ={mix(4, 0, rise)} bare={bare}>
            {spec.screens[si].render(f)}
          </PhonePro>
          {(spec.cards ?? []).map((c) =>
            f >= c.at - 8 && f < c.at + 38 ? <CaptureCard key={c.at} src={c.src} capH={c.capH} crop={c.crop} width={c.width ?? 900} x={540} y={1460} frame={f} at={c.at} rotate={c.rotate ?? 0} out={ramp(f, c.at + 26, c.at + 36)} /> : null,
          )}
          <DemoTag opacity={ramp(f, D + 30, D + 40) * (1 - phoneOut)} />
        </AbsoluteFill>
      )}

      {/* G — the life you came for: own photos of Dubai, cut on the voice. */}
      {f >= G - 4 && f < Hh + 8 && (
        <AbsoluteFill style={{ opacity: ramp(f, G - 4, G + 4) * (1 - ramp(f, Hh, Hh + 8)) }}>
          {spec.montage.map((name, i) => {
            const a = G + i * montageStep;
            if (f < a - 3 || f > a + montageStep + 3) return null;
            return (
              <AbsoluteFill key={name} style={{ opacity: i === 0 ? 1 : ramp(f, a - 3, a + 2) }}>
                <Photo name={name} frame={f} from={a - 3} dur={montageStep + 6} zoom={i % 2 ? [1.14, 1.04] : [1.02, 1.14]} drift={[i % 3 === 0 ? 30 : -30, i % 2 ? 20 : -20]} tone="warm" />
              </AbsoluteFill>
            );
          })}
          <Shade bottom={0.55} top={0.2} />
        </AbsoluteFill>
      )}

      {/* H — download. */}
      {f >= Hh && (
        <AbsoluteFill style={{ opacity: ramp(f, Hh, Hh + 8) }}>
          <Photo name="burjArabSunset" frame={f} from={Hh} dur={frames - Hh} zoom={[1.04, 1.12]} drift={[0, -40]} tone="warm" />
          <Shade top={0.7} bottom={0.35} />
          <Title frame={f} y={250} size={70} lines={spec.endTitle.map((text, i) => ({ text, at: Hh + 4 + (i ? 6 + i * 4 : 0) }))} />
          <PhonePro width={420} x={760} y={1060} rotateY={mix(-30, -14, pop(f, Hh + 6, 16, 120))} rotateX={4} rotateZ={3} scale={0.9 + pop(f, Hh + 6, 16, 120) * 0.1}>
            <Capture src={spec.endScreen} />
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

      <Subtitles t={t} fps={FPS} lines={caps} emphasis={spec.emphasis} hidden={f >= Hh} y={subY} />

      <Audio src={staticFile(spec.voice)} />
      {/* Music: quiet under the intro, cut for the break, back with IRLY, up in the montage. */}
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
            return mix(base, 0.085, voiceOn(fr)) * ramp(fr, D - 4, D + 4) * (1 - ramp(fr, frames - 30, frames));
          }}
        />
      </Sequence>
      {[Cc + 4, ...spec.rupture.slice(1).map((_, i) => Cc + 22 + i * 18)].map((a) => (
        <Sequence key={`i${a}`} from={a}>
          <Audio src={SFX('impact')} volume={0.55} />
        </Sequence>
      ))}
      {[D - 14, G - 6, Hh - 8].map((a, i) => (
        <Sequence key={`w${a}`} from={a}>
          <Audio src={SFX('whoosh')} volume={[0.6, 0.35, 0.4][i]} />
        </Sequence>
      ))}
      <Sequence from={G} durationInFrames={Hh - G}>
        <Audio src={SFX('mer')} volume={0.3} />
        <Audio src={SFX('foule')} volume={0.26} />
      </Sequence>
      <Sequence from={Hh}>
        <Audio src={SFX('ville')} volume={0.14} />
      </Sequence>
      {spec.sfx.map((s, i) => (
        <Sequence key={`s${i}`} from={s.at} durationInFrames={s.dur}>
          <Audio src={SFX(s.name)} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
