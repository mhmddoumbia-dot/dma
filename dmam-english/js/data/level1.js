/* DMAM English — Niveau 1 : Débutant (A1 → A2), 4 blocs de 4 semaines */
window.DMAM = window.DMAM || {};
DMAM.LEVEL1 = {
  id: 1,
  name: "Débutant",
  cefr: "A1 → A2",
  weeks: 16,
  hours: "≈ 96 h",
  domainDays: 2,
  newCardsPerDay: 10,
  outcome: "Se présenter, présenter son activité, se débrouiller dans les situations simples.",
  goal: "Installer les bases : sons, 1 000 mots utiles, les temps simples et l'habitude de pratiquer chaque jour.",
  routine: [
    ["Écouter ou lire", "Dialogues lents, histoires graduées A1 puis A2. Réécoutez chaque audio 3 fois : sans texte, avec texte, sans texte."],
    ["Mots et structures", "8 à 10 nouveaux mots par jour en cartes mémoire, toujours dans une phrase complète. Une règle de grammaire par jour, avec 5 phrases à vous."],
    ["Parler ou écrire", "Lire un dialogue à voix haute en imitant le rythme (shadowing), puis le rejouer en changeant les informations. Le samedi, enregistrez-vous 1 minute."],
    ["Prononciation", "5 minutes par jour sur un son difficile pour un francophone (th, h aspiré, voyelles courtes et longues, accent de mot)."],
    ["Domaine (2 jours sur 6)", "10 mots et 5 phrases modèles de votre secteur par semaine, tirés du kit domaine."]
  ],
  exitTasks: [
    "Je me présente et je présente mon activité pendant 2 minutes, sans notes.",
    "Je réponds à 10 questions simples posées à l'oral (travail, famille, habitudes, projets).",
    "J'écris un e-mail de 60 à 80 mots pour fixer un rendez-vous ou demander une information.",
    "Je comprends un message vocal ou une annonce simple de 30 secondes, avec 2 écoutes.",
    "Je reconnais les mots du niveau en cartes mémoire avec 85 % de bonnes réponses (quiz automatique)."
  ],
  failRule: "Si vous échouez à deux tâches ou plus, refaites le bloc 4 puis repassez le test dans 2 semaines.",
  blocks: [
    {
      id: "1-1", num: 1, title: "Premiers pas", weeks: "1 à 4", vocabTarget: 300,
      themes: "Alphabet et sons, se présenter, nombres, heure, dates, épeler son nom",
      grammarSummary: "to be, pronoms, articles, pluriels, this/that",
      vocab: [
        { en: "hello", fr: "bonjour", img: "👋", ex: "Hello, my name is Awa." },
        { en: "goodbye", fr: "au revoir", img: "🙋", ex: "Goodbye, see you tomorrow." },
        { en: "name", fr: "nom", img: "🪪", ex: "What is your name?" },
        { en: "please", fr: "s'il vous plaît", img: "🙏", ex: "A coffee, please." },
        { en: "thank you", fr: "merci", img: "🤝", ex: "Thank you very much." },
        { en: "man", fr: "homme", img: "👨", ex: "This man is my colleague." },
        { en: "woman", fr: "femme", img: "👩", ex: "That woman is a doctor." },
        { en: "teacher", fr: "enseignant", img: "🧑‍🏫", ex: "She is a teacher." },
        { en: "phone", fr: "téléphone", img: "📱", ex: "This is my phone." },
        { en: "book", fr: "livre", img: "📖", ex: "That book is new." },
        { en: "water", fr: "eau", img: "💧", ex: "Water, please." },
        { en: "house", fr: "maison", img: "🏠", ex: "My house is big." },
        { en: "car", fr: "voiture", img: "🚗", ex: "Is this your car?" },
        { en: "clock", fr: "horloge", img: "🕙", ex: "It is ten o'clock." },
        { en: "calendar", fr: "calendrier", img: "📅", ex: "Today is Monday." },
        { en: "morning", fr: "matin", img: "🌅", ex: "Good morning, everyone." },
        { en: "night", fr: "nuit", img: "🌙", ex: "Good night." },
        { en: "friend", fr: "ami", img: "🧑‍🤝‍🧑", ex: "He is my friend." },
        { en: "country", fr: "pays", img: "🗺️", ex: "Mali is a big country." },
        { en: "city", fr: "ville", img: "🏙️", ex: "I live in a big city." },
        { en: "office", fr: "bureau", img: "🏢", ex: "The office is open." },
        { en: "money", fr: "argent", img: "💵", ex: "I need money." },
        { en: "seven", fr: "sept", img: "7️⃣", ex: "I have seven brothers." },
        { en: "twelve", fr: "douze", img: "🕛", ex: "It is twelve o'clock." }
      ],
      grammar: [
        {
          title: "Le verbe to be (être)",
          rule: "I am · you are · he / she / it is · we are · they are. À l'oral on contracte : I'm, you're, he's, she's, it's, we're, they're. Négation : I'm not, he isn't, they aren't. Question : on inverse → Are you a teacher? Is she from Mali?",
          examples: ["I am Moussa. I'm from Bamako.", "She is a nurse.", "We are not tired.", "Are they at the office?"],
          drills: [
            { q: "She ___ a teacher.", options: ["am", "is", "are"], a: "is" },
            { q: "I ___ from Senegal.", options: ["am", "is", "are"], a: "am" },
            { q: "They ___ my colleagues.", options: ["is", "am", "are"], a: "are" },
            { q: "___ you a student?", options: ["Is", "Are", "Am"], a: "Are" },
            { q: "It ___ ten o'clock.", options: ["are", "is", "am"], a: "is" }
          ]
        },
        {
          title: "Articles a / an / the et pluriels",
          rule: "a devant un son consonne (a book, a university), an devant un son voyelle (an office, an hour). the = le/la/les, pour une chose précise. Pluriel : on ajoute -s (books), -es après s, x, ch, sh (boxes). Irréguliers : man → men, woman → women, child → children, person → people.",
          examples: ["I have a car and an office.", "The office is on the left.", "Two women and three men.", "The children are at school."],
          drills: [
            { q: "I am ___ engineer.", options: ["a", "an", "the"], a: "an" },
            { q: "She has ___ phone.", options: ["a", "an"], a: "a" },
            { q: "Three ___ are here. (woman)", options: ["womans", "women", "womens"], a: "women" },
            { q: "Two ___, please. (box)", options: ["boxs", "boxes", "boxies"], a: "boxes" },
            { q: "It takes ___ hour.", options: ["a", "an"], a: "an" }
          ]
        },
        {
          title: "this / that / these / those",
          rule: "this (ceci, proche) → these au pluriel. that (cela, éloigné) → those au pluriel. This is my phone. Those are my books.",
          examples: ["This is my friend Awa.", "That is my office.", "These books are new.", "Those cars are expensive."],
          drills: [
            { q: "___ is my phone. (dans ma main)", options: ["This", "These", "Those"], a: "This" },
            { q: "___ are my colleagues. (là-bas)", options: ["That", "Those", "This"], a: "Those" },
            { q: "___ books are new. (ici)", options: ["This", "These", "That"], a: "These" }
          ]
        }
      ],
      dialogue: {
        title: "Nice to meet you",
        context: "Moussa rencontre Sarah lors d'un atelier.",
        lines: [
          { s: "Sarah", en: "Hello! My name is Sarah. What's your name?", fr: "Bonjour ! Je m'appelle Sarah. Comment vous appelez-vous ?" },
          { s: "Moussa", en: "Hi, I'm Moussa. Nice to meet you.", fr: "Salut, je suis Moussa. Enchanté." },
          { s: "Sarah", en: "Nice to meet you too. Where are you from?", fr: "Enchantée aussi. D'où venez-vous ?" },
          { s: "Moussa", en: "I'm from Bamako, in Mali. And you?", fr: "Je viens de Bamako, au Mali. Et vous ?" },
          { s: "Sarah", en: "I'm from London. What do you do?", fr: "Je viens de Londres. Que faites-vous ?" },
          { s: "Moussa", en: "I'm an accountant. I work in an office.", fr: "Je suis comptable. Je travaille dans un bureau." },
          { s: "Sarah", en: "How do you spell your name?", fr: "Comment épelez-vous votre nom ?" },
          { s: "Moussa", en: "M, O, U, double S, A.", fr: "M, O, U, deux S, A." }
        ]
      },
      reading: {
        title: "This is Awa",
        text: "This is Awa. She is twenty-eight years old. She is from Dakar, in Senegal. Awa is a teacher. Her school is in the city centre. She has a phone, a car and a lot of books. Her friend Fatou is a nurse. They are very happy.",
        questions: [
          { q: "Where is Awa from?", options: ["Bamako", "Dakar", "London"], a: "Dakar" },
          { q: "What is Awa's job?", options: ["A nurse", "A teacher", "An accountant"], a: "A teacher" },
          { q: "How old is Awa?", options: ["18", "28", "38"], a: "28" },
          { q: "Who is Fatou?", options: ["Awa's sister", "Awa's friend", "Awa's teacher"], a: "Awa's friend" }
        ]
      },
      sentences: [
        "My name is Moussa.",
        "I am from Mali.",
        "She is a teacher.",
        "This is my phone.",
        "How do you spell your name?",
        "It is ten o'clock.",
        "Nice to meet you.",
        "We are colleagues."
      ],
      writing: {
        prompt: "Écrivez 5 à 6 phrases pour vous présenter : nom, âge, ville, pays, métier, lieu de travail.",
        minWords: 30, maxWords: 70,
        mustUse: ["name", "from", "am"]
      },
      speaking: {
        prompt: "Présentez-vous pendant 1 minute : nom (épelé), ville, pays, métier.",
        seconds: 60,
        hints: ["My name is … It's spelled …", "I'm from … I live in …", "I'm a / an … I work in / at …"]
      }
    },
    {
      id: "1-2", num: 2, title: "Vie quotidienne", weeks: "5 à 8", vocabTarget: 550,
      themes: "Famille, travail, routine, repas, lieux de la ville",
      grammarSummary: "Présent simple, there is/are, questions, a/an/some/any",
      vocab: [
        { en: "family", fr: "famille", img: "👨‍👩‍👧‍👦", ex: "I have a big family." },
        { en: "mother", fr: "mère", img: "👩‍👧", ex: "My mother lives in Ségou." },
        { en: "father", fr: "père", img: "👨‍👦", ex: "My father is a farmer." },
        { en: "child", fr: "enfant", img: "🧒", ex: "They have one child." },
        { en: "to wake up", fr: "se réveiller", img: "⏰", ex: "I wake up at six." },
        { en: "breakfast", fr: "petit-déjeuner", img: "🍳", ex: "I have breakfast at seven." },
        { en: "lunch", fr: "déjeuner", img: "🍲", ex: "We have lunch at one o'clock." },
        { en: "dinner", fr: "dîner", img: "🍽️", ex: "Dinner is ready." },
        { en: "bread", fr: "pain", img: "🍞", ex: "There is some bread on the table." },
        { en: "rice", fr: "riz", img: "🍚", ex: "We eat rice every day." },
        { en: "coffee", fr: "café", img: "☕", ex: "Do you drink coffee?" },
        { en: "market", fr: "marché", img: "🧺", ex: "She goes to the market on Saturday." },
        { en: "bank", fr: "banque", img: "🏦", ex: "The bank opens at eight." },
        { en: "hospital", fr: "hôpital", img: "🏥", ex: "There is a hospital near my house." },
        { en: "school", fr: "école", img: "🏫", ex: "The children go to school by bus." },
        { en: "bus", fr: "bus", img: "🚌", ex: "I take the bus to work." },
        { en: "shop", fr: "magasin", img: "🏪", ex: "The shop is closed on Sunday." },
        { en: "to work", fr: "travailler", img: "💼", ex: "He works in a bank." },
        { en: "to cook", fr: "cuisiner", img: "👩‍🍳", ex: "My husband cooks on Sunday." },
        { en: "to read", fr: "lire", img: "📚", ex: "I read the news every morning." },
        { en: "week", fr: "semaine", img: "🗓️", ex: "I work five days a week." },
        { en: "evening", fr: "soir", img: "🌆", ex: "In the evening, I watch TV." },
        { en: "computer", fr: "ordinateur", img: "💻", ex: "I use a computer at work." },
        { en: "meeting", fr: "réunion", img: "👥", ex: "We have a meeting on Monday." }
      ],
      grammar: [
        {
          title: "Le présent simple (habitudes)",
          rule: "Pour les habitudes et les vérités : I / you / we / they work. Avec he / she / it, on ajoute -s : she works, he goes, it finishes. Négation : I don't work, she doesn't work. Question : Do you work? Does she work? (pas de -s après does).",
          examples: ["I wake up at six every day.", "She works in a hospital.", "He doesn't drink coffee.", "Do you go to the market on Saturday?"],
          drills: [
            { q: "She ___ in a bank.", options: ["work", "works", "working"], a: "works" },
            { q: "I ___ coffee in the morning.", options: ["drink", "drinks", "drinking"], a: "drink" },
            { q: "He ___ like rice.", options: ["don't", "doesn't", "isn't"], a: "doesn't" },
            { q: "___ you work on Saturday?", options: ["Do", "Does", "Are"], a: "Do" },
            { q: "Does she ___ to school by bus?", options: ["goes", "go", "going"], a: "go" }
          ]
        },
        {
          title: "There is / There are",
          rule: "Il y a : there is + singulier, there are + pluriel. Question : Is there…? Are there…? Négation : there isn't / there aren't.",
          examples: ["There is a bank near my office.", "There are three schools in my area.", "Is there a hospital here?", "There aren't any shops on this street."],
          drills: [
            { q: "___ a market in the city centre.", options: ["There is", "There are"], a: "There is" },
            { q: "___ many people at the meeting.", options: ["There is", "There are"], a: "There are" },
            { q: "___ a bank near here?", options: ["Is there", "Are there", "There is"], a: "Is there" }
          ]
        },
        {
          title: "some / any",
          rule: "some dans les phrases affirmatives (et les offres : Would you like some tea?). any dans les questions et les négations. There is some bread. Is there any rice? There isn't any coffee.",
          examples: ["I need some water.", "Do you have any questions?", "We don't have any money.", "Would you like some coffee?"],
          drills: [
            { q: "Do you have ___ children?", options: ["some", "any"], a: "any" },
            { q: "There is ___ rice in the kitchen.", options: ["some", "any"], a: "some" },
            { q: "We don't have ___ bread.", options: ["some", "any"], a: "any" }
          ]
        }
      ],
      dialogue: {
        title: "A typical day",
        context: "Awa parle de sa journée avec un collègue étranger.",
        lines: [
          { s: "John", en: "What time do you start work, Awa?", fr: "À quelle heure commencez-vous le travail, Awa ?" },
          { s: "Awa", en: "I start at eight. I wake up at six and I have breakfast with my children.", fr: "Je commence à huit heures. Je me lève à six heures et je prends le petit-déjeuner avec mes enfants." },
          { s: "John", en: "How do you go to the office?", fr: "Comment allez-vous au bureau ?" },
          { s: "Awa", en: "I take the bus. It takes thirty minutes.", fr: "Je prends le bus. Ça prend trente minutes." },
          { s: "John", en: "Do you have lunch at the office?", fr: "Vous déjeunez au bureau ?" },
          { s: "Awa", en: "Yes, there is a small restaurant near my office. And you?", fr: "Oui, il y a un petit restaurant près de mon bureau. Et vous ?" },
          { s: "John", en: "I usually cook at home. I don't like restaurants.", fr: "D'habitude je cuisine à la maison. Je n'aime pas les restaurants." }
        ]
      },
      reading: {
        title: "Ibrahim's week",
        text: "Ibrahim is a driver. He works for a small company in Abidjan. He wakes up at five thirty every morning. He drinks a cup of tea and eats some bread. He starts work at seven. In the afternoon, he goes to the bank and to the market for his boss. He finishes work at six. In the evening, he plays football with his friends. On Sunday, he doesn't work. He visits his family.",
        questions: [
          { q: "What is Ibrahim's job?", options: ["A teacher", "A driver", "A farmer"], a: "A driver" },
          { q: "What does he drink in the morning?", options: ["Coffee", "Water", "Tea"], a: "Tea" },
          { q: "When does he finish work?", options: ["At five", "At six", "At seven"], a: "At six" },
          { q: "What does he do on Sunday?", options: ["He works", "He visits his family", "He goes to the bank"], a: "He visits his family" }
        ]
      },
      sentences: [
        "I wake up at six every day.",
        "She works in a hospital.",
        "There is a bank near my office.",
        "Do you have any children?",
        "He doesn't drink coffee.",
        "We have a meeting on Monday.",
        "I take the bus to work.",
        "My mother lives in the city."
      ],
      writing: {
        prompt: "Décrivez votre journée type (lever, transport, travail, repas, soirée) en 6 à 8 phrases au présent simple.",
        minWords: 50, maxWords: 100,
        mustUse: ["every", "work", "at"]
      },
      speaking: {
        prompt: "Racontez votre journée type pendant 1 minute.",
        seconds: 60,
        hints: ["I wake up at …", "I go to work by …", "In the evening, I …"]
      }
    },
    {
      id: "1-3", num: 3, title: "Se débrouiller", weeks: "9 à 12", vocabTarget: 800,
      themes: "Achats, directions, rendez-vous, téléphone, raconter hier",
      grammarSummary: "Passé simple, présent continu, can/can't, prépositions",
      vocab: [
        { en: "price", fr: "prix", img: "🏷️", ex: "What is the price of this bag?" },
        { en: "cheap", fr: "bon marché", img: "🪙", ex: "This phone is cheap." },
        { en: "expensive", fr: "cher", img: "💎", ex: "The hotel is expensive." },
        { en: "to buy", fr: "acheter", img: "🛒", ex: "I want to buy a ticket." },
        { en: "to pay", fr: "payer", img: "💳", ex: "Can I pay by card?" },
        { en: "receipt", fr: "reçu", img: "🧾", ex: "Can I have a receipt, please?" },
        { en: "left", fr: "gauche", img: "⬅️", ex: "Turn left at the bank." },
        { en: "right", fr: "droite", img: "➡️", ex: "The station is on the right." },
        { en: "straight on", fr: "tout droit", img: "⬆️", ex: "Go straight on for two hundred metres." },
        { en: "street", fr: "rue", img: "🛣️", ex: "The office is in Lagos Street." },
        { en: "station", fr: "gare", img: "🚉", ex: "Where is the bus station?" },
        { en: "airport", fr: "aéroport", img: "✈️", ex: "I am going to the airport." },
        { en: "hotel", fr: "hôtel", img: "🏨", ex: "I booked a room at the hotel." },
        { en: "appointment", fr: "rendez-vous", img: "📌", ex: "I have an appointment at ten." },
        { en: "to call", fr: "appeler", img: "📞", ex: "I'll call you tomorrow." },
        { en: "message", fr: "message", img: "💬", ex: "Can I leave a message?" },
        { en: "yesterday", fr: "hier", img: "⏪", ex: "Yesterday I visited a client." },
        { en: "last week", fr: "la semaine dernière", img: "🔙", ex: "Last week we had a meeting." },
        { en: "to arrive", fr: "arriver", img: "🛬", ex: "The plane arrived at nine." },
        { en: "to leave", fr: "partir", img: "🚪", ex: "She left the office at five." },
        { en: "doctor", fr: "médecin", img: "🩺", ex: "I need to see a doctor." },
        { en: "pharmacy", fr: "pharmacie", img: "💊", ex: "Is there a pharmacy near here?" },
        { en: "ticket", fr: "billet", img: "🎫", ex: "One ticket to Kumasi, please." },
        { en: "next to", fr: "à côté de", img: "↔️", ex: "The bank is next to the hotel." }
      ],
      grammar: [
        {
          title: "Le passé simple (prétérit)",
          rule: "Action terminée à un moment passé (yesterday, last week, in 2020). Verbes réguliers : + ed (worked, visited, called). Irréguliers à apprendre : go → went, have → had, see → saw, buy → bought, make → made, take → took. Négation et question avec did + base verbale : I didn't go. Did you call him?",
          examples: ["Yesterday I visited a client.", "We went to the market last Saturday.", "She didn't call me.", "Did you pay the bill?"],
          drills: [
            { q: "Yesterday I ___ to the bank.", options: ["go", "went", "goed"], a: "went" },
            { q: "She ___ a new phone last week.", options: ["buyed", "bought", "buys"], a: "bought" },
            { q: "Did you ___ the client?", options: ["called", "call", "calling"], a: "call" },
            { q: "We ___ go to work on Sunday.", options: ["didn't", "don't went", "not"], a: "didn't" },
            { q: "They ___ a meeting yesterday.", options: ["have", "had", "haved"], a: "had" }
          ]
        },
        {
          title: "Le présent continu (en ce moment)",
          rule: "Action en cours maintenant : am / is / are + verbe-ing. I'm working. She's calling a client. Question : Are you waiting? Ne pas confondre avec le présent simple (habitude).",
          examples: ["I'm looking for the station.", "She is talking on the phone.", "What are you doing?", "We aren't working today."],
          drills: [
            { q: "Sorry, I ___ on the phone right now.", options: ["talk", "am talking", "talked"], a: "am talking" },
            { q: "Look! It ___.", options: ["rains", "is raining", "rain"], a: "is raining" },
            { q: "What ___ you doing?", options: ["do", "are", "is"], a: "are" }
          ]
        },
        {
          title: "can / can't et prépositions de lieu",
          rule: "can + base verbale (jamais « can to ») : I can help you. Can I pay by card? I can't come. Prépositions : in (dans), on (sur), at (à, un point), next to (à côté de), between (entre), opposite (en face de), near (près de).",
          examples: ["Can you help me?", "I can't find the hotel.", "The pharmacy is next to the bank.", "The station is opposite the market."],
          drills: [
            { q: "___ I pay by card?", options: ["Can", "Do", "Am"], a: "Can" },
            { q: "I can ___ English a little.", options: ["to speak", "speak", "speaking"], a: "speak" },
            { q: "The hotel is ___ the bank and the school.", options: ["between", "next", "on"], a: "between" },
            { q: "I'm ___ the airport now.", options: ["at", "on", "of"], a: "at" }
          ]
        }
      ],
      dialogue: {
        title: "Asking for directions",
        context: "Fatou cherche la gare routière dans une ville qu'elle ne connaît pas.",
        lines: [
          { s: "Fatou", en: "Excuse me, can you help me? I'm looking for the bus station.", fr: "Excusez-moi, pouvez-vous m'aider ? Je cherche la gare routière." },
          { s: "Man", en: "Sure. Go straight on and turn left at the bank.", fr: "Bien sûr. Allez tout droit et tournez à gauche à la banque." },
          { s: "Fatou", en: "Is it far from here?", fr: "C'est loin d'ici ?" },
          { s: "Man", en: "No, it's about five minutes on foot. It's next to a big pharmacy.", fr: "Non, c'est à environ cinq minutes à pied. C'est à côté d'une grande pharmacie." },
          { s: "Fatou", en: "Can I buy a ticket there?", fr: "Je peux acheter un billet là-bas ?" },
          { s: "Man", en: "Yes, you can pay in cash or by phone.", fr: "Oui, vous pouvez payer en espèces ou par téléphone." },
          { s: "Fatou", en: "Thank you very much!", fr: "Merci beaucoup !" },
          { s: "Man", en: "You're welcome. Have a good trip.", fr: "Je vous en prie. Bon voyage." }
        ]
      },
      reading: {
        title: "A busy Monday",
        text: "Last Monday was a busy day for Moussa. He left home at seven and took a taxi to the airport. His flight to Accra was late, so he called his client and changed the appointment. He arrived at the hotel at two o'clock. In the afternoon, he visited the client's office. They talked about prices for two hours. In the evening, Moussa was tired, but he was happy: the client bought fifty computers.",
        questions: [
          { q: "How did Moussa go to the airport?", options: ["By bus", "By taxi", "On foot"], a: "By taxi" },
          { q: "Why did he call his client?", options: ["The flight was late", "He was sick", "He lost his ticket"], a: "The flight was late" },
          { q: "What did they talk about?", options: ["The hotel", "Prices", "Football"], a: "Prices" },
          { q: "What did the client buy?", options: ["Fifty phones", "Fifty computers", "A car"], a: "Fifty computers" }
        ]
      },
      sentences: [
        "Excuse me, where is the station?",
        "Turn left at the bank.",
        "Can I pay by card?",
        "I have an appointment at ten.",
        "Yesterday I visited a client.",
        "I'm looking for a pharmacy.",
        "Can I leave a message?",
        "How much is this ticket?"
      ],
      writing: {
        prompt: "Racontez ce que vous avez fait hier (au moins 6 actions) au passé simple.",
        minWords: 50, maxWords: 100,
        mustUse: ["yesterday", "went"]
      },
      speaking: {
        prompt: "Expliquez à un visiteur comment aller de votre bureau au marché le plus proche (1 minute).",
        seconds: 60,
        hints: ["Go out of the building and turn …", "Go straight on for …", "It's next to / opposite …"]
      }
    },
    {
      id: "1-4", num: 4, title: "S'exprimer", weeks: "13 à 16", vocabTarget: 1000,
      themes: "Projets, comparer, e-mails courts, présenter son activité",
      grammarSummary: "going to, comparatifs, adverbes de fréquence, révision",
      vocab: [
        { en: "plan", fr: "projet, plan", img: "🗺️", ex: "What are your plans for next year?" },
        { en: "project", fr: "projet", img: "📁", ex: "We are starting a new project." },
        { en: "company", fr: "entreprise", img: "🏭", ex: "My company has twenty employees." },
        { en: "customer", fr: "client", img: "🧑‍💼", ex: "Our customers are happy." },
        { en: "product", fr: "produit", img: "📦", ex: "This product is very popular." },
        { en: "service", fr: "service", img: "🛎️", ex: "We offer a delivery service." },
        { en: "email", fr: "e-mail", img: "📧", ex: "I'm going to send you an email." },
        { en: "to send", fr: "envoyer", img: "📤", ex: "Please send me the document." },
        { en: "to answer", fr: "répondre", img: "↩️", ex: "Thank you for answering so quickly." },
        { en: "always", fr: "toujours", img: "🔁", ex: "I always check my emails in the morning." },
        { en: "usually", fr: "d'habitude", img: "📆", ex: "We usually meet on Mondays." },
        { en: "sometimes", fr: "parfois", img: "🔀", ex: "I sometimes work on Saturday." },
        { en: "never", fr: "jamais", img: "🚫", ex: "She never arrives late." },
        { en: "bigger", fr: "plus grand", img: "📈", ex: "Our new office is bigger." },
        { en: "better", fr: "meilleur", img: "👍", ex: "This solution is better." },
        { en: "faster", fr: "plus rapide", img: "⚡", ex: "The train is faster than the bus." },
        { en: "to start", fr: "commencer", img: "▶️", ex: "We're going to start in May." },
        { en: "to grow", fr: "grandir, se développer", img: "🌱", ex: "Our business is growing." },
        { en: "employee", fr: "employé", img: "👷", ex: "We have five employees." },
        { en: "next month", fr: "le mois prochain", img: "⏩", ex: "I'm going to travel next month." },
        { en: "goal", fr: "objectif", img: "🎯", ex: "Our goal is to open a new shop." },
        { en: "to visit", fr: "visiter, rendre visite", img: "🚶", ex: "I'm going to visit our partner." },
        { en: "information", fr: "information(s)", img: "ℹ️", ex: "Can you give me some information?" },
        { en: "attached", fr: "en pièce jointe", img: "📎", ex: "Please find the price list attached." }
      ],
      grammar: [
        {
          title: "Le futur proche : be going to",
          rule: "Pour un projet déjà décidé : am / is / are going to + base verbale. We're going to open a new shop. Is she going to come? I'm not going to travel this year.",
          examples: ["I'm going to learn English every day.", "We're going to hire two employees.", "Are you going to visit the client?", "She isn't going to come to the meeting."],
          drills: [
            { q: "We ___ going to open a new office.", options: ["is", "are", "am"], a: "are" },
            { q: "I'm going ___ my manager tomorrow.", options: ["call", "to call", "calling"], a: "to call" },
            { q: "___ she going to send the email?", options: ["Does", "Is", "Will"], a: "Is" }
          ]
        },
        {
          title: "Les comparatifs",
          rule: "Adjectif court : + er + than (cheaper than, bigger than). Adjectif long : more + adjectif + than (more expensive than). Irréguliers : good → better, bad → worse, far → further. Jamais « more good » ni « more cheaper ».",
          examples: ["The bus is cheaper than the taxi.", "This product is more popular than the old one.", "Our service is better than before.", "Today is worse than yesterday."],
          drills: [
            { q: "This phone is ___ than that one.", options: ["cheaper", "more cheap", "more cheaper"], a: "cheaper" },
            { q: "Our new product is ___ than the old one.", options: ["gooder", "better", "more good"], a: "better" },
            { q: "Lagos is ___ than Lomé.", options: ["more big", "bigger", "biger"], a: "bigger" },
            { q: "This hotel is ___ expensive than the other.", options: ["more", "most", "much"], a: "more" }
          ]
        },
        {
          title: "Adverbes de fréquence",
          rule: "always, usually, often, sometimes, rarely, never se placent avant le verbe principal (I always check…) mais après be (She is never late).",
          examples: ["I always answer my emails quickly.", "We usually have lunch at one.", "He is never late.", "They sometimes work at home."],
          drills: [
            { q: "Choisissez la bonne phrase :", options: ["I check always my emails.", "I always check my emails.", "Always I check my emails."], a: "I always check my emails." },
            { q: "Choisissez la bonne phrase :", options: ["She never is late.", "She is never late.", "Never she is late."], a: "She is never late." }
          ]
        }
      ],
      dialogue: {
        title: "Presenting my business",
        context: "Moussa présente son entreprise à un partenaire potentiel.",
        lines: [
          { s: "Partner", en: "So, Moussa, tell me about your company.", fr: "Alors, Moussa, parlez-moi de votre entreprise." },
          { s: "Moussa", en: "We sell computers and offer IT support to small businesses.", fr: "Nous vendons des ordinateurs et offrons un support informatique aux petites entreprises." },
          { s: "Partner", en: "How many employees do you have?", fr: "Combien d'employés avez-vous ?" },
          { s: "Moussa", en: "We have twelve employees. Our team is small, but it's growing.", fr: "Nous avons douze employés. Notre équipe est petite, mais elle grandit." },
          { s: "Partner", en: "What are your plans for next year?", fr: "Quels sont vos projets pour l'an prochain ?" },
          { s: "Moussa", en: "We're going to open a second shop. It's going to be bigger than the first one.", fr: "Nous allons ouvrir un deuxième magasin. Il sera plus grand que le premier." },
          { s: "Partner", en: "That sounds great. Can you send me some information?", fr: "Ça a l'air très bien. Pouvez-vous m'envoyer des informations ?" },
          { s: "Moussa", en: "Of course. I'm going to send you an email today.", fr: "Bien sûr. Je vais vous envoyer un e-mail aujourd'hui." }
        ]
      },
      reading: {
        title: "Email: meeting request",
        text: "Dear Mr Brown,\nThank you for your call yesterday. I would like to meet you next week to present our new products. Are you available on Tuesday or Wednesday morning? Our office is next to the central bank. I usually start work at eight, so any time after nine is fine.\nPlease find our price list attached.\nBest regards,\nAwa Traoré",
        questions: [
          { q: "Why does Awa write?", options: ["To ask for a meeting", "To cancel a meeting", "To pay a bill"], a: "To ask for a meeting" },
          { q: "When does she want to meet?", options: ["This week", "Next week", "Next month"], a: "Next week" },
          { q: "What is attached?", options: ["A photo", "A contract", "A price list"], a: "A price list" },
          { q: "Where is her office?", options: ["Next to the central bank", "Opposite the station", "Near the airport"], a: "Next to the central bank" }
        ]
      },
      sentences: [
        "We're going to open a new shop.",
        "Our service is better than before.",
        "I always answer my emails quickly.",
        "Please find the price list attached.",
        "Are you available on Tuesday?",
        "My company has twelve employees.",
        "The bus is cheaper than the taxi.",
        "What are your plans for next year?"
      ],
      writing: {
        prompt: "Écrivez un e-mail de 60 à 80 mots pour fixer un rendez-vous avec un partenaire (formule d'appel, objet, 2 dates possibles, formule de politesse).",
        minWords: 60, maxWords: 90,
        mustUse: ["Dear", "available", "regards"]
      },
      speaking: {
        prompt: "Présentez votre activité pendant 2 minutes, sans notes : ce que vous faites, votre équipe, vos projets.",
        seconds: 120,
        hints: ["I work for … / I run …", "We sell / We offer …", "Next year, we're going to …"]
      }
    }
  ]
};
