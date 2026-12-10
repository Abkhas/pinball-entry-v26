// WALK-OFF — Night Ballpark Pinball (round 44, new family).
// A pinball table set on a night ballpark: the table IS the diamond — home
// plate at the flippers, 1B/2B/3B as lit base lanes, the pitcher's mound as
// a pop-bumper cluster at center field, the outfield wall arcing across the
// full-width dome with a glowing SCOREBOARD. The game code is split so each
// file does one job only: a thin conductor ticks the loop and delegates,
// while collisions, rails, innings, the count, the bank choice, multiball,
// the wizard, bonus and the proof document each live in their own module.
// The player climbs a nine-inning ladder — every inning changes a rule
// mid-ball — with a fairness rule that survives a drain (runs stay on the
// board), a whiff-stepping multiplier that steps down only on a whiff,
// two multiballs and a WALK-OFF wizard above them, three rail-riding
// captures, a three-tier skill shot, and a bank-vs-risk choice printed on
// the table: TAKE THE RUN at the dugout, or SWING FOR THE FENCES on the
// home-run ramp for a 500,000 jackpot that a drain forfeits.
//
// This program hands the game in. It copies game/ and screenshots/ from
// beside this file to /output and writes /output/dossier.json with the
// vendored make.fun library, exactly as the kit's starter does. Outside
// the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// With --verify it also prints the output tree, the dossier size and its
// sha256, and the screenshot list, so a local run can be checked at a
// glance before any bundle or submit.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const verify = process.argv.includes('--verify');

function sha256File(path: string): string {
  const h = createHash('sha256');
  h.update(readFileSync(path));
  return h.digest('hex');
}
function treeSize(dir: string): { files: number; bytes: number } {
  let files = 0, bytes = 0;
  const walk = (d: string) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else { files++; bytes += statSync(p).size; }
    }
  };
  walk(dir);
  return { files, bytes };
}

// ---- copy the entry into /output ----
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files in game/ or 48 MiB
// of game files, in all, or a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(refusalReport(out, 'game', caps, err));
  process.exitCode = 1;
}

if (verify && process.exitCode !== 1) {
  const dossier = join(out, 'dossier.json');
  const g = treeSize(join(out, 'game'));
  const shots = existsSync(join(out, 'screenshots'))
    ? readdirSync(join(out, 'screenshots')).filter((f) => !f.startsWith('.')).sort()
    : [];
  console.log(`WALK-OFF verify: game ${g.files} files ${g.bytes.toLocaleString('en-US')} B`);
  console.log(`screenshots: ${shots.join(', ')}`);
  console.log(`dossier.json ${statSync(dossier).size.toLocaleString('en-US')} B sha256 ${sha256File(dossier).slice(0, 16)}…`);
  console.log('dossier ok');
}

// ---- dossier refusals: every refusal buildDossier would make, one line each ----
function dossierRefusals(dir: string, root: 'game' | 'app', caps: DossierCaps): string[] {
  const found: string[] = [];
  const n = (v: number): string => v.toLocaleString('en-US');
  const cap = (k: 'max_files' | 'max_bytes' | 'path_max_bytes'): number | undefined =>
    (caps as unknown as Record<string, number | undefined>)[`${root}_${k}`];
  const listing = (path: string, shown: string) => {
    try { return readdirSync(path, { withFileTypes: true }); }
    catch { found.push(`dossier: ${shown} cannot be read`); return []; }
  };
  const walk = (path: string, shown: string, depth: number) => {
    let files = 0, bytes = 0;
    for (const e of listing(path, shown)) {
      const p = join(path, e.name), s = `${shown}/${e.name}`;
      if (e.isDirectory()) {
        const sub = walk(p, s, depth + 1);
        files += sub.files; bytes += sub.bytes;
      } else {
        files++;
        const size = statSync(p).size;
        bytes += size;
        if (Buffer.byteLength(s, 'utf8') > (cap('path_max_bytes') ?? GAME_PATH_MAX_BYTES)) {
          found.push(`dossier cap: ${s} path over ${n(cap('path_max_bytes') ?? GAME_PATH_MAX_BYTES)} bytes`);
        }
      }
    }
    if (depth === 0) {
      if (files > (cap('max_files') ?? 993)) found.push(`dossier cap: ${shown} has ${n(files)} files over ${n(cap('max_files') ?? 993)}`);
      if (bytes > (cap('max_bytes') ?? 50331648)) found.push(`dossier cap: ${shown} is ${n(bytes)} B over ${n(cap('max_bytes') ?? 50331648)}`);
    }
    return { files, bytes };
  };
  walk(join(dir, root), root, 0);
  const shots = listing(join(dir, 'screenshots'), 'screenshots')
    .filter((e) => e.isFile() && !e.name.startsWith('.'));
  if (shots.length > (caps.screenshots?.max ?? DOSSIER_MAX_IMAGES)) {
    found.push(`dossier cap: screenshots has ${shots.length} images over ${caps.screenshots?.max ?? DOSSIER_MAX_IMAGES}`);
  }
  for (const e of shots) {
    const size = statSync(join(dir, 'screenshots', e.name)).size;
    if (size > (caps.screenshots?.max_bytes ?? 262144)) {
      found.push(`dossier cap: screenshots/${e.name} is ${n(size)} B over ${n(caps.screenshots?.max_bytes ?? 262144)}`);
    }
  }
  return found;
}
function refusalReport(dir: string, root: 'game' | 'app', caps: DossierCaps, first: DossierError): string {
  const all = dossierRefusals(dir, root, caps);
  const lines = [`dossier: ${first.message}`];
  for (const r of all) if (r !== `dossier: ${first.message}`) lines.push(r);
  return lines.join('\n');
}
