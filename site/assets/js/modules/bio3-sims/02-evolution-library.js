/* 02-evolution-library — directed evolution: how the mutant count sets the floor on library size and how the hit probability grows with screening effort. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.sims.register({
    id: 'directed-evolution-library',
    name: 'Directed evolution — library size and hit probability',
    topic: 'Protein engineering',
    topicIds: ['protein-engineering'],
    description:
      'Design a mutagenesis library from a binding region of L residues with n alternative amino acids per position, then screen N clones for an improved variant. See how the number of possible mutants sets a floor on the library size, and how the chance of finding a hit climbs with the product N·p.',
    model:
      '<p>A directed-evolution library is built from a binding region of \\(L\\) residues. Each position keeps the wild-type residue or takes one of \\(n_{alt}\\) alternatives, so the design space holds \\(N_{single} = L\\,n_{alt}\\) single mutants and \\(N_{double} = \\binom{L}{2} n_{alt}^{2}\\) double mutants, plus the wild type: \\(N_{total} = N_{single} + N_{double} + 1\\). A library smaller than this cannot contain every variant — the mutant count sets the floor on library size.</p>' +
      '<p>Each screened clone improves with probability \\(p\\), independently, so \\(N\\) clones give an expected \\(N_{hits} = N p\\) hits and a chance of at least one hit \\(P_{hit} = 1 - (1-p)^{N}\\). To reach a required \\(P_{target}\\) the library must hold at least \\(N_{min} = \\left\\lceil \\frac{\\ln(1-P_{target})}{\\ln(1-p)} \\right\\rceil\\) clones.</p>' +
      '<p>Assumptions: every clone is a distinct variant (no duplicates, no enrichment); \\(p\\) is the same for every clone; the library contains only single and double mutants, so the space grows like \\(L^2\\); and \\(p\\) is small enough for the rare-event limit \\(P_{hit} \\approx N p\\) to hold near the origin of the curve.</p>',
    params: [
      { id: 'L', label: 'Binding-region length', symbol: 'L', min: 2, max: 60, step: 1, value: 25, unit: 'residues', description: 'How many residues of the binding region are randomised. Doubling L multiplies the number of double mutants by roughly four (it grows as L²).' },
      { id: 'n_alt', label: 'Alternative amino acids per position', symbol: 'n_alt', min: 1, max: 20, step: 1, value: 19, unit: 'amino acids', description: 'How many alternatives are offered at each position (19 = every amino acid except the wild type). Fewer alternatives give a smaller, more conservative library.' },
      { id: 'N', label: 'Library size screened', symbol: 'N', min: 1000, max: 10000000, step: 1000, value: 1000000, unit: 'molecules', description: 'Number of clones actually sequenced and screened. Type exact values in the box — the slider is coarse. It sets the expected hits and the hit probability.' },
      { id: 'p', label: 'Per-clone improvement probability', symbol: 'p', min: 0.000001, max: 0.01, step: 0.000001, value: 0.0001, description: 'Chance that one screened clone is an improved variant. Halving it doubles the library size needed for the same confidence.' },
      { id: 'P_target', label: 'Required hit probability', symbol: 'P_target', min: 0.5, max: 0.999, step: 0.001, value: 0.95, description: 'Chance of finding at least one improved variant that you demand before spending the effort. It sets the size the library must have.' }
    ],
    compute: function (p) {
      var L = p.L, n = p.n_alt, N = p.N, pr = p.p, Pt = p.P_target;

      var N_single = L * n;
      var N_double = (L * (L - 1) / 2) * n * n;
      var N_total = N_single + N_double + 1;
      var N_hits = N * pr;
      var P_hit = 1 - Math.pow(1 - pr, N);
      var N_min = Math.ceil(Math.log(1 - Pt) / Math.log(1 - pr));

      var hitPts = [], countPts = [];
      for (var i = 0; i <= 40; i++) {
        var nx = 100 * Math.pow(10, (6 * i) / 40);
        hitPts.push([nx, 1 - Math.pow(1 - pr, nx)]);
        countPts.push([nx, nx * pr]);
      }

      var singles = [], doubles = [], totals = [];
      for (var Lc = 2; Lc <= 60; Lc++) {
        var s = Lc * n, d = (Lc * (Lc - 1) / 2) * n * n;
        singles.push([Lc, s]);
        doubles.push([Lc, d]);
        totals.push([Lc, s + d + 1]);
      }
      var designMin = Math.pow(10, Math.floor(Math.log10(singles[0][1])));
      var designMax = Math.pow(10, Math.ceil(Math.log10(totals[totals.length - 1][1])));
      var countMin = Math.pow(10, Math.floor(Math.log10(countPts[0][1])));
      var countMax = Math.pow(10, Math.ceil(Math.log10(countPts[countPts.length - 1][1])));

      return {
        scalars: [
          { label: 'Single mutants', value: N_single, formula: 'N_single = L · n_alt' },
          { label: 'Double mutants', value: N_double, formula: 'N_double = C(L,2) · n_alt²' },
          { label: 'Total design space (library floor)', value: N_total, formula: 'N_total = N_single + N_double + 1' },
          { label: 'Library screened', value: N, unit: 'molecules', formula: 'N clones sequenced' },
          { label: 'Expected hits', value: N_hits, unit: 'molecules', formula: 'N_hits = N · p' },
          { label: 'Chance of at least one hit', value: 100 * P_hit, unit: '%', formula: 'P_hit = 1 − (1 − p)^N' },
          { label: 'Library needed for the target', value: N_min, unit: 'molecules', formula: 'N_min = ⌈ln(1−P_target)/ln(1−p)⌉' },
          { label: 'Design space covered', value: 100 * N / N_total, unit: '%', formula: 'coverage = N / N_total' },
          { label: 'Library big enough?', value: N >= N_min ? 'Yes' : 'No', note: 'N compared with N_min' }
        ],
        plots: [
          {
            title: 'Chance of at least one improved variant',
            xLabel: 'Library size N (clones, log scale)',
            yLabel: 'P(at least one hit)',
            xLog: true, xMin: 100, xMax: 1e8, yMin: 0, yMax: 1,
            series: [{ label: 'P_hit = 1 − (1 − p)^N', points: hitPts, color: '#0e7490' }],
            markers: [{ x: N, y: P_hit, label: 'your library' }, { x: N_min, y: Pt, label: 'N_min' }],
            refLines: [{ y: Pt, label: 'target probability', color: '#94a3b8' }]
          },
          {
            title: 'Expected hits grow with the library',
            xLabel: 'Library size N (clones, log scale)',
            yLabel: 'Expected hits N·p (log scale)',
            xLog: true, yLog: true, xMin: 100, xMax: 1e8, yMin: countMin, yMax: countMax,
            series: [{ label: 'N_hits = N · p', points: countPts, color: '#d97706' }],
            markers: [{ x: N, y: N_hits, label: 'your library' }],
            refLines: [{ y: 1, label: 'one expected hit', color: '#94a3b8' }]
          },
          {
            title: 'The mutant count sets the floor on library size',
            xLabel: 'Binding-region length L (residues)',
            yLabel: 'Number of variants (log scale)',
            yLog: true, yMin: designMin, yMax: designMax,
            series: [
              { label: 'Single mutants (L·n_alt)', points: singles, color: '#0e7490' },
              { label: 'Double mutants (C(L,2)·n_alt²)', points: doubles, color: '#d97706', dash: '5 4' },
              { label: 'Total design space', points: totals, color: '#475569' }
            ],
            markers: [{ x: L, y: N_total, label: 'your design' }]
          }
        ]
      };
    },
    observations: [
      'At p = 10⁻⁴, 10³ clones give P_hit ≈ 10 %, 3×10⁴ clones give 95 % and 10⁶ clones give 99.995 %: the curve is straight (P_hit ≈ N·p) while N·p is well below 1, then it saturates at 100 %.',
      'N_min ≈ 3/p: dropping p from 10⁻³ to 10⁻⁴ to 10⁻⁵ raises the library needed for 95 % success from 3×10³ to 3×10⁴ to 3×10⁵ clones — a tenfold better hit rate buys a tenfold smaller library.',
      'The design space grows like L²: at n_alt = 19 the double mutants go from 1.6×10⁴ at L = 10 to 1.08×10⁵ at L = 25 and 4.4×10⁵ at L = 50, so lengthening the binding region costs library depth quadratically.',
      'A library must be at least as big as the design space to hold every variant: at L = 40, n_alt = 19 the space is 2.8×10⁵ variants, so a 10⁴-clone library covers only ≈ 4 % of it and misses most double mutants.',
      'On the log–log hit-count plot the curve is a straight line of slope 1: every extra clone adds p hits on average, so the expected number of improved variants is set by how many clones you can afford to screen.'
    ],
    conclusions: [
      'Only the product N·p decides success: library size and per-clone hit rate trade off directly, so a modest gain in hit rate is worth much more than a modest gain in library size.',
      'The mutant count is a hard floor: L·n_alt + C(L,2)·n_alt² + 1 variants must be built before screening starts, which is why a shorter binding region and fewer alternatives per position are the first move when a library cannot be made deep enough.',
      'For 95 % confidence the design rule is N ≥ ln(0.05)/ln(1−p) ≈ 3/p clones; below that the experiment is a gamble and the expected number of hits is under three.',
      'Directed evolution trades sequence space for screening effort: every residue you randomise multiplies the library you must build, while every tenfold gain in hit rate divides the library you must screen.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
