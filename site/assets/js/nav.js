/* nav.js — sidebar behaviour, mobile drawer, theme switch and scroll spy. */
(function (root) {
  'use strict';
  root.BIO = root.BIO || {};

  var THEME_KEY = 'bio27020-theme';

  function initTheme() {
    var btn = document.querySelector('[data-theme-toggle]');
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* private mode */ }
    if (saved) document.documentElement.setAttribute('data-theme', saved);

    function label() {
      if (!btn) return;
      var dark = document.documentElement.getAttribute('data-theme') === 'dark' ||
        (!document.documentElement.getAttribute('data-theme') &&
          window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
      btn.textContent = dark ? '☀' : '☾';
      btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      btn.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    }
    label();
    if (!btn) return;
    btn.addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark' ||
        (!document.documentElement.getAttribute('data-theme') &&
          window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
      var next = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
      label();
      document.dispatchEvent(new CustomEvent('bio:themechange', { detail: { theme: next } }));
    });
  }

  function initDrawer() {
    var sidebar = document.querySelector('.sidebar');
    var toggle = document.querySelector('[data-menu-toggle]');
    var scrim = document.querySelector('.scrim');
    if (!sidebar || !toggle) return;

    function open() {
      sidebar.classList.add('is-open');
      if (scrim) scrim.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    }
    function close() {
      sidebar.classList.remove('is-open');
      if (scrim) scrim.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
    toggle.addEventListener('click', function () {
      if (sidebar.classList.contains('is-open')) close(); else open();
    });
    if (scrim) scrim.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
    sidebar.addEventListener('click', function (e) {
      if (e.target.closest('a') && window.matchMedia('(max-width: 1024px)').matches) close();
    });
  }

  /** Highlight the section of the current page that is in view. */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.toc-link'));
    if (!links.length) return;
    var targets = links.map(function (a) {
      return document.getElementById(a.getAttribute('href').slice(1));
    }).filter(Boolean);
    if (!targets.length) return;

    function update() {
      var best = null;
      var bestTop = -Infinity;
      var offset = 120;
      targets.forEach(function (t, i) {
        var top = t.getBoundingClientRect().top;
        if (top < offset && top > bestTop) { bestTop = top; best = i; }
      });
      if (best === null) {
        // Nothing above the fold — pick the first section still below it.
        for (var i = 0; i < targets.length; i++) {
          if (targets[i].getBoundingClientRect().top >= 0) { best = i; break; }
        }
      }
      if (best === null) best = 0;
      links.forEach(function (a, i) {
        if (i === best) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { update(); ticking = false; });
    }, { passive: true });
    update();
  }

  /** Expand all <details> before printing so the printed page is complete. */
  function initPrint() {
    window.addEventListener('beforeprint', function () {
      document.querySelectorAll('details').forEach(function (d) {
        if (!d.open) { d.dataset.wasClosed = '1'; d.open = true; }
      });
    });
    window.addEventListener('afterprint', function () {
      document.querySelectorAll('details[data-was-closed]').forEach(function (d) {
        d.open = false;
        delete d.dataset.wasClosed;
      });
    });
  }

  /** Copy-to-clipboard on buttons with data-copy. */
  function initCopy() {
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy');
        if (navigator.clipboard) {
          navigator.clipboard.writeText(text).then(function () {
            var old = btn.textContent;
            btn.textContent = 'Copied';
            setTimeout(function () { btn.textContent = old; }, 1400);
          });
        }
      });
    });
  }

  function init() {
    initTheme();
    initDrawer();
    initScrollSpy();
    initPrint();
    initCopy();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  BIO.nav = { init: init };
})(typeof self !== 'undefined' ? self : this);
