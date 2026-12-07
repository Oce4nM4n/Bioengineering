/* bio5 — methane budget: methanogenesis vs methanotrophy. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var FARADAY = 96.485;   /* kJ/(V mol) */
  var NE = 8;             /* electrons transferred per CH4 */
  var DE = 0.17;          /* V */
  var DG = -NE * FARADAY * DE;                 /* -131.2 kJ/mol CH4 */
  var KJ_PER_KG = Math.abs(DG) * (1000 / 16.04); /* kJ per kg CH4 */

  /* steady-state pool from k_esc C^2 + (k_esc K + A - P) C - P K = 0,
     A = v_max f_O2; numerically stable positive root */
  function steadyPool(A, P, K, kesc) {
    var b = kesc * K + A - P;
    var disc = Math.sqrt(b * b + 4 * kesc * P * K);
    return b > 0 ? (2 * P * K) / (disc + b) : (disc - b) / (2 * kesc);
  }

  function rate(C, A, P, K, kesc) {
    return P - A * C / (K + C) - kesc * C;
  }

  /* RK4 with an adaptive step on the local relaxation rate; [t, C] pairs */
  function trace(P, A, K, kesc, tMax) {
    var pts = [[0, 0]];
    var C = 0, t = 0, n = 0;
    while (t < tMax && n < 60000) {
      var loc = A * K / ((K + C) * (K + C)) + kesc;
      var h = 0.1 / (loc > 1e-9 ? loc : 1e-9);
      if (h > tMax / 20) h = tMax / 20;
      if (h > tMax - t) h = tMax - t;
      var k1 = rate(C, A, P, K, kesc);
      var k2 = rate(C + 0.5 * h * k1, A, P, K, kesc);
      var k3 = rate(C + 0.5 * h * k2, A, P, K, kesc);
      var k4 = rate(C + h * k3, A, P, K, kesc);
      C += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      t += h;
      n++;
      pts.push([t, C]);
    }
    return pts;
  }

  /* linear resample onto an even time grid */
  function resample(pts, n) {
    var out = [];
    var t0 = pts[0][0], t1 = pts[pts.length - 1][0];
    var j = 0;
    for (var i = 0; i <= n; i++) {
      var t = t0 + (t1 - t0) * i / n;
      while (j < pts.length - 2 && pts[j + 1][0] < t) j++;
      var a = pts[j], b = pts[Math.min(j + 1, pts.length - 1)];
      var span = b[0] - a[0];
      var w = span > 0 ? (t - a[0]) / span : 0;
      w = Math.max(0, Math.min(1, w));
      out.push([t, a[1] + w * (b[1] - a[1])]);
    }
    return out;
  }

  BIO.sims.register({
    id: 'sim-methane-budget',
    name: 'Methane budget: methanogenesis vs methanotrophy',
    topic: 'Carbon and climate',
    topicIds: ['carbon-and-climate', 'microbial-metabolism'],
    description:
      'How much of the methane a wetland, a rice paddy or a pasture produces actually reaches the atmosphere? Set the production rate, the oxygen supply and the methanotrophic capacity and watch the pool, the escaped flux and the oxidized fraction. The knee in the escape curve shows when the methanotrophs can keep up.',
    model:
      '<p>Methane is made by methanogens from \\(\\mathrm{CO_2}\\) and \\(\\mathrm{H_2}\\), then either oxidised by methanotrophs or lost from the soil to the atmosphere. This model asks a budget question: of the methane a hectare produces, how much is oxidised and how much is emitted?</p>' +
      '<p>The dissolved pool is \\(C_s\\) (kg CH\\(_4\\) ha\\(^{-1}\\)) and production is constant, \\(P\\). Oxidation follows Monod kinetics limited by methane and by oxygen, \\(v = v_{max}f_{O_2}\\,C_s/(K + C_s)\\), where \\(f_{O_2}\\) scales the maximum capacity with oxygen availability and \\(K\\) is the half-saturation constant. The fraction that escapes is lost at first order, \\(E = k_{esc}C_s\\).</p>' +
      '<p>\\(\\frac{dC_s}{dt} = P - v_{max}f_{O_2}\\frac{C_s}{K + C_s} - k_{esc}C_s\\). Setting \\(dC_s/dt = 0\\) and multiplying by \\(K + C_s\\) gives the quadratic \\(k_{esc}C_s^2 + (k_{esc}K + v_{max}f_{O_2} - P)C_s - PK = 0\\), whose positive root is the steady-state pool \\(C_s^*\\). The budget then follows: \\(E = k_{esc}C_s^*\\) and \\(f_{ox} = 1 - E/P\\).</p>' +
      '<p>Thermodynamically, \\(\\mathrm{CO_2 + 4\\,H_2 \\to CH_4 + 2\\,H_2O}\\) transfers \\(n = 8\\) electrons at \\(\\Delta E = 0.17\\) V, so \\(\\Delta G = -nF\\Delta E = -8 \\times 96.485 \\times 0.17 = -131\\) kJ per mol CH\\(_4\\): the price paid for every mole that leaves as gas.</p>' +
      '<p><strong>Assumptions.</strong> Production is constant (no seasonal or diel cycle), the soil pool is well mixed, escape is first order in the pool, methanotrophy needs no other nutrient, and oxygen enters as one scalar that scales \\(v_{max}\\). A single pool is modelled, so depth structure and spatial heterogeneity are not resolved.</p>',
    params: [
      { id: 'P', label: 'Methane production', symbol: 'P', min: 1, max: 500, step: 5, value: 120, unit: 'kg CH4/ha/yr', description: 'Constant CH4 production by methanogens. Typical magnitudes: wetland 20-60, flooded rice paddy 50-150, heavily grazed pasture 200-500 kg CH4/ha/yr. More production means more methane for the oxidisers to handle.' },
      { id: 'vmax', label: 'Maximum methanotrophic uptake', symbol: 'v_max', min: 10, max: 600, step: 10, value: 100, unit: 'kg CH4/ha/yr', description: 'Maximum oxidation rate of the methanotrophs when methane is abundant and oxygen unlimited. Below the production rate they cannot keep up; above it they have spare capacity.' },
      { id: 'fO2', label: 'Oxygen availability', symbol: 'f_O2', min: 0, max: 1, step: 0.05, value: 1, unit: '1', description: 'Oxygen reaching the methanotrophs, as a factor on v_max. Anoxic soil (0) switches oxidation off, well-aerated surfaces (1) run at full capacity. This is the environmental switch between emitting and sequestering a soil.' },
      { id: 'K', label: 'Half-saturation constant', symbol: 'K', min: 0.1, max: 100, step: 0.1, value: 10, unit: 'kg CH4/ha', description: 'The pool level at which the methanotrophs work at half their maximum rate. A large K means a high methane pool is needed to trigger fast oxidation, so more gas is lost before the oxidisers get going.' },
      { id: 'kesc', label: 'Escape rate constant', symbol: 'k_esc', min: 0.01, max: 5, step: 0.01, value: 0.5, unit: '1/yr', description: 'First-order loss of dissolved CH4 to the atmosphere. 0.5/yr means the pool turns over in a couple of years; larger values drain the pool and let more of the production escape as gas.' }
    ],
    compute: function (p) {
      var P = p.P;
      var A = p.vmax * p.fO2;
      var K = p.K;
      var kesc = p.kesc;

      var Cs = steadyPool(A, P, K, kesc);
      var E = kesc * Cs;
      var fOx = 1 - E / P;
      var lam = A * K / ((K + Cs) * (K + Cs)) + kesc;
      var tMax = 6 / lam;

      var tr = resample(trace(P, A, K, kesc, tMax), 240);
      var tEnd = tr[tr.length - 1][0];
      var eTr = tr.map(function (q) { return [q[0], kesc * q[1]]; });

      var capMax = Math.max(3 * P, 1.1 * A);
      var csSw = [], eSw = [], fSw = [];
      for (var i = 0; i <= 120; i++) {
        var cap = capMax * i / 120;
        var c = steadyPool(cap, P, K, kesc);
        csSw.push([cap, c]);
        eSw.push([cap, kesc * c]);
        fSw.push([cap, 1 - kesc * c / P]);
      }

      var fO2star = P / p.vmax;

      return {
        scalars: [
          { label: 'Steady-state pool', value: Cs, unit: 'kg CH4/ha', formula: 'C_s* = (-b + sqrt(b^2 + 4 k_esc P K)) / (2 k_esc), b = k_esc K + v_max f_O2 - P' },
          { label: 'Escaped flux to the atmosphere', value: E, unit: 'kg CH4/ha/yr', formula: 'E = k_esc * C_s*' },
          { label: 'Oxidized flux', value: P - E, unit: 'kg CH4/ha/yr', formula: 'P - E' },
          { label: 'Oxidized fraction', value: fOx, unit: '1', formula: 'f_ox = 1 - E/P' },
          { label: 'Methanotrophic capacity', value: A, unit: 'kg CH4/ha/yr', formula: 'v_max * f_O2' },
          { label: 'Capacity / production', value: A / P, unit: '1', formula: 'v_max f_O2 / P  (> 1 = oxidisers can keep up)' },
          { label: 'O2 needed to keep up', value: fO2star, unit: '1', formula: 'f_O2* = P / v_max', note: fO2star <= 1 ? 'Reachable: above this oxygen level the capacity exceeds production.' : 'Unreachable: even at full oxygen the capacity is below production.' },
          { label: 'Relaxation time of the pool', value: 1 / lam, unit: 'yr', formula: 'tau* = 1 / (v_max f_O2 K/(K + C_s*)^2 + k_esc)' },
          { label: 'Delta G of methanogenesis', value: DG, unit: 'kJ/mol CH4', formula: '-n F Delta E = -8 * 96.485 * 0.17' },
          { label: 'Chemical energy leaving as CH4', value: E * KJ_PER_KG, unit: 'kJ/ha/yr', formula: 'E * |Delta G| * (1000 g / 16.04 g/mol)' }
        ],
        plots: [
          {
            title: 'The methane pool and its approach to steady state',
            xLabel: 'Time (yr)',
            yLabel: 'Pool C_s (kg CH4/ha)',
            series: [{ label: 'C_s(t)', points: tr, color: '#0e7490' }],
            refLines: [
              { y: Cs, label: 'steady state C_s*', color: '#94a3b8' },
              { y: P / kesc, label: 'pool with no oxidation (P/k_esc)', color: '#d97706' }
            ],
            markers: [{ x: tEnd, y: Cs, label: 'steady state' }]
          },
          {
            title: 'Escaped flux to the atmosphere',
            xLabel: 'Time (yr)',
            yLabel: 'Escaped flux E (kg CH4/ha/yr)',
            series: [{ label: 'E(t) = k_esc C_s(t)', points: eTr, color: '#d97706' }],
            refLines: [{ y: P, label: 'production P (all escaping)', color: '#94a3b8' }],
            markers: [{ x: tEnd, y: E, label: 'steady-state escape' }]
          },
          {
            title: 'Pool against methanotrophic capacity',
            xLabel: 'Methanotrophic capacity v_max f_O2 (kg CH4/ha/yr)',
            yLabel: 'Steady-state pool C_s* (kg CH4/ha)',
            series: [{ label: 'C_s*', points: csSw, color: '#0e7490' }],
            refLines: [{ x: P, label: 'capacity = production', color: '#94a3b8' }],
            markers: [{ x: A, y: Cs, label: 'current' }]
          },
          {
            title: 'Escaped flux against methanotrophic capacity',
            xLabel: 'Methanotrophic capacity v_max f_O2 (kg CH4/ha/yr)',
            yLabel: 'Escaped flux E (kg CH4/ha/yr)',
            series: [{ label: 'E = k_esc C_s*', points: eSw, color: '#d97706' }],
            refLines: [
              { x: P, label: 'capacity = production', color: '#94a3b8' },
              { y: P, label: 'production P', color: '#cbd5e1' }
            ],
            markers: [{ x: A, y: E, label: 'current' }]
          },
          {
            title: 'Oxidized fraction against methanotrophic capacity',
            xLabel: 'Methanotrophic capacity v_max f_O2 (kg CH4/ha/yr)',
            yLabel: 'Oxidized fraction f_ox (1)',
            series: [{ label: 'f_ox = 1 - E/P', points: fSw, color: '#15803d' }],
            refLines: [{ x: P, label: 'capacity = production', color: '#94a3b8' }],
            markers: [{ x: A, y: fOx, label: 'current' }]
          }
        ]
      };
    },
    observations: [
      'Set f_O2 to 0: the methanotrophs are switched off, the pool grows to P/k_esc and the escaped flux sits at P, so every mole produced leaves as gas. Raise v_max and the escape collapses to almost nothing once the capacity exceeds production.',
      'With the defaults (P = 120, v_max = 100, f_O2 = 1, K = 10, k_esc = 0.5) the pool settles near 66 kg CH4/ha, the escape is 33 kg CH4/ha/yr and about 72% of the production is oxidised; the same soil with no oxidisers would hold 240 kg CH4/ha and emit all 120.',
      'The escape curve against capacity has its knee at v_max f_O2 = P. Below it the oxidisers are capacity-limited and f_ox collapses towards zero; above it f_ox saturates near one and further capacity is wasted. Oxygen and v_max act only through their product, so halving f_O2 is the same as halving v_max.',
      'Raising K pushes the transition upward: with a large K the oxidisers need a big pool before they reach half speed, so the pool grows and more methane escapes before oxidation catches up. Halving k_esc roughly doubles the steady-state pool but leaves f_ox almost unchanged, because k_esc sets the turnover time rather than the partition.',
      'Raising P at fixed v_max lowers f_ox, because the same capacity must handle more methane; raising P and v_max together keeps the split roughly constant but scales up both the pool and the escaped flux.'
    ],
    conclusions: [
      'The emission is decided by the ratio of methanotrophic capacity to production: if v_max f_O2 < P the methanotrophs cannot keep up and most methane escapes; only when the capacity exceeds production does f_ox approach one and the emitted flux collapse.',
      'Because oxygen multiplies v_max, the oxygen status of a wetland (or of a rumen) is the single environmental switch that decides whether a hectare of methane is emitted or oxidised, while the methanogens carry on regardless.',
      'Methanogenesis is cheap in energy terms (-131 kJ per mol CH4) but expensive in climate terms: every mole that escapes carries that stored energy into the atmosphere, and the escaped flux E is exactly what the model hands to the climate.',
      'The budget rebalances with a lag: the pool relaxes over tau* years, so a soil that is suddenly aerated keeps leaking stored methane for a while before the split moves to its new equilibrium.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
