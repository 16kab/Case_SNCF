# Test des cinq secondes — passage 1

Samedi 12 décembre 2026. Captures de 16 h 49, fichier écrit à 16 h 50 (heures des fichiers ; une première version disait « vers 16 h 55 », écrit sans lire l'horloge). Écrit avant toute lecture de `design/`, de `refonte/` (code), du registre ou des rapports.

Captures : headless Chromium 1248 (cache Playwright), facteur d'échelle 1, page `refonte/index.html?heure=11:48`.

- `captures-1/24p-1920x1080.png`
- `captures-1/tablette-paysage-1194x834.png`

## Écran 24″ (1920 × 1080)

Ce que je comprends en arrivant, comme régulatrice :

1. **Ce qui ne va pas** : deux trains arrêtés, dont un pour lequel je dois prévenir le client. C'est le LO-40346 Rennes → Saint-Nazaire, arrêté depuis 11 h 20 à Messac-Guipry. Il me reste 32 min, jusqu'à 12 h 20. Le gros bouton bleu « Prévenir le client » me dit quoi faire.
2. **Où** : le bloc à bandeau sombre en haut à gauche, sous les chiffres, attire l'œil en premier. Le bouton bleu passe juste après.
3. **Pire qu'hier ?** Oui pour les arrêts (« 2 de plus qu'hier », point d'exclamation rouge) et le retard cumulé (+ 28 min). Mieux pour les retards (« 1 de moins », coche verte).
4. **Incidents** : un incident critique, Signalisation HS à Savenay, qui touche justement le LO-40346. Deux incidents « Haute » et un « Moyenne ».
5. **Le reste** : cinq trains à surveiller (un annulé, quatre en retard de 9 à 48 min), triés par retard décroissant. Ce qui va bien est replié à droite.

Hésitations pendant ces cinq secondes :

- **« Pas prévenu »** sous « Client prévenu à 9 h 40 » (LO-40339) : en un coup d'œil, je lis un statut qui contredit la ligne au-dessus. Il faut une seconde lecture pour comprendre que c'est sans doute une action d'annulation.
- **« Trains arrêtés » apparaît deux fois** : en chiffre-clé (2) et en titre de bloc. La redondance ne gêne pas ; c'est le même chiffre.
- **Critique et Haute sont toutes deux rouges** : critique en plein, haute en contour. La différence se voit, mais les deux crient au même niveau que les trains arrêtés.
- **La carte « Trains en circulation »** affiche « 2 de plus qu'hier » sans signe ni couleur. C'est cohérent avec un chiffre neutre, mais elle a la même taille que les trois cartes qui signalent un problème.
- **Le quart inférieur droit est vide** à 1080 px de haut, et une bande blanche suit le pied de page.

## Tablette 11″ paysage (1194 × 834)

1. Même lecture, en aussi peu de temps : le bloc sombre « Trains arrêtés · 1 client à prévenir » et le bouton « Prévenir le client » sont visibles sans défiler, en haut à gauche.
2. Les quatre chiffres-clés tiennent sur une ligne.
3. Les incidents passent sur deux lignes de texte. La liste « Autres trains à surveiller » est coupée en bas d'écran : le cinquième train (LO-40343) est à moitié visible. C'est acceptable, puisque ce n'est pas le prioritaire.
4. À vue d'œil, le bouton « Prévenir le client » est grand. Le lien « Pas prévenu » et les chevrons des lignes repliables paraissent petits pour un doigt ganté : **à mesurer à l'étape 3**.

## Verdict du test

Réussi pour la question « qu'est-ce qui ne va pas, et où », aux deux formats. Un défaut de lecture à confirmer : le libellé « Pas prévenu ». Des cibles tactiles à mesurer.
