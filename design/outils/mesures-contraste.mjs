// Mesures de contraste pour les zones grises (point 5 de la conception).
// Usage : node design/outils/mesures-contraste.mjs > design/mesures-contraste.md
//
// Ce script MESURE, il ne choisit rien. Toutes les couleurs d'entrée sont des valeurs
// du référentiel (brand/sncf/referentiel.md, tokens WCS « SNCF Groupe »), recopiées ici
// pour le calcul seulement : aucune n'est écrite dans le code de la page.
//
// Méthodes :
//  - contraste WCAG 2.x : (L1 + 0,05) / (L2 + 0,05), luminance relative sRGB ;
//  - APCA (Lc), version 0.0.98G-4g : indicatif, ce n'est pas une norme ;
//  - écart entre deux aplats : distance dans OKLab, en vision normale puis simulée
//    (protanopie, deutéranopie : matrices de Machado et al., 2009, sévérité 1) ;
//  - sensibilité au reflet : la formule WCAG ajoute 0,05 aux deux luminances pour le
//    reflet d'un usage en intérieur. On refait le calcul avec 0,2 et 0,5. Ces deux
//    valeurs sont des hypothèses de travail, pas une mesure de plein soleil : elles
//    servent à voir quels couples s'effondrent en premier.

const C = {
  blanc: '#ffffff',
  'neutral-100': '#f4f5f6',
  'neutral-300': '#d7d7d7',
  'neutral-600': '#747678',
  'neutral-700': '#4d4f53',
  'neutral-800': '#333333',
  'bleu-100': '#f5f9fc',
  'bleu-200': '#eaf2f9',
  'bleu-700': '#003865',
  'bleu-800': '#002d51',
  'critical-100': '#fcf3f3',
  'critical-500': '#c80e0e',
  'critical-600': '#960b0b',
  'logo-violet': '#822266',
  'logo-magenta': '#af1173',
  'logo-rouge': '#dc0e0e',
  'ambre-200': '#fcf5e1',
  'ambre-500': '#daaa00',
  'ambre-700': '#4a412a',
  'vert-200': '#e8f6f2',
  'vert-500': '#00b388',
  'vert-600': '#008566',
};

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => {
  const [r, g, b] = rgb(hex).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const wcag = (a, b, reflet = 0.05) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + reflet) / (l2 + reflet);
};

// APCA 0.0.98G-4g
const yApca = (hex) => {
  const [r, g, b] = rgb(hex).map((v) => v ** 2.4);
  let y = 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
  if (y < 0.022) y += (0.022 - y) ** 1.414;
  return y;
};
const apca = (texte, fond) => {
  const yt = yApca(texte);
  const yf = yApca(fond);
  if (Math.abs(yf - yt) < 0.0005) return 0;
  if (yf > yt) {
    const s = (yf ** 0.56 - yt ** 0.57) * 1.14;
    return s < 0.1 ? 0 : (s - 0.027) * 100;
  }
  const s = (yf ** 0.65 - yt ** 0.62) * 1.14;
  return s > -0.1 ? 0 : (s + 0.027) * 100;
};

// OKLab (Ottosson, 2020)
const oklab = ([r, g, b]) => {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};
const VISIONS = {
  normale: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
  protanopie: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deutéranopie: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
};
const vu = (hex, vision) => {
  const l = rgb(hex).map(lin);
  return VISIONS[vision].map((ligne) => Math.min(1, Math.max(0, ligne[0] * l[0] + ligne[1] * l[1] + ligne[2] * l[2])));
};
const ecart = (a, b, vision) => {
  const [x, y] = [oklab(vu(a, vision)), oklab(vu(b, vision))];
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
};

const fr = (n, d = 2) => n.toFixed(d).replace('.', ',');
const niveau = (r) => (r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'graphique seulement (3:1)' : 'insuffisant');
const nom = (k) => `${k} \`${C[k]}\``;

const sortie = [];
const titre = (t) => sortie.push('', `## ${t}`, '');
const tableau = (entetes, lignes) => {
  sortie.push(`| ${entetes.join(' | ')} |`, `|${entetes.map(() => '---').join('|')}|`);
  lignes.forEach((l) => sortie.push(`| ${l.join(' | ')} |`));
};

sortie.push(
  '# Mesures de contraste — zones grises (point 5)',
  '',
  'Produit par `design/outils/mesures-contraste.mjs` le 12/12/2026. Les couleurs sont celles du référentiel (`brand/sncf/referentiel.md`). Le script mesure ; il ne propose aucune couleur.',
);

// 1. Texte ou icône sur son fond
titre('1. Texte ou icône sur son fond');
const couples = [
  ['Étiquette pleine critique', 'blanc', 'critical-500'],
  ['Étiquette pleine critique, rouge 600 de la palette (sans rôle sémantique)', 'blanc', 'critical-600'],
  ['Étiquette pleine avertissement, texte primaire', 'neutral-800', 'ambre-500'],
  ['Étiquette pleine avertissement, texte ambre foncé', 'ambre-700', 'ambre-500'],
  ['Étiquette pleine avertissement, texte blanc (à écarter)', 'blanc', 'ambre-500'],
  ['Étiquette pleine succès', 'blanc', 'vert-600'],
  ['Étiquette pleine neutre (surface inverse)', 'blanc', 'neutral-800'],
  ['Étiquette pleine marque', 'blanc', 'bleu-700'],
  ['Critique en texte sur blanc', 'critical-500', 'blanc'],
  ['Critique en texte sur son fond clair', 'critical-500', 'critical-100'],
  ['Texte primaire sur fond clair critique', 'neutral-800', 'critical-100'],
  ['Avertissement : texte ambre foncé sur blanc', 'ambre-700', 'blanc'],
  ['Avertissement : texte ambre foncé sur son fond clair', 'ambre-700', 'ambre-200'],
  ['Avertissement : icône ambre sur son fond clair (wcs-alert)', 'ambre-500', 'ambre-200'],
  ['Avertissement : icône ambre sur blanc', 'ambre-500', 'blanc'],
  ['Succès : vert 500 en texte sur blanc', 'vert-500', 'blanc'],
  ['Succès : vert 600 en texte ou icône sur blanc', 'vert-600', 'blanc'],
  ['Succès : icône vert 600 sur son fond clair (wcs-alert)', 'vert-600', 'vert-200'],
  ['Texte primaire sur blanc', 'neutral-800', 'blanc'],
  ['Texte secondaire sur blanc', 'neutral-700', 'blanc'],
  ['Texte tertiaire sur blanc', 'neutral-600', 'blanc'],
  ['Texte tertiaire sur surface secondaire', 'neutral-600', 'neutral-100'],
  ['Marque en texte sur blanc', 'bleu-700', 'blanc'],
];
tableau(
  ['Usage', 'Texte ou icône', 'Fond', 'WCAG', 'Niveau', 'APCA (Lc)'],
  couples.map(([u, t, f]) => [u, nom(t), nom(f), `${fr(wcag(C[t], C[f]))}:1`, niveau(wcag(C[t], C[f])), fr(Math.abs(apca(C[t], C[f])), 0)]),
);

// 2. Contours et aplats contre la page
titre('2. Aplats, contours et focus contre ce qui les entoure (seuil : 3:1)');
const bords = [
  ['Aplat critique sur page blanche', 'critical-500', 'blanc'],
  ['Aplat ambre sur page blanche', 'ambre-500', 'blanc'],
  ['Aplat vert 600 sur page blanche', 'vert-600', 'blanc'],
  ['Aplat neutre foncé sur page blanche', 'neutral-800', 'blanc'],
  ['Fond clair critique sur page blanche', 'critical-100', 'blanc'],
  ['Fond clair ambre sur page blanche', 'ambre-200', 'blanc'],
  ['Bordure courante (border.secondary) sur blanc', 'neutral-300', 'blanc'],
  ['Bordure forte (border.primary) sur blanc', 'neutral-600', 'blanc'],
  ['Focus WCS sur page blanche', 'bleu-800', 'blanc'],
  ['Focus WCS sur surface secondaire', 'bleu-800', 'neutral-100'],
  ['Focus WCS sur un bandeau à la couleur de marque', 'bleu-800', 'bleu-700'],
  ['Focus blanc sur un bandeau à la couleur de marque', 'blanc', 'bleu-700'],
  ['Indicateur d’onglet (marque) sur blanc', 'bleu-700', 'blanc'],
  ['Logo SNCF Groupe, extrémité violette, sur blanc', 'logo-violet', 'blanc'],
  ['Logo SNCF Groupe, extrémité rouge, sur blanc', 'logo-rouge', 'blanc'],
  ['Logo SNCF Groupe, extrémité violette, sur la couleur de marque', 'logo-violet', 'bleu-700'],
  ['Logo SNCF Groupe, milieu magenta, sur la couleur de marque', 'logo-magenta', 'bleu-700'],
  ['Logo SNCF Groupe, extrémité rouge, sur la couleur de marque', 'logo-rouge', 'bleu-700'],
];
tableau(
  ['Usage', 'Élément', 'Voisin', 'WCAG', 'Passe 3:1 ?'],
  bords.map(([u, a, b]) => [u, nom(a), nom(b), `${fr(wcag(C[a], C[b]))}:1`, wcag(C[a], C[b]) >= 3 ? 'oui' : '**non**']),
);

// 3. Les aplats de statut entre eux
titre('3. Les aplats de statut entre eux');
sortie.push(
  'Distance dans OKLab (×100). Repère d’usage : en dessous de 10 environ, deux aplats voisins se confondent ; ce repère est le mien, pas une norme. La couleur n’est de toute façon jamais seule : chaque statut porte un mot et une icône.',
  '',
);
const aplats = ['critical-500', 'ambre-500', 'vert-600', 'bleu-700', 'neutral-800'];
const paires = [];
aplats.forEach((a, i) => aplats.slice(i + 1).forEach((b) => paires.push([a, b])));
tableau(
  ['Aplat A', 'Aplat B', 'Contraste WCAG', 'Écart, vision normale', 'Protanopie', 'Deutéranopie'],
  paires.map(([a, b]) => [nom(a), nom(b), `${fr(wcag(C[a], C[b]))}:1`, fr(ecart(C[a], C[b], 'normale') * 100, 0), fr(ecart(C[a], C[b], 'protanopie') * 100, 0), fr(ecart(C[a], C[b], 'deutéranopie') * 100, 0)]),
);

// 4. Sensibilité au reflet
titre('4. Sensibilité au reflet (hypothèse de travail, pas une mesure de plein soleil)');
sortie.push(
  'Même formule que WCAG, avec un terme de reflet plus fort. 0,05 est la valeur de la norme (usage en intérieur). 0,2 et 0,5 sont des hypothèses : la luminance du reflet vaut 20 % puis 50 % de celle du blanc de l’écran. Aucune source ne donne la tablette utilisée ni son écran ; ces colonnes servent à classer les couples, pas à promettre un résultat.',
  '',
);
const soleil = [
  ['Texte primaire sur blanc', 'neutral-800', 'blanc'],
  ['Blanc sur marque', 'blanc', 'bleu-700'],
  ['Blanc sur neutre foncé', 'blanc', 'neutral-800'],
  ['Texte secondaire sur blanc', 'neutral-700', 'blanc'],
  ['Blanc sur critique', 'blanc', 'critical-500'],
  ['Blanc sur rouge 600 de la palette', 'blanc', 'critical-600'],
  ['Critique en texte sur son fond clair', 'critical-500', 'critical-100'],
  ['Texte primaire sur ambre', 'neutral-800', 'ambre-500'],
  ['Blanc sur vert 600', 'blanc', 'vert-600'],
  ['Texte tertiaire sur blanc', 'neutral-600', 'blanc'],
  ['Bordure forte sur blanc', 'neutral-600', 'blanc'],
  ['Bordure courante sur blanc', 'neutral-300', 'blanc'],
  ['Ambre sur blanc', 'ambre-500', 'blanc'],
];
tableau(
  ['Couple', 'Reflet 0,05 (norme)', 'Reflet 0,2', 'Reflet 0,5'],
  soleil.map(([u, a, b]) => [u, `${fr(wcag(C[a], C[b]))}:1`, `${fr(wcag(C[a], C[b], 0.2))}:1`, `${fr(wcag(C[a], C[b], 0.5))}:1`]),
);
sortie.push('', `Plafond théorique (noir pur sur blanc pur) : ${fr(wcag('#000000', '#ffffff'))}:1, puis ${fr(wcag('#000000', '#ffffff', 0.2))}:1, puis ${fr(wcag('#000000', '#ffffff', 0.5))}:1.`);

// 5. Taille physique des cibles
titre('5. Taille physique des cibles sur la tablette');
const diag = Math.hypot(1194, 834);
const pxParMm = diag / (11 * 25.4);
sortie.push(
  `Hypothèse : tablette de 11 pouces de diagonale affichant 1194 × 834 px CSS (format de capture validé). Diagonale : ${fr(diag, 0)} px, soit ${fr(pxParMm)} px par millimètre. Le modèle de tablette n’est pas donné par le brief : à refaire si l’appareil réel diffère.`,
  '',
);
tableau(
  ['Taille', 'Origine', 'En millimètres'],
  [
    [24, 'WCS `xs` ; minimum WCAG 2.2, critère 2.5.8 (AA)'],
    [40, 'WCS `m` ; bouton WCS par défaut'],
    [44, 'WCAG 2.2, critère 2.5.5 (AAA)'],
    [48, 'WCS `l` ; plus grand bouton de `wcs-button`'],
    [56, 'WCS `xl` ; plus grande taille de composant de la marque'],
    [64, 'hors tailles de composant ; 56 + 8'],
    [72, 'hors tailles de composant ; 56 + 16'],
    [80, 'hors tailles de composant ; 56 + 24'],
    [96, 'hors tailles de composant ; 56 + 40'],
  ].map(([px, o]) => [`${px} px`, o, `${fr(px / pxParMm, 1)} mm`]),
);

console.log(sortie.join('\n'));
