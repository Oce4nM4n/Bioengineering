/* BIO4 — Background extinction rate: L_bg = r_bg·Δt·100%. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'background-extinction-rate-calculator',
    name: 'Background extinction level',
    topic: 'Extinction and biodiversity',
    topicIds: ['biodiversity-and-mass-extinction'],
    description:
      'Computes the background extinction level L_bg = r_bg·Δt·100% over a time interval Δt, using the background extinction rate r_bg ≈ 2×10⁻⁶ per year. Solves for extinction level, rate, or time.',
    variables: {
      r_bg: { label: 'Background extinction rate', unit: '', display: '', symbol: 'r_bg', desc: 'Background extinction rate, in extinctions per species per year; approximately 2×10⁻⁶ per species-year.', positive: true, min: 0 },
      L_bg: { label: 'Background extinction level', unit: '%', display: '', symbol: 'L_bg', desc: 'Percentage of species lost over Δt at the background rate.', positive: true, min: 0 },
      delta_t: { label: 'Time interval', unit: '', display: '', symbol: 'Δt', desc: 'Time interval over which extinctions accumulate, in years.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'L_bg = r_bg*delta_t*100', label: 'Background extinction level', note: 'L_bg = r_bg·Δt·100%.' }
    ],
    defaultTarget: 'L_bg',
    examples: [
      {
        title: 'Extinction level over a million years',
        inputs: { r_bg: 2e-6, delta_t: 1e6 },
        target: 'L_bg',
        note: 'L_bg = 2×10⁻⁶ × 10⁶ × 100% = 200%.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> The background extinction rate r_bg ≈ 2×10⁻⁶ per species per year is the slow, normal rate of extinction between mass-extinction events. Over an interval Δt (in years), the fraction of species lost is r_bg·Δt, expressed as a percentage by multiplying by 100.</p><p><strong>Worked numbers.</strong> r_bg = 2×10⁻⁶ per species-year over Δt = 10⁶ years gives L_bg = 2×10⁻⁶ × 10⁶ × 100% = 200% — meaning the expected number of background extinctions over that interval equals twice the standing diversity (a per-species rate, so it can exceed 100% across many species).</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
