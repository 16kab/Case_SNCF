// Recopie le tracé exact de brand/artefact3000/logo.svg dans le <svg class="logo"> des pages du site de rendus.
// Agent 6, 12/12/2026. Évite toute transcription à la main. Usage : node rendus/outils/inserer-logo.mjs rendus/audit.html [autres pages…]
import { readFileSync, writeFileSync } from 'node:fs';

const d = readFileSync('brand/artefact3000/logo.svg', 'utf8').match(/ d="([^"]+)"/)[1];
for (const page of process.argv.slice(2)) {
  const html = readFileSync(page, 'utf8');
  const motif = /(<svg class="logo"[^>]*><path fill="currentColor" d=")([^"]*)(")/;
  const trouve = html.match(motif);
  if (!trouve) { console.log(`${page} : pas de logo à remplir`); continue; }
  writeFileSync(page, html.replace(motif, `$1${d}$3`));
  console.log(`${page} : tracé recopié (${trouve[2] === d ? 'déjà identique' : 'corrigé'})`);
}
