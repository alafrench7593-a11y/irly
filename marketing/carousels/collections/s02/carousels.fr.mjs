// Collection 02 « Le week-end à Dubaï » — textes FR, format TikTok (tt). Une slide = au plus 25 mots.
// Deux carrousels par jour : vendredi (ep01, ep02), samedi (ep03, ep04), dimanche (ep05, ep06).
// Couvertures : photos de Dubaï (assets/photos), pas d'image générée.

export const series = 'Le week-end à Dubaï'

export const carousels = [
  {
    id: 'ep01', slug: 'vendredi-soir', name: 'Vendredi soir', space: 'irly',
    slides: [
      { t: 'hook', ph: 'burjNight', title: 'Vendredi soir à Dubaï. Et toi, t’as encore dit « la prochaine fois ».' },
      { t: 'list', th: 'ink', title: 'Le vendredi type', items: ['17 h : « Ce soir, je sors. »', '19 h : douche, hésitation.', '21 h : livraison.', '23 h : stories des autres.'] },
      { ph: 'skylineGirl', t: 'text', th: 'steel', title: 'Le problème, ce n’est pas l’envie.', body: 'C’est de sortir sans savoir avec qui, ni où.' },
      { ph: 'promenadeGirl', t: 'quote', th: 'paper', quote: '« Je suis trop fatigué, on verra demain. »', by: 'Toi, chaque vendredi.' },
      { ph: 'nightDinner', t: 'text', th: 'ink', kicker: 'La différence', title: 'Un plan déjà prévu, avec des gens qui y vont.', body: 'Tu n’as plus qu’à venir.' },
      { t: 'app', th: 'paper', shot: 'activites', title: 'Les sorties près de toi, cette semaine.', body: 'Dîner, rooftop, karaoké : tu rejoins en un tap.' },
      { ph: 'dinnerView', t: 'cta', th: 'steel', title: 'Ce vendredi, tu sors pour de vrai.' },
    ],
  },
  {
    id: 'ep02', slug: 'vendredi-filles', name: 'Vendredi entre filles', space: 'girl',
    slides: [
      { t: 'hook', ph: 'girlsOut', title: 'Vendredi soir. Tes meilleures copines sont toutes… à Paris.' },
      { ph: 'burjPortraitGirl', t: 'text', th: 'rose', title: 'Le groupe « Les filles » vibre.', body: 'Photos d’un apéro où tu n’es pas. Encore.' },
      { t: 'list', th: 'pink', title: 'Ton vendredi soir', items: ['Un FaceTime de vingt minutes.', 'Un masque pour le visage.', 'Une série que tu as déjà vue.'] },
      { ph: 'restaurantGirl', t: 'quote', th: 'ink', quote: '« Viens, on t’attend ! »', by: 'Elles, à 5 000 km.' },
      { ph: 'beachClubGirl', t: 'text', th: 'rose', kicker: 'IRLY Girl', title: 'Des copines ici, à Dubaï.', body: 'Un espace entre femmes, vérification par selfie. Pas de dating.' },
      { t: 'app', th: 'pink', shot: 'girl-activites', title: 'Dîner, brunch, beach day : choisis ton plan.', body: 'IRLY Girl, dans l’app IRLY.' },
      { ph: 'yachtGirl', t: 'cta', th: 'rose', title: 'Ton prochain vendredi entre filles, c’est ici.' },
    ],
  },
  {
    id: 'ep03', slug: 'samedi-sport', name: 'Samedi matin sport', space: 'irly',
    slides: [
      { t: 'hook', ph: 'runMix', title: 'Samedi matin : un run à la Marina ou ton canapé ?' },
      { t: 'list', th: 'paper', title: 'Ce qui te retient', items: ['Courir seul, c’est long.', 'Le padel, il faut être quatre.', 'Le foot, il faut une équipe.', 'Ton réveil, tu l’as coupé.'] },
      { ph: 'padelMix', t: 'text', th: 'ink', title: 'Le sport, c’est plus simple à plusieurs.', body: 'Surtout quand quelqu’un t’attend au rendez-vous.' },
      { ph: 'padelGirl', t: 'quote', th: 'steel', quote: '« Je m’y mets lundi. »', by: 'Toi, depuis trois mois.' },
      { ph: 'footballMix', t: 'text', th: 'ink', kicker: 'Le samedi idéal', title: 'Une partie déjà organisée. Tu viens, tu joues.' },
      { t: 'app', th: 'paper', shot: 'detail-padel', title: 'Padel, foot, running, volley.', body: 'Tu vois le lieu, l’heure et qui vient. Tu rejoins.' },
      { ph: 'beachMix', t: 'cta', th: 'steel', title: 'Ce samedi, le canapé attendra.' },
    ],
  },
  {
    id: 'ep04', slug: 'samedi-brunch', name: 'Le brunch du samedi', space: 'irly',
    slides: [
      { t: 'hook', ph: 'brunchGirl', title: 'Samedi, c’est brunch à Dubaï. Toi, tu le regardes en story.' },
      { ph: 'dinnerMix', t: 'text', th: 'ink', title: 'Le brunch, c’est l’institution du week-end.', body: 'Mais personne n’y va seul.' },
      { t: 'list', th: 'steel', title: 'Pourquoi tu n’y vas pas', items: ['Tes collègues ont leurs habitudes.', 'Réserver pour un, c’est gênant.', 'Le groupe WhatsApp n’a pas répondu.'] },
      { ph: 'waterfrontGirl', t: 'quote', th: 'paper', quote: '« On se fait un brunch un de ces quatre ! »', by: 'Personne ne réserve.' },
      { ph: 'restaurantGirl', t: 'text', th: 'ink', kicker: 'L’astuce', title: 'Rejoindre une table qui cherche du monde.', body: 'Le lieu, l’heure et le prix sont affichés avant.' },
      { t: 'app', th: 'paper', shot: 'rejoint', title: 'Tu rejoins, le chat s’ouvre.', body: 'Avec seulement les gens qui viennent.' },
      { ph: 'marinaYachtGirl', t: 'cta', th: 'ink', title: 'Ce samedi, ton brunch n’est plus en story.' },
    ],
  },
  {
    id: 'ep05', slug: 'dimanche-blues', name: 'Le blues du dimanche', space: 'irly',
    slides: [
      { t: 'hook', ph: 'burjArabSunset', title: 'Dimanche soir à Dubaï : « J’ai rien fait de mon week-end. »' },
      { t: 'list', th: 'ink', title: 'Ton bilan du week-end', items: ['Deux livraisons.', 'Une série terminée.', 'Zéro photo avec quelqu’un.', 'Un « ça va super » à ta mère.'] },
      { ph: 'skylineGirl', t: 'text', th: 'steel', title: 'Le dimanche soir, tout le monde fait le bilan.', body: 'Le plus dur, c’est quand il est vide.' },
      { ph: 'newcomerGirl', t: 'quote', th: 'paper', quote: '« Le week-end prochain, je sors. »', by: 'Toi, chaque dimanche.' },
      { ph: 'desertGirl', t: 'text', th: 'ink', kicker: 'Le déclic', title: 'Un seul plan par week-end. Juste un.', body: 'Désert, plage, dîner. Avec des gens qui y vont déjà.' },
      { t: 'app', th: 'paper', shot: 'communaute', title: 'Rejoins une communauté qui sort.', body: 'Français à Dubaï, et bien d’autres.' },
      { ph: 'buggyMix', t: 'cta', th: 'steel', title: 'Le week-end prochain sera différent.' },
    ],
  },
  {
    id: 'ep06', slug: 'dimanche-prepare', name: 'Dimanche, prépare ta semaine', space: 'irly',
    slides: [
      { t: 'hook', ph: 'marinaYachtGirl', title: 'Dimanche : prépare tes repas, tes réunions… et jamais tes sorties.' },
      { t: 'list', th: 'paper', title: 'Ta to-do du dimanche', items: ['Meal prep : fait.', 'Agenda pro : plein.', 'Salle de sport : réservée.', 'Voir des gens : « on verra ».'] },
      { ph: 'networkingGirl', t: 'text', th: 'ink', title: 'Tu planifies tout, sauf ce qui compte.', body: 'Une sortie qui n’est pas dans l’agenda n’arrive jamais.' },
      { ph: 'promenadeGirl', t: 'quote', th: 'steel', quote: '« Je verrai en fonction de mon énergie. »', by: 'Elle ne vient jamais.' },
      { ph: 'dinnerMix', t: 'text', th: 'paper', kicker: 'Le dimanche malin', title: 'Mets un plan dans ta semaine. Ou propose le tien.' },
      { t: 'app', th: 'ink', shot: 'creer', title: 'Rien ne te tente ? Propose ton plan.', body: 'Quatre étapes : quoi, quand, où, combien de personnes.' },
      { ph: 'nightDinner', t: 'cta', th: 'steel', title: 'Ta semaine commence avec un plan.' },
    ],
  },
]
