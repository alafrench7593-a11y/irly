"""Bruitages originaux, sans musique ni échantillon tiers (synthèse et voix Kokoro).

usage : python3 tools/sfx.py public/<dossier> <dossier des modèles kokoro>
Écrit des fichiers courts (notification, message, tap, transitions, balle de padel)
et des ambiances longues (vent de bord de mer, ville la nuit, conversations lointaines).
"""
import sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

out, models = sys.argv[1], sys.argv[2]
SR = 48000
rng = np.random.default_rng(11)
t_ = lambda d: np.arange(int(d * SR)) / SR

def band(x, lo=None, hi=None, order=4):
    if lo and hi: sos = butter(order, [lo, hi], 'bandpass', fs=SR, output='sos')
    elif lo: sos = butter(order, lo, 'highpass', fs=SR, output='sos')
    else: sos = butter(order, hi, 'lowpass', fs=SR, output='sos')
    return sosfilt(sos, x)

def norm(x, peak=0.8):
    return (x / (np.abs(x).max() + 1e-9) * peak).astype(np.float32)

def fade(x, a=0.02, b=0.05):
    n = len(x); e = np.ones(n)
    e[: int(a * SR)] = np.linspace(0, 1, int(a * SR)); e[n - int(b * SR):] = np.linspace(1, 0, int(b * SR))
    return x * e

def write(name, x, peak=0.8):
    sf.write(f'{out}/{name}.wav', norm(fade(x), peak), SR)

# Notification : deux notes claires et rapides, façon messagerie.
t = t_(0.32)
n1 = np.sin(2 * np.pi * 1318 * t) * np.exp(-t * 22) * (t < 0.14)
t2 = np.clip(t - 0.11, 0, None)
n2 = np.sin(2 * np.pi * 1760 * t2) * np.exp(-t2 * 16) * (t >= 0.11)
write('notif', n1 + 0.8 * n2 + 0.15 * np.sin(2 * np.pi * 3520 * t2) * np.exp(-t2 * 30) * (t >= 0.11), 0.6)
# Message reçu : une bulle douce (glissando bref).
t = t_(0.16)
f = 600 + 900 * t / 0.16
write('message', np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 26), 0.5)
# Tap iOS : clic sec et court.
t = t_(0.05)
write('tap', band(rng.standard_normal(len(t)), 2000, 9000) * np.exp(-t * 160) + 0.4 * np.sin(2 * np.pi * 180 * t) * np.exp(-t * 90), 0.55)
# Rejoindre validé : deux notes montantes, discrètes.
t = t_(0.45)
ok = sum(np.sin(2 * np.pi * fr * np.clip(t - d, 0, None)) * np.exp(-np.clip(t - d, 0, None) * 9) * (t >= d) for fr, d in ((880, 0), (1318, 0.09)))
write('succes', ok, 0.45)
# Transition premium : souffle filtré qui monte puis s'ouvre.
t = t_(0.9)
w = rng.standard_normal(len(t))
sweep = np.concatenate([band(w[i:i + 2400], 300 + 6000 * (i / len(t)) ** 2, None, 2) for i in range(0, len(t), 2400)])[: len(t)]
write('whoosh', sweep * np.sin(np.pi * t / 0.9) ** 2, 0.5)
# Impact doux pour les révélations (grave et court).
t = t_(1.2)
write('impact', np.sin(2 * np.pi * 52 * t) * np.exp(-t * 4) + 0.3 * band(rng.standard_normal(len(t)), None, 400) * np.exp(-t * 6), 0.7)
# Balle de padel : le « pock » de la raquette (corde tendue + rebond).
t = t_(0.18)
pock = np.sin(2 * np.pi * 820 * t) * np.exp(-t * 60) + 0.5 * band(rng.standard_normal(len(t)), 1500, 5000) * np.exp(-t * 120)
write('padel', pock, 0.6)
# Ambiance : vent léger et vagues au bord de mer (12 s, en boucle).
d = 12
t = t_(d)
wind = band(rng.standard_normal(len(t)), None, 700) * (0.6 + 0.4 * np.sin(2 * np.pi * t / 6) ** 2)
waves = band(rng.standard_normal(len(t)), 200, 1800) * (np.sin(2 * np.pi * t / 4) ** 8)
write('mer', wind + 0.5 * waves, 0.35)
# Ambiance : ville la nuit (rumeur grave, circulation lointaine).
city = band(rng.standard_normal(len(t)), None, 250) + 0.3 * band(rng.standard_normal(len(t)), 300, 1200) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 5))
write('ville', city, 0.35)
# Conversations lointaines : phrases Kokoro superposées, filtrées pour rester inintelligibles.
from kokoro_onnx import Kokoro
k = Kokoro(f'{models}/kokoro-v1.0.onnx', f'{models}/voices-v1.0.bin')
phrases = ['On se retrouve où ce soir ?', 'Trop bien, je ne savais pas que tu venais !', 'Tu fais quoi samedi ?',
           'Ah mais vous êtes arrivés quand ?', 'Allez, encore un match et on va manger.', 'Ça fait combien de temps que tu es là ?']
mix = np.zeros(len(t))
for i, p in enumerate(phrases * 2):
    a, sr = k.create(p, voice='ff_siwis', speed=0.9 + 0.1 * (i % 3), lang='fr-fr')
    a = np.interp(np.arange(0, len(a), sr / SR), np.arange(len(a)), a)
    pitch = 0.92 + 0.08 * (i % 4)
    a = np.interp(np.arange(0, len(a), pitch), np.arange(len(a)), a)
    s0 = int(rng.uniform(0, d - len(a) / SR - 0.1) * SR)
    mix[s0: s0 + len(a)] += a * rng.uniform(0.5, 1)
write('foule', band(mix, 180, 900, 2) + 0.2 * band(rng.standard_normal(len(t)), None, 300), 0.35)
print('ok')
