/* BIO4 — Genetic algorithm selection and mutation: P(x_i) = f(x_i)/Σf, p_mut = n_mut/N_genes. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'ga-selection-mutation-calculator',
    name: 'GA selection and mutation',
    topic: 'Evolutionary algorithms',
    topicIds: ['laboratory-evolution'],
    description:
      'Computes the selection probability of an individual, P(x_i) = f(x_i)/Σf(x_j), and the per-gene mutation probability, p_mut = n_mut/N_genes. Solves for selection probability, fitness, total fitness, mutation probability, mutation count, or gene count.',
    variables: {
      P_i: { label: 'Selection probability of individual i', unit: '', display: '', symbol: 'P(x_i)', desc: 'Probability that individual i is selected as a parent.', positive: true, min: 0, max: 1 },
      f_i: { label: 'Fitness of individual i', unit: '', display: '', symbol: 'f(x_i)', desc: 'Fitness score of individual i.', positive: true },
      f_sum: { label: 'Sum of all fitnesses', unit: '', display: '', symbol: 'Σf(x_j)', desc: 'Sum of fitnesses over all individuals in the population.', positive: true },
      p_mut: { label: 'Per-gene mutation probability', unit: '', display: '', symbol: 'p_mut', desc: 'Probability that a given gene mutates.', positive: true, min: 0, max: 1 },
      n_mut: { label: 'Number of mutations', unit: '', display: '', symbol: 'n_mut', desc: 'Expected number of mutated genes.', positive: true },
      N_genes: { label: 'Number of genes', unit: '', display: '', symbol: 'N_genes', desc: 'Total number of genes (loci) in the genome.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'P_i = f_i/f_sum', label: 'Selection probability', note: 'P(x_i) = f(x_i)/Σf(x_j).' },
      { expr: 'p_mut = n_mut/N_genes', label: 'Mutation probability', note: 'p_mut = n_mut/N_genes.' }
    ],
    defaultTarget: 'P_i',
    examples: [
      {
        title: 'Selection probability from fitness',
        inputs: { f_i: 25, f_sum: 100 },
        target: 'P_i',
        note: 'P(x_i) = 25/100 = 0.25.'
      },
      {
        title: 'Mutation probability from counts',
        inputs: { n_mut: 3, N_genes: 1000 },
        target: 'p_mut',
        note: 'p_mut = 3/1000 = 0.003.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> In a genetic algorithm, individuals are selected with probability proportional to fitness: P(x_i) = f(x_i)/Σf(x_j). The per-gene mutation probability is the expected number of mutations divided by the number of genes, p_mut = n_mut/N_genes.</p><p><strong>Worked numbers.</strong> Fitness f_i = 25 out of total f_sum = 100 gives P(x_i) = 0.25. Three mutations across N_genes = 1000 genes gives p_mut = 0.003 per gene.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
