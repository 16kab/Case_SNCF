# Conception de la page refondue — structure, version 2

Agent 4 (Concepteur-intégrateur) · 12/12/2026 · phase A, points 1 à 4 et 6 · **proposition, rien n'est validé sauf ce qui est marqué « tranché »**

Version 2 : elle reprend les cinq retours d'Alexis sur la version 1 (conservée dans `design/v1/`). Ce qui a changé est signalé par **[v2]**.

Ce document ne contient aucune couleur, aucune police, aucune valeur de marque : le design system SNCF n'est pas encore validé. Le point 5 de la phase A (zones grises) viendra après ; les questions à y poser sont au § 7.

Fil de fer : `design/fil-de-fer.html` (noir, blanc, gris, police par défaut du navigateur). Captures aux trois formats validés : `design/captures/fil-de-fer-*.png`. Mesures : `design/fil-de-fer-mesures.json`.

Chaque choix ouvert porte un numéro **T-n**, repris dans « À trancher » de `design/RAPPORT.md`.

## 1. Device de référence — T-1 (ouvert, inchangé)

Le brief laisse le choix, « à justifier ». Il ne dit pas quelle part des 30 à 40 ouvertures se fait sur tablette ; je ne la suppose pas.

| Option | Ce que ça veut dire | Conséquences |
|---|---|---|
| **A. Tablette 11″ en paysage (1194 × 834)** — recommandée | La page est dimensionnée pour le quai : texte, cibles et quantité d'information sont réglés là. L'écran 24″ reçoit les mêmes éléments, avec plus de choses visibles à la fois. | Tout ce qui passe sur le quai passe en salle ; l'inverse est faux (problème 1 de l'audit). Coût : la page est moins dense en salle que ce qu'un écran 24″ permettrait. |
| B. Écran 24″ (1920 × 1080) | La page est pensée dense pour la salle, puis adaptée à la tablette. | C'est ce que le prototype a fait, en pire. |
| C. Tablette 11″ en portrait (834 × 1194) | Une seule colonne partout. | En paysage et en salle, la moitié de l'écran reste vide ou s'étire. |

Recommandation : **A**. La tablette est au rang 1 de l'audit par votre décision ; c'est le support où la page échoue complètement et le plus exigeant. La page reste livrée aux trois formats. Je n'ai aucun élément pour choisir entre paysage et portrait sur le quai : je propose le paysage comme référence et le portrait comme format vérifié.

## 2. Hiérarchie — T-2

### Ce que l'on voit dans les cinq premières secondes

Chaque bloc renvoie à un verbatim (V) ou à un problème de l'audit (P).

| Ordre | Bloc | Ce qu'il dit | Fondé sur |
|---|---|---|---|
| 0 | **Bandeau** **[v2]** | Nom de l'outil, menu de quatre entrées, date du jour et heure réelle. | P6 (rien n'est daté) ; menu : décision d'Alexis |
| 1 | **Quatre compteurs comparés à hier** **[v2]** | Trains arrêtés, trains en retard, ponctualité au départ, trains en circulation. Sous chaque nombre : sa définition, puis l'écart avec hier à la même heure et son sens. | V1, V2, P4, P6 |
| 2 | **Trains arrêtés · clients à prévenir** | Un train par ligne : numéro, parcours, marchandise, client, heure et lieu d'arrêt, cause. À droite : « À prévenir avant 12 h 20 · reste 32 min » et l'action. | V4, V1, P3 |
| 3 | **Incidents ouverts** | Du plus grave au moins grave, gravité en toutes lettres, lieu, heure, trains touchés. | V1, P5 |
| 4 | **Autres trains à surveiller** | Trains annulés, puis trains en retard du plus fort au plus faible retard. | V1, P5 |

Le reste, replié : trains à l'heure en circulation, trains arrivés aujourd'hui, incidents résolus. Chaque ligne de train se déplie (locomotive, wagons, tonnage, conducteur). Pied de page : « Exercice fictif, non affilié à SNCF ».

### Règles de fonctionnement

- **Rien n'est écrit en dur.** Compteurs, titres de bloc et états vides sont calculés à partir des mêmes données que les listes (P2, P6).
- **Les blocs ne changent pas de place.** Sans train arrêté, le bloc reste et dit « Aucun train arrêté ».
- **Tri des trains arrêtés** : délai dépassé d'abord, puis client à prévenir par temps restant croissant, puis clients déjà prévenus.
- **Statuts qui s'excluent** : arrêté, annulé, en retard, à l'heure, arrivé.
- **Aucune animation**, ni à l'ouverture ni à la mise à jour de chaque minute (P7).
- **Pas de défilement horizontal**, à aucun des trois formats (P1).
- **Aucun filet d'accent épais sur le côté** d'un bandeau, d'une carte ou d'une alerte (décision D-045).

### Les compteurs — T-9 [v2]

Retours d'Alexis : ajouter le taux de ponctualité et le nombre de trains en circulation ; retirer « Incidents ouverts », qui double le bloc de droite.

| Compteur | Définition affichée sous le nombre | Plus, c'est… |
|---|---|---|
| Trains arrêtés | en ligne, à l'arrêt | une dégradation |
| Trains en retard | en circulation, partis avec 5 min de retard ou plus | une dégradation |
| Ponctualité au départ | « 20 départs à l'heure sur 28 prévus depuis minuit » : part des départs prévus jusqu'à maintenant qui ont eu lieu avec moins de 5 min de retard ; un train annulé compte comme non ponctuel | une amélioration |
| Trains en circulation | partis, pas encore arrivés, trains arrêtés compris ; suivi du nombre prévu dans la journée | ni l'un ni l'autre |

Les deux nouveaux compteurs sont calculés et leur définition est écrite sur la page : l'audit reprochait au prototype un taux de 94,2 % et 47 trains que la liste contredisait (P6). La ponctualité est mesurée **au départ** parce que les données n'ont que les écarts au départ ; je l'écris dans le libellé pour ne pas la faire passer pour une ponctualité à l'arrivée.

**« Retard cumulé au départ » : je propose de le sortir** (quatre compteurs).
- A. Quatre compteurs (recommandé). Ponctualité et trains en retard disent déjà si les retards augmentent. Mesuré : les quatre tiennent sur un rang en paysage, sur deux rangs en portrait.
- B. Cinq compteurs, avec le retard cumulé. En paysage, chaque compteur passe de 277 à 219 px de large (calculé, non capturé), donc des définitions sur plus de lignes ; en portrait, il faut trois rangs (un compteur seul sur le dernier).

### La comparaison à hier — T-7 [v2]

Retour d'Alexis : la formulation « Pire qu'hier : +2 » est refusée ; le traitement doit dépendre du sens.

Principe proposé : **l'écart est dit avec les mots du régulateur, et le sens est une étiquette à part**, qui change de mot et de forme, la couleur venant en plus quand la marque sera validée. Le sens est défini compteur par compteur (tableau ci-dessus) : un train arrêté de plus est une dégradation, un point de ponctualité de plus une amélioration, le nombre de trains en circulation n'est ni bon ni mauvais.

| Formulation | Exemple, trains arrêtés | Exemple, ponctualité | Avis |
|---|---|---|---|
| **A. Étiquette de sens + écart en mots** — recommandée | « Dégradation · 2 de plus qu'hier » | « Dégradation · 8 points de moins qu'hier » | Se lit sans calcul ; le sens ne dépend ni du signe ni de la couleur. C'est celle du fil de fer. |
| B. Valeur d'hier + étiquette de sens | « Hier : 0 · Dégradation » | « Hier : 79 % · Dégradation » | Plus factuel, mais le lecteur fait la soustraction. |
| C. Écart chiffré court + étiquette | « +2 · Dégradation » | « −8 pts · Dégradation » | Le plus compact ; le signe et le sens peuvent se contredire à l'œil (« −8 » en dégradation). |

Trois états : **Dégradation** (étiquette pleine), **Amélioration** (étiquette à contour), **Stable** (étiquette en pointillé, « comme hier »). Pour « Trains en circulation », l'écart est dit sans étiquette de sens. Les mots eux-mêmes sont à votre main : « En hausse / En baisse » ne conviennent pas (ils disent la direction, pas le sens) ; « Moins bien / Mieux » sont une variante possible de « Dégradation / Amélioration ».

**T-2a (ouvert, inchangé) — place de la comparaison** : A. dans les compteurs du haut (recommandé) ; B. dans un bloc à part ; C. une phrase de synthèse, déconseillée (la règle d'addition serait inventée).

### Le menu — T-6 [v2]

**Tranché par Alexis : il y a un menu, même sans pages derrière.**

Entrées proposées, quatre, chacune liée au travail décrit par les verbatims :

| Entrée | Pourquoi |
|---|---|
| **Accueil** (page courante) | La page refondue |
| Trains | La liste complète de la cinquantaine de trains du jour |
| Incidents | Tous les incidents, résolus compris |
| Clients | Qui prévenir, et qui l'a déjà été (V4) |

Écartées : Carte réseau, Wagons, Personnel, Planning, Analytics, RSE, Rapports, Notifications, Settings, Help Center. Aucun verbatim ne les appelle sur cet écran ; elles reviendraient dans un outil complet.

**Les entrées sans page ne se font pas passer pour des liens** : ce ne sont ni des liens ni des boutons, elles ne prennent pas le focus, elles sont déclarées indisponibles aux lecteurs d'écran, et chacune porte la mention « à venir ». L'audit comptait 42 éléments d'apparence cliquable qui ne font rien : ici, ce qui ne marche pas le dit. La page courante est marquée par sa forme (fond plein) et déclarée comme telle.

Deux dispositions :

| Disposition | En paysage et sur 24″ | En portrait | Coût en place |
|---|---|---|---|
| **A. Dans le bandeau du haut** — recommandée | Nom de l'outil, menu, date et heure sur une ligne | Le menu passe sur un second rang, quatre entrées égales sur toute la largeur | Aucune largeur. Hauteur du bandeau : 77 px (56 px sans menu dans la v1) ; 141 px en portrait. |
| B. Colonne à gauche, barre en bas en portrait | Colonne de 180 px environ, entrées empilées | Barre de quatre entrées en bas de l'écran, sous le pouce | 15 % de la largeur en paysage (le menu du prototype en prenait 24 %) : la colonne des incidents se resserre ou passe sous les trains arrêtés. 64 px de hauteur fixe en portrait. |

Recommandation : **A**. En paysage, la largeur est ce qui manque le plus (deux colonnes). La disposition B se défend si le menu sert souvent avec des gants, tablette tenue à deux mains ; rien dans le brief ne le dit. Entrées de 56 px de haut et 104 px de large au minimum dans le fil de fer (hypothèse de travail).

### Ce que disent les mesures du fil de fer v2

Tailles de travail (texte de 18 px, 16 px au plus petit hors mention « à venir », bouton de 64 px, lignes de 56 px), qui ne sont pas des seuils validés :

| Format | Entièrement visibles sans défiler | Sous le premier écran |
|---|---|---|
| Tablette paysage 1194 × 834 | Bandeau et menu, compteurs (jusqu'à 302 px), trains arrêtés (723 px), incidents ouverts (644 px) | Autres trains à surveiller, replis |
| Écran 24″ 1920 × 1080 | Toute la page (1065 px) | Rien |
| Tablette portrait 834 × 1194 | Bandeau et menu, compteurs (463 px), trains arrêtés (1037 px) | Incidents ouverts (à partir de 1053 px, coupés), autres trains |

Aucun débordement horizontal. Par rapport à la v1, le menu et les définitions des compteurs coûtent 125 px en paysage : les trains arrêtés et les incidents tiennent encore au premier écran, les autres trains n'y commencent plus qu'à peine. En portrait, les incidents ouverts ne tiennent plus entièrement. Limites : mesuré avec deux trains arrêtés et quatre incidents ; sans barre de navigateur.

## 3. « Client prévenu » : ce que dit le brief, ce que je suppose — T-8 [v2]

Question d'Alexis : d'où vient ce fonctionnement, et qui est le client ?

**Ce que dit le brief, et rien d'autre** (verbatim 4, une régulatrice) : « Quand un train est arrêté, il faut que je prévienne le client dans l'heure. Aujourd'hui je le fais de tête. » Trois faits : il existe un délai d'une heure après l'arrêt d'un train ; c'est la régulatrice qui prévient ; aujourd'hui rien ne l'aide.

**Ce que le brief ne dit pas** : qui est « le client », comment on le prévient, où se note que c'est fait, ce qui se passe si le délai est dépassé. Le prototype n'aide pas : son menu a une entrée « Clients », ses données n'en contiennent aucun.

**Mes hypothèses**, à lire comme telles :

| Hypothèse | Sur quoi elle repose | Solidité |
|---|---|---|
| Le client est l'entreprise dont le train transporte la marchandise, une par train | Le brief parle d'une entité fret et de marchandises (céréales, conteneurs, granulats, acier) | Lecture la plus directe, non confirmée |
| « De tête » veut dire : retenir quels trains sont arrêtés, depuis quand, et si le client a été prévenu | Le mot « dans l'heure » | Interprétation |
| L'heure se compte à partir de l'heure d'arrêt | « Quand un train est arrêté… dans l'heure » | Lecture directe |
| On prévient hors de l'outil (téléphone, courriel, autre) et l'outil sert seulement à le noter | Rien : je n'ai aucune information sur le moyen | Supposition pure |
| Les noms de clients | Inventés | Fiction, signalée |

Le bouton proposé n'envoie rien à personne : c'est une **déclaration** de la régulatrice (« c'est fait, à telle heure »), qui arrête le décompte pour ce train.

**Options :**

| Option | Ce que fait la page | Ce qu'elle suppose | Limite |
|---|---|---|---|
| A. Le décompte seul | Pour chaque train arrêté : heure d'arrêt, heure limite, temps restant | Rien de plus que le brief (et l'existence d'un client par train) | La page ne sait jamais que c'est fait : le décompte continue jusqu'à « délai dépassé » même si le client est prévenu, et la régulatrice doit encore s'en souvenir |
| **B. Le décompte et la déclaration** — recommandée | A, plus un bouton pour noter que le client est prévenu, avec l'heure, et un bouton « Annuler » | Que cela se note dans cet outil | C'est une hypothèse de conception, à présenter comme telle au jury et à vérifier avec les régulateurs |
| C. Le décompte et le moyen de prévenir | B, plus un lien d'appel ou un message prérempli | Le moyen de prévenir et des coordonnées | Deux inventions de plus ; reprend l'ancien point T-5a |

Recommandation : **B**. Le décompte seul répond à « dans l'heure » mais laisse « de tête » en place pour la moitié du problème. Je déconseille C.

Libellé du bouton **[v2]** : « J'ai prévenu le client » à la place de « Client prévenu », qui se lisait comme un état et non comme un geste. Pas de fenêtre de confirmation : « Annuler » reste sur la ligne, un appui avec des gants pouvant être une erreur.

Trois états du délai : à prévenir (heure limite, temps restant), délai dépassé (depuis combien de temps), client prévenu (à quelle heure, combien de temps après l'arrêt).

Question que je ne tranche pas : un train annulé oblige-t-il aussi à prévenir le client ? Le verbatim ne parle que des trains arrêtés ; la page s'en tient là.

## 4. Bilan : supprimé, ajouté, conservé — T-3

### Supprimé

| Élément du prototype | Raison |
|---|---|
| Bandeau « Welcome back, Admin! », « Tout roule ! », boutons « Exporter le rapport » et « insights IA » | Message faux écrit en dur, 228 px au premier écran (P2, P8) |
| Dix entrées de menu sur quatorze, recherche, cloche « 99+ », bascule de thème, portrait, encart « Upgrade to Pro » **[v2]** | Sans lien avec les quatre verbatims, ou fonctions inexistantes (P8) |
| Indicateurs « Retard cumulé », « Incidents ouverts », « Wagons disponibles », « Tonnage transporté », « CO2 évité », « Satisfaction client » **[v2]** | Doublon du bloc des incidents, ou sans rapport avec la régulation en temps réel (P5, P6) |
| Variations en pourcentage, toutes en vert avec une flèche vers le haut | Sans référence et de sens faux (P4) |
| Camembert « Causes des retards » | V2 : « les camemberts, je ne les lis jamais » |
| Courbe « Activité » et sélecteur « Aujourd'hui / 7 jours » | Deux séries sans nom ni unité (P4) |
| Tableau à onze colonnes, date répétée deux fois par ligne, lien « Voir plus » | Colonnes utiles hors champ sur tablette (P1) |
| Animations d'entrée, compteurs qui défilent, effets au survol | Près de deux secondes perdues à chaque ouverture (P7) |
| Émojis, « Lorem ipsum », nom « RailFlow AI », anglais, formats américains | P8, P9 |
| Tailwind, Chart.js, Google Fonts, service de portraits | Quatre dépendances extérieures (P12) |

### Ajouté

| Élément | Raison |
|---|---|
| Date et heure réelles, mises à jour chaque minute **[v2]** | P6 ; décision d'Alexis |
| Écart avec hier à la même heure, en mots, avec une étiquette de sens **[v2]** | V2, P4 |
| Bloc « Trains arrêtés » : client, heure d'arrêt, heure limite, temps restant | V4, P3 |
| Déclaration « J'ai prévenu le client », avec annulation (si l'option B du § 3 est retenue) | V4, V3 |
| Tri par urgence, gravité en mots | P5, P10 |
| Lien entre un incident et les trains qu'il touche | P3 |
| Définition écrite sous chaque compteur, seuil du retard affiché | P6 |
| États vides calculés (« Aucun train arrêté ») | P2 |
| Mention « à venir » sur les entrées de menu sans page **[v2]** | P8 : ne pas faire passer pour cliquable ce qui ne l'est pas |
| Mention « exercice fictif, non affilié à SNCF » | `CLAUDE.md` |

### Conservé

| Élément | Ce qu'il devient |
|---|---|
| « Taux de ponctualité » et « Trains en circulation » **[v2]** | Gardés à la demande d'Alexis, recalculés à partir des données, définition visible |
| Un menu **[v2]** | Réduit à quatre entrées, dans le bandeau |
| Les dix trains d'origine : numéro, parcours, marchandise, heures de départ, écart | Gardés tels quels dans le scénario ; les écarts sont exacts |
| Locomotive, wagons, tonnage, conducteur | Dans le détail dépliable de chaque train |
| Les incidents : titre, lieu, heure, gravité, statut | Affichés, triés ; les résolus sont repliés |
| Statuts en toutes lettres | Gardés et agrandis |
| Types « Automobiles » et « Chimie », absents de la liste du brief | Gardés : je lis la liste du brief comme des exemples |

## 5. Données : un scénario sur 24 heures — T-4 [v2]

**Tranché par Alexis : l'heure est entièrement dynamique.** La page suit l'horloge réelle ; la journée démarre à 00 h 01 et se remet à zéro à 00 h 00 ; à la même heure, on voit les mêmes chiffres quel que soit le jour.

Conséquence : `data.js` ne décrit plus un instant mais **une journée type**, sans date, où chaque fait a son heure. Tout l'écran se calcule à partir de l'heure courante.

| Dans le scénario | Champs | Ce que la page en tire |
|---|---|---|
| Trains | numéro, parcours, marchandise, client, locomotive, wagons, tonnage, conducteur ; départ prévu, départ réel (vide si annulé), arrivée | pas encore parti, en circulation, arrivé, annulé ; à l'heure ou en retard ; compteurs |
| Arrêts | train, heure de début, heure de reprise, lieu, incident en cause ; heure où le client a été prévenu, si le scénario le prévoit | trains arrêtés, heure limite, temps restant, délai dépassé |
| Incidents | titre, lieu, gravité, heure d'ouverture, de prise en charge, de résolution ; trains touchés | incidents ouverts, en cours, résolus |
| Hier | voir T-4f | écarts des compteurs |
| Réglages | seuil du retard (5 min), délai pour prévenir (60 min) | lisibles et modifiables en direct |

**Ce que cela change par rapport au prototype, à signaler dans le rendu :**

| N° | Modification | Pourquoi | Nature |
|---|---|---|---|
| 1 | La date du 11/08/2026 disparaît des données ; il ne reste que des heures | Heure dynamique | Format |
| 2 | Ajout d'une heure d'arrivée à chaque train | Sans elle, pas de « trains en circulation » | Inventé |
| 3 | Ajout d'un client à chaque train | V4 | Inventé (noms fictifs) |
| 4 | Ajout de trains sur le reste de la journée (voir T-4a) | Le prototype n'a que dix départs, entre 5 h 40 et 11 h 04 : avant et après, la page serait vide | Inventé |
| 5 | Arrêts décrits à part, avec heure, lieu, reprise ; « Bloqué » devient « Arrêté » | V4, P3, P6 | Renommé et complété |
| 6 | Incidents : ajout d'un identifiant, d'une heure de résolution, des trains touchés ; ajout d'incidents sur le reste de la journée | P3 ; scénario sur 24 heures | Complété et inventé |
| 7 | Incident « Lorem ipsum dolor sit amet » supprimé | P9 | Supprimé |
| 8 | Train annulé : écart « 0 min » devient vide | P6 | Corrigé |
| 9 | Statut « à l'heure » ou « en retard » calculé à partir de l'écart et du seuil | P6 | Règle ajoutée |
| 10 | Ajout des valeurs d'hier (voir T-4f) | V2 | Inventé |
| 11 | Suppression de `kpis`, `activity`, `delayCauses` | Remplacés par des compteurs calculés | Supprimé |

Les dix trains du prototype restent tels quels, à leurs heures, avec leurs écarts.

**Sous-choix :**

- **T-4a — Taille du scénario.**
  - A. Une cinquantaine de trains sur 24 heures (recommandé). C'est le chiffre du brief ; les compteurs deviennent plausibles (le défaut P6 venait de dix trains pour « 47 en circulation ») et la page est éprouvée à sa vraie charge. Coût : une quarantaine de trains inventés, à signaler.
  - B. Vingt à vingt-cinq trains. Moitié moins de données inventées ; la page écrit le nombre réel.
  - C. Les dix trains seulement. Rien d'inventé de plus, mais la page est vide avant 5 h 40 et après le début d'après-midi : si la restitution a lieu à 17 h, il n'y a rien à montrer.
  - Dans les trois cas, je propose **un arrêt toutes les trois heures environ**, pour qu'un décompte soit visible à toute heure, y compris tôt le matin et le soir. C'est un scénario de démonstration, pas une journée réaliste : à dire.
- **T-4f — La référence « hier ».** Si chaque jour rejoue le même scénario, hier à la même heure vaut exactement aujourd'hui. Il faut donc une seconde série.
  - A. Un relevé d'hier heure par heure : 24 lignes, quatre valeurs chacune (recommandé). Seuls les totaux d'hier sont affichés ; inutile de décrire ses trains un par un. La page prend la ligne de l'heure en cours.
  - B. Un second scénario complet pour hier, calculé comme celui du jour. Exact à la minute, mais double les données inventées pour un écart affiché en une ligne.
  - C. Une autre référence (la semaine dernière, une moyenne). Je ne la recommande pas : le verbatim dit « hier ».
- **T-4b — Noms des clients** (ouvert, inchangé). A. Noms fictifs plausibles, signalés comme inventés (recommandé ; je ne peux pas garantir qu'aucun ne ressemble à une entreprise réelle). B. « Client A », « Client B ».
- **T-4d — Seuil du retard : 5 min** (ouvert, inchangé). Il reproduit les statuts du prototype (4 min : à l'heure ; 11 min : en retard). Valeur de travail, pas une règle SNCF : à faire confirmer par les régulateurs.
- **T-4e — « Arrêté » à la place de « Bloqué »** (ouvert, inchangé). Mot du verbatim 4 ; à faire confirmer.

L'ancien T-4a (un ou deux trains arrêtés à 11 h 48) n'a plus d'objet : le scénario en contient plusieurs dans la journée. L'ancien T-4c (heure figée ou non) est tranché.

Hypothèses de vraisemblance, sans source : les lieux et heures d'arrêt, les heures d'arrivée. Elles viennent de ma connaissance générale des lignes de l'ouest.

Dans le fil de fer, les quatre compteurs portent des **chiffres d'illustration** : le scénario n'est pas écrit tant que sa taille n'est pas tranchée. Les listes reprennent les dix trains du prototype à 11 h 48.

## 6. Choix techniques — T-5 [v2]

| Sujet | Proposition | Raison |
|---|---|---|
| Technique | HTML, CSS et JavaScript simples, sans étape de fabrication ni bibliothèque | Modification en direct ; aucune dépendance extérieure (P12) |
| Fichiers | `refonte/index.html`, `refonte/styles.css`, `refonte/data.js` (le scénario), `refonte/app.js` (calculs et affichage) | Un fichier par rôle |
| Calcul **[v2]** | Une fonction unique, « état à telle heure », qui lit le scénario et rend tout ce que la page affiche | Une seule règle à expliquer et à modifier ; la même fonction sert l'horloge réelle et l'heure forcée |
| Horloge **[v2]** | Heure du poste ; la page se recalcule à chaque minute, sans animation ; au passage de minuit, tout repart de zéro | Décision d'Alexis |
| « Client prévenu » **[v2]** | Mémorisé dans le navigateur avec la date du jour ; effacé à 00 h 00 ; lien « Réinitialiser la démonstration » en pied de page | Pas de back-end ; l'état doit survivre à une réouverture dans la journée |
| Heure forcée **[v2]** | Voir T-10 | Captures du Contrôleur, modification en direct |
| Valeurs de marque | `../brand/sncf/tokens.css` puis `../design/extensions.css` | Déjà décidé (`CLAUDE.md`) |
| Graphiques | Aucun | V2 ; pas de bibliothèque |
| Adaptation | Deux colonnes en paysage et sur 24″, une colonne en portrait ; mêmes blocs, même ordre | P1 |
| Accessibilité | Éléments natifs, focus visible, zones de page déclarées, page en français, aucune information portée par la couleur seule ; la mise à jour de chaque minute n'est pas annoncée aux lecteurs d'écran, sauf un délai qui passe à « dépassé » | P10 |
| États interactifs **[v2]** | Repos, survol, appui, focus, désactivé : chacun contrôlé par capture en phase B | Consigne relayée par le Pilote |
| Nombres et heures | Formats français (« 1 452 », « 11 h 48 ») | P9 |

**T-10 — Forcer l'heure [v2].** Les captures du Contrôleur et la restitution ont besoin d'une heure reproductible.
- A. Un paramètre dans l'adresse, par exemple `?heure=11:48` (recommandé). Rien à l'écran pour l'utilisateur ; quand l'heure est forcée, le pied de page le dit (« Heure forcée pour la démonstration »).
- B. Un champ « heure » dans le pied de page. Plus simple à montrer au jury, mais c'est un réglage de démonstration visible dans un outil métier.
- C. Rien : la page ne montre que l'heure réelle. Les captures ne sont plus reproductibles.

## 7. Questions préparées pour la suite (rien à trancher maintenant)

Elles dépendent du design system SNCF et seront chiffrées au point 5 :

1. **Taille des cibles avec des gants.** Le fil de fer prend 64 px pour l'action et 56 px pour une ligne ou une entrée de menu, comme hypothèse de travail.
2. **Contraste au soleil.** Niveau renforcé (7:1) pour ce qui est critique, ou niveau courant (4,5:1) avec des textes plus gros et plus gras ?
3. **Taille minimale du texte.** Le fil de fer ne descend pas sous 16 px, sauf la mention « à venir » du menu (14 px), à revoir.
4. **Couleurs de statut et de sens.** Arrêté, délai dépassé, en retard, annulé, à l'heure ; dégradation, amélioration, stable : quelles teintes de la marque, sachant que deux d'entre elles échouent au contraste (`brand/sncf/zones-grises.md`, point 2) ?
5. **Densité sur 24″.** Mêmes tailles que sur tablette, ou une version plus dense en salle ?

## Méthode et écarts

- Skill : impeccable `shape`, mode Operate. Sa phase d'entretien est remplacée par les points « À trancher » transmis au Pilote ; sa phase de direction visuelle attend le design system SNCF.
- Le fil de fer est écrit à la main, sans recherche modern-web-guidance : il sera jeté.
- Non fait : aucun essai sur une vraie tablette, au soleil ou avec des gants ; aucun essai avec des régulateurs ; le scénario sur 24 heures n'est pas écrit.
