/* bio4 — mutation effect calculator: which codon and base slot a mutation
 * hits, how long the protein becomes, and whether an indel shifts the frame. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'mutation-effect-calculator',
    name: 'Mutation effect calculator',
    topic: 'Mutation and genetic code',
    topicIds: ['mutation-and-genetic-code'],
    description:
      'Locates a mutation at DNA position p in the genetic code: the codon and base slot it hits, the wild-type and mutant protein lengths, and whether an insertion or deletion shifts the reading frame. Use it to argue whether a change is silent, missense, nonsense or a frame shift.',
    variables: {
      p: { label: 'DNA position of the mutation', unit: '', display: '', symbol: 'p', desc: 'Position of the mutated base, counted from the first base of the start codon.', positive: true, integer: true },
      n_c: { label: 'Codon number hit', unit: '', display: '', symbol: 'n_c', desc: 'Which codon is hit; codon 1 is the first triplet.', positive: true, integer: true },
      b: { label: 'Base slot in the codon', unit: '', display: '', symbol: 'b', desc: 'Which base of the codon is hit: 1, 2 or 3.', positive: true, integer: true, min: 1, max: 3 },
      p_stop: { label: 'DNA position of the stop codon', unit: '', display: '', symbol: 'p_stop', desc: 'First base of the wild-type stop codon.', positive: true, integer: true },
      L: { label: 'Wild-type protein length', unit: '', display: '', symbol: 'L', desc: 'Amino acids made before the wild-type stop codon.', min: 0, integer: true },
      n_ins: { label: 'Bases inserted', unit: '', display: '', symbol: 'n_ins', desc: 'How many bases the mutation inserts.', min: 0, integer: true },
      n_del: { label: 'Bases deleted', unit: '', display: '', symbol: 'n_del', desc: 'How many bases the mutation deletes.', min: 0, integer: true },
      dn: { label: 'Net indel', unit: '', display: '', symbol: 'Δn', desc: 'Inserted minus deleted bases; a multiple of 3 keeps the reading frame.', integer: true },
      fs: { label: 'Frame-shift flag', unit: '', display: '', symbol: 'f', desc: '1 when Δn is not a multiple of 3, so every downstream codon is rewritten; 0 when the frame is kept.', min: 0, max: 1, integer: true },
      L_mut: { label: 'Residues before a stop at the hit codon', unit: '', display: '', symbol: 'L′', desc: 'If the change creates a stop codon at codon n_c, translation stops there and only n_c − 1 residues are made.', min: 0, integer: true }
    },
    constants: {},
    equations: [
      { expr: 'p = 3*(n_c - 1) + b', label: 'DNA position from codon and slot', note: 'p = 3(n_c − 1) + b' },
      { expr: 'n_c = ceil(p/3)', label: 'Codon number hit', note: 'n_c = ⌈p/3⌉' },
      { expr: 'b = p - 3*floor((p-1)/3)', label: 'Base slot in the codon', note: 'b = ((p − 1) mod 3) + 1' },
      { expr: 'p_stop = 3*L + 1', label: 'Stop codon start position', note: 'p_stop = 3L + 1' },
      { expr: 'L = floor((p_stop - 1)/3)', label: 'Wild-type protein length', note: 'L = ⌊(p_stop − 1)/3⌋' },
      { expr: 'dn = n_ins - n_del', label: 'Net indel', note: 'Δn = n_ins − n_del' },
      { expr: 'fs = ceil(dn/3) - floor(dn/3)', label: 'Frame-shift flag', note: '1 when Δn mod 3 ≠ 0' },
      { expr: 'L_mut = min(L, n_c - 1)', label: 'Residues before a stop at the hit codon', note: 'L′ = min(L, n_c − 1)' }
    ],
    defaultTarget: 'n_c',
    examples: [
      {
        title: 'C→T at DNA 1 — nonsense in codon 1',
        inputs: { p: 1, p_stop: 16, n_ins: 0, n_del: 0 },
        target: 'n_c',
        note: 'Stop codon at DNA 16–18 gives a wild-type protein of 5 aa. Position 1 is slot 1 of codon 1: n_c = 1, b = 1. If the substitution turns codon 1 into a stop, only n_c − 1 = 0 residues are made.'
      },
      {
        title: 'One-base insertion between bases 6 and 7 — frame shift',
        inputs: { p: 7, p_stop: 16, n_ins: 1, n_del: 0 },
        target: 'fs',
        note: 'Δn = 1 − 0 = 1 and 1 mod 3 ≠ 0, so the reading frame shifts at the insertion point and every downstream codon is rewritten. The first inserted base is DNA 7, slot 1 of codon 3.'
      },
      {
        title: 'Three-base deletion — frame kept',
        inputs: { p: 10, p_stop: 16, n_ins: 0, n_del: 3 },
        target: 'fs',
        note: 'Δn = −3, a multiple of 3, so the frame survives: only the codons spanning the deletion change. Position 10 is slot 1 of codon 4.'
      },
      {
        title: 'Point substitution in codon 5',
        inputs: { p: 13, p_stop: 16 },
        target: 'n_c',
        note: 'Position 13 is the first base of codon 5 (bases 13–15), the last sense codon before the stop at 16–18. Look both codons up in the genetic code to decide silent vs missense.'
      },
      {
        title: 'Wild-type gene: stop codon at DNA 16–18',
        inputs: { p: 16, p_stop: 16 },
        target: 'L',
        note: 'Bases 1–15 are five full codons, so the protein is five residues long; bases 16–18 are the stop, i.e. codon 6, slot 1.'
      },
      {
        title: 'Mutation at DNA position 11: which base of the codon?',
        inputs: { p: 11 },
        target: 'b',
        note: 'Bases 10–12 are codon 4, so position 11 is slot 2, the middle base, where a substitution almost always changes the amino acid.'
      },
      {
        title: 'Backwards: codon 6, slot 2',
        inputs: { n_c: 6, b: 2 },
        target: 'p',
        note: 'p = 3(6 − 1) + 2 = 17: the second base of the stop codon at 16–18.'
      },
      {
        title: 'One-base insertion: the net shift of the reading frame',
        inputs: { n_ins: 1, n_del: 0 },
        target: 'dn',
        note: 'Δn = 1 − 0 = 1, and 1 mod 3 = 1, so every downstream codon is read out of register; the protein is normally truncated at an earlier, different stop.'
      },
      {
        title: 'Three-base insertion: the frame survives',
        inputs: { n_ins: 3, n_del: 0 },
        target: 'dn',
        note: 'Δn = 3 and 3 mod 3 = 0, so only the codon holding the insertion changes and everything downstream is still read in the right register.'
      }
    ],
    notes:
      '<p><strong>Why the arithmetic works.</strong> The coding sequence is read in non-overlapping triplets, so bases 1–3 are codon 1, bases 4–6 are codon 2, and so on. A mutation at DNA position \\(p\\) therefore lands in codon \\(n_c = \\lceil p/3 \\rceil\\) and in slot \\(b = ((p-1) \\bmod 3) + 1\\) of that codon (slot 1 = first base). Conversely, slot \\(b\\) of codon \\(n_c\\) sits at \\(p = 3(n_c-1)+b\\). A stop codon always begins in slot 1 of its own triplet, so a stop at \\(p_{stop}\\) leaves \\(L = (p_{stop}-1)/3\\) residues before it.</p><p><strong>The worked numbers.</strong> A stop codon at DNA 16–18 gives \\(L = 15/3 = 5\\) residues. C→T at position 1: \\(n_c = \\lceil 1/3 \\rceil = 1\\), \\(b = 1\\), so the first base of codon 1 is hit; if that turns codon 1 into a stop, the ribosome stops at once and the mutant protein is \\(\\min(L, n_c-1) = 0\\) residues — a nonsense mutation. One base inserted between 6 and 7 gives \\(\\Delta n = 1\\); because 1 is not a multiple of 3 the frame shifts there and every downstream codon is rewritten (frame shift). Deleting three bases gives \\(\\Delta n = -3\\): the frame survives and only the codons spanning the deletion change.</p><p><strong>Where it stops being true.</strong> This is position bookkeeping, not a phenotype prediction. Silent, missense or nonsense depends on the actual codons, so look the wild-type and mutant codons up in the code table. Nonsense-mediated decay may destroy the protein altogether, and splicing can move a mutation into an exon or out of it. An indel inside a codon also changes the codon that straddles it, not only the ones downstream. The model assumes one reading frame starting at position 1, no introns, no alternative start codons and no suppressor tRNAs; and a somatic mutation matters only in the cell that carries it unless it is germ-line.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
