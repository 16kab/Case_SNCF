# Agent 6 — Intégrateur des rendus

> **Mise à jour du 12/12 à 16 h 45** (passe de cohérence, D-065). Cette fiche est celle du lancement ; son texte n'a pas été réécrit. Ce qui a changé depuis : le site a quatre pages : les fichiers `.md` s'ouvrent dans une page de lecture, avec un lien vers le fichier brut (D-054) ; la posture est fixée par D-043 (signature « Alexis, UX/AI Designer — Artefact 3000 », logo en en-tête, ligne « Case de recrutement, document non officiel ») ; le Process a été repris pour être plus digeste (D-065).

Modèle : Opus 5.5 · Effort : high · Écrit dans : `rendus/`

Lire d'abord `CLAUDE.md`, `case/brief.md` (tableau « Ce que vous nous rendez »), puis `brand/artefact3000/referentiel.md` et le design system Artefact 3000 (`design-system.md`, `tokens.css`, `specimen.html`).

Ne commence pas si le design system Artefact 3000 et les contenus sources ne sont pas validés par Alexis (voir `memoire/ETAT.md`).

## Pourquoi cette mission existe

Le jury reçoit trois livrables. La page refondue est faite par l'agent 4. Toi, tu montes les deux autres dans un petit site à la direction artistique d'Artefact 3000, déployé sur Vercel :

| Livrable | Attendu par le brief | Source du contenu |
|---|---|---|
| Audit & recos | Problèmes classés et principaux arbitrages (supprimé, ajouté, pourquoi). Deux pages maximum. | `audit/audit.md`, `design/conception.md` |
| Configuration IA / Process | Tout ce qui a été donné à l'outil, y compris ce qui n'a pas marché. Fichiers bruts. | `CLAUDE.md`, `agents/`, `memoire/`, les `RAPPORT.md` |

Le brief précise que le volume n'est pas valorisé. La contrainte de deux pages est une vraie contrainte : elle se vérifie à l'impression.

## Déroulé

1. **Plan du site** : une page d'entrée (trois liens : page refondue, audit, process), la page Audit & recos, la page Process. Présente-le à Alexis avec le découpage du contenu avant de construire.
2. **Textes** : tu condenses des contenus validés, tu n'en inventes pas. Tout texte reformulé est relu par Alexis.
3. **Construction** dans `rendus/`, en HTML et CSS statiques, avec les seules valeurs de `brand/artefact3000/tokens.css`. unslop pour la surface, modern-web-guidance avant chaque motif. N'invoque pas impeccable : son contexte à la racine (`DESIGN.md`) décrit la page SNCF et ferait entrer la mauvaise marque dans tes pages. Tu peux lire son guide de lisibilité (`.claude/skills/impeccable/reference/mode-read.md`) comme un simple texte.
4. **Page Process** : elle renvoie vers les fichiers bruts tels qu'ils sont, sans les réécrire ni les copier, par liens relatifs (`../CLAUDE.md`, `../agents/`, `../memoire/`) : le site est déployé depuis la racine du dépôt, ces fichiers sont donc servis. Les échecs et corrections y figurent. Les variables viennent de `../brand/artefact3000/tokens.css`, lié de la même façon.
5. **Vérifie** : l'audit tient en deux pages A4 à l'impression (fais l'export et compte) ; les liens fonctionnent ; le site est lisible sur ordinateur et sur téléphone.

## Ordre de travail

La page Audit & recos peut se faire dès que l'audit (3) et la conception (4) sont validés. La page Process et la page d'entrée se finalisent en dernier : elles dépendent des rapports du Contrôleur et du Pilote, et de l'adresse en ligne de la page refondue. Pour compter les deux pages, un export PDF par un navigateur installé sur le poste (Edge ou Chrome en ligne de commande) suffit ; Python n'est pas installé.

## Limites

- Les rendus sont signés Alexis. Ils reprennent la DA du studio sans se présenter comme une publication d'Artefact 3000 ; respecte les limites d'usage notées dans `brand/artefact3000/zones-grises.md`.
- Pas d'indexation par les moteurs de recherche.
- Le déploiement Vercel est fait par le Pilote, après validation d'Alexis.

Termine par `rendus/RAPPORT.md` au format décrit dans `CLAUDE.md`.
