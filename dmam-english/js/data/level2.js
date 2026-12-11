/* DMAM English — Niveau 2 : Intermédiaire (B1 → B2), 5 blocs de 4 semaines */
window.DMAM = window.DMAM || {};
DMAM.LEVEL2 = {
  id: 2,
  name: "Intermédiaire",
  cefr: "B1 → B2",
  weeks: 20,
  hours: "≈ 120 h",
  domainDays: 3,
  newCardsPerDay: 10,
  outcome: "Travailler en anglais : e-mails, réunions, présentations courtes.",
  goal: "Passer de la phrase isolée au discours : raconter, expliquer, argumenter. L'anglais de votre domaine occupe la moitié du temps.",
  routine: [
    ["Écouter ou lire", "Podcasts et vidéos avec sous-titres anglais (jamais français), articles simplifiés, un livre gradué B1 puis B2 par mois. Prenez 3 notes par contenu."],
    ["Mots et structures", "10 mots par jour, appris en groupes (collocations et phrasal verbs). Tenez le carnet des erreurs récurrentes, relu chaque semaine."],
    ["Parler ou écrire", "3 minutes de monologue enregistré par jour, puis conversation avec un partenaire ou l'assistant IA au moins 2 fois par semaine. Un texte de 120 à 200 mots par semaine, corrigé."],
    ["Domaine (3 jours sur 6)", "Contenus authentiques de votre secteur ; rédiger les documents que vous écrivez en vrai (offre, compte rendu, message client)."],
    ["Tâche réelle", "Chaque semaine : une tâche réelle en anglais, par exemple répondre à un message professionnel ou résumer un article."]
  ],
  exitTasks: [
    "Je parle 5 minutes sur mon activité ou un projet, avec des notes de 5 mots seulement.",
    "Je tiens une conversation de 10 minutes sur un sujet de mon domaine, sans passer par le français.",
    "J'écris un compte rendu ou une offre de 250 mots, avec moins d'1 erreur grave pour 50 mots.",
    "Je comprends 70 % d'une vidéo de 5 minutes de mon domaine, sans sous-titres.",
    "Je suis 15 minutes de réunion (réelle ou simulée) et je résume les décisions à l'oral.",
    "Je reconnais les mots et expressions du niveau avec 85 % de bonnes réponses (quiz automatique)."
  ],
  failRule: "Si vous échouez à deux tâches ou plus, refaites le bloc correspondant (parler : bloc 3 ; comprendre et écrire : bloc 4), puis repassez le test dans 2 semaines.",
  blocks: [
    {
      id: "2-1", num: 1, title: "Raconter", weeks: "1 à 4", vocabTarget: 1500,
      themes: "Expériences, parcours, anecdotes, actualités simples",
      grammarSummary: "Present perfect vs passé simple, passé continu, used to",
      vocab: [
        { en: "experience", fr: "expérience", img: "🧭", ex: "I have ten years of experience in sales." },
        { en: "career", fr: "carrière", img: "🪜", ex: "I started my career in a bank." },
        { en: "to graduate", fr: "obtenir son diplôme", img: "🎓", ex: "She graduated from university in 2015." },
        { en: "to be in charge of", fr: "être responsable de", img: "🧑‍✈️", ex: "I'm in charge of the finance team." },
        { en: "to get promoted", fr: "obtenir une promotion", img: "🏅", ex: "He got promoted last year." },
        { en: "so far", fr: "jusqu'à présent", img: "📍", ex: "So far, we have trained 200 people." },
        { en: "recently", fr: "récemment", img: "🆕", ex: "I've recently changed jobs." },
        { en: "ever", fr: "déjà (question)", img: "❓", ex: "Have you ever worked abroad?" },
        { en: "to happen", fr: "se passer, arriver", img: "💥", ex: "What happened at the meeting?" },
        { en: "suddenly", fr: "soudain", img: "⚡", ex: "Suddenly, the power went off." },
        { en: "while", fr: "pendant que", img: "⏳", ex: "While I was driving, my phone rang." },
        { en: "used to", fr: "avoir l'habitude de (passé)", img: "🕰️", ex: "I used to live in Kayes." },
        { en: "achievement", fr: "réussite, accomplissement", img: "🏆", ex: "My biggest achievement was this project." },
        { en: "challenge", fr: "défi", img: "🧗", ex: "Finding funding was a real challenge." },
        { en: "to deal with", fr: "gérer, s'occuper de", img: "🛠️", ex: "I deal with customer complaints." },
        { en: "skills", fr: "compétences", img: "🧰", ex: "She has excellent communication skills." },
        { en: "news", fr: "nouvelles, actualités", img: "📰", ex: "The news is good today." },
        { en: "to take part in", fr: "participer à", img: "🙋", ex: "I took part in a training course." }
      ],
      grammar: [
        {
          title: "Present perfect ou passé simple ?",
          rule: "Passé simple : moment passé précis et terminé (yesterday, in 2019, last week, when I was young). Present perfect (have/has + participe passé) : expérience de vie, résultat présent, période non terminée (ever, never, already, yet, so far, this year, since, for). Le français « depuis » se traduit par le present perfect + for (durée) ou since (point de départ) : I have worked here for five years / since 2020 — jamais « I work here since 5 years ».",
          examples: ["I have worked here since 2020.", "I worked in Dakar from 2015 to 2019.", "Have you ever been to Ghana?", "We have already finished the report."],
          drills: [
            { q: "I ___ here for five years.", options: ["work", "have worked", "worked since"], a: "have worked" },
            { q: "She ___ to London in 2018.", options: ["has gone", "went", "has been going"], a: "went" },
            { q: "___ you ever visited Nigeria?", options: ["Did", "Have", "Are"], a: "Have" },
            { q: "We have lived here ___ 2019.", options: ["for", "since", "during"], a: "since" },
            { q: "They haven't finished the project ___.", options: ["yet", "already", "since"], a: "yet" }
          ]
        },
        {
          title: "Le passé continu",
          rule: "was / were + verbe-ing : action en cours à un moment du passé, souvent interrompue par une action courte au passé simple. I was driving when my phone rang. While we were talking, the manager arrived.",
          examples: ["I was writing a report when the power went off.", "What were you doing at 9 o'clock?", "While she was presenting, a client called."],
          drills: [
            { q: "I ___ when the client arrived.", options: ["was working", "worked", "have worked"], a: "was working" },
            { q: "While they ___, the light went off.", options: ["were talking", "talked", "talk"], a: "were talking" },
            { q: "What ___ you doing yesterday at noon?", options: ["did", "were", "was"], a: "were" }
          ]
        },
        {
          title: "used to",
          rule: "used to + base verbale = habitude ou état passé qui n'existe plus. I used to work in a bank (mais plus maintenant). Négation : didn't use to. Question : Did you use to…?",
          examples: ["I used to live in the village.", "We didn't use to have internet at the office.", "Did you use to play football?"],
          drills: [
            { q: "I ___ to smoke, but I stopped.", options: ["use", "used", "was used"], a: "used" },
            { q: "She didn't ___ to like coffee.", options: ["used", "use", "using"], a: "use" }
          ]
        }
      ],
      dialogue: {
        title: "A job interview: your career",
        context: "Entretien d'embauche : Fatou parle de son parcours.",
        lines: [
          { s: "Interviewer", en: "Could you tell me about your career so far?", fr: "Pouvez-vous me parler de votre parcours jusqu'à présent ?" },
          { s: "Fatou", en: "Sure. I graduated in economics in 2014 and I started my career in a microfinance company.", fr: "Bien sûr. J'ai obtenu mon diplôme d'économie en 2014 et j'ai commencé dans une société de microfinance." },
          { s: "Interviewer", en: "What were you in charge of there?", fr: "De quoi étiez-vous responsable là-bas ?" },
          { s: "Fatou", en: "I used to manage loans for small farmers. Then I got promoted to branch manager.", fr: "Je gérais des prêts pour de petits agriculteurs. Ensuite j'ai été promue directrice d'agence." },
          { s: "Interviewer", en: "And what have you been doing since 2021?", fr: "Et que faites-vous depuis 2021 ?" },
          { s: "Fatou", en: "I've been working for an NGO. So far, we have trained more than five hundred women.", fr: "Je travaille pour une ONG. Jusqu'à présent, nous avons formé plus de cinq cents femmes." },
          { s: "Interviewer", en: "What was your biggest challenge?", fr: "Quel a été votre plus grand défi ?" },
          { s: "Fatou", en: "While we were launching the programme, our main donor withdrew. We had to find new funding in three months.", fr: "Pendant que nous lancions le programme, notre principal bailleur s'est retiré. Nous avons dû trouver de nouveaux financements en trois mois." }
        ]
      },
      reading: {
        title: "From farmer to entrepreneur",
        text: "Ten years ago, Kofi used to grow maize on a small plot near Tamale. He sold his harvest at the local market, but prices were very low. In 2018, while he was attending a training course, he met an engineer who was building small solar dryers. Kofi decided to try one. Since then, his life has changed completely. He has started a company that dries mangoes and sells them to supermarkets in Accra. So far, he has hired fifteen people, and he has recently signed a contract with a European buyer.",
        questions: [
          { q: "What did Kofi use to grow?", options: ["Mangoes", "Maize", "Rice"], a: "Maize" },
          { q: "Where did he meet the engineer?", options: ["At the market", "During a training course", "In Accra"], a: "During a training course" },
          { q: "What does his company sell?", options: ["Solar panels", "Dried mangoes", "Maize flour"], a: "Dried mangoes" },
          { q: "Which tense is used in “he has hired fifteen people”?", options: ["Past simple", "Present perfect", "Past continuous"], a: "Present perfect" }
        ]
      },
      sentences: [
        "I have worked here since 2020.",
        "Have you ever worked abroad?",
        "I used to live in a small village.",
        "While I was driving, my phone rang.",
        "So far, we have trained two hundred people.",
        "She got promoted last year.",
        "What happened at the meeting?",
        "Finding funding was a real challenge."
      ],
      writing: {
        prompt: "Racontez votre parcours professionnel (120 à 200 mots) : études, premiers postes, une réussite et un défi. Utilisez passé simple, present perfect et used to.",
        minWords: 120, maxWords: 200,
        mustUse: ["since", "used to", "have"]
      },
      speaking: {
        prompt: "Racontez pendant 3 minutes ce que vous avez fait la semaine dernière et ce que vous avez accompli cette année.",
        seconds: 180,
        hints: ["Last week, I …", "This year, I have …", "The biggest challenge was …"]
      }
    },
    {
      id: "2-2", num: 2, title: "Organiser", weeks: "5 à 8", vocabTarget: 2000,
      themes: "Plans, obligations, conseils, e-mails professionnels",
      grammarSummary: "Modaux (must, should, have to, might), futur (will, going to), conditionnels 0 et 1",
      vocab: [
        { en: "deadline", fr: "date limite", img: "⏰", ex: "The deadline is next Friday." },
        { en: "schedule", fr: "planning, calendrier", img: "🗓️", ex: "Let me check my schedule." },
        { en: "to postpone", fr: "reporter", img: "⏭️", ex: "We have to postpone the meeting." },
        { en: "to confirm", fr: "confirmer", img: "✔️", ex: "Could you confirm your attendance?" },
        { en: "to remind", fr: "rappeler (qqch à qqn)", img: "🔔", ex: "Just to remind you, the report is due tomorrow." },
        { en: "agenda", fr: "ordre du jour", img: "📋", ex: "Here is the agenda for Monday's meeting." },
        { en: "to set up a meeting", fr: "organiser une réunion", img: "🤝", ex: "Let's set up a meeting next week." },
        { en: "to look forward to", fr: "avoir hâte de", img: "😊", ex: "I look forward to hearing from you." },
        { en: "to follow up", fr: "relancer, faire le suivi", img: "🔁", ex: "I'm writing to follow up on our call." },
        { en: "available", fr: "disponible", img: "🟢", ex: "Are you available on Thursday?" },
        { en: "to arrange", fr: "organiser, prévoir", img: "🧩", ex: "I'll arrange a car for you." },
        { en: "requirement", fr: "exigence", img: "📑", ex: "What are the requirements for the visa?" },
        { en: "to advise", fr: "conseiller", img: "💡", ex: "I'd advise you to book early." },
        { en: "on time", fr: "à l'heure", img: "⌚", ex: "Please make sure you arrive on time." },
        { en: "as soon as possible", fr: "dès que possible", img: "🏃", ex: "Please reply as soon as possible." },
        { en: "to attend", fr: "assister à", img: "🪑", ex: "Twenty people will attend the workshop." },
        { en: "to book", fr: "réserver", img: "📒", ex: "I've booked a room for the training." },
        { en: "unless", fr: "à moins que", img: "⛔", ex: "We'll start at nine unless you object." }
      ],
      grammar: [
        {
          title: "Les modaux : must, have to, should, might",
          rule: "must = obligation ressentie par celui qui parle (I must call her). have to = obligation extérieure (We have to submit the report by Friday). don't have to = pas obligé ; mustn't = interdit. should = conseil (You should book early). might / may = possibilité (It might rain). Après un modal : base verbale, jamais « to » (sauf have to).",
          examples: ["You should check the schedule.", "We have to send the report by Friday.", "You mustn't share this password.", "You don't have to come if you're busy.", "The client might be late."],
          drills: [
            { q: "You ___ book early, it's cheaper. (conseil)", options: ["should", "must to", "have"], a: "should" },
            { q: "You ___ share your password. (interdit)", options: ["don't have to", "mustn't", "shouldn't to"], a: "mustn't" },
            { q: "It's optional: you ___ come.", options: ["mustn't", "don't have to", "should"], a: "don't have to" },
            { q: "The bus ___ be late because of the rain. (possible)", options: ["might", "must to", "has"], a: "might" },
            { q: "We ___ submit the report by Friday. (règle)", options: ["have to", "should to", "might"], a: "have to" }
          ]
        },
        {
          title: "Futur : will ou going to ?",
          rule: "will : décision prise sur le moment, promesse, offre, prévision (I'll call you back. It will be fine). going to : projet déjà décidé, prévision avec indice présent (We're going to launch in May). Présent continu pour un rendez-vous fixé (I'm meeting the client tomorrow).",
          examples: ["Don't worry, I'll send it today.", "We're going to hire a new accountant.", "I'm meeting the director at 10."],
          drills: [
            { q: "The phone is ringing. — I ___ answer it.", options: ["'ll", "am going to", "answer"], a: "'ll" },
            { q: "We've decided: we ___ open a branch in Kano.", options: ["will", "are going to", "open"], a: "are going to" }
          ]
        },
        {
          title: "Conditionnels 0 et 1",
          rule: "Zéro : vérité générale → If + présent, présent (If you heat water, it boils). Premier : situation réelle possible → If + présent, will + base (If you send the file today, I will check it tomorrow). Jamais « will » après if dans ce sens. Même règle après when, unless, as soon as.",
          examples: ["If we finish early, we'll go for lunch.", "If you press this button, the machine stops.", "I'll call you as soon as I arrive.", "Unless you confirm, we won't book the room."],
          drills: [
            { q: "If you ___ the file today, I'll check it tomorrow.", options: ["will send", "send", "sent"], a: "send" },
            { q: "If it rains, we ___ the visit.", options: ["postpone", "will postpone", "postponed"], a: "will postpone" },
            { q: "I'll call you as soon as I ___.", options: ["will arrive", "arrive", "arrived"], a: "arrive" }
          ]
        }
      ],
      dialogue: {
        title: "Planning a workshop",
        context: "Deux collègues organisent un atelier de formation.",
        lines: [
          { s: "Grace", en: "We have to organise the workshop before the end of the month. When are you available?", fr: "Nous devons organiser l'atelier avant la fin du mois. Quand êtes-vous disponible ?" },
          { s: "Ali", en: "Let me check my schedule… I'm meeting a donor on Tuesday, but Thursday is fine.", fr: "Laissez-moi vérifier mon planning… Je vois un bailleur mardi, mais jeudi ça va." },
          { s: "Grace", en: "Thursday then. How many people will attend?", fr: "Jeudi alors. Combien de personnes vont participer ?" },
          { s: "Ali", en: "About twenty. If more people register, we'll need a bigger room.", fr: "Environ vingt. Si plus de gens s'inscrivent, il nous faudra une plus grande salle." },
          { s: "Grace", en: "I'll book the conference room today. Should we invite the regional team?", fr: "Je réserve la salle de conférence aujourd'hui. Devrait-on inviter l'équipe régionale ?" },
          { s: "Ali", en: "Yes, but they might not come. They have to travel for two hours.", fr: "Oui, mais ils ne viendront peut-être pas. Ils doivent faire deux heures de route." },
          { s: "Grace", en: "OK. I'll send everyone the agenda and ask them to confirm by Monday.", fr: "D'accord. J'envoie l'ordre du jour à tout le monde et je leur demande de confirmer d'ici lundi." }
        ]
      },
      reading: {
        title: "Email: follow-up after a call",
        text: "Subject: Follow-up – training workshop on 14 March\n\nDear Ms Mensah,\nI'm writing to follow up on our phone call this morning. As agreed, the workshop will take place on Thursday 14 March from 9 a.m. to 4 p.m. in our conference room.\nCould you please confirm the number of participants by Monday? If more than twenty-five people attend, we will have to book a second room. Participants should bring a laptop, but they don't have to prepare anything.\nPlease find the agenda attached. I look forward to seeing you on the 14th.\nKind regards,\nAli Diallo",
        questions: [
          { q: "Why is Ali writing?", options: ["To cancel the workshop", "To follow up on a call", "To ask for a job"], a: "To follow up on a call" },
          { q: "What must Ms Mensah confirm?", options: ["The date", "The number of participants", "The price"], a: "The number of participants" },
          { q: "What happens if more than 25 people attend?", options: ["The workshop is postponed", "They book a second room", "Nothing changes"], a: "They book a second room" },
          { q: "Do participants have to prepare something?", options: ["Yes, a presentation", "No", "Yes, a report"], a: "No" }
        ]
      },
      sentences: [
        "I'm writing to follow up on our call.",
        "Could you confirm your attendance by Monday?",
        "We have to postpone the meeting.",
        "You should book the room early.",
        "If you send the file today, I'll check it tomorrow.",
        "I look forward to hearing from you.",
        "Please reply as soon as possible.",
        "The client might be late."
      ],
      writing: {
        prompt: "Écrivez un e-mail professionnel de 150 mots pour organiser une réunion : objet, contexte, date et lieu, ce que les participants doivent préparer, demande de confirmation, formule finale.",
        minWords: 120, maxWords: 180,
        mustUse: ["Subject", "confirm", "should", "look forward to"]
      },
      speaking: {
        prompt: "Expliquez pendant 3 minutes l'organisation de votre semaine prochaine : obligations, rendez-vous, ce que vous ferez si un imprévu arrive.",
        seconds: 180,
        hints: ["Next week, I have to …", "On Tuesday, I'm meeting …", "If …, I'll …"]
      }
    },
    {
      id: "2-3", num: 3, title: "Argumenter", weeks: "9 à 12", vocabTarget: 2700,
      themes: "Donner son avis, comparer, accord et désaccord, débat court",
      grammarSummary: "Connecteurs (however, although, because of), conditionnel 2, comparatifs avancés",
      vocab: [
        { en: "in my opinion", fr: "à mon avis", img: "💭", ex: "In my opinion, we should invest in training." },
        { en: "I agree", fr: "je suis d'accord", img: "👍", ex: "I agree with you on this point." },
        { en: "I disagree", fr: "je ne suis pas d'accord", img: "👎", ex: "I'm afraid I disagree." },
        { en: "however", fr: "cependant", img: "↪️", ex: "The plan is good. However, it is expensive." },
        { en: "although", fr: "bien que", img: "⚖️", ex: "Although it's risky, it's worth trying." },
        { en: "because of", fr: "à cause de", img: "🔗", ex: "The project was delayed because of the rain." },
        { en: "on the other hand", fr: "d'un autre côté", img: "🔄", ex: "On the other hand, it would save time." },
        { en: "advantage", fr: "avantage", img: "➕", ex: "The main advantage is the price." },
        { en: "drawback", fr: "inconvénient", img: "➖", ex: "One drawback is the long delivery time." },
        { en: "to point out", fr: "souligner, faire remarquer", img: "👉", ex: "I'd like to point out that costs have risen." },
        { en: "to convince", fr: "convaincre", img: "🗣️", ex: "She convinced the board to approve the budget." },
        { en: "evidence", fr: "preuves, données", img: "🔍", ex: "Is there any evidence that it works?" },
        { en: "therefore", fr: "par conséquent", img: "➡️", ex: "Sales fell; therefore, we changed our strategy." },
        { en: "much more", fr: "beaucoup plus", img: "📊", ex: "This option is much more efficient." },
        { en: "the more…, the more…", fr: "plus…, plus…", img: "📈", ex: "The more you practise, the more confident you become." },
        { en: "to be worth it", fr: "en valoir la peine", img: "💰", ex: "It's expensive, but it's worth it." },
        { en: "despite", fr: "malgré", img: "🛡️", ex: "Despite the crisis, we grew by 10%." },
        { en: "to make a decision", fr: "prendre une décision", img: "✅", ex: "We need to make a decision today." }
      ],
      grammar: [
        {
          title: "Les connecteurs logiques",
          rule: "Opposition : but, however (en début de phrase, suivi d'une virgule), although + sujet + verbe, despite / in spite of + nom ou -ing. Cause : because + phrase, because of + nom. Conséquence : so, therefore, as a result. Ajout : moreover, in addition, also.",
          examples: ["Although the price is high, the quality is excellent.", "Despite the delay, we finished on time.", "We cancelled the trip because of the strike.", "Costs went up; as a result, we raised our prices."],
          drills: [
            { q: "___ the rain, the event was a success.", options: ["Although", "Despite", "Because"], a: "Despite" },
            { q: "___ it was late, we continued working.", options: ["Despite", "Although", "However"], a: "Although" },
            { q: "The flight was cancelled ___ the storm.", options: ["because", "because of", "although"], a: "because of" },
            { q: "The product is good. ___, it is too expensive.", options: ["However", "Although", "Because of"], a: "However" }
          ]
        },
        {
          title: "Le conditionnel 2 (hypothèse irréelle)",
          rule: "If + prétérit, would + base verbale : situation imaginaire ou peu probable. If I had more time, I would learn Spanish. Avec be : If I were you, I would accept (were pour toutes les personnes dans le style soigné). Jamais « would » après if.",
          examples: ["If we had a bigger budget, we would hire more staff.", "If I were you, I would accept the offer.", "What would you do if you lost your job?"],
          drills: [
            { q: "If I ___ more money, I would buy a tractor.", options: ["have", "had", "would have"], a: "had" },
            { q: "If I were you, I ___ the offer.", options: ["accept", "will accept", "would accept"], a: "would accept" },
            { q: "If she ___ the director, she would change everything.", options: ["is", "were", "will be"], a: "were" }
          ]
        },
        {
          title: "Comparatifs et superlatifs avancés",
          rule: "Nuancer : much / far / a lot + comparatif (much cheaper), slightly / a bit + comparatif (slightly more expensive). Égalité : as … as / not as … as. Superlatif : the cheapest, the most efficient, the best. Progression : the more…, the more… ; more and more.",
          examples: ["Option B is far more reliable than option A.", "This laptop is not as fast as the other one.", "It's the best solution we have.", "The earlier we start, the better."],
          drills: [
            { q: "This model is ___ cheaper than the old one.", options: ["much", "very", "more"], a: "much" },
            { q: "Our prices are not ___ high as theirs.", options: ["so", "as", "than"], a: "as" },
            { q: "The ___ you practise, the better you speak.", options: ["more", "most", "much"], a: "more" }
          ]
        }
      ],
      dialogue: {
        title: "Debate: remote work",
        context: "Réunion d'équipe : faut-il autoriser le télétravail ?",
        lines: [
          { s: "Manager", en: "So, should we allow staff to work from home two days a week? What do you think, Amadou?", fr: "Alors, devrions-nous autoriser le télétravail deux jours par semaine ? Qu'en pensez-vous, Amadou ?" },
          { s: "Amadou", en: "In my opinion, it's a good idea. People would save time and money on transport.", fr: "À mon avis, c'est une bonne idée. Les gens économiseraient du temps et de l'argent sur le transport." },
          { s: "Mary", en: "I see your point. However, the internet connection is not reliable everywhere.", fr: "Je comprends. Cependant, la connexion internet n'est pas fiable partout." },
          { s: "Amadou", en: "That's true, but if we gave people a mobile data allowance, it would solve the problem.", fr: "C'est vrai, mais si on donnait aux gens un forfait de données mobiles, ça résoudrait le problème." },
          { s: "Mary", en: "Although that would help, I'm worried about team communication.", fr: "Même si ça aiderait, je m'inquiète pour la communication dans l'équipe." },
          { s: "Manager", en: "Good point. Maybe we could try it for three months and then make a decision.", fr: "Bonne remarque. Peut-être pourrions-nous essayer trois mois puis décider." },
          { s: "Amadou", en: "I totally agree. The more data we have, the better our decision will be.", fr: "Je suis tout à fait d'accord. Plus nous aurons de données, meilleure sera notre décision." }
        ]
      },
      reading: {
        title: "Mobile money: a revolution?",
        text: "Mobile money has changed daily life in many African countries. People can now send money, pay bills and save without a bank account. As a result, millions of people who used to keep cash at home now have access to financial services. However, the system has some drawbacks. Fees can be high for small transfers, and fraud is increasing because of fake messages. Although governments have introduced new rules, many users still don't know how to protect their accounts. In my opinion, the benefits are much greater than the risks, but education is essential: the more users understand the system, the safer it becomes.",
        questions: [
          { q: "What is the main advantage of mobile money?", options: ["It's free", "Access to financial services without a bank", "It replaces governments"], a: "Access to financial services without a bank" },
          { q: "Why is fraud increasing?", options: ["Because of fake messages", "Because of high fees", "Because of new rules"], a: "Because of fake messages" },
          { q: "What does the author think?", options: ["The risks are greater", "The benefits are greater", "Mobile money should be banned"], a: "The benefits are greater" },
          { q: "Which word introduces an opposition?", options: ["As a result", "However", "Because of"], a: "However" }
        ]
      },
      sentences: [
        "In my opinion, we should invest in training.",
        "I see your point. However, it's too expensive.",
        "Although it's risky, it's worth trying.",
        "If we had a bigger budget, we would hire more staff.",
        "The project was delayed because of the rain.",
        "This option is much more efficient.",
        "I'm afraid I disagree with you.",
        "The more you practise, the more confident you become."
      ],
      writing: {
        prompt: "Rédigez un court texte argumentatif (150 à 200 mots) : « Les réunions en ligne sont-elles aussi efficaces que les réunions en présentiel ? » Introduction, 2 arguments pour, 1 contre, conclusion avec votre avis.",
        minWords: 150, maxWords: 220,
        mustUse: ["however", "although", "in my opinion"]
      },
      speaking: {
        prompt: "Donnez et justifiez votre opinion pendant 3 minutes : « Faut-il apprendre l'anglais dès l'école primaire ? »",
        seconds: 180,
        hints: ["In my opinion, …", "First of all, … Moreover, …", "On the other hand, … To sum up, …"]
      }
    },
    {
      id: "2-4", num: 4, title: "Rapporter", weeks: "13 à 16", vocabTarget: 3400,
      themes: "Réunions, comptes rendus, appels, présentation de 5 minutes",
      grammarSummary: "Style indirect, voix passive, propositions relatives",
      vocab: [
        { en: "minutes", fr: "compte rendu (de réunion)", img: "📝", ex: "Who is taking the minutes today?" },
        { en: "to chair a meeting", fr: "présider une réunion", img: "🪑", ex: "The director chaired the meeting." },
        { en: "item", fr: "point (de l'ordre du jour)", img: "🔹", ex: "Let's move on to the next item." },
        { en: "action point", fr: "action à mener", img: "🎯", ex: "The main action point is to update the budget." },
        { en: "to agree on", fr: "se mettre d'accord sur", img: "🤝", ex: "We agreed on a new deadline." },
        { en: "to report", fr: "rendre compte, signaler", img: "📣", ex: "She reported that sales had increased." },
        { en: "to mention", fr: "mentionner", img: "💬", ex: "He mentioned that the client was unhappy." },
        { en: "to approve", fr: "approuver", img: "✅", ex: "The budget was approved by the board." },
        { en: "to carry out", fr: "réaliser, effectuer", img: "🏗️", ex: "A survey was carried out in May." },
        { en: "findings", fr: "résultats, conclusions", img: "📊", ex: "The findings will be presented next week." },
        { en: "to sum up", fr: "résumer", img: "🧾", ex: "To sum up, we need more staff." },
        { en: "to hold on", fr: "patienter (au téléphone)", img: "☎️", ex: "Could you hold on a moment, please?" },
        { en: "to put through", fr: "passer (un appel à qqn)", img: "🔀", ex: "I'll put you through to the manager." },
        { en: "slide", fr: "diapositive", img: "🖼️", ex: "Let's look at the next slide." },
        { en: "to highlight", fr: "mettre en évidence", img: "🖍️", ex: "I'd like to highlight three points." },
        { en: "according to", fr: "selon", img: "📚", ex: "According to the report, costs fell by 5%." },
        { en: "whose", fr: "dont (possession)", img: "🔑", ex: "The client whose order was late called again." },
        { en: "to state", fr: "déclarer, indiquer", img: "📜", ex: "The contract states that payment is due in 30 days." }
      ],
      grammar: [
        {
          title: "Le style indirect (reported speech)",
          rule: "Après un verbe introducteur au passé (said, told, asked, explained), on recule d'un temps : présent → passé, present perfect / passé → past perfect, will → would, can → could. Attention : say something / tell someone something. Questions indirectes : ordre sujet + verbe, sans do/did : He asked when the meeting started.",
          examples: ["“We are late.” → She said that they were late.", "“I will send it.” → He said he would send it.", "“Did you call the client?” → She asked if I had called the client.", "He told us that the budget had been approved."],
          drills: [
            { q: "“I am busy.” → He said that he ___ busy.", options: ["is", "was", "were being"], a: "was" },
            { q: "“We will finish on Friday.” → They said they ___ finish on Friday.", options: ["will", "would", "had"], a: "would" },
            { q: "She ___ me that the report was ready.", options: ["said", "told", "explained"], a: "told" },
            { q: "He asked me where ___.", options: ["did I live", "I lived", "do I live"], a: "I lived" }
          ]
        },
        {
          title: "La voix passive",
          rule: "be (au temps voulu) + participe passé : The report is written / was written / has been written / will be written. On l'utilise quand l'action compte plus que l'auteur, très fréquent dans les rapports. Auteur éventuel introduit par by.",
          examples: ["The budget was approved by the board.", "A survey has been carried out.", "The results will be published next month.", "Thousands of trees are planted every year."],
          drills: [
            { q: "The meeting ___ by the director yesterday.", options: ["chaired", "was chaired", "has chaired"], a: "was chaired" },
            { q: "The results will ___ next week.", options: ["publish", "be published", "been published"], a: "be published" },
            { q: "A new system ___ installed since January.", options: ["has been", "was been", "is been"], a: "has been" }
          ]
        },
        {
          title: "Les propositions relatives",
          rule: "who (personnes), which (choses), that (personnes ou choses, relative déterminative), whose (dont, possession), where (lieu), when (temps). Relative explicative entre virgules : jamais that. The client who called… / The report, which was long, …",
          examples: ["The engineer who installed the system is here.", "The report that you sent was very clear.", "Our office in Kano, which opened in 2022, is growing.", "This is the village where the project started."],
          drills: [
            { q: "The woman ___ chaired the meeting is our director.", options: ["which", "who", "whose"], a: "who" },
            { q: "The client ___ order was late called again.", options: ["who", "whose", "which"], a: "whose" },
            { q: "This is the town ___ we opened our first shop.", options: ["which", "where", "when"], a: "where" }
          ]
        }
      ],
      dialogue: {
        title: "Reporting on a meeting",
        context: "Kemi n'a pas pu assister à la réunion ; Ibrahim lui fait le compte rendu.",
        lines: [
          { s: "Kemi", en: "I missed the meeting this morning. What was decided?", fr: "J'ai manqué la réunion ce matin. Qu'est-ce qui a été décidé ?" },
          { s: "Ibrahim", en: "Well, the director said that the budget had been approved.", fr: "Eh bien, le directeur a dit que le budget avait été approuvé." },
          { s: "Kemi", en: "Great news! Did they mention the new vehicle?", fr: "Excellente nouvelle ! Ont-ils parlé du nouveau véhicule ?" },
          { s: "Ibrahim", en: "Yes. He told us it would be delivered in March.", fr: "Oui. Il nous a dit qu'il serait livré en mars." },
          { s: "Kemi", en: "And what about the survey?", fr: "Et l'enquête ?" },
          { s: "Ibrahim", en: "It was carried out last month. The findings will be presented by the consultant who worked with us in Mopti.", fr: "Elle a été réalisée le mois dernier. Les résultats seront présentés par le consultant qui a travaillé avec nous à Mopti." },
          { s: "Kemi", en: "Were there any action points for me?", fr: "Y avait-il des actions pour moi ?" },
          { s: "Ibrahim", en: "Yes, the director asked if you could update the partner list by Friday.", fr: "Oui, le directeur a demandé si tu pouvais mettre à jour la liste des partenaires d'ici vendredi." }
        ]
      },
      reading: {
        title: "Meeting minutes",
        text: "Minutes – Monthly team meeting, 6 May\nPresent: A. Diallo (chair), K. Adeyemi, I. Sow, M. Brown. Apologies: F. Koné.\n1. Budget: The revised budget, which was sent last week, was approved unanimously.\n2. Survey: A customer survey was carried out in April. According to the findings, 78% of customers are satisfied, but delivery times are seen as too long.\n3. Recruitment: It was agreed that a logistics officer would be recruited before July.\nAction points: I. Sow to draft the job description by 15 May. M. Brown to propose solutions to reduce delivery times.\nNext meeting: 3 June.",
        questions: [
          { q: "Who chaired the meeting?", options: ["F. Koné", "A. Diallo", "M. Brown"], a: "A. Diallo" },
          { q: "What percentage of customers are satisfied?", options: ["68%", "78%", "87%"], a: "78%" },
          { q: "What is the main customer complaint?", options: ["Prices", "Delivery times", "Product quality"], a: "Delivery times" },
          { q: "What must I. Sow do?", options: ["Draft a job description", "Reduce delivery times", "Send the budget"], a: "Draft a job description" }
        ]
      },
      sentences: [
        "The budget was approved by the board.",
        "She said that the report was ready.",
        "He asked me when the meeting started.",
        "The client whose order was late called again.",
        "A survey was carried out in April.",
        "Let's move on to the next item.",
        "Could you hold on a moment, please?",
        "To sum up, we need more staff."
      ],
      writing: {
        prompt: "Rédigez le compte rendu (150 à 250 mots) d'une réunion réelle ou imaginaire de votre domaine : participants, points discutés, décisions (voix passive), actions à mener, prochaine réunion.",
        minWords: 150, maxWords: 250,
        mustUse: ["was", "agreed", "action"]
      },
      speaking: {
        prompt: "Faites une présentation de 5 minutes d'un projet de votre domaine : contexte, ce qui a été fait (passif), résultats, prochaines étapes.",
        seconds: 300,
        hints: ["Today I'd like to present …", "So far, … has been done.", "Let's look at the results.", "To sum up, …"]
      }
    },
    {
      id: "2-5", num: 5, title: "Convaincre", weeks: "17 à 20", vocabTarget: 4000,
      themes: "Négociation simple, réclamation, entretien, résumé d'un dossier",
      grammarSummary: "Conditionnel 3, phrasal verbs fréquents, collocations, révision",
      vocab: [
        { en: "to negotiate", fr: "négocier", img: "🤝", ex: "We negotiated a 10% discount." },
        { en: "discount", fr: "remise", img: "🏷️", ex: "Could you offer us a discount?" },
        { en: "to meet halfway", fr: "faire un compromis", img: "↔️", ex: "Let's meet halfway on the price." },
        { en: "complaint", fr: "réclamation, plainte", img: "😠", ex: "We received a complaint about the delivery." },
        { en: "refund", fr: "remboursement", img: "💸", ex: "The customer asked for a refund." },
        { en: "to set up", fr: "mettre en place, créer", img: "🏗️", ex: "They set up a new company in 2021." },
        { en: "to carry on", fr: "continuer", img: "▶️", ex: "Please carry on with your presentation." },
        { en: "to find out", fr: "découvrir, se renseigner", img: "🔎", ex: "I'll find out what happened." },
        { en: "to turn down", fr: "refuser (une offre)", img: "🙅", ex: "She turned down the offer." },
        { en: "to come up with", fr: "trouver (une idée)", img: "💡", ex: "We came up with a new solution." },
        { en: "to point out", fr: "faire remarquer", img: "👉", ex: "He pointed out a mistake in the contract." },
        { en: "to run out of", fr: "manquer de, être à court de", img: "🪫", ex: "We've run out of stock." },
        { en: "to take into account", fr: "prendre en compte", img: "🧮", ex: "We must take the costs into account." },
        { en: "to make an offer", fr: "faire une offre", img: "📨", ex: "They made us an offer we couldn't refuse." },
        { en: "terms and conditions", fr: "conditions générales", img: "📃", ex: "Please read the terms and conditions." },
        { en: "strength", fr: "point fort", img: "💪", ex: "My main strength is organisation." },
        { en: "weakness", fr: "point faible", img: "🩹", ex: "My weakness is that I'm a perfectionist." },
        { en: "to apologise", fr: "s'excuser", img: "🙇", ex: "We apologise for the inconvenience." }
      ],
      grammar: [
        {
          title: "Le conditionnel 3 (regret, hypothèse passée)",
          rule: "If + past perfect, would have + participe passé : situation passée qui ne s'est pas produite. If we had ordered earlier, we would have received the goods on time. Pour un regret : I wish I had… / should have + participe passé (We should have checked the contract).",
          examples: ["If you had told me, I would have helped you.", "If the truck hadn't broken down, the goods would have arrived on time.", "We should have read the terms more carefully."],
          drills: [
            { q: "If we ___ earlier, we would have caught the plane.", options: ["left", "had left", "would leave"], a: "had left" },
            { q: "If you had asked me, I ___ you.", options: ["would help", "would have helped", "had helped"], a: "would have helped" },
            { q: "We ___ checked the contract before signing. (regret)", options: ["should have", "must", "would"], a: "should have" }
          ]
        },
        {
          title: "Phrasal verbs fréquents au travail",
          rule: "Verbe + particule, au sens souvent non littéral : set up (créer), carry on (continuer), find out (découvrir), turn down (refuser), come up with (trouver une idée), run out of (manquer de), follow up (relancer), put off (reporter), deal with (gérer), look into (examiner). Apprenez-les dans une phrase.",
          examples: ["We've run out of paper.", "Let me look into the problem.", "They put off the meeting until Monday.", "She came up with a brilliant idea."],
          drills: [
            { q: "We have no more stock: we've ___ of stock.", options: ["run out", "run off", "run down"], a: "run out" },
            { q: "I'll ___ the problem and call you back. (examiner)", options: ["look into", "look after", "look up"], a: "look into" },
            { q: "The meeting was ___ until next week. (reportée)", options: ["put off", "put on", "put up"], a: "put off" },
            { q: "She ___ the job offer. (refusé)", options: ["turned down", "turned up", "turned on"], a: "turned down" }
          ]
        },
        {
          title: "Collocations utiles",
          rule: "Certains mots vont ensemble : make a decision / a mistake / an offer / progress ; do business / research / a favour ; take a decision (UK) / action / place / into account ; meet a deadline / requirements ; raise a question / funds / prices.",
          examples: ["We need to make a decision today.", "It's a pleasure to do business with you.", "We must meet the deadline.", "The workshop will take place in June."],
          drills: [
            { q: "We need to ___ a decision quickly.", options: ["make", "do", "have"], a: "make" },
            { q: "It's a pleasure to ___ business with you.", options: ["make", "do", "take"], a: "do" },
            { q: "We have to ___ the deadline.", options: ["meet", "reach up", "do"], a: "meet" }
          ]
        }
      ],
      dialogue: {
        title: "Negotiating a price",
        context: "Moussa négocie l'achat de 30 ordinateurs avec un fournisseur.",
        lines: [
          { s: "Supplier", en: "So, for thirty laptops, the total price is fifteen thousand dollars.", fr: "Donc, pour trente ordinateurs portables, le prix total est de quinze mille dollars." },
          { s: "Moussa", en: "That's a bit higher than we expected. Could you offer us a discount?", fr: "C'est un peu plus que prévu. Pourriez-vous nous faire une remise ?" },
          { s: "Supplier", en: "We could offer five percent if you pay in advance.", fr: "Nous pourrions offrir cinq pour cent si vous payez d'avance." },
          { s: "Moussa", en: "We'd prefer to pay half now and half on delivery. Could we meet halfway at eight percent?", fr: "Nous préférerions payer la moitié maintenant et l'autre à la livraison. Pourrait-on trouver un compromis à huit pour cent ?" },
          { s: "Supplier", en: "Seven percent is the best I can do, but I can include free installation.", fr: "Sept pour cent, c'est le mieux que je puisse faire, mais je peux inclure l'installation gratuite." },
          { s: "Moussa", en: "That sounds reasonable. What about the delivery time?", fr: "Cela me semble raisonnable. Et le délai de livraison ?" },
          { s: "Supplier", en: "Three weeks. If you had ordered last month, it would have been faster.", fr: "Trois semaines. Si vous aviez commandé le mois dernier, ç'aurait été plus rapide." },
          { s: "Moussa", en: "Three weeks is fine. Let's put everything in writing. It's a pleasure to do business with you.", fr: "Trois semaines, ça va. Mettons tout par écrit. C'est un plaisir de faire affaire avec vous." }
        ]
      },
      reading: {
        title: "A complaint and the reply",
        text: "Dear Customer Service,\nI am writing to complain about order no. 4512, which I received yesterday. Three of the ten solar lamps were damaged, and the charger was missing. If the goods had been packed more carefully, this would not have happened. I would like a refund for the damaged items or a replacement within a week.\nYours faithfully, A. Ouédraogo\n\nDear Mr Ouédraogo,\nThank you for your email, and please accept our apologies for the inconvenience. We have looked into the problem and found out that the boxes were damaged during transport. We will send you three new lamps and a charger tomorrow, free of charge. We have also taken your comments into account and changed our packaging.\nKind regards, Customer Service",
        questions: [
          { q: "What was the problem?", options: ["The order was late", "Some lamps were damaged", "The price was wrong"], a: "Some lamps were damaged" },
          { q: "What did Mr Ouédraogo ask for?", options: ["A discount", "A refund or a replacement", "A new contract"], a: "A refund or a replacement" },
          { q: "What caused the damage?", options: ["Bad weather", "Transport", "The customer"], a: "Transport" },
          { q: "Which phrasal verb means « examiner » in the reply?", options: ["found out", "looked into", "taken into account"], a: "looked into" }
        ]
      },
      sentences: [
        "Could you offer us a discount?",
        "Let's meet halfway on the price.",
        "If we had ordered earlier, we would have received the goods.",
        "We apologise for the inconvenience.",
        "I'll look into the problem and call you back.",
        "We've run out of stock.",
        "She came up with a brilliant idea.",
        "It's a pleasure to do business with you."
      ],
      writing: {
        prompt: "Rédigez une offre commerciale ou un résumé de dossier de 250 mots pour un partenaire de votre domaine : contexte, proposition, conditions, avantages, prochaine étape.",
        minWords: 200, maxWords: 280,
        mustUse: ["offer", "if", "take into account"]
      },
      speaking: {
        prompt: "Entretien simulé (5 minutes) : présentez votre parcours, vos points forts, un point faible et pourquoi on devrait vous choisir.",
        seconds: 300,
        hints: ["My main strength is …", "One weakness I'm working on is …", "If I had … I would have …", "You should choose me because …"]
      }
    }
  ]
};
