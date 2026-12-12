"""Minutage mot à mot de la voix off (faster-whisper), pour les sous-titres.

usage : python3 tools/words.py episodes/<ep>
Lit voix.wav et voix-lignes.json, écrit sous-titres.json (mots du texte écrit, calés sur
les temps reconnus) et affiche la transcription pour contrôler la diction.
"""
import json, re, sys, unicodedata
from faster_whisper import WhisperModel

ep = sys.argv[1]
lines = json.load(open(f'{ep}/voix-lignes.json'))
model = WhisperModel('small', device='cpu', compute_type='int8')
import numpy as np, soundfile as sf
audio, sr = sf.read(f'{ep}/voix.wav', dtype='float32')
audio = np.interp(np.arange(0, len(audio), sr / 16000), np.arange(len(audio)), audio).astype('float32')
segs, _ = model.transcribe(audio, language='fr', word_timestamps=True, beam_size=5)
heard = [w for s in segs for w in s.words]
print('ENTENDU :', ''.join(w.word for w in heard).strip())
norm = lambda x: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', x.lower()).encode('ascii', 'ignore').decode())
out = []
for ln in lines:
    words = ln['text'].split()
    inside = [w for w in heard if w.start >= ln['start'] - 0.25 and w.end <= ln['end'] + 0.35]
    total = sum(len(norm(w)) or 1 for w in words)
    # Written words keep their spelling; times come from the recognised words of the same line
    # when the counts match, else they are shared out by length across the line.
    # Align the written words on the recognised ones (difflib); a written word with no
    # match takes the time between its neighbours, shared by length.
    import difflib
    a = [norm(w) for w in words]
    b = [norm(w.word) for w in inside]
    times = [None] * len(words)
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            times[blk.a + k] = (inside[blk.b + k].start, inside[blk.b + k].end)
    i = 0
    while i < len(words):
        if times[i] is not None:
            i += 1
            continue
        j = i
        while j < len(words) and times[j] is None:
            j += 1
        t0 = times[i - 1][1] if i > 0 else ln['start']
        t1 = times[j][0] if j < len(words) else ln['end']
        span = sum(len(a[k]) or 1 for k in range(i, j))
        t = t0
        for k in range(i, j):
            d = max(0.06, (t1 - t0)) * (len(a[k]) or 1) / span
            times[k] = (t, t + d)
            t += d
        i = j
    out.append({'id': ln['id'], 'start': ln['start'], 'end': ln['end'], 'words': [{'w': w, 's': round(a, 3), 'e': round(b, 3)} for w, (a, b) in zip(words, times)], 'matched': sum(1 for x in a if x in b)})
json.dump(out, open(f'{ep}/sous-titres.json', 'w'), ensure_ascii=False, indent=1)
print('mots calés sur la reconnaissance :', sum(o['matched'] for o in out), '/', sum(len(o['words']) for o in out))
