# Rapport de l'agent 4 — Concepteur-intégrateur

12/12/2026 · départ donné à 15 h 11 pour la structure (phase A, hors marque) · version 1 remise à 15 h 19 · version 2 remise à 15 h 33 · **mise à jour remise à 15 h 44 (mail ou téléphone, série de la veille), en attente de la décision d'Alexis**.

## 1. Résultat

- `design/conception.md`, version 3, validée par Alexis sauf T-8a : device de référence, hiérarchie, compteurs, comparaison à hier, menu, « client prévenu », bilan supprimé / ajouté / conservé, scénario de données sur 24 heures, choix techniques.
- `design/fil-de-fer.html`, version 3 (menu à six entrées, définitions en légende) : fil de fer basse fidélité, sans couleur ni police de marque. Page figée à 11 h 48 ; les quatre compteurs portent des chiffres d'illustration.
- `design/fil-de-fer-etats.html` : la ligne d'un train arrêté à chaque étape de « Prévenir le client » (téléphone ou mail), avec les deux options de fin.
- `design/captures/fil-de-fer-*.png` : six captures du fil de fer, trois formats × premier écran et page entière, et une capture de la planche d'états.
- `design/fil-de-fer-mesures.json` : position des blocs, taille des boutons, débordements.
- `design/outils/captures.mjs` : script de capture, repris de celui de l'audit avec une mesure générique.
- `design/v1/` : les versions 1 et 2 (conception, fil de fer, captures de la v1), gardées comme trace.

Non fait, par consigne : le point 5 (zones grises de la marque) et tout rendu visuel, qui attendent le design system SNCF validé. Le scénario sur 24 heures n'est pas écrit : sa taille est à trancher. Aucun fichier dans `refonte/`.

## 2. Preuves

- **Lu** : `CLAUDE.md`, la fiche 4, `case/brief.md`, `PRODUCT.md`, `audit/audit.md`, `audit/annexes.md`, `audit/RAPPORT.md`, `case/prototype/index.html` et `data.js`, `brand/sncf/zones-grises.md` (pour préparer les questions, sans rien en retenir), `memoire/ETAT.md`.
- **Chaque bloc de la page** renvoie à un verbatim ou à un problème numéroté de l'audit (`conception.md`, § 2 et 4).
- **Fil de fer v3 mesuré** aux trois formats validés, Chromium 1248 du poste : aucun débordement horizontal. Tablette paysage : bandeau et menu, compteurs, trains arrêtés (bas à 750 px) et incidents ouverts (623 px) tiennent dans la fenêtre de 834 px. Portrait : compteurs et trains arrêtés tiennent (1016 px sur 1194), les incidents ouverts sont coupés ; les six entrées du menu tiennent sur un rang. Écran 24″ : toute la page tient (1043 px sur 1080). Les trois captures de premier écran ont été regardées.
- **Version 1** : totaux recalculés sur les dix trains de `data.js` (165 min de retard cumulé, identique à l'audit).
- **Coordonnées fictives vérifiées** le 12/12/2026 avant d'être écrites : racine `02 61 91` réservée par l'Arcep aux œuvres audiovisuelles (décision n° 2018-0881, section 2.5.12, fiche Légifrance) ; domaine `.example` réservé par la RFC 2606. Limite : la version consolidée de la décision Arcep n'a pas été relue.
- **Non vérifié** :
  - le lien d'appel et l'ouverture de la messagerie sur une vraie tablette ;
  - les chiffres des quatre compteurs du fil de fer v2 sont des illustrations, pas des calculs ;
  - la variante à cinq compteurs n'est pas capturée, sa largeur est calculée ;
  - aucun essai sur tablette réelle, au soleil, avec des gants ;
  - la vraisemblance ferroviaire des données ajoutées repose sur ma connaissance générale, sans source.

## 3. À trancher

T-1 à T-10 sont tranchés, T-8a compris (option B, D-052). Restent les huit points du **point 5 : ce que la marque ne dit pas**, numérotés Z-1 à Z-8. Mesures : `design/mesures-contraste.md`, produit par `design/outils/mesures-contraste.mjs` (contraste WCAG 2.x, APCA à titre indicatif, écart entre aplats en vision normale et simulée, sensibilité au reflet, taille physique des cibles). Toutes les couleurs citées sont des valeurs du référentiel ; je ne propose aucune couleur hors marque.

Ce que j'ai lu avant de proposer : `brand/sncf/referentiel.md`, `zones-grises.md`, `tokens.css`, et le code des composants WCS dans la copie du dépôt faite par 2a (`button`, `alert`, `badge`, `card`, `list-item`, `header`, `tabs`, `com-nav`, `style/focus-outline.scss`).

### Z-1 — Statuts du métier, à partir des quatre statuts de WCS

WCS n'a pas d'étiquette de statut : `wcs-badge` n'a que deux couleurs, aucune de statut. L'étiquette est donc un ajout de l'outil métier. Je la compose avec la recette de `wcs-alert` (fond clair du statut, contour de 1 px sur tout le pourtour, icône Material, texte en `text.primary`) et la forme de `wcs-badge` (rayon de 10 px, graisse medium). Chaque statut porte toujours un mot et une icône : la couleur n'est jamais seule.

| État du métier | Statut WCS | Forme | Couleurs (valeurs de la marque) | Contraste mesuré |
|---|---|---|---|---|
| Train arrêté ; délai d'une heure dépassé ; incident de gravité « Critique » | critique | étiquette pleine, icône `error` | blanc sur `#c80e0e` | 5,96:1 (AA) |
| Incident de gravité « Haute » ; comparaison « Dégradation » | critique | étiquette claire, contour 1 px | `#c80e0e` sur `#fcf3f3` | 5,46:1 (AA) |
| Train en retard ; incident de gravité « Moyenne » | avertissement | étiquette claire, contour 1 px, icône `warning` | `#4a412a` sur `#fcf5e1` | 9,27:1 (AAA) |
| Train annulé ; incident de gravité « Basse » ; comparaison « Stable » | aucun | étiquette neutre, contour 1 px en bordure forte | `#333333` sur blanc, contour `#747678` | 12,63:1 ; contour 4,56:1 |
| Client prévenu ; incident résolu ; comparaison « Amélioration » | succès | icône `check_circle` et texte, sans aplat | icône `#008566`, texte `#333333` | icône 4,62:1 ; texte 12,63:1 |
| À l'heure, arrivé, prévu | aucun | texte seul | `#4d4f53` sur blanc | 8,21:1 (AAA) |

Trois choix à valider dans ce tableau :

- **a. Pas de vert pour « à l'heure ».** La couleur est réservée à ce qui ne va pas (verbatim 1). Ce que ça coûte : pas de vert rassurant sur la page ; un train à l'heure est une ligne de texte dans un bloc replié.
- **b. Pas d'aplat ambre.** C'est le couple qui s'effondre le premier quand le reflet monte (5,85:1 en intérieur, 1,76:1 dans l'hypothèse la plus dure, contre 2,40:1 pour le blanc sur rouge). Le retard est donc en étiquette claire à texte foncé.
- **c. La comparaison à hier est colorée**, en version claire, pour que le rouge plein reste aux trains arrêtés. Ce que ça coûte : du rouge à deux endroits de la page. L'autre option est de la laisser sans couleur (mot et forme seulement, comme sur le fil de fer). Je recommande la couleur : « est-ce pire qu'hier » est une des deux choses à savoir en cinq secondes (verbatim 2).

Les aplats rouge et vert se confondent pour une personne deutéranope (écart mesuré : 10, contre 30 en vision normale). Avec cette proposition ils ne sont jamais côte à côte sous la même forme : le rouge est un aplat, le vert une icône.

### Z-2 — Les deux valeurs de la marque qui échouent au contraste

- Vert `#00b388` (2,69:1 sur blanc) : jamais utilisé. Le succès passe par `#008566`, que WCS nomme `surface.success.default` (4,62:1).
- Ambre `#daaa00` (2,16:1 sur blanc ; 1,98:1 en icône sur son fond clair, tel que `wcs-alert` le compose) : jamais en texte ni en icône. Texte et icône d'avertissement en `#4a412a`, que WCS nomme `foreground.warning` (9,27:1 sur le fond clair). L'ambre ne reste que dans le contour de 1 px de l'étiquette, où il ne porte aucune information.
- Ce que ça coûte : l'icône d'avertissement n'a pas la couleur de celle de `wcs-alert`. Aucune couleur dérivée, rien hors marque.
- Autre option : dériver un ambre et un vert plus foncés (hors marque, à mesurer). Je ne la recommande pas : la marque fournit déjà ce qu'il faut.

### Z-3 — Lisibilité en plein soleil

Aucune norme trouvée pour l'usage en extérieur. Seuils disponibles : WCAG 2.2, critères 1.4.3 (4,5:1, AA), 1.4.6 (7:1, AAA) et 1.4.11 (3:1 pour un élément graphique) ; SNCF s'engage sur le niveau AA (référentiel, § 8).

Ce que montre le calcul de sensibilité (hypothèse de travail, pas une mesure de soleil) : quand le reflet monte, tous les couples se tassent et le classement ne change pas. Dans l'hypothèse la plus dure, le noir sur blanc plafonne à 3:1, le texte primaire sur blanc tombe à 2,81:1, le blanc sur rouge à 2,40:1, la bordure courante à 1,27:1. La couleur ne sauve rien ; ce qui tient, c'est l'écart de luminance, la taille et la graisse.

Proposition :

- Sur la tablette, tout ce qui se lit pour agir (numéro du train, état, échéance, libellé des boutons) est à **7:1 au moins**, en 18 px au moins, graisse heavy pour l'essentiel. En pratique : `#333333` sur blanc (12,63:1) ou blanc sur la couleur de marque (11,98:1).
- L'étiquette rouge reste à 5,96:1 : le mot « Arrêté » est doublé par le titre de la ligne en `#333333`. Le rouge foncé de la palette (`#960b0b`, 8,94:1) existe, mais WCS ne lui donne aucun rôle, et il ne gagne presque rien au reflet (2,64:1 contre 2,40:1) : je ne le retiens pas.
- Le texte tertiaire (`#747678`, 4,56:1) ne porte aucune information sur la tablette. La bordure courante (`#d7d7d7`, 1,44:1) ne porte jamais seule la structure : les blocs se séparent par l'espace et les titres ; le contour d'un élément actionnable est en bordure forte ou à la couleur de marque.
- **Pas de mode « extérieur » à activer** : la même personne passe de la salle au quai, et un réglage de plus est un geste de plus avec des gants. Une seule page, contrastée pour tous. Ce que ça coûte : sur le 24″, une page plus appuyée que nécessaire.
- Pas de thème sombre (la marque n'en a pas).

Non vérifié et à dire au jury : aucun essai au soleil, sur aucune tablette.

### Z-4 — Cibles tactiles avec des gants

Ce que disent les sources :

- WCAG 2.2 : 24 px au minimum (critère 2.5.8, AA), 44 px (critère 2.5.5, AAA). Rien sur les gants.
- WCS : le plus grand bouton de `wcs-button` fait 48 px ; la plus grande taille de composant, 56 px.
- Un article universitaire (« Touch Zone Sizing for Mobile Devices in Military Applications », Springer) attribue à la norme MIL-STD-1472 une zone tactile d'au moins 15 mm de côté et 3 mm d'écart, **sans gants**, et relève une précision moindre avec des gants (petit échantillon). Je n'ai pas lu la norme elle-même : source de seconde main.

Sur une tablette de 11 pouces affichant 1194 × 834 px (5,21 px par millimètre, modèle de tablette non donné par le brief) : 48 px = 9,2 mm ; 56 px = 10,7 mm ; 72 px = 13,8 mm ; 80 px = 15,3 mm.

| Option | Taille des actions « Prévenir le client », « Téléphone », « Mail », « Client prévenu », « Pas joint » | Ce que ça coûte |
|---|---|---|
| A | 56 px, la plus grande taille de la marque (10,7 mm) | Reste dans la marque ; sous le seul repère chiffré trouvé |
| B | 72 px (13,8 mm) | Hors tailles de composant de la marque ; 16 px de plus par train arrêté |
| **C (recommandée)** | 80 px (15,3 mm), écart de 16 px (3 mm) entre deux cibles ; 56 px pour le reste (lignes, menu, replis) | Hors marque (composée de deux valeurs de la marque, 56 + 24) ; 24 px de plus par train arrêté, à vérifier sur le premier écran |

Dans les trois cas : ces tailles ne valent que pour un écran tactile (détecté par le type de pointeur, pas par la largeur) ; à la souris, les boutons font 48 px, comme `wcs-button`. Aucun geste, aucun appui long, rien qui ne s'obtienne qu'au survol.

Limite à dire : un écran capacitif peut ne pas réagir à un gant épais. C'est une affaire de matériel, la page n'y peut rien.

### Z-5 — Densité et taille de texte

- **Deux densités, selon le pointeur** : à la souris (24″), lignes de 48 px, texte de 16 px, secondaire de 14 px ; au doigt (tablette), lignes de 56 px au moins, texte de 18 px, secondaire de 16 px. Le 12 px de la marque n'est jamais utilisé.
- Autre option : une seule densité, celle de la tablette, partout. Plus simple, mais le 24″ montre moins de trains.
- Ce que ça coûte : deux réglages à tenir et à contrôler.

### Z-6 — Tableau

Pas de tableau sur la page d'accueil (structure déjà validée) : des listes de lignes, sur le modèle de `wcs-list-item` (marge intérieure de 16 px, filet de 1 px, titre en heavy, fond bleu très clair au survol). Le composant de tableau de la marque (`wcs-grid`) n'est pas utilisé. Rien à trancher, sauf avis contraire.

### Z-7 — Focus

WCS : contour **en tirets** de 2 px, `#002d51`, décalé de 4 px (`src/style/focus-outline.scss`). 14,05:1 sur blanc, 12,88:1 sur la surface secondaire. Je le reprends tel quel. Il devient invisible sur un fond à la couleur de marque (1,17:1) : voir Z-8.

### Z-8 — Bandeau : blanc comme dans WCS, ou à la couleur de marque ?

Trouvé en lisant le code : `wcs-header` est **blanc** (`surface.primary`), avec un filet bas de 1 px, 64 px de haut, un logo de 32 px et un titre de 16 px en medium. `tokens.css` donne pourtant un rôle `--couleur-bandeau-fond` à la couleur de marque.

| Option | Ce qu'elle donne | Ce que ça coûte |
|---|---|---|
| **A (recommandée)** : bandeau blanc, comme `wcs-header` | Logo en couleurs sur blanc (8,86:1 à 5,11:1) ; focus WCS visible partout ; page courante marquée par un trait de 4 px à la couleur de marque, comme `wcs-tabs` | La couleur de marque n'apparaît plus que dans les boutons, les liens et le trait du menu |
| B : bandeau à la couleur de marque | Texte blanc à 11,98:1 | Le logo SNCF Groupe y est illisible (1,35:1 à 2,35:1) ; le focus WCS aussi (1,17:1), il faut un focus blanc hors recette WCS ; aucun composant WCS ne fait ce bandeau |

### Deux choix de conception sur lesquels Alexis peut revenir

- **Menu** : un appui sur une entrée sans page affiche « La page … n'est pas réalisée dans cet exercice », plutôt que des entrées inertes et grisées.
- **Compteurs** : définitions sorties des cartes, réunies dans une ligne de légende.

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
| 12/12/2026 | D-049 : toutes mes recommandations sont suivies (T-1, T-2, T-2a, T-3, T-4, T-4a, T-4b, T-4d, T-4e, T-5, T-7, T-9, T-10) ; le menu reçoit deux entrées de plus, Planning et Carte réseau. | « un onglet planning et carte réseau serait intéressant a avoir je pense dans le menu. Je suis tes recommandations sur tous les T. » |
| 12/12/2026 | D-052 : T-8a, option B. Après « Téléphone » ou « Mail », la ligne affiche l'appel ou le message lancé, avec « Client prévenu » et « Pas joint, réessayer » ; le décompte continue jusqu'à la confirmation. | « Le déroulé proposé : je propsoe l'option B » |
| 12/12/2026 | D-053 : la marque est WCS, déclinaison « SNCF Groupe », bleu  ; Rail Logistics Europe n'est pas retenu. | « Gardons les valeurs WCS alors, cloturons le point. » |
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
