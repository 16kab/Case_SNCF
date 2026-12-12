// Audit du prototype : captures horodatées et mesures, sans dépendance.
// Pilote un Chromium local par le protocole DevTools (Node 22+ : fetch et WebSocket natifs).
// Usage : node audit/outils/captures-et-mesures.mjs <chemin de chrome.exe> <URL de la page> <dossier de sortie>
// Le prototype n'est jamais modifié : la page est seulement chargée et lue.

import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [chrome, url, sortie] = process.argv.slice(2);
if (!chrome || !url || !sortie) {
  console.error('Usage : node captures-et-mesures.mjs <chrome.exe> <url> <dossier de sortie>');
  process.exit(1);
}

// Dimensions retenues pour l'audit (justification dans audit/audit.md).
const FORMATS = [
  { nom: 'ecran-24p-1920x1080', largeur: 1920, hauteur: 1080 },
  { nom: 'tablette-11p-paysage-1194x834', largeur: 1194, hauteur: 834 },
  { nom: 'tablette-11p-portrait-834x1194', largeur: 834, hauteur: 1194 },
];

const PORT = 9333;
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

mkdirSync(join(sortie, 'captures'), { recursive: true });
const profil = mkdtempSync(join(tmpdir(), 'audit-chromium-'));
const navigateur = spawn(chrome, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profil}`, 'about:blank',
], { stdio: 'ignore' });

async function cible() {
  for (let i = 0; i < 50; i++) {
    try {
      const liste = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      const page = liste.find((c) => c.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch { /* le navigateur démarre */ }
    await pause(200);
  }
  throw new Error('Chromium ne répond pas');
}

function session(adresse) {
  const ws = new WebSocket(adresse);
  let id = 0;
  const attente = new Map();
  const ecouteurs = new Map();
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && attente.has(m.id)) {
      const { ok, ko } = attente.get(m.id);
      attente.delete(m.id);
      m.error ? ko(new Error(m.error.message)) : ok(m.result);
    } else if (m.method && ecouteurs.has(m.method)) {
      ecouteurs.get(m.method)(m.params);
      ecouteurs.delete(m.method);
    }
  };
  return {
    pret: new Promise((r) => { ws.onopen = r; }),
    envoyer: (method, params = {}) => new Promise((ok, ko) => {
      attente.set(++id, { ok, ko });
      ws.send(JSON.stringify({ id, method, params }));
    }),
    unefois: (method) => new Promise((r) => ecouteurs.set(method, r)),
    fermer: () => ws.close(),
  };
}

// Exécuté dans la page : relève positions, tailles, contrastes, débordements, clavier.
function mesurer() {
  const lum = ([r, g, b]) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const rgba = (s) => { const m = s.match(/[\d.]+/g).map(Number); return { c: m.slice(0, 3), a: m.length > 3 ? m[3] : 1 }; };
  const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
  const boite = (el) => { const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y + scrollY), l: Math.round(r.width), h: Math.round(r.height) }; };
  const un = (sel) => document.querySelector(sel);
  const tous = (sel) => [...document.querySelectorAll(sel)];
  const parTexte = (sel, txt) => tous(sel).find((e) => e.textContent.includes(txt));

  // Contraste du texte : fond propre s'il est opaque, sinon blanc (cas le plus favorable pour un texte sombre).
  const texte = (nom, el) => {
    if (!el) return { nom, absent: true };
    const st = getComputedStyle(el);
    const fg = rgba(st.color);
    const bgPropre = rgba(st.backgroundColor);
    const fond = bgPropre.a === 1 ? bgPropre.c : [255, 255, 255];
    return { nom, exemple: el.textContent.trim().slice(0, 30), taille_px: parseFloat(st.fontSize), couleur: st.color, fond: bgPropre.a === 1 ? st.backgroundColor : 'blanc (hypothèse favorable)', contraste: contraste(fg.c, fond) };
  };

  const cible = (nom, el) => (el ? { nom, ...boite(el) } : { nom, absent: true });
  const defilement = un('.overflow-x-auto');
  const cliquables = tous('.cursor-pointer');
  const natifs = tous('a[href], button, input, select, textarea, [tabindex]');

  return {
    fenetre: { largeur: innerWidth, hauteur: innerHeight },
    page: { hauteur: document.documentElement.scrollHeight, largeur: document.documentElement.scrollWidth },
    langue_declaree: document.documentElement.lang,
    titre_onglet: document.title,
    blocs: [
      cible('barre latérale', un('.fixed')),
      cible('bandeau « Welcome back »', un('h1').parentElement),
      cible('cartes d\'indicateurs (bloc)', un('#kpis')),
      cible('graphique Activité', un('#activityChart').parentElement),
      cible('camembert Causes des retards', un('#pieChart').parentElement),
      cible('tableau Trains du jour', un('#trainsTable').closest('.glass')),
      cible('ligne du train Bloqué', parTexte('#trainsTable tr', 'Bloqué')),
      cible('liste Derniers incidents', un('#incidents').parentElement),
      cible('incident Critique', parTexte('#incidents > div', 'Signalisation')),
    ],
    textes: [
      texte('libellé d\'indicateur', un('#kpis p')),
      texte('variation d\'indicateur', un('#kpis span')),
      texte('en-tête de colonne', un('thead th')),
      texte('identifiant de train', un('#trainsTable td')),
      texte('cellule de tableau', un('#trainsTable td:nth-child(2)')),
      ...['En route', 'Retard', 'Annulé', 'Bloqué'].map((s) => texte(`pastille ${s}`, parTexte('#trainsTable span', s))),
      texte('incident : lieu et heure', un('#incidents p + p')),
      texte('incident : statut', un('#incidents span')),
      texte('lien Voir plus', parTexte('span', 'Voir plus')),
      texte('sélecteur de période', un('select')),
      texte('pied de page', un('p.text-center')),
      texte('placeholder de recherche (couleur du champ)', un('input')),
      texte('compteur de notifications', parTexte('span', '99+')),
    ],
    cibles: [
      cible('entrée de menu', un('.fixed .space-y-1 > div')),
      cible('recherche', un('input')),
      cible('cloche', parTexte('.cursor-pointer', '99+')),
      cible('bouton Exporter', un('button')),
      cible('carte d\'indicateur', un('#kpis > div')),
      cible('sélecteur de période', un('select')),
      cible('lien Voir plus', parTexte('span', 'Voir plus')),
      cible('ligne de tableau', un('#trainsTable tr')),
      cible('incident', un('#incidents > div')),
    ],
    tableau: defilement ? { largeur_visible: defilement.clientWidth, largeur_contenu: defilement.scrollWidth, colonnes: tous('thead th').length, lignes: tous('#trainsTable tr').length } : null,
    indicateurs_debordants: tous('#kpis > div').filter((c) => c.scrollWidth > c.clientWidth).length,
    clavier: {
      elements_cliquables_sans_focus: cliquables.filter((e) => !e.matches('a[href], button, input, select, textarea, [tabindex]')).length,
      elements_focalisables: natifs.length,
      boutons_sans_action: tous('button').filter((b) => !b.onclick && !b.getAttribute('onclick')).length,
    },
    images_sans_alt: tous('img:not([alt])').length,
    emojis_dans_la_page: (document.body.innerText.match(/\p{Extended_Pictographic}/gu) || []).length,
  };
}

const resultats = {};
try {
  const s = session(await cible());
  await s.pret;
  await s.envoyer('Page.enable');
  await s.envoyer('Runtime.enable');

  for (const f of FORMATS) {
    await s.envoyer('Emulation.setDeviceMetricsOverride', { width: f.largeur, height: f.hauteur, deviceScaleFactor: 1, mobile: false });
    const charge = s.unefois('Page.loadEventFired');
    await s.envoyer('Page.navigate', { url });
    await charge;
    const t0 = Date.now();

    const photo = async (suffixe, options = {}) => {
      const { data } = await s.envoyer('Page.captureScreenshot', { format: 'png', ...options });
      writeFileSync(join(sortie, 'captures', `${f.nom}-${suffixe}.png`), Buffer.from(data, 'base64'));
    };

    await pause(Math.max(0, 1000 - (Date.now() - t0)));
    await photo('a-1s');
    await pause(Math.max(0, 5000 - (Date.now() - t0)));
    await photo('a-5s');

    const { result } = await s.envoyer('Runtime.evaluate', { expression: `(${mesurer.toString()})()`, returnByValue: true });
    resultats[f.nom] = result.value;

    await photo('page-entiere', {
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: f.largeur, height: result.value.page.hauteur, scale: 1 },
    });
    console.log(`${f.nom} : capturé, page de ${result.value.page.hauteur} px de haut`);
  }
  s.fermer();
  writeFileSync(join(sortie, 'mesures.json'), JSON.stringify(resultats, null, 2));
} finally {
  navigateur.kill();
}
