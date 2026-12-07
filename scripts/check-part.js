#!/usr/bin/env node
/* check-part.js — check ONE part file, quickly, and print only what is wrong.
 *
 * WHY THIS EXISTS
 *
 * The agents that write the module content were spending most of their time
 * not writing: they wrote the file, then ran a dozen throwaway `node -e` and
 * `python3 -c` one-liners to parse it, then read the project's own
 * validator source to work out what it wanted, then listed directories to
 * find out what else existed.  Measured over 55 agents: 20 Bash calls each
 * against 6 Reads, and the number of API requests correlated with the
 * duration at r = 0.80.  The content was not slow — the checking was.
 *
 * So the checking is done here, once, by a program that knows the rules:
 *
 *   node scripts/check-part.js src/bio3/parts/theory-folding.json
 *
 * It prints the problems and nothing else, exits 0 when the file is sound
 * and 1 when it is not.  An agent that runs this once and fixes exactly
 * what it names does in four or five requests what it used to do in twenty.
 *
 * WHAT IT CHECKS
 *
 *   - the file is valid JSON (with the position of the syntax error)
 *   - it has the top-level key its name implies
 *   - every item has the fields the build requires
 *   - every LaTeX fragment compiles under KaTeX with throwOnError: true
 *   - every \( ... \) in the prose compiles
 *   - a theory section does not name a "formula", "example", "calculator"
 *     or "simulation" block — those are inserted from the topic's own
 *     metadata, and naming one by hand breaks the page
 *   - the topic id resolves against the module's topics.json
 *   - ids are unique inside the file and carry the module's prefix
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const katex = require('katex');

/* ------------------------------------------------------------------ *
 * The rules
 * ------------------------------------------------------------------ */

/* The block types the build understands. */
const BLOCK_TYPES = new Set([
  'p', 'text', 'html', 'note', 'list', 'equation', 'figure',
  'table', 'details', 'quote', 'spacer'
]);

/* The block types an agent must not write by hand. */
const FORBIDDEN_BLOCKS = new Set(['formula', 'example', 'calculator', 'simulation']);

/* Which fields each block type needs. */
const BLOCK_FIELDS = {
  p: ['html'],
  text: ['html'],
  html: ['html'],
  note: ['title', 'variant', 'html'],
  list: ['items'],
  equation: ['latex'],
  figure: ['html'],
  table: ['head', 'rows'],
  details: ['title', 'html'],
  quote: ['html'],
  spacer: [],
};

/* The fields each kind of content item needs. */
const ITEM_FIELDS = {
  theory: ['topicId', 'title', 'blocks'],
  formula: ['id', 'name', 'priority', 'latex', 'summary', 'variables',
    'whenToUse', 'recognise', 'rearrangements', 'assumptions',
    'workedExample', 'commonMistakes', 'topicIds'],
  example: ['id', 'category', 'title', 'difficulty', 'prompt', 'given',
    'recognise', 'concepts', 'steps', 'answer', 'units', 'verification',
    'commonMistakes', 'alternatives', 'topicIds'],
  practice: ['id', 'question', 'type', 'difficulty', 'answer', 'solutionSteps',
    'note', 'topicIds'],
};

const PRIORITIES = new Set(['high', 'medium', 'low']);
const DIFFICULTIES = new Set(['easy', 'medium', 'hard']);

/* The top-level key and the item kind for each part-file prefix. */
const KINDS = {
  theory: { key: 'theory', item: 'theory' },
  formulas: { key: 'formulas', item: 'formula' },
  examples: { key: 'examples', item: 'example' },
  practice: { key: 'practice', item: 'practice' },
  exam: { key: 'exam', item: null },
};

/* ------------------------------------------------------------------ *
 * Reporting
 * ------------------------------------------------------------------ */

const problems = [];

function problem(where, message) {
  problems.push(`${where}: ${message}`);
}

function isBlank(v) {
  return v == null || (typeof v === 'string' && !v.trim()) ||
    (Array.isArray(v) && v.length === 0);
}

/* ------------------------------------------------------------------ *
 * LaTeX
 * ------------------------------------------------------------------ */

function checkTex(where, tex) {
  if (typeof tex !== 'string' || !tex.trim()) return;
  try {
    katex.renderToString(tex, { throwOnError: true, strict: false });
  } catch (e) {
    problem(where, `invalid LaTeX — ${e.message}`);
  }
}

/* Every \( ... \) and \[ ... \) inside a string. */
function inlineMathIn(s) {
  const out = [];
  if (typeof s !== 'string') return out;
  const re = /\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
  let m;
  while ((m = re.exec(s)) !== null) out.push((m[1] != null ? m[1] : m[2]).trim());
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

/* ------------------------------------------------------------------ *
 * The checks
 * ------------------------------------------------------------------ */

function checkTheorySection(sec, where, topicIds) {
  for (const field of ITEM_FIELDS.theory) {
    if (isBlank(sec[field])) problem(where, `missing "${field}"`);
  }
  if (sec.topicId && topicIds && !topicIds.has(sec.topicId)) {
    problem(where, `topicId "${sec.topicId}" is not a topic of this module`);
  }
  const blocks = Array.isArray(sec.blocks) ? sec.blocks : [];
  if (!blocks.length) problem(where, 'has no blocks');

  blocks.forEach((b, i) => {
    const bw = `${where}.blocks[${i}]`;
    if (!b || typeof b !== 'object') { problem(bw, 'is not an object'); return; }
    if (!b.type) { problem(bw, 'has no "type"'); return; }
    if (FORBIDDEN_BLOCKS.has(b.type)) {
      problem(bw, `block type "${b.type}" must not be written by hand — the build inserts those from the topic's metadata`);
      return;
    }
    if (!BLOCK_TYPES.has(b.type)) {
      problem(bw, `unknown block type "${b.type}" (allowed: ${[...BLOCK_TYPES].join(', ')})`);
      return;
    }
    for (const field of BLOCK_FIELDS[b.type] || []) {
      if (isBlank(b[field])) problem(bw, `block of type "${b.type}" is missing "${field}"`);
    }
    if (b.type === 'note' && b.variant && !['key', 'exam', 'mistake', 'deep'].includes(b.variant)) {
      problem(bw, `note variant "${b.variant}" is not one of key, exam, mistake, deep`);
    }
    if (b.type === 'table') {
      if (!Array.isArray(b.rows) || !b.rows.length) problem(bw, 'table has no rows');
      else if (Array.isArray(b.head) && b.head.length) {
        b.rows.forEach((row, r) => {
          if (!Array.isArray(row) || row.length !== b.head.length) {
            problem(`${bw}.rows[${r}]`, `has ${Array.isArray(row) ? row.length : '?'} cells but the header has ${b.head.length}`);
          }
        });
      }
    }
  });
}

function checkFormula(f, where, topicIds) {
  for (const field of ITEM_FIELDS.formula) {
    if (isBlank(f[field])) problem(where, `missing "${field}"`);
  }
  if (f.priority && !PRIORITIES.has(f.priority)) {
    problem(where, `priority "${f.priority}" is not high, medium or low`);
  }
  if (Array.isArray(f.variables)) {
    f.variables.forEach((v, i) => {
      const vw = `${where}.variables[${i}]`;
      if (!v || typeof v !== 'object') { problem(vw, 'is not an object'); return; }
      for (const field of ['symbol', 'name', 'unit', 'description']) {
        if (isBlank(v[field]) && !(field === 'unit' && v[field] === '')) {
          problem(vw, `missing "${field}"`);
        }
      }
    });
  }
  if (f.workedExample && typeof f.workedExample === 'object') {
    for (const field of ['question', 'answer']) {
      if (isBlank(f.workedExample[field])) problem(`${where}.workedExample`, `missing "${field}"`);
    }
    if (!Array.isArray(f.workedExample.steps) || !f.workedExample.steps.length) {
      problem(`${where}.workedExample`, 'has no steps');
    }
  }
  if (Array.isArray(f.topicIds)) {
    for (const t of f.topicIds) {
      if (topicIds && !topicIds.has(t)) problem(where, `topicId "${t}" is not a topic of this module`);
    }
  }
}

function checkExample(e, where, topicIds) {
  for (const field of ITEM_FIELDS.example) {
    if (isBlank(e[field])) problem(where, `missing "${field}"`);
  }
  if (e.difficulty && !DIFFICULTIES.has(e.difficulty)) {
    problem(where, `difficulty "${e.difficulty}" is not easy, medium or hard`);
  }
  if (Array.isArray(e.steps)) {
    e.steps.forEach((s, i) => {
      const sw = `${where}.steps[${i}]`;
      if (!s || typeof s !== 'object') { problem(sw, 'is not an object'); return; }
      if (isBlank(s.text)) problem(sw, 'missing "text"');
      if (isBlank(s.math)) problem(sw, 'missing "math"');
    });
  }
  if (Array.isArray(e.topicIds)) {
    for (const t of e.topicIds) {
      if (topicIds && !topicIds.has(t)) problem(where, `topicId "${t}" is not a topic of this module`);
    }
  }
}

function checkPractice(q, where, topicIds) {
  for (const field of ITEM_FIELDS.practice) {
    if (isBlank(q[field])) problem(where, `missing "${field}"`);
  }
  if (q.difficulty && !DIFFICULTIES.has(q.difficulty)) {
    problem(where, `difficulty "${q.difficulty}" is not easy, medium or hard`);
  }
  if (Array.isArray(q.solutionSteps)) {
    q.solutionSteps.forEach((s, i) => {
      const sw = `${where}.solutionSteps[${i}]`;
      if (!s || typeof s !== 'object') { problem(sw, 'is not an object'); return; }
      if (isBlank(s.text)) problem(sw, 'missing "text"');
      if (isBlank(s.math)) problem(sw, 'missing "math"');
    });
  }
  if (Array.isArray(q.topicIds)) {
    for (const t of q.topicIds) {
      if (topicIds && !topicIds.has(t)) problem(where, `topicId "${t}" is not a topic of this module`);
    }
  }
}

function checkExam(exam, where, topicIds) {
  if (isBlank(exam.lede)) problem(where, 'missing "lede"');
  for (const key of ['focus', 'questionTypes', 'traps']) {
    if (!Array.isArray(exam[key]) || !exam[key].length) {
      problem(where, `missing or empty "${key}"`);
      continue;
    }
    exam[key].forEach((item, i) => {
      const iw = `${where}.${key}[${i}]`;
      if (!item || typeof item !== 'object') { problem(iw, 'is not an object'); return; }
      if (isBlank(item.title)) problem(iw, 'missing "title"');
      if (isBlank(item.detail) && key !== 'traps') problem(iw, 'missing "detail"');
      if (key === 'focus' && !isBlank(item.evidence)) {
        if (!/\d/.test(item.evidence)) {
          problem(iw, '"evidence" contains no number — the priority must be traceable to the exam analysis');
        }
      }
      if (key !== 'traps' && !isBlank(item.priority) && !PRIORITIES.has(item.priority)) {
        problem(iw, `priority "${item.priority}" is not high, medium or low`);
      }
      if (Array.isArray(item.topicIds)) {
        for (const t of item.topicIds) {
          if (topicIds && !topicIds.has(t)) problem(iw, `topicId "${t}" is not a topic of this module`);
        }
      }
    });
  }
  if (exam.practice) {
    problem(where, 'has a "practice" key — the practice questions live in their own part files');
  }
}

/* ------------------------------------------------------------------ *
 * Main
 * ------------------------------------------------------------------ */

function main() {
  const argv = process.argv.slice(2);
  const file = argv.find((a) => !a.startsWith('--'));
  let moduleOverride = null;
  const modFlag = argv.indexOf('--module');
  if (modFlag !== -1 && argv[modFlag + 1]) moduleOverride = argv[modFlag + 1];

  if (!file) {
    console.error('usage: node scripts/check-part.js <part-file.json> [--module <id>]');
    process.exit(2);
  }
  const abs = path.resolve(ROOT, file);
  if (!fs.existsSync(abs)) {
    console.log(`FILE DOES NOT EXIST: ${file}`);
    process.exit(1);
  }

  /* The part kind is the name before the first separator.  A dash is the
   * usual separator ("theory-molecular-phylogenetics.json"), but the exam
   * part is a single word ("exam.json"), so the dot has to count as a
   * separator too — otherwise "exam.json" is read as a kind of its own
   * and rejected. */
  const base = path.basename(abs);
  const prefix = base.split(/[.-]/)[0];
  const kind = KINDS[prefix];
  if (!kind) {
    console.log(`UNKNOWN PART KIND: "${base}" — expected a name starting with theory-, formulas-, examples-, practice- or exam`);
    process.exit(1);
  }

  /* The module the file belongs to: src/<module>/parts/<file>. */
  const rel = path.relative(ROOT, abs);
  const parts = rel.split(path.sep);
  const moduleId = moduleOverride || parts[1];

  /* The topic ids of the module, so "is this a real topic?" can be answered. */
  let topicIds = null;
  const topicsPath = path.join(ROOT, 'src', moduleId, 'topics.json');
  try {
    if (fs.existsSync(topicsPath)) {
      const raw = JSON.parse(fs.readFileSync(topicsPath, 'utf8'));
      const list = Array.isArray(raw) ? raw : (raw.topics || []);
      topicIds = new Set(list.map((t) => t && t.id).filter(Boolean));
    }
  } catch (e) {
    problem('topics.json', `could not be read — ${e.message}`);
  }

  let text;
  try {
    text = fs.readFileSync(abs, 'utf8');
  } catch (e) {
    console.log(`FILE COULD NOT BE READ: ${e.message}`);
    process.exit(1);
  }

  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    /* JSON.parse's message has the position; turn it into something a person
     * can act on. */
    const m = /position (\d+)/.exec(e.message);
    let where = '';
    if (m) {
      const pos = Number(m[1]);
      const before = text.slice(0, pos);
      const line = before.split('\n').length;
      const col = pos - before.lastIndexOf('\n');
      where = ` (line ${line}, column ${col})`;
      const lineStart = before.lastIndexOf('\n') + 1;
      const lineEnd = text.indexOf('\n', lineStart);
      const snippet = text.slice(lineStart, lineEnd === -1 ? text.length : lineEnd).trim();
      where += `\n      the line is: ${snippet.slice(0, 200)}`;
    }
    console.log(`RESULT: 1 PROBLEM`);
    console.log(`  1. the file is not valid JSON — ${e.message}${where}`);
    process.exit(1);
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    console.log('RESULT: 1 PROBLEM');
    console.log('  1. the file must be a JSON object');
    process.exit(1);
  }

  if (!(kind.key in data)) {
    console.log(`RESULT: 1 PROBLEM`);
    console.log(`  1. the file has no "${kind.key}" key — it should be {"${kind.key}": [ ... ]}`);
    process.exit(1);
  }

  const items = data[kind.key];

  if (kind.item === null) {
    if (!items || typeof items !== 'object') {
      console.log('RESULT: 1 PROBLEM');
      console.log(`  1. "${kind.key}" must be an object`);
      process.exit(1);
    }
    checkExam(items, kind.key, topicIds);
  } else {
    if (!Array.isArray(items)) {
      console.log('RESULT: 1 PROBLEM');
      console.log(`  1. "${kind.key}" must be an array`);
      process.exit(1);
    }
    if (!items.length) {
      console.log('RESULT: 1 PROBLEM');
      console.log(`  1. "${kind.key}" is empty`);
      process.exit(1);
    }
    const seen = new Set();
    items.forEach((item, i) => {
      const where = `${kind.key}[${i}]`;
      if (!item || typeof item !== 'object') { problem(where, 'is not an object'); return; }
      if (kind.item === 'theory') checkTheorySection(item, where, topicIds);
      else if (kind.item === 'formula') checkFormula(item, where, topicIds);
      else if (kind.item === 'example') checkExample(item, where, topicIds);
      else if (kind.item === 'practice') checkPractice(item, where, topicIds);
      if (item.id) {
        if (seen.has(item.id)) problem(where, `duplicate id "${item.id}" inside the file`);
        seen.add(item.id);
        if (moduleId && !item.id.startsWith(moduleId + '-')) {
          problem(where, `id "${item.id}" does not start with "${moduleId}-"`);
        }
      }
    });
  }

  /* Every LaTeX fragment in the file must compile. */
  const strings = [];
  walkStrings(data, [], strings);
  for (const s of strings) {
    if (s.at.endsWith('.latex') || s.at.endsWith('.math')) {
      checkTex(s.at, s.text);
    }
    for (const tex of inlineMathIn(s.text)) {
      checkTex(`${s.at} (inline maths)`, tex);
    }
  }

  if (problems.length) {
    console.log(`RESULT: ${problems.length} PROBLEM${problems.length === 1 ? '' : 'S'}`);
    problems.forEach((p, i) => console.log(`  ${i + 1}. ${p}`));
    process.exit(1);
  }

  const count = kind.item === null ? 1 : items.length;
  console.log(`RESULT: OK — ${base} has ${count} ${kind.item === null ? 'section' : kind.item + (count === 1 ? '' : 's')}`);
  process.exit(0);
}

main();
