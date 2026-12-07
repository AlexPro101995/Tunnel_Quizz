# TUNNEL QUIZ

**Jeu de quiz 3D multiplateforme — Projet en développement**

## Présentation

Tunnel Quiz est un jeu de quiz en 3D dans lequel les joueurs évoluent librement dans un parcours dynamique de type runner.

Le joueur doit lire une question affichée sur un grand panneau qui avance dans le tunnel, puis choisir sa réponse en traversant physiquement l'une des quatre portes proposées.

Le projet vise à proposer une expérience à la fois ludique, immersive, compétitive et accessible.

## Plateformes visées

Tunnel Quiz a pour objectif d'être distribué sur :

- **Steam** : PC.
- **Google Play Store** : Android.
- **Apple App Store** : iOS.

Un navigateur web sera utilisé pour le développement, les prototypes et les premiers tests.

L'objectif est de conserver une base de gameplay commune aux différentes plateformes.

## Gameplay

- Déplacement libre du personnage en 3D.
- Course, saut et dash.
- Questions intégrées à de grands panneaux mobiles.
- Quatre portes correspondant aux quatre réponses.
- Validation de la réponse au franchissement de la porte.
- Tirage aléatoire des questions et des réponses.
- Système de score individuel.
- Bonus facultatifs.
- Personnages et éléments cosmétiques personnalisables.

## Multijoueur et cross-platform

Le multijoueur fait partie des objectifs majeurs du projet.

Les joueurs PC, Android et iOS devront pouvoir rejoindre les mêmes parties.

Fonctionnalités prévues :

- Création de salons privés.
- Invitation par code.
- Jusqu'à 8 joueurs par salon dans un premier temps.
- Questions et ordre identiques pour tous les participants.
- Déplacements et réponses indépendants.
- Scores individuels.
- Podium en fin de partie.

## Direction artistique

La première map porte le nom provisoire de **Golden Hour — Mountain Valley**.

Elle s'inspire de l'architecture japonaise contemporaine :

- Grandes baies vitrées.
- Montagnes visibles à l'horizon.
- Lumière chaude de coucher de soleil.
- Bois naturel, pierre claire et verre.
- Décoration discrète.
- Quatre portes avec des réponses parfaitement lisibles.

La première version doit privilégier une seule map particulièrement soignée.

## Questionnaires

Le système de quiz devra permettre :

- La gestion d'une grande banque de questions.
- La sélection aléatoire sans doublons.
- Quatre réponses affichées par question.
- L'importation de questionnaires Excel.
- La création ultérieure de questionnaires personnalisés.

## Technologies

Technologies actuellement utilisées :

- **Three.js** : rendu 3D.
- **JavaScript** : logique du jeu.
- **Vite** : environnement de développement et compilation.
- **Blender** : création des modèles et environnements 3D.
- **Git** : gestion des versions.
- **GitHub** : sauvegarde distante du projet.

Les technologies de distribution mobile et PC ainsi que l'infrastructure multijoueur restent à définir.

## Installation et lancement

### Prérequis

- Node.js.
- npm.
- Git.

### Installation

```bash
git clone https://github.com/AlexPro101995/Tunnel_Quizz.git
cd Tunnel_Quizz
npm install
```

### Lancer le serveur de développement

```bash
npm run dev
```

Vite affiche ensuite une adresse locale permettant d'ouvrir le jeu dans un navigateur.

### Compilation de production

```bash
npm run build
```

### Prévisualisation de la compilation

```bash
npm run preview
```

## Structure du projet

```text
Tunnel_Quizz/
├── backups/
├── blender/
│   ├── projects/
│   ├── exports/
│   └── scripts/
├── docs/
├── public/
│   ├── models/
│   ├── textures/
│   ├── animations/
│   └── sounds/
├── src/
├── .gitignore
├── README.md
├── AI_CONTEXT.md
├── CHANGELOG.md
└── HANDOFF.md
```

Cette structure représente l'organisation générale prévue. Elle évoluera avec le développement réel.

## État actuel du projet

**Fondations techniques en place.**

- Environnement de développement configuré.
- Projet Vite opérationnel.
- Three.js installé.
- Première scène 3D de test fonctionnelle.
- Cube animé affiché dans le navigateur.
- Compilation de production vérifiée.

Le véritable gameplay reste à développer.

## Documentation

Les documents suivants permettent de suivre et de transmettre le projet :

- `README.md` : présentation et installation.
- `AI_CONTEXT.md` : vision, gameplay, règles et architecture.
- `CHANGELOG.md` : historique des évolutions.
- `HANDOFF.md` : état du projet et consignes de reprise.

## Philosophie de développement

Tunnel Quiz doit être conçu comme un véritable jeu commercialisable.

Les priorités sont :

1. Une expérience de jeu fluide et agréable.
2. Une direction artistique soignée.
3. Une architecture modulaire et évolutive.
4. Une compatibilité PC et mobile.
5. Un multijoueur cross-platform.
6. Des performances adaptées aux différents appareils.

Les fonctionnalités prévues ne doivent jamais être présentées comme déjà développées ou testées.