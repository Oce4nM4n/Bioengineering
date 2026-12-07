/* content-merge.test.js — how a module's part files come together.
 *
 * A module's prose may be written as one content.json or as a set of part
 * files under src/<id>/parts/.  Several agents write those parts at the
 * same time, so the merge has to let them share a list without one
 * overwriting another, while still refusing to lose a value.
 *
 * The rules the merge implements:
 *
 *   - list keys (theory, formulas, examples, practice) CONCATENATE, in
 *     file-name order, with content.json's own list first;
 *   - `exam` merges field by field, and its own list fields (focus,
 *     questionTypes, traps, practice) concatenate too;
 *   - a top-level `practice` list is folded into exam.practice, so the
 *     practice questions can live in their own part files;
 *   - a key that holds a single value is replaced wholesale, which is why
 *     two parts must not both define one.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const MODULES = require(path.join(__dirname, '..', '..', 'scripts', 'lib', 'modules.js'));

/* Build a throwaway module directory from a map of file name -> content. */
function makeModule(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bio-merge-'));
  for (const [name, value] of Object.entries(files)) {
    const file = path.join(dir, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, typeof value === 'string' ? value : JSON.stringify(value, null, 2));
  }
  return dir;
}

test('list keys concatenate across part files, content.json first', () => {
  const dir = makeModule({
    'content.json': {
      theory: [{ topicId: 't0' }],
      formulas: [{ id: 'f0' }],
      examples: [{ id: 'e0' }],
    },
    'parts/theory-01.json': { theory: [{ topicId: 't1' }] },
    'parts/theory-02.json': { theory: [{ topicId: 't2' }] },
    'parts/formulas-01.json': { formulas: [{ id: 'f1' }] },
  });

  const content = MODULES.loadContent(dir);
  assert.deepEqual(content.theory.map((t) => t.topicId), ['t0', 't1', 't2']);
  assert.deepEqual(content.formulas.map((f) => f.id), ['f0', 'f1']);
  assert.deepEqual(content.examples.map((e) => e.id), ['e0']);
});

test('a module with only parts and no content.json loads', () => {
  const dir = makeModule({
    'parts/theory-01.json': { theory: [{ topicId: 'only' }] },
  });

  const content = MODULES.loadContent(dir);
  assert.equal(content.theory.length, 1);
  assert.equal(content.theory[0].topicId, 'only');
});

test('exam merges field by field and its list fields concatenate', () => {
  const dir = makeModule({
    'content.json': {
      exam: {
        lede: 'the original lede',
        focus: [{ title: 'from content.json' }],
        questionTypes: [{ title: 'qt0' }],
        traps: [],
        practice: [{ id: 'q0' }],
      },
    },
    'parts/exam-01.json': {
      exam: {
        focus: [{ title: 'from part 01' }],
        traps: [{ trap: 'a trap' }],
      },
    },
    'parts/exam-02.json': {
      exam: {
        focus: [{ title: 'from part 02' }],
        questionTypes: [{ title: 'qt1' }],
      },
    },
  });

  const content = MODULES.loadContent(dir);
  assert.equal(content.exam.lede, 'the original lede');
  assert.deepEqual(content.exam.focus.map((f) => f.title), [
    'from content.json', 'from part 01', 'from part 02',
  ]);
  assert.deepEqual(content.exam.questionTypes.map((q) => q.title), ['qt0', 'qt1']);
  assert.equal(content.exam.traps.length, 1);
  assert.deepEqual(content.exam.practice.map((q) => q.id), ['q0']);
});

test('a top-level practice list is folded into exam.practice', () => {
  const dir = makeModule({
    'parts/exam-01.json': {
      exam: { lede: 'exam part', focus: [], questionTypes: [], traps: [], practice: [{ id: 'q-inline' }] },
    },
    'parts/practice-01.json': { practice: [{ id: 'q1' }] },
    'parts/practice-02.json': { practice: [{ id: 'q2' }] },
  });

  const content = MODULES.loadContent(dir);
  assert.deepEqual(content.exam.practice.map((q) => q.id), ['q-inline', 'q1', 'q2']);
  /* The accessor the generators use must find them too. */
  assert.deepEqual(MODULES.practiceOf(content).map((q) => q.id), ['q-inline', 'q1', 'q2']);
});

test('contentParts reports which keys are lists and which are single values', () => {
  const dir = makeModule({
    'parts/theory-01.json': { theory: [] },
    'parts/exam-01.json': { exam: {} },
    'parts/other-01.json': { somethingElse: 1 },
  });

  const parts = MODULES.contentParts(dir);
  const byFile = Object.fromEntries(parts.map((p) => [p.file, p]));

  assert.deepEqual(byFile['theory-01.json'].listKeys, ['theory']);
  assert.deepEqual(byFile['theory-01.json'].singleKeys, []);
  assert.deepEqual(byFile['exam-01.json'].listKeys, ['exam']);
  assert.deepEqual(byFile['other-01.json'].singleKeys, ['somethingElse']);
});

test('a single value that two parts both define is reported as a collision', () => {
  const dir = makeModule({
    'parts/a-01.json': { somethingElse: 1 },
    'parts/b-01.json': { somethingElse: 2 },
  });

  const parts = MODULES.contentParts(dir);
  const seen = new Map();
  const collisions = [];
  for (const part of parts) {
    for (const key of part.keys) {
      if (part.listKeys.includes(key)) continue;
      if (seen.has(key)) collisions.push(key);
      seen.set(key, part.file);
    }
  }
  assert.deepEqual(collisions, ['somethingElse']);
});

test('moduleScriptFiles finds the single-file form and the directory form', () => {
  const dir = makeModule({
    'calculators.js': '// one big file',
    'calculators/02-second.js': '// one calculator',
    'calculators/01-first.js': '// another calculator',
    'sims/sim-a.js': '// a simulation',
    'not-javascript.txt': '// ignored',
  });

  const files = MODULES.moduleScriptFiles(dir).map((f) => path.relative(dir, f));
  assert.deepEqual(files, [
    'calculators.js',
    path.join('calculators', '01-first.js'),
    path.join('calculators', '02-second.js'),
    path.join('sims', 'sim-a.js'),
  ]);
});

test('a topic described in both module.json and topics.json appears once', () => {
  const dir = makeModule({
    'module.json': {
      code: 'X', title: 'x',
      topics: [{ id: 'water', priority: 'high' }, { id: 'old', priority: 'low' }],
    },
    'topics.json': [
      { id: 'water', priority: 'medium', evidence: 'from the exam list' },
      { id: 'new', priority: 'low' },
    ],
  });

  const meta = MODULES.loadMeta(dir);
  assert.deepEqual(meta.topics.map((t) => t.id), ['water', 'old', 'new']);
  /* The later file wins for the definition, but the topic keeps its place. */
  assert.equal(meta.topics[0].priority, 'medium');
  assert.equal(meta.topics[0].evidence, 'from the exam list');
});

test('a module with only module.json keeps its own topics', () => {
  const dir = makeModule({
    'module.json': { code: 'X', title: 'x', topics: [{ id: 'only' }] },
  });

  const meta = MODULES.loadMeta(dir);
  assert.deepEqual(meta.topics.map((t) => t.id), ['only']);
});
