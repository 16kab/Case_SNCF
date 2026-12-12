// Page de lecture : affiche un fichier .md du site aux gabarits des rendus (décision d'Alexis D-054).
// Agent 6, 12/12/2026. Écrit sans bibliothèque : le strict nécessaire pour les fichiers du projet
// (titres, paragraphes, listes imbriquées, tableaux, blocs de code, citations, filets, gras, italique, code, liens).
//
// Sécurité :
// - seul un fichier du site s'ouvre : chemin relatif, même origine, extension .md ;
// - le contenu est inséré par createElement et textContent, jamais par innerHTML : aucun HTML ni script du fichier n'est exécuté ;
// - un lien du fichier n'est actif que s'il est relatif ou en http(s).

const racine = new URL('../', location.href); // le site est servi depuis la racine du dépôt
const zone = document.getElementById('document');
const cheminAffiche = document.getElementById('chemin');
const lienBrut = document.getElementById('lien-brut');

function refuser(message) {
  zone.replaceChildren();
  const p = document.createElement('p');
  p.className = 'lecture-erreur';
  p.textContent = message;
  zone.append(p);
}

function cibleAutorisee(chemin) {
  if (!chemin || /^[a-z][a-z0-9+.-]*:/i.test(chemin) || chemin.startsWith('//') || chemin.includes('\\')) return null;
  let url;
  try { url = new URL(chemin, racine); } catch { return null; }
  if (location.origin === 'null' || url.origin !== location.origin) return null;
  if (!url.pathname.toLowerCase().endsWith('.md')) return null;
  url.search = ''; url.hash = '';
  return url;
}

// Chemin d'un fichier du site, relatif à la racine (pour l'afficher et pour les liens entre fichiers)
function cheminDepuisRacine(url) {
  return decodeURIComponent(url.pathname.slice(new URL(racine).pathname.length));
}

function lienVersLecture(url) {
  const l = new URL('lire.html', location.href);
  l.searchParams.set('f', cheminDepuisRacine(url));
  return l.pathname + l.search + url.hash;
}

// ---------------------------------------------------------------------------
// Texte en ligne : `code`, [lien](adresse), **gras**, *italique*
// ---------------------------------------------------------------------------
function enLigne(texte, base) {
  const fragment = document.createDocumentFragment();
  const motif = /(`+)([\s\S]*?)\1|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+?)\*\*|\*([^*\s][^*]*?)\*/g;
  let dernier = 0;
  for (const m of texte.matchAll(motif)) {
    if (m.index > dernier) fragment.append(texte.slice(dernier, m.index));
    if (m[1]) {
      const c = document.createElement('code'); c.textContent = m[2]; fragment.append(c);
    } else if (m[3] !== undefined) {
      fragment.append(creerLien(m[3], m[4], base));
    } else if (m[5] !== undefined) {
      const s = document.createElement('strong'); s.append(enLigne(m[5], base)); fragment.append(s);
    } else {
      const e = document.createElement('em'); e.append(enLigne(m[6], base)); fragment.append(e);
    }
    dernier = m.index + m[0].length;
  }
  if (dernier < texte.length) fragment.append(texte.slice(dernier));
  return fragment;
}

function creerLien(libelle, adresse, base) {
  const a = document.createElement('a');
  a.append(enLigne(libelle, base));
  if (/^https?:\/\//i.test(adresse)) {
    a.href = adresse; a.rel = 'noopener noreferrer';
    return a;
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(adresse)) { // javascript:, data:… : texte seul
    const s = document.createElement('span'); s.append(enLigne(libelle, base)); return s;
  }
  let url;
  try { url = new URL(adresse, base); } catch { return document.createTextNode(libelle); }
  a.href = url.pathname.toLowerCase().endsWith('.md') && url.origin === location.origin ? lienVersLecture(url) : url.href;
  return a;
}

// ---------------------------------------------------------------------------
// Blocs
// ---------------------------------------------------------------------------
const estTableau = (l) => /^\s*\|.*\|\s*$/.test(l);
const estSeparateur = (l) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l);
const marqueListe = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;

function cellules(ligne) {
  const t = ligne.trim().replace(/^\|/, '').replace(/\|$/, '');
  const resultat = []; let courant = ''; let enCode = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (c === '\\' && t[i + 1] === '|') { courant += '|'; i++; continue; }
    if (c === '`') enCode = !enCode;
    if (c === '|' && !enCode) { resultat.push(courant.trim()); courant = ''; continue; }
    courant += c;
  }
  resultat.push(courant.trim());
  return resultat;
}

// Tableaux larges (cinq colonnes ou plus, comme le registre des décisions) : une fiche par ligne,
// la première cellule en titre, les autres en paires « intitulé de colonne : valeur ». Plus de défilement horizontal.
const COLONNES_FICHES = 5;
function creerFiches(entete, corps, base) {
  const liste = document.createElement('ul');
  liste.className = 'fiches';
  for (const r of corps) {
    const li = document.createElement('li');
    li.className = 'fiche';
    const titre = document.createElement('p');
    titre.className = 'fiche-titre';
    titre.append(enLigne(r[0] ?? '', base));
    const dl = document.createElement('dl');
    for (let i = 1; i < entete.length; i++) {
      if (!(r[i] ?? '').trim()) continue;
      const dt = document.createElement('dt'); dt.append(enLigne(entete[i], base));
      const dd = document.createElement('dd'); dd.append(enLigne(r[i], base));
      dl.append(dt, dd);
    }
    li.append(titre, dl);
    liste.append(li);
  }
  return liste;
}

let compteurTableaux = 0;
function creerTableau(lignes, base) {
  const entete = cellules(lignes[0]);
  const corps = lignes.slice(2).map(cellules);
  if (entete.length >= COLONNES_FICHES) return creerFiches(entete, corps, base);
  const enveloppe = document.createElement('div');
  enveloppe.className = 'tableau-defilant';
  enveloppe.tabIndex = 0;
  enveloppe.setAttribute('role', 'region');
  enveloppe.setAttribute('aria-label', `Tableau ${++compteurTableaux}, défilement horizontal`);
  const table = document.createElement('table');
  const thead = table.createTHead().insertRow();
  for (const c of entete) { const th = document.createElement('th'); th.scope = 'col'; th.append(enLigne(c, base)); thead.append(th); }
  const tbody = table.createTBody();
  for (const r of corps) {
    const tr = tbody.insertRow();
    for (let i = 0; i < entete.length; i++) { const td = tr.insertCell(); td.append(enLigne(r[i] ?? '', base)); }
  }
  enveloppe.append(table);
  return enveloppe;
}

function creerListe(lignes, base) {
  // Pile de listes selon l'indentation ; les lignes sans marque prolongent l'élément courant.
  const racineListe = { niveau: -1, element: document.createDocumentFragment(), dernierLi: null };
  const pile = [racineListe];
  for (const ligne of lignes) {
    const m = ligne.match(marqueListe);
    if (!m) {
      const li = pile[pile.length - 1].dernierLi;
      if (li) li.append(' ', enLigne(ligne.trim(), base));
      continue;
    }
    const niveau = m[1].replace(/\t/g, '  ').length;
    const ordonnee = /\d/.test(m[2]);
    while (pile.length > 1 && niveau < pile[pile.length - 1].niveau) pile.pop();
    let haut = pile[pile.length - 1];
    if (haut.niveau < niveau || haut === racineListe) {
      const liste = document.createElement(ordonnee ? 'ol' : 'ul');
      if (ordonnee && parseInt(m[2], 10) !== 1) liste.start = parseInt(m[2], 10);
      (haut.dernierLi || haut.element).append(liste);
      haut = { niveau, element: liste, dernierLi: null };
      pile.push(haut);
    }
    const li = document.createElement('li');
    li.append(enLigne(m[3], base));
    haut.element.append(li);
    haut.dernierLi = li;
  }
  return racineListe.element;
}

function rendre(texte, base) {
  const lignes = texte.replace(/\r\n?/g, '\n').split('\n');
  const sortie = document.createDocumentFragment();
  let i = 0;
  while (i < lignes.length) {
    const l = lignes[i];
    if (!l.trim()) { i++; continue; }

    const cloture = l.match(/^\s*(```|~~~)/);
    if (cloture) {
      const bloc = []; i++;
      while (i < lignes.length && !lignes[i].trim().startsWith(cloture[1])) bloc.push(lignes[i++]);
      i++;
      const pre = document.createElement('pre'); pre.tabIndex = 0;
      const code = document.createElement('code'); code.textContent = bloc.join('\n');
      pre.append(code); sortie.append(pre); continue;
    }

    const titre = l.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (titre) {
      const h = document.createElement(`h${Math.min(titre[1].length + 1, 6)}`); // le h1 de la page est le nom du fichier
      h.dataset.niveau = titre[1].length;
      h.append(enLigne(titre[2], base)); sortie.append(h); i++; continue;
    }

    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)) { sortie.append(document.createElement('hr')); i++; continue; }

    if (estTableau(l) && i + 1 < lignes.length && estSeparateur(lignes[i + 1])) {
      const bloc = [];
      while (i < lignes.length && estTableau(lignes[i])) bloc.push(lignes[i++]);
      sortie.append(creerTableau(bloc, base)); continue;
    }

    if (/^\s*>/.test(l)) {
      const bloc = [];
      while (i < lignes.length && /^\s*>/.test(lignes[i])) bloc.push(lignes[i++].replace(/^\s*>\s?/, ''));
      const q = document.createElement('blockquote'); q.append(rendre(bloc.join('\n'), base));
      sortie.append(q); continue;
    }

    if (marqueListe.test(l)) {
      const bloc = [];
      while (i < lignes.length && lignes[i].trim() && (marqueListe.test(lignes[i]) || /^\s+\S/.test(lignes[i]))) bloc.push(lignes[i++]);
      // une ligne vide suivie d'un élément de liste prolonge la liste
      while (i + 1 < lignes.length && !lignes[i].trim() && marqueListe.test(lignes[i + 1])) {
        i++;
        while (i < lignes.length && lignes[i].trim() && (marqueListe.test(lignes[i]) || /^\s+\S/.test(lignes[i]))) bloc.push(lignes[i++]);
      }
      sortie.append(creerListe(bloc, base)); continue;
    }

    const bloc = [];
    while (i < lignes.length && lignes[i].trim() && !/^\s*(#{1,6}\s|```|~~~|>)/.test(lignes[i])
      && !marqueListe.test(lignes[i]) && !(estTableau(lignes[i]) && estSeparateur(lignes[i + 1] || ''))) bloc.push(lignes[i++].trim());
    const p = document.createElement('p'); p.append(enLigne(bloc.join(' '), base)); sortie.append(p);
  }
  return sortie;
}

// ---------------------------------------------------------------------------
// Sommaire : pour les fichiers longs, la liste des intertitres en tête de page.
// On prend le niveau d'intertitre le plus haut qui en compte au moins trois (## dans la plupart des fichiers,
// ### dans memoire/prompts.md). En dessous de trois, pas de sommaire.
// ---------------------------------------------------------------------------
function ancre(texte, prises) {
  let base = texte.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
  let id = base, n = 2;
  while (prises.has(id)) id = `${base}-${n++}`;
  prises.add(id);
  return id;
}

function creerSommaire(contenu) {
  const titres = [...contenu.querySelectorAll('[data-niveau]')].filter((h) => h.dataset.niveau !== '1');
  let niveau = null;
  for (const n of ['2', '3']) {
    if (titres.filter((h) => h.dataset.niveau === n).length >= 3) { niveau = n; break; }
  }
  if (!niveau) return null;
  const prises = new Set();
  const nav = document.createElement('nav');
  nav.className = 'sommaire';
  nav.setAttribute('aria-labelledby', 'titre-sommaire');
  const t = document.createElement('p');
  t.className = 'sommaire-titre'; t.id = 'titre-sommaire'; t.textContent = 'Dans ce fichier';
  const ol = document.createElement('ol');
  for (const h of titres) {
    h.id = ancre(h.textContent, prises);
    if (h.dataset.niveau !== niveau) continue;
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${h.id}`; a.textContent = h.textContent;
    li.append(a); ol.append(li);
  }
  nav.append(t, ol);
  return nav;
}

// ---------------------------------------------------------------------------
async function ouvrir() {
  const demande = new URLSearchParams(location.search).get('f');
  if (location.protocol === 'file:') {
    cheminAffiche.textContent = demande || '—';
    refuser('La page de lecture ne fonctionne pas en ouvrant le fichier directement : passez par le serveur local (node rendus/outils/serveur.mjs), ou par le site en ligne.');
    return;
  }
  const url = cibleAutorisee(demande);
  if (!url) {
    refuser('Ce fichier ne peut pas être affiché : seuls les fichiers .md de ce site s’ouvrent ici.');
    lienBrut.closest('p').hidden = true;
    if (cheminAffiche) cheminAffiche.textContent = '—';
    return;
  }
  const chemin = cheminDepuisRacine(url);
  cheminAffiche.textContent = chemin;
  lienBrut.href = url.href;
  document.title = `${chemin} — Process`;
  document.getElementById('titre-fichier').textContent = chemin.split('/').pop();
  try {
    const reponse = await fetch(url, { credentials: 'same-origin' });
    if (!reponse.ok) throw new Error(String(reponse.status));
    const texte = await reponse.text();
    const contenu = rendre(texte, url);
    // Le titre de niveau 1 du fichier devient le titre de la page ; le nom du fichier reste dans le fil d'Ariane.
    const premier = contenu.firstElementChild;
    if (premier && premier.dataset.niveau === '1') {
      document.getElementById('titre-fichier').replaceChildren(...premier.childNodes);
      premier.remove();
    }
    const sommaire = creerSommaire(contenu);
    if (sommaire) contenu.prepend(sommaire);
    zone.replaceChildren(contenu);
    // Une ancre dans l'adresse (#…) vise un intertitre qui n'existait pas au chargement : on y va une fois le fichier affiché.
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  } catch {
    refuser(location.protocol === 'file:'
      ? 'La page de lecture ne fonctionne pas en ouvrant le fichier directement : passez par le serveur local (node rendus/outils/serveur.mjs).'
      : 'Le fichier n’a pas pu être chargé. Le lien « Voir le fichier brut » reste disponible.');
  }
}

ouvrir();
