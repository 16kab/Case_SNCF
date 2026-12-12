# Passe finale de cohérence sur les documents

Agent 3 (Auditeur) · 12/12/2026, de 17 h 47 à 17 h 51 · demandée par Alexis à 17 h 44 (D-084) · lecture seule hors de `audit/`

Suite de `audit/coherence-dossier.md` (16 h 48, 80 écarts). Cette passe ne reprend que ce qui a pu bouger depuis : les décisions D-066 à D-084. Les pages des rendus et le site en ligne sont contrôlés à part par le Contrôleur.

**En bref.** 15 écarts : 4 graves, 7 moyens, 4 légers. Les fichiers de la page (`DESIGN.md`, `design/conception.md`, `design/RAPPORT.md`, `design/extensions.css`) suivent les décisions récentes : compteurs, coche et point d'exclamation, bouton bleu et mention rouge, contact des trains en retard et annulé, seuil de 7:1, pied clair, incidents en lecture, portrait, liens du pied. Les quatre écarts graves sont dans `memoire/` : deux fichiers d'état restés en arrière, et des chiffres à recompter depuis que le chrono est rouvert.

Ce qui fait foi : `memoire/decisions.md` (la plus récente l'emporte), puis l'état des fichiers, puis `memoire/journal.md` pour les heures. Toutes les lignes citées ont été relues par moi entre 17 h 47 et 17 h 51.

## Écarts

| N° | Gr. | Fichier (ligne) | Ce qui est écrit | Ce qui est vrai, et où c'est établi | À corriger par |
|---|---|---|---|---|---|
| 1 | Grave | `memoire/SYNTHESE-BRIEF.md` : 61, 75 | « Mis à jour le 12/12 à 16 h 45 » ; « Reste ouvert à cette heure : le contrôle de la page par un regard neuf, la mise en ligne, la restitution. » | Contrôle fait (`controle/rapport-1.md`, `rapport-2.md`), site en ligne depuis 17 h 35 (D-081, `memoire/journal.md` : 174). Seule la restitution reste | Pilote |
| 2 | Grave | `memoire/SYNTHESE-BRIEF.md` : 66, 70, 71 | « 7:1 et 18 px sur tablette » ; rien sur les décisions prises après D-066 | Le 7:1 ne vise plus que le train, l'échéance et le bouton (D-074). Manquent : retard cumulé (D-066), contact des trains en retard et annulé (D-071, D-074), incidents en lecture seule (D-077), entrée « Analyse » (D-083) | Pilote |
| 3 | Grave | `memoire/ETAT.md` : 49 à 52, 59, 60 | Auditeur : « depuis 16 h 33 : passe de cohérence ». Agent 4 : « second tour fait à 16 h 49 ; met à jour ses textes ». Contrôleur : « passage 2 au signal page stable ». Agent 6 : « attend le bilan mis à jour ». Point d'arrêt 4 : « contrôle pas encore fait ». Point d'arrêt 5 : « non atteint » | Page validée à 17 h 17 (D-079), passage 2 fait à 17 h 15, rendus en ligne (D-081). Le même fichier le dit plus haut : ligne 9 (site en ligne), O-31 (« Contrôle : clos »), O-28 (« Rendus : clos ») | Pilote |
| 4 | Grave | `memoire/ETAT.md` : 12 ; `rendus/RAPPORT.md` : 15, 20 ; `rendus/process.html` : 171 | « 82 décisions dont 9 du Pilote, 38 prompts » ; « fin de l'exercice à 17 h 42, 3 h 08 depuis 14 h 34 » | Le registre compte 84 décisions, dont 9 du Pilote ; `memoire/prompts.md` compte 39 prompts. Le chrono est rouvert (D-084) : 17 h 42 n'est plus la fin. Recomptage déjà prévu (`memoire/ETAT.md` : 18) | Agent 6, sur signal du Pilote |
| 5 | Moyen | `memoire/decisions.md` : 55, 64, 85 | D-049 : « ponctualité au départ », « Dégradation · 2 de plus qu'hier », menu de six entrées. D-058 : annotée pour D-064 et D-066 seulement. D-079 : « page validée dans son état de 17 h 17 » | D-049 est modifiée par D-066, D-069, D-071 et D-083, sans renvoi sur sa ligne. D-058 l'est aussi par D-073 (16 px entre les lignes) et D-074 (7:1 limité, délai dépassé en texte). D-079 est rouverte par D-080 et D-083 | Pilote |
| 6 | Moyen | `memoire/decisions.md` : 66 ; `brand/sncf/referentiel.md` : 214 ; `brand/sncf/RAPPORT.md` : 22, 48 | D-060 : « six composants WCS » ; 2a : « sept composants relus » | `brand/sncf/design-system.md` en décrit huit d'après leur code, en-tête (ligne 92) et pied de page (ligne 98) compris | Pilote ; 2a |
| 7 | Moyen | `brand/sncf/design-system.md` : 158 | `footer` rangé parmi les composants dont « le code n'a pas été lu » | Le même fichier décrit le pied d'après `footer.scss` (ligne 98) et `brand/sncf/tokens.css` : 238 s'y aligne | 2a |
| 8 | Moyen | `controle/rapport-1.md` : 3 ; `controle/rapport-2.md` : 3 ; `controle/cinq-secondes-1.md` : 3 | Passage 1 « de 16 h 51 à 17 h 15 environ » ; passage 2 « à partir de 17 h 25 environ » ; test des cinq secondes « vers 16 h 55 » | Journal : Contrôleur relancé à 16 h 49, rapport 1 à 16 h 53, rapport 2 à 17 h 01, mesures finales à 17 h 15 (`memoire/journal.md` : 145, 152, 156, 167). Dates des fichiers : 16 h 55, 17 h 15, 16 h 50. Le passage 2 ne peut pas commencer dix minutes après la dernière écriture de son rapport | Contrôleur |
| 9 | Moyen | `rendus/RAPPORT.md` : 212 | R-20 : « page 1 en attente des constats raccourcis de l'Auditeur » | Envoyés à 17 h 14, page à 2 pages A4 à 17 h 20 (`memoire/journal.md` : 166, 170) | Agent 6 |
| 10 | Moyen | `rendus/RAPPORT.md` : 416 | Entrée « Analyse » ajoutée « à 17 h 48, après la fin de l'exercice » | D-084 : l'ajout compte dans le temps de l'exercice | Agent 6 |
| 11 | Moyen | `memoire/temps.md` : 17, 21 ; `memoire/ETAT.md` : 9 | Étape 7 commencée à « 17:44 » ; chrono rouvert « à 17 h 47 » | Une seule heure à garder. Journal : demande à 17 h 44, réouverture à 17 h 47 (`memoire/journal.md` : 182, 183) | Pilote |
| 12 | Léger | `design/extensions.css` : 31 | Commentaire : « Train arrêté, délai dépassé, incident Critique : étiquette pleine » | Le délai dépassé est une mention en texte rouge sous le bouton (D-074 ; même fichier, ligne 73 ; `DESIGN.md` : 79) | Agent 4 |
| 13 | Léger | `design/RAPPORT.md` : 3, 184 ; `design/conception.md` : 204 ; `design/extensions.css` (en-tête) | Second tour demandé « à 16 h 41 » | Journal : 16 h 43 (`memoire/journal.md` : 139), repris dans `memoire/ce-qui-na-pas-marche.md` : 50. D-068 et D-069 disent « cinq » et « six minutes plus tôt » pour 16 h 46, soit 16 h 41 : le registre et le journal ne s'accordent pas à deux minutes près | Pilote, s'il le juge utile |
| 14 | Léger | `design/conception.md` : 177 | Délai dépassé : « Délai dépassé depuis 12 min · limite 12 h 20 » | Section du fil de fer. La page écrit « Délai dépassé depuis 12 min » sous le bouton (`design/conception.md` : 353, qui le dit) | Agent 4, s'il le juge utile |
| 15 | Léger | `controle/rapport-2.md` : 70 | « M2, non tranché » | Tranché, option A (D-074) ; le même rapport le dit ligne 175 | Contrôleur |

Non signalés, à la demande du Pilote : la septième entrée de menu « Analyse » (D-083), en cours chez l'agent 4 ; les deux entrées retirées de `memoire/ce-qui-na-pas-marche.md` ; la phrase retirée du prompt 15.

## Corrigé dans mes fichiers

- `audit/audit.md` et `audit/RAPPORT.md` : le verdict et le constat sur le graphique étaient datés de « 17 h 00 », heure que j'avais estimée. `memoire/prompts.md` (prompt 32) et le journal disent 17 h 04 ; corrigé aux six endroits.
- `audit/RAPPORT.md` : la réécriture en langage clair était dite relevée « à 17 h » ; précisé 17 h 06 (journal, ligne 158).

## Vérifié, sans écart

- **Compteurs** : trains arrêtés, trains en retard, retard cumulé, trains en circulation dans `DESIGN.md` : 77 et `design/conception.md` : 56. La ponctualité n'apparaît plus qu'avec la mention « jusqu'à D-066 ».
- **Comparaison à hier** : coche ou point d'exclamation, sans fond, dans `DESIGN.md` : 67, `design/conception.md` : 363 et `design/extensions.css` : 70-71.
- **Légende** : dite retirée partout où elle est citée ; l'écart avec le problème 6 de l'audit est écrit dans `design/RAPPORT.md`, `memoire/ETAT.md` et `memoire/ce-qui-na-pas-marche.md`.
- **Délai dépassé** : bouton bleu, mention rouge, dans `DESIGN.md` : 28 et 79, `design/conception.md` : 227 et 353, `design/RAPPORT.md` : 190, `controle/rapport-2.md` : 149. Plus de bouton rouge décrit au présent.
- **Contact des trains en retard et annulé**, mention « Client contacté » à côté de l'étiquette à partir de 1800 px : `DESIGN.md` : 50 et 82, `design/conception.md` : 226 et 354.
- **Seuil de 7:1** limité au train, à l'échéance et au bouton : `DESIGN.md` : 27, `design/conception.md` : 369, `design/RAPPORT.md` : 115.
- **Surface inverse et pied de page** : `--couleur-surface-inverse` dans `brand/sncf/tokens.css` : 176 ; pied clair qui ne se réclame pas de `wcs-footer` dans `DESIGN.md` : 80 et `design/conception.md` : 371.
- **Incidents en lecture seule** : `design/conception.md` : 73. **Portrait** : `DESIGN.md` : 52. **Liens « Audit » et « Process »** : `DESIGN.md` : 54, `design/conception.md` : 72.
- **Essais** : 105 dans `design/RAPPORT.md` : 12 et 105 entrées dans `design/essais-parcours.json`.
- **`memoire/ce-qui-na-pas-marche.md`** : 11 entrées, comme les 11 changements de direction du Process.
- **`CLAUDE.md`** : ligne 3 (« poste visé : UX/AI Designer »), lignes 84, 122 et 125 à jour depuis la première passe.
- **Verdict d'Alexis** : deux phrases, identiques dans `audit/audit.md` et dans D-075 et D-082.
- **Heures de l'audit** : 17 h 06, 17 h 08, 17 h 14 et 17 h 39 dans mes fichiers, comme au journal.

## Ce qui n'a pas été relu

- `agents/` : seules les lignes touchées par la première passe ont été regardées ; les fiches portent une note de mise à jour de 16 h 45 et n'ont pas bougé depuis.
- `brand/artefact3000/` : une seule vérification (le tableau des survols de `design-system.md`), le dossier n'a pas changé depuis 16 h 50.
- `brand/sncf/` : recherches par mots sur la surface inverse, le pied de page et le nombre de composants ; fichiers non relus en entier.
- `design/conception.md`, `design/RAPPORT.md`, `rendus/RAPPORT.md`, `controle/rapport-1.md` et `rapport-2.md` : recherches par mots sur les sujets de D-066 à D-084, pas de lecture suivie. Un écart sur un autre sujet n'est pas dans ce relevé.
- `memoire/journal.md` et `memoire/prompts.md` : lus pour les heures seulement, de 16 h 34 à 17 h 47.
- `design/mesures-contraste.md`, `audit/annexes.md`, `PRODUCT.md` : non relus, aucune décision récente ne les touche.
- Les pages `rendus/*.html` et le site en ligne : périmètre du Contrôleur. Je n'ai lu que la ligne 171 de `rendus/process.html`.
- Aucun chiffre de la page (mesures en pixels, contrastes) n'a été recalculé.
