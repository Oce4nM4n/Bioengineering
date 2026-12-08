/* 14-atp-vs-electrical.js — chemical energy in a cell's ATP versus electrical energy in its charged membrane. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-atp-vs-electrical',
    name: 'ATP energy vs electrical energy of a cell',
    topic: 'Energy storage in cells',
    topicIds: ['electrostatics'],
    description:
      'Models the cell as a sphere of diameter d: its volume V = 4/3·π·r³ (r = d/2) and membrane area A = 4·π·r², converts an ATP concentration c into moles of ATP and then into chemical energy E_ATP = n·ΔG, converts the membrane area into a capacitance C = C_m·A and then into electrical energy E_charge = ½·C·V_m², and reports the ratio E_ATP/E_charge. Every quantity is solvable from any of the others — run it in reverse for any variable.',
    variables: {
      cellDiameter: { label: 'Cell diameter', unit: 'm', display: 'µm', symbol: 'd', desc: 'Diameter of the (spherical) cell.', positive: true },
      cellRadius: { label: 'Cell radius', unit: 'm', display: 'µm', symbol: 'r', desc: 'Radius of the cell, r = d/2.', positive: true },
      cellVolume: { label: 'Cell volume', unit: 'm³', display: 'L', symbol: 'V', desc: 'Volume of the spherical cell, V = 4/3·π·r³.', positive: true },
      atpConcentration: { label: 'ATP concentration', unit: 'mol/m³', display: 'mM', symbol: 'c_ATP', desc: '1 mM = 1 mmol/L = 1 mol/m³. Typical cytosolic ATP is a few mM.', positive: true },
      molesATP: { label: 'Moles of ATP', unit: 'mol', display: 'mol', symbol: 'n_ATP', desc: 'Amount of ATP in the whole cell, n = c·V.', min: 0, nonNegative: true },
      dG_ATP: { label: 'Free energy of ATP hydrolysis', unit: 'J/mol', display: 'kJ/mol', symbol: 'ΔG_ATP', desc: 'Energy released per mole of ATP hydrolysed to ADP and phosphate. Default 50 kJ/mol = 50 000 J/mol.', positive: true },
      energyATP: { label: 'Chemical energy in the cell\'s ATP', unit: 'J', display: 'J', symbol: 'E_ATP', desc: 'Total free energy stored in the cell\'s ATP pool, E_ATP = n·ΔG.', min: 0, nonNegative: true },
      membraneCapacitancePerArea: { label: 'Membrane capacitance per area', unit: 'F/m²', display: 'µF/cm²', symbol: 'C_m', desc: 'Specific membrane capacitance, roughly 1 µF/cm² = 1e-2 F/m².', positive: true },
      membraneArea: { label: 'Membrane area', unit: 'm²', display: 'µm²', symbol: 'A', desc: 'Area of the spherical cell membrane, A = 4·π·r².', positive: true },
      capacitance: { label: 'Membrane capacitance', unit: 'F', display: 'pF', symbol: 'C', desc: 'Capacitance of the whole cell membrane, C = C_m·A.', positive: true },
      membraneVoltage: { label: 'Membrane voltage', unit: 'V', display: 'mV', symbol: 'V_m', desc: 'Voltage difference between inside and outside. 70 mV = 0.070 V.', positive: true },
      energyCharge: { label: 'Electrical energy of the charge separation', unit: 'J', display: 'J', symbol: 'E_charge', desc: 'Energy stored in the membrane capacitor, E_charge = ½·C·V_m².', min: 0, nonNegative: true },
      ratio: { label: 'Chemical-to-electrical energy ratio', unit: '', display: '', symbol: 'E_ATP/E_charge', desc: 'Ratio of chemical energy in ATP to electrical energy in the membrane charge separation.', min: 0, nonNegative: true }
    },
    constants: {
      pi: Math.PI
    },
    equations: [
      { expr: 'cellRadius = cellDiameter/2', label: 'Radius from diameter', note: 'r = d/2' },
      { expr: 'cellVolume = 4/3*pi*cellRadius^3', label: 'Cell volume (sphere)', note: 'V = 4/3·π·r³' },
      { expr: 'molesATP = atpConcentration*cellVolume', label: 'Moles of ATP in the cell', note: 'n = c·V (c in mol/m³, V in m³)' },
      { expr: 'energyATP = molesATP*dG_ATP', label: 'Chemical energy stored in ATP', note: 'E_ATP = n·ΔG' },
      { expr: 'membraneArea = 4*pi*cellRadius^2', label: 'Membrane area (sphere)', note: 'A = 4·π·r²' },
      { expr: 'capacitance = membraneCapacitancePerArea*membraneArea', label: 'Membrane capacitance', note: 'C = C_m·A' },
      { expr: 'energyCharge = 0.5*capacitance*membraneVoltage^2', label: 'Electrical energy of the charge separation', note: 'E_charge = ½·C·V_m²' },
      { expr: 'ratio = energyATP/energyCharge', label: 'Chemical-to-electrical energy ratio', note: 'E(ATP)/E(charge)' }
    ],
    defaultTarget: 'ratio',
    examples: [
      {
        title: '20 µm cell, 5 mM ATP: chemical versus electrical energy',
        inputs: { cellDiameter: 2e-5, atpConcentration: 5, dG_ATP: 50000, membraneCapacitancePerArea: 1e-2, membraneVoltage: 0.07 },
        target: 'ratio',
        note: 'r = 10 µm, V ≈ 4.19 × 10⁻¹⁵ m³, n ≈ 2.09 × 10⁻¹⁴ mol, so E(ATP) ≈ 1.05 × 10⁻⁹ J. A ≈ 1.26 × 10⁻⁹ m², C ≈ 1.26 × 10⁻¹¹ F, so E(charge) ≈ 3.08 × 10⁻¹⁴ J. Ratio ≈ 3.4 × 10⁴: the chemical energy is tens of thousands of times larger.'
      },
      {
        title: 'Work backwards: cell diameter from its radius',
        inputs: { cellRadius: 1e-5, atpConcentration: 5, dG_ATP: 50000, membraneCapacitancePerArea: 1e-2, membraneVoltage: 0.07 },
        target: 'cellDiameter',
        note: 'd = 2·r = 20 µm = 0.02 mm.'
      },
      {
        title: 'Work backwards: ATP concentration from the moles of ATP',
        inputs: { cellDiameter: 2e-5, molesATP: 2.0943951023931953e-14, dG_ATP: 50000, membraneCapacitancePerArea: 1e-2, membraneVoltage: 0.07 },
        target: 'atpConcentration',
        note: 'V ≈ 4.19 × 10⁻¹⁵ m³, so c = n/V ≈ 5 mol/m³ = 5 mM.'
      },
      {
        title: 'Work backwards: ΔG from the chemical energy',
        inputs: { cellDiameter: 2e-5, atpConcentration: 5, energyATP: 1.0471975511965977e-9, membraneCapacitancePerArea: 1e-2, membraneVoltage: 0.07 },
        target: 'dG_ATP',
        note: 'n = c·V ≈ 2.09 × 10⁻¹⁴ mol, so ΔG = E_ATP/n ≈ 5 × 10⁴ J/mol = 50 kJ/mol.'
      },
      {
        title: 'Work backwards: membrane capacitance per area from the capacitance',
        inputs: { cellDiameter: 2e-5, capacitance: 1.2566370614359172e-11, atpConcentration: 5, dG_ATP: 50000, membraneVoltage: 0.07 },
        target: 'membraneCapacitancePerArea',
        note: 'A ≈ 1.26 × 10⁻⁹ m², so C_m = C/A ≈ 1e-2 F/m² = 1 µF/cm².'
      },
      {
        title: 'Work backwards: membrane voltage from the electrical energy',
        inputs: { cellDiameter: 2e-5, atpConcentration: 5, dG_ATP: 50000, membraneCapacitancePerArea: 1e-2, energyCharge: 3.078715085374918e-14 },
        target: 'membraneVoltage',
        note: 'C ≈ 1.26 × 10⁻¹¹ F, so V_m = sqrt(2·E_charge/C) ≈ 0.070 V = 70 mV.'
      }
    ],
    notes:
      '<p><strong>What it computes.</strong> Treat the cell as a sphere of diameter \\(d\\). Its volume is \\(V = \\frac43\\pi r^3\\) with \\(r = d/2\\), and its membrane area is \\(A = 4\\pi r^2\\). At a uniform ATP concentration \\(c\\) the cell holds \\(n = cV\\) mol of ATP, and hydrolysis of each mole releases \\(\\Delta G\\), so the chemical energy stored in the cell\'s ATP is \\(E_{ATP} = n\\Delta G\\). The membrane capacitance is \\(C = C_m A\\) with \\(C_m \\approx 1\\,\\mu\\)F/cm² = 10⁻² F/m², and the charge separation across it stores electrical energy \\(E_{charge} = \\tfrac12 C V_m^2\\). The result is the ratio \\(E_{ATP}/E_{charge}\\) — dimensionless.</p>' +
      '<p><strong>Units.</strong> Enter \\(d\\) in µm (converted to m), \\(c\\) in mM (1 mM = 1 mmol/L = 1 mol/m³), \\(\\Delta G\\) in kJ/mol (converted to J/mol), \\(C_m\\) in µF/cm² (converted to F/m²) and \\(V_m\\) in mV (converted to V). Energies come out in joules.</p>' +
      '<p><strong>Check the arithmetic</strong> (20 µm cell, 5 mM ATP, \\(\\Delta G = 50\\) kJ/mol, \\(C_m = 1\\,\\mu\\)F/cm², \\(V_m = 70\\) mV — Example 1): \\(r = 10\\,\\mu\\)m, \\(V \\approx 4.19 \\times 10^{-15}\\) m³, \\(n \\approx 2.09 \\times 10^{-14}\\) mol, so \\(E_{ATP} \\approx 1.05 \\times 10^{-9}\\) J; \\(A \\approx 1.26 \\times 10^{-9}\\) m², \\(C \\approx 1.26 \\times 10^{-11}\\) F, so \\(E_{charge} \\approx 3.08 \\times 10^{-14}\\) J; hence \\(E_{ATP}/E_{charge} \\approx 3.4 \\times 10^4\\) — the chemical energy in ATP is roughly thirty thousand times the electrical energy of the charge separation.</p>' +
      '<p><strong>Where the model stops being true.</strong> Real cells are not perfect spheres, ATP is not uniformly concentrated, and \\(\\Delta G\\) depends on the ATP/ADP ratio, phosphate, pH, Mg²⁺ and temperature. The membrane is treated as an ideal parallel-plate capacitor with no channels or leakage. The result is an order-of-magnitude comparison of two energy stores, not a precise measurement.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
