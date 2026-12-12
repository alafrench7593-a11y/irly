"""Prépare les photos de Dubaï d'IRLY pour le plein écran 9:16.

usage : python3 tools/prep_photos.py
Recadre chaque photo de site/img/own en 9:16 (avec 10 % de marge pour les
mouvements de caméra), l'agrandit en Lanczos et l'accentue légèrement.
Écrit public/img2/<nom>.jpg en 1188 × 2112.
"""
import os
from PIL import Image, ImageFilter

SRC = '../../site/img/own'
OUT = 'public/img2'
# nom : point d'intérêt horizontal (0 = gauche, 1 = droite) pour le recadrage.
PICKS = {
    'burjNight': 0.5, 'skylineGirl': 0.5, 'promenadeGirl': 0.35, 'nightDinner': 0.5,
    'newcomerGirl': 0.5, 'marinaYachtGirl': 0.5, 'padelMix': 0.5, 'padelGirl': 0.5,
    'brunchGirl': 0.5, 'girlsOut': 0.5, 'beachClubGirl': 0.4, 'networkingGirl': 0.5,
    'runMix': 0.5, 'dinnerMix': 0.5, 'beachMix': 0.5, 'footballMix': 0.5, 'bikeGirl': 0.5,
    'kiteBeach': 0.5, 'yachtGirl': 0.5, 'desertSunsetGirl': 0.5, 'buggyMix': 0.5,
    'burjArabSunset': 0.5, 'swimMix': 0.5, 'runGirl': 0.5, 'restaurantGirl': 0.5,
    'waterfrontGirl': 0.4, 'burjPortraitGirl': 0.5, 'desertGirl': 0.5, 'dinnerView': 0.5,
}
W, H = 1188, 2112
os.makedirs(OUT, exist_ok=True)
for name, fx in PICKS.items():
    hd = f'{SRC}/{name}-hd.jpg'
    im = Image.open(hd if os.path.exists(hd) else f'{SRC}/{name}-1200.jpg').convert('RGB')
    w, h = im.size
    # Recadrage 9:16 autour du point d'intérêt.
    if w / h > W / H:
        cw = round(h * W / H)
        x = min(max(round(fx * w - cw / 2), 0), w - cw)
        im = im.crop((x, 0, x + cw, h))
    else:
        ch = round(w * H / W)
        y = (h - ch) // 2
        im = im.crop((0, y, w, y + ch))
    up = im.width < W
    im = im.resize((W, H), Image.LANCZOS)
    if up:
        im = im.filter(ImageFilter.UnsharpMask(radius=2.2, percent=55, threshold=2))
    im.save(f'{OUT}/{name}.jpg', quality=90, optimize=True)
print(len(PICKS), 'photos')
