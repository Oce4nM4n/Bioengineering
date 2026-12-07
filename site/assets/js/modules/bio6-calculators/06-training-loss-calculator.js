/* BIO6 — Training loss and gradient descent: L = (1/N)·Σ(y−f)², θ_{t+1} = θ_t − η·∇L. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'training-loss-calculator',
    name: 'Training loss and gradient step',
    topic: 'Model training',
    topicIds: ['model-training-and-validation'],
    description:
      'Computes the mean-squared training loss L = SSE/N and one gradient-descent weight update θ_{t+1} = θ_t − η·∇L. Solves for loss, sum of squared errors, sample count, new weight, old weight, learning rate, or gradient.',
    variables: {
      L: { label: 'Training loss (MSE)', unit: '', display: '', symbol: 'L', desc: 'Mean squared error over the training set.', positive: true, min: 0 },
      SSE: { label: 'Sum of squared errors', unit: '', display: '', symbol: 'SSE', desc: 'Sum of squared residuals over all N training samples.', positive: true, min: 0 },
      N: { label: 'Number of training samples', unit: '', display: '', symbol: 'N', desc: 'Count of training samples in the average.', positive: true, integer: true },
      theta_new: { label: 'Weight after update', unit: '', display: '', symbol: 'θ_{t+1}', desc: 'Weight value after one gradient-descent step.', positive: false },
      theta_old: { label: 'Weight before update', unit: '', display: '', symbol: 'θ_t', desc: 'Weight value before the update.', positive: false },
      eta: { label: 'Learning rate', unit: '', display: '', symbol: 'η', desc: 'Gradient-descent step size.', positive: true },
      grad: { label: 'Gradient of loss', unit: '', display: '', symbol: '∇L', desc: 'Gradient of the loss with respect to the weight.', positive: false }
    },
    constants: {},
    equations: [
      { expr: 'L = SSE/N', label: 'Training loss', note: 'L = (1/N)·SSE.' },
      { expr: 'theta_new = theta_old-eta*grad', label: 'Gradient-descent update', note: 'θ_{t+1} = θ_t − η·∇L.' }
    ],
    defaultTarget: 'L',
    examples: [
      {
        title: 'Training loss from SSE',
        inputs: { SSE: 1.22, N: 3 },
        target: 'L',
        note: 'L = 1.22/3 ≈ 0.407.'
      },
      {
        title: 'Gradient-descent weight update',
        inputs: { theta_old: 0.5, eta: 0.1, grad: 2 },
        target: 'theta_new',
        note: 'θ_new = 0.5 − 0.1×2 = 0.3.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Supervised learning minimizes the mean-squared training loss L = (1/N)Σ(y_i − f_θ(x_i))² = SSE/N. Gradient descent moves each weight one step downhill: θ_{t+1} = θ_t − η·∇L, where η is the learning rate and ∇L is the gradient of the loss.</p><p><strong>Worked numbers.</strong> SSE = 1.22, N = 3: L ≈ 0.407. Weight update with θ = 0.5, η = 0.1, ∇L = 2: θ_new = 0.5 − 0.2 = 0.3.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
