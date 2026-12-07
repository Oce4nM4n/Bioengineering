'use strict';
/* workflow-skip.test.js — the build script must not redo work that is
 * already on disk, and it must still know the ids that the skipped stage
 * produced.
 *
 * The reason this test exists: a launch once handed the workflow runtime
 * arguments that had already been encoded, so they were encoded a second
 * time and two of the six modules ran on two topics instead of ten.  The
 * fix was to keep the arguments short and to read the topic spine from the
 * module's own file.  These tests pin both behaviours down:
 *
 *   - a stage whose part file is on disk is skipped, and the ids it
 *     produced travel on to the next stage;
 *   - when the topics are not in the arguments, the script reads them from
 *     the spine file, through an agent, and works on those.
 */

const fs = require('fs');
const path = require('path');
const test = require('node:test');
const assert = require('node:assert');

const ROOT = path.join(__dirname, '..', '..');
const SCRIPT = path.join(ROOT, '.work', 'workflows', 'build-bio-module.js');

const SOURCE = fs.readFileSync(SCRIPT, 'utf8').replace(/^export const meta/m, 'const meta');

function makeRunner() {
  const labels = [];
  const prompts = [];
  const logs = [];

  async function agent(prompt, opts) {
    const label = (opts && opts.label) || '';
    labels.push(label);
    prompts.push({ label, prompt: String(prompt) });
    if (label.startsWith('spine:')) {
      return {
        topics: [
          { id: 'spine-one', title: 'Spine one', priority: 'high', summary: 'first', sources: ['s-1.md'] },
          { id: 'spine-two', title: 'Spine two', priority: 'medium', summary: 'second', sources: ['s-2.md'] }
        ]
      };
    }
    return { formulaIds: ['f-new'], exampleIds: ['e-new'], practiceIds: ['q-new'] };
  }

  async function parallel(thunks) {
    const out = [];
    for (const thunk of thunks) {
      try { out.push(await thunk()); } catch (e) { out.push(null); }
    }
    return out;
  }

  async function pipeline(items, ...stages) {
    const out = [];
    for (const item of items) {
      let prev;
      for (const stage of stages) {
        try { prev = await stage(prev, item); } catch (e) { prev = null; break; }
      }
      out.push(prev);
    }
    return out;
  }

  const fn = new Function(
    'agent', 'parallel', 'pipeline', 'log', 'phase', 'args', 'budget',
    `return (async function () {\n${SOURCE}\n})();`
  );

  return {
    labels,
    prompts,
    logs,
    run: (args) => fn(agent, parallel, pipeline, (m) => logs.push(m), () => {}, args,
      { remaining: () => Infinity, spent: () => 0, total: null })
  };
}

test('a stage that is already on disk is not run again', async () => {
  const runner = makeRunner();
  await runner.run({
    modules: ['bio1'],
    topics: {
      bio1: [
        { id: 'done-topic', title: 'Done', priority: 'high', summary: 's', sources: [] },
        { id: 'todo-topic', title: 'To do', priority: 'low', summary: 's', sources: [] }
      ]
    },
    theory: { bio1: [] },
    skip: {
      bio1: [
        'formulas:done-topic|f-done-1,f-done-2',
        'examples:done-topic|e-done-1',
        'practice:done-topic|q-done-1'
      ]
    }
  });

  assert.ok(
    runner.labels.indexOf('formulas:bio1:done-topic') === -1,
    'the formulas stage for a topic on disk was run again'
  );
  assert.ok(
    runner.labels.indexOf('examples:bio1:done-topic') === -1,
    'the examples stage for a topic on disk was run again'
  );
  assert.ok(
    runner.labels.indexOf('practice:bio1:done-topic') === -1,
    'the practice stage for a topic on disk was run again'
  );

  assert.ok(
    runner.labels.indexOf('formulas:bio1:todo-topic') !== -1,
    'the formulas stage for a topic not on disk was skipped'
  );
  assert.ok(
    runner.labels.indexOf('examples:bio1:todo-topic') !== -1,
    'the examples stage for a topic not on disk was skipped'
  );
  assert.ok(
    runner.labels.indexOf('practice:bio1:todo-topic') !== -1,
    'the practice stage for a topic not on disk was skipped'
  );
});

test('a skipped stage still hands its ids to the stage after it', async () => {
  const runner = makeRunner();
  await runner.run({
    modules: ['bio1'],
    topics: {
      bio1: [
        { id: 'done-topic', title: 'Done', priority: 'high', summary: 's', sources: [] }
      ]
    },
    theory: { bio1: [] },
    skip: {
      bio1: ['formulas:done-topic|f-done-1,f-done-2']
    }
  });

  const exampleCall = runner.prompts.find((p) => p.label === 'examples:bio1:done-topic');
  assert.ok(exampleCall, 'the examples stage did not run');
  assert.ok(
    exampleCall.prompt.indexOf('f-done-1') !== -1 &&
      exampleCall.prompt.indexOf('f-done-2') !== -1,
    'the examples stage did not receive the formula ids of the skipped stage'
  );
});

test('the topics are read from the spine file when the arguments do not carry them', async () => {
  const runner = makeRunner();
  await runner.run({
    modules: ['bio1'],
    spine: { bio1: '/some/where/src/bio1/topics.json' },
    theory: { bio1: [] },
    skip: { bio1: [] }
  });

  const spineCall = runner.prompts.find((p) => p.label === 'spine:bio1');
  assert.ok(spineCall, 'the script did not ask for the spine');
  assert.ok(
    spineCall.prompt.indexOf('/some/where/src/bio1/topics.json') !== -1,
    'the spine request did not name the file to read'
  );

  assert.ok(
    runner.labels.indexOf('formulas:bio1:spine-one') !== -1 &&
      runner.labels.indexOf('formulas:bio1:spine-two') !== -1,
    'the topics read from the spine did not reach the pipeline'
  );
});

test('the topics in the arguments are used as they are', async () => {
  const runner = makeRunner();
  await runner.run({
    modules: ['bio1'],
    topics: {
      bio1: [
        { id: 'given-topic', title: 'Given', priority: 'high', summary: 's', sources: [] }
      ]
    },
    theory: { bio1: [] },
    skip: { bio1: [] }
  });

  assert.ok(
    runner.labels.indexOf('spine:bio1') === -1,
    'the spine was read even though the arguments carried the topics'
  );
  assert.ok(
    runner.labels.indexOf('formulas:bio1:given-topic') !== -1,
    'the topic from the arguments did not reach the pipeline'
  );
});
