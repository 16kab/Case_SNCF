# Zones grises — Artefact 3000

Agent 2b · 12/12/2026. Rien n'est tranché par l'agent : chaque point décrit des options pour Alexis.

## Décisions d'Alexis (12/12/2026)

- **Typographie** : une seule police, PP Neue Montreal (« c'est un document d'audit qu'on va rendre donc on n'utilise qu'une typo classique »). Salted est écartée.
- **Logo** : réutilisé (« on peut le réutiliser vu que c'est un exercice pour cette entreprise »).
- **Fichiers de police** : un premier lot venant de cufonfonts.com, un site tiers, a été écarté au profit des fichiers d'essai officiels, fournis par Alexis : `PP_Neue_Montreal_-_Free_for_Personal_Use_v3.0.zip`. Contrôle de l'agent : version 2.700, copyright Pangram Pangram Foundry, graisses 100, 300, 350 (Text Book), 400, 600 et 800, chacune avec son italique. Les graisses 300 et 800 du site sont présentes ; 450 n'y est pas (350 ou 400 au plus près).
- **Licence de ces fichiers** (`EULA-PangramPangram-FreeForPersonalUse-MAY2021.pdf`, fourni dans le zip) :
  - 2.1 : usage personnel sans gain financier, et sans usage « on a publicly available platform such as a website ».
  - 2.4 : intégration permise dans un PDF, mais pas du jeu de caractères complet.
  - 2.6 (ii) : interdiction de « Uploading […] the Fonts on the internet ».
  - **Conséquence : les fichiers ne peuvent pas être mis sur Vercel**, et ne doivent donc pas entrer dans le dépôt, qui est déployé depuis sa racine. Le mode d'intégration est soumis à Alexis.
- **Rouge** : non utilisé (Alexis : « on n'utilise pas le rouge »).
- **Périmètre** : l'agence seule, pas de relevé du groupe Artefact (Alexis : « on se tient à l'agence »).

## 1. Se référer au studio sans se faire passer pour lui

| Point | Ce que disent les sources | Options |
|---|---|---|
| Logo Artefact 3000 | Aucune règle d'usage publiée, aucun logo à télécharger (`/presse`). Le SVG est intégré au code du site. | (a) Ne pas l'afficher : nommer le studio en texte (« rendu pour Artefact 3000 »). (b) L'afficher une fois, en mention du destinataire, avec un lien vers le site. (c) Le reprendre en en-tête, ce qui risque de faire croire à une publication du studio (contraire à la fiche 2b). |
| Signature « Prompted by reality » | Signature commerciale du studio | (a) Ne pas la reprendre. (b) La citer entre guillemets, attribuée au studio. |
| Mention d'auteur | La fiche 2b impose des rendus signés Alexis | Formule à choisir : « Case réalisé par Alexis pour Artefact 3000 — document non officiel » ou une variante. |

## 2. Polices sous licence payante

Les deux polices du site sont payantes (voir `referentiel.md`). Les fichiers servis par le site ne doivent pas être réutilisés : ils sont protégés (« All rights reserved »).

| Police | Options |
|---|---|
| PP Neue Montreal | (a) Version d'essai gratuite, téléchargée par Alexis auprès de Pangram Pangram : la FAQ admet les « client pitches » et le portfolio « (PDF, print or web!) », mais exige une licence web pour tout site où la police est intégrée. Un site Vercel de rendus tombe entre les deux : **à trancher**. (b) Le repli du site lui-même, Arial avec les corrections de métrique relevées : c'est le seul repli sourcé. (c) Une grotesque libre proche ; aucune n'est encore sourcée, il faudrait la chercher et justifier ce choix. |
| Salted (manuscrite) | Payante, sans version d'essai. (a) Pas de manuscrite dans les rendus. (b) Repli Arial, comme le site, mais le côté manuscrit disparaît. (c) Une manuscrite libre, à chercher et à justifier. |

## 3. Ce que la DA ne dit pas pour un site de rendus

L'audit doit tenir en deux pages A4 à l'impression.

| Besoin | Ce que montre le site | Options |
|---|---|---|
| Rouge `--artefact-red` (`#fe0135`) | Déclaré mais jamais utilisé ; contraste 3,79:1 sur fond clair, sous le seuil AA du texte courant | (a) Ne pas l'utiliser, comme le site. (b) L'utiliser seulement en gros texte ou en élément graphique (seuil 3:1). (c) Se servir du rouge foncé `#a30000` (7,81:1), qui est observé mais n'est pas une couleur nommée par la marque. |
| Priorité et gravité des problèmes de l'audit | Aucune couleur de statut ; le site est en noir et blanc cassé | (a) Hiérarchie par la typographie et les étiquettes seules. (b) Rouge pour « critique » uniquement, sous les conditions ci-dessus. |
| Tableaux | Aucun tableau sur le site | Filets, alignements et densité restent à définir avec l'agent 6. |
| Corps de texte long | Texte courant à 16 / 28 px ; paragraphes de campagne courts | Taille et interlignage pour l'impression A4 : à définir. |
| Impression | Pas de feuille de style d'impression relevée | Marges, sauts de page et rendu du fond `#fbf9f5` à l'impression (fond blanc ou non) : à définir. |
| Mise en page | Pas de grille déclarée ; largeurs de 320 à 1 084 px | Colonne de lecture à fixer. |

## 4. Groupe Artefact

Le site artefact.com n'a pas pu être lu (« 429 Trop de requêtes »). Options : (a) s'en tenir à l'agence, conformément à la décision d'Alexis ; (b) autoriser `curl` vers artefact.com pour un relevé de comparaison.
