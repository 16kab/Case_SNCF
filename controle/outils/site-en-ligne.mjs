// Passe finale : ouvre le site en ligne dans Chromium sans fenêtre et relève ce qui s'affiche. Lecture seule (requêtes GET).
// Usage : node controle/outils/site-en-ligne.mjs <chrome.exe> <adresse racine> <dossier de sortie>
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [chrome, racine, sortie] = process.argv.slice(2);
const PORT = 9337; const pause = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(sortie, { recursive: true });
const nav = spawn(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'controle-site-'))}`, 'about:blank'], { stdio: 'ignore' });
let adresse;
for (let i = 0; i < 50 && !adresse; i++) { try { adresse = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((c) => c.type === 'page')?.webSocketDebuggerUrl; } catch { /* démarrage */ } if (!adresse) await pause(200); }
const ws = new WebSocket(adresse); let id = 0; const attente = new Map(); const reponses = [];
ws.onmessage = (e) => { const m = JSON.parse(e.data);
  if (m.id && attente.has(m.id)) { const { ok, ko } = attente.get(m.id); attente.delete(m.id); m.error ? ko(new Error(m.error.message)) : ok(m.result); }
  else if (m.method === 'Network.responseReceived') reponses.push({ url: m.params.response.url, statut: m.params.response.status, type: m.params.type });
  else if (m.method === 'Network.loadingFailed') reponses.push({ url: m.params.requestId, echec: m.params.errorText, type: m.params.type });
};
await new Promise((r) => { ws.onopen = r; });
const envoyer = (method, params = {}) => new Promise((ok, ko) => { attente.set(++id, { ok, ko }); ws.send(JSON.stringify({ id, method, params })); });
const evaluer = async (expression) => (await envoyer('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
await envoyer('Page.enable'); await envoyer('Network.enable');
await envoyer('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

const pages = [
  ['racine', '/'],
  ['sommaire', '/rendus/'],
  ['audit', '/rendus/audit.html'],
  ['process', '/rendus/process.html'],
  ['lire-decisions', '/rendus/lire.html?f=memoire/decisions.md'],
  ['lire-audit', '/rendus/lire.html?f=audit/audit.md'],
  ['refonte-1148', '/refonte/?heure=11:48'],
  ['refonte-1232', '/refonte/?heure=12:32'],
];
const resultat = {};
for (const [nom, chemin] of pages) {
  reponses.length = 0;
  await envoyer('Page.navigate', { url: racine + chemin }); await pause(3500);
  const infos = await evaluer(`(async () => { await document.fonts.ready;
    const liens = [...document.querySelectorAll('a[href]')].map((a) => ({ texte: a.textContent.replace(/\\s+/g,' ').trim().slice(0,40), href: a.getAttribute('href'), cible: a.target || '' }));
    return { adresse: location.href, titre: document.title, h1: document.querySelector('h1')?.textContent.trim().slice(0, 80),
      polices: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family + ' ' + f.weight),
      polices_en_echec: [...document.fonts].filter((f) => f.status === 'error').map((f) => f.family + ' ' + f.weight),
      images_cassees: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')),
      texte_debut: document.body.innerText.replace(/\\s+/g,' ').slice(0, 300), liens_pied: liens.filter((l) => /process|audit/i.test(l.href)).slice(-4), pilules: liens.filter((l) => /refonte|audit\\.html|process\\.html/.test(l.href)).slice(0, 3) }; })()`);
  const erreurs = reponses.filter((r) => r.echec || r.statut >= 400);
  const cap = await envoyer('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(sortie, `en-ligne-${nom}.png`), Buffer.from(cap.data, 'base64'));
  resultat[nom] = { ...infos, requetes: reponses.length, erreurs };
}
writeFileSync(join(sortie, 'site-en-ligne.json'), JSON.stringify(resultat, null, 1));
for (const [k, v] of Object.entries(resultat)) console.log(k, '|', v.adresse, '|', v.titre, '| h1:', v.h1, '| polices:', v.polices?.length, 'échecs:', JSON.stringify(v.polices_en_echec), '| images cassées:', JSON.stringify(v.images_cassees), '| erreurs:', JSON.stringify(v.erreurs));
ws.close(); nav.kill();
