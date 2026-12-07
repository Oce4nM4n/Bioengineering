/* 01-codon.js — sequence space, codon capacity and the information content of DNA and peptides. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'seqspace-codon',
    name: 'Sequence space & codon calculator',
    topic: 'Genetic code',
    topicIds: ['genetic-code', 'central-dogma'],
    description:
      'How many distinct DNA sequences encode a peptide, how long a codon must be before N_aa meanings can be told apart, and how many bits a stretch of DNA carries.',
    variables: {
      A: { label: 'Alphabet size', unit: '', symbol: 'A', desc: '4 for DNA, 20 for amino acids, 2 for a two-base code.', positive: true, integer: true, min: 2, max: 64 },
      n: { label: 'Sequence length', unit: '', symbol: 'n', desc: 'Length in nucleotides.', positive: true, integer: true, min: 1 },
      k: { label: 'Codon length', unit: '', symbol: 'k', desc: 'Nucleotides per codon.', positive: true, integer: true, min: 1, max: 6 },
      N: { label: 'Distinct sequences', unit: '', symbol: 'N', desc: 'Different sequences of length n.', positive: true },
      N_aa: { label: 'Meanings to encode', unit: '', symbol: 'N_aa', desc: 'Meanings the code must distinguish.', positive: true, integer: true, min: 1 },
      N_codons: { label: 'Possible codons', unit: '', symbol: 'N_codons', desc: 'All codons of length k.', positive: true, integer: true },
      k_min: { label: 'Minimum codon length', unit: '', symbol: 'k_min', desc: 'Shortest code that distinguishes N_aa meanings.', positive: true, integer: true, min: 1 },
      N_sense: { label: 'Sense codons', unit: '', symbol: 'N_sense', desc: 'Codons left for amino acids.', positive: true, integer: true },
      L: { label: 'Peptide length', unit: '', symbol: 'L', desc: 'Number of residues in the peptide.', positive: true, integer: true, min: 1 },
      g: { label: 'Degeneracy per residue', unit: '', symbol: 'g', desc: 'Codons per residue: G = product of g_i, g = G^(1/L).', positive: true, min: 1 },
      G: { label: 'Codon combinations', unit: '', symbol: 'G', desc: 'Product of the per-residue degeneracies g_i.', positive: true, integer: true, min: 1 },
      N_DNA: { label: 'Distinct DNA sequences', unit: '', symbol: 'N_DNA', desc: 'DNA molecules that encode this peptide.', positive: true, integer: true },
      I: { label: 'Information content', unit: 'bit', display: 'byte', symbol: 'I', desc: 'Shannon information, in bits (shown in bytes).', positive: true }
    },
    constants: { N_stop: 3, g_stop: 3 },
    equations: [
      { expr: 'N = A^n', label: 'Sequence space' },
      { expr: 'N = exp(n*ln(A))', label: 'Sequence space (log)' },
      { expr: 'n = ln(N)/ln(A)', label: 'Length for N sequences', note: 'n = log_A N.' },
      { expr: 'N_codons = A^k', label: 'Possible codons' },
      { expr: 'N_codons = exp(k*ln(A))', label: 'Possible codons (log)' },
      { expr: 'k = ln(N_codons)/ln(A)', label: 'Codon length', note: 'k = log_A N_codons.' },
      { expr: 'N_sense = A^k - N_stop', label: 'Sense codons available' },
      { expr: 'N_sense = exp(k*ln(A)) - N_stop', label: 'Sense codons (log)' },
      { expr: 'k_min = ceil(ln(N_aa)/ln(A))', label: 'Minimum codon length', note: 'k_min = ceil(log_A N_aa).' },
      { expr: 'G = g^L', label: 'Codon combinations', note: 'G = product of g_i; uniform degeneracy G = g^L.' },
      { expr: 'L = ln(G)/ln(g)', label: 'Peptide length', note: 'L = log_g G.' },
      { expr: 'g = exp(ln(G)/L)', label: 'Mean degeneracy', note: 'g = G^(1/L).' },
      { expr: 'N_DNA = G*g_stop', label: 'DNA sequences encoding the peptide', note: 'N_DNA = (product of g_i) g_stop.' },
      { expr: 'I = n*log2(A)', label: 'Information content', note: 'I = n log2(A) bits.' }
    ],
    defaultTarget: 'N_DNA',
    examples: [
      {
        title: 'Peptide MVRVAINGFG* — how many DNA molecules encode it?',
        inputs: { A: 4, k: 3, N_aa: 20, L: 10, G: 73728 },
        target: 'N_DNA',
        note: 'Degeneracies 1, 4, 6, 4, 4, 3, 2, 4, 2, 4 give G = 73 728 strings, times 3 stops.'
      },
      {
        title: 'A two-base code for 20 amino acids',
        inputs: { A: 2, N_aa: 20 },
        target: 'k_min',
        note: 'A = 2: ceil(log2 20) = 5, since 2^5 = 32 >= 20.'
      },
      {
        title: 'How many sequences can a 20-nt oligonucleotide have?',
        inputs: { A: 4, n: 20 },
        target: 'N',
        note: '4^20 = 1 099 511 627 776 different 20-mers.'
      },
      {
        title: 'How much information is 1000 nucleotides?',
        inputs: { A: 4, n: 1000 },
        target: 'I',
        note: 'Two bits per nucleotide over DNA, so 2000 bits = 250 bytes.'
      }
    ],
    notes:
      '<p><strong>Counting.</strong> Each position takes any of <em>A</em> symbols independently, so <em>n</em> positions give \\(N = A^n\\) sequences, <em>k</em> positions give \\(A^k\\) codons, and each position carries \\(\\log_2 A\\) bits: \\(I = n \\log_2 A\\).</p>' +
      '<p><strong>The peptide.</strong> The code is degenerate: each amino acid has \\(g_i\\) synonymous codons (Arg, Leu, Ser 6; Met, Trp 1; rest 2 to 4). The peptide is spelled by \\(\\prod_i g_i\\) codon strings and any of the \\(g_{\\mathrm{stop}}\\) stops can follow, so \\(N_{\\mathrm{DNA}} = (\\prod_i g_i)\\, g_{\\mathrm{stop}}\\). For MVRVAINGFG* the degeneracies are 1, 4, 6, 4, 4, 3, 2, 4, 2, 4: \\(\\prod_i g_i = 73\\,728\\) and \\(N_{\\mathrm{DNA}} = 73\\,728 \\times 3 = 221\\,184\\).</p>' +
      '<p><strong>How short a code?</strong> \\(k\\) bases give \\(A^k\\) words, so \\(A^k \\ge N_{\\mathrm{aa}}\\) means \\(k_{\\min} = \\lceil \\log_A N_{\\mathrm{aa}} \\rceil\\). For 20 amino acids in a two-base code \\(\\lceil \\log_2 20 \\rceil = 5\\) because \\(2^5 = 32 \\ge 20\\) — only 32 words, which is why the standard code spends 3 bases (64 codons, 61 sense).</p>' +
      '<p><strong>How big?</strong> 1000 nt of DNA give \\(N = 4^{1000} \\approx 1.15 \\times 10^{602}\\) sequences and \\(I = 1000 \\times \\log_2 4 = 2000\\) bits = 250 bytes. Even the 3.1 billion bases of the human genome is only \\(2^{3.1 \\times 10^9}\\) sequences: finding the right one is a search problem, not a counting problem. The model assumes equally likely, independent positions; real genomes are not uniform, and a real gene is one sequence picked by selection, not a uniform draw.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
