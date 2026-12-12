// Parcours complet du contact client depuis « Autres trains à surveiller » (D-071), lecture seule.
// Contacter → Téléphone → Client contacté, puis capture de la mention, aux trois largeurs.
// Usage : node controle/outils/parcours-contact.mjs <chrome.exe> <URL> <dossier de sortie> <train>
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [chrome, url, sortie, train = 'LO-40330'] = process.argv.slice(2);
const PORT = 9336; const pause = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(sortie, { recursive: true });
const nav = spawn(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'controle-contact-'))}`, 'about:blank'], { stdio: 'ignore' });
let adresse;
for (let i = 0; i < 50 && !adresse; i++) { try { adresse = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((c) => c.type === 'page')?.webSocketDebuggerUrl; } catch { /* démarrage */ } if (!adresse) await pause(200); }
const ws = new WebSocket(adresse); let id = 0; const attente = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && attente.has(m.id)) { const { ok, ko } = attente.get(m.id); attente.delete(m.id); m.error ? ko(new Error(m.error.message)) : ok(m.result); } };
await new Promise((r) => { ws.onopen = r; });
const envoyer = (method, params = {}) => new Promise((ok, ko) => { attente.set(++id, { ok, ko }); ws.send(JSON.stringify({ id, method, params })); });
const evaluer = async (expression) => (await envoyer('Runtime.evaluate', { expression, returnByValue: true })).result.value;
// Le lien tel: ne doit pas faire quitter la page : on bloque seulement la navigation par défaut, le gestionnaire de la page s'exécute.
const appuyer = (cle) => evaluer(`(() => { const el = document.querySelector('[data-cle="${cle}"]'); if (!el) return 'absent : ${cle}';
  el.addEventListener('click', (ev) => { if ((el.getAttribute('href') || '').startsWith('tel:')) ev.preventDefault(); }, { once: true }); el.click(); return 'ok'; })()`);

await envoyer('Page.enable');
const resultat = {};
for (const f of [{ n: 'tablette-paysage', l: 1194, h: 834, t: true }, { n: 'tablette-portrait', l: 834, h: 1194, t: true }, { n: 'ecran-24p', l: 1920, h: 1080, t: false }]) {
  await envoyer('Emulation.setDeviceMetricsOverride', { width: f.l, height: f.h, deviceScaleFactor: 1, mobile: false });
  await envoyer('Emulation.setEmulatedMedia', { features: f.t ? [{ name: 'pointer', value: 'coarse' }, { name: 'hover', value: 'none' }] : [{ name: 'pointer', value: 'fine' }, { name: 'hover', value: 'hover' }] });
  await envoyer('Page.navigate', { url }); await pause(2000);
  const etapes = [await appuyer(`contacter-${train}`)]; await pause(300);
  etapes.push(await appuyer(`contactTelephone-${train}`)); await pause(500);
  etapes.push(await appuyer(`contactConfirmer-${train}`)); await pause(400);
  const ligne = await evaluer(`(() => { const b = document.querySelector('[data-cle="contacter-${train}"]'); const li = b?.closest('li');
    const m = li?.querySelector('.ligne-contacte'); const r = li?.getBoundingClientRect();
    const box = (el) => { if (!el) return null; const q = el.getBoundingClientRect(); return { x: Math.round(q.x), y: Math.round(q.y + scrollY), l: Math.round(q.width), h: Math.round(q.height) }; };
    li?.scrollIntoView({ block: 'center' });
    return { mention: m?.innerText, mention_boite: box(m), etiquette_boite: box(li?.querySelector('.etiquette')), ligne_boite: box(li), bouton_nom: b?.getAttribute('aria-label'), bouton_expanded: b?.getAttribute('aria-expanded'), focus: document.activeElement?.getAttribute('aria-label') || document.activeElement?.textContent?.trim().slice(0, 40) }; })()`);
  await pause(200);
  const cap = await envoyer('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(sortie, `contact-${f.n}.png`), Buffer.from(cap.data, 'base64'));
  resultat[f.n] = { etapes, ...ligne };
}
writeFileSync(join(sortie, 'parcours-contact.json'), JSON.stringify(resultat, null, 1));
console.log(JSON.stringify(resultat, null, 1));
ws.close(); nav.kill();
