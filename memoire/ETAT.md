# État du projet

Dernière mise à jour : 2026-12-12, 15 h 39, heure lue à l'horloge (Pilote).

Ce fichier se lit en premier. Il dit où on en est, ce qui attend, et qui a la main. Le Pilote le met à jour à la fin de chaque tour ; il doit rester sur un écran.

## Où on en est

**Phase : exercice en cours, fin de l'étape 1 (marques) et début de l'étape 2 (conception).** Chrono lancé à 14 h 34 le 12/12 (`temps.md`). Audit validé à 15 h 10.

En cours :
- 2a a fini le relevé des constantes (15 h 39) et attend Alexis sur la couleur principale, les icônes et la validation du référentiel (O-20).
- 2b est à son point d'arrêt 3 bis depuis 15 h 27 (Salted, construction du site, design system mis à jour) et attend Alexis (O-27).
- 3 a terminé : audit validé par Alexis (D-036).
- 4 a remis la version 2 de la structure à 15 h 33 et attend Alexis : sept nouveaux points et neuf anciens (O-26).

## Prochaine action

1. Attendre les messages de point d’arrêt de 2a, 2b et 3. À chacun : mettre la mémoire à jour, signaler à Alexis ce qui attend sa décision.
2. Quand le design system SNCF est validé : prévenir l'agent 4, qui pourra traiter les zones grises de la marque et le rendu visuel. Rappeler à Alexis de repasser l'effort à high pour la phase B.
3. Signaler à Alexis les moments à capturer à l’écran (D-022).

## Points ouverts (à trancher par Alexis)

| N° | Question | Recommandation du Pilote |
|---|---|---|
| O-20 | **2a attend.** Couleur principale : (a) bleu WCS « groupe » `#003865`, officiel, vu sur aucun site ; (b) un vert du fret, observé seulement, quatre nuances ; (c) attendre la page du groupe enregistrée par Alexis dans `C:\Users\LAURENT\Downloads\sncf-sites\`. Structure : WCS dans tous les cas. Puis validation du référentiel et icônes (comparatif prêt). | (a) pour un outil de régulation : WCS est le système que SNCF publie pour ses applications, et un accent vert se confondrait avec le statut « succès ». (c) reste possible en deux minutes s'il veut connaître le vert du groupe. Icônes : Material Icons. |
| O-21 | Tranché (D-035) : la police est servie par le site Vercel, les fichiers restent hors du dépôt git. Reste à vérifier au déploiement que les cinq fichiers répondent bien en ligne. | — |
| O-24 | Tranché (D-039) : cinq ajouts à la convention, dans `CLAUDE.md`. | — |
| O-22 | Tranché (D-036) : classement validé (l'animation d'entrée reste au rang 7), dimensions de capture validées, `PRODUCT.md` validé. | — |
| O-23 | **À venir chez l'agent 4** : données à ajouter (client, heure d'arrêt, client prévenu, valeurs de la veille) ; seuils de contraste et de taille de cible pour le soleil et les gants. | Proposés par l'agent 4 en phase A |
| O-25 | Tranché (D-043) : « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne « Case de recrutement, document non officiel ». | — |
| O-27 | **2b attend** : (1) valider le design system Artefact 3000 (`brand/artefact3000/specimen.html`, rendu vérifié par le Pilote, survols non vérifiés) ; (2) cinq nouveaux ajouts à la convention (`--police-accent`, `--largeur-*`, `--hauteur-entete`, `--duree-*`, `--courbe-*`) ; (3) animations dans les rendus : toutes, survols seulement, aucune ; (4) respecter « réduire les animations » ; (5) manques à traiter avec l'agent 6. | Valider ; accepter les ajouts ; survols seulement, parce que notre audit reproche au prototype une animation d'ouverture qui fait perdre du temps ; respecter la préférence ; laisser l'agent 6 proposer les manques |
| O-26 | **4 attend** (structure, version 2, `design/RAPPORT.md`). Nouveaux : T-7 formulation de la comparaison ; T-8 client prévenu (décompte seul, décompte et déclaration, ou plus) ; T-9 quatre ou cinq compteurs ; T-6 menu (entrées, disposition) ; T-4a taille du scénario (50, 20 à 25, ou 10 trains) ; T-4f référence « hier » ; T-10 forcer l'heure. Anciens : T-1, T-2, T-2a, T-3, T-4, T-4b, T-4d, T-4e, T-5. | T-7 A ou sa variante de mots ; T-8 B, dit comme hypothèse ; T-9 A ; T-6 bandeau du haut, en revoyant l'aspect des entrées sans page ; T-4a A ; T-4f A ; T-10 A. Deux remarques du Pilote : alléger les compteurs (définitions hors des cartes), et ne pas laisser les entrées « à venir » ressembler à des emplacements vides. |
| O-15 | Mise en ligne en un seul projet Vercel depuis la racine (D-026, pris par le Pilote au titre de D-025) : confirmé ? | Oui |
| O-17 | Séparation entre ce que la marque fournit (`brand/`) et les extensions pour l’outil métier (`design/extensions.css`) : confirmée ? | Oui |

## Équipe

| Agent | Modèle · effort | Fiche | Statut |
|---|---|---|---|
| 1. Pilote | Fable 5.2 · high | `agents/1-pilote.md` | Actif |
| 2a. Référent marque SNCF | Opus 5.5 · high | `agents/2a-marque-sncf.md` | **Relevé des constantes remis à 15 h 39, attend Alexis** (couleur principale, icônes, référentiel) |
| 2b. Référent marque Artefact 3000 | Opus 5.5 · medium | `agents/2b-marque-artefact3000.md` | **Point d'arrêt 3 bis atteint à 15 h 27, attend Alexis** |
| 3. Auditeur | Fable 5.2 · high | `agents/3-auditeur.md` | Terminé : audit validé à 15 h 10 (D-036) |
| 4. Concepteur-intégrateur | Fable 5.2 · xhigh puis high | `agents/4-concepteur-integrateur.md` | **Version 2 remise à 15 h 33, attend Alexis** ; attend aussi le design system SNCF |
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
