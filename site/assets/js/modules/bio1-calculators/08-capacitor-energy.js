/* BIO1 — Energy stored in a charge-separated membrane (parallel-plate capacitor). */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'capacitor-energy',
    name: 'Energy stored in a charge-separated membrane',
    topic: 'Energy and dissipation',
    topicIds: ['energy-and-dissipation'],
    description:
      'Computes the free energy stored in the charge separated across a lipid bilayer acting as a parallel-plate capacitor: E = ½QV = Q²/(2C) = ½CV². Also derives C from bilayer geometry (A, d, ε_r) and V from Q/C.',
    variables: {
      E: { label: 'Stored energy', unit: 'J', display: '', symbol: 'E', desc: 'Free energy held in the separated charge across the membrane.', positive: true },
      Q: { label: 'Stored charge', unit: 'C', display: '', symbol: 'Q', desc: 'Magnitude of the charge separated onto the two faces of the membrane.', positive: true },
      V: { label: 'Membrane potential', unit: 'V', display: '', symbol: 'V', desc: 'Voltage across the membrane pulling the separated charge back together.', positive: true },
      C: { label: 'Capacitance', unit: 'F', display: '', symbol: 'C', desc: 'Capacitance of the charge-separated bilayer, set by geometry and dielectric.' },
      A: { label: 'Membrane (plate) area', unit: 'm²', display: 'um²', symbol: 'A', desc: 'Area of the charge-separated bilayer patch.', positive: true },
      d: { label: 'Membrane separation', unit: 'm', display: 'nm', symbol: 'd', desc: 'Bilayer thickness, about 5 nm.', positive: true },
      eps_r: { label: 'Relative permittivity of the bilayer', unit: '', display: '', symbol: '\\varepsilon_r', desc: 'Dielectric constant of the lipid bilayer, about 2.', positive: true },
      eps_0: { label: 'Vacuum permittivity', unit: 'F/m', display: '', symbol: '\\varepsilon_0', desc: 'Vacuum permittivity, 8.854 × 10⁻¹² F/m.' }
    },
    constants: {
      eps_0: 8.8541878128e-12
    },
    equations: [
      { expr: 'E = 0.5*Q*V', label: 'Stored energy from charge and voltage', note: 'E = ½QV, with the factor ½ because charging a capacitor ramps V from 0.' },
      { expr: 'E = Q^2/(2*C)', label: 'Stored energy from charge and capacitance', note: 'E = Q²/(2C).' },
      { expr: 'E = 0.5*C*V^2', label: 'Stored energy from capacitance and voltage', note: 'E = ½CV².' },
      { expr: 'C = A*eps_r*eps_0/d', label: 'Parallel-plate capacitance', note: 'C = A ε_r ε_0 / d for the bilayer geometry.' },
      { expr: 'V = Q/C', label: 'Membrane potential from stored charge', note: 'V = Q/C.' }
    ],
    defaultTarget: 'E',
    examples: [
      {
        title: 'Bilayer patch: A = 1 µm², d = 5 nm, ε_r = 2, Q = 1 fC',
        inputs: { A: 1e-12, d: 5e-9, eps_r: 2, Q: 1e-15 },
        target: 'E',
        note: 'C ≈ 3.54 fF, V ≈ 0.282 V, E ≈ 1.41 × 10⁻¹⁶ J per patch (0.14 pJ), i.e. about 85 kJ per mole of patches.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> A charge-separated bilayer is a parallel-plate capacitor. Charging it from 0 to V requires work \\(\\int_0^Q (q/C)\\,dq = Q^2/(2C) = \\tfrac12 Q V = \\tfrac12 C V^2\\). The factor ½ is essential: the stored energy is not QV but QV/2, because later charge is added against an already-built-up voltage. The capacitance itself follows the parallel-plate law \\(C = A\\varepsilon_r\\varepsilon_0/d\\), with \\(\\varepsilon_r \\approx 2\\) for a lipid bilayer and \\(d \\approx 5\\) nm.</p><p><strong>Worked numbers.</strong> For a patch with \\(A = 1.0 \\times 10^{-12}\\) m² (1 µm²), \\(d = 5.0 \\times 10^{-9}\\) m, \\(\\varepsilon_r = 2\\) and \\(Q = 1.0 \\times 10^{-15}\\) C: \\(C = A\\varepsilon_r\\varepsilon_0/d \\approx 3.54 \\times 10^{-15}\\) F, \\(V = Q/C \\approx 0.282\\) V, and \\(E = \\tfrac12 QV \\approx 1.41 \\times 10^{-16}\\) J per patch (0.14 pJ). Per mole of patches that is \\(E N_A \\approx 85\\) kJ/mol.</p><p><strong>Caveats.</strong> Uniform field, no fringing, d much smaller than the plate size, linear dielectric, and no charge leakage during the calculation. Enter d in metres and A in m² when using \\varepsilon_0 in F/m. The stored energy is the electrical free energy only, at constant temperature.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
