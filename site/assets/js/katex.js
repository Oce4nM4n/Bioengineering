/* katex.js — client-side maths rendering and a small inline-math helper.
 *
 * Static content is rendered to HTML at build time, so the page is readable
 * (and printable) with JavaScript disabled.  This module is only needed for
 * maths that is produced *after* the page loads — calculator results, plot
 * annotations and simulation readouts.
 */
(function (root) {
  'use strict';
  root.BIO = root.BIO || {};

  var katex = root.katex;

  function renderInto(el, tex, displayMode) {
    if (!el) return;
    if (!katex) {
      el.textContent = tex;
      return;
    }
    try {
      katex.render(tex, el, {
        displayMode: !!displayMode,
        throwOnError: false,
        strict: false,
        trust: false,
        output: 'html'
      });
    } catch (err) {
      el.textContent = tex;
    }
  }

  /** Replace \( ... \) and \[ ... \] inside an element with rendered maths. */
  function renderIn(el) {
    if (!el || el.dataset.mathDone) return;
    el.dataset.mathDone = '1';
    if (!katex) return;

    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var texts = [];
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue.indexOf('\\(') >= 0 || node.nodeValue.indexOf('\\[') >= 0) texts.push(node);
    }
    texts.forEach(function (textNode) {
      var value = textNode.nodeValue;
      var re = /\\\((.+?)\\\)|\\\[([\s\S]+?)\\\]/g;
      var last = 0;
      var frag = document.createDocumentFragment();
      var match;
      var changed = false;
      while ((match = re.exec(value)) !== null) {
        changed = true;
        if (match.index > last) {
          frag.appendChild(document.createTextNode(value.slice(last, match.index)));
        }
        var span = document.createElement('span');
        var tex = match[1] != null ? match[1] : match[2];
        renderInto(span, tex, match[1] == null);
        frag.appendChild(span);
        last = match.index + match[0].length;
      }
      if (!changed) return;
      if (last < value.length) frag.appendChild(document.createTextNode(value.slice(last)));
      textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  /** Render every maths-bearing element inside a container. */
  function renderAll(container) {
    if (!container) return;
    container.querySelectorAll('[data-tex]').forEach(function (el) {
      renderInto(el, el.getAttribute('data-tex'), el.hasAttribute('data-display'));
      el.removeAttribute('data-tex');
    });
    container.querySelectorAll('.math-display').forEach(function (el) {
      if (el.dataset.rendered) return;
      el.dataset.rendered = '1';
      /* A .math-display that the build already typeset must NOT be
       * rendered again.  Its textContent is the rendered glyphs — "S=18"
       * for a fraction, "t≈2Dx2" for an exponent — not LaTeX source, and
       * feeding that back to KaTeX silently corrupts the equation.  The
       * build marks its own blocks with data-rendered; the check for
       * existing KaTeX output covers a block that was rendered any other
       * way. */
      if (el.querySelector('.katex')) return;
      renderInto(el, el.textContent.trim(), true);
    });
    renderIn(container);
  }

  BIO.katex = {
    renderInto: renderInto,
    renderIn: renderIn,
    renderAll: renderAll,
    available: function () { return !!katex; }
  };
})(typeof self !== 'undefined' ? self : this);
