# Épisode 1 — « 12 groupes. 0 plan. »

Format : vertical 1080 × 1920, 30 i/s, environ 38 s. Langue : français.

## Fichiers

| Livrable | Fichier |
|---|---|
| Vidéo finale | `out/IRLY-Ep01-GroupesWhatsApp.mp4` |
| Projet source | `src/episodes/Ep01.tsx` (composition `Ep01-GroupesWhatsApp`) |
| Voix seule | `episodes/01-groupes-whatsapp/voix.wav` et `voix.mp3` |
| Sous-titres | `episodes/01-groupes-whatsapp/sous-titres.srt` (calés au mot près, mêmes coupures que la vidéo) |
| Miniature | `out/IRLY-Ep01-miniature.jpg` (composition `Thumb01`) |
| Texte de la voix | `episodes/01-groupes-whatsapp/voix.json` |

## Arc de l'épisode

1. 0–8 s : la boucle. Douze groupes, un message « on se fait un truc ce week-end ? », tout le monde répond, personne ne fixe l'heure ni le lieu. Palette froide et sombre.
2. 8–20 s : le vide. Le samedi arrive, l'agenda est vide. La vérité : un plan sans date n'est pas un plan.
3. 20–30 s : la découverte. Une lentille Liquid Glass ouvre sur les vrais écrans de l'app : une activité avec heure, lieu et places, le bouton Rejoindre, l'ajout au calendrier, le chat de l'activité.
4. 30–38 s : la liberté. Le rendez-vous à JBR, puis des moments réels, puis l'écran final.

Les écrans de l'app sont de vraies captures de l'application, alimentées par des données de démonstration ; la vidéo l'indique à l'écran.

## Trois variantes d'accroche

Chaque variante change la première phrase et le titre affiché à la première image. Le reste du montage ne change pas.

| | Texte à l'écran (image 1) | Première phrase de la voix |
|---|---|---|
| A (version montée) | 12 groupes. Combien de plans ? | Tu es dans douze groupes WhatsApp à Dubaï. |
| B | « On se fait un truc ce week-end ? » | Ce message, tu l'as lu combien de fois ce mois-ci ? |
| C | Ton agenda du samedi : vide. | Douze groupes WhatsApp, et ton samedi est encore vide. |

Pour monter B ou C : changer `hook` dans `voix.json`, relancer `tools/voice_kokoro.py` puis `tools/words.py`, et le titre du plan A dans `Ep01.tsx`.

## Description TikTok

> 12 groupes WhatsApp. 0 plan fixé. Sur IRLY, une activité à Dubaï a déjà une heure, un lieu et un nombre de places : tu rejoins, c'est dans ton calendrier, et le chat s'ouvre avec les inscrits. Gratuit sur iPhone.

## Description Instagram

> Tout le monde répond « grave ! ». Personne ne fixe l'heure.
>
> IRLY propose des activités à Dubaï qui ont déjà une heure, un lieu et un nombre de places. Tu appuies sur Rejoindre : l'activité s'ajoute à ton calendrier et le chat s'ouvre avec les autres inscrits.
>
> Gratuit sur iPhone (Android bientôt). Lien : getirly.com

## Hashtags (5)

`#Dubai` `#DubaiLife` `#ExpatDubai` `#NouveauADubai` `#IRLY`

## Ce que la vidéo ne dit pas, volontairement

- Aucun nombre d'utilisateurs, aucun avis, aucune note.
- Aucune promesse qu'une activité sera complète : la vidéo montre « 4 / 12 places » puis « 5 / 12 ».
- Android n'est pas disponible : seul l'iPhone est annoncé.

## Reproduire

```
cd marketing/motion
npm install
npx remotion studio src/index.ts             # éditer en direct
npx remotion render src/index.ts Ep01-GroupesWhatsApp out/IRLY-Ep01-GroupesWhatsApp.mp4 --codec=h264 --crf=18
npx remotion still src/index.ts Thumb01 out/IRLY-Ep01-miniature.jpg
```

Voix : `python3 tools/voice_kokoro.py episodes/01-groupes-whatsapp <dossier des modèles Kokoro>` (kokoro-onnx, licence Apache 2.0), puis `python3 tools/words.py episodes/01-groupes-whatsapp` pour les temps des mots, puis `node` sur `tools/srt.ts` (via esbuild) pour le `.srt`. Sons et nappe : `python3 tools/sound.py episodes/01-groupes-whatsapp public/ep01` (synthèse maison, aucun échantillon tiers).
