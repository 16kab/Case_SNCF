// Vérification du site de rendus : export PDF A4 et captures d'écran, par le Chromium du poste.
// Agent 6, 12/12/2026. Sans dépendance : serveur HTTP minimal (le masque du logo exige une même origine) + Chromium sans interface.
// Usage : node rendus/outils/verifier.mjs <chrome.exe> <page, ex. rendus/audit.html> <dossier de sortie>
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, extname, resolve } from 'node:path';

const [chrome, page, sortie] = process.argv.slice(2);
if (!chrome || !page || !sortie) {
  console.error('Usage : node rendus/outils/verifier.mjs <chrome.exe> <page> <dossier de sortie>');
  process.exit(1);
}
const racine = resolve('.');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.otf': 'font/otf', '.ttf': 'font/ttf', '.md': 'text/plain; charset=utf-8' };

const serveur = createServer(async (req, res) => {
  try {
    const chemin = join(racine, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!chemin.startsWith(racine)) { res.writeHead(403); return res.end(); }
    const corps = await readFile(chemin);
    res.writeHead(200, { 'content-type': types[extname(chemin)] || 'application/octet-stream' });
    res.end(corps);
  } catch { res.writeHead(404); res.end(); }
});

await new Promise(r => serveur.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${serveur.address().port}/${page}`;
await mkdir(sortie, { recursive: true });
const nom = page.replace(/[\/\\]/g, '-').replace(/\.html$/, '');

function lancer(args) {
  return new Promise((ok) => {
    import('node:child_process').then(({ spawn }) => {
      const p = spawn(chrome, ['--headless', '--disable-gpu', '--no-first-run', '--hide-scrollbars', '--virtual-time-budget=3000', ...args, url]);
      p.on('exit', ok);
    });
  });
}

const pdf = join(sortie, `${nom}.pdf`);
await lancer([`--print-to-pdf=${resolve(pdf)}`, '--no-pdf-header-footer']);
// Téléphone : voir capture-mobile.mjs (--window-size ne descend pas sous ~500 px en mode sans interface).
const formats = [['ordinateur', '1440,2400']];
for (const [f, taille] of formats) {
  await lancer([`--screenshot=${resolve(join(sortie, `${nom}-${f}.png`))}`, `--window-size=${taille}`]);
}
serveur.close();

const octets = readFileSync(pdf).toString('latin1');
const pages = (octets.match(/\/Type\s*\/Page(?!s)/g) || []).length;
console.log(`PDF : ${pdf} — ${pages} page(s)`);
