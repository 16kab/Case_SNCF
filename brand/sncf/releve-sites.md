# Relevé des sites SNCF en ligne : les valeurs WCS servent-elles ?

**Niveau 3 : observation. Aucune valeur de ce fichier n'entre dans le référentiel sans validation d'Alexis, une par une.**

- Date du relevé : 12/12/2026
- Heure : 15:23 à 15:24 (heure locale du poste)
- Outil : `curl` (en-tête User-Agent générique `curl/8 (releve-css)`, puis l'en-tête par défaut de curl pour les vérifications d'en-têtes), analyse par script Node. Aucun navigateur, aucun service tiers, aucun contournement.
- Référence comparée : tokens WCS, déclinaison « SNCF Groupe » (dépôt github.com/SNCFdevelopers/wcs, branche develop), tels que transmis par l'agent 2a. Ce relevé ne revérifie pas le dépôt WCS.

---

## 1. Accès par site

| # | Site | URL | Statut HTTP | Ce qui a répondu | Fichiers CSS lus |
|---|---|---|---|---|---|
| 1 | Groupe | https://www.groupe-sncf.com/fr | **403** | Page de défi anti-robot DataDome (`X-DataDome: protected`, script `geo.captcha-delivery.com`, texte « Please enable JS and disable any ad blocker »), servie derrière Cloudflare | Aucun |
| 2 | Réseau | https://www.sncf-reseau.com/fr | **403** | Page Cloudflare « Attention Required! » (blocage) | Aucun |
| 3 | Voyageurs | https://www.sncf-voyageurs.com/fr/ | **403** | Page de défi DataDome (même gabarit que le site 1), derrière Cloudflare | Aucun |
| 4 | SNCF Connect | https://www.sncf-connect.com/ | **403** | Page de défi DataDome (même gabarit), derrière Cloudflare | Aucun |
| 5 | Rail Logistics Europe | https://rle-group.com/fr | **200** | Page d'accueil HTML complète (Drupal 10, thème `prothis`, 28 369 octets) | 1 feuille liée, aucun `<style>` inline, aucun attribut `style` : https://rle-group.com/sites/default/files/css/css_1UaSk56ip-BgYDGlTgVIYgE0niwa2VbokMHYhn3wyaQ.css?delta=0&language=fr&theme=prothis&include=eJxFyEEOxCAIAMAPGXlSgwVbsqhEsI2_32Qve5nDkFSPgudn1Conw6WjoB5ITXriHnPbkB4OHlvZk-HEa6LdDjSXoeb_5NVtFRW_mZJvD25Q0Dk9wq_Dz9wGLeUvF58vKA (207 808 octets, pas d'`@import`) |
| 6 | Hexafret | https://hexafret.com/fr | **403** | Page « 403 Forbidden » d'un répartiteur AWS (`Server: awselb/2.0`). Même réponse sur https://www.hexafret.com/fr, https://hexafret.com/ et https://hexafret.com/robots.txt | Aucun |

Conséquence : **un seul site sur six a pu être lu (RLE)**. Les cinq autres ne livrent aucun CSS à un client sans JavaScript. Pour les sites 1 à 4 et 6, toutes les cases du tableau ci-dessous valent « non lu », pas « non trouvé » : l'absence d'observation ne dit rien de leurs valeurs.

---

## 2. Tableau principal

Légende de la colonne « Concorde ? » : oui / non / partiellement / non trouvé (lu, mais valeur absente) / **non lu** (site bloqué).

Les sites 1, 2, 3, 4 et 6 sont regroupés sur une ligne par élément, puisqu'aucun n'a été lu. RLE a sa propre ligne.

Pour RLE, deux couches coexistent dans la même feuille : les variables `--bs-*` déclarées sous `:root,[data-bs-theme=light]` (couche de framework embarquée) et les règles propres au thème du site (`.footer`, `.btn-primary`, `.header__…`, etc.). Quand les deux divergent, le tableau donne les deux et précise laquelle est appliquée.

| Élément | Valeur WCS | Observé sur (site, fichier CSS, variable ou sélecteur) | Concorde ? |
|---|---|---|---|
| Couleur primaire | `#003865` | Groupe, Réseau, Voyageurs, Connect, Hexafret : rien | non lu |
| | | RLE, feuille unique : `#003865` absent (0 occurrence). Variable `--bs-primary: #0d6efd`. Couleur de marque appliquée par le thème : `#005b35` (44 occurrences ; `.footer { background-color }`, `.header__dropdown-btn.show { background-color }`, `.btn-primary:hover { background-color: #005b35!important }`) et `#00894f` (30 occ. ; `.btn-primary { background-color: #00894f }`, `.breadcrumb__link-home { color }`) | non (non trouvé) |
| Survol | `#002d51` | Groupe, Réseau, Voyageurs, Connect, Hexafret : rien | non lu |
| | | RLE : `#002d51` absent. Survol du bouton principal `.btn-primary:hover { background-color: #005b35!important }` ; survol de liens `.bloc-cards__link a:hover:before { color: #00344b }` ; variable `--bs-link-hover-color: #0a58ca` | non (non trouvé) |
| Texte primaire | `#333333` | Groupe, Réseau, Voyageurs, Connect, Hexafret : rien | non lu |
| | | RLE : `#333333` absent. `body { color: var(--bs-body-color) }` avec `--bs-body-color: #212529` ; dans les règles du thème, couleurs de texte les plus fréquentes : `#fff` (26), `#005b35` (24), `#000` (15) | non (non trouvé) |
| Texte secondaire | `#4d4f53` | Groupe, Réseau, Voyageurs, Connect, Hexafret : rien | non lu |
| | | RLE : `#4d4f53` absent. `--bs-secondary-color: rgba(33,37,41,.75)` ; `--bs-secondary: #6c757d` | non (non trouvé) |
| Fonds | `#ffffff`, `#f4f5f6`, `#d7d7d7` | Groupe, Réseau, Voyageurs, Connect, Hexafret : rien | non lu |
| | | RLE : `#ffffff` présent (97 occ. ; `--bs-body-bg: #fff`, `--bs-white`). `#f4f5f6` et `#d7d7d7` absents. Autres fonds du thème : `#ccf7d0` (`.actus__header`, `.ecoindex__title`), `#97d0c3` (`.bloc-key-figures`, `.home-key-figures`), `#00a0e6` (`.bloc-cards__card:nth-child(2n)`), `--bs-tertiary-bg: #f8f9fa` | partiellement (blanc seulement) |
| Critique | `#c80e0e` | Groupe, Réseau, Voyageurs, Connect, Hexafret : rien | non lu |
| | | RLE : `#c80e0e` absent. `--bs-danger: #dc3545`, `--bs-form-invalid-color: #dc3545` ; règles du thème : `color: red` (`.error-msg`, astérisques de champs obligatoires de `.contact__form`) | non (non trouvé) |
| Avertissement | `#daaa00` (texte `#4a412a`) | Groupe, Réseau, Voyageurs, Connect, Hexafret : rien | non lu |
| | | RLE : `#daaa00` et `#4a412a` absents. `--bs-warning: #ffc107`, `--bs-warning-text-emphasis: #664d03` | non (non trouvé) |
| Succès | `#00b388` / `#008566` | Groupe, Réseau, Voyageurs, Connect, Hexafret : rien | non lu |
| | | RLE : `#00b388` et `#008566` absents. `--bs-success: #198754` | non (non trouvé) |
| Information | `#002d51` / `#006aaa` | Groupe, Réseau, Voyageurs, Connect, Hexafret : rien | non lu |
| | | RLE : `#002d51` et `#006aaa` absents. `--bs-info: #0dcaf0` | non (non trouvé) |
| Police | « Avenir » (pile : Avenir, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif) | Groupe, Réseau, Voyageurs, Connect, Hexafret : rien | non lu |
| | | RLE : `font-family: Avenir` sur `a,h1,h2,h3,h4,h5,h6,li,p`, `.wysiwyg …`, `.contact__form label/select/input[type=submit]` (8 déclarations), **sans pile de repli** (le seul nom est « Avenir »). Trois `@font-face` « Avenir » auto-hébergés : poids 400 `/sites/all/assets/prothis/fonts/Avenir-Roman.8b1d6b6f.woff2`, 800 `…/Avenir-Heavy.4643f733.woff2`, 900 `…/Avenir-Black.8cb98bfc.woff2`. `body` reste sur `--bs-font-sans-serif: system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue","Noto Sans","Liberation Sans",Arial,sans-serif,…` | partiellement (même famille, pile différente) |
| Rayon | 10px (Groupe) ; Réseau 4px ; Voyageurs 12px ; Holding 4px | Groupe, Réseau, Voyageurs, Connect, Hexafret : rien | non lu |
| | | RLE : `border-radius: .625rem` (15 occ., soit 10px si la taille racine reste celle du navigateur : aucune règle `html { font-size }` dans la feuille) sur `.btn-primary`, `.btn-secondary`, `.btn-ternary`, `.btn-footer`, `.header__dropdown-btn`, `.header .dropdown-menu`, `.header__languages`, `.ecoindex`, `.bloc-download__button`, `.press__btn`… Autres valeurs : `0` (16), `1.25rem` (12), `var(--bs-border-radius)` = `.375rem` (7), `.75rem` (4) | partiellement (10px sur les boutons et menus ; autres rayons coexistent) |

Couleurs des autres déclinaisons WCS : `#264fc4` (réseau), `#065654` (voyageurs), `#6558b1` (holding) et le rouge de palette `#d52b1e` sont **absents** de la feuille RLE (0 occurrence chacun). Aucun bleu WCS (`#0084d4`, `#006aaa`, `#c4dcec`, `#eaf2f9`, `#f5f9fc`, `#001d33`) n'y figure non plus, ni les gris texte `#747678` et `#b9b9b9`.

---

## 3. Valeurs dominantes hors WCS et variables de type token

### RLE (seul site lu)

Top 10 des couleurs opaques hors WCS, toutes occurrences de la feuille (hex et rgb normalisés en `#rrggbb` minuscules) :

| Rang | Valeur | Occurrences | Où (exemples) |
|---|---|---|---|
| 1 | `#005b35` | 44 | `.footer { background-color }`, `.header__link:before { background }`, `.btn-primary:hover` |
| 2 | `#000000` | 43 | `--bs-black`, `--bs-emphasis-color`, `.btn-secondary { color; border }` |
| 3 | `#00894f` | 30 | `.btn-primary { background-color }`, `.breadcrumb__link-home { color }`, `.pager__item--next span:before { color }` |
| 4 | `#0d6efd` | 18 | `--bs-blue`, `--bs-primary`, `--bs-link-color` |
| 5 | `#6c757d` | 18 | `--bs-gray`, `--bs-secondary` |
| 6 | `#212529` | 17 | `--bs-body-color`, `--bs-dark`, `--bs-gray-900` |
| 7 | `#dc3545` | 16 | `--bs-red`, `--bs-danger` |
| 8 | `#198754` | 16 | `--bs-green`, `--bs-success` |
| 9 | `#f8f9fa` | 16 | `--bs-gray-100`, `--bs-light`, `--bs-tertiary-bg` |
| 10 | `#ffc107` | 14 | `--bs-yellow`, `--bs-warning` (ex aequo : `#0dcaf0`, 14, `--bs-info`) |

Couleurs propres au thème du site (hors variables `--bs-*`), au-delà du top 10 : `#cccccc` (7, bordures du menu), `#ccf7d0` (5, fonds d'en-têtes de blocs), `#09492e` (5, `.bloc-key-figures__number`), `#00a0e6` (4, cartes et `.bloc-color-text--blue`), `#00344b` (4, survol des liens de cartes), `#97d0c3` (4, `.bloc-key-figures`). La page HTML déclare aussi `theme-color` et `msapplication-TileColor` à `#2b5797`.

Variables CSS ressemblant à des tokens : 268 variables, toutes préfixées `--bs-` sauf 4 artefacts de parsing (`--error`, `--warning`, `--checked`, `--label`, qui sont des fragments de sélecteurs, pas des variables). Familles : `--bs-{blue,indigo,…,gray-100…900}`, `--bs-{primary,secondary,success,info,warning,danger,light,dark}` (+ `-rgb`, `-text-emphasis`, `-bg-subtle`, `-border-subtle`), `--bs-body-*`, `--bs-link-*`, `--bs-border-radius{,-sm,-lg,-xl,-xxl,-pill}`, `--bs-btn-*`, `--bs-font-sans-serif`, `--bs-font-monospace`, plus les variables de composants (`--bs-accordion-*`, `--bs-nav-*`, `--bs-modal-*`, `--bs-dropdown-*`, `--bs-navbar-*`). **Aucune variable au nom WCS ou SNCF** (aucun préfixe `--wcs-`, `--sncf-`, aucun nom du type `--color-primary`). Les couleurs propres au thème (`#005b35`, `#00894f`…) sont écrites en dur dans les règles, pas portées par des variables.

### Groupe, Réseau, Voyageurs, Connect, Hexafret

Non lus : aucune valeur dominante ni variable relevée.

---

## 4. Ce qui n'a pas marché

1. **groupe-sncf.com, sncf-voyageurs.com, sncf-connect.com** : 403 avec page de défi DataDome qui exige JavaScript (et un captcha éventuel). Non contourné, conformément à la consigne. Aucun HTML de contenu, donc aucune URL de feuille CSS connue ; aucune URL de CSS n'a été devinée.
2. **sncf-reseau.com** : 403 avec page de blocage Cloudflare « Attention Required! ». Non contourné.
3. **hexafret.com** : 403 brut du répartiteur AWS (`awselb/2.0`), sur toutes les variantes essayées (avec et sans `www`, racine, `robots.txt`), avec l'en-tête curl générique comme avec l'en-tête par défaut de curl. Non contourné.
4. **RLE** lu, mais c'est une seule page d'accueil et une seule feuille agrégée par Drupal ; les pages intérieures, les feuilles chargées par JavaScript et les styles calculés par le navigateur ne sont pas couverts. Les comptes d'occurrences comptent des déclarations dans le CSS, pas des surfaces à l'écran.
5. Le compte des couleurs ne résout pas les `var(...)` : une couleur déclarée une fois en variable et réutilisée vingt fois compte une fois. La couleur réellement appliquée par le thème a été vérifiée à la main pour `.btn-primary`, `.footer` et `body` seulement.

Pistes possibles (non tentées, hors mandat de ce relevé, à trancher par Alexis) : lecture dans un vrai navigateur par une personne, captures publiques des sites, ou dépôts de code publics des équipes concernées.

---

## Résumé

- Lisible : 1 site sur 6, RLE (https://rle-group.com/fr). Les 5 autres (Groupe, Réseau, Voyageurs, Connect, Hexafret) renvoient 403 (DataDome, Cloudflare, AWS) : non lus, non contournés.
- RLE concorde avec WCS sur : la famille « Avenir » (auto-hébergée en 400, 800, 900, mais sans pile de repli) ; le rayon 10px (`.625rem`) sur les boutons et menus ; le blanc `#ffffff`.
- RLE diverge sur tout le reste : aucune couleur WCS hors du blanc. Marque en vert (`#005b35`, `#00894f`), texte `#212529` / `#000`, statuts de framework (`--bs-danger #dc3545`, `--bs-warning #ffc107`, `--bs-success #198754`, `--bs-info #0dcaf0`).
- Aucune variable WCS ni SNCF sur RLE : uniquement des variables `--bs-*` ; les couleurs du thème sont écrites en dur.
- Sur les sites portés par la marque SNCF Groupe, Réseau et Voyageurs, aucune valeur WCS n'a pu être confirmée ni infirmée par ce relevé.
