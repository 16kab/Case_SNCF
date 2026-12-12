
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';


// Captures et mesures du fil de fer puis de la page refondue (agent 4).
// Repris de audit/outils/captures-et-mesures.mjs : mêmes formats, même pilotage de Chromium.
// Seule la fonction de mesure change : celle de l'audit visait les sélecteurs du prototype.
// Usage : node design/outils/captures.mjs <chemin de chrome.exe> <URL de la page> <dossier de sortie> [préfixe]
// La page n'ayant pas d'animation d'entrée, une seule capture du premier écran suffit.

const [chrome, url, sortie, prefixe = ''] = process.argv.slice(2);
if (!chrome || !url || !sortie) {
  console.error('Usage : node captures.mjs <chrome.exe> <url> <dossier de sortie> [préfixe]');
  process.exit(1);
}
// Dimensions retenues pour l'audit (justification dans audit/audit.md).
const FORMATS = [
  { nom: 'ecran-24p-1920x1080', largeur: 1920, hauteur: 1080 },
  { nom: 'tablette-11p-paysage-1194x834', largeur: 1194, hauteur: 834, tactile: true },
  { nom: 'tablette-11p-portrait-834x1194', largeur: 834, hauteur: 1194, tactile: true },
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


// Mesures génériques : hauteur de page, débordement horizontal, position de chaque bloc
// marqué par un titre h2 (ou un attribut aria-label), taille des boutons, plus petit texte.
function mesurer() {
  const boite = (el) => { const r = el.getBoundingClientRect(); return { haut: Math.round(r.top + scrollY), bas: Math.round(r.bottom + scrollY), largeur: Math.round(r.width), hauteur: Math.round(r.height) }; };
  const blocs = [...document.querySelectorAll('header, main section, footer')].map((el) => ({
    nom: (el.querySelector('h1, h2')?.textContent || el.getAttribute('aria-label') || el.tagName).trim(),
    ...boite(el),
    entier_au_premier_ecran: el.getBoundingClientRect().bottom + scrollY <= innerHeight,
  }));
  const tailles = [...document.querySelectorAll('body *')].filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).map((el) => parseFloat(getComputedStyle(el).fontSize));
  return {
    fenetre: { largeur: innerWidth, hauteur: innerHeight },
    page: { largeur: document.documentElement.scrollWidth, hauteur: document.documentElement.scrollHeight },
    debordement_horizontal: document.documentElement.scrollWidth > innerWidth,
    blocs,
    boutons: [...document.querySelectorAll('button, summary, a[href]')].map((el) => ({ texte: el.textContent.trim().slice(0, 40), ...boite(el) })),
    plus_petit_texte_px: Math.min(...tailles),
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
    // Les deux formats tablette sont capturés en tactile : la page règle ses cibles sur le type de pointeur.
    await s.envoyer('Emulation.setTouchEmulationEnabled', f.tactile ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });
    const charge = s.unefois('Page.loadEventFired');
    await s.envoyer('Page.navigate', { url });
    await charge;
    await pause(500);

    const photo = async (suffixe, options = {}) => {
      const { data } = await s.envoyer('Page.captureScreenshot', { format: 'png', ...options });
      writeFileSync(join(sortie, 'captures', `${prefixe}${f.nom}-${suffixe}.png`), Buffer.from(data, 'base64'));
    };

    await photo('premier-ecran');
    const { result } = await s.envoyer('Runtime.evaluate', { expression: `(${mesurer.toString()})()`, returnByValue: true });
    resultats[f.nom] = result.value;
    const pointeur = await s.envoyer('Runtime.evaluate', { expression: 'matchMedia("(pointer: coarse)").matches', returnByValue: true });
    resultats[f.nom].pointeur_tactile = pointeur.result.value;
    await photo('page-entiere', {
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: f.largeur, height: result.value.page.hauteur, scale: 1 },
    });
    console.log(`${f.nom} : page de ${result.value.page.hauteur} px de haut, débordement horizontal : ${result.value.debordement_horizontal}, pointeur tactile : ${pointeur.result.value}`);
  }
  s.fermer();
  writeFileSync(join(sortie, `${prefixe}mesures.json`), JSON.stringify(resultats, null, 2));
} finally {
  navigateur.kill();
}
