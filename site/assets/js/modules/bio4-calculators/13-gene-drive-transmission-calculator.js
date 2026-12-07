/* BIO4 — Gene drive transmission: t = (1+c)/2, Δp = c·p(1−p). */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'gene-drive-transmission-calculator',
    name: 'Gene drive transmission',
    topic: 'Gene drive and population genetics',
    topicIds: ['ecosystem-engineering'],
    description:
      'Computes the gene-drive transmission rate t = (1+c)/2 from the conversion rate c, and the allele-frequency change Δp = c·p(1−p). Solves for transmission rate, conversion rate, frequency change, or allele frequency.',
    variables: {
      t: { label: 'Transmission rate', unit: '', display: '', symbol: 't', desc: 'Probability that a gene-drive allele is transmitted to offspring.', positive: true, min: 0, max: 1 },
      c: { label: 'Conversion rate', unit: '', display: '', symbol: 'c', desc: 'Rate at which the wild-type allele is converted to the drive allele in heterozygotes.', positive: true, min: 0, max: 1 },
      delta_p: { label: 'Allele-frequency change', unit: '', display: '', symbol: 'Δp', desc: 'Change in drive-allele frequency per generation.', positive: false },
      p: { label: 'Drive allele frequency', unit: '', display: '', symbol: 'p', desc: 'Current frequency of the drive allele in the population.', positive: true, min: 0, max: 1 }
    },
    constants: {},
    equations: [
      { expr: 't = (1+c)/2', label: 'Transmission rate', note: 't = (1+c)/2.' },
      { expr: 'delta_p = c*p*(1-p)', label: 'Allele-frequency change', note: 'Δp = c·p(1−p).' }
    ],
    defaultTarget: 't',
    examples: [
      {
        title: 'Transmission from conversion rate',
        inputs: { c: 0.9 },
        target: 't',
        note: 't = (1+0.9)/2 = 0.95.'
      },
      {
        title: 'Frequency change from conversion and frequency',
        inputs: { c: 0.9, p: 0.1 },
        target: 'delta_p',
        note: 'Δp = 0.9 × 0.1 × (1 − 0.1) = 0.9 × 0.09 = 0.081.'
      },
      {
        title: 'Drive frequency from conversion and frequency change',
        inputs: { c: 0.9, delta_p: 0.081 },
        target: 'p',
        note: '0.081 = 0.9 × p × (1 − p) gives p = 0.1 (the smaller root; p = 0.9 is the symmetric high-frequency solution).'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> A gene drive converts the wild-type allele to the drive allele with probability c in heterozygotes, so the transmission rate is t = (1+c)/2 (Mendelian 1/2 plus conversion c/2). The allele-frequency change per generation is Δp = c·p(1−p), largest at p = 0.5.</p><p><strong>Worked numbers.</strong> c = 0.9 gives t = (1+0.9)/2 = 0.95 transmission. At p = 0.1, Δp = 0.9 × 0.1 × 0.9 = 0.081 per generation.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
