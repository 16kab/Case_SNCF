# Conception de la page refondue — structure, version 3

Agent 4 (Concepteur-intégrateur) · 12/12/2026, 15 h 46 · phase A, points 1 à 4 et 6 · **validée par Alexis le 12/12/2026 (D-049) ; T-8a tranché ensuite (D-052) ; la page construite et ses reprises sont au § 8**

Trois versions : la 1 et la 2 sont conservées dans `design/v1/`. Les changements sont signalés par **[v2]** (cinq retours d'Alexis sur le fil de fer), **[v3]** (mail ou téléphone, série de la veille, puis validation : six entrées de menu, définitions sorties des compteurs).

## Où en sont les décisions

« Je suis tes recommandations sur tous les T. » — Alexis, 12/12/2026.

| Point | Décision | Par |
|---|---|---|
| T-1 | Device de référence : tablette 11″ en paysage ; page livrée aux trois formats | Alexis, sur recommandation |
| T-2, T-2a | Ordre des blocs ; comparaison à hier dans les compteurs | Alexis, sur recommandation |
| T-3 | Bilan supprimé / ajouté / conservé | Alexis, sur recommandation |
| T-4, T-4b, T-4d, T-4e | Modifications de données ; noms de clients fictifs ; seuil du retard à 5 min ; « Arrêté » | Alexis, sur recommandation |
| T-4a | Scénario d'une cinquantaine de trains sur 24 heures | Alexis, sur recommandation |
| T-4c | Heure entièrement dynamique | Alexis, contre ma recommandation (heure figée) |
| T-4f | Relevé de la veille, distinct du scénario du jour | Alexis |
| T-5 | HTML, CSS et JavaScript sans bibliothèque | Alexis, sur recommandation |
| T-6 | Menu dans le bandeau du haut ; six entrées, dont Planning et Carte réseau ajoutées par lui ; une septième, « Analyse », ajoutée par lui le 12/12 (D-083) | Alexis |
| T-7 | « Dégradation · 2 de plus qu'hier » : étiquette de sens, puis écart en mots. Remplacé sur la page par un glyphe nu et l'écart (D-064, D-069, § 8) | Alexis, sur recommandation |
| T-8 | « Prévenir le client », puis mail ou téléphone | Alexis, contre mes trois options |
| T-9 | Quatre compteurs, sans le retard cumulé. Depuis D-066, le retard cumulé remplace la ponctualité au départ (§ 8) | Alexis, sur recommandation, puis D-066 |
| T-10 | Heure forcée par un paramètre dans l'adresse, signalée en pied de page | Alexis, sur recommandation |
| T-8a | Tranché : option B, le client est noté prévenu après confirmation (§ 3) | Alexis (D-052) |
| Point 5 | Zones grises de la marque : points Z-1 à Z-8 validés (`RAPPORT.md`, § 3) | Alexis (D-058) |

Ce document ne contient aucune couleur, aucune police, aucune valeur de marque : il a été écrit avant la validation du design system SNCF (D-060). Le point 5 de la phase A (zones grises) est venu après, à partir des questions du § 7 ; il est validé (D-058).

Fil de fer : `design/fil-de-fer.html` (noir, blanc, gris, police par défaut du navigateur) ; états de « Prévenir le client » : `design/fil-de-fer-etats.html`. Captures aux trois formats validés : `design/captures/fil-de-fer-*.png`. Mesures : `design/fil-de-fer-mesures.json`.

Chaque choix ouvert porte un numéro **T-n**, repris dans « À trancher » de `design/RAPPORT.md`.

## 1. Device de référence — T-1 (validé : option A)

Le brief laisse le choix, « à justifier ». Il ne dit pas quelle part des 30 à 40 ouvertures se fait sur tablette ; je ne la suppose pas.

| Option | Ce que ça veut dire | Conséquences |
|---|---|---|
| **A. Tablette 11″ en paysage (1194 × 834)** — recommandée | La page est dimensionnée pour le quai : texte, cibles et quantité d'information sont réglés là. L'écran 24″ reçoit les mêmes éléments, avec plus de choses visibles à la fois. | Tout ce qui passe sur le quai passe en salle ; l'inverse est faux (problème 1 de l'audit). Coût : la page est moins dense en salle que ce qu'un écran 24″ permettrait. |
| B. Écran 24″ (1920 × 1080) | La page est pensée dense pour la salle, puis adaptée à la tablette. | C'est ce que le prototype a fait, en pire. |
| C. Tablette 11″ en portrait (834 × 1194) | Une seule colonne partout. | En paysage et en salle, la moitié de l'écran reste vide ou s'étire. |

Recommandation : **A**. La tablette est au rang 1 de l'audit par votre décision ; c'est le support où la page échoue complètement et le plus exigeant. La page reste livrée aux trois formats. Je n'ai aucun élément pour choisir entre paysage et portrait sur le quai : je propose le paysage comme référence et le portrait comme format vérifié.

## 2. Hiérarchie — T-2 (validé)

### Ce que l'on voit dans les cinq premières secondes

Chaque bloc renvoie à un verbatim (V) ou à un problème de l'audit (P).

| Ordre | Bloc | Ce qu'il dit | Fondé sur |
|---|---|---|---|
| 0 | **Bandeau** **[v2]** | Nom de l'outil, menu de sept entrées (six jusqu'à l'ajout d'« Analyse »), date du jour et heure réelle. | P6 (rien n'est daté) ; menu : décision d'Alexis |
| 1 | **Quatre compteurs comparés à hier** **[v2]** | Trains arrêtés, trains en retard, retard cumulé (ponctualité au départ jusqu'à D-066), trains en circulation. Sous chaque nombre : l'écart avec hier à la même heure et son sens. Les définitions sont dans une ligne de légende sous les compteurs. | V1, V2, P4, P6 |
| 2 | **Trains arrêtés · clients à prévenir** | Un train par ligne : numéro, parcours, marchandise, client, heure et lieu d'arrêt, cause. À droite : « À prévenir avant 12 h 20 · reste 32 min » et le bouton « Prévenir le client » (§ 3). | V4, V1, P3 |
| 3 | **Incidents ouverts** | Du plus grave au moins grave, gravité en toutes lettres, lieu, heure, trains touchés. | V1, P5 |
| 4 | **Autres trains à surveiller** | Trains annulés, puis trains en retard du plus fort au plus faible retard. | V1, P5 |

Le reste, replié : trains à l'heure en circulation, trains arrivés aujourd'hui, incidents résolus. Chaque ligne de train se déplie (locomotive, wagons, tonnage, conducteur), sauf celles des trains arrêtés, qui portent l'action. Pied de page : « Exercice fictif, non affilié à SNCF ».

### Règles de fonctionnement

- **Rien n'est écrit en dur.** Compteurs, titres de bloc et états vides sont calculés à partir des mêmes données que les listes (P2, P6).
- **Les blocs ne changent pas de place.** Sans train arrêté, le bloc reste et dit « Aucun train arrêté ».
- **Tri des trains arrêtés** : délai dépassé d'abord, puis client à prévenir par temps restant croissant, puis clients déjà prévenus.
- **Statuts qui s'excluent** : arrêté, annulé, en retard, à l'heure, arrivé.
- **Aucune animation**, ni à l'ouverture ni à la mise à jour de chaque minute (P7).
- **Pas de défilement horizontal**, à aucun des trois formats (P1).
- **Aucun filet d'accent épais sur le côté** d'un bandeau, d'une carte ou d'une alerte (décision D-045).
- **Liens de l'exercice, hors de l'outil** : le pied, qui porte déjà « Exercice fictif, non affilié à SNCF », reçoit deux liens, « Audit » et « Process », vers le site de rendus, dans le même onglet (demande d'Alexis du 12/12 : « il me faut une possibilité de switch rapidement entre l'audit et l'app que je propose »). Rien dans le bandeau ni dans le menu, qui restent ceux de l'outil.
- **Les incidents se lisent, ils ne se saisissent pas ici** (décision d'Alexis du 12/12 : « incidents : page de lecture »). Le brief ne dit pas qui saisit les incidents ni par quel outil ; la page d'accueil les lit dans les données, comme le prototype. Hypothèse : ils sont saisis ailleurs (page « Incidents » ou outil de signalement). Pas de bouton « Signaler un incident » : il ne mènerait nulle part, ce que l'audit reproche au prototype (P8).

### Les compteurs — T-9 (validé : quatre compteurs) [v2]

Retours d'Alexis : ajouter le taux de ponctualité et le nombre de trains en circulation ; retirer « Incidents ouverts », qui double le bloc de droite.

| Compteur | Définition (affichée en légende jusqu'à D-070 ; depuis, écrite ici et dans `DESIGN.md` seulement) | Plus, c'est… |
|---|---|---|
| Trains arrêtés | en ligne, à l'arrêt | une dégradation |
| Trains en retard | 5 min de retard ou plus au départ, train ni arrivé ni arrêté ; un train attendu, pas encore parti, compte aussi | une dégradation |
| Retard cumulé (depuis D-066 ; « Ponctualité au départ » sur le fil de fer) | « 4 h 03 sur 24 départs » : minutes de retard au départ, additionnées pour tous les trains partis depuis minuit ; un départ en avance compte zéro | une dégradation |
| Trains en circulation | partis, pas encore arrivés, trains arrêtés compris ; suivi du nombre prévu dans la journée | ni l'un ni l'autre |

**[v3] Les définitions sortent des cartes.** Dans la version 2, chaque compteur tenait sur quatre lignes ; le Pilote l'a signalé à Alexis, qui n'a pas contredit. Chaque carte tient maintenant sur trois : le libellé, le nombre (suivi, pour la ponctualité et la circulation, de « 20 sur 28 » et « sur 48 prévus »), l'écart avec hier. Les définitions sont réunies dans une ligne de légende sous les compteurs. Gain mesuré : 22 px en paysage. Alexis peut revenir dessus.

Les deux nouveaux compteurs sont calculés et leur définition est écrite sur la page : l'audit reprochait au prototype un taux de 94,2 % et 47 trains que la liste contredisait (P6). La ponctualité est mesurée **au départ** parce que les données n'ont que les écarts au départ ; je l'écris dans le libellé pour ne pas la faire passer pour une ponctualité à l'arrivée.

**« Retard cumulé au départ » : je propose de le sortir** (quatre compteurs).
- A. Quatre compteurs (recommandé). Ponctualité et trains en retard disent déjà si les retards augmentent. Mesuré : les quatre tiennent sur un rang en paysage, sur deux rangs en portrait.
- B. Cinq compteurs, avec le retard cumulé. En paysage, chaque compteur passe de 277 à 219 px de large (calculé, non capturé), donc des définitions sur plus de lignes ; en portrait, il faut trois rangs (un compteur seul sur le dernier).

### La comparaison à hier — T-7 (validé : formulation A) [v2]

Retour d'Alexis : la formulation « Pire qu'hier : +2 » est refusée ; le traitement doit dépendre du sens.

Principe proposé : **l'écart est dit avec les mots du régulateur, et le sens est une étiquette à part**, qui change de mot et de forme, la couleur venant en plus quand la marque sera validée. Le sens est défini compteur par compteur (tableau ci-dessus) : un train arrêté de plus est une dégradation, un point de ponctualité de plus une amélioration, le nombre de trains en circulation n'est ni bon ni mauvais.

| Formulation | Exemple, trains arrêtés | Exemple, ponctualité | Avis |
|---|---|---|---|
| **A. Étiquette de sens + écart en mots** — recommandée | « Dégradation · 2 de plus qu'hier » | « Dégradation · 8 points de moins qu'hier » | Se lit sans calcul ; le sens ne dépend ni du signe ni de la couleur. C'est celle du fil de fer. |
| B. Valeur d'hier + étiquette de sens | « Hier : 0 · Dégradation » | « Hier : 79 % · Dégradation » | Plus factuel, mais le lecteur fait la soustraction. |
| C. Écart chiffré court + étiquette | « +2 · Dégradation » | « −8 pts · Dégradation » | Le plus compact ; le signe et le sens peuvent se contredire à l'œil (« −8 » en dégradation). |

**Remplacé sur la page (D-064, D-069) : un point d'exclamation ou une coche, sans fond, à côté de l'écart ; voir § 8.** Proposition d'origine, sur le fil de fer : trois états, **Dégradation** (étiquette pleine), **Amélioration** (étiquette à contour), **Stable** (étiquette en pointillé, « comme hier »). Pour « Trains en circulation », l'écart est dit sans étiquette de sens. Les mots eux-mêmes sont à votre main : « En hausse / En baisse » ne conviennent pas (ils disent la direction, pas le sens) ; « Moins bien / Mieux » sont une variante possible de « Dégradation / Amélioration ».

**T-2a (validé : A) — place de la comparaison** : A. dans les compteurs du haut (recommandé) ; B. dans un bloc à part ; C. une phrase de synthèse, déconseillée (la règle d'addition serait inventée).

### Le menu — T-6 (validé) [v2] [v3]

**Décidé par Alexis** : il y a un menu, même sans pages derrière ; il est dans le bandeau du haut ; il a six entrées, dont Planning et Carte réseau, qu'il a ajoutées (« un onglet planning et carte réseau serait intéressant a avoir je pense dans le menu »).

**Septième entrée, « Analyse », en dernière position.** Le chef de salle n'est pas un utilisateur du brief : c'est un ajout d'Alexis du 12/12 (« rajoute un onglet analyse dans les menus pour le chef de salle »). L'entrée « Analyse » donne une place à ce que la refonte a sorti de l'accueil parce que ce n'est pas du temps réel (ponctualité, causes des retards). La page n'a ni comptes ni rôles : l'entrée est visible de tous, sans page derrière, et sa réponse dit à qui elle est destinée.

Ordre proposé, du plus consulté en cours de service au plus ponctuel :

| Entrée | Pourquoi là |
|---|---|
| **Accueil** (page courante) | La page refondue |
| Trains | La liste complète de la cinquantaine de trains du jour |
| Incidents | Tous les incidents, résolus compris |
| Clients | Qui prévenir, et qui l'a déjà été (V4) |
| Planning | Ce qui est prévu ; ajouté par Alexis |
| Carte réseau | Où sont les trains et les incidents ; ajouté par Alexis |

Écartées : Wagons, Personnel, Analytics, RSE, Rapports, Notifications, Settings, Help Center. Aucun verbatim ne les appelle sur cet écran.

**Les entrées sans page [v3].** Dans la version 2, elles étaient encadrées en pointillé avec la mention « à venir » : elles se lisaient comme des emplacements vides, pas comme un menu. Dans la version 3 :

- elles ont l'aspect d'entrées de menu ordinaires, un cran moins appuyées que la page courante, qui est marquée par un trait dessous (un fond plein sur le fil de fer) ;
- un appui ne reste pas sans réponse : une ligne s'affiche sous le menu, « La page « Trains » n'est pas réalisée dans cet exercice », et elle est annoncée aux lecteurs d'écran ;
- elles ne mènent nulle part et ne changent pas d'adresse.

L'audit comptait 42 éléments d'apparence cliquable qui ne font rien : ici, l'entrée répond et dit la vérité. C'est mon choix de conception ; l'autre possibilité est de les rendre inertes et grisées, ce qui est plus discret mais laisse un appui sans réponse.

Mesuré : les six entrées tiennent sur une ligne dans le bandeau en paysage (bandeau de 77 px) et sur un rang de six entrées égales en portrait (bandeau de 141 px). Entrées de 56 px de haut (hypothèse de travail). Mesuré sur la page construite, avec sept entrées : un seul rang aux trois formats, sans débordement ni retour à la ligne ; en portrait, sept entrées égales de 112 px, « Carte réseau » y tient avec quelques pixels de marge (une entrée plus longue ne tiendrait pas) ; à 390 px, hors des formats du brief, trois rangs.

### Ce que disent les mesures du fil de fer v3

Tailles de travail (texte de 18 px, 16 px au plus petit, bouton de 64 px, lignes de 56 px), qui ne sont pas des seuils validés :

| Format | Entièrement visibles sans défiler | Sous le premier écran |
|---|---|---|
| Tablette paysage 1194 × 834 | Bandeau et menu, compteurs et légende (jusqu'à 280 px), trains arrêtés (750 px), incidents ouverts (623 px) | Autres trains à surveiller (à partir de 766 px), replis |
| Écran 24″ 1920 × 1080 | Toute la page (1043 px) | Rien |
| Tablette portrait 834 × 1194 | Bandeau et menu, compteurs (441 px), trains arrêtés (1016 px) | Incidents ouverts (à partir de 1032 px, coupés), autres trains |

Aucun débordement horizontal. En portrait, les incidents ouverts ne tiennent pas entièrement au premier écran. Limites : mesuré avec deux trains arrêtés et quatre incidents ; sans barre de navigateur ; les chiffres des compteurs sont des illustrations.

## 3. « Prévenir le client » — T-8 et T-8a tranchés [v3]

### D'où vient chaque élément

| Élément | Source |
|---|---|
| Un train arrêté oblige à prévenir le client dans l'heure ; c'est la régulatrice qui le fait ; aujourd'hui « de tête » | Brief, verbatim 4 |
| Le client est le client dont le train transporte la marchandise | **Alexis, 12/12** : « le client est le client de marchandises du train, donc c'est important ». Le brief ne le disait pas ; c'était mon hypothèse dans la version 2. |
| Après l'appui sur « Prévenir le client », deux choix : mail ou téléphone | **Alexis, 12/12** : « apres avoir appuyé sur prévenir client, y'a deux choix : mail ou téléphone ». Le brief ne dit pas comment on prévient. |
| L'heure se compte à partir de l'heure d'arrêt | Ma lecture du verbatim 4 |
| « De tête » veut dire : retenir quels trains sont arrêtés, depuis quand, et si le client a été prévenu | Mon interprétation |
| Le moment où la page considère le client comme prévenu | Alexis, 12/12 (D-052) : après confirmation, option B de T-8a |
| Noms, numéros et adresses des clients | Inventés (§ 5) |

### Le déroulé proposé

Planche : `design/fil-de-fer-etats.html`, capture `design/captures/fil-de-fer-etats-*.png`.

Tout se passe sur la ligne du train, sans fenêtre par-dessus la page et sans rien à saisir.

1. **À prévenir.** La ligne affiche « À prévenir avant 12 h 20 · reste 32 min » et le bouton « Prévenir le client ».
2. **Téléphone ou mail.** Un appui : deux boutons remplacent le premier, au même endroit, plus un bouton « Retour ». Le décompte reste visible.
   - **Téléphone** lance l'appel. Le numéro est écrit sur le bouton, pour pouvoir le composer d'un autre appareil si la tablette ne téléphone pas.
   - **Mail** ouvre un message déjà rédigé dans la messagerie de l'appareil : destinataire, objet (« Train LO-40346 arrêté à Messac-Guipry depuis 11 h 20 »), corps avec le train, le parcours, la marchandise, le lieu et l'heure d'arrêt, la cause. Avec des gants, il ne reste qu'à envoyer.
3. **Client prévenu.** La ligne affiche « Client prévenu par téléphone à 11 h 50, 30 min après l'arrêt » et un bouton « Annuler ». Le décompte est arrêté ; le train passe sous ceux qui restent à prévenir.

Si l'heure est passée sans que personne ait prévenu : le même bouton « Prévenir le client » et, dessous, en petit et en rouge, « Délai dépassé depuis 12 min », qui prend la place de « Reste … ». La ligne reste en tête de liste. (Le fil de fer d'origine écrivait « Délai dépassé depuis 12 min · limite 12 h 20 » au-dessus du bouton ; les libellés de la page construite sont au § 8, qui fait foi : « Client prévenu à 11 h 50 », « Pas prévenu » à la place d'« Annuler ».)

Coût en place : pendant l'étape 2, la ligne grandit d'une centaine de pixels (trois boutons au lieu d'un) et pousse le reste vers le bas, le temps du choix.

### T-8a — À quel moment le client est-il considéré comme prévenu ?

| Option | Déroulé | Avantage | Limite |
|---|---|---|---|
| A. Dès le choix du moyen | « Prévenir le client », puis « Téléphone » ou « Mail » : le décompte s'arrête. Deux appuis. | Le plus court avec des gants | Si le client ne décroche pas ou si le mail n'est pas envoyé, la page affiche « prévenu » à tort ; il faut penser à annuler |
| **B. Après confirmation** — recommandée | Après le choix, la ligne affiche « Appel lancé à 11 h 50 » et deux boutons : « Client prévenu » et « Pas joint, réessayer ». Le décompte continue jusqu'à la confirmation. Trois appuis. | La page ne dit « prévenu » que si la régulatrice le confirme | Un appui de plus, au retour de l'appel ou de la messagerie |

Recommandation : **B**. Un décompte arrêté à tort est plus grave qu'un appui de plus : c'est précisément l'oubli que le verbatim 4 veut éviter. Les deux options gardent « Annuler ».

Ce que la page ne peut pas savoir, dans les deux cas : si l'appel a abouti et si le mail est parti. Sans back-end, « prévenu » reste une déclaration de la régulatrice.

Non vérifié : le comportement d'un lien d'appel sur une tablette sans téléphonie, et l'ouverture de la messagerie, dépendent de l'appareil ; rien n'est essayé sur une vraie tablette.

Un train annulé oblige-t-il aussi à prévenir le client ? Le verbatim ne parle que des trains arrêtés. Tranché par Alexis le 12/12 : « le bouton aussi sur le train annulé ». La ligne d'un train annulé porte donc le même bouton de contact que celle d'un train en retard (même déroulé, sans délai ; le mail dit « annulé »), et la même mention « Client contacté à … » ensuite.

## 4. Bilan : supprimé, ajouté, conservé — T-3 (validé)

### Supprimé

| Élément du prototype | Raison |
|---|---|
| Bandeau « Welcome back, Admin! », « Tout roule ! », boutons « Exporter le rapport » et « insights IA » | Message faux écrit en dur, 228 px au premier écran (P2, P8) |
| Huit entrées de menu sur quatorze, recherche, cloche « 99+ », bascule de thème, portrait, encart « Upgrade to Pro » **[v2]** | Sans lien avec les quatre verbatims, ou fonctions inexistantes (P8) |
| Indicateur « Taux de ponctualité » **[D-066]** | Alexis, 12/12 à 16 h 43 : remplacé par le retard cumulé, « vu que ca parle de la meme chose globalement » |
| Indicateurs « Incidents ouverts », « Wagons disponibles », « Tonnage transporté », « CO2 évité » **[v2]** | Doublon du bloc des incidents, ou sans rapport avec la régulation en temps réel (P5, P6) |
| Indicateur « Satisfaction client » **[v3]** | Alexis, 12/12 : « la satisfaction client n'est pas nécessaire dans un train de marchandises » |
| Variations en pourcentage, toutes en vert avec une flèche vers le haut | Sans référence et de sens faux (P4) |
| Camembert « Causes des retards » | V2 : « les camemberts, je ne les lis jamais » |
| Courbe « Activité » et sélecteur « Aujourd'hui / 7 jours » | Deux séries sans nom ni unité (P4) |
| Tableau à onze colonnes, date répétée deux fois par ligne, lien « Voir plus » | Colonnes utiles hors champ sur tablette (P1) |
| Animations d'entrée, compteurs qui défilent, effets au survol | Près de deux secondes perdues à chaque ouverture (P7) |
| Émojis, « Lorem ipsum », nom « RailFlow AI », anglais, formats américains | P8, P10 |
| Tailwind, Chart.js, Google Fonts, service de portraits | Quatre dépendances extérieures (P12) |

### Ajouté

| Élément | Raison |
|---|---|
| Date et heure réelles, mises à jour chaque minute **[v2]** | P6 ; décision d'Alexis |
| Écart avec hier à la même heure, en mots, avec un glyphe de sens : coche ou point d'exclamation (une étiquette sur le fil de fer) **[v2, D-069]** | V2, P4 |
| Bloc « Trains arrêtés » : client, heure d'arrêt, heure limite, temps restant | V4, P3 |
| Action « Prévenir le client », puis téléphone ou mail, avec annulation **[v3]** | V4, V3 ; décision d'Alexis |
| Tri par urgence, gravité en mots | P5, P9 |
| Lien entre un incident et les trains qu'il touche | P3 |
| ~~Définition de chaque compteur et seuil du retard écrits en légende~~ — retirée de l'écran à la demande d'Alexis (D-070). Les définitions ne sont plus affichées ; elles restent dans ce document (§ 2) et dans `DESIGN.md`. Le problème 6 de l'audit (chiffres ambigus) n'a donc plus de réponse à l'écran sur ce point | P6 |
| Bouton pour contacter le client d'un train en retard ou annulé (téléphone ou mail, puis confirmation), et mention « Client contacté à … » sur la ligne **[D-071]** | Demande d'Alexis, 12/12 à 16 h 53 ; même déroulé que V4, sans délai |
| Mention rouge « Délai dépassé depuis … » sous le bouton quand l'heure est passée ; le bouton reste bleu **[D-070, repris le 12/12 vers 17 h 05]** | V4, V1 ; demandes d'Alexis |
| États vides calculés (« Aucun train arrêté ») | P2 |
| Réponse écrite quand on appuie sur une entrée de menu sans page **[v3]** | P8 : aucun appui sans réponse, aucun faux lien |
| Mention « exercice fictif, non affilié à SNCF » | `CLAUDE.md` |

### Conservé

| Élément | Ce qu'il devient |
|---|---|
| « Trains en circulation » **[v2]** | Gardé à la demande d'Alexis, recalculé à partir des données ; définition retirée de l'écran (D-070) |
| « Retard cumulé » **[D-066]** | Repris à la demande d'Alexis, à la place de la ponctualité ; recalculé (minutes de retard au départ des trains partis depuis minuit), comparé à la veille ; définition retirée de l'écran (D-070) |
| Un menu **[v2]** | Réduit à sept entrées, dans le bandeau : Accueil, Trains, Incidents, Clients, Planning, Carte réseau, Analyse (six jusqu'au 12/12 ; « Analyse » ajoutée par Alexis pour le chef de salle) |
| Les dix trains d'origine : numéro, parcours, marchandise, heures de départ, écart | Numéro, parcours, marchandise, heures de départ et écarts gardés (comparés au prototype par script, train par train). Deux trains changent d'état : LO-40339 (« En route », écart 0 dans le prototype) et LO-40318 (« Retard », 34 min) sont arrêtés une partie de la matinée dans le scénario, de 9 h 12 à 12 h 30 et de 7 h 10 à 8 h 50 (modification n° 5) |
| Locomotive, wagons, tonnage, conducteur | Dans le détail dépliable de chaque train, hors trains arrêtés |
| Les incidents : titre, lieu, heure, gravité, statut | Affichés, triés ; les résolus sont repliés |
| Statuts en toutes lettres | Gardés et agrandis |
| Types « Automobiles » et « Chimie », absents de la liste du brief | Gardés : je lis la liste du brief comme des exemples |

## 5. Données : un scénario sur 24 heures — T-4 (validé) [v2]

**Tranché par Alexis : l'heure est entièrement dynamique.** La page suit l'horloge réelle ; la journée démarre à 00 h 01 et se remet à zéro à 00 h 00 ; à la même heure, on voit les mêmes chiffres quel que soit le jour.

Conséquence : `data.js` ne décrit plus un instant mais **une journée type**, sans date, où chaque fait a son heure. Tout l'écran se calcule à partir de l'heure courante.

| Dans le scénario | Champs | Ce que la page en tire |
|---|---|---|
| Clients **[v3]** | nom, numéro de téléphone, adresse de courriel | qui prévenir, lien d'appel, message déjà rédigé |
| Trains | numéro, parcours, marchandise, client, locomotive, wagons, tonnage, conducteur ; départ prévu, départ réel (vide si annulé), arrivée | pas encore parti, en circulation, arrivé, annulé ; à l'heure ou en retard ; compteurs |
| Arrêts | train, heure de début, heure de reprise, lieu, incident en cause ; heure où le client a été prévenu, si le scénario le prévoit | trains arrêtés, heure limite, temps restant, délai dépassé |
| Incidents | titre, lieu, gravité, heure d'ouverture, de prise en charge, de résolution ; trains touchés | incidents ouverts, en cours, résolus |
| Hier **[v3]** | une seconde série, distincte de celle du jour (T-4f) | écarts des compteurs |
| Réglages | seuil du retard (5 min), délai pour prévenir (60 min) | lisibles et modifiables en direct |

**Ce que cela change par rapport au prototype, à signaler dans le rendu :**

| N° | Modification | Pourquoi | Nature |
|---|---|---|---|
| 1 | La date du 11/08/2026 disparaît des données ; il ne reste que des heures | Heure dynamique | Format |
| 2 | Ajout d'une heure d'arrivée à chaque train | Sans elle, pas de « trains en circulation » | Inventé |
| 3 | Ajout d'un client à chaque train, avec un numéro de téléphone et une adresse de courriel **[v3]** | V4 ; décision d'Alexis (mail ou téléphone) | Inventé : noms fictifs, numéros dans la tranche réservée à la fiction, adresses sur un domaine réservé aux exemples |
| 4 | Ajout de trains sur le reste de la journée (voir T-4a) | Le prototype n'a que dix départs, entre 5 h 40 et 11 h 04 : avant et après, la page serait vide | Inventé |
| 5 | Arrêts décrits à part, avec heure, lieu, reprise ; « Bloqué » devient « Arrêté ». Deux trains du prototype changent d'état : LO-40339 (« En route », écart 0 dans le prototype) et LO-40318 (« Retard », 34 min) sont arrêtés une partie de la matinée dans le scénario, de 9 h 12 à 12 h 30 et de 7 h 10 à 8 h 50 | V4, P3, P6 ; scénario sur 24 heures | Renommé et complété ; les deux arrêts ajoutés sont inventés |
| 6 | Incidents : ajout d'un identifiant, d'une heure de résolution, des trains touchés ; ajout d'incidents sur le reste de la journée | P3 ; scénario sur 24 heures | Complété et inventé |
| 7 | Incident « Lorem ipsum dolor sit amet » supprimé | P10 | Supprimé |
| 8 | Train annulé : écart « 0 min » devient vide | P6 | Corrigé |
| 9 | Statut « à l'heure » ou « en retard » calculé à partir de l'écart et du seuil | P6 | Règle ajoutée |
| 10 | Ajout d'une série de la veille, avec des chiffres différents de ceux du jour **[v3]** | V2 ; décision d'Alexis | Inventé |
| 11 | Suppression de `kpis`, `activity`, `delayCauses` | Remplacés par des compteurs calculés | Supprimé |

Les dix trains du prototype gardent leur parcours, leur marchandise, leurs heures et leurs écarts ; le train annulé perd son « 0 min » (n° 8). Ils ne restent pas tous dans leur état : LO-40339 (« En route », écart 0 dans le prototype) et LO-40318 (« Retard », 34 min) sont arrêtés une partie de la matinée dans le scénario, de 9 h 12 à 12 h 30 et de 7 h 10 à 8 h 50 (n° 5). LO-40346, « Bloqué » dans le prototype, y est arrêté de 11 h 20 à 13 h 10.

**Sous-choix :**

- **T-4a — Taille du scénario (validé : A, une cinquantaine de trains).**
  - A. Une cinquantaine de trains sur 24 heures (recommandé). C'est le chiffre du brief ; les compteurs deviennent plausibles (le défaut P6 venait de dix trains pour « 47 en circulation ») et la page est éprouvée à sa vraie charge. Coût : une quarantaine de trains inventés, à signaler.
  - B. Vingt à vingt-cinq trains. Moitié moins de données inventées ; la page écrit le nombre réel.
  - C. Les dix trains seulement. Rien d'inventé de plus, mais la page est vide avant 5 h 40 et après le début d'après-midi : si la restitution a lieu à 17 h, il n'y a rien à montrer.
  - Dans les trois cas, je propose **un arrêt toutes les trois heures environ**, pour qu'un décompte soit visible à toute heure, y compris tôt le matin et le soir. C'est un scénario de démonstration, pas une journée réaliste : à dire.
- **T-4f — La référence « hier » : tranché par Alexis [v3].** « Alors invente une seconde série pour avoir des chiffres différent pour les stats de la veille ». Si chaque jour rejouait le seul scénario du jour, hier à la même heure vaudrait exactement aujourd'hui. Il y a donc une seconde série, inventée et signalée comme telle. Forme retenue : un relevé de la veille heure par heure (24 lignes, une valeur par compteur), puisque seuls les totaux d'hier sont affichés ; la page prend la ligne de l'heure en cours. L'autre forme possible est un second scénario complet, exact à la minute mais qui double les données inventées.
- **T-4b — Noms des clients** (validé : A). A. Noms fictifs plausibles, signalés comme inventés (recommandé ; je ne peux pas garantir qu'aucun ne ressemble à une entreprise réelle). B. « Client A », « Client B ».
- **T-4d — Seuil du retard : 5 min** (validé comme valeur de travail). Il reproduit les statuts du prototype (4 min : à l'heure ; 11 min : en retard). Valeur de travail, pas une règle SNCF : à faire confirmer par les régulateurs.
- **T-4e — « Arrêté » à la place de « Bloqué »** (validé). Mot du verbatim 4 ; à faire confirmer.

L'ancien T-4a (un ou deux trains arrêtés à 11 h 48) n'a plus d'objet : le scénario en contient plusieurs dans la journée. L'ancien T-4c (heure figée ou non) est tranché.

Hypothèses de vraisemblance, sans source : les lieux et heures d'arrêt, les heures d'arrivée. Elles viennent de ma connaissance générale des lignes de l'ouest.

**Coordonnées fictives des clients [v3].** Elles sont prises dans des plages qui ne peuvent appartenir à personne, vérifiées le 12/12/2026 :

| Donnée | Plage retenue | Source |
|---|---|---|
| Numéros de téléphone | `02 61 91 xx xx`, l'une des six racines que l'Arcep réserve aux œuvres audiovisuelles et n'attribue à aucun opérateur (les autres : 01 99 00, 03 53 01, 04 65 71, 05 36 49, 06 39 98) | Décision n° 2018-0881 de l'Arcep, plan national de numérotation, section 2.5.12 : https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000037263033 |
| Adresses de courriel | domaine en `.example`, nom de premier niveau réservé à la documentation et aux exemples | RFC 2606 : https://www.rfc-editor.org/rfc/rfc2606 |

Limite : j'ai lu la liste des racines dans le résumé de la recherche et sur la fiche Légifrance de 2018 ; la décision a été modifiée depuis et je n'ai pas relu la version consolidée.

Dans le fil de fer, les quatre compteurs portent des **chiffres d'illustration** : le scénario s'écrit en phase B, dans `refonte/data.js`, avec la liste des modifications en tête de fichier. Les listes reprennent les dix trains du prototype à 11 h 48.

## 6. Choix techniques — T-5 (validé) [v2]

| Sujet | Proposition | Raison |
|---|---|---|
| Technique | HTML, CSS et JavaScript simples, sans étape de fabrication ni bibliothèque | Modification en direct ; aucune dépendance extérieure (P12) |
| Fichiers | `refonte/index.html`, `refonte/styles.css`, `refonte/data.js` (le scénario), `refonte/app.js` (calculs et affichage) | Un fichier par rôle |
| Calcul **[v2]** | Une fonction unique, « état à telle heure », qui lit le scénario et rend tout ce que la page affiche | Une seule règle à expliquer et à modifier ; la même fonction sert l'horloge réelle et l'heure forcée |
| Horloge **[v2]** | Heure du poste ; la page se recalcule à chaque minute, sans animation ; au passage de minuit, tout repart de zéro | Décision d'Alexis |
| « Client prévenu » **[v2]** | Mémorisé dans le navigateur avec la date du jour, le moyen (téléphone ou mail) et l'heure ; effacé à 00 h 00 ; lien « Réinitialiser la démonstration » en pied de page | Pas de back-end ; l'état doit survivre à une réouverture dans la journée |
| Téléphone et mail **[v3]** | Deux liens natifs : un lien d'appel et un lien de courriel dont l'objet et le corps sont remplis à partir du scénario | Aucun service extérieur ; c'est l'appareil qui appelle ou qui envoie |
| Heure forcée **[v2]** | Voir T-10 | Captures du Contrôleur, modification en direct |
| Valeurs de marque | `../brand/sncf/tokens.css` puis `../design/extensions.css` | Déjà décidé (`CLAUDE.md`) |
| Graphiques | Aucun | V2 ; pas de bibliothèque |
| Adaptation | Deux colonnes en paysage et sur 24″, une colonne en portrait ; mêmes blocs, même ordre | P1 |
| Accessibilité | Éléments natifs, focus visible, zones de page déclarées, page en français, aucune information portée par la couleur seule ; la mise à jour de chaque minute n'est pas annoncée aux lecteurs d'écran, sauf un délai qui passe à « dépassé » | P9 |
| États interactifs **[v2]** | Repos, survol, appui, focus, désactivé : chacun contrôlé par capture en phase B | Consigne relayée par le Pilote |
| Nombres et heures | Formats français (« 1 452 », « 11 h 48 ») | P10 |

**T-10 — Forcer l'heure (validé : A) [v2].** Les captures du Contrôleur et la restitution ont besoin d'une heure reproductible.
- A. Un paramètre dans l'adresse, par exemple `?heure=11:48` (recommandé). Rien à l'écran pour l'utilisateur ; quand l'heure est forcée, le pied de page le dit (« Heure forcée pour la démonstration »).
- B. Un champ « heure » dans le pied de page. Plus simple à montrer au jury, mais c'est un réglage de démonstration visible dans un outil métier.
- C. Rien : la page ne montre que l'heure réelle. Les captures ne sont plus reproductibles.

## 7. Questions préparées pour la suite (rien à trancher maintenant)

Elles dépendent du design system SNCF et seront chiffrées au point 5 :

1. **Taille des cibles avec des gants.** Le fil de fer prend 64 px pour l'action et 56 px pour une ligne ou une entrée de menu, comme hypothèse de travail.
2. **Contraste au soleil.** Niveau renforcé (7:1) pour ce qui est critique, ou niveau courant (4,5:1) avec des textes plus gros et plus gras ?
3. **Taille minimale du texte.** Le fil de fer ne descend pas sous 16 px.
4. **Couleurs de statut et de sens.** Arrêté, délai dépassé, en retard, annulé, à l'heure ; dégradation, amélioration, stable : quelles teintes de la marque, sachant que deux d'entre elles échouent au contraste (`brand/sncf/zones-grises.md`, point 2) ?
5. **Densité sur 24″.** Mêmes tailles que sur tablette, ou une version plus dense en salle ?

## Méthode et écarts

- Skill : impeccable `shape`, mode Operate. Sa phase d'entretien est remplacée par les points « À trancher » transmis au Pilote ; sa phase de direction visuelle attend le design system SNCF.
- Le fil de fer est écrit à la main, sans recherche modern-web-guidance : il sera jeté.
- Non fait : aucun essai sur une vraie tablette, au soleil ou avec des gants ; aucun essai avec des régulateurs ; le scénario sur 24 heures n'était pas écrit à cette date (il l'est depuis : `refonte/data.js`).

## 8. Ce que la construction a changé (12/12/2026, 16 h 12 ; reprises de 16 h 24, 16 h 43 et 16 h 51 comprises)

Les sections 1 à 6 décrivent la structure validée sur le fil de fer. La page construite s'en écarte sur les points suivants. Les premiers sont mes choix de construction ; les suivants répondent aux reprises demandées par Alexis (D-064, D-066, D-068, D-069).

| Sujet | Sur le fil de fer | Sur la page | Raison |
|---|---|---|---|
| Questions du § 7 | Cinq questions préparées | Tranchées : points Z-1 à Z-8, validés par Alexis (D-058) | Détail et options écartées dans `RAPPORT.md`, § 3 ; rôles dans `design/extensions.css` |
| Bandeau | Bandeau avec menu, 77 px en paysage | Bandeau blanc de `wcs-header`, 65 px, logo SNCF Groupe, menu sur le modèle de `wcs-tabs` | Z-8 |
| Légende des compteurs | Sous les compteurs | En bas de page, puis retirée de l'écran (D-070) | Alexis, 16 h 51 : « retire Hier : vendredi 11 décembre, à la même heure. […] » |
| Délai dépassé | Étiquette rouge « Délai dépassé » au-dessus du bouton | Sous le bouton, en petit et en rouge, « Délai dépassé depuis 12 min » ; « Reste … » disparaît dans cet état. Le bouton, passé au rouge à 16 h 55, est redevenu bleu vers 17 h 05 | Alexis, D-070 : « quand le délai est dépassé, le bouton devient rouge avec une mention délai dépassé en dessosu en petit » ; puis : « ok remet le bouton en bleu mais laisse le texte en rouge en dessous » |
| Trains en retard | Ligne dépliable, sans action | Bouton à icône pour contacter le client, sur les trains en retard et sur le train annulé ; après contact, « Client contacté à 11 h 48 par mail » sur la ligne : sous le texte, à 8 px, sur tablette ; à côté de l'étiquette à partir de 1800 px (retour d'Alexis : « doit plus respiré que ca […] sur pc elle doit etre a cote du badge ») | Alexis, « le bouton aussi sur le train annulé », et D-071 : « rajoute une icone a coté de ceux qui sont en retard permettant de les contacter aussi, + motif apres comme quoi ils ont été contacté » |
| Échéance | « À prévenir avant 12 h 20 · Reste 32 min » | « Reste 32 min », puis « avant 12 h 20 » sur la même ligne | Le temps qui reste se lit d'abord |
| Texte d'un train arrêté | Train, marchandise, client, arrêt, cause sur cinq à six lignes | Quatre lignes : train et parcours ; étiquette « Arrêté depuis… » et lieu ; client et marchandise ; cause | Faire tenir trois trains arrêtés dans le premier écran de la tablette |
| Incidents | Gravité, titre, état en trois colonnes | Gravité en étiquette, état dans la ligne de détail | Moins de retours à la ligne sur la colonne étroite |
| Boutons | 64 px et 56 px | Au doigt : 80 px pour le parcours « Prévenir le client », 56 px pour le reste ; à la souris : 48 px | Z-4, option C |
| Scénario | Parcours de 50 à 150 min, 38 trains ajoutés hors du créneau du prototype | Parcours de 70 à 210 min ; 4 des 38 trains ajoutés partent entre 9 h 40 et 11 h 15 ; relevé de la veille réécrit | À 11 h 48 la page ne montrait que 4 trains en circulation et aucun en retard |
| Retour en arrière après « Client prévenu » | Bouton « Annuler » | « Pas prévenu », en bouton discret | Remarque du Pilote, 16 h 14, puis Alexis, 16 h 24 : « Enleve le ",corriger" » |
| Ligne d'un train arrêté | Tout le texte à la même taille | Trois niveaux : train, « Reste 32 min » et bouton ; étiquette « Arrêté depuis 11 h 20 » et lieu ; client, marchandise et cause en texte secondaire | Alexis, 16 h 24 : « La hiérarchisation de l'info est pas bonne du tout » |
| Durée de l'arrêt | « Arrêté depuis 28 min » | Retirée : l'étiquette donne l'heure d'arrêt, la colonne de droite le temps qui reste et l'heure limite | La même information était écrite quatre fois |
| Comparaison à hier | Étiquette de sens en pastille | Un point d'exclamation (dégradation) ou une coche (amélioration), sans fond ni cercle, à côté de l'écart ; le mot reste pour les lecteurs d'écran | Alexis, D-064 : « ca reste de l'information donc ca doit etre plus petit » ; D-069 : « juste un check et juste un point d'exclamation » |
| Titre du bloc des trains arrêtés | Titre sur fond clair, contour gris | En-tête en aplat gris foncé (la surface inverse de la marque, `--couleur-surface-inverse`), texte clair, contour de la même couleur (bleu de marque de 16 h 34 à 16 h 48) | Alexis, D-064 : « je veux un bandeau plus foncé » ; D-066 : « en noir ou gris foncé » |
| Troisième compteur | Ponctualité au départ | Retard cumulé : « 4 h 03 sur 24 départs », « 28 min de plus qu'hier » | Alexis, D-066 : « La kpi de retard cumulés est intéressante a avoir à mettre a la place de ponctualité au départ » |
| « Reste 32 min » | Même taille que le reste | À la taille et à la graisse du numéro de train (24 px au doigt entre 16 h 34 et 16 h 48) | Alexis, D-066 : « le "reste 32mn" est tjrs très gros » |
| Menu | Bandeau blanc | Inchangé : un menu en bleu a été demandé (D-066) puis annulé (D-068), le logo y tombant à 1,35:1 | Alexis, D-068 : « ok annule le choix du menu en bleu alors » |

Contraste, après le rapport 1 du Contrôleur. Le seuil de 7:1 vise le numéro du train, l'échéance « Reste … » et le libellé des boutons (12,63:1 et 11,98:1). Les étiquettes de statut gardent les couleurs de la marque, sous ce seuil et au-dessus du minimum AA — mesures du Contrôleur (rapport 1, M2) : « Arrêté depuis … » et « Critique », blanc sur rouge, 5,96:1 ; « Haute », rouge sur rouge clair, 5,46:1 ; coches vertes de « Client prévenu » et de la comparaison à hier, 4,62:1 (icônes, seuil de 3:1). Décision d'Alexis du 12/12 sur M2, option A. La mention « Délai dépassé depuis … », en rouge sur blanc à la demande d'Alexis, est à 5,96:1 elle aussi : elle prend la place de l'échéance sans atteindre 7:1.

Pied de page : clair, par choix de l'outil (décision d'Alexis du 12/12, option A). Il ne se réclame pas de `wcs-footer`, qui est gris foncé à texte blanc ; il prend les rôles ordinaires de surface secondaire et de texte secondaire.

Mesures de la page construite (tactile simulé sur les deux formats tablette) :

| Format | Entièrement visible à l'ouverture, à 11 h 48 |
|---|---|
| Tablette paysage 1194 × 834 | Bandeau, compteurs (199 px), trains arrêtés (548 px), incidents ouverts (596 px), les trois replis (832 px). Avec trois trains arrêtés : 685 px (834 avant les reprises). « Autres trains à surveiller » commence à 612 px : une ligne entière et les trois quarts de la suivante (deux lignes et deux tiers avant les 16 px entre lignes, demandés au doigt par Alexis : « M1 : B ») |
| Tablette portrait 834 × 1194 | Bandeau et menu (106 px), compteurs (371 px), trains arrêtés (878 px), incidents ouverts (1185 px). En portrait, l'étiquette « Arrêté depuis … » est à droite, sur la rangée du train, le lieu dessous (demande d'Alexis du 12/12 ; 946 px avant) |
| Écran 24″ 1920 × 1080 | Toute la page : le contenu finit à 854 px, le pied touche le bas de la fenêtre (1080 px) |
