/* BIO6 — CNN convolution: y = b + w·x, N = K² + 1. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'cnn-convolution-calculator',
    name: 'CNN convolution and parameter count',
    topic: 'Neural networks for biology',
    topicIds: ['neural-networks-for-biology'],
    description:
      'Computes one convolution output y = b + w·x (single weight, single input position) and the number of free parameters of a K×K filter, N = K² + 1. Solves for output, weight, input, bias, parameter count, or kernel size.',
    variables: {
      y: { label: 'Output value', unit: '', display: '', symbol: 'y', desc: 'Filter response at one position: y = b + w·x.', positive: false },
      b: { label: 'Filter bias', unit: '', display: '', symbol: 'b', desc: 'Bias added at every position.', positive: false },
      w: { label: 'Kernel weight', unit: '', display: '', symbol: 'w', desc: 'One kernel weight (the same weight is reused at every position).', positive: false },
      x: { label: 'Input pixel', unit: '', display: '', symbol: 'x', desc: 'Input pixel value at this position.', positive: false },
      N: { label: 'Free parameters', unit: '', display: '', symbol: 'N', desc: 'Number of free parameters of one K×K filter: K² weights + 1 bias.', positive: true, integer: true },
      K: { label: 'Kernel side length', unit: '', display: '', symbol: 'K', desc: 'Side length of the square kernel (K×K).', positive: true, integer: true }
    },
    constants: {},
    equations: [
      { expr: 'y = b+w*x', label: 'Convolution output', note: 'y = b + w·x.' },
      { expr: 'N = K^2+1', label: 'Parameter count', note: 'N = K² + 1 (K² weights plus one bias).' }
    ],
    defaultTarget: 'y',
    examples: [
      {
        title: 'Convolution output',
        inputs: { b: 0.5, w: 1, x: 3 },
        target: 'y',
        note: 'y = 0.5 + 1×3 = 3.5.'
      },
      {
        title: 'Filter parameter count',
        inputs: { K: 3 },
        target: 'N',
        note: 'N = 3² + 1 = 10 (9 weights + 1 bias).'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> A convolution applies one shared filter at every position: y = b + Σ w_{k,l}·x_{i+k,j+l}. The single-position form y = b + w·x shows the structure. Because the same filter is reused everywhere, a K×K filter has only K² + 1 parameters (K² weights + 1 bias), independent of image size — far fewer than a fully connected layer.</p><p><strong>Worked numbers.</strong> b = 0.5, w = 1, x = 3: y = 3.5. K = 3: N = 9 + 1 = 10 parameters, versus 26 for a fully connected layer on a 5×5 image (25 inputs + 1 bias).</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
