/* sim-community-diversity — how many taxa a sequencing sample sees, how diverse the community is, and how little of it grows on a plate. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.sims.register({
    id: 'sim-community-diversity',
    name: 'Diversity, rarefaction and plate count anomaly',
    topic: 'Microbial planet and omics',
    topicIds: ['microbial-planet', 'omics-and-microbiomes'],
    description:
      'A synthetic community with geometric abundances. Push one taxon towards dominance to collapse Shannon diversity and evenness, deepen the sequencing run to follow the rarefaction curve and the Chao1 estimate, and compare both with the taxa a plate can actually grow.',
    model:
      '<p><b>Community.</b> Geometric spectrum \\(p_i = \\frac{(1-r)r^{i-1}}{1-r^{S}}\\), \\(\\sum_i p_i = 1\\): a large \\(r\\) is a flat community, \\(r \\to 0\\) one dominant taxon.</p>' +
      '<p><b>Diversity.</b> \\(H = -\\sum_i p_i \\ln p_i\\) (nats), \\(H_{max} = \\ln S\\), evenness \\(E = H/H_{max}\\).</p>' +
      '<p><b>Rarefaction.</b> At depth \\(n\\) reads a taxon is seen with probability \\(1-(1-p_i)^n\\), so \\(S_{obs}(n) = \\sum_i [1-(1-p_i)^n]\\). Singletons \\(f_1 = \\sum_i n p_i (1-p_i)^{n-1}\\) and doubletons \\(f_2 = \\sum_i \\binom{n}{2} p_i^2 (1-p_i)^{n-2}\\) feed the estimator \\(S_{Chao1} = S_{obs} + f_1^2/(2f_2)\\).</p>' +
      '<p><b>Plate count anomaly.</b> Only the fraction \\(f_{cult}\\) grows on agar, so a plate shows at most \\(f_{cult}S\\) taxa while sequencing sees \\(S_{obs}\\) of them: the anomaly factor \\(F = 1/f_{cult}\\).</p>' +
      '<p><b>Assumptions.</b> Independent reads with replacement (no PCR bias), geometric abundances, and Chao1 is biased high as \\(f_2 \\to 0\\).</p>',
    params: [
      { id: 'S', label: 'Taxa in the community', symbol: 'S', min: 2, max: 500, step: 1, value: 100, unit: '1', description: 'How many species the community holds. It sets the richness ceiling S and the maximum diversity H_max = ln S.' },
      { id: 'r', label: 'Dominance ratio', symbol: 'r', min: 0, max: 0.99, step: 0.01, value: 0.9, unit: '1', description: 'How much rarer each successive taxon is: p_i = p_1 r^(i-1). r = 0 gives one taxon holding everything (H = 0, E = 0); r = 0.99 is nearly even.' },
      { id: 'n', label: 'Sequencing depth', symbol: 'n', min: 1, max: 100000, step: 1, value: 1000, unit: 'molecules', description: 'Number of reads. It sets how many taxa the run detects (S_obs) and how many singletons and doubletons feed the Chao1 estimator.' },
      { id: 'f_cult', label: 'Culturable fraction', symbol: 'f_cult', min: 0.001, max: 1, step: 0.001, value: 0.01, unit: '1', description: 'Fraction of the community that grows on a plate. 0.01 (1 %) is the classic environmental value; it sets F = 1/f_cult.' }
    ],
    compute: function (p) {
      var S = Math.max(2, Math.round(p.S));
      var r = Math.min(0.99, Math.max(0, p.r));
      var n = Math.max(1, Math.round(p.n));
      var fc = Math.min(1, Math.max(0.001, p.f_cult));
      var i, k, t;

      function spectrum(rr, ss) {
        var pr = new Array(ss), v, den, j;
        if (rr <= 0) {
          pr[0] = 1;
          for (j = 1; j < ss; j++) pr[j] = 0;
        } else {
          den = Math.max(1e-12, 1 - Math.pow(rr, ss));
          v = (1 - rr) / den;
          for (j = 0; j < ss; j++) { pr[j] = v; v *= rr; }
        }
        return pr;
      }
      function shannon(pr) {
        var h = 0, j;
        for (j = 0; j < pr.length; j++) if (pr[j] > 0) h -= pr[j] * Math.log(pr[j]);
        return h;
      }
      function stats(pr, nn) {
        var sobs = 0, f1 = 0, f2 = 0, pk, q, j;
        for (j = 0; j < pr.length; j++) {
          pk = pr[j]; q = 1 - pk;
          sobs += 1 - Math.pow(q, nn);
          f1 += nn * pk * Math.pow(q, nn - 1);
          if (nn >= 2) f2 += (nn * (nn - 1) / 2) * pk * pk * Math.pow(q, nn - 2);
        }
        return { sobs: sobs, f1: f1, f2: f2 };
      }
      function chao1(st) {
        if (st.f2 > 1e-9) return st.sobs + st.f1 * st.f1 / (2 * st.f2);
        return st.sobs + st.f1 * (st.f1 - 1) / (2 * (st.f2 + 1));
      }

      var probs = spectrum(r, S);
      var H = shannon(probs);
      var Hmax = Math.log(S);
      var E = H / Hmax;
      var cur = stats(probs, n);
      var chao = chao1(cur);

      /* rarefaction curve over sequencing depth */
      var depths = [], d, rare = [], chaoC = [], st;
      for (t = 0; t <= 40; t++) {
        d = Math.max(1, Math.round(Math.pow(10, (t / 40) * 5)));
        if (!depths.length || depths[depths.length - 1] !== d) depths.push(d);
      }
      if (depths.indexOf(n) < 0) { depths.push(n); depths.sort(function (a, b) { return a - b; }); }
      for (k = 0; k < depths.length; k++) {
        st = stats(probs, depths[k]);
        rare.push([depths[k], st.sobs]);
        chaoC.push([depths[k], chao1(st)]);
      }

      /* diversity against dominance */
      var hGrid = [], eGrid = [], rg, pg, hg;
      for (i = 0; i <= 100; i++) {
        rg = (0.99 * i) / 100;
        pg = spectrum(rg, S);
        hg = shannon(pg);
        hGrid.push([rg, hg]);
        eGrid.push([rg, hg / Hmax]);
      }

      /* plate count anomaly */
      var fGrid = [], cf;
      for (i = 0; i <= 100; i++) {
        cf = Math.pow(10, -3 + (3 * i) / 100);
        fGrid.push([cf, 1 / cf]);
      }

      return {
        scalars: [
          { label: 'Shannon diversity H', value: H, unit: '1', formula: 'H = -Σ p_i ln p_i' },
          { label: 'Maximum diversity H_max', value: Hmax, unit: '1', formula: 'H_max = ln S' },
          { label: 'Evenness E', value: E, unit: '1', formula: 'E = H / H_max' },
          { label: 'Share of the dominant taxon', value: probs[0] * 100, unit: '%', formula: 'p_1 = (1-r)/(1-r^S)' },
          { label: 'Expected taxa detected', value: cur.sobs, unit: '1', formula: 'S_obs = Σ [1 - (1-p_i)^n]' },
          { label: 'Chao1 richness estimate', value: chao, unit: '1', formula: 'S_Chao1 = S_obs + f_1²/(2 f_2)' },
          { label: 'Singleton taxa f_1', value: cur.f1, unit: '1', formula: 'f_1 = Σ n p_i (1-p_i)^(n-1)' },
          { label: 'Doubleton taxa f_2', value: cur.f2, unit: '1', formula: 'f_2 = Σ C(n,2) p_i² (1-p_i)^(n-2)' },
          { label: 'Culturable fraction', value: fc * 100, unit: '%', formula: 'f_cult' },
          { label: 'Plate count anomaly factor F', value: 1 / fc, unit: '1', formula: 'F = 1/f_cult' },
          { label: 'Taxa a plate can show', value: fc * S, unit: '1', formula: 'f_cult · S' }
        ],
        plots: [
          {
            title: 'Rarefaction: taxa detected and the Chao1 estimate',
            xLabel: 'Sequencing depth n (reads)', yLabel: 'Number of taxa (1)',
            xLog: true, yLog: true, xMin: 1, xMax: 100000, yMin: 1,
            series: [
              { label: 'Expected taxa detected S_obs(n)', points: rare, color: '#0e7490' },
              { label: 'Chao1 estimate', points: chaoC, color: '#d97706', dash: '5 4' }
            ],
            markers: [{ x: n, y: cur.sobs, label: 'your depth' }],
            refLines: [{ y: S, label: 'S = total taxa', color: '#94a3b8' }]
          },
          {
            title: 'Shannon diversity against dominance',
            xLabel: 'Dominance ratio r (1)', yLabel: 'Shannon diversity H (1)',
            xMin: 0, xMax: 0.99, yMin: 0, yMax: Hmax,
            series: [{ label: 'H = -Σ p_i ln p_i', points: hGrid, color: '#0e7490' }],
            markers: [{ x: r, y: H, label: 'your community' }],
            refLines: [{ y: Hmax, label: 'H_max = ln S', color: '#94a3b8' }]
          },
          {
            title: 'Evenness against dominance',
            xLabel: 'Dominance ratio r (1)', yLabel: 'Evenness E = H/H_max (1)',
            xMin: 0, xMax: 0.99, yMin: 0, yMax: 1,
            series: [{ label: 'E = H/H_max', points: eGrid, color: '#15803d' }],
            markers: [{ x: r, y: E, label: 'your community' }],
            refLines: [{ y: 1, label: 'perfect evenness', color: '#94a3b8' }]
          },
          {
            title: 'Plate count anomaly against culturable fraction',
            xLabel: 'Culturable fraction f_cult (1)', yLabel: 'Anomaly factor F = 1/f_cult (1)',
            xLog: true, yLog: true, xMin: 0.001, xMax: 1, yMin: 1, yMax: 1000,
            series: [{ label: 'F = 1/f_cult', points: fGrid, color: '#b91c1c' }],
            markers: [{ x: fc, y: 1 / fc, label: 'your plate' }]
          }
        ]
      };
    },
    observations: [
      'Raising r from 0 to 0.99 flattens the spectrum: H climbs from 0 to H_max = ln S (4.61 nats at S = 100) and evenness E from 0 to 1. At r = 0.5 the same 100 taxa give H = 1.39 nats, E = 0.30 — identical richness, a third of the diversity.',
      'The rarefaction curve saturates: 1 000 reads of the default community detect only about half of the 100 taxa, and the next doubling of depth adds far fewer new taxa than the first thousand did, because the tail taxa are too rare to be caught.',
      'Chao1 sits above S_obs at every depth and the gap is widest when the run is shallow: with few reads nearly every observed taxon is a singleton (f_1 large, f_2 tiny), so f_1²/(2 f_2) overshoots S; the estimator only becomes trustworthy once doubletons appear.',
      'Only a sliver of the community grows: at f_cult = 1 % a plate shows about one taxon out of S, so sequencing over-states what a dish can show by F = 100, while raising f_cult to 20 % cuts F to 5 without changing a single read.'
    ],
    conclusions: [
      'Richness is a sampling statistic, diversity is a property of the community: at r = 0.9 the true diversity is 3.25 nats (H_max = 4.61 nats), yet 1 000 reads report only about half the taxa — the sample always looks poorer than the community.',
      'Rarefaction to a common depth is the honest way to compare two samples, and Chao1 is the estimate to quote for a single sample, with the caveat that it overshoots badly when f_2 is small, i.e. in the shallow runs where the singletons are common and the doubletons missing.',
      'The great plate count anomaly is not a measurement error: if only a fraction f_cult of the taxa can grow, sequencing systematically reveals f_cult times more species than any single plate, so culture-based surveys underestimate diversity by the factor F = 1/f_cult, often 100-fold or more.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
