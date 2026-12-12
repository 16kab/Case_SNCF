# Sources — Artefact 3000

Agent 2b · consultées le 12/12/2026, entre 14 h 34 et 14 h 50.
Classement : *officielle* (publiée par Artefact 3000 ou le groupe Artefact), *indirecte* (presse, site tiers), *observation* (relevé dans le code d'un site).

Les pages ont été lues avec l'outil de lecture web de Claude Code, qui renvoie le texte de la page converti, sans le code HTML ni les feuilles de style. Cet outil ne permettait donc de relever ni couleur ni police (voir « Limite d'outil » en bas) ; elles ont été relevées ensuite dans le code du site (S11, S15).

## Étape 1 — Identification

| # | Source | Type | Éditeur | Ce qu'elle établit |
|---|---|---|---|---|
| S1 | https://www.artefact3000.com/ | officielle | Artefact 3000 | Titre : « Artefact 3000, agence de création publicitaire à Paris ». Signature « Prompted by reality ». Adresse 19 rue Pierre Sémard, 75009 Paris. Comptes officiels liés depuis le pied de page (voir S2). Aucun lien vers le groupe Artefact, aucune mention légale lue. |
| S2 | Comptes liés depuis S1 : https://www.instagram.com/artefact_3000/ · https://x.com/artefact_3000 · https://www.tiktok.com/@artefact.3000 · https://www.linkedin.com/company/artefact3000/ | officielle (par lien depuis S1) | Artefact 3000 | Comptes officiels. Non ouverts. |
| S3 | https://studio.artefact3000.com/ | officielle | Artefact 3000 | Texte lu en entier : « Le Studio Digital by Artefact 3000 ». Le reste de la page est généré en JavaScript, donc illisible avec l'outil actuel. |
| S4 | https://www.cbnews.fr/node/55985 — « Artefact officialise son savoir faire créatif avec ATF 3000 », Amelle Nebia, 29/10/2020 | indirecte | CB News | « Après trois ans de développement dans le giron d'Artefact, le pôle création […] se dote d'une identité propre : Artefact 3000 (ou ATF3000). » Signature de l'époque : « Future Friendly ». Rien sur le logo ni sur l'identité visuelle. |
| S5 | https://www.cbnews.fr/node/76239 — « Studio Artefact 3000 se dote d'un site web design », Isadora Lorient, 26/04/2023 | indirecte | CB News | Parle du « Studio d'Artefact » et renvoie vers https://studio.artefact3000.com/. Le site met en avant des expériences numériques « accessibles », « comprises » et « utilisées par le plus grand nombre ». Ni le concepteur du site ni des éléments d'identité ne sont cités. |
| S6 | https://www.adsofbrands.net/en/news/artefact-3000-studio-releases-a-new-website-designed-for-adoption/4486 — 27/04/2023 | indirecte | Ads of Brands | « Studio Artefact 3000 was born within Artefact, a data marketing pioneer ». Équipe de plus de 20 personnes, plus de 50 clients. |
| S7 | https://www.artefact.com/news/artefact-3000-studio-releases-a-new-website-designed-for-adoption | officielle (groupe Artefact) | Artefact | Non lue : le site a répondu « 429 Trop de requêtes ». À relire si nécessaire. |
| S8 | URL du brief : https://studio3000.notion.site/… (`case/brief.md`) | observation | Artefact (auteur du case) | Le case est publié dans un espace Notion nommé « studio3000 ». Cela laisse penser que le case vient du Studio Digital plutôt que de l'agence de création. Ce n'est qu'un indice. |

Écartée : **Artefact Group** (Seattle, artefactgroup.com), une autre entreprise de design sans lien avec Artefact 3000. Elle est trouvée par la recherche « Artefact 3000 Artefact group studio product design ».

## Étape 2 — Charte ou éléments de marque publiés

| # | Source | Type | Résultat |
|---|---|---|---|
| S9 | https://www.artefact3000.com/presse | officielle | Liste de prix et d'articles de presse, avec un contact. **Ni kit presse, ni logo à télécharger, ni charte.** |
| — | Recherches web « Artefact 3000 identité visuelle charte graphique logo studio Artefact » et « artefact3000 site officiel studio Paris » | — | Aucune charte, aucun design system ni guide de marque public trouvé. Pas d'étude de cas d'agence sur l'identité d'Artefact 3000. Le studio a créé des identités pour ses clients, ce qui est hors sujet ici. |

**Conclusion de l'étape 2 : aucune charte publique d'Artefact 3000 n'a été trouvée.** La direction artistique ne pourra être qu'*observée* sur les sites officiels (étape 3), avec le niveau de confiance « observation seule ».

## Étape 3 — Relevé

| # | Source | Type | Ce qu'elle établit |
|---|---|---|---|
| S10 | https://www.artefact3000.com/expertises · https://www.artefact3000.com/secteurs (et S1), lues vers 15 h | officielle (texte) | Ton, structure des pages, vocabulaire, motifs des cartes : voir `releve-texte.md`. |
| S11 | Code du site de l'agence, téléchargé avec `curl` entre 14 h 39 et 14 h 41 (autorisé par Alexis) : `/_next/static/css/d61339be3ab61088.css`, `/_next/static/css/1833d3c33c9d4867.css`, HTML de `/`, `/campagnes`, `/campagnes/tf1-le-streaming-qui-fait-du-bien`, `/contact`, `/presse`, `/expertises`, 34 scripts `/_next/static/chunks/` | observation | Couleurs déclarées `--artefact-black/white/red`, polices, échelle typographique, rayons, espacements, composants : voir `referentiel.md`. |
| S12 | Métadonnées des fichiers de police servis par le site (`/_next/static/media/…`) | observation | Neue Montreal : Pangram Pangram Foundry. Salted, Salted Pieces, Salted Sweet : PintassilgoPrints, 2018. Les fichiers n'ont été lus que pour ces mentions ; ils ne sont pas réutilisés. |
| S13 | https://pangrampangram.com/faq | officielle (fonderie) | Conditions de la version d'essai de Neue Montreal et types de licence. |
| S14 | https://www.pintassilgoprints.com/fonts/salted/ | officielle (fonderie) | Salted est payante (licences web, application, poste de travail), sans version d'essai mentionnée. |
| S15 | Code du site, second relevé vers 15 h 23 : `/sitemap.xml`, HTML de `/agence`, scripts `/_next/static/chunks/` (dont 6102-…, layout-…, page-e3247…, 2017-…) | observation | Pages, gabarits, grille, animations, usages de Salted : voir `construction-du-site.md`. |
| S16 | https://images.prismic.io/artefact3000/Z0bKJpbqstJ97zeF_favicon.ico (balise `rel="icon"` de https://artefact3000.com/, relevée le 12/12/2026 à 18 h 02 ; fichier téléchargé à 18 h 16, sans les paramètres `?auto=format,compress`) | officielle | Favicon → `favicon.ico` : format ICO, 9 tailles (16, 24, 32, 48, 64, 72, 96, 128 px en BMP, 256 px en PNG), 193 490 octets. |
| — | https://pangrampangram.com/products/Neue-Montreal · https://www.myfonts.com/collections/salted-font-pintassilgo-prints · https://www.artefact.com/ (3 pages) | — | Non lues : réponse « 429 Trop de requêtes ». |

**Décision d'Alexis, 12/12/2026** : DA de l'**agence** (www.artefact3000.com) ; `curl` autorisé vers artefact3000.com ; continuer à chercher une DA plus complète (Artefact 3000 ou groupe Artefact).

## Limite d'outil (levée pour artefact3000.com)

L'étape 3 demande de relever les couleurs, les polices et les espacements dans le code. L'outil de lecture web ne renvoie pas le code. Le téléchargement direct des pages (`curl`) a été refusé par le contrôle automatique des permissions de Claude Code. Il faut l'un des deux accès suivants : autoriser `curl` vers artefact3000.com, ou utiliser un navigateur piloté (extension Chrome ou navigateur intégré). Le site du Studio (S3), rendu en JavaScript, n'est lisible que dans un navigateur.
