/* Independent verification of the interactive simulations.
 * Run with: npm test
 *
 * The simulations are integrated on the browser, so nothing else in the
 * project checks that their numbers are right: check-interactive.js only
 * proves that compute() runs, that the plots have points and that every
 * slider moves something.  A simulation that integrates the wrong ODE
 * happily passes that.
 *
 * These tests therefore check the physics against a CLOSED-FORM SOLUTION
 * that was worked out separately, so the comparison is between two
 * independent pieces of mathematics and not between the code and itself:
 *
 *   - the cell-tonicity model  dV/dt = L_p A R T (n_s/V - c_out)
 *     has an exact solution in the internal osmolarity y = n_s/V:
 *
 *         dy/dt = (k/n_s) y^2 (c_out - y),  k = L_p A R T
 *
 *     whose integral is  F(y) = ln|y/(c_out-y)|/c_out^2 - 1/(c_out y),
 *     so that  F(y(t)) - F(y(0)) = (k/n_s) t  along any trajectory.  In
 *     pure water (c_out = 0) the solution is elementary:
 *     V(t)^2 = V_0^2 + 2 k n_s t.
 *
 *   - the flow-regime model is closed-form throughout (Re, Stokes drag,
 *     power, ATP), so every number it prints can be recomputed by hand.
 *
 * A simulation whose integrator drifts, whose sign is flipped or whose
 * units are wrong fails here.
 */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..', '..');
const SHARED = path.join(ROOT, 'src', '_shared', 'js');

const ALG = require(path.join(SHARED, 'algebra.js'));
const UNITS = require(path.join(SHARED, 'units.js'));
const CALC = require(path.join(SHARED, 'calculator.js'));
const SIMS = require(path.join(SHARED, 'sims.js'));

/* Load one simulation file the way the page loads it: the file registers
 * itself into the shared registry when it is evaluated.  The registry is a
 * module-level singleton and refuses a second registration of the same id,
 * so every file is loaded exactly once and looked up by id afterwards. */
const loaded = new Map();
function loadSim(rel) {
  if (!loaded.has(rel)) {
    const file = path.join(ROOT, rel);
    const sandbox = {};
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    sandbox.BIO = { Algebra: ALG, Units: UNITS, calculators: CALC, sims: SIMS };
    sandbox.console = console;
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
    loaded.set(rel, SIMS.all());
  }
  return loaded.get(rel);
}

function simById(rel, id) {
  const sim = loadSim(rel).filter((s) => s.id === id)[0];
  assert.ok(sim, `the simulation "${id}" is not registered by ${rel}`);
  return sim;
}

function scalar(result, label) {
  const hit = (result.scalars || []).filter((s) => s.label === label)[0];
  assert.ok(hit, `no scalar labelled "${label}"`);
  return hit;
}

function close(actual, expected, tol, what) {
  const scale = Math.abs(expected) > 0 ? Math.abs(expected) : 1;
  const rel = Math.abs(actual - expected) / scale;
  assert.ok(
    rel <= tol,
    `${what}: got ${actual}, expected ${expected} (relative error ${rel.toExponential(2)} > ${tol})`
  );
}

/* ------------------------------------------------------------------ *
 * BIO1 — cell tonicity
 * ------------------------------------------------------------------ */

const RT = 8.314 * 298.15; /* Pa·m³/mol */

function tonicityModel(p) {
  const V0 = (4 / 3) * Math.PI * p.r ** 3;
  const A = 4 * Math.PI * p.r ** 2;
  const ns = p.c_in * V0;
  const k = p.L_p * A * RT;
  return { V0, A, ns, k, Vmax: p.f_wall * V0 };
}

/* The exact integral of dy/dt = (k/ns) y² (c - y). */
function F(y, c) {
  return Math.log(y / Math.abs(c - y)) / (c * c) - 1 / (c * y);
}

test('bio1-cell-tonicity: the trajectory follows the exact solution of the ODE', () => {
  const sim = simById('src/bio1/sims/02-cell-tonicity.js', 'bio1-cell-tonicity');

  for (const c_out of [0, 120, 200, 500, 800, 1000]) {
    const p = { c_out, c_in: 500, L_p: 1e-6, r: 1e-5, f_wall: 1.05 };
    const m = tonicityModel(p);
    const result = sim.compute(p);

    const pts = result.plots[0].series[0].points; /* "your bath" */
    assert.ok(pts.length > 100, `the trajectory has only ${pts.length} points`);

    /* Where does the curve stop?  Either the wall catches it or the osmotic
     * pressures balance; after that the volume is constant. */
    const Vmax = m.Vmax / 1e-18;
    const Veq = c_out > 0 ? (m.ns / c_out) / 1e-18 : Infinity;
    let stopIdx = -1;
    for (let i = 0; i < pts.length; i++) {
      const V = pts[i][1];
      if (V >= Vmax * (1 - 1e-12) || (c_out > 0 && Math.abs(V - Veq) <= 1e-5 * Veq)) {
        stopIdx = i;
        break;
      }
    }
    assert.ok(stopIdx >= 0, `the bath ${c_out} mol/m³ never settles`);

    /* The transient must follow the exact solution of the ODE. */
    const y0 = m.ns / m.V0;
    const F0 = c_out > 0 ? F(y0, c_out) : 0;
    for (let i = 0; i < stopIdx; i++) {
      const t = pts[i][0] * 1e-6;
      const V = pts[i][1] * 1e-18;
      if (c_out === 0) {
        /* V(t)^2 = V_0^2 + 2 k n_s t */
        const expected = Math.sqrt(m.V0 * m.V0 + 2 * m.k * m.ns * t);
        close(V, expected, 2e-3, `pure water, V at t = ${pts[i][0]} µs`);
      } else {
        /* F(y(t)) - F(y(0)) = (k/n_s) t, but only while the cell is still
         * visibly away from the equilibrium, where F is well conditioned. */
        const y = m.ns / V;
        if (Math.abs(V - Veq * 1e-18) <= 1e-3 * Veq * 1e-18) continue;
        const lhs = F(y, c_out) - F0;
        const rhs = (m.k / m.ns) * t;
        close(lhs, rhs, 1e-2, `bath ${c_out} mol/m³, F(y) at t = ${pts[i][0]} µs`);
      }
    }

    /* And after the event the volume must stay at its limit. */
    const limit = c_out > 0 && Veq < Vmax ? Veq : Vmax;
    for (let i = stopIdx; i < pts.length; i++) {
      close(pts[i][1], limit, 1e-4, `bath ${c_out} mol/m³, plateau volume`);
    }
  }
});

test('bio1-cell-tonicity: the endpoints are the analytic ones', () => {
  const sim = simById('src/bio1/sims/02-cell-tonicity.js', 'bio1-cell-tonicity');

  /* Hypotonic: the wall stops the cell and it ends up turgid. */
  {
    const p = { c_out: 200, c_in: 500, L_p: 1e-6, r: 1e-5, f_wall: 1.05 };
    const m = tonicityModel(p);
    const result = sim.compute(p);
    close(scalar(result, 'Final volume ÷ initial volume').value, p.f_wall, 1e-9, 'final volume ratio (wall-limited)');
    close(
      scalar(result, 'Final turgor pressure').value,
      RT * (m.ns / m.Vmax - p.c_out) / 1e6,
      1e-9,
      'final turgor (wall-limited)'
    );
    /* the volume limit itself */
    close(scalar(result, 'Volume limit V_max').value, m.Vmax / 1e-18, 1e-9, 'V_max');
  }

  /* Hypertonic: the cell shrinks to the volume where the pressures match. */
  {
    const p = { c_out: 800, c_in: 500, L_p: 1e-6, r: 1e-5, f_wall: 1.05 };
    const m = tonicityModel(p);
    const result = sim.compute(p);
    close(
      scalar(result, 'Final volume ÷ initial volume').value,
      (m.ns / p.c_out) / m.V0,
      1e-9,
      'final volume ratio (osmotic equilibrium)'
    );
    close(scalar(result, 'Final turgor pressure').value, 0, 1e-9, 'final turgor at equilibrium');
  }

  /* Isotonic: nothing moves at all. */
  {
    const p = { c_out: 500, c_in: 500, L_p: 1e-6, r: 1e-5, f_wall: 1.05 };
    const m = tonicityModel(p);
    const result = sim.compute(p);
    close(scalar(result, 'Final volume ÷ initial volume').value, 1, 1e-9, 'final volume ratio (isotonic)');
    close(scalar(result, 'Turgor pressure now').value, 0, 1e-9, 'turgor (isotonic)');
  }

  /* The reported flow and the time to move one cell volume. */
  {
    const p = { c_out: 200, c_in: 500, L_p: 1e-6, r: 1e-5, f_wall: 1.05 };
    const m = tonicityModel(p);
    const result = sim.compute(p);
    const J = m.k * (m.ns / m.V0 - p.c_out);
    close(scalar(result, 'Initial water flow').value, J * 1e12, 1e-9, 'initial water flow');
    close(
      scalar(result, 'Time to move one cell volume').value,
      (m.V0 / Math.abs(J)) * 1e6,
      1e-9,
      'time to move one cell volume'
    );
    close(scalar(result, 'Bath osmotic pressure Π_out').value, (p.c_out * RT) / 1e6, 1e-9, 'Π_out');
  }
});

test('bio1-cell-tonicity: the wall is reached at the analytic time in pure water', () => {
  const sim = simById('src/bio1/sims/02-cell-tonicity.js', 'bio1-cell-tonicity');
  const p = { c_out: 0, c_in: 500, L_p: 1e-6, r: 1e-5, f_wall: 1.05 };
  const m = tonicityModel(p);
  const result = sim.compute(p);
  const pts = result.plots[0].series[0].points;
  /* the first point that has reached the wall is the moment of contact */
  const hit = pts.filter((q) => q[1] >= m.Vmax / 1e-18 * (1 - 1e-12))[0];
  assert.ok(hit, 'the cell never reaches the wall in pure water');
  /* V(t)^2 = V_0^2 + 2 k n_s t  solved for the moment V = V_max */
  const tExact = (m.Vmax * m.Vmax - m.V0 * m.V0) / (2 * m.k * m.ns);
  close(hit[0], tExact * 1e6, 5e-3, 'time at which pure water reaches the wall');
  close(hit[1], m.Vmax / 1e-18, 1e-9, 'volume at the wall');
});

/* ------------------------------------------------------------------ *
 * BIO1 — flow regimes
 * ------------------------------------------------------------------ */

test('bio1-flow-regimes: the printed numbers are the closed-form ones', () => {
  const sim = simById('src/bio1/sims/01-flow-regimes.js', 'bio1-flow-regimes');

  const p = {
    L: 1e-5, R: 5e-7, u: 2e-5, eta: 1e-3, rho: 1000,
    D: 1e-9, d: 1e-4, eps_ATP: 4e-19, N_glucose: 38
  };
  const result = sim.compute(p);

  const Re = (p.rho * p.u * p.L) / p.eta;
  const F = 6 * Math.PI * p.eta * p.R * p.u;
  const P = F * p.u;

  close(scalar(result, 'Reynolds number').value, Re, 1e-12, 'Re');
  close(scalar(result, 'Drag force').value, F, 1e-12, 'drag force');
  close(scalar(result, 'Drag power').value, P, 1e-12, 'drag power');
  close(scalar(result, 'ATP rate').value, P / p.eps_ATP, 1e-12, 'ATP rate');
  close(scalar(result, 'Time to swim to the food').value, p.d / p.u, 1e-12, 'swim time');
  close(scalar(result, 'Time for food to diffuse').value, (p.d * p.d) / (2 * p.D), 1e-12, 'diffusion wait');
  close(
    scalar(result, 'Glucose molecules needed').value,
    (P / p.eps_ATP) * (p.d / p.u) / p.N_glucose,
    1e-12,
    'glucose molecules'
  );

  /* The bacterium of the worked example: Re is four decades below 1. */
  const bact = sim.compute(Object.assign({}, p, { L: 1e-6, R: 5e-7, u: 3e-5 }));
  assert.ok(scalar(bact, 'Reynolds number').value < 1e-3, 'a bacterium has a tiny Reynolds number');
});
