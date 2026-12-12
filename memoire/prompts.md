# Prompts clés

Les consignes d'Alexis qui ont orienté le travail, mot pour mot (fautes de frappe comprises), avec ce qu'elles ont changé. Le brief demande les « prompts clés » ; les captures d'écran des échanges sont à faire par Alexis depuis ses sessions.

## Session Pilote — 2026-12-12

### Prompt 1 — cadrage

> /brainstorming on va débuter un case suite à un entretien avec Artefact 3000.
>
> Phase 1 :
> Préliminaires : avoir d'installer les skills taste-skill, superpower, impeccable, modern-web-guidance, unslop.
> Voici les liens de chacun :
> https://github.com/heydamir/unslop.git
> https://github.com/GoogleChrome/modern-web-guidance.git
> https://github.com/Leonxlnx/taste-skill.git
> https://github.com/obra/superpowers.git
> https://github.com/pbakaus/impeccable.git
>
> Le but ici est d'avoir une organisation de skills qui s'auto complète, comme un puzzle, qui fonctionne les uns avec les autres et non séparement. Unslop prendra le dessus sur la partie ai slop que couvre aussi impeccable.
>
> Propose moi un plan détaillé de comment tu comptes organiser les skills et les utiliser.
>
> Phase 2 :
> Créer une équipe d'agents spécialisés uniquement pour ce projet. Voici le case ainsi que la maquette : https://studio3000.notion.site/Case-design-41b386dbfd7a8021a576dfe15e6bb7b5
> https://cmaillotartefact.github.io/tableau-de-marche/
>
> Tu vas me citer tous les agents nécessaires et je t'ouvrirai des sessions pour chacun.
>
> Ensuite on parlera du case

*Ce que ça a changé :* l'exigence « comme un puzzle » et la priorité donnée à unslop ont conduit à l'organisation en couches et à l'ordre de priorité de `CLAUDE.md`.

### Prompt 2 — remise en question et exigences

> pq taste skill est en banc de touche ? c'est quoi l'utilité réelle de ce skill ?
>
> [citation des deux points techniques sur impeccable et modern-web-guidance] . Ca veut dire quoi ?
>
> C'est aussi à toi de définir le modele de chaque agent et son niveau de réflexion.
>
> Aussi, chaque résultat, décision, je veux la voir et trancher.
>
> Qaund je commencerai à vraiment travailler dessus, il faudra s'occuper de soit lancer un timer soit comme t'as dit le git init.
> J'aimerai donner le prototype sur vercel, y'a déjà un git case_sncf qui existe dans mon profil. Et le reste des rendus je veux qu'il soit à la DA de artefact, donc il faudrait aussi aller chercher tous les référencements de leur marque, du site internet, voir si y'a pas une DA ou charte graphique qui existe, et je veux leur livrer aussi dans un vercel

*Ce que ça a changé :* la question sur taste-skill a fait apparaître une erreur du Pilote (voir `ce-qui-na-pas-marche.md`, point 5). « Je veux la voir et trancher » est devenu la règle 1 de `CLAUDE.md`. La demande de rendus à la DA d'Artefact a ajouté deux agents.

### Prompt 3 — décisions

> url git : https://github.com/16kab/Case_SNCF
> dans le cas de taste-skill, on peut ne pas l'utiliser alors, vois tu d'autres skills de design qui ont bcp d'étoiles sur github pouvant nous etre utiles ?
>
> On garde la da de artefact3000 et non de studio
>
> 1. banc de touche
> 2. coupe stp
> 3. on accepte
> 4. c'est validés je t'ai créé les sessions
> 5. non
> 6. l'url je te l'ai donné plus haut et c'est privé la
>
> Aussi, créé toi un dossier mémoire qui te permettra de tout suivre sans te perdre. Je te laisse le construire pour que tu sois autonome, qu'il soit à jour le plus rapidement possible, pour que tu n'oublies rien de ce que tu fais

*Ce que ça a changé :* décisions D-002 à D-008 du registre ; création du dossier `memoire/`.

### Prompt 4 — décisions et synthèse

> 1. examine celle d'anthropic et vercel aussi, et ajoute color-exeprt, ca pourra servir.
> 2. j'ai pas compris
> 3. oui ok
> 4. oui tu peux
> 5. oui
> 6. je leur enverrai le plus rapidement possible
>
> Aussi, faudrait aussi faire un résumé du brief qu'ils ont donné, la cible, l'objectif, nos décisions suite à ca

*Ce que ça a changé :* décisions D-011 à D-015 ; création de `SYNTHESE-BRIEF.md`. Le « j'ai pas compris » a obligé le Pilote à reformuler la question sur l'ordre de priorité entre skills.

### Prompt 5 — correction en cours de route

> t'as désigné toutes les sessions comme l'agent 2a par contre, ca va pas

*Ce que ça a changé :* une ligne de lancement par session (`agents/LANCEMENT.md`).

### Prompt 6 — remise en question de l'organisation

> et pq aucune session ne se parle entre elle ? c'est quoi le but derrière ? ca serait pas mieux de communiquer au contraire?
>
> Oui ca me convient.
> On s'en passe

*Ce que ça a changé :* décisions D-016 et D-017. La question a conduit le Pilote à vérifier que les sessions peuvent se parler, et à proposer des messages directs en plus des fichiers.

### Prompt 7 — règle de communication

> ce qui est possible : chaque agent peut discuter entre eux et faire son rapport au pilote, mais chaque étape clé et décision sur le projet doit passer par moi. mais les questions banales je m'en fiche.
>
> je t'ai renommé chaque agent, à toi de leur donner leur bon role, demande un msg en retour

*Ce que ça a changé :* décision D-018 ; section « Communication entre sessions » de `CLAUDE.md` ; attribution des rôles par message du Pilote, avec accusé de réception.

### Prompt 8 — dernière vérification

> qui fera les captures d'écrans ?
> j'ai fermé les sessions.
>
> Fait une dernière passe pour check l'architecture du groupe de travail, des md

*Ce que ça a changé :* la relecture a trouvé le défaut décrit au point 10 de `ce-qui-na-pas-marche.md`, et a fait écrire la fiche du Pilote.

### Prompt 9 — design system et sources

> les captures d'écrans de mes échanges sont demandées dans le notion ??
> Aussi, le référrent artefact et sncf doivent créer un design system avec ce qu'ils ont pu récupérer évidemment
>
> 1. oui, mais on ira d'abortd regarder si y'a pas la charte graphique de la sncf quelque part, sinon construction via un scan du code des différent site de la sncf (mieux, s'ils ont des outils internes a dispo)
> 2. c'est quoi ces fichiers la
> 3. c'est quoi ta recommandation
> 4.
> 5.

*Ce que ça a changé :* décisions D-019 et D-020. Les référents ne s'arrêtent plus au référentiel : ils livrent un design system. L'ordre de recherche des sources est fixé par Alexis.

### Prompt 10 — latitude donnée au Pilote

> si tu préconises des meilleures instructions, une meilleure facon de faire, tu peux
>
> j'ai passé le git en public
> Gardons les précautions alors
> je vais les prendre alors; et ok pour la répartition du temps, c'est qu'une estimation dans tous les cas

*Ce que ça a changé :* décisions D-021 à D-026. Le Pilote a remplacé les deux déploiements et le script de copie par un seul déploiement depuis la racine.

### Prompt 11 — départ

> c'est pas grave si c'est public
>
> C'est parti, on commence l'exercice

*Ce que ça a changé :* décisions D-027 et D-028. Chrono lancé à 14 h 34.

### Prompt 12 — la police en ligne, et la posture

> on fait le b, on est dans un cadre d'exercice pour une embauche, et je dois me faire passer pour un salarié de artefact qui bosse avec la sncf

*Ce que ça a changé :* décision D-035 (police servie par le site, hors du dépôt), contre la recommandation du Pilote. Et une posture pour les rendus, à préciser avec l'agent 6 (O-25) : celle d'un livrable d'agence, alors que la fiche 2b demandait des rendus qui ne passent pas pour une publication du studio.

### Prompt 13 — un seul endroit pour décider

> demande a chaque agent de faire valider les décisions à trancher ici plutot que sur chaque conversation

*Ce que ça a changé :* décision D-038. Les agents n'interrogent plus Alexis dans leur session ; le Pilote regroupe les points à trancher et relaie les réponses. `CLAUDE.md` modifié.

### Prompt 14 — vérifier la charte à l'œil, et aller au bout de la DA d'Artefact 3000

> concernant les valeurs du wcs, fait moi très rapidement une landing page en utilisant cette charte pour etre sur que c'est al bonne et qu'on part pas sur du faux
> 2.  (a)
> 3. (b)
> 4. montre moi un comparatif des deux types d'icones
> 5. de quand date l'ancien kit métier ? s'il est trop daté, on va récupérer les bonnes valeurs du DS dans les sites de la sncf
> 6. je t'ai finalement mis salted parce que j'ai vu que dans les boutons c'est la police en hover. "C:\Users\LAURENT\Downloads\salted.ttf". Je veux aussi que t'analyses la construction du site, des pages, des animations, pour fournir un document à l'identique de leur DA
> 7. ok
> 8. go pour b mais le poste c'est UX/AI Designer

*Ce que ça a changé :* décisions D-039 à D-043. Le référentiel SNCF n'est plus validé sur pièces mais sur une page d'essai, et recoupé par un relevé des sites en ligne. La DA des rendus passe d'un jeu de variables à une reproduction de la construction et des animations du site de l'agence.

### Prompt 15 — la structure reprise sur quatre points

> le "pire qu'hier" en formulation est horrible. ca doit etre dynamique en fonction de si c'est bien ou non.
> Je pense qu'il faut rajouter le taux de poncutalité ainsi que le nombre de train en circulation. Le kpi de incidentrs ouverts fait doublon vu qu'il est indiqué dans la rubrique sur la droite
> il doit y avoir un menu de navigation meme sans les pages derrière, donc retravaille inteligemment le menu
> fait en sorte que l'horaire soit dynamique à 100%, on part d'une base a 00h01, et un reset a 00h00. Donc meme si on est mardin jeudi ou samedi, à 9h48 sur chaque jour on aura les meme stat

*Ce que ça a changé :* décision D-044. Quatre propositions de l'agent 4, que le Pilote recommandait, sont renversées (formulation, compteurs, navigation, heure figée).

### Prompt 16 — la page d'essai SNCF, regardée de près

> le bouton principal en hover, le texte est bleu sur fond bleu, ca va pas. Et fait une double vérification avec le site de la sncf dans son code pour etre sur que le code que tu as es le bon.
> les banners avec la bordure sur le coté un peu épaisse fait bcp bcp trop ia, retire moi ca

*Ce que ça a changé :* décision D-045. La page d'essai a servi à ce pour quoi Alexis l'avait demandée : un défaut de contraste et un tic visuel sont apparus à l'œil, que ni 2a ni le Pilote n'avaient relevés sur la capture.

### Prompt 17 — le site du groupe contredit la charte relevée

> la page du groupe sncf n'a rien à voir avec la DA que tu m'as filé. Enfin si mais ils ont quand meme le vert en couleur principale.
> Tu sais quoi, navigue sur tous les sites de la sncf, et vérifie les constantes

*Ce que ça a changé :* le référentiel SNCF, construit sur la déclinaison « SNCF Groupe » de WCS (bleu), n'est plus tenu pour acquis. 2a élargit le relevé à tous les sites officiels qui répondent et cherche ce qui est constant d'un site à l'autre.

### Prompt 18 — le client, la veille, et la bonne référence de marque

> pour referent artefact 3000 : A1 : valider
> A2 : valider
> A3 : b
> A4 : oui
> A5 : ok pour la reco
>
> pour le concepteur : tu as bien raison, le client est le client de marchandises du train, donc c'est important.
> Info importante du coup : la satisfaction client n'est pas nécessaire dans un train de marchandises.
> apres avoir appuyé sur prévenir client, y'a deux choix : mail ou téléphone.
>
> Alors invente une seconde série pour avoirdes chiffres différent pour les stats de la veille
> pour la DA de la sncf y'a ce site qui correspond totalement à ce qu'on cherche je pense : https://rle-group.com/fr

*Ce que ça a changé :* décisions D-046 à D-048. La référence de marque quitte la déclinaison « groupe » de WCS, officielle mais vue sur aucun site, pour le site de l'entité fret, que 2a avait lu dès le premier relevé sans que personne n'en tire la conclusion. L'agent 6 démarre.

### Prompt 19 — la structure est validée

> un onglet planning et carte réseau serait intéressant a avoir je pense dans le menu.
> Je suis tes recommandations sur tous les T.

*Ce que ça a changé :* décision D-049. La conception est arrêtée après deux versions du fil de fer ; la construction commence.

### Prompt 20 — la marque SNCF est close

> Le déroulé proposé : je propsoe l'option B,
> Gardons les valeurs WCS alors, cloturons le point.

*Ce que ça a changé :* décisions D-052 et D-053. La marque SNCF a demandé cinq allers-retours : choix de WCS « groupe », page d'essai, doute né du site du groupe, piste du site de l'entité fret, puis retour à WCS une fois son auteur prouvé. Le référentiel final est le même que celui de 14 h 57 ; ce qui a changé, c'est le niveau de preuve.

### Prompt 21 — les fichiers bruts méritent une interface

> ah, les docs de l'audit, quand je clique sur memoire/ce-qui-na-pas-marche.md, je veux une vraie interface, pas juste une ouverture d'un .md tout moche

*Ce que ça a changé :* décision D-054. Le plan initial servait les fichiers du process tels quels ; ils sont maintenant lus par une page du site, qui garde un lien vers le fichier brut.

### Prompt 22 — un audit qui se comprend en l'ouvrant

> je te suis sur tous les R, fait que ca soit quand meme visuel, compréhensible et digest pour quelquun qui vient a peine d'ouvrir l'audit

*Ce que ça a changé :* décision D-055. La page d'audit était exacte mais entièrement en texte ; elle est reprise pour qu'un lecteur qui arrive saisisse l'essentiel d'un coup d'œil. C'est la même exigence que le verbatim 1 des régulateurs, appliquée à notre propre rendu.

### Prompt 23 — l'audit relu comme une interface

> tries les plaintes par ordre (1 2 3 4 )
> sur la capture, mets plutot 1 2 3 4 plutot que abcd et retire les notation abcd e ndessous.
> Très bien (a)

> ajoute aussi plus d'espaces en dessous de gravité bloquant mmajeur mineur.
> Et classe la 10 en 9 pour la regrouper avec les autres majeur. Fais de meme dans les docs du coup

*Ce que ça a changé :* décisions D-056 et D-057. En regardant la page plutôt que le texte, Alexis a vu qu'un problème mineur était classé avant un majeur : le classement de l'audit, pourtant validé, est corrigé dans tous les fichiers.

### Prompt 24 — ce qui n'a pas marché, c'est ce qu'on a décidé de changer

> Ce qui n'a pas marché : retire toute la partie préparation, ce qui les intéresse  c'est mes décisions prisent avec toi, la où on est revenu sur notre travail par exemple, nos changements de directions

*Ce que ça a changé :* le fichier listait surtout des pannes d'outillage. Il raconte maintenant les huit moments où Alexis a renversé une proposition ou changé de cap, avec ses mots.

### Prompt 25 — relire ce que l'outil écrit sur soi

> c'est aps vrai, tu m'as bloqu_é directement et j'ai du forcé pour l'utiliser, je sais que télécharger des polices en free on est pas censé les utiliser

> c'est dur : […] elle a tenu juste ca manquait de précision pour que je puisse rester uniquemment sur pilote

> ca a pas pris 55 minutes en tout, on faisait autre chose a coté

*Ce que ça a changé :* trois entrées de « Ce qui n'a pas marché » réécrites. Le premier jet du Pilote racontait la police comme une erreur d'Alexis et grossissait deux autres points ; Alexis a rétabli les faits.

### Prompt 26 — la page ouverte par celui qui décide

> en format tablette, la rubriques trains arrêtés est vrm grosse à l'intérieur. La hiérarchisation de l'info est pas bonne du tout.
>
> Ensuite de manière globale, les alertes dégradation et améliorations sont trop violentes, trop visibles, ca reste de l'information donc ca doit etre plus petit
>
> Enleve le ",corriger"
>
> pour la rubrique train arrétés, je veux un bandeau plus foncé, pour vrm différencié

*Ce que ça a changé :* décision D-064. Les seuils pensés pour les gants et le soleil avaient grossi tout le bloc de la même façon ; Alexis demande de hiérarchiser, et ramène la comparaison à hier au rang d'information.

### Prompt 27 — un process lisible, et des fichiers qui ne se contredisent pas

> en parralèle, retravaille tout l'onglet process pour qu'il soit plus digeste à lire, et meme les .md à l'intérieur des fois disent des choses qui se contredisent dans un autre .md. Donc fait une passe sur l'ensemble

*Ce que ça a changé :* décision D-065. Avec six sessions qui écrivent chacune dans leur dossier et plusieurs décisions renversées, des fichiers décrivaient encore un état dépassé. Une passe de cohérence est ajoutée avant la remise.

### Prompt 28 — second tour sur la page

> le "reste 32mn" est tjrs très gros. le reste est ok . La kpi de retard cumulés est intéressante a avoir à mettre a la place de ponctualité au départ vu que ca parle de la meme chose globalement
> sur les kpi, a la place d'avoir du texte dégradation et amélioration, + l'icone, on va gagner en place et mettre une fleche qui monte ou qui descende direct a coté du texte x de plus/moins qu'hier
>
> Met plutot le menu en bleu, et trains arrêtés tu peux le mettre en noir ou gris foncé ?
>
> r19 : remplace
> filtre on sen passe

*Ce que ça a changé :* décisions D-066 et D-067. Alexis revient sur trois de ses propres choix après les avoir vus à l'écran : la ponctualité qu'il avait ajoutée, les mots de la comparaison, le bandeau blanc.

### Prompt 29 — dernières retouches avant le contrôle

> on met tout sur UX/AI Designer
> quand le délai est dépassé, le bouton devient rouge avec une mention délai dépassé en dessosu en petit
> retire Hier : vendredi 11 décembre, à la même heure. En retard : 5 min de retard ou plus au départ, train ni arrivé ni arrêté. Retard cumulé : minutes de retard au départ, additionnées pour tous les trains partis depuis minuit. En circulation : parti, pas encore arrivé.
>
> le reste est ok

*Ce que ça a changé :* décision D-070. La légende des compteurs, ajoutée pour répondre au problème 6 de l'audit, sort de l'écran ; l'état « délai dépassé » gagne un bouton rouge.

### Prompt 30 — prévenir aussi le client d'un train en retard

> dans autres trains à surveiller, rajoute une icone a coté de ceux qui sont en retard permettant de les contacter aussi, + motif apres comme quoi ils ont été contacté

*Ce que ça a changé :* décision D-071. Le contact du client, que le brief ne demande que pour un train arrêté, s'étend aux trains en retard.

### 31. 16 h 58 — réponse au rapport 1 du Contrôleur

> M1 : B
> Après « Prévenir le client », le texte du train descend d'environ 85 px. Correction en une ligne.
> Le logo est décrit « SNCF » pour les lecteurs d'écran, au lieu de « SNCF Groupe ». d'accord
>
> qu'il fasse La checklist d'unslop et l'audit d'impeccable

Ce que ça a changé : Alexis prend l'option du Contrôleur contre celle du Pilote sur l'écart entre les lignes ; les deux contrôles de surface, que le Contrôleur avait déclarés non faits, sont demandés (D-073).

### 32. 17 h 04 — le bouton rouge retiré, le verdict de l'audit dans ses mots

> t'as indiqué aussi dans les retours de l'audit que le graph était illisible, on sait pas de quoi cva s'agit, ca manque d'info.
>
> Globalement dans mes mots, l'interface actuelle n'est pas adaptée pour une cible qui utilise rapidement cet outil interne : il y a un manque de hiérarchisation du contenu, tout se ressemble
>
> ok remet le bouton en bleu mais laisse le texte en rouge en dessous
> ok pour les contacts des trains en retard
>
> M2. A
> 2. A
> 3. y'a plus vu qu'on enleve le bouton rouge
> 4. B
> 5. on ne l'enregistre pas

Ce que ça a changé : le bouton rouge demandé à 16 h 51 est retiré une fois vu à l'écran (D-074) ; l'audit reçoit un verdict d'ensemble écrit par Alexis (D-075).

### 33. 17 h 06 — l'audit dans un langage compréhensible

> dans l'audit, y'a des lignes un peu inutiles et je pense qu'il en manque, ca par exemple inutile : Date et heure réelles, mises à jour chaque minute, ca veut pas dire grand chose ca : tout message d'état est calculé à partir des données.
>
> faut parler dans un langage qui peut etre comprehensible

Ce que ça a changé : la page d'audit était écrite par des agents pour des agents ; elle est réécrite pour le jury (D-076).

### 34. 17 h 09 — la mention « Client contacté », et d'où viennent les incidents

> remet les badges sans téléphone la où ils étaient, c'est trop bizarre de les décaler sans raison

> dans "autres trains à surveiller" la phrase "client contacté a xxhxx doit plus respiré que ca, la tout est collé c'est pas bien. Et sur pc elle doit etre a cote du badge retard xx mn
>
> les incidents, comment ils sont remontés ? parce qu'ils ont des noms mais j'ai pas moyen de rentrer ca

Ce que ça a changé : une consigne du Pilote (réserver une place vide sur la ligne sans bouton) est jugée bizarre par Alexis et retirée ; la question sur les incidents montre une hypothèse que personne n'avait écrite.

### 35. 17 h 17 — la page est validée

> incidents : page de lecture, cartes 7 à 12 : constat seul

> ok page validée, mets à jour les rendus

Ce que ça a changé : fin des retouches de la page (D-077, D-079) ; le travail passe aux rendus et à la mise en ligne.

### 36. 17 h 29 — la tablette en portrait, vue après la validation

> ca a pris 93 minutes maiis pas a plein temps, tu max trop toi

> j'avais pas vu qu'en format tablette vertical le texte était l'un en dessosu l'autre. met l'alerte "arrete depuis x mn" sur la droite a la meme ligne que le train , avec la station en dessous

Ce que ça a changé : la page validée est rouverte sur le portrait (D-080) ; le tableau des temps ne présente plus une durée étalée comme un temps de travail.

### 37. 17 h 32 — l'accord pour la mise en ligne

> pour le pied de page, on laisse tel quel. t'as mon accord pour tout mettre en ligne.
> c'est déjà co sur vercel à casesncf.vercel.app. mais y'a une grande barre blanche en bas et il me faut une possibilité de switch rapidement entre l'audit et l'app que je propose

Ce que ça a changé : le site était déjà en ligne par GitHub, sans les polices ; le déploiement passe par le poste (D-081).

### 38. 17 h 38 — après la mise en ligne

> fait ouvrir la page refondue dans un nouvel onglet, mais audit et process reste sur l'onglet
> supprime le doublon c'est pas grave

> corrige ca : « L'interface actuelle n'est pas adaptée pour une cible qui utilise rapidement cet outil interne : il y a un manque de hiérarchisation du contenu, tout se ressemble. » en rajoutant qu'en plus y'a très peu d'informations à l'écran pour un outil technique et utilitaire, qui doit etre sa fonction première"
>
> On a tout finit sinon ?

Ce que ça a changé : le verdict d'ensemble de l'audit dit aussi que le prototype montre trop peu pour un outil de travail (D-082).

### 39. 17 h 44 — une entrée de menu pour le chef de salle, et une passe finale

> rajoute un onglet analyse dans les menus pour le chef de salle

> rouvre le chrono, fait cette modif, inscrit la et fait apres une passe finale sur tout l'audit, le process, tous les docs et voit si y'a eu des couacs ou non

Ce que ça a changé : le menu passe à sept entrées (D-083). Le chef de salle est un utilisateur qu'Alexis ajoute, le brief ne le cite pas. Le chrono, que le Pilote avait arrêté trop tôt, est rouvert (D-084), et une dernière passe de cohérence est lancée.

### 40. 18 h 01 — la clôture, puis deux retouches

> on termine, corrige la frise pour juste dire que la fin est la a 17h55 sans mentionnée 17h42

> pour le favicon du casesncf, utilise le favicon de artefact stp, et indique "Refonte du Tableau de marche
> en xxhxx"  et pariel pour Audit du prototype Tableau de marche en xxhxx
>
> puis prépare moi le mail suite a ce case en mettant l'url du site et du github

> non pas la peine de rouvrir le chrono pour ça, y'a rien de plus qui a été rajouté dans l'exercice du case, c'est justre pour le rendu, an,nule ca

Ce que ça a changé : la durée de l'exercice passe dans les titres des rendus ; l'icône d'onglet vient de la marque, avec sa source. Le Pilote avait rouvert le chrono de lui-même : Alexis l'annule, la durée reste 3 h 21 (D-085).
