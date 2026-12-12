# Construction du site de l'agence — Artefact 3000

Agent 2b · 12/12/2026, vers 15 h 30. Relevé dans le code de https://artefact3000.com/, téléchargé avec `curl` (autorisé par Alexis).
But : que l'agent 6 monte des pages qui se lisent comme celles de l'agence. Ce que le site ne fournit pas reste dans `design-system.md`, rubrique « Manques ».

**Fichiers cités**
- **[A]** `/_next/static/css/d61339be3ab61088.css` ;
- **[J1]** `/_next/static/chunks/6102-03f2a4318a2a1fc5.js` (en-tête, menu, pied de page) ;
- **[J2]** `/_next/static/chunks/app/layout-36a1b6cb59fa5c95.js` (transitions entre pages) ;
- **[J3]** `/_next/static/chunks/app/[lang]/…/page-e324784888c1a918.js` (liste des campagnes) ;
- **[J4]** `/_next/static/chunks/2017-534489941aacdb37.js` (défilement amorti, Lenis) ;
- **[S]** `/sitemap.xml` ;
- **[H]** le HTML des pages `/`, `/agence`, `/campagnes`, `/campagnes/tf1-le-streaming-qui-fait-du-bien`, `/contact`, `/presse`, `/expertises`.

**Repérage dans les fichiers** : les fichiers JavaScript sont minifiés, donc sur une seule ligne. La position est donnée en octets (`@18274`). Les fichiers CSS sont aussi sur une ligne : on cite la règle.

**Limite** : aucun navigateur n'est disponible dans cette session. Les animations sont lues dans le code ; elles n'ont **pas été vues en fonctionnement**.

## 1. Pages et gabarits

Pages recensées dans [S] (la version anglaise est sous `/en-us`) :

| Page | Gabarit | Contenu |
|---|---|---|
| `/` accueil | Accueil | Vidéo plein cadre, signature, manifeste, mosaïque de campagnes, bandeau noir avant le pied de page |
| `/agence` | Page éditoriale | Titre « L'agence créative d'Artefact », manifeste, signature, « L'équipe » (nom et fonction) |
| `/campagnes` | Liste | Filtres par expertise, liste des campagnes avec aperçu d'image qui suit le curseur |
| `/campagnes/<campagne>` (86 entrées) | Fiche | Client, titre, récit, étiquettes, année, puis « Voir tout » et autres campagnes |
| `/expertises`, `/secteurs` (8 entrées chacune) | Index et sous-pages | Titre d'un mot, introduction, cartes |
| `/presse` | Liste | Prix et distinctions, articles, nom des médias |
| `/contact` | Page simple | Titre, description, lien vers les offres d'emploi |
| `/questions` (13 entrées), `/faq`, `/cookies`, `/politique-de-confidentialite` | Pages de texte | — |

Ce qui revient sur **toutes** les pages : l'en-tête fixe, le menu en plein écran, le bandeau noir avec la signature « Prompted by reality », le pied de page et le bandeau cookies « Yummy cookies » [H].

## 2. Construction des pages

### En-tête [H ; J1 @22732]

- Fixe, sur toute la largeur, 80 px de haut (`h-20`), marges latérales de 20 px (`px-5`). Logo à gauche (181 × 12,19), bouton de menu de 44 × 44 px à droite.
- Fond transparent au-dessus de la vidéo d'accueil, fond `artefact-white` ailleurs (`bg-transparent` / `bg-artefactWhite`). Les deux états sont visibles dans le code. Les seuils de défilement ne sont pas relevés.
- Il se masque et réapparaît selon le défilement : variantes `visible` et `hidden`, transition de 0,05 s en `easeIn` [J1 @22732]. Les valeurs exactes des deux états ne sont **pas trouvées**.

### Enchaînement des sections de l'accueil [H]

| Section | Construction |
|---|---|
| 1. Vidéo | Hauteur 85 % de l'écran (`h-[85svh]`) sur mobile, 800 px sur grand écran ; contenu centré |
| 2. Manifeste | Marges 100 px en haut et en bas sur mobile ; 170 px en haut et 213 px en bas sur grand écran ; centré |
| 3. Campagnes | Marges latérales 18 px ; 80 px sous la section ; 50 px entre les rangées, 130 px sur grand écran |
| 4. Bandeau noir | Hauteur 60 % de l'écran (`h-[60svh]`), fond `artefact-black`, signature en Salted centrée |
| 5. Pied de page | Fond `artefact-black` (voir plus bas) |

Le **rythme vertical** est ample : les sections sont séparées par 100 à 213 px, alors qu'au sein d'un bloc l'écart est de 10 à 24 px.

### Grille et largeurs [H, A]

- **Pas de grille à colonnes fixes** déclarée. Les mises en page sont :
  - une colonne sur mobile, deux à partir de 640 ou 768 px (`sm:grid-cols-2`, `md:grid-cols-2`), trois en grand écran (`lg:grid-cols-3`) ;
  - écart horizontal de 16 px, puis 32 px en grand écran (`gap-x-4`, `lg:gap-x-8`).
- **Mosaïque de campagnes en largeurs alternées** : 40 % et 60 % en grand écran (`lg:w-[40%]`, `lg:w-[60%]`) [J1 : composant de carte, `0===x&&"lg:w-[40%]",1===x&&"lg:w-[60%]"`].
- **Formats d'image** :
  - 16:9 (`aspect-video`, 88 occurrences) ;
  - 16:10 (`aspect-[16/10]`, 82) ;
  - carré (20) ;
  - 603:328 et 781:461, plus ponctuels.
- **Largeurs maximales de texte** :
  - 1 024 à 1 042 px pour les blocs larges ;
  - 781 px pour un bloc de lecture (`max-w-[781px]`) ;
  - 514 px et 350 px pour les textes courts ;
  - en grand écran, `lg:max-w-[40vw]` pour un texte en demi-page.
- **Points de rupture** : 640, 768, 870, 1024, 1536 px [A].

### Pied de page [H]

Fond `artefact-black` et texte `artefact-white`. Il contient la signature en Salted, le bouton pilule « Nous contacter », l'adresse et le téléphone en 12 / 17, les liens (Politique de confidentialité, Gestion des cookies, FAQ, Presse, Expertises, Secteurs) et les icônes de réseaux sociaux. Les filets sont blancs à 20 % d'opacité (`border-white/20`).

## 3. Animations et interactions

| Élément | Comportement | Durée | Courbe | Source |
|---|---|---|---|---|
| **Défilement amorti** | Défilement « lissé » de toute la page par la bibliothèque Lenis | interpolation par défaut `lerp: .1` | — | [J4] (`lerp:m=!d&&.1`, `smoothWheel:n=!0`) |
| **Rideau d'introduction** | Au premier chargement, un rideau noir plein écran remonte et dévoile la page | 0,45 s | `cubic-bezier(.65,0,.35,1)` | [A] `.intro-curtain`, `@keyframes intro-curtain` ; [J2 @2684] |
| **Transition entre pages** | La nouvelle page monte depuis le bas de l'écran (`y: 100vh` → `0`). L'ancienne remonte de 23 % de la hauteur d'écran (`oldY: "-23vh"`) sous un voile noir à 50 % (`dim: .5`) | 1 s | entrée `[.76,0,.2,1]` ; ancienne page `[.58,0,.38,1]` ; voile `[.37,0,.63,1]` | [J2 @3264] |
| **Menu** | Panneau plein écran qui glisse depuis la droite (`x: 100%` → `0%`) ; les entrées arrivent l'une après l'autre (décalage de 0,07 s, après 0,45 s), en descendant de −40 % avec un fondu | ouverture 0,9 s, fermeture 0,7 s ; entrées 1,1 s à l'ouverture, 0,35 s à la fermeture | panneau `[.76,0,.2,1]` ; entrées `[.16,1,.3,1]` | [J1 @18274] |
| **Survol des boutons** | Le libellé passe de Neue Montreal à **Salted**, un peu plus grand ; bouton pilule : fond blanc, texte noir | 0,15 s (couleurs) ; 0,3 s pour le bouton pilule | `cubic-bezier(.4,0,.2,1)` | [H] `hover:font-salted hover:text-base` ; [A] `.transition-colors`, `.duration-300` |
| **Libellé « doublé »** (filtres de campagnes, médias de la presse) | Au survol, le libellé en Neue Montreal remonte et une copie en Salted, placée juste dessous (`top-full`, `aria-hidden`), prend sa place | 0,5 s | `cubic-bezier(.76,0,.2,1)` | [J1] (`absolute left-0 top-full block font-salted … duration-500 ease-[cubic-bezier(0.76,0,0.2,1)]`) ; [H] `/campagnes`, `/presse` |
| **Filtre actif** | Une pastille noire (rayon 4 px) glisse sous le filtre choisi | ressort, raideur 500, amortissement 40 | — | [J3 @13315] (`layoutId:"campaign-filter-pill"`) |
| **Aperçu d'image au curseur** (liste des campagnes) | Au survol d'une ligne, une vignette suit le pointeur (`left`/`top` = position du pointeur) et apparaît en grandissant de 0 à 1 | fondu 0,3 s | `[.645,.045,.355,1]` | [J3 @7826], [J3 @10102] |
| **Étiquettes** | Le contour passe de gris à noir au survol | 0,15 s | `cubic-bezier(.4,0,.2,1)` | [H], [A] |
| **Rubrique active** (menu, choix de langue) | Le libellé actif passe en Salted ; dans le menu, il est en noir sur fond blanc | — | — | [J1] |
| **Apparitions au défilement** | La bibliothèque d'animation (Framer Motion) et `IntersectionObserver` sont présents ; **aucune variante d'apparition propre au site n'a été identifiée** dans le code lu | — | — | non trouvé |
| **Curseur personnalisé** | **Non trouvé.** Seul `cursor-pointer` est utilisé | — | — | [J1], [J3] |
| **Chargement** | Rond de 16 px qui tourne | 1 s, en continu | `linear` | [A] `.loader`, `@keyframes rotation` |
| **Préférence « réduire les animations »** | Respectée seulement par la liste des campagnes et ses filtres (`reducedMotion:"user"`). Aucune règle dans le CSS, rien pour le rideau, le menu ni les transitions entre pages | — | — | [J3 @14042, @15310] ; [A] : aucune `prefers-reduced-motion` |

**Courbes qui reviennent** :
- `[.76,0,.2,1]`, une accélération puis une décélération franches : transition entre pages, menu, libellé doublé ;
- `[.16,1,.3,1]`, un départ rapide puis un arrêt doux : entrées du menu ;
- `cubic-bezier(.4,0,.2,1)`, la courbe Tailwind par défaut, sur 0,15 s : survols de couleur.

## 4. Salted : usages exacts

Relevé dans les 7 pages [H] et les scripts [J1].

1. **Signature « Prompted by reality »** : bandeau noir de chaque page, sous la vidéo d'accueil, sur `/agence`.
2. **Titre du bandeau cookies** « Yummy cookies ».
3. **Survol des boutons** : bouton principal « Toutes nos créations », boutons pilule « Nous contacter », « Accepter », « Refuser », « Voir sur Linkedin ».
4. **Libellé doublé au survol** : filtres de `/campagnes` (Tout, 360, Digital, Film, Gen AI, Print, Social) et noms des médias sur `/presse`.
5. **État actif** : rubrique active du menu et langue active.
6. **Variante de carte** `saltedFont`, dont le titre peut être en Salted (variante présente dans le code, page d'usage non identifiée) [J1].

Salted n'est **jamais** utilisée pour du texte courant, ni pour un titre de page, ni pour un intertitre.
