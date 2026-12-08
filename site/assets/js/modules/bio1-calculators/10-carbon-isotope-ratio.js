/* BIO1 — Carbon isotope ratio 13C/12C and delta-13C. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-carbon-isotope-ratio',
    name: 'Carbon isotope ratio and delta-13C',
    topic: 'Origin of life',
    topicIds: ['origin-of-life'],
    description:
      'Computes the 13C/12C atom ratio R = f13/f12, the atom fractions f13 and f12, and the deviation delta-13C of a sample from the VPDB standard. Used to read the 4.1-Ga zircon graphite inclusion as evidence of selective carbon processing.',
    variables: {
      R: { label: 'Isotope ratio 13C/12C', unit: '', display: '', symbol: 'R', desc: 'Unitless 13C/12C atom ratio; about 0.011 for ordinary Earth carbon.', positive: true },
      f13: { label: 'Atom fraction of 13C', unit: '', display: '', symbol: 'f_{13}', desc: 'Share of all carbon atoms that are 13C; f13 + f12 = 1.', min: 0, max: 1 },
      f12: { label: 'Atom fraction of 12C', unit: '', display: '', symbol: 'f_{12}', desc: 'Share of all carbon atoms that are 12C; f13 + f12 = 1.', min: 0, max: 1 },
      N13: { label: 'Number of 13C atoms', unit: 'molecules', display: '', symbol: 'N(^{13}C)', desc: 'Count of carbon-13 atoms measured in the sample.', positive: true },
      N12: { label: 'Number of 12C atoms', unit: 'molecules', display: '', symbol: 'N(^{12}C)', desc: 'Count of carbon-12 atoms measured in the sample.', positive: true },
      delta13C: { label: 'delta-13C', unit: '', display: '', symbol: '\\delta^{13}C', desc: 'Deviation of the sample ratio from the VPDB standard, in per mil; positive means 13C-enriched.' }
    },
    constants: {
      R_std: 0.0112372
    },
    equations: [
      { expr: 'R = N13/N12', label: 'Isotope ratio from atom counts', note: 'R = N(13C)/N(12C); percentages cancel, only atom counts matter.' },
      { expr: 'R = f13/f12', label: 'Isotope ratio from atom fractions', note: 'R = f13/f12.' },
      { expr: 'f13 = R/(1+R)', label: '13C atom fraction from the ratio', note: 'f13 = R/(1+R).' },
      { expr: 'f12 = 1/(1+R)', label: '12C atom fraction from the ratio', note: 'f12 = 1/(1+R); complements f13.' },
      { expr: 'delta13C = (R/R_std - 1)*1000', label: 'delta-13C against VPDB', note: 'delta-13C = (R_sample/R_std − 1) × 1000, in per mil.' },
      { expr: 'R = R_std*(1 + delta13C/1000)', label: 'Ratio from delta-13C', note: 'Invert delta-13C to recover the sample ratio.' }
    ],
    defaultTarget: 'R',
    examples: [
      {
        title: '4.1-Ga zircon graphite: 1.30% 13C, 98.70% 12C',
        inputs: { f13: 0.0130, f12: 0.9870 },
        target: 'delta13C',
        note: 'R = 1.30/98.70 = 0.01317; delta-13C = (0.01317/0.0112372 − 1) × 1000 ≈ +172 per mil: 13C-enriched, evidence that 12C was preferentially consumed.'
      },
      {
        title: '13C atom count from isotope ratio and 12C count',
        inputs: { R: 0.01317, N12: 9870 },
        target: 'N13',
        note: 'N13 = R × N12 = 0.01317 × 9870 ≈ 130 atoms of 13C.'
      },
      {
        title: '12C atom count from isotope ratio and 13C count',
        inputs: { R: 0.01317, N13: 130 },
        target: 'N12',
        note: 'N12 = N13 / R = 130 / 0.01317 ≈ 9870 atoms of 12C.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> The isotope ratio \\(R = {}^{13}\\mathrm C/{}^{12}\\mathrm C = f_{13}/f_{12}\\) compares heavy to light carbon atoms in a sample; percentages cancel, so only atom counts matter. Because \\(f_{13} + f_{12} = 1\\), the fractions follow from the ratio as \\(f_{13} = R/(1+R)\\) and \\(f_{12} = 1/(1+R)\\). The deviation from a standard is reported as \\(\\delta^{13}\\mathrm C = (R_{sample}/R_{std} - 1)\\times 1000\\) per mil against VPDB (\\(R_{std} = 0.0112372\\)); a positive value means enrichment in the heavy isotope.</p><p><strong>Worked numbers.</strong> A graphite inclusion with 1.30% 13C and 98.70% 12C gives \\(R = 1.30/98.70 = 0.01317\\), and \\(\\delta^{13}\\mathrm C = (0.01317/0.0112372 - 1)\\times 1000 \\approx +172\\) per mil — about 17% more 13C than VPDB, read as selective carbon processing rather than primordial carbon.</p><p><strong>Caveats.</strong> Percentages must be atom %, not mass % (13C is 8% heavier than 12C). Only 12C and 13C are counted. A high 13C/12C is evidence of selective processing in a mineral inclusion, not proof of life itself, and 4.1 Ga is the earliest date for carbon processing, not the date of life.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
