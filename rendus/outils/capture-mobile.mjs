// Capture à largeur de téléphone par émulation (protocole DevTools) : --window-size ne descend pas sous ~500 px en mode sans interface.
// Agent 6, 12/12/2026. Usage : node rendus/outils/capture-mobile.mjs <chrome.exe> <url complète> <fichier.png> [largeur=390]
// Mesure aussi la largeur de défilement du document, pour détecter un débordement horizontal.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [chrome, url, fichier, largeurTexte] = process.argv.slice(2);
const largeur = Number(largeurTexte || 390);
const profil = mkdtempSync(join(tmpdir(), 'rendus-'));
const nav = spawn(chrome, ['--headless', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profil}`, 'about:blank']);
const portFichier = join(profil, 'DevToolsActivePort');
for (let i = 0; i < 100 && !existsSync(portFichier); i++) await new Promise(r => setTimeout(r, 100));
// Le fichier peut être encore verrouillé par Chromium à l'instant où il apparaît (EBUSY) : on réessaie.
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
await cmd('Emulation.setDeviceMetricsOverride', { width: largeur, height: 844, deviceScaleFactor: 1, mobile: true });
// La première navigation peut être interrompue (net::ERR_ABORTED) si l'onglet initial n'a pas fini de charger : on réessaie.
let navigation;
for (let essai = 0; essai < 5; essai++) {
  await new Promise(r => setTimeout(r, 300));
  navigation = await cmd('Page.navigate', { url });
  if (navigation && !navigation.errorText) break;
}
if (!navigation || navigation.errorText) console.error('Navigation :', JSON.stringify(navigation));
await new Promise(r => setTimeout(r, 2500));
const mesure = await cmd('Runtime.evaluate', { expression: 'JSON.stringify({ adresse: location.href, etat: document.readyState, largeurFenetre: innerWidth, largeurDocument: document.documentElement.scrollWidth, hauteur: document.documentElement.scrollHeight })', returnByValue: true });
const { hauteur, largeurFenetre, largeurDocument, adresse, etat } = JSON.parse(mesure.result.value);
if (adresse !== url || etat !== 'complete') console.error(`Attention : page non chargée (${adresse}, ${etat})`);
await cmd('Emulation.setDeviceMetricsOverride', { width: largeur, height: Math.min(hauteur, 8000), deviceScaleFactor: 1, mobile: true });
await new Promise(r => setTimeout(r, 300));
const capture = await cmd('Page.captureScreenshot', { format: 'png' });
writeFileSync(fichier, Buffer.from(capture.data, 'base64'));
console.log(JSON.stringify({ largeurFenetre, largeurDocument, debordement: largeurDocument > largeurFenetre }));
ws.close(); nav.kill();
