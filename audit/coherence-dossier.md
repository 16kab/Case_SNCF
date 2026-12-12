# Passe de cohérence sur les fichiers du dossier

Agent 3 (Auditeur) · 12/12/2026, de 16 h 33 à 16 h 48 · demandée par Alexis à 16 h 27 (D-065) · lecture seule hors de `audit/` et de `PRODUCT.md`

État au 12/12 à 16 h 48. Les écarts ont été corrigés depuis par chaque propriétaire ; ce qui a bougé ensuite (D-066 à D-084) est dans `audit/coherence-finale.md`.

Ce relevé liste les endroits où deux fichiers disent au présent des choses incompatibles. Il ne corrige rien hors de mes fichiers : chaque ligne nomme le propriétaire du fichier à reprendre.

**En bref.** 80 écarts : 18 graves, 37 moyens, 25 légers. L'état final du projet est cohérent là où il compte : le registre, `brand/sncf/tokens.css`, `refonte/` et les pages de rendus disent la même chose sur la marque, le bandeau, les compteurs, le classement de l'audit et le parcours « prévenir le client ». Les écarts viennent presque tous de textes écrits tôt et jamais repris après une décision : `memoire/ETAT.md`, `brand/sncf/sources.md`, le haut de `design/conception.md`, les fiches d'agents.

## Ce qui fait foi

1. `memoire/decisions.md` : la décision la plus récente l'emporte.
2. L'état réel des fichiers (`brand/sncf/tokens.css`, `refonte/`, `rendus/*.html`).

Ne sont pas comptés : `memoire/journal.md`, `memoire/prompts.md`, les rubriques « Ce qui n'a pas marché » et « Décisions d'Alexis » des rapports. Ces textes sont chronologiques ; un état ancien y est normal.

## Comment la passe a été faite

- J'ai lu moi-même `memoire/` (hors journal et prompts), `agents/`, `CLAUDE.md` et mes fichiers.
- Trois sous-agents de lecture ont pris un lot chacun : marque SNCF et `DESIGN.md` ; conception et page refondue ; marque Artefact 3000 et rendus.
- J'ai relu chaque ligne citée ci-dessous avant de la reprendre, entre 16 h 37 et 16 h 46. Les exceptions sont listées en fin de fichier.
- Plusieurs fichiers ont changé pendant la passe (`rendus/RAPPORT.md`, `rendus/process.html`, `memoire/decisions.md`, `design/RAPPORT.md`). Les numéros de ligne sont ceux de 16 h 46.

## Gravité

- **1, grave** : un fichier lu en premier, une consigne encore active ou un fichier qui fait foi dit une chose fausse aujourd'hui. Un agent ou un juré qui s'y fie se trompe.
- **2, moyen** : état dépassé dans un fichier secondaire, décision du registre modifiée sans renvoi sur sa ligne, ou valeur sans source.
- **3, léger** : écart de formulation, de numéro ou de quelques minutes.

Propriétaires, d'après « Qui écrit où » de `CLAUDE.md` : `memoire/`, `agents/` et `CLAUDE.md` au Pilote ; `brand/sncf/` à 2a ; `brand/artefact3000/` à 2b ; `design/`, `refonte/` et `DESIGN.md` à l'agent 4 ; `rendus/` à l'agent 6.

## Gravité 1 — 18 écarts

| N° | Fichier A (ligne) | Ce que dit A | Fichier B (ligne) | Ce que dit B | Qui a raison | À corriger par |
|---|---|---|---|---|---|---|
| 1 | `memoire/ETAT.md` : 12, 56 | « 2a termine le design system SNCF […] depuis 15 h 52 » ; « design system en cours » | `memoire/ETAT.md` : 47 ; `memoire/decisions.md` : 66 | « Terminé à 16 h 06 : design system validé » | B (D-060) | Pilote |
| 2 | `memoire/ETAT.md` : 16, 50, 58 | L'agent 4 « prépare son point 5 » ; « point 5 ouvert à 15 h 52 » ; « zones grises de la marque à venir » | `memoire/decisions.md` : 64, 70 ; `design/RAPPORT.md` : 3 | Zones grises validées à 16 h 04 ; page remise à 16 h 12 ; reprise demandée à 16 h 24 | B (D-058, D-064) | Pilote |
| 3 | `memoire/ETAT.md` : 32 (O-23) | « À venir chez l'agent 4 : données à ajouter […] ; seuils de contraste et de taille de cible » | `memoire/decisions.md` : 53, 55, 64 | Données, client du train et seuils décidés | B (D-047, D-049, D-058) | Pilote |
| 4 | `memoire/ETAT.md` : 20-21 | Prochaine action : attendre les points d'arrêt de 2a, 2b et 3 ; prévenir l'agent 4 « quand le design system SNCF est validé » | `memoire/ETAT.md` : 13, 15, 47 | 2a, 2b et 3 ont terminé ; le design system est validé | B. Rubrique à réécrire | Pilote |
| 5 | `CLAUDE.md` : 125 ; `agents/6-integrateur-rendus.md` : 22, 25 | Fichiers du process « servis tels quels », liens relatifs ; site de trois pages | `memoire/decisions.md` : 60 ; `rendus/process.html` : 257 | Les `.md` s'ouvrent dans une page de lecture, `rendus/lire.html` ; quatre pages | B (D-054) | Pilote |
| 6 | `rendus/index.html` : 60 | Le Process : « tout ce qui a été donné à l'outil, en fichiers bruts » | `rendus/process.html` : 41, 257 | Une page rédigée (chiffres, méthode, frise) ; les fichiers s'ouvrent dans la page de lecture | B (D-054, D-065) | Agent 6 |
| 7 | `agents/1-pilote.md` : 16 ; `agents/LANCEMENT.md` : 11 ; `agents/2a-marque-sncf.md` : 33 | L'agent 4 démarre quand l'audit et le design system SNCF sont validés | `agents/4-concepteur-integrateur.md` : 11 ; `memoire/decisions.md` : 43, 56 | Structure dès l'audit validé ; construction hors marque avant le design system | B (D-037, D-050) | Pilote |
| 8 | `agents/2b-marque-artefact3000.md` : 19, 35 ; `agents/6-integrateur-rendus.md` : 34 | Les rendus « ne se présentent pas comme une publication du studio » | `memoire/decisions.md` : 41, 49 ; pieds de page de `rendus/*.html` | Signature « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne « Case de recrutement, document non officiel » | B (D-043, appuyée par D-035) | Pilote |
| 9 | `CLAUDE.md` : 3 ; `case/brief.md` : 1 | « Case d'entretien Product Designer » | `memoire/decisions.md` : 49 ; `rendus/*.html` (pied de page) | « le poste c'est UX/AI Designer » | Non tranché : le brief nomme le case, Alexis nomme le poste de la signature. Un juré verra les deux. **Question pour Alexis.** | Pilote, après réponse |
| 10 | `brand/sncf/sources.md` : 12 | « aucune source n'est encore retenue. Alexis choisit. » | `brand/sncf/referentiel.md` : 3 ; `memoire/decisions.md` : 59 | Référentiel validé sur WCS « SNCF Groupe » | B (D-053) | 2a |
| 11 | `brand/sncf/sources.md` : 159 | Niveau 3 (relevé des sites) : « Pas commencé. » | `brand/sncf/RAPPORT.md` : 26 | « Huit sites lus sur 26 ; rle-group.com relevé en entier » | B (D-042) | 2a |
| 12 | `brand/sncf/sources.md` : 5, 108 | Les valeurs « n'ont pas encore été recopiées une à une depuis le fichier brut » ; fin du fichier « résumée par l'outil » | `brand/sncf/referentiel.md` : 18 | « Les valeurs ont été lues sur ces fichiers bruts » | B. Touche la règle 2 : un juré qui lit `sources.md` conclut que les couleurs viennent d'un résumé | 2a |
| 13 | `design/conception.md` : 3, 26, 147, 158 ; `refonte/app.js` : 17 | T-8a « ouvert » ; « en attente de la décision d'Alexis » | `memoire/decisions.md` : 58 ; `design/RAPPORT.md` : 180 ; `refonte/app.js` : 20 | Client prévenu après confirmation ; codé | B (D-052) | Agent 4 |
| 14 | `design/conception.md` : 27, 29 | Point 5 « en attente du design system SNCF » ; « le design system SNCF n'est pas encore validé » | `design/conception.md` : 342 ; `memoire/decisions.md` : 64, 66 | Z-1 à Z-8 validés ; design system validé | B (D-058, D-060). Le fichier se contredit | Agent 4 |
| 15 | `design/RAPPORT.md` : 56 | « Le bloc des trains arrêtés n'a pas de titre en aplat. » | `memoire/decisions.md` : 70 ; `DESIGN.md` : 52 ; `refonte/styles.css` : 349 | En-tête en aplat foncé | B (D-064). Le rapport dit les deux, lignes 56 et 184 | Agent 4 |
| 16 | `design/RAPPORT.md` : 25, 59 ; `refonte/app.js` : 406 | Bouton « Pas prévenu, corriger » | `memoire/decisions.md` : 70 ; `refonte/app.js` : 237 | Bouton « Pas prévenu » | B (D-064) | Agent 4 |
| 17 | `brand/artefact3000/tokens.css` : 11-12 ; `brand/artefact3000/zones-grises.md` : 7 | « une seule police, PP Neue Montreal ; Salted écartée » | `brand/artefact3000/tokens.css` : 73, 141 ; `brand/artefact3000/zones-grises.md` : 18 | Salted réintroduite, rôle `--police-accent` | B (D-043). Les deux fichiers se contredisent en interne | 2b |
| 18 | `rendus/rendus.css` : 9 ; `rendus/RAPPORT.md` : 100 | Extensions `--rendu-` : « PROPOSÉES, NON VALIDÉES » | `rendus/RAPPORT.md` : 288 ; `memoire/decisions.md` : 61 | Points R validés par Alexis | B (D-055). À vérifier : le registre énumère « R-0 à R-8, R-10, R-12 », le rapport écrit « R-0 à R-14 » | Agent 6 ; Pilote pour la liste |

## Gravité 2 — 37 écarts

| N° | Fichier A (ligne) | Ce que dit A | Fichier B (ligne) | Ce que dit B | Qui a raison | À corriger par |
|---|---|---|---|---|---|---|
| 19 | `memoire/ETAT.md` : 31, 49, 57 | Classement « validé (D-036) », « à 15 h 10 » | `memoire/decisions.md` : 63 | Rangs 9 et 10 échangés à 16 h 00 | B (D-057). Renvoi à ajouter | Pilote |
| 20 | `agents/1-pilote.md` : 17 ; `agents/LANCEMENT.md` : 12 | Contrôleur lancé une fois la « page construite et présentée à Alexis » | `memoire/decisions.md` : 69 ; `memoire/ETAT.md` : 51 | Lancé à 16 h 21, sans attendre le retour d'Alexis | B (D-063) | Pilote |
| 21 | `agents/4-concepteur-integrateur.md` : 37 | « Vérifie le rendu aux deux formats » | `memoire/decisions.md` : 55 | « page livrée aux trois formats » | B (D-049) | Pilote |
| 22 | `agents/4-concepteur-integrateur.md` : 28 | « Alexis tranche chaque point avant toute construction » | `agents/4-concepteur-integrateur.md` : 11 ; `memoire/decisions.md` : 56 | La construction hors marque commence avant le point 5 | B (D-050). La fiche se contredit | Pilote |
| 23 | `CLAUDE.md` : 84 | Les sessions « se parlent par fichiers » | `CLAUDE.md` : 131 ; `memoire/decisions.md` : 24 | « les agents peuvent se parler directement » | B (D-018) | Pilote |
| 24 | `memoire/SYNTHESE-BRIEF.md` : 62 | « Rien n'est encore tranché sur le design lui-même » | `memoire/decisions.md` : 53, 55, 64 | Device, structure, compteurs, délai client, zones grises tranchés | B. La ligne 3 promet une mise à jour « à chaque décision de fond » | Pilote |
| 25 | `memoire/ETAT.md` : 14, 52 | L'agent 6 « fait maintenant la page de lecture », depuis 15 h 57 (ligne 14) ou 15 h 54 (ligne 52) | `memoire/ETAT.md` : 35, 37 | Page de lecture faite, nouveau Process monté | B. Deux heures pour le même fait | Pilote |
| 26 | `memoire/decisions.md` : 13, 24, 32, 37, 42, 54, 64 | D-007, D-018, D-026, D-031, D-036, D-048 et D-058 se lisent comme en vigueur | `memoire/decisions.md` : 30, 44, 60, 49, 63, 59, 70 | Dans l'ordre : D-024, D-038, D-054, D-043, D-057, D-053 et D-064 les remplacent, complètent ou modifient | Les récentes. Le renvoi n'est que sur la ligne récente : qui lit D-048 seule retient le vert de RLE | Pilote |
| 27 | `memoire/decisions.md` : 59 | D-053 : « Lecture du Pilote sur la portée (bleu compris), à confirmer » | `brand/sncf/referentiel.md` : 3 ; `memoire/decisions.md` : 66 | « bleu `#003865` compris » ; design system validé tel que livré | B de fait (D-060). La réserve n'est pas levée au registre | Pilote |
| 28 | `brand/sncf/sources.md` : 95 | « Seule la déclinaison `sncf-groupe` a été lue. » | `brand/sncf/comparaison-declinaisons-wcs.md` : 7 | Les huit fichiers des quatre déclinaisons téléchargés et comparés | B | 2a |
| 29 | `brand/sncf/sources.md` : 104, 166 | Police : « aucun repli » trouvé | `brand/sncf/referentiel.md` : 152 | Pile de repli relevée dans `global.scss`, ligne 9 | B | 2a |
| 30 | `brand/sncf/sources.md` : 45 | Site de RLE : « aucune couleur chiffrée, aucune police » | `brand/sncf/releve-sites.md` : 38 | Vert `#005b35` relevé, 44 occurrences | B. La ligne 45 décrit les pages, pas le code, sans le dire | 2a |
| 31 | `brand/sncf/RAPPORT.md` : 50 ; `brand/sncf/releve-sites.md` : 249 | « aucun site à la marque SNCF n'a pu être lu » | `brand/sncf/releve-sites.md` : 191 ; `brand/sncf/RAPPORT.md` : 26 | « un seul site à la marque SNCF hors WCS a pu être lu, SNCF Open Data » ; huit sites lus | B. Point que le jury peut creuser : le bleu WCS n'a été vu sur aucun site lu | 2a |
| 32 | `brand/sncf/RAPPORT.md` : 98 ; `brand/sncf/referentiel.md` : 245 ; `brand/sncf/zones-grises.md` : 3 | Zones grises « à trancher plus tard » ; « je décris les options sans trancher » | `memoire/decisions.md` : 64 ; `brand/sncf/RAPPORT.md` : 121 | Z-1 à Z-8 validés à 16 h 04 | B (D-058). Le rapport est daté de 16 h 10 | 2a |
| 33 | `brand/sncf/design-system.md` : 151 ; `brand/sncf/referentiel.md` : 214 ; `brand/sncf/RAPPORT.md` : 22, 42, 48 | Code de `header` « pas lu » ; six composants relus | `brand/sncf/design-system.md` : 89-91 ; `brand/sncf/tokens.css` : 226 | En-tête décrit d'après `header.scss` : sept composants | B. D-060 dit aussi « six » (`memoire/decisions.md` : 66) | 2a ; Pilote pour D-060 |
| 34 | `brand/sncf/RAPPORT.md` : 11 ; `brand/sncf/releve-sites.md` : 259 | RLE désigné comme référence « vers 16 h » | `memoire/decisions.md` : 59 ; `memoire/ETAT.md` : 56 | D-048 à 15 h 42 ; marque close sur WCS à 15 h 52 | B. RLE ne peut pas être désigné après la clôture | 2a |
| 35 | `brand/sncf/comparaison-declinaisons-wcs.md` : 38 | Contraste des statuts « pas encore mesuré », à faire avec `color-expert` | `brand/sncf/referentiel.md` : 92 | Mesuré, par script | B | 2a |
| 36 | `brand/sncf/reflexes-vs-verifie.md` : 76 ; `brand/sncf/RAPPORT.md` : 19 | `#0088CE` « abandonnée en 2019 » | `brand/sncf/reflexes-vs-verifie.md` : 17 | Abandonnée à WCS 5.0.0, sans date | Aucune source du dossier ne date WCS 5.0.0. Date sans source (règle 2) : la sourcer ou la retirer | 2a |
| 37 | `DESIGN.md` : 21 | Couleur de marque : action principale, menu, liens. « Rien d'autre. » | `DESIGN.md` : 52 ; `design/extensions.css` : 69 | Elle sert aussi d'en-tête en aplat du bloc des trains arrêtés | B (D-064). Le fichier se contredit | Agent 4 |
| 38 | `design/conception.md` : 345 | Sous l'échéance : « pour prévenir le client, avant 12 h 20 » | `design/RAPPORT.md` : 66 ; `refonte/app.js` : 232 | « pour prévenir le client » a disparu ; reste « avant 12 h 20 » | B (la page) | Agent 4 |
| 39 | `design/RAPPORT.md` : 159 | « `tokens.css` donne pourtant un rôle `--couleur-bandeau-fond` à la couleur de marque » | `brand/sncf/tokens.css` : 230 ; `memoire/decisions.md` : 65 | Le rôle pointe vers le blanc | B (D-059). Phrase vraie à 15 h 58, fausse depuis | Agent 4 |
| 40 | `design/conception.md` : 22, 104 | Comparaison à hier en étiquette (pleine, à contour, en pointillé) | `design/conception.md` : 353 ; `memoire/decisions.md` : 70 | « Un mot et une petite icône, sans fond ni contour » | B (D-064). La ligne 338 prévient que les sections 1 à 6 décrivent le fil de fer, pas le tableau du haut | Agent 4 |
| 41 | `design/RAPPORT.md` : 49, 86 | Z-1 validé tel que proposé ; « Dégradation » en étiquette claire | `memoire/decisions.md` : 70 ; `design/extensions.css` : 28 | D-064 modifie Z-1 c ; l'étiquette n'est plus utilisée | B (D-064) | Agent 4 |
| 42 | `rendus/audit.html` : 298 ; `design/conception.md` : 215 | Comparaison à hier « avec une étiquette de sens » | `memoire/decisions.md` : 70 | « information discrète, plus petite » | B (D-064) | Agent 6 ; agent 4 |
| 43 | `DESIGN.md` : 29 ; `design/extensions.css` : 45 ; `design/RAPPORT.md` : 89 | Icône verte pour « incident résolu » | `refonte/app.js` : 295, 297 | Un incident résolu garde son étiquette de gravité et « Résolu à… » en texte, sans icône verte | La page. D-058 ne demande le vert que pour « Client prévenu » : aligner les textes, ou la page | Agent 4 |
| 44 | `design/RAPPORT.md` : 115 | Ce qui se lit pour agir, dont l'état : 7:1 et 18 px au moins | `refonte/styles.css` : 378 ; `design/extensions.css` : 95 | L'état « Arrêté depuis… » est en 16 px au doigt | À vérifier par l'agent 4 et le Contrôleur : soit l'état sort de la liste, soit il passe à 18 px | Agent 4 |
| 45 | `design/RAPPORT.md` : 75 | Trois trains arrêtés « tiennent au pixel près (834 px sur 834) » | `design/RAPPORT.md` : 33, 72 ; `design/conception.md` : 360 | 713 px sur 834 depuis la reprise | B. La puce garde l'ancienne mesure. La largeur sur 24″ (ligne 74) reste posée alors que la ligne 49 dit « plus rien n'attend » | Agent 4 |
| 46 | `design/conception.md` : 334 | Non fait : « le scénario sur 24 heures s'écrit en phase B » | `design/conception.md` : 349 ; `refonte/data.js` : 1 | Scénario écrit | B | Agent 4 |
| 47 | `brand/artefact3000/design-system.md` : 134, 141 | Seconde série de variables : « à valider » | `memoire/decisions.md` : 52 ; `brand/artefact3000/tokens.css` : 187 ; `brand/artefact3000/RAPPORT.md` : 70 | Acceptée | B (D-046) | 2b |
| 48 | `brand/artefact3000/design-system.md` : 122, 123 | Repris dans les rendus : libellé doublé au survol, contour des étiquettes | `rendus/rendus.css` : 142 ; `rendus/RAPPORT.md` : 157 | Seule transition : la couleur du bouton | La page. Soit l'effet est monté, soit le tableau est corrigé. D-046 cite aussi le libellé doublé | 2b ou agent 6, au choix d'Alexis |
| 49 | `rendus/RAPPORT.md` : 163, 169 | R-18 et R-17 dans « À trancher », sans mention « tranché » | `rendus/RAPPORT.md` : 295 ; `memoire/decisions.md` : 68 | « R17 : A / R18 : A » | B (D-062) | Agent 6 |
| 50 | `rendus/RAPPORT.md` : 196, 273 | Process : « liens directs vers les fichiers bruts » ; « renvoie à des fichiers Markdown bruts » | `rendus/RAPPORT.md` : 289 ; `rendus/process.html` : 257 | Page de lecture | B (D-054) | Agent 6 |
| 51 | `brand/artefact3000/zones-grises.md` : 34, 44, 45 | Logo, licence de la police et Salted présentés en options, « à trancher » | `brand/artefact3000/zones-grises.md` : 16, 18, 26 | Tranchés en tête du même fichier | B (D-035, D-043) | 2b |
| 52 | `brand/artefact3000/RAPPORT.md` : 14 ; `memoire/ETAT.md` : 29 | « cinq fichiers d'essai, gardés en local » ; « les cinq fichiers » | `brand/artefact3000/polices/` ; `brand/artefact3000/design-system.md` : 56 | Six fichiers (cinq PP Neue Montreal et `salted.ttf`), servis par le site | B (D-035, D-043) | 2b ; Pilote |
| 53 | `brand/artefact3000/RAPPORT.md` : 86 | Écart au site : « survol en Salted remplacé par l'inversion des couleurs » | `brand/artefact3000/RAPPORT.md` : 34 | « survols en Salted » reportés dans le spécimen | B (D-043) | 2b |
| 54 | `brand/artefact3000/referentiel.md` : 4 ; `brand/artefact3000/sources.md` : 37 ; `brand/artefact3000/RAPPORT.md` : 3, 19 | Code téléchargé « vers 15 h 15 » | `brand/artefact3000/sources.md` : 3 ; `memoire/journal.md` : 67, 71, 79 | Sources consultées « entre 14 h 34 et 14 h 50 » ; référentiel écrit à 14 h 43, police tranchée à 14 h 57, design system remis à 15 h 10 | B. La police n'a pas pu être tranchée d'après un code téléchargé un quart d'heure plus tard | 2b |
| 55 | `brand/artefact3000/design-system.md` : 108 ; `brand/artefact3000/construction-du-site.md` : 4 ; `rendus/RAPPORT.md` : 241 | « le site du studio », « Salted signe le studio » | `brand/artefact3000/referentiel.md` : 3 ; `brand/artefact3000/RAPPORT.md` : 27 | DA de l'agence, « pas celle du Studio Digital », dont le site n'a pas été relevé | B (D-029). Écrire « l'agence » | 2b ; agent 6 |

## Gravité 3 — 25 écarts

| N° | Fichier A (ligne) | Ce que dit A | Fichier B (ligne) | Ce que dit B | Qui a raison | À corriger par |
|---|---|---|---|---|---|---|
| 56 | `memoire/decisions.md` : 42 | Alternative écartée de D-036 : rang 5, « recommandation du Pilote et de l'Auditeur » | `audit/RAPPORT.md` : 55, 83 | J'avais recommandé le 5, puis le 7 après la reformulation d'Alexis ; au moment de trancher, ma recommandation était le 7 | `audit/RAPPORT.md` | Pilote |
| 57 | `memoire/ETAT.md` : 59 | Point d'arrêt 4 : « non atteint » | `memoire/ETAT.md` : 38, 51 | Page livrée, vue par Alexis, en reprise | Les deux se tiennent ; « non atteint » cache que la page existe | Pilote |
| 58 | `memoire/ETAT.md` : 39-40 ; `memoire/decisions.md` : 32 | O-15 et O-17 : « confirmé ? » ; D-026 « à confirmer par Alexis » | `CLAUDE.md` : 122 | Projet Vercel unique décrit comme acquis | Pas de réponse au registre. **Question pour Alexis**, ou clôture par le Pilote | Pilote |
| 59 | `CLAUDE.md` : 122 | « déployé depuis la racine du dépôt » | `memoire/ETAT.md` : 65 ; `memoire/decisions.md` : 41 | Par la CLI depuis le poste, « jamais par l'intégration GitHub » | B (D-035). La phrase laisse croire à un déploiement depuis GitHub | Pilote |
| 60 | `memoire/temps.md` : 17 | « 0 h 00 au départ », cumul mis à jour « à chaque point d'arrêt » | `memoire/temps.md` : 11-13 | Durées vides, phase 3 sans fin | Cumul jamais reporté | Pilote |
| 61 | `brand/sncf/tokens.css` : 337 ; `brand/sncf/design-system.md` : 76 | Durées : « D-046 : survols seulement » | `memoire/decisions.md` : 52 | D-046 porte sur les rendus Artefact 3000 | Le registre. Seule la famille de noms vaut pour les deux marques | 2a |
| 62 | `brand/sncf/referentiel.md` : 16 | WCS « version 7.8.0, dernier commit du 17/09/2026 » | `brand/sncf/releve-sites.md` : 140 | Dernière version 7.8.1, du 22/09/2026 | B. Les valeurs ne changent pas ; à préciser | 2a |
| 63 | `brand/sncf/RAPPORT.md` : 34 | Contrastes calculés « sur 19 couples » | `brand/sncf/referentiel.md` : 96-112 | 17 couples dans le tableau | À recompter | 2a |
| 64 | `brand/sncf/RAPPORT.md` : 85 | Point clos par « option c de fait » | `brand/sncf/RAPPORT.md` : 82 ; `memoire/decisions.md` : 59 | L'option c gardait le logo et le pied de page de RLE ; rien de RLE n'est retenu | B (D-053) | 2a |
| 65 | `refonte/index.html` : 20 | Logo : « décision d'Alexis, D-053 » | `memoire/decisions.md` : 47 | Le logo relève de D-041 | Le registre | Agent 4 |
| 66 | `design/RAPPORT.md` : 183 | « D-061 : design system SNCF et troisième série de rôles validés » | `memoire/decisions.md` : 66, 67 | D-060 valide le design system, D-061 la série | Le registre | Agent 4 |
| 67 | `design/conception.md` : 338 | Les écarts de la page au fil de fer : « aucun ne touche à une décision d'Alexis » | `design/conception.md` : 353 | Comparaison à hier modifiée à la demande d'Alexis | B (D-064) | Agent 4 |
| 68 | `design/RAPPORT.md` : 23 | « les deux seuils de requête de conteneur (900 px) » | `design/RAPPORT.md` : 36 | « les trois seuils (575 et 900 px) » | B (`refonte/styles.css` : 200, 209, 584) | Agent 4 |
| 69 | `design/conception.md` : 80 | Trains en retard : « en circulation, partis avec 5 min de retard ou plus » | `refonte/app.js` : 115, 331 | Compte aussi les trains attendus, pas encore partis | La page | Agent 4 |
| 70 | `design/conception.md` : 61, 232 | « Chaque ligne de train se déplie » | `refonte/app.js` : 256-264 | Les trains arrêtés n'ont pas de détail dépliable | La page | Agent 4 |
| 71 | `DESIGN.md` : 59 | « seule l'icône de succès a sa couleur » | `refonte/styles.css` : 314 ; `design/extensions.css` : 61 | L'icône « Dégradation » est rouge | La page (D-064) | Agent 4 |
| 72 | `design/conception.md` : 346 | Train arrêté : train ; marchandise et client ; étiquette et lieu ; cause | `refonte/app.js` : 258-261 | Train ; étiquette et lieu ; client et marchandise ; cause | La page | Agent 4 |
| 73 | `design/conception.md` : 127 | Page courante du menu « marquée par un fond plein » | `refonte/styles.css` : 155 ; `DESIGN.md` : 68 | Un trait sous la page courante | La page | Agent 4 |
| 74 | `design/RAPPORT.md` : 32 | Cibles : « à la souris, 48 px au moins » | `design/refonte-1148-mesures.json` : 72-76, 397-401 | Lien « Aller au contenu » : 38 px, 41 px au doigt | La mesure. Écrire l'exception ou agrandir le lien | Agent 4 |
| 75 | `design/RAPPORT.md` : 3, 53 | Point 5 envoyé à 15 h 58 ; page remise à 16 h 12 ; reprise à 16 h 24 ; scénario densifié à 16 h 10 | `memoire/journal.md` : 116, 128, 134 | 16 h 01, 16 h 16, 16 h 26 | Écarts de 2 à 4 minutes, sans doute envoi contre réception | Agent 4, s'il le juge utile |
| 76 | `rendus/RAPPORT.md` : 12 ; `rendus/process.html` : 27 | Demande sur le Process : 16 h 27 | `rendus/process.html` : 160 | 16 h 33 | 16 h 27 est l'heure de la demande, 16 h 33 celle du lancement : à dire | Agent 6 |
| 77 | `rendus/process.html` : 158, 208 | Zones grises validées à 16 h 05 | `memoire/decisions.md` : 70 ; `design/RAPPORT.md` : 3 | 16 h 04 | À aligner sur une seule heure | Agent 6 ou Pilote |
| 78 | `rendus/RAPPORT.md` : 70 | « `process.html` (29) » liens vers la page de lecture | `rendus/process.html` | 49 liens `lire.html?f=` | La page | Agent 6 |
| 79 | `brand/artefact3000/design-system.md` : 151, 156, 160 ; `brand/artefact3000/zones-grises.md` : 54 | Manques « à trancher » ; gravités « critique, majeur, mineur » ; impression non tranchée | `memoire/decisions.md` : 61 ; `rendus/rendus.css` : 255 ; `audit/audit.md` | Forme de l'audit validée ; gravités « bloquant, majeur, mineur, constat » ; impression sur fond blanc | B (D-055) | 2b |
| 80 | `brand/artefact3000/sources.md` : 6, 32, 44 ; `brand/artefact3000/releve-texte.md` : 5 ; `brand/artefact3000/referentiel.md` : 52 ; `brand/artefact3000/RAPPORT.md` : 19 | « Aucune couleur ni police n'a donc encore été relevée » ; « Étape 3 — Relevé (en cours) » ; repli de police « à trancher » ; sources « S1 à S14 » | `brand/artefact3000/sources.md` : 37, 41 ; `brand/artefact3000/design-system.md` : 32 ; `brand/artefact3000/zones-grises.md` : 28 | Couleurs et polices relevées (S11) ; repli Arial ; S15 existe ; périmètre arrêté à l'agence | B (D-029, D-031) | 2b |

Trois détails signalés par le sous-agent du lot Artefact 3000, non relus par moi, à voir par 2b : `tokens.css` ligne 20 annonce « 5 graisses utilisées » pour quatre déclarées ; `design-system.md` dit ligne 40 que le texte est « à 400 partout » et ligne 94 que le bouton est en 500 ; `design-system.md` ligne 33 limite Salted à quatre usages quand `construction-du-site.md` en relève six sur le site (lignes 107 et 111).

## Corrections faites dans mes propres fichiers

Faites entre 16 h 36 et 16 h 48.

| Fichier | Ce qui était écrit | Ce qui est écrit maintenant |
|---|---|---|
| `PRODUCT.md` | « Non décidé à ce jour » : device, modèle de tablette, technique | Daté de la rédaction (14 h 35), avec une note : device de référence et technique décidés depuis (D-049) |
| `audit/RAPPORT.md` § 1 | `PRODUCT.md` « en attente de validation » | Validé par Alexis sans correction |
| `audit/RAPPORT.md` § 2 | La revue indépendante « confirme les quatre premiers problèmes et leur ordre » | Elle retient les quatre mêmes, dans l'ordre de ma proposition initiale ; Alexis a ensuite placé la tablette en 1 |
| `audit/RAPPORT.md` § 3 | Les points 3.4 et 3.5 « restent ouverts », « à venir » | Tranchés depuis chez l'agent 4 (D-047, D-049, D-058) |
| `audit/RAPPORT.md` § 4 | « on garde la reco » rattaché aux dimensions de capture | Rattaché à l'animation laissée en 7, que je recommandais à ce moment-là ; les dimensions relèvent de « je valide » |
| `audit/audit.md`, problème 11 et problème 1 | « le référentiel est en cours » ; seuils du soleil et des gants « à poser » | Référentiel validé depuis (D-053) ; seuils tranchés à la conception (D-058) |
| `audit/audit.md`, problème 1 | « Les 42 éléments qui ont l'air cliquables ne font rien » | Précisé : 42 éléments d'apparence cliquable qui ne sont pas des contrôles, plus 4 vrais contrôles, soit les 46 du problème 9. Aucun ne déclenche rien |

Sur ce dernier point, deux sous-agents ont cru à une contradiction entre 42 et 46. Les deux nombres étaient justes ; la phrase ne disait pas leur lien. `rendus/audit.html` (lignes 82 et 153) reprend « 42 » : le chiffre reste exact, l'agent 6 peut le laisser.

## Vérifié, sans écart

- **Marque SNCF** : WCS « SNCF Groupe », bleu `#003865`, bandeau blanc, Avenir, Material Icons, logo WCS. Codes couleur et noms de variables identiques entre `tokens.css`, `referentiel.md`, `design-system.md`, `DESIGN.md` et `refonte/`.
- **Classement de l'audit** : même ordre des douze problèmes dans `audit/audit.md` et `rendus/audit.html` ; renvois P9 et P10 justes dans `design/conception.md`.
- **Compteurs** : quatre, mêmes noms que D-049, dans la conception et dans la page. Menu : six entrées.
- **« Client prévenu »** : mail ou téléphone, puis « Client prévenu » ou « Pas joint, réessayer », dans le registre, le rapport de l'agent 4 et le code. Seul le libellé « Pas prévenu » diverge (écart 16).
- **Poste** : « UX/AI Designer » sur les quatre pages de rendus et dans `brand/artefact3000/`. Seul `CLAUDE.md` dit « Product Designer » (écart 9).
- **Dimensions de capture** : 1920 × 1080, 1194 × 834 et 834 × 1194 partout.
- **Modèles et efforts** des sept sessions : identiques entre les fiches, `agents/LANCEMENT.md` et `memoire/ETAT.md`.
- **Déploiement** : un seul projet, racine redirigée vers `/rendus/`, polices hors du dépôt, dans `vercel.json`, `.vercelignore` et `.gitignore`.
- **Mesures et données de la page** : hauteurs de blocs, 58 essais, 48 trains, 13 incidents, chiffres de 11 h 48, contrastes, d'après le sous-agent du lot conception (recalculés par lui, pas par moi).
- **Fin de la conception** : 15 h 44 dans `memoire/` et 15 h 46 dans `design/RAPPORT.md`. Pas un écart : Alexis valide à 15 h 44, l'agent 4 remet sa version 3 à 15 h 46 (`memoire/journal.md` : 101, 104).
- **« Présente à Alexis »** dans les fiches : couvert par `CLAUDE.md` ligne 13.

## Ce qui n'a pas été lu, ou pas relu par moi

- `memoire/journal.md` et `memoire/prompts.md` : consultés par recherche de mots ; seules les lignes citées ont été relues.
- `.claude/skills/` et `.claude/skills-provenance.md` : non ouverts.
- `design/v1/`, `design/outils/`, les fils de fer : en-têtes seulement ou non ouverts.
- `refonte/data.js`, `brand/sncf/specimen.html`, `brand/sncf/page-test*.html`, `brand/sncf/comparatif-icones.html`, `rendus/lire.js`, `rendus/outils/` : non lus ou lus par recherche.
- Feuilles de style de `rendus/` autres que `rendus.css` : par recherche seulement.
- `audit/annexes.md` : non relu pendant cette passe.
- Je n'ai relu que les lignes citées dans les lots des sous-agents, pas leurs fichiers en entier. Un écart qu'ils n'ont pas vu n'est pas dans ce relevé.
- Le contenu des captures n'a pas été comparé aux textes, sauf la capture « après » de l'audit, regardée par un sous-agent.
