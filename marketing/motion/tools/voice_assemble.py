"""Assemble a voice-over from one recorded or generated file per line (any TTS, or a real voice).

usage : python3 tools/voice_assemble.py episodes/<ep> <folder of 00.wav, 01.wav… in voix.json order>
Same placement rules as voice_kokoro.py: « at » pins a line on the storyboard, « pause » follows it.
Writes <ep>/voix.wav and <ep>/voix-lignes.json.
"""
import json, sys, numpy as np, soundfile as sf

ep, src = sys.argv[1], sys.argv[2]
spec = json.load(open(f'{ep}/voix.json'))
sr, out, t, marks = None, [], 0.0, []
for i, line in enumerate(spec['lines']):
    audio, r = sf.read(f'{src}/{i:02d}.wav', dtype='float32')
    if audio.ndim > 1: audio = audio.mean(axis=1)
    sr = sr or r
    assert r == sr, 'all lines must share one sample rate'
    if 'at' in line:
        assert line['at'] >= t - 1e-6, f"{line['id']} would start before the previous line ends ({t:.2f}s)"
        out.append(np.zeros(int((line['at'] - t) * sr), dtype=np.float32))
        t = line['at']
    nz = np.where(np.abs(audio) > 0.01)[0]
    audio = audio[max(nz[0] - int(0.02 * sr), 0): nz[-1] + int(0.05 * sr)] if len(nz) else audio
    marks.append({'id': line['id'], 'text': line['text'], 'start': round(t, 3), 'end': round(t + len(audio) / sr, 3)})
    pause = line.get('pause', 0.4)
    out += [audio, np.zeros(int(pause * sr), dtype=np.float32)]
    t += len(audio) / sr + pause
full = np.concatenate(out)
sf.write(f'{ep}/voix.wav', full, sr)
json.dump(marks, open(f'{ep}/voix-lignes.json', 'w'), ensure_ascii=False, indent=1)
print(f'{len(full)/sr:.2f}s', len(marks), 'lignes')
for m in marks: print(m['id'], m['start'], m['end'])
