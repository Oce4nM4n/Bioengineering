/* BIO6 — Soft-margin SVM: hinge loss L = max(0, 1 − y·f), margin M = 2/||w||. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'soft-margin-svm-calculator',
    name: 'Soft-margin SVM',
    topic: 'Machine learning for biology',
    topicIds: ['ml-foundations-and-methods'],
    description:
      'Computes the hinge loss L = max(0, 1 − y·f) of one sample (functional margin f = wᵀx + b, label y = ±1) and the margin width M = 2/||w||. Solves for loss, functional margin, label, margin width, or weight norm.',
    variables: {
      L: { label: 'Hinge loss', unit: '', display: '', symbol: 'L', desc: 'Hinge loss of one sample; 0 when correctly classified outside the margin.', positive: true, min: 0 },
      y: { label: 'Class label', unit: '', display: '', symbol: 'y', desc: 'Class label: +1 or −1.', positive: false },
      f: { label: 'Functional margin', unit: '', display: '', symbol: 'f', desc: 'Functional margin y·(wᵀx + b); positive means correct classification.', positive: false },
      M: { label: 'Margin width', unit: '', display: '', symbol: 'M', desc: 'Geometric margin width between the two margin lines, M = 2/||w||.', positive: true },
      w_norm: { label: 'Weight norm', unit: '', display: '', symbol: '||w||', desc: 'Euclidean norm of the weight vector; margin width is 2/||w||.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'L = max(0, 1-y*f)', label: 'Hinge loss', note: 'L = max(0, 1 − y·f), clipped at zero.' },
      { expr: 'M = 2/w_norm', label: 'Margin width', note: 'M = 2/||w||.' }
    ],
    defaultTarget: 'L',
    examples: [
      {
        title: 'Hinge loss from functional margin',
        inputs: { y: 1, f: 0.5 },
        target: 'L',
        note: 'L = 1 − 1×0.5 = 0.5 (inside the margin, loss > 0).'
      },
      {
        title: 'Margin width from weight norm',
        inputs: { w_norm: 1.414 },
        target: 'M',
        note: 'M = 2/1.414 ≈ 1.414.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> A soft-margin SVM penalizes margin violations with the hinge loss L = max(0, 1 − y·f), where f = wᵀx + b is the functional margin and y ∈ {+1,−1} is the label. Correctly classified points outside the margin (y·f ≥ 1) have zero loss. The geometric margin width between the two boundary lines is M = 2/||w||.</p><p><strong>Worked numbers.</strong> y = 1, f = 0.5: L = 1 − 0.5 = 0.5. ||w|| = 1.414: M = 2/1.414 ≈ 1.414.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
