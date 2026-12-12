// Mesure, en mode impression émulé, la hauteur de chaque section de page, comparée à la hauteur utile d'une page A4.
// Agent 6, 12/12/2026. Usage : node rendus/outils/mesure-impression.mjs <chrome.exe> <url complète> [capture.png]
// A4 moins les marges de @page (12 mm × 14 mm) : 182 × 273 mm, soit environ 688 × 1032 px à 96 ppp.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [chrome, url, fichier] = process.argv.slice(2);
const LARGEUR = 688, HAUTEUR_PAGE = 1032;
const profil = mkdtempSync(join(tmpdir(), 'rendus-'));
const nav = spawn(chrome, ['--headless', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profil}`, 'about:blank']);
const portFichier = join(profil, 'DevToolsActivePort');
for (let i = 0; i < 100 && !existsSync(portFichier); i++) await new Promise(r => setTimeout(r, 100));
let port = '';
for (let i = 0; i < 50 && !port; i++) {
  try { port = readFileSync(portFichier, 'utf8').split('\n')[0]; } catch { await new Promise(r => setTimeout(r, 100)); }
}
const cibles = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(cibles.find(c => c.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const attente = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (attente.has(m.id)) { attente.get(m.id)(m.result); attente.delete(m.id); } });
const cmd = (method, params = {}) => new Promise(r => { attente.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });

await cmd('Page.enable');
await cmd('Emulation.setEmulatedMedia', { media: 'print' });
await cmd('Emulation.setDeviceMetricsOverride', { width: LARGEUR, height: HAUTEUR_PAGE, deviceScaleFactor: 1, mobile: false });
for (let essai = 0; essai < 5; essai++) {
  await new Promise(r => setTimeout(r, 300));
  const n = await cmd('Page.navigate', { url });
  if (n && !n.errorText) break;
}
await new Promise(r => setTimeout(r, 2500));
// En-tête compté avec la première section, pied avec la dernière : marges comprises (écart entre le haut de l'un et le bas de l'autre).
const expr = `(() => {
  const s = [...document.querySelectorAll('main > section')];
  const h = document.querySelector('body > header'), f = document.querySelector('body > footer');
  return JSON.stringify(s.map((e, i) => {
    const haut = (i === 0 && h ? h : e).getBoundingClientRect().top;
    const bas = (i === s.length - 1 && f ? f : e).getBoundingClientRect().bottom;
    return { bloc: (e.querySelector('h1,h2')?.textContent || e.tagName).trim().slice(0, 50) + (i === 0 ? ' (+ en-tête)' : '') + (i === s.length - 1 ? ' (+ pied)' : ''), hauteur: Math.round(bas - haut) };
  }));
})()`;
const res = await cmd('Runtime.evaluate', { expression: expr, returnByValue: true });
for (const b of JSON.parse(res.result.value)) {
  console.log(`${String(b.hauteur).padStart(5)} px  (${Math.round(100 * b.hauteur / HAUTEUR_PAGE)} % d'une page)  ${b.bloc}`);
}
if (fichier) {
  const h = await cmd('Runtime.evaluate', { expression: 'document.documentElement.scrollHeight', returnByValue: true });
  await cmd('Emulation.setDeviceMetricsOverride', { width: LARGEUR, height: Math.min(h.result.value, 8000), deviceScaleFactor: 1, mobile: false });
  await new Promise(r => setTimeout(r, 300));
  const c = await cmd('Page.captureScreenshot', { format: 'png' });
  writeFileSync(fichier, Buffer.from(c.data, 'base64'));
}
ws.close(); nav.kill();
