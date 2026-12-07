/* bio5 — how deep oxygen reaches into a biofilm, and why the core is anoxic. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var MU_MAX = 0.5;                 // h^-1, specific growth rate of a fully oxic cell
  var K_MIN = 0.2, K_MAX = 20;      // 1/s, range of the uptake slider

  BIO.sims.register({
    id: 'sim-biofilm-limits',
    name: 'Biofilm diffusion limits and the anoxic core',
    topic: 'Biofilms',
    topicIds: ['biofilms'],
    description:
      'Oxygen has to diffuse through the EPS matrix of a biofilm before it reaches the cells, and it is eaten on the way in. Move the sliders to see how deep into the film oxygen still penetrates, how large the anoxic core becomes, and how the average growth rate of the layer collapses once the film is thicker than the oxygen can reach.',
    model:
      '<p>A biofilm is a slab of cells embedded in an extracellular polymeric substance (EPS) matrix and attached to a surface that is bathed in well-mixed fluid of oxygen concentration \\(C_0\\). Oxygen is consumed inside the slab and reaches the cells only by diffusion, so its concentration decays with depth \\(x\\).</p>' +
      '<p><strong>Effective diffusivity.</strong> The EPS matrix obstructs transport, so the diffusivity inside the film is \\(D_{\\mathrm{eff}} = D\\,\\phi_{\\mathrm{EPS}}\\), with a matrix (tortuosity) factor \\(\\phi_{\\mathrm{EPS}} \\le 1\\).</p>' +
      '<p><strong>Steady-state profile.</strong> Balancing diffusion against a first-order uptake \\(kC\\) gives \\(D_{\\mathrm{eff}}\\,\\frac{d^2C}{dx^2} = kC\\). With \\(C(0) = C_0\\) and no flux through the base, the solution is \\(C(x) = C_0\\exp\\left(-x\\sqrt{k/D_{\\mathrm{eff}}}\\right) = C_0 e^{-x/\\ell}\\), where \\(\\ell = \\sqrt{D_{\\mathrm{eff}}/k}\\) is the diffusion-reaction length.</p>' +
      '<p><strong>Penetration depth.</strong> Cells stop growing once oxygen falls below the threshold \\(C_{\\mathrm{thr}}\\), so the depth at which the threshold is reached is \\(x_p = \\sqrt{D_{\\mathrm{eff}}/k}\\,\\ln(C_0/C_{\\mathrm{thr}}) = \\ell\\ln(C_0/C_{\\mathrm{thr}})\\). Everything deeper than \\(x_p\\) is oxygen-starved.</p>' +
      '<p><strong>Crossing time.</strong> The time for a signal to diffuse across a layer of thickness \\(L\\) scales as \\(t_{\\mathrm{cross}} = L^2/D_{\\mathrm{eff}}\\).</p>' +
      '<p><strong>Growth.</strong> Growth is first-order in oxygen, \\(\\mu(x) = \\mu_{\\max} C(x)/C_0\\) with \\(\\mu_{\\max} = 0.5\\,\\mathrm{h}^{-1}\\), so the average over the slab is \\(\\bar{\\mu} = \\mu_{\\max}\\frac{\\ell}{L}\\left(1 - e^{-L/\\ell}\\right)\\).</p>' +
      '<p><strong>Assumptions.</strong> Steady state; one-dimensional transport; a spatially constant first-order uptake rate \\(k\\) that does not itself fall when oxygen runs out (in reality the starved core consumes less, which makes the core deeper still); a well-mixed surface layer at \\(C_0\\); no chemical reaction inside the EPS matrix itself.</p>',
    params: [
      { id: 'L', label: 'Biofilm thickness', symbol: 'L', min: 10, max: 400, step: 5, value: 100, unit: 'µm', description: 'Thickness of the cell layer from the oxygenated surface down to the support. Once it exceeds the penetration depth, the extra thickness is dead core.' },
      { id: 'D', label: 'Diffusivity of oxygen in water', symbol: 'D', min: 2e-10, max: 5e-9, step: 1e-10, value: 2e-9, unit: 'm²/s', description: 'Diffusion coefficient of oxygen in the bulk fluid (about 2×10⁻⁹ m²/s). All transport into the film starts from this value.' },
      { id: 'phiEPS', label: 'EPS matrix factor', symbol: 'φ_EPS', min: 0.1, max: 1, step: 0.05, value: 0.5, unit: '1', description: 'Tortuosity of the polymer matrix: the diffusivity inside the film is D·φ. A denser, gummier EPS matrix slows oxygen down.' },
      { id: 'k', label: 'First-order oxygen uptake', symbol: 'k', min: 0.2, max: 20, step: 0.2, value: 2, unit: '1/s', description: 'Consumption rate constant of the cells, lumping growth and maintenance respiration. It sets how fast oxygen is eaten on the way in.' },
      { id: 'C0', label: 'Surface oxygen concentration', symbol: 'C_0', min: 20, max: 1000, step: 10, value: 200, unit: 'µM', description: 'Oxygen concentration in the well-mixed fluid touching the film. Raising it buys penetration depth only logarithmically.' },
      { id: 'Cthr', label: 'Growth oxygen threshold', symbol: 'C_thr', min: 1, max: 100, step: 1, value: 10, unit: 'µM', description: 'Oxygen level below which the cells stop respirating and stop growing. Everything deeper than the penetration depth sits below it.' }
    ],
    compute: function (p) {
      var L = p.L;                       // µm
      var D = p.D;                       // m²/s
      var k = p.k;                       // 1/s
      var C0 = p.C0;                     // µM
      var Deff = D * p.phiEPS;           // m²/s
      var DeffUm2 = Deff * 1e12;         // µm²/s
      var ell = Math.sqrt(DeffUm2 / k);  // µm
      var clamped = p.Cthr >= C0;
      var Cthr = clamped ? C0 * 0.999 : p.Cthr;
      var lnR = Math.log(C0 / Cthr);
      var xP = ell * lnR;                // µm
      var tCross = (L * L) / DeffUm2;    // s
      var anoxicPct = Math.max(0, Math.min(1, (L - xP) / L)) * 100;
      var muMean = MU_MAX * (ell / L) * (1 - Math.exp(-L / ell));
      var cBase = C0 * Math.exp(-L / ell);

      var i, x, c, cPts = [], muPts = [];
      for (i = 0; i <= 120; i++) {
        x = (L * i) / 120;
        c = C0 * Math.exp(-x / ell);
        cPts.push([x, c]);
        muPts.push([x, MU_MAX * c / C0]);
      }

      var sweep = [], sweepPlain = [];
      for (i = 0; i <= 100; i++) {
        var kk = K_MIN + ((K_MAX - K_MIN) * i) / 100;
        sweep.push([kk, Math.sqrt(DeffUm2 / kk) * lnR]);
        sweepPlain.push([kk, Math.sqrt((D * 1e12) / kk) * lnR]);
      }

      var xMaxPlot = Math.max(L, xP) * 1.03;
      var bands = xP < L ? [{ x1: xP, x2: L, y1: 0, y2: C0, label: 'anoxic core' }] : [];

      return {
        scalars: [
          { label: 'Effective diffusivity', value: DeffUm2, unit: 'µm²/s', formula: 'D_eff = D·φ_EPS' },
          { label: 'Penetration depth', value: xP, unit: 'µm', formula: 'x_p = √(D_eff/k)·ln(C_0/C_thr)', note: clamped ? 'C_thr ≥ C_0, so the whole slab is below threshold' : null },
          { label: 'Oxygen at the base of the layer', value: cBase, unit: 'µM', formula: 'C(L) = C_0·e^(−L/ℓ),  ℓ = √(D_eff/k)' },
          { label: 'Anoxic (sub-threshold) fraction of the layer', value: anoxicPct, unit: '%', formula: '100·(L − x_p)/L' },
          { label: 'Mean specific growth rate in the slab', value: muMean, unit: '1/h', formula: 'μ̄ = μ_max·(ℓ/L)·(1 − e^(−L/ℓ))' },
          { label: 'Diffusion crossing time', value: tCross, unit: 's', formula: 't_cross = L²/D_eff' }
        ],
        plots: [
          {
            title: 'Oxygen concentration against depth',
            xLabel: 'Depth x (µm)',
            yLabel: 'Oxygen concentration (µM)',
            xMin: 0,
            xMax: xMaxPlot,
            series: [{ label: 'C(x) = C_0·e^(−x/ℓ)', points: cPts, color: '#0e7490' }],
            markers: [{ x: xP, y: Cthr, label: 'x_p' }],
            refLines: [{ y: Cthr, label: 'C_thr', color: '#94a3b8' }],
            bands: bands
          },
          {
            title: 'Specific growth rate against depth',
            xLabel: 'Depth x (µm)',
            yLabel: 'Specific growth rate (1/h)',
            xMin: 0,
            xMax: xMaxPlot,
            series: [{ label: 'μ(x) = μ_max·C(x)/C_0', points: muPts, color: '#d97706' }],
            markers: [{ x: xP, y: MU_MAX * Cthr / C0, label: 'x_p' }],
            refLines: [{ y: MU_MAX, label: 'μ_max', color: '#94a3b8' }],
            bands: bands
          },
          {
            title: 'Penetration depth against uptake rate',
            xLabel: 'First-order uptake k (1/s)',
            yLabel: 'Penetration depth x_p (µm)',
            series: [
              { label: 'x_p with the EPS matrix', points: sweep, color: '#0e7490' },
              { label: 'x_p without EPS (φ = 1)', points: sweepPlain, color: '#94a3b8', dash: '5 4' }
            ],
            markers: [{ x: k, y: xP, label: 'current k' }],
            refLines: [{ y: L, label: 'layer thickness L', color: '#dc2626' }]
          }
        ]
      };
    },
    observations: [
      'The profile is a pure exponential, C(x) = C_0·e^(−x/ℓ) with ℓ = √(D_eff/k). At the default settings ℓ is about 22 µm, so all the interesting behaviour happens within a few ℓ of the surface.',
      'Raising k shrinks x_p as 1/√k: four times faster uptake halves the penetration depth, and the anoxic fraction of a 100 µm film jumps from a few per cent to most of the film.',
      'The EPS matrix costs depth as √φ: at φ = 0.5 the oxygenated zone is only 0.71 times as deep as it would be in water alone, while the crossing time doubles because t_cross ∝ 1/D_eff.',
      'More oxygen at the surface buys depth only logarithmically: ten times the surface concentration deepens x_p by just ℓ·ln10 ≈ 2.3 ℓ, whereas halving k doubles it.',
      'Raising the growth threshold moves x_p towards the surface in proportion to ln(C_0/C_thr): a cell that needs ten times more oxygen stops growing 2.3 ℓ closer to the surface.',
      'Once L exceeds x_p, extra thickness adds nothing but dead core: the mean growth rate of the slab falls roughly as μ_max·ℓ/L, while the surface cells keep growing at μ_max.',
      'The crossing time grows as the square of the thickness, so a 300 µm film responds nine times more slowly than a 100 µm film: a thick biofilm is also a slow one.'
    ],
    conclusions: [
      'A biofilm thicker than the oxygen penetration depth is not a homogeneous culture: only the outer shell grows, and the core is anoxic and dormant.',
      'The rate at which the core appears is set by the ratio ℓ/L = √(D_eff/k)/L, not by how fast an oxic cell can grow: transport, not the intrinsic capacity of the cells, sets the slab-average growth rate.',
      'Because x_p depends on ln(C_0/C_thr), fighting anoxia by supplying more oxygen or by lowering the growth requirement is far less effective than increasing D_eff or decreasing k.',
      'Real biofilms cope in several ways: they stay thin, stay hydrated and motile, keep the EPS matrix permeable, and the core often switches to alternative electron acceptors such as nitrate, which is how thick waste-water biofilms keep working without going completely dormant.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
