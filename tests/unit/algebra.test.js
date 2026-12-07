/* Unit tests for the symbolic algebra engine.
 * Run with: npm test
 */
const test = require('node:test');
const assert = require('node:assert');
const A = require('../../src/_shared/js/algebra.js');

function close(got, want, tol = 1e-9) {
  return Math.abs(got - want) <= tol * Math.max(1, Math.abs(want));
}

test('parses arithmetic with correct precedence', () => {
  assert.strictEqual(A.evaluate(A.parse('2+3*4'), {}), 14);
  assert.strictEqual(A.evaluate(A.parse('(2+3)*4'), {}), 20);
  assert.strictEqual(A.evaluate(A.parse('2^3^2'), {}), 512); // right associative
  assert.strictEqual(A.evaluate(A.parse('-3^2'), {}), -9);
  assert.strictEqual(A.evaluate(A.parse('2^-1'), {}), 0.5);
});

test('evaluates functions and constants', () => {
  assert.strictEqual(A.evaluate(A.parse('sqrt(16)'), {}), 4);
  assert.ok(close(A.evaluate(A.parse('ln(e)'), { e: Math.E }), 1));
  assert.ok(close(A.evaluate(A.parse('pi'), {}), Math.PI));
});

test('collects the variables of an expression', () => {
  const v = A.variablesIn(A.parse('a*b + c*a'));
  assert.deepStrictEqual(v.sort(), ['a', 'b', 'c']);
});

test('isolates a variable that is already on the left', () => {
  const r = A.solveFor('C = eps0*epsr*A/d', 'C', { eps0: 8.8541878128e-12, epsr: 5, A: 1.2566e-10, d: 5e-9 });
  assert.ok(r.ok);
  assert.ok(r.method === 'symbolic');
  assert.ok(close(r.value, 1.1127e-12, 1e-3));
});

test('rearranges an equation to solve for a different unknown', () => {
  const known = { eps0: 8.8541878128e-12, epsr: 5, A: 1.2566e-10, C: 1.1127e-12 };
  const d = A.solveFor('C = eps0*epsr*A/d', 'd', known);
  assert.ok(d.ok);
  assert.ok(close(d.value, 5e-9, 1e-3));

  const Aa = A.solveFor('C = eps0*epsr*A/d', 'A', Object.assign({}, known, { d: 5e-9, C: 1.1127e-12 }));
  assert.ok(Aa.ok);
  assert.ok(close(Aa.value, 1.2566e-10, 1e-3));
});

test('solves for a variable that appears in a power', () => {
  assert.ok(close(A.solveFor('x^2 = a', 'x', { a: 9 }).value, 3));
  assert.ok(close(A.solveFor('a = x^2', 'x', { a: 16 }).value, 4));
  assert.ok(close(A.solveFor('a = 2^x', 'x', { a: 1024 }).value, 10));
  assert.ok(close(A.solveFor('a = x^3', 'x', { a: 27 }).value, 3));
});

test('solves for a variable that appears in a denominator', () => {
  assert.ok(close(A.solveFor('v = q/c', 'c', { v: 2, q: 6 }).value, 3));
  assert.ok(close(A.solveFor('c = q/v', 'v', { c: 3, q: 6 }).value, 2));
});

test('solves for a variable under an invertible function', () => {
  assert.ok(close(A.solveFor('y = sqrt(x)', 'x', { y: 5 }).value, 25));
  assert.ok(close(A.solveFor('y = exp(x)', 'x', { y: Math.E }).value, 1));
});

test('reports which inputs are missing instead of guessing', () => {
  const r = A.solveFor('C = eps0*epsr*A/d', 'C', { eps0: 8.85e-12, epsr: 5 });
  assert.strictEqual(r.ok, false);
  assert.ok(/A/.test(r.error) && /d/.test(r.error));
});

test('falls back to numerical root finding when the variable repeats', () => {
  // x appears twice: x + 1/x = 5  →  x ≈ 4.7913 (positive root)
  const r = A.solveFor('x + 1/x - 5 = 0', 'x', {});
  assert.ok(r.ok);
  assert.ok(r.method === 'numeric');
  const roots = [4.791287847, 0.208712153];
  assert.ok(roots.some((v) => close(r.value, v, 1e-6)), `got ${r.value}`);
});

test('formats expressions for display', () => {
  const r = A.solveFor('C = eps0*epsr*A/d', 'd', { eps0: 1, epsr: 1, A: 1, C: 1 });
  assert.ok(r.latex.includes('\\frac'));
  assert.ok(typeof r.plain === 'string' && r.plain.length > 0);
});

test('substitutes known values into an expression', () => {
  const node = A.parse('a*b');
  const out = A.substitute(node, { a: 3, b: 4 });
  assert.strictEqual(A.evaluate(out, {}), 12);
});
