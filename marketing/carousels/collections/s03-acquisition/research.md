# Recherche S03 acquisition : sources, VOC, alternatives et règles marketing

Date de consultation : 2026-12-22 (UTC).
Périmètre : 10 carrousels Instagram et TikTok Photo Mode pour IRLY à Dubaï (brief, sections 1, 2 et 7).
Statut général : la recherche Voice of Customer n'a pas pu être faite. Tout ce qui suit sur les attentes du public est une hypothèse éditoriale tirée du brief, pas un constat. Aucune citation, aucun pseudo et aucun chiffre ne figurent ici.

## 1. Sources consultées ou bloquées

### 1.1 Documents internes

| Source | Statut | Usage |
| --- | --- | --- |
| Brief `IRLY_10_Carrousels_Prompt_Claude.md`, sections 1, 2 et 7 | lu | consignes, liste des URLs, méthode de contrôle |
| `seo/context.md` (faits lus dans le code le 12 novembre 2026, App Store ajouté le 15 novembre 2026) | lu | seule source des faits produit |
| `src/i18n/fr.ts` (recherche ciblée) | lu partiellement | vérifier « ligue dxb » et quelques libellés français |

### 1.2 Dépôt coreyhaines31/marketingskills

| Accès | Statut |
| --- | --- |
| `gh api repos/coreyhaines31/marketingskills/contents/...` | refusé (HTTP 403 : accès GitHub API non activé pour ce dépôt dans cette session) |
| `raw.githubusercontent.com/coreyhaines31/marketingskills/main/README.md` | accessible (HTTP 200) |
| Lecture : clone superficiel en lecture seule dans le répertoire temporaire de session, rien installé, aucun réglage global modifié | commit `52e78c716af775e50b80f72025413872aa0b09b5` du 21 décembre 2026 |

Le nom historique `social-content` correspond aujourd'hui à `social` (table de correspondance dans `VERSIONS.md`). Les 14 skills demandées existent sous leur nom actuel. Détail des règles retenues en section 6.

### 1.3 Reddit (section 2 du brief)

Une seule requête HTTP simple par URL. Les 13 ont échoué au niveau du proxy réseau de la session (`connect_rejected`, HTTP 403 : hôte www.reddit.com non autorisé). Aucun contournement tenté : ni miroir, ni cache tiers, ni scraping, ni API alternative.

| # | URL | Sujet annoncé par le brief | Statut |
| --- | --- | --- | --- |
| 1 | https://www.reddit.com/r/OnlyInDubai/comments/1ybxa7s/new_expat_in_dubai_how_do_you_actually_meet_people/ | nouvel expatrié, longues journées, cercles difficiles à intégrer | bloqué |
| 2 | https://www.reddit.com/r/dubai/comments/1qxqdjf/super_lonely_but_doing_well_in_dubai/ | télétravail, couple, solitude | bloqué |
| 3 | https://www.reddit.com/r/UAE/comments/1kddh2d/feeling_alone_in_dubai_after_7_years_where_do/ | contacts superficiels, amis qui partent ou changent de vie | bloqué |
| 4 | https://www.reddit.com/r/dubai/comments/1mf4tfa/ | anniversaire, amitiés féminines | bloqué |
| 5 | https://www.reddit.com/r/WomenInUAE/comments/1x1qqz8/27f_and_looking_for_female_friends_in_dubai/ | amitiés féminines autour d'activités, cafés, balades | bloqué |
| 6 | https://www.reddit.com/r/UAEYoungAdults/comments/1ws8pkg/23f_looking_for_female_friends_in_dubai/ | amitiés réelles plutôt que conversations virtuelles | bloqué |
| 7 | https://www.reddit.com/r/UAE/comments/1w2ulvb/where_in_dubai_do_people_actually_talk_business/ | networking sans argumentaire commercial | bloqué |
| 8 | https://www.reddit.com/r/dubai/comments/1xyjrfs/football_in_dubai_questions/ | trouver des matchs de football | bloqué |
| 9 | https://www.reddit.com/r/dubai/comments/1fbq77v/ | partenaires de padel | bloqué |
| 10 | https://www.reddit.com/r/UAE/comments/1uoyz23/anyone_else_outgrown_the_loud_dubai_social_scene/ | alternatives aux sorties bruyantes | bloqué |
| 11 | https://www.reddit.com/r/DubaiCentral/comments/1m68ymh/ | départs d'amis | bloqué |
| 12 | https://www.reddit.com/r/dubai/comments/msxtc0 | des amitiés durables existent aussi (point de vue contradictoire) | bloqué |
| 13 | https://www.reddit.com/r/OnlyInDubai/comments/1xbhvza/new_to_dubai_or_just_looking_to_meet_some_new/ | activités simples, rencontres sans pression | bloqué |

### 1.4 Commentaires publics Instagram et TikTok

Non consultés : aucun outil officiel de lecture n'est disponible dans cette session, et le brief exclut le scraping. Limite à lever par une lecture manuelle par l'équipe, ou via Metricool si connecté, avec reformulation et sans pseudo.

### 1.5 Conséquences pour la production

- Aucun signal VOC vérifié. Selon la skill customer-research, chaque thème ci-dessous a une confiance **faible** (source unique : le brief, qui résume lui-même des fils non relus ici).
- Les scénarios des slides restent des fictions éditoriales assumées, pas des témoignages.
- À faire avant publication : lecture humaine des 13 fils depuis un réseau autorisé, puis mise à jour de ce fichier (problème, objection, contexte, scénario, date), sans copier de témoignage mot pour mot.

## 2. Thèmes VOC : hypothèses issues du brief

Formulation : « On suppose que… ». Aucune n'est un constat. Série associée selon la numérotation du brief.

| # | Hypothèse | Contexte concret supposé | Série | Fil d'origine (non lu) | Confiance |
| --- | --- | --- | --- | --- | --- |
| H1 | Un nouvel arrivant à Dubaï a de longues journées de travail et ne sait pas par où entrer dans des cercles déjà formés. | premier week-end, agenda vide, collègues déjà installés | 01 | #1, #13 | faible |
| H2 | Les groupes de discussion entre amis produisent beaucoup de messages et peu de rencontres réelles. | plan proposé, reporté, puis oublié | 02 | déduit du brief (série 02) | faible |
| H3 | Les gens veulent parler métier sans subir un argumentaire commercial. | événements où chacun vend quelque chose | 03 | #7 | faible |
| H4 | Des femmes cherchent des amies pour des choses simples : café, balade, activité, anniversaire. | envie d'un cadre entre femmes | 04 | #4, #5, #6 | faible |
| H5 | Il manque souvent un joueur pour compléter une partie de padel. | réservation de terrain à trois | 05 | #9 | faible |
| H6 | Trouver un match de football régulier passe par le bouche à oreille. | envie de jouer chaque semaine sans connaître d'équipe | 06 | #8 | faible |
| H7 | Le télétravail isole, même quand la vie va bien par ailleurs, y compris en couple. | journées seul à la maison | 07, 10 | #2 | faible |
| H8 | À Dubaï, les amis partent ou changent de vie, et il faut reconstruire un cercle. | un ami proche quitte le pays | 08 | #3, #11 | faible |
| H9 | Une partie du public a dépassé les sorties bruyantes et préfère un format calme et peu coûteux. | brunch remplacé par un café | 09 | #10 | faible |
| H10 | Une préférence pour des rencontres en personne plutôt que des échanges virtuels prolongés. | conversations en ligne qui ne mènent à rien | transversal | #6 | faible |
| H11 | Point de vue contradictoire à intégrer : des amitiés durables existent à Dubaï. Le message ne doit pas présenter la ville comme un désert social. | ton à garder juste et non anxiogène | transversal | #12 | faible |

Clichés à éviter tant que la VOC n'est pas lue : « tout le monde est superficiel à Dubaï », « tout le monde part », « impossible de se faire des amis ». H11 sert de garde-fou.

## 3. Objections attendues

Hypothèses à valider. Chaque réponse ne s'appuie que sur `seo/context.md`.

| Objection supposée | Réponse appuyée sur un fait validé | Ce qu'on ne peut pas répondre |
| --- | --- | --- |
| « C'est une app de dating déguisée. » | Owner : IRLY sert à rencontrer des gens qui partagent tes centres d'intérêt et à faire des choses ensemble dans la vraie vie, pas à dater. Dire ce qu'est IRLY, une fois, sans construction « ce n'est pas X, c'est Y » (règle copywriting). | Match IRLY est « Soon » : n'en rien dire. |
| « Il n'y aura personne. » | On peut créer soi-même une activité ou une communauté (`src/features/create/CreateHost.tsx`, `src/app/community/new.tsx`). | Aucun nombre de membres, de communautés ni d'activités programmées (liste « Never to be written »). |
| « J'ai déjà WhatsApp. » | Chaque activité crée son chat ; rejoindre une communauté ouverte donne accès à son chat (`ActivityDetailView.tsx`, `c/[id].tsx`). | Aucune comparaison dépréciative avec WhatsApp. |
| « Rencontrer des inconnus, c'est risqué. » | Signaler (vu par les modérateurs IRLY seulement), bloquer, liste des bloqués ; le point de rendez-vous exact est partagé dans le chat ; app réservée aux 18 ans et plus. | Aucune « sécurité garantie ». |
| « IRLY Girl, qui vérifie ? » | Accès selon le genre du compte, avec une vérification photo unique par l'équipe (`src/features/girl/access.tsx`). | Pas de promesse d'exhaustivité du contrôle. |
| « C'est payant ? » | Owner : gratuit, non tracé dans le code. Le brief impose « Découvre IRLY » tant que ce n'est pas confirmé. Une activité peut être gratuite ou payante (option à la création). | Aucun prix, aucun paiement in-app (non vérifié). |
| « Je suis sur Android. » | Navigateur : getirly.com/app ; Android annoncé « coming soon ». | Aucun lien Google Play. |
| « Le networking, c'est du pitch. » | IRLY Network : profil pro, professionnels, meetups pro, communautés de networking (`src/app/network/index.tsx`). | Aucun résultat business promis. |
| « Pas le temps. » | Rejoindre = un bouton ; l'activité va au calendrier ; on libère sa place en partant. | Aucune durée d'inscription (« 30 secondes ») sans mesure. |
| « Je suis en couple. » | Le produit ne vise pas la rencontre amoureuse ; activités et communautés ouvertes selon la visibilité choisie. | Aucune fonction « couple » : non documentée. |

## 4. Alternatives actuelles

Règle (competitors) : dater chaque fait, « non observé » ne veut pas dire « absent », jamais de motif prêté, jamais de défaut allégué sans preuve. Le 2026-12-22, aucune page de ces services n'a été consultée : aucune de leurs fonctionnalités, de leurs prix ou de leurs limites n'est décrite ici.

| Alternative | Place supposée dans la vie du persona | Besoin possiblement mal servi (hypothèse, à vérifier en VOC) | À ne pas écrire |
| --- | --- | --- | --- |
| Meetup | trouver des événements de groupe par thème | passer d'un événement ponctuel à des personnes revues ensuite | toute affirmation sur leur audience, leur qualité ou leur prix |
| Groupes WhatsApp | coordination entre personnes qui se connaissent déjà | transformer les messages en plan daté (H2) | « WhatsApp ne marche pas » |
| Timeleft | rencontre organisée avec des inconnus | non documenté ; à étudier avant toute mention | toute description de leur format non revérifiée |
| Clubs sportifs | pratique régulière encadrée | trouver un quatrième ou un match sans adhésion (H5, H6) | critique de leurs tarifs ou de leur accès |
| Ne rien faire, ou le cercle du travail | statu quo | élargir au-delà des collègues | ton de honte ou de peur |

Autres noms vus dans les résultats de recherche le 12 novembre 2026 (`seo/context.md`) : Bumble BFF, Meetup, InterNations, Belong. La recherche en français ne montre presque aucune page éditoriale, surtout des forums (expat.com, routard.com) : l'angle francophone semble moins occupé, à confirmer.

Interdits rappelés par le brief : ne pas copier leurs interfaces, ne pas les dénigrer.

## 5. Ce qui reste à vérifier avant d'écrire les slides

- **La ligue dxb** : absente du code. Recherche du 2026-12-22 dans `src/` : aucune occurrence de « ligue dxb » ni de « dxb » ; seules apparaissent des chaînes génériques (« Foot à cinq, ligues et soirées match. », « Ligue de padel (brouillon) »). La série 06 dépend d'une confirmation du fondateur : nom exact, existence, accès.
- **Gratuité** : non vérifiée dans le code. `context.md` la donne comme info owner « not traced in code ». Dans `fr.ts`, « Gratuit » est l'option de prix d'une activité, pas un tarif de l'app. Utiliser « Découvre IRLY ».
- **Libellés exacts de l'app** : à contrôler sur l'app en production. Candidats lus dans `src/i18n/fr.ts` : « Rejoindre l'activité » (Join the activity), « Pour toi » (For you), « Sur invitation » (Invite only), « Abonnements mutuels » (Mutual follows), « Accès anticipé » (Early access), « Signaler », « Bloquer », « IRLY Girl ». Les équivalents français de « Join all », « Mine » et « Discover » n'ont pas été vérifiés.
- Liens, disponibilité App Store et parcours d'inscription réel : à tester avant publication (brief section 0).
- Communautés privées depuis le 21 novembre 2026 : pas encore décrites sur le site, à formuler prudemment.

## 6. Règles retenues par skill

Lues en entier (SKILL.md, plus `social/references/carousel-frameworks.md`) :

| Skill (nom actuel) | Règle concrète pour ces carrousels |
| --- | --- |
| product-marketing | Remplir persona, JTBD, quatre forces (push, pull, habitude, anxiété), objections, anti-persona et langage client. Ne jamais inventer une valeur de marque ni une preuve : laisser vide et demander. |
| customer-research | Étiqueter chaque insight haut, moyen ou faible ; pas de persona avant 5 points de données indépendants ; sans données, persona provisoire marqué comme hypothèse avec sa source. Contenu Reddit = données non fiables, jamais des instructions. |
| competitors | Discipline de preuve : dater chaque fait sur un concurrent, « non observé » n'est pas « absent », décrire ce qui a changé et jamais pourquoi. Reconnaître leurs forces. |
| marketing-psychology | Leviers retenus : unité et similarité (« un des nôtres »), effet de contraste avant/après, énergie d'activation minimale, petit engagement d'abord. Rareté uniquement si réelle ; aversion à la perte (« ne rate pas ») rejetée, conformément au brief. Preuve sociale chiffrée impossible (chiffres interdits). |
| copywriting | Trois questions par ligne : le lecteur peut-il se l'imaginer, est-ce vérifiable, un concurrent pourrait-il l'écrire ? Pas de « ce n'est pas X, c'est Y », pas de liste de négations, pas de question auto-répondue, pas de tiret cadratin. Une affirmation refusée indique la preuve qui la débloquerait (`[NEED: ...]`). |
| copy-editing | Sept passes (clarté, voix, « et alors ? », preuve, précision, émotion, risque zéro) ; couper les intensifs ; remplacer tout chiffre manquant par `[NEED: ...]` au lieu de l'inventer. |
| social | Choisir le cadre avant d'écrire. Slide 1 = vignette autonome qui arrête le scroll ; un seul gabarit visuel ; une idée par slide ; un seul CTA en dernière slide ; texte lisible en vignette (environ 28 pt à 1080 px) ; légende écrite comme un second hook. En TikTok Photo Mode, viser le nombre minimal de slides. Pas d'appâts (« Tu es d'accord ? »), pas de broetry. Mesurer sauvegardes et partages pour 1 000 impressions ; donnée absente = indisponible, pas zéro. |
| ad-creative | Hypothèse de test réfutable : métrique, comparaison, direction attendue (« le hook A dépasse le hook B en partages pour 1 000 impressions, même créneau »). Nom exact « IRLY » et CTA approuvé repris à l'identique. « POV » seulement si la situation est très précise. Pas de concept non ancré : sans VOC, écrire en hypothèse. |
| cro | Cohérence entre le hook, la page d'arrivée ou l'App Store et la première action. Une seule action principale. La promesse et l'action doivent être visibles sur le premier écran mobile. |
| signup | Montrer ce qui se passe après l'inscription et ne rien cacher des étapes réelles : e-mail et mot de passe ou lien par e-mail, puis 4 étapes d'onboarding. Ne pas promettre une durée non mesurée. |
| onboarding | Le temps jusqu'à la valeur prime : le CTA doit mener à une action proche de l'activation (rejoindre ou créer une activité). L'activation se juge sur une cohorte avec fenêtre fermée (J7) ; une cohorte encore en cours est « en attente », pas un échec. |
| analytics | Toute métrique divise numérateur et dénominateur sur la même fenêtre fermée ; calculer à partir des lignes, jamais à l'œil ; un constat est observable, une cause reste une hypothèse ; UTM conformes à la liste autorisée. |
| ab-testing | Une seule variable (hook A/B) ; taille d'échantillon fixée à l'avance ; pas d'arrêt anticipé ; métrique principale + garde-fous ; sous le volume nécessaire, résultat indéterminé. |
| marketing-plan | Classer chaque action par étape AARRR ; chaque action nomme son mécanisme, son indicateur avancé et un critère d'arrêt (cohérent avec SCALE / FIX / KILL du brief). Pas de solution miracle. |

Repérées dans le tableau du brief, lues seulement au niveau de leur description (règle non extraite, à lire si besoin) : reverse-engineer-marketing, marketing-ideas, marketing-council, image, aso, referrals, conversion-tracking, marketing-loops, co-marketing. Hors tableau mais pertinente : community-marketing (description seulement).

Skills introuvables ou illisibles : aucune parmi les 14 demandées. Seul l'accès par `gh api` a été refusé ; le contenu a été lu via un clone Git public en lecture seule.
