/* e2e/run.js — end-to-end checks against the built site.
 *
 * Usage: npm run test:e2e
 *
 * Requires the site to be built (`npm run build`) first.  Starts a local
 * server, drives Chromium through every module page, and checks that
 * navigation, maths rendering, calculators and simulations actually work.
 */
'use strict';

const path = require('path');
const fs = require('fs');
const os = require('os');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..', '..');
const SITE = path.join(ROOT, 'site');
const PORT = 4178;
const BASE = `http://127.0.0.1:${PORT}`;

/* Playwright pins an exact browser revision, and that revision is not always
 * the one present on the machine.  The browser lookup lives in browser.js so
 * that the diagnostic scripts under .work/ can reuse it. */
const { launchOptions } = require('./browser.js');

let passed = 0;
let failed = 0;
const failures = [];

function ok(name) {
  passed++;
  console.log('  ✓ ' + name);
}
function bad(name, detail) {
  failed++;
  failures.push(`${name}${detail ? ' — ' + detail : ''}`);
  console.log('  ✗ ' + name + (detail ? ' — ' + detail : ''));
}
function assert(cond, name, detail) {
  if (cond) ok(name); else bad(name, detail);
}

async function main() {
  if (!fs.existsSync(path.join(SITE, 'index.html'))) {
    console.error('The site has not been built. Run `npm run build` first.');
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(path.join(SITE, 'build-manifest.json'), 'utf8'));

  /* ---------------- every module is present ---------------- */
  console.log('\nModule coverage');
  const missing = manifest.missingModules || [];
  assert(missing.length === 0,
    `all ${manifest.expectedModules.length} course modules were built`,
    `missing: ${missing.join(', ')}`);

  /* start the server */
  const { createServer } = require('http');
  const TYPES = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2',
    '.woff': 'font/woff', '.ttf': 'font/ttf'
  };
  const server = createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(SITE, p);
    if (!file.startsWith(SITE)) { res.writeHead(403).end(); return; }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404).end('not found'); return; }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
      res.end(data);
    });
  });
  await new Promise((r) => server.listen(PORT, r));

  const browser = await chromium.launch(launchOptions());
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  const consoleErrors = [];
  page.on('pageerror', (e) => consoleErrors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });

  try {
    /* ---------------- landing page ---------------- */
    console.log('\nLanding page');
    await page.goto(`${BASE}/index.html`, { waitUntil: 'networkidle' });
    assert((await page.title()).length > 0, 'landing page has a title');
    const moduleLinks = await page.$$eval('.module-card', (els) => els.map((e) => e.getAttribute('href')));
    assert(moduleLinks.length === manifest.modules.length,
      `landing page links to all ${manifest.modules.length} modules`,
      `found ${moduleLinks.length}`);

    for (const m of manifest.modules) {
      const resp = await page.goto(`${BASE}/${m.id}/index.html`, { waitUntil: 'networkidle' });
      assert(resp && resp.status() === 200, `${m.code} overview responds 200`);
      const heading = await page.textContent('h1');
      assert(!!heading && heading.trim().length > 0, `${m.code} overview has a heading`);
    }

    /* ---------------- every page of every module ---------------- */
    console.log('\nModule pages');
    for (const m of manifest.modules) {
      for (const file of m.pages) {
        const resp = await page.goto(`${BASE}/${m.id}/${file}`, { waitUntil: 'networkidle' });
        assert(resp && resp.status() === 200, `${m.code}/${file} responds 200`);
        const h1 = await page.textContent('h1');
        assert(!!h1 && h1.trim().length > 0, `${m.code}/${file} has a heading`);

        /* The page must carry real prose, not a title and an empty shell. */
        const textLen = await page.evaluate(() =>
          (document.querySelector('main') || document.body).innerText.replace(/\s+/g, ' ').trim().length
        );
        assert(textLen > 400, `${m.code}/${file} has substantive content`,
          `only ${textLen} characters of text`);
      }
    }

    /* ---------------- theory and examples are populated ---------------- */
    console.log('\nContent depth');
    for (const m of manifest.modules) {
      await page.goto(`${BASE}/${m.id}/theory.html`, { waitUntil: 'networkidle' });
      const sections = await page.$$eval('section.theory-section', (els) => els.length);
      const tocEntries = await page.$$eval('.nav-link.toc-link', (els) => els.length);
      assert(sections > 0, `${m.code} theory page has theory sections`, `found ${sections}`);
      assert(tocEntries === sections,
        `${m.code} theory table of contents lists every topic`,
        `${tocEntries} entries for ${sections} sections`);

      await page.goto(`${BASE}/${m.id}/examples.html`, { waitUntil: 'domcontentloaded' });
      const examples = await page.$$eval('.example', (els) => els.length);
      assert(examples > 0, `${m.code} examples page shows its worked examples`,
        `found ${examples}`);

      await page.goto(`${BASE}/${m.id}/formulas.html`, { waitUntil: 'domcontentloaded' });
      const cards = await page.$$eval('.formula-card', (els) => els.length);
      assert(cards > 0, `${m.code} formulas page shows its formula cards`, `found ${cards}`);
    }

    /* ---------------- internal links resolve ---------------- */
    console.log('\nLink integrity');
    for (const m of manifest.modules) {
      for (const file of m.pages) {
        await page.goto(`${BASE}/${m.id}/${file}`, { waitUntil: 'domcontentloaded' });
        const hrefs = await page.$$eval('a[href]', (els) =>
          els.map((e) => e.getAttribute('href')).filter((h) => h && !/^(https?:|mailto:|#|javascript:)/.test(h))
        );
        const broken = [];
        for (const href of [...new Set(hrefs)]) {
          const url = new URL(href, `${BASE}/${m.id}/${file}`).toString();
          const r = await page.request.get(url);
          if (!r.ok()) broken.push(href);
        }
        assert(broken.length === 0, `${m.code}/${file} has no broken links`,
          broken.slice(0, 4).join(', '));
      }
    }

    /* ---------------- maths is rendered ---------------- */
    console.log('\nMaths rendering');
    for (const m of manifest.modules) {
      await page.goto(`${BASE}/${m.id}/formulas.html`, { waitUntil: 'networkidle' });
      const katexCount = await page.$$eval('.katex', (els) => els.length);
      assert(katexCount > 0, `${m.code} formulas page renders KaTeX`, `found ${katexCount}`);
    }

    /* KaTeX does not throw on a bad formula — it renders the source in red
     * inside a .katex-error span and carries on.  A build-time validator
     * catches what it can, but the browser is the only place that sees every
     * formula on every page, so this check runs over all of them. */
    console.log('\nBroken maths');
    for (const m of manifest.modules) {
      for (const file of m.pages) {
        await page.goto(`${BASE}/${m.id}/${file}`, { waitUntil: 'domcontentloaded' });
        const errors = await page.$$eval('.katex-error', (els) =>
          els.map((e) => e.textContent.trim()).filter(Boolean));
        assert(errors.length === 0, `${m.code}/${file} has no broken LaTeX`,
          errors.slice(0, 3).join(' | '));
      }
    }

    /* ------------------------------------------------------------------ *
     * The reader must never see the source of an equation.
     *
     * KaTeX keeps the original LaTeX in a hidden MathML <annotation>, so
     * the honest test removes those nodes and then looks at what is left:
     * anything still looking like "\frac" or "\times" is an equation that
     * was never typeset and is being shown to the student as markup.
     * ------------------------------------------------------------------ */
    console.log('\nUn-typeset maths');
    for (const m of manifest.modules) {
      for (const file of m.pages) {
        await page.goto(`${BASE}/${m.id}/${file}`, { waitUntil: 'networkidle' });
        const raw = await page.evaluate(() => {
          document.querySelectorAll('.katex-mathml').forEach((e) => e.remove());
          const text = document.body.innerText;
          const hits = text.match(/\\[a-zA-Z]+/g) || [];
          /* The first hit with a little context around it. */
          const at = text.search(/\\[a-zA-Z]+/);
          const ctx = at === -1 ? '' : text.slice(Math.max(0, at - 60), at + 60).replace(/\s+/g, ' ');
          return { count: hits.length, ctx };
        });
        assert(raw.count === 0, `${m.code}/${file} shows no un-typeset LaTeX`,
          `${raw.count} command(s) visible, e.g. …${raw.ctx}…`);
      }
    }

    /* ------------------------------------------------------------------ *
     * The browser must not re-typeset an equation the build already
     * typeset.
     *
     * The build renders every display equation to HTML.  If the page's
     * script then took that rendered markup's text — the glyphs, "S=18"
     * for a fraction — and handed it back to KaTeX as LaTeX source, the
     * equation would silently lose every fraction, exponent and
     * subscript.  The check compares the page as the server sent it with
     * the page as the browser has it: the display equations must be
     * byte-for-byte identical.
     * ------------------------------------------------------------------ */
    console.log('\nMaths survive the browser');
    const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
    const noJsPage = await noJs.newPage();
    for (const m of manifest.modules) {
      for (const file of m.pages) {
        await page.goto(`${BASE}/${m.id}/${file}`, { waitUntil: 'networkidle' });
        const live = await page.$$eval('.math-display', (els) => els.map((e) => e.outerHTML));

        await noJsPage.goto(`${BASE}/${m.id}/${file}`, { waitUntil: 'domcontentloaded' });
        const served = await noJsPage.$$eval('.math-display', (els) => els.map((e) => e.outerHTML));

        assert(live.length === served.length,
          `${m.code}/${file} keeps every display equation`, `${live.length} live, ${served.length} served`);
        for (let i = 0; i < live.length; i++) {
          if (live[i] !== served[i]) {
            /* Report the structural difference, which is far more useful
             * than two kilobytes of markup. */
            const shape = (html) => {
              const counts = {};
              for (const cls of ['mfrac', 'msup', 'msub', 'msupsub', 'mroot', 'mtable']) {
                counts[cls] = (html.match(new RegExp(`class="${cls}"`, 'g')) || []).length;
              }
              return counts;
            };
            assert(false, `${m.code}/${file} display equation ${i + 1} is unchanged by the browser`,
              `served ${JSON.stringify(shape(served[i]))} → live ${JSON.stringify(shape(live[i]))}`);
          }
        }
      }
    }
    await noJs.close();

    /* ---------------- calculators actually solve ---------------- */
    console.log('\nCalculators');
    let calcCount = 0;
    for (const m of manifest.modules) {
      if (!m.calculators) continue;
      await page.goto(`${BASE}/${m.id}/calculators.html`, { waitUntil: 'networkidle' });
      const n = await page.$$eval('[data-calc]', (els) => els.length);
      assert(n === m.calculators, `${m.code} mounts all ${m.calculators} calculators`, `mounted ${n}`);

      const cards = await page.$$('[data-calc]');
      for (const card of cards) {
        calcCount++;
        const id = await card.getAttribute('data-calc');
        /* fill every writable input with a plausible value and calculate */
        const inputs = await card.$$('input.calc-input:not([readonly])');
        for (const inp of inputs) {
          const isNumber = await inp.getAttribute('type');
          if (isNumber === 'radio' || isNumber === 'checkbox') continue;
          await inp.fill('2');
        }
        const btn = await card.$('button.btn-primary');
        if (btn) await btn.click();
        await page.waitForTimeout(120);
        const answer = await card.$('.calc-answer-value');
        const errored = await card.$('.calc-msg-warn');
        assert(!!answer || !!errored, `calculator ${id} produced a result or a clear diagnostic`);
        if (answer) {
          const text = (await answer.textContent()).trim();
          assert(text.length > 0 && text !== 'NaN' && text !== 'undefined',
            `calculator ${id} produced a finite value`, `got "${text}"`);
          assert(!/^(-)?(Infinity|NaN)$/.test(text) && !/\binf\b|\bnan\b/i.test(text),
            `calculator ${id} result is not a non-finite number`, `got "${text}"`);
        }
      }
    }
    assert(calcCount > 0, 'at least one calculator was exercised');

    /* ---------------- simulations respond to parameters ---------------- */
    console.log('\nSimulations');
    let simCount = 0;
    for (const m of manifest.modules) {
      if (!m.simulations) continue;
      await page.goto(`${BASE}/${m.id}/simulations.html`, { waitUntil: 'networkidle' });
      const n = await page.$$eval('[data-sim]', (els) => els.length);
      assert(n === m.simulations, `${m.code} mounts all ${m.simulations} simulations`, `mounted ${n}`);

      const sims = await page.$$('[data-sim]');
      for (const sim of sims) {
        simCount++;
        const id = await sim.getAttribute('data-sim');
        const sliders = await sim.$$('input.sim-slider');
        assert(sliders.length > 0, `simulation ${id} exposes adjustable parameters`);

        const before = await sim.$eval('.sim-readout-grid', (e) => e.textContent).catch(() => '');
        if (sliders.length) {
          await sliders[0].evaluate((el) => {
            const min = parseFloat(el.min);
            const max = parseFloat(el.max);
            const mid = min + (max - min) * 0.73;
            el.value = String(mid);
            el.dispatchEvent(new Event('input', { bubbles: true }));
          });
          await page.waitForTimeout(150);
        }
        const after = await sim.$eval('.sim-readout-grid', (e) => e.textContent).catch(() => '');
        assert(before !== after, `simulation ${id} responds to a parameter change`);
        const svgCount = await sim.$$eval('svg.plot', (els) => els.length);
        assert(svgCount > 0, `simulation ${id} renders at least one plot`);
      }
    }
    assert(simCount > 0, 'at least one simulation was exercised');

    /* ---------------- no broken geometry ---------------- */
    /* A plot whose scale arithmetic goes wrong does not throw: it quietly
     * writes "NaN" into the SVG, and the browser then complains about the
     * attribute while the chart renders as an empty box.  The failure is
     * invisible to a "does it throw?" check, so the attributes themselves
     * are inspected. */
    console.log('\nPlot geometry');
    for (const m of manifest.modules) {
      for (const file of m.pages) {
        await page.goto(`${BASE}/${m.id}/${file}`, { waitUntil: 'networkidle' });
        const broken = await page.evaluate(() => {
          /* Only the numeric geometry attributes can hold a broken
           * coordinate; aria-label and friends are prose. */
          const GEOM = ['x', 'y', 'cx', 'cy', 'r', 'rx', 'ry', 'd', 'width', 'height',
            'x1', 'y1', 'x2', 'y2', 'points', 'transform', 'offset'];
          const hits = [];
          for (const el of document.querySelectorAll('svg *')) {
            for (const attr of el.attributes) {
              if (!GEOM.includes(attr.name)) continue;
              if (/NaN|Infinity/i.test(attr.value)) {
                hits.push(`${el.tagName.toLowerCase()}@${attr.name}="${attr.value}"`);
              }
            }
          }
          return hits.slice(0, 4);
        });
        assert(broken.length === 0, `${m.code}/${file} draws no NaN or Infinity geometry`,
          broken.join(' '));
      }
    }

    /* ---------------- exam section ---------------- */
    console.log('\nExam preparation');
    for (const m of manifest.modules) {
      await page.goto(`${BASE}/${m.id}/exam.html`, { waitUntil: 'networkidle' });
      const items = await page.$$eval('.quiz-item', (els) => els.length);
      assert(items > 0, `${m.code} exam page has practice questions`, `found ${items}`);
      const answers = await page.$$eval('.quiz-answer', (els) => els.length);
      assert(answers === items, `${m.code} every practice question has a solution`);
      /* open one and check the body renders.  The interactive element is the
       * <summary> inside the <details>; clicking the <details> itself lands
       * on dead space to the right of the summary and does nothing. */
      const first = await page.$('.quiz-answer');
      if (first) {
        const summary = await first.$('summary');
        if (summary) {
          await summary.click();
        } else {
          await first.click();
        }
        await page.waitForTimeout(120);
        const open = await page.$eval('.quiz-answer', (e) => e.open);
        assert(open === true, `${m.code} practice solutions open on click`);
        const revealed = await page.$$eval('.quiz-item.is-revealed', (els) => els.length);
        assert(revealed >= 1, `${m.code} marks a worked-through question as revealed`);
      }
    }

    /* ---------------- site-wide search ---------------- */
    console.log('\nSite-wide search');
    {
      const resp = await page.goto(`${BASE}/search.html`, { waitUntil: 'networkidle' });
      assert(resp && resp.status() === 200, 'the search page responds 200');
      assert(await page.isVisible('[data-search-live]'), 'the search page has a search box');

      const indexed = await page.evaluate(() =>
        window.BIO_SEARCH_INDEX ? window.BIO_SEARCH_INDEX.records.length : 0);
      assert(indexed > 100, 'the search index is loaded', `${indexed} records`);

      /* A word that is certain to be in the material. */
      await page.fill('[data-search-live]', 'osmosis');
      await page.waitForTimeout(250);
      let results = await page.$$eval('.search-result', (els) => els.map((e) => e.getAttribute('href')));
      assert(results.length > 0, 'searching for a known term finds results', `${results.length} hits`);
      assert(await page.$$eval('.search-result mark', (els) => els.length) > 0,
        'the matches are highlighted');

      /* The first result has to land on a real page and a real anchor. */
      const first = results[0];
      const url = new URL(first, `${BASE}/search.html`).toString();
      const r = await page.request.get(url);
      assert(r.ok(), 'the first search result resolves', first);
      const [file, anchor] = first.split('#');
      const body = await (await page.request.get(new URL(file, `${BASE}/search.html`).toString())).text();
      assert(body.includes(`id="${anchor}"`), 'the first result lands on an anchor that exists', first);

      /* A phrase that is spelled with a dash in the material. */
      await page.fill('[data-search-live]', 'hardy weinberg');
      await page.waitForTimeout(250);
      results = await page.$$eval('.search-result', (els) => els.map((e) => e.getAttribute('href')));
      assert(results.length > 0, 'a hyphenated name is found from its spaced spelling');

      /* The module filter has to narrow the results. */
      await page.fill('[data-search-live]', 'energy');
      await page.waitForTimeout(250);
      const before = await page.$$eval('.search-result', (els) => els.length);
      await page.selectOption('[data-search-module]', manifest.modules[0].id);
      await page.waitForTimeout(250);
      const after = await page.$$eval('.search-result', (els) => els.length);
      assert(after > 0 && after <= before, 'the module filter narrows the results',
        `${before} before, ${after} after`);
      const groupTitles = await page.$$eval('.search-group-title a', (els) => els.map((e) => e.textContent.trim()));
      assert(groupTitles.length === 1, 'only one module is left', groupTitles.join(', '));

      /* The kind filter has to work as well. */
      await page.click('[data-search-reset]');
      await page.waitForTimeout(200);
      const all = await page.$$eval('.search-result', (els) => els.length);
      await page.uncheck('[data-search-kind="formula"]');
      await page.waitForTimeout(250);
      const kinds = await page.$$eval('.search-result .search-kind', (els) => els.map((e) => e.textContent.trim()));
      assert(all > 0 && kinds.length > 0 && !kinds.includes('Formula card'),
        'switching off a kind removes those results');
      await page.click('[data-search-reset]');
      await page.waitForTimeout(200);

      /* The course's own published material must be findable too: the
       * exam question lists and the exercise sheets, not only the material
       * written for this site. */
      await page.fill('[data-search-live]', 'protein');
      await page.waitForTimeout(300);
      const pubKinds = await page.$$eval('.search-result .search-kind', (els) => els.map((e) => e.textContent.trim()));
      assert(pubKinds.includes('Published exam question'),
        'a published exam question is found by search', Array.from(new Set(pubKinds)).join(', '));
      assert(pubKinds.includes('Published exercise'),
        'a published exercise is found by search', Array.from(new Set(pubKinds)).join(', '));

      /* And the theory itself.  It has to be found as theory, not folded
       * into the topic it belongs to: the search page offers a "Theory"
       * filter, and if the theory text were indexed under another kind that
       * checkbox would match nothing. */
      await page.fill('[data-search-live]', 'thermodynamic equilibrium');
      await page.waitForTimeout(300);
      const thKinds = await page.$$eval('.search-result .search-kind', (els) => els.map((e) => e.textContent.trim()));
      assert(thKinds.length > 0, 'the theory is found by search',
        `${thKinds.length} result(s)`);
      assert(thKinds.includes('Theory'), 'the theory is found under the Theory kind',
        Array.from(new Set(thKinds)).join(', '));

      /* Every kind the search page offers has to match something.  A filter
       * that returns nothing is worse than no filter: the reader concludes
       * the material is missing. */
      const kindValues = await page.$$eval('[data-search-kind]', (els) => els.map((e) => e.getAttribute('data-search-kind')));
      for (const kind of kindValues) {
        await page.click('[data-search-reset]');
        await page.waitForTimeout(150);
        await page.fill('[data-search-live]', 'the');
        await page.waitForTimeout(250);
        for (const other of kindValues) {
          if (other === kind) continue;
          await page.uncheck(`[data-search-kind="${other}"]`);
        }
        await page.waitForTimeout(250);
        const only = await page.$$eval('.search-result .search-kind', (els) => els.map((e) => e.textContent.trim()));
        assert(only.length > 0, `the "${kind}" filter finds something on its own`,
          `${only.length} result(s)`);
      }
      await page.click('[data-search-reset]');
      await page.waitForTimeout(200);

      /* The box in the top bar has to work on every page, and to work as a
       * plain GET form so that it also works without JavaScript. */
      await page.goto(`${BASE}/${manifest.modules[0].id}/index.html`, { waitUntil: 'networkidle' });
      assert(await page.isVisible('.topbar-search input[type="search"]'),
        'every module page has a search box in the top bar');
      await page.fill('.topbar-search input[type="search"]', 'codon');
      await page.press('.topbar-search input[type="search"]', 'Enter');
      await page.waitForLoadState('networkidle');
      assert(page.url().includes('search.html?q=codon'), 'the top-bar box leads to the search page',
        page.url());
      const fromTopbar = await page.$$eval('.search-result', (els) => els.length);
      assert(fromTopbar > 0, 'the search page shows the results of the top-bar query');

      /* "/" has to put the cursor in the box. */
      await page.goto(`${BASE}/${manifest.modules[0].id}/index.html`, { waitUntil: 'networkidle' });
      await page.keyboard.press('/');
      const focused = await page.evaluate(() =>
        document.activeElement && document.activeElement.getAttribute('data-search-jump') !== null);
      assert(focused, 'pressing "/" focuses the search box');
    }

    /* ---------------- responsive ---------------- */
    console.log('\nResponsive layout');
    await page.setViewportSize({ width: 820, height: 1180 });
    for (const m of manifest.modules) {
      for (const file of m.pages) {
        await page.goto(`${BASE}/${m.id}/${file}`, { waitUntil: 'domcontentloaded' });
        const overflow = await page.evaluate(() =>
          document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        assert(overflow <= 2, `${m.code}/${file} has no horizontal overflow at tablet width`,
          `overflow ${overflow}px`);
      }
    }
    await page.goto(`${BASE}/${manifest.modules[0].id}/index.html`, { waitUntil: 'networkidle' });
    const toggleVisible = await page.isVisible('[data-menu-toggle]');
    assert(toggleVisible, 'the menu toggle appears at tablet width');

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}/${manifest.modules[0].id}/index.html`, { waitUntil: 'networkidle' });
    const sidebarVisible = await page.isVisible('.sidebar');
    assert(sidebarVisible, 'the sidebar is visible on desktop');

    /* ---------------- no script errors ---------------- */
    console.log('\nRuntime health');
    const realErrors = consoleErrors.filter((e) =>
      !/favicon|net::ERR_FILE_NOT_FOUND|404/.test(e)
    );
    assert(realErrors.length === 0, 'no uncaught JavaScript errors',
      realErrors.slice(0, 3).join(' | '));
  } finally {
    await browser.close();
    server.close();
  }

  console.log(`\n${passed} passed, ${failed} failed`);
  if (failed) {
    console.log('\nFailures:');
    failures.forEach((f) => console.log('  - ' + f));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
