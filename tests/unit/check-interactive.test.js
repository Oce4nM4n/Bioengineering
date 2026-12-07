/* check-interactive.test.js — the checker the calculator and simulation
 * agents use to verify their own work.
 *
 * The spec this project is built to says the calculators must be "genuinely
 * functional … no hardcoded example results" and the simulations must have
 * "no decorative controls: every slider must move a number that appears in
 * the output".  Those are mechanical facts, so the checker that enforces
 * them is pinned down here: the agents will trust it and stop looking.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..', '..');
const CHECK = path.join(ROOT, 'scripts', 'check-interactive.js');

let tmp = null;
function tmpFile(name, content) {
  if (!tmp) tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bio-inter-'));
  const file = path.join(tmp, name);
  fs.writeFileSync(file, content);
  return file;
}

function run(file) {
  return execFileSync(process.execPath, [CHECK, file], { encoding: 'utf8' });
}

function runExpectFail(file) {
  try {
    execFileSync(process.execPath, [CHECK, file], { encoding: 'utf8' });
  } catch (e) {
    return e.stdout || '';
  }
  throw new Error('expected the checker to fail, but it succeeded');
}

const GOOD_CALC = `
(function (root) {
  'use strict';
  var BIO = root.BIO;
  BIO.calculators.register({
    id: 'x-time', name: 'Diffusion time', topic: 'Diffusion', topicIds: ['diffusion'],
    description: 'How long a molecule takes to cross a distance.',
    variables: {
      x: { label: 'Distance', unit: 'm', display: 'um', symbol: 'x', desc: 'How far.' },
      D: { label: 'Diffusion coefficient', unit: 'm2/s', display: 'm2/s', symbol: 'D', desc: 'How fast.' },
      t: { label: 'Time', unit: 's', display: 's', symbol: 't', desc: 'How long.' }
    },
    constants: {},
    equations: [
      { expr: 't = x^2/(2*D)', label: 'Diffusion time' }
    ],
    defaultTarget: 't',
    examples: [
      { title: 'one micrometre', inputs: { x: 1e-6, D: 1e-12 }, target: 't', note: 'x' }
    ],
    notes: '<p>Because the time grows as the square of the distance.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
`;

test('a sound calculator passes', () => {
  const file = tmpFile('calc-good.js', GOOD_CALC);
  assert.match(run(file), /RESULT: OK/);
});

test('an example that does not solve is reported', () => {
  const file = tmpFile('calc-unsolvable.js', GOOD_CALC.replace(
    "inputs: { x: 1e-6, D: 1e-12 }, target: 't'",
    "inputs: { x: 1e-6 }, target: 't'"
  ));
  const out = runExpectFail(file);
  assert.match(out, /does not solve/);
});

test('a symbol declared as both a variable and a constant is reported', () => {
  const file = tmpFile('calc-dup.js', GOOD_CALC.replace(
    'constants: {},',
    'constants: { D: 1e-12 },'
  ));
  const out = runExpectFail(file);
  assert.match(out, /declared as both a variable and a constant/);
});

test('a symbol the equations use but never declare is reported', () => {
  const file = tmpFile('calc-undeclared.js', GOOD_CALC.replace(
    "expr: 't = x^2/(2*D)'",
    "expr: 't = x^2/(2*D*k)'"
  ));
  const out = runExpectFail(file);
  assert.match(out, /neither a variable nor a constant/);
});

test('a file that does not load is reported', () => {
  const file = tmpFile('calc-broken.js', 'this is not javascript(');
  const out = runExpectFail(file);
  assert.match(out, /did not load/);
});

const GOOD_SIM = `
(function (root) {
  'use strict';
  var BIO = root.BIO;
  BIO.sims.register({
    id: 'x-sim', name: 'A scaling law', topic: 'Diffusion', topicIds: ['diffusion'],
    description: 'Time against distance.',
    model: '<p>Time is proportional to the square of the distance.</p>',
    params: [
      { id: 'x', label: 'Distance', symbol: 'x', min: 1, max: 10, step: 1, value: 2, unit: 'm', description: 'How far.' },
      { id: 'D', label: 'Coefficient', symbol: 'D', min: 1, max: 10, step: 1, value: 2, unit: 'm2/s', description: 'How fast.' }
    ],
    compute: function (p) {
      var pts = [];
      for (var i = 1; i <= 5; i++) pts.push([i, p.x * p.x * i / p.D]);
      return {
        scalars: [{ label: 'Time', value: p.x * p.x / p.D, unit: 's', formula: 'x^2/D' }],
        plots: [{ title: 'Time', xLabel: 'n', yLabel: 't', series: [{ label: 't', points: pts, color: '#0e7490' }] }]
      };
    },
    observations: ['The curve is quadratic.'],
    conclusions: ['Time grows with the square of the distance.']
  });
})(typeof window !== 'undefined' ? window : globalThis);
`;

test('a sound simulation passes', () => {
  const file = tmpFile('sim-good.js', GOOD_SIM);
  assert.match(run(file), /RESULT: OK/);
});

test('a series with one point is reported', () => {
  const file = tmpFile('sim-onepoint.js', GOOD_SIM.replace(
    'for (var i = 1; i <= 5; i++)',
    'for (var i = 1; i <= 1; i++)'
  ));
  const out = runExpectFail(file);
  assert.match(out, /at least two/);
});

test('a parameter that changes nothing is reported as decorative', () => {
  /* D is left out of the model entirely, so moving its slider changes
   * neither the readout nor the curve. */
  const file = tmpFile('sim-decorative.js', GOOD_SIM
    .replace('p.x * p.x * i / p.D', 'p.x * p.x * i')
    .replace('value: p.x * p.x / p.D', 'value: p.x * p.x'));
  const out = runExpectFail(file);
  assert.match(out, /decorative/);
});

test('a default value outside the range is reported', () => {
  const file = tmpFile('sim-range.js', GOOD_SIM.replace(
    'min: 1, max: 10, step: 1, value: 2, unit: \'m\'',
    'min: 1, max: 10, step: 1, value: 99, unit: \'m\''
  ));
  const out = runExpectFail(file);
  assert.match(out, /outside the range/);
});

test('a compute that throws is reported', () => {
  const file = tmpFile('sim-throws.js', GOOD_SIM.replace(
    'var pts = [];',
    'throw new Error("boom"); var pts = [];'
  ));
  const out = runExpectFail(file);
  assert.match(out, /compute\(\) threw/);
});
