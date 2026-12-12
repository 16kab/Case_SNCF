// Fabrique refonte/data.js : le scénario d'une journée type, sur 24 heures.
// Usage : node design/outils/generer-scenario.mjs > refonte/data.js
//
// Pourquoi un script : Alexis a validé un scénario d'une cinquantaine de trains (T-4a).
// Les dix trains du prototype sont recopiés tels quels ; les trente-huit autres sont
// fabriqués ici à partir de tables fixes (pas de hasard : deux lancements donnent le même fichier).
// Le fichier produit est ensuite la seule source : c'est lui qu'on lit et qu'on modifie.

const min = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

// --- Clients : inventés. Téléphones dans la racine 02 61 91 réservée par l'Arcep aux œuvres
// audiovisuelles ; courriels sur le domaine .example réservé par la RFC 2606.
const clients = {
  CVA: { nom: "Coopérative du Val d'Authion", marchandise: 'Céréales' },
  TLC: { nom: 'Terminal Loire Conteneurs', marchandise: 'Conteneurs' },
  CDC: { nom: 'Carrières du Couesnon', marchandise: 'Granulats' },
  ADE: { nom: "Aciéries de l'Estuaire", marchandise: 'Acier' },
  LAM: { nom: 'Logistique Auto Maine', marchandise: 'Automobiles' },
  CVL: { nom: 'Chimie du Val de Loire', marchandise: 'Chimie' },
};
Object.entries(clients).forEach(([code, c], i) => {
  c.telephone = `02 61 91 00 ${String(11 + i * 7).padStart(2, '0')}`;
  c.courriel = `regulation@${code.toLowerCase()}.example`;
});
const clientDe = Object.fromEntries(Object.entries(clients).map(([code, c]) => [c.marchandise, code]));

// --- Parcours : ceux du prototype et leurs retours. Durées et gares intermédiaires : hypothèses.
// Durées allongées le 12/12 à 16 h 10 : avec les premières (50 à 150 min), presque tous les trains
// étaient arrivés en fin de matinée et la page ne montrait que 4 trains en circulation à 11 h 48.
const parcours = [
  { de: 'Nantes', vers: 'Le Mans', duree: 210, milieu: 'Sablé' },
  { de: 'Le Mans', vers: 'Nantes', duree: 210, milieu: 'Sablé' },
  { de: 'Saint-Nazaire', vers: 'Angers', duree: 190, milieu: 'Savenay' },
  { de: 'Angers', vers: 'Saint-Nazaire', duree: 190, milieu: 'Ancenis' },
  { de: 'Rennes', vers: 'Nantes', duree: 170, milieu: 'Redon' },
  { de: 'Nantes', vers: 'Rennes', duree: 170, milieu: 'Redon' },
  { de: 'Le Mans', vers: 'Tours', duree: 150, milieu: 'Château-du-Loir' },
  { de: 'Tours', vers: 'Le Mans', duree: 150, milieu: 'Château-du-Loir' },
  { de: 'Angers', vers: 'Saumur', duree: 70, milieu: 'Les Rosiers-sur-Loire' },
  { de: 'Saumur', vers: 'Angers', duree: 70, milieu: 'Les Rosiers-sur-Loire' },
  { de: 'Saint-Nazaire', vers: 'Rennes', duree: 200, milieu: 'Redon' },
  { de: 'Rennes', vers: 'Saint-Nazaire', duree: 200, milieu: 'Messac-Guipry' },
  { de: 'Nantes', vers: 'Angers', duree: 110, milieu: 'Ancenis' },
  { de: 'Angers', vers: 'Nantes', duree: 110, milieu: 'Ancenis' },
];
const dureeDe = (de, vers) => parcours.find((p) => p.de === de && p.vers === vers).duree;

// --- Les dix trains du prototype, recopiés de case/prototype/data.js (heures et écarts inchangés).
const origine = [
  ['LO-40312', 'Nantes', 'Le Mans', 'Céréales', 'BB 75012', 22, 1452.0, '05:40', '05:42', 'M. Perrin'],
  ['LO-40318', 'Saint-Nazaire', 'Angers', 'Conteneurs', 'BB 75031', 18, 987.4, '06:15', '06:49', 'S. Hamon'],
  ['LO-40321', 'Rennes', 'Nantes', 'Granulats', 'BB 75008', 26, 1820.0, '06:30', '06:31', 'L. Guérin'],
  ['LO-40325', 'Le Mans', 'Tours', 'Automobiles', 'BB 75044', 14, 412.8, '07:05', '07:23', 'A. Morel'],
  ['LO-40330', 'Angers', 'Saumur', 'Céréales', 'BB 75019', 20, 1320.0, '07:40', null, null],
  ['LO-40334', 'Saint-Nazaire', 'Rennes', 'Acier', 'BB 75027', 16, 1104.3, '08:10', '08:58', 'C. Lebrun'],
  ['LO-40339', 'Nantes', 'Angers', 'Conteneurs', 'BB 75003', 19, 1012.6, '08:45', '08:45', 'J. Robin'],
  ['LO-40341', 'Tours', 'Le Mans', 'Chimie', 'BB 75050', 12, 744.0, '09:20', '09:31', 'N. Faure'],
  ['LO-40346', 'Rennes', 'Saint-Nazaire', 'Granulats', 'BB 75015', 24, 1680.0, '10:05', '10:52', 'E. Marchand'],
  ['LO-40352', 'Le Mans', 'Nantes', 'Céréales', 'BB 75036', 21, 1386.0, '11:00', '11:04', 'P. Colin'],
].map(([id, de, vers, marchandise, loco, wagons, tonnage, depPrevu, depReel, conducteur]) =>
  ({ id, de, vers, marchandise, loco, wagons, tonnage, depPrevu, depReel, conducteur, origine: 'prototype' }));

// --- Trente-quatre trains ajoutés : départs prévus répartis sur la journée, hors du créneau du prototype.
const departsAjoutes = [
  '00:15', '00:50', '01:25', '02:00', '02:40', '03:15', '03:50', '04:25', '05:00', '05:20',
  '11:35', '12:05', '12:30', '12:55', '13:20', '13:45', '14:10', '14:35', '15:00', '15:25',
  '15:50', '16:15', '16:40', '17:05', '17:30', '17:55', '18:20', '18:45', '19:10', '19:35',
  '19:55', '20:10', '20:25', '20:40',
];
// Retard au départ de chaque train ajouté, en minutes ; null = annulé. Table fixe.
const retardsAjoutes = [
  0, 3, 1, 12, 0, 2, 0, 27, 1, 0,
  4, 0, 16, 2, 0, null, 1, 3, 41, 0,
  2, 0, 9, 0, 1, 33, 0, 2, 0, 6,
  1, 0, 22, 0,
];
const marchandises = ['Céréales', 'Conteneurs', 'Granulats', 'Acier', 'Conteneurs', 'Céréales', 'Automobiles', 'Granulats', 'Chimie', 'Acier'];
const conducteurs = ['R. Leroy', 'D. Besnard', 'F. Tessier', 'H. Jouan', 'B. Ménard', 'T. Briand', 'V. Lucas', 'G. Poirier', 'O. Chauvin', 'K. Renaud', 'I. Bouvier', 'Y. Cadiou'];
const ajoutes = departsAjoutes.map((depPrevu, i) => {
  const retard = retardsAjoutes[i];
  // Le parcours suit une rotation fixe ; on passe au suivant si le train arrivait après 23 h 40.
  const rang = (i * 5 + 3) % parcours.length;
  const p = [...parcours.slice(rang), ...parcours.slice(0, rang)].find((x) => min(depPrevu) + (retard ?? 0) + x.duree <= 23 * 60 + 40);
  const marchandise = marchandises[i % marchandises.length];
  const wagons = 12 + ((i * 7) % 15);
  return {
    id: `LO-4${String(i < 10 ? 250 + i * 6 : 360 + (i - 10) * 6).padStart(4, '0')}`,
    de: p.de, vers: p.vers, marchandise,
    loco: `BB 750${String(51 + i).padStart(2, '0')}`,
    wagons, tonnage: Math.round(wagons * (marchandise === 'Automobiles' ? 29.5 : marchandise === 'Conteneurs' ? 53.3 : 66) * 10) / 10,
    depPrevu, depReel: retard === null ? null : hhmm(min(depPrevu) + retard),
    conducteur: retard === null ? null : conducteurs[i % conducteurs.length],
    origine: 'ajouté',
  };
});

// --- Quatre trains ajoutés dans le créneau du prototype, pour que la fin de matinée (heure des
// captures, 11 h 48) montre des trains en retard et en circulation. Numéros libres entre ceux du prototype.
const matinee = [
  ['LO-40343', 'Nantes', 'Le Mans', 'Acier', 'BB 75090', 17, '09:40', 9, 'A. Rolland'],
  ['LO-40348', 'Saint-Nazaire', 'Angers', 'Conteneurs', 'BB 75091', 20, '10:20', 0, 'M. Kervella'],
  ['LO-40350', 'Angers', 'Nantes', 'Chimie', 'BB 75092', 13, '10:40', 17, 'S. Daniel'],
  ['LO-40355', 'Le Mans', 'Tours', 'Automobiles', 'BB 75093', 15, '11:15', 2, 'L. Hervé'],
].map(([id, de, vers, marchandise, loco, wagons, depPrevu, retard, conducteur]) => ({
  id, de, vers, marchandise, loco, wagons,
  tonnage: Math.round(wagons * (marchandise === 'Automobiles' ? 29.5 : marchandise === 'Conteneurs' ? 53.3 : 66) * 10) / 10,
  depPrevu, depReel: hhmm(min(depPrevu) + retard), conducteur, origine: 'ajouté',
}));

const trains = [...ajoutes, ...origine, ...matinee].sort((a, b) => min(a.depPrevu) - min(b.depPrevu)).map((t) => ({
  ...t,
  client: clientDe[t.marchandise],
  // Heure d'arrivée sans incident : départ réel + durée du parcours. Les arrêts la repoussent plus bas.
  arrivee: t.depReel === null ? null : hhmm(min(t.depReel) + dureeDe(t.de, t.vers)),
}));

// --- Incidents. Les six premiers viennent du prototype (titre, lieu, gravité, heure d'ouverture) ;
// les heures de prise en charge et de résolution sont ajoutées. Les autres sont inventés.
const incidents = [
  { id: 'INC-01', titre: 'Rupture d\'attelage', lieu: 'Sablé', gravite: 'Haute', ouvert: '00:55', prisEnCharge: '01:30', resolu: '03:05', origine: 'ajouté' },
  { id: 'INC-02', titre: 'Aiguille en dérangement', lieu: 'Redon', gravite: 'Moyenne', ouvert: '03:30', prisEnCharge: '04:10', resolu: '05:45', origine: 'ajouté' },
  { id: 'INC-03', titre: 'Défaut radio sol-train', lieu: 'Saint-Nazaire', gravite: 'Haute', ouvert: '06:10', prisEnCharge: null, resolu: '13:30', origine: 'prototype' },
  { id: 'INC-04', titre: 'Retard équipe relève', lieu: 'Le Mans', gravite: 'Moyenne', ouvert: '07:20', prisEnCharge: '07:30', resolu: '08:15', origine: 'prototype' },
  { id: 'INC-05', titre: 'Animal sur voie', lieu: 'Sablé', gravite: 'Basse', ouvert: '07:55', prisEnCharge: '08:05', resolu: '08:40', origine: 'prototype' },
  { id: 'INC-06', titre: 'Wagon frein bloqué', lieu: 'Angers St-Serge', gravite: 'Moyenne', ouvert: '08:30', prisEnCharge: '09:00', resolu: '12:15', origine: 'prototype' },
  { id: 'INC-07', titre: 'Caténaire endommagée', lieu: 'Ancenis', gravite: 'Haute', ouvert: '09:12', prisEnCharge: '11:55', resolu: '12:25', origine: 'prototype' },
  { id: 'INC-08', titre: 'Signalisation HS - PN 214', lieu: 'Savenay', gravite: 'Critique', ouvert: '10:47', prisEnCharge: '12:10', resolu: '13:05', origine: 'prototype' },
  { id: 'INC-09', titre: 'Panne de locomotive', lieu: 'Château-du-Loir', gravite: 'Haute', ouvert: '14:20', prisEnCharge: '14:50', resolu: '16:40', origine: 'ajouté' },
  { id: 'INC-10', titre: 'Obstacle sur la voie', lieu: 'Ancenis', gravite: 'Critique', ouvert: '17:10', prisEnCharge: '17:25', resolu: '19:20', origine: 'ajouté' },
  { id: 'INC-11', titre: 'Passage à niveau en dérangement', lieu: 'Savenay', gravite: 'Moyenne', ouvert: '18:30', prisEnCharge: '19:00', resolu: '20:10', origine: 'ajouté' },
  { id: 'INC-12', titre: 'Rail cassé', lieu: 'Redon', gravite: 'Critique', ouvert: '19:55', prisEnCharge: '20:20', resolu: '22:15', origine: 'ajouté' },
  { id: 'INC-13', titre: 'Défaut de signalisation', lieu: 'Sablé', gravite: 'Haute', ouvert: '21:25', prisEnCharge: '21:45', resolu: '22:25', origine: 'ajouté' },
];

// --- Arrêts : environ un toutes les trois heures, pour qu'un décompte soit visible à toute heure.
// prevenuA = le scénario prévoit que le client a été prévenu ; null = à faire depuis la page.
const arretsPrevus = [
  { debut: '01:05', fin: '03:10', incident: 'INC-01', prevenuA: null },
  { debut: '03:40', fin: '05:50', incident: 'INC-02', prevenuA: '04:15', prevenuPar: 'mail' },
  { debut: '07:10', fin: '08:50', incident: 'INC-03', prevenuA: null, train: 'LO-40318', lieu: 'Savenay' },
  { debut: '09:12', fin: '12:30', incident: 'INC-07', prevenuA: '09:40', prevenuPar: 'téléphone', train: 'LO-40339', lieu: 'Ancenis' },
  { debut: '11:20', fin: '13:10', incident: 'INC-08', prevenuA: null, train: 'LO-40346', lieu: 'Messac-Guipry' },
  { debut: '14:25', fin: '16:45', incident: 'INC-09', prevenuA: null },
  { debut: '17:15', fin: '19:25', incident: 'INC-10', prevenuA: '17:50', prevenuPar: 'téléphone' },
  { debut: '20:00', fin: '22:20', incident: 'INC-12', prevenuA: null },
  { debut: '21:30', fin: '22:30', incident: 'INC-13', prevenuA: null },
];
const dejaArretes = new Set(arretsPrevus.map((a) => a.train).filter(Boolean));
const arrets = arretsPrevus.map((a) => {
  const inc = incidents.find((i) => i.id === a.incident);
  // Si le train n'est pas imposé, on prend le premier train parti depuis 15 à 100 min, encore en route.
  const train = a.train
    ? trains.find((t) => t.id === a.train)
    : trains.find((t) => t.depReel && !dejaArretes.has(t.id)
        && min(a.debut) - min(t.depReel) >= 15 && min(a.debut) - min(t.depReel) <= 100 && min(t.arrivee) > min(a.debut) + 5
        && min(t.arrivee) + min(a.fin) - min(a.debut) <= 23 * 60 + 50);
  if (!train) throw new Error(`Aucun train en route à ${a.debut}`);
  if (min(train.depReel) >= min(a.debut)) throw new Error(train.id + ' serait arrêté avant son départ');
  dejaArretes.add(train.id);
  const p = parcours.find((x) => x.de === train.de && x.vers === train.vers);
  // L'arrêt repousse l'arrivée d'autant.
  train.arrivee = hhmm(min(train.arrivee) + (min(a.fin) - min(a.debut)));
  if (min(train.arrivee) > 23 * 60 + 55) throw new Error(`${train.id} arriverait après minuit`);
  inc.trains = [...(inc.trains || []), train.id];
  // Un incident inventé a lieu là où son train est arrêté ; ceux du prototype gardent leur lieu.
  if (inc.origine === 'ajouté') inc.lieu = a.lieu || p.milieu;
  return { train: train.id, debut: a.debut, fin: a.fin, lieu: a.lieu || p.milieu, incident: a.incident, prevenuA: a.prevenuA, prevenuPar: a.prevenuPar || null };
});
incidents.forEach((i) => { i.trains = i.trains || []; });
trains.forEach((t) => { if (t.arrivee && min(t.arrivee) > 23 * 60 + 55) throw new Error(`${t.id} arrive après minuit`); });

// --- La veille : relevé heure par heure, inventé, volontairement différent du jour :
// tantôt meilleur, tantôt moins bon, pour que les trois sens de la comparaison se voient.
// Colonnes : trains arrêtés, trains en retard, retard cumulé depuis minuit (min), trains en circulation.
// Le retard cumulé remplace la ponctualité au départ (décision d'Alexis, D-066, 12/12/2026) :
// il ne peut que monter au fil de la journée.
const hier = [
  [0, 0, 0, 1], [0, 1, 6, 3], [1, 1, 12, 3], [1, 0, 25, 4], [0, 1, 38, 4], [0, 1, 55, 6],
  [0, 2, 70, 7], [1, 3, 110, 6], [1, 3, 140, 6], [0, 4, 185, 6], [0, 4, 205, 7], [0, 5, 215, 8],
  [1, 3, 240, 8], [1, 1, 270, 7], [0, 1, 285, 8], [0, 2, 300, 6], [1, 2, 320, 7], [0, 3, 335, 7],
  [0, 2, 345, 8], [1, 1, 365, 7], [0, 1, 370, 9], [0, 2, 388, 7], [1, 2, 395, 4], [0, 1, 395, 1],
].map(([arretes, enRetard, retardCumule, enCirculation], heure) => ({ heure, arretes, enRetard, retardCumule, enCirculation }));

// --- Écriture du fichier
const ligne = (o) => '  ' + JSON.stringify(o).replace(/"([a-zA-Z]+)":/g, '$1: ').replace(/,(?=[a-zA-Z]+: )/g, ', ') + ',';
const bloc = (nom, liste) => `const ${nom} = [\n${liste.map(ligne).join('\n')}\n];`;
const sansOrigine = (o) => { const { origine, ...reste } = o; return reste; };

process.stdout.write(`// Tableau de marche — scénario d'une journée type, sur 24 heures.
// EXERCICE FICTIF. Ce fichier remplace case/prototype/data.js. Aucune date : seulement des heures.
// La page suit l'horloge du poste ; à la même heure, on voit les mêmes chiffres quel que soit le jour.
//
// MODIFICATIONS PAR RAPPORT AU PROTOTYPE (le brief les autorise à condition de les signaler) :
//  1. La date du 11/08/2026 disparaît : il ne reste que des heures.
//  2. Chaque train reçoit une heure d'arrivée (inventée : départ réel + durée supposée du parcours).
//  3. Chaque train reçoit un client ; les clients ont un téléphone et un courriel. Tout est inventé :
//     noms fictifs, numéros dans la racine 02 61 91 réservée par l'Arcep aux œuvres audiovisuelles
//     (décision n° 2018-0881), courriels sur le domaine .example réservé par la RFC 2606.
//  4. ${ajoutes.length + matinee.length} trains sont ajoutés aux ${origine.length} du prototype (${trains.length} au total), pour couvrir la journée.
//     Les ${origine.length} trains du prototype gardent leurs heures et leurs écarts : LO-40312 à LO-40352.
//  5. Les arrêts sont décrits à part (heure de début, de reprise, lieu, incident en cause).
//     « Bloqué » devient « Arrêté ». LO-40339 et LO-40318, « En route » et « Retard » dans le
//     prototype, sont arrêtés une partie de la matinée dans ce scénario.
//  6. Les incidents reçoivent un identifiant, des heures de prise en charge et de résolution,
//     et les trains qu'ils touchent. Sept incidents sont ajoutés aux six du prototype.
//  7. L'incident « Lorem ipsum dolor sit amet » est supprimé.
//  8. Le train annulé n'a plus d'écart « 0 min » : son départ réel est vide.
//  9. Le statut « à l'heure » ou « en retard » n'est plus écrit : il se calcule avec le seuil ci-dessous.
// 10. Un relevé de la veille, heure par heure, est ajouté. Il est inventé.
// 11. kpis, activity et delayCauses sont supprimés : les compteurs sont calculés.
//
// Lieux d'arrêt, durées de parcours et heures d'arrivée sont des hypothèses, sans source.
// Fabriqué une fois par design/outils/generer-scenario.mjs, puis modifiable à la main.

// Réglages : deux valeurs de travail, à faire confirmer par les régulateurs.
const reglages = {
  seuilRetardMin: 5,     // à partir de 5 min de retard au départ, un train est « en retard »
  delaiPrevenirMin: 60,  // délai pour prévenir le client d'un train arrêté (verbatim 4 : « dans l'heure »)
};

// Clients (inventés). Clé = code repris dans chaque train.
const clients = {
${Object.entries(clients).map(([code, c]) => `  ${code}: ${JSON.stringify({ nom: c.nom, telephone: c.telephone, courriel: c.courriel }).replace(/"([a-zA-Z]+)":/g, '$1: ').replace(/,(?=[a-zA-Z]+: )/g, ', ')},`).join('\n')}
};

// Trains du jour, dans l'ordre des départs prévus. depReel: null = train annulé.
${bloc('trains', trains.map(sansOrigine))}

// Arrêts en ligne. prevenuA: heure où le client a été prévenu dans le scénario ; null = à faire depuis la page.
${bloc('arrets', arrets)}

// Incidents. prisEnCharge et resolu : null tant que ce n'est pas fait.
${bloc('incidents', incidents.map(sansOrigine))}

// La veille, heure par heure (inventé). retardCumule en minutes depuis minuit, les autres en nombre de trains.
${bloc('hier', hier)}
`);
