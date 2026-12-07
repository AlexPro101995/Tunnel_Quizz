# HANDOFF — TUNNEL QUIZ

## Dernière mise à jour

07/12/2026

## 1. Objectif du projet

Développer Tunnel Quiz, un jeu de quiz 3D immersif et multiplateforme.

Plateformes visées :
- PC : Steam.
- Android : Google Play Store.
- iOS : Apple App Store.

Le navigateur web sert à développer et tester les premières versions.

Les joueurs des trois plateformes devront pouvoir jouer ensemble dans les mêmes salons multijoueurs.

L'objectif est de construire un véritable jeu commercialisable, avec une base de gameplay commune et des commandes adaptées à chaque appareil.

## 2. État actuel du projet

### Environnement

- Windows.
- Visual Studio Code installé.
- Git installé et configuré.
- Blender installé.
- Node.js installé.
- npm opérationnel.
- Dépôt Git local créé.
- Dépôt GitHub privé connecté.

### Technologies

- Vite 8.4.1.
- Three.js 0.187.0.
- JavaScript avec modules ES.
- Blender pour la création des assets 3D.
- GLB/glTF envisagés pour les modèles 3D.

### Fondations techniques réalisées

- Projet Vite créé.
- Three.js installé.
- Première scène 3D fonctionnelle.
- Cube provisoire animé.
- Éclairage fonctionnel.
- Adaptation à la taille de la fenêtre.
- Serveur de développement testé.
- Compilation de production réussie avec `npm run build`.

Un avertissement concernant la taille du bundle JavaScript supérieur à 500 Ko reste à traiter ultérieurement.

### Jeu

À ce stade, le projet contient uniquement une scène Three.js de test.

Les fonctionnalités suivantes restent à développer :
- Personnage définitif.
- Déplacements.
- Saut et dash.
- Caméra de jeu.
- Tunnel et environnement Golden Hour.
- Questions et portes.
- Score.
- Bonus.
- Multijoueur.
- Commandes mobiles.
- Interface et menus.

Aucune fonctionnalité de gameplay ne doit être considérée comme déjà opérationnelle.

## 3. Documentation

Les fichiers suivants sont présents dans le projet :

- `README.md` : présentation et installation.
- `AI_CONTEXT.md` : vision complète, règles et architecture.
- `CHANGELOG.md` : historique des évolutions.
- `HANDOFF.md` : état du projet et consignes de reprise.

La documentation doit être actualisée à chaque évolution importante.

## 4. Décisions majeures

### Direction artistique

Première map : Golden Hour — Mountain Valley.

- Architecture japonaise contemporaine.
- Grandes baies vitrées.
- Montagnes à l'horizon.
- Coucher de soleil doré.
- Bois naturel, pierre claire et verre.
- Quatre portes avec réponses très lisibles.

La première version doit se concentrer sur une seule map particulièrement soignée.

### Gameplay

- Parcours 3D de type runner.
- Quatre portes par question.
- Déplacements libres.
- Saut et dash.
- Progression des questions à vitesse constante.
- Réponse validée au franchissement de la porte.
- Une bonne réponse rapporte un point.
- Une mauvaise réponse ne pénalise pas le joueur.

### Multijoueur

- Salons privés avec code d'invitation.
- Maximum initial de 8 joueurs.
- Même séquence de questions pour tous.
- Progression et réponses indépendantes.
- Scores individuels.
- Podium final.
- Cross-platform entre PC, Android et iOS.

### Compatibilité mobile

- Joystick virtuel.
- Boutons tactiles pour sauter et effectuer un dash.
- Interface responsive.
- Orientation paysage recommandée.
- Optimisation des performances selon les appareils.

### Architecture

Le code doit rester modulaire.

Le moteur de gameplay doit être indépendant :
- Des commandes physiques.
- Des modèles 3D.
- Des environnements.
- De la plateforme utilisée.

## 5. Git et sauvegardes

- Dépôt local initialisé.
- Branche actuelle : `master`.
- Dépôt distant privé : `origin`.
- Premier commit initial effectué.
- `.gitignore` configuré.

Les modifications récentes de documentation et les fichiers techniques doivent encore être vérifiés, ajoutés et sauvegardés dans GitHub.

Ne pas effectuer de commit avant d'avoir vérifié l'ensemble des modifications.

## 6. Prochaines étapes

1. Terminer et vérifier les quatre fichiers de documentation.
2. Vérifier la structure réelle des dossiers.
3. Vérifier les fichiers Vite et Three.js.
4. Corriger les éventuels problèmes d'encodage.
5. Effectuer une sauvegarde Git propre.
6. Définir l'architecture modulaire du moteur.
7. Préparer les contrôles clavier et tactiles.
8. Développer le premier contrôleur de personnage.
9. Tester les déplacements dans le navigateur.
10. Préparer progressivement les tests sur appareils mobiles.

## 7. Instructions pour une nouvelle IA

Avant toute modification :

1. Lire `README.md`.
2. Lire `AI_CONTEXT.md`.
3. Lire `CHANGELOG.md`.
4. Lire ce fichier `HANDOFF.md`.
5. Examiner la structure réelle du projet.
6. Examiner les fichiers de code concernés.
7. Examiner l'état Git et les derniers commits.
8. Distinguer les fonctionnalités prévues, développées et testées.

Ne jamais supposer qu'une fonctionnalité existe simplement parce qu'elle est décrite dans la documentation.

Toujours :
- Préserver les fonctionnalités existantes.
- Expliquer les modifications importantes.
- Effectuer des sauvegardes avant les évolutions majeures.
- Tester après chaque modification significative.
- Mettre à jour la documentation.

L'utilisateur est débutant en programmation. Les étapes doivent être expliquées progressivement, avec une commande à la fois et vérification des résultats.

## 8. Priorité actuelle

Terminer la documentation, vérifier les fondations techniques et préparer l'architecture du moteur de jeu avant de commencer le véritable gameplay.

**Principe directeur : construire un jeu 3D agréable à jouer, visuellement soigné, multiplateforme et évolutif.**