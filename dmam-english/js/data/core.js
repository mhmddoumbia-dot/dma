/* DMAM English — Données transversales : placement, prononciation, ressources, consignes IA, plan 30 jours */
window.DMAM = window.DMAM || {};

DMAM.LEVELS = [DMAM.LEVEL1, DMAM.LEVEL2, DMAM.LEVEL3];

DMAM.PLACEMENT = {
  groups: [
    {
      id: "A", title: "Groupe A : sortie du niveau Débutant",
      items: [
        "Je me présente en anglais (nom, métier, ville, activité) pendant une minute.",
        "Je comprends et je donne l'heure, les prix et les dates.",
        "Je commande un repas ou je demande mon chemin.",
        "J'écris un court message pour fixer un rendez-vous."
      ]
    },
    {
      id: "B", title: "Groupe B : sortie du niveau Intermédiaire",
      items: [
        "Je raconte au passé ce que j'ai fait la semaine dernière, pendant deux minutes.",
        "Je comprends l'essentiel d'une vidéo dans mon domaine, sans sous-titres.",
        "J'écris un e-mail professionnel de 150 mots sans traducteur.",
        "Je donne et je justifie mon opinion pendant trois minutes."
      ]
    },
    {
      id: "C", title: "Groupe C : sortie du niveau Expert",
      items: [
        "Je suis une réunion entière en anglais et je prends la parole sans préparation.",
        "Je comprends un podcast ou un film d'un locuteur natif (80 % ou plus), sans sous-titres.",
        "Je rédige un rapport ou une proposition de 400 mots, clair et structuré.",
        "Je négocie, je nuance un désaccord et j'emploie quelques expressions idiomatiques à bon escient."
      ]
    }
  ],
  practiceTasks: [
    { kind: "speak", title: "Parler", text: "Enregistrez 2 minutes sur « mon travail et mes projets ». Réécoutez : combien de pauses, de mots français, d'erreurs répétées ?", seconds: 120 },
    { kind: "write", title: "Écrire", text: "Rédigez 100 mots sur « une journée difficile au travail ». L'outil repère vos fautes fréquentes.", minWords: 100 },
    { kind: "listen", title: "Comprendre", text: "Écoutez un texte de votre niveau sans le lire, notez en une phrase ce que vous avez compris, puis vérifiez avec le texte." }
  ]
};

/* Règle du PDF : niveau de départ selon le nombre de « oui » par groupe */
DMAM.computePlacement = function (yesA, yesB, yesC) {
  if (yesA < 3) return { level: 1, block: 0, label: "Niveau 1, Débutant, semaine 1" };
  if (yesB < 3) return { level: 2, block: 0, label: "Niveau 2, Intermédiaire, semaine 1" };
  if (yesC < 3) return { level: 3, block: 0, label: "Niveau 3, Expert, semaine 1" };
  return { level: 3, block: 3, label: "Niveau 3, Expert, à partir du bloc 4" };
};

DMAM.PRONUNCIATION = [
  {
    id: "th", title: "Le son « th »", ipa: "/θ/ et /ð/",
    tip: "Placez le bout de la langue entre les dents et soufflez. /θ/ est sourd (think, three), /ð/ est sonore (this, the, mother). Évitez « sink » ou « zis ».",
    pairs: [["think", "sink"], ["three", "tree"], ["thank", "tank"], ["they", "day"], ["then", "zen"], ["thin", "fin"]],
    sentences: ["I think there are three things.", "Thank you for this, brother.", "They thought the theory was true."]
  },
  {
    id: "h", title: "Le « h » aspiré", ipa: "/h/",
    tip: "Le h se prononce : soufflez comme pour embuer une vitre (hello, house, happy). À l'inverse, ne l'ajoutez pas devant une voyelle (eat ≠ heat). Exceptions muettes : hour, honest, honour.",
    pairs: [["heat", "eat"], ["hair", "air"], ["hold", "old"], ["high", "eye"], ["hear", "ear"], ["hill", "ill"]],
    sentences: ["Hello, how are you?", "He has a house on the hill.", "Harry is happy at home."]
  },
  {
    id: "ii", title: "i court / i long", ipa: "/ɪ/ et /iː/",
    tip: "/ɪ/ (ship, sit) est court et relâché, entre « i » et « é ». /iː/ (sheep, seat) est long et tendu. Une erreur peut changer le sens : « leave » ≠ « live ».",
    pairs: [["ship", "sheep"], ["live", "leave"], ["sit", "seat"], ["fill", "feel"], ["it", "eat"], ["bit", "beat"]],
    sentences: ["Please sit in this seat.", "I live here, but I'll leave soon.", "Fill the form and tell me how you feel."]
  },
  {
    id: "uu", title: "u court / u long", ipa: "/ʊ/ et /uː/",
    tip: "/ʊ/ (full, good) est court et relâché. /uː/ (fool, food) est long, lèvres arrondies.",
    pairs: [["full", "fool"], ["pull", "pool"], ["look", "Luke"], ["good", "food"]],
    sentences: ["The pool is full.", "Look at the good food.", "Pull the door, please."]
  },
  {
    id: "ae", title: "cat / cut / cart", ipa: "/æ/, /ʌ/, /ɑː/",
    tip: "/æ/ (cat) : bouche grande ouverte, entre « a » et « è ». /ʌ/ (cut) : « a » bref et central. /ɑː/ (cart) : « a » long et grave.",
    pairs: [["cat", "cut"], ["hat", "hut"], ["bag", "bug"], ["match", "much"], ["cap", "cup"], ["ran", "run"]],
    sentences: ["The cat ran under the cup.", "I have much money in my bag.", "Bad luck, the bus is late."]
  },
  {
    id: "stress", title: "L'accent de mot", ipa: "ˈsyllabe",
    tip: "En anglais, une syllabe est plus forte, plus longue et plus aiguë. Le français accentue la dernière syllabe : en anglais, c'est souvent la première ou l'avant-dernière. PHOtograph, phoTOgraphy, photoGRAphic. Nom/verbe : a REcord / to reCORD.",
    pairs: [["DEsert", "deSSERT"], ["REcord", "reCORD"], ["PREsent", "preSENT"], ["OBject", "obJECT"]],
    sentences: ["DEvelopment takes time.", "The TEchnical deVElopment of the comPAny.", "I'd like to preSENT the PREsent report."]
  },
  {
    id: "ed", title: "Les terminaisons -ed", ipa: "/t/, /d/, /ɪd/",
    tip: "-ed se prononce /t/ après un son sourd (worked, stopped), /d/ après un son sonore (called, played), et /ɪd/ seulement après t ou d (wanted, needed). Ne dites pas « work-ed ».",
    pairs: [["worked", "wanted"], ["called", "needed"], ["stopped", "started"], ["played", "visited"]],
    sentences: ["I worked late and called my boss.", "We visited the site and started the project.", "She wanted to know who stopped the machine."]
  },
  {
    id: "final", title: "Consonnes finales", ipa: "-s, -t, -d",
    tip: "Les francophones laissent tomber les consonnes finales. En anglais elles portent le sens : « works », « asked », « months ». Prononcez-les clairement.",
    pairs: [["work", "works"], ["ask", "asked"], ["month", "months"], ["cost", "costs"]],
    sentences: ["She works six days a week.", "He asked for the costs of the last three months.", "It costs twenty dollars."]
  }
];

DMAM.RESOURCES = [
  { use: "Cartes mémoire", res: "Anki (gratuit sur ordinateur et Android) — ou les cartes intégrées à DMAM English", level: "Tous" },
  { use: "Cours structurés", res: "British Council LearnEnglish, BBC Learning English", level: "Débutant à intermédiaire" },
  { use: "Écoute progressive", res: "VOA Learning English, 6 Minute English (BBC), ELLLO", level: "Débutant à intermédiaire" },
  { use: "Vidéos et conférences", res: "YouTube (chaînes de votre domaine), TED Talks avec transcription", level: "Intermédiaire à expert" },
  { use: "Dictionnaires", res: "Cambridge Dictionary, WordReference, Linguee (exemples en contexte)", level: "Tous" },
  { use: "Conversation", res: "Assistant IA, HelloTalk, Tandem, tuteurs en ligne (italki, payant)", level: "Tous" },
  { use: "Lecture", res: "Livres gradués (Penguin Readers, Oxford Bookworms), presse de votre secteur", level: "Tous, selon le niveau" },
  { use: "Certification", res: "IELTS, TOEFL, TOEIC, Cambridge C1 Advanced (vérifiez lequel est exigé)", level: "Après le niveau 3" }
];

DMAM.PRINCIPLES = [
  ["Input compréhensible", "Choisissez des contenus dont vous comprenez environ 80 %. Trop facile, vous n'apprenez plus ; trop difficile, vous abandonnez."],
  ["Répétition espacée", "Révisez les mots juste avant de les oublier. 15 minutes par jour valent mieux qu'une longue séance hebdomadaire."],
  ["Production orale régulière", "Parlez tous les jours, même seul. Enregistrez-vous et réécoutez : c'est le moyen le plus rapide de repérer vos fautes."],
  ["Carnet d'erreurs", "Notez vos 10 erreurs les plus fréquentes, corrigez-les en phrases complètes et relisez-les chaque semaine."]
];

DMAM.WEEK_RHYTHM = [
  ["Lundi à jeudi", "Routine des quatre blocs", "60 min"],
  ["Vendredi", "Domaine et tâche réelle de la semaine", "60 min"],
  ["Samedi", "Enregistrement oral, texte corrigé, bilan de la semaine", "60 min"],
  ["Dimanche", "Repos, ou 15 minutes de lecture ou de film en anglais pour le plaisir", "0 à 15 min"]
];

DMAM.DECISION_RULES = [
  ["5 ou 6 jours pratiqués et tâches réussies", "Continuez au rythme actuel"],
  ["Moins de 4 jours pratiqués deux semaines de suite", "Réduisez à 30 minutes par jour mais ne sautez aucun jour"],
  ["Le contenu est compris à moins de 60 %", "Redescendez d'un cran de difficulté"],
  ["Le contenu est compris à plus de 90 %", "Montez d'un cran ou allongez la durée"],
  ["Test de sortie réussi (au plus 1 tâche manquée)", "Passez au niveau suivant"],
  ["Test de sortie manqué (2 tâches ou plus)", "Refaites le bloc concerné puis repassez le test dans 2 semaines"]
];

DMAM.START_PLAN = [
  { days: [1], title: "Se situer", actions: "Faire l'auto-évaluation et les 3 tâches de contrôle ; noter le niveau de départ" },
  { days: [2], title: "Cadrer", actions: "Écrire son domaine, ses 3 situations cibles et leur date ; fixer l'heure quotidienne de pratique" },
  { days: [3], title: "S'équiper", actions: "Découvrir les cartes mémoire, créer son suivi, enregistrer sa première minute orale (point de référence)" },
  { days: [4, 5, 6], title: "Premiers sons et mots", actions: "Alphabet et sons de base, se présenter, 30 premiers mots ; routine complète en 4 blocs" },
  { days: [7], title: "Repos ou lecture légère", actions: "15 minutes de lecture ou de vidéo en anglais" },
  { days: [8, 9, 10, 11, 12, 13], title: "Bloc 1, semaine 2", actions: "Nombres, heure, dates ; 60 mots cumulés ; kit domaine : 10 premiers mots" },
  { days: [14], title: "Repos ou lecture légère", actions: "Premier bilan de régularité" },
  { days: [15, 16, 17, 18, 19, 20], title: "Bloc 1, semaine 3", actions: "Verbe to be, pronoms, questions ; premier jeu de rôle avec l'assistant IA ; 5 phrases de votre domaine" },
  { days: [21], title: "Repos", actions: "Bilan : remplir la fiche de suivi des trois premières semaines" },
  { days: [22, 23, 24, 25, 26, 27], title: "Bloc 1, semaine 4", actions: "Se présenter 1 minute, épeler son nom, prix et nombres ; réécoute de la semaine" },
  { days: [28, 29, 30], title: "Premier bilan complet", actions: "Réenregistrer la minute du jour 3, comparer, écrire 3 progrès et 1 erreur à corriger ; planifier le bloc 2" }
];

DMAM.DOMAIN_STEPS = [
  ["Cibler", "Écrivez 3 situations réelles où vous aurez besoin d'anglais. Chaque situation devient un objectif mesurable."],
  ["Collecter", "Rassemblez 10 documents authentiques de votre secteur adaptés à votre niveau (débutant : fiches produit, vidéos ; intermédiaire : articles, tutoriels ; expert : rapports, conférences, contrats)."],
  ["Extraire", "Construisez votre kit : 100 mots et expressions, 20 phrases modèles, 5 e-mails types. L'assistant IA génère un premier jet que vous corrigez avec votre expertise métier."],
  ["Pratiquer", "Refaites chaque situation cible en jeu de rôle (consignes IA), puis en situation réelle dès que possible."],
  ["Évaluer", "Toutes les 4 semaines, réussissez une tâche réelle (e-mail envoyé, appel passé, présentation faite) et notez ce qui a manqué. Les manques alimentent le kit du bloc suivant."]
];

DMAM.DOMAIN_BY_LEVEL = [
  ["Débutant", "Fiches produit, vidéos de démonstration, glossaires illustrés", "Présenter son activité en 2 minutes ; répondre à un message simple d'un client"],
  ["Intermédiaire", "Articles, tutoriels, études de cas, vidéos explicatives", "Rédiger une offre ou un compte rendu ; mener un appel de 10 minutes"],
  ["Expert", "Rapports, conférences, contrats, presse spécialisée", "Présenter à des investisseurs ; négocier un accord ; rédiger une proposition"]
];

/* Consignes à copier pour l'assistant IA (remplies automatiquement avec le profil) */
DMAM.AI_PROMPTS = [
  {
    id: "kit", title: "Kit de domaine",
    text: "Je suis {job} dans {domain}. Mon niveau d'anglais : {cefr}.\nCrée-moi un kit de 30 mots et expressions utiles pour {situation}, avec une phrase d'exemple par terme, la prononciation approximative et un faux ami français s'il y en a un. Adapte la difficulté de tes phrases à mon niveau."
  },
  {
    id: "roleplay", title: "Jeu de rôle",
    text: "Joue {role}. Parle uniquement en anglais, au niveau {cefr}. Situation : {situation}. Pose-moi une question à la fois. Ne me corrige pas pendant l'échange. À la fin, liste mes 5 erreurs les plus importantes et propose une version améliorée de mes meilleures phrases."
  },
  {
    id: "correct", title: "Correction écrite",
    text: "Voici mon texte : {text}\nCorrige-le en gardant mon sens. Montre-moi chaque erreur, la règle en une phrase, puis la version corrigée. Termine par 3 exercices courts sur mes erreurs."
  },
  {
    id: "content", title: "Contenu authentique",
    text: "Donne-moi un texte de 200 mots sur {topic} au niveau {cefr}, avec 5 questions de compréhension et 8 mots clés à retenir."
  }
];

/* Erreurs fréquentes des francophones, détectées par l'analyse écrite */
DMAM.WRITING_RULES = [
  { re: /\b(i|we|they|you) (am|are) agree\b/gi, msg: "« be agree » n'existe pas.", fix: "I agree / we agree", rule: "agree est un verbe : I agree, I don't agree." },
  { re: /\binformations\b/gi, msg: "information est indénombrable.", fix: "information / pieces of information", rule: "Pas de pluriel : some information." },
  { re: /\badvices\b/gi, msg: "advice est indénombrable.", fix: "advice / pieces of advice", rule: "Pas de pluriel : some advice." },
  { re: /\bequipments\b/gi, msg: "equipment est indénombrable.", fix: "equipment", rule: "Pas de pluriel : some equipment." },
  { re: /\bfurnitures\b/gi, msg: "furniture est indénombrable.", fix: "furniture", rule: "Pas de pluriel." },
  { re: /\bpeoples\b/gi, msg: "people est déjà un pluriel.", fix: "people", rule: "one person, two people." },
  { re: /\bpeople is\b/gi, msg: "people est pluriel.", fix: "people are", rule: "people + verbe au pluriel." },
  { re: /\b(a|an) (information|advice|equipment|furniture|news)\b/gi, msg: "Pas d'article a/an devant un indénombrable.", fix: "some … / a piece of …", rule: "some information, a piece of advice." },
  { re: /\bsince (\d+|one|two|three|four|five|six|seven|eight|nine|ten|several|many) (years?|months?|weeks?|days?|hours?)\b/gi, msg: "« depuis + durée » se dit for.", fix: "for … (+ present perfect)", rule: "for + durée, since + point de départ : I have worked here for 3 years / since 2020." },
  { re: /\bdepend(s|ed|ing)? of\b/gi, msg: "On dit depend on.", fix: "depend on", rule: "depend on, pas depend of." },
  { re: /\bexplain (me|him|her|us|them)\b/gi, msg: "explain ne prend pas de complément direct de personne.", fix: "explain to me / explain it to me", rule: "explain something to someone." },
  { re: /\b(I|she|he|we|they) (have|has) (\d+|twenty|thirty|forty|fifty) years\b/gi, msg: "L'âge se dit avec be.", fix: "I am … years old", rule: "be + âge : I am 30 (years old)." },
  { re: /\bmake (a|the) (question|photo|picture)\b/gi, msg: "Collocation incorrecte.", fix: "ask a question / take a photo", rule: "ask a question, take a photo." },
  { re: /\b(he|she|it) have\b/gi, msg: "3e personne du singulier.", fix: "he / she / it has", rule: "he has, she has." },
  { re: /\b(he|she|it) (don't)\b/gi, msg: "3e personne du singulier.", fix: "doesn't", rule: "he doesn't, she doesn't." },
  { re: /\b(he|she|it) (work|live|go|want|like|need|speak|come|know|think|say|make|play|use|run|manage|sell|buy|help|study|start|finish|teach|write)\b/gi, msg: "Oubli du -s de la 3e personne ?", fix: "he works, she lives…", rule: "Au présent simple : he / she / it + verbe-s.", tip: true },
  { re: /\b(?:doesn't|didn't|did|does|can|can't|cannot|must|should|will|won't|would|could|might) (\w+(?:ed|s))\b/gi, msg: "Après un auxiliaire ou un modal : base verbale.", fix: "base verbale (sans -s ni -ed)", rule: "did + go, can + speak, doesn't + work.", exclude: /^(need|feed|seed|speed|proceed|succeed|exceed|bleed|breed|red|bed|shed|led|is|was|has|this|us|always|perhaps|access|process|discuss|address|focus|pass|miss|guess|stress|express|cross|dress|kiss|less|unless|as|its|yes|thus|across|towards|afterwards|sometimes|nevertheless|seriously|obviously|probably|possibly|definitely|certainly|actually|easily|really|nonetheless|ourselves|themselves|yourselves)$/i },
  { re: /\b(?:didn't|did not|did|doesn't|does|don't|can|can't|could|must|should|will|won't|would|might) (went|came|saw|bought|took|made|gave|wrote|spoke|ate|drank|ran|began|knew|thought|told|said|found|left|felt|brought|sent|paid|met|got|was|were)\b/gi, msg: "Après did / un modal : base verbale, pas le prétérit.", fix: "didn't go, can see…", rule: "L'auxiliaire porte le temps : I didn't go (pas « didn't went »)." },
  { re: /\b(can|must|should|will|might|could|would) to\b/gi, msg: "Pas de to après un modal.", fix: "can + verbe", rule: "I can speak, you should go." },
  { re: /\bmore (good|bad|big|cheap|fast|small|easy|cheaper|bigger|better)\b/gi, msg: "Comparatif incorrect.", fix: "better / worse / bigger / cheaper…", rule: "Adjectif court : -er ; irréguliers : good → better, bad → worse." },
  { re: /\bif (\w+ ){1,3}will\b/gi, msg: "Pas de will après if (conditionnel 1).", fix: "If + présent, will…", rule: "If you send it, I will check it.", tip: true },
  { re: /\bif (\w+ ){1,3}would\b/gi, msg: "Pas de would après if (conditionnel 2).", fix: "If + prétérit, would…", rule: "If I had time, I would go.", tip: true },
  { re: /\bassist(ed)? (at|to)\b/gi, msg: "Faux ami : assister à = attend.", fix: "attend", rule: "I attended the meeting." },
  { re: /\bactually\b/gi, msg: "Faux ami possible : actually = en fait.", fix: "currently (= actuellement) ?", rule: "actually = en fait ; currently = actuellement.", tip: true },
  { re: /\beventually\b/gi, msg: "Faux ami possible : eventually = finalement.", fix: "possibly (= éventuellement) ?", rule: "eventually = finalement ; possibly = éventuellement.", tip: true },
  { re: /\bformations?\b/gi, msg: "Faux ami : formation professionnelle = training.", fix: "training", rule: "training course, vocational training." },
  { re: /\bresponsable\b/gi, msg: "Orthographe anglaise.", fix: "responsible / in charge of", rule: "responsible for, in charge of." },
  { re: /\bcoordonates\b/gi, msg: "Faux ami.", fix: "contact details", rule: "coordonnées = contact details." },
  { re: /\bpropositions?\b/gi, msg: "Au sens d'offre, on dit plutôt proposal.", fix: "proposal", rule: "a project proposal.", tip: true },
  { re: /\bthe (life|nature|society|money|work) is\b/gi, msg: "Pas de « the » devant une notion générale.", fix: "life is, nature is…", rule: "Généralités : sans article. Life is beautiful." },
  { re: /\ban ([bcdfgjklmnpqrstvwxz]\w*)/gi, msg: "an devant un son consonne.", fix: "a", rule: "a + son consonne, an + son voyelle (an hour, a university)." },
  { re: /\ba ([aeio]\w*)/gi, msg: "a devant un son voyelle.", fix: "an", rule: "an + son voyelle : an office, an engineer.", exclude: /^(one|once|euro|european|user|uni|use|usual)/i },
  { re: /\bi\b(?!\.e)/g, msg: "« I » s'écrit toujours en majuscule.", fix: "I", rule: "Le pronom I prend toujours une majuscule." },
  { re: /\s+([?!:;])/g, msg: "Pas d'espace avant ? ! : ; en anglais.", fix: "supprimer l'espace", rule: "Typographie anglaise : « Really? » sans espace." },
  { re: /\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december)\b/g, msg: "Jours et mois prennent une majuscule.", fix: "Monday, January…", rule: "Majuscule aux jours, mois, langues, nationalités." },
  { re: /\b(english|french|african|american|british|european|malian|senegalese|ivorian|nigerian|ghanaian)\b/g, msg: "Langues et nationalités prennent une majuscule.", fix: "English, French…", rule: "Majuscule aux langues et nationalités." }
];
