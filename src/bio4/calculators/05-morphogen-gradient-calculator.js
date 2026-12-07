/* BIO4 — Morphogen gradient and threshold position C(x) = C0·exp(-x/λ). */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'morphogen-gradient-calculator',
    name: 'Morphogen gradient threshold',
    topic: 'Development and morphogens',
    topicIds: ['laboratory-evolution'],
    description:
      'Computes the morphogen concentration C(x) at distance x from the source, C(x) = C0·exp(−x/λ), and the threshold position x_th = λ·ln(C0/C_th) where the concentration falls to C_th. Solves for concentration, source strength, decay length, position or threshold.',
    variables: {
      C: { label: 'Concentration at position x', unit: '', display: '', symbol: 'C(x)', desc: 'Morphogen concentration at distance x from the source.', positive: true },
      C0: { label: 'Source concentration', unit: '', display: '', symbol: 'C0', desc: 'Concentration at the source (x = 0).', positive: true },
      x: { label: 'Distance from source', unit: '', display: '', symbol: 'x', desc: 'Distance from the morphogen source.', positive: true },
      lambda: { label: 'Decay length', unit: '', display: '', symbol: 'λ', desc: 'Characteristic decay length; concentration falls by e over one λ.', positive: true },
      x_th: { label: 'Threshold position', unit: '', display: '', symbol: 'x_th', desc: 'Distance at which concentration reaches the threshold C_th.', positive: true },
      C_th: { label: 'Threshold concentration', unit: '', display: '', symbol: 'C_th', desc: 'Concentration threshold that triggers a cell-fate decision.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'C = C0*exp(-x/lambda)', label: 'Morphogen concentration', note: 'C(x) = C0·exp(−x/λ).' },
      { expr: 'x_th = lambda*ln(C0/C_th)', label: 'Threshold position', note: 'x_th = λ·ln(C0/C_th), where C(x_th) = C_th.' }
    ],
    defaultTarget: 'C',
    examples: [
      {
        title: 'Concentration at distance',
        inputs: { C0: 100, x: 10, lambda: 20 },
        target: 'C',
        note: 'C(10) = 100·exp(−10/20) = 100·exp(−0.5) ≈ 60.7.'
      },
      {
        title: 'Threshold position',
        inputs: { C0: 100, C_th: 10, lambda: 20 },
        target: 'x_th',
        note: 'x_th = 20·ln(100/10) = 20·ln(10) ≈ 46.1.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> A morphogen diffuses from a localized source and decays, giving an exponential steady-state gradient C(x) = C0·e^(−x/λ). Cells respond when the local concentration crosses a threshold C_th, so the position of the fate boundary is x_th = λ·ln(C0/C_th) — farther from the source for a stronger source or longer decay length, closer for a higher threshold.</p><p><strong>Worked numbers.</strong> With C0 = 100, λ = 20: C(10) = 100·e^(−0.5) ≈ 60.7. The threshold C_th = 10 is reached at x_th = 20·ln(10) ≈ 46.1.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
