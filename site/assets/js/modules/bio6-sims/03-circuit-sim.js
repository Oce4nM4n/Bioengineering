/* 03-circuit-sim.js — circuit success probability and coherence budget. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var TARGET = 0.99;      /* success target used for the depth budget */
  var F2_REF = 0.99;      /* comparison platform: many qubits, mediocre gates */
  var D_MIN = 10, D_MAX = 1e5, TG_MIN = 1e-9, TG_MAX = 1e-3;
  var LOG10 = Math.log(10);

  /* depth d on a log grid, success probability f2^d */
  function depthCurve(f2, n) {
    var pts = [], l10 = Math.log(f2) / LOG10;
    for (var i = 0; i <= n; i++) {
      var d = D_MIN * Math.pow(D_MAX / D_MIN, i / n);
      var lp = l10 * d;
      pts.push([d, lp < -300 ? 0 : Math.pow(10, lp)]);
    }
    return pts;
  }

  BIO.sims.register({
    id: 'quantum-circuit-sim',
    name: 'Circuit success probability and coherence budget',
    topic: 'Quantum computing, ethics and outlook',
    topicIds: ['quantum-computing-ethics-and-outlook'],
    description:
      'Move the gate fidelity, the circuit depth and the two hardware clock times, and watch the chance that a circuit returns the right answer, the number of repetitions it needs and how many gates fit inside one coherence window. The qubit count is nowhere in the model.',
    model:
      '<p>Each of the <i>D</i> two-qubit gates in a circuit fails independently with probability \\(\\varepsilon = 1 - f_2\\), so the circuit returns the right answer only if no gate fails: \\(P = (1-\\varepsilon)^D = f_2^D \\approx e^{-\\varepsilon D}\\) for small \\(\\varepsilon D\\).</p><p>Repeating the circuit until it succeeds gives an expected \\(N = 1/P\\) runs, and the depth that still succeeds with probability 0.99 follows from \\(P = 0.99\\): \\(D_{99} = \\ln(1/0.99)/\\varepsilon\\).</p><p>The second budget is time, not gates. A qubit keeps its state for a coherence time \\(T_{coh}\\), each gate takes \\(T_{gate}\\), so one coherence window holds \\(N_{gates} = T_{coh}/T_{gate}\\) gates and the circuit only fits if \\(D \\le N_{gates}\\), i.e. \\(D T_{gate} \\le T_{coh}\\).</p><p>Finally the readout: a prepared state \\(|\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle\\) is measured with \\(P(0) = |\\alpha|^2\\) and \\(P(1) = |\\beta|^2 = 1 - |\\alpha|^2\\).</p><p>Assumptions: gate errors are independent and identical, so they compound as \\(f_2^D\\); decoherence is a hard clock that stops the circuit; the two budgets are separate, so a circuit must satisfy both. The model deliberately contains no qubit count — a wider machine only matters through the depth and fidelity it can deliver.</p>',
    params: [
      { id: 'f2', label: 'Two-qubit gate fidelity', symbol: 'f₂', min: 0.9, max: 0.9999, step: 0.0001, value: 0.995, unit: '1',
        description: 'Probability that a single two-qubit gate does what it should. The error rate ε = 1 − f₂ is what decides the answer; the qubit count does not.' },
      { id: 'D', label: 'Circuit depth (gates)', symbol: 'D', min: 10, max: 100000, step: 10, value: 1000, unit: '1',
        description: 'Number of two-qubit gates. Every extra gate multiplies the success probability by f₂, so depth is a budget. Type exact values in the box.' },
      { id: 'Tcoh', label: 'Coherence time', symbol: 'T_coh', min: 0.000001, max: 1, step: 0.000001, value: 0.0001, unit: 's',
        description: 'How long a qubit keeps its state before decohering. With the gate time it sets how many gates fit in one coherence window. Type exact values in the box.' },
      { id: 'Tgate', label: 'Gate time', symbol: 'T_gate', min: 0.000000001, max: 0.001, step: 0.000000001, value: 0.0000001, unit: 's',
        description: 'Duration of one two-qubit gate. Shorter gates buy more gates inside the coherence window, but that window is not the limit on correctness.' },
      { id: 'alpha', label: 'Amplitude |α|', symbol: '|α|', min: 0, max: 1, step: 0.01, value: 0.7, unit: '1',
        description: 'Weight of the |0⟩ component of the prepared state. The readout probability is |α|², so a badly prepared state caps the whole experiment.' }
    ],
    compute: function (p) {
      var eps = 1 - p.f2;
      var logP = p.D * Math.log(p.f2) / LOG10;
      var P = logP < -300 ? 0 : Math.pow(10, logP);
      var Pshow = Math.max(P, 1e-15);
      var runs = 1 / Pshow;
      var D99 = Math.log(1 / TARGET) / eps;
      var Ng = p.Tcoh / p.Tgate;
      var duration = p.D * p.Tgate;
      var frac = p.D / Ng;
      var p0 = p.alpha * p.alpha;
      var p1 = 1 - p0;

      var depthPts = depthCurve(p.f2, 120);
      var refPts = depthCurve(F2_REF, 120);

      var cohPts = [];
      for (var i = 0; i <= 80; i++) {
        var tg = TG_MIN * Math.pow(TG_MAX / TG_MIN, i / 80);
        cohPts.push([tg, p.Tcoh / tg]);
      }

      var amp0 = [], amp1 = [];
      for (var j = 0; j <= 60; j++) {
        var a = j / 60;
        amp0.push([a, a * a]);
        amp1.push([a, 1 - a * a]);
      }

      var markers = [{ x: p.D, y: P, label: 'your circuit' }];
      if (D99 >= D_MIN && D99 <= D_MAX) markers.push({ x: D99, y: TARGET, label: '99% limit' });

      var yLo = p.Tcoh / TG_MAX, yHi = p.Tcoh / TG_MIN;
      var dLine = Math.min(Math.max(p.D, yLo), yHi);

      return {
        scalars: [
          { label: 'Two-qubit gate error rate', value: eps * 100, unit: '%', formula: 'ε = 1 − f₂' },
          { label: 'Circuit success probability', value: Pshow * 100, unit: '%', formula: 'P_circuit = f₂^D ≈ e^(−εD)' },
          { label: 'Expected runs for one success', value: runs, unit: '1', formula: 'N = 1 / P_circuit', note: 'capped at 10¹⁵ runs; the true count is astronomically larger' },
          { label: 'Max depth at 99% success', value: D99, unit: '1', formula: 'D₉₉ = ln(1/0.99) / ε', note: 'depth limit set by this fidelity alone (gates)' },
          { label: 'Gates per coherence window', value: Ng, unit: '1', formula: 'N_gates = T_coh / T_gate', note: 'the circuit needs D gates to fit' },
          { label: 'Circuit duration', value: duration, unit: 's', formula: 't = D · T_gate' },
          { label: 'Coherence budget used', value: frac, unit: '1', formula: 'D / N_gates', note: 'above 1 means the circuit outlasts the coherence window' },
          { label: 'Readout P(0)', value: p0 * 100, unit: '%', formula: '|α|²' },
          { label: 'Readout P(1)', value: p1 * 100, unit: '%', formula: '1 − |α|²' }
        ],
        plots: [
          {
            title: 'Circuit success probability against depth',
            xLabel: 'Circuit depth D (gates)',
            yLabel: 'P(circuit returns the right answer)',
            xLog: true, xMin: D_MIN, xMax: D_MAX, yMin: 0, yMax: 1,
            series: [
              { label: 'This device (f₂ = ' + p.f2.toFixed(4) + ')', points: depthPts, color: '#0e7490' },
              { label: 'Comparison platform (f₂ = 0.99)', points: refPts, color: '#d97706', dash: '5 4' }
            ],
            markers: markers,
            refLines: [{ y: TARGET, label: '99% target', color: '#94a3b8' }]
          },
          {
            title: 'Coherence budget: gates that fit in one window',
            xLabel: 'Gate time T_gate (s)',
            yLabel: 'Gates per coherence window N = T_coh / T_gate',
            xLog: true, xMin: TG_MIN, xMax: TG_MAX, yLog: true, yMin: yLo, yMax: yHi,
            series: [{ label: 'N_gates = T_coh / T_gate', points: cohPts, color: '#0e7490' }],
            markers: [{ x: p.Tgate, y: Ng, label: 'now' }],
            refLines: [{ y: dLine, label: 'depth D needed', color: '#d97706' }]
          },
          {
            title: 'Readout probabilities',
            xLabel: 'Prepared amplitude |α|',
            yLabel: 'Probability',
            xMin: 0, xMax: 1, yMin: 0, yMax: 1,
            series: [
              { label: 'P(0) = |α|²', points: amp0, color: '#0e7490' },
              { label: 'P(1) = 1 − |α|²', points: amp1, color: '#d97706' }
            ],
            markers: [{ x: p.alpha, y: p0, label: 'your state' }],
            refLines: [{ y: 0.5, label: 'equal superposition', color: '#94a3b8' }]
          }
        ]
      };
    },
    observations: [
      'At f₂ = 0.995 the gate error is ε = 0.005, so P = 0.995^D: 90% success needs 21 gates, 50% needs 138 and 1% needs 919. Doubling the depth squares the success probability.',
      'The depth that still succeeds 99% of the time is D₉₉ = ln(1/0.99)/ε — 2 gates at f₂ = 0.995, 10 at f₂ = 0.999, 100 at f₂ = 0.9999. Fidelity alone sets the usable depth.',
      'Expected runs = 1/P: the default 1000-gate circuit at f₂ = 0.995 succeeds once in 150 runs (P = 0.67%); at f₂ = 0.9999 the same circuit succeeds in 1.1 runs (P = 90%).',
      'Coherence is a separate budget: N_gates = T_coh/T_gate. At 100 µs coherence and 100 ns gates the window holds 1000 gates, and the default 1000-gate circuit fills it exactly. Double the gate time and the circuit no longer fits.',
      'Readout is quadratic, not linear: |α| = 0.7 gives P(0) = 0.49 and |α| = 0.9 gives P(0) = 0.81 — readout error from a badly prepared state is not a small correction.',
      'In the first plot the higher-fidelity curve is above the other at every depth: the comparison platform (f₂ = 0.99) runs a 100-gate circuit with P = 0.37, while f₂ = 0.9999 runs the same circuit with P = 0.99.'
    ],
    conclusions: [
      'Qubit count is not in the model and never enters the answer: P = f₂^D depends only on the per-gate error and the number of gates. A device with f₂ = 0.99 gives P = 0.007 on a 500-gate circuit, one with f₂ = 0.9999 gives P = 0.951 — size is not the specification that matters.',
      'Two budgets bind at once, set by different numbers: correctness caps depth at D₉₉ = ln(1/0.99)/ε, coherence caps it at N_gates = T_coh/T_gate. A circuit is runnable only where both hold.',
      'Fidelity buys depth, not size: D₉₉ ∝ 1/ε, so a tenfold smaller gate error buys tenfold more usable depth, while the repetition count for a fixed depth grows exponentially with εD — deep circuits on noisy gates are hopeless, not merely slow.',
      'Preparation, gates and readout are three separate error budgets and the smallest sets the ceiling: even a perfect circuit reports the right outcome only with probability |α|², so the total success is P_circuit × P(readout correct).'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
