// Collection 03 « Acquisition Dubaï » — 10 carrousels x 6 slides, textes du brief, style lux (photos de Dubaï, serif).
// Format principal Instagram 1080x1350 ; TikTok 1080x1920 rendu avec les mêmes textes.
// S4 = capture réelle de l'app (marquée « Démonstration »), S6 = CTA blanc.

export const series = 'IRLY Dubaï'

export const carousels = [
  {
    id: 'ep01', slug: 'premier-week-end', name: 'Le premier week-end à Dubaï', space: 'irly',
    slides: [
      { t: 'hook', ph: 'skylineGirl', title: 'T’as trouvé un appart. Pas encore ta bande.' },
      { t: 'list', title: 'Visa, clés, Wi-Fi. Tout est prêt.', items: ['Visa : fait.', 'Clés : récupérées.', 'Wi-Fi : branché.', 'Vendredi soir : vide.'] },
      { t: 'text', ph: 'promenadeGirl', title: 'Tu connais la ville par cœur sur Instagram.', body: 'Reste à la vivre avec quelqu’un.' },
      { t: 'app', shot: 'activites', title: 'Une activité. Un premier pas.', body: 'Découvre les activités. Rejoins-en une. Ou propose la tienne.' },
      { t: 'text', ph: 'beachMix', title: 'Les meilleurs souvenirs ne sont pas dans tes cartons.' },
      { t: 'cta', ph: 'burjArabSunset', title: 'Et si ton prochain week-end était différent ?', cta: 'Découvre les activités sur IRLY' },
    ],
  },
  {
    id: 'ep02', slug: 'groupe-jamais-vu', name: 'Le groupe qui n’arrive jamais à se voir', space: 'irly',
    slides: [
      { t: 'hook', ph: 'dinnerMix', title: '« On se capte samedi. » Le samedi : silence.' },
      { t: 'list', title: 'Et le plan disparaît.', items: ['Un « peut-être ».', 'Deux « je te redis ».', 'Trois vus, zéro réponse.'] },
      { t: 'text', ph: 'nightDinner', title: 'Le problème, c’est pas de discuter.', body: 'C’est de réussir à se voir.' },
      { t: 'app', shot: 'creer', title: 'Propose un vrai plan.', body: 'Activité, date, lieu. Les intéressés peuvent rejoindre.' },
      { t: 'text', ph: 'dinnerView', title: 'Moins de « bientôt ».', body: 'Plus de moments ensemble.' },
      { t: 'cta', ph: 'buggyMix', title: 'Donne une date à ton prochain plan.', cta: 'Propose une activité sur IRLY' },
    ],
  },
  {
    id: 'ep03', slug: 'ton-metier', name: 'Tout le monde connaît ton métier', space: 'irly',
    slides: [
      { t: 'hook', ph: 'networkingGirl', title: 'À Dubaï, on te demande ce que tu fais. Rarement ce que tu construis.' },
      { t: 'text', title: 'Tu repars avec des contacts.', body: 'Pas forcément avec un échange utile.' },
      { t: 'text', ph: 'skylineGirl', title: 'T’as pas besoin d’impressionner tout le monde.', body: 'Trouve les gens qui partagent ton ambition.' },
      { t: 'app', shot: 'network', title: 'Rencontre autour d’un projet.', body: 'Découvre IRLY Network. Présente ton activité. Propose un échange.' },
      { t: 'text', ph: 'dinnerMix', title: 'Parler idées. Partager des conseils.', body: 'Avancer ensemble.' },
      { t: 'cta', ph: 'burjNight', title: 'Ton prochain échange peut commencer ici.', cta: 'Découvre IRLY Network' },
    ],
  },
  {
    id: 'ep04', slug: 'copine-de-cafe', name: 'Une vraie copine de café', space: 'girl',
    slides: [
      { t: 'hook', ph: 'restaurantGirl', title: 'Je voulais une copine de café. Pas un date.' },
      { t: 'text', ph: 'brunchGirl', title: 'Le brunch, la balade, la salle…', body: 'Faire ça seule, parfois ça suffit.' },
      { t: 'text', title: 'Avoir une vie sociale à soi,', body: 'ça compte aussi.' },
      { t: 'app', shot: 'girl-activites', title: 'IRLY Girl.', body: 'Un espace réservé aux femmes. Découvre les activités et communautés.' },
      { t: 'text', ph: 'waterfrontGirl', title: 'Un café. Une balade.', body: 'Peut-être votre premier rituel.' },
      { t: 'cta', ph: 'girlsOut', title: 'Les filles, on sort ?', cta: 'Découvre IRLY Girl' },
    ],
  },
  {
    id: 'ep05', slug: 'quatrieme-padel', name: 'Il manque un quatrième', space: 'irly',
    slides: [
      { t: 'hook', ph: 'padelMix', title: 'Trois joueurs. Une place vide.' },
      { t: 'text', title: 'Tu proposes un match.', body: 'Personne n’a le même créneau.' },
      { t: 'text', ph: 'padelGirl', title: 'Ton prochain partenaire ne fait peut-être pas encore partie de tes contacts.' },
      { t: 'app', shot: 'detail-padel', title: 'Propose une session padel.', body: 'Date. Lieu. Nombre de places.' },
      { t: 'text', ph: 'beachMix', title: 'Moins de messages.', body: 'Plus de jeu.' },
      { t: 'cta', ph: 'runMix', title: 'Qui prend la dernière place ?', cta: 'Propose ton prochain padel sur IRLY' },
    ],
  },
  {
    id: 'ep06', slug: 'ligue-dxb', name: 'La ligue dxb', space: 'irly',
    slides: [
      { t: 'hook', ph: 'footballMix', title: 'Tes crampons ont pris la poussière à Dubaï ?' },
      { t: 'text', title: 'Avant, t’avais ton équipe du dimanche.', body: 'Ici, tu sais même pas à qui demander.' },
      { t: 'text', ph: 'runMix', title: 'Pas besoin d’être le prochain CR7.', body: 'Juste d’avoir envie de jouer.' },
      { t: 'app', shot: 'activites', title: 'La ligue dxb sur IRLY.', body: 'Communautés → Découvrir → Football. Rejoins la communauté ou propose ton match.' },
      { t: 'text', ph: 'beachMix', title: 'Le match finit.', body: 'Les discussions continuent.' },
      { t: 'cta', ph: 'footballMix', title: 'Remets tes crampons.', cta: 'Rejoins La ligue dxb sur IRLY' },
    ],
  },
  {
    id: 'ep07', slug: 'remote-worker', name: 'Travailler de chez soi, mais vivre dehors', space: 'irly',
    slides: [
      { t: 'hook', ph: 'skylineGirl', title: 'Ton collègue le plus proche ? Ton écran.' },
      { t: 'list', title: 'Puis tu fermes l’ordi.', items: ['Réunions.', 'Messages.', 'Livraisons.', 'Et le silence.'] },
      { t: 'text', ph: 'promenadeGirl', title: 'Travailler à distance ne veut pas dire vivre à distance.' },
      { t: 'app', shot: 'activites', title: 'Prévois un break IRL.', body: 'Découvre une communauté. Propose un café ou une balade.' },
      { t: 'text', ph: 'waterfrontGirl', title: 'Une heure loin de l’écran.', body: 'Une conversation qui fait du bien.' },
      { t: 'cta', ph: 'marinaYachtGirl', title: 'Ferme l’ordi. Ouvre ton cercle.', cta: 'Découvre les activités IRLY' },
    ],
  },
  {
    id: 'ep08', slug: 'ami-quitte-dubai', name: 'Quand ton ami quitte Dubaï', space: 'irly',
    slides: [
      { t: 'hook', ph: 'burjArabSunset', title: 'Son dernier café à Dubaï. Et ton cercle change.' },
      { t: 'text', title: 'Certains repartent. D’autres s’installent.', body: 'Les habitudes changent aussi.' },
      { t: 'text', ph: 'promenadeGirl', title: 'Tu peux garder tes anciennes amitiés.', body: 'Et en créer de nouvelles.' },
      { t: 'app', shot: 'rejoint', title: 'Recrée des rendez-vous.', body: 'Rejoins une communauté. Propose une activité qui te ressemble.' },
      { t: 'text', ph: 'dinnerMix', title: 'Une nouvelle rencontre n’efface pas les anciennes.' },
      { t: 'cta', ph: 'nightDinner', title: 'Ton histoire à Dubaï continue.', cta: 'Découvre les communautés IRLY' },
    ],
  },
  {
    id: 'ep09', slug: 'juste-un-cafe', name: 'Un café vaut parfois mieux qu’un gros brunch', space: 'irly',
    slides: [
      { t: 'hook', ph: 'restaurantGirl', title: 'À Dubaï, parfois, t’as juste envie d’un café.' },
      { t: 'text', title: 'Pas de dress code. Pas de mise en scène.', body: 'Juste un bon moment.' },
      { t: 'text', ph: 'waterfrontGirl', title: 'La vraie question :', body: 'avec qui t’as envie de passer ton temps ?' },
      { t: 'app', shot: 'creer', title: 'Crée ton plan à ta façon.', body: 'Une balade, un café, un sport. Choisis le lieu et l’heure.' },
      { t: 'text', ph: 'dinnerView', title: 'Les meilleurs plans ne sont pas toujours les plus compliqués.' },
      { t: 'cta', ph: 'promenadeGirl', title: 'Fais simple. Fais IRL.', cta: 'Propose ton activité sur IRLY' },
    ],
  },
  {
    id: 'ep10', slug: 'couple-expat', name: 'Une vie sociale à deux, et aussi chacun la sienne', space: 'irly',
    slides: [
      { t: 'hook', ph: 'dinnerView', title: 'Vous avez changé de pays à deux. Et tes propres potes ?' },
      { t: 'text', title: 'Quand l’autre a un plan,', body: 'ton planning est parfois vide.' },
      { t: 'text', ph: 'beachMix', title: 'Aimer être ensemble et avoir chacun ses amis,', body: 'c’est compatible.' },
      { t: 'app', shot: 'activites', title: 'Fais une place à tes envies.', body: 'Sport, sorties, communautés. Rejoins ou propose une activité.' },
      { t: 'text', ph: 'nightDinner', title: 'Deux vies sociales.', body: 'Encore plus de choses à se raconter.' },
      { t: 'cta', ph: 'burjNight', title: 'Construis aussi ton cercle.', cta: 'Découvre IRLY' },
    ],
  },
]
