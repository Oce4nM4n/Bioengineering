/* BIO5 — Biofilm diffusion time: t ∼ L²/D. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'biofilms-diffusion-time-calculator',
    name: 'Biofilm diffusion time',
    topic: 'Biofilms',
    topicIds: ['biofilms'],
    description:
      'Estimates the diffusion time t ∼ L²/D for a molecule to diffuse across distance L with diffusion coefficient D. Solves for time, distance, or diffusion coefficient.',
    variables: {
      t: { label: 'Diffusion time', unit: '', display: '', symbol: 't', desc: 'Characteristic diffusion time across distance L.', positive: true },
      L: { label: 'Distance', unit: '', display: '', symbol: 'L', desc: 'Distance over which diffusion occurs (e.g. biofilm thickness).', positive: true },
      D: { label: 'Diffusion coefficient', unit: '', display: '', symbol: 'D', desc: 'Diffusion coefficient of the molecule in the medium.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 't = L^2/D', label: 'Diffusion time', note: 't ∼ L²/D.' }
    ],
    defaultTarget: 't',
    examples: [
      {
        title: 'Diffusion time across a biofilm',
        inputs: { L: 100, D: 10 },
        target: 't',
        note: 't = 100²/10 = 10000/10 = 1000 time units.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Diffusion spreads a molecule over distance L in a time scaling as t ∼ L²/D, where D is the diffusion coefficient. Doubling the distance quadruples the diffusion time; doubling D halves it. This explains why nutrients and antibiotics penetrate thick biofilms slowly.</p><p><strong>Worked numbers.</strong> L = 100, D = 10: t = 100²/10 = 1000 time units.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
