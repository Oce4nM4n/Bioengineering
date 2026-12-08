/* 15-fat-cell-energy-density.js — energy density of a fat cell versus an equally large ATP-filled cell. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-fat-cell-energy-density',
    name: 'Fat cell vs ATP cell energy density',
    topic: 'Energy density: fat versus ATP',
    topicIds: ['physical-constraints-and-biomimicry'],
    description:
      'Treats both cells as spheres (V = 4/3·π·r³, r = d/2). A gram of adipose tissue holds 2 × 10⁶ fat cells storing 33.5 kJ together, ' +
      'which gives the energy per fat cell and its energy density. An equally large cell containing ATP at concentration c stores E = c·V·ΔG ' +
      '(ΔG ≈ 50 kJ/mol per mole of ATP hydrolysed), giving its energy density ε_ATP = c·ΔG. The ratio ε_fat/ε_ATP says how many times more energy ' +
      'fat packs into the same volume. Every quantity is solvable from any of the others — run it in reverse for any variable.',
    variables: {
      fatCellDiameter: { label: 'Fat cell diameter', unit: 'm', display: 'mm', symbol: 'd_fat', desc: 'Diameter of the spherical fat cell. 0.1 mm = 100 µm.', positive: true },
      fatCellRadius: { label: 'Fat cell radius', unit: 'm', display: 'mm', symbol: 'r_fat', desc: 'Radius of the fat cell, r = d/2.', positive: true },
      fatCellVolume: { label: 'Fat cell volume', unit: 'm³', display: 'L', symbol: 'V_fat', desc: 'Volume of the spherical fat cell, V = 4/3·π·r³.', positive: true },
      cellsPerGram: { label: 'Fat cells per gram of tissue', unit: 'cells', display: 'cells', symbol: 'N_cells', desc: 'Number of fat cells in 1 g of adipose tissue. ca. 2 × 10⁶.', positive: true },
      totalEnergyPerGram: { label: 'Energy stored per gram of tissue', unit: 'J', display: 'kJ', symbol: 'E_g', desc: 'Total energy stored in the fat cells of 1 g of tissue. 33.5 kJ = 33 500 J.', positive: true },
      energyPerFatCell: { label: 'Energy per fat cell', unit: 'J', display: 'J', symbol: 'E_fat', desc: 'Energy stored in one fat cell, E = E_total / N_cells.', positive: true },
      fatEnergyDensity: { label: 'Fat-cell energy density', unit: 'J/m³', display: 'J/m³', symbol: 'ε_fat', desc: 'Energy stored per unit volume of fat cell, ε = E_cell / V_cell.', positive: true },
      atpCellDiameter: { label: 'ATP cell diameter', unit: 'm', display: 'mm', symbol: 'd_ATP', desc: 'Diameter of the comparison cell — same size as the fat cell in the question (0.1 mm).', positive: true },
      atpCellVolume: { label: 'ATP cell volume', unit: 'm³', display: 'L', symbol: 'V_ATP', desc: 'Volume of the spherical ATP cell, V = 4/3·π·(d/2)³.', positive: true },
      atpConcentration: { label: 'ATP concentration', unit: 'mol/m³', display: 'mM', symbol: 'c', desc: '1 mM = 1 mmol/L = 1 mol/m³. The question uses 5 mM.', positive: true },
      dG_ATP: { label: 'Free energy of ATP hydrolysis', unit: 'J/mol', display: 'kJ/mol', symbol: 'ΔG_ATP', desc: 'Energy released per mole of ATP hydrolysed. ca. 50 kJ/mol = 50 000 J/mol.', positive: true },
      energyPerATPcell: { label: 'Energy per ATP cell', unit: 'J', display: 'J', symbol: 'E_ATP', desc: 'Free energy in the cell\'s ATP pool, E = n·ΔG = c·V·ΔG.', positive: true },
      atpEnergyDensity: { label: 'ATP-cell energy density', unit: 'J/m³', display: 'J/m³', symbol: 'ε_ATP', desc: 'Energy stored per unit volume of the ATP cell, ε_ATP = E_ATP / V_cell = c·ΔG.', positive: true },
      ratio: { label: 'Energy-density ratio (fat / ATP)', unit: '', display: '', symbol: 'ε_fat / ε_ATP', desc: 'How many times more energy per unit volume the fat cell stores than the equally large ATP cell.', positive: true }
    },
    constants: {
      pi: Math.PI
    },
    equations: [
      { expr: 'fatCellRadius = fatCellDiameter/2', label: 'Fat cell radius', note: 'r_fat = d_fat/2' },
      { expr: 'fatCellVolume = 4/3*pi*fatCellRadius^3', label: 'Fat cell volume (sphere)', note: 'V_fat = 4/3·π·r_fat³' },
      { expr: 'energyPerFatCell = totalEnergyPerGram/cellsPerGram', label: 'Energy per fat cell', note: 'E_fat = E_total / N_cells (33.5 kJ over 2 × 10⁶ cells)' },
      { expr: 'fatEnergyDensity = energyPerFatCell/fatCellVolume', label: 'Fat-cell energy density', note: 'ε_fat = E_fat / V_fat' },
      { expr: 'atpCellVolume = 4/3*pi*(atpCellDiameter/2)^3', label: 'ATP cell volume (sphere)', note: 'V_ATP = 4/3·π·(d_ATP/2)³' },
      { expr: 'energyPerATPcell = atpConcentration*atpCellVolume*dG_ATP', label: 'Energy in the ATP cell', note: 'E_ATP = c·V_ATP·ΔG (c in mol/m³ = mM, V in m³, ΔG in J/mol)' },
      { expr: 'atpEnergyDensity = energyPerATPcell/atpCellVolume', label: 'ATP-cell energy density', note: 'ε_ATP = E_ATP / V_ATP = c·ΔG' },
      { expr: 'ratio = fatEnergyDensity/atpEnergyDensity', label: 'Energy-density ratio', note: 'ε_fat / ε_ATP' }
    ],
    defaultTarget: 'ratio',
    examples: [
      {
        title: 'The question: 0.1 mm fat cells, 2 × 10⁶ cells/g, 33.5 kJ/g versus 5 mM ATP',
        inputs: { fatCellDiameter: 1e-4, cellsPerGram: 2e6, totalEnergyPerGram: 33500, atpCellDiameter: 1e-4, atpConcentration: 5, dG_ATP: 50000 },
        target: 'ratio',
        note: 'r = 5 × 10⁻⁵ m, V ≈ 5.24 × 10⁻¹³ m³ (0.524 nL). Energy per fat cell = 33 500 J / 2 × 10⁶ ≈ 1.68 × 10⁻² J (16.8 mJ), so ε_fat ≈ 3.20 × 10¹⁰ J/m³. ' +
        'ATP cell: n = 5 mol/m³ × V ≈ 2.62 × 10⁻¹² mol, E_ATP = n × 50 000 J/mol ≈ 1.31 × 10⁻⁷ J (0.13 µJ), ε_ATP = c·ΔG = 2.50 × 10⁵ J/m³. ' +
        'Ratio ε_fat/ε_ATP ≈ 1.28 × 10⁵ — the fat cell stores about 130 000 times as much energy per unit volume.'
      },
      {
        title: 'Work backwards: tissue energy from a measured per-cell energy',
        inputs: { fatCellDiameter: 1e-4, cellsPerGram: 2e6, energyPerFatCell: 1.675e-2, atpCellDiameter: 1e-4, atpConcentration: 5, dG_ATP: 50000 },
        target: 'totalEnergyPerGram',
        note: 'E_total = E_fat × N_cells = 1.675 × 10⁻² J × 2 × 10⁶ = 33 500 J = 33.5 kJ per gram of tissue.'
      }
    ],
    notes:
      '<p><strong>What it computes.</strong> Model both cells as spheres of diameter \\(d\\), volume \\(V = \\frac43\\pi r^3\\) with \\(r = d/2\\). ' +
      'One gram of adipose tissue contains \\(N_{\\text{cells}}\\) fat cells storing \\(E_{\\text{total}}\\) together, so one fat cell holds ' +
      '\\(E_{\\text{fat}} = E_{\\text{total}}/N_{\\text{cells}}\\) and packs energy at \\(\\varepsilon_{\\text{fat}} = E_{\\text{fat}}/V_{\\text{fat}}\\). ' +
      'A same-sized cell with ATP at concentration \\(c\\) holds \\(n = cV\\) mol of ATP, and hydrolysed at \\(\\Delta G\\) per mole it stores ' +
      '\\(E_{\\text{ATP}} = n\\Delta G = cV\\Delta G\\), an energy density of \\(\\varepsilon_{\\text{ATP}} = E_{\\text{ATP}}/V = c\\Delta G\\). ' +
      'The result is the ratio \\(\\varepsilon_{\\text{fat}}/\\varepsilon_{\\text{ATP}}\\).</p>' +
      '<p><strong>Units.</strong> Enter diameters in mm (converted to m), volumes are shown in L, concentrations in mM ' +
      '(1 mM = 1 mol/m³), energies in J, and \\(\\Delta G\\) in kJ/mol (the equations use J/mol).</p>' +
      '<p><strong>Check the arithmetic</strong> (0.1 mm cells, 2 × 10⁶ cells/g, 33.5 kJ/g, 5 mM ATP, \\(\\Delta G = 50\\) kJ/mol — Example 1): ' +
      '\\(r = 5\\times 10^{-5}\\) m, \\(V \\approx 5.24\\times 10^{-13}\\) m³, \\(E_{\\text{fat}} = 33 500/2\\times 10^6 \\approx 1.68\\times 10^{-2}\\) J, ' +
      '\\(\\varepsilon_{\\text{fat}} \\approx 3.20\\times 10^{10}\\) J/m³; \\(E_{\\text{ATP}} = 5 \\times 5.24\\times 10^{-13} \\times 50 000 \\approx 1.31\\times 10^{-7}\\) J, ' +
      '\\(\\varepsilon_{\\text{ATP}} = 2.5\\times 10^5\\) J/m³; ratio \\(\\approx 1.28\\times 10^5\\).</p>' +
      '<p><strong>Where the model stops being true.</strong> Adipose tissue is not only fat cells, and the lipid droplet fills most — not all — ' +
      'of a fat cell\'s volume; 33.5 kJ/g is the tissue-level figure the question gives. ATP in a real cell is bound, compartmentalised and kept far from ' +
      'equilibrium, so 50 kJ/mol is a typical cellular value, not a constant. The comparison is an energy density at an instant, not a power.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
