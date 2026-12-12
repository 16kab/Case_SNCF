# État du projet

Dernière mise à jour : 2026-12-12, 18 h 13, heure lue à l'horloge (Pilote). En attente d'Alexis : autorisation de lire le fichier d'icône sur images.prismic.io (2b), pages qui portent l'icône.

Ce fichier se lit en premier. Il dit où on en est, ce qui attend, et qui a la main. Le Pilote le met à jour à la fin de chaque tour ; il doit rester sur un écran.

## Où on en est

**Phase : exercice terminé le 12/12 à 17 h 55, en 3 h 21. Le site est en ligne sur `https://casesncf.vercel.app`.** Après la fin, deux retouches de présentation demandées par Alexis, hors chrono (D-085) : la durée dans les titres de l'accueil et de l'audit (faite), l'icône d'onglet d'Artefact 3000 (en attente d'une autorisation pour 2b). Chrono : `temps.md`.

- Page refondue validée par Alexis (D-079 ; portrait, D-080), contrôlée deux fois (`controle/rapport-1.md`, `rapport-2.md`).
- Rendus relus par Alexis : audit en langage clair sur 2 pages avec son verdict en tête (D-075 à D-078, D-082), Process (84 décisions dont 9 du Pilote, 39 prompts, 12 changements de direction).
- Entrée « Analyse » au menu (D-083) et passe finale de cohérence (D-084) : `audit/coherence-finale.md`, `controle/rapport-3.md`, écarts corrigés par leurs propriétaires. Limite : passe faite par recherche de mots, sans relecture suivie.
- Mise en ligne (D-081) : projet Vercel `case_sncf` (avec un tiret bas ; l'adresse, elle, s'écrit `casesncf`). Les déploiements par GitHub sont coupés dans `vercel.json` : le dépôt ne contient pas les polices. Toute mise à jour du site se fait par `vercel deploy --prod` depuis ce poste, dossier lié au projet `case_sncf`.
- Non vérifié par personne : vraie tablette, soleil, gants, lecteur d'écran, ouverture réelle du téléphone et du mail, trois trains arrêtés au premier écran.

## Prochaine action

1. Rien ne bouge sans une demande d'Alexis. Après toute modification : commit, puis envoi par la CLI, puis vérifier en ligne qu'une police répond.
2. Restitution, à préparer par Alexis avant l'entretien : 45 minutes dont 10 de modification en direct. Avant de montrer la page : « Réinitialiser la démonstration » ; `?heure=11:48` ou `?heure=12:32` pour choisir le moment.
3. À dire en restitution : les limites ci-dessus ; la légende retirée (le problème 6 n'a plus de réponse à l'écran sur les définitions) ; « Délai dépassé » à 5,96:1 ; le bleu de la marque repose sur le design system WCS seul.

## Points ouverts (tous clos au 12/12 à 17 h 55)

| N° | Question | Recommandation du Pilote |
|---|---|---|
| O-20 | Clos : marque SNCF, design system et troisième série de rôles validés (D-053, D-060, D-061) ; bandeau blanc dans `tokens.css` (D-059). | — |
| O-21 | Clos : la police est servie par le site (D-035), vérifié en ligne le 12/12 à 17 h 35 ; les fichiers restent hors du dépôt git ; le fichier de licence n'est pas servi. | — |
| O-24 | Tranché (D-039) : cinq ajouts à la convention, dans `CLAUDE.md`. | — |
| O-22 | Tranché (D-036) : classement validé (l'animation d'entrée reste au rang 7), dimensions de capture validées, `PRODUCT.md` validé. Rangs 9 et 10 échangés depuis (D-057). | — |
| O-23 | Tranché : données ajoutées et client du train (D-047, D-049) ; seuils pour le soleil et les gants (D-058). | — |
| O-25 | Tranché (D-043) : « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne « Case de recrutement, document non officiel ». | — |
| O-27 | Tranché (D-046) : design system Artefact 3000 validé, survols seulement. | — |
| O-28 | **Rendus : clos.** Audit en langage clair sur 2 pages A4 (mesure de l'agent 6), verdict d'Alexis en tête, Process recompté, relus par Alexis, en ligne. Non regardé par le Pilote : les versions à 390 px et l'impression elle-même. | — |
| O-31 | **Contrôle : clos.** Rapport 1 tranché (D-073 : M1 option B, m1, m4 ; D-074 : M2 option A ; D-072 : m5). Rapport 2 : unslop et impeccable faits, corrections N1 à N4 appliquées, mesures sur la page stable conformes. Non fait : trois trains arrêtés au premier écran, parcours de contact en portrait, lecteur d'écran réel. |
| O-30 | **Passe de cohérence : close** (D-065). 80 écarts relevés par l'Auditeur, corrigés par chaque propriétaire. Pas de seconde passe après les retouches de 17 h à 17 h 41 : un écart de chiffres reste possible entre fichiers. | — |
| O-29 | Fait : page de lecture des fichiers `.md` (`rendus/lire.html`), contrôlée à 1440 px sur `ce-qui-na-pas-marche.md`. Non regardé : 390 px, écrans de refus. À vérifier en ligne après déploiement. | — |
| O-26 | **Page : validée par Alexis à 17 h 17 (D-079).** Restent non vérifiés : vraie tablette, soleil, gants, lecteur d'écran, ouverture réelle du téléphone et du mail. Écarts assumés : légende retirée (le problème 6 n'a plus de réponse à l'écran sur les définitions), « Délai dépassé » à 5,96:1. |
| O-15 | Clos (D-081) : un seul projet Vercel, `case_sncf`, créé par Alexis, déployé par la CLI depuis le poste ; déploiements par GitHub coupés dans `vercel.json`. Vérifié en ligne : polices, pages de lecture, `/.claude/skills-provenance.md`, redirection, en-tête `noindex`. | — |
| O-17 | Clos : la séparation entre la marque (`brand/`) et les extensions de l'outil métier (`design/extensions.css`) est en place ; Alexis a validé le design system SNCF (D-060) et les zones grises (D-058) sur cette base. | — |

## Équipe

| Agent | Modèle · effort | Fiche | Statut |
|---|---|---|---|
| 1. Pilote | Fable 5.2 · high | `agents/1-pilote.md` | Actif |
| 2a. Référent marque SNCF | Opus 5.5 · high | `agents/2a-marque-sncf.md` | Terminé : design system validé (D-060), bandeau et pied alignés sur les composants (D-059, D-074), rôle de surface inverse ajouté (D-072) |
| 2b. Référent marque Artefact 3000 | Opus 5.5 · medium | `agents/2b-marque-artefact3000.md` | Terminé à 15 h 42 (D-046) |
| 3. Auditeur | Fable 5.2 · high | `agents/3-auditeur.md` | Terminé : audit (D-036, D-057), verdict d'Alexis et langage clair (D-075, D-076, D-082), deux passes de cohérence (D-065, puis la passe finale, `audit/coherence-finale.md`) |
| 4. Concepteur-intégrateur | Fable 5.2 · xhigh puis high | `agents/4-concepteur-integrateur.md` | Terminé : page validée à 17 h 17 (D-079), portrait (D-080), entrée « Analyse » (D-083) |
| 5. Contrôleur | Opus 5.5 · high | `agents/5-controleur.md` | Terminé : rapports 1 et 2 (page), rapport 3 (passe finale sur les rendus et le site en ligne) |
| 6. Intégrateur des rendus | Opus 5.5 · high | `agents/6-integrateur-rendus.md` | Terminé : audit, entrée, lecture et Process en ligne ; dernier recomptage à la clôture |

## Points d'arrêt prévus

1. Référentiels de marque, puis design systems (2a, 2b) — Artefact 3000 validé à 15 h 42 (D-046) ; SNCF : référentiel à 15 h 52 (D-053), design system à 16 h 06 (D-060)
2. Classement de l'audit (3) — validé à 15 h 10 (D-036), rangs 9 et 10 échangés à 16 h 00 (D-057)
3. Conception : device, hiérarchie, supprimé / ajouté (4, phase A) — structure validée à 15 h 44 (D-049) ; zones grises validées à 16 h 05 (D-058)
4. Page construite, après contrôle (4 et 5) — page livrée à 16 h 12, deux tours de retouches (D-064, D-066), contrôlée à 16 h 53 et 17 h 15, validée à 17 h 17 (D-079), rouverte pour le portrait (D-080) et l'entrée « Analyse » (D-083)
5. Rendus finaux et déploiements (6, Pilote) — rendus relus par Alexis, en ligne à 17 h 35 (D-081) ; passe finale demandée à 17 h 47 (D-084)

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
