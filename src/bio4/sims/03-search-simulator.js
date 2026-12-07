/* bio4-search-simulator — ALE beside the GA: mutation supply sets the pace of laboratory evolution, and a genetic algorithm needs mutation because crossover alone cannot create a new allele. */
(function (root) {
  'use strict';
  var BIO = root.BIO, GA = 100, SEED = 20240513;
  function rng(s) { return function () { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return s / 4294967296; }; }
  // fixed starting population: gene positions (0-based) carrying the "1" allele
  var START = [[0,1,5],[1,3],[1],[3],[0,2],[2,5],[0,4],[4],[2,3,4],[1,2],[0,3],[1,4,5],[0,2,3],[2,4],[0,5],[1,2,5]];

  BIO.sims.register({
    id: 'selection-search-simulator',
    name: 'Selection search simulator: laboratory evolution and the genetic algorithm',
    topic: 'Laboratory evolution',
    topicIds: ['laboratory-evolution', 'designing-biology-and-governance'],
    description: 'Two stories of search side by side: in laboratory evolution the mutation rate fixes the supply of novelty while fitness saturates; in a genetic algorithm crossover alone can only reshuffle alleles that already exist, so mutation is the only way to explore the 2^N genotype space.',
    model: '<p><b>ALE.</b> A transfer keeps a fraction \\(f\\), so the lineage must grow by \\(2^d = 1/f\\): \\(d = \\log_2(1/f)\\) generations per transfer, \\(N = G/d\\) transfers in \\(G\\) generations. Mutations arrive at rate \\(\\mu\\), \\(M(n) = \\mu n\\), and are accepted only while there is headroom: \\(F(n+1) = F(n) + s_{sel}\\mu(1-F(n))\\), i.e. \\(F(n) = 1-e^{-s_{sel}\\mu n}\\), saturating at 1 (the same saturation a finite pool of beneficial loci produces, since each accepted mutation uses one up), with \\(A(n) = \\mu n(1-e^{-s_{sel}\\mu n})/(s_{sel}\\mu n)\\) accepted.</p><p><b>GA.</b> A chromosome has \\(N_{genes}\\) binary loci, so the genotype space is \\(2^{N_{genes}}\\); allele 1 at locus \\(g\\) is worth \\(w_g = N_{genes}-g\\), and fitness sums the weights of the 1-alleles. Parents are copied with probability \\(P(x_i) = f(x_i)/\\sum_j f(x_j)\\), children come from one-point crossover after gene 4 plus a per-gene flip with probability \\(p_{mut}\\), and the chance a child carries a mutated gene is \\(P_{any} = 1-(1-p_{mut})^{N_{genes}}\\).</p><p><b>Assumptions.</b> ALE curves are expectations for one lineage (no drift, no epistasis, ceiling 1); the GA uses a fixed start population, a fixed-seed LCG and elitism.</p>',
    params: [
      { id: 'f', label: 'Transferred fraction', symbol: 'f', min: 0.001, max: 0.5, step: 0.001, value: 0.01, unit: '1', description: 'Kept at each transfer; the LTEE uses 0.01.' },
      { id: 'mu', label: 'Mutation rate', symbol: 'μ', min: 0, max: 0.01, step: 0.0001, value: 0.00225, unit: '1', description: 'Mutations per cell per generation; the LTEE value is 2.25×10⁻³.' },
      { id: 's_sel', label: 'Fitness gain per accepted mutation', symbol: 's', min: 0, max: 0.5, step: 0.01, value: 0.05, unit: '1', description: 'Fitness added per accepted mutation; at 0 they are neutral.' },
      { id: 'G', label: 'Length of the run', symbol: 'G', min: 1000, max: 100000, step: 1000, value: 50000, unit: 'generations', description: 'Total generations; with d it fixes the number of transfers.' },
      { id: 'p_mut', label: 'Per-gene mutation probability', symbol: 'p', min: 0, max: 1, step: 0.001, value: 0.167, unit: '1', description: 'Chance a gene is flipped in an offspring; 1/6 for six genes.' },
      { id: 'N_genes', label: 'Genes per chromosome', symbol: 'N', min: 1, max: 12, step: 1, value: 6, unit: '1', description: 'Loci per chromosome; each extra gene doubles the space.' },
      { id: 'pop', label: 'Population size', symbol: 'pop', min: 2, max: 50, step: 1, value: 4, unit: '1', description: 'Candidates in the genetic algorithm.' }
    ],
    compute: function (p) {
      var G = p.G, mu = p.mu, s = p.s_sel, ng = p.N_genes, pn = p.pop, i, j, n;
      var d = Math.log(1 / p.f) / Math.LN2, k = s * mu;
      var acc = function (n) { var x = k * n; return x < 1e-9 ? mu * n : mu * n * (1 - Math.exp(-x)) / x; };
      var ft = function (n) { return 1 - Math.exp(-k * n); };
      var mut = [], accS = [], fs = [];
      for (i = 0; i <= 200; i++) {
        n = G * i / 200;
        mut.push([n, mu * n]); accS.push([n, acc(n)]); fs.push([n, ft(n)]);
      }
      var w = [], mxF = 0;
      for (j = 0; j < ng; j++) { w.push(ng - j); mxF += ng - j; }
      var cx = ng > 4 ? 4 : Math.max(1, ng >> 1);
      function sc(b) { var f = 0, z; for (z = 0; z < ng; z++) if (b[z]) f += w[z]; return f; }
      var base = [];
      for (i = 0; i < pn; i++) {
        var b0 = [], seen = {}, pat = START[i % START.length], q;
        for (j = 0; j < ng; j++) b0.push(0);
        for (j = 0; j < pat.length; j++) { q = pat[j] % ng; if (!seen[q]) { seen[q] = 1; b0[q] = 1; } }
        base.push(b0);
      }
      // crossover ceiling: best child obtainable from the starting alleles, no mutation
      var xCeil = 0;
      for (i = 0; i < pn; i++) for (j = 0; j < pn; j++) {
        var f2 = 0;
        for (var r = 0; r < ng; r++) if (r < cx ? base[i][r] : base[j][r]) f2 += w[r];
        xCeil = Math.max(xCeil, f2);
      }
      function run(mutat) {
        var R = rng(SEED), pop = [], fit = [], best = [], mean = [], mk = 0, ak = 0;
        for (i = 0; i < pn; i++) pop.push(base[i].slice());
        for (i = 0; i < pn; i++) fit.push(sc(pop[i]));
        var ifit = fit.slice();
        function pick(tot) {
          var r = R() * tot, a = 0, z;
          for (z = 0; z < pn; z++) { a += fit[z]; if (a >= r) return pop[z]; }
          return pop[pn - 1];
        }
        for (var gn = 0; gn <= GA; gn++) {
          var mxv = Math.max.apply(null, fit);
          best.push([gn, mxv]);
          var smf = fit.reduce(function (a, b) { return a + b; }, 0);
          mean.push([gn, smf / pn]);
          if (gn === GA) break;
          var tot = fit.reduce(function (a, b) { return a + b; }, 0) || 1;
          var nx = [pop[fit.indexOf(mxv)].slice()];
          while (nx.length < pn) {
            var pa = pick(tot), pb = pick(tot), c2 = [], fl = 0;
            for (j = 0; j < ng; j++) {
              var bt = j < cx ? pa[j] : pb[j];
              if (mutat && R() < p.p_mut) { bt = bt ? 0 : 1; fl++; }
              c2.push(bt);
            }
            nx.push(c2); mk += fl > 0 ? 1 : 0; ak++;
          }
          pop = nx; fit = [];
          for (i = 0; i < pn; i++) fit.push(sc(pop[i]));
        }
        var sf = fit.reduce(function (a, b) { return a + b; }, 0) || 1;
        var si = ifit.reduce(function (a, b) { return a + b; }, 0) || 1;
        return { best: best, mean: mean, pf: fit.map(function (v) { return v / sf; }), pi: ifit.map(function (v) { return v / si; }), mk: mk, ak: ak };
      }
      var wm = run(1), nm = run(0);
      var pAny = 1 - Math.pow(1 - p.p_mut, ng), sp = Math.pow(2, ng), spS = [];
      for (i = 1; i <= 12; i++) spS.push([i, Math.pow(2, i)]);
      var anyPts = [], anyPts2 = [], pm;
      for (i = 0; i <= 50; i++) {
        pm = i / 100;
        anyPts.push([pm, 100 * (1 - Math.pow(1 - pm, ng))]);
        anyPts2.push([pm, 100 * (1 - Math.pow(1 - pm, ng + 2))]);
      }
      var pt = function (a) { return a.map(function (v, i) { return [i + 1, v]; }); };
      return {
        scalars: [
          { label: 'Generations per transfer', value: d, unit: 'generations', formula: 'd = log2(1/f)' },
          { label: 'Transfers in the run', value: G / d, unit: '1', formula: 'N = G/d' },
          { label: 'Mutations supplied', value: mu * G, unit: '1', formula: 'M = μG' },
          { label: 'Mutations accepted', value: acc(G), unit: '1', formula: 'A = μG(1−e^(−s·μG))/(s·μG)' },
          { label: 'Fitness at the end', value: ft(G), unit: '1', formula: 'F(n) = 1 − e^(−s·μn)' },
          { label: 'Genotype space', value: sp, unit: '1', formula: 'N_space = 2^N_genes' },
          { label: 'Offspring with a mutated gene (model)', value: 100 * pAny, unit: '%', formula: 'P_any = 1 − (1−p_mut)^N_genes' },
          { label: 'Offspring with a mutated gene (measured)', value: wm.ak ? 100 * wm.mk / wm.ak : 0, unit: '%', formula: 'counted over the GA run' },
          { label: 'Fittest copied (selection probability)', value: 100 * Math.max.apply(null, wm.pi), unit: '%', formula: 'P(x*) = f(x*)/Σf' },
          { label: 'Crossover ceiling (best recombinant)', value: xCeil, unit: '1', formula: 'max over all crossover children' },
          { label: 'Mutated genes per offspring (mean)', value: p.p_mut * ng, unit: 'genes', formula: 'n_mut = p_mut·N_genes' },
          { label: 'Generations to 90 % of the fitness ceiling', value: k > 1e-9 ? Math.log(10) / k : 1e9, unit: 'generations', formula: 'n₉₀ = ln(10)/(s_sel·μ)' }
        ],
        plots: [
          { title: 'Panel 1 — Mutations keep arriving',
            xLabel: 'Generations n', yLabel: 'Mutations',
            series: [
              { label: 'Supplied, M = μn', points: mut, color: '#0e7490' },
              { label: 'Accepted', points: accS, color: '#d97706', dash: '5 4' }] },
          { title: 'Panel 1 — Fitness saturates',
            xLabel: 'Generations n', yLabel: 'Fitness',
            series: [{ label: 'Fitness, F(n) = 1 − e^(−s·μn)', points: fs, color: '#0e7490' }],
            markers: [{ x: d, y: ft(d), label: 'first transfer' }],
            refLines: [{ y: 1, label: 'fitness ceiling', color: '#94a3b8' }] },
          { title: 'Panel 2 — Only mutation beats the crossover ceiling',
            xLabel: 'Generation', yLabel: 'Best fitness in the population',
            series: [
              { label: 'GA with mutation', points: wm.best, color: '#0e7490' },
              { label: 'GA without mutation (crossover only)', points: nm.best, color: '#d97706', dash: '5 4' },
              { label: 'GA with mutation: population mean', points: wm.mean, color: '#94a3b8', dash: '2 3' }],
            markers: [{ x: GA, y: wm.best[GA][1], label: 'best with mutation' }],
            refLines: [
              { y: xCeil, label: 'crossover ceiling', color: '#16a34a' },
              { y: mxF, label: 'fittest possible genotype', color: '#94a3b8' }] },
          { title: 'Panel 2 — Selection probability per candidate',
            xLabel: 'Candidate', yLabel: 'Probability',
            series: [
              { label: 'At the start', points: pt(wm.pi), color: '#0e7490' },
              { label: 'After 100 generations', points: pt(wm.pf), color: '#d97706', dash: '5 4' }],
            refLines: [
              { y: 1 / pn, label: 'uniform selection (1/pop)', color: '#94a3b8' },
              { y: pAny, label: 'P_any: offspring with a mutated gene', color: '#16a34a' }] },
          { title: 'Panel 2 — Share of offspring carrying a mutated gene', xLabel: 'Per-gene mutation probability p_mut', yLabel: 'P_any = 1 − (1 − p_mut)^N  (%)',
            series: [
              { label: 'N_genes = ' + ng, points: anyPts, color: '#0e7490' },
              { label: 'N_genes = ' + (ng + 2), points: anyPts2, color: '#d97706', dash: '5 4' }],
            refLines: [{ y: 100 * pAny, label: 'your p_mut', color: '#16a34a' }] },
          { title: 'Panel 2 — Genotype space doubles with every gene',
            xLabel: 'Number of genes', yLabel: 'Genotypes (2^N)', yLog: true,
            series: [{ label: 'N_space = 2^N_genes', points: spS, color: '#0e7490' }],
            markers: [{ x: ng, y: sp, label: 'current' }] }
        ]
      };
    },
    observations: [
      'At f = 0.01 the lineage needs d = 6.64 generations per transfer, so 50 000 generations is only about 7 530 transfers — each one a 100-fold bottleneck.',
      'The supply curve M = μn is a straight line (μ = 2.25×10⁻³ gives 45 mutations in 20 000 generations, about 113 in 50 000), while fitness bends towards the ceiling 1: with s_sel = 0.05 the time constant is 1/(s_sel·μ) ≈ 8 900 generations.',
      'Only about 20 of those 113 mutations are accepted at s_sel = 0.05; the other 90 are still mutations in the genome — the supply keeps flowing, the returns do not.',
      'Raising p_mut lifts the best-fitness curve past the crossover ceiling; with p_mut = 0 the run can never pass it, because recombination only reshuffles alleles already present. Mutation is what creates the new ones.',
      'Selection is multiplicative: the fittest of the four starting candidates scores 12 out of a total 28, so it is copied with probability 12/28 = 43 % instead of the uniform 25 %.',
      'P_any rises steeply with p_mut: at p_mut = 1/6 two thirds of the offspring carry a mutated gene and at p_mut = 0.5 nearly all do, and the same rate buys less exploration as the chromosome grows, because (1 − p_mut)^N falls.'
    ],
    conclusions: [
      'Mutation supply sets the pace of laboratory evolution: μ·G mutations arrive at a constant rate, and fitness saturates because returns diminish, not because mutations stop arriving.',
      'A genetic algorithm needs mutation because crossover alone cannot create a new allele — it only recombines existing ones, so the run freezes at the best recombinant available.',
      'With N genes the space is 2^N: six genes give only 64 genotypes but twelve give 4 096, so the per-gene mutation probability that keeps P_any high (1−(1−p)^N) falls as the chromosome grows.',
      'Both stories are the same story: search is only as good as the supply of novelty. ALE gets novelty from μ, the GA from p_mut, and in both cases the cost is paid in generations or offspring.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
