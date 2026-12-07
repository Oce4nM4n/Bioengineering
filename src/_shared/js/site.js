/* site.js — page bootstrap: mounts every calculator and simulation that the
 * page asks for, renders maths that was produced after load, and keeps the
 * sticky table of contents in step with the page.
 */
(function (root) {
  'use strict';
  root.BIO = root.BIO || {};

  function mountCalculators() {
    document.querySelectorAll('[data-calc]').forEach(function (host) {
      var id = host.getAttribute('data-calc');
      var spec = root.BIO.calculators ? root.BIO.calculators.byId(id) : null;
      if (!spec) {
        host.innerHTML = '<p class="sim-error">Calculator "' + id + '" is not registered.</p>';
        return;
      }
      try {
        root.BIO.calculators.render(host, spec);
      } catch (err) {
        host.innerHTML = '<p class="sim-error">Could not start calculator "' + id + '": ' + err.message + '</p>';
      }
    });
  }

  function mountSimulations() {
    document.querySelectorAll('[data-sim]').forEach(function (host) {
      var id = host.getAttribute('data-sim');
      var spec = root.BIO.sims ? root.BIO.sims.byId(id) : null;
      if (!spec) {
        host.innerHTML = '<p class="sim-error">Simulation "' + id + '" is not registered.</p>';
        return;
      }
      try {
        root.BIO.sims.render(host, spec);
      } catch (err) {
        host.innerHTML = '<p class="sim-error">Could not start simulation "' + id + '": ' + err.message + '</p>';
      }
    });
  }

  function init() {
    mountCalculators();
    mountSimulations();
    if (root.BIO.katex) root.BIO.katex.renderAll(document.body);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  BIO.site = { init: init };
})(typeof self !== 'undefined' ? self : this);
