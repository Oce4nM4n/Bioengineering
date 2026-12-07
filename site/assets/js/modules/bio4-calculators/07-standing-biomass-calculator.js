/* BIO4 — Standing biomass: B = P/λ. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'standing-biomass-calculator',
    name: 'Standing biomass',
    topic: 'Ecosystems and productivity',
    topicIds: ['ecosystem-engineering'],
    description:
      'Computes standing biomass B from production rate P and turnover rate λ via B = P/λ. Also solves for production rate or turnover rate.',
    variables: {
      B: { label: 'Standing biomass', unit: '', display: '', symbol: 'B', desc: 'Biomass present at a given time (standing crop).', positive: true },
      P: { label: 'Production rate', unit: '', display: '', symbol: 'P', desc: 'Rate of biomass production per unit time.', positive: true },
      lambda: { label: 'Turnover rate', unit: '', display: '', symbol: 'λ', desc: 'Fraction of the standing biomass turned over per unit time.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'B = P/lambda', label: 'Standing biomass', note: 'B = P/λ.' }
    ],
    defaultTarget: 'B',
    examples: [
      {
        title: 'Standing biomass from production and turnover',
        inputs: { P: 500, lambda: 0.5 },
        target: 'B',
        note: 'B = 500/0.5 = 1000.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> At steady state, production balances loss: P = λ·B, so the standing biomass is B = P/λ. A high production rate or a slow turnover rate gives a larger standing biomass.</p><p><strong>Worked numbers.</strong> P = 500 and λ = 0.5 gives B = 500/0.5 = 1000 units of biomass.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
