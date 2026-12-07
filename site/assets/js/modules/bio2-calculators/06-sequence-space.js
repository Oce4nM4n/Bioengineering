/* BIO2 — Size of the sequence space N = A^n. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'sequence-space',
    name: 'Size of the sequence space',
    topic: 'Genetic code',
    topicIds: ['genetic-code'],
    description:
      'Counts the number of distinct sequences of length n over an alphabet of A symbols: N = A^n. Covers DNA/RNA (A = 4, N = 4^n = 2^(2n) bits) and proteins (A = 20, N = 20^n), with n = log_A N read off a target sequence count.',
    variables: {
      N: { label: 'Number of distinct sequences', unit: '', display: '', symbol: 'N', desc: 'Size of the sequence space for length-n sequences over an A-symbol alphabet.', positive: true },
      A: { label: 'Alphabet size', unit: '', display: '', symbol: 'A', desc: 'Possible values per position: 4 for DNA or RNA bases, 20 for proteinogenic amino acids.', positive: true, min: 2 },
      n: { label: 'Sequence length', unit: '', display: '', symbol: 'n', desc: 'Number of positions in the sequence (nucleotides or amino acids).', positive: true },
      N_DNA: { label: 'Distinct DNA/RNA sequences', unit: '', display: '', symbol: 'N_{DNA}', desc: 'Sequence space for DNA/RNA of length n: 4^n = 2^(2n), i.e. 2 bits per nucleotide.' },
      N_protein: { label: 'Distinct amino-acid sequences', unit: '', display: '', symbol: 'N_{protein}', desc: 'Sequence space for peptides of length n: 20^n = 2^(4.32n).' }
    },
    constants: {},
    equations: [
      { expr: 'N = A^n', label: 'Sequence space size', note: 'N = A^n: A independent choices at each of n positions.' },
      { expr: 'N_DNA = 4^n', label: 'DNA/RNA sequence space', note: 'N_DNA = 4^n = 2^(2n), 2 bits per nucleotide.' },
      { expr: 'N_protein = 20^n', label: 'Protein sequence space', note: 'N_protein = 20^n = 2^(4.32n), growing faster per position than DNA.' },
      { expr: 'n = log(N)/log(A)', label: 'Sequence length from a target count', note: 'n = log_A N, base-independent as a ratio of logs.' }
    ],
    defaultTarget: 'N',
    examples: [
      {
        title: 'Order DNA length 3, amino acid length 2, DNA length 5, amino acid length 4',
        inputs: { A: 4, n: 3 },
        target: 'N',
        note: 'DNA length 3: 4^3 = 64; amino acid length 2: 20^2 = 400; DNA length 5: 4^5 = 1024; amino acid length 4: 20^4 = 160000. Ordered: 64 < 400 < 1024 < 160000.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Each position is independent and can take any of A values, so the sequence space is exactly A^n. Position and order matter (TAT and TTA are different), and the alphabet is the same at every position. For DNA or RNA, A = 4 giving N_DNA = 4^n = 2^(2n), i.e. 2 bits per nucleotide. For proteins, A = 20 giving N_protein = 20^n = 2^(4.32n), so protein sequence space grows faster per position than DNA space.</p><p><strong>Worked numbers.</strong> DNA length 3 = 4^3 = 64; amino acid length 2 = 20^2 = 400; DNA length 5 = 4^5 = 1024; amino acid length 4 = 20^4 = 160000. Ordered smallest to largest: 64 < 400 < 1024 < 160000, i.e. DNA length 3 < amino acid length 2 < DNA length 5 < amino acid length 4.</p><p><strong>Caveats.</strong> Compare by size not by length alone: the amino acid alphabet is 5× larger per position. Use base-2 logs for bits; log10 gives digits, not bits. The formula counts one sequence at a time; double-stranded DNA or both reading directions need an extra factor.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
