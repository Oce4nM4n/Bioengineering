/* calc-batch-growth — exponential (log-phase) growth: run time, inoculum and product titre for a batch culture. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'calc-batch-growth',
    name: 'Batch growth and cell-factory sizing',
    topic: 'Growth kinetics',
    topicIds: ['growth-kinetics', 'applications-and-hazards'],
    description:
      'Sizes a batch culture from the exponential-growth model: given the growth rate and either the final density, the inoculum or the running time, it returns the missing quantity, the number of doublings and the product titre. Use it to size an inoculum or a cell factory before you commit to a fermenter.',
    variables: {
      mu: { label: 'Specific growth rate (h⁻¹)', unit: '', display: '', symbol: 'μ', desc: 'Exponential growth rate of the culture, per hour.', positive: true },
      g: { label: 'Generation time', unit: 'h', display: 'min', symbol: 'g', desc: 'Time for the density to double — type it in minutes (60 min = 1 h).', positive: true },
      N: { label: 'Cell density at t', unit: 'cells', display: 'cells', symbol: 'N', desc: 'Cells per mL of culture at the end of the run.', positive: true },
      N_0: { label: 'Cell density at t₀', unit: 'cells', display: 'cells', symbol: 'N₀', desc: 'Cells per mL of culture when the run started.', positive: true },
      t: { label: 'Elapsed time', unit: 'h', display: 'h', symbol: 't', desc: 'Time the culture has been growing; must be at least t₀.', min: 0, nonNegative: true },
      t_0: { label: 'Reference time', unit: 'h', display: 'h', symbol: 't₀', desc: 'Time at which N₀ was measured (often 0).', min: 0, nonNegative: true },
      n: { label: 'Number of doublings', unit: 'generations', display: 'generations', symbol: 'n', desc: 'How many times the culture has doubled since t₀.', min: 0, nonNegative: true },
      P: { label: 'Product titre', unit: 'g', display: 'g', symbol: 'P', desc: 'Mass of product, P = Y·N.', min: 0, nonNegative: true },
      Y: { label: 'Product yield per cell (g/cell)', unit: '', display: '', symbol: 'Y_{P/X}', desc: 'Grams of product made per cell.', positive: true }
    },
    constants: { ln2: 0.6931471805599453 },
    equations: [
      { expr: 'mu = ln2/g', label: 'Specific growth rate', note: 'μ = 0.693/g, since one doubling takes one generation time.' },
      { expr: 'g = ln2/mu', label: 'Generation time', note: 'g = 0.693/μ.' },
      { expr: 'n = mu*(t - t_0)/ln2', label: 'Number of doublings', note: 'n = μ(t − t₀)/ln 2.' },
      { expr: 'n = ln(N/N_0)/ln2', label: 'Number of doublings from the two densities', note: 'n = ln(N/N₀)/ln 2.' },
      { expr: 'N = N_0*exp(mu*(t - t_0))', label: 'Density after time t', note: 'N = N₀ e^{μ(t−t₀)}.' },
      { expr: 'N_0 = N*exp(-mu*(t - t_0))', label: 'Inoculum needed', note: 'N₀ = N e^{−μ(t−t₀)}.' },
      { expr: 't = t_0 + ln(N/N_0)/mu', label: 'Run time', note: 't = t₀ + ln(N/N₀)/μ.' },
      { expr: 't_0 = t - ln(N/N_0)/mu', label: 'Reference time', note: 't₀ = t − ln(N/N₀)/μ.' },
      { expr: 'P = Y*N', label: 'Product titre', note: 'P = Y_{P/X}·N.' }
    ],
    defaultTarget: 'N_0',
    examples: [
      {
        title: 'Exercise 5 — 60 min generation time (μ = 0.693 h⁻¹)',
        /* t is log2(1000) h = 9.965784284662087 h, the exact time for a
         * thousand-fold rise at g = 1 h.  The exercise quotes it as "about
         * 9.9 h" and rounds it to 9.97, but the calculator's two routes to
         * n — from the elapsed time and from the two densities — have to
         * agree in its own numbers, and they only do when the time is the
         * exact one.  A rounded 9.97 would make the same quantity come out
         * as 9.97 one way and 9.9658 the other. */
        inputs: { N: 1e9, t: 9.965784284662087, t_0: 0, g: 1 },
        target: 'N_0',
        note: 'A culture that reaches 1e9 cells/mL after 9.97 h with g = 60 min must have started at 1e6 cells/mL: 10⁹ ÷ 2^9.966 = 10⁹ ÷ 1000.'
      },
      {
        title: 'Exercise 5 — 20 min generation time (μ = 2.079 h⁻¹)',
        inputs: { N: 1e9, t: 9.965784284662087, t_0: 0, g: 0.3333333333333333 },
        target: 'N_0',
        note: 'Three times the growth rate needs a million times less inoculum: one single cell would do — the same 29.897 doublings in a third of the time.'
      },
      {
        title: 'Exercise 5 — how long did the culture run?',
        inputs: { N_0: 1e6, N: 1e9, g: 1, t_0: 0 },
        target: 't',
        note: 'From 1e6 to 1e9 cells/mL is a 1000-fold rise, i.e. log₂(1000) = 9.97 doublings, so 9.97 h at g = 60 min.'
      },
      {
        title: 'Yeast batch — titre from the product yield',
        inputs: { N_0: 1e8, g: 0.5, t: 6, t_0: 0, Y: 2.0e-11 },
        target: 'P',
        note: 'Twelve doublings give 4.1e11 cells; at 2.0e-11 g per cell that is 8.19 g of product.'
      }
    ],
    notes:
      '<p><strong>Why the model works.</strong> In exponential (log) phase every cell divides at the same constant specific rate, so \\(\\mathrm{d}N/\\mathrm{d}t = \\mu N\\). Integrating gives \\(N = N_0 e^{\\mu(t-t_0)}\\): the culture grows by a fixed <em>factor</em> per unit time, not by a fixed amount. One doubling multiplies the density by 2, so \\(\\ln 2 = \\mu g\\) and \\(\\mu = \\ln 2/g = 0.693/g\\). The number of doublings is \\(n = \\ln(N/N_0)/\\ln 2 = \\mu(t-t_0)/\\ln 2\\).</p>' +
      '<p><strong>Exercise 5 arithmetic</strong> (\\(N = 10^9\\) cells/mL at \\(t = 9.966\\) h, \\(t_0 = 0\\); the sheet says "about 9.9 h"). With \\(g = 60\\) min = 1 h: \\(\\mu = 0.693\\ \\mathrm{h}^{-1}\\), so \\(N_0 = N e^{-\\mu t} = 10^9 e^{-6.908} = 10^6\\) cells/mL. With \\(g = 30\\) min: \\(\\mu = 1.386\\ \\mathrm{h}^{-1}\\) and \\(N_0 = 10^9 e^{-13.816} = 10^3\\). With \\(g = 20\\) min: \\(\\mu = 2.079\\ \\mathrm{h}^{-1}\\) and \\(N_0 = 10^9 e^{-20.723} = 1\\) cell. Halving the generation time multiplies the required inoculum by 1000.</p>' +
      '<p><strong>Yeast check.</strong> \\(N_0 = 10^8\\), \\(g = 0.5\\) h, \\(t = 6\\) h gives \\(n = 6/0.5 = 12\\) doublings, hence \\(N = 10^8 \\times 2^{12} = 4.1 \\times 10^{11}\\) cells; at \\(Y_{P/X} = 2.0 \\times 10^{-11}\\) g/cell the titre is \\(P = Y_{P/X}N = 8.19\\) g. (If you work with a true density in cells/mL, \\(Y_{P/X}N\\) is the titre per mL; the course quotes the yeast result as a total mass in g.)</p>' +
      '<p><strong>Where the model stops being true.</strong> \\(\\mu\\) is constant only in exponential phase: substrate depletion, product inhibition, oxygen limitation and toxic by-products flatten the curve, so a real batch stops growing well before the model predicts. There is no lag phase, no death phase and no diauxic growth, and the model assumes a single organism in a well-mixed vessel. It also requires \\(t \\ge t_0\\); a negative run time is meaningless. For a fed-batch, add feed and dilution terms to \\(\\mathrm{d}N/\\mathrm{d}t\\). Finally, \\(P = Y_{P/X}N\\) assumes product is formed in proportion to biomass at a constant yield, which fails once growth stops.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
