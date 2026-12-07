/* sim.js — the shared runtime for every interactive simulation.
 *
 * A simulation is described declaratively:
 *
 *   {
 *     id, name, topic, description, model,
 *     params: [{id, label, symbol, min, max, step, value, unit, description}],
 *     compute: (params) => ({
 *       scalars:  [{label, value, unit, formula, note}],
 *       series:   [{label, points:[[x,y]], color, type:'line'|'scatter'}],
 *       markers, refLines, bands, xLabel, yLabel, xLog, yLog
 *     }),
 *     observations: [...], conclusions: [...],
 *     custom: (container, params, result) => {}   // optional bespoke visual
 *   }
 *
 * The runtime builds sliders, recomputes on every change, and repaints the
 * plots and readouts.  Nothing here is decorative: every control changes a
 * quantity that appears in the underlying model.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BIO = root.BIO || {};
    root.BIO.sims = factory(root.BIO.Plot);
  }
})(typeof self !== 'undefined' ? self : this, function (Plot) {
  'use strict';

  var registry = [];

  function register(spec) {
    if (!spec || !spec.id) throw new Error('A simulation needs an id.');
    if (typeof spec.compute !== 'function') {
      throw new Error('Simulation "' + spec.id + '" has no compute() function.');
    }
    var existing = registry.filter(function (s) { return s.id === spec.id; })[0];
    if (existing) throw new Error('Duplicate simulation id "' + spec.id + '".');
    spec.params = spec.params || [];
    registry.push(spec);
    return spec;
  }

  function all() { return registry; }
  function byId(id) { return registry.filter(function (s) { return s.id === id; })[0] || null; }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function formatValue(v, unit) {
    if (v == null) return '—';
    if (typeof v !== 'number') return String(v);
    var a = Math.abs(v);
    var text;
    if (v === 0) text = '0';
    else if (a >= 1e5 || a < 1e-3) {
      var exp = Math.floor(Math.log10(a));
      var mant = v / Math.pow(10, exp);
      text = (Math.abs(mant - 1) < 1e-9 ? '1' : mant.toFixed(2)) + '×10' + sup(exp);
    } else if (a >= 100) text = String(Math.round(v));
    else if (a >= 1) text = String(Math.round(v * 1000) / 1000);
    else text = String(Math.round(v * 10000) / 10000);
    return unit ? text + ' ' + unit : text;
  }

  function sup(n) {
    var map = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    return String(n).split('').map(function (c) { return map[c] || c; }).join('');
  }

  function render(container, spec) {
    container.innerHTML = '';
    container.classList.add('sim');

    var head = el('div', 'sim-head');
    var h = el('h3', 'sim-title');
    h.appendChild(el('span', 'sim-icon', '⚗'));
    h.appendChild(document.createTextNode(spec.name));
    head.appendChild(h);
    if (spec.topic) head.appendChild(el('span', 'sim-topic', spec.topic));
    container.appendChild(head);

    if (spec.description) container.appendChild(el('p', 'sim-desc', spec.description));

    var layout = el('div', 'sim-layout');

    /* ---------------- controls ---------------- */
    var controls = el('div', 'sim-controls');
    if (spec.params.length) {
      controls.appendChild(el('h4', 'sim-subhead', 'Adjustable parameters'));
      var state = {};
      spec.params.forEach(function (p) {
        state[p.id] = p.value;
        var wrap = el('div', 'sim-param');
        var lab = el('div', 'sim-param-label');
        var left = el('span', 'sim-param-name');
        if (p.symbol) left.appendChild(el('span', 'sim-sym', p.symbol));
        left.appendChild(document.createTextNode(' ' + p.label));
        lab.appendChild(left);
        var val = el('span', 'sim-param-value');
        lab.appendChild(val);
        wrap.appendChild(lab);

        var row = el('div', 'sim-param-row');
        var slider = el('input', 'sim-slider');
        slider.type = 'range';
        slider.min = p.min;
        slider.max = p.max;
        slider.step = p.step || (p.max - p.min) / 200;
        slider.value = p.value;
        slider.setAttribute('aria-label', p.label);
        var num = el('input', 'sim-number');
        num.type = 'text';
        num.inputMode = 'decimal';
        num.value = String(p.value);
        num.setAttribute('aria-label', p.label + ' (typed value)');
        row.appendChild(slider);
        row.appendChild(num);
        wrap.appendChild(row);

        if (p.description) wrap.appendChild(el('p', 'sim-param-desc', p.description));
        controls.appendChild(wrap);

        function refresh() {
          val.textContent = formatValue(state[p.id], p.unit);
        }
        slider.addEventListener('input', function () {
          state[p.id] = parseFloat(slider.value);
          num.value = slider.value;
          refresh();
          repaint();
        });
        num.addEventListener('input', function () {
          var v = parseFloat(num.value);
          if (!isFinite(v)) return;
          state[p.id] = Math.min(p.max, Math.max(p.min, v));
          slider.value = String(state[p.id]);
          refresh();
          repaint();
        });
        refresh();
      });

      var reset = el('button', 'btn btn-small', 'Reset parameters');
      reset.type = 'button';
      reset.addEventListener('click', function () {
        spec.params.forEach(function (p) { state[p.id] = p.value; });
        Array.prototype.forEach.call(controls.querySelectorAll('.sim-slider'), function (s, i) {
          s.value = String(spec.params[i].value);
        });
        Array.prototype.forEach.call(controls.querySelectorAll('.sim-number'), function (n, i) {
          n.value = String(spec.params[i].value);
        });
        spec.params.forEach(function (p) { state[p.id] = p.value; });
        controls.querySelectorAll('.sim-param').forEach(function (w, i) {
          var v = w.querySelector('.sim-param-value');
          if (v) v.textContent = formatValue(state[spec.params[i].id], spec.params[i].unit);
        });
        repaint();
      });
      controls.appendChild(reset);
    }
    layout.appendChild(controls);

    /* ---------------- output ---------------- */
    var output = el('div', 'sim-output');
    layout.appendChild(output);
    container.appendChild(layout);

    if (spec.model) {
      var modelBox = el('div', 'sim-model');
      modelBox.appendChild(el('h4', 'sim-subhead', 'The model behind the picture'));
      var md = el('div', 'sim-model-body');
      md.innerHTML = spec.model;
      modelBox.appendChild(md);
      container.appendChild(modelBox);
    }

    if (spec.observations && spec.observations.length) {
      var obs = el('div', 'sim-notes');
      obs.appendChild(el('h4', 'sim-subhead', 'What to look for'));
      var ul = el('ul');
      spec.observations.forEach(function (o) { ul.appendChild(el('li', null, o)); });
      obs.appendChild(ul);
      container.appendChild(obs);
    }

    if (spec.conclusions && spec.conclusions.length) {
      var con = el('div', 'sim-notes sim-conclusions');
      con.appendChild(el('h4', 'sim-subhead', 'Conclusions'));
      var ul2 = el('ul');
      spec.conclusions.forEach(function (o) { ul2.appendChild(el('li', null, o)); });
      con.appendChild(ul2);
      container.appendChild(con);
    }

    var plotHost = el('div', 'sim-plot');
    var readout = el('div', 'sim-readout');
    var customHost = el('div', 'sim-custom');

    function repaint() {
      var params = {};
      spec.params.forEach(function (p) { params[p.id] = state[p.id]; });

      var result;
      try {
        result = spec.compute(params) || {};
      } catch (err) {
        readout.innerHTML = '';
        var errBox = el('p', 'sim-error', 'The model could not be evaluated: ' + err.message);
        readout.appendChild(errBox);
        return;
      }

      /* plots */
      plotHost.innerHTML = '';
      var plots = result.plots || (result.series ? [result] : []);
      if (plots.length) {
        plots.forEach(function (p) {
          var box = el('div', 'sim-plot-box');
          if (p.title) box.appendChild(el('h5', 'sim-plot-title', p.title));
          var holder = el('div', 'sim-plot-holder');
          box.appendChild(holder);
          plotHost.appendChild(box);
          Plot.render(holder, {
            width: 620,
            height: p.height || 360,
            series: p.series || [],
            xLabel: p.xLabel, yLabel: p.yLabel,
            xLog: p.xLog, yLog: p.yLog,
            xMin: p.xMin, xMax: p.xMax, yMin: p.yMin, yMax: p.yMax,
            refLines: p.refLines || [],
            bands: p.bands || [],
            markers: p.markers || [],
            ariaLabel: p.title || 'Simulation plot'
          });
        });
      }

      /* scalar readouts */
      readout.innerHTML = '';
      if (result.scalars && result.scalars.length) {
        var grid = el('div', 'sim-readout-grid');
        result.scalars.forEach(function (s) {
          var cell = el('div', 'sim-readout-cell');
          cell.appendChild(el('span', 'sim-readout-label', s.label));
          var v = el('span', 'sim-readout-value', formatValue(s.value, s.unit));
          cell.appendChild(v);
          if (s.formula) cell.appendChild(el('code', 'sim-readout-formula', s.formula));
          if (s.note) cell.appendChild(el('span', 'sim-readout-note', s.note));
          grid.appendChild(cell);
        });
        readout.appendChild(grid);
      }

      /* bespoke visual */
      customHost.innerHTML = '';
      if (typeof spec.custom === 'function') {
        try {
          spec.custom(customHost, params, result);
        } catch (err) {
          customHost.appendChild(el('p', 'sim-error', 'Custom rendering failed: ' + err.message));
        }
      }
    }

    output.appendChild(plotHost);
    output.appendChild(readout);
    output.appendChild(customHost);

    repaint();
    return container;
  }

  return {
    register: register,
    all: all,
    byId: byId,
    render: render,
    formatValue: formatValue
  };
});
