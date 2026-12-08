/* search.js — site-wide search over every module of the platform.
 *
 * The index is built at build time (build.js → buildSearchIndex) and shipped
 * as a plain script rather than as JSON, because a <script> tag is not
 * subject to the same-origin rules that stop fetch() on a file:// URL: the
 * search works whether the site is served over HTTP or opened straight from
 * the disk.
 *
 * Two forms use it:
 *   - the small box in the top bar of every page, which submits to
 *     search.html?q=… and therefore works with JavaScript switched off;
 *   - the search page itself, which searches as you type.
 */
(function (root) {
  'use strict';
  root.BIO = root.BIO || {};

  var KIND_LABEL = {
    module: 'Module overview',
    topic: 'Topic',
    theory: 'Theory',
    formula: 'Formula card',
    example: 'Worked example',
    practice: 'Practice question',
    focus: 'Exam focus',
    qtype: 'Question pattern',
    trap: 'Exam trap',
    examitem: 'Published exam question',
    exercise: 'Published exercise',
    calc: 'Calculator',
    sim: 'Simulation',
    glossary: 'Glossary term',
    table: 'Reference table',
    unit: 'Units',
    examnotes: 'Exam notes',
    exampaper: 'Past exam paper'
  };

  /* The HTML entities are assembled from character codes so that no
   * entity-looking text appears in this file: some tooling decodes
   * "&" into "&" on the way through, which would silently turn the
   * escaping into a no-op. */
  var AMP = String.fromCharCode(38);
  var esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, AMP + 'amp;')
      .replace(/</g, AMP + 'lt;')
      .replace(/>/g, AMP + 'gt;')
      .replace(/"/g, AMP + 'quot;')
      .replace(/'/g, AMP + '#39;');
  };

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /* The query is split into terms; a phrase in quotes is one term. */
  function tokenize(query) {
    var terms = [], re = /"([^"]+)"|'([^']+)'|(\S+)/g, m;
    while ((m = re.exec(query)) !== null) {
      var t = (m[1] || m[2] || m[3] || '').trim().toLowerCase();
      if (t) terms.push(t);
    }
    return terms;
  }

  function countOccurrences(haystack, needle) {
    if (!needle) return 0;
    var n = 0, i = 0;
    while ((i = haystack.indexOf(needle, i)) !== -1) { n++; i += needle.length; }
    return n;
  }

  /* The content is full of hyphenated names — "Hardy–Weinberg",
   * "cis–trans", "first-order" — so a space in the query has to be allowed
   * to match a dash (and the other way round) in the text.  Otherwise the
   * obvious query finds nothing. */
  function termPattern(term) {
    var parts = String(term).split(/\s+/).filter(Boolean).map(escapeRegExp);
    if (!parts.length) return '';
    return parts.join('[\\s\\-‐-―\\u2212]+');
  }

  /* The lower-cased text is cached on the record: the search scans the same
   * texts over and over as the reader types, and lower-casing them once is
   * much cheaper than doing it on every keystroke. */
  function lowerText(rec) {
    if (rec._l === undefined) rec._l = String(rec.x || '').toLowerCase();
    return rec._l;
  }

  /* Where the term occurs in the original text, -1 when it does not. */
  function findIndex(rec, term) {
    var i = lowerText(rec).indexOf(term);
    if (i !== -1) return i;
    var pattern = termPattern(term);
    if (!pattern) return -1;
    var m = new RegExp(pattern, 'i').exec(String(rec.x || ''));
    return m ? m.index : -1;
  }

  function matches(rec, term) {
    return findIndex(rec, term) !== -1;
  }

  /* ------------------------------------------------------------------ *
   * Scoring
   *
   * A record scores on where the term appears: a title match is worth
   * more than a match buried in the body, and a phrase match is worth
   * more than the same words scattered.  Every term has to appear
   * somewhere for the record to count as a full match; when nothing
   * matches every term, the search falls back on the records that match
   * at least one, and says so.
   * ------------------------------------------------------------------ */

  function scoreRecord(rec, terms) {
    var title = String(rec.t || '').toLowerCase();
    var score = 0, matched = 0, all = true;

    for (var i = 0; i < terms.length; i++) {
      var term = terms[i];
      var inTitle = title.indexOf(term) !== -1 ||
        (termPattern(term) !== '' && new RegExp(termPattern(term), 'i').test(title));
      var inText = matches(rec, term);
      if (!inTitle && !inText) { all = false; continue; }
      matched++;
      if (inTitle) score += 30;
      if (inText) score += Math.min(20, 5 + countOccurrences(lowerText(rec), term) * 2);
    }

    if (terms.length > 1) {
      var phrase = terms.join(' ');
      var phrasePattern = termPattern(phrase);
      if (phrasePattern && new RegExp(phrasePattern, 'i').test(title)) score += 120;
      else if (phrasePattern && new RegExp(phrasePattern, 'i').test(String(rec.x || ''))) score += 40;
    }

    /* A shorter record with the same match is the better answer. */
    score += Math.max(0, 12 - Math.round(String(rec.x || '').length / 4000));

    return { score: score, all: all, matched: matched };
  }

  function search(records, terms, filter) {
    var full = [], partial = [];
    for (var i = 0; i < records.length; i++) {
      var rec = records[i];
      if (filter && !filter(rec)) continue;
      if (!terms.length) continue;
      var s = scoreRecord(rec, terms);
      if (!s.matched) continue;
      if (s.all) full.push({ rec: rec, score: s.score });
      else partial.push({ rec: rec, score: s.score });
    }
    full.sort(function (a, b) { return b.score - a.score; });
    partial.sort(function (a, b) { return b.score - a.score; });
    return { full: full, partial: partial };
  }

  /* ------------------------------------------------------------------ *
   * Snippets
   * ------------------------------------------------------------------ */

  function highlight(text, terms) {
    var out = esc(text);
    for (var i = 0; i < terms.length; i++) {
      if (!terms[i]) continue;
      var pattern = termPattern(terms[i]);
      if (!pattern) continue;
      var re = new RegExp('(' + pattern + ')', 'gi');
      out = out.replace(re, '<mark>$1</mark>');
    }
    return out;
  }

  function snippet(rec, terms) {
    var text = String(rec.x || '');
    if (!text) return '';
    var at = -1;
    for (var i = 0; i < terms.length; i++) {
      var p = findIndex(rec, terms[i]);
      if (p !== -1 && (at === -1 || p < at)) at = p;
    }
    if (at === -1) at = 0;
    var start = Math.max(0, at - 70);
    var end = Math.min(text.length, at + 190);
    var slice = text.slice(start, end);
    if (start > 0) slice = '… ' + slice;
    if (end < text.length) slice = slice + ' …';
    return highlight(slice, terms);
  }

  /* ------------------------------------------------------------------ *
   * Rendering
   * ------------------------------------------------------------------ */

  function resultHtml(item, terms) {
    var rec = item.rec;
    var href = esc(rec.u);
    /* A unit result opens the converter pre-set to convert from that unit
       (units/units.html?from=kDa). rec.u stays clean so the index URL test
       still passes; the ?from= is added here, at render time. */
    if (rec.k === 'unit' && rec.t) {
      href += '?from=' + esc(encodeURIComponent(String(rec.t)));
    }
    return '<a class="search-result" href="' + href + '">' +
      '<span class="search-result-head">' +
        '<span class="search-kind">' + esc(KIND_LABEL[rec.k] || rec.k) + '</span>' +
        (rec.p ? '<span class="pill pill-' + esc(rec.p) + '">' + esc(rec.p) + '</span>' : '') +
      '</span>' +
      '<span class="search-result-title">' + highlight(rec.t || '', terms) + '</span>' +
      '<span class="search-result-text">' + snippet(rec, terms) + '</span>' +
      '<span class="search-result-url">' + esc(rec.u) + '</span>' +
      '</a>';
  }

  function renderResults(host, found, terms, moduleList) {
    var list = found.full.length ? found.full : found.partial;
    var partial = !found.full.length && found.partial.length > 0;

    if (!terms.length) {
      host.innerHTML = '<p class="search-empty">Type a word, a formula or a phrase — the search covers the theory, the formula cards, the worked examples, the practice questions, the exam notes, the course\'s own published exam questions and exercise sheets, and every calculator and simulation of all six modules.</p>';
      return;
    }

    if (!list.length) {
      host.innerHTML = '<p class="search-empty">Nothing matches <b>' + esc(terms.join(' ')) + '</b>.' +
        ' Try a shorter word, or check the spelling — the search looks for whole words and phrases.</p>';
      return;
    }

    /* Group by module.  Course-wide sections (Units & conversions, Past exams)
       are rendered too, even though they are not one of the six course modules. */
    var groups = {};
    var groupNames = {};
    var groupHome = {}; // home page per module id, from each section's own module record
    list.forEach(function (item) {
      var mid = item.rec.m;
      if (!groups[mid]) { groups[mid] = []; groupNames[mid] = item.rec.c || mid; }
      groups[mid].push(item);
      if (item.rec.k === 'module' && !groupHome[mid]) groupHome[mid] = item.rec.u;
    });

    function groupTitleLink(mid) {
      var home = groupHome[mid];
      if (!home) home = mid + '/index.html';
      return '<a href="' + esc(home) + '">' + esc(groupNames[mid]) + '</a>';
    }

    var html = '';
    moduleList.forEach(function (m) {
      var mid = m.id;
      if (!groups[mid]) return;
      html += '<section class="search-group">' +
        '<h3 class="search-group-title">' +
          groupTitleLink(mid) +
          '<span class="search-group-count">' + groups[mid].length + '</span>' +
        '</h3>' +
        groups[mid].map(function (item) { return resultHtml(item, terms); }).join('') +
        '</section>';
    });

    /* Course-wide groups that aren't course modules (e.g. Units & conversions). */
    Object.keys(groups).forEach(function (mid) {
      if (moduleList.some(function (m) { return m.id === mid; })) return;
      html += '<section class="search-group">' +
        '<h3 class="search-group-title">' +
          groupTitleLink(mid) +
          '<span class="search-group-count">' + groups[mid].length + '</span>' +
        '</h3>' +
        groups[mid].map(function (item) { return resultHtml(item, terms); }).join('') +
        '</section>';
    });

    if (partial) {
      html = '<p class="search-note">No page contains every word of that query, so these are the pages that contain <em>some</em> of them.</p>' + html;
    }

    host.innerHTML = html;
  }

  /* ------------------------------------------------------------------ *
   * The search page
   * ------------------------------------------------------------------ */

  function initSearchPage() {
    var input = document.querySelector('[data-search-live]');
    var host = document.querySelector('[data-search-results]');
    var summary = document.querySelector('[data-search-summary]');
    var index = root.BIO_SEARCH_INDEX;
    if (!input || !host) return;
    if (!index || !index.records) {
      host.innerHTML = '<p class="search-empty">The search index did not load. Rebuild the site and reload this page.</p>';
      return;
    }

    var records = index.records;
    var moduleList = index.modules || [];

    var moduleSelect = document.querySelector('[data-search-module]');
    var kindBoxes = Array.prototype.slice.call(document.querySelectorAll('[data-search-kind]'));
    var timer = null;

    function activeFilter() {
      var mod = moduleSelect ? moduleSelect.value : '';
      var kinds = {};
      kindBoxes.forEach(function (b) {
        if (!b.checked) return;
        var kind = b.getAttribute('data-search-kind') || b.value;
        if (kind) kinds[kind] = true;
      });
      var anyChecked = Object.keys(kinds).length > 0;
      return function (rec) {
        if (mod && rec.m !== mod) return false;
        /* A kind that is switched off is excluded; if every kind is
         * switched off nothing is excluded, so the search never dead-ends. */
        if (anyChecked && !kinds[rec.k]) return false;
        return true;
      };
    }

    function run() {
      var query = input.value.trim();
      var terms = tokenize(query);
      var t0 = (root.performance && root.performance.now) ? root.performance.now() : 0;
      var found = search(records, terms, activeFilter());
      var list = found.full.length ? found.full : found.partial;
      var t1 = (root.performance && root.performance.now) ? root.performance.now() : 0;
      renderResults(host, found, terms, moduleList);
      if (summary) {
        if (!terms.length) {
          summary.textContent = '';
        } else {
          summary.innerHTML = '<b>' + list.length + '</b> result' + (list.length === 1 ? '' : 's') +
            ' for “' + esc(query) + '” · ' + Math.max(1, Math.round(t1 - t0)) + ' ms';
        }
      }
      /* Keep the address bar in step so a search can be linked to. */
      try {
        var url = root.location.pathname + (query ? '?q=' + encodeURIComponent(query) : '');
        root.history.replaceState(null, '', url);
      } catch (e) { /* file:// — the address bar cannot be rewritten */ }
    }

    function schedule() {
      if (timer) clearTimeout(timer);
      timer = setTimeout(run, 90);
    }

    input.addEventListener('input', schedule);
    if (moduleSelect) moduleSelect.addEventListener('change', run);
    kindBoxes.forEach(function (b) { b.addEventListener('change', run); });

    /* Double-click a kind button to switch off every other kind and keep
     * only this one on — a quick way to search within a single kind. */
    kindBoxes.forEach(function (b) {
      b.addEventListener('dblclick', function () {
        var thisKind = b.getAttribute('data-search-kind') || b.value;
        kindBoxes.forEach(function (other) {
          var otherKind = other.getAttribute('data-search-kind') || other.value;
          other.checked = (otherKind === thisKind);
        });
        run();
      });
    });

    /* "Reset filters" puts every kind back and clears the module. */
    var reset = document.querySelector('[data-search-reset]');
    if (reset) {
      reset.addEventListener('click', function () {
        kindBoxes.forEach(function (b) { b.checked = true; });
        if (moduleSelect) moduleSelect.value = '';
        run();
      });
    }

    /* "Deselect all" clears every kind box so the reader can then check
     * only the ones that matter — a quick way to unselect the irrelevant
     * boxes while searching. The module filter is left alone. */
    var deselect = document.querySelector('[data-search-deselect]');
    if (deselect) {
      deselect.addEventListener('click', function () {
        kindBoxes.forEach(function (b) { b.checked = false; });
        run();
      });
    }

    /* Escape clears the box and the results. */
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        input.value = '';
        run();
      }
    });

    /* The query may arrive in the address bar. */
    var params = new URLSearchParams(root.location.search || '');
    var q = params.get('q');
    if (q) input.value = q;

    /* Enter opens the first result. */
    input.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var first = host.querySelector('.search-result');
      if (first) { e.preventDefault(); root.location.href = first.getAttribute('href'); }
    });

    run();
  }

  /* ------------------------------------------------------------------ *
   * The box in the top bar of every page
   * ------------------------------------------------------------------ */

  function initTopbarSearch() {
    var inputs = Array.prototype.slice.call(document.querySelectorAll('[data-search-jump]'));
    var target = document.body ? document.body.getAttribute('data-search-page') : null;

    /* "/" or Ctrl-K puts the cursor in the search box, or opens the search
     * page when the current page has no box of its own. */
    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) || '';
      var typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable);
      if (typing) return;
      if (e.key === '/' || ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K'))) {
        e.preventDefault();
        if (inputs.length) { inputs[0].focus(); inputs[0].select(); }
        else if (target) root.location.href = target;
      }
    });

    /* The form submits normally, so the box works without JavaScript. */
    inputs.forEach(function (input) {
      var form = input.closest ? input.closest('form') : null;
      if (!form) return;
      form.addEventListener('submit', function (e) {
        if (!input.value.trim()) {
          e.preventDefault();
          input.focus();
        }
      });
    });
  }

  function init() {
    initTopbarSearch();
    initSearchPage();
  }

  /* The file also loads under Node, where the pure parts (tokenize, search)
   * are exercised by the unit tests and there is no document at all. */
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  root.BIO.search = { init: init, tokenize: tokenize, search: search };
})(typeof self !== 'undefined' ? self : this);
