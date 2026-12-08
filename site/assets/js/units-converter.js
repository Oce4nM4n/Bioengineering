/* units-converter.js — interactive unit converter for the 27020 units page.
 *
 * Builds on the shared BIO.Units system (units.js).  Lets a reader pick an
 * input unit and an output unit — each carrying its own SI scale modifier
 * (kilo, milli, micro, nano, …) — and converts live as they type.  Works for
 * every dimension in the unit registry: length, mass, time, energy, pressure,
 * molarity, temperature, and more.
 *
 * Assumes a global `BIO.Units` (set up by units.js). */

(function (root) {
  'use strict';

  var U = root.BIO && root.BIO.Units;
  if (!U) return; // units.js didn't load — nothing to do.

  /* ------------------------------------------------------------------ *
   * Build dimension → units map from the registry.
   * ------------------------------------------------------------------ */

  var allUnits = U.UNITS;
  var dims = {};
  Object.keys(allUnits).forEach(function (key) {
    var info = allUnits[key];
    var dim = info.dim;
    if (!dims[dim]) dims[dim] = [];
    dims[dim].push({ key: key, factor: info.factor, offset: info.offset || 0 });
  });

  var dimList = Object.keys(dims).sort();

  /* Human-readable dimension labels. */
  var DIM_LABELS = {
    length: 'Length',
    area: 'Area',
    volume: 'Volume',
    mass: 'Mass',
    time: 'Time',
    energy: 'Energy',
    molar_energy: 'Molar energy',
    velocity: 'Velocity',
    density: 'Density',
    pressure: 'Pressure',
    amount: 'Amount of substance',
    molarity: 'Molarity',
    diffusivity: 'Diffusion coefficient',
    viscosity: 'Viscosity',
    gas_constant: 'Gas constant',
    charge: 'Electric charge',
    voltage: 'Voltage',
    capacitance: 'Capacitance',
    force: 'Force',
    power: 'Power',
    conductance: 'Conductance',
    molar_mass: 'Molar mass',
    surface_tension: 'Surface tension',
    number_density: 'Number density',
    flow_rate: 'Flow rate',
    frequency: 'Frequency',
    data: 'Data',
    count: 'Count',
    temperature: 'Temperature',
    dimensionless: 'Dimensionless / ratio'
  };

  /* Prefix name for common scale factors. */
  function prefixName(factor) {
    var prefixes = {
      1e24: 'yotta', 1e21: 'zetta', 1e18: 'exa', 1e15: 'peta',
      1e12: 'tera', 1e9: 'giga', 1e6: 'mega', 1e3: 'kilo',
      1e2: 'hecto', 1e1: 'deca', 1: 'base',
      1e-1: 'deci', 1e-2: 'centi', 1e-3: 'milli', 1e-6: 'micro',
      1e-9: 'nano', 1e-12: 'pico', 1e-15: 'femto', 1e-18: 'atto'
    };
    return prefixes[factor] || '';
  }

  /* ------------------------------------------------------------------ *
   * UI
   * ------------------------------------------------------------------ */

  var inputEl = document.getElementById('conv-input');
  var fromSel = document.getElementById('conv-from-unit');
  var toSel = document.getElementById('conv-to-unit');
  var dimSel = document.getElementById('conv-dimension');
  var resultEl = document.getElementById('conv-result');
  var swapBtn = document.getElementById('conv-swap');

  if (!inputEl || !fromSel || !toSel || !dimSel) return; // not on this page

  var currentDim = dimList[0];

  function fillSelect(sel, units) {
    sel.innerHTML = '';
    units.forEach(function (u) {
      var label = u.key + ' — ' + u.key.toUpperCase();
      var prefix = prefixName(u.factor);
      var baseNote = '';
      if (u.factor !== 1) {
        baseNote = ' = ' + u.factor.toExponential(1) + ' × base';
        if (prefix) baseNote = ' (' + prefix + ')' + baseNote;
      }
      var opt = document.createElement('option');
      opt.value = u.key;
      opt.textContent = u.key + (prefix ? ' — ' + prefix : '') + baseNote;
      sel.appendChild(opt);
    });
  }

  function setDimension(dim) {
    currentDim = dim;
    var units = dims[dim] || [];
    // sort: base unit first, then by factor
    units = units.slice().sort(function (a, b) {
      return a.factor - b.factor;
    });
    fillSelect(fromSel, units);
    fillSelect(toSel, units);
    // default: first unit (usually base) for input, last (smallest) for output
    if (units.length) {
      fromSel.value = units[0].key;
      toSel.value = units[units.length - 1].key;
    }
    convert();
  }

  function convert() {
    var raw = inputEl.value.trim();
    if (raw === '') {
      resultEl.value = '';
      resultEl.title = '';
      return;
    }
    var num = parseFloat(raw);
    if (!isFinite(num)) {
      resultEl.value = 'Invalid number';
      resultEl.title = '';
      return;
    }
    var from = fromSel.value;
    var to = toSel.value;
    try {
      var res = U.convert(num, from, to);
      resultEl.value = formatNumber(res);
      resultEl.title = num + ' ' + from + ' = ' + res + ' ' + to;
    } catch (e) {
      resultEl.value = 'Cannot convert';
      resultEl.title = e.message;
    }
  }

  var FMT_CACHE = {};
  function formatNumber(v) {
    if (v === 0) return '0';
    var a = Math.abs(v);
    var text;
    if (a >= 1e6 || (a > 0 && a < 1e-6)) {
      var exp = Math.floor(Math.log10(a));
      var mant = v / Math.pow(10, exp);
      text = mant.toPrecision(4) + '×10' + superscript(exp);
    } else if (a >= 100) {
      text = v.toFixed(1);
    } else if (a >= 1) {
      text = v.toFixed(3).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
    } else {
      text = v.toPrecision(4).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
    }
    return text;
  }

  var SUPERSCRIPT_MAP = {
    '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴',
    5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹'
  };
  function superscript(n) {
    return String(n).split('').map(function (c) {
      return SUPERSCRIPT_MAP[c] != null ? SUPERSCRIPT_MAP[c] : c;
    }).join('');
  }

  /* ------------------------------------------------------------------ *
   * Event wiring
   * ------------------------------------------------------------------ */

  dimSel.addEventListener('change', function () { setDimension(this.value); });
  fromSel.addEventListener('change', convert);
  toSel.addEventListener('change', convert);
  inputEl.addEventListener('input', convert);
  if (swapBtn) {
    swapBtn.addEventListener('click', function () {
      var tmp = fromSel.value;
      fromSel.value = toSel.value;
      toSel.value = tmp;
      convert();
    });
  }

  /* Initialise dimension selector and populate. */
  dimSel.innerHTML = '';
  dimList.forEach(function (d) {
    var opt = document.createElement('option');
    opt.value = d;
    opt.textContent = DIM_LABELS[d] || d;
    dimSel.appendChild(opt);
  });
  setDimension(dimList[0]);

  root.BIO = root.BIO || {};
  root.BIO.UnitsConverter = {
    setDimension: setDimension,
    convert: convert,
    dimensions: dimList
  };
})(typeof self !== 'undefined' ? self : this);
