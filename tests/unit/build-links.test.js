/* build-links.test.js — the build-time internal link check.
 *
 * The bug this guards against: a cross-module link written as
 * `href="bio2/index.html"` inside `site/bio1/index.html` resolves to
 * `site/bio1/bio2/index.html`, which is a 404.  It looks correct in the
 * source and in the HTML, so nothing catches it until somebody clicks it.
 * The build now checks every internal href and src; this tests that check.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const { checkInternalLinks } = require(path.join(__dirname, '..', '..', 'build.js'));

/** Build a throwaway site tree. */
function makeSite(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'bio-links-'));
  for (const [rel, content] of Object.entries(files)) {
    const file = path.join(root, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }
  return root;
}

test('a link to a file that exists is not broken', () => {
  const root = makeSite({
    'index.html': '<a href="bio1/index.html">BIO1</a>',
    'bio1/index.html': '<a href="theory.html">Theory</a>',
    'bio1/theory.html': '<p>text</p>',
  });

  const out = checkInternalLinks(root);
  assert.equal(out.broken.length, 0);
  assert.ok(out.checked >= 2, 'both links are checked');
});

test('a link to a file that does not exist is broken and is reported with its page', () => {
  const root = makeSite({
    'bio1/index.html': '<a href="../bio2/index.html">BIO2</a>',
  });

  const out = checkInternalLinks(root);
  assert.equal(out.broken.length, 1);
  assert.equal(out.broken[0].page, path.join('bio1', 'index.html'));
  assert.equal(out.broken[0].href, '../bio2/index.html');
});

test('a cross-module link that forgets its ../ is caught', () => {
  /* This is the exact shape of the defect: from site/bio1/index.html the
   * link "bio2/index.html" points at site/bio1/bio2/index.html. */
  const root = makeSite({
    'bio1/index.html': '<a href="bio2/index.html">BIO2</a>',
    'bio2/index.html': '<p>BIO2</p>',
  });

  const out = checkInternalLinks(root);
  assert.equal(out.broken.length, 1, 'the mis-rooted link must be reported');
  assert.equal(out.broken[0].href, 'bio2/index.html');
});

test('external, anchor and data links are ignored', () => {
  const root = makeSite({
    'index.html': [
      '<a href="https://example.org">external</a>',
      '<a href="mailto:someone@example.org">mail</a>',
      '<a href="#top">anchor</a>',
      '<a href="javascript:void(0)">script</a>',
      '<img src="data:image/svg+xml;base64,AAA">',
      '<a href="//cdn.example.org/x">protocol relative</a>',
    ].join('\n'),
  });

  const out = checkInternalLinks(root);
  assert.equal(out.checked, 0, 'nothing local was checked');
  assert.equal(out.broken.length, 0);
});

test('a fragment is dropped before the file is looked up', () => {
  const root = makeSite({
    'bio1/index.html': '<a href="theory.html#topic-water">Water</a>',
    'bio1/theory.html': '<section id="topic-water"></section>',
  });

  const out = checkInternalLinks(root);
  assert.equal(out.broken.length, 0);
});

test('a link to a directory resolves through its index.html', () => {
  const root = makeSite({
    'index.html': '<a href="bio1/">BIO1</a>',
    'bio1/index.html': '<p>BIO1</p>',
  });

  const out = checkInternalLinks(root);
  assert.equal(out.broken.length, 0);
});

test('a link with no extension resolves to the matching .html file', () => {
  const root = makeSite({
    'index.html': '<a href="theory">Theory</a>',
    'theory.html': '<p>theory</p>',
  });

  const out = checkInternalLinks(root);
  assert.equal(out.broken.length, 0);
});

test('the same link twice on one page is checked once', () => {
  const root = makeSite({
    'index.html': '<a href="missing.html">a</a><a href="missing.html">b</a>',
  });

  const out = checkInternalLinks(root);
  assert.equal(out.checked, 1);
  assert.equal(out.broken.length, 1);
});

test('single-quoted attributes are checked too', () => {
  const root = makeSite({
    'index.html': "<a href='missing.html'>a</a>",
  });

  const out = checkInternalLinks(root);
  assert.equal(out.broken.length, 1);
});
