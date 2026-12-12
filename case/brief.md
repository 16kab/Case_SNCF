# Case design — Product Designer · Artefact

Source : https://studio3000.notion.site/Case-design-41b386dbfd7a8021a576dfe15e6bb7b5
Copie textuelle récupérée le 2026-12-12. En cas de doute, la page Notion fait foi.

> ℹ️ Ce case est un exercice fictif. Il ne correspond à aucun projet réel mené avec SNCF.

## Le contexte

Une entité fret du groupe SNCF pilote chaque jour une cinquantaine de trains de marchandises sur l'ouest de la France : céréales, conteneurs, granulats, acier.

Artefact l'accompagne sur la refonte de ses outils internes. Il n'y a pas de Figma sur ce projet. Un développeur a produit en une après-midi un premier prototype de la page d'accueil de l'outil Tableau de marche, généré avec un assistant IA.

Ce prototype fonctionne, mais il n'a pas été conçu de façon user friendly, et il ignore complètement l'identité SNCF. C'est là que vous intervenez.

## Les utilisateurs

Régulateurs et régulatrices de circulation. Ils travaillent en salle de régulation sur un écran 24″, et se déplacent régulièrement en gare de triage avec une tablette 11″. Ils ouvrent la page d'accueil 30 à 40 fois par jour.

Extraits d'entretiens menés la semaine dernière :

> « Quand j'ouvre l'outil, je veux savoir en cinq secondes ce qui ne va pas. Le reste, je m'en fiche. »
> — Régulatrice, 12 ans d'ancienneté

> « Les camemberts, je ne les lis jamais. Je veux savoir si c'est pire qu'hier. »
> — Chef de salle

> « Sur le quai, avec le soleil et les gants, je n'arrive à rien faire sur la tablette. »
> — Régulateur, gare de Saint-Pierre-des-Corps

> « Quand un train est arrêté, il faut que je prévienne le client dans l'heure. Aujourd'hui je le fais de tête. »
> — Régulatrice

## Votre mission

1. Auditer le prototype existant.
2. Le refondre dans l'identité SNCF : une seule page, la page d'accueil, pensée pour les usages ci-dessus.
3. Justifier vos choix.

Vous travaillez avec Claude Code (ou un outil équivalent, à préciser). C'est imposé : nous voulons voir comment vous dirigez l'outil, pas seulement ce qu'il produit.

À propos de la marque SNCF : aucune charte ne vous est fournie. Constituer le référentiel de marque fait partie de l'exercice : à vous de trouver les bonnes sources et de nous dire lesquelles vous avez retenues. Attention, SNCF est une marque connue et votre assistant IA « croit » la connaître. Ce qu'il en sait est approximatif : vérifiez, et montrez-nous comment vous avez empêché l'outil de revenir à ses réflexes. L'identité SNCF est surtout visible dans la communication et les services grand public : à vous de la traduire pour un outil métier dense, et d'expliquer vos arbitrages là où elle ne dit rien.

Aucun back-end n'est attendu. Vous pouvez modifier les données si besoin, à condition de le signaler.

## Ressource

🔗 Prototype : https://cmaillotartefact.github.io/tableau-de-marche/

Le code source de la page (HTML et data.js) se récupère depuis le navigateur.
Copie locale : `case/prototype/index.html` et `case/prototype/data.js`.

## Ce que vous nous rendez

| Livrable | Attendu | Format |
|---|---|---|
| Audit & recos | Problèmes classés et vos principaux arbitrages : ce que vous avez supprimé, ajouté, et pourquoi. | PDF ou page web, 2 pages max |
| Page refondue | Device de votre choix (à justifier) | Sous le format de votre choix : wires, Figma, Claude Code… |
| Votre configuration IA / Process | Tout ce que vous avez donné à l'outil pour le guider : fichiers d'instructions, tokens, prompts clés, captures de vos échanges. Partagez aussi ce qui n'a pas marché. | Fichiers bruts |

## Temps et format

- Temps conseillé : 4 heures. Ne dépassez pas 5 heures, nous ne valorisons pas le volume.
- Vous avez 5 jours à compter de la réception.
- Restitution de 45 minutes :
  - 15 min de présentation de votre part,
  - 20 min de questions,
  - 10 min pendant lesquelles nous vous demanderons une petite modification en direct, avec votre outil et votre partage d'écran.

## Ce que nous regardons

- La pertinence de votre audit : avez-vous vu ce qui compte vraiment pour les utilisateurs ?
- Votre appropriation de la marque : en respectez-vous la lettre et l'esprit, y compris là où elle ne dit rien ?
- Votre maîtrise de l'outil : le dirigez-vous, ou le subissez-vous ?
- La clarté de votre raisonnement : pouvez-vous expliquer chaque décision ?

Si quelque chose vous paraît ambigu, tranchez et dites-le.

Bon courage !
