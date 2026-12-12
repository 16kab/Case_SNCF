# État du projet

Dernière mise à jour : 2026-12-12, 17 h 13, heure lue à l'horloge (Pilote).

Ce fichier se lit en premier. Il dit où on en est, ce qui attend, et qui a la main. Le Pilote le met à jour à la fin de chaque tour ; il doit rester sur un écran.

## Où on en est

**Phase : exercice en cours. Audit, structure, les deux marques et les zones grises sont validés. La page refondue est construite et en second tour de retouches ; les rendus sont montés.** Chrono lancé à 14 h 34 le 12/12 (`temps.md`).

À 16 h 45 :
- 2a et 2b ont terminé : design systems SNCF (D-060) et Artefact 3000 (D-046) validés.
- 3 a terminé l'audit (D-036, rangs 9 et 10 échangés par D-057) et fait la passe de cohérence sur les `.md` (D-065).
- 4 a livré la page stylée (16 h 12) et fait deux tours de retouches (D-064 ; D-066, D-068, D-069) ; il met ses textes à jour.
- 5 a remis son rapport 1 à 16 h 54 ; passage 2 quand la page sera stable.
- 6 a monté l'audit, la page d'entrée, la page de lecture et le Process (D-054 à D-057, D-062, D-065, D-067).

## Prochaine action

1. À la remise du second tour de l'agent 4 : contrôler les captures, les montrer à Alexis, relancer le Contrôleur.
2. Corriger les fichiers d'état relevés par la passe de cohérence (`audit/coherence-dossier.md`) ; répartir le reste entre les propriétaires.
3. Après le rapport du Contrôleur : présenter les constats à Alexis, renvoyer les corrections retenues à l'agent 4.
4. Avant la mise en ligne : relecture par Alexis des textes des rendus, recomptage des chiffres du Process, accord d'Alexis. Déploiement par la CLI, puis vérifications en ligne (polices, `.md`, `/.claude/skills-provenance.md`).
5. Signaler à Alexis les moments à capturer à l'écran (D-022).

## Points ouverts (à trancher par Alexis)

| N° | Question | Recommandation du Pilote |
|---|---|---|
| O-20 | Clos : marque SNCF, design system et troisième série de rôles validés (D-053, D-060, D-061) ; bandeau blanc dans `tokens.css` (D-059). | — |
| O-21 | Tranché (D-035) : la police est servie par le site Vercel, les fichiers restent hors du dépôt git. Reste à vérifier au déploiement que les cinq fichiers répondent bien en ligne. | — |
| O-24 | Tranché (D-039) : cinq ajouts à la convention, dans `CLAUDE.md`. | — |
| O-22 | Tranché (D-036) : classement validé (l'animation d'entrée reste au rang 7), dimensions de capture validées, `PRODUCT.md` validé. Rangs 9 et 10 échangés depuis (D-057). | — |
| O-23 | Tranché : données ajoutées et client du train (D-047, D-049) ; seuils pour le soleil et les gants (D-058). | — |
| O-25 | Tranché (D-043) : « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne « Case de recrutement, document non officiel ». | — |
| O-27 | Tranché (D-046) : design system Artefact 3000 validé, survols seulement. | — |
| O-28 | Rendus : nouveau Process, page de lecture avec sommaire et fiches. R-19 et filtre tranchés (D-067). À suivre : bilan de l'audit à mettre à jour après D-066 (retard cumulé, ponctualité), texte alternatif de l'image « après », mention « version en cours », rapports du Contrôleur, captures des échanges, recomptage final, relecture par Alexis des textes reformulés. | — |
| O-31 | **Contrôle, rapport 1** (`controle/rapport-1.md`). À trancher : M1, l'écart de 16 px entre cibles vaut-il pour tout ou pour les seuls boutons d'action ; M2, le 7:1 vise-t-il le train, l'échéance et le bouton seulement ; corrections m1 (texte qui descend de 85 px) et m4 (logo « SNCF Groupe ») à renvoyer à l'agent 4. Non fait par le Contrôleur : unslop, impeccable audit, clavier, lecteurs d'écran. | M1 : écart pour les boutons d'action, lignes de liste contiguës ; M2 : oui, l'écrire ; m1 et m4 : corriger |
| O-30 | **Passe de cohérence** (D-065) : 80 écarts relevés par l'Auditeur. Corrigés par le Pilote, l'Auditeur, 2a, 2b et l'agent 6 ; en cours chez l'agent 4. « UX/AI Designer » partout (D-070) ; les effets de survol non montés restent non montés. | — |
| O-29 | Fait : page de lecture des fichiers `.md` (`rendus/lire.html`), contrôlée à 1440 px sur `ce-qui-na-pas-marche.md`. Non regardé : 390 px, écrans de refus. À vérifier en ligne après déploiement. | — |
| O-26 | Second tour validé (D-070). **Dernier passage en cours chez l'agent 4** : bouton rouge et mention « Délai dépassé » ; légende retirée ; lien d'évitement agrandi ; icône de contact du client sur les trains en retard, puis mention « contacté » (D-071). Question posée à Alexis : les trains annulés aussi ? Contrôleur en cours, prévenu des trois changements. | Trains en retard seulement, comme il l'a dit |
| O-15 | Mise en ligne en un seul projet Vercel depuis la racine (D-026, pris par le Pilote au titre de D-025). Pas de confirmation explicite d'Alexis ; il a depuis validé le plan du site (D-055) et la page de lecture (D-054), qui en dépendent. La question lui sera reposée avec la demande de mise en ligne. | Oui |
| O-17 | Clos : la séparation entre la marque (`brand/`) et les extensions de l'outil métier (`design/extensions.css`) est en place ; Alexis a validé le design system SNCF (D-060) et les zones grises (D-058) sur cette base. | — |

## Équipe

| Agent | Modèle · effort | Fiche | Statut |
|---|---|---|---|
| 1. Pilote | Fable 5.2 · high | `agents/1-pilote.md` | Actif |
| 2a. Référent marque SNCF | Opus 5.5 · high | `agents/2a-marque-sncf.md` | Terminé à 16 h 06 : design system validé (D-060), bandeau aligné sur `wcs-header` (D-059). Disponible pour les questions de fait |
| 2b. Référent marque Artefact 3000 | Opus 5.5 · medium | `agents/2b-marque-artefact3000.md` | Terminé à 15 h 42 ; disponible pour les questions de fait de l'agent 6 |
| 3. Auditeur | Fable 5.2 · high | `agents/3-auditeur.md` | Audit validé à 15 h 10 (D-036). Depuis 16 h 33 : passe de cohérence sur les `.md` (D-065) |
| 4. Concepteur-intégrateur | Fable 5.2 · xhigh puis high | `agents/4-concepteur-integrateur.md` | Second tour fait à 16 h 49 (D-066, D-068, D-069) ; met à jour ses textes (cohérence, D-065) |
| 5. Contrôleur | Opus 5.5 · high | `agents/5-controleur.md` | Rapport 1 remis à 16 h 54 : aucun bloquant, 2 majeurs, 4 mineurs. Passage 2 au signal « page stable » |
| 6. Intégrateur des rendus | Opus 5.5 · high | `agents/6-integrateur-rendus.md` | Audit, entrée, lecture et Process montés ; attend le bilan mis à jour (D-066) et les rapports du Contrôleur |

## Points d'arrêt prévus

1. Référentiels de marque, puis design systems (2a, 2b) — Artefact 3000 validé à 15 h 42 (D-046) ; SNCF : référentiel à 15 h 52 (D-053), design system à 16 h 06 (D-060)
2. Classement de l'audit (3) — validé à 15 h 10 (D-036), rangs 9 et 10 échangés à 16 h 00 (D-057)
3. Conception : device, hiérarchie, supprimé / ajouté (4, phase A) — structure validée à 15 h 44 (D-049) ; zones grises validées à 16 h 05 (D-058)
4. Page construite, après contrôle (4 et 5) — page livrée à 16 h 12, vue par Alexis, deux tours de retouches (D-064, D-066) ; contrôle pas encore fait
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
