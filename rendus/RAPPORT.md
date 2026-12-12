# Rapport — Agent 6, Intégrateur des rendus

Opus 5.5 · 12/12/2026
- Point d'arrêt 1 : plan du site, manques du design system, gabarits, problèmes classés.
- Point d'arrêt 2 : page 2 de l'audit (arbitrages), logo corrigé, gabarit de la page Process.

## 1. Résultat

**Point d'arrêt 2**

- `rendus/audit.html`, page 2 : le bilan de `design/conception.md`, version 3 (D-049), § 1, § 4 et § 5.
  - Device de référence.
  - Supprimé, ajouté, conservé : dans les mots de l'agent 4, sans les marques [v2] [v3].
  - Données modifiées, condensées (voir R-13).
  - T-8a : affiché « à trancher », puis remplacé par la décision d'Alexis (option B).
  - Chaque raison renvoie au problème de la page 1 (`#p1` à `#p12`). Les verbatims de la page 1 portent leur repère, V1 à V4.
- **Export PDF : 2 pages A4, corps à 9 pt** (`--taille-legende`, 12 px), sur les deux pages.
- Logo : le tracé de `logo.svg` est inséré dans chaque page par un script (`rendus/outils/inserer-logo.mjs`, recopie exacte). Il s'affiche en ligne comme en ouverture locale.
- `rendus/process.html` + `process.css` : gabarit provisoire. Six groupes de liens vers les fichiers bruts, « ce qui n'a pas marché » en premier ; Contrôleur et captures marqués « à venir ».
- `rendus/outils/verifier-liens.mjs` : vérifie que chaque lien relatif mène à un fichier existant.

**Point d'arrêt 1**

- `rendus/rendus.css` : gabarits communs (en-tête, pied de page, colonne de lecture, bouton pilule, étiquettes de gravité, impression A4). Rôles de `brand/artefact3000/tokens.css` uniquement, plus quelques extensions `--rendu-` **proposées, non validées** (voir « À trancher »).
- `rendus/audit.html` + `rendus/audit.css` : page Audit & recos. Page 1 montée : les douze problèmes classés, condensés de `audit/audit.md`. Page 2 (arbitrages) : emplacement vide, en attente.
- `rendus/outils/` : `verifier.mjs` (export PDF A4 et comptage des pages), `capture-mobile.mjs` (capture à 390 px par émulation), `serveur.mjs` (serveur local, même origine qu'en ligne).
- `rendus/verification/` : PDF et captures ci-dessous.
- Pas encore faits, comme convenu : page d'entrée, page Process, partie « arbitrages ».

## 2. Preuves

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

**R-0. Plan du site et découpage du contenu.**

| Page | Contenu | Source |
|---|---|---|
| `rendus/index.html` (la racine du site y redirige) | Titre, mention, trois liens : page refondue (`../refonte/`), Audit & recos, Process | — |
| `rendus/audit.html`, page 1 | Douze problèmes classés : 1 à 6 développés (verbatim, constat, piste), 7 à 12 sur une ligne | `audit/audit.md` (validé) |
| `rendus/audit.html`, page 2 | Arbitrages : supprimé, ajouté, conservé, pourquoi ; modifications de données signalées | `design/conception.md` § 4 et § 5 |
| `rendus/process.html` | Liens directs vers les fichiers bruts : `CLAUDE.md`, `agents/`, `memoire/` (décisions, journal, prompts, ce qui n'a pas marché, temps), le `RAPPORT.md` de chaque agent, les référentiels de `brand/`, les captures. En tête : ce qui n'a pas marché | fichiers bruts, liens relatifs |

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

Recommandation : (a). Salted signe le studio (« Prompted by reality ») ; la reprendre pour Alexis brouillerait qui parle.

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

**R-14. Les fichiers `.md` en ligne (pour le Pilote, au déploiement).** La page Process renvoie à des fichiers Markdown bruts. Selon le type que Vercel leur donne, un navigateur peut les afficher ou les télécharger. Je ne l'ai pas vérifié : mon serveur local les sert en texte brut. À contrôler après le premier déploiement ; si besoin, un en-tête `Content-Type: text/plain; charset=utf-8` dans `vercel.json`.

**R-10, précision.** S'il est retenu, « ce que le prototype fait correctement » tient en une ligne au bas de la page 2, pas davantage.

## 4. Décisions d'Alexis

Reçues par le Pilote avant ce point d'arrêt :

- 12/12 : posture des rendus. « go pour b mais le poste c'est UX/AI Designer » : signature « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne visible « Case de recrutement, document non officiel ».
- 12/12 : animations limitées aux survols ; réglage « réduire les animations » respecté partout.
- 12/12 : PP Neue Montreal et Salted servies depuis `brand/artefact3000/polices/`, sans copie ni encodage (D-035).

- 12/12, via le Pilote : T-8a, option B. Le client est considéré comme prévenu après confirmation, et le décompte continue d'ici là. En page 2, la mention « à trancher » est remplacée par une ligne de décision. La raison reprise est celle de `conception.md` § 3. Export retesté : 2 pages.
- 12/12, via le Pilote : marque de la page refondue, WCS déclinaison « SNCF Groupe » (bleu), validée. Une comparaison avec le site de Rail Logistics Europe a été faite puis écartée. À citer en ces termes si la page Process en parle (détail : `brand/sncf/RAPPORT.md`). Rien d'ajouté pour l'instant.

Décisions sur R-0 à R-14 : en attente.

## 5. Ce qui n'a pas marché

- **Mauvaise hypothèse sur la mise en ligne.** J'avais supposé un projet Vercel distinct pour `rendus/` (l'état du projet de 13 h 32 en prévoyait deux). J'en ai tiré un faux problème : les fichiers bruts et les polices ne seraient pas servis. Le Pilote a corrigé : un seul projet, déployé depuis la racine (D-026).
- **Première capture téléphone fausse.** Avec `--window-size=390`, Chromium sans interface garde une fenêtre d'environ 500 px : la page semblait coupée à droite. J'ai refait la capture par émulation (`capture-mobile.mjs`), qui mesure aussi la largeur du document : pas de débordement.
- **Deux défauts vus sur la capture téléphone et corrigés** : le logo collé au bord haut (l'en-tête n'avait pas de marge verticale) ; la légende des gravités, qui séparait une étiquette de son explication.
- **Modern Web Guidance** n'a pas de guide pour les feuilles d'impression : la règle `@page` est écrite sans guide. Le guide sur le soulignement des liens est bloqué (fonction expérimentale) : je ne l'ai pas utilisé, le soulignement est standard.
- **Logo absent dans la capture du Pilote.** Le logo était un masque CSS pointant vers `logo.svg`. Un masque est chargé en mode CORS : il s'affiche en ligne, mais pas quand la page est ouverte directement depuis le disque (`file://`). Je n'avais vérifié que par mon serveur local. Corrigé : le tracé est inséré dans la page. Pour éviter une recopie à la main de 4 000 caractères (ma première tentative en altérait quelques nombres), un script le recopie depuis `logo.svg`.
- **Page 2 sur trois pages** au premier export. Corrigé en passant le bilan en lignes « élément — raison » à l'impression (R-12).
- **Contrôle non fait** : rendu sur Safari et Firefox.

## 6. Prompts clés

- Alexis, via le Pilote, 12/12 : « go pour b mais le poste c'est UX/AI Designer ».

**Échanges qui ont changé le travail**

- Pilote → agent 6, 12/12 : un seul projet Vercel, liens relatifs. Le problème des fichiers bruts et des polices disparaît.
- Agent 6 → Pilote, 12/12 : mention visible « document non officiel », demandée avant de monter un en-tête avec le logo. Retenue par Alexis.
- Agent 4 → agent 6, 12/12 : bilan de conception validé (D-049). Feu vert demandé au Pilote (R-11).
- Pilote → agent 6, 12/12 : feu vert pour la page 2. Logo absent de sa capture, contraire à D-043. Logo inséré dans la page, page 2 montée.
