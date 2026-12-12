# Mesures de contraste — zones grises (point 5)

Produit par `design/outils/mesures-contraste.mjs` le 12/12/2026. Les couleurs sont celles du référentiel (`brand/sncf/referentiel.md`). Le script mesure ; il ne propose aucune couleur.

## 1. Texte ou icône sur son fond

| Usage | Texte ou icône | Fond | WCAG | Niveau | APCA (Lc) |
|---|---|---|---|---|---|
| Étiquette pleine critique | blanc `#ffffff` | critical-500 `#c80e0e` | 5,96:1 | AA | 83 |
| Étiquette pleine critique, rouge 600 de la palette (sans rôle sémantique) | blanc `#ffffff` | critical-600 `#960b0b` | 8,94:1 | AAA | 93 |
| Étiquette pleine avertissement, texte primaire | neutral-800 `#333333` | ambre-500 `#daaa00` | 5,85:1 | AA | 54 |
| Étiquette pleine avertissement, texte ambre foncé | ambre-700 `#4a412a` | ambre-500 `#daaa00` | 4,68:1 | AA | 49 |
| Étiquette pleine avertissement, texte blanc (à écarter) | blanc `#ffffff` | ambre-500 `#daaa00` | 2,16:1 | insuffisant | 47 |
| Étiquette pleine succès | blanc `#ffffff` | vert-600 `#008566` | 4,62:1 | AA | 77 |
| Étiquette pleine neutre (surface inverse) | blanc `#ffffff` | neutral-800 `#333333` | 12,63:1 | AAA | 102 |
| Étiquette pleine marque | blanc `#ffffff` | bleu-700 `#003865` | 11,98:1 | AAA | 101 |
| Critique en texte sur blanc | critical-500 `#c80e0e` | blanc `#ffffff` | 5,96:1 | AA | 77 |
| Critique en texte sur son fond clair | critical-500 `#c80e0e` | critical-100 `#fcf3f3` | 5,46:1 | AA | 71 |
| Texte primaire sur fond clair critique | neutral-800 `#333333` | critical-100 `#fcf3f3` | 11,58:1 | AAA | 93 |
| Avertissement : texte ambre foncé sur blanc | ambre-700 `#4a412a` | blanc `#ffffff` | 10,09:1 | AAA | 93 |
| Avertissement : texte ambre foncé sur son fond clair | ambre-700 `#4a412a` | ambre-200 `#fcf5e1` | 9,27:1 | AAA | 88 |
| Avertissement : icône ambre sur son fond clair (wcs-alert) | ambre-500 `#daaa00` | ambre-200 `#fcf5e1` | 1,98:1 | insuffisant | 36 |
| Avertissement : icône ambre sur blanc | ambre-500 `#daaa00` | blanc `#ffffff` | 2,16:1 | insuffisant | 42 |
| Succès : vert 500 en texte sur blanc | vert-500 `#00b388` | blanc `#ffffff` | 2,69:1 | insuffisant | 52 |
| Succès : vert 600 en texte ou icône sur blanc | vert-600 `#008566` | blanc `#ffffff` | 4,62:1 | AA | 71 |
| Succès : icône vert 600 sur son fond clair (wcs-alert) | vert-600 `#008566` | vert-200 `#e8f6f2` | 4,16:1 | graphique seulement (3:1) | 64 |
| Texte primaire sur blanc | neutral-800 `#333333` | blanc `#ffffff` | 12,63:1 | AAA | 99 |
| Texte secondaire sur blanc | neutral-700 `#4d4f53` | blanc `#ffffff` | 8,21:1 | AAA | 88 |
| Texte tertiaire sur blanc | neutral-600 `#747678` | blanc `#ffffff` | 4,56:1 | AA | 72 |
| Texte tertiaire sur surface secondaire | neutral-600 `#747678` | neutral-100 `#f4f5f6` | 4,18:1 | graphique seulement (3:1) | 66 |
| Marque en texte sur blanc | bleu-700 `#003865` | blanc `#ffffff` | 11,98:1 | AAA | 97 |

## 2. Aplats, contours et focus contre ce qui les entoure (seuil : 3:1)

| Usage | Élément | Voisin | WCAG | Passe 3:1 ? |
|---|---|---|---|---|
| Aplat critique sur page blanche | critical-500 `#c80e0e` | blanc `#ffffff` | 5,96:1 | oui |
| Aplat ambre sur page blanche | ambre-500 `#daaa00` | blanc `#ffffff` | 2,16:1 | **non** |
| Aplat vert 600 sur page blanche | vert-600 `#008566` | blanc `#ffffff` | 4,62:1 | oui |
| Aplat neutre foncé sur page blanche | neutral-800 `#333333` | blanc `#ffffff` | 12,63:1 | oui |
| Fond clair critique sur page blanche | critical-100 `#fcf3f3` | blanc `#ffffff` | 1,09:1 | **non** |
| Fond clair ambre sur page blanche | ambre-200 `#fcf5e1` | blanc `#ffffff` | 1,09:1 | **non** |
| Bordure courante (border.secondary) sur blanc | neutral-300 `#d7d7d7` | blanc `#ffffff` | 1,44:1 | **non** |
| Bordure forte (border.primary) sur blanc | neutral-600 `#747678` | blanc `#ffffff` | 4,56:1 | oui |
| Focus WCS sur page blanche | bleu-800 `#002d51` | blanc `#ffffff` | 14,05:1 | oui |
| Focus WCS sur surface secondaire | bleu-800 `#002d51` | neutral-100 `#f4f5f6` | 12,88:1 | oui |
| Focus WCS sur un bandeau à la couleur de marque | bleu-800 `#002d51` | bleu-700 `#003865` | 1,17:1 | **non** |
| Focus blanc sur un bandeau à la couleur de marque | blanc `#ffffff` | bleu-700 `#003865` | 11,98:1 | oui |
| Indicateur d’onglet (marque) sur blanc | bleu-700 `#003865` | blanc `#ffffff` | 11,98:1 | oui |
| Logo SNCF Groupe, extrémité violette, sur blanc | logo-violet `#822266` | blanc `#ffffff` | 8,86:1 | oui |
| Logo SNCF Groupe, extrémité rouge, sur blanc | logo-rouge `#dc0e0e` | blanc `#ffffff` | 5,11:1 | oui |
| Logo SNCF Groupe, extrémité violette, sur la couleur de marque | logo-violet `#822266` | bleu-700 `#003865` | 1,35:1 | **non** |
| Logo SNCF Groupe, milieu magenta, sur la couleur de marque | logo-magenta `#af1173` | bleu-700 `#003865` | 1,80:1 | **non** |
| Logo SNCF Groupe, extrémité rouge, sur la couleur de marque | logo-rouge `#dc0e0e` | bleu-700 `#003865` | 2,35:1 | **non** |

## 3. Les aplats de statut entre eux

Distance dans OKLab (×100). Repère d’usage : en dessous de 10 environ, deux aplats voisins se confondent ; ce repère est le mien, pas une norme. La couleur n’est de toute façon jamais seule : chaque statut porte un mot et une icône.

| Aplat A | Aplat B | Contraste WCAG | Écart, vision normale | Protanopie | Deutéranopie |
|---|---|---|---|---|---|
| critical-500 `#c80e0e` | ambre-500 `#daaa00` | 2,76:1 | 30 | 33 | 23 |
| critical-500 `#c80e0e` | vert-600 `#008566` | 1,29:1 | 30 | 18 | 10 |
| critical-500 `#c80e0e` | bleu-700 `#003865` | 2,01:1 | 35 | 17 | 30 |
| critical-500 `#c80e0e` | neutral-800 `#333333` | 2,12:1 | 29 | 12 | 25 |
| ambre-500 `#daaa00` | vert-600 `#008566` | 2,14:1 | 28 | 19 | 27 |
| ambre-500 `#daaa00` | bleu-700 `#003865` | 5,55:1 | 49 | 44 | 51 |
| ambre-500 `#daaa00` | neutral-800 `#333333` | 5,85:1 | 47 | 44 | 48 |
| vert-600 `#008566` | bleu-700 `#003865` | 2,59:1 | 25 | 25 | 25 |
| vert-600 `#008566` | neutral-800 `#333333` | 2,74:1 | 25 | 26 | 23 |
| bleu-700 `#003865` | neutral-800 `#333333` | 1,06:1 | 10 | 9 | 10 |

## 4. Sensibilité au reflet (hypothèse de travail, pas une mesure de plein soleil)

Même formule que WCAG, avec un terme de reflet plus fort. 0,05 est la valeur de la norme (usage en intérieur). 0,2 et 0,5 sont des hypothèses : la luminance du reflet vaut 20 % puis 50 % de celle du blanc de l’écran. Aucune source ne donne la tablette utilisée ni son écran ; ces colonnes servent à classer les couples, pas à promettre un résultat.

| Couple | Reflet 0,05 (norme) | Reflet 0,2 | Reflet 0,5 |
|---|---|---|---|
| Texte primaire sur blanc | 12,63:1 | 5,15:1 | 2,81:1 |
| Blanc sur marque | 11,98:1 | 5,05:1 | 2,79:1 |
| Blanc sur neutre foncé | 12,63:1 | 5,15:1 | 2,81:1 |
| Texte secondaire sur blanc | 8,21:1 | 4,32:1 | 2,60:1 |
| Blanc sur critique | 5,96:1 | 3,68:1 | 2,40:1 |
| Blanc sur rouge 600 de la palette | 8,94:1 | 4,49:1 | 2,64:1 |
| Critique en texte sur son fond clair | 5,46:1 | 3,41:1 | 2,26:1 |
| Texte primaire sur ambre | 5,85:1 | 2,73:1 | 1,76:1 |
| Blanc sur vert 600 | 4,62:1 | 3,18:1 | 2,21:1 |
| Texte tertiaire sur blanc | 4,56:1 | 3,16:1 | 2,21:1 |
| Bordure forte sur blanc | 4,56:1 | 3,16:1 | 2,21:1 |
| Bordure courante sur blanc | 1,44:1 | 1,36:1 | 1,27:1 |
| Ambre sur blanc | 2,16:1 | 1,89:1 | 1,60:1 |

Plafond théorique (noir pur sur blanc pur) : 21,00:1, puis 6,00:1, puis 3,00:1.

## 5. Taille physique des cibles sur la tablette

Hypothèse : tablette de 11 pouces de diagonale affichant 1194 × 834 px CSS (format de capture validé). Diagonale : 1456 px, soit 5,21 px par millimètre. Le modèle de tablette n’est pas donné par le brief : à refaire si l’appareil réel diffère.

| Taille | Origine | En millimètres |
|---|---|---|
| 24 px | WCS `xs` ; minimum WCAG 2.2, critère 2.5.8 (AA) | 4,6 mm |
| 40 px | WCS `m` ; bouton WCS par défaut | 7,7 mm |
| 44 px | WCAG 2.2, critère 2.5.5 (AAA) | 8,4 mm |
| 48 px | WCS `l` ; plus grand bouton de `wcs-button` | 9,2 mm |
| 56 px | WCS `xl` ; plus grande taille de composant de la marque | 10,7 mm |
| 64 px | hors tailles de composant ; 56 + 8 | 12,3 mm |
| 72 px | hors tailles de composant ; 56 + 16 | 13,8 mm |
| 80 px | hors tailles de composant ; 56 + 24 | 15,3 mm |
| 96 px | hors tailles de composant ; 56 + 40 | 18,4 mm |
