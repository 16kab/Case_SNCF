# Contrôle — passage 3 : passe finale sur les rendus et le site en ligne

Agent 5, Contrôleur, sur Opus 5.5. Samedi 12 décembre 2026. Captures du site en ligne de 17 h 48 à 17 h 49, impression à 17 h 49, rapport écrit à 17 h 50 ; début non relevé. Ce sont les heures des fichiers. Une première version disait « de 17 h 55 à 18 h 15 environ », sans lecture de l'horloge. Lecture seule.

Demande d'Alexis, transmise par le Pilote : « fait apres une passe finale sur tout l'audit, le process, tous les docs et voit si y'a eu des couacs ou non ». Mon périmètre : les pages des rendus et le site en ligne. L'Auditeur relit les `.md`.

**Méthode** :
- `rendus/process.html` a été recoupé par une fourche de ma session (même modèle, lecture seule), avec des comptages `grep` sur `memoire/` et un contrôle de ses 61 liens. J'ai relu son résultat avant de le reprendre ici.
- Le reste, je l'ai fait moi-même.
- Outils : [`outils/site-en-ligne.mjs`](outils/site-en-ligne.mjs) et [`outils/imprimer-audit.mjs`](outils/imprimer-audit.mjs). Pièces dans [`captures-4/`](captures-4/).

Non signalés, car connus du Pilote : la frise qui finit sur « 17 h 42 · Fin de l'exercice », les deux cartes et la phrase retirées à la demande d'Alexis.

Le Pilote pensait que le bilan disait encore « six entrées » de menu. Il dit déjà « sept », et la page en ligne affiche bien « Analyse » : **conforme**.

---

## Écarts graves

### G1. L'audit dit que les dix trains d'origine sont « gardés tels quels » : c'est faux, et la modification n'est pas signalée

- **Où** : `rendus/audit.html:345`, tableau « Conservé ». La ligne dit « Les dix trains d'origine — Gardés tels quels, écarts exacts ». Le tableau « Données modifiées, à signaler » (`audit.html:350-363`) ne dit rien de ces trains.
- **Ce qui est vrai** :
  - Deux des dix trains du prototype changent de statut dans la page refondue. `refonte/data.js:14-15` l'écrit : « LO-40339 et LO-40318, « En route » et « Retard » dans le prototype, sont arrêtés une partie de la matinée dans ce scénario. »
  - Prototype : LO-40339 « En route », écart 0 ; LO-40318 « Retard », 34 min (`case/prototype/data.js:26, 31`).
  - Page refondue : LO-40339 arrêté de 9 h 12 à 12 h 30, LO-40318 arrêté de 7 h 10 à 8 h 50 (`refonte/data.js:99-100`).
  - LO-40339 est l'un des deux trains arrêtés du premier écran à 11 h 48.
  - Les dix trains ont aussi reçu une heure d'arrivée et un client (`data.js:7-8`). Ces deux ajouts sont bien signalés, mais en général, sans dire qu'ils touchent les trains d'origine.
- **Pourquoi c'est grave** : le brief autorise à modifier les données « à condition de le signaler ». La page d'audit est le document que lit le jury ; elle dit le contraire de ce qui a été fait, sur le train qu'on voit au premier écran.
- **Piste** : dans « Conservé », écrire « Les dix trains d'origine, avec leurs heures et leurs écarts » (sans « tels quels »). Dans « Données modifiées », ajouter : « LO-40339 et LO-40318 sont arrêtés une partie de la matinée — Modifié, pour montrer deux trains arrêtés ».

### G2. Process : « 82 décisions consignées », le registre en compte 84

- **Où** : `rendus/process.html:52`.
- **Ce qui est vrai** : `memoire/decisions.md` va de D-001 à D-084. D-083 (entrée « Analyse ») et D-084 (chrono rouvert) ont été ajoutées après le recomptage de 17 h 35 (commentaire `process.html:35`). Le second chiffre du compteur est juste : 9 décisions du Pilote par délégation.

### G3. Process : « 38 consignes d'Alexis », il y en a 39

- **Où** : `rendus/process.html:57`, et la même erreur en toutes lettres à la ligne 245 (« Les trente-huit »).
- **Ce qui est vrai** : `memoire/prompts.md` compte 39 prompts. Le 39ᵉ (ligne 386, « 17 h 44 — une entrée de menu pour le chef de salle, et une passe finale ») est postérieur au recomptage.

G2 et G3 ont la même cause : des compteurs figés à 17 h 35. Ils seront à recompter une dernière fois, au moment où la frise sera corrigée, puisque le registre et les prompts continueront d'avancer jusque-là.

---

## Écarts mineurs

- **m1. Audit, « Ajouté », ligne 325.** Elle annonce « pour chaque compteur, … une coche si c'est mieux, un point d'exclamation si c'est pire ». Or le compteur « Trains en circulation » n'a jamais de glyphe (« 2 de plus qu'hier », information neutre), et « comme hier » n'en a pas non plus. Piste : « pour chaque compteur, l'écart avec hier ; une coche ou un point d'exclamation quand l'écart est bon ou mauvais ».
- **m2. Process, frise, ligne 166** : « 17 h 09 · Les incidents : l'accueil reste une page de lecture · D-077 ». 17 h 09 est l'heure de la question d'Alexis ; la décision est consignée à 17 h 11 (`journal.md`).
- **m3. Process, frise, ligne 169** : « 17 h 30 · Portrait rouvert, mise en ligne accordée · D-080, D-081 ». D-080 date de 17 h 29 et D-081 de 17 h 32. Le regroupement se défend, mais l'heure n'est celle d'aucune des deux.
- **m4. Process, « 11 changements de direction ».** Le chiffre compte les entrées de `ce-qui-na-pas-marche.md`, pas les décisions qui en renversent ou en modifient d'autres. Le registre en a davantage (D-044, D-048, D-053, D-058, D-064, D-066, D-068, D-069, D-070, D-074…). Le libellé est cohérent avec ce qu'il compte, mais un membre du jury qui lit le registre peut poser la question. Alexis doit savoir répondre : « 11 changements racontés, sur davantage de décisions renversées ».
- **m5. Site en ligne : pas d'icône d'onglet.** `/favicon.ico` répond 404. Sans effet sur le contenu.
- **m6. Site en ligne : le dossier `.claude/` est servi en partie.** `/.claude/skills-provenance.md` répond 200. C'est voulu, puisque la page Process y renvoie. Je le signale seulement parce que `.claude/` est un dossier caché : à confirmer que c'est bien ce qu'Alexis veut publier. `.vercelignore` n'exclut que `.claude/skills/`.

---

## Vérifié conforme

**Audit (`rendus/audit.html`), recoupé avec `audit/audit.md` et avec la page réelle :**
- **Les quatre chiffres de tête** :

  | Chiffre de la page | Source dans `audit/audit.md` |
  |---|---|
  | « 1 394 px » | ligne 62 |
  | « 0 sur 11 » colonnes | ligne 67 (onze colonnes, aucune pour le client) |
  | « 1,7 s » | ligne 115 |
  | « 42 » éléments | ligne 50 (42 éléments sans action) |

  Le « 4 sur 46 » de P9 (ligne 132) se raccorde au 42 de la ligne 50 (42 + 4 = 46).
- **Les douze constats**, recoupés aux points chiffrés :
  - P3 : neuvième ligne sur dix, 1 819 px ;
  - P6 : 94,2 % contre six trains en difficulté ;
  - P7 : 1,7 s ;
  - P8 : menu de 14 entrées ;
  - P10 : « 1,284.5 t ».

  « Ce que le prototype fait correctement : 7,56:1 » correspond à la ligne 167. Les gravités (3 bloquants, 6 majeurs, 2 mineurs, 1 constat) et l'ordre (rangs 9 et 10 permutés, D-057) sont conformes au registre.
- **Le bilan, ligne par ligne, contre la page réelle** :
  - menu de sept entrées : en ligne ;
  - « Délai dépassé depuis … » en rouge : vu à 12 h 32 en ligne ;
  - contact des trains en retard ou annulés ;
  - incidents triés, gravité en toutes lettres ;
  - « Aucun train arrêté » (`app.js:333`) ;
  - locomotive, wagons, tonnage et conducteur dans le détail (`app.js:348-351`) ;
  - confirmation « Client prévenu » ou « Pas joint, réessayer » (`app.js:236-237`) ;
  - suppressions : 14 entrées de menu, dont 8 supprimées et 6 gardées, plus « Analyse », qui est nouvelle.

  Seule exception : G1.
- **Avant / après** :
  - L'image « Après » (`design/captures/refonte-1148-tablette-…png`) est à jour : menu à sept entrées, boutons téléphone. Son texte alternatif décrit ce qu'elle montre.
  - Les liens « écran 24″ », « tablette portrait » et « la page elle-même » ouvrent un nouvel onglet et l'annoncent.

**Process (`rendus/process.html`)**, d'après la fourche :
- 9 décisions du Pilote par délégation ;
- 11 entrées de `ce-qui-na-pas-marche.md` reprises avec leurs titres, heures et numéros ;
- citations des prompts 15, 17 et 26 identiques ;
- heures de la frise conformes à `journal.md`, sauf m2 et m3 ;
- modèles et efforts des sept sessions identiques aux fiches `agents/*.md` et à `ETAT.md` ;
- **les 61 liens existent sur le disque**, dont les 47 fichiers ouverts par `lire.html?f=`.

**Sommaire et page de lecture** : la pilule « Page refondue » s'ouvre dans un nouvel onglet (`target="_blank"`, annoncé aux lecteurs d'écran) ; « Audit » et « Process » s'ouvrent dans le même onglet, sur les quatre pages (`index`, `audit`, `process`, `lire`), en local comme en ligne.

**Site en ligne, https://casesncf.vercel.app** — ce que j'ai ouvert (Chromium 1248, 1440 × 900) :

| Page | Résultat |
|---|---|
| `/` | redirige vers `/rendus/` ; sommaire affiché |
| `/rendus/audit.html` | s'affiche ; 8 polices chargées, aucune en échec ; aucune image cassée |
| `/rendus/process.html` | s'affiche ; 5 polices, aucune en échec |
| `/rendus/lire.html?f=memoire/decisions.md` | ouvre le registre (titre « Registre des décisions ») |
| `/rendus/lire.html?f=audit/audit.md` | ouvre l'audit complet |
| `/refonte/?heure=11:48` | page refondue, 4 polices (Avenir et icônes), aucune erreur réseau |
| `/refonte/?heure=12:32` | « Délai dépassé depuis 12 min » en rouge sous le bouton bleu ; menu à sept entrées ; pied avec « Audit » et « Process » vers `../rendus/…` |

- **Fichiers en ligne identiques aux fichiers locaux**, par empreinte SHA-256 : `rendus/audit.html`, `process.html`, `index.html`, `refonte/index.html`, `app.js`, `styles.css`.
- **Impression de l'audit** : 2 pages A4 au moteur d'impression de Chromium (`Page.printToPDF`, A4, taille de page de la feuille de style), sur la version en ligne. PDF : `captures-4/audit-impression-en-ligne.pdf`.

---

## Non fait

- **Le contenu des 2 pages imprimées n'a pas été regardé.** Le compte est fait, mais aucun outil de rendu PDF n'est installé : je ne sais pas si une ligne est coupée ou un tableau scindé. L'impression n'a été mesurée qu'avec Chromium, pas avec Firefox ou Safari.
- **Seuls deux des 47 fichiers** ouverts par `lire.html` ont été chargés en ligne, `decisions.md` et `audit.md`. Les 47 existent sur le disque (fourche), et `/.claude/skills-provenance.md` répond 200 en ligne.
- **Rendu mobile des rendus** (390 px) : pas regardé.
- **Image « Avant »** : regardée seulement à travers son texte alternatif, pas à l'écran.
- **Les constats P1, P2, P4, P5, P11 et P12** : recoupés avec `audit.md` sur le texte, pas sur leurs preuves.
- **Process** : la version mobile et le rendu visuel n'ont pas été regardés.

## Ce qui n'a pas marché

- **Le compte « 11 changements de direction » (m4) est déjà dépassé** : il est passé à 12, avec une entrée ajoutée par le Pilote à 17 h 50 dans `ce-qui-na-pas-marche.md`. À recompter avec G2 et G3.
- **Heures écrites sans lire l'horloge** en tête de ce rapport, de `rapport-1.md`, de `rapport-2.md` et de `cinq-secondes-1.md`. Relevé par l'Auditeur, corrigé d'après les heures des fichiers et le journal.
- **Le compteur de pages du PDF** repose sur une expression régulière dans le fichier, faute d'outil PDF. Le résultat (2) est cohérent avec la mesure de l'agent 6, mais c'est un comptage de marqueurs, pas une lecture des pages.
