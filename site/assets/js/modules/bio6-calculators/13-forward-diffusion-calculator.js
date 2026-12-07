/* BIO6 — Forward diffusion: x_t = √ᾱ_t·x_0 + √(1−ᾱ_t)·ε. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'forward-diffusion-calculator',
    name: 'Forward diffusion',
    topic: 'Diffusion and generative models',
    topicIds: ['diffusion-and-generative-models'],
    description:
      'Computes the noised sample x_t = √ᾱ_t·x_0 + √(1−ᾱ_t)·ε at noise level t from the clean sample x_0, cumulative signal factor ᾱ_t, and standard normal noise ε. Solves for noised sample, clean sample, noise, or signal factor. Exam mapping: context only — E16 asks how a denoising diffusion model operates (conceptual recall); the calculator demonstrates the forward noising step, but the exam never asks for the numeric result.',
    variables: {
      x_t: { label: 'Noised sample', unit: '', display: '', symbol: 'x_t', desc: 'Sample at noise level t.', positive: false },
      x_0: { label: 'Clean sample', unit: '', display: '', symbol: 'x_0', desc: 'Clean (original) sample being corrupted.', positive: false },
      alpha_bar: { label: 'Cumulative signal factor', unit: '', display: '', symbol: 'ᾱ_t', desc: 'Fraction of signal remaining at noise level t: ᾱ_t = Π(1−β_s).', positive: true, min: 0, max: 1 },
      epsilon: { label: 'Standard normal noise', unit: '', display: '', symbol: 'ε', desc: 'Draw from N(0, I); the noise added to the sample.', positive: false }
    },
    constants: {},
    equations: [
      { expr: 'x_t = sqrt(alpha_bar)*x_0 + sqrt(1-alpha_bar)*epsilon', label: 'Forward diffusion', note: 'x_t = √ᾱ_t·x_0 + √(1−ᾱ_t)·ε.' }
    ],
    defaultTarget: 'x_t',
    examples: [
      {
        title: 'Noising a clean sample',
        inputs: { x_0: 0.8, alpha_bar: 0.931, epsilon: -1.2 },
        target: 'x_t',
        note: 'x_t = √0.931 × 0.8 + √0.069 × (−1.2) ≈ 0.965 × 0.8 + 0.263 × (−1.2) ≈ 0.457.'
      },
      {
        title: 'Recover signal factor from noised sample',
        inputs: { x_t: 0.457, x_0: 0.8, epsilon: -1.2 },
        target: 'alpha_bar',
        note: 'Given x_t ≈ 0.457 from x_0 = 0.8 with ε = −1.2, the numerical root finder recovers ᾱ_t ≈ 0.931.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> The forward diffusion process corrupts a clean sample x_0 to any noise level t in one closed-form step: x_t = √ᾱ_t·x_0 + √(1−ᾱ_t)·ε, where ᾱ_t = Π_{s=1}^t(1−β_s) is the cumulative signal factor and ε is standard normal noise. At t = T, ᾱ_T ≈ 0 and x_T is pure noise. The network is trained to predict the added noise ε from x_t.</p><p><strong>Worked numbers.</strong> x_0 = 0.8, ᾱ_t = 0.931, ε = −1.2: √0.931 ≈ 0.965, √(1−0.931) ≈ 0.263, so x_t ≈ 0.965×0.8 + 0.263×(−1.2) ≈ 0.772 − 0.315 ≈ 0.457.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
