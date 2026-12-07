/* 04-polymerisation-threshold.js — sickling as a threshold: how much deoxy-HbS polymerises, and whether a disordered segment is long and hydrophobic enough to aggregate at all. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var DISEASE_LENGTHS = [30, 100, 3487];

  BIO.sims.register({
    id: 'hbs-polymerisation-threshold',
    name: 'Sickling — the polymerisation threshold',
    topic: 'Misfolding and aggregation',
    topicIds: ['misfolding-and-aggregation'],
    description:
      'Deoxy-HbS either stays soluble or it polymerises into fibres — there is no gradual middle. Push the total concentration past the critical concentration to see the knee in the fraction polymerised, then change the chain length and the solvent quality to see which disordered segments can aggregate at all.',
    model:
      '<p><b>Concentration balance.</b> Let \\(c_T\\) be the total deoxy-HbS tetramer concentration and \\(c^*\\) the critical (solubility) concentration. What stays soluble is \\(c=\\min(c_T,c^*)\\), the polymerised concentration is \\(c_{\\mathrm{poly}}=c_T-c\\), and the fraction polymerised is \\(f=c_{\\mathrm{poly}}/c_T\\). Below \\(c^*\\) nothing polymerises; above it the excess \\(c_T-c^*\\) is pulled out of solution as fibres.</p><p><b>Fibres.</b> Each fibre holds \\(n\\) tetramers, so the fibre concentration is \\([\\mathrm{HbS}]_n=c_{\\mathrm{poly}}/n\\).</p><p><b>Chain length and solvent quality.</b> A disordered segment of \\(N\\) residues polymerises only if the protein-solvent interaction parameter \\(\\chi\\) exceeds \\(\\chi_c=\\tfrac12(1+1/\\sqrt{N})\\). The same inequality rearranged gives the critical chain length at a given solvent quality, \\(N_{\\mathrm{crit}}=1/(2\\chi-1)^2\\). These are one boundary written two ways: \\(\\chi>\\chi_c(N)\\) if and only if \\(N>N_{\\mathrm{crit}}(\\chi)\\), and \\(\\chi_c(N_{\\mathrm{crit}})=\\chi\\).</p><p><b>Assumptions.</b> Fibres are monodisperse and polymerisation is treated as a sharp equilibrium, not as nucleation-and-growth kinetics; \\(\\chi\\) lumps the whole hydrophobic drive of the mutated surface; the segment that zips up is a disordered stretch of \\(N\\) residues. Concentration decides <i>how much</i> polymerises, chain length and \\(\\chi\\) decide <i>whether</i> it can polymerise at all.</p>',
    params: [
      { id: 'c_T', label: 'Total deoxy-HbS concentration', symbol: 'c_T', min: 0.05, max: 2, step: 0.01, value: 0.30, unit: 'mM', description: 'Total concentration of deoxy-HbS tetramers. Below the critical concentration nothing polymerises; above it the excess is drawn out of solution as fibres.' },
      { id: 'c_star', label: 'Critical concentration', symbol: 'c*', min: 0.02, max: 0.5, step: 0.01, value: 0.10, unit: 'mM', description: 'The solubility limit: the HbS concentration that can stay in solution as free tetramers. Above it, polymerisation starts.' },
      { id: 'n', label: 'Tetramers per fibre', symbol: 'n', min: 10, max: 1000, step: 10, value: 100, unit: '1', description: 'Number of tetramers in one fibre. It does not change how much HbS polymerises, only how many fibres that mass makes.' },
      { id: 'N', label: 'Disordered segment length', symbol: 'N', min: 10, max: 4000, step: 10, value: 100, unit: '1', description: 'Length in residues of the disordered stretch that has to zip up to form a fibre. Longer segments aggregate at a lower χ.' },
      { id: 'chi', label: 'Protein-solvent interaction', symbol: 'χ', min: 0.505, max: 0.6, step: 0.005, value: 0.55, unit: '1', description: 'How hydrophobic the contact is: χ = 0.5 is the θ point, larger means the contact is favoured. Aggregation needs χ above χ_c.' }
    ],
    compute: function (p) {
      var cT = p.c_T, cs = p.c_star, n = p.n, N = p.N, chi = p.chi;

      var c = Math.min(cT, cs);
      var cPoly = cT - c;
      var frac = cT > 0 ? cPoly / cT : 0;
      var fibre = cPoly / n;
      var chiC = 0.5 * (1 + 1 / Math.sqrt(N));
      var d = Math.max(2 * chi - 1, 0.01); /* χ below 0.505 means an effectively infinite critical length */
      var nCrit = 1 / (d * d);
      var margin = chi - chiC;
      var verdict = Math.abs(margin) < 1e-9 ? 'Exactly at the threshold'
                  : (margin > 0 ? 'Aggregates' : 'Stays soluble');

      var fracPts = [], fibPts = [], i, x, cx;
      for (i = 0; i <= 60; i++) {
        x = (2 * i) / 60;
        cx = x - Math.min(x, cs);
        fracPts.push([x, x > 0 ? cx / x : 0]);
        fibPts.push([x, 1000 * cx / n]);
      }

      var chiPts = [], j, nn;
      for (j = 0; j <= 60; j++) {
        nn = 10 * Math.pow(1000, j / 60);
        chiPts.push([nn, 0.5 * (1 + 1 / Math.sqrt(nn))]);
      }

      var marks = DISEASE_LENGTHS.map(function (L) {
        return { x: L, y: 0.5 * (1 + 1 / Math.sqrt(L)), label: 'N = ' + L };
      });
      marks.push({ x: N, y: chiC, label: 'your N' });

      var refs = [{ y: chi, label: 'χ = ' + chi.toFixed(3), color: '#d97706' }];
      if (nCrit <= 8000) refs.push({ x: nCrit, label: 'N_crit', color: '#94a3b8' });

      return {
        scalars: [
          { label: 'Soluble HbS remaining, c', value: c, unit: 'mM', formula: 'c = min(c_T, c*)' },
          { label: 'Polymerised HbS, c_poly', value: cPoly, unit: 'mM', formula: 'c_poly = c_T − c' },
          { label: 'Fraction polymerised', value: 100 * frac, unit: '%', formula: 'c_poly / c_T' },
          { label: 'Fibre concentration [HbS]_n', value: 1000 * fibre, unit: 'µM', formula: '[HbS]_n = c_poly / n' },
          { label: 'Critical solvent parameter, χ_c', value: chiC, unit: '1', formula: 'χ_c = ½(1 + 1/√N)' },
          { label: 'Critical chain length N_crit (residues)', value: nCrit, unit: '1', formula: 'N_crit = 1/(2χ − 1)²' },
          { label: 'Margin over the threshold, χ − χ_c', value: margin, unit: '1', formula: 'χ − χ_c' },
          { label: 'Solvent quality χ', value: chi, unit: '1', formula: 'given' },
          { label: 'Aggregation criterion', value: verdict, formula: 'χ > χ_c  ⇔  N > N_crit' }
        ],
        plots: [
          {
            title: 'Fraction of HbS polymerised against total concentration',
            xLabel: 'Total deoxy-HbS concentration c_T (mM)',
            yLabel: 'Fraction polymerised',
            series: [{ label: 'c_poly / c_T', points: fracPts, color: '#0e7490' }],
            markers: [{ x: cT, y: frac, label: 'your c_T' }],
            refLines: [{ x: cs, label: 'c* = ' + cs + ' mM', color: '#94a3b8' }],
            bands: [{ x1: cs, x2: 2, label: 'polymerises' }]
          },
          {
            title: 'Fibre concentration against total concentration',
            xLabel: 'Total deoxy-HbS concentration c_T (mM)',
            yLabel: 'Fibre concentration [HbS]_n (µM)',
            series: [{ label: '[HbS]_n', points: fibPts, color: '#d97706' }],
            markers: [{ x: cT, y: 1000 * fibre, label: 'your fibres' }],
            refLines: [{ x: cs, label: 'c* = ' + cs + ' mM', color: '#94a3b8' }]
          },
          {
            title: 'Critical solvent parameter against chain length',
            xLabel: 'Disordered segment length N (residues)',
            yLabel: 'Critical solvent parameter χ_c',
            xLog: true, xMin: 10, xMax: 10000, yMin: 0.49, yMax: 0.7,
            series: [{ label: 'χ_c = ½(1 + 1/√N)', points: chiPts, color: '#0e7490' }],
            markers: marks,
            refLines: refs
          }
        ]
      };
    },
    observations: [
      'Nothing polymerises until the total concentration passes the threshold: for c_T below c* the fraction polymerised is exactly zero and there are no fibres, however much HbS is present.',
      'Above the threshold the fraction jumps to a finite value and then rises only slowly, as 1 − c*/c_T. At c_T = 0.30 mM and c* = 0.10 mM two thirds of the HbS is in fibres — a knee, not a ramp.',
      'The critical length N_crit = 1/(2χ − 1)² is brutally sensitive to χ: at χ = 0.55 a segment must be 100 residues long, at χ = 0.59 only 31 residues are needed, and at χ = 0.52 you need 625.',
      'χ_c and N_crit are the same boundary written two ways: χ_c(N_crit) = χ exactly, and the default settings (N = 100, χ = 0.55) sit precisely on it.',
      'The three marked lengths lie on the same curve: χ_c(30) = 0.591, χ_c(100) = 0.55 and χ_c(3487) = 0.508. A short segment needs a far more hydrophobic solvent to aggregate than a long one.',
      'Doubling the tetramers per fibre halves the fibre concentration but leaves the fraction polymerised untouched: fibre number and polymerised mass are different quantities.'
    ],
    conclusions: [
      'Sickling is a switch, not a dial. Once c_T exceeds c*, a large and nearly fixed share of the HbS polymerises at once, which is why a red cell either sickles or does not.',
      'Chain length decides whether the switch exists at all: a segment shorter than N_crit cannot polymerise no matter how concentrated the HbS is, so concentration alone cannot explain sickling.',
      'There are two ways to avoid polymerising — lengthen the disordered contact or weaken the hydrophobic drive (lower χ) — and both move the same line in the (χ, N) plane.',
      'The two halves of the model answer different questions: c* sets how much HbS is in fibres once polymerisation starts, while χ_c and N_crit set whether it can start. Disease severity comes from how far the cell sits on the wrong side of the second.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
