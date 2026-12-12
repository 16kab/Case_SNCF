# Les quatre déclinaisons de WCS : ce qui change

Agent 2a, 12/12/2026. Un fait établi pour aider Alexis à choisir, pas un choix.

## Méthode

- Les 8 fichiers de tokens (une paire primitive et sémantique par déclinaison) et le manifeste ont été téléchargés tels quels depuis `https://raw.githubusercontent.com/SNCFdevelopers/wcs/develop/design-tokens/tokens/`, le 12/12/2026.
- Dernière modification de ces fichiers : 16/05/2025, « feat(design tokens): new theme SNCF Groupe and JSON conversion script ».
- Un script les a aplatis, a résolu les références (`{primitive.color.bleu.700}` → `#003865`), puis a comparé chaque déclinaison à « groupe ». Les valeurs ci-dessous sont lues sur ces fichiers bruts, pas rapportées par un sous-agent.
- Le manifeste nomme les quatre déclinaisons : « sncf groupe », « sncf holding », « sncf reseau », « sncf voyageurs ».

## Ce qui ne change pas

Identique dans les quatre déclinaisons :
- **Typographie** : tailles, graisses et interlignages identiques. Aucune des quatre ne nomme de police.
- **Espacements et bordures** : espacements et épaisseurs de bordure identiques.
- **Texte et critique** : texte principal `#333333`, texte secondaire `#4d4f53`, critique `#c80e0e`.

## Ce qui change

| | groupe | holding | réseau | voyageurs |
|---|---|---|---|---|
| Nombre d'écarts avec « groupe » | — | 48 | 248 | 151 |
| Couleur primaire (nom dans la source) | `#003865` (`bleu.700`) | `#6558b1` (`parme.500`) | `#264fc4` (`bleu-acier.500`) | `#065654` (`vert.700`) |
| Rayon de base | 10 px | 4 px | 4 px | 12 px |
| Succès (texte, icône) | `#00b388` | `#00b388` | `#008056` | `#34e88e` |
| Avertissement (texte) | `#4a412a` | `#4a412a` | `#805900` | `#664400` |
| Information (fond d'action) | `#006aaa` | `#006aaa` | `#3c4eb8` | `#00468c` |
| Palette primitive | 16 familles | 16 familles, mêmes que groupe | 13 familles en plus, aux noms propres (`bleu-acier`, `bleu-cobalt`, `jaune-or`, `orange-mecanique`, `rouge-feu`, `vert-sapin`…) | 11 familles, dont `jaune` |

## En résumé

- **holding** : la même que groupe, à deux différences près : la couleur primaire (parme au lieu de bleu) et le rayon (4 px).
- **réseau** : la plus éloignée de groupe. Elle a sa propre palette nommée, des statuts plus foncés et des coins à 4 px.
- **voyageurs** : primaire vert, coins plus ronds (12 px), succès très clair.
- Aucune déclinaison fret, RLE ou Hexafret.

Au moment de cette comparaison, le contraste des couleurs de statut n'était pas encore mesuré. **Mesuré depuis (12/12/2026)**, par script (formule WCAG 2.x), sur la déclinaison retenue : `referentiel.md`, sections « Contrastes mesurés » et « Contrastes des composants ».
