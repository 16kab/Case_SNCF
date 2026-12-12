# État du projet

Dernière mise à jour : 2026-12-12, 15 h 20, heure lue à l'horloge (Pilote).

Ce fichier se lit en premier. Il dit où on en est, ce qui attend, et qui a la main. Le Pilote le met à jour à la fin de chaque tour ; il doit rester sur un écran.

## Où on en est

**Phase : exercice en cours, fin de l'étape 1 (marques) et début de l'étape 2 (conception).** Chrono lancé à 14 h 34 le 12/12 (`temps.md`). Audit validé à 15 h 10.

En cours :
- 2a est à son deuxième point d'arrêt (référentiel et zones grises) et attend Alexis : validation du référentiel, police, logo, icônes.
- 2b est à son troisième point d'arrêt (design system : `tokens.css`, `design-system.md`, `specimen.html`, `logo.svg`, `RAPPORT.md`) et attend la validation d'Alexis. Le spécimen n'a pas été contrôlé à l'œil dans un navigateur.
- 3 a terminé : audit validé par Alexis (D-036).
- 4 est à son point d'arrêt (structure de la page) depuis 15 h 19 : treize points à trancher, présentés à Alexis par le Pilote (O-26). Il attend aussi le design system SNCF pour le point 5 et le rendu visuel.

## Prochaine action

1. Attendre les messages de point d’arrêt de 2a, 2b et 3. À chacun : mettre la mémoire à jour, signaler à Alexis ce qui attend sa décision.
2. Quand le design system SNCF est validé : prévenir l'agent 4, qui pourra traiter les zones grises de la marque et le rendu visuel. Rappeler à Alexis de repasser l'effort à high pour la phase B.
3. Signaler à Alexis les moments à capturer à l’écran (D-022).

## Points ouverts (à trancher par Alexis)

| N° | Question | Recommandation du Pilote |
|---|---|---|
| O-20 | **2a attend** (point d'arrêt 2). Tranché : base WCS, déclinaison « SNCF Groupe », Rail Logistics Europe documentée sans être appliquée (D-032). Reste : valider `brand/sncf/referentiel.md` ; police ; logo ; icônes ; et confirmer les sources retenues et le relevé dans le code des sites, sur lesquels 2a a suivi ses propres recommandations faute de réponse explicite. | Suivre 2a : Avenir en premier choix sans fournir les fichiers, avec la pile de repli de WCS ; logo du dépôt WCS avec la mention « exercice fictif » ; Material Icons. Confirmer les sources d'un mot. |
| O-21 | Tranché (D-035) : la police est servie par le site Vercel, les fichiers restent hors du dépôt git. Reste à vérifier au déploiement que les cinq fichiers répondent bien en ligne. | — |
| O-24 | **2b propose** cinq ajouts à la convention des variables de `CLAUDE.md` (`brand/artefact3000/design-system.md`, § 4) : `--couleur-texte-inverse`, `--couleur-bordure-forte`, `--graisse-*`, `--interligne-*`, tailles nommées par usage (`--taille-titre-1`, `--taille-texte`). | Accepter les cinq, et les donner aussi à 2a avant qu'il écrive ses variables, pour que les deux marques gardent la même logique. Le Pilote reporte dans `CLAUDE.md` après accord. |
| O-22 | Tranché (D-036) : classement validé (l'animation d'entrée reste au rang 7), dimensions de capture validées, `PRODUCT.md` validé. | — |
| O-23 | **À venir chez l'agent 4** : données à ajouter (client, heure d'arrêt, client prévenu, valeurs de la veille) ; seuils de contraste et de taille de cible pour le soleil et les gants. | Proposés par l'agent 4 en phase A |
| O-25 | Posture des rendus : Alexis se présente comme un salarié d'Artefact 3000 travaillant pour SNCF (son message de 15 h 11). La fiche 2b demandait l'inverse : des rendus signés Alexis, qui ne passent pas pour une publication du studio. À préciser avec l'agent 6 : en-tête, logo, mention d'auteur. | Logo Artefact 3000 en en-tête et ton d'un livrable d'agence, avec le nom d'Alexis comme auteur et une ligne « exercice de recrutement » en pied de page |
| O-26 | **4 attend** (structure de la page) : treize points, T-1 à T-5a, dans `design/RAPPORT.md`. Device de référence, ordre des blocs, bilan supprimé / ajouté / conservé, onze modifications de `data.js`, choix techniques. | Suivre l'agent 4 sur les treize (option A ou « valider »). À regarder de près : T-1 (tablette paysage en référence), T-4 et T-4a (données inventées, un train dont le statut change). |
| O-15 | Mise en ligne en un seul projet Vercel depuis la racine (D-026, pris par le Pilote au titre de D-025) : confirmé ? | Oui |
| O-17 | Séparation entre ce que la marque fournit (`brand/`) et les extensions pour l’outil métier (`design/extensions.css`) : confirmée ? | Oui |

## Équipe

| Agent | Modèle · effort | Fiche | Statut |
|---|---|---|---|
| 1. Pilote | Fable 5.2 · high | `agents/1-pilote.md` | Actif |
| 2a. Référent marque SNCF | Opus 5.5 · high | `agents/2a-marque-sncf.md` | **Point d'arrêt 2 atteint à 14 h 57 (référentiel, zones grises), attend Alexis** |
| 2b. Référent marque Artefact 3000 | Opus 5.5 · medium | `agents/2b-marque-artefact3000.md` | **Point d'arrêt 3 atteint à 15 h 10 (design system), attend Alexis** |
| 3. Auditeur | Fable 5.2 · high | `agents/3-auditeur.md` | Terminé : audit validé à 15 h 10 (D-036) |
| 4. Concepteur-intégrateur | Fable 5.2 · xhigh puis high | `agents/4-concepteur-integrateur.md` | **Point d'arrêt atteint à 15 h 19 (structure), attend Alexis** ; attend aussi le design system SNCF |
| 5. Contrôleur | Opus 5.5 · high | `agents/5-controleur.md` | Rôle confirmé ; attend 4 |
| 6. Intégrateur des rendus | Opus 5.5 · high | `agents/6-integrateur-rendus.md` | Rôle confirmé ; attend le design system Artefact 3000, l’audit et la conception validés |

## Points d'arrêt prévus

1. Référentiels de marque, puis design systems (2a, 2b) — Artefact 3000 : design system remis à 15 h 10, à valider ; SNCF : référentiel à valider, design system à faire
2. Classement de l'audit (3) — validé à 15 h 10
3. Conception : device, hiérarchie, supprimé / ajouté (4, phase A) — structure remise à 15 h 19, à trancher ; zones grises de la marque à venir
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
