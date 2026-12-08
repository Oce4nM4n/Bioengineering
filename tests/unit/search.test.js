/* search.test.js — the site-wide search.
 *
 * Two things are being checked here:
 *
 *   1. the index the build produces.  Every module of the course has to be
 *      represented, every formula card, worked example and practice question
 *      has to be findable, and every record has to point at a page and an
 *      anchor that really exists — a search result that lands on a dead
 *      anchor is worse than no result at all.
 *
 *   2. the client that searches the index.  Its matching rules are what the
 *      reader feels: a title match should beat a mention in the body, and a
 *      query that matches nothing in full should still show what it can.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const { plainText, buildSearchIndex } = require(path.join(ROOT, 'build.js'));

/* ------------------------------------------------------------------ *
 * Turning content into searchable text
 * ------------------------------------------------------------------ */

test('LaTeX is reduced to the words a reader would type', () => {
  const t = plainText('The energy gap \\(\\Delta G = 0.1\\,\\mathrm{eV}\\) comes from \\(\\alpha\\)-helices.');
  assert(!/\\/.test(t), 'no backslash survives', t);
  assert(!/[{}]/.test(t), 'no braces survive', t);
  assert(/Delta/.test(t) && /G/.test(t), 'the symbol names survive', t);
  assert(/alpha/.test(t), 'a Greek command becomes a readable word', t);
  assert(/eV/.test(t), 'a unit inside \\mathrm survives', t);
});

test('HTML is reduced to its text', () => {
  const t = plainText('<p class="x">The <em>membrane</em> stores charge.</p>');
  assert(/membrane/.test(t) && /stores charge/.test(t), 'the words survive', t);
  assert(!/<|>/.test(t), 'no tags survive', t);
});

test('a fraction reads as "over" rather than as markup', () => {
  const t = plainText('\\frac{\\alpha}{\\beta}');
  assert(/over/.test(t), 'the fraction is readable', t);
  assert(!/frac/.test(t), 'the LaTeX command name is not searchable noise', t);
});

/* ------------------------------------------------------------------ *
 * The client
 * ------------------------------------------------------------------ */

function loadClient() {
  const src = fs.readFileSync(path.join(ROOT, 'src', '_shared', 'js', 'search.js'), 'utf8');
  const sandbox = {};
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;
  /* The file guards its own bootstrap on `document`, so it loads in Node. */
  // eslint-disable-next-line no-new-func
  new Function('window', 'self', 'globalThis', src)(sandbox, sandbox, sandbox);
  return sandbox.BIO.search;
}

test('the client splits a query into terms and keeps quoted phrases together', () => {
  const client = loadClient();
  assert.deepEqual(client.tokenize('osmosis'), ['osmosis']);
  assert.deepEqual(client.tokenize('  Hardy   Weinberg '), ['hardy', 'weinberg']);
  assert.deepEqual(client.tokenize('"hardy weinberg" allele'), ['hardy weinberg', 'allele']);
  assert.deepEqual(client.tokenize(''), []);
});

test('a title match outranks a mention in the body', () => {
  const client = loadClient();
  const records = [
    { k: 'topic', t: 'Osmosis and water balance', x: 'nothing relevant here' },
    { k: 'topic', t: 'Membrane transport', x: 'osmosis is the movement of water across a membrane' }
  ];
  const found = client.search(records, client.tokenize('osmosis'), null);
  assert.equal(found.full.length, 2, 'both records match');
  assert.equal(found.full[0].rec.t, 'Osmosis and water balance', 'the title match comes first');
});

test('every term has to match before a record counts as a full match', () => {
  const client = loadClient();
  const records = [
    { k: 'topic', t: 'Membrane transport', x: 'osmosis and diffusion' },
    { k: 'topic', t: 'Osmosis', x: 'osmosis only' }
  ];
  const found = client.search(records, client.tokenize('osmosis diffusion'), null);
  assert.equal(found.full.length, 1, 'one record matches both words');
  assert.equal(found.full[0].rec.t, 'Membrane transport');
  assert.equal(found.partial.length, 1, 'the other is kept as a partial match');
});

test('a quoted phrase is worth more than the same words scattered', () => {
  const client = loadClient();
  const records = [
    { k: 'topic', t: 'A topic', x: 'hardy weinberg equilibrium' },
    { k: 'topic', t: 'Hardy–Weinberg equilibrium', x: 'x' }
  ];
  const found = client.search(records, client.tokenize('"hardy weinberg"'), null);
  assert.equal(found.full[0].rec.t, 'Hardy–Weinberg equilibrium', 'the phrase in the title wins');
});

test('the filter can narrow the search to one module or one kind', () => {
  const client = loadClient();
  const records = [
    { k: 'formula', m: 'bio1', t: 'Osmosis', x: 'osmosis' },
    { k: 'topic', m: 'bio2', t: 'Osmosis again', x: 'osmosis' }
  ];
  const byModule = client.search(records, client.tokenize('osmosis'), (r) => r.m === 'bio2');
  assert.equal(byModule.full.length, 1);
  assert.equal(byModule.full[0].rec.m, 'bio2');
  const byKind = client.search(records, client.tokenize('osmosis'), (r) => r.k === 'formula');
  assert.equal(byKind.full.length, 1);
  assert.equal(byKind.full[0].rec.k, 'formula');
});

/* ------------------------------------------------------------------ *
 * The index the build produces
 * ------------------------------------------------------------------ */

const index = buildSearchIndex();

test('the index covers every module of the course', () => {
  const course = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', '_shared', 'data', 'course.json'), 'utf8'));
  for (const m of course.modules) {
    const records = index.records.filter((r) => r.m === m.id);
    assert(records.length > 0, `${m.id} has indexed records`);
  }
  assert.equal(index.modules.length, course.modules.length, 'every module is listed');
});

test('every record has a title, some text, a kind and a target', () => {
  const kinds = new Set(['module', 'topic', 'theory', 'formula', 'example', 'practice', 'focus', 'qtype', 'trap', 'examitem', 'exercise', 'calc', 'sim', 'glossary', 'table', 'unit', 'examnotes', 'exampaper']);
  for (const r of index.records) {
    assert(r.t && r.t.trim().length > 0, 'record has a title', JSON.stringify(r).slice(0, 120));
    assert(r.x && r.x.trim().length > 0, 'record has searchable text', `${r.k} ${r.t}`);
    assert(kinds.has(r.k), 'record has a known kind', r.k);
    assert(/^[a-z0-9]+\/[a-zA-Z0-9-]+\.html(#[^#]+)?$/.test(r.u), 'record points at a module page', r.u);
  }
});

/* The course publishes an exam-question list for every module and an
 * exercise sheet for four of them.  Those are the documents a student
 * means when they ask "which exam question was about turgor pressure?" —
 * so every one of their items has to be findable. */
test("the course's published exam questions and exercises are all indexed", () => {
  const course = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', '_shared', 'data', 'course.json'), 'utf8'));
  let examItems = 0;
  let exerciseParts = 0;

  for (const m of course.modules) {
    const dir = path.join(ROOT, 'src', m.id);
    const srcPath = path.join(dir, 'source-items.json');
    if (!fs.existsSync(srcPath)) continue;
    const src = JSON.parse(fs.readFileSync(srcPath, 'utf8'));
    const urls = new Set(index.records.filter((r) => r.m === m.id).map((r) => r.u));

    for (const g of (src.examList && src.examList.groups) || []) {
      for (const it of g.items) {
        examItems++;
        assert(urls.has(`${m.id}/exam.html#${it.id}`), `${m.id} published exam item ${it.id} is indexed`);
      }
    }
    for (const q of (src.exercises && src.exercises.questions) || []) {
      for (const p of q.parts) {
        exerciseParts++;
        assert(urls.has(`${m.id}/exam.html#${p.id}`), `${m.id} published exercise ${p.id} is indexed`);
      }
    }
  }

  assert(examItems > 100, 'the published exam-question lists are indexed', `${examItems} items`);
  assert(exerciseParts > 40, 'the published exercise sheets are indexed', `${exerciseParts} parts`);
});

test('a published exercise can be found by the words in its question', () => {
  const client = loadClient();
  const records = index.records.filter((r) => r.k === 'exercise');
  const target = records.find((r) => /ATP/i.test(r.x) && /kJ/i.test(r.x));
  assert(target, 'the ATP exercise is indexed');
  const found = client.search(records, client.tokenize('molar mass ATP 507'), null);
  assert(found.full.length > 0, 'the exercise is found by its own numbers');
  assert(found.full[0].rec.u === target.u, 'the right exercise is found first');
});

test('every formula card, worked example and practice question is indexed', () => {
  const MODULES = require(path.join(ROOT, 'scripts', 'lib', 'modules.js'));
  const course = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', '_shared', 'data', 'course.json'), 'utf8'));
  for (const m of course.modules) {
    const dir = path.join(ROOT, 'src', m.id);
    if (!fs.existsSync(path.join(dir, 'module.json'))) continue;
    const content = MODULES.loadContent(dir);
    const urls = new Set(index.records.filter((r) => r.m === m.id).map((r) => r.u));

    for (const f of content.formulas || []) {
      assert(urls.has(`${m.id}/formulas.html#${f.id}`), `${m.id} formula ${f.id} is indexed`);
    }
    for (const e of content.examples || []) {
      assert(urls.has(`${m.id}/examples.html#${e.id}`), `${m.id} example ${e.id} is indexed`);
    }
    for (const q of ((content.exam || {}).practice || [])) {
      assert(urls.has(`${m.id}/exam.html#${q.id}`), `${m.id} practice question ${q.id} is indexed`);
    }
  }
});

test('the index contains no markup', () => {
  for (const r of index.records) {
    assert(!/<[a-z/]/i.test(r.x), 'no HTML tag in the indexed text', `${r.k} ${r.t}`);
    assert(!/\\/.test(r.x), 'no LaTeX left in the indexed text', `${r.k} ${r.t}`);
  }
});

/* When the site has been built, every record must land on a real anchor. */
test('every search result lands on a page and an anchor that exist', (t) => {
  const site = path.join(ROOT, 'site');
  if (!fs.existsSync(path.join(site, 'index.html'))) {
    t.skip('the site has not been built');
    return;
  }
  /* The topic records point at the anchors of the theory page, which is the
   * one page whose anchors are generated from the topic spine. */
  const pages = new Map();
  for (const r of index.records.filter((x) => x.u.includes('#'))) {
    const [file, anchor] = r.u.split('#');
    if (!pages.has(file)) {
      const full = path.join(site, file);
      pages.set(file, fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : null);
    }
    const html = pages.get(file);
    assert(html !== null, `${file} exists in the built site`);
    assert(html.includes(`id="${anchor}"`), `${r.u} points at an anchor that exists`);
  }
});
