# État du projet

Dernière mise à jour : 2026-12-12, 15 h 53, heure lue à l'horloge (Pilote).

Ce fichier se lit en premier. Il dit où on en est, ce qui attend, et qui a la main. Le Pilote le met à jour à la fin de chaque tour ; il doit rester sur un écran.

## Où on en est

**Phase : exercice en cours. Audit, structure et les deux marques sont validés ; construction et rendus en cours.** Chrono lancé à 14 h 34 le 12/12 (`temps.md`).

En cours :
- 2a termine le design system SNCF sur WCS « SNCF Groupe » (`tokens.css`, `design-system.md`, `specimen.html`), depuis 15 h 52 (D-053).
- 2b a terminé (design system Artefact 3000 validé, D-046).
- 6 a passé son point d'arrêt 1 à 15 h 48 (page 1 de l'audit montée) et continue sur la page 2 ; onze points de forme attendent Alexis (O-28).
- 3 a terminé : audit validé par Alexis (D-036).
- 4 construit la page et prépare son point 5 (statuts, soleil, gants) depuis 15 h 52. Alexis doit passer l'effort à high dans sa session.

## Prochaine action

1. Attendre les messages de point d’arrêt de 2a, 2b et 3. À chacun : mettre la mémoire à jour, signaler à Alexis ce qui attend sa décision.
2. Quand le design system SNCF est validé : prévenir l'agent 4, qui pourra traiter les zones grises de la marque et le rendu visuel. Rappeler à Alexis de repasser l'effort à high pour la phase B.
3. Signaler à Alexis les moments à capturer à l’écran (D-022).

## Points ouverts (à trancher par Alexis)

| N° | Question | Recommandation du Pilote |
|---|---|---|
| O-20 | Tranché (D-053) : marque SNCF = WCS « SNCF Groupe », bleu `#003865`, référentiel validé ; valeurs de RLE non retenues. Lecture du Pilote sur la portée à confirmer par Alexis. Reste : le design system de 2a à valider à sa remise. | Valider le spécimen après survol des éléments |
| O-21 | Tranché (D-035) : la police est servie par le site Vercel, les fichiers restent hors du dépôt git. Reste à vérifier au déploiement que les cinq fichiers répondent bien en ligne. | — |
| O-24 | Tranché (D-039) : cinq ajouts à la convention, dans `CLAUDE.md`. | — |
| O-22 | Tranché (D-036) : classement validé (l'animation d'entrée reste au rang 7), dimensions de capture validées, `PRODUCT.md` validé. | — |
| O-23 | **À venir chez l'agent 4** : données à ajouter (client, heure d'arrêt, client prévenu, valeurs de la veille) ; seuils de contraste et de taille de cible pour le soleil et les gants. | Proposés par l'agent 4 en phase A |
| O-25 | Tranché (D-043) : « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne « Case de recrutement, document non officiel ». | — |
| O-27 | Tranché (D-046) : design system Artefact 3000 validé, survols seulement. | — |
| O-28 | **6 attend** (`rendus/RAPPORT.md`, rubrique 3 ; `rendus/audit.html`). R-0 plan du site ; R-1 liste numérotée ou tableau ; R-2 gravité par étiquette sans couleur ; R-3 colonne de lecture ; R-4 espace entre sections ; R-5 traits ; R-6 impression (papier blanc, corps 9 pt) ; R-7 verbatims en italique gris ; R-8 signature en Neue Montreal ; R-9 **textes condensés à relire par Alexis** ; R-10 une ligne sur ce que le prototype fait correctement. | Suivre l'agent 6 sur R-0 à R-8 et R-10. R-9 : relecture par Alexis. Réserve : 9 pt à l'impression est petit, à revoir une fois la page 2 remplie. |
| O-29 | Rendus : page de lecture des fichiers `.md` à la DA (D-054), demandée à l'agent 6 après la page 2 de l'audit. | À contrôler sur `ce-qui-na-pas-marche.md` et `decisions.md`, ordinateur et téléphone |
| O-26 | Structure validée (D-049), T-8a tranché (D-052). À venir : le point 5 de l'agent 4 (statuts du métier, contraste en plein soleil, cibles avec des gants, extensions `--metier-`). | À voir à la remise |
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
| 6. Intégrateur des rendus | Opus 5.5 · high | `agents/6-integrateur-rendus.md` | Point d'arrêt 1 passé à 15 h 48 ; monte la page 2 de l'audit ; attend Alexis sur la forme |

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
