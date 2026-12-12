# État du projet

Dernière mise à jour : 2026-12-12, 16 h 03, heure lue à l'horloge (Pilote).

Ce fichier se lit en premier. Il dit où on en est, ce qui attend, et qui a la main. Le Pilote le met à jour à la fin de chaque tour ; il doit rester sur un écran.

## Où on en est

**Phase : exercice en cours. Audit, structure et les deux marques sont validés ; construction et rendus en cours.** Chrono lancé à 14 h 34 le 12/12 (`temps.md`).

En cours :
- 2a termine le design system SNCF sur WCS « SNCF Groupe » (`tokens.css`, `design-system.md`, `specimen.html`), depuis 15 h 52 (D-053).
- 2b a terminé (design system Artefact 3000 validé, D-046).
- 6 a repris la tête de l'audit (15 h 57) et fait maintenant la page de lecture des `.md`, puis la page d'entrée et le Process.
- 3 a terminé : audit validé par Alexis (D-036).
- 4 construit la page et prépare son point 5 (statuts, soleil, gants) depuis 15 h 52. Alexis doit passer l'effort à high dans sa session.

## Prochaine action

1. Attendre les messages de point d’arrêt de 2a, 2b et 3. À chacun : mettre la mémoire à jour, signaler à Alexis ce qui attend sa décision.
2. Quand le design system SNCF est validé : prévenir l'agent 4, qui pourra traiter les zones grises de la marque et le rendu visuel. Rappeler à Alexis de repasser l'effort à high pour la phase B.
3. Signaler à Alexis les moments à capturer à l’écran (D-022).

## Points ouverts (à trancher par Alexis)

| N° | Question | Recommandation du Pilote |
|---|---|---|
| O-20 | Marque SNCF tranchée (D-053). **À valider : le design system livré par 2a** (`brand/sncf/design-system.md`, `specimen.html`) et une troisième série de rôles hors convention (`--couleur-champ-*`, `--couleur-tableau-*`, `--bordure-style-*`, `--taille-champ-*`). Présenté à Alexis à 16 h 03. | Valider les deux ; le rôle de fond du bandeau suit la réponse à Z-8 |
| O-21 | Tranché (D-035) : la police est servie par le site Vercel, les fichiers restent hors du dépôt git. Reste à vérifier au déploiement que les cinq fichiers répondent bien en ligne. | — |
| O-24 | Tranché (D-039) : cinq ajouts à la convention, dans `CLAUDE.md`. | — |
| O-22 | Tranché (D-036) : classement validé (l'animation d'entrée reste au rang 7), dimensions de capture validées, `PRODUCT.md` validé. | — |
| O-23 | **À venir chez l'agent 4** : données à ajouter (client, heure d'arrêt, client prévenu, valeurs de la veille) ; seuils de contraste et de taille de cible pour le soleil et les gants. | Proposés par l'agent 4 en phase A |
| O-25 | Tranché (D-043) : « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne « Case de recrutement, document non officiel ». | — |
| O-27 | Tranché (D-046) : design system Artefact 3000 validé, survols seulement. | — |
| O-28 | Tranché (D-056, D-057) : plaintes d'abord, rangées par rang ; repères 1 à 4 sans légende ; plus d'espace sous la bande ; problèmes 9 et 10 échangés dans l'audit, les rendus et la conception. **En cours** chez l'agent 6, l'Auditeur et l'agent 4. Reste la relecture par Alexis des textes condensés (liste dans `rendus/RAPPORT.md`). | Contrôler la capture de la tête refaite et les renvois P9 / P10 |
| O-29 | Fait : page de lecture des fichiers `.md` (`rendus/lire.html`), contrôlée à 1440 px sur `ce-qui-na-pas-marche.md`. Non regardé : 390 px, écrans de refus. À vérifier en ligne après déploiement. | — |
| O-26 | **À trancher : point 5 de l'agent 4, Z-1 à Z-8** (`design/RAPPORT.md` § 3) : statuts du métier, vert et ambre, soleil, gants, densité, tableau, focus, bandeau blanc ou bleu. Présenté à Alexis à 16 h 01. | Suivre l'agent 4 sur tout, avec une réserve à vérifier sur le premier écran pour les cibles de 80 px (Z-4) |
| O-15 | Mise en ligne en un seul projet Vercel depuis la racine (D-026, pris par le Pilote au titre de D-025) : confirmé ? | Oui |
| O-17 | Séparation entre ce que la marque fournit (`brand/`) et les extensions pour l’outil métier (`design/extensions.css`) : confirmée ? | Oui |

## Équipe

| Agent | Modèle · effort | Fiche | Statut |
|---|---|---|---|
| 1. Pilote | Fable 5.2 · high | `agents/1-pilote.md` | Actif |
| 2a. Référent marque SNCF | Opus 5.5 · high | `agents/2a-marque-sncf.md` | Référentiel validé à 15 h 52 ; termine le design system |
| 2b. Référent marque Artefact 3000 | Opus 5.5 · medium | `agents/2b-marque-artefact3000.md` | Terminé à 15 h 42 ; disponible pour les questions de fait de l'agent 6 |
| 3. Auditeur | Fable 5.2 · high | `agents/3-auditeur.md` | Terminé : audit validé à 15 h 10 (D-036) |
| 4. Concepteur-intégrateur | Fable 5.2 · xhigh puis high | `agents/4-concepteur-integrateur.md` | Construit la page ; point 5 (zones grises) ouvert à 15 h 52 |
| 5. Contrôleur | Opus 5.5 · high | `agents/5-controleur.md` | Rôle confirmé ; attend 4 |
| 6. Intégrateur des rendus | Opus 5.5 · high | `agents/6-integrateur-rendus.md` | Reprend l'audit (visuel), puis page de lecture des `.md`, depuis 15 h 54 |

## Points d'arrêt prévus

1. Référentiels de marque, puis design systems (2a, 2b) — Artefact 3000 validé à 15 h 42 ; SNCF : référentiel validé à 15 h 52, design system en cours
2. Classement de l'audit (3) — validé à 15 h 10
3. Conception : device, hiérarchie, supprimé / ajouté (4, phase A) — structure validée à 15 h 44 (D-049) ; zones grises de la marque à venir
4. Page construite, après contrôle (4 et 5) — non atteint
5. Rendus finaux et déploiements (6, Pilote) — non atteint

## Repères

- Dépôt : https://github.com/16kab/Case_SNCF (public, D-024 et D-027). taste-skill n'y va pas (D-013).
- Vercel : CLI installée et connectée. Un seul projet, déployé depuis la racine : `/refonte/` et `/rendus/` (D-026). Page refondue : mention « exercice fictif, non affilié à SNCF », pas d'indexation (D-012). **Déployer par la CLI depuis le poste, jamais par l'intégration GitHub** : les fichiers de la police sont servis par le site mais absents du dépôt (D-033, D-035). Après déploiement, vérifier qu'un fichier de `brand/artefact3000/polices/` répond.
- Dimensions de capture validées (D-036) : 1920 × 1080, 1194 × 834, 834 × 1194. Script : `audit/outils/captures-et-mesures.mjs`.
- GitHub CLI (`gh`) et Python : non installés.
- Communication : messages directs entre sessions autorisés, rapport au Pilote (D-018). **Alexis tranche dans la session du Pilote** (D-038) : le Pilote regroupe les points des agents, les présente, puis relaie la réponse mot pour mot. Noms des sessions : Référent marque SNCF, Référent marque Artefact, Auditeur, Concepteur-intégrateur, Contrôleur, Intégrateur des rendus.
- Captures des échanges : prises par Alexis, dans `memoire/captures/` (D-022). Le Pilote signale les moments.
- Temps : 4 h conseillées, 5 h maximum. Repère : marques et audit 60 min, conception 45, construction 75, contrôle 30, rendus 45 (D-023). La préparation ne compte pas (D-006) ; la recherche sur la DA Artefact 3000 compte (D-014).
- Envoi au jury : le plus rapidement possible, pas de date fixée (D-015).
- Restitution : 45 min, dont 10 min de modification en direct (une seule session, Fable 5.2, effort medium).

## Les autres fichiers de ce dossier

- `SYNTHESE-BRIEF.md` — le brief résumé, la cible, l'objectif, et ce que nous en avons décidé.
- `decisions.md` — registre de tout ce qui a été tranché, et par qui.
- `journal.md` — ce qui a été fait, dans l'ordre.
- `ce-qui-na-pas-marche.md` — impasses et corrections (demandé par le brief).
- `prompts.md` — consignes d'Alexis, mot pour mot.
- `temps.md` — chrono, créé au démarrage.
