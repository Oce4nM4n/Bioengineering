/* BIO4 — Methane one-box budget: C_ss = E·τ, C(t) = C_ss + (C_0 − C_ss)·exp(−t/τ). */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'methane-one-box-budget-calculator',
    name: 'Methane one-box budget',
    topic: 'Biogeochemical cycles',
    topicIds: ['agriculture-and-planetary-cycles'],
    description:
      'One-box model for atmospheric methane: dC/dt = E − C/τ, steady state C_ss = E·τ, and time evolution C(t) = C_ss + (C_0 − C_ss)·exp(−t/τ). Solves for emissions, lifetime, steady-state concentration, or concentration at a given time.',
    variables: {
      E: { label: 'Emissions rate', unit: '', display: '', symbol: 'E', desc: 'Methane emissions rate (amount per unit time).', positive: true },
      tau: { label: 'Atmospheric lifetime', unit: '', display: '', symbol: 'τ', desc: 'Methane atmospheric lifetime (removal time constant).', positive: true },
      C_ss: { label: 'Steady-state concentration', unit: '', display: '', symbol: 'C_ss', desc: 'Equilibrium concentration where emissions balance removal: C_ss = E·τ.', positive: true },
      C_0: { label: 'Initial concentration', unit: '', display: '', symbol: 'C_0', desc: 'Concentration at time t = 0.', positive: true },
      C: { label: 'Concentration at time t', unit: '', display: '', symbol: 'C(t)', desc: 'Concentration after time t has elapsed.', positive: true },
      t: { label: 'Time', unit: '', display: '', symbol: 't', desc: 'Elapsed time since the initial concentration C_0.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'C_ss = E*tau', label: 'Steady-state concentration', note: 'C_ss = E·τ.' },
      { expr: 'C = C_ss + (C_0 - C_ss)*exp(-t/tau)', label: 'Concentration over time', note: 'C(t) = C_ss + (C_0 − C_ss)·exp(−t/τ).' }
    ],
    defaultTarget: 'C_ss',
    examples: [
      {
        title: 'Steady-state concentration',
        inputs: { E: 10, tau: 10 },
        target: 'C_ss',
        note: 'C_ss = 10 × 10 = 100.'
      },
      {
        title: 'Concentration after time',
        inputs: { C_ss: 100, C_0: 50, tau: 10, t: 5 },
        target: 'C',
        note: 'C = 100 + (50 − 100)·exp(−5/10) = 100 − 50·exp(−0.5) ≈ 69.7.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> In a one-box model, methane is added at rate E and removed proportionally to its concentration with time constant τ: dC/dt = E − C/τ. At steady state, dC/dt = 0, so C_ss = E·τ. Starting from C_0, the concentration relaxes exponentially toward C_ss: C(t) = C_ss + (C_0 − C_ss)·e^(−t/τ).</p><p><strong>Worked numbers.</strong> E = 10, τ = 10 gives C_ss = 100. From C_0 = 50 with τ = 10, after t = 5: C = 100 + (50 − 100)·e^(−0.5) = 100 − 30.3 ≈ 69.7.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
