# Conception de la page refondue — structure

Agent 4 (Concepteur-intégrateur) · 12/12/2026 · phase A, points 1 à 4 et 6 · **proposition, rien n'est validé**

Ce document ne contient aucune couleur, aucune police, aucune valeur de marque : le design system SNCF n'est pas encore validé. Le point 5 de la phase A (zones grises de la marque) viendra après ; les questions qu'il faudra y poser sont listées au § 7.

Fil de fer : `design/fil-de-fer.html` (noir, blanc, gris, police par défaut du navigateur). Captures aux trois formats validés : `design/captures/fil-de-fer-*.png`. Mesures : `design/fil-de-fer-mesures.json`.

Chaque choix ouvert porte un numéro **T-n** ; ils sont repris dans « À trancher » de `design/RAPPORT.md`.

## 1. Device de référence — T-1

Le brief laisse le choix, « à justifier ». Il ne dit pas quelle part des 30 à 40 ouvertures se fait sur tablette ; je ne la suppose pas.

| Option | Ce que ça veut dire | Conséquences |
|---|---|---|
| **A. Tablette 11″ en paysage (1194 × 834)** — recommandée | La page est dimensionnée pour le quai : texte, cibles et quantité d'information sont réglés là. L'écran 24″ reçoit les mêmes éléments, avec plus de choses visibles à la fois. | Tout ce qui passe sur le quai passe en salle ; l'inverse est faux (problème 1 de l'audit). Coût : la page est moins dense en salle que ce qu'un écran 24″ permettrait. |
| B. Écran 24″ (1920 × 1080) | La page est pensée dense pour la salle, puis adaptée à la tablette. | C'est ce que le prototype a fait, en pire. Le risque est de retrouver une version comprimée sur le quai. |
| C. Tablette 11″ en portrait (834 × 1194) | Une seule colonne partout. | Le plus contraint ; en paysage et en salle, la moitié de l'écran reste vide ou s'étire. |

Recommandation : **A**. Vous avez placé la tablette au rang 1 de l'audit ; c'est le support où la page échoue complètement aujourd'hui, et c'est le plus exigeant (soleil, gants, petite surface). La page reste livrée aux trois formats validés : le portrait passe sur une colonne, le 24″ garde deux colonnes plus larges. Le device de référence est celui sur lequel le Contrôleur fera son test des cinq secondes et sur lequel vous présenterez.

Je n'ai aucun élément pour choisir entre paysage et portrait sur le quai (le brief ne le dit pas). Je propose le paysage comme référence et le portrait comme format vérifié.

## 2. Hiérarchie — T-2

### Ce que l'on voit dans les cinq premières secondes

Dans l'ordre de lecture. Chaque bloc renvoie à un verbatim (V) ou à un problème de l'audit (P).

| Ordre | Bloc | Ce qu'il dit | Fondé sur |
|---|---|---|---|
| 0 | **Bandeau** | Nom de l'outil, date, « Situation à 11 h 48 », nombre de trains suivis. | P6 (rien n'est daté) |
| 1 | **Quatre compteurs comparés à hier** | Trains arrêtés, trains en retard, retard cumulé au départ, incidents ouverts. Sous chaque nombre, en toutes lettres : « Pire qu'hier : +2 », « Mieux qu'hier : −1 », « Comme hier ». Une ligne précise la référence : hier à la même heure. | V1 (combien de choses ne vont pas), V2 (pire qu'hier), P4, P6 |
| 2 | **Trains arrêtés · clients à prévenir** | Un train par ligne : numéro, parcours, marchandise, client, heure et lieu d'arrêt, cause. À droite : « À prévenir avant 12 h 20 · reste 32 min » et le bouton « Client prévenu ». | V4, V1, P3 |
| 3 | **Incidents ouverts** | Du plus grave au moins grave, gravité écrite en toutes lettres, lieu, heure, trains touchés. | V1, P5 |
| 4 | **Autres trains à surveiller** | Train annulé, puis trains en retard du plus fort au plus faible retard. | V1, P5 |

### Le reste

| Bloc | Contenu | Fondé sur |
|---|---|---|
| **Trains à l'heure** | Replié : « 3 trains à l'heure ». Se déplie pour les voir. | V1 (« le reste, je m'en fiche ») |
| **Incidents résolus** | Replié : « 2 incidents résolus aujourd'hui ». | V1, P5 |
| **Détail d'un train** | Chaque ligne de train se déplie : locomotive, wagons, tonnage, conducteur. | P3 (onze colonnes), P1 (colonnes hors champ) |
| **Pied de page** | « Exercice fictif, non affilié à SNCF », rappel que les données sont figées et les clients inventés. | `CLAUDE.md`, brief |

### Règles de fonctionnement

- **Rien n'est écrit en dur.** Les compteurs, les titres de bloc (« 1 client à prévenir ») et les états vides sont calculés à partir des mêmes données que les listes (P2, P6).
- **Les blocs ne changent pas de place.** S'il n'y a aucun train arrêté, le bloc reste là et dit « Aucun train arrêté à 11 h 48 ». Sur une page ouverte 30 à 40 fois par jour, on sait où regarder.
- **Tri des trains arrêtés** : délai dépassé d'abord, puis client à prévenir par temps restant croissant, puis clients déjà prévenus.
- **Trois états pour le délai client** : à prévenir (heure limite et temps restant), délai dépassé (depuis combien de temps), client prévenu (à quelle heure, et combien de temps après l'arrêt).
- **Une seule action** sur la page : « Client prévenu ». Elle note l'heure et fait passer le train dans l'état « prévenu ». Pas de fenêtre de confirmation : un bouton « Annuler » reste sur la ligne, parce qu'un appui avec des gants peut être une erreur.
- **Statuts qui s'excluent** : arrêté, annulé, en retard, à l'heure. Le seuil du retard est affiché sur la page.
- **Aucune animation d'entrée**, aucun compteur qui défile (P7).
- **Pas de défilement horizontal**, à aucun des trois formats (P1).

### Deux choix dans cette structure

**T-2a — Où mettre la comparaison à hier ?**
- A. Dans les compteurs du haut (recommandé) : un seul bloc répond à « combien » et à « est-ce pire qu'hier ». Coût : 130 px de hauteur avant la liste des trains arrêtés en paysage, 250 px en portrait.
- B. Dans un bloc à part, plus bas ou en colonne de droite : les trains arrêtés remontent tout en haut, mais le chef de salle doit chercher sa réponse.
- C. Une seule phrase de synthèse (« Plus dégradé qu'hier ») : je ne la recommande pas, la règle qui additionne des retards et des incidents serait inventée.

**T-2b — Faut-il une navigation ?**
- A. Aucune (recommandé) : le périmètre est une seule page ; des entrées de menu qui ne mènent nulle part reproduiraient le défaut relevé par l'audit (42 éléments d'apparence cliquable qui ne font rien).
- B. Un menu réduit, non fonctionnel, pour montrer où la page s'insère dans l'outil.

### Ce que disent les mesures du fil de fer

Avec des tailles de travail (texte de 18 px, 16 px au plus petit, bouton de 64 px de haut, lignes de 56 px) qui ne sont pas des seuils validés :

| Format | Entièrement visibles sans défiler | Sous le premier écran |
|---|---|---|
| Tablette paysage 1194 × 834 | Bandeau, compteurs, trains arrêtés (jusqu'à 598 px), incidents ouverts (jusqu'à 544 px), début des autres trains | Fin des autres trains, pied de page |
| Écran 24″ 1920 × 1080 | Toute la page (1080 px) | Rien |
| Tablette portrait 834 × 1194 | Bandeau, compteurs, trains arrêtés (jusqu'à 896 px), incidents ouverts (jusqu'à 1186 px) | Autres trains, replis |

Aucun débordement horizontal aux trois formats. Limites : ces mesures sont faites avec deux trains arrêtés et quatre incidents ouverts ; avec davantage, la liste pousse le reste vers le bas. Les captures n'ont pas de barre de navigateur : sur un poste réel, on voit moins haut.

## 3. Bilan : supprimé, ajouté, conservé — T-3

### Supprimé

| Élément du prototype | Raison |
|---|---|
| Bandeau « Welcome back, Admin! », « Tout roule ! », boutons « Exporter le rapport » et « insights IA » | Message faux écrit en dur, 228 px pris au premier écran (P2, P8) |
| Menu de 14 entrées, recherche, cloche « 99+ », bascule de thème, portrait, encart « Upgrade to Pro » | Aucune de ces fonctions n'existe ; rien ne sert un des quatre verbatims (P8) |
| Indicateurs « Taux de ponctualité », « Trains en circulation », « Wagons disponibles », « Tonnage transporté », « CO2 évité », « Satisfaction client » | Contredits par la liste ou invérifiables (P6), ou sans rapport avec la régulation en temps réel (P5) |
| Variations en pourcentage, toutes en vert avec une flèche vers le haut | Sans référence et de sens faux (P4) |
| Camembert « Causes des retards » | V2 : « les camemberts, je ne les lis jamais » |
| Courbe « Activité » et sélecteur « Aujourd'hui / 7 jours » | Deux séries sans nom ni unité ; ne répond pas à « pire qu'hier » (P4) |
| Tableau à onze colonnes, date répétée deux fois par ligne, lien « Voir plus » | Colonnes utiles hors champ sur tablette (P1) ; remplacé par des listes triées |
| Animations d'entrée, compteurs qui défilent, effets au survol | Près de deux secondes perdues à chaque ouverture (P7) |
| Émojis, « Lorem ipsum », nom « RailFlow AI », anglais, formats américains | P8, P9 |
| Tailwind, Chart.js, Google Fonts, service de portraits | Quatre dépendances extérieures (P12) |

### Ajouté

| Élément | Raison |
|---|---|
| Date et heure de la situation | P6 : savoir si ce qu'on lit est à jour |
| Compteurs calculés, comparés à hier à la même heure, en toutes lettres | V2, P4 |
| Bloc « Trains arrêtés » : client, heure d'arrêt, heure limite, temps restant | V4, P3 |
| Action « Client prévenu », avec annulation | V4 (ne plus le faire de tête), V3 (pouvoir faire quelque chose sur la tablette) |
| Tri par urgence, gravité écrite en mots | P5, P10 |
| Lien entre un incident et les trains qu'il touche | P3 |
| Seuil du retard affiché, statuts qui s'excluent | P6 |
| États vides calculés (« Aucun train arrêté ») | P2 |
| Mention « exercice fictif, non affilié à SNCF » | `CLAUDE.md` |

### Conservé

| Élément | Ce qu'il devient |
|---|---|
| Les dix trains : numéro, parcours, marchandise, heures de départ, écart | Affichés ; les écarts sont exacts (audit, « ce que le prototype fait correctement ») |
| Locomotive, wagons, tonnage, conducteur | Relégués dans le détail dépliable de chaque train |
| Les incidents : titre, lieu, heure, gravité, statut | Affichés, triés ; les résolus sont repliés |
| Statuts écrits en toutes lettres | Gardés et agrandis |
| Types « Automobiles » et « Chimie », absents de la liste du brief | Gardés tels quels : je lis la liste du brief comme des exemples |

## 4. Données : modifications proposées de `data.js` — T-4

Le brief les autorise à condition de les signaler. Elles seront listées dans le rendu « Audit & recos » et en tête du fichier.

| N° | Modification | Pourquoi | Nature |
|---|---|---|---|
| 1 | Ajout d'une heure de situation : 11/08/2026, 11 h 48 | Sans elle, pas de temps restant ni de comparaison « à la même heure » (P6, V4) | Inventé |
| 2 | Ajout d'un client à chaque train | V4 : on prévient un client ; les données n'en ont aucun | Inventé (noms fictifs) |
| 3 | LO-40346 : « Bloqué » devient « Arrêté » ; ajout de l'heure d'arrêt (11 h 20), du lieu (Messac-Guipry), de l'incident en cause, de « client prévenu : non » | V4 parle de « train arrêté » ; P3 et P6 (statut non défini) | Renommé et complété |
| 4 | LO-40339 : « En route » devient « Arrêté » depuis 9 h 12 à Ancenis, client prévenu à 9 h 40 | Montrer le second état (client prévenu). Il part de Nantes à 8 h 45 vers Angers et l'incident « Caténaire endommagée » est signalé à Ancenis à 9 h 12, sur son parcours | Modifié |
| 5 | Train annulé : écart « 0 min » devient vide | P6 : il se lisait comme un train à l'heure | Corrigé |
| 6 | Statut « En route » ou « Retard » : calculé à partir de l'écart et d'un seuil de 5 min écrit dans les données | P6 : statuts qui ne s'excluaient pas, seuil non dit | Règle ajoutée |
| 7 | Incidents : ajout d'un identifiant et des trains touchés (deux liens seulement, ceux des trains arrêtés) | P3 : aucun lien entre incident et train | Complété |
| 8 | Incident « Lorem ipsum dolor sit amet » supprimé | P9 | Supprimé |
| 9 | Ajout des valeurs d'hier à la même heure : 0 train arrêté, 2 en retard, 96 min de retard cumulé, 5 incidents ouverts | V2 ; les données n'ont aucune valeur de la veille | Inventé |
| 10 | Suppression de `kpis`, `activity`, `delayCauses` | Plus affichés ; les quatre compteurs sont calculés | Supprimé |
| 11 | Date sortie des lignes (une seule date pour le jour), heures gardées | P9 : date répétée deux fois par ligne | Format |

Ce que cela donne, vérifié par le calcul sur les dix trains : 2 arrêtés, 1 annulé, 4 en retard (48, 34, 18 et 11 min), 3 à l'heure (4, 2 et 1 min) ; 165 min de retard cumulé au départ sur les neuf trains partis (même total que l'audit) ; 4 incidents ouverts ou en cours, 2 résolus.

Ce que je ne change pas : le nombre de trains reste dix. Le brief parle d'une cinquantaine par jour ; en ajouter quarante serait du volume inventé. La page l'écrit (« 10 trains suivis ») et la structure est prévue pour cinquante : seuls les trains à problème sont dépliés.

**Sous-choix :**

- **T-4a — Combien de trains arrêtés ?** A. Deux, dont un client déjà prévenu (recommandé : on voit les deux états sans rien manipuler). B. Un seul, LO-40346, sans toucher à LO-40339 : moins de données modifiées, l'état « prévenu » ne se voit qu'après un appui.
- **T-4b — Noms des clients.** A. Noms fictifs plausibles, signalés comme inventés (recommandé ; je ne peux pas garantir qu'aucun ne ressemble à une entreprise réelle). B. « Client A », « Client B » : aucun risque, mais la page se lit moins bien.
- **T-4c — L'heure.** A. Heure figée dans les données, 11 h 48 (recommandé : la page est la même à chaque ouverture, et changer cette seule valeur en direct fait passer un train en « délai dépassé »). B. Horloge simulée qui avance depuis 11 h 48 : le décompte vit, mais la page change pendant qu'on la présente.
- **T-4d — Seuil du retard : 5 min.** Il reproduit les statuts du prototype (4 min : à l'heure ; 11 min : en retard). C'est une valeur de travail, pas une règle SNCF : à faire confirmer par les régulateurs.
- **T-4e — « Arrêté » à la place de « Bloqué ».** Je reprends le mot du verbatim 4. À faire confirmer par les régulateurs : les deux mots désignent-ils la même chose ?

Deux hypothèses de vraisemblance, à corriger si vous connaissez le terrain : l'heure et le lieu d'arrêt de LO-40346 (parti de Rennes à 10 h 52, arrêté à 11 h 20 à Messac-Guipry, en amont de l'incident de Savenay) viennent de ma connaissance générale de la ligne, pas d'une source.

Question que le brief ne règle pas et que je ne tranche pas : un train annulé oblige-t-il aussi à prévenir le client dans l'heure ? Le verbatim ne parle que des trains arrêtés ; la page s'en tient là.

## 5. Zones grises de la marque

Non traité : en attente du design system SNCF validé (consigne du Pilote, D-037).

## 6. Choix techniques — T-5

| Sujet | Proposition | Raison |
|---|---|---|
| Technique | HTML, CSS et JavaScript simples, sans étape de fabrication ni bibliothèque | Modification en direct pendant la restitution ; aucune dépendance extérieure (P12) |
| Fichiers | `refonte/index.html`, `refonte/styles.css`, `refonte/data.js` (données seules), `refonte/app.js` (calculs et affichage) | Un fichier par rôle : on sait où aller pour changer une donnée, un calcul ou une présentation |
| Valeurs de marque | `../brand/sncf/tokens.css` puis `../design/extensions.css`, comme prévu par `CLAUDE.md` | Déjà décidé |
| Graphiques | Aucun : des nombres comparés à hier, en toutes lettres | V2 ; pas de bibliothèque à charger |
| Heure | Lue dans `data.js`, pas sur l'horloge du poste | Voir T-4c |
| « Client prévenu » | Mémorisé dans le navigateur (stockage local), avec un lien « Réinitialiser la démonstration » en pied de page | Pas de back-end ; l'état doit survivre à une réouverture, la page s'ouvrant 30 à 40 fois par jour |
| Adaptation | Deux colonnes en paysage et sur 24″, une colonne en portrait ; les mêmes blocs dans le même ordre | P1 |
| Accessibilité | Éléments natifs (boutons, listes, zones dépliables), focus visible, zones de page déclarées, page en français, aucune information portée par la couleur seule | P10 |
| Nombres et heures | Formats français (« 1 452 », « 11 h 48 ») | P9 |

Sous-choix **T-5a — Appeler le client depuis la page ?** A. Non (recommandé) : le brief dit qu'il faut le prévenir, pas comment ; un numéro de téléphone serait une donnée inventée de plus. B. Oui, un lien d'appel par client.

## 7. Questions préparées pour la suite (rien à trancher maintenant)

Elles dépendent du design system SNCF et seront chiffrées au point 5 :

1. **Taille des cibles avec des gants.** Le fil de fer prend 64 px pour l'action et 56 px pour une ligne, comme hypothèse de travail. Les repères connus (24 px au minimum, 44 px de confort) ne couvrent pas les gants ; la marque propose des tailles de composant, à voir une fois validée.
2. **Contraste au soleil.** Viser le niveau renforcé (7:1) pour ce qui est critique, ou s'en tenir au niveau courant (4,5:1) avec des textes plus gros et plus gras ?
3. **Taille minimale du texte.** Le fil de fer ne descend pas sous 16 px. À confirmer avec l'échelle de la marque.
4. **Couleurs de statut.** Arrêté, délai dépassé, en retard, annulé, à l'heure, « pire » et « mieux » : quelles teintes de la marque, sachant que deux d'entre elles échouent au contraste (`brand/sncf/zones-grises.md`, point 2) ?
5. **Densité sur 24″.** Mêmes tailles que sur tablette, ou une version plus dense en salle ?

## Méthode et écarts

- Skill : impeccable `shape`, mode Operate. Sa phase d'entretien est remplacée par les points « À trancher » transmis au Pilote, puisque les décisions se prennent dans sa session. Sa phase de direction visuelle n'est pas faite : elle attend le design system SNCF.
- Le fil de fer est écrit à la main, sans recherche modern-web-guidance : il sera jeté et ne sert pas de base au code.
- Non fait : aucun essai sur une vraie tablette, au soleil ou avec des gants ; aucun essai avec des régulateurs.
