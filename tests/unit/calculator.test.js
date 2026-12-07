/* Unit tests for the multi-equation calculator solver.
 *
 * These check the solver against real numbers from the 27020 exercise sheets,
 * so a regression shows up as a wrong physics answer rather than a vague
 * "something changed".
 */
const test = require('node:test');
const assert = require('node:assert');
const C = require('../../src/_shared/js/calculator.js');

function close(got, want, tol = 1e-3) {
  return Math.abs(got - want) <= tol * Math.max(1, Math.abs(want));
}

/* ---------------------------------------------------------------- *
 * A calculator mirroring BIO1 exercise 1b (the membrane as a capacitor)
 *
 * The expected numbers below were computed by hand from the exercise
 * givens (d = 10 µm, d_m = 5 nm, ε_r = 5, V = −70 mV), independently of
 * the solver, so a regression shows up as a wrong physics answer.
 *
 *   A  = π d²              = 3.1416e-10 m²
 *   C  = ε₀ε_r A/d_m       = 2.7816e-12 F  = 2.78 pF
 *   |Q| = |C V|            = 1.9471e-13 C  = 194.7 fC
 *   E  = |Q V| / 2         = 6.8150e-15 J  = 6.8 fJ
 *   N  = |Q| / e           = 1.2153e6 excess charges
 * ---------------------------------------------------------------- */
const membrane = C.register({
  id: 'test-membrane-capacitor',
  name: 'Membrane capacitor (test fixture)',
  topic: 'electrostatics',
  variables: {
    V: { label: 'Membrane potential', unit: 'V', display: 'mV' },
    dm: { label: 'Membrane thickness', unit: 'm', display: 'nm' },
    epsr: { label: 'Relative permittivity', unit: '' },
    dcell: { label: 'Cell diameter', unit: 'm', display: 'µm' },
    A: { label: 'Membrane area', unit: 'm²' },
    Cc: { label: 'Capacitance', unit: 'F', display: 'pF' },
    Q: { label: 'Charge', unit: 'C', display: 'nC' },
    E: { label: 'Stored energy', unit: 'J', display: 'fJ' },
    N: { label: 'Excess negative charges', unit: 'molecules' },
    NATP: { label: 'ATP molecules from the stored energy', unit: 'molecules' }
  },
  constants: { eps0: 8.8541878128e-12, e: 1.602176634e-19, pi: Math.PI, NA: 6.02e23, dG: 30000 },
  equations: [
    { expr: 'A = pi*dcell^2', label: 'Cell surface area' },
    { expr: 'Cc = eps0*epsr*A/dm', label: 'Capacitance' },
    { expr: 'Q = Cc*V', label: 'Charge on the plates' },
    { expr: 'E = Q*V/2', label: 'Stored energy' },
    { expr: 'N = Q/e', label: 'Number of excess charges' },
    { expr: 'NATP = E/(dG/NA)', label: 'ATP molecules the stored energy could make' }
  ]
});

test('solves a chained calculation and reports the intermediate steps', () => {
  const res = C.solve(membrane, { V: -0.070, dm: 5e-9, epsr: 5, dcell: 10e-6 }, 'N');
  assert.ok(res.ok, res.error);
  assert.ok(close(Math.abs(res.value), 1.2153e6, 1e-3), `N = ${res.value}`);
  assert.ok(res.steps.length >= 3, 'expected several derivation steps');
  assert.ok(res.steps.some((s) => s.equation.includes('pi*dcell^2')));
});

test('the chain is ordered so each step only uses values available earlier', () => {
  const inputs = { V: -0.070, dm: 5e-9, epsr: 5, dcell: 10e-6 };
  const res = C.solve(membrane, inputs, 'N');
  const producedAt = new Map();
  res.steps.forEach((s, i) => producedAt.set(s.variable, i));
  res.steps.forEach((s, i) => {
    for (const used of s.used) {
      if (producedAt.has(used)) {
        assert.ok(producedAt.get(used) < i,
          `step for ${s.variable} used ${used}, which is derived later in the chain`);
      } else {
        assert.ok(Object.prototype.hasOwnProperty.call(inputs, used),
          `step for ${s.variable} used ${used}, which is neither supplied nor derived`);
      }
    }
  });
});

test('solving for a different unknown in the same network gives the same physics', () => {
  const inputs = { V: -0.070, dm: 5e-9, epsr: 5, dcell: 10e-6 };
  const cap = C.solve(membrane, inputs, 'Cc');
  assert.ok(cap.ok);
  assert.ok(close(cap.value, 2.7816e-12, 1e-3), `C = ${cap.value}`);
  const area = C.solve(membrane, inputs, 'A');
  assert.ok(area.ok);
  assert.ok(close(area.value, Math.PI * 1e-10, 1e-3), `A = ${area.value}`);
  const energy = C.solve(membrane, inputs, 'E');
  assert.ok(energy.ok);
  assert.ok(close(energy.value, 6.815e-15, 1e-3), `E = ${energy.value}`);
});

test('the stored membrane energy converts into a number of ATP molecules', () => {
  // E = 6.815e-15 J ; one ATP costs 30 kJ/mol = 30e3/6.02e23 = 4.983e-20 J
  const res = C.solve(membrane, { V: -0.070, dm: 5e-9, epsr: 5, dcell: 10e-6 }, 'NATP');
  assert.ok(res.ok, res.error);
  assert.ok(close(res.value, 1.3678e5, 1e-3), `NATP = ${res.value}`);
});

test('reports the missing input rather than inventing one', () => {
  const res = C.solve(membrane, { V: -0.070 }, 'N');
  assert.strictEqual(res.ok, false);
  assert.ok(res.missing.length > 0);
  assert.ok(res.error.includes('Not enough information'));
});

test('rejects physically impossible inputs', () => {
  const spec = C.register({
    id: 'test-constraints',
    name: 'Constraint fixture',
    topic: 'test',
    variables: {
      x: { label: 'Length', unit: 'm', positive: true },
      y: { label: 'Area', unit: 'm²', min: 0, max: 10 }
    },
    constants: {},
    equations: [{ expr: 'y = x^2' }]
  });
  assert.ok(C.validateValue(spec, 'x', -1).includes('greater than zero'));
  assert.ok(C.validateValue(spec, 'y', 11).includes('at most'));
  assert.strictEqual(C.validateValue(spec, 'y', 5), null);
});

/* ---------------------------------------------------------------- *
 * A multi-stage stoichiometry calculator (BIO3 exercise 4, antivenom)
 *
 * The numbers come straight from the exercise sheet's composition table:
 *
 *   class         molar mass   share
 *   SVMPs         50 kDa       38.46 %
 *   SVSPs         30 kDa       19.48 %
 *   PLA2s         14 kDa        4.30 %
 *   Disintegrins   9.5 kDa     17.80 %
 *   Lectins       28 kDa       13.20 %
 *   (non-relevant  —            6.76 %  — excluded from the average)
 *
 * Hand-computed, independently of the solver:
 *   MWavg = 3106300 / 93.24 = 33315.3 g/mol
 *   venom injected = 290 mg × 50 % = 145 mg = 0.145 g
 *   n(toxin) = 0.145 / 33315.3     = 4.3518e-6 mol
 *   n(Ab)    = 4 × n(toxin)        = 1.74072e-5 mol
 *   m(Ab)    = n(Ab) × 150000 g/mol = 2.6111 g
 *   vials    = ceil(2.6111 g / 1 g) = 3
 * ---------------------------------------------------------------- */
const antivenom = C.register({
  id: 'test-antivenom',
  name: 'Antivenom dosing (test fixture)',
  topic: 'stoichiometry',
  variables: {
    MWavg: { label: 'Average toxin molar mass', unit: 'g/mol', display: 'kDa' },
    mvenom: { label: 'Venom injected', unit: 'g', display: 'mg' },
    ntoxin: { label: 'Moles of toxin', unit: 'mol' },
    nab: { label: 'Moles of antibody', unit: 'mol' },
    mab: { label: 'Antibody mass', unit: 'g', display: 'g' },
    vials: { label: 'Vials needed', unit: 'vials', integer: true }
  },
  constants: {
    m1: 50000, w1: 38.46,
    m2: 30000, w2: 19.48,
    m3: 14000, w3: 4.30,
    m4: 9500, w4: 17.80,
    m5: 28000, w5: 13.20,
    MWh: 150000,
    perVial: 1
  },
  equations: [
    { expr: 'MWavg = (m1*w1 + m2*w2 + m3*w3 + m4*w4 + m5*w5)/(w1+w2+w3+w4+w5)', label: 'Average toxin molar mass (share-weighted)' },
    { expr: 'ntoxin = mvenom/MWavg', label: 'Moles of toxin' },
    { expr: 'nab = 4*ntoxin', label: 'Moles of antibody (4 per toxin)' },
    { expr: 'mab = nab*MWh', label: 'Antibody mass' },
    { expr: 'vials = ceil(mab/perVial)', label: 'Vials required' }
  ]
});

test('multi-stage solver reaches the final integer answer', () => {
  const res = C.solve(antivenom, { mvenom: 0.145 }, 'vials');
  assert.ok(res.ok, res.error);
  assert.strictEqual(res.value, 3);
  assert.ok(res.steps.length >= 4);
});

test('the share-weighted molar mass is right', () => {
  const res = C.solve(antivenom, { mvenom: 0.145 }, 'MWavg');
  assert.ok(res.ok, res.error);
  assert.ok(close(res.value, 33315.3, 1e-4), `MWavg = ${res.value}`);
});

test('the multi-stage chain can also be inspected at any intermediate stage', () => {
  const res = C.solve(antivenom, { mvenom: 0.145 }, 'nab');
  assert.ok(res.ok);
  assert.ok(close(res.value, 4 * (0.145 / 33315.3), 1e-3));
});
