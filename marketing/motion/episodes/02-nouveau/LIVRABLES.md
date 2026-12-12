# Épisode 2 V2 — « 2 semaines. 0 ami. »

Format : vertical 1080 × 1920, 30 i/s, 36,7 s. Langue : français. Voix Lise, musique sous la voix, tous les textes en blanc.

## Fichiers

| Livrable | Fichier |
|---|---|
| Vidéo finale | `out/IRLY-Ep02-V2-NouveauADubai.mp4` |
| Miniature | `out/IRLY-Ep02-V2-miniature.jpg` |
| Projet source | `src/episodes/Ep02v2.tsx` (composition `Ep02v2-NouveauADubai`), gabarit commun `src/v2/Episode.tsx` |
| Voix seule | `episodes/02-nouveau/voix.wav` et `voix.mp3` |
| Sous-titres | `episodes/02-nouveau/sous-titres.srt` (deux lignes au plus) |
| Texte de la voix | `episodes/02-nouveau/voix.json` |

## Déroulé

| Temps | Moment | Image |
|---|---|---|
| 0–5 s | Accroche | Arrivée de nuit, le seul fil de discussion est celui de l'agent immobilier |
| 5–8 s | Identification | Trois plans : le boulot, l'appart, la salle |
| 8–11 s | Identification | Mardi 22:14, seul sur la promenade |
| 11–12 s | Rupture | « 2 SEMAINES. 0 AMI. » |
| 12–22 s | Découverte et démo | Logo, liste des activités : running à Kite Beach, football, restaurant à la Marina ; la carte sort de l'écran devant sa photo |
| 22–28 s | Objection | Fiche d'une activité, Rejoindre, confirmation, Ouvrir le chat, le chat, puis « Qui vient » |
| 28–33 s | Émotion | Sept photos de sorties à Dubaï |
| 33–37 s | Conversion | « NOUVEAU À DUBAÏ ? TES PREMIERS PLANS SONT SUR IRLY. », logo, badge App Store |

## Trois variantes d'accroche

| | Texte à l'écran (image 1) | Première phrase de la voix |
|---|---|---|
| A (version montée) | Fil « Karim · Agent immobilier » | Arrivé à Dubaï il y a deux semaines… et ton seul contact, c'est ton agent immobilier ? |
| B | « Bienvenue à Dubaï ! » | Ton premier week-end à Dubaï, tu le passes avec qui ? |
| C | 2 semaines. 0 ami. | Nouveau à Dubaï ? Voilà comment je me suis fait mes premiers potes. |

Pour monter B ou C : changer `hook` dans `voix.json`, régénérer la ligne (Lise via Sume), relancer `tools/voice_assemble.py` puis `tools/words.py`.

## Description TikTok

> Nouveau à Dubaï et personne à appeler le soir ? Sur IRLY, les francophones de Dubaï proposent des sorties : running, foot, resto. Tu rejoins même seul, le chat s'ouvre. Gratuit sur iPhone.

## Description Instagram

> Le boulot, l'appart, la salle. Et le soir, tu scrolles.
>
> IRLY, c'est l'app des francophones qui vivent à Dubaï : des activités avec une heure, un lieu et des places. Tu rejoins même si tu ne connais personne, le chat de l'activité s'ouvre, tu dis bonjour.
>
> Gratuit sur iPhone. Lien : getirly.com

## Hashtags (5)

`#Dubai` `#NouveauADubai` `#ExpatDubai` `#FrancaisADubai` `#IRLY`

## Points à valider avant publication

- Les activités, le fil de l'agent immobilier et le chat sont des exemples (données de démonstration), indiqués à l'écran pendant l'app.
- La voix dit « un foot ce soir ? » ; la carte de démonstration affiche un match le samedi à 21:00.
- La fiche ouverte pour « Tu rejoins » est celle du padel (seule fiche capturée), pas celle du restaurant.
- Le badge App Store est redessiné ; le remplacer par le fichier officiel d'Apple avant diffusion payante.
- Musique : même beat que l'épisode 1, licence commerciale à acheter avant publication.

## Reproduire

```
cd marketing/motion
tools/render_chunks.sh Ep02v2-NouveauADubai 1102 out/IRLY-Ep02-V2-NouveauADubai.mp4
```
