# RAPPORT — Agent 2b, Référent marque Artefact 3000

12/12/2026 · départ 14 h 34 · point d'arrêt 3 (design system) vers 15 h 10. Opus 5.5 ; niveau d'effort non visible depuis la session.

## 1. Résultat

- **Identification** : Artefact 3000 est l'ancien pôle création du groupe Artefact (2020). La marque a deux sites : l'agence (artefact3000.com) et le Studio Digital (studio.artefact3000.com). Alexis a retenu l'**agence**.
- **Aucune charte publique**. La DA a été relevée dans le code du site : noir `#1c1a1a`, blanc cassé `#fbf9f5`, PP Neue Montreal, échelle typographique nommée, rayons de 4, 8 et 70 px, composants.
- **Design system**, construit seulement à partir de ce relevé :
  - `tokens.css` : variables commentées, avec leur source ;
  - `design-system.md` : fondations, règles, composants, ajouts à la convention, manques ;
  - `specimen.html` : page de démonstration ;
  - `logo.svg` ;
  - `polices/` : six fichiers, les cinq PP Neue Montreal d'essai et `salted.ttf`, servis par le site et hors du dépôt git (D-035, D-043).
- **Autres fichiers** : `sources.md`, `releve-texte.md`, `referentiel.md`, `zones-grises.md`.

## 2. Preuves

- Sources datées : `sources.md` (S1 à S15). Code téléchargé avec `curl` le 12/12 entre 14 h 39 et 14 h 41, seconde lecture (S15) vers 15 h 23 (heures tirées de l'historique de la session) ; fichiers cités en tête de `referentiel.md` et de `tokens.css`.
- Polices : éditeur et licence lus dans les métadonnées des fichiers servis par le site, puis vérifiés sur les sites des fonderies. EULA d'essai de Pangram lue en entier dans le zip fourni par Alexis.
- Contrastes : calculés avec la formule de luminance relative de WCAG 2 (script Node, résultats dans `referentiel.md`).
- `specimen.html` : script de contrôle → toutes les variables utilisées existent dans `tokens.css`, aucune variable `--ref-` n'est utilisée, aucune couleur en dur hors des libellés de texte.
- **Contrôle visuel fait par le Pilote** (12/12, après le second tour), parce que ma session n'a pas d'outil de navigateur : capture en Chromium sans affichage, 1 440 px de large, `memoire/verifications/specimen-artefact3000-1440px.png`.
  - Le Pilote constate que PP Neue Montreal et Salted se chargent, que le logo s'affiche en en-tête et en pied de page, que rien ne déborde, et que le pied de page porte la signature et la mention.
  - J'ai relu la capture : même constat. Toutes les graisses (300, 400, 400 italique, 600, 800) et les accents en Salted s'affichent.
- **Non vérifié, ni par le Pilote ni par moi** : les survols (passage en Salted, libellé doublé) et toutes les animations. Ils ne sont lus que dans le code.
- **Non fait** : relevé du site du Studio Digital (rendu en JavaScript) et du site du groupe Artefact. Les deux sont hors périmètre par décision d'Alexis.

### Second tour (demande d'Alexis via le Pilote, vers 15 h 30)

- `construction-du-site.md` : pages et gabarits, en-tête, sections, grille, largeurs, pied de page, animations (durées et courbes, avec leur fichier et leur position), usages exacts de Salted.
- Reporté dans `tokens.css` : Salted (`--police-accent`), `--largeur-*`, `--hauteur-entete`, `--duree-*`, `--courbe-*`.
- Reporté dans `design-system.md` (§ 3 bis, composants, manques).
- Reporté dans `specimen.html` : survols en Salted, libellé doublé, bandeau de signature, nouvelle mention d'auteur.
- **Contrôle visuel** : capture statique faite par le Pilote (voir « Preuves »). Les animations et les survols sont lus dans le code, pas vus en fonctionnement.

## 3. À trancher

**Tous les points ci-dessous ont été tranchés le 12/12 (A1 à A5, voir section 4). Il ne reste aucun point ouvert.**

1. **Validation du design system et du spécimen**, après le second tour. L'agent 6 ne démarre qu'après cette validation.
2. **Nouveaux ajouts à la convention** : `--police-accent`, `--largeur-*`, `--hauteur-entete`, `--duree-*`, `--courbe-*`. Recommandation : les accepter, sans eux l'agent 6 ne peut pas reproduire le mouvement ni les largeurs.
3. **Animations dans le site de rendus** : rideau d'introduction, transitions entre pages en 1 s, défilement amorti. Options :
   - (a) tout reprendre ;
   - (b) ne garder que les survols (Salted, libellé doublé) ;
   - (c) aucune animation.
   
   Recommandation : (b). Les survols sont la signature visible de l'agence. Le rideau et les transitions alourdissent un document de deux pages A4 qui sera aussi imprimé.
4. **Préférence « réduire les animations »** : le site ne la respecte que sur la liste des campagnes. Recommandation : la respecter partout dans les rendus. Ce n'est pas une valeur de marque, mais une règle d'accessibilité.
5. **Manques** pour l'audit (`design-system.md`, § 5) : tableau, niveaux de gravité, listes, impression, colonne de lecture. Ils sont à trancher avec l'agent 6.

Points déjà tranchés : convention (cinq premiers ajouts), mise en ligne des polices (D-035), mention d'auteur (option b, « UX/AI Designer ») : voir section 4.

## 4. Décisions d'Alexis

| Date | Décision | Raison ou mots d'Alexis |
|---|---|---|
| 12/12 | DA de l'agence, pas du Studio Digital | « DA de l'agence » |
| 12/12 | `curl` autorisé vers artefact3000.com ; chercher une DA cachée | « continue de creuser pour voir si y'a pas plus caché » |
| 12/12 | Une seule police, PP Neue Montreal ; Salted écartée | « c'est un document d'audit qu'on va rendre donc on n'utilise qu'une typo classique » |
| 12/12 | Logo réutilisé | « on peut le réutiliser vu que c'est un exercice pour cette entreprise » |
| 12/12 | Fichiers d'essai officiels de Pangram au lieu du zip venant de cufonfonts | fourni par Alexis après signalement de la provenance |
| 12/12 | Rouge `#fe0135` non utilisé ; l'agence seule, sans le groupe Artefact | « on n'utilise pas le rouge », « on se tient à l'agence » |
| 12/12 | Police servie sur le site, malgré l'EULA d'essai | « tu vas la mettre sur le site, c'est pas grave il ne sera pas divulgué en ligne dans tous les cas ». Mise en ligne suspendue par le Pilote en attendant la confirmation d'Alexis (dépôt public). |
| 12/12 (D-035, via le Pilote) | Option b : fichiers de police servis par Vercel, hors du dépôt git public (`.gitignore` les écarte, `.vercelignore` non) ; déploiement par la CLI | « on fait le b, on est dans un cadre d'exercice pour une embauche, et je dois me faire passer pour un salarié de artefact qui bosse avec la sncf ». **Écart de licence** : l'EULA d'essai (2.1, 2.6 ii) interdit l'usage sur un site public et le dépôt des fichiers en ligne ; décision prise en connaissance de cet écart. |
| 12/12 (via le Pilote) | Design system pas encore validé : réintroduire Salted, analyser la construction du site | « je t'ai finalement mis salted parce que j'ai vu que dans les boutons c'est la police en hover. […] Je veux aussi que t'analyses la construction du site, des pages, des animations, pour fournir un document à l'identique de leur DA ». Salted fournie par Alexis, origine non vérifiée ; écart de licence consigné. |
| 12/12 (via le Pilote) | Cinq ajouts à la convention acceptés, pour les deux marques | « ok » |
| 12/12 (via le Pilote) | Posture des rendus : option b | « go pour b mais le poste c'est UX/AI Designer » |
| 12/12 (via le Pilote, D-046) | A1 : design system validé | « A1 : valider » |
| 12/12 (via le Pilote) | A2 : `--police-accent`, `--largeur-<nom>`, `--hauteur-entete`, `--duree-<nom>`, `--courbe-<nom>` acceptés, reportés dans `CLAUDE.md` par le Pilote | « A2 : valider » |
| 12/12 (via le Pilote) | A3 : survols seulement (Salted, libellé doublé) ; ni rideau, ni transitions entre pages, ni défilement amorti. Durées et courbes inutiles retirées de `tokens.css` | « A3 : b » |
| 12/12 (via le Pilote) | A4 : préférence « réduire les animations » respectée partout (durées à 0 dans `tokens.css`) | « A4 : oui » |
| 12/12 (via le Pilote) | A5 : les manques sont proposés par l'agent 6 à partir de l'audit, puis soumis à Alexis | « A5 : ok pour la reco » |
| 12/12, 15 h 12 (via le Pilote) | Les décisions à trancher passent désormais par la session du Pilote | « demande a chaque agent de faire valider les décisions à trancher ici plutot que sur chaque conversation » |

## 5. Ce qui n'a pas marché

- **Rôle mal attribué au départ** : une ligne de lancement collée par erreur m'a désigné comme agent 2a. J'ai lu la fiche 2a et répondu en tant que 2a avant que le Pilote ne corrige. Aucun fichier n'avait été écrit.
- **`curl` refusé** une première fois par le contrôle automatique des permissions. Je n'ai pas cherché à le contourner ; Alexis l'a autorisé pour artefact3000.com.
- **L'outil de lecture web** renvoie du texte sans code : impossible d'en tirer couleurs et polices. artefact.com, la page produit de Pangram et MyFonts ont répondu « 429 Trop de requêtes ».
- **Python absent** de la machine : métadonnées des polices lues avec Node.
- **Premier zip de police** venant d'un site tiers (cufonfonts) : signalé, puis remplacé par les fichiers officiels.
- **Recommandation non suivie, puis réouverte** : j'avais recommandé de ne pas servir la police en ligne ; Alexis a décidé de la servir. Le Pilote a ensuite suspendu la mise en ligne, faute de compatibilité avec un dépôt public.
- **Spécimen** : le logo chargé par `<img>` n'hérite pas de `currentColor`. Je l'ai corrigé avec `filter: invert(1)` en pied de page.
- **Écart à la règle « pas de valeur en dur »** : les dimensions de composants (bouton de 260 × 52 px, étiquette de 30 px de haut, épaisseur de bordure de 1 px) et la mise en page du spécimen sont en px. Ce ne sont ni des couleurs, ni des polices, ni des rayons, ni des espacements.
- **Écarts au site** : graisse 450 remplacée par 400 et 500 par 600 (absentes des fichiers d'essai). Au premier tour, sans Salted (D-031), le survol en Salted avait été remplacé par l'inversion des couleurs ; depuis D-043, le survol passe bien en Salted (`specimen.html`).
- **Phrases d'état laissées périmées** (relevé de l'Auditeur, `audit/coherence-dossier.md`, D-065) : après chaque décision, j'avais ajouté la nouvelle règle sans réécrire l'ancienne. « Une seule police, Salted écartée » restait donc en tête de `tokens.css` et de `zones-grises.md`. De même, des ajouts déjà acceptés restaient « à valider », des points tranchés « à trancher », et l'heure du téléchargement était fausse (« vers 15 h 15 », en réalité entre 14 h 39 et 14 h 41). Le tableau du mouvement annonçait aussi comme repris le libellé doublé et le contour des étiquettes, qui ne sont pas montés dans les rendus. Corrigé le 12/12, à la demande du Pilote ; aucune valeur de `tokens.css` n'a changé.

## 6. Prompts clés

- Pilote, sur demande d'Alexis : « tu es l'agent 2b, Référent marque Artefact 3000 (et non l'agent 2a) ».
- Alexis : « DA de l'agence, j'autorise curl vers artefact3000.com, continue de creuser pour voir si y'a pas plus caché la DA de artefact3000, ou de artefact tout court »
- Alexis : « Concernant salted, on l'utilise pas, c'est un document d'audit quon va rendre donc on n'utilise qu'une typo classique (la nueue montreal). Concernant le logo on peut le réutiliser vu que c'est un exercice pour cette entreprise »
- Alexis : « on n'utilise pas le rouge / on se tiens a l'agence »
- Alexis : « non non, tu vas la mettre sur le site, c'est pas grave il ne sera pas divulgué en ligne dans tous les cas »

### Échanges entre sessions qui ont changé le travail

- **Pilote → 2b** : correction du rôle (2a → 2b). J'ai abandonné la fiche 2a.
- **Pilote → 2b** : convention des variables et interdiction de la base64. Elles ont fixé le format de `tokens.css`.
- **Pilote → 2b** : filtre `.gitignore` maintenu, mise en ligne de la police en attente (dépôt public). `tokens.css` garde `local()`, puis les fichiers, puis le repli.
