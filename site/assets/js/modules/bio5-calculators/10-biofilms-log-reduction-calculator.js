/* BIO5 — Biofilm log reduction: Δ = log₁₀(N₀/N_t). */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'biofilms-log-reduction-calculator',
    name: 'Biofilm log reduction',
    topic: 'Biofilms',
    topicIds: ['biofilms'],
    description:
      'Computes the log reduction Δ = log₁₀(N₀/N_t) of a biofilm treatment, comparing initial viable count N₀ to surviving count N_t. Solves for log reduction, initial count, or survivor count.',
    variables: {
      delta: { label: 'Log reduction', unit: '', display: '', symbol: 'Δ', desc: 'Log₁₀ reduction in viable biofilm cells.', positive: true },
      N_0: { label: 'Initial viable count', unit: '', display: '', symbol: 'N₀', desc: 'Initial number of viable cells in the biofilm.', positive: true },
      N_t: { label: 'Survivor count', unit: '', display: '', symbol: 'N_t', desc: 'Number of viable cells remaining after treatment.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'delta = log10(N_0/N_t)', label: 'Biofilm log reduction', note: 'Δ = log₁₀(N₀/N_t).' }
    ],
    defaultTarget: 'delta',
    examples: [
      {
        title: 'Log reduction from counts',
        inputs: { N_0: 1e9, N_t: 1e6 },
        target: 'delta',
        note: 'Δ = log₁₀(10⁹/10⁶) = log₁₀(10³) = 3 (a 3-log reduction).'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Biofilm treatments are reported as log reductions: Δ = log₁₀(N₀/N_t), the base-10 logarithm of the ratio of initial to surviving viable cells. Δ = 1 means 90% killed, Δ = 3 means 99.9% killed, Δ = 5 means 99.999% killed.</p><p><strong>Worked numbers.</strong> N₀ = 10⁹, N_t = 10⁶: Δ = log₁₀(10³) = 3, a 3-log reduction (99.9% of biofilm cells killed).</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
