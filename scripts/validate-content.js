/* validate-content.js — structural checks over the module content.
 *
 * Run with: npm run validate
 *
 * This is the contract check that every module must pass before the build:
 * unique ids, resolvable cross-references, priorities drawn from the allowed
 * set, and calculators whose equations actually parse and solve.
 *
 * The checks run in three passes:
 *
 *   1. Load every module's calculators.js / sims.js in a sandbox and record
 *      which calculator and simulation each module registered.
 *   2. Check each module's content.json against those registries, so
 *      cross-references to calculators and simulations can be resolved.
 *   3. Check the calculators and simulations themselves — equations parse,
 *      units are known, the solver can actually produce an answer, and the
 *      simulation's compute() runs and returns something plottable.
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

/* `--module bio3` limits the report to one module.  Every module is still
 * loaded, because the calculator and simulation registries are global and a
 * module may legitimately reference another's. */
const only = (process.argv.find((a) => a.startsWith('--module=')) || '').split('=')[1] || null;

function err(where, msg) { errors.push({ where, msg }); }
function warn(where, msg) { warnings.push({ where, msg }); }

/* A part file that is malformed — half-written, or a stray unescaped quote
 * in a JSON string — must not take the whole report down.  Report it as an
 * error for that module and carry on with the rest, so the reader still
 * gets the checklist for every other module. */
function safeLoadContent(id, dir) {
  try {
    return require('./lib/modules.js').loadContent(dir);
  } catch (e) {
    err(id, `content could not be loaded — ${e.message}`);
    return null;
  }
}

function safeContentParts(id, dir) {
  try {
    return require('./lib/modules.js').contentParts(dir);
  } catch (e) {
    err(id, `a part file could not be read — ${e.message}`);
    return [];
  }
}

const PRIORITIES = new Set(['high', 'medium', 'low']);
const BLOCK_TYPES = new Set([
  'p', 'text', 'html', 'note', 'list', 'equation', 'formula', 'example',
  'figure', 'table', 'details', 'calculator', 'simulation', 'quote', 'spacer'
]);

const course = JSON.parse(fs.readFileSync(path.join(SHARED, 'data', 'course.json'), 'utf8'));
const moduleIds = course.modules.map((m) => m.id);

/* ------------------------------------------------------------------ *
 * Pass 1 — load the module scripts
 *
 * The calculator and simulation registries are global, so we note how many
 * entries existed before and after each module's scripts ran.  That is what
 * lets pass 3 check each module's own calculators instead of re-checking
 * every calculator already registered.
 * ------------------------------------------------------------------ */

const moduleCalcs = {};   /* id -> [calculator] */
const moduleSims = {};    /* id -> [simulation] */
const calcOwner = {};     /* calculator id -> module id */
const simOwner = {};      /* simulation id  -> module id */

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
    let code;
    try {
      code = fs.readFileSync(file, 'utf8');
      vm.runInNewContext(code, sandbox, { filename: file });
    } catch (e) {
      err(id, `error evaluating ${path.relative(dir, file)}: ${e.message}`);
    }
  }

  for (const c of CALC.all().slice(beforeCalcs)) {
    moduleCalcs[id].push(c);
    if (calcOwner[c.id]) {
      err(id, `duplicate calculator id "${c.id}" (already registered by ${calcOwner[c.id]})`);
    }
    calcOwner[c.id] = id;
  }
  for (const s of SIMS.all().slice(beforeSims)) {
    moduleSims[id].push(s);
    if (simOwner[s.id]) {
      err(id, `duplicate simulation id "${s.id}" (already registered by ${simOwner[s.id]})`);
    }
    simOwner[s.id] = id;
  }
}

/* ------------------------------------------------------------------ *
 * Pass 2 — the content itself
 * ------------------------------------------------------------------ */

function checkUnique(arr, kind, where) {
  const seen = new Set();
  for (const item of arr) {
    if (!item.id) { err(where, `a ${kind} has no id`); continue; }
    if (seen.has(item.id)) err(where, `duplicate ${kind} id "${item.id}"`);
    seen.add(item.id);
  }
  return seen;
}

/* ------------------------------------------------------------------ *
 * Maths must actually compile
 *
 * The build renders KaTeX with `throwOnError: false`, which is deliberate:
 * one broken equation should not take the whole site down.  But it means a
 * broken equation ships as a red error message on the page, and nothing
 * else in the pipeline would notice.  So the check lives here — every
 * formula, every display equation, every step's maths and every inline
 * \( ... \) in the prose is rendered with `throwOnError: true`.
 * ------------------------------------------------------------------ */

const katex = require('katex');

function checkTex(where, tex, label) {
  if (!tex || typeof tex !== 'string') return;
  try {
    katex.renderToString(tex, { throwOnError: true, strict: false });
  } catch (e) {
    err(where, `${label} has invalid LaTeX: ${e.message}`);
    return;
  }
  /* KaTeX can also *succeed* and still show a macro name.  A few Unicode
   * characters are mapped to LaTeX macros when they are typeset, and one of
   * them — the middle dot — comes out as the literal text "\cdotp", because
   * the macro it maps to is not defined in text mode.  The MathML annotation
   * repeats the source by design, so it is stripped before looking at what a
   * reader actually sees. */
  let html;
  try {
    html = katex.renderToString(tex, { throwOnError: false, strict: false });
  } catch (e) {
    return;
  }
  const visible = html
    .replace(/<annotation[^>]*>[\s\S]*?<\/annotation>/g, '')
    .replace(/<[^>]+>/g, '');
  const leak = visible.match(/\\[a-zA-Z]+/);
  if (leak) {
    err(where, `${label} shows the raw macro "${leak[0]}" to the reader (KaTeX cannot typeset this character in this context)`);
  }
}

/* Pull every \( ... \) and \[ ... \) out of a string. */
function inlineMathIn(s) {
  const out = [];
  if (typeof s !== 'string') return out;
  const re = /\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
  let m;
  while ((m = re.exec(s)) !== null) {
    out.push((m[1] != null ? m[1] : m[2]).trim());
  }
  return out;
}

/* Every string anywhere in a JSON value, with the path it was found at. */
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
  const dir = path.join(SRC, id);
  const where = id;

  if (!fs.existsSync(dir)) { err(where, 'module directory missing'); continue; }

  const metaPath = path.join(dir, 'module.json');
  if (!fs.existsSync(metaPath)) { err(where, 'module.json missing'); continue; }
  const meta = require('./lib/modules.js').loadMeta(dir);

  for (const key of ['code', 'title', 'summary', 'accent']) {
    if (!meta[key]) err(where, `module.json is missing "${key}"`);
  }

  const topics = meta.topics || [];
  if (!topics.length) err(where, 'module.json has no topics');
  const topicIds = checkUnique(topics, 'topic', where);

  for (const t of topics) {
    if (!PRIORITIES.has(t.priority)) {
      err(where, `topic "${t.id}" has priority "${t.priority}" (must be high, medium or low)`);
    }
    if (!t.summary) warn(where, `topic "${t.id}" has no summary`);
    for (const p of t.prerequisites || []) {
      if (!topicIds.has(p)) err(where, `topic "${t.id}" lists unknown prerequisite "${p}"`);
    }
  }

  const contentPath = path.join(dir, 'content.json');
  const partsDir = path.join(dir, 'parts');
  if (!fs.existsSync(contentPath) && !fs.existsSync(partsDir)) {
    err(where, 'content.json missing'); continue;
  }
  const content = safeLoadContent(id, dir);
  if (!content) continue;

  /* Two part files defining the same key are fine when the key holds a
   * list — the merge concatenates them, which is how several agents each
   * contribute their own items to the same prose.  A collision on a key
   * that holds a single value would silently lose one of them, so that
   * is reported. */
  const seenKeys = new Map();
  for (const part of safeContentParts(id, dir)) {
    for (const key of part.keys) {
      if (part.listKeys.includes(key)) continue;
      if (seenKeys.has(key)) {
        err(where, `parts "${seenKeys.get(key)}" and "${part.file}" both define "${key}" — one would be lost in the merge`);
      }
      seenKeys.set(key, part.file);
    }
  }

  const formulas = content.formulas || [];
  const examples = content.examples || [];
  const theory = content.theory || [];
  const exam = content.exam || {};
  const practice = exam.practice || [];

  const formulaIds = checkUnique(formulas, 'formula', where);
  const exampleIds = checkUnique(examples, 'example', where);
  const practiceIds = checkUnique(practice, 'question', where);
  const theoryIds = new Set(theory.map((s) => s.topicId || s.id));
  checkUnique(theory.map((s) => ({ id: s.topicId || s.id })), 'theory section', where);

  /* ---- every piece of maths in the module must compile ---- */
  {
    const strings = [];
    walkStrings(content, ['content.json'], strings);
    for (const s of strings) {
      const maths = inlineMathIn(s.text);
      for (let i = 0; i < maths.length; i++) {
        checkTex(where, maths[i], `maths at ${s.at} (${i + 1})`);
      }
    }
    /* Fields that hold bare LaTeX rather than delimited maths. */
    for (const f of formulas) {
      checkTex(where, f.latex, `formula "${f.id}"`);
      /* A variable's symbol and a rearrangement's target are typeset just
       * like the formula itself, so they have to compile too. */
      for (const v of f.variables || []) {
        checkTex(where, v.symbol, `formula "${f.id}" variable "${v.name || v.symbol}"`);
      }
      for (const r of f.rearrangements || []) {
        checkTex(where, r.for, `formula "${f.id}" rearrangement target`);
        checkTex(where, r.latex || r.expression, `formula "${f.id}" rearrangement`);
      }
      for (const st of ((f.workedExample && f.workedExample.steps) || [])) {
        if (st && st.math) checkTex(where, st.math, `formula "${f.id}" worked-example step`);
      }
    }
    for (const s of theory) {
      for (const b of s.blocks || []) {
        if (b.type === 'equation') checkTex(where, b.latex, `theory section "${s.topicId || s.id}" equation`);
      }
    }
    for (const e of examples) {
      for (const st of e.steps || []) {
        if (st && st.math) checkTex(where, st.math, `example "${e.id}" step`);
      }
    }
    for (const q of practice) {
      for (const st of q.solutionSteps || []) {
        if (st && st.math) checkTex(where, st.math, `practice question "${q.id}" step`);
      }
    }

    /* The calculators and the simulations carry their own prose, and that
     * prose contains mathematics too: the notes under a calculator and the
     * model description under a simulation both show derivations.  They
     * live in JavaScript rather than in the content JSON, so they are not
     * covered by the walk above and have to be swept separately. */
    const prose = [];
    for (const c of moduleCalcs[id] || []) {
      for (const [k, v] of Object.entries(c)) {
        if (typeof v === 'string') prose.push({ text: v, at: `calculator "${c.id}".${k}` });
      }
    }
    for (const s of moduleSims[id] || []) {
      for (const [k, v] of Object.entries(s)) {
        if (typeof v === 'string') prose.push({ text: v, at: `simulation "${s.id}".${k}` });
      }
    }
    for (const p of prose) {
      const maths = inlineMathIn(p.text);
      for (let i = 0; i < maths.length; i++) {
        checkTex(where, maths[i], `maths at ${p.at} (${i + 1})`);
      }
    }
  }

  /* ---- theory sections ---- */
  for (const s of theory) {
    const secId = s.topicId || s.id;
    if (!topicIds.has(secId)) {
      err(where, `theory section "${secId}" does not match any topic in module.json`);
    }
    if (!s.title) err(where, `theory section "${secId}" has no title`);
    if (!s.blocks || !s.blocks.length) err(where, `theory section "${secId}" has no content blocks`);
    for (const b of s.blocks || []) {
      if (!BLOCK_TYPES.has(b.type)) {
        err(where, `theory section "${secId}" has unknown block type "${b.type}"`);
        continue;
      }
      if (b.type === 'formula' && !formulaIds.has(b.formulaId)) {
        err(where, `theory section "${secId}" references unknown formula "${b.formulaId}"`);
      }
      if (b.type === 'example' && !exampleIds.has(b.exampleId)) {
        err(where, `theory section "${secId}" references unknown example "${b.exampleId}"`);
      }
      if (b.type === 'calculator' && !CALC.byId(b.calcId)) {
        err(where, `theory section "${secId}" references unknown calculator "${b.calcId}"`);
      }
      if (b.type === 'simulation' && !SIMS.byId(b.simId)) {
        err(where, `theory section "${secId}" references unknown simulation "${b.simId}"`);
      }
      if (b.type === 'equation' && !b.latex) {
        err(where, `theory section "${secId}" has an equation block with no latex`);
      }
    }
  }

  for (const t of topics) {
    if (!theoryIds.has(t.id)) {
      err(where, `topic "${t.id}" has no theory section`);
    }
  }

  /* ---- formulas ---- */
  for (const f of formulas) {
    if (!f.name) err(where, `formula "${f.id}" has no name`);
    if (!f.latex) err(where, `formula "${f.id}" has no latex`);
    if (!f.variables || !f.variables.length) warn(where, `formula "${f.id}" lists no variables`);
    if (!f.assumptions || !f.assumptions.length) warn(where, `formula "${f.id}" lists no assumptions`);
    if (!f.workedExample) warn(where, `formula "${f.id}" has no worked example`);
    for (const tid of f.topicIds || []) {
      if (!topicIds.has(tid)) err(where, `formula "${f.id}" references unknown topic "${tid}"`);
    }
    for (const eid of f.exampleIds || []) {
      if (!exampleIds.has(eid)) err(where, `formula "${f.id}" references unknown example "${eid}"`);
    }
    for (const cid of f.calculatorIds || []) {
      if (!CALC.byId(cid)) err(where, `formula "${f.id}" references unknown calculator "${cid}"`);
    }
    for (const sid of f.simIds || []) {
      if (!SIMS.byId(sid)) err(where, `formula "${f.id}" references unknown simulation "${sid}"`);
    }
    /* the LaTeX must actually compile (checked in the maths pass above) */
  }

  /* ---- examples ---- */
  for (const e of examples) {
    if (!e.title) err(where, `example "${e.id}" has no title`);
    if (!e.prompt) err(where, `example "${e.id}" has no prompt`);
    if (!e.answer) err(where, `example "${e.id}" has no answer`);
    if (!e.steps || !e.steps.length) err(where, `example "${e.id}" has no solution steps`);
    for (const tid of e.topicIds || []) {
      if (!topicIds.has(tid)) err(where, `example "${e.id}" references unknown topic "${tid}"`);
    }
    for (const fid of e.formulaIds || []) {
      if (!formulaIds.has(fid)) err(where, `example "${e.id}" references unknown formula "${fid}"`);
    }
  }

  /* ---- topic cross-references ---- */
  for (const t of topics) {
    for (const fid of t.formulaIds || []) {
      if (!formulaIds.has(fid)) err(where, `topic "${t.id}" references unknown formula "${fid}"`);
    }
    for (const eid of t.exampleIds || []) {
      if (!exampleIds.has(eid)) err(where, `topic "${t.id}" references unknown example "${eid}"`);
    }
    for (const cid of t.calculatorIds || []) {
      if (!CALC.byId(cid)) err(where, `topic "${t.id}" references unknown calculator "${cid}"`);
    }
    for (const sid of t.simIds || []) {
      if (!SIMS.byId(sid)) err(where, `topic "${t.id}" references unknown simulation "${sid}"`);
    }
    for (const qid of t.examIds || []) {
      if (!practiceIds.has(qid)) err(where, `topic "${t.id}" references unknown practice question "${qid}"`);
    }
  }

  /* ---- exam ---- */
  for (const f of exam.focus || []) {
    if (f.priority && !PRIORITIES.has(f.priority)) {
      err(where, `exam focus "${f.title}" has an invalid priority "${f.priority}"`);
    }
    if (!f.evidence) warn(where, `exam focus "${f.title}" records no evidence`);
    for (const tid of f.topicIds || []) {
      if (!topicIds.has(tid)) err(where, `exam focus "${f.title}" references unknown topic "${tid}"`);
    }
  }
  for (const q of practice) {
    if (!q.question) err(where, `practice question "${q.id}" has no question text`);
    if (!q.answer && !q.solution) err(where, `practice question "${q.id}" has no answer or solution`);
    if (q.difficulty && !['easy', 'medium', 'hard'].includes(q.difficulty)) {
      err(where, `practice question "${q.id}" has an invalid difficulty "${q.difficulty}"`);
    }
    for (const tid of q.topicIds || []) {
      if (!topicIds.has(tid)) err(where, `practice question "${q.id}" references unknown topic "${tid}"`);
    }
    for (const fid of q.formulaIds || []) {
      if (!formulaIds.has(fid)) err(where, `practice question "${q.id}" references unknown formula "${fid}"`);
    }
  }
}

/* ------------------------------------------------------------------ *
 * Pass 3 — the calculators and simulations
 * ------------------------------------------------------------------ */

for (const id of moduleIds) {
  for (const c of moduleCalcs[id] || []) {
    if (!c.name) err(id, `calculator "${c.id}" has no name`);
    if (!c.description) warn(id, `calculator "${c.id}" has no description`);
    if (!c.variables || !Object.keys(c.variables).length) err(id, `calculator "${c.id}" declares no variables`);
    if (!c.equations || !c.equations.length) err(id, `calculator "${c.id}" declares no equations`);

    for (const eq of c.equations || []) {
      const src = typeof eq === 'string' ? eq : eq.expr;
      try {
        const parts = ALG.splitEquation(src);
        if (parts.hasEquals) {
          ALG.parse(parts.lhs);
          ALG.parse(parts.rhs);
        } else {
          ALG.parse(parts.rhs);
        }
      } catch (e) {
        err(id, `calculator "${c.id}" has an unparseable equation "${src}": ${e.message}`);
      }
    }

    /* every declared variable must have a unit that the unit system knows */
    for (const [vname, meta] of Object.entries(c.variables || {})) {
      if (meta.unit != null && meta.unit !== '' && !UNITS.canonical(meta.unit)) {
        err(id, `calculator "${c.id}" variable "${vname}" has unknown unit "${meta.unit}"`);
      }
      if (meta.display != null && meta.display !== '' && !UNITS.canonical(meta.display)) {
        err(id, `calculator "${c.id}" variable "${vname}" has unknown display unit "${meta.display}"`);
      }
      /* the display unit must be convertible to the canonical unit */
      if (meta.unit && meta.display) {
        const cu = UNITS.unitInfo(meta.unit);
        const du = UNITS.unitInfo(meta.display);
        if (cu && du && cu.dim !== du.dim) {
          err(id, `calculator "${c.id}" variable "${vname}" has a display unit "${meta.display}" of a different dimension to its canonical unit "${meta.unit}"`);
        }
      }
    }

    /* a calculator must be able to solve something */
    const target = c.defaultTarget || (c._compiled.vars || []).find(
      (v) => c.constants[v] == null
    );
    if (!target) {
      warn(id, `calculator "${c.id}" has no solvable target`);
    } else {
      const probe = {};
      for (const v of c._compiled.vars) {
        if (v === target) continue;
        if (c.constants[v] != null) continue;
        probe[v] = 1;
      }
      const res = CALC.solve(c, probe, target);
      if (!res.ok) {
        err(id, `calculator "${c.id}" cannot solve for "${target}" even with every input supplied: ${res.error}`);
      } else if (!isFinite(res.value)) {
        err(id, `calculator "${c.id}" produced a non-finite value for "${target}"`);
      }
    }

    /* every declared example must actually run */
    for (const ex of c.examples || []) {
      if (!ex.title) warn(id, `calculator "${c.id}" has an example with no title`);
      if (!ex.inputs) continue;
      const res = CALC.solve(c, ex.inputs, ex.target || target);
      if (!res.ok) {
        err(id, `calculator "${c.id}" example "${ex.title}" does not solve: ${res.error}`);
      } else if (!isFinite(res.value)) {
        err(id, `calculator "${c.id}" example "${ex.title}" produced a non-finite value`);
      }

      /* The interface shows an example input in the variable's display unit and
       * reads it back as a bare number in that same unit.  A canonical value
       * that does not survive that round-trip means the example was written in
       * the wrong unit system — which silently changes the physics.
       * The tolerance is the display precision (three significant figures);
       * any real unit-system mix-up is off by a factor of 10^3 or more. */
      for (const [vname, val] of Object.entries(ex.inputs)) {
        const meta = c.variables[vname] || {};
        if (!meta.unit || !meta.display || meta.display === meta.unit) continue;
        if (typeof val !== 'number' || !isFinite(val)) continue;
        let rt;
        try {
          rt = UNITS.roundTrip(val, meta.unit, meta.display);
        } catch (e) {
          err(id, `calculator "${c.id}" example "${ex.title}" input "${vname}" cannot be shown as ${meta.display}: ${e.message}`);
          continue;
        }
        if (!rt.ok) {
          err(id, `calculator "${c.id}" example "${ex.title}" input "${vname}" does not survive the display round-trip (${rt.shown} reads back as ${rt.value}, expected ${val})`);
        }
      }
    }
  }

  for (const s of moduleSims[id] || []) {
    if (!s.name) err(id, `simulation "${s.id}" has no name`);
    if (!s.description) warn(id, `simulation "${s.id}" has no description`);
    if (!s.model) warn(id, `simulation "${s.id}" does not state the model it uses`);
    if (!s.params || !s.params.length) warn(id, `simulation "${s.id}" has no adjustable parameters`);
    for (const p of s.params || []) {
      if (p.min == null || p.max == null) err(id, `simulation "${s.id}" parameter "${p.id}" has no range`);
      if (p.value < p.min || p.value > p.max) {
        err(id, `simulation "${s.id}" parameter "${p.id}" default value is outside its range`);
      }
    }
    /* the compute function must run and produce something plottable */
    try {
      const params = {};
      (s.params || []).forEach((p) => { params[p.id] = p.value; });
      const result = s.compute(params);
      if (!result || typeof result !== 'object') {
        err(id, `simulation "${s.id}" compute() did not return an object`);
      } else if (!result.scalars && !result.series && !result.plots) {
        err(id, `simulation "${s.id}" compute() returned neither scalars nor series`);
      }
      /* every plot must carry series with at least two points */
      for (const plot of result.plots || []) {
        if (!plot.series || !plot.series.length) {
          err(id, `simulation "${s.id}" has a plot with no series`);
          continue;
        }
        for (const srs of plot.series) {
          if (!srs.points || srs.points.length < 2) {
            err(id, `simulation "${s.id}" has a series with fewer than two points`);
          }
        }
      }
    } catch (e) {
      err(id, `simulation "${s.id}" compute() threw: ${e.message}`);
    }
  }
}

/* ------------------------------------------------------------------ *
 * Report
 * ------------------------------------------------------------------ */

const nCal = CALC.all().length;
const nSim = SIMS.all().length;

const shownErrors = only ? errors.filter((e) => e.where === only) : errors;
const shownWarnings = only ? warnings.filter((w) => w.where === only) : warnings;

console.log(`Validated ${moduleIds.length} modules, ${nCal} calculators, ${nSim} simulations.`);
if (only) console.log(`Reporting only on "${only}".`);

/* ------------------------------------------------------------------ *
 * The per-topic checklist
 *
 * Every topic of every module gets a line saying what it has and whether
 * anything is wrong with it.  Two reasons this is worth printing:
 *
 *   - it is the fastest way to see what a module is actually made of;
 *   - an agent checking its own work runs something like
 *       node scripts/validate-content.js --module=bio2 | grep -c "central-dogma"
 *     and `grep -c` EXITS NON-ZERO when it matches nothing.  A file that is
 *     perfectly fine therefore looks like a failed check, and the agent
 *     rewrites the file it has already finished, over and over.  Printing a
 *     line for every topic makes that command find its topic and exit 0,
 *     which is what it actually means.
 * ------------------------------------------------------------------ */

for (const id of moduleIds) {
  if (only && id !== only) continue;

  const dir = path.join(SRC, id);
  if (!fs.existsSync(dir)) continue;

  const meta = require('./lib/modules.js').loadMeta(dir);
  const content = safeLoadContent(id, dir);
  const topics = meta.topics || [];
  if (!topics.length) continue;

  /* A module whose content cannot be parsed still gets its checklist, so
   * that a reader — or an agent grepping for its own topic — sees that the
   * topic exists and that something about it needs attention. */
  const theoryOf = content ? (content.theory || []).map((s) => s.topicId || s.id) : [];
  const formulasOf = content ? (content.formulas || []).flatMap((f) => f.topicIds || []) : [];
  const examplesOf = content ? (content.examples || []).flatMap((e) => e.topicIds || []) : [];
  const practiceOf = content ? ((content.exam || {}).practice || []).flatMap((q) => q.topicIds || []) : [];

  const moduleErrors = errors.filter((e) => e.where === id);
  const moduleWarnings = warnings.filter((w) => w.where === id);

  console.log(`\n${id} — ${topics.length} topics, ${moduleErrors.length} error(s), ${moduleWarnings.length} warning(s)`);

  for (const t of topics) {
    /* The messages quote the ids they name, so the quoted form is an
     * exact match rather than a substring of a longer id. */
    const quoted = `"${t.id}"`;
    const nErr = moduleErrors.filter((e) => e.msg.includes(quoted)).length;
    const nWarn = moduleWarnings.filter((w) => w.msg.includes(quoted)).length;
    const count = (list) => list.filter((x) => x === t.id).length;

    const parts = [
      `theory ${count(theoryOf)}`,
      `formulas ${count(formulasOf)}`,
      `examples ${count(examplesOf)}`,
      `practice ${count(practiceOf)}`,
    ];
    const marks = [];
    if (nErr) marks.push(`${nErr} error(s)`);
    if (nWarn) marks.push(`${nWarn} warning(s)`);

    console.log(`  ${nErr ? 'x' : '+'} ${t.id} — ${parts.join(', ')}${marks.length ? ' — ' + marks.join(', ') : ''}`);
  }
}

if (shownWarnings.length) {
  console.log(`\n${shownWarnings.length} warning(s):`);
  for (const w of shownWarnings) console.log(`  ! ${w.where}: ${w.msg}`);
}

if (shownErrors.length) {
  console.log(`\n${shownErrors.length} error(s):`);
  for (const e of shownErrors) console.log(`  x ${e.where}: ${e.msg}`);
  process.exit(1);
}

console.log('\nAll content checks passed.');
