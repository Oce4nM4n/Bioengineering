/* 02-drive-sweep-simulator — the S-shaped sweep of a homing gene drive through a
 * cage, and the release decision that turns on how fast it sweeps. */
(function (root) {
  'use strict';
  var BIO = root.BIO;
  var CAP = 2000; /* generations simulated before the sweep counts as unfinished */

  BIO.sims.register({
    id: 'gene-drive-sweep-simulator',
    name: 'Gene drive sweep simulator',
    topic: 'Ecosystem engineering · designing biology and governance',
    topicIds: ['ecosystem-engineering', 'designing-biology-and-governance'],
    description:
      'Release a homing gene drive into a cage and watch its allele frequency climb as an S-shaped sweep. Move the conversion efficiency, the size of the release and the target frequency to see how many generations — and how many days — the sweep takes, and why a drive that cannot spread is a very different release decision.',
    model:
      '<p>A homing drive copies itself. With conversion efficiency \\(c\\), a heterozygote repairs from the drive chromosome, so it transmits the drive allele with probability \\(t = (1+c)/2\\): 97.5 % at \\(c = 0.95\\), Mendelian at \\(c = 0\\).</p>' +
      '<p>The drive frequency therefore grows by \\(\\Delta p = c\\,p(1-p)\\) per generation, fastest at \\(p = 0.5\\) where \\(\\Delta p_{max} = c/4\\). The exact one-generation update follows from the genotype frequencies: with transmission \\(t\\) from a heterozygote the next generation carries \\(p^2 + 2p(1-p)t = p + c\\,p(1-p)\\) of drive alleles. One generation is one discrete step, \\(p(n+1) = p(n) + c\\,p(n)(1-p(n))\\); read as a differential equation instead, \\(dp/dn = c\\,p(1-p)\\), it gives the closed form \\(p(n) = 1/(1 + ((1-p_0)/p_0)\\,e^{-cn})\\) and the time to a target \\(n^* = (1/c)\\ln\\!\\big(p_{target}(1-p_0)/(p_0(1-p_{target}))\\big)\\), with \\(days = n^*\\,g_{time}\\).</p>' +
      '<p>The closed form applies the selection continuously, so it runs ahead of the real generation-by-generation step near \\(p = 0.5\\); both curves are plotted. <strong>Assumptions:</strong> an infinite, panmictic population (so \\(p\\) is a frequency, not a count); no fitness cost of the drive; no spatial structure, density dependence or seasonality; no resistant alleles or mutation; \\(p_0\\) is the fraction of drive alleles in the cage at release; and the cage is closed, so the sweep continues unchecked. Real drives meet a resistance allele, and inbreeding depression or a dominant-lethal payload cuts the per-generation gain, so the sweep stalls below fixation and the closed form over-predicts.</p>',
    params: [
      { id: 'c', label: 'Conversion efficiency', symbol: 'c', min: 0, max: 1, step: 0.01, value: 0.95, unit: '1', description: 'Fraction of cut wild-type alleles converted to the drive. It sets the heterozygote transmission t = (1+c)/2 and the gain Δp = c·p(1−p). Drive designs for Anopheles are often quoted near 0.9; c = 0 is the Mendelian control, where the drive never spreads.' },
      { id: 'p0', label: 'Drive frequency at release', symbol: 'p₀', min: 0.001, max: 0.5, step: 0.001, value: 0.02, unit: '1', description: 'Fraction of alleles in the cage that are the drive at release — the size of the release against the wild-type population. A small p₀ means a long wait before the sweep takes off.' },
      { id: 'n', label: 'Generations after release', symbol: 'n', min: 2, max: 100, step: 1, value: 25, unit: 'generations', description: 'How many generations the cage is followed for; it sets the right-hand end of the generations plot.' },
      { id: 'g_time', label: 'Generation time', symbol: 'g_time', min: 1, max: 30, step: 1, value: 10, unit: 'days', description: 'Days per generation. Anopheles gambiae is roughly 10 days per generation in the laboratory, so 8 generations ≈ 80 days.' },
      { id: 'p_target', label: 'Target frequency', symbol: 'p_target', min: 0.05, max: 0.99, step: 0.01, value: 0.9, unit: '1', description: 'The frequency the release must reach, usually 0.9 or more. Because n* is logarithmic in it, raising the target costs generations in proportion to the log of the extra frequency.' }
    ],
    compute: function (p) {
      var c = p.c;
      var p0 = p.p0;
      var pTarget = p.p_target;
      var nMax = Math.max(2, Math.round(p.n));
      var gTime = Math.max(0.5, p.g_time);

      /* the discrete map p(n+1) = p(n) + c p(n) (1-p(n)), run well past the
         plotted window so the cage read-outs are defined everywhere */
      var pd = [p0];
      var nCross = (p0 >= pTarget) ? 0 : null;
      for (var i = 1; i <= CAP; i++) {
        var q = pd[i - 1];
        var qn = q + c * q * (1 - q);
        pd.push(qn);
        if (nCross === null && qn >= pTarget) nCross = i;
      }

      /* continuous (weak-selection) solution */
      function pCont(nn) {
        if (c <= 1e-9) return p0;
        return 1 / (1 + ((1 - p0) / p0) * Math.exp(-c * nn));
      }

      /* time to the target from the continuous model */
      var ratio = (pTarget * (1 - p0)) / (p0 * (1 - pTarget));
      var nStarRaw = c > 1e-9 ? Math.log(ratio) / c : Infinity;
      var nStar = isFinite(nStarRaw) ? Math.max(nStarRaw, 0) : Infinity;
      var noteStar = isFinite(nStar)
        ? (nStarRaw < 0 ? 'The target is already exceeded at release.' : null)
        : 'c = 0: the drive stays Mendelian and never reaches the target.';
      var noteCross = nCross === null
        ? 'Not reached within ' + CAP + ' generations.'
        : (nCross === 0 ? 'Already at the target at release.' : null);

      /* frequency at an arbitrary day, interpolated between generations */
      function pAtDay(day) {
        var g = day / gTime;
        var k = Math.floor(g);
        if (k < 0) k = 0;
        if (k >= pd.length - 1) return pd[pd.length - 1];
        var f = g - k;
        return pd[k] + f * (pd[k + 1] - pd[k]);
      }

      /* generations plot */
      var discGen = [], contGen = [], mendGen = [];
      for (var k = 0; k <= nMax; k++) {
        discGen.push([k, pd[k]]);
        contGen.push([k, pCont(k)]);
        mendGen.push([k, p0]);
      }

      /* days plot: always run out to at least day 210 so the cage read-outs sit
         on a curve */
      var daysMax = Math.max(nMax * gTime, 210);
      var genMaxDay = Math.min(CAP, Math.ceil(daysMax / gTime));
      var discDays = [], contDays = [], mendDays = [];
      for (var d = 0; d <= genMaxDay; d++) {
        discDays.push([d * gTime, pd[d]]);
        contDays.push([d * gTime, pCont(d)]);
        mendDays.push([d * gTime, p0]);
      }

      /* frequency gained per generation, and its maximum */
      var gainGen = [], gainMax = [];
      for (var gq = 0; gq <= nMax; gq++) {
        gainGen.push([gq, c * pd[gq] * (1 - pd[gq])]);
        gainMax.push([gq, c / 4]);
      }

      var mk1 = [];
      if (nCross !== null && nCross <= nMax) mk1.push({ x: nCross, y: pTarget, label: 'discrete crossing' });
      if (isFinite(nStar) && nStar <= nMax) mk1.push({ x: nStar, y: pTarget, label: 'continuous n*' });

      var mk2 = [{ x: 50, y: pAtDay(50), label: 'day 50' }];
      mk2.push({ x: 200, y: pAtDay(200), label: 'day 200' });
      if (nCross !== null && nCross * gTime <= daysMax) mk2.push({ x: nCross * gTime, y: pTarget, label: 'discrete crossing' });
      if (isFinite(nStar) && nStar * gTime <= daysMax) mk2.push({ x: nStar * gTime, y: pTarget, label: 'continuous n*' });

      return {
        scalars: [
          { label: 'Transmission from a heterozygote', value: 100 * (1 + c) / 2, unit: '%', formula: 't = (1+c)/2' },
          { label: 'Maximum gain per generation', value: 100 * c / 4, unit: '%', formula: 'Δp_max = c/4 at p = 0.5' },
          { label: 'Generations to target (continuous model)', value: isFinite(nStar) ? nStar : 'never', unit: 'generations', formula: 'n* = (1/c)·ln[p_t(1−p₀)/(p₀(1−p_t))]', note: noteStar },
          { label: 'Days to target (continuous model)', value: isFinite(nStar) ? nStar * gTime : 'never', unit: 'days', formula: 'days = n*·g_time' },
          { label: 'Generations to target (discrete sweep)', value: nCross === null ? 'not reached' : nCross, unit: 'generations', formula: 'first n with p(n) ≥ p_t', note: noteCross },
          { label: 'Days to target (discrete sweep)', value: nCross === null ? 'not reached' : nCross * gTime, unit: 'days', formula: 'n_cross · g_time' },
          { label: 'Drive frequency at cage day 50', value: 100 * pAtDay(50), unit: '%', formula: 'p(50/g_time)' },
          { label: 'Drive frequency at cage day 200', value: 100 * pAtDay(200), unit: '%', formula: 'p(200/g_time)' },
          { label: 'Drive frequency after n generations', value: 100 * pd[nMax], unit: '%', formula: 'p(n) from the discrete map' }
        ],
        plots: [
          {
            title: 'Drive frequency against generations',
            xLabel: 'Generations after release',
            yLabel: 'Drive frequency (fraction of alleles)',
            xMin: 0, xMax: nMax, yMin: 0, yMax: 1,
            series: [
              { label: 'Discrete sweep  p(n+1) = p(n) + c·p(1−p)', points: discGen, color: '#0e7490' },
              { label: 'Continuous form  p(n) = 1/(1+((1−p₀)/p₀)e^(−cn))', points: contGen, color: '#d97706', dash: '5 4' },
              { label: 'Mendelian control (c = 0)', points: mendGen, color: '#94a3b8', dash: '2 3' }
            ],
            refLines: [{ y: pTarget, label: 'target frequency', color: '#94a3b8' }],
            markers: mk1
          },
          {
            title: 'Drive frequency against days in the cage',
            xLabel: 'Days after release',
            yLabel: 'Drive frequency (fraction of alleles)',
            xMin: 0, xMax: daysMax, yMin: 0, yMax: 1,
            series: [
              { label: 'Discrete sweep', points: discDays, color: '#0e7490' },
              { label: 'Continuous form', points: contDays, color: '#d97706', dash: '5 4' },
              { label: 'Mendelian control (c = 0)', points: mendDays, color: '#94a3b8', dash: '2 3' }
            ],
            refLines: [{ y: pTarget, label: 'target frequency', color: '#94a3b8' }],
            markers: mk2
          },
          {
            title: 'Frequency gained per generation',
            xLabel: 'Generations after release',
            yLabel: 'Gain per generation',
            xMin: 0, xMax: nMax, yMin: 0,
            series: [
              { label: 'Gain c·p(1−p)', points: gainGen, color: '#b91c1c' },
              { label: 'Maximum gain c/4', points: gainMax, color: '#94a3b8', dash: '5 4' }
            ]
          }
        ]
      };
    },
    observations: [
      'The sweep is S-shaped: for small c·p₀ the drive sits near the release frequency, climbs fastest around p = 0.5 where the gain is c/4 per generation, then saturates near 1 as the wild-type alleles run out.',
      'With c = 0.95 and p₀ = 0.02 the closed form says the target 0.90 arrives after 6.4 generations (64 days at 10-day generations), but the discrete generation-by-generation map only crosses 0.90 at generation 8 (80 days) — the closed form is a continuous-time approximation that runs ahead of the real step.',
      'Set c = 0 and the drive stays exactly at p₀: the Mendelian control line is flat, n* is infinite and the release fails however long you wait. Halving c roughly doubles the generations to the target (n* ∝ 1/c), while a tenfold smaller release costs only a few extra generations because n* is logarithmic in p₀.',
      'Conversion efficiency shows up twice — in t = (1+c)/2 and in the maximum gain c/4 — so a lower-c drive both transmits worse and sweeps more slowly. At c = 0.5 the same release is only ~14 % at day 50 and still on the steep part of the curve, while c = 0.95 is past 43 % at day 50 and near fixation long before day 200.',
      'Calendar time, not generations, is what a release commits you to: a drive with c = 0.8 released at 10 % needs 5.5 generations, but at 45-day generations that is about 247 days, more than half a year.',
      'The generation-time slider moves the day axis without moving the generation axis: a longer generation buys the wild-type population time to evolve resistance.'
    ],
    conclusions: [
      'A drive is a release-and-governance decision, not only a molecular one: the question is not just whether the drive works, but how many generations of open-cage spread the release commits you to — and c sets that number through n* ≈ (1/c)·ln(p_target/p₀).',
      'Near-complete conversion buys a sweep that finishes inside one or two months in an Anopheles cage, which is exactly why it is hard to reverse: a release that reaches 90 % frequency in 8 generations cannot be recalled by removing the remaining wild-type mosquitoes.',
      'The gap between the closed form and the discrete sweep is not a rounding detail but the difference between a continuous approximation and the generation-by-generation reality of a cage — plan with the discrete numbers.',
      'Conversion efficiency is the main lever the engineer controls and the main governance risk: the same parameter that makes the drive effective makes the release irreversible, so governance has to fix in advance what frequency counts as success and how long the cage is allowed to run.',
      'With no fitness cost the model predicts fixation; resistance alleles, inbreeding depression and dominant-lethal payloads are what stop real drives, so the closed form is an upper bound on the sweep.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
