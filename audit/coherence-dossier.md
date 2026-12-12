# Passe de cohérence sur les fichiers `.md` du dossier

Agent 3 (Auditeur) · 12/12/2026, de 16 h 33 à 16 h 45 · demandée par Alexis à 16 h 27 (D-065) · lecture seule hors de `audit/` et de `PRODUCT.md`

Ce relevé liste les endroits où deux fichiers disent au présent des choses incompatibles. Il ne corrige rien : chaque ligne nomme le propriétaire du fichier à reprendre.

## Ce qui fait foi

1. `memoire/decisions.md` : la décision la plus récente l'emporte.
2. L'état réel des fichiers (`brand/sncf/tokens.css`, `refonte/`, `rendus/*.html`).

Ne sont pas comptés comme contradictions : `memoire/journal.md`, `memoire/prompts.md`, les rubriques « Ce qui n'a pas marché » et « Décisions d'Alexis » des rapports. Ces textes sont chronologiques ; un état ancien y est normal.

## Gravité

- **1** : un fichier lu en premier, ou une consigne encore active, dit une chose fausse aujourd'hui. Un agent ou un juré qui s'y fie se trompe.
- **2** : état dépassé dans un fichier secondaire, ou décision du registre modifiée sans renvoi sur sa ligne.
- **3** : écart de formulation ou de détail, sans conséquence sur le travail.

## Relevé — lot « mémoire, fiches d'agents, `CLAUDE.md` »

Toutes les lignes citées ont été relues par moi à 16 h 37.

| N° | Gr. | Fichier A (ligne) | Fichier B (ligne) | Ce que dit A | Ce que dit B | Qui a raison | À corriger par |
|---|---|---|---|---|---|---|---|
| 1 | 1 | `memoire/ETAT.md` : 12, 56 | `memoire/ETAT.md` : 47 ; `memoire/decisions.md` : 66 | « 2a termine le design system SNCF […] depuis 15 h 52 » ; « design system en cours » | « Terminé à 16 h 06 : design system validé (D-060) » | B (D-060) | Pilote |
| 2 | 1 | `memoire/ETAT.md` : 16, 50, 58 | `memoire/decisions.md` : 64, 70 ; `design/RAPPORT.md` : 3 | L'agent 4 « prépare son point 5 » ; « point 5 (zones grises) ouvert à 15 h 52 » ; « zones grises de la marque à venir » | Zones grises Z-1 à Z-8 validées ; « point 5 envoyé à 15 h 58, validé à 16 h 04 » ; page remise à 16 h 12, reprise demandée à 16 h 24 | B (D-058, D-064) | Pilote |
| 3 | 1 | `memoire/ETAT.md` : 32 (O-23) | `memoire/decisions.md` : 53, 55, 64 | « À venir chez l'agent 4 : données à ajouter […] ; seuils de contraste et de taille de cible » | Données ajoutées et client du train décidés ; seuils pour la tablette décidés | B (D-047, D-049, D-058) | Pilote |
| 4 | 1 | `memoire/ETAT.md` : 20-21 | `memoire/ETAT.md` : 13, 15, 47 | Prochaine action : « attendre les messages de point d'arrêt de 2a, 2b et 3 » ; « quand le design system SNCF est validé : prévenir l'agent 4 » | 2a, 2b et 3 ont terminé ; le design system est validé | B. La rubrique « Prochaine action » est à réécrire | Pilote |
| 5 | 1 | `CLAUDE.md` : 125 ; `agents/6-integrateur-rendus.md` : 22, 25 | `memoire/decisions.md` : 60 ; `rendus/process.html` (43 liens `lire.html?f=`) | Les fichiers du process sont « servis tels quels ; le site de rendus y renvoie par liens relatifs » ; le site a trois pages | Les `.md` s'ouvrent dans une page de lecture, `rendus/lire.html`, avec un lien vers le fichier brut ; le site a quatre pages | B (D-054) | Pilote |
| 6 | 1 | `agents/1-pilote.md` : 16 ; `agents/LANCEMENT.md` : 11 ; `agents/2a-marque-sncf.md` : 33 | `agents/4-concepteur-integrateur.md` : 11 ; `memoire/decisions.md` : 43, 56 | L'agent 4 démarre quand l'audit et le design system SNCF sont validés ; « l'agent 4 ne démarre qu'après cette validation » | La structure démarre dès l'audit validé ; la construction hors marque commence avant le design system | B (D-037, D-050) | Pilote |
| 7 | 1 | `agents/2b-marque-artefact3000.md` : 19, 35 ; `agents/6-integrateur-rendus.md` : 34 | `memoire/decisions.md` : 41, 49 ; pieds de page de `rendus/*.html` | Les rendus « ne se présentent pas comme une publication du studio » | Signature « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne « Case de recrutement, document non officiel » | B (D-043, appuyée par D-035) | Pilote |
| 8 | 1 | `CLAUDE.md` : 3 ; `case/brief.md` : 1 | `memoire/decisions.md` : 49 ; `rendus/*.html` ; `brand/artefact3000/zones-grises.md` : 26 | « Case d'entretien Product Designer » | « le poste c'est UX/AI Designer » | Non tranché. Le brief nomme le case, Alexis nomme le poste de la signature. Le registre ne dit pas lequel vaut pour `CLAUDE.md`. **Question pour Alexis.** | Pilote, après réponse d'Alexis |
| 9 | 2 | `memoire/ETAT.md` : 31, 49, 57 | `memoire/decisions.md` : 63 | Classement « validé (D-036) », « à 15 h 10 » | Rangs 9 et 10 échangés à 16 h 00 | B (D-057). Ajouter le renvoi | Pilote |
| 10 | 2 | `agents/1-pilote.md` : 17 ; `agents/LANCEMENT.md` : 12 | `memoire/decisions.md` : 69 ; `memoire/ETAT.md` : 51 | Le Contrôleur est lancé une fois la « page construite et présentée à Alexis » | Lancé à 16 h 21, « sans attendre le retour d'Alexis sur la page » | B (D-063) | Pilote |
| 11 | 2 | `agents/4-concepteur-integrateur.md` : 37 | `memoire/decisions.md` : 55 | « Vérifie le rendu aux deux formats » | « page livrée aux trois formats » | B (D-049) | Pilote |
| 12 | 2 | `agents/4-concepteur-integrateur.md` : 28 | `agents/4-concepteur-integrateur.md` : 11 ; `memoire/decisions.md` : 56 | « Alexis tranche chaque point avant toute construction » | La construction hors marque commence avant le point 5 | B (D-050). La fiche se contredit entre ses lignes 11 et 28 | Pilote |
| 13 | 2 | `CLAUDE.md` : 84 | `CLAUDE.md` : 131 ; `memoire/decisions.md` : 24 | Les sessions « se parlent par fichiers » | « les agents peuvent se parler directement » | B (D-018). `CLAUDE.md` se contredit entre deux rubriques | Pilote |
| 14 | 2 | `memoire/SYNTHESE-BRIEF.md` : 62 | `memoire/decisions.md` : 53, 55, 64 | « Rien n'est encore tranché sur le design lui-même » | Device, structure, compteurs, délai client et zones grises sont tranchés | B. Le fichier annonce ligne 3 une mise à jour « à chaque décision de fond » | Pilote |
| 15 | 2 | `memoire/ETAT.md` : 14, 52 | `memoire/ETAT.md` : 35, 37 | L'agent 6 « fait maintenant la page de lecture », « depuis 15 h 54 » (ligne 52) ou 15 h 57 (ligne 14) | Page de lecture faite (O-29), nouveau Process monté (O-28) | B. Deux heures différentes pour la même reprise | Pilote |
| 16 | 2 | `memoire/decisions.md` : 13, 24, 32, 37, 38, 42, 54, 64 | `memoire/decisions.md` : 30, 44, 60, 49, 59, 63, 59, 70 | D-007, D-018, D-026, D-031, D-032, D-036, D-048 et D-058 se lisent comme en vigueur | D-024, D-038, D-054, D-043, D-048 puis D-053, D-057, D-053 et D-064 les remplacent, complètent ou modifient | Les décisions récentes. Le renvoi figure sur la ligne récente, pas sur l'ancienne : qui lit D-048 seule retient le vert de RLE | Pilote |
| 17 | 2 | `memoire/decisions.md` : 42 | `audit/RAPPORT.md` : 55 | Alternative écartée : monter l'animation au rang 5, « recommandation du Pilote et de l'Auditeur » | L'Auditeur recommandait le rang 7 ; le rang 5 était l'option B, celle de la revue indépendante | `audit/RAPPORT.md`. Alexis a dit « on garde la reco » | Pilote |
| 18 | 3 | `memoire/ETAT.md` : 59 | `memoire/ETAT.md` : 38, 51 | Point d'arrêt 4, « page construite, après contrôle — non atteint » | Page livrée, vue par Alexis, en reprise ; Contrôleur en attente | Les deux se tiennent, mais « non atteint » cache que la page existe | Pilote |
| 19 | 3 | `memoire/ETAT.md` : 39-40 ; `memoire/decisions.md` : 32 | `CLAUDE.md` : 122 | O-15 et O-17 demandent encore « confirmé ? » ; D-026 est « à confirmer par Alexis » | Le projet Vercel unique est décrit comme acquis | Sans réponse d'Alexis au registre. **Question pour Alexis**, ou clôture explicite par le Pilote | Pilote |
| 20 | 3 | `CLAUDE.md` : 122 | `memoire/ETAT.md` : 65 ; `memoire/decisions.md` : 41 | « déployé depuis la racine du dépôt » | « Déployer par la CLI depuis le poste, jamais par l'intégration GitHub » : les polices sont hors du dépôt | B (D-035). La phrase de `CLAUDE.md` laisse croire à un déploiement depuis GitHub | Pilote |
| 21 | 3 | `memoire/temps.md` : 17 | `memoire/temps.md` : 11-13 | « 0 h 00 au départ », cumul mis à jour « à chaque point d'arrêt » | Trois phases ouvertes, colonnes de durée vides, phase 3 sans fin | Le cumul n'a jamais été reporté | Pilote |

## Corrections faites dans mes propres fichiers

Faites à 16 h 36, avant ce relevé.

| Fichier | Ce qui était écrit | Ce qui est écrit maintenant |
|---|---|---|
| `PRODUCT.md` | « Non décidé à ce jour » : device, modèle de tablette, technique | Daté de la rédaction (14 h 35), suivi d'une note : device de référence et technique décidés depuis (D-049) |
| `audit/RAPPORT.md` § 2 | La revue indépendante « confirme les quatre premiers problèmes et leur ordre » | Elle retient les quatre mêmes, dans l'ordre de ma proposition initiale ; Alexis a ensuite placé la tablette en 1 |
| `audit/RAPPORT.md` § 3 | Les points 3.4 et 3.5 « restent ouverts » et sont « à venir » | Tranchés depuis chez l'agent 4 (D-047, D-049, D-058) |
| `audit/RAPPORT.md` § 4 | « on garde la reco » rattaché aux dimensions de capture | Rattaché à l'animation laissée en 7, ce que je recommandais ; les dimensions relèvent de « je valide » |
| `audit/audit.md` | « le référentiel est en cours (agent 2a) » ; seuils du soleil et des gants « à poser » | Référentiel validé depuis (D-053) ; seuils tranchés à la conception (D-058) |

## Vérifié, sans écart

- Dimensions de capture : 1920 × 1080, 1194 × 834 et 834 × 1194 partout où elles sont citées.
- Modèles et efforts des sept sessions : identiques entre les fiches, `agents/LANCEMENT.md` et `memoire/ETAT.md`.
- `memoire/ce-qui-na-pas-marche.md` : heures et durées cohérentes entre elles.
- Fin de la conception : 15 h 44 dans `memoire/temps.md` et `memoire/ETAT.md`, 15 h 46 dans `design/RAPPORT.md`. Pas un écart : Alexis valide à 15 h 44, l'agent 4 remet sa version 3 à 15 h 46 (`memoire/journal.md` : 101, 104).
- Les « présente à Alexis » et « arrête-toi » des fiches : couverts par `CLAUDE.md` ligne 13, qui dit de les lire comme « envoie tes points au Pilote ».

## Ce qui n'a pas été lu

- `memoire/journal.md` et `memoire/prompts.md` : consultés par recherche de mots, pas lus en entier.
- `.claude/skills/` et `.claude/skills-provenance.md`.
- `design/v1/` et les relevés de sites des deux marques.
- Les pages `rendus/*.html` : seuls la signature et la forme des liens ont été regardés.
