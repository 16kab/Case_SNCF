# Relevé élargi : sites des filiales et marques SNCF

**Niveau 3 : observation. Aucune valeur n'entre dans le référentiel sans validation d'Alexis, une par une.**

- Date et heure des requêtes : 2026-12-12, 15:34 (heure locale du poste).
- Méthode : une requête `curl` simple par page d'accueil (User-Agent par défaut de curl, redirections suivies). Arrêt au premier refus, sans nouvelle tentative. Ensuite, pour les sites qui ont répondu, téléchargement des feuilles CSS du même domaine et de quelques fichiers de logo. Les feuilles de bibliothèques sur CDN tiers (swiper, font-awesome, flag-icons) n'ont pas été téléchargées.
- Les comptages portent sur les feuilles du thème du site et sur les `<style>` intégrés à la page. Les fichiers de cadriciel (bootstrap.min.css, extensions WordPress) sont écartés quand le site les charge à part. Chez OUIGO et TGV Lyria, Bootstrap est compilé dans la feuille du thème : ses valeurs par défaut (#212529, #0d6efd, #198754…) y sont donc comptées et signalées comme telles.
- Données brutes et scripts : `C:/Users/LAURENT/AppData/Local/Temp/claude/s/541011961710/scratchpad/releve3/` et `.../releve3-scripts/`.
- Rien ne vient de la mémoire : un site non lu est noté « non lu ».

## 1. Accès

| Site | URL | Code HTTP / raison | Lu |
|---|---|---|---|
| Transilien | https://www.transilien.com/ | 403, page de challenge DataDome (captcha-delivery.com) | non |
| OUIGO | https://www.ouigo.com/ | 200 | oui |
| SNCF Immobilier | https://www.sncf-immobilier.fr/ | aucune réponse : le nom www.sncf-immobilier.fr ne se résout pas en DNS | non |
| AREP | https://www.arep.fr/ | 200 | oui |
| Captrain France | https://www.captrain.fr/ | 200 | oui |
| VIIA | https://www.viia.com/ | 403 Forbidden (Apache) | non |
| Naviland Cargo | https://www.naviland-cargo.com/ | 200 (application Angular, page HTML vide) | oui (CSS seulement) |
| Forwardis | https://www.forwardis.com/ | 200 | oui |
| Technis | https://www.technis.fr/ | aucune réponse : pas de résolution DNS. Aucune autre adresse de Technis trouvée dans les pages lues | non |
| SNCF Groupe (sncf.com/fr/groupe) | — | ignoré : sncf.com est couvert par l'autre agent | non |
| Lab SNCF | https://www.lab.sncf.com/ | aucune réponse : pas de résolution DNS | non |
| SNCF Réseau (EN) | https://www.sncf-reseau.com/en | 403, « Attention Required! \| Cloudflare » | non |
| TGV Lyria | https://www.tgv-lyria.com/ | 200, après redirection vers /fr/fr | oui |
| Intercités | https://www.intercites.sncf.com/ | aucune réponse HTTP (code 000 au bout de 30 s). Le nom se résout (répartiteur AWS eu-west-3) | non |
| SNCF Connect & Tech | https://www.sncf-connect-tech.fr/ | 403, « Attention Required! \| Cloudflare » | non |
| TER Hauts-de-France | https://www.ter.sncf.com/hauts-de-france | 403, challenge Cloudflare (« Just a moment... ») | non |
| Gares & Connexions (EN) | — | non demandé (consigne « non ») | non |
| La Collection SNCF | https://www.lacollection.sncf.com/ | aucune réponse : pas de résolution DNS | non |
| SNCF Fret | https://www.sncf-fret.com | aucune réponse : pas de résolution DNS | non |

Liens vers d'autres sites trouvés dans les pages lues :

- Forwardis renvoie vers https://rle-group.com/fr (« Rail Logistics Europe (RLE) ») dans son menu. Ce site est déjà lu, il n'a pas été refait.
- OUIGO renvoie vers ses propres sous-domaines (ventes.ouigo.com, ouigoswap.ouigo.com, recrutement.ouigo.com). Ils n'ont pas été tentés : c'est la même marque.
- Aucune autre adresse officielle SNCF n'apparaît dans les pages lues. Aucun site supplémentaire n'a donc été tenté.

## 2. Relevé par site lu

### OUIGO (www.ouigo.com)

| Élément | Observé | Où |
|---|---|---|
| Couleur principale | `#b50254` (rose foncé) : `--bs-primary`, `--bs-link-color`, boutons, pagination active (83 occurrences). Aussi `#d50057` en `--ouigo-rose-500` (63) | feuille du thème, `:root` |
| Couleur secondaire | `#1c719a` (bleu) : `--bs-secondary`, `--bs-ouigo-blue`, survol des liens (177). Aussi `#238dc1` en `--ouigo-blue-fonce-500` (52) | `:root` |
| Texte | `--bs-body-color: #212529` (valeur par défaut de Bootstrap). `--ouigo-slate: #475569` (57) | `body` |
| Fond | `--bs-body-bg: #fff`. Fond doux `#e9f4f9` (`--ouigo-blue-fonce-50`) | `body`, `:root` |
| Police | Inter (de Thin à Black, 9 graisses en @font-face) en texte courant. GothamRounded (Light, Book, Medium, Bold) en @font-face, avec Bold utilisé 11 fois | @font-face du thème |
| Rayon | dominants : 50 % (30), `var(--bs-border-radius)` = 0.375rem (25), 0 (22), 8px (11), 50px (9). Aucun 10px | feuille du thème |
| Logo | en-tête : `/themes/custom/ouigo/logo.svg` (alt « OUIGO »), remplissage `#E60075` et `#fff`. Pied de page : `sncf-voyageurs.svg` (alt « SNCF Voyageurs ») : c'est une image PNG blanche intégrée au SVG | `ouigo-header__logo`, `ouigo-footer__sncf-logo` |

Top 10 des couleurs opaques : #ffffff 201, #1c719a 177, #b50254 83, #000000 69, #212529 68, #d50057 63, #475569 57, #f8f9fa 57, #dee2e6 57, #e9f4f9 55.

### AREP (www.arep.fr)

| Élément | Observé | Où |
|---|---|---|
| Couleur principale | `#D71B1B` (rouge), dans les 4 tracés du logo SVG intégré. Dans le CSS, l'accent rouge est `#ce5347` (4) | `nav__logo` (SVG intégré à la page), `.hover-fill` |
| Texte | `#212121` (71) | `body{color}`, `a{color}` |
| Fond | `#fff` | `body{background}` |
| Police | Lato (8 @font-face) | `body{font-family: Lato, sans-serif}` |
| Rayon | 1rem (5), 50 % (3), 5px, 8px, 6.4rem. Aucun 10px | feuille du thème |
| Logo | SVG intégré dans `a.nav__logo`, lettres « ARE… » en `#D71B1B` | en-tête |

Top 10 : #212121 71, #ffffff 65, #000000 26, #00bbff 16 (contour de focus du carrousel), #9b9797 7, #ce5347 4, #b4b4b4 4, #f7dddc 4, #1b515d 4, #fde8e7 4.

### Captrain France (www.captrain.fr)

| Élément | Observé | Où |
|---|---|---|
| Couleur principale | `--c-primary: #007C42` (vert), appelée 119 fois via `var()`. Dérivées : `--c-primary-dark #004832`, `--c-primary-dark-mid #013626` (94 appels), `--c-primary-darker #003A28`, `--c-primary-light #92D8CA` | `:root` de style.css / new.css |
| Couleur secondaire | `--c-secondary: #BDCD00` (vert-jaune, 22 appels), `--c-blue: #008FED` (94 appels) | `:root` |
| Texte | `body{color: var(--dark-blue)}` avec `--dark-blue: #00215F` (96 appels) | `body` |
| Fond | `body{background:#fff}`. Fond gris `#f6f6f6` (`.gray-background`) | `body` |
| Police | `--body-font: "Open Sans"` et `--header-font: "Roboto Condensed"` (32 appels). Aucun @font-face dans les feuilles lues | `:root`, `body` |
| Rayon | 20px (19), 30px (14), 0 (12). 10px : 3 fois | feuilles du thème |
| Logo | `images/darklogonew.png` (alt « Site Logo ») : mot « CAPTRAIN » en vert, points en bleu. Couleurs vues à l'œil sur le PNG, non mesurées | `#site-logo` |

Top 10 des hex écrits en dur : #ffffff 266, #000000 56, #f6f6f6 11, #101010 9, #bdcd00 4, #4a4a4a 4, #272727 3, #004832 3, #003a28 3, #eeeeee 3. Les couleurs de marque passent surtout par `var()` : voir les comptes d'appels ci-dessus.

### Naviland Cargo (www.naviland-cargo.com)

| Élément | Observé | Où |
|---|---|---|
| Couleur principale | `--color-primary: #00894f` (vert). La même valeur sert de couleur « primaire » au thème Angular Material (202 occurrences dans styles.css). Dérivées : `--color-primary-100 #b3dcca`, `-200 #80c4a7`, `-900 #005926` | `:root`, variables `--mat-*` |
| Couleur d'accent | `--color-accent: #00a0e6` (bleu, 11 appels) | `:root` |
| Texte | `--text-color: #4d4f53`, appliquée à `body{color}` | `body` |
| Fond | `--color-neutral-bg: #fdfdfd` sur `body`. `--color-bg: #FFFFFF` | `body`, `:root` |
| Police | Roboto (12 @font-face). Aussi Source Sans Pro, Bebas Neue, Oswald en @font-face | `body{font-family: Roboto, Helvetica…}` |
| Rayon | 4px (4), 5px (3), 15px (1). Aucun 10px | styles.css |
| Logo | non relevé : la page HTML ne contient que `<app-root>`, le logo est chargé par JavaScript (main.js lu, aucune référence de logo directe) | — |

Les valeurs par défaut d'Angular Material (#3f51b5, #ff4081, #f44336) sont aussi présentes, en grand nombre (130, 108 et 131).

### Forwardis (www.forwardis.com)

| Élément | Observé | Où |
|---|---|---|
| Couleur principale | `#007a47` (vert) : fond des liens-boutons, bordures (88). Le logo couleur utilise `#007a47` et `#008ce6` | style.css / custom.css, logo SVG |
| Couleur forte secondaire | `#00205b` (bleu marine, 110), aussi `#e60050` (rose, 42), `#008ce6` (bleu, 38), `#154734` (vert foncé, 21) | idem |
| Texte | `body{color:#00205B}` | style.css |
| Fond | `#fff`. Fonds doux `#f9f9f9` (18) | sections |
| Police | `body`: "Open Sans" (20 @font-face). Titres h1 à h6 : "SUSE" en capitales (2 @font-face) | style.css |
| Rayon | 0 (9), 10px!important (2), 50 % (2). Peu d'arrondis | feuilles du thème |
| Logo | `wp-content/uploads/2025/03/logo-Forwardi-couleur.svg` (alt « Forwardis »), remplissages `#007a47` et `#008ce6` (2). Version blanche `logo-Forwardis-blanc.svg` en pied de page | `custom-logo` |

Top 10 : #ffffff 153, #00205b 110, #007a47 88, #e60050 42, #008ce6 38, #154734 21, #f9f9f9 18, #f2eded 8, #924c74 8, #f5f5f5 4.

### TGV Lyria (www.tgv-lyria.com)

| Élément | Observé | Où |
|---|---|---|
| Couleur principale | `#eb0a28` (rouge) : `a{color}`, fond du bloc logo `.header__logo{background-color:#eb0a28}` (59). Variante en contraste renforcé : `#a0071c` (35, `--duet-color-primary`) | feuille du thème |
| Texte | `body{color:#262626}` (151). Aussi `#4b4b4b` (58). Bootstrap `#212529` présent | feuille du thème |
| Fond | `#fff`. Gris `#f4f4f4` (27) | `body`, en-tête |
| Police | `var(--font-standard, Montserrat, Arial, sans-serif)` (51). Montserrat en 18 @font-face | `body` |
| Rayon | 0 (50), .25rem (23), 50 % (8). Aucun 10px | feuille du thème |
| Logo | SVG intégré dans `a.header__logo`, sans remplissage propre (`fill: currentColor` donc blanc, `color:#fff`) sur un pavé `#eb0a28`. Pied de page : « Lyria SAS est une filiale de » `logo-sncf-couleurs.svg` (alt « SNCF Voyageurs »), remplissage `#9B2743` (10 tracés), et du logo CFF en blanc | en-tête, `footer__branding-corporate` |

Top 10 : #ffffff 275, #262626 151, #000000 149, #eb0a28 59, #4b4b4b 58, #57a5d9 41, #212529 41, #0d6efd 35 (Bootstrap), #a0071c 35, #6c757d 33 (Bootstrap).

## 3. Valeurs WCS « groupe » et verts cibles (hex exacts, opaques, dans les feuilles analysées)

| Valeur | OUIGO | AREP | Captrain | Naviland | Forwardis | TGV Lyria |
|---|---|---|---|---|---|---|
| #003865 | 0 | 0 | 0 | 0 | 0 | 0 |
| #333333 | 0 | 1 (`.bulbTheme--dark`) | 0 | 0 | 0 | 4 (widgets jQuery UI) |
| #4d4f53 | 0 | 0 | 0 | 2 (`--text-color`) | 0 | 0 |
| #f4f5f6 | 0 | 0 | 0 | 0 | 0 | 0 |
| #c80e0e | 0 | 0 | 0 | 0 | 0 | 0 |
| #daaa00 | 0 | 0 | 0 | 0 | 0 | 0 |
| #00b388 | 0 | 0 | 0 | 0 | 0 | 0 |
| Avenir | 0 | 0 | 0 | 0 | 0 | 0 |
| rayon 10px | 0 | 0 | 3 | 0 | 2 (avec !important) | 0 |
| #065654 | 0 | 0 | 0 | 0 | 0 | 0 |
| #005b35 | 0 | 0 | 0 | 0 | 0 | 0 |
| #00894f | 0 | 0 | 0 | 202 (`--color-primary`, thème Material) | 0 | 0 |
| Vert dominant | #198754 (succès Bootstrap) | aucun | #007C42 (`--c-primary`) | #00894f | #007a47 | #198754 (succès Bootstrap) |

## 4. Synthèse

Sites lus : 6 (OUIGO, AREP, Captrain, Naviland Cargo, Forwardis, TGV Lyria). Naviland n'est lu qu'en CSS.

| Constante | Valeur | Nombre de sites lus qui la montrent | Lesquels |
|---|---|---|---|
| Fond blanc | #ffffff | 6 | tous (Naviland : #fdfdfd sur `body`, #FFFFFF en `--color-bg`) |
| Couleur principale verte (marques fret) | #007C42 / #007a47 / #00894f (trois verts proches, pas une valeur unique) | 3 | Captrain, Forwardis, Naviland |
| Texte bleu marine | #00215F / #00205B (deux valeurs proches) | 2 | Captrain, Forwardis |
| Couleur principale rouge ou rose | #b50254 / #D71B1B / #eb0a28 (valeurs toutes différentes) | 3 | OUIGO, AREP, TGV Lyria |
| Texte gris-noir (pas #333333) | #212529, #212121, #262626, #4d4f53 (valeurs toutes différentes) | 4 | OUIGO (#212529), AREP (#212121), TGV Lyria (#262626), Naviland (#4d4f53) |
| #4d4f53 (texte secondaire WCS) | utilisé en texte principal | 1 | Naviland |
| #00894f | couleur primaire | 1 | Naviland |
| #003865, #f4f5f6, #c80e0e, #daaa00, #00b388, #065654, #005b35 | — | 0 | aucun |
| #333333 | usage marginal (widget, thème sombre) | 2 | AREP (1), TGV Lyria (4) |
| Police Avenir | — | 0 | aucun |
| Police Open Sans | texte courant | 2 | Captrain, Forwardis |
| Autres polices | Inter + GothamRounded, Lato, Roboto, Montserrat, Roboto Condensed, SUSE | 1 chacune | OUIGO, AREP, Naviland, TGV Lyria, Captrain (titres), Forwardis (titres) |
| Rayon 10px | marginal | 2 | Captrain (3), Forwardis (2, !important). Rayon dominant différent sur chaque site : 50 %/0.375rem, 1rem, 20px, 4px, 0, 0 |
| Logo SNCF Voyageurs en pied de page | image « SNCF Voyageurs » | 2 | OUIGO (PNG blanc intégré dans un SVG), TGV Lyria (`logo-sncf-couleurs.svg`, #9B2743) |
| Lien vers Rail Logistics Europe | rle-group.com | 1 | Forwardis |
