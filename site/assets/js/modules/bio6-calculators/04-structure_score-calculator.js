/* bio6 — GDT model accuracy and the size of the folding search space. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'structure-score-calculator',
    name: 'Structure accuracy and folding search space',
    topic: 'Protein structure prediction',
    topicIds: ['protein-structure-prediction', 'ai-in-biology-framing'],
    description:
      'Scores a predicted model with the Global Distance Test: the mean of the percentages of residues lying within 1, 2, 4 and 8 Å of their true positions. Panel B counts the sequences and conformations a chain of n residues can have, and how long an exhaustive folding search would take. Exam mapping: E1 (AlphaFold breakthrough), E5 (structure databases PDB/AFDB), E6 (protein folding challenge) — GDT and the 3^n / 20^n search space are pure recall on the exam, never arithmetic.',
    variables: {
      N: { label: 'Residues scored', unit: '', symbol: 'N', desc: 'Number of residues in the superposition (denominator of every P_d).', positive: true, integer: true, min: 1 },
      n_1: { label: 'Residues within 1 Å', unit: '', symbol: 'n₁', desc: 'Residues within 1 Å of their true position.', nonNegative: true, integer: true, min: 0 },
      n_2: { label: 'Residues within 2 Å', unit: '', symbol: 'n₂', desc: 'Residues within 2 Å of their true position.', nonNegative: true, integer: true, min: 0 },
      n_4: { label: 'Residues within 4 Å', unit: '', symbol: 'n₄', desc: 'Residues within 4 Å of their true position.', nonNegative: true, integer: true, min: 0 },
      n_8: { label: 'Residues within 8 Å', unit: '', symbol: 'n₈', desc: 'Residues within 8 Å of their true position.', nonNegative: true, integer: true, min: 0 },
      P_1: { label: 'Percentage within 1 Å', unit: '%', symbol: 'P₁', desc: 'P_1 = n_1/N × 100.', nonNegative: true, min: 0, max: 100 },
      P_2: { label: 'Percentage within 2 Å', unit: '%', symbol: 'P₂', desc: 'P_2 = n_2/N × 100.', nonNegative: true, min: 0, max: 100 },
      P_4: { label: 'Percentage within 4 Å', unit: '%', symbol: 'P₄', desc: 'P_4 = n_4/N × 100.', nonNegative: true, min: 0, max: 100 },
      P_8: { label: 'Percentage within 8 Å', unit: '%', symbol: 'P₈', desc: 'P_8 = n_8/N × 100.', nonNegative: true, min: 0, max: 100 },
      GDT: { label: 'GDT score', unit: '%', symbol: 'GDT', desc: 'Mean of the four percentages; the CASP accuracy score.', nonNegative: true, min: 0, max: 100 },
      L: { label: 'Nucleotides in the coding sequence', unit: '', symbol: 'L', desc: 'Coding-region length in nucleotides, stop codon included.', positive: true, integer: true, min: 6 },
      n: { label: 'Residues in the chain', unit: '', symbol: 'n', desc: 'Chain length: (L − 3)/3 for one stop codon.', positive: true, integer: true, min: 1 },
      N_seq: { label: 'Possible sequences', unit: '', symbol: 'N_seq', desc: '20^n — 20 amino acids per position.', positive: true },
      N_conf: { label: 'Possible conformations', unit: '', symbol: 'N_conf', desc: '3^n — three backbone conformations per residue.', positive: true },
      t_step: { label: 'Time per conformation', unit: 's', display: 'ns', symbol: 't_step', desc: 'Time to evaluate one conformation.', positive: true },
      t_search: { label: 'Brute-force folding time', unit: 's', display: 's', symbol: 't_search', desc: 'N_conf × t_step; 3.16e7 s per year.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'P_1 = n_1/N*100', label: 'Percentage within 1 Å', note: 'P_d = (1/N) Σ 1(|x_model − x_exp| ≤ d) × 100' },
      { expr: 'P_2 = n_2/N*100', label: 'Percentage within 2 Å', note: 'P_2 = n_2/N × 100' },
      { expr: 'P_4 = n_4/N*100', label: 'Percentage within 4 Å', note: 'P_4 = n_4/N × 100' },
      { expr: 'P_8 = n_8/N*100', label: 'Percentage within 8 Å', note: 'P_8 = n_8/N × 100' },
      { expr: 'GDT = (P_1+P_2+P_4+P_8)/4', label: 'Global distance test', note: 'GDT = (P_1+P_2+P_4+P_8)/4' },
      { expr: 'n = (L-3)/3', label: 'Chain length from the gene', note: 'n = (L − 3)/3 for one stop codon' },
      { expr: 'N_seq = 20^n', label: 'Number of sequences', note: 'N_seq = 20^n' },
      { expr: 'N_conf = 3^n', label: 'Number of conformations', note: 'N_conf ≈ 3^n' },
      { expr: 't_search = N_conf*t_step', label: 'Exhaustive search time', note: 't_search = N_conf · t_step' }
    ],
    defaultTarget: 'GDT',
    examples: [
      {
        title: 'Panel A — ten residues, deviations 0.5 to 9.0 Å',
        inputs: { N: 10, n_1: 2, n_2: 4, n_4: 6, n_8: 9 },
        target: 'GDT',
        note: 'Deviations 0.5, 1.5, 3.0, 6.0, 0.8, 2.5, 7.0, 1.2, 4.5, 9.0 Å: two residues within 1 Å, four within 2 Å, six within 4 Å, nine within 8 Å → P = 20/40/60/90 %, GDT = 52.5 %.'
      },
      {
        title: 'Panel A — 100-residue model, coverage at 8 Å',
        inputs: { N: 100, n_1: 30, n_2: 55, n_4: 80, n_8: 92 },
        target: 'P_8',
        note: 'A medium-quality prediction: 92 % of residues within 8 Å, GDT = (30+55+80+92)/4 = 64.25 %.'
      },
      {
        title: 'Panel B — 303 nt chain, exhaustive folding',
        inputs: { L: 303, t_step: 1e-9 },
        target: 't_search',
        note: '303 nt with one stop codon → n = 100 residues → 3^100 = 5.15e47 conformations; at 1 ns each, 5.15e38 s ≈ 1.6e31 years.'
      },
      {
        title: 'Panel B — sequences possible for the same chain',
        inputs: { L: 303 },
        target: 'N_seq',
        note: '20^100 ≈ 1.27e130 distinct amino-acid sequences: the other half of Levinthal\'s paradox.'
      }
    ],
    notes:
      '<p><strong>Panel A — why GDT.</strong> For each cut-off d = 1, 2, 4, 8 Å count how many of the N superimposed residues sit within d of their experimental position: \\(P_d = (1/N)\\sum_i \\mathbb{1}(\\|x^{model}_i - x^{exp}_i\\| \\le d)\\times 100\\). Averaging the four percentages gives \\(\\mathrm{GDT} = (P_1+P_2+P_4+P_8)/4 = (n_1+n_2+n_4+n_8)/(4N)\\times 100\\). GDT is preferred to RMSD because it is a percentage, it is not dominated by a few badly placed residues, and it reports accuracy at four scales at once.</p><p><strong>Counting by hand.</strong> Superpose model on experiment, then for each residue take the distance between the two positions and tally it into the 1, 2, 4 or 8 Å bin. The worked example uses deviations 0.5, 1.5, 3.0, 6.0, 0.8, 2.5, 7.0, 1.2, 4.5 and 9.0 Å for N = 10: two residues within 1 Å, four within 2 Å, six within 4 Å, nine within 8 Å, so P = 20/40/60/90 % and \\(\\mathrm{GDT} = (20+40+60+90)/4 = 52.5\\%\\). The counts must obey \\(n_1 \\le n_2 \\le n_4 \\le n_8 \\le N\\); if a P exceeds 100 % then N is smaller than the number of residues you scored.</p><p><strong>Panel B — the search space.</strong> A chain of n residues admits 20^n sequences (20 amino acids per position) and, in the random-coil estimate, about 3^n conformations (three backbone conformations per residue); a coding region of L nucleotides with one stop codon gives n = (L − 3)/3. An exhaustive search would take \\(t_{search} = N_{conf}\\,t_{step}\\): for L = 303 nt, n = 100, \\(3^{100} = 5.15 \\times 10^{47}\\) conformations at 1 ns each is \\(5.15 \\times 10^{38}\\) s ≈ \\(1.6 \\times 10^{31}\\) years. That gap is Levinthal\'s paradox: no chain explores its space in time, so folding algorithms search heuristically (Rosetta, AlphaFold) instead of enumerating.</p><p><strong>Where the model stops.</strong> GDT measures distances, not topology: a model can score well with the wrong helices or the wrong chain connectivity, and the score depends on the superposition used. The 3^n and 20^n counts ignore excluded volume, hydrogen bonds and electrostatics, so the real conformational space is far smaller than the estimate, and the time per conformation is a guess. Finally n = (L − 3)/3 assumes exactly one stop codon and no introns.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
