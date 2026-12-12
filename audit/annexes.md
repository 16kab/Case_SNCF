# Annexes de l'audit

Agent 3 (Auditeur) · 12/12/2026. Matière de travail derrière le classement de `audit/audit.md`.

## A. Les quatre verbatims, un par un

| Verbatim | Ce que le prototype fait aujourd'hui | Ce qui manque | Preuve |
|---|---|---|---|
| 1. « Savoir en cinq secondes ce qui ne va pas. Le reste, je m'en fiche. » | Premier écran : bandeau d'accueil « Tout roule ! » et huit indicateurs. Pendant 1,7 s environ, les chiffres défilent depuis zéro. Les trains et les incidents sont plus d'un écran plus bas, non triés. | Une liste de ce qui ne va pas, visible sans défiler, triée par urgence, juste dès l'affichage. | `index.html:73-74`, `14-15`, `146-158` ; captures `*-a-1s.png` et `*-a-5s.png` ; `mesures.json` → `blocs` |
| 2. « Les camemberts, je ne les lis jamais. Je veux savoir si c'est pire qu'hier. » | Un camembert de sept parts sur un tiers de la largeur. Huit variations, toutes avec une flèche verte vers le haut, sans période de comparaison. Sélecteur « Aujourd'hui / 7 jours », sans « hier ». | Une comparaison explicite à la veille, dont le sens (mieux ou pire) vient de la donnée. Des valeurs de la veille dans les données. | `index.html:90`, `138`, `207-213` ; `data.js:2-11`, `13-22` |
| 3. « Sur le quai, avec le soleil et les gants, je n'arrive à rien faire sur la tablette. » | Mise en page de bureau comprimée : menu de 288 px, colonne Statut hors champ, cartes qui débordent en portrait, textes de 10 à 12 px, contrastes de 2,4 à 2,5:1 sur les textes secondaires, aucune action disponible. | Une page pensée pour la tablette : cibles et textes dimensionnés pour les gants et le soleil, information utile sans défilement horizontal, au moins une action faisable. | captures `tablette-11p-*` ; `mesures.json` → `tableau`, `textes`, `cibles`, `indicateurs_debordants` |
| 4. « Quand un train est arrêté, il faut que je prévienne le client dans l'heure. Aujourd'hui je le fais de tête. » | Un train « Bloqué » en neuvième ligne, pastille violette de 10 px. Ni client, ni heure d'arrêt, ni état de l'information client, ni temps restant. | Pour chaque train arrêté : le client, l'heure d'arrêt, le temps restant, le fait que le client a été prévenu ou non. Les champs n'existent pas dans les données. | `data.js:33` ; `index.html:111-113`, `165` |

## B. Revue UX — impeccable `critique`

**Méthode.** Deux regards séparés, comme la skill le demande : une revue de design faite par un sous-agent isolé, qui n'a vu ni les mesures ni le détecteur (résultats en section B bis) ; les preuves instrumentées (détecteur, captures, mesures) faites dans la session principale. Écart par rapport à la skill : elle veut aussi les preuves instrumentées dans un sous-agent et une surcouche visuelle injectée dans la page ; je ne l'ai pas fait, par choix de temps. Le rapport n'est pas enregistré dans `.impeccable/critique/` : les pièces sont dans `audit/`, comme le veut `CLAUDE.md`.

Notes de la session principale (heuristiques de Nielsen, de 0 à 4) :

| # | Heuristique | Note | Problème principal |
|---|---|---|---|
| 1 | Visibilité de l'état du système | 1 | « Tout roule ! » en dur ; animation d'entrée de 1,7 s avant de pouvoir lire ; aucune heure de mise à jour |
| 2 | Correspondance avec le monde réel | 1 | Anglais et français mêlés, formats américains, indicateurs hors métier, statuts ambigus |
| 3 | Contrôle et liberté | 1 | Aucune action n'aboutit ; rien à annuler puisque rien ne se fait |
| 4 | Cohérence et standards | 1 | Éléments d'apparence cliquable qui ne le sont pas ; flèches vertes pour des dégradations |
| 5 | Prévention des erreurs | 1 | Train annulé à « 0 min » ; « +12 % » de retard en vert ; chiffres qui se contredisent |
| 6 | Reconnaître plutôt que se souvenir | 1 | Le délai d'une heure reste « de tête » ; gravité par couleur seule ; courbes sans légende |
| 7 | Souplesse et efficacité | 0 | Ni tri, ni filtre, ni raccourci ; clavier inopérant |
| 8 | Sobriété | 0 | Bandeau, dégradés, 37 émojis, 14 entrées de menu, encart commercial |
| 9 | Récupération des erreurs | sans objet | Aucun parcours ne peut produire d'erreur |
| 10 | Aide | 1 | Une entrée « Help Center » sans destination |
| | **Total** | **7 / 36** | Refonte nécessaire |

Charge cognitive (liste de huit points d'impeccable) : 6 échecs sur 8 — pas de centre d'attention unique, groupes de plus de quatre éléments (8 indicateurs, 14 entrées de menu, 11 colonnes), hiérarchie visuelle absente, trop de choix visibles, mémoire sollicitée (délai client), aucune divulgation progressive. Réussis : regroupement visuel des blocs ; une décision à la fois (faute de décision possible).

### B bis. Revue indépendante (sous-agent isolé)

Le sous-agent a lu `PRODUCT.md`, la grille d'impeccable, le code du prototype et les neuf captures. Il n'a ouvert ni `mesures.json` ni la sortie du détecteur. Il a rendu 41 défauts (4 bloquants, 16 majeurs, 18 mineurs, 3 de finition).

| Point | Sous-agent | Session principale |
|---|---|---|
| Heuristiques de Nielsen | 7 / 40 (récupération des erreurs notée 0) | 7 / 36 (récupération des erreurs sans objet) |
| Charge cognitive | 7 échecs sur 8 | 6 échecs sur 8 |
| Verdict de spécificité | Gabarit de tableau de bord interchangeable, rempli de vocabulaire ferroviaire ; seuls le tableau et les incidents sont propres au métier, et ils sont sous le premier écran | Même verdict |

Ses dix premiers, dans son ordre, avec le rang correspondant dans `audit.md` (rangs à jour de la décision d'Alexis de placer la tablette en 1) :

| Rang | Défaut | Dans `audit.md` |
|---|---|---|
| 1 | Aucun train ni incident nommé au premier écran, aux trois formats | 2 |
| 2 | « Tout roule ! » écrit en dur | 2 |
| 3 | Rien pour prévenir le client dans l'heure | 3 |
| 4 | Tablette : Écart et Statut hors écran | 1 |
| 5 | Variations toutes vertes avec flèche vers le haut | 4 |
| 6 | Compteurs animés à chaque ouverture (il écrit « chiffres faux » ; formulation écartée par Alexis) | 7 |
| 7 | Tonnage et ponctualité contredits par la liste | 6 |
| 8 | Gravité des incidents par la couleur seule | 5 |
| 9 | Taille et contraste des statuts | 1 |
| 10 | Aucune date ni heure de mise à jour | 6 (ajouté) |

Ce qu'il a apporté et que j'ai vérifié avant de le reprendre :

- Tonnage affiché de 1 284,5 t, inférieur au seul train LO-40312 (1 452 t) ; somme des dix trains listés : 11 919,1 t (recalculée).
- Aucune date, heure ni fraîcheur des données à l'écran (relu dans `index.html`).
- Les écarts du tableau sont exacts : départ réel moins départ prévu, recalculé sur les neuf trains partis.
- La date répétée deux fois par ligne prend la largeur qui manque aux colonnes Écart et Statut sur tablette.

Ce que je n'ai pas repris : le taux de ponctualité maximal de 93,6 %, qui suppose un seuil de retard de 30 minutes que rien n'établit ; ses positions de blocs estimées à l'œil (1 430 px, 1 840 px), remplacées par les mesures (1 394 px, 1 819 px).

## C. Audit technique — impeccable `audit`

| # | Dimension | Note sur 4 | Constat principal |
|---|---|---|---|
| 1 | Accessibilité | 0 | Focus supprimé (`index.html:12`), 42 éléments cliquables hors clavier, aucun repère de structure, contrastes de 2,41 à 2,54:1 sur les textes secondaires, 1,47:1 en pied de page |
| 2 | Performance | 2 | Feuille de style compilée dans le navigateur à chaque chargement (`index.html:7`), quinze surfaces floutées, `transition: all` avec agrandissement au survol (`16-17`). Lecture du code, non mesuré. |
| 3 | Thème | 0 | Toutes les couleurs en dur, aucune variable ; bascule de thème sombre sans effet (`64`) |
| 4 | Adaptation aux écrans | 0 | Aucun point de rupture ; débordement horizontal en portrait ; colonne Statut hors champ sur tablette |
| 5 | Intégrité de l'implémentation | 0 | 9 signalements du détecteur ; page interchangeable avec n'importe quel tableau de bord |
| | **Total** | **2 / 20** | Critique |

Mesures de contraste (fond blanc, cas favorable ; fenêtre 1920 × 1080, identiques aux autres formats) :

| Texte | Taille | Contraste |
|---|---|---|
| Libellé d'indicateur | 14 px | 2,54:1 |
| Variation d'indicateur (vert sur vert pâle) | 12 px | 2,41:1 |
| En-tête de colonne, identifiant de train | 12 px | 2,54:1 |
| Cellule de tableau | 12 px | 7,56:1 |
| Pastilles En route / Retard / Annulé / Bloqué | 10 px | 4,84 / 4,52 / 4,39 / 5,92:1 |
| Incident : lieu et heure | 12 px | 2,54:1 |
| Incident : statut | 10 px | 2,54:1 |
| Lien « Voir plus » | 12 px | 3,96:1 |
| Compteur de notifications | 10 px | 3,53:1 |
| Pied de page | 12 px | 1,47:1 |

Tailles des cibles (px) :

| Cible | Écran 24″ | Tablette paysage | Tablette portrait |
|---|---|---|---|
| Entrée de menu | 240 × 44 | 240 × 44 | 240 × 44 |
| Cloche | 44 × 44 | 44 × 44 | 34 × 44 |
| Sélecteur de période | 85 × 24 | 85 × 24 | 85 × 24 |
| Lien « Voir plus » | 65 × 16 | 65 × 16 | 65 × 16 |
| Ligne de tableau | 989 × 41 | 901 × 57 | 901 × 57 |
| Incident | 459 × 64 | 217 × 80 | 97 × 96 |

Position des blocs (distance au haut de la page, en px) :

| Bloc | Écran 24″ (fenêtre 1080) | Paysage (fenêtre 834) | Portrait (fenêtre 1194) |
|---|---|---|---|
| Bandeau d'accueil | 108 | 108 | 108 |
| Indicateurs | 416 | 416 | 508 |
| Graphiques | 816 | 816 | 1020 |
| Tableau des trains | 1394 | 1152 | 1260 |
| Incident critique | 1458 | 1216 | 1372 |
| Ligne du train bloqué | 1819 | 1705 | 1813 |
| Hauteur totale de la page | 2130 | 2000 | 2476 |

Détecteur d'impeccable (`audit/detecteur-impeccable.json`) : 9 signalements, tous de niveau avertissement — palette « IA » (dégradés violets, `index.html:24` et rendu), texte en dégradé (`82`), marges intérieures trop serrées (`87`, `94`, `102`, `120`), police très répandue (Inter). Aucun faux positif relevé. Le détecteur ne juge ni la hiérarchie ni l'adéquation au métier.

## D. Inventaire des tics d'IA — unslop, étapes 1 et 2

Inventaire seul, rien n'est corrigé. Niveau : **fort** (signes dans toutes les familles).

**Surfaces et couleur**
- Dégradé indigo → violet → rose : fond de page (`index.html:21`), menu (`24`), tuile du logo (`26`), encart (`45`), bandeau (`70`), tuiles d'icônes des indicateurs (`137`, `data.js:3-10`).
- Texte en dégradé : titre « Overview » (`18`, `82`).
- Ombre colorée au survol des cartes (`17`) ; anneau violet autour du portrait (`65`).
- Taches floues décoratives dans le bandeau (`71-72`).
- Cartes en verre dépoli avec ombre forte (`13`, et quinze surfaces).
- Tout est mis en avant : huit tuiles de huit couleurs, donc rien ne ressort (`data.js:3-10`).

**Typographie**
- Titres en graisse 800 (`73`, `141`) ; Inter chargée en six graisses (`9`).
- Nombres en formats mêlés : « 94.2% », « 1,284.5 t », « 4.3/5 », « 312 min » ; pas de chiffres tabulaires.
- Textes de 10 px (`62`, `178`, `191`).

**Icônes**
- Émojis en guise d'icônes : menu (`30-43`), recherche (`57`), cloche et lune (`62`, `64`), titres de bloc (`89`, `95`, `104`, `121`), boutons (`76-77`), indicateurs (`data.js:3-10`). 37 émojis à l'écran.
- Étincelle ✨ pour tout ce qui touche à l'IA (`46`, `77`).

**Textes**
- Titre de bienvenue « Welcome back, Admin! 👋 » (`73`).
- Points d'exclamation (`73`, `74`).
- Variations sans référence : « +2.4% », « +12% », « -3 » (`data.js:3-10`).
- Libellé bavard « Search anything... » (`57`).
- Mots de promotion : « Upgrade to Pro », « Débloquez les prédictions IA », « insights IA » (`46-47`, `77`).
- Données de remplissage : « Lorem ipsum » (`126`, `data.js:43`), « Admin ».

**Composants**
- Pastille « 99+ » clignotante (`62`) ; encart « Upgrade to Pro » (`45-48`).
- Tout est arrondi au maximum : recherche, cartes, bandeau, boutons (`rounded-2xl`, `rounded-3xl`, `rounded-full`).
- Camembert arc-en-ciel à sept couleurs (`211`).
- Huit cartes identiques côte à côte (`83`, `135-142`).
- Logo : tuile en dégradé avec émoji, nom « RailFlow AI » (`26-27`).

**Mouvement**
- `animate-pulse` sur un élément qui n'est pas en direct (`62`).
- `transition: all` et agrandissement de 5 % au survol des cartes (`16-17`), `hover:scale-105` sur un bouton (`76`).
- Cinq blocs et huit cartes en fondu décalé au chargement (`14`, `70`, `87`, `94`, `102`, `120`, `135`).
- Compteurs animés depuis zéro (`146-158`).

**Sans objet ici** : signes propres aux pages vitrines (témoignages, parallaxe) et à l'écriture de droite à gauche.

## E. Données et textes

| Constat | Où |
|---|---|
| « Taux de ponctualité 94,2 % » contre 6 trains sur 10 en retard, bloqué ou annulé dans la liste | `data.js:3`, `25-34` |
| « Incidents ouverts 12 » contre 7 listés (3 « Ouvert », 1 « En cours », 3 « Résolu ») | `data.js:6`, `38-44` |
| « Trains en circulation 47 » : seuls 10 trains sont listés, « Voir plus → » ne mène nulle part | `data.js:4`, `index.html:105` |
| « Retard cumulé 312 min » : invérifiable ; les 9 trains partis de la liste totalisent 165 min | `data.js:5`, `25-34` |
| « Tonnage transporté 1 284,5 t » : moins que le seul train LO-40312 (1 452 t) ; les dix trains listés totalisent 11 919,1 t | `data.js:8`, `25-34` |
| Aucune date ni heure courante à l'écran ; graphique jusqu'à 14 h, dernier départ à 11 h 04, dernier incident à 10 h 47 | `data.js:14`, `34`, `38` |
| Écarts exacts : départ réel moins départ prévu, sur les neuf trains partis | `data.js:25-34` |
| Train annulé : écart « 0 min », départ réel « - », conducteur « - » | `data.js:29` |
| Statuts qui ne s'excluent pas ; seuil de « Retard » non dit (4 min « En route », 11 min « Retard ») | `data.js:25-34` |
| « Bloqué » : seul statut proche du « train arrêté » du verbatim 4, sans heure ni lieu d'arrêt | `data.js:33` |
| Aucun client dans les données, alors que le menu a une entrée « Clients » | `data.js:24-35`, `index.html:36` |
| Aucun lien entre incidents et trains | `data.js:37-45` |
| Variations sans période ; aucune valeur de la veille | `data.js:2-11`, `13-17` |
| Graphique « Activité » : deux séries sans nom ; la seconde n'est identifiable nulle part | `data.js:13-17`, `index.html:204` |
| Date du jour dans les données : 11/08/2026, répétée sur chaque ligne ; incidents sans date | `data.js:25-34`, `38-44` |
| Format américain des nombres imposé par le code | `index.html:153`, `174` |
| Indicateurs sans rapport direct avec la régulation en temps réel : CO2 évité, satisfaction client, tonnage transporté | `data.js:8-10` |
| « Automobiles » et « Chimie » parmi les types : le brief cite céréales, conteneurs, granulats, acier | `data.js:28`, `32` |
| Contenus de remplissage : « Lorem ipsum » parmi les incidents et en pied de page, utilisateur « Admin » | `data.js:43`, `index.html:73`, `126` |
| Commentaire du code : « Mock data - TODO: connect to real API » | `data.js:1` |
