# Rapport — Agent 6, Intégrateur des rendus

Opus 5.5 · 12/12/2026
- Point d'arrêt 1 : plan du site, manques du design system, gabarits, problèmes classés.
- Point d'arrêt 2 : page 2 de l'audit (arbitrages), logo corrigé, gabarit de la page Process.
- Point d'arrêt 3 : tête de l'audit lisible d'un coup d'œil.
- Point d'arrêt 4 : page de lecture des fichiers `.md`.
- Point d'arrêt 5 : page d'entrée ; tête de l'audit reprise selon les décisions de 16 h.
- Points d'arrêt 6 et 7 : passe de cohérence ; Process repris.
- Point d'arrêt 8 : l'audit en langage clair ; PDF à 4 pages, puis raccourci (R-20, D-078).
- Point d'arrêt 9 : mise à jour finale après la validation de la page (D-079) ; Process recompté.

## 1. Résultat

**Résultat final (12/12 ; fin de l'exercice à 17 h 55, 3 h 21 depuis 14 h 34)**

En ligne sur casesncf.vercel.app (`/rendus/`), déployé par le Pilote depuis le poste (D-081). Quatre pages, aux couleurs d'Artefact 3000 :
- `index.html` : accueil, trois rendus ;
- `audit.html` : le verdict d'Alexis, les douze problèmes en langage clair, puis ce qui a été supprimé, ajouté ou conservé, et pourquoi. **2 pages A4 à l'impression**, mesurées (page 1 : 18 px de marge ; page 2 : 36 px) ;
- `process.html` : méthode en schéma ; frise de 21 étapes jusqu'à 17 h 55 ; 12 changements de direction ; trois consignes ; tous les fichiers. Chiffres recomptés dans la mémoire : 85 décisions dont 9 du Pilote, 40 prompts ;
- `lire.html` : page de lecture des `.md`, avec sommaire et registre en fiches.

Commun aux quatre pages : la pilule « Page refondue » ouvre la page dans un nouvel onglet ; le pied de page touche le bas de la fenêtre.

**Non vérifié à la fin** :
- rendu sur Safari et Firefox ; seul Chromium a servi ;
- lecture avec un vrai lecteur d'écran ; impression sur une vraie imprimante (le compte des pages vient de l'export PDF de Chromium) ;
- le saut vers une ancre passée dans l'adresse de la page de lecture (`lire.html?f=…#…`) ;
- le site en ligne lui-même : mes contrôles ont été faits sur le serveur local, qui sert les mêmes fichiers ;
- avec 18 px de marge, la page 1 de l'audit déborde dès qu'on y ajoute une ligne.

**Point d'arrêt 9 : mise à jour finale après la validation de la page (D-079, 17 h 17)**

- Audit :
  - capture « après » : celle de la page finale (17 h 11, plus récente que `refonte/`, modifié à 17 h 10) ;
  - « Version en cours, pas encore validée » retirée ; texte alternatif complété (les autres trains et leur bouton pour appeler) ;
  - constats raccourcis de l'Auditeur montés ; bilan raccourci (D-078).
  - **PDF : 2 pages A4**, mesuré. Page 1 : 1 032 px sur 1 032, sans marge. Page 2 : 996 px, 36 px de marge. La moindre ligne ajoutée en page 1 la fait déborder.
- Process, recompté sur la mémoire à 17 h 35 :
  - 79 décisions, dont 9 du Pilote sur délégation ; 35 prompts ;
  - 13 changements de direction : les 13 en cartes, cinq ajoutées avec les mots d'Alexis ;
  - frise portée à seize étapes, jusqu'à 17 h 17 ;
  - liens vers les deux rapports du Contrôleur ; groupe « Contrôle » de trois fichiers ;
  - ligne « captures des échanges à venir » retirée : `memoire/captures/` n'existe pas.
- Vérifié : liens des quatre pages ; pas de débordement à 1440 ni à 390 px (accueil, audit, Process).

**Point d'arrêt 8 : l'audit en langage clair** (12/12, 17 h 10 – 17 h 30 ; demande d'Alexis : « faut parler dans un langage qui peut etre comprehensible »)

- `rendus/audit.html`, en tête : le verdict d'Alexis, mot pour mot et à son nom, avant le chapeau (qui reste).
- Page 1 : les douze constats et les six premières pistes de l'Auditeur (message de 17 h 15), collés tels quels. Cartes 7 à 12 : constat seul, sans piste (Alexis, via le Pilote). Titres, gravités, rangs et verbatims inchangés.
- Page 2 : le bilan est **réécrit par moi** en langage clair. Ce n'est plus le texte de l'agent 4 (le commentaire HTML le dit). Chaque ligne « Ajouté » a été vérifiée dans `refonte/` avant d'être écrite.
- **Le PDF fait 4 pages A4 au lieu de 2** : page 1 trop longue de 247 px (24 %), page 2 de 85 px (8 %, pied compris). Aucun texte coupé, comme demandé : voir R-20.

**Point d'arrêt 7 : Process repris pour être lu d'un coup** (D-065 ; demande d'Alexis transmise à 16 h 27, consignée au journal à 16 h 33)

- `rendus/process.html` + `process.css`, version 3, de haut en bas :
  1. quatre chiffres recomptés à 16 h 35 : 7 sessions ; 65 décisions, dont 7 du Pilote par délégation ; 27 prompts ; 8 changements de direction ;
  2. **la méthode en schéma** : Alexis (aplat noir) → Pilote → six agents, avec modèle, dossier, fiche et rapport ; ce qui descend et ce qui remonte entre les niveaux ; quatre règles condensées de `CLAUDE.md` ;
  3. **la séance, heure par heure** : neuf étapes datées par `memoire/journal.md`, chacune avec sa décision ;
  4. **huit changements de direction** en cartes : titre, heure, décision, mots d'Alexis ;
  5. **trois consignes citées en entier** (prompts 15, 17, 26) avec leur « Ce que ça a changé » ;
  6. **les fichiers** : six principaux décrits en une ligne, les autres repliés par groupe (`details` natif, d'après le guide « search-hidden-content » de Modern Web Guidance). Aucun fichier retiré.
- `rendus/lire.js` + `lire.css` :
  - **sommaire** en tête des fichiers qui ont au moins trois intertitres du même niveau ; ancres sur chaque intertitre ;
  - **tableaux de cinq colonnes ou plus en fiches**, une par ligne (le registre des décisions n'a plus de défilement horizontal).

**Avant / après** (12/12, 16 h 20, sur les captures remises par le Pilote à 16 h 14)

- En tête de `rendus/audit.html`, sous les quatre chiffres, à l'écran seulement : « Le premier écran sur tablette, avant et après ». Tablette 11″ paysage, device de référence (D-049) :
  - avant : `audit/captures/tablette-11p-paysage-1194x834-a-5s.png` (prototype, 5 s après l'ouverture, capture de l'Auditeur) ;
  - après : `design/captures/refonte-1148-tablette-11p-paysage-1194x834-premier-ecran.png`, marquée « version en cours, pas encore validée ».
- Images liées sur place, sans copie : un nouveau jet de captures de l'agent 4 met le bloc à jour. Leurs textes alternatifs décrivent les captures actuelles et seront à relire si elles changent.
- Liens vers les autres formats (écran 24″, tablette portrait) et vers la page refondue.
- Styles de l'ancienne légende a–d retirés de `audit.css`.

**Point d'arrêt 6 : page Process, version finale** (12/12, 16 h 15)

- `rendus/process.html` + `process.css`, en quatre blocs :
  1. **quatre chiffres** comptés dans `memoire/` : 7 sessions, 62 décisions, 24 prompts, 8 changements de direction ;
  2. **ce qui n'a pas marché** : les huit titres de `memoire/ce-qui-na-pas-marche.md` (version de 16 h 08), tels quels, avec leurs heures, et « ce qui reste non vérifié » ;
  3. **qui a fait quoi** : une ligne par agent, avec son rôle (tableau « Qui écrit où » de `CLAUDE.md`), son modèle et son effort (`memoire/ETAT.md`), sa fiche et son rapport ;
  4. **tous les fichiers**, en six groupes sur deux colonnes. Ajoutés depuis le gabarit : brief, synthèse du brief, provenance des skills, relevés et comparaison de la marque SNCF, construction du site d'Artefact, spécimens, annexes de l'audit, conception, mesures de contraste, extensions, captures de vérification du Pilote.
- La rangée de chiffres passe dans `rendus.css`, commune à l'audit et au Process.
- Les chiffres sont écrits en dur : à recompter juste avant la mise en ligne.
- Corrigé à la demande du Pilote (16 h 17) : « 62 décisions, toutes tranchées par Alexis » était faux. La dernière colonne de `memoire/decisions.md` donne 6 décisions prises par le Pilote par délégation (D-026, D-030, D-033, D-037, D-050, D-059). Texte devenu : « décisions consignées, dont 6 prises par le Pilote sur délégation d'Alexis ». « Chacun tranché par Alexis » reste vrai pour les huit changements de direction : chaque entrée renvoie à une décision d'Alexis (D-035, D-038, D-044, D-045, D-053, D-054/D-055, D-057, D-058).

**Point d'arrêt 5 : page d'entrée, tête de l'audit reprise** (12/12, 16 h)

- `rendus/index.html` + `index.css` : titre « Refonte du Tableau de marche », chapeau, trois lignes dans l'ordre de R-0 : 01 Page refondue (`../refonte/`), 02 Audit & recos, 03 Configuration IA et process. Au survol ou au focus d'une ligne, sa pilule s'inverse et passe en Salted.
- `rendus/audit.html`, tête de page, quatre changements demandés par Alexis :
  1. plaintes dans l'ordre des problèmes 1, 2, 3, 4 (V3, V1, V4, V2) ;
  2. repères de la capture numérotés comme les problèmes (2, 3, 4) ; la légende a–d est retirée, remplacée par une description lue par les lecteurs d'écran ;
  3. plus d'espace sous la légende des gravités (`--espace-7` à l'écran, `--espace-3` à l'impression) ;
  4. « Fermée au clavier et aux lecteurs d'écran » passe en 9 (majeur), « Anglais et français mêlés » en 10 (mineur) : bande, fiches `#p9`/`#p10` et renvois de la page 2 (« Émojis… » → P8, P10 ; « Tri par urgence… » → P5, P9).
- **Pas de repère 1** : le problème 1 (tablette) ne se voit pas sur la capture 24″. Les anciens repères b (premier train, 1 394 px) et c (incident critique, 1 458 px) sont retirés : ils illustraient tous deux le problème 2, que le pli et le chiffre « 1 394 px » montrent déjà.
- `audit/audit.md` : l'Auditeur a inversé 9 et 10 de son côté (R-16, 16 h 02). La numérotation est la même partout.

**Point d'arrêt 4 : page de lecture des fichiers .md** (D-054)

- `rendus/lire.html` + `lire.js` + `lire.css`. Adresse : `lire.html?f=memoire/decisions.md`, chemin depuis la racine du site. La page lit le fichier là où il est et le met en forme dans le navigateur : pas de copie, pas d'étape de fabrication.
- **Mise en forme écrite à la main, sans bibliothèque**, environ 200 lignes : titres, paragraphes, listes imbriquées, tableaux, blocs de code, citations, filets, gras, italique, code, liens. Raisons :
  - aucune dépendance ni licence à porter ;
  - on maîtrise ce qui est inséré ;
  - les fichiers du projet n'utilisent que ces formes.
- Le titre de niveau 1 du fichier devient le titre de la page ; le chemin reste visible au-dessus (« Process / memoire/decisions.md »), avec le bouton **« Voir le fichier brut »**.
- **Sécurité** :
  - seul un fichier `.md` de la même origine s'ouvre ; une adresse extérieure, un `//`, un `javascript:` ou un `.html` sont refusés avec un message ;
  - le contenu est inséré par `textContent` et `createElement`, jamais par `innerHTML` : aucun HTML ni script d'un fichier ne s'exécute ;
  - les liens d'un fichier ne sont actifs que s'ils sont relatifs ou en http(s) ; un lien vers un autre `.md` passe par la page de lecture.
- **Tableaux** : seul le tableau défile, la page jamais (zone défilante atteignable au clavier, avec un nom pour les lecteurs d'écran, d'après le guide « responsive-table » de Modern Web Guidance). Un tableau peut sortir de la colonne de lecture jusqu'à la largeur du bloc.
- **Code** : en police de marque. Le référentiel n'a pas de police à chasse fixe, donc celle du navigateur n'est pas reprise.
- Les liens vers des `.md` de `process.html` (29 à ce point d'arrêt, 49 dans la version 3) et de `audit.html` (1) passent par la page de lecture (`rendus/outils/liens-lecture.mjs`). `tokens.css` reste en lien brut.
- **En local**, la page ne fonctionne qu'à travers le serveur : `node rendus/outils/serveur.mjs`, puis http://127.0.0.1:8086/rendus/. En ouvrant le fichier directement, elle l'explique au lieu de rester vide.

**Point d'arrêt 3 : un audit lisible d'un coup d'œil** (demande d'Alexis, 12/12)

- En tête de `rendus/audit.html`, à l'écran, quatre éléments tirés de `audit/audit.md` et `audit/mesures.json` :
  1. **Quatre plaintes, quatre problèmes** : chaque verbatim, le problème qui y répond (lien vers sa fiche) et sa gravité.
  2. **Capture annotée** : `audit/captures/ecran-24p-1920x1080-page-entiere.png`, avec le pli du premier écran à 1 080 px (dessous, voile dérivé du fond) et quatre repères placés d'après les mesures : « Tout roule ! » ; premier train à 1 394 px ; incident critique à 1 458 px ; train bloqué à 1 819 px. (Repris à 16 h : voir point d'arrêt 5.)
  3. **Quatre chiffres** : 1 394 px (P2) ; 0 colonne client sur 11 (P3) ; 1,7 s d'animation (P7) ; 42 éléments d'apparence cliquable qui ne font rien (P1).
  4. **Bande des douze problèmes** par rang, avec le traitement de gravité de R-2, et le total : 3 bloquants · 6 majeurs · 2 mineurs · 1 constat.
- Aucune couleur ajoutée, aucun graphique : les seules images sont la capture de l'Auditeur et les étiquettes du site.
- **À l'impression** : les éléments 1 à 3 disparaissent, la bande de gravité reste (une ligne). L'export reste à 2 pages.
- **Avant / après** : emplacement prévu sous les chiffres, en attente des captures de la page refondue.
- R-10 appliqué : une ligne « ce que le prototype fait correctement » en bas de la page 2.

**Point d'arrêt 2**

- `rendus/audit.html`, page 2 : le bilan de `design/conception.md`, version 3 (D-049), § 1, § 4 et § 5.
  - Device de référence.
  - Supprimé, ajouté, conservé : dans les mots de l'agent 4, sans les marques [v2] [v3]. *[Plus vrai depuis le point d'arrêt 8 : bilan réécrit par moi en langage clair.]*
  - Données modifiées, condensées (voir R-13).
  - T-8a : affiché « à trancher », puis remplacé par la décision d'Alexis (option B).
  - Chaque raison renvoie au problème de la page 1 (`#p1` à `#p12`). Les verbatims de la page 1 portent leur repère, V1 à V4.
- **Export PDF : 2 pages A4, corps à 9 pt** (`--taille-legende`, 12 px), sur les deux pages.
- Logo : le tracé de `logo.svg` est inséré dans chaque page par un script (`rendus/outils/inserer-logo.mjs`, recopie exacte). Il s'affiche en ligne comme en ouverture locale.
- `rendus/process.html` + `process.css` : gabarit provisoire. Six groupes de liens vers les fichiers bruts, « ce qui n'a pas marché » en premier ; Contrôleur et captures marqués « à venir ».
- `rendus/outils/verifier-liens.mjs` : vérifie que chaque lien relatif mène à un fichier existant.

**Point d'arrêt 1**

- `rendus/rendus.css` : gabarits communs (en-tête, pied de page, colonne de lecture, bouton pilule, étiquettes de gravité, impression A4). Rôles de `brand/artefact3000/tokens.css` uniquement, plus quelques extensions `--rendu-` **proposées, non validées** à ce point d'arrêt (validées depuis, D-055).
- `rendus/audit.html` + `rendus/audit.css` : page Audit & recos. Page 1 montée : les douze problèmes classés, condensés de `audit/audit.md`. Page 2 (arbitrages) : emplacement vide, en attente.
- `rendus/outils/` : `verifier.mjs` (export PDF A4 et comptage des pages), `capture-mobile.mjs` (capture à 390 px par émulation), `serveur.mjs` (serveur local, même origine qu'en ligne).
- `rendus/verification/` : PDF et captures ci-dessous.
- Pas encore faits, comme convenu : page d'entrée, page Process, partie « arbitrages ».

## 2. Preuves

**Point d'arrêt 8**

- Lignes « Ajouté » vérifiées dans `refonte/app.js`, `styles.css` et `design/extensions.css` : écart avec hier et signes ; bloc « Trains arrêtés » ; « Prévenir le client » puis confirmation ; « Délai dépassé depuis … » en rouge sous un bouton bleu ; contact d'un train en retard ou annulé ; incidents triés par gravité, en toutes lettres, avec « touche LO-… » ; grandes cibles et texte plus grand sur tablette (`pointer: coarse`) ; parcours au clavier ; « Aucun train arrêté » calculé ; réponse d'une entrée de menu sans page ; mention « exercice fictif ». Je n'ai pas écrit « lecteurs d'écran » : non essayé.
- `rendus/verification/rendus-audit.pdf` : **4 pages**. `rendus/outils/mesure-impression.mjs` (nouveau) mesure chaque section en impression émulée, sur la hauteur utile d'une page A4 (1 032 px) : page 1 = 1 279 px, page 2 = 1 083 px + pied de 34 px. Capture : `rendus/verification/audit-impression-emulee.png`.
- Resserrage à l'impression, sans toucher aux textes : verdict en une ligne de corps avec son auteur à la suite, étiquettes à la hauteur d'une ligne, cartes moins espacées, légende des gravités sur une ligne. Gain : 110 px sur la page 1, avant l'ajout des constats 7 à 12.
- `rendus/verification/audit-1440-plein.png` : page entière à 1440 px, pas de débordement. Liens des quatre pages : tous résolus.
- Texte alternatif de l'image « après » relu sur la capture refaite par l'agent 4 (lignes plus hautes, bouton sur le train annulé) : toujours exact.

**Point d'arrêt 7**

- `rendus/verification/rendus-process-1440.png`, `rendus-process-390.png` : pas de débordement. Défauts vus sur la première capture et corrigés : heures de la frise sur deux lignes, règles en 3 + 1, modèles cassés dans les boîtes.
- `lire-decisions-1440.png`, `lire-decisions-390.png` : registre en fiches, pas de débordement. `lire-prompts-1440.png` : sommaire des 27 prompts sur deux colonnes.
- Liens des quatre pages : tous résolus. Carte 8 alignée sur 16 h 05, comme la frise et `memoire/ce-qui-na-pas-marche.md`.
- Non vérifié : le saut vers une ancre passée dans l'adresse (`lire.html?f=…#…`), écrit mais pas essayé.

**Avant / après**

- `rendus/verification/rendus-audit-1440.png` (page entière) : les deux captures sont chargées, côte à côte. `rendus-audit-telephone.png` : l'une sous l'autre, pas de débordement à 390 px.
- PDF toujours à 2 pages : le bloc n'apparaît qu'à l'écran. Liens des quatre pages : tous résolus.

**Point d'arrêt 6**

- `rendus/verification/rendus-process-1440.png` et `rendus-process-390.png` : document de la largeur de la fenêtre aux deux formats, pas de débordement.
- `rendus/verification/lire-ce-qui-na-pas-marche-1440.png` : le fichier réécrit s'affiche ; les sous-listes de l'entrée 3 sont rendues sur deux niveaux.
- `verifier-liens.mjs` : tous les liens des quatre pages résolus. L'audit reste à 2 pages A4 après le déplacement des chiffres dans `rendus.css`.
- Non vérifié : que `.claude/skills-provenance.md` est bien servi en ligne. `.vercelignore` n'exclut que `.claude/skills/`, mais un dossier dont le nom commence par un point peut être filtré au déploiement.

**Point d'arrêt 5**

- `rendus/verification/rendus-entree-1440.png` et `rendus-entree-390.png` : page d'entrée ; à 390 px, document de 390 px, pas de débordement.
- `rendus/verification/rendus-audit-premier-ecran.png` (1440 px) : plaintes 1 à 4, repères 2, 3, 4, bande avec 9 majeur et 10 mineur, espace sous la légende.
- `rendus/verification/rendus-audit-telephone.png` (390 px, émulation) : pas de débordement.
- `rendus/verification/rendus-audit.pdf` : toujours 2 pages A4.
- `verifier-liens.mjs` : tous les liens et ancres résolus, y compris le logo (`./`), maintenant que la page d'entrée existe.

**Point d'arrêt 4**

- `rendus/verification/lire-ce-qui-na-pas-marche-1440.png`, `-390.png`, `lire-decisions-1440.png`, `-1440-haut.png`, `-390.png` : rendu par le serveur local. Largeur du document égale à celle de la fenêtre aux deux formats : le tableau de `decisions.md` défile seul.
- `lire-refus-externe.png` (`?f=https://exemple.org/x.md`) et `lire-refus-html.png` (`?f=rendus/audit.html`) : refus affiché, rien n'est chargé.
- Liens : tous résolus, sauf `./` (la page d'entrée, étape suivante).
- Audit : toujours 2 pages A4 à l'impression.
- Non vérifié : un fichier `.md` contenant du HTML malveillant n'a pas été essayé en vrai ; la protection repose sur `textContent`, qui n'interprète rien.

**Point d'arrêt 2**

- `rendus/verification/rendus-audit.pdf` : 2 pages. Le premier essai avec la page 2 remplie en faisait **3**, avec les tableaux en deux colonnes étroites. À l'impression, chaque ligne devient « élément — raison », sur deux colonnes de texte : 2 pages. La page 2 est pleine, il reste environ 2 cm en bas. **Le corps à 10,5 pt (R-6) ne tient pas.**
- `rendus/verification/rendus-audit-local-file.png` : page ouverte en `file://`, le logo est présent.
- `rendus/verification/rendus-process-ordinateur.png`, `rendus-process-telephone.png` : à 390 px, pas de débordement horizontal.
- Liens (`verifier-liens.mjs`) : tous les liens vers les fichiers bruts et toutes les ancres P1 à P12 mènent à un fichier ou à un élément existant. Seul le lien du logo, `./`, est cassé : `rendus/index.html` n'existe pas encore (page d'entrée, en dernier).

**Point d'arrêt 1**

- **Impression** : `rendus/verification/rendus-audit.pdf`, exporté par le Chromium du poste (Playwright 1248, en ligne de commande). **2 pages A4** : les douze problèmes tiennent sur la page 1, avec de la marge en bas ; la page 2 est réservée aux arbitrages.
- **Ordinateur** : `rendus/verification/rendus-audit-ordinateur.png` (1440 px).
- **Téléphone** : `rendus/verification/rendus-audit-telephone.png` (390 px, émulation). Largeur du document = largeur de la fenêtre = 390 px : pas de débordement horizontal.
- **Polices** : PP Neue Montreal chargée depuis `../brand/artefact3000/polices/` par `tokens.css` (visible dans le PDF) ; Salted seulement au survol des boutons et sur la rubrique active (« Audit » dans l'en-tête), comme sur le site (`construction-du-site.md` § 4). Aucun fichier de police copié ni encodé.
- **Valeurs en dur** : recherche dans `rendus/*.css` (couleurs `#…`, `px`, `mm`, `font-family` hors variable). Restent : `1px` et `181px` dans les extensions `--rendu-` proposées ; `1px` du texte masqué pour les lecteurs d'écran (technique, pas une valeur de marque) ; les points de rupture 639/1024 px (relevés sur le site, une variable ne peut pas servir dans une media query) ; les marges `12mm 14mm` de `@page` (une règle `@page` ne lit pas les variables de `:root`).
- **Animations** : seulement les survols (bouton pilule : couleurs en `--duree-bouton`, `--courbe-standard`), déclarés dans `@media (prefers-reduced-motion: no-preference)`. Ni rideau, ni transition entre pages, ni défilement amorti (décision d'Alexis). Guide Modern Web Guidance « motion » suivi pour la réduction des animations.
- **Non vérifié** : lecture d'écran réelle ; rendu sur Safari et Firefox ; impression sur une vraie imprimante.

## 3. À trancher

**R-20.** **Tranché : (A)**, par le Pilote sur délégation, à relire par Alexis. Fait : constats raccourcis reçus de l'Auditeur à 17 h 14, PDF à 2 pages depuis 17 h 20 (voir § 4).

*Texte soumis :* **L'audit fait 4 pages A4 ; le brief dit « 2 pages max ».** Page 1 : 247 px de trop, environ 14 lignes de 9 pt. Page 2 : 85 px, environ 10 lignes réparties sur deux colonnes. Le resserrage de la mise en page est déjà fait ; la taille du texte est au plancher (9 pt).
- (A) **Raccourcir les textes.** Page 1 : l'Auditeur raccourcit ses constats d'une ligne chacun environ. Page 2 : je fusionne des lignes du bilan (camembert et graphique ; « Prévenir le client » et contact d'un train en retard ou annulé ; délai dépassé avec le bloc « Trains arrêtés »), et je raccourcis les plus longues.
- (B) Garder les textes et passer à 3 ou 4 pages : contraire au brief.
- (C) Garder les textes à l'écran et, à l'impression seulement, retirer les verbatims des cartes 1 à 4 et les pistes. Gain non mesuré ; à l'œil, la page 1 tiendrait de justesse et la page 2 resterait trop longue. Le PDF dirait moins que la page web.

Recommandation : (A). Le brief fixe la limite, et chaque phrase raccourcie l'est aussi à l'écran.


**R-18. Salted sur le bouton de la page courante.** **Tranché : (A)** (D-062). Dans l'en-tête, le bouton de la page où l'on est (« Audit » sur l'audit, « Process » sur le Process) est en Salted, sans survol. C'est voulu : `construction-du-site.md` § 4.5 relève la « rubrique active du menu » en Salted sur le site d'Artefact, et `design-system.md` liste « l'état actif » parmi les quatre usages de Salted. Ce n'est pas un survol resté dans la capture, qui est prise sans pointeur. La page d'entrée n'a pas de bouton courant, d'où la différence. Le Pilote fait remarquer que D-046 ne parle que du survol.
- (A) Garder : c'est l'usage du site, et la page courante se lit sans dépendre de la couleur.
- (B) Retirer : la page courante n'est plus marquée que pour les lecteurs d'écran (`aria-current`).

Recommandation : (A).

**R-17. Repère du problème 1.** **Tranché : (A)** (D-062). Il n'apparaît pas sur la capture 24″.
- (A) Rien de plus : le problème 1 reste en tête de la liste des plaintes.
- (B) Ajouter la capture tablette de l'Auditeur, petite, avec le repère 1.

Recommandation : (A) pour l'instant ; la place sous les chiffres est réservée à l'avant/après.

**R-15. Ce qu'on montre en premier** (choix de fond, deux options). **Tranché : (A).**
- (A) **Les quatre plaintes d'abord**, la capture annotée à côté sur grand écran et dessous sur téléphone. **Montée.** Le lecteur part des utilisateurs : chaque plainte mène à son problème.
- (B) **La capture annotée d'abord**, les plaintes ensuite. Le lecteur voit le prototype et le pli du premier écran avant de lire quoi que ce soit.

Recommandation : (A). Le jury connaît les verbatims, puisqu'il les a écrits : les voir reliés aux problèmes dit en une ligne ce que l'audit a vu. La capture reste visible dès le premier écran sur ordinateur. Passer à (B) prend deux minutes.

**Textes à relire par Alexis, une seule liste dans l'ordre des pages (état de 17 h 40)**

Écrits ou reformulés par moi, sauf mention. Les textes de l'Auditeur (constats et pistes) et les mots d'Alexis sont collés tels quels : ils ne sont pas dans cette liste.

1. **Accueil des rendus** (`index.html`) : titre, mention, textes des trois liens.
2. **Audit, page 1** (`audit.html`) :
   - titre, chapeau ;
   - « Quatre plaintes, quatre problèmes » : titres raccourcis ; légende de la capture 24″ ;
   - textes des quatre chiffres ;
   - avant / après : titre, légendes (« validée par Alexis »), textes alternatifs des deux captures, ligne « Autres formats » ;
   - total de la bande de gravité, légende des gravités ;
   - titres raccourcis des douze problèmes.
3. **Audit, page 2**, bilan réécrit en langage clair puis raccourci (D-076, D-078) :
   - phrase sur l'appareil de référence ;
   - « Supprimé » : douze lignes ;
   - « Ajouté » : dix lignes, d'après la liste du Pilote, dont deux fusionnées ;
   - « Conservé » : cinq lignes ;
   - « Données modifiées » : huit lignes ;
   - ligne de décision « Client prévenu » (T-8a) ; ligne « Ce que le prototype fait correctement ».
4. **Process** (`process.html`) :
   - chapeau ; textes des quatre chiffres (79, 35 recomptés à 17 h 35 ; 11 changements de direction depuis vers 17 h 45) ;
   - consigne 15 : titre « sur quatre points », introduction « Dans les mots d'Alexis », « Ce que ça a changé » raccourci ;
   - introductions des blocs ; boîtes et liaisons du schéma ; quatre règles condensées de `CLAUDE.md` ;
   - seize libellés de la frise ;
   - titres des onze changements de direction, repris du fichier ; lignes « Décision » des cartes 1 et 6 ;
   - note « Reste non vérifié » ;
   - descriptions des six fichiers principaux, noms des groupes repliés.
5. **Page de lecture** (`lire.html`) : libellé « Dans ce fichier » du sommaire ; intitulés des fiches du registre.

**R-0. Plan du site et découpage du contenu.**

| Page | Contenu | Source |
|---|---|---|
| `rendus/index.html` (la racine du site y redirige) | Titre, mention, trois liens : page refondue (`../refonte/`), Audit & recos, Process | — |
| `rendus/audit.html`, page 1 | Douze problèmes classés : 1 à 6 développés (verbatim, constat, piste), 7 à 12 sur une ligne *[7 à 12 : constat seul depuis 17 h 25]* | `audit/audit.md` (validé) |
| `rendus/audit.html`, page 2 | Arbitrages : supprimé, ajouté, conservé, pourquoi ; modifications de données signalées | `design/conception.md` § 4 et § 5 |
| `rendus/process.html` | *[Remplacé par la page de lecture (D-054), puis par le Process repris (D-065).]* Liens directs vers les fichiers bruts : `CLAUDE.md`, `agents/`, `memoire/` (décisions, journal, prompts, ce qui n'a pas marché, temps), le `RAPPORT.md` de chaque agent, les référentiels de `brand/`, les captures. En tête : ce qui n'a pas marché | fichiers bruts, liens relatifs |

Recommandation : ce plan.

**R-1. Forme des problèmes classés** (le site n'a aucun tableau).
- (a) Liste numérotée, numéro en marge, une entrée par problème. **Montée.**
- (b) Tableau rang / problème / gravité / verbatim / piste.

Recommandation : (a). Un tableau à cinq colonnes ne tient pas sur téléphone, et la liste reprend la logique des fiches de campagne du site (titre, récit court, étiquettes).

**R-2. Niveaux de gravité** (site monochrome, rouge écarté).
- (a) Le mot dans une étiquette du site, avec un traitement par niveau : bloquant en noir plein, majeur en contour noir, mineur et constat en contour gris et texte gris. **Monté.**
- (b) Le mot seul, sans traitement.

Recommandation : (a). Pas de couleur ajoutée ; le mot porte toujours le sens.

**R-3. Colonne de lecture.**
- (a) Bloc de `--largeur-bloc` (1 042 px), numéro en marge, texte limité à `--largeur-lecture` (781 px). **Monté.**
- (b) Une seule colonne de 781 px, numéro au-dessus du titre.

Recommandation : (a).

**R-4. Espace entre sections.** Le site sépare ses sections de 100 à 213 px ; aucun rôle ne le couvre. Proposition : `--rendu-espace-section` = 2 × `--espace-8` (100 px), le bas de la fourchette, pour un document court.

**R-5. Traits.** Contour de 1 px (relevé sur le bouton pilule) ; focus en contour de 2 px décalé de 2 px (le site déclare un focus noir, sans épaisseur relevée).

**R-6. Impression.**
- Fond blanc papier, sans le blanc cassé.
- En-tête réduit au logo et à la mention ; navigation masquée ; pied de page en texte noir.
- Page 1 : les problèmes. Page 2 : les arbitrages.
- Marges de 12 et 14 mm.
- Corps du texte : `--taille-legende` (12 px, environ 9 pt).

Question ouverte : 9 pt est petit. Passer à `--taille-texte-petit` (14 px, environ 10,5 pt) risque de faire déborder la page 1. Je propose de garder 9 pt et de refaire le test une fois la page 2 remplie.

**R-7. Verbatims.**
- (a) En italique gris, en tête du problème qu'ils fondent. **Monté.**
- (b) Le style de citation du site (30 / 50), conçu pour une phrase isolée : trop grand pour deux pages.

Recommandation : (a).

**R-8. Signature.**
- (a) « Alexis, UX/AI Designer — Artefact 3000 » en Neue Montreal, dans le pied de page. **Montée.**
- (b) En Salted, comme la signature du studio sur son site.

Recommandation : (a). Salted signe l'agence (« Prompted by reality ») ; la reprendre pour Alexis brouillerait qui parle.

**R-9. Textes condensés, à relire par Alexis** :
- le titre « Audit du prototype Tableau de marche » ;
- le chapeau ;
- les titres raccourcis des douze problèmes ;
- les constats et pistes des problèmes 1 à 6.

Tout vient de `audit/audit.md`, rien n'est ajouté. Exemples : « Sur tablette, l'essentiel sort de l'écran », « Rien n'est trié : le grave et l'anodin pèsent pareil ».

**R-10. « Ce que le prototype fait correctement »** (dans l'audit, absent des deux pages).
- (a) Une ligne en bas de la page 2, s'il reste la place.
- (b) Ne pas la reprendre.

Recommandation : (a), pour montrer que l'audit n'est pas à charge.

**R-11. Départ de la page 2.** L'agent 4 m'indique que le bilan « supprimé, ajouté, conservé, pourquoi » est validé (D-049, `design/conception.md` § 4), avec un point ouvert (T-8a). Je demande le feu vert pour monter la page 2 maintenant. T-8a apparaîtra « à trancher » tant qu'il n'est pas tranché. *Feu vert du Pilote reçu le 12/12.*

**R-12. Forme du bilan.**
- À l'écran : quatre tableaux à deux colonnes (élément, raison), en filets gris, deux par rangée sur grand écran.
- À l'impression : des lignes « élément — raison », sur deux colonnes de texte. C'est la seule forme essayée qui tient en deux pages.
- Autre option : supprimer le tableau « Conservé », qui n'est pas demandé par le brief (« supprimé, ajouté, et pourquoi »), et revenir à un vrai tableau à l'impression.

Recommandation : la forme montée, qui garde tout le bilan validé.

**R-13. Données modifiées, condensées par moi.** Les onze lignes de `conception.md` § 5 tiennent en huit :
- n° 2 et 4 réunies (heure d'arrivée, trains sur la journée) ;
- n° 8 et 9 réunies (train annulé, statut calculé) ;
- n° 7 et 11 réunies (suppressions).

La nature de chaque modification est gardée. À relire par Alexis, ou par l'agent 4 pour l'exactitude.

**R-14. Les fichiers `.md` en ligne (pour le Pilote, au déploiement).** *[Sans objet depuis D-054 : les `.md` s'ouvrent dans la page de lecture ; le lien « Voir le fichier brut » reste concerné.]* La page Process renvoie à des fichiers Markdown bruts. Selon le type que Vercel leur donne, un navigateur peut les afficher ou les télécharger. Je ne l'ai pas vérifié : mon serveur local les sert en texte brut. À contrôler après le premier déploiement ; si besoin, un en-tête `Content-Type: text/plain; charset=utf-8` dans `vercel.json`.

**R-10, précision.** S'il est retenu, « ce que le prototype fait correctement » tient en une ligne au bas de la page 2, pas davantage.

## 4. Décisions d'Alexis

Reçues par le Pilote avant ce point d'arrêt :

- 12/12 : posture des rendus. « go pour b mais le poste c'est UX/AI Designer » : signature « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne visible « Case de recrutement, document non officiel ».
- 12/12 : animations limitées aux survols ; réglage « réduire les animations » respecté partout.
- 12/12 : PP Neue Montreal et Salted servies depuis `brand/artefact3000/polices/`, sans copie ni encodage (D-035).

- 12/12, via le Pilote : T-8a, option B. Le client est considéré comme prévenu après confirmation, et le décompte continue d'ici là. En page 2, la mention « à trancher » est remplacée par une ligne de décision. La raison reprise est celle de `conception.md` § 3. Export retesté : 2 pages.
- 12/12, via le Pilote : marque de la page refondue, WCS déclinaison « SNCF Groupe » (bleu), validée. Une comparaison avec le site de Rail Logistics Europe a été faite puis écartée. À citer en ces termes si la page Process en parle (détail : `brand/sncf/RAPPORT.md`). Rien d'ajouté pour l'instant.

- 12/12, via le Pilote (D-055) : « je te suis sur tous les R, fait que ca soit quand meme visuel, compréhensible et digest pour quelquun qui vient a peine d'ouvrir l'audit ». Points tranchés par Alexis selon mes recommandations : R-0 à R-10, R-12 et R-13 (pour R-9 et R-13, le principe ; Alexis relira les textes sur la page). Pas tranchés par lui à ce moment : R-11 (feu vert déjà donné par le Pilote) et R-14 (question de déploiement, traitée par le Pilote dans `vercel.json`). *[Corrigé après la passe de cohérence : j'avais écrit « R-0 à R-14 validés ».]*
- 12/12, via le Pilote (D-054) : les fichiers `.md` s'ouvrent dans une page de lecture aux gabarits du site, avec un lien « Voir le fichier brut ».

- 12/12, via le Pilote : R-15, « Très bien (a) ». Les plaintes restent en tête.
- 12/12, 16 h, via le Pilote : plaintes dans l'ordre 1 2 3 4 ; repères numérotés au lieu de a b c d, légende retirée ; plus d'espace sous la légende des gravités ; le 10 passe en 9 avec les autres majeurs, « de même dans les docs ». Appliqué (voir point d'arrêt 5).
- 12/12, 16 h 06, via le Pilote : R-16, option (A). L'Auditeur a inversé 9 et 10 dans `audit/audit.md` et `audit/RAPPORT.md` à 16 h 02. Vérifié : titres 9 « Clavier et lecteurs d'écran » et 10 « Langues et formats mélangés » ; liens relancés, tous résolus. R-17 soumis à Alexis.
- 12/12, 16 h 41, via le Pilote : « r19 : remplace » et « filtre on sen passe ». Cartes 1 et 8 du Process : les citations (propos rapportés par 2b ; validation globale des zones grises) sont remplacées par la ligne « Ce qu'Alexis a décidé » de `memoire/ce-qui-na-pas-marche.md`. Pas de filtre sur le registre des décisions.
- 12/12, via le Pilote : « R17 : A / R18 : A ». R-17 : rien de plus, la capture garde les repères 2, 3 et 4. R-18 : Salted reste sur le bouton de la page courante ; D-046 est complété par D-062. Rien à changer dans les pages.

- 12/12, vers 17 h 35, le Pilote par délégation (R-20, option A) : on raccourcit pour tenir en 2 pages. Page 2, appliqué :
  - Ajouté : « Délai dépassé » fusionné avec « Prévenir le client » ; « tout en français » avec « identité SNCF » ; lignes « entrée de menu sans page » et « exercice fictif » retirées (elles ne répondent à aucune plainte) ;
  - Conservé : « Statuts en toutes lettres » et « Automobiles et Chimie » retirés ; « Locomotive, wagons… » fusionné avec « Les dix trains d'origine » ; liste des six entrées du menu retirée ;
  - Données modifiées : toutes gardées, trois raccourcies.
  
  Mesure : page 2 = 996 px + pied 34 px, pour 1 032 px utiles. Elle tient, avec 2 px de marge. PDF à 3 pages : la page 1 déborde encore, en attente des constats raccourcis de l'Auditeur.

## 5. Ce qui n'a pas marché

- **Mauvaise hypothèse sur la mise en ligne.** J'avais supposé un projet Vercel distinct pour `rendus/` (l'état du projet de 13 h 32 en prévoyait deux). J'en ai tiré un faux problème : les fichiers bruts et les polices ne seraient pas servis. Le Pilote a corrigé : un seul projet, déployé depuis la racine (D-026).
- **Première capture téléphone fausse.** Avec `--window-size=390`, Chromium sans interface garde une fenêtre d'environ 500 px : la page semblait coupée à droite. J'ai refait la capture par émulation (`capture-mobile.mjs`), qui mesure aussi la largeur du document : pas de débordement.
- **Deux défauts vus sur la capture téléphone et corrigés** : le logo collé au bord haut (l'en-tête n'avait pas de marge verticale) ; la légende des gravités, qui séparait une étiquette de son explication.
- **Modern Web Guidance** n'a pas de guide pour les feuilles d'impression : la règle `@page` est écrite sans guide. Le guide sur le soulignement des liens est bloqué (fonction expérimentale) : je ne l'ai pas utilisé, le soulignement est standard.
- **Logo absent dans la capture du Pilote.** Le logo était un masque CSS pointant vers `logo.svg`. Un masque est chargé en mode CORS : il s'affiche en ligne, mais pas quand la page est ouverte directement depuis le disque (`file://`). Je n'avais vérifié que par mon serveur local. Corrigé : le tracé est inséré dans la page. Pour éviter une recopie à la main de 4 000 caractères (ma première tentative en altérait quelques nombres), un script le recopie depuis `logo.svg`.
- **Capture téléphone écrasée.** `verifier.mjs` réécrivait la capture téléphone par l'ancienne méthode (fenêtre d'environ 500 px), après `capture-mobile.mjs` : une capture fausse a failli passer pour bonne. Le format téléphone est retiré de `verifier.mjs`.
- **Troisième page pour une ligne.** Après l'ajout de la ligne R-10, la seconde ligne du pied de page passait en page 3. À l'impression, signature et mention tiennent maintenant sur une ligne.
- **Page 2 sur trois pages** au premier export. Corrigé en passant le bilan en lignes « élément — raison » à l'impression (R-12).
- **Captures téléphone vides.** `capture-mobile.mjs` échouait par moments : fichier de port de Chromium verrouillé (EBUSY), puis navigation interrompue (`net::ERR_ABORTED`) qui laissait une page blanche de 980 px, capturée comme si c'était la page. Corrigé : nouvelles tentatives, et le script affiche l'adresse réellement chargée.
- **Exposant « 9e »** détaché du chiffre dans la légende de la capture. Remplacé par du texte, puis la légende a été retirée (décision de 16 h).
- **Process sur une colonne à 1440 px.** Deux colonnes de largeur courte (514 px) plus l'écart ne tiennent pas dans le bloc (1 042 px) : l'index des fichiers tombait sur une seule colonne, très longue. Vu sur la capture ; passé à deux colonnes fixes dès 870 px.
- **Titres repris d'un fichier qui a changé.** J'ai monté la liste des échecs sur l'ancienne version de `ce-qui-na-pas-marche.md` (15 entrées) ; le Pilote l'avait réécrite à 16 h 08 à la demande d'Alexis. Refait avec les huit nouveaux titres. Les chiffres et les titres sont recopiés, pas lus en direct : ils sont à recompter avant la mise en ligne.
- **Un chiffre affirmé sans vérifier.** J'ai écrit « 62 décisions, toutes tranchées par Alexis » en lisant le chapeau du registre tel qu'il était alors (« Rien n'y entre sans l'accord d'Alexis » ; il a été corrigé depuis), sans lire la colonne « Tranché par ». Six sont du Pilote, par délégation. Relevé par le Pilote, corrigé.
- **L'audit ne tient plus sur deux pages.** Les textes en langage clair sont plus longs, et les cartes 7 à 12 ont reçu un constat : 4 pages A4. Le resserrage de la mise en page n'a gagné que 110 px. Rien n'est coupé ; la question est posée au Pilote (R-20).
- **Un « 2 pages » faux, vu avant de l'annoncer.** Pendant le resserrage, l'export a donné 2 pages alors que la page 1 dépassait encore : la légende des gravités sortait du cadre à droite, et Chromium réduit alors toute la page pour la faire entrer. Vu sur la capture, la légende a été corrigée ; le vrai décompte est revenu à 3. Mon script de mesure oubliait aussi l'en-tête et le pied ; il les compte maintenant.
- **Captures écrasées par des pages d'erreur.** Pendant la passe finale, j'ai relancé les captures alors que j'avais arrêté le serveur local : les fichiers `final-*.png` ont été remplacés par des pages « connexion refusée ». Le script le signalait (« page non chargée »). Serveur relancé, captures refaites et regardées.
- **Une correction annoncée faite, qui ne l'était pas.** Mon script de remplacement a reçu une liste d'un seul élément, que PowerShell a aplatie : la carte « bandeau bleu » n'a pas été modifiée, alors que le script affichait « ok ». Vu à la relecture du message d'erreur, refait à la main et vérifié dans le fichier.
- **Contrôle non fait** : rendu sur Safari et Firefox.

## 6. Prompts clés

- Alexis, via le Pilote, 12/12 : « go pour b mais le poste c'est UX/AI Designer ».
- Alexis, via le Pilote, 12/12 : « je te suis sur tous les R, fait que ca soit quand meme visuel, compréhensible et digest pour quelquun qui vient a peine d'ouvrir l'audit ».
- Alexis, via le Pilote, 12/12 : « ah, les docs de l'audit, quand je clique sur memoire/ce-qui-na-pas-marche.md, je veux une vraie interface, pas juste une ouverture d'un .md tout moche ».
- Alexis, via le Pilote, 12/12, 16 h 27 : « en parralèle, retravaille tout l'onglet process pour qu'il soit plus digeste à lire, et meme les .md à l'intérieur des fois disent des choses qui se contredisent dans un autre .md. Donc fait une passe sur l'ensemble ».
- Alexis, via le Pilote, 12/12, 16 h : « tries les plaintes par ordre (1 2 3 4 ) » ; « sur la capture, mets plutot 1 2 3 4 plutot que abcd et retire les notation abcd e ndessous. » ; « ajoute aussi plus d'espaces en dessous de gravité bloquant mmajeur mineur. Et classe la 10 en 9 pour la regrouper avec les autres majeur. Fais de meme dans les docs du coup ».

- Alexis, via le Pilote, 12/12, vers 17 h : « dans l'audit, y'a des lignes un peu inutiles et je pense qu'il en manque, ca par exemple inutile : Date et heure réelles, mises à jour chaque minute, ca veut pas dire grand chose ca : tout message d'état est calculé à partir des données. faut parler dans un langage qui peut etre comprehensible ».
- Alexis, via le Pilote, 12/12 : « cartes 7 à 12 : constat seul ».

**Échanges qui ont changé le travail**

- Pilote → agent 6, 12/12, Alexis sur la durée : « non pas la peine de rouvrir le chrono pour ça, y'a rien de plus qui a été rajouté dans l'exercice du case, c'est justre pour le rendu, an,nule ca ». Les titres gardent 3 h 21, la frise finit à 17 h 55. Process : 85 décisions, 40 prompts (recomptés). Icône d'onglet : toujours en attente, aucune balise ajoutée.

- Pilote → agent 6, 12/12, après 17 h 55, Alexis : « pour le favicon du casesncf, utilise le favicon de artefact stp, et indique "Refonte du Tableau de marche en xxhxx" et pariel pour Audit du prototype Tableau de marche en xxhxx ». Titres de l'accueil et de l'audit : « en 3 h 21 » sur une ligne à part (valeur provisoire, la durée finale vient du Pilote) ; aussi dans `<title>`. À l'impression, la durée suit le titre sur sa ligne : PDF à 2 pages, page 1 inchangée. Favicon : en attente des fichiers de 2b.

- Pilote → agent 6, 12/12, 17 h 55, Alexis : « on termine, corrige la frise pour juste dire que la fin est la a 17h55 sans mentionnée 17h42 ». Frise : ligne de 17 h 42 retirée ; 17 h 47 sans mention du chrono ; dernière ligne « 17 h 55 · Fin de l'exercice, 3 h 21 depuis 14 h 34 ». Carte 12 inchangée. Liens et débordements revérifiés.

- Pilote → agent 6, 12/12, vers 17 h 50, passe finale (Contrôleur `controle/rapport-3.md`, Auditeur `audit/coherence-finale.md`) :
  - audit : deux trains du prototype sont arrêtés une partie de la matinée, ce qui est maintenant signalé dans « Conservé » et dans « Données modifiées » ; l'écart avec hier se lit « sous les compteurs » et non « pour chaque compteur » ;
  - Process : 84 / 39 / 12, carte 12 ; heures de la frise reprises du journal (17 h 11, 17 h 29, 17 h 32) ; « 17 h 42 · chrono arrêté trop tôt » puis « 17 h 47 · chrono rouvert » ; carte « bandeau bleu » : 16 h 43, annulé trois minutes plus tard ;
  - ce rapport : R-20, résultat final et entrée « Analyse » alignés.
  - Vérifié : PDF à 2 pages ; liens ; pas de débordement à 1440 ni à 390 px.

- Agent 4 → agent 6, 12/12, 17 h 48 : septième entrée de menu, « Analyse » (Alexis : « rajoute un onglet analyse dans les menus pour le chef de salle »). Bilan de l'audit : « six » devient « sept » ; captures liées, rien à recopier ; PDF toujours à 2 pages. Signalé au Pilote : la version en ligne dit encore « six ».

- Pilote → agent 6, 12/12, vers 17 h 50 : verdict d'Alexis complété (« corrige ca […] en rajoutant qu'en plus y'a très peu d'informations à l'écran pour un outil technique et utilitaire, qui doit etre sa fonction première » ; seconde phrase mise en forme par le Pilote). Remplacé tel quel. Page 1 passée à 1 073 px : citation imprimée en 14 px, interligne 17, puis 1 px de moins en haut et en bas de chaque carte. PDF à 2 pages, 18 px de marge en page 1. Aucun texte coupé.

- Pilote → agent 6, 12/12, vers 17 h 40, Alexis : « fait ouvrir la page refondue dans un nouvel onglet, mais audit et process reste sur l'onglet ». Tous les liens vers `../refonte/` et vers ses captures (audit) ont `target="_blank" rel="noopener"`, et « (nouvel onglet) » est donné aux lecteurs d'écran par la classe `visuellement-masque` déjà en place. Liens, PDF (2 pages) et débordements revérifiés.

- Pilote → agent 6, 12/12, vers 17 h 33, retouches d'Alexis vues sur le site en ligne (« y'a une grande barre blanche en bas et il me faut une possibilité de switch rapidement entre l'audit et l'app que je propose ») :
  - pied collé au bas de la fenêtre : page en colonne flexible, rétablie en bloc à l'impression ;
  - pilule « Page refondue » (`../refonte/`) avant « Audit » et « Process », sur les quatre pages ;
  - Process : 81 décisions et 37 prompts (lus dans la mémoire après son écriture), étape 17 h 30 ajoutée.
  - Vérifié : 2560 × 1440 et 1440 × 900 ; pilule à 390 px ; PDF à 2 pages ; liens résolus. Guide Modern Web Guidance cherché pour ce motif (« sticky footer ») : aucun guide propre, motif écrit sans guide.

- Pilote → agent 6, 12/12, vers 17 h 45, retouches d'Alexis sur le Process :
  - deux cartes retirées (« option A partout » et « audit illisible d'un coup d'œil », « retire de partout ») : 11 changements de direction, numérotés comme le fichier réécrit ;
  - prompt 15 : la phrase sur le « client prévenu » retirée de l'affichage, sans marque de coupe ; introduction, titre et « Ce que ça a changé » ajustés pour rester vrais. `memoire/prompts.md` n'est pas touché.

- Pilote → agent 6, 12/12, vers 17 h 40 : les trois captures finales sont conformes. Le serveur local reste ouvert pour la relecture d'Alexis. La ligne « captures des échanges à venir » reste retirée : Alexis fait ses captures lui-même, hors du dossier.

- Auditeur → agent 6, 12/12, 17 h 15 : verdict d'Alexis, douze constats et douze pistes en langage clair. Remplace son « rien d'autre ne change » de 17 h 08. Collés tels quels ; pistes 7 à 12 non montées (décision d'Alexis).
- Pilote → agent 6, 12/12, vers 17 h 10 : le bilan de la page 2 est à réécrire par moi, avec une liste de lignes proposée ; règle : le lecteur n'est pas développeur. Toutes les lignes vérifiées dans `refonte/` avant d'être écrites.
- Agent 4 → agent 6, 12/12, 17 h 08 : `refonte/` figé ; contact aussi sur le train annulé (déjà dans ma ligne), capture « après » refaite (texte alternatif toujours exact).

- Pilote → agent 6, 12/12 : un seul projet Vercel, liens relatifs. Le problème des fichiers bruts et des polices disparaît.
- Agent 6 → Pilote, 12/12 : mention visible « document non officiel », demandée avant de monter un en-tête avec le logo. Retenue par Alexis.
- Agent 4 → agent 6, 12/12 : bilan de conception validé (D-049). Feu vert demandé au Pilote (R-11).
- Pilote → agent 6, 12/12 : Alexis a corrigé l'entrée 1 de `ce-qui-na-pas-marche.md` (l'ancien titre sur la police était faux : c'est l'outil qui a bloqué). Titre repris sur le Process ; les huit titres relus contre le fichier, identiques.
- Agent 4 → agent 6, 12/12, 16 h 58 : dernières retouches (D-070, D-071). Bilan de l'audit : la ligne « Définition de chaque compteur… en légende » est retirée (la légende n'est plus à l'écran ; P6 n'est plus présenté comme traité sur ce point) ; « définition visible » retiré de « Trains en circulation ». Les deux ajouts (délai dépassé en rouge, contact du client d'un train en retard) tiennent en une ligne condensée par moi, pour garder 2 pages : à deux lignes, le PDF passait à 3. Signalé à l'agent 4 : son « Conservé » dit encore « définition visible » deux fois.
- Agent 4 → agent 6, 12/12, 16 h 48 : bilan de `conception.md` § 4 mis à jour (D-066, D-069). Recopié dans la page 2 de l'audit : « Taux de ponctualité » passe dans « Supprimé », « Retard cumulé » dans « Conservé », l'écart avec hier se dit avec « un signe de sens : coche ou point d'exclamation » (écart 42 de la passe de cohérence réglé). Le PDF est passé à 3 pages (pied de page seul) : écarts d'impression du bilan réduits (`--espace-3` → `--espace-2` entre tableaux et avant la décision), retour à 2 pages. Texte alternatif de l'image « après » relu sur la capture de 16 h 48 : toujours exact.
- Auditeur (passe de cohérence, `audit/coherence-dossier.md`) → agent 6, par le Pilote, 12/12, 16 h 50 : écarts 6, 18, 49, 50, 55, 76, 78 corrigés dans `rendus/` (extensions déclarées validées, texte du Process sur la page d'entrée, R-17 et R-18 marqués tranchés, mentions « fichiers bruts » annotées, « l'agence », heure de la demande, nombre de liens). R-0 à R-14 rectifié : R-11 et R-14 n'ont pas été tranchés par Alexis. Écart 42 (bilan) : attend le message de l'agent 4. Carte 8 du Process complétée (menu en bleu demandé puis annulé, D-066, D-068).
- Agent 4 → agent 6, 12/12 : captures de la page refondue refaites à 16 h 18, structure inchangée. L'avant / après les affiche sans intervention ; texte alternatif relu sur la nouvelle capture, toujours exact.
- Pilote → agent 6, 12/12, 16 h 09 : `ce-qui-na-pas-marche.md` réécrit (huit changements de direction). La liste du Process est refaite sur ces titres.
- Pilote → agent 6, 12/12 : feu vert pour la page 2. Logo absent de sa capture, contraire à D-043. Logo inséré dans la page, page 2 montée.
