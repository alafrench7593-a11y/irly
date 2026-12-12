"""Voix off locale (Kokoro, Apache 2.0) à partir de voix.json.

usage : python3 tools/voice_kokoro.py episodes/<ep> <dossier des modèles kokoro>
Écrit <ep>/voix.wav et <ep>/voix-lignes.json (début et fin de chaque ligne, en secondes).
Un champ « say » donne la graphie phonétique envoyée au moteur ; « text » reste le texte affiché.
Un champ « at » (secondes) cale le début d'une ligne sur le storyboard : le silence est complété avant elle.
"""
import json, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

ep, models = sys.argv[1], sys.argv[2]
spec = json.load(open(f'{ep}/voix.json'))
k = Kokoro(f'{models}/kokoro-v1.0.onnx', f'{models}/voices-v1.0.bin')
sr, out, t, marks = 24000, [], 0.0, []
for line in spec['lines']:
    if 'at' in line and line['at'] - 0.15 > t:
        out.append(np.zeros(int((line['at'] - 0.15 - t) * sr), dtype=np.float32))
        t = line['at'] - 0.15
    spoken = line.get('say', line['text']).replace('IRLY', 'irli').replace('JBR', 'J B R')
    audio, sr = k.create(spoken, voice=spec['voice'], speed=line.get('speed', 1.0), lang=spec['lang'])
    # Trim the model's own leading/trailing silence so pauses are exactly as written.
    nz = np.where(np.abs(audio) > 0.01)[0]
    audio = audio[max(nz[0] - 600, 0): nz[-1] + 1200] if len(nz) else audio
    marks.append({'id': line['id'], 'text': line['text'], 'start': round(t, 3), 'end': round(t + len(audio) / sr, 3)})
    out += [audio, np.zeros(int(line.get('pause', 0.4) * sr), dtype=audio.dtype)]
    t += len(audio) / sr + line.get('pause', 0.4)
lead = np.zeros(int(0.15 * sr), dtype=np.float32)
full = np.concatenate([lead] + out)
for m in marks: m['start'] += 0.15; m['end'] += 0.15
sf.write(f'{ep}/voix.wav', full, sr)
json.dump(marks, open(f'{ep}/voix-lignes.json', 'w'), ensure_ascii=False, indent=1)
print(f'{len(full)/sr:.2f}s', len(marks), 'lignes')
