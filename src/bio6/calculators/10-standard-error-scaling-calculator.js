/* BIO6 — Standard error: SE = σ/√n. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'standard-error-scaling-calculator',
    name: 'Standard error of the mean',
    topic: 'Omics and big data',
    topicIds: ['omics-and-big-data'],
    description:
      'Computes the standard error of the mean SE = σ/√n from the per-measurement standard deviation σ and sample count n. Solves for standard error, noise level, or sample size.',
    variables: {
      SE: { label: 'Standard error of the mean', unit: '', display: '', symbol: 'SE', desc: 'Uncertainty of the sample mean: SE = σ/√n.', positive: true },
      sigma: { label: 'Standard deviation of one measurement', unit: '', display: '', symbol: 'σ', desc: 'Spread of individual measurements (assay noise level).', positive: true },
      n: { label: 'Number of samples', unit: '', display: '', symbol: 'n', desc: 'Number of independent replicate measurements.', positive: true, integer: true }
    },
    constants: {},
    equations: [
      { expr: 'SE = sigma/sqrt(n)', label: 'Standard error', note: 'SE = σ/√n.' }
    ],
    defaultTarget: 'SE',
    examples: [
      {
        title: 'Standard error from sigma and n',
        inputs: { sigma: 2, n: 25 },
        target: 'SE',
        note: 'SE = 2/√25 = 2/5 = 0.4.'
      },
      {
        title: 'Samples needed for target SE',
        inputs: { sigma: 2, SE: 0.2 },
        target: 'n',
        note: 'n = (2/0.2)² = 100 samples.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> The standard error of the mean is SE = σ/√n: it falls with the square root of the sample size and linearly with measurement noise. 10× more samples gives only 1/√10 ≈ 0.32× the error; 10× less noise gives 0.1× the error. To reach a target SE, use n = (σ/SE)².</p><p><strong>Worked numbers.</strong> σ = 2, n = 25: SE = 2/5 = 0.4. To get SE = 0.2 with σ = 2: n = (2/0.2)² = 100.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
