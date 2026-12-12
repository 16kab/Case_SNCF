# Design system — Artefact 3000 (pour le site de rendus)

Agent 2b · 12/12/2026. Destiné à l'agent 6, qui monte le site de rendus.

- **Variables** : `tokens.css`. **Spécimen** : `specimen.html`. **Logo** : `logo.svg`. **Polices** : `polices/`.
- **Sources** de chaque valeur : `referentiel.md` et les commentaires de `tokens.css`.
- **Règle** : ce document ne contient que ce que montre le site de l'agence (https://artefact3000.com/, relevé le 12/12/2026). Ce qui manque est listé à la fin. Les manques se tranchent avec Alexis ; on ne les comble pas ici.

## 1. Fondations

### Couleurs

Le site est **monochrome** : noir chaud sur blanc cassé, inversé dans le pied de page. Il n'y a pas de couleur d'accent : l'action est portée par le noir.

| Rôle | Valeur | Contraste sur le fond |
|---|---|---|
| `--couleur-fond` | artefact-white `#fbf9f5` | — |
| `--couleur-texte` | artefact-black `#1c1a1a` | 16,48:1 |
| `--couleur-texte-secondaire` | gris `#6b6b6b` | 5,07:1 (AA atteint) |
| `--couleur-surface` | artefact-black `#1c1a1a` | surface sombre |
| `--couleur-texte-inverse` | artefact-white sur surface | 16,48:1 |
| `--couleur-accent` | artefact-black | identique au texte |
| `--couleur-bordure` | gris `#b9b9b9` | 1,87:1 : décoratif seulement |
| `--couleur-bordure-forte` | artefact-black | contour au survol |

Le rouge `--artefact-red` `#fe0135` est déclaré par le site mais n'y apparaît jamais. Alexis l'a écarté le 12/12 : il n'est pas dans `tokens.css`.

Contrastes calculés avec la formule de luminance relative de WCAG 2.

### Typographie

- **Police de texte et de titre** : PP Neue Montreal. Repli : Arial, avec les corrections de métrique que le site déclare lui-même.
- **Accent manuscrit** : Salted (`--police-accent`), réintroduite par Alexis le 12/12 (« dans les boutons c'est la police en hover »). Fichier fourni par Alexis, origine non vérifiée ; écart de licence consigné dans `zones-grises.md`. **Ses usages sont ceux du site**, qui s'en sert à six endroits (`construction-du-site.md` § 4) :
  - la signature ;
  - le titre du bandeau cookies ;
  - le survol des boutons ;
  - le libellé doublé au survol ;
  - l'état actif (menu, langue) ;
  - une variante de carte (`saltedFont`), dont l'usage n'a pas été localisé.

  Dans les rendus, Alexis a retenu le survol des boutons et la page courante du menu (D-043, D-046, D-062). Le libellé doublé, relevé sur le site et cité par D-046, n'est pas monté dans les rendus : voir § 3 bis.
  
  Jamais pour du texte courant ni pour un titre.
- **Graisse** : les classes de texte nommées du site sont toutes en 400 ; seule exception relevée, le bouton principal en graisse moyenne (500, prise à 600 ici : voir § 3). Le gras n'est pas un moyen de hiérarchie : la hiérarchie se fait **par la taille**.
- Le site sert aussi les graisses 300 et 800, dont l'usage n'a pas été localisé.

| Rôle | Taille / interlignage | Classe d'origine |
|---|---|---|
| `--taille-titre-1` | 60 / 66 | text-agencyTitle |
| `--taille-titre-2` | 50 / 60 | text-preFooterTitle |
| `--taille-titre-3` | 40 / 48 | text-homeQuote |
| `--taille-citation` | 30 / 50 | text-caseQuote |
| `--taille-action` | 20 / 24 | text-cta |
| `--taille-carte` | 18 / 19,2 | text-mediaCardTitle |
| `--taille-texte` | 16 / 28 | text-contactDescription |
| `--taille-texte-petit` | 14 / 24 | text-preFooterDescription |
| `--taille-legende` | 12 / 17 | text-footerAdresse |
| `--taille-etiquette` | 12 / 20, capitales | étiquettes de campagne |

**Licence de la police** : fichiers d'essai officiels de Pangram Pangram, servis sur le site par décision d'Alexis. L'écart avec la licence d'essai est consigné dans `zones-grises.md`.

### Espacements, rayons, ombres

- **Espacements** : 2, 10, 16, 20, 24, 32, 40, 50 px (`--espace-1` à `--espace-8`).
  - 2 px est la signature de la mosaïque d'images : vignettes presque jointives.
  - Les marges latérales de page sont à 20 px.
- **Rayons** :
  - 4 px pour les étiquettes et les vignettes ;
  - 8 px pour le bouton principal ;
  - 70 px pour les boutons pilule.
- **Ombres** : aucune ombre portée. Seulement un filet de soulignement de 1 ou 2 px (`--ombre-filet`).
- **Points de rupture** relevés : 640, 768, 870, 1024, 1536 px. Ce ne sont pas des variables : on ne peut pas utiliser une variable CSS dans une media query.

### Logo

`logo.svg` : le logotype « Artefact 3000 » relevé dans l'en-tête du site (181 × 12,19). Il est en `currentColor`, donc il prend la couleur du texte. Sa réutilisation a été décidée par Alexis. Aucune règle d'usage n'est publiée : pas de zone de protection ni de taille minimale connues.

## 2. Règles d'usage relevées

1. **Fond clair et texte noir** pour le contenu ; le **noir en aplat** est réservé au pied de page et à l'action principale.
2. **Hiérarchie par la taille**, pas par la graisse ni par la couleur.
3. **Capitales** réservées aux petits libellés : étiquettes et bouton principal.
4. **Ton** : la marque dit « nous » et ne tutoie jamais. Pas d'emphase (« Nous nous méfions du faux, du superficiel, du grandiloquent »). On part de l'insight tiré du réel. Voir `releve-texte.md`.

## 3. Composants relevés

| Composant | Construction (rôles) | Source |
|---|---|---|
| **Bouton principal** | 260 × 52 px ; fond `--couleur-surface`, texte `--couleur-texte-inverse` ; `--taille-texte-petit`, capitales, `--graisse-moyenne` ; `--rayon-moyen` | accueil, « Toutes nos créations » |
| **Bouton pilule** | Contour 1 px, `--rayon-pilule`, marges `--espace-2` × `--espace-4`. Au survol, il s'inverse : fond plein, texte inversé | pied de page, « Nous contacter » |
| **Étiquette** | Hauteur 30 px, marges `--espace-2`, `--rayon-petit`, contour `--couleur-bordure`, `--taille-etiquette` en capitales ; contour `--couleur-bordure-forte` au survol | page de campagne |
| **Carte de campagne** | Image, titre en `--taille-carte`, client sur sa propre ligne | accueil |
| **Fiche de campagne** | Client, titre, récit en 3 ou 4 paragraphes, puis étiquettes et année | page de campagne |
| **Pied de page** | Fond `--couleur-surface`, contact, adresse en `--taille-legende`, liens | toutes les pages |
| **Survol des boutons** | Le libellé passe en `--police-accent`, un cran plus grand ; bouton pilule inversé ; `--duree-survol` ou `--duree-bouton`, `--courbe-standard` | toutes les pages |
| **Libellé doublé** | Le libellé remonte et sa copie en `--police-accent` (`aria-hidden`) prend sa place ; `--duree-libelle`, `--courbe-franche` | filtres de `/campagnes`, `/presse` |

Écart assumé avec le site : le bouton principal est en graisse 500 sur le site, une graisse absente des fichiers d'essai. On prend 600.

## 3 bis. Construction des pages et mouvement

Détail et sources dans `construction-du-site.md`. Ce qui fait qu'une page « se lit comme les leurs » :

- **En-tête fixe** de 80 px (`--hauteur-entete`) : logo à gauche, menu à droite, marges de 20 px.
- **Sections très espacées** : 100 à 213 px entre les sections, 10 à 24 px à l'intérieur d'un bloc.
- **Pas de grille fixe** :
  - 1, puis 2, puis 3 colonnes ;
  - mosaïque en largeurs alternées de 40 % et 60 % ;
  - images en 16:9 ou 16:10, écart de 2 px dans la mosaïque.
- **Largeurs de texte** : `--largeur-bloc` (1 042 px), `--largeur-lecture` (781 px), `--largeur-courte` (514 px).
- **Fin de page** : un bandeau noir avec la signature en Salted, puis le pied de page noir.
- **Mouvement sur le site de l'agence** :
  - défilement amorti (Lenis) ;
  - rideau noir à l'arrivée (0,45 s) ;
  - transition entre pages en 1 s ;
  - menu en plein écran qui glisse depuis la droite (0,9 s) ;
  - aperçu d'image qui suit le curseur dans la liste des campagnes.
  
  Il n'y a ni curseur personnalisé, ni apparition au défilement propre au site.

### Mouvement dans les rendus (décisions d'Alexis, A3 et A4, 12/12)

État vérifié dans `rendus/rendus.css` le 12/12 : Salted au survol et sur la page courante, repris ; libellé doublé et contour des étiquettes, relevés sur le site, non montés dans les rendus. D-046 prévoyait le libellé doublé : le Pilote le signale à Alexis ; s'il le veut, l'agent 6 le montera.

| Élément | Dans les rendus |
|---|---|
| Survol des boutons en Salted | **Repris** (`--duree-bouton`, `--courbe-standard`) |
| Page courante du menu en Salted | **Repris** (D-062) |
| Libellé doublé au survol | **Non monté** : relevé sur le site, prévu par D-046 (`--duree-libelle`, `--courbe-franche` restent disponibles) |
| Contour des étiquettes au survol | **Non monté** : relevé sur le site |
| Rideau d'introduction | **Non, ne pas le monter** |
| Transitions entre pages | **Non, ne pas les monter** |
| Défilement amorti (Lenis) | **Non, ne pas le monter** |
| Animation du menu plein écran | **Non** : pas de survol, donc hors de l'option b |
| Aperçu d'image au curseur, pastille de filtre en ressort | **Non** : pas de survol de bouton ni de libellé, donc hors de l'option b |

La préférence « réduire les animations » est respectée **partout** : `tokens.css` passe alors toutes les durées à 0 (A4).

## 4. Ajouts au jeu de rôles de `CLAUDE.md`

Deux séries d'ajouts, toutes deux validées par Alexis le 12/12 et inscrites dans `CLAUDE.md`.

**Seconde série, acceptée (D-046)**, tirée de l'analyse de la construction du site :
- `--police-accent` ;
- `--largeur-*` ;
- `--hauteur-entete` ;
- `--duree-*` ;
- `--courbe-*`.

La convention prévoit `--couleur-fond`, `--couleur-surface`, `--couleur-texte`, `--couleur-texte-secondaire`, `--couleur-accent`, `--couleur-bordure`, `--police-*`, `--taille-*`, `--espace-*`, `--rayon-*` et `--ombre-*`. **Première série, validée (« ok », D-039)** : le site oblige à en ajouter cinq familles :

- `--couleur-texte-inverse` : texte sur surface sombre ;
- `--couleur-bordure-forte` : contour au survol ;
- `--graisse-*` : la convention ne prévoit pas les graisses ;
- `--interligne-*` : chaque taille du site a son interlignage propre ;
- tailles nommées par usage (`--taille-titre-1`, `--taille-texte`…) plutôt qu'une échelle abstraite.

## 5. Manques

Ce dont un document d'audit a besoin et que le site ne montre pas. Ces manques ont été proposés par l'agent 6 (D-046) ; la forme de l'audit a été validée par Alexis (D-055). Ce qui a été retenu est dans `rendus/RAPPORT.md` ; le tableau ci-dessous garde le constat fait sur le site.

| Besoin de l'audit | Ce que montre le site |
|---|---|
| **Tableau** (problèmes classés) | Aucun tableau sur les pages relevées |
| **Niveaux de gravité** | Aucune couleur de statut ; le site est monochrome et le rouge est écarté. Retenu : étiquettes sans couleur (D-055), « bloquant, majeur, mineur, constat » |
| **Titres de section dans un texte long** | Pas d'article long ; les intertitres des pages courtes sont en 40 à 60 px, trop grands pour deux pages A4 |
| **Listes à puces, numérotées** | Non relevées |
| **Citations d'utilisateurs** (les verbatims du brief) | Le site a un style de citation (`--taille-citation`, 30 / 50), mais conçu pour une phrase isolée |
| **Mise en page pour l'impression** | Pas de feuille de style d'impression. Retenu : corps à 9 pt (D-055), fond blanc à l'impression (`rendus/rendus.css`) |
| **Grille et colonne de lecture** | Pas de grille déclarée ; largeurs maximales de 320 à 1 084 px |
| **Lien dans le texte** | Seul un filet de soulignement est relevé (`--ombre-filet`) ; style de lien du texte courant non vérifié |
| **États de focus** | `focus-visible:outline-artefactBlack` relevé ; épaisseur et décalage non relevés |
| **Mention d'auteur** | Tranché le 12/12 : « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne visible « Case de recrutement, document non officiel » |
| **Réduction des animations** | Tranché (A4) : respectée partout |
| **Animations sur un document de deux pages A4** | Tranché (A3, option b) : survols seulement |

**A5** : les manques restants (tableau, niveaux de gravité, listes, impression, colonne de lecture) sont proposés par l'agent 6 à partir de l'audit, puis soumis à Alexis.
