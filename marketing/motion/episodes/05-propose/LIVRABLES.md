# Épisode 5 V2 — « Et si c'était toi ? »

Format : vertical 1080 × 1920, 30 i/s, 30,6 s. Langue : français. Voix Lise, musique sous la voix, tous les textes en blanc.

## Fichiers

| Livrable | Fichier |
|---|---|
| Vidéo finale | `out/IRLY-Ep05-V2-ProposeTonPlan.mp4` |
| Miniature | `out/IRLY-Ep05-V2-miniature.jpg` |
| Projet source | `src/episodes/Ep05v2.tsx` (composition `Ep05v2-ProposeTonPlan`), gabarit commun `src/v2/Episode.tsx` |
| Voix seule | `episodes/05-propose/voix.wav` et `voix.mp3` |
| Sous-titres | `episodes/05-propose/sous-titres.srt` (deux lignes au plus) |
| Texte de la voix | `episodes/05-propose/voix.json` |

## Déroulé

| Temps | Moment | Image |
|---|---|---|
| 0–5 s | Accroche et identification | Fil « Sorties Dubaï » : « Chaud si quelqu'un organise », « Pareil », sur fond de plage |
| 5–7 s | Identification | Dîner, personne ne se lance |
| 7–9 s | Rupture | « ET SI C'ÉTAIT TOI ? » |
| 9–17 s | Découverte et démo | Le vrai parcours Créer en 4 étapes : Beach-volley, sport, JBR samedi 17:00, 10 places, Créer l'activité, « Publié » |
| 17–22 s | Objection | L'onglet Activités, puis la fiche publiée et « Qui vient » |
| 23–26 s | Émotion | Sept photos de sorties |
| 27–31 s | Conversion | « TON PREMIER PLAN COMMENCE SUR IRLY. », logo, badge App Store |

## Trois variantes d'accroche

| | Texte à l'écran (image 1) | Première phrase de la voix |
|---|---|---|
| A (version montée) | « Quelqu'un organise un truc samedi ? » | Dans tes groupes, personne n'organise jamais rien ? |
| B | Et si c'était toi ? | Et si, cette fois, c'était toi qui lançais le plan ? |
| C | 4 étapes. | Proposer une sortie à Dubaï, ça prend moins d'une minute. |

Pour monter B ou C : changer `hook` dans `voix.json`, régénérer la ligne (Lise via Sume), relancer `tools/voice_assemble.py` puis `tools/words.py`.

## Description TikTok

> Dans tes groupes, tout le monde attend que quelqu'un se lance. Sur IRLY, tu proposes ton activité en 4 étapes : quoi, où, quand, combien de places. Elle est en ligne et les francophones de Dubaï la voient. Gratuit sur iPhone.

## Description Instagram

> Tout le monde est chaud si quelqu'un organise. Et du coup, personne n'organise.
>
> Sur IRLY, tu proposes ton activité en quatre étapes, et elle apparaît dans les activités des francophones de Dubaï.
>
> Gratuit sur iPhone. Lien : getirly.com

## Hashtags (5)

`#Dubai` `#SortirADubai` `#ExpatDubai` `#FrancaisADubai` `#IRLY`

## Points à valider avant publication

- L'activité « Beach volley entre francophones » est un exemple, publiée sur une base simulée ; la fiche finale affiche 1/10 participant (l'organisateur) : aucune inscription n'est simulée.
- Pendant « la voient dans leurs activités », l'onglet Activités montre d'autres activités de démonstration, pas le beach volley.
- Variante C : vérifier le « moins d'une minute » en le chronométrant dans l'app avant de l'utiliser.
- Le badge App Store est redessiné ; le remplacer par le fichier officiel d'Apple avant diffusion payante.
- Musique : même beat que l'épisode 1, licence commerciale à acheter avant publication.

## Reproduire

```
cd marketing/motion
tools/render_chunks.sh Ep05v2-ProposeTonPlan 918 out/IRLY-Ep05-V2-ProposeTonPlan.mp4
```

Captures de l'app : `public/app3/` (app réelle, données de démonstration servies par des réponses simulées, aucune écriture en base).
