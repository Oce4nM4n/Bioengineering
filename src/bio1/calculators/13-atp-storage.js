/* 13-atp-storage.js — energy stored in a cell's ATP pool, from cell size and concentration. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-atp-storage',
    name: 'ATP energy stored in a cell',
    topic: 'Energy storage in cells',
    topicIds: ['electrostatics'],
    description:
      'Models the cell as a sphere of diameter d, works out its volume V = 4/3·π·r³ (r = d/2), converts an ATP concentration c (mM = mmol/L = mol/m³) into moles of ATP, and multiplies by the free energy released per mole of ATP hydrolysis (default 50 kJ/mol). The result is the total energy stored in the cell\'s ATP, in J (divide by 1000 for kJ).',
    variables: {
      d: { label: 'Cell diameter', unit: 'm', display: 'mm', symbol: 'd', desc: 'Diameter of the (spherical) cell. 10 µm = 0.01 mm.', positive: true },
      r: { label: 'Cell radius', unit: 'm', display: 'mm', symbol: 'r', desc: 'Radius of the cell, r = d/2.', positive: true },
      V: { label: 'Cell volume', unit: 'm³', display: 'L', symbol: 'V', desc: 'Volume of the spherical cell, V = 4/3·π·r³.', positive: true },
      c: { label: 'ATP concentration', unit: 'mol/m³', display: 'mM', symbol: 'c', desc: '1 mM = 1 mmol/L = 1 mol/m³. Typical cytosolic ATP is a few mM.', positive: true },
      n: { label: 'Moles of ATP', unit: 'mol', display: 'mol', symbol: 'n', desc: 'Amount of ATP in the whole cell, n = c·V.', min: 0, nonNegative: true },
      dG: { label: 'Free energy of ATP hydrolysis', unit: 'J/mol', display: 'kJ/mol', symbol: 'ΔG', desc: 'Energy released per mole of ATP hydrolysed to ADP and phosphate. Default 50 kJ/mol.', positive: true },
      E: { label: 'Energy stored in the cell\'s ATP', unit: 'J', display: 'J', symbol: 'E', desc: 'Total free energy stored in the cell\'s ATP pool, E = n·ΔG.', min: 0, nonNegative: true }
    },
    constants: {
      pi: Math.PI
    },
    equations: [
      { expr: 'r = d/2', label: 'Radius from diameter', note: 'r = d/2' },
      { expr: 'V = 4/3*pi*r^3', label: 'Cell volume (sphere)', note: 'V = 4/3·π·r³' },
      { expr: 'n = c*V', label: 'Moles of ATP in the cell', note: 'n = c·V (c in mol/m³, V in m³)' },
      { expr: 'E = n*dG', label: 'Energy stored in ATP', note: 'E = n·ΔG (J = mol × J/mol)' }
    ],
    defaultTarget: 'E',
    examples: [
      {
        title: '10 µm cell, 5 mM ATP, ΔG = 50 kJ/mol',
        inputs: { d: 1e-5, c: 5, dG: 50000 },
        target: 'E',
        note: 'r = 5 µm, V ≈ 5.24 × 10⁻¹⁶ m³ (5.24 × 10⁻¹³ L), n ≈ 2.62 × 10⁻¹⁵ mol ≈ 1.6 × 10⁹ ATP molecules, E ≈ 1.31 × 10⁻¹⁰ J ≈ 131 pJ per cell (= 1.31 × 10⁻¹³ kJ).'
      },
      {
        title: '20 µm cell, 1 mM ATP, ΔG = 50 kJ/mol',
        inputs: { d: 2e-5, c: 1, dG: 50000 },
        target: 'E',
        note: 'V ≈ 4.19 × 10⁻¹⁵ m³, n ≈ 4.19 × 10⁻¹⁵ mol, E ≈ 2.09 × 10⁻¹⁰ J ≈ 209 pJ per cell.'
      },
      {
        title: 'Work backwards: cell size storing 1 × 10⁻¹⁰ J at 5 mM',
        inputs: { E: 1e-10, c: 5, dG: 50000 },
        target: 'd',
        note: 'n = E/ΔG = 2.0 × 10⁻¹⁵ mol, V = n/c = 4.0 × 10⁻¹⁶ m³, r ≈ 4.57 µm, so d ≈ 9.14 µm = 0.00914 mm.'
      }
    ],
    notes:
      '<p><strong>What it computes.</strong> Treat the cell as a sphere of diameter \\(d\\). Its volume is \\(V = \\frac43\\pi r^3\\) with \\(r = d/2\\). At a uniform ATP concentration \\(c\\), the cell holds \\(n = cV\\) mol of ATP, and hydrolysis of each mole releases \\(\\Delta G\\), so the energy stored in the cell\'s ATP is \\(E = n\\Delta G\\).</p>' +
      '<p><strong>Units.</strong> Enter \\(d\\) in mm (converted to m), \\(c\\) in mM (1 mM = 1 mmol/L = 1 mol/m³) and \\(\\Delta G\\) in kJ/mol (converted to J/mol, so the default 50 kJ/mol is 50 000 J/mol in the equations). The result comes out in joules; divide by 1000 for kJ.</p>' +
      '<p><strong>Check the arithmetic</strong> (10 µm cell, 5 mM ATP, \\(\\Delta G = 50\\) kJ/mol — Example 1): \\(r = 5\\,\\mu\\)m, \\(V \\approx 5.24 \\times 10^{-16}\\) m³ = \\(5.24 \\times 10^{-13}\\) L, \\(n \\approx 2.62 \\times 10^{-15}\\) mol (about \\(1.6 \\times 10^9\\) ATP molecules), so \\(E = n\\Delta G \\approx 1.31 \\times 10^{-10}\\) J ≈ 131 pJ per cell.</p>' +
      '<p><strong>Where the model stops being true.</strong> Real cells are not perfect spheres and ATP is not uniform — it is bound, compartmentalised and turned over. \\(\\Delta G\\) is not a constant either: it depends on the ATP/ADP ratio, phosphate, pH, Mg²⁺ and temperature, so 50 kJ/mol is a typical cellular value, not a law. The result is the chemical energy stored in the ATP pool, not the mechanical work a cell can extract from it.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
