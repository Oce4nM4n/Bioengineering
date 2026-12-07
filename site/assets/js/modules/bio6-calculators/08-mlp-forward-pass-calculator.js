/* BIO6 — MLP forward pass: z = w·x + b, a = 1/(1+e^(−z)). */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'mlp-forward-pass-calculator',
    name: 'MLP forward pass',
    topic: 'Neural networks for biology',
    topicIds: ['neural-networks-for-biology'],
    description:
      'Computes one layer of a multi-layer perceptron: pre-activation z = w·x + b and sigmoid activation a = 1/(1+e^(−z)). Also handles a two-class softmax p = e^s/(e^s + e^t). Solves for pre-activation, activation, weight, input, bias, or class probability.',
    variables: {
      z: { label: 'Pre-activation', unit: '', display: '', symbol: 'z', desc: 'Weighted sum plus bias: z = w·x + b.', positive: false },
      w: { label: 'Weight', unit: '', display: '', symbol: 'w', desc: 'Weight connecting input to neuron.', positive: false },
      x: { label: 'Input', unit: '', display: '', symbol: 'x', desc: 'Input value to the neuron.', positive: false },
      b: { label: 'Bias', unit: '', display: '', symbol: 'b', desc: 'Bias added to the weighted sum.', positive: false },
      a: { label: 'Activation', unit: '', display: '', symbol: 'a', desc: 'Sigmoid activation a = 1/(1+e^(−z)).', positive: true, min: 0, max: 1 },
      p: { label: 'Class probability', unit: '', display: '', symbol: 'p', desc: 'Softmax probability of class 1: p = e^s/(e^s + e^t).', positive: true, min: 0, max: 1 },
      s: { label: 'Score of class 1', unit: '', display: '', symbol: 's', desc: 'Raw score (logit) for class 1.', positive: false },
      t: { label: 'Score of class 2', unit: '', display: '', symbol: 't', desc: 'Raw score (logit) for class 2.', positive: false }
    },
    constants: {},
    equations: [
      { expr: 'z = w*x+b', label: 'Pre-activation', note: 'z = w·x + b.' },
      { expr: 'a = 1/(1+exp(-z))', label: 'Sigmoid activation', note: 'a = 1/(1+e^(−z)).' },
      { expr: 'p = exp(s)/(exp(s)+exp(t))', label: 'Two-class softmax', note: 'p = e^s/(e^s + e^t).' }
    ],
    defaultTarget: 'a',
    examples: [
      {
        title: 'Pre-activation and activation',
        inputs: { w: 2, x: 3, b: -1 },
        target: 'a',
        note: 'z = 2×3 + (−1) = 5; a = 1/(1+e^(−5)) ≈ 0.993.'
      },
      {
        title: 'Softmax probability',
        inputs: { s: 2, t: 1 },
        target: 'p',
        note: 'p = e²/(e² + e¹) ≈ 7.389/(7.389 + 2.718) ≈ 0.731.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> An MLP layer computes z = w·x + b then applies a non-linearity. The sigmoid a = 1/(1+e^(−z)) squashes z to (0,1). For the output layer, softmax turns scores into probabilities: p(class 1) = e^s/(e^s + e^t) for two classes (generalize to K classes by summing e^(score) over all K).</p><p><strong>Worked numbers.</strong> w = 2, x = 3, b = −1: z = 5, a = 1/(1+e^(−5)) ≈ 0.993. Softmax with s = 2, t = 1: p = e²/(e²+e¹) ≈ 0.731.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
