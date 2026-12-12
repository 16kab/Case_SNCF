# État du projet

Dernière mise à jour : 2026-12-12, 17 h 37, heure lue à l'horloge (Pilote).

Ce fichier se lit en premier. Il dit où on en est, ce qui attend, et qui a la main. Le Pilote le met à jour à la fin de chaque tour ; il doit rester sur un écran.

## Où on en est

**Phase : le site est en ligne sur `https://casesncf.vercel.app` depuis 17 h 35 (D-081), déployé par la CLI depuis le poste. Page validée (D-079, portrait D-080), rendus à jour. Le projet Vercel créé par erreur est supprimé. Reste : un dernier envoi après la retouche des liens (nouvel onglet), la relecture d'Alexis, la restitution.** Chrono lancé à 14 h 34 le 12/12 (`temps.md`).

À 17 h 18 :
- 2a et 2b ont terminé : design systems SNCF (D-060) et Artefact 3000 (D-046) validés. 2a a ajouté le rôle de surface inverse (D-072) et aligné les rôles du pied sur `wcs-footer` (D-074).
- 3 a terminé l'audit, la passe de cohérence (D-065), puis l'ajout du verdict d'Alexis et du graphique (D-075) et la réécriture en langage clair (D-076).
- 4 a livré la page : deux tours de retouches, délai dépassé (D-070, D-074), contact des trains en retard ou annulés (D-071, D-074), corrections des deux contrôles (D-073). `refonte/` ne bouge plus depuis 17 h 12.
- 5 a remis `rapport-1.md` et `rapport-2.md` (unslop, impeccable 15 sur 20, mesures sur la page stable : tout ce qui est mesuré tient).
- 6 met les rendus à jour : audit en langage clair ramené à 2 pages (D-078), captures « après » refaites, Process recompté.

## Prochaine action

1. À la remise de l'agent 6 : vérifier ses trois captures et le nombre de pages du PDF d'audit.
2. Relecture par Alexis des textes des rendus (liste dans `rendus/RAPPORT.md`) et des entrées 9 à 13 de `ce-qui-na-pas-marche.md`.
3. Accord explicite d'Alexis pour la mise en ligne, et nom du projet Vercel. La CLI est installée et connectée sur le poste ; le projet n'est pas encore lié.
4. Déploiement par la CLI depuis la racine, puis vérifications en ligne : polices, pages de lecture des `.md`, `/.claude/skills-provenance.md`, redirection de la racine, en-tête `noindex`.
5. Heure de fin dans `temps.md`, signal à l'agent 6 si le Process affiche une durée.
6. Préparer la restitution : 45 minutes dont 10 de modification en direct. Rappeler « Réinitialiser la démonstration » avant de montrer la page.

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
| O-28 | **Rendus : mise à jour finale en cours chez l'agent 6** (signal envoyé à 17 h 17). Audit en langage clair, verdict d'Alexis en tête, cartes 7 à 12 avec constat seul (D-075 à D-078). À vérifier à sa remise : PDF d'audit à 2 pages, captures « après », chiffres du Process (80 décisions dont 9 du Pilote, 36 prompts, 11 entrées de « ce qui n'a pas marché »). Puis relecture des textes par Alexis. |
| O-31 | **Contrôle : clos.** Rapport 1 tranché (D-073 : M1 option B, m1, m4 ; D-074 : M2 option A ; D-072 : m5). Rapport 2 : unslop et impeccable faits, corrections N1 à N4 appliquées, mesures sur la page stable conformes. Non fait : trois trains arrêtés au premier écran, parcours de contact en portrait, lecteur d'écran réel. |
| O-30 | **Passe de cohérence** (D-065) : 80 écarts relevés par l'Auditeur. Corrigés par le Pilote, l'Auditeur, 2a, 2b et l'agent 6 ; en cours chez l'agent 4. « UX/AI Designer » partout (D-070) ; les effets de survol non montés restent non montés. | — |
| O-29 | Fait : page de lecture des fichiers `.md` (`rendus/lire.html`), contrôlée à 1440 px sur `ce-qui-na-pas-marche.md`. Non regardé : 390 px, écrans de refus. À vérifier en ligne après déploiement. | — |
| O-26 | **Page : validée par Alexis à 17 h 17 (D-079).** Restent non vérifiés : vraie tablette, soleil, gants, lecteur d'écran, ouverture réelle du téléphone et du mail. Écarts assumés : légende retirée (le problème 6 n'a plus de réponse à l'écran sur les définitions), « Délai dépassé » à 5,96:1. |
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
