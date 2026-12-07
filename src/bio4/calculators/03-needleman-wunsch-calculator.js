/* 03-needleman-wunsch-calculator.js — the Needleman–Wunsch score matrix itself:
   one cell at a time (diagonal, up or left), and the distance and date that
   follow from the traceback counts. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'needleman-wunsch-calculator',
    name: 'Needleman–Wunsch matrix calculator',
    topic: 'Molecular phylogenetics',
    topicIds: ['molecular-phylogenetics'],
    description:
      'Scores a Needleman–Wunsch alignment of two sequences and turns the resulting amino-acid change into a divergence time. Use it to check the score of an optimal alignment, the percentage of change it implies, and how long ago two proteins split for a given clock rate.',
    variables: {
      match: { label: 'Match score', unit: '', symbol: 's_match', desc: 'Score for identical aligned residues (+1).' },
      mismatch: { label: 'Mismatch score', unit: '', symbol: 's_mismatch', desc: 'Score for differing aligned residues (-1).' },
      g: { label: 'Gap penalty', unit: '', symbol: 'g', desc: 'Charge per gap column (-1).' },
      s_ij: { label: 'Substitution score s(a_i,b_j)', unit: '', symbol: 's', desc: 'Score of the aligned pair at that cell: match or mismatch.' },
      S_diag: { label: 'Diagonal neighbour S(i-1,j-1)', unit: '', symbol: 'S(i-1,j-1)', desc: 'Score of the cell diagonally up-left.' },
      S_up: { label: 'Upper neighbour S(i-1,j)', unit: '', symbol: 'S(i-1,j)', desc: 'Score of the cell above.' },
      S_left: { label: 'Left neighbour S(i,j-1)', unit: '', symbol: 'S(i,j-1)', desc: 'Score of the cell to the left.' },
      diag_cand: { label: 'Diagonal candidate', unit: '', symbol: 'S(i-1,j-1)+s', desc: 'Pair the two residues.' },
      up_cand: { label: 'Upper candidate', unit: '', symbol: 'S(i-1,j)+g', desc: 'Gap in the left sequence.' },
      left_cand: { label: 'Left candidate', unit: '', symbol: 'S(i,j-1)+g', desc: 'Gap in the top sequence.' },
      S_nm: { label: 'Best alignment score', unit: '', symbol: 'S_nm', desc: 'Score of the last cell: the optimal alignment score.' },
      n_match: { label: 'Identical columns', unit: '', symbol: 'n_match', desc: 'Columns where the residues are identical.', integer: true, min: 0 },
      n_mismatch: { label: 'Mismatched columns', unit: '', symbol: 'n_mismatch', desc: 'Columns where they differ.', integer: true, min: 0 },
      n_gap: { label: 'Gap columns', unit: '', symbol: 'n_gap', desc: 'Columns containing a gap.', integer: true, min: 0 },
      n_aligned: { label: 'Aligned columns', unit: '', symbol: 'n_aligned', desc: 'Total columns, gaps included.', integer: true, min: 1, positive: true },
      S_align: { label: 'Score from the traceback', unit: '', symbol: 'S_align', desc: 'Same score summed column by column; must equal S_nm.' },
      identity: { label: 'Fraction of identical columns', unit: '', symbol: 'identity', desc: 'Share of aligned columns that are identical.', min: 0, max: 1 },
      c: { label: 'Amino-acid change', unit: '%', display: '%', symbol: 'c', desc: 'Per cent of aligned positions that differ.', min: 0, max: 100 },
      k: { label: 'Clock rate', unit: '', symbol: 'k', desc: 'Changes per 100 residues per Myr (%/Myr).', positive: true },
      t: { label: 'Time since divergence', unit: '', symbol: 't', desc: 'Divergence time in Myr.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'n_aligned = n_match + n_mismatch + n_gap', label: 'Number of columns', note: 'Every column is a matched pair, a mismatched pair or a gap.' },
      { expr: 'S_align = match*n_match + mismatch*n_mismatch + g*n_gap', label: 'Score from the traceback', note: 'Sum of the column scores of the alignment.' },
      { expr: 'diag_cand = S_diag + s_ij', label: 'Diagonal candidate', note: 'S(i-1,j-1) + s(a_i,b_j).' },
      { expr: 'up_cand = S_up + g', label: 'Upper candidate', note: 'S(i-1,j) + g.' },
      { expr: 'left_cand = S_left + g', label: 'Left candidate', note: 'S(i,j-1) + g.' },
      { expr: 'S_nm = max(max(diag_cand, up_cand), left_cand)', label: 'Best alignment score', note: 'S_ij = max(S(i-1,j-1) + s(a_i,b_j), S(i-1,j) + g, S(i,j-1) + g).' },
      { expr: 'identity = n_match/n_aligned', label: 'Fraction of identical columns', note: 'identity = n_match / n_aligned.' },
      { expr: 'c = 100*(1 - identity)', label: 'Amino-acid change', note: 'c = 100 * (1 - identity), in per cent.' },
      { expr: 'c = k*t', label: 'Molecular clock', note: 'c = k * t.' },
      { expr: 't = c/k', label: 'Time since divergence', note: 't = c / k.' },
      { expr: 'k = c/t', label: 'Clock rate', note: 'k = c / t.' }
    ],
    defaultTarget: 't',
    examples: [
      {
        title: 'ACGT versus AGT — optimal alignment ACGT / A-GT',
        inputs: { match: 1, mismatch: -1, g: -1, s_ij: 1, S_diag: 1, S_up: 0, S_left: 0, n_match: 3, n_mismatch: 0, n_gap: 1, k: 0.05 },
        target: 'c',
        note: 'Best score 2. Three identical columns out of four give identity = 0.75, so c = 25 %.'
      },
      {
        title: 'Cytochrome c clock — 500 Myr ago',
        inputs: { match: 1, mismatch: -1, g: -1, s_ij: 1, S_diag: 1, S_up: 0, S_left: 0, n_match: 3, n_mismatch: 0, n_gap: 1, k: 0.05 },
        target: 't',
        note: 'Same alignment, c = 25 %. Cytochrome c changes at about 0.05 %/Myr, so 25/0.05 = 500 Myr.'
      },
      {
        title: 'Fibrinopeptides — the same pair ten times younger',
        inputs: { match: 1, mismatch: -1, g: -1, s_ij: 1, S_diag: 1, S_up: 0, S_left: 0, n_match: 3, n_mismatch: 0, n_gap: 1, k: 0.5 },
        target: 't',
        note: 'A protein evolving ten times faster gives the same 25 % divergence in 25/0.5 = 50 Myr.'
      },
      {
        title: 'Alignment with mismatches — solve for the mismatch score',
        inputs: { match: 1, mismatch: -1, g: -1, s_ij: 1, S_diag: 1, S_up: 0, S_left: 0, n_match: 4, n_mismatch: 2, n_gap: 1, k: 0.05 },
        target: 'mismatch',
        note: 'Four matches (+4), two mismatches (2×mismatch) and one gap (−1) give S_align = 7 − 2·mismatch = 5, so mismatch = −1.'
      }
    ],
    notes:
      '<p><strong>Why the recurrence is right.</strong> \\(S_{ij}\\) is the best score for aligning the first \\(i\\) residues of the top sequence with the first \\(j\\) of the left one. The last position can only be a diagonal, an up or a left move, so \\(S_{ij}=\\max\\left(S_{i-1,j-1}+s(a_i,b_j),\\; S_{i-1,j}+g,\\; S_{i,j-1}+g\\right)\\), where \\(s(a_i,b_j)\\) is the match score for identical residues and the mismatch score otherwise. The table is seeded with \\(S_{00}=0\\), \\(S_{i0}=i\\,g\\), \\(S_{0j}=j\\,g\\): aligning nothing against a sequence of length \\(j\\) means \\(j\\) gap columns, each costing \\(g\\). The last cell \\(S_{nm}\\) is the score of the optimal global alignment, and a traceback from it recovers the alignment, hence the counts \\(n_{match}\\), \\(n_{mismatch}\\), \\(n_{gap}\\).</p>' +
      '<p><strong>Worked example.</strong> ACGT versus AGT, match +1, mismatch −1, gap −1 (rows = top, columns = left): <table><tr><th></th><th>A</th><th>G</th><th>T</th></tr><tr><th>A</th><td>−1</td><td>1</td><td>0</td><td>−1</td></tr><tr><th>C</th><td>−2</td><td>0</td><td>0</td><td>−1</td></tr><tr><th>G</th><td>−3</td><td>−1</td><td>1</td><td>0</td></tr><tr><th>T</th><td>−4</td><td>−2</td><td>0</td><td>2</td></tr></table> The last cell scores 2. Tracing back: T/T diagonal, G/G diagonal, C against a gap, A/A diagonal — the alignment is ACGT / A−GT, three identical columns, no mismatches, one gap column, four columns in all. So \\(identity=3/4=0.75\\) and \\(c=100\\,(1-0.75)=25\\,\\%\\). Summing the column scores must reproduce the table: \\(3(+1)+0(-1)+1(-1)=2\\).</p>' +
      '<p><strong>Putting a date on it.</strong> The clock says a protein accumulates a constant fraction of change per unit time, \\(c=k\\,t\\), so \\(t=c/k\\). With \\(c=25\\,\\%\\) and the cytochrome c rate \\(k=0.05\\,\\%/\\text{Myr}\\) the pair split \\(25/0.05=500\\) Myr ago; fibrinopeptides evolve ten times faster (\\(k=0.5\\,\\%/\\text{Myr}\\)) and date the same alignment to \\(50\\) Myr. The age is only as good as the rate: a factor of ten in \\(k\\) is a factor of ten in the estimate.</p>' +
      '<p><strong>Where it stops being true.</strong> This is a one-rate Poisson clock for the whole protein. It fails when (i) the divergence is large — repeated substitutions at the same position make the observed \\(c\\) smaller than the changes that really happened (saturation), so ancient pairs are dated too young; (ii) rates differ between positions and between lineages, so a single \\(k\\) is only an average; (iii) \\(c\\) counts substitutions in aligned columns only — insertions and deletions are invisible, while every gap column lowers the identity and inflates \\(c\\); (iv) \\(k\\) must be calibrated for the same protein and taxa from fossils or an outgroup, and it drifts over time; (v) a global alignment with a linear gap penalty is a modelling choice — affine gaps and local alignment give other scores and identities.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
