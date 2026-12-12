// Essais de la page refondue dans Chromium (agent 4) : parcours « Prévenir le client »,
// menu, déplis, mémoire du navigateur, remise à zéro, et états de chaque élément interactif.
// Usage : node design/outils/essais-parcours.mjs <chemin de chrome.exe> <URL de refonte/index.html> <dossier de sortie>
// Écrit : <sortie>/essais-parcours.json, <sortie>/captures/essai-*.png, <sortie>/captures/refonte-etats-interactifs.png
// Un essai raté fait sortir le script avec le code 1.

import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [chrome, adresse, sortie] = process.argv.slice(2);
if (!chrome || !adresse || !sortie) { console.error('Usage : node essais-parcours.mjs <chrome.exe> <url> <dossier de sortie>'); process.exit(1); }

const PORT = 9334;
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(join(sortie, 'captures'), { recursive: true });
const navigateur = spawn(chrome, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'essais-chromium-'))}`, 'about:blank',
], { stdio: 'ignore' });

async function ouvrir() {
  for (let i = 0; i < 50; i++) {
    try {
      const page = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((c) => c.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch { /* le navigateur démarre */ }
    await pause(200);
  }
  throw new Error('Chromium ne répond pas');
}

const erreursDePage = [];
const ws = new WebSocket(await ouvrir());
let numero = 0;
const attente = new Map();
const unefois = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && attente.has(m.id)) { const { ok, ko } = attente.get(m.id); attente.delete(m.id); m.error ? ko(new Error(m.error.message)) : ok(m.result); return; }
  if (m.method === 'Runtime.exceptionThrown') erreursDePage.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') erreursDePage.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') erreursDePage.push(`${m.params.entry.text} ${m.params.entry.url || ''}`);
  if (unefois.has(m.method)) { unefois.get(m.method)(m.params); unefois.delete(m.method); }
};
await new Promise((r) => { ws.onopen = r; });
const cdp = (method, params = {}) => new Promise((ok, ko) => { attente.set(++numero, { ok, ko }); ws.send(JSON.stringify({ id: numero, method, params })); });
const evenement = (method) => new Promise((r) => unefois.set(method, r));

const js = async (expression) => {
  const { result, exceptionDetails } = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text);
  return result.value;
};
const aller = async (url, largeur = 1194, hauteur = 834) => {
  await cdp('Emulation.setDeviceMetricsOverride', { width: largeur, height: hauteur, deviceScaleFactor: 1, mobile: false });
  const charge = evenement('Page.loadEventFired');
  await cdp('Page.navigate', { url });
  await charge;
  // Dans Chromium sans écran, suivre un lien tel: ou mailto: bloque les clics suivants (constaté le 12/12).
  // L'essai empêche donc l'appareil d'ouvrir le lien, et seulement cela : le gestionnaire de la page s'exécute.
  // L'ouverture réelle du téléphone ou de la messagerie n'est PAS essayée ici.
  await js(`document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="tel:"], a[href^="mailto:"]'); if (a) { e.preventDefault(); (window.liensSuivis ||= []).push(a.getAttribute('href').split(':')[0]); } }, true)`);
  await pause(300);
};
const photo = async (nom, clip) => {
  const { data } = await cdp('Page.captureScreenshot', { format: 'png', ...(clip ? { clip: { ...clip, scale: 1 }, captureBeyondViewport: true } : {}) });
  writeFileSync(join(sortie, 'captures', `${nom}.png`), Buffer.from(data, 'base64'));
  return data;
};
const centre = (selecteur) => js(`(() => { const el = document.querySelector(${JSON.stringify(selecteur)}); if (!el) return null; el.scrollIntoView({ block: 'center' }); const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
// Un vrai clic de souris, à l'endroit où l'élément est affiché.
const cliquer = async (selecteur) => {
  const p = await centre(selecteur);
  if (!p) throw new Error(`Élément absent : ${selecteur}`);
  await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p.x, y: p.y });
  await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'left', clickCount: 1 });
  await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x, y: p.y, button: 'left', clickCount: 1 });
  await pause(150);
};
const texte = (selecteur) => js(`document.querySelector(${JSON.stringify(selecteur)})?.textContent.replace(/\\s+/g, ' ').trim() ?? null`);
const cle = (c) => `[data-cle="${c}"]`;

const essais = [];
const verifier = (nom, condition, constat) => {
  essais.push({ essai: nom, resultat: condition ? 'réussi' : 'RATÉ', constat });
  console.log(`${condition ? 'réussi' : 'RATÉ  '} · ${nom}${condition ? '' : ` → ${JSON.stringify(constat)}`}`);
};

try {
  await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Log.enable'); await cdp('DOM.enable'); await cdp('CSS.enable');
  const url = (h) => `${adresse}?heure=${h}`;

  // ------------------------------------------------------------------ 1. Parcours à 11 h 48
  await aller(url('11:48'));
  await js('localStorage.clear()');
  await aller(url('11:48'));
  verifier('11 h 48 : la page affiche l\'heure forcée', (await texte('#heure')) === '11 h 48', await texte('#heure'));
  verifier('11 h 48 : titre du bloc', (await texte('#titre-arretes')) === 'Trains arrêtés · 1 client à prévenir', await texte('#titre-arretes'));
  verifier('11 h 48 : deux trains arrêtés', (await js('document.querySelectorAll("#arretes .arret").length')) === 2, null);

  await cliquer(cle('prevenir-LO-40346'));
  const liens = await js('[...document.querySelectorAll("#arretes a.bouton")].map((a) => ({ texte: a.textContent.trim(), href: a.getAttribute("href").slice(0, 60) }))');
  verifier('« Prévenir le client » ouvre deux choix', liens.length === 2 && liens[0].href.startsWith('tel:+3326191') && liens[1].href.startsWith('mailto:regulation@cdc.example'), liens);
  verifier('le focus passe sur « Téléphone »', (await js('document.activeElement?.dataset.cle')) === 'telephone-LO-40346', await js('document.activeElement?.dataset.cle'));
  await photo('essai-1-choix-du-moyen');

  await cliquer(cle('retour-LO-40346'));
  verifier('« Retour » referme les choix', (await js(`!!document.querySelector('${cle('prevenir-LO-40346')}')`)) === true, null);

  await cliquer(cle('prevenir-LO-40346'));
  await cliquer(cle('telephone-LO-40346'));
  await pause(300);
  verifier('« Téléphone » : la page reste ouverte et note l\'appel', /Appel lancé à 11 h 48/.test(await texte('#arretes .arret-action')), await texte('#arretes .arret-action'));
  verifier('le décompte continue pendant l\'appel', /Reste 32 min/.test(await texte('#arretes .arret-action')), null);
  verifier('le titre compte toujours un client à prévenir', (await texte('#titre-arretes')).includes('1 client à prévenir'), await texte('#titre-arretes'));
  await photo('essai-2-appel-lance');

  await cliquer(cle('reessayer-LO-40346'));
  verifier('« Pas joint, réessayer » rouvre les deux choix', (await js('document.querySelectorAll("#arretes a.bouton").length')) === 2, null);
  await cliquer(cle('mail-LO-40346'));
  await pause(300);
  verifier('« Mail » : la page note le mail ouvert', /Mail ouvert à 11 h 48/.test(await texte('#arretes .arret-action')), await texte('#arretes .arret-action'));
  await cliquer(cle('confirmer-LO-40346'));
  verifier('« Client prévenu » : la ligne le dit, avec le moyen et l\'heure', /Client prévenu par mail à 11 h 48/.test(await texte('#arretes .arret-action')), await texte('#arretes .arret-action'));
  verifier('le titre passe à « clients prévenus »', (await texte('#titre-arretes')) === 'Trains arrêtés · clients prévenus', await texte('#titre-arretes'));
  verifier('l\'annonce pour lecteur d\'écran est écrite', /LO-40346/.test(await texte('#annonce')), await texte('#annonce'));
  await photo('essai-3-client-prevenu');

  // ------------------------------------------------------------------ 2. Mémoire du navigateur
  await aller(url('11:48'));
  verifier('après rechargement, le client reste prévenu', /Client prévenu par mail/.test(await texte('#arretes .arret-action')), await texte('#arretes .arret-action'));
  await js(`(() => { const m = JSON.parse(localStorage.getItem('tableau-de-marche')); m.jour = '2000-01-01'; localStorage.setItem('tableau-de-marche', JSON.stringify(m)); })()`);
  await aller(url('11:48'));
  verifier('si le jour a changé, la mémoire est effacée', (await js(`!!document.querySelector('${cle('prevenir-LO-40346')}')`)) === true, await texte('#arretes .arret-action'));

  // ------------------------------------------------------------------ 3. Annuler, délai dépassé
  await cliquer(cle('annuler-LO-40339'));
  const depasse = await js(`document.querySelector('${cle('prevenir-LO-40339')}')?.closest('.arret-action').textContent.replace(/\\s+/g, ' ').trim()`);
  verifier('« Annuler » sur un client prévenu par le scénario : délai dépassé affiché', /Délai dépassé depuis 1 h 36/.test(depasse || ''), depasse);
  verifier('le titre compte deux clients à prévenir', (await texte('#titre-arretes')) === 'Trains arrêtés · 2 clients à prévenir', await texte('#titre-arretes'));
  await photo('essai-4-delai-depasse');

  // ------------------------------------------------------------------ 4. Menu, déplis, remise à zéro
  await cliquer(cle('menu-trains'));
  verifier('menu : une entrée sans page répond', (await texte('#reponse-menu')) === 'La page « Trains » n\'est pas réalisée dans cet exercice.', await texte('#reponse-menu'));
  await cliquer(cle('deplier-LO-40334'));
  verifier('une ligne de train se déplie', (await js(`document.querySelector('${cle('deplier-LO-40334')}').getAttribute('aria-expanded') === 'true' && !document.getElementById('detail-LO-40334').hidden`)) === true, null);
  verifier('le focus reste sur la ligne dépliée', (await js('document.activeElement?.dataset.cle')) === 'deplier-LO-40334', await js('document.activeElement?.dataset.cle'));
  await cliquer(cle('repli-arrives'));
  verifier('une liste repliée s\'ouvre', (await js('!document.getElementById("repli-arrives").hidden && document.querySelectorAll("#repli-arrives > li").length')) === 14, await js('document.querySelectorAll("#repli-arrives > li").length'));
  await photo('essai-5-menu-et-deplis');
  await cliquer(cle('reinitialiser'));
  verifier('« Réinitialiser » remet la démonstration à zéro', (await texte('#titre-arretes')) === 'Trains arrêtés · 1 client à prévenir', await texte('#titre-arretes'));

  // ------------------------------------------------------------------ 5. Autres heures
  for (const [h, attendu] of [['00:05', /Aucun train arrêté à 0 h 05/], ['12:32', /Délai dépassé depuis 12 min/], ['21:48', /Prévenir le client/]]) {
    await aller(url(h));
    await js('localStorage.clear()');
    await aller(url(h));
    verifier(`${h} : contenu attendu dans le bloc des trains arrêtés`, attendu.test(await texte('#arretes')), (await texte('#arretes')).slice(0, 160));
    verifier(`${h} : pas de débordement horizontal`, (await js('document.documentElement.scrollWidth <= innerWidth')) === true, null);
    await photo(`essai-heure-${h.replace(':', 'h')}`);
  }
  await aller(`${adresse}?heure=25:99`);
  verifier('heure forcée invalide : la page suit l\'horloge du poste', (await js('document.getElementById("heure-forcee").hidden')) === true, await texte('#heure'));
  await aller(adresse);
  verifier('sans heure forcée : la page s\'affiche', (await js('document.querySelectorAll("#compteurs .compteur").length')) === 4, null);

  // ------------------------------------------------------------------ 6. Clavier
  await aller(url('11:48'));
  await js('localStorage.clear()');
  await aller(url('11:48'));
  const ordre = [];
  for (let i = 0; i < 12; i++) {
    await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
    await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
    ordre.push(await js('(document.activeElement.dataset.cle || document.activeElement.textContent.trim()).slice(0, 30)'));
  }
  verifier('ordre de tabulation : évitement, menu, puis l\'action la plus urgente', ordre[0] === 'Aller au contenu' && ordre[1] === 'Accueil' && ordre[7] === 'prevenir-LO-40346', ordre);
  await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, modifiers: 8 });
  await js(`document.querySelector('${cle('prevenir-LO-40346')}').focus()`);
  await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: '\r' });
  await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await pause(150);
  verifier('au clavier : Entrée sur « Prévenir le client » ouvre les choix', (await js('document.querySelectorAll("#arretes a.bouton").length')) === 2, null);

  // ------------------------------------------------------------------ 7. États de chaque élément interactif
  // Chaque état est forcé par le navigateur (CSS.forcePseudoState), photographié, et son contraste mesuré.
  const lum = `(c) => { const [r, g, b] = c.match(/[\\d.]+/g).slice(0, 3).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }`;
  const lire = (selecteur) => js(`(() => {
    const lum = ${lum};
    const el = document.querySelector(${JSON.stringify(selecteur)});
    const s = getComputedStyle(el);
    let fond = null;
    for (let n = el; n && !fond; n = n.parentElement) { const f = getComputedStyle(n).backgroundColor; if (!/, 0\\)$/.test(f) && f !== 'transparent') fond = f; }
    fond = fond || 'rgb(255, 255, 255)';
    const r = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100; };
    const b = el.getBoundingClientRect();
    return { texte: s.color, fond, contraste: r(s.color, fond), contour: s.outlineStyle === 'none' ? null : s.outlineWidth + ' ' + s.outlineStyle + ' ' + s.outlineColor,
      hauteur: Math.round(b.height), largeur: Math.round(b.width), boite: { x: Math.max(0, b.x - 10), y: Math.max(0, b.y + scrollY - 10), width: b.width + 20, height: b.height + 20 } };
  })()`);
  const { root } = await cdp('DOM.getDocument');
  const elements = [
    ['Bouton principal « Prévenir le client »', cle('retour-LO-40346'), null],
    ['Lien-bouton « Téléphone »', cle('telephone-LO-40346'), null],
    ['Bouton secondaire « Retour »', cle('retour-LO-40346'), null],
    ['Menu : page courante', '.menu [aria-current="page"]', null],
    ['Menu : entrée sans page', cle('menu-trains'), null],
    ['Ligne de train dépliable', cle('deplier-LO-40334'), null],
    ['Liste repliée', cle('repli-arrives'), null],
    ['« Réinitialiser la démonstration »', cle('reinitialiser'), null],
  ];
  // Le bouton principal au repos n'existe que quand les choix sont fermés : on le prend sur l'autre état de la page.
  elements[0][1] = cle('telephone-LO-40346');
  elements.splice(1, 1);
  elements[0][0] = 'Bouton principal (ici « Téléphone », lien natif)';
  const etats = { repos: [], survol: ['hover'], appui: ['hover', 'active'], focus: ['focus', 'focus-visible'] };
  const planche = [];
  const releve = [];
  for (const [nom, selecteur] of elements) {
    const { nodeId } = await cdp('DOM.querySelector', { nodeId: root.nodeId, selector: selecteur });
    if (!nodeId) { verifier(`états : ${nom} présent`, false, selecteur); continue; }
    await js(`document.querySelector(${JSON.stringify(selecteur)}).scrollIntoView({ block: 'center' })`);
    const ligne = { element: nom, etats: {} };
    const images = [];
    for (const [etat, pseudo] of Object.entries(etats)) {
      await cdp('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: pseudo });
      const m = await lire(selecteur);
      const { boite, ...mesure } = m;
      ligne.etats[etat] = mesure;
      images.push({ etat, data: await photo(`essai-etat-tmp`, boite), mesure });
    }
    await cdp('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
    releve.push(ligne);
    planche.push({ nom, images });
    const pire = Math.min(...Object.values(ligne.etats).map((e) => e.contraste));
    verifier(`états : ${nom} — texte lisible dans tous les états (4,5:1 au moins)`, pire >= 4.5, ligne.etats);
    verifier(`états : ${nom} — contour de focus visible`, !!ligne.etats.focus.contour && !ligne.etats.repos.contour, ligne.etats.focus.contour);
  }
  // Planche des états : une ligne par élément, une colonne par état.
  const html = `<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><body style="margin:16px;font:14px sans-serif;background:#fff;color:#000">
    <p>États des éléments interactifs, forcés par le navigateur. Sous chaque vignette : contraste du texte sur son fond.</p>
    <table style="border-collapse:collapse">${planche.map((p) => `<tr><th style="text-align:left;padding:6px 12px 6px 0;max-width:180px">${p.nom}</th>${p.images.map((i) => `<td style="padding:6px;vertical-align:top"><div>${i.etat}</div><img src="data:image/png;base64,${i.data}" style="max-width:300px;border:1px solid #ccc"><div>${String(i.mesure.contraste).replace('.', ',')}:1</div></td>`).join('')}</tr>`).join('')}</table></body></html>`;
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1500, height: 900, deviceScaleFactor: 1, mobile: false });
  const charge = evenement('Page.loadEventFired');
  const { frameTree } = await cdp('Page.getFrameTree');
  await cdp('Page.navigate', { url: 'about:blank' });
  await charge;
  await cdp('Page.setDocumentContent', { frameId: frameTree.frame.id, html });
  await pause(400);
  const hauteur = await js('document.documentElement.scrollHeight');
  await photo('refonte-etats-interactifs', { x: 0, y: 0, width: 1500, height: hauteur });

  // Cibles : hauteur de chaque élément actionnable, à la taille tablette.
  await aller(url('11:48'));
  const cibles = await js('[...document.querySelectorAll("a[href], button")].filter((el) => el.offsetParent).map((el) => ({ texte: el.textContent.trim().slice(0, 28), h: Math.round(el.getBoundingClientRect().height), l: Math.round(el.getBoundingClientRect().width) }))');
  const petites = cibles.filter((c) => c.h < 48 || c.l < 48);
  verifier('cibles : toutes à 48 px au moins dans les deux sens (hors lien d\'évitement)', petites.filter((c) => c.texte !== 'Aller au contenu').length === 0, petites);

  verifier('aucune erreur dans la console pendant les essais', erreursDePage.length === 0, erreursDePage);
  writeFileSync(join(sortie, 'essais-parcours.json'), JSON.stringify({ date: new Date().toLocaleString('fr-FR'), essais, etats: releve, cibles }, null, 2));
} finally {
  ws.close();
  navigateur.kill();
}
const rates = essais.filter((e) => e.resultat !== 'réussi').length;
console.log(`\n${essais.length - rates} essais réussis sur ${essais.length}.`);
process.exit(rates ? 1 : 0);
