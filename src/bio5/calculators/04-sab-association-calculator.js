/* BIO5 — Sørensen association index (pairwise form): S_AB = N_ij·N′_ij. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'sab-association-calculator',
    name: 'Sørensen association index',
    topic: 'Microbial ecology',
    topicIds: ['microbial-planet'],
    description:
      'Computes the Sørensen-style association index for one shared species: S_AB = N_ij·N′_ij, the product of abundances of a shared species in two samples. Samples sharing many abundant species score higher when summed across all shared species (S_AB = ΣN_ij·N′_ij); this calculator computes the contribution of a single shared species. Solves for the index or either abundance.',
    variables: {
      S_AB: { label: 'Association index', unit: '', display: '', symbol: 'S_AB', desc: 'Association index between samples A and B from shared-species abundances.', positive: true },
      N_ij: { label: 'Abundance in sample A', unit: '', display: '', symbol: 'N_ij', desc: 'Abundance (count or biomass) of a shared species in sample A.', positive: true },
      Np_ij: { label: 'Abundance in sample B', unit: '', display: '', symbol: 'N′_ij', desc: 'Abundance (count or biomass) of the same shared species in sample B.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'S_AB = N_ij*Np_ij', label: 'Association index', note: 'S_AB = N_ij·N′_ij (pairwise product form).' }
    ],
    defaultTarget: 'S_AB',
    examples: [
      {
        title: 'Association from two abundances',
        inputs: { N_ij: 40, Np_ij: 60 },
        target: 'S_AB',
        note: 'S_AB = 40 × 60 = 2400.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> The Sørensen-style association index sums the products of abundances of species shared between two samples: S_AB = ΣN_ij·N′_ij. Samples sharing many abundant species score higher; samples with no shared species score zero. The pairwise form S_AB = N_ij·N′_ij computes the contribution of one shared species.</p><p><strong>Worked numbers.</strong> N_ij = 40 in sample A and N′_ij = 60 in sample B gives S_AB = 40 × 60 = 2400.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
