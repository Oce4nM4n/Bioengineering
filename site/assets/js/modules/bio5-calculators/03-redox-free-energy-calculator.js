/* BIO5 — Redox free energy: ΔG°′ = −n·F·ΔE°′. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'redox-free-energy-calculator',
    name: 'Redox free energy',
    topic: 'Microbial metabolism',
    topicIds: ['microbial-metabolism'],
    description:
      'Computes the standard free-energy change of a redox reaction, ΔG°′ = −n·F·ΔE°′, where n is the number of electrons transferred, F is the Faraday constant (≈96485 J/(V·mol)), and ΔE°′ is the standard potential difference. Solves for free energy, electron count, or potential difference.',
    variables: {
      G: { label: 'Standard free-energy change', unit: 'J/mol', display: '', symbol: 'ΔG°′', desc: 'Standard Gibbs free-energy change of the redox reaction.', positive: false },
      n: { label: 'Electrons transferred', unit: '', display: '', symbol: 'n', desc: 'Number of electrons transferred in the redox reaction.', positive: true, integer: true },
      F: { label: 'Faraday constant', unit: 'J/(V·mol)', display: '', symbol: 'F', desc: 'Faraday constant, ≈96485 J/(V·mol).', positive: true },
      E: { label: 'Standard potential difference', unit: 'V', display: '', symbol: 'ΔE°′', desc: 'Standard reduction-potential difference between acceptor and donor.', positive: false }
    },
    constants: {
      F: 96485
    },
    equations: [
      { expr: 'G = -n*F*E', label: 'Redox free energy', note: 'ΔG°′ = −n·F·ΔE°′.' }
    ],
    defaultTarget: 'G',
    examples: [
      {
        title: 'Free energy from electron count and potential',
        inputs: { n: 2, E: 0.2 },
        target: 'G',
        note: 'ΔG°′ = −2 × 96485 × 0.2 = −38594 J/mol ≈ −38.6 kJ/mol.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> The free energy released by a redox reaction is proportional to the electron count n and the potential difference ΔE°′, with the Faraday constant F converting volts·coulombs to joules: ΔG°′ = −n·F·ΔE°′. A positive potential difference (electron flows to a higher-potential acceptor) gives a negative ΔG°′, i.e. a spontaneous reaction.</p><p><strong>Worked numbers.</strong> n = 2 electrons, ΔE°′ = 0.2 V: ΔG°′ = −2 × 96485 × 0.2 = −38 594 J/mol ≈ −38.6 kJ/mol.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
