/* scripts/lib/modules.js — one loader for every tool that needs to see the
 * modules as the *site* sees them.
 *
 * The site is assembled from four files per module, and they are not
 * interchangeable:
 *
 *   src/<id>/module.json     — the topic spine: id, title, priority,
 *                              prerequisites, and the id lists that join a
 *                              topic to its formulas, examples, calculators,
 *                              simulations and exam questions.
 *   src/<id>/content.json    — the prose: theory sections, formula cards,
 *                              worked examples, and the exam section
 *                              (focus items, question types, traps and
 *                              practice questions).
 *   src/<id>/calculators.js  — calculators, registered through
 *                              BIO.calculators.register(...) — NOT in JSON.
 *   src/<id>/sims.js         — simulations, registered through
 *                              BIO.sims.register(...) — NOT in JSON.
 *
 * The generators under scripts/ used to read content.json alone and so
 * reported zero calculators, zero simulations and zero priorities.  This
 * loader evaluates the module scripts in the same sandbox the build uses and
 * assigns ownership exactly as build.js does, so every tool sees the same
 * numbers the site shows.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..', '..');
const SRC = path.join(ROOT, 'src');
const SHARED = path.join(SRC, '_shared');
const COURSE = path.join(SHARED, 'data', 'course.json');

const ALG = require(path.join(SHARED, 'js', 'algebra.js'));
const UNITS = require(path.join(SHARED, 'js', 'units.js'));
const CALC = require(path.join(SHARED, 'js', 'calculator.js'));
const SIMS = require(path.join(SHARED, 'js', 'sims.js'));

function readJson(p) {
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

/**
 * Load a module's metadata.
 *
 * `src/<id>/module.json` holds everything except the topic list, which may
 * live in `src/<id>/topics.json` instead.  The two are merged here: the
 * topics array is the concatenation of module.json's own topics and the
 * ones in topics.json.  Splitting them lets two agents write a module's
 * spine — one for the prose and the colour scheme, one for the topic list
 * and the ids that join it to the rest of the module — without either
 * having to write a file large enough to stall the provider.
 */
function loadMeta(dir) {
  const meta = readJson(path.join(dir, 'module.json'));
  const topicsPath = path.join(dir, 'topics.json');
  if (fs.existsSync(topicsPath)) {
    const extra = readJson(topicsPath);
    const base = Array.isArray(meta.topics) ? meta.topics : [];
    const extraTopics = Array.isArray(extra) ? extra : (Array.isArray(extra.topics) ? extra.topics : []);
    meta.topics = dedupeTopics(base.concat(extraTopics));
  }
  return meta;
}

/**
 * One topic, one entry.
 *
 * A module may describe its spine in module.json and again in topics.json —
 * the split exists so that two agents can write a module without either
 * producing a file large enough to stall the provider.  When the second
 * file repeats a topic the first one already had, the two are the same
 * topic and must not both reach the page: the site would show the topic
 * twice and the validator would report a duplicate id.
 *
 * The later definition wins, because topics.json is the file the
 * finaliser writes the topic-to-item links into.  A topic keeps the
 * position of its first appearance, so the order of the spine does not
 * change when a file is split.
 */
function dedupeTopics(list) {
  const byId = new Map();
  const order = [];
  for (const t of list) {
    if (!t || !t.id) { order.push({ id: null, topic: t }); continue; }
    if (!byId.has(t.id)) order.push({ id: t.id, topic: null });
    byId.set(t.id, t);
  }
  return order.map((entry) => (entry.id === null ? entry.topic : byId.get(entry.id)));
}

/**
 * The script files a module's interactives live in.
 *
 * A module may have one file per kind (`calculators.js`, `sims.js`) or a
 * directory of files (`calculators/*.js`, `sims/*.js`), one per calculator
 * or simulation, so that several agents can write them at the same time
 * without touching the same file.  Both forms may be used together.
 *
 * Files come back in evaluation order: the single-file forms first, then
 * the directories in name order.  That order is also the order they appear
 * on the page.
 */
function moduleScriptFiles(dir) {
  const files = [];
  for (const name of ['calculators.js', 'sims.js']) {
    const file = path.join(dir, name);
    if (fs.existsSync(file)) files.push(file);
  }
  for (const dirName of ['calculators', 'sims']) {
    const d = path.join(dir, dirName);
    if (!fs.existsSync(d)) continue;
    for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.js')).sort()) {
      files.push(path.join(d, f));
    }
  }
  return files;
}

/**
 * Load every module listed in course.json.
 *
 * Returns { course, modules, missing } where each module is
 *   { id, dir, meta, content, scripts, calculators, simulations, topics }
 * and `topics` is the merged spine: the module.json topic metadata, with the
 * matching theory section attached as `theory` and the counts of what hangs
 * off it.
 */
/* ------------------------------------------------------------------ *
 * content.json and its parts
 *
 * A module's prose can be written either as one `content.json` or as a set
 * of part files under `src/<id>/parts/`.  The parts exist because a single
 * agent writing a whole module's prose at once produces a very large
 * context — large enough that the upstream provider stalls and the request
 * is eventually aborted before the file is written.  Splitting the prose
 * across several small part files lets several agents write the same
 * module at the same time without touching the same file.
 *
 * A part file is a JSON object whose keys are top-level content keys:
 *
 *   src/<id>/parts/theory.json    { "theory":   [ ... ] }
 *   src/<id>/parts/formulas.json  { "formulas": [ ... ] }
 *   src/<id>/parts/examples.json  { "examples": [ ... ] }
 *   src/<id>/parts/exam.json      { "exam":     { ... } }
 *   src/<id>/parts/practice.json  { "practice": [ ... ] }
 *
 * The parts are merged over content.json in file-name order.  How a key is
 * merged depends on what it holds:
 *
 *   array keys  (theory, formulas, examples, practice) are CONCATENATED,
 *               so several agents can each contribute their own items to
 *               the same list without one overwriting another;
 *   `exam`      is merged field by field, and its own array fields
 *               (focus, questionTypes, traps, practice) are concatenated
 *               the same way;
 *   anything else is replaced wholesale.
 *
 * A part file may therefore be named anything, which is what lets one
 * agent write `parts/theory-01.json` and another `parts/theory-02.json`.
 *
 * `practice` is special: it is a top-level key that is folded into
 * `exam.practice` at the end of the merge, so the practice questions can
 * live in their own part files while the exam page still expects to find
 * them in one place.
 * ------------------------------------------------------------------ */

/* Content keys whose value is a list.  Two parts that define the same one
 * of these are concatenated rather than colliding. */
const ARRAY_KEYS = new Set(['theory', 'formulas', 'examples', 'practice']);

/* The array fields inside the exam object. */
const EXAM_ARRAY_KEYS = new Set(['focus', 'questionTypes', 'traps', 'practice']);

function isPlainObject(v) {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

/* Merge one exam object over another: array fields concatenate, everything
 * else is replaced by the later value. */
function mergeExam(base, next) {
  const out = Object.assign({}, base);
  for (const key of Object.keys(next)) {
    const value = next[key];
    if (EXAM_ARRAY_KEYS.has(key) && Array.isArray(value)) {
      const prior = Array.isArray(out[key]) ? out[key] : [];
      out[key] = prior.concat(value);
    } else {
      out[key] = value;
    }
  }
  return out;
}

/* Move a top-level `practice` list into `exam.practice`. */
function foldPractice(content) {
  if (!Array.isArray(content.practice)) return;
  const exam = isPlainObject(content.exam) ? content.exam : {};
  const prior = Array.isArray(exam.practice) ? exam.practice : [];
  exam.practice = prior.concat(content.practice);
  content.exam = exam;
}

/**
 * Merge theory sections that describe the same topic.
 *
 * A topic can be covered by more than one part file — the slides for one
 * idea are spread over two lecture batches, and two agents then write a
 * section each.  Two sections with the same topicId would otherwise both be
 * rendered, giving the page two sections with the same anchor, and the
 * validator would call the second one a duplicate.
 *
 * So sections with the same topicId are combined into one: the blocks are
 * concatenated in file order and the first title wins.  A section with no
 * topicId is left alone — it is an error the validator should report, not
 * something to merge away.
 */
function mergeTheory(list) {
  if (!Array.isArray(list)) return list;
  const order = [];
  const byId = new Map();

  for (const section of list) {
    const id = section && (section.topicId || section.id);
    if (!id) {
      order.push({ key: null, section });
      continue;
    }
    if (!byId.has(id)) {
      const merged = { topicId: section.topicId || section.id, title: section.title, blocks: [] };
      byId.set(id, merged);
      order.push({ key: id, section: merged });
    }
    const target = byId.get(id);
    if (!target.title && section.title) target.title = section.title;
    target.blocks = target.blocks.concat(section.blocks || []);
  }

  return order.map((entry) => (entry.key === null ? entry.section : entry.section));
}

function loadContent(dir) {
  const contentPath = path.join(dir, 'content.json');
  const content = fs.existsSync(contentPath)
    ? readJson(contentPath)
    : { theory: [], formulas: [], examples: [], exam: {} };

  const partsDir = path.join(dir, 'parts');
  if (fs.existsSync(partsDir)) {
    const files = fs.readdirSync(partsDir)
      .filter((f) => f.endsWith('.json'))
      .sort();
    for (const f of files) {
      const part = readJson(path.join(partsDir, f));
      for (const key of Object.keys(part)) {
        const value = part[key];
        if (ARRAY_KEYS.has(key) && Array.isArray(value)) {
          const base = Array.isArray(content[key]) ? content[key] : [];
          content[key] = base.concat(value);
        } else if (key === 'exam' && isPlainObject(value)) {
          const base = isPlainObject(content.exam) ? content.exam : {};
          content.exam = mergeExam(base, value);
        } else {
          content[key] = value;
        }
      }
    }
  }
  foldPractice(content);
  content.theory = mergeTheory(content.theory);
  return content;
}

/* The part files present for a module, with the keys each one defines and
 * whether that key's value is a list (lists concatenate, so several parts
 * may share one) or a single value (a second part would replace it). */
function contentParts(dir) {
  const partsDir = path.join(dir, 'parts');
  if (!fs.existsSync(partsDir)) return [];
  return fs.readdirSync(partsDir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => {
      const part = readJson(path.join(partsDir, f));
      const keys = Object.keys(part);
      const listKeys = keys.filter((k) => Array.isArray(part[k]) || k === 'exam');
      const singleKeys = keys.filter((k) => !listKeys.includes(k));
      return { file: f, keys, listKeys, singleKeys };
    });
}

function loadAll() {
  const course = readJson(COURSE);
  const missing = [];
  const modules = [];

  for (const entry of course.modules) {
    const id = entry.id;
    const dir = path.join(SRC, id);
    const metaPath = path.join(dir, 'module.json');
    if (!fs.existsSync(dir) || !fs.existsSync(metaPath)) {
      missing.push(id);
      continue;
    }
    const meta = loadMeta(dir);
    const content = loadContent(dir);
    modules.push({ id, dir, meta, content, scripts: [] });
  }

  /* Evaluate the module scripts in a sandbox with the same globals the build
   * provides.  The registries are module-level singletons, so they accumulate
   * across modules — each module owns the ones its own files registered. */
  for (const mod of modules) {
    const sandbox = {};
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    sandbox.BIO = { Algebra: ALG, Units: UNITS, calculators: CALC, sims: SIMS };
    sandbox.console = console;

    /* One file per kind, or a directory of files — see build.js. */
    const beforeCalc = CALC.all().length;
    const beforeSim = SIMS.all().length;
    for (const file of moduleScriptFiles(mod.dir)) {
      const code = fs.readFileSync(file, 'utf8');
      vm.runInNewContext(code, sandbox, { filename: file });
      mod.scripts.push(path.relative(mod.dir, file));
    }
    mod.calculators = CALC.all().slice(beforeCalc);
    mod.simulations = SIMS.all().slice(beforeSim);
  }

  /* A calculator with the same id in two modules belongs to the first one. */
  const calcOwner = new Map();
  const simOwner = new Map();
  for (const mod of modules) {
    mod.calculators = mod.calculators.filter((c) => {
      if (calcOwner.has(c.id)) return false;
      calcOwner.set(c.id, mod.id);
      return true;
    });
    mod.simulations = mod.simulations.filter((s) => {
      if (simOwner.has(s.id)) return false;
      simOwner.set(s.id, mod.id);
      return true;
    });
  }

  /* Merge the topic spine.  A topic is "covered" when it has prose in
   * content.json's theory array, matched on topicId. */
  for (const mod of modules) {
    const theoryById = new Map();
    for (const t of topicsOf(mod.content)) theoryById.set(topicId(t), t);

    mod.topics = (mod.meta.topics || []).map((tp) => {
      const theory = theoryById.get(tp.id) || null;
      return Object.assign({}, tp, {
        theory,
        hasTheory: !!(theory && theoryText(theory).trim()),
      });
    });
  }

  return { course, modules, missing };
}

/* ------------------------------------------------------------------ *
 * content.json accessors
 *
 * The schema, as the module agents actually write it:
 *   content.theory    — array of { topicId, title, blocks: [{type, html}] }
 *   content.formulas  — array of formula cards
 *   content.examples  — array of worked examples
 *   content.exam      — { lede, focus, questionTypes, traps, practice }
 * ------------------------------------------------------------------ */

function topicsOf(content) {
  if (Array.isArray(content.theory)) return content.theory;
  if (content.theory && Array.isArray(content.theory.sections)) return content.theory.sections;
  if (Array.isArray(content.topics)) return content.topics;
  return [];
}

function topicId(t) {
  return (t && (t.id || t.topicId || t.key)) || '';
}

function topicTitle(t) {
  return (t && (t.title || t.name)) || topicId(t);
}

/* The prose of a theory section is its blocks. */
function theoryText(t) {
  if (!t) return '';
  if (t.theory) {
    const th = t.theory.body || t.theory.html ||
      (Array.isArray(t.theory) ? t.theory : t.theory.text);
    if (typeof th === 'string') return th;
    if (Array.isArray(th)) return theoryText({ blocks: th });
  }
  if (Array.isArray(t.blocks)) {
    return t.blocks.map((b) => b.html || b.text || '').join(' ');
  }
  if (typeof t.body === 'string') return t.body;
  if (typeof t.html === 'string') return t.html;
  return '';
}

function formulasOf(content) {
  if (Array.isArray(content.formulas)) return content.formulas;
  if (Array.isArray(content.formulaCards)) return content.formulaCards;
  if (content.formulas && Array.isArray(content.formulas.cards)) return content.formulas.cards;
  return [];
}

function examplesOf(content) {
  if (Array.isArray(content.examples)) return content.examples;
  if (Array.isArray(content.workedExamples)) return content.workedExamples;
  if (content.examples && Array.isArray(content.examples.items)) return content.examples.items;
  return [];
}

function examOf(content) {
  return content.exam || content.examPrep || {};
}

function practiceOf(content) {
  const exam = examOf(content);
  if (Array.isArray(exam.practice)) return exam.practice;
  if (exam.practice && Array.isArray(exam.practice.questions)) return exam.practice.questions;
  if (Array.isArray(content.practice)) return content.practice;
  if (content.practice && Array.isArray(content.practice.questions)) return content.practice.questions;
  return [];
}

function focusItems(exam) {
  if (Array.isArray(exam.focus)) return exam.focus;
  if (exam.focus && Array.isArray(exam.focus.items)) return exam.focus.items;
  return [];
}

function questionTypes(exam) {
  if (Array.isArray(exam.questionTypes)) return exam.questionTypes;
  if (exam.questionTypes && Array.isArray(exam.questionTypes.items)) return exam.questionTypes.items;
  return [];
}

function trapsOf(exam) {
  if (Array.isArray(exam.traps)) return exam.traps;
  if (exam.traps && Array.isArray(exam.traps.items)) return exam.traps.items;
  return [];
}

/* A topic id list may be written as `topicIds: [...]`, `topicId: 'x'` or
 * `topic: 'x'`.  Normalise to an array. */
function idList(x) {
  if (!x) return [];
  if (Array.isArray(x)) return x.filter(Boolean);
  if (typeof x === 'string') return [x];
  return [];
}

function topicIdsOf(item) {
  return idList(item.topicIds || item.topicId || item.topic);
}

function formulaIdsOf(item) {
  return idList(item.formulaIds || item.formulaId || item.formula);
}

function exampleIdsOf(item) {
  return idList(item.exampleIds || item.exampleId || item.example);
}

function calcIdsOf(item) {
  return idList(item.calculatorIds || item.calculatorId || item.calculator);
}

function simIdsOf(item) {
  return idList(item.simIds || item.simId || item.simulationIds || item.simulation);
}

function practiceId(q) {
  return q.id || q.questionId || '';
}

function formulaId(f) {
  return f.id || f.formulaId || '';
}

function exampleId(e) {
  return e.id || e.exampleId || '';
}

/* ------------------------------------------------------------------ *
 * Small text helpers
 * ------------------------------------------------------------------ */

function esc(s) {
  return String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\n+/g, ' ').trim();
}

function stripHTML(s) {
  return String(s == null ? '' : s)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"')
    .replace(/'/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

module.exports = {
  ROOT, SRC, SHARED, COURSE,
  loadAll,
  loadContent, contentParts,
  moduleScriptFiles,
  loadMeta,
  mergeTheory,
  readJson,
  ARRAY_KEYS, EXAM_ARRAY_KEYS,
  topicsOf, topicId, topicTitle, theoryText,
  formulasOf, examplesOf, examOf, practiceOf, focusItems, questionTypes, trapsOf,
  idList, topicIdsOf, formulaIdsOf, exampleIdsOf, calcIdsOf, simIdsOf,
  practiceId, formulaId, exampleId,
  esc, stripHTML,
};
