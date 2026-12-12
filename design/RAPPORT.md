# Rapport de l'agent 4 — Concepteur-intégrateur

12/12/2026 · départ donné à 15 h 11 pour la structure (phase A, hors marque) · point d'arrêt atteint à 15 h 19 : structure de la page, **en attente de la décision d'Alexis**.

## 1. Résultat

- `design/conception.md` : device de référence, hiérarchie, bilan supprimé / ajouté / conservé, modifications de données, choix techniques. Points 1 à 4 et 6 de la phase A.
- `design/fil-de-fer.html` : fil de fer basse fidélité, sans couleur ni police de marque.
- `design/captures/fil-de-fer-*.png` : six captures, trois formats × premier écran et page entière.
- `design/fil-de-fer-mesures.json` : position des blocs, taille des boutons, débordements.
- `design/outils/captures.mjs` : script de capture, repris de celui de l'audit avec une fonction de mesure générique.

Non fait, par consigne : le point 5 (zones grises de la marque) et tout rendu visuel, qui attendent le design system SNCF validé. Aucun fichier dans `refonte/`.

## 2. Preuves

- **Lu** : `CLAUDE.md`, la fiche 4, `case/brief.md`, `PRODUCT.md`, `audit/audit.md`, `audit/annexes.md`, `audit/RAPPORT.md`, `case/prototype/index.html` et `data.js`, `brand/sncf/zones-grises.md` (pour préparer les questions, sans rien en retenir), `memoire/ETAT.md`.
- **Chaque bloc de la page** renvoie à un verbatim ou à un problème numéroté de l'audit (`conception.md`, § 2 et 3).
- **Données** : les totaux annoncés ont été recalculés sur les dix trains de `data.js` (2 arrêtés, 1 annulé, 4 en retard, 3 à l'heure ; 165 min de retard cumulé, identique à l'audit ; 4 incidents ouverts ou en cours, 2 résolus après suppression du « Lorem ipsum »).
- **Fil de fer mesuré** aux trois formats validés, avec le Chromium 1248 du poste : aucun débordement horizontal ; en tablette paysage, les compteurs, les trains arrêtés et les incidents ouverts tiennent entièrement dans le premier écran (bas des blocs à 598 et 544 px pour une fenêtre de 834). Captures regardées une par une.
- **Non vérifié** : aucun essai sur tablette réelle, au soleil, avec des gants ; les tailles du fil de fer sont des hypothèses de travail ; la vraisemblance ferroviaire des données ajoutées (lieu et heure d'arrêt) repose sur ma connaissance générale, sans source.

## 3. À trancher

Recommandation en premier à chaque fois. Détail dans `conception.md`.

| N° | Question | Options | Recommandation |
|---|---|---|---|
| T-1 | Device de référence | A. Tablette 11″ paysage · B. Écran 24″ · C. Tablette portrait | **A** : le support le plus exigeant et celui où la page échoue ; ce qui passe sur le quai passe en salle. Livrée aux trois formats quand même. |
| T-2 | Ordre des blocs : bandeau daté, quatre compteurs comparés à hier, trains arrêtés et clients à prévenir, incidents ouverts, autres trains à surveiller ; le reste replié | Valider, ou changer l'ordre | Valider |
| T-2a | Place de la comparaison à hier | A. Dans les compteurs du haut · B. Bloc à part plus bas · C. Une phrase de synthèse | **A** ; C demanderait une règle inventée |
| T-2b | Navigation | A. Aucune · B. Menu réduit non fonctionnel | **A** : pas de faux liens |
| T-3 | Bilan supprimé / ajouté / conservé (`conception.md`, § 3) | Valider, ou reprendre un élément | Valider |
| T-4 | Onze modifications de `data.js` (`conception.md`, § 4) | Valider, ou en retirer | Valider |
| T-4a | Nombre de trains arrêtés | A. Deux, dont un client déjà prévenu (LO-40339 modifié) · B. Un seul | **A** : les deux états se voient sans manipulation |
| T-4b | Noms des clients | A. Noms fictifs plausibles, signalés · B. « Client A », « Client B » | **A** |
| T-4c | Heure de la situation | A. Figée dans les données, 11 h 48 · B. Horloge simulée qui avance | **A** : page stable, et une seule valeur à changer en direct |
| T-4d | Seuil du retard | 5 min, affiché sur la page, à faire confirmer par les régulateurs | Valider comme valeur de travail |
| T-4e | « Arrêté » à la place de « Bloqué » | A. Arrêté (mot du verbatim 4) · B. Garder Bloqué | **A** |
| T-5 | Choix techniques : HTML, CSS, JavaScript simples, quatre fichiers, aucun graphique, aucune bibliothèque, « client prévenu » mémorisé dans le navigateur | Valider, ou modifier | Valider |
| T-5a | Appeler le client depuis la page | A. Non · B. Lien d'appel | **A** : numéro inventé, et le brief ne dit pas comment on prévient |

Pas à trancher maintenant : les cinq questions sur les seuils (cibles avec gants, contraste au soleil, taille de texte, couleurs de statut, densité sur 24″), `conception.md` § 7. Elles seront chiffrées au point 5.

## 4. Décisions d'Alexis

À remplir.

## 5. Ce qui n'a pas marché

- **Mauvais rôle au lancement.** La première consigne me faisait lire la fiche 2a ; je me suis présenté comme Référent marque SNCF. Le Pilote a réattribué le rôle (agent 4). Rien n'avait été écrit.
- **Le script de capture de l'audit ne marche pas sur une autre page.** Sa fonction de mesure vise les sélecteurs du prototype : elle a planté après deux captures (le Pilote avait prévenu pour la mesure, pas pour l'arrêt du script). J'ai supprimé les deux captures partielles et écrit `design/outils/captures.mjs`, même pilotage, mesure générique.
- **Un bloc mal placé dans le fil de fer.** Sur 24″, le bloc replié flottait en bas de la colonne de droite, sous un grand vide. Vu sur la capture, corrigé, recapturé.
- **La skill impeccable n'est pas suivie à la lettre.** `shape` demande un entretien avec l'utilisateur puis un choix de direction visuelle. L'entretien est remplacé par les points « À trancher » envoyés au Pilote ; la direction visuelle attend le design system. L'outil demande aussi de brancher son détecteur automatique : non fait, par décision (`CLAUDE.md`).

## 6. Prompts clés

Consigne d'Alexis dans cette session, mot pour mot :

- « Lis CLAUDE.md puis agents/2a-marque-sncf.md, et dis moi qui tu es » — la ligne de lancement collée par erreur, à l'origine du mauvais rôle.

Échanges qui ont changé mon travail :

- Pilote → agent 4 : attribution du rôle d'agent 4 et annulation de la consigne 2a. A changé : toute la mission.
- Agent 4 → Pilote : cinq incohérences relevées dans la fiche (skill `harden` absente de la table, changement d'effort entre phases, `tokens.css` hors du dossier déployé, emplacement du rapport, `color-expert` en phase A). A changé : la fiche 4 et `CLAUDE.md` ont été corrigés, le déploiement se fait depuis la racine.
- Pilote → agent 4, 15 h 11 : départ pour la structure seule, sans valeur de marque ; tablette au rang 1 de l'audit ; ne pas inventer la part des ouvertures sur tablette ; décisions dans la session du Pilote. A changé : la conception est découpée en deux temps, et le fil de fer est en noir et blanc.
