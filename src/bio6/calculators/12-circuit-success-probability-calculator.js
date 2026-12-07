/* BIO6 — Quantum circuit success probability: P ≈ e^(−ε·D), N_gates = T_coherence/T_gate. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'circuit-success-probability-calculator',
    name: 'Quantum circuit success probability',
    topic: 'Quantum computing',
    topicIds: ['quantum-computing-ethics-and-outlook'],
    description:
      'Computes the probability P_circuit ≈ e^(−ε·D) that a depth-D circuit runs without a two-qubit error (error rate ε = 1 − f₂), and the number of gates N_gates = T_coherence/T_gate fitting in one coherence window. Solves for success probability, error rate, depth, fidelity, gates per window, coherence time, or gate time. Exam mapping: context only — quantum computing has zero exam-list items; the calculator supports the outlook material, not any exam question.',
    variables: {
      P: { label: 'Circuit success probability', unit: '', display: '', symbol: 'P_circuit', desc: 'Probability all D two-qubit gates succeed: ≈ e^(−ε·D).', positive: true, min: 0, max: 1 },
      epsilon: { label: 'Two-qubit gate error rate', unit: '', display: '', symbol: 'ε', desc: 'Probability that a two-qubit gate is wrong: ε = 1 − f₂.', positive: true, min: 0, max: 1 },
      D: { label: 'Circuit depth', unit: '', display: '', symbol: 'D', desc: 'Number of two-qubit gate layers in the circuit.', positive: true },
      f2: { label: 'Two-qubit gate fidelity', unit: '', display: '', symbol: 'f₂', desc: 'Fraction of two-qubit gates done correctly.', positive: true, min: 0, max: 1 },
      N_gates: { label: 'Gates per coherence window', unit: '', display: '', symbol: 'N_gates', desc: 'Gate operations fitting in one coherence time: T_coherence/T_gate.', positive: true },
      T_coherence: { label: 'Coherence time', unit: 's', display: '', symbol: 'T_coherence', desc: 'Time a superposition survives before decoherence.', positive: true },
      T_gate: { label: 'Gate time', unit: 's', display: '', symbol: 'T_gate', desc: 'Time to apply one gate.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'epsilon = 1-f2', label: 'Error rate from fidelity', note: 'ε = 1 − f₂.' },
      { expr: 'P = exp(-epsilon*D)', label: 'Circuit success probability', note: 'P_circuit ≈ e^(−ε·D).' },
      { expr: 'N_gates = T_coherence/T_gate', label: 'Gates per coherence window', note: 'N_gates = T_coherence/T_gate.' }
    ],
    defaultTarget: 'P',
    examples: [
      {
        title: 'Success probability for a deep circuit',
        inputs: { f2: 0.999, D: 10000 },
        target: 'P',
        note: 'ε = 0.001; P ≈ e^(−0.001×10000) = e^(−10) ≈ 4.5×10⁻⁵.'
      },
      {
        title: 'Gates per coherence window',
        inputs: { T_coherence: 5e-4, T_gate: 1e-8 },
        target: 'N_gates',
        note: 'N_gates = 5×10⁻⁴ / 10⁻⁸ = 5×10⁴ gates.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Two-qubit gate errors compound with circuit depth: with independent error rate ε per gate, the probability of no error in D gates is (1−ε)^D ≈ e^(−ε·D) (accurate for small ε·D). The number of gates fitting in one coherence window is T_coherence/T_gate. A circuit may fit within the coherence window yet still have a tiny success probability if ε·D is large.</p><p><strong>Worked numbers.</strong> f₂ = 0.999, D = 10⁴: ε = 10⁻³, P ≈ e^(−10) ≈ 4.5×10⁻⁵ (~1 run in 22,000). T_coherence = 5×10⁻⁴ s, T_gate = 10⁻⁸ s: N_gates = 5×10⁴ gates per window.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
