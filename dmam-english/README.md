# DMAM English — logiciel d'autoformation en anglais

Application web d'autoformation en anglais pour les collaborateurs de DMAM, inspirée de
Tell Me More et Rosetta Stone. Elle suit le *Programme d'auto-apprentissage de l'anglais :
3 niveaux, adaptable à votre domaine*, et travaille l'**écrit** comme l'**oral**.

## Lancer l'application

Aucune installation, aucun compte, aucun serveur obligatoire :

- **Le plus simple** : ouvrir `index.html` dans Chrome ou Edge.
- **Mode application installable et hors-ligne (PWA)** : servir le dossier en HTTP, par exemple
  `python3 -m http.server 8000` dans `dmam-english/`, puis ouvrir `http://localhost:8000`
  et choisir « Installer l'application » dans le navigateur. Une fois chargée, elle fonctionne
  sans internet. Elle peut aussi être hébergée sur n'importe quel serveur web statique (intranet).

Chrome ou Edge sont recommandés : ce sont eux qui proposent la **reconnaissance vocale**
(notation de la prononciation). Sur Firefox/Safari, l'oral se fait par enregistrement et
auto-évaluation.

## Ce que fait le logiciel

| Fonction | Inspiration | Détail |
|---|---|---|
| Test de placement | Programme, étape 0 | 12 affirmations, règle de calcul du PDF, 3 tâches de contrôle (parler, écrire, comprendre) |
| Parcours en 3 niveaux | Programme | Débutant A1→A2 (4 blocs), Intermédiaire B1→B2 (5 blocs), Expert C1→C2 (6 blocs) : vocabulaire, grammaire, dialogue, lecture, exercices, oral, écrit pour chaque bloc |
| Séance du jour | Journée type de 60 min | 4 blocs de 15 min (écouter/lire, mots et structures, parler/écrire, réinvestir) ; journées « domaine » selon le niveau (2, 3 ou 4 jours sur 6), samedi bilan, dimanche repos |
| Vocabulaire illustré | Rosetta Stone | Cartes image + mot + audio, exercice « écoutez et touchez l'image », immersion (texte masqué) |
| Prononciation notée | Tell Me More | Reconnaissance vocale, score en %, mots justes/faux colorés, enregistrement de sa voix avec forme d'onde, laboratoire de sons difficiles pour francophones (th, h, i court/long, accent de mot, -ed…) avec paires minimales |
| Dialogues et jeu de rôle | Tell Me More | Écoute en 3 passages (sans texte, avec texte, sans texte), voix différentes par personnage, accents variés au niveau Expert, jeu de rôle oral noté |
| Exercices | Les deux | Image, sens, traduction, écoute, dictée de mots et de phrases, phrases à remettre dans l'ordre, grammaire à trous, compréhension écrite/orale |
| Atelier d'écriture | Programme | Consignes par bloc, compteur de mots, **analyse automatique** des fautes typiques des francophones (faux amis, *since/for*, 3e personne, indénombrables, modaux, majuscules…), consigne de correction IA pré-remplie |
| Cartes mémoire | Anki | Répétition espacée (type SM-2), nouveaux mots du bloc et du domaine ajoutés chaque jour, mode inversé, cartes personnelles |
| Module domaine | Programme | 8 kits (agriculture, immobilier, informatique, vente, humanitaire, formation, santé, finance/gestion) + domaine personnalisé ; méthode en 5 étapes, phrases modèles, document type, jeu de rôle |
| Carnet d'erreurs | Programme | Ajout en un clic depuis les exercices et l'analyse écrite, relecture hebdomadaire, conversion en cartes |
| Suivi | Programme | Fiche hebdomadaire remplie automatiquement (jours, mots, oral, écrit, minutes), règles de décision, bilan des 4 semaines, plan des 30 premiers jours |
| Tests de sortie | Programme | Tâches de chaque niveau + quiz de vocabulaire automatique (85 %), passage au niveau suivant |
| Assistant IA | Programme | Les 4 consignes (kit, jeu de rôle, correction, contenu authentique) remplies avec le profil |

**Multi-utilisateurs** : plusieurs profils sur le même appareil. Toutes les données restent
dans le navigateur (localStorage + IndexedDB pour l'audio). Export/import JSON depuis
*Paramètres* pour sauvegarder ou changer d'appareil.

## Structure

```
dmam-english/
├── index.html, manifest.webmanifest, sw.js   page, PWA, cache hors-ligne
├── css/style.css
├── icons/
└── js/
    ├── data/level1.js, level2.js, level3.js  contenu des 15 blocs
    ├── data/domains.js                       kits domaine
    ├── data/core.js                          placement, prononciation, ressources, consignes IA, règles d'analyse écrite
    ├── store.js        profils, progression, cartes (répétition espacée), journal, audio
    ├── speech.js       synthèse vocale, reconnaissance vocale, notation, enregistreur
    ├── exercises.js    générateurs d'exercices, quiz, widget oral, analyse écrite
    ├── components.js   vocabulaire, dialogue, lecture, grammaire, oral, écrit, cartes, enregistreur
    ├── views-main.js   accueil, profils, configuration, placement, séance du jour
    ├── views-more.js   autres écrans
    └── app.js          navigation
```

## Ajouter du contenu

Le contenu est de simples objets JavaScript. Pour enrichir un bloc, ajoutez des entrées
`{ en, fr, img, ex }` dans `vocab`, des phrases dans `sentences`, des exercices
`{ q, options, a }` dans `grammar[].drills`. Pour un nouveau domaine, copiez un objet de
`js/data/domains.js`. Si vous modifiez la liste des fichiers, mettez à jour `FILES` et le
nom du cache dans `sw.js`.

## Limites

- L'audio utilise les voix installées sur l'appareil : leur qualité et les accents disponibles
  varient (ajoutez des voix anglaises dans les réglages du système).
- La reconnaissance vocale de Chrome/Edge passe par les serveurs du navigateur et nécessite
  donc une connexion ; le reste fonctionne hors-ligne.
- L'analyse écrite repère des fautes fréquentes par règles ; elle ne remplace pas une
  correction complète (assistant IA, tuteur).
