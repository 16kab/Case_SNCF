# Contrôle de la page refondue — passage 2

Agent 5, Contrôleur, sur Opus 5.5. Samedi 12 décembre 2026.
- Parties A et B : captures à 16 h 59, envoyées au Pilote à 17 h 01 (`memoire/journal.md`).
- Partie C bis : mesures sur la page stable de 17 h 12 à 17 h 14, fichier terminé à 17 h 15. Ce sont les heures des fichiers.
- Une première version disait « à partir de 17 h 25 environ » : heure écrite sans lire l'horloge, corrigée.

Demande d'Alexis, transmise par le Pilote : « qu'il fasse La checklist d'unslop et l'audit d'impeccable ». Lecture seule.

**État de la page** : D-070 (délai dépassé, légende retirée, lien d'évitement agrandi) et D-071 (bouton téléphone sur les trains en retard) sont en place. L'agent 4 applique encore M1, m1 et m4. **Les mesures de cibles, d'écarts et de valeurs en dur seront refaites au signal « page stable »** (partie C). Ce qui, ci-dessous, dépend de l'état de la page est marqué *provisoire*.

Pièces :
- [`captures-2/`](captures-2/) : page à `?heure=12:32`, trois formats, tablette en tactile émulé, avec `mesures.json` ;
- sortie du détecteur d'impeccable, recopiée en B.

---

## A. Checklist d'unslop (fin de `unslop/SKILL.md`)

Arbitrages de `CLAUDE.md` appliqués :
- les seuils de ligne (32 à 36 px) et d'icône (16 px) ne valent pas ici, les cibles tactiles priment ;
- la couleur de marque sert d'accent ;
- pas d'animation d'entrée ;
- quand la marque et unslop divergent, la marque gagne (ordre de priorité n° 2 avant n° 3).

| Point de la checklist | Verdict | Preuve ou remarque |
|---|---|---|
| La direction est écrite et chaque passe la suit | Oui | `DESIGN.md`, `design/conception.md`, en-têtes de `styles.css` et `extensions.css`. |
| Espacements sur la grille de 4 px, choses égales de tailles égales | **Oui, avec une réserve** | Toutes les valeurs viennent de l'échelle WCS (2, 4, 8, 12, 16, 24… px) ; les compositions (`2 × 64`, `4,25 × 64` = 272 px, `56 + 24`) restent sur 4 px. Réserve : sur tablette, les lignes de trains n'ont pas toutes la même hauteur (57 px pour « Annulé », 76 px quand le détail passe sur deux lignes). C'est le contenu qui décide, ce n'est pas une valeur isolée. |
| Icônes, libellés, nombres alignés en colonnes | **Non** (*provisoire*, D-071) | Dans « Autres trains à surveiller », la ligne « Annulé » n'a pas de bouton téléphone. Son chevron et son étiquette sont donc décalés d'environ 64 px vers la droite par rapport aux lignes en retard (24″ : chevron à x = 1108 contre 1044, `captures-2/ecran-24p-…png`). Les étiquettes de statut ne sont plus alignées non plus. Voir **N1**. |
| Une gamme de neutres, trois rôles de texte, un accent assez contrasté | Oui | Gris de WCS. Texte primaire `#333333`, secondaire `#4d4f53` ; le tertiaire n'est pas utilisé pour du texte qui compte. Accent : bleu de marque `#003865` (11,98:1). Il sert au bouton principal, au menu (composant `wcs-tabs`), aux liens et au bouton téléphone : c'est plus que « rarement » au sens d'unslop, mais c'est le comportement des composants de la marque. |
| Ni dégradé de teinte, ni texte en dégradé, ni halo, ni ombre colorée | Oui | Le seul dégradé est celui du logo SNCF Groupe, fichier de la marque, intouchable. Aucune ombre. |
| Aucun emoji | Oui | — |
| Un seul jeu d'icônes, une seule taille et un seul trait | **En partie** | Un seul jeu (Material Icons, D-051), mais quatre tailles : 17,5, 21, 24 et 27 px au doigt. Elles suivent la taille du texte qu'elles accompagnent, à 1,25 ou 1,5 fois. C'est cohérent ; ce n'est pas uniforme. Désaccord de goût, pas un défaut. |
| Police choisie pour le caractère ; graisses 400 à 600 ; ni capitales espacées, ni italique, ni approche négative | **Écart assumé** | La police est Avenir, celle de la marque (priorité au référentiel). Graisses 400, 500 et **800**, avec 900 chargée : unslop proscrit 700 à 900. La graisse forte est celle des titres WCS et la règle Z-3 de D-058 (« graisse forte pour ce qui se lit pour agir ») : la marque gagne. Ni capitales, ni italique, ni approche négative. |
| Écritures de droite à gauche, chinois, japonais, coréen | Sans objet | `lang="fr"`. |
| Ni point d'exclamation, ni point final sur un texte court, ni titre d'accueil, ni promesse invérifiable | Oui | Le « ! » de la comparaison est une icône, pas du texte (`aria-hidden`). Aucun point final sur les libellés ; le pied de page est une phrase complète. |
| Nombres dans un seul format, chiffres tabulaires | Oui | Heures toujours en « 11 h 20 ». `tabular-nums` sur les compteurs, l'échéance, les numéros de train et l'horloge (`styles.css:189, 295, 393, 513`). |
| Rayons emboîtés cohérents | Oui | Rayon unique de 10 px (WCS), contenu coupé au rayon du bloc (`overflow: clip`). Unslop voudrait 12 à 16 px pour les cartes ; la marque n'a qu'un rayon, elle gagne. |
| États des lignes de tableau distincts | **En partie** | Pas de tableau (D-058 : des listes). Repos, survol, appui et focus des lignes sont distincts (focus vérifié au passage 1). L'état déplié (`aria-expanded`) n'a pas été regardé à l'écran. |
| Les boutons partagent le rayon des contrôles | Oui | 10 px partout, bouton téléphone compris. |
| Une grande zone d'accueil (« hero ») avec un vrai visuel | Sans objet | Outil métier : il n'y en a pas. |
| Premier écran composé d'un bloc, sans bande vide morte | **Non** | Le pied de page ne descend pas en bas de la fenêtre. À l'écran 24″, une bande blanche suit le pied de page : environ 110 px à 11 h 48, environ **380 px à 12 h 32** (`captures-2/ecran-24p-…png`). Le contenu raccourcit au fil de la journée et la bande grandit. Voir **N2**. |
| Ni mouvement en boucle ou élastique, une seule courbe, aucune propriété de mise en page animée | Oui | Aucune animation ni transition dans `styles.css`, comme le veut le projet (« pas d'animation d'entrée »). |
| Test du gabarit : la page irait-elle à un autre produit ? | Non, elle est propre au métier | Trains, clients, délai d'une heure, incidents, glyphes de comparaison à hier : rien d'interchangeable. |

**Bilan unslop** : 11 points sur 14 applicables tenus ou assumés au nom de la marque. Deux échecs, N1 et N2, et un point partiel (taille des icônes, de l'ordre du goût).

---

## B. Audit d'impeccable (`impeccable/reference/audit.md`)

Détecteur lancé en local :
- **sur la page rendue** : `impeccable detect --viewport 1920x1080` puis `--viewport 1194x834`, URL `file:///…/refonte/index.html?heure=12:32` ;
- **sur les sources** : `refonte/`, `design/extensions.css` et `brand/sncf/tokens.css`. Le détecteur prévient qu'il ne fait alors que de la recherche de motifs et que ses résultats sont incomplets.

Télémétrie déjà coupée (D-030).

**Non fait volontairement** : l'enregistrement du rapport chez Impeccable (`audit-storage write`). Il peut envoyer le rapport à un service extérieur, et rien ne part en ligne sans l'accord d'Alexis. À lui de décider s'il le veut.

### Ce que dit le détecteur

| Règle | Où | Format | Vérification en contexte |
|---|---|---|---|
| `cramped-padding` ×3 | étiquettes de statut (`.etiquette`) | 24″ et tablette | **Vrai, mais voulu.** Marge interne de 2 px en haut et en bas (`styles.css:236`), forme de `wcs-badge`. À l'écran le texte ne touche pas le contour (captures). P3. |
| `tight-leading` ×4 | textes en interligne 1,2 | tablette seulement | **Vrai.** `--interligne-moyen` = 1,2 (valeur WCS) s'applique aussi aux détails de ligne qui passent sur deux lignes sur tablette (« parti à 10 h 57 au lieu de 10 h 40 »). Sur deux lignes, 1,2 serre la lecture au soleil. P2, voir **N3**. |
| `flat-type-hierarchy` (avis) | h1 16 px, corps 16 px, h2 18 px | 24″ | **Faux positif en partie.** Le h1 est le nom de l'outil dans le bandeau, à 16 px comme `wcs-header`. La hiérarchie de la page vient des nombres des compteurs (30 px et plus) et de la graisse. Le détecteur note lui-même que « weight separates headings ». |

### Notes par dimension

| # | Dimension | Note | Constat principal |
|---|---|---|---|
| 1 | Accessibilité | 3 | AA tenu partout ; clavier, focus et noms accessibles bons (passage 1). Manques : 7:1 non tenu sur les statuts (M2 : non tranché quand ces lignes ont été écrites, vers 17 h 01 ; tranché depuis par D-074, option (a) : les statuts sont hors du périmètre du 7:1), lecteur d'écran non essayé. |
| 2 | Performance | 3 | Aucune bibliothèque, aucune image hors du logo SVG, polices en local. La police d'icônes est un TTF complet de 357 Ko (`MaterialIcons-Regular.ttf`), ni WOFF2 ni sous-ensemble, pour une dizaine de glyphes. P3. |
| 3 | Thèmes | 3 | Tout passe par les rôles (pas de valeur en dur au passage 1, à revérifier). Pas de thème sombre, mais c'est une décision (D-058 : ni mode extérieur, ni thème sombre), pas un oubli. |
| 4 | Adaptatif | 3 | Trois formats sans défilement horizontal, requêtes de conteneur, deux densités selon le pointeur. Cibles de 56 et 80 px. Reste l'écart entre cibles voisines (M1, en cours de correction) et le bouton téléphone collé à la ligne (*provisoire*, **N4**). Agrandissement du texte non essayé. |
| 5 | Cohérence de l'implémentation | 3 | Système propre au produit, rôles nommés, décisions citées dans le code. Écarts isolés : N1 (colonnes), dérive de documentation m5 (corrigée depuis, selon le Pilote). |
| | **Total** | **15/20** | **Bon** (barème : 14 à 17) |

**Verdict de cohérence : réussi.** L'implémentation exprime un système propre à ce produit :
- les rôles `--metier-` sont branchés sur la marque ;
- chaque arbitrage cite sa décision ;
- le détecteur ne trouve aucun motif générique d'IA (ni dégradé, ni halo, ni grille « bento », ni filet latéral épais).

### Constats classés (échelle d'impeccable P0 à P3)

Il n'y a ni P0 ni nouveau P1. Les P1 déjà connus, au moment de l'écriture (vers 17 h 01), restaient M1 (en correction) et M2 (non tranché à cette heure-là). Depuis, M1 est corrigé et mesuré (partie C bis), et M2 est tranché par D-074, option (a), comme le dit la rubrique « Décisions d'Alexis ».

**N1 [P2] Colonnes rompues dans « Autres trains à surveiller »** (*provisoire*, D-071)
- *Où* : lignes sans bouton téléphone (train annulé). Les chevrons et les étiquettes ne sont plus dans la même colonne.
- *Effet* : l'œil qui descend la liste pour lire les retards rencontre une étiquette décalée.
- *Piste* : réserver la place du bouton sur toutes les lignes, ou mettre le bouton dans une colonne fixe.
- *Catégorie* : cohérence, mise en page.

**N2 [P2] Bande blanche sous le pied de page à l'écran 24″**
- *Où* : la page n'occupe pas toute la hauteur de la fenêtre. La bande fait environ 380 px à 12 h 32.
- *Effet* : en fin de journée, la page paraît inachevée ; le pied de page flotte au milieu de l'écran.
- *Piste* : pied de page collé en bas quand le contenu est court (page en grille sur toute la hauteur de la fenêtre).
- *Catégorie* : mise en page.

**N3 [P2] Interligne de 1,2 sur les détails qui passent sur deux lignes, sur tablette**
- *Où* : `.ligne-bouton` et `.ligne-incident` (`styles.css:488`), qui héritent de `--interligne-moyen`.
- *Effet* : deux lignes serrées, à lire au soleil.
- *Piste* : `--interligne-large` pour les détails, la valeur de WCS que le corps de page utilise déjà (`styles.css:37`).
- *Catégorie* : accessibilité et lisibilité.

**N4 [P1 si confirmé] Le bouton téléphone touche la ligne dépliable : 0 px d'écart au doigt** (*provisoire*)
- *Preuve* : `captures-2/mesures.json`, tablette paysage. La ligne LO-40350 s'arrête à x = 629, le bouton « Contacter le client de LO-40350 » commence à x = 629 et mesure 56 × 56.
- *Effet* : avec des gants, un appui à côté du téléphone déplie la ligne, ou l'inverse. Même règle que M1 (16 px, D-058).
- *Ce qui est bon* : le nom accessible est explicite (« Contacter le client de LO-40350 »).
- À remesurer après la correction de M1.

**N5 [P3] Police d'icônes non optimisée** : TTF complet de 357 Ko. Un WOFF2 ou un sous-ensemble suffirait. Sans effet réel en local.

**N6 [P3] Étiquettes à marge interne de 2 px** : signalées par le détecteur ; c'est la forme de `wcs-badge`, je recommande de laisser en l'état.

### Ce qui marche (à garder)

- Statuts toujours lisibles sans la couleur : un mot et une icône.
- Aucune valeur en dur ; chaque arbitrage est commenté avec sa décision.
- Deux densités selon le type de pointeur, et non selon la largeur : juste pour une tablette en salle comme sur le quai.
- Clavier complet, focus de la marque, noms accessibles explicites sur les boutons d'action.
- **L'état « délai dépassé »** se lit d'un regard (*provisoire*, mesures à faire) :
  - le bouton passe au rouge critique ;
  - « Délai dépassé depuis 12 min » s'affiche dessous en rouge ;
  - « Reste … » disparaît ;
  - calcul exact : 12 h 32 − 12 h 20 = 12 min.
- **Remarque sur cet état** : WCS n'a pas de bouton rouge (`referentiel.md` § 1, `wcs-button` : « aucune variante » de couleur). Ce bouton est donc une extension de l'outil, décidée par Alexis (D-070). Je vérifierai à « page stable » qu'il passe par un rôle `--metier-` et qu'il est déclaré comme tel.

---

## C. Reste à faire au signal « page stable »

1. M1 : écarts entre lignes de trains et lignes repliées, le menu restant tel quel.
2. N4 : bouton téléphone (taille, écart avec la ligne et le chevron, nom accessible) ; mention « Client contacté à … ».
3. Délai dépassé : contraste du bouton rouge et de la mention, taille au doigt, rôle utilisé.
4. Bas de page sans légende ; lien d'évitement agrandi.
5. Recherche de valeurs en dur dans `refonte/` et `design/extensions.css`.
6. m1 (texte du train qui ne descend plus) et m4 (« SNCF Groupe »).
7. Trois trains arrêtés dans le premier écran de la tablette. **Aucune heure du scénario ne les montre** : `data.js:97-105` ne superpose jamais plus de deux arrêts (09 h 12 à 12 h 30 avec 11 h 20 à 13 h 10, puis 20 h 00 à 22 h 20 avec 21 h 30 à 22 h 30). Pour le vérifier, il faut ajouter un arrêt dans la copie de la page chargée en mémoire, sans toucher aux fichiers, et le dire comme tel. Sinon, le point reste « non vérifié ».

## C bis. Mesures sur la page stable (captures de 17 h 12 à 17 h 14)

Pièces :
- [`captures-3/1148/`](captures-3/1148/) et [`captures-3/1232/`](captures-3/1232/) : trois formats, tablette en tactile émulé, `mesures.json` ;
- [`captures-3/contact/`](captures-3/contact/) : parcours du bouton de contact, [`outils/parcours-contact.mjs`](outils/parcours-contact.mjs).

| # | Point | Verdict | Preuve |
|---|---|---|---|
| 1 | **M1** : écarts au doigt entre lignes de trains et lignes repliées | **Tient** | Aucun écart sous 16 px hors menu, en paysage comme en portrait, à 11 h 48 et à 12 h 32 (`mesures.json`). Lignes de trains : 82 px de haut, 17 px entre deux lignes (y = 668, 767, 867…). Le menu reste à 0 px, comme décidé. À la souris (24″), les lignes se touchent toujours (0 à 1 px) : c'est conforme, les 16 px ne valent qu'au doigt (`extensions.css:107`). |
| 1 | **N4** : bouton téléphone et ligne dépliable | **Tient** | Paysage : la ligne s'arrête à x = 613, le bouton commence à x = 629 (16 px). Bouton de 56 × 56. À la souris : 48 × 48, écart de 8 px. |
| 2 | **Délai dépassé** (12 h 32) | **Tient** | Bouton bleu ordinaire, 11,98:1, 80 px de haut au doigt. « Délai dépassé depuis 12 min » en rouge dessous : 5,96:1, 16 px au doigt, 14 px à la souris. Plus aucun rôle `--metier-bouton-critique-*` (recherche dans `refonte/` et `extensions.css` : rien). La mention est sous le seuil de 7:1, mais elle n'est pas dans le périmètre de M2 (a), qui couvre le train, l'échéance et le bouton : **conforme à la décision**. |
| 3 | **Autres trains** : bouton sur toutes les lignes, alignement (N1) | **Tient** | Cinq boutons sur cinq lignes à 11 h 48, train annulé compris, tous en x = 629 (paysage) et x = 1073 (24″). Chevrons et étiquettes en colonne : N1 a disparu. |
| 3 | Nom accessible | **Tient** | « Contacter le client de LO-40330 » et suivants ; `aria-expanded` et `aria-controls` présents (`app.js:336`). |
| 3 | Parcours du train annulé (LO-40330) | **Tient** | Contacter → Téléphone (02 61 91 00 11) / Mail / Retour → « Client contacté » → mention « Client contacté à 11 h 48 par téléphone » sous le texte (paysage), le focus revient sur le bouton de contact. |
| 3 | Mention aux deux largeurs | **Tient** | Tablette : sous le détail du train (y = 658, étiquette à y = 631). 24″ (dès 1 800 px) : sur la ligne de l'étiquette, à sa gauche (y = 592 contre 589). |
| 3 | Coût annoncé par l'agent 4 | **Constaté** | En tablette paysage à 11 h 48, on voit la première ligne de « Autres trains » entière et le haut de la seconde. Le chiffre de 99 px annoncé correspond à 82 px de ligne plus 17 px d'écart. |
| 4 | **m1** : le texte du train ne descend plus | **Tient** | « LO-40346 » à y = 277 avant et après l'appui sur « Prévenir le client ». |
| 4 | **m4** : texte de remplacement du logo | **Tient** | `alt="SNCF Groupe"` (`index.html:21`). |
| 4 | **N2** : bande blanche sous le pied de page | **Tient** | `body` en `min-block-size: 100dvh` (`styles.css:45`) : à 12 h 32, à l'écran 24″, le pied est collé en bas de la fenêtre (`captures-3/1232/ecran-24p-…png`). |
| 4 | **N3** : interligne des détails | **Tient** | `.ligne-detail` en `--interligne-large` (`styles.css:546`). |
| 5 | Valeurs en dur et rôles | **Tient** | `refonte/` : aucune couleur hexadécimale, `rgb` ou `hsl`, aucun `px` hors des seuils de conteneur (899, 575, 900, 1800 px, déjà déclarés). `extensions.css` : uniquement des `var(--…)` ; l'en-tête des trains arrêtés pointe sur `--couleur-surface-inverse` (m5 réglé). |
| 6 | Trois trains arrêtés dans le premier écran | **Non vérifié** | Aucune heure du scénario n'en montre trois (`data.js:97-105`, deux au plus). L'ajout d'un arrêt dans la page chargée en mémoire n'a pas reçu l'accord d'Alexis. |
| 7 | Pied de page resté clair | **Tient** | `background: var(--couleur-surface-secondaire)`, texte secondaire (`styles.css:662-663`) ; il ne passe plus par `--couleur-pied-*`. À l'écran : gris très clair. |

**Constat de méthode** : le choix d'un contact est gardé d'un chargement à l'autre de la page.
- Au deuxième et au troisième format de mon parcours, le train LO-40330 était déjà noté « contacté » : mon script recharge l'adresse dans le même profil de navigateur, et la page avait gardé le choix fait au format précédent.
- Le parcours complet n'a donc été rejoué qu'en paysage ; aux deux autres formats, seule la mention a été vérifiée.
- C'est un comportement de la page, pas un défaut : « Réinitialiser la démonstration » remet tout à zéro. Le jury doit le savoir avant la démonstration.

**Ce qui n'a pas marché ici** : la capture `contact-tablette-paysage.png` a été prise sans émulation tactile (oubli dans `parcours-contact.mjs`) : elle montre la densité de bureau. Le parcours fonctionnel reste valable ; toutes les mesures de taille et d'écart viennent de `mesures-refonte.mjs`, qui émule le tactile.

## Décisions d'Alexis (transmises par le Pilote, 12/12/2026)

- Constats envoyés à l'agent 4 : N1, N2, N3, N4, avec M1, m1 et m4. N5 n'est pas retenu, il est noté pour la restitution ; N6 non plus, c'est la forme de `wcs-badge`.
- **Délai dépassé** : « ok remet le bouton en bleu mais laisse le texte en rouge en dessous ». À vérifier : bouton bleu ordinaire, mention rouge dessous, plus aucun rôle `--metier-bouton-critique-*`.
- **Bouton de contact** : il vaut aussi pour le train annulé. N1 doit disparaître de lui-même ; à vérifier sur l'alignement des colonnes.
- **M2** : option (a), le 7:1 vise le train, l'échéance et le bouton ; c'est à écrire dans `conception.md` et `DESIGN.md`. À constater, pas à remesurer.
- **Pied de page** : il reste clair. Il ne passe plus par les rôles `--couleur-pied-*`, que 2a aligne sur `wcs-footer` (foncé). À vérifier : le pied n'a pas viré au foncé.
- **Rapport chez Impeccable** : « on ne l'enregistre pas ».

## Ce qui n'a pas marché

- **Premier lancement du détecteur sur les seules sources** : il ne fait alors que de la recherche de motifs et ne trouve presque rien. Relancé sur la page rendue (URL `file://`), où il trouve les vrais constats.
- **Trois sorties en erreur dans PowerShell** : le code de sortie 2 du détecteur signifie « constats trouvés », pas une panne. Lu comme tel.
