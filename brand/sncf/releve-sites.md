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

---

## Double vérification, 12/12/2026

**Niveau 3 : observation. Même règle que plus haut : rien n'entre dans le référentiel sans validation d'Alexis.**

- Date et heure : 12/12/2026, 15:30 à 15:33 (heure locale du poste ; l'en-tête `Date` de wcs.dev.sncf indique 14:31:52 GMT).
- Outil : `curl` (User-Agent générique `curl/8 (releve-css)`), une requête par site tiers, arrêt au premier refus ; résolution des variables `var(--…)` par script Node. Aucun navigateur, aucune usurpation, aucun service tiers de contournement.
- Référence comparée : valeurs WCS « SNCF Groupe » lues par l'agent 2a dans le dépôt github.com/SNCFdevelopers/wcs (branche develop, v7.8.0, `design-tokens/tokens/sncf-groupe-*.json`). Ce relevé ne relit pas le dépôt GitHub.

### A. Sources essayées

| # | Source | URL | Lue ? | Code HTTP / raison | Fichiers lus |
|---|---|---|---|---|---|
| 1 | Paquet npm `wcs-core` | https://data.jsdelivr.com/v1/package/npm/wcs-core ; https://registry.npmjs.org/wcs-core ; https://cdn.jsdelivr.net/npm/wcs-core@7.8.1/… | **oui** | 200 partout | `design-tokens/dist/sncf-groupe.css` (48 329 o), `design-tokens/dist/sncf-groupe.json` (327 467 o), `dist/wcs/wcs.css` (5 008 o), `package.json` ; pour comparaison `wcs-core@7.8.0/design-tokens/dist/sncf-groupe.css` |
| 2 | Documentation WCS (Storybook) | https://wcs.dev.sncf/ puis https://wcs.dev.sncf/iframe.html | **oui** | 200 (`Last-Modified: Tue, 22 Sep 2026 08:28:47 GMT`) | `index.html` (gestionnaire Storybook), `iframe.html` (aperçu), `wcs.css`, `sncf-groupe.css` ; en-tête seul de `avenir-roman.woff` (200, `font/woff`) |
| 3 | sncf.com | https://www.sncf.com/fr | non | 301 vers `https://www.groupe-sncf.com:443/` (site déjà en 403 DataDome au premier relevé) ; redirection non suivie, conformément à la consigne de ne pas réessayer | aucun |
| 4 | Recrutement | https://recrutement.sncf.com/fr | non | aucune réponse : le nom d'hôte ne se résout pas (`Could not resolve host`) | aucun |
| 5 | SNCF Open Data | https://ressources.data.sncf.com/ puis https://ressources.data.sncf.com/pages/accueil/ | **oui** | 302 vers `/pages/accueil/`, puis 200 (352 408 o, titre « Accueil — SNCF Open Data », plateforme Opendatasoft) | `index.html` ; feuille de thème du site https://s3-eu-west-1.amazonaws.com/aws-ec2-eu-1-opendatasoft-staticfileset/datasncf/stylesheet/12.css (15 139 o, `Last-Modified: Mon, 11 Mar 2024`). Les 23 autres feuilles liées sont celles de la plateforme Opendatasoft (`/static/…`, `front-angular.css`) : non analysées |
| 6 | Digital SNCF | https://www.digital.sncf.com/ | non | connexion réinitialisée (`Recv failure: Connection was reset`), pas de code HTTP | aucun |
| 7 | Gares & Connexions | https://www.garesetconnexions.sncf/fr | non | **403**, page de défi DataDome (`X-DataDome: protected`, `geo.captcha-delivery.com`), derrière Cloudflare | aucun |
| 8 | Fondation SNCF | https://www.fondation-sncf.org/ | non | délai de connexion dépassé (21 s), pas de code HTTP | aucun |
| 9 | TER | https://www.ter.sncf.com/ | non | 301 vers `https://www.sncf-voyageurs.com/fr/voyagez-avec-nous/en-france/ter/` (site à ne pas réessayer) ; redirection non suivie | aucun |
| 10 | Transilien | https://www.transilien.com/ | non | **403**, `X-DataDome: protected`, derrière Cloudflare | aucun |
| 11 | SNCF Immobilier | https://www.sncf-immobilier.fr/ | non | le nom d'hôte ne se résout pas | aucun |

Faits sur le paquet npm :
- Dernière version : **7.8.1**, publiée le **22/09/2026 à 08:49:36 UTC** (registre npm, `time["7.8.1"]`) ; 7.8.0 publiée le 17/09/2026 à 17:47:42 UTC. `dist-tags.latest` = 7.8.1 (registre et jsDelivr).
- `package.json` : `"description": "Web Components SNCF"`, `"author": "SNCF"`, licence MIT, mainteneur npm `nexyll`. **Le champ `repository` pointe vers `git+https://gitlab.com/SNCF/wcs.git`** (et `homepage` vers https://gitlab.com/SNCF/wcs#readme), pas vers github.com/SNCFdevelopers/wcs.
- Le fichier `sncf-groupe.css` est **identique octet pour octet** en 7.8.0 et en 7.8.1.
- Les variables du thème sont déclarées sous le sélecteur `.sncf-groupe { … }` (428 variables de premier niveau), puis surchargées dans des blocs de composants (`.sncf-groupe .wcs-success`, `.wcs-critical`, etc.). Le tableau ci-dessous ne retient que le bloc de premier niveau.
- Le paquet ne contient **aucun fichier de police Avenir** (seule police distribuée : `dist/collection/assets/fonts/icons/icons.svg`) et `wcs.css` ne déclare aucun `@font-face`.

Faits sur wcs.dev.sncf :
- Storybook, version non relevée (`STORYBOOK_FRAMEWORK = "web-components-vite"`). L'aperçu `iframe.html` charge `wcs.css`, `sncf-holding.css`, `sncf-voyageurs.css`, `sncf-reseau.css`, `sncf-groupe.css` ; `<body class="sncf-holding">` par défaut.
- `wcs.css` et `sncf-groupe.css` servis par wcs.dev.sncf sont **identiques octet pour octet** à ceux de `wcs-core@7.8.1` sur npm.
- `iframe.html` déclare six `@font-face` « Avenir » auto-hébergés : `avenir-lighter.woff` (100), `avenir-book.woff` (300), `avenir-roman.woff` (400), `avenir-medium.woff` (500), `avenir-heavy.woff` (800), `avenir-black.woff` (900). L'interface du gestionnaire Storybook, elle, utilise « Nunito Sans ».

### B. Tableau de recoupement

Variables lues : noms `--wcs-semantic-…` du bloc `.sncf-groupe`, valeur résolue en suivant les `var()` jusqu'à la primitive. « = npm » : fichier identique, donc même valeur.

| Valeur clé | Valeur WCS (dépôt) | wcs-core npm 7.8.1 (`sncf-groupe.css`) | wcs.dev.sncf | SNCF Open Data (ressources.data.sncf.com) | Concorde ? |
|---|---|---|---|---|---|
| Primaire | `#003865` | `#003865` : `--wcs-semantic-color-background-action-primary-default` et `--wcs-semantic-color-background-surface-brand` → `--wcs-primitive-color-bleu-700` | = npm | non trouvé (0 occ. thème et HTML ; couleur d'action du site `--links` / `--highlight` = `#0088CE`) | oui (npm, doc) ; non trouvé (Open Data) |
| Survol | `#002d51` | `#002d51` : `--wcs-semantic-color-background-action-primary-hover` → `bleu-800` | = npm | non trouvé | oui (npm, doc) ; non trouvé (Open Data) |
| Appui | `#001d33` | `#001d33` : `--wcs-semantic-color-background-action-primary-press` → `bleu-900` | = npm | non trouvé | oui (npm, doc) ; non trouvé (Open Data) |
| Texte primaire | `#333333` | `#333333` : `--wcs-semantic-color-text-primary` → `neutral-800` | = npm | **trouvé** : thème `:root { --text: #333333; --titles; --section-titles; --header-background; --footer-background }` (18 occ. thème, 30 dans le HTML) | oui (npm, doc, Open Data) |
| Texte secondaire | `#4d4f53` | `#4d4f53` : `--wcs-semantic-color-text-secondary` → `neutral-700` | = npm | **trouvé** (2 occ.) dans la CSS de page embarquée au HTML : `.usecase-description { color: #4D4F53 }` et un bloc voisin ; absent de la feuille de thème | oui (npm, doc) ; partiellement (Open Data, usage ponctuel) |
| Texte tertiaire | `#747678` | `#747678` : `--wcs-semantic-color-text-tertiary` → `neutral-600` | = npm | **trouvé** (2 occ.) dans la CSS de page embarquée : `background-color: #747678` (bouton, texte `#FFFFFF`), pas en couleur de texte | oui (npm, doc) ; partiellement (Open Data, autre usage) |
| Fond `#ffffff` | `#ffffff` | `#ffffff` : `--wcs-semantic-color-background-surface-primary` → `neutral-0` | = npm | trouvé : `--boxes-background`, `--section-titles-background` (16 occ. thème) | oui (npm, doc, Open Data) |
| Fond `#f4f5f6` | `#f4f5f6` | `#f4f5f6` : `--wcs-semantic-color-background-surface-secondary` → `neutral-100` | = npm | non trouvé (fond de page `--page-background: #F2F2F2`) | oui (npm, doc) ; non trouvé (Open Data) |
| Bordure `#d7d7d7` | `#d7d7d7` | `#d7d7d7` : `--wcs-semantic-color-border-secondary` → `neutral-300` | = npm | **trouvé** (3 occ. thème) : `.portal-header { border-bottom }`, `.ods-responsive-menu-collapsible__toggle { border-bottom-color }`, `.ods-responsive-menu-placeholder--active { border-bottom }` | oui (npm, doc, Open Data) |
| Bordure `#747678` | `#747678` | `#747678` : `--wcs-semantic-color-border-primary` → `neutral-600` | = npm | non trouvé en bordure (voir texte tertiaire) | oui (npm, doc) ; non trouvé (Open Data) |
| Critique | `#c80e0e` | `#c80e0e` : `--wcs-semantic-color-background-action-critical-default`, `--wcs-semantic-color-background-surface-critical-default`, `--wcs-semantic-color-text-critical`, `--wcs-semantic-color-foreground-critical`, `--wcs-semantic-color-border-critical` → `critical-500` | = npm | non trouvé | oui (npm, doc) ; non trouvé (Open Data) |
| Avertissement | `#daaa00` / texte `#4a412a` | `#daaa00` : `--wcs-semantic-color-background-action-warning-default`, `--wcs-semantic-color-background-surface-warning-default`, `--wcs-semantic-color-border-warning` → `ambre-500` ; `#4a412a` : `--wcs-semantic-color-foreground-warning` et `--wcs-semantic-color-background-action-warning-press` → `ambre-700` | = npm | non trouvés | oui (npm, doc) ; non trouvé (Open Data) |
| Succès | `#00b388` / `#008566` | `#00b388` : `--wcs-semantic-color-background-action-success-default`, `--wcs-semantic-color-foreground-success`, `--wcs-semantic-color-border-success` → `vert-500` ; `#008566` : `--wcs-semantic-color-background-action-success-hover`, `--wcs-semantic-color-background-surface-success-default` → `vert-600` | = npm | non trouvés | oui (npm, doc) ; non trouvé (Open Data) |
| Information | `#002d51` / `#006aaa` | `#002d51` : `--wcs-semantic-color-foreground-information`, `--wcs-semantic-color-border-information` → `bleu-800` ; `#006aaa` : `--wcs-semantic-color-background-action-information-default` → `bleu-600`. À noter : `--wcs-semantic-color-background-surface-information-default` vaut `#003865` (`bleu-700`) | = npm | non trouvés (le thème contient `#006aa3`, 1 occ., `.ods-catalog-card__keyword:hover { background-color }` : valeur différente de `#006aaa`) | oui (npm, doc) ; non trouvé (Open Data) |
| Police | « Avenir » + pile Avenir, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif | `dist/wcs/wcs.css` : `:root { --wcs-font-sans-serif: Avenir, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" }` et `body { font-weight: 300; font-family: var(--wcs-font-sans-serif) }`. Le thème `sncf-groupe.css` ne contient pas de famille, seulement des graisses commentées « Avenir Roman / Book / Heavy… ». Aucun fichier Avenir dans le paquet | = npm pour la pile ; fichiers Avenir servis par le site (6 `@font-face`, 100 à 900) | **Avenir trouvé** : `body { font-family: 'Avenir', Helvetica, Arial, sans-serif }` ; 3 `@font-face` « Avenir » (`AvenirLTStd-Book` normal, `AvenirLTStd-Roman` 500, `AvenirLTStd-Heavy` bold) hébergés sur le S3 Opendatasoft | oui pour la pile (npm, doc ; npm ajoute trois polices emoji en fin de pile) ; partiellement (Open Data : même famille, pile différente) |
| Rayon de base | 10px | `--wcs-semantic-border-radius-base: var(--wcs-primitive-size-100)` → `10px` (autres : `none` 0, `full` 99999px) | = npm | non trouvé : `7px` (14 occ. dans le HTML, 7 dans le thème), `4px` (1), `50%`, `borderRadius: "6px"` dans la configuration JSON de la page | oui (npm, doc) ; non (Open Data) |

### C. Conclusion

**Recoupé**
- Les 15 valeurs couleur clés distinctes (`#003865`, `#002d51`, `#001d33`, `#333333`, `#4d4f53`, `#747678`, `#ffffff`, `#f4f5f6`, `#d7d7d7`, `#c80e0e`, `#daaa00`, `#4a412a`, `#00b388`, `#008566`, `#006aaa`), le rayon de base 10px et la pile de polices commençant par « Avenir » : identiques dans le paquet npm `wcs-core` 7.8.1 (publié par « SNCF », 22/09/2026) et sur https://wcs.dev.sncf (fichiers servis identiques octet pour octet au paquet). Les rôles sémantiques correspondent à ceux du dépôt (primaire, survol, appui, textes, fonds, bordures, statuts).
- `#333333` (texte), `#ffffff` (fonds de blocs) et `#d7d7d7` (bordures d'en-tête) : présents aussi dans le thème de SNCF Open Data (ressources.data.sncf.com).
- Famille « Avenir » : chargée et appliquée au `body` sur SNCF Open Data, et servie en six graisses par wcs.dev.sncf.

**Non recoupé**
- Toutes les valeurs, hors de l'écosystème WCS lui-même : npm et wcs.dev.sncf sont deux canaux de diffusion du même code (fichiers identiques). Ils prouvent ce que WCS publie, pas ce que les sites SNCF servent.
- `#003865`, `#002d51`, `#001d33` (primaire, survol, appui) : absents de SNCF Open Data, dont la couleur d'action est `#0088CE` ; aucun autre site à la marque lu.
- `#f4f5f6`, statuts (`#c80e0e`, `#daaa00`, `#4a412a`, `#00b388`, `#008566`, `#002d51`, `#006aaa`) : absents de SNCF Open Data ; aucun autre site lu.
- `#4d4f53` et `#747678` : présents sur SNCF Open Data seulement en usage ponctuel (2 occurrences chacun dans la CSS d'une page), `#747678` en fond de bouton et non en texte ou bordure.
- Rayon 10px : SNCF Open Data utilise 7px.
- Pile de repli complète : SNCF Open Data déclare `'Avenir', Helvetica, Arial, sans-serif`, pas la pile WCS.
- Correspondance avec le dépôt cité : le paquet npm déclare comme source `gitlab.com/SNCF/wcs`, pas `github.com/SNCFdevelopers/wcs` ; le lien entre les deux dépôts n'a pas été vérifié ici.
- Sites non lus : sncf.com et ter.sncf.com (redirigent vers groupe-sncf.com et sncf-voyageurs.com, déjà bloqués), garesetconnexions.sncf et transilien.com (403 DataDome), recrutement.sncf.com et sncf-immobilier.fr (nom d'hôte non résolu), digital.sncf.com (connexion réinitialisée), fondation-sncf.org (délai dépassé).

**Ligne finale** : un seul site à la marque SNCF hors WCS a pu être lu, SNCF Open Data (ressources.data.sncf.com, portail hébergé par Opendatasoft, feuille de thème datée du 11/03/2024) ; aucun site principal du groupe (Groupe, Voyageurs, Réseau, Connect, Gares & Connexions, Transilien, TER) n'a pu être lu.

---

## Historique de WCS : y a-t-il un vert « groupe » ? (agent 2a, 12/12/2026, vers 15 h 45)

Question posée après qu'Alexis a vu du vert en couleur principale sur groupe-sncf.com dans son navigateur.

**Méthode.**
- Lecture par l'API publique de GitLab (gitlab.com/SNCF/wcs, le dépôt où WCS est développé ; GitHub n'en est qu'un miroir) et de GitHub. Lecture seule, aucune authentification.
- 72 branches listées. Les fichiers de tokens ont été lus sur les branches `develop` (GitLab, 12/11/2026), `v8` et `chore/sync-figma-tokens` (30/11/2026), et `feat/theme/sncf-groupe-burgundy` (12/11/2026). Ils ont été lus aussi sur `master` et `develop` côté GitHub.
- Historique de `design-tokens/tokens/` sur GitHub : 36 commits, du 23/10/2024 au 16/05/2025.

**Établi.**

| Fait | Source |
|---|---|
| Sur toutes les branches lues, la couleur de marque de « sncf-groupe » est `#003865` (bleu). Aucune version de ce thème n'a eu de vert. | fichiers `sncf-groupe-*.json` des 6 branches ; commit de création du thème « groupe » : 16/05/2025 |
| Le seul thème WCS à couleur principale verte est **« sncf-voyageurs »** : `#065654` (`vert.700`). | toutes branches |
| Les verts relevés chez RLE (`#005b35`, `#00894f`) n'apparaissent dans **aucun** fichier de tokens WCS, sur aucune branche. | recherche dans les fichiers téléchargés |
| Un **nouveau thème « sncf-groupe-burgundy »** est en cours : couleur de marque `#612132` (`corail.700`), commit « feat(theme): add sncf-groupe-burgundy theme » du 12/11/2026. La branche n'est pas fusionnée dans `develop`. | branche `feat/theme/sncf-groupe-burgundy` |
| Sur `chore/sync-figma-tokens` (30/11/2026) : texte principal `#121212` au lieu de `#333333`. Les polices sont nommées : `family-primary` Avenir, `family-secondary` Avenir Next Condensed, `family-alt` Arial. Mention d'un mode sombre dans les messages de commit. Non fusionné. | branche `chore/sync-figma-tokens` |
| Le paquet npm `wcs-core` 7.8.1 (22/09/2026) et le site wcs.dev.sncf servent exactement les valeurs lues dans le dépôt. | section « Double vérification » ci-dessus |

**Ce que cela ne dit pas.** WCS est le design system des produits numériques SNCF ; il ne dit pas ce que le site institutionnel groupe-sncf.com affiche. Le vert vu par Alexis n'est pas une valeur de WCS « groupe ». Ce peut être la couleur du site, d'une rubrique ou d'une autre identité : c'est **non établi** tant que la page n'a pas été lue.

---

## Synthèse des constantes (agent 2a, 12/12/2026, vers 15 h 50)

Sources : ce fichier, et `releve-sites-elargi.md` pour les filiales. **Tout ce qui suit est de l'observation** : rien n'entre dans le référentiel sans validation d'Alexis, une valeur à la fois.

**Sites lus : 8**
- RLE ;
- SNCF Open Data ;
- OUIGO, TGV Lyria (voyageurs) ;
- AREP ;
- Captrain, Forwardis, Naviland Cargo (fret, dans RLE).

**Sites refusés ou injoignables : 18**, dont **tous les sites principaux à la marque SNCF** : Groupe, Voyageurs, Connect, Réseau, Gares & Connexions, Transilien, TER (sncf.com y redirige), Hexafret. Aucune protection n'a été contournée.

WCS (dépôt, paquet npm 7.8.1, wcs.dev.sncf) est compté à part : il publie un système, il ne montre pas un site.

| Constante | Ce qui est observé | Sites lus qui le montrent (sur 8) |
|---|---|---|
| Police Avenir | RLE (titres, textes), Open Data (`'Avenir', Helvetica, Arial`) | **2** ; les 6 autres ont chacun la leur : Inter, Lato, Open Sans, Roboto, Montserrat… |
| Couleur principale | **change selon l'entité**. Fret (RLE et ses sociétés) : **vert** dans les 4 sites lus, `#00894f` (RLE, Naviland), `#005b35` (RLE), `#007C42` (Captrain), `#007a47` (Forwardis). Voyageurs : rouge ou rose, différent sur chaque site (`#b50254` OUIGO, `#eb0a28` Lyria). AREP : `#D71B1B`. Open Data : bleu `#0088CE`. | vert : 4 sur 4 sites fret ; aucune valeur commune à tous |
| Bleu WCS groupe `#003865` | absent partout | **0** |
| Statuts WCS (`#c80e0e`, `#daaa00`, `#00b388`) | absents partout. RLE utilise les statuts par défaut de Bootstrap. | **0** |
| Texte `#333333` | Open Data, comme couleur de texte ; usage marginal chez AREP et Lyria | 1 net, 2 marginaux |
| Texte `#4d4f53` | Naviland (`--text-color` sur `body`) | 1 |
| Bleu marine de texte | Captrain `#00215F`, Forwardis `#00205B` | 2 (fret) |
| Rayon 10 px | dominant sur RLE (`.625rem`) ; marginal chez Captrain et Forwardis ; Open Data 7 px | 1 net |
| Logo | logo SNCF Voyageurs en pied de page chez OUIGO et Lyria ; RLE et ses sociétés ont leurs propres logos | 2 |

**Ce qui est établi.**
1. Il n'existe **pas de constante visuelle commune** aux sites SNCF lus, hormis l'usage ponctuel d'Avenir et de gris neutres. Chaque entité a sa couleur principale. C'est ce que dit la page « Identités de marque » du groupe : une identité par société.
2. **Le fret (RLE et ses sociétés) est vert** sur les 4 sites lus. Les nuances diffèrent d'un site à l'autre ; aucune n'est dans WCS.
3. **WCS « groupe » (bleu) n'est servi sur aucun site lu.** Il est publié et maintenu par SNCF pour ses produits numériques, mais il n'est confirmé en usage sur aucun site : le seul site à la marque SNCF hors WCS qui a pu être lu, SNCF Open Data, ne le sert pas (`#0088CE`, rayon de 7 px).
4. Le vert vu par Alexis sur groupe-sncf.com : **non établi**. La page n'a pas pu être lue, et ce vert n'est pas dans WCS.

**Niveau de preuve, pour une page d'outil interne de fret.**
- **WCS**, en particulier sa structure (gris, statuts, typographie, rayons, composants) : source **officielle**, publiée et versionnée par SNCF pour ses produits numériques, y compris les outils internes. Preuve forte de ce que SNCF prescrit ; preuve nulle de ce que ses sites affichent.
- **Couleur principale verte du fret** : **observation seule**, sur 4 sites de sociétés de RLE, sans valeur commune et sans design system. Elle n'entre qu'avec la validation d'Alexis, valeur par valeur.
- **Le vert du site du groupe** : à établir. La seule voie qui reste est la copie de la page enregistrée par Alexis.

---

## Relevé complet de rle-group.com/fr (agent 2a, 12/12/2026, après D-048 de 15 h 42 ; non retenu à 15 h 52, D-053)

Demande d'Alexis, transmise par le Pilote : « pour la DA de la sncf y'a ce site qui correspond totalement à ce qu'on cherche je pense : https://rle-group.com/fr ».

**Source.** Une seule feuille CSS agrégée (207 Ko, thème Drupal « prothis » sur une base Bootstrap 5), la page d'accueil et le sprite des logos (`/sites/all/assets/prothis/images/css_sprites.6544b5be.png`). Les pages intérieures n'ont pas été relues : elles chargent la même feuille agrégée. Le décompte porte sur les déclarations CSS, pas sur les styles calculés. **Niveau 3 : observation.**

### Couleurs et rôle réel

| Valeur | Rôle sur le site (sélecteurs) | Déclarations |
|---|---|---|
| `#00894f` vert | fond de `.btn-primary` (texte blanc) ; fonds pleins `.home-text-background`, `.bloc-quotes__wrapper`, `.home-join-us__text` ; une carte sur deux (`.home-cards__card:nth-child(odd)`) ; champs de formulaire : bordure 1 px, **focus 2 px** ; flèches de pagination, fil d'Ariane | 30 |
| `#005b35` vert foncé | **survol et appui** de `.btn-primary` et `.btn-secondary` ; fond de `.footer` (texte blanc) ; couleur des titres `.banner__title`, `.actus__title`, `.presse__title`, `.press__item-title` ; menu actif de l'en-tête | 44 |
| `#09492e` vert très foncé | chiffres clés (`.home-key-figures__number`, `__text`) | 5 |
| `#e0f1ed` vert très clair | fond de `.banner` (en-tête de page), `.home-cards`, `.bloc-cards` | 3 |
| `#ccf7d0` vert clair | en-têtes `.actus__header`, `.presse__header`, score éco-index | 5 |
| `#97d0c3` vert d'eau | `.bloc-key-figures`, `.bloc-picto`, `.bloc-color-text--light_green` | 4 |
| `#f4f7f3` | fond `.alternative-header`, page d'erreur | 3 |
| `#04f891` vert vif | survol des pastilles fléchées des cartes | 2 |
| `#00a0e6` bleu | une carte sur deux (`:nth-child(2n)`), `.bloc-color-text--blue` ; bleu du logo | 4 |
| `#000000` noir | texte et bordure de `.btn-secondary`, liens du texte (`.wysiwyg a`), liens de l'en-tête | 43 |
| `#ffffff` | fonds, texte du pied de page et du bouton principal | 97 |
| `#212529`, `#dc3545`, `#ffc107`, `#198754`, `#0dcaf0`, `#0d6efd` | **valeurs d'usine de Bootstrap 5** (`--bs-body-color`, `--bs-danger`, `--bs-warning`, `--bs-success`, `--bs-info`, `--bs-primary`), non personnalisées | — |
| `red` | astérisques et erreurs du formulaire | 4 |

### Typographie

- **Avenir**, servie par le site en trois graisses : 400 (Roman), 800 (Heavy), 900 (Black), en `woff2` (`/sites/all/assets/prothis/fonts/`).
- Elle est appliquée à `a, h1…h6, li, p`, **sans police de repli**. Le `body` reste sur la pile système de Bootstrap.
- Titres : graisse 500 déclarée (non servie, donc synthétisée par le navigateur) ; 800 sur `.banner__title` et les boutons.
- Tailles des titres sur grand écran, puis sous 1 200 px : h1 60 / 45 px, h2 35 / 40 px, h3 28 / 32 px, h4 22 / 30 px, h5 18 / 28 px. Corps : 16 px, interlignage 1,5 (Bootstrap).

### Rayons

`.625rem` (10 px) sur 15 déclarations : boutons, menus déroulants. `1.25rem` (20 px) sur 12 : images, blocs, citations. `.75rem` (12 px) : vidéos. `0` sur les boutons natifs. **Le rayon des boutons, 10 px, est celui de WCS.**

### Boutons

| Bouton | Repos | Survol / appui |
|---|---|---|
| `.btn-primary` | fond `#00894f`, texte blanc, 18 px, graisse 800, marges 15 px 60 px 15 px 30 px, rayon 10 px, flèche d'icône à droite | fond `#005b35`, la flèche tourne de -90° |
| `.btn-secondary` | transparent, bordure 1 px `#000`, texte `#000` | fond `#005b35`, bordure `#005b35`, texte blanc |
| `.btn-ternary`, `.btn-footer` (sur fond foncé) | bordure 1 px blanche, texte blanc | fond blanc, texte `#005b35` |

Pas de style de focus propre aux boutons (Bootstrap par défaut). Focus des champs : bordure 2 px `#00894f`.

### Logos

- **En-tête** : logo Rail Logistics Europe en couleurs (vert et bleu), `.bg-logo_header`.
- **Pied de page**, sur `#005b35` : logo RLE en blanc (`.bg-logo_rle`) **et** logo SNCF Groupe en blanc (`.bg-logo_sncf_groupe`), qui renvoie vers https://www.groupe-sncf.com/.
- Le site affiche donc **les deux** logos.

### Ce que RLE ne fournit pas, ou seulement par défaut

- **Statuts** (danger, avertissement, succès, info) : valeurs d'usine de Bootstrap.
- **Gris de texte** : `#212529` de Bootstrap, plus `#000` dans les règles du site.
- Pas d'échelle d'espacements propre, pas de composants d'outil (tableau, alerte, badge), pas de taille de bouton compacte.
