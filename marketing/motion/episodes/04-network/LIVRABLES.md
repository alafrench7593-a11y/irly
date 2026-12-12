# Épisode 4 V2 — « 500 contacts. 0 rencontre. »

Format : vertical 1080 × 1920, 30 i/s, 35,3 s. Langue : français. Voix Lise, musique sous la voix, tous les textes en blanc.

## Fichiers

| Livrable | Fichier |
|---|---|
| Vidéo finale | `out/IRLY-Ep04-V2-Networking.mp4` |
| Miniature | `out/IRLY-Ep04-V2-miniature.jpg` |
| Projet source | `src/episodes/Ep04v2.tsx` (composition `Ep04v2-Networking`), gabarit commun `src/v2/Episode.tsx` |
| Voix seule | `episodes/04-network/voix.wav` et `voix.mp3` |
| Sous-titres | `episodes/04-network/sous-titres.srt` (deux lignes au plus) |
| Texte de la voix | `episodes/04-network/voix.json` |

## Déroulé

| Temps | Moment | Image |
|---|---|---|
| 0–4 s | Accroche | Bureau avec vue sur Dubaï |
| 4–6 s | Identification | Trois messages envoyés, « vu il y a 3 jours », sans réponse (illustration, pas l'app) |
| 6–9 s | Identification | Afterwork de nuit |
| 9–10 s | Rupture | « 500 CONTACTS. 0 RENCONTRE. » |
| 10–21 s | Découverte et démo | IRLY Network ; une fondatrice, une freelance, un investisseur ; profil de Camille et « Pourquoi vous rencontrer » |
| 22–26 s | Objection | Faire connaissance, « Demande envoyée », puis la fiche « Café entrepreneurs » à Business Bay |
| 27–30 s | Émotion | Sept photos de soirées et de rooftops |
| 31–35 s | Conversion | « TON RÉSEAU À DUBAÏ COMMENCE SUR IRLY. », logo, badge App Store |

## Trois variantes d'accroche

| | Texte à l'écran (image 1) | Première phrase de la voix |
|---|---|---|
| A (version montée) | Bureau avec vue sur Dubaï | T'es venu à Dubaï pour faire du business… mais tu connais qui, ici ? |
| B | « Vu il y a 3 jours » | Combien de tes messages de prospection sont restés sans réponse ce mois-ci ? |
| C | 500 contacts. 0 rencontre. | À Dubaï, ton réseau se fait autour d'un café. |

Pour monter B ou C : changer `hook` dans `voix.json`, régénérer la ligne (Lise via Sume), relancer `tools/voice_assemble.py` puis `tools/words.py`.

## Description TikTok

> 500 contacts, 0 rencontre ? Sur IRLY Network, tu découvres les pros francophones de Dubaï : fondateurs, freelances, investisseurs. Tu vois ce qu'ils font et ce qu'ils cherchent, tu envoies une demande ou tu les retrouves à un café entrepreneurs. Gratuit sur iPhone.

## Description Instagram

> Des messages sans réponse, des afterworks où tu parles à personne.
>
> IRLY Network, c'est l'espace pro d'IRLY : les profils des francophones qui construisent quelque chose à Dubaï, et des rencontres pro avec une heure et un lieu.
>
> Gratuit sur iPhone. Lien : getirly.com

## Hashtags (5)

`#Dubai` `#BusinessDubai` `#EntrepreneurDubai` `#FrancaisADubai` `#IRLY`

## Points à valider avant publication

- Les profils (Camille, Nadia, Julien), le pourcentage d'affinité et le café entrepreneurs sont des exemples ; la mention « Démonstration » est à l'écran.
- La voix cite LinkedIn par son nom, sans montrer son interface ; à retirer si tu préfères ne pas citer de marque.
- Le badge App Store est redessiné ; le remplacer par le fichier officiel d'Apple avant diffusion payante.
- Musique : même beat que l'épisode 1, licence commerciale à acheter avant publication.

## Reproduire

```
cd marketing/motion
tools/render_chunks.sh Ep04v2-Networking 1059 out/IRLY-Ep04-V2-Networking.mp4
```

Captures de l'app : `public/app3/` et `public/app2/` (app réelle, données de démonstration servies par des réponses simulées, aucune écriture en base).
