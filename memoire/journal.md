# Journal

Ce qui a été fait, dans l'ordre. Une entrée par étape, datée. Les échecs vont aussi dans `ce-qui-na-pas-marche.md`.

## 2026-12-12 — Préparation (hors chrono)

**Lecture du case**
- Brief Notion récupéré et copié mot pour mot dans `case/brief.md`.
- Code source du prototype (`index.html`, `data.js`) téléchargé dans `case/prototype/`.

**Skills**
- Lecture des cinq dépôts avant installation : instructions principales, scripts lancés automatiquement, méthode d'installation recommandée.
- Installation par copie dans `.claude/skills/`, sans modification, avec le numéro de version de chaque dépôt dans `.claude/skills-provenance.md`. Superpowers copié en entier (15 skills) parce qu'elles se renvoient les unes aux autres.
- Choix de la copie plutôt que des plugins : aucun script automatique n'est branché, et la configuration tient entièrement dans le dossier du projet, donc dans le rendu.
- Constat : les skills se recouvrent et se contredisent sur plusieurs points. Proposition d'une organisation en couches avec un ordre de priorité, écrite dans `CLAUDE.md`.

**Équipe**
- Proposition de cinq agents, portée à sept après la demande de rendus à la DA d'Artefact 3000 (ajout du référent 2b et de l'intégrateur 6).
- Modèle et niveau d'effort fixés par agent, validés par Alexis.
- `CLAUDE.md` et six fiches de mission écrits. En attente de relecture.

**Outillage**
- Vercel : CLI présente et connectée. GitHub CLI absente. Dépôt `16kab/Case_SNCF` joignable et vide.
- Télémétrie de modern-web-guidance coupée.

**Recherche d'autres skills de design** (demande d'Alexis après l'écartement de taste-skill)
- Recherche sur GitHub par nombre d'étoiles. Relevé au 12/12 : ui-ux-pro-max (≈163 000), Hallmark (≈70 000), ux-ui-agent-skills (≈3 300), design-dna (≈2 200), color-expert (≈700).
- Recommandation du Pilote : n'en ajouter aucune par défaut. Les deux plus étoilées doublonnent unslop ou proposent leurs propres palettes, ce qui va contre la règle des valeurs sourcées. Tranché ensuite par Alexis : `color-expert` ajoutée (D-011).

**Mémoire**
- Création de ce dossier à la demande d'Alexis.

**Suite de la préparation (après le prompt 4)**
- `color-expert` lue puis installée (textes de référence uniquement, aucun programme). Rôle borné dans `CLAUDE.md` : mesurer et vérifier, jamais choisir une couleur de marque. Fiches 4 et 5 mises à jour.
- Collections d'Anthropic (20 skills) et de Vercel (9 skills) examinées. Anthropic : surtout des skills de documents ; `frontend-design` pousse vers une identité propre et un hero, à l'inverse d'une marque imposée ; rien à ajouter. Vercel : surtout React ; deux candidates, `web-design-guidelines` (liste de contrôle d'interface, 191 lignes) et `deploy-to-vercel`. Recommandation du Pilote : ne pas les ajouter ; soumis à Alexis.
- `agents/LANCEMENT.md` écrit : une ligne de lancement distincte par session (voir `ce-qui-na-pas-marche.md`, point 8).
- `memoire/SYNTHESE-BRIEF.md` écrit à la demande d'Alexis : résumé du brief, cible, objectif, décisions qui en découlent.
- Vérifié à 13 h 26 : aucune session d'agent n'a encore écrit dans le projet.

**Communication entre sessions (question d'Alexis)**
- Vérifié à 13 h 30 : les sessions peuvent s'envoyer des messages (huit sessions ouvertes en plus du Pilote, aucune n'a encore écrit de fichier). Le Pilote n'avait prévu que l'échange par fichiers ; proposition d'un modèle mixte soumise à Alexis (voir `ETAT.md`, O-7).
- Décision d'Alexis (D-018) : messages directs entre agents autorisés, rapport au Pilote, décisions par Alexis. Règle ajoutée à `CLAUDE.md`, section « Communication entre sessions », avec deux précautions de méthode proposées par le Pilote (isolement du Contrôleur avant son test ; pas d'idée de design envoyée au référent SNCF).
- Vers 14 h 00 : Alexis a renommé les sessions. Le Pilote a envoyé à chacune des six son rôle, sa fiche à lire, la consigne de ne pas démarrer, et une demande d'accusé de réception. Deux sessions sans rôle restent ouvertes (`case-sncf-02`, `case-sncf-87`).
- 14 h 05 à 14 h 15 : les six agents ont accusé réception de leur rôle. Aucun n'a rien écrit ni recherché sous l'ancienne consigne 2a. Modèles confirmés par les sessions (2a, 2b, 5, 6 sur Opus 5.5 ; 3 et 4 sur Fable 5.2) ; aucun agent ne peut voir son niveau d'effort, à vérifier par Alexis.
- Questions simples réglées par le Pilote (D-018) : bandeau « témoin, ne pas utiliser » sur `00-reflexes.md` ; lecture du brief au signal seulement ; l'Auditeur propose les dimensions de capture, le device reste à Alexis ; un seul `RAPPORT.md` pour l'agent 4 ; `color-expert` dès la phase A, en mesure ; ordre de travail de l'agent 6.
- Corrections issues des accusés : `harden` manquait dans la table des skills de `CLAUDE.md` (relevé par l'agent 4) ; fiches 4 et 6 précisées.
- Remontés à Alexis : valeurs de marque « observation seule » dans les tokens (2a) ; fichiers hors des dossiers déployés (4 et 6) ; qui fait les captures des échanges (6).

**Dernière passe sur l'architecture (demande d'Alexis, vers 14 h 30)**
- Relecture croisée de `CLAUDE.md`, des fiches et de la mémoire : chemins cités, skills citées contre skills installées, cohérence des points d'arrêt.
- Défaut trouvé et corrigé : impeccable écrit `PRODUCT.md` et `DESIGN.md` à la racine du projet. Sans règle, le premier agent à l'invoquer les aurait créés à sa façon, et le site de rendus (DA Artefact 3000) aurait hérité du contexte de la page SNCF. Règle ajoutée à `CLAUDE.md` : `PRODUCT.md` par l'Auditeur, une fois, validé par Alexis ; `DESIGN.md` par l'agent 4 seulement ; l'agent 6 n'invoque pas impeccable.
- Autres corrections : fiche du Pilote écrite (`agents/1-pilote.md`), avec la préparation de la restitution, que personne ne portait ; `agents/LANCEMENT.md` réécrit (il décrivait encore les lignes à coller) ; exception du Contrôleur dans le format de remise ; `systematic-debugging` ajoutée à la table des skills ; dimensions de capture partagées entre les agents 3, 4 et 5 ; convention de noms commune pour les deux fichiers de tokens.
- Alexis a fermé les deux sessions sans rôle.
- Décisions d'Alexis D-019 (ordre de recherche des sources SNCF, valeurs observées admises sur validation) et D-020 (un design system par référent). Fiches 2a et 2b réécrites avec une étape 6 et un troisième point d'arrêt ; fiches 4 et 6, fiche du Pilote, `LANCEMENT.md` et `CLAUDE.md` alignés. Séparation posée par le Pilote : ce que la marque fournit vit dans `brand/`, ce qu'on ajoute pour l'outil métier vit dans `design/`.
- Décisions D-021 à D-026. Au titre de la latitude donnée par Alexis (D-025), le Pilote a simplifié la mise en ligne : un seul projet Vercel depuis la racine, plus de script de copie (`vercel.json`, `.vercelignore`, `.gitignore` préparés ; rien n'est déployé ni poussé). Convention de noms des variables écrite dans `CLAUDE.md` pour que les référents n'aient pas à l'attendre. Fiches 2a, 2b, 4, 6 et fiche du Pilote alignées.
- Signalé à Alexis : un dépôt public rend visibles par tous le brief d'Artefact recopié, le prototype et la solution.

## 2026-12-12 — Exercice (chrono lancé à 14 h 34)

**Étape 1 — Marques et audit**
- 14 h 34 : départ donné par Alexis. Message de départ envoyé aux agents 2a, 2b et 3, avec la consigne de relire `CLAUDE.md` et leur fiche (modifiés depuis leur accusé de réception) et un repère de temps pour leur premier point d'arrêt.
- Dépôt git initialisé, relié à `16kab/Case_SNCF`, premier commit poussé (1110097) ; licences des skills copiées dans `.claude/skills-licences/`.
- Correction : plusieurs heures notées plus haut dans ce journal et dans `ETAT.md` pendant la préparation étaient estimées par le Pilote, pas lues à l'horloge, et certaines étaient fausses de vingt à trente minutes. À partir du départ, toutes les heures viennent de l'horloge du poste.
- 14 h 36 : **2b au point d'arrêt 1.** `brand/artefact3000/sources.md` écrit. Une seule société Artefact 3000 (issue du groupe Artefact, 2020), deux sites officiels : l'agence (www.artefact3000.com) et le Studio Digital (studio.artefact3000.com). Aucune charte publique. À trancher par Alexis : quelle DA suivre ; et l'accès au code des sites (la commande de téléchargement a été refusée par le contrôle des permissions dans la session de 2b : seul Alexis peut l'autoriser, le Pilote ne la fait pas à sa place).
- 14 h 39 : **2a au point d'arrêt 1.** `00-reflexes.md` (témoin) et `sources.md` (niveaux 1 et 2) écrits. Niveau 1 : pas de charte publique, la page marque du groupe refuse la lecture automatisée. Niveau 2 : le design system officiel WCS (licence MIT, v7.8.0, tokens chiffrés, quatre déclinaisons) et l'ancien kit « Bootstrap SNCF Métier » pour les outils internes, abandonné en 2019, qui pose un engagement d'accessibilité niveau AA. Avenir établie comme police de marque par son éditeur, sans licence d'usage externe. Fait relevé par 2a : Fret SNCF a cessé son activité le 01/01/2025, repris par Hexafret. À trancher par Alexis : sources retenues, déclinaison WCS, niveau 3, place d'Hexafret.
- 14 h 40 : 2a a livré `brand/sncf/comparaison-declinaisons-wcs.md`, lue sur les fichiers bruts et comparée par script. Typographie et espacements identiques dans les quatre déclinaisons ; ce qui change : couleur primaire, rayon, statuts (groupe bleu #003865 rayon 10 ; holding parme #6558b1 rayon 4 ; réseau bleu-acier #264fc4 rayon 4, statuts plus foncés ; voyageurs vert #065654 rayon 12). Valeurs rapportées par 2a, pas encore validées par Alexis.
- 14 h 43 : **2b au point d'arrêt 2.** Alexis a tranché chez lui (D-029). `referentiel.md`, `zones-grises.md`, `releve-texte.md` écrits. Relevé dans le code du site : noir #1c1a1a, blanc cassé #fbf9f5, un rouge #fe0135 déclaré mais jamais utilisé (contraste 3,79:1) ; polices PP Neue Montreal et Salted, toutes deux payantes, le site se repliant sur Arial ; échelle typographique, rayons, espacements, boutons, étiquettes. Pas de charte, pas de règle d'usage du logo, pas de tableau. Valeurs rapportées par 2b, à valider par Alexis. En attente : polices de repli, usage du logo, usage du rouge, lecture du site du groupe (artefact.com).
- 14 h 45 : **3 (Auditeur) au point d'arrêt.** `PRODUCT.md` (faits du brief), `audit/audit.md` (12 problèmes classés, les 4 premiers répondant chacun à un verbatim), `audit/annexes.md`, 9 captures, mesures, script de capture réutilisable par 4 et 5. Dimensions proposées : 1920 × 1080 ; 1194 × 834 ; 834 × 1194 (hypothèses, le brief ne donne que les diagonales). Deux arbitrages à venir signalés par l'Auditeur : données à ajouter pour servir les verbatims 2 et 4 ; seuils de contraste et de cible pour le soleil et les gants. À trancher par Alexis : ordre du classement (cinq hésitations), dimensions, `PRODUCT.md`.
- 14 h 45 : télémétrie d'impeccable coupée par le Pilote (D-030), sur signalement de l'Auditeur.
- 14 h 46 : complément de l'Auditeur. La revue indépendante (sous-agent isolé) confirme les quatre premiers problèmes et leur ordre ; elle classe plus haut l'animation d'entrée et les chiffres contradictoires. L'Auditeur recommande maintenant de monter l'animation du rang 7 au rang 5, comme le Pilote ; le fichier garde l'ordre initial tant qu'Alexis n'a pas tranché. Ajouts au problème 6 : tonnage total affiché inférieur à celui d'un seul train ; aucune date ni heure de mise à jour à l'écran. Un constat retiré faute de fondement.
- 14 h 57 : **2b, décisions d'Alexis prises dans sa session** (D-031) : une seule police, PP Neue Montreal, à partir des fichiers d'essai officiels de Pangram Pangram ; Salted écartée ; logo réutilisé ; rouge non utilisé ; périmètre limité à l'agence. Un premier lot de fichiers venant d'un site tiers (cufonfonts.com) a été écarté. **Contrainte relevée par 2b** : la licence d'essai interdit l'usage sur un site public (2.1) et le dépôt des fichiers sur internet (2.6 ii) ; elle permet l'intégration dans un PDF (2.4). Les fichiers ne doivent donc jamais entrer dans le dépôt, qui est public et déployé depuis sa racine. 2b propose d'appeler la police seulement si elle est installée sur le poste (`local()`), avec Arial et ses corrections de métrique en repli ; il attend la validation d'Alexis avant d'écrire `tokens.css`.
- 14 h 57 : garde-fou posé par le Pilote (D-033) : `.gitignore` et `.vercelignore` refusent tout fichier au nom de la police et le fichier de licence. Vérifié : aucun fichier de police dans le dossier du projet à cette heure.
- 14 h 57 : **2a au point d'arrêt 2** (référentiel et zones grises). Décisions d'Alexis prises dans sa session (D-032) : base WCS, déclinaison « SNCF Groupe » ; Rail Logistics Europe documentée, pas appliquée. Sur les sources retenues et le relevé dans le code des sites, Alexis n'a pas répondu explicitement : 2a a suivi ses propres recommandations et le lui signale (reste ouvert). Fichiers : `referentiel.md` (valeurs lues sur les fichiers JSON bruts, contrastes mesurés), `reflexes-vs-verifie.md`, `zones-grises.md` (10 rubriques), `RAPPORT.md` (intermédiaire). Fait relevé : deux couleurs de statut de la marque échouent au contraste sur fond blanc (vert succès 2,69:1, ambre en bordure 2,16:1). Attend Alexis : validation du référentiel, police, logo, icônes.
- 14 h 58 : commit 389c67f poussé (référentiel SNCF, décisions DA Artefact 3000, garde-fou police).
- 15 h 07 : **Auditeur, décisions d'Alexis prises dans sa session** (D-034). La tablette passe au rang 1 (l'Auditeur proposait le rang 3) : « si c'est utilisé toute la journée, 30 a 40 fois, c'est le plus critique ». Nouvel ordre de tête : 1 tablette, 2 « Tout roule ! » et premier écran, 3 délai client, 4 « pire qu'hier ». L'Auditeur a noté que le brief donne 30 à 40 ouvertures pour la page, sans répartition entre salle et quai. Le problème 7 est reformulé : les chiffres ne sont pas faux, une animation est en cours et fait perdre du temps. Le Pilote avait repris la formulation « chiffres faux » dans ses messages à Alexis et dans ce journal : elle était trop forte. Le problème 12 nomme les quatre services extérieurs. Encore ouverts chez Alexis : rangs 5 à 7, 10 et 11, dimensions de capture, `PRODUCT.md`.
- 15 h 07 : question d'Alexis à l'Auditeur : qui porte l'organisation de la page et les recommandations UX/UI ? Réponse confirmée par le Pilote, conforme aux fiches : l'Auditeur classe les problèmes et donne une piste d'une ligne ; l'agent 4 propose la structure et le bilan (supprimé, ajouté, conservé, pourquoi) ; l'agent 6 assemble les deux dans le livrable « Audit & recos ».
- 15 h 08 : commit 25ebbee poussé. Il embarque aussi `brand/artefact3000/tokens.css` et `logo.svg`, écrits entre-temps par 2b.
- 15 h 08 : **2b rapporte une décision d'Alexis sur la police** : la servir sur le site de rendus (« non non, tu vas la mettre sur le site, c'est pas grave il ne sera pas divulgué en ligne dans tous les cas »). 2b a copié cinq fichiers dans `brand/artefact3000/polices/` et demande au Pilote de lever le filtre (D-033). **Le Pilote ne l'a pas levé** et pose la question à Alexis directement, pour deux raisons : la raison donnée ne correspond pas à l'état du projet (dépôt GitHub public depuis D-024 et D-027, site Vercel à adresse publique) ; une décision relayée par une autre session ne vaut pas accord pour une mise en ligne durable. Vérifié : les cinq fichiers sont sur le poste, ignorés par git, absents du dépôt. `tokens.css` appelle `local()`, puis le fichier, puis Arial corrigé : sans les fichiers, rien n'est cassé. 2b continue son design system.
