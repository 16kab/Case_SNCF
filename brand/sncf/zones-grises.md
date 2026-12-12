# Zones grises : ce que la marque ne dit pas pour un outil métier dense

Agent 2a, 12/12/2026. Je décris les options sans trancher. Les arbitrages reviennent à Alexis ; une fois tranchés, ils vivent dans `design/extensions.css` (préfixe `--metier-`), jamais dans `brand/`.

**Mise à jour du 12/12/2026** : ces zones ont été tranchées par Alexis à 16 h 04, sur les propositions de l'agent 4 (points Z-1 à Z-8, D-058). Les options ci-dessous restent comme trace ; ce qui a été retenu est dans `memoire/decisions.md` et `design/`.

Base : la déclinaison « SNCF Groupe » de WCS (voir `referentiel.md`).

## 1. Couleurs de statut du métier

**Ce que dit la marque.** Quatre statuts génériques : succès, avertissement, critique, information. Chacun a un texte, une bordure et quatre intensités de surface.

**Ce qu'elle ne dit pas.**
- Comment traduire les états d'un train : à l'heure, en retard (léger ou fort), arrêté, client à prévenir, client prévenu.
- Combien de niveaux de gravité afficher.
- Quoi faire de « mieux ou pire qu'hier » (verbatim 2).

**Options.**
- a. Projeter les états sur les quatre statuts WCS tels quels. Par exemple : arrêté → critique, retard → avertissement, à l'heure → succès ou neutre.
- b. Garder les quatre teintes WCS, mais n'utiliser que leurs variantes qui passent le contraste. Il faut alors un arbitrage pour le vert et l'ambre (point 2).
- c. Ajouter des états métier sans couleur nouvelle : icône, libellé ou forme, en plus de la couleur.

## 2. Trois contrastes de statut de la marque échouent

**Mesuré.**
- Succès en texte, `#00b388` sur blanc : 2,69:1.
- Avertissement en bordure, `#daaa00` sur blanc : 2,16:1.
- Icône d'avertissement de `wcs-alert`, `#daaa00` sur son fond `#fcf5e1` : 1,98:1 (mesuré après lecture du composant).

Aucune n'atteint 3:1, le minimum pour un élément graphique, encore moins 4,5:1 pour du texte. L'engagement SNCF est le niveau AA des WCAG 2.0 au minimum.

**Options.**
- a. Utiliser les autres valeurs de la même gamme WCS : `vert.600` `#008566` (blanc dessus : 4,62:1) ; `ambre.700` `#4a412a` pour le texte (10,09:1) ; l'ambre seulement en surface, avec du texte foncé dessus (5,85:1).
- b. Afficher ces statuts sur une surface pleine plutôt qu'en texte ou en filet.
- c. Dériver une teinte plus foncée. Ce serait une couleur hors marque, à mesurer avec `color-expert` et à faire valider.

## 3. Contraste en plein soleil (tablette 11″ en gare de triage, verbatim 3)

**Ce que dit la marque.** Le niveau AA des WCAG 2.0 au minimum. Rien sur l'usage en extérieur.

**Options.**
- a. Viser AAA (7:1) pour les informations critiques. Le texte primaire (12,63:1), le texte secondaire (8,21:1), la marque et l'information passent déjà ; pas le critique sur blanc (5,96:1).
- b. Un mode « extérieur » plus contrasté, avec des graisses plus fortes. WCS fournit 800 et 900.
- c. S'en tenir au niveau AA, et compter sur la taille et la graisse.

## 4. Cibles tactiles avec des gants

**Ce que dit la marque.** Des tailles de composant : 24, 32, 40, 48 et 56 px. Aucune règle sur le tactile ni sur les gants.

**Options.**
- a. Prendre la plus grande taille WCS (`xl`, 56 px) pour les actions sur tablette.
- b. 48 px (`l`) partout, avec un espacement d'au moins 8 px entre deux cibles.
- c. Une taille propre à l'outil, au-delà de 56 px, pour les actions critiques comme « prévenir le client ». Ce serait une valeur hors marque.

## 5. Densité et tableau de données

**Ce que dit la marque.**
- Un composant de tableau (`grid`, avec pagination).
- Une échelle de texte qui descend à 12 px.
- Un espacement sur une base de 8 px.

Lu ensuite dans le code de `wcs-grid` : marges de cellule 8 × 16 px, aucun filet entre les lignes, une ligne sur deux en `#f5f9fc` (détail dans `design-system.md`).

Rien sur la densité : hauteur de ligne, nombre de lignes visibles, écran 24″ face à tablette 11″.

**Options.**
- a. Une seule densité pour les deux écrans.
- b. Deux densités : compacte au bureau, aérée sur tablette.
- c. Pas de tableau sur la page d'accueil : seulement les trains qui posent problème (verbatim 1). La décision relève de la structure de la page (agent 4), pas de la marque.

## 6. Graphiques

**Ce que dit la marque.** WCS n'a ni couleur de graphique ni composant de graphique. Bootstrap Métier (abandonné) listait un composant « Charts », mais sans valeur lue.

**Options.**
- a. Pas de graphique : des chiffres comparés à hier (verbatim 2).
- b. Des graphiques dans la gamme de bleus de la marque, avec les statuts pour les écarts.
- c. Une palette de graphiques dérivée de la palette `groupe` (`parme`, `corail`, `rose`, `orange` n'y ont pas de rôle). C'est un arbitrage : la skill `dataviz` et `color-expert` mesurent, Alexis tranche.

## 7. Thème sombre

**Ce que dit la marque.** Le manifeste WCS liste quatre déclinaisons, toutes claires. Pas de thème sombre, seulement une surface « inverse » `#333333`.

**Options.**
- a. Pas de thème sombre.
- b. Un thème sombre pour la salle de régulation : ce serait entièrement hors marque.

## 8. Ombres et profondeur

**Ce que dit la marque.** « Elevation is deprecated in the new design system » : le système actuel est sans ombre.

**Options.**
- a. Pas d'ombre : séparer par les bordures (1, 2 ou 4 px) et les surfaces (`#f4f5f6`, `#d7d7d7`).
- b. Réutiliser les anciennes ombres de WCS (`elevation.scss`), que la marque elle-même déclare abandonnées.

## 9. Ton de voix

**Ce que dit la marque.** Rien de public.

**Options.**
- a. Un ton neutre et factuel d'outil métier, défini par nous et signalé comme tel.
- b. Partir du vocabulaire des verbatims (« prévenir le client », « pire qu'hier »).

## 10. Police, logo, icônes : droits

### Police Avenir : écart de droits, accepté par Alexis

Décision d'Alexis du 12/12/2026 : option (a), on utilise les fichiers Avenir du dépôt WCS. L'écart est consigné tel quel :
- **Ce qui est établi**
  - Avenir est la police de marque (Monotype, S3 ; WCS, S4).
  - Le dépôt public WCS en distribue six fichiers `.woff` (`example/angular/public/fonts/`), et son guide de démarrage dit de les télécharger.
- **Ce qui ne l'est pas**
  - Aucune licence d'usage de la police hors de SNCF n'a été trouvée.
  - La licence MIT du dépôt couvre le code ; rien ne dit qu'elle couvre la police.
  - Avenir est une police commerciale de Monotype, que Monotype décrit comme déployée en interne chez SNCF.
- **Comment on limite l'écart**
  - Les fichiers sont dans `brand/sncf/polices/`, ignoré par git (le dépôt est public), et servis seulement par le site via la CLI Vercel, comme la police d'Artefact 3000 (D-035).
  - Jamais en base64.
  - La page porte la mention « exercice fictif, non affilié à SNCF ».

### Logo

Décision d'Alexis du 12/12/2026 : option (b), le fichier `sncf-groupe.svg` du dépôt WCS, avec la mention « exercice fictif, non affilié à SNCF ». Aucune règle d'usage publique (zone de protection, taille minimale) : la charte est réservée aux employés SNCF.

### Icônes

Décision d'Alexis du 12/12/2026 (D-051) : Material Icons, police copiée en local avec sa licence (Apache License 2.0). La police d'icônes SNCF, dont la licence n'a pas été trouvée, n'est pas utilisée ; elle ne sert qu'au comparatif (`comparatif-icones.html`).
