# TUNNEL QUIZ — AI PROJECT CONTEXT

**Version du document : 2.0**  
**Statut du projet : Fondations techniques validées — développement du gameplay à commencer**

---

# 1. Rôle de ce document

Ce document constitue la référence principale pour toute IA ou tout développeur intervenant sur Tunnel Quiz.

Il décrit :
- La vision du jeu.
- Les mécaniques de gameplay.
- Les règles de fonctionnement.
- La direction artistique.
- Les objectifs techniques.
- L'architecture souhaitée.
- Les fonctionnalités prévues.
- L'état réel du développement.

Toute personne ou IA intervenant sur le projet doit lire ce document avant de modifier le code.

**Règle fondamentale :** ne jamais confondre une fonctionnalité prévue avec une fonctionnalité effectivement développée et testée.

# 2. Présentation du projet

Tunnel Quiz est un jeu de quiz en 3D multiplateforme, conçu pour être distribué sur Steam (PC), Google Play Store (Android) et Apple App Store (iOS).

Le jeu doit également pouvoir être testé et exécuté dans un navigateur web pendant son développement.

L'objectif est de conserver une base de code commune pour les différentes plateformes, avec des systèmes de commandes et d'interface adaptés à chaque appareil.

Le joueur évolue dans un parcours de type runner et doit répondre à des questions en traversant physiquement l'une des quatre portes proposées.

Le jeu repose sur trois piliers :

1. Un quiz simple, accessible et compétitif.
2. Des déplacements fluides et agréables qui donnent du plaisir à jouer.
3. Une personnalisation visuelle des personnages et des environnements.

Le projet doit pouvoir évoluer rapidement, notamment vers le multijoueur, les questionnaires personnalisés, les bonus et de nouveaux modes de jeu.

L'objectif est de créer un véritable jeu commercialisable, et non une simple démonstration technique.

# 3. Vision artistique

## 3.1 Première map : Golden Hour

La première version du jeu doit se concentrer sur une seule map particulièrement soignée.

Nom provisoire : **Golden Hour — Mountain Valley**.

Direction artistique :
- Architecture japonaise contemporaine.
- Couloir vitré des deux côtés.
- Toiture partiellement ouverte ou composée de poutres apparentes.
- Montagnes visibles à l'horizon.
- Coucher de soleil orange et lumière dorée.
- Matériaux naturels : bois, pierre claire, béton beige et verre.
- Décoration japonaise discrète.
- Végétation maîtrisée.

Le couloir doit être relativement étroit pour conserver une sensation de parcours.

Les décorations ne doivent jamais gêner la lecture des questions ou des réponses.

## 3.2 Panneaux de questions et portes

Chaque question est présentée sur un grand panneau.

Les quatre réponses sont affichées sur quatre panneaux rectangulaires placés au-dessus des portes correspondantes.

Principes :
- Réponses très lisibles à distance.
- Typographie suffisamment grande.
- Contraste important entre le texte et son fond.
- Quatre panneaux parfaitement alignés.
- Aucun élément décoratif ne doit gêner la lecture.
- Aucune indication visuelle ne doit révéler la bonne réponse.

La lisibilité du gameplay est prioritaire sur la décoration.

## 3.3 Personnages et personnalisation

Les personnages doivent être personnalisables.

Prévoir à terme :
- Différents personnages.
- Vêtements et accessoires.
- Skins et animations.
- Éléments cosmétiques.

Les skins ne doivent apporter aucun avantage de gameplay.

L'architecture doit permettre d'ajouter des modèles et des configurations sans modifier le moteur de déplacement.

## 3.4 Évolution des maps

La première version se concentre sur Golden Hour.

D'autres maps pourront être créées ultérieurement, avec des univers artistiques potentiellement très différents.

Chaque map devra pouvoir posséder ses propres :
- Modèles 3D.
- Textures.
- Éclairages.
- Sons d'ambiance.
- Décorations.
- Éléments interactifs.

Ne pas développer un système complexe de multiples maps avant que la première soit aboutie.

## 3.5 Compatibilité multiplateforme

Tunnel Quiz doit être développé pour fonctionner sur PC, Android et iOS, avec une base de code commune.

**Plateformes visées :**
- PC : distribution prévue sur Steam.
- Android : distribution prévue sur Google Play Store.
- iOS : distribution prévue sur Apple App Store.
- Navigateur web : utilisé pour le développement, les premiers prototypes et les tests.

**Commandes :**

PC :
- Clavier et souris.
- ZQSD par défaut.
- Espace pour sauter.
- Clic gauche pour effectuer un dash.

Android et iOS :
- Joystick virtuel pour les déplacements.
- Bouton tactile pour sauter.
- Bouton tactile pour effectuer un dash.
- Le dash suit la direction indiquée par le joystick.

**Interface et affichage mobile :**
- Interface adaptée aux différentes tailles d'écran.
- Questions et réponses parfaitement lisibles sur smartphone.
- Commandes tactiles ergonomiques.
- Orientation paysage recommandée.
- Caméra adaptée aux proportions des écrans mobiles.

**Performances :**
- Qualité graphique adaptable aux capacités des appareils.
- Optimisation des modèles 3D, textures et effets.
- Tests réguliers sur de véritables appareils mobiles.
- Maintien d'une expérience de jeu fluide.

**Cross-platform :**

Les joueurs PC, Android et iOS doivent pouvoir participer aux mêmes parties multijoueurs.

- Un joueur Steam peut rejoindre un joueur Android ou iOS.
- Les salons ne sont pas séparés selon les plateformes.
- Tous les participants partagent les mêmes questions et les mêmes règles.
- Le serveur centralise la progression, les réponses et les scores.
- Les commandes doivent être équilibrées pour éviter un avantage excessif lié à la plateforme.

**Principe architectural :**

Le moteur de gameplay doit être indépendant du système de commandes et de la plateforme utilisée.

Les actions de jeu (avancer, reculer, gauche, droite, sauter et dash) doivent être communes, que le joueur utilise un clavier, un écran tactile ou ultérieurement une manette.

Ces objectifs sont des exigences de conception. Ils ne constituent pas encore des fonctionnalités développées ou testées.

# 4. Gameplay et déplacements

## 4.1 Principe général

Le joueur et les questions avancent l'un vers l'autre.

Le joueur progresse automatiquement dans le tunnel.

Les questions et leurs blocs de portes avancent également vers le joueur à vitesse constante.

Le joueur dispose néanmoins d'une liberté de mouvement importante.

Un mur invisible situé derrière lui avance progressivement et l'empêche de reculer indéfiniment.

S'il reste immobile, notamment lorsqu'il est absent (AFK), il finit par être poussé vers l'avant et rencontre les portes.

## 4.2 Déplacements

Commandes envisagées par défaut :

| Action | Commande |
|---|---|
| Avancer | Z |
| Reculer | S |
| Gauche | Q |
| Droite | D |
| Sauter | Espace |
| Dash | Clic gauche |

Les commandes devront être entièrement personnalisables dans un futur menu Paramètres.

L'architecture doit utiliser des actions abstraites (avancer, reculer, sauter, dash) et non dépendre directement des touches physiques.

Prévoir ultérieurement la prise en charge des manettes.

## 4.3 Dash directionnel

Le dash est déclenché par le clic gauche.

Il suit la direction de déplacement :
- Z : dash vers l'avant.
- S : dash vers l'arrière.
- Q : dash vers la gauche.
- D : dash vers la droite.
- Deux directions : dash en diagonale.
- Aucune direction : dash vers l'avant par défaut.

Le dash doit être agréable visuellement et physiquement :
- Accélération rapide.
- Animation de glissade.
- Effet de caméra discret.
- Retour progressif à la vitesse normale.

Le dash est une mécanique de confort et de plaisir. Il ne doit pas être indispensable pour répondre aux questions.

## 4.4 Saut

Le joueur peut sauter librement.

Le saut doit être fluide et agréable, même lorsqu'il n'apporte aucun avantage direct au quiz.

Il pourra également permettre de récupérer certains objets placés en hauteur.

## 4.5 Sensations de déplacement

La priorité est de rendre les déplacements naturels et agréables.

Prévoir des paramètres configurables pour :
- Vitesse de déplacement.
- Accélération.
- Décélération.
- Puissance du saut.
- Durée du saut.
- Puissance du dash.
- Durée du dash.
- Vitesse du mur invisible.
- Distance maximale de recul.

Les valeurs doivent être centralisées dans des configurations et non dispersées dans le code.

# 5. Système de questions et progression

## 5.1 Présentation des questions

Chaque question comporte quatre réponses visibles simultanément.

La bonne réponse est toujours présente.

Les réponses sont mélangées aléatoirement.

La validation intervient lorsque le personnage franchit physiquement le seuil d'une porte.

La réponse est définitive à ce moment-là.

## 5.2 Progression indépendante

Les questions défilent à vitesse identique pour tous les joueurs.

En revanche, chaque joueur progresse à son propre rythme.

La question suivante peut avancer indépendamment du joueur, mais elle ne doit devenir visible qu'après le franchissement de la porte précédente.

Conséquences :
- Un joueur qui répond rapidement découvre la question suivante plus tôt.
- Il bénéficie ainsi de davantage de temps pour réfléchir à la question suivante.
- Un joueur qui hésite ou recule découvre la question suivante plus tard.
- Le mur invisible empêche de rester indéfiniment en arrière.

Cette mécanique récompense naturellement la connaissance et la rapidité.

Le temps de réflexion n'est donc pas simplement un chronomètre indépendant démarrant à l'apparition de chaque question.

## 5.3 Temps de réponse

Valeurs de départ envisagées :
- Environ 5 secondes dans une progression normale.
- Environ 7 à 8 secondes lorsque le joueur profite du recul stratégique.

Ces valeurs sont des objectifs de réglage, pas encore des valeurs définitives testées.

Les vitesses de progression et les distances devront être équilibrées pendant les tests.

Toutes les valeurs doivent être facilement modifiables.

## 5.4 Réponses et score

Règle du mode classique :

- Bonne réponse : +1 point.
- Mauvaise réponse : 0 point.
- Aucune pénalité de vitesse.
- Le joueur continue normalement après une mauvaise réponse.

Chaque joueur possède son propre score.

# 6. Système de questionnaires

Le système de questionnaires doit être totalement indépendant du moteur graphique.

## 6.1 Banque de questions

Une banque peut contenir un grand nombre de questions.

Pour la première version :
- Une partie peut contenir au maximum 100 questions.
- Une banque peut contenir par exemple 500 questions.
- Le jeu sélectionne aléatoirement les 100 questions pour une partie.
- Aucun doublon ne doit apparaître dans une même partie.
- Tous les joueurs d'un même salon reçoivent le même tirage et le même ordre de questions.

Le maximum de 100 doit être configurable pour permettre une évolution ultérieure.

## 6.2 Réponses

Chaque question doit pouvoir contenir plusieurs réponses incorrectes potentielles.

Le moteur sélectionne quatre propositions :
- La bonne réponse.
- Trois mauvaises réponses tirées parmi les distracteurs disponibles.

L'ordre des quatre propositions est mélangé.

La bonne réponse doit toujours être présente.

## 6.3 Importation Excel

La première méthode de création des questionnaires sera un fichier Excel.

Colonnes envisagées :
- Identifiant.
- Question.
- Bonne réponse.
- Réponses incorrectes potentielles.
- Catégorie.
- Difficulté.
- Explication facultative.
- Image facultative.

Le jeu ne doit pas dépendre directement du format Excel.

Les questionnaires seront convertis dans un format structuré indépendant, par exemple JSON.

## 6.4 Évolution

Prévoir ultérieurement :
- Éditeur de questionnaires intégré.
- Création personnelle de questionnaires.
- Importation et exportation.
- Partage public ou privé.
- Bibliothèque communautaire.
- Gestion des catégories et difficultés.

# 7. Multijoueur

Le multijoueur est une fonctionnalité majeure de Tunnel Quiz.

Il est prévu dans l'architecture dès le départ, même si son développement intervient après la première version jouable.

## 7.1 Fonctionnement général

Tous les joueurs se trouvent dans la même salle et évoluent dans le même parcours.

Ils voient les mêmes questions et les mêmes portes.

Chaque joueur choisit librement sa réponse.

Les joueurs peuvent donc franchir des portes différentes selon leurs connaissances.

## 7.2 Règles

- Maximum initial : 8 joueurs par salon.
- Même banque de questions et même ordre pour tous.
- Même vitesse de défilement des questions.
- Déplacements indépendants.
- Personnages visibles simultanément.
- Les personnages peuvent se traverser.
- Aucune collision physique ne doit bloquer les joueurs.
- Les réponses sont enregistrées individuellement.
- Les scores sont indépendants.

## 7.3 Création de salons

Prévoir :
- Création d'un salon privé.
- Code d'invitation.
- Possibilité de rejoindre un salon.
- Gestion de l'hôte.
- Paramètres de partie configurables.

## 7.4 Fin de partie

Le podium apparaît lorsque tous les joueurs ont terminé.

Il présente les trois meilleurs joueurs :
- Position.
- Personnage personnalisé.
- Nombre de bonnes réponses.
- Score.

En cas d'égalité, le temps total de réponse départage les joueurs. Le plus rapide est classé devant.

## 7.5 Mode spectateur

Après avoir terminé ses questions, un joueur pourra éventuellement observer les autres participants.

Commandes souhaitées :
- Clic gauche : joueur suivant.
- Clic droit : joueur précédent.

La caméra suivra automatiquement le joueur observé.

Cette fonctionnalité est souhaitée si sa réalisation reste raisonnable.

Solution de secours pour la première version multijoueur : afficher « En attente des autres joueurs ».

## 7.6 Architecture réseau

Le serveur devra être la référence pour :
- Les questions.
- Les tirages.
- La validation des réponses.
- Les scores.
- L'état des parties.
- La progression générale.

Ne pas faire confiance uniquement au navigateur du joueur pour les résultats compétitifs.

Prévoir une architecture permettant la reconnexion après une déconnexion temporaire.

# 8. Bonus et objets

Les objets sont facultatifs.

Le joueur peut les récupérer ou les ignorer sans subir de pénalité.

Ils ne doivent jamais être nécessaires pour répondre aux questions.

## 8.1 Placement

Les objets peuvent être :
- Placés au sol.
- Placés sur les côtés du parcours.
- Placés en hauteur, nécessitant un saut.
- Positionnés de manière à encourager certains mouvements.

Après la récupération de certains objets, un petit boost de vitesse d'environ une seconde peut aider le joueur à retrouver sa trajectoire.

## 8.2 Bonus envisagés

Exemples :
- Bonus pause : arrête temporairement la progression des questions pendant 3 ou 5 secondes en solo.
- Bonus vitesse.
- Bonus échange : échange la position de deux joueurs en multijoueur fun.

Ces bonus sont des idées prévues, pas des fonctionnalités développées.

## 8.3 Configuration des objets

Les objets doivent être indépendants du système de déplacement et du système de quiz.

Chaque objet doit pouvoir posséder :
- Un identifiant.
- Un modèle 3D.
- Une animation.
- Un son.
- Un effet.
- Une durée.
- Une intensité.
- Des conditions de récupération.
- Les modes dans lesquels il est autorisé.

## 8.4 Activation dans les salons

Les bonus sont disponibles par défaut dans le mode Normal / Classique.

Ils peuvent être désactivés dans les paramètres d'un salon privé.

Un mode sérieux pourra proposer une expérience centrée sur les questions, sans bonus.

Le créateur du salon doit pouvoir choisir librement d'activer ou désactiver les objets.

# 9. Modes de jeu

## 9.1 Mode Normal / Classique

Mode principal.

- Quiz classique.
- Déplacements libres.
- Saut et dash.
- Objets et bonus facultatifs.
- Compétition basée sur les bonnes réponses.

Les bonus sont disponibles par défaut, mais le joueur n'est jamais obligé de les récupérer.

## 9.2 Mode sérieux

Variante personnalisable privilégiant les connaissances et la compétition sans objets ou bonus.

## 9.3 Mode Fun

Mode multijoueur pouvant intégrer des bonus et interactions supplémentaires.

## 9.4 Battle Royale

Fonctionnalité future.

Principe envisagé :
- Tous les joueurs commencent ensemble.
- Une mauvaise réponse entraîne une élimination.
- Une bonne réponse permet de continuer.
- Les questions s'enchaînent.
- Le dernier joueur restant gagne.

Ne pas développer ce mode dans la première version.

Prévoir uniquement une architecture permettant son ajout ultérieur.

# 10. Paramètres et personnalisation

Un futur menu Paramètres devra permettre :

## 10.1 Commandes

- Modifier les touches de déplacement.
- Modifier le saut.
- Modifier le dash.
- Détecter les conflits.
- Restaurer les commandes par défaut.
- Sauvegarder les préférences.

Prévoir ultérieurement les manettes.

## 10.2 Caméra

Caméra de type runner classique :
- Troisième personne.
- Position fixe par rapport au personnage.
- Suit automatiquement le joueur.
- Toujours orientée vers l'avant.
- Aucun contrôle manuel de rotation.

La distance et la hauteur pourront être ajustées pendant le développement.

## 10.3 Autres paramètres

Prévoir :
- Volume général.
- Musique.
- Effets sonores.
- Qualité graphique.
- Résolution et performances.
- Taille et contraste des textes.
- Accessibilité.

# 11. Architecture technique

## 11.1 Technologies

Technologies actuellement utilisées :
- Three.js : moteur 3D.
- JavaScript : logique du jeu.
- Vite : environnement de développement et compilation.
- Blender : création des assets 3D.
- GLB / glTF : format d'export des modèles.
- Git : gestion de versions.
- GitHub privé : sauvegarde distante.

Le choix des technologies réseau et serveur reste à définir avant le développement multijoueur.

## 11.2 Principes d'architecture

Le code doit être modulaire, propre et évolutif.

Chaque module doit avoir une responsabilité claire.

Éviter :
- Les fichiers monolithiques.
- Les dépendances croisées inutiles.
- Les valeurs importantes dispersées.
- Les systèmes de gameplay directement liés aux modèles 3D.
- Les règles de jeu codées en dur dans plusieurs fichiers.

Préférer :
- Des configurations centralisées.
- Des interfaces entre modules.
- Des systèmes indépendants.
- Des données structurées.
- Des composants réutilisables.
- Des tests indépendants.

Exemples :
- Modifier la puissance du dash ne doit pas nécessiter de modifier le quiz.
- Ajouter un bonus ne doit pas obliger à modifier le personnage.
- Changer la map ne doit pas casser les déplacements.
- Ajouter une skin ne doit pas modifier les performances.
- Ajouter un mode de jeu ne doit pas obliger à réécrire le moteur principal.

## 11.3 Organisation logique envisagée

Modules fonctionnels à développer progressivement :

- Core : cycle de vie et gestion générale du jeu.
- Player : déplacements, saut, dash et animations.
- Camera : suivi du personnage.
- Quiz : questions, réponses et validation.
- Scoring : points et classement.
- Items : objets et bonus.
- Environment : maps et décors.
- Multiplayer : salons et synchronisation.
- Customization : personnages et skins.
- UI : menus, paramètres et interfaces.
- Audio : musiques et effets sonores.
- Data : questionnaires et configurations.

Cette organisation est une cible architecturale. Elle ne signifie pas que tous ces modules existent déjà.

# 12. Organisation des dossiers

Structure actuellement envisagée :

Tunnel_Quizz/
- backups/
- blender/
  - projects/
  - exports/
  - scripts/
- docs/
- public/
  - models/
  - textures/
  - animations/
  - sounds/
- src/
  - game/
  - player/
  - quiz/
  - environment/
  - interface/
  - audio/
- index.html
- package.json
- package-lock.json
- .gitignore
- README.md
- AI_CONTEXT.md
- CHANGELOG.md
- HANDOFF.md

Cette structure pourra évoluer lorsque l'architecture réelle sera définie.

Ne pas créer inutilement des fichiers vides ou des modules prématurément.

# 13. Organisation du développement

Ordre de développement envisagé :

1. Vérification des fondations techniques et documentation.
2. Architecture du moteur et configuration centrale.
3. Prototype de déplacement.
4. Caméra et sensations de jeu.
5. Parcours, mur invisible et progression des questions.
6. Portes et validation des réponses.
7. Système de quiz et score.
8. Première expérience solo jouable.
9. Objets et bonus.
10. Création de la map Golden Hour.
11. Personnage définitif et animations.
12. Architecture et développement multijoueur.
13. Salons privés et classement.
14. Personnalisation et paramètres.
15. Importation Excel des questionnaires.
16. Optimisation et publication.

L'ordre pourra être ajusté selon les contraintes techniques, sans perdre les objectifs.

# 14. Règles de développement

Toute IA ou tout développeur doit respecter les règles suivantes :

1. Ne jamais supprimer une fonctionnalité existante sans validation.
2. Effectuer une sauvegarde Git avant chaque évolution importante.
3. Tester après chaque modification significative.
4. Documenter les décisions techniques.
5. Garder les performances du navigateur à l'esprit.
6. Éviter les fichiers trop volumineux.
7. Ne pas disperser les paramètres.
8. Ne pas développer des fonctionnalités futures prématurément.
9. Vérifier le code existant avant de le modifier.
10. Expliquer les modifications importantes.
11. Distinguer les fonctionnalités prévues, développées et testées.
12. Mettre à jour la documentation à chaque étape importante.

L'utilisateur est débutant en programmation et souhaite comprendre progressivement le développement.

Les commandes doivent être expliquées et les étapes doivent être guidées une par une.

Ne pas envoyer une longue série de commandes sans attendre les résultats intermédiaires.

# 15. Documentation obligatoire

Les quatre fichiers suivants doivent rester cohérents :

- README.md : présentation, installation et lancement.
- AI_CONTEXT.md : vision, règles, architecture et décisions.
- CHANGELOG.md : historique des modifications.
- HANDOFF.md : état du projet et consignes de reprise.

Lorsqu'une fonctionnalité évolue, mettre à jour les documents concernés.

Le contenu doit toujours refléter l'état réel du projet.

# 16. Transfert vers une autre IA

Toute nouvelle IA intervenant sur le projet doit :

1. Lire README.md.
2. Lire AI_CONTEXT.md.
3. Lire CHANGELOG.md.
4. Lire HANDOFF.md.
5. Examiner l'architecture réelle.
6. Examiner les fichiers de code concernés.
7. Consulter l'historique Git.
8. Identifier les fonctionnalités réellement présentes.
9. Confirmer sa compréhension avant toute modification importante.

Ne jamais supposer qu'une fonctionnalité existe uniquement parce qu'elle est décrite dans ce document.

# 17. État réel du projet

## Environnement

- Windows.
- Visual Studio Code installé.
- Git installé.
- Blender installé.
- Node.js installé.
- npm opérationnel.

## Technologies installées

- Vite 8.4.1.
- Three.js 0.187.0.
- JavaScript avec modules ES.

## Vérifications réalisées

- Projet Vite créé.
- Three.js installé.
- Scène 3D provisoire créée.
- Cube 3D animé affiché dans le navigateur.
- Éclairage fonctionnel.
- Adaptation à la taille de fenêtre présente.
- Serveur de développement lancé avec succès.
- Compilation de production réussie avec `npm run build`.

La compilation affiche actuellement un avertissement concernant la taille du bundle JavaScript, supérieur à 500 Ko. Ce point devra être optimisé ultérieurement.

## Git

- Dépôt Git local initialisé.
- Branche : master.
- Dépôt GitHub privé connecté.
- Premier commit initial effectué.
- `.gitignore` configuré pour exclure notamment `node_modules/`, `dist/` et `tunnel-temp/`.
- Les fichiers techniques récemment créés doivent encore être ajoutés à Git et sauvegardés sur GitHub.

## Code réellement développé

À ce stade, le code contient uniquement une scène Three.js de test avec un cube animé.

Aucun véritable système de déplacement, de quiz, de portes, de bonus ou de multijoueur n'est encore développé.

## Prochaine étape

- Terminer la mise à jour des quatre fichiers de documentation.
- Vérifier et nettoyer la structure du projet.
- Définir l'architecture technique réelle.
- Commencer le contrôleur du personnage.

---

**Principe directeur de Tunnel Quiz : construire un jeu simple à comprendre, agréable à contrôler, compétitif et entièrement évolutif.**