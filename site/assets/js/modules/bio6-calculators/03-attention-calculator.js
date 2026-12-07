/* bio6 — scaled dot-product attention: head geometry, attention weights and the head output. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'attention-calculator',
    name: 'Attention weights and head geometry',
    topic: 'Transformers and attention',
    topicIds: ['transformers-and-attention', 'neural-networks-for-biology'],
    description:
      'Scaled dot-product attention for one query against two keys: the head width d_k = d_model/h, the scaled logits, the softmax weights and the head output vector. Use it to see which sequence position a query attends to, and how the head geometry sets how sharp that attention is. Exam mapping: E15 (role of attention in Transformers) — this is a conceptual recall item, not a calculation; the calculator demonstrates the mechanism the exam asks you to explain.',
    variables: {
      qk1: { label: 'Query–key product, position 1', unit: '', display: '', symbol: 'q·k₁', desc: 'q·k₁ — multiply matching components of q and k₁ pairwise and add.' },
      qk2: { label: 'Query–key product, position 2', unit: '', display: '', symbol: 'q·k₂', desc: 'q·k₂, computed the same way from q and k₂.' },
      s1: { label: 'Raw score, position 1', unit: '', display: '', symbol: 's₁', desc: 'Match strength before the 1/√d_k scaling.' },
      s2: { label: 'Raw score, position 2', unit: '', display: '', symbol: 's₂', desc: 'Match strength before the 1/√d_k scaling.' },
      z1: { label: 'Scaled logit, position 1', unit: '', display: '', symbol: 'z₁', desc: 's₁/√d_k — the number fed to the softmax.' },
      z2: { label: 'Scaled logit, position 2', unit: '', display: '', symbol: 'z₂', desc: 's₂/√d_k — the number fed to the softmax.' },
      alpha1: { label: 'Attention weight, position 1', unit: '', display: '', symbol: 'α₁', desc: 'Share of the attention paid to position 1.', positive: true, min: 0, max: 1 },
      alpha2: { label: 'Attention weight, position 2', unit: '', display: '', symbol: 'α₂', desc: 'Share of the attention paid to position 2.', positive: true, min: 0, max: 1 },
      v1x: { label: 'Value 1, component 1', unit: '', display: '', symbol: 'v₁ₓ', desc: 'First component of the value vector at position 1.' },
      v1y: { label: 'Value 1, component 2', unit: '', display: '', symbol: 'v₁ᵧ', desc: 'Second component of the value vector at position 1.' },
      v2x: { label: 'Value 2, component 1', unit: '', display: '', symbol: 'v₂ₓ', desc: 'First component of the value vector at position 2.' },
      v2y: { label: 'Value 2, component 2', unit: '', display: '', symbol: 'v₂ᵧ', desc: 'Second component of the value vector at position 2.' },
      outx: { label: 'Head output, component 1', unit: '', display: '', symbol: 'outₓ', desc: 'First component of the attention-weighted sum of the value vectors.' },
      outy: { label: 'Head output, component 2', unit: '', display: '', symbol: 'outᵧ', desc: 'Second component of the attention-weighted sum of the value vectors.' },
      d_k: { label: 'Dimension per head', unit: '', display: '', symbol: 'd_k', desc: 'Width of one head, d_model/h. Must be a whole number, so d_model has to divide by h.', positive: true, min: 1, integer: true },
      d_model: { label: 'Embedding width', unit: '', display: '', symbol: 'd_model', desc: 'Width of the model embedding, shared out between the heads.', positive: true, min: 1, integer: true },
      h: { label: 'Number of attention heads', unit: '', display: '', symbol: 'h', desc: 'How many parallel heads the embedding is split across.', positive: true, min: 1, integer: true }
    },
    constants: {},
    equations: [
      { expr: 'd_k = d_model/h', label: 'Head width', note: 'd_k = d_model/h' },
      { expr: 's1 = qk1', label: 'Raw score, position 1', note: 's_ij = q_i^T k_j' },
      { expr: 's2 = qk2', label: 'Raw score, position 2', note: 's_ij = q_i^T k_j' },
      { expr: 'z1 = s1/sqrt(d_k)', label: 'Scaled logit, position 1', note: 'z_ij = s_ij/sqrt(d_k)' },
      { expr: 'z2 = s2/sqrt(d_k)', label: 'Scaled logit, position 2', note: 'z_ij = s_ij/sqrt(d_k)' },
      { expr: 'alpha1 = exp(z1)/(exp(z1)+exp(z2))', label: 'Attention weight, position 1', note: 'alpha_ij = exp(z_ij)/sum_l exp(z_il)' },
      { expr: 'alpha2 = exp(z2)/(exp(z1)+exp(z2))', label: 'Attention weight, position 2', note: 'alpha_ij = exp(z_ij)/sum_l exp(z_il)' },
      { expr: 'outx = alpha1*v1x + alpha2*v2x', label: 'Head output, component 1', note: 'out_i = sum_j alpha_ij v_j' },
      { expr: 'outy = alpha1*v1y + alpha2*v2y', label: 'Head output, component 2', note: 'out_i = sum_j alpha_ij v_j' }
    ],
    defaultTarget: 'alpha1',
    examples: [
      { title: 'Two-position head: which position does the query favour?', inputs: { qk1: 2, qk2: 1, v1x: 2, v1y: 0, v2x: 0, v2y: 4, d_model: 8, h: 4 }, target: 'alpha1', note: 'q = (1,1), k1 = (2,0), k2 = (0,1); an 8-wide embedding over 4 heads gives d_k = 2.' },
      { title: 'Head geometry of a 512-wide, 8-head transformer', inputs: { qk1: 12, qk2: 4, v1x: 2, v1y: -1, v2x: 0, v2y: 4, d_model: 512, h: 8 }, target: 'd_k', note: 'd_model/h = 512/8 = 64, the width each head works in.' },
      { title: 'Head output for a query matching a catalytic motif', inputs: { qk1: 9, qk2: 3, v1x: 1.5, v1y: 0.5, v2x: -0.5, v2y: 2, d_model: 768, h: 12 }, target: 'outx', note: 'A query embedding for a catalytic residue matched against two sequence positions; the output is the weighted mix of the two value vectors.' }
    ],
    notes:
      '<p><strong>What is going on.</strong> This is one head of scaled dot-product attention. The query <em>q</em> is a question about the sequence, each key <em>k</em> advertises what its position contains, and the dot product <em>q</em>&middot;<em>k</em> measures how well they match. Divide by \\(\\sqrt{d_k}\\) because a dot product of two <em>d_k</em>-dimensional vectors grows like \\(\\sqrt{d_k}\\), so unscaled logits would grow with the head width and the softmax would saturate to a one-hot vector. The softmax turns the scores into a probability distribution over positions, and the head output is that distribution applied to the value vectors: \\(\\mathrm{out}_i = \\sum_j \\alpha_{ij} v_j\\).</p><p><strong>Working the numbers (example 1).</strong> \\(q = (1,1)\\), \\(k_1 = (2,0)\\), \\(k_2 = (0,1)\\) give \\(q \\cdot k_1 = 1 \\times 2 + 1 \\times 0 = 2\\) and \\(q \\cdot k_2 = 1 \\times 0 + 1 \\times 1 = 1\\). With \\(d_k = 2\\) the scaled logits are \\(z_1 = 2/\\sqrt{2} = 1.414\\) and \\(z_2 = 1/\\sqrt{2} = 0.707\\); \\(e^{1.414} = 4.112\\), \\(e^{0.707} = 2.028\\), sum \\(6.140\\), so \\(\\alpha_1 = 0.670\\) and \\(\\alpha_2 = 0.330\\): two thirds of the attention goes to position 1. The head output is \\(0.670(2,0) + 0.330(0,4) = (1.34, 1.32)\\), the value vector of position 1 pulled a third of the way towards that of position 2.</p><p><strong>Head geometry.</strong> An embedding of width \\(d_{model}\\) is split into \\(h\\) heads of width \\(d_k = d_{model}/h\\): 512 over 8 heads gives \\(d_k = 64\\), 768 over 12 also gives 64. \\(d_{model}\\) must be divisible by \\(h\\) — a fractional head width is not a real model, so check that the two numbers you type produce a whole \\(d_k\\). More heads means a narrower head, hence smaller logits and a softer, more spread out attention distribution.</p><p><strong>Where the model stops being true.</strong> This is one head, one query and two keys: no learned projections \\(W_Q, W_K, W_V\\) (the vectors are taken as already projected), no temperature, no causal or padding mask, and none of the residual, layer-normalisation or feed-forward block that surrounds attention in a real network. A large \\(\\alpha\\) is not an explanation of the biology — it only says the network found the two projected vectors similar. Multi-head attention averages several separately learned heads, and the attention a trained model shows usually depends on far more context than the two positions used here.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
