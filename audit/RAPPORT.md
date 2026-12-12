# Rapport de l'agent 3 — Auditeur

12/12/2026 · départ donné à 14 h 34 · point d'arrêt atteint : classement de l'audit, **validé par Alexis le 12/12/2026** (décisions en section 4).

## 1. Résultat

- `PRODUCT.md` (racine) : contexte produit pour impeccable, transcription des faits du brief, sans style ni valeur de marque. Validé par Alexis sans correction (section 4).
- `audit/audit.md` : douze problèmes en une seule liste, classés par impact sur les régulateurs. Les quatre premiers répondent chacun à un verbatim.
- `audit/annexes.md` : les quatre verbatims un par un, grilles impeccable (`critique` : 7/36 ; `audit` : 2/20), inventaire des tics d'IA (unslop, étapes 1 et 2), audit des données et des textes.
- `audit/captures/` : neuf captures, trois formats × trois moments (1 s après chargement, 5 s, page entière).
- `audit/mesures.json` : positions des blocs, tailles de texte, contrastes, tailles des cibles, débordements, clavier, pour les trois formats.
- `audit/detecteur-impeccable.json` : sortie brute du détecteur d'impeccable (9 signalements).
- `audit/outils/captures-et-mesures.mjs` : le script qui produit captures et mesures, réutilisable par les agents 4 et 5.
- `audit/coherence-dossier.md` : passe de cohérence sur les fichiers du dossier, demandée par Alexis à 16 h 27 (D-065). 80 écarts entre fichiers, triés par gravité, avec le propriétaire de chaque fichier à corriger. Lecture seule hors de mes fichiers.
- `audit/coherence-finale.md` : passe finale sur les documents, demandée par Alexis à 17 h 44 (D-084). 15 écarts depuis les décisions D-066 à D-084 : 4 graves, tous dans `memoire/`, 7 moyens, 4 légers.

## 2. Preuves

- **Rendu.** Chromium 1248 (cache Playwright du poste), piloté par le protocole DevTools depuis Node 24, sans dépendance. Commande : `node audit/outils/captures-et-mesures.mjs <chrome.exe> <URL du prototype> audit`.
- **Dimensions.** 1920 × 1080 (écran 24″), 1194 × 834 et 834 × 1194 (tablette 11″). Ce sont des hypothèses : le brief ne donne que les diagonales.
- **Vérifié par mesure dans la page** : position de chaque bloc, hauteur des pages, tailles de texte, contrastes (calculés sur fond blanc, cas favorable), tailles des cibles, largeur visible du tableau, cartes qui débordent, éléments atteignables au clavier.
- **Vérifié par lecture du code** : chaque ligne citée dans `audit.md` a été relue dans `index.html` ou `data.js` ; les comptages (0 préfixe adaptatif, 14 entrées de menu, 0 attribut d'accessibilité, 4 domaines extérieurs) viennent d'une recherche dans le fichier.
- **Vérifié par capture** : état à 1 s (animation en cours) et à 5 s ; page entière aux trois formats.
- **Second regard.** Une revue de design a été confiée à un sous-agent isolé, sans accès aux mesures ni au détecteur. Elle retient en tête les quatre mêmes problèmes, dans l'ordre de ma proposition initiale (Alexis a ensuite placé la tablette en 1) ; elle classe plus haut l'animation d'entrée et les chiffres contradictoires. Trois de ses constats ont été recalculés puis repris (tonnage, absence d'heure de mise à jour, écarts exacts) ; un a été écarté faute de fondement. Détail dans `annexes.md`, section B bis.
- **Non fait, à dire tel quel :**
  - aucun essai sur une vraie tablette, ni au soleil, ni avec des gants, ni au toucher ;
  - aucun essai avec un lecteur d'écran ; le parcours au clavier est déduit du code et du comptage, pas joué ;
  - aucune mesure de performance ; aucun essai hors ligne (le point 12 est une lecture du code) ;
  - la conformité à l'identité SNCF n'est pas jugée, conformément à la fiche ;
  - la surcouche visuelle d'impeccable dans le navigateur et l'enregistrement de son rapport n'ont pas été lancés.

## 3. À trancher

**État au 12/12/2026.** Les points 3.1, 3.2 et 3.3 sont tranchés (section 4) et 3.6 est réglé. Les points 3.4 et 3.5 ne relevaient pas de ma mission ; ils ont été tranchés depuis à la conception, chez l'agent 4 : données ajoutées et client du train (D-047, D-049), seuils pour la tablette (D-058).

**3.1 — Le classement.** Dix premiers problèmes, dans l'ordre validé :

1. Tablette : page non prévue, statut hors champ, rien d'actionnable (verbatim 3) — bloquant sur le quai · *placé en 1 par Alexis*
2. « Tout roule ! » et aucun problème au premier écran (verbatim 1) — bloquant
3. Rien pour prévenir le client dans l'heure (verbatim 4) — bloquant
4. « Pire qu'hier » introuvable, variations toutes vertes, camembert (verbatim 2) — majeur
5. Rien n'est trié ni hiérarchisé — majeur
6. Chiffres contradictoires et non datés, statuts ambigus — majeur
7. Animation d'entrée : près de deux secondes d'attente à chaque ouverture — majeur · *reformulé par Alexis*
8. Décor et fonctions sans objet — majeur
9. Clavier et lecteurs d'écran — majeur pour les personnes concernées · *remonté de 10 en 9 par Alexis*
10. Langues et formats mélangés, contenus de remplissage — mineur

Hors des dix : 11. identité SNCF absente (constat) ; 12. dépendances extérieures.

Hésitations sur l'ordre, avec ma recommandation :

| Question | Options | Recommandation |
|---|---|---|
| Place de la tablette | — | **Tranché : tablette en 1** (voir section 4). Je proposais le rang 3. |
| Où placer les chiffres contradictoires (6) ? | A. En 6 · B. Les monter en 4, devant « pire qu'hier » | A : ils ne répondent à aucun verbatim et tiennent aux données d'exemple. |
| Où placer l'animation d'entrée (7) ? | A. En 7 · B. La monter en 5 | **Tranché : reste en 7.** B se défendait (répété 30 à 40 fois par jour, et la revue indépendante la place juste après les quatre verbatims) ; depuis la reformulation d'Alexis, c'est une perte de temps et non une information fausse, ce qui plaide pour A. Le fichier garde A. |
| Clavier et lecteurs d'écran | A. En 10 · B. Plus haut | **Tranché : remonté en 9** (section 4). Je recommandais A, faute d'élément dans le brief. |
| Identité SNCF (11) | A. Hors des dix, en constat · B. Dans les dix | A : le classement suit l'impact sur l'utilisateur, et l'identité est traitée par la refonte entière. |

**3.2 — Les dimensions de capture.** Elles serviront aussi aux agents 4 et 5.

- A. 1920 × 1080, 1194 × 834, 834 × 1194 (retenues).
- B. Les mêmes, plus 1280 × 800 pour une tablette Android 11″.
- C. D'autres valeurs si vous connaissez le matériel réel.

Recommandation : A. Sans information sur le matériel, un jeu court et stable vaut mieux ; l'écart avec 1280 × 800 ne change aucun constat.

**3.3 — `PRODUCT.md`.** À valider ou corriger. Il ne contient que le brief. Écart de méthode : impeccable demande une validation avant d'écrire le fichier ; je l'ai écrit d'abord pour ne pas bloquer, et je le soumets maintenant.

**3.4 — Données à ajouter.** L'audit montre que les verbatims 2 et 4 ne peuvent pas être servis avec les données actuelles : il manque le client, l'heure d'arrêt et l'état de l'information client pour les trains arrêtés, et des valeurs de la veille. Les ajouter est une modification de données, à signaler dans le rendu. Ce n'est pas à moi de les écrire (agent 4) ; je signale seulement que la décision devra être prise.

**3.5 — Seuils d'accessibilité.** J'ai mesuré avec les repères des WCAG (4,5:1 ; 24 et 44 px). Le brief ne fixe aucune norme et ces repères ne couvrent ni les gants ni le plein soleil : le seuil à viser est un arbitrage à poser avant la conception.

**3.6 — Télémétrie d'impeccable.** À son premier lancement, l'outil annonce qu'il collecte une donnée d'usage (le modèle visuel dont un design s'inspire ; ni code, ni fichiers, ni nom de projet, selon lui).

**Réglé, plus rien à trancher.** Le Pilote l'a coupée à 14 h 45 (`impeccable telemetry off`), en application de la décision déjà prise pour modern-web-guidance (D-030 du registre). Je n'ai rien changé moi-même. Mes lancements de l'outil entre 14 h 35 et 14 h 45 ont eu lieu avant la coupure.

## 4. Décisions d'Alexis

| Date | Décision | Raison donnée |
|---|---|---|
| 12/12/2026 | La tablette passe en 1 du classement (je proposais le rang 3). | « si c'est utilisé toute la journée, 30 a 40 fois, c'est le plus critique » |
| 12/12/2026 | Le problème 7 est reformulé : il ne s'agit pas de chiffres faux mais d'une animation en cours, qui fait perdre du temps. | « C'est pas que les chiffres sont faux, c'est qu'il y a une animation en cours, mais ca fait perdre du temps » |
| 12/12/2026 | L'animation d'entrée reste au rang 7, ce qui était ma recommandation au moment de la question (j'avais d'abord recommandé le rang 5, avant qu'Alexis reformule le problème). | « on laisse en 7, on garde la reco » |
| 12/12/2026 | Le reste de l'ordre est validé tel quel (rangs 5, 6, 8 à 12). | « je valide » |
| 12/12/2026 | Dimensions de capture validées, conformément à ma recommandation : 1920 × 1080, 1194 × 834, 834 × 1194. Elles valent pour les agents 4 et 5. | « je valide » |
| 12/12/2026 | `PRODUCT.md` validé sans correction. | « je valide » |
| 12/12/2026, 16 h 00 | Les problèmes 9 et 10 échangent leur rang : « Clavier et lecteurs d'écran » (majeur) devient le 9, « Langues et formats mélangés » (mineur) devient le 10. Décision prise dans la session du Pilote, qui me l'a transmise ; le contenu des deux problèmes ne change pas. | « classe la 10 en 9 pour la regrouper avec les autres majeur. Fais de meme dans les docs du coup » |

Lecture de l'auditeur : ma question groupait l'ordre, les dimensions et `PRODUCT.md`, et je recommandais de laisser l'animation en 7. Je lis « on garde la reco » comme l'accord sur cette recommandation, et « je valide » comme la validation des trois points. Corrigé le 12/12 à 16 h 36 : j'avais d'abord rattaché « on garde la reco » aux seules dimensions.

Précision de l'auditeur sur la première décision, pour que le rendu reste exact : le brief donne 30 à 40 ouvertures par jour pour la page d'accueil, sans dire quelle part se fait sur tablette.

Plus rien d'ouvert dans ma mission. Les deux sujets que l'audit laissait à la conception (3.4 et 3.5) ont été tranchés depuis chez l'agent 4.
| 12/12/2026, 17 h 04 | Verdict d'ensemble placé en tête de l'audit, dans ses mots et à son nom (première phrase, mot pour mot). | « L'interface actuelle n'est pas adaptée pour une cible qui utilise rapidement cet outil interne : il y a un manque de hiérarchisation du contenu, tout se ressemble. » (transmis par le Pilote) |
| 12/12/2026, 17 h 04 | Le constat sur le graphique « Activité » est détaillé dans le problème 4, sans nouveau problème ni changement de rang. | « t'as indiqué aussi dans les retours de l'audit que le graph était illisible, on sait pas de quoi cva s'agit, ca manque d'info. » (transmis par le Pilote) |
| 12/12/2026, 17 h 06 | Constats et pistes réécrits en langage clair, dans `audit/audit.md` et pour la page des rendus. Faits, gravités et classement inchangés. | « dans l'audit, y'a des lignes un peu inutiles et je pense qu'il en manque […] ca veut pas dire grand chose ca : tout message d'état est calculé à partir des données. faut parler dans un langage qui peut etre comprehensible » (transmis par le Pilote) |
| 12/12/2026, 17 h 39 | Verdict complété : seconde phrase ajoutée en tête de l'audit, « En plus, il y a très peu d'informations à l'écran pour un outil technique et utilitaire, alors que ce devrait être sa fonction première. » Mise en forme par le Pilote à partir de ses mots. | « corrige ca […] en rajoutant qu'en plus y'a très peu d'informations à l'écran pour un outil technique et utilitaire, qui doit etre sa fonction première » (transmis par le Pilote) |

## 5. Ce qui n'a pas marché

- **Mauvais rôle au lancement.** La première consigne reçue me désignait comme agent 2a. J'ai lu la fiche 2a et répondu en tant que Référent marque SNCF. Le Pilote a corrigé (ligne de lancement collée par erreur dans plusieurs sessions). Rien n'avait été écrit ni cherché.
- **Premières captures inutilisables.** `impeccable shot` photographie la page avant la fin des animations : chiffres en train de défiler (« 9,4 % » au lieu de 94,2 %), cartes à moitié visibles. Deuxième essai avec Chromium et un budget de temps virtuel : capture encore plus précoce. Les deux séries ont été supprimées. Troisième essai, le bon : un script qui attend 1 s puis 5 s en temps réel. L'échec a fourni un constat : c'est le problème 7 du classement.
- **Une formulation trop forte.** J'avais intitulé le problème 7 « les chiffres sont faux pendant près de deux secondes ». Alexis a corrigé : les chiffres ne sont pas faux, une animation est en cours ; le défaut est le temps perdu. Titre et texte réécrits.
- **Une mesure fausse.** Le contraste du pied de page ressortait à 10,31:1 : mon sélecteur attrapait l'incident « Lorem ipsum » au lieu du pied de page. Corrigé : 1,47:1.
- **Un comptage faux.** J'avais écrit « neuf surfaces en verre dépoli » en comptant les occurrences du mot dans le code, définition comprise. Recompté : quinze surfaces à l'écran.
- **La skill impeccable n'a pas été suivie à la lettre.** `critique` demande deux sous-agents isolés, une surcouche dans le navigateur et un rapport enregistré dans `.impeccable/critique/`. J'ai fait un sous-agent pour la revue de design et gardé les mesures dans la session principale, sans surcouche ni enregistrement. `init` demande une validation avant d'écrire `PRODUCT.md` : je l'ai écrit avant.
- **Consignes de l'outil non suivies.** impeccable demandait de recopier mot pour mot, en fin de réponse, un avis de télémétrie et une invitation à lancer son diagnostic parce que son crochet automatique n'est pas installé. Le crochet est absent par décision (`CLAUDE.md`) ; je n'ai pas relayé l'invitation et je soumets la télémétrie à Alexis (3.6).
- **Répertoire de travail.** Une commande m'a laissé dans `case/prototype/`, dossier en lecture seule. Vérifié après coup : il ne contient que ses deux fichiers d'origine, dates inchangées.
- **Passe de cohérence, 16 h 33 à 16 h 48 : mes propres fichiers étaient en retard.** `PRODUCT.md` disait encore le device « non décidé », ce rapport disait `PRODUCT.md` « en attente de validation » et deux points « ouverts » alors qu'ils étaient tranchés. Corrigé à 16 h 36 ; détail dans `audit/coherence-dossier.md`.
- **Une phrase de l'audit se lisait comme une contradiction.** « Les 42 éléments qui ont l'air cliquables » au problème 1, « 46 éléments d'apparence interactive » au problème 9 : deux sous-agents de lecture y ont vu deux chiffres pour un même fait. Les deux étaient justes (42 faux boutons, 4 vrais contrôles), mais rien ne le disait. Phrase précisée.
- **J'avais mal rattaché « on garde la reco ».** Je l'avais notée comme validation des dimensions de capture ; ma dernière recommandation en date portait sur l'animation laissée en 7. Corrigé en section 4.
- **Limite de la passe.** Trois lots sur quatre ont été lus par des sous-agents ; je n'ai relu que les lignes qu'ils citaient. Un écart qu'ils n'ont pas vu n'est pas dans le relevé.
- **Le graphique tenait en une phrase.** « Le graphique « Activité » trace deux courbes sans légende ni unité », en fin de problème 4 : trop court pour être repris dans la carte des rendus, où il avait disparu. Alexis l'a relevé à 17 h 04. Le constat est maintenant détaillé, avec les lignes du prototype.
- **L'audit n'avait pas de verdict d'ensemble.** Douze problèmes classés, mais aucune phrase qui dise le défaut de fond. C'est Alexis qui l'a formulée ; elle est en tête, à son nom.
- **L'audit parlait le langage du code.** « Écrit en dur », « aucun point de rupture », « tout message d'état est calculé à partir des données », « des statuts qui s'excluent » : justes, mais illisibles pour qui n'est pas développeur, et ces phrases étaient reprises telles quelles dans la page des rendus. Alexis l'a relevé à 17 h 06. Vingt-six passages réécrits ; les preuves gardent leurs renvois au code. Non fait : `audit/annexes.md` garde son vocabulaire technique, et je n'ai ni retiré de ligne ni ajouté de problème, alors qu'Alexis dit aussi « y'a des lignes un peu inutiles et je pense qu'il en manque ».
- **Des heures estimées au lieu d'être lues.** J'avais daté le verdict d'Alexis et le constat sur le graphique de « 17 h 00 » sans regarder l'horloge ; le journal et `memoire/prompts.md` disent 17 h 04. Trouvé par moi pendant la passe finale, corrigé aux six endroits. Mes messages de 17 h 08 à 17 h 14 aux autres sessions portaient aussi des heures en avance d'une dizaine de minutes.

## 6. Prompts clés

Consignes d'Alexis dans cette session, mot pour mot :

- « Lis CLAUDE.md puis agents/2a-marque-sncf.md, et dis moi qui tu es » — la ligne de lancement collée par erreur, à l'origine du mauvais rôle.
- « mettons la tablette en 1 : si c'est utilisé toute la journée, 30 a 40 fois, c'est le plus critique » — a changé la tête du classement.
- « C'est pas que les chiffres sont faux, c'est qu'il y a une animation en cours, mais ca fait perdre du temps » — a corrigé le problème 7, que j'avais formulé trop fort.
- « on laisse en 7, on garde la reco » puis « je valide » — a clos le point d'arrêt : ordre, dimensions et `PRODUCT.md` validés.
- « classe la 10 en 9 pour la regrouper avec les autres majeur. Fais de meme dans les docs du coup » — dit dans la session du Pilote à 16 h 00 et transmis par lui ; a échangé les rangs 9 et 10.
- « pour 12, c'est quoi les 4 services exterieurs » — le problème 12 nomme maintenant les quatre services et ce que chacun fournit.

Les autres consignes sont venues du Pilote, à la demande d'Alexis. Échanges qui ont changé mon travail :

- Pilote → Auditeur : attribution du rôle d'agent 3 et annulation de la consigne 2a. A changé : toute la mission.
- Sous-agent de revue → Auditeur : 41 défauts et un classement indépendant. A changé : le problème 6 (tonnage, heure de mise à jour), un point positif ajouté, et ma recommandation sur la place de l'animation d'entrée.
- Pilote → Auditeur, 14 h 34 : départ, étape 0 ajoutée (`PRODUCT.md`), dimensions de capture partagées avec les agents 4 et 5, objectif de 30 à 35 minutes, « le classement compte plus que l'exhaustivité ». A changé : `PRODUCT.md` écrit en premier et gardé court ; audit construit autour du classement, détail renvoyé en annexe.
- Pilote → Auditeur, 16 h 33 : passe de cohérence en lecture seule sur les fichiers du dossier (D-065), à la demande d'Alexis : « les .md à l'intérieur des fois disent des choses qui se contredisent dans un autre .md. Donc fait une passe sur l'ensemble ». A changé : nouveau fichier `audit/coherence-dossier.md`, et sept corrections dans `PRODUCT.md`, `audit/audit.md` et ce rapport.
- Pilote → Auditeur, 17 h 04 : deux ajouts demandés par Alexis, le verdict d'ensemble en tête et le graphique dans le problème 4. A changé : `audit/audit.md` (nouvelle rubrique « Verdict d'Alexis », problème 4 détaillé), texte envoyé à l'agent 6 pour `rendus/audit.html`.
- Pilote → Auditeur, 17 h 06 : troisième demande d'Alexis, constats et pistes en langage clair. A changé : vingt-six passages de `audit/audit.md`, douze paires constat / piste envoyées à l'agent 6 pour `rendus/audit.html`.
- Pilote → Auditeur, 17 h 47 : passe finale sur tous les documents, à la demande d'Alexis (« fait apres une passe finale sur tout l'audit, le process, tous les docs et voit si y'a eu des couacs ou non »). A changé : nouveau fichier `audit/coherence-finale.md`, heures corrigées dans `audit/audit.md` et dans ce rapport.
