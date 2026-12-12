// Tableau de marche — calculs et affichage de la page d'accueil.
// Les données sont dans data.js (reglages, clients, trains, arrets, incidents, hier).
//
// Plan du fichier :
//   1. Réglages de comportement
//   2. Heures : lecture, écriture, horloge
//   3. etatA(t) : tout ce que la page affiche, calculé pour une heure donnée
//   4. Mémoire du navigateur : qui a été prévenu aujourd'hui
//   5. Affichage : un petit gabarit par bloc
//   6. Actions : ce que font les boutons
//   7. Démarrage et mise à jour de chaque minute

// ---------------------------------------------------------------------------
// 1. Réglages de comportement
// ---------------------------------------------------------------------------

// Point T-8a, tranché par Alexis le 12/12 (D-052) : option B, la page demande une confirmation.
// true  : après « Téléphone » ou « Mail », la page demande « Client prévenu » ou « Pas joint ».
// false : choisir le moyen suffit, le décompte s'arrête aussitôt.
const DEMANDER_CONFIRMATION = true;

// Ordre de gravité des incidents, du plus grave au moins grave.
const GRAVITES = ['Critique', 'Haute', 'Moyenne', 'Basse'];

// ---------------------------------------------------------------------------
// 2. Heures
// ---------------------------------------------------------------------------

// "11:48" → 708 (minutes depuis minuit)
const minutes = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
// 708 → "11 h 48". Espaces insécables : une heure ne se coupe pas en fin de ligne.
const heure = (m) => `${Math.floor(m / 60)}\u00a0h\u00a0${String(m % 60).padStart(2, '0')}`;
// 156 → "2 h 36" ; 28 → "28 min"
const duree = (m) => (m < 60 ? `${m}\u00a0min` : `${Math.floor(m / 60)}\u00a0h\u00a0${String(m % 60).padStart(2, '0')}`);
const nombre = (n) => n.toLocaleString('fr-FR');
const pluriel = (n, mot) => `${nombre(n)} ${mot}${n > 1 ? 's' : ''}`;

// Heure forcée par l'adresse, pour les captures et la démonstration : index.html?heure=11:48
const heureForcee = (() => {
  const valeur = new URLSearchParams(location.search).get('heure');
  return valeur && /^([01]?\d|2[0-3]):[0-5]\d$/.test(valeur) ? minutes(valeur) : null;
})();

// L'heure que la page affiche : celle de l'adresse si elle est donnée, sinon celle du poste.
function maintenant() {
  const d = new Date();
  return heureForcee ?? d.getHours() * 60 + d.getMinutes();
}
// "2026-12-12" : sert à effacer la mémoire quand on change de jour.
const jourDuPoste = () => new Date().toLocaleDateString('fr-CA');

// ---------------------------------------------------------------------------
// 3. État de la page à une heure donnée
// ---------------------------------------------------------------------------

// Où en est un train à l'heure t ?
function situationDuTrain(train, t) {
  const prevu = minutes(train.depPrevu);
  if (t < prevu) return { statut: 'prevu' };
  if (train.depReel === null) return { statut: 'annule' };

  const parti = minutes(train.depReel);
  // Pas encore parti : le retard grandit avec l'heure. Parti : le retard est l'écart au départ.
  const retard = t < parti ? t - prevu : parti - prevu;
  const enRetard = retard >= reglages.seuilRetardMin;

  if (t < parti) return { statut: 'attendu', retard, enRetard };
  if (t >= minutes(train.arrivee)) return { statut: 'arrive', retard, enRetard };

  const arret = arrets.find((a) => a.train === train.id && minutes(a.debut) <= t && t < minutes(a.fin));
  if (arret) return { statut: 'arrete', retard, enRetard, arret };
  return { statut: 'en-circulation', retard, enRetard };
}

// Où en est l'information du client pour un train arrêté ?
// `declarations` vient de la mémoire du navigateur ; elle passe avant le scénario.
function informationClient(arret, t, declarations) {
  const debut = minutes(arret.debut);
  const limite = debut + reglages.delaiPrevenirMin;
  const base = { depuis: t - debut, limite, reste: limite - t };
  const d = declarations[arret.train];

  if (d && d.etat === 'prevenu') return { ...base, etat: 'prevenu', a: d.a, par: d.par, apres: d.a - debut };
  if (d && d.etat === 'en-cours') return { ...base, etat: 'en-cours', a: d.a, par: d.par };
  // Le scénario prévoit que le client a été prévenu, sauf si l'utilisateur a annulé.
  if (!d && arret.prevenuA && minutes(arret.prevenuA) <= t) {
    return { ...base, etat: 'prevenu', a: minutes(arret.prevenuA), par: arret.prevenuPar, apres: minutes(arret.prevenuA) - debut };
  }
  return { ...base, etat: t >= limite ? 'depasse' : 'a-prevenir' };
}

// Compare un compteur à sa valeur d'hier. `plusEst` : ce que veut dire une hausse.
// `ecrire` : comment écrire l'écart (un nombre, ou une durée pour le retard cumulé).
function comparer(aujourdhui, hierValeur, plusEst, ecrire = nombre) {
  const ecart = aujourdhui - hierValeur;
  const texte = ecart === 0 ? 'comme hier' : `${ecrire(Math.abs(ecart))} de ${ecart > 0 ? 'plus' : 'moins'} qu'hier`;
  let sens = null; // null : ni bon ni mauvais (trains en circulation)
  if (plusEst) sens = ecart === 0 ? 'stable' : (ecart > 0) === (plusEst === 'degradation') ? 'degradation' : 'amelioration';
  return { texte, sens };
}

// Tout ce que la page affiche, pour l'heure t (en minutes depuis minuit).
function etatA(t, declarations = {}) {
  const suivis = trains.map((train) => ({ train, client: clients[train.client], ...situationDuTrain(train, t) }));
  const par = (statut) => suivis.filter((s) => s.statut === statut);

  // Trains arrêtés : délai dépassé d'abord, puis par temps restant, puis clients déjà prévenus.
  const rang = { depasse: 0, 'a-prevenir': 1, 'en-cours': 1, prevenu: 2 };
  const arretes = par('arrete')
    .map((s) => ({ ...s, incident: incidents.find((i) => i.id === s.arret.incident), info: informationClient(s.arret, t, declarations) }))
    .sort((a, b) => rang[a.info.etat] - rang[b.info.etat] || a.info.reste - b.info.reste);

  // Autres trains à surveiller : annulés, puis en retard, du plus fort au plus faible retard.
  const annules = par('annule');
  const enRetard = suivis.filter((s) => (s.statut === 'attendu' || s.statut === 'en-circulation') && s.enRetard)
    .sort((a, b) => b.retard - a.retard);
  const aLHeure = par('en-circulation').filter((s) => !s.enRetard);
  const arrives = par('arrive');

  // Incidents : ouverts ou en cours, du plus grave au moins grave ; résolus à part.
  const connus = incidents.filter((i) => minutes(i.ouvert) <= t).map((i) => ({
    ...i,
    statut: i.resolu && minutes(i.resolu) <= t ? 'Résolu' : i.prisEnCharge && minutes(i.prisEnCharge) <= t ? 'En cours' : 'Ouvert',
  }));
  const incidentsOuverts = connus.filter((i) => i.statut !== 'Résolu')
    .sort((a, b) => GRAVITES.indexOf(a.gravite) - GRAVITES.indexOf(b.gravite) || minutes(a.ouvert) - minutes(b.ouvert));
  const incidentsResolus = connus.filter((i) => i.statut === 'Résolu');

  // Retard cumulé (décision d'Alexis, D-066 : il remplace la ponctualité au départ) : les minutes de
  // retard au départ, additionnées pour tous les trains partis depuis minuit. Un départ en avance compte zéro.
  const partis = suivis.filter((s) => s.train.depReel !== null && minutes(s.train.depReel) <= t);
  const retardCumule = partis.reduce((somme, s) => somme + Math.max(0, minutes(s.train.depReel) - minutes(s.train.depPrevu)), 0);
  const enCirculation = par('en-circulation').length + arretes.length;

  const veille = hier[Math.floor(t / 60)];
  const compteurs = [
    { nom: 'Trains arrêtés', valeur: nombre(arretes.length), ...comparer(arretes.length, veille.arretes, 'degradation') },
    { nom: 'Trains en retard', valeur: nombre(enRetard.length), ...comparer(enRetard.length, veille.enRetard, 'degradation') },
    { nom: 'Retard cumulé', valeur: duree(retardCumule), rapport: `sur ${pluriel(partis.length, 'départ')}`, ...comparer(retardCumule, veille.retardCumule, 'degradation', duree) },
    { nom: 'Trains en circulation', valeur: nombre(enCirculation), rapport: `sur ${trains.length} prévus`, ...comparer(enCirculation, veille.enCirculation, null) },
  ];

  return { t, compteurs, arretes, annules, enRetard, aLHeure, arrives, incidentsOuverts, incidentsResolus };
}

// ---------------------------------------------------------------------------
// 4. Mémoire du navigateur (pas de back-end) : effacée quand le jour change
// ---------------------------------------------------------------------------

const CLE = 'tableau-de-marche';
function lireMemoire() {
  try {
    const m = JSON.parse(localStorage.getItem(CLE));
    if (m && m.jour === jourDuPoste()) return m.declarations;
  } catch { /* mémoire illisible ou indisponible : on repart de zéro */ }
  return {};
}
function ecrireMemoire(declarations) {
  try { localStorage.setItem(CLE, JSON.stringify({ jour: jourDuPoste(), declarations })); } catch { /* navigation privée : rien n'est gardé */ }
}

// ---------------------------------------------------------------------------
// 5. Affichage
// ---------------------------------------------------------------------------

// Ce que l'utilisateur a ouvert ou déplié : gardé d'une mise à jour à l'autre.
const vue = {
  declarations: lireMemoire(),
  choixOuvert: null,          // identifiant du train dont on choisit « Téléphone » ou « Mail »
  contactOuvert: null,        // train en retard dont le contact est ouvert (D-071)
  lignesDepliees: new Set(),  // trains dont le détail est déplié
  replisOuverts: new Set(),   // listes repliées qui ont été ouvertes
  depasses: null,             // trains en délai dépassé à la dernière mise à jour (pour l'annonce)
};

const $ = (id) => document.getElementById(id);
// Le contact du client d'un train en retard (D-071) se range à part de celui d'un train arrêté :
// le même train peut être en retard le matin et arrêté plus tard.
const cleContact = (train) => `contact:${train}`;
// Tout texte venu des données passe par ici avant d'entrer dans la page.
const e = (texte) => String(texte ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Icône décorative (Material Icons, police locale) : le mot est toujours écrit à côté.
const icone = (nom) => `<span class="icone" aria-hidden="true">${nom}</span>`;
// Étiquette de statut : une forme (design/extensions.css), une icône et un mot. Jamais la couleur seule.
const etiquette = (forme, nomIcone, texte) => `<span class="etiquette etiquette-${forme}">${icone(nomIcone)}${texte}</span>`;
// Comparaison à hier (décision d'Alexis, D-069) : un glyphe nu à côté de l'écart, plus de mot.
// Point d'exclamation pour une dégradation, coche pour une amélioration ; rien si le chiffre est
// le même qu'hier ou n'est ni bon ni mauvais. Le sens reste écrit pour les lecteurs d'écran.
const GLYPHE = { degradation: 'priority_high', amelioration: 'check' };
const SENS = { degradation: 'Dégradation', amelioration: 'Amélioration', stable: 'Stable' };
const GRAVITE = {
  Critique: ['critique-plein', 'error'],
  Haute: ['critique-clair', 'error_outline'],
  Moyenne: ['avertissement', 'warning'],
  Basse: ['neutre', 'info'],
};

function gabaritCompteur(c) {
  return `<li class="compteur">
    <p class="compteur-nom">${e(c.nom)}</p>
    <p class="compteur-valeur">${e(c.valeur)}${c.rapport ? ` <span class="compteur-rapport">${e(c.rapport)}</span>` : ''}</p>
    <p class="compteur-hier compteur-hier-${c.sens ?? 'neutre'}">${GLYPHE[c.sens] ? icone(GLYPHE[c.sens]) : ''}${c.sens ? `<span class="visuellement-cache">${SENS[c.sens]} : </span>` : ''}${e(c.texte)}</p>
  </li>`;
}

// Liens natifs : c'est l'appareil qui appelle ou qui ouvre la messagerie.
const lienTelephone = (client) => `tel:+33${client.telephone.replace(/\s/g, '').slice(1)}`;
function lienMail(s) {
  const { train, client, arret, incident } = s;
  const objet = `Train ${train.id} arrêté à ${arret.lieu} depuis ${heure(minutes(arret.debut))}`;
  const corps = [
    'Bonjour,', '',
    `Votre train ${train.id} (${train.de} → ${train.vers}, ${train.marchandise.toLowerCase()}) est arrêté à ${arret.lieu} depuis ${heure(minutes(arret.debut))}.`,
    `Cause : ${incident.titre}, à ${incident.lieu}.`,
    'Nous vous tiendrons informé de la reprise.', '',
    'La régulation',
  ].join('\n');
  const simple = (texte) => texte.replace(/\u00a0/g, ' ');
  return `mailto:${client.courriel}?subject=${encodeURIComponent(simple(objet))}&body=${encodeURIComponent(simple(corps))}`;
}

// Courriel pour un train en retard (D-071) ou annulé (décision d'Alexis du 12/12 : « le bouton aussi sur le
// train annulé ») : même principe que pour un train arrêté, autre objet.
function lienMailRetard(s) {
  const { train, client, statut, retard } = s;
  const annule = statut === 'annule';
  const objet = annule ? `Train ${train.id} annulé` : `Train ${train.id} en retard de ${duree(retard)}`;
  const fait = annule
    ? `est annulé : il devait partir à ${heure(minutes(train.depPrevu))}.`
    : statut === 'attendu'
    ? `n'est pas encore parti : il était prévu à ${heure(minutes(train.depPrevu))}.`
    : `est parti à ${heure(minutes(train.depReel))} au lieu de ${heure(minutes(train.depPrevu))}, soit ${duree(retard)} de retard.`;
  const corps = [
    'Bonjour,', '',
    `Votre train ${train.id} (${train.de} → ${train.vers}, ${train.marchandise.toLowerCase()}) ${fait}`,
    annule ? 'Nous vous tiendrons informé de la suite.' : 'Nous vous tiendrons informé de son avancement.', '',
    'La régulation',
  ].join('\n');
  const simple = (texte) => texte.replace(/\u00a0/g, ' ');
  return `mailto:${client.courriel}?subject=${encodeURIComponent(simple(objet))}&body=${encodeURIComponent(simple(corps))}`;
}

// La partie droite d'un train arrêté : l'échéance et l'action, selon l'état.
function gabaritAction(s) {
  const { train, client, info } = s;
  const id = e(train.id);
  const bouton = (action, texte, classe, extra = '') =>
    `<button type="button" class="bouton ${classe}" data-action="${action}" data-train="${id}" data-cle="${action}-${id}"${extra}>${texte}</button>`;
  // Délai dépassé (décisions d'Alexis du 12/12) : une mention rouge le dit sous le bouton, en petit ; le bouton
  // reste le bouton bleu ordinaire (« remet le bouton en bleu mais laisse le texte en rouge en dessous »).
  // La mention remplace « Reste … » : le temps qui reste et le dépassement ne s'affichent jamais ensemble.
  const depasse = info.reste <= 0;
  const principal = 'bouton-principal';
  const mention = (place) => `<p class="mention-depasse mention-${place}">Délai dépassé depuis ${duree(-info.reste)}</p>`;
  const echeance = depasse
    ? mention('dessus')
    : `<p class="echeance"><span class="echeance-reste">Reste ${duree(info.reste)}</span> <span class="echeance-detail">avant ${heure(info.limite)}</span></p>`;

  if (info.etat === 'prevenu') {
    return `<p class="prevenu">${etiquette('succes', 'check_circle', `Client prévenu à ${heure(info.a)}`)}<br>
      <span class="echeance-detail">par ${e(info.par)}, ${duree(info.apres)} après l'arrêt</span></p>
      ${bouton('annuler', 'Pas prévenu', 'bouton-discret', ` aria-label="Pas prévenu : le client de ${id} n\'a pas été prévenu"`)}`;
  }
  if (info.etat === 'en-cours') {
    return `${echeance}
      <p class="echeance-detail">${info.par === 'mail' ? 'Mail ouvert' : 'Appel lancé'} à ${heure(info.a)}</p>
      ${bouton('confirmer', 'Client prévenu', `${principal} bouton-parcours`)}
      ${bouton('reessayer', 'Pas joint, réessayer', 'bouton-secondaire bouton-parcours')}`;
  }
  if (vue.choixOuvert === train.id) {
    return `${echeance}
      <a class="bouton ${principal} bouton-parcours bouton-double" href="${e(lienTelephone(client))}" data-action="moyen" data-moyen="téléphone" data-train="${id}" data-cle="telephone-${id}">${icone('call')}<b>Téléphone</b><span>${e(client.telephone)}</span></a>
      <a class="bouton ${principal} bouton-parcours bouton-double" href="${e(lienMail(s))}" data-action="moyen" data-moyen="mail" data-train="${id}" data-cle="mail-${id}">${icone('mail')}<b>Mail</b><span>message déjà rédigé</span></a>
      ${bouton('retour', 'Retour', 'bouton-secondaire')}`;
  }
  const prevenir = bouton('prevenir', 'Prévenir le client', `${principal} bouton-parcours`, ` aria-label="Prévenir le client de ${id}"`);
  return depasse ? `${prevenir}${mention('dessous')}` : `${echeance}${prevenir}`;
}

function gabaritArrete(s) {
  const { train, client, arret, incident, info } = s;
  return `<li class="arret">
    <div class="arret-texte">
      <p class="arret-train">${e(train.id)} · ${e(train.de)} → ${e(train.vers)}</p>
      <p class="arret-etat">${etiquette('critique-plein', 'error', `Arrêté depuis ${heure(minutes(arret.debut))}`)} <span>${e(arret.lieu)}</span></p>
      <p class="arret-detail">Client : <b>${e(client.nom)}</b> · ${e(train.marchandise)}</p>
      <p class="arret-detail">${e(incident.titre)}, à ${e(incident.lieu)}</p>
    </div>
    <div class="arret-action">${gabaritAction(s)}</div>
  </li>`;
}

// Train en retard (décision d'Alexis, D-071) : contacter le client, depuis la ligne.
// Même déroulé que pour un train arrêté (téléphone ou mail, puis confirmation), sans délai ni décompte.
function gabaritContact(s, contact, ouvert) {
  const { train, client } = s;
  const id = e(train.id);
  const bouton = (action, texte, classe) =>
    `<button type="button" class="bouton ${classe}" data-action="${action}" data-train="${id}" data-cle="${action}-${id}">${texte}</button>`;
  let contenu = '';
  if (contact?.etat === 'en-cours') {
    contenu = `<p>${contact.par === 'mail' ? 'Mail ouvert' : 'Appel lancé'} à ${heure(contact.a)} · ${e(client.nom)}</p>
      ${bouton('contactConfirmer', 'Client contacté', 'bouton-principal')}
      ${bouton('contactReessayer', 'Pas joint, réessayer', 'bouton-secondaire')}`;
  } else if (ouvert && contact?.etat === 'prevenu') {
    contenu = `<p>${e(client.nom)} : contacté à ${heure(contact.a)} par ${e(contact.par)}</p>
      ${bouton('contactRetour', 'Fermer', 'bouton-secondaire')}
      ${bouton('contactAnnuler', 'Pas contacté', 'bouton-discret')}`;
  } else if (ouvert) {
    contenu = `<p>Contacter ${e(client.nom)}</p>
      <a class="bouton bouton-principal bouton-double" href="${e(lienTelephone(client))}" data-action="contactMoyen" data-moyen="téléphone" data-train="${id}" data-cle="contactTelephone-${id}">${icone('call')}<b>Téléphone</b><span>${e(client.telephone)}</span></a>
      <a class="bouton bouton-principal bouton-double" href="${e(lienMailRetard(s))}" data-action="contactMoyen" data-moyen="mail" data-train="${id}" data-cle="contactMail-${id}">${icone('mail')}<b>Mail</b><span>message déjà rédigé</span></a>
      ${bouton('contactRetour', 'Retour', 'bouton-secondaire')}`;
  }
  return `<div class="contact" id="contact-${id}"${contenu ? '' : ' hidden'}>${contenu}</div>`;
}

// Une ligne de train dépliable : le statut à droite, le détail (locomotive, wagons…) au dépli.
function gabaritTrain(s) {
  const { train, client, statut, retard } = s;
  const id = e(train.id);
  const ouvert = vue.lignesDepliees.has(train.id);
  const mot = statut === 'annule' ? 'Annulé' : s.enRetard ? `Retard ${duree(retard)}` : statut === 'arrive' ? `Arrivé à ${heure(minutes(train.arrivee))}` : 'À l\'heure';
  const horaire = statut === 'annule' ? `départ prévu ${heure(minutes(train.depPrevu))}`
    : statut === 'attendu' ? `prévu à ${heure(minutes(train.depPrevu))}, pas encore parti`
    : retard > 0 ? `parti à ${heure(minutes(train.depReel))} au lieu de ${heure(minutes(train.depPrevu))}`
    : `parti à ${heure(minutes(train.depReel))}`;
  // Train en retard et pas encore arrivé (D-071), ou train annulé (décision d'Alexis du 12/12) :
  // un bouton pour contacter le client, et la mention du contact.
  const aContacter = statut === 'annule' || (s.enRetard && (statut === 'attendu' || statut === 'en-circulation'));
  const contact = aContacter ? vue.declarations[cleContact(train.id)] : null;
  const contactOuvert = aContacter && vue.contactOuvert === train.id;
  const contacte = contact?.etat === 'prevenu'
    ? `<span class="ligne-detail ligne-contacte">${icone('check')}Client contacté à ${heure(contact.a)} par ${e(contact.par)}</span>` : '';
  const boutonContact = aContacter
    ? `<button type="button" class="bouton-icone" data-action="contacter" data-train="${id}" data-cle="contacter-${id}" aria-label="Contacter le client de ${id}" aria-expanded="${contactOuvert || contact?.etat === 'en-cours'}" aria-controls="contact-${id}">${icone('call')}</button>
    ${gabaritContact(s, contact, contactOuvert)}` : '';
  return `<li class="ligne">
    <button type="button" class="ligne-bouton${contacte ? ' ligne-avec-mention' : ''}" data-action="deplier" data-train="${id}" data-cle="deplier-${id}" aria-expanded="${ouvert}" aria-controls="detail-${id}">
      <span class="ligne-repere">${id}</span>
      <span class="ligne-texte">${e(train.de)} → ${e(train.vers)} · ${e(train.marchandise)}<span class="ligne-detail">${e(client.nom)} · ${horaire}</span></span>
      ${contacte}
      <span class="ligne-statut">${statut === 'annule' ? etiquette('neutre', 'cancel', mot) : s.enRetard ? etiquette('avertissement', 'warning', mot) : mot}</span>
      ${icone(ouvert ? 'expand_less' : 'expand_more')}
    </button>
    ${boutonContact}
    <dl class="detail" id="detail-${id}"${ouvert ? '' : ' hidden'}>
      <div><dt>Locomotive</dt><dd>${e(train.loco)}</dd></div>
      <div><dt>Wagons</dt><dd>${nombre(train.wagons)}</dd></div>
      <div><dt>Tonnage</dt><dd>${nombre(train.tonnage)} t</dd></div>
      <div><dt>Conducteur</dt><dd>${e(train.conducteur ?? 'non affecté')}</dd></div>
    </dl>
  </li>`;
}

function gabaritIncident(i) {
  const touche = i.trains.length ? ` · touche ${i.trains.map(e).join(', ')}` : '';
  const etat = i.statut === 'Résolu' ? `Résolu à ${heure(minutes(i.resolu))}` : e(i.statut);
  return `<li class="ligne ligne-incident">
    <span class="ligne-gravite">${etiquette(...GRAVITE[i.gravite], e(i.gravite))}</span>
    <span class="ligne-texte">${e(i.titre)}<span class="ligne-detail">${etat} · ${e(i.lieu)} · depuis ${heure(minutes(i.ouvert))}${touche}</span></span>
  </li>`;
}

// Une liste repliée : un bouton qui annonce le nombre, la liste dessous.
function gabaritRepli(cle, titre, lignes) {
  if (!lignes.length) return `<p class="repli-vide">${titre} : aucun</p>`;
  const ouvert = vue.replisOuverts.has(cle);
  return `<div class="repli">
    <button type="button" class="repli-bouton" data-action="repli" data-repli="${cle}" data-cle="repli-${cle}" aria-expanded="${ouvert}" aria-controls="repli-${cle}"><span>${titre} · ${nombre(lignes.length)}</span>${icone(ouvert ? 'expand_less' : 'expand_more')}</button>
    <ul class="lignes" role="list" id="repli-${cle}"${ouvert ? '' : ' hidden'}>${lignes.join('')}</ul>
  </div>`;
}

const vide = (texte) => `<li class="vide">${texte}</li>`;

function afficher() {
  const t = maintenant();
  const etat = etatA(t, vue.declarations);
  // Le bouton qui avait le focus le retrouve après la mise à jour.
  const cleDuFocus = document.activeElement?.dataset?.cle;

  // Bandeau : date du poste et heure affichée
  const d = new Date();
  const dateLongue = d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  $('date').textContent = dateLongue.charAt(0).toUpperCase() + dateLongue.slice(1);
  $('heure').textContent = heure(t);
  $('heure').dateTime = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;

  // Compteurs. Leurs définitions ne sont plus affichées (décision d'Alexis, D-070) : elles sont dans DESIGN.md.
  $('compteurs').innerHTML = etat.compteurs.map(gabaritCompteur).join('');

  // Trains arrêtés
  const aPrevenir = etat.arretes.filter((s) => s.info.etat !== 'prevenu').length;
  $('titre-arretes').textContent = etat.arretes.length
    ? `Trains arrêtés · ${aPrevenir ? pluriel(aPrevenir, 'client') + ' à prévenir' : 'clients prévenus'}`
    : 'Trains arrêtés';
  $('arretes').innerHTML = etat.arretes.map(gabaritArrete).join('') || vide(`Aucun train arrêté à ${heure(t)}`);

  // Incidents ouverts
  $('titre-incidents').textContent = `Incidents ouverts · ${nombre(etat.incidentsOuverts.length)}`;
  $('incidents').innerHTML = etat.incidentsOuverts.map(gabaritIncident).join('') || vide(`Aucun incident ouvert à ${heure(t)}`);

  // Autres trains à surveiller
  const aSurveiller = [...etat.annules, ...etat.enRetard];
  $('titre-trains').textContent = `Autres trains à surveiller · ${nombre(aSurveiller.length)}`;
  $('trains').innerHTML = aSurveiller.map(gabaritTrain).join('') || vide('Aucun train annulé ni en retard');

  // Le reste, replié
  $('reste').innerHTML = gabaritRepli('a-l-heure', 'Trains à l\'heure en circulation', etat.aLHeure.map(gabaritTrain))
    + gabaritRepli('arrives', 'Trains arrivés aujourd\'hui', etat.arrives.map(gabaritTrain))
    + gabaritRepli('resolus', 'Incidents résolus aujourd\'hui', etat.incidentsResolus.map(gabaritIncident));

  // Pied de page : dire quand l'heure est forcée
  $('heure-forcee').hidden = heureForcee === null;
  $('heure-forcee').textContent = heureForcee === null ? '' : `Heure forcée pour la démonstration : ${heure(t)}`;

  // Annonce aux lecteurs d'écran : seulement quand un délai vient d'être dépassé, pas à chaque minute.
  const depasses = etat.arretes.filter((s) => s.info.etat === 'depasse').map((s) => s.train.id);
  if (vue.depasses) {
    const nouveaux = depasses.filter((id) => !vue.depasses.includes(id));
    if (nouveaux.length) annoncer(`Délai dépassé pour prévenir le client de ${nouveaux.join(', ')}.`);
  }
  vue.depasses = depasses;

  if (cleDuFocus) document.querySelector(`[data-cle="${CSS.escape(cleDuFocus)}"]`)?.focus();
}

function annoncer(texte) { $('annonce').textContent = texte; }

// ---------------------------------------------------------------------------
// 6. Actions
// ---------------------------------------------------------------------------

function declarer(train, declaration) {
  if (declaration) vue.declarations[train] = declaration; else delete vue.declarations[train];
  ecrireMemoire(vue.declarations);
}
// Après une action, placer le focus sur le bouton qui remplace celui qu'on vient d'utiliser.
function focusSur(cle) { document.querySelector(`[data-cle="${CSS.escape(cle)}"]`)?.focus(); }

const actions = {
  // « Prévenir le client » : les deux choix remplacent le bouton, sur la ligne.
  prevenir(train) { vue.choixOuvert = train; afficher(); focusSur(`telephone-${train}`); },
  retour(train) { vue.choixOuvert = null; afficher(); focusSur(`prevenir-${train}`); },
  // « Téléphone » ou « Mail » : le lien fait son travail (appel, messagerie), la page note le moyen.
  moyen(train, cible) {
    const par = cible.dataset.moyen;
    vue.choixOuvert = null;
    declarer(train, { etat: DEMANDER_CONFIRMATION ? 'en-cours' : 'prevenu', a: maintenant(), par });
    // On laisse d'abord le lien s'ouvrir, puis on met la ligne à jour.
    setTimeout(() => {
      afficher();
      focusSur(DEMANDER_CONFIRMATION ? `confirmer-${train}` : `annuler-${train}`);
      if (!DEMANDER_CONFIRMATION) annoncer(`Client de ${train} noté comme prévenu par ${par}.`);
    }, 0);
  },
  confirmer(train) {
    declarer(train, { etat: 'prevenu', a: maintenant(), par: vue.declarations[train].par });
    afficher(); focusSur(`annuler-${train}`);
    annoncer(`Client de ${train} noté comme prévenu.`);
  },
  // Le client reste à prévenir, même si le scénario le disait prévenu avant un « Annuler ».
  reessayer(train) { declarer(train, { etat: 'a-prevenir' }); vue.choixOuvert = train; afficher(); focusSur(`telephone-${train}`); },
  // « Pas prévenu » : le client n'est plus considéré comme prévenu, y compris si le scénario le prévoyait.
  annuler(train) {
    declarer(train, { etat: 'a-prevenir' });
    afficher(); focusSur(`prevenir-${train}`);
    annoncer(`Corrigé : le client de ${train} est de nouveau à prévenir.`);
  },
  // Train en retard (D-071) : même déroulé que pour un train arrêté, sans délai.
  contacter(train) {
    vue.contactOuvert = vue.contactOuvert === train ? null : train;
    afficher();
    const fait = vue.declarations[cleContact(train)]?.etat === 'prevenu';
    focusSur(vue.contactOuvert ? (fait ? `contactRetour-${train}` : `contactTelephone-${train}`) : `contacter-${train}`);
  },
  contactRetour(train) { vue.contactOuvert = null; afficher(); focusSur(`contacter-${train}`); },
  contactMoyen(train, cible) {
    const par = cible.dataset.moyen;
    vue.contactOuvert = null;
    declarer(cleContact(train), { etat: DEMANDER_CONFIRMATION ? 'en-cours' : 'prevenu', a: maintenant(), par });
    setTimeout(() => { afficher(); focusSur(DEMANDER_CONFIRMATION ? `contactConfirmer-${train}` : `contacter-${train}`); }, 0);
  },
  contactConfirmer(train) {
    declarer(cleContact(train), { etat: 'prevenu', a: maintenant(), par: vue.declarations[cleContact(train)].par });
    afficher(); focusSur(`contacter-${train}`);
    annoncer(`Client de ${train} noté comme contacté.`);
  },
  contactReessayer(train) { declarer(cleContact(train), null); vue.contactOuvert = train; afficher(); focusSur(`contactTelephone-${train}`); },
  contactAnnuler(train) {
    declarer(cleContact(train), null); vue.contactOuvert = null;
    afficher(); focusSur(`contacter-${train}`);
    annoncer(`Corrigé : le client de ${train} n'est pas noté comme contacté.`);
  },
  deplier(train) { basculer(vue.lignesDepliees, train); afficher(); },
  repli(_, cible) { basculer(vue.replisOuverts, cible.dataset.repli); afficher(); },
  // Entrée de menu sans page : l'appui répond, et dit la vérité.
  menu(_, cible) {
    $('reponse-menu').hidden = false;
    const precision = cible.dataset.precision ? `, ${cible.dataset.precision},` : '';
    $('reponse-menu').textContent = `La page « ${cible.textContent.trim()} »${precision} n'est pas réalisée dans cet exercice`;
  },
  reinitialiser() {
    vue.declarations = {}; vue.choixOuvert = null; vue.contactOuvert = null; ecrireMemoire({});
    afficher(); annoncer('Démonstration réinitialisée.');
  },
};
function basculer(ensemble, valeur) { if (ensemble.has(valeur)) ensemble.delete(valeur); else ensemble.add(valeur); }

document.addEventListener('click', (evenement) => {
  const cible = evenement.target.closest('[data-action]');
  if (cible) actions[cible.dataset.action](cible.dataset.train, cible);
});

// ---------------------------------------------------------------------------
// 7. Démarrage et mise à jour de chaque minute, sans animation
// ---------------------------------------------------------------------------

let jourAffiche = jourDuPoste();
function minuteSuivante() {
  // À 00 h 00, le jour change : la mémoire de la veille est effacée, tout repart de zéro.
  if (jourDuPoste() !== jourAffiche) { jourAffiche = jourDuPoste(); vue.declarations = lireMemoire(); vue.choixOuvert = null; }
  afficher();
  setTimeout(minuteSuivante, 60000 - (Date.now() % 60000));
}
if (heureForcee === null) minuteSuivante(); else afficher();
