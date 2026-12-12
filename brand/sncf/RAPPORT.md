# Rapport de l'agent 2a, Référent marque SNCF

**État au 12/12/2026, 16 h 10 : mission close.** Design system validé par Alexis (D-060), rôles par composant validés (D-061), en-tête aligné sur `wcs-header`.

**Fin de mission : les six étapes sont faites.**
- Référentiel validé par Alexis sur WCS « SNCF Groupe » : « Gardons les valeurs WCS alors, cloturons le point. »
- Le relevé RLE n'est pas retenu ; il est gardé comme preuve, hors de `tokens.css`.
- Design system livré : `tokens.css`, `design-system.md`, `specimen.html`.
- Je reste disponible pour les questions de fait de l'agent 4.

Étapes précédentes, pour mémoire : à 15 h 30, étapes 1 à 5 faites, référentiel en attente d'une page de test ; à 15 h 42, RLE désigné comme référence de DA (D-048, 8 valeurs observées à valider) ; à 15 h 52, marque close sur WCS (D-053).

## 1. Résultat

- `00-reflexes.md` : ce que le modèle croyait de SNCF, écrit à 14 h 35, avant toute recherche. Porte le bandeau « Témoin ».
- `sources.md` : 7 sources, classées par niveau, de S1 à S7 ; sources écartées avec la raison.
- `comparaison-declinaisons-wcs.md` : ce qui change entre les quatre déclinaisons de WCS.
- `referentiel.md` : couleurs, rôles, statuts, contrastes mesurés, typographie, espacements, rayons, logo, icônes, composants, accessibilité. Chaque ligne porte sa source et son niveau de confiance.
- `reflexes-vs-verifie.md` : sur 8 codes couleur « connus » du modèle, un seul est en usage (dans un autre rôle), un a été abandonné à WCS 5.0.0 (02/05/2024, `CHANGELOG.md` ; « 2019 » écrit d'abord, sans source, corrigé le 12/12/2026), six n'existent pas.
- `zones-grises.md` : 9 zones où la marque ne dit rien pour un outil métier, avec leurs options, et l'écart de droits sur Avenir.
- `tokens.css` : **validé**. Valeurs `--ref-` et rôles, selon la convention de CLAUDE.md (ajouts D-039 et D-046). Une seule déclinaison active, WCS « SNCF Groupe ».
- `design-system.md` : fondations, huit composants relus dans le code WCS (bouton, champ, tableau, alerte, badge, carte, puis en-tête après le point Z-8 et pied de page) avec leurs états et leurs contrastes, règles d'usage, rubrique « Manques ».
- `specimen.html` : chaque rôle et chaque composant, avec ses états ; n'utilise que les rôles.
- `page-test.html` : page générique à la charte « SNCF Groupe » ; n'utilise que les rôles.
- `comparatif-icones.html` : 14 pictos dans la police d'icônes SNCF et dans Material Icons, à 16, 24 et 32 px, tout en local.
- `releve-sites.md`, `releve-sites-elargi.md` : niveau 3. Huit sites lus sur 26 ; rle-group.com relevé en entier.
- **Non retenus, gardés comme preuve** : `rle-non-retenu.css` (valeurs observées de RLE) et `page-test-rle-non-retenue.html`. Ne jamais les lier à la page refondue.
- `polices/` (ignoré par git) : Avenir en 6 graisses, police d'icônes SNCF, Material Icons et sa licence. `logo/sncf-groupe.svg`.

## 2. Preuves

- **Tokens WCS** : les 8 fichiers JSON (quatre déclinaisons) ont été téléchargés depuis le dépôt public, aplatis et résolus par script. Les valeurs du référentiel sont lues sur ces fichiers bruts, et non dans le rapport d'un sous-agent.
- **Code WCS** : copie du dépôt (commit `cb2d573`, 17/09/2026) pour la police (`src/style/global.scss`, ligne 9), les ombres (`elevation.scss`), les points de rupture, le logo (`stories/assets/images/sncf-groupe.svg`) et les icônes.
- **Contrastes** : formule WCAG 2.x calculée par script sur 17 couples de la palette (tableau « Contrastes mesurés » de `referentiel.md` ; « 19 » écrit d'abord, recompté le 12/12/2026), puis sur les couples des composants par état.
- **Réflexes** : les huit codes « connus » ont été cherchés dans les tokens des quatre déclinaisons et dans `src/` ; sept en sont absents.
- **Pages web** : lues par des sous-agents de lecture (groupe-sncf.com bloqué en 403 ; Monotype, CB News, Bootstrap Métier et rle-group.com lus). Les citations viennent de leurs rapports. Les URL sont dans `sources.md`.

- **Pages de test** : capturées en Chromium sans affichage (le navigateur de Playwright déjà installé sur le poste). Avenir, le logo et les deux polices d'icônes se chargent. `page-test.html` ne contient aucune couleur, taille ou espacement en dur (recherche dans son bloc de style). Seules exceptions : les largeurs de mise en page, en `ch`, et, dans le comparatif, les trois tailles d'icônes testées (16, 24, 32 px), demandées par Alexis.
- **Material Icons** : police, table des noms et licence (Apache 2.0) téléchargées depuis google/material-design-icons. Chaque nom utilisé a été vérifié dans la table.
- **Police d'icônes SNCF** : 192 glyphes, noms et points de code lus dans le fichier SVG de la police.

- **Composants** : `button.scss`, `button-interface.ts`, `input.scss`, `grid.scss`, `alert.scss`, `badge.scss`, `card.scss`, `card-body.scss`, `header.scss`, `footer.scss` et `style/focus-outline.scss` lus dans la copie du dépôt. Contrastes des nouveaux couples (champs, tableau) calculés par script.
- **Spécimen et page de test** : contrôle par script (Node) : aucune variable non définie, aucune valeur `--ref-`, aucune couleur ni taille en dur dans les styles. Survols vérifiés en Chromium piloté par `playwright-core` sur la page locale : les 19 éléments réels changent d'état au survol, le texte garde au moins 13,28:1 sur son fond ; focus clavier en tirets 2 px décalé de 4 px ; focus de champ plein 2 px. Avenir et Material Icons chargées. Captures relues.
- **modern-web-guidance** consultée avant le spécimen (requêtes génériques) : tableau avec `caption`, `th scope`, cadre défilant `role="region"` et `tabindex="0"` ; focus par `:focus-visible` ; transitions de couleur seulement si le poste n'a pas demandé de réduire les animations ; `aria-invalid` et `aria-describedby` sur le champ en erreur.

Non vérifié :
- les pages de documentation Storybook de WCS (elles ne s'affichent pas sans navigateur ; leur source `.mdx` a été lue à la place) ;
- le code des composants WCS autres que les huit relus ;
- la licence de la police Avenir et de la police d'icônes SNCF ;
- les couleurs de WCS sur un site SNCF en ligne : les sites principaux du groupe refusent la lecture (403) ; le seul site à la marque SNCF hors WCS qui a pu être lu, SNCF Open Data, ne sert pas le bleu `#003865`. Le bleu retenu n'a été vu en usage sur aucun des huit sites lus : il repose sur WCS seul, source officielle (S4, S4 bis).
- `modern-web-guidance` n'a pas été consultée avant d'écrire les deux pages de test (urgence de dix minutes). Elle l'a été avant le spécimen.
- Le rendu sur tablette 11″ et sur écran 24″ : le spécimen n'a été capturé qu'en 1 280 px de large.

## 3. À trancher

Rien n'attend de décision de la marque. Les points ci-dessous sont **clos**, gardés pour la trace.

Un fait à porter à la connaissance du Pilote, sans décision à prendre : des **rôles ont été ajoutés** à `tokens.css`, aucun renommé ni retiré (voir « Échanges »).

### ~~Valeurs RLE à valider une par une~~ : non retenues (décision d'Alexis du 12/12/2026, « Gardons les valeurs WCS alors, cloturons le point. »)

Toutes étaient de l'**observation** (rle-group.com/fr, CSS servi le 12/12/2026 ; détail dans `releve-sites.md`). Elles sont désormais dans `rle-non-retenu.css` et visibles dans `page-test-rle-non-retenue.html`.

| N° | Valeur | Rôle proposé | Source sur le site | Mesure |
|---|---|---|---|---|
| 1 | `#00894f` | couleur principale : bouton principal, accent | fond de `.btn-primary`, 30 décl. | blanc dessus : **4,48:1, juste sous AA** (4,5:1) pour un texte de moins de 18,7 px en gras. Écart avec le succès WCS `#008566` : **ΔE 3,9, presque indiscernable** ; avec `#00b388` : ΔE 13,0 |
| 2 | `#005b35` | survol et appui du principal, titres, pied de page | `.btn-primary:hover`, `.footer`, `.banner__title`, 44 décl. | blanc dessus et lui sur blanc : 8,24:1 (AAA). Écart avec `#008566` : ΔE 13,6 |
| 3 | `#e0f1ed` | fond du bandeau, surface d'accent claire | `.banner`, `.home-cards` | `#005b35` dessus : 7,05:1 ; noir dessus : 17,97:1 |
| 4 | `#000000` | texte et bordure du bouton secondaire, liens dans le texte | `.btn-secondary`, `.wysiwyg a` | 21:1 (WCS : `#333333`, 12,63:1) |
| 5 | bouton secondaire **rempli** au survol (fond `#005b35`, texte blanc) | comportement RLE, différent de WCS (fond clair) | `.btn-secondary:hover` | 8,24:1 |
| 6 | focus 2 px `#00894f` | contour de focus | `.contact__form input:focus` | 4,48:1 sur blanc (au-dessus des 3:1 exigés pour un élément graphique) |
| 7 | logo RLE en couleurs, en en-tête | logo de la page | `.bg-logo_header` (sprite PNG du site) | droits non établis, comme pour le logo SNCF |
| 8 | pied de page `#005b35` avec logos RLE et SNCF Groupe en blanc | pied de page | `.footer`, `.bg-logo_rle`, `.bg-logo_sncf_groupe` | blanc sur `#005b35` : 8,24:1 |

**Concordent déjà avec WCS** : la police Avenir (RLE la sert en 400, 800 et 900) et le rayon de 10 px des boutons.

**Restent WCS, faute de mieux chez RLE**, qui n'a que les valeurs d'usine de Bootstrap ou rien : gris de texte, statuts, échelle de tailles, espacements, composants (alerte, badge, tableau), tailles de bouton compactes.

**Point à trancher en plus.** Dans un outil où le vert veut dire « à l'heure », le vert de marque `#00894f` et le vert de succès WCS `#008566` sont presque identiques (ΔE 3,9).
- a. Garder `#00894f` en marque, et traiter les statuts par libellé et icône autant que par couleur.
- b. Réserver le vert aux statuts, et prendre `#005b35` comme couleur principale (8,24:1, ΔE 13,6).
- c. Garder le bleu WCS en principal, et RLE seulement en logo et pied de page.
- Je mesure, je ne dérive pas de couleur. Recommandation : b. Le vert foncé reste celui de RLE et passe le contraste AAA, et il se distingue du statut.

Ce point est devenu sans objet avec le choix du bleu WCS : rien de RLE n'est retenu (D-053), ni couleur, ni logo, ni pied de page. Ce n'est donc pas l'option c, qui gardait le logo et le pied de page de RLE.

1. ~~**Valider le référentiel**~~ : validé le 12/12/2026.
2. ~~**Icônes**~~, tranché le 12/12/2026 : Material Icons (D-051). Pour mémoire, les options présentées avec `comparatif-icones.html` :
   - a. Material Icons. Licence Apache 2.0, dessin régulier aux petites tailles, cinq styles. Mais pas d'icône « retard » ni « perturbation ».
   - b. Police d'icônes SNCF. Elle a les pictos ferroviaires (`circle-delay`, `circle-disruption`, `circle-cancelled`), mais pas de licence trouvée, un téléphone et un camion seulement en version « large », et rien pour le fret.
   - Recommandation : a. Les états du train se disent par le libellé et la couleur.
3. ~~**Niveau 3 bloqué**~~ : clos par le choix de WCS. Pour mémoire : les sites à la marque SNCF refusent la lecture automatisée.
   - a. En rester là : les couleurs de WCS ne sont pas recoupées en ligne, mais WCS est une source officielle.
   - b. Alexis ouvre deux ou trois pages SNCF dans son navigateur et relève quelques valeurs avec l'inspecteur (environ 5 minutes).
   - c. Chercher d'autres dépôts de code publics de SNCF.
   - Recommandation : a.

Les zones grises (`zones-grises.md`) devaient être tranchées plus tard, avec les propositions de l'agent 4 : c'est fait, Alexis les a tranchées à 16 h 04 (Z-1 à Z-8, D-058).

## 4. Décisions d'Alexis

| Date | Décision | Raison |
|---|---|---|
| 12/12/2026 | Bandeau « Témoin » en tête de `00-reflexes.md` (accepté par le Pilote, puis inscrit dans la fiche) | Qu'aucun agent ne prenne le témoin pour une source |
| 12/12/2026 | Une valeur seulement observée n'entre que validée une par une (CLAUDE.md, règle 2) | Question posée par l'agent 2a avant le départ |
| 12/12/2026 | Base de marque : WCS, déclinaison « SNCF Groupe » | Seule source officielle, publique et chiffrée ; entité fret dans le groupe |
| 12/12/2026 | Rail Logistics Europe : documentée, pas appliquée (option a) | Charte réservée aux employés, aucune valeur publique, pas de design system |
| 12/12/2026 | Sources retenues et pas de relevé dans le code des sites : mes recommandations, appliquées faute de réponse explicite d'Alexis et signalées comme telles | Remplacé par la décision suivante |
| 12/12/2026 | Bootstrap Métier, dernière version de 2019 : trop daté. Le niveau 3 (relevé dans le code des sites) est lancé | « de quand date l'ancien kit métier ? s'il est trop daté, on va récupérer les bonnes valeurs du DS dans les sites de la sncf » |
| 12/12/2026 | Référentiel pas encore validé : d'abord une page de test à la charte | « fait moi très rapidement une landing page en utilisant cette charte pour etre sur que c'est al bonne et qu'on part pas sur du faux » |
| 12/12/2026 | Police : (a), les fichiers Avenir du dépôt WCS, rangés dans `polices/` hors git, l'écart de droits consigné | Transmis par le Pilote |
| 12/12/2026 | Logo : (b), le fichier du dépôt WCS avec la mention « exercice fictif » | Transmis par le Pilote |
| 12/12/2026 | Icônes : pas tranché ; « montre moi un comparatif des deux types d'icones » | Transmis par le Pilote |
| 12/12/2026 | Convention des variables : cinq ajouts, valables pour les deux marques (D-039) | Proposés par l'agent 2b |
| 12/12/2026 | Icônes : Material Icons, en local, licence Apache 2.0 ; la police d'icônes SNCF n'est pas retenue (D-051) | « pour les icones on prend material icons » |
| 12/12/2026 | Pas de bordure latérale épaisse sur les alertes (D-045) | « les banners avec la bordure sur le coté un peu épaisse fait bcp bcp trop ia, retire moi ca » |
| 12/12/2026 | Le site de RLE devient la référence de DA : D-032 (« RLE documentée, pas appliquée ») est renversé ; valeurs observées à valider une par une (D-048) | « pour la DA de la sncf y'a ce site qui correspond totalement à ce qu'on cherche je pense : https://rle-group.com/fr » |
| 12/12/2026 | **Référentiel validé sur WCS « SNCF Groupe », bleu `#003865` compris. Les 8 valeurs RLE ne sont pas retenues ; D-048 est renversée (D-053).** Logo WCS avec mention (D-041), Avenir (D-040), Material Icons (D-051), pas de bordure latérale (D-045) | « Gardons les valeurs WCS alors, cloturons le point. » (transmis par le Pilote, après la question sur l'auteur de WCS) |
| 12/12/2026, 16 h 06 | **D-060** : design system SNCF validé tel que livré (`tokens.css`, `design-system.md`, `specimen.html`) | « M1 vlidé » (transmis par le Pilote) |
| 12/12/2026, 16 h 06 | **D-061** : troisième série de la convention : rôles tirés d'un composant, `--couleur-<composant>-<nom>`, composant et variable d'origine en commentaire. Couvre `--couleur-champ-*`, `--couleur-tableau-*`, `--bordure-style-*`, `--taille-champ-*`, et aussi les rôles de bandeau et de bouton | « M2 validé » (transmis par le Pilote ; CLAUDE.md mis à jour par le Pilote) |
| 12/12/2026, 16 h 04 | En-tête blanc, aligné sur `wcs-header` (point Z-8 de l'agent 4, option A) ; noms `--couleur-bandeau-*` gardés | « ok pour tous les Z » (transmis par le Pilote) ; noms gardés : choix du Pilote, réversible |
| 12/12/2026 | WCS est bien l'œuvre de SNCF : preuve retenue, le domaine `.sncf` enregistré au nom de la Société Nationale SNCF (IANA) | Réponse à « c'est quoi exactement WCS, on est sur que l'auteur de ca c'est bien la sncf ? » |

## 5. Ce qui n'a pas marché

- **groupe-sncf.com refuse la lecture automatisée** (HTTP 403), en anglais comme en français. Alexis a ouvert la page lui-même : les chartes des sociétés demandent un compte d'employé SNCF.
- **lareclame.fr et npmjs.com** refusent aussi la lecture (403).
- **Premières valeurs WCS rapportées par un sous-agent**, avec la fin du fichier résumée par l'outil. Le Pilote a demandé de ne rien inscrire sans lecture du fichier brut ; tout a été retéléchargé et relu par script.
- **Python absent** de la machine ; le traitement des JSON s'est fait avec Node.
- **Documentation WCS illisible sans navigateur** (Storybook) ; on a lu les sources `.mdx` du dépôt à la place.
- **Bootstrap Métier**, le seul kit SNCF conçu pour les outils métier, est abandonné depuis 2019 et ne donne aucune valeur de couleur.
- **Page de test, première version : quatre écarts à la marque, tous de mon fait**, relevés par Alexis ou en vérifiant ses deux remarques dans le code des composants WCS :
  1. **Boutons « inversés » sur le bandeau bleu** (fond blanc, texte bleu), inventés. WCS n'a pas de variante sur fond de marque. Au survol, la règle générale remettait un fond bleu sous un texte bleu : bleu sur bleu, vu par Alexis. Corrigé : boutons retirés du bandeau.
  2. **Bordure latérale épaisse (4 px) sur les alertes**, inventée. `wcs-alert` a un contour de 1 px sur tout le pourtour. Alexis : « fait bcp bcp trop ia ». Corrigé : alerte refaite d'après le composant.
  3. **Étiquettes pleines aux couleurs des statuts**, inventées. `wcs-badge` n'a que le bleu de marque et le bleu clair. Corrigé.
  4. **Bouton contour à 2 px et grand bouton à 56 px.** WCS donne 1 px de contour, et les tailles de bouton s, m et l (32, 40 et 48 px). Corrigé.
  - Cause : j'ai écrit la page à partir des tokens seuls, sans lire le code des composants, et j'ai comblé de réflexe. C'est la même erreur que le témoin des réflexes, au niveau des composants.
- **Cinquième écart, trouvé en écrivant le spécimen** : le contour de focus des boutons était en trait plein, décalé de 2 px. WCS le dessine **en tirets**, décalé de 4 px (`focus-outline.scss`, token `border.style.focus.base` = `dashed`). Même cause que les quatre autres : je n'avais pas lu le mixin. Corrigé dans `page-test.html` et ajouté aux tokens.
- **Sixième écart : le bandeau bleu.** Les rôles `--couleur-bandeau-*` pointaient vers le bleu de marque (`surface.brand`) avec du texte blanc. La valeur était de la marque, mais **le bandeau bleu était un choix de mise en page de ma page d'essai, pas une valeur d'usage de la marque** : aucun composant WCS n'a d'en-tête bleu, et `wcs-header` est blanc avec un filet de 1 px. Relevé par l'agent 4 (point Z-8). Décision d'Alexis du 12/12/2026 à 16 h 04 : en-tête blanc. Les trois rôles gardent leur nom (choix du Pilote, pour ne pas casser `refonte/styles.css`) et prennent les valeurs de `header.scss` ; `--couleur-bandeau-bordure` est ajouté. `--couleur-bandeau-texte` n'a pas de valeur propre dans le composant (il ne colore que le titre) : aligné sur le titre, `#333333`.
- **Septième écart : le pied de page gris clair.** Même cas que le bandeau, trouvé par moi en vérifiant `--couleur-surface-inverse` : `wcs-footer` est sombre (`#333333`, texte et liens blancs), mes rôles `--couleur-pied-*` donnaient `#f4f5f6` et du gris, choix de mise en page de ma page d'essai. Décision d'Alexis du 12/12/2026 : rôles alignés sur le composant, noms gardés, deux rôles de lien ajoutés ; la page refondue garde un pied clair qui ne se réclame plus du composant (l'agent 4 a débranché les rôles avant le changement).
- **Détour par RLE** : temps passé à relever rle-group.com et à bâtir une déclinaison verte, puis abandonnée par Alexis. Le travail n'est pas jeté : il documente pourquoi le bleu WCS reste, et montre que le vert de RLE (`#00894f`) se serait confondu avec le vert de succès de WCS (ΔE 3,9).
- **Niveau 3 presque vide** : groupe-sncf.com, sncf-voyageurs.com et sncf-connect.com (DataDome), sncf-reseau.com (Cloudflare) et hexafret.com (AWS) refusent tous la lecture automatisée. Nous n'avons rien contourné. Seul rle-group.com a été lu : il partage avec WCS la police Avenir et le rayon de 10 px, mais pas les couleurs (vert `#00894f`, statuts Bootstrap par défaut).
- **Pas de Chrome ni d'Edge installés** : les captures de contrôle ont été faites avec le Chromium de Playwright déjà présent sur le poste. Il a affiché une erreur de bac à sable (sandbox), sans effet sur la capture.
- **Modèle** : la session a démarré sur Fable 5.2 au lieu d'Opus 5.5 prévu par la fiche ; l'écart a été signalé, et Alexis a basculé sur Opus 5.5 avant le départ. Aucune recherche n'avait été faite avant la bascule.

## 6. Prompts clés

- Alexis, avec une capture de la page « Identités de marque » : « le probleme de S1 c'est que meme moi je n'y ai pas acces, il faut un compte sncf employé mais y'a l'identité RLE qui pourrait nous allerr vu qu'on cible les régulateurs. Quelles sont tes recommandations ? »
- Alexis : « go pour le 1. Concernant le 2. on va prendre la solution a »
- Alexis, par le Pilote : « concernant les valeurs du wcs, fait moi très rapidement une landing page en utilisant cette charte pour etre sur que c'est al bonne et qu'on part pas sur du faux »
- Alexis, par le Pilote : « le bouton principal en hover, le texte est bleu sur fond bleu, ca va pas. Et fait une double vérification avec le site de la sncf dans son code pour etre sur que le code que tu as es le bon. les banners avec la bordure sur le coté un peu épaisse fait bcp bcp trop ia, retire moi ca »
- Alexis, par le Pilote : « la page du groupe sncf n'a rien à voir avec la DA que tu m'as filé. Enfin si mais ils ont quand meme le vert en couleur principale. Tu sais quoi, navigue sur tous les sites de la sncf, et vérifie les constantes »
- Alexis, par le Pilote : « pour la DA de la sncf y'a ce site qui correspond totalement à ce qu'on cherche je pense : https://rle-group.com/fr »
- Alexis, par le Pilote : « de quand date l'ancien kit métier ? s'il est trop daté, on va récupérer les bonnes valeurs du DS dans les sites de la sncf »
- Alexis, par le Pilote : « pour les icones on prend material icons »
- Alexis, par le Pilote : « c'est quoi exactement WCS, on est sur que l'auteur de ca c'est bien la sncf ? »
- Alexis, par le Pilote : « Gardons les valeurs WCS alors, cloturons le point. »

## Échanges avec d'autres agents

- **Pilote, avant le départ** : a tranché le bandeau du témoin et transmis à Alexis la question des valeurs observées. Effet : bandeau ajouté ; règle « une par une » inscrite dans CLAUDE.md.
- **Pilote, après le point d'arrêt 1** : a exigé de lire chaque valeur sur le fichier brut et demandé une comparaison des quatre déclinaisons. Effet : téléchargement et comparaison par script, et `comparaison-declinaisons-wcs.md`.
- **Pilote, 15 h 12** : nouvelle règle d'Alexis, les décisions se prennent dans la session du Pilote. Effet : mes points à trancher passent par cette rubrique et par un message au Pilote, et non plus par une question à Alexis dans ma session. Le Pilote présente mes points en cours (référentiel, police, logo, icônes, sources).
- **Pilote, après la validation** : liste de clôture (tokens WCS seuls, page de test en bleu, design system à partir du code des composants, rubrique « Manques »). Effet : bloc RLE sorti de `tokens.css`, `design-system.md` et `specimen.html` écrits.
- **Contrôleur, via le Pilote** : `background.surface.inverse` (`#333333`) figurait au référentiel sans rôle. Effet : `--couleur-surface-inverse` ajouté, vérifié dans le fichier brut ; l'agent 4 y branche son en-tête de bloc sombre. En vérifiant, relevé que `wcs-footer` a ce fond sombre, alors que mes rôles `--couleur-pied-*` donnent `#f4f5f6` : même cas que le bandeau, signalé au Pilote, non corrigé à ce stade.
- **Rôles ajoutés à `tokens.css`, pour l'agent 4** (aucun renommé, aucun retiré) : `--couleur-champ-*` (9), `--couleur-tableau-*` (7), `--taille-champ-petit`, `--taille-champ`, `--taille-champ-grand`, `--bordure-style-focus`, `--bordure-style-focus-champ`, `--duree-rapide`, `--duree-base`, `--duree-lente`. Plus tôt dans la journée : `--couleur-titre`, `--couleur-bandeau-*`, `--couleur-pied-*`, `--couleur-bouton-*`, `--couleur-<statut>-fond-alerte` et `-icone`.
