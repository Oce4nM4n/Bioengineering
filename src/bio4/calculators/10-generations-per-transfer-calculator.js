/* BIO4 — Generations per transfer: d = log₂(1/f), N = G/d. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'generations-per-transfer-calculator',
    name: 'Generations per transfer',
    topic: 'Microbial culture and serial transfer',
    topicIds: ['laboratory-evolution'],
    description:
      'Computes the number of generations d per serial transfer from the dilution fraction f, d = log₂(1/f), and the total number of generations N = G·d over G transfers. Solves for generations, dilution fraction, transfers, or total generations.',
    variables: {
      d: { label: 'Generations per transfer', unit: '', display: '', symbol: 'd', desc: 'Number of doublings (generations) between transfers.', positive: true },
      f: { label: 'Dilution fraction', unit: '', display: '', symbol: 'f', desc: 'Fraction of culture transferred to fresh medium each cycle (0 < f ≤ 1).', positive: true, min: 0, max: 1 },
      N: { label: 'Total generations', unit: '', display: '', symbol: 'N', desc: 'Total number of generations over all transfers.', positive: true },
      G: { label: 'Number of transfers', unit: '', display: '', symbol: 'G', desc: 'Number of serial transfer cycles.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'd = log2(1/f)', label: 'Generations per transfer', note: 'd = log₂(1/f).' },
      { expr: 'N = G*d', label: 'Total generations', note: 'N = G·d.' }
    ],
    defaultTarget: 'd',
    examples: [
      {
        title: 'Generations per 1:100 transfer',
        inputs: { f: 0.01 },
        target: 'd',
        note: 'd = log₂(1/0.01) = log₂(100) ≈ 6.64 generations per transfer.'
      },
      {
        title: 'Total generations over transfers',
        inputs: { G: 20, d: 6.64 },
        target: 'N',
        note: 'N = 20 × 6.64 ≈ 133 generations.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> In serial transfer, a fraction f of the culture is moved to fresh medium. The population grows by a factor 1/f between transfers, so the number of generations per transfer is d = log₂(1/f). Over G transfers, the total is N = G·d generations (each transfer contributes d generations).</p><p><strong>Worked numbers.</strong> A 1:100 transfer (f = 0.01) gives d = log₂(100) ≈ 6.64 generations per transfer. Over 20 transfers: N = 20 × 6.64 ≈ 133 generations.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
