/* BIO5 — Shannon diversity: H = −Σp_i·ln p_i. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'shannon-diversity-calculator',
    name: 'Shannon diversity',
    topic: 'Microbial ecology',
    topicIds: ['microbial-planet'],
    description:
      'Computes the Shannon diversity index H = −Σp_i·ln p_i for up to four species with proportions p_i. Solves for diversity from proportions (proportions must sum to 1).',
    variables: {
      H: { label: 'Shannon diversity index', unit: '', display: '', symbol: 'H', desc: 'Shannon diversity index; higher means more diverse.', positive: true },
      p1: { label: 'Proportion of species 1', unit: '', display: '', symbol: 'p₁', desc: 'Proportion (relative abundance) of species 1.', positive: true, min: 0, max: 1 },
      p2: { label: 'Proportion of species 2', unit: '', display: '', symbol: 'p₂', desc: 'Proportion of species 2.', positive: true, min: 0, max: 1 },
      p3: { label: 'Proportion of species 3', unit: '', display: '', symbol: 'p₃', desc: 'Proportion of species 3.', positive: true, min: 0, max: 1 },
      p4: { label: 'Proportion of species 4', unit: '', display: '', symbol: 'p₄', desc: 'Proportion of species 4.', positive: true, min: 0, max: 1 }
    },
    constants: {},
    equations: [
      { expr: 'H = -(p1*ln(p1) + p2*ln(p2) + p3*ln(p3) + p4*ln(p4))', label: 'Shannon diversity', note: 'H = −Σp_i·ln p_i (terms with p_i = 0 contribute 0).' }
    ],
    defaultTarget: 'H',
    examples: [
      {
        title: 'Diversity from four proportions',
        inputs: { p1: 0.4, p2: 0.3, p3: 0.2, p4: 0.1 },
        target: 'H',
        note: 'H = −(0.4·ln0.4 + 0.3·ln0.3 + 0.2·ln0.2 + 0.1·ln0.1) ≈ 1.28 nats.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> The Shannon diversity index H = −Σp_i·ln p_i measures diversity from species proportions p_i. It is maximized when all species are equally abundant (H = ln(S) for S species) and is zero when only one species is present. Terms with p_i = 0 are defined to contribute 0 (lim_{p→0} p·ln p = 0).</p><p><strong>Worked numbers.</strong> p = (0.4, 0.3, 0.2, 0.1): H = −(0.4·ln0.4 + 0.3·ln0.3 + 0.2·ln0.2 + 0.1·ln0.1) ≈ −(−0.367 − 0.361 − 0.322 − 0.230) ≈ 1.28 nats.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
