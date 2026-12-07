/* BIO5 — Methanisation stoichiometry: CO₂ + 4H₂ → CH₄ + 2H₂O, n_H₂ = 4·n_CO₂. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'methanisation-stoichiometry-calculator',
    name: 'Methanisation stoichiometry',
    topic: 'Microbial metabolism',
    topicIds: ['microbial-metabolism'],
    description:
      'Computes stoichiometric amounts for CO₂ + 4H₂ → CH₄ + 2H₂O: n_H₂ = 4·n_CO₂, n_CH₄ = n_CO₂, n_H₂O = 2·n_CO₂. Solves for any species amount from any other.',
    variables: {
      n_CO2: { label: 'Moles of CO₂', unit: 'mol', display: '', symbol: 'n_CO₂', desc: 'Amount of carbon dioxide.', positive: true },
      n_H2: { label: 'Moles of H₂', unit: 'mol', display: '', symbol: 'n_H₂', desc: 'Amount of hydrogen (4 mol H₂ per 1 mol CO₂).', positive: true },
      n_CH4: { label: 'Moles of CH₄', unit: 'mol', display: '', symbol: 'n_CH₄', desc: 'Amount of methane produced (1 mol CH₄ per 1 mol CO₂).', positive: true },
      n_H2O: { label: 'Moles of H₂O', unit: 'mol', display: '', symbol: 'n_H₂O', desc: 'Amount of water produced (2 mol H₂O per 1 mol CO₂).', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'n_H2 = 4*n_CO2', label: 'Hydrogen required', note: 'n_H₂ = 4·n_CO₂.' },
      { expr: 'n_CH4 = n_CO2', label: 'Methane produced', note: 'n_CH₄ = n_CO₂.' },
      { expr: 'n_H2O = 2*n_CO2', label: 'Water produced', note: 'n_H₂O = 2·n_CO₂.' }
    ],
    defaultTarget: 'n_H2',
    examples: [
      {
        title: 'Hydrogen required for CO₂',
        inputs: { n_CO2: 5 },
        target: 'n_H2',
        note: 'n_H₂ = 4 × 5 = 20 mol H₂.'
      },
      {
        title: 'Methane and water from CO₂',
        inputs: { n_CO2: 5 },
        target: 'n_CH4',
        note: 'n_CH₄ = 5 mol; n_H₂O = 2 × 5 = 10 mol.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Hydrogenotrophic methanogenesis follows CO₂ + 4H₂ → CH₄ + 2H₂O: 1 mol CO₂ consumes 4 mol H₂ and produces 1 mol CH₄ and 2 mol H₂O. The key ratio is n_H₂ = 4·n_CO₂.</p><p><strong>Worked numbers.</strong> 5 mol CO₂ requires 20 mol H₂, produces 5 mol CH₄ and 10 mol H₂O.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
