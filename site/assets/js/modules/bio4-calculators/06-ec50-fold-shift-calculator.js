/* BIO4 — EC50 fold shift: EC50_variant = F·EC50_WT, F = d_WT/d_variant. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'ec50-fold-shift-calculator',
    name: 'EC50 fold shift',
    topic: 'Dose response and resistance',
    topicIds: ['laboratory-evolution'],
    description:
      'Computes the fold shift F in EC50 between a variant and wild type, EC50_variant = F·EC50_WT, where F = d_WT/d_variant is the ratio of effective doses. Solves for either EC50, the fold shift, or the dose ratio.',
    variables: {
      EC50_variant: { label: 'EC50 of variant', unit: '', display: '', symbol: 'EC50_variant', desc: 'Half-maximal effective concentration of the variant strain.', positive: true },
      EC50_WT: { label: 'EC50 of wild type', unit: '', display: '', symbol: 'EC50_WT', desc: 'Half-maximal effective concentration of the wild-type strain.', positive: true },
      F: { label: 'Fold shift', unit: '', display: '', symbol: 'F', desc: 'Ratio EC50_variant/EC50_WT; F > 1 means the variant needs a higher dose (resistance).', positive: true },
      d_WT: { label: 'Wild-type dose', unit: '', display: '', symbol: 'd_WT', desc: 'Effective dose for the wild type.', positive: true },
      d_variant: { label: 'Variant dose', unit: '', display: '', symbol: 'd_variant', desc: 'Effective dose for the variant.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'EC50_variant = F*EC50_WT', label: 'EC50 fold shift', note: 'EC50_variant = F·EC50_WT.' },
      { expr: 'F = d_WT/d_variant', label: 'Fold shift from doses', note: 'F = d_WT/d_variant.' }
    ],
    defaultTarget: 'EC50_variant',
    examples: [
      {
        title: 'Variant EC50 from fold shift',
        inputs: { EC50_WT: 5, F: 8 },
        target: 'EC50_variant',
        note: 'EC50_variant = 8·5 = 40; the variant is 8-fold less sensitive.'
      },
      {
        title: 'Fold shift from doses',
        inputs: { d_WT: 100, d_variant: 25 },
        target: 'F',
        note: 'F = 100/25 = 4; the variant is 4-fold shifted.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> A fold shift compares how much more (or less) of a compound a variant needs relative to wild type: EC50_variant = F·EC50_WT. The fold shift itself is the inverse ratio of effective doses, F = d_WT/d_variant, so a variant requiring a smaller dose has F < 1 (hypersensitivity) and one requiring more has F > 1 (resistance).</p><p><strong>Worked numbers.</strong> EC50_WT = 5 with F = 8 gives EC50_variant = 40. Doses d_WT = 100 and d_variant = 25 give F = 100/25 = 4.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
