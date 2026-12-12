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
// Un appui au doigt, quand le tactile est simulé.
const cliquerTactile = async (selecteur) => {
  const p = await centre(selecteur);
  if (!p) throw new Error(`Élément absent : ${selecteur}`);
  await cdp('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: p.x, y: p.y }] });
  await cdp('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await pause(200);
};
const texte = (selecteur) => js(`document.querySelector(${JSON.stringify(selecteur)})?.textContent.replace(/\\s+/g, ' ').trim() ?? null`);
const cle = (c) => `[data-cle="${c}"]`;
// Le texte de la colonne d'action d'un train arrêté (l'ordre des trains change avec l'urgence).
const action = (train) => js(`document.querySelector('.arret-action [data-train="${train}"]')?.closest('.arret-action').textContent.replace(/\\s+/g, ' ').trim() ?? null`);
const tactile = (oui) => cdp('Emulation.setTouchEmulationEnabled', oui ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });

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
  verifier('« Téléphone » : la page reste ouverte et note l\'appel', /Appel lancé à 11 h 48/.test(await action('LO-40346')), await action('LO-40346'));
  verifier('le décompte continue pendant l\'appel', /Reste 32 min/.test(await action('LO-40346')), null);
  verifier('le titre compte toujours un client à prévenir', (await texte('#titre-arretes')).includes('1 client à prévenir'), await texte('#titre-arretes'));
  await photo('essai-2-appel-lance');

  await cliquer(cle('reessayer-LO-40346'));
  verifier('« Pas joint, réessayer » rouvre les deux choix', (await js('document.querySelectorAll("#arretes a.bouton").length')) === 2, null);
  await cliquer(cle('mail-LO-40346'));
  await pause(300);
  verifier('« Mail » : la page note le mail ouvert', /Mail ouvert à 11 h 48/.test(await action('LO-40346')), await action('LO-40346'));
  await cliquer(cle('confirmer-LO-40346'));
  verifier('« Client prévenu » : la ligne le dit, avec le moyen et l\'heure', /Client prévenu à 11\sh\s48\s+par mail/.test(await action('LO-40346')), await action('LO-40346'));
  verifier('le titre passe à « clients prévenus »', (await texte('#titre-arretes')) === 'Trains arrêtés · clients prévenus', await texte('#titre-arretes'));
  verifier('l\'annonce pour lecteur d\'écran est écrite', /LO-40346/.test(await texte('#annonce')), await texte('#annonce'));
  await photo('essai-3-client-prevenu');

  // ------------------------------------------------------------------ 2. Mémoire du navigateur
  await aller(url('11:48'));
  verifier('après rechargement, le client reste prévenu', /Client prévenu à 11\sh\s48\s+par mail/.test(await action('LO-40346')), await action('LO-40346'));
  await js(`(() => { const m = JSON.parse(localStorage.getItem('tableau-de-marche')); m.jour = '2000-01-01'; localStorage.setItem('tableau-de-marche', JSON.stringify(m)); })()`);
  await aller(url('11:48'));
  verifier('si le jour a changé, la mémoire est effacée', (await js(`!!document.querySelector('${cle('prevenir-LO-40346')}')`)) === true, await action('LO-40346'));

  // ------------------------------------------------------------------ 3. Annuler, délai dépassé
  await cliquer(cle('annuler-LO-40339'));
  const depasse = await js(`document.querySelector('${cle('prevenir-LO-40339')}')?.closest('.arret-action').textContent.replace(/\\s+/g, ' ').trim()`);
  verifier('« Pas prévenu » sur un client prévenu par le scénario : délai dépassé affiché', /Délai dépassé depuis 1 h 36/.test(depasse || ''), depasse);
  verifier('le titre compte deux clients à prévenir', (await texte('#titre-arretes')) === 'Trains arrêtés · 2 clients à prévenir', await texte('#titre-arretes'));
  await photo('essai-4-delai-depasse');

  // ------------------------------------------------------------------ 4. Menu, déplis, remise à zéro
  await cliquer(cle('menu-trains'));
  verifier('menu : une entrée sans page répond', (await texte('#reponse-menu')) === 'La page « Trains » n\'est pas réalisée dans cet exercice', await texte('#reponse-menu'));
  // « Analyse » : septième entrée, pour le chef de salle (demande d'Alexis du 12/12). Même comportement que les autres.
  const analyse = await js(`(() => { const b = document.querySelector('${cle('menu-analyse')}'); const entrees = [...document.querySelectorAll('.menu li')].map((li) => li.textContent.trim()); return { nom: b.textContent.trim(), balise: b.tagName, href: b.getAttribute('href'), desactive: b.getAttribute('aria-disabled'), entrees }; })()`);
  verifier('menu : sept entrées, « Analyse » en dernier, un bouton et non un faux lien', analyse.entrees.length === 7 && analyse.entrees[6] === 'Analyse' && analyse.nom === 'Analyse' && analyse.balise === 'BUTTON' && analyse.href === null && analyse.desactive === 'true', analyse);
  await cliquer(cle('menu-analyse'));
  verifier('menu : « Analyse » répond, dit pour qui est la page et qu\'elle est hors de l\'exercice', (await texte('#reponse-menu')) === 'La page « Analyse », destinée au chef de salle (indicateurs sur la durée : ponctualité, causes des retards), n\'est pas réalisée dans cet exercice', await texte('#reponse-menu'));
  await cliquer(cle('menu-trains'));
  await cliquer(cle('deplier-LO-40334'));
  verifier('une ligne de train se déplie', (await js(`document.querySelector('${cle('deplier-LO-40334')}').getAttribute('aria-expanded') === 'true' && !document.getElementById('detail-LO-40334').hidden`)) === true, null);
  verifier('le focus reste sur la ligne dépliée', (await js('document.activeElement?.dataset.cle')) === 'deplier-LO-40334', await js('document.activeElement?.dataset.cle'));
  await cliquer(cle('repli-arrives'));
  verifier('une liste repliée s\'ouvre', (await js('!document.getElementById("repli-arrives").hidden && document.querySelectorAll("#repli-arrives > li").length')) === 14, await js('document.querySelectorAll("#repli-arrives > li").length'));
  await photo('essai-5-menu-et-deplis');
  await cliquer(cle('reinitialiser'));
  verifier('« Réinitialiser » remet la démonstration à zéro', (await texte('#titre-arretes')) === 'Trains arrêtés · 1 client à prévenir', await texte('#titre-arretes'));

  // ------------------------------------------------------------------ 4 bis. Train en retard : contacter le client (D-071)
  const ligne = (train) => js(`document.querySelector('${cle(`contacter-${train}`)}')?.closest('li').textContent.replace(/\\s+/g, ' ').trim() ?? null`);
  verifier('train en retard : bouton de contact avec un nom accessible', (await js(`document.querySelector('${cle('contacter-LO-40334')}')?.getAttribute('aria-label')`)) === 'Contacter le client de LO-40334', await ligne('LO-40334'));
  // Train annulé : le bouton aussi (décision d'Alexis du 12/12), même déroulé, objet du mail adapté.
  verifier('train annulé : bouton de contact avec un nom accessible', (await js(`document.querySelector('${cle('contacter-LO-40330')}')?.getAttribute('aria-label')`)) === 'Contacter le client de LO-40330', await ligne('LO-40330'));
  await cliquer(cle('contacter-LO-40330'));
  const mailAnnule = decodeURIComponent(await js(`document.querySelector('${cle('contactMail-LO-40330')}').getAttribute('href')`));
  verifier('train annulé : le mail dit « annulé », pas « en retard »', /subject=Train LO-40330 annulé/.test(mailAnnule) && /est annulé : il devait partir à 7 h 40/.test(mailAnnule) && !/retard/.test(mailAnnule), mailAnnule);
  await cliquer(cle('contactMail-LO-40330'));
  await pause(300);
  await cliquer(cle('contactConfirmer-LO-40330'));
  verifier('train annulé : « Client contacté » s\'écrit dans la ligne', /Client contacté à 11 h 48 par mail/.test(await ligne('LO-40330')), await ligne('LO-40330'));
  await aller(url('11:48'));
  verifier('train annulé : après rechargement, le contact reste noté', /Client contacté à 11 h 48 par mail/.test(await ligne('LO-40330')), await ligne('LO-40330'));
  await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 });
  await js(`document.querySelector('#titre-trains').scrollIntoView({ block: 'center' })`);
  await photo('essai-10-train-annule-client-contacte');
  await cliquer(cle('contacter-LO-40330'));
  await cliquer(cle('contactAnnuler-LO-40330'));
  verifier('train annulé : « Pas contacté » retire la mention', !/Client contacté/.test(await ligne('LO-40330')), await ligne('LO-40330'));
  await js(`document.querySelector('${cle('contacter-LO-40334')}').scrollIntoView({ block: 'center' })`);
  await photo('essai-8-retard-avant-contact');
  await cliquer(cle('contacter-LO-40334'));
  const liensRetard = await js(`[...document.querySelectorAll('#contact-LO-40334 a.bouton')].map((a) => a.getAttribute('href').slice(0, 44))`);
  verifier('« Contacter » ouvre téléphone et mail', liensRetard.length === 2 && liensRetard[0].startsWith('tel:+33') && liensRetard[1].startsWith('mailto:'), liensRetard);
  verifier('le focus passe sur « Téléphone »', (await js('document.activeElement?.dataset.cle')) === 'contactTelephone-LO-40334', await js('document.activeElement?.dataset.cle'));
  await cliquer(cle('contactRetour-LO-40334'));
  verifier('« Retour » referme le contact', (await js(`document.getElementById('contact-LO-40334').hidden`)) === true, null);
  await cliquer(cle('contacter-LO-40334'));
  await cliquer(cle('contactTelephone-LO-40334'));
  await pause(300);
  verifier('« Téléphone » : la ligne note l\'appel et demande la confirmation', /Appel lancé à 11 h 48/.test(await ligne('LO-40334')) && /Client contacté/.test(await ligne('LO-40334')), await ligne('LO-40334'));
  await cliquer(cle('contactReessayer-LO-40334'));
  verifier('« Pas joint, réessayer » rouvre les deux choix', (await js(`document.querySelectorAll('#contact-LO-40334 a.bouton').length`)) === 2, null);
  await cliquer(cle('contactMail-LO-40334'));
  await pause(300);
  await cliquer(cle('contactConfirmer-LO-40334'));
  verifier('« Client contacté » : la ligne le dit, avec l\'heure et le moyen', /Client contacté à 11 h 48 par mail/.test(await ligne('LO-40334')), await ligne('LO-40334'));
  verifier('le titre des trains arrêtés ne compte pas ce contact', (await texte('#titre-arretes')) === 'Trains arrêtés · 1 client à prévenir', await texte('#titre-arretes'));
  await js(`document.querySelector('${cle('contacter-LO-40334')}').scrollIntoView({ block: 'center' })`);
  await photo('essai-9-retard-client-contacte');
  await aller(url('11:48'));
  verifier('après rechargement, le contact reste noté', /Client contacté à 11 h 48 par mail/.test(await ligne('LO-40334')), await ligne('LO-40334'));
  await cliquer(cle('contacter-LO-40334'));
  await cliquer(cle('contactAnnuler-LO-40334'));
  verifier('« Pas contacté » retire la mention', !/Client contacté/.test(await ligne('LO-40334')), await ligne('LO-40334'));
  await js(`(() => { localStorage.setItem('tableau-de-marche', JSON.stringify({ jour: '2000-01-01', declarations: { 'contact:LO-40334': { etat: 'prevenu', a: 700, par: 'mail' } } })); })()`);
  await aller(url('11:48'));
  verifier('si le jour a changé, le contact est effacé', !/Client contacté/.test(await ligne('LO-40334')), await ligne('LO-40334'));

  // ------------------------------------------------------------------ 5. Autres heures
  for (const [h, attendu] of [['00:05', /Aucun train arrêté à 0 h 05/], ['12:32', /Délai dépassé depuis 12 min/], ['21:48', /Prévenir le client/]]) {
    await aller(url(h));
    await js('localStorage.clear()');
    await aller(url(h));
    verifier(`${h} : contenu attendu dans le bloc des trains arrêtés`, attendu.test(await texte('#arretes')), (await texte('#arretes')).slice(0, 160));
    verifier(`${h} : pas de débordement horizontal`, (await js('document.documentElement.scrollWidth <= innerWidth')) === true, null);
    await photo(`essai-heure-${h.replace(':', 'h')}`);
  }
  // Hors des trois formats du brief : un écran de téléphone et une fenêtre zoomée à 200 % ne doivent rien casser.
  for (const [largeur, hauteur, nom] of [[390, 844, 'téléphone 390 px'], [597, 417, 'tablette paysage zoomée à 200 %']]) {
    await aller(url('11:48'), largeur, hauteur);
    const etroit = await js('({ page: document.documentElement.scrollWidth, fenetre: innerWidth })');
    verifier(`${nom} : pas de débordement horizontal`, etroit.page <= etroit.fenetre, etroit);
    await photo(`essai-etroit-${largeur}px`);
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
  verifier('ordre de tabulation : évitement, menu, puis l\'action la plus urgente', ordre[0] === 'Aller au contenu' && ordre[1] === 'Accueil' && ordre[6] === 'menu-carte' && ordre[7] === 'menu-analyse' && ordre[8] === 'prevenir-LO-40346', ordre);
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
  await js('document.activeElement?.blur()');
  const { root } = await cdp('DOM.getDocument');
  const elements = [
    ['Bouton principal « Prévenir le client »', cle('retour-LO-40346'), null],
    ['Lien-bouton « Téléphone »', cle('telephone-LO-40346'), null],
    ['Bouton secondaire « Retour »', cle('retour-LO-40346'), null],
    ['Menu : page courante', '.menu [aria-current="page"]', null],
    ['Menu : entrée sans page', cle('menu-trains'), null],
    ['Ligne de train dépliable', cle('deplier-LO-40334'), null],
    ['Liste repliée', cle('repli-arrives'), null],
    ['Bouton discret « Pas prévenu »', cle('annuler-LO-40339'), null],
    ['« Réinitialiser la démonstration »', cle('reinitialiser'), null],
  ];
  // Le bouton principal au repos n'existe que quand les choix sont fermés : on le prend sur l'autre état de la page.
  elements[0][1] = cle('telephone-LO-40346');
  elements.splice(1, 1);
  elements[0][0] = 'Bouton principal (ici « Téléphone », lien natif)';
  const etats = { repos: [], survol: ['hover'], appui: ['hover', 'active'], focus: ['focus', 'focus-visible'] };
  const planche = [];
  const releve = [];
  const mesurerEtats = async ([nom, selecteur]) => {
    const { nodeId } = await cdp('DOM.querySelector', { nodeId: root.nodeId, selector: selecteur });
    if (!nodeId) { verifier(`états : ${nom} présent`, false, selecteur); return; }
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
  };
  for (const element of elements) await mesurerEtats(element);
  // Délai dépassé : mention rouge, bouton bleu ordinaire (D-070, repris par Alexis le 12/12). L'arrêt est avancé ICI, dans la page
  // ouverte par l'essai, le temps de la mesure, puis remis à son heure.
  await js(`arrets.find((a) => a.train === 'LO-40346').debut = '10:30'; afficher(); document.activeElement?.blur();`);
  verifier('délai dépassé : la mention le dit, sans « Reste »', /Délai dépassé depuis 18 min/.test(await texte('#arretes')) && !/Reste/.test(await action('LO-40346')), await action('LO-40346'));
  const couleurs = await js(`(() => { const temoin = document.createElement('button'); temoin.className = 'bouton bouton-principal'; document.body.append(temoin); const r = { bouton: getComputedStyle(document.querySelector('${cle('telephone-LO-40346')}')).backgroundColor, bouton_ordinaire: getComputedStyle(temoin).backgroundColor, mention: getComputedStyle(document.querySelector('.mention-depasse')).color, etiquette_rouge: getComputedStyle(document.querySelector('#arretes .etiquette')).backgroundColor }; temoin.remove(); return r; })()`);
  verifier('délai dépassé : le bouton reste le bouton bleu ordinaire, la mention est rouge', couleurs.bouton === couleurs.bouton_ordinaire && couleurs.mention === couleurs.etiquette_rouge && couleurs.mention !== couleurs.bouton, couleurs);
  await mesurerEtats(['Bouton du délai dépassé, bleu comme les autres (ici « Téléphone »)', cle('telephone-LO-40346'), null]);
  await js(`arrets.find((a) => a.train === 'LO-40346').debut = '11:20'; afficher(); document.activeElement?.blur();`);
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

  // Cibles : taille de chaque élément actionnable, à la souris puis au doigt (D-058, Z-4).
  const relever = () => js('[...document.querySelectorAll("a[href], button")].filter((el) => el.offsetParent && !el.classList.contains("evitement")).map((el) => ({ texte: el.textContent.trim().slice(0, 28), parcours: el.classList.contains("bouton-parcours"), h: Math.round(el.getBoundingClientRect().height), l: Math.round(el.getBoundingClientRect().width) }))');
  await aller(url('11:48'));
  const ciblesSouris = await relever();
  verifier('cibles à la souris : 48 px au moins dans les deux sens', ciblesSouris.every((c) => c.h >= 48 && c.l >= 48), ciblesSouris.filter((c) => c.h < 48 || c.l < 48));
  await tactile(true);
  await aller(url('11:48'));
  verifier('tactile simulé : la page voit un pointeur grossier', (await js('matchMedia("(pointer: coarse)").matches')) === true, null);
  // Rapports 1 et 2 du Contrôleur (M1 option B, N4, N1, m1).
  const ecartsCibles = () => js(`(() => {
    const c = [...document.querySelectorAll('#contenu a[href], #contenu button')].filter((el) => el.offsetParent)
      .map((el) => ({ nom: (el.getAttribute('aria-label') || el.textContent).trim().slice(0, 30), r: el.getBoundingClientRect() }));
    const proches = [];
    for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) {
      const a = c[i].r, b = c[j].r;
      const ecart = Math.round(Math.max(a.left - b.right, b.left - a.right, a.top - b.bottom, b.top - a.bottom) * 10) / 10;
      if (ecart < 16) proches.push({ a: c[i].nom, b: c[j].nom, ecart });
    }
    return { cibles: c.length, replis_ouverts: document.querySelectorAll('.repli-bouton[aria-expanded="true"]').length, replis_fermes: document.querySelectorAll('.repli-bouton[aria-expanded="false"]').length, panneau_contact: !!document.querySelector('.contact:not([hidden])'), proches };
  })()`);
  const ouvrirTout = () => js(`for (let i = 0; i < 12; i++) { const b = document.querySelector('.repli-bouton[aria-expanded="false"]'); if (!b) break; b.click(); } document.querySelector('.bouton-icone')?.click();`);
  const colonnes = await js(`(() => { const x = (s) => [...new Set([...document.querySelectorAll('#trains ' + s)].map((el) => Math.round(el.getBoundingClientRect().right)))]; return { lignes: document.querySelectorAll('#trains > .ligne').length, sans_bouton: document.querySelectorAll('#trains > .ligne:not(:has(.bouton-icone))').length, chevrons: x('.ligne-bouton > .icone'), statuts: x('.ligne-statut') }; })()`);
  verifier('autres trains : chaque ligne a son bouton téléphone, chevrons et étiquettes alignés', colonnes.lignes === 5 && colonnes.sans_bouton === 0 && colonnes.chevrons.length === 1 && colonnes.statuts.length === 1, colonnes);
  const hautTexte = () => js(`Math.round([...document.querySelectorAll('#arretes .arret')].find((el) => el.textContent.includes('LO-40346')).querySelector('.arret-train').getBoundingClientRect().top + scrollY)`);
  const hautAvant = await hautTexte();
  await cliquerTactile(cle('prevenir-LO-40346'));
  const hautApres = await hautTexte();
  verifier('le texte du train ne bouge pas quand le parcours s\'ouvre (tablette paysage, au doigt)', hautAvant === hautApres, { avant: hautAvant, apres: hautApres });
  await ouvrirTout();
  const prochesPaysage = await ecartsCibles();
  verifier('cibles au doigt, tablette paysage : 16 px au moins entre deux cibles voisines de la page (replis et contact ouverts)', prochesPaysage.replis_fermes === 0 && prochesPaysage.panneau_contact && prochesPaysage.proches.length === 0, prochesPaysage);
  await aller(url('11:48'), 834, 1194);
  const hautAvantPortrait = await hautTexte();
  await cliquerTactile(cle('prevenir-LO-40346'));
  const hautApresPortrait = await hautTexte();
  verifier('le texte du train ne bouge pas quand le parcours s\'ouvre (tablette portrait, au doigt)', hautAvantPortrait === hautApresPortrait, { avant: hautAvantPortrait, apres: hautApresPortrait });
  await ouvrirTout();
  const prochesPortrait = await ecartsCibles();
  verifier('cibles au doigt, tablette portrait : 16 px au moins entre deux cibles voisines de la page (replis et contact ouverts)', prochesPortrait.replis_fermes === 0 && prochesPortrait.panneau_contact && prochesPortrait.proches.length === 0, prochesPortrait);
  await aller(url('11:48'));
  await cliquerTactile(cle('prevenir-LO-40346'));
  const ciblesDoigt = await relever();
  verifier('cibles au doigt : 80 px au moins pour le parcours « Prévenir le client »', ciblesDoigt.filter((c) => c.parcours).length >= 2 && ciblesDoigt.filter((c) => c.parcours).every((c) => c.h >= 80), ciblesDoigt.filter((c) => c.parcours));
  verifier('cibles au doigt : 56 px au moins pour tout le reste', ciblesDoigt.every((c) => c.h >= 56 && c.l >= 56), ciblesDoigt.filter((c) => c.h < 56 || c.l < 56));
  const ecarts = await js('(() => { const b = [...document.querySelectorAll(".arret-action .bouton")].map((el) => el.getBoundingClientRect()); return b.slice(1).map((r, i) => Math.round(r.top - b[i].bottom)); })()');
  verifier('cibles au doigt : 16 px au moins entre deux boutons du parcours', ecarts.length > 0 && ecarts.every((e) => e >= 16), ecarts);
  await photo('essai-6-tactile-choix-du-moyen');

  // Trois trains arrêtés en même temps (réserve du Pilote sur Z-4). Le scénario n'en a jamais plus de deux :
  // un troisième arrêt est ajouté ICI, dans la page ouverte par l'essai, et nulle part ailleurs.
  await aller(url('11:48'));
  await js(`arrets.push({ train: 'LO-40334', debut: '11:30', fin: '12:10', lieu: 'Redon', incident: 'INC-06', prevenuA: null, prevenuPar: null }); afficher();`);
  const trois = await js('(() => { const r = document.querySelector(".bloc-arretes").getBoundingClientRect(); const lignes = [...document.querySelectorAll("#arretes .arret")].map((el) => Math.round(el.getBoundingClientRect().bottom)); return { trains: lignes.length, bas_du_bloc: Math.round(r.bottom), bas_de_chaque_train: lignes, fenetre: innerHeight }; })()');
  verifier('trois trains arrêtés, tablette en paysage : le bloc tient dans le premier écran', trois.trains === 3 && trois.bas_du_bloc <= trois.fenetre, trois);
  await photo('essai-7-trois-trains-arretes-tablette-paysage');
  // Délai dépassé à 12 h 32, tablette en paysage, au doigt : la capture montrée à Alexis.
  await aller(url('12:32'));
  verifier('12 h 32 : « Délai dépassé depuis 12 min » sous le bouton', /Prévenir le client\s*Délai dépassé depuis 12 min/.test(await action('LO-40346')), await action('LO-40346'));
  await photo('refonte-1232-delai-depasse-tablette-11p-paysage-premier-ecran');
  await tactile(false);

  // Rapport 2 du Contrôleur, N2 : à l'écran 24 pouces, le pied touche le bas de la fenêtre.
  for (const h of ['11:48', '12:32']) {
    await aller(url(h), 1920, 1080);
    const pied = await js('({ bas_du_pied: Math.round(document.querySelector(".pied").getBoundingClientRect().bottom + scrollY), fenetre: innerHeight, page: document.documentElement.scrollHeight })');
    verifier(`écran 24 pouces à ${h.replace(':', ' h ')} : pas de bande blanche sous le pied`, pied.bas_du_pied >= pied.fenetre && pied.bas_du_pied === pied.page, pied);
  }
  // Tablette en portrait : l'étiquette « Arrêté depuis … » à droite, sur la rangée du train, le lieu dessous
  // (demande d'Alexis du 12/12). Le paysage et le 24 pouces ne changent pas.
  const arretPortrait = () => js(`(() => {
    const r = (el) => { const b = el.getBoundingClientRect(); return { g: Math.round(b.left), d: Math.round(b.right), h: Math.round(b.top), b: Math.round(b.bottom) }; };
    return [...document.querySelectorAll('#arretes .arret')].map((li) => ({
      train: r(li.querySelector('.arret-train')), lignes_du_train: li.querySelector('.arret-train').getClientRects().length, hauteur_train: Math.round(li.querySelector('.arret-train').getBoundingClientRect().height),
      etiquette: r(li.querySelector('.arret-etat .etiquette')), lieu: r(li.querySelector('.arret-etat > span:last-child')),
      client: r(li.querySelector('.arret-detail')), texte: r(li.querySelector('.arret-texte')), action: r(li.querySelector('.arret-action')),
      ordre: [...li.querySelector('.arret-texte').children].map((el) => el.className),
    }));
  })()`);
  const disposition = (a) => Math.abs(a.etiquette.h - a.train.h) <= 8 && a.etiquette.g >= a.train.d && a.etiquette.d === a.texte.d && a.lieu.h >= a.etiquette.b && a.lieu.d === a.texte.d && a.client.h >= a.train.b && a.client.g === a.train.g && a.action.h >= a.texte.b;
  await tactile(true);
  await aller(url('11:48'), 834, 1194);
  const portrait = await arretPortrait();
  verifier('tablette portrait : « Arrêté depuis … » à droite sur la rangée du train, le lieu dessous, l\'action dessous', portrait.length === 2 && portrait.every(disposition), portrait);
  verifier('tablette portrait : ordre du document inchangé (train, état, client, cause)', portrait.every((a) => a.ordre.join() === 'arret-train,arret-etat,arret-detail,arret-detail'), portrait[0]?.ordre);
  const unRang = portrait[0].hauteur_train;
  await js(`(() => { const t = trains.find((x) => x.id === 'LO-40346'); t.de = 'Saint-Nazaire'; t.vers = 'Le Mans'; afficher(); })()`);
  const long = (await arretPortrait()).find((a) => a.train.g >= 0);
  verifier('tablette portrait, parcours long « Saint-Nazaire → Le Mans » : le train et l\'étiquette tiennent sur une rangée', long.hauteur_train === unRang && disposition(long), long);
  await aller(url('11:48'), 390, 844);
  const telephone = await arretPortrait();
  verifier('téléphone 390 px : tout reste empilé', telephone.every((a) => a.etiquette.h >= a.train.b), telephone[0]);
  await aller(url('11:48'));
  const paysage = await arretPortrait();
  verifier('tablette paysage : disposition inchangée (étiquette sous le train)', paysage.every((a) => a.etiquette.h >= a.train.b && a.etiquette.g === a.train.g), paysage[0]);
  await tactile(false);

  // Mention « Client contacté à … » (retour d'Alexis du 12/12) : à côté de l'étiquette en 24 pouces, sous le texte
  // avec de l'air sur tablette ; l'étiquette, le chevron et le bouton ne bougent pas d'une ligne à l'autre.
  const mention = () => js(`(() => {
    const r = (el) => { const b = el.getBoundingClientRect(); return { g: Math.round(b.left), d: Math.round(b.right), h: Math.round(b.top), b: Math.round(b.bottom) }; };
    const lignes = [...document.querySelectorAll('#trains > .ligne')].map((li) => ({ statut_droite: r(li.querySelector('.ligne-statut')).d, chevron: r(li.querySelector('.ligne-bouton > .icone')).g, bouton: r(li.querySelector('.bouton-icone')).g }));
    const li = document.querySelector('#trains .ligne-contacte').closest('li');
    return { lignes, mention: r(li.querySelector('.ligne-contacte')), detail: r(li.querySelector('.ligne-detail')), etiquette: r(li.querySelector('.ligne-statut .etiquette')), texte: li.querySelector('.ligne-contacte').textContent.trim() };
  })()`);
  const alignees = (m) => ['statut_droite', 'chevron', 'bouton'].every((c) => new Set(m.lignes.map((l) => l[c])).size === 1);
  await aller(url('11:48'), 1920, 1080);
  await cliquer(cle('contacter-LO-40334'));
  await cliquer(cle('contactTelephone-LO-40334'));
  await pause(300);
  await cliquer(cle('contactConfirmer-LO-40334'));
  await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 });
  const m24 = await mention();
  verifier('24 pouces : « Client contacté à … » à côté de l\'étiquette, sur la même rangée', m24.mention.d <= m24.etiquette.g && m24.mention.h >= m24.etiquette.h - 4 && m24.mention.b <= m24.etiquette.b + 4 && m24.mention.g >= m24.detail.d, m24);
  verifier('24 pouces : étiquette, chevron et bouton au même endroit sur les lignes contactées ou non', m24.lignes.length === 5 && alignees(m24), m24.lignes);
  await photo('essai-11-ligne-contactee-ecran-24p');
  await tactile(true);
  await aller(url('11:48'));
  const mTab = await mention();
  verifier('tablette paysage : « Client contacté à … » sous le texte, à 8 px au moins', mTab.mention.h - mTab.detail.b >= 8 && mTab.mention.g === mTab.detail.g, mTab);
  verifier('tablette paysage : étiquette, chevron et bouton au même endroit sur les lignes contactées ou non', mTab.lignes.length === 5 && alignees(mTab), mTab.lignes);
  await js(`document.querySelector('#titre-trains').scrollIntoView({ block: 'start' })`);
  await photo('essai-12-ligne-contactee-tablette-paysage');
  await tactile(false);
  await js('localStorage.clear()');
  await aller(url('11:48'));

  // Liens de l'exercice dans le pied (demande d'Alexis du 12/12).
  const liensPied = () => js(`(() => { const c = [...document.querySelectorAll('.pied a[href], .pied button')].map((el) => ({ texte: el.textContent.trim(), href: el.getAttribute('href'), cible: el.getAttribute('target'), r: el.getBoundingClientRect() })); const ecarts = c.slice(1).map((x, i) => Math.round(Math.max(x.r.left - c[i].r.right, x.r.top - c[i].r.bottom))); return { liens: c.map((x) => ({ texte: x.texte, href: x.href, cible: x.cible, l: Math.round(x.r.width), h: Math.round(x.r.height) })), ecarts }; })()`);
  const pied24 = await liensPied();
  verifier('pied : liens « Audit » et « Process » vers les rendus, dans le même onglet', pied24.liens[0]?.href === '../rendus/audit.html' && pied24.liens[1]?.href === '../rendus/process.html' && pied24.liens.every((l) => !l.cible), pied24.liens);
  await tactile(true);
  for (const [l, h, nom] of [[1194, 834, 'paysage'], [834, 1194, 'portrait']]) {
    await aller(url('11:48'), l, h);
    const p = await liensPied();
    verifier(`pied, tablette ${nom} au doigt : cibles de 56 px au moins, 16 px entre deux liens`, p.liens.length === 3 && p.liens.every((x) => x.l >= 56 && x.h >= 56) && p.ecarts.every((e) => e >= 16), p);
  }
  await tactile(false);
  await aller(url('11:48'));

  // Sept entrées de menu : elles tiennent sans débordement ni retour à la ligne, à la souris et au doigt.
  const menu = () => js(`(() => { const c = [...document.querySelectorAll('.menu a, .menu button')].map((el) => { const r = el.getBoundingClientRect(); const lh = parseFloat(getComputedStyle(el).lineHeight) || parseFloat(getComputedStyle(el).fontSize) * 1.4; const s = document.createRange(); s.selectNodeContents(el); return { texte: el.textContent.trim(), h: Math.round(r.height), l: Math.round(r.width), haut: Math.round(r.top), lignes_de_texte: new Set([...s.getClientRects()].map((x) => Math.round(x.top))).size, deborde: el.scrollWidth > el.clientWidth + 1 }; }); return { entrees: c, rangs: new Set(c.map((x) => x.haut)).size, page_deborde: document.documentElement.scrollWidth > innerWidth, bandeau: Math.round(document.querySelector('.bandeau').getBoundingClientRect().height) }; })()`);
  for (const [l, h, doigt, nom, rangs] of [[1920, 1080, false, 'écran 24 pouces', 1], [1194, 834, true, 'tablette paysage au doigt', 1], [834, 1194, true, 'tablette portrait au doigt', 1], [390, 844, true, 'téléphone 390 px au doigt', 3]]) {
    await tactile(doigt);
    await aller(url('11:48'), l, h);
    const m = await menu();
    const cible = doigt ? 56 : 48;
    verifier(`menu, ${nom} : sept entrées sur ${rangs} rang${rangs > 1 ? 's' : ''}, sans débordement ni retour à la ligne, cibles de ${cible} px au moins`, m.entrees.length === 7 && m.rangs === rangs && !m.page_deborde && m.entrees.every((x) => x.lignes_de_texte === 1 && !x.deborde && x.h >= cible && x.l >= cible), m);
  }
  await tactile(false);
  await aller(url('11:48'));

  verifier('logo : texte de remplacement « SNCF Groupe »', (await js('document.querySelector(".bandeau-logo").alt')) === 'SNCF Groupe', null);

  verifier('aucune erreur dans la console pendant les essais', erreursDePage.length === 0, erreursDePage);
  writeFileSync(join(sortie, 'essais-parcours.json'), JSON.stringify({ date: new Date().toLocaleString('fr-FR'), essais, etats: releve, ciblesSouris, ciblesDoigt, troisTrainsArretes: trois }, null, 2));
} finally {
  ws.close();
  navigateur.kill();
}
const rates = essais.filter((e) => e.resultat !== 'réussi').length;
console.log(`\n${essais.length - rates} essais réussis sur ${essais.length}.`);
process.exit(rates ? 1 : 0);
