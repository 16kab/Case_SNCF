// Mock data - TODO: connect to real API
const kpis = [
  { title: "Taux de ponctualité", value: 94.2, suffix: "%", change: "+2.4%", icon: "🚆", color: "from-indigo-500 to-purple-500" },
  { title: "Trains en circulation", value: 47, suffix: "", change: "+5", icon: "🚄", color: "from-pink-500 to-rose-500" },
  { title: "Retard cumulé", value: 312, suffix: " min", change: "+12%", icon: "⏱️", color: "from-amber-400 to-orange-500" },
  { title: "Incidents ouverts", value: 12, suffix: "", change: "-3", icon: "⚠️", color: "from-red-500 to-pink-600" },
  { title: "Wagons disponibles", value: 186, suffix: "", change: "+8.1%", icon: "🚃", color: "from-emerald-400 to-teal-500" },
  { title: "Tonnage transporté", value: 1284.5, suffix: " t", change: "+4.2%", icon: "📦", color: "from-sky-400 to-blue-500" },
  { title: "CO2 évité", value: 38.7, suffix: " t", change: "+1.9%", icon: "🌱", color: "from-lime-400 to-green-500" },
  { title: "Satisfaction client", value: 4.3, suffix: "/5", change: "+0.2", icon: "⭐", color: "from-violet-500 to-fuchsia-500" },
];

const activity = {
  labels: ["06h", "07h", "08h", "09h", "10h", "11h", "12h", "13h", "14h"],
  data: [12, 28, 41, 39, 44, 47, 43, 46, 47],
  data2: [3, 9, 14, 11, 18, 22, 19, 25, 21],
};

const delayCauses = {
  labels: ["Infrastructure", "Matériel", "Météo", "Personnel", "Client", "Travaux", "Autre"],
  data: [31, 22, 14, 11, 9, 8, 5],
};

const trains = [
  { id: "LO-40312", ligne: "Nantes → Le Mans", type: "Céréales", loco: "BB 75012", wagons: 22, tonnage: 1452.0, depPrevu: "11/08/2026 05:40", depReel: "11/08/2026 05:42", ecart: 2, statut: "En route", conducteur: "M. Perrin" },
  { id: "LO-40318", ligne: "Saint-Nazaire → Angers", type: "Conteneurs", loco: "BB 75031", wagons: 18, tonnage: 987.4, depPrevu: "11/08/2026 06:15", depReel: "11/08/2026 06:49", ecart: 34, statut: "Retard", conducteur: "S. Hamon" },
  { id: "LO-40321", ligne: "Rennes → Nantes", type: "Granulats", loco: "BB 75008", wagons: 26, tonnage: 1820.0, depPrevu: "11/08/2026 06:30", depReel: "11/08/2026 06:31", ecart: 1, statut: "En route", conducteur: "L. Guérin" },
  { id: "LO-40325", ligne: "Le Mans → Tours", type: "Automobiles", loco: "BB 75044", wagons: 14, tonnage: 412.8, depPrevu: "11/08/2026 07:05", depReel: "11/08/2026 07:23", ecart: 18, statut: "Retard", conducteur: "A. Morel" },
  { id: "LO-40330", ligne: "Angers → Saumur", type: "Céréales", loco: "BB 75019", wagons: 20, tonnage: 1320.0, depPrevu: "11/08/2026 07:40", depReel: "-", ecart: 0, statut: "Annulé", conducteur: "-" },
  { id: "LO-40334", ligne: "Saint-Nazaire → Rennes", type: "Acier", loco: "BB 75027", wagons: 16, tonnage: 1104.3, depPrevu: "11/08/2026 08:10", depReel: "11/08/2026 08:58", ecart: 48, statut: "Retard", conducteur: "C. Lebrun" },
  { id: "LO-40339", ligne: "Nantes → Angers", type: "Conteneurs", loco: "BB 75003", wagons: 19, tonnage: 1012.6, depPrevu: "11/08/2026 08:45", depReel: "11/08/2026 08:45", ecart: 0, statut: "En route", conducteur: "J. Robin" },
  { id: "LO-40341", ligne: "Tours → Le Mans", type: "Chimie", loco: "BB 75050", wagons: 12, tonnage: 744.0, depPrevu: "11/08/2026 09:20", depReel: "11/08/2026 09:31", ecart: 11, statut: "Retard", conducteur: "N. Faure" },
  { id: "LO-40346", ligne: "Rennes → Saint-Nazaire", type: "Granulats", loco: "BB 75015", wagons: 24, tonnage: 1680.0, depPrevu: "11/08/2026 10:05", depReel: "11/08/2026 10:52", ecart: 47, statut: "Bloqué", conducteur: "E. Marchand" },
  { id: "LO-40352", ligne: "Le Mans → Nantes", type: "Céréales", loco: "BB 75036", wagons: 21, tonnage: 1386.0, depPrevu: "11/08/2026 11:00", depReel: "11/08/2026 11:04", ecart: 4, statut: "En route", conducteur: "P. Colin" },
];

const incidents = [
  { titre: "Signalisation HS - PN 214", lieu: "Savenay", gravite: "Critique", heure: "10:47", statut: "Ouvert" },
  { titre: "Caténaire endommagée", lieu: "Ancenis", gravite: "Haute", heure: "09:12", statut: "Ouvert" },
  { titre: "Wagon frein bloqué", lieu: "Angers St-Serge", gravite: "Moyenne", heure: "08:30", statut: "En cours" },
  { titre: "Animal sur voie", lieu: "Sablé", gravite: "Basse", heure: "07:55", statut: "Résolu" },
  { titre: "Retard équipe relève", lieu: "Le Mans", gravite: "Moyenne", heure: "07:20", statut: "Résolu" },
  { titre: "Lorem ipsum dolor sit amet", lieu: "Rennes", gravite: "Basse", heure: "06:45", statut: "Résolu" },
  { titre: "Défaut radio sol-train", lieu: "Saint-Nazaire", gravite: "Haute", heure: "06:10", statut: "Ouvert" },
];
