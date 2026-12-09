/* build.js — static site generator for the 27020 Bioengineering platform.
 *
 * Reads   src/_shared/data/course.json
 *         src/<module>/module.json, content.json, calculators.js, sims.js
 * Writes  site/index.html            — the central landing page
 *         site/<module>/*.html        — one page per section of each module
 *         site/assets/**              — css, js, katex, fonts
 *
 * Maths in content is written as \( ... \) for inline and \[ ... \] for
 * display; it is rendered to HTML at build time so pages work without
 * JavaScript and print correctly.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const katex = require('katex');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const SHARED = path.join(SRC, '_shared');

/* The output directory can be overridden with `--out=<dir>`.  The default is
 * the shared `site/` tree.  The override exists so that agents working on
 * different modules in parallel can each build the whole site into their own
 * private directory and check the rendered HTML without racing each other
 * over the shared one.  The structure of the output is identical either way,
 * so the relative asset paths are unaffected. */
const outArg = (process.argv.find((a) => a.startsWith('--out=')) || '').split('=')[1];
const SITE = outArg ? path.resolve(ROOT, outArg) : path.join(ROOT, 'site');
const ASSETS = path.join(SITE, 'assets');

const ALG = require('./src/_shared/js/algebra.js');
const UNITS = require('./src/_shared/js/units.js');
const CALC = require('./src/_shared/js/calculator.js');
const SIMS = require('./src/_shared/js/sims.js');
const marked = require('marked');

/* ------------------------------------------------------------------ *
 * Small helpers
 * ------------------------------------------------------------------ */

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function rmrf(p) {
  if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
}

function mkdirp(p) {
  fs.mkdirSync(p, { recursive: true });
}

/* ------------------------------------------------------------------ *
 * Internal link check
 * ------------------------------------------------------------------ */

/* Every internal link on every generated page has to resolve to a file in
 * the output tree.  The end-to-end suite checks the same thing, but only
 * after a browser has loaded every page; catching it here means a broken
 * link fails the build that introduced it rather than a test run an hour
 * later.  A cross-module link that forgets its `../` is exactly the kind of
 * mistake this catches: it looks right in the source and is 404 everywhere. */

const EXTERNAL_HREF = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

function htmlFilesIn(dir, out) {
  const files = out || [];
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch (e) {
    return files;
  }
  for (const entry of entries) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) htmlFilesIn(p, files);
    else if (entry.name.endsWith('.html')) files.push(p);
  }
  return files;
}

/**
 * Check every internal href/src in the generated site.
 *
 * @param {string} siteRoot  the directory the site was written to
 * @returns {{checked:number, broken:Array<{page:string, href:string}>}}
 */
function checkInternalLinks(siteRoot) {
  const broken = [];
  let checked = 0;

  for (const file of htmlFilesIn(siteRoot)) {
    const html = fs.readFileSync(file, 'utf8');
    const pageDir = path.dirname(file);
    const seen = new Set();
    const re = /(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
    let m;
    while ((m = re.exec(html))) {
      const raw = (m[1] !== undefined ? m[1] : m[2] || '').trim();
      if (!raw || raw.startsWith('#')) continue;
      if (EXTERNAL_HREF.test(raw)) continue;

      /* Drop the fragment and the query: only the file has to exist. */
      const target = raw.split('#')[0].split('?')[0];
      if (!target) continue;
      if (seen.has(target)) continue;
      seen.add(target);
      checked++;

      let decoded = target;
      try {
        decoded = decodeURIComponent(target);
      } catch (e) {
        /* A malformed escape is itself a broken link. */
      }

      const abs = path.resolve(pageDir, decoded);
      let ok = false;
      try {
        ok = fs.existsSync(abs);
        if (ok && fs.statSync(abs).isDirectory()) {
          ok = fs.existsSync(path.join(abs, 'index.html'));
        }
        if (!ok && path.extname(abs) === '') {
          ok = fs.existsSync(abs + '.html');
        }
      } catch (e) {
        ok = false;
      }

      if (!ok) broken.push({ page: path.relative(siteRoot, file), href: raw });
    }
  }

  return { checked, broken };
}

function copyDir(from, to) {
  mkdirp(to);
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dst = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dst);
    else fs.copyFileSync(src, dst);
  }
}

const AMP = String.fromCharCode(38);
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, AMP + 'amp;')
    .replace(/</g, AMP + 'lt;')
    .replace(/>/g, AMP + 'gt;')
    .replace(/"/g, AMP + 'quot;')
    .replace(/'/g, AMP + '#39;');
}

function slug(s) {
  return String(s).toLowerCase()
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/* ------------------------------------------------------------------ *
 * Maths rendering (build time)
 * ------------------------------------------------------------------ */

function texToHtml(tex, displayMode) {
  try {
    return katex.renderToString(tex, {
      displayMode: !!displayMode,
      throwOnError: false,
      strict: false,
      output: 'html'
    });
  } catch (err) {
    return `<code>${esc(tex)}</code>`;
  }
}

/** Replace \( ... \) and \[ ... \] inside an HTML string with rendered maths. */
function renderMath(html) {
  if (!html) return '';
  let out = String(html);
  out = out.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => texToHtml(tex.trim(), true));
  out = out.replace(/\\\((.+?)\\\)/g, (_, tex) => texToHtml(tex.trim(), false));
  return out;
}

/** Render a bare LaTeX string as a display equation. */
function displayMath(tex) {
  /* The data-rendered marker matters: the browser-side maths helper also
   * looks for .math-display blocks, and without the marker it would take
   * the *rendered glyphs* of this equation as if they were LaTeX source
   * and typeset them a second time — flattening every fraction, exponent
   * and subscript into a single line of text. */
  return `<div class="math-display" data-rendered="1">${texToHtml(tex, true)}</div>`;
}

/* ------------------------------------------------------------------ *
 * Fields that ARE mathematics
 *
 * The content stores its mathematics in two different ways.  Prose fields
 * wrap an equation in \( ... \) or \[ ... \], and renderMath() deals with
 * those.  But the fields whose whole job is to hold an equation — a step's
 * calculation, a formula's rearrangement, a variable's symbol — store it
 * *bare*, with no delimiters, because the field name already says "this
 * is mathematics".  Those strings were being emitted as literal text, so
 * a reader saw \frac{...}{...} instead of a fraction.
 *
 * A bare string cannot simply be handed to KaTeX, because in this corpus
 * one equation ends with a short piece of prose after it:
 *
 *     (4.7 × 10¹⁰)/(1.2 × 10⁶) ≈ 3.9 × 10⁴  — so roughly one excess
 *     charge per 40 000 potassium ions
 *
 * KaTeX would typeset that tail as italic letters.  So the field is split
 * at the em dash that separates the two, and only the equation is
 * typeset.  The split has to ignore em dashes inside a LaTeX group, so
 * the string is walked with the brace depth counted rather than matched
 * with a regular expression.
 * ------------------------------------------------------------------ */

/* An em dash (U+2014) or en dash (U+2013) standing on its own, with
 * whitespace on both sides.  A hyphen is not a boundary: it is far more
 * often a minus sign. */
function splitMathAndProse(tex) {
  const raw = String(tex);
  let depth = 0;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === '\\') { i++; continue; }        /* an escaped character */
    if (ch === '{') { depth++; continue; }
    if (ch === '}') { depth--; continue; }
    if (depth !== 0) continue;
    if (ch !== '—' && ch !== '–') continue;
    const before = raw[i - 1] || ' ';
    const after = raw[i + 1] || ' ';
    if (!/\s/.test(before) || !/\s/.test(after)) continue;
    const math = raw.slice(0, i).trim();
    const prose = raw.slice(i + 1).trim();
    if (math && prose) return { math, prose };
  }
  return { math: raw.trim(), prose: '' };
}

/**
 * Typeset a field that is, by construction, mathematics.
 * `displayMode` picks KaTeX's display (centred, its own scroll box) or
 * inline rendering.
 */
function renderMathField(tex, displayMode) {
  if (!tex) return '';
  const { math, prose } = splitMathAndProse(tex);
  if (!math) return esc(prose);
  const html = texToHtml(math, displayMode);
  if (!prose) return html;
  return `${html} — ${esc(prose)}`;
}

/* ------------------------------------------------------------------ *
 * Module discovery
 * ------------------------------------------------------------------ */

const course = readJson(path.join(SHARED, 'data', 'course.json'));
const moduleIds = course.modules.map((m) => m.id);

/* Site-wide reference data shared by every module. */
const glossaryData = (() => {
  const p = path.join(SHARED, 'data', 'glossary-shared.json');
  return fs.existsSync(p) ? readJson(p) : { glossary: [] };
})();

const tablesData = (() => {
  const p = path.join(SHARED, 'data', 'tables-shared.json');
  return fs.existsSync(p) ? readJson(p) : { tables: [] };
})();

/* ------------------------------------------------------------------ *
 * Past exam papers (E25, F26) and Studoku content — shared data
 * loaded once at build time, then indexed and rendered as dedicated
 * pages plus search records.
 * ------------------------------------------------------------------ */

const examsData = (() => {
  const exams = {};
  const dir = path.join(SHARED, 'data', 'exams');
  if (!fs.existsSync(dir)) return exams;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
    const id = f.replace(/\.json$/, '');
    exams[id] = readJson(path.join(dir, f));
  }
  return exams;
})();

const studokuData = (() => {
  const studoku = {};
  const dir = path.join(SHARED, 'data', 'studoku');
  if (!fs.existsSync(dir)) return studoku;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
    const id = f.replace(/\.json$/, '');
    studoku[id] = readJson(path.join(dir, f));
  }
  return studoku;
})();

/* A module that is listed in course.json but has not been written yet is
 * reported loudly and skipped, rather than aborting the whole build.  That
 * keeps the platform buildable and testable while modules are still being
 * written, and it makes an unfinished module impossible to overlook: the
 * warning appears in the build output and in the build manifest. */
const missingModules = [];
const modules = moduleIds.filter((id) => {
  const dir = path.join(SRC, id);
  const metaPath = path.join(dir, 'module.json');
  if (fs.existsSync(dir) && fs.existsSync(metaPath)) return true;
  missingModules.push(id);
  return false;
}).map((id) => {
  const dir = path.join(SRC, id);
  const meta = require('./scripts/lib/modules.js').loadMeta(dir);
  const content = require('./scripts/lib/modules.js').loadContent(dir);
  /* The course's own published exam-question list and exercise sheet, as
   * extracted from the source PDFs.  Optional: a module without a source
   * document simply has no section on its exam page. */
  const sourceItemsPath = path.join(dir, 'source-items.json');
  const sourceItems = fs.existsSync(sourceItemsPath)
    ? JSON.parse(fs.readFileSync(sourceItemsPath, 'utf8'))
    : null;
  return { id, dir, meta, content, sourceItems, scripts: [] };
});

if (missingModules.length) {
  console.warn(
    `WARNING: ${missingModules.length} module(s) listed in course.json have no module.json and were skipped: ${missingModules.join(', ')}`
  );
}

/* ------------------------------------------------------------------ *
 * Load each module's calculator / simulation scripts
 *
 * Module scripts are plain browser scripts that assume a global BIO:
 *   (function (root) { root.BIO.calculators.register({...}); })(window);
 * They are evaluated in an isolated sandbox here so the build can list them
 * and check for duplicates.
 * ------------------------------------------------------------------ */

for (const mod of modules) {
  const sandbox = {};
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.BIO = { Algebra: ALG, Units: UNITS, calculators: CALC, sims: SIMS };
  sandbox.console = console;

  /* A module's interactives may be one file (`calculators.js`) or a
   * directory of files (`calculators/*.js`), one per calculator, so that
   * several agents can write them at the same time without touching the
   * same file.  Files are read in name order, which is also the order
   * they appear on the page. */
  const scriptFiles = [];
  for (const name of ['calculators.js', 'sims.js']) {
    const file = path.join(mod.dir, name);
    if (fs.existsSync(file)) scriptFiles.push(file);
  }
  for (const dirName of ['calculators', 'sims']) {
    const d = path.join(mod.dir, dirName);
    if (!fs.existsSync(d)) continue;
    for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.js')).sort()) {
      scriptFiles.push(path.join(d, f));
    }
  }

  /* The registry is global, so the calculators and simulations this module
   * registers are the ones that appeared while its own files were being
   * read.  Remembering that slice here is what keeps one module's
   * calculators off another module's pages. */
  const beforeCalc = CALC.all().length;
  const beforeSim = SIMS.all().length;

  for (const file of scriptFiles) {
    const code = fs.readFileSync(file, 'utf8');
    try {
      vm.runInNewContext(code, sandbox, { filename: file });
    } catch (err) {
      throw new Error(`Error evaluating ${file}:\n${err.stack || err.message}`);
    }
    mod.scripts.push(path.relative(mod.dir, file));
  }

  mod.calculators = CALC.all().slice(beforeCalc);
  mod.simulations = SIMS.all().slice(beforeSim);
}

/* ------------------------------------------------------------------ *
 * Content rendering
 * ------------------------------------------------------------------ */

function findFormula(mod, id) {
  return (mod.content.formulas || []).find((f) => f.id === id) || null;
}
function findExample(mod, id) {
  return (mod.content.examples || []).find((e) => e.id === id) || null;
}
function findTopic(mod, id) {
  return (mod.meta.topics || []).find((t) => t.id === id) || null;
}
function findCalc(id) {
  return CALC.byId(id) || null;
}
function findSim(id) {
  return SIMS.byId(id) || null;
}

const PRIORITY_LABEL = { high: 'High priority', medium: 'Medium priority', low: 'Low priority' };

function priorityPill(p) {
  return `<span class="pill pill-${esc(p)}">${esc(PRIORITY_LABEL[p] || p)}</span>`;
}

function renderBlocks(blocks, mod) {
  if (!blocks || !blocks.length) return '';
  return blocks.map((b) => renderBlock(b, mod)).join('\n');
}

function renderBlock(b, mod) {
  const t = b.type;
  switch (t) {
    case 'p':
      return `<p>${renderMath(b.html)}</p>`;

    case 'text':
      return renderMath(b.html);

    case 'html':
      return renderMath(b.html);

    case 'note': {
      const variant = b.variant ? ` callout-${b.variant}` : '';
      const title = b.title ? `<div class="callout-title">${esc(b.title)}</div>` : '';
      return `<div class="callout${variant}">${title}${renderMath(b.html)}</div>`;
    }

    case 'list': {
      const items = (b.items || []).map((i) => `<li>${renderMath(i)}</li>`).join('');
      return `${b.title ? `<div class="formula-section-title" style="margin-top:1rem">${esc(b.title)}</div>` : ''}<ul>${items}</ul>`;
    }

    case 'equation':
      return `${displayMath(b.latex)}${b.caption ? `<p class="xsmall muted center">${renderMath(b.caption)}</p>` : ''}`;

    case 'formula': {
      const f = findFormula(mod, b.formulaId);
      if (!f) return `<div class="callout callout-mistake"><div class="callout-title">Missing formula</div><p>No formula with id "${esc(b.formulaId)}".</p></div>`;
      return renderFormulaCard(f, mod, true);
    }

    case 'example': {
      const e = findExample(mod, b.exampleId);
      if (!e) return `<div class="callout callout-mistake"><div class="callout-title">Missing example</div><p>No example with id "${esc(b.exampleId)}".</p></div>`;
      return renderExample(e, mod, true);
    }

    case 'figure':
      return `<figure class="figure">${b.html}<figcaption>${renderMath(b.caption || '')}</figcaption></figure>`;

    case 'table': {
      const head = (b.head || []).map((h) => `<th>${renderMath(h)}</th>`).join('');
      const rows = (b.rows || []).map((r) => `<tr>${r.map((c) => `<td>${renderMath(c)}</td>`).join('')}</tr>`).join('');
      const caption = b.caption ? `<caption class="xsmall muted">${renderMath(b.caption)}</caption>` : '';
      return `<div class="table-scroll"><table>${caption}<thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    }

    case 'details':
      return `<details class="explain"><summary>${esc(b.title)}</summary><div class="explain-body">${renderMath(b.html)}</div></details>`;

    case 'calculator': {
      const spec = findCalc(b.calcId);
      if (!spec) return `<div class="callout callout-mistake"><div class="callout-title">Missing calculator</div><p>No calculator with id "${esc(b.calcId)}".</p></div>`;
      return `<div data-calc="${esc(b.calcId)}"></div>`;
    }

    case 'simulation': {
      const spec = findSim(b.simId);
      if (!spec) return `<div class="callout callout-mistake"><div class="callout-title">Missing simulation</div><p>No simulation with id "${esc(b.simId)}".</p></div>`;
      return `<div data-sim="${esc(b.simId)}"></div>`;
    }

    case 'quote':
      return `<blockquote>${renderMath(b.html)}${b.cite ? `<p class="xsmall">— ${esc(b.cite)}</p>` : ''}</blockquote>`;

    case 'spacer':
      return '<div style="height:1rem"></div>';

    default:
      return `<div class="callout callout-mistake"><div class="callout-title">Unknown block type</div><p>${esc(String(t))}</p></div>`;
  }
}

function renderFormulaCard(f, mod, inline) {
  const vars = (f.variables || []).map((v) =>
    `<tr><td>${renderMathField(v.symbol, false)}</td><td>${esc(v.name)}</td><td>${esc(v.unit || '—')}</td><td>${renderMath(v.description || '')}</td></tr>`
  ).join('');

  const rearr = (f.rearrangements || []).map((r) =>
    `<li>${r.for ? `<strong>For ${renderMathField(r.for, false)}:</strong> ` : ''}${renderMathField(r.latex || r.expression || '', false)}${r.note ? ` — ${renderMath(r.note)}` : ''}</li>`
  ).join('');

  const assumptions = (f.assumptions || []).map((a) => `<li>${renderMath(a)}</li>`).join('');
  const recognise = (f.recognise || f.recognize || []).map((a) => `<li>${renderMath(a)}</li>`).join('');
  const mistakes = (f.commonMistakes || []).map((a) => `<li>${renderMath(a)}</li>`).join('');

  const derivedFrom = (f.derivedFrom || []).map((d) =>
    `<li>${d.name ? `<strong>${esc(d.name)}</strong> — ` : ''}${renderMathField(d.latex || '', false)}${d.note ? ` — ${renderMath(d.note)}` : ''}${d.id ? ` <a href="#${esc(d.id)}" class="xsmall link">(formula: ${esc(d.id)})</a>` : ''}</li>`
  ).join('');

  const alternativeForms = (f.alternativeForms || []).map((a) =>
    `<li>${a.for ? `<strong>For ${renderMathField(a.for, false)}:</strong> ` : ''}${renderMathField(a.latex || a.expression || '', false)}${a.note ? ` — ${renderMath(a.note)}` : ''}</li>`
  ).join('');

  const links = [];
  (f.calculatorIds || []).forEach((id) => {
    if (findCalc(id)) links.push(`<a href="calculators.html#${esc(id)}">Calculator: ${esc(findCalc(id).name)}</a>`);
  });
  (f.exampleIds || []).forEach((id) => {
    const e = findExample(mod, id);
    if (e) links.push(`<a href="examples.html#${esc(id)}">Example: ${esc(e.title)}</a>`);
  });
  (f.topicIds || []).forEach((id) => {
    const tp = findTopic(mod, id);
    if (tp) links.push(`<a href="theory.html#topic-${esc(id)}">Theory: ${esc(tp.title)}</a>`);
  });

  const we = f.workedExample;

  return `
<div class="formula-card" id="${esc(f.id)}">
  <h3>${esc(f.name)}</h3>
  ${f.priority ? priorityPill(f.priority) : ''}
  <div class="formula-expr">${displayMath(f.latex)}</div>
  ${f.summary ? `<p class="small muted">${renderMath(f.summary)}</p>` : ''}
  ${vars ? `<div class="formula-section-title">Variables</div><div class="table-scroll"><table class="formula-vars"><thead><tr><th>Symbol</th><th>Quantity</th><th>Unit</th><th>Meaning</th></tr></thead><tbody>${vars}</tbody></table></div>` : ''}
  ${f.whenToUse ? `<div class="formula-section-title">When to use it</div><p class="small">${renderMath(f.whenToUse)}</p>` : ''}
  ${recognise ? `<div class="formula-section-title">How to recognise it</div><ul>${recognise}</ul>` : ''}
  ${rearr ? `<div class="formula-section-title">Rearrangements</div><ul class="rearrangements">${rearr}</ul>` : ''}
  ${derivedFrom ? `<div class="formula-section-title">Derived from (parent formulae)</div><ul>${derivedFrom}</ul>` : ''}
  ${alternativeForms ? `<div class="formula-section-title">Alternative forms</div><ul class="rearrangements">${alternativeForms}</ul>` : ''}
  ${assumptions ? `<div class="formula-section-title">Assumptions & limits</div><ul>${assumptions}</ul>` : ''}
  ${we ? `<div class="formula-section-title">Worked example</div>
    <p class="small"><strong>${renderMath(we.question)}</strong></p>
    ${(we.steps || []).map((s) => `<p class="step-math small">${renderMath(s.text || s)}</p>`).join('')}
    <div class="answer-box"><div class="answer-label">Answer</div><p>${renderMath(we.answer)}</p></div>` : ''}
  ${mistakes ? `<div class="formula-section-title">Common mistakes</div><ul>${mistakes}</ul>` : ''}
  ${links.length ? `<div class="topic-card-links">${links.join(' ')}</div>` : ''}
</div>`;
}

function renderExample(e, mod, inline) {
  const links = [];
  (e.formulaIds || []).forEach((id) => {
    const f = findFormula(mod, id);
    if (f) links.push(`<a href="formulas.html#${esc(id)}">${esc(f.name)}</a>`);
  });
  (e.topicIds || []).forEach((id) => {
    const tp = findTopic(mod, id);
    if (tp) links.push(`<a href="theory.html#topic-${esc(id)}">${esc(tp.title)}</a>`);
  });

  const steps = (e.steps || []).map((s) => {
    const text = s.text ? renderMath(s.text) : '';
    const math = s.math ? `<div class="step-math">${renderMathField(s.math, true)}</div>` : '';
    const reason = s.reasoning ? `<div class="step-reasoning">${renderMath(s.reasoning)}</div>` : '';
    return `<li>${text}${math}${reason}</li>`;
  }).join('');

  const verification = (e.verification || []).map((v) => `<li>${renderMath(v)}</li>`).join('');
  const mistakes = (e.commonMistakes || []).map((v) => `<li>${renderMath(v)}</li>`).join('');
  const alternatives = (e.alternatives || []).map((v) => `<li>${renderMath(v)}</li>`).join('');

  return `
<div class="example" id="${esc(e.id)}">
  <div class="example-head">
    <h3>${esc(e.title)}</h3>
    <div class="row">
      ${e.category ? `<span class="pill pill-accent">${esc(e.category)}</span>` : ''}
      ${e.difficulty ? `<span class="pill">${esc(e.difficulty)}</span>` : ''}
    </div>
  </div>
  <div class="example-body">
    ${e.prompt ? `<p><strong>${renderMath(e.prompt)}</strong></p>` : ''}
    ${e.given ? `<div class="formula-section-title">Given</div><ul>${e.given.map((g) => `<li>${renderMath(g)}</li>`).join('')}</ul>` : ''}
    ${e.recognise ? `<div class="callout callout-key"><div class="callout-title">How to recognise this problem type</div><p>${renderMath(e.recognise)}</p></div>` : ''}
    ${e.concepts && e.concepts.length ? `<div class="formula-section-title">Concepts needed</div><ul>${e.concepts.map((c) => `<li>${renderMath(c)}</li>`).join('')}</ul>` : ''}
    ${steps ? `<div class="formula-section-title">Solution</div><ol class="steps">${steps}</ol>` : ''}
    <div class="answer-box">
      <div class="answer-label">Answer</div>
      <p>${renderMath(e.answer)}</p>
      ${e.units ? `<p class="xsmall muted">${esc(e.units)}</p>` : ''}
    </div>
    ${verification ? `<div class="formula-section-title">How to check the result</div><ul class="check-list">${verification}</ul>` : ''}
    ${mistakes ? `<div class="callout callout-mistake"><div class="callout-title">Common mistakes</div><ul>${mistakes}</ul></div>` : ''}
    ${alternatives ? `<div class="formula-section-title">Alternative approaches</div><ul>${alternatives}</ul>` : ''}
    ${links.length ? `<div class="topic-card-links">${links.join(' ')}</div>` : ''}
  </div>
</div>`;
}

function renderQuizItem(q, mod) {
  const links = [];
  (q.topicIds || []).forEach((id) => {
    const tp = findTopic(mod, id);
    if (tp) links.push(`<a href="theory.html#topic-${esc(id)}">${esc(tp.title)}</a>`);
  });
  (q.formulaIds || []).forEach((id) => {
    const f = findFormula(mod, id);
    if (f) links.push(`<a href="formulas.html#${esc(id)}">${esc(f.name)}</a>`);
  });

  let options = '';
  if (q.options && q.options.length) {
    const items = q.options.map((o, i) => {
      const value = typeof o === 'string' ? String.fromCharCode(97 + i) : (o.value || String.fromCharCode(97 + i));
      const label = typeof o === 'string' ? o : o.label;
      return `<li><label><input type="radio" name="${esc(q.id)}" value="${esc(value)}"> ${renderMath(label)}</label></li>`;
    }).join('');
    options = `<ul class="mcq-options" data-correct="${esc(q.correct != null ? (typeof q.correct === 'string' ? q.correct : String.fromCharCode(97 + q.correct)) : '')}">${items}</ul>`;
  }

  const solution = q.solutionSteps && q.solutionSteps.length
    ? `<ol class="steps">${q.solutionSteps.map((s) => {
        const text = s.text ? renderMath(s.text) : '';
        const math = s.math ? `<div class="step-math">${renderMathField(s.math, true)}</div>` : '';
        return `<li>${text}${math}</li>`;
      }).join('')}</ol>`
    : renderMath(q.solution || '');

  return `
<div class="quiz-item" id="${esc(q.id)}">
  <div class="quiz-head">
    <p class="quiz-q">${renderMath(q.question)}</p>
  </div>
  <div class="quiz-meta">
    ${q.type ? `<span class="pill">${esc(q.type)}</span>` : ''}
    ${q.difficulty ? `<span class="pill pill-${q.difficulty === 'hard' ? 'high' : q.difficulty === 'medium' ? 'medium' : 'low'}">${esc(q.difficulty)}</span>` : ''}
    ${q.source ? `<span class="pill">${esc(q.source)}</span>` : ''}
  </div>
  ${options}
  <details class="quiz-answer">
    <summary>Show the solution</summary>
    <div class="quiz-answer-body">
      ${q.answer ? `<div class="answer-label">Answer</div><p>${renderMath(q.answer)}</p>` : ''}
      ${solution}
      ${q.note ? `<div class="callout callout-exam"><div class="callout-title">Exam note</div><p>${renderMath(q.note)}</p></div>` : ''}
      ${links.length ? `<div class="topic-card-links">${links.join(' ')}</div>` : ''}
    </div>
  </details>
</div>`;
}

/* ------------------------------------------------------------------ *
 * The original course material
 *
 * Every module of the course publishes a "list of possible exam problems",
 * and four of them come with an exercise sheet as well.  Those documents
 * are reproduced here — they are the course's own material, they carry no
 * answers, and they are what a student means when they ask "which exam
 * question was about turgor pressure?".  Each item gets an anchor so the
 * site-wide search can point straight at it.
 * ------------------------------------------------------------------ */

function renderExamSourceList(list) {
  const groups = (list.groups || []).map((g) => `
<div class="card">
  <h3>${esc(g.title)}</h3>
  <ol class="source-list">
    ${g.items.map((it) => `
    <li id="${esc(it.id)}"><span class="source-item-text">${esc(it.text)}</span></li>`).join('')}
  </ol>
</div>`).join('');

  return `
<div class="card">
  <h3>${esc(list.title || 'List of possible exam problems')}</h3>
  <p class="xsmall muted">Source: <code>${esc(list.sourceFile)}</code>${list.date ? ` · ${esc(list.date)}` : ''}</p>
  ${list.note ? `<div class="callout callout-note"><div class="callout-title">As the course puts it</div><p>${esc(list.note)}</p></div>` : ''}
</div>
${groups}`;
}

function renderExerciseSheet(sheet) {
  const questions = (sheet.questions || []).map((q) => `
<div class="card">
  <h3>${esc(q.number)}. ${esc(q.title)}</h3>
  ${q.intro ? `<p class="small">${esc(q.intro)}</p>` : ''}
  ${q.parts.length ? `<ol class="source-list">
    ${q.parts.map((p) => `
    <li id="${esc(p.id)}">
      <div class="source-item-head"><span class="pill">${esc(p.label)}</span> <strong>${esc(p.title)}</strong></div>
      ${p.text ? `<p class="small">${esc(p.text)}</p>` : ''}
      ${p.quiz && p.quiz.length ? `<p class="xsmall muted">DTU Learn quiz: ${p.quiz.map(esc).join(', ')}</p>` : ''}
    </li>`).join('')}
  </ol>` : '<p class="small muted">This question has no separate parts.</p>'}
</div>`).join('');

  return `
<div class="card">
  <h3>${esc(sheet.title || 'Exercise sheet')}</h3>
  <p class="xsmall muted">Source: <code>${esc(sheet.sourceFile)}</code></p>
  ${sheet.header ? `<details class="details"><summary>How to work with these exercises</summary><p class="small">${esc(sheet.header)}</p></details>` : ''}
</div>
${questions}`;
}

function renderSourceMaterial(mod) {
  const src = mod.sourceItems;
  if (!src) return '';
  const parts = [];
  if (src.examList && (src.examList.groups || []).length) parts.push(renderExamSourceList(src.examList));
  if (src.exercises && (src.exercises.questions || []).length) parts.push(renderExerciseSheet(src.exercises));
  if (!parts.length) return '';
  return `
<h2 id="exam-source">The original course material</h2>
<p class="section-intro">These are the course's own published documents — the list of possible exam problems, and (where the course publishes one) the exercise sheet — reproduced as they were issued. They are here to be searched: find the question you remember and see what it was really about. The practice questions above are written for this site; these are the originals.</p>
${parts.join('\n')}`;
}

/* ------------------------------------------------------------------ *
 * Exam workflow pages (markdown in docs/exam-workflows/, rendered with
 * KaTeX math and the standard page shell).
 * ------------------------------------------------------------------ */

/* Decide whether a <code> span holds LaTeX math (KaTeX-render it) or a
 * plain identifier / file path (leave as monospace text). */
function isMathCode(text) {
  /* Simple identifier: letters, numbers, hyphens, underscores only. */
  if (/^[a-zA-Z0-9\-_]+$/.test(text)) return false;
  /* File path: contains / or ends with a known extension. */
  if (text.includes('/') || /\.(md|json|pdf|py|js|txt|csv|html)$/i.test(text)) return false;
  /* URL. */
  if (/^https?:\/\//i.test(text)) return false;
  /* Everything else: treat as math. */
  return true;
}

function renderWorkflowsPage(mod) {
  const mdPath = path.join(ROOT, 'docs', 'exam-workflows', `${mod.id}-workflows.md`);
  if (!fs.existsSync(mdPath)) {
    return {
      file: 'workflows.html',
      html: renderPage({
        mod, pageKey: 'workflows', pageTitle: 'Exam workflows',
        description: `Exam problem-solving workflows for ${mod.meta.code}`,
        bodyHtml: '<p class="muted">No exam workflows available for this module yet.</p>',
        toc: []
      })
    };
  }

  const md = fs.readFileSync(mdPath, 'utf8');

  const renderer = new marked.Renderer();
  const originalCodespan = renderer.codespan.bind(renderer);
  renderer.codespan = function (token) {
    const text = token && token.text ? String(token.text) : '';
    if (isMathCode(text)) {
      try {
        const rendered = texToHtml(text, false);
        return `<span class="math-inline">${rendered}</span>`;
      } catch (e) {
        return originalCodespan(token);
      }
    }
    return originalCodespan(token);
  };

  let html = marked.parse(md, { renderer });

  /* Extract TOC entries (h2 and h3) from the rendered HTML so the sidebar
   * "On this page" nav can link to each section. */
  const toc = [];
  const headingRe = /<h[23]\s+id="([^"]+)"[^>]*>(.*?)<\/h[23]>/g;
  let match;
  while ((match = headingRe.exec(html))) {
    const id = match[1];
    const title = match[2].replace(/<[^>]*>/g, '');
    toc.push({ id, title });
  }

  const body = `
<div class="page-head">
  <div class="eyebrow">${esc(mod.meta.code)} · Exam workflows</div>
  <h1>Exam problem-solving workflows</h1>
  <p class="lede">Step-by-step procedures for every exam question type in ${esc(mod.meta.code)}, linking each question to the formula, calculator and worked example that solves it. Generalise each procedure so it applies to any question of the same kind.</p>
</div>
${html}
`;

  return {
    file: 'workflows.html',
    html: renderPage({
      mod, pageKey: 'workflows', pageTitle: 'Exam workflows',
      description: `Exam problem-solving workflows for ${mod.meta.code}`,
      bodyHtml: body,
      toc
    })
  };
}

/* ------------------------------------------------------------------ *
 * Glossary rendering
 * ------------------------------------------------------------------ */

function renderGlossaryTerm(term) {
  const related = (term.related || []).map((id) => {
    const t = glossaryData.glossary.find((g) => g.id === id);
    return t ? `<a href="#${esc(id)}">${esc(t.term)}</a>` : esc(id);
  }).join(' ');
  const seeAlso = (term.seeAlso || []).map((name) => `<span class="pill pill-accent">${esc(name)}</span>`).join(' ');
  return `
<article class="glossary-term" id="${esc(term.id)}">
  <div class="glossary-head">
    <h3>${esc(term.term)}</h3>
    ${term.priority ? priorityPill(term.priority) : ''}
  </div>
  <p class="glossary-def">${renderMath(term.definition)}</p>
  ${term.summary ? `<p class="glossary-summary small muted">${renderMath(term.summary)}</p>` : ''}
  ${seeAlso ? `<div class="glossary-see-also">${seeAlso}</div>` : ''}
  ${related ? `<div class="glossary-related small muted">Related: ${related}</div>` : ''}
</article>`;
}

function renderGlossaryPage(mod) {
  const terms = glossaryData.glossary.filter((g) => g.module === mod.id);
  const body = `
<div class="page-head">
  <div class="eyebrow">${esc(mod.meta.code)} · Glossary</div>
  <h1>Glossary — ${esc(mod.meta.shortTitle || mod.meta.title)}</h1>
  <p class="lede">Key terms and definitions for ${esc(mod.meta.code)}, with links to related concepts across the platform. Terms marked <span class="pill pill-high">High priority</span> appear repeatedly in the exam-question list and exercise sheet.</p>
</div>
${terms.length ? `<div class="glossary-grid">${terms.map(renderGlossaryTerm).join('\n')}</div>` : '<p class="muted">No glossary terms yet for this module.</p>'};
`;
  return {
    file: 'glossary.html',
    html: renderPage({
      mod, pageKey: 'glossary', pageTitle: 'Glossary',
      description: `Glossary of key terms for ${mod.meta.code}`,
      bodyHtml: body,
      toc: terms.map((t) => ({ id: t.id, title: t.term }))
    })
  };
}

/* ------------------------------------------------------------------ *
 * Tables rendering
 * ------------------------------------------------------------------ */

function renderTable(table, mod) {
  const head = (table.head || []).map((h) => `<th>${esc(h)}</th>`).join('');
  const rows = (table.rows || []).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('');
  const caption = table.caption ? `<caption class="xsmall muted">${esc(table.caption)}</caption>` : '';
  const related = (table.seeAlso || []).map((name) => `<span class="pill pill-accent">${esc(name)}</span>`).join(' ');
  return `
<article class="reference-table" id="${esc(table.id)}">
  <div class="table-head">
    <h3>${esc(table.title)}</h3>
    ${table.priority ? priorityPill(table.priority) : ''}
  </div>
  ${caption}
  ${table.topicIds && table.topicIds.length ? `<div class="table-topics small muted">${table.topicIds.map((id) => {
    const tp = findTopic(mod, id);
    return tp ? `<a href="theory.html#topic-${esc(id)}">${esc(tp.title)}</a>` : esc(id);
  }).join(' ')}</div>` : ''}
  ${related ? `<div class="table-see-also">${related}</div>` : ''}
  <div class="table-scroll"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>
</article>`;
}

function renderTablesPage(mod) {
  const tables = tablesData.tables.filter((t) => t.module === mod.id);
  const body = `
<div class="page-head">
  <div class="eyebrow">${esc(mod.meta.code)} · Quick facts &amp; tables</div>
  <h1>Reference tables — ${esc(mod.meta.shortTitle || mod.meta.title)}</h1>
  <p class="lede">Quick-reference tables for ${esc(mod.meta.code)}: the codon table, amino-acid list, hydrophobicity scale, transport mechanisms, growth phases and more. Each table is searchable from the site-wide search page.</p>
</div>
${tables.length ? `<div class="table-grid">${tables.map((t) => renderTable(t, mod)).join('\n')}</div>` : '<p class="muted">No reference tables yet for this module.</p>'};
`;
  return {
    file: 'tables.html',
    html: renderPage({
      mod, pageKey: 'tables', pageTitle: 'Quick facts & tables',
      description: `Reference tables for ${mod.meta.code}`,
      bodyHtml: body,
      toc: tables.map((t) => ({ id: t.id, title: t.title }))
    })
  };
}

/* ------------------------------------------------------------------ *
 * Past exam paper pages (course-wide, at site/exams/*.html)
 * ------------------------------------------------------------------ */

function renderExamPage(examId, exam) {
  const date = exam.date ? new Date(exam.date).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' }) : 'date n.a.';
  const questions = exam.questions || [];
  const byTopic = {};
  for (const q of questions) {
    (byTopic[q.topic] = byTopic[q.topic] || []).push(q);
  }
  const topicGroups = Object.entries(byTopic).map(([topic, qs]) => `
  <h3 id="topic-${slug(topic)}">${esc(topic)} — ${qs.length} question${qs.length !== 1 ? 's' : ''}</h3>
  <div class="exam-topic-group">
  ${qs.map((q) => `
  <article class="exam-question" id="${esc(q.id)}">
    <div class="exam-question-head">
      <span class="exam-q-number">Question ${q.number}</span>
      ${q.difficulty ? `<span class="pill pill-${esc(q.difficulty)}">${esc(q.difficulty)}</span>` : ''}
    </div>
    <p class="exam-question-text">${esc(q.question)}</p>
    <ol class="exam-options">
    ${(q.options || []).map((opt, i) => `
      <li class="${i === q.correct ? 'exam-option-correct' : ''}">${esc(String.fromCharCode(65 + i))}. ${esc(opt)}</li>
    `).join('')}
    </ol>
    <div class="exam-solution">
      <strong>Solution:</strong> ${esc(q.solution)}
    </div>
    <div class="exam-source small muted">Source: ${esc(q.source)} · Topic: ${esc(q.topic)}</div>
  </article>
  `).join('')}
  </div>
  `).join('');

  const body = `
<div class="page-head">
  <div class="eyebrow">Past exam paper</div>
  <h1>${esc(exam.title)}</h1>
  <p class="lede">${esc(exam.description)} Sat ${esc(date)}. ${questions.length} multiple-choice questions, one best answer each, no negative marking. Every question links back to the module it tests, so you can revise the relevant theory after attempting it.</p>
</div>

<h2 id="questions">Questions and solutions</h2>
<p class="section-intro">Attempt each question before reading the solution. Topics group the questions by the module they test — click a module code to jump to that module's theory and formula pages.</p>
${topicGroups}

<div class="card" style="margin-top:2rem">
  <h3 id="how-to-use">How to use these past papers</h3>
  <ul class="small">
    <li>Cover the solution, answer on paper, then check.</li>
    <li>For calculation questions, write down every step — marks are for the method, not just the number.</li>
    <li>Questions marked with <span class="pill pill-medium">medium</span> or <span class="pill pill-high">high</span> difficulty match the level you should expect in the real exam.</li>
    <li>Click the topic pill to go to that module's exam-prep page, where related formulas, calculators and practice questions are collected.</li>
  </ul>
</div>
`;

  return {
    file: `${examId}.html`,
    html: `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(exam.title)} — 27020 Bioengineering</title>
<meta name="description" content="${esc(exam.description)}">
<link rel="stylesheet" href="../assets/katex/katex.min.css">
<link rel="stylesheet" href="../assets/css/tokens.css">
<link rel="stylesheet" href="../assets/css/base.css">
<link rel="stylesheet" href="../assets/css/components.css">
<link rel="stylesheet" href="../assets/css/search.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<div class="app" style="grid-template-columns:1fr">
  <div class="main">
    <header class="topbar">
      <div class="crumbs"><a href="../index.html">Course</a><span class="sep">/</span><span class="current">${esc(exam.title)}</span></div>
      <div class="topbar-spacer"></div>
      <button class="theme-toggle" data-theme-toggle aria-label="Toggle theme">☾</button>
    </header>
    <main class="content" id="main">
      ${body}
    </main>
    <footer class="footer">
      <span>27020 Bioengineering · interactive study platform</span>
      <span>Past exam paper — original solutions by the platform authors.</span>
    </footer>
  </div>
</div>
<script src="../assets/katex/katex.min.js"></script>
<script src="../assets/js/nav.js"></script>
<script src="../assets/js/search.js"></script>
</body>
</html>`
  };
}

/* ------------------------------------------------------------------ *
 * Studoku content pages (course-wide, at site/studoku/*.html)
 * ------------------------------------------------------------------ */

function renderStudokuPage(studokuId, studoku) {
  const mod = modules.find((m) => m.meta.code === studoku.module);
  const mLabel = mod ? `${mod.meta.code} · ${mod.meta.shortTitle || mod.meta.title}` : studoku.module;
  const sectionsHtml = (studoku.sections || []).map((section) => `
  <article class="studoku-section" id="${slug(section.heading)}">
    <h3>${esc(section.heading)}</h3>
    <div class="studoku-content">${renderMath(section.content)}</div>
    ${section.formulas && section.formulas.length ? `
    <div class="studoku-formulas small muted">
      <strong>Formulas:</strong> ${section.formulas.map((f) => `<span class="pill pill-accent">${renderMath(f)}</span>`).join(' ')}
    </div>` : ''}
    ${section.keyTerms && section.keyTerms.length ? `
    <div class="studoku-terms small muted">
      <strong>Key terms:</strong> ${section.keyTerms.map((t) => `<span class="pill">${esc(t)}</span>`).join(' ')}
    </div>` : ''}
  </article>
  `).join('');

  const questionsHtml = (studoku.questions || []).map((q) => `
  <article class="studoku-question" id="${esc(q.id)}">
    <div class="studoku-question-head">
      <span class="studoku-q-number">Question ${q.number}</span>
      ${q.difficulty ? `<span class="pill pill-${esc(q.difficulty)}">${esc(q.difficulty)}</span>` : ''}
    </div>
    <p class="studoku-question-text">${esc(q.question)}</p>
    <div class="studoku-solution">
      <strong>Solution:</strong> ${esc(q.solution)}
    </div>
    ${q.answer ? `<div class="studoku-answer small muted"><strong>Answer:</strong> ${esc(q.answer)}</div>` : ''}
    <div class="studoku-topic small muted">Topic: ${esc(q.topic)}</div>
  </article>
  `).join('');

  const body = `
<div class="page-head">
  <div class="eyebrow">Studoku — ${esc(mLabel)}</div>
  <h1>${esc(studoku.title)}</h1>
  <p class="lede">${esc(studoku.source)} — summarized and reworked for this study platform. All formulas, key terms and worked solutions are indexed in the site-wide search.</p>
</div>

<h2 id="sections">Sections</h2>
<p class="section-intro">Key concepts from the Studoku source, rewritten for quick revision. Each section lists its formulas and key terms — click any term to jump to its glossary entry.</p>
${sectionsHtml || '<p class="muted">No sections yet.</p>'}

${questionsHtml ? `
<h2 id="questions">Worked questions</h2>
<p class="section-intro">Worked exercises with full step-by-step solutions. Try each one before reading the solution.</p>
<div class="studoku-question-list">
${questionsHtml}
</div>` : ''}

<div class="card" style="margin-top:2rem">
  <h3 id="source">Source</h3>
  <p class="small muted">${esc(studoku.source)}</p>
</div>
`;

  return {
    file: `${studokuId}.html`,
    html: `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(studoku.title)} — 27020 Bioengineering</title>
<meta name="description" content="${esc(studoku.source)}">
<link rel="stylesheet" href="../assets/katex/katex.min.css">
<link rel="stylesheet" href="../assets/css/tokens.css">
<link rel="stylesheet" href="../assets/css/base.css">
<link rel="stylesheet" href="../assets/css/components.css">
<link rel="stylesheet" href="../assets/css/search.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<div class="app" style="grid-template-columns:1fr">
  <div class="main">
    <header class="topbar">
      <div class="crumbs"><a href="../index.html">Course</a><span class="sep">/</span><span class="current">${esc(studoku.title)}</span></div>
      <div class="topbar-spacer"></div>
      <button class="theme-toggle" data-theme-toggle aria-label="Toggle theme">☾</button>
    </header>
    <main class="content" id="main">
      ${body}
    </main>
    <footer class="footer">
      <span>27020 Bioengineering · interactive study platform</span>
      <span>Content from Studoku, reworked for this study platform.</span>
    </footer>
  </div>
</div>
<script src="../assets/katex/katex.min.js"></script>
<script src="../assets/js/nav.js"></script>
<script src="../assets/js/search.js"></script>
</body>
</html>`
  };
}

function renderTopicCard(tp, mod) {
  const links = [];
  (tp.formulaIds || []).forEach((id) => {
    const f = findFormula(mod, id);
    if (f) links.push(`<a href="formulas.html#${esc(id)}">${esc(f.name)}</a>`);
  });
  (tp.exampleIds || []).forEach((id) => {
    const e = findExample(mod, id);
    if (e) links.push(`<a href="examples.html#${esc(id)}">Example</a>`);
  });
  (tp.calculatorIds || []).forEach((id) => {
    if (findCalc(id)) links.push(`<a href="calculators.html#${esc(id)}">Calculator</a>`);
  });
  (tp.simIds || []).forEach((id) => {
    if (findSim(id)) links.push(`<a href="simulations.html#${esc(id)}">Simulation</a>`);
  });
  (tp.examIds || []).forEach((id) => {
    const q = ((mod.content.exam || {}).practice || []).find((x) => x.id === id);
    if (q) links.push(`<a href="exam.html#${esc(id)}">Practice</a>`);
  });

  const prereq = (tp.prerequisites || []).map((id) => {
    const p = findTopic(mod, id);
    return p ? `<a href="#topic-${esc(id)}">${esc(p.title)}</a>` : esc(id);
  }).join(' → ');

  return `
<article class="topic-card pri-${esc(tp.priority || 'low')}">
  <div class="topic-card-meta">${priorityPill(tp.priority || 'low')}${tp.examRisk ? `<span class="pill pill-exam-risk">Exam risk: no exercise backing</span>` : ''}</div>
  <h3><a href="theory.html#topic-${esc(tp.id)}" style="color:inherit;text-decoration:none">${esc(tp.title)}</a></h3>
  <p class="topic-summary">${renderMath(tp.summary || '')}</p>
  ${prereq ? `<div class="prereq">Prerequisites: ${prereq}</div>` : ''}
  ${links.length ? `<div class="topic-card-links">${links.join(' ')}</div>` : ''}
</article>`;
}

/* ------------------------------------------------------------------ *
 * Page shell
 * ------------------------------------------------------------------ */

const MODULE_PAGES = [
  { key: 'index', title: 'Overview', file: 'index.html' },
  { key: 'theory', title: 'Theory', file: 'theory.html' },
  { key: 'formulas', title: 'Formulas', file: 'formulas.html' },
  { key: 'examples', title: 'Worked examples', file: 'examples.html' },
  { key: 'calculators', title: 'Calculators', file: 'calculators.html' },
  { key: 'simulations', title: 'Simulations', file: 'simulations.html' },
  { key: 'glossary', title: 'Glossary', file: 'glossary.html' },
  { key: 'tables', title: 'Quick facts & tables', file: 'tables.html' },
  { key: 'exam', title: 'Exam prep', file: 'exam.html' },
  { key: 'workflows', title: 'Exam workflows', file: 'workflows.html' }
];

function renderSidebar(mod, currentKey, toc) {
  const links = MODULE_PAGES.map((p) => {
    const cur = p.key === currentKey ? ' aria-current="page"' : '';
    return `<a class="nav-link" href="${p.file}"${cur}><span class="nav-dot"></span>${esc(p.title)}</a>`;
  }).join('');

  const tocHtml = toc && toc.length ? `
  <div class="nav-group">
    <div class="nav-group-title">On this page</div>
    <div class="nav-sub">
      ${toc.map((t) => `<a class="nav-link toc-link" href="#${esc(t.id)}">${esc(t.title)}</a>`).join('')}
    </div>
  </div>` : '';

  const others = modules.filter((m) => m.id !== mod.id).map((m) =>
    `<a class="nav-link is-cross" href="../${m.id}/index.html"><span class="nav-dot"></span>${esc(m.meta.code)} — ${esc(m.meta.shortTitle || m.meta.title)}</a>`
  ).join('');

  return `
<aside class="sidebar" id="sidebar">
  <a class="sidebar-brand" href="../index.html">
    <span class="brand-mark">27020</span>
    <span class="brand-text">
      <strong>Bioengineering</strong>
      <span>${esc(mod.meta.code)} · ${esc(mod.meta.shortTitle || mod.meta.title)}</span>
    </span>
  </a>
  <nav class="nav-group" aria-label="Module sections">
    <div class="nav-group-title">${esc(mod.meta.code)}</div>
    ${links}
  </nav>
  <nav class="nav-group" aria-label="Search">
    <a class="nav-link" href="../search.html"><span class="nav-dot"></span>Search everything</a>
  </nav>
  ${tocHtml}
  <nav class="nav-group" aria-label="Other modules">
    <div class="nav-group-title">Other modules</div>
    ${others}
  </nav>
</aside>`;
}

function renderPage(opts) {
  const { mod, pageKey, pageTitle, lede, bodyHtml, toc } = opts;
  const meta = mod.meta;
  const title = `${pageTitle} — ${meta.code} ${meta.shortTitle || meta.title}`;
  const scripts = [
    '../assets/js/algebra.js',
    '../assets/js/units.js',
    '../assets/js/calculator.js',
    '../assets/js/plot.js',
    '../assets/js/sims.js',
    '../assets/js/katex.js',
    '../assets/js/nav.js',
    '../assets/js/quiz.js',
    '../assets/js/search.js'
  ]
    .concat(mod.scripts.map((s) => `../assets/js/modules/${mod.id}-${s}`))
    .concat(['../assets/js/site.js']);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(opts.description || meta.summary || '')}">
<link rel="stylesheet" href="../assets/katex/katex.min.css">
<link rel="stylesheet" href="../assets/css/tokens.css">
<link rel="stylesheet" href="../assets/css/base.css">
<link rel="stylesheet" href="../assets/css/components.css">
<link rel="stylesheet" href="../assets/css/search.css">
</head>
<body data-search-page="../search.html" style="--accent:${esc(meta.accent || '#2563eb')};--accent-strong:${esc(meta.accentStrong || meta.accent || '#2563eb')};--accent-soft:${esc(meta.accentSoft || '#e8efff')};--accent-border:${esc(meta.accentBorder || '#b6c9fb')}">
<a class="skip-link" href="#main">Skip to content</a>
<div class="scrim" aria-hidden="true"></div>
<div class="app">
  ${renderSidebar(mod, pageKey, toc)}
  <div class="main">
    <header class="topbar">
      <button class="menu-toggle" data-menu-toggle aria-expanded="false" aria-controls="sidebar">☰</button>
      <div class="crumbs">
        <a href="../index.html">Course</a>
        <span class="sep">/</span>
        <a href="index.html">${esc(meta.code)}</a>
        <span class="sep">/</span>
        <span class="current">${esc(pageTitle)}</span>
      </div>
      ${renderTopbarSearch('../search.html')}
      <div class="topbar-spacer"></div>
      <button class="theme-toggle" data-theme-toggle aria-label="Toggle theme">☾</button>
    </header>
    <main class="content" id="main">
      ${opts.headHtml || ''}
      ${bodyHtml}
    </main>
    <footer class="footer">
      <span>27020 Bioengineering · ${esc(meta.code)} ${esc(meta.shortTitle || meta.title)}</span>
      <span>Built from the official lecture slides, exercise sheets and exam-question lists.</span>
    </footer>
  </div>
</div>
<script src="../assets/katex/katex.min.js"></script>
${scripts.map((s) => `<script src="${s}"></script>`).join('\n')}
</body>
</html>`;
}

/* ------------------------------------------------------------------ *
 * Module pages
 * ------------------------------------------------------------------ */

function buildModulePages(mod) {
  const out = [];
  const meta = mod.meta;
  const content = mod.content;

  /* ---------------- overview ---------------- */
  {
    const topics = (meta.topics || []).map((t) => renderTopicCard(t, mod)).join('\n');
    const sources = (meta.sources || []).map((s) => `<li>${esc(s)}</li>`).join('');
    const body = `
<div class="page-head">
  <div class="eyebrow">${esc(meta.code)} · Module overview</div>
  <h1>${esc(meta.title)}</h1>
  ${meta.subtitle ? `<p class="lede">${renderMath(meta.subtitle)}</p>` : ''}
</div>

<div class="stat-row">
  <div class="stat"><b>${(meta.topics || []).length}</b><span>topics</span></div>
  <div class="stat"><b>${(content.formulas || []).length}</b><span>formula cards</span></div>
  <div class="stat"><b>${(content.examples || []).length}</b><span>worked examples</span></div>
  <div class="stat"><b>${CALC.all().filter((c) => moduleOwnsCalc(mod, c)).length}</b><span>calculators</span></div>
  <div class="stat"><b>${SIMS.all().filter((s) => moduleOwnsSim(mod, s)).length}</b><span>simulations</span></div>
  <div class="stat"><b>${((content.exam || {}).practice || []).length}</b><span>practice questions</span></div>
</div>

${meta.overview ? `<div class="card">${renderMath(meta.overview)}</div>` : ''}

${(meta.related || []).length ? `
<h2 id="related">Where this module connects</h2>
<p class="section-intro">${esc(meta.code)} is not self-contained. These are the modules that pick up where it leaves off.</p>
<div class="related-grid">
${(meta.related || []).map((r) => {
  const target = modules.find((m) => m.id === r.module);
  return `<a class="related-card" href="../${esc(r.module)}/index.html" style="--module-accent:${esc((target && target.meta.accent) || '#2563eb')}">
    <span class="module-code">${esc(target ? target.meta.code : r.module)}</span>
    <b>${esc(target ? (target.meta.shortTitle || target.meta.title) : r.module)}</b>
    ${r.note ? `<span class="related-note">${renderMath(r.note)}</span>` : ''}
  </a>`;
}).join('\n')}
</div>` : ''}

<h2 id="topics">Topics</h2>
<p class="section-intro">Priority is based on evidence from the exam-question list and the exercise sheet for this module — see the <a href="exam.html">exam-prep page</a> for the reasoning.</p>
<div class="topic-grid">${topics}</div>

${meta.priorityNotes ? `
<h2 id="priority-notes">How the priorities were set</h2>
<div class="card">${renderMath(meta.priorityNotes)}</div>` : ''}

${sources ? `
<h2 id="sources">Source material</h2>
<div class="card">
  <p class="small muted">Every part of this module was derived from the following files in the course workspace.</p>
  <ul class="small">${sources}</ul>
</div>` : ''}
`;
    out.push({
      file: 'index.html',
      html: renderPage({
        mod, pageKey: 'index', pageTitle: 'Overview',
        description: meta.summary,
        bodyHtml: body,
        toc: [
          { id: 'topics', title: 'Topics' },
          ...((meta.related || []).length ? [{ id: 'related', title: 'Related modules' }] : []),
          ...(meta.priorityNotes ? [{ id: 'priority-notes', title: 'Priority evidence' }] : []),
          ...(sources ? [{ id: 'sources', title: 'Source material' }] : [])
        ]
      })
    });
  }

  /* ---------------- theory ---------------- */
  {
    const theory = content.theory || [];
    const toc = theory.map((s) => ({ id: `topic-${s.topicId || s.id}`, title: s.title }));
    const sections = theory.map((s) => {
      const topicId = s.topicId || s.id;
      /* The calculators and simulations built for this topic are shown
       * inside its theory section, so the reader meets the tool where the
       * idea is explained rather than having to hunt for it. */
      const blocks = (s.blocks || []).slice();
      /* One "already placed" set per kind.  The four kinds live in separate
       * registries, so an id may legitimately exist in more than one of them
       * — BIO1 has both a formula and a calculator called "bio1-diffusion-time"
       * — and a single shared set would silently drop one of them. */
      const alreadyCalcs = new Set(blocks.filter((b) => b.type === 'calculator').map((b) => b.calcId));
      const alreadySims = new Set(blocks.filter((b) => b.type === 'simulation').map((b) => b.simId));
      const alreadyFormulas = new Set(blocks.filter((b) => b.type === 'formula').map((b) => b.formulaId));
      const alreadyExamples = new Set(blocks.filter((b) => b.type === 'example').map((b) => b.exampleId));
      for (const c of CALC.all().filter((c) => moduleOwnsCalc(mod, c))) {
        if (!Array.isArray(c.topicIds) || c.topicIds.indexOf(topicId) < 0) continue;
        if (alreadyCalcs.has(c.id)) continue;
        alreadyCalcs.add(c.id);
        blocks.push({ type: 'calculator', calcId: c.id });
      }
      for (const sim of SIMS.all().filter((x) => moduleOwnsSim(mod, x))) {
        if (!Array.isArray(sim.topicIds) || sim.topicIds.indexOf(topicId) < 0) continue;
        if (alreadySims.has(sim.id)) continue;
        alreadySims.add(sim.id);
        blocks.push({ type: 'simulation', simId: sim.id });
      }
      /* The formula cards and worked examples for this topic are shown
       * here too, for the same reason.  They are found through the topic's
       * own `topicIds`, so nobody has to keep the ids in step by hand. */
      for (const f of (mod.content.formulas || [])) {
        if (!Array.isArray(f.topicIds) || f.topicIds.indexOf(topicId) < 0) continue;
        if (alreadyFormulas.has(f.id)) continue;
        alreadyFormulas.add(f.id);
        blocks.push({ type: 'formula', formulaId: f.id });
      }
      for (const e of (mod.content.examples || [])) {
        if (!Array.isArray(e.topicIds) || e.topicIds.indexOf(topicId) < 0) continue;
        if (alreadyExamples.has(e.id)) continue;
        alreadyExamples.add(e.id);
        blocks.push({ type: 'example', exampleId: e.id });
      }
      return `
<section class="theory-section" id="topic-${esc(topicId)}">
  <h2>${esc(s.title)}</h2>
  ${s.topicId && findTopic(mod, s.topicId) ? `<div class="topic-card-meta" style="margin-bottom:1rem">${priorityPill((findTopic(mod, s.topicId) || {}).priority || 'low')}</div>` : ''}
  ${renderBlocks(blocks, mod)}
</section>`;
    }).join('\n');

    const body = `
<div class="page-head">
  <div class="eyebrow">${esc(meta.code)} · Theory</div>
  <h1>Theory and conceptual explanations</h1>
  <p class="lede">${renderMath(meta.theoryLede || 'Each topic is explained from first principles: what the idea is, why it works, how it connects to the rest of the module, and what the examiner is likely to ask about it.')}</p>
</div>
${sections || '<p class="muted">No theory content yet.</p>'}
`;
    out.push({
      file: 'theory.html',
      html: renderPage({
        mod, pageKey: 'theory', pageTitle: 'Theory',
        description: `Theory and conceptual explanations for ${meta.code}`,
        bodyHtml: body, toc
      })
    });
  }

  /* ---------------- formulas ---------------- */
  {
    const formulas = content.formulas || [];
    const toc = formulas.map((f) => ({ id: f.id, title: f.name }));
    const cards = formulas.map((f) => renderFormulaCard(f, mod)).join('\n');
    const body = `
<div class="page-head">
  <div class="eyebrow">${esc(meta.code)} · Cheatsheet</div>
  <h1>Formula and reference cheatsheet</h1>
  <p class="lede">Every formula you need, with the variables, the units, the assumptions, how to rearrange it, and a worked number. Use this page for quick revision before an exam.</p>
</div>
${formulas.length ? `<div class="formula-grid">${cards}</div>` : '<p class="muted">No formulas yet.</p>'}
`;
    out.push({
      file: 'formulas.html',
      html: renderPage({
        mod, pageKey: 'formulas', pageTitle: 'Formulas',
        description: `Formula cheatsheet for ${meta.code}`,
        bodyHtml: body, toc
      })
    });
  }

  /* ---------------- examples ---------------- */
  {
    const examples = content.examples || [];
    const toc = examples.map((e) => ({ id: e.id, title: e.title }));
    const cats = Array.from(new Set(examples.map((e) => e.category).filter(Boolean)));
    const catNav = cats.length ? `
<div class="card" style="padding:1rem 1.25rem">
  <div class="formula-section-title" style="margin-bottom:.5rem">Problem categories covered</div>
  <div class="topic-card-links">${cats.map((c) => `<span class="pill pill-accent">${esc(c)}</span>`).join('')}</div>
</div>` : '';
    const body = `
<div class="page-head">
  <div class="eyebrow">${esc(meta.code)} · Worked examples</div>
  <h1>Worked examples and problem-solving methods</h1>
  <p class="lede">Original examples built from the problem types in the exercise sheet and the exam-question list. Each one shows how to recognise the problem, which equations to reach for, every step with its reasoning, and how to check the answer.</p>
</div>
${catNav}
${examples.map((e) => renderExample(e, mod)).join('\n') || '<p class="muted">No examples yet.</p>'}
`;
    out.push({
      file: 'examples.html',
      html: renderPage({
        mod, pageKey: 'examples', pageTitle: 'Worked examples',
        description: `Worked examples for ${meta.code}`,
        bodyHtml: body, toc
      })
    });
  }

  /* ---------------- calculators ---------------- */
  {
    const list = CALC.all().filter((c) => moduleOwnsCalc(mod, c));
    const toc = list.map((c) => ({ id: c.id, title: c.name }));
    const body = `
<div class="page-head">
  <div class="eyebrow">${esc(meta.code)} · Calculators</div>
  <h1>Interactive calculators and problem solvers</h1>
  <p class="lede">Enter the values you know and pick the quantity you want. The calculator rearranges the equation itself and shows every intermediate step. Where a problem cannot be solved uniquely from what you have typed, it tells you what else is needed.</p>
</div>
${list.length ? list.map((c) => `<div id="${esc(c.id)}" style="scroll-margin-top:5.5rem"></div><div data-calc="${esc(c.id)}"></div>`).join('\n') : '<p class="muted">No calculators yet.</p>'}
`;
    out.push({
      file: 'calculators.html',
      html: renderPage({
        mod, pageKey: 'calculators', pageTitle: 'Calculators',
        description: `Interactive calculators for ${meta.code}`,
        bodyHtml: body, toc
      })
    });
  }

  /* ---------------- simulations ---------------- */
  {
    const list = SIMS.all().filter((s) => moduleOwnsSim(mod, s));
    const toc = list.map((s) => ({ id: s.id, title: s.name }));
    const body = `
<div class="page-head">
  <div class="eyebrow">${esc(meta.code)} · Simulations</div>
  <h1>Interactive simulations and demonstrations</h1>
  <p class="lede">Change a parameter and watch what happens. Each simulation is built on the equations of the module, states the model it uses, and points out what to look for in the picture.</p>
</div>
${list.length ? list.map((s) => `<div id="${esc(s.id)}" style="scroll-margin-top:5.5rem"></div><div data-sim="${esc(s.id)}"></div>`).join('\n') : '<p class="muted">No simulations yet.</p>'}
`;
    out.push({
      file: 'simulations.html',
      html: renderPage({
        mod, pageKey: 'simulations', pageTitle: 'Simulations',
        description: `Interactive simulations for ${meta.code}`,
        bodyHtml: body, toc
      })
    });
  }

  /* ---------------- exam ---------------- */
  {
    const exam = content.exam || {};
    const practice = exam.practice || [];
    const hasSource = !!(mod.sourceItems &&
      ((mod.sourceItems.examList && (mod.sourceItems.examList.groups || []).length) ||
       (mod.sourceItems.exercises && (mod.sourceItems.exercises.questions || []).length)));
    const toc = [
      { id: 'exam-focus', title: 'What to focus on' },
      { id: 'exam-patterns', title: 'Question patterns' },
      { id: 'exam-traps', title: 'Traps & mistakes' },
      { id: 'exam-practice', title: 'Practice questions' }
    ];
    if (hasSource) toc.push({ id: 'exam-source', title: 'Original course material' });
    const focus = (exam.focus || []).map((f) => `
<div class="card">
  <h3>${esc(f.title)}</h3>
  ${f.priority ? priorityPill(f.priority) : ''}
  <p class="small">${renderMath(f.detail || '')}</p>
  ${f.evidence ? `<p class="xsmall muted"><strong>Evidence:</strong> ${renderMath(f.evidence)}</p>` : ''}
  ${(f.topicIds || []).length ? `<div class="topic-card-links">${f.topicIds.map((id) => {
    const tp = findTopic(mod, id);
    return tp ? `<a href="theory.html#topic-${esc(id)}">${esc(tp.title)}</a>` : '';
  }).join(' ')}</div>` : ''}
</div>`).join('');

    const patterns = (exam.questionTypes || []).map((q) => `
<div class="card">
  <h3>${esc(q.title)}</h3>
  <div class="row">${q.priority ? priorityPill(q.priority) : ''}${q.type ? `<span class="pill">${esc(q.type)}</span>` : ''}</div>
  <p class="small">${renderMath(q.detail || '')}</p>
  ${q.approach ? `<div class="formula-section-title">How to approach it</div><ul class="small">${(q.approach || []).map((a) => `<li>${renderMath(a)}</li>`).join('')}</ul>` : ''}
  ${(q.exampleIds || []).length ? `<div class="topic-card-links">${q.exampleIds.map((id) => {
    const e = findExample(mod, id);
    return e ? `<a href="examples.html#${esc(id)}">${esc(e.title)}</a>` : '';
  }).join(' ')}</div>` : ''}
</div>`).join('');

    const traps = (exam.traps || []).map((t) => `
<div class="callout callout-mistake">
  <div class="callout-title">${esc(t.title)}</div>
  <p>${renderMath(t.detail)}</p>
</div>`).join('');

    const body = `
<div class="page-head">
  <div class="eyebrow">${esc(meta.code)} · Examination preparation</div>
  <h1>Exam preparation</h1>
  <p class="lede">${renderMath(exam.lede || `What the exam-question list says this module will be tested on, the question types you should expect, the traps that catch people out, and practice questions with full solutions.`)}</p>
  ${exam.examShape ? `<div class="callout callout-exam"><div class="callout-title">Shape of the exam</div><p>${renderMath(exam.examShape)}</p></div>` : ''}
</div>

<h2 id="exam-focus">What to focus on</h2>
<p class="section-intro">These priorities come from the official exam-question list and the exercise sheet for this module — the evidence for each is recorded, not assumed.</p>
${focus || '<p class="muted">No focus list yet.</p>'}

<h2 id="exam-patterns">Typical question structures</h2>
${patterns || '<p class="muted">No question patterns yet.</p>'}

<h2 id="exam-traps">Traps and common mistakes</h2>
${traps || '<p class="muted">No traps listed yet.</p>'}

<h2 id="exam-practice">Practice questions</h2>
<p class="section-intro">Work each question on paper before opening the solution. The counter shows how many you have worked through.</p>
<div class="row" style="margin-bottom:1rem">
  <button class="btn btn-small" data-quiz-action="open">Reveal all solutions</button>
  <button class="btn btn-small" data-quiz-action="close">Hide all solutions</button>
  <span class="pill" data-quiz-progress>0 / ${practice.length} worked through</span>
</div>
<div class="quiz" data-quiz>
  ${practice.map((q) => renderQuizItem(q, mod)).join('\n')}
</div>
${renderSourceMaterial(mod)}
`;
    out.push({
      file: 'exam.html',
      html: renderPage({
        mod, pageKey: 'exam', pageTitle: 'Exam prep',
        description: `Examination preparation for ${meta.code}`,
        bodyHtml: body, toc
      })
    });

    /* ---------------- glossary ---------------- */
    out.push(renderGlossaryPage(mod));

    /* ---------------- tables ---------------- */
    out.push(renderTablesPage(mod));

    /* ---------------- exam workflows ---------------- */
    out.push(renderWorkflowsPage(mod));

    return out;
}
}

/* Which calculators / simulations belong to which module?  Each module's own
 * files registered its own, and that slice is what the module owns.  A
 * calculator with the same id in two modules belongs to the first one, and
 * the second is reported rather than silently shown twice. */
const CALC_OWNER = new Map();
const SIM_OWNER = new Map();
for (const mod of modules) {
  for (const c of mod.calculators) {
    if (CALC_OWNER.has(c.id)) {
      console.warn(`WARNING: calculator "${c.id}" is registered by both ${CALC_OWNER.get(c.id)} and ${mod.id}; it belongs to ${CALC_OWNER.get(c.id)}.`);
      continue;
    }
    CALC_OWNER.set(c.id, mod.id);
  }
  for (const s of mod.simulations) {
    if (SIM_OWNER.has(s.id)) {
      console.warn(`WARNING: simulation "${s.id}" is registered by both ${SIM_OWNER.get(s.id)} and ${mod.id}; it belongs to ${SIM_OWNER.get(s.id)}.`);
      continue;
    }
    SIM_OWNER.set(s.id, mod.id);
  }
}
function moduleOwnsCalc(mod, c) { return CALC_OWNER.get(c.id) === mod.id; }
function moduleOwnsSim(mod, s) { return SIM_OWNER.get(s.id) === mod.id; }

/* ------------------------------------------------------------------ *
 * Search index
 *
 * Every piece of content on the platform becomes one record in a flat
 * index: a topic, a theory section, a formula card, a worked example, a
 * practice question, an exam focus / question pattern / trap, a calculator
 * and a simulation.  The index is written out as a plain script rather
 * than as JSON, because a <script> tag is not subject to the same-origin
 * rules that stop fetch() on a file:// URL — the search then works
 * whether the site is served over HTTP or opened straight from disk.
 * ------------------------------------------------------------------ */

/* LaTeX commands that carry no words of their own. */
const TEX_WORDS = {
  alpha: 'alpha', beta: 'beta', gamma: 'gamma', delta: 'delta', epsilon: 'epsilon',
  varepsilon: 'epsilon', theta: 'theta', vartheta: 'theta', lambda: 'lambda',
  mu: 'mu', nu: 'nu', pi: 'pi', rho: 'rho', sigma: 'sigma', tau: 'tau', phi: 'phi',
  varphi: 'phi', chi: 'chi', psi: 'psi', omega: 'omega', eta: 'eta', zeta: 'zeta',
  Sigma: 'Sigma', Delta: 'Delta', Omega: 'Omega', Gamma: 'Gamma', Theta: 'Theta',
  Lambda: 'Lambda', Pi: 'Pi', Phi: 'Phi', Sigma_: 'Sigma',
  times: ' times ', cdot: ' ', div: ' divided by ', pm: ' plus or minus ',
  mp: ' plus or minus ', leq: ' less than or equal to ', geq: ' greater than or equal to ',
  neq: ' not equal to ', equiv: ' equivalent to ', approx: ' approximately ',
  propto: ' proportional to ', sim: ' similar to ', cong: ' congruent to ',
  infty: ' infinity ', partial: ' partial ', nabla: ' nabla ', sum: ' sum ',
  prod: ' product ', int: ' integral ', oint: ' integral ', log: ' log ', ln: ' ln ',
  exp: ' exp ', sin: ' sin ', cos: ' cos ', tan: ' tan ', sinh: ' sinh ', cosh: ' cosh ',
  tanh: ' tanh ', max: ' max ', min: ' min ', arg: ' arg ', deg: ' degrees ',
  left: ' ', right: ' ', quad: ' ', qquad: ' ', ',': ' ', ';': ' ', ':': ' ',
  in: ' in ', to: ' to ', of: ' of ', and: ' and ', or: ' or ', for: ' for ',
  with: ' with ', not: ' not ', '|': ' ', '!': ' '
};

/* LaTeX and HTML are reduced to the words a reader would actually type,
 * so that searching "alpha" finds "α" and searching "energy gap" finds
 * the formula that says so. */
function plainText(s) {
  if (s == null) return '';
  return String(s)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\\(?:text|textbf|textit|textrm|mathrm|mathbf|mathit|mathbb|mathcal|mathfrak|mathsf|mathtt|boldsymbol|operatorname)\s*\{([^{}]*)\}/g, '$1')
    .replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '$1 over $2')
    .replace(/\\sqrt\s*\{([^{}]*)\}/g, 'sqrt of $1')
    .replace(/\\[a-zA-Z]+/g, (m) => {
      const name = m.slice(1);
      return Object.prototype.hasOwnProperty.call(TEX_WORDS, name) ? TEX_WORDS[name] : ' ';
    })
    .replace(/[{}\\^_$&#|<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncate(s, n) {
  const t = String(s || '').trim();
  if (t.length <= n) return t;
  const cut = t.slice(0, n);
  const at = cut.lastIndexOf(' ');
  return (at > n * 0.6 ? cut.slice(0, at) : cut) + '…';
}

/* The searchable words of one theory block. */
function blockText(b) {
  if (!b) return '';
  switch (b.type) {
    case 'p':
    case 'text':
    case 'html':
      return plainText(b.html);
    case 'note':
      return `${plainText(b.title)} ${plainText(b.html)}`;
    case 'list':
      return `${plainText(b.title)} ${(b.items || []).map(plainText).join(' ')}`;
    case 'equation':
      return `${plainText(b.latex)} ${plainText(b.caption)}`;
    case 'quote':
      return `${plainText(b.html)} ${plainText(b.cite)}`;
    case 'figure':
      return `${plainText(b.caption)} ${plainText(b.html)}`;
    case 'table':
      return [
        plainText(b.caption),
        (b.head || []).map(plainText).join(' '),
        (b.rows || []).map((r) => r.map(plainText).join(' ')).join(' ')
      ].join(' ');
    case 'details':
      return `${plainText(b.title)} ${plainText(b.html)}`;
    default:
      return '';
  }
}

const SEARCH_KINDS = [
  { key: 'topic', label: 'Topics' },
  { key: 'theory', label: 'Theory' },
  { key: 'formula', label: 'Formula cards' },
  { key: 'example', label: 'Worked examples' },
  { key: 'practice', label: 'Practice questions' },
  { key: 'calc', label: 'Calculators' },
  { key: 'sim', label: 'Simulations' },
  { key: 'focus', label: 'Exam focus' },
  { key: 'qtype', label: 'Question patterns' },
  { key: 'trap', label: 'Exam traps' },
  { key: 'examitem', label: 'Published exam questions' },
  { key: 'exercise', label: 'Published exercises' },
  { key: 'module', label: 'Module overviews' },
  { key: 'glossary', label: 'Glossary terms' },
  { key: 'table', label: 'Reference tables' },
  { key: 'unit', label: 'Units' },
  { key: 'examnotes', label: 'Exam notes' },
  { key: 'exampaper', label: 'Past exam papers' }
];

function buildSearchIndex() {
  const records = [];
  const moduleList = modules.map((m) => ({
    id: m.id,
    code: m.meta.code,
    title: m.meta.title,
    shortTitle: m.meta.shortTitle || m.meta.title
  }));

  for (const mod of modules) {
    const mid = mod.id;
    const code = mod.meta.code;
    const content = mod.content;
    const label = `${code} · ${mod.meta.shortTitle || mod.meta.title}`;

    /* ---- the module itself ---- */
    records.push({
      k: 'module', m: mid, c: label,
      t: `${code} — ${mod.meta.title}`,
      x: [plainText(mod.meta.summary)]
        .concat((mod.meta.topics || []).map((tp) => `${plainText(tp.title)} ${plainText(tp.summary)}`))
        .join(' '),
      u: `${mid}/index.html`
    });

    /* ---- theory, grouped by topic ---- */
    const theoryByTopic = new Map();
    for (const th of content.theory || []) {
      const text = (th.blocks || []).map(blockText).join(' ');
      const prev = theoryByTopic.get(th.topicId);
      if (prev) prev.text += ` ${text}`;
      else theoryByTopic.set(th.topicId, { title: th.title, text });
    }

    for (const tp of mod.meta.topics || []) {
      const th = theoryByTopic.get(tp.id);
      const summary = plainText(tp.summary);
      const prereq = (tp.prerequisites || [])
        .map((id) => {
          const p = findTopic(mod, id);
          return p ? plainText(p.title) : String(id);
        })
        .join(' ');
      const url = `${mid}/theory.html#topic-${tp.id}`;

      /* The topic spine entry and the theory section are two different
       * things and are indexed as two different kinds.
       *
       * The topic record carries the navigation text — the summary and the
       * prerequisites — and the theory record carries the prose itself.
       * Folding the prose into the topic record would hide it from the
       * "Theory" filter on the search page, which offers a theory checkbox
       * and would then match nothing; and it would also mean that un-ticking
       * "Theory" still showed theory text, so the filter told the reader a
       * lie in both directions. */
      records.push({ k: 'topic', m: mid, c: label, t: tp.title, x: `${summary} ${prereq}`, p: tp.priority, u: url });
      if (th && th.text) {
        records.push({
          k: 'theory', m: mid, c: label,
          t: th.title || tp.title,
          x: th.text,
          p: tp.priority,
          u: url
        });
      }
    }

    /* ---- formula cards ---- */
    for (const f of content.formulas || []) {
      const x = [
        plainText(f.name),
        plainText(f.latex),
        plainText(f.summary),
        plainText(f.whenToUse),
        (f.recognise || f.recognize || []).map(plainText).join(' '),
        (f.assumptions || []).map(plainText).join(' '),
        (f.rearrangements || []).map((r) => `${plainText(r.for)} ${plainText(r.latex || r.expression)} ${plainText(r.note)}`).join(' '),
        (f.variables || []).map((v) => `${plainText(v.symbol)} ${plainText(v.name)} ${plainText(v.unit)} ${plainText(v.description)}`).join(' '),
        f.workedExample
          ? `${plainText(f.workedExample.question)} ${(f.workedExample.steps || []).map((s) => plainText(s.text || s)).join(' ')} ${plainText(f.workedExample.answer)}`
          : '',
        (f.commonMistakes || []).map(plainText).join(' ')
      ].join(' ');
      records.push({ k: 'formula', m: mid, c: label, t: f.name || f.id, x, p: f.priority, u: `${mid}/formulas.html#${f.id}` });
    }

    /* ---- worked examples ---- */
    for (const e of content.examples || []) {
      const x = [
        plainText(e.title),
        plainText(e.prompt),
        (e.given || []).map(plainText).join(' '),
        plainText(e.recognise),
        (e.concepts || []).map(plainText).join(' '),
        (e.steps || []).map((s) => `${plainText(s.text)} ${plainText(s.math)} ${plainText(s.reasoning)}`).join(' '),
        plainText(e.answer),
        (e.verification || []).map(plainText).join(' '),
        (e.commonMistakes || []).map(plainText).join(' '),
        (e.alternatives || []).map(plainText).join(' ')
      ].join(' ');
      records.push({ k: 'example', m: mid, c: label, t: e.title || e.id, x, u: `${mid}/examples.html#${e.id}` });
    }

    /* ---- exam preparation ---- */
    const exam = content.exam || {};
    for (const f of exam.focus || []) {
      records.push({
        k: 'focus', m: mid, c: label, t: f.title,
        x: `${plainText(f.detail)} ${plainText(f.evidence)}`,
        p: f.priority, u: `${mid}/exam.html#exam-focus`
      });
    }
    for (const q of exam.questionTypes || []) {
      records.push({
        k: 'qtype', m: mid, c: label, t: q.title,
        x: `${plainText(q.type)} ${plainText(q.detail)} ${(q.approach || []).map(plainText).join(' ')}`,
        p: q.priority, u: `${mid}/exam.html#exam-patterns`
      });
    }
    for (const t of exam.traps || []) {
      records.push({
        k: 'trap', m: mid, c: label, t: t.title,
        x: plainText(t.detail),
        u: `${mid}/exam.html#exam-traps`
      });
    }
    for (const q of exam.practice || []) {
      const question = plainText(q.question);
      records.push({
        k: 'practice', m: mid, c: label, t: truncate(question, 150) || q.id,
        x: `${question} ${plainText(q.answer)} ${plainText(q.solution)} ${(q.solutionSteps || []).map((s) => `${plainText(s.text)} ${plainText(s.math)}`).join(' ')} ${plainText(q.note)}`,
        p: q.difficulty === 'hard' ? 'high' : q.difficulty === 'medium' ? 'medium' : q.difficulty,
        u: `${mid}/exam.html#${q.id}`
      });
    }

    /* ---- the course's own published documents ----
     *
     * The exam-question list and the exercise sheet are the documents a
     * student means when they ask "which exam question was about turgor
     * pressure?".  Each item is indexed on its own, with the group it
     * sits under and the document it came from, so that searching the
     * text of an item finds the item. */
    const src = mod.sourceItems;
    if (src) {
      if (src.examList && (src.examList.groups || []).length) {
        const list = src.examList;
        for (const g of list.groups) {
          for (const it of g.items) {
            records.push({
              k: 'examitem', m: mid, c: label,
              t: truncate(it.text, 150) || it.id,
              x: `${it.text} ${g.title} ${list.title || ''} ${list.sourceFile || ''}`,
              u: `${mid}/exam.html#${it.id}`
            });
          }
        }
      }
      if (src.exercises && (src.exercises.questions || []).length) {
        const sheet = src.exercises;
        for (const q of sheet.questions) {
          for (const p of q.parts) {
            records.push({
              k: 'exercise', m: mid, c: label,
              t: `${p.label} — ${p.title}`,
              x: `${p.label} ${p.title} ${p.text} Question ${q.number} ${q.title} ${q.intro} ${(p.quiz || []).join(' ')} ${sheet.sourceFile || ''}`,
              u: `${mid}/exam.html#${p.id}`
            });
          }
        }
      }
    }

    /* ---- calculators ---- */
    for (const c of mod.calculators) {
      if (!moduleOwnsCalc(mod, c)) continue;
      const x = [
        plainText(c.name),
        plainText(c.description),
        plainText(c.topic),
        Object.keys(c.variables || {})
          .map((k) => {
            const v = c.variables[k];
            return `${plainText(v.label)} ${plainText(v.symbol)} ${plainText(v.desc)} ${plainText(v.unit)}`;
          })
          .join(' '),
        (c.equations || []).map((e) => `${plainText(e.label)} ${plainText(e.expr)} ${plainText(e.note)}`).join(' '),
        (c.examples || []).map((e) => `${plainText(e.title)} ${plainText(e.note)}`).join(' '),
        plainText(c.notes)
      ].join(' ');
      records.push({ k: 'calc', m: mid, c: label, t: c.name || c.id, x, u: `${mid}/calculators.html#${c.id}` });
    }

    /* ---- simulations ---- */
    for (const s of mod.simulations) {
      if (!moduleOwnsSim(mod, s)) continue;
      const x = [
        plainText(s.name),
        plainText(s.description),
        plainText(s.topic),
        plainText(s.model),
        (s.params || []).map((p) => `${plainText(p.label)} ${plainText(p.symbol)} ${plainText(p.unit)} ${plainText(p.description)}`).join(' '),
        (s.observations || []).map(plainText).join(' '),
        (s.conclusions || []).map(plainText).join(' ')
      ].join(' ');
      records.push({ k: 'sim', m: mid, c: label, t: s.name || s.id, x, u: `${mid}/simulations.html#${s.id}` });
    }

    /* ---- glossary terms (site-wide shared data, filtered by module) ---- */
    for (const term of glossaryData.glossary) {
      if (term.module !== mid) continue;
      const x = [
        plainText(term.term),
        plainText(term.definition),
        plainText(term.summary),
        (term.seeAlso || []).join(' ')
      ].join(' ');
      records.push({ k: 'glossary', m: mid, c: label, t: term.term, x, p: term.priority, u: `${mid}/glossary.html#${term.id}` });
    }

    /* ---- reference tables (site-wide shared data, filtered by module) ---- */
    for (const table of tablesData.tables) {
      if (table.module !== mid) continue;
      const x = [
        plainText(table.title),
        plainText(table.caption),
        (table.head || []).map(plainText).join(' '),
        (table.rows || []).map((r) => r.map(plainText).join(' ')).join(' ')
      ].join(' ');
      records.push({ k: 'table', m: mid, c: label, t: table.title, x, p: table.priority, u: `${mid}/tables.html#${table.id}` });
    }
  }

  /* ---- past exam papers (course-wide, E25 / F26) ---- */
  for (const [examId, exam] of Object.entries(examsData)) {
    records.push({
      k: 'exampaper', m: 'exams', c: 'Past exams',
      t: `${exam.title} (${exam.date || 'n.d.'})`,
      x: plainText(`${exam.description} ${(exam.questions || []).map((q) => `${q.question} ${q.solution}`).join(' ')}`),
      p: 'high',
      u: `exams/${examId}.html`
    });
    for (const q of exam.questions || []) {
      const mod = modules.find((m) => m.meta.code === q.topic);
      const mId = mod ? mod.id : 'exams';
      const mLabel = mod ? `${mod.meta.code} · Past exams` : 'Past exams';
      records.push({
        k: 'exampaper', m: mId, c: mLabel,
        t: `Q${q.number}: ${truncate(q.question, 120)}`,
        x: plainText(`${q.question} ${(q.options || []).join(' ')} ${q.solution} ${q.topic} ${q.difficulty}`),
        u: `exams/${examId}.html#${q.id}`
      });
    }
  }

  /* ---- Studoku notes and exercises (course-wide shared content) ---- */
  for (const [studokuId, studoku] of Object.entries(studokuData)) {
    const mod = modules.find((m) => m.meta.code === studoku.module);
    const mId = mod ? mod.id : 'studoku';
    const mLabel = mod ? `${mod.meta.code} · Studoku` : 'Studoku';
    if (studoku.sections) {
      for (const section of studoku.sections) {
        records.push({
          k: 'examnotes', m: mId, c: mLabel,
          t: `${studoku.title} — ${section.heading}`,
          x: plainText(`${section.content} ${(section.formulas || []).join(' ')} ${(section.keyTerms || []).join(' ')}`),
          u: `studoku/${studokuId}.html#${slug(section.heading)}`
        });
      }
    }
    if (studoku.questions) {
      for (const q of studoku.questions || []) {
        records.push({
          k: 'examnotes', m: mId, c: mLabel,
          t: `${studoku.title} — Q${q.number}`,
          x: plainText(`${q.question} ${q.solution} ${q.answer} ${q.topic}`),
          u: `studoku/${studokuId}.html#${q.id}`
        });
      }
    }
  }

  /* ---- Units & conversions page (course-wide) ---- */
  var unitSymbols = Object.keys(UNITS.UNITS)
    .filter(function (key) { return key !== ''; })
    .sort()
    .join(' ');
  records.push({
    k: 'module', m: 'units', c: 'Units & conversions',
    t: 'Units & conversions',
    x: 'unit converter milli micro nano kilo mega giga tera length mass time energy pressure molarity temperature scale prefix SI base unit conversion common conversions ' + unitSymbols,
    p: 'medium',
    u: 'units/units.html'
  });

  /* ---- Codon translator (course-wide tool) ---- */
  records.push({
    k: 'module', m: 'codon-translator', c: 'Tools',
    t: 'Codon Translator',
    x: 'codon translator amino acid sequence genetic code DNA RNA triplets codons start stop methionine AUG UUU GCA UAA translation standard genetic code',
    p: 'medium',
    u: 'codon-translator.html'
  });

  /* ---- Individual unit records, so searching for e.g. "kDa" or "mM" finds the unit ---- */
  const PREFIX_NAME = {
    1e24: 'yotta', 1e21: 'zetta', 1e18: 'exa', 1e15: 'peta',
    1e12: 'tera', 1e9: 'giga', 1e6: 'mega', 1e3: 'kilo',
    1e2: 'hecto', 1e1: 'deca', 1: 'base',
    1e-1: 'deci', 1e-2: 'centi', 1e-3: 'milli', 1e-6: 'micro',
    1e-9: 'nano', 1e-12: 'pico', 1e-15: 'femto', 1e-18: 'atto'
  };
  const DIM_LABELS = {
    length: 'length', area: 'area', volume: 'volume', mass: 'mass',
    time: 'time', energy: 'energy', molar_energy: 'molar energy',
    velocity: 'velocity', density: 'density', pressure: 'pressure',
    amount: 'amount of substance', molarity: 'molarity',
    diffusivity: 'diffusion coefficient', viscosity: 'viscosity',
    gas_constant: 'gas constant', charge: 'electric charge',
    voltage: 'voltage', capacitance: 'capacitance', force: 'force',
    power: 'power', conductance: 'conductance', molar_mass: 'molar mass',
    surface_tension: 'surface tension', number_density: 'number density',
    flow_rate: 'flow rate', frequency: 'frequency', data: 'data',
    count: 'count', temperature: 'temperature', dimensionless: 'dimensionless ratio'
  };
  const unitMap = UNITS.UNITS;
  Object.keys(unitMap).forEach(function (sym) {
    if (!sym) return; // dimensionless "no units" placeholder — not searchable on its own
    var info = unitMap[sym];
    var prefix = PREFIX_NAME[info.factor] || '';
    var dim = DIM_LABELS[info.dim] || info.dim;
    var note = info.offset ? ' (offset ' + info.offset + ')' : '';
    var factorText = info.factor === 1 ? 'base unit' : info.factor.toExponential(1) + ' × base unit';
    records.push({
      k: 'unit', m: 'units', c: 'Units & conversions',
      t: sym,
      x: sym + ' ' + prefix + ' ' + dim + ' ' + factorText + note + ' unit convert scale',
      p: 'low',
      u: 'units/units.html'
    });
  });

  return { modules: moduleList, records };
}

function writeSearchIndex() {
  const index = buildSearchIndex();
  const body = [
    '/* search-index.js — generated by build.js.  Do not edit by hand. */',
    `window.BIO_SEARCH_INDEX = ${JSON.stringify(index)};`,
    ''
  ].join('\n');
  fs.writeFileSync(path.join(ASSETS, 'js', 'search-index.js'), body);
  return index;
}

/* ------------------------------------------------------------------ *
 * Search page
 * ------------------------------------------------------------------ */

const SEARCH_ICON = `<svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.6-3.6"></path></svg>`;

function renderTopbarSearch(action) {
  return `
      <div class="topbar-search">
        <form action="${esc(action)}" method="get" role="search">
          <input type="search" name="q" data-search-jump placeholder="Search everything…" aria-label="Search all modules" autocomplete="off">
          <button class="search-go" type="submit" aria-label="Search">${SEARCH_ICON}</button>
          <span class="search-kbd">/</span>
        </form>
      </div>`;
}

function buildSearchPage() {
  const moduleOptions = modules
    .map((m) => `<option value="${esc(m.id)}">${esc(m.meta.code)} — ${esc(m.meta.shortTitle || m.meta.title)}</option>`)
    .join('');
  const kindBoxes = SEARCH_KINDS.map(
    (k) => `<label><input type="checkbox" data-search-kind="${esc(k.key)}" checked> ${esc(k.label)}</label>`
  ).join('');

  const body = `
<div class="search-page">
  <div class="search-hero">
    <div class="eyebrow">27020 · Search</div>
    <h1>Search the whole platform</h1>
    <p class="lede">Every theory page, formula card, worked example, practice question, exam note, calculator and simulation of all ${modules.length} modules — plus the course's own published exam-question lists and exercise sheets — is indexed and searched here, in your browser. Nothing is sent anywhere: the search runs entirely on this page, and it works offline once the page has been opened.</p>
    <form class="search-big" action="search.html" method="get" role="search">
      ${SEARCH_ICON}
      <input type="search" name="q" data-search-live data-search-jump placeholder="Try: osmotic pressure, Shannon entropy, Hardy–Weinberg…" aria-label="Search all modules" autocomplete="off">
      <button class="btn btn-primary" type="submit">Search</button>
    </form>
    <div class="search-filters">
      <label>Module
        <select data-search-module>
          <option value="">All modules</option>
          ${moduleOptions}
        </select>
      </label>
      <button class="btn btn-small" type="button" data-search-reset>Reset filters</button>
      <button class="btn btn-small" type="button" data-search-deselect>Deselect all</button>
      <span class="muted xsmall">Press <b>/</b> to jump to the box, <b>Esc</b> to clear it.</span>
    </div>
    <div class="search-kinds">${kindBoxes}</div>
  </div>

  <p class="search-summary" data-search-summary></p>
  <div data-search-results></div>
</div>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Search — ${esc(course.title)}</title>
<meta name="description" content="Search the theory, formula cards, worked examples, practice questions, exam notes, calculators and simulations of every module.">
<link rel="stylesheet" href="assets/katex/katex.min.css">
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/base.css">
<link rel="stylesheet" href="assets/css/components.css">
<link rel="stylesheet" href="assets/css/search.css">
</head>
<body data-search-page="search.html">
<a class="skip-link" href="#main">Skip to content</a>
<div class="app" style="grid-template-columns:1fr">
  <div class="main">
    <header class="topbar">
      <div class="crumbs"><a href="index.html">Course</a><span class="sep">/</span><span class="current">Search</span></div>
      <div class="topbar-spacer"></div>
      <button class="theme-toggle" data-theme-toggle aria-label="Toggle theme">☾</button>
    </header>
    <main class="content" id="main">
      ${body}
    </main>
    <footer class="footer">
      <span>27020 Bioengineering · interactive study platform</span>
      <span>Search runs locally in your browser.</span>
    </footer>
  </div>
</div>
<script src="assets/katex/katex.min.js"></script>
<script src="assets/js/search-index.js"></script>
<script src="assets/js/nav.js"></script>
<script src="assets/js/search.js"></script>
</body>
</html>`;
}

/* ------------------------------------------------------------------ *
 * Landing page
 * ------------------------------------------------------------------ */

function buildLandingPage() {
  const cards = modules.map((m) => {
    const meta = m.meta;
    const content = m.content;
    const nCal = CALC.all().filter((c) => moduleOwnsCalc(m, c)).length;
    const nSim = SIMS.all().filter((s) => moduleOwnsSim(m, s)).length;
    const nPrac = ((content.exam || {}).practice || []).length;
    return `
<a class="module-card" href="${esc(m.id)}/index.html" style="--module-accent:${esc(meta.accent || '#2563eb')}">
  <div class="module-card-head">
    <span class="module-code">${esc(meta.code)}</span>
    <h3>${esc(meta.title)}</h3>
  </div>
  <p class="module-sub">${renderMath(meta.summary || '')}</p>
  ${(meta.related || []).length ? `<div class="module-related">${(meta.related || []).map((r) => {
    const target = modules.find((x) => x.id === r.module);
    return `<span class="module-related-pill">${esc(target ? target.meta.code : r.module)}</span>`;
  }).join('')}</div>` : ''}
  <div class="module-stats">
    <span><b>${(meta.topics || []).length}</b> topics</span>
    <span><b>${(content.formulas || []).length}</b> formulas</span>
    <span><b>${(content.examples || []).length}</b> examples</span>
    <span><b>${nCal}</b> calculators</span>
    <span><b>${nSim}</b> simulations</span>
    <span><b>${nPrac}</b> practice questions</span>
  </div>
  <span class="btn btn-primary module-enter">Open ${esc(meta.code)} →</span>
</a>`;
  }).join('\n');

  const totalTopics = modules.reduce((n, m) => n + (m.meta.topics || []).length, 0);
  const totalFormulas = modules.reduce((n, m) => n + (m.content.formulas || []).length, 0);
  const totalExamples = modules.reduce((n, m) => n + (m.content.examples || []).length, 0);
  const totalCal = CALC.all().length;
  const totalSim = SIMS.all().length;
  const totalPrac = modules.reduce((n, m) => n + (((m.content.exam || {}).practice || []).length), 0);

  const body = `
<div class="hero">
  <div class="eyebrow">27020 · Interdisciplinary Bioengineering · DTU</div>
  <h1>${esc(course.title)}</h1>
  <p>${renderMath(course.subtitle || '')}</p>
</div>

<form class="search-big" action="search.html" method="get" role="search" style="margin-bottom:var(--sp-6)">
  ${SEARCH_ICON}
  <input type="search" name="q" data-search-jump placeholder="Search all ${modules.length} modules — try “osmotic pressure” or “Shannon entropy”" aria-label="Search all modules" autocomplete="off">
  <button class="btn btn-primary" type="submit">Search</button>
</form>

<div class="stat-row">
  <div class="stat"><b>${modules.length}</b><span>modules</span></div>
  <div class="stat"><b>${totalTopics}</b><span>topics</span></div>
  <div class="stat"><b>${totalFormulas}</b><span>formula cards</span></div>
  <div class="stat"><b>${totalExamples}</b><span>worked examples</span></div>
  <div class="stat"><b>${totalCal}</b><span>calculators</span></div>
  <div class="stat"><b>${totalSim}</b><span>simulations</span></div>
  <div class="stat"><b>${totalPrac}</b><span>practice questions</span></div>
</div>

<h2 id="modules">The modules</h2>
<p class="section-intro">Every module has its own site: theory, formula cheatsheet, worked examples, working calculators, interactive simulations, and an exam-preparation section — all built from the official lecture slides, exercise sheets and exam-question lists.</p>
<div class="grid grid-2">${cards}</div>

<h2 id="exam-resources">Past exams &amp; Studoku content</h2>
<p class="section-intro">Course-wide material: two past exam papers with full worked solutions, plus Studoku notes and exercises reworked for this platform. Everything here is indexed in the site search.</p>
<div class="grid grid-2">
  <div class="card">
    <div class="card-head">
      <span class="module-code">E25</span>
      <h3>Past Exam — 19 December 2025</h3>
    </div>
    <p class="module-sub">30 multiple-choice questions across BIO1–BIO6, with original step-by-step solutions. Topics tagged per question so you can jump to the relevant theory.</p>
    <a class="btn btn-primary" href="exams/E25.html">Open E25 paper →</a>
  </div>
  <div class="card">
    <div class="card-head">
      <span class="module-code">F26</span>
      <h3>Past Exam — Spring 2026</h3>
    </div>
    <p class="module-sub">30 multiple-choice questions from the most recent exam, with solutions and difficulty ratings per question.</p>
    <a class="btn btn-primary" href="exams/F26.html">Open F26 paper →</a>
  </div>
  <div class="card">
    <div class="card-head">
      <span class="module-code">BIO1</span>
      <h3>Studoku — BIO1 Notes</h3>
    </div>
    <p class="module-sub">Water properties, non-equilibrium life, transport, diffusion, osmosis, Poiseuille flow, membrane potential, ATP energy, cell-size limits, chemotaxis. 145 key terms.</p>
    <a class="btn btn-primary" href="studoku/bio1-notes.html">Open BIO1 notes →</a>
  </div>
  <div class="card">
    <div class="card-head">
      <span class="module-code">BIO2</span>
      <h3>Studoku — BIO2 Exercises</h3>
    </div>
    <p class="module-sub">Codon degeneracy (221,184 sequences), ORF probabilities, two-base genetic code, E. coli information content across genome, transcriptome, proteome and metabolome.</p>
    <a class="btn btn-primary" href="studoku/bio2-exercises.html">Open BIO2 exercises →</a>
  </div>
  <div class="card">
    <div class="card-head">
      <span class="module-code">BIO3</span>
      <h3>Studoku — BIO3 Notes</h3>
    </div>
    <p class="module-sub">Biomolecule classes, protein folding and energy landscape, IDPs, misfolding and aggregation, allostery, enzymes, directed evolution, antibodies, nanobodies, phage display, proteomics, self-assembly, sustainable proteins. 173 key terms.</p>
    <a class="btn btn-primary" href="studoku/bio3-notes.html">Open BIO3 notes →</a>
  </div>
  <div class="card">
    <div class="card-head">
      <span class="module-code">UNIT</span>
      <h3>Units &amp; conversions</h3>
    </div>
    <p class="module-sub">Live unit converter and full unit reference for every dimension used across the platform — length, mass, time, energy, pressure, molarity, temperature and more — with all SI scale prefixes (milli, micro, nano, kilo, mega, …).</p>
    <a class="btn btn-primary" href="units/units.html">Open units &amp; conversions →</a>
  </div>
  <div class="card">
    <div class="card-head">
      <span class="module-code">TOOL</span>
      <h3>Codon Translator</h3>
    </div>
    <p class="module-sub">Translate codons (DNA/RNA triplets) into an amino-acid sequence using the standard genetic code. Supports spaced codons, comma-separated lists, and raw nucleotide sequences; DNA (T) is auto-converted to RNA (U).</p>
    <a class="btn btn-primary" href="codon-translator.html">Open codon translator →</a>
  </div>
</div>

${course.howToUse ? `
<h2 id="how-to-use">How to use this platform</h2>
<div class="card">${renderMath(course.howToUse)}</div>` : ''}

${course.sources ? `
<h2 id="sources">Source material</h2>
<div class="card">
  <p class="small muted">${renderMath(course.sourcesNote || 'Everything here is derived from the following files:')}</p>
  <ul class="small">${course.sources.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
</div>` : ''}

${course.notes ? `
<h2 id="notes">Notes on the material</h2>
<div class="card">${renderMath(course.notes)}</div>` : ''}
`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(course.title)}</title>
<meta name="description" content="${esc(course.subtitle || '')}">
<link rel="stylesheet" href="assets/katex/katex.min.css">
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/base.css">
<link rel="stylesheet" href="assets/css/components.css">
<link rel="stylesheet" href="assets/css/search.css">
</head>
<body data-search-page="search.html">
<a class="skip-link" href="#main">Skip to content</a>
<div class="app" style="grid-template-columns:1fr">
  <div class="main">
    <header class="topbar">
      <div class="crumbs"><span class="current">${esc(course.title)}</span></div>
      ${renderTopbarSearch('search.html')}
      <div class="topbar-spacer"></div>
      <button class="theme-toggle" data-theme-toggle aria-label="Toggle theme">☾</button>
    </header>
    <main class="content" id="main">
      ${body}
    </main>
    <footer class="footer">
      <span>27020 Bioengineering · interactive study platform</span>
      <span>Built from the official lecture slides, exercise sheets and exam-question lists.</span>
    </footer>
  </div>
</div>
<script src="assets/katex/katex.min.js"></script>
<script src="assets/js/nav.js"></script>
<script src="assets/js/search.js"></script>
</body>
</html>`;
}

/* ------------------------------------------------------------------ *
 * Units & conversions page (course-wide)
 * ------------------------------------------------------------------ */

function buildUnitsPage() {
  /* Group all units by dimension, sorted by factor. */
  var byDim = {};
  var unitMap = UNITS.UNITS;
  Object.keys(unitMap).forEach(function (key) {
    var info = unitMap[key];
    var dim = info.dim;
    if (!byDim[dim]) byDim[dim] = [];
    byDim[dim].push({
      key: key,
      factor: info.factor,
      offset: info.offset || 0
    });
  });

  /* unit → dimension, and for each unit a sensible "convert to" partner
     (the dimension's base unit, or any other unit when the unit IS the base),
     so a searched unit can open the converter pre-configured. */
  var unitToDim = {};
  var defaultTo = {};
  Object.keys(byDim).forEach(function (dim) {
    var units = byDim[dim];
    var base = null;
    units.forEach(function (u) { if (u.factor === 1) base = u.key; });
    units.forEach(function (u) {
      unitToDim[u.key] = dim;
      var partner = (base && base !== u.key) ? base
        : (units.length > 1 ? units.find(function (x) { return x.key !== u.key; }).key : u.key);
      defaultTo[u.key] = partner;
    });
  });

  var DIM_LABELS = {
    length: 'Length', area: 'Area', volume: 'Volume', mass: 'Mass',
    time: 'Time', energy: 'Energy', molar_energy: 'Molar energy',
    velocity: 'Velocity', density: 'Density', pressure: 'Pressure',
    amount: 'Amount of substance', molarity: 'Molarity',
    diffusivity: 'Diffusion coefficient', viscosity: 'Viscosity',
    gas_constant: 'Gas constant', charge: 'Electric charge',
    voltage: 'Voltage', capacitance: 'Capacitance', force: 'Force',
    power: 'Power', conductance: 'Conductance', molar_mass: 'Molar mass',
    surface_tension: 'Surface tension', number_density: 'Number density',
    flow_rate: 'Flow rate', frequency: 'Frequency', data: 'Data',
    count: 'Count', temperature: 'Temperature', dimensionless: 'Dimensionless / ratio'
  };

  var PREFIX_NAME = {
    1e24: 'yotta', 1e21: 'zetta', 1e18: 'exa', 1e15: 'peta',
    1e12: 'tera', 1e9: 'giga', 1e6: 'mega', 1e3: 'kilo',
    1e2: 'hecto', 1e1: 'deca', 1: 'base',
    1e-1: 'deci', 1e-2: 'centi', 1e-3: 'milli', 1e-6: 'micro',
    1e-9: 'nano', 1e-12: 'pico', 1e-15: 'femto', 1e-18: 'atto'
  };

  function prefixName(factor) { return PREFIX_NAME[factor] || ''; }

  function formatFactor(f) {
    if (f === 1) return '1';
    var e = f.toExponential(2);
    return e.replace(/e(\+?0*)/, '×10⁺').replace(/e(-?)(\d+)/, function (_, neg, n) {
      var exp = (neg ? '⁻' : '⁺') + n.split('').map(function (c) {
        return { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }[c] || c;
      }).join('');
      return '×10' + exp;
    });
  }

  var dimOrder = Object.keys(byDim).sort(function (a, b) {
    var la = DIM_LABELS[a] || a, lb = DIM_LABELS[b] || b;
    return la < lb ? -1 : la > lb ? 1 : 0;
  });

  var refHtml = dimOrder.map(function (dim) {
    var units = byDim[dim].slice().sort(function (a, b) { return a.factor - b.factor; });
    var rows = units.map(function (u) {
      var pre = prefixName(u.factor);
      var preHtml = pre && pre !== 'base' ? '<span class="unit-prefix">' + esc(pre) + '</span>' : '<span class="unit-prefix muted">base</span>';
      var off = u.offset ? ' · offset ' + esc(String(u.offset)) : '';
      return '<tr>' +
        '<td class="unit-sym">' + esc(u.key) + '</td>' +
        '<td>' + esc(prefixName(u.factor) === '' ? u.key : u.key) + off + '</td>' +
        '<td class="unit-prefix">' + esc(pre || '—') + '</td>' +
        '<td class="unit-factor">' + formatFactor(u.factor) + '</td>' +
        '</tr>';
    }).join('');
    return '<div class="dim-group">' +
      '<div class="dim-group-title">' + esc(DIM_LABELS[dim] || dim) + '</div>' +
      '<table><thead><tr><th>Symbol</th><th>Unit</th><th>Scale</th><th>× base unit</th></tr></thead><tbody>' +
      rows +
      '</tbody></table></div>';
  }).join('');

  /* SI scale prefix reference. */
  var prefixList = [
    ['yotta', 'Y', 1e24], ['zetta', 'Z', 1e21], ['exa', 'E', 1e18], ['peta', 'P', 1e15],
    ['tera', 'T', 1e12], ['giga', 'G', 1e9], ['mega', 'M', 1e6], ['kilo', 'k', 1e3],
    ['hecto', 'h', 1e2], ['deca', 'da', 1e1], ['base', '', 1],
    ['deci', 'd', 1e-1], ['centi', 'c', 1e-2], ['milli', 'm', 1e-3], ['micro', 'µ', 1e-6],
    ['nano', 'n', 1e-9], ['pico', 'p', 1e-12], ['femto', 'f', 1e-15], ['atto', 'a', 1e-18]
  ];
  var prefixHtml = prefixList.map(function (p) {
    return '<tr><td>' + esc(p[0]) + '</td><td class="unit-sym">' + esc(p[1]) + '</td><td class="unit-factor">' + formatFactor(p[2]) + '</td></tr>';
  }).join('');

  var body = `
<div class="page-head">
  <div class="eyebrow">27020 · Reference</div>
  <h1>Units &amp; conversions</h1>
  <p class="lede">Every unit used across the platform, grouped by dimension, with a live converter. Convert between milli, micro, nano, kilo, mega and every SI scale — mM to M, kDa to g/mol, µm to mm and more — just pick the dimension, the input unit and the output unit; the result updates as you type. Temperature conversions handle the °C ↔ K ↔ °F offsets automatically.</p>
</div>

<div class="unit-converter">
  <div class="converter-head">
    <label class="converter-label" for="conv-dimension">Dimension</label>
    <select id="conv-dimension"></select>
  </div>
  <div class="converter-row">
    <input type="number" id="conv-input" step="any" placeholder="Value">
    <select id="conv-from-unit"></select>
    <span class="converter-arrow">→</span>
    <select id="conv-to-unit"></select>
    <button class="btn-swap" id="conv-swap" title="Swap input and output">⇄</button>
    <output id="conv-result">—</output>
  </div>
  <p class="converter-note">Each unit option shows its SI scale prefix (kilo, milli, micro, …) and its factor relative to the dimension's base unit. Temperature conversions (°C, °F, K) account for the offset.</p>
</div>

<div class="common-conversions">
  <h2>Common conversions</h2>
  <p class="small muted">One-click presets — each button sets the dimension, the units and an example value, then converts immediately.</p>
  <div class="conv-grid">
    <button type="button" class="common-conv" data-dim="molarity" data-from="mM" data-to="M" data-value="5">mM → M</button>
    <button type="button" class="common-conv" data-dim="molarity" data-from="M" data-to="mM" data-value="1">M → mM</button>
    <button type="button" class="common-conv" data-dim="molar_mass" data-from="kDa" data-to="g/mol" data-value="50">kDa → g/mol</button>
    <button type="button" class="common-conv" data-dim="molar_mass" data-from="g/mol" data-to="kDa" data-value="50000">g/mol → kDa</button>
    <button type="button" class="common-conv" data-dim="temperature" data-from="°C" data-to="K" data-value="25">°C → K</button>
    <button type="button" class="common-conv" data-dim="temperature" data-from="K" data-to="°C" data-value="298.15">K → °C</button>
    <button type="button" class="common-conv" data-dim="length" data-from="µm" data-to="mm" data-value="500">µm → mm</button>
    <button type="button" class="common-conv" data-dim="length" data-from="mm" data-to="µm" data-value="1">mm → µm</button>
    <button type="button" class="common-conv" data-dim="volume" data-from="mL" data-to="L" data-value="500">mL → L</button>
    <button type="button" class="common-conv" data-dim="volume" data-from="L" data-to="mL" data-value="1">L → mL</button>
    <button type="button" class="common-conv" data-dim="mass" data-from="pg" data-to="g" data-value="1">pg → g</button>
    <button type="button" class="common-conv" data-dim="mass" data-from="g" data-to="pg" data-value="1">g → pg</button>
  </div>
</div>

<div class="units-reference">
  <h2>All units by dimension</h2>
  <p class="small muted">Complete unit registry. Click any dimension's units to see every scale variant available in the converter.</p>
  <div class="unit-filter">
    <input type="search" id="unit-filter" placeholder="Filter units (symbol, dimension, prefix…)" aria-label="Filter units">
  </div>
  ${refHtml}
</div>

<div class="si-prefixes">
  <h2>SI scale prefixes</h2>
  <p class="small muted">The standard metric prefixes used throughout the unit registry. Combine any prefix with a base unit (m, g, s, J, Pa, …) to get the scaled unit.</p>
  <table>
    <thead><tr><th>Prefix</th><th>Symbol</th><th>Factor</th></tr></thead>
    <tbody>${prefixHtml}</tbody>
  </table>
</div>
`;

  return {
    file: 'units.html',
    html: `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Units &amp; conversions — 27020 Bioengineering</title>
<meta name="description" content="Unit reference and live converter for all units used across the 27020 platform, grouped by dimension with SI scale prefixes.">
<link rel="stylesheet" href="../assets/katex/katex.min.css">
<link rel="stylesheet" href="../assets/css/tokens.css">
<link rel="stylesheet" href="../assets/css/base.css">
<link rel="stylesheet" href="../assets/css/components.css">
<link rel="stylesheet" href="../assets/css/search.css">
<link rel="stylesheet" href="../assets/css/units.css">
</head>
<body data-search-page="../search.html">
<a class="skip-link" href="#main">Skip to content</a>
<div class="app" style="grid-template-columns:1fr">
  <div class="main">
    <header class="topbar">
      <div class="crumbs"><a href="../index.html">Course</a><span class="sep">/</span><span class="current">Units &amp; conversions</span></div>
      <div class="topbar-spacer"></div>
      <button class="theme-toggle" data-theme-toggle aria-label="Toggle theme">☾</button>
    </header>
    <main class="content" id="main">
      ${body}
    </main>
    <footer class="footer">
      <span>27020 Bioengineering · interactive study platform</span>
      <span>Built from the official lecture slides, exercise sheets and exam-question lists.</span>
    </footer>
  </div>
</div>
<script src="../assets/katex/katex.min.js"></script>
<script src="../assets/js/units.js"></script>
<script src="../assets/js/units-converter.js"></script>
<script src="../assets/js/nav.js"></script>
<script src="../assets/js/search.js"></script>
<script>
(function () {
  /* Common-conversion presets drive the live converter above. */
  var C = window.BIO && window.BIO.UnitsConverter;
  var inputEl = document.getElementById('conv-input');
  var fromSel = document.getElementById('conv-from-unit');
  var toSel = document.getElementById('conv-to-unit');
  var dimSel = document.getElementById('conv-dimension');
  var filterEl = document.getElementById('unit-filter');
  var unitToDim = ${JSON.stringify(unitToDim)};
  var defaultTo = ${JSON.stringify(defaultTo)};
  if (!C || !inputEl || !fromSel || !toSel || !dimSel) return;

  /* A searched unit opens the converter already set to convert from it:
     units/units.html?from=kDa  →  from=kDa, to=base unit of the dimension. */
  var params = new URLSearchParams(window.location.search || '');
  var fromParam = params.get('from');
  if (fromParam && unitToDim[fromParam]) {
    var dim = unitToDim[fromParam];
    C.setDimension(dim);
    fromSel.value = fromParam;
    toSel.value = defaultTo[fromParam] || fromParam;
    inputEl.value = '1';
    C.convert();
    inputEl.focus();
  }

  document.querySelectorAll('.common-conv').forEach(function (btn) {
    btn.addEventListener('click', function () {
      C.setDimension(this.dataset.dim);
      fromSel.value = this.dataset.from;
      toSel.value = this.dataset.to;
      inputEl.value = this.dataset.value;
      C.convert();
      inputEl.focus();
    });
  });

  /* As-you-type filter for the dimension groups in the reference table. */
  if (filterEl) {
    filterEl.addEventListener('input', function () {
      var term = filterEl.value.trim().toLowerCase();
      document.querySelectorAll('.dim-group').forEach(function (group) {
        var title = group.querySelector('.dim-group-title');
        var rows = group.querySelectorAll('tbody tr');
        var shown = 0;
        var titleMatch = title && title.textContent.toLowerCase().indexOf(term) !== -1;
        rows.forEach(function (row) {
          var ok = term === '' || row.textContent.toLowerCase().indexOf(term) !== -1;
          row.style.display = ok ? '' : 'none';
          if (ok) shown++;
        });
        group.style.display = (term === '' || titleMatch || shown > 0) ? '' : 'none';
      });
    });
  }
})();
</script>
</body>
</html>`
  };
}

/* ------------------------------------------------------------------ *
 * Codon translator page (course-wide tool)
 * ------------------------------------------------------------------ */

function buildCodonTranslatorPage() {
  const css = `
:root {
  --bg: #f5f9f4;
  --fg: #13241c;
  --accent: #167a4a;
  --surface: #ffffff;
  --muted: #64776a;
  --border: #d4e0d4;
  --start: #15803d;
  --stop: #b91c1c;
  --dim: #9bb0a5;
  font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #0b110e;
    --fg: #e6efe9;
    --accent: #4ade80;
    --surface: #111914;
    --muted: #9bb0a5;
    --border: #2d3d34;
    --start: #4ade80;
    --stop: #f87171;
    --dim: #7aa091;
    color-scheme: dark;
  }
}
:root[data-theme="dark"] {
  --bg: #0b110e;
  --fg: #e6efe9;
  --accent: #4ade80;
  --surface: #111914;
  --muted: #9bb0a5;
  --border: #2d3d34;
  --start: #4ade80;
  --stop: #f87171;
  --dim: #7aa091;
  color-scheme: dark;
}
body {
  background: var(--bg);
  color: var(--fg);
  margin: 0;
  padding-block: 1rem max(16px, env(safe-area-inset-top, 0px));
  padding-left: max(16px, env(safe-area-inset-left, 0px));
  padding-right: max(16px, env(safe-area-inset-right, 0px));
  line-height: 1.55;
}
h1, h2, h3 { font-family: "Space Grotesk", Inter, sans-serif; margin: 0; }
h1 { font-size: 1.75rem; letter-spacing: -0.02em; text-wrap: balance; }
h2 { font-size: 1.25rem; margin-top: 1.6rem; color: var(--accent); }
h3 { font-size: 1rem; color: var(--muted); margin: 0.9rem 0 0.4rem; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 600; }
p { margin: 0 0 0.9rem; max-width: 62ch; }
.top { padding-block: 1.2rem 1rem; border-bottom: 1px solid var(--border); }
.sub { color: var(--muted); font-size: 0.95rem; max-width: 66ch; margin-top: 0.35rem; }
.panel { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 1rem 1.1rem; margin-top: 1rem; }
.row { display: flex; gap: 0.8rem; flex-wrap: wrap; align-items: center; margin-bottom: 0.75rem; }
label { font-size: 0.85rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.06em; display: block; margin-bottom: 0.25rem; }
textarea, input[type="text"], select {
  font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 1rem; width: 100%; min-width: 0;
  background: var(--bg); color: var(--fg); border: 1px solid var(--border);
  border-radius: 6px; padding: 0.55rem 0.65rem; box-sizing: border-box;
}
textarea { min-height: 120px; resize: vertical; }
select { width: auto; }
button {
  font-family: "Space Grotesk", Inter, sans-serif; font-size: 0.95rem;
  background: var(--accent); color: #fff; border: none; border-radius: 6px;
  padding: 0.55rem 1rem; cursor: pointer; align-self: flex-start;
}
button:hover { opacity: 0.9; }
.hint { font-size: 0.82rem; color: var(--muted); margin-top: 0.3rem; }
.out { margin-top: 1rem; }
.seq { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 1.15rem; font-variant-numeric: tabular-nums; }
.compact { margin-top: 0.5rem; }
.note { font-size: 0.86rem; color: var(--muted); }
table.codon { width: 100%; border-collapse: separate; border-spacing: 0; margin-top: 0.8rem; font-size: 0.86rem; }
table.codon th, table.codon td { border: 1px solid var(--border); padding: 0.32rem 0.42rem; text-align: center; }
table.codon th { background: var(--accent); color: #fff; font-weight: 600; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.06em; }
table.codon td.rowhead { background: var(--surface); color: var(--accent); font-weight: 700; font-family: "JetBrains Mono", monospace; }
table.codon td.cell { position: relative; min-height: 56px; vertical-align: top; font-size: 0.72rem; line-height: 1.25; }
.codon-triplet { font-weight: 700; font-family: "JetBrains Mono", monospace; color: var(--accent); font-size: 0.78rem; display: block; margin-bottom: 0.12rem; }
.codon-aa { font-size: 0.62rem; color: var(--fg); display: block; }
.codon-aa.stop { color: var(--stop); font-weight: 700; }
.codon-aa.start { color: var(--start); font-weight: 700; }
.res { margin-top: 0.6rem; display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 0.5rem; }
.item { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 0.55rem 0.65rem; position: relative; }
.item .pos { position: absolute; top: 0.45rem; right: 0.55rem; font-size: 0.7rem; color: var(--muted); font-family: "JetBrains Mono", monospace; }
.item .aa1 { font-family: "JetBrains Mono", monospace; font-size: 1.1rem; font-weight: 700; color: var(--accent); }
.item .aa3 { font-size: 0.78rem; color: var(--fg); }
.item.stop .aa1 { color: var(--stop); }
.item.start .aa1 { color: var(--start); }
.foot { margin-top: 2rem; padding-top: 1rem; border-top: 1px solid var(--border); color: var(--muted); font-size: 0.82rem; max-width: 64ch; }
.err { color: var(--stop); font-size: 0.86rem; margin-top: 0.4rem; }
.hidden { display: none !important; }
`;

  const bodyHtml = `
<header class="top">
  <h1>Codon Translator</h1>
  <p class="sub">Translate codons (DNA/RNA triplets) into an amino-acid sequence using the standard genetic code. Paste codons separated by spaces, commas, or newlines — or paste a raw sequence and it will be chunked into triplets.</p>
</header>

<div class="panel">
  <div class="row"><label for="codon-input">Codon / sequence input</label></div>
  <textarea id="codon-input" placeholder="AUG UUU GCA UAA
or a raw string: AUGUUUGCAUAA
(DNA with T is auto-converted to RNA U)"></textarea>
  <div class="row">
    <label for="mode">Read input as</label>
    <select id="mode" style="font-family:inherit;font-size:0.9rem;padding:0.4rem 0.5rem;border-radius:6px;border:1px solid var(--border);background:var(--surface);color:var(--fg);width:auto;">
      <option value="codons">Codons (space/comma/newline separated)</option>
      <option value="raw">Raw nucleotide sequence (chunked into triplets)</option>
    </select>
    <button id="translate">Translate</button>
  </div>
  <div id="hint" class="hint hidden">Tip: AUG codes for Methionine (start). UAA, UAG, UGA are stop codons.</div>
  <div id="error" class="err hidden"></div>
</div>

<div class="out" id="output" hidden>
  <h2 id="out-label">Amino-acid sequence</h2>
  <div class="seq compact" id="seq-one"></div>
  <div class="seq" id="seq-three"></div>
  <div id="results" class="res"></div>
  <p class="note" id="trailer"></p>
</div>

<h2 id="code-label">Standard genetic code (codon &rarr; amino acid)</h2>
<p class="note">First base = row, second base = column, third base = the entry within each cell. Stop codons end translation; AUG is the start codon (Methionine).</p>
<table class="codon">
  <thead><tr><th>1st &blacktriangleright; 2nd</th><th>U</th><th>C</th><th>A</th><th>G</th></tr></thead>
  <tbody id="codon-body"></tbody>
</table>

<p class="foot">Standard genetic code. DNA input (T) is treated as RNA (U). Trailing bases that do not form a complete codon are ignored when translating.</p>
`;

  const js = `
(function () {
  var CODE = {
    UUU: { aa1: 'F', aa3: 'Phe' }, UUC: { aa1: 'F', aa3: 'Phe' },
    UUA: { aa1: 'L', aa3: 'Leu' }, UUG: { aa1: 'L', aa3: 'Leu', start: true },
    UCU: { aa1: 'S', aa3: 'Ser' }, UCC: { aa1: 'S', aa3: 'Ser' },
    UCA: { aa1: 'S', aa3: 'Ser' }, UCG: { aa1: 'S', aa3: 'Ser' },
    UAU: { aa1: 'Y', aa3: 'Tyr' }, UAC: { aa1: 'Y', aa3: 'Tyr' },
    UAA: { aa1: '*', aa3: 'Stop', stop: true },
    UAG: { aa1: '*', aa3: 'Stop', stop: true },
    UGU: { aa1: 'C', aa3: 'Cys' }, UGC: { aa1: 'C', aa3: 'Cys' },
    UGA: { aa1: '*', aa3: 'Stop', stop: true },
    UGG: { aa1: 'W', aa3: 'Trp' },
    CUU: { aa1: 'L', aa3: 'Leu' }, CUC: { aa1: 'L', aa3: 'Leu' },
    CUA: { aa1: 'L', aa3: 'Leu' }, CUG: { aa1: 'L', aa3: 'Leu' },
    CCU: { aa1: 'P', aa3: 'Pro' }, CCC: { aa1: 'P', aa3: 'Pro' },
    CCA: { aa1: 'P', aa3: 'Pro' }, CCG: { aa1: 'P', aa3: 'Pro' },
    CAU: { aa1: 'H', aa3: 'His' }, CAC: { aa1: 'H', aa3: 'His' },
    CAA: { aa1: 'Q', aa3: 'Gln' }, CAG: { aa1: 'Q', aa3: 'Gln' },
    CGU: { aa1: 'R', aa3: 'Arg' }, CGC: { aa1: 'R', aa3: 'Arg' },
    CGA: { aa1: 'R', aa3: 'Arg' }, CGG: { aa1: 'R', aa3: 'Arg' },
    AUU: { aa1: 'I', aa3: 'Ile' }, AUC: { aa1: 'I', aa3: 'Ile' },
    AUA: { aa1: 'I', aa3: 'Ile' }, AUG: { aa1: 'M', aa3: 'Met', start: true },
    ACU: { aa1: 'T', aa3: 'Thr' }, ACC: { aa1: 'T', aa3: 'Thr' },
    ACA: { aa1: 'T', aa3: 'Thr' }, ACG: { aa1: 'T', aa3: 'Thr' },
    AAU: { aa1: 'N', aa3: 'Asn' }, AAC: { aa1: 'N', aa3: 'Asn' },
    AAA: { aa1: 'K', aa3: 'Lys' }, AAG: { aa1: 'K', aa3: 'Lys' },
    AGU: { aa1: 'S', aa3: 'Ser' }, AGC: { aa1: 'S', aa3: 'Ser' },
    AGA: { aa1: 'R', aa3: 'Arg' }, AGG: { aa1: 'R', aa3: 'Arg' },
    GUU: { aa1: 'V', aa3: 'Val' }, GUC: { aa1: 'V', aa3: 'Val' },
    GUA: { aa1: 'V', aa3: 'Val' }, GUG: { aa1: 'V', aa3: 'Val' },
    GCU: { aa1: 'A', aa3: 'Ala' }, GCC: { aa1: 'A', aa3: 'Ala' },
    GCA: { aa1: 'A', aa3: 'Ala' }, GCG: { aa1: 'A', aa3: 'Ala' },
    GAU: { aa1: 'D', aa3: 'Asp' }, GAC: { aa1: 'D', aa3: 'Asp' },
    GAA: { aa1: 'E', aa3: 'Glu' }, GAG: { aa1: 'E', aa3: 'Glu' },
    GGU: { aa1: 'G', aa3: 'Gly' }, GGC: { aa1: 'G', aa3: 'Gly' },
    GGA: { aa1: 'G', aa3: 'Gly' }, GGG: { aa1: 'G', aa3: 'Gly' }
  };
  var inputEl = document.getElementById('codon-input');
  var modeSel = document.getElementById('mode');
  var translateBtn = document.getElementById('translate');
  var outputEl = document.getElementById('output');
  var errorEl = document.getElementById('error');
  var seqOneEl = document.getElementById('seq-one');
  var seqThreeEl = document.getElementById('seq-three');
  var resultsEl = document.getElementById('results');
  var trailerEl = document.getElementById('trailer');
  var codonBody = document.getElementById('codon-body');
  function clean(s) { return String(s).toUpperCase().replace(/[^ACGTU]/g, ''); }
  function chunk(s) {
    var out = [];
    for (var i = 0; i + 2 < s.length; i += 3) out.push(s.slice(i, i + 3));
    return out;
  }
  function parseCodons(s) {
    var codons = [];
    String(s).split(/[\\s,]+/).filter(Boolean).forEach(function (tok) {
      var t = clean(tok);
      if (t.length === 3) codons.push(t);
    });
    return codons;
  }
  function translate() {
    errorEl.hidden = true;
    var cleaned = clean(inputEl.value).replace(/T/g, 'U');
    var codons = modeSel.value === 'raw' ? chunk(cleaned) : parseCodons(inputEl.value);
    if (codons.length === 0) {
      errorEl.hidden = false;
      errorEl.textContent = 'Enter at least one codon (e.g. AUG UUU GCA) or a raw nucleotide sequence.';
      outputEl.hidden = true;
      return;
    }
    var one = [], three = [], items = [], stopped = false;
    codons.forEach(function (c, i) {
      var info = CODE[c];
      var aa1 = info ? info.aa1 : '?';
      var aa3 = info ? info.aa3 : 'Unknown';
      var isStart = Boolean(info && info.start);
      var isStop = Boolean(info && info.stop);
      one.push(aa1); three.push(aa3);
      items.push({ pos: i + 1, codon: c, aa1: aa1, aa3: aa3, start: isStart, stop: isStop });
      if (isStop) stopped = true;
    });
    seqOneEl.textContent = one.join(' ');
    seqThreeEl.textContent = three.join(' - ');
    resultsEl.innerHTML = '';
    items.forEach(function (it) {
      var div = document.createElement('div');
      div.className = 'item' + (it.stop ? ' stop' : '') + (it.start ? ' start' : '');
      div.innerHTML = '<span class="pos">' + it.pos + '</span>' +
        '<span class="aa1">' + (it.aa1 === '*' ? '*' : it.aa1) + '</span>' +
        '<span class="aa3">' + it.aa3 + '</span>' +
        '<span style="display:block;font-family:JetBrains Mono,monospace;font-size:0.7rem;color:var(--dim);margin-top:0.2rem;">' + it.codon + '</span>';
      resultsEl.appendChild(div);
    });
    var tail = '';
    if (modeSel.value === 'raw' && cleaned.length % 3 !== 0) tail = ' (' + (cleaned.length % 3) + ' trailing base' + (cleaned.length % 3 !== 1 ? 's' : '') + ' ignored)';
    if (stopped) tail += ' — translation stops at the first stop codon.';
    trailerEl.textContent = codons.length + ' codon' + (codons.length !== 1 ? 's' : '') + ' translated' + tail;
    outputEl.hidden = false;
    outputEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  translateBtn.addEventListener('click', translate);
  var html = '';
  ['U', 'C', 'A', 'G'].forEach(function (f) {
    html += '<tr><td class="rowhead">' + f + '</td>';
    ['U', 'C', 'A', 'G'].forEach(function (s) {
      html += '<td class="cell">';
      ['U', 'C', 'A', 'G'].forEach(function (t) {
        var c = f + s + t, info = CODE[c];
        if (!info) html += '<span class="codon-triplet">' + c + '</span><span class="codon-aa">—</span>';
        else html += '<span class="codon-triplet">' + c + '</span><span class="codon-aa' + (info.stop ? ' stop' : '') + (info.start ? ' start' : '') + '">' + info.aa3 + ' (' + info.aa1 + ')</span>';
      });
      html += '</td>';
    });
    html += '</tr>';
  });
  codonBody.innerHTML = html;
  inputEl.value = 'AUG UUU GCA UAA';
})();
`;

  return {
    file: 'codon-translator.html',
    html: `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Codon Translator — 27020 Bioengineering</title>
<meta name="description" content="Translate codons into amino-acid sequences using the standard genetic code.">
<link rel="stylesheet" href="assets/katex/katex.min.css">
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/base.css">
<link rel="stylesheet" href="assets/css/components.css">
<link rel="stylesheet" href="assets/css/search.css">
<style>${css}</style>
</head>
<body data-search-page="search.html" style="--accent:#167a4a;--accent-strong:#15803d;--accent-soft:#e8f0ec;--accent-border:#b6c9fb">
<a class="skip-link" href="#main">Skip to content</a>
<div class="app" style="grid-template-columns:1fr">
  <div class="main">
    <header class="topbar">
      <div class="crumbs"><a href="index.html">Course</a><span class="sep">/</span><span class="current">Codon Translator</span></div>
      <div class="topbar-spacer"></div>
      <button class="theme-toggle" data-theme-toggle aria-label="Toggle theme">☾</button>
    </header>
    <main class="content" id="main">
      ${bodyHtml}
    </main>
    <footer class="footer">
      <span>27020 Bioengineering · interactive study platform</span>
      <span>Built from the official lecture slides, exercise sheets and exam-question lists.</span>
    </footer>
  </div>
</div>
<script src="assets/katex/katex.min.js"></script>
<script src="assets/js/nav.js"></script>
<script src="assets/js/search.js"></script>
<script>${js}</script>
</body>
</html>`
  };
}

/* ------------------------------------------------------------------ *
 * Build
 * ------------------------------------------------------------------ */

function build() {
  rmrf(SITE);
  mkdirp(ASSETS);

  /* css */
  mkdirp(path.join(ASSETS, 'css'));
  for (const f of ['tokens.css', 'base.css', 'components.css', 'search.css', 'units.css']) {
    fs.copyFileSync(path.join(SHARED, 'css', f), path.join(ASSETS, 'css', f));
  }

  /* shared js */
  mkdirp(path.join(ASSETS, 'js'));
  for (const f of fs.readdirSync(path.join(SHARED, 'js'))) {
    if (f.endsWith('.js')) fs.copyFileSync(path.join(SHARED, 'js', f), path.join(ASSETS, 'js', f));
  }

  /* katex */
  const katexDist = path.join(ROOT, 'node_modules', 'katex', 'dist');
  mkdirp(path.join(ASSETS, 'katex'));
  fs.copyFileSync(path.join(katexDist, 'katex.min.css'), path.join(ASSETS, 'katex', 'katex.min.css'));
  fs.copyFileSync(path.join(katexDist, 'katex.min.js'), path.join(ASSETS, 'katex', 'katex.min.js'));
  copyDir(path.join(katexDist, 'fonts'), path.join(ASSETS, 'katex', 'fonts'));

  /* structure diagrams (SVG) referenced by module content */
  copyDir(path.join(SHARED, 'assets', 'structures'), path.join(ASSETS, 'structures'));

  /* images referenced by module content (residue-mass table, genetic code, …) */
  copyDir(path.join(SHARED, 'assets', 'images'), path.join(ASSETS, 'images'));

  /* module scripts */
  mkdirp(path.join(ASSETS, 'js', 'modules'));
  for (const mod of modules) {
    for (const name of mod.scripts) {
      /* A module script may live in a subdirectory (`calculators/01-x.js`),
       * so the destination directory has to be created before the copy. */
      const dest = path.join(ASSETS, 'js', 'modules', `${mod.id}-${name}`);
      mkdirp(path.dirname(dest));
      fs.copyFileSync(path.join(mod.dir, name), dest);
    }
  }

  /* module pages */
  for (const mod of modules) {
    const dir = path.join(SITE, mod.id);
    mkdirp(dir);
    for (const page of buildModulePages(mod)) {
      fs.writeFileSync(path.join(dir, page.file), page.html);
    }
  }

  /* past exam papers (course-wide) */
  const examDir = path.join(SITE, 'exams');
  mkdirp(examDir);
  for (const [examId, exam] of Object.entries(examsData)) {
    const page = renderExamPage(examId, exam);
    fs.writeFileSync(path.join(examDir, page.file), page.html);
  }

  /* Studoku content pages (course-wide) */
  const studokuDir = path.join(SITE, 'studoku');
  mkdirp(studokuDir);
  for (const [studokuId, studoku] of Object.entries(studokuData)) {
    const page = renderStudokuPage(studokuId, studoku);
    fs.writeFileSync(path.join(studokuDir, page.file), page.html);
  }

  /* Units & conversions page (course-wide) */
  const unitsDir = path.join(SITE, 'units');
  mkdirp(unitsDir);
  const unitsPage = buildUnitsPage();
  fs.writeFileSync(path.join(unitsDir, unitsPage.file), unitsPage.html);

  /* Codon translator page (course-wide) */
  const codonPage = buildCodonTranslatorPage();
  fs.writeFileSync(path.join(SITE, codonPage.file), codonPage.html);

  /* landing page */
  fs.writeFileSync(path.join(SITE, 'index.html'), buildLandingPage());

  /* the search index and the search page */
  const searchIndex = writeSearchIndex();
  fs.writeFileSync(path.join(SITE, 'search.html'), buildSearchPage());

  /* Every internal link has to resolve.  A broken one is a 404 that a
   * reader hits, so it fails the build here rather than waiting for the
   * end-to-end suite. */
  const links = checkInternalLinks(SITE);
  if (links.broken.length) {
    console.error('\nBROKEN INTERNAL LINKS');
    for (const b of links.broken.slice(0, 25)) {
      console.error(`  ${b.page}  ->  ${b.href}`);
    }
    if (links.broken.length > 25) {
      console.error(`  … and ${links.broken.length - 25} more`);
    }
    console.error(`  (${links.broken.length} broken of ${links.checked} checked)\n`);
    throw new Error(`${links.broken.length} internal link(s) do not resolve`);
  }

  /* a small manifest so the tests can assert on the build */
  const manifest = {
    built: true,
    course: course.title,
    expectedModules: moduleIds,
    missingModules,
    modules: modules.map((m) => ({
      id: m.id,
      code: m.meta.code,
      title: m.meta.title,
      topics: (m.meta.topics || []).length,
      formulas: (m.content.formulas || []).length,
      examples: (m.content.examples || []).length,
      calculators: CALC.all().filter((c) => moduleOwnsCalc(m, c)).length,
      simulations: SIMS.all().filter((s) => moduleOwnsSim(m, s)).length,
      practice: ((m.content.exam || {}).practice || []).length,
      pages: MODULE_PAGES.map((p) => p.file)
    }))
  };
  fs.writeFileSync(path.join(SITE, 'build-manifest.json'), JSON.stringify(manifest, null, 2));

  const totals = manifest.modules.reduce((a, m) => ({
    topics: a.topics + m.topics,
    formulas: a.formulas + m.formulas,
    examples: a.examples + m.examples,
    calculators: a.calculators + m.calculators,
    simulations: a.simulations + m.simulations,
    practice: a.practice + m.practice
  }), { topics: 0, formulas: 0, examples: 0, calculators: 0, simulations: 0, practice: 0 });

  console.log('Build complete.');
  console.log(`  modules      ${manifest.modules.length}${missingModules.length ? ` (of ${moduleIds.length} — missing: ${missingModules.join(', ')})` : ''}`);
  console.log(`  topics       ${totals.topics}`);
  console.log(`  formulas     ${totals.formulas}`);
  console.log(`  examples     ${totals.examples}`);
  console.log(`  calculators  ${totals.calculators}`);
  console.log(`  simulations  ${totals.simulations}`);
  console.log(`  practice     ${totals.practice}`);
  console.log(`  search       ${searchIndex.records.length} records over ${searchIndex.modules.length} modules`);
  console.log(`  links        ${links.checked} checked, 0 broken`);
}

if (require.main === module) {
  try {
    build();
  } catch (err) {
    console.error('\nBUILD FAILED\n');
    console.error(err.stack || err.message);
    process.exit(1);
  }
}

module.exports = { build, slug, checkInternalLinks, plainText, buildSearchIndex, truncate };
