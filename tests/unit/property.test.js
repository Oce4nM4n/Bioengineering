/* Property-based verification of the shared core.
 * Run with: npm test
 *
 * The example-based tests elsewhere check that the algebra engine handles
 * particular equations.  These tests check a stronger property: that the
 * solver's ANSWER actually satisfies the ORIGINAL equation.
 *
 * That check is independent of the code that produced the answer.  The
 * solver isolates a variable by algebraically inverting operators along the
 * path to it; the property test instead substitutes the solution back into
 * the untouched residual AST and evaluates it numerically.  Two different
 * code paths have to agree, so an algebraic slip (a lost factor, a flipped
 * sign, a wrong power) shows up as a non-zero residual instead of passing
 * unnoticed.
 *
 * The same idea applies to the unit system: every conversion is checked
 * against the factor computed by hand, and every displayed value is parsed
 * back and compared with what it started as.
 */
const test = require('node:test');
const assert = require('node:assert');
const A = require('../../src/_shared/js/algebra.js');
const U = require('../../src/_shared/js/units.js');

/* A deterministic pseudo-random source: the tests must be reproducible. */
function rng(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* ------------------------------------------------------------------ *
 * Algebra: the answer must satisfy the original equation
 * ------------------------------------------------------------------ */

/*
 * Each case: [equation, target, values for the other variables].
 * The residual is the equation with everything moved to one side, exactly
 * as `solveFor` builds it.
 */
const CASES = [
  ['C = eps0*epsr*A/d', 'C', { eps0: 8.8541878128e-12, epsr: 5, A: 3.1416e-10, d: 5e-9 }],
  ['C = eps0*epsr*A/d', 'd', { eps0: 8.8541878128e-12, epsr: 5, A: 3.1416e-10, C: 2.7803e-12 }],
  ['C = eps0*epsr*A/d', 'A', { eps0: 8.8541878128e-12, epsr: 5, d: 5e-9, C: 2.7803e-12 }],
  ['C = eps0*epsr*A/d', 'epsr', { eps0: 8.8541878128e-12, A: 3.1416e-10, d: 5e-9, C: 2.7803e-12 }],
  ['Q = C*V', 'Q', { C: 2.7803e-12, V: -0.07 }],
  ['Q = C*V', 'V', { C: 2.7803e-12, Q: -1.9462e-13 }],
  ['Q = C*V', 'C', { V: -0.07, Q: -1.9462e-13 }],
  ['E = Q*V/2', 'E', { Q: -1.9462e-13, V: -0.07 }],
  ['N = Q/e', 'N', { Q: -1.9462e-13, e: 1.602176634e-19 }],
  ['N = Q/e', 'Q', { e: 1.602176634e-19, N: 1.2164e6 }],
  ['N = Q/e', 'e', { Q: -1.9462e-13, N: 1.2164e6 }],
  ['t = x^2/(2*D)', 't', { x: 2e-8, D: 1e-9 }],
  ['t = x^2/(2*D)', 'x', { D: 1e-9, t: 2e-7 }],
  ['t = x^2/(2*D)', 'D', { x: 2e-8, t: 2e-7 }],
  ['D = kB*T/(6*pi*eta*R)', 'D', { kB: 1.380649e-23, T: 298.15, pi: Math.PI, eta: 1e-3, R: 2e-9 }],
  ['D = kB*T/(6*pi*eta*R)', 'R', { kB: 1.380649e-23, T: 298.15, pi: Math.PI, eta: 1e-3, D: 3.66e-10 }],
  ['D = kB*T/(6*pi*eta*R)', 'T', { kB: 1.380649e-23, pi: Math.PI, eta: 1e-3, R: 2e-9, D: 3.66e-10 }],
  ['Pi = i*c*R*T', 'Pi', { i: 2, c: 5409.4, R: 8.314, T: 298.15 }],
  ['Pi = i*c*R*T', 'c', { i: 2, R: 8.314, T: 298.15, Pi: 2.6822e7 }],
  ['Pi = i*c*R*T', 'i', { c: 5409.4, R: 8.314, T: 298.15, Pi: 2.6822e7 }],
  ['Pi = i*c*R*T', 'T', { i: 2, c: 5409.4, R: 8.314, Pi: 2.6822e7 }],
  ['h = 2*gamma*cosT/(rho*g*r0)', 'h', { gamma: 0.073, cosT: 1, rho: 1000, g: 9.81, r0: 1.4883e-7 }],
  ['h = 2*gamma*cosT/(rho*g*r0)', 'r0', { gamma: 0.073, cosT: 1, rho: 1000, g: 9.81, h: 100 }],
  ['h = 2*gamma*cosT/(rho*g*r0)', 'gamma', { cosT: 1, rho: 1000, g: 9.81, r0: 1.4883e-7, h: 100 }],
  ['Qf = dp*pi*r^4/(8*eta*L)', 'Qf', { dp: 3e5, pi: Math.PI, r: 2.5e-6, eta: 1e-3, L: 0.01 }],
  ['Qf = dp*pi*r^4/(8*eta*L)', 'dp', { pi: Math.PI, r: 2.5e-6, eta: 1e-3, L: 0.01, Qf: 1.8393e-15 }],
  ['Qf = dp*pi*r^4/(8*eta*L)', 'r', { dp: 3e5, pi: Math.PI, eta: 1e-3, L: 0.01, Qf: 1.8393e-15 }],
  ['Qf = dp*pi*r^4/(8*eta*L)', 'L', { dp: 3e5, pi: Math.PI, r: 2.5e-6, eta: 1e-3, Qf: 1.8393e-15 }],
  ['v = dp*d^2/(32*eta*l)', 'v', { dp: 3e5, d: 5e-6, eta: 1e-3, l: 0.01 }],
  ['v = dp*d^2/(32*eta*l)', 'd', { dp: 3e5, eta: 1e-3, l: 0.01, v: 0.0234375 }],
  ['F = 6*pi*eta*R*v', 'F', { pi: Math.PI, eta: 1e-3, R: 1e-6, v: 30e-6 }],
  ['F = 6*pi*eta*R*v', 'v', { pi: Math.PI, eta: 1e-3, R: 1e-6, F: 5.6549e-13 }],
  ['F = 6*pi*eta*R*v', 'R', { pi: Math.PI, eta: 1e-3, v: 30e-6, F: 5.6549e-13 }],
  ['mab = nab*MWh', 'mab', { nab: 2.4e-6, MWh: 150000 }],
  ['ntoxin = mvenom/MWavg', 'ntoxin', { mvenom: 0.145, MWavg: 33315.3 }],
  ['MWavg = (m1*w1 + m2*w2 + m3*w3 + m4*w4 + m5*w5)/(w1+w2+w3+w4+w5)',
    'MWavg', { m1: 50000, w1: 38.46, m2: 30000, w2: 19.48, m3: 14000, w3: 4.30, m4: 9500, w4: 17.80, m5: 28000, w5: 13.20 }]
];

/** The residual of an equation, as the solver sees it: lhs - rhs. */
function residualOf(eqSrc) {
  const parts = A.splitEquation(eqSrc);
  if (!parts.hasEquals) return A.parse(parts.rhs);
  const lhs = A.parse(parts.lhs);
  const rhs = A.parse(parts.rhs);
  return { t: 'bin', op: '-', l: lhs, r: rhs };
}

test('the solver\'s answer satisfies the original equation (all platform equations)', () => {
  for (const [eqSrc, target, known] of CASES) {
    const res = A.solveFor(eqSrc, target, known);
    assert.ok(res.ok, `${eqSrc} [${target}] did not solve: ${res.error}`);
    assert.ok(Number.isFinite(res.value), `${eqSrc} [${target}] gave ${res.value}`);

    /* Independent check: put the answer back into the untouched residual. */
    const env = Object.assign({}, known);
    env[target] = res.value;
    const residual = A.evaluate(A.substitute(residualOf(eqSrc), env), {});
    assert.ok(
      Math.abs(residual) <= 1e-8 * Math.max(1, Math.abs(res.value)) + 1e-30,
      `${eqSrc} solved for ${target}: residual ${residual} is not zero (answer ${res.value})`
    );
  }
});

test('the solver is self-consistent over randomised inputs', () => {
  const rand = rng(20260902);
  const templates = [
    ['y = a*x^2/b', 'y', ['a', 'x', 'b']],
    ['y = a*x^2/b', 'x', ['a', 'y', 'b']],
    ['y = a*x^2/b', 'a', ['x', 'y', 'b']],
    ['y = a*x^2/b', 'b', ['a', 'x', 'y']],
    ['y = p*v*R/T', 'y', ['p', 'v', 'R', 'T']],
    ['y = p*v*R/T', 'v', ['p', 'y', 'R', 'T']],
    ['y = a*exp(-b*x)', 'y', ['a', 'b', 'x']],
    ['y = a*exp(-b*x)', 'b', ['a', 'x', 'y']],
    ['y = a*sqrt(x)/c', 'y', ['a', 'x', 'c']],
    ['y = a*sqrt(x)/c', 'x', ['a', 'c', 'y']],
    ['y = m*a + b*h', 'y', ['m', 'a', 'b', 'h']],
    ['y = m*a + b*h', 'm', ['a', 'b', 'h', 'y']]
  ];

  let checked = 0;
  for (let i = 0; i < templates.length; i++) {
    const [eqSrc, target, others] = templates[i];
    for (let trial = 0; trial < 40; trial++) {
      /* Values chosen to keep the equation well-conditioned. */
      const known = {};
      for (const v of others) known[v] = 0.5 + rand() * 4;
      if ('b' in known && eqSrc.includes('exp')) known.b = 0.05 + rand() * 0.2;

      const res = A.solveFor(eqSrc, target, known);
      assert.ok(res.ok, `${eqSrc} [${target}] did not solve: ${res.error}`);
      assert.ok(Number.isFinite(res.value), `${eqSrc} [${target}] gave ${res.value}`);

      const env = Object.assign({}, known);
      env[target] = res.value;
      const residual = A.evaluate(A.substitute(residualOf(eqSrc), env), {});
      assert.ok(
        Math.abs(residual) <= 1e-7 * Math.max(1, Math.abs(res.value)),
        `${eqSrc} solved for ${target} with ${JSON.stringify(known)}: residual ${residual} ≠ 0 (answer ${res.value})`
      );
      checked++;
    }
  }
  assert.ok(checked >= 400, `only ${checked} random cases were checked`);
});

/* ------------------------------------------------------------------ *
 * Units: conversions against factors computed by hand
 * ------------------------------------------------------------------ */

test('converts units against independently computed factors', () => {
  /* [from, to, value, expected] — the expected values are written out here
   * rather than taken from the unit table, so this is a real check. */
  const cases = [
    ['m', 'nm', 1, 1e9],
    ['nm', 'm', 250, 2.5e-7],
    ['m', 'µm', 1, 1e6],
    ['µm', 'mm', 1500, 1.5],
    ['L', 'm³', 1, 1e-3],
    ['m³', 'L', 1, 1000],
    ['L', 'µL', 1, 1e6],
    ['mol/L', 'mol/m³', 1, 1000],
    ['mol/m³', 'mol/L', 5409.4, 5.4094],
    ['M', 'mM', 1, 1000],
    ['g', 'kg', 1, 1e-3],
    ['kg', 'g', 0.145, 145],
    ['J', 'kJ', 1, 1e-3],
    ['kJ', 'J', 30, 30000],
    ['J', 'fJ', 1, 1e15],
    ['fJ', 'J', 6.8, 6.8e-15],
    ['C', 'fC', 1, 1e15],
    ['fC', 'C', 195, 1.95e-13],
    ['F', 'pF', 1, 1e12],
    ['pF', 'F', 2.78, 2.78e-12],
    ['Pa', 'MPa', 1, 1e-6],
    ['MPa', 'Pa', 26.8, 2.68e7],
    ['V', 'mV', 1, 1000],
    ['mV', 'V', -70, -0.07],
    ['s', 'ms', 1, 1000],
    ['ms', 's', 200, 0.2],
    ['m²/s', 'µm²/s', 1, 1e12],
    ['µm²/s', 'm²/s', 500, 5e-10]
  ];
  for (const [from, to, value, expected] of cases) {
    const got = U.convert(value, from, to);
    assert.ok(
      Math.abs(got - expected) <= 1e-9 * Math.max(1, Math.abs(expected)),
      `${value} ${from} should be ${expected} ${to}, got ${got}`
    );
  }
});

test('temperature conversions account for the affine offset', () => {
  assert.ok(Math.abs(U.convert(25, '°C', 'K') - 298.15) < 1e-9);
  assert.ok(Math.abs(U.convert(298.15, 'K', '°C') - 25) < 1e-9);
  assert.ok(Math.abs(U.convert(0, '°C', 'K') - 273.15) < 1e-9);
  /* The same physical temperature in two scales must agree after a
   * round trip through the base unit. */
  const t = 37.5;
  assert.ok(Math.abs(U.convert(U.convert(t, '°C', 'K'), 'K', '°C') - t) < 1e-9);
});

test('a displayed value parses back to the value it came from', () => {
  const rand = rng(4242);
  const pairs = [
    ['m', 'nm'], ['m', 'µm'], ['L', 'µL'], ['mol/L', 'M'], ['mol/m³', 'mol/L'],
    ['kg', 'g'], ['J', 'fJ'], ['C', 'fC'], ['F', 'pF'], ['Pa', 'MPa'], ['V', 'mV'],
    ['s', 'ms'], ['m²/s', 'µm²/s'], ['°C', 'K'], ['molecules', 'molecules'],
    ['m', 'm'], ['J', 'J'], ['Pa', 'Pa']
  ];
  for (const [unit, display] of pairs) {
    for (let i = 0; i < 60; i++) {
      const value = (0.1 + rand() * 900) * Math.pow(10, Math.floor(rand() * 8) - 4);
      const rt = U.roundTrip(value, unit, display);
      assert.ok(
        rt.ok,
        `${value} ${unit} shown as "${rt.shown}" ${display} parsed back as ${rt.value} ` +
        `(off by ${rt.error.toExponential(2)}, tolerance ${rt.tolerance.toExponential(2)})`
      );
    }
  }
});

test('scientific notation survives the round trip in every spelling', () => {
  /* `format` prints 1.22×10⁶; the simulation readouts print the same with a
   * superscript; students also type 1.22e6 and 1.22×10^6.  All of them must
   * read back as the same number. */
  const spellings = ['1.22×10⁶', '1.22×10^6', '1.22x10^6', '1.22e6', '1.22 E6', '1.22 × 10 ^ 6'];
  for (const s of spellings) {
    const back = U.parseInput(s, 'molecules', 'molecules');
    assert.ok(Math.abs(back.value - 1.22e6) < 1, `"${s}" parsed as ${back.value}`);
  }
  assert.ok(Math.abs(U.parseInput('1.00×10⁻⁹', 'm', 'm').value - 1e-9) < 1e-18);
  assert.ok(Math.abs(U.parseInput('2.5×10⁻³', 'm', 'm').value - 2.5e-3) < 1e-12);
});

test('formatIn converts from the unit the value is expressed in', () => {
  assert.strictEqual(U.formatIn(1, 'M', 'mM'), '1000 mM');
  assert.strictEqual(U.formatIn(5409.4, 'mol/m³', 'mol/L'), '5.409 mol/L');
  assert.strictEqual(U.formatIn(5.409, 'mol/L', 'M'), '5.409 M');
  assert.strictEqual(U.formatIn(298.15, 'K', '°C'), '25 °C');
  assert.strictEqual(U.formatIn(25, '°C', 'K'), '298.15 K');
});

/* ------------------------------------------------------------------ *
 * Units: the registry itself
 * ------------------------------------------------------------------ */

test('every unit in the registry has a coherent dimension and factor', () => {
  for (const [alias, info] of Object.entries(U.UNITS)) {
    assert.ok(info.dim, `unit "${alias}" has no dimension`);
    assert.ok(Number.isFinite(info.factor), `unit "${alias}" has a non-numeric factor`);
    assert.ok(info.factor > 0, `unit "${alias}" has a non-positive factor`);
    assert.ok(Number.isFinite(info.offset || 0), `unit "${alias}" has a non-numeric offset`);
    /* Only temperature is allowed an offset: it is the one affine scale. */
    if ((info.offset || 0) !== 0) {
      assert.strictEqual(info.dim, 'temperature', `unit "${alias}" has an offset but is not a temperature`);
    }
  }
});

test('aliases resolve to the same unit as the canonical name', () => {
  for (const alias of Object.keys(U.ALIASES)) {
    const canonical = U.canonical(alias);
    assert.ok(canonical, `alias "${alias}" does not resolve`);
    assert.ok(U.unitInfo(canonical), `alias "${alias}" resolves to unknown unit "${canonical}"`);
  }
});
