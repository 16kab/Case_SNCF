# État du projet

Dernière mise à jour : 2026-12-12, 15 h 48, heure lue à l'horloge (Pilote).

Ce fichier se lit en premier. Il dit où on en est, ce qui attend, et qui a la main. Le Pilote le met à jour à la fin de chaque tour ; il doit rester sur un écran.

## Où on en est

**Phase : exercice en cours. Structure validée à 15 h 44 ; construction commencée pour ce qui ne dépend pas de la marque ; marque SNCF encore à arrêter ; rendus commencés.** Chrono lancé à 14 h 34 le 12/12 (`temps.md`).

En cours :
- 2a a remis la version Rail Logistics Europe à 15 h 46 et attend Alexis : huit valeurs à valider une par une, la couleur principale, les icônes (O-20).
- 2b a terminé (design system Artefact 3000 validé, D-046).
- 6 a passé son point d'arrêt 1 à 15 h 48 (page 1 de l'audit montée) et continue sur la page 2 ; onze points de forme attendent Alexis (O-28).
- 3 a terminé : audit validé par Alexis (D-036).
- 4 a écrit `conception.md` version 3 (15 h 46) et construit la page hors marque. Alexis doit passer l'effort à high dans sa session.

## Prochaine action

1. Attendre les messages de point d’arrêt de 2a, 2b et 3. À chacun : mettre la mémoire à jour, signaler à Alexis ce qui attend sa décision.
2. Quand le design system SNCF est validé : prévenir l'agent 4, qui pourra traiter les zones grises de la marque et le rendu visuel. Rappeler à Alexis de repasser l'effort à high pour la phase B.
3. Signaler à Alexis les moments à capturer à l’écran (D-022).

## Points ouverts (à trancher par Alexis)

| N° | Question | Recommandation du Pilote |
|---|---|---|
| O-20 | **2a attend** (`brand/sncf/RAPPORT.md`, « À trancher » ; `brand/sncf/page-test.html`). Huit valeurs observées sur rle-group.com à valider une par une. Couleur principale : (a) `#00894f`, sous le seuil AA avec du blanc et confondu avec le vert « succès » ; (b) `#005b35`, 8,24:1, distinct du statut ; (c) bleu WCS, RLE seulement en logo et pied de page. Logo : RLE en en-tête, RLE et SNCF Groupe en pied de page, comme le site. Icônes : Material Icons (D-051). | (b). Valider les valeurs 2, 3, 4, 5, 7 et 8 ; ne pas retenir `#00894f` pour les actions ; focus à revoir par l'agent 4 pour le plein soleil. |
| O-21 | Tranché (D-035) : la police est servie par le site Vercel, les fichiers restent hors du dépôt git. Reste à vérifier au déploiement que les cinq fichiers répondent bien en ligne. | — |
| O-24 | Tranché (D-039) : cinq ajouts à la convention, dans `CLAUDE.md`. | — |
| O-22 | Tranché (D-036) : classement validé (l'animation d'entrée reste au rang 7), dimensions de capture validées, `PRODUCT.md` validé. | — |
| O-23 | **À venir chez l'agent 4** : données à ajouter (client, heure d'arrêt, client prévenu, valeurs de la veille) ; seuils de contraste et de taille de cible pour le soleil et les gants. | Proposés par l'agent 4 en phase A |
| O-25 | Tranché (D-043) : « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne « Case de recrutement, document non officiel ». | — |
| O-27 | Tranché (D-046) : design system Artefact 3000 validé, survols seulement. | — |
| O-28 | **6 attend** (`rendus/RAPPORT.md`, rubrique 3 ; `rendus/audit.html`). R-0 plan du site ; R-1 liste numérotée ou tableau ; R-2 gravité par étiquette sans couleur ; R-3 colonne de lecture ; R-4 espace entre sections ; R-5 traits ; R-6 impression (papier blanc, corps 9 pt) ; R-7 verbatims en italique gris ; R-8 signature en Neue Montreal ; R-9 **textes condensés à relire par Alexis** ; R-10 une ligne sur ce que le prototype fait correctement. | Suivre l'agent 6 sur R-0 à R-8 et R-10. R-9 : relecture par Alexis. Réserve : 9 pt à l'impression est petit, à revoir une fois la page 2 remplie. |
| O-26 | Structure validée (D-049). **T-8a à trancher** : le client est considéré comme prévenu (A) dès le choix « Téléphone » ou « Mail », deux appuis, ou (B) après confirmation (« Client prévenu » ou « Pas joint, réessayer »), trois appuis. Capture : `design/captures/fil-de-fer-etats-tablette-11p-paysage-1194x834-page-entiere.png`. | (B) : un décompte arrêté à tort est l'oubli que le verbatim 4 veut éviter |
| O-15 | Mise en ligne en un seul projet Vercel depuis la racine (D-026, pris par le Pilote au titre de D-025) : confirmé ? | Oui |
| O-17 | Séparation entre ce que la marque fournit (`brand/`) et les extensions pour l’outil métier (`design/extensions.css`) : confirmée ? | Oui |

## Équipe

| Agent | Modèle · effort | Fiche | Statut |
|---|---|---|---|
| 1. Pilote | Fable 5.2 · high | `agents/1-pilote.md` | Actif |
| 2a. Référent marque SNCF | Opus 5.5 · high | `agents/2a-marque-sncf.md` | **Version RLE remise à 15 h 46, attend Alexis** (huit valeurs, couleur principale, icônes) |
| 2b. Référent marque Artefact 3000 | Opus 5.5 · medium | `agents/2b-marque-artefact3000.md` | Terminé à 15 h 42 ; disponible pour les questions de fait de l'agent 6 |
| 3. Auditeur | Fable 5.2 · high | `agents/3-auditeur.md` | Terminé : audit validé à 15 h 10 (D-036) |
| 4. Concepteur-intégrateur | Fable 5.2 · xhigh puis high | `agents/4-concepteur-integrateur.md` | **Structure validée ; construction hors marque depuis 15 h 44** (effort high à régler par Alexis) |
| 5. Contrôleur | Opus 5.5 · high | `agents/5-controleur.md` | Rôle confirmé ; attend 4 |
| 6. Intégrateur des rendus | Opus 5.5 · high | `agents/6-integrateur-rendus.md` | Point d'arrêt 1 passé à 15 h 48 ; monte la page 2 de l'audit ; attend Alexis sur la forme |

## Points d'arrêt prévus

1. Référentiels de marque, puis design systems (2a, 2b) — Artefact 3000 : design system remis à 15 h 10, à valider ; SNCF : référentiel à valider, design system à faire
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
