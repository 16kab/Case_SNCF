# Référentiel de marque SNCF

Agent 2a, 12/12/2026. **Validé par Alexis le 12/12/2026**, sur la déclinaison WCS « SNCF Groupe », bleu `#003865` compris : « Gardons les valeurs WCS alors, cloturons le point. »

## Décisions qui fondent ce référentiel

Décisions d'Alexis du 12/12/2026 :
- **Base** : le design system officiel WCS, déclinaison « SNCF Groupe ».
- **Police** : option (a), les fichiers Avenir du dépôt WCS, hors git, l'écart de droits consigné.
- **Logo** : option (b), le fichier du dépôt WCS, avec la mention « exercice fictif, non affilié à SNCF ».
- **Icônes** : Material Icons, en local (D-051).
- **Rail Logistics Europe** (l'entité qui porte aujourd'hui le fret) : le relevé du site rle-group.com a été fait ; ses valeurs, seulement observées, **ne sont pas retenues** (« Gardons les valeurs WCS alors, cloturons le point. »). Détail dans `releve-sites.md`, preuve dans `rle-non-retenu.css` et `page-test-rle-non-retenue.html`.

## Où viennent les valeurs

- **Dépôt WCS** : https://github.com/SNCFdevelopers/wcs, branche develop, version 7.8.0, dernier commit du 17/09/2026. La dernière version publiée sur npm est la 7.8.1, du 22/09/2026 ; ses tokens sont identiques (`releve-sites.md`, « Double vérification »). Licence MIT, « Copyright (c) 2023 SNCF ».
  - Tokens : `design-tokens/tokens/sncf-groupe-primitive.json` et `sncf-groupe-semantic.json`, téléchargés le 12/12/2026, dernière modification le 16/05/2025.
  - Les valeurs ont été **lues sur ces fichiers bruts** ; les références (`{primitive.color.bleu.700}`) ont été résolues par script.
- **Fichiers du code WCS cités plus bas** : `src/style/global.scss`, `src/style/elevation.scss`, `src/style/breakpoints.scss`, `stories/documentation/theming.mdx`, `stories/documentation/Getting Started/angular.mdx`, `stories/assets/images/sncf-groupe.svg`, `CHANGELOG.md`. Tous lus dans une copie du dépôt faite le 12/12/2026.
- **Autres sources** : numéros S1 à S7, détaillés dans `sources.md`.

**Niveaux de confiance**
- **confirmé** : source officielle SNCF ;
- **recoupé** : deux sources concordantes, dont au moins une officielle ;
- **observation seule** : relevé dans le code d'un site.

Aucune valeur de ce référentiel n'est de type « observation seule ».

---

## 1. Couleurs

### Couleur de marque

| Nom dans la source | Valeur | Rôle dans WCS | Confiance |
|---|---|---|---|
| `primitive.color.primary` → `bleu.700` | `#003865` | couleur primaire de « SNCF Groupe » ; `surface.brand`, `border.brand`, `foreground.brand`, bouton principal, liens | confirmé (S4) |
| `bleu.800` | `#002d51` | survol du bouton principal, contour de focus | confirmé (S4) |
| `bleu.900` | `#001d33` | appui du bouton principal, état sélectionné | confirmé (S4) |
| `rouge.400` | `#d52b1e` | rouge de la palette ; aucun rôle sémantique dans « groupe » | confirmé (S4) |

La documentation WCS (`theming.mdx`) affiche elle-même « SNCF Groupe » sur `#003865`.

### Gamme de bleus (`bleu`)

| 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
|---|---|---|---|---|---|---|---|---|
| `#f5f9fc` | `#eaf2f9` | `#c4dcec` | `#a4c8e1` | `#0084d4` | `#006aaa` | `#003865` | `#002d51` | `#001d33` |

Confirmé (S4). Une seconde gamme, `bleu-primaire`, va de 100 à 400 : `#e8f3f7`, `#d1e6ef`, `#8fc1d7`, `#0088b3`. Aucun rôle sémantique ne l'utilise dans « groupe ».

### Gris (`neutral`)

| 0 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 1000 |
|---|---|---|---|---|---|---|---|---|---|---|
| `#ffffff` | `#f4f5f6` | `#f2f2f2` | `#d7d7d7` | `#b9b9b9` | `#a0a0a0` | `#747678` | `#4d4f53` | `#333333` | `#121212` | `#000000` |

Confirmé (S4).

### Rôles de texte et de fond

| Rôle WCS | Valeur | Confiance |
|---|---|---|
| `text.primary` (« heading, label ») | `#333333` | confirmé (S4) |
| `text.secondary` (« paragraph ») | `#4d4f53` | confirmé (S4) |
| `text.tertiary` | `#747678` | confirmé (S4) |
| `text.disabled` | `#b9b9b9` | confirmé (S4) |
| `text.inverse` | `white` | confirmé (S4) |
| `background.surface.body` et `.primary` | `#ffffff` | confirmé (S4) |
| `background.surface.secondary` | `#f4f5f6` | confirmé (S4) |
| `background.surface.tertiary` | `#d7d7d7` | confirmé (S4) |
| `background.surface.inverse` | `#333333` | confirmé (S4) |
| `background.surface.accent` : du plus clair au plus foncé | `#f5f9fc`, `#eaf2f9`, `#c4dcec`, `#006aaa`, `#003865`, `#002d51` | confirmé (S4) |

### Couleurs de statut (sémantique WCS)

WCS nomme quatre statuts : succès, avertissement, critique, information. Le tableau donne le texte ou l'icône (`foreground`), la bordure, puis la surface en quatre intensités (`default`, `light`, `lighter`, `lightest`).

| Statut | Texte, icône | Bordure | Surface `default` | `light` | `lighter` | `lightest` |
|---|---|---|---|---|---|---|
| critique (« Rouge Feu ») | `#c80e0e` | `#c80e0e` | `#c80e0e` | `#f4cfcf` | `#f9e7e7` | `#fcf3f3` |
| avertissement (`ambre`) | `#4a412a` | `#daaa00` | `#daaa00` | `#f7e7b6` | `#fcf5e1` | `#fdfaf0` |
| succès (`vert`) | `#00b388` | `#00b388` | `#008566` | `#c7e8e1` | `#e8f6f2` | `#f7fbfa` |
| information (`bleu`) | `#002d51` | `#002d51` | `#003865` | `#c4dcec` | `#eaf2f9` | `#f5f9fc` |

Confirmé (S4).

Les autres gammes de la palette `groupe` (`parme`, `rose`, `orange`, `corail`) n'ont aucun rôle sémantique dans cette déclinaison. Elles sont dans le fichier primitif, non reprises ici.

### Contrastes mesurés

Méthode : formule de contraste WCAG 2.x (luminance relative sRGB), calculée par script sur les valeurs ci-dessus. Seuils : 4,5:1 pour le texte courant (AA), 3:1 pour le grand texte et les éléments graphiques, 7:1 pour le niveau AAA.

| Couple | Contraste | Niveau |
|---|---|---|
| texte primaire `#333333` / blanc | 12,63:1 | AAA |
| texte secondaire `#4d4f53` / blanc | 8,21:1 | AAA |
| texte tertiaire `#747678` / blanc | 4,56:1 | AA, de justesse |
| texte désactivé `#b9b9b9` / blanc | 1,96:1 | insuffisant |
| texte primaire / surface secondaire `#f4f5f6` | 11,57:1 | AAA |
| texte secondaire / surface secondaire | 7,52:1 | AAA |
| blanc / marque `#003865` | 11,98:1 | AAA |
| critique `#c80e0e` / blanc | 5,96:1 | AA |
| critique / surface critique la plus claire `#fcf3f3` | 5,46:1 | AA |
| **succès, texte `#00b388` / blanc** | **2,69:1** | **insuffisant**, même pour un élément graphique |
| blanc / surface succès `#008566` | 4,62:1 | AA |
| avertissement, texte `#4a412a` / blanc | 10,09:1 | AAA |
| **avertissement, bordure `#daaa00` / blanc** | **2,16:1** | **insuffisant** pour un élément graphique seul |
| texte primaire / surface avertissement `#daaa00` | 5,85:1 | AA |
| information `#002d51` / blanc | 14,05:1 | AAA |
| blanc / information, fond d'action `#006aaa` | 5,77:1 | AA |
| rouge `#d52b1e` / blanc | 5,01:1 | AA |

Deux couleurs de statut de la marque ne passent pas seules sur fond blanc : le vert succès en texte et l'ambre en bordure. Voir `zones-grises.md`.

### Contrastes des composants, par état (mesurés le 12/12/2026)

**Boutons**, d'après `wcs-button`. Trois modes seulement, `plain`, `stroked` et `clear` (`src/components/button/button-interface.ts`), et **aucune variante sur fond de marque**. Contour de focus : `border.focus.base` `#002d51`, 2 px.

| Mode | Repos | Survol | Appui | Focus (contour / page) | Désactivé |
|---|---|---|---|---|---|
| plein : blanc sur `#003865` / `#002d51` / `#001d33` | 11,98:1 | 14,05:1 | 17,16:1 | 14,05:1 | `#b9b9b9` sur `#f2f2f2` : 1,75:1 |
| contour : `#003865` / `#002d51` / `#001d33` sur blanc / `#f5f9fc` / `#eaf2f9` | 11,98:1 (bordure : 11,98:1) | 13,28:1 | 15,17:1 | 14,05:1 | `#b9b9b9` sur blanc : 1,96:1 |
| sans fond : mêmes couleurs que contour, sans bordure | 11,98:1 | 13,28:1 | 15,17:1 | 14,05:1 | 1,96:1 |

Les états désactivés sont sous 3:1. Les WCAG exemptent les composants inactifs ; c'est la valeur de la marque.

**Alertes**, d'après `wcs-alert` (`src/components/alert/alert.scss`) :
- fond `surface.<statut>.lighter` (le plus clair, `lightest`, pour critique) ;
- contour de 1 px en `border.<statut>` sur tout le pourtour, rayon `base` ;
- icône Material (`error`, `warning`, `check_circle`, `info`) en `surface.<statut>.default` ;
- titre en `text.primary`, graisse heavy ; sous-titre en `text.secondary`, 14 px.

| Statut | Fond | Titre `#333333` | Sous-titre `#4d4f53` | Icône |
|---|---|---|---|---|
| critique | `#fcf3f3` | 11,58:1 | 7,52:1 | `#c80e0e` : 5,46:1 |
| avertissement | `#fcf5e1` | 11,60:1 | 7,54:1 | `#daaa00` : **1,98:1, insuffisant** |
| succès | `#e8f6f2` | 11,37:1 | 7,38:1 | `#008566` : 4,16:1 |
| information | `#eaf2f9` | 11,17:1 | 7,26:1 | `#003865` : 10,59:1 |

**Badges**, d'après `wcs-badge` : deux couleurs seulement, aucune de statut.
- Défaut : blanc sur `#003865`, 11,98:1.
- « lighter » : `#333333` sur `#eaf2f9`, 11,17:1.

---

## 2. Typographie

| Élément | Valeur | Source | Confiance |
|---|---|---|---|
| Police de marque | **Avenir** (Adrian Frutiger, 1988) | Monotype (S3) : « SNCF chose Avenir as its corporate typeface » ; WCS (S4) : `--wcs-font-sans-serif: Avenir, …` (`src/style/global.scss`, ligne 9) | recoupé |
| Pile de repli déclarée par WCS | `Avenir, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` (suivie de polices d'émoji) | `src/style/global.scss`, ligne 9 | confirmé (S4) |
| Graisses fournies par WCS | 100 (light), 300 (book), 400 (roman), 500 (medium), 800 (heavy), 900 (black) | tokens `semantic.font.weight.*` ; fichiers `avenir-lighter`, `-book`, `-roman`, `-medium`, `-heavy`, `-black.woff` | confirmé (S4) |
| Titres 1 à 6 | 42, 36, 30, 24, 20, 18 px | `semantic.font.size.heading.*` | confirmé (S4) |
| Corps 1 à 3 | 20, 18, 16 px | `semantic.font.size.body.*` | confirmé (S4) |
| Étiquettes et légendes 1 à 3 | 16, 14, 12 px | `semantic.font.size.label.*` et `.caption.*` | confirmé (S4) |
| Taille de base | 16 px | `semantic.font.size.base` | confirmé (S4) |
| Interlignages | 1 ; 1,2 ; 1,4 | `semantic.font.line-height.*` | confirmé (S4) |

**Droits sur la police : non résolus.**
- Le guide de démarrage WCS dit : « Download the **Avenir** font from the Angular example project » ; les fichiers `.woff` sont dans le dépôt public.
- Mais la licence MIT couvre le code du dépôt, et rien ne dit qu'elle couvre la police. Avenir est vendue par Monotype, et Monotype décrit un déploiement interne à SNCF (S3).
- Aucune licence d'usage externe trouvée.
- **Décision d'Alexis (12/12/2026)** : option (a), utiliser les fichiers du dépôt WCS ; l'écart de droits reste consigné (`zones-grises.md`, section 10).

---

## 3. Espacements, tailles, rayons, bordures, ombres

| Élément | Valeurs | Confiance |
|---|---|---|
| Unité de base | 8 px (`semantic.size.base`, `spacing.base`) | confirmé (S4) |
| Espacements nommés | `small` 4 px, `base` 8 px, `large` 16 px | confirmé (S4) |
| Échelle d'espacement | 2, 4, 12, 16, 20, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96 px (`spacing.base-025` à `base-1200`) | confirmé (S4) |
| Tailles de composant | `xs` 24, `s` 32, `m` 40, `l` 48, `xl` 56 px | confirmé (S4) |
| Rayons | `none` 0, `base` 10 px, `full` 99999 px | confirmé (S4) |
| Épaisseurs de bordure | `default` 1 px, `large` 2 px, `larger` 4 px | confirmé (S4) |
| Ombres | « Elevation is deprecated in the new design system » (`src/style/elevation.scss`). Les tokens n'en contiennent aucune. | confirmé (S4) : pas d'ombre dans le système actuel |
| Points de rupture | téléphone jusqu'à 575 px ; tablette portrait dès 576 px ; tablette paysage de 900 à 1199 px ; bureau dès 1200 px ; grand bureau dès 1800 px (`src/style/breakpoints.scss`, avec la note « TODO: Verify this is working with the resolution we have at SNCF ») | confirmé (S4), signalé comme non vérifié par SNCF |

---

## 4. Logo et règles d'usage

| Élément | Ce qui est établi | Confiance |
|---|---|---|
| Forme | Le Groupe « s'appuie sur un élément iconique de notre ADN : la forme de notre logo, une motrice de train » | confirmé (S1, capture d'Alexis) |
| Fichier | `stories/assets/images/sncf-groupe.svg` dans le dépôt WCS, en dégradé linéaire de `#822266` à `#AF1173` (25 %), puis `#DC0E0E` (81 à 100 %). Une autre version, `sncf.svg`, va de `#832C71` à `#E41F25`. | confirmé que SNCF publie ces fichiers dans sa documentation ; **ce n'est pas une règle d'usage** |
| Icône d'onglet | `logo/icone-onglet-sncf.png` : PNG, 129 × 129 px, 9 084 octets, logo « SNCF » en dégradé sur fond blanc. C'est l'icône du **site de documentation de WCS** (https://wcs.dev.sncf/sncf-logo.png, déclarée par `<link rel="icon" type="image/png" href="/sncf-logo.png">`), consultée le 12/12/2026 à 18 h 17. Fichier identique, octet pour octet, à `stories/assets/images/sncf-logo.png` du dépôt WCS (v7.8.0). **Ce n'est pas l'icône du site du groupe** (groupe-sncf.com refuse la lecture, 403). Récupérée telle quelle, sans conversion. | confirmé que SNCF la publie (S4) ; droits comme le logo |
| Zone de protection, taille minimale, fonds autorisés | **non trouvé** : les chartes sont réservées aux employés SNCF (S1) | — |
| Droit de l'afficher dans un exercice fictif | **non trouvé** : la licence MIT du code ne vaut pas licence de marque. Les CGU de SNCF Voyageurs interdisent le téléchargement « sauf autorisation expresse de l'Éditeur ». | — |

**Décision d'Alexis (12/12/2026)** : option (b), afficher `sncf-groupe.svg` du dépôt WCS, avec la mention « Exercice fictif, non affilié à SNCF ».

## 5. Iconographie

| Élément | Ce qui est établi | Confiance |
|---|---|---|
| Icônes SNCF | une police d'icônes « SNCF » (`icons.woff`, `.woff2`, `.ttf`, `.svg`, `.eot`) dans `example/angular/public/fonts/icons`. Le guide WCS : « Download the **SNCF** icons from the Angular example project » | confirmé (S4) |
| Icônes génériques | le composant `wcs-mat-icon` utilise les familles « Material Icons » (Filled, Outlined, Two Tone, Round, Sharp) (`src/components/mat-icon/mat-icon-google-stylesheets.scss`) | confirmé (S4) |
| Licence de la police d'icônes SNCF | **non trouvé** | — |
| **Décision** | **Material Icons** (décision d'Alexis du 12/12/2026, D-051 : « pour les icones on prend material icons »). Police `MaterialIcons-Regular.ttf` et sa table de noms, copiées en local depuis github.com/google/material-design-icons (`brand/sncf/polices/material-icons/`, avec son `LICENSE`). Licence **Apache License 2.0**. Rien n'est chargé depuis un serveur extérieur. La police d'icônes SNCF n'est pas utilisée ; elle ne sert plus qu'au comparatif (`comparatif-icones.html`). | validé |

## 6. Composants

Composants WCS de la version 7.8.0 (`src/components/`), utiles pour un outil métier :
- alertes et messages : `alert`, `alert-drawer`, `message` ;
- `badge`, `button`, `card`, `chip`, `counter` ;
- tableau de données : `grid`, avec `grid-column`, `grid-pagination` et `grid-custom-cell` ;
- en-tête et pied de page : `header`, `footer` ;
- `list-item` et ses propriétés, `progress-bar`, `skeleton`, `spinner`, `tabs`, `tooltip`, `switch`, `select`, `input`, `modal`.

Confirmé (S4).

Huit composants ont été relus dans leur code (`.scss`) : bouton, champ de saisie, tableau (`grid`), alerte, badge, carte, puis en-tête (`header`, après le point Z-8) et pied de page (`footer`, en vérifiant `surface.inverse`). Leurs valeurs et leurs états sont dans `design-system.md` et `specimen.html`. Les autres n'ont pas été lus. Bootstrap Métier (S5) liste aussi des tableaux, badges et graphiques, mais il est abandonné depuis 2019 et ne donne aucune valeur.

Fait relevé à cette lecture : le focus des actions (bouton, lien, cellule de tableau) est un contour de 2 px **en tirets** (`semantic.border.style.focus.base` = `dashed`, mixin `src/style/focus-outline.scss`, décalé de `spacing.small`, 4 px) ; celui des champs est **plein** (`focus.control` = `solid`). Confirmé (S4).

## 7. Ton de voix

**Non trouvé.** Aucune source lue ne décrit le ton de voix SNCF.

Seuls éléments, de communication institutionnelle et pas de règle d'écriture :
- CB News (S2) décrit l'identité de 2023 comme « colorée, flexible, ludique et dynamique » ;
- la signature de RLE (S7) est « Committed together: We care, We connect, We deliver ».

## 8. Accessibilité

| Élément | Ce qui est établi | Confiance |
|---|---|---|
| Engagement | « In 2016, SNCF signed a pact that aims to enforce commitments arising from the RGAA standard. » ; « The pact is based on minimum compliance with the "AA" compliance level of WCAG 2.0. » | confirmé (S5, kit abandonné, mais l'engagement est celui de SNCF) |
| Responsabilité | Utiliser des composants accessibles « doesn't necessarliy make your application fully accessible » (WCS, `accessibility.mdx`) | confirmé (S4) |
| Historique | WCS 5.0.0 a remplacé `#0088ce` par `#0074af` « for accessibility reasons (contrasts) » | confirmé (S4, `CHANGELOG.md`) |
| Contrastes de la palette actuelle | voir la section 1 : deux couleurs de statut sont insuffisantes seules sur blanc | mesuré |

## 9. Contexte de l'entité fret (pour mémoire, non appliqué)

Fret SNCF a été remplacé le 01/01/2025 par Hexafret et Technis, dans Rail Logistics Europe (S6, S7). RLE a sa propre identité, réservée aux employés (S1), sans design system public.

**RLE : relevé fait, valeurs observées, non retenues.** Alexis a d'abord désigné rle-group.com comme référence de DA ; le relevé de son CSS (vert `#00894f`, vert foncé `#005b35`, fond `#e0f1ed`, noir, logos) est dans `releve-sites.md`. Ces valeurs n'étaient qu'observées. Décision finale d'Alexis, le 12/12/2026 : « Gardons les valeurs WCS alors, cloturons le point. »

---

## À trancher

Rien. Les zones où la marque ne dit rien pour un outil métier sont dans `zones-grises.md` ; Alexis les a tranchées à 16 h 04 sur les propositions de l'agent 4 (D-058).
