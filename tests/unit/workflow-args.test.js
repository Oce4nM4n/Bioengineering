/* workflow-args.test.js — the build workflow's argument handling.
 *
 * The first run of `.work/workflows/build-bio-module.js` died on its first
 * line of real work with "list.map is not a function".  The cause was not
 * a typo in the script: the workflow runtime does not hand `args` over as
 * plain JSON.  An array of several elements arrives wrapped as
 * {"item": [...]}, an array of one element arrives as {"item": <element>},
 * and an empty array arrives as "".  A script that calls `.map` on what it
 * was given therefore crashes.
 *
 * These tests run the real script with the workflow functions stubbed out,
 * once with the arguments in that wrapped shape and once with them as
 * plain arrays, and check that both produce the same build: the same
 * modules, the same topics, and prompts that name the right topic.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const SCRIPT = path.join(ROOT, '.work', 'workflows', 'build-bio-module.js');

const SOURCE = fs.readFileSync(SCRIPT, 'utf8')
  /* The runtime hoists the export; for the test it is just a const. */
  .replace(/^export const meta/m, 'const meta');

const TOPIC = ['diffusion', 'Diffusion: Fick’s law', 'high', 'Fick’s law j = -D dc/dx.', ['s-11.md', 's-14.md']];
const TOPIC2 = ['osmosis', 'Osmosis and osmotic pressure', 'high', 'Pi = c*R*T.', ['s-08.md']];

/** Run the script with the workflow functions stubbed. */
async function run(args) {
  const calls = [];
  const logs = [];

  const agent = async (prompt, opts) => {
    calls.push({ prompt, label: opts && opts.label });
    return {
      formulaIds: [], exampleIds: [], practiceIds: [],
      calculators: [], simulations: [], note: 'stub'
    };
  };
  const parallel = async (thunks) => Promise.all(thunks.map((t) => t()));
  const pipeline = async (items, ...stages) => {
    const out = [];
    for (let i = 0; i < items.length; i++) {
      let prev = null;
      for (const stage of stages) prev = await stage(prev, items[i], i);
      out.push(prev);
    }
    return out;
  };
  const log = (m) => logs.push(String(m));
  const phase = () => {};

  /* eslint-disable no-new-func */
  const fn = new Function(
    'agent', 'parallel', 'pipeline', 'log', 'phase', 'args',
    `return (async function () {\n${SOURCE}\n})();`
  );
  const result = await fn(agent, parallel, pipeline, log, phase, args);
  return { result, calls, logs };
}

/* The runtime's encoding: every array becomes an object with one key. */
function wrap(x) {
  if (Array.isArray(x)) {
    if (x.length === 0) return '';
    if (x.length === 1) return { item: wrap(x[0]) };
    return { item: x.map(wrap) };
  }
  if (x && typeof x === 'object') {
    const out = {};
    for (const k of Object.keys(x)) out[k] = wrap(x[k]);
    return out;
  }
  return x;
}

const PLAIN = {
  modules: ['bio1'],
  theory: { bio1: [] },
  topics: { bio1: [TOPIC, TOPIC2] }
};

test('the script accepts plain arrays', async () => {
  const { result, calls, logs } = await run(PLAIN);
  assert.ok(logs.some((l) => l.includes('modules=bio1')), 'the module list should be read');
  assert.ok(logs.some((l) => l.includes('bio1: 2 topics')), 'both topics should be read');
  assert.ok(calls.length > 0, 'agents should have been launched');
  assert.ok(calls.every((c) => c.label && c.label.includes('bio1')), 'every agent should be a bio1 agent');
  assert.equal(result.modules.length, 1);
  assert.equal(result.modules[0].module, 'bio1');
  assert.equal(result.modules[0].topics, 2);
});

test('the script accepts the shape the runtime actually delivers', async () => {
  const { result, calls, logs } = await run(wrap(PLAIN));
  assert.ok(logs.some((l) => l.includes('modules=bio1')), 'the module list should be read');
  assert.ok(logs.some((l) => l.includes('bio1: 2 topics')), 'both topics should be read');
  assert.ok(calls.length > 0, 'agents should have been launched');
  assert.ok(calls.every((c) => c.label && c.label.includes('bio1')), 'every agent should be a bio1 agent');
  assert.equal(result.modules.length, 1);
  assert.equal(result.modules[0].module, 'bio1');
  assert.equal(result.modules[0].topics, 2);
});

test('both argument shapes produce the same build', async () => {
  const a = await run(PLAIN);
  const b = await run(wrap(PLAIN));
  assert.deepEqual(
    a.calls.map((c) => c.label),
    b.calls.map((c) => c.label),
    'the same agents should run either way'
  );
  assert.deepEqual(
    a.calls.map((c) => c.prompt),
    b.calls.map((c) => c.prompt),
    'the same prompts should be built either way'
  );
});

test('the theory list decides which topics get a theory agent', async () => {
  const args = { modules: ['bio1'], theory: { bio1: ['osmosis'] }, topics: { bio1: [TOPIC, TOPIC2] } };
  const { calls } = await run(wrap(args));
  const theory = calls.filter((c) => c.label.startsWith('theory:'));
  assert.equal(theory.length, 1, 'only the topic without theory should get one');
  assert.ok(theory[0].label.includes('osmosis'), 'and it should be the one that needs it');
});

test('a topic array and a topic object are read the same way', async () => {
  const asArray = { modules: ['bio1'], theory: { bio1: [] }, topics: { bio1: [TOPIC, TOPIC2] } };
  const asObject = {
    modules: ['bio1'],
    theory: { bio1: [] },
    topics: {
      bio1: [
        { id: 'diffusion', title: 'Diffusion: Fick’s law', priority: 'high', summary: 'Fick’s law j = -D dc/dx.', sources: ['s-11.md', 's-14.md'] },
        { id: 'osmosis', title: 'Osmosis and osmotic pressure', priority: 'high', summary: 'Pi = c*R*T.', sources: ['s-08.md'] }
      ]
    }
  };
  const a = await run(wrap(asArray));
  const b = await run(wrap(asObject));
  assert.deepEqual(a.calls.map((c) => c.prompt), b.calls.map((c) => c.prompt));
});

test('a prompt names the topic it is about', async () => {
  const { calls } = await run(wrap(PLAIN));
  const formulas = calls.filter((c) => c.label.startsWith('formulas:'));
  assert.ok(formulas.length > 0, 'formula agents should have run');
  assert.ok(formulas[0].prompt.includes('diffusion'), 'the prompt should name the topic');
  assert.ok(formulas[0].prompt.includes('parts/formulas-diffusion.json'), 'and the file it may write');
});

test('no prompt asks the agent to check its own work the hard way', async () => {
  /* The wasteful tools may be named, but only in the line that forbids
   * them.  A prompt that told an agent to run one would be the pathology
   * this build was restructured to remove. */
  const banned = /node -e|python3 -c|sed -n|grep -n|\bls\b|\bfind\b/;
  const { calls } = await run(wrap(PLAIN));
  for (const c of calls) {
    for (const line of c.prompt.split('\n')) {
      if (!banned.test(line)) continue;
      assert.ok(
        /do not|never/i.test(line),
        `a prompt suggests "${line.trim().slice(0, 70)}": ${c.label}`
      );
    }
  }
  /* The JSON stages must name the one checker that does the job. */
  const jsonStages = calls.filter((c) => /^(theory|formulas|examples|practice):/.test(c.label));
  assert.ok(jsonStages.length > 0);
  for (const c of jsonStages) {
    assert.ok(c.prompt.includes('scripts/check-part.js'), `a JSON prompt lacks the checker: ${c.label}`);
  }
});

test('the interactive stages name the interactive checker', async () => {
  /* The plan stage decides what gets built, so it needs both checkers. */
  const { calls } = await run(wrap(PLAIN));
  const plan = calls.find((c) => c.label.includes('interactives-plan'));
  assert.ok(plan, 'the plan agent should have run');
  assert.ok(plan.prompt.includes('scripts/check-interactive.js'), 'the plan should know the interactive checker');
});
