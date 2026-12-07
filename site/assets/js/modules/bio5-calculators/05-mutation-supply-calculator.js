/* BIO5 — Mutation supply: n = t/g, M = N·μ, P = 1−(1−μ)^n. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'mutation-supply-calculator',
    name: 'Mutation supply',
    topic: 'Microbial evolution',
    topicIds: ['evolution-and-gene-transfer'],
    description:
      'Computes the number of generations n = t/g, the expected mutation supply M = N·μ, and the probability of at least one mutation P = 1−(1−μ)^n. Solves for generations, supply, mutation rate, time, or probability.',
    variables: {
      n: { label: 'Number of generations', unit: '', display: '', symbol: 'n', desc: 'Number of generations elapsed.', positive: true },
      t: { label: 'Time', unit: '', display: '', symbol: 't', desc: 'Total time elapsed.', positive: true },
      g: { label: 'Generation time', unit: '', display: '', symbol: 'g', desc: 'Time per generation.', positive: true },
      M: { label: 'Mutation supply', unit: '', display: '', symbol: 'M', desc: 'Expected number of mutations in the population, M = N·μ.', positive: true },
      N: { label: 'Population size', unit: '', display: '', symbol: 'N', desc: 'Number of cells (or genomes) in the population.', positive: true },
      mu: { label: 'Mutation rate', unit: '', display: '', symbol: 'μ', desc: 'Mutation rate per cell per generation.', positive: true, min: 0, max: 1 },
      P: { label: 'Probability of at least one mutation', unit: '', display: '', symbol: 'P', desc: 'Probability that at least one mutation occurs, P = 1−(1−μ)^n.', positive: true, min: 0, max: 1 }
    },
    constants: {},
    equations: [
      { expr: 'n = t/g', label: 'Number of generations', note: 'n = t/g.' },
      { expr: 'M = N*mu', label: 'Mutation supply', note: 'M = N·μ.' },
      { expr: 'P = 1-(1-mu)^n', label: 'Probability of at least one mutation', note: 'P = 1−(1−μ)^n.' }
    ],
    defaultTarget: 'M',
    examples: [
      {
        title: 'Mutation supply',
        inputs: { N: 1e9, mu: 1e-9 },
        target: 'M',
        note: 'M = 10⁹ × 10⁻⁹ = 1 expected mutation per generation.'
      },
      {
        title: 'Probability of at least one mutation',
        inputs: { mu: 1e-9, n: 20 },
        target: 'P',
        note: 'P = 1 − (1 − 10⁻⁹)^20 ≈ 2×10⁻⁸.'
      },
      {
        title: 'Generations from elapsed time and generation time',
        inputs: { t: 10, g: 2 },
        target: 'n',
        note: 'n = t/g = 10/2 = 5 generations.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> In a population of N cells with per-cell mutation rate μ, the expected mutation supply per generation is M = N·μ. Over n = t/g generations, the probability that at least one mutation occurs is P = 1−(1−μ)^n — the complement of no mutations in any of the n generations.</p><p><strong>Worked numbers.</strong> N = 10⁹, μ = 10⁻⁹ gives M = 1 expected mutation per generation. With n = 20 generations, P = 1 − (1 − 10⁻⁹)^20 ≈ 2×10⁻⁸.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
