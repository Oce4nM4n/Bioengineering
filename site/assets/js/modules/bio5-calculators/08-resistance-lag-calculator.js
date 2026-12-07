/* BIO5 — Resistance lag: Δt = t_res − t_launch. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'resistance-lag-calculator',
    name: 'Resistance lag',
    topic: 'Antibiotic resistance',
    topicIds: ['evolution-and-gene-transfer'],
    description:
      'Computes the resistance lag Δt = t_res − t_launch, the time between treatment launch and resistance detection. Solves for lag, detection time, or launch time.',
    variables: {
      delta_t: { label: 'Resistance lag', unit: '', display: '', symbol: 'Δt', desc: 'Time between treatment launch and resistance detection.', positive: false },
      t_res: { label: 'Resistance detection time', unit: '', display: '', symbol: 't_res', desc: 'Time at which resistance is detected.', positive: true },
      t_launch: { label: 'Treatment launch time', unit: '', display: '', symbol: 't_launch', desc: 'Time at which treatment was launched.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'delta_t = t_res-t_launch', label: 'Resistance lag', note: 'Δt = t_res − t_launch.' }
    ],
    defaultTarget: 'delta_t',
    examples: [
      {
        title: 'Lag from detection and launch times',
        inputs: { t_res: 10, t_launch: 2 },
        target: 'delta_t',
        note: 'Δt = 10 − 2 = 8 days.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> The resistance lag is simply the difference between the time resistance is detected and the time treatment was launched: Δt = t_res − t_launch. A positive lag means resistance was detected after launch; a negative lag means resistance was already present at launch.</p><p><strong>Worked numbers.</strong> t_res = 10 days, t_launch = 2 days: Δt = 10 − 2 = 8 days.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
