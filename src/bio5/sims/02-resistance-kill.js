/* sim-resistance-kill — mutation supply, selection sweep and a kill curve with a persister tail. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.sims.register({
    id: 'sim-resistance-kill',
    name: 'Resistance: mutation supply, selection sweep, kill curve',
    topic: 'Evolution and gene transfer',
    topicIds: ['evolution-and-gene-transfer', 'antibiotics-and-resistance'],
    description:
      'Follow a rare resistant mutant from its first appearance (M = Nμ mutants per generation) through the odds-form selection sweep, then add drug: the sensitive bulk falls as a straight line on log10 CFU and the survivors settle on a plateau.',
    model:
      '<p><b>Mutation supply.</b> Rate \\(\\mu\\) per cell per generation in \\(N\\) cells gives \\(M = N\\mu\\) mutants per generation; with growth rate \\(\\mu_g\\), \\(g = \\ln 2/\\mu_g\\) and \\(n = t/g = \\mu_g t/\\ln 2\\) generations pass in \\(t\\) h.</p>' +
      '<p><b>Selection (odds form).</b> With fitness ratio \\(s\\), frequency rises in odds: \\(\\frac{p_t}{1-p_t} = \\frac{p_0}{1-p_0} e^{(s-1)\\mu_g t}\\), so \\(p_t = \\frac{p_0E}{1-p_0+p_0E}\\), \\(E = e^{(s-1)\\mu_g t}\\). Odds space is a straight line of slope \\((s-1)\\mu_g\\); setting \\(p_t = 0.5\\) gives \\(t_{50} = \\frac{\\ln[(1-p_0)/p_0]}{(s-1)\\mu_g}\\).</p>' +
      '<p><b>Kill curve.</b> After drug is added, sensitive cells die at rate \\(k\\) (h⁻¹): \\(N_t = N_0 10^{-kt}\\), \\(R = \\log_{10}(N_0/N_t) = kt\\). A fixed persister fraction \\(f_p^0 = 10^{-3}\\) and the resistant mutants \\(p_t\\) survive: \\(N_t = N[p_t + (1-p_t)f_p^0 + (1-p_t)(1-f_p^0)10^{-kt}]\\), flattening onto a plateau; \\(f_p = N_{regrow}/N_{measured} = N_t/N\\).</p>' +
      '<p><b>Assumptions.</b> Selection runs before the drug is added, so \\(p_t\\) sets the tail height; the sweep ignores new mutation while it runs (\\(M\\) gives the supply rate) and assumes no back-mutation or drift.</p>',
    params: [
      { id: 'mu', label: 'Mutation rate per cell per generation', symbol: 'μ', min: 1e-9, max: 1e-3, step: 1e-9, value: 1e-7, unit: '1', description: 'Per division. Realistic 10⁻⁸–10⁻⁶ (type 1e-8).' },
      { id: 'N', label: 'Population size', symbol: 'N', min: 1e6, max: 1e12, step: 1e6, value: 1e10, unit: 'cells', description: 'Sets M = Nμ and the CFU axis.' },
      { id: 's', label: 'Fitness ratio resistant / sensitive', symbol: 's', min: 1.01, max: 3, step: 0.01, value: 1.2, unit: '1', description: 'Advantage s − 1: sets sweep speed and t₅₀.' },
      { id: 'mu_g', label: 'Specific growth rate', symbol: 'μ_g', min: 0.05, max: 2, step: 0.01, value: 0.5, unit: 'h⁻¹', description: 'In (s−1)μ_g t and in n = μ_g t/ln 2.' },
      { id: 'p_0', label: 'Initial resistant fraction', symbol: 'p₀', min: 1e-6, max: 0.5, step: 1e-6, value: 1e-4, unit: '1', description: 'A tenfold drop adds ln(10) ≈ 2.3 to t₅₀.' },
      { id: 't', label: 'Elapsed time', symbol: 't', min: 0, max: 200, step: 1, value: 48, unit: 'h', description: 'Indexes sweep, generations n and kill curve.' },
      { id: 'k', label: 'Kill rate constant', symbol: 'k', min: 0.01, max: 0.5, step: 0.01, value: 0.05, unit: 'h⁻¹', description: 'Kill rate of sensitive cells; slope R = kt.' }
    ],
    compute: function (p) {
      var L2 = Math.LN2, fp0 = 1e-3;
      var n = p.mu_g * p.t / L2, M = p.N * p.mu;
      var x = (p.s - 1) * p.mu_g * p.t, E = x > 700 ? Infinity : Math.exp(x);
      var pt = E === Infinity ? 1 : p.p_0 * E / (1 - p.p_0 + p.p_0 * E);
      var t50 = Math.log((1 - p.p_0) / p.p_0) / ((p.s - 1) * p.mu_g);
      var lO = Math.log10(p.p_0 / (1 - p.p_0)), sl = (p.s - 1) * p.mu_g / Math.LN10;
      var tail = pt + (1 - pt) * fp0, bulk = (1 - pt) * (1 - fp0);
      function surv(t) { return p.N * (tail + bulk * Math.pow(10, -p.k * t)); }
      var sw = [], od = [], kl = [], kb = [], i, t, Ex, Ee, pv;
      for (i = 0; i <= 200; i++) {
        t = i; Ex = (p.s - 1) * p.mu_g * t; Ee = Ex > 700 ? Infinity : Math.exp(Ex);
        pv = Ee === Infinity ? 1 : p.p_0 * Ee / (1 - p.p_0 + p.p_0 * Ee);
        sw.push([t, pv]); od.push([t, lO + sl * t]);
        if (i % 2 === 0) {
          kl.push([t, Math.log10(surv(t))]);
          if (bulk > 0) kb.push([t, Math.log10(p.N * bulk * Math.pow(10, -p.k * t))]);
        }
      }
      var ks = [{ label: 'Survivors (resistant + persisters + bulk)', points: kl, color: '#0e7490' }];
      if (kb.length > 1) ks.push({ label: 'Sensitive bulk only', points: kb, color: '#d97706', dash: '5 4' });
      var mk = [{ x: p.t, y: pt, label: 'now' }];
      if (t50 <= 200) mk.push({ x: t50, y: 0.5, label: 't50' });
      return {
        scalars: [
          { label: 'New mutants per generation M', value: M, unit: 'cells', formula: 'M = N·μ' },
          { label: 'Generations elapsed n', value: n, unit: 'generations', formula: 'n = μ_g·t/ln 2' },
          { label: 'Time to 50% resistance t50', value: t50, unit: 'h', formula: 't50 = ln[(1−p₀)/p₀] / [(s−1)·μ_g]' },
          { label: 'Resistant fraction p_t', value: pt, unit: '1', formula: 'p_t = p₀E/(1−p₀+p₀E), E = e^((s−1)·μ_g·t)' },
          { label: 'Log reduction of the bulk R', value: p.k * p.t, formula: 'R = log10(N/N_bulk) = k·t' },
          { label: 'CFU after drug exposure N_t', value: surv(p.t), unit: 'cells', formula: 'N_t = N[p_t + (1−p_t)f_p⁰ + (1−p_t)(1−f_p⁰)·10^(−kt)]' },
          { label: 'Persister fraction f_p', value: surv(p.t) / p.N, unit: '1', formula: 'f_p = N_regrow/N_measured = N_t/N' }
        ],
        plots: [
          {
            title: 'Selection sweep: resistant fraction against time',
            xLabel: 'Elapsed time (h)',
            yLabel: 'Resistant fraction p_t',
            series: [{ label: 'p_t (odds-form selection)', points: sw, color: '#0e7490' }],
            markers: mk,
            refLines: [{ y: p.p_0, label: 'initial p₀', color: '#94a3b8' }]
          },
          {
            title: 'Kill curve: log10 CFU against drug exposure time',
            xLabel: 'Drug exposure time (h)',
            yLabel: 'log10 CFU',
            series: ks,
            markers: [{ x: p.t, y: Math.log10(surv(p.t)), label: 'now' }],
            refLines: [{ y: Math.log10(p.N * tail), label: 'tail: resistant + persisters', color: '#94a3b8' }]
          },
          {
            title: 'Selection in odds space: the sweep is a straight line',
            xLabel: 'Elapsed time (h)',
            yLabel: 'log10 odds  p/(1−p)',
            series: [{ label: 'log10[p_t/(1−p_t)]', points: od, color: '#7c3aed' }],
            markers: [{ x: p.t, y: lO + sl * p.t, label: 'now' }]
          }
        ]
      };
    },
    observations: [
      'M = N·μ multiplies: at N = 10¹⁰ cells and μ = 10⁻⁷ a thousand mutants are born every generation, so resistance is present long before the drug arrives.',
      'The sweep ignores μ and N; its speed is (s − 1)·μ_g alone, so doubling either growth rate or fitness halves t₅₀ exactly.',
      'Selection moves odds, not frequency: a clone at 1% is already far on its way while still rare, and t₅₀ grows by ln(10) ≈ 2.3 h per tenfold drop in p₀.',
      'On the kill curve the bulk falls as a straight line on log10 CFU (slope −k) and the plateau is the resistant mutants plus the fixed 0.1% persisters; raising k steepens the line without lowering the plateau.',
      'R = k·t: five logs take 100 h at k = 0.05 h⁻¹ but 10 h at k = 0.5 h⁻¹; f_p = N_t/N is what regrows, and after a sweep most of that tail is resistant mutants, so the drug selects for resistance, not persistence.'
    ],
    conclusions: [
      'In a large culture resistance is a supply problem, not a fluke: with Nμ ≫ 1 per generation the resistant genotype is guaranteed, and only the time for selection to dominate it is open.',
      't₅₀ = ln[(1 − p₀)/p₀]/[(s − 1)μ_g] depends on initial rarity and selective advantage, and not at all on how often mutations happen.',
      'No drug concentration removes a persistent tail: even a sterilising exposure leaves the resistant mutants and persisters, the population the next resistance mutation comes from.',
      'Resistance and persistence are two answers to one drug: resistance is genetic and heritable (it sweeps), persistence is phenotypic and not (it plateaus), and one culture carries both.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
