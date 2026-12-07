/* BIO5 — Ocean acidification: [H⁺]₂/[H⁺]₁ = 10^(pH₁−pH₂). */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'ocean-acidification-calculator',
    name: 'Ocean acidification',
    topic: 'Carbon and climate',
    topicIds: ['carbon-and-climate'],
    description:
      'Computes the ratio of hydrogen-ion concentrations between two pH values, [H⁺]₂/[H⁺]₁ = 10^(pH₁−pH₂). A drop of 1 pH unit means a 10× increase in [H⁺]. Solves for either concentration, or either pH.',
    variables: {
      H_1: { label: 'Hydrogen-ion concentration at pH 1', unit: '', display: '', symbol: '[H⁺]₁', desc: '[H⁺] at the initial pH.', positive: true },
      H_2: { label: 'Hydrogen-ion concentration at pH 2', unit: '', display: '', symbol: '[H⁺]₂', desc: '[H⁺] at the final pH.', positive: true },
      pH_1: { label: 'Initial pH', unit: '', display: '', symbol: 'pH₁', desc: 'Initial pH value.', positive: true },
      pH_2: { label: 'Final pH', unit: '', display: '', symbol: 'pH₂', desc: 'Final pH value.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'H_2/H_1 = 10^(pH_1-pH_2)', label: 'Hydrogen-ion ratio', note: '[H⁺]₂/[H⁺]₁ = 10^(pH₁−pH₂).' }
    ],
    defaultTarget: 'H_2',
    examples: [
      {
        title: 'Concentration ratio from pH change',
        inputs: { H_1: 6.31e-9, pH_1: 8.2, pH_2: 8.0 },
        target: 'H_2',
        note: 'With [H⁺]₁ = 10^(−8.2) ≈ 6.31×10⁻⁹ mol/L: [H⁺]₂/[H⁺]₁ = 10^(8.2−8.0) = 10^0.2 ≈ 1.58; [H⁺]₂ ≈ 9.97×10⁻⁹ mol/L, a 1.58× increase for a 0.2 pH drop.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> pH = −log₁₀[H⁺], so a change from pH₁ to pH₂ gives [H⁺]₂/[H⁺]₁ = 10^(pH₁−pH₂). A 1-unit pH drop means a 10× increase in hydrogen-ion concentration; ocean acidification from pH 8.2 to 8.0 raises [H⁺] by about 1.58×.</p><p><strong>Worked numbers.</strong> pH₁ = 8.2, pH₂ = 8.0: [H⁺]₂/[H⁺]₁ = 10^(8.2−8.0) = 10^0.2 ≈ 1.58.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
