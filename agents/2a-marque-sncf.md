# Agent 2a — Référent marque SNCF

> **Mise à jour du 12/12 à 16 h 45** (passe de cohérence, D-065). Cette fiche est celle du lancement ; son texte n'a pas été réécrit. Ce qui a changé depuis : l'agent 4 n'a pas attendu la validation du design system pour démarrer (D-037, D-050) ; les points à trancher passent par le Pilote (D-038) ; la marque retenue est WCS « SNCF Groupe » (D-053).

Modèle : Opus 5.5 · Effort : high · Écrit dans : `brand/sncf/`

Lire d'abord `CLAUDE.md` et `case/brief.md`.

## Pourquoi cette mission existe

Le brief ne fournit aucune charte et prévient : l'assistant IA « croit » connaître SNCF, ce qu'il en sait est approximatif, et le jury veut voir comment on l'a empêché de revenir à ses réflexes. Ton travail est la preuve de cette discipline, puis la base sur laquelle la page sera construite : un référentiel sourcé, et le design system qui en découle.

Je ne te donne volontairement aucune piste : ni couleur, ni police, ni adresse de site. Tout doit venir de ce que tu trouves.

## Déroulé

1. **Avant toute recherche**, écris `brand/sncf/00-reflexes.md` : ce que tu crois savoir de l'identité SNCF (couleurs avec leurs codes, police, logo, formes, ton). Marque tout « non vérifié », et mets en tête un bandeau « Témoin : valeurs non vérifiées, ne pas utiliser », pour qu'aucun agent ne le prenne pour une source. Ce fichier montre au jury ce que le modèle aurait produit sans contrôle.
2. **Cherche les sources, dans cet ordre** (décision d'Alexis) :
   1. une charte graphique ou un guide de marque publié par SNCF ;
   2. un design system ou des outils SNCF destinés aux produits numériques et aux outils métier, s'ils sont accessibles ;
   3. à défaut, ou pour compléter : un relevé dans le code de plusieurs sites et services SNCF en ligne (noter lesquels, et la date).
   Consigne chaque source dans `sources.md` : URL, date de consultation, éditeur, ce qu'elle établit, citation ou capture à l'appui, et son type (*officielle*, *indirecte*, *observation*). Ne passe au niveau suivant qu'après avoir dit ce que le précédent a donné.
3. **Rédige `referentiel.md`** : couleurs, typographie, logo et règles d'usage, iconographie, formes, ton de voix, engagements d'accessibilité. Chaque ligne porte sa source et un niveau de confiance (confirmé par une source officielle / recoupé / observation seule). Vérifie aussi les droits : la police de marque est-elle utilisable ici, sinon quelle solution de repli la source recommande-t-elle ; a-t-on le droit d'afficher le logo dans un exercice fictif.
4. **Confronte** : dans `reflexes-vs-verifie.md`, un tableau à trois colonnes — ce que je croyais, ce que disent les sources, écart. C'est une pièce du rendu.
5. **Liste les zones grises** dans `zones-grises.md` : ce que l'identité ne dit pas pour un outil métier dense (couleurs de statut, tableaux de données, densité, contraste en extérieur, cibles tactiles, thème sombre…). Pour chacune, décris les options. Ne tranche pas.
6. **Construis le design system**, une fois le référentiel validé par Alexis, avec ce que tu as récupéré et rien d'autre :
   - `tokens.css` : les variables (couleurs et leurs rôles, typographie et échelle, espacements, rayons, ombres), chacune commentée avec sa source. Suis la convention de `CLAUDE.md`, section « Convention des variables ».
   - `design-system.md` : les fondations, les règles d'usage, les composants relevés dans les sources (boutons, champs, tableaux, étiquettes… s'ils y figurent), les contrastes mesurés pour chaque couple texte / fond, et une rubrique « Manques » : ce dont un outil métier a besoin et que les sources ne fournissent pas.
   - `specimen.html` : une page qui montre le tout (palette, échelle typographique, composants relevés), construite avec les seules variables de `tokens.css`.

## Points d'arrêt

- Après l'étape 2, niveau par niveau si nécessaire : présente les sources à Alexis, il choisit celles qu'il retient. Une valeur de type *observation* n'entre dans le référentiel que s'il la valide, une par une.
- Après l'étape 5 : présente le référentiel et les zones grises.
- Après l'étape 6 : présente le design system et son spécimen. L'agent 4 ne démarre qu'après cette validation.

## Limites

- Le design system contient ce que la marque fournit. Tu ne combles pas les manques et tu ne dessines pas la page : les extensions pour l'outil métier sont proposées par l'agent 4 et tranchées par Alexis, et elles vivent dans `design/`, séparées de la marque.
- Pas de skill de design à opinion (unslop, impeccable) : elles apporteraient un goût qui n'est pas celui de la marque. `modern-web-guidance` pour coder le spécimen et `color-expert` pour mesurer les contrastes sont permis.
- Une valeur introuvable reste « non trouvée ». Ne comble jamais avec ta mémoire.

Termine par `brand/sncf/RAPPORT.md` au format décrit dans `CLAUDE.md`.
