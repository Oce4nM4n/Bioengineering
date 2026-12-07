/* BIO5 — Selection on resistance: p_t/(1−p_t) = (p_0/(1−p_0))·e^((s−1)·ln2·g·t). */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'selection-on-resistance-calculator',
    name: 'Selection on resistance',
    topic: 'Antibiotic resistance',
    topicIds: ['evolution-and-gene-transfer'],
    description:
      'Models allele-frequency change under selection: odds_t = odds_0·e^((s−1)·ln2·g·t), where odds = p/(1−p), s is the selection coefficient (relative fitness ratio), g is generations per unit time, and t is time. The ln2 factor converts generations to the exponential growth rate μ = ln2·g used in the lecture slides and the resistance-kill sim. Solves for final frequency, initial frequency, selection coefficient, or time.',
    variables: {
      p_t: { label: 'Resistance allele frequency at time t', unit: '', display: '', symbol: 'p_t', desc: 'Frequency of the resistance allele after time t.', positive: true, min: 0, max: 1 },
      p_0: { label: 'Initial resistance allele frequency', unit: '', display: '', symbol: 'p_0', desc: 'Frequency of the resistance allele at time 0.', positive: true, min: 0, max: 1 },
      s: { label: 'Selection coefficient', unit: '', display: '', symbol: 's', desc: 'Selection coefficient; s > 1 favors the resistance allele, s < 1 disfavors it.', positive: true },
      g: { label: 'Generations per unit time', unit: '', display: '', symbol: 'g', desc: 'Number of generations per unit time.', positive: true },
      t: { label: 'Time', unit: '', display: '', symbol: 't', desc: 'Elapsed time.', positive: true },
      odds_t: { label: 'Odds at time t', unit: '', display: '', symbol: 'odds_t', desc: 'Odds of the resistance allele at time t: p_t/(1−p_t).', positive: true },
      odds_0: { label: 'Initial odds', unit: '', display: '', symbol: 'odds_0', desc: 'Initial odds of the resistance allele: p_0/(1−p_0).', positive: true }
    },
    constants: {
      LN2: 0.693
    },
    equations: [
      { expr: 'odds_t = p_t/(1-p_t)', label: 'Odds at time t', note: 'odds_t = p_t/(1−p_t).' },
      { expr: 'p_t = odds_t/(1+odds_t)', label: 'Frequency from odds', note: 'p_t = odds_t/(1+odds_t).' },
      { expr: 'odds_0 = p_0/(1-p_0)', label: 'Initial odds', note: 'odds_0 = p_0/(1−p_0).' },
      { expr: 'odds_t = odds_0*exp((s-1)*LN2*g*t)', label: 'Odds under selection', note: 'odds_t = odds_0·e^((s−1)·ln2·g·t).' }
    ],
    defaultTarget: 'p_t',
    examples: [
      {
        title: 'Resistance frequency after selection',
        inputs: { p_0: 0.01, s: 1.1, g: 10, t: 5 },
        target: 'p_t',
        note: 'odds_0 = 0.01/0.99 ≈ 0.0101; odds_t = 0.0101·e^(0.1×0.693×10×5) = 0.0101·e^3.47 ≈ 0.342; p_t = 0.342/1.342 ≈ 0.25.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Under selection, the allele odds (p/(1−p)) multiply by e^((s−1)·ln2·g·t) per unit time: odds_t = odds_0·e^((s−1)·ln2·g·t). The ln2 factor converts generations (g·t) to the exponential growth rate μ = ln2·g used in the lecture slides. With s > 1 the resistance allele increases; with s < 1 it declines. Convert between frequency and odds using p = odds/(1+odds) and odds = p/(1−p).</p><p><strong>Worked numbers.</strong> p_0 = 0.01, s = 1.1, g = 10, t = 5: odds_0 = 0.01/0.99 ≈ 0.0101, odds_t = 0.0101·e^(0.1×0.693×10×5) = 0.0101·e^3.47 ≈ 0.342, p_t = 0.342/(1+0.342) ≈ 0.25.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
