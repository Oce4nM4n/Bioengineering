/* BIO2 — CRISPR guide specificity: probability a random site matches guide + PAM. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'crispr-specificity',
    name: 'CRISPR guide-target match probability',
    topic: 'DNA editing tools',
    topicIds: ['dna-editing-tools'],
    description:
      'Computes the probability that a random genome position carries both the guide-matching protospacer and the adjacent PAM: p_match = 4^-(n_g + n_PAM) = 2^(-2(n_g+n_PAM)). Also gives the expected number of perfect matches in a genome of length G and the guide length needed for a target probability.',
    variables: {
      p_match: { label: 'Probability of a perfect match', unit: '', display: '', symbol: 'p_match', desc: 'Chance a genome position is a protospacer-plus-PAM target.', positive: true, min: 0 },
      n_g: { label: 'Protospacer (guide) length', unit: '', display: '', symbol: 'n_g', desc: 'Bases the guide pairs with; 20 nt for SpCas9.', positive: true },
      n_PAM: { label: 'PAM length', unit: '', display: '', symbol: 'n_PAM', desc: 'PAM length; 2 for the NGG PAM of SpCas9.', positive: true },
      G: { label: 'Genome length', unit: 'bp', display: '', symbol: 'G', desc: 'Bases searched in the genome (haploid human ≈ 3 × 10⁹ bp).', positive: true },
      N_matches: { label: 'Expected perfect-match sites', unit: 'sites', display: '', symbol: 'N_matches', desc: 'Expected number of perfect protospacer+PAM sites in the genome, G·p_match.' }
    },
    constants: {},
    equations: [
      { expr: 'p_match = 4^(-(n_g+n_PAM))', label: 'Perfect-match probability', note: 'p_match = 4^-(n_g+n_PAM) = 2^(-2(n_g+n_PAM)).' },
      { expr: 'N_matches = G*p_match', label: 'Expected matches in a genome', note: 'N_matches = G·p_match; far below 1 means the intended target is essentially unique.' },
      { expr: 'n_g = ln(1/p_match)/ln(4) - n_PAM', label: 'Guide length for a target probability', note: 'Solve p_match = 4^-(n_g+n_PAM) for n_g.' },
      { expr: 'p_match = 2^(-2*(n_g+n_PAM))', label: 'Bits form of the probability', note: 'Each specified base contributes 2 bits; p_match = 2^(-2(n_g+n_PAM)).' }
    ],
    defaultTarget: 'p_match',
    examples: [
      {
        title: '20-nt guide + NGG PAM (n_PAM = 2), human genome G = 3×10⁹ bp',
        inputs: { n_g: 20, n_PAM: 2, G: 3e9 },
        target: 'N_matches',
        note: 'p_match = 4^-22 = 2^-44 ≈ 5.7×10^-14; expected matches = 3×10⁹ × 5.7×10^-14 ≈ 1.7×10^-4, essentially only the intended target.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Assuming a random genome where each base is independently A/T/G/C with probability 1/4, each specified position matches with probability 1/4. For n_g guide bases plus n_PAM PAM bases, all matching exactly, \\(p_{match} = (1/4)^{n_g+n_{PAM}} = 4^{-(n_g+n_{PAM})} = 2^{-2(n_g+n_{PAM})}\\). A 20-nt guide with an NGG PAM specifies 22 bases, giving \\(4^{-22} = 2^{-44} \\approx 5.7\\times10^{-14}\\) (lecture rounds to 6 × 10⁻¹⁴). Multiplied by genome length G, the expected number of perfect matches is usually far below 1, so the intended target is unique and off-targets come from tolerated mismatches rather than perfect matches.</p><p><strong>Worked numbers.</strong> Haploid human genome G = 3 × 10⁹ bp, 20-nt guide, NGG PAM (n_PAM = 2): 22 specified bases, \\(p_{match} = 4^{-22} \\approx 5.7\\times10^{-14}\\), expected matches \\(= 3\\times10^9 \\times 5.7\\times10^{-14} \\approx 1.7\\times10^{-4}\\) — far below one perfect site.</p><p><strong>Caveats.</strong> Real genomes are not random, and mismatches in the PAM-distal half are tolerated, so real specificity is worse than this ideal limit. Counting NGG as two arbitrary bases gives 4^-22; strictly only the first PAM base is random (G fixed), giving 4^-21. The PAM sits 3′ of the protospacer.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
