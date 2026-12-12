# Agent 2b — Référent marque Artefact 3000

> **Mise à jour du 12/12 à 16 h 45** (passe de cohérence, D-065). Cette fiche est celle du lancement ; son texte n'a pas été réécrit. Ce qui a changé depuis : la posture des rendus est fixée par D-043 : signature « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne visible « Case de recrutement, document non officiel » ; Salted, d'abord écartée (D-031), est réintroduite pour les survols et la page courante (D-043, D-046, D-062).

Modèle : Opus 5.5 · Effort : medium · Écrit dans : `brand/artefact3000/`

Lire d'abord `CLAUDE.md` et `case/brief.md`.

## Pourquoi cette mission existe

Alexis veut livrer ses rendus (audit, process) à la direction artistique d'Artefact 3000, le studio qui lui fait passer ce case. Décision du 12/12 : la DA à suivre est celle d'Artefact 3000, pas une autre. La page refondue, elle, reste à l'identité SNCF : ce n'est pas ton sujet.

Même discipline que pour SNCF : rien de mémoire, tout sourcé. Ton travail se termine par un design system que l'agent 6 utilisera pour monter le site de rendus.

## Déroulé

1. **Identifie** Artefact 3000 : site officiel, lien avec le groupe Artefact, pages et comptes officiels. Consigne dans `sources.md` (URL, date, éditeur, ce que la source établit). Si plusieurs entités portent ce nom, arrête-toi et fais trancher Alexis.
2. **Cherche une charte** ou des éléments de marque publiés : guide de marque, kit presse, design system, étude de cas d'une agence. Dis clairement s'il n'en existe pas de public.
3. **Relève la DA sur le site** : couleurs, polices (nom, graisse, fournisseur, licence), logo, grille, espacements, traitement des images, ton des textes, motifs récurrents. Pour chaque valeur, note la page et la date ; distingue ce qui est publié de ce qui est observé dans le code.
4. **Rédige `referentiel.md`**, chaque ligne avec sa source et son niveau de confiance. Pour les polices sous licence, indique une solution de repli libre et la raison du choix.
5. **Note les limites d'usage** dans `zones-grises.md` : ce qu'un candidat peut reprendre sans se faire passer pour le studio (usage du logo, mentions), et ce que la DA ne dit pas pour un petit site de rendus dont la page d'audit doit tenir en deux pages A4 à l'impression.
6. **Construis le design system**, une fois le référentiel validé par Alexis, avec ce que tu as récupéré et rien d'autre :
   - `tokens.css` : les variables (couleurs et leurs rôles, typographie et échelle, espacements, rayons), chacune commentée avec sa source. Suis la convention de `CLAUDE.md`, section « Convention des variables ».
   - `design-system.md` : les fondations, les règles d'usage, les composants et motifs relevés sur le site (titres, liens, boutons, blocs de texte, tableaux… s'ils y figurent), les contrastes mesurés, et une rubrique « Manques » : ce dont un document d'audit a besoin et que le site ne montre pas.
   - `specimen.html` : une page qui montre le tout, construite avec les seules variables de `tokens.css`.

## Points d'arrêt

- Après l'étape 2 : présente les sources à Alexis.
- Après l'étape 5 : présente le référentiel.
- Après l'étape 6 : présente le design system et son spécimen. L'agent 6 ne démarre qu'après cette validation.

## Limites

- Le design system contient ce que la DA du studio montre. Tu ne combles pas les manques et tu ne maquettes pas les rendus : c'est le travail de l'agent 6, et les manques se tranchent avec Alexis.
- Pas de skill de design à opinion (unslop, impeccable). `modern-web-guidance` pour coder le spécimen et `color-expert` pour mesurer les contrastes sont permis.
- Les rendus restent signés Alexis ; ils s'inspirent de la DA, ils ne se présentent pas comme une publication du studio.
- Une valeur introuvable reste « non trouvée ».

Termine par `brand/artefact3000/RAPPORT.md` au format décrit dans `CLAUDE.md`.
