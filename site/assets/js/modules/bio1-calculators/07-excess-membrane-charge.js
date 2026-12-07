/* BIO1 — Excess membrane charge: number of excess charges on a membrane capacitor. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'excess-membrane-charge',
    name: 'Excess membrane charge',
    topic: 'Electrostatics',
    topicIds: ['electrostatics'],
    description:
      'Turns the charge separated across a membrane into a number of excess ions, N_excess = Q/e = C·V/e. Useful for estimating how few excess charges sit on a cell membrane compared with the ions inside.',
    variables: {
      N_excess: { label: 'Excess charges', unit: 'molecules', display: '', symbol: 'N_excess', desc: 'Number of excess (monovalent) ions on the inner membrane surface.', positive: true },
      Q: { label: 'Excess charge', unit: 'C', display: '', symbol: 'Q', desc: 'Total charge separated by the membrane, in coulombs.', positive: true },
      e: { label: 'Elementary charge', unit: 'C', display: '', symbol: 'e', desc: 'Charge carried by one monovalent ion, 1.602176634 × 10⁻¹⁹ C.', positive: true, min: 0 },
      C: { label: 'Membrane capacitance', unit: 'F', display: 'fF', symbol: 'C', desc: 'Capacitance of the charge-separated bilayer, set by its geometry and dielectric (≈ 2.8 fF for a 10 µm cell).', positive: true },
      V: { label: 'Membrane potential', unit: 'V', display: 'mV', symbol: 'V', desc: 'Voltage across the membrane (inside relative to outside); a −70 mV potential enters as 0.070 V.', positive: true }
    },
    constants: {
      e: 1.602176634e-19
    },
    equations: [
      { expr: 'N_excess = Q/e', label: 'Excess charges from the separated charge', note: 'N_excess = Q/e, one elementary charge per excess ion.' },
      { expr: 'N_excess = C*V/e', label: 'Excess charges from capacitance and voltage', note: 'N_excess = C·V/e with Q = C·V.' },
      { expr: 'Q = N_excess*e', label: 'Charge carried by excess ions', note: 'Q = N_excess·e.' },
      { expr: 'V = Q/C', label: 'Membrane potential from stored charge', note: 'V = Q/C; equivalently V = N_excess·e/C.' },
      { expr: 'Q = C*V', label: 'Charge stored by a capacitor', note: 'Q = C·V.' }
    ],
    defaultTarget: 'N_excess',
    examples: [
      {
        title: '10 µm cell, −70 mV potential, C ≈ 2.78 fF',
        inputs: { C: 2.78e-15, V: 0.070 },
        target: 'N_excess',
        note: 'Q = C·V ≈ 1.95 × 10⁻¹³ C, so N_excess = Q/e ≈ 1.2 × 10⁶ excess charges — about 1 in 4 × 10⁴ of the K⁺ ions inside.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> A membrane is a parallel-plate capacitor: separated charge \\(Q\\) sits on its two faces and \\(Q = C V\\). Each excess monovalent ion carries exactly one elementary charge \\(e\\), so the number of excess ions is \\(N_{excess} = Q/e = C V/e\\). The striking point is how small this number is compared with the ions actually inside the cell: a 10 µm cell at −70 mV needs only about 10⁶ excess charges while holding some 10¹⁰ K⁺ ions — roughly one excess charge per 4 × 10⁴ potassium ions.</p><p><strong>Worked numbers.</strong> For a 10 µm spherical cell with a 5 nm membrane of relative permittivity 5, \\(C = \\varepsilon_0 \\varepsilon_r A/d \\approx 2.78\\) fF. At \\(V = 70\\) mV, \\(Q = C V \\approx 1.95 \\times 10^{-13}\\) C and \\(N_{excess} = Q/e \\approx 1.2 \\times 10^6\\). Compared with ≈ 4.7 × 10¹⁰ K⁺ ions inside, that is about 1 excess charge per 4 × 10⁴ ions.</p><p><strong>Caveats.</strong> All excess charge is assumed to sit on the two membrane surfaces (a parallel-plate capacitor with \\(d = 5\\) nm and \\(\\varepsilon_r = 5\\)). The sign matters: a negative membrane potential means excess negative charge on the inner surface. Always enter V as a magnitude (e.g. 0.070 V, not 70 V) so the charge comes out in coulombs.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
