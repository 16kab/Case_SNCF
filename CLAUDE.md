# Case design Artefact 3000 — refonte du Tableau de marche (SNCF fret)

Case d'entretien Product Designer, poste visé : UX/AI Designer. Alexis doit auditer un prototype généré par IA, refondre sa page d'accueil dans l'identité SNCF et justifier chaque choix. Le jury regarde autant la façon de diriger l'outil que le résultat. Ce fichier et tout ce dossier font partie du rendu : ils seront lus.

- Brief complet : `case/brief.md`. Prototype à refondre : `case/prototype/` (lecture seule).
- État du projet, décisions, journal : `memoire/`. Commencer chaque session par `memoire/ETAT.md`.
- Fiche de mission de chaque agent : `agents/`.

## Règle 1 — Alexis tranche

Chaque résultat et chaque décision passent par lui. Quand un choix est ouvert : présenter ce qui a été trouvé, deux ou trois options, une recommandation motivée, puis s'arrêter et attendre. Ne pas enchaîner sur l'étape suivante, ne pas arbitrer seul « pour avancer ». Regrouper les points à trancher plutôt que d'interrompre à chaque détail : le temps est compté (4 h conseillées, 5 h maximum).

Depuis le 12/12 à 15 h 12, Alexis tranche dans la session du Pilote. Dans les fiches, « présente à Alexis » et « arrête-toi » se lisent donc : envoie tes points au Pilote, qui les lui présente, et attends sa réponse (voir « Communication entre sessions »). Cette règle prime sur les fiches.

Si le brief est ambigu, le signaler avec une proposition ; le brief demande de trancher et de le dire.

## Règle 2 — Aucune valeur de marque sans source

SNCF est une marque connue et le modèle croit la connaître. Ce qu'il en sait est approximatif, et le brief en fait un critère d'évaluation. Même règle pour Artefact 3000.

- Une couleur, une police, un logo, une règle d'usage ou un ton de voix n'existe pour ce projet que s'il figure dans `brand/sncf/referentiel.md` ou `brand/artefact3000/referentiel.md`, avec son URL et sa date de consultation.
- Si la valeur manque : le dire et demander. Ne jamais la compléter de mémoire, même « provisoirement ».
- Dans le code, les couleurs, polices, rayons et espacements viennent uniquement des variables de `brand/…/tokens.css`. Pas de valeur en dur.
- Là où la marque ne dit rien (statuts, densité, tableau, contraste en plein soleil), c'est un arbitrage : il se propose à Alexis et se consigne, il ne s'improvise pas.
- Ordre de recherche des sources, décidé par Alexis : d'abord une charte ou un guide de marque publié ; ensuite un design system ou des outils de la marque pour les produits numériques, s'ils sont accessibles ; à défaut, un relevé dans le code de ses sites. Une valeur seulement observée n'est retenue que si Alexis la valide, une par une.
- Chaque référent termine par un design system (`tokens.css`, `design-system.md`, `specimen.html`) fait de ce qu'il a récupéré et de rien d'autre. Ce que la marque fournit vit dans `brand/` ; ce qu'on ajoute pour l'outil métier vit dans `design/`. Les deux ne se mélangent pas : le jury doit voir où s'arrête la marque et où commencent nos arbitrages.

## Ce que disent les utilisateurs (faits du brief)

Régulateurs et régulatrices de circulation. Écran 24″ en salle de régulation, tablette 11″ en gare de triage. Page d'accueil ouverte 30 à 40 fois par jour.

1. « Quand j'ouvre l'outil, je veux savoir en cinq secondes ce qui ne va pas. Le reste, je m'en fiche. »
2. « Les camemberts, je ne les lis jamais. Je veux savoir si c'est pire qu'hier. »
3. « Sur le quai, avec le soleil et les gants, je n'arrive à rien faire sur la tablette. »
4. « Quand un train est arrêté, il faut que je prévienne le client dans l'heure. Aujourd'hui je le fais de tête. »

Périmètre : une seule page, sans back-end. Les données peuvent être modifiées, à condition de le signaler.

## Ordre de priorité en cas de conflit

1. Le brief et les quatre verbatims.
2. Le référentiel de marque sourcé.
3. unslop.
4. impeccable.
5. modern-web-guidance.

## Quelle skill pour quelle étape

Une seule skill de design pilote à la fois. Cette table remplace la règle de superpowers « invoquer toute skill qui pourrait s'appliquer » : ici, on n'invoque que ce qui est listé pour l'étape en cours.

| Étape | Skill | Usage |
|---|---|---|
| Cadrer, planifier, vérifier avant de dire « fini » | superpowers : `brainstorming`, `writing-plans`, `verification-before-completion` | Méthode uniquement, aucun avis de design |
| Auditer l'UX du prototype | impeccable : `critique`, `audit` | Heuristiques, accessibilité, responsive |
| Inventorier les tics d'IA du prototype | unslop : étapes 1 et 2 (`references/signs.md`) | Inventaire seulement à ce stade |
| Structurer la nouvelle page | impeccable : `shape`, mode Operate, `adapt`, `harden` | Hiérarchie, états, tablette, cas limites |
| Corriger la surface | unslop : les neuf passes, dans l'ordre | S'applique à la nouvelle structure |
| Coder | modern-web-guidance | Recherche avant d'écrire un motif HTML/CSS |
| Graphiques | `dataviz` (skill native) | Forme et couleurs des graphiques |
| Mesurer un contraste, dériver une couleur de statut | `color-expert` | Calcul et vérification uniquement, à partir des couleurs du référentiel |
| Contrôler | unslop (checklist), impeccable `audit` | En lecture seule |
| Un bug, un rendu inattendu | superpowers : `systematic-debugging` | Chercher la cause avant de corriger |

Arbitrages déjà posés entre skills :

- unslop interdit de changer les sections et leur ordre. Ici la mission est une refonte : le brief gagne, impeccable fixe la structure, unslop s'occupe ensuite de la surface.
- unslop vise des lignes de 32 à 36 px et des icônes de 16 px. Sur tablette, avec des gants et au soleil, les cibles tactiles et les contrastes sont dimensionnés pour l'usage réel.
- unslop veut un seul accent. La couleur de marque sert d'accent ; les couleurs de statut restent sémantiques et lisibles.
- impeccable encourage un moment animé. La page s'ouvre 30 à 40 fois par jour : pas d'animation d'entrée.
- impeccable signale les polices trop répandues. La police du référentiel de marque gagne.

`color-expert` sert à mesurer et à vérifier (contraste en plein soleil, écarts entre couleurs de statut). Elle ne choisit jamais une couleur de marque et ne propose pas de palette : les couleurs de départ viennent du référentiel, et toute couleur dérivée est un arbitrage soumis à Alexis.

Ne pas utiliser :

- `design-taste-frontend` (taste-skill). Écartée le 12/12 : conçue pour des sites vitrines, ses règles et son contrôle de fin de tour contredisent un outil métier dense.
- Les hooks automatiques (détecteur d'impeccable, hook de démarrage de superpowers) ne sont pas branchés et ne doivent pas l'être. Les contrôles sont explicites, faits par l'agent Contrôleur.
- `test-driven-development`, `using-git-worktrees`, `finishing-a-development-branch`, `writing-skills` : sans objet pour une page statique.

modern-web-guidance : télémétrie coupée par `.mwgrc`. Requêtes génériques uniquement, sans nom de projet ni de client.

## Qui écrit où

Les sessions ne partagent pas leur contexte ; elles se parlent par fichiers et par messages directs (voir « Communication entre sessions »). Chaque agent n'écrit que dans son dossier.

| Dossier | Propriétaire | Contenu |
|---|---|---|
| `memoire/` | 1. Pilote | État, registre des décisions, journal, prompts clés, ce qui n'a pas marché, temps |
| `brand/sncf/` | 2a. Référent marque SNCF | Sources, référentiel, zones grises, puis design system (`tokens.css`, `design-system.md`, `specimen.html`) |
| `brand/artefact3000/` | 2b. Référent marque Artefact 3000 | Idem pour la DA des rendus |
| `audit/` | 3. Auditeur | Audit du prototype |
| `design/`, `refonte/` | 4. Concepteur-intégrateur | Conception, puis page refondue |
| `controle/` | 5. Contrôleur | Rapports de contrôle (ne modifie rien ailleurs) |
| `rendus/` | 6. Intégrateur des rendus | Site de rendus à la DA Artefact 3000 |
| `case/` | personne | Brief et prototype d'origine, lecture seule |

Fichiers que les skills écrivent à la racine du projet. impeccable y range son contexte ; sans règle, le premier agent qui l'invoque le crée à sa façon, et deux marques se retrouveraient dans le même fichier.

| Fichier | Qui l'écrit | Règle |
|---|---|---|
| `PRODUCT.md` | 3. Auditeur, une seule fois | Faits du brief uniquement (utilisateurs, tâches, contraintes), validé par Alexis. Les autres agents le lisent sans le modifier. |
| `DESIGN.md` | 4. Concepteur-intégrateur, après validation de sa conception | Décrit la page refondue. Renvoie à `brand/sncf/tokens.css` pour les valeurs, qui restent la seule source. |
| `.impeccable/` | l'outil | Ne pas modifier à la main. |

`DESIGN.md` décrit la page SNCF : il ne vaut pas pour le site de rendus, qui suit la DA d'Artefact 3000. Tout autre fichier produit par une skill (copies de page, captures, rapports) va dans le dossier de l'agent qui l'a lancée.

## Convention des variables (`tokens.css`)

La même pour les deux marques, pour que ceux qui construisent n'aient qu'une logique à apprendre. Deux niveaux, noms en français :

- **Valeurs de la marque**, telles que relevées : `--ref-<famille>-<nom>`, par exemple `--ref-couleur-<nom dans la source>`, `--ref-police-<nom>`. Chaque ligne porte en commentaire sa source et sa date.
- **Rôles**, qui pointent vers une valeur de la marque : `--couleur-fond`, `--couleur-surface`, `--couleur-texte`, `--couleur-texte-secondaire`, `--couleur-accent`, `--couleur-bordure`, `--police-texte`, `--police-titre`, `--taille-<échelon>`, `--espace-<échelon>`, `--rayon-<échelon>`, `--ombre-<échelon>`.
- **Ajouts validés par Alexis le 12/12** (D-039), pour les deux marques : `--couleur-texte-inverse` (texte sur surface sombre), `--couleur-bordure-forte`, `--graisse-<nom>`, `--interligne-<nom>`, et des tailles nommées par usage (`--taille-titre-1`, `--taille-texte`…) quand la marque en fournit.
- **Seconde série d'ajouts, validée le 12/12** (D-046) : `--police-accent`, `--largeur-<nom>`, `--hauteur-entete`, `--duree-<nom>`, `--courbe-<nom>`. Les durées et les courbes ne servent qu'aux survols ; toute animation respecte le réglage « réduire les animations » du poste.

- **Troisième série, validée le 12/12** (D-061), pour les rôles tirés d'un composant de la marque : `--couleur-<composant>-<nom>` (`--couleur-champ-*`, `--couleur-tableau-*`, `--couleur-bandeau-*`, `--couleur-bouton-*`), `--taille-champ-<échelon>`, `--bordure-style-<nom>`. Chaque ligne cite en commentaire le composant et la variable d'origine.

Les pages n'utilisent que les rôles, jamais une valeur `--ref-` ni une valeur en dur. Les rôles propres à l'outil métier (statuts, alertes, densité) sont des extensions : fichier `design/extensions.css`, préfixe `--metier-`, chaque ligne commentée avec la décision d'Alexis qui la fonde.

## Mise en ligne

Un seul projet Vercel, déployé depuis la racine du dossier, par la CLI depuis le poste et jamais par l'intégration GitHub : les polices sont servies par le site mais absentes du dépôt (D-035). Les pages s'ouvrent donc de la même façon en local et en ligne, avec des liens relatifs (`../brand/sncf/tokens.css`), sans copie ni script.

- Page refondue : `/refonte/`. Site de rendus : `/rendus/`, vers lequel la racine redirige.
- Les fichiers bruts du process (`CLAUDE.md`, `agents/`, `memoire/`) sont servis tels quels ; le site de rendus les ouvre dans une page de lecture (`rendus/lire.html`), avec un lien vers le fichier brut (D-054).
- `vercel.json` interdit l'indexation de tout le site. La page refondue porte la mention « exercice fictif, non affilié à SNCF ».
- Rien ne part en ligne sans l'accord d'Alexis ; c'est le Pilote qui déploie.

## Communication entre sessions

Décidé par Alexis le 12/12 : les agents peuvent se parler directement, et chacun fait son rapport au Pilote. Les étapes clés et les décisions sur le projet passent par Alexis ; les questions banales, non.

- **Entre agents, librement** : questions de fait, précisions, demandes de source (« d'où vient cette couleur ? », « quelle taille de capture as-tu retenue ? »). Pas besoin de déranger Alexis.
- **Les décisions se prennent dans la session du Pilote** (décidé par Alexis le 12/12 à 15 h 12 : « demande a chaque agent de faire valider les décisions à trancher ici plutot que sur chaque conversation »). À un point d'arrêt, tu n'interroges pas Alexis dans ta session : tu écris tes points dans la rubrique « À trancher » de ton `RAPPORT.md`, tu envoies au Pilote un message court (chaque point, ses options, ta recommandation), et tu attends. Le Pilote regroupe, présente à Alexis, puis te renvoie sa décision mot pour mot. Si Alexis t'écrit quand même directement, sa parole vaut : applique-la et rapporte-la au Pilote.
- **Au Pilote, à chaque fois** : quand tu atteins un point d'arrêt, quand tu es bloqué. Un message court : ce qui est fait, les fichiers, ce qui attend une décision.
- **À Alexis, toujours, par le Pilote** : tout ce qui est une étape clé ou une décision (choix de sources, classement de l'audit, device, structure de la page, arbitrage de marque, modification de données, ce qui part en ligne). Deux agents ne tranchent jamais cela entre eux, même s'ils sont d'accord.
- **Trace** : un échange qui a changé ton travail se résume en deux lignes dans ton `RAPPORT.md` (qui, quoi, ce que ça a changé). Le reste n'a pas besoin d'être consigné.

Deux précautions de méthode :

- Le Contrôleur (5) ne lit rien et ne reçoit rien de l'agent 4 avant d'avoir fait son test des cinq secondes ; après, ils échangent librement.
- Le Référent marque SNCF (2a) répond aux questions de fait ; on ne lui envoie pas d'idée de design à faire confirmer.

Les sessions portent le nom de leur agent. Avant d'écrire à une session, vérifie son nom dans la liste des sessions.

## Format de remise

Chaque agent termine par un fichier `RAPPORT.md` dans son dossier (le Contrôleur écrit un `rapport-N.md` par passage, selon sa fiche), avec ces rubriques :

1. **Résultat** — ce qui est produit, en dix lignes au plus, avec les fichiers.
2. **Preuves** — sources, captures, lignes de code ; ce qui a été vérifié et comment.
3. **À trancher** — chaque point ouvert avec ses options et une recommandation.
4. **Décisions d'Alexis** — rempli après sa réponse : date, décision, raison.
5. **Ce qui n'a pas marché** — impasses, erreurs, corrections. Le jury le demande explicitement ; ne rien lisser.
6. **Prompts clés** — les consignes d'Alexis qui ont changé le cours du travail, mot pour mot.

Dire les choses telles qu'elles sont : un contrôle non fait se déclare non fait.

## Langue et forme

Tout est en français : interface, rapports, commentaires de code. Heures et dates au format français.
