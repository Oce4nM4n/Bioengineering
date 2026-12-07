/* Unit tests for the unit system. */
const test = require('node:test');
const assert = require('node:assert');
const U = require('../../src/_shared/js/units.js');

function close(got, want, tol = 1e-9) {
  return Math.abs(got - want) <= tol * Math.max(1, Math.abs(want));
}

test('converts within a dimension', () => {
  assert.ok(close(U.convert(5, 'nm', 'm'), 5e-9));
  assert.ok(close(U.convert(1, 'L', 'm3'), 1e-3));
  assert.ok(close(U.convert(1, 'mM', 'M'), 1e-3));
  assert.ok(close(U.convert(1, 'kcal', 'J'), 4184));
  assert.ok(close(U.convert(1, 'µL', 'm3'), 1e-9));
  assert.ok(close(U.convert(1, 'kDa', 'g/mol'), 1000));
});

test('refuses to convert across dimensions', () => {
  assert.throws(() => U.convert(1, 'm', 's'), /Cannot convert/);
});

test('handles affine temperature units', () => {
  assert.ok(close(U.convert(0, '°C', 'K'), 273.15));
  assert.ok(close(U.convert(25, '°C', 'K'), 298.15));
  assert.ok(close(U.convert(273.15, 'K', '°C'), 0));
  assert.ok(close(U.convert(32, '°F', '°C'), 0, 1e-6));
});

test('parses user input with an explicit unit', () => {
  const r = U.parseInput('5 nm', 'm', 'nm');
  assert.ok(close(r.value, 5e-9));
  const r2 = U.parseInput('1.5 mM', 'M', 'M');
  assert.ok(close(r2.value, 1.5e-3));
  const r3 = U.parseInput('25 degC', 'K');
  assert.ok(close(r3.value, 298.15));
});

test('interprets a bare number in the display unit', () => {
  const r = U.parseInput('5', 'm', 'nm');
  assert.ok(close(r.value, 5e-9));
  const r2 = U.parseInput('5', 'm', 'm');
  assert.ok(close(r2.value, 5));
});

test('rejects a unit of the wrong dimension', () => {
  assert.throws(() => U.parseInput('5 s', 'm', 'nm'), /Expected a quantity/);
  assert.throws(() => U.parseInput('abc', 'm', 'nm'), /not a number/);
});

test('formats values with sensible precision', () => {
  // format(value, unit): value is in base units, unit is what to show it in.
  assert.strictEqual(U.format(0, 'pF'), '0 pF');
  assert.ok(U.format(1.1127e-12, 'pF').startsWith('1.113'));
  assert.strictEqual(U.format(1e-9, 'm'), '1.00×10⁻⁹ m');
});

test('formatIn converts from the unit the value is expressed in', () => {
  assert.strictEqual(U.formatIn(2.7816e-12, 'F', 'pF'), '2.782 pF');
  assert.strictEqual(U.formatIn(0, 'F', 'pF'), '0 pF');
  // Values of 1e5 or more are shown in scientific notation.
  assert.strictEqual(U.formatIn(150, 'mM', 'µM'), '1.50×10⁵ µM');
});

test('formatIn is correct when the source unit is not the dimension base', () => {
  // Molarity base is mol/m^3; "M" has a factor of 1000.  A value expressed in
  // M must not be shown as if it were already in mol/m^3.
  assert.strictEqual(U.formatIn(1, 'M', 'mM'), '1000 mM');
  assert.strictEqual(U.formatIn(5409.4, 'mol/m³', 'mol/L'), '5.409 mol/L');
  assert.strictEqual(U.formatIn(5.409, 'mol/L', 'M'), '5.409 M');
});

test('formatIn handles affine temperature units', () => {
  assert.strictEqual(U.formatIn(298.15, 'K', '°C'), '25 °C');
  assert.strictEqual(U.formatIn(25, '°C', 'K'), '298.15 K');
});
