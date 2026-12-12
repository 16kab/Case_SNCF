// Contrôle de la page refondue : captures et mesures, sans dépendance.
// Adapté de audit/outils/captures-et-mesures.mjs (même pilotage de Chromium par le protocole DevTools).
// Différence majeure : la tablette est émulée en pointeur tactile (pointer: coarse, hover: none),
// car la page change de densité selon le pointeur (design/extensions.css).
// Usage : node controle/outils/mesures-refonte.mjs <chrome.exe> <URL> <dossier de sortie>
// La page n'est jamais modifiée : elle est seulement chargée, lue, et on y clique dans une copie en mémoire.

import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [chrome, url, sortie] = process.argv.slice(2);
if (!chrome || !url || !sortie) { console.error('Usage : node mesures-refonte.mjs <chrome.exe> <url> <sortie>'); process.exit(1); }

// Dimensions validées par Alexis (D-036).
const FORMATS = [
  { nom: 'ecran-24p-1920x1080', largeur: 1920, hauteur: 1080, tactile: false },
  { nom: 'tablette-11p-paysage-1194x834-tactile', largeur: 1194, hauteur: 834, tactile: true },
  { nom: 'tablette-11p-portrait-834x1194-tactile', largeur: 834, hauteur: 1194, tactile: true },
];

const PORT = 9334;
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(sortie, { recursive: true });
const profil = mkdtempSync(join(tmpdir(), 'controle-chromium-'));
const navigateur = spawn(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profil}`, 'about:blank'], { stdio: 'ignore' });

async function cible() {
  for (let i = 0; i < 50; i++) {
    try {
      const l = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      const p = l.find((c) => c.type === 'page');
      if (p) return p.webSocketDebuggerUrl;
    } catch { /* démarrage */ }
    await pause(200);
  }
  throw new Error('Chromium ne répond pas');
}

function session(adresse) {
  const ws = new WebSocket(adresse);
  let id = 0; const attente = new Map();
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && attente.has(m.id)) { const { ok, ko } = attente.get(m.id); attente.delete(m.id); m.error ? ko(new Error(m.error.message)) : ok(m.result); }
  };
  return {
    pret: new Promise((r) => { ws.onopen = r; }),
    envoyer: (method, params = {}) => new Promise((ok, ko) => { attente.set(++id, { ok, ko }); ws.send(JSON.stringify({ id, method, params })); }),
    fermer: () => ws.close(),
  };
}

// Exécuté dans la page.
function mesurer() {
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const rgba = (s) => { const m = (s.match(/[\d.]+/g) || [0, 0, 0, 0]).map(Number); return { c: m.slice(0, 3), a: m.length > 3 ? m[3] : 1 }; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
  // Fond effectif : premier ancêtre au fond opaque.
  const fondDe = (el) => { for (let e = el; e; e = e.parentElement) { const b = rgba(getComputedStyle(e).backgroundColor); if (b.a === 1) return b.c; } return [255, 255, 255]; };
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !el.closest('[hidden]') && !el.closest('.visuellement-cache'); };
  const boite = (el) => { const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y + scrollY), l: Math.round(r.width), h: Math.round(r.height) }; };
  const nomDe = (el) => (el.getAttribute('aria-label') || el.textContent).replace(/\s+/g, ' ').trim().slice(0, 50);

  // Cibles : tout ce qui se clique.
  const cibles = [...document.querySelectorAll('a[href], button, [role="button"], input, select, summary')].filter(visible)
    .map((el) => ({ nom: nomDe(el), classe: el.className, ...boite(el) }));
  // Écart minimal entre cibles voisines (bord à bord).
  const ecarts = [];
  for (let i = 0; i < cibles.length; i++) for (let j = i + 1; j < cibles.length; j++) {
    const a = cibles[i], b = cibles[j];
    const dx = Math.max(0, Math.max(a.x, b.x) - Math.min(a.x + a.l, b.x + b.l));
    const dy = Math.max(0, Math.max(a.y, b.y) - Math.min(a.y + a.h, b.y + b.h));
    const d = Math.hypot(dx, dy);
    if (d < 24) ecarts.push({ a: a.nom, b: b.nom, ecart_px: Math.round(d) });
  }

  // Textes : chaque élément qui porte du texte en propre.
  const textes = [];
  const marcheur = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const vus = new Set();
  while (marcheur.nextNode()) {
    const n = marcheur.currentNode; const el = n.parentElement;
    if (!n.textContent.trim() || vus.has(el) || !visible(el)) continue;
    vus.add(el);
    const s = getComputedStyle(el);
    const fg = rgba(s.color);
    textes.push({ texte: n.textContent.trim().slice(0, 40), taille_px: parseFloat(s.fontSize), graisse: s.fontWeight, police: s.fontFamily.split(',')[0], contraste: ratio(fg.c, fondDe(el)), y: boite(el).y });
  }

  // Icônes (glyphes) : contraste non textuel.
  const icones = [...document.querySelectorAll('.icone')].filter(visible).map((el) => ({ glyphe: el.textContent.trim(), taille_px: parseFloat(getComputedStyle(el).fontSize), contraste: ratio(rgba(getComputedStyle(el).color).c, fondDe(el)) }));

  return {
    fenetre: { l: innerWidth, h: innerHeight }, page_h: document.documentElement.scrollHeight, page_l: document.documentElement.scrollWidth,
    pointeur_grossier: matchMedia('(pointer: coarse)').matches, survol: matchMedia('(hover: hover)').matches,
    polices_chargees: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight}`),
    cibles, ecarts_inferieurs_24px: ecarts, textes, icones,
    bloc_arretes: boite(document.querySelector('.bloc-arretes')),
    bouton_prevenir: (() => { const b = [...document.querySelectorAll('button')].find((e) => e.textContent.includes('Prévenir')); return b ? boite(b) : null; })(),
  };
}

const page = session(await cible());
await page.pret;
await page.envoyer('Page.enable'); await page.envoyer('Runtime.enable');
const resultats = {};
for (const f of FORMATS) {
  await page.envoyer('Emulation.setDeviceMetricsOverride', { width: f.largeur, height: f.hauteur, deviceScaleFactor: 1, mobile: false });
  await page.envoyer('Emulation.setTouchEmulationEnabled', f.tactile ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });
  await page.envoyer('Emulation.setEmulatedMedia', { features: f.tactile
    ? [{ name: 'pointer', value: 'coarse' }, { name: 'any-pointer', value: 'coarse' }, { name: 'hover', value: 'none' }, { name: 'any-hover', value: 'none' }]
    : [{ name: 'pointer', value: 'fine' }, { name: 'hover', value: 'hover' }] });
  await page.envoyer('Page.navigate', { url }); await pause(2500);
  const r = await page.envoyer('Runtime.evaluate', { expression: `(${mesurer.toString()})()`, returnByValue: true });
  resultats[f.nom] = r.result.value;
  const cap = await page.envoyer('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(sortie, `${f.nom}-premier-ecran.png`), Buffer.from(cap.data, 'base64'));
  // Parcours : un appui sur « Prévenir le client » (vérifie l'étape suivante et ses cibles).
  if (f.tactile && f.largeur === 1194) {
    await page.envoyer('Runtime.evaluate', { expression: `[...document.querySelectorAll('button')].find(e=>e.textContent.includes('Prévenir'))?.click()` });
    await pause(400);
    const r2 = await page.envoyer('Runtime.evaluate', { expression: `(${mesurer.toString()})()`, returnByValue: true });
    resultats[`${f.nom}-apres-prevenir`] = r2.result.value;
    const cap2 = await page.envoyer('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(sortie, `${f.nom}-apres-prevenir.png`), Buffer.from(cap2.data, 'base64'));
  }
}
// Passage 2 : parcours du bouton de contact de la liste « Autres trains à surveiller » (D-071), aux deux formats tablette.
for (const f of FORMATS.filter((x) => x.tactile)) {
  await page.envoyer('Emulation.setDeviceMetricsOverride', { width: f.largeur, height: f.hauteur, deviceScaleFactor: 1, mobile: false });
  await page.envoyer('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await page.envoyer('Emulation.setEmulatedMedia', { features: [{ name: 'pointer', value: 'coarse' }, { name: 'hover', value: 'none' }] });
  await page.envoyer('Page.navigate', { url }); await pause(2000);
  const etapes = [];
  // Appuis successifs sur le premier bouton « Contacter… », puis sur ce qui apparaît (au plus trois appuis).
  for (let i = 0; i < 3; i++) {
    const r = await page.envoyer('Runtime.evaluate', { returnByValue: true, expression: `(() => {
      const liste = document.querySelector('.bloc-trains');
      const boutons = [...liste.querySelectorAll('button, a[href]')].filter((b) => !b.classList.contains('ligne-bouton'));
      const noms = boutons.map((b) => (b.getAttribute('aria-label') || b.textContent).replace(/\\s+/g, ' ').trim());
      return { noms, texte: liste.innerText.slice(0, 900) };
    })()` });
    etapes.push(r.result.value);
    const cap = await page.envoyer('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: f.largeur, height: 1400, scale: 1 } });
    writeFileSync(join(sortie, `${f.nom}-contact-etape-${i}.png`), Buffer.from(cap.data, 'base64'));
    const clic = await page.envoyer('Runtime.evaluate', { returnByValue: true, expression: `(() => {
      const liste = document.querySelector('.bloc-trains');
      const b = [...liste.querySelectorAll('button, a[href]')].find((x) => !x.classList.contains('ligne-bouton') && !/^tel:|^mailto:/.test(x.getAttribute('href') || ''));
      if (!b) return null; const n = (b.getAttribute('aria-label') || b.textContent).trim(); b.click(); return n; })()` });
    etapes[etapes.length - 1].appui = clic.result.value;
    if (!clic.result.value) break;
    await pause(400);
  }
  resultats[`${f.nom}-parcours-contact`] = etapes;
}
writeFileSync(join(sortie, 'mesures.json'), JSON.stringify(resultats, null, 1));
page.fermer(); navigateur.kill();
console.log('ok');
