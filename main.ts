// Glassreef Descent — hand-in program (Node 22, standard library only).
// Copies this entry's game/ and screenshots/ beside this file into the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere), clearing
// whatever the output already holds without removing the directory itself,
// then writes dossier.json with the vendored make.fun library so the judge
// can read the entry's summary, screenshots and source outline.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
for (const name of readdirSync(out)) {
  rmSync(join(out, name), { recursive: true, force: true });
}

cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The competition's dossier caps: at most 4 screenshots of 256 KiB each, a
// bounded game tree, and a text budget for the source outline.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  const shots = readdirSync(join(out, 'screenshots')).length;
  console.log('Glassreef Descent: game, ' + shots + ' screenshots and dossier.json written to ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('Glassreef Descent: dossier refused — ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
