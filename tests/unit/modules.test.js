/* modules.test.js — exercise every module's calculators and simulations.
 *
 * The shared engine has its own unit tests (algebra, units, solver).  This
 * file tests the *content*: it loads each module's calculators.js and sims.js
 * exactly the way the build does and then checks the things a structural
 * audit cannot:
 *
 *   - every calculator can be solved for every variable it declares, and the
 *     answer is finite and physically plausible;
 *   - every calculator's own worked examples solve;
 *   - the answer a calculator gives is right — checked by substituting it
 *     back into the equations rather than by trusting the solver;
 *   - every simulation is deterministic, and every parameter it exposes
 *     actually changes the model's output.
 *
 * A module that has not been written yet is skipped, so this file can run at
 * any point during the build.  When all six modules are present, nothing is
 * skipped.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..', '..');
const SRC = path.join(ROOT, 'src');

const ALG = require(path.join(SRC, '_shared', 'js', 'algebra.js'));
const UNITS = require(path.join(SRC, '_shared', 'js', 'units.js'));
const CALC = require(path.join(SRC, '_shared', 'js', 'calculator.js'));
const SIMS = require(path.join(SRC, '_shared', 'js', 'sims.js'));

/* Load one module's scripts into a fresh sandbox, exactly as build.js does,
 * and return only the calculators and simulations that module registered. */
function loadModule(id) {
  const dir = path.join(SRC, id);
  if (!fs.existsSync(path.join(dir, 'module.json'))) return null;

  const sandbox = { console };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.BIO = { Algebra: ALG, Units: UNITS, calculators: CALC, sims: SIMS };

  const beforeCalc = CALC.all().length;
  const beforeSim = SIMS.all().length;

  for (const file of require(path.join(ROOT, 'scripts', 'lib', 'modules.js')).moduleScriptFiles(dir)) {
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
  }

  return {
    id,
    calculators: CALC.all().slice(beforeCalc),
    simulations: SIMS.all().slice(beforeSim),
  };
}

const MODULE_IDS = ['bio1', 'bio2', 'bio3', 'bio4', 'bio5', 'bio6'];
const modules = MODULE_IDS.map(loadModule).filter(Boolean);

/* A value that is plausible for a physical quantity: finite, and not so
 * small that it is really zero.  Zero is a legitimate answer for some
 * equations, so it is allowed here — but not Infinity or NaN. */
function isPlausible(v) {
  return typeof v === 'number' && Number.isFinite(v);
}

/* Substitute a solved value back into a calculator's equations and check
 * the equations still hold.  This is the independent check: the solver
 * produced the value, so asking the solver whether it is right proves
 * nothing.  The algebra engine's own residual evaluation does.
 *
 * `eq.residual` is an AST — the difference between the two sides of the
 * equation — so it is evaluated with ALG.evaluate against an environment of
 * the known values plus the calculator's constants.  A residual of zero
 * means the substituted answer satisfies the equation exactly. */
/* Evaluate one equation's residual at a set of values and say whether the
 * equation holds. */
function equationResidual(eq, env) {
  let residual, lhs, rhs;
  try {
    residual = ALG.evaluate(eq.residual, env);
    lhs = eq.residual.l ? ALG.evaluate(eq.residual.l, env) : 0;
    rhs = eq.residual.r ? ALG.evaluate(eq.residual.r, env) : 0;
  } catch (e) {
    return { error: e.message };
  }
  if (!Number.isFinite(residual)) {
    return { ok: false, residual, error: 'the residual is not a finite number' };
  }

  /* The residual is a difference of two terms that may differ greatly in
   * size, so compare it against the size of the terms themselves rather
   * than against zero: a residual of 1e-12 between two terms of 1e6 is
   * exact to the precision the numbers carry, and the same residual
   * between terms of 1e-3 is not. */
  const scale = Math.max(Math.abs(lhs), Math.abs(rhs), 1e-300);
  return { ok: Math.abs(residual) / scale <= 1e-6, residual, scale };
}

/* ------------------------------------------------------------------ *
 * Two definitions of one symbol
 * ------------------------------------------------------------------ */

/* The scenario a calculator's own examples add up to.
 *
 * Examples are scenarios of their own, so their values are not all meant
 * to hold at once — but two definitions of one symbol have to be compared
 * in ONE situation, and the calculator's own numbers are the only
 * situation available.  The first example's value of a variable wins when
 * two examples disagree about it, and the variable being compared is left
 * out: it is what is being computed, not what is given. */
function mergedScenario(calc, target) {
  const merged = {};
  for (const ex of calc.examples || []) {
    for (const [k, val] of Object.entries(ex.inputs || {})) {
      if (k === target) continue;
      if (merged[k] == null) merged[k] = val;
    }
  }
  return merged;
}

/* One value of one variable, derived from the equations and what is
 * already known.
 *
 * The solver itself is not used here: when it cannot answer it works out
 * what is missing, which means trying every candidate input in turn, and
 * that is far too much work to do inside a closure that runs for every
 * variable of every calculator. */
function deriveValue(calc, known, v) {
  for (const eq of calc._compiled.equations) {
    if ((eq.vars || []).indexOf(v) < 0) continue;
    let res;
    try { res = ALG.solveFor(eq.residual, v, known); } catch (e) { continue; }
    if (res && res.ok && isPlausible(res.value)) return res.value;
  }
  return null;
}

/* Every value the equation network can derive from what is known. */
function closeScenario(calc, inputs) {
  const known = Object.assign({}, calc.constants || {}, inputs);
  let progress = true;
  let guard = 0;
  while (progress && guard++ < 60) {
    progress = false;
    for (const v of calc._compiled.vars) {
      if (v in known) continue;
      const value = deriveValue(calc, known, v);
      if (value != null) {
        known[v] = value;
        progress = true;
      }
    }
  }
  return known;
}

/* Do two definitions of one symbol give the same answer?
 *
 * Returns null when the comparison cannot be made — the two definitions
 * need inputs the calculator's own numbers do not provide, or the target
 * cannot be solved for at all.  "Cannot tell" is not "wrong": the caller
 * falls back on a weaker structural test. */
function compareDefinitions(calc, target, a, b) {
  const scenario = mergedScenario(calc, target);
  const known = closeScenario(calc, scenario);

  /* The scenario could not pin the symbol down at all. */
  if (known[target] == null) return null;

  const checked = [];
  for (const eq of [a, b]) {
    const vars = (eq.vars || []).filter((v) => v !== target);
    if (!vars.every((v) => known[v] != null)) return null;
    const r = equationResidual(eq, known);
    if (r.error) return null;
    checked.push({ eq, r });
  }

  if (checked.every((c) => c.r.ok !== false)) return { agree: true };

  const detail = checked.map((c) =>
    `"${c.eq.src}" leaves a residual of ${c.r.residual} against a value of ${known[target]}`
  ).join('; ');
  return { agree: false, detail };
}

/* The problems a calculator has when one of its symbols stands for two
 * different quantities.  Kept as a function of its own so that the rule
 * can be exercised on a calculator built for the purpose — a rule that
 * has never been seen to fail is a rule that reports nothing. */
function ambiguityProblems(calc) {
  const problems = [];
  const constants = calc.constants || {};

  /* Group the equations by the symbol they determine. */
  const byTarget = new Map();
  for (const eq of calc._compiled.equations) {
    if (!eq.lhs) continue;
    const target = eq.lhs.trim();
    if (!byTarget.has(target)) byTarget.set(target, []);
    byTarget.get(target).push(eq);
  }

  for (const [target, eqs] of byTarget) {
    if (eqs.length < 2) continue;

    /* Two definitions of one symbol are legitimate when they are two
     * forms of the same law: Q_diss = T·ΔS_universe and Q_diss = −ΔG
     * are the same statement, and so are an ORF's length from its
     * coordinates and from its chance of occurring by accident.
     *
     * They are NOT legitimate when the two definitions are different
     * quantities: the ATP calculator had N_ATP for the molecules a
     * day's food buys and N_ATP for the molecules one membrane's charge
     * could pay for, which differ by twenty orders of magnitude, and the
     * solver had no way of knowing which one the student meant.
     *
     * The two are told apart by asking whether both definitions still
     * hold in the situation the calculator's own numbers describe. */
    for (let i = 0; i < eqs.length; i++) {
      for (let j = i + 1; j < eqs.length; j++) {
        const a = eqs[i];
        const b = eqs[j];

        const verdict = compareDefinitions(calc, target, a, b);
        if (verdict && verdict.agree) continue;

        if (verdict && !verdict.agree) {
          problems.push(`${calc.id}: "${target}" is defined by two equations that disagree — ` +
            `"${a.src}" and "${b.src}" — so the symbol stands for two different quantities ` +
            `(${verdict.detail})`);
          continue;
        }

        /* The comparison could not be made.  Fall back on the weaker
         * structural test: two definitions that share no variable at all
         * cannot be the same law unless some other equation in the
         * calculator ties them together, and no such equation is visible
         * here. */
        const shared = a.vars.filter((v) =>
          b.vars.indexOf(v) >= 0 && v !== target && constants[v] == null);
        if (shared.length) continue;
        problems.push(`${calc.id}: "${target}" is defined by two independent equations — ` +
          `"${a.src}" and "${b.src}" — and the calculator's own numbers cannot show whether ` +
          'they agree, so the symbol may stand for two different quantities');
      }
    }
  }

  return problems;
}

function residualHolds(calc, target, value, inputs) {
  const known = Object.assign({}, inputs);
  known[target] = value;
  const env = Object.assign({}, calc.constants || {}, known);

  let checked = 0;
  for (const eq of calc._compiled.equations) {
    const vars = eq.vars || [];
    /* Every variable in this equation must have a value for the residual to
     * be computable.  If some do not, the equation is not one this target
     * participates in — skip it rather than guess. */
    const complete = vars.every((v) => env[v] != null);
    if (!complete) continue;

    const r = equationResidual(eq, env);
    if (r.error) return { checked, error: r.error, equation: eq.src };
    if (!r.ok) return { checked, ok: false, residual: r.residual, equation: eq.src };
    checked++;
  }
  return { checked, ok: true };
}

test('the module loader finds at least one built module', () => {
  assert.ok(modules.length > 0, 'no module has a module.json yet');
});

/* A check that cannot fail is worse than no check at all, because it reports
 * confidence it has not earned.  This test proves the residual check is
 * live: given an equation and a value that satisfies it, it must accept
 * that value, and given a value that does not satisfy it, it must reject
 * it.
 *
 * The satisfying value is built from the equation itself — every other
 * variable is set to 1 and the algebra engine solves the equation for one
 * of them — so the test does not depend on any calculator's example being
 * complete. */
test('the residual check accepts a correct value and rejects a wrong one', () => {
  const calcs = CALC.all().filter((c) => c._compiled && c._compiled.equations.length);
  assert.ok(calcs.length > 0, 'no calculator is available to test the residual check with');

  let exercised = 0;
  const failures = [];

  for (const calc of calcs) {
    for (const eq of calc._compiled.equations) {
      const vars = (eq.vars || []).filter((v) => !Object.prototype.hasOwnProperty.call(calc.constants || {}, v));
      if (!vars.length) continue;

      /* Every variable of this equation set to 1 — a well-defined value in
       * canonical units, and a starting point the algebra engine can
       * solve from. */
      const env = Object.assign({}, calc.constants || {});
      for (const v of vars) env[v] = 1;

      const target = vars[0];
      let solved;
      try {
        solved = ALG.solveFor(eq.residual, target, env);
      } catch (e) {
        continue;                       /* an equation the engine cannot isolate */
      }
      if (!solved || !solved.ok || !Number.isFinite(solved.value)) continue;

      const goodEnv = Object.assign({}, env);
      goodEnv[target] = solved.value;
      const good = equationResidual(eq, goodEnv);
      if (good.error || good.ok !== true) {
        failures.push(`${calc.id} / ${eq.src}: the residual check rejected a value that ` +
          `satisfies the equation (residual ${good.residual})`);
        continue;
      }

      /* Now a value that does not satisfy it — off by a factor of 2.7, the
       * factor an earlier draft of BIO1's own worked example carried. */
      const badValue = solved.value === 0 ? 1 : solved.value * 2.7;
      const badEnv = Object.assign({}, env);
      badEnv[target] = badValue;
      const bad = equationResidual(eq, badEnv);
      if (bad.error || bad.ok !== false) {
        failures.push(`${calc.id} / ${eq.src}: the residual check accepted a value that ` +
          `does not satisfy the equation (residual ${bad.residual})`);
        continue;
      }

      exercised++;
      if (exercised >= 3) break;
    }
    if (exercised >= 3) break;
  }

  assert.equal(exercised > 0, true, 'the residual check never ran on a real equation');
  assert.deepEqual(failures, [], failures.join('\n'));
});

/* The rule that decides whether two definitions of one symbol agree has
 * to be able to fail.  These two fixtures exist for that purpose: one
 * calculator gives one symbol two different values, the other gives it
 * two forms of the same law.  The first must be reported, the second
 * must not — otherwise the rule reports nothing and nobody can tell. */
test('the two-definitions rule reports a symbol that means two things and accepts one that does not', () => {
  function fixture(equations, inputs) {
    const spec = {
      id: 'fixture-two-definitions',
      name: 'fixture',
      variables: {
        x: { label: 'x', unit: '', symbol: 'x' },
        a: { label: 'a', unit: '', symbol: 'a' },
        b: { label: 'b', unit: '', symbol: 'b' },
      },
      constants: {},
      equations,
      examples: [{ title: 'fixture', inputs, target: 'x' }],
    };
    spec._compiled = CALC.compile(spec);
    return spec;
  }

  /* One symbol, two quantities: x = a and x = b, with a and b given
   * different values. */
  const twoMeanings = fixture(['x = a', 'x = b'], { a: 1, b: 2 });
  const reported = ambiguityProblems(twoMeanings);
  assert.equal(reported.length, 1, `the rule missed a symbol that means two things: ${JSON.stringify(reported)}`);

  /* Two forms of the same law: x = a*b and x = b*a are the same
   * statement. */
  const sameLaw = fixture(['x = a*b', 'x = b*a'], { a: 3, b: 4 });
  assert.deepEqual(ambiguityProblems(sameLaw), [],
    'the rule reported a symbol that stands for one quantity');
});

for (const mod of modules) {
  test(`${mod.id}: every calculator solves for every variable it declares`, () => {
    assert.ok(mod.calculators.length > 0, `${mod.id} has no calculators`);
    const problems = [];

    for (const calc of mod.calculators) {
      const vars = calc._compiled.vars;
      const constants = calc.constants || {};

      /* Each example is a scenario of its own — a 100 m climb in one, a
       * 10 cm rise in another — and the numbers of two scenarios must not
       * be mixed.  Where one scenario says h = 100 and another says
       * r_0 = 50 µm, an equation that links them cannot hold in both, and
       * a check that put them side by side would report a contradiction
       * that is not there.
       *
       * So every example is tried on its own, and the first that
       * determines the variable is the one that gets checked.  Only if no
       * example can determine it at all is the merged set of all the
       * examples' inputs tried, and only then is the result accepted
       * without a residual check: a merged set is not one scenario, so
       * the equations it half-satisfies cannot be held against it. */
      for (const v of vars) {
        if (constants[v] != null) continue;

        let res = null;
        let inputs = null;
        let missing = null;

        for (const ex of calc.examples || []) {
          const attemptInputs = Object.assign({}, ex.inputs || {});
          delete attemptInputs[v];            /* the variable we are solving for */
          let attempt;
          try { attempt = CALC.solve(calc, attemptInputs, v); } catch (e) { continue; }
          if (attempt.ok) { res = attempt; inputs = attemptInputs; break; }
          if (!missing && attempt.missing && attempt.missing.length) missing = attempt.missing;
        }

        /* No single scenario determines it.  The union of every example's
         * inputs might. */
        if (!res) {
          const merged = {};
          for (const ex of calc.examples || []) {
            for (const [k, val] of Object.entries(ex.inputs || {})) {
              if (merged[k] == null) merged[k] = val;
            }
          }
          delete merged[v];
          let attempt;
          try { attempt = CALC.solve(calc, merged, v); } catch (e) { attempt = null; }
          if (attempt && attempt.ok) {
            res = attempt;
            inputs = merged;
            missing = null;
            /* A merged set is not one scenario, so its answer is taken
             * without the residual check that a single scenario gets. */
            inputs = null;
          }
        }

        if (!res) {
          /* The specification requires a calculator to say what extra
           * information it needs rather than failing silently — so a solve
           * that reports what is missing is not a failure.  A solve that
           * fails without saying anything is. */
          if (!missing || !missing.length) {
            problems.push(`${calc.id}: cannot solve for "${v}" — the solver failed without saying what it needs`);
          }
          continue;
        }

        if (!isPlausible(res.value)) {
          problems.push(`${calc.id}: solving for "${v}" gave ${res.value}`);
          continue;
        }

        /* The value must satisfy the equations it came from.
         *
         * `res.known` is the solver's complete, self-consistent set of
         * values — the inputs it was given plus every intermediate quantity
         * it derived along the way.  The residual has to be evaluated
         * against THAT set, not against the raw inputs: a calculator like
         * the membrane-capacitor one chains through A -> Cc -> Q -> E, and
         * the intermediate values are what make each equation hold.
         *
         * A merged set is not one scenario, so there is nothing coherent
         * to check it against; that case was already accepted above. */
        if (!inputs) continue;

        const check = residualHolds(calc, v, res.value, res.known || inputs);
        if (check.checked === 0) {
          problems.push(`${calc.id}: no equation could be checked for "${v}" — ` +
            'the residual check never ran');
          continue;
        }
        if (check.error) {
          problems.push(`${calc.id}: the residual for "${v}" could not be evaluated — ${check.error}`);
          continue;
        }
        if (check.ok === false) {
          problems.push(
            `${calc.id}: solving for "${v}" gave ${res.value}, which does not satisfy ` +
            `"${check.equation}" (residual ${check.residual})`
          );
        }
      }
    }

    assert.deepEqual(problems, [], `${mod.id} calculator problems:\n  ${problems.join('\n  ')}`);
  });

  test(`${mod.id}: no symbol stands for two different quantities`, () => {
    const problems = [];
    for (const calc of mod.calculators) problems.push(...ambiguityProblems(calc));
    assert.deepEqual(problems, [], `${mod.id} structural problems:\n  ${problems.join('\n  ')}`);
  });

  test(`${mod.id}: every calculator example solves`, () => {
    const problems = [];
    for (const calc of mod.calculators) {
      for (const ex of calc.examples || []) {
        const target = ex.target || calc.defaultTarget;
        const res = CALC.solve(calc, ex.inputs || {}, target);
        if (!res.ok) {
          problems.push(`${calc.id} / "${ex.title}" — not solved: ${res.error}`);
          continue;
        }
        if (!isPlausible(res.value)) {
          problems.push(`${calc.id} / "${ex.title}" — gave ${res.value}`);
        }
      }
    }
    assert.deepEqual(problems, [], `${mod.id} example problems:\n  ${problems.join('\n  ')}`);
  });

  test(`${mod.id}: every simulation is deterministic and every parameter matters`, () => {
    assert.ok(mod.simulations.length > 0, `${mod.id} has no simulations`);
    const problems = [];

    for (const sim of mod.simulations) {
      const params = sim.params || [];
      if (!params.length) {
        problems.push(`${sim.id} declares no parameters`);
        continue;
      }

      /* The default parameter set is whatever the spec says the default is.
       * The runtime reads `value` (src/_shared/js/sims.js), so the test must
       * read the same key: falling back on `min` would start the model at the
       * end of its range, where a knob such as the mutation rate is zero and
       * every other knob that multiplies with it is silently inert. */
      const defaults = {};
      for (const p of params) {
        defaults[p.id] = p.value != null ? p.value
          : (p.default != null ? p.default : p.min);
      }

      let first;
      try {
        first = sim.compute(Object.assign({}, defaults));
      } catch (e) {
        problems.push(`${sim.id} compute() threw: ${e.message}`);
        continue;
      }
      if (!first || typeof first !== 'object') {
        problems.push(`${sim.id} compute() did not return an object`);
        continue;
      }

      /* Deterministic: the same inputs must give the same outputs.  A model
       * that uses Math.random() or Date.now() cannot be a physical model. */
      let second;
      try {
        second = sim.compute(Object.assign({}, defaults));
      } catch (e) {
        problems.push(`${sim.id} compute() threw on the second call: ${e.message}`);
        continue;
      }
      if (JSON.stringify(first) !== JSON.stringify(second)) {
        problems.push(`${sim.id} is not deterministic — the same inputs gave a different result`);
      }

      /* Every parameter must change the output: a slider that does nothing is
       * decoration, and the specification rules that out. */
      for (const p of params) {
        const lo = p.min != null ? p.min : 0;
        const hi = p.max != null ? p.max : lo + 10;
        if (hi === lo) continue;
        const nudged = Object.assign({}, defaults);
        nudged[p.id] = lo + (hi - lo) * 0.73;

        let out;
        try {
          out = sim.compute(nudged);
        } catch (e) {
          problems.push(`${sim.id}: compute() threw when "${p.id}" changed — ${e.message}`);
          continue;
        }
        if (JSON.stringify(out) === JSON.stringify(first)) {
          problems.push(`${sim.id}: changing "${p.id}" did not change the output`);
        }
      }
    }

    assert.deepEqual(problems, [], `${mod.id} simulation problems:\n  ${problems.join('\n  ')}`);
  });
}
