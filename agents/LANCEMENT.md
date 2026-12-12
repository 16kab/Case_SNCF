# Sessions et démarrage

> **Mise à jour du 12/12 à 16 h 45** (passe de cohérence, D-065). Cette fiche est celle du lancement ; son texte n'a pas été réécrit. Ce qui a changé depuis : l'agent 4 est parti dès l'audit validé, sans attendre le design system SNCF (D-037, D-050) ; le Contrôleur a été lancé à 16 h 21 sans attendre le retour d'Alexis sur la page, puis mis en attente (D-063).

Une session par agent, nommée comme lui. Les rôles ont été attribués par message du Pilote le 12/12 et confirmés par chaque session. Les départs sont donnés par le Pilote, par message, quand les entrées de l'agent sont validées par Alexis.

| Agent | Nom de la session | Modèle · effort (réglé par Alexis) | Fiche | Démarre quand |
|---|---|---|---|---|
| 1. Pilote | Pilote | Fable 5.2 · high | `agents/1-pilote.md` | — |
| 2a. Référent marque SNCF | Référent marque SNCF | Opus 5.5 · high | `agents/2a-marque-sncf.md` | Alexis dit « je commence » |
| 2b. Référent marque Artefact 3000 | Référent marque Artefact | Opus 5.5 · medium | `agents/2b-marque-artefact3000.md` | Alexis dit « je commence » |
| 3. Auditeur | Auditeur | Fable 5.2 · high | `agents/3-auditeur.md` | Alexis dit « je commence » |
| 4. Concepteur-intégrateur | Concepteur-intégrateur | Fable 5.2 · xhigh (conception), puis high (construction) | `agents/4-concepteur-integrateur.md` | Audit et design system SNCF validés |
| 5. Contrôleur | Contrôleur | Opus 5.5 · high | `agents/5-controleur.md` | Page construite et présentée à Alexis |
| 6. Intégrateur des rendus | Intégrateur des rendus | Opus 5.5 · high | `agents/6-integrateur-rendus.md` | Design system Artefact 3000, audit et conception validés |

Le niveau d'effort ne se voit pas de l'intérieur d'une session : c'est Alexis qui le règle et le vérifie.

## Si une session doit être rouverte

Régler le modèle et l'effort, nommer la session comme l'agent, puis coller, en remplaçant le numéro et le fichier :

`Tu es l'agent 3. Lis CLAUDE.md, memoire/ETAT.md puis agents/3-auditeur.md. Préviens le Pilote que tu es prêt et attends son signal.`
