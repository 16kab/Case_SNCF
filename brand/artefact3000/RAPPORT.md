# RAPPORT — Agent 2b, Référent marque Artefact 3000

12/12/2026 · départ 14 h 34 · point d'arrêt 3 (design system) vers 15 h 15. Opus 5.5 ; niveau d'effort non visible depuis la session.

## 1. Résultat

- **Identification** : Artefact 3000 est l'ancien pôle création du groupe Artefact (2020). La marque a deux sites : l'agence (artefact3000.com) et le Studio Digital (studio.artefact3000.com). Alexis a retenu l'**agence**.
- **Aucune charte publique**. La DA a été relevée dans le code du site : noir `#1c1a1a`, blanc cassé `#fbf9f5`, PP Neue Montreal, échelle typographique nommée, rayons de 4, 8 et 70 px, composants.
- **Design system**, construit seulement à partir de ce relevé :
  - `tokens.css` : variables commentées, avec leur source ;
  - `design-system.md` : fondations, règles, composants, ajouts à la convention, manques ;
  - `specimen.html` : page de démonstration ;
  - `logo.svg` ;
  - `polices/` : cinq fichiers d'essai, gardés en local.
- **Autres fichiers** : `sources.md`, `releve-texte.md`, `referentiel.md`, `zones-grises.md`.

## 2. Preuves

- Sources datées : `sources.md` (S1 à S14). Code téléchargé avec `curl` le 12/12 vers 15 h 15 ; fichiers cités en tête de `referentiel.md` et de `tokens.css`.
- Polices : éditeur et licence lus dans les métadonnées des fichiers servis par le site, puis vérifiés sur les sites des fonderies. EULA d'essai de Pangram lue en entier dans le zip fourni par Alexis.
- Contrastes : calculés avec la formule de luminance relative de WCAG 2 (script Node, résultats dans `referentiel.md`).
- `specimen.html` : script de contrôle → toutes les variables utilisées existent dans `tokens.css`, aucune variable `--ref-` n'est utilisée, aucune couleur en dur hors des libellés de texte.
- **Non fait** : aucun contrôle visuel dans un navigateur, ni capture du spécimen. Aucun navigateur piloté n'est autorisé dans cette session.
- **Non fait** : relevé du site du Studio Digital (rendu en JavaScript) et du site du groupe Artefact. Les deux sont hors périmètre par décision d'Alexis.

## 3. À trancher

1. **Validation du design system et du spécimen.** L'agent 6 ne démarre qu'après cette validation.
2. **Ajouts à la convention des variables** (`design-system.md`, § 4) : `--couleur-texte-inverse`, `--couleur-bordure-forte`, `--graisse-*`, `--interligne-*`, tailles nommées par usage. Recommandation : les accepter, le site les rend nécessaires. À répercuter dans `CLAUDE.md` par le Pilote.
3. ~~Mise en ligne des fichiers de police~~ : tranché, D-035 (voir section 4).
5. **Mention d'auteur des rendus** : il y a une tension entre la fiche 2b (« ils ne se présentent pas comme une publication du studio ») et les mots d'Alexis en D-035 (« je dois me faire passer pour un salarié de artefact qui bosse avec la sncf »). Le pied de page du spécimen dit aujourd'hui « Case réalisé par Alexis pour Artefact 3000. Document non officiel, ne constitue pas une publication du studio. » Options :
   - (a) garder cette mention ;
   - (b) écrire depuis le rôle fictif (« Alexis, Product Designer — Artefact ») en gardant la mention « exercice fictif » ;
   - (c) aucune mention.
   
   Recommandation : (b). C'est le rôle que le brief fait jouer (« Artefact l'accompagne sur la refonte »), et « exercice fictif » reprend l'avertissement du brief lui-même.
4. **Manques** pour l'audit (`design-system.md`, § 5) : tableau, niveaux de gravité, listes, impression, colonne de lecture, mention d'auteur. Ils sont à trancher avec l'agent 6.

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
- **Écarts au site** : graisse 450 remplacée par 400 et 500 par 600 (absentes des fichiers d'essai) ; survol en Salted remplacé par l'inversion des couleurs.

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
