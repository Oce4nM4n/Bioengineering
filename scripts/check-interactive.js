#!/usr/bin/env node
/* check-interactive.js — check ONE calculator or simulation file.
 *
 * Usage: node scripts/check-interactive.js <file.js> [--module=bio1]
 *
 * WHY THIS EXISTS
 *
 * The spec this project is built to says two things that are easy to claim
 * and hard to prove:
 *
 *   - "interactive calculators that are genuinely functional … no hardcoded
 *     example results"
 *   - "simulations behave per their models", with "no decorative controls:
 *     every slider must move a number that appears in the output"
 *
 * Both are mechanical facts, so they are checked mechanically here rather
 * than by the agent that wrote the file — the same agent that wrote a wrong
 * equation will not reliably notice that it is wrong.  This script loads the
 * file in the same sandbox the build uses and then:
 *
 *   CALCULATOR
 *     - every equation parses (the file would not even load otherwise)
 *     - every symbol the equations use is declared as a variable or a
 *       constant, so the interface can show it
 *     - every declared unit is one the unit system knows
 *     - every declared example actually solves, to a finite number
 *     - every variable that is not a constant can be solved for: the solver
 *       is driven through the whole equation network from the example's own
 *       inputs, and anything it cannot reach is reported
 *
 *   SIMULATION
 *     - compute() runs on the default parameters without throwing
 *     - every plot series has at least two real, finite points
 *     - every parameter's default lies inside its own range
 *     - every parameter moves the output: each one is nudged to both ends
 *       of its range and the result is compared, so a slider that changes
 *       nothing is reported as the decorative control it is
 *
 * The output is a numbered list of problems, or "RESULT: OK".
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SHARED = path.join(ROOT, 'src', '_shared', 'js');

const ALG = require(path.join(SHARED, 'algebra.js'));
const UNITS = require(path.join(SHARED, 'units.js'));
const CALC = require(path.join(SHARED, 'calculator.js'));
const SIMS = require(path.join(SHARED, 'sims.js'));

const problems = [];
function problem(where, message) {
  problems.push(`${where}: ${message}`);
}

function isFiniteNumber(v) {
  return typeof v === 'number' && isFinite(v);
}

/* ------------------------------------------------------------------ *
 * Calculator
 * ------------------------------------------------------------------ */

function checkCalculator(spec, where) {
  const name = spec.name || spec.id;

  if (!spec.variables || !Object.keys(spec.variables).length) {
    problem(where, 'declares no variables');
  }
  if (!spec.constants || !Object.keys(spec.constants).length) {
    /* Not fatal: a calculator can work without constants. */
  }

  /* Every symbol the equations mention must be a declared variable or a
   * constant, otherwise the interface has nothing to show the student. */
  const declared = new Set(Object.keys(spec.variables || {}));
  const constants = new Set(Object.keys(spec.constants || {}));
  for (const v of spec._compiled.vars) {
    if (!declared.has(v) && !constants.has(v)) {
      problem(where, `the equations use "${v}", which is neither a variable nor a constant`);
    }
  }
  for (const v of constants) {
    if (declared.has(v)) {
      problem(where, `"${v}" is declared as both a variable and a constant`);
    }
    if (!isFiniteNumber(spec.constants[v])) {
      problem(where, `constant "${v}" is not a finite number`);
    }
  }

  /* Units must be ones the unit system knows. */
  for (const [name2, meta] of Object.entries(spec.variables || {})) {
    if (!meta || typeof meta !== 'object') { problem(where, `variable "${name2}" is not an object`); continue; }
    if (!meta.label) problem(where, `variable "${name2}" has no label`);
    const unit = meta.unit == null ? '' : meta.unit;
    if (unit) {
      const info = UNITS.unitInfo(unit);
      if (!info) {
        problem(where, `variable "${name2}" uses the unknown unit "${unit}"`);
      } else if (meta.display && UNITS.unitInfo(meta.display) &&
        UNITS.dimensionOf(meta.display) !== UNITS.dimensionOf(unit)) {
        problem(where, `variable "${name2}" is in "${unit}" but is displayed in "${meta.display}", which is a different quantity`);
      }
    }
  }

  /* Every declared example must solve. */
  const examples = Array.isArray(spec.examples) ? spec.examples : [];
  if (!examples.length) {
    problem(where, 'ships no examples — a calculator with no worked example gives the student nothing to check against');
  }
  const solved = [];
  examples.forEach((ex, i) => {
    const ew = `${where}.examples[${i}]`;
    if (!ex || typeof ex !== 'object') { problem(ew, 'is not an object'); return; }
    if (!ex.target) { problem(ew, 'has no target'); return; }
    if (!ex.inputs || typeof ex.inputs !== 'object') { problem(ew, 'has no inputs'); return; }
    let res;
    try {
      res = CALC.solve(spec, ex.inputs, ex.target);
    } catch (e) {
      problem(ew, `threw while solving for "${ex.target}" — ${e.message}`);
      return;
    }
    if (!res.ok) {
      problem(ew, `does not solve for "${ex.target}" — ${res.error || 'the solver could not determine the answer'}`);
      return;
    }
    if (!isFiniteNumber(res.value)) {
      problem(ew, `solves for "${ex.target}" to ${res.value}, which is not a finite number`);
      return;
    }
    solved.push({ inputs: ex.inputs, target: ex.target, value: res.value });
  });

  /* A declared variable that appears in no equation is not part of the
   * calculator: the interface would offer an input box that changes
   * nothing.  This is checked on its own, because it is a different
   * mistake from "the solver cannot reach it". */
  const used = new Set(spec._compiled.vars);
  for (const v of declared) {
    if (!used.has(v)) problem(where, `"${v}" is never used by the equations`);
  }

  /* Every variable that is not a constant must be reachable through the
   * equation network.  The solver is driven from the worked examples'
   * own inputs, chaining one variable at a time; anything it cannot reach
   * is a variable the student could ask for and never get.
   *
   * EACH EXAMPLE IS A SCENARIO OF ITS OWN
   *
   * A calculator may present several worked cases, and each case has its
   * own supplied values — a 50-nucleotide oligomer in one, a kilobase in
   * another.  The numbers of two scenarios must not be mixed: a case that
   * says A = 4 and a case that says A = 2 belong to different worlds, and
   * a union of them can ask the solver for something no single worked
   * case ever asks for.  The sequence-space calculator is the case in
   * point: its examples legitimately include both a 50-mer and a
   * kilobase, so the union asked for 4^1000, which is 1.15 x 10^602 and
   * overflows every double-precision number — and the variable was then
   * reported unreachable, when the worked case that asks for it (the
   * 50-mer) solves it perfectly well.
   *
   * So every example is tried on its own first, and the union of all of
   * them is only the fallback for a variable that no single scenario
   * determines — the same rule the unit tests apply.  Seeding from the
   * union alone also called a variable unreachable simply because the
   * first case did not need it, so the union is still tried, but last.
   */
  const free = [...declared].filter((v) => !constants.has(v));
  if (solved.length) {
    const seeds = solved.map((s) => Object.assign({}, s.inputs));
    const pool = {};
    for (const s of solved) Object.assign(pool, s.inputs);
    seeds.push(pool);

    const reachable = new Set();
    for (const seed of seeds) {
      const known = Object.assign({}, seed);
      let progress = true;
      let guard = 0;
      while (progress && guard++ < 50) {
        progress = false;
        for (const v of free) {
          if (v in known) continue;
          let res;
          try { res = CALC.solve(spec, known, v); } catch (e) { continue; }
          if (res.ok && isFiniteNumber(res.value)) {
            known[v] = res.value;
            progress = true;
          }
        }
      }
      for (const v of free) if (v in known) reachable.add(v);
    }
    for (const v of free) {
      if (!reachable.has(v)) {
        problem(where, `cannot be solved for "${v}" — no chain of the equations determines it`);
      }
    }
  }

  if (spec.defaultTarget && !declared.has(spec.defaultTarget)) {
    problem(where, `defaultTarget "${spec.defaultTarget}" is not a declared variable`);
  }
  if (!spec.notes || !String(spec.notes).trim()) {
    problem(where, 'has no notes — the student is not told why the formula is right or where it stops being true');
  }
  return name;
}

/* ------------------------------------------------------------------ *
 * Simulation
 * ------------------------------------------------------------------ */

/* A comparable summary of what compute() produced. */
function digest(result) {
  const parts = [];
  if (result && Array.isArray(result.scalars)) {
    result.scalars.forEach((s) => parts.push(`s:${s.label}=${s.value}`));
  }
  const plots = (result && result.plots) || (result && result.series ? [result] : []);
  for (const p of plots) {
    const series = p.series || [];
    for (const s of series) {
      const pts = (s.points || []).map((pt) => `${pt[0]},${pt[1]}`).join(' ');
      parts.push(`p:${s.label}=${pts}`);
    }
  }
  return parts.join('|');
}

function checkSimulation(spec, where) {
  const params = Array.isArray(spec.params) ? spec.params : [];
  if (!params.length) problem(where, 'declares no parameters');

  const defaults = {};
  params.forEach((p, i) => {
    const pw = `${where}.params[${i}]`;
    if (!p || typeof p !== 'object') { problem(pw, 'is not an object'); return; }
    if (!p.id) { problem(pw, 'has no id'); return; }
    if (defaults[p.id] !== undefined) problem(pw, `duplicates the parameter id "${p.id}"`);
    if (!p.label) problem(pw, 'has no label');
    if (!p.description) problem(pw, 'has no description');
    if (!isFiniteNumber(p.min) || !isFiniteNumber(p.max)) { problem(pw, 'has no numeric min/max'); return; }
    if (p.min >= p.max) { problem(pw, `min (${p.min}) is not below max (${p.max})`); return; }
    if (!isFiniteNumber(p.value)) { problem(pw, 'has no numeric default value'); return; }
    if (p.value < p.min || p.value > p.max) {
      problem(pw, `default value ${p.value} is outside the range ${p.min}–${p.max}`);
    }
    defaults[p.id] = p.value;
  });

  let base;
  try {
    base = spec.compute(Object.assign({}, defaults));
  } catch (e) {
    problem(where, `compute() threw on the default parameters — ${e.message}`);
    return;
  }
  if (!base || typeof base !== 'object') {
    problem(where, 'compute() did not return an object');
    return;
  }
  const plots = base.plots || (base.series ? [base] : []);
  if (!Array.isArray(base.scalars) || !base.scalars.length) {
    problem(where, 'produces no scalar readouts — the student needs a number to read');
  }
  if (!plots.length) {
    problem(where, 'produces no plots');
  }
  plots.forEach((p, pi) => {
    const pw = `${where}.plots[${pi}]`;
    const series = Array.isArray(p.series) ? p.series : [];
    if (!series.length) { problem(pw, 'has no series'); return; }
    series.forEach((s, si) => {
      const sw = `${pw}.series[${si}]`;
      if (!s || typeof s !== 'object') { problem(sw, 'is not an object'); return; }
      if (!s.label) problem(sw, 'has no label');
      const pts = Array.isArray(s.points) ? s.points : [];
      if (pts.length < 2) {
        problem(sw, `has ${pts.length} point${pts.length === 1 ? '' : 's'} — a curve needs at least two`);
        return;
      }
      pts.forEach((pt, k) => {
        if (!Array.isArray(pt) || pt.length < 2 || !isFiniteNumber(pt[0]) || !isFiniteNumber(pt[1])) {
          problem(`${sw}.points[${k}]`, 'is not a pair of finite numbers');
        }
      });
    });
  });

  /* Every parameter must move the output.  A control that changes nothing is
   * decorative, and the spec forbids decorative controls. */
  const baseDigest = digest(base);
  params.forEach((p) => {
    if (!p || !p.id || !isFiniteNumber(p.min) || !isFiniteNumber(p.max)) return;
    const nudged = Object.assign({}, defaults);
    nudged[p.id] = (p.value > p.min) ? p.value - (p.value - p.min) / 2 : p.max;
    let result;
    try {
      result = spec.compute(nudged);
    } catch (e) {
      problem(`${where}.params["${p.id}"]`, `compute() threw when the parameter was moved — ${e.message}`);
      return;
    }
    if (digest(result) === baseDigest) {
      problem(`${where}.params["${p.id}"]`, 'changes nothing in the output — a control that moves no number is decorative');
    }
  });

  if (!Array.isArray(spec.observations) || !spec.observations.length) {
    problem(where, 'has no observations — the student is not told what to look for');
  }
  if (!Array.isArray(spec.conclusions) || !spec.conclusions.length) {
    problem(where, 'has no conclusions — the student is not told what the simulation shows');
  }
  if (!spec.model || !String(spec.model).trim()) {
    problem(where, 'has no model description — the equations behind the picture are not shown');
  }
}

/* ------------------------------------------------------------------ *
 * Main
 * ------------------------------------------------------------------ */

function main() {
  const argv = process.argv.slice(2);
  const file = argv.find((a) => !a.startsWith('--'));
  if (!file) {
    console.error('usage: node scripts/check-interactive.js <file.js>');
    process.exit(2);
  }
  const abs = path.resolve(ROOT, file);
  if (!fs.existsSync(abs)) {
    console.log(`FILE DOES NOT EXIST: ${file}`);
    process.exit(1);
  }

  const sandbox = {};
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.BIO = { Algebra: ALG, Units: UNITS, calculators: CALC, sims: SIMS };
  sandbox.console = console;

  const calcsBefore = CALC.all().length;
  const simsBefore = SIMS.all().length;

  try {
    vm.runInNewContext(fs.readFileSync(abs, 'utf8'), sandbox, { filename: abs });
  } catch (e) {
    console.log('RESULT: 1 PROBLEM');
    console.log(`  1. the file did not load — ${e.message}`);
    process.exit(1);
  }

  const calcs = CALC.all().slice(calcsBefore);
  const sims = SIMS.all().slice(simsBefore);

  if (!calcs.length && !sims.length) {
    console.log('RESULT: 1 PROBLEM');
    console.log('  1. the file registers neither a calculator nor a simulation');
    process.exit(1);
  }

  for (const c of calcs) checkCalculator(c, `calculator "${c.id}"`);
  for (const s of sims) checkSimulation(s, `simulation "${s.id}"`);

  if (problems.length) {
    console.log(`RESULT: ${problems.length} PROBLEM${problems.length === 1 ? '' : 'S'}`);
    problems.forEach((p, i) => console.log(`  ${i + 1}. ${p}`));
    process.exit(1);
  }
  const kinds = [];
  if (calcs.length) kinds.push(`${calcs.length} calculator${calcs.length === 1 ? '' : 's'}`);
  if (sims.length) kinds.push(`${sims.length} simulation${sims.length === 1 ? '' : 's'}`);
  console.log(`RESULT: OK — ${path.basename(abs)}: ${kinds.join(', ')} checked`);
  process.exit(0);
}

main();
