# Design system de la marque SNCF — déclinaison « SNCF Groupe »

Agent 2a, 12/12/2026. Fait de ce que la marque fournit, et de rien d'autre.

- **Valeurs** : `tokens.css`, seule source. Les pages n'utilisent que les rôles, jamais une valeur `--ref-` ni une valeur en dur.
- **Spécimen** : `specimen.html`. Chaque rôle et chaque composant, avec ses états.
- **Sources** : `referentiel.md`, validé par Alexis le 12/12/2026 (« Gardons les valeurs WCS alors, cloturons le point. »).
- **Composants** : relus dans le code des composants WCS (copie du dépôt, commit `cb2d573` du 17/09/2026), et non déduits des seuls tokens. Le fichier source est cité pour chacun.
- **Ce qui manque pour un outil de régulation** : dernière rubrique. Ce sont des constats. Les réponses sont des arbitrages, qui vivent dans `design/extensions.css` (préfixe `--metier-`).

Non retenu : le relevé du site de Rail Logistics Europe (`rle-non-retenu.css`, `page-test-rle-non-retenue.html`). Il est conservé comme preuve et ne doit jamais être lié à la page refondue.

---

## 1. Fondations

### Couleurs

| Rôle | Valeur | Usage dans WCS | Contraste |
|---|---|---|---|
| `--couleur-fond`, `--couleur-surface` | `#ffffff` | fond de page, cartes | — |
| `--couleur-surface-secondaire` | `#f4f5f6` | surface secondaire | — |
| `--couleur-surface-tertiaire` | `#d7d7d7` | surface tertiaire | — |
| `--couleur-surface-marque` | `#003865` | badge ; dans WCS, aussi le fond de la navigation latérale (`wcs-nav`) et du menu général (`wcs-galactic-menu`) | blanc dessus 11,98:1 |
| `--couleur-surface-accent-legere` | `#eaf2f9` | surface d'accent, badge clair | — |
| `--couleur-surface-inverse` | `#333333` | surface sombre (`background.surface.inverse`) : fond du pied de page `wcs-footer`, de l'infobulle sombre, du badge secondaire | blanc dessus 12,63:1 |
| `--couleur-texte` | `#333333` | titres, étiquettes (`text.primary`) | 12,63:1 |
| `--couleur-texte-secondaire` | `#4d4f53` | paragraphes (`text.secondary`) | 8,21:1 |
| `--couleur-texte-tertiaire` | `#747678` | texte d'appoint, indication de champ | 4,56:1, AA de justesse |
| `--couleur-texte-desactive` | `#b9b9b9` | désactivé | 1,96:1 (exempté par les WCAG) |
| `--couleur-texte-inverse` | `#ffffff` | texte sur surface de marque | — |
| `--couleur-accent` | `#003865` | couleur de marque, actions | 11,98:1 |
| `--couleur-accent-survol` / `-appui` | `#002d51` / `#001d33` | survol, appui | 14,05 / 17,16:1 |
| `--couleur-lien` / `-lien-survol` | `#003865` / `#002d51` | liens | 11,98 / 14,05:1 |
| `--couleur-focus` | `#002d51` | contour de focus | 14,05:1 |
| `--couleur-bordure` | `#d7d7d7` | filets, cartes (`border.secondary`) | 1,44:1, décoratif seulement |
| `--couleur-bordure-forte` | `#747678` | contour des champs (`border.primary`) | 4,56:1 |

Les rôles groupés par composant (`--couleur-bouton-*`, `--couleur-champ-*`, `--couleur-tableau-*`, `--couleur-bandeau-*`, `--couleur-pied-*`, `--couleur-<statut>-fond-alerte`, `--couleur-<statut>-icone`) pointent vers ces mêmes valeurs. Ils existent pour qu'un composant se lise sans chercher quel rôle générique il emprunte.

### Statuts de la marque

Quatre statuts génériques, ceux de WCS. Ce ne sont pas des états de train.

| Statut | Texte, icône | Bordure | Fond d'alerte | Contraste |
|---|---|---|---|---|
| critique | `#c80e0e` | `#c80e0e` | `#fcf3f3` | 5,96:1 sur blanc |
| avertissement | texte `#4a412a`, icône `#daaa00` | `#daaa00` | `#fcf5e1` | texte 10,09:1 ; **bordure 2,16:1 ; icône 1,98:1 sur son fond** |
| succès | `#00b388` (icône d'alerte `#008566`) | `#00b388` | `#e8f6f2` | **texte et bordure 2,69:1** ; icône 4,16:1 |
| information | `#002d51` (icône d'alerte `#003865`) | `#002d51` | `#eaf2f9` | 14,05:1 |

### Typographie

- **Police** : Avenir, pour tout (`--police-texte`, `--police-titre`). Repli déclaré par WCS : `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. Fichiers du dépôt WCS (décision (a)) ; droits d'usage non établis, écart consigné.
- **Graisses** : `--graisse-legere` 300, `-normale` 400, `-moyenne` 500, `-forte` 800, `-tres-forte` 900. Pas de 600 ni de 700 chez WCS.
- **Tailles** :

| Rôle | Taille | Usage relevé dans WCS |
|---|---|---|
| `--taille-titre-1` à `-6` | 42, 36, 30, 24, 20, 18 px | titres |
| `--taille-texte-grand`, `-moyen`, `--taille-texte` | 20, 18, 16 px | texte courant (16 px = base) |
| `--taille-etiquette` | 16 px | bouton m et l, en-tête de tableau, titre d'alerte |
| `--taille-etiquette-petite` | 14 px | bouton s, badge, sous-titre d'alerte |
| `--taille-etiquette-mini` | 12 px | plus petite taille |
| `--taille-champ-petit`, `--taille-champ`, `--taille-champ-grand` | 15, 16, 17 px | valeur saisie dans un champ s, m, l |

- **Interlignages** : `--interligne-serre` 1, `-moyen` 1,2, `-large` 1,4.

### Mesures

- **Espacements** (base 8 px) : `--espace-2xs` 2, `-xs` 4, `-s` 8, `-m` 12, `-l` 16, `-xl` 24, `-2xl` 32, `-3xl` 40, `-4xl` 48, `-5xl` 64 px.
- **Hauteurs de composant** : `--hauteur-composant-xs` 24, `-s` 32, `-m` 40, `-l` 48, `-xl` 56 px.
- **Rayons** : `--rayon-aucun` 0, `--rayon-base` 10 px, `--rayon-plein`.
- **Bordures** : `--bordure-fine` 1 px, `-moyenne` 2 px, `-epaisse` 4 px.
- **Style du focus** : `--bordure-style-focus` (tirets, pour les actions) et `--bordure-style-focus-champ` (plein, pour les champs).
- **Ombres** : aucune. « Elevation is deprecated in the new design system » (`src/style/elevation.scss`). `--ombre-aucune`.
- **Durées** : `--duree-rapide` 50 ms, `--duree-base` 150 ms, `--duree-lente` 200 ms. Pas de courbe dans les tokens. La famille de noms `--duree-<nom>` vient de la seconde série de la convention (D-046) ; la règle d'usage est celle de `CLAUDE.md` : survols seulement, et coupées si le poste demande de réduire les animations. (D-046 elle-même porte sur les rendus Artefact 3000.)
- **Points de rupture WCS** (pas en variables, les media queries ne les acceptent pas) : jusqu'à 575 px ; 576 px ; 900 à 1199 px ; 1200 px ; 1800 px. WCS note lui-même « TODO: Verify this is working with the resolution we have at SNCF ».

### Icônes

Material Icons, style plein, police locale (`polices/material-icons/`, Apache 2.0, D-051). Taille de référence 24 px. Une icône décorative porte `aria-hidden="true"` ; un bouton à icône seule porte un libellé (`aria-label`). Pas d'icône « retard » ni « perturbation » dans Material Icons.

### Logo

`logo/sncf-groupe.svg`, fichier du dépôt WCS, affiché avec la mention « Exercice fictif, non affilié à SNCF » (décision (b)). Zone de protection, taille minimale, fonds autorisés : non trouvés.

---

## 2. Composants (lus dans le code WCS)

### En-tête — `src/components/header/header.scss`

- Fond **blanc** (`surface.primary`), filet bas de 1 px `#d7d7d7` (`border.secondary`). Hauteur 64 px (8 × 8), marges horizontales 16 px, écart 16 px.
- Logo de 32 px de haut. Titre `#333333`, graisse moyenne, 16 px. Le composant ne colore que le titre.
- Rôles : `--couleur-bandeau-fond`, `--couleur-bandeau-titre`, `--couleur-bandeau-texte`, `--couleur-bandeau-bordure` (décision d'Alexis du 12/12/2026, point Z-8). Le bandeau bleu des premières pages d'essai était un choix de mise en page de l'agent 2a, pas une règle de la marque.

### Pied de page — `src/components/footer/footer.scss`

- Fond **sombre** `#333333` (`surface.inverse`), texte blanc (`text.inverse`), 12,63:1. Marge intérieure 24 px (3 × 8), écart 16 px.
- Liens blancs, 14 px, graisse moyenne, sans soulignement, écart de 32 px entre liens. **Au survol, même couleur qu'au repos** : le composant ne donne aucun retour visuel.
- Rôles : `--couleur-pied-fond`, `--couleur-pied-texte`, `--couleur-pied-titre` (le composant n'a pas de titre : aligné sur le texte), `--couleur-pied-lien`, `--couleur-pied-lien-survol` (décision d'Alexis du 12/12/2026). Le pied gris clair des premières pages d'essai était un choix de mise en page de l'agent 2a, pas une règle de la marque. La page refondue garde un pied clair qui ne se réclame pas du composant.

### Bouton — `src/components/button/button.scss`

- **Trois modes** : plein (`plain`), contour (`stroked`, 1 px), sans fond (`clear`). **Aucune variante sur fond de marque** (`button-interface.ts`) : pas de bouton dans un bandeau bleu.
- **Tailles** : s 32 px (marge 12 px, 14 px), m 40 px (marge 16 px, 16 px, défaut), l 48 px (marge 24 px, 16 px). Largeur minimale = hauteur. Graisse moyenne, rayon de base, écart icône-texte 8 px, icône à 1,5 × la taille du texte.
- **États** :

| Mode | Repos | Survol | Appui | Désactivé |
|---|---|---|---|---|
| plein | blanc sur `#003865` (11,98:1) | sur `#002d51` (14,05:1) | sur `#001d33` (17,16:1) | `#b9b9b9` sur `#f2f2f2` (1,75:1) |
| contour | `#003865`, contour `#003865`, fond transparent | `#002d51` sur `#f5f9fc` (13,28:1) | `#001d33` sur `#eaf2f9` (15,17:1) | `#b9b9b9`, contour `#d7d7d7` |
| sans fond | `#003865` | `#002d51` sur `#f5f9fc` | `#001d33` sur `#eaf2f9` | `#b9b9b9` |

- **Focus** : contour de 2 px **en tirets**, `#002d51`, décalé de 4 px (mixin `focus-outline`, `src/style/focus-outline.scss`).
- **Transition** : WCS écrit en dur `175ms ease-in-out` sur la couleur et le fond (ligne 283), hors tokens.

### Champ de saisie — `src/components/input/input.scss`

- Fond transparent. Contour 1 px `#747678`, tracé en `outline` intérieure. Rayon de base.
- **Tailles** : s 32 px (texte 15 px, marge 12 px), m 40 px (16 px, marge 16 px), l 48 px (17 px, marge 16 px). Écart interne 8 px.
- **Valeur** : `#333333`, graisse moyenne. **Indication** (placeholder) : `#747678`, graisse normale, droite (plus d'italique).
- **Focus** : 2 px **plein** `#003865`, intérieur. **Erreur** : contour `#c80e0e`. **Désactivé** : contour et texte `#b9b9b9`. **Lecture seule** : fond `#f4f5f6`, **sans contour** (1,09:1 contre le blanc : les limites du champ se voient à peine).
- **Préfixe, suffixe** : fond `#eaf2f9`, texte `#003865` en graisse moyenne.

### Tableau — `src/components/grid/grid.scss`

- **En-tête** : fond transparent ; texte `#333333`, graisse forte, 16 px, interligne 1,4 ; marges 8 px × 16 px ; filet bas 1 px `#d7d7d7`. Survol `#f5f9fc`, appui `#eaf2f9` (en-tête triable).
- **Cellules** : texte `#4d4f53` ; marges 8 px × 16 px ; **aucun filet entre les lignes**.
- **Lignes** : impaires blanches, paires `#f5f9fc`, sélectionnée `#eaf2f9`. Texte des cellules : 8,21 / 7,75 / 7,26:1.
- **Hauteur de ligne** : non fixée ; elle découle des marges et du texte.
- **Focus d'une cellule** : contour en tirets `#002d51`, sans décalage.

### Alerte — `src/components/alert/alert.scss`

- Fond `surface.<statut>.lighter` (le plus clair, `lightest`, pour critique). Contour de 1 px `border.<statut>` **sur tout le pourtour** (D-045 : pas de bordure latérale). Rayon de base. Marge et écart 12 px.
- Icône Material `error`, `warning`, `check_circle`, `info`, en `surface.<statut>.default`.
- Titre `#333333`, graisse forte, 16 px. Sous-titre `#4d4f53`, graisse normale, 14 px.
- Contrastes : titres 11,2 à 11,6:1 ; sous-titres 7,3 à 7,5:1 ; icônes 5,46 (critique), **1,98 (avertissement)**, 4,16 (succès), 10,59:1 (information).

### Badge — `src/components/badge/badge.scss`

- 24 px de haut, 14 px, graisse moyenne, marge 8 px. Rayon de base, ou plein si « rounded ».
- **Deux couleurs seulement** : blanc sur `#003865` (11,98:1), ou `#333333` sur `#eaf2f9` (11,17:1). **Aucun badge de statut.**

### Carte — `src/components/card/card.scss`, `card-body.scss`

- Mode par défaut `flat` : contour 1 px `#d7d7d7`, rayon de base, fond blanc, texte `#333333`. Corps : marge 24 px, écart 8 px.
- Le mode `raised` (ombre) est marqué abandonné dans le code.

### Lien

- `#003865`, survol `#002d51` (`text.link`). Focus : le même contour en tirets que les boutons.

### Autres composants disponibles, non relus

74 composants dans WCS 7.8.0, dont `tabs`, `select`, `checkbox`, `switch`, `modal`, `tooltip`, `progress-bar`, `skeleton`, `grid-pagination`, `message`, `alert-drawer`. Leur code n'a pas été lu. Huit l'ont été, décrits plus haut : bouton, champ, tableau, alerte, badge, carte, en-tête (`header`) et pied de page (`footer`). Avant d'en reproduire un, lire son `.scss` dans le dépôt.

---

## 3. Règles d'usage relevées

- Une seule couleur d'accent : le bleu `#003865`. Le rouge de palette `#d52b1e` n'a aucun rôle dans « groupe ».
- Pas d'ombre ; séparation par filet ou par surface.
- Pas de bouton sur fond de marque.
- Texte courant en `#4d4f53`, titres et étiquettes en `#333333` : WCS ne met pas le texte en noir pur.
- Focus des actions en tirets, focus des champs en trait plein.
- Engagement d'accessibilité publié par SNCF : niveau AA des WCAG 2.0 (pacte RGAA de 2016, S5). WCS rappelle que des composants accessibles « doesn't necessarliy make your application fully accessible ».

Ton de voix : **non trouvé**. Thème sombre : **absent** de la déclinaison « groupe ».

---

## 4. Manques

Ce que la marque ne fournit pas pour un outil de régulation. Constats, sans proposition.

1. **Statuts métier.** Quatre statuts génériques seulement. Rien pour « à l'heure », « en retard », « arrêté », « client à prévenir ». Les badges n'ont pas de couleur de statut.
2. **Contrastes de statut insuffisants**, sous les 3:1 exigés pour un élément graphique :
   - vert succès `#00b388` sur blanc : **2,69:1** (texte et bordure) ;
   - bordure ambre `#daaa00` sur blanc : **2,16:1** ;
   - icône d'avertissement `#daaa00` sur son fond d'alerte `#fcf5e1` : **1,98:1**.
3. **Densité de tableau.** Marges des cellules fixées (8 × 16 px), pas de hauteur de ligne, pas de variante dense ou aérée.
4. **Contraste en plein soleil.** Aucune règle. L'engagement publié est le AA des WCAG 2.0, sans disposition pour l'extérieur.
5. **Cibles tactiles avec des gants.** Boutons jusqu'à 48 px (l), composants jusqu'à 56 px (xl). Aucune règle pour un usage ganté.
6. **Graphiques.** Ni palette de données ni composant de graphique.
7. **Focus sur fond sombre ou de marque.** WCS prévoit un contour de focus blanc dans ce cas (`border.focus.base-on-secondary` et `border.focus.alt-on-secondary` = `#ffffff`). Aucun rôle dans `tokens.css` : sans usage tant que l'en-tête reste blanc (D-059). Dans le pied de page sombre de WCS, le lien ne change pas non plus au survol.
8. **Thème sombre, ton de voix, règles d'usage du logo.** Absents des sources publiques ; les chartes sont réservées aux employés SNCF.

Le détail et les options de chaque zone sont dans `zones-grises.md`.
