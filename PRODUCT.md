# Product

<!-- impeccable:product-schema 1 -->

> Statut : rédigé par l'agent 3 (Auditeur) le 12/12/2026, **validé par Alexis le 12/12/2026**.
> Contenu : faits du brief (`case/brief.md`) uniquement. Aucune indication de style, aucune valeur de marque.
> Les titres de rubrique restent en anglais : c'est le schéma que l'outil impeccable relit. Les autres agents lisent ce fichier sans le modifier.

## Platform

web

## Users

Régulateurs et régulatrices de circulation d'une entité fret du groupe SNCF. Le brief cite aussi un chef de salle parmi les personnes interrogées.

Leur situation, telle que le brief la décrit :

- en salle de régulation, sur un écran 24″ ;
- régulièrement en gare de triage, avec une tablette 11″ ;
- ils ouvrent la page d'accueil 30 à 40 fois par jour.

Ce qu'ils disent (entretiens de la semaine précédant le brief, cités mot pour mot) :

1. « Quand j'ouvre l'outil, je veux savoir en cinq secondes ce qui ne va pas. Le reste, je m'en fiche. » — Régulatrice, 12 ans d'ancienneté
2. « Les camemberts, je ne les lis jamais. Je veux savoir si c'est pire qu'hier. » — Chef de salle
3. « Sur le quai, avec le soleil et les gants, je n'arrive à rien faire sur la tablette. » — Régulateur, gare de Saint-Pierre-des-Corps
4. « Quand un train est arrêté, il faut que je prévienne le client dans l'heure. Aujourd'hui je le fais de tête. » — Régulatrice

## Product Purpose

Tableau de marche est un outil interne. L'entité fret pilote chaque jour une cinquantaine de trains de marchandises sur l'ouest de la France : céréales, conteneurs, granulats, acier.

La page concernée est la page d'accueil de l'outil. D'après les verbatims, elle sert à :

- voir tout de suite ce qui ne va pas ;
- savoir si la situation est pire qu'hier ;
- agir depuis la tablette sur le quai ;
- prévenir le client dans l'heure quand un train est arrêté.

Le brief ne donne pas de mesure de succès chiffrée autre que les « cinq secondes » du verbatim 1 et « dans l'heure » du verbatim 4.

## Operating Context

- Deux lieux d'usage : salle de régulation (écran 24″) et gare de triage, sur le quai (tablette 11″, soleil, gants).
- Consultation répétée et brève : 30 à 40 ouvertures par jour.
- Aujourd'hui, le suivi du délai d'une heure pour prévenir le client d'un train arrêté se fait de tête.
- Il n'y a pas de Figma sur ce projet. Le point de départ est un prototype généré avec un assistant IA en une après-midi (`case/prototype/`).

## Capabilities and Constraints

- Périmètre : une seule page, la page d'accueil.
- Aucun back-end attendu. Les données sont celles du prototype (`case/prototype/data.js`) ; elles peuvent être modifiées à condition de le signaler.
- La page doit être refondue dans l'identité SNCF. Le brief ne fournit aucune charte : le référentiel est constitué et sourcé dans `brand/sncf/`.
- Exercice fictif : il ne correspond à aucun projet réel mené avec SNCF.

Non décidé au moment de la rédaction (12/12/2026, 14 h 35) :

- le device cible de la refonte (le brief laisse le choix, à justifier) : décision d'Alexis ;
- le modèle et la résolution de l'écran 24″ et de la tablette 11″ : le brief ne les précise pas ;
- la technique de la page refondue.

Décidé depuis, pour mémoire (registre `memoire/decisions.md`) : device de référence tablette 11″ en paysage, page livrée aux trois formats, en HTML, CSS et JavaScript sans bibliothèque (D-049). Les dimensions de capture restent des hypothèses, validées comme telles (D-036). Note ajoutée par l'Auditeur le 12/12/2026 à 16 h 36, lors de la passe de cohérence (D-065).

## Evidence on Hand

- Brief complet : `case/brief.md` (copie de la page Notion du 12/12/2026).
- Prototype d'origine : `case/prototype/index.html` et `case/prototype/data.js` (lecture seule).
- Quatre verbatims d'entretien, cités plus haut. Il n'existe pas d'autre matériau de recherche : ni enregistrements, ni statistiques d'usage, ni observation de terrain. Ne rien inventer au-delà.

## Product Principles

Tirés des verbatims, sans interprétation de style :

1. Ce qui ne va pas d'abord ; le reste après (verbatim 1).
2. Comparer à hier plutôt que décrire aujourd'hui (verbatim 2).
3. Utilisable sur le quai : soleil, gants, tablette (verbatim 3).
4. Le délai pour prévenir le client d'un train arrêté ne doit plus reposer sur la mémoire (verbatim 4).

## Accessibility & Inclusion

Le brief ne fixe aucune norme d'accessibilité. Il établit deux contraintes d'usage : lisibilité en plein soleil et manipulation avec des gants sur tablette. Toute norme visée (par exemple un niveau de contraste) est un arbitrage à soumettre à Alexis.
