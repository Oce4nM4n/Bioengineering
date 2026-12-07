/* set-priorities.test.js — the priority correction must touch nothing but
 * the priority.
 *
 * The topic spine is the file the overview page, the knowledge map and the
 * project manifest all read.  A correction that rewrote a title or dropped
 * an evidence sentence would quietly change what the site claims about the
 * exam, so the guarantee under test is narrow and exact: the priority of the
 * named topic changes, and every other field of every other topic is
 * unchanged.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const { applyDecisions } = require(path.join(__dirname, '..', '..', 'scripts', 'set-priorities.js'));

function makeTree(topics) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'bio-prio-'));
  const dir = path.join(root, 'src', 'bioX');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'topics.json'), JSON.stringify(topics, null, 2) + '\n');
  return root;
}

const SPINE = [
  {
    id: 'alpha',
    title: 'Alpha',
    priority: 'high',
    summary: 'The first topic.',
    prerequisites: ['beta'],
    sources: ['s-01.md'],
    absorbs: ['Something'],
    evidence: '3 exam-list questions (Q1, Q2, Q3).',
    formulaIds: ['f-alpha'],
  },
  {
    id: 'beta',
    title: 'Beta',
    priority: 'medium',
    summary: 'The second topic.',
    evidence: '1 exam-list question (Q4).',
  },
];

test('a correction changes the named topic\'s priority and nothing else', () => {
  const root = makeTree(SPINE);
  const before = JSON.parse(fs.readFileSync(path.join(root, 'src', 'bioX', 'topics.json'), 'utf8'));

  const out = applyDecisions(root, [
    { module: 'bioX', topic: 'alpha', from: 'high', to: 'medium', reason: 'its evidence names one question' },
  ]);

  assert.equal(out.applied, 1);
  assert.equal(out.skipped, 0);

  const after = JSON.parse(fs.readFileSync(path.join(root, 'src', 'bioX', 'topics.json'), 'utf8'));

  /* The corrected topic: only its priority differs. */
  assert.equal(after[0].priority, 'medium');
  const { priority: _p, ...beforeAlpha } = before[0];
  const { priority: _q, ...afterAlpha } = after[0];
  assert.deepEqual(afterAlpha, beforeAlpha);

  /* The untouched topic is byte-identical. */
  assert.deepEqual(after[1], before[1]);

  /* The order of the topics has not changed. */
  assert.deepEqual(after.map((t) => t.id), before.map((t) => t.id));
});

test('a decision whose "from" does not match the spine is skipped, not forced', () => {
  const root = makeTree(SPINE);
  const out = applyDecisions(root, [
    { module: 'bioX', topic: 'alpha', from: 'low', to: 'medium' },
  ]);

  assert.equal(out.applied, 0);
  assert.equal(out.skipped, 1);

  const after = JSON.parse(fs.readFileSync(path.join(root, 'src', 'bioX', 'topics.json'), 'utf8'));
  assert.equal(after[0].priority, 'high', 'the priority must not be changed when the decision does not fit');
});

test('a decision naming a topic that does not exist is skipped and reported', () => {
  const root = makeTree(SPINE);
  const out = applyDecisions(root, [
    { module: 'bioX', topic: 'gamma', from: 'high', to: 'low' },
  ]);

  assert.equal(out.applied, 0);
  assert.equal(out.skipped, 1);
  assert.match(out.lines.join('\n'), /gamma/);
});

test('a dry run reports what it would do and writes nothing', () => {
  const root = makeTree(SPINE);
  const file = path.join(root, 'src', 'bioX', 'topics.json');
  const before = fs.readFileSync(file, 'utf8');

  const out = applyDecisions(root, [
    { module: 'bioX', topic: 'alpha', from: 'high', to: 'medium' },
  ], { dry: true });

  assert.equal(out.applied, 1);
  assert.equal(fs.readFileSync(file, 'utf8'), before, 'a dry run must not write');
});

test('a module with no spine is reported rather than silently ignored', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'bio-prio-'));
  fs.mkdirSync(path.join(root, 'src'), { recursive: true });

  const out = applyDecisions(root, [
    { module: 'bioMissing', topic: 'alpha', from: 'high', to: 'low' },
  ]);

  assert.equal(out.applied, 0);
  assert.equal(out.skipped, 1);
  assert.match(out.lines.join('\n'), /no topics\.json/);
});

test('a spine stored as {topics:[...]} keeps its wrapper', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'bio-prio-'));
  const dir = path.join(root, 'src', 'bioY');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'topics.json'), JSON.stringify({
    module: 'bioY',
    topics: SPINE,
  }, null, 2) + '\n');

  applyDecisions(root, [{ module: 'bioY', topic: 'beta', from: 'medium', to: 'high' }]);

  const after = JSON.parse(fs.readFileSync(path.join(dir, 'topics.json'), 'utf8'));
  assert.equal(after.module, 'bioY');
  assert.equal(after.topics.length, 2);
  assert.equal(after.topics[1].priority, 'high');
});
