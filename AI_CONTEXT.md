# TUNNEL QUIZ — AI PROJECT CONTEXT

## 1. Rôle de ce document

Ce document permet à toute IA de comprendre le projet Tunnel Quiz, son état actuel, ses objectifs et ses décisions techniques.

Toute IA intervenant sur le projet doit lire ce document avant de modifier le code.

## 2. Présentation du projet

Tunnel Quiz est un jeu de quiz en 3D destiné à fonctionner dans un navigateur.

Le joueur évolue librement dans un tunnel et doit répondre à des questions en traversant physiquement des portes correspondant aux réponses proposées.

Le jeu doit être à la fois ludique, immersif et adapté à différents domaines d'apprentissage.

## 3. Vision artistique

Direction artistique envisagée :
- Univers futuriste et arcade.
- Tunnel large et immersif.
- Éclairages dynamiques, néons et effets de vitesse.
- Personnages 3D de qualité avec animations réalistes ou stylisées.
- Plusieurs environnements et thèmes visuels.
- Interface moderne et lisible.

Le résultat recherché doit se rapprocher d'un véritable jeu commercial, et non d'une simple démonstration technique.

## 4. Gameplay

- Déplacement libre : avant, arrière, gauche et droite.
- Saut avec animation fluide.
- Course dynamique.
- Caméra en troisième personne.
- Question affichée sur une grande pancarte intégrée au bloc de portes.
- Réponses écrites directement sur les portes.
- Quatre réponses visibles simultanément.
- Validation uniquement lorsque le joueur traverse une porte.
- Aucune indication visuelle ne doit révéler la bonne réponse.
- Questions et ordre des propositions aléatoires.
- La bonne réponse doit toujours faire partie des propositions affichées.

## 5. Système de questionnaires

Le système doit être indépendant du moteur graphique.

Objectifs :
- Pouvoir créer des questionnaires de différentes tailles.
- Prévoir plusieurs réponses potentielles par question.
- Tirer quatre propositions aléatoires parmi les réponses disponibles.
- Garantir la présence de la bonne réponse.
- Mélanger l'ordre des propositions.
- Éviter les répétitions de questions pendant une partie.
- Permettre ultérieurement l'importation et l'exportation de questionnaires.

## 6. Technologies envisagées

- Three.js : moteur 3D Web.
- JavaScript : logique du jeu.
- Blender : création et modification des assets 3D.
- GLB / glTF : format d'export des modèles 3D.
- Git : historique et sauvegarde du code.
- GitHub privé : sauvegarde distante et collaboration.

## 7. Organisation du développement

Le développement doit se faire progressivement :
1. Fondations techniques et sauvegardes.
2. Direction artistique et environnement 3D.
3. Personnage et animations.
4. Déplacements et sensations de jeu.
5. Système de quiz et portes.
6. Éditeur de questionnaires.
7. Personnalisation et progression.
8. Optimisation et publication.

## 8. Règles de développement

- Ne jamais supprimer une fonctionnalité existante sans validation.
- Effectuer une sauvegarde Git avant chaque évolution importante.
- Tester les fonctionnalités après chaque modification.
- Préserver les performances du jeu dans un navigateur.
- Documenter les décisions techniques.
- Ne pas inventer l'état d'une fonctionnalité : vérifier le code avant toute modification.
- Prévenir le développeur avant toute modification importante de l'architecture.

## 9. Transfert vers une autre IA

Toute nouvelle IA doit :
1. Lire README.md.
2. Lire AI_CONTEXT.md.
3. Lire CHANGELOG.md.
4. Examiner l'architecture et le code existant.
5. Consulter les dernières sauvegardes Git.
6. Confirmer sa compréhension avant de modifier le projet.

## 10. État actuel

Projet en phase de préparation.

Environnement installé :
- Windows.
- Visual Studio Code.
- Git.
- Blender.

Dépôt Git local initialisé.

La structure des dossiers est en cours de préparation.

Aucune architecture définitive du moteur de jeu n'a encore été validée.
