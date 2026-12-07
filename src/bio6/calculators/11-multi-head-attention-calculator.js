/* BIO6 — Multi-head attention: d_k = d_model/h. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'multi-head-attention-calculator',
    name: 'Multi-head attention',
    topic: 'Transformers and attention',
    topicIds: ['transformers-and-attention'],
    description:
      'Computes the per-head dimension d_k = d_model/h for multi-head attention and confirms the concatenated heads span d_model. Solves for per-head dimension, model width, or head count.',
    variables: {
      d_k: { label: 'Per-head dimension', unit: '', display: '', symbol: 'd_k', desc: 'Dimension of the query/key/value space in each attention head: d_k = d_model/h.', positive: true },
      d_model: { label: 'Model width', unit: '', display: '', symbol: 'd_model', desc: 'Embedding width; concatenated heads must span d_model.', positive: true },
      h: { label: 'Number of heads', unit: '', display: '', symbol: 'h', desc: 'Number of parallel attention heads.', positive: true, integer: true }
    },
    constants: {},
    equations: [
      { expr: 'd_k = d_model/h', label: 'Per-head dimension', note: 'd_k = d_model/h.' }
    ],
    defaultTarget: 'd_k',
    examples: [
      {
        title: 'Per-head dimension from model width and heads',
        inputs: { d_model: 512, h: 8 },
        target: 'd_k',
        note: 'd_k = 512/8 = 64.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Multi-head attention runs h independent attention lookups on separate projections of the same input. Each head works in d_k = d_model/h dimensions, so h heads of d_k dimensions concatenate back to d_model. d_model must be divisible by h. Every head uses the same sqrt(d_k) scaling for its dot-product logits.</p><p><strong>Worked numbers.</strong> d_model = 512, h = 8: d_k = 512/8 = 64 per head; 8 × 64 = 512 = d_model after concatenation.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
