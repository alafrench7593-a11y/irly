# QA : 10 carrousels d'acquisition Dubaï (collection s03)

Style : direction « lux » déjà utilisée pour les publications Metricool (collections s01 et s02). Fond noir, titres en Instrument Serif, photos de Dubaï, captures réelles de l'app et CTA blanc en slide 6. Textes repris du brief.

## Contrôles automatiques (studio/build.mjs)
- 120 slides rendues (10 x 6, Instagram 1080x1350 et TikTok 1080x1920) : aucun texte hors zone sûre, aucun débordement, 25 mots maximum par slide.
- Typographie française : espaces insécables avant ? ! : ; et à l'intérieur des guillemets.
- Planche contact relue visuellement pour chaque série.

## Scores (auto-évaluation, sur 100)
Critères : hook (20), clarté d'une idée par slide (20), cohérence visuelle (20), CTA relié à une action réelle (20), exactitude produit (20).

| Série | Score | Remarque |
| --- | --- | --- |
| ep01 Premier week-end | 90 | |
| ep02 Groupe jamais vu | 90 | |
| ep03 IRLY Network | 88 | Photo slide 1 assez claire, titre long sur 3 lignes |
| ep04 IRLY Girl | 89 | Slide 2 : photo de plats, pas de personne |
| ep05 Padel | 88 | Capture « detail-padel » : exemple d'activité réelle, marquée Démonstration |
| ep06 La ligue dxb | 80 | Bloquant : communauté non vérifiée dans le code (voir plus bas) |
| ep07 Remote worker | 87 | Photos déjà utilisées dans ep01 |
| ep08 Ami qui part | 88 | |
| ep09 Juste un café | 88 | |
| ep10 Couple expatrié | 88 | |

Neuf séries sur dix dépassent 85. La série ep06 reste sous le seuil tant que « La ligue dxb » n'est pas confirmée.

## À vérifier avant publication
- **ep06** : « La ligue dxb » n'apparaît pas dans le code de l'app. Confirmer le nom exact de la communauté et son mode d'accès. La capture de la slide 4 montre l'écran Activités, pas la communauté elle-même. Les mentions CR7 et Ramos citent des personnalités réelles sur le ton de l'humour : à valider.
- **Recherche Voice of Customer** : non faite. Reddit est bloqué par le réseau de la session (voir research.md). Les hypothèses de persona viennent du brief.
- **CTA lux** : la mention « Gratuit sur iPhone · Pas une appli de rencontre » est celle des collections déjà publiées. La gratuité vient du fondateur et n'est pas tracée dans le code (seo/context.md).
- **Photos** : celles de `assets/photos`, déjà utilisées en s02. Certaines reviennent d'une série à l'autre.

## Publication
Rien n'est publié ni programmé. Le fichier publishing-plan.csv propose un créneau par jour à partir du 26/12, au statut « à valider ».

## Coût
0 $. Aucune génération d'image ni appel payant : rendu local (HTML, Playwright) avec des photos et captures existantes.
