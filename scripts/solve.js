#!/usr/bin/env node
/* solve.js — run a module calculator from the command line.
 *
 * The fastest way to check that a calculator actually produces the number the
 * exercise sheet expects, without starting a browser.
 *
 *   node scripts/solve.js <module> <calculator-id> [target] [inputs-json]
 *
 * Examples:
 *   node scripts/solve.js bio3 bio3-antivenom vials '{"mvenom":0.145}'
 *   node scripts/solve.js bio3 bio3-antivenom            # list the calculator
 *
 * Inputs are in the variable's CANONICAL unit — the unit the equations are
 * written in.  Use `--list <module>` to print every calculator with its
 * variables, canonical units and default target.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');

const ALG = require('../src/_shared/js/algebra.js');
const UNITS = require('../src/_shared/js/units.js');
const CALC = require('../src/_shared/js/calculator.js');
const SIMS = require('../src/_shared/js/sims.js');

function loadModules(ids) {
  for (const id of ids) {
    const dir = path.join(SRC, id);
    if (!fs.existsSync(dir)) continue;
    const sandbox = { console };
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    sandbox.BIO = { Algebra: ALG, Units: UNITS, calculators: CALC, sims: SIMS };
    for (const file of require('./lib/modules.js').moduleScriptFiles(dir)) {
      vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
    }
  }
}

function describe(calc) {
  console.log(`\n${calc.id} — ${calc.name}`);
  if (calc.description) console.log(`  ${calc.description}`);
  const vars = calc._compiled.vars;
  for (const v of vars) {
    const meta = calc.variables[v] || {};
    const isConst = calc.constants[v] != null;
    console.log(
      `    ${v.padEnd(10)} ${String(meta.label || '').padEnd(32)} ` +
      `unit=${meta.unit || '—'}  display=${meta.display || meta.unit || '—'}` +
      (isConst ? `  (constant ${calc.constants[v]})` : '')
    );
  }
  console.log(`    equations:`);
  for (const eq of calc._compiled.equations) console.log(`      ${eq.src}`);
  if (calc.examples && calc.examples.length) {
    console.log(`    examples:`);
    for (const ex of calc.examples) {
      console.log(`      · ${ex.title}  →  ${ex.target || calc.defaultTarget}`);
      console.log(`        inputs ${JSON.stringify(ex.inputs)}`);
    }
  }
  console.log('');
}

function main() {
  const argv = process.argv.slice(2);
  if (!argv.length) {
    console.error('usage: node scripts/solve.js <module> <calculator-id> [target] [inputs-json]');
    console.error('       node scripts/solve.js --list <module>');
    process.exit(2);
  }

  if (argv[0] === '--list') {
    const ids = argv.slice(1);
    loadModules(ids);
    const calcs = CALC.all().filter((c) => ids.some((id) => c.id.indexOf(id) === 0));
    if (!calcs.length) {
      console.log('No calculators found for ' + ids.join(', ') + '.');
      process.exit(1);
    }
    calcs.forEach(describe);
    return;
  }

  const [moduleId, calcId, target, inputsJson] = argv;
  if (!moduleId || !calcId) {
    console.error('usage: node scripts/solve.js <module> <calculator-id> [target] [inputs-json]');
    process.exit(2);
  }

  loadModules([moduleId]);
  const calc = CALC.byId(calcId);
  if (!calc) {
    console.error(`No calculator "${calcId}" in module "${moduleId}".`);
    console.error('Known calculators: ' + CALC.all().map((c) => c.id).join(', '));
    process.exit(1);
  }

  if (!target) { describe(calc); return; }

  let inputs = {};
  if (inputsJson) {
    try {
      inputs = JSON.parse(inputsJson);
    } catch (e) {
      console.error('Could not parse the inputs JSON: ' + e.message);
      process.exit(2);
    }
  }

  const res = CALC.solve(calc, inputs, target);
  if (!res.ok) {
    console.error('Not solved: ' + res.error);
    if (res.missing && res.missing.length) {
      console.error('Missing inputs: ' + res.missing.map((m) => {
        const meta = calc.variables[m] || {};
        return `${m} (${meta.label || m}${meta.unit ? ', ' + meta.unit : ''})`;
      }).join('; '));
    }
    process.exit(1);
  }

  const meta = calc.variables[target] || {};
  console.log(`\n${target} = ${UNITS.formatIn(res.value, meta.unit || '', meta.display || meta.unit || '')}`);
  console.log(`  (canonical: ${UNITS.formatIn(res.value, meta.unit || '', meta.unit || '')})\n`);
  console.log('  derivation:');
  for (const s of res.steps) {
    console.log(`    ${s.equation}${s.equationLabel ? '   [' + s.equationLabel + ']' : ''}`);
    if (s.rearranged) console.log(`      → ${s.rearranged}`);
    if (s.substituted) console.log(`      → ${s.substituted} = ${ALG.formatNumber(s.value)}`);
  }
  console.log('');
}

main();
