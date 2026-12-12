// Contrôle au clavier : ordre de tabulation et contour de focus sur le premier écran.
// Usage : node controle/outils/clavier.mjs <chrome.exe> <URL> <dossier de sortie> [nombre de tabulations]
// Lecture seule : la page est chargée, on y envoie des touches Tab et Entrée, rien n'est écrit dans refonte/.

import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [chrome, url, sortie, n = '24'] = process.argv.slice(2);
const PORT = 9335;
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(sortie, { recursive: true });
const nav = spawn(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'controle-clavier-'))}`, 'about:blank'], { stdio: 'ignore' });

async function cible() {
  for (let i = 0; i < 50; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); const p = l.find((c) => c.type === 'page'); if (p) return p.webSocketDebuggerUrl; } catch { /* démarrage */ }
    await pause(200);
  }
  throw new Error('Chromium ne répond pas');
}
const ws = new WebSocket(await cible());
let id = 0; const attente = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && attente.has(m.id)) { const { ok, ko } = attente.get(m.id); attente.delete(m.id); m.error ? ko(new Error(m.error.message)) : ok(m.result); } };
await new Promise((r) => { ws.onopen = r; });
const envoyer = (method, params = {}) => new Promise((ok, ko) => { attente.set(++id, { ok, ko }); ws.send(JSON.stringify({ id, method, params })); });
// Entrée doit porter son caractère (« \r ») pour que Chromium active le bouton, comme une vraie frappe.
const touche = async (key, code, vk) => {
  await envoyer('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: vk, ...(key === 'Enter' ? { text: '\r' } : {}) });
  await envoyer('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk });
  await pause(120);
};

const lire = `(() => {
  const el = document.activeElement; if (!el || el === document.body) return { nom: '(body)' };
  const s = getComputedStyle(el); const r = el.getBoundingClientRect();
  return { nom: (el.getAttribute('aria-label') || el.textContent).replace(/\\s+/g, ' ').trim().slice(0, 60),
    balise: el.tagName.toLowerCase(), aria_expanded: el.getAttribute('aria-expanded'), aria_disabled: el.getAttribute('aria-disabled'),
    focus_visible: el.matches(':focus-visible'), contour: s.outlineStyle + ' ' + s.outlineWidth + ' ' + s.outlineColor + ' décalage ' + s.outlineOffset,
    y: Math.round(r.y), dans_la_fenetre: r.top >= 0 && r.bottom <= innerHeight };
})()`;

await envoyer('Page.enable');
await envoyer('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await envoyer('Page.navigate', { url }); await pause(2500);
const ordre = [];
for (let i = 1; i <= Number(n); i++) {
  await touche('Tab', 'Tab', 9);
  const r = await envoyer('Runtime.evaluate', { expression: lire, returnByValue: true });
  ordre.push({ n: i, ...r.result.value });
  if (i === 1 || i === 3) { const c = await envoyer('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1000, height: 120, scale: 1 } }); writeFileSync(join(sortie, `clavier-focus-${i}.png`), Buffer.from(c.data, 'base64')); }
}
// Entrée sur « Prévenir le client » : où va le focus ?
await envoyer('Page.navigate', { url }); await pause(2000);
let parcours = null;
for (let i = 1; i <= 30; i++) {
  await touche('Tab', 'Tab', 9);
  const r = (await envoyer('Runtime.evaluate', { expression: lire, returnByValue: true })).result.value;
  if (r.nom.includes('Prévenir')) {
    await touche('Enter', 'Enter', 13);
    const apres = (await envoyer('Runtime.evaluate', { expression: lire, returnByValue: true })).result.value;
    const c0 = await envoyer('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(sortie, 'clavier-apres-entree.png'), Buffer.from(c0.data, 'base64'));
    await touche('Escape', 'Escape', 27);
    const echap = (await envoyer('Runtime.evaluate', { expression: lire, returnByValue: true })).result.value;
    parcours = { tabulations: i, avant: r, apres_entree: apres, apres_echap: echap };
    const c = await envoyer('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(sortie, 'clavier-apres-prevenir.png'), Buffer.from(c.data, 'base64'));
    break;
  }
}
writeFileSync(join(sortie, 'clavier.json'), JSON.stringify({ ordre, parcours }, null, 1));
ws.close(); nav.kill(); console.log('ok');
