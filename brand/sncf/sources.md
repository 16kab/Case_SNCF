# Sources de la marque SNCF

Agent 2a, 12/12/2026. Recherche faite **après** l'écriture de `00-reflexes.md`.

Les pages web ont été lues par des sous-agents de lecture web, qui ont rapporté des citations et des valeurs. À la première recherche (juste après le témoin de 14 h 35), les valeurs de WCS venaient de leur rapport, avec la fin du fichier sémantique résumée par l'outil.

**Mise à jour du 12/12/2026, après la première recherche** : toutes les valeurs de WCS retenues dans `referentiel.md` ont été relues par moi sur les fichiers bruts (les huit fichiers JSON des quatre déclinaisons téléchargés, aplatis et résolus par script, puis une copie du dépôt pour le code des composants). Aucune valeur du référentiel ne repose sur le seul rapport d'un sous-agent. Restent de la parole de sous-agents : les **citations** des pages web (S2, S3, S5, S7) et le relevé de `releve-sites-elargi.md`, non retenu.

Types :
- *officielle* : publiée par SNCF ;
- *indirecte* : presse, éditeur tiers ;
- *observation* : valeur relevée dans le code d'un site SNCF en ligne.

État de validation : à la première recherche, aucune source n'était retenue. **Depuis le 12/12/2026 (D-053, puis D-060)** : S4, WCS déclinaison « SNCF Groupe », est la source de la marque ; S4 bis prouve qu'elle vient de SNCF ; S3 et S5 recoupent la police et l'engagement d'accessibilité. S7 (RLE) a été relevée puis non retenue.

---

## Niveau 1 : une charte graphique ou un guide de marque publié par SNCF

**Ce que ce niveau a donné : pas de charte publique.**

### S1. Groupe SNCF, page « Identités de marque »

| | |
|---|---|
| URL | https://www.groupe-sncf.com/en/group/brand-identities (version française essayée : https://www.groupe-sncf.com/fr/groupe/identites-de-marque) |
| Consultée | 12/12/2026 |
| Éditeur | Groupe SNCF |
| Type | officielle |
| Accès | **Refusé (HTTP 403)** aux deux adresses : le serveur bloque la lecture automatisée. Aucune valeur n'a pu en être tirée directement. |
| Ce qu'elle établit | D'après l'extrait du moteur de recherche (non lu en entier) : chaque société du groupe a désormais sa propre identité visuelle, avec son univers de marque, sa photothèque et sa charte, qui n'est pas publique (« proprietary brand guidelines »). |

Alexis l'a ouverte dans son navigateur le 12/12/2026 et en a fourni une capture d'écran. Sur cette capture :
- l'identité Groupe « s'appuie sur un élément iconique de notre ADN : la forme de notre logo, une motrice de train » ;
- la page présente cinq identités, chacune avec son bouton : Groupe SNCF, SNCF Gares & Connexions, SNCF Réseau, SNCF Voyageurs, Rail Logistics Europe ;
- Rail Logistics Europe « déploie sa nouvelle plateforme de marque et de nouvelles identités, mettant en avant les spécificités et complémentarités de ses 6 sociétés » ;
- les chartes derrière ces boutons demandent un compte d'employé SNCF. Alexis n'y a pas accès non plus.

### S7. Rail Logistics Europe, site du groupe

| | |
|---|---|
| URL | https://rle-group.com/ ; https://rle-group.com/fr/nos-actualites/presse ; https://rle-group.com/en/rail-logistics-europe-formalizes-creation-two-new-companies |
| Consultée | 12/12/2026 |
| Éditeur | Rail Logistics Europe (groupe SNCF) |
| Type | officielle |
| Ce qu'elle établit | RLE réunit une holding et six sociétés : Hexafret, Captrain, Forwardis, Naviland Cargo, VIIA, Technis. Signature : « Committed together: We care, We connect, We deliver ». **Aucune charte, aucun kit de logo, aucune couleur chiffrée, aucune police** dans le *texte* des pages lues. Le seul élément graphique trouvé est un fichier image du logo Hexafret dans un communiqué. Le *code* du site, relevé ensuite (niveau 3, `releve-sites.md`), donne en revanche des couleurs (vert `#00894f`, `#005b35`…) et la police Avenir : valeurs observées, non retenues (D-053). |

Sources indirectes non lues en entier :
- VIIA a changé d'identité « in the RLE group colors » (https://viia.com/en/viias-blog/viia-changed-its-visual-identity-in-the-rle-group-colors) ;
- Captrain a fait de même (railmarket.com).
Elles montrent qu'il existe une palette commune au groupe RLE, sans la chiffrer.

### S2. CB News, « Une nouvelle identité corporate pour la SNCF »

| | |
|---|---|
| URL | https://www.cbnews.fr/marques/nouvelle-identite-corporate-sncf (lue via https://www.cbnews.fr/node/77263) |
| Consultée | 12/12/2026 ; article du 14/06/2023 |
| Éditeur | CB News (presse spécialisée) |
| Type | indirecte |
| Ce qu'elle établit | Nouvelle identité corporate créée par Landor & Fitch ; « Le lancement a été fait en interne en mars 2023 » ; la forme du logo « devient alors le point de départ de la nouvelle identité "colorée, flexible, ludique et dynamique" ». Aucune couleur chiffrée, aucune police. |

### S3. Monotype, étude de cas SNCF

| | |
|---|---|
| URL | https://enterprise.monotype.com/resources/case-studies/sncf |
| Consultée | 12/12/2026 ; date de publication non indiquée |
| Éditeur | Monotype (fournisseur de la police) |
| Type | indirecte (l'éditeur de la police parle de son client) |
| Ce qu'elle établit | « Working with Monotype, SNCF chose Avenir as its corporate typeface. » Avenir, d'Adrian Frutiger (1988). Usage : « all customer touchpoints, including on the interior of SNCF trains », déployée « on more than 22,000 workstations ». Cite le site de design corporate SNCF : « [Avenir] is simple, round and easy to read. » Rien sur une licence hors SNCF. |

### Sources trouvées et écartées d'office

| Source | Raison |
|---|---|
| madegooddesigns.com (« SNCF brand guidelines », « What font does SNCF use ») | Site tiers qui se dit lui-même « interprétation non officielle » ; contredit Monotype sur la police. |
| brandfetch.com, logo.dev | Agrégateurs automatiques de logos et de couleurs, sans source. |
| lareclame.fr (article Landor & Fitch, 2023) | Accès refusé (HTTP 403). |

---

## Niveau 2 : un design system ou des outils SNCF pour les produits numériques

**Ce que ce niveau a donné : un design system officiel, public, en licence MIT, avec des tokens chiffrés (WCS), et un ancien kit pour les outils métier, abandonné.**

### S4. WCS, Web Components SNCF (design system du groupe)

| | |
|---|---|
| URL | Documentation : https://wcs.dev.sncf (application Storybook, illisible sans navigateur). Code : https://github.com/SNCFdevelopers/wcs (miroir de https://gitlab.com/SNCF/wcs/) |
| Fichiers lus | `design-tokens/tokens/sncf-groupe-primitive.json`, `design-tokens/tokens/sncf-groupe-semantic.json`, `package.json`, `LICENSE`, `CHANGELOG.md`, `README.md` (branche develop) |
| Consultée | 12/12/2026 ; branche develop en version 7.8.0, dernier commit du 17/09/2026. Dernière version publiée sur npm : 7.8.1, du 22/09/2026, aux tokens identiques (`releve-sites.md`, « Double vérification ») |
| Éditeur | SNCF (« Copyright (c) 2023 SNCF », licence MIT) |
| Type | officielle |
| Ce qu'elle établit | « This project is the web component implementation of the SNCF design system. » Des tokens chiffrés, en quatre déclinaisons : `sncf-groupe`, `sncf-voyageurs`, `sncf-holding`, `sncf-reseau`. À la première recherche, seule la déclinaison `sncf-groupe` avait été lue ; les huit fichiers des quatre déclinaisons ont ensuite été téléchargés et comparés (`comparaison-declinaisons-wcs.md`). |

Ce qu'on y trouve (déclinaison `sncf-groupe`) :
- couleur primaire `bleu.700` = `#003865`, avec une gamme de bleus de 100 à 900 ;
- couleurs de statut nommées : succès (`vert`), avertissement (`ambre`), critique (`critical`, décrit « Rouge Feu »), information (bleus) ;
- un rouge de marque `rouge.400` = `#d52b1e`, hors statuts ;
- des gris de 0 à 1000, et les rôles de texte primaire, secondaire et tertiaire ;
- espacements sur une base de 8 px, rayon de base 10 px, bordures de 1, 2 et 4 px ; pas d'ombre trouvée ;
- échelle de tailles de 10 à 72 px, titres de 42 à 18 px, texte de base 16 px ;
- une seule police nommée, dans le journal des versions 7.0.0 : « add `Avenir Heavy` font (weight 800) ». À la première recherche, aucun repli ni licence trouvés. Depuis : la pile de repli est relevée dans `src/style/global.scss`, ligne 9 (`referentiel.md`, section 2) ; la licence de la police reste introuvable ;
- accessibilité : aucun niveau RGAA ou WCAG déclaré dans les fichiers lus. Le journal note en 5.0.0 un bleu passé de `#0088ce` à `#0074af` « for accessibility reasons (contrasts) ».

Icône d'onglet : https://wcs.dev.sncf/sncf-logo.png, déclarée comme icône par la page d'accueil du site de documentation WCS. Consultée le 12/12/2026 à 18 h 17, par requête simple. PNG, 129 × 129 px, 9 084 octets, identique à `stories/assets/images/sncf-logo.png` du dépôt. Rangée dans `logo/icone-onglet-sncf.png`. C'est l'icône du site de documentation, pas celle de groupe-sncf.com (403). L'autre icône déclarée par ce site, `favicon.svg`, est l'icône par défaut de Storybook, écartée.

Limites :
- à la première recherche, la fin du fichier sémantique avait été résumée par l'outil, pas recopiée. **Levé le 12/12/2026** : fichier brut retéléchargé et relu par script, rôles de texte et espacements compris ;
- les pages de documentation (fondations, typographie, accessibilité) n'ont pas pu être lues.

#### S4 bis. Qui publie WCS : preuve par le domaine

| | |
|---|---|
| URL | https://rdap.iana.org/domain/sncf et https://www.iana.org/domains/root/db/sncf.html |
| Consultée | 12/12/2026 |
| Éditeur | IANA, l'autorité qui gère les extensions de premier niveau |
| Type | officielle (registre mondial des domaines) |
| Ce qu'elle établit | L'extension `.sncf` est une extension de marque. Titulaire (« registrant ») : **« Société Nationale SNCF »** ; contact administratif : « Domain Name MANAGER », SNCF ; contact technique : AFNIC. Enregistrée le 08/05/2015. Seule SNCF peut donc créer un nom en `.sncf` : la documentation `wcs.dev.sncf` est servie sous un domaine que SNCF contrôle. |

Cette preuve est plus forte que les champs déclaratifs du code, que n'importe qui peut écrire : « Copyright (c) 2023 SNCF » (`LICENSE`), `"author": "SNCF"` (`package.json`), dépôt `gitlab.com/SNCF/wcs`.

### S5. Bootstrap SNCF Métier (kit pour les outils métier, abandonné)

| | |
|---|---|
| URL | https://designmetier-bootstrap.sncf.fr/ ; code : https://github.com/SNCFdevelopers/bootstrap-sncf |
| Pages lues | accueil, introduction, téléchargement, accessibilité, licence, versions, couleurs, typographie |
| Consultée | 12/12/2026 ; dernière version v4.3.1 r5 du 15/11/2019 |
| Éditeur | Fab Design SNCF, Digital SNCF (contact design.fab@sncf.fr) |
| Type | officielle, **abandonnée** : « ⚠ This project is not supported anymore, and is deprecated ⚠ » |
| Ce qu'elle établit | Elle s'adresse exactement à notre cas : « you want to create an internal interface, dedicated to the production, and with no purpose of communication ? You are in the right place! ». Pour la communication et les clients, elle renvoie à une variante « Bootstrap Communication » (https://design-bootstrap.sncf.fr). |

Ce qu'on y trouve :
- une liste de composants : alertes, badges, boutons, cartes, graphiques, formulaires, tableaux, chips, barre de recherche… Les pages tableaux, formulaires et icônes n'ont pas été lues ;
- accessibilité : « In 2016, SNCF signed a pact that aims to enforce commitments arising from the RGAA standard. » et « The pact is based on minimum compliance with the "AA" compliance level of WCAG 2.0. » ; « Most of the colors… meet the contrast requirements for the WCAG "AA" level » (« Most », pas « all ») ;
- couleurs : des noms de classes seulement (primary, success, danger…), **aucun code hexadécimal** dans les pages lues ;
- typographie : aucun nom de police dans les pages lues.

---

## Contexte : l'entité fret

### S6. Groupe SNCF, « With Hexafret and Technis, a new beginning for freight at SNCF »

| | |
|---|---|
| URL | https://www.groupe-sncf.com/en/group/about-us/companies/rle/new-companies-hexafret-technis (connue par le moteur de recherche, non lue en entier) |
| Consultée | 12/12/2026 |
| Type | officielle |
| Ce qu'elle établit | Fret SNCF a cessé son activité le 01/01/2025 ; le fret est repris par Hexafret (transport) et Technis (maintenance), au sein de Rail Logistics Europe (RLE). |

Conséquence : l'« entité fret du groupe SNCF » du brief existe aujourd'hui sous le nom Hexafret, avec sa propre marque. Aucune déclinaison WCS « fret » ou « RLE » n'a été trouvée.

---

## Niveau 3 : relevé dans le code de sites SNCF

À la première recherche : pas commencé. **Fait ensuite le 12/12/2026, à la demande d'Alexis** (Bootstrap Métier jugé trop daté) : huit sites lus sur 26 essayés, les autres refusent la lecture automatisée (403, protections anti-robot, non contournées). Détail : `releve-sites.md` et `releve-sites-elargi.md`. Résultat : aucune constante commune ; rle-group.com relevé en entier, non retenu (D-053) ; un seul site à la marque SNCF hors WCS lu, SNCF Open Data. Le bleu `#003865` n'a été vu sur aucun des sites lus.

---

## Droits : premiers éléments

- **Logo** : aucune condition d'usage publique trouvée. Les CGU de SNCF Voyageurs (https://www.sncf-voyageurs.com/fr/cgu/) interdisent tout téléchargement « sauf autorisation expresse de l'Éditeur » ; c'est une règle générale du site, pas une règle sur le logo.
- **Police** : Avenir est une police commerciale de Monotype (S3). Aucune licence d'usage externe trouvée. Le repli, d'abord introuvable, est relevé depuis dans `global.scss` (ligne 9). Décision d'Alexis : fichiers du dépôt WCS, écart consigné (`zones-grises.md`, section 10).
- **Code et tokens WCS** : licence MIT (S4), réutilisation permise avec mention du copyright.
