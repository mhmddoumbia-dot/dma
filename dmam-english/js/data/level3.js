/* DMAM English — Niveau 3 : Expert (C1 → C2), 6 blocs de 4 semaines */
window.DMAM = window.DMAM || {};
DMAM.LEVEL3 = {
  id: 3,
  name: "Expert",
  cefr: "C1 → C2",
  weeks: 24,
  hours: "≈ 144 h",
  domainDays: 4,
  newCardsPerDay: 7,
  outcome: "Négocier, rédiger, convaincre et comprendre les locuteurs natifs avec nuance.",
  goal: "La grammaire n'est plus le sujet : précision, style, écoute des accents et persuasion. Le domaine occupe 4 jours sur 6.",
  routine: [
    ["Écouter ou lire", "Contenus natifs sans adaptation (presse, rapports de votre secteur, conférences). Compte rendu d'une page par semaine."],
    ["Mots et structures", "5 à 8 expressions par jour, saisies avec leur contexte et leur registre. Ajoutez vos erreurs récurrentes à vos cartes."],
    ["Parler ou écrire", "Une intervention improvisée de 5 minutes par jour, enregistrée et réécoutée. Un texte de 400 à 1 000 mots par semaine, en deux versions : brouillon puis version retravaillée."],
    ["Domaine (4 jours sur 6)", "Produire les livrables de votre vrai travail en anglais (offres, rapports, présentations, comptes rendus) et lire la presse spécialisée."],
    ["Retours humains", "Une session par mois avec un tuteur ou un locuteur natif pour détecter ce que l'IA et vous ne voyez plus."]
  ],
  exitTasks: [
    "Je présente 15 minutes sur mon activité et je réponds à 5 questions imprévues.",
    "Je mène une négociation simulée de 20 minutes avec un partenaire ou l'assistant IA.",
    "Je rédige un document de 800 mots, structuré, avec peu d'erreurs, en un seul jet suivi d'une relecture.",
    "Je comprends 85 % d'un podcast ou d'une conférence de mon domaine, sans sous-titres.",
    "Je reformule un même message en trois registres (formel, neutre, familier).",
    "Je tiens une conversation de 30 minutes avec un locuteur natif sans demander de répéter plus de deux fois.",
    "Je reconnais les expressions du niveau avec 85 % de bonnes réponses (quiz automatique)."
  ],
  failRule: "Si vous échouez à deux tâches ou plus, refaites le bloc concerné puis repassez le test dans 2 semaines. Après le niveau 3 : entretien 30 min/jour, 4 jours/semaine ; préparez IELTS, TOEFL, TOEIC ou Cambridge C1 si un justificatif est exigé.",
  blocks: [
    {
      id: "3-1", num: 1, title: "Précision", weeks: "1 à 4",
      themes: "Dire exactement ce qu'on pense",
      grammarSummary: "Nuances de sens, atténuation (hedging), connecteurs soutenus, erreurs persistantes",
      vocab: [
        { en: "to some extent", fr: "dans une certaine mesure", ex: "To some extent, the results were predictable." },
        { en: "it would appear that", fr: "il semblerait que", ex: "It would appear that demand is slowing down." },
        { en: "arguably", fr: "on pourrait soutenir que", ex: "This is arguably our most successful project." },
        { en: "by and large", fr: "dans l'ensemble", ex: "By and large, the feedback was positive." },
        { en: "albeit", fr: "quoique, bien que", ex: "The project succeeded, albeit with some delays." },
        { en: "notwithstanding", fr: "nonobstant, malgré", ex: "Notwithstanding these difficulties, we met our targets." },
        { en: "to tend to", fr: "avoir tendance à", ex: "Small farmers tend to avoid formal loans." },
        { en: "a significant proportion of", fr: "une part importante de", ex: "A significant proportion of users are under 30." },
        { en: "marginally", fr: "légèrement", ex: "Costs rose marginally in the second quarter." },
        { en: "to account for", fr: "représenter, expliquer", ex: "Exports account for 40% of our revenue." },
        { en: "thereby", fr: "de ce fait, ainsi", ex: "We automated the process, thereby reducing errors." },
        { en: "in light of", fr: "à la lumière de, compte tenu de", ex: "In light of these findings, we propose a new approach." },
        { en: "to be inclined to", fr: "être enclin à", ex: "I'm inclined to agree with your analysis." },
        { en: "eventually", fr: "finalement (faux ami ≠ éventuellement)", ex: "Eventually, the board approved the plan." },
        { en: "actually", fr: "en fait (faux ami ≠ actuellement)", ex: "Actually, the figures are higher than expected." },
        { en: "currently", fr: "actuellement", ex: "We are currently reviewing the contract." }
      ],
      grammar: [
        {
          title: "L'atténuation (hedging)",
          rule: "Un anglophone nuance ses affirmations, surtout à l'écrit professionnel : modaux (may, might, could), verbes (seem, appear, tend to, suggest), adverbes (likely, possibly, arguably, largely), expressions (to some extent, it would appear that). Comparez : « This is wrong » → « This may not be entirely accurate ».",
          examples: ["The data suggest that prices may rise.", "This approach is likely to reduce costs.", "It would appear that the client is reconsidering.", "To some extent, the delay was unavoidable."],
          drills: [
            { q: "Version la plus nuancée :", options: ["Your plan is bad.", "Your plan might need some adjustments.", "Your plan will fail."], a: "Your plan might need some adjustments." },
            { q: "The results ___ that the method works. (prudent)", options: ["prove", "suggest", "show clearly"], a: "suggest" },
            { q: "Prices are ___ to increase next year.", options: ["likely", "probable", "possibly"], a: "likely" }
          ]
        },
        {
          title: "Faux amis persistants",
          rule: "actually = en fait (actuellement = currently) · eventually = finalement (éventuellement = possibly) · to assist = aider (assister à = to attend) · formation = formation géologique/militaire (formation professionnelle = training) · library = bibliothèque (librairie = bookshop) · sensible = raisonnable (sensible = sensitive) · resume = reprendre / CV US (résumer = to sum up) · to control = maîtriser (contrôler = to check).",
          examples: ["We are currently recruiting.", "I attended the conference in Accra.", "The training lasts three days.", "That's a sensible decision."],
          drills: [
            { q: "Nous recrutons actuellement → We are ___ recruiting.", options: ["actually", "currently", "eventually"], a: "currently" },
            { q: "J'ai assisté à la réunion → I ___ the meeting.", options: ["assisted", "attended", "helped"], a: "attended" },
            { q: "Une formation de 3 jours → A three-day ___.", options: ["formation", "training", "forming"], a: "training" },
            { q: "Une décision raisonnable → A ___ decision.", options: ["sensible", "sensitive", "reasonable-ly"], a: "sensible" }
          ]
        },
        {
          title: "Connecteurs soutenus",
          rule: "Registre soutenu : furthermore, moreover (de plus) ; nevertheless, nonetheless (néanmoins) ; whereas (alors que) ; hence, thus (d'où, ainsi) ; thereby (ce faisant) ; insofar as (dans la mesure où) ; notwithstanding (malgré) ; albeit (quoique, + adjectif ou groupe nominal).",
          examples: ["Sales increased, albeit slowly.", "The north grew by 12%, whereas the south declined.", "Costs fell; hence, margins improved."],
          drills: [
            { q: "Revenue rose, ___ modestly.", options: ["albeit", "although", "despite"], a: "albeit" },
            { q: "Urban users prefer apps, ___ rural users prefer USSD.", options: ["whereas", "thereby", "hence"], a: "whereas" },
            { q: "We digitised the files, ___ saving storage space.", options: ["thereby", "whereas", "albeit"], a: "thereby" }
          ]
        }
      ],
      dialogue: {
        title: "Giving precise feedback",
        context: "Une directrice commente le rapport d'un collègue avec tact et précision.",
        lines: [
          { s: "Director", en: "I've read your report. By and large, it's very solid work.", fr: "J'ai lu votre rapport. Dans l'ensemble, c'est un travail très solide." },
          { s: "Analyst", en: "Thank you. Were there any sections you felt were less convincing?", fr: "Merci. Y a-t-il des parties qui vous ont semblé moins convaincantes ?" },
          { s: "Director", en: "The cost analysis might benefit from more data. As it stands, it would appear that the savings are slightly overestimated.", fr: "L'analyse des coûts gagnerait à avoir plus de données. En l'état, il semblerait que les économies soient légèrement surestimées." },
          { s: "Analyst", en: "That's a fair point. To some extent, we relied on last year's figures.", fr: "C'est une remarque juste. Dans une certaine mesure, nous nous sommes appuyés sur les chiffres de l'an dernier." },
          { s: "Director", en: "Which is understandable. In light of the new tariffs, though, I'd be inclined to revise them.", fr: "Ce qui se comprend. Compte tenu des nouveaux tarifs, cependant, je serais encline à les réviser." },
          { s: "Analyst", en: "Agreed. I'll update the figures, thereby making the recommendations more robust.", fr: "D'accord. Je vais mettre à jour les chiffres, ce qui rendra les recommandations plus solides." }
        ]
      },
      reading: {
        title: "Analysis: rural electrification",
        text: "Off-grid solar has arguably done more for rural electrification in West Africa over the past decade than national grid extensions. By and large, households that acquired solar home systems report higher incomes, albeit modest ones, thereby suggesting a link between access to energy and economic activity. Nevertheless, it would be premature to conclude that solar alone can close the energy gap. A significant proportion of systems are too small to power productive equipment such as mills or refrigerators, whereas the demand for such uses is growing. In light of this, policymakers may need to consider mini-grids as a complementary, rather than competing, solution.",
        questions: [
          { q: "What is the author's main claim?", options: ["Grids are better than solar", "Off-grid solar has been very effective, with limits", "Solar has failed"], a: "Off-grid solar has been very effective, with limits" },
          { q: "What does “albeit modest ones” suggest?", options: ["Incomes rose a lot", "Incomes rose a little", "Incomes fell"], a: "Incomes rose a little" },
          { q: "What is the main limitation mentioned?", options: ["Systems are too expensive", "Systems are too small for productive uses", "People don't want them"], a: "Systems are too small for productive uses" },
          { q: "How does the author see mini-grids?", options: ["As a competitor", "As a complement", "As useless"], a: "As a complement" }
        ]
      },
      sentences: [
        "By and large, the feedback was positive.",
        "It would appear that demand is slowing down.",
        "The project succeeded, albeit with some delays.",
        "In light of these findings, we propose a new approach.",
        "We are currently reviewing the contract.",
        "Exports account for forty percent of our revenue."
      ],
      writing: {
        prompt: "Réécrivez de façon nuancée et précise un paragraphe de 400 mots analysant un problème de votre domaine (cause, données, limites, recommandation). Utilisez au moins 5 marqueurs d'atténuation.",
        minWords: 350, maxWords: 600,
        mustUse: ["may", "albeit", "to some extent", "whereas"]
      },
      speaking: {
        prompt: "Intervention improvisée (5 minutes) : analysez une tendance de votre secteur en nuançant chaque affirmation.",
        seconds: 300,
        hints: ["It would appear that …", "To some extent, …", "Arguably, …", "That said, …"]
      }
    },
    {
      id: "3-2", num: 2, title: "Registre", weeks: "5 à 8",
      themes: "Adapter le ton à la situation",
      grammarSummary: "Formel, neutre, familier ; politesse indirecte ; e-mails difficiles ; britannique vs américain",
      vocab: [
        { en: "I'm afraid that…", fr: "je crains que…", ex: "I'm afraid that we won't be able to meet the deadline." },
        { en: "Would you mind…?", fr: "Cela vous dérangerait-il de… ?", ex: "Would you mind sending the file again?" },
        { en: "I was wondering if…", fr: "je me demandais si…", ex: "I was wondering if you could join us on Friday." },
        { en: "to bear with someone", fr: "patienter, être indulgent", ex: "Please bear with us while we fix the issue." },
        { en: "at your earliest convenience", fr: "dès que possible (formel)", ex: "Please reply at your earliest convenience." },
        { en: "to regret to inform", fr: "avoir le regret d'informer", ex: "We regret to inform you that your application was unsuccessful." },
        { en: "touch base", fr: "faire un point (informel)", ex: "Let's touch base next week." },
        { en: "heads-up", fr: "avertissement (informel)", ex: "Just a heads-up: the meeting has moved." },
        { en: "to escalate", fr: "faire remonter (un problème)", ex: "If it isn't resolved, I'll have to escalate the matter." },
        { en: "flat (UK) / apartment (US)", fr: "appartement", ex: "She rents a flat in London." },
        { en: "holiday (UK) / vacation (US)", fr: "vacances", ex: "I'm on holiday next week." },
        { en: "CV (UK) / résumé (US)", fr: "CV", ex: "Please send your CV." },
        { en: "mobile (UK) / cell phone (US)", fr: "téléphone portable", ex: "Call me on my mobile." },
        { en: "to fall short of", fr: "ne pas être à la hauteur de", ex: "The results fell short of our expectations." },
        { en: "with all due respect", fr: "sauf votre respect", ex: "With all due respect, I see things differently." },
        { en: "cheers", fr: "merci / salut (informel UK)", ex: "Cheers, see you tomorrow!" }
      ],
      grammar: [
        {
          title: "Trois registres",
          rule: "Formel : phrases complètes, vocabulaire latin, passif, politesse indirecte (We would be grateful if you could…). Neutre : clair et direct mais courtois (Could you send…?). Familier : contractions, phrasal verbs, ellipses (Can you send it over?). Au travail, visez le neutre par défaut et montez en formalité pour une plainte, un refus ou un premier contact.",
          examples: ["Formel : We would be grateful if you could provide the documents at your earliest convenience.", "Neutre : Could you please send the documents by Friday?", "Familier : Can you send the docs over when you get a sec?"],
          drills: [
            { q: "Quelle phrase est formelle ?", options: ["Send me the file.", "We would appreciate it if you could send the file.", "Can you shoot me the file?"], a: "We would appreciate it if you could send the file." },
            { q: "Quelle phrase est familière ?", options: ["Let's touch base next week.", "We shall convene next week.", "A meeting is scheduled next week."], a: "Let's touch base next week." },
            { q: "Refus poli : « ___, we are unable to accept your offer. »", options: ["No way", "I'm afraid that", "Obviously"], a: "I'm afraid that" }
          ]
        },
        {
          title: "La politesse indirecte",
          rule: "Les anglophones adoucissent les demandes et les critiques : passé de distance (I was wondering if…), modal (Could you…? Would you mind + -ing?), minimiseurs (just, a bit, slightly), questions négatives (Wouldn't it be better to…?). « I want » est souvent perçu comme brusque : préférez « I'd like ».",
          examples: ["I was wondering if you could review this.", "Would you mind closing the door?", "It's just a little bit late.", "Wouldn't it be better to wait until Monday?"],
          drills: [
            { q: "Would you mind ___ the report?", options: ["to check", "checking", "check"], a: "checking" },
            { q: "Plus poli que « I want a meeting » :", options: ["I'd like to arrange a meeting.", "Give me a meeting.", "I need a meeting now."], a: "I'd like to arrange a meeting." }
          ]
        },
        {
          title: "Britannique et américain",
          rule: "Orthographe : organise/organize, colour/color, centre/center, programme/program, travelled/traveled. Vocabulaire : flat/apartment, holiday/vacation, mobile/cell, CV/résumé, timetable/schedule. Dates : 03/04 = 3 avril (UK) mais 4 mars (US) → écrivez « 3 April 2026 ». Grammaire : UK « Have you got…? » / US « Do you have…? ». Choisissez une variante et restez cohérent.",
          examples: ["UK: I've just finished the programme. / US: I just finished the program.", "UK: She's on holiday. / US: She's on vacation."],
          drills: [
            { q: "Orthographe britannique :", options: ["color", "colour", "colur"], a: "colour" },
            { q: "« apartment » en anglais britannique :", options: ["flat", "home", "lodge"], a: "flat" },
            { q: "« vacation » en anglais britannique :", options: ["break", "holiday", "leave day"], a: "holiday" }
          ]
        }
      ],
      dialogue: {
        title: "A difficult phone call",
        context: "Un fournisseur doit annoncer un retard à un client important.",
        lines: [
          { s: "Supplier", en: "Good morning, Mr Adams. I'm afraid I have some disappointing news regarding your order.", fr: "Bonjour M. Adams. Je crains d'avoir une nouvelle décevante concernant votre commande." },
          { s: "Client", en: "Oh dear. What seems to be the problem?", fr: "Oh là. Quel est le problème ?" },
          { s: "Supplier", en: "There's been a delay at the port, and the shipment will arrive about ten days later than planned.", fr: "Il y a eu un retard au port, et la livraison arrivera environ dix jours plus tard que prévu." },
          { s: "Client", en: "With all due respect, that's the second delay this year. This really falls short of what we agreed.", fr: "Sauf votre respect, c'est le deuxième retard cette année. Cela n'est vraiment pas à la hauteur de ce qui était convenu." },
          { s: "Supplier", en: "I completely understand your frustration. I was wondering if a partial delivery by Friday might help in the meantime.", fr: "Je comprends tout à fait votre frustration. Je me demandais si une livraison partielle d'ici vendredi pourrait vous aider en attendant." },
          { s: "Client", en: "That would help, yes. But I'd appreciate it if you could confirm that in writing.", fr: "Oui, cela aiderait. Mais j'apprécierais que vous le confirmiez par écrit." },
          { s: "Supplier", en: "Of course. I'll send you a written confirmation this afternoon. Thank you for bearing with us.", fr: "Bien sûr. Je vous envoie une confirmation écrite cet après-midi. Merci de votre patience." }
        ]
      },
      reading: {
        title: "One message, three registers",
        text: "FORMAL: Dear Dr Mensah, I am writing to inform you that, owing to unforeseen circumstances, the board meeting scheduled for 12 May has been postponed. We would be grateful if you could confirm your availability for 19 May at your earliest convenience. Yours sincerely, A. Kane.\n\nNEUTRAL: Hi Dr Mensah, just to let you know that the board meeting on 12 May has been moved because of an unexpected issue. Could you let me know if 19 May works for you? Best regards, Aminata.\n\nINFORMAL: Hey Kwame, heads-up: Tuesday's board meeting is off – something came up. Does the 19th work for you? Cheers, Ami.",
        questions: [
          { q: "Which phrase is the most formal way to say “because of an unexpected issue”?", options: ["something came up", "owing to unforeseen circumstances", "heads-up"], a: "owing to unforeseen circumstances" },
          { q: "What is the new proposed date?", options: ["12 May", "19 May", "Tuesday 12"], a: "19 May" },
          { q: "Which closing is informal?", options: ["Yours sincerely", "Best regards", "Cheers"], a: "Cheers" },
          { q: "“Heads-up” means…", options: ["a warning / advance notice", "a promotion", "a complaint"], a: "a warning / advance notice" }
        ]
      },
      sentences: [
        "I'm afraid that we won't be able to meet the deadline.",
        "I was wondering if you could join us on Friday.",
        "Would you mind sending the file again?",
        "Please reply at your earliest convenience.",
        "With all due respect, I see things differently.",
        "Thank you for bearing with us."
      ],
      writing: {
        prompt: "Écrivez le même message (annonce d'un retard ou d'un refus dans votre domaine) en trois registres : formel, neutre, familier. Environ 120 mots par version.",
        minWords: 300, maxWords: 500,
        mustUse: ["I'm afraid", "would be grateful", "Cheers"]
      },
      speaking: {
        prompt: "Jeu de rôle (5 minutes) : annoncez une mauvaise nouvelle à un partenaire mécontent, puis à un collègue proche. Changez de registre.",
        seconds: 300,
        hints: ["I'm afraid I have some bad news…", "I completely understand…", "Just a heads-up…"]
      }
    },
    {
      id: "3-3", num: 3, title: "Écoute réelle", weeks: "9 à 12",
      themes: "Comprendre sans effort",
      grammarSummary: "Vitesse native, accents variés (britannique, américain, africain, indien), résumés d'une page",
      listeningAccents: true,
      vocab: [
        { en: "gonna / wanna / gotta", fr: "going to / want to / have got to (oral)", ex: "I'm gonna call him later." },
        { en: "kind of / sort of", fr: "en quelque sorte, un peu", ex: "It's kind of complicated." },
        { en: "to get the gist", fr: "saisir l'essentiel", ex: "I didn't catch every word, but I got the gist." },
        { en: "to catch (a word)", fr: "saisir, entendre", ex: "Sorry, I didn't catch your name." },
        { en: "to mumble", fr: "marmonner", ex: "He mumbled something about the budget." },
        { en: "filler words", fr: "mots de remplissage (um, like, you know)", ex: "Natives use a lot of filler words." },
        { en: "to pick up on", fr: "remarquer, relever", ex: "She picked up on the hesitation in his voice." },
        { en: "to tune in", fr: "se mettre à l'écoute", ex: "Tune in every Monday for the podcast." },
        { en: "takeaway", fr: "point clé à retenir", ex: "The key takeaway is that data matters." },
        { en: "to drift off", fr: "décrocher (attention)", ex: "I drifted off during the second talk." },
        { en: "speaker", fr: "intervenant", ex: "The keynote speaker was excellent." },
        { en: "Q&A session", fr: "séance de questions-réponses", ex: "There will be a Q&A session after the talk." },
        { en: "to paraphrase", fr: "reformuler", ex: "Let me paraphrase what you just said." },
        { en: "connected speech", fr: "parole enchaînée", ex: "In connected speech, “did you” sounds like “didja”." }
      ],
      grammar: [
        {
          title: "Phénomènes de la parole native",
          rule: "Formes faibles : « to, for, of, and, can » se réduisent (/tə/, /fə/, /əv/, /ən/, /kən/). Liaisons : « turn it off » → « tur-ni-toff ». Élisions : « next day » → « nex day ». Assimilations : « did you » → « didja », « want to » → « wanna ». Le rythme est accentuel : les mots de contenu sont forts, les mots grammaticaux presque avalés.",
          examples: ["What do you want to do? → Whaddaya wanna do?", "I'm going to call her. → I'm gonna call her.", "Did you eat? → Didja eat?", "Fish and chips → fish 'n' chips"],
          drills: [
            { q: "« gotta » =", options: ["got to / have got to", "going to", "want to"], a: "got to / have got to" },
            { q: "« Whaddaya » =", options: ["What do you", "Where are you", "Why do you"], a: "What do you" },
            { q: "Dans « a cup of tea », le mot « of » se prononce plutôt…", options: ["/ɒv/ fort", "/ə/ très faible", "il est muet en écrit"], a: "/ə/ très faible" }
          ]
        },
        {
          title: "Stratégies d'écoute",
          rule: "1) Avant : prédisez le contenu à partir du titre. 2) Première écoute : l'essentiel (qui, quoi, conclusion) sans tout vouloir comprendre. 3) Deuxième écoute : chiffres, noms, nuances. 4) Après : résumé en 3 phrases, puis vérification avec la transcription. Visez 80 % de compréhension : au-dessous de 60 %, baissez d'un cran ; au-dessus de 90 %, montez.",
          examples: ["The key takeaway was…", "If I understood correctly, the speaker argued that…", "Sorry, could you repeat the last figure?"],
          drills: [
            { q: "Lors de la première écoute, on cherche…", options: ["chaque mot", "l'essentiel", "la grammaire"], a: "l'essentiel" },
            { q: "Vous comprenez 50 % d'un podcast. Que faire ?", options: ["Continuer", "Descendre d'un cran de difficulté", "Accélérer la vitesse"], a: "Descendre d'un cran de difficulté" }
          ]
        }
      ],
      dialogue: {
        title: "Podcast excerpt (natural speed)",
        context: "Extrait d'un podcast sur l'agro-industrie. Écoutez d'abord sans le texte, avec différentes voix et accents.",
        lines: [
          { s: "Host", en: "Welcome back to the show. So, today we're gonna talk about something that's kind of under the radar: cold storage.", fr: "Bon retour dans l'émission. Aujourd'hui on va parler d'un sujet un peu méconnu : le stockage frigorifique." },
          { s: "Guest", en: "Yeah, and it's a huge deal, honestly. Up to forty percent of fresh produce is lost before it even reaches the market.", fr: "Oui, et c'est franchement énorme. Jusqu'à quarante pour cent des produits frais sont perdus avant même d'arriver au marché." },
          { s: "Host", en: "Forty percent? That's, like, almost half the harvest.", fr: "Quarante pour cent ? C'est presque la moitié de la récolte." },
          { s: "Guest", en: "Exactly. And the thing is, solar-powered cold rooms are now cheap enough for cooperatives to share them.", fr: "Exactement. Et le truc, c'est que les chambres froides solaires sont maintenant assez bon marché pour que des coopératives les partagent." },
          { s: "Host", en: "So what's the catch? There's gotta be a catch.", fr: "Alors, où est le piège ? Il doit bien y en avoir un." },
          { s: "Guest", en: "Well, maintenance. If nobody's trained to fix them, they break down within a year or two.", fr: "Eh bien, l'entretien. Si personne n'est formé pour les réparer, elles tombent en panne en un ou deux ans." }
        ]
      },
      reading: {
        title: "Listening: conference talk (écoutez avant de lire)",
        listenFirst: true,
        text: "Good afternoon, everyone. I'd like to share three lessons from ten years of running vocational training programmes. First, employers must be involved from day one: when companies help design the curriculum, graduates are twice as likely to find a job. Second, short and practical beats long and theoretical. Our six-month courses, with sixty percent of time spent in workshops, outperformed two-year diplomas. Third, and this is the one people tend to overlook, follow-up matters. A simple phone call three months after graduation, asking how things are going, significantly reduces drop-out from first jobs. So, to sum up: involve employers, keep it practical, and don't disappear after the certificate.",
        questions: [
          { q: "How many lessons does the speaker share?", options: ["Two", "Three", "Four"], a: "Three" },
          { q: "When employers help design the curriculum, graduates are…", options: ["twice as likely to find a job", "paid more", "less motivated"], a: "twice as likely to find a job" },
          { q: "What percentage of time is spent in workshops?", options: ["Forty percent", "Sixty percent", "Eighty percent"], a: "Sixty percent" },
          { q: "Which lesson do people tend to overlook?", options: ["Involving employers", "Practical courses", "Follow-up after graduation"], a: "Follow-up after graduation" }
        ]
      },
      sentences: [
        "I didn't catch every word, but I got the gist.",
        "Sorry, I didn't catch your name.",
        "The key takeaway is that data matters.",
        "There's gotta be a catch.",
        "Let me paraphrase what you just said.",
        "There will be a Q and A session after the talk."
      ],
      writing: {
        prompt: "Écoutez un podcast ou une conférence de votre domaine (10 à 20 min) et rédigez un résumé d'une page (300 à 400 mots) : thèse, 3 idées clés, chiffres, votre avis.",
        minWords: 300, maxWords: 450,
        mustUse: ["the speaker", "key", "argued"]
      },
      speaking: {
        prompt: "Résumez oralement en 3 minutes le dernier contenu audio que vous avez écouté, puis donnez votre opinion.",
        seconds: 180,
        hints: ["The talk was about …", "The speaker argued that …", "The key takeaway is …"]
      }
    },
    {
      id: "3-4", num: 4, title: "Rédaction longue", weeks: "13 à 16",
      themes: "Écrire pour décider",
      grammarSummary: "Rapport, proposition, note de synthèse de 800 à 1 000 mots ; structure, ton, relecture",
      vocab: [
        { en: "executive summary", fr: "synthèse (résumé pour décideurs)", ex: "The executive summary should fit on one page." },
        { en: "background", fr: "contexte", ex: "The background section explains why the study was needed." },
        { en: "scope", fr: "périmètre", ex: "The scope of the report is limited to three regions." },
        { en: "methodology", fr: "méthodologie", ex: "Our methodology combined surveys and interviews." },
        { en: "key findings", fr: "principaux résultats", ex: "The key findings are summarised in Table 2." },
        { en: "recommendation", fr: "recommandation", ex: "We make four recommendations." },
        { en: "to outline", fr: "présenter dans les grandes lignes", ex: "This section outlines the proposed budget." },
        { en: "to draw on", fr: "s'appuyer sur", ex: "The report draws on data from 2,000 households." },
        { en: "to address", fr: "traiter, s'attaquer à", ex: "The project addresses youth unemployment." },
        { en: "feasibility", fr: "faisabilité", ex: "A feasibility study will be carried out." },
        { en: "stakeholder", fr: "partie prenante", ex: "All stakeholders were consulted." },
        { en: "rationale", fr: "justification", ex: "The rationale for this choice is cost." },
        { en: "to proofread", fr: "relire (corriger)", ex: "Always proofread before sending." },
        { en: "appendix", fr: "annexe", ex: "Detailed figures are given in the appendix." },
        { en: "as outlined above", fr: "comme indiqué ci-dessus", ex: "As outlined above, costs are under control." },
        { en: "to streamline", fr: "rationaliser, simplifier", ex: "We propose to streamline the approval process." }
      ],
      grammar: [
        {
          title: "La structure d'un rapport ou d'une proposition",
          rule: "1. Executive summary (le problème, la réponse, la demande : une page maximum, écrite en dernier). 2. Background / context. 3. Objectives and scope. 4. Methodology. 5. Findings / proposed solution. 6. Budget and timeline. 7. Risks and mitigation. 8. Recommendations / next steps. Un paragraphe = une idée, annoncée dans la première phrase (topic sentence).",
          examples: ["This report outlines the results of a survey carried out in May.", "The main objective is to reduce post-harvest losses by 30%.", "We therefore recommend that the pilot be extended to two more regions."],
          drills: [
            { q: "Quelle section écrit-on en dernier ?", options: ["Background", "Executive summary", "Methodology"], a: "Executive summary" },
            { q: "La première phrase d'un paragraphe qui annonce l'idée s'appelle…", options: ["topic sentence", "headline", "appendix"], a: "topic sentence" },
            { q: "We recommend that the pilot ___ extended. (formel)", options: ["is", "be", "will be"], a: "be" }
          ]
        },
        {
          title: "Concision et ton",
          rule: "Supprimez les mots inutiles : « in order to » → « to » ; « due to the fact that » → « because » ; « at this point in time » → « now ». Préférez le verbe au nom (« make a decision » → « decide » quand c'est possible). Évitez les phrases de plus de 25 mots. Relecture en 3 passes : structure, phrases, orthographe.",
          examples: ["Due to the fact that costs rose… → Because costs rose…", "We carried out an evaluation of… → We evaluated…", "In order to reduce losses… → To reduce losses…"],
          drills: [
            { q: "Version la plus concise :", options: ["due to the fact that", "because", "owing to the fact that"], a: "because" },
            { q: "« We carried out an analysis of the data » →", options: ["We analysed the data.", "We did an analysis on the data.", "Data analysis was carried out by us."], a: "We analysed the data." }
          ]
        }
      ],
      dialogue: {
        title: "Reviewing a proposal draft",
        context: "Deux collègues relisent le brouillon d'une proposition de projet.",
        lines: [
          { s: "Editor", en: "I've gone through your draft. The content is strong, but the executive summary is too long.", fr: "J'ai parcouru ton brouillon. Le contenu est solide, mais la synthèse est trop longue." },
          { s: "Writer", en: "How long should it be?", fr: "Quelle longueur devrait-elle avoir ?" },
          { s: "Editor", en: "One page at most. The donor should understand the problem, our solution and the budget in two minutes.", fr: "Une page au maximum. Le bailleur doit comprendre le problème, notre solution et le budget en deux minutes." },
          { s: "Writer", en: "Fair enough. What about the rest?", fr: "D'accord. Et le reste ?" },
          { s: "Editor", en: "Section three draws on very good data, but the rationale for choosing those regions isn't clear.", fr: "La section trois s'appuie sur de très bonnes données, mais la justification du choix de ces régions n'est pas claire." },
          { s: "Writer", en: "I'll add a paragraph outlining the selection criteria and move the detailed tables to the appendix.", fr: "J'ajouterai un paragraphe présentant les critères de sélection et je mettrai les tableaux détaillés en annexe." },
          { s: "Editor", en: "Perfect. And please proofread it once more before we send it.", fr: "Parfait. Et relis-le encore une fois avant qu'on l'envoie, s'il te plaît." }
        ]
      },
      reading: {
        title: "Executive summary (model)",
        text: "Executive summary\nPost-harvest losses in the Sikasso region are estimated at 35% for vegetables, representing an annual loss of around 2 million dollars for 8,000 smallholder farmers. This proposal outlines a two-year project to reduce these losses by 30% through three components: (1) the installation of six solar-powered cold rooms managed by farmer cooperatives; (2) training for 600 farmers in harvesting and storage techniques; and (3) a digital platform connecting cooperatives to urban buyers. The project draws on a successful pilot carried out in 2025, during which losses fell by 41% among participating farmers. The total budget is 850,000 dollars, of which 15% will be co-financed by the cooperatives. We therefore request funding of 722,500 dollars over 24 months.",
        questions: [
          { q: "What is the main problem?", options: ["Low prices", "Post-harvest losses", "Lack of land"], a: "Post-harvest losses" },
          { q: "How many components does the project have?", options: ["Two", "Three", "Six"], a: "Three" },
          { q: "What happened during the pilot?", options: ["Losses fell by 41%", "Losses fell by 30%", "The pilot failed"], a: "Losses fell by 41%" },
          { q: "What share of the budget do cooperatives pay?", options: ["15%", "30%", "41%"], a: "15%" }
        ]
      },
      sentences: [
        "This report outlines the results of a survey carried out in May.",
        "The executive summary should fit on one page.",
        "We therefore recommend that the pilot be extended.",
        "Detailed figures are given in the appendix.",
        "All stakeholders were consulted.",
        "The project addresses youth unemployment."
      ],
      writing: {
        prompt: "Rédigez une proposition ou une note de synthèse de 800 mots pour votre domaine, avec les sections : Executive summary, Background, Objectives, Proposed solution, Budget, Risks, Recommendations. Écrivez d'un seul jet, puis relisez en 3 passes.",
        minWords: 700, maxWords: 1100,
        mustUse: ["executive summary", "recommend", "stakeholders", "outline"]
      },
      speaking: {
        prompt: "Présentez oralement (5 minutes) l'executive summary de votre proposition comme si vous étiez devant un comité.",
        seconds: 300,
        hints: ["The problem we're addressing is …", "Our proposal has three components …", "We are requesting …"]
      }
    },
    {
      id: "3-5", num: 5, title: "Persuasion", weeks: "17 à 20",
      themes: "Convaincre à l'oral",
      grammarSummary: "Négociation, présentation de 10 à 15 minutes, gestion des questions difficiles, storytelling",
      vocab: [
        { en: "to make a case for", fr: "plaider en faveur de", ex: "Let me make a case for investing in training." },
        { en: "compelling", fr: "convaincant, irrésistible", ex: "The data provide compelling evidence." },
        { en: "leverage", fr: "levier, moyen de pression", ex: "We have little leverage in this negotiation." },
        { en: "bottom line", fr: "le résultat final, l'essentiel", ex: "The bottom line is that we need more funding." },
        { en: "to concede", fr: "concéder", ex: "I'll concede that the timeline is tight." },
        { en: "deal-breaker", fr: "condition rédhibitoire", ex: "Exclusivity is a deal-breaker for us." },
        { en: "win-win", fr: "gagnant-gagnant", ex: "We're looking for a win-win solution." },
        { en: "to bridge the gap", fr: "combler l'écart", ex: "Can we bridge the gap between our positions?" },
        { en: "to anticipate", fr: "anticiper", ex: "Anticipate the questions you might be asked." },
        { en: "That's a great question.", fr: "C'est une excellente question (gagner du temps).", ex: "That's a great question. Let me come back to it." },
        { en: "to hook the audience", fr: "captiver le public", ex: "Start with a story to hook the audience." },
        { en: "call to action", fr: "appel à l'action", ex: "End with a clear call to action." },
        { en: "walk-away point", fr: "seuil de rupture", ex: "Know your walk-away point before you negotiate." },
        { en: "to be prepared to", fr: "être disposé à", ex: "We'd be prepared to extend the contract." },
        { en: "provided that", fr: "à condition que", ex: "We'll lower the price provided that you order 500 units." },
        { en: "to tailor", fr: "adapter sur mesure", ex: "Tailor your pitch to your audience." }
      ],
      grammar: [
        {
          title: "Le langage de la négociation",
          rule: "Proposer sous condition : We'd be prepared to…, provided that / as long as / on condition that… Tester : What if we…? How would you feel about…? Refuser poliment : I'm afraid that's not something we can agree to. Concéder : I take your point, but… Conclure : So, just to recap what we've agreed…",
          examples: ["We'd be prepared to lower the price provided that you sign a two-year contract.", "What if we split the transport costs?", "I take your point, but our margins are already very low.", "So, just to recap: delivery in May, payment in two instalments."],
          drills: [
            { q: "We'll reduce the price ___ you order 500 units.", options: ["provided that", "despite", "whereas"], a: "provided that" },
            { q: "Tester une option :", options: ["What if we shared the costs?", "You must share the costs.", "Share the costs."], a: "What if we shared the costs?" },
            { q: "Concéder un point :", options: ["I take your point, but…", "You're wrong.", "Never."], a: "I take your point, but…" }
          ]
        },
        {
          title: "Structurer une présentation persuasive",
          rule: "Accroche (histoire, chiffre surprenant, question) → problème → solution → preuves → bénéfices pour CE public → objections anticipées → appel à l'action. Règle de trois : trois arguments, trois chiffres. Signposting : First of all… Moving on to… This brings me to… To wrap up…",
          examples: ["Imagine losing a third of your harvest every year.", "This brings me to my second point.", "Let me wrap up with one simple request."],
          drills: [
            { q: "Pour passer au point suivant :", options: ["This brings me to…", "In my house…", "By the way, nothing…"], a: "This brings me to…" },
            { q: "Une bonne conclusion contient…", options: ["un appel à l'action", "une nouvelle idée", "des excuses"], a: "un appel à l'action" }
          ]
        },
        {
          title: "Gérer les questions difficiles",
          rule: "Gagner du temps : That's a great question. / Let me think about that for a second. Reformuler : If I understand correctly, you're asking whether… Ne pas savoir : I don't have that figure with me, but I'll get back to you by Friday. Recadrer : That's slightly outside the scope of today's presentation, but…",
          examples: ["If I understand correctly, you're asking about long-term costs.", "I'll get back to you on that by Friday.", "That's a fair challenge. Here's how we'd address it."],
          drills: [
            { q: "Vous ne connaissez pas la réponse :", options: ["I don't know.", "I'll get back to you on that.", "Next question."], a: "I'll get back to you on that." },
            { q: "Reformuler la question :", options: ["If I understand correctly, you're asking…", "Your question is bad.", "What?"], a: "If I understand correctly, you're asking…" }
          ]
        }
      ],
      dialogue: {
        title: "Negotiating a partnership",
        context: "Négociation d'un accord de distribution entre une coopérative et un distributeur.",
        lines: [
          { s: "Distributor", en: "We're interested, but exclusivity across the whole region is a deal-breaker for us.", fr: "Nous sommes intéressés, mais l'exclusivité sur toute la région est rédhibitoire pour nous." },
          { s: "Cooperative", en: "I take your point. What if we limited exclusivity to the capital for the first year?", fr: "Je comprends. Et si nous limitions l'exclusivité à la capitale la première année ?" },
          { s: "Distributor", en: "That could work. But the price is still above what our customers are prepared to pay.", fr: "Ça pourrait marcher. Mais le prix reste au-dessus de ce que nos clients sont prêts à payer." },
          { s: "Cooperative", en: "We'd be prepared to lower it by five percent, provided that you commit to a minimum volume of ten tonnes a month.", fr: "Nous serions disposés à le baisser de cinq pour cent, à condition que vous vous engagiez sur un volume minimum de dix tonnes par mois." },
          { s: "Distributor", en: "Eight tonnes would be more realistic to start with.", fr: "Huit tonnes serait plus réaliste pour commencer." },
          { s: "Cooperative", en: "Let's bridge the gap: eight tonnes for the first quarter, rising to ten after that.", fr: "Trouvons un terrain d'entente : huit tonnes le premier trimestre, puis dix ensuite." },
          { s: "Distributor", en: "That sounds like a win-win. So, just to recap: five percent off, exclusivity in the capital, eight then ten tonnes.", fr: "Cela ressemble à du gagnant-gagnant. Donc, pour récapituler : cinq pour cent de remise, exclusivité dans la capitale, huit puis dix tonnes." }
        ]
      },
      reading: {
        title: "Pitch opening (model)",
        text: "Imagine you're a mango farmer. Every year, you watch a third of your harvest rot under the trees, not because nobody wants it, but because you can't get it to the buyers in time. That was Aïcha's reality until 2024. Today, her cooperative sells dried mangoes to three supermarket chains, and her income has doubled. What changed? Not the trees, not the farmers: a solar dryer and a contract. This afternoon, I'd like to make the case for scaling this model to 5,000 farmers. I'll show you three things: the evidence that it works, what it costs, and why now is the right moment. And at the end, I'll ask you for one specific decision.",
        questions: [
          { q: "What technique does the speaker use to open?", options: ["A joke", "A story", "A definition"], a: "A story" },
          { q: "Why did the mangoes rot?", options: ["Nobody wanted them", "They couldn't reach buyers in time", "Disease"], a: "They couldn't reach buyers in time" },
          { q: "How many things will the speaker show?", options: ["Two", "Three", "Five"], a: "Three" },
          { q: "What will the speaker ask for at the end?", options: ["Questions", "A specific decision", "A break"], a: "A specific decision" }
        ]
      },
      sentences: [
        "Let me make a case for investing in training.",
        "We'd be prepared to lower the price provided that you sign today.",
        "I take your point, but our margins are very low.",
        "That's a great question. Let me come back to it.",
        "The bottom line is that we need more funding.",
        "So, just to recap what we've agreed."
      ],
      writing: {
        prompt: "Rédigez le script (500 mots) d'un pitch de 5 minutes pour un projet de votre domaine : accroche narrative, problème, solution, preuves, réponses à 2 objections, appel à l'action.",
        minWords: 400, maxWords: 700,
        mustUse: ["imagine", "evidence", "provided that"]
      },
      speaking: {
        prompt: "Présentez votre pitch (10 minutes si possible) et répondez à 3 objections que vous aurez préparées.",
        seconds: 600,
        hints: ["Imagine …", "This brings me to …", "That's a great question …", "So my request today is …"]
      }
    },
    {
      id: "3-6", num: 6, title: "Aisance", weeks: "21 à 24",
      themes: "Parler sans filtre mental",
      grammarSummary: "Expressions idiomatiques, humour mesuré, débat improvisé, simulation complète (entretien, comité, négociation)",
      vocab: [
        { en: "to hit the ground running", fr: "être opérationnel immédiatement", ex: "The new manager hit the ground running." },
        { en: "to think outside the box", fr: "sortir des sentiers battus", ex: "We need to think outside the box." },
        { en: "the ball is in your court", fr: "la balle est dans votre camp", ex: "We've made our offer; the ball is in your court." },
        { en: "to cut corners", fr: "bâcler, rogner sur la qualité", ex: "We can't afford to cut corners on safety." },
        { en: "a blessing in disguise", fr: "un mal pour un bien", ex: "Losing that contract was a blessing in disguise." },
        { en: "to go the extra mile", fr: "faire un effort supplémentaire", ex: "Our team always goes the extra mile." },
        { en: "back to square one", fr: "retour à la case départ", ex: "The deal fell through, so we're back to square one." },
        { en: "to get the ball rolling", fr: "lancer les choses", ex: "Let's get the ball rolling with a pilot." },
        { en: "on the same page", fr: "sur la même longueur d'onde", ex: "Let's make sure we're all on the same page." },
        { en: "to bite off more than you can chew", fr: "avoir les yeux plus gros que le ventre", ex: "Don't bite off more than you can chew." },
        { en: "a ballpark figure", fr: "un chiffre approximatif", ex: "Can you give me a ballpark figure?" },
        { en: "to play devil's advocate", fr: "se faire l'avocat du diable", ex: "Let me play devil's advocate for a moment." },
        { en: "it's not rocket science", fr: "ce n'est pas sorcier", ex: "Don't worry, it's not rocket science." },
        { en: "to touch on", fr: "aborder brièvement", ex: "I'd like to touch on the budget briefly." },
        { en: "the elephant in the room", fr: "le sujet que tout le monde évite", ex: "Let's address the elephant in the room: the cost." },
        { en: "to call it a day", fr: "s'arrêter là (pour aujourd'hui)", ex: "It's late, let's call it a day." }
      ],
      grammar: [
        {
          title: "Utiliser les idiomes à bon escient",
          rule: "Un idiome bien placé montre l'aisance ; trop d'idiomes sonne artificiel. Règles : 1) seulement ceux que vous avez entendus plusieurs fois en contexte ; 2) jamais à l'écrit formel ; 3) un ou deux par intervention ; 4) attention aux idiomes très britanniques ou américains selon l'interlocuteur.",
          examples: ["Let's address the elephant in the room.", "We're back to square one.", "Can you give me a ballpark figure?"],
          drills: [
            { q: "« Let's get the ball rolling » signifie…", options: ["Let's start", "Let's play football", "Let's stop"], a: "Let's start" },
            { q: "« A blessing in disguise » =", options: ["un mal pour un bien", "un cadeau caché", "une mauvaise surprise"], a: "un mal pour un bien" },
            { q: "« The ball is in your court » =", options: ["C'est à vous de décider", "Vous avez perdu", "Jouons ensemble"], a: "C'est à vous de décider" },
            { q: "« A ballpark figure » =", options: ["un chiffre exact", "un chiffre approximatif", "un score sportif"], a: "un chiffre approximatif" }
          ]
        },
        {
          title: "Improviser : gagner du temps et rebondir",
          rule: "Fillers naturels : Well…, Let me see…, The way I see it…, That's an interesting point… Relancer : Building on what you said… Contredire avec humour mesuré : I'll play devil's advocate here… Résumer pour conclure : So, all in all…",
          examples: ["Well, the way I see it, there are two options.", "Building on what Sarah said, …", "I'll play devil's advocate here: what if it fails?"],
          drills: [
            { q: "Pour enchaîner sur l'idée de quelqu'un :", options: ["Building on what you said…", "Stop talking.", "In the box…"], a: "Building on what you said…" },
            { q: "Pour présenter un contre-argument volontairement :", options: ["Let me play devil's advocate.", "Let me play cards.", "Let me be on the same page."], a: "Let me play devil's advocate." }
          ]
        }
      ],
      dialogue: {
        title: "Selection committee simulation",
        context: "Simulation d'un comité de sélection : questions imprévues.",
        lines: [
          { s: "Chair", en: "Thank you for the presentation. Let me play devil's advocate: aren't you biting off more than you can chew with five regions?", fr: "Merci pour la présentation. Je me fais l'avocat du diable : ne voyez-vous pas trop grand avec cinq régions ?" },
          { s: "Candidate", en: "That's a fair challenge. The way I see it, we start with two regions, hit the ground running, and scale up only if the targets are met.", fr: "C'est une objection légitime. De mon point de vue, nous commençons par deux régions, nous sommes opérationnels tout de suite, et nous n'élargissons que si les objectifs sont atteints." },
          { s: "Member", en: "Can you give us a ballpark figure for the cost per beneficiary?", fr: "Pouvez-vous nous donner un chiffre approximatif du coût par bénéficiaire ?" },
          { s: "Candidate", en: "Roughly a hundred and twenty dollars, which is about a third lower than comparable programmes.", fr: "Environ cent vingt dollars, soit à peu près un tiers de moins que des programmes comparables." },
          { s: "Chair", en: "Let's address the elephant in the room: your team has never managed a grant this size.", fr: "Abordons le sujet qui fâche : votre équipe n'a jamais géré une subvention de cette taille." },
          { s: "Candidate", en: "True. That's precisely why we've partnered with an experienced financial manager. We won't cut corners on accountability.", fr: "C'est vrai. C'est précisément pour cela que nous nous sommes associés à un gestionnaire financier expérimenté. Nous ne rognerons pas sur la redevabilité." }
        ]
      },
      reading: {
        title: "Opinion column",
        text: "When our biggest client walked away last year, it felt like the end of the world. We were back to square one, with a team of twelve and no contract. In hindsight, it was a blessing in disguise. Forced to think outside the box, we stopped chasing one large buyer and started selling directly to forty small shops. It wasn't rocket science, but it took a team willing to go the extra mile: early mornings, new routes, a lot of phone calls. A year later, no single customer accounts for more than ten percent of our sales, and we sleep much better. The lesson? Don't put all your eggs in one basket — and when the worst happens, get the ball rolling again quickly.",
        questions: [
          { q: "What happened last year?", options: ["They lost their biggest client", "They hired twelve people", "They opened forty shops"], a: "They lost their biggest client" },
          { q: "What was their new strategy?", options: ["Find another big buyer", "Sell directly to many small shops", "Reduce the team"], a: "Sell directly to many small shops" },
          { q: "“Don't put all your eggs in one basket” means…", options: ["diversify", "save money", "work harder"], a: "diversify" },
          { q: "“In hindsight” means…", options: ["with the benefit of looking back", "in the future", "secretly"], a: "with the benefit of looking back" }
        ]
      },
      sentences: [
        "Let's address the elephant in the room.",
        "We've made our offer; the ball is in your court.",
        "Can you give me a ballpark figure?",
        "Let me play devil's advocate for a moment.",
        "Our team always goes the extra mile.",
        "Let's make sure we're all on the same page."
      ],
      writing: {
        prompt: "Rédigez une tribune (400 à 600 mots) sur une leçon apprise dans votre vie professionnelle, avec 3 ou 4 idiomes bien placés et une conclusion forte.",
        minWords: 400, maxWords: 650,
        mustUse: ["blessing in disguise", "lesson"]
      },
      speaking: {
        prompt: "Débat improvisé (5 minutes) : tirez un sujet au hasard dans votre domaine et défendez une position, puis l'opposée.",
        seconds: 300,
        hints: ["Well, the way I see it …", "Let me play devil's advocate …", "So, all in all …"]
      }
    }
  ]
};
