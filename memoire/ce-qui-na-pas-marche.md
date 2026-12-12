# Ce qui n'a pas marché

Le brief le demande : « Partagez aussi ce qui n'a pas marché. » Chaque entrée dit ce qui s'est passé, ce qu'on a fait à la place, et ce qu'on en retient. Rien n'est lissé.

## 2026-12-12 — Préparation

**1. La commande `/brainstorming` n'existait pas.**
Alexis a ouvert la session avec `/brainstorming`, qui appartient à superpowers, pas encore installé. La commande n'a pas tourné. Le travail a continué sans elle ; elle est disponible depuis l'installation.
*À retenir :* installer l'outillage avant de s'appuyer dessus.

**2. Le brief Notion était illisible par l'outil.**
La première lecture de la page n'a renvoyé qu'un mot : « Notion ». La page se construit dans le navigateur. Contournement : interrogation directe de l'interface publique de la page, puis copie du texte dans `case/brief.md`. Le tableau des livrables a demandé un second passage, ses cellules n'étant pas sorties au premier.
*À retenir :* ne pas travailler sur un résumé du brief ; avoir le texte complet en local.

**3. La première lecture du prototype ne montrait ni le code ni les données.**
L'outil de lecture de pages a rendu le texte visible, sans les lignes du tableau ni les styles. Contournement : téléchargement direct de `index.html` et `data.js`.

**4. taste-skill, installée puis écartée.**
Elle faisait partie des cinq skills demandées. À la lecture, elle est écrite pour des sites vitrines : une section par écran, entrée animée, photographies, et un contrôle de fin de tour qui impose ces règles. Elle a été mise de côté pour la page métier.

**5. Une affirmation du Pilote, fausse, corrigée au tour suivant.**
Le Pilote avait d'abord laissé à taste-skill un rôle de relecture des micro-textes. Après vérification, ses listes de tics d'écriture sont en anglais uniquement : ce rôle ne tenait pas pour une interface en français. Corrigé et dit à Alexis.
*À retenir :* vérifier avant d'attribuer un rôle à un outil, même mineur.

**6. La règle d'invocation de superpowers ne convenait pas.**
Superpowers demande d'invoquer toute skill qui pourrait s'appliquer, « même à 1 % ». Avec quatre skills de design installées, cela les aurait toutes déclenchées ensemble. Remplacée par une table « quelle skill pour quelle étape » dans `CLAUDE.md`.

**7. Le dépôt GitHub introuvable par déduction.**
Le Pilote a tenté de retrouver le dépôt à partir du nom git local : échec. Alexis a donné l'URL.

**8. Une ligne de lancement donnée « par exemple », reprise dans toutes les sessions.**
Le Pilote a donné une seule ligne de lancement, celle de l'agent 2a, en la présentant comme un exemple. Collée telle quelle, elle désignait toutes les sessions comme l'agent 2a. Alexis l'a signalé. Aucun fichier n'avait encore été écrit. Correction : `agents/LANCEMENT.md`, avec une ligne par session, qui nomme l'agent.
*À retenir :* une consigne destinée à être copiée se donne complète, pas sous forme d'exemple à adapter.

**9. Des trous dans les fiches, trouvés par les agents eux-mêmes.**
En demandant un accusé de réception avec « toute incohérence relevée », le Pilote a reçu plusieurs corrections utiles avant le démarrage : une skill demandée dans une fiche mais absente de la table autorisée (`harden`) ; les tokens de marque et les fichiers bruts rangés hors des dossiers mis en ligne, donc introuvables une fois déployés ; personne de désigné pour les captures d'écran des échanges ; un niveau d'effort que les agents ne peuvent pas vérifier eux-mêmes.
*À retenir :* faire relire une consigne par celui qui va l'exécuter, avant de lancer le travail.

**10. Un défaut d'architecture passé inaperçu jusqu'à la dernière relecture.**
impeccable range son contexte dans deux fichiers à la racine du projet, un seul jeu pour tout le dossier. Or le projet porte deux marques : SNCF pour la page, Artefact 3000 pour les rendus. Le Pilote avait attribué impeccable à quatre agents sans voir que le dernier aurait travaillé avec le contexte de la mauvaise marque. Trouvé en relisant le fonctionnement de la skill, avant tout démarrage. Corrigé par une règle de propriété de ces fichiers et en retirant impeccable à l'agent des rendus.
*À retenir :* avant de confier un outil à plusieurs agents, regarder ce qu'il écrit et où.

**11. Des heures notées de tête.**
Pendant la préparation, le Pilote a daté plusieurs entrées de la mémoire sans lire l'horloge. Certaines étaient fausses de vingt à trente minutes. Sans conséquence (le chrono n'était pas lancé), mais un relevé de temps doit être exact. Corrigé au départ : toutes les heures viennent désormais de l'horloge du poste.

## 2026-12-12 — Exercice, étape 1

**12. Ce que les agents ont déclaré eux-mêmes** (détail dans leurs `RAPPORT.md`).
- Auditeur : deux séries de captures prises trop tôt et supprimées, parce que la page affiche des chiffres faux pendant près de deux secondes à l'ouverture (c'est devenu un problème de l'audit) ; une mesure et un comptage faux, corrigés ; la skill impeccable pas suivie à la lettre (un sous-agent au lieu de deux, `PRODUCT.md` écrit avant validation) ; des consignes de l'outil non relayées (avis de télémétrie, invitation à installer son crochet automatique), soumises à Alexis à la place.
- Référent SNCF : la page marque du groupe SNCF refuse la lecture automatisée ; premières valeurs rapportées par des sous-agents et non lues sur les fichiers d'origine, reprises ensuite par script sur les fichiers bruts.
- Référent Artefact 3000 : lecture du code du site refusée par le contrôle des permissions, puis autorisée par Alexis dans sa session ; le site du groupe répond « trop de requêtes ».

**13. Une police choisie avant d'avoir lu sa licence** (14 h 57).
- Alexis a retenu PP Neue Montreal pour les rendus. Un premier lot de fichiers venait d'un site tiers (cufonfonts.com) : écarté par 2b au profit des fichiers d'essai officiels de l'éditeur.
- En lisant la licence fournie avec ces fichiers, 2b a relevé qu'elle interdit l'usage sur un site public et le dépôt des fichiers sur internet. Or les rendus sont un site Vercel, déployé depuis un dépôt public.
- Corrigé avant tout dégât : aucun fichier de police n'est entré dans le dépôt ; `.gitignore` et `.vercelignore` les refusent désormais (D-033). Le mode d'intégration est soumis à Alexis.
- Ce que le Pilote en retient : sa recommandation initiale (« sans embarquer de police payante ») ne disait pas de lire la licence avant de choisir. La vérification de licence aurait dû figurer dans la fiche de 2b.

**14. Une capture regardée trop vite** (15 h 30).
- Le Pilote a regardé la capture de la page d'essai SNCF et l'a présentée à Alexis sans réserve. Une capture ne montre pas les survols : le bouton principal du bandeau devenait bleu sur bleu au survol, et c'est Alexis qui l'a vu en ouvrant la page.
- Les bandeaux d'alerte à bordure latérale épaisse sont un tic d'interface générée, que la liste d'unslop permet de repérer. Ni 2a ni le Pilote ne l'ont signalé. Alexis l'a fait retirer.
- Ce que le Pilote en retient : une page se contrôle en l'ouvrant et en survolant ses éléments, ou en capturant ses états ; et une page de marque passe elle aussi par la liste des tics avant d'être montrée.
- Même constat sur la structure, quelques minutes plus tôt : le Pilote a recommandé « option A partout » sur treize points, et Alexis en a renversé quatre. L'hypothèse « client prévenu » était présentée comme un fait ; il a fallu sa question pour la faire apparaître.

**15. Une charte officielle, mais pas celle que montre le site** (15 h 33).
- 2a a trouvé le design system WCS, publié par SNCF, et le Pilote a recommandé sa déclinaison « SNCF Groupe », en bleu `#003865`. Alexis l'a retenue (D-032).
- Le recoupement avec les sites en ligne avait échoué : cinq sites sur six refusent la lecture automatisée, et le seul lu, celui de Rail Logistics Europe, était vert. Le Pilote a quand même recommandé de valider sur WCS seul.
- Alexis a ouvert le site du groupe dans son navigateur : le vert y est la couleur principale. Une source officielle et datée ne suffisait donc pas ; il fallait la confronter à ce que la marque montre réellement, et c'est la page d'essai demandée par Alexis qui l'a permis.
- Suite : relevé élargi des sites et de leurs constantes, puis nouvelle décision sur la déclinaison.
