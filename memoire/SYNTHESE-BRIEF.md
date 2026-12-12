# Synthèse du brief

Résumé de `case/brief.md` (qui fait foi), suivi de ce que nous en avons décidé. Mise à jour par le Pilote à chaque décision de fond.

## Le brief en bref

**Contexte.** Une entité fret du groupe SNCF pilote une cinquantaine de trains de marchandises par jour dans l'ouest de la France. Artefact refond ses outils internes. Un développeur a généré en une après-midi, avec une IA, un prototype de la page d'accueil de l'outil « Tableau de marche ». Il fonctionne, mais il n'est pas pensé pour ses utilisateurs et ignore l'identité SNCF. Le case est fictif.

**La cible.** Les régulateurs et régulatrices de circulation.
- En salle de régulation : écran 24″.
- En gare de triage : tablette 11″, dehors, avec des gants, au soleil.
- Ils ouvrent la page d'accueil 30 à 40 fois par jour.

**Ce qu'ils demandent** (entretiens) :
1. Savoir en cinq secondes ce qui ne va pas ; le reste ne les intéresse pas.
2. Savoir si c'est pire qu'hier ; ils ne lisent pas les camemberts.
3. Pouvoir agir sur la tablette en extérieur ; aujourd'hui ils n'y arrivent pas.
4. Être aidés à prévenir le client dans l'heure quand un train est arrêté ; aujourd'hui c'est fait de tête.

**L'objectif.** Trois choses : auditer le prototype ; refondre une seule page (l'accueil) dans l'identité SNCF, pour ces usages ; justifier chaque choix.

**Les contraintes.**
- Claude Code imposé : le jury veut voir comment l'outil est dirigé.
- Aucune charte SNCF fournie : constituer le référentiel fait partie de l'exercice, sources à l'appui. L'IA croit connaître la marque ; il faut montrer comment on l'a empêchée de revenir à ses réflexes.
- L'identité SNCF est surtout grand public : il faut la traduire pour un outil métier dense et expliquer les arbitrages là où elle ne dit rien.
- Pas de back-end. Les données peuvent être modifiées si on le signale.
- 4 heures conseillées, 5 au maximum ; le volume n'est pas valorisé. 5 jours pour rendre.

**Les livrables.**
| Livrable | Attendu | Format |
|---|---|---|
| Audit & recos | Problèmes classés ; ce qui est supprimé, ajouté, et pourquoi | PDF ou page web, 2 pages max |
| Page refondue | Device au choix, à justifier | Libre |
| Configuration IA / process | Instructions, tokens, prompts clés, captures ; aussi ce qui n'a pas marché | Fichiers bruts |

**La restitution.** 45 minutes : 15 de présentation, 20 de questions, 10 de modification en direct avec l'outil, écran partagé.

**Ce que le jury regarde.**
1. La pertinence de l'audit : a-t-on vu ce qui compte pour les utilisateurs ?
2. L'appropriation de la marque : la lettre et l'esprit, y compris là où elle ne dit rien.
3. La maîtrise de l'outil : dirigé ou subi ?
4. La clarté du raisonnement : chaque décision s'explique.

## Ce que nous en avons décidé

Chaque ligne renvoie au registre (`decisions.md`).

| Ce que dit le brief | Notre décision | Réf. |
|---|---|---|
| « Le dirigez-vous, ou le subissez-vous ? » | Alexis voit et tranche chaque résultat ; les agents s'arrêtent à chaque point ouvert | D-009 |
| L'IA « croit » connaître SNCF | Aucune valeur de marque sans source ; un agent dédié, sans skill de design, qui écrit d'abord ce qu'il croit savoir puis le confronte aux sources | D-005, `CLAUDE.md` règle 2 |
| Configuration IA à rendre, échecs compris | Tout tient dans le dossier du projet : `CLAUDE.md`, `agents/`, `memoire/` ; un fichier dédié à ce qui n'a pas marché | D-001 |
| Le volume n'est pas valorisé | Un rôle unique par skill ; taste-skill écartée ; pas de skill ajoutée par popularité | D-001, D-002, D-011 |
| 4 à 5 heures | Préparation hors chrono, dite au jury ; chrono et git au signal d'Alexis ; la recherche sur la DA Artefact 3000 compte dans le temps | D-006, D-010, D-014 |
| Audit et refonte | Audit et construction confiés à deux agents distincts, plus un contrôleur sur un autre modèle | D-005 |
| Format libre pour la page | Page livrée sur Vercel, avec mention « exercice fictif, non affilié à SNCF » et sans indexation | D-008, D-012 |
| Audit en PDF ou page web | Rendus en pages web à la DA d'Artefact 3000, sur Vercel, signés Alexis | D-008 |
| Tablette au soleil, avec des gants | Skill `color-expert` ajoutée pour mesurer les contrastes ; l'usage réel prime sur les règles des skills | D-011 |

## Ce qui reste à décider (le fond du case)

Rien n'est encore tranché sur le design lui-même. Ces décisions viendront aux points d'arrêt, sur proposition des agents :

- Les sources de marque SNCF retenues, et les arbitrages là où la marque ne dit rien.
- Le classement des problèmes de l'audit.
- Le device de référence, à justifier.
- Ce qui est supprimé, ajouté, conservé sur la page.
- Les modifications de données, à signaler.
- Les choix techniques de la page.
