/* finalise-module.js — join a module's parts together and report what is missing.
 *
 * Usage: node scripts/finalise-module.js [--module=bio1] [--dry]
 *
 * WHY THIS EXISTS
 *
 * A module is written by many agents, each owning one file:
 *
 *     src/<id>/module.json          the module's identity and prose
 *     src/<id>/topics.json          the topic spine: id, title, priority,
 *                                   prerequisites and the source slides
 *     src/<id>/parts/theory-*.json  one theory section per topic
 *     src/<id>/parts/formulas-*.json, examples-*.json, practice-*.json
 *     src/<id>/calculators/*.js     one calculator per file
 *     src/<id>/sims/*.js            one simulation per file
 *
 * Each writer knows its own piece and nothing about the others, so the
 * cross-references between them — "this topic has these formulas, this
 * example, this calculator" — have to be derived afterwards.  Deriving them
 * by hand would be a chance to make a mistake; deriving them here is
 * mechanical and repeatable.
 *
 * So this script reads what was written and:
 *
 *   1. works out, for every topic, which formulas, worked examples,
 *      calculators, simulations and practice questions belong to it, from
 *      the `topicIds` each of those items declares;
 *   2. writes those id lists back into the topic spine, so the overview
 *      page links every topic to the material that supports it;
 *   3. reports the gaps — a topic with no theory section, a formula with no
 *      worked example, a practice question with no answer, an id that points
 *      at nothing.
 *
 * The report is the point as much as the rewrite: it is what tells the
 * orchestrator which pieces still need writing, instead of leaving a
 * half-finished module to be discovered by a failing validator.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const SHARED = path.join(SRC, '_shared');

const ALG = require(path.join(SHARED, 'js', 'algebra.js'));
const UNITS = require(path.join(SHARED, 'js', 'units.js'));
const CALC = require(path.join(SHARED, 'js', 'calculator.js'));
const SIMS = require(path.join(SHARED, 'js', 'sims.js'));

const MODULES = require('./lib/modules.js');

const argv = process.argv.slice(2);
const only = (argv.find((a) => a.startsWith('--module=')) || '').split('=')[1];
const dry = argv.includes('--dry');

const course = MODULES.readJson(MODULES.COURSE);
const moduleIds = course.modules.map((m) => m.id).filter((id) => !only || id === only);

const problems = [];
const notes = [];

function problem(where, msg) { problems.push(`${where}: ${msg}`); }

/** Load the calculators and simulations a module registers. */
function loadInteractives(dir) {
  const sandbox = {};
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.BIO = { Algebra: ALG, Units: UNITS, calculators: CALC, sims: SIMS };
  sandbox.console = console;

  const beforeCalcs = CALC.all().length;
  const beforeSims = SIMS.all().length;

  for (const file of MODULES.moduleScriptFiles(dir)) {
    const code = fs.readFileSync(file, 'utf8');
    try {
      vm.runInNewContext(code, sandbox, { filename: file });
    } catch (err) {
      problem(path.relative(ROOT, file), `does not evaluate — ${err.message}`);
    }
  }

  return {
    calcs: CALC.all().slice(beforeCalcs),
    sims: SIMS.all().slice(beforeSims)
  };
}

/** Every id an item lists as belonging to a topic. */
function topicIdsOf(item) {
  if (!item) return [];
  if (Array.isArray(item.topicIds)) return item.topicIds.filter(Boolean);
  if (item.topicId) return [item.topicId];
  if (item.topic) return [item.topic];
  return [];
}

for (const id of moduleIds) {
  const dir = path.join(SRC, id);
  if (!fs.existsSync(dir)) continue;

  const metaPath = path.join(dir, 'module.json');
  if (!fs.existsSync(metaPath)) {
    problem(id, 'module.json is missing');
    continue;
  }

  const meta = MODULES.loadMeta(dir);
  const content = MODULES.loadContent(dir);
  const { calcs, sims } = loadInteractives(dir);

  const topics = meta.topics || [];
  const topicIds = new Set(topics.map((t) => t.id));

  const formulas = content.formulas || [];
  const examples = content.examples || [];
  const theory = content.theory || [];
  const practice = (content.exam || {}).practice || [];

  /* ---- the theory sections that exist ---- */
  const theoryByTopic = new Map();
  for (const section of theory) {
    const tid = section.topicId || section.id;
    if (!tid) { problem(id, 'a theory section has no topic id'); continue; }
    theoryByTopic.set(tid, section);
  }

  /* ---- work out what belongs to each topic ---- */
  const links = new Map();
  for (const t of topics) {
    links.set(t.id, {
      formulaIds: formulas.filter((f) => topicIdsOf(f).indexOf(t.id) >= 0).map((f) => f.id),
      exampleIds: examples.filter((e) => topicIdsOf(e).indexOf(t.id) >= 0).map((e) => e.id),
      calculatorIds: calcs.filter((c) => topicIdsOf(c).indexOf(t.id) >= 0).map((c) => c.id),
      simIds: sims.filter((s) => topicIdsOf(s).indexOf(t.id) >= 0).map((s) => s.id),
      examIds: practice.filter((q) => topicIdsOf(q).indexOf(t.id) >= 0).map((q) => q.id)
    });
  }

  /* ---- check every cross-reference resolves ---- */
  const checkRefs = (label, items, idOf, refOf, refItems, refLabel) => {
    for (const item of items) {
      for (const tid of topicIdsOf(item)) {
        if (!topicIds.has(tid)) problem(id, `${label} "${idOf(item)}" points at unknown topic "${tid}"`);
      }
      for (const ref of refOf(item) || []) {
        if (!ref) continue;
        if (!refItems.some((x) => idOf(x) === ref)) {
          problem(id, `${label} "${idOf(item)}" points at unknown ${refLabel} "${ref}"`);
        }
      }
    }
  };
  checkRefs('formula', formulas, (f) => f.id, (f) => f.exampleIds || [], examples, 'example');
  checkRefs('example', examples, (e) => e.id, (e) => e.formulaIds || [], formulas, 'formula');

  for (const c of calcs) {
    if (!c.topicIds || !c.topicIds.length) {
      problem(id, `calculator "${c.id}" declares no topicIds — it will not be linked to any topic`);
    }
    for (const tid of topicIdsOf(c)) {
      if (!topicIds.has(tid)) problem(id, `calculator "${c.id}" points at unknown topic "${tid}"`);
    }
  }
  for (const s of sims) {
    if (!s.topicIds || !s.topicIds.length) {
      problem(id, `simulation "${s.id}" declares no topicIds — it will not be linked to any topic`);
    }
    for (const tid of topicIdsOf(s)) {
      if (!topicIds.has(tid)) problem(id, `simulation "${s.id}" points at unknown topic "${tid}"`);
    }
  }

  /* ---- report what is missing ---- */
  for (const t of topics) {
    if (!theoryByTopic.has(t.id)) {
      problem(id, `topic "${t.id}" has no theory section`);
    }
    const l = links.get(t.id);
    if (!l.formulaIds.length) notes.push(`${id}: topic "${t.id}" has no formula card`);
    if (!l.exampleIds.length) notes.push(`${id}: topic "${t.id}" has no worked example`);
    if (!l.examIds.length) notes.push(`${id}: topic "${t.id}" has no practice question`);
  }

  for (const f of formulas) {
    if (!f.workedExample) problem(id, `formula "${f.id}" has no worked example`);
    if (!f.variables || !f.variables.length) problem(id, `formula "${f.id}" lists no variables`);
    if (!f.assumptions || !f.assumptions.length) problem(id, `formula "${f.id}" lists no assumptions`);
  }
  for (const e of examples) {
    if (!e.steps || !e.steps.length) problem(id, `example "${e.id}" has no steps`);
    if (!e.answer) problem(id, `example "${e.id}" has no answer`);
  }
  for (const q of practice) {
    if (!q.answer && !(q.solutionSteps || []).length) {
      problem(id, `practice question "${q.id}" has neither an answer nor solution steps`);
    }
    if (!q.difficulty) notes.push(`${id}: practice question "${q.id}" has no difficulty`);
  }
  const difficulties = new Set(practice.map((q) => q.difficulty).filter(Boolean));
  for (const d of ['easy', 'medium', 'hard']) {
    if (!difficulties.has(d)) notes.push(`${id}: no practice question is marked "${d}"`);
  }

  /* ---- write the links back into the spine ---- */
  const updated = topics.map((t) => {
    const l = links.get(t.id);
    return Object.assign({}, t, {
      formulaIds: l.formulaIds,
      exampleIds: l.exampleIds,
      calculatorIds: l.calculatorIds,
      simIds: l.simIds,
      examIds: l.examIds
    });
  });

  const topicsPath = path.join(dir, 'topics.json');
  if (!dry) {
    if (fs.existsSync(topicsPath)) {
      const onDisk = MODULES.readJson(topicsPath);
      const list = Array.isArray(onDisk) ? onDisk : (onDisk.topics || []);
      const byId = new Map(updated.map((t) => [t.id, t]));
      const merged = list.map((t) => Object.assign({}, t, byId.get(t.id) || {}));
      for (const t of updated) {
        if (!merged.some((x) => x.id === t.id)) merged.push(t);
      }
      fs.writeFileSync(topicsPath, JSON.stringify(
        Array.isArray(onDisk) ? merged : Object.assign({}, onDisk, { topics: merged }),
        null, 2) + '\n');
    } else {
      const onDisk = MODULES.readJson(metaPath);
      onDisk.topics = updated;
      fs.writeFileSync(metaPath, JSON.stringify(onDisk, null, 2) + '\n');
    }
  }

  console.log(`${id}: ${topics.length} topics, ${theory.length} theory sections, ${formulas.length} formulas, ` +
    `${examples.length} examples, ${calcs.length} calculators, ${sims.length} simulations, ${practice.length} practice questions.`);
}

if (notes.length) {
  console.log(`\n${notes.length} note(s):`);
  for (const n of notes) console.log('  ! ' + n);
}

if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const p of problems) console.log('  x ' + p);
  process.exit(1);
}

console.log(dry ? '\nDry run — nothing written.' : '\nModule links written; no problems found.');
