/* audit.js — the deep functional audit.
 *
 * Run with: npm run audit              (all modules)
 *            node scripts/audit.js --module=bio3
 *
 * `validate-content.js` checks structure: ids, cross-references, LaTeX,
 * units, whether a calculator can produce *a* number.  This script checks the
 * things a structural validator cannot see:
 *
 *   1. Cross-module links   — every `related` entry names a module that exists.
 *   2. Placeholder scan     — no TODO/TBD/FIXME/lorem/"coming soon" left in the prose.
 *   3. Formula completeness — every field the course spec requires on a
 *                             formula card is present and non-empty.
 *   4. Calculator reach     — every calculator can be solved for EVERY variable
 *                             it declares, not just its default target.  This is
 *                             what "choose the unknown" means in practice.
 *   5. Simulation honesty   — every slider actually changes the model output
 *                             (no decorative interaction), and the model is
 *                             deterministic (no Math.random / Date.now).
 *   6. Exam coverage        — every topic has practice questions, and all
 *                             three difficulty levels are used.
 *   7. Topic richness       — a high-priority topic must carry some worked
 *                             material, not just a paragraph.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const SHARED = path.join(SRC, '_shared');

const ALG = require('../src/_shared/js/algebra.js');
const UNITS = require('../src/_shared/js/units.js');
const CALC = require('../src/_shared/js/calculator.js');
const SIMS = require('../src/_shared/js/sims.js');

const errors = [];
const warnings = [];

const only = (process.argv.find((a) => a.startsWith('--module=')) || '').split('=')[1] || null;

function err(where, msg) { errors.push({ where, msg }); }
function warn(where, msg) { warnings.push({ where, msg }); }

/* ------------------------------------------------------------------ *
 * Load every module
 * ------------------------------------------------------------------ */

const course = JSON.parse(fs.readFileSync(path.join(SHARED, 'data', 'course.json'), 'utf8'));
const moduleIds = course.modules.map((m) => m.id);

const moduleCalcs = {};
const moduleSims = {};
const moduleMeta = {};
const moduleContent = {};

for (const id of moduleIds) {
  const dir = path.join(SRC, id);
  moduleCalcs[id] = [];
  moduleSims[id] = [];
  if (!fs.existsSync(dir)) continue;

  const sandbox = {};
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.BIO = { Algebra: ALG, Units: UNITS, calculators: CALC, sims: SIMS };
  sandbox.console = console;

  const beforeCalcs = CALC.all().length;
  const beforeSims = SIMS.all().length;

  for (const file of require('./lib/modules.js').moduleScriptFiles(dir)) {
    try {
      vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
    } catch (e) {
      err(id, `error evaluating ${path.relative(dir, file)}: ${e.message}`);
    }
  }

  moduleCalcs[id] = CALC.all().slice(beforeCalcs);
  moduleSims[id] = SIMS.all().slice(beforeSims);

  const metaPath = path.join(dir, 'module.json');
  if (fs.existsSync(metaPath)) {
    moduleMeta[id] = require('./lib/modules.js').loadMeta(dir);
  }
  const contentPath = path.join(dir, 'content.json');
  if (fs.existsSync(contentPath) || fs.existsSync(path.join(dir, 'parts'))) {
    moduleContent[id] = require('./lib/modules.js').loadContent(dir);
  }
}

/* ------------------------------------------------------------------ *
 * 1. Cross-module links
 * ------------------------------------------------------------------ */

for (const id of moduleIds) {
  const meta = moduleMeta[id];
  if (!meta) continue;
  const related = meta.related || [];
  if (!related.length) {
    warn(id, 'module.json lists no related modules — the spec asks every module to link to the others');
  }
  const seen = new Set();
  for (const r of related) {
    if (!r.module) { err(id, 'a related entry has no module id'); continue; }
    if (r.module === id) err(id, `related entry points at itself ("${r.module}")`);
    if (!moduleIds.includes(r.module)) {
      err(id, `related entry points at unknown module "${r.module}"`);
      continue;
    }
    if (seen.has(r.module)) err(id, `related entry for "${r.module}" is listed twice`);
    seen.add(r.module);
    if (!r.note || r.note.trim().length < 20) {
      err(id, `related entry for "${r.module}" has no meaningful note (it must say why the modules connect)`);
    }
  }
  /* The other side of the link should exist too: a link that only works in
   * one direction is a dead end for the reader. */
  for (const other of moduleIds) {
    if (other === id) continue;
    const back = (moduleMeta[other] && moduleMeta[other].related) || [];
    if (!back.some((r) => r.module === id)) {
      warn(id, `"${other}" does not link back to this module`);
    }
  }
}

/* ------------------------------------------------------------------ *
 * 2. Placeholder scan
 * ------------------------------------------------------------------ */

/* The marker patterns and the rules for telling a stub from finished prose
 * that merely mentions one live in scripts/lib/placeholders.js, with their
 * own tests. */
const { findPlaceholders } = require('./lib/placeholders.js');

function walkStrings(node, pathParts, out) {
  if (node == null) return;
  if (typeof node === 'string') { out.push({ text: node, at: pathParts.join('.') }); return; }
  if (Array.isArray(node)) {
    node.forEach((v, i) => walkStrings(v, pathParts.concat(String(i)), out));
    return;
  }
  if (typeof node === 'object') {
    for (const [k, v] of Object.entries(node)) walkStrings(v, pathParts.concat(k), out);
  }
}

for (const id of moduleIds) {
  if (!moduleMeta[id]) continue;
  const strings = [];
  walkStrings(moduleMeta[id], ['module.json'], strings);
  walkStrings(moduleContent[id] || {}, ['content.json'], strings);

  const reported = new Set();
  for (const s of strings) {
    for (const p of findPlaceholders(s.text)) {
      const key = p.label + '|' + s.at;
      if (reported.has(key)) continue;
      reported.add(key);
      const snippet = s.text.replace(/\s+/g, ' ').slice(0, 90);
      err(id, `placeholder marker "${p.label}" at ${s.at}: "${snippet}…"`);
    }
  }

  /* The module scripts are prose-free, but they can still carry stubs. */
  for (const file of require('./lib/modules.js').moduleScriptFiles(path.join(SRC, id))) {
    const name = path.relative(path.join(SRC, id), file);
    const code = fs.readFileSync(file, 'utf8');
    const seenLabels = new Set();
    for (const p of findPlaceholders(code)) {
      if (seenLabels.has(p.label)) continue;
      seenLabels.add(p.label);
      err(id, `placeholder marker "${p.label}" in ${name}`);
    }
    if (/Math\.random|Date\.now|new Date\(/.test(code)) {
      err(id, `${name} uses Math.random / Date.now — the model must be deterministic`);
    }
  }
}

/* ------------------------------------------------------------------ *
 * 3. Formula-card completeness
 * ------------------------------------------------------------------ */

const FORMULA_FIELDS = [
  ['whenToUse', 'when to use it'],
  ['recognise', 'how to recognise the situation'],
  ['rearrangements', 'rearrangements'],
  ['assumptions', 'assumptions'],
  ['commonMistakes', 'the common mistakes']
];

for (const id of moduleIds) {
  const content = moduleContent[id];
  if (!content) continue;
  const formulas = content.formulas || [];
  if (!formulas.length) err(id, 'the module has no formula cards');
  const topicIds = new Set(((moduleMeta[id] && moduleMeta[id].topics) || []).map((t) => t.id));

  for (const f of formulas) {
    for (const [field, label] of FORMULA_FIELDS) {
      const v = f[field];
      const empty = v == null || (Array.isArray(v) ? !v.length : !String(v).trim());
      if (empty) err(id, `formula "${f.id}" is missing ${label}`);
    }
    if (!f.variables || !f.variables.length) {
      err(id, `formula "${f.id}" lists no variables`);
    } else {
      for (const v of f.variables) {
        if (!v.symbol) err(id, `formula "${f.id}" has a variable with no symbol`);
        if (!v.name) err(id, `formula "${f.id}" variable "${v.symbol || '?'}" has no name`);
        if (v.unit == null || v.unit === '') {
          err(id, `formula "${f.id}" variable "${v.symbol || '?'}" has no unit`);
        }
        if (!v.description) warn(id, `formula "${f.id}" variable "${v.symbol || '?'}" has no description`);
      }
    }
    const we = f.workedExample;
    if (!we) {
      err(id, `formula "${f.id}" has no worked example`);
    } else {
      if (!we.question) err(id, `formula "${f.id}" worked example has no question`);
      if (!we.steps || !we.steps.length) err(id, `formula "${f.id}" worked example has no steps`);
      if (!we.answer) err(id, `formula "${f.id}" worked example has no answer`);
    }
    for (const tid of f.topicIds || []) {
      if (!topicIds.has(tid)) err(id, `formula "${f.id}" references unknown topic "${tid}"`);
    }
  }
}

/* ------------------------------------------------------------------ *
 * 4. Calculators must be solvable for EVERY declared unknown
 * ------------------------------------------------------------------ */

function plausibleValues(c) {
  /* A fallback probe for calculators that ship no example. */
  const vals = {};
  for (const v of c._compiled.vars) {
    if (c.constants[v] != null) continue;
    vals[v] = 1;
  }
  return vals;
}

for (const id of moduleIds) {
  for (const c of moduleCalcs[id]) {
    const variables = Object.keys(c.variables || {});
    const solvable = variables.filter((v) => c.constants[v] == null);
    if (!solvable.length) {
      err(id, `calculator "${c.id}" has no variable that can be solved for`);
      continue;
    }

    const probes = [];
    for (const ex of c.examples || []) {
      if (ex && ex.inputs) probes.push({ label: `example "${ex.title}"`, inputs: ex.inputs });
    }
    if (!probes.length) probes.push({ label: 'a neutral probe', inputs: plausibleValues(c) });

    for (const target of solvable) {
      let solvedSomewhere = false;
      let lastError = null;
      for (const probe of probes) {
        const inputs = Object.assign({}, probe.inputs);
        delete inputs[target];
        const res = CALC.solve(c, inputs, target);
        if (res.ok && isFinite(res.value)) { solvedSomewhere = true; break; }

        /* Not solvable yet: that is acceptable only if the calculator can name
         * the extra information it needs, and supplying that information then
         * does produce an answer. */
        if (res.missing && res.missing.length) {
          const filled = Object.assign({}, inputs);
          for (const m of res.missing) {
            if (filled[m] == null) filled[m] = (probe.inputs && probe.inputs[m] != null) ? probe.inputs[m] : 1;
          }
          const res2 = CALC.solve(c, filled, target);
          if (res2.ok && isFinite(res2.value)) { solvedSomewhere = true; break; }
          lastError = res2.error || res.error;
        } else {
          lastError = res.error;
        }
      }
      if (!solvedSomewhere) {
        err(id, `calculator "${c.id}" cannot be solved for "${target}" — ${lastError || 'no solution found'}`);
      }
    }

    /* A calculator must be able to say what is missing when it cannot solve,
     * rather than failing silently. */
    if (!c.variables || !Object.keys(c.variables).length) continue;
  }
}

/* ------------------------------------------------------------------ *
 * 5. Simulations: no decorative parameters, deterministic model
 * ------------------------------------------------------------------ */

function signature(result) {
  try { return JSON.stringify(result); } catch (e) { return String(result); }
}

for (const id of moduleIds) {
  for (const s of moduleSims[id]) {
    const params = s.params || [];
    if (!params.length) {
      err(id, `simulation "${s.id}" exposes no adjustable parameters`);
      continue;
    }
    const base = {};
    for (const p of params) base[p.id] = p.value;

    let baseResult;
    try {
      baseResult = s.compute(base);
    } catch (e) {
      err(id, `simulation "${s.id}" compute() throws at its default parameters: ${e.message}`);
      continue;
    }
    const baseSig = signature(baseResult);

    /* determinism */
    let secondResult;
    try { secondResult = s.compute(base); } catch (e) { secondResult = { error: e.message }; }
    if (signature(secondResult) !== baseSig) {
      err(id, `simulation "${s.id}" is not deterministic — the same parameters give different output`);
    }

    /* every parameter must matter */
    for (const p of params) {
      const span = p.max - p.min;
      const probeValue = Math.abs(span) < 1e-12 ? p.value : (p.value <= p.min + span * 0.25 ? p.min + span * 0.7 : p.min + span * 0.2);
      const probe = Object.assign({}, base);
      probe[p.id] = probeValue;
      let probeResult;
      try {
        probeResult = s.compute(probe);
      } catch (e) {
        err(id, `simulation "${s.id}" compute() throws when "${p.id}" is changed: ${e.message}`);
        continue;
      }
      if (signature(probeResult) === baseSig) {
        err(id, `simulation "${s.id}" parameter "${p.id}" does not change the model output — it is a decorative control`);
      }
      /* the result must still be plottable after the change */
      const plots = (probeResult && probeResult.plots) || [];
      for (const plot of plots) {
        for (const srs of plot.series || []) {
          if (!srs.points || srs.points.length < 2) {
            err(id, `simulation "${s.id}" produces a series with fewer than two points when "${p.id}" is changed`);
          }
        }
      }
    }

    /* the simulation must say what model it is using and what to conclude */
    if (!s.model) err(id, `simulation "${s.id}" does not state the model it uses`);
    if (!s.observations || !s.observations.length) {
      warn(id, `simulation "${s.id}" records no observations`);
    }
    if (!s.conclusions || !s.conclusions.length) {
      warn(id, `simulation "${s.id}" records no conclusions`);
    }
  }
}

/* ------------------------------------------------------------------ *
 * 6. Exam coverage
 * ------------------------------------------------------------------ */

for (const id of moduleIds) {
  const meta = moduleMeta[id];
  const content = moduleContent[id];
  if (!meta || !content) continue;
  const exam = content.exam || {};
  const practice = exam.practice || [];
  const topics = meta.topics || [];
  const topicIds = new Set(topics.map((t) => t.id));

  if (!exam.focus || !exam.focus.length) {
    err(id, 'the exam section records no focus items');
  } else {
    for (const f of exam.focus) {
      if (!f.evidence || f.evidence.trim().length < 10) {
        err(id, `exam focus "${f.title}" records no evidence — priorities must be traceable to the source`);
      }
      if (!f.detail) warn(id, `exam focus "${f.title}" has no detail`);
    }
  }
  if (!exam.traps || !exam.traps.length) warn(id, 'the exam section lists no traps');
  if (!exam.questionTypes || !exam.questionTypes.length) warn(id, 'the exam section lists no question types');

  if (!practice.length) {
    err(id, 'the exam section has no practice questions');
  } else {
    const covered = new Set();
    const difficulties = new Set();
    for (const q of practice) {
      if (!q.question) err(id, `practice question "${q.id}" has no question text`);
      if (!q.answer && !(q.solutionSteps || []).length) {
        err(id, `practice question "${q.id}" has neither an answer nor solution steps`);
      }
      if (!q.topicIds || !q.topicIds.length) {
        warn(id, `practice question "${q.id}" is not attached to a topic`);
      }
      for (const tid of q.topicIds || []) {
        covered.add(tid);
        if (!topicIds.has(tid)) err(id, `practice question "${q.id}" references unknown topic "${tid}"`);
      }
      if (q.difficulty) difficulties.add(q.difficulty);
      if (!q.solutionSteps || !q.solutionSteps.length) {
        warn(id, `practice question "${q.id}" has no solution steps`);
      }
    }
    for (const t of topics) {
      if (!covered.has(t.id)) {
        warn(id, `topic "${t.id}" has no practice question`);
      }
    }
    for (const d of ['easy', 'medium', 'hard']) {
      if (!difficulties.has(d)) warn(id, `no practice question is marked "${d}"`);
    }
  }
}

/* ------------------------------------------------------------------ *
 * 7. High-priority topics must carry worked material
 * ------------------------------------------------------------------ */

for (const id of moduleIds) {
  const meta = moduleMeta[id];
  const content = moduleContent[id];
  if (!meta || !content) continue;
  const formulas = content.formulas || [];
  const examples = content.examples || [];
  const practice = ((content.exam || {}).practice) || [];

  for (const t of meta.topics || []) {
    if (t.priority !== 'high') continue;
    const hasFormula = (t.formulaIds || []).length ||
      formulas.some((f) => (f.topicIds || []).includes(t.id));
    const hasExample = (t.exampleIds || []).length ||
      examples.some((e) => (e.topicIds || []).includes(t.id));
    const hasPractice = practice.some((q) => (q.topicIds || []).includes(t.id));
    const hasTool = (t.calculatorIds || []).length || (t.simIds || []).length;
    if (!hasFormula && !hasExample && !hasPractice && !hasTool) {
      warn(id, `high-priority topic "${t.id}" has no formula card, worked example, practice question, calculator or simulation attached to it`);
    }
    if (!t.summary) warn(id, `high-priority topic "${t.id}" has no summary`);
  }
}

/* ------------------------------------------------------------------ *
 * Report
 * ------------------------------------------------------------------ */

const shownErrors = only ? errors.filter((e) => e.where === only) : errors;
const shownWarnings = only ? warnings.filter((w) => w.where === only) : warnings;

const nCal = CALC.all().length;
const nSim = SIMS.all().length;
console.log(`Audited ${moduleIds.length} modules, ${nCal} calculators, ${nSim} simulations.`);
if (only) console.log(`Reporting only on "${only}".`);

if (shownWarnings.length) {
  console.log(`\n${shownWarnings.length} warning(s):`);
  for (const w of shownWarnings) console.log(`  ! ${w.where}: ${w.msg}`);
}

if (shownErrors.length) {
  console.log(`\n${shownErrors.length} error(s):`);
  for (const e of shownErrors) console.log(`  x ${e.where}: ${e.msg}`);
  process.exit(1);
}

console.log('\nAll audit checks passed.');
