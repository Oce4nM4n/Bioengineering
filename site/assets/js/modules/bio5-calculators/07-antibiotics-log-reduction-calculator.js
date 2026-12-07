/* BIO5 — Antibiotics log reduction: R = log₁₀(N₀/N(t)) = kt, N(t) = N₀·10^(−kt). */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'antibiotics-log-reduction-calculator',
    name: 'Antibiotic log reduction',
    topic: 'Antimicrobial efficacy',
    topicIds: ['antibiotics-and-resistance'],
    description:
      'Computes the log reduction R = log₁₀(N₀/N(t)) = kt and the survivor count N(t) = N₀·10^(−kt) after antibiotic exposure. Solves for log reduction, initial count, survivor count, rate constant, or time.',
    variables: {
      R: { label: 'Log reduction', unit: '', display: '', symbol: 'R', desc: 'Log₁₀ reduction in viable count (R = 1 means 90% killed).', positive: true },
      N_0: { label: 'Initial viable count', unit: '', display: '', symbol: 'N₀', desc: 'Initial number of viable cells before treatment.', positive: true },
      N_t: { label: 'Survivor count at time t', unit: '', display: '', symbol: 'N(t)', desc: 'Number of viable cells remaining after time t.', positive: true },
      k: { label: 'Kill rate constant', unit: '', display: '', symbol: 'k', desc: 'First-order kill rate constant (log₁₀ reduction per unit time).', positive: true },
      t: { label: 'Exposure time', unit: '', display: '', symbol: 't', desc: 'Duration of antibiotic exposure.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'R = log10(N_0/N_t)', label: 'Log reduction', note: 'R = log₁₀(N₀/N(t)).' },
      { expr: 'R = k*t', label: 'Log reduction from rate and time', note: 'R = kt.' },
      { expr: 'N_t = N_0*10^(-k*t)', label: 'Survivor count', note: 'N(t) = N₀·10^(−kt).' }
    ],
    defaultTarget: 'R',
    examples: [
      {
        title: 'Log reduction from counts',
        inputs: { N_0: 1e8, N_t: 1e5 },
        target: 'R',
        note: 'R = log₁₀(10⁸/10⁵) = log₁₀(10³) = 3 (a 3-log, or 99.9%, reduction).'
      },
      {
        title: 'Survivors from rate and time',
        inputs: { N_0: 1e8, k: 2, t: 1.5 },
        target: 'N_t',
        note: 'N(t) = 10⁸ × 10^(−2×1.5) = 10⁸ × 10^(−3) = 10⁵ survivors.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Antimicrobial killing is often first-order on a log₁₀ scale: each unit of time reduces the count by a factor 10^k. The log reduction is R = log₁₀(N₀/N(t)) = kt, equivalently N(t) = N₀·10^(−kt). R = 1 means a 90% reduction (1-log), R = 3 means 99.9% (3-log), R = 6 means 99.9999% (6-log).</p><p><strong>Worked numbers.</strong> N₀ = 10⁸, N(t) = 10⁵ gives R = log₁₀(10³) = 3. With k = 2 per unit time and t = 1.5: N(t) = 10⁸ × 10^(−3) = 10⁵.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
