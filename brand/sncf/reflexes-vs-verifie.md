# Ce que le modèle croyait, ce que disent les sources

Agent 2a, 12/12/2026. On confronte chaque ligne de `00-reflexes.md` (écrit à 14 h 35, avant toute recherche) à `sources.md` et `referentiel.md`.

Verdicts :
- **juste** : la source le confirme ;
- **à moitié** : vrai dans les grandes lignes, faux sur la nuance ou le rôle ;
- **faux** : la source contredit ;
- **invérifiable** : aucune source trouvée dans un sens ou dans l'autre.

## Couleurs

| Ce que je croyais | Ce que disent les sources | Écart |
|---|---|---|
| Couleur signature « carmillon », `#A1006B` | Aucune source lue ne nomme « carmillon » ni ne donne ce code (absent des tokens des quatre déclinaisons et du code source WCS). La couleur primaire de « SNCF Groupe » dans WCS est un **bleu `#003865`**. | **faux** sur la couleur principale ; « carmillon » est invérifiable |
| Le logo récent est en dégradé, du violet au carmillon ou au rouge | Le fichier du logo dans WCS est en dégradé : `#822266`, `#AF1173`, `#DC0E0E` | **juste** sur le principe, **faux** sur les codes |
| Bleu clair numérique `#0088CE` | C'était `--wcs-blue` jusqu'à WCS 5.0.0 (02/05/2024, `CHANGELOG.md`), remplacé par `#0074af` « for accessibility reasons (contrasts) ». Il n'est plus dans les tokens actuels. | **périmé** : le modèle ressort une valeur abandonnée pour cause d'accessibilité |
| Violet / prune `#6E1E78` | Absent. La couleur violette de WCS est `parme.500` `#6558b1`, primaire de la déclinaison « holding », pas de « groupe ». | **faux** |
| Vert anis `#82BE00` | Absent. Le vert de WCS va de `#f7fbfa` à `#11392a` (succès : `#00b388`, `#008566`). | **faux** |
| Jaune `#FFB612` | Absent. L'ambre d'avertissement est `#daaa00`. | **faux** |
| Orange `#E05206` | Absent. L'orange de WCS est `#dc582a` (`orange.500`), sans rôle sémantique dans « groupe ». | **faux** |
| Turquoise `#00A1A2` | Absent de toutes les déclinaisons. | **faux** |
| Gris anthracite `#4D4F53` pour le texte | Présent : `neutral.700`, rôle `text.secondary` (paragraphes). Le texte principal est `#333333`. | **à moitié** : bonne valeur, mauvais rôle |

## Typographie

| Ce que je croyais | Ce que disent les sources | Écart |
|---|---|---|
| Police propriétaire « Achemine » | Aucune source officielle ne la cite. Seul un site tiers non officiel (écarté) l'évoque. | **invérifiable** |
| « Avenir » en communication et sur le web | Monotype : « SNCF chose Avenir as its corporate typeface » ; WCS : `--wcs-font-sans-serif: Avenir, …` | **juste**, mais je la croyais secondaire alors que c'est la police de marque |
| Repli sur Arial ou Helvetica | WCS déclare `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` | **à moitié** |
| Police propriétaire, non libre | Avenir est une police commerciale Monotype ; WCS en publie pourtant les fichiers, sans licence explicite | **juste** sur le fond ; la situation réelle est plus ambiguë |

## Logo

| Ce que je croyais | Ce que disent les sources | Écart |
|---|---|---|
| Logotype « SNCF » en capitales, refondu en 2005 | La source officielle parle de « la forme de notre logo, une motrice de train ». Aucune source lue ne date le logo actuel. | **invérifiable** sur la date ; « une motrice de train » m'était inconnu |
| Créé par l'agence Carré Noir (2005) | Seule une source de recherche non retenue le dit. L'identité de 2023 est de Landor & Fitch (CB News). | **invérifiable** pour 2005 ; ignorait Landor & Fitch |
| Usage interdit sans autorisation dans un exercice fictif | Aucune règle publique ; la charte est réservée aux employés | **invérifiable** |

## Formes et iconographie

| Ce que je croyais | Ce que disent les sources | Écart |
|---|---|---|
| Coins arrondis | Rayon de base 10 px dans « groupe » (4 px en « réseau » et « holding », 12 px en « voyageurs ») | **juste**, et chiffré maintenant |
| Une famille d'icônes propre au groupe | Une police d'icônes « SNCF » existe dans WCS, à côté de Material Icons | **juste** |
| Courbes évoquant les rails | Non trouvé. Pour RLE, une source tierce de 2021 parle de rails formant une flèche. | **invérifiable** pour SNCF |
| (rien dit sur les ombres) | « Elevation is deprecated in the new design system » | ignoré par le modèle |

## Ton de voix

| Ce que je croyais | Ce que disent les sources | Écart |
|---|---|---|
| Vouvoiement, ton chaleureux | Non trouvé | **invérifiable** |
| Signatures « À nous de vous faire préférer le train », « SNCF, c'est possible » | Non trouvé | **invérifiable** |

## Outils numériques et accessibilité

| Ce que je croyais | Ce que disent les sources | Écart |
|---|---|---|
| Un design system en composants web, « WCS » | WCS existe : SNCF, licence MIT, version 7.8.0 | **juste** |
| SNCF Réseau a son propre design system | C'est une déclinaison (thème) de WCS, avec sa propre palette | **à moitié** |
| Conformité RGAA obligatoire | Pacte RGAA signé en 2016, niveau AA des WCAG 2.0 au minimum (Bootstrap Métier) | **juste** sur l'engagement |

## Ce que le modèle ne savait pas du tout

- Que l'identité est **éclatée par société** (Groupe, Gares & Connexions, Réseau, Voyageurs, RLE), chacune avec sa charte réservée aux employés.
- Que le fret n'est plus « Fret SNCF » depuis le 01/01/2025, mais Hexafret, dans RLE.
- Qu'il existe un kit SNCF pensé pour les outils métier internes (Bootstrap Métier), abandonné en 2019.

## Ce que ça dit

- Le modèle croyait connaître 8 codes couleur :
  - un seul (`#4D4F53`) existe dans les tokens actuels, et dans un autre rôle ;
  - un autre (`#0088CE`) est une valeur **abandonnée pour défaut de contraste**, à WCS 5.0.0, datée du 02/05/2024 dans `CHANGELOG.md` (corrigé le 12/12/2026 : la première version de ce fichier disait « en 2019 », sans source) ;
  - les six autres n'apparaissent ni dans les tokens des quatre déclinaisons ni dans le code source de WCS (recherche du 12/12/2026).
- Le modèle aurait donc produit une page violet et rouge, avec des codes inventés, et sans doute pas conforme au niveau AA.
- La couleur primaire réelle de « SNCF Groupe » dans son design system, un bleu marine, n'apparaissait **nulle part** dans les réflexes.
