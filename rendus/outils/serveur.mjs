// Serveur local minimal, racine du projet, pour vérifier le site de rendus comme il sera servi en ligne (même origine).
// Agent 6, 12/12/2026. Usage : node rendus/outils/serveur.mjs [port=8086]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';

const racine = resolve('.');
const port = Number(process.argv[2] || 8086);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.otf': 'font/otf', '.ttf': 'font/ttf', '.md': 'text/plain; charset=utf-8', '.png': 'image/png' };
createServer(async (req, res) => {
  try {
    let chemin = join(racine, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!chemin.startsWith(racine)) { res.writeHead(403); return res.end(); }
    if (chemin.endsWith('\\') || chemin.endsWith('/')) chemin = join(chemin, 'index.html');
    const corps = await readFile(chemin);
    res.writeHead(200, { 'content-type': types[extname(chemin)] || 'application/octet-stream' });
    res.end(corps);
  } catch { res.writeHead(404); res.end(); }
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/`));
