// Fait passer les liens vers des fichiers .md par la page de lecture (D-054) : href="../memoire/x.md" → href="lire.html?f=memoire/x.md".
// Agent 6, 12/12/2026. Usage : node rendus/outils/liens-lecture.mjs rendus/process.html rendus/audit.html …
// Le chemin passé à lire.html est relatif à la racine du site (dossier parent de rendus/).
import { readFileSync, writeFileSync } from 'node:fs';
import { posix } from 'node:path';

for (const page of process.argv.slice(2)) {
  let n = 0;
  const html = readFileSync(page, 'utf8').replace(/ href="([^":#?]+\.md)(#[^"]*)?"/g, (m, chemin, ancre = '') => {
    const depuisRacine = posix.normalize(posix.join('rendus', chemin));
    if (depuisRacine.startsWith('..')) return m;
    n++;
    return ` href="lire.html?f=${encodeURI(depuisRacine)}${ancre}"`;
  });
  writeFileSync(page, html);
  console.log(`${page} : ${n} lien(s) vers la page de lecture`);
}
