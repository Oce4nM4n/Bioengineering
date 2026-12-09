/* units.js — a compact, dimension-aware unit system for the BIO calculators.
 *
 * Every variable in a calculator declares a canonical `unit` (the unit the
 * equations are written in) and optionally a `display` unit used for showing
 * results and for interpreting a bare number typed by the user.
 *
 * The user may always type an explicit unit ("5 nm", "1.2 mM") — it is parsed,
 * checked against the expected dimension, and converted.
 *
 * Loads as CommonJS and as a browser global (`BIO.Units`).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BIO = root.BIO || {};
    root.BIO.Units = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* factor converts the unit to the dimension's base unit.
   * offset is added after scaling: base = value * factor + offset. */
  var UNITS = {
    /* length — base m */
    m:    { dim: 'length', factor: 1 },
    km:   { dim: 'length', factor: 1e3 },
    cm:   { dim: 'length', factor: 1e-2 },
    mm:   { dim: 'length', factor: 1e-3 },
    'µm': { dim: 'length', factor: 1e-6 },
    um:   { dim: 'length', factor: 1e-6 },
    nm:   { dim: 'length', factor: 1e-9 },
    pm:   { dim: 'length', factor: 1e-12 },
    'Å':  { dim: 'length', factor: 1e-10 },
    A:    { dim: 'length', factor: 1e-10 },

    /* area — base m^2 */
    'm²': { dim: 'area', factor: 1 },
    'm2': { dim: 'area', factor: 1 },
    'cm²': { dim: 'area', factor: 1e-4 },
    'µm²': { dim: 'area', factor: 1e-12 },
    'nm²': { dim: 'area', factor: 1e-18 },

    /* volume — base m^3 */
    'm³': { dim: 'volume', factor: 1 },
    'm3': { dim: 'volume', factor: 1 },
    L:    { dim: 'volume', factor: 1e-3 },
    mL:   { dim: 'volume', factor: 1e-6 },
    'µL': { dim: 'volume', factor: 1e-9 },
    uL:   { dim: 'volume', factor: 1e-9 },
    nL:   { dim: 'volume', factor: 1e-12 },
    fL:   { dim: 'volume', factor: 1e-18 },
    'µm³': { dim: 'volume', factor: 1e-18 },
    'um3': { dim: 'volume', factor: 1e-18 },

    /* mass — base kg */
    kg:   { dim: 'mass', factor: 1 },
    g:    { dim: 'mass', factor: 1e-3 },
    mg:   { dim: 'mass', factor: 1e-6 },
    'µg': { dim: 'mass', factor: 1e-9 },
    ug:   { dim: 'mass', factor: 1e-9 },
    ng:   { dim: 'mass', factor: 1e-12 },
    pg:   { dim: 'mass', factor: 1e-15 },
    t:    { dim: 'mass', factor: 1e3 },

    /* time — base s */
    s:    { dim: 'time', factor: 1 },
    ms:   { dim: 'time', factor: 1e-3 },
    'µs': { dim: 'time', factor: 1e-6 },
    us:   { dim: 'time', factor: 1e-6 },
    ns:   { dim: 'time', factor: 1e-9 },
    min:  { dim: 'time', factor: 60 },
    h:    { dim: 'time', factor: 3600 },
    d:    { dim: 'time', factor: 86400 },

    /* energy — base J */
    J:    { dim: 'energy', factor: 1 },
    kJ:   { dim: 'energy', factor: 1e3 },
    MJ:   { dim: 'energy', factor: 1e6 },
    cal:  { dim: 'energy', factor: 4.184 },
    kcal: { dim: 'energy', factor: 4.184e3 },
    eV:   { dim: 'energy', factor: 1.602176634e-19 },
    kWh:  { dim: 'energy', factor: 3.6e6 },
    'kBT': { dim: 'energy', factor: 4.1e-21 },

    /* molar energy — base J/mol */
    'J/mol':    { dim: 'molar_energy', factor: 1 },
    'kJ/mol':   { dim: 'molar_energy', factor: 1000 },
    'J/(mol)':  { dim: 'molar_energy', factor: 1 },
    'kJ/(mol)': { dim: 'molar_energy', factor: 1000 },

    /* velocity — base m/s */
    'm/s':  { dim: 'velocity', factor: 1 },
    'km/s': { dim: 'velocity', factor: 1e3 },
    'cm/s': { dim: 'velocity', factor: 1e-2 },
    'mm/s': { dim: 'velocity', factor: 1e-3 },
    'µm/s': { dim: 'velocity', factor: 1e-6 },
    'um/s': { dim: 'velocity', factor: 1e-6 },
    'nm/s': { dim: 'velocity', factor: 1e-9 },

    /* density — base kg/m³ */
    'kg/m³':  { dim: 'density', factor: 1 },
    'kg/m^3': { dim: 'density', factor: 1 },
    'g/m³':   { dim: 'density', factor: 1e-3 },
    'g/m^3':  { dim: 'density', factor: 1e-3 },
    'g/cm³':  { dim: 'density', factor: 1e3 },
    'g/cm^3': { dim: 'density', factor: 1e3 },
    'kg/L':   { dim: 'density', factor: 1e3 },

    /* energy density — base J/m³ */
    'J/m³': { dim: 'energy_density', factor: 1 },
    'kJ/m³': { dim: 'energy_density', factor: 1000 },

    /* pressure — base Pa */
    Pa:   { dim: 'pressure', factor: 1 },
    kPa:  { dim: 'pressure', factor: 1e3 },
    MPa:  { dim: 'pressure', factor: 1e6 },
    bar:  { dim: 'pressure', factor: 1e5 },
    atm:  { dim: 'pressure', factor: 101325 },
    mmHg: { dim: 'pressure', factor: 133.322387415 },

    /* amount — base mol */
    mol:  { dim: 'amount', factor: 1 },
    mmol: { dim: 'amount', factor: 1e-3 },
    'µmol': { dim: 'amount', factor: 1e-6 },
    umol: { dim: 'amount', factor: 1e-6 },
    nmol: { dim: 'amount', factor: 1e-9 },

    /* molarity — base mol/m^3 */
    M:    { dim: 'molarity', factor: 1000 },
    mM:   { dim: 'molarity', factor: 1 },
    'µM': { dim: 'molarity', factor: 1e-3 },
    uM:   { dim: 'molarity', factor: 1e-3 },
    nM:   { dim: 'molarity', factor: 1e-6 },
    pM:   { dim: 'molarity', factor: 1e-9 },
    'mol/m³': { dim: 'molarity', factor: 1 },
    'mol/m^3': { dim: 'molarity', factor: 1 },
    'mol/L':   { dim: 'molarity', factor: 1000 },
    'mol/l':   { dim: 'molarity', factor: 1000 },

    /* diffusion coefficient — base m^2/s */
    'm²/s':   { dim: 'diffusivity', factor: 1 },
    'm2/s':   { dim: 'diffusivity', factor: 1 },
    'cm²/s':  { dim: 'diffusivity', factor: 1e-4 },
    'mm²/s':  { dim: 'diffusivity', factor: 1e-6 },
    'µm²/s':  { dim: 'diffusivity', factor: 1e-12 },
    'um²/s':  { dim: 'diffusivity', factor: 1e-12 },
    'nm²/s':  { dim: 'diffusivity', factor: 1e-18 },

    /* viscosity — base Pa·s (declared twice in some curricula) */
    'mPa·s': { dim: 'viscosity', factor: 1e-3 },
    'mPa s': { dim: 'viscosity', factor: 1e-3 },
    'µPa·s': { dim: 'viscosity', factor: 1e-6 },
    'cP':    { dim: 'viscosity', factor: 1e-3 },

    /* gas constant — base J/(mol·K) */
    'J/mol/K':   { dim: 'gas_constant', factor: 1 },
    'J/(mol·K)': { dim: 'gas_constant', factor: 1 },
    'J/(mol K)': { dim: 'gas_constant', factor: 1 },
    'kJ/mol/K':  { dim: 'gas_constant', factor: 1000 },
    'L·atm/(mol·K)': { dim: 'gas_constant', factor: 101.325 },

    /* charge — base C */
    C:    { dim: 'charge', factor: 1 },
    mC:   { dim: 'charge', factor: 1e-3 },
    'µC': { dim: 'charge', factor: 1e-6 },
    uC:   { dim: 'charge', factor: 1e-6 },
    nC:   { dim: 'charge', factor: 1e-9 },
    pC:   { dim: 'charge', factor: 1e-12 },

    /* voltage — base V */
    V:    { dim: 'voltage', factor: 1 },
    mV:   { dim: 'voltage', factor: 1e-3 },
    'µV': { dim: 'voltage', factor: 1e-6 },
    uV:   { dim: 'voltage', factor: 1e-6 },
    kV:   { dim: 'voltage', factor: 1e3 },

    /* capacitance — base F */
    F:    { dim: 'capacitance', factor: 1 },
    mF:   { dim: 'capacitance', factor: 1e-3 },
    'µF': { dim: 'capacitance', factor: 1e-6 },
    uF:   { dim: 'capacitance', factor: 1e-6 },
    nF:   { dim: 'capacitance', factor: 1e-9 },
    pF:   { dim: 'capacitance', factor: 1e-12 },

    /* capacitance per unit area — base F/m² */
    'F/m²':    { dim: 'capacitancePerArea', factor: 1 },
    'F/m^2':   { dim: 'capacitancePerArea', factor: 1 },
    'µF/cm²':  { dim: 'capacitancePerArea', factor: 1e-2 },
    'uF/cm2':  { dim: 'capacitancePerArea', factor: 1e-2 },

    /* force — base N */
    N:    { dim: 'force', factor: 1 },
    mN:   { dim: 'force', factor: 1e-3 },
    'µN': { dim: 'force', factor: 1e-6 },
    uN:   { dim: 'force', factor: 1e-6 },
    nN:   { dim: 'force', factor: 1e-9 },
    pN:   { dim: 'force', factor: 1e-12 },
    fN:   { dim: 'force', factor: 1e-15 },

    /* power — base W */
    W:    { dim: 'power', factor: 1 },
    kW:   { dim: 'power', factor: 1e3 },
    mW:   { dim: 'power', factor: 1e-3 },

    /* conductivity — base S */
    S:    { dim: 'conductance', factor: 1 },
    mS:   { dim: 'conductance', factor: 1e-3 },
    'µS': { dim: 'conductance', factor: 1e-6 },
    uS:   { dim: 'conductance', factor: 1e-6 },
    nS:   { dim: 'conductance', factor: 1e-9 },

    /* viscosity — base Pa·s */
    'Pa·s': { dim: 'viscosity', factor: 1 },
    'Pa s': { dim: 'viscosity', factor: 1 },

    /* molar mass — base g/mol */
    'g/mol': { dim: 'molar_mass', factor: 1 },
    'kg/mol': { dim: 'molar_mass', factor: 1000 },
    'kDa':   { dim: 'molar_mass', factor: 1000 },
    Da:      { dim: 'molar_mass', factor: 1 },

    /* femto-prefixed energy / charge, used a lot in cell-scale biology */
    fJ:   { dim: 'energy', factor: 1e-15 },
    pJ:   { dim: 'energy', factor: 1e-12 },
    nJ:   { dim: 'energy', factor: 1e-9 },
    fC:   { dim: 'charge', factor: 1e-15 },
    pC:   { dim: 'charge', factor: 1e-12 },

    /* surface tension — base N/m */
    'N/m': { dim: 'surface_tension', factor: 1 },
    'mN/m': { dim: 'surface_tension', factor: 1e-3 },
    'dyne/cm': { dim: 'surface_tension', factor: 1e-3 },

    /* concentration of particles per volume — base 1/m^3 */
    '1/m³': { dim: 'number_density', factor: 1 },
    '1/m^3': { dim: 'number_density', factor: 1 },
    '1/cm³': { dim: 'number_density', factor: 1e6 },
    '1/L': { dim: 'number_density', factor: 1e3 },

    /* flow rate — base m^3/s */
    'm³/s': { dim: 'flow_rate', factor: 1 },
    'mL/s': { dim: 'flow_rate', factor: 1e-6 },
    'µL/s': { dim: 'flow_rate', factor: 1e-9 },
    'uL/s': { dim: 'flow_rate', factor: 1e-9 },
    'L/min': { dim: 'flow_rate', factor: 1e-3 / 60 },
    'L/s': { dim: 'flow_rate', factor: 1e-3 },
    'L/h': { dim: 'flow_rate', factor: 1e-3 / 3600 },

    /* frequency — base Hz */
    Hz:   { dim: 'frequency', factor: 1 },
    kHz:  { dim: 'frequency', factor: 1e3 },
    MHz:  { dim: 'frequency', factor: 1e6 },
    GHz:  { dim: 'frequency', factor: 1e9 },

    /* rates per unit time — base 1/s (the same dimension as Hz) */
    '1/s':   { dim: 'frequency', factor: 1 },
    '1/min': { dim: 'frequency', factor: 1 / 60 },
    '1/h':   { dim: 'frequency', factor: 1 / 3600 },
    '1/d':   { dim: 'frequency', factor: 1 / 86400 },
    'ATP/s': { dim: 'frequency', factor: 1 },

    /* data */
    bit:  { dim: 'data', factor: 1 },
    byte: { dim: 'data', factor: 8 },

    /* counts */
    'molecules': { dim: 'count', factor: 1 },
    'cells':     { dim: 'count', factor: 1 },
    'bp':        { dim: 'count', factor: 1 },
    'ions':      { dim: 'count', factor: 1 },
    'atoms':     { dim: 'count', factor: 1 },
    'copies':    { dim: 'count', factor: 1 },
    'generations': { dim: 'count', factor: 1 },
    'ATP':       { dim: 'count', factor: 1 },
    'sites':     { dim: 'count', factor: 1 },

    /* temperature — base K (affine) */
    K:  { dim: 'temperature', factor: 1, offset: 0 },
    '°C': { dim: 'temperature', factor: 1, offset: 273.15 },
    degC: { dim: 'temperature', factor: 1, offset: 273.15 },
    '°F': { dim: 'temperature', factor: 5 / 9, offset: 255.3722222222222 },
    degF: { dim: 'temperature', factor: 5 / 9, offset: 255.3722222222222 },

    /* dimensionless */
    '':   { dim: 'dimensionless', factor: 1 },
    '1':  { dim: 'dimensionless', factor: 1 },
    '%':  { dim: 'dimensionless', factor: 0.01 },
    ppm: { dim: 'dimensionless', factor: 1e-6 }
  };

  /* Alternative spellings that map onto a canonical key. */
  var ALIASES = {
    meter: 'm', meters: 'm', metre: 'm', metres: 'm',
    micron: 'µm', microns: 'µm',
    second: 's', seconds: 's',
    gram: 'g', grams: 'g',
    litre: 'L', liter: 'L', litres: 'L', liters: 'L',
    mole: 'mol', moles: 'mol',
    newton: 'N', newtons: 'N',
    joule: 'J', joules: 'J',
    pascal: 'Pa',
    volt: 'V', volts: 'V',
    farad: 'F',
    kelvin: 'K',
    celsius: '°C', degc: '°C', centigrade: '°C',
    fahrenheit: '°F',
    percent: '%'
  };

  function canonical(name) {
    if (name == null) return null;
    var key = String(name).trim();
    if (ALIASES[key]) key = ALIASES[key];
    if (Object.prototype.hasOwnProperty.call(UNITS, key)) return key;
    // case-insensitive fallback (careful: 'M' vs 'm', 'K' vs 'k')
    var lower = key.toLowerCase();
    var found = null;
    Object.keys(UNITS).forEach(function (k) {
      if (found) return;
      if (k.toLowerCase() === lower && k !== '') found = k;
    });
    return found;
  }

  function unitInfo(name) {
    var key = canonical(name);
    if (key == null) return null;
    var u = UNITS[key];
    return { key: key, dim: u.dim, factor: u.factor, offset: u.offset || 0 };
  }

  /** Convert a value from one unit to another. Throws when dimensions differ. */
  function convert(value, from, to) {
    var f = unitInfo(from);
    var t = unitInfo(to);
    if (!f) throw new Error('Unknown unit "' + from + '"');
    if (!t) throw new Error('Unknown unit "' + to + '"');
    if (f.dim !== t.dim) {
      throw new Error('Cannot convert ' + from + ' (' + f.dim + ') to ' + to + ' (' + t.dim + ')');
    }
    var base = value * f.factor + f.offset;
    return (base - t.offset) / t.factor;
  }

  /* ------------------------------------------------------------------ *
   * Scientific notation
   *
   * `format` prints values outside [1e-4, 1e5) in scientific notation, and
   * the simulation readouts do the same with superscript exponents.  A
   * student who copies an answer into an input box must be able to read it
   * back, so `parseInput` accepts every spelling the platform prints.
   * ------------------------------------------------------------------ */

  var SUPERSCRIPT = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-'
  };

  /** An integer as a superscript exponent, e.g. -6 → ⁻⁶. */
  function superscript(n) {
    var map = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    return String(n).split('').map(function (c) { return map[c] || c; }).join('');
  }

  /**
   * Split a typed value into its number and whatever follows it.
   *
   * The number may be a plain decimal, an `e` exponent, or the scientific
   * notation the platform prints — `1.22×10^6` or `1.22×10⁶`.
   *
   * @returns {{value:number, rest:string}|null}
   */
  function splitNumber(raw) {
    var m = raw.match(/^\s*([+-]?(?:\d+\.?\d*|\.\d+))(?:\s*[eE]\s*([+-]?\d+))?\s*(?:[x×]\s*10\s*(?:\^)?\s*([+-⁻]?[0-9⁰¹²³⁴⁵⁶⁷⁸⁹]+))?\s*(.*)$/);
    if (!m) return null;
    var value = parseFloat(m[1]);
    if (!isFinite(value)) return null;
    /* The exponent is applied explicitly: `parseFloat` stops at the space in
     * "1.22 E6" and would silently return 1.22. */
    if (m[2]) {
      value *= Math.pow(10, parseFloat(m[2]));
    } else if (m[3]) {
      var expText = String(m[3]).split('').map(function (c) {
        return SUPERSCRIPT[c] != null ? SUPERSCRIPT[c] : c;
      }).join('');
      value *= Math.pow(10, parseFloat(expText));
    }
    return { value: value, rest: m[4] || '' };
  }

  /**
   * Parse a user-typed value, optionally with a unit suffix.
   * @param {string|number} input
   * @param {string} expectedUnit  canonical unit the result should be in
   * @param {string} displayUnit   unit a bare number is interpreted in
   * @returns {{value:number, unit:string, note?:string}}
   */
  function parseInput(input, expectedUnit, displayUnit) {
    var raw = String(input).trim();
    if (raw === '') throw new Error('Enter a value.');

    var split = splitNumber(raw);
    if (!split) throw new Error('"' + raw + '" is not a number.');
    var num = split.value;
    var unitRaw = split.rest.trim();

    var target = canonical(expectedUnit) || canonical(displayUnit) || expectedUnit;
    var info = unitInfo(target);
    if (!info) throw new Error('Unknown target unit "' + expectedUnit + '".');

    if (unitRaw === '') {
      // Bare number: interpret in the display unit if it matches the dimension,
      // otherwise in the canonical unit.
      var dis = displayUnit ? unitInfo(displayUnit) : null;
      var fromKey = (dis && dis.dim === info.dim) ? dis.key : info.key;
      return { value: convert(num, fromKey, target), unit: target, note: null };
    }

    var from = unitInfo(unitRaw);
    if (!from) throw new Error('Unknown unit "' + unitRaw + '".');
    if (from.dim !== info.dim) {
      throw new Error('Expected a quantity in ' + info.dim + ' but "' + unitRaw + '" is in ' + from.dim + '.');
    }
    return { value: convert(num, from.key, target), unit: target, note: from.key };
  }

  /**
   * Render a value in the given unit with a sensible number of digits.
   *
   * CONTRACT: `value` is in the dimension's *base* unit (m, kg, s, J, Pa, mol,
   * C, V, F, K, ...), and `unit` is the unit you want it expressed in.  Use
   * `formatIn` when the value is expressed in some other unit.
   *
   * @param {number} value   value in base units
   * @param {string} unit    unit to express the value in
   * @param {number} [digits] significant digits to show
   */
  function format(value, unit, digits) {
    var info = unitInfo(unit);
    if (!info) return String(value) + (unit ? ' ' + unit : '');
    var v = value;
    if (info.dim === 'temperature') {
      v = (value - info.offset) / info.factor;
    } else {
      v = value / info.factor;
    }
    var text;
    var a = Math.abs(v);
    if (v === 0) text = '0';
    else if (a >= 1e5 || a < 1e-4) {
      var exp = Math.floor(Math.log10(a));
      var mant = v / Math.pow(10, exp);
      /* Rounding can push the mantissa to 10.00; carry it into the exponent
       * so the printed number stays the value it claims to be. */
      if (Math.abs(mant) >= 9.995) { mant = mant / 10; exp += 1; }
      text = mant.toFixed(2) + '×10' + superscript(exp);
    } else if (a >= 100) {
      // Temperatures keep one more digit: 25 °C must not read back as 298.1 K.
      var dp = digits == null ? (info.dim === 'temperature' ? 2 : 1) : digits;
      text = v.toFixed(dp).replace(/\.0+$/, '');
    }
    else if (a >= 1) text = v.toFixed(digits == null ? 3 : digits).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
    else text = v.toPrecision(digits == null ? 3 : digits).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
    return unit ? text + ' ' + unit : text;
  }

  /** The value expressed in the dimension's base unit. */
  function base(value, unit) {
    var info = unitInfo(unit);
    if (!info) return value;
    return value * info.factor + info.offset;
  }

  /**
   * Render a value that is expressed in `from`, showing it in `to`.
   *
   * This is the safe way to display a solver result: solver values live in the
   * variable's *canonical* unit, which is not necessarily the dimension's base
   * unit (a canonical molarity of "M" has a base of mol/m^3, for instance).
   * Calling format() directly on such a value would silently mis-scale it.
   */
  function formatIn(value, from, to, digits) {
    var f = unitInfo(from);
    var t = unitInfo(to);
    if (!f || !t || f.dim !== t.dim) return format(value, to, digits);
    return format(base(value, from), to, digits);
  }

  /**
   * Show a canonical value in its display unit and read it straight back —
   * exactly what the calculator interface does with an input box.
   *
   * The display carries at most three significant figures, so the round trip
   * cannot be more accurate than that; a value that moves by more than the
   * display precision means the example was written in the wrong unit
   * system, which silently changes the physics.
   *
   * @param {number} value       the value in the variable's CANONICAL unit
   * @param {string} unit        that canonical unit
   * @param {string} displayUnit the unit the field is labelled in
   * @returns {{shown:string, value:number, error:number, tolerance:number, ok:boolean}}
   */
  function roundTrip(value, unit, displayUnit) {
    var shown = format(base(value, unit), displayUnit);
    var back = parseInput(shown, unit, displayUnit);
    var err = Math.abs(back.value - value);
    var tolerance = 1e-2 * Math.max(1, Math.abs(value));
    return {
      shown: shown,
      value: back.value,
      error: err,
      tolerance: tolerance,
      ok: err <= tolerance
    };
  }

  /** Convenience: dimension lookup for a unit string. */
  function dimensionOf(unit) {
    var info = unitInfo(unit);
    return info ? info.dim : null;
  }

  /** All units of a given dimension — used by the unit-picker UI. */
  function unitsFor(dim) {
    return Object.keys(UNITS).filter(function (k) {
      return UNITS[k].dim === dim && k !== '';
    });
  }

  return {
    UNITS: UNITS,
    ALIASES: ALIASES,
    canonical: canonical,
    unitInfo: unitInfo,
    convert: convert,
    parseInput: parseInput,
    format: format,
    formatIn: formatIn,
    base: base,
    roundTrip: roundTrip,
    dimensionOf: dimensionOf,
    unitsFor: unitsFor
  };
});
