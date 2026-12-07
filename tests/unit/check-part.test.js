/* check-part.test.js — the one-command checker the content agents use.
 *
 * The agents that write the module content used to spend most of their
 * requests checking their own work with throwaway one-liners, reading the
 * project's validator source, and listing directories.  `scripts/check-part.js`
 * replaced that with a single command whose output names the problems.  These
 * tests pin down that it says what it should, because the agents will trust
 * it and stop looking.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..', '..');
const CHECK = path.join(ROOT, 'scripts', 'check-part.js');

let tmp = null;
function tmpFile(name, content) {
  if (!tmp) tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bio-part-'));
  const file = path.join(tmp, name);
  fs.writeFileSync(file, content);
  return file;
}

/** Run the checker; never throws on a non-zero exit. */
function run(file, extra) {
  const args = [CHECK, file].concat(extra || []);
  const out = execFileSync(process.execPath, args, { encoding: 'utf8' });
  return out;
}

function runExpectFail(file, extra) {
  const args = [CHECK, file].concat(extra || []);
  try {
    execFileSync(process.execPath, args, { encoding: 'utf8' });
  } catch (e) {
    return e.stdout || '';
  }
  throw new Error('expected the checker to fail, but it succeeded');
}

test('a sound theory file passes', () => {
  const file = tmpFile('theory-good.json', JSON.stringify({
    theory: [{
      topicId: 'water',
      title: 'Water',
      blocks: [
        { type: 'p', html: 'Water is <em>polar</em>.' },
        { type: 'note', title: 'Key', variant: 'key', html: 'Polar.' },
        { type: 'equation', latex: 'E = mc^2' },
        { type: 'table', head: ['a', 'b'], rows: [['1', '2']] },
        { type: 'details', title: 'More', html: 'deeper' },
      ],
    }],
  }));
  const out = run(file, ['--module', 'bio1']);
  assert.match(out, /RESULT: OK/);
});

test('invalid JSON is reported with the line and the line itself', () => {
  const file = tmpFile('theory-broken.json', '{\n"theory": [ {"topicId": "x", ]\n}');
  const out = runExpectFail(file, ['--module', 'bio1']);
  assert.match(out, /not valid JSON/);
  assert.match(out, /line \d+/);
  assert.match(out, /the line is:/);
});

test('a hand-written formula block is refused', () => {
  const file = tmpFile('theory-forbidden.json', JSON.stringify({
    theory: [{
      topicId: 'water',
      title: 'Water',
      blocks: [{ type: 'formula', latex: 'x = 1' }],
    }],
  }));
  const out = runExpectFail(file, ['--module', 'bio1']);
  assert.match(out, /must not be written by hand/);
});

test('LaTeX that does not compile is refused', () => {
  const file = tmpFile('theory-badtex.json', JSON.stringify({
    theory: [{
      topicId: 'water',
      title: 'Water',
      blocks: [{ type: 'equation', latex: '\\frac{1}{2' }],
    }],
  }));
  const out = runExpectFail(file, ['--module', 'bio1']);
  assert.match(out, /invalid LaTeX/);
});

test('inline maths in the prose is checked too', () => {
  const file = tmpFile('theory-inline.json', JSON.stringify({
    theory: [{
      topicId: 'water',
      title: 'Water',
      blocks: [{ type: 'p', html: 'the value \\( x^2 \\) is squared' }],
    }],
  }));
  const out = run(file, ['--module', 'bio1']);
  assert.match(out, /RESULT: OK/);

  const bad = tmpFile('theory-inline-bad.json', JSON.stringify({
    theory: [{
      topicId: 'water',
      title: 'Water',
      blocks: [{ type: 'p', html: 'the value \\( \\frac{1}{ \\) is broken' }],
    }],
  }));
  const out2 = runExpectFail(bad, ['--module', 'bio1']);
  assert.match(out2, /inline maths/);
});

test('a topic id that is not a topic of the module is refused', () => {
  const file = tmpFile('theory-badtopic.json', JSON.stringify({
    theory: [{
      topicId: 'no-such-topic',
      title: 'Water',
      blocks: [{ type: 'p', html: 'x' }],
    }],
  }));
  const out = runExpectFail(file, ['--module', 'bio1']);
  assert.match(out, /not a topic of this module/);
});

test('a missing field is named', () => {
  const file = tmpFile('theory-missing.json', JSON.stringify({
    theory: [{
      topicId: 'water',
      title: 'Water',
      blocks: [{ type: 'note', title: 'Key', html: 'no variant' }],
    }],
  }));
  const out = runExpectFail(file, ['--module', 'bio1']);
  assert.match(out, /missing "variant"/);
});

test('a formula card missing a field is named', () => {
  const file = tmpFile('formulas-bad.json', JSON.stringify({
    formulas: [{ id: 'bio1-f-water-1', name: 'x' }],
  }));
  const out = runExpectFail(file, ['--module', 'bio1']);
  assert.match(out, /missing "latex"/);
  assert.match(out, /missing "variables"/);
});

test('a formula card id that does not carry the module prefix is refused', () => {
  const file = tmpFile('formulas-prefix.json', JSON.stringify({
    formulas: [{
      id: 'bio2-f-water-1',
      name: 'x', priority: 'high', latex: 'x=1', summary: 's',
      variables: [{ symbol: 'x', name: 'n', unit: 'm', description: 'd' }],
      whenToUse: 'w', recognise: ['r'],
      rearrangements: [{ for: 'x', latex: 'x=1', note: 'n' }],
      assumptions: ['a'], workedExample: { question: 'q', steps: ['s'], answer: 'a' },
      commonMistakes: ['m'], topicIds: ['water'],
    }],
  }));
  const out = runExpectFail(file, ['--module', 'bio1']);
  assert.match(out, /does not start with "bio1-"/);
});

test('a practice question without a difficulty is refused', () => {
  const file = tmpFile('practice-bad.json', JSON.stringify({
    practice: [{
      id: 'bio1-q-water-1', question: 'q', type: 'Calculation',
      answer: 'a', solutionSteps: [{ text: 't', math: 'x=1' }],
      note: 'n', topicIds: ['water'],
    }],
  }));
  const out = runExpectFail(file, ['--module', 'bio1']);
  assert.match(out, /missing "difficulty"/);
});

test('a focus item whose evidence has no number is refused', () => {
  const file = tmpFile('exam-bad.json', JSON.stringify({
    exam: {
      lede: 'l',
      focus: [{ title: 't', priority: 'high', detail: 'd', evidence: 'it is important', topicIds: ['water'] }],
      questionTypes: [{ title: 't', priority: 'high', type: 'Calculation', detail: 'd', approach: ['a'] }],
      traps: [{ title: 't', detail: 'd' }],
    },
  }));
  const out = runExpectFail(file, ['--module', 'bio1']);
  assert.match(out, /contains no number/);
});

test('a file with the wrong top-level key is refused', () => {
  const file = tmpFile('theory-wrongkey.json', JSON.stringify({ formulas: [] }));
  const out = runExpectFail(file, ['--module', 'bio1']);
  assert.match(out, /has no "theory" key/);
});

test('an unknown part kind is refused', () => {
  const file = tmpFile('nonsense-thing.json', '{}');
  const out = runExpectFail(file, ['--module', 'bio1']);
  assert.match(out, /UNKNOWN PART KIND/);
});
