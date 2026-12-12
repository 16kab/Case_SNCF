# Zones grises — Artefact 3000

Agent 2b · 12/12/2026. Rien n'est tranché par l'agent. Tous les points sont désormais tranchés par Alexis : ses décisions sont en tête ; les tableaux qui suivent gardent les options telles qu'elles lui ont été présentées, avec la décision prise en regard.

## Décisions d'Alexis (12/12/2026)

- **Typographie** : PP Neue Montreal pour tout le texte, et Salted en accent seulement (survol des boutons, page courante du menu ; D-043, D-046, D-062). Historique : Alexis avait d'abord retenu une seule police et écarté Salted (D-031, « c'est un document d'audit qu'on va rendre donc on n'utilise qu'une typo classique ») ; il l'a réintroduite ensuite (voir plus bas).
- **Logo** : réutilisé (« on peut le réutiliser vu que c'est un exercice pour cette entreprise »).
- **Fichiers de police** : un premier lot venant de cufonfonts.com, un site tiers, a été écarté au profit des fichiers d'essai officiels, fournis par Alexis : `PP_Neue_Montreal_-_Free_for_Personal_Use_v3.0.zip`. Contrôle de l'agent : version 2.700, copyright Pangram Pangram Foundry, graisses 100, 300, 350 (Text Book), 400, 600 et 800, chacune avec son italique. Les graisses 300 et 800 du site sont présentes ; 450 n'y est pas (350 ou 400 au plus près).
- **Licence de ces fichiers** (`EULA-PangramPangram-FreeForPersonalUse-MAY2021.pdf`, fourni dans le zip) :
  - 2.1 : usage personnel sans gain financier, et sans usage « on a publicly available platform such as a website ».
  - 2.4 : intégration permise dans un PDF, mais pas du jeu de caractères complet.
  - 2.6 (ii) : interdiction de « Uploading […] the Fonts on the internet ».
  - L'agent a présenté trois options : police installée seulement (`local()`), licence web, ou Arial partout. Il recommandait la première.
  - **Décision d'Alexis : servir la police sur le site** (« non non, tu vas la mettre sur le site, c'est pas grave il ne sera pas divulgué en ligne dans tous les cas »). Appui : la FAQ Pangram Pangram admet le portfolio « (PDF, print or web!) » et les « client pitches » en usage personnel. **Écart assumé** avec l'EULA d'essai (2.1 et 2.6 ii). Fichiers servis : `polices/PPNeueMontreal-{Light,Regular,Italic,Semibold,Extrabold}.otf` ; l'EULA n'est pas copiée dans le projet.
  - **Tranché le 12/12/2026 (D-035, transmis par le Pilote)** : option b, les fichiers sont **servis par le site Vercel et restent hors du dépôt git public**. `.vercelignore` ne les écarte plus ; `.gitignore` les écarte toujours. Déploiement par la CLI depuis le poste. Mots d'Alexis : « on fait le b, on est dans un cadre d'exercice pour une embauche, et je dois me faire passer pour un salarié de artefact qui bosse avec la sncf ». **Écart de licence, tel quel** : l'EULA d'essai interdit l'usage « on a publicly available platform such as a website » (2.1) et le dépôt des fichiers « on the internet » (2.6 ii). Servir les fichiers sur une adresse Vercel publique les met en ligne. Décision prise par Alexis en connaissant cet écart.
  - Historique : mise en ligne d'abord suspendue par le Pilote (12/12/2026, 15 h 08), en attendant la confirmation d'Alexis. Le Pilote garde son filtre (`.gitignore`, `.vercelignore`). Raison : le dépôt GitHub est public (D-024, D-027) et le site Vercel aura une adresse publique. Pousser les fichiers les publierait durablement, historique git compris, ce qui ne correspond pas à la raison donnée (« il ne sera pas divulgué en ligne »). D'ici là, les fichiers restent en local, hors du dépôt, et `tokens.css` passe par `local()`, puis les fichiers, puis Arial corrigé : il fonctionne dans les deux cas.
- **Salted réintroduite** (12/12/2026, via le Pilote ; remplace « Salted écartée » de D-031). Mots d'Alexis : « je t'ai finalement mis salted parce que j'ai vu que dans les boutons c'est la police en hover ».
  - Fichier `polices/salted.ttf` : **fourni par Alexis, origine non vérifiée**. Ce n'est pas le fichier servi par le site (empreintes différentes).
  - Contrôle de l'agent :
    - « By PintassilgoPrints, 2018. All rights reserved. », version 1.000, graisse 400 ;
    - fsType 4, soit intégration limitée à l'aperçu et à l'impression ;
    - 434 caractères, accents français complets (àâçéèêëîïôœùûüÿ, majuscules, « », ’, €).
  - **Écart de licence, tel quel** : Salted est une police payante (licences web, application, poste de travail), sans version d'essai selon la page de la fonderie (https://www.pintassilgoprints.com/fonts/salted/). Même régime que D-035 : fichier ignoré par git, servi par le site.
  - Usage limité à celui du site (`construction-du-site.md` § 4).
- **Posture des rendus** (12/12/2026, via le Pilote) : « go pour b mais le poste c'est UX/AI Designer ». Signature « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne visible « Case de recrutement, document non officiel ».
- **Rouge** : non utilisé (Alexis : « on n'utilise pas le rouge »).
- **Périmètre** : l'agence seule, pas de relevé du groupe Artefact (Alexis : « on se tient à l'agence »).

## 1. Se référer à l'agence sans se faire passer pour elle

Tranché (D-043) : logo repris en en-tête (option c), signature « Alexis, UX/AI Designer — Artefact 3000 » et ligne visible « Case de recrutement, document non officiel ». La signature « Prompted by reality » n'a pas fait l'objet d'une décision : elle n'est pas reprise.

| Point | Ce que disent les sources | Options |
|---|---|---|
| Logo Artefact 3000 | Aucune règle d'usage publiée, aucun logo à télécharger (`/presse`). Le SVG est intégré au code du site. | (a) Ne pas l'afficher : nommer le studio en texte (« rendu pour Artefact 3000 »). (b) L'afficher une fois, en mention du destinataire, avec un lien vers le site. (c) Le reprendre en en-tête, ce qui risque de faire croire à une publication du studio (contraire à la fiche 2b). |
| Signature « Prompted by reality » | Signature commerciale du studio | (a) Ne pas la reprendre. (b) La citer entre guillemets, attribuée au studio. |
| Mention d'auteur | La fiche 2b impose des rendus signés Alexis | Formule à choisir : « Case réalisé par Alexis pour Artefact 3000 — document non officiel » ou une variante. |

## 2. Polices sous licence payante

Tranché : PP Neue Montreal en version d'essai (D-035) ; Salted à partir d'un fichier fourni par Alexis, en accent seulement (D-043, D-046, D-062). Les options ci-dessous sont celles présentées avant ces décisions.

Les deux polices du site sont payantes (voir `referentiel.md`). Les fichiers servis par le site ne doivent pas être réutilisés : ils sont protégés (« All rights reserved »).

| Police | Options |
|---|---|
| PP Neue Montreal | (a) Version d'essai gratuite, téléchargée par Alexis auprès de Pangram Pangram : la FAQ admet les « client pitches » et le portfolio « (PDF, print or web!) », mais exige une licence web pour tout site où la police est intégrée. Un site Vercel de rendus tombe entre les deux. **Tranché** : (a), fichiers servis par le site, hors du dépôt git (D-035), écart de licence assumé. (b) Le repli du site lui-même, Arial avec les corrections de métrique relevées : c'est le seul repli sourcé. (c) Une grotesque libre proche ; aucune n'est encore sourcée, il faudrait la chercher et justifier ce choix. |
| Salted (manuscrite) | Payante, sans version d'essai. (a) Pas de manuscrite dans les rendus. (b) Repli Arial, comme le site, mais le côté manuscrit disparaît. (c) Une manuscrite libre, à chercher et à justifier. |

## 3. Ce que la DA ne dit pas pour un site de rendus

Tranché : rouge non utilisé (option a) ; les autres besoins ont été proposés par l'agent 6 (D-046) et sa forme d'audit validée par Alexis (D-055 : étiquettes de gravité sans couleur, corps à 9 pt à l'impression). Gravités retenues dans l'audit : « bloquant, majeur, mineur, constat » ; impression sur fond blanc (`rendus/rendus.css`). Le détail est dans `rendus/RAPPORT.md`.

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

Le site artefact.com n'a pas pu être lu (« 429 Trop de requêtes »). Tranché : (a), l'agence seule (D-029). Options présentées : (a) s'en tenir à l'agence, conformément à la décision d'Alexis ; (b) autoriser `curl` vers artefact.com pour un relevé de comparaison.
