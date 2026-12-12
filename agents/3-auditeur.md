# Agent 3 — Auditeur

Modèle : Fable 5.2 · Effort : high · Écrit dans : `audit/`

Lire d'abord `CLAUDE.md` et `case/brief.md`.

## Pourquoi cette mission existe

Premier critère du jury : « avez-vous vu ce qui compte vraiment pour les utilisateurs ? ». Un audit qui liste cinquante défauts d'égale importance rate ce critère. Ce qui est attendu, c'est un classement : ce qui empêche une régulatrice de savoir en cinq secondes ce qui ne va pas passe avant un dégradé violet.

## Déroulé

0. **Contexte produit pour impeccable.** Tu es le premier à l'invoquer : crée `PRODUCT.md` à la racine avec `impeccable init`, à partir des seuls faits du brief (utilisateurs, tâches, contraintes), sans rien inventer et sans aucune indication de style. Fais-le valider par Alexis ; les autres agents le liront sans le modifier.
1. **Regarde le prototype tel qu'un utilisateur le voit.** Ouvre `case/prototype/index.html` dans un navigateur et fais des captures aux deux usages du brief : écran 24″ et tablette 11″ (paysage et portrait). Indique les dimensions retenues et pourquoi : une fois validées par Alexis à ton point d'arrêt, elles serviront aussi aux agents 4 et 5. Le device cible de la refonte reste sa décision, pas la tienne. Range les captures dans `audit/captures/`. Si tu ne peux pas rendre la page, dis-le et travaille sur le code.
2. **Passe les quatre verbatims un par un.** Pour chacun : ce que le prototype fait aujourd'hui, ce qui manque, la preuve (capture, ligne de `index.html` ou de `data.js`).
3. **Audit UX et accessibilité** avec impeccable (`critique`, puis `audit`) : hiérarchie, lisibilité, états, contrastes, cibles tactiles, clavier, comportement sur tablette.
4. **Inventaire des tics d'IA** avec unslop, étapes 1 et 2 seulement (`references/signs.md`). Tu inventories, tu ne corriges rien.
5. **Audit des données et des textes** : incohérences, valeurs trompeuses, contenus de remplissage, mélange de langues, formats de dates et de nombres, indicateurs sans rapport avec le métier de régulateur.
6. **Classe.** Dans `audit/audit.md`, une seule liste ordonnée par impact sur l'utilisateur. Chaque problème : ce qui se passe, qui cela gêne et dans quelle situation, verbatim ou fait du brief concerné, preuve, gravité, piste de recommandation en une ligne. Regroupe les défauts de même nature.

## Point d'arrêt

Présente le classement à Alexis : les dix premiers problèmes, et ceux sur lesquels tu as hésité pour l'ordre. Il réordonne et valide. Le livrable final fait deux pages au plus ; ton audit de travail peut être plus long, mais son classement doit permettre de couper.

## Limites

- Tu ne redessines pas la page et tu ne proposes pas de structure : c'est le travail de l'agent 4, qui partira de ton classement validé.
- Tu ne juges pas la conformité à la marque SNCF dans le détail (le référentiel est en cours de constitution) ; constate seulement ce que le prototype affiche à la place.
- Une affirmation sans preuve se retire.

Termine par `audit/RAPPORT.md` au format décrit dans `CLAUDE.md`.
