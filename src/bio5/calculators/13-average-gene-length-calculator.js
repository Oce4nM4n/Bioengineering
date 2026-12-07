/* BIO5 — Average gene length: L̄_gene = L_genome/n_genes. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'average-gene-length-calculator',
    name: 'Average gene length',
    topic: 'Genomes and genes',
    topicIds: ['omics-and-microbiomes'],
    description:
      'Computes the average gene length L̄_gene = L_genome/n_genes from genome length and gene count. Solves for average length, genome length, or gene count.',
    variables: {
      L_gene: { label: 'Average gene length', unit: 'bp', display: '', symbol: 'L̄_gene', desc: 'Mean length of a gene in base pairs.', positive: true },
      L_genome: { label: 'Genome length', unit: 'bp', display: '', symbol: 'L_genome', desc: 'Total length of the genome in base pairs.', positive: true },
      n_genes: { label: 'Number of genes', unit: '', display: '', symbol: 'n_genes', desc: 'Number of genes in the genome.', positive: true, integer: true }
    },
    constants: {},
    equations: [
      { expr: 'L_gene = L_genome/n_genes', label: 'Average gene length', note: 'L̄_gene = L_genome/n_genes.' }
    ],
    defaultTarget: 'L_gene',
    examples: [
      {
        title: 'Average gene length from genome and gene count',
        inputs: { L_genome: 5e6, n_genes: 5000 },
        target: 'L_gene',
        note: 'L̄_gene = 5×10⁶/5000 = 1000 bp.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> If genes tile the genome without gaps, the average gene length is the genome length divided by the gene count: L̄_gene = L_genome/n_genes. Real genomes have intergenic regions, so this is a lower-bound estimate of the average gene length.</p><p><strong>Worked numbers.</strong> L_genome = 5×10⁶ bp with n_genes = 5000 gives L̄_gene = 5×10⁶/5000 = 1000 bp.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
