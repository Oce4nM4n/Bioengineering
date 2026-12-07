/* BIO3 — Folding funnel: the linear entropy price of folding versus the exponential conformational search space. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var R = 8.314;        /* J/(mol K) */
  var RKJ = 0.008314;   /* kJ/(mol K) */
  var SEC_PER_YEAR = 3.15576e7;

  function curve(from, to, count, fn) {
    var out = [];
    for (var i = 0; i <= count; i++) {
      var x = from + ((to - from) * i) / count;
      out.push([x, fn(x)]);
    }
    return out;
  }

  BIO.sims.register({
    id: 'folding-entropy-funnel',
    name: 'Folding funnel — entropy penalty and sequence space',
    topic: 'Protein structure and folding',
    topicIds: ['protein-structure-and-folding', 'module-orientation-and-take-homes'],
    description:
      'A protein does not fold by trying every possible shape. This model sets the two competing scalings against each other: the entropy price of folding grows linearly with chain length, while the number of conformations to be searched grows exponentially. Change the chain length, the conformations per residue, the temperature and the enthalpy per residue and see which effect wins.',
    model:
      '<p><strong>Conformational ensemble.</strong> Each of the \\(n\\) residues is modelled as a segment that can take \\(q\\) conformations independently of its neighbours, so the unfolded chain has \\(N_{\\text{states}} = q^n\\) conformations. Boltzmann statistics put the configurational entropy of that ensemble at \\(S_{\\text{unfolded}} = R\\ln N_{\\text{states}} = nR\\ln q\\) with \\(R = 8.314\\) J mol\\(^{-1}\\) K\\(^{-1}\\). Folding into one ordered native structure removes nearly all of it, so \\(\\Delta S_{\\text{folding}} = -nR\\ln q\\).</p>' +
      '<p><strong>Energetics.</strong> Every residue contributes the same enthalpy of folding \\(\\Delta h_{\\text{res}}\\), so \\(\\Delta H_{\\text{folding}} = n\\,\\Delta h_{\\text{res}}\\) and at temperature \\(T\\)</p>' +
      '<p>\\(\\Delta G_{\\text{folding}} = n\\,\\Delta h_{\\text{res}} - T\\,\\Delta S_{\\text{folding}} = n\\left(\\Delta h_{\\text{res}} + T R \\ln q\\right)\\) with \\(R = 0.008314\\) kJ mol\\(^{-1}\\) K\\(^{-1}\\). Both terms are proportional to \\(n\\), so the price of folding is a fixed toll per residue and the total grows <em>linearly</em> with chain length: \\(\\Delta G_{\\text{res}} = \\Delta G_{\\text{folding}}/n = \\Delta h_{\\text{res}} + T R \\ln q\\), independent of \\(n\\). Folding is favourable only while \\(\\Delta h_{\\text{res}} < -TR\\ln q\\), i.e. below the folding temperature \\(T_m = -\\Delta h_{\\text{res}}/(R\\ln q)\\), which also does not depend on \\(n\\).</p>' +
      '<p><strong>Search space.</strong> An exhaustive search that visits each conformation once at 1 ns per conformation needs \\(t_{\\text{search}} = q^n \\times 1\\) ns, astronomically long for a real chain. The sequence space is larger still: \\(n\\) residues admit \\(20^n\\) amino-acid sequences against \\(4^n\\) DNA codons, a ratio \\((20/4)^n = 5^n\\) that grows exponentially too.</p>' +
      '<p><strong>Assumptions.</strong> Residues are independent (no contacts, cooperativity or frustration), the native state is a single rigid structure with negligible conformational entropy, and solvent effects are folded into the per-residue enthalpy. A real chain has far fewer accessible conformations than \\(q^n\\), but the scaling is the point: the entropy price grows linearly while the search space grows exponentially, so folding must be guided along a funnel-shaped landscape instead of found by enumeration.</p>',
    params: [
      { id: 'n', label: 'Chain length', symbol: 'n', min: 10, max: 250, step: 1, value: 100, unit: 'residues',
        description: 'Number of residues in the chain. Each extra residue multiplies the number of conformations by q and adds one more entropy toll, but by two different laws.' },
      { id: 'q', label: 'Conformations per residue', symbol: 'q', min: 2, max: 12, step: 0.5, value: 3, unit: 'states',
        description: 'How many conformations each residue can take. The unfolded ensemble holds q^n states and the entropic price per residue is R ln q, so q sets how much order folding must buy.' },
      { id: 'T', label: 'Temperature', symbol: 'T', min: 250, max: 500, step: 1, value: 298, unit: 'K',
        description: 'Absolute temperature. The entropy is paid as T times delta S, so warming makes the unfolded state more stable and shrinks the driving force for folding.' },
      { id: 'dHres', label: 'Enthalpy of folding per residue', symbol: 'dh', min: -10, max: 2, step: 0.1, value: -4, unit: 'kJ/mol',
        description: 'Energetic gain per residue on folding (negative is favourable). It has to beat the entropic price T R ln q per residue, otherwise the chain does not fold.' }
    ],
    compute: function (p) {
      var n = p.n, q = p.q, T = p.T, dh = p.dHres;
      var lnq = Math.log(q);
      var logN = n * Math.log10(q);
      var Nstates = Math.pow(10, logN);
      var S_unf = R * n * lnq;
      var dS = -R * n * lnq;
      var dH = n * dh;
      var penalty = n * T * RKJ * lnq;
      var dG = dH + penalty;
      var dGres = dG / n;
      var years = Math.pow(10, logN + Math.log10(1e-9 / SEC_PER_YEAR));
      var ratio = Math.pow(5, n);
      var Tm = -dh / (RKJ * lnq);

      var NLO = 10, NHI = 250;
      var logNCurve = curve(NLO, NHI, 60, function (x) { return x * Math.log10(q); });
      var ratioCurve = curve(NLO, NHI, 60, function (x) { return x * Math.log10(5); });
      var dGCurve = curve(NLO, NHI, 60, function (x) { return x * dGres; });

      var tLo = 250, tHi = 500;
      if (Tm > tHi) tHi = Math.ceil((Tm + 60) / 50) * 50;
      else if (Tm > 0 && Tm < tLo) tLo = Math.max(0, Math.floor((Tm - 60) / 10) * 10);
      var dGT = curve(tLo, tHi, 60, function (x) { return n * (dh + x * RKJ * lnq); });
      var penT = curve(tLo, tHi, 60, function (x) { return n * x * RKJ * lnq; });
      var enthT = curve(tLo, tHi, 60, function () { return n * dh; });

      var tMarkers = [{ x: T, y: dG, label: 'now' }];
      if (Tm >= tLo && Tm <= tHi) tMarkers.push({ x: Tm, y: 0, label: 'T_m' });

      return {
        scalars: [
          { label: 'Conformational states', value: Nstates, unit: '1', formula: 'N_states = q^n' },
          { label: 'Unfolded-state entropy', value: S_unf, unit: 'J/mol/K', formula: 'S_unfolded = R ln N_states = n R ln q' },
          { label: 'Entropy of folding', value: dS, unit: 'J/mol/K', formula: 'dS_folding = -n R ln q', note: 'negative: folding costs order' },
          { label: 'Enthalpy of folding', value: dH, unit: 'kJ/mol', formula: 'dH_folding = n dh_res' },
          { label: 'Entropic price of folding', value: penalty, unit: 'kJ/mol', formula: '-T dS_folding = n T R ln q', note: 'grows linearly with n' },
          { label: 'Free energy of folding', value: dG, unit: 'kJ/mol', formula: 'dG_folding = n dh_res - T dS_folding' },
          { label: 'Free energy per residue', value: dGres, unit: 'kJ/mol', formula: 'dG_res = dG/n = dh_res + T R ln q' },
          { label: 'Folding temperature', value: Tm, unit: 'K', formula: 'T_m = -dh_res/(R ln q)', note: 'dG_folding = 0; independent of n' },
          { label: 'Exhaustive search time', value: years, unit: 'years', formula: 't_search = N_states x 1 ns', note: 'universe age ~ 1.4e10 years' },
          { label: 'Sequence-space ratio 20^n : 4^n', value: ratio, unit: '1', formula: 'ratio = (20/4)^n = 5^n' }
        ],
        plots: [
          {
            title: 'Search space against chain length — both grow exponentially',
            xLabel: 'Chain length n (residues)',
            yLabel: 'log10 (number of possibilities)',
            series: [
              { label: 'Conformations q^n', points: logNCurve, color: '#0e7490' },
              { label: 'Sequence-space ratio (20/4)^n = 5^n', points: ratioCurve, color: '#d97706', dash: '5 4' }
            ],
            markers: [
              { x: n, y: logN, label: 'current chain' },
              { x: n, y: n * Math.log10(5), label: 'sequence ratio' }
            ]
          },
          {
            title: 'The entropy price of folding grows linearly with chain length',
            xLabel: 'Chain length n (residues)',
            yLabel: 'dG_folding (kJ/mol)',
            series: [{ label: 'dG_folding = n x dG_res', points: dGCurve, color: '#0e7490' }],
            markers: [{ x: n, y: dG, label: 'current chain' }],
            refLines: [{ y: 0, label: 'dG = 0', color: '#94a3b8' }]
          },
          {
            title: 'Enthalpy against the entropic price — where folding flips',
            xLabel: 'Temperature T (K)',
            yLabel: 'Energy per chain (kJ/mol)',
            series: [
              { label: 'dG_folding', points: dGT, color: '#0e7490' },
              { label: 'Enthalpy n dh_res', points: enthT, color: '#334155', dash: '6 4' },
              { label: 'Entropic price -T dS', points: penT, color: '#d97706', dash: '2 3' }
            ],
            markers: tMarkers,
            refLines: [{ y: 0, label: 'dG = 0', color: '#94a3b8' }]
          }
        ]
      };
    },
    observations: [
      'The log10(N_states) curve is a straight line of slope log10 q: every extra residue multiplies the ensemble by q, so the default 100-residue chain with q = 3 already spans about 5x10^47 conformations.',
      'dG_folding against n is also a straight line, but through the origin: the entropy price is a per-residue toll paid n times, so doubling the chain length doubles the free energy of folding.',
      'At the default settings the enthalpic gain (4.0 kJ/mol per residue) barely beats the entropic price (T R ln q = 2.7 kJ/mol per residue), leaving dG_res = -1.3 kJ/mol. The chain folds, but only just.',
      'Raise q from 3 to 12 and the entropic price per residue grows with ln q until it exceeds the enthalpy: dG_res turns positive and the same chain stops folding. Fewer conformations per residue, or a more negative dh_res, restores folding.',
      'Warm the chain and dG_folding climbs; it changes sign at T_m = -dh_res/(R ln q), about 438 K at the defaults. T_m does not move when n changes — the balance between order and disorder is a property of each residue, not of the whole chain.',
      'The exhaustive-search time grows as q^n: at n = 100, q = 3 it is about 10^31 years, some twenty-one orders of magnitude more than the age of the universe.',
      'The sequence-space ratio 20^n : 4^n = 5^n climbs even faster than the conformational space q^n (slope log10 5 = 0.70 against log10 3 = 0.48 per residue): evolution searched a space orders of magnitude larger than the conformational ensemble of any single chain.'
    ],
    conclusions: [
      'The entropic price of folding grows linearly with chain length while the conformational search space grows exponentially, so folding can never be a random search: every step has to be biased.',
      'Folding is spontaneous only while the enthalpy per residue beats the entropy per residue, T R ln q. That is the quantitative form of "order has to be paid for", and it caps how far a chain can be optimised.',
      'The linear-versus-exponential contrast is the design brief for the rest of the module: cells answer it with foldable domains, co-translational folding, chaperones and enzymes that cut the entropic cost of the reactions they catalyse.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
