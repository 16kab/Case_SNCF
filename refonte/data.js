// Tableau de marche — scénario d'une journée type, sur 24 heures.
// EXERCICE FICTIF. Ce fichier remplace case/prototype/data.js. Aucune date : seulement des heures.
// La page suit l'horloge du poste ; à la même heure, on voit les mêmes chiffres quel que soit le jour.
//
// MODIFICATIONS PAR RAPPORT AU PROTOTYPE (le brief les autorise à condition de les signaler) :
//  1. La date du 11/08/2026 disparaît : il ne reste que des heures.
//  2. Chaque train reçoit une heure d'arrivée (inventée : départ réel + durée supposée du parcours).
//  3. Chaque train reçoit un client ; les clients ont un téléphone et un courriel. Tout est inventé :
//     noms fictifs, numéros dans la racine 02 61 91 réservée par l'Arcep aux œuvres audiovisuelles
//     (décision n° 2018-0881), courriels sur le domaine .example réservé par la RFC 2606.
//  4. 38 trains sont ajoutés aux 10 du prototype (48 au total), pour couvrir la journée.
//     Les 10 trains du prototype gardent leurs heures et leurs écarts : LO-40312 à LO-40352.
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
  CVA: {nom: "Coopérative du Val d'Authion", telephone: "02 61 91 00 11", courriel: "regulation@cva.example"},
  TLC: {nom: "Terminal Loire Conteneurs", telephone: "02 61 91 00 18", courriel: "regulation@tlc.example"},
  CDC: {nom: "Carrières du Couesnon", telephone: "02 61 91 00 25", courriel: "regulation@cdc.example"},
  ADE: {nom: "Aciéries de l'Estuaire", telephone: "02 61 91 00 32", courriel: "regulation@ade.example"},
  LAM: {nom: "Logistique Auto Maine", telephone: "02 61 91 00 39", courriel: "regulation@lam.example"},
  CVL: {nom: "Chimie du Val de Loire", telephone: "02 61 91 00 46", courriel: "regulation@cvl.example"},
};

// Trains du jour, dans l'ordre des départs prévus. depReel: null = train annulé.
const trains = [
  {id: "LO-40250", de: "Angers", vers: "Saint-Nazaire", marchandise: "Céréales", loco: "BB 75051", wagons: 12, tonnage: 792, depPrevu: "00:15", depReel: "00:15", conducteur: "R. Leroy", client: "CVA", arrivee: "05:30"},
  {id: "LO-40256", de: "Angers", vers: "Saumur", marchandise: "Conteneurs", loco: "BB 75052", wagons: 19, tonnage: 1012.7, depPrevu: "00:50", depReel: "00:53", conducteur: "D. Besnard", client: "TLC", arrivee: "02:03"},
  {id: "LO-40262", de: "Angers", vers: "Nantes", marchandise: "Granulats", loco: "BB 75053", wagons: 26, tonnage: 1716, depPrevu: "01:25", depReel: "01:26", conducteur: "F. Tessier", client: "CDC", arrivee: "03:16"},
  {id: "LO-40268", de: "Rennes", vers: "Nantes", marchandise: "Acier", loco: "BB 75054", wagons: 18, tonnage: 1188, depPrevu: "02:00", depReel: "02:12", conducteur: "H. Jouan", client: "ADE", arrivee: "07:12"},
  {id: "LO-40274", de: "Saumur", vers: "Angers", marchandise: "Conteneurs", loco: "BB 75055", wagons: 25, tonnage: 1332.5, depPrevu: "02:40", depReel: "02:40", conducteur: "B. Ménard", client: "TLC", arrivee: "03:50"},
  {id: "LO-40280", de: "Nantes", vers: "Le Mans", marchandise: "Céréales", loco: "BB 75056", wagons: 17, tonnage: 1122, depPrevu: "03:15", depReel: "03:17", conducteur: "T. Briand", client: "CVA", arrivee: "06:47"},
  {id: "LO-40286", de: "Nantes", vers: "Rennes", marchandise: "Automobiles", loco: "BB 75057", wagons: 24, tonnage: 708, depPrevu: "03:50", depReel: "03:50", conducteur: "V. Lucas", client: "LAM", arrivee: "06:40"},
  {id: "LO-40292", de: "Saint-Nazaire", vers: "Rennes", marchandise: "Granulats", loco: "BB 75058", wagons: 16, tonnage: 1056, depPrevu: "04:25", depReel: "04:52", conducteur: "G. Poirier", client: "CDC", arrivee: "08:12"},
  {id: "LO-40298", de: "Le Mans", vers: "Nantes", marchandise: "Chimie", loco: "BB 75059", wagons: 23, tonnage: 1518, depPrevu: "05:00", depReel: "05:01", conducteur: "O. Chauvin", client: "CVL", arrivee: "08:31"},
  {id: "LO-40304", de: "Le Mans", vers: "Tours", marchandise: "Acier", loco: "BB 75060", wagons: 15, tonnage: 990, depPrevu: "05:20", depReel: "05:20", conducteur: "K. Renaud", client: "ADE", arrivee: "07:50"},
  {id: "LO-40312", de: "Nantes", vers: "Le Mans", marchandise: "Céréales", loco: "BB 75012", wagons: 22, tonnage: 1452, depPrevu: "05:40", depReel: "05:42", conducteur: "M. Perrin", client: "CVA", arrivee: "09:12"},
  {id: "LO-40318", de: "Saint-Nazaire", vers: "Angers", marchandise: "Conteneurs", loco: "BB 75031", wagons: 18, tonnage: 987.4, depPrevu: "06:15", depReel: "06:49", conducteur: "S. Hamon", client: "TLC", arrivee: "11:39"},
  {id: "LO-40321", de: "Rennes", vers: "Nantes", marchandise: "Granulats", loco: "BB 75008", wagons: 26, tonnage: 1820, depPrevu: "06:30", depReel: "06:31", conducteur: "L. Guérin", client: "CDC", arrivee: "09:21"},
  {id: "LO-40325", de: "Le Mans", vers: "Tours", marchandise: "Automobiles", loco: "BB 75044", wagons: 14, tonnage: 412.8, depPrevu: "07:05", depReel: "07:23", conducteur: "A. Morel", client: "LAM", arrivee: "09:53"},
  {id: "LO-40330", de: "Angers", vers: "Saumur", marchandise: "Céréales", loco: "BB 75019", wagons: 20, tonnage: 1320, depPrevu: "07:40", depReel: null, conducteur: null, client: "CVA", arrivee: null},
  {id: "LO-40334", de: "Saint-Nazaire", vers: "Rennes", marchandise: "Acier", loco: "BB 75027", wagons: 16, tonnage: 1104.3, depPrevu: "08:10", depReel: "08:58", conducteur: "C. Lebrun", client: "ADE", arrivee: "12:18"},
  {id: "LO-40339", de: "Nantes", vers: "Angers", marchandise: "Conteneurs", loco: "BB 75003", wagons: 19, tonnage: 1012.6, depPrevu: "08:45", depReel: "08:45", conducteur: "J. Robin", client: "TLC", arrivee: "13:53"},
  {id: "LO-40341", de: "Tours", vers: "Le Mans", marchandise: "Chimie", loco: "BB 75050", wagons: 12, tonnage: 744, depPrevu: "09:20", depReel: "09:31", conducteur: "N. Faure", client: "CVL", arrivee: "12:01"},
  {id: "LO-40343", de: "Nantes", vers: "Le Mans", marchandise: "Acier", loco: "BB 75090", wagons: 17, tonnage: 1122, depPrevu: "09:40", depReel: "09:49", conducteur: "A. Rolland", client: "ADE", arrivee: "13:19"},
  {id: "LO-40346", de: "Rennes", vers: "Saint-Nazaire", marchandise: "Granulats", loco: "BB 75015", wagons: 24, tonnage: 1680, depPrevu: "10:05", depReel: "10:52", conducteur: "E. Marchand", client: "CDC", arrivee: "16:02"},
  {id: "LO-40348", de: "Saint-Nazaire", vers: "Angers", marchandise: "Conteneurs", loco: "BB 75091", wagons: 20, tonnage: 1066, depPrevu: "10:20", depReel: "10:20", conducteur: "M. Kervella", client: "TLC", arrivee: "13:30"},
  {id: "LO-40350", de: "Angers", vers: "Nantes", marchandise: "Chimie", loco: "BB 75092", wagons: 13, tonnage: 858, depPrevu: "10:40", depReel: "10:57", conducteur: "S. Daniel", client: "CVL", arrivee: "12:47"},
  {id: "LO-40352", de: "Le Mans", vers: "Nantes", marchandise: "Céréales", loco: "BB 75036", wagons: 21, tonnage: 1386, depPrevu: "11:00", depReel: "11:04", conducteur: "P. Colin", client: "CVA", arrivee: "14:34"},
  {id: "LO-40355", de: "Le Mans", vers: "Tours", marchandise: "Automobiles", loco: "BB 75093", wagons: 15, tonnage: 442.5, depPrevu: "11:15", depReel: "11:17", conducteur: "L. Hervé", client: "LAM", arrivee: "13:47"},
  {id: "LO-40360", de: "Rennes", vers: "Saint-Nazaire", marchandise: "Céréales", loco: "BB 75061", wagons: 22, tonnage: 1452, depPrevu: "11:35", depReel: "11:39", conducteur: "I. Bouvier", client: "CVA", arrivee: "14:59"},
  {id: "LO-40366", de: "Saint-Nazaire", vers: "Angers", marchandise: "Conteneurs", loco: "BB 75062", wagons: 14, tonnage: 746.2, depPrevu: "12:05", depReel: "12:05", conducteur: "Y. Cadiou", client: "TLC", arrivee: "15:15"},
  {id: "LO-40372", de: "Tours", vers: "Le Mans", marchandise: "Granulats", loco: "BB 75063", wagons: 21, tonnage: 1386, depPrevu: "12:30", depReel: "12:46", conducteur: "R. Leroy", client: "CDC", arrivee: "17:36"},
  {id: "LO-40378", de: "Nantes", vers: "Angers", marchandise: "Acier", loco: "BB 75064", wagons: 13, tonnage: 858, depPrevu: "12:55", depReel: "12:57", conducteur: "D. Besnard", client: "ADE", arrivee: "14:47"},
  {id: "LO-40384", de: "Angers", vers: "Saint-Nazaire", marchandise: "Conteneurs", loco: "BB 75065", wagons: 20, tonnage: 1066, depPrevu: "13:20", depReel: "13:20", conducteur: "F. Tessier", client: "TLC", arrivee: "16:30"},
  {id: "LO-40390", de: "Angers", vers: "Saumur", marchandise: "Céréales", loco: "BB 75066", wagons: 12, tonnage: 792, depPrevu: "13:45", depReel: null, conducteur: null, client: "CVA", arrivee: null},
  {id: "LO-40396", de: "Angers", vers: "Nantes", marchandise: "Automobiles", loco: "BB 75067", wagons: 19, tonnage: 560.5, depPrevu: "14:10", depReel: "14:11", conducteur: "B. Ménard", client: "LAM", arrivee: "16:01"},
  {id: "LO-40402", de: "Rennes", vers: "Nantes", marchandise: "Granulats", loco: "BB 75068", wagons: 26, tonnage: 1716, depPrevu: "14:35", depReel: "14:38", conducteur: "T. Briand", client: "CDC", arrivee: "17:28"},
  {id: "LO-40408", de: "Saumur", vers: "Angers", marchandise: "Chimie", loco: "BB 75069", wagons: 18, tonnage: 1188, depPrevu: "15:00", depReel: "15:41", conducteur: "V. Lucas", client: "CVL", arrivee: "16:51"},
  {id: "LO-40414", de: "Nantes", vers: "Le Mans", marchandise: "Acier", loco: "BB 75070", wagons: 25, tonnage: 1650, depPrevu: "15:25", depReel: "15:25", conducteur: "G. Poirier", client: "ADE", arrivee: "18:55"},
  {id: "LO-40420", de: "Nantes", vers: "Rennes", marchandise: "Céréales", loco: "BB 75071", wagons: 17, tonnage: 1122, depPrevu: "15:50", depReel: "15:52", conducteur: "O. Chauvin", client: "CVA", arrivee: "20:52"},
  {id: "LO-40426", de: "Saint-Nazaire", vers: "Rennes", marchandise: "Conteneurs", loco: "BB 75072", wagons: 24, tonnage: 1279.2, depPrevu: "16:15", depReel: "16:15", conducteur: "K. Renaud", client: "TLC", arrivee: "19:35"},
  {id: "LO-40432", de: "Le Mans", vers: "Nantes", marchandise: "Granulats", loco: "BB 75073", wagons: 16, tonnage: 1056, depPrevu: "16:40", depReel: "16:49", conducteur: "I. Bouvier", client: "CDC", arrivee: "20:19"},
  {id: "LO-40438", de: "Le Mans", vers: "Tours", marchandise: "Acier", loco: "BB 75074", wagons: 23, tonnage: 1518, depPrevu: "17:05", depReel: "17:05", conducteur: "Y. Cadiou", client: "ADE", arrivee: "19:35"},
  {id: "LO-40444", de: "Rennes", vers: "Saint-Nazaire", marchandise: "Conteneurs", loco: "BB 75075", wagons: 15, tonnage: 799.5, depPrevu: "17:30", depReel: "17:31", conducteur: "R. Leroy", client: "TLC", arrivee: "20:51"},
  {id: "LO-40450", de: "Saint-Nazaire", vers: "Angers", marchandise: "Céréales", loco: "BB 75076", wagons: 22, tonnage: 1452, depPrevu: "17:55", depReel: "18:28", conducteur: "D. Besnard", client: "CVA", arrivee: "21:38"},
  {id: "LO-40456", de: "Tours", vers: "Le Mans", marchandise: "Automobiles", loco: "BB 75077", wagons: 14, tonnage: 413, depPrevu: "18:20", depReel: "18:20", conducteur: "F. Tessier", client: "LAM", arrivee: "23:10"},
  {id: "LO-40462", de: "Nantes", vers: "Angers", marchandise: "Granulats", loco: "BB 75078", wagons: 21, tonnage: 1386, depPrevu: "18:45", depReel: "18:47", conducteur: "H. Jouan", client: "CDC", arrivee: "20:37"},
  {id: "LO-40468", de: "Angers", vers: "Saint-Nazaire", marchandise: "Chimie", loco: "BB 75079", wagons: 13, tonnage: 858, depPrevu: "19:10", depReel: "19:10", conducteur: "B. Ménard", client: "CVL", arrivee: "22:20"},
  {id: "LO-40474", de: "Angers", vers: "Saumur", marchandise: "Acier", loco: "BB 75080", wagons: 20, tonnage: 1320, depPrevu: "19:35", depReel: "19:41", conducteur: "T. Briand", client: "ADE", arrivee: "20:51"},
  {id: "LO-40480", de: "Angers", vers: "Nantes", marchandise: "Céréales", loco: "BB 75081", wagons: 12, tonnage: 792, depPrevu: "19:55", depReel: "19:56", conducteur: "V. Lucas", client: "CVA", arrivee: "22:46"},
  {id: "LO-40486", de: "Rennes", vers: "Nantes", marchandise: "Conteneurs", loco: "BB 75082", wagons: 19, tonnage: 1012.7, depPrevu: "20:10", depReel: "20:10", conducteur: "G. Poirier", client: "TLC", arrivee: "23:00"},
  {id: "LO-40492", de: "Saumur", vers: "Angers", marchandise: "Granulats", loco: "BB 75083", wagons: 26, tonnage: 1716, depPrevu: "20:25", depReel: "20:47", conducteur: "O. Chauvin", client: "CDC", arrivee: "21:57"},
  {id: "LO-40498", de: "Rennes", vers: "Nantes", marchandise: "Acier", loco: "BB 75084", wagons: 18, tonnage: 1188, depPrevu: "20:40", depReel: "20:40", conducteur: "K. Renaud", client: "ADE", arrivee: "23:30"},
];

// Arrêts en ligne. prevenuA: heure où le client a été prévenu dans le scénario ; null = à faire depuis la page.
const arrets = [
  {train: "LO-40250", debut: "01:05", fin: "03:10", lieu: "Ancenis", incident: "INC-01", prevenuA: null, prevenuPar: null},
  {train: "LO-40268", debut: "03:40", fin: "05:50", lieu: "Redon", incident: "INC-02", prevenuA: "04:15", prevenuPar: "mail"},
  {train: "LO-40318", debut: "07:10", fin: "08:50", lieu: "Savenay", incident: "INC-03", prevenuA: null, prevenuPar: null},
  {train: "LO-40339", debut: "09:12", fin: "12:30", lieu: "Ancenis", incident: "INC-07", prevenuA: "09:40", prevenuPar: "téléphone"},
  {train: "LO-40346", debut: "11:20", fin: "13:10", lieu: "Messac-Guipry", incident: "INC-08", prevenuA: null, prevenuPar: null},
  {train: "LO-40372", debut: "14:25", fin: "16:45", lieu: "Château-du-Loir", incident: "INC-09", prevenuA: null, prevenuPar: null},
  {train: "LO-40420", debut: "17:15", fin: "19:25", lieu: "Redon", incident: "INC-10", prevenuA: "17:50", prevenuPar: "téléphone"},
  {train: "LO-40456", debut: "20:00", fin: "22:20", lieu: "Château-du-Loir", incident: "INC-12", prevenuA: null, prevenuPar: null},
  {train: "LO-40480", debut: "21:30", fin: "22:30", lieu: "Ancenis", incident: "INC-13", prevenuA: null, prevenuPar: null},
];

// Incidents. prisEnCharge et resolu : null tant que ce n'est pas fait.
const incidents = [
  {id: "INC-01", titre: "Rupture d'attelage", lieu: "Ancenis", gravite: "Haute", ouvert: "00:55", prisEnCharge: "01:30", resolu: "03:05", trains: ["LO-40250"]},
  {id: "INC-02", titre: "Aiguille en dérangement", lieu: "Redon", gravite: "Moyenne", ouvert: "03:30", prisEnCharge: "04:10", resolu: "05:45", trains: ["LO-40268"]},
  {id: "INC-03", titre: "Défaut radio sol-train", lieu: "Saint-Nazaire", gravite: "Haute", ouvert: "06:10", prisEnCharge: null, resolu: "13:30", trains: ["LO-40318"]},
  {id: "INC-04", titre: "Retard équipe relève", lieu: "Le Mans", gravite: "Moyenne", ouvert: "07:20", prisEnCharge: "07:30", resolu: "08:15", trains: []},
  {id: "INC-05", titre: "Animal sur voie", lieu: "Sablé", gravite: "Basse", ouvert: "07:55", prisEnCharge: "08:05", resolu: "08:40", trains: []},
  {id: "INC-06", titre: "Wagon frein bloqué", lieu: "Angers St-Serge", gravite: "Moyenne", ouvert: "08:30", prisEnCharge: "09:00", resolu: "12:15", trains: []},
  {id: "INC-07", titre: "Caténaire endommagée", lieu: "Ancenis", gravite: "Haute", ouvert: "09:12", prisEnCharge: "11:55", resolu: "12:25", trains: ["LO-40339"]},
  {id: "INC-08", titre: "Signalisation HS - PN 214", lieu: "Savenay", gravite: "Critique", ouvert: "10:47", prisEnCharge: "12:10", resolu: "13:05", trains: ["LO-40346"]},
  {id: "INC-09", titre: "Panne de locomotive", lieu: "Château-du-Loir", gravite: "Haute", ouvert: "14:20", prisEnCharge: "14:50", resolu: "16:40", trains: ["LO-40372"]},
  {id: "INC-10", titre: "Obstacle sur la voie", lieu: "Redon", gravite: "Critique", ouvert: "17:10", prisEnCharge: "17:25", resolu: "19:20", trains: ["LO-40420"]},
  {id: "INC-11", titre: "Passage à niveau en dérangement", lieu: "Savenay", gravite: "Moyenne", ouvert: "18:30", prisEnCharge: "19:00", resolu: "20:10", trains: []},
  {id: "INC-12", titre: "Rail cassé", lieu: "Château-du-Loir", gravite: "Critique", ouvert: "19:55", prisEnCharge: "20:20", resolu: "22:15", trains: ["LO-40456"]},
  {id: "INC-13", titre: "Défaut de signalisation", lieu: "Ancenis", gravite: "Haute", ouvert: "21:25", prisEnCharge: "21:45", resolu: "22:25", trains: ["LO-40480"]},
];

// La veille, heure par heure (inventé). retardCumule en minutes depuis minuit, les autres en nombre de trains.
const hier = [
  {heure: 0, arretes: 0, enRetard: 0, retardCumule: 0, enCirculation: 1},
  {heure: 1, arretes: 0, enRetard: 1, retardCumule: 6, enCirculation: 3},
  {heure: 2, arretes: 1, enRetard: 1, retardCumule: 12, enCirculation: 3},
  {heure: 3, arretes: 1, enRetard: 0, retardCumule: 25, enCirculation: 4},
  {heure: 4, arretes: 0, enRetard: 1, retardCumule: 38, enCirculation: 4},
  {heure: 5, arretes: 0, enRetard: 1, retardCumule: 55, enCirculation: 6},
  {heure: 6, arretes: 0, enRetard: 2, retardCumule: 70, enCirculation: 7},
  {heure: 7, arretes: 1, enRetard: 3, retardCumule: 110, enCirculation: 6},
  {heure: 8, arretes: 1, enRetard: 3, retardCumule: 140, enCirculation: 6},
  {heure: 9, arretes: 0, enRetard: 4, retardCumule: 185, enCirculation: 6},
  {heure: 10, arretes: 0, enRetard: 4, retardCumule: 205, enCirculation: 7},
  {heure: 11, arretes: 0, enRetard: 5, retardCumule: 215, enCirculation: 8},
  {heure: 12, arretes: 1, enRetard: 3, retardCumule: 240, enCirculation: 8},
  {heure: 13, arretes: 1, enRetard: 1, retardCumule: 270, enCirculation: 7},
  {heure: 14, arretes: 0, enRetard: 1, retardCumule: 285, enCirculation: 8},
  {heure: 15, arretes: 0, enRetard: 2, retardCumule: 300, enCirculation: 6},
  {heure: 16, arretes: 1, enRetard: 2, retardCumule: 320, enCirculation: 7},
  {heure: 17, arretes: 0, enRetard: 3, retardCumule: 335, enCirculation: 7},
  {heure: 18, arretes: 0, enRetard: 2, retardCumule: 345, enCirculation: 8},
  {heure: 19, arretes: 1, enRetard: 1, retardCumule: 365, enCirculation: 7},
  {heure: 20, arretes: 0, enRetard: 1, retardCumule: 370, enCirculation: 9},
  {heure: 21, arretes: 0, enRetard: 2, retardCumule: 388, enCirculation: 7},
  {heure: 22, arretes: 1, enRetard: 2, retardCumule: 395, enCirculation: 4},
  {heure: 23, arretes: 0, enRetard: 1, retardCumule: 395, enCirculation: 1},
];
