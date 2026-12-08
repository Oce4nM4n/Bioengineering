/* BIO3 — molar mass, moles, molecules and total mass calculator.
 *
 * Converts between molecular weight (kDa), molar mass (g/mol), amount of
 * substance (mol), molecule count and total mass (g). Uses Avogadro's
 * number to bridge the macroscopic and molecular scales. Works in any
 * direction: given any two of {kDa, mass, moles, molecules} you can solve
 * for the rest.
 *
 * Assumes a global BIO.calculators (set up by src/_shared/js/calculator.js).
 */

(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'molar-mass-molecules',
    name: 'Molar mass, moles and molecules',
    topic: 'Protein mass and amount',
    topicIds: ['protein-production-and-turnover'],
    description:
      'Convert between molecular weight (kDa), molar mass (g/mol), amount of substance (mol), ' +
      'number of molecules and total mass (g). Enter any two values and solve for the rest.',
    variables: {
      kDa: { label: 'Molecular weight', unit: 'kDa', display: 'kDa', symbol: 'kDa', desc: 'Molecular weight in kiloDaltons. 1 kDa = 1000 Da = 1000 g/mol.', positive: true },
      M: { label: 'Molar mass', unit: 'g/mol', display: 'g/mol', symbol: 'M', desc: 'Molar mass in grams per mole. 1 Da = 1 g/mol, so M = kDa × 1000.', positive: true },
      n: { label: 'Amount of substance', unit: 'mol', display: 'mol', symbol: 'n', desc: 'Moles of molecules in the sample.', positive: true, nonNegative: true },
      N: { label: 'Number of molecules', unit: 'molecules', display: 'molecules', symbol: 'N', desc: 'Total count of molecules in the sample.', positive: true, nonNegative: true },
      mass: { label: 'Total mass', unit: 'g', display: 'g', symbol: 'm', desc: 'Total mass of the sample in grams.', positive: true, nonNegative: true }
    },
    constants: { N_A: 6.022e23 },
    equations: [
      { expr: 'M = kDa*1000', label: 'Molar mass from kDa', note: 'M = kDa × 1000 (1 Da = 1 g/mol)' },
      { expr: 'n = mass/M', label: 'Moles from mass and molar mass', note: 'n = m / M' },
      { expr: 'N = n*N_A', label: 'Molecules from moles', note: 'N = n · N_A' }
    ],
    defaultTarget: 'M',
    examples: [
      {
        title: '50 kDa protein, 1 mg sample — how many molecules?',
        inputs: { kDa: 50, mass: 0.001 },
        target: 'N',
        note: 'M = 50 × 1000 = 50 000 g/mol. n = 0.001 / 50 000 = 2 × 10⁻⁸ mol. N = 2 × 10⁻⁸ × 6.022 × 10²³ ≈ 1.2 × 10¹⁶ molecules.'
      },
      {
        title: '1 × 10¹⁸ molecules of 25 kDa — total mass?',
        inputs: { kDa: 25, N: 1e18 },
        target: 'mass',
        note: 'M = 25 000 g/mol. n = 10¹⁸ / 6.022 × 10²³ ≈ 1.66 × 10⁻⁶ mol. mass = n × M ≈ 0.0415 g ≈ 41.5 mg.'
      },
      {
        title: '0.5 mg of 100 kDa — how many moles?',
        inputs: { kDa: 100, mass: 0.0005 },
        target: 'n',
        note: 'M = 100 000 g/mol. n = 0.0005 / 100 000 = 5 × 10⁻⁹ mol = 5 nmol.'
      },
      {
        title: 'Work backwards from molecules to kDa',
        inputs: { N: 3.011e20, mass: 0.03 },
        target: 'kDa',
        note: 'n = 0.03 / M, N = n · N_A → M = mass · N_A / N = 0.03 × 6.022e23 / 3.011e20 ≈ 60 000 g/mol = 60 kDa.'
      }
    ],
    notes:
      '<p><strong>What it computes.</strong> A molecular weight of \\(kDa\\) kiloDaltons means a molar mass of \\(M = kDa \\times 1000\\) g/mol (since 1 Da = 1 g/mol). A sample of total mass \\(m\\) grams contains \\(n = m/M\\) moles, which is \\(N = n N_A\\) molecules with \\(N_A = 6.022 \\times 10^{23}\\) mol⁻¹.</p>' +
      '<p><strong>Worked example.</strong> A 50 kDa protein in a 1 mg sample: \\(M = 50 \\times 1000 = 50 000\\) g/mol, \\(n = 0.001/50000 = 2 \\times 10^{-8}\\) mol, \\(N \\approx 1.2 \\times 10^{16}\\) molecules.</p>' +
      '<p><strong>Useful scales.</strong> 1 kDa protein ≈ 1.66 × 10⁻²¹ g per molecule. A 1 µL aliquot of 1 µM solution contains 6 × 10¹¹ molecules. Typical purified protein stocks are 0.1–10 mg/ml.</p>' +
      '<p><strong>Where this stops being true.</strong> Assumes a single, pure molecular species at a uniform molecular weight. Mixtures, post-translational modifications, glycosylation or oligomers change the effective molar mass. Avogadro\'s number is exact by definition (SI), but real samples have isotopic distributions around the average mass.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
