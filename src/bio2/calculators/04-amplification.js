/* 04-amplification — PCR amplification: copies after n cycles, the cycles needed
   to reach a target copy number, and the mass of the product DNA. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'pcr-amplification',
    name: 'PCR amplification calculator',
    topic: 'PCR and Sequencing',
    topicIds: ['pcr-sequencing'],
    description:
      'Works out how many copies of a PCR amplicon you have after n cycles, how many cycles you need to reach a target copy number, and how much DNA that weighs. Use it to design cloning and qPCR reactions, to size a gel band, or to recover the efficiency of a reaction from a measured copy number.',
    variables: {
      Nn: { label: 'Amplicon copies after n cycles', unit: 'molecules', display: 'molecules', symbol: 'Nₙ', desc: 'Double-stranded amplicon molecules in the tube once the reaction is finished.', positive: true },
      N0: { label: 'Starting template copies', unit: 'molecules', display: 'molecules', symbol: 'N₀', desc: 'Target molecules in the tube before the first cycle.', positive: true },
      Nt: { label: 'Target copy number', unit: 'molecules', display: 'molecules', symbol: 'Nₜ', desc: 'The number of copies you want to end up with; the calculator finds the cycles needed to get there.', positive: true },
      E: { label: 'Per-cycle efficiency', unit: '', display: '', symbol: 'E', desc: 'Fraction of the templates copied in each cycle: 1 is perfect doubling, 0.9 is typical.', min: 0, max: 1 },
      n: { label: 'Number of cycles', unit: 'generations', display: 'generations', symbol: 'n', desc: 'Rounds of denaturation, annealing and extension.', min: 0, max: 45 },
      Lamp: { label: 'Amplicon length', unit: '', display: '', symbol: 'L_amp', desc: 'Length of the amplicon in base pairs (bp).', positive: true, min: 1 },
      mDNA: { label: 'Mass of product', unit: 'g', display: 'ng', symbol: 'm_DNA', desc: 'Total mass of amplicon DNA in the tube.', positive: true }
    },
    constants: {
      NA: 6.02214076e23,
      Mbp: 660
    },
    equations: [
      { expr: 'Nn = N0*(1+E)^n', label: 'Copies after n cycles', note: 'N_n = N_0 (1+E)^n — every cycle multiplies the copy number by (1+E).' },
      { expr: 'n = ln(Nn/N0)/ln(1+E)', label: 'Cycles needed to reach N_n copies', note: 'n = ln(N_n/N_0)/ln(1+E).' },
      { expr: 'N0 = Nn/(1+E)^n', label: 'Starting template copies', note: 'N_0 = N_n/(1+E)^n.' },
      { expr: 'E = (Nn/N0)^(1/n) - 1', label: 'Per-cycle efficiency', note: 'E = (N_n/N_0)^(1/n) - 1.' },
      { expr: 'n = ln(Nt/N0)/ln(1+E)', label: 'Cycles needed to reach the target copy number', note: 'n = ln(N_t/N_0)/ln(1+E).' },
      { expr: 'Nn = N0*2^n', label: 'Ideal amplification (E = 1)', note: 'N_n = N_0 2^n — the perfect-doubling case.' },
      { expr: 'mDNA = Nn*Lamp/NA*Mbp', label: 'Mass of product', note: 'm = N_n L_amp M_bp / N_A.' }
    ],
    defaultTarget: 'Nn',
    examples: [
      {
        title: 'One target duplex, 30 ideal cycles',
        inputs: { N0: 1, n: 30, E: 1 },
        target: 'Nn',
        note: 'A single template is enough: 2^30 = 1.07 x 10^9 copies, which is what you finally see as a band on a gel.'
      },
      {
        title: 'Cloning PCR: 10 templates to 10^6 copies at 90 % efficiency',
        inputs: { N0: 10, Nt: 1000000, E: 0.9 },
        target: 'n',
        note: 'n = ln(10^6/10)/ln(1.9) = 11.51/0.642 = 17.94, so 18 cycles turn ten templates into a million copies.'
      },
      {
        title: 'A 2000 bp amplicon after 30 ideal cycles',
        inputs: { N0: 1, n: 30, E: 1, Lamp: 2000 },
        target: 'mDNA',
        note: '1.07 x 10^9 copies of a 2 kb product weigh 2.35 ng — a faint band, but a comfortable amount to clone from.'
      }
    ],
    notes:
      '<p><strong>Why the law works.</strong> In every cycle each template molecule is copied once, so a perfect reaction doubles the population. With a per-cycle efficiency \\(E\\) — the fraction of templates copied productively — the copy number is multiplied by \\(1+E\\) per round, and after \\(n\\) cycles \\(N_n = N_0(1+E)^n\\). Taking logarithms gives the cycle count \\(n = \\ln(N_n/N_0)/\\ln(1+E)\\), and rearranging once more gives the starting template \\(N_0 = N_n/(1+E)^n\\) or the efficiency \\(E = (N_n/N_0)^{1/n}-1\\).</p><p><strong>The arithmetic.</strong> One target duplex, 30 ideal cycles: \\(N_n = 1 \\times 2^{30} = 1.07 \\times 10^9\\) copies. Ten templates at 90 % efficiency until \\(10^6\\) copies exist: \\(n = \\ln(10^6/10)/\\ln(1.9) = 11.51/0.642 = 17.94\\), i.e. 18 cycles. A 2000 bp amplicon after 30 ideal cycles weighs \\(m = N_n L_{amp} M_{bp}/N_A = 1.07 \\times 10^9 \\times 2000 \\times 660/(6.022 \\times 10^{23}) = 2.35 \\times 10^{-9}\\) g, that is 2.35 ng of DNA.</p><p><strong>Where it stops being true.</strong> The model assumes one clean target in a closed tube. It ignores competition between templates, primer and dNTP depletion, product re-annealing, and the plateau that sets in after roughly 30 cycles; efficiency is not really constant either, since it is set in the first few cycles and then drifts as the mix changes. The copy number is a molecule count, so the mass additionally needs the amplicon length and the molar mass per base pair \\(M_{bp} = 660\\) g/mol. In the lab the efficiency is measured from the slope of a log-versus-cycle plot, \\(E = 10^{slope}-1\\): slope 0 means no amplification, slope 1 means perfect doubling.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
