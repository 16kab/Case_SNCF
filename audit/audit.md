# Audit du prototype « Tableau de marche »

Agent 3 (Auditeur) · 12/12/2026 · **classement validé par Alexis le 12/12/2026** (tablette placée en 1 par sa décision ; clavier et lecteurs d'écran remonté en 9 à 16 h 00 ; reste de l'ordre validé tel quel)

## Verdict d'Alexis

> « L'interface actuelle n'est pas adaptée pour une cible qui utilise rapidement cet outil interne : il y a un manque de hiérarchisation du contenu, tout se ressemble. En plus, il y a très peu d'informations à l'écran pour un outil technique et utilitaire, alors que ce devrait être sa fonction première. »

Alexis, 12/12/2026, dans ses mots : première phrase transmise par le Pilote à 17 h 00, seconde ajoutée à 17 h 39 et mise en forme par le Pilote à partir de sa demande. Renvoi de l'auditeur : la hiérarchie est aux problèmes 5 et 8 ; le peu d'informations à l'écran, aux problèmes 2 (aucun train ni incident au premier écran) et 3 (rien sur le client ni sur l'arrêt).

Les rubriques « Ce qui se passe » et « Piste » ont été réécrites le 12/12 à 17 h 08, à la demande d'Alexis, pour être lues sans connaître le code (« faut parler dans un langage qui peut etre comprehensible »). Aucun fait, aucune gravité, aucun rang n'a changé ; les preuves gardent leurs renvois au code.

Objet : `case/prototype/index.html` et `case/prototype/data.js`, tels que livrés. Rien n'y a été modifié.

## Comment lire ce document

Une seule liste, ordonnée par impact sur les régulateurs et régulatrices. Les défauts de même nature sont regroupés. Les problèmes 1 à 4 répondent chacun à un verbatim du brief ; à partir du 5, ce sont des causes ou des aggravations. Pour couper à deux pages : garder les problèmes 1 à 10, en une ligne chacun à partir du 7.

Gravité : **bloquant** (la tâche est impossible), **majeur** (possible, mais avec un risque d'erreur ou une perte de temps à chaque ouverture), **mineur** (gêne avec contournement), **finition**.

Chaque preuve renvoie à une ligne du code, à une capture de `audit/captures/` ou à une mesure de `audit/mesures.json`. Le détail (verbatim par verbatim, grilles impeccable, inventaire unslop, données) est dans `audit/annexes.md`.

## Conditions d'observation

| Usage du brief | Dimensions retenues | Pourquoi |
|---|---|---|
| Écran 24″ en salle | 1920 × 1080 | Le brief ne donne que la diagonale. 1920 × 1080 est la définition la plus courante d'un moniteur 24″ : c'est une hypothèse, pas un fait du brief. |
| Tablette 11″, paysage | 1194 × 834 | Surface d'affichage d'une tablette 11″ de type iPad. Le brief ne nomme pas le modèle : hypothèse. Une tablette Android 11″ donnerait environ 1280 × 800. |
| Tablette 11″, portrait | 834 × 1194 | La même, tournée. |

Ces trois dimensions ont été validées par Alexis le 12/12/2026 ; les agents 4 et 5 mesurent aux mêmes.

Limites, à connaître avant de lire les preuves :

- Les captures montrent toute la hauteur de la fenêtre, sans barre de navigateur. Sur un poste réel, on voit moins haut : les constats « sous le premier écran » sont donc plutôt favorables au prototype.
- Rendu fait avec un Chromium de bureau, piloté en ligne de commande (`audit/outils/captures-et-mesures.mjs`). Le toucher, les gants et le plein soleil ne sont pas simulés : sur ces points je mesure des tailles et des contrastes, je n'observe pas l'usage.
- Les contrastes sont calculés sur fond blanc, cas le plus favorable. Les fonds réels sont translucides sur un dégradé : le contraste réel est un peu plus bas.
- Repères de mesure utilisés : 4,5:1 pour le texte et 24 px (minimum) ou 44 px (confort) pour une cible, qui sont les seuils des WCAG. Le brief ne fixe aucune norme ; le seuil à viser pour le plein soleil et les gants était un arbitrage, tranché depuis à la conception (D-058).

## Classement

### 1. Sur tablette, la page n'a pas été prévue et l'essentiel sort de l'écran — bloquant sur le quai

- **Ce qui se passe.** La page ne s'adapte pas à la taille de l'écran : sur tablette, c'est la mise en page de bureau, comprimée.
  - Le menu latéral garde sa largeur de bureau (288 px) : un quart de l'écran en paysage, un tiers en portrait.
  - Les colonnes « Écart » et « Statut » du tableau sortent de l'écran : en paysage on voit 505 px sur 901 (le tableau s'arrête à « Départ prévu »), en portrait 265 px sur 901 (identifiant, ligne, type). Il faut faire défiler horizontalement pour savoir quel train est bloqué. La date complète, répétée deux fois par ligne, occupe la largeur qui manque.
  - En portrait, six indicateurs sur huit débordent de leur carte (« 1,284.5 t » est coupé), chaque incident tient dans 97 px de large et son statut sort de la carte, la page entière déborde en largeur (842 px pour 834).
  - En paysage, l'encart « Upgrade to Pro » recouvre le bas du menu.
  - Textes de 10 à 12 px ; libellés, en-têtes de colonnes, identifiants de train, lieu et heure des incidents se détachent mal du fond (contraste de 2,54:1 au mieux, quand le minimum reconnu pour un texte est de 4,5:1) ; verre dépoli et dégradés pastel partout.
  - Zones à toucher trop petites : « Voir plus » 65 × 16 px, sélecteur de période 85 × 24 px. Et surtout : aucune action n'existe. Les 42 éléments qui ont l'air cliquables sans être de vrais boutons ne font rien, et les 4 vrais éléments de saisie (champ de recherche, deux boutons, sélecteur de période) ne déclenchent rien non plus : ce sont les 46 éléments du problème 9.
- **Qui, quand.** Le régulateur en gare de triage, tablette en main, gants, soleil.
- **Verbatim 3.** « Sur le quai, avec le soleil et les gants, je n'arrive à rien faire sur la tablette. »
- **Preuves.** Aucun préfixe adaptatif dans `index.html` (0 occurrence de `sm:`, `md:`, `lg:`, `xl:`) ; largeurs fixes `index.html:24`, `52`, `83`, `86`, `101`. Captures `tablette-11p-*-page-entiere.png`. `mesures.json` : `tableau`, `indicateurs_debordants`, `textes`, `cibles`, `clavier`.
- **Piste.** Concevoir pour la tablette et non réduire le bureau : moins de choses, plus grandes, plus contrastées. Les seuils (taille des zones à toucher avec des gants, contraste au soleil) étaient un arbitrage à poser ; il l'a été à la conception (D-058).
- **Pourquoi ce rang.** Décision d'Alexis du 12/12, contre ma proposition initiale (rang 3) : un outil ouvert 30 à 40 fois par jour qui ne fonctionne pas sur l'un de ses deux supports, c'est le défaut le plus critique. Précision de l'auditeur : le brief donne ce chiffre pour la page, sans le répartir entre la salle et le quai.

### 2. La page annonce « Tout roule ! » et ne montre aucun problème au premier écran — bloquant

- **Ce qui se passe.** Le premier écran contient un bandeau d'accueil (« Welcome back, Admin! », « Tout roule ! 🚀 », deux boutons) et huit indicateurs. Aucun train, aucun incident. Le message « Tout roule ! » est fixe : il s'affiche quoi qu'il arrive, alors que ce jour-là les données contiennent un train bloqué, un train annulé, quatre trains en retard et un incident critique ouvert.
- **Qui, quand.** Toute personne qui ouvre la page, à chaque ouverture, soit 30 à 40 fois par jour.
- **Verbatim 1.** « Je veux savoir en cinq secondes ce qui ne va pas. »
- **Preuves.** `index.html:73-74` (texte en dur). Captures `*-a-5s.png` des trois formats. Le tableau des trains commence à 1394 px du haut sur l'écran 24″ (fenêtre de 1080), à 1152 px en tablette paysage (fenêtre de 834) ; l'incident critique est à 1458 px et 1216 px ; le train bloqué à 1819 px et 1705 px (`mesures.json`, rubrique `blocs`).
- **Piste.** Ce qui ne va pas occupe le premier écran ; la page ne dit « tout va bien » que si c'est vrai.

### 3. Rien n'aide à prévenir le client dans l'heure quand un train est arrêté — bloquant

- **Ce qui se passe.** Le train bloqué (LO-40346) est la neuvième ligne sur dix d'un tableau trié par heure de départ. Son statut est une pastille de 10 px, en violet, la couleur du décor. La page ne dit ni depuis quand il est arrêté, ni pour quel client il roule, ni si le client a été prévenu, ni combien de temps il reste. Le tableau a onze colonnes (locomotive, wagons, tonnage, conducteur…) et aucune pour le client. Aucun lien entre un incident et les trains qu'il touche.
- **Qui, quand.** La régulatrice qui a un train arrêté : elle continue de tenir le délai de tête.
- **Verbatim 4.** « Il faut que je prévienne le client dans l'heure. Aujourd'hui je le fais de tête. »
- **Preuves.** `data.js:33` (train « Bloqué » : ni client, ni heure d'arrêt, ni état de l'information client) ; `index.html:111-113` (colonnes) ; `index.html:165` (violet) ; capture `ecran-24p-1920x1080-page-entiere.png`.
- **Piste.** Chaque train arrêté porte son client, l'heure d'arrêt et le temps restant pour prévenir. Ces informations manquent dans les données fournies : il faut les ajouter, et le dire (voir « À trancher » dans `RAPPORT.md`).

### 4. Impossible de savoir si c'est pire qu'hier : les variations sont toutes vertes, sans référence — majeur

- **Ce qui se passe.** Chaque indicateur affiche une variation avec une flèche vers le haut, en vert, que le chiffre s'améliore ou se dégrade. « Retard cumulé +12 % » est donc présenté comme une bonne nouvelle, et « Incidents ouverts » affiche « ↑ -3 ». Aucune variation ne dit à quoi elle se compare. Les données ne contiennent aucune valeur de la veille. Un tiers de la largeur est donné à un camembert de sept parts sans valeurs.
- **Le graphique « Activité » est illisible : on ne sait pas de quoi il s'agit.** Constat détaillé à la demande d'Alexis, le 12/12 à 17 h 00 (« le graph était illisible, on sait pas de quoi cva s'agit, ca manque d'info »). Il occupe les deux tiers de la largeur, au-dessus du tableau des trains, et ne dit pas ce qu'il montre :
  - **Titre** : « Activité », suivi d'un émoji. Activité de quoi, le titre ne le dit pas.
  - **Deux courbes sans nom.** Aucune légende, et aucune des deux courbes n'a de nom, même dans les fichiers du prototype, où elles s'appellent `data` et `data2`.
  - **Aucune unité.** L'échelle verticale n'affiche que des nombres, de 0 à 50 : trains, minutes ou incidents, rien ne le dit. La première courbe finit à 47, la valeur de l'indicateur « Trains en circulation » ; rien n'indique que c'est la même mesure. La seconde finit à 21, qui ne correspond à aucun indicateur de la page.
  - **Une plage sans repère.** Neuf points, de « 06h » à « 14h ». Rien ne marque l'heure qu'il est ni si le dernier point est complet.
  - **Aucune comparaison.** Pas de courbe de la veille : le graphique ne répond pas à « c'est pire qu'hier ».
  - **Un sélecteur qui ne fait rien.** « Aujourd'hui » ou « 7 jours » : changer de choix ne change rien.
  - **Des couleurs de décor.** Violet et rose, celles du reste de la page ; elles ne portent aucun sens.
  - **Pas d'équivalent en texte.** Le graphique est une image sans description : un lecteur d'écran n'en dit rien.
  - **Pour un régulateur** : il ne dit ni ce qui ne va pas, ni si c'est pire qu'hier, et il repousse le tableau des trains sous le premier écran (graphique de 816 à 1362 px, tableau à 1394 px, sur un écran de 1080 px de haut).
- **Qui, quand.** Le chef de salle, qui veut une tendance et lit un signal faux.
- **Verbatim 2.** « Les camemberts, je ne les lis jamais. Je veux savoir si c'est pire qu'hier. »
- **Preuves.** `index.html:138` (flèche et vert en dur) ; `data.js:5-6` (« +12% », « -3 ») ; `index.html:207-213` (camembert) ; `data.js:13-17` (aucune série « hier »). Pour le graphique : `index.html:89` (titre), `index.html:90` (sélecteur, sans code attaché), `index.html:92` (image sans description), `index.html:86-87` (deux colonnes sur trois), `index.html:195-205` (deux séries sans libellé, légende désactivée ligne 204, aucun titre d'axe) ; `data.js:13-17` (`data`, `data2`, neuf heures) ; `data.js:4` (« Trains en circulation », 47) ; `audit/mesures.json` (positions à 1920 × 1080) ; capture `ecran-24p-1920x1080-page-entiere.png`, relue le 12/12 à 17 h 06 (axe vertical de 0 à 50 sans unité, aucune légende).
- **Piste.** Comparer chaque chiffre à celui d'hier, et dire clairement si c'est mieux ou pire. Les chiffres de la veille manquent dans les données fournies : il faut les ajouter. Un graphique ne reste que s'il dit ce qu'il mesure, dans quelle unité et par rapport à quoi.

### 5. Rien n'est trié ni hiérarchisé : le grave et l'anodin ont le même poids — majeur

- **Ce qui se passe.** Les trains sont dans l'ordre des départs, les incidents dans l'ordre des heures, résolus et ouverts mêlés : un incident ouvert de gravité haute (« Défaut radio sol-train ») est en dernière position, sous trois incidents résolus dont un « Lorem ipsum ». La gravité d'un incident n'est donnée que par une barre de couleur de 8 px, sans mot. Huit indicateurs de même taille, dont plusieurs sans rapport avec la régulation en temps réel (CO2 évité, satisfaction client, tonnage transporté) ; « Incidents ouverts » est le quatrième.
- **Qui, quand.** Tous, à chaque lecture : il faut tout parcourir pour trouver ce qui demande une action.
- **Verbatim 1.** « Le reste, je m'en fiche. »
- **Preuves.** `data.js:24-35` et `37-45` (ordre) ; `index.html:183-186` (barre de couleur seule) ; `data.js:2-11` (huit indicateurs) ; capture `ecran-24p-1920x1080-page-entiere.png`.
- **Piste.** Le plus urgent en premier ; ce qui est résolu ou hors du métier passe au second plan ; la gravité s'écrit en toutes lettres.

### 6. Les chiffres se contredisent, ne sont pas datés, et les statuts sont ambigus — majeur

- **Ce qui se passe.**
  - « Taux de ponctualité 94,2 % » alors que, sur les dix trains listés, quatre sont en retard, un est bloqué et un annulé.
  - « Tonnage transporté 1 284,5 t » alors que le premier train de la liste en porte 1 452 à lui seul, et les dix trains listés 11 919,1.
  - La page n'affiche ni la date, ni l'heure, ni le moment de la dernière mise à jour. Le graphique va jusqu'à 14 h, le dernier départ listé est à 11 h 04, le dernier incident à 10 h 47 : rien ne dit si ce qu'on lit est à jour.
  - « Incidents ouverts : 12 » alors que la liste en montre sept, dont trois « Ouvert » et un « En cours ».
  - Le train annulé affiche « 0 min » d'écart, comme un train à l'heure.
  - « En route » et « Retard » ne s'opposent pas : un train en retard roule aussi. Le seuil n'est dit nulle part (4 min : « En route » ; 11 min : « Retard »). « Bloqué » n'est pas défini : est-ce le « train arrêté » du verbatim 4 ?
- **Qui, quand.** Tous : un outil dont les chiffres ne se recoupent pas oblige à vérifier ailleurs.
- **Fait du brief.** Les données peuvent être modifiées, à condition de le signaler.
- **Preuves.** `data.js:3`, `6`, `8`, `14`, `24-35`, `29`, `38-44` ; `index.html:161-166` ; aucune date ni heure courante dans `index.html`.
- **Piste.** Des chiffres qui correspondent aux listes affichées dessous ; un train n'a qu'un seul statut à la fois, dit avec les mots des régulateurs (à leur faire confirmer).

### 7. Une animation d'entrée fait attendre près de deux secondes à chaque ouverture — majeur

- **Ce qui se passe.** Les blocs apparaissent en fondu, l'un après l'autre, et les indicateurs comptent de zéro jusqu'à leur valeur. Tant que l'animation tourne, la page ne se lit pas : une seconde après le chargement, le compteur de ponctualité de l'écran 24″ en est à « 64,8 % », en route vers 94,2 %. Les compteurs s'arrêtent vers 1,7 s ; le tableau et les incidents finissent d'apparaître au même moment.
- **Qui, quand.** Tous, 30 à 40 fois par jour : près de deux secondes d'attente à chaque ouverture, sur les cinq que se donne la régulatrice.
- **Verbatim 1 et fait du brief** (30 à 40 ouvertures par jour).
- **Preuves.** Captures `*-a-1s.png` comparées à `*-a-5s.png` ; `index.html:14-15` (fondu de 0,8 s), `87`, `94`, `102`, `120` (retards jusqu'à 0,9 s), `146-158` (compteurs) ; aucune prise en compte de `prefers-reduced-motion`.
- **Piste.** Afficher tout de suite l'état réel, sans animation à l'ouverture.
- **Formulation.** Corrigée par Alexis le 12/12 : j'avais écrit « les chiffres sont faux ». Ils ne le sont pas, une animation est en cours ; le défaut est le temps perdu.

### 8. Le décor et les fonctions sans objet occupent la place de l'information — majeur

- **Ce qui se passe.** Bandeau d'accueil de 228 px de haut ; menu de 14 entrées ; recherche « Search anything… » ; encart « Upgrade to Pro » dans un outil interne ; bouton « Voir les insights IA ✨ » ; pastille de notifications « 99+ » qui clignote en permanence ; bascule de thème et boutons qui ne font rien ; 37 émojis ; pied de page « Lorem ipsum… Made with 💜 ».
- **Qui, quand.** Tous : chaque élément inutile retarde la lecture de ce qui compte.
- **Verbatim 1.** « Le reste, je m'en fiche. »
- **Preuves.** `index.html:30-48`, `57`, `62`, `64`, `70-79`, `126` ; `mesures.json` (`emojis_dans_la_page`, `boutons_sans_action`).
- **Piste.** Retirer tout ce qui ne sert pas l'une des quatre demandes des régulateurs.

### 9. Clavier et lecteurs d'écran : la page est fermée — majeur pour les personnes concernées

- **Ce qui se passe.** Au clavier, rien ne montre où l'on se trouve : le repère a été retiré de toute la page. Sur 46 éléments qui ont l'air cliquables, 4 seulement s'atteignent au clavier. Rien n'indique à un lecteur d'écran où sont le menu et le contenu, ni à quoi sert chaque élément ; image sans texte de remplacement, émojis lus à voix haute, gravité des incidents donnée par la couleur seule.
- **Qui, quand.** En salle, toute personne qui navigue au clavier ou utilise une aide technique. Le brief ne dit rien de ces usages : je classe ce point après les quatre verbatims.
- **Preuves.** `index.html:12` (`outline: none !important`) ; `mesures.json` (`clavier`, `images_sans_alt`) ; 0 balise `nav`, `main`, `header` ; 0 attribut `aria-` ou `role`.
- **Piste.** De vrais boutons et de vrais liens, un repère visible de l'endroit où l'on se trouve, des zones de page nommées, et aucune information donnée par la couleur seule.

### 10. Langues et formats mélangés, contenus de remplissage — mineur

- **Ce qui se passe.** La page se présente en anglais aux navigateurs et aux lecteurs d'écran (`lang="en"`) ; « Welcome back, Admin! », « Overview », « Search anything… », « Dashboard », « Analytics », « Settings », « Help Center », « Upgrade to Pro » au milieu du français. Nombres au format américain (« 1,284.5 t », « 1,452 », « 412.8 »). La date complète « 11/08/2026 » est répétée deux fois par ligne alors que tous les trains sont du même jour ; les incidents n'ont que l'heure. L'outil s'appelle « RailFlow AI » et non Tableau de marche. Deux « Lorem ipsum », dont un parmi les incidents. Utilisateur « Admin », avec un portrait tiré au hasard à chaque chargement.
- **Qui, quand.** Tous ; un nombre mal lu (virgule ou point) est une erreur possible.
- **Preuves.** `index.html:2`, `6`, `27`, `42-43`, `46`, `57`, `65`, `73`, `82`, `126`, `153`, `174` ; `data.js:25-34`, `43`.
- **Piste.** Tout en français, nombres et dates au format français, les mots du métier, aucun texte de remplissage.

### 11. Aucune trace de l'identité SNCF — constat

- **Ce qui se passe.** Le prototype affiche une marque inventée (« RailFlow AI », émoji locomotive sur tuile en dégradé), des dégradés indigo, violet et rose, du verre dépoli, la police Inter, des coins très arrondis. Je ne juge pas la conformité : au moment de l'audit, le référentiel était en cours (agent 2a) ; il a été validé depuis (D-053). Ce que la page montre à la place est inventorié dans l'annexe (tics d'IA).
- **Fait du brief.** Le prototype « ignore complètement l'identité SNCF ».
- **Preuves.** `index.html:9`, `11`, `13`, `18`, `21`, `24-27`, `70` ; `audit/detecteur-impeccable.json` (9 signalements).
- **Pourquoi ce rang.** Classé par impact sur l'utilisateur, ce point passe après ce qui empêche de travailler. Il est de toute façon traité par la refonte : c'est la deuxième mission du brief.

### 12. La page dépend de quatre services extérieurs — mineur, à vérifier

- **Ce qui se passe.** Styles, graphiques, police et portrait sont chargés depuis quatre domaines publics :
  - `cdn.tailwindcss.com` : Tailwind, qui fabrique toute la mise en forme dans le navigateur à chaque chargement (`index.html:7`) ;
  - `cdnjs.cloudflare.com` : Chart.js, la bibliothèque qui dessine la courbe et le camembert (`index.html:8`) ;
  - `fonts.googleapis.com` : Google Fonts, pour la police Inter (`index.html:9`) ;
  - `i.pravatar.cc` : un service de portraits d'exemple, qui renvoie un visage au hasard pour l'utilisateur « Admin » (`index.html:65`).

  Si le réseau de la salle ou de la gare les filtre, ou si la tablette capte mal sur le quai, la page s'affiche sans mise en forme ou sans graphiques. Quinze surfaces en verre dépoli à l'écran (flou d'arrière-plan), coûteux sur tablette.
- **Preuves.** `index.html:7-9`, `65` ; `index.html:13` et les éléments `glass` (`57`, `61`, `64`, `87`, `94`, `102`, `120`, et les huit cartes de `135`). Non testé hors ligne ni mesuré en performance : c'est une lecture du code.
- **Piste.** Une page qui contient tout ce dont elle a besoin et s'affiche sans dépendre d'un autre site.

## Ce que le prototype fait correctement

- Les données ont la bonne matière : lignes de l'ouest, types de marchandises du brief, numéros de locomotive, incidents plausibles (« Signalisation HS - PN 214 »). C'est une base utilisable, à compléter.
- Les statuts des trains sont écrits en toutes lettres, avec un contraste correct (4,4 à 5,9:1) : l'information n'y repose pas sur la couleur seule. Seule la taille (10 px) pèche.
- Le texte courant du tableau est bien contrasté (7,56:1) et les entrées du menu font 44 px de haut.
- Les écarts du tableau sont exacts : départ réel moins départ prévu, vérifié sur les neuf trains partis.

## Sur quoi j'ai hésité pour l'ordre

Tout est tranché, le 12/12/2026 : Alexis a placé la tablette en 1, validé le reste de l'ordre, puis échangé les rangs 9 et 10 à 16 h 00. Les hésitations restent écrites pour montrer ce qui a été pesé.

1. **La place de la tablette — tranché par Alexis.** Je l'avais mise en 3, derrière le premier écran et le délai client, parce qu'elle ne concerne qu'un des deux lieux d'usage. Alexis l'a placée en 1.
2. **La place du 6 (chiffres contradictoires).** Un taux de ponctualité faux mine tout le reste ; on peut le monter devant le 4. Je l'ai laissé après, parce qu'il ne correspond à aucun verbatim et relève des données d'exemple.
3. **La place du 7 (animation d'entrée).** Deux secondes seulement, mais à chaque ouverture. Il pouvait monter en 5 : c'est ce que fait la revue indépendante (voir plus bas). Alexis l'a laissé en 7 : c'est du temps perdu, pas une information fausse.
4. **Le 9 (clavier, lecteurs d'écran).** Je l'avais proposé en 10, faute d'élément dans le brief ; c'est pourtant le seul point qui exclut complètement des personnes. Alexis l'a remonté en 9, pour le regrouper avec les autres problèmes majeurs ; « Langues et formats », mineur, passe en 10.
5. **Le 11 (identité).** Dernier des problèmes d'usage par construction du classement, alors que c'est un critère central du jury.

## Ce que dit la revue indépendante

Un second regard, mené sans accès à mes mesures ni au détecteur (détail dans `audit/annexes.md`, section B bis), aboutit à ceci :

- **Accord** sur les quatre problèmes de tête, ceux des verbatims. Son ordre était celui de ma proposition initiale : premier écran et « Tout roule ! », délai client, tablette, « pire qu'hier ». Alexis a depuis placé la tablette en tête.
- **Écart 1.** Il place l'animation d'entrée (mon 7) juste après les quatre verbatims, et les chiffres contradictoires (mon 6) avant l'absence de tri (mon 5).
- **Écart 2.** Il fait entrer dans ses dix premiers l'absence d'heure de mise à jour, que je n'avais notée qu'en annexe. Je l'ai ajoutée au problème 6.
- **Apport.** Deux constats que je n'avais pas : le tonnage affiché, inférieur à celui d'un seul train ; les écarts du tableau, qui sont justes. Les deux ont été vérifiés par le calcul avant d'être repris.
- **Non repris.** Son calcul d'un taux de ponctualité maximal de 93,6 % suppose un seuil de retard de 30 minutes que rien n'établit.

Je n'ai pas réordonné le classement sur cette base. L'ordre final est celui qu'Alexis a validé.
