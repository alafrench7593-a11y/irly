# Épisode 1 V2 — « 12 groupes. 0 plan. »

Format : vertical 1080 × 1920, 30 i/s, 41 s. Langue : français. Musique sous la voix (baissée quand elle parle, coupée sur la rupture).

## Fichiers

| Livrable | Fichier |
|---|---|
| Vidéo finale | `out/IRLY-Ep01-V2-GroupesWhatsApp.mp4` |
| Projet source | `src/episodes/Ep01v2.tsx` (composition `Ep01v2-GroupesWhatsApp`) |
| Composants V2 réutilisables | `src/v2/` : `Photo`, `PhonePro`, `Capture`, `Subtitles`, `Kit` (notifications, fil de discussion, titres, badge, mention Démonstration) |
| Voix seule | `episodes/01-v2/voix.wav` et `voix.mp3` |
| Sous-titres | `episodes/01-v2/sous-titres.srt` (mêmes coupures que la vidéo, deux lignes au plus) |
| Texte de la voix | `episodes/01-v2/voix.json` |
| Captures de l'app | `public/app2/` (données de démonstration, mention « Démonstration » à l'écran) |
| Photos | `public/img2/` (photos IRLY, recadrées en 9:16) |

## Déroulé

| Temps | Moment | Image |
|---|---|---|
| 0–4 s | Accroche | Burj Khalifa de nuit, douze groupes qui notifient |
| 4–9 s | Identification | Fil « Brunch Club » : « Grave ! », « Chaud ! », puis samedi 21:47, seul |
| 9–11 s | Rupture | « 12 GROUPES. 0 PLAN. » |
| 11–17 s | Découverte | Logo, iPhone devant la Marina, la liste des activités défile |
| 17–24 s | Démo | Padel, café entrepreneurs, sortie entre filles (IRLY Girl), networking, communautés ; la photo de chaque activité derrière le téléphone |
| 24–31 s | Objection | Fiche padel, « Qui vient », Rejoindre, confirmation, Ouvrir le chat, le chat, puis Créer |
| 31–37 s | Émotion | Douze photos de vie à Dubaï |
| 37–41 s | Conversion | Phrase finale, logo, badge App Store, accueil de l'app |

Environ 20 s de l'app à l'écran (11 à 31 s). Une photo de Dubaï est visible derrière presque chaque plan.

## Trois variantes d'accroche

| | Texte à l'écran (image 1) | Première phrase de la voix |
|---|---|---|
| A (version montée) | Notifications de douze groupes | T'es dans douze groupes WhatsApp de Français à Dubaï… mais ce soir, tu sors avec qui ? |
| B | « On fait quelque chose ce week-end ? » | Ce message, tu l'as lu combien de fois ce mois-ci ? |
| C | Samedi, 21:47. | Samedi soir, douze groupes, et t'es encore chez toi. |

Pour monter B ou C : changer `hook` dans `voix.json`, relancer `tools/voice_kokoro.py` puis `tools/words.py`.

## Description TikTok

> 12 groupes WhatsApp, 0 plan. Sur IRLY, les francophones de Dubaï proposent des sorties avec une heure et un lieu : padel, café entrepreneurs, sortie entre filles, safari. Tu rejoins, le chat s'ouvre. Gratuit sur iPhone.

## Description Instagram

> Tout le monde est chaud. Personne ne fixe de date.
>
> IRLY, c'est l'app des francophones qui vivent à Dubaï : des activités avec une heure, un lieu et des places. Tu rejoins même si tu ne connais personne, ou tu proposes la tienne.
>
> Gratuit sur iPhone. Lien : getirly.com

## Hashtags (5)

`#Dubai` `#DubaiLife` `#ExpatDubai` `#FrancaisADubai` `#IRLY`

## Points à valider avant publication

- Les activités montrées sont des exemples (données de démonstration), indiqués à l'écran.
- « 6 000 kilomètres » : Paris–Dubaï fait environ 5 200 km à vol d'oiseau.
- Le badge App Store est redessiné ; le remplacer par le fichier officiel d'Apple avant diffusion payante.
- Voix de synthèse : Lise (Sonic 3.6, via Sume), assemblée par `tools/voice_assemble.py`.
- Musique : beat « SERE » (Afrobeat x Afroswing type beat), fourni à part, non versionné. Acheter une licence commerciale (lease) au producteur avant publication.

## Reproduire

```
cd marketing/motion
npm install
npx remotion studio src/index.ts
tools/render_chunks.sh Ep01v2-GroupesWhatsApp 1230 out/IRLY-Ep01-V2-GroupesWhatsApp.mp4
```

Voix : `python3 tools/voice_kokoro.py episodes/01-v2 <modèles Kokoro>`, puis `python3 tools/words.py episodes/01-v2`. Sons : `python3 tools/sfx.py public/ep01v2 <modèles Kokoro>`. Photos : `python3 tools/prep_photos.py`. SRT : `tools/srt2.ts` (via esbuild en cjs).
