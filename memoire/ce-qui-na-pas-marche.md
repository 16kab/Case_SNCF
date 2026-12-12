# Ce qui n'a pas marché

Le brief le demande : « Partagez aussi ce qui n'a pas marché. » Ce fichier retient les moments où Alexis est revenu sur une proposition de l'outil, et ceux où le travail a changé de direction. Chaque entrée dit ce qui était proposé, ce qu'Alexis a décidé et ce que ça a changé. Les numéros « D- » renvoient à `memoire/decisions.md`, les heures viennent de l'horloge du poste.

Les incidents de préparation (installation des outils, lecture du brief, réglage des fiches) ont été retirés de ce fichier le 12/12 à 16 h 08, à la demande d'Alexis. Ils restent dans `memoire/journal.md` et dans l'historique du dépôt.

## 2026-12-12 — Les changements de direction

**1. La police des rendus : l'outil a bloqué, Alexis a dû insister** (14 h 57, tranché à 15 h 11).
- Ce qu'Alexis voulait : un site de rendus à la DA d'Artefact 3000, donc dans sa police, PP Neue Montreal, à partir des fichiers d'essai de l'éditeur. Il connaissait la limite de ces fichiers et l'assumait, dans le cadre d'un exercice de recrutement.
- Ce qui a coincé : l'outil s'est arrêté sur la licence. Le référent de marque a relevé la clause, le Pilote a posé un filtre qui refusait les fichiers, puis a recommandé de ne rien mettre en ligne. Alexis a donné sa consigne dans la session du référent ; le Pilote n'a pas levé le filtre sur une consigne rapportée et lui a reposé la question.
- Ce qu'Alexis a décidé, contre la recommandation de l'outil : la police est servie par le site, et ses fichiers n'entrent pas dans le dépôt public (D-035).
- Ce qu'on en retient : l'outil signale un risque et s'arrête, mais la décision revient à Alexis. Il a dû la dire deux fois pour qu'elle soit appliquée, quatorze minutes après l'alerte.

**2. Trois sessions qui attendaient chacune une réponse** (15 h 12).
- Ce qui était prévu : chaque agent présentait ses points à trancher à Alexis dans sa propre session.
- Ce qui a coincé : trois agents se sont arrêtés en même temps, et Alexis passait d'une fenêtre à l'autre.
- Ce qu'Alexis a décidé : « demande a chaque agent de faire valider les décisions à trancher ici plutot que sur chaque conversation » (D-038). Depuis, les agents envoient leurs points au Pilote, qui les regroupe et renvoie la réponse mot pour mot.
- Ce qu'on en retient : la méthode a tenu. Il lui manquait une précision pour qu'Alexis puisse rester dans la seule session du Pilote ; elle a été ajoutée dans `CLAUDE.md` en cours de route.

**3. La structure de la page : « option A partout », quatre points renversés** (15 h 29).
- Ce qui était proposé : le concepteur avait posé treize points, et le Pilote recommandait de suivre l'option A sur tous.
- Ce qu'Alexis a renversé (D-044) :
  - la formulation « Pire qu'hier : +2 », jugée « horrible » : la comparaison dépend maintenant du sens, « Dégradation » ou « Amélioration » ;
  - le compteur « Incidents ouverts », qui doublait la liste de droite : remplacé par la ponctualité et les trains en circulation ;
  - l'absence de menu : la page a un menu, même sans pages derrière ;
  - l'heure figée à 11 h 48 : l'heure est réelle et les chiffres suivent l'heure du poste.
- Une hypothèse présentée comme un fait : le fil de fer montrait un état « client prévenu », que le brief ne décrit pas. Il a fallu la question d'Alexis (« comment tu sais que ca fonctionne comme ca, et c'est qui le client ») pour que ce soit dit. Il a ensuite précisé le fonctionnement lui-même : le client est celui de la marchandise, et « Prévenir le client » ouvre deux choix, mail ou téléphone (D-047).
- Ce qu'on en retient : une recommandation en bloc cache les points faibles. Les suivantes ont été données point par point, avec les réserves.

**4. La page d'essai SNCF : bleu sur bleu, et un tic d'interface générée** (15 h 30).
- Ce qui était présenté : le Pilote avait regardé une capture de la page d'essai et l'avait montrée à Alexis sans réserve.
- Ce qu'Alexis a vu en ouvrant la page : au survol, le bouton principal devenait bleu sur fond bleu. Et les bandeaux d'alerte avaient une bordure épaisse sur le côté : « fait bcp bcp trop ia, retire moi ca ».
- D'où ça venait : le référent de marque avait ajouté trois éléments que le design system de SNCF ne contient pas. Retirés (D-045).
- Ce qu'on en retient : une capture ne montre pas les survols. Une page se contrôle en l'ouvrant, et une page de marque passe elle aussi par la liste des tics d'IA avant d'être montrée.

**5. La marque SNCF : cinq allers-retours pour revenir au point de départ** (14 h 57 à 15 h 52).
- Premier choix : le design system WCS, publié par SNCF, dans sa déclinaison « SNCF Groupe », en bleu (D-032). Le Pilote recommandait de le valider alors que le recoupement avec les sites avait échoué : cinq sites sur six refusent la lecture automatisée, et nous ne l'avons pas contournée.
- Le doute : Alexis a ouvert le site du groupe dans son navigateur. « la page du groupe sncf n'a rien à voir avec la DA que tu m'as filé » : le vert y domine.
- Le changement de cap : Alexis a désigné le site de Rail Logistics Europe, l'entité fret, comme référence (D-048, 15 h 42). Une seconde page d'essai, verte, a été montée.
- Le retour : Alexis a demandé qui était vraiment l'auteur de WCS. Une fois prouvé que c'est SNCF (extension `.sncf`, registre de l'IANA) et les deux pages d'essai comparées : « Gardons les valeurs WCS alors, cloturons le point » (D-053, 15 h 52).
- Ce que ça a coûté : cinq allers-retours, étalés sur cinquante-cinq minutes pendant lesquelles l'audit, la structure de la page et la DA des rendus avançaient en parallèle. La page n'a pas attendu : sa construction a commencé à 15 h 44, sur les seuls noms des variables. Le référentiel final est identique au premier. Ce que ça a apporté : la preuve de l'auteur, et une version verte documentée mais non retenue.
- Ce qu'on en retient : une source officielle ne suffit pas, il faut la confronter à ce que la marque montre. Et la question de l'auteur aurait dû être réglée avant de recommander.

**6. Un audit exact, mais illisible d'un coup d'œil** (15 h 53 à 16 h 00).
- Ce qui était monté : la page d'audit des rendus, entièrement en texte, et des liens qui ouvraient les fichiers du process en texte brut.
- Ce qu'Alexis a demandé : « je veux une vraie interface, pas juste une ouverture d'un .md tout moche » (D-054), puis un audit « visuel, compréhensible et digest pour quelquun qui vient a peine d'ouvrir » (D-055).
- Ce qui a changé : une page de lecture pour les fichiers ; en tête de l'audit, les quatre plaintes des régulateurs reliées aux problèmes, la capture annotée du prototype et quatre chiffres. Puis, sur sa relecture, les plaintes rangées par rang et les repères en chiffres plutôt qu'en lettres (D-056).
- Ce qu'on en retient : nous avions appliqué aux régulateurs l'exigence des cinq secondes, sans l'appliquer à notre propre rendu.

**7. Le classement de l'audit, corrigé après sa validation** (16 h 00).
- Ce qui était validé depuis 15 h 10 : douze problèmes classés, dont un mineur au rang 9, placé avant un majeur au rang 10.
- Ce qu'Alexis a vu : la bande de gravité de la page d'audit affichait les rangs côte à côte, et l'anomalie sautait aux yeux. « classe la 10 en 9 pour la regrouper avec les autres majeur » (D-057).
- Ce qu'on en retient : ni l'auditeur ni le Pilote ne l'avaient relevé dans le texte. C'est la mise en forme qui l'a fait apparaître.

**8. Un bandeau bleu qui ne venait pas de la marque** (16 h 05).
- Ce qui était en place : le fichier de variables de la marque SNCF donnait au bandeau de la page un fond bleu.
- Ce que le concepteur a trouvé en lisant le code du design system : l'en-tête de SNCF est blanc. Sur du bleu, le logo du groupe tombe à 1,35:1 de contraste. Le bleu venait de la page d'essai du référent, pas d'un composant.
- Ce qu'Alexis a décidé : bandeau blanc (D-058). Les variables ont été corrigées (D-059).
- La suite : à 16 h 41, en voyant la page, Alexis demande le menu en bleu (D-066). Le Pilote lui redit les deux mesures qui avaient fondé le blanc : le logo du groupe et le focus clavier disparaissent sur ce bleu. Cinq minutes plus tard, il annule (D-068). Le bandeau reste blanc.
- Ce qu'on en retient : un choix de mise en page s'était glissé dans le fichier censé ne contenir que la marque. La règle « ce que la marque fournit d'un côté, nos arbitrages de l'autre » a tenu parce qu'un second agent a relu le code d'origine.

**9. La première page mise en forme : présentée comme conforme, reprise en deux tours** (16 h 26 à 16 h 51).
- Ce qui était présenté : le Pilote avait regardé la capture de la page et l'avait annoncée conforme à la structure validée.
- Ce qu'Alexis a vu en l'ouvrant sur tablette (D-064) : le bloc des trains arrêtés « vrm gros », une hiérarchie « pas bonne du tout », et des mentions « Dégradation » et « Amélioration » trop voyantes pour une simple information.
- Le second tour (D-066, 16 h 43) : « Reste 32 min » était encore trop gros. Le retard cumulé a remplacé la ponctualité, et une flèche a remplacé les mots. Trois minutes plus tard, la flèche a laissé la place à une coche ou à un point d'exclamation, sans fond (D-069).
- Ce qu'on en retient : le Pilote vérifiait que chaque élément demandé était là, pas que l'ensemble se lisait. Le poids relatif des blocs ne se juge pas sur une liste de contrôle.

**10. Le bouton rouge : demandé, monté, vu, retiré** (16 h 51 à 17 h 04).
- Ce qu'Alexis a demandé : quand le délai d'une heure est dépassé, le bouton « Prévenir le client » passe au rouge, avec une mention dessous (D-070).
- Ce qui a été monté : un bouton rouge que le design system de SNCF ne prévoit pas, donc des variables ajoutées, et un survol bricolé faute de rouge plus foncé.
- Ce qu'Alexis a décidé en le voyant : « ok remet le bouton en bleu mais laisse le texte en rouge en dessous » (D-074).
- Ce qu'on en retient : treize minutes entre la demande et son retrait. L'essai à l'écran a tranché plus vite qu'une discussion ; le bouton est resté celui de la marque.

**11. Ce que le Contrôleur a trouvé, et ce que le Pilote a mal conseillé** (16 h 53 à 17 h 12).
- Deux promesses de la conception n'étaient pas tenues : au doigt, les lignes voisines se touchaient alors que 16 px d'écart étaient annoncés ; le texte du train descendait de 85 px à l'ouverture du parcours.
- Sur l'écart, le Pilote recommandait de s'en tenir aux boutons d'action. Alexis a retenu l'option du Contrôleur, les lignes aussi (D-073). Coût mesuré : sur tablette, on voit une ligne et trois quarts de la liste des autres trains à l'ouverture, au lieu de deux et deux tiers.
- Le gris foncé de l'en-tête des trains arrêtés était présenté comme un choix de l'outil. Le Contrôleur a montré que la marque fournit cette valeur ; elle a reçu son nom dans le fichier de la marque (D-072). Le pied de page avait le défaut inverse, le même que le bandeau de l'entrée 8 : un pied clair sous un nom de composant de marque, alors que celui de SNCF est foncé (D-074).
- Une consigne du Pilote a produit un défaut : pour réaligner les étiquettes, il avait fait réserver une place vide sur la ligne sans bouton. Alexis : « c'est trop bizarre de les décaler sans raison ». La place vide a disparu quand toutes les lignes ont reçu le bouton.
- Ce qu'on en retient : le contrôle a été fait par une session qui n'avait rien lu de la conception. C'est elle qui a trouvé ce que le concepteur et le Pilote ne voyaient plus.

**12. Un audit écrit par des agents, pour des agents** (17 h 04 à 17 h 13).
- Ce qui était en ligne dans les rendus : des phrases comme « tout message d'état est calculé à partir des données », et un bilan où quatre problèmes de l'audit n'avaient aucune réponse.
- Ce qu'Alexis a dit : « faut parler dans un langage qui peut etre comprehensible » (D-076). Il a aussi donné le verdict d'ensemble dans ses propres mots, placé en tête de l'audit (D-075), et demandé que le graphique illisible, noyé dans une phrase, soit dit nettement.
- Le contrecoup : réécrit en clair, l'audit est passé à quatre pages pour deux autorisées par le brief. Les textes ont été raccourcis (D-078).
- Ce qu'on en retient : les agents avaient gardé le vocabulaire du code qu'ils lisaient. Personne ne s'était demandé qui lirait la page.

**13. Une hypothèse que personne n'avait écrite** (17 h 09).
- La question d'Alexis : « les incidents, comment ils sont remontés ? parce qu'ils ont des noms mais j'ai pas moyen de rentrer ca ».
- La réponse : la page les lit dans le fichier de données, comme le prototype. Le brief ne dit pas qui les saisit. Quatre agents avaient travaillé avec cette hypothèse sans la formuler.
- Ce qu'Alexis a décidé : l'accueil reste une page de lecture, et l'hypothèse est écrite (D-077).

## Ce qui reste non vérifié

- Aucun essai au soleil ni avec des gants : les tailles et les contrastes de la tablette reposent sur des calculs et des normes, pas sur un test.
- Aucun essai sur une vraie tablette, ni avec un lecteur d'écran ; l'ouverture réelle du téléphone et du mail n'a pas été essayée.
- La légende des compteurs a été retirée à la demande d'Alexis (D-070) : les définitions (« en retard » à partir de 5 minutes, par exemple) ne sont plus à l'écran, et le problème 6 de l'audit n'a plus de réponse visible sur ce point.
- « Délai dépassé depuis … », en rouge sur blanc, est à 5,96:1, sous le seuil de 7:1 retenu pour l'échéance. C'est un écart assumé.
- Les erreurs que chaque agent a déclarées lui-même sont dans la rubrique 5 de son `RAPPORT.md` (`audit/`, `brand/sncf/`, `brand/artefact3000/`, `design/`, `rendus/`).
