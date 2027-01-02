/**
 * Blog: short articles (about 400 to 600 words) on loneliness, friendship and
 * social life in Dubai, in English and French (same `pair`). Each one answers
 * ONE precise question that the long guides only touch, then links to the
 * guide that covers the topic in full. Topics and their order: docs/BLOG-PLAN.md.
 *
 * Same fields as a guide (site/guides/articles.mjs) plus `published`.
 * Rules: no statistics, testimonials, named venues or facts that were not
 * checked; IRLY is one option among others.
 */
export const POSTS = [
  {
    lang: 'en',
    pair: 'blog-lonely-weekends-dubai',
    path: 'blog/lonely-weekends-dubai/',
    city: 'Dubai',
    published: '2026-11-05',
    updated: '2026-11-12',
    title: 'Lonely on Weekends in Dubai? Plan One Thing Ahead | IRLY',
    description: 'Weekends are often the loneliest part of the week for newcomers in Dubai. A simple fix: one plan decided before the weekend, with people, at a set time.',
    h1: 'Lonely on weekends in Dubai? Plan one thing before it starts',
    lead: 'For many newcomers, the week is fine: work fills the days. The weekend is where loneliness shows, because nothing is planned and everyone else seems busy. The fix is small: decide one plan with other people, at a set time, before the weekend begins.',
    sections: [
      {
        h2: 'Why the weekend feels harder than the week',
        html: `<p>During the week, work gives you a rhythm and people to talk to. On the weekend that structure disappears. Friends from home are in another time zone, new colleagues have their own lives, and an empty day makes it easy to stay in and scroll. None of this means something is wrong with you. It is what happens when your social life has not had time to grow yet.</p>`,
      },
      {
        h2: 'The one-plan rule',
        html: `<p>Before the weekend starts, book one thing that happens with other people at a fixed time:</p>
<ul>
<li><strong>A group activity with a start time:</strong> a run club, a padel session for mixed levels, a class, a hike, a volunteering morning.</li>
<li><strong>A community meetup</strong> around your language, your work or a hobby.</li>
<li><strong>A small plan you propose yourself:</strong> a coffee or a walk with one person you met during the week.</li>
</ul>
<p>One plan is enough. It gives the weekend a shape, gets you out, and puts you in front of the same faces again the next week.</p>`,
      },
      {
        h2: 'Make it easy to go',
        html: `<ul>
<li><strong>Decide early in the week.</strong> Plans made on the day rarely happen.</li>
<li><strong>Choose something regular.</strong> A weekly session turns strangers into familiar faces after a few weeks. If you have kept at it for months without it turning into friendships, <a href="../still-no-friends-after-6-months-dubai/">still no friends after six months</a> looks at what usually gets in the way.</li>
<li><strong>Tell someone you are going.</strong> A short message to the organiser or a group chat makes it harder to cancel.</li>
<li><strong>Keep the rest of the weekend free.</strong> Rest is fine once one plan is in.</li>
</ul>`,
      },
      {
        h2: 'What counts as a plan, and what does not',
        html: `<p>The rule only works if the plan is real. Three tests help:</p>
<ul>
<li><strong>It has a time and a place.</strong> “Maybe the beach on Saturday” is an intention. “The run at seven, at the usual track” is a plan.</li>
<li><strong>Someone expects you.</strong> A booking, a reply to the organiser, a friend who is meeting you there. If nobody would notice your absence, it is too easy to stay home.</li>
<li><strong>You will speak to people.</strong> A film on your own is a nice evening, and it does not count here. A class, a team sport or a shared table does.</li>
</ul>
<p>A plan does not need to be long or expensive: an hour is enough, and a regular hour is worth more than a rare full day. Our page on <a href="../../dubai/free-social-activities/">free social activities in Dubai</a> lists options if budget is what holds you back.</p>
<p>If the plan is one you propose yourself, make it easy to say yes to: name a day, a time and a place in the same message, and keep it short, such as a coffee or a walk of an hour. “Coffee on Saturday at ten, near your office?” is easy to answer; “we should meet up some time” is not. For a first meeting with someone you barely know, choose a public place in daylight and make your own way there and back. If the person says no, the reply is about their weekend, not about you: suggest another date once, then go back to a group activity.</p>`,
      },
      {
        h2: 'Where to put it in the weekend',
        html: `<p>Timing changes how the whole weekend feels:</p>
<ul>
<li><strong>The first evening:</strong> good if the empty days ahead are what you dread. You start the weekend having already seen people.</li>
<li><strong>A morning:</strong> the easiest slot in Dubai for anything outdoors, because of the heat for much of the year, and it leaves the afternoon free without guilt.</li>
<li><strong>The last afternoon:</strong> good if the low point is the evening before the working week. It gives the weekend an ending.</li>
</ul>
<p>Pick the slot that covers your hardest moment, not the most convenient one. If you cannot tell which moment that is, think back to last weekend: when did you reach for your phone without wanting anything from it? Put the plan there.</p>`,
      },
      {
        h2: 'When the plan falls through',
        html: `<p>Plans get cancelled: an organiser is ill, a friend has to work, it is too hot. Keep one fallback you can do without booking, such as a walk in a place where people gather or a drop-in class, and send one message to someone you met recently. Our guide to <a href="../../dubai/going-out-alone/">going out alone in Dubai</a> has ideas for a day you did not plan to spend alone.</p>
<p>After three or four weekends, look at which plan you went back to. That one is becoming a routine, and routines are where acquaintances turn into friends: the post on <a href="../how-often-see-someone-become-friend/">how often to see someone before they become a friend</a> explains why the repetition matters.</p>`,
      },
      {
        h2: 'If the weekend still feels heavy',
        html: `<p>Loneliness that lasts weeks and weighs on most days is worth talking about with a doctor or a mental health professional; it is a normal step. If you are in danger or think about harming yourself, call the emergency services: <strong>999</strong> (police) or <strong>998</strong> (ambulance) in the UAE. For more ideas, read our guide on <a href="../../dubai/lonely/">what actually helps when you feel lonely in Dubai</a>, and our list of <a href="../../dubai/group-activities/">group activities to meet people in Dubai</a>. If a birthday is coming up and you dread it, <a href="../lonely-birthday-abroad/">lonely on your birthday abroad</a> helps you plan the day.</p>`,
      },
    ],
    faq: [
      { q: 'Why do I feel lonelier on weekends than during the week?', a: 'Because the week comes with built-in company and the weekend does not. With no meetings or colleagues, two unplanned days show how few local friends you have so far, which is normal when you have just moved.' },
      { q: 'How many plans do I need for a weekend?', a: 'One is enough, as long as it has a time, a place and other people. The rest of the weekend can stay free.' },
      { q: 'What if I do not know anyone to make a plan with?', a: 'Choose a group activity with a start time, such as a run club, a class or a volunteering morning. You do not need to know anyone to join.' },
      { q: 'When should I talk to a professional about loneliness?', a: 'When it lasts for weeks and weighs on most days, or when it affects your sleep, appetite or work. Talking to a doctor or a mental health professional is a normal step.' },
    ],
    cta: { title: 'Nothing planned this weekend?', body: 'Find an activity with people who want to meet, at a set time, in real life.', label: 'Find an activity' },
    related: [
      { label: 'Lonely in Dubai: what actually helps', path: 'dubai/lonely/' },
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Going out alone in Dubai', path: 'dubai/going-out-alone/' },
      { label: 'Free social activities in Dubai', path: 'dubai/free-social-activities/' },
      { label: 'Social running clubs in Dubai', path: 'dubai/running-clubs/' },
      { label: 'Social activities in Dubai, by interest', path: 'dubai/activities/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-lonely-weekends-dubai',
    path: 'fr/blog/week-end-seul-dubai/',
    city: 'Dubaï',
    published: '2026-11-05',
    updated: '2026-11-12',
    title: 'Seul le week-end à Dubaï ? Prévois une chose avant | IRLY',
    description: 'Le week-end est souvent le moment le plus solitaire quand on arrive à Dubaï. Une solution simple : un plan décidé avant, avec du monde, à heure fixe.',
    h1: 'Seul le week-end à Dubaï ? Prévois une chose avant qu’il commence',
    lead: 'Pour beaucoup de nouveaux arrivants, la semaine se passe bien : le travail remplit les journées. C’est le week-end que la solitude se voit, parce que rien n’est prévu et que tout le monde semble occupé. La solution est simple : décider d’un plan avec d’autres personnes, à heure fixe, avant que le week-end commence.',
    sections: [
      {
        h2: 'Pourquoi le week-end est plus dur que la semaine',
        html: `<p>En semaine, le travail donne un rythme et des gens à qui parler. Le week-end, ce cadre disparaît. Les amis restés au pays vivent sur un autre fuseau, les nouveaux collègues ont leur vie, et une journée vide pousse à rester chez soi devant son téléphone. Ça ne veut pas dire que quelque chose ne va pas chez toi : ta vie sociale n’a simplement pas encore eu le temps de grandir.</p>`,
      },
      {
        h2: 'La règle du plan unique',
        html: `<p>Avant que le week-end commence, réserve une chose qui se passe avec d’autres personnes, à heure fixe :</p>
<ul>
<li><strong>Une activité de groupe avec une heure de début :</strong> un club de course, une séance de padel tous niveaux, un cours, une randonnée, une matinée de bénévolat.</li>
<li><strong>Une rencontre de communauté</strong> autour de ta langue, de ton métier ou d’un loisir.</li>
<li><strong>Un petit plan que tu proposes toi-même :</strong> un café ou une balade avec une personne rencontrée dans la semaine.</li>
</ul>
<p>Un seul plan suffit. Il donne une forme au week-end, te fait sortir, et te remet devant les mêmes visages la semaine suivante.</p>`,
      },
      {
        h2: 'Mets toutes les chances de ton côté',
        html: `<ul>
<li><strong>Décide tôt dans la semaine.</strong> Les plans décidés le jour même se font rarement.</li>
<li><strong>Choisis quelque chose de régulier.</strong> Une séance chaque semaine transforme des inconnus en visages familiers en quelques semaines. Si tu t’y tiens depuis des mois sans que des amitiés naissent, <a href="../toujours-pas-d-amis-apres-6-mois-dubai/">toujours pas d’amis après six mois</a> regarde ce qui bloque le plus souvent.</li>
<li><strong>Dis à quelqu’un que tu viens.</strong> Un petit message à l’organisateur ou dans un groupe rend l’annulation plus difficile.</li>
<li><strong>Garde le reste du week-end libre.</strong> Se reposer, c’est bien, une fois le plan calé.</li>
</ul>`,
      },
      {
        h2: 'Ce qui compte comme un plan, et ce qui n’en est pas un',
        html: `<p>La règle ne marche que si le plan est réel. Trois critères aident à trancher :</p>
<ul>
<li><strong>Il a une heure et un lieu.</strong> « Peut-être la plage samedi » est une intention. « Le footing de sept heures, sur la piste habituelle » est un plan.</li>
<li><strong>Quelqu’un t’attend.</strong> Une réservation, une réponse à l’organisateur, un ami qui te retrouve sur place. Si personne ne remarque ton absence, rester chez soi devient trop facile.</li>
<li><strong>Tu vas parler à des gens.</strong> Un film en solo fait une bonne soirée, mais ne compte pas ici. Un cours, un sport d’équipe ou une table partagée, si.</li>
</ul>
<p>Un plan n’a pas besoin d’être long ni cher : une heure suffit, et une heure régulière vaut mieux qu’une journée entière de temps en temps. Notre page sur les <a href="../../dubai/activites-gratuites/">activités gratuites à Dubaï</a> en propose si c’est le budget qui te freine.</p>
<p>Si c’est toi qui proposes le plan, rends le oui facile : donne un jour, une heure et un lieu dans le même message, et vise court, un café ou une balade d’une heure. « Un café samedi à dix heures, près de ton bureau ? » appelle une réponse ; « il faudrait qu’on se voie un de ces jours » n’en appelle aucune. Pour une première rencontre avec quelqu’un que tu connais à peine, choisis un lieu public, en journée, et garde ton propre moyen de transport à l’aller comme au retour. Si la personne dit non, sa réponse parle de son week-end, pas de toi : propose une autre date une fois, puis reviens à une activité de groupe.</p>`,
      },
      {
        h2: 'Où le placer dans le week-end',
        html: `<p>Le moment choisi change la couleur de tout le week-end :</p>
<ul>
<li><strong>Le premier soir :</strong> utile si ce sont les jours vides à venir que tu redoutes. Tu commences le week-end en ayant déjà vu du monde.</li>
<li><strong>Un matin :</strong> le créneau le plus simple à Dubaï pour tout ce qui se passe dehors, à cause de la chaleur une bonne partie de l’année, et il laisse l’après-midi libre sans culpabilité.</li>
<li><strong>Le dernier après-midi :</strong> utile si ton creux, c’est la veille de la reprise. Il donne une fin au week-end.</li>
</ul>
<p>Choisis le créneau qui couvre ton moment le plus difficile, pas le plus pratique. Si tu ne sais pas lequel c’est, repense au week-end dernier : à quel moment as-tu pris ton téléphone sans rien en attendre ? Mets le plan là.</p>`,
      },
      {
        h2: 'Quand le plan tombe à l’eau',
        html: `<p>Un plan s’annule : l’organisateur est malade, un ami doit travailler, il fait trop chaud. Garde une solution de repli sans réservation, comme une balade dans un endroit fréquenté ou un cours ouvert sans inscription, et envoie un message à une personne rencontrée récemment. Notre guide <a href="../../dubai/sortir-seul/">sortir seul à Dubaï</a> donne des idées pour une journée que tu ne pensais pas passer en solo.</p>
<p>Au bout de trois ou quatre week-ends, regarde quel plan tu as refait. Celui-là devient une habitude, et c’est dans les habitudes que les connaissances deviennent des amis : l’article <a href="../combien-de-fois-se-voir-pour-devenir-amis/">combien de fois se voir avant de devenir amis</a> explique pourquoi la répétition compte.</p>`,
      },
      {
        h2: 'Si le week-end reste pesant',
        html: `<p>Si la solitude dure depuis des semaines et pèse presque tous les jours, parles-en à un médecin ou à un professionnel de santé mentale : c’est une démarche normale. Si tu es en danger ou si tu penses à te faire du mal, appelle les secours : le <strong>999</strong> (police) ou le <strong>998</strong> (ambulance) aux Émirats. Pour plus d’idées, lis notre guide <a href="../../dubai/solitude/">ce qui aide vraiment quand on se sent seul à Dubaï</a> et notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe pour rencontrer du monde à Dubaï</a>. Si ton anniversaire approche et que tu le redoutes, l’article <a href="../anniversaire-seul-a-l-etranger/">anniversaire seul à l’étranger</a> t’aide à organiser la journée.</p>`,
      },
    ],
    faq: [
      { q: 'Pourquoi se sent-on plus seul le week-end qu’en semaine ?', a: 'Parce que la semaine fournit de la compagnie d’office, et pas le week-end. Sans réunions ni collègues, deux jours sans programme montrent que tu as encore peu d’amis sur place, ce qui est normal après une installation récente.' },
      { q: 'Combien de plans faut-il pour un week-end ?', a: 'Un seul suffit, à condition qu’il ait une heure, un lieu et d’autres personnes. Le reste du week-end peut rester libre.' },
      { q: 'Et si je ne connais personne avec qui prévoir quelque chose ?', a: 'Choisis une activité de groupe avec une heure de début : un club de course, un cours ou une matinée de bénévolat. Pas besoin de connaître quelqu’un pour y aller.' },
      { q: 'Quand parler de sa solitude à un professionnel ?', a: 'Quand elle dure des semaines et pèse presque tous les jours, ou qu’elle touche ton sommeil, ton appétit ou ton travail. En parler à un médecin ou à un professionnel de santé mentale est une démarche normale.' },
    ],
    cta: { title: 'Rien de prévu ce week-end ?', body: 'Trouve une activité avec des gens qui veulent se rencontrer, à heure fixe, en vrai.', label: 'Trouver une activité' },
    related: [
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Sortir seul à Dubaï', path: 'fr/dubai/sortir-seul/' },
      { label: 'Activités gratuites à Dubaï', path: 'fr/dubai/activites-gratuites/' },
      { label: 'Rejoindre un running club à Dubaï', path: 'fr/dubai/clubs-de-running/' },
      { label: 'Activités à Dubaï par centre d’intérêt', path: 'fr/dubai/activites/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-introvert-friends-dubai',
    path: 'blog/introvert-make-friends-dubai/',
    city: 'Dubai',
    published: '2026-11-05',
    updated: '2026-11-17',
    title: 'Making Friends in Dubai as an Introvert: A Quieter Way | IRLY',
    description: 'You do not need big parties to make friends in Dubai. As an introvert, small groups, shared activities and repeated meetings work better and cost less energy.',
    h1: 'Making friends in Dubai as an introvert: a quieter way in',
    lead: 'If crowded events drain you, you can still build real friendships in Dubai. The quieter way in is small groups, a shared activity that does the talking for you, and seeing the same people again and again rather than meeting many people once.',
    sections: [
      {
        h2: 'Pick small settings where the subject is already there',
        html: `<p>Large mixers reward people who enjoy talking to strangers for hours. Introverts usually do better where there is a task and a small group:</p>
<ul>
<li><strong>A class or workshop</strong> with the same people every week: a language, cooking, drawing, a craft.</li>
<li><strong>A sport in small numbers:</strong> a doubles game, a climbing session, a running group that splits by pace.</li>
<li><strong>A book club or a board game night,</strong> where the conversation has a topic from the start.</li>
<li><strong>A walk or a hike at an easy pace,</strong> where you talk side by side and a silence bothers nobody.</li>
</ul>
<p>You can talk about the recipe, the route or the game in progress, and the personal questions come later, when you feel like it. Before you sign up, check two things: how many people are expected, and whether there is an end time. Our list of <a href="../../dubai/group-activities/">group activities to meet people in Dubai</a> has more ideas.</p>`,
      },
      {
        h2: 'Arrive with a role or a task',
        html: `<p>The hardest minutes are the first ones, when everyone is standing around and nothing has started. A small job makes them disappear. Offer to help the organiser set up, keep the score, bring the game. A role gives you a reason to say a word to each person, and a reason to step away again.</p>
<p>Two more ways to make the start lighter:</p>
<ul>
<li><strong>Message the group or the organiser beforehand.</strong> You arrive already knowing one name, and someone expects you.</li>
<li><strong>Arrive a little early.</strong> It sounds backwards, but greeting three people as they come in is easier than walking into a circle of fifteen that has already formed.</li>
</ul>
<p>You do not need a great opening line. A question about the activity is enough: “Is this your first time?” or “How long have you been coming?”. Our post on <a href="../what-to-say-start-conversation-activity/">what to say to start a conversation at an activity</a> has more of these.</p>`,
      },
      {
        h2: 'Let repetition do the work, then go one-to-one',
        html: `<p>Friendship grows from seeing the same faces regularly, not from one long conversation. Go back to the same session three or four times before deciding if it works. By then people know your name, small talk is easier, and a coffee after feels natural instead of forced.</p>
<p>In a regular group nobody expects you to shine on the first evening; coming back is what counts. Once you feel at ease with one or two people, suggest something for two: a coffee before the next class, a walk after the session. Name a day and a time, so that the answer is simple.</p>`,
      },
      {
        h2: 'Budget your energy across the week',
        html: `<ul>
<li><strong>One social plan or two a week is enough.</strong> Regular beats intense.</li>
<li><strong>Look at the whole week.</strong> If a working day is full of meetings, do not put your class on that evening. In Dubai, crossing the city at rush hour before an activity costs energy too: close to home or to the office, you will find it easier to go back.</li>
<li><strong>Give yourself an exit.</strong> Decide in advance how long you stay; leaving after an hour is fine. Say so when you arrive (“I can stay until eight”) and nobody will be surprised. Make your own way there, so that you can leave when you want.</li>
<li><strong>Plan quiet time after.</strong> Recharging is part of the plan, not a failure.</li>
</ul>
<p>An hour in which you were really there does more for a friendship than three hours spent watching the door.</p>`,
      },
      {
        h2: 'Say no to the loud plan, and suggest a quieter one',
        html: `<p>Sooner or later someone invites you to the thing you dread: a brunch for thirty, a packed night out. Saying yes to everything wears you down; answer with a bare no several times in a row and the invitations stop. The useful answer comes in two parts: a clear no to the format, and a yes to the person. If what you dread is mostly the drinking, <a href="../make-friends-without-drinking-dubai/">making friends in Dubai when you don’t drink</a> covers plans built around something else.</p>
<ul>
<li>“Big nights out are not my thing, but I would love a coffee this week. Thursday after work?”</li>
<li>“I will sit the party out. Are you coming to the class on Tuesday? We could get something to eat after.”</li>
</ul>
<p>You owe nobody a long explanation, or an apology for the way you work.</p>
<p>If the quiet format you are looking for does not exist near you, you can create it: our post on <a href="../start-small-group-weekly-walk-book-club/">starting a small group yourself</a> explains how. To find people for it, there are colleagues, neighbours, community groups and apps. IRLY is one of them: an app to meet people who share your interests and do things together in real life, not a dating app. Any member can create an activity and choose how many people can come, from two upwards, and joining an activity opens its chat, so you can say hello in writing before you arrive. It is free, available on the App Store for iPhone and in the browser; the Android app is coming soon.</p>`,
      },
      {
        h2: 'When a first meet-up drains you',
        html: `<p>You went, you talked, and you came home flat. That is tiredness, and it says little about the evening itself. Wait until the next day to judge it, then ask yourself two questions. Was there one person I would be glad to see again? And was it the people who tired me, or the format: the noise, the length, the size of the group?</p>
<p>If it was the format, change the format and keep the habit: a smaller group, a shorter session, a morning instead of an evening. If there was one good conversation, send that person a short message the next day; it is easier in writing, and the thread is not broken.</p>
<p>Introversion is a temperament; there is nothing to correct. If what holds you back feels more like fear than tiredness, for example dread that lasts for days or things you want to do and give up on, talk to a doctor or a mental health professional; <a href="../social-anxiety-new-city-small-steps/">social anxiety in a new city: small steps that help</a> covers that side. For the wider picture, read <a href="../../dubai/make-friends/">how to make friends in Dubai</a> and <a href="../../dubai/going-out-alone/">going out alone in Dubai</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Is it harder to make friends in Dubai as an introvert?', a: 'Not harder, but different. Dubai is a city where many people come from somewhere else and are building a circle too. What changes for an introvert is the route: small regular groups and one-to-one meetings in place of big evenings.' },
      { q: 'Should I tell people that I am an introvert?', a: 'You do not have to. Saying what you like is more useful than a label: “I prefer small groups” or “I am better one-to-one” tells people which invitations to send you.' },
      { q: 'What if I keep cancelling at the last minute?', a: 'Make the plan smaller rather than dropping it: a shorter session, a group where you already know one person, a morning when you have more energy. If you do cancel, tell the organiser early and suggest another date.' },
      { q: 'Is it easier to get to know people by message first?', a: 'Writing first can take the edge off a first meeting, but a friendship is built by seeing each other. Keep the messages short, and use them to fix a date rather than to replace it.' },
    ],
    cta: { title: 'Prefer small groups?', body: 'Find an activity this week with a few people who share your interests, in real life.', label: 'Find my people' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: '15 group activities to meet people in Dubai', path: 'dubai/group-activities/' },
      { label: 'Lonely in Dubai: what actually helps', path: 'dubai/lonely/' },
      { label: 'Apps to make friends in Dubai', path: 'dubai/app-to-make-friends/' },
      { label: 'What to say to start a conversation', path: 'blog/what-to-say-start-conversation-activity/' },
      { label: 'How to start a small group yourself', path: 'blog/start-small-group-weekly-walk-book-club/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-introvert-friends-dubai',
    path: 'fr/blog/introverti-se-faire-des-amis-dubai/',
    city: 'Dubaï',
    published: '2026-11-05',
    updated: '2026-11-17',
    title: 'Se faire des amis à Dubaï quand on est introverti | IRLY',
    description: 'Pas besoin de grandes soirées pour se faire des amis à Dubaï. Introverti, les petits groupes et les rencontres répétées marchent mieux, et fatiguent moins.',
    h1: 'Se faire des amis à Dubaï quand on est introverti : une approche plus calme',
    lead: 'Si les soirées bondées t’épuisent, tu peux quand même construire de vraies amitiés à Dubaï. L’approche plus calme : des petits groupes, une activité qui parle à ta place, et revoir les mêmes personnes plutôt que d’en rencontrer beaucoup une seule fois.',
    sections: [
      {
        h2: 'Choisis de petits formats où le sujet est déjà là',
        html: `<p>Les grandes soirées de networking avantagent ceux qui aiment parler à des inconnus pendant des heures. Les introvertis sont souvent plus à l’aise avec une activité et un petit groupe :</p>
<ul>
<li><strong>Un cours ou un atelier</strong> avec les mêmes personnes chaque semaine : une langue, la cuisine, le dessin, un loisir créatif.</li>
<li><strong>Un sport en petit nombre :</strong> un match en double, une séance d’escalade, un groupe de course réparti par allure.</li>
<li><strong>Un club de lecture ou une soirée jeux de société,</strong> où la conversation a un sujet dès le départ.</li>
<li><strong>Une balade ou une randonnée tranquille,</strong> où l’on parle côte à côte et où un silence ne gêne personne.</li>
</ul>
<p>Tu peux parler de la recette, de l’itinéraire ou de la partie en cours, et les questions personnelles viennent plus tard, quand tu en as envie. Avant de t’inscrire, regarde deux choses : combien de personnes sont attendues, et s’il y a une heure de fin. Notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe pour rencontrer du monde à Dubaï</a> donne d’autres idées.</p>`,
      },
      {
        h2: 'Arrive avec un rôle ou une tâche',
        html: `<p>Le plus dur, ce sont les premières minutes, quand tout le monde est debout et que rien n’a commencé. Une petite mission les fait disparaître. Propose à l’organisateur de l’aider à installer, tiens les scores, apporte le jeu. Un rôle te donne une raison de dire un mot à chacun, et une raison de t’éloigner ensuite.</p>
<p>Deux autres façons d’alléger l’arrivée :</p>
<ul>
<li><strong>Écris au groupe ou à l’organisateur avant.</strong> Tu arrives en connaissant déjà un prénom, et quelqu’un t’attend.</li>
<li><strong>Arrive un peu en avance.</strong> Ça paraît illogique, mais saluer trois personnes au fil des arrivées est plus simple que d’entrer dans un cercle de quinze déjà formé.</li>
</ul>
<p>Pas besoin d’une phrase d’accroche brillante. Une question sur l’activité suffit : « C’est ta première fois ? » ou « Tu viens depuis longtemps ? ». Notre article <a href="../quoi-dire-pour-lancer-une-conversation-activite/">quoi dire pour lancer une conversation pendant une activité</a> en propose d’autres.</p>`,
      },
      {
        h2: 'Laisse la répétition faire le travail, puis passe au tête-à-tête',
        html: `<p>L’amitié naît du fait de revoir régulièrement les mêmes visages, pas d’une seule longue conversation. Retourne trois ou quatre fois à la même séance avant de juger. À ce moment-là, on connaît ton prénom, les échanges sont plus simples, et un café après devient naturel au lieu d’être forcé.</p>
<p>Dans un groupe régulier, personne n’attend que tu brilles le premier soir : ce qui compte, c’est de revenir. Quand tu te sens à l’aise avec une ou deux personnes, propose quelque chose à deux : un café avant le prochain cours, une balade après la séance. Donne un jour et une heure, la réponse sera plus simple.</p>`,
      },
      {
        h2: 'Gère ton énergie sur la semaine',
        html: `<ul>
<li><strong>Un ou deux plans par semaine suffisent.</strong> La régularité vaut mieux que l’intensité.</li>
<li><strong>Regarde la semaine entière.</strong> Si une journée de travail est remplie de réunions, ne cale pas ton cours ce soir-là. À Dubaï, traverser la ville aux heures de pointe avant une activité coûte aussi de l’énergie : près de chez toi ou du bureau, tu y retourneras plus facilement.</li>
<li><strong>Prévois ta sortie.</strong> Décide à l’avance combien de temps tu restes ; partir au bout d’une heure, c’est très bien. Annonce-le en arrivant (« je reste jusqu’à vingt heures ») et personne ne s’étonnera. Viens par tes propres moyens, pour repartir quand tu veux.</li>
<li><strong>Garde du calme après.</strong> Recharger fait partie du plan, ce n’est pas un échec.</li>
</ul>
<p>Une heure où tu étais vraiment là fait plus pour une amitié que trois heures passées à guetter la porte.</p>`,
      },
      {
        h2: 'Dis non au plan bruyant, et propose plus calme',
        html: `<p>Tôt ou tard, on t’invite à ce que tu redoutes : un brunch à trente, une soirée bondée. Dire oui à tout t’use ; réponds non tout court plusieurs fois de suite, et les invitations s’arrêtent. La réponse utile tient en deux temps : un non clair au format, un oui à la personne. Si c’est surtout l’alcool qui te freine, <a href="../se-faire-des-amis-sans-alcool-dubai/">se faire des amis à Dubaï sans boire</a> propose des plans construits autour d’autre chose.</p>
<ul>
<li>« Les grosses soirées, ce n’est pas mon truc, mais un café cette semaine me ferait plaisir. Jeudi après le travail ? »</li>
<li>« Je passe mon tour pour la fête. Tu viens au cours mardi ? On pourrait manger un morceau après. »</li>
</ul>
<p>Tu ne dois à personne une longue explication, ni des excuses pour ta façon de fonctionner.</p>
<p>Si le format calme que tu cherches n’existe pas près de chez toi, tu peux le créer : notre article <a href="../creer-un-petit-groupe-balade-club-lecture/">lancer ton propre petit groupe</a> explique comment. Pour trouver des participants, il y a les collègues, les voisins, les groupes communautaires et les applications. IRLY en fait partie : une application pour rencontrer des personnes qui partagent tes centres d’intérêt et faire des choses ensemble en vrai, pas une application de rencontres amoureuses. Chaque membre peut créer une activité et choisir combien de personnes peuvent venir, à partir de deux, et rejoindre une activité ouvre son chat : tu peux dire bonjour par écrit avant d’arriver. Elle est gratuite, disponible sur l’App Store pour iPhone et dans le navigateur ; l’application Android arrive bientôt.</p>`,
      },
      {
        h2: 'Quand une première rencontre te vide',
        html: `<p>Tu y es allé, tu as parlé, et tu rentres à plat. C’est de la fatigue, et elle ne dit pas grand-chose de la soirée elle-même. Attends le lendemain pour juger, puis pose-toi deux questions. Y avait-il une personne que j’aurais plaisir à revoir ? Et qu’est-ce qui m’a fatigué : les gens, ou le format, c’est-à-dire le bruit, la durée, la taille du groupe ?</p>
<p>Si c’est le format, change de format et garde l’habitude : un groupe plus petit, une séance plus courte, un matin au lieu d’un soir. S’il y a eu une bonne conversation, envoie un petit message à cette personne le lendemain ; par écrit c’est plus facile, et le fil n’est pas rompu.</p>
<p>L’introversion est un tempérament : il n’y a rien à corriger. Si ce qui te retient ressemble plus à de la peur qu’à de la fatigue, par exemple une appréhension qui dure des jours ou des envies auxquelles tu renonces, parles-en à un médecin ou à un professionnel de santé mentale ; <a href="../anxiete-sociale-nouvelle-ville-petits-pas/">anxiété sociale dans une nouvelle ville : les petits pas qui aident</a> traite ce versant. Pour une vue d’ensemble, lis <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> et <a href="../../dubai/sortir-seul/">sortir seul à Dubaï</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Est-ce plus difficile de se faire des amis à Dubaï quand on est introverti ?', a: 'Pas plus difficile, mais différent. Dubaï est une ville où beaucoup de gens viennent d’ailleurs et cherchent eux aussi à se faire un cercle. Ce qui change pour un introverti, c’est le chemin : des petits groupes réguliers et des tête-à-tête à la place des grandes soirées.' },
      { q: 'Faut-il dire aux autres que je suis introverti ?', a: 'Rien ne t’y oblige. Dire ce que tu aimes est plus utile qu’une étiquette : « je préfère les petits groupes » ou « je suis plus à l’aise à deux » indique aux autres quelles invitations t’envoyer.' },
      { q: 'Que faire si j’annule souvent à la dernière minute ?', a: 'Réduis le plan au lieu d’y renoncer : une séance plus courte, un groupe où tu connais déjà quelqu’un, un matin où tu as plus d’énergie. Si tu annules quand même, préviens l’organisateur tôt et propose une autre date.' },
      { q: 'Est-ce plus simple de faire connaissance par message d’abord ?', a: 'Écrire d’abord peut rendre la première rencontre moins intimidante, mais une amitié se construit en se voyant. Garde des messages courts, et sers-t’en pour fixer une date plutôt que pour la remplacer.' },
    ],
    cta: { title: 'Tu préfères les petits groupes ?', body: 'Trouve une activité cette semaine avec quelques personnes qui partagent tes centres d’intérêt, en vrai.', label: 'Trouver mes gens' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Applications pour se faire des amis à Dubaï', path: 'fr/dubai/application-pour-se-faire-des-amis/' },
      { label: 'Quoi dire pour lancer une conversation', path: 'fr/blog/quoi-dire-pour-lancer-une-conversation-activite/' },
      { label: 'Lancer ton propre petit groupe', path: 'fr/blog/creer-un-petit-groupe-balade-club-lecture/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-work-friends-dubai',
    path: 'blog/make-friends-at-work-dubai/',
    city: 'Dubai',
    published: '2026-11-06',
    updated: '2026-11-24',
    title: 'Making Friends at Work in Dubai Without Awkwardness | IRLY',
    description: 'Colleagues can become real friends in Dubai if you go slowly: small shared moments, one plan outside the office, and clear limits between work and friendship.',
    h1: 'Making friends at work in Dubai without making it awkward',
    lead: 'Yes, colleagues can become real friends in Dubai, and work is where many newcomers spend most of their waking hours, so it is a sensible place to start. Go step by step: small shared moments first, then one simple plan outside the office, while keeping work and friendship apart where it matters.',
    sections: [
      {
        h2: 'Start with small shared moments',
        html: `<p>Friendship at work is built from repetition, not from one big conversation. The same people, a few minutes at a time, several times a week.</p>
<ul>
<li><strong>Join the lunch or coffee break</strong> instead of eating at your desk. If there is no habit of eating together, start one: “I am going down for lunch at one, anyone coming?”</li>
<li><strong>Ask about life outside work,</strong> not only about projects: where they live, what they do at weekends, how long they have been here. In a city where most people arrived from somewhere else, “how did you end up in Dubai?” opens almost any conversation.</li>
<li><strong>Remember details.</strong> Asking later how the move, the trip or the weekend went shows you listened, and it is rarer than it should be.</li>
<li><strong>Be around at the edges of the day.</strong> The five minutes before a meeting starts or the walk to the car park are when people talk about something other than work.</li>
</ul>`,
      },
      {
        h2: 'Take one step outside the office',
        html: `<p>A colleague becomes a friend the first time you meet without work as the reason. Keep that first plan small and easy to say yes to: a coffee at the weekend, a walk, a game of padel, or joining something they already said they like.</p>
<ul>
<li><strong>Invite two or three people together.</strong> It feels lighter than a one-to-one invitation, for you and for them.</li>
<li><strong>Be precise.</strong> A day, a time and a place. “A few of us are getting coffee on Saturday morning near the Marina, want to come?” is easier to answer than “we should hang out”. The same applies to a team group chat; <a href="../group-chat-to-real-meetup/">turning a group chat into a real plan</a> shows how.</li>
<li><strong>Take a no lightly.</strong> Try once more another time, then let them come to you. Two polite refusals usually mean “not now”, and pressing costs you more at work than it would elsewhere.</li>
</ul>
<p>After a first plan that went well, propose the next one within a couple of weeks. <a href="../how-often-see-someone-become-friend/">How often you need to see someone before they become a friend</a> explains why the second and third meetings matter more than the first.</p>`,
      },
      {
        h2: 'Choose plans that suit a mixed team',
        html: `<p>Teams in Dubai often bring together many nationalities, religions and family situations. A plan that works for one group can quietly exclude another.</p>
<ul>
<li><strong>Do not make it only about drinks.</strong> A coffee, a meal or an activity includes colleagues who do not drink. Our guide to <a href="../make-friends-without-drinking-dubai/">making friends without drinking</a> has more ideas.</li>
<li><strong>Vary the hour.</strong> Parents are rarely free in the evening; a weekend morning or a lunch suits them better.</li>
<li><strong>Mind the calendar.</strong> During Ramadan, colleagues who fast may prefer to skip a daytime lunch, and an evening meal after sunset can be a good moment to share instead. Ask rather than assume.</li>
<li><strong>Keep the cost low.</strong> Not everyone on a team earns the same, and nobody likes to say so.</li>
</ul>`,
      },
      {
        h2: 'Keep work and friendship apart when it matters',
        html: `<ul>
<li><strong>Be careful with venting.</strong> Complaining about the company or a manager creates a quick bond, rarely a lasting one, and it can travel further than you intended.</li>
<li><strong>Think twice across a reporting line.</strong> Friendly is fine. A close friendship with someone you manage, or who manages you, needs more care: others will notice, and reviews and promotions get harder.</li>
<li><strong>Keep confidences in both directions.</strong> What a friend tells you over dinner does not belong in a meeting, and what you know from work does not belong at the dinner.</li>
<li><strong>Do not rely on work alone.</strong> Colleagues change jobs and leave the country, sometimes at short notice. Build at least one circle outside the office.</li>
</ul>`,
      },
      {
        h2: 'If your workplace makes it hard',
        html: `<p>Some jobs give little to work with: a very small team, shifts that do not overlap, colleagues much older or younger, or a culture where everyone leaves at six without a word. That says something about the place, not about you.</p>
<p>Look one step wider. People in the same building, the same business centre or the same profession are often easier to meet than your own team: a shared lunch spot, an industry meetup, a class nearby after work. <a href="../../dubai/networking/">Networking in Dubai</a> lists where professionals meet, and a contact made there can become a friend like any other. No office at all? <a href="../working-from-home-dubai-isolated/">Working from home in Dubai and feeling isolated</a> covers that case. Here on an internship? <a href="../make-friends-dubai-student-intern/">Making friends in Dubai as a student or intern</a> shows how to build a circle fast when your stay is short. If your hours are the problem rather than the people, see <a href="../shift-work-social-life-dubai/">keeping a social life on shift work in Dubai</a>.</p>`,
      },
      {
        h2: 'Widen your circle from there',
        html: `<p>Colleagues often know other newcomers, clubs and groups. Ask what they do at weekends and whether you can come along once; being introduced by someone is the easiest way into a group. For more ways to meet people outside the office, read <a href="../../dubai/make-friends/">how to make friends in Dubai</a> and our list of <a href="../../dubai/group-activities/">group activities to meet people in Dubai</a>.</p>
<p>Apps are another route when work does not provide enough. IRLY is one: an app to meet people who share your interests and do things together in real life, not a dating app, with communities by interest and activities any member can create. It is free, on the App Store for iPhone and in the browser; the Android app is coming soon.</p>`,
      },
    ],
    faq: [
      { q: 'Should I add colleagues on social media?', a: 'Wait until you have met outside work once. What you post is then seen at work too.' },
      { q: 'How do I invite a colleague without it seeming like a date?', a: 'Invite two or three people at once, choose daytime and a public place, and name the plan plainly: a coffee, a walk, a game. If they still read it differently, say clearly that you mean it as friends.' },
      { q: 'What if I am the only newcomer in a team that already knows each other?', a: 'Join what already exists before proposing something new: the lunch, the coffee run, the team chat. After a few weeks of showing up, an invitation from you will feel natural.' },
      { q: 'What happens to a work friendship when one of us changes job?', a: 'It either moves outside work or fades. If you already met outside the office, it usually continues; fix a plan in the first month after the move.' },
    ],
    cta: { title: 'Want a circle outside work?', body: 'Meet people who share your interests and do things together, in real life.', label: 'Find my people' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Making friends in Dubai as an introvert', path: 'blog/introvert-make-friends-dubai/' },
      { label: 'Lonely in Dubai: what actually helps', path: 'dubai/lonely/' },
      { label: 'Apps to make friends in Dubai', path: 'dubai/app-to-make-friends/' },
      { label: 'Social activities in Dubai, by interest', path: 'dubai/activities/' },
      { label: 'Making friends in Dubai in your 30s', path: 'blog/make-friends-dubai-30s/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-work-friends-dubai',
    path: 'fr/blog/amis-au-travail-dubai/',
    city: 'Dubaï',
    published: '2026-11-06',
    updated: '2026-11-24',
    title: 'Se faire des amis au travail à Dubaï sans malaise | IRLY',
    description: 'Des collègues peuvent devenir de vrais amis à Dubaï : avance doucement, propose un plan hors du bureau et garde des limites claires.',
    h1: 'Se faire des amis au travail à Dubaï sans malaise',
    lead: 'Oui, des collègues peuvent devenir de vrais amis à Dubaï, et le travail est l’endroit où beaucoup de nouveaux arrivants passent le plus clair de leur temps : c’est un point de départ logique. Avance pas à pas : d’abord de petits moments partagés, puis un plan simple hors du bureau, en gardant travail et amitié séparés là où ça compte.',
    sections: [
      {
        h2: 'Commence par de petits moments partagés',
        html: `<p>L’amitié au travail se construit par la répétition, pas par une grande conversation. Les mêmes personnes, quelques minutes à la fois, plusieurs fois par semaine.</p>
<ul>
<li><strong>Rejoins la pause déjeuner ou café</strong> au lieu de manger à ton bureau. S’il n’y a pas d’habitude de déjeuner ensemble, lance-la : « Je descends manger à 13 h, quelqu’un vient ? »</li>
<li><strong>Intéresse-toi à leur vie hors du travail,</strong> pas seulement aux projets : où ils habitent, ce qu’ils font le week-end, depuis quand ils sont là. Dans une ville où presque tout le monde vient d’ailleurs, « comment es-tu arrivé à Dubaï ? » ouvre à peu près toutes les conversations.</li>
<li><strong>Retiens les détails.</strong> Demander plus tard comment s’est passé le déménagement, le voyage ou le week-end montre que tu as écouté.</li>
<li><strong>Sois là aux bords de la journée.</strong> Les cinq minutes avant une réunion ou le trajet jusqu’au parking sont les moments où l’on parle d’autre chose que du travail.</li>
</ul>`,
      },
      {
        h2: 'Fais un pas hors du bureau',
        html: `<p>Un collègue devient un ami la première fois que vous vous voyez sans que le travail en soit la raison. Garde ce premier plan petit et facile à accepter : un café le week-end, une balade, une partie de padel, ou une activité qu’il a déjà dit aimer.</p>
<ul>
<li><strong>Invite deux ou trois personnes ensemble.</strong> C’est plus léger qu’une invitation en tête-à-tête, pour toi comme pour elles.</li>
<li><strong>Sois précis.</strong> Un jour, une heure, un lieu. « On prend un café samedi matin à quelques-uns du côté de la Marina, tu viens ? » appelle une réponse plus facilement que « il faudrait qu’on se voie ». C’est pareil dans le groupe de discussion de l’équipe ; <a href="../groupe-whatsapp-passer-a-une-vraie-rencontre/">faire d’un groupe de discussion une vraie sortie</a> montre comment faire.</li>
<li><strong>Prends un non avec légèreté.</strong> Repropose une fois, plus tard, puis laisse la personne venir vers toi. Deux refus polis veulent en général dire « pas maintenant », et insister coûte plus cher au travail qu’ailleurs.</li>
</ul>
<p>Après un premier plan réussi, propose le suivant dans les deux semaines. <a href="../combien-de-fois-se-voir-pour-devenir-amis/">Combien de fois il faut se voir avant de devenir amis</a> explique pourquoi la deuxième et la troisième rencontre comptent plus que la première.</p>`,
      },
      {
        h2: 'Choisis des plans qui conviennent à une équipe mélangée',
        html: `<p>À Dubaï, les équipes réunissent souvent beaucoup de nationalités, de religions et de situations familiales. Un plan qui convient à un groupe peut en exclure un autre sans bruit.</p>
<ul>
<li><strong>Ne fais pas tout tourner autour d’un verre.</strong> Un café, un repas ou une activité incluent les collègues qui ne boivent pas d’alcool. Notre article pour <a href="../se-faire-des-amis-sans-alcool-dubai/">se faire des amis sans boire d’alcool</a> donne d’autres idées.</li>
<li><strong>Varie les horaires.</strong> Les parents sont rarement libres le soir ; un matin de week-end ou un déjeuner leur convient mieux.</li>
<li><strong>Tiens compte du calendrier.</strong> Pendant le ramadan, les collègues qui jeûnent préféreront peut-être éviter un déjeuner, et un repas le soir, après le coucher du soleil, peut être un bon moment à partager. Demande plutôt que de supposer.</li>
<li><strong>Garde un budget modeste.</strong> Tout le monde ne gagne pas la même chose dans une équipe, et personne n’aime le dire.</li>
</ul>`,
      },
      {
        h2: 'Sépare travail et amitié quand ça compte',
        html: `<ul>
<li><strong>Attention à la critique facile.</strong> Se plaindre ensemble de l’entreprise ou d’un manager rapproche vite, rarement durablement, et ça peut circuler plus loin que prévu.</li>
<li><strong>Réfléchis à deux fois dans une ligne hiérarchique.</strong> Être cordial, c’est bien. Une amitié proche avec quelqu’un que tu encadres, ou qui t’encadre, demande plus de prudence : les autres le remarquent, et les évaluations comme les promotions se compliquent.</li>
<li><strong>Garde les confidences dans les deux sens.</strong> Ce qu’un ami te dit au dîner n’a pas sa place en réunion, et ce que tu sais par le travail n’a pas sa place au dîner.</li>
<li><strong>Ne compte pas que sur le travail.</strong> Les collègues changent de poste et quittent le pays, parfois très vite. Construis au moins un cercle en dehors du bureau.</li>
</ul>`,
      },
      {
        h2: 'Si ton lieu de travail s’y prête mal',
        html: `<p>Certains postes offrent peu de prises : une toute petite équipe, des horaires décalés qui ne se croisent pas, des collègues bien plus âgés ou plus jeunes, ou une culture où chacun part à 18 h sans un mot. Cela dit quelque chose du lieu, pas de toi.</p>
<p>Regarde un cran plus large. Les gens du même immeuble, du même centre d’affaires ou du même métier sont souvent plus faciles à rencontrer que ta propre équipe : une cantine partagée, une rencontre professionnelle, un cours à côté après le travail. <a href="../../dubai/networking/">Networking à Dubaï</a> indique où les professionnels se retrouvent, et un contact noué là peut devenir un ami comme un autre. Pas de bureau du tout ? <a href="../teletravail-dubai-isolement/">Télétravail à Dubaï : quand on se sent isolé</a> traite ce cas. Tu es en stage ? <a href="../se-faire-des-amis-dubai-etudiant-stagiaire/">Se faire des amis à Dubaï quand on est étudiant ou stagiaire</a> montre comment créer ton cercle vite quand ton séjour est court. Si ce sont tes horaires qui posent problème plutôt que les gens, lis <a href="../horaires-decales-vie-sociale-dubai/">garder une vie sociale avec des horaires décalés à Dubaï</a>.</p>`,
      },
      {
        h2: 'Élargis ton cercle à partir de là',
        html: `<p>Les collègues connaissent souvent d’autres nouveaux arrivants, des clubs et des groupes. Demande-leur ce qu’ils font le week-end et si tu peux venir une fois ; être présenté par quelqu’un est la façon la plus simple d’entrer dans un groupe. Pour d’autres façons de rencontrer du monde hors du bureau, lis <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> et notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe pour rencontrer du monde à Dubaï</a>.</p>
<p>Les applications sont une autre voie quand le travail ne suffit pas. IRLY en est une : une application pour rencontrer des personnes qui partagent tes centres d’intérêt et faire des choses ensemble dans la vraie vie, pas une application de rencontres amoureuses, avec des communautés par centre d’intérêt et des activités que chaque membre peut créer. Elle est gratuite, disponible sur l’App Store pour iPhone et dans le navigateur ; l’application Android arrive bientôt.</p>`,
      },
    ],
    faq: [
      { q: 'Faut-il ajouter ses collègues sur les réseaux sociaux ?', a: 'Attends de vous être vus une fois hors du bureau. Ce que tu publies sera ensuite vu au travail aussi.' },
      { q: 'Comment inviter un collègue sans que cela ressemble à un rendez-vous amoureux ?', a: 'Invite deux ou trois personnes à la fois, choisis la journée et un lieu public, et nomme le plan simplement : un café, une balade, une partie. Si la personne comprend autre chose, dis clairement que c’est amical.' },
      { q: 'Et si je suis le seul nouveau dans une équipe qui se connaît déjà ?', a: 'Rejoins ce qui existe avant de proposer du nouveau : le déjeuner, la pause café, la conversation de l’équipe. Après quelques semaines de présence, une invitation de ta part paraîtra naturelle.' },
      { q: 'Que devient une amitié de travail quand l’un des deux change de poste ?', a: 'Elle passe hors du travail ou elle s’efface. Si vous vous êtes déjà vus en dehors du bureau, elle continue en général ; fixe un plan dans le mois qui suit le départ.' },
    ],
    cta: { title: 'Envie d’un cercle hors du travail ?', body: 'Rencontre des personnes qui partagent tes centres d’intérêt et faites des choses ensemble, en vrai.', label: 'Trouver mes gens' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Se faire des amis à Dubaï quand on est introverti', path: 'fr/blog/introverti-se-faire-des-amis-dubai/' },
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Applications pour se faire des amis à Dubaï', path: 'fr/dubai/application-pour-se-faire-des-amis/' },
      { label: 'Activités à Dubaï par centre d’intérêt', path: 'fr/dubai/activites/' },
      { label: 'Se faire des amis à Dubaï dans la trentaine', path: 'fr/blog/se-faire-des-amis-dubai-trentaine/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-lonely-after-breakup',
    path: 'blog/lonely-after-breakup-new-city/',
    city: 'Dubai',
    published: '2026-11-06',
    updated: '2026-11-26',
    title: 'Lonely After a Breakup in a New City: First Steps | IRLY',
    description: 'A breakup far from home can leave you alone where your partner was your main person. Small first steps to rebuild a routine and your own circle in Dubai.',
    h1: 'Lonely after a breakup in a new city: first steps',
    lead: 'When you moved abroad for or with a partner, a breakup can take away your main person, your routine and some of your friends at once, and feeling very alone is a normal response. The first steps are small: look after the basics, get through the evenings and weekends with a plan, and start one circle that is yours.',
    sections: [
      {
        h2: 'Why it hits harder far from home',
        html: `<p>In a new city, a partner often fills the roles that friends and family fill at home: the person you eat with, plan weekends with and talk to at night. When that ends, several things stop on the same day. The flat is quieter, the habits you had as a pair have no second person, and the friends you saw may have been mostly shared, or mostly theirs.</p>
<p>There is also the question nobody at home has to ask: why am I here? If the move was for the relationship, the city itself can feel like part of what ended. None of this means you will stay alone. It means you are starting a social life of your own, later than you expected, and that takes time.</p>`,
      },
      {
        h2: 'Look after the basics first',
        html: `<ul>
<li><strong>Keep a simple rhythm:</strong> sleep at regular hours, three meals, some movement and time outside each day.</li>
<li><strong>Tell a few people you trust,</strong> here or back home, and put calls in the diary instead of waiting to feel like it. Mind the time difference and fix a regular hour.</li>
<li><strong>Tell one person at work,</strong> if you can, so that a bad day does not need explaining.</li>
<li><strong>Check what cannot wait.</strong> If your visa, housing or bank account is linked to your partner, find out early where you stand, from official sources or the bodies concerned. Other big choices, like leaving the city, can wait a few weeks.</li>
</ul>`,
      },
      {
        h2: 'Have a plan for evenings and weekends',
        html: `<p>The working day usually holds. The hard hours are the ones you used to share: after work, Friday night, the long middle of the weekend. Decide in advance what goes there, even something small.</p>
<ul>
<li><strong>One fixed thing on two weekday evenings:</strong> a class, a gym session at a set time, a walk along the same route.</li>
<li><strong>One plan before the weekend starts.</strong> A breakfast with a colleague, a call home, a morning activity in a group. <a href="../lonely-weekends-dubai/">Lonely on weekends in Dubai</a> goes through this in detail.</li>
<li><strong>Somewhere to be that is not the flat:</strong> a café where you can read, a library, a beach walk at sunset.</li>
<li><strong>Less scrolling late at night,</strong> and no checking what your former partner is doing. Muting their accounts for a while is not dramatic, it is practical.</li>
</ul>`,
      },
      {
        h2: 'What to do about shared friends',
        html: `<p>If most of your friends were shared, you do not have to choose sides or step away from everyone. Write to the people you feel close to and say it simply: “I would like to keep seeing you, on my own.” Suggest something small and one to one, where nobody has to manage the two of you in the same room.</p>
<p>Some will drift, and a few may stay closer to your former partner. That is not a verdict on you. Avoid asking friends to carry messages or report back; it puts them in the middle and can cost the friendship. Meanwhile, the circles you build yourself will give you people who know you on your own terms. And if you want friends rather than dates for now, see <a href="../single-in-dubai-friends-not-dates/">single in Dubai and looking for friends, not dates</a>.</p>`,
      },
      {
        h2: 'Rebuild a week that is yours',
        html: `<p>Choose one or two regular activities that you pick for yourself, with a set time each week: a class, a sport, a volunteering slot, a community around your language or a hobby. Something you had dropped because it did not suit you both is a good place to start.</p>
<p>Seeing the same people each week gives you something to look forward to and slowly builds friendships that have nothing to do with the relationship. If you have children and now look after them on your own for part of the week, <a href="../single-parent-make-friends-dubai/">making friends in Dubai as a single parent</a> looks at how to fit this around them. You do not need to tell anyone your story on day one. <a href="../../dubai/going-out-alone/">Going out alone in Dubai</a> helps with the first outings, and <a href="../../dubai/free-social-activities/">free social activities in Dubai</a> if money is tight after the separation. Apps are one more way to find groups: IRLY, for example, is an app to meet people who share your interests and do things together in real life, not a dating app. It is free, on the App Store for iPhone and in the browser; the Android app is coming soon.</p>`,
      },
      {
        h2: 'Staying or leaving, and when to ask for more help',
        html: `<p>You may think about going home in the first days. Sometimes that is the right choice, but it is rarely one to make in the worst week. If nothing forces a date on you, give yourself a month or two with a routine of your own, then decide with a clearer head, and talk it through with someone who knows you. If you do not feel safe, at home or around your former partner, none of this applies: leave as soon as you can and go to someone you trust.</p>
<p>If you feel low most days for weeks, cannot sleep or eat properly, or daily life becomes hard, talk to a doctor or a mental health professional where you live; it is a normal step. If you are in danger or think about harming yourself, call the emergency services right away: 999 (police) or 998 (ambulance) in the UAE, or the local emergency number where you are. For more ideas, read <a href="../../dubai/lonely/">what actually helps when you feel lonely in Dubai</a>.</p>`,
      },
    ],
    faq: [
      { q: 'How long does loneliness last after a breakup abroad?', a: 'It varies from person to person. It often eases as your own routine takes shape and you see the same people regularly. If it stays heavy for weeks, talk to a professional.' },
      { q: 'Is it normal to miss the routine as much as the person?', a: 'Yes. Shared habits give the day its shape, and losing them is felt at once. A few habits of your own help fill that space.' },
      { q: 'Is it too soon to meet new people?', a: 'Not for friendship. Group activities ask little of you and bring company without questions. There is no hurry for anything more.' },
      { q: 'What do I say when people ask about my partner?', a: 'One short sentence is enough: “We separated recently, I would rather not go into it.” Most people take the cue and move on.' },
    ],
    cta: { title: 'Starting your own circle?', body: 'Join a community around what you like and find a plan this week, in real life.', label: 'Join a community' },
    related: [
      { label: 'Lonely in Dubai: what actually helps', path: 'dubai/lonely/' },
      { label: 'Lonely on weekends in Dubai', path: 'blog/lonely-weekends-dubai/' },
      { label: 'Going out alone in Dubai', path: 'dubai/going-out-alone/' },
      { label: 'Free social activities in Dubai', path: 'dubai/free-social-activities/' },
      { label: 'Feeling lonely even with people around you', path: 'blog/lonely-even-with-people-around/' },
      { label: 'Lonely during the holidays far from home', path: 'blog/lonely-holidays-far-from-home/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-lonely-after-breakup',
    path: 'fr/blog/seul-apres-rupture-nouvelle-ville/',
    city: 'Dubaï',
    published: '2026-11-06',
    updated: '2026-11-26',
    title: 'Seul après une rupture loin de chez toi : premiers pas | IRLY',
    description: 'Seul après une rupture loin de chez toi ? Des premiers pas simples pour retrouver un rythme et construire ton propre cercle à Dubaï.',
    h1: 'Seul après une rupture loin de chez toi : les premiers pas',
    lead: 'Quand tu t’es installé à l’étranger pour ou avec ton ou ta partenaire, une rupture peut t’enlever d’un coup la personne la plus proche de toi, ta routine et une partie de tes amis, et te sentir très seul est une réaction normale. Les premiers pas sont petits : prendre soin de l’essentiel, passer les soirées et les week-ends avec un plan, et commencer un cercle qui soit le tien.',
    sections: [
      {
        h2: 'Pourquoi c’est plus dur loin de chez soi',
        html: `<p>Dans une nouvelle ville, le ou la partenaire tient souvent les rôles que tiennent ailleurs les amis et la famille : la personne avec qui tu manges, avec qui tu prévois le week-end, à qui tu parles le soir. Quand cela s’arrête, plusieurs choses s’arrêtent le même jour. L’appartement est plus silencieux, les habitudes à deux n’ont plus de deuxième personne, et les amis que tu voyais étaient peut-être surtout communs, ou surtout les siens.</p>
<p>Il y a aussi la question que personne ne se pose chez soi : qu’est-ce que je fais ici ? Si tu es venu pour la relation, la ville elle-même peut sembler faire partie de ce qui s’est terminé. Rien de tout cela ne veut dire que tu resteras seul. Cela veut dire que tu commences une vie sociale à toi, plus tard que prévu, et que cela prend du temps.</p>`,
      },
      {
        h2: 'Prends d’abord soin de l’essentiel',
        html: `<ul>
<li><strong>Garde un rythme simple :</strong> des heures de sommeil régulières, trois repas, un peu de mouvement et du temps dehors chaque jour.</li>
<li><strong>Préviens quelques personnes de confiance,</strong> ici ou au pays, et inscris des appels à l’agenda plutôt que d’attendre d’en avoir envie. Tiens compte du décalage horaire et fixe une heure régulière.</li>
<li><strong>Dis-le à une personne au travail,</strong> si tu peux, pour qu’une mauvaise journée n’ait pas besoin d’explication.</li>
<li><strong>Vérifie ce qui ne peut pas attendre.</strong> Si ton visa, ton logement ou ton compte bancaire dépend de ton ou ta partenaire, renseigne-toi tôt sur ta situation, auprès des sources officielles ou des organismes concernés. Les autres grandes décisions, comme quitter la ville, peuvent attendre quelques semaines.</li>
</ul>`,
      },
      {
        h2: 'Prévois tes soirées et tes week-ends',
        html: `<p>La journée de travail tient en général. Les heures difficiles sont celles que vous partagiez : la sortie du bureau, le vendredi soir, le long milieu du week-end. Décide à l’avance de ce qui les occupe, même quelque chose de petit.</p>
<ul>
<li><strong>Une chose fixe deux soirs par semaine :</strong> un cours, une séance de sport à heure fixe, une marche sur le même trajet.</li>
<li><strong>Un plan avant que le week-end commence.</strong> Un petit-déjeuner avec un collègue, un appel au pays, une activité de groupe le matin. <a href="../week-end-seul-dubai/">Seul le week-end à Dubaï</a> détaille tout cela.</li>
<li><strong>Un endroit où être qui ne soit pas l’appartement :</strong> un café où lire, une bibliothèque, une marche sur la plage au coucher du soleil.</li>
<li><strong>Moins d’écran tard le soir,</strong> et pas de coup d’œil à ce que fait ton ex. Masquer ses comptes pendant un temps n’a rien de dramatique, c’est pratique.</li>
</ul>`,
      },
      {
        h2: 'Et les amis communs ?',
        html: `<p>Si la plupart de tes amis étaient communs, tu n’as pas à choisir un camp ni à t’éloigner de tout le monde. Écris aux personnes dont tu te sens proche et dis-le simplement : « J’aimerais continuer à te voir, de mon côté. » Propose quelque chose de petit, en tête-à-tête, où personne n’a à gérer votre présence à tous les deux dans la même pièce.</p>
<p>Certains s’éloigneront, et quelques-uns resteront plus proches de ton ex. Ce n’est pas un verdict sur toi. Évite de demander à des amis de transmettre des messages ou de te rapporter des nouvelles : cela les met au milieu et peut coûter l’amitié. Pendant ce temps, les cercles que tu construis toi-même t’apporteront des personnes qui te connaissent pour toi. Et si tu veux des amis plutôt qu’une relation pour l’instant, lis <a href="../celibataire-dubai-amis-pas-rencontres/">célibataire à Dubaï : des amis, pas une relation</a>.</p>`,
      },
      {
        h2: 'Reconstruis une semaine à toi',
        html: `<p>Choisis une ou deux activités régulières, rien que pour toi, à heure fixe chaque semaine : un cours, un sport, un créneau de bénévolat, une communauté autour de ta langue ou d’un loisir. Une activité que tu avais abandonnée parce qu’elle ne vous convenait pas à tous les deux est un bon point de départ.</p>
<p>Revoir les mêmes personnes chaque semaine te donne quelque chose à attendre et construit peu à peu des amitiés qui n’ont rien à voir avec la relation. Si tu as des enfants et que tu t’en occupes désormais seul ou seule une partie de la semaine, <a href="../parent-solo-se-faire-des-amis-dubai/">parent solo à Dubaï : se faire des amis</a> explique comment organiser tout ça autour d’eux. Tu n’as pas à raconter ton histoire dès le premier jour. <a href="../../dubai/sortir-seul/">Sortir seul à Dubaï</a> aide pour les premières sorties, et les <a href="../../dubai/activites-gratuites/">activités gratuites à Dubaï</a> si le budget est serré après la séparation. Les applications sont un moyen de plus de trouver des groupes : IRLY, par exemple, est une application pour rencontrer des personnes qui partagent tes centres d’intérêt et faire des choses ensemble dans la vraie vie, pas une application de rencontres amoureuses. Elle est gratuite, disponible sur l’App Store pour iPhone et dans le navigateur ; l’application Android arrive bientôt.</p>`,
      },
      {
        h2: 'Rester ou partir, et quand demander plus d’aide',
        html: `<p>Tu penseras peut-être à rentrer dans les premiers jours. C’est parfois le bon choix, mais rarement un choix à faire pendant la pire semaine. Si rien ne t’impose une date, donne-toi un mois ou deux avec une routine à toi, puis décide à tête reposée, et parles-en avec quelqu’un qui te connaît. Si tu ne te sens pas en sécurité, chez toi ou face à ton ex, rien de cela ne s’applique : pars dès que tu peux et rejoins une personne de confiance.</p>
<p>Si tu te sens mal la plupart des jours pendant des semaines, si tu ne dors ou ne manges plus correctement, ou si le quotidien devient difficile, parle à un médecin ou à un professionnel de santé mentale là où tu vis ; c’est une démarche normale. Si tu es en danger ou si tu penses à te faire du mal, appelle tout de suite les secours : 999 (police) ou 998 (ambulance) aux Émirats, ou le numéro d’urgence local là où tu te trouves. Pour d’autres pistes, lis <a href="../../dubai/solitude/">ce qui aide vraiment quand on se sent seul à Dubaï</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Combien de temps dure la solitude après une rupture à l’étranger ?', a: 'Cela varie d’une personne à l’autre. Elle s’allège souvent quand ta propre routine s’installe et que tu revois régulièrement les mêmes personnes. Si elle reste lourde pendant des semaines, parles-en à un professionnel.' },
      { q: 'Est-ce normal que la routine me manque autant que la personne ?', a: 'Oui. Les habitudes partagées donnent sa forme à la journée, et leur perte se sent tout de suite. Quelques habitudes à toi aident à combler ce vide.' },
      { q: 'Est-ce trop tôt pour rencontrer de nouvelles personnes ?', a: 'Pas pour l’amitié. Les activités de groupe te demandent peu et apportent de la compagnie sans questions. Pour le reste, rien ne presse.' },
      { q: 'Que répondre quand on me demande des nouvelles de mon ou ma partenaire ?', a: 'Une phrase courte suffit : « Nous nous sommes séparés récemment, je préfère ne pas en parler. » La plupart des gens comprennent et passent à autre chose.' },
    ],
    cta: { title: 'Tu recommences ton propre cercle ?', body: 'Rejoins une communauté autour de ce que tu aimes et trouve un plan cette semaine, en vrai.', label: 'Rejoindre une communauté' },
    related: [
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Seul le week-end à Dubaï', path: 'fr/blog/week-end-seul-dubai/' },
      { label: 'Sortir seul à Dubaï', path: 'fr/dubai/sortir-seul/' },
      { label: 'Activités gratuites à Dubaï', path: 'fr/dubai/activites-gratuites/' },
      { label: 'Se sentir seul même entouré', path: 'fr/blog/se-sentir-seul-meme-entoure/' },
      { label: 'Seul pendant les fêtes loin de chez toi', path: 'fr/blog/seul-pendant-les-fetes-loin-de-chez-soi/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-gym-class-acquaintance-friend',
    path: 'blog/gym-class-acquaintance-to-friend/',
    city: 'Dubai',
    published: '2026-11-07',
    updated: '2026-12-01',
    title: 'From Gym or Class Acquaintance to Friend: Next Steps | IRLY',
    description: 'You see the same faces at the gym or in class every week. How to go from a nod to a name, then to a first plan, without making it awkward for anyone.',
    h1: 'From gym or class acquaintance to friend: the next steps',
    lead: 'If you already see someone every week at the gym or in a class, the hardest part is done. To turn that acquaintance into a friend, learn their name, use the few minutes before and after the session to talk, then suggest one small plan linked to the activity before moving outside it.',
    sections: [
      {
        h2: 'Move from nodding to names',
        html: `<p>Many of these friendships stop at the same point: you recognise each other, you smile, and that is it. The first step is simply to learn their name and give yours. A good moment is right after a session you both found hard: “That one was tough. I’m Alex, by the way.” Use their name the next time you see them. It sounds small, but it turns a familiar face into a person you know. Some people come only to focus on their workout; if someone keeps their headphones on and answers briefly, respect it and try with someone else.</p>`,
      },
      {
        h2: 'Choose the session that makes it easy',
        html: `<p>Friendship at the gym is mostly a question of timetable. You cannot get to know people you see once a month.</p>
<ul>
<li><strong>Keep the same session each week.</strong> A class at a fixed time has its regulars; a different time every week means different faces every week.</li>
<li><strong>Prefer formats where people interact:</strong> partner drills, team games, small-group training, a run that regroups at the end. A row of treadmills offers fewer openings than a class.</li>
<li><strong>Notice the habits of the place.</strong> Some groups stay for a coffee, stretch together or have a group chat. Joining what already exists is easier than inventing it.</li>
<li><strong>Stand in roughly the same spot.</strong> You end up next to the same neighbours, and they become familiar sooner.</li>
</ul>
<p>Why repetition matters is covered in <a href="../how-often-see-someone-become-friend/">how often to see someone before they become a friend</a>. To pick slots you will still be keeping in two months, see <a href="../weekly-routine-see-same-people-again/">building a routine that brings the same faces back</a>.</p>`,
      },
      {
        h2: 'Use the minutes before and after',
        html: `<p>The session itself is rarely the time to talk. The few minutes around it are. Arrive a little early or stay a little after, and build on what you already share:</p>
<ul>
<li><strong>Ask about the activity:</strong> how long they have been coming, which session they prefer, what they are working towards.</li>
<li><strong>Remember one detail</strong> and ask about it the next week: the race they mentioned, the trip, the new job.</li>
<li><strong>Share a little about yourself</strong> too, so the conversation goes both ways.</li>
</ul>
<p>After a few weeks of this, you know each other a bit beyond the activity, and a plan feels natural instead of sudden.</p>`,
      },
      {
        h2: 'Suggest a plan linked to the activity',
        html: `<p>The easiest first invitation stays close to what you already do together, so it does not feel like a big ask:</p>
<ul>
<li>a coffee or breakfast right after the session;</li>
<li>trying a different class, a longer session or a weekend outing together;</li>
<li>going to an event related to the activity, like a match to watch or a beginner workshop.</li>
</ul>
<p>Keep the wording open and easy to decline: “A few of us are getting coffee after, want to join?” Inviting two or three people from the group often feels more relaxed than a one-to-one plan. Swap numbers or join the group chat if there is one, so the next plan does not depend on bumping into each other.</p>`,
      },
      {
        h2: 'Read the signals, then step outside the activity',
        html: `<p>If they say yes and you enjoy it, suggest something away from the activity after a couple of these: a walk, a meal, a game. If they say no, look at how they say it. “Not today, but another time” with a counter-offer is a good sign; two vague answers in a row mean you can let them come to you. Either way, keep going to the session as before, so nothing feels strange. Not every acquaintance becomes a friend, and that is fine: a regular activity keeps bringing new faces. For more, read <a href="../../dubai/make-friends/">how to make friends in Dubai</a> and our list of <a href="../../dubai/group-activities/">group activities to meet people in Dubai</a>.</p>`,
      },
      {
        h2: 'When it stays at hello',
        html: `<p>Sometimes weeks pass and nothing moves. The reasons are often practical rather than personal.</p>
<ul>
<li><strong>You both rush off.</strong> Once a week, pick the session that comes before a free hour rather than before work.</li>
<li><strong>They already come with friends.</strong> Talk to the group, not only to one person, and say yes when they invite you along for a coffee.</li>
<li><strong>You never get past small talk.</strong> One slightly more personal question changes the level: what brought them to Dubai, what they do at the weekend. <a href="../what-to-say-start-conversation-activity/">What to say to start a conversation at an activity</a> has more.</li>
<li><strong>Starting a conversation feels frightening rather than awkward.</strong> Take smaller steps; <a href="../social-anxiety-new-city-small-steps/">social anxiety in a new city</a> describes them. If the fear is there most of the time or holds you back in daily life, talk to a doctor or a mental health professional.</li>
</ul>
<p>And if a session stays silent whatever you do, it may simply be the wrong setting: some classes are for training and nothing else. A club or a community built around meeting people gives more openings.</p>`,
      },
    ],
    faq: [
      { q: 'Does this work in a big gym with no classes?', a: 'It is harder, because nothing brings the same people together. Train at the same times, in the same area, and add one class or small-group session a week: that is where regulars get to know each other.' },
      { q: 'Is it odd to ask for someone’s number at the gym?', a: 'Not when it comes with a plan: “Shall I send you the details for Saturday?” You can also offer yours, or point to the group chat, so the other person chooses. If they hesitate, leave it there.' },
      { q: 'What if they think I am flirting?', a: 'Keep the first plans in a group, in the daytime and tied to the activity, and say plainly that you are looking for friends. If the other person still seems uneasy, step back and leave the next move to them.' },
      { q: 'What happens if I change gym or the class stops?', a: 'The link rarely survives unless it already exists outside the activity. Swap numbers and make one plan elsewhere before you leave or the class ends.' },
    ],
    cta: { title: 'Want more familiar faces?', body: 'Find a regular activity where the same people come back each week, in real life.', label: 'Find an activity' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: '15 group activities to meet people in Dubai', path: 'dubai/group-activities/' },
      { label: 'Making friends in Dubai as an introvert', path: 'blog/introvert-make-friends-dubai/' },
      { label: 'Social running clubs in Dubai', path: 'dubai/running-clubs/' },
      { label: 'How often to see someone before they become a friend', path: 'blog/how-often-see-someone-become-friend/' },
      { label: 'What to say to start a conversation', path: 'blog/what-to-say-start-conversation-activity/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-gym-class-acquaintance-friend',
    path: 'fr/blog/connaissance-sport-cours-devenir-ami/',
    city: 'Dubaï',
    published: '2026-11-07',
    updated: '2026-12-01',
    title: 'Salle de sport ou cours : d’une connaissance à un ami | IRLY',
    description: 'Tu croises les mêmes têtes à la salle de sport chaque semaine ? Comment s’y faire des amis : du bonjour au prénom, puis à un premier plan, sans gêne.',
    h1: 'Salle de sport ou cours : faire d’une connaissance un ami',
    lead: 'Si tu vois déjà quelqu’un chaque semaine à la salle ou en cours, le plus dur est fait. Pour en faire un ami, retiens son prénom, profite des quelques minutes avant et après la séance pour discuter, puis propose un petit plan lié à l’activité avant d’aller plus loin.',
    sections: [
      {
        h2: 'Passe du signe de tête au prénom',
        html: `<p>Beaucoup de ces amitiés bloquent au même endroit : on se reconnaît, on se sourit, et c’est tout. Le premier pas, c’est simplement d’apprendre son prénom et de donner le tien. Un bon moment : juste après une séance difficile pour tout le monde. « Elle était dure, celle-là. Moi, c’est Alex, au fait. » Utilise son prénom la fois suivante. Ça paraît anodin, mais un visage familier devient une personne que tu connais. Certains viennent seulement pour se concentrer sur leur entraînement : si quelqu’un garde ses écouteurs et répond en deux mots, respecte ce choix et essaie avec quelqu’un d’autre.</p>`,
      },
      {
        h2: 'Choisis la séance qui facilite les choses',
        html: `<p>Se faire des amis à la salle de sport est surtout une affaire d’horaires. On ne fait pas connaissance avec des gens qu’on croise une fois par mois.</p>
<ul>
<li><strong>Garde la même séance chaque semaine.</strong> Un cours à heure fixe a ses habitués ; un horaire différent chaque semaine, ce sont des visages différents chaque semaine.</li>
<li><strong>Préfère les formats où l’on interagit :</strong> exercices à deux, jeux d’équipe, entraînement en petit groupe, sortie de course à pied où l’on se regroupe à la fin. Une rangée de tapis de course offre moins d’ouvertures qu’un cours.</li>
<li><strong>Repère les habitudes du lieu.</strong> Certains groupes restent prendre un café, s’étirent ensemble ou ont un groupe de discussion. Rejoindre ce qui existe est plus simple que de l’inventer.</li>
<li><strong>Mets-toi à peu près au même endroit.</strong> Tu retrouves les mêmes voisins, et ils deviennent familiers plus vite.</li>
</ul>
<p>La part de la répétition est détaillée dans <a href="../combien-de-fois-se-voir-pour-devenir-amis/">combien de fois se voir avant de devenir amis</a>. Pour choisir des créneaux que tu tiendras encore dans deux mois, lis <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">construire une routine qui te fait revoir les mêmes visages</a>.</p>`,
      },
      {
        h2: 'Profite des minutes avant et après',
        html: `<p>Pendant la séance, on a rarement le temps de parler. Les quelques minutes autour, si. Arrive un peu en avance ou reste un peu après, et pars de ce que vous partagez déjà :</p>
<ul>
<li><strong>Parle de l’activité :</strong> depuis quand la personne vient, sa séance préférée, son objectif du moment.</li>
<li><strong>Retiens un détail</strong> et reviens-y la semaine suivante : la course dont vous aviez parlé, le voyage, le nouveau travail.</li>
<li><strong>Parle un peu de toi</strong> aussi, pour que l’échange aille dans les deux sens.</li>
</ul>
<p>Au bout de quelques semaines, vous vous connaissez un peu au-delà de l’activité, et proposer un plan paraît naturel plutôt que soudain.</p>`,
      },
      {
        h2: 'Propose un plan lié à l’activité',
        html: `<p>La première invitation la plus simple reste proche de ce que vous faites déjà ensemble, pour que ce ne soit pas une grosse demande :</p>
<ul>
<li>un café ou un petit-déjeuner juste après la séance ;</li>
<li>essayer ensemble un autre cours, une séance plus longue ou une sortie le week-end ;</li>
<li>aller à un événement lié à l’activité, comme un match à regarder ou un atelier pour débutants.</li>
</ul>
<p>Garde une formulation ouverte, facile à refuser : « On va prendre un café après à quelques-uns, tu viens ? » Inviter deux ou trois personnes du groupe est souvent plus détendu qu’un plan en tête-à-tête. Échangez vos numéros ou rejoins le groupe de discussion s’il y en a un, pour que le prochain plan ne dépende pas du hasard.</p>`,
      },
      {
        h2: 'Lis les signaux, puis sors du cadre de l’activité',
        html: `<p>Si la personne dit oui et que le moment est agréable, propose après deux ou trois fois quelque chose en dehors de l’activité : une balade, un repas, un jeu. Si elle dit non, regarde comment. « Pas aujourd’hui, mais une autre fois » avec une autre date proposée, c’est bon signe ; deux réponses vagues d’affilée, et tu peux la laisser revenir vers toi. Dans tous les cas, continue à venir à la séance comme avant, pour que rien ne devienne bizarre. Toutes les connaissances ne deviennent pas des amis, et ce n’est pas grave : une activité régulière amène sans cesse de nouveaux visages. Pour aller plus loin, lis <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> et notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe pour rencontrer du monde à Dubaï</a>.</p>`,
      },
      {
        h2: 'Quand ça reste au stade du bonjour',
        html: `<p>Parfois les semaines passent et rien ne bouge. Les raisons sont souvent pratiques plutôt que personnelles.</p>
<ul>
<li><strong>Vous repartez tous les deux en courant.</strong> Une fois par semaine, choisis la séance qui précède une heure libre plutôt que le travail.</li>
<li><strong>La personne vient déjà avec des amis.</strong> Parle au groupe, pas seulement à elle, et dis oui quand le groupe te propose un café.</li>
<li><strong>Vous n’allez jamais plus loin que les banalités.</strong> Une question un peu plus personnelle change le niveau : ce qui l’a amenée à Dubaï, ce qu’elle fait le week-end. <a href="../quoi-dire-pour-lancer-une-conversation-activite/">Quoi dire pour lancer une conversation pendant une activité</a> en propose d’autres.</li>
<li><strong>Engager la conversation te fait peur, au-delà de la simple gêne.</strong> Avance par plus petites étapes ; <a href="../anxiete-sociale-nouvelle-ville-petits-pas/">anxiété sociale dans une nouvelle ville</a> les décrit. Si cette peur est là la plupart du temps ou te freine au quotidien, parles-en à un médecin ou à un professionnel de santé mentale.</li>
</ul>
<p>Et si une séance reste silencieuse quoi que tu fasses, ce n’est peut-être pas le bon cadre : certains cours servent à s’entraîner, rien d’autre. Un club ou une communauté pensés pour se rencontrer offrent plus d’ouvertures.</p>`,
      },
    ],
    faq: [
      { q: 'Est-ce que ça marche dans une grande salle sans cours ?', a: 'C’est plus difficile, car rien ne réunit les mêmes personnes. Entraîne-toi aux mêmes horaires, dans la même zone, et ajoute un cours ou une séance en petit groupe par semaine : c’est là que les habitués font connaissance.' },
      { q: 'Est-ce bizarre de demander un numéro à la salle ?', a: 'Pas quand cela accompagne un plan : « Je t’envoie les infos pour samedi ? » Tu peux aussi donner le tien, ou indiquer le groupe de discussion, pour que l’autre choisisse. Si la personne hésite, n’insiste pas.' },
      { q: 'Et si la personne croit que je la drague ?', a: 'Garde les premiers plans à plusieurs, en journée et liés à l’activité, et dis simplement que tu cherches à te faire des amis. Si la personne semble quand même mal à l’aise, prends du recul et laisse-la revenir vers toi.' },
      { q: 'Que se passe-t-il si je change de salle ou si le cours s’arrête ?', a: 'Le lien tient rarement s’il n’existe pas déjà en dehors de l’activité. Échangez vos numéros et faites un plan ailleurs avant ton départ ou la fin du cours.' },
    ],
    cta: { title: 'Envie de plus de visages familiers ?', body: 'Trouve une activité régulière où les mêmes personnes reviennent chaque semaine, en vrai.', label: 'Trouver une activité' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Se faire des amis à Dubaï quand on est introverti', path: 'fr/blog/introverti-se-faire-des-amis-dubai/' },
      { label: 'Rejoindre un running club à Dubaï', path: 'fr/dubai/clubs-de-running/' },
      { label: 'Combien de fois se voir avant de devenir amis', path: 'fr/blog/combien-de-fois-se-voir-pour-devenir-amis/' },
      { label: 'Quoi dire pour lancer une conversation', path: 'fr/blog/quoi-dire-pour-lancer-une-conversation-activite/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-friends-dubai-30s',
    path: 'blog/make-friends-dubai-30s/',
    city: 'Dubai',
    published: '2026-11-07',
    updated: '2026-12-03',
    title: 'Making Friends in Dubai in Your 30s: What Changes | IRLY',
    description: 'In your 30s, people in Dubai have less free time and very different lives. How to make friends anyway: regular plans, a clear ask, and a circle of mixed ages.',
    h1: 'Making friends in Dubai in your 30s: what changes',
    lead: 'Making friends in your 30s in Dubai works, but not the way it did at 20: people have less free time, more varied lives and fewer late nights out. What helps is choosing regular plans that fit busy schedules, saying clearly that you want to meet people, and not limiting yourself to people at your exact stage of life.',
    sections: [
      {
        h2: 'What is different in your 30s',
        html: `<p>At this age, many people around you are busy with careers, partners or young children, and their free time is often planned weeks ahead. Friendships no longer grow from long nights out or years spent in the same classroom. That does not mean people are closed to new friends. Many want them too, especially those who moved here themselves. It just means friendship needs a bit more intention and a place in the calendar.</p>`,
      },
      {
        h2: 'Start from the week you already have',
        html: `<p>You do not need to add a second life to make friends. Many openings are already in your week; they only need one more step.</p>
<ul>
<li><strong>Work.</strong> A lunch with one colleague, then a plan outside the office. <a href="../make-friends-at-work-dubai/">Making friends at work in Dubai</a> covers how to do it without blurring work and friendship.</li>
<li><strong>The class or gym you already go to.</strong> Keeping the same session each week puts the same faces in front of you; <a href="../gym-class-acquaintance-to-friend/">from gym or class acquaintance to friend</a> gives the next steps.</li>
<li><strong>Where you live.</strong> The building, the compound, the dog walk, the school gate if you have children: people you pass every day and have never spoken to. If you are raising children on your own, <a href="../single-parent-make-friends-dubai/">making friends in Dubai as a single parent</a> starts from these places.</li>
<li><strong>Something you used to do.</strong> A sport or a hobby you dropped when work took over is an easy way back into a group.</li>
</ul>
<p>Pick one of these as your anchor and give it a couple of months before judging it. <a href="../weekly-routine-see-same-people-again/">A routine that brings the same faces back</a> explains how to turn it into a fixed slot. If you have been here a while and friendships still have not come, <a href="../still-no-friends-after-6-months-dubai/">still no friends after six months in Dubai</a> helps you take stock.</p>`,
      },
      {
        h2: 'Choose plans that fit a busy life',
        html: `<ul>
<li><strong>Regular and short:</strong> a weekly morning sport session, an evening class, a monthly book club. A fixed slot is easier to keep than a vague “let’s catch up”.</li>
<li><strong>Mornings and daytime:</strong> they often suit people who work long hours or keep evenings for family.</li>
<li><strong>Plans that welcome partners or children,</strong> if that is your situation or theirs: a walk, a picnic, a meetup in a park.</li>
</ul>
<p>Our list of <a href="../../dubai/group-activities/">group activities to meet people in Dubai</a> has ideas to start with. When the calendar fills faster than your energy, <a href="../say-yes-invitations-without-burning-out/">saying yes to invitations without burning out</a> helps you choose.</p>`,
      },
      {
        h2: 'Say clearly that you are looking for friends',
        html: `<p>In your 30s, saying “I’m fairly new here and trying to meet people” is not strange; many people will relate. Being direct saves time and makes it easier for others to invite you. When you get along with someone, suggest a specific plan with a day and a time rather than “we should meet up sometime”. Before you leave, agree on the next one: busy people keep what is in their calendar. If you are single and people assume you are looking for a date, <a href="../single-in-dubai-friends-not-dates/">single in Dubai and looking for friends, not dates</a> has wording for that.</p>`,
      },
      {
        h2: 'When your lives move at different speeds',
        html: `<p>In your 30s, friends often stop living the same week. One has a newborn, another travels for work, a third has just arrived and is free every evening. Friendships cope better when the plan adapts.</p>
<ul>
<li><strong>If they have young children and you do not:</strong> offer a breakfast, a walk with the pram or a visit to their place, and accept that the reply may take a day.</li>
<li><strong>If you are the one with children:</strong> when you have to say no, add what does work (“Saturday before ten is easy for me”).</li>
<li><strong>If you are single among couples:</strong> you do not have to wait for plans made for pairs. Invite one of them for a coffee or a class, and say you are happy to join group plans as you are.</li>
<li><strong>If they cancel often:</strong> do not read it as a verdict on you; a full week is reason enough. Keep the door open with a lighter plan, and keep building other circles alongside.</li>
</ul>
<p>A short message a day or two after a good meeting keeps things moving; <a href="../follow-up-message-after-meeting-someone/">following up after meeting someone</a> shows what to write.</p>`,
      },
      {
        h2: 'Mix ages and life stages',
        html: `<p>You do not need friends who are exactly your age or in exactly your situation. Single or in a couple, with or without children, a few years younger or older: shared interests matter more than matching lives. A mixed circle also means someone is free on the evenings when others are not. If it feels slow, that is normal at any age: closeness comes from regular plans over time, not from one good evening. For more, read <a href="../../dubai/make-friends/">how to make friends in Dubai</a> and, if quiet days weigh on you, <a href="../../dubai/lonely/">what actually helps when you feel lonely in Dubai</a>. If that weight is there most days, talking to a doctor or a mental health professional is a normal step.</p>`,
      },
    ],
    faq: [
      { q: 'Is it harder to make friends in your 30s?', a: 'It takes more planning, not more luck. There is less unstructured time than at 20, so friendships need a fixed slot. Many people are still open to new friends.' },
      { q: 'I work long hours. Where do I find the time?', a: 'Protect one slot a week as you would a meeting: an early session, a lunch, a Saturday morning. One plan you keep every week does more than three you cancel.' },
      { q: 'I have lived in Dubai for years and my circle has shrunk. Is it too late?', a: 'No. Say it as plainly as a newcomer would: “most of my friends have moved away and I am rebuilding”. Then start with one regular plan.' },
      { q: 'How long before I have a real circle?', a: 'There is no fixed time. With one regular plan a week, count in months rather than weeks; familiar faces come sooner than close friends.' },
    ],
    cta: { title: 'Busy week, little free time?', body: 'Find a regular activity that fits your schedule, with people who want to meet too, in real life.', label: 'Find my people' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Making friends at work in Dubai', path: 'blog/make-friends-at-work-dubai/' },
      { label: '15 group activities to meet people in Dubai', path: 'dubai/group-activities/' },
      { label: 'Apps to make friends in Dubai', path: 'dubai/app-to-make-friends/' },
      { label: 'Social activities in Dubai, by interest', path: 'dubai/activities/' },
      { label: 'Making friends in Dubai in your 40s and 50s', path: 'blog/make-friends-dubai-40s-50s/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-friends-dubai-30s',
    path: 'fr/blog/se-faire-des-amis-dubai-trentaine/',
    city: 'Dubaï',
    published: '2026-11-07',
    updated: '2026-12-03',
    title: 'Se faire des amis à Dubaï à 30 ans : ce qui change | IRLY',
    description: 'Dans la trentaine à Dubaï, on a moins de temps libre et des vies variées. Comment se faire des amis : plans réguliers, demande claire, âges mélangés.',
    h1: 'Se faire des amis à Dubaï dans la trentaine : ce qui change',
    lead: 'Se faire des amis à Dubaï dans la trentaine, c’est possible, mais pas comme à 20 ans : les gens ont moins de temps libre, des vies plus variées et moins de soirées qui finissent tard. Ce qui aide : choisir des plans réguliers qui collent à des emplois du temps chargés, dire clairement que tu cherches à rencontrer du monde, et ne pas te limiter aux personnes qui vivent exactement la même étape que toi.',
    sections: [
      {
        h2: 'Ce qui change dans la trentaine',
        html: `<p>À cet âge, beaucoup de gens autour de toi sont pris par leur carrière, leur couple ou de jeunes enfants, et leur temps libre se planifie souvent des semaines à l’avance. Les amitiés ne naissent plus des longues soirées ou des années passées sur les mêmes bancs. Ça ne veut pas dire que les gens sont fermés : beaucoup cherchent aussi de nouveaux amis, surtout ceux qui sont arrivés ici comme toi. Simplement, l’amitié demande un peu plus d’intention et une place dans l’agenda.</p>`,
      },
      {
        h2: 'Pars de la semaine que tu as déjà',
        html: `<p>Pas besoin d’ajouter une deuxième vie pour te faire des amis. Beaucoup d’occasions sont déjà dans ta semaine ; il ne leur manque qu’un pas de plus.</p>
<ul>
<li><strong>Le travail.</strong> Un déjeuner avec un collègue, puis un plan en dehors du bureau. <a href="../amis-au-travail-dubai/">Se faire des amis au travail à Dubaï</a> explique comment faire sans tout mélanger.</li>
<li><strong>Le cours ou la salle où tu vas déjà.</strong> Garder la même séance chaque semaine te fait recroiser les mêmes visages ; <a href="../connaissance-sport-cours-devenir-ami/">salle de sport ou cours : faire d’une connaissance un ami</a> explique la suite.</li>
<li><strong>Là où tu habites.</strong> L’immeuble, la résidence, la promenade du chien, la sortie de l’école si tu as des enfants : des gens que tu croises tous les jours sans leur avoir jamais parlé. Si tu élèves tes enfants seul ou seule, <a href="../parent-solo-se-faire-des-amis-dubai/">parent solo à Dubaï : se faire des amis</a> part de ces lieux-là.</li>
<li><strong>Quelque chose que tu faisais avant.</strong> Un sport ou un loisir abandonné quand le travail a pris le dessus est un moyen simple de retrouver un groupe.</li>
</ul>
<p>Choisis-en un comme point d’ancrage et laisse-lui un ou deux mois avant de le juger. <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">Une routine qui te fait revoir les mêmes visages</a> explique comment en faire un créneau fixe. Si tu es là depuis un moment et que ça n’a toujours pas pris, <a href="../toujours-pas-d-amis-apres-6-mois-dubai/">toujours pas d’amis après six mois à Dubaï</a> t’aide à faire le point.</p>`,
      },
      {
        h2: 'Choisis des plans compatibles avec une vie chargée',
        html: `<ul>
<li><strong>Réguliers et courts :</strong> une séance de sport le matin chaque semaine, un cours en soirée, un club de lecture une fois par mois. Un créneau fixe tient mieux qu’un vague « on se voit bientôt ».</li>
<li><strong>Le matin et en journée :</strong> ces horaires conviennent souvent à ceux qui travaillent tard ou gardent leurs soirées pour la famille.</li>
<li><strong>Des plans ouverts aux conjoints ou aux enfants,</strong> si c’est ta situation ou la leur : une balade, un pique-nique, une rencontre dans un parc.</li>
</ul>
<p>Notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe pour rencontrer du monde à Dubaï</a> donne des idées pour commencer. Quand l’agenda se remplit plus vite que ton énergie, <a href="../dire-oui-aux-invitations-sans-s-epuiser/">dire oui aux invitations sans s’épuiser</a> t’aide à choisir.</p>`,
      },
      {
        h2: 'Dis clairement que tu cherches des amis',
        html: `<p>Dans la trentaine, dire « Je suis arrivé(e) il y a peu et j’essaie de rencontrer du monde » n’a rien de bizarre : beaucoup s’y reconnaîtront. Être direct fait gagner du temps et aide les autres à t’inviter. Quand le courant passe avec quelqu’un, propose un plan précis, avec un jour et une heure, plutôt qu’un « faudrait qu’on se voie un de ces jours ». Avant de vous quitter, cale le suivant : les gens occupés gardent ce qui est dans leur agenda. Si tu es célibataire et qu’on suppose que tu cherches une relation, <a href="../celibataire-dubai-amis-pas-rencontres/">célibataire à Dubaï : des amis, pas une relation</a> propose des formulations.</p>`,
      },
      {
        h2: 'Quand vos vies n’avancent pas au même rythme',
        html: `<p>Dans la trentaine, tes amis n’ont souvent plus la même semaine que toi. L’un a un nouveau-né, l’autre voyage pour son travail, un troisième vient d’arriver et est libre tous les soirs. Les amitiés tiennent mieux quand le plan s’adapte.</p>
<ul>
<li><strong>Si la personne a de jeunes enfants et pas toi :</strong> propose un petit-déjeuner, une balade avec la poussette ou une visite chez elle, et accepte que la réponse mette un jour à venir.</li>
<li><strong>Si c’est toi qui as des enfants :</strong> quand tu dois dire non, ajoute ce qui marche (« le samedi avant dix heures, c’est facile pour moi »).</li>
<li><strong>Si tu es célibataire au milieu de couples :</strong> pas besoin d’attendre des plans pensés pour deux. Invite l’un d’eux pour un café ou un cours, et dis que tu viens volontiers aux plans de groupe tel(le) que tu es.</li>
<li><strong>Si la personne annule souvent :</strong> n’y vois pas un jugement sur toi ; une semaine pleine suffit à l’expliquer. Laisse la porte ouverte avec un plan plus léger, et continue de construire d’autres cercles à côté.</li>
</ul>
<p>Un message court un jour ou deux après une bonne rencontre entretient l’élan ; <a href="../message-apres-rencontre-relancer/">relancer quelqu’un après une rencontre</a> montre quoi écrire.</p>`,
      },
      {
        h2: 'Mélange les âges et les étapes de vie',
        html: `<p>Pas besoin d’amis qui ont exactement ton âge ou vivent exactement ta situation. Célibataire ou en couple, avec ou sans enfants, quelques années de plus ou de moins : les centres d’intérêt communs comptent plus que des vies identiques. Un cercle varié, c’est aussi quelqu’un de disponible les soirs où les autres ne le sont pas. Si ça te paraît lent, c’est normal à tout âge : la proximité vient de plans réguliers dans la durée, pas d’une seule bonne soirée. Pour aller plus loin, lis <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> et, si les journées calmes te pèsent, <a href="../../dubai/solitude/">ce qui aide vraiment quand on se sent seul à Dubaï</a>. Si ce poids est là presque tous les jours, en parler à un médecin ou à un professionnel de santé mentale est une démarche normale.</p>`,
      },
    ],
    faq: [
      { q: 'Est-ce plus difficile de se faire des amis à 30 ans ?', a: 'Ça demande plus d’organisation, pas plus de chance. On a moins de temps libre improvisé qu’à 20 ans, donc une amitié a besoin d’un créneau fixe. Beaucoup de gens restent ouverts à de nouvelles amitiés.' },
      { q: 'Je travaille beaucoup. Où trouver le temps ?', a: 'Protège un créneau par semaine comme tu protégerais une réunion : une séance tôt le matin, un déjeuner, un samedi matin. Un plan tenu chaque semaine fait plus que trois plans annulés.' },
      { q: 'Je vis à Dubaï depuis des années et mon cercle s’est réduit. Est-ce trop tard ?', a: 'Non. Dis-le aussi simplement qu’un nouvel arrivant : « la plupart de mes amis sont partis et je reconstruis ». Puis commence par un plan régulier.' },
      { q: 'Combien de temps avant d’avoir un vrai cercle ?', a: 'Il n’y a pas de délai fixe. Avec un plan régulier par semaine, compte en mois plutôt qu’en semaines ; les visages familiers viennent plus vite que les amis proches.' },
    ],
    cta: { title: 'Semaine chargée, peu de temps libre ?', body: 'Trouve une activité régulière qui colle à ton emploi du temps, avec des gens qui veulent aussi se rencontrer, en vrai.', label: 'Trouver mes gens' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Se faire des amis au travail à Dubaï', path: 'fr/blog/amis-au-travail-dubai/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Applications pour se faire des amis à Dubaï', path: 'fr/dubai/application-pour-se-faire-des-amis/' },
      { label: 'Activités à Dubaï par centre d’intérêt', path: 'fr/dubai/activites/' },
      { label: 'Se faire des amis à Dubaï après 40 ans', path: 'fr/blog/se-faire-des-amis-dubai-40-50-ans/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-friends-dubai-40s-50s',
    path: 'blog/make-friends-dubai-40s-50s/',
    city: 'Dubai',
    published: '2026-11-08',
    updated: '2026-12-08',
    title: 'Making Friends in Dubai in Your 40s and 50s | IRLY',
    description: 'New in Dubai in your 40s or 50s? Where friendships grow at this stage: roles that use your experience, inviting people home, and circles of all ages.',
    h1: 'Making friends in Dubai in your 40s and 50s: how to start',
    lead: 'Making friends in Dubai in your 40s and 50s is very possible, but it rarely happens at events built for a younger crowd. At this stage, friendships tend to grow from a role you take on, from people you invite into your home, and from shared values more than shared nights out. You also need fewer new friends than you might think: one or two people you can call often matter more than a full calendar.',
    sections: [
      {
        h2: 'What is specific at this stage',
        html: `<p>Many people arrive in Dubai at this age with a settled life: a senior job, teenage or grown-up children, sometimes children who stayed in another country. The ready-made social life that came with school gates or first jobs may not be there anymore. Many advertised events seem aimed at people in their twenties, and it is easy to conclude there is no place for you. That conclusion is usually wrong. Plenty of people your age moved here too and are looking for the same thing; they are simply in other places.</p>`,
      },
      {
        h2: 'Look for roles where your experience counts',
        html: `<p>At this stage, a role often works better than a mixer. When you help run something, you see the same people regularly and you have a reason to talk from the first day:</p>
<ul>
<li><strong>Volunteering</strong> with a regular slot, where your organisation or practical skills are useful.</li>
<li><strong>Mentoring or teaching a skill</strong> you know well: a language, a craft, a sport, your profession.</li>
<li><strong>A professional association or alumni group</strong> linked to your field, your country or your former university.</li>
<li><strong>A community around your language, culture or faith,</strong> where newcomers of all ages are usually welcome.</li>
<li><strong>A school or residents’ committee,</strong> if you have children at school or live in a community with shared spaces.</li>
</ul>
<p>Our list of <a href="../../dubai/group-activities/">group activities to meet people in Dubai</a> has more ideas to start with, and <a href="../../dubai/expat-communities/">expat communities in Dubai</a> covers groups built around a country or a language.</p>`,
      },
      {
        h2: 'When the routines that used to bring people are gone',
        html: `<p>At this age, the usual sources of new friends often dry up at the same time. Once children are older or studying elsewhere, the school gate no longer brings you new faces. A senior role can mean that colleagues report to you, which makes friendship at work more delicate. If you moved for a partner’s job, you may have no workplace here at all; <a href="../moved-for-partner-job-dubai-own-circle/">moving to Dubai for your partner’s job</a> deals with that situation. If you arrived as a couple, <a href="../new-dubai-couple-social-life/">building a social life as a new couple in Dubai</a> covers plans for two and time apart.</p>
<p>The answer is not to wait for a new structure to appear. Choose one on purpose: a weekly class, a volunteering shift, a sports session at the same hour. Familiar faces come from seeing the same people again, at any age; <a href="../weekly-routine-see-same-people-again/">a routine that brings the same faces back</a> shows how to set one up.</p>`,
      },
      {
        h2: 'Be the one who invites',
        html: `<p>Many people your age would like more friends but wait for someone else to take the first step. You can be that person. Invite two or three people you have met to a simple meal at home, suggest a regular weekend walk, or start a small monthly dinner where each guest brings someone new. An invitation to someone’s home feels personal in a way a group event does not, and many people find hosting easier at this stage of life. Keep it simple and regular: the same plan each month builds more than one big evening. If you would rather start a group around an interest, <a href="../start-small-group-weekly-walk-book-club/">how to start a small group yourself</a> walks through it.</p>`,
      },
      {
        h2: 'From a pleasant chat to a real friendship',
        html: `<p>Many people in their 40s and 50s have plenty of pleasant acquaintances and few close friends. The step between the two is usually a one-to-one plan. After a good conversation at a class, an event or a dinner, suggest something specific within a week or two: a coffee, a walk, a visit to a market you both mentioned. Say why (“I enjoyed talking about the book, shall we continue over coffee on Saturday?”) so it does not feel like a business meeting.</p>
<p>Then keep the rhythm without making it heavy. A short message after you meet, a second plan before too long, and an easy yes when they invite you back. <a href="../follow-up-message-after-meeting-someone/">Following up after meeting someone</a> has examples. Some people will not reply; at this age many lives are full, and that is rarely about you.</p>`,
      },
      {
        h2: 'Keep old friendships, and give new ones time',
        html: `<p>The friends you already have, at home or elsewhere, still count. Schedule calls with them instead of waiting for the right moment; they make the first months here lighter. With new people, do not filter by age: your next good friend may be ten years younger or older, and shared interests matter more than the same birth year. Expect it to take some months of regular plans, as at any age. If the quiet weeks start to weigh on you, talking to a doctor or a mental health professional is a normal step. For more, read <a href="../../dubai/make-friends/">how to make friends in Dubai</a> and <a href="../../dubai/lonely/">what actually helps when you feel lonely in Dubai</a>.</p>`,
      },
    ],
    faq: [
      { q: 'I don’t enjoy nightlife or loud events. What else is there?', a: 'Plenty. Daytime and weekend plans suit this stage well: a morning walk group, a class, a volunteering shift, a coffee after a session. They are quieter, easier for talking, and you see the same people each week.' },
      { q: 'Is it awkward to invite people I barely know to my home?', a: 'Less than it seems. Keep it small, simple and clear: two or three people, a relaxed meal, a time to finish. Many people are glad someone took the first step.' },
      { q: 'I manage a team. Can I still make friends through work?', a: 'Friendship with people who report to you stays delicate. Look sideways instead: peers at your level in other departments or companies, or a professional association in your field, where nobody reports to anyone.' },
      { q: 'My children have left and the house is quiet. Where do I start?', a: 'Start with one regular plan that fills a slot the children used to fill: a weekly class, a volunteering shift or a morning walk group. If the quiet weighs on you most days, talk to a doctor or a mental health professional.' },
    ],
    cta: { title: 'Ready to meet people at your own pace?', body: 'Find a regular activity with people who want to meet too, whatever their age, in real life.', label: 'Find my people' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Making friends in Dubai in your 30s', path: 'blog/make-friends-dubai-30s/' },
      { label: '15 group activities to meet people in Dubai', path: 'dubai/group-activities/' },
      { label: 'Social activities in Dubai, by interest', path: 'dubai/activities/' },
      { label: 'Expat communities in Dubai', path: 'dubai/expat-communities/' },
      { label: 'How to start a small group yourself', path: 'blog/start-small-group-weekly-walk-book-club/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-friends-dubai-40s-50s',
    path: 'fr/blog/se-faire-des-amis-dubai-40-50-ans/',
    city: 'Dubaï',
    published: '2026-11-08',
    updated: '2026-12-08',
    title: 'Se faire des amis à Dubaï après 40 ans : où commencer | IRLY',
    description: 'Nouveau ou nouvelle à Dubaï à 40 ou 50 ans ? Où naissent les amitiés à cet âge : un rôle qui valorise ton expérience, recevoir chez toi, amis de tous âges.',
    h1: 'Se faire des amis à Dubaï après 40 ans : par où commencer',
    lead: 'Se faire des amis à Dubaï à 40 ou 50 ans, c’est tout à fait possible, mais rarement dans des soirées pensées pour un public plus jeune. À cette étape, les amitiés naissent plutôt d’un rôle que tu prends, des personnes que tu invites chez toi, et de valeurs partagées plus que de sorties. Et il te faut moins de nouveaux amis que tu ne le crois : une ou deux personnes que tu peux appeler souvent comptent plus qu’un agenda plein.',
    sections: [
      {
        h2: 'Ce qui est propre à cette étape',
        html: `<p>Beaucoup de gens arrivent à Dubaï à cet âge avec une vie déjà installée : un poste à responsabilités, des enfants ados ou adultes, parfois des enfants restés dans un autre pays. La vie sociale toute faite qui venait avec l’école des enfants ou les premiers boulots n’est plus forcément là. Beaucoup d’événements annoncés semblent viser les vingtenaires, et on en conclut vite qu’il n’y a pas de place pour soi. C’est rarement vrai. De nombreuses personnes de ton âge sont arrivées ici aussi et cherchent la même chose : elles sont simplement ailleurs.</p>`,
      },
      {
        h2: 'Cherche des rôles où ton expérience compte',
        html: `<p>À cette étape, un rôle marche souvent mieux qu’une soirée de rencontres. Quand tu aides à faire tourner quelque chose, tu revois les mêmes personnes régulièrement et tu as une raison de parler dès le premier jour :</p>
<ul>
<li><strong>Du bénévolat</strong> avec un créneau régulier, où ton sens de l’organisation ou tes compétences pratiques servent.</li>
<li><strong>Du mentorat ou l’enseignement d’un savoir-faire</strong> que tu maîtrises : une langue, un loisir créatif, un sport, ton métier.</li>
<li><strong>Une association professionnelle ou un réseau d’anciens élèves</strong> lié à ton secteur, à ton pays ou à ton ancienne université.</li>
<li><strong>Une communauté autour de ta langue, de ta culture ou de ta foi,</strong> où les nouveaux arrivants de tous âges sont en général bien accueillis.</li>
<li><strong>Un comité de parents ou de résidents,</strong> si tes enfants sont scolarisés ou si tu vis dans une résidence avec des espaces communs.</li>
</ul>
<p>Notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe pour rencontrer du monde à Dubaï</a> donne d’autres idées pour commencer, et notre guide des <a href="../../dubai/communautes-expatries/">communautés d’expatriés à Dubaï</a> présente les groupes construits autour d’un pays ou d’une langue.</p>`,
      },
      {
        h2: 'Quand les routines qui amenaient du monde ont disparu',
        html: `<p>À cet âge, les sources habituelles de nouveaux amis se tarissent souvent en même temps. Une fois les enfants plus grands ou partis étudier ailleurs, la sortie de l’école ne t’amène plus de nouveaux visages. Un poste à responsabilités veut parfois dire que tes collègues sont sous ta direction, ce qui rend l’amitié au travail plus délicate. Si tu as suivi ton ou ta partenaire pour son poste, tu n’as peut-être aucun lieu de travail ici ; <a href="../suivre-partenaire-dubai-ton-propre-cercle/">suivre ton ou ta partenaire à Dubaï</a> traite de cette situation. Si tu t’installes en couple, <a href="../arriver-dubai-en-couple-vie-sociale/">arriver à Dubaï en couple et se construire une vie sociale</a> parle des plans à deux et du temps chacun de son côté.</p>
<p>La solution n’est pas d’attendre qu’un nouveau cadre apparaisse. Choisis-en un exprès : un cours chaque semaine, un créneau de bénévolat, une séance de sport à heure fixe. C’est en revoyant les mêmes personnes que des visages deviennent familiers, à tout âge ; <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">une routine qui te fait revoir les mêmes visages</a> montre comment en installer une.</p>`,
      },
      {
        h2: 'Sois la personne qui invite',
        html: `<p>Beaucoup de gens de ton âge aimeraient avoir plus d’amis, mais attendent que quelqu’un d’autre fasse le premier pas. Tu peux être cette personne. Invite deux ou trois personnes rencontrées à un repas simple chez toi, propose une balade régulière le week-end, ou lance un petit dîner mensuel où chaque invité amène quelqu’un de nouveau. Une invitation à la maison a quelque chose de personnel qu’un événement de groupe n’a pas, et beaucoup trouvent plus facile de recevoir à cette étape de la vie. Reste simple et régulier : le même plan chaque mois construit plus qu’une grande soirée. Si tu préfères lancer un groupe autour d’un centre d’intérêt, <a href="../creer-un-petit-groupe-balade-club-lecture/">créer ton propre petit groupe</a> explique comment faire.</p>`,
      },
      {
        h2: 'D’une conversation agréable à une vraie amitié',
        html: `<p>À 40 ou 50 ans, beaucoup de gens ont de nombreuses connaissances agréables et peu d’amis proches. Le pas entre les deux, c’est en général un plan à deux. Après une bonne conversation dans un cours, un événement ou un dîner, propose quelque chose de précis dans les quinze jours : un café, une balade, un marché dont vous avez parlé. Dis pourquoi (« j’ai aimé parler de ce livre, on continue autour d’un café samedi ? ») pour que ça ne ressemble pas à un rendez-vous professionnel.</p>
<p>Ensuite, garde le rythme sans l’alourdir. Un petit message après votre rencontre, un deuxième plan sans trop attendre, et un oui facile quand on t’invite en retour. <a href="../message-apres-rencontre-relancer/">Relancer quelqu’un après une rencontre</a> donne des exemples. Certaines personnes ne répondront pas ; à cet âge, beaucoup de vies sont pleines, et c’est rarement à cause de toi.</p>`,
      },
      {
        h2: 'Garde tes anciennes amitiés, et laisse du temps aux nouvelles',
        html: `<p>Les amis que tu as déjà, au pays ou ailleurs, comptent toujours. Prévois des appels avec eux au lieu d’attendre le bon moment : ils rendent les premiers mois ici plus légers. Avec les nouvelles personnes, ne trie pas par âge : ton prochain bon ami a peut-être dix ans de plus ou de moins, et les centres d’intérêt communs comptent plus que l’année de naissance. Compte quelques mois de plans réguliers, comme à tout âge. Si les semaines calmes commencent à te peser, en parler à un médecin ou à un professionnel de santé mentale est une démarche normale. Pour aller plus loin, lis <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> et <a href="../../dubai/solitude/">ce qui aide vraiment quand on se sent seul à Dubaï</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Je n’aime pas les soirées ni les endroits bruyants. Que faire d’autre ?', a: 'Beaucoup de choses. Les plans de journée et du week-end conviennent bien à cette étape : un groupe de marche le matin, un cours, un créneau de bénévolat, un café après une séance. C’est plus calme, on peut parler, et tu revois les mêmes personnes chaque semaine.' },
      { q: 'Est-ce gênant d’inviter chez moi des gens que je connais à peine ?', a: 'Moins qu’on ne le croit. Reste petit, simple et clair : deux ou trois personnes, un repas détendu, une heure de fin. Beaucoup sont contents que quelqu’un fasse le premier pas.' },
      { q: 'Je dirige une équipe. Puis-je quand même me faire des amis au travail ?', a: 'L’amitié avec des personnes sous ta direction reste délicate. Regarde plutôt à côté : des pairs de ton niveau dans d’autres services ou d’autres entreprises, ou une association professionnelle de ton domaine, où personne ne dépend de personne.' },
      { q: 'Mes enfants sont partis et la maison est calme. Par où commencer ?', a: 'Commence par un plan régulier qui remplit un créneau que les enfants occupaient : un cours chaque semaine, du bénévolat ou un groupe de marche le matin. Si ce calme te pèse presque tous les jours, parles-en à un médecin ou à un professionnel de santé mentale.' },
    ],
    cta: { title: 'Envie de rencontrer du monde à ton rythme ?', body: 'Trouve une activité régulière avec des gens qui veulent aussi se rencontrer, quel que soit leur âge, en vrai.', label: 'Trouver mes gens' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Se faire des amis à Dubaï dans la trentaine', path: 'fr/blog/se-faire-des-amis-dubai-trentaine/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Activités à Dubaï par centre d’intérêt', path: 'fr/dubai/activites/' },
      { label: 'Communautés d’expatriés à Dubaï', path: 'fr/dubai/communautes-expatries/' },
      { label: 'Lancer ton propre petit groupe', path: 'fr/blog/creer-un-petit-groupe-balade-club-lecture/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-couple-social-life-dubai',
    path: 'blog/new-dubai-couple-social-life/',
    city: 'Dubai',
    published: '2026-11-08',
    updated: '2026-12-10',
    title: 'New in Dubai as a Couple: Building a Social Life | IRLY',
    description: 'Moving to Dubai as a couple can turn into a bubble for two. How to build a shared circle, keep a few plans of your own, and find a pace that suits you both.',
    h1: 'New in Dubai as a couple: building a social life together',
    lead: 'Arriving in Dubai with a partner is a real help, but it also makes it easy to stay in a comfortable bubble for two. To build a social life as a couple, do a few regular things together where you meet other people, keep at least one plan each of your own, and talk openly about how much social time you each want.',
    sections: [
      {
        h2: 'Why couples can end up isolated',
        html: `<p>When you move with a partner, you always have someone to eat with, explore with and talk to in the evening. That is a good thing, and it also means there is less pressure to go out and meet people. Weeks pass, then months, and you realise you mostly see each other and a few colleagues. If one of you works long hours or travels a lot, the other often feels the gap first. None of this says anything bad about your relationship; it simply means your social life needs some attention, like everything else in a new city.</p>`,
      },
      {
        h2: 'Build a shared circle',
        html: `<ul>
<li><strong>Pick one regular activity you both enjoy</strong> where the same people come back: a weekend sport, a hiking group, a class, a quiz night, a volunteering slot.</li>
<li><strong>Invite people home.</strong> A simple meal with another couple, a neighbour or a colleague turns acquaintances into friends faster than meeting outside.</li>
<li><strong>Do not only look for other couples.</strong> Single friends, friends with children and friends without them all bring something different, and mixed groups keep your circle open.</li>
<li><strong>Say yes as a pair when you can,</strong> then invite them back a few weeks later so the contact does not fade.</li>
</ul>
<p>Our list of <a href="../../dubai/group-activities/">group activities to meet people in Dubai</a> has ideas you can try together. Your building is a good place to start as a couple too: see <a href="../meet-neighbours-building-community-dubai/">meeting your neighbours in Dubai</a>. If a baby arrives, <a href="../new-parents-make-friends-dubai/">making friends as new parents in Dubai</a> covers how your social life changes.</p>`,
      },
      {
        h2: 'Keep a few plans of your own',
        html: `<p>A shared circle grows faster when each of you also has something on your own: one activity a week, a class, a sport or a community around your language or work. You meet people you would not meet together, and you can bring them into the shared circle later. It also avoids a common pattern where one partner organises the whole social life and the other simply follows. If going alone feels uncomfortable at first, our guide on <a href="../../dubai/going-out-alone/">going out alone in Dubai</a> can help.</p>`,
      },
      {
        h2: 'Agree on a pace that suits you both',
        html: `<p>Partners rarely want the same amount of social time. One may want plans every weekend, the other a quiet evening after a long week. Talk about it openly: how many plans a week feel right, which evenings stay free for just the two of you, and who you would each like to see more. A small compromise, like one shared plan and one solo plan each week, usually works better than one of you always giving in. If the move puts real strain on your relationship, or one of you feels low for weeks, a couples counsellor or a mental health professional can help; it is a normal step. For more ideas, read <a href="../../dubai/make-friends/">how to make friends in Dubai</a>.</p>`,
      },
      {
        h2: 'When one of you works far more than the other',
        html: `<p>In many couples who move, one partner often starts a demanding job straight away and the other arrives with more free time, sometimes without a work visa or a network yet. The partner with free time usually builds the first contacts, and that is fine, as long as it does not quietly become their job alone. Share the load in small ways: the busier partner can bring one colleague and their partner to a weekend lunch, while the other brings people from a class or a sport. If your schedules barely overlap, protect one fixed shared slot each week and fill it with something social rather than errands. The partner who arrived without a job of their own may need more than a shared circle; <a href="../moved-for-partner-job-dubai-own-circle/">moving to Dubai for your partner’s job</a> covers that side.</p>`,
      },
      {
        h2: 'Turning new acquaintances into friends you both see',
        html: `<p>Couples often meet plenty of people in the first months and keep almost none of them. What makes the difference is repetition: seeing the same people again within a week or two, not once a quarter. After a pleasant evening, one of you sends a short message the next day and suggests a precise plan; <a href="../follow-up-message-after-meeting-someone/">a simple follow-up message</a> shows how. Agree between you on who follows up with whom, so nobody assumes the other did it. A regular slot helps even more, such as the same brunch spot on the first Saturday of the month, open to whoever you have met recently; <a href="../weekly-routine-see-same-people-again/">a routine that brings the same faces back</a> explains why this works. One option among others is IRLY, an app to meet people who share your interests and do things together in real life: you can join a community around something you both like, or create an activity and invite people you have met.</p>`,
      },
    ],
    faq: [
      { q: 'How do we meet other couples in Dubai?', a: 'Through things couples already do: weekend sports, hiking groups, cooking or dance classes, and the partners of colleagues. Inviting one couple you get on with for a simple meal often leads to meeting their friends too.' },
      { q: 'What if my partner does not want to go out as much as I do?', a: 'Let them choose the format now and then: a lunch at home, a walk or a small dinner often suits a quieter partner better than a big night out. Going to some plans on your own is fine too; it does not mean you are drifting apart.' },
      { q: 'Is it fine to have friends my partner does not really know?', a: 'Yes. Each of you having a few people of your own makes the shared circle richer and takes pressure off the relationship. Introduce them when it feels natural, without forcing it.' },
      { q: 'How long does it take to build a social circle as a couple?', a: 'It is usually counted in months rather than weeks. Going back to the same activities regularly matters more than how many people you meet at first.' },
    ],
    cta: { title: 'Looking for plans for two?', body: 'Find a regular activity you can join together, with people who want to meet too, in real life.', label: 'Find an activity' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: '15 group activities to meet people in Dubai', path: 'dubai/group-activities/' },
      { label: 'Lonely on weekends in Dubai', path: 'blog/lonely-weekends-dubai/' },
      { label: 'Moved to Dubai for your partner’s job', path: 'blog/moved-for-partner-job-dubai-own-circle/' },
      { label: 'Expat communities in Dubai', path: 'dubai/expat-communities/' },
      { label: 'Moving to Dubai: a checklist for your first months', path: 'dubai/moving-to-dubai/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-couple-social-life-dubai',
    path: 'fr/blog/arriver-dubai-en-couple-vie-sociale/',
    city: 'Dubaï',
    published: '2026-11-08',
    updated: '2026-12-10',
    title: 'En couple à Dubaï : construire une vie sociale à deux | IRLY',
    description: 'Arriver à Dubaï en couple peut vite devenir une bulle à deux. Comment créer un cercle commun, garder chacun ses plans et trouver un rythme qui vous va.',
    h1: 'En couple à Dubaï : construire une vie sociale à deux',
    lead: 'Arriver à Dubaï à deux est une vraie aide, mais ça rend aussi très facile de rester dans une bulle confortable. Pour construire une vie sociale en couple, choisis avec ton ou ta partenaire quelques activités régulières où vous rencontrez d’autres gens, garde au moins un plan rien qu’à toi, et parle franchement du temps social que chacun de vous souhaite.',
    sections: [
      {
        h2: 'Pourquoi un couple peut finir isolé',
        html: `<p>Quand tu déménages à deux, tu as toujours quelqu’un avec qui manger, découvrir la ville et parler le soir. C’est une chance, et c’est aussi pour ça qu’on ressent moins le besoin de sortir rencontrer du monde. Les semaines passent, puis les mois, et tu te rends compte que vous ne voyez presque que l’un l’autre et quelques collègues. Si l’un de vous travaille tard ou voyage souvent, l’autre ressent souvent le manque en premier. Ça ne dit rien de négatif sur votre couple : votre vie sociale demande simplement un peu d’attention, comme tout le reste dans une nouvelle ville.</p>`,
      },
      {
        h2: 'Construis un cercle commun',
        html: `<ul>
<li><strong>Choisis avec ton ou ta partenaire une activité régulière qui vous plaît à tous les deux,</strong> où les mêmes personnes reviennent : un sport le week-end, un groupe de randonnée, un cours, une soirée quiz, un créneau de bénévolat.</li>
<li><strong>Invite des gens chez vous.</strong> Un repas simple avec un autre couple, un voisin ou une collègue transforme des connaissances en amis plus vite qu’une sortie dehors.</li>
<li><strong>Ne cherche pas que d’autres couples.</strong> Les amis célibataires, ceux qui ont des enfants et ceux qui n’en ont pas apportent chacun quelque chose de différent, et les groupes mixtes gardent votre cercle ouvert.</li>
<li><strong>Dis oui à deux quand c’est possible,</strong> puis propose un plan à ton tour quelques semaines plus tard pour que le contact ne s’éteigne pas.</li>
</ul>
<p>Notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe pour rencontrer du monde à Dubaï</a> donne des idées à tester ensemble. Ton immeuble est aussi un bon point de départ à deux : lis <a href="../rencontrer-ses-voisins-dubai-immeuble-residence/">rencontrer ses voisins à Dubaï</a>. Si un bébé arrive, <a href="../jeunes-parents-se-faire-des-amis-dubai/">se faire des amis quand on devient parents à Dubaï</a> explique comment votre vie sociale change.</p>`,
      },
      {
        h2: 'Garde quelques plans rien qu’à toi',
        html: `<p>Un cercle commun grandit plus vite quand chacun de vous a aussi quelque chose de son côté : une activité par semaine, un cours, un sport ou une communauté autour de sa langue ou de son métier. Tu rencontres des gens que vous n’auriez pas rencontrés ensemble, et tu peux les faire entrer plus tard dans le cercle commun. Ça évite aussi un schéma fréquent où l’un organise toute la vie sociale et l’autre se contente de suivre. Si sortir seul ou seule te met mal à l’aise au début, notre guide <a href="../../dubai/sortir-seul/">sortir seul à Dubaï</a> peut aider.</p>`,
      },
      {
        h2: 'Trouve un rythme qui vous convient à tous les deux',
        html: `<p>Deux partenaires veulent rarement la même dose de vie sociale. L’un a envie de plans chaque week-end, l’autre d’une soirée calme après une longue semaine. Parles-en franchement avec ton ou ta partenaire : combien de plans par semaine vous semblent justes, quelles soirées restent rien qu’à vous deux, et qui chacun aimerait voir plus souvent. Un petit compromis, comme un plan commun et un plan en solo chaque semaine, marche en général mieux que si l’un de vous cède toujours. Si le déménagement met votre couple sous tension, ou si l’un de vous se sent mal pendant des semaines, un conseiller conjugal ou un professionnel de santé mentale peut aider : c’est une démarche normale. Pour d’autres idées, lis <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a>.</p>`,
      },
      {
        h2: 'Quand l’un de vous travaille beaucoup plus que l’autre',
        html: `<p>Dans beaucoup de couples qui s’installent, l’un commence tout de suite un poste prenant et l’autre arrive avec plus de temps libre, parfois sans visa de travail ni réseau. C’est souvent ce partenaire-là qui crée les premiers contacts, et c’est très bien, tant que ça ne devient pas discrètement sa tâche à lui seul ou à elle seule. Partagez la charge par petites touches : celui qui travaille beaucoup peut inviter un collègue et son ou sa partenaire à un déjeuner le week-end, pendant que l’autre fait venir des gens rencontrés à un cours ou au sport. Si vos horaires se croisent à peine, protège un créneau commun fixe chaque semaine et remplis-le avec quelque chose de social plutôt qu’avec des courses. Si c’est toi qui es arrivé ou arrivée sans emploi, tu as parfois besoin de plus qu’un cercle commun ; <a href="../suivre-partenaire-dubai-ton-propre-cercle/">suivre ton ou ta partenaire à Dubaï</a> parle de ce côté-là.</p>`,
      },
      {
        h2: 'Transformer des connaissances en amis que vous voyez tous les deux',
        html: `<p>Les couples rencontrent souvent beaucoup de monde les premiers mois et n’en gardent presque personne. Ce qui fait la différence, c’est la répétition : revoir les mêmes personnes dans la semaine ou les deux semaines qui suivent, pas une fois par trimestre. Après une bonne soirée, l’un de vous envoie un court message le lendemain et propose un plan précis ; <a href="../message-apres-rencontre-relancer/">un message simple pour relancer</a> montre comment. Mettez-vous d’accord sur qui relance qui, pour que personne ne croie que l’autre l’a fait. Un rendez-vous régulier aide encore plus, comme le même brunch le premier samedi du mois, ouvert aux gens rencontrés récemment ; <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">une routine qui te fait revoir les mêmes visages</a> explique pourquoi ça marche. IRLY est une option parmi d’autres : une application pour rencontrer des gens qui partagent tes centres d’intérêt et faire des choses ensemble en vrai, où tu peux rejoindre une communauté autour d’un intérêt commun, ou créer une activité et y inviter les gens rencontrés.</p>`,
      },
    ],
    faq: [
      { q: 'Comment rencontrer d’autres couples à Dubaï ?', a: 'Par ce que les couples font déjà : sport le week-end, groupes de randonnée, cours de cuisine ou de danse, et les partenaires de tes collègues. Inviter un couple avec qui le courant passe à un repas simple permet souvent de rencontrer aussi leurs amis.' },
      { q: 'Et si mon ou ma partenaire veut moins sortir que moi ?', a: 'Laisse-lui parfois choisir le format : un déjeuner à la maison, une balade ou un petit dîner conviennent souvent mieux qu’une grande soirée à quelqu’un qui sort moins. Y aller seul ou seule de temps en temps ne veut pas dire que vous vous éloignez.' },
      { q: 'Est-ce normal d’avoir des amis que mon ou ma partenaire connaît peu ?', a: 'Oui. Que chacun ait quelques personnes à soi enrichit le cercle commun et enlève de la pression au couple. Présente-les quand ça vient naturellement, sans forcer.' },
      { q: 'Combien de temps faut-il pour se construire un cercle en couple ?', a: 'Ça se compte en général en mois plutôt qu’en semaines. Retourner régulièrement aux mêmes activités compte plus que le nombre de gens rencontrés au début.' },
    ],
    cta: { title: 'Envie de plans à deux ?', body: 'Trouve une activité régulière à rejoindre ensemble, avec des gens qui veulent aussi se rencontrer, en vrai.', label: 'Trouver une activité' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Seul le week-end à Dubaï', path: 'fr/blog/week-end-seul-dubai/' },
      { label: 'Suivre ton ou ta partenaire à Dubaï', path: 'fr/blog/suivre-partenaire-dubai-ton-propre-cercle/' },
      { label: 'Communautés d’expatriés à Dubaï', path: 'fr/dubai/communautes-expatries/' },
      { label: 'S’installer à Dubaï : la checklist des premiers mois', path: 'fr/dubai/s-installer/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-moved-for-partner-own-circle',
    path: 'blog/moved-for-partner-job-dubai-own-circle/',
    city: 'Dubai',
    published: '2026-11-09',
    updated: '2026-12-17',
    title: 'Moved to Dubai for Your Partner’s Job? Your Own Circle | IRLY',
    description: 'Moved to Dubai for your partner’s job? How to give your days a structure of their own, build a circle that is yours and talk about it at home.',
    h1: 'Moved to Dubai for your partner’s job: building your own circle',
    lead: 'When you move to Dubai for your partner’s job, they arrive with colleagues, a schedule and a reason to be here, while you often start with empty days. Building your own circle means giving your week a structure of its own, meeting people through what you like rather than through their work, and talking openly at home about how it feels.',
    sections: [
      {
        h2: 'Why it feels different when you followed someone',
        html: `<p>Your partner’s new job comes with a ready-made routine: an office, a team, lunches and sometimes work events. You may have left a job, friends and a role that said a lot about who you are, and arrived without any of that. It is common to be glad about the move and still feel unsure where you fit. Some people also feel that their days are organised around someone else’s schedule. None of this means the move was a mistake; it means you need a life here that does not depend only on your partner’s.</p>`,
      },
      {
        h2: 'Give your week its own structure',
        html: `<p>Empty days are the hardest part, so start by placing a few fixed points in them:</p>
<ul>
<li><strong>Two or three regular slots a week</strong> at set times: a class, a sport, a volunteering shift, a language course.</li>
<li><strong>Daytime activities,</strong> which are often easier to join and less crowded than evening events.</li>
<li><strong>A project of your own:</strong> learning a skill, studying, freelancing or looking for work, if that suits you.</li>
</ul>
<p>Our list of <a href="../../dubai/group-activities/">group activities to meet people in Dubai</a> has ideas to fill these slots. <a href="../volunteering-meet-people-dubai/">Volunteering in Dubai</a> is another way to give your week fixed slots and people to see again.</p>`,
      },
      {
        h2: 'Build a circle that is yours',
        html: `<p>Your partner’s colleagues and their own partners can be a good start, but if they are your only circle, your social life depends on one workplace. Look for people through what you like: a community around your language or your former profession, a regular sport, a volunteering group, a professional network in your field. In these groups, many people also moved for someone else’s job and are looking for the same thing. Going on your own may feel strange at first; our guide on <a href="../../dubai/going-out-alone/">going out alone in Dubai</a> can help. When you get on well with someone, suggest a plan with just the two of you before bringing partners in, so the friendship starts as yours.</p>`,
      },
      {
        h2: 'When your partner works long hours or travels',
        html: `<p>New jobs often come with long days, late calls or trips, and evenings at home alone can make the first months feel longer. Treat those evenings as slots to plan rather than gaps to wait through. If you know a trip is coming, book something for those days in advance: a class, a dinner with someone you have met once or twice, a weekend activity you would not choose as a couple. Keep a small routine you enjoy for the quiet evenings too, such as a walk at the same time or a call with a friend back home. The aim is not to be busy every night, but to stop your week from depending on when your partner gets home. Weekends can feel the same way, and our post on <a href="../lonely-weekends-dubai/">lonely weekends in Dubai</a> has ideas for them.</p>`,
      },
      {
        h2: 'Keep something of your old life',
        html: `<p>Following someone can feel like putting your own story on hold. Keeping a thread of it helps: stay in touch with former colleagues, follow your field, keep up a skill or a hobby you had before. If you worked in a profession, a professional network in Dubai can give you both conversations and people who see you for what you do, not only as someone’s partner. Friends back home matter as well, but plan calls rather than leaving them to chance, and do not let them replace the effort of meeting people here. Our post on <a href="../what-to-say-start-conversation-activity/">what to say to start a conversation at an activity</a> can help with those first exchanges.</p>`,
      },
      {
        h2: 'Talk about it at home, and look after yourself',
        html: `<p>It is easy to keep these feelings to yourself, especially while your partner is settling into a new job. Say plainly how your days feel and what would help: a weekend plan you choose, one evening a week kept for your own activity, or simply being asked how your week went. Shared plans as a couple matter too, and our post on <a href="../new-dubai-couple-social-life/">building a social life together as a couple</a> covers that side. If you feel low most days for weeks, or lose interest in things you used to enjoy, talking to a doctor or a mental health professional is a normal step. For more, read <a href="../../dubai/lonely/">what actually helps when you feel lonely in Dubai</a>.</p>`,
      },
      {
        h2: 'Starting from what you like',
        html: `<p>IRLY is one option among others for this. You choose your interests, join communities around them and see the activities their members suggest; joining an open community puts you straight into its chat. You can also create an activity yourself, with a date, a neighbourhood and how many people can come, and choose who sees it. If you would rather start in a women-only space, IRLY Girl is reserved for women.</p>`,
      },
    ],
    faq: [
      { q: 'How long does it take to feel settled after following a partner?', a: 'There is no set timeline. Many people find the first months the hardest, and it usually gets easier once a few regular activities and two or three people you see again are part of your week.' },
      { q: 'Should I only make friends with other trailing partners?', a: 'They are often easy to meet because they share your situation, but it helps to also meet people through your interests or your field, so your circle does not depend on one group or one workplace.' },
      { q: 'Can I work or study in Dubai if I came on my partner’s visa?', a: 'It depends on your residence status and the rules that apply to it. Check with official UAE sources or the relevant authority before taking a job, freelancing or enrolling.' },
      { q: 'What if I feel low for a long time?', a: 'You do not need to wait until things feel serious: a doctor or a mental health professional can help you understand what is going on. If you feel in danger or think about harming yourself, call 999 or 998 straight away.' },
    ],
    cta: { title: 'Want a circle of your own?', body: 'Find a regular activity around what you like, with people who want to meet too, in real life.', label: 'Find my people' },
    related: [
      { label: 'New in Dubai as a couple: building a social life together', path: 'blog/new-dubai-couple-social-life/' },
      { label: 'Lonely in Dubai: what actually helps', path: 'dubai/lonely/' },
      { label: '15 group activities to meet people in Dubai', path: 'dubai/group-activities/' },
      { label: 'How to find female friends in Dubai', path: 'dubai/make-female-friends/' },
      { label: 'Expat communities in Dubai', path: 'dubai/expat-communities/' },
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-moved-for-partner-own-circle',
    path: 'fr/blog/suivre-partenaire-dubai-ton-propre-cercle/',
    city: 'Dubaï',
    published: '2026-11-09',
    updated: '2026-12-17',
    title: 'Suivre ton ou ta partenaire à Dubaï : ton propre cercle | IRLY',
    description: 'Tu as suivi ton conjoint ou ta conjointe à Dubaï pour son travail ? Comment structurer tes journées, créer un cercle à toi et en parler à la maison.',
    h1: 'Suivre ton ou ta partenaire à Dubaï : construire ton propre cercle',
    lead: 'Quand tu t’installes à Dubaï pour le travail de ton ou ta partenaire, l’autre arrive avec des collègues, un emploi du temps et une raison d’être là, alors que toi, tu commences souvent avec des journées vides. Construire ton propre cercle, c’est donner à ta semaine une structure à toi, rencontrer des gens par ce que tu aimes plutôt que par son travail, et parler franchement à la maison de ce que tu vis.',
    sections: [
      {
        h2: 'Pourquoi c’est différent quand on a suivi quelqu’un',
        html: `<p>Le nouveau poste de ton ou ta partenaire vient avec une routine toute faite : un bureau, une équipe, des déjeuners et parfois des événements professionnels. Toi, tu as peut-être quitté un travail, des amis et un rôle qui en disait long sur qui tu es, et tu arrives sans rien de tout ça. Il est courant d’apprécier le déménagement tout en ne sachant plus très bien où est ta place. Certaines personnes ont aussi l’impression que leurs journées tournent autour de l’emploi du temps de quelqu’un d’autre. Ça ne veut pas dire que le déménagement était une erreur : il te faut simplement une vie ici qui ne dépende pas seulement de celle de ton ou ta partenaire.</p>`,
      },
      {
        h2: 'Donne à ta semaine sa propre structure',
        html: `<p>Les journées vides sont le plus difficile, alors commence par y placer quelques repères fixes :</p>
<ul>
<li><strong>Deux ou trois créneaux réguliers par semaine</strong> à heure fixe : un cours, un sport, du bénévolat, une langue à apprendre.</li>
<li><strong>Des activités en journée,</strong> souvent plus faciles à rejoindre et moins bondées que les soirées.</li>
<li><strong>Un projet à toi :</strong> apprendre quelque chose de nouveau, reprendre des études, te lancer en freelance ou chercher un emploi, si ça te correspond.</li>
</ul>
<p>Notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe pour rencontrer du monde à Dubaï</a> donne des idées pour remplir ces créneaux. <a href="../benevolat-rencontrer-du-monde-dubai/">Le bénévolat à Dubaï</a> est une autre façon de donner des créneaux fixes à ta semaine et des gens à retrouver.</p>`,
      },
      {
        h2: 'Construis un cercle qui est le tien',
        html: `<p>Les collègues de ton ou ta partenaire et leurs propres partenaires peuvent être un bon début, mais s’ils sont ton seul cercle, ta vie sociale dépend d’un seul lieu de travail. Cherche des gens à travers ce que tu aimes : une communauté autour de ta langue ou de ton ancien métier, un sport régulier, un groupe de bénévoles, un réseau professionnel dans ton domaine. Dans ces groupes, beaucoup de personnes sont aussi venues pour le travail de quelqu’un d’autre et cherchent la même chose. Y aller sans personne peut sembler étrange au début : notre guide <a href="../../dubai/sortir-seul/">sortir seul à Dubaï</a> peut aider. Quand le courant passe avec quelqu’un, propose un plan rien qu’à vous deux avant d’inclure les partenaires, pour que cette amitié commence comme la tienne.</p>`,
      },
      {
        h2: 'Quand l’autre travaille tard ou part en déplacement',
        html: `<p>Un nouveau poste s’accompagne souvent de longues journées, d’appels tardifs ou de déplacements, et les soirées seul à la maison peuvent rendre les premiers mois plus longs. Vois ces soirées comme des créneaux à organiser, pas comme des vides à subir. Si tu sais qu’un déplacement arrive, réserve quelque chose pour ces jours-là à l’avance : un cours, un dîner avec quelqu’un que tu as vu une ou deux fois, une activité de week-end que vous ne choisiriez pas à deux. Garde aussi une petite routine que tu aimes pour les soirées calmes, comme une marche à heure fixe ou un appel avec un proche resté au pays. Le but n’est pas d’être occupé tous les soirs, mais que ta semaine ne dépende plus de l’heure à laquelle l’autre rentre. Les week-ends peuvent faire le même effet, et notre article sur <a href="../week-end-seul-dubai/">les week-ends seul à Dubaï</a> donne des idées pour les remplir.</p>`,
      },
      {
        h2: 'Garde quelque chose de ta vie d’avant',
        html: `<p>Suivre quelqu’un peut donner l’impression de mettre ta propre histoire entre parenthèses. En garder un fil aide : reste en contact avec d’anciens collègues, suis l’actualité de ton domaine, entretiens une compétence ou un loisir que tu avais avant. Si tu exerçais un métier, un réseau professionnel à Dubaï peut t’apporter des conversations et des gens qui te voient pour ce que tu fais, et pas seulement comme le ou la partenaire de quelqu’un. Tes amis restés au pays comptent aussi, mais prévois les appels au lieu de les laisser au hasard, et ne les laisse pas remplacer l’effort de rencontrer des gens ici. Notre article sur <a href="../quoi-dire-pour-lancer-une-conversation-activite/">quoi dire pour lancer une conversation pendant une activité</a> peut t’aider pour ces premiers échanges.</p>`,
      },
      {
        h2: 'Parles-en à la maison, et prends soin de toi',
        html: `<p>On garde facilement ce ressenti pour soi, surtout quand l’autre a la tête dans son nouveau poste. Dis simplement comment se passent tes journées et ce qui t’aiderait : un plan de week-end que tu choisis, une soirée par semaine réservée à ton activité, ou juste qu’on te demande comment s’est passée ta semaine. Les plans à deux comptent aussi, et notre article sur <a href="../arriver-dubai-en-couple-vie-sociale/">la vie sociale en couple à Dubaï</a> couvre ce côté-là. Si tu te sens mal la plupart des jours pendant des semaines, ou si tu perds l’envie de faire ce que tu aimais, en parler à un médecin ou à un professionnel de santé mentale est une démarche normale. Pour aller plus loin, lis <a href="../../dubai/solitude/">ce qui aide vraiment quand on se sent seul à Dubaï</a>.</p>`,
      },
      {
        h2: 'Partir de ce que tu aimes',
        html: `<p>IRLY est une option parmi d’autres pour ça. Tu choisis tes centres d’intérêt, tu rejoins des communautés autour d’eux et tu vois les activités que proposent leurs membres ; rejoindre une communauté ouverte te fait entrer directement dans son chat. Tu peux aussi créer une activité toi-même, avec une date, un quartier et un nombre de places, et choisir qui la voit. Si tu préfères commencer dans un espace entre femmes, IRLY Girl est réservé aux femmes.</p>`,
      },
    ],
    faq: [
      { q: 'Combien de temps faut-il pour se sentir installé après avoir suivi son ou sa partenaire ?', a: 'Il n’y a pas de délai type. Beaucoup trouvent les premiers mois les plus durs, et ça devient souvent plus facile quand quelques activités régulières et deux ou trois personnes que tu revois font partie de ta semaine.' },
      { q: 'Faut-il seulement se lier avec d’autres conjoints expatriés ?', a: 'Ils sont souvent faciles à rencontrer parce qu’ils vivent la même chose, mais rencontrer aussi des gens par tes centres d’intérêt ou ton métier évite que ton cercle dépende d’un seul groupe ou d’un seul lieu de travail.' },
      { q: 'Est-ce que je peux travailler ou étudier à Dubaï avec le visa de mon ou ma partenaire ?', a: 'Ça dépend de ton statut de résident et des règles qui s’y appliquent. Renseigne-toi auprès des sources officielles des Émirats ou de l’autorité concernée avant d’accepter un emploi, de te lancer en freelance ou de t’inscrire.' },
      { q: 'Et si je me sens mal pendant longtemps ?', a: 'Pas besoin d’attendre que ça devienne grave : un médecin ou un professionnel de santé mentale peut t’aider à y voir plus clair. Si tu te sens en danger ou que tu penses à te faire du mal, appelle tout de suite le 999 ou le 998.' },
    ],
    cta: { title: 'Envie d’un cercle à toi ?', body: 'Trouve une activité régulière autour de ce que tu aimes, avec des gens qui veulent aussi se rencontrer, en vrai.', label: 'Trouver mes gens' },
    related: [
      { label: 'En couple à Dubaï : construire une vie sociale à deux', path: 'fr/blog/arriver-dubai-en-couple-vie-sociale/' },
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Trouver des copines à Dubaï', path: 'fr/dubai/trouver-des-copines/' },
      { label: 'Communautés d’expatriés à Dubaï', path: 'fr/dubai/communautes-expatries/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-lonely-holidays-far-from-home',
    path: 'blog/lonely-holidays-far-from-home/',
    city: 'Dubai',
    published: '2026-11-09',
    title: 'Lonely During the Holidays Far From Home: What Helps | IRLY',
    description: 'Holidays far from family can feel lonelier than any other time abroad. How to plan the day ahead, gather others who stay and keep home close.',
    h1: 'Lonely during the holidays far from home: what helps',
    lead: 'Holidays far from home can feel lonelier than ordinary days, because everything around you is about family and being together. What helps is deciding your plan before the day arrives, gathering other people who are also far from home, and staying in touch with your own people in a way that comforts rather than hurts.',
    sections: [
      {
        h2: 'Why holidays hit harder abroad',
        html: `<p>On a normal day, being far from home is part of the routine. On a holiday you celebrate, the gap becomes visible: family photos fill your phone, calls remind you of what you are missing, and some friends here may travel or spend the day with their own families. If the holiday is not widely celebrated where you live, the day can also look completely ordinary around you, which can feel strange. Feeling sad at these moments is normal and says nothing bad about your life here.</p>`,
      },
      {
        h2: 'Decide your plan before the day',
        html: `<p>The hardest version of a holiday is the one you did not plan, when you wake up with nothing ahead. A week or two before, decide one thing:</p>
<ul>
<li><strong>Host a small gathering</strong> for others who are staying: colleagues, neighbours, people from an activity. A simple meal where everyone brings a dish from home works well.</li>
<li><strong>Join something that runs that day</strong> or that week: a group activity, a sport session, a community meetup.</li>
<li><strong>Volunteer.</strong> Giving time to a cause gives the day a purpose and puts you among people.</li>
<li><strong>Say yes to invitations,</strong> even from people you do not know well yet. One more guest is often welcome.</li>
</ul>
<p>Our list of <a href="../../dubai/group-activities/">group activities to meet people in Dubai</a> can help you find a plan.</p>`,
      },
      {
        h2: 'Keep home close without making it harder',
        html: `<ul>
<li><strong>Schedule your calls</strong> at a time that suits both time zones, instead of checking your phone all day.</li>
<li><strong>Keep one tradition you love:</strong> a dish, a song, a small ritual. Sharing it with new friends turns it into something you have here too.</li>
<li><strong>Limit scrolling</strong> through other people’s celebrations if it makes you feel worse.</li>
<li><strong>Plan something for the day after,</strong> so the holiday is not followed by an empty day.</li>
</ul>
<p>A birthday far from home works the same way: <a href="../lonely-birthday-abroad/">lonely on your birthday abroad</a> covers how to plan that day.</p>`,
      },
      {
        h2: 'Hosting when you barely know your guests',
        html: `<p>Inviting people you have met only a few times can feel bold, but over the holidays some of them may be hoping someone will ask. Keep it small: four to six people is enough, and easier to talk across one table. Send the invitation a week or two ahead with the day, the time and what to bring, so nobody has to guess. A shared meal takes pressure off you as host and gives everyone a story to tell about the dish they brought. Mix people from different parts of your life, and introduce each one with something you know about them, so conversation has a place to start. Have something ready for the first half hour, such as drinks at the door or a dish to finish together, while people arrive. If the idea of hosting a regular gathering appeals, <a href="../start-small-group-weekly-walk-book-club/">starting a small group yourself</a> explains how to keep it going after the holidays.</p>`,
      },
      {
        h2: 'The quiet days around the holiday',
        html: `<p>The day itself is often not the hardest part. The days before and after can be emptier, especially when colleagues and friends travel at the same time. Look at the whole stretch on your calendar and place one small plan every two or three days: a walk, a coffee, a class that still runs. Some gyms, classes and community groups keep running through the season, others close for a few days: ask at your next session which dates they skip. Ask people who are staying what they are doing, and suggest joining them. If you feel tired of socialising by the end, that is fine too; <a href="../say-yes-invitations-without-burning-out/">saying yes to invitations without burning out</a> helps you choose which plans to keep.</p>`,
      },
      {
        h2: 'If it weighs on you',
        html: `<p>Some sadness around holidays is common and usually passes. If you feel low for weeks, or if sleep or daily life becomes hard, talk to a doctor or a mental health professional; it is a normal step. If you are in danger or think about harming yourself, call the emergency services right away: 999 (police) or 998 (ambulance) in the UAE, or the local emergency number where you are. For more ideas, read <a href="../../dubai/lonely/">what actually helps when you feel lonely in Dubai</a> and, if the weekends around the holidays are quiet, <a href="../lonely-weekends-dubai/">how to plan one thing before the weekend starts</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Is it rude to ask to join someone else’s holiday celebration?', a: 'Not if you ask simply and accept a no without fuss. Something like “I am staying in Dubai this year, let me know if you need an extra pair of hands” leaves the other person free to answer either way.' },
      { q: 'What if I do not celebrate the holiday but everyone around me does?', a: 'You can treat it as a quiet day off, or join a friend’s celebration out of curiosity if invited. Many people welcome a guest who wants to learn their traditions.' },
      { q: 'Should I fly home for the holidays or stay?', a: 'It depends on cost, work and what you miss most. Staying one year can be a chance to build ties here; going home can recharge you. Either choice is valid.' },
      { q: 'What if calls with family leave me feeling worse?', a: 'Keep them shorter, choose a time when you are not alone afterwards, and plan something right after the call, such as a walk or a coffee with someone.' },
    ],
    updated: '2026-12-15',
    cta: { title: 'Nothing planned for the holidays?', body: 'Find an activity or a community with people who are around too, in real life.', label: 'Find an activity' },
    related: [
      { label: 'Lonely in Dubai: what actually helps', path: 'dubai/lonely/' },
      { label: 'Lonely on weekends in Dubai', path: 'blog/lonely-weekends-dubai/' },
      { label: '15 group activities to meet people in Dubai', path: 'dubai/group-activities/' },
      { label: 'Expat communities in Dubai', path: 'dubai/expat-communities/' },
      { label: 'Meeting French speakers in Dubai', path: 'dubai/meet-french-people/' },
      { label: 'Lonely after a breakup in a new city', path: 'blog/lonely-after-breakup-new-city/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-lonely-holidays-far-from-home',
    path: 'fr/blog/seul-pendant-les-fetes-loin-de-chez-soi/',
    city: 'Dubaï',
    published: '2026-11-09',
    title: 'Seul pendant les fêtes loin de chez toi : ce qui aide | IRLY',
    description: 'Les fêtes loin de ta famille peuvent peser plus que tout autre moment à l’étranger. Prévois ton plan, réunis ceux qui restent et garde les tiens proches.',
    h1: 'Seul pendant les fêtes loin de chez toi : ce qui aide',
    lead: 'Les fêtes loin de chez toi peuvent sembler plus solitaires que les jours ordinaires, parce que tout autour parle de famille et de retrouvailles. Ce qui aide : décider de ton plan avant le jour J, réunir d’autres personnes elles aussi loin de chez elles, et garder le lien avec les tiens d’une façon qui réconforte au lieu de peser.',
    sections: [
      {
        h2: 'Pourquoi les fêtes pèsent plus à l’étranger',
        html: `<p>Un jour normal, être loin de chez soi fait partie de la routine. Un jour de fête que tu célèbres, le manque devient visible : les photos de famille remplissent ton téléphone, les appels te rappellent ce que tu rates, et certains amis d’ici partent en voyage ou passent la journée en famille. Si cette fête n’est pas très célébrée là où tu vis, la journée peut aussi sembler tout à fait ordinaire autour de toi, ce qui fait un drôle d’effet. Ressentir de la tristesse à ces moments-là est normal et ne dit rien de négatif sur ta vie ici.</p>`,
      },
      {
        h2: 'Décide de ton plan avant le jour J',
        html: `<p>La version la plus dure d’une fête, c’est celle qu’on n’a pas prévue, quand on se réveille sans rien devant soi. Une ou deux semaines avant, décide d’une chose :</p>
<ul>
<li><strong>Reçois un petit groupe</strong> de personnes qui restent aussi : des collègues, des voisins, des gens rencontrés à une activité. Un repas simple où chacun apporte un plat de chez soi marche bien.</li>
<li><strong>Rejoins quelque chose qui a lieu ce jour-là</strong> ou cette semaine-là : une activité de groupe, une séance de sport, une rencontre de communauté.</li>
<li><strong>Fais du bénévolat.</strong> Consacrer du temps à une cause donne un sens à la journée et te met au milieu des autres.</li>
<li><strong>Dis oui aux invitations,</strong> même de personnes que tu connais encore peu. Une personne de plus à table fait souvent plaisir.</li>
</ul>
<p>Notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe pour rencontrer du monde à Dubaï</a> peut t’aider à trouver un plan.</p>`,
      },
      {
        h2: 'Garde les tiens proches sans te faire plus de mal',
        html: `<ul>
<li><strong>Programme tes appels</strong> à un horaire qui convient aux deux fuseaux, au lieu de regarder ton téléphone toute la journée.</li>
<li><strong>Garde une tradition qui te tient à cœur :</strong> un plat, une chanson, un petit rituel. La partager avec tes nouveaux amis, c’est aussi la faire vivre ici.</li>
<li><strong>Passe moins de temps</strong> sur les photos de fêtes des autres si ça te fait plus de mal que de bien.</li>
<li><strong>Prévois quelque chose pour le lendemain,</strong> pour que la fête ne soit pas suivie d’une journée vide.</li>
</ul>
<p>Un anniversaire loin des tiens se prépare de la même façon : <a href="../anniversaire-seul-a-l-etranger/">anniversaire seul à l’étranger</a> explique comment organiser cette journée.</p>`,
      },
      {
        h2: 'Recevoir des gens que tu connais à peine',
        html: `<p>Inviter des personnes croisées seulement quelques fois peut sembler audacieux, mais pendant les fêtes, certains espèrent peut-être qu’on leur propose quelque chose. Reste simple : quatre à six personnes suffisent, et c’est plus facile de discuter autour d’une seule table. Envoie l’invitation une ou deux semaines avant, avec le jour, l’heure et ce qu’il faut apporter, pour que personne n’ait à deviner. Un repas partagé t’enlève une partie de la pression et donne à chacun quelque chose à raconter sur le plat qu’il a apporté. Mélange des gens de différents cercles de ta vie, et présente chacun en citant un détail que tu sais de lui, pour que la conversation ait un point de départ. Prévois quelque chose pour la première demi-heure, comme des boissons à l’arrivée ou un plat à finir ensemble, le temps que tout le monde arrive. Si l’idée de réunir des gens régulièrement te plaît, <a href="../creer-un-petit-groupe-balade-club-lecture/">créer un petit groupe toi-même</a> explique comment continuer après les fêtes.</p>`,
      },
      {
        h2: 'Les jours calmes autour des fêtes',
        html: `<p>Le jour même n’est souvent pas le plus dur. Les jours d’avant et d’après peuvent être plus vides, surtout quand collègues et amis partent en même temps. Regarde toute la période dans ton agenda et place un petit plan tous les deux ou trois jours : une balade, un café, un cours qui continue. Certaines salles de sport, certains cours et groupes continuent pendant cette période, d’autres ferment quelques jours : demande à ta prochaine séance quand ils font une pause. Demande à ceux qui restent ce qu’ils prévoient, et propose de te joindre à eux. Si voir du monde finit par te fatiguer, c’est normal aussi ; <a href="../dire-oui-aux-invitations-sans-s-epuiser/">dire oui aux invitations sans t’épuiser</a> t’aide à choisir les sorties à garder.</p>`,
      },
      {
        h2: 'Si ça te pèse',
        html: `<p>Un peu de tristesse autour des fêtes est fréquent et passe en général. Si tu te sens mal pendant des semaines, ou si le sommeil ou le quotidien deviennent difficiles, parles-en à un médecin ou à un professionnel de santé mentale : c’est une démarche normale. Si tu es en danger ou si tu penses à te faire du mal, appelle tout de suite les secours : le 999 (police) ou le 998 (ambulance) aux Émirats, ou le numéro d’urgence local là où tu es. Pour d’autres idées, lis <a href="../../dubai/solitude/">ce qui aide vraiment quand on se sent seul à Dubaï</a> et, si les week-ends autour des fêtes sont calmes, <a href="../week-end-seul-dubai/">comment prévoir une chose avant que le week-end commence</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Est-ce impoli de demander à rejoindre la fête de quelqu’un ?', a: 'Pas si tu demandes simplement et que tu acceptes un non sans insister. Une phrase comme « Je reste à Dubaï cette année, dis-moi si tu as besoin d’un coup de main » laisse l’autre libre de répondre.' },
      { q: 'Et si je ne célèbre pas cette fête mais que tout le monde autour de moi la célèbre ?', a: 'Tu peux en faire un jour de repos tranquille, ou te joindre par curiosité à la fête d’un ami s’il t’invite. Beaucoup de gens apprécient un invité qui veut découvrir leurs traditions.' },
      { q: 'Faut-il rentrer pour les fêtes ou rester ?', a: 'Ça dépend du coût, du travail et de ce qui te manque le plus. Rester une année peut être l’occasion de créer des liens ici ; rentrer peut te ressourcer. Les deux choix se valent.' },
      { q: 'Et si les appels avec ma famille me font plus de mal que de bien ?', a: 'Fais-les plus courts, choisis un moment où tu ne seras pas seul juste après, et prévois quelque chose à la suite de l’appel, comme une balade ou un café avec quelqu’un.' },
    ],
    updated: '2026-12-15',
    cta: { title: 'Rien de prévu pour les fêtes ?', body: 'Trouve une activité ou une communauté avec des gens qui sont là aussi, en vrai.', label: 'Trouver une activité' },
    related: [
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Seul le week-end à Dubaï', path: 'fr/blog/week-end-seul-dubai/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Communautés d’expatriés à Dubaï', path: 'fr/dubai/communautes-expatries/' },
      { label: 'Rencontrer des Français à Dubaï', path: 'fr/dubai/rencontrer-des-francais/' },
      { label: 'Seul après une rupture loin de chez toi', path: 'fr/blog/seul-apres-rupture-nouvelle-ville/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-start-small-group',
    path: 'blog/start-small-group-weekly-walk-book-club/',
    city: 'Dubai',
    published: '2026-11-10',
    updated: '2026-12-24',
    title: 'How to Start a Small Group: A Weekly Walk or Book Club | IRLY',
    description: 'No group fits your interests or schedule? How to start a small one yourself, like a weekly walk or a book club: the details, the first invite, the first months.',
    h1: 'How to start a small group yourself: a weekly walk or a book club',
    lead: 'If you cannot find the group you want, you can start a small one yourself, and it is less work than it sounds. Settle the details once, invite a handful of people with a clear message, host the first sessions simply, and keep the same slot even when only two people come.',
    sections: [
      {
        h2: 'Settle the details once',
        html: `<p>A group that people join easily answers their questions before they ask. Write down five things in a short paragraph you can paste anywhere:</p>
<ul>
<li><strong>What:</strong> one activity, described plainly. “A one-hour walk at an easy pace” or “a book club, one book a month, you can come even if you did not finish it”.</li>
<li><strong>When:</strong> a fixed day and time, every week or every month.</li>
<li><strong>Where:</strong> a public meeting point that is easy to find. If you need a room or a booking, check the rules for groups first. In the hot months, pick a cooler time of day and remind people to bring water.</li>
<li><strong>How long:</strong> a clear end time makes it easier to say yes.</li>
<li><strong>Who it is for:</strong> beginners welcome, newcomers welcome, come on your own.</li>
</ul>
<p>Our guide to <a href="../../dubai/group-activities/">group activities to meet people in Dubai</a> has ideas if you are still choosing the format.</p>`,
      },
      {
        h2: 'Send the first invitation',
        html: `<p>Start with people you already half know: a colleague, a neighbour, someone from a class, a group chat you are in. A personal message works better than a public post at first. If the people you have in mind are all in one group chat, <a href="../group-chat-to-real-meetup/">from group chat to a real meetup</a> shows how to word the proposal there and who to message privately as well. Keep it short and specific: “I’m starting an easy walk on Saturday mornings at 8, about an hour. Want to come this week? Bring anyone you like.” Asking people to bring a friend is the simplest way to grow, and it makes the first session feel less like a test for everyone. You can also post your plan in a community or on an app where people look for activities; IRLY is one of these options, along with local groups and social networks. When people you have not met join, keep to public places and share personal details only when you feel comfortable.</p>`,
      },
      {
        h2: 'Host the first sessions',
        html: `<ul>
<li><strong>Arrive first</strong> and greet each person by name as they come.</li>
<li><strong>Introduce people to each other</strong> with one detail: “Sam also just moved here.” That is most of a host’s job.</li>
<li><strong>Give the conversation a start.</strong> For a book club, one open question about the book; for a walk, a simple round of names and how long everyone has been here.</li>
<li><strong>End on time,</strong> then say the next date out loud before people leave.</li>
</ul>`,
      },
      {
        h2: 'Walk or book club: which one to start',
        html: `<p>A walk asks almost nothing of anyone. There is nothing to prepare, people can join any week without catching up, and talking side by side while moving is often easier for shy people than sitting face to face. The weak point is the weather: from late spring to early autumn, only early mornings or late evenings are manageable outdoors, and even those can be hot and humid, so say in the invite what happens on very hot days.</p>
<p>A book club meets less often, usually once a month, and the conversations go deeper because everyone arrives with something to say. It needs two things a walk does not: a book chosen well in advance, and a place where a group can talk for an hour. If you use a café, ask the staff before the first session and order something. Start with short, easy books; a long novel in the first month is the quickest way to lose half the group.</p>`,
      },
      {
        h2: 'If nobody comes, or too many people do',
        html: `<p>An empty first session is common and says little about the idea, and nothing about you. Before the next one, message two or three people personally the day before rather than posting again in a group. If the slot is the problem, ask one person directly which time suits them, and change only one thing at a time so you can see what worked.</p>
<p>Growth brings a different problem: past a certain size, one conversation can no longer hold everyone and newcomers end up on the edge. On a walk, pair people up and swap the pairs halfway. In a book club, split into two tables or keep a waiting list. A group of six who all talk is better than twenty who only nod.</p>`,
      },
      {
        h2: 'Keep it going past the first month',
        html: `<p>The first weeks decide whether the group lasts. Keep the same slot even if only two people come; regulars count more than numbers, and a small group is often where people talk most. Create a group chat and send a short reminder the day before. After a few sessions, ask someone to help: choosing the next book, leading the walk when you travel. Shared roles make the group belong to everyone, not only to you. Do not take a quiet week personally: schedules change, and people come back when the slot stays reliable. For what comes next, read <a href="../gym-class-acquaintance-to-friend/">how to turn a class acquaintance into a friend</a> and <a href="../../dubai/make-friends/">how to make friends in Dubai</a>. When the regulars know each other well, <a href="../host-first-dinner-new-friends-dubai/">a small dinner at home</a> can take things further.</p>`,
      },
    ],
    faq: [
      { q: 'How many people do you need to start a group?', a: 'Two is enough. A walk or a book club with two regulars is already a group, and it is easier to invite a third person to something that exists than to something that is only an idea.' },
      { q: 'Can I meet in a park or a café with a group in Dubai?', a: 'Check with the place first, whether it is a park, a mall or a café, and ask if group meetups or bookings need permission. If you are not sure, pick another spot rather than guess.' },
      { q: 'How should a book club choose its books?', a: 'Decide the next book before the end of each session, so everyone leaves knowing what to read. Taking turns to pick, from a short list the group agrees on, avoids one person always choosing.' },
      { q: 'What if I am too shy to host?', a: 'Ask a friend to co-host the first sessions. Hosting is mostly greeting people and introducing them to each other, and having someone beside you makes that much easier.' },
    ],
    cta: { title: 'Ready to start your own plan?', body: 'Create a small activity around what you like and invite people who want to meet too, in real life.', label: 'Create a plan' },
    related: [
      { label: '15 group activities to meet people in Dubai', path: 'dubai/group-activities/' },
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'From gym or class acquaintance to friend', path: 'blog/gym-class-acquaintance-to-friend/' },
      { label: 'Free social activities in Dubai', path: 'dubai/free-social-activities/' },
      { label: 'How often to see someone before they become a friend', path: 'blog/how-often-see-someone-become-friend/' },
      { label: 'Making friends in Dubai in your 40s and 50s', path: 'blog/make-friends-dubai-40s-50s/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-start-small-group',
    path: 'fr/blog/creer-un-petit-groupe-balade-club-lecture/',
    city: 'Dubaï',
    published: '2026-11-10',
    updated: '2026-12-24',
    title: 'Lancer ton petit groupe : balade ou club de lecture | IRLY',
    description: 'Aucun groupe ne colle à tes envies ? Comment lancer le tien, une balade chaque semaine ou un club de lecture : les détails, la première invitation, la suite.',
    h1: 'Lancer ton propre petit groupe : une balade chaque semaine, un club de lecture',
    lead: 'Si tu ne trouves pas le groupe qu’il te faut, tu peux en lancer un petit toi-même, et c’est moins de travail qu’il n’y paraît. Fixe les détails dès le départ, invite quelques personnes avec un message clair, anime les premières séances simplement, et garde le même créneau, même quand vous n’êtes que deux.',
    sections: [
      {
        h2: 'Fixe les détails une fois pour toutes',
        html: `<p>Un groupe que l’on rejoint facilement répond aux questions avant qu’on les pose. Écris cinq choses dans un court paragraphe que tu pourras coller partout :</p>
<ul>
<li><strong>Quoi :</strong> une seule activité, décrite simplement. « Une balade d’une heure à allure tranquille » ou « un club de lecture, un livre par mois, tu peux venir même sans l’avoir fini ».</li>
<li><strong>Quand :</strong> un jour et une heure fixes, chaque semaine ou chaque mois.</li>
<li><strong>Où :</strong> un point de rendez-vous public et facile à trouver. Si tu as besoin d’une salle ou d’une réservation, vérifie d’abord les règles pour les groupes. Pendant les mois chauds, choisis une heure plus fraîche et rappelle à chacun d’apporter de l’eau.</li>
<li><strong>Combien de temps :</strong> une heure de fin claire aide à dire oui.</li>
<li><strong>Pour qui :</strong> débutants bienvenus, nouveaux arrivants bienvenus, on peut venir seul.</li>
</ul>
<p>Notre guide des <a href="../../dubai/activites-de-groupe/">activités de groupe pour rencontrer du monde à Dubaï</a> donne des idées si tu hésites encore sur le format.</p>`,
      },
      {
        h2: 'Envoie la première invitation',
        html: `<p>Commence par les personnes que tu connais déjà un peu : un collègue, une voisine, quelqu’un rencontré en cours, un groupe de discussion dont tu fais partie. Au début, un message personnel marche mieux qu’une annonce publique. Si les personnes auxquelles tu penses sont toutes dans le même groupe, <a href="../groupe-whatsapp-passer-a-une-vraie-rencontre/">passer d’un groupe WhatsApp à une vraie rencontre</a> montre comment y formuler la proposition et à qui écrire aussi en privé. Reste court et précis : « Je lance une balade tranquille le samedi à 8 h, environ une heure. Tu viens cette semaine ? Amène qui tu veux. » Demander d’amener un ami est la façon la plus simple de faire grandir le groupe, et ça rend la première séance moins intimidante pour tout le monde. Tu peux aussi publier ton plan dans une communauté ou sur une appli où les gens cherchent des activités ; IRLY est l’une de ces options, avec les groupes locaux et les réseaux sociaux. Quand des personnes que tu ne connais pas encore te rejoignent, reste dans des lieux publics et ne partage tes coordonnées que lorsque tu te sens à l’aise.</p>`,
      },
      {
        h2: 'Anime les premières séances',
        html: `<ul>
<li><strong>Arrive le premier</strong> et accueille chaque personne par son prénom.</li>
<li><strong>Présente les gens entre eux</strong> avec un détail : « Sam vient aussi d’arriver. » C’est l’essentiel du rôle d’hôte.</li>
<li><strong>Lance la conversation.</strong> Pour un club de lecture, une question ouverte sur le livre ; pour une balade, un tour des prénoms et depuis quand chacun est ici.</li>
<li><strong>Termine à l’heure,</strong> puis annonce la prochaine date à voix haute avant que tout le monde parte.</li>
</ul>`,
      },
      {
        h2: 'Balade ou club de lecture : lequel lancer',
        html: `<p>Une balade ne demande presque rien à personne. Il n’y a rien à préparer, on peut arriver n’importe quelle semaine sans avoir de retard à rattraper, et parler côte à côte en marchant est souvent plus facile pour les timides que d’être assis face à face. Son point faible, c’est la météo : de la fin du printemps au début de l’automne, seuls le petit matin ou la fin de soirée sont supportables dehors, et même là il peut faire chaud et humide, alors précise dans l’invitation ce qui se passe les jours de très forte chaleur.</p>
<p>Un club de lecture se réunit moins souvent, en général une fois par mois, et les conversations vont plus loin parce que chacun arrive avec quelque chose à dire. Il lui faut deux choses dont une balade se passe : un livre choisi bien à l’avance, et un endroit où un groupe peut parler pendant une heure. Si tu choisis un café, demande à l’équipe avant la première séance et prends une consommation. Commence par des livres courts et faciles : un long roman le premier mois, c’est le moyen le plus rapide de perdre la moitié du groupe.</p>`,
      },
      {
        h2: 'Si personne ne vient, ou si trop de monde vient',
        html: `<p>Il arrive souvent que personne ne vienne à la première séance : ça ne dit pas grand-chose de ton idée, et rien de toi. Avant la suivante, écris personnellement à deux ou trois personnes la veille plutôt que de reposter dans un groupe. Si c’est le créneau qui coince, demande directement à une personne quelle heure lui convient, et ne change qu’une chose à la fois pour savoir ce qui a marché.</p>
<p>Quand le groupe grandit, le problème change : au-delà d’une certaine taille, une seule conversation ne tient plus tout le monde et les nouveaux restent en marge. Pendant une balade, forme des binômes et change-les à mi-parcours. Dans un club de lecture, répartis le groupe sur deux tables ou tiens une liste d’attente. Mieux vaut six personnes qui parlent toutes que vingt qui hochent la tête.</p>`,
      },
      {
        h2: 'Fais-le durer au-delà du premier mois',
        html: `<p>Tout se joue dans les premières semaines. Garde le même créneau même si vous n’êtes que deux : les habitués comptent plus que le nombre, et c’est souvent en petit comité qu’on parle le plus. Crée un groupe de discussion et envoie un petit rappel la veille. Après quelques séances, demande à quelqu’un de t’aider : choisir le prochain livre, mener la balade quand tu voyages. Partager les rôles fait du groupe celui de tout le monde, pas seulement le tien. Ne prends pas personnellement une semaine creuse : les emplois du temps bougent, et les gens reviennent quand le créneau reste fiable. Pour la suite, lis <a href="../connaissance-sport-cours-devenir-ami/">comment faire d’une connaissance de cours un ami</a> et notre guide pour <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a>. Quand les habitués se connaissent bien, <a href="../premier-diner-a-la-maison-nouveaux-amis-dubai/">un petit dîner à la maison</a> permet d’aller plus loin.</p>`,
      },
    ],
    faq: [
      { q: 'Combien de personnes faut-il pour lancer un groupe ?', a: 'Deux suffisent. Une balade ou un club de lecture avec deux habitués est déjà un groupe, et il est plus facile d’inviter une troisième personne à quelque chose qui existe qu’à une simple idée.' },
      { q: 'Peut-on se retrouver en groupe dans un parc ou un café à Dubaï ?', a: 'Renseigne-toi d’abord auprès du lieu, que ce soit un parc, un centre commercial ou un café, et demande si une rencontre de groupe ou une réservation demande une autorisation. Dans le doute, choisis un autre endroit plutôt que de deviner.' },
      { q: 'Comment un club de lecture choisit-il ses livres ?', a: 'Choisis le prochain livre avec le groupe avant la fin de chaque séance, pour que chacun reparte en sachant quoi lire. Proposer chacun son tour, dans une courte liste validée par le groupe, évite que ce soit toujours la même personne.' },
      { q: 'Et si je suis trop timide pour animer ?', a: 'Demande à un ami d’animer avec toi les premières séances. Animer, c’est surtout accueillir les gens et les présenter les uns aux autres, et c’est bien plus simple à deux.' },
    ],
    cta: { title: 'Prêt à lancer ton propre plan ?', body: 'Crée une petite activité autour de ce que tu aimes et invite des gens qui veulent aussi se rencontrer, en vrai.', label: 'Créer un plan' },
    related: [
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Salle de sport ou cours : faire d’une connaissance un ami', path: 'fr/blog/connaissance-sport-cours-devenir-ami/' },
      { label: 'Activités gratuites à Dubaï', path: 'fr/dubai/activites-gratuites/' },
      { label: 'Combien de fois se voir avant de devenir amis', path: 'fr/blog/combien-de-fois-se-voir-pour-devenir-amis/' },
      { label: 'Se faire des amis à Dubaï après 40 ans', path: 'fr/blog/se-faire-des-amis-dubai-40-50-ans/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-start-conversation-activity',
    path: 'blog/what-to-say-start-conversation-activity/',
    city: 'Dubai',
    published: '2026-11-10',
    updated: '2026-12-22',
    title: 'What to Say to Start a Conversation at an Activity | IRLY',
    description: 'Not sure what to say at a class, a run or a meetup? Simple first lines for each moment, how to keep the talk going, join a group and leave on a good note.',
    h1: 'What to say to start a conversation at an activity',
    lead: 'At an activity, you do not need a clever opening line: a short comment or question about what you are both doing is enough. What matters more is the timing, one follow-up question that shows you listened, and ending the chat in a way that makes the next one easy.',
    sections: [
      {
        h2: 'First lines for each moment',
        html: `<p>The activity gives you a ready-made topic. Pick a line that fits the moment:</p>
<ul>
<li><strong>While waiting to start:</strong> “Do you know if we’re doing the long route today?” or “I’m new, is there anything I should know?”</li>
<li><strong>During a break:</strong> “How are you finding it?” or “That part was harder than it looked.”</li>
<li><strong>Right after:</strong> “Have you done this one before? I’m trying to decide whether to come back next week.”</li>
<li><strong>At a book club or workshop:</strong> “What made you pick this one?” or “Which part did you like most?”</li>
</ul>
<p>Asking for a small piece of help or an opinion works well, because most people like to give one. Saying you are new is also fine: it explains why you are talking and invites others to guide you.</p>`,
      },
      {
        h2: 'Keep it going with one follow-up',
        html: `<p>A first exchange often stops after one answer. To keep it going, pick up something they said and ask one more question: “You said you started last month. What got you into it?” Then share something about yourself in return, so it does not feel like an interview. Open questions, starting with what, how or why, leave more room than yes-or-no questions. From the activity, you can move gently to wider topics: how long they have been in the city, what they do on weekends, where they are from. If the answers stay short, that is information, not a failure: let it be and try someone else another time.</p>`,
      },
      {
        h2: 'Joining a group that is already talking',
        html: `<p>Walking up to three people who already know each other feels harder than talking to one. Stand close, listen for a moment, and join on the topic they are on rather than starting a new one: “Sorry to jump in, are you talking about the beginner session? I was wondering about that too.” Often someone will turn towards you and include you. If the organiser is around, asking them to introduce you to one or two people is perfectly normal.</p>`,
      },
      {
        h2: 'Topics that work, and ones to keep for later',
        html: `<p>Once the activity has given you a start, a few topics travel well between people who have just met: how they found this group, a place in the city they like, a trip they are planning, or something they are learning. These are easy to answer and often lead to a shared interest. Some subjects are better kept for when you know each other: salary and rent, religion and politics, relationship status, or questions about someone’s body or age. They are not forbidden, but in a first chat they can make people guarded. A simple test is to ask only what you would be happy to answer yourself.</p>`,
      },
      {
        h2: 'When you freeze or the silence feels long',
        html: `<p>Almost everyone has a moment where their mind goes blank. A pause of a few seconds feels much longer to you than to the other person, and in the middle of an activity it is completely normal to go quiet and get back to what you are doing. If you want to restart, go back to the activity itself: comment on the next exercise, the route or the page you are on. You can also be honest: “Sorry, my mind just went blank” is a perfectly good line, and people usually laugh with you. Not every chat has to become a friendship; the aim at a first session is simply to recognise a few faces and be recognised, so the next time is easier.</p>`,
      },
      {
        h2: 'Leave on a good note',
        html: `<p>A conversation that ends well is easier to restart. Close it simply: “Nice talking to you, I’m Lina by the way. See you next week?” Saying your name and mentioning the next session gives you both an easy opening next time. If you clicked, you can suggest something small right away, like a coffee after the next session; <a href="../follow-up-message-after-meeting-someone/">following up after meeting someone</a> covers the message to send afterwards. Keep first plans in public places and share your number when you feel ready. For more on going alone, read <a href="../../dubai/going-out-alone/">going out alone in Dubai</a>, and for what comes after a few good chats, <a href="../gym-class-acquaintance-to-friend/">how to turn a class acquaintance into a friend</a>. If social situations make you anxious most of the time, talking to a mental health professional can help; it is a normal step. <a href="../social-anxiety-new-city-small-steps/">Social anxiety in a new city</a> gives small steps to take alongside that support.</p>`,
      },
    ],
    faq: [
      { q: 'What if nobody talks to me at the first session?', a: 'It happens, and it says little about you: people are often focused on the activity or chatting with friends. Go back once or twice; being a familiar face makes the next conversation much easier to start.' },
      { q: 'How long should a first chat last?', a: 'A few minutes is enough. A short, friendly exchange that ends with “see you next week” often does more than a long one that runs out of steam.' },
      { q: 'Is it fine to talk to someone in the middle of the activity?', a: 'Keep it short while people are concentrating, and save longer chats for breaks and the time just before or after. Watch whether the other person is focused or happy to talk.' },
      { q: 'What if my English is not fluent?', a: 'Short, simple questions work in any language, and people at a shared activity are usually happy to slow down or rephrase. Saying “sorry, my English is still improving” usually makes people more patient.' },
    ],
    cta: { title: 'Want an easy place to start?', body: 'Join a small activity where conversation comes naturally, with people who want to meet too, in real life.', label: 'Find an activity' },
    related: [
      { label: 'Going out alone in Dubai', path: 'dubai/going-out-alone/' },
      { label: 'Making friends in Dubai as an introvert', path: 'blog/introvert-make-friends-dubai/' },
      { label: 'From gym or class acquaintance to friend', path: 'blog/gym-class-acquaintance-to-friend/' },
      { label: 'Social running clubs in Dubai', path: 'dubai/running-clubs/' },
      { label: '15 group activities to meet people in Dubai', path: 'dubai/group-activities/' },
      { label: 'How often to see someone before they become a friend', path: 'blog/how-often-see-someone-become-friend/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-start-conversation-activity',
    path: 'fr/blog/quoi-dire-pour-lancer-une-conversation-activite/',
    city: 'Dubaï',
    published: '2026-11-10',
    updated: '2026-12-22',
    title: 'Quoi dire pour lancer une conversation à une activité | IRLY',
    description: 'Tu ne sais pas quoi dire en cours, à un footing ou à une rencontre ? Des phrases simples pour chaque moment, pour relancer, rejoindre un groupe et conclure.',
    h1: 'Quoi dire pour lancer une conversation pendant une activité',
    lead: 'Pendant une activité, pas besoin d’une phrase d’accroche brillante : un petit commentaire ou une question sur ce que vous faites tous les deux suffit. Ce qui compte davantage, c’est le bon moment, une question de relance qui montre que tu as écouté, et une fin de conversation qui rend la suivante facile.',
    sections: [
      {
        h2: 'Des premières phrases pour chaque moment',
        html: `<p>L’activité te donne un sujet tout prêt. Choisis une phrase adaptée au moment :</p>
<ul>
<li><strong>En attendant le début :</strong> « Tu sais si on fait le grand parcours aujourd’hui ? » ou « Je suis nouveau, il y a quelque chose à savoir ? »</li>
<li><strong>Pendant une pause :</strong> « Tu t’en sors comment ? » ou « Ce passage était plus dur qu’il n’en avait l’air. »</li>
<li><strong>Juste après :</strong> « Tu l’avais déjà fait, celui-là ? J’hésite à revenir la semaine prochaine. »</li>
<li><strong>À un club de lecture ou un atelier :</strong> « Qu’est-ce qui t’a donné envie de venir ? » ou « Quel passage t’a le plus plu ? »</li>
</ul>
<p>Demander un petit coup de main ou un avis marche bien, parce que la plupart des gens aiment en donner. Dire que tu es nouveau, c’est aussi très bien : ça explique pourquoi tu parles et ça invite les autres à te guider.</p>`,
      },
      {
        h2: 'Relance avec une seule question',
        html: `<p>Un premier échange s’arrête souvent après une réponse. Pour continuer, reprends quelque chose que la personne a dit et pose une question de plus : « Tu disais que tu as commencé le mois dernier. Qu’est-ce qui t’a donné envie ? » Puis parle un peu de toi en retour, pour que ça ne ressemble pas à un interrogatoire. Les questions ouvertes, qui commencent par « qu’est-ce que », « comment » ou « pourquoi », laissent plus de place que celles où l’on répond par oui ou non. À partir de l’activité, tu peux élargir doucement : depuis quand elle vit ici, ce qu’elle fait le week-end, d’où elle vient. Si les réponses restent courtes, c’est une information, pas un échec : n’insiste pas et essaie avec quelqu’un d’autre une autre fois.</p>`,
      },
      {
        h2: 'Rejoindre un groupe qui discute déjà',
        html: `<p>Aborder trois personnes qui se connaissent déjà paraît plus dur que parler à une seule. Approche-toi, écoute un instant, et entre dans la conversation sur leur sujet plutôt que d’en lancer un nouveau : « Pardon de m’incruster, vous parlez de la séance débutants ? Je me posais la même question. » Souvent, quelqu’un se tourne vers toi et t’inclut. Si l’organisateur est là, lui demander de te présenter à une ou deux personnes est tout à fait normal.</p>`,
      },
      {
        h2: 'Les sujets qui marchent, et ceux à garder pour plus tard',
        html: `<p>Une fois que l’activité t’a donné un point de départ, certains sujets passent bien entre personnes qui viennent de se rencontrer : comment elles ont trouvé ce groupe, un endroit qu’elles aiment en ville, un voyage prévu, ou quelque chose qu’elles apprennent en ce moment. Ce sont des questions faciles, qui mènent souvent à un intérêt commun. D’autres sujets attendent que vous vous connaissiez mieux : le salaire et le loyer, la religion et la politique, la vie amoureuse, ou les remarques sur le physique ou l’âge. Ils ne sont pas interdits, mais dans une première discussion ils peuvent mettre les gens sur la réserve. Un test simple : ne pose que les questions auxquelles tu répondrais volontiers toi-même.</p>`,
      },
      {
        h2: 'Quand tu bloques ou que le silence paraît long',
        html: `<p>Presque tout le monde a déjà eu un blanc. Une pause de quelques secondes te paraît bien plus longue qu’à l’autre personne, et au milieu d’une activité, il est tout à fait normal de se taire et de reprendre ce que vous faites. Si tu veux relancer, reviens à l’activité elle-même : commente l’exercice suivant, le parcours ou la page en cours. Tu peux aussi être honnête : « Pardon, j’ai un blanc » est une très bonne phrase, et en général on en rit ensemble. Toutes les discussions n’ont pas à devenir des amitiés : à une première séance, le but est simplement de reconnaître quelques visages et d’être reconnu, pour que la fois suivante soit plus facile.</p>`,
      },
      {
        h2: 'Termine sur une bonne note',
        html: `<p>Une conversation qui finit bien est plus facile à reprendre. Conclus simplement : « Ravie d’avoir discuté avec toi, moi c’est Lina, au fait. À la semaine prochaine ? » Donner ton prénom et évoquer la prochaine séance vous donne à tous les deux une façon simple de reprendre la conversation la prochaine fois. Si le courant est passé, tu peux proposer tout de suite quelque chose de simple, comme un café après la prochaine séance ; <a href="../message-apres-rencontre-relancer/">relancer quelqu’un après une rencontre</a> détaille le message à envoyer ensuite. Garde les premiers rendez-vous dans des lieux publics et donne ton numéro quand tu te sens prêt. Si tu y vas seul, lis notre guide <a href="../../dubai/sortir-seul/">sortir seul à Dubaï</a> et, pour la suite après quelques bonnes discussions, <a href="../connaissance-sport-cours-devenir-ami/">comment faire d’une connaissance de cours un ami</a>. Si les situations sociales t’angoissent la plupart du temps, en parler à un professionnel de santé mentale peut aider : c’est une démarche normale. <a href="../anxiete-sociale-nouvelle-ville-petits-pas/">Anxiété sociale dans une nouvelle ville</a> propose des petits pas à faire en parallèle de cet accompagnement.</p>`,
      },
    ],
    faq: [
      { q: 'Et si personne ne me parle à la première séance ?', a: 'Ça arrive, et ça ne dit pas grand-chose de toi : les gens sont souvent concentrés sur l’activité ou avec leurs amis. Reviens une ou deux fois ; être un visage connu rend la conversation suivante bien plus facile à lancer.' },
      { q: 'Combien de temps doit durer une première discussion ?', a: 'Quelques minutes suffisent. Un échange court et sympa qui se termine par « à la semaine prochaine » compte souvent plus qu’une longue discussion qui s’essouffle.' },
      { q: 'Je peux parler à quelqu’un en pleine activité ?', a: 'Reste bref quand les gens sont concentrés, et garde les discussions plus longues pour les pauses et les moments juste avant ou après. Observe si l’autre est absorbé ou content de discuter.' },
      { q: 'Et si je ne parle pas parfaitement anglais ou français ?', a: 'Les questions courtes et simples marchent dans toutes les langues, et les gens qui partagent une activité acceptent en général volontiers de parler plus lentement ou de reformuler. Dire « désolé, mon anglais n’est pas parfait » rend en général les gens plus patients.' },
    ],
    cta: { title: 'Envie d’un endroit facile pour commencer ?', body: 'Rejoins une petite activité où la conversation vient naturellement, avec des gens qui veulent aussi se rencontrer, en vrai.', label: 'Trouver une activité' },
    related: [
      { label: 'Sortir seul à Dubaï', path: 'fr/dubai/sortir-seul/' },
      { label: 'Se faire des amis à Dubaï quand on est introverti', path: 'fr/blog/introverti-se-faire-des-amis-dubai/' },
      { label: 'Salle de sport ou cours : faire d’une connaissance un ami', path: 'fr/blog/connaissance-sport-cours-devenir-ami/' },
      { label: 'Rejoindre un running club à Dubaï', path: 'fr/dubai/clubs-de-running/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Combien de fois se voir avant de devenir amis', path: 'fr/blog/combien-de-fois-se-voir-pour-devenir-amis/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-how-often-see-friend',
    path: 'blog/how-often-see-someone-become-friend/',
    city: 'Dubai',
    published: '2026-11-11',
    updated: '2026-12-29',
    title: 'How Often to See Someone Before They Become a Friend | IRLY',
    description: 'There is no magic number, but a rhythm helps. How often to meet a new person, what time counts, the signs it is working, and what to do when it slows.',
    h1: 'How often to see someone before they become a friend',
    lead: 'There is no fixed number of meetings that turns someone into a friend. What helps most is a steady rhythm: seeing the same person again and again over a few months, rather than one long evening followed by silence. Short and regular usually works better than rare and intense.',
    sections: [
      {
        h2: 'Why regular beats intense',
        html: `<p>Friendship grows from repeated time together. Each meeting adds a little: a shared joke, a story you both remember, the feeling that this person shows up. One great dinner can make you feel close for an evening, but if a month passes before the next one, you almost start again. Seeing someone often, even briefly, keeps the thread alive. This is why school, university and shared flats produce friends so easily: the rhythm is built in. As an adult in a new city, you have to build that rhythm yourself. <a href="../weekly-routine-see-same-people-again/">A weekly routine that brings the same faces back</a> shows how to set it up.</p>`,
      },
      {
        h2: 'A rhythm you can actually keep',
        html: `<p>For a new connection, aim for something like once a week or once every two weeks at the start, if both of you are willing. The easiest way is to attach it to something that already repeats: the same class, the same weekly walk, the same weekend coffee. Then you do not have to plan each meeting from zero, and nobody has to feel they are always the one asking.</p>
<p>Between meetings, a short message keeps the connection warm: a photo of something you talked about, a quick “how did the interview go?”. It does not replace seeing each other, but it tells the other person you thought of them. Our guide on <a href="../../dubai/group-activities/">group activities in Dubai</a> explains why recurring activities make this simpler.</p>`,
      },
      {
        h2: 'What kind of time counts',
        html: `<p>Not all hours are equal. Time where you actually talk, do something together or help each other counts more than standing in the same room. A few things move a connection forward:</p>
<ul>
<li>seeing each other in a second setting, outside the place where you met;</li>
<li>one-to-one time, even short, after several group meetings;</li>
<li>sharing something a little more personal, and listening when they do;</li>
<li>once you know each other a little, doing something slightly out of the ordinary together, like a day trip or cooking a meal.</li>
</ul>
<p>If you met at a class, the step from classmate to friend is covered in <a href="../gym-class-acquaintance-to-friend/">from gym or class acquaintance to friend</a>.</p>`,
      },
      {
        h2: 'Book the next meeting before you part',
        html: `<p>Once you have met a few times, the risk is no longer the first message but the drift between meetings. Many new connections stall not because either person lost interest, but because nobody named the next date. The simplest habit is to agree on it before you part, while you are both still enjoying yourselves: “Same walk next Saturday?” or “I’m going to that market on Friday, want to come?” Agreeing face to face saves a round of messages later, and if the day does not suit them, offering another one on the spot keeps the rhythm going.</p>
<p>Make the next plan close to the last one in effort. If you met over coffee, the next step is another coffee or a walk, not a weekend away. As you see each other more, you can stretch it: a longer meal, an evening with each other’s friends, an outing that takes half a day. If you have not yet had a second meeting, <a href="../follow-up-message-after-meeting-someone/">following up after meeting someone</a> covers that first message.</p>`,
      },
      {
        h2: 'Signs a friendship is taking hold',
        html: `<p>You rarely notice the moment someone becomes a friend, but a few signs tell you it is happening:</p>
<ul>
<li>they suggest plans too, not only you;</li>
<li>you can cancel or move a plan without a long apology, and so can they;</li>
<li>you talk about things outside the place where you met, such as family, work or worries;</li>
<li>you have small references only the two of you understand;</li>
<li>you think of telling them when something happens to you.</li>
</ul>
<p>Once two or three of these are true, you can relax the rhythm a little; a friendship that has taken hold survives a busy month. Before that, a long gap costs more, so it is worth protecting the regular slot.</p>`,
      },
      {
        h2: 'When it slows down',
        html: `<p>In a city where many people travel and work long hours, gaps are normal. A slow reply or a cancelled plan is rarely a verdict on you. Suggest another date once or twice, and keep it light. If the other person never proposes anything in return after several tries, put your energy elsewhere without bitterness: you need a few people who meet you halfway, not everyone. Keep meeting new people in parallel, so that one quiet connection does not leave your whole week empty. If months have passed and nothing has stuck yet, <a href="../still-no-friends-after-6-months-dubai/">still no friends after six months in Dubai</a> helps you see what to change. The pillar guide on <a href="../../dubai/make-friends/">making friends in Dubai</a> gives a wider plan.</p>`,
      },
    ],
    faq: [
      { q: 'Can you become friends with someone you only see once a month?', a: 'Yes, it usually just takes longer. Leave room to really talk when you do meet, and if you can, add something you both do more often, such as the same class or a regular walk.' },
      { q: 'Do I need to tell someone I would like to be friends?', a: 'No. Suggesting the next plan says it for you. If it feels natural, a simple “I really enjoy these walks” is enough; there is no need for a bigger conversation.' },
      { q: 'How long does it take before someone feels like a real friend?', a: 'It varies a lot from person to person. For many people it takes a few months of regular meetings, sooner if you see each other often or go through something together.' },
      { q: 'Is it normal to feel nervous before seeing a new friend again?', a: 'Yes, many people do, especially in the first weeks. Small, familiar plans help. If the worry lasts for days or makes you cancel plans you want to keep, talk to a doctor or a mental health professional; it is a normal step.' },
    ],
    cta: { title: 'Want a rhythm that is already there?', body: 'Join a small activity that comes back every week, and see the same faces again, in real life.', label: 'Find an activity' },
    related: [
      { label: 'Make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Group activities in Dubai', path: 'dubai/group-activities/' },
      { label: 'From gym or class acquaintance to friend', path: 'blog/gym-class-acquaintance-to-friend/' },
      { label: 'Feeling lonely even with people around you', path: 'blog/lonely-even-with-people-around/' },
      { label: 'How to find female friends in Dubai', path: 'dubai/make-female-friends/' },
      { label: 'Making friends at work in Dubai', path: 'blog/make-friends-at-work-dubai/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-how-often-see-friend',
    path: 'fr/blog/combien-de-fois-se-voir-pour-devenir-amis/',
    city: 'Dubaï',
    published: '2026-11-11',
    updated: '2026-12-29',
    title: 'Combien de fois se voir avant de devenir amis ? | IRLY',
    description: 'Pas de chiffre magique, mais un rythme aide : à quelle fréquence revoir quelqu’un, quel temps compte, les signes que ça prend et quoi faire si ça ralentit.',
    h1: 'Combien de fois faut-il se voir avant de devenir amis ?',
    lead: 'Il n’existe pas de nombre de rencontres qui transforme quelqu’un en ami. Ce qui aide le plus, c’est un rythme régulier : revoir la même personne encore et encore pendant quelques mois, plutôt qu’une longue soirée suivie d’un silence. Court et régulier marche en général mieux que rare et intense.',
    sections: [
      {
        h2: 'Pourquoi la régularité compte plus que l’intensité',
        html: `<p>L’amitié se construit avec du temps passé ensemble, répété. Chaque rencontre ajoute un peu : une blague partagée, une histoire dont vous vous souvenez tous les deux, le sentiment qu’on peut compter sur cette personne. Un super dîner peut vous rapprocher le temps d’une soirée, mais si un mois passe avant le suivant, vous repartez presque de zéro. Se voir souvent, même brièvement, entretient le lien. C’est pour ça que l’école, les études ou la colocation créent si facilement des amis : le rythme est déjà là. Adulte dans une nouvelle ville, c’est à toi de le construire. <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">Une routine hebdomadaire qui te fait revoir les mêmes visages</a> montre comment t’y prendre.</p>`,
      },
      {
        h2: 'Un rythme que tu peux vraiment tenir',
        html: `<p>Avec une nouvelle connaissance, vise au début quelque chose comme une fois par semaine ou toutes les deux semaines, si vous en avez tous les deux envie. Le plus simple est de l’accrocher à quelque chose qui se répète déjà : le même cours, la même balade hebdomadaire, le même café du week-end. Tu n’as plus à organiser chaque rencontre de zéro, et personne n’a l’impression d’être toujours celui qui propose.</p>
<p>Entre deux rencontres, un petit message entretient le contact : une photo de quelque chose dont vous avez parlé, un rapide « alors, cet entretien ? ». Ça ne remplace pas le fait de se voir, mais ça dit à l’autre que tu as pensé à lui. Notre guide sur les <a href="../../dubai/activites-de-groupe/">activités de groupe à Dubaï</a> explique pourquoi les activités récurrentes simplifient tout ça.</p>`,
      },
      {
        h2: 'Quel temps compte vraiment',
        html: `<p>Toutes les heures ne se valent pas. Le temps où vous parlez vraiment, où vous faites quelque chose ensemble ou vous vous rendez service compte plus que le fait d’être dans la même pièce. Quelques éléments font avancer une relation :</p>
<ul>
<li>se voir dans un deuxième cadre, en dehors du lieu où vous vous êtes rencontrés ;</li>
<li>un moment à deux, même court, après plusieurs rencontres en groupe ;</li>
<li>partager quelque chose d’un peu plus personnel, et écouter quand l’autre le fait ;</li>
<li>une fois que vous vous connaissez un peu, faire ensemble quelque chose qui sort de l’ordinaire, comme une sortie à la journée ou un repas cuisiné à deux.</li>
</ul>
<p>Si vous vous êtes rencontrés dans un cours, le passage de simple connaissance à ami est détaillé dans <a href="../connaissance-sport-cours-devenir-ami/">salle de sport ou cours : faire d’une connaissance un ami</a>.</p>`,
      },
      {
        h2: 'Fixer la prochaine fois avant de se quitter',
        html: `<p>Une fois que vous vous êtes vus quelques fois, le risque n’est plus le premier message, mais la dérive entre deux rencontres. Beaucoup de nouvelles relations s’arrêtent non pas parce que l’un des deux s’en désintéresse, mais parce que personne n’a fixé la date suivante. L’habitude la plus simple : convenir de la prochaine avant de vous quitter, pendant que vous passez encore un bon moment. « Même balade samedi prochain ? » ou « Je vais à ce marché vendredi, tu viens ? » Vous mettre d’accord sur place t’évite un échange de messages plus tard, et si la date ne lui convient pas, proposer tout de suite un autre jour garde le rythme.</p>
<p>Pour la fois suivante, reste sur un effort comparable. Si vous vous êtes vus autour d’un café, l’étape d’après est un autre café ou une balade, pas un week-end ensemble. À mesure que vous vous voyez plus souvent, tu peux élargir : un repas plus long, une soirée avec vos amis respectifs, une sortie d’une demi-journée. Si vous n’en êtes pas encore à la deuxième rencontre, <a href="../message-apres-rencontre-relancer/">relancer quelqu’un après une rencontre</a> t’aide à écrire ce premier message.</p>`,
      },
      {
        h2: 'Les signes qu’une amitié est en train de naître',
        html: `<p>On remarque rarement le moment où quelqu’un devient un ami, mais quelques signes montrent que c’est en train d’arriver :</p>
<ul>
<li>l’autre propose aussi des sorties, pas seulement toi ;</li>
<li>tu peux annuler ou décaler sans longues excuses, et l’autre aussi ;</li>
<li>vous parlez de choses qui sortent du lieu où vous vous êtes rencontrés, comme la famille, le travail ou ce qui vous inquiète ;</li>
<li>vous avez de petites références que vous seuls comprenez ;</li>
<li>quand il t’arrive quelque chose, tu as envie de le lui raconter.</li>
</ul>
<p>Quand deux ou trois de ces signes sont là, tu peux desserrer un peu le rythme : une amitié bien installée survit à un mois chargé. Avant, une longue pause coûte plus cher, alors ça vaut la peine de protéger le créneau régulier.</p>`,
      },
      {
        h2: 'Quand ça ralentit',
        html: `<p>Dans une ville où beaucoup de gens voyagent et ont de longues journées de travail, les creux sont normaux. Une réponse lente ou un plan annulé est rarement un jugement sur toi. Propose une autre date une ou deux fois, sans en faire une affaire. Si l’autre ne propose jamais rien en retour après plusieurs essais, mets ton énergie ailleurs, sans amertume : tu as besoin de quelques personnes qui font la moitié du chemin, pas de tout le monde. Continue à rencontrer de nouvelles personnes en parallèle, pour qu’un lien en sommeil ne vide pas toute ta semaine. Si des mois ont passé sans que rien ne prenne, <a href="../toujours-pas-d-amis-apres-6-mois-dubai/">toujours pas d’amis après six mois à Dubaï</a> t’aide à voir ce qui peut changer. Le guide principal <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> propose un plan plus large.</p>`,
      },
    ],
    faq: [
      { q: 'Peut-on devenir amis en se voyant une fois par mois ?', a: 'Oui, mais ça prend en général plus de temps. Garde du temps pour vraiment parler quand vous vous voyez et, si tu peux, ajoute quelque chose que vous faites plus souvent ensemble, comme le même cours ou une balade régulière.' },
      { q: 'Faut-il dire à quelqu’un qu’on aimerait devenir amis ?', a: 'Non. Proposer la prochaine sortie le dit pour toi. Si ça vient naturellement, un simple « j’aime bien ces balades » suffit ; pas besoin d’une grande conversation.' },
      { q: 'Combien de temps avant qu’une personne devienne un vrai ami ?', a: 'Ça varie beaucoup d’une personne à l’autre. Pour beaucoup, il faut quelques mois de rencontres régulières, moins si vous vous voyez souvent ou traversez quelque chose ensemble.' },
      { q: 'Est-ce normal d’être nerveux avant de revoir un nouvel ami ?', a: 'Oui, c’est fréquent, surtout les premières semaines. Des sorties courtes et familières aident. Si l’appréhension dure des jours ou te fait annuler des plans que tu voulais garder, parles-en à un médecin ou à un professionnel de santé mentale : c’est une démarche normale.' },
    ],
    cta: { title: 'Envie d’un rythme déjà en place ?', body: 'Rejoins une petite activité qui revient chaque semaine et retrouve les mêmes visages, en vrai.', label: 'Trouver une activité' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Activités de groupe à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Salle de sport ou cours : faire d’une connaissance un ami', path: 'fr/blog/connaissance-sport-cours-devenir-ami/' },
      { label: 'Se sentir seul même entouré', path: 'fr/blog/se-sentir-seul-meme-entoure/' },
      { label: 'Trouver des copines à Dubaï', path: 'fr/dubai/trouver-des-copines/' },
      { label: 'Se faire des amis au travail à Dubaï', path: 'fr/blog/amis-au-travail-dubai/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-lonely-with-people-around',
    path: 'blog/lonely-even-with-people-around/',
    city: 'Dubai',
    published: '2026-11-11',
    updated: '2026-12-31',
    title: 'Feeling Lonely Even With People Around You | IRLY',
    description: 'You have colleagues, flatmates or a busy calendar and still feel alone? Why it happens, how to tell what is missing, and small steps towards closer ties.',
    h1: 'Feeling lonely even with people around you',
    lead: 'You can feel lonely in a full office, at a busy brunch or in a shared flat. Loneliness is less about how many people are around you than about whether anyone really knows you. The way forward is usually fewer, closer connections, not a fuller calendar.',
    sections: [
      {
        h2: 'Why it happens',
        html: `<p>Being surrounded and being connected are two different things. Many conversations stay at the surface: work, plans, the weather, where to eat. They are pleasant, but nobody learns how you are really doing. In a city where people arrive and leave often, it is common to know many people a little and nobody well. Add a new job, a different language at work or friends in another time zone, and you can spend whole days talking without feeling heard. This does not mean something is wrong with you, or with the people around you. If it is because close friends have moved away, read <a href="../friends-leaving-dubai-starting-again/">when your friends leave Dubai</a>. Some dates, such as a birthday, make the feeling sharper; <a href="../lonely-birthday-abroad/">lonely on your birthday abroad</a> is about that day.</p>`,
      },
      {
        h2: 'Work out what is missing',
        html: `<p>It helps to name the gap, because the answer is not the same each time. Ask yourself:</p>
<ul>
<li>Is there someone here I could call with good or bad news?</li>
<li>Do I miss being understood, or simply doing things with someone?</li>
<li>Do I act like myself with the people I see, or a more polished version?</li>
<li>Do I miss people who share my language, my humour or my history?</li>
</ul>
<p>If the answer is “someone to do things with”, activities are the most direct route. If it is “someone who knows me”, you need depth with one or two people, which takes time and a little openness.</p>`,
      },
      {
        h2: 'Go a little deeper with one or two people',
        html: `<p>Pick one or two people you already like and give those connections more room. Suggest a one-to-one coffee instead of another group outing. Ask a real question (“how are you finding life here, honestly?”) and answer it truthfully yourself when it comes back. Sharing something small and real, such as a doubt or a bad week, often gives the other person permission to do the same. Not everyone will follow, and that is fine. See the same people regularly: closeness needs repetition, as explained in <a href="../how-often-see-someone-become-friend/">how often to see someone before they become a friend</a>. The guide on <a href="../../dubai/make-friends/">making friends in Dubai</a> covers where to meet people in the first place.</p>`,
      },
      {
        h2: 'Let a group you already belong to know you better',
        html: `<p>You may not need new people at all. A sports team, a class or a regular group of colleagues can become closer if you change how you show up. Arrive a few minutes early or stay a little after, when conversations are less hurried. Take on a small role, such as booking the court or starting the group chat, so people get used to talking to you. Sit with the same two or three people each time rather than circling the whole room. And when someone mentions something that matters to them, a move, an exam or a parent who is ill, ask about it the next time. Being remembered is how acquaintances start to feel like friends. Our list of <a href="../../dubai/group-activities/">group activities in Dubai</a> helps if you have no regular group yet.</p>`,
      },
      {
        h2: 'When it happens at home, with a partner or flatmates',
        html: `<p>Loneliness inside a relationship or a shared flat is common and rarely talked about. You share a space, but the time together is often parallel: two screens, two schedules, conversations about bills and groceries. Name it gently and specifically (“I miss talking properly, can we have dinner without phones on Thursday?”) rather than as a complaint. Protect one shared plan a week that is not a chore. It also helps not to make one person your only source of closeness: a partner can be your closest person without being your only one, especially if you <a href="../moved-for-partner-job-dubai-own-circle/">moved to Dubai for your partner’s job</a>. If you and a partner keep feeling distant despite trying, a couples counsellor can help you both talk about it.</p>`,
      },
      {
        h2: 'When the feeling does not lift',
        html: `<p>Feeling lonely from time to time is part of life, especially far from home. If it lasts for weeks, weighs on your sleep, your appetite or your work, or comes with a sense that nothing will change, talk to a doctor or a mental health professional. It is a normal step, not a failure, and it can sit alongside everything above. Staying in touch with people who know you well back home also helps while new ties grow. Our guide on <a href="../../dubai/lonely/">feeling lonely in Dubai</a> goes further. If you are in danger, feel unsafe at home or think about harming yourself, call the emergency services: <strong>999</strong> (police) or <strong>998</strong> (ambulance) in the UAE.</p>`,
      },
    ],
    faq: [
      { q: 'Is feeling lonely around people a sign of depression?', a: 'Not on its own: loneliness is a common feeling, not a diagnosis, and only a doctor or a mental health professional can assess your mood. If low mood, poor sleep or a loss of interest last for weeks, book an appointment.' },
      { q: 'Should I tell the people around me that I feel lonely?', a: 'You do not owe it to everyone, but telling one person you trust, in plain words, often helps. Many people have felt the same, and saying it can bring you closer.' },
      { q: 'What if people do not seem to want to get closer?', a: 'Keep the lighter ties; they still count. Try with one or two other people, or in a setting that repeats every week, where seeing the same faces does part of the work.' },
      { q: 'Will moving to a new place or job fix it?', a: 'Rarely on its own. The same habits tend to follow you; building one or two closer ties where you are now usually helps more than a change of scene.' },
    ],
    cta: { title: 'Looking for closer connections?', body: 'Small activities with a few people make it easier to really talk. IRLY is one way to find them, in real life.', label: 'Find an activity' },
    related: [
      { label: 'Feeling lonely in Dubai', path: 'dubai/lonely/' },
      { label: 'Make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'How often to see someone before they become a friend', path: 'blog/how-often-see-someone-become-friend/' },
      { label: 'Making friends at work in Dubai', path: 'blog/make-friends-at-work-dubai/' },
      { label: 'Lonely during the holidays far from home', path: 'blog/lonely-holidays-far-from-home/' },
      { label: 'Lonely after a breakup in a new city', path: 'blog/lonely-after-breakup-new-city/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-lonely-with-people-around',
    path: 'fr/blog/se-sentir-seul-meme-entoure/',
    city: 'Dubaï',
    published: '2026-11-11',
    updated: '2026-12-31',
    title: 'Se sentir seul même entouré : pourquoi, et quoi faire | IRLY',
    description: 'Des collègues, un agenda plein, et pourtant tu te sens seul ? Pourquoi ça arrive, comment savoir ce qui manque, et comment créer des liens plus proches.',
    h1: 'Se sentir seul même quand on est entouré',
    lead: 'On peut se sentir seul dans un bureau plein, à un brunch animé ou en colocation. La solitude tient moins au nombre de personnes autour de toi qu’au fait que quelqu’un te connaisse vraiment. La solution passe en général par des liens moins nombreux mais plus proches, pas par un agenda plus rempli.',
    sections: [
      {
        h2: 'Pourquoi ça arrive',
        html: `<p>Être entouré et être vraiment en lien avec quelqu’un, ce n’est pas la même chose. Beaucoup de conversations restent en surface : le travail, les projets, la météo, où manger. Elles sont agréables, mais personne n’apprend comment tu vas vraiment. Dans une ville où les gens arrivent et repartent souvent, il est courant de connaître un peu beaucoup de monde, et vraiment personne. Ajoute un nouveau poste, une autre langue au travail ou des amis sur un autre fuseau horaire, et tu peux passer des journées entières à parler sans te sentir entendu. Ça ne veut pas dire que quelque chose cloche chez toi, ni chez les gens qui t’entourent. Si c’est parce que tes amis proches sont partis, lis <a href="../amis-qui-quittent-dubai-recommencer/">quand tes amis quittent Dubaï</a>. Certaines dates, comme un anniversaire, rendent ce sentiment plus vif ; l’article <a href="../anniversaire-seul-a-l-etranger/">anniversaire seul à l’étranger</a> parle de cette journée.</p>`,
      },
      {
        h2: 'Trouve ce qui manque',
        html: `<p>Mettre un mot sur le manque aide, parce que la réponse n’est pas la même à chaque fois. Demande-toi :</p>
<ul>
<li>Y a-t-il ici quelqu’un que je pourrais appeler pour une bonne ou une mauvaise nouvelle ?</li>
<li>Est-ce qu’il me manque d’être compris, ou simplement de faire des choses avec quelqu’un ?</li>
<li>Est-ce que je suis moi-même avec les gens que je vois, ou une version plus lisse ?</li>
<li>Est-ce qu’il me manque des gens qui partagent ma langue, mon humour ou mon histoire ?</li>
</ul>
<p>Si la réponse est « quelqu’un avec qui faire des choses », les activités sont le chemin le plus court. Si c’est « quelqu’un qui me connaît », il te faut un lien plus profond avec une ou deux personnes, ce qui demande du temps et un peu d’ouverture.</p>`,
      },
      {
        h2: 'Va un peu plus loin avec une ou deux personnes',
        html: `<p>Choisis une ou deux personnes que tu apprécies déjà et donne plus de place à ces liens. Propose un café à deux plutôt qu’une sortie de groupe de plus. Pose une vraie question (« franchement, tu la vis comment, la vie ici ? ») et réponds-y sincèrement quand elle te revient. Confier quelque chose de petit mais vrai, un doute ou une mauvaise semaine, donne souvent à l’autre la permission d’en faire autant. Tout le monde ne suivra pas, et ce n’est pas grave. Revois les mêmes personnes régulièrement : la proximité demande de la répétition, comme on l’explique dans <a href="../combien-de-fois-se-voir-pour-devenir-amis/">combien de fois se voir avant de devenir amis</a>. Le guide <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> détaille où rencontrer des gens au départ.</p>`,
      },
      {
        h2: 'Laisse un groupe que tu fréquentes déjà mieux te connaître',
        html: `<p>Tu n’as peut-être pas besoin de nouvelles personnes. Une équipe de sport, un cours ou un petit groupe de collègues peut devenir plus proche si tu changes ta façon d’être là. Arrive quelques minutes plus tôt ou reste un peu après, quand les conversations sont moins pressées. Prends un petit rôle, comme réserver le terrain ou lancer la discussion de groupe, pour que les gens prennent l’habitude de te parler. Assieds-toi avec les deux ou trois mêmes personnes à chaque fois plutôt que de faire le tour de la salle. Et quand quelqu’un évoque quelque chose qui lui tient à cœur, un déménagement, un examen ou un parent malade, reviens-y la fois suivante. C’est en se souvenant des gens que des connaissances deviennent des amis. Notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe à Dubaï</a> aide si tu n’as pas encore de groupe régulier.</p>`,
      },
      {
        h2: 'Quand ça arrive à la maison, en couple ou en colocation',
        html: `<p>La solitude dans un couple ou une colocation est fréquente, et on en parle peu. Vous partagez un espace, mais le temps passé ensemble est souvent parallèle : deux écrans, deux emplois du temps, des conversations sur les factures et les courses. Dis-le avec douceur et précision (« Ça me manque de vraiment discuter, on dîne sans téléphone jeudi ? ») plutôt que comme un reproche. Protège un moment partagé par semaine qui ne soit pas une corvée. Évite aussi de faire d’une seule personne ta seule source de proximité : ton ou ta partenaire peut être la personne la plus proche de toi sans être la seule, surtout si tu as <a href="../suivre-partenaire-dubai-ton-propre-cercle/">suivi ton ou ta partenaire à Dubaï</a>. Si la distance reste là malgré vos efforts, une thérapie de couple peut vous aider à en parler ensemble.</p>`,
      },
      {
        h2: 'Quand le sentiment ne passe pas',
        html: `<p>Se sentir seul de temps en temps fait partie de la vie, surtout loin de chez soi. Si ça dure des semaines, que ça pèse sur ton sommeil, ton appétit ou ton travail, ou que tu as l’impression que rien ne changera, parles-en à un médecin ou à un professionnel de santé mentale. C’est une démarche normale, pas un échec, et elle peut s’ajouter à tout ce qui précède. Garder le contact avec ceux qui te connaissent bien, restés au pays, aide aussi le temps que de nouveaux liens se créent. Notre guide <a href="../../dubai/solitude/">se sentir seul à Dubaï</a> va plus loin. Si tu es en danger, si tu ne te sens pas en sécurité chez toi ou si tu penses à te faire du mal, appelle les secours : le <strong>999</strong> (police) ou le <strong>998</strong> (ambulance) aux Émirats.</p>`,
      },
    ],
    faq: [
      { q: 'Se sentir seul entouré de monde, c’est un signe de dépression ?', a: 'Pas en soi : la solitude est un sentiment courant, pas un diagnostic, et seul un médecin ou un professionnel de santé mentale peut évaluer ton moral. Si le moral bas, le mauvais sommeil ou la perte d’envie durent des semaines, prends rendez-vous.' },
      { q: 'Faut-il dire aux gens autour de moi que je me sens seul ?', a: 'Tu ne le dois pas à tout le monde, mais le dire simplement à une personne de confiance aide souvent. Beaucoup ont déjà ressenti la même chose, et en parler peut vous rapprocher.' },
      { q: 'Et si les autres ne semblent pas vouloir se rapprocher ?', a: 'Garde les liens plus légers : ils comptent aussi. Essaie avec une ou deux autres personnes, ou dans un cadre qui revient chaque semaine, où revoir les mêmes visages fait une partie du travail.' },
      { q: 'Changer de ville ou de travail va régler le problème ?', a: 'Rarement à lui seul. Les mêmes habitudes ont tendance à suivre ; créer un ou deux liens plus proches là où tu es aide en général davantage qu’un changement de décor.' },
    ],
    cta: { title: 'Envie de liens plus proches ?', body: 'Les petites activités à quelques personnes facilitent les vraies conversations. IRLY est une façon parmi d’autres d’en trouver, en vrai.', label: 'Trouver une activité' },
    related: [
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Combien de fois se voir avant de devenir amis ?', path: 'fr/blog/combien-de-fois-se-voir-pour-devenir-amis/' },
      { label: 'Se faire des amis au travail à Dubaï', path: 'fr/blog/amis-au-travail-dubai/' },
      { label: 'Seul pendant les fêtes loin de chez toi', path: 'fr/blog/seul-pendant-les-fetes-loin-de-chez-soi/' },
      { label: 'Seul après une rupture loin de chez toi', path: 'fr/blog/seul-apres-rupture-nouvelle-ville/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-working-from-home-dubai',
    path: 'blog/working-from-home-dubai-isolated/',
    city: 'Dubai',
    published: '2026-11-13',
    title: 'Working From Home in Dubai and Feeling Isolated | IRLY',
    description: 'Working from home in Dubai can get lonely. How to put people back into the week: a place to work from, fixed slots and one regular group to see.',
    h1: 'Working from home in Dubai and feeling isolated',
    lead: 'If you work from home in Dubai, the isolation usually comes from the shape of your week, not from you: no office means no built-in company. The fix is to put people back into the week on purpose: one or two days working around others, one fixed activity with a group, and a reason to leave the flat every day.',
    sections: [
      {
        h2: 'Why remote work can feel more isolating in Dubai',
        html: `<p>Remote work removes the people you would have met without trying. In Dubai, three things make that gap wider:</p>
<ul>
<li><strong>You may have arrived without a local team.</strong> Many remote workers and freelancers moved here with a job that lives in another country. There is no office to walk into, even occasionally.</li>
<li><strong>Much of the city is built around the car.</strong> In a walkable city you pass neighbours and shopkeepers on foot. Here a day can go from flat to car park to flat.</li>
<li><strong>Time zones stretch the day.</strong> If your colleagues are several hours behind, your calls can fall in the evening, when many local groups meet.</li>
</ul>
<p>The heat adds to it for several months of the year: staying in is the easy option. None of this is a personal failing. It is a week with no people built into it.</p>`,
      },
      {
        h2: 'Work somewhere with people in it',
        html: `<p>You do not need a full-time desk. Two days a week somewhere else changes the feel of the whole week:</p>
<ul>
<li><strong>A coworking space.</strong> Many offer day passes or part-time plans, and some run lunches or talks for members. Check the terms with the space itself. Go on the same days each week, so the same faces see you.</li>
<li><strong>A café you return to.</strong> Less sociable than a coworking space, and still better than the sofa: staff and regulars start to recognise you.</li>
<li><strong>A shared work session.</strong> Two or three people working side by side on their own projects, at a set time. If you know one other remote worker, propose it. If you have only met the person online, hold the first session in a public place such as a café or a coworking space, not at home.</li>
</ul>
<p>The point is not to network. It is to be around people often enough that a nod becomes a hello, then a conversation.</p>`,
      },
      {
        h2: 'Give the week fixed points',
        html: `<p>An office gives a week its shape. Without one, you set it yourself:</p>
<ul>
<li><strong>One activity with a start time, every week.</strong> A run, a padel session, a class. Our list of <a href="../../dubai/group-activities/">group activities to meet people in Dubai</a> has formats that work, and <a href="../../dubai/running-clubs/">how to join a running club</a> explains a first session.</li>
<li><strong>A hard stop.</strong> Decide when work ends and put something after it. If evening calls are the problem, protect two evenings a week and tell your team which ones.</li>
<li><strong>A daily reason to go out.</strong> A walk early or after sunset, the gym, a coffee you do not make yourself. Small, and every day.</li>
<li><strong>One plan before the weekend.</strong> After five days alone at a desk, an empty weekend is heavy. See <a href="../lonely-weekends-dubai/">lonely on weekends in Dubai: plan one thing</a>.</li>
</ul>
<p>If your hours change from week to week, <a href="../shift-work-social-life-dubai/">our guide to shift work and a social life</a> shows how to keep one regular slot anyway.</p>`,
      },
      {
        h2: 'What a week can look like',
        html: `<p>An example, to adapt rather than copy:</p>
<ul>
<li><strong>Monday and Thursday:</strong> work from a coworking space or the same café, and have lunch away from your screen.</li>
<li><strong>Tuesday:</strong> a morning session with a sport group before work.</li>
<li><strong>Wednesday:</strong> home all day, with a walk at the end of it and one message sent to someone you met recently.</li>
<li><strong>Friday:</strong> home, a hard stop, and the weekend plan confirmed.</li>
</ul>
<p>That is three days out of five with people in them, without giving up the quiet of working at home. Start with one change, keep it for three weeks, then add the next: a whole new week at once rarely lasts. If going somewhere alone the first time is what holds you back, <a href="../../dubai/going-out-alone/">going out alone in Dubai</a> is written for that.</p>`,
      },
      {
        h2: 'Meet people who work the way you do',
        html: `<p>Other remote workers and freelancers have the same empty weekdays, which makes them the easiest people to meet at eleven on a Tuesday. Look for freelancer and founder meetups, groups around your trade, and coworking events open to non-members. Our guide to <a href="../../dubai/networking/">networking in Dubai</a> covers where these happen and how to follow up without it feeling like a sales call.</p>
<p>Keep one group that has nothing to do with work as well. If every person you meet is a contact, you will still have no one to call on a bad day. A volunteering team can be that group: <a href="../volunteering-meet-people-dubai/">volunteering in Dubai to meet people</a> explains how to start.</p>`,
      },
      {
        h2: 'When it is more than the setup',
        html: `<p>Changing where and when you work often helps within a few weeks. If the low mood stays, if you sleep badly or stop wanting to see anyone, talk to a doctor or a mental health professional; it is a normal step, and an easy one to put off when nobody sees you day to day. Our guide <a href="../../dubai/lonely/">lonely in Dubai: what actually helps</a> goes further on this.</p>
<p>If you are in danger or think about harming yourself, call the emergency services: <strong>999</strong> (police) or <strong>998</strong> (ambulance) in the UAE.</p>`,
      },
    ],
    faq: [
      { q: 'Is it normal to feel lonely when working from home in Dubai?', a: 'Yes. Without an office, nobody is built into your day, and in a city where most people drive, you can go a full day without a conversation. It is a common experience for remote workers and freelancers.' },
      { q: 'Do I need a coworking membership to meet people?', a: 'No. A day or two a week in a coworking space or a regular café helps, and so does one weekly group activity. What matters is seeing the same people repeatedly.' },
      { q: 'My calls are in the evening because of time zones. When can I see people?', a: 'Use mornings: many sport groups in Dubai meet early. Protect two evenings a week as well, and tell your team in advance which ones.' },
      { q: 'How long before a new routine makes a difference?', a: 'Give it a few weeks of going to the same place and the same activity. Familiar faces come first; conversations and friendships follow from repetition.' },
    ],
    cta: { title: 'Put people back into your week', body: 'Looking to meet new people in Dubai? Discover IRLY and connect through activities and communities.', label: 'Find an activity' },
    related: [
      { label: 'Lonely in Dubai: what actually helps', path: 'dubai/lonely/' },
      { label: 'Networking in Dubai: where to meet entrepreneurs', path: 'dubai/networking/' },
      { label: 'Meet new people in Dubai: 15 group activities', path: 'dubai/group-activities/' },
      { label: 'Lonely on weekends in Dubai', path: 'blog/lonely-weekends-dubai/' },
      { label: 'Making friends at work in Dubai', path: 'blog/make-friends-at-work-dubai/' },
      { label: 'Bali for digital nomads: community and coworking', path: 'bali/digital-nomads/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-working-from-home-dubai',
    path: 'fr/blog/teletravail-dubai-isolement/',
    city: 'Dubaï',
    published: '2026-11-13',
    title: 'Télétravail à Dubaï : sortir de l’isolement | IRLY',
    description: 'En télétravail à Dubaï, on peut passer des journées sans parler à personne. Comment remettre du monde dans ta semaine : un lieu, des horaires, un groupe.',
    h1: 'Télétravail à Dubaï : quand on se sent isolé',
    lead: 'Si tu travailles de chez toi à Dubaï, l’isolement vient en général de la forme de ta semaine, pas de toi : sans bureau, personne n’est prévu dans tes journées. La solution consiste à y remettre du monde exprès : un ou deux jours de travail entouré, une activité de groupe à heure fixe, et une raison de sortir chaque jour.',
    sections: [
      {
        h2: 'Pourquoi le télétravail peut isoler davantage à Dubaï',
        html: `<p>Le télétravail supprime les gens que tu aurais croisés sans effort. À Dubaï, trois choses creusent cet écart :</p>
<ul>
<li><strong>Tu es peut-être arrivé sans équipe sur place.</strong> Beaucoup de télétravailleurs et d’indépendants s’installent ici avec un emploi basé dans un autre pays. Il n’y a aucun bureau où passer, même de temps en temps.</li>
<li><strong>La ville est en grande partie pensée pour la voiture.</strong> Dans une ville où l’on marche, on croise ses voisins et ses commerçants. Ici, une journée peut se résumer à appartement, parking, appartement.</li>
<li><strong>Les fuseaux horaires étirent la journée.</strong> Si tes collègues ont plusieurs heures de retard sur toi, tes réunions peuvent tomber le soir, au moment où beaucoup de groupes locaux se retrouvent.</li>
</ul>
<p>La chaleur s’y ajoute plusieurs mois par an : rester chez soi est la solution de facilité. Rien de tout cela ne vient de toi. C’est une semaine dans laquelle personne n’est prévu.</p>`,
      },
      {
        h2: 'Travaille dans un lieu où il y a du monde',
        html: `<p>Pas besoin d’un poste à plein temps. Deux jours par semaine ailleurs changent la couleur de toute la semaine :</p>
<ul>
<li><strong>Un espace de coworking.</strong> Beaucoup proposent des accès à la journée ou des formules à temps partiel, et certains organisent des déjeuners ou des conférences pour leurs membres. Vérifie les conditions auprès du lieu. Viens les mêmes jours chaque semaine, pour que les mêmes personnes te voient.</li>
<li><strong>Un café où tu reviens.</strong> Moins propice aux échanges qu’un coworking, mais mieux que le canapé : l’équipe et les habitués finissent par te reconnaître.</li>
<li><strong>Une séance de travail à plusieurs.</strong> Deux ou trois personnes qui avancent côte à côte sur leurs projets, à heure fixe. Si tu connais un autre télétravailleur, propose-le. Si tu ne connais la personne qu’en ligne, faites la première séance dans un lieu public, un café ou un coworking, pas à domicile.</li>
</ul>
<p>Le but n’est pas de réseauter, mais de côtoyer des gens assez souvent pour qu’un signe de tête devienne un bonjour, puis une conversation.</p>`,
      },
      {
        h2: 'Donne des points fixes à ta semaine',
        html: `<p>Un bureau donne sa forme à une semaine. Sans bureau, c’est à toi de la dessiner :</p>
<ul>
<li><strong>Une activité à heure fixe, chaque semaine.</strong> Un footing, une séance de padel, un cours. Notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe pour rencontrer du monde à Dubaï</a> donne des formats qui marchent, et <a href="../../dubai/clubs-de-running/">comment rejoindre un running club</a> décrit une première séance.</li>
<li><strong>Une heure de fin.</strong> Décide quand le travail s’arrête et place quelque chose juste après. Si ce sont les réunions du soir qui bloquent, protège deux soirs par semaine et dis à ton équipe lesquels.</li>
<li><strong>Une raison de sortir chaque jour.</strong> Une marche tôt le matin ou après le coucher du soleil, la salle de sport, un café que tu ne prépares pas toi-même. Peu de chose, mais tous les jours.</li>
<li><strong>Un plan avant le week-end.</strong> Après cinq jours seul devant un écran, un week-end vide pèse lourd. Lis <a href="../week-end-seul-dubai/">seul le week-end à Dubaï : prévois une chose</a>.</li>
</ul>
<p>Si tes horaires changent d’une semaine à l’autre, <a href="../horaires-decales-vie-sociale-dubai/">notre guide sur les horaires décalés</a> explique comment garder malgré tout un créneau régulier.</p>`,
      },
      {
        h2: 'À quoi peut ressembler une semaine',
        html: `<p>Un exemple, à adapter plutôt qu’à recopier :</p>
<ul>
<li><strong>Lundi et jeudi :</strong> travail dans un coworking ou toujours dans le même café, et déjeuner loin de l’écran.</li>
<li><strong>Mardi :</strong> une séance matinale avec un groupe sportif, avant le travail.</li>
<li><strong>Mercredi :</strong> journée à la maison, une marche pour la clore, et un message envoyé à une personne rencontrée récemment.</li>
<li><strong>Vendredi :</strong> à la maison, une heure de fin tenue, et le plan du week-end confirmé.</li>
</ul>
<p>Cela fait trois jours sur cinq avec du monde, sans renoncer au calme du travail à la maison. Commence par un seul changement, tiens-le trois semaines, puis ajoute le suivant : une semaine entièrement refaite d’un coup tient rarement. Si c’est d’y aller seul la première fois qui te retient, <a href="../../dubai/sortir-seul/">sortir seul à Dubaï</a> est écrit pour ça.</p>`,
      },
      {
        h2: 'Rencontre des gens qui travaillent comme toi',
        html: `<p>Les autres télétravailleurs et indépendants ont les mêmes journées vides en semaine : ce sont les personnes les plus faciles à voir un mardi à onze heures. Cherche les rencontres d’indépendants et de fondateurs, les groupes autour de ton métier, et les événements de coworking ouverts aux non-membres. Notre guide du <a href="../../dubai/networking/">networking à Dubaï</a> indique où cela se passe et comment relancer sans avoir l’air de vendre quelque chose.</p>
<p>Garde aussi un groupe qui n’a rien à voir avec le travail. Si chaque personne que tu rencontres est un contact professionnel, tu n’auras toujours personne à appeler un jour sans. Une équipe de bénévoles peut être ce groupe : <a href="../benevolat-rencontrer-du-monde-dubai/">le bénévolat à Dubaï pour rencontrer du monde</a> explique comment commencer.</p>`,
      },
      {
        h2: 'Quand ce n’est plus une question d’organisation',
        html: `<p>Changer de lieu et d’horaires aide souvent en quelques semaines. Si le moral reste bas, si tu dors mal ou si tu n’as plus envie de voir qui que ce soit, parles-en à un médecin ou à un professionnel de santé mentale ; c’est une démarche normale, facile à repousser quand personne ne te voit au quotidien. Notre guide <a href="../../dubai/solitude/">se sentir seul à Dubaï : ce qui aide vraiment</a> va plus loin.</p>
<p>Si tu es en danger ou si tu penses à te faire du mal, appelle les secours : <strong>999</strong> (police) ou <strong>998</strong> (ambulance) aux Émirats.</p>`,
      },
    ],
    faq: [
      { q: 'Est-il normal de se sentir seul en télétravail à Dubaï ?', a: 'Oui. Sans bureau, personne n’est prévu dans ta journée, et dans une ville où l’on se déplace surtout en voiture, on peut passer une journée entière sans conversation. C’est une situation courante chez les télétravailleurs et les indépendants.' },
      { q: 'Faut-il un abonnement de coworking pour rencontrer du monde ?', a: 'Non. Un ou deux jours par semaine dans un coworking ou un café où tu as tes habitudes aident, tout comme une activité de groupe hebdomadaire. Ce qui compte, c’est de revoir les mêmes personnes.' },
      { q: 'Mes réunions sont le soir à cause du décalage horaire. Quand voir du monde ?', a: 'Utilise les matins : beaucoup de groupes sportifs se retrouvent tôt à Dubaï. Protège aussi deux soirs par semaine, et préviens ton équipe à l’avance.' },
      { q: 'Au bout de combien de temps une nouvelle routine change-t-elle quelque chose ?', a: 'Laisse-lui quelques semaines, en allant au même endroit et à la même activité. Les visages familiers viennent d’abord ; les conversations et les amitiés naissent de la répétition.' },
    ],
    cta: { title: 'Remets du monde dans ta semaine', body: 'Envie de rencontrer de nouvelles personnes à Dubaï ? Découvrez IRLY et rejoignez des communautés autour de vos centres d’intérêt.', label: 'Trouver une activité' },
    related: [
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Networking à Dubaï : où rencontrer des entrepreneurs', path: 'fr/dubai/networking/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Seul le week-end à Dubaï', path: 'fr/blog/week-end-seul-dubai/' },
      { label: 'Se faire des amis au travail à Dubaï', path: 'fr/blog/amis-au-travail-dubai/' },
      { label: 'Bali pour les digital nomads : communauté et coworking', path: 'fr/bali/digital-nomads/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-summer-dubai-social-life',
    path: 'blog/summer-dubai-social-life/',
    city: 'Dubai',
    published: '2026-11-16',
    title: 'Summer in Dubai: Keeping a Social Life Going | IRLY',
    description: 'Summer in Dubai empties the calendar as many residents travel. How to keep a social life: find who is staying, move plans indoors, keep one weekly slot.',
    h1: 'Summer in Dubai: keeping a social life when many people travel',
    lead: 'Yes, you can keep a social life through a Dubai summer, but not by waiting for the usual plans to come back. From roughly June to September many residents travel and the heat moves life indoors and into the evening, so the people who stay have to find each other. Find out who is around, switch to plans that suit the season, and keep one fixed slot a week.',
    sections: [
      {
        h2: 'What changes between June and September',
        html: `<p>Two things happen at once. The heat and humidity take away most of what was easy in winter: the beach walk, the terrace, the picnic, the outdoor run at a civilised hour. And a good part of your circle leaves, some for a fortnight, some for most of the season, especially families once school is out.</p>
<p>Group chats go quiet, regular sessions pause or shrink, and a plan that used to gather six people now has two. It can feel as if the city has emptied. It has not: plenty of people stay, for work or by choice, and many of them are looking at the same blank calendar. Summer is less a dead season than a smaller one, and small groups are where acquaintances turn into friends. If the people who left are not coming back, <a href="../friends-leaving-dubai-starting-again/">when your friends leave Dubai</a> is about starting again.</p>`,
      },
      {
        h2: 'Find out who is staying, before everyone scatters',
        html: `<p>Most people guess who will be around, and guess low. Ask instead, in May or early June, while everyone still answers.</p>
<ul>
<li><strong>Ask in each group you belong to.</strong> “Who is here in July and August?” in the chat of your run group, your class or your team.</li>
<li><strong>Note the dates.</strong> Absences overlap less than you expect: someone gone in July is back in August, when someone else leaves.</li>
<li><strong>Look beyond your close circle.</strong> The colleague or neighbour you only say hello to may be here all summer. The quiet season is a good excuse: “Everyone I know is away, fancy a coffee?”</li>
<li><strong>Start a summer chat.</strong> A small group of those who stay, with one rule: someone posts a plan, whoever is free joins.</li>
</ul>`,
      },
      {
        h2: 'Move plans indoors and to the edges of the day',
        html: `<p>What keeps working:</p>
<ul>
<li><strong>Indoor sport:</strong> a climbing wall, indoor padel or football, a gym class.</li>
<li><strong>Anything around a table:</strong> board games, a quiz, a cooking or pottery class, a long breakfast.</li>
<li><strong>Air-conditioned culture:</strong> a museum, an exhibition, a film followed by a meal, so there is time to talk about it.</li>
<li><strong>Walking indoors:</strong> a lap or two of a large mall with one other person, early, before it gets busy, then a coffee.</li>
<li><strong>Late evenings and early mornings:</strong> after sunset the city comes back to life, and a late dinner or a dessert replaces the afternoon coffee. Groups that stay outdoors usually meet around sunrise; even then it is hot and humid, so keep it short, take water and stop if you feel unwell.</li>
</ul>
<p>Check with each venue or group what continues in summer, because timetables change. Our guide to <a href="../../dubai/make-friends/">making friends in Dubai</a> has a passage on indoor places in summer, and the <a href="../../dubai/group-activities/">15 group activities to meet people</a> give formats, many of which move indoors without trouble.</p>`,
      },
      {
        h2: 'Lower the bar: two people is a plan',
        html: `<p>In winter a plan can wait until enough people confirm. In summer that plan never happens. Change the rule.</p>
<ul>
<li><strong>Go ahead with two.</strong> One person and a fixed time is enough.</li>
<li><strong>Keep one slot every week.</strong> The same evening, the same kind of plan, announced in the summer chat. People drop in when they are in town, and nobody has to organise from scratch.</li>
<li><strong>Invite people home.</strong> A dinner, a film, a board game, each guest bringing a dish. Keep this for people you already know; with someone new, start in a public place.</li>
<li><strong>Be the one who proposes.</strong> The usual organisers are often among those away. The group is waiting for somebody to speak first. <a href="../start-small-group-weekly-walk-book-club/">How to start a small group yourself</a> covers the practical side.</li>
</ul>`,
      },
      {
        h2: 'Meet the others who stayed',
        html: `<p>If nearly all your circle has gone, look for people in the same position. Communities and clubs that run all year keep a core of regulars through the summer, and newcomers arrive in every season: someone who landed in July knows nobody and is glad of an invitation. Ask your gym, your class or your building what continues, and say yes to the smaller sessions.</p>
<p>Apps and online groups are another route, useful when your usual channels have gone silent. IRLY is one of them: an app to meet people who share your interests and do things together in real life, not a dating app. You join communities by interest, which puts you straight into their chat, and any member can create an activity with a date, a time and a neighbourhood, and choose how many people can come. It is free, available on the App Store for iPhone and in the browser; the Android app is coming soon. <a href="../../irly/how-it-works/">How IRLY works</a> describes the steps. Whichever route you take, the test is the same: does it lead to a real plan this week?</p>`,
      },
      {
        h2: 'Keep the thread with those away, and prepare September',
        html: `<p>A photo, a voice note, a “how is the holiday going?” every couple of weeks keeps the thread and makes the return natural. Fix a date for early September before they go: a dinner already in the diary is something to look forward to on both sides. And if you are the one leaving for part of the summer, say when you are back and propose the first plan yourself.</p>
<p>A quiet month is normal; weeks of low mood are something else. If you feel down most days, sleep badly or no longer want to see anyone, talk to a doctor or a mental health professional. <a href="../../dubai/lonely/">Lonely in Dubai: what actually helps</a> goes further, and <a href="../lonely-weekends-dubai/">lonely on weekends in Dubai</a> deals with the empty Saturday, which summer makes more frequent.</p>`,
      },
    ],
    faq: [
      { q: 'Is Dubai empty in summer?', a: 'No. Many residents travel, often for several weeks, but plenty stay for work or by choice. The city is quieter, and most of what happens moves indoors and after sunset.' },
      { q: 'Where can I meet people in Dubai in summer?', a: 'Indoors: sports halls, climbing walls, classes, board game evenings, museums, and groups that run all year. Ask each one whether it continues in summer, since schedules often change.' },
      { q: 'When does social life pick up again in Dubai?', a: 'Usually from September, when schools reopen and travellers come back. Outdoor plans return more gradually, as the heat eases through the autumn.' },
      { q: 'Is summer a bad time to arrive in Dubai and make friends?', a: 'It is slower, not bad. Groups are smaller, so you speak to the same people several times, and you already know a few faces when the others return in September.' },
    ],
    cta: { title: 'Staying in Dubai this summer?', body: 'Join a community around what you like, or create an activity and see who is around.', label: 'Join a community' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Meet new people in Dubai: 15 group activities', path: 'dubai/group-activities/' },
      { label: 'Lonely in Dubai: what actually helps', path: 'dubai/lonely/' },
      { label: 'Lonely on weekends in Dubai', path: 'blog/lonely-weekends-dubai/' },
      { label: 'How to start a small group yourself', path: 'blog/start-small-group-weekly-walk-book-club/' },
      { label: 'Working from home in Dubai and feeling isolated', path: 'blog/working-from-home-dubai-isolated/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-summer-dubai-social-life',
    path: 'fr/blog/ete-dubai-vie-sociale/',
    city: 'Dubaï',
    published: '2026-11-16',
    title: 'Été à Dubaï : garder une vie sociale malgré les départs | IRLY',
    description: 'L’été à Dubaï, beaucoup de résidents partent et l’agenda se vide. Garde une vie sociale : repère qui reste, passe en intérieur, tiens un créneau fixe.',
    h1: 'Été à Dubaï : garder une vie sociale quand beaucoup de gens partent',
    lead: 'Oui, on peut garder une vie sociale pendant l’été à Dubaï, à condition de ne pas attendre que les plans habituels reviennent. De juin à septembre environ, beaucoup de résidents voyagent et la chaleur déplace la vie en intérieur et en soirée : ceux qui restent doivent se trouver. Repère qui est là, passe à des plans adaptés à la saison et garde un créneau fixe par semaine.',
    sections: [
      {
        h2: 'Ce qui change entre juin et septembre',
        html: `<p>Deux choses arrivent en même temps. La chaleur et l’humidité retirent presque tout ce qui était simple en hiver : la balade sur la plage, la terrasse, le pique-nique, le footing à une heure raisonnable. Et une bonne partie de ton cercle s’en va, pour quinze jours ou pour presque toute la saison, surtout les familles une fois l’école finie.</p>
<p>Les groupes de discussion se taisent, les séances régulières s’arrêtent ou se réduisent, et le plan qui réunissait six personnes n’en compte plus que deux. On croit la ville vidée. Elle ne l’est pas : beaucoup de gens restent, pour le travail ou par choix, et regardent le même agenda désert. L’été n’est pas une saison morte, c’est une saison en petit comité, et c’est en petit comité que les connaissances deviennent des amis. Si ceux qui sont partis ne reviennent pas, <a href="../amis-qui-quittent-dubai-recommencer/">quand tes amis quittent Dubaï</a> parle de recommencer.</p>`,
      },
      {
        h2: 'Repère qui reste, avant que tout le monde se disperse',
        html: `<p>On devine qui sera là, et on se trompe presque toujours à la baisse. Pose plutôt la question, dès mai ou début juin, tant que tout le monde répond encore.</p>
<ul>
<li><strong>Demande dans chacun de tes groupes.</strong> « Qui est là en juillet et en août ? » dans la conversation de ton groupe de course, de ton cours ou de ton équipe.</li>
<li><strong>Note les dates.</strong> Les absences se chevauchent moins qu’on ne le croit : celui qui part en juillet revient en août, quand un autre s’en va.</li>
<li><strong>Regarde au-delà de tes proches.</strong> Le collègue ou la voisine que tu te contentes de saluer passe peut-être tout l’été ici. La saison creuse fournit le prétexte : « Tous mes amis sont partis, ça te dit un café ? »</li>
<li><strong>Crée une conversation d’été.</strong> Un petit groupe de ceux qui restent, avec une seule règle : quelqu’un propose un plan, vient qui peut.</li>
</ul>`,
      },
      {
        h2: 'Passe en intérieur, tôt le matin ou tard le soir',
        html: `<p>Ce qui continue de marcher :</p>
<ul>
<li><strong>Le sport en salle :</strong> un mur d’escalade, du padel ou du foot en intérieur, un cours collectif.</li>
<li><strong>Tout ce qui se passe autour d’une table :</strong> jeux de société, quiz, cours de cuisine ou de poterie, long petit-déjeuner.</li>
<li><strong>La culture climatisée :</strong> un musée, une exposition, un film suivi d’un repas, pour avoir le temps d’en parler.</li>
<li><strong>La marche en intérieur :</strong> un ou deux tours d’un grand centre commercial à deux, tôt, avant l’affluence, puis un café.</li>
<li><strong>Le soir tard et le matin tôt :</strong> après le coucher du soleil, la ville se ranime, et un dîner tardif ou un dessert remplace le café de l’après-midi. Les groupes qui restent dehors se retrouvent en général vers le lever du soleil ; même à cette heure-là, il fait chaud et humide : fais court, prends de l’eau et arrête-toi au moindre malaise.</li>
</ul>
<p>Vérifie auprès de chaque lieu ou de chaque groupe ce qui est maintenu l’été : les horaires changent. Notre guide pour <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> consacre un passage aux lieux en intérieur l’été, et les <a href="../../dubai/activites-de-groupe/">15 activités de groupe pour rencontrer du monde</a> donnent des formats dont beaucoup se transposent en intérieur.</p>`,
      },
      {
        h2: 'Place la barre moins haut : à deux, c’est déjà un plan',
        html: `<p>En hiver, un plan peut attendre d’avoir assez de confirmations. En été, ce plan-là n’a jamais lieu. Change de règle.</p>
<ul>
<li><strong>Maintiens le plan à deux.</strong> Une personne et une heure fixée suffisent.</li>
<li><strong>Garde un créneau chaque semaine.</strong> Le même soir, le même genre de plan, annoncé dans la conversation d’été. Chacun passe quand il est en ville, et personne n’a à tout réorganiser.</li>
<li><strong>Invite chez toi.</strong> Un dîner, un film, un jeu de société, chacun apporte un plat. Réserve cela aux personnes que tu connais déjà ; avec quelqu’un de nouveau, commence par un lieu public.</li>
<li><strong>Sois celui ou celle qui propose.</strong> Les organisateurs habituels font souvent partie des absents. Le groupe attend que quelqu’un se lance. <a href="../creer-un-petit-groupe-balade-club-lecture/">Lancer ton propre petit groupe</a> détaille la marche à suivre.</li>
</ul>`,
      },
      {
        h2: 'Rencontre ceux qui sont restés',
        html: `<p>Si presque tout ton cercle est parti, cherche des personnes dans la même situation. Les communautés et les clubs qui tournent toute l’année gardent un noyau d’habitués pendant l’été, et des nouveaux arrivent en toute saison : quelqu’un qui a atterri en juillet ne connaît personne et accueille volontiers une invitation. Demande à ta salle de sport, à ton cours ou dans ta résidence ce qui continue, et dis oui aux séances en effectif réduit.</p>
<p>Les applications et les groupes en ligne sont une autre piste, utile quand tes canaux habituels sont muets. IRLY en fait partie : une application pour rencontrer des personnes qui partagent tes centres d’intérêt et faire des choses ensemble en vrai, pas une application de rencontres amoureuses. Tu rejoins des communautés par centre d’intérêt, ce qui te fait entrer directement dans leur conversation, et chaque membre peut créer une activité avec une date, une heure et un quartier, et choisir combien de personnes peuvent venir. Elle est gratuite, disponible sur l’App Store pour iPhone et dans le navigateur ; l’application Android arrive bientôt. <a href="../../irly/comment-ca-marche/">Comment fonctionne IRLY</a> décrit les étapes. Quelle que soit la piste, un seul critère : débouche-t-elle sur un vrai plan cette semaine ?</p>`,
      },
      {
        h2: 'Garde le contact avec ceux qui sont partis, et prépare septembre',
        html: `<p>Une photo, un message vocal, un « alors, ces vacances ? » toutes les deux semaines suffisent à entretenir le lien et rendent le retour naturel. Fixez une date début septembre avant leur départ : un dîner déjà noté, c’est de quoi se réjouir des deux côtés. Et si c’est toi qui pars une partie de l’été, annonce ta date de retour et propose toi-même le premier plan.</p>
<p>Un mois calme, c’est normal ; des semaines de moral en berne, c’est autre chose. Si tu n’as pas le moral presque tous les jours, si tu dors mal ou si tu n’as plus envie de voir personne, parles-en à un médecin ou à un professionnel de santé mentale. <a href="../../dubai/solitude/">Se sentir seul à Dubaï : ce qui aide vraiment</a> va plus loin, et <a href="../week-end-seul-dubai/">seul le week-end à Dubaï</a> traite du samedi vide, plus fréquent en été.</p>`,
      },
    ],
    faq: [
      { q: 'Dubaï est-elle vide en été ?', a: 'Non. Beaucoup de résidents voyagent, souvent plusieurs semaines, mais beaucoup restent aussi, pour le travail ou par choix. La ville est plus calme, et l’essentiel se passe en intérieur et après le coucher du soleil.' },
      { q: 'Où rencontrer du monde à Dubaï en été ?', a: 'En intérieur : salles de sport, murs d’escalade, cours, soirées jeux de société, musées, et groupes actifs toute l’année. Demande à chacun s’il continue l’été, car les horaires changent souvent.' },
      { q: 'Quand la vie sociale reprend-elle à Dubaï ?', a: 'En général à partir de septembre, avec la rentrée scolaire et le retour des voyageurs. Les plans en plein air reviennent plus progressivement, à mesure que la chaleur retombe à l’automne.' },
      { q: 'L’été est-il un mauvais moment pour arriver à Dubaï et se faire des amis ?', a: 'C’est plus lent, pas mauvais. Les groupes sont plus petits, tu parles donc plusieurs fois aux mêmes personnes, et tu connais déjà quelques visages quand les autres reviennent en septembre.' },
    ],
    cta: { title: 'Tu restes à Dubaï cet été ?', body: 'Rejoins une communauté autour de ce que tu aimes, ou crée une activité et vois qui est là.', label: 'Rejoindre une communauté' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Seul le week-end à Dubaï', path: 'fr/blog/week-end-seul-dubai/' },
      { label: 'Lancer ton propre petit groupe', path: 'fr/blog/creer-un-petit-groupe-balade-club-lecture/' },
      { label: 'Télétravail à Dubaï : quand on se sent isolé', path: 'fr/blog/teletravail-dubai-isolement/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-friends-leave-dubai',
    path: 'blog/friends-leaving-dubai-starting-again/',
    city: 'Dubai',
    published: '2026-11-23',
    title: 'Friends Leaving Dubai: How to Start Again | IRLY',
    description: 'When close friends leave Dubai, the loss is real and the circle has to be rebuilt. How to say goodbye well, keep the friendship, and start again here.',
    h1: 'When your friends in Dubai leave: how to start again',
    lead: 'When a close friend leaves Dubai, you lose the person and the habits you had together, and it is normal to feel it for weeks. Starting again does not mean replacing them. It means keeping that friendship at a distance, and rebuilding regular contact here with a few people, some of whom you already know.',
    sections: [
      {
        h2: 'Why it hits harder here',
        html: `<p>In a city where most people have come from somewhere else, friends do the work that family and old schoolmates do at home. They are your emergency contact, your weekend, the people who know how your week went. Many residents are here for a job or a few years, so departures are part of life in Dubai, and they often come in clusters: around <a href="../summer-dubai-social-life/">the start of summer</a>, when school ends, or when one company moves several people at once.</p>
<p>Knowing that does not make it lighter. What goes with a close friend is not only the person: it is the Saturday breakfast, the lift to padel, the group that only worked because they organised it. Give it its name. This is a loss, and feeling flat or even a little resentful for a while is an ordinary reaction, not a sign that you are bad at friendship.</p>`,
      },
      {
        h2: 'Before they go: use the last weeks well',
        html: `<p>The final month fills up with packing and paperwork, and goodbyes get squeezed into one crowded dinner. A few things are worth doing on purpose.</p>
<ul>
<li><strong>See them one to one.</strong> A farewell party is for the group. An unhurried breakfast is where you say what the friendship meant.</li>
<li><strong>Ask to be introduced.</strong> “Who should I keep seeing when you are gone?” Your friend knows people you have met only in passing. One introduction made while they are still here is worth ten made by message later.</li>
<li><strong>Take over one thing they ran.</strong> The monthly dinner, the Saturday walk, the chat. If nobody picks it up, the whole group dissolves with them.</li>
<li><strong>Fix the first call before they leave.</strong> A date in both diaries, two or three weeks after the move, when the excitement has dropped on their side too.</li>
</ul>`,
      },
      {
        h2: 'Keep the friendship, in a new shape',
        html: `<p>Long-distance friendships rarely end with an argument. They fade because nobody decided how they would continue. Decide.</p>
<ul>
<li><strong>Choose a rhythm you can keep.</strong> A call every other Sunday holds better than daily messages that thin out after a month.</li>
<li><strong>Send small things.</strong> A photo of the café you both liked, a voice note on the way home. Ordinary news keeps you in each other’s week.</li>
<li><strong>Sort out the time difference once.</strong> Find the hour that works for both and stick to it.</li>
<li><strong>Plan a visit, even a distant one.</strong> A date to look forward to changes how the gap feels.</li>
</ul>
<p>Accept that it will be a different friendship: fewer shared afternoons, more catching up. That is still worth a great deal, and it leaves room for the people around you now.</p>`,
      },
      {
        h2: 'Look at who is still here',
        html: `<p>After a departure it is easy to believe you are back to zero. You almost never are. Take ten minutes and write three lists.</p>
<ul>
<li><strong>People you like and see rarely.</strong> The colleague from a previous job, the neighbour, the friend of your friend who was always good company.</li>
<li><strong>People you see often and barely know.</strong> The regulars of your class, your run group, your building’s gym.</li>
<li><strong>Groups you drifted away from</strong> because your friend’s plans filled your weekends.</li>
</ul>
<p>Then send two messages this week, with a precise proposal: a day, a place, an activity. “Coffee on Saturday morning near the Marina?” is easier to accept than “we should catch up”. For the second list, <a href="../gym-class-acquaintance-to-friend/">turning a gym or class acquaintance into a friend</a> gives the steps.</p>`,
      },
      {
        h2: 'Rebuild with repetition, not with one big effort',
        html: `<p>The friend who left became close because you saw each other again and again. The same thing will make the next friendships, and it takes time: see <a href="../how-often-see-someone-become-friend/">how often you need to see someone before they become a friend</a>. Two habits help more than a burst of social evenings.</p>
<ul>
<li><strong>One fixed slot a week.</strong> The same class, the same group, the same evening. You become a familiar face without having to be brilliant each time.</li>
<li><strong>One invitation of your own a fortnight.</strong> Small and simple, two or three people.</li>
</ul>
<p>Our guide to <a href="../../dubai/make-friends/">making friends in Dubai</a> goes through where to find those regular groups, and <a href="../../dubai/expat-communities/">joining an expat community</a> covers the national and language groups that take in newcomers and long-timers alike. Apps are one more route. IRLY is one of them: an app to meet people who share your interests and do things together in real life, not a dating app. You join communities by interest, and any member can create an activity with a date, a time and a neighbourhood. It is free, on the App Store for iPhone and in the browser; the Android app is coming soon.</p>`,
      },
      {
        h2: 'When it keeps happening',
        html: `<p>After the second or third goodbye, some people stop investing: why get close to someone who will leave in two years? It is an understandable defence, and it costs more than it saves, because the years in between are then spent alone. Two things make the cycle easier to live with. Spread your friendships over several circles, so that one departure does not empty your week. And include people who have settled for the long term alongside those passing through.</p>
<p>If the sadness does not ease after several weeks, if you sleep badly or have lost interest in most things, talk to a doctor or a mental health professional: a string of goodbyes can weigh more than it seems. <a href="../../dubai/lonely/">Lonely in Dubai: what actually helps</a> goes further on the days when the city feels empty.</p>`,
      },
    ],
    faq: [
      { q: 'Is it normal to grieve when a friend moves away?', a: 'Yes. You lose daily contact and shared routines, and it can feel like a small bereavement for a few weeks. It usually eases as new routines take shape.' },
      { q: 'Should I leave Dubai too now my friends have gone?', a: 'Not on the strength of one hard month. Rebuild a routine first; decide once the sadness has eased.' },
      { q: 'Should I avoid making friends with people who might leave?', a: 'No. Nobody knows how long they will stay, and good years of friendship are worth having. Spreading your friendships over several circles softens each departure.' },
      { q: 'How long does it take to rebuild a circle after friends leave?', a: 'It varies with how often you see people. With one regular activity a week and an invitation now and then, familiar faces appear within a few weeks; close friendships take months.' },
    ],
    cta: { title: 'Rebuilding your circle in Dubai?', body: 'Join a community around what you like, or create an activity and invite two or three people.', label: 'Join a community' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Lonely in Dubai: what actually helps', path: 'dubai/lonely/' },
      { label: 'How to join an expat community in Dubai', path: 'dubai/expat-communities/' },
      { label: 'How often do you need to see someone to become friends?', path: 'blog/how-often-see-someone-become-friend/' },
      { label: 'Gym or class: from acquaintance to friend', path: 'blog/gym-class-acquaintance-to-friend/' },
      { label: 'Summer in Dubai: keeping a social life', path: 'blog/summer-dubai-social-life/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-friends-leave-dubai',
    path: 'fr/blog/amis-qui-quittent-dubai-recommencer/',
    city: 'Dubaï',
    published: '2026-11-23',
    title: 'Amis qui quittent Dubaï : comment recommencer | IRLY',
    description: 'Quand des amis proches quittent Dubaï, la perte est réelle et le cercle est à reconstruire. Bien se dire au revoir, garder le lien, repartir ici.',
    h1: 'Quand tes amis quittent Dubaï : comment recommencer',
    lead: 'Quand un ami proche quitte Dubaï, tu perds la personne et les habitudes que vous aviez ensemble, et il est normal de le sentir pendant des semaines. Recommencer ne veut pas dire le remplacer. C’est garder cette amitié à distance, et retrouver ici un contact régulier avec quelques personnes, dont certaines que tu connais déjà.',
    sections: [
      {
        h2: 'Pourquoi ça pèse plus lourd ici',
        html: `<p>Dans une ville où presque tout le monde vient d’ailleurs, les amis font le travail que font ailleurs la famille et les amis d’enfance. Ce sont eux ton contact en cas d’urgence, ton week-end, ceux qui savent comment s’est passée ta semaine. Beaucoup de résidents sont là pour un poste ou pour quelques années : les départs font partie de la vie à Dubaï, et ils arrivent souvent groupés, au <a href="../ete-dubai-vie-sociale/">début de l’été</a>, quand l’école finit, ou quand une entreprise mute plusieurs personnes d’un coup.</p>
<p>Le savoir n’allège rien. Ce qui part avec un ami proche, ce n’est pas seulement la personne : c’est le petit-déjeuner du samedi, le trajet partagé jusqu’au padel, le groupe qui ne tenait que parce qu’il l’organisait. C’est une perte, et te sentir à plat, voire un peu amer, pendant un temps est une réaction ordinaire. Ce n’est pas le signe que tu ne sais pas garder tes amis.</p>`,
      },
      {
        h2: 'Avant le départ : bien utiliser les dernières semaines',
        html: `<p>Le dernier mois se remplit de cartons et de démarches, et les au revoir se réduisent à un seul grand dîner.</p>
<ul>
<li><strong>Vois ton ami en tête à tête.</strong> La soirée de départ est pour le groupe. C’est autour d’un petit-déjeuner sans se presser qu’on se dit ce que l’amitié a compté.</li>
<li><strong>Demande à être présenté.</strong> « Qui est-ce que je devrais continuer à voir quand tu seras parti ? » Ton ami connaît des gens que tu n’as fait que croiser. Une présentation faite tant qu’il est là en vaut dix envoyées plus tard par message.</li>
<li><strong>Reprends une chose qu’il organisait.</strong> Le dîner du mois, la marche du samedi, la conversation de groupe. Si personne ne la reprend, tout le groupe se défait avec lui.</li>
<li><strong>Fixe le premier appel avant le départ.</strong> Une date dans les deux agendas, deux ou trois semaines après le déménagement, quand l’excitation est retombée de son côté aussi.</li>
</ul>`,
      },
      {
        h2: 'Garder l’amitié, sous une autre forme',
        html: `<p>Les amitiés à distance finissent rarement sur une dispute. Elles s’effacent parce que personne n’a décidé comment elles allaient continuer. Décidez-le ensemble.</p>
<ul>
<li><strong>Choisissez un rythme tenable.</strong> Un appel un dimanche sur deux tient mieux que des messages quotidiens qui s’espacent au bout d’un mois.</li>
<li><strong>Envoyez de petites choses.</strong> Une photo du café que vous aimiez, un message vocal en rentrant. Les nouvelles ordinaires vous gardent présents dans le quotidien l’un de l’autre.</li>
<li><strong>Réglez le décalage horaire une fois pour toutes.</strong> Trouvez l’heure qui convient aux deux et gardez-la.</li>
<li><strong>Prévoyez une visite, même lointaine.</strong> Une date à attendre change la façon de vivre la distance.</li>
</ul>
<p>Accepte que ce sera une autre amitié : moins d’après-midi partagés, plus de nouvelles échangées. Elle garde sa valeur et laisse de la place à ceux qui t’entourent.</p>`,
      },
      {
        h2: 'Regarde qui est encore là',
        html: `<p>Après un départ, on croit facilement repartir de zéro. Ce n’est presque jamais vrai. Écris trois listes.</p>
<ul>
<li><strong>Les gens que tu apprécies et que tu vois peu.</strong> Le collègue d’un ancien poste, la voisine, l’ami de ton ami qui était toujours de bonne compagnie.</li>
<li><strong>Les gens que tu vois souvent et que tu connais à peine.</strong> Les habitués de ton cours, de ton groupe de course, de la salle de ton immeuble.</li>
<li><strong>Les groupes dont tu t’es éloigné</strong> parce que les plans de ton ami remplissaient tes week-ends.</li>
</ul>
<p>Puis envoie deux messages cette semaine, avec une proposition précise : un jour, un lieu, une activité. « Un café samedi matin du côté de la Marina ? » s’accepte plus facilement que « il faut qu’on se voie ». Pour la deuxième liste, <a href="../connaissance-sport-cours-devenir-ami/">faire d’une connaissance de salle ou de cours un ami</a> donne la marche à suivre.</p>`,
      },
      {
        h2: 'Reconstruire par la répétition, pas par un grand effort',
        html: `<p>L’ami qui est parti est devenu proche parce que vous vous êtes revus, encore et encore. C’est la même chose qui fera les prochaines amitiés, et cela prend du temps : lis <a href="../combien-de-fois-se-voir-pour-devenir-amis/">combien de fois il faut se voir avant de devenir amis</a>. Deux habitudes aident plus qu’une rafale de soirées.</p>
<ul>
<li><strong>Un créneau fixe par semaine.</strong> Le même cours, le même groupe, le même soir. Tu deviens un visage familier sans avoir à briller à chaque fois.</li>
<li><strong>Une invitation de ta part tous les quinze jours.</strong> Petite et simple, à deux ou trois.</li>
</ul>
<p>Notre guide pour <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> détaille où trouver ces groupes réguliers, et <a href="../../dubai/communautes-expatries/">rejoindre une communauté d’expatriés</a> présente les groupes par pays ou par langue, qui accueillent nouveaux comme anciens. Autre voie, les applications, dont IRLY : une application pour rencontrer des personnes qui partagent tes centres d’intérêt et faire des choses ensemble dans la vraie vie, pas une application de rencontres amoureuses. Tu rejoins des communautés par centre d’intérêt, et chaque membre peut créer une activité avec une date, une heure et un quartier. Elle est gratuite, disponible sur l’App Store pour iPhone et dans le navigateur ; l’application Android arrive bientôt.</p>`,
      },
      {
        h2: 'Quand ça se répète',
        html: `<p>Au deuxième ou troisième au revoir, certains cessent de s’investir : à quoi bon se rapprocher de quelqu’un qui partira dans deux ans ? C’est une défense compréhensible, et elle coûte plus qu’elle ne protège, parce que les années entre deux départs se passent alors seul. Répartis tes amitiés sur plusieurs cercles, pour qu’un départ ne vide pas ta semaine. Et compte parmi tes proches des personnes installées pour longtemps, à côté de celles qui sont de passage.</p>
<p>Si la tristesse ne s’allège pas au bout de plusieurs semaines, si tu dors mal ou n’as plus goût à grand-chose, parles-en à un médecin ou à un professionnel de santé mentale. <a href="../../dubai/solitude/">Se sentir seul à Dubaï : ce qui aide vraiment</a> va plus loin sur les jours où la ville paraît vide.</p>`,
      },
    ],
    faq: [
      { q: 'Est-ce normal d’avoir du chagrin quand un ami déménage ?', a: 'Oui. Tu perds un contact quotidien et des habitudes partagées, et cela peut ressembler à un petit deuil pendant quelques semaines. Le plus souvent, cela s’apaise quand de nouvelles habitudes s’installent.' },
      { q: 'Dois-je partir aussi, maintenant que mes amis sont partis ?', a: 'Pas sur un mois difficile. Reconstruis d’abord une routine ; décide quand la tristesse sera retombée.' },
      { q: 'Faut-il éviter de se lier avec des gens qui risquent de partir ?', a: 'Non. Personne ne sait combien de temps il restera, et de bonnes années d’amitié valent d’être vécues. Répartir ses amitiés sur plusieurs cercles adoucit chaque départ.' },
      { q: 'Combien de temps faut-il pour reconstruire un cercle après des départs ?', a: 'Cela dépend de la fréquence à laquelle tu vois les gens. Avec une activité régulière par semaine et une invitation de temps en temps, des visages familiers apparaissent en quelques semaines ; les amitiés proches demandent des mois.' },
    ],
    cta: { title: 'Tu reconstruis ton cercle à Dubaï ?', body: 'Rejoins une communauté autour de ce que tu aimes, ou crée une activité et invite deux ou trois personnes.', label: 'Rejoindre une communauté' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Rejoindre une communauté d’expatriés à Dubaï', path: 'fr/dubai/communautes-expatries/' },
      { label: 'Combien de fois se voir avant de devenir amis ?', path: 'fr/blog/combien-de-fois-se-voir-pour-devenir-amis/' },
      { label: 'Salle de sport ou cours : d’une connaissance à un ami', path: 'fr/blog/connaissance-sport-cours-devenir-ami/' },
      { label: 'Été à Dubaï : garder une vie sociale', path: 'fr/blog/ete-dubai-vie-sociale/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-single-dubai-friends-not-dates',
    path: 'blog/single-in-dubai-friends-not-dates/',
    city: 'Dubai',
    published: '2026-11-25',
    title: 'Single in Dubai: Make Friends, Not Dates | IRLY',
    description: 'Single in Dubai and looking for friends, not dates? Where friendship starts more easily, how to say what you want, and what to do when signals get mixed.',
    h1: 'Single in Dubai and looking for friends, not dates',
    lead: 'You can build a full circle of friends in Dubai while single, without it turning into dating: choose settings built around an activity rather than around meeting someone, say plainly what you are looking for, and prefer groups to one-to-one plans at the start. Most of the confusion comes from the setting, not from you.',
    sections: [
      {
        h2: 'Why it gets confusing when you are single',
        html: `<p>When you arrive alone, the easiest tools to reach for are the ones designed for meeting one person at a time, and many of those are built for dating. So a simple “fancy a coffee?” can be read two ways.</p>
<p>There is also what other people assume. Friends in couples introduce you to their one single friend. Colleagues ask whether you are “seeing anyone” before they ask what you like doing. None of that means something is wrong with wanting friends first, or friends only. It helps to be a little clearer than someone who arrives with a partner.</p>`,
      },
      {
        h2: 'Choose settings where the activity is the point',
        html: `<p>Where you meet people decides most of how the meeting is read. A plan with a purpose of its own leaves little room for doubt.</p>
<ul>
<li><strong>Regular groups:</strong> a run club, a padel session, a book club, a language exchange, a volunteering shift. People come back for the activity, and friendship grows on the side.</li>
<li><strong>Classes with the same faces each week:</strong> climbing, pottery, a dance style you do not need a partner for.</li>
<li><strong>Daytime and weekend mornings.</strong> A Saturday hike or a breakfast reads differently from a late drink.</li>
<li><strong>Mixed groups and single-gender groups, both.</strong> If you prefer to start in a women-only circle, our guide to <a href="../../dubai/make-female-friends/">finding female friends in Dubai</a> covers them.</li>
</ul>
<p>The <a href="../../dubai/group-activities/">15 group activities to meet people in Dubai</a> give concrete formats, and <a href="../../dubai/going-out-alone/">going out alone in Dubai</a> helps if walking in by yourself is the hard part.</p>`,
      },
      {
        h2: 'Say what you are looking for, early and lightly',
        html: `<p>You do not owe anyone an announcement, but one easy sentence saves weeks of guessing. It works best said in passing, before there is anything to correct.</p>
<ul>
<li>“I moved here in spring and I am mostly trying to build a group of friends.”</li>
<li>“I am not dating at the moment, I just want people to do things with at the weekend.”</li>
<li>In an app profile: “Here for friends and plans, not dates.”</li>
</ul>
<p>Then let your invitations match your words: propose group plans, bring another friend along, suggest the morning rather than the evening. People believe the pattern more than the sentence.</p>`,
      },
      {
        h2: 'When the signals get mixed',
        html: `<p>It will happen at some point: someone you thought of as a friend hopes for more, or you are unsure how an invitation was meant. Being clear helps; it never makes you responsible for someone else’s interest or behaviour.</p>
<ul>
<li><strong>If you are unsure, ask about the plan, not the feelings.</strong> “Is it a group thing?” tells you most of what you need.</li>
<li><strong>If someone is interested and you are not,</strong> say so kindly and soon: “I like spending time with you, as a friend. I wanted to be clear.” A short, warm sentence is easier on both of you than slowly disappearing.</li>
<li><strong>Give it room afterwards.</strong> Some friendships continue after that sentence, some pause. Seeing each other in a group for a while helps.</li>
<li><strong>If someone does not accept a clear no,</strong> you do not have to keep explaining. Step back, tell a friend, and use the block or report tools of whatever app or group you met through. If it continues or you feel unsafe, contact the police.</li>
</ul>
<p>With anyone new, whatever the intention, meet in a public place the first times and let someone know where you are.</p>`,
      },
      {
        h2: 'Apps: read what each one is for',
        html: `<p>Apps differ in purpose, and using a dating app to look for friends is the surest way to mixed signals. Check what an app says about itself before you set up a profile. Some are built for dates, some have a separate friends mode, some are built around groups and activities. Our comparison of <a href="../../dubai/app-to-make-friends/">apps to make friends in Dubai</a> goes through the main kinds.</p>
<p>IRLY is in the last group: an app to meet people who share your interests and do things together in real life, and not a dating app. You join communities by interest and take part in activities that members create, with a date, a time and a neighbourhood. It is free, on the App Store for iPhone and in the browser; the Android app is coming soon.</p>`,
      },
      {
        h2: 'A circle that does not depend on your relationship status',
        html: `<p>Friendships made around a shared activity tend to hold when life changes: when you start seeing someone, when you stop, when a friend does. That is the circle worth building while single, and it is built the usual way, by seeing the same people often enough. <a href="../how-often-see-someone-become-friend/">How often you need to see someone before they become a friend</a> gives an idea of the time it takes, and <a href="../../dubai/make-friends/">how to make friends in Dubai</a> is the full guide.</p>
<p>If you are single because something just ended and the days feel heavy, <a href="../lonely-after-breakup-new-city/">lonely after a breakup in a new city</a> is written for that. And if low mood lasts for weeks, talk to a doctor or a mental health professional.</p>`,
      },
    ],
    faq: [
      { q: 'Is it normal to want only friends and not date?', a: 'Yes. Many people, newly arrived or not, want a social circle first, or only. It needs no justification; saying it once, simply, is enough.' },
      { q: 'Do I have to say that I am single?', a: 'No. Your relationship status is yours to share or not. Saying what you are looking for, friends and plans, is enough.' },
      { q: 'Can men and women be just friends in Dubai?', a: 'Yes, plenty are. It is easiest inside a group built around an activity, where everyone sees each other regularly and nothing has to be guessed.' },
      { q: 'What if a friendship turns into more?', a: 'It happens, and it is fine when both of you want it. Say so openly rather than guessing. If only one of you does, a clear and kind conversation protects the friendship best.' },
    ],
    cta: { title: 'Here for friends and plans?', body: 'Join a community around what you like and meet people through activities, in real life.', label: 'Join a community' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Apps to make friends in Dubai', path: 'dubai/app-to-make-friends/' },
      { label: 'Going out alone in Dubai', path: 'dubai/going-out-alone/' },
      { label: 'Meet new people in Dubai: 15 group activities', path: 'dubai/group-activities/' },
      { label: 'How to find female friends in Dubai', path: 'dubai/make-female-friends/' },
      { label: 'Lonely after a breakup in a new city', path: 'blog/lonely-after-breakup-new-city/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-single-dubai-friends-not-dates',
    path: 'fr/blog/celibataire-dubai-amis-pas-rencontres/',
    city: 'Dubaï',
    published: '2026-11-25',
    title: 'Célibataire à Dubaï : se faire des amis, rien de plus | IRLY',
    description: 'Célibataire à Dubaï et envie d’amis, pas d’une relation ? Où l’amitié démarre plus facilement, comment le dire, que faire si les signaux se brouillent.',
    h1: 'Célibataire à Dubaï : tu cherches des amis, pas une relation amoureuse',
    lead: 'On peut se construire un vrai cercle d’amis à Dubaï en étant célibataire, sans que cela tourne à la rencontre amoureuse : choisis des cadres construits autour d’une activité plutôt qu’autour de la rencontre, dis simplement ce que tu cherches, et préfère les groupes aux tête-à-tête au début. La confusion vient surtout du cadre, pas de toi.',
    sections: [
      {
        h2: 'Pourquoi c’est flou quand on est célibataire',
        html: `<p>Quand on arrive seul, les outils les plus simples à saisir sont ceux qui font rencontrer une personne à la fois, et beaucoup sont conçus pour les rencontres amoureuses. Résultat : un simple « on prend un café ? » peut se lire de deux façons.</p>
<p>Il y a aussi ce que les autres supposent. Les amis en couple te présentent leur seul ami célibataire. Les collègues demandent si tu « vois quelqu’un » avant de demander ce que tu aimes faire. Rien de tout cela ne veut dire qu’il y a un problème à vouloir des amis d’abord, ou seulement des amis. Mieux vaut être un peu plus clair que quelqu’un qui arrive en couple.</p>`,
      },
      {
        h2: 'Choisis des cadres où l’activité est le but',
        html: `<p>L’endroit où tu rencontres les gens décide en grande partie de la façon dont la rencontre est lue. Un plan qui a son propre but laisse peu de place au doute.</p>
<ul>
<li><strong>Les groupes réguliers :</strong> un club de course, une partie de padel, un club de lecture, un échange linguistique, un créneau de bénévolat. On y revient pour l’activité, et l’amitié pousse à côté.</li>
<li><strong>Les cours où l’on retrouve les mêmes visages chaque semaine :</strong> escalade, poterie, une danse qui se pratique sans partenaire.</li>
<li><strong>La journée et les matins de week-end.</strong> Une randonnée le samedi ou un petit-déjeuner ne se lit pas comme un verre tard le soir.</li>
<li><strong>Les groupes mixtes comme les groupes entre femmes ou entre hommes.</strong> Si tu préfères commencer par un cercle entre femmes, notre guide pour <a href="../../dubai/trouver-des-copines/">trouver des copines à Dubaï</a> les présente.</li>
</ul>
<p>Les <a href="../../dubai/activites-de-groupe/">15 activités de groupe pour rencontrer du monde à Dubaï</a> donnent des formats concrets, et <a href="../../dubai/sortir-seul/">sortir seul à Dubaï</a> aide si c’est d’entrer seul qui te retient.</p>`,
      },
      {
        h2: 'Dis ce que tu cherches, tôt et légèrement',
        html: `<p>Tu ne dois d’annonce à personne, mais une phrase simple épargne des semaines de suppositions. Elle passe mieux dite en passant, avant qu’il y ait quoi que ce soit à rectifier.</p>
<ul>
<li>« Je suis arrivé au printemps et je cherche surtout à me faire un groupe d’amis. »</li>
<li>« Je ne cherche pas de relation en ce moment, juste des gens avec qui faire des choses le week-end. »</li>
<li>Dans un profil d’application : « Ici pour des amis et des plans, pas pour des rencontres amoureuses. »</li>
</ul>
<p>Puis fais correspondre tes invitations à tes mots : propose des plans à plusieurs, viens avec un autre ami, suggère le matin plutôt que le soir.</p>`,
      },
      {
        h2: 'Quand les signaux se brouillent',
        html: `<p>Cela arrivera un jour : quelqu’un que tu voyais comme un ami espère davantage, ou tu ne sais pas ce qu’une invitation voulait dire. Être clair aide ; cela ne te rend jamais responsable de l’intérêt ou du comportement de l’autre.</p>
<ul>
<li><strong>Si tu doutes, interroge le plan, pas les sentiments.</strong> « C’est à plusieurs ? » te dit presque tout ce qu’il faut savoir.</li>
<li><strong>Si quelqu’un s’intéresse à toi et que ce n’est pas réciproque,</strong> dis-le avec gentillesse et sans attendre : « J’aime passer du temps avec toi, en toute amitié. Je préférais être clair. » Une phrase courte et chaleureuse est plus douce pour vous deux qu’une disparition progressive.</li>
<li><strong>Laisse de l’air ensuite.</strong> Certaines amitiés continuent après cette phrase, d’autres font une pause. Se voir en groupe pendant un temps aide.</li>
<li><strong>Si quelqu’un n’accepte pas un non clair,</strong> tu n’as pas à te justifier encore. Prends tes distances, parles-en à un ami, et utilise les fonctions de blocage ou de signalement de l’application ou du groupe où vous vous êtes connus. Si cela continue ou si tu ne te sens pas en sécurité, contacte la police.</li>
</ul>
<p>Avec toute personne nouvelle, quelle que soit l’intention, donnez-vous rendez-vous dans un lieu public les premières fois et dis à quelqu’un où tu es.</p>`,
      },
      {
        h2: 'Applications : lis à quoi chacune sert',
        html: `<p>Les applications n’ont pas toutes le même but, et chercher des amis sur une application de rencontres amoureuses est le plus sûr moyen de brouiller les signaux. Regarde ce qu’une application dit d’elle-même avant de créer un profil. Certaines sont faites pour les rencontres amoureuses, d’autres ont un mode « amis » séparé, d’autres sont construites autour de groupes et d’activités. Notre comparatif des <a href="../../dubai/application-pour-se-faire-des-amis/">applications pour se faire des amis à Dubaï</a> passe en revue les grandes familles.</p>
<p>IRLY fait partie des dernières : une application pour rencontrer des personnes qui partagent tes centres d’intérêt et faire des choses ensemble dans la vraie vie, pas une application de rencontres amoureuses. Tu rejoins des communautés par centre d’intérêt et tu participes à des activités créées par les membres, avec une date, une heure et un quartier. Elle est gratuite, disponible sur l’App Store pour iPhone et dans le navigateur ; l’application Android arrive bientôt.</p>`,
      },
      {
        h2: 'Un cercle qui ne dépend pas de ta situation amoureuse',
        html: `<p>Les amitiés nées autour d’une activité tiennent en général quand la vie change : quand tu rencontres quelqu’un, quand ça s’arrête, quand c’est un ami qui se met en couple. C’est ce cercle-là qu’il vaut la peine de construire en étant célibataire, et il se construit comme les autres, en voyant les mêmes personnes assez souvent. <a href="../combien-de-fois-se-voir-pour-devenir-amis/">Combien de fois il faut se voir avant de devenir amis</a> donne une idée du temps nécessaire, et <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> est le guide complet.</p>
<p>Si tu es célibataire parce que quelque chose vient de se terminer et que les journées pèsent, <a href="../seul-apres-rupture-nouvelle-ville/">seul après une rupture loin de chez toi</a> est écrit pour ça. Et si le moral reste bas pendant des semaines, parles-en à un médecin ou à un professionnel de santé mentale.</p>`,
      },
    ],
    faq: [
      { q: 'Est-ce normal de ne vouloir que des amis, sans chercher de relation ?', a: 'Oui. Beaucoup de gens, nouveaux arrivants ou non, veulent d’abord un cercle d’amis, ou seulement cela. Il n’y a rien à justifier ; le dire une fois, simplement, suffit.' },
      { q: 'Dois-je dire que je suis célibataire ?', a: 'Non. Ta situation amoureuse t’appartient, à toi de la partager ou non. Dire ce que tu cherches, des amis et des plans, suffit.' },
      { q: 'Un homme et une femme peuvent-ils être simplement amis à Dubaï ?', a: 'Oui, c’est le cas de beaucoup de gens. C’est plus simple au sein d’un groupe construit autour d’une activité, où tout le monde se voit régulièrement et où il n’y a rien à deviner.' },
      { q: 'Et si une amitié devient autre chose ?', a: 'Cela arrive, et c’est très bien quand vous le voulez tous les deux. Dites-le ouvertement plutôt que de deviner. Si un seul de vous le souhaite, une conversation claire et bienveillante est ce qui protège le mieux l’amitié.' },
    ],
    cta: { title: 'Ici pour des amis et des plans ?', body: 'Rejoins une communauté autour de ce que tu aimes et rencontre du monde par les activités, en vrai.', label: 'Rejoindre une communauté' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Applications pour se faire des amis à Dubaï', path: 'fr/dubai/application-pour-se-faire-des-amis/' },
      { label: 'Sortir seul à Dubaï', path: 'fr/dubai/sortir-seul/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Trouver des copines à Dubaï', path: 'fr/dubai/trouver-des-copines/' },
      { label: 'Seul après une rupture loin de chez toi', path: 'fr/blog/seul-apres-rupture-nouvelle-ville/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-social-anxiety-new-city',
    path: 'blog/social-anxiety-new-city-small-steps/',
    city: 'Dubai',
    published: '2026-11-27',
    title: 'Social Anxiety in a New City: Small Steps That Help | IRLY',
    description: 'Social anxiety in a new city: make each step smaller, from a short visit with a planned exit to one group you return to, and know when to ask for help.',
    h1: 'Social anxiety in a new city: small steps that help',
    lead: 'With social anxiety, a new city can get easier when you make each step smaller rather than trying to be braver: go for a short time with a planned exit, choose settings where there is something to do besides talk, and return to the same place until it is familiar. If the fear keeps you from daily life, talk to a doctor or a mental health professional first.',
    sections: [
      {
        h2: 'Nervous or socially anxious: what a new city changes',
        html: `<p>Feeling nervous before walking into a room of strangers is ordinary, all the more so when you have just arrived. Social anxiety is something more persistent: a fear of being judged or of embarrassing yourself, strong enough that you avoid things you would like to do. This page does not diagnose anything; its steps suit both.</p>
<p>A move makes it louder for simple reasons. Nothing is familiar yet, so every outing is a first time, and there is nobody to go with. Staying in brings relief on the day, and tends to make the next attempt feel bigger. So the aim below is never a big evening, only a small step you can repeat.</p>`,
      },
      {
        h2: 'Make the step smaller, not braver',
        html: `<p>You need a version of the outing that you can actually do this week.</p>
<ul>
<li><strong>Decide your exit before you go.</strong> “I will stay half an hour” is a complete plan.</li>
<li><strong>Choose a setting with a task.</strong> A class, a walk, a board game table or a volunteering shift gives your hands and eyes something to do, and gives conversation a subject.</li>
<li><strong>Arrive early.</strong> A room with four people in it is easier to enter than a full one, and the organiser has time to say hello.</li>
<li><strong>Prepare one question.</strong> “What made you pick this class?” is enough. See <a href="../what-to-say-start-conversation-activity/">what to say to start a conversation at an activity</a> for more.</li>
</ul>
<p>The <a href="../../dubai/group-activities/">15 group activities to meet people in Dubai</a> include formats with a clear start, a clear end and something to do.</p>`,
      },
      {
        h2: 'A ladder for the first weeks',
        html: `<p>Line the steps up from easiest to hardest and take them in order, at your own pace. An example:</p>
<ol>
<li>Go to the same café or gym at the same hour several times, and greet the person at the counter.</li>
<li>Join a class where nobody has to talk: yoga, a guided run, a workshop.</li>
<li>Return to that class and say one sentence to one person.</li>
<li>Join a small group activity that has an end time.</li>
<li>Stay ten minutes after it ends, or suggest a coffee to one person you have already seen twice.</li>
</ol>
<p>Move up when a step has become a little boring, not when you feel ready; feeling ready often comes after, not before. If a step is too much, cut it in half rather than dropping the ladder. <a href="../../dubai/going-out-alone/">Going out alone in Dubai</a> lists places where being by yourself is unremarkable, which suits the first steps.</p>`,
      },
      {
        h2: 'Before, during and after',
        html: `<p><strong>Before.</strong> Remove the practical unknowns: how you get there, where you park or which exit you take, what you do in the first two minutes (find the organiser, get a coffee, sit down). A drink to get through the door is a tempting shortcut that tends to cost more later; if you notice that pull, choose daytime plans.</p>
<p><strong>During.</strong> Anxiety tends to turn attention inward, onto how you sound and look. Turn it outward on purpose: what is this person saying, what is on the table, what is the instructor showing. If it rises, slow your breathing or step outside for a few minutes. Coming back in afterwards is allowed, and so is going home.</p>
<p><strong>After.</strong> The urge is to replay every sentence. Instead, write down one thing that went fine, however small, and when you will go next.</p>`,
      },
      {
        h2: 'Use apps and group chats to shrink the unknown',
        html: `<p>Much of the fear is about not knowing what you are walking into. Anything that tells you in advance who is coming, where, and for how long helps. Read a group’s chat for a while before you go. Send one message (“I am new, see you Saturday”), so that somebody expects you.</p>
<p>IRLY is one option among others. It is an app to meet people who share your interests and do things together in real life, and not a dating app. You join communities by interest and take part in activities that members create, each with a date, a time and a neighbourhood; joining one opens its chat, where the exact meeting point is shared. It is free, on the App Store for iPhone and in the browser; the Android app is coming soon. If you are quiet by temperament rather than anxious, <a href="../introvert-make-friends-dubai/">making friends in Dubai as an introvert</a> is written for you.</p>`,
      },
      {
        h2: 'When to ask for help',
        html: `<p>Small steps are useful, and they are not a treatment. Talk to a doctor or a mental health professional if the fear is not easing with time, if it makes you avoid work, study or everyday tasks, if it comes with panic, low mood or drinking more than you want to, or if you have tried on your own and it is not moving. Social anxiety is a recognised difficulty and there are treatments for it; a professional can explain the options. Asking for help is a normal step. If what weighs most is being alone, read <a href="../../dubai/lonely/">what actually helps when you feel lonely in Dubai</a>.</p>
<p>If you are in danger or think about harming yourself, call the emergency services right away: 999 (police) or 998 (ambulance) in the UAE, or the local emergency number where you are.</p>`,
      },
    ],
    faq: [
      { q: 'Is social anxiety the same as being introverted?', a: 'No. Introversion is a preference for quieter settings and for time alone to recharge. Social anxiety is a fear of being judged. You can be one, the other, or both.' },
      { q: 'Should I tell people that I am anxious?', a: 'It is your choice, and you owe no explanation. A light sentence such as “I am always a bit nervous at these things” can take the pressure off, and it gives the other person something easy to answer.' },
      { q: 'Is it rude to leave early?', a: 'No. Thank the organiser, say you have to go, and leave. Coming for a short time is worth more than not coming, and nobody is counting the minutes.' },
      { q: 'Can I bring someone with me the first time?', a: 'Yes, if you have someone. Agree that each of you will speak to one other person, so you do not spend the whole time together. If you know nobody yet, pick a format where coming alone is the norm, such as a class.' },
    ],
    cta: { title: 'Know where and when before you go', body: 'Join a community around what you like and pick one small activity, in real life.', label: 'Join a community' },
    related: [
      { label: 'Going out alone in Dubai', path: 'dubai/going-out-alone/' },
      { label: 'Making friends in Dubai as an introvert', path: 'blog/introvert-make-friends-dubai/' },
      { label: 'What to say to start a conversation at an activity', path: 'blog/what-to-say-start-conversation-activity/' },
      { label: 'Meet new people in Dubai: 15 group activities', path: 'dubai/group-activities/' },
      { label: 'Lonely in Dubai: what actually helps', path: 'dubai/lonely/' },
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-social-anxiety-new-city',
    path: 'fr/blog/anxiete-sociale-nouvelle-ville-petits-pas/',
    city: 'Dubaï',
    published: '2026-11-27',
    title: 'Anxiété sociale dans une nouvelle ville : petits pas | IRLY',
    description: 'Anxiété sociale dans une nouvelle ville : réduis chaque étape, de la visite courte au groupe où tu reviens, et sache quand demander de l’aide.',
    h1: 'Anxiété sociale dans une nouvelle ville : les petits pas qui aident',
    lead: 'Si tu vis avec de l’anxiété sociale, une nouvelle ville peut devenir plus facile quand tu réduis chaque étape au lieu d’essayer d’être plus courageux : viens pour un temps court en sachant à quelle heure tu repars, choisis des cadres où il y a autre chose à faire que parler, et retourne au même endroit jusqu’à ce qu’il te soit familier. Si la peur t’empêche de vivre ton quotidien, parles-en d’abord à un médecin ou à un professionnel de santé mentale.',
    sections: [
      {
        h2: 'Trac ou anxiété sociale : ce qu’une nouvelle ville change',
        html: `<p>Avoir le trac avant d’entrer dans une pièce pleine d’inconnus est banal, surtout quand on vient d’arriver. L’anxiété sociale est plus tenace : une peur d’être jugé ou de se ridiculiser, assez forte pour te faire éviter des choses que tu aimerais faire. Cette page ne pose aucun diagnostic ; ses étapes valent pour les deux.</p>
<p>Un déménagement amplifie tout cela pour des raisons simples. Rien n’est encore familier, donc chaque sortie est une première fois, et tu n’as personne avec qui y aller. Rester chez soi soulage sur le moment, et rend souvent la tentative suivante plus impressionnante. Le but, ici, n’est donc jamais une grande soirée, seulement un petit pas que tu peux refaire.</p>`,
      },
      {
        h2: 'Réduis l’étape plutôt que de forcer le courage',
        html: `<p>Il te faut une version de la sortie que tu peux vraiment faire cette semaine.</p>
<ul>
<li><strong>Décide avant d’y aller de l’heure à laquelle tu repars.</strong> « Je reste une demi-heure » est un plan complet.</li>
<li><strong>Choisis un cadre où il y a quelque chose à faire.</strong> Un cours, une balade, une table de jeux de société ou un créneau de bénévolat occupe tes mains et ton regard, et donne un sujet à la conversation.</li>
<li><strong>Arrive en avance.</strong> On entre plus facilement dans une salle de quatre personnes que dans une salle pleine, et l’organisateur a le temps de te dire bonjour.</li>
<li><strong>Prépare une question.</strong> « Qu’est-ce qui t’a fait choisir ce cours ? » suffit. Voir <a href="../quoi-dire-pour-lancer-une-conversation-activite/">quoi dire pour lancer une conversation lors d’une activité</a> pour d’autres idées.</li>
</ul>
<p>Les <a href="../../dubai/activites-de-groupe/">15 activités de groupe pour rencontrer du monde à Dubaï</a> comprennent des formats avec un début net, une fin nette et quelque chose à faire.</p>`,
      },
      {
        h2: 'Une échelle pour les premières semaines',
        html: `<p>Range les étapes de la plus facile à la plus difficile et prends-les dans l’ordre, à ton rythme. Un exemple :</p>
<ol>
<li>Va plusieurs fois dans le même café ou la même salle de sport à la même heure, et dis bonjour à la personne au comptoir ou à l’accueil.</li>
<li>Inscris-toi à un cours où personne n’est obligé de parler : yoga, sortie de course à pied encadrée, atelier.</li>
<li>Retourne à ce cours et dis une phrase à une personne.</li>
<li>Participe à une activité en petit groupe qui a une heure de fin.</li>
<li>Reste dix minutes après la fin, ou propose un café à une personne que tu as déjà croisée deux fois.</li>
</ol>
<p>Passe à l’étape suivante quand celle-ci est devenue un peu ennuyeuse, pas quand tu te sens prêt ; se sentir prêt vient souvent après, pas avant. Si une étape est trop haute, coupe-la en deux plutôt que d’abandonner l’échelle. <a href="../../dubai/sortir-seul/">Sortir seul à Dubaï</a> liste des endroits où être seul ne se remarque pas.</p>`,
      },
      {
        h2: 'Avant, pendant et après',
        html: `<p><strong>Avant.</strong> Enlève les inconnues pratiques : comment tu y vas, où tu te gares ou quelle sortie tu prends, ce que tu fais dans les deux premières minutes (trouver l’organisateur, prendre une boisson, t’asseoir). Boire un verre pour réussir à franchir la porte est un raccourci tentant, qui coûte souvent plus cher ensuite ; si tu remarques cette pente, choisis des plans en journée.</p>
<p><strong>Pendant.</strong> L’anxiété ramène souvent l’attention vers soi, vers sa voix et son allure. Tourne-la volontairement vers l’extérieur : que dit cette personne, qu’y a-t-il sur la table, que montre le professeur. Si ça monte, ralentis ta respiration ou sors quelques minutes. Tu as le droit de revenir ensuite, et aussi de rentrer chez toi.</p>
<p><strong>Après.</strong> La tentation est de se repasser chaque phrase. À la place, note une chose qui s’est bien passée, même minuscule, et la date de ta prochaine sortie.</p>`,
      },
      {
        h2: 'Applications et groupes de discussion : réduire l’inconnu',
        html: `<p>Une grande part de la peur vient de l’inconnu : tout ce qui t’indique à l’avance qui vient, où et pour combien de temps t’aide. Lis la discussion d’un groupe avant d’y aller, puis envoie un message (« Je suis nouveau, à samedi »), pour que quelqu’un t’attende.</p>
<p>IRLY est une option parmi d’autres. C’est une application pour rencontrer des personnes qui partagent tes centres d’intérêt et faire des choses ensemble dans la vraie vie, pas une application de rencontres amoureuses : tu rejoins des communautés par centre d’intérêt et tu participes à des activités créées par les membres, chacune avec une date, une heure et un quartier ; en rejoindre une ouvre son chat, où le point de rendez-vous exact est partagé. Elle est gratuite, disponible sur l’App Store pour iPhone et dans le navigateur ; l’application Android arrive bientôt. Si tu es plutôt réservé de nature qu’anxieux, <a href="../introverti-se-faire-des-amis-dubai/">se faire des amis à Dubaï quand on est introverti</a> est écrit pour toi.</p>`,
      },
      {
        h2: 'Quand demander de l’aide',
        html: `<p>Les petits pas sont utiles, mais ce n’est pas un traitement. Parle à un médecin ou à un professionnel de santé mentale si la peur ne diminue pas avec le temps, si elle te fait éviter le travail, les études ou les démarches du quotidien, si elle s’accompagne de crises de panique, d’un moral bas ou d’une consommation d’alcool plus forte que tu ne le voudrais, ou si tu as essayé seul et que rien ne bouge. L’anxiété sociale est une difficulté reconnue et il existe des traitements ; un professionnel peut t’expliquer les possibilités. Demander de l’aide est une démarche normale. Si ce qui pèse le plus est d’être seul, lis <a href="../../dubai/solitude/">ce qui aide vraiment quand on se sent seul à Dubaï</a>.</p>
<p>Si tu es en danger ou si tu penses à te faire du mal, appelle tout de suite les secours : 999 (police) ou 998 (ambulance) aux Émirats, ou le numéro d’urgence local là où tu te trouves.</p>`,
      },
    ],
    faq: [
      { q: 'L’anxiété sociale, est-ce la même chose qu’être introverti ?', a: 'Non. L’introversion est une préférence pour les cadres calmes et pour des moments seul afin de se ressourcer. L’anxiété sociale est une peur d’être jugé. On peut être l’un, l’autre, ou les deux.' },
      { q: 'Dois-je dire aux autres que je suis anxieux ?', a: 'C’est ton choix, et tu ne dois d’explication à personne. Une phrase légère comme « je suis toujours un peu stressé dans ce genre d’événement » peut enlever de la pression, et donne à l’autre une réponse facile.' },
      { q: 'Est-ce impoli de partir tôt ?', a: 'Non. Remercie l’organisateur, dis que tu dois y aller, et pars. Venir un court moment vaut mieux que ne pas venir, et personne ne compte les minutes.' },
      { q: 'Puis-je venir accompagné la première fois ?', a: 'Oui, si tu as quelqu’un. Convenez que chacun parlera à une autre personne, pour ne pas rester ensemble tout du long. Si tu ne connais encore personne, choisis un format où venir seul est la norme, un cours par exemple.' },
    ],
    cta: { title: 'Savoir où et quand avant d’y aller', body: 'Rejoins une communauté autour de ce que tu aimes et choisis une petite activité, en vrai.', label: 'Rejoindre une communauté' },
    related: [
      { label: 'Sortir seul à Dubaï', path: 'fr/dubai/sortir-seul/' },
      { label: 'Se faire des amis à Dubaï quand on est introverti', path: 'fr/blog/introverti-se-faire-des-amis-dubai/' },
      { label: 'Quoi dire pour lancer une conversation lors d’une activité', path: 'fr/blog/quoi-dire-pour-lancer-une-conversation-activite/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-yes-invitations-no-burnout',
    path: 'blog/say-yes-invitations-without-burning-out/',
    city: 'Dubai',
    published: '2026-11-30',
    title: 'Saying Yes to Invitations Without Burning Out | IRLY',
    description: 'Saying yes to every invitation fills the calendar without bringing you closer to anyone. How to choose your yeses, keep them small, and say no kindly.',
    h1: 'Saying yes to invitations without burning out',
    lead: 'Say yes to the plans that bring the same people back, set the number of outings you can manage before the invitations arrive, and decline the rest with a short, warm answer. Saying yes to everything fills a calendar; it does not, by itself, make friends.',
    sections: [
      {
        h2: 'Why “say yes to everything” stops working',
        html: `<p>In the first weeks in a new city, “say yes to everything” is good advice. You know nobody, every door is worth opening, and momentum matters more than choice.</p>
<p>After a while the same rule turns against you. The calendar fills with one-off evenings: a leaving party for someone you met once, drinks with a team you will not see again, a brunch for twelve where you spoke to two people. You come home tired, and no closer to anyone than you were a month before. The effort is real. It is spread too thin to turn into friendship.</p>`,
      },
      {
        h2: 'Decide what a yes is for',
        html: `<p>Not all invitations do the same job. Before answering, sort the plan:</p>
<ul>
<li><strong>It brings back people you already like.</strong> This is the yes that builds friendship. Protect it first.</li>
<li><strong>It opens a new door:</strong> a group, a sport or a neighbourhood you have not tried. Worth a yes now and then, mostly when the group meets regularly.</li>
<li><strong>It is an obligation,</strong> at work or in the family. Go, stay a reasonable time, and do not count it as your social life.</li>
<li><strong>It is a large one-off with strangers.</strong> Fun sometimes, and the first one to drop in a full week.</li>
</ul>
<p>Friendship comes mostly from repetition, as explained in <a href="../how-often-see-someone-become-friend/">how often you need to see someone before they become a friend</a>. Two evenings with the same four people usually do more than four evenings with forty.</p>`,
      },
      {
        h2: 'Set your limit before the invitations arrive',
        html: `<p>Decided in the moment, the answer is nearly always yes, because the invitation is in front of you and the tiredness is not. So decide earlier, on a calm day.</p>
<ul>
<li><strong>Pick a number of outings a week</strong> that you could keep up for three months, not for three days.</li>
<li><strong>Keep one evening and half a weekend day free</strong> on purpose, and treat them as booked.</li>
<li><strong>Fix the recurring plan first</strong> (the weekly class, the run, the group you like), then see what room is left.</li>
<li><strong>Leave one open slot</strong> for the invitation you did not see coming.</li>
</ul>
<p>The right number is personal, and it changes with work, heat and sleep. If you recharge alone, <a href="../introvert-make-friends-dubai/">making friends in Dubai as an introvert</a> goes further on budgeting energy across the week.</p>`,
      },
      {
        h2: 'Make the yes smaller',
        html: `<p>A yes does not have to mean the whole evening. A smaller yes is easier to give and easier to keep.</p>
<ul>
<li><strong>Say how long you are coming for when you accept:</strong> “I can come from seven to eight thirty.” Most hosts would rather know, and you will not spend the evening working out how to leave.</li>
<li><strong>Join one part:</strong> the coffee after the hike, the first hour of the birthday, the match and not the dinner.</li>
<li><strong>Prefer plans with a clear end:</strong> a class, a game, a morning walk.</li>
</ul>
<p>It also helps to know what you are saying yes to. A group that posts its plans in advance lets you judge before you commit. IRLY is one option among others: an app to meet people who share your interests and do things together in real life, not a dating app. Members create activities with a date, a time and a neighbourhood, and choose how many people can come. If you have to pull out, leaving the activity frees your spot. It is free, on the App Store for iPhone and in the browser; the Android app is coming soon. The <a href="../../dubai/group-activities/">15 group activities to meet people in Dubai</a> list other formats with a start and an end.</p>`,
      },
      {
        h2: 'Say no without closing the door',
        html: `<p>One no rarely ends the invitations. Silence, a string of last-minute cancellations or a run of bare noes is more likely to. A quick, friendly no usually keeps you on the list.</p>
<ul>
<li>“I can’t this week, but I would love to come to the next one.”</li>
<li>“Not Thursday. Are you free for a coffee on Saturday morning?”</li>
<li>“I am keeping this weekend quiet. Have a great time, and tell me how it went.”</li>
</ul>
<p>Answer soon, skip the invented excuse, and now and then be the one who suggests the plan. If declining feels frightening rather than merely awkward, <a href="../social-anxiety-new-city-small-steps/">social anxiety in a new city: small steps that help</a> may be closer to what you are going through.</p>`,
      },
      {
        h2: 'Signs you are overdoing it',
        html: `<p>Watch for dreading plans you chose yourself, cancelling at the last minute more and more often, feeling irritable in company you usually enjoy, or sleeping badly before a full weekend. Those are signs to take a quiet week, keep only the recurring plan, and start again with a lower number. A quiet week costs less than a month of cancelling.</p>
<p>If the tiredness or a low mood lasts for weeks even when you rest, or if you no longer want to see anyone at all, talk to a doctor or a mental health professional; it is a normal step. If what weighs on you is loneliness more than tiredness, read <a href="../../dubai/lonely/">lonely in Dubai: what actually helps</a>. For the wider method, read <a href="../../dubai/make-friends/">how to make friends in Dubai</a>.</p>`,
      },
    ],
    faq: [
      { q: 'How many outings a week do I need to make friends?', a: 'There is no right number. What counts is seeing the same people again. One recurring activity and one other plan a week is a reasonable place to start; adjust from there.' },
      { q: 'Is it rude to cancel at the last minute?', a: 'It happens to everyone. Say so as early as you can, apologise once, and offer another date. If it becomes a habit, the fix is to accept fewer plans, not to apologise better.' },
      { q: 'What if I get very few invitations?', a: 'Then cutting back is not the priority yet. The rule of the first weeks still applies: say yes to most things, and look for one activity that comes back every week. Start sorting once the calendar tires you.' },
      { q: 'I feel guilty resting when I have no friends yet. Is that normal?', a: 'Yes, it is an understandable feeling when you are still building a circle. Rest is what lets you turn up well to the plans that matter. A quiet evening is not a step back.' },
    ],
    cta: { title: 'One plan you want to go back to', body: 'Join a community around what you like and pick the activity that fits your week, in real life.', label: 'Join a community' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Making friends in Dubai as an introvert', path: 'blog/introvert-make-friends-dubai/' },
      { label: 'How often to see someone before they become a friend', path: 'blog/how-often-see-someone-become-friend/' },
      { label: 'Social anxiety in a new city: small steps that help', path: 'blog/social-anxiety-new-city-small-steps/' },
      { label: 'Meet new people in Dubai: 15 group activities', path: 'dubai/group-activities/' },
      { label: 'Lonely in Dubai: what actually helps', path: 'dubai/lonely/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-yes-invitations-no-burnout',
    path: 'fr/blog/dire-oui-aux-invitations-sans-s-epuiser/',
    city: 'Dubaï',
    published: '2026-11-30',
    title: 'Dire oui aux invitations sans s’épuiser | IRLY',
    description: 'Dire oui à toutes les invitations fatigue sans rapprocher de personne. Comment choisir tes oui, les garder petits, et dire non avec gentillesse.',
    h1: 'Dire oui aux invitations sans s’épuiser',
    lead: 'Dis oui aux plans qui font revenir les mêmes personnes, fixe le nombre de sorties que tu peux tenir avant que les invitations arrivent, et décline le reste par une réponse courte et chaleureuse. Dire oui à tout remplit un agenda ; à lui seul, cela ne crée pas d’amitiés.',
    sections: [
      {
        h2: 'Pourquoi « dire oui à tout » finit par ne plus marcher',
        html: `<p>Les premières semaines dans une nouvelle ville, « dis oui à tout » est un bon conseil. Tu ne connais personne, chaque porte mérite d’être poussée, et l’élan compte plus que le choix.</p>
<p>Au bout d’un moment, la même règle se retourne contre toi. L’agenda se remplit de soirées sans lendemain : le pot de départ de quelqu’un que tu as croisé une fois, un verre avec une équipe que tu ne reverras pas, un brunch à douze où tu as parlé à deux personnes. Tu rentres fatigué, et pas plus proche de qui que ce soit qu’un mois plus tôt. L’effort est réel. Il est trop dispersé pour devenir de l’amitié.</p>`,
      },
      {
        h2: 'Décide à quoi sert un oui',
        html: `<p>Toutes les invitations ne font pas le même travail. Avant de répondre, range le plan dans une case :</p>
<ul>
<li><strong>Il fait revenir des gens que tu apprécies déjà.</strong> C’est le oui qui construit une amitié. Protège-le en premier.</li>
<li><strong>Il ouvre une nouvelle porte :</strong> un groupe, un sport ou un quartier que tu n’as pas essayé. Il mérite un oui de temps en temps, surtout si le groupe se retrouve régulièrement.</li>
<li><strong>C’est une obligation,</strong> professionnelle ou familiale. Vas-y, reste un temps raisonnable, et ne la compte pas dans ta vie sociale.</li>
<li><strong>C’est un grand événement ponctuel avec des inconnus.</strong> Agréable parfois, et le premier à sauter quand la semaine est pleine.</li>
</ul>
<p>L’amitié vient surtout de la répétition, comme l’explique <a href="../combien-de-fois-se-voir-pour-devenir-amis/">combien de fois il faut se voir avant de devenir amis</a>. Deux soirées avec les quatre mêmes personnes font en général plus que quatre soirées avec quarante.</p>`,
      },
      {
        h2: 'Fixe ta limite avant que les invitations arrivent',
        html: `<p>Décidée sur le moment, la réponse est presque toujours oui : l’invitation est sous tes yeux, la fatigue ne l’est pas. Décide donc avant, un jour calme.</p>
<ul>
<li><strong>Choisis un nombre de sorties par semaine</strong> que tu pourrais tenir trois mois, pas trois jours.</li>
<li><strong>Garde exprès une soirée et une demi-journée de week-end libres,</strong> et considère-les comme prises.</li>
<li><strong>Place d’abord le plan régulier</strong> (le cours hebdomadaire, la sortie running, le groupe que tu aimes), puis regarde la place qui reste.</li>
<li><strong>Laisse un créneau ouvert</strong> pour l’invitation que tu n’avais pas vue venir.</li>
</ul>
<p>Le bon nombre est personnel, et il change avec le travail, la chaleur et le sommeil. Si tu te ressources seul, <a href="../introverti-se-faire-des-amis-dubai/">se faire des amis à Dubaï quand on est introverti</a> va plus loin sur la façon de répartir ton énergie dans la semaine.</p>`,
      },
      {
        h2: 'Rends le oui plus petit',
        html: `<p>Un oui ne veut pas forcément dire toute la soirée. Un petit oui est plus facile à donner, et plus facile à tenir.</p>
<ul>
<li><strong>Annonce ta durée en acceptant :</strong> « Je peux venir de 19 h à 20 h 30. » La plupart des hôtes préfèrent le savoir, et tu ne passeras pas la soirée à chercher comment partir.</li>
<li><strong>Participe à une partie seulement :</strong> le café après la randonnée, la première heure de l’anniversaire, le match sans le dîner.</li>
<li><strong>Préfère les plans qui ont une fin nette :</strong> un cours, une partie, une balade le matin.</li>
</ul>
<p>Savoir à quoi tu dis oui aide aussi. Un groupe qui annonce ses plans à l’avance te laisse juger avant de t’engager. IRLY est une option parmi d’autres : une application pour rencontrer des personnes qui partagent tes centres d’intérêt et faire des choses ensemble dans la vraie vie, pas une application de rencontres amoureuses. Les membres y créent des activités avec une date, une heure et un quartier, et choisissent combien de personnes peuvent venir. Si tu dois te désister, quitter l’activité libère ta place. Elle est gratuite, disponible sur l’App Store pour iPhone et dans le navigateur ; l’application Android arrive bientôt. Les <a href="../../dubai/activites-de-groupe/">15 activités de groupe pour rencontrer du monde à Dubaï</a> donnent d’autres formats avec un début et une fin.</p>`,
      },
      {
        h2: 'Dis non sans fermer la porte',
        html: `<p>Un non met rarement fin aux invitations. Le silence, une série d’annulations de dernière minute ou des « non » secs à répétition y parviennent plus sûrement. Un non rapide et amical te garde le plus souvent sur la liste.</p>
<ul>
<li>« Je ne peux pas cette semaine, mais je viendrai avec plaisir à la prochaine. »</li>
<li>« Pas jeudi. Tu es libre pour un café samedi matin ? »</li>
<li>« Je me garde un week-end tranquille. Amusez-vous bien, et raconte-moi. »</li>
</ul>
<p>Réponds vite, épargne-toi l’excuse inventée, et sois de temps en temps la personne qui propose le plan. Si refuser te fait peur plutôt que de simplement te gêner, <a href="../anxiete-sociale-nouvelle-ville-petits-pas/">anxiété sociale dans une nouvelle ville : les petits pas qui aident</a> est peut-être plus proche de ce que tu vis.</p>`,
      },
      {
        h2: 'Les signes que tu en fais trop',
        html: `<p>Repère ces signaux : appréhender des plans que tu as toi-même choisis, annuler au dernier moment de plus en plus souvent, être irritable avec des gens que tu apprécies d’habitude, mal dormir avant un week-end chargé. Ils invitent à prendre une semaine calme, à ne garder que le plan régulier, puis à repartir avec un nombre plus bas. Une semaine calme coûte moins cher qu’un mois d’annulations.</p>
<p>Si la fatigue ou un moral bas durent des semaines même quand tu te reposes, ou si tu n’as plus envie de voir personne, parles-en à un médecin ou à un professionnel de santé mentale ; c’est une démarche normale. Si c’est la solitude qui pèse plus que la fatigue, lis <a href="../../dubai/solitude/">se sentir seul à Dubaï</a>. Pour la méthode d’ensemble, lis <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Combien de sorties par semaine faut-il pour se faire des amis ?', a: 'Il n’y a pas de bon chiffre. Ce qui compte, c’est de revoir les mêmes personnes. Une activité régulière et un autre plan par semaine sont une base raisonnable ; ajuste à partir de là.' },
      { q: 'Est-ce impoli d’annuler au dernier moment ?', a: 'Cela arrive à tout le monde. Préviens le plus tôt possible, excuse-toi une fois, et propose une autre date. Si cela devient une habitude, la solution est d’accepter moins de plans, pas de mieux s’excuser.' },
      { q: 'Et si je reçois très peu d’invitations ?', a: 'Alors réduire n’est pas encore la priorité. La règle des premières semaines reste valable : dis oui à presque tout, et cherche une activité qui revient chaque semaine. Commence à trier quand l’agenda te fatigue.' },
      { q: 'Je culpabilise de me reposer alors que je n’ai pas encore d’amis. Est-ce normal ?', a: 'Oui, c’est une réaction compréhensible quand on est encore en train de se faire un cercle. Le repos est ce qui te permet d’être vraiment présent aux plans qui comptent. Une soirée calme n’est pas un pas en arrière.' },
    ],
    cta: { title: 'Un plan où tu as envie de revenir', body: 'Rejoins une communauté autour de ce que tu aimes et choisis l’activité qui tient dans ta semaine, en vrai.', label: 'Rejoindre une communauté' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Se faire des amis à Dubaï quand on est introverti', path: 'fr/blog/introverti-se-faire-des-amis-dubai/' },
      { label: 'Combien de fois se voir avant de devenir amis', path: 'fr/blog/combien-de-fois-se-voir-pour-devenir-amis/' },
      { label: 'Anxiété sociale dans une nouvelle ville : les petits pas qui aident', path: 'fr/blog/anxiete-sociale-nouvelle-ville-petits-pas/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-follow-up-after-meeting',
    path: 'blog/follow-up-message-after-meeting-someone/',
    city: 'Dubai',
    published: '2026-12-02',
    title: 'Follow-Up Message After Meeting Someone: What to Send | IRLY',
    description: 'You met someone you got on with. What to write, when to send it, how to suggest a second plan, and what to do if there is no answer.',
    h1: 'Following up after meeting someone: a simple message that works',
    lead: 'Send a short message within a day or two: say where you met, mention one thing from your conversation, and suggest one concrete plan that is easy to decline. That is all a follow-up needs, and it is what turns a good chat into a second meeting.',
    sections: [
      {
        h2: 'Why the second message matters more than the first chat',
        html: `<p>A good conversation at a class, a dinner or a meetup feels like the start of something. Left alone, it usually is not. Each of you goes back to a full week, each half-waits for the other, and three weeks later it would feel odd to write.</p>
<p>The follow-up has one job: to make a second meeting possible while the first is still fresh. It does not have to be clever. It has to exist. Friendship is built on meeting again, as <a href="../how-often-see-someone-become-friend/">how often to see someone before they become a friend</a> explains, and the message is simply how the second time gets on the calendar.</p>`,
      },
      {
        h2: 'When to send it',
        html: `<p>The same evening or the next day is easiest: the person remembers you, and your message reads as friendly, not as a surprise. There is no rule beyond that. If a week has gone by, write anyway and name the context: “We met at the Saturday run, I was the one asking about your trip to Oman.”</p>
<p>What makes a follow-up awkward is rarely the timing. It is a message that asks nothing (“Nice to meet you!”) and leaves the other person with nothing to answer.</p>`,
      },
      {
        h2: 'What to put in it: three short parts',
        html: `<ul>
<li><strong>Where you met.</strong> One clause is enough, and it saves the other person from guessing who is writing.</li>
<li><strong>One detail from the conversation.</strong> The book they recommended, the neighbourhood they are moving to, the race they are training for. It shows you listened.</li>
<li><strong>One concrete suggestion.</strong> A day, a place, an activity. “We should do something sometime” is polite and leads nowhere.</li>
</ul>
<p>Some examples to adapt:</p>
<ul>
<li>“Hi Sara, it’s Tom from the padel session. I looked up the café you mentioned. Coffee there on Saturday morning?”</li>
<li>“Good to meet you last night. A few of us are doing the beach walk on Friday at 7pm. Want to join?”</li>
<li>“I found the podcast you told me about, you were right. Are you going to next week’s class?”</li>
</ul>
<p>If starting the conversation was the hard part, <a href="../what-to-say-start-conversation-activity/">what to say to start a conversation at an activity</a> covers the step before this one.</p>`,
      },
      {
        h2: 'Make the plan easy to say yes to',
        html: `<p>The smaller the plan, the easier the yes. Someone who met you once is not yet deciding whether to be your friend; they are deciding whether an hour on Saturday sounds pleasant.</p>
<ul>
<li><strong>Keep it short and in the daytime:</strong> a coffee, a walk, the next session of the same activity.</li>
<li><strong>Offer a group option</strong> when you can. “A few of us are going” takes the pressure off both of you.</li>
<li><strong>Give a way out.</strong> “No worries if this week is full” makes it easier to answer honestly, whatever the answer is.</li>
<li><strong>Meet in a public place</strong> the first few times, as with anyone new.</li>
</ul>
<p>The <a href="../../dubai/group-activities/">15 group activities to meet people in Dubai</a> give formats that suit a second meeting, and <a href="../gym-class-acquaintance-to-friend/">from gym or class acquaintance to friend</a> covers the case where you already see each other every week. If you met in a group chat rather than face to face, <a href="../group-chat-to-real-meetup/">from group chat to a real meetup</a> covers that first step. Once you have met a few times, the plan can also be <a href="../host-first-dinner-new-friends-dubai/">a small dinner at your place</a>.</p>`,
      },
      {
        h2: 'If there is no answer',
        html: `<p>Wait about a week, then send one lighter message: “Doing the same walk this Friday if you fancy it.” After that, stop, and do not try another channel. Two messages are an invitation; a third starts to feel like pressure, and nobody owes a reply to someone they met once.</p>
<p>Silence can be about the other person’s week and not about you. You cannot know, so do not try to work it out. Stay friendly when you see them at the activity, and put your effort into the people who do answer. If the reply is a kind no, a short “No problem, see you at the next one” keeps things easy for both of you.</p>`,
      },
      {
        h2: 'When you met through a group or an app',
        html: `<p>A group makes following up simpler, because you do not need a phone number. A line in the group’s chat does the job: “Thanks for yesterday, same time next week?” It reaches everyone who came, and the people who want to see each other again say so.</p>
<p>IRLY is one option among others built this way: an app to meet people who share your interests and do things together in real life, not a dating app. Joining an open community puts you in its chat, and members create activities with a date, a time and a neighbourhood, so proposing the next plan is one message away. It is free, on the App Store for iPhone and in the browser; the Android app is coming soon. A club’s or a class’s own group chat can play the same role. For the whole method, read <a href="../../dubai/make-friends/">how to make friends in Dubai</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Is it too forward to message first?', a: 'No. Someone has to write first. A short message with a small plan that is easy to decline is an invitation, not pressure.' },
      { q: 'What if I have forgotten their name?', a: 'Check the group chat, or ask the organiser. Failing that, say so lightly: “I am terrible with names, remind me of yours?” It is rarely taken badly.' },
      { q: 'Should I follow up with everyone I spoke to?', a: 'No. Choose the one or two people you would really like to see again. A few follow-ups you mean are worth more than ten you send out of duty.' },
      { q: 'How do I follow up if we did not swap numbers?', a: 'Go back to the same activity, or write in the group’s chat. You can also ask the organiser to pass on your message; do not ask them for someone’s number.' },
    ],
    cta: { title: 'Somewhere to suggest the next plan', body: 'Join a community around what you like and meet the same people again, in real life.', label: 'Join a community' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'What to say to start a conversation at an activity', path: 'blog/what-to-say-start-conversation-activity/' },
      { label: 'From gym or class acquaintance to friend', path: 'blog/gym-class-acquaintance-to-friend/' },
      { label: 'How often to see someone before they become a friend', path: 'blog/how-often-see-someone-become-friend/' },
      { label: 'Saying yes to invitations without burning out', path: 'blog/say-yes-invitations-without-burning-out/' },
      { label: 'Meet new people in Dubai: 15 group activities', path: 'dubai/group-activities/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-follow-up-after-meeting',
    path: 'fr/blog/message-apres-rencontre-relancer/',
    city: 'Dubaï',
    published: '2026-12-02',
    title: 'Relancer quelqu’un après une rencontre : quel message | IRLY',
    description: 'Tu as rencontré quelqu’un avec qui le courant est passé. Quoi écrire, quand l’envoyer, comment proposer un second plan, et que faire sans réponse.',
    h1: 'Relancer quelqu’un après une rencontre amicale : un message simple qui marche',
    lead: 'Envoie un message court d’ici un jour ou deux : rappelle où vous vous êtes rencontrés, cite une chose de votre conversation, et propose un plan concret, facile à refuser. Une relance n’a besoin de rien d’autre, et c’est elle qui transforme une bonne discussion en deuxième rencontre.',
    sections: [
      {
        h2: 'Pourquoi le deuxième message compte plus que la première discussion',
        html: `<p>Une bonne conversation à un cours, un dîner ou une rencontre de groupe donne l’impression d’un début. Laissée telle quelle, elle n’en est en général pas un. Chacun retourne à une semaine chargée, chacun attend un peu l’autre, et trois semaines plus tard, écrire paraîtrait étrange.</p>
<p>La relance a une seule mission : rendre possible une deuxième rencontre tant que la première est encore fraîche. Elle n’a pas besoin d’être brillante. Elle a besoin d’exister. L’amitié se construit en se revoyant, comme l’explique <a href="../combien-de-fois-se-voir-pour-devenir-amis/">combien de fois se voir avant de devenir amis</a>, et le message est simplement ce qui inscrit la deuxième fois dans l’agenda.</p>`,
      },
      {
        h2: 'Quand l’envoyer',
        html: `<p>Le soir même ou le lendemain, c’est le plus simple : la personne se souvient de toi, et ton message se lit comme un geste sympathique, pas comme une surprise. Il n’y a pas d’autre règle. Si une semaine a passé, écris quand même en rappelant le contexte : « On s’est croisés à la sortie running de samedi, c’est moi qui te posais des questions sur ton voyage à Oman. »</p>
<p>Ce qui rend une relance gênante, c’est rarement le moment. C’est un message qui ne demande rien (« Ravi de t’avoir rencontré ! ») et ne laisse à l’autre rien à répondre.</p>`,
      },
      {
        h2: 'Quoi y mettre : trois parties courtes',
        html: `<ul>
<li><strong>Où vous vous êtes rencontrés.</strong> Quelques mots suffisent, et l’autre n’a pas à deviner qui lui écrit.</li>
<li><strong>Un détail de la conversation.</strong> Le livre conseillé, le quartier où la personne emménage, la course qu’elle prépare. Cela montre que tu as écouté.</li>
<li><strong>Une proposition concrète.</strong> Un jour, un lieu, une activité. « Il faudrait qu’on se fasse un truc un de ces jours » est poli et ne mène nulle part.</li>
</ul>
<p>Quelques exemples à adapter :</p>
<ul>
<li>« Salut Sara, c’est Tom, du padel. J’ai regardé le café dont tu parlais. On y prend un café samedi matin ? »</li>
<li>« Content de t’avoir rencontrée hier soir. On est quelques-uns à faire la balade sur la plage vendredi à 19 h. Tu viens ? »</li>
<li>« J’ai écouté le podcast que tu m’as conseillé, tu avais raison. Tu viens au cours la semaine prochaine ? »</li>
</ul>
<p>Si c’est d’engager la conversation qui était difficile, <a href="../quoi-dire-pour-lancer-une-conversation-activite/">quoi dire pour lancer une conversation pendant une activité</a> traite l’étape d’avant.</p>`,
      },
      {
        h2: 'Rends le plan facile à accepter',
        html: `<p>Plus le plan est petit, plus le oui est facile. Quelqu’un qui t’a vu une fois ne décide pas encore s’il veut être ton ami ; il décide si une heure samedi lui paraît agréable.</p>
<ul>
<li><strong>Fais court et en journée :</strong> un café, une balade, la prochaine séance de la même activité.</li>
<li><strong>Propose une option à plusieurs</strong> quand c’est possible. « On y va à quelques-uns » enlève de la pression des deux côtés.</li>
<li><strong>Laisse une porte de sortie.</strong> « Pas de souci si ta semaine est pleine » aide à répondre franchement, quelle que soit la réponse.</li>
<li><strong>Retrouvez-vous dans un lieu public</strong> les premières fois, comme avec toute personne nouvelle.</li>
</ul>
<p>Les <a href="../../dubai/activites-de-groupe/">15 activités de groupe pour rencontrer du monde à Dubaï</a> donnent des formats adaptés à une deuxième rencontre, et <a href="../connaissance-sport-cours-devenir-ami/">salle de sport ou cours : faire d’une connaissance un ami</a> traite le cas où vous vous voyez déjà chaque semaine. Si vous vous êtes rencontrés dans un groupe de discussion plutôt qu’en vrai, <a href="../groupe-whatsapp-passer-a-une-vraie-rencontre/">passer d’un groupe WhatsApp à une vraie rencontre</a> explique comment franchir ce premier pas. Une fois que vous vous êtes vus quelques fois, tu peux aussi proposer <a href="../premier-diner-a-la-maison-nouveaux-amis-dubai/">un petit dîner chez toi</a>.</p>`,
      },
      {
        h2: 'Si tu n’as pas de réponse',
        html: `<p>Attends une semaine environ, puis envoie un seul message, plus léger : « Je refais la même balade vendredi si ça te dit. » Ensuite, arrête, sans essayer un autre canal. Deux messages sont une invitation ; un troisième commence à peser, et personne ne doit de réponse à quelqu’un qu’il a croisé une fois.</p>
<p>Le silence peut tenir à la semaine de l’autre et pas à toi. Tu ne peux pas le savoir : inutile de chercher à l’interpréter. Reste chaleureux quand vous vous croisez à l’activité, et consacre ton énergie à celles et ceux qui répondent. Si la réponse est un non aimable, un bref « Pas de problème, à la prochaine » garde les choses simples pour vous deux.</p>`,
      },
      {
        h2: 'Si vous vous êtes rencontrés par un groupe ou une application',
        html: `<p>Un groupe simplifie la relance, parce que tu n’as pas besoin d’un numéro. Une ligne dans la discussion du groupe suffit : « Merci pour hier, même heure la semaine prochaine ? » Elle touche tous ceux qui étaient là, et ceux qui ont envie de se revoir le disent.</p>
<p>IRLY est une option parmi d’autres construite ainsi : une application pour rencontrer des personnes qui partagent tes centres d’intérêt et faire des choses ensemble dans la vraie vie, pas une application de rencontres amoureuses. Rejoindre une communauté ouverte te place dans son chat, et les membres créent des activités avec une date, une heure et un quartier : proposer le prochain plan tient en un message. Elle est gratuite, disponible sur l’App Store pour iPhone et dans le navigateur ; l’application Android arrive bientôt. Le groupe de discussion d’un club ou d’un cours peut jouer le même rôle. Pour la méthode complète, lis <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Est-ce trop direct d’écrire en premier ?', a: 'Non. Il faut bien que quelqu’un écrive en premier. Un message court, avec un plan modeste et facile à refuser, est une invitation, pas une pression.' },
      { q: 'Et si j’ai oublié son prénom ?', a: 'Regarde la discussion du groupe, ou demande à l’organisateur. À défaut, dis-le avec légèreté : « Je suis nul avec les prénoms, tu me rappelles le tien ? » C’est rarement mal pris.' },
      { q: 'Faut-il relancer toutes les personnes à qui j’ai parlé ?', a: 'Non. Choisis une ou deux personnes que tu as vraiment envie de revoir. Quelques relances sincères valent mieux que dix envoyées par devoir.' },
      { q: 'Comment relancer si nous n’avons pas échangé nos numéros ?', a: 'Retourne à la même activité, ou écris dans la discussion du groupe. Tu peux aussi demander à l’organisateur de transmettre ton message ; ne lui demande pas le numéro de quelqu’un.' },
    ],
    cta: { title: 'Un endroit où proposer le prochain plan', body: 'Rejoins une communauté autour de ce que tu aimes et retrouve les mêmes personnes, en vrai.', label: 'Rejoindre une communauté' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Quoi dire pour lancer une conversation pendant une activité', path: 'fr/blog/quoi-dire-pour-lancer-une-conversation-activite/' },
      { label: 'Salle de sport ou cours : faire d’une connaissance un ami', path: 'fr/blog/connaissance-sport-cours-devenir-ami/' },
      { label: 'Combien de fois se voir avant de devenir amis', path: 'fr/blog/combien-de-fois-se-voir-pour-devenir-amis/' },
      { label: 'Dire oui aux invitations sans s’épuiser', path: 'fr/blog/dire-oui-aux-invitations-sans-s-epuiser/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-routine-same-faces',
    path: 'blog/weekly-routine-see-same-people-again/',
    city: 'Dubai',
    published: '2026-12-04',
    title: 'A Weekly Routine to Make Friends: See the Same Faces | IRLY',
    description: 'How to build a weekly routine that brings the same people back: which slots to choose, where regulars form, how to act like one, and what to change.',
    h1: 'Building a routine that brings the same faces back',
    lead: 'Choose one or two fixed slots in your week, same place and same time, and keep them for a couple of months. In a new city, friendships come less from meeting many people than from seeing the same few again and again, and a routine is what makes that happen without having to organise it each time.',
    sections: [
      {
        h2: 'Why the same faces matter more than new ones',
        html: `<p>A full calendar of one-off events gives you plenty of first conversations and very few second ones. Each time, you start again from “So, how long have you been here?” A routine reverses that. The third time you see someone at the same Tuesday class, you no longer need an opening line; you already have last week to talk about.</p>
<p>Familiarity does a lot of the work for you. People relax around a face they recognise, and a nod becomes a hello, then a chat, without anyone deciding it. That is why <a href="../how-often-see-someone-become-friend/">how often you see someone</a> counts for more than how well the first meeting went.</p>`,
      },
      {
        h2: 'Choose slots you can actually keep',
        html: `<p>The best slot is the one you will still be attending in two months. Before you pick an activity, look at your week as it really is.</p>
<ul>
<li><strong>Same day, same time.</strong> A slot that moves each week brings a different crowd each week. Regulars form around fixed hours.</li>
<li><strong>Close to home or work.</strong> A long drive is the first thing you will drop on a tired evening. Twenty minutes away is worth more than a better activity across town.</li>
<li><strong>A time your energy allows.</strong> If you are flat after work, take a weekend morning. If weekends fill up, take a weekday lunch.</li>
<li><strong>A cost you can repeat.</strong> You pay for a routine every week. Something free or cheap that you keep beats a premium class you stop after a month.</li>
</ul>
<p>One slot kept is a good start; two is plenty. If you are tempted to fill every evening, <a href="../say-yes-invitations-without-burning-out/">saying yes to invitations without burning out</a> explains why fewer, steadier plans work better. If you work on a rota, <a href="../shift-work-social-life-dubai/">shift work and a social life in Dubai</a> covers choosing a slot around it.</p>`,
      },
      {
        h2: 'Where regulars form',
        html: `<p>Not every activity produces familiar faces. Look for formats where the same people have a reason to come back.</p>
<ul>
<li><strong>A weekly class with the same teacher:</strong> a language course, a dance class, a climbing or yoga session at a fixed hour.</li>
<li><strong>A club with a set meeting time:</strong> the <a href="../../dubai/running-clubs/">running clubs in Dubai</a> are a good example, because most groups leave at the same hour every week.</li>
<li><strong>A team or a league,</strong> where people commit for a season.</li>
<li><strong>An ordinary place at an ordinary hour:</strong> the same café on Saturday morning, the same gym session, the same desk day at a co-working space. Staff and other regulars start to recognise you sooner than you expect.</li>
</ul>
<p>Large drop-in events, where the crowd changes completely from one date to the next, are fine for an evening out but poor at this. The <a href="../../dubai/group-activities/">15 group activities to meet people in Dubai</a> list formats that repeat. If nothing near you fits, <a href="../start-small-group-weekly-walk-book-club/">starting a small weekly group</a> is a routine you set yourself. Your own building counts too: <a href="../meet-neighbours-building-community-dubai/">meeting your neighbours in Dubai</a> shows how the spaces you share can bring the same faces back.</p>`,
      },
      {
        h2: 'Act like a regular from the second week',
        html: `<p>Showing up is most of it. A few small habits do the rest.</p>
<ul>
<li><strong>Arrive ten minutes early and leave ten minutes late.</strong> Conversations happen at the edges of an activity, not in the middle of it.</li>
<li><strong>Learn one name each time</strong> and use it the following week. Write it down if you need to.</li>
<li><strong>Say when you will be back.</strong> “See you next Tuesday” tells people you are part of the group, and gives them something to answer.</li>
<li><strong>Greet the organiser or the teacher.</strong> They know everyone, and they tend to introduce the people they see often.</li>
</ul>
<p>If the first words are the hard part, <a href="../what-to-say-start-conversation-activity/">what to say to start a conversation at an activity</a> gives lines that work in a class or a club.</p>`,
      },
      {
        h2: 'If it has not worked after a couple of months',
        html: `<p>Give a slot six to eight sessions before you judge it. If you have attended that often and still recognise nobody, the principle is not wrong; the slot is. Check three things: do the same people actually come back, is there any moment to talk before or after, and is the group small enough for faces to stand out? Change the day, the group or the format, and keep the habit of going weekly.</p>
<p>Some weeks will break the pattern: travel, shift work, the summer months when many people are away. A fortnightly slot you keep is still a routine. Tell the group when you will be absent and when you are back, so that a gap does not read as leaving.</p>
<p>If the idea of going back each week brings dread more than ordinary nerves, <a href="../social-anxiety-new-city-small-steps/">social anxiety in a new city</a> suggests smaller steps, and a doctor or a mental health professional can help; asking is a normal step.</p>`,
      },
      {
        h2: 'From familiar face to a plan outside the routine',
        html: `<p>A routine gives you acquaintances. A friendship usually needs one step outside it: a coffee after the session, a message during the week. Once you have chatted with someone three or four times, suggest something small and close to what you already do together. <a href="../gym-class-acquaintance-to-friend/">From gym or class acquaintance to friend</a> covers that step, and <a href="../follow-up-message-after-meeting-someone/">following up after meeting someone</a> gives the message to send.</p>
<p>IRLY is one option among others for finding a recurring plan: an app to meet people who share your interests and do things together in real life, not a dating app. You join communities around what you like, each with its own chat, and members create activities with a date, a time and a neighbourhood. It is free, on the App Store for iPhone and in the browser; the Android app is coming soon. A sports club, a class or a neighbourhood group can do the same job. For the wider method, read <a href="../../dubai/make-friends/">how to make friends in Dubai</a>.</p>`,
      },
    ],
    faq: [
      { q: 'How long does it take for a routine to pay off?', a: 'It varies with the group and with how often it meets. Expect several weeks before faces become familiar, and longer before a familiar face becomes a plan outside the activity.' },
      { q: 'Is one activity a week enough?', a: 'Yes, if you keep it. One slot attended every week does more than three attended now and then. Add a second only when the first has become automatic.' },
      { q: 'My schedule changes every week. Can I still have a routine?', a: 'Choose a group that meets several times a week and go to whichever session you can, or keep a fortnightly slot. The point is to come back to the same group, even if the day varies.' },
      { q: 'Does going to the same café or gym alone really help?', a: 'It can. It will not produce friends by itself, but being recognised by staff and other regulars makes a place feel like yours, and small exchanges there are good practice for the rest.' },
    ],
    cta: { title: 'A plan that comes back every week', body: 'Join a community around what you like and meet the same people again, in real life.', label: 'Join a community' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'How often to see someone before they become a friend', path: 'blog/how-often-see-someone-become-friend/' },
      { label: 'From gym or class acquaintance to friend', path: 'blog/gym-class-acquaintance-to-friend/' },
      { label: 'Starting a small weekly group: a walk or a book club', path: 'blog/start-small-group-weekly-walk-book-club/' },
      { label: 'Saying yes to invitations without burning out', path: 'blog/say-yes-invitations-without-burning-out/' },
      { label: '15 group activities to meet people in Dubai', path: 'dubai/group-activities/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-routine-same-faces',
    path: 'fr/blog/routine-hebdomadaire-revoir-les-memes-personnes/',
    city: 'Dubaï',
    published: '2026-12-04',
    title: 'Routine pour se faire des amis : revoir les mêmes têtes | IRLY',
    description: 'Comment construire une routine hebdomadaire qui te fait revoir les mêmes personnes : quels créneaux choisir, où naissent les habitués, quoi changer.',
    h1: 'Construire une routine qui te fait revoir les mêmes visages',
    lead: 'Choisis un ou deux créneaux fixes dans ta semaine, même lieu et même heure, et tiens-les pendant deux mois environ. Dans une nouvelle ville, les amitiés viennent moins du nombre de personnes rencontrées que du fait de recroiser les mêmes, encore et encore, et une routine s’en charge sans que tu aies à tout organiser à chaque fois.',
    sections: [
      {
        h2: 'Pourquoi les mêmes visages comptent plus que les nouveaux',
        html: `<p>Un agenda rempli d’événements ponctuels donne beaucoup de premières conversations et très peu de deuxièmes. À chaque fois, tu repars de « Et toi, tu es là depuis combien de temps ? » Une routine inverse la logique. La troisième fois que tu croises quelqu’un au même cours du mardi, plus besoin de phrase d’accroche : vous avez déjà la semaine dernière en commun.</p>
<p>La familiarité fait une bonne partie du travail à ta place. On se détend face à un visage qu’on reconnaît ; un signe de tête devient un bonjour, puis une discussion, sans que personne l’ait décidé. C’est pour cela que <a href="../combien-de-fois-se-voir-pour-devenir-amis/">le nombre de fois où l’on se voit</a> pèse plus que la qualité de la première rencontre.</p>`,
      },
      {
        h2: 'Choisis des créneaux que tu peux vraiment tenir',
        html: `<p>Le bon créneau est celui où tu iras encore dans deux mois. Avant de choisir une activité, regarde ta semaine telle qu’elle est.</p>
<ul>
<li><strong>Même jour, même heure.</strong> Un créneau qui bouge chaque semaine attire un public différent chaque semaine. Les habitués se forment autour d’horaires fixes.</li>
<li><strong>Près de chez toi ou du travail.</strong> Un long trajet est la première chose que tu abandonneras un soir de fatigue. Vingt minutes de route valent mieux qu’une meilleure activité à l’autre bout de la ville.</li>
<li><strong>Une heure compatible avec ton énergie.</strong> Si tu es à plat après le travail, prends un matin de week-end. Si tes week-ends se remplissent, prends un déjeuner en semaine.</li>
<li><strong>Un coût que tu peux répéter.</strong> Une routine se paie chaque semaine. Une activité gratuite ou peu chère que tu gardes vaut mieux qu’un cours haut de gamme arrêté au bout d’un mois.</li>
</ul>
<p>Un créneau tenu est un bon début ; deux suffisent largement. Si tu es tenté de remplir toutes tes soirées, <a href="../dire-oui-aux-invitations-sans-s-epuiser/">dire oui aux invitations sans s’épuiser</a> explique pourquoi des plans moins nombreux et plus réguliers marchent mieux. Si tu travailles par roulement, <a href="../horaires-decales-vie-sociale-dubai/">horaires décalés et vie sociale à Dubaï</a> explique comment choisir un créneau autour de ton planning.</p>`,
      },
      {
        h2: 'Là où naissent les habitués',
        html: `<p>Toutes les activités ne produisent pas des visages familiers. Cherche les formats où les mêmes personnes ont une raison de revenir.</p>
<ul>
<li><strong>Un cours hebdomadaire avec le même professeur :</strong> un cours de langue, de danse, une séance d’escalade ou de yoga à heure fixe.</li>
<li><strong>Un club avec un rendez-vous fixe :</strong> les <a href="../../dubai/clubs-de-running/">clubs de running à Dubaï</a> en sont un bon exemple, puisque la plupart des groupes partent à la même heure chaque semaine.</li>
<li><strong>Une équipe ou un championnat,</strong> où l’on s’engage pour une saison.</li>
<li><strong>Un lieu ordinaire à une heure ordinaire :</strong> le même café le samedi matin, la même séance à la salle, le même jour dans un espace de coworking. Le personnel et les autres habitués te reconnaissent plus vite que tu ne le penses.</li>
</ul>
<p>Les grands événements ouverts, où le public change entièrement d’une date à l’autre, conviennent pour une soirée mais pas pour cela. Les <a href="../../dubai/activites-de-groupe/">15 activités de groupe pour rencontrer du monde à Dubaï</a> recensent des formats qui se répètent. Si rien ne convient près de chez toi, <a href="../creer-un-petit-groupe-balade-club-lecture/">créer un petit groupe hebdomadaire</a> est une routine que tu fixes toi-même. Ton immeuble compte aussi : <a href="../rencontrer-ses-voisins-dubai-immeuble-residence/">rencontrer ses voisins à Dubaï</a> montre comment les espaces communs te font recroiser les mêmes personnes.</p>`,
      },
      {
        h2: 'Comporte-toi en habitué dès la deuxième semaine',
        html: `<p>Venir, c’est l’essentiel. Quelques petites habitudes font le reste.</p>
<ul>
<li><strong>Arrive dix minutes avant et pars dix minutes après.</strong> Les conversations ont lieu en marge de l’activité, pas en plein milieu.</li>
<li><strong>Retiens un prénom à chaque fois</strong> et utilise-le la semaine suivante. Note-le si besoin.</li>
<li><strong>Dis quand tu reviens.</strong> « À mardi prochain » montre que tu fais partie du groupe, et donne aux autres quelque chose à répondre.</li>
<li><strong>Salue l’organisateur ou le professeur.</strong> Ils connaissent tout le monde et présentent volontiers ceux qu’ils voient souvent.</li>
</ul>
<p>Si ce sont les premiers mots qui coincent, <a href="../quoi-dire-pour-lancer-une-conversation-activite/">quoi dire pour lancer une conversation pendant une activité</a> donne des phrases qui marchent dans un cours ou un club.</p>`,
      },
      {
        h2: 'Si cela n’a rien donné au bout de deux mois',
        html: `<p>Laisse six à huit séances à un créneau avant de le juger. Si tu es venu aussi souvent et que tu ne reconnais toujours personne, ce n’est pas le principe qui est en cause, c’est le créneau. Vérifie trois choses : les mêmes personnes reviennent-elles vraiment, y a-t-il un moment pour parler avant ou après, et le groupe est-il assez petit pour qu’on y repère des visages ? Change de jour, de groupe ou de format, et garde l’habitude d’y aller chaque semaine.</p>
<p>Certaines semaines casseront le rythme : les déplacements, les horaires décalés, les mois d’été où beaucoup de monde s’absente. Un créneau tenu une semaine sur deux reste une routine. Préviens le groupe quand tu seras absent et quand tu reviens, pour qu’une absence ne passe pas pour un départ.</p>
<p>Si l’idée d’y retourner chaque semaine t’angoisse au-delà du simple trac, <a href="../anxiete-sociale-nouvelle-ville-petits-pas/">anxiété sociale dans une nouvelle ville</a> propose des pas plus petits, et un médecin ou un professionnel de santé mentale peut t’aider ; c’est une démarche normale.</p>`,
      },
      {
        h2: 'Du visage familier au plan en dehors de la routine',
        html: `<p>Une routine te donne des connaissances. Une amitié demande le plus souvent un pas en dehors : un café après la séance, un message dans la semaine. Quand tu as discuté trois ou quatre fois avec quelqu’un, propose quelque chose de simple, proche de ce que vous faites déjà ensemble. <a href="../connaissance-sport-cours-devenir-ami/">Faire d’une connaissance de sport ou de cours un ami</a> détaille ce pas, et <a href="../message-apres-rencontre-relancer/">relancer quelqu’un après une rencontre</a> donne le message à envoyer.</p>
<p>IRLY est une option parmi d’autres pour trouver un plan qui revient : une application pour rencontrer des personnes qui partagent tes centres d’intérêt et faire des choses ensemble dans la vraie vie, pas une application de rencontres amoureuses. Tu rejoins des communautés autour de ce que tu aimes, chacune avec son chat, et les membres créent des activités avec une date, une heure et un quartier. Elle est gratuite, sur l’App Store pour iPhone et dans le navigateur ; l’application Android arrive bientôt. Un club de sport, un cours ou un groupe de quartier peuvent jouer le même rôle. Pour la méthode complète, lis <a href="../../dubai/se-faire-des-amis/">comment se faire des amis à Dubaï</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Au bout de combien de temps une routine porte-t-elle ses fruits ?', a: 'Cela dépend du groupe et de la fréquence des rendez-vous. Compte plusieurs semaines avant que les visages deviennent familiers, et davantage avant qu’un visage familier devienne un plan en dehors de l’activité.' },
      { q: 'Une seule activité par semaine, est-ce suffisant ?', a: 'Oui, si tu la tiens. Un créneau suivi chaque semaine fait plus que trois suivis de temps en temps. N’en ajoute un deuxième que lorsque le premier est devenu automatique.' },
      { q: 'Mon emploi du temps change chaque semaine. Puis-je quand même avoir une routine ?', a: 'Choisis un groupe qui se réunit plusieurs fois par semaine et va à celle qui t’arrange, ou garde un créneau une semaine sur deux. L’important est de revenir dans le même groupe, même si le jour varie.' },
      { q: 'Aller seul dans le même café ou la même salle, est-ce vraiment utile ?', a: 'Cela peut l’être. Cela ne suffit pas à créer des amitiés, mais être reconnu par le personnel et les autres habitués fait d’un lieu un endroit à toi, et ces petits échanges sont un bon entraînement pour le reste.' },
    ],
    cta: { title: 'Un plan qui revient chaque semaine', body: 'Rejoins une communauté autour de ce que tu aimes et retrouve les mêmes personnes, en vrai.', label: 'Rejoindre une communauté' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Combien de fois se voir avant de devenir amis', path: 'fr/blog/combien-de-fois-se-voir-pour-devenir-amis/' },
      { label: 'Salle de sport ou cours : faire d’une connaissance un ami', path: 'fr/blog/connaissance-sport-cours-devenir-ami/' },
      { label: 'Créer un petit groupe : balade hebdomadaire ou club de lecture', path: 'fr/blog/creer-un-petit-groupe-balade-club-lecture/' },
      { label: 'Dire oui aux invitations sans s’épuiser', path: 'fr/blog/dire-oui-aux-invitations-sans-s-epuiser/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-birthday-abroad',
    path: 'blog/lonely-birthday-abroad/',
    city: 'Dubai',
    published: '2026-12-07',
    title: 'Lonely on Your Birthday Abroad: What to Do | IRLY',
    description: 'Lonely on your birthday abroad? How to plan the day ahead, who to invite, what to do alone and how to handle calls home without feeling worse.',
    h1: 'Lonely on your birthday abroad: what to do',
    lead: 'Decide what the day will look like a week before it comes, rather than waiting to see who remembers. Invite two or three people to something small, plan one thing you enjoy doing alone, and choose when to call home. A birthday with a plan rarely feels as empty as one left open.',
    sections: [
      {
        h2: 'Why a birthday abroad can feel heavier',
        html: `<p>Most days, being new in a city is just part of the routine. A birthday puts a spotlight on it. At home, the day organised itself: family, a dinner, friends who knew the date. Here, nothing happens unless you make it happen, and the quiet is easy to read as a verdict on your life in the city.</p>
<p>It is not one. Friendships take time to build, and in the first year many people do not yet know your date, or know you well enough to plan something. Feeling flat on the day is common and says more about timing than about you. If the feeling goes beyond the birthday, <a href="../../dubai/lonely/">what actually helps when you feel lonely in Dubai</a> covers the wider picture.</p>`,
      },
      {
        h2: 'Decide the plan a week before',
        html: `<p>The hardest version of the day is the one where you wait. Waiting turns every silent hour into a small disappointment. Deciding ahead changes the question from “will anyone do something?” to “what am I doing?”.</p>
<ul>
<li><strong>Pick the shape of the day:</strong> something with people, something alone, or both. Both often works best: a quiet morning for yourself, company in the evening.</li>
<li><strong>Look at the day of the week.</strong> If it falls on a weekday, a dinner on the weekend before or after is easier for others to join. Nothing says you must celebrate on the date itself.</li>
<li><strong>Book anything that needs booking.</strong> A table, a class, a ticket. Once it is booked, the day has a fixed point.</li>
</ul>`,
      },
      {
        h2: 'Inviting people you do not know well yet',
        html: `<p>You do not need close friends to mark the day. Colleagues you get on with, people from a class or a club, someone you have met a few times: a birthday is one of the easiest reasons to bring them together, because it explains the invitation by itself.</p>
<ul>
<li><strong>Keep it small and simple.</strong> A coffee, a brunch, a walk followed by dinner. Two or three people is enough; a big party with near-strangers is harder for everyone.</li>
<li><strong>Say it plainly.</strong> “It’s my birthday on Saturday and I’m having dinner with a couple of people, would you like to come?” is light, clear and easy to answer.</li>
<li><strong>Make it easy to say yes or no.</strong> Give the place and time, and do not ask for presents. Some people will be busy; that is about their week, not about you.</li>
</ul>
<p>If writing the message is the hard part, <a href="../follow-up-message-after-meeting-someone/">following up after meeting someone</a> has wording that works for a first invitation. The people who come may well be the start of the circle you are building; <a href="../how-often-see-someone-become-friend/">how often to see someone before they become a friend</a> explains what to do after.</p>`,
      },
      {
        h2: 'If you spend some of it alone',
        html: `<p>Time alone on your birthday does not have to feel like being left out. The difference is whether you chose it. Plan it the way you would plan a day off: a good breakfast, a walk somewhere you like, a film, a swim, something you have wanted to try. Treating yourself on purpose feels very different from waiting at home.</p>
<p>Going out alone is easier than it sounds, especially in the daytime. <a href="../../dubai/going-out-alone/">Going out alone in Dubai</a> has ideas that work for one, and if the birthday falls on a weekend, <a href="../lonely-weekends-dubai/">lonely weekends in Dubai</a> shows how to set one plan before the weekend starts.</p>`,
      },
      {
        h2: 'Birthday calls and messages from home',
        html: `<p>Messages and calls from family and old friends are part of the day, and they can comfort or sting. Watching a celebration happen without you on a screen is often harder than people expect.</p>
<ul>
<li><strong>Choose the time of the call</strong> rather than taking it whenever it comes. Time zones help: a morning call can leave the rest of the day for your plans here.</li>
<li><strong>Tell them what you are doing.</strong> Saying “I’m having dinner with people from my running club” makes it real, and reassures them.</li>
<li><strong>Limit the scrolling.</strong> Photos from home on the day can leave you lower than before. Look later, when you feel like it.</li>
</ul>
<p>The same approach works for other dates away from family; <a href="../lonely-holidays-far-from-home/">lonely during the holidays far from home</a> goes further.</p>`,
      },
      {
        h2: 'Building next year’s birthday from now',
        html: `<p>This year’s birthday shows where your social life stands today; next year’s depends on the months in between. A weekly activity with the same people is the most reliable way to have someone to invite next time: <a href="../weekly-routine-see-same-people-again/">building a routine that brings the same faces back</a> explains how. Remember other people’s birthdays too; a short message on their day is often how acquaintances become friends.</p>
<p>IRLY is one option among others for that: an app to meet people who share your interests and do things together in real life, not a dating app. You join communities around what you like, each with its own chat, and members create activities with a date, a time and a neighbourhood. It is free, on the App Store for iPhone and in the browser; the Android app is coming soon. A club, a class or a team can play the same role.</p>
<p>If low mood stays long after the day, or loneliness weighs on most days for weeks, talk to a doctor or a mental health professional; it is a normal step. If you are in danger or think about harming yourself, call the emergency services right away: 999 (police) or 998 (ambulance) in the UAE, or the local emergency number where you are.</p>`,
      },
    ],
    faq: [
      { q: 'Should I take the day off work for my birthday?', a: 'If you can and it helps, a day off gives you time for the plan you chose. If not, keep the plan for the evening or the weekend: a birthday does not have to fill the whole day to count.' },
      { q: 'Is it strange to organise my own birthday plan?', a: 'No. In many places people organise their own birthday dinner or drinks. Inviting a few people to something simple is a normal thing to do, and a birthday gives a clear reason for the invitation.' },
      { q: 'Should I tell new colleagues or acquaintances that it is my birthday?', a: 'If you feel like it, yes. A light mention is enough. It is not asking for anything, and people often appreciate being told rather than finding out later.' },
      { q: 'What if nobody I invite can come?', a: 'Keep the part of the plan that does not depend on others, and suggest one new date to the person who seemed keenest. Busy weeks happen to everyone. A dinner a few days later still counts as a celebration.' },
    ],
    cta: { title: 'Someone to invite next year', body: 'Join a community around what you like and meet the same people again, in real life.', label: 'Join a community' },
    related: [
      { label: 'What actually helps when you feel lonely in Dubai', path: 'dubai/lonely/' },
      { label: 'Lonely during the holidays far from home', path: 'blog/lonely-holidays-far-from-home/' },
      { label: 'Lonely on weekends in Dubai: one plan before it starts', path: 'blog/lonely-weekends-dubai/' },
      { label: 'Following up after meeting someone', path: 'blog/follow-up-message-after-meeting-someone/' },
      { label: 'Building a routine that brings the same faces back', path: 'blog/weekly-routine-see-same-people-again/' },
      { label: 'Going out alone in Dubai', path: 'dubai/going-out-alone/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-birthday-abroad',
    path: 'fr/blog/anniversaire-seul-a-l-etranger/',
    city: 'Dubaï',
    published: '2026-12-07',
    title: 'Anniversaire seul à l’étranger : que faire | IRLY',
    description: 'Ton anniversaire loin de chez toi, avec encore peu de monde autour : comment prévoir la journée, qui inviter, quoi faire seul et comment gérer les appels.',
    h1: 'Seul pour ton anniversaire à l’étranger : que faire',
    lead: 'Décide de ce que sera la journée une semaine avant, au lieu d’attendre de voir qui y pensera. Invite deux ou trois personnes à quelque chose de simple, prévois un moment que tu aimes passer seul, et choisis quand appeler chez toi. Un anniversaire préparé paraît rarement aussi vide qu’un anniversaire laissé au hasard.',
    sections: [
      {
        h2: 'Pourquoi un anniversaire à l’étranger pèse davantage',
        html: `<p>La plupart du temps, être nouveau dans une ville fait simplement partie du quotidien. Un anniversaire braque les projecteurs dessus. Chez toi, la journée s’organisait toute seule : la famille, un dîner, des amis qui connaissaient la date. Ici, rien ne se passe si tu ne le provoques pas, et le silence se lit facilement comme un verdict sur ta vie dans la ville.</p>
<p>Ce n’en est pas un. Les amitiés prennent du temps, et la première année, beaucoup de gens ne connaissent pas encore ta date, ou ne te connaissent pas assez pour organiser quelque chose. Se sentir à plat ce jour-là est fréquent et tient plus au moment qu’à toi. Si le sentiment dépasse l’anniversaire, <a href="../../dubai/solitude/">ce qui aide vraiment quand on se sent seul à Dubaï</a> aborde le sujet plus largement.</p>`,
      },
      {
        h2: 'Décide du programme une semaine avant',
        html: `<p>Le plus dur, c’est d’attendre. L’attente transforme chaque heure silencieuse en petite déception. Décider à l’avance change la question : on passe de « est-ce que quelqu’un va faire quelque chose ? » à « qu’est-ce que je fais ? ».</p>
<ul>
<li><strong>Choisis la forme de la journée :</strong> un moment avec d’autres, un moment seul, ou les deux. Les deux marchent souvent le mieux : une matinée tranquille pour toi, de la compagnie le soir.</li>
<li><strong>Regarde le jour de la semaine.</strong> S’il tombe en semaine, un dîner le week-end d’avant ou d’après est plus facile à rejoindre pour les autres. Rien n’oblige à fêter le jour même.</li>
<li><strong>Réserve ce qui doit l’être.</strong> Une table, un cours, une place. Une fois réservé, la journée a un point fixe.</li>
</ul>`,
      },
      {
        h2: 'Inviter des personnes que tu connais encore peu',
        html: `<p>Pas besoin d’amis proches pour marquer le coup. Des collègues avec qui tu t’entends bien, des personnes d’un cours ou d’un club, quelqu’un croisé plusieurs fois : un anniversaire est l’une des raisons les plus simples de les réunir, parce qu’il explique l’invitation à lui seul.</p>
<ul>
<li><strong>Reste simple et en petit comité.</strong> Un café, un brunch, une balade suivie d’un dîner. Deux ou trois personnes suffisent ; une grande fête avec des quasi-inconnus est plus difficile pour tout le monde.</li>
<li><strong>Dis-le simplement.</strong> « C’est mon anniversaire samedi, je dîne avec deux ou trois personnes, ça te dit de venir ? » est léger, clair et facile à accepter ou à décliner.</li>
<li><strong>Facilite le oui comme le non.</strong> Donne le lieu et l’heure, et ne demande pas de cadeau. Certains seront pris : cela tient à leur semaine, pas à toi.</li>
</ul>
<p>Si c’est le message qui coince, <a href="../message-apres-rencontre-relancer/">relancer quelqu’un après une rencontre</a> propose des formulations qui marchent pour une première invitation. Les personnes qui viendront seront peut-être le début du cercle que tu construis ; <a href="../combien-de-fois-se-voir-pour-devenir-amis/">combien de fois se voir avant de devenir amis</a> explique la suite.</p>`,
      },
      {
        h2: 'Si tu en passes une partie seul',
        html: `<p>Un moment seul le jour de ton anniversaire n’a pas à ressembler à un oubli. Toute la différence, c’est de l’avoir choisi. Prépare-le comme un jour de congé : un bon petit-déjeuner, une balade dans un endroit que tu aimes, un film, une baignade, une chose que tu voulais essayer. Se faire plaisir volontairement n’a rien à voir avec attendre chez soi.</p>
<p>Sortir seul est plus simple qu’il n’y paraît, surtout en journée. <a href="../../dubai/sortir-seul/">Sortir seul à Dubaï</a> donne des idées pour une personne, et si l’anniversaire tombe un week-end, <a href="../week-end-seul-dubai/">seul le week-end à Dubaï</a> montre comment fixer un plan avant que le week-end commence.</p>`,
      },
      {
        h2: 'Les appels et messages de chez toi ce jour-là',
        html: `<p>Les messages et les appels de la famille et des anciens amis font partie de la journée, et ils peuvent réconforter comme faire mal. Voir une fête se dérouler sans toi sur un écran est souvent plus difficile qu’on ne l’imagine.</p>
<ul>
<li><strong>Choisis l’heure de l’appel</strong> plutôt que de décrocher n’importe quand. Le décalage horaire aide : un appel le matin laisse le reste de la journée à tes plans d’ici.</li>
<li><strong>Raconte ce que tu fais.</strong> Dire « je dîne avec des gens de mon club de course » rend ta journée concrète, et rassure tes proches.</li>
<li><strong>Évite de faire défiler les réseaux.</strong> Les photos de chez toi le jour même peuvent te miner davantage. Regarde-les plus tard, quand tu en as envie.</li>
</ul>
<p>La même approche vaut pour les autres dates loin de la famille ; <a href="../seul-pendant-les-fetes-loin-de-chez-soi/">seul pendant les fêtes loin de chez toi</a> va plus loin.</p>`,
      },
      {
        h2: 'Préparer l’anniversaire de l’an prochain dès maintenant',
        html: `<p>L’anniversaire de cette année montre où en est ta vie sociale aujourd’hui ; celui de l’an prochain dépend des mois qui viennent. Une activité hebdomadaire avec les mêmes personnes est le moyen le plus sûr d’avoir quelqu’un à inviter la prochaine fois : <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">construire une routine qui te fait revoir les mêmes visages</a> explique comment. Pense aussi aux anniversaires des autres : un petit message le jour J est souvent ce qui transforme une connaissance en ami.</p>
<p>IRLY est une option parmi d’autres pour cela : une application pour rencontrer des personnes qui partagent tes centres d’intérêt et faire des choses ensemble dans la vraie vie, pas une application de rencontres amoureuses. Tu rejoins des communautés autour de ce que tu aimes, chacune avec son chat, et les membres créent des activités avec une date, une heure et un quartier. Elle est gratuite, sur l’App Store pour iPhone et dans le navigateur ; l’application Android arrive bientôt. Un club, un cours ou une équipe peuvent jouer le même rôle.</p>
<p>Si le moral reste bas longtemps après la journée, ou si la solitude pèse presque tous les jours depuis des semaines, parles-en à un médecin ou à un professionnel de santé mentale : c’est une démarche normale. Si tu es en danger ou si tu penses à te faire du mal, appelle tout de suite les secours : le 999 (police) ou le 998 (ambulance) aux Émirats, ou le numéro d’urgence local là où tu es.</p>`,
      },
    ],
    faq: [
      { q: 'Faut-il poser un jour de congé pour mon anniversaire ?', a: 'Si tu le peux et que cela t’aide, un jour de congé te laisse du temps pour le programme choisi. Sinon, garde-le pour le soir ou le week-end : un anniversaire n’a pas besoin d’occuper toute la journée pour compter.' },
      { q: 'Est-ce bizarre d’organiser moi-même mon anniversaire ?', a: 'Non. Dans beaucoup de pays, on organise soi-même son dîner ou son verre d’anniversaire. Inviter quelques personnes à quelque chose de simple est tout à fait normal, et l’anniversaire donne une raison claire à l’invitation.' },
      { q: 'Faut-il dire à de nouveaux collègues ou connaissances que c’est mon anniversaire ?', a: 'Si tu en as envie, oui. Une simple mention suffit. Ce n’est pas une demande, et les gens préfèrent souvent être prévenus plutôt que de l’apprendre après.' },
      { q: 'Et si personne parmi les invités ne peut venir ?', a: 'Garde la partie du programme qui ne dépend pas des autres, et propose une nouvelle date à la personne qui semblait la plus partante. Tout le monde a des semaines chargées. Un dîner quelques jours plus tard reste une fête.' },
    ],
    cta: { title: 'Quelqu’un à inviter l’an prochain', body: 'Rejoins une communauté autour de ce que tu aimes et retrouve les mêmes personnes, en vrai.', label: 'Rejoindre une communauté' },
    related: [
      { label: 'Ce qui aide vraiment quand on se sent seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Seul pendant les fêtes loin de chez toi', path: 'fr/blog/seul-pendant-les-fetes-loin-de-chez-soi/' },
      { label: 'Seul le week-end à Dubaï : un plan avant qu’il commence', path: 'fr/blog/week-end-seul-dubai/' },
      { label: 'Relancer quelqu’un après une rencontre', path: 'fr/blog/message-apres-rencontre-relancer/' },
      { label: 'Construire une routine qui te fait revoir les mêmes visages', path: 'fr/blog/routine-hebdomadaire-revoir-les-memes-personnes/' },
      { label: 'Sortir seul à Dubaï', path: 'fr/dubai/sortir-seul/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-meet-neighbours',
    path: 'blog/meet-neighbours-building-community-dubai/',
    city: 'Dubai',
    published: '2026-12-09',
    title: 'Meeting Neighbours in Your Dubai Building or Community | IRLY',
    description: 'How to meet your neighbours in a Dubai tower or community: where you already cross paths, what to say, small plans that work, and what to keep private.',
    h1: 'Meeting neighbours in your Dubai building or community',
    lead: 'Start with the places you already share: the lift, the gym, the pool, the dog walk, the school run. Say hello to the same people more than once, then suggest one small, easy plan nearby. Neighbours become friends through repetition and proximity, not through one big introduction.',
    sections: [
      {
        h2: 'Why neighbours are worth the effort',
        html: `<p>In many Dubai towers and communities, people live a few metres apart for years without knowing each other’s names. People move often, schedules differ and most social life happens elsewhere. Yet neighbours have one thing no other group has: you see them without planning to. That is the ingredient friendships need most. A person you pass three times a week becomes familiar without either of you trying, and familiar people are the easiest to invite. Neighbours are also the ones who can water a plant, lend a charger or notice when you have been ill.</p>`,
      },
      {
        h2: 'Where you already cross paths',
        html: `<ul>
<li><strong>The lift and the lobby.</strong> Short, repeated and unavoidable. A greeting here is the first step, not a waste.</li>
<li><strong>The building gym or pool.</strong> Going at the same time each week puts the same faces in front of you; <a href="../weekly-routine-see-same-people-again/">a routine that brings the same faces back</a> explains why that matters.</li>
<li><strong>Dog walks and play areas.</strong> A dog or a child gives you an obvious, low-pressure reason to talk. If you are bringing up children on your own, <a href="../single-parent-make-friends-dubai/">making friends as a single parent</a> builds on this.</li>
<li><strong>The residents’ group chat,</strong> if your building or community has one. Mostly practical messages, but it is where people first see your name.</li>
<li><strong>Deliveries, parking and the building shop:</strong> small moments that repeat.</li>
</ul>
<p>Pick one or two of these and be there regularly. Showing up at the same hour is more useful than trying every shared space once. Outside the building, <a href="../volunteering-meet-people-dubai/">volunteering in Dubai</a> works the same way: the same people, at the same time, around a shared task. If you have a baby, our guide for <a href="../new-parents-make-friends-dubai/">new parents in Dubai</a> has ideas for meeting other parents nearby.</p>`,
      },
      {
        h2: 'From hello to a first conversation',
        html: `<p>The jump from a nod to a conversation is smaller than it feels. A question about the place you share works best because it needs no context: “Do you know if the pool is open late on Fridays?”, “Is your dog friendly? Mine is still nervous.”, “I’ve just moved to the fourteenth floor. How long have you been here?” Say your first name early and use theirs the next time you meet. Most people find it a relief that someone else spoke first. For more openers that do not feel forced, read <a href="../what-to-say-start-conversation-activity/">what to say to start a conversation at an activity</a>.</p>`,
      },
      {
        h2: 'Small plans that suit neighbours',
        html: `<p>Once you have spoken a few times, suggest something easy, close and short. Proximity is the advantage, so use it:</p>
<ul>
<li>a coffee downstairs or at the café on the corner;</li>
<li>an evening walk around the community, or a weekend walk with the dogs;</li>
<li>a shared session at the building gym or a swim at the same time;</li>
<li>a small gathering in a shared space, if the building allows it, where each person brings something.</li>
</ul>
<p>Invite two or three people rather than one if a one-to-one plan feels too much at first. If the same group keeps coming, you can make it a fixed slot; <a href="../start-small-group-weekly-walk-book-club/">how to start a small group yourself</a> shows how. Check your building’s rules before booking a shared room or putting a notice in the lobby.</p>`,
      },
      {
        h2: 'Keep it comfortable for everyone',
        html: `<p>Living next door changes the stakes a little: you will keep seeing each other whatever happens. Go at a pace that leaves room to step back. Meet in shared or public spaces before inviting anyone into your home, and do not post your flat number or your daily routine in a group chat or a public profile. If someone does not take up an invitation, keep greeting them as before; a neighbour who stays an acquaintance is still worth having. If a neighbour makes you uncomfortable, talk to your building management rather than handling it alone.</p>`,
      },
      {
        h2: 'When the building is quiet',
        html: `<p>Some buildings stay quiet however friendly you are: short lets, long working hours, people away all summer. Do not read it as a judgement on you. Keep the greetings going and add one regular plan outside the building, such as a class, a sport or a group that meets every week. One option is IRLY, an app to meet people who share your interests and do things together in real life: you can join communities or create an activity and choose who can see it. For the wider picture, read <a href="../../dubai/make-friends/">how to make friends in Dubai</a>, <a href="../how-often-see-someone-become-friend/">how often to see someone before they become a friend</a> and, if the quiet starts to weigh on you, <a href="../../dubai/lonely/">what actually helps when you feel lonely in Dubai</a>. If that weight is there most days, talking to a doctor or a mental health professional is a normal step.</p>`,
      },
    ],
    faq: [
      { q: 'Is it strange to knock on a neighbour’s door to say hello?', a: 'It can feel abrupt in a tower. A greeting in the lift, the lobby or the gym is easier for both sides. Keep the door for when you already know each other a little.' },
      { q: 'What if my neighbours never seem to be around?', a: 'In some buildings people travel a lot or work late. Try the shared spaces at different times, such as weekend mornings, and build a regular plan outside the building in the meantime.' },
      { q: 'Should I join the residents’ group chat?', a: 'Yes, if there is one. Keep your messages practical and friendly at first. It helps people link your name to your face, but avoid sharing personal details there.' },
      { q: 'How do I invite a neighbour without making it awkward if they say no?', a: 'Make the plan small and open: “A few of us are walking the dogs on Saturday at eight, join if you like.” A light invitation is easy to decline and easy to accept next time.' },
    ],
    cta: { title: 'Want to see the same people more often?', body: 'Join a community around what you like, or create an activity near you, and meet people in real life.', label: 'Find my people' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Building a routine that brings the same faces back', path: 'blog/weekly-routine-see-same-people-again/' },
      { label: 'How to start a small group yourself', path: 'blog/start-small-group-weekly-walk-book-club/' },
      { label: 'What to say to start a conversation at an activity', path: 'blog/what-to-say-start-conversation-activity/' },
      { label: 'Free social activities in Dubai', path: 'dubai/free-social-activities/' },
      { label: 'Making friends in Dubai in your 40s and 50s', path: 'blog/make-friends-dubai-40s-50s/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-meet-neighbours',
    path: 'fr/blog/rencontrer-ses-voisins-dubai-immeuble-residence/',
    city: 'Dubaï',
    published: '2026-12-09',
    title: 'Rencontrer ses voisins à Dubaï : immeuble et résidence | IRLY',
    description: 'Comment rencontrer tes voisins dans une tour ou une résidence à Dubaï : où vous vous croisez déjà, quoi dire, de petits plans simples et ce qui reste privé.',
    h1: 'Rencontrer tes voisins à Dubaï, dans ton immeuble ou ta résidence',
    lead: 'Commence par les lieux que vous partagez déjà : l’ascenseur, la salle de sport, la piscine, la promenade du chien, la sortie de l’école. Dis bonjour aux mêmes personnes plus d’une fois, puis propose un petit plan simple, tout près. Les voisins deviennent des amis par la répétition et la proximité, pas grâce à une grande présentation.',
    sections: [
      {
        h2: 'Pourquoi les voisins valent l’effort',
        html: `<p>Dans beaucoup de tours et de résidences à Dubaï, des gens vivent à quelques mètres les uns des autres pendant des années sans connaître leurs prénoms. Les gens déménagent souvent, les horaires diffèrent et la vie sociale se passe surtout ailleurs. Pourtant, les voisins ont un atout qu’aucun autre groupe n’a : tu les vois sans rien organiser. C’est l’ingrédient dont une amitié a le plus besoin. Une personne croisée trois fois par semaine devient familière sans effort, et les gens qu’on connaît de vue sont les plus faciles à inviter. Les voisins sont aussi ceux qui peuvent arroser une plante, prêter un chargeur ou remarquer que tu as été malade.</p>`,
      },
      {
        h2: 'Là où vous vous croisez déjà',
        html: `<ul>
<li><strong>L’ascenseur et le hall.</strong> Des moments courts, répétés, inévitables : un bonjour ici est déjà un premier pas.</li>
<li><strong>La salle de sport ou la piscine de l’immeuble.</strong> Y aller à la même heure chaque semaine te fait recroiser les mêmes visages ; <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">une routine qui te fait revoir les mêmes visages</a> explique pourquoi c’est important.</li>
<li><strong>Les promenades de chiens et les aires de jeux.</strong> Un chien ou un enfant donne une raison évidente et sans pression de parler. Si tu élèves tes enfants seul ou seule, <a href="../parent-solo-se-faire-des-amis-dubai/">se faire des amis quand on est parent solo</a> part de là.</li>
<li><strong>Le groupe de discussion des résidents,</strong> si ton immeuble ou ta résidence en a un. Surtout des messages pratiques, mais c’est là que les gens découvrent ton prénom.</li>
<li><strong>Les livraisons, le parking, la supérette de l’immeuble :</strong> de petits moments qui se répètent.</li>
</ul>
<p>Choisis-en un ou deux et sois-y régulièrement. Venir à la même heure t’apportera plus qu’essayer chaque espace commun une seule fois. En dehors de l’immeuble, <a href="../benevolat-rencontrer-du-monde-dubai/">le bénévolat à Dubaï</a> fonctionne de la même façon : les mêmes personnes, à la même heure, autour d’une tâche commune. Si tu as un bébé, notre guide pour <a href="../jeunes-parents-se-faire-des-amis-dubai/">les jeunes parents à Dubaï</a> donne des idées pour rencontrer d’autres parents près de chez toi.</p>`,
      },
      {
        h2: 'Du bonjour à une première conversation',
        html: `<p>Le saut entre un signe de tête et une conversation est plus petit qu’il n’y paraît. Une question sur le lieu que vous partagez marche le mieux, parce qu’elle n’a besoin d’aucun contexte : « Tu sais si la piscine est ouverte tard le vendredi ? », « Il est gentil, ton chien ? Le mien est encore craintif. », « Je viens d’emménager au quatorzième, tu es là depuis longtemps ? ». Dis ton prénom tôt et utilise le sien la fois suivante. La plupart des gens sont soulagés que quelqu’un parle en premier. Pour d’autres idées d’accroche, lis <a href="../quoi-dire-pour-lancer-une-conversation-activite/">quoi dire pour lancer une conversation pendant une activité</a>.</p>`,
      },
      {
        h2: 'De petits plans faits pour les voisins',
        html: `<p>Une fois que vous avez parlé plusieurs fois, propose quelque chose de simple, proche et court. La proximité est ton atout, sers-t’en :</p>
<ul>
<li>un café en bas de l’immeuble ou au coin de la rue ;</li>
<li>une balade le soir dans la résidence, ou le week-end avec les chiens ;</li>
<li>une séance ensemble à la salle de l’immeuble, ou une baignade à la même heure ;</li>
<li>une petite rencontre dans un espace commun, si l’immeuble le permet, où chacun apporte quelque chose.</li>
</ul>
<p>Invite deux ou trois personnes plutôt qu’une si un tête-à-tête te paraît trop au début. Si le même petit groupe revient, tu peux en faire un créneau fixe ; <a href="../creer-un-petit-groupe-balade-club-lecture/">créer ton propre petit groupe</a> explique comment. Vérifie le règlement de ton immeuble avant de réserver une salle commune ou de mettre une affiche dans le hall.</p>`,
      },
      {
        h2: 'Garder les choses confortables pour tout le monde',
        html: `<p>Habiter à côté change un peu la donne : vous continuerez à vous croiser quoi qu’il arrive. Avance à un rythme qui laisse de la marge. Privilégie les espaces communs ou publics avant d’inviter quelqu’un chez toi, et ne publie ni ton numéro d’appartement ni tes habitudes dans un groupe de discussion ou un profil public. Si quelqu’un ne donne pas suite à une invitation, continue de le saluer comme avant : un voisin qui reste une connaissance, c’est déjà bien. Si un voisin te met mal à l’aise, parles-en à la gestion de l’immeuble plutôt que de régler ça de ton côté.</p>`,
      },
      {
        h2: 'Quand l’immeuble reste calme',
        html: `<p>Certains immeubles restent calmes, même si tu es très sympathique : locations courtes, longues journées de travail, gens absents tout l’été. N’y vois pas un jugement sur toi. Continue les bonjours et ajoute un plan régulier en dehors de l’immeuble, comme un cours, un sport ou un groupe qui se retrouve chaque semaine. Option possible : IRLY, une application pour rencontrer des gens qui partagent tes centres d’intérêt et faire des choses ensemble en vrai, où tu peux rejoindre des communautés ou créer une activité et choisir qui peut la voir. Pour aller plus loin, lis <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a>, <a href="../combien-de-fois-se-voir-pour-devenir-amis/">combien de fois se voir avant de devenir amis</a> et, si le calme commence à te peser, <a href="../../dubai/solitude/">ce qui aide vraiment quand on se sent seul à Dubaï</a>. Si ce poids est là presque tous les jours, en parler à un médecin ou à un professionnel de santé mentale est une démarche normale.</p>`,
      },
    ],
    faq: [
      { q: 'Est-ce bizarre de frapper chez un voisin pour dire bonjour ?', a: 'Dans une tour, ça peut paraître brusque. Un bonjour dans l’ascenseur, le hall ou la salle de sport est plus facile pour tout le monde. Garde la porte pour quand vous vous connaissez déjà un peu.' },
      { q: 'Et si mes voisins ne sont jamais là ?', a: 'Dans certains immeubles, les gens voyagent beaucoup ou travaillent tard. Essaie les espaces communs à d’autres moments, comme le matin le week-end, et prévois en parallèle un plan régulier ailleurs.' },
      { q: 'Faut-il rejoindre le groupe de discussion des résidents ?', a: 'Oui, s’il existe. Garde des messages pratiques et aimables au début. Ça aide les gens à associer ton prénom à ton visage, mais évite d’y partager des détails personnels.' },
      { q: 'Comment inviter un voisin sans gêne s’il dit non ?', a: 'Propose un plan petit et ouvert : « On promène les chiens à quelques-uns samedi à huit heures, viens si tu veux. » Une invitation légère se refuse facilement, et s’accepte facilement la fois suivante.' },
    ],
    cta: { title: 'Envie de revoir les mêmes personnes plus souvent ?', body: 'Rejoins une communauté autour de ce que tu aimes, ou crée une activité près de chez toi, et rencontre des gens en vrai.', label: 'Trouver mes gens' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Construire une routine qui te fait revoir les mêmes visages', path: 'fr/blog/routine-hebdomadaire-revoir-les-memes-personnes/' },
      { label: 'Créer ton propre petit groupe', path: 'fr/blog/creer-un-petit-groupe-balade-club-lecture/' },
      { label: 'Quoi dire pour lancer une conversation', path: 'fr/blog/quoi-dire-pour-lancer-une-conversation-activite/' },
      { label: 'Activités gratuites à Dubaï', path: 'fr/dubai/activites-gratuites/' },
      { label: 'Se faire des amis à Dubaï après 40 ans', path: 'fr/blog/se-faire-des-amis-dubai-40-50-ans/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-volunteering-meet-people',
    path: 'blog/volunteering-meet-people-dubai/',
    city: 'Dubai',
    published: '2026-12-11',
    title: 'Volunteering in Dubai to Meet People: How to Start | IRLY',
    description: 'Volunteering in Dubai to meet people: where to find a role, why a regular shift beats a one-off day, and how to turn teammates into friends.',
    h1: 'Volunteering in Dubai to meet people',
    lead: 'Volunteering works for meeting people because you spend a few hours next to the same team with a shared task, so conversation comes without effort. Choose a cause you care about, ask for a regular role rather than a single day, and suggest a coffee with your teammates after a few shifts.',
    sections: [
      {
        h2: 'Why volunteering makes conversation easy',
        html: `<p>Most ways of meeting people ask you to make conversation out of nothing. Volunteering gives you something to do with your hands and a reason to talk: who carries what, where the next box goes, how the morning went. People who volunteer for the same cause also tend to share at least one value with you, which is a better start than a shared table at a networking event. And because the task comes first, nobody is judging how interesting you are in the first ten minutes. For people who find small talk tiring, that alone makes a difference; our guide on <a href="../introvert-make-friends-dubai/">making friends as an introvert</a> goes further.</p>`,
      },
      {
        h2: 'Where to find a role',
        html: `<ul>
<li><strong>The national volunteering platform.</strong> The UAE has one, volunteers.ae, where organisations list opportunities you can apply for.</li>
<li><strong>Charities and community groups</strong> you already know of, including those linked to your community, language or faith. Many welcome regular helpers even if they do not advertise it.</li>
<li><strong>Environmental projects</strong> such as beach and park clean-ups, which often take newcomers and need no experience.</li>
<li><strong>Your workplace.</strong> Some employers organise volunteering days; ask whether a team does it regularly.</li>
<li><strong>Schools and parents’ groups,</strong> if you have children: helping at events puts you in touch with other parents quickly.</li>
</ul>
<p>Check what each organisation asks of volunteers before you commit, such as an application, a short briefing or a minimum number of hours.</p>`,
      },
      {
        h2: 'A regular shift beats a one-off day',
        html: `<p>A single big volunteering day feels good and rarely leads to a friendship: you meet dozens of people once and remember none of them. What builds friendships is seeing the same faces again and again. If you can, choose a role that repeats, such as the same morning every week or the same event every month, and stay with one team rather than moving around. After three or four shifts you will know a few names, and they will know yours. <a href="../weekly-routine-see-same-people-again/">A routine that brings the same faces back</a> explains why repetition matters more than the number of people you meet.</p>`,
      },
      {
        h2: 'From teammates to friends',
        html: `<p>The shift ends, everyone goes home, and the friendship stays at hello unless someone suggests more. Make the step small and close to the activity: “A few of us are getting a coffee after, want to come?” or “Same time next week? We could grab breakfast before.” Ask for a number or join the team’s group chat if there is one, then send a short message after the next shift. Keep the cause at the centre at first; plans away from volunteering come naturally once you have shared a few mornings. If you are unsure what to write, read <a href="../follow-up-message-after-meeting-someone/">a simple follow-up message after meeting someone</a>.</p>`,
      },
      {
        h2: 'Choosing what suits you',
        html: `<p>Pick something you would do even if you met nobody: that is what keeps you going back when motivation drops. Think about your time honestly; a modest commitment you keep is worth more than an ambitious one you drop after a month. Mornings at weekends suit people with office jobs; weekday slots suit people with more free time, and are often a good way to meet others in the same situation. If you have a skill people often need, such as languages, design, accounting or teaching, mention it: skilled roles tend to be regular and put you in a small, steady team. If a role turns out not to suit you, say so to the organisers and try another; it is normal to need a couple of attempts. For other free ideas, see <a href="../../dubai/free-social-activities/">free social activities in Dubai</a>. Students and interns will find more ideas for a short stay in <a href="../make-friends-dubai-student-intern/">making friends as a student or intern</a>.</p>`,
      },
      {
        h2: 'Alongside volunteering',
        html: `<p>Volunteering is one regular activity among others, and it works best combined with one more, such as a sport, a class or a group that meets around something you enjoy. One option is IRLY, an app to meet people who share your interests and do things together in real life: you can join communities or create an activity, for example a breakfast after the shift for your team. For the wider picture, read <a href="../../dubai/make-friends/">how to make friends in Dubai</a> and our list of <a href="../../dubai/group-activities/">group activities to meet people</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Do I need experience to volunteer in Dubai?', a: 'Not for most roles. Clean-ups, events and sorting donations usually need no experience, and organisers explain what to do. Some roles, for example with children, ask for more.' },
      { q: 'Can I go with a friend or my partner?', a: 'Yes, and it can make the first shift easier. Make a point of talking to the rest of the team too: if you only stay with the person you came with, you leave without knowing anyone new.' },
      { q: 'Can I volunteer if I do not speak Arabic?', a: 'Many roles work in English, and some groups use other languages too. Ask the organisation which language its teams use before you apply.' },
      { q: 'What if I feel nervous about the first shift?', a: 'That is normal. Arrive a few minutes early, introduce yourself to the organiser and ask for a simple task: having something to do takes the pressure off. If nervousness regularly stops you from going out at all, talking to a doctor or a mental health professional can help.' },
    ],
    cta: { title: 'Want to see the same people again?', body: 'Join a community around what you care about, or create an activity near you, and meet people in real life.', label: 'Find my people' },
    related: [
      { label: 'Free social activities in Dubai', path: 'dubai/free-social-activities/' },
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: '15 group activities to meet people in Dubai', path: 'dubai/group-activities/' },
      { label: 'Building a routine that brings the same faces back', path: 'blog/weekly-routine-see-same-people-again/' },
      { label: 'Making friends in Dubai as an introvert', path: 'blog/introvert-make-friends-dubai/' },
      { label: 'Meeting neighbours in your building or community', path: 'blog/meet-neighbours-building-community-dubai/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-volunteering-meet-people',
    path: 'fr/blog/benevolat-rencontrer-du-monde-dubai/',
    city: 'Dubaï',
    published: '2026-12-11',
    title: 'Bénévolat à Dubaï pour rencontrer du monde | IRLY',
    description: 'Le bénévolat à Dubaï pour rencontrer du monde : où trouver une mission, pourquoi la régularité compte, et comment passer d’équipier à ami.',
    h1: 'Faire du bénévolat à Dubaï pour rencontrer du monde',
    lead: 'Le bénévolat aide à rencontrer du monde parce que tu passes quelques heures avec la même équipe autour d’une tâche commune : la conversation vient toute seule. Choisis une cause qui te tient à cœur, demande un rôle régulier plutôt qu’une seule journée, et propose un café à ton équipe après quelques sessions.',
    sections: [
      {
        h2: 'Pourquoi le bénévolat facilite la conversation',
        html: `<p>La plupart des façons de rencontrer du monde demandent de lancer la conversation à partir de rien. Le bénévolat te donne quelque chose à faire de tes mains et une raison de parler : qui porte quoi, où va le prochain carton, comment s’est passée la matinée. Les gens qui s’engagent pour la même cause partagent aussi au moins une valeur avec toi, ce qui est un meilleur départ qu’une table commune dans un événement de networking. Et comme la tâche passe en premier, personne ne se demande, dans les dix premières minutes, si tu es intéressant. Si les conversations de convenance te fatiguent, ça aide beaucoup ; notre article <a href="../introverti-se-faire-des-amis-dubai/">se faire des amis quand on est introverti</a> va plus loin.</p>`,
      },
      {
        h2: 'Où trouver une mission',
        html: `<ul>
<li><strong>La plateforme nationale de bénévolat.</strong> Les Émirats en ont une, volunteers.ae, où les organisations publient des missions auxquelles tu peux postuler.</li>
<li><strong>Les associations et groupes locaux</strong> que tu connais déjà, y compris ceux liés à ta communauté, ta langue ou ta religion. Beaucoup accueillent des bénévoles réguliers même s’ils ne l’annoncent pas.</li>
<li><strong>Les projets pour l’environnement,</strong> comme le nettoyage de plages ou de parcs, qui prennent souvent des nouveaux venus et ne demandent aucune expérience.</li>
<li><strong>Ton travail.</strong> Certains employeurs organisent des journées de bénévolat ; demande si une équipe le fait régulièrement.</li>
<li><strong>Les écoles et groupes de parents,</strong> si tu as des enfants : aider pendant les événements te met vite en contact avec d’autres parents.</li>
</ul>
<p>Vérifie ce que chaque organisation demande avant de t’engager : un formulaire, une courte séance d’accueil ou un nombre minimum d’heures.</p>`,
      },
      {
        h2: 'Mieux vaut un créneau régulier qu’une grande journée',
        html: `<p>Une grande journée de bénévolat fait du bien, mais mène rarement à une amitié : tu croises des dizaines de personnes une fois et n’en retiens aucune. Ce qui construit une amitié, c’est de revoir les mêmes visages encore et encore. Si tu peux, choisis un rôle qui se répète, comme le même matin chaque semaine ou le même événement chaque mois, et reste avec une seule équipe plutôt que de changer. Après trois ou quatre sessions, tu connaîtras quelques prénoms, et on connaîtra le tien. <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">Une routine qui te fait revoir les mêmes visages</a> explique pourquoi la répétition compte plus que le nombre de gens rencontrés.</p>`,
      },
      {
        h2: 'D’équipier à ami',
        html: `<p>La session se termine, chacun rentre chez soi, et la relation en reste au bonjour si personne ne propose plus. Fais un petit pas, proche de l’activité : « On va prendre un café après à quelques-uns, tu viens ? » ou « Même heure la semaine prochaine ? On pourrait prendre un petit-déjeuner avant. » Demande un numéro ou rejoins le groupe de discussion de l’équipe s’il existe, puis envoie un court message après la session suivante. Garde la cause au centre au début ; les plans en dehors du bénévolat viennent naturellement après quelques matinées partagées. Si tu ne sais pas quoi écrire, lis <a href="../message-apres-rencontre-relancer/">un message simple pour relancer après une rencontre</a>.</p>`,
      },
      {
        h2: 'Choisir ce qui te convient',
        html: `<p>Choisis quelque chose que tu ferais même sans rencontrer personne : c’est ce qui te fera revenir quand la motivation baisse. Sois honnête sur ton temps ; un petit engagement que tu tiens vaut plus qu’un grand que tu abandonnes au bout d’un mois. Les matinées du week-end conviennent à ceux qui travaillent au bureau ; les créneaux en semaine conviennent à ceux qui ont plus de temps libre, et permettent souvent de rencontrer des gens dans la même situation. Si tu as une compétence souvent recherchée, comme les langues, le graphisme, la comptabilité ou l’enseignement, dis-le : ces rôles sont souvent réguliers et te placent dans une petite équipe stable. Si un rôle ne te va pas, dis-le aux organisateurs et essaie-en un autre : il est normal de devoir s’y reprendre à deux fois. Pour d’autres idées gratuites, jette un œil aux <a href="../../dubai/activites-gratuites/">activités gratuites pour rencontrer du monde à Dubaï</a>. Étudiant ou stagiaire, tu trouveras d’autres idées pour un séjour court dans <a href="../se-faire-des-amis-dubai-etudiant-stagiaire/">se faire des amis quand on est étudiant ou stagiaire</a>.</p>`,
      },
      {
        h2: 'À côté du bénévolat',
        html: `<p>Le bénévolat est une activité régulière parmi d’autres, et il marche mieux combiné à une autre, comme un sport, un cours ou un groupe qui se retrouve autour de quelque chose que tu aimes. IRLY est une possibilité : une application pour rencontrer des gens qui partagent tes centres d’intérêt et faire des choses ensemble en vrai, où tu peux rejoindre des communautés ou créer une activité, par exemple un petit-déjeuner après la session pour ton équipe. Pour aller plus loin, lis <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> et notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe pour rencontrer du monde</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Faut-il de l’expérience pour faire du bénévolat à Dubaï ?', a: 'Pas pour la plupart des rôles. Nettoyages, événements et tri de dons ne demandent en général aucune expérience, et les organisateurs expliquent quoi faire. Certains rôles, par exemple avec des enfants, demandent davantage.' },
      { q: 'Je peux y aller avec un ami ou mon partenaire ?', a: 'Oui, et ça peut rendre la première session plus simple. Pense quand même à parler au reste de l’équipe : si tu restes seulement avec la personne avec qui tu es venu, tu repars sans connaître personne de nouveau.' },
      { q: 'Peut-on faire du bénévolat sans parler arabe ?', a: 'Beaucoup de rôles se font en anglais, et certains groupes utilisent aussi d’autres langues. Demande à l’organisation dans quelle langue travaillent ses équipes avant de postuler.' },
      { q: 'Et si j’appréhende la première session ?', a: 'C’est normal. Arrive quelques minutes en avance, présente-toi à l’organisateur et demande une tâche simple : avoir quelque chose à faire enlève de la pression. Si l’appréhension t’empêche régulièrement de sortir, en parler à un médecin ou à un professionnel de santé mentale peut aider.' },
    ],
    cta: { title: 'Envie de revoir les mêmes personnes ?', body: 'Rejoins une communauté autour de ce qui te tient à cœur, ou crée une activité près de chez toi, et rencontre des gens en vrai.', label: 'Trouver mes gens' },
    related: [
      { label: 'Activités gratuites à Dubaï', path: 'fr/dubai/activites-gratuites/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: '15 activités de groupe pour rencontrer du monde à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Construire une routine qui te fait revoir les mêmes visages', path: 'fr/blog/routine-hebdomadaire-revoir-les-memes-personnes/' },
      { label: 'Se faire des amis à Dubaï quand on est introverti', path: 'fr/blog/introverti-se-faire-des-amis-dubai/' },
      { label: 'Rencontrer ses voisins à Dubaï', path: 'fr/blog/rencontrer-ses-voisins-dubai-immeuble-residence/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-six-months-no-friends',
    path: 'blog/still-no-friends-after-6-months-dubai/',
    city: 'Dubai',
    published: '2026-12-14',
    title: 'No Friends After 6 Months in Dubai? What to Change | IRLY',
    description: 'Six months in Dubai and still no real friends? Why it happens to many newcomers, how to look at your last months honestly, and what to change now.',
    h1: 'Six months in Dubai and still no friends',
    lead: 'If you have been in Dubai for six months and still have nobody to call on a free evening, it does not mean something is wrong with you. It usually means you have met many people once and few people often. The fix is to choose one or two regular things, keep going back, and be the one who suggests the second meeting.',
    sections: [
      {
        h2: 'Why it takes longer than you expected',
        html: `<p>The first months in a new city go on things that do not build friendships: a visa, a flat, a new job, learning the roads. By the time you have energy to spare, the people you met in week two have their own routines. Dubai also has a lot of one-off events, and they make a calendar feel full without bringing anyone back into your life. A friendship needs repeated, easy time with the same person, and that is the part most newcomers never get to. Our guide on <a href="../how-often-see-someone-become-friend/">how often you need to see someone before they become a friend</a> explains why the count matters more than the first impression.</p>`,
      },
      {
        h2: 'Look at your last six months honestly',
        html: `<p>Before changing anything, look at what actually happened. Take a few minutes with your calendar and your messages and ask:</p>
<ul>
<li>How many people have I seen more than twice?</li>
<li>Of the things I went to, how many did I go back to?</li>
<li>Who suggested the plans: me, or the other person?</li>
<li>When someone was friendly, did I follow up within a week?</li>
</ul>
<p>Most people find the same pattern: lots of first meetings, very few second ones, and waiting for others to make the move. For example, ten different events over three months may have left you with ten friendly chats and no one to message, while the same yoga class ten times would have given you a few names, a few habits in common and an easy reason to suggest a coffee. That is good news, because it is something you can change this week.</p>`,
      },
      {
        h2: 'Choose one or two regular things and stay',
        html: `<p>Stop sampling and commit. Pick one activity that happens every week, such as a running group, a class, a sport or a volunteering shift, and go at least six or eight times before you judge it. Add a second only if you have the time. Arrive a little early and stay a little after: that is when people talk. Going back to the same place, on the same day, is what turns a stranger into a familiar face. <a href="../weekly-routine-see-same-people-again/">Building a routine that brings the same faces back</a> shows how to set this up around a busy week.</p>`,
      },
      {
        h2: 'Be the one who suggests the second meeting',
        html: `<p>Many people you have met would have been happy to see you again; they were simply waiting too. Make the step small and specific: a coffee after the next session, a walk on Friday morning, lunch near your office. Send it within a few days, while the conversation is fresh. If someone says no, ask once more another time; if they say no twice, move on without taking it personally. If you never know what to write, use <a href="../follow-up-message-after-meeting-someone/">a simple follow-up message that works</a>.</p>`,
      },
      {
        h2: 'When it starts to weigh on you',
        html: `<p>Six months without close friends can feel heavy, especially on weekends or after a hard day at work. Keep in touch with people at home, and do not let the loneliness decide that staying in is easier. Our page on <a href="../../dubai/lonely/">feeling lonely in Dubai</a> has more on this. If your mood stays low most days for weeks, or you have stopped enjoying things you used to like, talk to a doctor or a mental health professional. If you are in danger or thinking about harming yourself, call the emergency services: <strong>999</strong> (police) or <strong>998</strong> (ambulance) in the UAE.</p>`,
      },
      {
        h2: 'A place to find regular plans',
        html: `<p>One option is IRLY, an app to meet people who share your interests and do things together in real life. You can join communities around what you like or create an activity yourself, for example a coffee after your gym class, then another the next week, so the same people have a reason to come back. For the full picture, read <a href="../../dubai/make-friends/">how to make friends in Dubai</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Is six months a long time to have no friends in a new city?', a: 'It feels long, but it is common. Friendships usually take months of regular contact, and the first months abroad tend to go on work and settling in. What matters is whether you now start seeing the same people regularly.' },
      { q: 'What if my working hours rule out a weekly activity?', a: 'Look for early-morning or weekend slots, which some groups offer, or start something small yourself at a time that suits you, such as a Saturday walk. Even every other week works if you keep it steady.' },
      { q: 'What if the people I meet already have their friends?', a: 'Some will, and that is fine. Look for people who keep coming back to the same activity and who ask you questions: they are often open to someone new, whatever their situation.' },
      { q: 'Is it time to think about leaving Dubai?', a: 'That is a personal decision with many factors. Before deciding, try a few months of one regular activity and steady follow-ups, as it often changes how the city feels.' },
    ],
    cta: { title: 'Want to see the same faces every week?', body: 'Join a community around what you enjoy, or create an activity near you, and meet people in real life.', label: 'Find my people' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Feeling lonely in Dubai', path: 'dubai/lonely/' },
      { label: 'How often to see someone before they become a friend', path: 'blog/how-often-see-someone-become-friend/' },
      { label: 'Building a routine that brings the same faces back', path: 'blog/weekly-routine-see-same-people-again/' },
      { label: 'Following up after meeting someone', path: 'blog/follow-up-message-after-meeting-someone/' },
      { label: 'Volunteering in Dubai to meet people', path: 'blog/volunteering-meet-people-dubai/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-six-months-no-friends',
    path: 'fr/blog/toujours-pas-d-amis-apres-6-mois-dubai/',
    city: 'Dubaï',
    published: '2026-12-14',
    title: 'Toujours pas d’amis après 6 mois à Dubaï ? | IRLY',
    description: 'Six mois à Dubaï et toujours pas de vrais amis ? Pourquoi ça arrive à beaucoup de nouveaux venus, comment faire le point et quoi changer dès maintenant.',
    h1: 'Six mois à Dubaï et toujours pas d’amis',
    lead: 'Si tu es à Dubaï depuis six mois et que tu n’as toujours personne à appeler un soir de libre, ça ne veut pas dire que quelque chose cloche chez toi. En général, tu as rencontré beaucoup de gens une fois et peu de gens souvent. La solution : choisir une ou deux activités régulières, y retourner, et être celui ou celle qui propose la deuxième rencontre.',
    sections: [
      {
        h2: 'Pourquoi ça prend plus de temps que prévu',
        html: `<p>Les premiers mois dans une nouvelle ville passent dans des choses qui ne créent pas d’amitiés : le visa, l’appartement, le nouveau travail, apprendre à se repérer. Quand tu retrouves de l’énergie, les gens rencontrés la deuxième semaine ont déjà leurs habitudes. Dubaï propose aussi beaucoup d’événements ponctuels, qui remplissent un agenda sans ramener personne dans ta vie. Une amitié a besoin de temps simple et répété avec la même personne, et c’est justement l’étape que beaucoup de nouveaux arrivants n’atteignent jamais. Notre article <a href="../combien-de-fois-se-voir-pour-devenir-amis/">combien de fois se voir avant de devenir amis</a> explique pourquoi le nombre de rencontres compte plus que la première impression.</p>`,
      },
      {
        h2: 'Regarde tes six derniers mois honnêtement',
        html: `<p>Avant de changer quoi que ce soit, regarde ce qui s’est vraiment passé. Prends quelques minutes avec ton agenda et tes messages, et demande-toi :</p>
<ul>
<li>Combien de personnes ai-je vues plus de deux fois ?</li>
<li>Parmi les activités essayées, lesquelles ai-je refaites ?</li>
<li>Qui proposait les sorties : moi ou l’autre ?</li>
<li>Quand quelqu’un était sympa, l’ai-je recontacté dans la semaine ?</li>
</ul>
<p>La plupart des gens retrouvent le même schéma : beaucoup de premières rencontres, très peu de deuxièmes, et l’attente que les autres fassent le premier pas. Par exemple, dix événements différents en trois mois t’ont peut-être laissé dix conversations sympas et personne à qui écrire, alors que le même cours de yoga dix fois t’aurait donné quelques prénoms, des habitudes en commun et une raison simple de proposer un café. C’est plutôt une bonne nouvelle, parce que ça se change dès cette semaine.</p>`,
      },
      {
        h2: 'Choisis une ou deux activités régulières et tiens-t’y',
        html: `<p>Arrête de tout essayer et engage-toi. Choisis une activité qui a lieu chaque semaine, comme un club de course à pied, un cours, un sport ou un créneau de bénévolat, et vas-y au moins six ou huit fois avant de juger. Ajoutes-en une deuxième seulement si tu as le temps. Arrive un peu en avance et reste un peu après : c’est là que les gens se parlent. Revenir au même endroit, le même jour, c’est ce qui transforme un inconnu en visage familier. <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">Construire une routine qui te fait revoir les mêmes visages</a> montre comment l’organiser même avec une semaine chargée.</p>`,
      },
      {
        h2: 'Sois celui ou celle qui propose la deuxième rencontre',
        html: `<p>Beaucoup de gens que tu as croisés auraient été contents de te revoir ; eux aussi attendaient. Fais un petit pas précis : un café après la prochaine séance, une balade vendredi matin, un déjeuner près de ton bureau. Envoie le message dans les jours qui suivent, tant que la conversation est fraîche. Si on te dit non, repropose une autre fois ; après deux refus, passe à autre chose sans le prendre pour toi. Si tu ne sais jamais quoi écrire, inspire-toi d’<a href="../message-apres-rencontre-relancer/">un message simple pour relancer après une rencontre</a>.</p>`,
      },
      {
        h2: 'Quand ça commence à peser',
        html: `<p>Six mois sans amis proches, ça peut être lourd, surtout le week-end ou après une journée de travail difficile. Garde le contact avec tes proches restés au pays, et ne laisse pas la solitude te convaincre qu’il est plus simple de rester chez toi. Notre page sur <a href="../../dubai/solitude/">la solitude à Dubaï</a> va plus loin. Si tu remarques que ton moral reste bas presque tous les jours pendant des semaines, ou que tu n’as plus envie de choses que tu aimais, parles-en à un médecin ou à un professionnel de santé mentale. Si tu es en danger ou si tu penses à te faire du mal, appelle les secours : le <strong>999</strong> (police) ou le <strong>998</strong> (ambulance) aux Émirats.</p>`,
      },
      {
        h2: 'Un endroit pour trouver des sorties régulières',
        html: `<p>IRLY est une possibilité : une application pour rencontrer des gens qui partagent tes centres d’intérêt et faire des choses ensemble en vrai. Tu peux rejoindre des communautés autour de ce que tu aimes ou créer toi-même une activité, par exemple un café après ton cours de sport, puis un autre la semaine suivante, pour que les mêmes personnes aient une raison de revenir. Pour une vue d’ensemble, lis <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Six mois sans amis dans une nouvelle ville, c’est long ?', a: 'Ça paraît long, mais c’est courant. Une amitié demande en général des mois de contacts réguliers, et les premiers mois à l’étranger passent surtout dans le travail et l’installation. Ce qui compte, c’est de commencer maintenant à revoir les mêmes personnes.' },
      { q: 'Et si mes horaires de travail m’empêchent toute activité hebdomadaire ?', a: 'Cherche des créneaux tôt le matin ou le week-end, que certains groupes proposent, ou lance toi-même quelque chose de petit à l’heure qui te convient, comme une balade le samedi. Même toutes les deux semaines, ça marche si c’est régulier.' },
      { q: 'Et si les gens que je rencontre ont déjà leurs amis ?', a: 'Certains, oui, et ce n’est pas grave. Repère ceux qui reviennent à la même activité et qui te posent des questions : ils sont souvent ouverts à quelqu’un de nouveau, quelle que soit leur situation.' },
      { q: 'Est-ce le moment de penser à quitter Dubaï ?', a: 'C’est une décision personnelle qui dépend de beaucoup de choses. Avant de trancher, essaie quelques mois avec une activité régulière et des relances suivies : ça change souvent la façon dont tu vis la ville.' },
    ],
    cta: { title: 'Envie de revoir les mêmes visages chaque semaine ?', body: 'Rejoins une communauté autour de ce que tu aimes, ou crée une activité près de chez toi, et rencontre des gens en vrai.', label: 'Trouver mes gens' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'La solitude à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Combien de fois se voir avant de devenir amis', path: 'fr/blog/combien-de-fois-se-voir-pour-devenir-amis/' },
      { label: 'Construire une routine qui te fait revoir les mêmes visages', path: 'fr/blog/routine-hebdomadaire-revoir-les-memes-personnes/' },
      { label: 'Relancer après une rencontre', path: 'fr/blog/message-apres-rencontre-relancer/' },
      { label: 'Bénévolat à Dubaï pour rencontrer du monde', path: 'fr/blog/benevolat-rencontrer-du-monde-dubai/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-group-chat-to-meeting',
    path: 'blog/group-chat-to-real-meetup/',
    city: 'Dubai',
    published: '2026-12-16',
    title: 'From Group Chat to Real Meetup: How to Make It Happen | IRLY',
    description: 'Your group chat keeps saying “we should meet up” and nothing happens? How to turn it into one real plan: the message to send, the details, what comes next.',
    h1: 'From group chat to a real meetup',
    lead: 'A group chat turns into a meeting when one person stops asking whether people want to meet and proposes a specific plan: a day, a time, a place. Send that message, make it easy to say yes, go even if only two others come, and set the next date before you leave.',
    sections: [
      {
        h2: 'Why group chats rarely become plans',
        html: `<p>Most group chats in a new city start with energy and fade into links, flats for rent and the odd “we should all meet up”. Nobody is against meeting; everyone is waiting for someone else to choose the date. Open questions such as “who is free this weekend?” make it worse, because each person has to decide, check their calendar and commit in front of everyone. A large chat also makes each member feel less responsible for replying, and a message that gets no answer in the first hour is soon buried under the next ones. People then read the silence as a lack of interest and stop proposing anything. The fix is not a better question but a decision: someone has to put a real plan on the table.</p>`,
      },
      {
        h2: 'Send one concrete proposal',
        html: `<p>Replace “we should meet” with a message people can answer in one word:</p>
<p>“Coffee on Saturday at 10, at a café near the metro, I will be there for an hour. Who is in?”</p>
<ul>
<li><strong>A day and a time,</strong> not a range of weekends.</li>
<li><strong>A public, easy place</strong> that most people in the chat can reach.</li>
<li><strong>A short, low-cost format:</strong> a coffee, a walk, a casual sport. No one has to split a dinner bill with strangers.</li>
<li><strong>A clear end,</strong> so joining does not feel like losing a whole afternoon.</li>
</ul>
<p>If you want to see the same people every week rather than once, our guide on <a href="../start-small-group-weekly-walk-book-club/">starting a small group yourself</a> covers how to set a regular slot.</p>`,
      },
      {
        h2: 'Make saying yes easy',
        html: `<p>Give people two dates at most, never a long poll, and say when you will confirm: “I will confirm on Thursday evening.” Reply warmly to every yes so others see that people are coming. Expect fewer than the number who said yes; that is normal, and three people is a good first meetup. Write to two or three members privately as well: a direct invitation is much harder to ignore than a message in a busy chat. Arrive a few minutes early so the first person is not left alone, and have one easy question ready for each newcomer. <a href="../what-to-say-start-conversation-activity/">What to say to start a conversation</a> has examples.</p>`,
      },
      {
        h2: 'After the first meetup',
        html: `<p>The first meetup only matters if there is a second. Before people leave, suggest the next date in person, while everyone is still in a good mood, then post it in the chat the same day with a short thank-you. If a smaller group clicked, start a separate chat for those few: a group of four that meets often is worth more than a group of two hundred that never does. Send individual messages to the people you got on well with; <a href="../follow-up-message-after-meeting-someone/">a simple follow-up message</a> shows how. Seeing the same faces regularly is what builds friendships, as our article on <a href="../how-often-see-someone-become-friend/">how often you need to see someone</a> explains. Once a few of you have met more than once, <a href="../host-first-dinner-new-friends-dubai/">hosting a first small dinner at home</a> is a natural next step.</p>`,
      },
      {
        h2: 'When the chat is too big or too quiet',
        html: `<p>In a very large chat, your proposal may disappear in minutes. Post it at a time when people read their phones, such as early evening, and repeat it once the day before, briefly. If the chat has gone quiet, do not apologise for writing: a concrete plan is the most welcome message a quiet chat can get. And if a chat only brings you stress or adverts, mute it or leave; your energy is better spent on the two or three groups where people actually meet. Our guide to <a href="../../dubai/expat-communities/">expat communities in Dubai</a> lists other places to find people.</p>`,
      },
      {
        h2: 'Starting from a plan, not a chat',
        html: `<p>Another approach is to begin with the plan itself. On IRLY, an app to meet people who share your interests and do things together in real life, you can create an activity with a date, a time and a neighbourhood, choose who can see it and how many people can join; a chat is created with it, and the exact meeting point is shared there. You can also join a community and its chat around a topic you like. Either way, the conversation starts after there is something to go to.</p>`,
      },
    ],
    faq: [
      { q: 'What if nobody replies to my proposal?', a: 'Go anyway if you can, or move it by a week and post it again. Silence usually means people are busy or shy, not against the idea, and a second message can get the first yes.' },
      { q: 'Is it safe to meet people from an online group chat?', a: 'Meet in a busy public place, tell a friend where you are going, and arrange your own transport. Do not share your home address or personal details until you know people better.' },
      { q: 'What should I do when people cancel at the last minute?', a: 'Keep the plan if at least one other person is coming, and do not take it personally. Cancellations are common with new groups and often drop once people know each other.' },
      { q: 'Can I bring a friend to the first meetup?', a: 'Yes, and it often helps. Say so in the chat so people know how many to expect, and make sure you both talk to the others too.' },
    ],
    cta: { title: 'Rather start with a plan?', body: 'Create an activity with a date and a place, or join a community around what you enjoy, and meet people in real life.', label: 'Create an activity' },
    related: [
      { label: 'How to start a small group yourself', path: 'blog/start-small-group-weekly-walk-book-club/' },
      { label: 'Following up after meeting someone', path: 'blog/follow-up-message-after-meeting-someone/' },
      { label: 'What to say to start a conversation at an activity', path: 'blog/what-to-say-start-conversation-activity/' },
      { label: 'How often to see someone before they become a friend', path: 'blog/how-often-see-someone-become-friend/' },
      { label: 'Expat communities in Dubai', path: 'dubai/expat-communities/' },
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-group-chat-to-meeting',
    path: 'fr/blog/groupe-whatsapp-passer-a-une-vraie-rencontre/',
    city: 'Dubaï',
    published: '2026-12-16',
    title: 'Groupe WhatsApp : passer du chat à une vraie sortie | IRLY',
    description: 'Ton groupe répète « faudrait qu’on se voie » et rien ne se passe ? Comment en faire une vraie sortie : le message à envoyer, les détails, et la suite.',
    h1: 'Passer d’un groupe WhatsApp à une vraie sortie',
    lead: 'Un groupe de discussion devient une rencontre quand quelqu’un arrête de demander si les gens veulent se voir et propose un plan précis : un jour, une heure, un lieu. Envoie ce message, rends le oui facile, vas-y même si deux personnes seulement viennent, et fixe la prochaine date avant de partir.',
    sections: [
      {
        h2: 'Pourquoi les groupes deviennent rarement des sorties',
        html: `<p>La plupart des groupes dans une nouvelle ville démarrent avec enthousiasme, puis se remplissent de liens, d’appartements à louer et d’un « faudrait qu’on se fasse un truc » de temps en temps. Personne n’est contre l’idée de se voir ; chacun attend qu’un autre choisisse la date. Les questions ouvertes comme « qui est dispo ce week-end ? » n’aident pas, parce que chacun doit réfléchir, regarder son agenda et s’engager devant tout le monde. Dans un grand groupe, chacun se sent aussi moins obligé de répondre, et un message sans réponse dans la première heure disparaît vite sous les suivants. Les gens prennent alors ce silence pour un manque d’intérêt et ne proposent plus rien. La solution n’est pas une meilleure question, mais une décision : quelqu’un doit poser un vrai plan sur la table.</p>`,
      },
      {
        h2: 'Envoie une proposition précise',
        html: `<p>Remplace « faudrait qu’on se voie » par un message auquel on peut répondre en un mot :</p>
<p>« Café samedi à 10 h près du métro, j’y suis pendant une heure. Qui vient ? »</p>
<ul>
<li><strong>Un jour et une heure,</strong> pas une liste de week-ends.</li>
<li><strong>Un lieu public et simple</strong> à rejoindre pour la plupart des membres.</li>
<li><strong>Un format court et peu cher :</strong> un café, une balade, un sport sans prise de tête. Pas d’addition à partager avec des inconnus.</li>
<li><strong>Une fin claire,</strong> pour que venir ne donne pas l’impression de sacrifier tout un après-midi.</li>
</ul>
<p>Si tu veux revoir les mêmes personnes chaque semaine plutôt qu’une seule fois, notre article <a href="../creer-un-petit-groupe-balade-club-lecture/">créer un petit groupe toi-même</a> explique comment fixer un créneau régulier.</p>`,
      },
      {
        h2: 'Rends le oui facile',
        html: `<p>Propose deux dates au maximum, jamais un long sondage, et dis quand tu confirmes : « Je confirme jeudi soir. » Réponds chaleureusement à chaque oui pour que les autres voient que des gens viennent. Attends-toi à voir moins de monde que de oui ; c’est normal, et trois personnes, c’est déjà une belle première sortie. Écris aussi en privé à deux ou trois membres : une invitation directe est bien plus difficile à ignorer qu’un message dans un groupe chargé. Arrive quelques minutes en avance pour que la première personne ne se retrouve pas seule, et garde une question simple en tête pour chaque nouveau venu. <a href="../quoi-dire-pour-lancer-une-conversation-activite/">Quoi dire pour lancer une conversation</a> donne des exemples.</p>`,
      },
      {
        h2: 'Après la première sortie',
        html: `<p>La première sortie ne compte que s’il y en a une deuxième. Avant que les gens partent, propose la prochaine date de vive voix, pendant que tout le monde est de bonne humeur, puis poste-la dans le groupe le jour même avec un petit merci. Si un petit groupe s’est bien entendu, crée une discussion à part pour ces quelques personnes : un groupe de quatre qui se voit souvent vaut plus qu’un groupe de deux cents qui ne se voit jamais. Envoie un message individuel aux personnes avec qui le courant est passé ; <a href="../message-apres-rencontre-relancer/">un message simple pour relancer</a> montre comment faire. C’est en revoyant les mêmes visages que les amitiés se construisent, comme l’explique notre article <a href="../combien-de-fois-se-voir-pour-devenir-amis/">combien de fois se voir avant de devenir amis</a>. Quand quelques-uns d’entre vous se sont vus plusieurs fois, <a href="../premier-diner-a-la-maison-nouveaux-amis-dubai/">organiser un premier petit dîner chez toi</a> est une suite naturelle.</p>`,
      },
      {
        h2: 'Quand le groupe est trop grand ou trop calme',
        html: `<p>Dans un très grand groupe, ta proposition peut disparaître en quelques minutes. Poste-la à un moment où les gens regardent leur téléphone, comme en début de soirée, et rappelle-la une fois la veille, en deux lignes. Si le groupe est devenu silencieux, ne t’excuse pas d’écrire : un plan concret est le message le plus bienvenu qu’un groupe calme puisse recevoir. Et si un groupe ne t’apporte que du stress ou de la pub, mets-le en sourdine ou quitte-le ; ton énergie sera mieux utilisée dans les deux ou trois groupes où les gens se voient vraiment. Notre guide des <a href="../../dubai/communautes-expatries/">communautés d’expatriés à Dubaï</a> liste d’autres endroits pour rencontrer du monde.</p>`,
      },
      {
        h2: 'Partir d’un plan plutôt que d’un groupe',
        html: `<p>Une autre approche consiste à commencer par le plan lui-même. Sur IRLY, une application pour rencontrer des gens qui partagent tes centres d’intérêt et faire des choses ensemble en vrai, tu peux créer une activité avec une date, une heure et un quartier, choisir qui peut la voir et combien de personnes peuvent venir ; une discussion est créée avec elle, et le lieu de rendez-vous exact y est partagé. Tu peux aussi rejoindre une communauté et sa discussion autour d’un thème qui te plaît. Dans les deux cas, la conversation commence une fois qu’il y a quelque chose où aller.</p>`,
      },
    ],
    faq: [
      { q: 'Et si personne ne répond à ma proposition ?', a: 'Vas-y quand même si tu peux, ou décale d’une semaine et reposte-la. Le silence veut souvent dire que les gens sont occupés ou timides, pas qu’ils sont contre, et un deuxième message peut obtenir le premier oui.' },
      { q: 'Est-ce prudent de rencontrer des gens d’un groupe en ligne ?', a: 'Donne rendez-vous dans un lieu public fréquenté, dis à un proche où tu vas et organise ton propre trajet. Ne partage ni ton adresse ni d’informations personnelles avant de mieux connaître les gens.' },
      { q: 'Que faire quand des gens annulent au dernier moment ?', a: 'Maintiens la sortie si au moins une autre personne vient, et ne le prends pas pour toi. Les annulations sont fréquentes dans un nouveau groupe et diminuent souvent quand les gens se connaissent.' },
      { q: 'Je peux venir avec un ami ?', a: 'Oui, et ça aide souvent. Dis-le dans le groupe pour que chacun sache combien vous serez, et parlez aussi tous les deux aux autres.' },
    ],
    cta: { title: 'Tu préfères partir d’un plan ?', body: 'Crée une activité avec une date et un lieu, ou rejoins une communauté autour de ce que tu aimes, et rencontre des gens en vrai.', label: 'Créer une activité' },
    related: [
      { label: 'Créer un petit groupe toi-même', path: 'fr/blog/creer-un-petit-groupe-balade-club-lecture/' },
      { label: 'Relancer après une rencontre', path: 'fr/blog/message-apres-rencontre-relancer/' },
      { label: 'Quoi dire pour lancer une conversation', path: 'fr/blog/quoi-dire-pour-lancer-une-conversation-activite/' },
      { label: 'Combien de fois se voir avant de devenir amis', path: 'fr/blog/combien-de-fois-se-voir-pour-devenir-amis/' },
      { label: 'Communautés d’expatriés à Dubaï', path: 'fr/dubai/communautes-expatries/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-single-parent-friends',
    path: 'blog/single-parent-make-friends-dubai/',
    city: 'Dubai',
    published: '2026-12-18',
    title: 'Single Parent in Dubai: How to Make Friends | IRLY',
    description: 'Making friends in Dubai as a single parent: where to meet people with little free time, how to use the hours without the kids, and what to ask for.',
    h1: 'Making friends in Dubai as a single parent',
    lead: 'As a single parent in Dubai, the hard part is rarely meeting people; it is finding time, and energy, to see them again. What works is using the places your children already take you, protecting a small slot of your own each week, and being direct about the plans that fit your life.',
    sections: [
      {
        h2: 'Why it is harder than it looks',
        html: `<p>Most social plans assume a free evening, a spontaneous drink or a weekend with nothing booked. As a single parent you may have none of these, or only on the weeks when the children are with their other parent. Many couples you meet through school also socialise as couples, and it can feel as if there is no obvious place for you. Add the tiredness of doing everything alone, and it is easy to tell yourself you will make friends later. The trouble is that later rarely comes on its own, so it helps to start with plans that fit the life you already have.</p>`,
      },
      {
        h2: 'Use the places your children already take you',
        html: `<p>School gates, nurseries, children’s classes and weekend matches put you next to the same parents week after week. That repetition is exactly what turns a face into an acquaintance, as our article on <a href="../weekly-routine-see-same-people-again/">a routine that brings the same faces back</a> explains. Small moves are enough: stay ten minutes after drop-off, sit with another parent during a class rather than on your phone, and suggest a coffee to someone you keep chatting with. Parents of your children’s friends are an easy start, because a playdate gives you a reason to meet again. Not every friend has to be a parent, but this is the circle you see most often, so it is a good place to begin. If your child is still a baby, our guide for <a href="../new-parents-make-friends-dubai/">new parents in Dubai</a> has more ideas for meeting parents at the same stage.</p>`,
      },
      {
        h2: 'Make the most of your hours without the children',
        html: `<p>If you share custody, or your children are at school for part of the day, those hours are your best chance to build something of your own. Plan them in advance rather than using them only to catch up on chores:</p>
<ul>
<li><strong>One regular activity</strong> on the same day each week, so you see the same people again: a class, a sport, a volunteering shift.</li>
<li><strong>Daytime plans</strong> such as a morning walk or a coffee while the children are at school, which are often easier to fit than evenings.</li>
<li><strong>A weekend plan booked early</strong> for the weekends you are alone, so they do not turn into empty days. Our post on <a href="../lonely-weekends-dubai/">lonely weekends in Dubai</a> has ideas for those.</li>
</ul>`,
      },
      {
        h2: 'Say what fits your life, and ask for help',
        html: `<p>New friends cannot guess your constraints, so name them simply: “Mornings are easier for me”, “I can come if I bring my daughter”, “Every other weekend I’m free”. People usually appreciate knowing what works rather than receiving a string of polite refusals. Swapping favours with another parent, such as one taking both sets of children for an afternoon, can free time for both of you and often builds a friendship along the way. If you feel exhausted or low most days for weeks, talk to a doctor or a mental health professional; looking after yourself is part of looking after your children. For more on loneliness in the city, read <a href="../../dubai/lonely/">what actually helps when you feel lonely in Dubai</a>.</p>`,
      },
      {
        h2: 'Start your own small plan',
        html: `<p>If nothing fits your schedule, create the plan yourself. A walk at the same time each week, or a coffee after the school run, is easy to repeat and easy for others to join. Keep it short, at a place where children are welcome if you sometimes need to bring yours, and keep the same day and time so people can plan around it. Do not judge it by the first week: a plan that two people attend three weeks in a row is already working, and the regulars are the ones who become friends. Our guide to <a href="../start-small-group-weekly-walk-book-club/">starting a small group yourself</a> walks through the first steps, and <a href="../../dubai/make-friends/">how to make friends in Dubai</a> covers the wider picture.</p>`,
      },
      {
        h2: 'Finding people through IRLY',
        html: `<p>IRLY is one option among others. You choose your interests, join communities around them and see the activities their members suggest; joining an open community puts you straight into its chat. You can also create an activity at a time that suits you, choose who can see it and how many people can come. If you would rather start in a women-only space, IRLY Girl is reserved for women. IRLY is for people aged 18 and over.</p>`,
      },
    ],
    faq: [
      { q: 'Is it fine to bring my children when I meet new people?', a: 'Often, yes, especially with other parents. Say so when you suggest the plan, and keep some adult-only plans for the times you are free, so conversations can go further.' },
      { q: 'Should I only look for friends who are single parents too?', a: 'They understand your constraints well, but limiting yourself to them makes the circle small. Mixing parents, people without children and friends from an activity gives you more chances to meet people you click with.' },
      { q: 'Do I have to tell new people I am a single parent?', a: 'No more than you want to. Sharing the practical part, such as which days you are free, is enough to make plans work; the rest can come once you know each other.' },
      { q: 'What if other parents mostly socialise as couples?', a: 'Suggest plans that do not depend on being a couple, such as a class or a shared interest, and invite one person rather than a whole family. Friendships often start one to one.' },
    ],
    cta: { title: 'Want plans that fit your week?', body: 'Join a community around what you enjoy, or create an activity at a time that works for you, and meet people in real life.', label: 'Find my people' },
    related: [
      { label: 'A weekly routine that brings the same faces back', path: 'blog/weekly-routine-see-same-people-again/' },
      { label: 'Lonely on weekends in Dubai', path: 'blog/lonely-weekends-dubai/' },
      { label: 'How to start a small group yourself', path: 'blog/start-small-group-weekly-walk-book-club/' },
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'How to find female friends in Dubai', path: 'dubai/make-female-friends/' },
      { label: 'Lonely in Dubai: what actually helps', path: 'dubai/lonely/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-single-parent-friends',
    path: 'fr/blog/parent-solo-se-faire-des-amis-dubai/',
    city: 'Dubaï',
    published: '2026-12-18',
    title: 'Parent solo à Dubaï : comment se faire des amis | IRLY',
    description: 'Parent solo à Dubaï ? Où rencontrer des gens avec peu de temps libre, comment utiliser les heures sans les enfants et oser dire ce qui te convient.',
    h1: 'Parent solo à Dubaï : se faire des amis',
    lead: 'Quand tu es parent solo à Dubaï, le plus dur n’est pas de rencontrer des gens, c’est de trouver le temps et l’énergie de les revoir. Ce qui marche : t’appuyer sur les lieux où tes enfants t’emmènent déjà, garder un petit créneau à toi chaque semaine, et dire franchement quels plans collent à ta vie.',
    sections: [
      {
        h2: 'Pourquoi c’est plus difficile qu’il n’y paraît',
        html: `<p>La plupart des sorties supposent une soirée libre, un verre improvisé ou un week-end sans rien de prévu. En tant que parent solo, tu n’as peut-être rien de tout ça, ou seulement les semaines où les enfants sont chez l’autre parent. Beaucoup de couples rencontrés par l’école sortent aussi en couple, et tu peux avoir l’impression de ne pas avoir de place évidente. Ajoute la fatigue de tout gérer sans relais, et il devient facile de te dire que tu te feras des amis plus tard. Le problème, c’est que « plus tard » arrive rarement tout seul : mieux vaut commencer par des plans qui s’intègrent à la vie que tu as déjà.</p>`,
      },
      {
        h2: 'Appuie-toi sur les lieux où tes enfants t’emmènent',
        html: `<p>La sortie de l’école, la crèche, les activités des enfants et les matchs du week-end te mettent à côté des mêmes parents semaine après semaine. C’est cette répétition qui transforme un visage en connaissance, comme l’explique notre article sur <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">une routine qui fait revoir les mêmes personnes</a>. De petits gestes suffisent : rester dix minutes après le dépôt, t’asseoir avec un autre parent pendant un cours plutôt que sur ton téléphone, proposer un café à quelqu’un avec qui tu discutes souvent. Les parents des copains de tes enfants sont un bon point de départ, parce que faire jouer les enfants ensemble donne une raison de se revoir. Tous tes amis n’ont pas à être parents, mais c’est le cercle que tu croises le plus, donc un bon endroit pour commencer. Si ton enfant est encore bébé, notre guide pour <a href="../jeunes-parents-se-faire-des-amis-dubai/">les jeunes parents à Dubaï</a> donne d’autres idées pour rencontrer des parents au même stade.</p>`,
      },
      {
        h2: 'Profite des heures sans les enfants',
        html: `<p>Si tu as une garde partagée, ou si tes enfants sont à l’école une partie de la journée, ces heures sont ta meilleure chance de construire quelque chose à toi. Prévois-les à l’avance au lieu de les consacrer seulement aux corvées :</p>
<ul>
<li><strong>Une activité régulière</strong>, le même jour chaque semaine, pour revoir les mêmes personnes : un cours, un sport, du bénévolat.</li>
<li><strong>Des plans en journée</strong>, comme une marche le matin ou un café pendant l’école, souvent plus faciles à caser que les soirées.</li>
<li><strong>Un plan de week-end réservé tôt</strong> pour les week-ends sans les enfants, pour qu’ils ne deviennent pas des journées vides. Notre article sur <a href="../week-end-seul-dubai/">les week-ends seul à Dubaï</a> donne des idées.</li>
</ul>`,
      },
      {
        h2: 'Dis ce qui te convient, et demande de l’aide',
        html: `<p>Les nouvelles personnes que tu rencontres ne peuvent pas deviner tes contraintes, alors dis-les simplement : « Le matin, c’est plus facile pour moi », « Je peux venir si j’emmène ma fille », « Je suis libre un week-end sur deux ». La plupart des gens préfèrent savoir ce qui marche plutôt que recevoir une série de refus polis. Échanger des services avec un autre parent, par exemple l’un garde les enfants des deux pendant un après-midi, libère du temps pour chacun et crée souvent une amitié au passage. Si tu te sens à bout ou mal la plupart des jours pendant des semaines, parles-en à un médecin ou à un professionnel de santé mentale : prendre soin de toi fait partie de prendre soin de tes enfants. Pour aller plus loin, lis <a href="../../dubai/solitude/">ce qui aide vraiment quand on se sent seul à Dubaï</a>.</p>`,
      },
      {
        h2: 'Lance ton propre petit plan',
        html: `<p>Si rien ne colle à ton emploi du temps, crée le plan toi-même. Une marche à la même heure chaque semaine, ou un café après l’école, se répète facilement et d’autres peuvent s’y joindre sans effort. Fais court, dans un lieu où les enfants sont les bienvenus si tu dois parfois venir avec les tiens, et garde le même jour et la même heure pour que les gens puissent s’organiser. Ne le juge pas sur la première semaine : un plan où deux personnes reviennent trois semaines de suite marche déjà, et ce sont les habitués qui deviennent des amis. Notre guide pour <a href="../creer-un-petit-groupe-balade-club-lecture/">créer un petit groupe toi-même</a> détaille les premières étapes, et <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> donne la vue d’ensemble.</p>`,
      },
      {
        h2: 'Trouver des gens avec IRLY',
        html: `<p>IRLY est une option parmi d’autres. Tu choisis tes centres d’intérêt, tu rejoins des communautés autour d’eux et tu vois les activités que proposent leurs membres ; rejoindre une communauté ouverte te fait entrer directement dans son chat. Tu peux aussi créer une activité à l’heure qui t’arrange, choisir qui la voit et combien de personnes peuvent venir. Si tu préfères commencer dans un espace entre femmes, IRLY Girl est réservé aux femmes. IRLY est réservé aux personnes de 18 ans et plus.</p>`,
      },
    ],
    faq: [
      { q: 'Est-ce que je peux venir avec mes enfants quand je rencontre de nouvelles personnes ?', a: 'Souvent, oui, surtout avec d’autres parents. Précise-le en proposant le plan, et garde quelques sorties entre adultes pour les moments où tu es libre, pour que les conversations aillent plus loin.' },
      { q: 'Faut-il chercher uniquement d’autres parents solos ?', a: 'Ils comprennent bien tes contraintes, mais te limiter à eux réduit ton cercle. Mélanger parents, personnes sans enfants et gens rencontrés pendant une activité te donne plus de chances de trouver des personnes avec qui le courant passe.' },
      { q: 'Dois-je dire tout de suite que je suis parent solo ?', a: 'Pas plus que tu ne le souhaites. Partager le côté pratique, comme les jours où tu es libre, suffit pour organiser des plans ; le reste viendra quand vous vous connaîtrez mieux.' },
      { q: 'Et si les autres parents sortent surtout en couple ?', a: 'Propose des plans qui ne dépendent pas du couple, comme un cours ou un centre d’intérêt commun, et invite une seule personne plutôt qu’une famille entière. Les amitiés commencent souvent à deux.' },
    ],
    cta: { title: 'Envie de plans qui collent à ta semaine ?', body: 'Rejoins une communauté autour de ce que tu aimes, ou crée une activité à l’heure qui t’arrange, et rencontre des gens en vrai.', label: 'Trouver mes gens' },
    related: [
      { label: 'Une routine hebdomadaire pour revoir les mêmes personnes', path: 'fr/blog/routine-hebdomadaire-revoir-les-memes-personnes/' },
      { label: 'Seul le week-end à Dubaï', path: 'fr/blog/week-end-seul-dubai/' },
      { label: 'Créer un petit groupe toi-même', path: 'fr/blog/creer-un-petit-groupe-balade-club-lecture/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Trouver des copines à Dubaï', path: 'fr/dubai/trouver-des-copines/' },
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-no-alcohol-friends',
    path: 'blog/make-friends-without-drinking-dubai/',
    city: 'Dubai',
    published: '2026-12-21',
    title: 'Making Friends in Dubai When You Don’t Drink | IRLY',
    description: 'Making friends in Dubai without drinking alcohol: plans not built around a bar, what to say when someone offers a drink, and how to suggest plans yourself.',
    h1: 'Making friends in Dubai when you don’t drink',
    lead: 'You can build a real social life in Dubai without drinking. The trick is to choose plans built around an activity rather than a bar, to answer drink offers simply and without a speech, and to suggest the next meeting yourself, so the plans you are invited to match the way you live.',
    sections: [
      {
        h2: 'Why it can feel harder at first',
        html: `<p>A lot of expat socialising in Dubai happens around brunches, rooftops and after-work drinks, so if you don’t drink, for religious, health or personal reasons, you may wonder whether you fit in. In practice, many plans have nothing to do with alcohol, and you are unlikely to be the only person at the table who isn’t drinking. The harder part is that drinking plans are often the default invitation, especially at work, so you see them first. If you only answer the invitations you receive, you end up choosing between a plan you do not enjoy and staying home. The way out is to go looking for the other kind of plan, and to start some yourself.</p>`,
      },
      {
        h2: 'Pick plans built around an activity',
        html: `<p>When an evening is organised around doing something, nobody notices what is in your glass. Activities also make conversation easier, because you always have something to talk about. Good options include:</p>
<ul>
<li><strong>Sport and movement:</strong> running groups, padel, climbing, yoga or a weekly walk. Our guide to <a href="../../dubai/running-clubs/">running clubs in Dubai</a> is a good starting point.</li>
<li><strong>Morning plans:</strong> a coffee or breakfast after a workout, which rarely involve alcohol and suit the cooler hours.</li>
<li><strong>Creative and learning plans:</strong> a class, a book club, a board game evening or a language exchange.</li>
<li><strong>Giving time:</strong> volunteering, where you meet the same people again and work side by side.</li>
</ul>
<p>For more ideas, see our list of <a href="../../dubai/group-activities/">group activities in Dubai</a>.</p>`,
      },
      {
        h2: 'What to say when someone offers a drink',
        html: `<p>You don’t owe anyone an explanation. A short, friendly answer works best, followed by a change of subject: “I’m good with a juice, thanks”, “I don’t drink, but I’ll happily join”, or simply “Not for me”. Ordering a mocktail, a sparkling water or a coffee gives you something in your hand and ends most questions. If someone insists, repeating the same sentence calmly is enough; good friends won’t push. Saying early that you do not drink can even help, because people will think of you when they plan something else, such as a breakfast or a hike. If you need words to start conversations at an activity, read <a href="../what-to-say-start-conversation-activity/">what to say to start a conversation</a>.</p>`,
      },
      {
        h2: 'Keep saying yes to some mixed plans',
        html: `<p>You don’t have to avoid every place where others drink, if you feel comfortable there. A birthday dinner, a work leaving party or a beach afternoon can be fine if you go with a plan: arrive early, when conversations are easier, talk to two or three people, and leave when it starts to feel repetitive. Swapping numbers with someone you got on with, then suggesting a coffee or a walk, moves the friendship onto your ground. Our article on <a href="../say-yes-invitations-without-burning-out/">saying yes to invitations without burning out</a> helps you choose which ones are worth it.</p>`,
      },
      {
        h2: 'Be the one who suggests the next plan',
        html: `<p>The easiest way to make sure plans suit you is to propose them. Pick a regular slot, such as a Saturday morning walk, a weekly board game night at a café or a Friday breakfast, and invite the people you met. Keeping the same day and time helps people come back, and the regulars are the ones who become friends. Our guide to <a href="../start-small-group-weekly-walk-book-club/">starting a small group yourself</a> walks through the first steps, and <a href="../../dubai/make-friends/">how to make friends in Dubai</a> covers the wider picture.</p>`,
      },
      {
        h2: 'Finding people through IRLY',
        html: `<p>IRLY is one option among others. You choose your interests, join communities around them and see the activities their members suggest; joining an open community puts you straight into its chat. You can also create an activity yourself, such as a morning walk or a café meet-up, choose who can see it and how many people can come. If you would rather start among women, IRLY Girl is a space reserved for them. IRLY is for people aged 18 and over.</p>`,
      },
    ],
    faq: [
      { q: 'Is it possible to have a social life in Dubai without drinking?', a: 'Yes. Plenty of plans have nothing to do with alcohol: sport, classes, volunteering, breakfasts and game nights are all easy ways to meet people.' },
      { q: 'Do I have to explain why I do not drink?', a: 'No. A short answer like “I don’t drink, but I’ll happily join” is enough. Your reasons are yours to share or not.' },
      { q: 'Should I skip work drinks?', a: 'Not necessarily, if you feel comfortable. Going for a while with a soft drink lets you get to know colleagues; you can then suggest a lunch or a coffee to the ones you click with.' },
      { q: 'What if my new friends mostly meet in bars?', a: 'Join some of those plans if you enjoy the company, and regularly suggest a different one yourself, such as a breakfast or a walk. People often welcome a change.' },
    ],
    cta: { title: 'Looking for plans that are not built around a bar?', body: 'Join a community around what you enjoy, or create an activity yourself, and meet people in real life.', label: 'Find my people' },
    related: [
      { label: 'What to say to start a conversation at an activity', path: 'blog/what-to-say-start-conversation-activity/' },
      { label: 'Saying yes to invitations without burning out', path: 'blog/say-yes-invitations-without-burning-out/' },
      { label: 'How to start a small group yourself', path: 'blog/start-small-group-weekly-walk-book-club/' },
      { label: 'Group activities in Dubai', path: 'dubai/group-activities/' },
      { label: 'Running clubs in Dubai', path: 'dubai/running-clubs/' },
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-no-alcohol-friends',
    path: 'fr/blog/se-faire-des-amis-sans-alcool-dubai/',
    city: 'Dubaï',
    published: '2026-12-21',
    title: 'Se faire des amis à Dubaï sans boire d’alcool | IRLY',
    description: 'Se faire des amis à Dubaï sans boire d’alcool : des sorties loin des bars, quoi répondre quand on te propose un verre, et comment proposer tes plans.',
    h1: 'Se faire des amis à Dubaï quand on ne boit pas',
    lead: 'Tu peux avoir une vraie vie sociale à Dubaï sans boire d’alcool. L’astuce : choisir des sorties construites autour d’une activité plutôt que d’un bar, répondre simplement quand on te propose un verre, et proposer toi-même la prochaine rencontre, pour que les plans collent à ta façon de vivre.',
    sections: [
      {
        h2: 'Pourquoi ça peut sembler plus difficile au début',
        html: `<p>Une bonne partie de la vie sociale des expatriés à Dubaï se passe autour des brunchs, des rooftops et des verres après le travail. Si tu ne bois pas, pour des raisons religieuses, de santé ou simplement personnelles, tu peux te demander si tu as ta place. En réalité, de nombreux plans n’ont rien à voir avec l’alcool, et tu ne seras sans doute pas la seule personne à table à ne pas boire. Le plus dur, c’est que les sorties autour d’un verre sont souvent l’invitation par défaut, surtout au travail, donc ce sont celles que tu vois en premier. Si tu te contentes de répondre aux invitations reçues, tu finis par choisir entre un plan qui ne te plaît pas et rester chez toi. La solution : aller chercher l’autre type de sortie, et en lancer toi-même.</p>`,
      },
      {
        h2: 'Choisis des sorties autour d’une activité',
        html: `<p>Quand une soirée s’organise autour d’une activité, personne ne fait attention à ce qu’il y a dans ton verre. Et l’activité facilite la conversation, puisque tu as toujours un sujet. Quelques bonnes options :</p>
<ul>
<li><strong>Le sport :</strong> groupes de running, padel, escalade, yoga ou une marche chaque semaine. Notre guide des <a href="../../dubai/clubs-de-running/">clubs de running à Dubaï</a> est un bon point de départ.</li>
<li><strong>Les plans du matin :</strong> un café ou un petit-déjeuner après le sport, rarement associés à l’alcool et adaptés aux heures plus fraîches.</li>
<li><strong>Apprendre et créer :</strong> un cours, un club de lecture, une soirée jeux de société ou un échange linguistique.</li>
<li><strong>Donner de ton temps :</strong> le bénévolat, où tu revois les mêmes personnes et travailles côte à côte.</li>
</ul>
<p>Pour d’autres idées, consulte notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe à Dubaï</a>.</p>`,
      },
      {
        h2: 'Quoi répondre quand on te propose un verre',
        html: `<p>Tu ne dois d’explication à personne. Une réponse courte et sympa marche le mieux, suivie d’un changement de sujet : « Un jus pour moi, merci », « Je ne bois pas, mais je viens avec plaisir », ou simplement « Pas pour moi ». Commander un mocktail, une eau pétillante ou un café te donne quelque chose à la main et coupe court à la plupart des questions. Si quelqu’un insiste, répéter calmement la même phrase suffit ; les vrais amis ne te mettront pas la pression. Dire tôt que tu ne bois pas peut même aider, parce que les gens penseront à toi quand ils organiseront autre chose, comme un petit-déjeuner ou une randonnée. Si tu cherches quoi dire pour lancer la conversation pendant une activité, lis <a href="../quoi-dire-pour-lancer-une-conversation-activite/">quoi dire pour lancer une conversation</a>.</p>`,
      },
      {
        h2: 'Continue à dire oui à certaines sorties mixtes',
        html: `<p>Inutile d’éviter tous les endroits où les autres boivent, si tu t’y sens à l’aise. Un dîner d’anniversaire, un pot de départ ou un après-midi à la plage peuvent très bien se passer si tu y vas avec un plan : arrive tôt, quand les conversations sont plus faciles, parle à deux ou trois personnes, et pars quand ça commence à tourner en rond. Échanger ton numéro avec quelqu’un avec qui le courant est passé, puis proposer un café ou une marche, fait passer l’amitié sur ton terrain. Notre article pour <a href="../dire-oui-aux-invitations-sans-s-epuiser/">dire oui aux invitations sans t’épuiser</a> t’aide à choisir celles qui valent le coup.</p>`,
      },
      {
        h2: 'Sois celui ou celle qui propose la prochaine sortie',
        html: `<p>Le plus simple pour que les plans te conviennent, c’est de les proposer. Choisis un créneau régulier, comme une marche le samedi matin, une soirée jeux chaque semaine dans un café ou un petit-déjeuner le vendredi, et invite les personnes rencontrées. Garder le même jour et la même heure aide les gens à revenir, et ce sont les habitués qui deviennent des amis. Notre guide pour <a href="../creer-un-petit-groupe-balade-club-lecture/">créer un petit groupe toi-même</a> détaille les premières étapes, et <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> donne la vue d’ensemble.</p>`,
      },
      {
        h2: 'Trouver des gens avec IRLY',
        html: `<p>IRLY est une option parmi d’autres. Tu choisis tes centres d’intérêt, tu rejoins des communautés autour d’eux et tu vois les activités que proposent leurs membres ; rejoindre une communauté ouverte te fait entrer directement dans son chat. Tu peux aussi créer une activité toi-même, comme une marche le matin ou un rendez-vous dans un café, choisir qui la voit et combien de personnes peuvent venir. Si tu préfères commencer entre femmes, IRLY Girl leur est réservé. IRLY est réservé aux personnes de 18 ans et plus.</p>`,
      },
    ],
    faq: [
      { q: 'Peut-on avoir une vie sociale à Dubaï sans boire ?', a: 'Oui. Beaucoup de plans n’ont rien à voir avec l’alcool : le sport, les cours, le bénévolat, les petits-déjeuners et les soirées jeux sont autant de façons simples de rencontrer des gens.' },
      { q: 'Dois-je expliquer pourquoi je ne bois pas ?', a: 'Non. Une réponse courte comme « Je ne bois pas, mais je viens avec plaisir » suffit. Tes raisons t’appartiennent.' },
      { q: 'Faut-il éviter les verres entre collègues ?', a: 'Pas forcément, si tu t’y sens à l’aise. Y passer un moment avec une boisson sans alcool te permet de connaître tes collègues ; tu peux ensuite proposer un déjeuner ou un café à ceux avec qui le courant passe.' },
      { q: 'Et si mes nouveaux amis se retrouvent surtout dans des bars ?', a: 'Rejoins certaines de ces sorties si tu apprécies la compagnie, et propose régulièrement autre chose toi-même, comme un petit-déjeuner ou une marche. Les gens accueillent souvent bien le changement.' },
    ],
    cta: { title: 'Envie de sorties qui ne tournent pas autour d’un bar ?', body: 'Rejoins une communauté autour de ce que tu aimes, ou crée une activité toi-même, et rencontre des gens en vrai.', label: 'Trouver mes gens' },
    related: [
      { label: 'Quoi dire pour lancer une conversation pendant une activité', path: 'fr/blog/quoi-dire-pour-lancer-une-conversation-activite/' },
      { label: 'Dire oui aux invitations sans s’épuiser', path: 'fr/blog/dire-oui-aux-invitations-sans-s-epuiser/' },
      { label: 'Créer un petit groupe toi-même', path: 'fr/blog/creer-un-petit-groupe-balade-club-lecture/' },
      { label: 'Activités de groupe à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Clubs de running à Dubaï', path: 'fr/dubai/clubs-de-running/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-english-not-first-language',
    path: 'blog/make-friends-dubai-english-not-first-language/',
    city: 'Dubai',
    published: '2026-12-23',
    title: 'Make Friends in Dubai With English as a Second Language | IRLY',
    description: 'Making friends in Dubai when English is not your first language: plans where language matters less, phrases that help, and how to grow more confident.',
    h1: 'Making friends in Dubai when English is not your first language',
    lead: 'You do not need perfect English to make friends in Dubai. Start with plans where you do something together, so talking is not the whole evening, keep a few simple phrases ready for the moments that feel awkward, and mix time with people who speak your language with time in English, so your confidence grows week after week.',
    sections: [
      {
        h2: 'Why it feels harder than it is',
        html: `<p>English is the shared language of daily life for many expats in Dubai, so it is easy to feel that every conversation is a test. In a group, people talk fast, use slang and jump between topics, and by the time you have built your sentence the moment has passed. That can make you quieter than you really are, and quieter people get fewer invitations. The good news is that you are rarely the only one: many people around you also speak English as a second or third language, with their own accent and their own gaps. Most of them care far more about whether you are friendly than about your grammar.</p>`,
      },
      {
        h2: 'Choose plans where talking is not the main event',
        html: `<p>When a meeting is built around an activity, you share something before you share words. You can laugh at a missed shot, point at a view or help someone with a move, and conversation comes in short pieces, which are easier to follow. Good starting points:</p>
<ul>
<li><strong>Sport:</strong> running groups, padel, football or a fitness class. Our guide to <a href="../../dubai/running-clubs/">running clubs in Dubai</a> lists the formats to look for.</li>
<li><strong>Hands-on classes:</strong> cooking, art, dance or photography, where the teacher does most of the talking at first.</li>
<li><strong>Games:</strong> board game evenings, where the rules give everyone the same script.</li>
<li><strong>Volunteering:</strong> working side by side on a task, with natural breaks to chat.</li>
</ul>
<p>For more ideas, see our list of <a href="../../dubai/group-activities/">group activities in Dubai</a>. Small groups help too: with four people you can follow every word, with twelve you cannot.</p>`,
      },
      {
        h2: 'A few phrases that make it easier',
        html: `<p>Most stressful moments are the same few, so it helps to prepare the words in advance. When you miss something: “Sorry, could you say that again?” or “I didn’t catch that, what was the name?” When you need time: “Give me a second, I’m looking for the word.” When you want to keep the conversation going without a long sentence: “How did you start doing this?” or “Have you been coming here for long?” Questions are your friend, because the other person does the talking and you learn how people speak here. Saying once, simply, that English is not your first language often helps: people slow down and become more patient. For more openers, read <a href="../what-to-say-start-conversation-activity/">what to say to start a conversation at an activity</a>.</p>`,
      },
      {
        h2: 'Mix your own language with English',
        html: `<p>Spending time with people who speak your language is not a failure: it gives you rest, humour and a sense of home, which you need when everything else is new. For French speakers, our guide to <a href="../../dubai/meet-french-people/">meeting French people in Dubai</a> shows where to start. The risk is only to stay there forever. A simple rhythm works for many people: one plan a week in your own language, one in English. A language exchange is a good bridge, because everyone is there to learn and mistakes are expected. Over time, the English plans stop feeling like work, and some friends from each side end up meeting each other.</p>`,
      },
      {
        h2: 'Building confidence week after week',
        html: `<p>Confidence comes from repetition more than from lessons. Going back to the same activity every week means the same faces, the same vocabulary and less to decode each time; after a month, you know who to sit next to. After a good conversation, a short message works better than a long one: “Nice to meet you today, see you next week?” is enough. If you write more easily than you speak, a group chat lets you take your time and keeps you in touch between meetings. And if loneliness starts to weigh on you for weeks, talking to a professional can help; our guide on <a href="../../dubai/lonely/">feeling lonely in Dubai</a> has more on this. The wider picture is in <a href="../../dubai/make-friends/">how to make friends in Dubai</a>.</p>`,
      },
      {
        h2: 'Finding people through IRLY',
        html: `<p>IRLY is one option among others. Your profile can show the languages you speak, you choose your interests and join communities around them, and each activity has its own chat, so you can write before you meet. You can also create an activity yourself, such as a walk or a game night, choose who can see it and how many people can come. The app is available in English and French, and it is for people aged 18 and over.</p>`,
      },
    ],
    faq: [
      { q: 'Do I need good English to make friends in Dubai?', a: 'No. Many people in Dubai speak English as a second language, and mistakes are normal in mixed groups. What helps most is coming back to the same activity, so people get used to your accent and you to theirs.' },
      { q: 'Is it bad to spend time mostly with people from my country?', a: 'No, it gives you support while you settle. Just add one plan in English each week, so your circle can grow beyond it.' },
      { q: 'What can I do when I do not understand a group conversation?', a: 'Ask a short question like “sorry, what was that?”, or turn to one person and talk one to one. Smaller groups are easier to follow.' },
      { q: 'Should I take English classes before trying to meet people?', a: 'You do not need to wait. Classes help, and a group class is also a place to meet people, but regular activities improve your everyday English faster than waiting until you feel ready.' },
    ],
    cta: { title: 'Want plans where you share more than words?', body: 'Join a community around what you enjoy, or create an activity yourself, and meet people in real life.', label: 'Find my people' },
    related: [
      { label: 'What to say to start a conversation at an activity', path: 'blog/what-to-say-start-conversation-activity/' },
      { label: 'Meeting French people in Dubai', path: 'dubai/meet-french-people/' },
      { label: 'Group activities in Dubai', path: 'dubai/group-activities/' },
      { label: 'Running clubs in Dubai', path: 'dubai/running-clubs/' },
      { label: 'Feeling lonely in Dubai', path: 'dubai/lonely/' },
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-english-not-first-language',
    path: 'fr/blog/se-faire-des-amis-dubai-sans-parler-bien-anglais/',
    city: 'Dubaï',
    published: '2026-12-23',
    title: 'Se faire des amis à Dubaï quand on parle mal anglais | IRLY',
    description: 'Se faire des amis à Dubaï quand l’anglais n’est pas ta langue : des sorties où parler compte moins, des phrases utiles et comment prendre confiance.',
    h1: 'Se faire des amis à Dubaï quand l’anglais n’est pas ta langue maternelle',
    lead: 'Pas besoin d’un anglais parfait pour te faire des amis à Dubaï. Commence par des sorties où vous faites quelque chose ensemble, pour que parler ne soit pas toute la soirée, garde quelques phrases simples pour les moments gênants, et alterne les moments en français et en anglais : ta confiance grandit de semaine en semaine.',
    sections: [
      {
        h2: 'Pourquoi ça paraît plus dur que ça ne l’est',
        html: `<p>L’anglais est la langue commune du quotidien pour beaucoup d’expatriés à Dubaï, et chaque conversation peut vite ressembler à un examen. En groupe, ça parle vite, avec de l’argot, on saute d’un sujet à l’autre, et le temps que tu construises ta phrase, le moment est passé. Résultat : tu parles moins que d’habitude, et les personnes qui parlent peu reçoivent moins d’invitations. La bonne nouvelle, c’est que tu es rarement seul ou seule dans ce cas : beaucoup de gens autour de toi parlent aussi anglais comme deuxième ou troisième langue, avec leur accent et leurs trous de vocabulaire. La plupart regardent bien plus si tu es sympa que si ta grammaire est juste.</p>`,
      },
      {
        h2: 'Choisis des sorties où parler n’est pas l’essentiel',
        html: `<p>Quand une rencontre tourne autour d’une activité, vous partagez quelque chose avant de partager des mots. Tu peux rire d’un tir raté, montrer une vue, aider quelqu’un sur un mouvement, et la conversation vient par petits morceaux, plus faciles à suivre. De bons points de départ :</p>
<ul>
<li><strong>Le sport :</strong> groupes de running, padel, foot ou cours de fitness. Notre guide des <a href="../../dubai/clubs-de-running/">clubs de running à Dubaï</a> explique quels formats chercher.</li>
<li><strong>Les ateliers pratiques :</strong> cuisine, dessin, danse ou photo, où l’animateur parle surtout au début.</li>
<li><strong>Les jeux :</strong> les soirées jeux de société, où les règles donnent à tout le monde le même script.</li>
<li><strong>Le bénévolat :</strong> travailler côte à côte sur une tâche, avec des pauses naturelles pour discuter.</li>
</ul>
<p>Pour d’autres idées, regarde notre liste d’<a href="../../dubai/activites-de-groupe/">activités de groupe à Dubaï</a>. Les petits groupes aident aussi : à quatre, tu suis chaque mot ; à douze, impossible.</p>`,
      },
      {
        h2: 'Quelques phrases qui simplifient tout',
        html: `<p>Les moments stressants sont presque toujours les mêmes, alors prépare tes mots à l’avance. Quand tu as raté quelque chose : « Sorry, could you say that again? » ou « I didn’t catch that, what was the name? » Quand tu as besoin de temps : « Give me a second, I’m looking for the word. » Pour relancer sans longue phrase : « How did you start doing this? » ou « Have you been coming here for long? » Les questions sont tes alliées : l’autre parle, et tu apprends comment les gens s’expriment ici. Dire une fois, simplement, que l’anglais n’est pas ta langue maternelle aide souvent : les gens ralentissent et deviennent plus patients. Pour d’autres façons de lancer la discussion, lis <a href="../quoi-dire-pour-lancer-une-conversation-activite/">quoi dire pour lancer une conversation à une activité</a>.</p>`,
      },
      {
        h2: 'Alterne le français et l’anglais',
        html: `<p>Passer du temps avec des francophones n’est pas un échec : ça te repose, te fait rire et te donne un petit air de chez toi, ce dont tu as besoin quand tout le reste est nouveau. Notre guide pour <a href="../../dubai/rencontrer-des-francais/">rencontrer des Français à Dubaï</a> te montre par où commencer. Le seul risque, c’est d’y rester pour toujours. Un rythme simple marche pour beaucoup de gens : une sortie par semaine en français, une en anglais. Un échange linguistique fait un bon pont, parce que tout le monde est là pour apprendre et que les erreurs sont attendues. Avec le temps, les sorties en anglais ne te demandent plus d’effort, et des amis des deux côtés finissent par se rencontrer.</p>`,
      },
      {
        h2: 'Prendre confiance, semaine après semaine',
        html: `<p>La confiance vient de la répétition plus que des cours. Revenir chaque semaine à la même activité, c’est retrouver les mêmes visages, le même vocabulaire, et avoir moins à décoder à chaque fois ; au bout d’un mois, tu sais à côté de qui t’asseoir. Après une bonne discussion, un message court vaut mieux qu’un long : « Nice to meet you today, see you next week? » suffit. Si tu écris plus facilement que tu ne parles, un chat de groupe te laisse prendre ton temps et garde le lien entre deux rencontres. Et si la solitude te pèse pendant des semaines, en parler à un professionnel peut t’aider ; notre guide sur la <a href="../../dubai/solitude/">solitude à Dubaï</a> en dit plus. La vue d’ensemble est dans <a href="../../dubai/se-faire-des-amis/">comment se faire des amis à Dubaï</a>.</p>`,
      },
      {
        h2: 'Trouver du monde avec IRLY',
        html: `<p>IRLY est une option parmi d’autres. Ton profil peut indiquer les langues que tu parles, tu choisis tes centres d’intérêt et rejoins des communautés autour d’eux, et chaque activité a son propre chat, pour écrire avant de vous voir. Tu peux aussi créer une activité toi-même, comme une balade ou une soirée jeux, choisir qui peut la voir et combien de personnes peuvent venir. L’app existe en français et en anglais, et elle est réservée aux plus de 18 ans.</p>`,
      },
    ],
    faq: [
      { q: 'Faut-il bien parler anglais pour se faire des amis à Dubaï ?', a: 'Non. Beaucoup de gens à Dubaï parlent anglais comme deuxième langue, et les erreurs sont normales dans les groupes mixtes. Ce qui aide le plus, c’est de revenir à la même activité : les gens s’habituent à ton accent, et toi au leur.' },
      { q: 'Est-ce mal de rester surtout avec des francophones ?', a: 'Non, ça te soutient pendant que tu t’installes. Ajoute simplement une sortie en anglais chaque semaine pour que ton cercle s’élargisse.' },
      { q: 'Que faire quand je ne suis pas une conversation de groupe ?', a: 'Pose une question courte comme « sorry, what was that? », ou tourne-toi vers une personne pour parler à deux. Les petits groupes sont plus faciles à suivre.' },
      { q: 'Faut-il prendre des cours d’anglais avant de chercher à rencontrer du monde ?', a: 'Pas besoin d’attendre. Les cours aident, et un cours en groupe est aussi un endroit pour rencontrer des gens, mais revenir à une activité régulière fait progresser ton anglais du quotidien plus vite que d’attendre de te sentir prêt ou prête.' },
    ],
    cta: { title: 'Envie de sorties où l’on partage plus que des mots ?', body: 'Rejoins une communauté autour de ce que tu aimes, ou crée une activité toi-même, et rencontre des gens en vrai.', label: 'Trouver mes gens' },
    related: [
      { label: 'Quoi dire pour lancer une conversation à une activité', path: 'fr/blog/quoi-dire-pour-lancer-une-conversation-activite/' },
      { label: 'Rencontrer des Français à Dubaï', path: 'fr/dubai/rencontrer-des-francais/' },
      { label: 'Activités de groupe à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Clubs de running à Dubaï', path: 'fr/dubai/clubs-de-running/' },
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-student-intern-dubai',
    path: 'blog/make-friends-dubai-student-intern/',
    city: 'Dubai',
    published: '2026-12-25',
    title: 'Make Friends in Dubai as a Student or Intern | IRLY',
    description: 'Making friends in Dubai as a student or intern: use your campus or office first, plans on a small budget, and how to build a circle when your stay is short.',
    h1: 'Making friends in Dubai as a student or intern',
    lead: 'As a student or intern in Dubai, your campus or office is the fastest place to start: say yes to the first invitations, join one club or group and suggest simple plans yourself. Add one activity outside your course or company, keep plans cheap so you can go often, and start early, because a semester or a six-month internship passes quickly.',
    sections: [
      {
        h2: 'What makes it different for students and interns',
        html: `<p>Three things change the usual advice. Your time is limited: a semester, a year or a few months of internship, so waiting until you feel settled costs you a large share of your stay. Your budget is often small, which rules out a city full of expensive brunches and makes cheap, repeatable plans more useful. And you arrive with a ready-made group, your class or your intern cohort, who are new too and usually just as keen to make plans. That last point is your biggest advantage, and it fades after the first weeks, once everyone has found their people.</p>`,
      },
      {
        h2: 'Start with your campus or your office',
        html: `<p>The first weeks are when people are most open, so use them. Say yes to welcome events, even the slightly awkward ones, and stay for the drink or the coffee afterwards, which is where conversations happen. Join one student club or society and go every time for a month rather than trying five once. Study groups turn classmates into friends faster than lectures, because you work on something together.</p>
<p>As an intern, eat lunch with the other interns or your team rather than at your desk, and suggest one simple plan in the first fortnight: “A few of us are going for dinner on Thursday, want to come?” Colleagues may be at a different stage of life, but they know the city. Our guide to <a href="../make-friends-at-work-dubai/">making friends at work in Dubai</a> covers how to turn colleagues into friends without making it awkward.</p>`,
      },
      {
        h2: 'Plans that fit a student budget',
        html: `<p>The plans that build friendships are the ones you can repeat, and cheap plans are the easiest to repeat. A few that work well: a walk or a run at the same time each week, a beach evening with everyone bringing food, a picnic in a park when the weather allows, a board game evening at someone’s flat, or cooking together and sharing the cost. Free events in the city, such as some exhibitions, markets and community sports, are a good way to try something new as a group. Our list of <a href="../../dubai/free-social-activities/">free social activities in Dubai</a> has more ideas. When a plan does cost money, say so in the invitation, so nobody has to ask. If you do not drink alcohol, <a href="../make-friends-without-drinking-dubai/">making friends without alcohol</a> lists plans that do not revolve around a bar.</p>`,
      },
      {
        h2: 'Meeting people beyond your course or company',
        html: `<p>Friends only from your class or office can feel limited, and they often leave when you do. One regular activity outside that circle gives you people of other ages and backgrounds: a sport, a language exchange, a class or <a href="../volunteering-meet-people-dubai/">volunteering</a>, which also looks good on a CV. Choose something weekly at a fixed time, so you see the same faces; our piece on <a href="../weekly-routine-see-same-people-again/">building a weekly routine</a> explains why that matters more than the activity itself. For a wider list, see <a href="../../dubai/group-activities/">group activities in Dubai</a>.</p>`,
      },
      {
        h2: 'When your stay is short',
        html: `<p>A short stay means you cannot rely on time alone, so be the one who proposes. Suggest a plan in your first month, not your third; exchange numbers on the day you meet someone you get on with; and follow up within a few days. Do not hold back because you are leaving: many friendships from a semester abroad or an internship last for years, through visits and messages. If loneliness grows despite your efforts, or starts to affect your studies or sleep, talk to someone: if you are enrolled, ask your university's student services whether they offer counselling, and a doctor or a mental health professional can help too; it is a normal step.</p>`,
      },
      {
        h2: 'Finding people through IRLY',
        html: `<p>IRLY is one option among others, for people aged 18 and over. You choose your interests, join communities around them and see activities that other members create; each activity has its own chat, so you can write before you meet. You can also create one yourself, such as a walk or a game night, and choose who can see it and how many people can come. Use it alongside your campus, your workplace and local groups, not instead of them.</p>`,
      },
    ],
    faq: [
      { q: 'Should I only make friends with students from my own country?', a: 'Starting there is natural, and a shared language helps in the first weeks. Add one activity with people from elsewhere, so your circle does not depend on one group.' },
      { q: 'Is it hard to make friends as an intern in Dubai?', a: 'It can feel that way, because colleagues already have their lives set up. Other interns are the easiest place to start, and one weekly activity outside work widens your circle.' },
      { q: 'How do I turn down expensive plans without being left out?', a: 'Say it simply and suggest something cheaper: “I will skip the brunch, but I am up for a walk on Saturday.” Others on a tight budget are often relieved.' },
      { q: 'How do I stay in touch with friends after my semester or internship ends?', a: 'Before you leave, start a group chat with the people you see most and agree on a first call or a visit. A date in the diary keeps a friendship going better than a vague promise.' },
    ],
    cta: { title: 'Want to meet people outside your class or office?', body: 'Join a community around what you enjoy, or create a simple plan yourself, and meet people in real life.', label: 'Find my people' },
    related: [
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Making friends at work in Dubai', path: 'blog/make-friends-at-work-dubai/' },
      { label: 'Free social activities in Dubai', path: 'dubai/free-social-activities/' },
      { label: 'Volunteering to meet people in Dubai', path: 'blog/volunteering-meet-people-dubai/' },
      { label: 'Group activities in Dubai', path: 'dubai/group-activities/' },
      { label: 'Feeling lonely in Dubai', path: 'dubai/lonely/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-student-intern-dubai',
    path: 'fr/blog/se-faire-des-amis-dubai-etudiant-stagiaire/',
    city: 'Dubaï',
    published: '2026-12-25',
    title: 'Se faire des amis à Dubaï, étudiant ou stagiaire | IRLY',
    description: 'Étudiant ou stagiaire à Dubaï ? Commence par ton campus ou ton bureau, choisis des sorties à petit budget et crée ton cercle vite, même pour un séjour court.',
    h1: 'Se faire des amis à Dubaï quand on est étudiant ou stagiaire',
    lead: 'Étudiant ou stagiaire à Dubaï, c’est ton campus ou ton bureau qui te fera rencontrer du monde le plus vite : dis oui aux premières invitations, rejoins un club ou un groupe et propose toi-même des sorties simples. Ajoute une activité hors de ta formation ou de ton entreprise, garde des plans pas chers pour pouvoir y aller souvent, et commence tôt, car un semestre ou un stage de six mois passe vite.',
    sections: [
      {
        h2: 'Ce qui change quand on est étudiant ou stagiaire',
        html: `<p>Trois choses changent les conseils habituels. Ton temps est compté : un semestre, une année ou quelques mois de stage, donc attendre d’avoir trouvé tes marques te coûte une bonne partie de ton séjour. Ton budget est souvent serré, ce qui exclut les brunchs chers et rend plus utiles les sorties bon marché qu’on peut refaire. Et tu arrives avec un groupe tout trouvé, ta promo ou les autres stagiaires, nouveaux eux aussi et en général tout aussi partants. C’est ton meilleur atout, et il s’efface après les premières semaines, une fois que chacun a trouvé sa bande.</p>`,
      },
      {
        h2: 'Commence par ton campus ou ton bureau',
        html: `<p>Les premières semaines sont celles où les gens sont le plus ouverts, alors profites-en. Dis oui aux événements d’accueil, même un peu gênants, et reste pour le verre ou le café d’après, c’est là que les conversations commencent. Rejoins un club ou une association étudiante et vas-y à chaque fois pendant un mois, plutôt que d’en essayer cinq une seule fois. Les groupes de travail transforment les camarades en amis plus vite que les cours, parce que vous faites quelque chose ensemble.</p>
<p>En stage, déjeune avec les autres stagiaires ou ton équipe plutôt qu’à ton bureau, et propose une sortie simple dans les quinze premiers jours : « On va dîner à quelques-uns jeudi, tu viens ? » Tes collègues n’en sont peut-être pas au même moment de leur vie, mais ils connaissent la ville. Notre article pour <a href="../amis-au-travail-dubai/">se faire des amis au travail à Dubaï</a> explique comment passer de collègue à ami sans que ce soit gênant.</p>`,
      },
      {
        h2: 'Des sorties qui tiennent dans un budget étudiant',
        html: `<p>Les sorties qui créent des amitiés sont celles qu’on peut refaire, et les moins chères sont les plus faciles à refaire. Quelques idées qui marchent : une balade ou un footing à la même heure chaque semaine, une fin de journée à la plage où chacun apporte à manger, un pique-nique dans un parc quand la météo le permet, une soirée jeux de société chez quelqu’un, ou cuisiner ensemble en partageant les frais. Les événements gratuits de la ville, comme certaines expositions, marchés et activités sportives ouvertes à tous, permettent d’essayer du nouveau en groupe. Notre liste d’<a href="../../dubai/activites-gratuites/">activités gratuites à Dubaï</a> donne d’autres idées. Quand une sortie coûte de l’argent, dis-le dans l’invitation, pour que personne n’ait à demander. Si tu ne bois pas d’alcool, <a href="../se-faire-des-amis-sans-alcool-dubai/">se faire des amis à Dubaï quand on ne boit pas</a> propose des sorties qui ne tournent pas autour d’un bar.</p>`,
      },
      {
        h2: 'Rencontrer du monde au-delà de ta promo ou de ton entreprise',
        html: `<p>Des amis seulement dans ta promo ou ton bureau, c’est vite limité, et ils partent souvent en même temps que toi. Une activité régulière en dehors de ce cercle te fait rencontrer des gens d’autres âges et d’autres horizons : un sport, un échange linguistique, un cours ou le <a href="../benevolat-rencontrer-du-monde-dubai/">bénévolat</a>, qui fait aussi bien sur un CV. Choisis quelque chose chaque semaine, à heure fixe, pour revoir les mêmes têtes ; notre article sur <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">la routine hebdomadaire</a> explique pourquoi ça compte plus que l’activité elle-même. Pour une liste plus large, jette un œil aux <a href="../../dubai/activites-de-groupe/">activités de groupe à Dubaï</a>.</p>`,
      },
      {
        h2: 'Quand ton séjour est court',
        html: `<p>Avec un séjour court, tu ne peux pas compter sur le temps qui passe, alors sois celui ou celle qui propose. Propose une sortie dès ton premier mois, pas le troisième ; échange ton numéro le jour où tu rencontres quelqu’un avec qui le courant passe ; et relance dans les jours qui suivent. Ne te retiens pas parce que tu vas partir : beaucoup d’amitiés nées pendant un semestre à l’étranger ou un stage durent des années, entre visites et messages. Si la solitude s’installe malgré tes efforts, ou commence à peser sur tes études ou ton sommeil, parles-en : si tu es inscrit dans une université, demande au service de la vie étudiante s’il propose un accompagnement psychologique, et un médecin ou un professionnel de santé mentale peut aussi t’aider ; c’est une démarche normale.</p>`,
      },
      {
        h2: 'Trouver du monde avec IRLY',
        html: `<p>IRLY est une option parmi d’autres, pour les personnes de 18 ans et plus. Tu choisis tes centres d’intérêt, tu rejoins des communautés autour d’eux et tu vois les activités créées par d’autres membres ; chaque activité a sa discussion, pour écrire avant de se voir. Tu peux aussi en créer une toi-même, comme une balade ou une soirée jeux, et choisir qui peut la voir et combien de personnes peuvent venir. Utilise-la en plus de ton campus, de ton travail et des groupes locaux, pas à leur place.</p>`,
      },
    ],
    faq: [
      { q: 'Faut-il se faire des amis seulement avec des étudiants de son pays ?', a: 'Commencer par là est naturel, et une langue commune aide les premières semaines. Ajoute une activité avec des gens d’ailleurs, pour que ton cercle ne dépende pas d’un seul groupe.' },
      { q: 'Est-ce difficile de se faire des amis en stage à Dubaï ?', a: 'On peut le ressentir, parce que les collègues ont déjà leur vie. Les autres stagiaires sont le point de départ le plus simple, et une activité par semaine en dehors du travail élargit ton cercle.' },
      { q: 'Comment refuser une sortie trop chère sans être mis de côté ?', a: 'Dis-le simplement et propose une option moins chère : « Je ne viendrai pas au brunch, mais je suis partant pour une balade samedi. » Ceux qui ont un petit budget sont souvent soulagés.' },
      { q: 'Comment garder le contact après la fin du semestre ou du stage ?', a: 'Avant de partir, crée un groupe avec les personnes que tu vois le plus et fixe avec eux un premier appel ou une visite. Une date dans l’agenda entretient mieux une amitié qu’une vague promesse.' },
    ],
    cta: { title: 'Envie de rencontrer du monde hors de ta promo ou de ton bureau ?', body: 'Rejoins une communauté autour de ce que tu aimes, ou crée toi-même une sortie simple, et rencontre des gens en vrai.', label: 'Trouver mon groupe' },
    related: [
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Se faire des amis au travail à Dubaï', path: 'fr/blog/amis-au-travail-dubai/' },
      { label: 'Activités gratuites à Dubaï', path: 'fr/dubai/activites-gratuites/' },
      { label: 'Le bénévolat pour rencontrer du monde à Dubaï', path: 'fr/blog/benevolat-rencontrer-du-monde-dubai/' },
      { label: 'Activités de groupe à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-shift-work-social-life',
    path: 'blog/shift-work-social-life-dubai/',
    city: 'Dubai',
    published: '2026-12-28',
    title: 'Shift Work and a Social Life in Dubai: Meeting People | IRLY',
    description: 'Shift work in Dubai and no social life? Build friendships around your hours: people on your rota, daytime and late plans, and one regular slot you protect.',
    h1: 'Shift work and a social life in Dubai: meeting people on odd hours',
    lead: 'On shifts, most social plans happen while you are working or sleeping, so stop chasing the standard evening and weekend slots. Build around your own hours: the people on your rota, daytime and late plans that suit your days off, and one regular activity you protect when the rota comes out. A few friends who share your rhythm are worth more than a full calendar you can never join.',
    sections: [
      {
        h2: 'Why shifts make it harder',
        html: `<p>The usual advice assumes a nine-to-five: an after-work drink, a Saturday brunch, a weekly class on Tuesday evening. On rotating shifts you miss half of these, and the ones you make you often reach tired. Invitations stop after a few refusals, because people assume you are never free. The problem is rarely you; it is that the city’s social calendar runs on a timetable you do not keep. That changes the strategy: instead of fitting into other people’s plans, you make plans that fit your week, and you tell people when you are actually free.</p>`,
      },
      {
        h2: 'Start with the people on your rota',
        html: `<p>The people who share your hours are the easiest friends to make, because their free time matches yours. The break, the handover and the walk to the car or the metro after a shift are when people talk about something other than work. Suggest small plans that follow the shift naturally: breakfast after a night, a coffee before a late start, a meal on the day off you share. Keep it light and specific: “A few of us are getting breakfast after Thursday’s night shift, want to come?” Our guide to <a href="../make-friends-at-work-dubai/">making friends at work in Dubai</a> covers how to do this without making it awkward, and what to watch across a reporting line.</p>`,
      },
      {
        h2: 'Plans that fit odd hours',
        html: `<p>Plenty of things happen outside the evening and the weekend, and some suit shift workers better than anyone:</p>
<ul>
<li><strong>Early mornings.</strong> Walking and running groups often meet before work; if you finish a night or start late, you can join them.</li>
<li><strong>Weekday daytime.</strong> Classes, gyms and sports sessions are quieter during the day, and the regulars at those hours are often shift workers, parents or freelancers with the same gap to fill.</li>
<li><strong>Late evenings.</strong> In the cooler months especially, beaches, parks and some sports courts stay busy after dark, which suits a late finish or a day off before a night.</li>
<li><strong>Your own plan.</strong> If nothing exists at your hours, create it: a Wednesday-morning walk or a game of padel on your usual day off. Others on unusual hours are often looking for exactly that.</li>
</ul>
<p>For more ideas by type of activity, see <a href="../../dubai/group-activities/">group activities in Dubai</a>.</p>`,
      },
      {
        h2: 'Protect one regular slot',
        html: `<p>Friendships grow from seeing the same people again, which is the hardest thing on a changing rota. Pick one slot that you can keep most weeks, such as the morning after your last night or the first day of your days off, and attach one activity to it. When the rota comes out, put that slot in first, the way you would a doctor’s appointment. Our piece on <a href="../weekly-routine-see-same-people-again/">building a weekly routine that brings the same faces back</a> explains why regularity matters more than the activity itself.</p>
<p>With friends who work standard hours, share your rota or your next free days rather than waiting to be asked. “I am free Tuesday and Wednesday next week, does either work for lunch?” gets a real answer; “let me know when you are free” rarely does.</p>`,
      },
      {
        h2: 'Look after sleep and energy',
        html: `<p>Seeing people on no sleep does neither you nor the friendship any good, and cancelling at the last minute again and again wears down an invitation faster than a clear no. Plan social time where it costs the least: after a proper sleep, not between two nights. Short plans count: a coffee or a walk keeps a friendship going between longer meetings. If the isolation of shift work starts to weigh on your mood, or your sleep stays poor for weeks, talk to a doctor or a mental health professional; it is a normal step, and our guide to <a href="../../dubai/lonely/">feeling lonely in Dubai</a> lists where to start.</p>`,
      },
      {
        h2: 'Finding people through IRLY',
        html: `<p>IRLY is one option among others, for people aged 18 and over. You choose your interests, join communities around them and see activities that other members create, each with its date and time, so you can pick the ones that fit your days off. You can also create an activity yourself at the hour that suits you, such as a morning walk, and choose who can see it and how many people can come; each activity has its own chat, so you can write before you meet.</p>`,
      },
    ],
    faq: [
      { q: 'Is it safe to meet new people very early or late at night?', a: 'Pick busy public places, tell someone where you are going, and arrange your own way home before you go. If something feels wrong, you can leave without explaining.' },
      { q: 'How do I stay in touch when our hours never match?', a: 'Send a message or a voice note when it suits you and let them answer when it suits them. A short exchange between meetings keeps the link until you can see each other.' },
      { q: 'Should I only make friends with people who work shifts too?', a: 'They are the easiest to see often, so start there. Keep one or two friends on standard hours too, so your circle does not depend on one rota.' },
      { q: 'Can I bring a colleague to an activity with people I do not know?', a: 'Yes, going with someone from your shift makes the first time easier. Just make sure you both talk to other people, not only to each other.' },
    ],
    cta: { title: 'Free when everyone else is at work?', body: 'Find activities at the hours that suit you, or create your own, and meet people in real life.', label: 'Find my people' },
    related: [
      { label: 'Making friends at work in Dubai', path: 'blog/make-friends-at-work-dubai/' },
      { label: 'A weekly routine that brings the same faces back', path: 'blog/weekly-routine-see-same-people-again/' },
      { label: 'Group activities in Dubai', path: 'dubai/group-activities/' },
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Feeling lonely in Dubai', path: 'dubai/lonely/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-shift-work-social-life',
    path: 'fr/blog/horaires-decales-vie-sociale-dubai/',
    city: 'Dubaï',
    published: '2026-12-28',
    title: 'Horaires décalés à Dubaï : garder une vie sociale | IRLY',
    description: 'Horaires décalés à Dubaï et plus de vie sociale ? Construis tes amitiés autour de tes horaires : collègues d’équipe, sorties en journée et un créneau protégé.',
    h1: 'Horaires décalés et vie sociale à Dubaï : rencontrer du monde à contretemps',
    lead: 'En horaires décalés, la plupart des sorties ont lieu pendant que tu travailles ou que tu dors : arrête de viser le soir et le week-end classiques. Construis autour de tes propres horaires : les gens de ton équipe, des sorties en journée ou tard qui collent à tes jours de repos, et une activité régulière que tu protèges dès que le planning tombe. Quelques amis qui partagent ton rythme valent mieux qu’un agenda plein auquel tu ne peux jamais participer.',
    sections: [
      {
        h2: 'Pourquoi les horaires décalés compliquent tout',
        html: `<p>Les conseils habituels supposent des horaires de bureau : un verre après le travail, un brunch le samedi, un cours le mardi soir. En horaires tournants, tu en rates la moitié, et ceux que tu attrapes, tu les vis avec la fatigue du service. Les invitations s’arrêtent après quelques refus, parce que les gens pensent que tu n’es jamais libre. Le problème vient rarement de toi : le calendrier social de la ville suit un rythme qui n’est pas le tien. Ça change la stratégie : au lieu de te caler sur les plans des autres, tu proposes des plans qui collent à ta semaine, et tu dis clairement quand tu es libre.</p>`,
      },
      {
        h2: 'Commence par les gens de ton équipe',
        html: `<p>Ceux qui ont les mêmes horaires que toi sont les amis les plus faciles à se faire, parce que leur temps libre tombe en même temps que le tien. La pause, la relève et le trajet jusqu’à la voiture ou au métro après le service sont les moments où l’on parle d’autre chose que du travail. Propose de petits plans qui suivent naturellement le service : un petit-déjeuner après une nuit, un café avant une prise de poste tardive, un repas le jour de repos que vous avez en commun. Reste léger et précis : « On va prendre un petit-déj à quelques-uns après la nuit de jeudi, tu viens ? » Notre article pour <a href="../amis-au-travail-dubai/">se faire des amis au travail à Dubaï</a> explique comment s’y prendre sans que ce soit gênant, et à quoi faire attention dans une ligne hiérarchique.</p>`,
      },
      {
        h2: 'Des sorties qui collent aux horaires décalés',
        html: `<p>Beaucoup de choses se passent en dehors du soir et du week-end, et certaines conviennent mieux aux horaires décalés qu’à n’importe qui :</p>
<ul>
<li><strong>Tôt le matin.</strong> Les groupes de marche et de course se retrouvent souvent avant le travail ; si tu sors d’une nuit ou commences tard, tu peux les rejoindre.</li>
<li><strong>En journée, en semaine.</strong> Les cours, les salles de sport et les séances sportives sont plus calmes en journée, et les habitués de ces heures-là sont souvent eux aussi en horaires décalés, parents ou indépendants, avec le même vide à combler.</li>
<li><strong>Tard le soir.</strong> Surtout pendant les mois plus frais, plages, parcs et certains terrains de sport restent animés après la tombée de la nuit, ce qui convient à une fin de service tardive ou à un jour de repos avant une nuit.</li>
<li><strong>Ton propre plan.</strong> Si rien n’existe à tes horaires, crée-le : une balade le mercredi matin ou un padel pendant ton jour de repos habituel. D’autres personnes aux horaires inhabituels cherchent souvent exactement ça.</li>
</ul>
<p>Pour d’autres idées par type d’activité, jette un œil aux <a href="../../dubai/activites-de-groupe/">activités de groupe à Dubaï</a>.</p>`,
      },
      {
        h2: 'Protège un créneau régulier',
        html: `<p>Les amitiés naissent en revoyant les mêmes personnes, et c’est justement ce qui est le plus dur avec un planning qui change. Choisis un créneau que tu peux garder la plupart des semaines, comme le matin après ta dernière nuit ou le premier de tes jours de repos, et associes-y une activité. Quand le planning tombe, place ce créneau en premier, comme un rendez-vous chez le médecin. Notre article sur <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">la routine qui fait revoir les mêmes personnes</a> explique pourquoi la régularité compte plus que l’activité elle-même.</p>
<p>Avec tes amis aux horaires classiques, partage ton planning ou tes prochains jours libres au lieu d’attendre qu’on te le demande. « Je suis libre mardi et mercredi la semaine prochaine, un déjeuner, ça te dit ? » appelle une vraie réponse ; « dis-moi quand tu es dispo » en obtient rarement une.</p>`,
      },
      {
        h2: 'Prends soin de ton sommeil et de ton énergie',
        html: `<p>Voir du monde sans avoir dormi ne fait du bien ni à toi ni à l’amitié, et annuler au dernier moment, encore et encore, use une invitation plus vite qu’un non clair. Place tes moments sociaux là où ils coûtent le moins : après une vraie nuit de sommeil, pas entre deux nuits de travail. Les plans courts comptent aussi : un café ou une balade entretient une amitié entre deux rencontres plus longues. Si l’isolement des horaires décalés commence à peser sur ton moral, ou si ton sommeil reste mauvais pendant des semaines, parles-en à un médecin ou à un professionnel de santé mentale ; c’est une démarche normale, et notre guide sur <a href="../../dubai/solitude/">la solitude à Dubaï</a> indique par où commencer.</p>`,
      },
      {
        h2: 'Trouver du monde avec IRLY',
        html: `<p>IRLY est une option parmi d’autres, pour les personnes de 18 ans et plus. Tu choisis tes centres d’intérêt, tu rejoins des communautés autour d’eux et tu vois les activités créées par d’autres membres, chacune avec sa date et son heure, pour choisir celles qui tombent sur tes jours de repos. Tu peux aussi créer une activité à l’heure qui te convient, comme une balade le matin, et choisir qui peut la voir et combien de personnes peuvent venir ; chaque activité a sa discussion, pour écrire avant de se voir.</p>`,
      },
    ],
    faq: [
      { q: 'Est-ce prudent de rencontrer du monde très tôt ou tard le soir ?', a: 'Choisis des lieux publics fréquentés, dis à quelqu’un où tu vas et prévois ton retour avant de partir. Si quelque chose te met mal à l’aise, tu peux partir sans te justifier.' },
      { q: 'Comment garder le contact quand nos horaires ne collent jamais ?', a: 'Envoie un message ou un vocal quand ça t’arrange, et laisse l’autre répondre quand ça l’arrange. Un petit échange entre deux rencontres entretient le lien jusqu’à la prochaine fois.' },
      { q: 'Faut-il se faire des amis seulement parmi les gens en horaires décalés ?', a: 'Ce sont les plus faciles à voir souvent, alors commence par eux. Garde aussi un ou deux amis aux horaires classiques, pour que ton cercle ne dépende pas d’un seul planning.' },
      { q: 'Je peux venir avec un collègue à une activité où je ne connais personne ?', a: 'Oui, venir avec quelqu’un de ton équipe rend la première fois plus facile. Veille juste à parler tous les deux à d’autres personnes, pas seulement entre vous.' },
    ],
    cta: { title: 'Libre quand tout le monde travaille ?', body: 'Trouve des activités aux heures qui te conviennent, ou crée la tienne, et rencontre des gens en vrai.', label: 'Trouver mon groupe' },
    related: [
      { label: 'Se faire des amis au travail à Dubaï', path: 'fr/blog/amis-au-travail-dubai/' },
      { label: 'Une routine qui fait revoir les mêmes personnes', path: 'fr/blog/routine-hebdomadaire-revoir-les-memes-personnes/' },
      { label: 'Activités de groupe à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-new-parents-friends',
    path: 'blog/new-parents-make-friends-dubai/',
    city: 'Dubai',
    published: '2026-12-30',
    title: 'New Parents in Dubai: Making Friends After a Baby | IRLY',
    description: 'New parent in Dubai and feeling cut off? Meet other parents at baby classes and parks, keep old friends close, and protect one hour a week that is yours.',
    h1: 'New parents in Dubai: making friends after a baby',
    lead: 'A baby changes your social life overnight: evenings disappear, old friends drift to a different rhythm, and your days fill with feeds and naps. The fastest way back is other parents at the same stage, met where you already go with the baby, plus one regular hour that belongs to you. Small, repeated contact matters far more than big plans you can no longer make.',
    sections: [
      {
        h2: 'Why the first year can feel lonely',
        html: `<p>Before the baby, your social life probably ran on evenings, weekends and spontaneity. All three vanish at once. If you moved to Dubai not long ago, there is often no family nearby to share the load, and friends without children keep the old timetable: brunches that start at nap time, dinners that end after bedtime. Parental leave often gives one parent long days at home with an adult conversation or two, while the other goes back to work and sees the change mostly at night. None of this means anything is wrong with you. It means the way you used to meet people no longer fits your day, and you need a new one.</p>`,
      },
      {
        h2: 'Meet parents at the same stage',
        html: `<p>The people who understand your week best are those with a baby of the same age. Their naps, their worries and their free hours look like yours, so plans are easy to make. You meet them where babies already take you:</p>
<ul>
<li><strong>Baby classes.</strong> Music, swimming, sensory play or baby yoga: the same group every week, which is exactly what turns a face into a friend.</li>
<li><strong>Parks and play areas at the same hour.</strong> Go at a regular time and you will see the same parents again; a question about sleep or a pram is an easy opener.</li>
<li><strong>Antenatal and parent groups.</strong> People you met before the birth are now going through the same weeks; a group chat that stays active is worth keeping.</li>
<li><strong>Your building or neighbourhood.</strong> Lifts, lobbies and pools often have parents who live minutes away, the easiest kind of friend to see often.</li>
</ul>
<p>Our guide to <a href="../../dubai/make-friends/">making friends in Dubai</a> covers the wider picture, from communities to first messages.</p>`,
      },
      {
        h2: 'Turn a nice chat into a second meeting',
        html: `<p>Most parent conversations end with “see you around”, and then nobody does. Make the next step concrete before you leave: “We are at the park again on Thursday morning, want to join?” or “Shall we get a coffee after class next week?” Plans built around the baby’s routine are the ones that happen: a walk with prams, a coffee where a feed is no problem, a play date at home. Swap numbers on the spot, and send a short message the same day so the link does not fade. Seeing the same people regularly is what makes a friendship stick, as our piece on <a href="../weekly-routine-see-same-people-again/">a weekly routine that brings the same faces back</a> explains.</p>`,
      },
      {
        h2: 'Keep your old friends, on new terms',
        html: `<p>Friends without children often hold back because they do not want to intrude or do not know what you can manage. Tell them. Suggest what works now: a walk with the pram, a lunch near your home, an hour at your place while the baby sleeps. Accept that late nights are paused rather than gone. Keep asking about their lives too, so the friendship stays about both of you and not only the baby. If you are raising your child alone, our guide to <a href="../single-parent-make-friends-dubai/">making friends as a single parent in Dubai</a> looks at the extra challenges of doing it solo.</p>`,
      },
      {
        h2: 'One hour that belongs to you',
        html: `<p>Between work, feeds and sleep, social time without the baby rarely happens by chance. Agree with your partner, or someone you trust, on one regular slot each week when you are off duty: a sport, a class, a coffee with a friend. It does not need to be long; it needs to come back every week. It also gives you a life outside parenthood, which most new parents miss more than they expect.</p>
<p>Feeling low after a birth is common, for mothers and fathers. If sadness, anxiety or exhaustion last for more than a couple of weeks, or you find it hard to enjoy anything, talk to your doctor, your midwife or a mental health professional; it is a normal step, and support exists for exactly this. Our guide to <a href="../../dubai/lonely/">feeling lonely in Dubai</a> lists where to start.</p>
<p>If you are in danger or think about harming yourself or your baby, call the emergency services straight away: <strong>999</strong> (police) or <strong>998</strong> (ambulance) in the UAE.</p>`,
      },
      {
        h2: 'Finding people through IRLY',
        html: `<p>IRLY is one option among others, for people aged 18 and over. You choose your interests, join communities around them and see activities that other members create, each with its date and time, so you can pick the ones that fit around naps. You can also create an activity yourself, such as a morning walk, and choose who can see it and how many people can come; each activity has its own chat, so you can write before you meet.</p>`,
      },
    ],
    faq: [
      { q: 'Can I bring my baby when I meet new people?', a: 'Yes, and with other parents it is usually expected. Choose places where a pram fits and a feed or a nappy change is easy, and keep the first meeting short.' },
      { q: 'What if I do not have much in common with other parents apart from the baby?', a: 'The baby is a starting point, not the whole friendship. Keep meeting a few people; with some of them you will soon talk about everything else too.' },
      { q: 'Is it awkward to message a parent I have met only once?', a: 'Not at all; most are hoping someone will. Mention where you met, suggest one simple plan that fits around naps, and leave it there if they do not reply.' },
      { q: 'How do I meet people if I work full time again?', a: 'Use the times you already have: weekend classes for the baby, the park on your days off, and one regular evening or weekend hour for yourself.' },
    ],
    cta: { title: 'New to parenthood, and to the city?', body: 'Find activities that fit around naps, or create your own, and meet people in real life.', label: 'Find my people' },
    related: [
      { label: 'Making friends in Dubai as a single parent', path: 'blog/single-parent-make-friends-dubai/' },
      { label: 'A weekly routine that brings the same faces back', path: 'blog/weekly-routine-see-same-people-again/' },
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Group activities in Dubai', path: 'dubai/group-activities/' },
      { label: 'Feeling lonely in Dubai', path: 'dubai/lonely/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-new-parents-friends',
    path: 'fr/blog/jeunes-parents-se-faire-des-amis-dubai/',
    city: 'Dubaï',
    published: '2026-12-30',
    title: 'Jeunes parents à Dubaï : se faire des amis après bébé | IRLY',
    description: 'Jeune parent à Dubaï et la vie sociale en pause ? Rencontre d’autres parents aux activités bébé et au parc, garde tes amis et protège une heure par semaine.',
    h1: 'Jeunes parents à Dubaï : se faire des amis après l’arrivée de bébé',
    lead: 'Un bébé change ta vie sociale du jour au lendemain : les soirées disparaissent, tes amis gardent un autre rythme et tes journées se remplissent de biberons ou de tétées et de siestes. Le plus rapide pour retrouver du lien, ce sont d’autres parents au même stade, rencontrés là où tu vas déjà avec bébé, et une heure régulière rien qu’à toi. De petits contacts répétés comptent bien plus que de grands projets que tu ne peux plus faire.',
    sections: [
      {
        h2: 'Pourquoi la première année peut isoler',
        html: `<p>Avant bébé, ta vie sociale tenait sans doute aux soirées, aux week-ends et à l’imprévu. Les trois disparaissent d’un coup. Si tu viens d’arriver à Dubaï, il n’y a souvent pas de famille à côté pour souffler, et les amis sans enfants gardent leur rythme : des brunchs à l’heure de la sieste, des dîners qui finissent après le coucher. Pendant le congé, l’un des parents passe de longues journées à la maison avec une ou deux conversations d’adulte, pendant que l’autre reprend le travail et vit surtout le changement le soir. Tout ça ne veut pas dire que quelque chose cloche chez toi : ta façon de rencontrer du monde ne colle plus à tes journées, et il t’en faut une nouvelle.</p>`,
      },
      {
        h2: 'Rencontrer des parents au même stade',
        html: `<p>Les personnes qui comprennent le mieux ta semaine sont celles qui ont un bébé du même âge. Leurs siestes, leurs inquiétudes et leurs moments libres ressemblent aux tiens, alors les plans se font facilement. Tu les croises là où les bébés t’emmènent déjà :</p>
<ul>
<li><strong>Les activités bébé.</strong> Éveil musical, bébés nageurs, motricité ou yoga parent-bébé : le même groupe chaque semaine, exactement ce qui transforme un visage familier en amitié.</li>
<li><strong>Les parcs et aires de jeux, à la même heure.</strong> Va-y à heure fixe et tu reverras les mêmes parents ; une question sur le sommeil ou une poussette suffit pour lancer la conversation.</li>
<li><strong>Les groupes de préparation et de parents.</strong> Les personnes rencontrées avant la naissance traversent les mêmes semaines que toi ; un groupe de discussion qui reste actif vaut la peine d’être gardé.</li>
<li><strong>Ton immeuble ou ton quartier.</strong> Ascenseurs, halls et piscines voient souvent passer des parents qui vivent à quelques minutes, le genre d’amis le plus facile à revoir.</li>
</ul>
<p>Notre guide pour <a href="../../dubai/se-faire-des-amis/">se faire des amis à Dubaï</a> donne la vue d’ensemble, des communautés aux premiers messages.</p>`,
      },
      {
        h2: 'Transformer une bonne discussion en deuxième rencontre',
        html: `<p>La plupart des échanges entre parents finissent par « on se recroise », et personne ne relance. Propose une suite précise avant de partir : « On revient au parc jeudi matin, tu viens ? » ou « Un café après l’activité la semaine prochaine ? » Les plans qui suivent le rythme de bébé sont ceux qui se font : une balade en poussette, un café où donner à manger ne pose aucun problème, un moment de jeu à la maison. Échange ton numéro sur place et envoie un petit message le jour même pour que le lien ne retombe pas. C’est en revoyant les mêmes personnes qu’une amitié s’installe, comme l’explique notre article sur <a href="../routine-hebdomadaire-revoir-les-memes-personnes/">une routine qui fait revoir les mêmes personnes</a>.</p>`,
      },
      {
        h2: 'Garder tes amis, autrement',
        html: `<p>Les amis sans enfants se mettent souvent en retrait parce qu’ils ne veulent pas déranger ou ne savent pas ce que tu peux faire. Dis-le-leur. Propose ce qui marche maintenant : une balade avec la poussette, un déjeuner près de chez toi, une heure chez toi pendant la sieste. Les soirées tardives sont en pause, pas terminées. Continue de t’intéresser à leur vie, pour que l’amitié parle de vous deux et pas seulement de bébé. Si tu élèves ton enfant en solo, notre guide pour <a href="../parent-solo-se-faire-des-amis-dubai/">se faire des amis à Dubaï en parent solo</a> aborde ce que ça change en plus.</p>`,
      },
      {
        h2: 'Une heure rien qu’à toi',
        html: `<p>Entre le travail, les repas de bébé et le sommeil, le temps social sans bébé n’arrive presque jamais par hasard. Mets-toi d’accord avec ton ou ta partenaire, ou une personne de confiance, sur un créneau fixe chaque semaine où tu n’es pas de garde : un sport, un cours, un café entre amis. Pas besoin qu’il soit long ; il faut qu’il revienne chaque semaine. Il te garde aussi une vie en dehors du rôle de parent, ce qui manque à la plupart des jeunes parents plus qu’ils ne l’imaginent.</p>
<p>Avoir le moral en baisse après une naissance est fréquent, chez les mères comme chez les pères. Si la tristesse, l’anxiété ou l’épuisement durent plus de deux semaines, ou si tu as du mal à profiter de quoi que ce soit, parles-en à ton médecin, à ta sage-femme ou à un professionnel de santé mentale : c’est une démarche normale, et il existe un accompagnement pour ça. Notre guide <a href="../../dubai/solitude/">se sentir seul à Dubaï</a> indique par où commencer.</p>
<p>Si tu es en danger ou si tu penses à te faire du mal ou à faire du mal à ton bébé, appelle tout de suite les secours : <strong>999</strong> (police) ou <strong>998</strong> (ambulance) aux Émirats.</p>`,
      },
      {
        h2: 'Trouver du monde avec IRLY',
        html: `<p>IRLY est une option parmi d’autres, pour les personnes de 18 ans et plus. Tu choisis tes centres d’intérêt, tu rejoins des communautés autour d’eux et tu vois les activités créées par d’autres membres, chacune avec sa date et son heure, pour choisir celles qui tombent entre deux siestes. Tu peux aussi créer une activité toi-même, comme une balade le matin, et choisir qui peut la voir et combien de personnes peuvent venir ; chaque activité a sa discussion, pour échanger avant de se retrouver.</p>`,
      },
    ],
    faq: [
      { q: 'Je peux venir avec mon bébé quand je rencontre de nouvelles personnes ?', a: 'Oui, et entre parents c’est même attendu. Choisis un endroit où la poussette passe et où donner à manger ou changer une couche est simple, et garde la première rencontre courte.' },
      { q: 'Et si je n’ai pas grand-chose en commun avec les autres parents, à part le bébé ?', a: 'Le bébé est un point de départ, pas toute l’amitié. Continue de voir quelques personnes : avec certaines, vous parlerez vite de tout le reste aussi.' },
      { q: 'C’est gênant d’écrire à un parent croisé une seule fois ?', a: 'Pas du tout : la plupart espèrent que quelqu’un le fasse. Rappelle où vous vous êtes vus, propose un plan simple qui tombe entre deux siestes, et n’insiste pas sans réponse.' },
      { q: 'Comment rencontrer du monde si j’ai repris le travail à plein temps ?', a: 'Sers-toi du temps que tu as déjà : les activités bébé du week-end, le parc les jours de repos, et une heure régulière pour toi le soir ou le week-end.' },
    ],
    cta: { title: 'Parent depuis peu, et dans une nouvelle ville ?', body: 'Trouve des activités qui tombent entre deux siestes, ou crée la tienne, et rencontre des gens en vrai.', label: 'Trouver mon groupe' },
    related: [
      { label: 'Se faire des amis à Dubaï en parent solo', path: 'fr/blog/parent-solo-se-faire-des-amis-dubai/' },
      { label: 'Une routine qui fait revoir les mêmes personnes', path: 'fr/blog/routine-hebdomadaire-revoir-les-memes-personnes/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Activités de groupe à Dubaï', path: 'fr/dubai/activites-de-groupe/' },
      { label: 'Se sentir seul à Dubaï', path: 'fr/dubai/solitude/' },
    ],
  },
  {
    lang: 'en',
    pair: 'blog-host-first-dinner',
    path: 'blog/host-first-dinner-new-friends-dubai/',
    city: 'Dubai',
    published: '2027-01-01',
    title: 'Hosting a First Dinner for New Friends in Dubai | IRLY',
    description: 'Met a few people and want to see them again? Host a small dinner at home: who to invite, simple food, easy conversation and a safe, relaxed evening.',
    h1: 'Hosting a first small dinner at home for people you just met',
    lead: 'A small dinner at home can turn people you have met two or three times into friends faster than another evening out, because you finally talk without noise or a bill. Keep it small, four to six people, simple food and a clear start and end time. Nobody expects a restaurant; they expect to be welcomed.',
    sections: [
      {
        h2: 'Why a dinner at home works',
        html: `<p>Bars, brunches and big group outings are good for meeting people, but hard for getting to know them. It is loud, the group keeps changing and the evening ends with splitting the bill. At home, the same people sit together for a few hours and the conversation can go somewhere. Inviting someone into your space also says something simple: I would like to know you better. In a city where many people live far from family, a home-cooked meal shared with others can mean a lot.</p>`,
      },
      {
        h2: 'Who and how many to invite',
        html: `<p>Four to six people, you included, is enough for one conversation at the table and small enough for a first try. Mix people who already know each other a little with one or two newer faces, so nobody is the only stranger. A good rule is that each guest should know at least one other person there, even if that person is you.</p>
<ul>
<li><strong>Invite people you have met more than once</strong>, from a class, a sports group or work, rather than someone you met briefly last night.</li>
<li><strong>Prefer a group to a one-to-one</strong> the first time you host someone you do not know well. It is more relaxed for everyone, and safer.</li>
<li><strong>Send the address only to the people who are coming</strong>, in a short message or a small group chat, not in a large public one.</li>
<li><strong>Give a date, a time and an end</strong>: “Dinner at mine on Friday, from 7.30 to around 10.” A clear frame makes it easier to say yes.</li>
</ul>
<p>If the people you want to invite are still only names in a big chat, start with our guide on <a href="../group-chat-to-real-meetup/">turning a group chat into a real meetup</a>.</p>`,
      },
      {
        h2: 'Keep the food simple',
        html: `<p>One main dish you can cook without stress, something to share at the start and a simple dessert are plenty. Cook what you know rather than something impressive you have never tried. Ask about what people do not eat when you invite them, because in a city as mixed as Dubai your table may include people who eat halal, vegetarians, or guests with allergies; a dish that works for everyone saves you cooking three. Have good drinks without alcohol on the table whatever else you serve, so everyone has something they enjoy. When someone asks what they can bring, say yes and be specific: bread, a dessert or ice. People like to contribute, and it takes work off you.</p>`,
      },
      {
        h2: 'The evening itself',
        html: `<p>Be ready ten minutes early, so the first guest does not find you still cooking. Introduce people to each other with a detail, not only a name: “This is Sam, who also just started padel.” A detail gives two people something to talk about straight away. At the table, ask open questions that anyone can answer, such as how people ended up in Dubai or what they miss from home, and make sure the quietest guest gets a turn. You do not have to fill every silence; a little quiet over good food is normal. When the time you gave comes, let the evening end naturally, without pressure to stay later. Ending on a good note is better than stretching it.</p>`,
      },
      {
        h2: 'After the dinner',
        html: `<p>The next day, send a short message to the group or to each guest: thanks for coming, and something you enjoyed. It is the moment to suggest what comes next, a walk, a game night or the next dinner at someone else’s place. Hosting once often makes others want to host too, and that is how a group of acquaintances becomes a circle. Our guide to <a href="../follow-up-message-after-meeting-someone/">the follow-up message after meeting someone</a> helps with the wording, and <a href="../../dubai/things-to-do-with-friends/">things to do with friends in Dubai</a> gives ideas for the next plan. For the wider picture, see <a href="../../dubai/make-friends/">how to make friends in Dubai</a>.</p>`,
      },
      {
        h2: 'Finding people through IRLY',
        html: `<p>IRLY is one option among others, for people aged 18 and over. You choose your interests, join communities around them and see activities that other members create, each with its date and time. Seeing the same people at a few activities is a good way to get to the point where a dinner invitation feels natural. You can also create an activity yourself, choose who can see it and how many people can come; each activity has its own chat, so you can write before you meet.</p>`,
      },
    ],
    faq: [
      { q: 'Is it too soon to invite people I have only met a couple of times?', a: 'No, as long as it is a small group and the invitation is easy to decline. Most people are glad to be asked, even if they cannot make it this time.' },
      { q: 'My flat is small. Can I still host?', a: 'Yes. A sofa, a coffee table and food that people can serve themselves work fine. People come for the company, not the space.' },
      { q: 'What if someone cancels at the last minute?', a: 'It happens, and the evening still works with one person fewer. Do not take it personally; invite them again next time.' },
      { q: 'What if someone I am thinking of inviting makes me uneasy?', a: 'Trust that feeling. You do not owe anyone an invitation to your home; you can meet them again in a café or at an activity first, and only invite people you feel comfortable with. If you met them on IRLY, you can also block or report them.' },
    ],
    cta: { title: 'Ready to see the same faces again?', body: 'Find small activities with people who share your interests, or create your own, and meet people in real life.', label: 'Find my people' },
    related: [
      { label: 'From a group chat to a real meetup', path: 'blog/group-chat-to-real-meetup/' },
      { label: 'The follow-up message after meeting someone', path: 'blog/follow-up-message-after-meeting-someone/' },
      { label: 'Things to do with friends in Dubai', path: 'dubai/things-to-do-with-friends/' },
      { label: 'How to make friends in Dubai', path: 'dubai/make-friends/' },
      { label: 'Saying yes to invitations without burning out', path: 'blog/say-yes-invitations-without-burning-out/' },
    ],
  },
  {
    lang: 'fr',
    pair: 'blog-host-first-dinner',
    path: 'fr/blog/premier-diner-a-la-maison-nouveaux-amis-dubai/',
    city: 'Dubaï',
    published: '2027-01-01',
    title: 'Premier dîner à la maison avec de nouveaux amis à Dubaï | IRLY',
    description: 'Tu as croisé quelques personnes et tu veux les revoir ? Organise un petit dîner chez toi : qui inviter, un repas simple, des échanges faciles et sereins.',
    h1: 'Organiser un premier petit dîner chez toi avec des gens rencontrés récemment',
    lead: 'Un petit dîner à la maison peut transformer des personnes vues deux ou trois fois en amis plus vite qu’une sortie de plus, parce que vous parlez enfin sans bruit ni addition. Reste petit, quatre à six personnes, un repas simple et une heure de début et de fin claires. Personne n’attend un restaurant : on attend un bon accueil.',
    sections: [
      {
        h2: 'Pourquoi un dîner chez soi marche',
        html: `<p>Les bars, les brunchs et les grandes sorties de groupe sont parfaits pour rencontrer du monde, mais pas pour apprendre à se connaître. C’est bruyant, le groupe change sans arrêt et la soirée se termine par le partage de l’addition. À la maison, les mêmes personnes restent ensemble quelques heures et la conversation peut aller quelque part. Inviter quelqu’un chez toi dit aussi une chose simple : j’aimerais mieux te connaître. Dans une ville où beaucoup vivent loin de leur famille, un repas fait maison partagé avec d’autres peut compter beaucoup.</p>`,
      },
      {
        h2: 'Qui inviter, et combien',
        html: `<p>Quatre à six personnes en te comptant suffisent pour une seule conversation à table et restent assez peu nombreuses pour un premier essai. Mélange des gens qui se connaissent déjà un peu avec une ou deux nouvelles têtes, pour que personne n’arrive sans connaître quelqu’un. Une bonne règle : chaque personne invitée connaît au moins une autre personne présente, même si c’est toi.</p>
<ul>
<li><strong>Invite des gens vus plus d’une fois</strong>, à un cours, au sport ou au travail, plutôt que quelqu’un croisé rapidement la veille.</li>
<li><strong>Préfère un groupe à un tête-à-tête</strong> la première fois que tu reçois quelqu’un que tu connais peu. C’est plus détendu pour tout le monde, et plus sûr.</li>
<li><strong>Envoie l’adresse seulement aux personnes qui viennent</strong>, dans un message court ou un petit groupe, pas dans une grande discussion ouverte.</li>
<li><strong>Donne une date, une heure et une fin</strong> : « Dîner chez moi vendredi, de 19 h 30 à 22 h environ. » Un cadre clair aide à dire oui.</li>
</ul>
<p>Si les personnes que tu veux inviter ne sont encore que des noms dans un grand groupe, commence par notre guide pour <a href="../groupe-whatsapp-passer-a-une-vraie-rencontre/">passer d’un groupe WhatsApp à une vraie rencontre</a>.</p>`,
      },
      {
        h2: 'Un repas simple',
        html: `<p>Un plat principal que tu maîtrises, quelque chose à partager au début et un dessert simple, c’est largement assez. Cuisine ce que tu connais plutôt qu’un plat impressionnant jamais essayé. Demande ce que les gens ne mangent pas au moment d’inviter : dans une ville aussi mélangée que Dubaï, ta table peut réunir des personnes qui mangent halal, végétariennes ou allergiques, et un plat qui convient à tout le monde t’évite d’en cuisiner trois. Prévois de bonnes boissons sans alcool sur la table, quoi que tu serves d’autre, pour que chacun ait de quoi se faire plaisir. Quand quelqu’un demande quoi apporter, dis oui et donne une idée précise : du pain, un dessert ou de la glace. Les gens aiment participer, et ça t’enlève du travail.</p>`,
      },
      {
        h2: 'La soirée elle-même',
        html: `<p>Vise d’avoir tout prêt dix minutes avant, pour que la première personne arrivée ne te trouve pas encore aux fourneaux. Présente les gens entre eux avec un détail, pas seulement un prénom : « Voici Sam, qui vient aussi de se mettre au padel. » Un détail donne tout de suite un sujet à deux personnes. À table, pose des questions ouvertes auxquelles tout le monde peut répondre, comme la façon dont chacun a atterri à Dubaï ou ce qui manque de là d’où on vient, et veille à ce que la personne la plus discrète ait la parole. Pas besoin de combler chaque silence : un peu de calme autour d’un bon repas, c’est normal. Quand l’heure annoncée arrive, laisse la soirée se terminer naturellement, sans insister pour que les gens restent. Mieux vaut finir sur une bonne note que l’étirer.</p>`,
      },
      {
        h2: 'Après le dîner',
        html: `<p>Le lendemain, envoie un petit message au groupe ou à chaque personne invitée : merci pour la soirée, et un moment que tu as aimé. C’est le bon moment pour proposer la suite : une balade, une soirée jeux ou le prochain dîner chez quelqu’un d’autre. Recevoir une fois donne souvent envie aux autres de recevoir à leur tour, et c’est ainsi qu’un groupe de connaissances devient un cercle. Notre guide sur <a href="../message-apres-rencontre-relancer/">le message à envoyer après une rencontre</a> aide pour les mots, et <a href="../../dubai/sorties-entre-amis/">les sorties entre amis à Dubaï</a> donne des idées pour la suite. Pour la vue d’ensemble, lis <a href="../../dubai/se-faire-des-amis/">comment se faire des amis à Dubaï</a>.</p>`,
      },
      {
        h2: 'Trouver du monde avec IRLY',
        html: `<p>IRLY est une option parmi d’autres, pour les personnes de 18 ans et plus. Tu choisis tes centres d’intérêt, tu rejoins des communautés autour d’eux et tu vois les activités créées par d’autres membres, chacune avec sa date et son heure. Revoir les mêmes personnes à quelques activités est une bonne façon d’arriver au moment où une invitation à dîner paraît naturelle. Tu peux aussi créer une activité toi-même, choisir qui peut la voir et combien de personnes peuvent venir ; chaque activité a sa discussion, pour échanger avant de se retrouver.</p>`,
      },
    ],
    faq: [
      { q: 'C’est trop tôt pour inviter des gens vus seulement deux fois ?', a: 'Non, tant que c’est un petit groupe et qu’on peut refuser facilement. La plupart des gens sont contents qu’on pense à eux, même s’ils ne peuvent pas venir cette fois.' },
      { q: 'Mon appartement est petit. Je peux quand même recevoir ?', a: 'Oui. Un canapé, une table basse et un repas où chacun se sert font très bien l’affaire. Les gens viennent pour la compagnie, pas pour la place.' },
      { q: 'Et si quelqu’un annule au dernier moment ?', a: 'Ça arrive, et la soirée marche aussi avec une personne de moins. Ne le prends pas pour toi ; réinvite-la la fois suivante.' },
      { q: 'Et si une personne que j’envisage d’inviter me met mal à l’aise ?', a: 'Fie-toi à ce ressenti. Tu ne dois une invitation chez toi à personne : tu peux d’abord la revoir dans un café ou à une activité, et n’inviter que des gens avec qui tu te sens bien. Si vous vous êtes rencontrés sur IRLY, tu peux aussi la bloquer ou la signaler.' },
    ],
    cta: { title: 'Envie de revoir les mêmes visages ?', body: 'Trouve de petites activités avec des gens qui partagent tes centres d’intérêt, ou crée la tienne, et rencontre des gens en vrai.', label: 'Trouver mon groupe' },
    related: [
      { label: 'Passer d’un groupe WhatsApp à une vraie rencontre', path: 'fr/blog/groupe-whatsapp-passer-a-une-vraie-rencontre/' },
      { label: 'Le message à envoyer après une rencontre', path: 'fr/blog/message-apres-rencontre-relancer/' },
      { label: 'Sorties entre amis à Dubaï', path: 'fr/dubai/sorties-entre-amis/' },
      { label: 'Se faire des amis à Dubaï', path: 'fr/dubai/se-faire-des-amis/' },
      { label: 'Dire oui aux invitations sans s’épuiser', path: 'fr/blog/dire-oui-aux-invitations-sans-s-epuiser/' },
    ],
  },
];
