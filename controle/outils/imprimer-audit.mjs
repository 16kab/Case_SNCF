// Passe finale : imprime l'audit en A4 (moteur d'impression de Chromium) et compte les pages. Lecture seule.
// Usage : node controle/outils/imprimer-audit.mjs <chrome.exe> <URL de l'audit> <fichier PDF de sortie>
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [chrome, url, pdf] = process.argv.slice(2);
const PORT = 9338; const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const nav = spawn(chrome, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'controle-impr-'))}`, 'about:blank'], { stdio: 'ignore' });
let adresse;
for (let i = 0; i < 50 && !adresse; i++) { try { adresse = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((c) => c.type === 'page')?.webSocketDebuggerUrl; } catch { /* démarrage */ } if (!adresse) await pause(200); }
const ws = new WebSocket(adresse); let id = 0; const attente = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && attente.has(m.id)) { const { ok, ko } = attente.get(m.id); attente.delete(m.id); m.error ? ko(new Error(m.error.message)) : ok(m.result); } };
await new Promise((r) => { ws.onopen = r; });
const envoyer = (method, params = {}) => new Promise((ok, ko) => { attente.set(++id, { ok, ko }); ws.send(JSON.stringify({ id, method, params })); });
await envoyer('Page.enable');
await envoyer('Page.navigate', { url }); await pause(3500);
// A4 = 8,27 × 11,69 pouces ; marges laissées à la feuille de style (@page) si elle en déclare.
const r = await envoyer('Page.printToPDF', { paperWidth: 8.27, paperHeight: 11.69, printBackground: true, preferCSSPageSize: true });
const octets = Buffer.from(r.data, 'base64');
writeFileSync(pdf, octets);
const pages = (octets.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
console.log(JSON.stringify({ pdf, pages }));
ws.close(); nav.kill();
