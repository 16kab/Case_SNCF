# Rapport de l'agent 4 — Concepteur-intégrateur

12/12/2026 · départ donné à 15 h 11 pour la structure (phase A, hors marque) · version 1 remise à 15 h 19 · version 2 remise à 15 h 33 · **mise à jour remise à 15 h 44 (mail ou téléphone, série de la veille), en attente de la décision d'Alexis**.

## 1. Résultat

- `design/conception.md`, version 2 : device de référence, hiérarchie, compteurs, comparaison à hier, menu, « client prévenu », bilan supprimé / ajouté / conservé, scénario de données sur 24 heures, choix techniques.
- `design/fil-de-fer.html`, version 2 : fil de fer basse fidélité, sans couleur ni police de marque. Page figée à 11 h 48 ; les quatre compteurs portent des chiffres d'illustration.
- `design/fil-de-fer-etats.html` : la ligne d'un train arrêté à chaque étape de « Prévenir le client » (téléphone ou mail), avec les deux options de fin.
- `design/captures/fil-de-fer-*.png` : six captures du fil de fer, trois formats × premier écran et page entière, et une capture de la planche d'états.
- `design/fil-de-fer-mesures.json` : position des blocs, taille des boutons, débordements.
- `design/outils/captures.mjs` : script de capture, repris de celui de l'audit avec une mesure générique.
- `design/v1/` : la version 1 (conception, fil de fer, captures, mesures), gardée comme trace.

Non fait, par consigne : le point 5 (zones grises de la marque) et tout rendu visuel, qui attendent le design system SNCF validé. Le scénario sur 24 heures n'est pas écrit : sa taille est à trancher. Aucun fichier dans `refonte/`.

## 2. Preuves

- **Lu** : `CLAUDE.md`, la fiche 4, `case/brief.md`, `PRODUCT.md`, `audit/audit.md`, `audit/annexes.md`, `audit/RAPPORT.md`, `case/prototype/index.html` et `data.js`, `brand/sncf/zones-grises.md` (pour préparer les questions, sans rien en retenir), `memoire/ETAT.md`.
- **Chaque bloc de la page** renvoie à un verbatim ou à un problème numéroté de l'audit (`conception.md`, § 2 et 4).
- **Fil de fer v2 mesuré** aux trois formats validés, Chromium 1248 du poste : aucun débordement horizontal. Tablette paysage : bandeau et menu, compteurs, trains arrêtés (bas à 772 px) et incidents ouverts (644 px) tiennent dans la fenêtre de 834 px. Portrait : compteurs et trains arrêtés tiennent (1037 px sur 1194), les incidents ouverts sont coupés. Écran 24″ : toute la page tient (1065 px sur 1080). Les trois captures de premier écran ont été regardées.
- **Version 1** : totaux recalculés sur les dix trains de `data.js` (165 min de retard cumulé, identique à l'audit).
- **Coordonnées fictives vérifiées** le 12/12/2026 avant d'être écrites : racine `02 61 91` réservée par l'Arcep aux œuvres audiovisuelles (décision n° 2018-0881, section 2.5.12, fiche Légifrance) ; domaine `.example` réservé par la RFC 2606. Limite : la version consolidée de la décision Arcep n'a pas été relue.
- **Non vérifié** :
  - le lien d'appel et l'ouverture de la messagerie sur une vraie tablette ;
  - les chiffres des quatre compteurs du fil de fer v2 sont des illustrations, pas des calculs ;
  - la variante à cinq compteurs n'est pas capturée, sa largeur est calculée ;
  - aucun essai sur tablette réelle, au soleil, avec des gants ;
  - la vraisemblance ferroviaire des données ajoutées repose sur ma connaissance générale, sans source.

## 3. À trancher

Recommandation en premier. Détail dans `conception.md`. Déjà tranchés par Alexis : il y a un menu (ancien T-2b) ; l'heure est entièrement dynamique (ancien T-4c) ; « Prévenir le client » ouvre deux choix, mail ou téléphone (T-8) ; la veille est une seconde série inventée (T-4f).

**Nouveaux points, issus des retours sur la version 1**

| N° | Question | Options | Recommandation |
|---|---|---|---|
| T-7 | Formulation de la comparaison à hier | A. Étiquette de sens + écart en mots : « Dégradation · 2 de plus qu'hier » · B. Valeur d'hier + étiquette : « Hier : 0 · Dégradation » · C. Écart court + étiquette : « +2 · Dégradation » | **A** : se lit sans calcul, le sens ne dépend ni du signe ni de la couleur. Mots de l'étiquette à votre main (« Dégradation / Amélioration / Stable » ou « Moins bien / Mieux / Comme hier »). |
| T-8a | Après « Prévenir le client » puis « Téléphone » ou « Mail », à quel moment le client est-il considéré comme prévenu ? | A. Dès le choix du moyen (2 appuis) · B. Après confirmation : « Client prévenu » ou « Pas joint, réessayer » (3 appuis) | **B** : un décompte arrêté à tort est plus grave qu'un appui de plus. « Annuler » reste dans les deux cas. |
| T-9 | Compteurs | A. Quatre : trains arrêtés, trains en retard, ponctualité au départ, trains en circulation · B. Cinq, avec le retard cumulé | **A** : ponctualité et trains en retard disent déjà si les retards augmentent ; quatre tiennent sur un rang en paysage et deux en portrait. |
| T-6 | Menu : entrées et disposition | Entrées : Accueil, Trains, Incidents, Clients ; les trois sans page portent « à venir » et ne sont ni liens ni boutons. Disposition A. dans le bandeau du haut · B. colonne à gauche, barre en bas en portrait | **A** : aucune largeur prise ; B coûte 15 % de la largeur en paysage. |
| T-4a | Taille du scénario sur 24 heures | A. Une cinquantaine de trains · B. Vingt à vingt-cinq · C. Les dix du prototype seulement | **A** : chiffre du brief, compteurs plausibles ; une quarantaine de trains inventés à signaler. Dans tous les cas, un arrêt toutes les trois heures environ pour qu'un décompte soit visible à toute heure. |
| T-4f | Forme de la série de la veille (le principe est tranché) | A. Relevé heure par heure, 24 lignes · B. Second scénario complet | **A** : seuls les totaux d'hier sont affichés. Le Pilote fait confirmer. |
| T-10 | Forcer l'heure pour les captures et la restitution | A. Paramètre dans l'adresse (`?heure=11:48`), signalé en pied de page · B. Champ dans le pied de page · C. Rien | **A** |

**Points de la version 1 toujours ouverts**

| N° | Question | Options | Recommandation |
|---|---|---|---|
| T-1 | Device de référence | A. Tablette 11″ paysage · B. Écran 24″ · C. Tablette portrait | **A** |
| T-2 | Ordre des blocs : bandeau et menu, compteurs, trains arrêtés, incidents ouverts, autres trains ; le reste replié | Valider, ou changer | Valider |
| T-2a | Place de la comparaison à hier | A. Dans les compteurs · B. Bloc à part · C. Phrase de synthèse | **A** |
| T-3 | Bilan supprimé / ajouté / conservé, mis à jour (`conception.md`, § 4) | Valider, ou reprendre un élément | Valider |
| T-4 | Modifications de données, mises à jour (`conception.md`, § 5) | Valider, ou en retirer | Valider |
| T-4b | Noms des clients | A. Noms fictifs plausibles, signalés · B. « Client A », « Client B » | **A** |
| T-4d | Seuil du retard | 5 min, affiché, à faire confirmer par les régulateurs | Valider comme valeur de travail |
| T-4e | « Arrêté » à la place de « Bloqué » | A. Arrêté · B. Bloqué | **A** |
| T-5 | Choix techniques, mis à jour : quatre fichiers, aucune bibliothèque, aucun graphique, une fonction « état à telle heure », mise à jour chaque minute, « client prévenu » effacé à 00 h 00 | Valider, ou modifier | Valider |

L'ancien T-5a (appeler le client) est tranché avec T-8 : oui, téléphone ou mail. L'ancien T-4a (un ou deux trains arrêtés) n'a plus d'objet.

Pas à trancher maintenant : les cinq questions sur les seuils (`conception.md`, § 7).

## 4. Décisions d'Alexis

| Date | Décision | Ses mots (transmis par le Pilote) |
|---|---|---|
| 12/12/2026 | La formulation « Pire qu'hier : +2 » est refusée ; le traitement doit dépendre du sens. | « le "pire qu'hier" en formulation est horrible. ca doit etre dynamique en fonction de si c'est bien ou non. » |
| 12/12/2026 | « Client prévenu » : à justifier, rien d'inféré ne doit passer pour un fait. | « Comment fonctionne le "client prévenu" parce que j'ai pas ca dans le brief, comment tu sais que ca fonctionne comme ca, et c'est qui le client » |
| 12/12/2026 | Ajouter le taux de ponctualité et le nombre de trains en circulation ; retirer le compteur « Incidents ouverts ». | « Je pense qu'il faut rajouter le taux de poncutalité ainsi que le nombre de train en circulation. Le kpi de incidentrs ouverts fait doublon vu qu'il est indiqué dans la rubrique sur la droite » |
| 12/12/2026 | Il y a un menu de navigation, même sans pages derrière. | « il doit y avoir un menu de navigation meme sans les pages derrière, donc retravaille inteligemment le menu » |
| 12/12/2026 | L'heure est entièrement dynamique : départ à 00 h 01, remise à zéro à 00 h 00, mêmes chiffres à la même heure quel que soit le jour. | « fait en sorte que l'horaire soit dynamique à 100%, on part d'une base a 00h01, et un reset a 00h00. Donc meme si on est mardin jeudi ou samedi, à 9h48 sur chaque jour on aura les meme stat » |
| 12/12/2026 | Le client est le client dont le train transporte la marchandise. | « tu as bien raison, le client est le client de marchandises du train, donc c'est important. » |
| 12/12/2026 | « Satisfaction client » est retirée. | « la satisfaction client n'est pas nécessaire dans un train de marchandises. » |
| 12/12/2026 | T-8 : le bouton est une action « Prévenir le client », qui ouvre deux choix. | « apres avoir appuyé sur prévenir client, y'a deux choix : mail ou téléphone. » |
| 12/12/2026 | T-4f : une seconde série, inventée, pour la veille. | « Alors invente une seconde série pour avoirdes chiffres différent pour les stats de la veille » |
| 12/12/2026 | D-045 : aucun bandeau, carte ou alerte avec un filet d'accent épais sur le côté. | « les banners avec la bordure sur le coté un peu épaisse fait bcp bcp trop ia, retire moi ca » (dit sur la page d'essai de la marque) |

## 5. Ce qui n'a pas marché

- **Mauvais rôle au lancement.** La première consigne me faisait lire la fiche 2a ; je me suis présenté comme Référent marque SNCF. Le Pilote a réattribué le rôle. Rien n'avait été écrit.
- **La version 1 a été reprise sur cinq points.** Quatre de mes recommandations n'ont pas tenu :
  - j'avais proposé de n'avoir aucun menu : Alexis en veut un ;
  - j'avais supprimé le taux de ponctualité et les trains en circulation au lieu de les recalculer ;
  - j'avais recommandé une heure figée à 11 h 48 : Alexis veut l'horloge réelle ;
  - la formulation « Pire qu'hier : +2 » a été refusée.
- **J'avais présenté « Client prévenu » sans dire que c'était une hypothèse.** Le brief ne dit ni qui est le client, ni comment on le prévient, ni où cela se note. Alexis l'a relevé ; la version 2 sépare les faits du brief de mes suppositions (`conception.md`, § 3).
- **Mes trois options sur « Client prévenu » étaient à côté.** Alexis n'a retenu ni le décompte seul ni la simple déclaration : il veut une action, avec mail ou téléphone. J'avais déconseillé l'option qui s'en approchait, au motif que le moyen de prévenir serait inventé.
- **Une commande a supprimé une section de `conception.md` sans la remplacer** (chemin Windows mal lu par l'outil). Vu à la relecture des titres, section réinsérée aussitôt ; une copie avait été faite avant.
- **Le script de capture de l'audit ne marche pas sur une autre page.** Sa mesure vise les sélecteurs du prototype : il s'est arrêté après deux captures. J'ai écrit `design/outils/captures.mjs`, même pilotage, mesure générique.
- **Un bloc mal placé dans le fil de fer v1.** Sur 24″, le bloc replié flottait en bas de la colonne de droite. Vu sur la capture, corrigé.
- **La skill impeccable n'est pas suivie à la lettre.** `shape` demande un entretien avec l'utilisateur puis un choix de direction visuelle. L'entretien passe par le Pilote ; la direction visuelle attend le design system. L'outil demande aussi de brancher son détecteur automatique : non fait, par décision (`CLAUDE.md`).

## 6. Prompts clés

Consigne d'Alexis dans cette session, mot pour mot :

- « Lis CLAUDE.md puis agents/2a-marque-sncf.md, et dis moi qui tu es » — la ligne de lancement collée par erreur, à l'origine du mauvais rôle.

Ses cinq retours sur le fil de fer v1, puis ses quatre réponses sur le client et la veille, transmis par le Pilote, sont cités mot pour mot en section 4 : ils ont produit la version 2 et sa mise à jour.

Échanges qui ont changé mon travail :

- Pilote → agent 4 : attribution du rôle d'agent 4. A changé : toute la mission.
- Agent 4 → Pilote : cinq incohérences relevées dans la fiche. A changé : la fiche 4 et `CLAUDE.md` ont été corrigés, le déploiement se fait depuis la racine.
- Pilote → agent 4, 15 h 11 : départ pour la structure seule, sans valeur de marque. A changé : la conception est découpée en deux temps, le fil de fer est en noir et blanc.
- Pilote → agent 4 : les cinq retours d'Alexis, avec quatre remarques du Pilote (hier vaut aujourd'hui si le scénario se rejoue ; scénario utile à toute heure ; remise à zéro de « client prévenu » ; heure à pouvoir forcer). A changé : `data.js` devient un scénario sur 24 heures, et quatre points à trancher s'ajoutent.
