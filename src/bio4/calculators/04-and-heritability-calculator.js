/* 04-and-heritability-calculator — GWAS significance (per-SNP Z-test vs the Bonferroni
   line) plus the heritability partition and its missing part. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'gwas-and-heritability-calculator',
    name: 'GWAS significance and heritability calculator',
    topic: 'Sources of genetic variability',
    topicIds: ['sources-of-genetic-variability'],
    description:
      'Per-SNP Z-test against the genome-wide Bonferroni line, then the heritability partition and its missing part.',
    variables: {
      beta: { label: 'Effect per allele', unit: 'cm', display: 'mm', symbol: 'β', desc: 'Trait change per allele.' },
      SE: { label: 'SE of β', unit: 'cm', display: 'mm', symbol: 'SE(β)', desc: 'Uncertainty in β.', positive: true },
      Z: { label: 'Z statistic', unit: '', symbol: 'Z', desc: 'β over its SE.' },
      P: { label: 'Two-sided p-value', unit: '', symbol: 'P', desc: 'Tail probability.', positive: true, max: 1 },
      H: { label: 'Manhattan height', unit: '', symbol: 'H', desc: '−log10(P) plotted.', min: 0 },
      m: { label: 'SNPs tested', unit: '', symbol: 'm', desc: 'Associations tested.', positive: true, min: 1 },
      alpha: { label: 'Genome-wide error rate', unit: '', symbol: 'α', desc: 'Error rate allowed.', positive: true, max: 1 },
      P_thr: { label: 'Threshold p-value', unit: '', symbol: 'P_thr', desc: 'Bonferroni threshold α/m.', positive: true, max: 1 },
      H_thr: { label: 'Genome-wide threshold', unit: '', symbol: 'H_thr', desc: 'Threshold −log10(α/m).', min: 0 },
      V_G: { label: 'Genetic variance', unit: 'm²', symbol: 'V_G', desc: 'Variance from genetics.', positive: true },
      V_P: { label: 'Phenotypic variance', unit: 'm²', symbol: 'V_P', desc: 'Total trait variance.', positive: true },
      V_E: { label: 'Environmental variance', unit: 'm²', symbol: 'V_E', desc: 'Non-genetic variance.', nonNegative: true, min: 0 },
      h2: { label: 'Broad-sense h²', unit: '', symbol: 'h²', desc: 'Genetic share.', nonNegative: true, min: 0, max: 1 },
      V_captured: { label: 'Variance captured', unit: 'm²', symbol: 'V_captured', desc: 'Part of V_G explained.', nonNegative: true, min: 0 },
      f_captured: { label: 'Share of V_G', unit: '', symbol: 'f_captured', desc: 'Fraction of V_G.', nonNegative: true, min: 0, max: 1 },
      missing: { label: 'Missing heritability', unit: '', symbol: 'missing', desc: 'Unexplained share.', nonNegative: true, min: 0, max: 1 }
    },
    constants: { pi: Math.PI },
    equations: [
      { expr: 'Z = beta/SE', label: 'Z-test statistic' },
      { expr: 'P = 2*exp(-abs(Z)^2/2)/sqrt(2*pi)*(0.3193815/(1+0.2316419*abs(Z)) - 0.3565638/(1+0.2316419*abs(Z))^2 + 1.7814779/(1+0.2316419*abs(Z))^3 - 1.8212560/(1+0.2316419*abs(Z))^4 + 1.3302744/(1+0.2316419*abs(Z))^5)', label: 'Two-sided p-value', note: 'P = 2Φ(−|Z|); Φ = normal CDF (Abramowitz & Stegun, error <1e-7)' },
      { expr: 'H = -log10(P)', label: 'Manhattan height' },
      { expr: 'P_thr = alpha/m', label: 'Threshold p-value' },
      { expr: 'H_thr = -log10(P_thr)', label: 'Genome-wide threshold', note: 'H_thr = −log10(α/m)' },
      { expr: 'h2 = V_G/V_P', label: 'Broad-sense heritability' },
      { expr: 'V_P = V_G + V_E', label: 'Variance partition' },
      { expr: 'V_G = h2*V_P', label: 'Genetic variance' },
      { expr: 'V_E = V_P*(1-h2)', label: 'Environmental variance' },
      { expr: 'V_captured = f_captured*V_G', label: 'Variance captured' },
      { expr: 'missing = h2 - V_captured/V_P', label: 'Missing heritability' },
      { expr: 'f_captured = (h2 - missing)*V_P/V_G', label: 'Share of V_G' }
    ],
    defaultTarget: 'P',
    examples: [
      { title: 'A real but not genome-wide peak (height locus)', inputs: { beta: 0.18, SE: 0.06, m: 1e6, alpha: 0.05 }, target: 'P', note: 'Z = 3.0, so P = 0.0027 — but 10⁶ SNPs at α = 0.05 need H = 7.30.' },
      { title: 'The genome-wide line for 10⁶ SNPs', inputs: { m: 1e6, alpha: 0.05 }, target: 'H_thr', note: 'H_thr = −log10(0.05/10⁶) = 7.30, i.e. P_thr = 5×10⁻⁸.' },
      { title: 'A genome-wide significant peak (Z = 5.6)', inputs: { beta: 0.168, SE: 0.03, m: 1e6, alpha: 0.05 }, target: 'H', note: 'Same β per allele, measured twice as precisely: Z = 5.6, P ≈ 2.1e-8, H ≈ 7.67, clearing the line at H_thr = 7.30.' },
      { title: 'Height heritability and the missing fraction', inputs: { V_P: 3.0e-3, V_G: 1.2e-3, f_captured: 0.3 }, target: 'missing', note: 'h² = 0.40; hits explaining 30 % of V_G explain 12 % of V_P, leaving 28 % missing.' },
      { title: 'Back-solve: share of V_G explained', inputs: { h2: 0.4, missing: 0.28, V_P: 3.0e-3, V_G: 1.2e-3 }, target: 'f_captured', note: '(0.40 − 0.28)×3.0×10⁻³/1.2×10⁻³ = 0.30.' }
    ],
    notes:
      '<p><strong>Why.</strong> Under the null of no effect β is centred on zero with spread SE(β), so \\(Z = \\beta/SE(\\beta)\\) is standard normal and \\(P = 2\\Phi(-|Z|)\\) its two-sided tail; a Manhattan plot is that stretched, \\(H = -\\log_{10}(P)\\), so height 8 is p ≈ 10⁻⁸.</p><p><strong>The line.</strong> Testing m SNPs at level α each makes the family-wise error rate about mα, so the threshold is \\(P_{thr} = \\alpha/m\\) and the line is \\(H_{thr} = -\\log_{10}(\\alpha/m)\\): for m = 10⁶ SNPs at α = 0.05, P_thr = 5×10⁻⁸ and H_thr = 7.30 (6.30 for m = 10⁵).</p><p><strong>The example.</strong> β = 0.18 cm with SE = 0.06 cm gives Z = 3.0, P = 0.0027, H = 2.57 — a real 1 % peak, far below the genome-wide line. For height, V_P = 3.0×10⁻³ m² and V_G = 1.2×10⁻³ m² give \\(h^2 = 0.40\\) and V_E = 1.8×10⁻³ m²; hits explaining 30 % of V_G explain 12 % of V_P, so \\(missing = 0.40 - 0.12 = 0.28\\): a quarter of the variance is genetic but unexplained.</p><p><strong>Limits.</strong> The Z-test assumes independent, normally distributed genotypes; relatedness and cryptic structure inflate the null, hence mixed models or genomic control. Bonferroni is conservative under linkage disequilibrium, and the two-sided tail uses the Abramowitz & Stegun 26.2.17 polynomial, which is good to about five digits at Z = 3 and about 0.3 % relative error at Z = 5.6. The h² is broad-sense while GWAS hits tag only additive variation, so some missing heritability is non-additive or poorly tagged; V_G and V_P are population specific, so h² is not a trait property.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
