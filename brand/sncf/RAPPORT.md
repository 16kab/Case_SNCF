# Rapport de l'agent 2a, Référent marque SNCF

**État au 12/12/2026, 14 h 56 : étapes 1 à 5 faites, en attente de la validation d'Alexis.** Étape 6, le design system, pas commencée.

## 1. Résultat

- `00-reflexes.md` : ce que le modèle croyait de SNCF, écrit à 14 h 35, avant toute recherche. Porte le bandeau « Témoin ».
- `sources.md` : 7 sources, classées par niveau, de S1 à S7 ; sources écartées avec la raison.
- `comparaison-declinaisons-wcs.md` : ce qui change entre les quatre déclinaisons de WCS.
- `referentiel.md` : couleurs, rôles, statuts, contrastes mesurés, typographie, espacements, rayons, logo, icônes, composants, accessibilité. Chaque ligne porte sa source et son niveau de confiance.
- `reflexes-vs-verifie.md` : sur 8 codes couleur « connus » du modèle, un seul est en usage (dans un autre rôle), un est abandonné depuis 2019, six n'existent pas.
- `zones-grises.md` : 9 zones où la marque ne dit rien pour un outil métier, avec leurs options.

## 2. Preuves

- **Tokens WCS** : les 8 fichiers JSON (quatre déclinaisons) ont été téléchargés depuis le dépôt public, aplatis et résolus par script. Les valeurs du référentiel sont lues sur ces fichiers bruts, et non dans le rapport d'un sous-agent.
- **Code WCS** : copie du dépôt (commit `cb2d573`, 17/09/2026) pour la police (`src/style/global.scss`, ligne 9), les ombres (`elevation.scss`), les points de rupture, le logo (`stories/assets/images/sncf-groupe.svg`) et les icônes.
- **Contrastes** : formule WCAG 2.x calculée par script sur 19 couples.
- **Réflexes** : les huit codes « connus » ont été cherchés dans les tokens des quatre déclinaisons et dans `src/` ; sept en sont absents.
- **Pages web** : lues par des sous-agents de lecture (groupe-sncf.com bloqué en 403 ; Monotype, CB News, Bootstrap Métier et rle-group.com lus). Les citations viennent de leurs rapports. Les URL sont dans `sources.md`.

Non vérifié :
- les pages de documentation Storybook de WCS (elles ne s'affichent pas sans navigateur ; leur source `.mdx` a été lue à la place) ;
- l'aspect de chaque composant ;
- la licence de la police Avenir et de la police d'icônes.

## 3. À trancher

Avant le design system :
1. **Valider le référentiel** (`referentiel.md`).
2. **Police**
   - a. les fichiers Avenir publiés dans le dépôt WCS ;
   - b. seulement la pile de repli déclarée par WCS (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`) ;
   - c. Avenir en premier choix sans fournir les fichiers, avec cette même pile en repli.
   - Recommandation : c.
3. **Logo**
   - a. ne pas l'afficher ;
   - b. afficher le fichier du dépôt WCS, avec la mention « exercice fictif, non affilié à SNCF ».
   - Recommandation : b.
4. **Icônes**
   - a. Material Icons, que WCS utilise aussi ;
   - b. la police d'icônes SNCF du dépôt.
   - Recommandation : a.

Les zones grises (`zones-grises.md`) sont à trancher plus tard, avec les propositions de l'agent 4.

## 4. Décisions d'Alexis

| Date | Décision | Raison |
|---|---|---|
| 12/12/2026 | Bandeau « Témoin » en tête de `00-reflexes.md` (accepté par le Pilote, puis inscrit dans la fiche) | Qu'aucun agent ne prenne le témoin pour une source |
| 12/12/2026 | Une valeur seulement observée n'entre que validée une par une (CLAUDE.md, règle 2) | Question posée par l'agent 2a avant le départ |
| 12/12/2026 | Base de marque : WCS, déclinaison « SNCF Groupe » | Seule source officielle, publique et chiffrée ; entité fret dans le groupe |
| 12/12/2026 | Rail Logistics Europe : documentée, pas appliquée (option a) | Charte réservée aux employés, aucune valeur publique, pas de design system |
| 12/12/2026 | Sources retenues et pas de relevé dans le code des sites : mes recommandations, appliquées faute de réponse explicite d'Alexis et signalées comme telles | À confirmer par Alexis |

## 5. Ce qui n'a pas marché

- **groupe-sncf.com refuse la lecture automatisée** (HTTP 403), en anglais comme en français. Alexis a ouvert la page lui-même : les chartes des sociétés demandent un compte d'employé SNCF.
- **lareclame.fr et npmjs.com** refusent aussi la lecture (403).
- **Premières valeurs WCS rapportées par un sous-agent**, avec la fin du fichier résumée par l'outil. Le Pilote a demandé de ne rien inscrire sans lecture du fichier brut ; tout a été retéléchargé et relu par script.
- **Python absent** de la machine ; le traitement des JSON s'est fait avec Node.
- **Documentation WCS illisible sans navigateur** (Storybook) ; on a lu les sources `.mdx` du dépôt à la place.
- **Bootstrap Métier**, le seul kit SNCF conçu pour les outils métier, est abandonné depuis 2019 et ne donne aucune valeur de couleur.
- **Modèle** : la session a démarré sur Fable 5.2 au lieu d'Opus 5.5 prévu par la fiche ; l'écart a été signalé, et Alexis a basculé sur Opus 5.5 avant le départ. Aucune recherche n'avait été faite avant la bascule.

## 6. Prompts clés

- Alexis, avec une capture de la page « Identités de marque » : « le probleme de S1 c'est que meme moi je n'y ai pas acces, il faut un compte sncf employé mais y'a l'identité RLE qui pourrait nous allerr vu qu'on cible les régulateurs. Quelles sont tes recommandations ? »
- Alexis : « go pour le 1. Concernant le 2. on va prendre la solution a »

## Échanges avec d'autres agents

- **Pilote, avant le départ** : a tranché le bandeau du témoin et transmis à Alexis la question des valeurs observées. Effet : bandeau ajouté ; règle « une par une » inscrite dans CLAUDE.md.
- **Pilote, après le point d'arrêt 1** : a exigé de lire chaque valeur sur le fichier brut et demandé une comparaison des quatre déclinaisons. Effet : téléchargement et comparaison par script, et `comparaison-declinaisons-wcs.md`.
- **Pilote, 15 h 12** : nouvelle règle d'Alexis, les décisions se prennent dans la session du Pilote. Effet : mes points à trancher passent par cette rubrique et par un message au Pilote, et non plus par une question à Alexis dans ma session. Le Pilote présente mes points en cours (référentiel, police, logo, icônes, sources).
