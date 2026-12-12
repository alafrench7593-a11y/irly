# Épisode 3 V2 — « Entre filles. En confiance. »

Format : vertical 1080 × 1920, 30 i/s, 33,3 s. Langue : français. Voix Lise, musique sous la voix, tous les textes en blanc.

## Fichiers

| Livrable | Fichier |
|---|---|
| Vidéo finale | `out/IRLY-Ep03-V2-IRLYGirl.mp4` |
| Miniature | `out/IRLY-Ep03-V2-miniature.jpg` |
| Projet source | `src/episodes/Ep03v2.tsx` (composition `Ep03v2-IRLYGirl`), gabarit commun `src/v2/Episode.tsx` |
| Voix seule | `episodes/03-girl/voix.wav` et `voix.mp3` |
| Sous-titres | `episodes/03-girl/sous-titres.srt` (deux lignes au plus) |
| Texte de la voix | `episodes/03-girl/voix.json` |

## Déroulé

| Temps | Moment | Image |
|---|---|---|
| 0–3 s | Accroche | Dîner de nuit face au Burj Khalifa |
| 4–7 s | Identification | Bannières de messages lourds venus de grands groupes mixtes (illustration, pas l'app) |
| 7–9 s | Identification | Seule sur le front de mer |
| 9–10 s | Rupture | « ENTRE FILLES. EN CONFIANCE. » |
| 10–21 s | Découverte et démo | Accueil, puis l'espace IRLY Girl ; sorties entre filles : beach day à JBR, brunch, pilates au lever du soleil |
| 21–25 s | Objection | Fiche « Beach day entre filles », participantes, Rejoindre, puis la communauté IRLY Girl et son bouton Chat |
| 26–29 s | Émotion | Sept photos de sorties entre filles |
| 29–33 s | Conversion | « TES SORTIES ENTRE FILLES SONT SUR IRLY GIRL. », logo, badge App Store |

## Trois variantes d'accroche

| | Texte à l'écran (image 1) | Première phrase de la voix |
|---|---|---|
| A (version montée) | Dîner de nuit à Dubaï | Tu veux sortir à Dubaï… mais pas forcément avec n'importe qui ? |
| B | « T'es seule ce soir ? » | Ce message, tu le reçois combien de fois par semaine ? |
| C | Entre filles. En confiance. | Les filles, ce coin de l'app est rien que pour vous. |

Pour monter B ou C : changer `hook` dans `voix.json`, régénérer la ligne (Lise via Sume), relancer `tools/voice_assemble.py` puis `tools/words.py`.

## Description TikTok

> Sortir à Dubaï, mais entre filles. Sur IRLY, l'espace IRLY Girl réunit des sorties entre filles : beach day à JBR, brunch, pilates au lever du soleil. Tu rejoins, tu fais connaissance dans le chat. Gratuit sur iPhone.

## Description Instagram

> Les groupes mixtes, les messages bizarres, les plans que t'oses pas rejoindre seule.
>
> Dans IRLY, l'espace IRLY Girl est réservé aux filles : des sorties avec une heure, un lieu et des places, entre filles.
>
> Gratuit sur iPhone. Lien : getirly.com

## Hashtags (5)

`#Dubai` `#DubaiGirls` `#FrancaisesADubai` `#ExpatDubai` `#IRLY`

## Points à valider avant publication

- Les activités, les participantes et les bannières de messages sont des exemples ; la mention « Démonstration » est à l'écran pendant l'app.
- La voix dit « un brunch à la Marina » : vérifier le lieu affiché sur la carte de démonstration « Brunch entre filles ».
- « Tu fais connaissance dans le chat » montre la communauté IRLY Girl « New in Dubai » et son bouton Chat (capture avec le bandeau « Démo · rien n'est enregistré »), pas le chat de l'activité.
- Vérifier la règle d'accès réelle d'IRLY Girl avant d'écrire « réservé aux filles » dans les légendes.
- Le badge App Store est redessiné ; le remplacer par le fichier officiel d'Apple avant diffusion payante.
- Musique : même beat que l'épisode 1, licence commerciale à acheter avant publication.

## Reproduire

```
cd marketing/motion
tools/render_chunks.sh Ep03v2-IRLYGirl 999 out/IRLY-Ep03-V2-IRLYGirl.mp4
```

Captures de l'app : `public/app3/` (app réelle, données de démonstration servies par des réponses simulées, aucune écriture en base).
