/* BIO3 — peptide synthesis length, peptide mass and m/z calculator. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'peptide-mass-mz',
    name: 'Peptide synthesis, mass and m/z calculator',
    topic: 'Protein production and turnover',
    topicIds: ['protein-production-and-turnover'],
    description:
      'How long a peptide can be made by solid-phase synthesis, how many species end up in the flask, and what mass-to-charge ratio the mass spectrometer records for the product.',
    variables: {
      Y_coupling: { label: 'Yield of one coupling step', unit: '', symbol: 'Y_c', desc: 'Fraction of the growing chain extended correctly in one cycle.', positive: true, min: 0, max: 1 },
      Y_target: { label: 'Required yield of correct product', unit: '', symbol: 'Y_t', desc: 'Fraction of the flask that must be the desired peptide.', positive: true, min: 0, max: 1 },
      Y: { label: 'Achieved yield of correct product', unit: '', symbol: 'Y', desc: 'Fraction of the product that is the desired peptide.', positive: true, max: 1 },
      n_couplings: { label: 'Coupling steps (peptide bonds)', unit: '', symbol: 'n', desc: 'Number of coupling cycles run.', positive: true, integer: true },
      n_res: { label: 'Residues in the chain', unit: '', symbol: 'n_res', desc: 'Number of amino acids in the peptide.', positive: true, integer: true, min: 1 },
      N_species: { label: 'Distinct peptide species', unit: '', symbol: 'N', desc: 'How many different peptides the flask holds.', positive: true, integer: true },
      M_sum: { label: 'Sum of free amino-acid molar masses', unit: 'g/mol', display: 'g/mol', symbol: 'ΣMᵢ', desc: 'Add up the molar mass of every free amino acid that goes in.', positive: true },
      M: { label: 'Peptide molar mass', unit: 'g/mol', display: 'g/mol', symbol: 'M', desc: 'Mass of the intact peptide.', positive: true },
      z_N: { label: 'N-terminal charge', unit: '', symbol: 'z_N', desc: '1 if the free amino group is protonated.', integer: true, min: 0, max: 1 },
      z_C: { label: 'C-terminal charge', unit: '', symbol: 'z_C', desc: '1 if the free carboxyl group is charged.', integer: true, min: 0, max: 1 },
      z_side: { label: 'Side-chain charge (net)', unit: '', symbol: 'Σz_j', desc: 'Net charge of the ionisable side chains.', integer: true, min: -10, max: 10 },
      z: { label: 'Charge of the ionised peptide', unit: '', symbol: 'z', desc: 'Number of elementary charges on the ion.', positive: true, integer: true, min: 1 },
      mz: { label: 'Mass-to-charge ratio', unit: '', symbol: 'm/z', desc: 'What the mass spectrometer records.', positive: true, min: 1.007 }
    },
    constants: { M_H2O: 18.015, m_p: 1.007 },
    equations: [
      { expr: 'Y = Y_coupling^n_couplings', label: 'Achieved yield', note: 'Y = Y_c^n' },
      { expr: 'n_couplings = floor(ln(Y_target)/ln(Y_coupling))', label: 'Longest chain at the target yield', note: 'n_max = ⌊ln(Y_target)/ln(Y_coupling)⌋ — the longest whole number of cycles whose delivered yield is still at least Y_target' },
      { expr: 'N_species = 2^n_couplings', label: 'Species in the flask', note: 'N = 2^n' },
      { expr: 'n_res = n_couplings + 1', label: 'Residues per chain', note: 'n_res = n + 1' },
      { expr: 'M = M_sum - (n_res - 1)*M_H2O', label: 'Peptide molar mass', note: 'M = ΣMᵢ − (n_res − 1)·M_H₂O' },
      { expr: 'z = z_N + z_C + z_side', label: 'Charge of the ion', note: 'z = z_N + z_C + Σz_j' },
      { expr: 'z = M/(mz - m_p)', label: 'Charge from a measured peak', note: 'z = M/((m/z) − m_p)' },
      { expr: 'mz = (M + z*m_p)/z', label: 'Mass-to-charge ratio', note: 'm/z = (M + z·m_p)/z' }
    ],
    defaultTarget: 'mz',
    examples: [
      {
        title: 'Hexapeptide FGKAEL at acidic pH — m/z of the 2+ ion',
        inputs: { M_sum: 753.848, n_res: 6, z_N: 1, z_C: 0, z_side: 1 },
        target: 'mz',
        note: 'The six free amino acids add to 753.848 g/mol and five peptide bonds remove five waters. At low pH the N-terminus and the Lys side chain are protonated, the C-terminus and Glu are not: z = +2.'
      },
      {
        title: 'SPPS with 99 % coupling — longest peptide at 50 % yield',
        inputs: { Y_coupling: 0.99, Y_target: 0.5 },
        target: 'n_couplings',
        note: 'ln(0.5)/ln(0.99) = 68.97, so 68 couplings (69 residues) still give 50.5 % correct product.'
      },
      {
        title: 'SPPS with 95 % coupling — how many species end up in the flask?',
        inputs: { Y_coupling: 0.95, Y_target: 0.5 },
        target: 'N_species',
        note: 'Only 13 couplings are needed for 50 % yield, but then 2^13 = 8192 different peptides have to be separated.'
      },
      {
        title: 'Charge state of that peptide from a measured peak',
        inputs: { M: 663.773, mz: 332.8935 },
        target: 'z',
        note: 'Rearranging m/z = (M + z·m_p)/z gives z = M/((m/z) − m_p) = 2.'
      },
      {
        title: 'Peptide mass of FGKAEL from its free amino acids',
        inputs: { M_sum: 753.848, n_res: 6 },
        target: 'M',
        note: '753.848 − 5 × 18.015 = 663.773 g/mol.'
      }
    ],
    notes:
      '<p><strong>SPPS.</strong> One cycle extends the chain by one residue and succeeds with probability <em>Y_c</em>, so after <em>n</em> couplings the fraction of material that is the desired full-length peptide is \\(Y = Y_c^n\\). Requiring \\(Y \\ge Y_t\\) and taking logarithms gives \\(n = \\ln Y_t/\\ln Y_c\\); only whole cycles can be run, so the usable length is \\(n_{max} = \\lfloor \\ln Y_t/\\ln Y_c \\rfloor\\).</p><p><strong>Arithmetic.</strong> With \\(Y_c = 0.99\\) and \\(Y_t = 0.5\\): \\(\\ln 0.5/\\ln 0.99 = 68.97\\), so 68 couplings (69 residues) deliver \\(0.99^{68} = 50.5\\%\\) correct product. At 95 % per cycle the same target needs only 13 couplings, but the flask then holds \\(2^{13} = 8192\\) peptides instead of \\(2^{68} = 3 \\times 10^{20}\\): every cycle can be followed or missed, so the number of deletion sequences grows as \\(2^n\\). Purification, not synthesis speed, is what limits long peptides.</p><p><strong>Mass.</strong> Each of the \\(n_{res}-1\\) peptide bonds formed releases one water, so \\(M = \\sum_i M_i - (n_{res}-1)M_{H_2O}\\). For FGKAEL the free amino acids sum to 165.19 + 75.07 + 146.19 + 89.09 + 147.13 + 131.17 = 753.85 g/mol, five bonds remove 5 × 18.015 = 90.075 g/mol, and \\(M = 663.773\\) g/mol.</p><p><strong>Charge and m/z.</strong> The neutral peptide picks up <em>z</em> protons (1.007 g/mol each) in the source, so \\(m/z = (M + z m_p)/z\\). At very acidic pH FGKAEL carries two charges: the N-terminus and the Lys side chain are NH₃⁺, while the C-terminus and the Glu side chain are neutral COOH. Hence \\(z = +2\\) and \\(m/z = (663.773 + 2 \\times 1.007)/2 = 332.9\\). A measured peak is inverted the same way: \\(z = M/((m/z) - m_p)\\).</p><p><strong>Where this stops being true.</strong> The yield is not constant — coupling efficiency falls as the chain grows (steric hindrance, aggregation, incomplete deprotection), so \\(Y_c^n\\) overestimates the product. \\(2^n\\) counts only single deletions, not the multiple deletions and miscouplings that also form. The mass balance assumes a linear, unmodified peptide; disulfides, deamidation or cyclisation change \\(M\\). The masses above are average masses, whereas the instrument records monoisotopic masses and resolves an isotopologue ladder about 1.003 Da apart. The observed ion may be an adduct such as [M+H+Na]⁺ rather than a pure protonation, and the charge state is set by the pH of the spray solution rather than by the mass — a peptide with \\(z = 0\\) is invisible in ESI.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
