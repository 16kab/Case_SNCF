# État du projet

Dernière mise à jour : 2026-12-12, 14 h 45, heure lue à l'horloge (Pilote).

Ce fichier se lit en premier. Il dit où on en est, ce qui attend, et qui a la main. Le Pilote le met à jour à la fin de chaque tour ; il doit rester sur un écran.

## Où on en est

**Phase : exercice en cours, étape 1 (marques et audit).** Chrono lancé à 14 h 34 le 12/12 (`temps.md`). Dépôt git initialisé.

En cours :
- 2a est à son premier point d’arrêt (sources : design system WCS trouvé) et attend Alexis.
- 2b est à son deuxième point d’arrêt (référentiel et zones grises) et attend Alexis.
- 3 est à son point d’arrêt (classement de l’audit) et attend Alexis.

## Prochaine action

1. Attendre les messages de point d’arrêt de 2a, 2b et 3. À chacun : mettre la mémoire à jour, signaler à Alexis ce qui attend sa décision.
2. Quand l’audit et le design system SNCF sont validés : transmettre les dimensions de capture, puis donner le départ à l’agent 4 (phase A, effort xhigh à régler par Alexis).
3. Signaler à Alexis les moments à capturer à l’écran (D-022).

## Points ouverts (à trancher par Alexis)

| N° | Question | Recommandation du Pilote |
|---|---|---|
| O-20 | **2a attend** : sources SNCF à retenir ; déclinaison du design system WCS (groupe, voyageurs, holding, réseau) ; lancer ou non le relevé de sites (niveau 3) ; place d’Hexafret, qui a remplacé Fret SNCF en 2025. | Retenir WCS comme source principale, déclinaison « groupe » après comparaison rapide des quatre ; l’ancien kit métier pour l’intention et l’accessibilité ; niveau 3 limité à la police de repli et au logo ; garder l’identité SNCF comme le demande le brief et signaler Hexafret au jury |
| O-21 | **2b attend** (référentiel Artefact 3000) : polices de repli (les deux polices du site sont payantes) ; usage du logo ; usage du rouge déclaré mais jamais utilisé par le site ; autoriser la lecture du site du groupe (artefact.com). | Polices de repli libres proposées par 2b, sans embarquer de police payante ; pas de logo, une mention en texte ; rouge écarté ou réservé à de grands éléments non textuels ; autoriser la lecture du site du groupe |
| O-22 | **3 attend** (audit) : ordre du classement (cinq hésitations, `audit/RAPPORT.md` 3.1) ; dimensions de capture ; validation de `PRODUCT.md`. | Classement tel que proposé, en montant l’animation d’entrée (7) en 5 ; dimensions A ; valider `PRODUCT.md` après lecture |
| O-23 | À poser avant la conception : données à ajouter (client, heure d’arrêt, client prévenu, valeurs de la veille) ; seuils de contraste et de taille de cible pour le soleil et les gants. | Sera proposé par l’agent 4 en phase A |
| O-15 | Mise en ligne en un seul projet Vercel depuis la racine (D-026, pris par le Pilote au titre de D-025) : confirmé ? | Oui |
| O-17 | Séparation entre ce que la marque fournit (`brand/`) et les extensions pour l’outil métier (`design/extensions.css`) : confirmée ? | Oui |

## Équipe

| Agent | Modèle · effort | Fiche | Statut |
|---|---|---|---|
| 1. Pilote | Fable 5.2 · high | `agents/1-pilote.md` | Actif |
| 2a. Référent marque SNCF | Opus 5.5 · high | `agents/2a-marque-sncf.md` | **Point d’arrêt 1 atteint à 14 h 39, attend Alexis** |
| 2b. Référent marque Artefact 3000 | Opus 5.5 · medium | `agents/2b-marque-artefact3000.md` | **Point d’arrêt 2 atteint à 14 h 43 (référentiel), attend Alexis** |
| 3. Auditeur | Fable 5.2 · high | `agents/3-auditeur.md` | **Point d’arrêt atteint à 14 h 46 (classement), attend Alexis** |
| 4. Concepteur-intégrateur | Fable 5.2 · xhigh puis high | `agents/4-concepteur-integrateur.md` | Rôle confirmé ; attend le design system SNCF et l’audit validés |
| 5. Contrôleur | Opus 5.5 · high | `agents/5-controleur.md` | Rôle confirmé ; attend 4 |
| 6. Intégrateur des rendus | Opus 5.5 · high | `agents/6-integrateur-rendus.md` | Rôle confirmé ; attend le design system Artefact 3000, l’audit et la conception validés |

## Points d'arrêt prévus

1. Référentiels de marque, puis design systems (2a, 2b) — non atteint
2. Classement de l'audit (3) — non atteint
3. Conception : device, hiérarchie, supprimé / ajouté (4, phase A) — non atteint
4. Page construite, après contrôle (4 et 5) — non atteint
5. Rendus finaux et déploiements (6, Pilote) — non atteint

## Repères

- Dépôt : https://github.com/16kab/Case_SNCF (public, D-024 et D-027). taste-skill n'y va pas (D-013).
- Vercel : CLI installée et connectée. Un seul projet, déployé depuis la racine : `/refonte/` et `/rendus/` (D-026). Page refondue : mention « exercice fictif, non affilié à SNCF », pas d'indexation (D-012).
- GitHub CLI (`gh`) et Python : non installés.
- Communication : messages directs entre sessions autorisés, rapport au Pilote, décisions par Alexis (D-018). Noms des sessions : Référent marque SNCF, Référent marque Artefact, Auditeur, Concepteur-intégrateur, Contrôleur, Intégrateur des rendus.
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
