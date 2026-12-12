# Référentiel — Artefact 3000 (site de l'agence)

Agent 2b · 12/12/2026. DA retenue par Alexis le 12/12 : celle de l'**agence** (www.artefact3000.com), pas celle du Studio Digital.
Aucune charte publique n'existe (voir `sources.md`, étape 2). **Tout ce qui suit est relevé dans le code du site**, téléchargé avec `curl` le 12/12/2026 entre 14 h 39 et 14 h 41, avec l'accord d'Alexis.

Niveaux de confiance :
- **déclaré** : la valeur est nommée par le site lui-même (variable CSS au nom de la marque) ;
- **observé** : la valeur est utilisée dans le code, sans nom de marque ;
- **non trouvé** : cherché, absent.

Fichiers relevés :
- **A** : https://artefact3000.com/_next/static/css/d61339be3ab61088.css (styles, Tailwind) ;
- **B** : https://artefact3000.com/_next/static/css/1833d3c33c9d4867.css (polices) ;
- pages HTML : `/`, `/campagnes`, `/campagnes/tf1-le-streaming-qui-fait-du-bien`, `/contact`, `/presse`, `/expertises`.

Le site est construit avec Next.js et Tailwind ; ses contenus sont gérés dans Prismic (images servies depuis `images.prismic.io/artefact3000`).

## Couleurs

| Nom dans la source | Valeur | Usage observé | Confiance | Source |
|---|---|---|---|---|
| `--artefact-black` | `#1c1a1a` | Texte par défaut de toute la page (`text-artefactBlack` sur `<html>`), fonds sombres (pied de page, bouton principal) | déclaré | A, `:root` ; HTML `<html class>` |
| `--artefact-white` | `#fbf9f5` | Fond par défaut de toute la page (`bg-artefactWhite` sur `<html>`), texte sur fond sombre | déclaré | A, `:root` ; HTML `<html class>` |
| `--artefact-red` | `#fe0135` | **Déclaré mais aucun usage trouvé**, ni dans les deux CSS, ni dans les 6 pages, ni dans les 34 scripts | déclaré, non utilisé | A, `:root` |
| — | `#b9b9b9` | Bordure des étiquettes (tags) sur les pages de campagne | observé | A, `.border-[#b9b9b9]` ; page de campagne |
| — | `#6b6b6b`, `#444444`, `#e6e6e6` | Gris de texte secondaire et de fond, usage ponctuel | observé | A |
| — | `#a30000` | Texte et bordure rouge foncé (classes `text-[#a30000]`, `border-[#a30000]`), sans doute des messages d'erreur ; page d'usage non identifiée | observé | A |
| — | `#ffffff` à 20 % d'opacité | Filets sur fond noir (`border-white/20`) | observé | HTML |

Contrastes mesurés (formule WCAG 2) :

| Couple | Rapport | Seuil AA texte courant (4,5:1) |
|---|---|---|
| `#1c1a1a` sur `#fbf9f5` | 16,48 | atteint |
| `#fbf9f5` sur `#1c1a1a` | 16,48 | atteint |
| `#fe0135` sur `#fbf9f5` | 3,79 | **non atteint** (passe pour le gros texte, seuil 3:1) |
| `#fe0135` sur `#1c1a1a` | 4,35 | **non atteint** (passe pour le gros texte) |
| `#6b6b6b` sur `#fbf9f5` | 5,07 | atteint |
| `#a30000` sur `#fbf9f5` | 7,81 | atteint |
| `#b9b9b9` sur `#fbf9f5` | 1,87 | non atteint (utilisé seulement pour une bordure) |

## Typographie

| Police | Graisses servies | Rôle observé | Fournisseur et licence | Source |
|---|---|---|---|---|
| **PP Neue Montreal** | 300 (Light), 450, 800 | Police de toute la page (`font-neueMontreal` sur `<html>`) | Pangram Pangram Foundry, licence payante. Fichiers auto-hébergés par le site. Méta du fichier : « Copyright by Pangram Pangram Foundry. All rights reserved. » | B ; méta du fichier `0802ddc110450c61-s.p.woff` |
| **Salted** (Regular) | 400 | Écriture manuscrite d'accent : signature « Prompted by reality », titre « Yummy cookies », et **au survol des boutons** (`hover:font-salted`) | PintassilgoPrints, licence payante (web, application, poste de travail) ; aucune version d'essai sur la page de la fonderie. Méta : « By PintassilgoPrints, 2018. All rights reserved. » | B ; HTML ; méta du fichier ; https://www.pintassilgoprints.com/fonts/salted/ |
| Salted Pieces, Salted Sweet | 400 | Déclarées dans les styles, **aucun usage trouvé** dans les pages relevées | PintassilgoPrints | B |

Licence d'essai de Neue Montreal, d'après la FAQ de la fonderie (https://pangrampangram.com/faq, lue le 12/12/2026) : « All of our fonts are free to try for personal use as long as it is not used in a commercial project. » Usages personnels cités : « Personal portfolios, Client pitches, personal projects […] ». Le portfolio est admis « (PDF, print or web!) ». Une licence web est exigée « for any website, microsite and subdomain where the font is embedded ». La page produit n'a pas pu être lue (réponse « 429 Trop de requêtes »).

**Repli du site lui-même** : pour chacune des quatre polices, le site déclare un repli sur `local("Arial")`, avec des corrections de métrique (`size-adjust`, `ascent-override`…) pour que la mise en page ne bouge pas au chargement (B). C'est le seul repli que la source établit. C'est le repli retenu dans `tokens.css` ; aucune police libre de remplacement n'a été cherchée, les polices du site étant servies (D-035, D-043).

### Échelle typographique relevée (classes nommées par le site, A)

| Classe | Taille / interlignage | Usage déduit du nom |
|---|---|---|
| `text-agencyTitle`, `text-contactTitle`, `text-moreThanTitle`, `text-campaignListDate` | 60 / 66 px | Grands titres de page |
| `text-preFooterTitle` | 50 / 60 px | Titre avant le pied de page |
| `text-mobileMenu` | 44 px / 1 | Menu mobile |
| `text-homeQuote` | 40 / 48 px | Citation d'accueil |
| `text-caseQuote` | 30 / 50 px | Citation dans une campagne |
| `text-campaignListBrand` | 30 / 30 px | Nom du client dans la liste |
| `text-cta` | 20 / 24 px | Bouton d'appel à l'action |
| `text-mediaCardTitle` | 18 / 19,2 px | Titre de carte |
| `text-contactDescription` | 16 / 28 px | Texte courant |
| `text-mediaCardSubTitle` | 16 / 19,2 px | Sous-titre de carte |
| `text-preFooterDescription` | 14 / 24 px | Texte avant le pied de page |
| `text-footerAdresse`, `text-campaignFilterCategories` | 12 / 17 et 12 / 20 px | Adresse, filtres |
| `text-campaignListTag` | 10 / 10 px | Étiquette de liste |

Toutes ces classes sont en graisse 400. Très grands titres ponctuels : 120 px et 220 px (`text-[120px]`, `lg:text-[220px]`). Pas de graisse grasse dans les classes nommées ; la graisse 800 est servie, mais son usage n'a pas été localisé.

## Formes, espacements, grille

| Élément | Valeur | Confiance | Source |
|---|---|---|---|
| Rayons | 4 px (étiquettes, vignettes vidéo), 8 px (bouton principal), 70 px (boutons pilule à contour), `9999px` (cercles) | observé | A ; HTML |
| Ombres | Une seule : filet `0 1px 0 0 #000` et `0 2px 0 0 #000` (soulignement) ; pas d'ombre portée | observé | A |
| Espacements les plus fréquents | Écart de grille 2 px (`gap-[2px]`, 97 occurrences : mosaïque d'images serrée), 16 px puis 32 px en grand écran (`gap-x-4`, `lg:gap-x-8`), blocs verticaux 24 px puis 32 px (`py-6`, `lg:py-8`), marges latérales 20 px (`px-5`) | observé | HTML des 6 pages |
| Points de rupture | 640, 768, 870, 1024, 1536 px | observé | A |
| Largeurs de texte | Maximums de 320 à 1 084 px selon les blocs (620, 781, 900… px) ; pas de colonne de lecture unique | observé | A |
| Grille déclarée | Non trouvée | non trouvé | — |

## Logo

- Logotype « Artefact 3000 » en SVG intégré à l'en-tête, 181 × 12,19 px, une seule couleur (`fill="white"`), lien « Artefact 3000 – accueil » (HTML de l'accueil).
- Règles d'usage (zone de protection, versions, interdits) : **non trouvées**. Aucun logo à télécharger sur `/presse`.
- Favicon : `favicon.ico`, fichier d'origine du site (https://images.prismic.io/artefact3000/Z0bKJpbqstJ97zeF_favicon.ico, consulté le 12/12/2026 à 18 h 16), format ICO, 9 tailles de 16 à 256 px. Source S16.

## Composants relevés

| Composant | Description observée | Source |
|---|---|---|
| Bouton principal | 260 × 52 px, rayon 8 px, fond `--artefact-black`, texte `--artefact-white`, 14 px, capitales, graisse moyenne. Au survol, le texte passe en Salted, plus grand. Libellé « Toutes nos créations » | HTML de l'accueil |
| Bouton pilule | Contour 1 px `--artefact-white` sur fond sombre, rayon 70 px, marges 10 × 20 px. Au survol, fond blanc, texte noir, et passage en Salted. Libellés « Nous contacter », « Accepter », « Refuser » | HTML de l'accueil |
| Étiquette | Hauteur 30 px, marges 10 px, rayon 4 px, contour `#b9b9b9`, 12 px en capitales ; contour noir au survol. Exemples : « 360 », « Plateforme de marque » | page de campagne |
| Carte de campagne | Image (texte alternatif = titre), titre (H3), client sur sa propre ligne | `releve-texte.md` |
| Fiche de campagne | Client, titre, 3 à 4 paragraphes de récit, puis étiquettes (expertise, secteur) et année | page de campagne |
| Pied de page | Fond noir, signature en Salted, « Nous contacter », adresse en 12 px, liens, icônes de réseaux sociaux | HTML |
| Tableau | **Non trouvé** sur les pages relevées | — |

## Ton de voix

Voir `releve-texte.md` : la marque dit « nous » et ne tutoie jamais ; elle refuse l'emphase (« Nous nous méfions du faux, du superficiel, du grandiloquent ») ; l'idée qui revient est l'insight tiré du réel ; la signature est « Prompted by reality ». Confiance : observé (texte du site).

## Groupe Artefact (artefact.com)

Non relevé. Le site a renvoyé « 429 Trop de requêtes » à chaque lecture avec l'outil de lecture web (3 essais). `curl` n'est autorisé que vers artefact3000.com. Aucune charte du groupe n'est ressortie des recherches.
