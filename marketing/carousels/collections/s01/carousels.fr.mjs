// Collection 01 — textes FR. Une slide = au plus 25 mots.
// Types : hook, text, list, quote, app, cta. Thèmes : ink, paper, steel, pink, rose.
// Les captures d'app (type app) sont de vraies captures avec données de démonstration.

export const series = 'Dubaï, sans filtre'

export const carousels = [
  {
    id: 'ep01', slug: 'solitude', name: 'La solitude à Dubaï', space: 'irly',
    slides: [
      { t: 'hook', img: 'ep01', title: 'Dubaï était ton rêve. La solitude ne faisait pas partie du plan.' },
      { ph: 'burjNight', t: 'text', th: 'ink', kicker: 'Le scénario', title: 'Le soleil, le job, l’appart avec vue.', body: 'Et le vendredi soir, personne à appeler.' },
      { t: 'list', th: 'paper', title: 'Tu te reconnais ?', items: ['Tu connais mieux ton livreur que tes voisins.', 'Ton dernier fou rire date de l’aéroport.', '« Ça va super », chaque dimanche.'] },
      { ph: 'promenadeGirl', t: 'quote', th: 'steel', quote: '« Je vais attendre que ça vienne naturellement. »', by: 'Toi, il y a six mois.' },
      { ph: 'dinnerMix', t: 'text', th: 'ink', kicker: 'Le vrai besoin', title: 'Pas besoin de plus d’amis. Besoin de plus de plans.', body: 'Une activité, une heure, des gens qui viennent pour la même chose.' },
      { t: 'app', th: 'paper', shot: 'activites', title: 'Des sorties près de toi, cette semaine.', body: 'Running, padel, dîners : tu rejoins en un tap.' },
      { ph: 'nightDinner', t: 'cta', th: 'steel', title: 'Ton prochain vendredi soir commence ici.' },
    ],
  },
  {
    id: 'ep02', slug: 'groupes-whatsapp', name: 'Les groupes WhatsApp', space: 'irly',
    slides: [
      { t: 'hook', img: 'ep02', dy: 330, title: '15 groupes WhatsApp. Toujours personne avec qui sortir.' },
      { t: 'list', th: 'ink', title: 'Anatomie d’un groupe à Dubaï', items: ['Un appart à louer.', 'Un iPhone à vendre.', '« Quelqu’un pour un brunch ? » Zéro réponse.', 'Groupe mis en sourdine.'] },
      { ph: 'waterfrontGirl', t: 'text', th: 'steel', title: 'Le problème, ce n’est pas toi.', body: 'Un groupe sans date, sans lieu, sans heure, c’est une salle d’attente.' },
      { ph: 'skylineGirl', t: 'quote', th: 'paper', quote: '« Faudrait qu’on se fasse un truc un de ces jours ! »', by: 'Tout le monde. Personne ne l’organise.' },
      { ph: 'dinnerView', t: 'text', th: 'ink', kicker: 'La règle simple', title: 'Un plan, c’est une date, un lieu et des gens.', body: 'Le chat vient après. Pas avant.' },
      { t: 'app', th: 'paper', shot: 'chat', title: 'Tu rejoins un plan, son chat s’ouvre.', body: 'Avec seulement les gens qui viennent.' },
      { ph: 'restaurantGirl', t: 'cta', th: 'ink', title: 'Moins de groupes. Plus de sorties.' },
    ],
  },
  {
    id: 'ep03', slug: 'irly-girl', name: 'IRLY Girl', space: 'girl',
    slides: [
      { t: 'hook', img: 'ep03', title: 'T’es à Dubaï depuis 6 mois et t’as toujours pas de copines ?' },
      { ph: 'burjPortraitGirl', t: 'text', th: 'rose', title: 'Les collègues, c’est sympa.', body: 'Mais ce n’est pas elles que tu appelles quand ça ne va pas.' },
      { t: 'list', th: 'pink', title: 'Déjà essayé :', items: ['Les apps de rencontre « juste pour des amies ».', 'Le yoga où personne ne se parle.', 'Les groupes Facebook où personne ne sort.'] },
      { ph: 'beachClubGirl', t: 'quote', th: 'ink', quote: '« Je veux des copines, pas un date. »', by: 'C’est noté.' },
      { ph: 'girlsOut', t: 'text', th: 'rose', kicker: 'IRLY Girl', title: 'Un espace entre femmes.', body: 'Vérification par selfie. Pas de dating. Des sorties, des amies, un réseau.' },
      { t: 'app', th: 'pink', shot: 'girl-activites', title: 'Brunch, pilates, beach day : choisis ton plan.', body: 'IRLY Girl, dans l’app IRLY.' },
      { ph: 'yachtGirl', t: 'cta', th: 'rose', title: 'Tes futures copines sont déjà à Dubaï.' },
    ],
  },
  {
    id: 'ep04', slug: 'entrepreneur', name: 'Le syndrome de l’entrepreneur', space: 'irly',
    slides: [
      { t: 'hook', img: 'ep04', dy: 420, title: 'Depuis que t’es à Dubaï, tu veux absolument entreprendre.' },
      { t: 'list', th: 'paper', title: 'Le starter pack', items: ['Une licence free zone. En projet.', 'Trois podcasts business par jour.', 'Un nom de marque, zéro client.', 'Personne à qui en parler.'] },
      { ph: 'networkingGirl', t: 'text', th: 'steel', title: 'Entreprendre seul, c’est surtout être seul.', body: 'Une idée avance plus vite quand tu en parles à quelqu’un qui comprend.' },
      { ph: 'restaurantGirl', t: 'quote', th: 'ink', quote: '« Je vais networker au prochain event. »', by: 'Une pile de cartes de visite plus tard…' },
      { ph: 'dinnerView', t: 'text', th: 'paper', kicker: 'Mieux qu’un event', title: 'Un café. Quelques fondateurs. Une vraie conversation.' },
      { t: 'app', th: 'ink', shot: 'network', title: 'IRLY Network : fondateurs, freelances, investisseurs.', body: 'Un profil pro et des rencontres business, en vrai.' },
      { ph: 'burjNight', t: 'cta', th: 'steel', title: 'Ton futur associé boit peut-être son café à côté.' },
    ],
  },
  {
    id: 'ep05', slug: 'networking', name: 'Le networking intéressé', space: 'irly',
    slides: [
      { t: 'hook', img: 'ep05', box: true, title: 'À Dubaï, tout le monde veut ton contact. Mais qui veut vraiment te connaître ?' },
      { t: 'list', th: 'ink', title: 'Cinq minutes de networking', items: ['« Tu fais quoi exactement ? »', '« On se connecte sur LinkedIn ? »', '« J’ai une opportunité pour toi. »', 'Il est déjà parti.'] },
      { ph: 'skylineGirl', t: 'text', th: 'paper', title: 'Un contact n’est pas une relation.', body: 'Une relation, c’est quelqu’un que tu revois. Sans rien lui vendre.' },
      { ph: 'burjNight', t: 'quote', th: 'steel', quote: '« Ici, tout le monde est CEO. »', by: 'Et personne n’est libre pour un café.' },
      { ph: 'dinnerMix', t: 'text', th: 'ink', kicker: 'L’alternative', title: 'Rencontrer les gens pour ce qu’ils font. Et pour ce qu’ils sont.' },
      { t: 'app', th: 'paper', shot: 'pro-profil', title: 'Avant le café, tu sais pourquoi vous vous rencontrez.', body: 'Vos points communs sont sur le profil.' },
      { ph: 'nightDinner', t: 'cta', th: 'steel', title: 'Moins de cartes. Plus de cafés.' },
    ],
  },
  {
    id: 'ep06', slug: 'routine', name: 'La routine', space: 'irly',
    slides: [
      { t: 'hook', img: 'ep06', dy: 120, title: 'T’as changé de pays, mais pas de routine.' },
      { t: 'list', th: 'ink', title: 'Ta semaine type', items: ['Lundi : bureau, salle, livraison.', 'Mardi : pareil.', 'Mercredi : pareil, en plus fatigué.', 'Week-end : une série, avec vue sur la Marina.'] },
      { ph: 'buggyMix', t: 'text', th: 'steel', title: 'Dubaï a tout. Tu n’en vois presque rien.', body: 'Le désert, la mer, les cafés, les rooftops. À vingt minutes de ton canapé.' },
      { ph: 'promenadeGirl', t: 'quote', th: 'paper', quote: '« Ce week-end, je sors. Promis. »', by: 'Toi, chaque jeudi.' },
      { ph: 'marinaYachtGirl', t: 'text', th: 'ink', kicker: 'Le déclic', title: 'Un nouveau plan par semaine. Juste un.', body: 'Paddle, rando, dîner, karaoké. Avec des gens qui y vont déjà.' },
      { t: 'app', th: 'paper', shot: 'creer', title: 'Rien ne te tente ? Propose ton plan.', body: 'Quatre étapes : quoi, quand, où, combien de personnes.' },
      { ph: 'burjArabSunset', t: 'cta', th: 'steel', title: 'Casse la routine cette semaine.' },
    ],
  },
  {
    id: 'ep07', slug: 'sport', name: 'Le sport', space: 'irly',
    slides: [
      { t: 'hook', img: 'ep07', dy: 330, title: 'T’as acheté une raquette de padel. Elle prend la poussière depuis 3 mois.' },
      { ph: 'padelMix', t: 'text', th: 'ink', title: 'Le problème, ce n’est pas la motivation.', body: 'C’est qu’au padel, il faut être quatre.' },
      { t: 'list', th: 'paper', title: 'Pourquoi tu ne joues pas', items: ['Ton collègue annule.', 'Le groupe padel ne répond pas.', 'Tu ne connais pas ton niveau.', 'Réserver seul, c’est triste.'] },
      { ph: 'padelGirl', t: 'quote', th: 'steel', quote: '« Ma raquette ? Full carbone. »', by: 'Elle n’a jamais touché une balle.' },
      { ph: 'footballMix', t: 'text', th: 'ink', kicker: 'La solution', title: 'Rejoindre une partie déjà organisée.', body: 'Le terrain est réservé, les joueurs sont là. Tu viens avec ta raquette.' },
      { t: 'app', th: 'paper', shot: 'detail-padel', title: 'Padel, foot, running, volley.', body: 'Tu vois le lieu, l’heure et qui vient. Tu rejoins.' },
      { ph: 'runMix', t: 'cta', th: 'ink', title: 'Sors la raquette. Ce soir.' },
    ],
  },
  {
    id: 'ep08', slug: 'sorties-filles', name: 'Les sorties entre filles', space: 'girl',
    slides: [
      { t: 'hook', img: 'ep08', title: 'Pourquoi je devrais payer juste pour rencontrer des copines ?' },
      { t: 'list', th: 'pink', title: 'Ce qu’on t’a proposé', items: ['Un abonnement « club social » mensuel.', 'Un brunch « networking » hors de prix.', 'Un événement où tu ne parles à personne.'] },
      { ph: 'brunchGirl', t: 'text', th: 'ink', title: 'Rencontrer des gens ne devrait pas être un luxe.', body: 'Tu paies ton brunch. Pas le droit d’y être invitée.' },
      { ph: 'beachMix', t: 'quote', th: 'rose', quote: '« Offre spéciale : trois amies pour le prix de deux. »', by: 'Non merci.' },
      { ph: 'beachClubGirl', t: 'text', th: 'pink', kicker: 'IRLY Girl', title: 'L’app est gratuite.', body: 'Et quand un plan est payant, le prix est affiché avant de rejoindre.' },
      { t: 'app', th: 'ink', shot: 'girl-detail', title: 'Beach day entre filles. Gratuit.', body: 'Le prix est visible sur chaque plan.' },
      { ph: 'desertGirl', t: 'cta', th: 'rose', title: 'Tes copines ne devraient rien te coûter.' },
    ],
  },
  {
    id: 'ep09', slug: 'nouveaux-expats', name: 'Les nouveaux expatriés', space: 'irly',
    slides: [
      { t: 'hook', img: 'ep09', title: 'Les 30 premiers jours à Dubaï dont personne ne parle.' },
      { t: 'list', th: 'paper', title: 'Ton premier mois', items: ['Semaine 1 : Emirates ID, l’euphorie.', 'Semaine 2 : chaleur et admin.', 'Semaine 3 : un week-end seul.', 'Semaine 4 : « J’ai bien fait ? »'] },
      { ph: 'newcomerGirl', t: 'text', th: 'steel', title: 'Le plus dur, c’est quand l’admin est finie.', body: 'Il ne reste que toi et ton appart.' },
      { ph: 'skylineGirl', t: 'quote', th: 'ink', quote: '« T’inquiète, tu vas adorer Dubaï ! »', by: 'Tout le monde, depuis Paris.' },
      { ph: 'dinnerMix', t: 'text', th: 'paper', kicker: 'Le conseil qu’on aurait aimé avoir', title: 'Fais un plan avec des inconnus dès la première semaine.' },
      { t: 'app', th: 'ink', shot: 'communaute', title: 'Rejoins une communauté dès le premier jour.', body: 'Français à Dubaï, et bien d’autres.' },
      { ph: 'nightDinner', t: 'cta', th: 'steel', title: 'Ton premier mois peut être différent.' },
    ],
  },
  {
    id: 'ep10', slug: 'reseaux-sociaux', name: 'Les réseaux sociaux', space: 'irly',
    slides: [
      { t: 'hook', img: 'ep10', tw: 440, title: '2 000 abonnés. Personne avec qui manger ce soir.' },
      { ph: 'skylineGirl', t: 'text', th: 'ink', title: 'Tes stories ont l’air d’une vie sociale.', body: 'Ton frigo connaît la vérité.' },
      { t: 'list', th: 'steel', title: 'Story / réalité', items: ['Coucher de soleil à la Marina. Seul.', 'Brunch à Downtown. Avec ton téléphone.', '« Best night ever ». Au lit à 22 h.'] },
      { ph: 'waterfrontGirl', t: 'quote', th: 'paper', quote: '« On se voit bientôt ! »', by: 'En réponse à ta story. Il y a deux ans.' },
      { ph: 'nightDinner', t: 'text', th: 'ink', kicker: 'Petit changement', title: 'Moins de likes. Plus de « t’es où ? ».' },
      { t: 'app', th: 'paper', shot: 'rejoint', title: 'Tu rejoins, le chat s’ouvre.', body: 'Ce soir, tu as quelqu’un avec qui manger.' },
      { ph: 'girlsOut', t: 'cta', th: 'steel', title: 'Ce soir, sors pour de vrai.' },
    ],
  },
]
