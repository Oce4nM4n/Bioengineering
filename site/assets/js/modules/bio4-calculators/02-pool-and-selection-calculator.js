/* 02-pool-and-selection-calculator.js — allele and genotype frequencies of a population, Hardy-Weinberg expectations, one generation of selection, and the variance-to-mean ratio of the fluctuation test. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'gene-pool-and-selection-calculator',
    name: 'Gene pool calculator: Hardy-Weinberg and selection',
    topic: 'Darwinian framework',
    topicIds: ['darwinian-framework'],
    description:
      'Turns genotype counts into allele frequencies, Hardy-Weinberg expectations and one generation of selection, and reads a fluctuation test from a variance-to-mean ratio. Use it to ask how fast selection moves an allele, and whether a mutation arose before or after plating.',
    variables: {
      p: { label: 'Frequency of allele A', unit: '', symbol: 'p', desc: 'Allele A frequency per gene copy.', min: 0, max: 1 },
      q: { label: 'Frequency of allele a', unit: '', symbol: 'q', desc: 'Allele a frequency; q = 1 - p.', min: 0, max: 1 },
      N: { label: 'Individuals typed', unit: '', symbol: 'N', desc: 'Individuals whose genotype was scored.', positive: true, integer: true },
      N_AA: { label: 'AA individuals', unit: '', symbol: 'N(AA)', desc: 'Number of AA homozygotes.', min: 0, integer: true },
      N_Aa: { label: 'Aa individuals', unit: '', symbol: 'N(Aa)', desc: 'Number of heterozygotes.', min: 0, integer: true },
      N_aa: { label: 'aa individuals', unit: '', symbol: 'N(aa)', desc: 'Number of aa homozygotes.', min: 0, integer: true },
      f_AA: { label: 'Expected frequency of AA', unit: '', symbol: 'f(AA)', desc: 'Hardy-Weinberg expectation p².', min: 0, max: 1 },
      f_Aa: { label: 'Expected frequency of Aa', unit: '', symbol: 'f(Aa)', desc: 'Hardy-Weinberg expectation 2pq.', min: 0, max: 1 },
      f_aa: { label: 'Expected frequency of aa', unit: '', symbol: 'f(aa)', desc: 'Hardy-Weinberg expectation q².', min: 0, max: 1 },
      s: { label: 'Selection coefficient', unit: '', symbol: 's', desc: 'Fitness loss of the deleterious genotype; s = 1 is lethal.', min: 0, max: 1 },
      dp: { label: 'Change in p (recessive case)', unit: '', symbol: 'Δp', desc: 'One-generation change of p when a is the deleterious recessive allele.', min: -1, max: 1 },
      dp_dom: { label: 'Change in p (dominant case)', unit: '', symbol: 'Δp dom', desc: 'One-generation change of p when A is the deleterious dominant allele.', min: -1, max: 1 },
      p_new: { label: 'Frequency of A after one generation', unit: '', symbol: 'p′', desc: 'p + Δp after one round of selection.', min: 0, max: 1 },
      p_new_dom: { label: 'Frequency after one generation (dominant)', unit: '', symbol: 'p′ dom', desc: 'p + Δp dom after one round of selection.', min: 0, max: 1 },
      meanN: { label: 'Mean colony count', unit: '', symbol: 'mean N', desc: 'Average colonies per culture.', positive: true },
      varN: { label: 'Variance of colony counts', unit: '', symbol: 'Var(N)', desc: 'Sample variance of the colony counts.', min: 0 },
      R: { label: 'Variance-to-mean ratio', unit: '', symbol: 'R', desc: 'Var(N)/mean(N); far above 1 means the mutations arose before plating.', min: 0 }
    },
    constants: {},
    equations: [
      { expr: 'N = N_AA + N_Aa + N_aa', label: 'Sample size', note: 'N = N(AA) + N(Aa) + N(aa)' },
      { expr: 'p = (2*N_AA + N_Aa)/(2*N)', label: 'Frequency of allele A', note: 'p = (2N(AA) + N(Aa)) / 2N' },
      { expr: 'q = 1 - p', label: 'The two allele frequencies add up to one', note: 'q = 1 - p' },
      { expr: 'N_AA = (2*N*p - N_Aa)/2', label: 'AA count from the allele frequency', note: 'N(AA) = Np - N(Aa)/2' },
      { expr: 'N_Aa = 2*N*p - 2*N_AA', label: 'Heterozygote count from the allele frequency' },
      { expr: 'N_aa = N - N_AA - N_Aa', label: 'aa count by subtraction' },
      { expr: 'f_AA = p^2', label: 'Hardy-Weinberg expectation for AA', note: 'f(AA) = p²' },
      { expr: 'f_Aa = 2*p*q', label: 'Hardy-Weinberg expectation for Aa', note: 'f(Aa) = 2pq' },
      { expr: 'f_aa = q^2', label: 'Hardy-Weinberg expectation for aa', note: 'f(aa) = q²' },
      { expr: 'dp = s*p*q^2/(1-s*q^2)', label: 'One generation of selection, recessive deleterious a', note: 'Δp = s p q² / (1 - s q²)' },
      { expr: 'dp_dom = -s*p*q^2/(1-s+s*q^2)', label: 'One generation of selection, dominant deleterious A', note: 'Δp = -s p q² / (1 - s + s q²)' },
      { expr: 's = dp/(q^2*(p+dp))', label: 'Selection coefficient from an observed change', note: 's = Δp / (q² (p + Δp))' },
      { expr: 'p_new = p + dp', label: 'Allele frequency after one generation', note: 'p′ = p + Δp' },
      { expr: 'p_new_dom = p + dp_dom', label: 'Allele frequency after one generation, dominant case' },
      { expr: 'dp = p_new - p', label: 'The change is the difference of the two frequencies', note: 'Δp = p′ - p' },
      { expr: 'R = varN/meanN', label: 'Variance-to-mean ratio, fluctuation test', note: 'R = Var(N) / mean(N)' }
    ],
    defaultTarget: 'p',
    examples: [
      {
        title: 'Population sample: 600 individuals, 240 AA / 280 Aa / 80 aa',
        inputs: { N_AA: 240, N_Aa: 280, N_aa: 80 },
        target: 'p',
        note: 'Each individual contributes two gene copies, so p = (480 + 280)/1200 = 0.633 and q = 0.367.'
      },
      {
        title: 'Hardy-Weinberg expectation for the same sample',
        inputs: { N_AA: 240, N_Aa: 280, N_aa: 80 },
        target: 'f_Aa',
        note: 'p², 2pq and q² predict 241, 279 and 81 individuals out of 600.'
      },
      {
        title: 'Recessive deleterious allele: q = 0.10, s = 0.05',
        inputs: { p: 0.9, q: 0.1, s: 0.05 },
        target: 'dp',
        note: 'The allele is hidden in heterozygotes, so p moves by only +0.00045 per generation.'
      },
      {
        title: 'Dominant deleterious allele: p = 0.10, s = 0.05',
        inputs: { p: 0.1, q: 0.9, s: 0.05 },
        target: 'dp_dom',
        note: 'Every carrier is exposed, so the allele is removed about nine times faster: -0.0041 per generation.'
      },
      {
        title: 'Dominant deleterious allele: p = 0.50, s = 0.10',
        inputs: { p: 0.5, q: 0.5, s: 0.1 },
        target: 'dp_dom',
        note: 'Now A is itself dominant and 10 % less fit: Δp = −0.1·0.5·0.25/0.925 ≈ −1.35×10⁻² per generation, so it is purged quickly.'
      },
      {
        title: 'Back-calculate s from a measured change (recessive)',
        inputs: { p: 0.9, q: 0.1, dp: 0.00045 },
        target: 's',
        note: 'Inverting the recessive formula recovers s = 0.0500 (0.04997 from the rounded Δp).'
      },
      {
        title: 'Luria-Delbruck fluctuation test: ten cultures, mean 10, variance 10 000',
        inputs: { meanN: 10, varN: 10000 },
        target: 'R',
        note: 'R = 1000, far above 1: the mutations arose while the cultures grew, before plating.'
      }
    ],
    notes:
      '<p><strong>Counts to frequencies.</strong> Every individual carries two gene copies, so N individuals hold 2N copies: an AA contributes two A copies, an Aa one, an aa none. Hence \\(p = (2N_{AA} + N_{Aa})/(2N)\\) and \\(q = 1 - p\\). For 240 AA, 280 Aa and 80 aa: \\(p = (480 + 280)/1200 = 0.633\\), \\(q = 0.367\\).</p>' +
      '<p><strong>Hardy-Weinberg.</strong> With random mating an offspring takes two independent copies from the gene pool, so \\(f_{AA} = p^2 = 0.401\\), \\(f_{Aa} = 2pq = 0.464\\), \\(f_{aa} = q^2 = 0.134\\), that is 241, 279 and 81 of the 600 individuals. A mismatch means the population is not mating at random, or is under selection, migration or drift.</p>' +
      '<p><strong>Selection.</strong> A recessive deleterious a is exposed only in the aa fraction \\(q^2\\), so \\(\\Delta p = s p q^2/(1 - s q^2)\\): with \\(q = 0.10\\) and \\(s = 0.05\\) that is \\(+0.00045\\) per generation, and the allele survives for thousands of generations. A dominant deleterious A is exposed in every carrier, the denominator becomes the mean fitness \\(1 - s + s q^2\\), and with \\(p = 0.10\\), \\(s = 0.05\\): \\(\\Delta p = -0.0041\\) per generation, about nine times faster; at \\(p = q = 0.5\\) with \\(s = 0.1\\) the same calculation gives \\(-0.0125/0.925 = -1.35\\times10^{-2}\\) per generation. A dominant lethal allele goes in one generation; a recessive lethal one hides until it is common. The equation \\(s = \\Delta p/(q^2(p + \\Delta p))\\) inverts the recessive case, so a measured change gives s.</p>' +
      '<p><strong>Fluctuation test.</strong> Mutations after plating leave Poisson-like counts, variance about equal to the mean, so \\(R = Var(N)/mean(N) \\approx 1\\). Mutations before plating produce jackpots, \\(R \\gg 1\\). Here \\(R = 10\\,000/10 = 1000\\), so the mutations arose before plating.</p>' +
      '<p><strong>Limits.</strong> Hardy-Weinberg needs random mating, no drift and no mutation, migration or selection. The selection formulas assume viability selection, constant fitness and a large random sample of survivors; they fail as \\(|\\Delta p|\\) approaches 1 or s approaches 1. The fluctuation test needs the unbiased sample variance.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
