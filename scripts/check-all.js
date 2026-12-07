#!/usr/bin/env node
/* check-all.js — run the two content checkers over every content file.
 *
 * `scripts/check-part.js` checks one JSON part file and `scripts/
 * check-interactive.js` checks one calculator or simulation file.  Both
 * are meant to be run by the agent that wrote the file, but they are
 * just as useful as a gate over the whole project: a part file that does
 * not parse, a formula card with a missing field, a calculator whose
 * examples do not solve, a simulation with a slider that moves nothing.
 *
 * Usage: node scripts/check-all.js [--module=bio1]
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const PART = path.join(__dirname, 'check-part.js');
const INTER = path.join(__dirname, 'check-interactive.js');

const only = (process.argv.find((a) => a.startsWith('--module=')) || '').split('=')[1] || null;

const MODULES = only
  ? [only]
  : fs.readdirSync(path.join(ROOT, 'src')).filter((d) => /^bio\d$/.test(d));

let failures = 0;
let checked = 0;
const failedFiles = [];

function run(script, file) {
  try {
    const out = execFileSync(process.execPath, [script, file], { encoding: 'utf8' });
    return { ok: true, out };
  } catch (e) {
    return { ok: false, out: (e.stdout || '') + (e.stderr || '') };
  }
}

for (const m of MODULES) {
  const src = path.join(ROOT, 'src', m);

  /* The JSON part files. */
  const partsDir = path.join(src, 'parts');
  let parts = [];
  if (fs.existsSync(partsDir)) {
    parts = fs.readdirSync(partsDir)
      .filter((f) => f.endsWith('.json'))
      .sort()
      .map((f) => path.join(partsDir, f));
  }
  for (const file of parts) {
    checked++;
    const res = run(PART, file);
    if (!res.ok) {
      failures++;
      failedFiles.push(path.relative(ROOT, file));
      console.log(`FAIL ${path.relative(ROOT, file)}`);
      console.log(res.out.trimEnd().split('\n').map((l) => '    ' + l).join('\n'));
    }
  }

  /* The calculators and the simulations — a single file or a directory. */
  const inter = [];
  for (const name of ['calculators', 'sims']) {
    const asFile = path.join(src, name + '.js');
    if (fs.existsSync(asFile)) inter.push(asFile);
    const asDir = path.join(src, name);
    if (fs.existsSync(asDir) && fs.statSync(asDir).isDirectory()) {
      for (const f of fs.readdirSync(asDir).sort()) {
        if (f.endsWith('.js')) inter.push(path.join(asDir, f));
      }
    }
  }
  for (const file of inter) {
    checked++;
    const res = run(INTER, file);
    if (!res.ok) {
      failures++;
      failedFiles.push(path.relative(ROOT, file));
      console.log(`FAIL ${path.relative(ROOT, file)}`);
      console.log(res.out.trimEnd().split('\n').map((l) => '    ' + l).join('\n'));
    }
  }
}

if (failures) {
  console.log(`\nRESULT: ${failures} of ${checked} files have problems:`);
  failedFiles.forEach((f) => console.log(`  - ${f}`));
  process.exit(1);
}
console.log(`RESULT: OK — ${checked} files checked across ${MODULES.length} module${MODULES.length === 1 ? '' : 's'}.`);
