/* 03-turing-pattern.js — Gray–Scott reaction–diffusion: two coupled species with different diffusivities turn a uniform sheet into stripes and spots. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var N = 56;         // grid side, in cells
  var STEPS = 6000;   // explicit Euler steps per run
  var SAMPLE = 20;    // record every SAMPLE steps -> 301 samples

  /* neighbour tables for the periodic grid */
  var UP = [], DN = [], LF = [], RT = [];
  (function () {
    for (var i = 0; i < N; i++) {
      UP.push(((i + N - 1) % N) * N); DN.push(((i + 1) % N) * N);
      LF.push((i + N - 1) % N); RT.push((i + 1) % N);
    }
  })();

  /* deterministic hash noise — no Math.random, no Date */
  function hash(x, y, s) {
    var h = Math.imul(x * 374761393 + y * 668265263 + s * 1442695041, 1) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }

  /* smooth value noise, correlation length 3 cells */
  function noise(x, y, s) {
    var gx = x / 3, gy = y / 3;
    var x0 = Math.floor(gx), y0 = Math.floor(gy), fx = gx - x0, fy = gy - y0;
    var sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    var a = hash(x0, y0, s), b = hash(x0 + 1, y0, s);
    var c = hash(x0, y0 + 1, s), d = hash(x0 + 1, y0 + 1, s);
    return (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
  }

  /* connected regions above a threshold = number of spots / stripes */
  function countBlobs(u, thr) {
    var n2 = u.length, seen = new Uint8Array(n2), stack = new Int32Array(n2);
    var count = 0, i;
    for (i = 0; i < n2; i++) {
      if (seen[i] || u[i] <= thr) continue;
      count++;
      var sp = 0; stack[sp++] = i; seen[i] = 1;
      while (sp > 0) {
        var c = stack[--sp];
        var j = (c / N) | 0, ii = c - j * N, m;
        m = j * N + LF[ii]; if (!seen[m] && u[m] > thr) { seen[m] = 1; stack[sp++] = m; }
        m = j * N + RT[ii]; if (!seen[m] && u[m] > thr) { seen[m] = 1; stack[sp++] = m; }
        m = UP[j] + ii; if (!seen[m] && u[m] > thr) { seen[m] = 1; stack[sp++] = m; }
        m = DN[j] + ii; if (!seen[m] && u[m] > thr) { seen[m] = 1; stack[sp++] = m; }
      }
    }
    return count;
  }

  /* median peak-to-peak spacing of the rows of u, in grid cells */
  function spacing(u) {
    var gaps = [];
    for (var j = 0; j < N; j++) {
      var base = j * N, prev = -1, first = -1, hits = 0;
      for (var i = 0; i < N; i++) {
        var c = u[base + i];
        if (c > u[base + LF[i]] && c > u[base + RT[i]]) {
          if (prev >= 0) gaps.push(i - prev); else first = i;
          prev = i; hits++;
        }
      }
      if (hits > 1) gaps.push(first + N - prev);
    }
    if (!gaps.length) return 0;
    gaps.sort(function (a, b) { return a - b; });
    return gaps[gaps.length >> 1];
  }

  function stats(u) {
    var n2 = u.length, i, sum = 0, mn = Infinity, mx = -Infinity;
    for (i = 0; i < n2; i++) {
      var a = u[i]; sum += a; if (a < mn) mn = a; if (a > mx) mx = a;
    }
    var amp = mx - mn;
    if (amp < 0.02) return { amp: amp, peaks: 0, lambda: 0, min: mn, max: mx };
    return {
      amp: amp,
      peaks: countBlobs(u, sum / n2 + 0.5 * amp),
      lambda: spacing(u),
      min: mn, max: mx
    };
  }

  BIO.sims.register({
    id: 'bio1-turing-pattern',
    name: 'Turing pattern (reaction-diffusion) simulator',
    topic: 'Diffusion',
    topicIds: ['diffusion', 'physical-constraints-and-biomimicry'],
    description:
      'A sheet of substrate and a sheet of autocatalyst, each spreading at its own rate. Start from a nearly uniform sheet with one small perturbation and watch stripes and spots appear — or fade away.',
    model:
      '<p>Two species diffuse over a 2D sheet and react with each other. The substrate \\(u\\) is fed in at rate \\(F\\) and the autocatalyst \\(v\\) is removed at rate \\(F+k\\); \\(v\\) catalyses its own production from \\(u\\) and burns \\(u\\) in doing so:</p>' +
      '<p>\\(\\partial u/\\partial t = D_u \\nabla^2 u - uv^2 + F(1-u)\\) and \\(\\partial v/\\partial t = D_v \\nabla^2 v + uv^2 - (F+k)v\\).</p>' +
      '<p>Diffusion on its own can only smooth a sheet: every spatial detail of size \\(L\\) decays at the rate \\(D/L^2\\). Diffusion can only <em>build</em> structure if it competes with a reaction that amplifies small differences. Here \\(v\\) amplifies itself (the \\(uv^2\\) term is autocatalytic: more \\(v\\) makes more \\(v\\)) while \\(u\\) is the substrate it burns. The two species must differ in how fast they spread — the classic Turing requirement that a fast-moving inhibitor restrains a slow-moving activator. Whether a pattern exists at all is decided by the window in \\(D_v/D_u\\), \\(F\\) and \\(k\\); the spacing of the stripes and spots is set by the diffusion lengths, \\(\\lambda \\sim 2\\pi\\sqrt{D_u D_v}\\) divided by the reaction rates.</p>' +
      '<p>The sheet is simulated on a ' + N + ' × ' + N + ' grid of cells with periodic edges, using the five-point Laplacian \\(\\nabla^2 u_{ij} = u_{i+1,j}+u_{i-1,j}+u_{i,j+1}+u_{i,j-1}-4u_{ij}\\) and explicit Euler steps of size \\(\\Delta t = 1\\). Space is measured in grid cells and time in steps, so the numbers are dimensionless and \\(D_u, D_v\\) are in grid² per step; the scheme is stable only while \\(D\\Delta t/\\Delta x^2 < 1/4\\), which caps each diffusivity at 0.25.</p>' +
      '<p>Assumptions: no cell boundaries or geometry — the sheet is a continuous uniform medium; diffusion is linear and isotropic, so the diffusivity cannot depend on concentration; the kinetics are local (no long-range signalling) and identical everywhere; there is no cell division or growth, so the pattern is stationary rather than a snapshot of dividing cells.</p>',
    params: [
      { id: 'Du', label: 'Activator diffusivity', symbol: 'D_u', min: 0.02, max: 0.24, step: 0.01, value: 0.16, unit: '1', description: 'How fast the substrate u spreads, in grid² per step. It sets the diffusion length √(D_u t) over which a fluctuation can reach, and therefore scales the wavelength of the pattern.' },
      { id: 'Dv', label: 'Inhibitor diffusivity', symbol: 'D_v', min: 0.02, max: 0.24, step: 0.01, value: 0.08, unit: '1', description: 'How fast the autocatalyst v spreads, in grid² per step. Only the ratio D_v/D_u decides whether differential spreading can hold a pattern together; move it towards D_u and the sheet is smoothed away.' },
      { id: 'F', label: 'Feed rate', symbol: 'F', min: 0.005, max: 0.09, step: 0.001, value: 0.035, unit: '1', description: 'How fast depleted substrate is replenished. Large F keeps the substrate uniform and washes the pattern out; small F starves it.' },
      { id: 'k', label: 'Kill rate', symbol: 'k', min: 0.03, max: 0.07, step: 0.001, value: 0.065, unit: '1', description: 'How fast the autocatalyst is removed. Together with F it sets the balance between growth and decay, and therefore the spacing and the spot-versus-stripe shape.' },
      { id: 'seed', label: 'Seed amplitude', symbol: 'A_0', min: 0.05, max: 2, step: 0.05, value: 1, unit: '1', description: 'Size of the initial random perturbation of v on an otherwise uniform substrate. A perturbation too small to grow decays, and the sheet stays uniform for ever.' }
    ],
    compute: function (p) {
      var Du = p.Du, Dv = p.Dv, F = p.F, k = p.k, seed = p.seed;
      var n2 = N * N;
      var u = new Float64Array(n2), v = new Float64Array(n2);
      var un = new Float64Array(n2), vn = new Float64Array(n2);
      var j, i, idx;

      for (j = 0; j < N; j++) {
        for (i = 0; i < N; i++) {
          idx = j * N + i;
          v[idx] = seed * 0.3 * noise(i, j, 1);
          u[idx] = 1 - 0.5 * v[idx];
        }
      }

      var ampPts = [], peakPts = [], lamPts = [];
      var st = null, onset = -1, t;

      for (t = 0; t <= STEPS; t++) {
        if (t % SAMPLE === 0) {
          st = stats(u);
          ampPts.push([t, st.amp]);
          peakPts.push([t, st.peaks]);
          lamPts.push([t, st.lambda]);
          if (onset < 0 && st.peaks >= 4) onset = t;
        }
        if (t === STEPS) break;
        for (j = 0; j < N; j++) {
          var jm = UP[j], jp = DN[j], jc = j * N;
          for (i = 0; i < N; i++) {
            var c = jc + i, uc = u[c], vc = v[c];
            var lu = u[jc + LF[i]] + u[jc + RT[i]] + u[jm + i] + u[jp + i] - 4 * uc;
            var lv = v[jc + LF[i]] + v[jc + RT[i]] + v[jm + i] + v[jp + i] - 4 * vc;
            var rx = uc * vc * vc;
            un[c] = uc + Du * lu - rx + F * (1 - uc);
            vn[c] = vc + Dv * lv + rx - (F + k) * vc;
          }
        }
        for (idx = 0; idx < n2; idx++) {
          var a = un[idx], b = vn[idx];
          u[idx] = a < 0 ? 0 : (a > 1 ? 1 : a);
          v[idx] = b < 0 ? 0 : (b > 1 ? 1 : b);
        }
      }

      var vmin = Infinity, vmax = -Infinity;
      for (idx = 0; idx < n2; idx++) {
        if (v[idx] < vmin) vmin = v[idx];
        if (v[idx] > vmax) vmax = v[idx];
      }

      var onsetPeak = 0;
      if (onset >= 0) onsetPeak = peakPts[onset / SAMPLE][1];

      return {
        scalars: [
          { label: 'Diffusion ratio Dv/Du', value: Dv / Du, unit: '1', formula: 'D_v / D_u' },
          { label: 'Pattern wavelength', value: st.lambda, unit: 'cells', formula: 'median peak-to-peak spacing of the rows of u' },
          { label: 'Number of spots or stripes', value: st.peaks, unit: 'cells', formula: 'connected regions of u above mean + (max-min)/2' },
          { label: 'Peak-to-peak amplitude of u', value: st.amp, unit: '1', formula: 'max(u) - min(u)' },
          { label: 'Range of the inhibitor v', value: vmax - vmin, unit: '1', formula: 'max(v) - min(v)' },
          { label: 'Steps to a visible pattern', value: onset < 0 ? STEPS : onset, unit: '1', formula: 'first step with 4 or more separate regions' }
        ],
        plots: [
          {
            title: 'Activator amplitude against time',
            xLabel: 'Time (steps)',
            yLabel: 'max(u) - min(u)',
            series: [{ label: 'peak-to-peak amplitude of u', points: ampPts, color: '#0e7490' }],
            refLines: [{ y: 0.2, label: 'pattern developed', color: '#94a3b8', dash: '4 4' }]
          },
          {
            title: 'Number of spots and stripes against time',
            xLabel: 'Time (steps)',
            yLabel: 'count',
            series: [{ label: 'spots / stripes', points: peakPts, color: '#d97706' }],
            markers: onset >= 0 ? [{ x: onset, y: onsetPeak, label: 'pattern appears' }] : []
          },
          {
            title: 'Measured pattern wavelength against time',
            xLabel: 'Time (steps)',
            yLabel: 'grid cells',
            series: [{ label: 'wavelength', points: lamPts, color: '#15803d' }]
          }
        ],
        field: { u: u, v: v, n: N, umin: st.min, umax: st.max, vmin: vmin, vmax: vmax }
      };
    },
    custom: function (container, params, result) {
      if (typeof document === 'undefined' || !result.field) return;
      var f = result.field;
      function heat(data, lo, hi, caption) {
        var box = document.createElement('div');
        var cap = document.createElement('p');
        cap.className = 'sim-desc';
        cap.textContent = caption;
        box.appendChild(cap);
        var cv = document.createElement('canvas');
        cv.width = f.n; cv.height = f.n;
        cv.style.width = '300px'; cv.style.height = '300px';
        cv.style.display = 'block';
        cv.style.imageRendering = 'pixelated';
        var ctx = cv.getContext('2d');
        var img = ctx.createImageData(f.n, f.n);
        for (var i = 0; i < data.length; i++) {
          var t = (data[i] - lo) / ((hi - lo) || 1);
          t = t < 0 ? 0 : (t > 1 ? 1 : t);
          var r, g, b;
          if (t < 0.5) {
            var s = t * 2; r = 37 + 204 * s; g = 99 + 146 * s; b = 235 + 14 * s;
          } else {
            var s2 = (t - 0.5) * 2; r = 241 - 21 * s2; g = 245 - 207 * s2; b = 249 - 211 * s2;
          }
          img.data[4 * i] = r; img.data[4 * i + 1] = g; img.data[4 * i + 2] = b; img.data[4 * i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
        box.appendChild(cv);
        container.appendChild(box);
      }
      heat(f.u, f.umin, f.umax, 'Activator u(x, y) after ' + STEPS + ' steps on a ' + f.n + ' × ' + f.n + ' grid (one pixel per cell). Blue: substrate depleted; red: substrate still rich.');
      heat(f.v, f.vmin, f.vmax, 'The coupled inhibitor v(x, y) at the same moment: red marks where the autocatalyst has concentrated into stripes and spots.');
    },
    observations: [
      'At first nothing happens: the sheet stays almost uniform, and only when the perturbation has been amplified does structure appear. Lower the seed amplitude to 0.1 and the perturbation decays — the sheet relaxes to u = 1, v = 0 and never makes a pattern. A fluctuation must be amplified, not merely transported.',
      'The pattern that forms is stationary: the measured wavelength settles to a constant value of a few grid cells and the number of spots stops changing, while the amplitude of u keeps growing until it saturates. The early phase shows many small fragments that coarsen into a few stripes or spots.',
      'Feed rate and kill rate decide whether a pattern exists at all. Raise F to 0.08 and the substrate is replenished faster than the autocatalyst can burn it: the spots merge into broad blobs and the sheet goes uniform again. Lower F and the sheet starves before any structure can grow.',
      'Change Dv while holding Du fixed and a pattern survives over a window of the ratio Dv/Du, then disappears at the edges: when both species spread at the same rate there is no differential diffusion to sustain the structure, and when one species cannot spread at all the autocatalyst is no longer restrained. The wavelength also shifts with the ratio.',
      'The two fields are complementary: v concentrates into the stripes and spots while u is depleted exactly there, so the inhibitor and the activator occupy complementary halves of the period. The pattern is built by the reaction, and diffusion only decides its scale.'
    ],
    conclusions: [
      'Diffusion alone smooths; it cannot produce structure. Structure needs a feedback that amplifies local differences (here the autocatalytic uv² term) plus differential diffusion, so the reaction and the diffusion coefficients cannot be treated independently.',
      'A Turing pattern is a threshold phenomenon: there is a critical Dv/Du and a critical F–k combination below which the uniform sheet is stable and nothing happens, and above which the same sheet breaks up spontaneously. That is why the same chemistry gives stripes in one tissue and spots in another.',
      'Biology uses exactly this mechanism wherever a pattern has to appear without a pre-drawn map: pigment patterns in animals, the spacing of hair follicles, and cell differentiation all solve the same activator–inhibitor problem with the same physics. This is the counterexample behind exam item C12: the physics that smooths also creates patterns.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
