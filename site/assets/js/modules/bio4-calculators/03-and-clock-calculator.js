/* 03-and-clock-calculator.js — global (Needleman–Wunsch) alignment and the
 * amino-acid molecular clock: % difference between two aligned sequences and
 * the time since they diverged.
 */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'alignment-and-clock-calculator',
    name: 'Alignment and molecular clock calculator',
    topic: 'Molecular phylogenetics',
    topicIds: ['molecular-phylogenetics'],
    description:
      'Turns a Needleman–Wunsch alignment into a distance and a date. Give the traceback counts of two aligned sequences (identical, mismatched, gap columns), the alignment scores and the clock rate of the protein; the calculator returns the alignment score, the % amino-acid change, the time since divergence, and what the clock predicts for that rate and time.',
    variables: {
      n_a: { label: 'Residues in sequence a', unit: '', display: '', symbol: 'n_a', desc: 'Number of residues in the first sequence.', positive: true, min: 1, integer: true },
      n_b: { label: 'Residues in sequence b', unit: '', display: '', symbol: 'n_b', desc: 'Number of residues in the second sequence.', positive: true, min: 1, integer: true },
      n_match: { label: 'Identical columns', unit: '', display: '', symbol: 'n_match', desc: 'Columns where aᵢ = bⱼ.', min: 0, integer: true },
      n_mismatch: { label: 'Mismatched columns', unit: '', display: '', symbol: 'n_mis', desc: 'Columns where the two residues differ.', min: 0, integer: true },
      n_gap: { label: 'Gap columns', unit: '', display: '', symbol: 'n_gap', desc: 'Columns with a gap on one side only.', min: 0, integer: true },
      n_aligned: { label: 'Aligned columns', unit: '', display: '', symbol: 'n_aligned', desc: 'Length of the alignment, gaps included.', positive: true, min: 1, integer: true },
      match: { label: 'Match score', unit: '', display: '', symbol: 's', desc: 'Score for an identical column (usually +1).' },
      mismatch: { label: 'Mismatch score', unit: '', display: '', symbol: 's', desc: 'Score for a mismatched column (usually −1).' },
      gap: { label: 'Gap penalty', unit: '', display: '', symbol: 'g', desc: 'Score for a column with a gap (usually −1).' },
      S: { label: 'Best alignment score', unit: '', display: '', symbol: 'S', desc: 'Score of the optimal global alignment — cell Sᵢⱼ of the matrix.' },
      identity: { label: 'Sequence identity', unit: '', display: '', symbol: 'p', desc: 'Fraction of aligned columns that are identical.', min: 0, max: 1 },
      c: { label: 'Amino-acid change', unit: '%', display: '%', symbol: 'c', desc: 'Percentage of aligned columns that differ — the change actually observed.', min: 0, max: 100 },
      c_pred: { label: 'Change the clock predicts', unit: '%', display: '%', symbol: 'c_pred', desc: 'The % change a clock rate k predicts over t Myr; equal to the observed c when the clock fits the alignment.', min: 0, max: 100 },
      k: { label: 'Clock rate (% per Myr)', unit: '', display: '', symbol: 'k', desc: 'Rate of amino-acid change of the protein, % per Myr (0.05 = 0.05 %/Myr).', positive: true },
      t: { label: 'Time since divergence (Myr)', unit: '', display: '', symbol: 't', desc: 'Time since the two sequences split, in millions of years.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'n_a + n_b = 2*(n_match + n_mismatch) + n_gap', label: 'Residue bookkeeping', note: 'n_a + n_b = 2(n_match + n_mismatch) + n_gap — two residues per non-gap column, one per gap column.' },
      { expr: 'n_aligned = n_match + n_mismatch + n_gap', label: 'Aligned columns', note: 'n_aligned = n_match + n_mismatch + n_gap' },
      { expr: 'S = match*n_match + mismatch*n_mismatch + gap*n_gap', label: 'Best alignment score', note: 'S = n_match·s_match + n_mismatch·s_mismatch + n_gap·g — the total the traceback accumulates.' },
      { expr: 'identity = n_match/n_aligned', label: 'Sequence identity', note: 'identity = n_match / n_aligned' },
      { expr: 'c = 100*(1 - identity)', label: 'Amino-acid change', note: 'c = 100(1 − identity)' },
      { expr: 'c_pred = k*t', label: 'Change the clock predicts', note: 'c_pred = k·t — what the rate says you should see, which is the same as the observed c when the clock fits the alignment.' },
      { expr: 't = c/k', label: 'Divergence time from the clock rate', note: 't = c / k' },
      { expr: 'k = c/t', label: 'Clock rate from the divergence time', note: 'k = c / t' }
    ],
    defaultTarget: 't',
    examples: [
      {
        title: 'Calibrate a new protein clock: 32 % change at a dated 800 Myr split',
        inputs: { n_a: 100, n_b: 100, n_match: 68, n_mismatch: 32, n_gap: 0, match: 1, mismatch: -1, gap: -1, t: 800 },
        target: 'k',
        note: '68 of the 100 aligned columns are identical, so 32 % of the residues differ. A pair independently dated to 800 Myr therefore fixes the rate of that protein at k = 32/800 = 0.040 %/Myr — the clock belongs to the protein being compared.'
      },
      {
        title: 'Exercise alignment — ACGT vs. AGT',
        inputs: { n_a: 4, n_b: 3, n_match: 3, n_mismatch: 0, n_gap: 1, match: 1, mismatch: -1, gap: -1, k: 0.05 },
        target: 't',
        note: 'Needleman–Wunsch with match +1, mismatch −1, gap −1 returns ACGT / A−GT: three matches, one gap, score 3(1) + 1(−1) = 2. Identity 3/4 = 0.75, so 25 % change; at k = 0.05 %/Myr the split dates to 500 Myr.'
      },
      {
        title: 'Same alignment, fibrinopeptide clock rate',
        inputs: { n_a: 4, n_b: 3, n_match: 3, n_mismatch: 0, n_gap: 1, match: 1, mismatch: -1, gap: -1, k: 0.5 },
        target: 't',
        note: 'Fibrinopeptides are unconstrained terminal peptides and change about ten times faster than cytochrome c, so the same 25 % difference dates to 25/0.5 = 50 Myr instead of 500 Myr.'
      },
      {
        title: 'How different are the two sequences? (% change)',
        inputs: { n_a: 104, n_b: 104, n_match: 78, n_mismatch: 26, n_gap: 0, match: 1, mismatch: -1, gap: -1 },
        target: 'c',
        note: 'No clock rate needed for a distance: 78 of 104 aligned columns are identical, so 25 % of the residues differ.'
      },
      {
        title: 'How much change does the clock predict?',
        inputs: { k: 0.05, t: 800 },
        target: 'c_pred',
        note: 'A cytochrome c rate of 0.05 %/Myr over 800 Myr predicts 40 % change. Compare it with the c you read off an alignment: the two are the same quantity only when the clock fits the data, and the difference between them is the clock\'s error.'
      }
    ],
    notes:
      '<p><strong>Why Needleman–Wunsch.</strong> The matrix scores every prefix of the two sequences, \\(S_{ij} = \\max(S_{i-1,j-1} + s(a_i,b_j),\\ S_{i-1,j} + g,\\ S_{i,j-1} + g)\\), with \\(S_{00} = 0\\), \\(S_{i0} = i g\\), \\(S_{0j} = j g\\) and \\(s\\) the match score when \\(a_i = b_j\\), the mismatch score otherwise. Tracing back from the bottom-right cell \\(S_{nn}\\) reads out the optimal alignment, and the score that traceback accumulates is exactly \\(S = n_{match} s_{match} + n_{mismatch} s_{mismatch} + n_{gap} g\\), the sum evaluated here. The recursion cannot be solved algebraically, so fill the matrix in by hand and enter the three traceback counts.</p>' +
      '<p><strong>Identity and % change.</strong> \\(identity = n_{match}/n_{aligned}\\) and \\(c = 100(1 - identity)\\). A gap column counts as a difference, because one sequence has no residue there — which is why the denominator is the alignment length, not the length of the shorter sequence.</p>' +
      '<p><strong>The molecular clock.</strong> A protein whose sequence changes at a rate \\(k\\) accumulates \\(c = k t\\) percent change in \\(t\\) million years, so \\(t = c/k\\) and \\(k = c/t\\). The calculator keeps the two apart on purpose: \\(c\\) is the change you <i>measured</i> from the alignment, \\(c_{pred} = k t\\) is the change the rate says you <i>should</i> see over that time. They are the same number only when the clock fits the alignment, and the gap between them is the clock\'s error. The rate belongs to the protein, not the species: cytochrome c is functionally constrained and conserved (\\(k \\approx 0.05\\) %/Myr on this course), fibrinopeptides are unconstrained terminal peptides and change about ten times faster (\\(k \\approx 0.5\\) %/Myr), globins lie between.</p>' +
      '<p><strong>Check the arithmetic.</strong> ACGT vs. AGT: the optimal alignment is ACGT / A−GT with three matches, one gap, four columns and score \\(3(1) + 1(-1) = 2\\). Identity is \\(3/4 = 0.75\\), so \\(c = 25\\) %. At \\(k = 0.05\\) %/Myr, \\(t = 25/0.05 = 500\\) Myr; at the fibrinopeptide rate, \\(25/0.5 = 50\\) Myr. Calibrating a new clock: a pair dated to 800 Myr with 32 % change gives \\(k = 32/800 = 0.040\\) %/Myr, and the same rate dates a 120 % difference to \\(120/0.040 = 3000\\) Myr; read on the cytochrome c line (0.05 %/Myr) that same 120 % would come out at 2400 Myr, 600 Myr too young.</p>' +
      '<p><strong>Where the model stops being true.</strong> (i) The clock is linear with a constant rate, but real proteins vary in rate across sites and over time, and positive selection can speed up a stretch of sequence. (ii) Repeated substitutions at one site are invisible, so past saturation the observed difference underestimates the age: trustworthy over tens to a few hundred Myr for fast-changing proteins, not over billions of years. (iii) The rate must come from the same protein, and ideally the same taxon pair; there is no universal rate. (iv) The alignment depends on the scoring matrix and the gap penalty — change them and the optimal alignment, hence the number of identical columns, can change. (v) A pairwise comparison gives a distance and a date, not a tree.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
