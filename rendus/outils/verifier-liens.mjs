// Vérifie que chaque lien relatif d'une page du site de rendus mène à un fichier qui existe (ancres internes comprises).
// Agent 6, 12/12/2026. Usage : node rendus/outils/verifier-liens.mjs rendus/audit.html rendus/process.html …
import { readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';

let manquants = 0;
for (const page of process.argv.slice(2)) {
  const html = readFileSync(page, 'utf8');
  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
  for (const [, href] of html.matchAll(/ href="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    if (href.startsWith('#')) {
      if (!ids.has(href.slice(1))) { console.log(`${page} : ancre absente ${href}`); manquants++; }
      continue;
    }
    const lecture = href.match(/^lire\.html\?f=([^#]+)/);
    let cible = lecture ? decodeURI(lecture[1]) : join(dirname(page), href.split('#')[0]); // page de lecture : chemin depuis la racine
    if (existsSync(cible) && statSync(cible).isDirectory()) cible = join(cible, 'index.html');
    if (!existsSync(cible)) { console.log(`${page} : introuvable ${href}`); manquants++; }
  }
}
console.log(manquants ? `${manquants} lien(s) cassé(s)` : 'Tous les liens mènent à un fichier existant');
