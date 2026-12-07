/* BIO2 — PCR exponential amplification N_n = N0 * (1+E)^n. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'pcr-copies',
    name: 'PCR exponential amplification',
    topic: 'PCR and sequencing',
    topicIds: ['pcr-sequencing'],
    description:
      'Computes how many copies of the target amplicon exist after n PCR cycles, N_n = N0·(1+E)^n, starting from N0 template duplexes at per-cycle efficiency E (E = 1 gives ideal doubling N_n = N0·2^n). Also solves for cycles n, starting copies N0, or efficiency E.',
    variables: {
      N_n: { label: 'Amplicon copies after n cycles', unit: 'molecules', display: '', symbol: 'N_n', desc: 'Number of target duplexes in the tube after n cycles.', positive: true },
      N_0: { label: 'Starting template copies', unit: 'molecules', display: '', symbol: 'N_0', desc: 'Number of target duplexes present at cycle 0.', positive: true },
      E: { label: 'PCR efficiency per cycle', unit: '', display: '', symbol: 'E', desc: 'Fraction of molecules copied each cycle; E = 1 is ideal doubling, real reactions run below it.', min: 0, max: 1 },
      n: { label: 'Number of PCR cycles', unit: '', display: '', symbol: 'n', desc: 'Number of denature/anneal/extend cycles; each multiplies the count by (1+E).', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'N_n = N_0*(1+E)^n', label: 'PCR amplification', note: 'N_n = N0·(1+E)^n; at E = 1 this is ideal doubling N_n = N0·2^n.' },
      { expr: 'n = ln(N_n/N_0)/ln(1+E)', label: 'Cycles needed to reach a copy number', note: 'n = ln(N_n/N0)/ln(1+E); at E = 1, n = log2(N_n/N0).' },
      { expr: 'N_0 = N_n/(1+E)^n', label: 'Starting copies needed', note: 'N_0 = N_n/(1+E)^n.' },
      { expr: 'E = (N_n/N_0)^(1/n) - 1', label: 'Per-cycle efficiency', note: 'E = (N_n/N_0)^(1/n) − 1, qPCR-style back-calculation.' }
    ],
    defaultTarget: 'N_n',
    examples: [
      {
        title: '1 template duplex, 30 cycles, E = 1 (ideal)',
        inputs: { N_0: 1, n: 30, E: 1 },
        target: 'N_n',
        note: 'N_30 = 1·2^30 = 1.0737×10⁹ copies, matching the ideal 30-cycle PCR figure.'
      },
      {
        title: 'Reach 10⁶ copies from 10 templates at E = 0.9',
        inputs: { N_0: 10, N_n: 1e6, E: 0.9 },
        target: 'n',
        note: 'n = ln(10⁵)/ln(1.9) ≈ 17.94, rounded up to 18 cycles, giving about 1.04×10⁶ copies.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Each PCR cycle copies every template present, so the count is multiplied by (1+E) every cycle: the parent duplex survives (the 1) and E new copies are added. After n cycles, \\(N_n = N_0(1+E)^n\\). At ideal efficiency E = 1 this is \\(N_n = N_0 2^n\\), so one duplex becomes 1, 2, 4, 8… and after 30 cycles about 1.07 × 10⁹ copies. PCR copies only the stretch between the two primers, and only while primers and dNTPs are not exhausted (before the plateau).</p><p><strong>Worked numbers.</strong> Starting from 1 duplex at E = 1 for 30 cycles: \\(N_{30} = 2^{30} = 1\,073\,741\,824 \\approx 1.07\\times10^9\\) copies. To reach 10⁶ copies from 10 templates at E = 0.9: \\(n = \\ln(10^6/10)/\\ln(1.9) = \\ln(10^5)/0.6419 \\approx 17.94\\), rounded up to 18 cycles (17 cycles give only 5.5 × 10⁵, short of the target).</p><p><strong>Caveats.</strong> Efficiency E is assumed constant across cycles and the reaction is not primer/dNTP-limited before the target is reached. Round n up to a whole cycle since a fraction of a cycle cannot be run. Real PCR at 90% efficiency gives about 5-fold fewer copies than the ideal after 30 cycles.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
