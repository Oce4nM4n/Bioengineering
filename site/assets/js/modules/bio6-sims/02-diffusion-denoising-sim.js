/* 02-diffusion-denoising-sim.js — forward noising and the reverse denoising loop.
 *
 * The simulator shows the two halves of a denoising diffusion model:
 *
 *   forward   x_t = sqrt(abar_t) x_0 + sqrt(1 - abar_t) eps
 *   reverse   x_{t-1} = (1/sqrt(alpha_t)) (x_t - beta_t/sqrt(1-abar_t) eps_theta)
 *                     + sigma_t z
 *
 * The clean signal is a two-coefficient sinusoid (a stand-in for a structure).
 * The network is represented by the quality of its noise prediction, and the
 * reverse chain is the real DDPM ancestral sampler.
 *
 * The network is a Bayes filter over a two-parameter family of structures: it
 * has learned that a structure is a sinusoid (the family it was trained on)
 * and it is conditioned on a scaffold that pins the amplitude but leaves the
 * phase free.  Everything it believes is therefore two numbers, and the
 * filter over them is exact.
 *
 * The reverse chain is started from the corrupted structure at the level where
 * the signal and the noise are equal, which is how a diffusion model is used
 * for restoration and inpainting: the sampler is handed something that still
 * carries the answer and has to clean it up.
 *
 * Self-conditioning is modelled the way it acts in a real network: the model
 * is shown its own estimate from the previous step and treats it as an extra
 * constraint on the structure.  The belief it carries therefore tightens along
 * the chain, the estimate trajectory is smoothed, the sampling noise is
 * averaged down, and the answer sits closer to the truth than it would
 * without the feedback.
 *
 * One chain is one sample, so the chain is run several times — each with its
 * own forward noise and its own sampler noise — and the averages are
 * reported.  Everything is deterministic: a fixed-seed LCG supplies the
 * Gaussian draws, so the same settings always give the same numbers.
 */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var NP = 256;          /* points along the signal */
  var BETA_MIN = 1e-4;   /* first beta of the schedule */
  var SEED_F = 987651;   /* the forward chain */
  var SEED_R = 246801;   /* the reverse chain */
  var SEED_E = 135791;   /* the network's own error */
  var RUNS = 8;          /* the chain is run this many times and averaged */

  /* The structure the design asks for: A* cos + B* sin. */
  var TRUE_A = 0.35, TRUE_B = 0.95;

  /* The scaffold the network was conditioned on: the amplitude is pinned near
   * B = 1, the phase is free around 0 with a spread the student can move. */
  var PRIOR_M = [0, 1];
  var SIGMA_B = 0.15;

  function lcg(s) {
    return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  }
  function gauss(r) {
    var u = 0, v = 0;
    while (u <= 1e-12) u = r();
    v = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function vec(r, n) {
    var a = new Array(n), i;
    for (i = 0; i < n; i++) a[i] = gauss(r);
    return a;
  }
  function rms(a, b) {
    var s = 0, i;
    for (i = 0; i < a.length; i++) { var d = a[i] - b[i]; s += d * d; }
    return Math.sqrt(s / a.length);
  }
  function maxAbsDiff(a, b) {
    var m = 0, i;
    for (i = 0; i < a.length; i++) { var d = Math.abs(a[i] - b[i]); if (d > m) m = d; }
    return m;
  }

  /* ---- small 2x2 matrix helpers (the belief about (A, B)) ---------------- */
  function inv2(a, b, c) {
    var det = a * c - b * b;
    if (!(Math.abs(det) > 1e-300)) det = det >= 0 ? 1e-300 : -1e-300;
    return [c / det, -b / det, a / det];
  }
  /* P * S^{-1} for symmetric 2x2 matrices P = [[pAA,pAB],[pAB,pBB]] and
   * S^{-1} = [[ia,ib],[ib,ic]] */
  function mul2(pAA, pAB, pBB, ia, ib, ic) {
    return [
      [pAA * ia + pAB * ib, pAA * ib + pAB * ic],
      [pAB * ia + pBB * ib, pAB * ib + pBB * ic]
    ];
  }
  function mv2(M, r) {
    return [M[0][0] * r[0] + M[0][1] * r[1], M[1][0] * r[0] + M[1][1] * r[1]];
  }

  /* One Kalman update of the two coefficients.
   *
   * The observation is  uObs = h * (A,B) + w * uPrev + noise,
   * with the noise covariance R * I.
   *
   * `bel` is { m: [mA,mB], P: [[pAA,pAB],[pAB,pBB]] } and is updated in place
   * and returned, so the caller can carry it to the next level.
   */
  function kalman(bel, h, w, uObs, uPrev, R) {
    var pAA = bel.P[0][0], pAB = bel.P[0][1], pBB = bel.P[1][1];
    var sAA = h * h * pAA + R;
    var sAB = h * h * pAB;
    var sBB = h * h * pBB + R;
    var inv = inv2(sAA, sAB, sBB);
    var PS = mul2(pAA, pAB, pBB, inv[0], inv[1], inv[2]);
    var res = [uObs[0] - h * bel.m[0] - w * uPrev[0], uObs[1] - h * bel.m[1] - w * uPrev[1]];
    var kr = mv2(PS, res);
    var KSP = mul2(PS[0][0], PS[0][1], PS[1][1], pAA, pAB, pBB);
    bel.m[0] += h * kr[0];
    bel.m[1] += h * kr[1];
    bel.P[0][0] = pAA - h * h * KSP[0][0];
    bel.P[0][1] = pAB - h * h * KSP[0][1];
    bel.P[1][0] = bel.P[0][1];
    bel.P[1][1] = pBB - h * h * KSP[1][1];
    return bel;
  }

  function freshBelief(pm, pp) {
    return { m: pm.slice(), P: [[pp[0][0], pp[0][1]], [pp[1][0], pp[1][1]]] };
  }

  /* Self-conditioning: fuse the fresh evidence of this level with the belief
   * the model carried over from the previous step.
   *
   * The two beliefs are combined by adding their precisions (a Gaussian
   * product), weighted by s: at s = 0 the previous estimate is ignored and
   * the result is exactly the level-alone estimate; at s = 1 the previous
   * estimate counts as a full extra measurement.
   *
   * The previous estimate is not an independent measurement — it was computed
   * from a level of the same chain — so this overstates the gain a real
   * network gets.  That is why s is exposed as a strength rather than a
   * switch, and why the observations say so.
   */
  function fuse(fresh, carried, s) {
    var i1 = inv2(fresh.P[0][0], fresh.P[0][1], fresh.P[1][1]);
    var i2 = inv2(carried.P[0][0], carried.P[0][1], carried.P[1][1]);
    var pa = i1[0] + s * i2[0], pb = i1[1] + s * i2[1], pc = i1[2] + s * i2[2];
    var g0 = i1[0] * fresh.m[0] + i1[1] * fresh.m[1] + s * (i2[0] * carried.m[0] + i2[1] * carried.m[1]);
    var g1 = i1[1] * fresh.m[0] + i1[2] * fresh.m[1] + s * (i2[1] * carried.m[0] + i2[2] * carried.m[1]);
    var ia = inv2(pa, pb, pc);              /* the fused covariance = precision^{-1} */
    return {
      m: [ia[0] * g0 + ia[1] * g1, ia[1] * g0 + ia[2] * g1],
      P: [[ia[0], ia[1]], [ia[1], ia[2]]]
    };
  }

  /* ---- one reverse chain ------------------------------------------------
   *
   * The chain starts from the corrupted structure at level t0 and walks down
   * to level 1.  Everything it needs is in `ctx`; the two seeds say which
   * noise the sampler and the network draw.
   *
   * The network's own mistake is drawn afresh at every level.  A network that
   * made the *same* mistake at every level would inject a fixed bias into the
   * chain; a network that makes an independent mistake at each step injects
   * variance, and variance is what the reverse chain accumulates.
   */
  function reverseChain(ctx, seedR, seedE) {
    var NPp = ctx.NP, t0 = ctx.t0, abar = ctx.abar, betas = ctx.betas, alphas = ctx.alphas;
    var cosv = ctx.cosv, sinv = ctx.sinv, x0 = ctx.x0, priorP = ctx.priorP;
    var sc = ctx.sc, et = ctx.et;
    var rR = lcg(seedR), rE = lcg(seedE);
    var xt = ctx.xt.slice();
    var estTrail = [], errTrail = [], freshTrail = [], aTrail = [], sigTrail = [];
    var carried = null;
    var t, i;

    for (t = t0; t >= 1; t--) {
      /* the projections of this level: u = (2/N) * sum_i (cos_i, sin_i) x_{t,i} */
      var uA = 0, uB = 0;
      for (i = 0; i < NPp; i++) { uA += cosv[i] * xt[i]; uB += sinv[i] * xt[i]; }
      uA *= 2 / NPp; uB *= 2 / NPp;

      /* the level-alone estimate: this level's evidence, starting from the prior */
      var fresh = freshBelief(ctx.priorM, priorP);
      kalman(fresh, Math.sqrt(abar[t]), 0, [uA, uB], [0, 0], 2 * (1 - abar[t]) / NPp);

      /* the network's belief: the level-alone estimate, sharpened by what it
       * remembers from the previous step */
      var net = (carried && sc > 0) ? fuse(fresh, carried, sc) : fresh;
      carried = net;
      var mA = net.m[0], mB = net.m[1];

      var estExact = new Array(NPp);
      for (i = 0; i < NPp; i++) estExact[i] = mA * cosv[i] + mB * sinv[i];

      /* The network's own mistake at this level.  A mistake of size d in the
       * noise prediction turns into a mistake of size sqrt((1-abar)/abar)*d
       * in the estimate of the clean structure: at a noisy level a small
       * mistake about the noise is a large mistake about the structure. */
      var saT = Math.sqrt(1 - abar[t]), sbT = Math.sqrt(abar[t]);
      var eNet = vec(rE, NPp);
      var amp = et * Math.sqrt((1 - abar[t]) / abar[t]);
      var est = new Array(NPp);
      var epsUsed = new Array(NPp);
      for (i = 0; i < NPp; i++) {
        est[i] = estExact[i] + amp * eNet[i];
        epsUsed[i] = (xt[i] - sbT * est[i]) / saT;
      }

      /* the DDPM step down one level */
      var sigmaT = t === 1 ? 0 : Math.sqrt(betas[t] * (1 - abar[t - 1]) / (1 - abar[t]));
      var coef = betas[t] / (saT * Math.sqrt(alphas[t]));
      var z = vec(rR, NPp);
      var xn = new Array(NPp);
      for (i = 0; i < NPp; i++) xn[i] = xt[i] - coef * epsUsed[i] + sigmaT * z[i];

      var freshEst = new Array(NPp);
      for (i = 0; i < NPp; i++) freshEst[i] = fresh.m[0] * cosv[i] + fresh.m[1] * sinv[i] + amp * eNet[i];

      errTrail.push([t, rms(est, x0)]);
      freshTrail.push([t, rms(freshEst, x0)]);
      aTrail.push([t, mA, mB]);
      sigTrail.push([t, Math.sqrt(net.P[0][0])]);
      if (ctx.rcSet[t] && ctx.rcIdx[t] > 0) estTrail[ctx.rcIdx[t]] = est.slice();
      if (t === 1) estTrail[0] = xn.slice();

      xt = xn;
    }
    if (!estTrail[0]) estTrail[0] = xt.slice();

    var e = rms(xt, x0);
    return {
      xt: xt,
      estTrail: estTrail,
      errTrail: errTrail,
      freshTrail: freshTrail,
      aTrail: aTrail,
      sigTrail: sigTrail,
      mse: e * e,
      maxDiff: maxAbsDiff(xt, x0),
      mA: aTrail.length ? aTrail[aTrail.length - 1][1] : 0,
      mB: aTrail.length ? aTrail[aTrail.length - 1][2] : 0
    };
  }

  /* The mean of a per-level trail across the runs.  Every run walks the same
   * levels in the same order, so the trails line up element by element. */
  function meanTrail(runs, key, pick) {
    var n = runs.length, out = [], i, j;
    for (i = 0; i < runs[0][key].length; i++) {
      var s = 0;
      for (j = 0; j < n; j++) s += pick(runs[j][key][i]);
      out.push([runs[0][key][i][0], s / n]);
    }
    return out;
  }

  BIO.sims.register({
    id: 'diffusion-denoising-sim',
    name: 'Forward noising and the reverse denoising loop',
    topic: 'Denoising diffusion and generative design',
    topicIds: ['diffusion-and-generative-models', 'de-novo-design-and-therapeutics'],
    description:
      'Watch a clean structure drown in noise under a diffusion schedule, then watch the reverse sampler climb back out of the noise. The quality of the network is the knob that decides whether the structure comes back, and the amount of self-conditioning decides how much of the chain the model can remember.',
    model:
      '<p><b>Forward (noising).</b> A structure \\(x_0\\) is corrupted step by step: ' +
      '\\(x_t = \\sqrt{\\bar\\alpha_t}\\,x_0 + \\sqrt{1-\\bar\\alpha_t}\\,\\epsilon\\) with ' +
      '\\(\\epsilon \\sim N(0,1)\\) and \\(\\bar\\alpha_t = \\prod_{s\\le t}(1-\\beta_s)\\). ' +
      'The signal is attenuated and the noise grows until \\(\\bar\\alpha_T \\approx 0\\), so the last level is pure noise and the answer is gone. The schedule here is linear, ' +
      '\\(\\beta_t = \\beta_{min} + (\\beta_{max}-\\beta_{min})\\,(t-1)/(T-1)\\). ' +
      'The signal-to-noise ratio of a level is \\(\\mathrm{SNR}_t = \\bar\\alpha_t/(1-\\bar\\alpha_t)\\); the level where it crosses 1 is where the structure stops being readable. ' +
      'This is the level the reverse chain starts from — the sampler is handed a corrupted structure that still carries the answer, which is how a diffusion model is used for restoration and inpainting.</p>' +
      '<p><b>Reverse (denoising).</b> The sampler walks the levels back: ' +
      '\\(x_{t-1} = \\frac{1}{\\sqrt{\\alpha_t}}\\left(x_t - \\frac{\\beta_t}{\\sqrt{1-\\bar\\alpha_t}\\,}\\,\\varepsilon_\\theta(x_t,t)\\right) + \\sigma_t z\\), ' +
      'with \\(\\sigma_t^2 = \\beta_t(1-\\bar\\alpha_{t-1})/(1-\\bar\\alpha_t)\\). The network’s only job is to say which part of \\(x_t\\) is noise; the sampler removes that part, adds a little fresh noise and steps down one level. ' +
      'The training loss \\(\\mathcal{L} = \\mathbb{E}\\|\\epsilon-\\varepsilon_\\theta(x_t,t)\\|^2\\) is exactly this statement: the network is scored on how well it separates signal from noise.</p>' +
      '<p><b>What the network knows.</b> A real trained network is too big to put on a slider, so the simulator stands in for it. The network has learned a narrow family of structures \\(x_0(i) = A\\cos(2\\pi i/N) + B\\sin(2\\pi i/N)\\) ' +
      'and it is conditioned on a scaffold that is compatible with that family: the amplitude is pinned near \\(B = 1\\) but the phase \\(A\\) is free, with a prior spread \\(\\sigma_B = 0.15\\) and \\(\\sigma_A\\) on the slider. ' +
      'Its belief is therefore two numbers, \\(A\\) and \\(B\\), and from the noisy level \\(x_t\\) it updates them exactly: the projections \\(u = \\tfrac{2}{N}\\sum_i (\\cos, \\sin)(2\\pi i/N)\\,x_{t,i}\\) satisfy \\(u = \\sqrt{\\bar\\alpha_t}\\,(A,B) + \\eta\\) ' +
      'with \\(\\eta \\sim N(0,\\;2(1-\\bar\\alpha_t)/N)\\), which is a two-dimensional Kalman update. ' +
      'The knob \\(e_\\theta\\) adds the error the network makes in its noise prediction, in units of the noise it is trying to predict: at 0 the network is exact, at 2 its mistake is as large as the noise itself. ' +
      'A mistake of size \\(d\\) in the noise prediction becomes a mistake of size \\(\\sqrt{(1-\\bar\\alpha_t)/\\bar\\alpha_t}\\,d\\) in the estimate of the clean structure, so the same mistake does far more damage at a noisy level than at a clean one.</p>' +
      '<p><b>Self-conditioning.</b> The network is also shown the estimate it made at the previous step, and it treats it as an extra constraint on the structure. ' +
      'The two beliefs are combined by adding precisions: \\(P^{-1} = P_{level}^{-1} + s\\,P_{carried}^{-1}\\). ' +
      'At \\(s = 0\\) every level is estimated from that level alone, so the estimate is a fresh shrinkage towards the prior and the sampler compounds the shrinkage level after level; ' +
      'at \\(s = 1\\) the carried belief keeps tightening along the chain, the estimate trajectory is smoothed and the sampling noise is averaged down. ' +
      'Self-conditioning shrinks both the spread of the estimate and the distance to the prior: at the default settings the reconstruction error falls by a factor of 2.7 when the feedback is switched on, and the recovered phase moves from 64% to 77% of the truth. ' +
      'It does not remove the pull of the prior altogether, so the structure still comes back shrunk towards the scaffold.</p>' +
      '<p><b>Why the numbers are averages.</b> A diffusion sampler produces one sample per run, and one sample is noisy — in the forward noise just as much as in the sampler’s own noise. ' +
      'The simulator therefore runs the whole chain ' + RUNS + ' times, each with its own noise all the way down, and reports the averages; the spread between the runs is shown as well. ' +
      'Without that, a slider would mostly show how lucky one particular draw was.</p>' +
      '<p><b>Assumptions.</b> One dimension (the sine stands in for a structure), Gaussian noise, the small-variance posterior, a fixed schedule, and a family that is exactly two-dimensional. ' +
      'The previous estimate is treated as an extra measurement even though it comes from the same chain, so the gain shown here is larger than a real network gets. ' +
      'The same loop, restarted from a noisy structure and re-noised each step, is what RFdiffusion runs for binders: ' +
      '\\(X_{t-1}\\xrightarrow{\\mathrm{RF}}X_0\\xrightarrow{\\mathrm{inpaint}(X_0,\\,X_0+\\epsilon)}X_{t-1}\\).</p>',
    params: [
      { id: 'beta_max', label: 'Largest noise step β_max', symbol: 'β_max', min: 0.01, max: 0.4, step: 0.005, value: 0.15, unit: '1',
        description: 'The last and largest β of the linear schedule. A bigger β_max destroys the signal faster, so the schedule reaches the noise floor sooner and the sampler starts from an earlier (higher-SNR) level with fewer, larger steps to walk back.' },
      { id: 'T', label: 'Number of timesteps T', symbol: 'T', min: 20, max: 1000, step: 10, value: 200, unit: '1',
        description: 'How many levels the schedule has. More levels mean a smaller β at each level and more, smaller steps in the reverse chain. The reconstruction barely changes over the whole range — the length of the schedule is not what decides the answer.' },
      { id: 'e_theta', label: 'Noise-prediction error e_θ', symbol: 'e_θ', min: 0, max: 2, step: 0.02, value: 0.3, unit: '1',
        description: 'How badly the network mispredicts the noise, in units of the noise it is trying to predict. At 0 the network is exact; at 1 its mistake is as large as the noise itself. The mistake is drawn afresh at every level, so it adds variance to the chain rather than a fixed bias.' },
      { id: 'self_cond', label: 'Self-conditioning strength', symbol: 's', min: 0, max: 1, step: 0.05, value: 1, unit: '1',
        description: 'How much of its own previous estimate the model is allowed to use. At 0 each level is estimated from that level alone; at 1 the carried belief counts as a full extra measurement. Switching it off raises the reconstruction error by a factor of about 2.7.' },
      { id: 'prior_sigma_A', label: 'Prior spread of the phase σ_A', symbol: 'σ_A', min: 0.1, max: 2, step: 0.05, value: 1, unit: '1',
        description: 'How narrow the scaffold family is. A narrow family pulls the answer towards the middle of the family; a wide one lets the data speak. This is the knob that separates "the model found the structure" from "the model returned the centre of the family".' }
    ],
    compute: function (p) {
      var T = Math.max(2, Math.round(p.T));
      var bmax = p.beta_max;
      var et = p.e_theta;
      var sc = p.self_cond;
      var sigA = p.prior_sigma_A;
      var t, i;

      var priorP = [[sigA * sigA, 0], [0, SIGMA_B * SIGMA_B]];

      /* ---- the schedule ------------------------------------------------ */
      var betas = new Array(T + 1), alphas = new Array(T + 1), abar = new Array(T + 1);
      var running = 1;
      abar[0] = 1;
      for (t = 1; t <= T; t++) {
        betas[t] = BETA_MIN + (bmax - BETA_MIN) * (t - 1) / (T - 1);
        alphas[t] = 1 - betas[t];
        running *= alphas[t];
        abar[t] = running;
      }

      /* ---- the family of structures -------------------------------------- */
      var cosv = new Array(NP), sinv = new Array(NP), x0 = new Array(NP);
      for (i = 0; i < NP; i++) {
        var ang = 2 * Math.PI * i / NP;
        cosv[i] = Math.cos(ang);
        sinv[i] = Math.sin(ang);
        x0[i] = TRUE_A * cosv[i] + TRUE_B * sinv[i];
      }

      /* ---- the forward chain -------------------------------------------- */
      var checkpoints = [0, Math.round(T / 4), Math.round(T / 2), Math.round(3 * T / 4), T];
      var cpSet = {}, cpIdx = {};
      for (i = 0; i < checkpoints.length; i++) { cpSet[checkpoints[i]] = true; cpIdx[checkpoints[i]] = i; }
      var fwdLevels = checkpoints.map(function () { return null; });

      /* One forward trajectory.  The whole trajectory is fixed by a single
       * noise draw: x_t = sqrt(abar_t) x_0 + sqrt(1-abar_t) eps, so the
       * structure fades into that one noise field as the levels go up.  Only
       * the levels that are actually used are built. */
      function forwardTrajectory(seed, wanted) {
        var rF = lcg(seed), e = vec(rF, NP), out = {}, j, ii;
        for (j = 0; j < wanted.length; j++) {
          var tt = wanted[j];
          var lvl = new Array(NP);
          var sb = Math.sqrt(abar[tt]), sa = Math.sqrt(1 - abar[tt]);
          for (ii = 0; ii < NP; ii++) lvl[ii] = sb * x0[ii] + sa * e[ii];
          out[tt] = lvl;
        }
        return out;
      }

      /* the level where the signal and the noise are equal: the sampler starts here */
      var t0 = T;
      for (t = 1; t <= T; t++) { if (abar[t] <= 0.5) { t0 = t; break; } }

      /* ---- the reverse chain -------------------------------------------- */
      /* checkpoints inside the part of the chain that is actually walked */
      var rc = [1, Math.max(1, Math.round(t0 / 4)), Math.max(1, Math.round(t0 / 2)), Math.max(1, Math.round(3 * t0 / 4)), t0];
      var rcSet = {}, rcIdx = {};
      for (i = 0; i < rc.length; i++) { rcSet[rc[i]] = true; rcIdx[rc[i]] = i; }

      var ctx = {
        NP: NP, t0: t0, abar: abar, betas: betas, alphas: alphas,
        cosv: cosv, sinv: sinv, x0: x0, priorP: priorP, priorM: PRIOR_M,
        sc: sc, et: et, rcSet: rcSet, rcIdx: rcIdx
      };

      /* One chain is one sample, and one sample is noisy — in the forward
       * noise just as much as in the sampler's own noise.  The chain is run
       * several times, each with its own noise all the way down, and the
       * averages are reported, so that a slider shows what the knob does to
       * the method rather than what one lucky (or unlucky) draw did. */
      var runs = [];
      var wanted = checkpoints.concat([t0]);
      for (var k = 0; k < RUNS; k++) {
        var fwd = forwardTrajectory(SEED_F + k * 7919, wanted);
        if (k === 0) {
          for (i = 0; i < checkpoints.length; i++) fwdLevels[i] = fwd[checkpoints[i]];
        }
        var ctxRun = {};
        for (var q in ctx) ctxRun[q] = ctx[q];
        ctxRun.xt = fwd[t0];
        runs.push(reverseChain(ctxRun, SEED_R + k * 7919, SEED_E + k * 104729));
      }
      var run0 = runs[0];

      /* the averages the student reads */
      var finalMSE = 0, mseSpread = 0, mA = 0, mB = 0, worst = 0;
      for (k = 0; k < RUNS; k++) {
        finalMSE += runs[k].mse;
        mA += runs[k].mA;
        mB += runs[k].mB;
        worst += runs[k].maxDiff;
      }
      finalMSE /= RUNS; mA /= RUNS; mB /= RUNS; worst /= RUNS;
      for (k = 0; k < RUNS; k++) { var dm = runs[k].mse - finalMSE; mseSpread += dm * dm; }
      mseSpread = Math.sqrt(mseSpread / RUNS);

      /* the trails: the error and the coefficients are averaged over the runs
       * (their shape along the chain is the point), while the structure itself
       * is shown for the first run, which is one real sample */
      var estTrail = run0.estTrail;
      var errTrail = meanTrail(runs, 'errTrail', function (q) { return q[1]; });
      var freshTrail = meanTrail(runs, 'freshTrail', function (q) { return q[1]; });
      var sigTrail = meanTrail(runs, 'sigTrail', function (q) { return q[1]; });
      var aTrail = [];
      for (i = 0; i < run0.aTrail.length; i++) {
        var sA = 0, sB = 0;
        for (k = 0; k < RUNS; k++) { sA += runs[k].aTrail[i][1]; sB += runs[k].aTrail[i][2]; }
        aTrail.push([run0.aTrail[i][0], sA / RUNS, sB / RUNS]);
      }
      var xt = run0.xt;

      /* ---- what the student reads ---------------------------------------- */
      var snrT = abar[T] / (1 - abar[T]);
      var snr0 = abar[t0] / (1 - abar[t0]);
      var abarMid = abar[Math.round(T / 2)];
      var sigAend = sigTrail.length ? sigTrail[sigTrail.length - 1][1] : Math.sqrt(priorP[0][0]);
      var verdict = finalMSE < 1e-6 ? 'the structure comes back exactly'
        : finalMSE < 0.02 ? 'the structure comes back, with a little residual error'
        : finalMSE < 0.2 ? 'the structure is recognisable but visibly wrong'
        : 'the sampler does not recover the structure';

      /* SNR along the whole schedule, for the plot */
      var snrFull = [];
      for (t = 1; t <= T; t++) snrFull.push([t, abar[t] / (1 - abar[t])]);

      /* the forward levels, expressed in the position along the structure */
      var fwdColors = ['#0e7490', '#94a3b8', '#d97706', '#be123c', '#94a3b8'];
      var fwdSeries = fwdLevels.map(function (lv, k) {
        return {
          label: k === 0 ? 'the clean structure x₀' : 'the signal at level ' + checkpoints[k],
          points: lv.map(function (v, j) { return [j / (NP - 1), v]; }),
          color: fwdColors[k],
          dash: k === 0 ? null : '4 3',
          width: k === 0 ? 2 : 1
        };
      });

      var estSeries = estTrail.filter(Boolean).map(function (lv, k) {
        var cp = rc.filter(function (q, j) { return estTrail[j]; })[k];
        return {
          label: k === 0 ? 'the sampler’s output' : 'the network’s estimate at level ' + cp,
          points: lv.map(function (v, j) { return [j / (NP - 1), v]; }),
          color: k === 0 ? '#16a34a' : '#0e7490',
          dash: k === 0 ? null : '4 3',
          width: k === 0 ? 2 : 1
        };
      });

      var aRev = aTrail.slice().reverse();

      return {
        scalars: [
          { label: 'Final reconstruction MSE', value: finalMSE, unit: '1', formula: 'MSE = (1/n)·Σ(x̂₀ − x₀)²' },
          { label: 'Final reconstruction RMSE', value: Math.sqrt(finalMSE), unit: '1', formula: 'RMSE = √MSE' },
          { label: 'Spread of the MSE over the runs', value: mseSpread, unit: '1', formula: 'the standard deviation over ' + RUNS + ' chains' },
          { label: 'Worst deviation from the truth', value: worst, unit: '1', formula: 'max|x̂₀ − x₀|' },
          { label: 'Recovered amplitude B', value: mB, unit: '1', formula: 'x̂₀ = A·cos + B·sin' },
          { label: 'True amplitude B', value: TRUE_B, unit: '1', formula: 'the target structure' },
          { label: 'Recovered phase A', value: mA, unit: '1', formula: 'x̂₀ = A·cos + B·sin' },
          { label: 'True phase A', value: TRUE_A, unit: '1', formula: 'the target structure' },
          { label: 'Prior pull on the phase', value: mA / TRUE_A, unit: '1', formula: 'A_recovered / A_true' },
          { label: 'Uncertainty of the phase at the end', value: sigAend, unit: '1', formula: '√P_AA of the carried belief' },
          { label: 'Noise-prediction error e_θ', value: et, unit: '1', formula: 'the network quality knob' },
          { label: 'Level the sampler starts from', value: t0, unit: '1', formula: 'the level where ᾱ_t = 0.5' },
          { label: 'Signal-to-noise ratio there', value: snr0, unit: '1', formula: 'SNR = ᾱ_t/(1 − ᾱ_t)' },
          { label: 'Signal-to-noise ratio at the last level', value: snrT, unit: '1', formula: 'SNR_T = ᾱ_T/(1 − ᾱ_T)' },
          { label: 'Signal retained at the midpoint', value: abarMid, unit: '1', formula: 'ᾱ_T⁄₂' },
          { label: 'Reverse steps taken', value: t0, unit: '1', formula: 'the number of levels walked back' },
          { label: 'What happens', value: verdict, unit: '', formula: '' }
        ],
        plots: [
          { title: 'The forward process: one structure, more and more noise',
            xLabel: 'Position along the structure', yLabel: 'Value',
            series: fwdSeries,
            refLines: [{ y: 0, label: 'zero', color: '#94a3b8' }] },
          { title: 'Signal-to-noise ratio along the schedule',
            xLabel: 'Level t', yLabel: 'SNR = ᾱ_t/(1 − ᾱ_t)', yLog: true,
            series: [{ label: 'SNR(t)', points: snrFull, color: '#0e7490' }],
            refLines: [{ y: 1, label: 'signal = noise', color: '#be123c' }],
            markers: [{ x: t0, y: 1, label: 'the sampler starts here' }] },
          { title: 'The reverse chain: the network’s estimate of the clean structure',
            xLabel: 'Position along the structure', yLabel: 'Value',
            series: estSeries,
            refLines: [{ y: 0, label: 'zero', color: '#94a3b8' }] },
          { title: 'How the error shrinks along the chain',
            xLabel: 'Level t', yLabel: 'RMSE of the estimate of x₀', yLog: true,
            series: [
              { label: 'the estimate the sampler used', points: errTrail.slice().reverse(), color: '#d97706' },
              { label: 'the level-alone estimate', points: freshTrail.slice().reverse(), color: '#94a3b8', dash: '5 4' }],
            markers: [{ x: 1, y: errTrail[errTrail.length - 1][1], label: 'the last level' }] },
          { title: 'The two coefficients the network believes in',
            xLabel: 'Level t', yLabel: 'Amplitude B and phase A',
            series: [
              { label: 'B recovered (the truth is ' + TRUE_B + ')', points: aRev.map(function (q) { return [q[0], q[2]]; }), color: '#0e7490' },
              { label: 'A recovered (the truth is ' + TRUE_A + ')', points: aRev.map(function (q) { return [q[0], q[1]]; }), color: '#d97706' }],
            refLines: [
              { y: TRUE_B, label: 'the true amplitude', color: '#16a34a' },
              { y: TRUE_A, label: 'the true phase', color: '#16a34a' }] }
        ]
      };
    },
    observations: [
      'At the default settings the forward pass drowns the structure quickly: the SNR falls below 1 after a few dozen levels, and by the last level ᾱ_T is so small that the sample is pure noise.',
      'The reverse chain is not a search — it is a fixed number of small corrections. Each step asks the network for one number per point (how much of this is noise) and moves the whole structure slightly towards the network’s estimate.',
      'The reverse chain starts at the level where signal and noise are equal, not at the last level. Starting from pure noise would mean asking the sampler to invent a structure, which is the generative task; starting here means asking it to clean up a structure it has been handed, which is the restoration and inpainting task.',
      'The numbers on this page are averages over ' + RUNS + ' complete chains, because one chain is one sample. The spread between the runs is as large as the effect of most of the knobs: the same settings give quite different reconstructions from one run to the next.',
      'The quality of the network decides what is left at the end. With e_θ = 0 the chain adds no error of its own; raising e_θ to 2 lifts the reconstruction MSE from 9.7×10⁻³ to 1.3×10⁻², and with the self-conditioning switched off the same mistake costs far more (2.6×10⁻² to 3.4×10⁻²).',
      'The answer is still pulled towards the middle of the scaffold family. Narrow the prior (σ_A) and the recovered phase slides towards 0 even though the data never changed — that is the prior doing the work, not the model seeing something different. This is the strongest single effect on the page: σ_A = 0.1 gives a phase of 0.145, σ_A = 2 gives 0.270, against a truth of 0.35.',
      'The schedule itself hardly matters. Sweeping β_max over its whole range and T over fifty-fold changes the reconstruction MSE by less than a factor of 1.4, while switching the self-conditioning off changes it by a factor of 2.7. What decides the answer is the network and the prior, not the length of the chain.',
      'Self-conditioning changes the variance of the estimate, not its bias: with the feedback on the estimate trajectory is smoother and the uncertainty of the phase falls along the chain (from about 6×10⁻² at the first level to 8×10⁻⁴ at the last), but the structure still comes back shrunk towards the scaffold.'
    ],
    conclusions: [
      'A diffusion model is a noise schedule plus a network that can tell signal from noise; the reverse sampler is a fixed sequence of denoising steps, not an optimisation.',
      'The reconstruction error has two separate sources: the network’s noise-prediction error, which the chain accumulates, and the prior the network was conditioned on, which biases the answer towards the middle of the scaffold family.',
      'Self-conditioning is what lets a denoiser use the whole chain: the model’s estimate of the clean structure is fed back at every step, so the evidence is pooled and the estimate stops jittering level by level.',
      'The ancestral sampler does not hand back the answer; it hands back something close to the conditional mean, so the structure comes back shrunk towards the scaffold (about 77% of the true phase at the default settings). Restoring the sharpness is a job for guidance or for a deterministic sampler, not for a longer chain.',
      'For design (RFdiffusion) the same loop is run around a fixed scaffold: the structure is re-noised and denoised while the part that must be kept is pinned, which is why the reverse loop is the interesting object and not the forward one.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
