/* BIO6 — Early stopping: Gap = L_val − L_train; stop at argmin L_val. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'early-stopping-gap-calculator',
    name: 'Early-stopping gap',
    topic: 'Model training',
    topicIds: ['model-training-and-validation'],
    description:
      'Computes the generalisation gap Gap(t) = L_val(t) − L_train(t) between validation and training loss at a given epoch. Training should stop at the epoch t* where validation loss is minimal.',
    variables: {
      gap: { label: 'Generalisation gap', unit: '', display: '', symbol: 'Gap', desc: 'Validation loss minus training loss at the same epoch.', positive: false },
      L_val: { label: 'Validation loss', unit: '', display: '', symbol: 'L_val', desc: 'Loss on the held-out validation set at epoch t.', positive: true },
      L_train: { label: 'Training loss', unit: '', display: '', symbol: 'L_train', desc: 'Loss on the training set at epoch t.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'gap = L_val-L_train', label: 'Generalisation gap', note: 'Gap(t) = L_val(t) − L_train(t).' }
    ],
    defaultTarget: 'gap',
    examples: [
      {
        title: 'Gap at the best epoch',
        inputs: { L_val: 0.35, L_train: 0.25 },
        target: 'gap',
        note: 'Gap = 0.35 − 0.25 = 0.10.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Early stopping chooses the epoch t* = argmin_t L_val(t) where validation loss is smallest. The generalisation gap Gap(t) = L_val(t) − L_train(t) measures overfitting: training loss keeps falling while validation loss rises, and the gap widens. Stop at the epoch with the smallest validation loss, not where training loss flattens.</p><p><strong>Worked numbers.</strong> At epoch 20: L_val = 0.35, L_train = 0.25, so Gap = 0.10. At epoch 30: L_val = 0.42, L_train = 0.12, Gap = 0.30 — the widening gap signals overfitting.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
