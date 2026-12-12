"""Bande-son originale synthétisée (aucun échantillon tiers) : nappe, notifications, tap, verre.

usage : python3 tools/sound.py episodes/<ep> public/<dossier>
La nappe suit la palette émotionnelle : froide et mineure jusqu'à la ligne « irly », puis
chaude et majeure. Les effets sont écrits en fichiers séparés, placés dans le montage.
"""
import json, sys, numpy as np, soundfile as sf

ep, out = sys.argv[1], sys.argv[2]
lines = {l['id']: l for l in json.load(open(f'{ep}/voix-lignes.json'))}
SR = 48000
dur = lines['end']['end'] + 1.6
t = np.arange(int(dur * SR)) / SR
rng = np.random.default_rng(7)

def note(f, t, detune=0.0):
    # A soft pad voice: three slightly detuned saws, filtered by averaging harmonics.
    v = np.zeros_like(t)
    for d in (-detune, 0, detune):
        for h in range(1, 7):
            v += np.sin(2 * np.pi * f * (1 + d) * h * t + h) / (h ** 1.6)
    return v

def env(t, a, b, fade=1.5):
    return np.clip((t - a) / fade, 0, 1) * np.clip((b - t) / fade, 0, 1)

hz = lambda m: 440 * 2 ** ((m - 69) / 12)
switch = lines['irly']['start'] - 0.3
# Cold: A minor (A2, E3, C4) with a slow pulse that repeats like an unanswered loop.
cold = sum(note(hz(m), t, 0.003) for m in (45, 52, 60)) * env(t, 0, switch + 0.8, 1.2)
pulse = 0.55 + 0.45 * np.sin(2 * np.pi * 0.5 * t) ** 2
cold *= pulse
# Warm: F major add9 lifting to C major (F2, C3, A3, G4 → C3, G3, E4, D5).
warm1 = sum(note(hz(m), t, 0.004) for m in (41, 48, 57, 67)) * env(t, switch, lines['when']['start'] + 0.6, 1.0)
warm2 = sum(note(hz(m), t, 0.004) for m in (48, 55, 64, 74)) * env(t, lines['when']['start'], dur + 2, 1.0)
# A light pluck rhythm in the warm part: the pace picks up with the story.
pl = np.zeros_like(t)
step = 60 / 112 / 2
k = 0
for start in np.arange(switch + 0.2, dur - 1.0, step):
    m = [72, 76, 79, 76, 74, 79, 81, 79][k % 8]; k += 1
    i = int(start * SR); n = int(0.5 * SR)
    seg = np.arange(min(n, len(t) - i)) / SR
    pl[i:i + len(seg)] += np.sin(2 * np.pi * hz(m) * seg) * np.exp(-seg * 9) * 0.5
noise = rng.standard_normal(len(t))
air = np.convolve(noise, np.ones(400) / 400, mode='same') * 0.6 * env(t, 0, switch, 2.0)
bed = cold * 0.05 + (warm1 + warm2) * 0.05 + pl * 0.09 + air * 0.25
bed /= np.max(np.abs(bed)) / 0.5
fade = np.clip((dur - t) / 1.2, 0, 1) * np.clip(t / 0.08, 0, 1)
sf.write(f'{out}/nappe.wav', (bed * fade).astype(np.float32), SR)

def write(name, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.7
    sf.write(f'{out}/{name}.wav', x.astype(np.float32), SR)

s = np.arange(int(0.35 * SR)) / SR
write('ping', (np.sin(2 * np.pi * 1318 * s) * np.exp(-s * 18) + 0.6 * np.sin(2 * np.pi * 1975 * s) * np.exp(-s * 26)) * np.clip(s / 0.004, 0, 1))
s = np.arange(int(0.12 * SR)) / SR
write('tap', np.sin(2 * np.pi * 180 * s * (1 - s * 3)) * np.exp(-s * 45) + 0.3 * rng.standard_normal(len(s)) * np.exp(-s * 120))
s = np.arange(int(1.1 * SR)) / SR
sweep = np.sin(2 * np.pi * (300 * s + 900 * s ** 2)) * 0.25
wn = np.convolve(rng.standard_normal(len(s)), np.ones(30) / 30, mode='same')
write('verre', (wn * 1.4 + sweep) * np.sin(np.pi * s / 1.1) ** 2)
s = np.arange(int(0.9 * SR)) / SR
write('succes', sum(np.sin(2 * np.pi * hz(m) * s) * np.exp(-s * 5) * np.clip((s - d) / 0.005, 0, 1) for m, d in ((76, 0), (83, 0.09))))
s = np.arange(int(2.4 * SR)) / SR
write('final', sum(np.sin(2 * np.pi * hz(m) * s) * np.exp(-s * 1.6) * np.clip((s - d) / 0.01, 0, 1) for m, d in ((72, 0), (76, 0.07), (79, 0.14), (84, 0.21))))
print('ok', round(dur, 2))
