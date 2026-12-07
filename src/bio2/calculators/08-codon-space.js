/* BIO2 — Size of the genetic code and minimum codon length N_codons = A^k. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'codon-space',
    name: 'Size of the genetic code and minimum codon length',
    topic: 'Genetic code',
    topicIds: ['genetic-code'],
    description:
      'Gives how many codons a code of length k over an A-base alphabet contains (N_codons = A^k) and the minimum codon length k_min = ceil(log_A N_aa) needed to name N_aa amino acids. The standard triplet code gives 4^3 = 64 codons for 21 required meanings (20 amino acids + stop).',
    variables: {
      N_codons: { label: 'Number of distinct codons', unit: '', display: '', symbol: 'N_{codons}', desc: 'Size of the code before degeneracy; 64 for the standard triplet code.', positive: true },
      A: { label: 'Alphabet size', unit: '', display: '', symbol: 'A', desc: 'Distinct bases at each codon position: 4 for RNA/DNA, 2 for a two-base alternative code.', positive: true, min: 2 },
      k: { label: 'Codon length', unit: '', display: '', symbol: 'k', desc: 'Number of bases read per codon; 3 in the standard code.', positive: true },
      N_aa: { label: 'Number of meanings to carry', unit: '', display: '', symbol: 'N_{aa}', desc: 'Distinct symbols to distinguish: 20 amino acids plus 1 stop = 21.', positive: true },
      k_min: { label: 'Minimum codon length', unit: '', display: '', symbol: 'k_{min}', desc: 'Smallest integer k with A^k >= N_aa (the ceiling rounds the logarithm up).', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'N_codons = A^k', label: 'Size of the genetic code', note: 'N_codons = A^k; for A = 4, k = 3 this is 4^3 = 64.' },
      { expr: 'k = log(N_codons)/log(A)', label: 'Codon length from code size', note: 'k = log_A N_codons, base-independent as a ratio of logs.' },
      { expr: 'k_min = ceil(log(N_aa)/log(A))', label: 'Minimum codon length', note: 'k_min = ceil(log_A N_aa); e.g. A = 2, N_aa = 20 gives ceil(log2 20) = ceil(4.32) = 5.' }
    ],
    defaultTarget: 'N_codons',
    examples: [
      {
        title: 'Two-base alphabet encoding 20 amino acids',
        inputs: { A: 2, N_aa: 20 },
        target: 'k_min',
        note: '2^4 = 16 < 20, 2^5 = 32 >= 20, so k_min = ceil(log2 20) = ceil(4.32) = 5 bases per codon; the code contains 2^5 = 32 codons.'
      },
      {
        title: 'Standard triplet code',
        inputs: { A: 4, k: 3 },
        target: 'N_codons',
        note: 'N_codons = 4^3 = 64 codons, 61 of them sense codons for 20 amino acids plus 3 stops; the rest are degenerate synonyms.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Each codon position is independent and every one of the A bases is equally likely, so the code space is exactly A^k. The code must distinguish every symbol it names, so A^k >= N_aa; the minimum length is the smallest integer k satisfying this, \\(k_{min} = \\lceil \\log_A N_{aa} \\rceil\\\). Degeneracy is allowed: several codons may carry one meaning, but no codon carries two meanings.</p><p><strong>Worked numbers.</strong> A two-base code for 20 amino acids: 2^4 = 16 < 20, 2^5 = 32 >= 20, so k_min = ceil(log2 20) = ceil(4.32) = 5 bases, giving 32 codons with 12 spare slots. The standard triplet code over four RNA bases gives 4^3 = 64 codons for 21 required meanings (20 amino acids + stop), leaving degeneracy.</p><p><strong>Caveats.</strong> Round the logarithm up (k = 4 for 20 amino acids on 2 bases gives only 16 codes, too few). The stop signal counts as a required meaning (21, not 20). Confusing degenerate with ambiguous: many codons may code for one amino acid, but no codon codes for two.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
