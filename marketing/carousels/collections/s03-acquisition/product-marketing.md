# Contexte product marketing IRLY : carrousels S03 acquisition

**Version du document :** v1
**Dernière mise à jour :** 2026-12-22
**Portée :** carrousels Instagram et TikTok Photo Mode, Dubaï, public francophone.
**Statut :** brouillon. Les faits produit viennent tous de `seo/context.md`. Persona, JTBD, langage et objections sont des hypothèses (confiance faible) : la recherche VOC prévue sur Reddit a été bloquée par le réseau le 2026-12-22 (voir `research.md`). Ce fichier n'invente aucun chiffre, témoignage ni citation.

## 1. Produit en une ligne

IRLY (« IRLY — Make Friends IRL » sur l'App Store) : une app pour rencontrer des gens qui partagent tes centres d'intérêt et faire des choses ensemble dans la vraie vie, avec des activités, des communautés, un espace réservé aux femmes (IRLY Girl) et un espace professionnel (IRLY Network). Source : `seo/context.md`, section Identity (owner) et section « What a member does ».

Catégorie (rayon où le public cherche) : se faire des amis, sorties et activités, networking. Hors catégorie : le dating.

## 2. Persona (provisoire)

Construit à partir du brief, pas de données client. La règle de customer-research (5 points de données indépendants au minimum) n'est pas atteinte : à reprendre après lecture de la VOC.

| Persona provisoire | Situation | Déclencheur supposé | Ce qu'il veut | Série |
| --- | --- | --- | --- | --- |
| Nouvel arrivant francophone | adulte installé depuis peu, longues journées | premier week-end sans plan | un premier cercle, vite et simplement | 01 |
| Installé dont le cercle s'est réduit | à Dubaï depuis plusieurs années | un ami proche part | reconstruire sans repartir de zéro | 08 |
| Femme qui cherche des amies | adulte, envie d'un cadre entre femmes | anniversaire, envie d'un café ou d'une balade | des amies pour des choses simples | 04 |
| Professionnel en quête de réseau | salarié, indépendant ou fondateur | besoin de contacts métier | parler métier sans pitch | 03 |
| Sportif sans partenaires | padel ou football | une partie incomplète | compléter une équipe, jouer régulièrement | 05, 06 |
| Télétravailleur | travaille de chez lui, parfois en couple | semaine sans voir personne | une raison de sortir | 07, 10 |
| Lassé des sorties bruyantes | préfère le calme et un budget modeste | un brunch de trop | un format café, petit groupe | 09 |

Cible commune : expatriés francophones adultes à Dubaï (brief, section 0). IRLY est réservée aux 18 ans et plus (`src/app/onboarding/profile.tsx`, `src/features/auth/signup.ts`).

**Anti-persona :** une personne qui cherche une relation amoureuse ; un mineur ; quelqu'un qui veut seulement vendre ses services sans participer.

## 3. Alternative actuelle

Ce que le persona fait probablement aujourd'hui (hypothèses ; aucune affirmation sur les concurrents, voir `research.md` section 4) :

- groupes WhatsApp entre personnes qui se connaissent déjà ;
- Meetup et événements ponctuels ;
- Timeleft (format non revérifié ce jour) ;
- clubs sportifs ;
- le cercle des collègues, ou ne rien faire.

Aussi nommés dans les résultats de recherche du 12 novembre 2026 : Bumble BFF, InterNations, Belong (`seo/context.md`, dernière section).

## 4. Job-to-be-done

| Type | Job (hypothèse) |
| --- | --- |
| Fonctionnel | Trouver ou créer un plan concret (date, heure, quartier) avec des gens qui partagent un intérêt, puis s'y rendre. |
| Émotionnel | Se sentir à sa place dans une ville où l'on vient d'arriver ou dont le cercle a changé. |
| Social | Être la personne qui propose et qui fait venir, pas seulement celle qui attend une invitation. |

Quatre forces (hypothèses) :
- **Push :** plans qui n'aboutissent pas, cercle réduit après des départs, semaines en télétravail.
- **Pull :** rejoindre une activité en un geste, chat créé avec l'activité, communautés par thème.
- **Habitude :** groupes de messagerie existants, cercle du travail.
- **Anxiété :** peur d'une app de dating déguisée, d'une communauté vide, de rencontrer des inconnus.

## 5. Langage

### Mots du client
Aucun verbatim disponible : sources Reddit bloquées le 2026-12-22. Ne pas en inventer. À compléter après lecture humaine des fils, en reformulant et sans pseudo.

### Mots à utiliser (hypothèses de ton)
Français oral, tutoiement (comme l'app : « Pour toi »), phrases courtes, gestes concrets : un café, un quatrième au padel, un match, un plan, une activité, une communauté, en vrai.

### Mots et formes à éviter
- « app de rencontres » (ambigu avec le dating) ; préférer « rencontrer des gens », « se faire des amis ».
- La construction « ce n'est pas X, c'est Y » et les listes de négations (règle copywriting et social).
- Tirets cadratins, emojis en puces, appâts à commentaires.
- Peur, honte, fausse urgence (brief section 1).
- Toute quantité : membres, communautés, activités programmées, notes, téléchargements (`seo/context.md`, « Never to be written »).
- « Gratuit » tant que ce n'est pas confirmé : utiliser « Découvre IRLY ».

### Glossaire produit
| Terme | Sens | Source |
| --- | --- | --- |
| Activité | plan créé en 4 étapes ; un chat est créé avec | `src/features/create/CreateHost.tsx` |
| Communauté | groupe par thème avec Posts, Chat, Activities, Members | `src/app/c/[id].tsx` |
| IRLY Girl | espace réservé aux femmes | `src/features/girl/access.tsx` |
| IRLY Network | espace professionnel | `src/app/network/index.tsx` |
| IRLY Emirates | sept émirats ; Dubaï est la ville de lancement, les autres sont en « Early access » | `src/data/destinations.ts` |
| IRLY Games | un jeu : Loup-Garou | `src/features/games/catalog.ts` |

## 6. Objections (hypothèses)

| Objection | Réponse fondée sur un fait validé |
| --- | --- |
| « C'est du dating. » | Une app pour rencontrer des gens qui partagent tes centres d'intérêt et faire des choses ensemble en vrai (owner). Le dire de façon affirmative. |
| « Il n'y aura personne. » | Tout membre peut créer une activité ou une communauté. Aucun chiffre d'audience. |
| « J'ai déjà WhatsApp. » | L'activité porte sa date, son heure, son quartier, son nombre de places et son chat. |
| « Les inconnus, ça m'inquiète. » | Signaler, bloquer ; point de rendez-vous exact partagé dans le chat ; 18 ans et plus ; choix de visibilité (Public, Mutual follows, Community, Invite only). Aucune sécurité « garantie ». |
| « IRLY Girl, vraiment entre femmes ? » | Accès selon le genre du compte, avec une vérification photo unique par l'équipe. |
| « C'est payant ? » | Non tranché : « Découvre IRLY ». |
| « Je suis sur Android. » | Navigateur à getirly.com/app ; Android « coming soon ». |
| « Le networking, c'est du pitch. » | IRLY Network : profil pro, meetups pro, communautés de networking. Aucun résultat promis. |

## 7. Faits produit validés (citer `seo/context.md`)

| Fait | Source citée dans `seo/context.md` |
| --- | --- |
| Nom IRLY ; nom d'app « IRLY — Make Friends IRL » ; site getirly.com | owner |
| Rencontrer des gens qui partagent tes intérêts et faire des choses ensemble en vrai ; pas une app de dating | owner |
| App iPhone publiée sur l'App Store : `https://apps.apple.com/app/id6821592549`, seul lien store, sans `?l=` ni chemin pays | App Store Connect, lien donné par l'owner le 15 novembre 2026 |
| Navigateur : getirly.com/app | owner (non tracé dans le code) |
| Android : pas encore sorti, « coming soon », aucun lien Google Play | owner |
| Anglais et français, rédigés sans traduction automatique | `src/i18n/index.ts` |
| Réservé aux 18 ans et plus | `src/app/onboarding/profile.tsx`, `src/features/auth/signup.ts` |
| Dubaï ville de lancement ; les six autres émirats en « Early access » | `src/data/destinations.ts`, `src/app/onboarding/emirates.tsx` |
| Démarrage : destination et émirat, puis 4 étapes (prénom et descriptions ; au moins 3 intérêts ; profil ; ce qu'on cherche) | `src/app/welcome.tsx`, `src/app/onboarding/*`, `src/features/auth/signup.ts` |
| Compte : e-mail et mot de passe (8 caractères ou plus) ou lien de connexion par e-mail, avec parfois un code à 6 chiffres | `src/app/account.tsx` |
| Premières communautés suggérées depuis le profil : « Join all », choisir ou passer | `src/app/onboarding/communities.tsx` |
| Communautés : « Mine », « For you », « Discover », recherche, thèmes ; adhésion directe à une communauté ouverte, avec accès au chat | `src/app/communities.tsx`, `src/app/c/[id].tsx` |
| Communautés privées possibles depuis le 21 novembre 2026 (demande, acceptation ou refus) ; pas encore décrites sur le site | `src/features/community/Applications.tsx` |
| Tout membre peut créer une communauté | `src/app/community/new.tsx` |
| Créer une activité en 4 étapes : quoi, quand et où, visibilité, nombre (2 à 60 ou illimité), gratuite ou payante, photo, description ; un chat est créé | `src/features/create/CreateHost.tsx` |
| « Join the activity » : l'activité va au calendrier, son chat s'ouvre, le point exact est partagé dans le chat, partir libère la place | `src/features/activity/ActivityDetailView.tsx` |
| Signaler (vu par les modérateurs IRLY seulement), bloquer, liste des bloqués | `src/features/moderation/ReportSheet.tsx`, `src/app/blocked.tsx` |
| IRLY Girl : réservé aux femmes ; accès selon le genre du compte, avec une vérification photo unique par l'équipe | `src/features/girl/access.tsx` |
| IRLY Network : profil pro, professionnels, meetups pro, communautés de networking | `src/app/network/index.tsx` |
| IRLY Games : Loup-Garou (en ligne, contre des joueurs IA, ou table rejointe par code) | `src/features/games/catalog.ts` |

**Jamais écrit (liste de `seo/context.md`) :** nombre d'utilisateurs, notes, avis, témoignages, prix, partenaires, presse, nombre ou liste de communautés, activités programmées, prix de quoi que ce soit, note ou classement App Store, téléchargements, « featured by Apple », date de sortie ou numéro de version, lien Google Play, tout autre lien store.

**Volontairement absent :** connexion Google, Apple et téléphone (réglage live non confirmé) ; Match IRLY (« Soon ») ; IRLY Bali et autres destinations ; paiement in-app d'une activité payante ; tables vocales du Loup-Garou.

## 8. Ce qui reste à vérifier

1. **La ligue dxb n'apparaît pas dans le code.** Recherche du 2026-12-22 dans `src/` : aucune occurrence de « ligue dxb » ni de « dxb ». Seules existent des chaînes génériques (« Foot à cinq, ligues et soirées match. », « Ligue de padel (brouillon) »). Nom, existence et accès à confirmer par le fondateur avant la série 06.
2. **La gratuité n'est pas vérifiée.** `seo/context.md` la donne comme info owner, non tracée dans le code ; « Gratuit » dans `fr.ts` désigne l'option de prix d'une activité. Écrire « Découvre IRLY » tant que ce n'est pas confirmé.
3. **Les libellés exacts de l'app sont à contrôler** sur l'app en production, en français. Candidats lus dans `src/i18n/fr.ts` : « Rejoindre l'activité », « Pour toi », « Sur invitation », « Abonnements mutuels », « Accès anticipé », « Signaler », « Bloquer ». Non vérifiés : équivalents de « Join all », « Mine », « Discover ».
4. Parcours d'inscription réel, liens App Store et getirly.com/app : à tester avant publication.
5. Verbatims clients : à collecter (Reddit depuis un réseau autorisé, commentaires publics lus à la main).

## 9. Objectif de conversion

Action visée : inscription puis première activité rejointe ou créée. Activation selon le brief : rejoindre ou créer une activité, contribuer à une communauté ou avoir une interaction sociale significative dans les 7 jours. Mesure sur fenêtres fermées (J7, J30) ; une cohorte en cours est « en attente ». Métriques actuelles : inconnues, non inventées.

## Learnings

Vide. Aucun test publié.

## Changelog

- v1 (2026-12-22) : création à partir de `seo/context.md` et du brief ; VOC bloquée, persona et langage laissés en hypothèses.
