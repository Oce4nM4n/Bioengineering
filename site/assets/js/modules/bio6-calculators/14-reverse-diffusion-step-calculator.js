/* BIO6 — Reverse diffusion step: x_{t−1} = (1/√α_t)(x_t − β_t/√(1−ᾱ_t)·ε_θ) + σ_t·z. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'reverse-diffusion-step-calculator',
    name: 'Reverse diffusion step',
    topic: 'Diffusion and generative models',
    topicIds: ['diffusion-and-generative-models'],
    description:
      'Computes one denoising step x_{t−1} = (1/√α_t)(x_t − β_t/√(1−ᾱ_t)·ε_θ) + σ_t·z from the current sample x_t and the network\'s predicted noise ε_θ. Solves for the denoised sample, current sample, predicted noise, noise scale, or signal factor. Exam mapping: context only — E16 asks how a denoising diffusion model operates (conceptual recall); the calculator demonstrates one reverse step, but the exam never asks for the numeric result.',
    variables: {
      x_prev: { label: 'Denoised sample', unit: '', display: '', symbol: 'x_{t−1}', desc: 'Less-noisy sample after one reverse step.', positive: false },
      x_t: { label: 'Current sample', unit: '', display: '', symbol: 'x_t', desc: 'Sample at the current noise level t.', positive: false },
      alpha_t: { label: 'One-step signal factor', unit: '', display: '', symbol: 'α_t', desc: 'One-step signal factor: α_t = 1 − β_t.', positive: true, min: 0, max: 1 },
      beta_t: { label: 'Noise variance', unit: '', display: '', symbol: 'β_t', desc: 'Noise variance added at step t.', positive: true, min: 0, max: 1 },
      alpha_bar: { label: 'Cumulative signal factor', unit: '', display: '', symbol: 'ᾱ_t', desc: 'Cumulative signal factor at level t.', positive: true, min: 0, max: 1 },
      s_ab: { label: 'Noise scale √(1−ᾱ)', unit: '', display: '', symbol: 's_ab', desc: 'Intermediate: √(1 − ᾱ_t), the noise scale at level t.', positive: true, min: 0 },
      epsilon_pred: { label: 'Predicted noise', unit: '', display: '', symbol: 'ε_θ', desc: 'Noise the model predicts was added: ε_θ(x_t, t).', positive: false },
      sigma_t: { label: 'Step noise scale', unit: '', display: '', symbol: 'σ_t', desc: 'Standard deviation of the fresh noise added at this step.', positive: true },
      z: { label: 'Fresh noise draw', unit: '', display: '', symbol: 'z', desc: 'Fresh standard normal draw (0 for deterministic DDIM).', positive: false }
    },
    constants: {},
    equations: [
      { expr: 's_ab = sqrt(1 - alpha_bar)', label: 'Noise scale', note: 's_ab = √(1 − ᾱ_t).' },
      { expr: 'x_prev = (1/sqrt(alpha_t))*(x_t - beta_t/s_ab*epsilon_pred) + sigma_t*z', label: 'Reverse diffusion step', note: 'x_{t−1} = (1/√α_t)(x_t − β_t/s_ab·ε_θ) + σ_t·z, with s_ab = √(1 − ᾱ_t).' }
    ],
    defaultTarget: 'x_prev',
    examples: [
      {
        title: 'One denoising step',
        inputs: { x_t: 1.02, alpha_t: 0.95, beta_t: 0.05, alpha_bar: 0.60, epsilon_pred: 0.8, sigma_t: 0.224, z: 0.5 },
        target: 'x_prev',
        note: '√0.95 ≈ 0.975; √(1−0.60) ≈ 0.632; noise weight = 0.05/0.632 ≈ 0.079; x_prev ≈ (1/0.975)(1.02 − 0.079×0.8) + 0.224×0.5 ≈ (1/0.975)(0.957) + 0.112 ≈ 0.982 + 0.112 ≈ 1.09.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> The reverse (denoising) step computes x_{t−1} from x_t by subtracting the model\'s predicted noise, rescaling the signal by 1/√α_t, and adding fresh randomness σ_t·z. Running this from pure noise x_T down to x_0 generates a new sample. With z = 0 the process is deterministic (DDIM); with z ≠ 0 it is stochastic (DDPM).</p><p><strong>Worked numbers.</strong> x_t = 1.02, α_t = 0.95, β_t = 0.05, ᾱ_t = 0.60, ε_θ = 0.8, σ_t = √0.05 ≈ 0.224, z = 0.5: √α_t ≈ 0.975, √(1−ᾱ_t) ≈ 0.632, noise weight β_t/√(1−ᾱ_t) ≈ 0.079, so x_prev ≈ (1.02 − 0.079×0.8)/0.975 + 0.224×0.5 ≈ 0.982 + 0.112 ≈ 1.09.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
