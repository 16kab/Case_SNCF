# Design de la page refondue — Tableau de marche (accueil)

Agent 4, 12/12/2026. Ce fichier décrit `refonte/index.html`, la page d'accueil refondue dans l'identité SNCF. Il ne vaut pas pour le site de rendus, qui suit la direction artistique d'Artefact 3000.

**Aucune valeur n'est écrite ici.** Les couleurs, polices, tailles, espacements, rayons et bordures vivent dans `brand/sncf/tokens.css` (la marque : design system WCS, déclinaison « SNCF Groupe ») et dans `design/extensions.css` (ce que l'outil ajoute, préfixe `--metier-`). Ce fichier ne cite que des noms de rôles. Le format demandé par la skill impeccable prévoit un en-tête de valeurs : il est volontairement absent, pour qu'il n'y ait qu'une source (`CLAUDE.md`, règle 2).

Sources des décisions : `memoire/` (registre), `design/conception.md` (structure), `design/RAPPORT.md` § 3 (points Z-1 à Z-8, avec les options écartées), `design/mesures-contraste.md` (mesures).

## Vue d'ensemble

Un outil de salle de régulation et de gare de triage, ouvert trente à quarante fois par jour. La page répond à une question : qu'est-ce qui ne va pas, là, maintenant. Elle montre d'abord les trains arrêtés et le client à prévenir dans l'heure, puis les incidents ouverts, puis les autres trains à surveiller. Le reste est replié.

Le device de référence est la tablette de 11 pouces en paysage, utilisée au soleil avec des gants. L'écran de 24 pouces reçoit la même page, plus dense.

La page est calme : fond blanc, texte foncé, filets fins. La couleur est réservée à ce qui ne va pas.

## Couleurs

- **Fond et surfaces** : `--couleur-fond`, `--couleur-surface`, `--couleur-surface-secondaire` (titre des blocs, détail déplié, pied de page).
- **Texte** : trois rôles, `--couleur-texte`, `--couleur-texte-secondaire`, et `--metier-calme-texte` pour ce qui va bien. Le texte tertiaire de la marque n'est pas utilisé : il ne tient pas au soleil.
- **Accent** : la couleur de marque (`--couleur-accent`, rôles `--couleur-bouton-*`). Elle marque l'action principale, le menu et les liens. Rien d'autre.
- **Statuts** : les rôles `--metier-*` de `design/extensions.css`, tous dérivés des quatre statuts de WCS.

### Règles

- **Un statut n'est jamais une couleur seule.** Il porte toujours un mot et une icône.
- **Contraste** : Le seuil de 7:1 vise le numéro du train, l'échéance « Reste … » et le libellé des boutons (12,63:1 et 11,98:1). Les étiquettes de statut gardent les couleurs de la marque, sous ce seuil et au-dessus du minimum AA — mesures du Contrôleur (rapport 1, M2) : « Arrêté depuis … » et « Critique », blanc sur rouge, 5,96:1 ; « Haute », rouge sur rouge clair, 5,46:1 ; coches vertes de « Client prévenu » et de la comparaison à hier, 4,62:1 (icônes, seuil de 3:1). Décision d'Alexis du 12/12 sur M2, option A. La mention « Délai dépassé depuis … », en rouge sur blanc à la demande d'Alexis, est à 5,96:1 elle aussi : elle prend la place de l'échéance sans atteindre 7:1.
- **Le rouge plein est rare** : train arrêté, incident critique. Le délai dépassé se dit en texte rouge sous le bouton, qui reste bleu (décisions d'Alexis du 12/12). La version claire sert aux incidents de gravité haute. La comparaison à hier (« Dégradation », « Amélioration », « Stable ») est une information, pas une alerte : un point d'exclamation (dégradation) ou une coche (amélioration), sans cercle ni fond, à côté de l'écart en mots (`--metier-sens-*`). Le mot n'est gardé que pour les lecteurs d'écran.
- **Pas d'aplat ambre.** C'est le couple qui s'efface le premier au reflet. Le retard est en étiquette claire, texte foncé.
- **Pas de vert pour « à l'heure ».** Le vert n'apparaît que comme icône : client prévenu, amélioration.
- **Deux valeurs de la marque ne sont jamais employées en texte ni en icône** : le vert `--couleur-succes` et l'ambre `--couleur-avertissement`, qui échouent au contraste sur blanc.
- **Pas de thème sombre, pas de mode « extérieur ».** Une seule page, contrastée pour tous.

## Typographie

- Une famille, celle de la marque : `--police-texte`, `--police-titre`.
- Trois graisses : `--graisse-normale` pour le texte, `--graisse-moyenne` pour les libellés, `--graisse-forte` pour ce qui se lit pour agir (numéro du train, temps qui reste, action principale, chiffres des compteurs). WCS donne une graisse plus légère au texte courant ; elle n'est pas reprise, pour la lisibilité au soleil.
- Tailles : `--metier-texte`, `--metier-texte-secondaire`, `--metier-texte-essentiel`, qui changent selon le pointeur (voir Densité). Titres de bloc en `--taille-titre-6` et `--taille-titre-5`, chiffres des compteurs en `--taille-titre-2`, heure en `--taille-titre-4`.
- La plus petite taille de la marque (`--taille-etiquette-mini`) n'est jamais utilisée.
- Chiffres alignés (`tabular-nums`). Heures et durées au format français, insécables : « 11 h 48 », « 28 min ».
- Pas de capitales, pas d'italique.

## Mise en page

- **Ordre** : bandeau ; quatre compteurs comparés à hier ; trains arrêtés ; incidents ouverts ; autres trains à surveiller ; le reste, replié ; pied de page. Les définitions des compteurs ne sont pas affichées (décision d'Alexis) : trains en retard, 5 min de retard ou plus au départ, train ni arrivé ni arrêté ; retard cumulé, minutes de retard au départ additionnées pour tous les trains partis depuis minuit ; en circulation, parti, pas encore arrivé ; hier, la veille à la même heure.
- **Deux colonnes** dès que le conteneur de la page atteint le seuil « tablette paysage » de WCS ; une colonne en dessous. Les requêtes portent sur le conteneur, pas sur la fenêtre.
- **Premier écran de la tablette en paysage** : bandeau, compteurs, trains arrêtés et incidents ouverts. Jusqu'à trois trains arrêtés tiennent sans défiler.
- **Deux densités, selon le pointeur et non selon la largeur** : à la souris, lignes et boutons à `--hauteur-composant-l` ; au doigt, lignes à `--hauteur-composant-xl` et actions du parcours « Prévenir le client » à `--metier-cible-parcours`. Au doigt, deux cibles voisines sont toujours séparées par `--metier-ecart-cibles` : boutons du parcours, lignes de trains, lignes repliées (le filet reste, au milieu de l'écart), chevron et bouton téléphone d'une même ligne. Le menu fait exception : ses entrées n'ont pas de page.
- **Colonnes des lignes de trains** : dans « Autres trains à surveiller », chaque ligne porte le bouton téléphone ; chevrons et étiquettes sont alignés, sans place vide réservée.
- **Mention « Client contacté à … »** : une coche et des mots. Sous le texte de la ligne, séparée de lui par `--espace-s`, sur tablette ; à côté de l'étiquette, sur la même rangée, à partir du seuil « grand écran » de WCS (1800 px). L'étiquette, le chevron et le bouton ne bougent pas d'une ligne contactée à une ligne qui ne l'est pas.
- **Texte immobile** : dans une ligne de train arrêté, le texte reste en haut ; l'action se centre à côté tant qu'elle est plus courte, et s'ouvre vers le bas sans le déplacer.
- **Ligne de train arrêté en tablette portrait** (de 576 à 899 px) : l'étiquette « Arrêté depuis … » est à droite, sur la rangée du train, le lieu dessous ; client et cause sous le train ; l'échéance et le bouton dessous, en pleine largeur. L'ordre du document ne change pas. En paysage et en 24″, l'étiquette reste sous le train.
- **Menu** : sept entrées sur un rang aux trois formats ; « Analyse », la dernière, est sans page comme les cinq qui la précèdent. Le chef de salle n'est pas un utilisateur du brief : c'est un ajout d'Alexis du 12/12 (« rajoute un onglet analyse dans les menus pour le chef de salle »). L'entrée « Analyse » donne une place à ce que la refonte a sorti de l'accueil parce que ce n'est pas du temps réel (ponctualité, causes des retards). La page n'a ni comptes ni rôles : l'entrée est visible de tous, sans page derrière, et sa réponse dit à qui elle est destinée.
- **Pied** : il touche le bas de la fenêtre quand la page est plus courte qu'elle. Il porte les liens de l'exercice, hors de l'outil : « Audit » et « Process » (site de rendus, même onglet) et « Réinitialiser la démonstration », au style de lien, séparés par `--metier-ecart-cibles`. Le bandeau et le menu n'en portent aucun.
- **Interlignes** : `--interligne-moyen` pour les titres de ligne, `--interligne-large` (texte courant) pour les détails, qui passent sur deux lignes en tablette.
- Espacements : uniquement les rôles `--espace-*` de la marque.

## Profondeur

Aucune ombre : la marque n'en a plus. Les blocs se distinguent par un filet (`--bordure-fine`, `--couleur-bordure`), un titre sur `--couleur-surface-secondaire` et l'espace entre eux. Le bloc des trains arrêtés est le seul à porter un en-tête en aplat gris foncé (la surface inverse de la marque, `--couleur-surface-inverse`), texte clair, et un contour de la même couleur (`--metier-entete-action-fond`, `--metier-entete-action-texte`, `--bordure-moyenne`).

Aucun bandeau, carte ou alerte ne porte de filet d'accent épais sur un côté (décision D-045).

## Formes

- Un seul rayon, `--rayon-base`, pour les cartes, les boutons et les étiquettes. `--rayon-plein` ne sert qu'au trait de la page courante dans le menu.
- Icônes : Material Icons, style plein, police locale. Elles prennent la couleur de leur texte ; seules l'icône de succès et les deux glyphes de comparaison (point d'exclamation rouge, coche verte) ont leur couleur.

## Composants

Chaque composant reprend un composant WCS, lu dans son code. L'étiquette de statut est le seul ajout.

| Composant de la page | Modèle WCS | Particularité |
|---|---|---|
| Bandeau | `wcs-header` | Fond blanc, filet bas, logo, nom de l'outil, menu, date et heure |
| Menu | `wcs-tabs` | Trait sous la page courante ; une entrée sans page répond par un message |
| Compteur | `wcs-card`, mode plat | Nom, chiffre, glyphe de sens, écart avec hier en mots. Quatre compteurs : trains arrêtés, trains en retard, retard cumulé, trains en circulation |
| Bouton principal, secondaire, discret | `wcs-button`, modes plein, contour, sans fond | Le bouton discret sert aux retours en arrière, « Pas prévenu » et « Pas contacté » |
| Mention du délai dépassé | aucun (ajout) | « Délai dépassé depuis … », en petit et en rouge (`--metier-critique-clair-texte`) sous le bouton principal, qui ne change pas ; elle prend la place de « Reste … » |
| Pied de page | aucun : `wcs-footer` est gris foncé à texte blanc, la page ne le reprend pas | Pied clair, choisi pour l'outil : `--couleur-surface-secondaire`, `--couleur-texte-secondaire` |
| Bouton à icône | `wcs-button`, mode contour, carré | « Contacter le client » d'un train en retard ou annulé, sur chaque ligne de « Autres trains à surveiller » ; ouvre sous la ligne les deux choix puis la confirmation |
| Ligne de train, ligne d'incident | `wcs-list-item` | La ligne de train se déplie ; celle d'un train en retard porte le bouton de contact, puis la mention « Client contacté à … » |
| Étiquette de statut | aucun (ajout) | Recette de couleur de `wcs-alert`, forme de `wcs-badge` ; cinq formes : critique pleine, critique claire, avertissement, neutre, succès |
| Focus | `focus-outline.scss` | Contour en tirets, décalé |

États : chaque élément actionnable a un repos, un survol (pointeur qui survole seulement), un appui et un focus visible. Ils sont essayés et photographiés (`design/captures/refonte-etats-interactifs.png`).

## À faire, à ne pas faire

À faire :

- Écrire le temps qui reste avant l'heure limite : « Reste 32 min ». Il est à la taille et à la graisse du numéro de train (`--metier-texte-essentiel`), pas plus gros.
- Dans une ligne de train arrêté, garder trois niveaux : ce qui sert à agir (train, temps qui reste, bouton), l'état (étiquette et lieu), le contexte (client, marchandise, cause) en texte secondaire.
- Dire à quoi un écart se compare : « 2 de plus qu'hier ».
- Nommer l'action par ce qu'elle fait : « Prévenir le client », « Pas joint, réessayer ».
- Garder la mention « Exercice fictif, non affilié à SNCF » en pied de page.

À ne pas faire :

- Ajouter un bouton « Signaler un incident ». La page d'accueil lit les incidents dans les données et ne permet pas d'en saisir (décision d'Alexis du 12/12 : « incidents : page de lecture »). Le brief ne dit pas qui les saisit ni par quel outil ; hypothèse : ailleurs (page « Incidents » ou outil de signalement). Un bouton ici ne mènerait nulle part.

- Ajouter une couleur qui n'est pas un rôle de `tokens.css` ou d'`extensions.css`.
- Colorer ce qui va bien.
- Ajouter un graphique, un camembert ou une courbe dans un compteur.
- Animer l'ouverture de la page ou la mise à jour de chaque minute.
- Donner une action à un élément qui ne s'obtient qu'au survol, par un geste ou par un appui long.
