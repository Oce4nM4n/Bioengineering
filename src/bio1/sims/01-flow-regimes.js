/* 01-flow-regimes — low-Reynolds-number transport and the ATP cost of swimming. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.sims.register({
    id: 'bio1-flow-regimes',
    name: 'Low-Reynolds-number transport and the ATP cost of swimming',
    topic: 'Capillarity and flow',
    topicIds: ['capillarity-and-flow', 'diffusion', 'physical-constraints-and-biomimicry'],
    description: 'Set the size, speed and fluid of a swimming organism and see when inertia takes over from viscosity (Reynolds number), what the swimming costs in ATP, and how many glucose molecules that is. The curves sweep size from 0.1 µm to 1 m.',
    model:
      '<p>A swimmer of length \\(L\\) and radius \\(R\\) at speed \\(u\\) in a fluid of viscosity \\(\eta\\) and density \\(\rho\\) feels a Stokes drag \\(F = 6\\pi\\eta R u\\); the power needed is \\(P = F u = 6\\pi\\eta R u^2\\) and the ATP rate is \\(P/\\varepsilon_{ATP}\\).</p><p>Inertia or viscosity dominates according to the Reynolds number \\(Re = \\rho u L/\\eta\\): below \\(Re \\approx 1\\) the flow is viscous and reversible (the bacterium and sperm world), above \\(Re \\sim 10^3\\) inertia dominates. \\(Re\\) grows linearly with \\(L\\) — a 10 µm bacterium at 20 µm/s has \\(Re \approx 2\\times10^{-4}\\), a 1 m fish at 1 m/s has \\(Re \approx 10^6\\) — and power is quadratic in speed, so doubling \\(u\\) quadruples the ATP rate but only doubles the ATP spent on a fixed trip.</p><p>Food a distance \\(d\\) away arrives by swimming (time \\(d/u\\)) or by diffusion (time \\(d^2/(2D)\\)); the glucose count is the ATP total divided by the \\(N_{glucose}\\) ATP one glucose yields.</p><p><b>Assumptions.</b> Stokes drag holds only for \\(Re \ll 1\\), so for large animals the real drag and ATP cost are higher than shown. The size sweeps keep your slenderness \\(R/L\\) fixed.</p>',
    params: [
      { id: 'L', label: 'Organism length', symbol: 'L', min: 1e-7, max: 1, step: 1e-7, value: 1e-5, unit: 'm', description: 'Size of the swimmer; Re grows linearly with L. Type exact values (2e-6) for small sizes.' },
      { id: 'R', label: 'Organism radius', symbol: 'R', min: 1e-8, max: 0.1, step: 1e-8, value: 5e-7, unit: 'm', description: 'Radius in the Stokes drag F = 6πηRu; sets drag, power and ATP cost.' },
      { id: 'u', label: 'Swimming speed', symbol: 'u', min: 1e-6, max: 1, step: 1e-6, value: 2e-5, unit: 'm/s', description: 'How fast it swims; power goes as u², so speed is the most expensive thing it does.' },
      { id: 'eta', label: 'Fluid viscosity', symbol: 'η', min: 1e-4, max: 1, step: 1e-4, value: 1e-3, unit: 'Pa·s', description: 'Water is 1e-3 Pa·s; thicker fluid means more drag and a lower Re.' },
      { id: 'rho', label: 'Fluid density', symbol: 'ρ', min: 100, max: 20000, step: 100, value: 1000, unit: 'kg/m³', description: 'Water is 1000 kg/m³; it enters only through Re (denser = more inertia).' },
      { id: 'D', label: 'Food diffusivity', symbol: 'D', min: 1e-12, max: 1e-8, step: 1e-12, value: 1e-9, unit: 'm²/s', description: 'How fast a food molecule spreads; decides waiting vs swimming.' },
      { id: 'd', label: 'Distance to the food', symbol: 'd', min: 1e-7, max: 1, step: 1e-7, value: 1e-4, unit: 'm', description: 'How far the good patch is; trip time is d/u and total ATP grows with d.' },
      { id: 'eps_ATP', label: 'Energy per ATP', symbol: 'ε_ATP', min: 1e-20, max: 1e-18, step: 1e-20, value: 4e-19, unit: 'J', description: 'Free energy per ATP (~4e-19 J); converts joules into ATP molecules.' },
      { id: 'N_glucose', label: 'ATP per glucose', symbol: 'N', min: 10, max: 60, step: 1, value: 38, unit: '1', description: 'ATP one glucose pays for (38 anaerobically); converts ATP into glucose.' }
    ],
    compute: function (p) {
      var k = p.R / p.L;
      var Re = p.rho * p.u * p.L / p.eta;
      var F = 6 * Math.PI * p.eta * p.R * p.u;
      var P = F * p.u;
      var atpRate = P / p.eps_ATP;
      var tTrip = p.d / p.u;
      var atpTotal = atpRate * tTrip;
      var glucose = atpTotal / p.N_glucose;
      var tWait = p.d * p.d / (2 * p.D);
      var uCrit = p.eta / (p.rho * p.L);

      /* sweep the organism size from 0.1 µm to 1 m, keeping the slenderness R/L fixed */
      var rePts = [], ratePts = [], totPts = [], glucPts = [];
      for (var i = 0; i <= 110; i++) {
        var L = 1e-7 * Math.pow(1e7, i / 110);
        var RR = k * L;
        var rRe = p.rho * p.u * L / p.eta;
        var rRate = 6 * Math.PI * p.eta * RR * p.u * p.u / p.eps_ATP;
        rePts.push([L, rRe]);
        ratePts.push([L, rRate]);
        totPts.push([L, rRate * tTrip]);
        glucPts.push([L, rRate * tTrip / p.N_glucose]);
      }
      function scaled(pts, f) {
        return pts.map(function (q) { return [q[0], q[1] * f]; });
      }

      var swimPts = [], waitPts = [];
      for (var j = 0; j <= 100; j++) {
        var dd = 1e-7 * Math.pow(1e7, j / 100);
        swimPts.push([dd, dd / p.u]);
        waitPts.push([dd, dd * dd / (2 * p.D)]);
      }

      function logPlot(title, xLabel, yLabel, series, markers, refLines) {
        return {
          title: title, xLabel: xLabel, yLabel: yLabel,
          xLog: true, yLog: true, series: series, markers: markers, refLines: refLines
        };
      }

      return {
        scalars: [
          { label: 'Reynolds number', value: Re, unit: '1', formula: 'Re = ρuL/η' },
          { label: 'Speed for Re = 1', value: uCrit, unit: 'm/s', formula: 'u_crit = η/(ρL)' },
          { label: 'Drag force', value: F, unit: 'N', formula: 'F = 6πηRu' },
          { label: 'Drag power', value: P, unit: 'W', formula: 'P = Fu = 6πηRu²' },
          { label: 'ATP rate', value: atpRate, unit: 'ATP/s', formula: 'ATP/s = P/ε_ATP' },
          { label: 'Time to swim to the food', value: tTrip, unit: 's', formula: 't = d/u' },
          { label: 'Time for food to diffuse', value: tWait, unit: 's', formula: 't_wait = d²/(2D)' },
          { label: 'ATP for the whole trip', value: atpTotal, unit: 'ATP', formula: 'ATP_total = (P/ε_ATP)·(d/u)' },
          { label: 'Glucose molecules needed', value: glucose, unit: 'molecules', formula: 'glucose = ATP_total/N_glucose' },
          { label: 'Cheaper way to reach the food', value: tTrip < tWait ? 'Swimming' : 'Waiting', formula: 'compare d/u with d²/(2D)' }
        ],
        plots: [
          logPlot(
            'Reynolds number against organism length',
            'Organism length L (m)', 'Reynolds number Re (1)',
            [{ label: 'Re at your speed', points: rePts, color: '#0e7490' }],
            [{ x: p.L, y: Re, label: 'your organism' }],
            [{ y: 1, label: 'Re = 1: inertia matters', color: '#94a3b8' }]
          ),
          logPlot(
            'ATP used per second against organism length',
            'Organism length L (m)', 'ATP rate (ATP/s)',
            [
              { label: 'ATP/s at your speed', points: ratePts, color: '#0e7490' },
              { label: 'ATP/s at 10× the speed (100×)', points: scaled(ratePts, 100), color: '#d97706', dash: '5 4' }
            ],
            [{ x: p.L, y: atpRate, label: 'your organism' }]
          ),
          logPlot(
            'ATP for the whole trip against organism length',
            'Organism length L (m)', 'ATP for a trip of distance d (ATP)',
            [
              { label: 'ATP for the trip', points: totPts, color: '#0e7490' },
              { label: 'ATP if it swims at half the speed', points: scaled(totPts, 0.5), color: '#d97706', dash: '5 4' }
            ],
            [{ x: p.L, y: atpTotal, label: 'your organism' }]
          ),
          logPlot(
            'Glucose molecules burned against organism length',
            'Organism length L (m)', 'Glucose molecules (molecules)',
            [{ label: 'Glucose needed', points: glucPts, color: '#0e7490' }],
            [{ x: p.L, y: glucose, label: 'your organism' }]
          ),
          logPlot(
            'Swimming to the food versus waiting for it',
            'Distance to the food d (m)', 'Time (s)',
            [
              { label: 'Swim: d/u', points: swimPts, color: '#0e7490' },
              { label: 'Wait: d²/(2D)', points: waitPts, color: '#d97706', dash: '5 4' }
            ],
            [
              { x: p.d, y: tTrip, label: 'swim' },
              { x: p.d, y: tWait, label: 'wait' }
            ]
          )
        ]
      };
    },
    observations: [
      'Re is a straight line of slope 1 on the log-log plot: a 10× bigger organism at the same speed has 10× the Re. In water the Re = 1 line is crossed near L ≈ 1 mm at mm/s speeds; bacteria sit four decades below it.',
      'Drag power and the ATP rate rise linearly with size at fixed speed: a 1 mm swimmer burns 100× more ATP per second than a 10 µm one, while its Re is still below 1.',
      'Speed is quadratic: double u and the ATP-per-second curve jumps fourfold, but the ATP for the trip only doubles, because the trip now takes half as long.',
      'Thicken the fluid and drag, power and ATP all rise while Re falls by the same factor — the organism becomes more viscous, not more inertial.',
      'Move the food further away: the ATP for the trip grows linearly with d but the diffusion wait time grows as d², so past the crossover waiting is hopeless.'
    ],
    conclusions: [
      'Microbes live in a low-Re world: their motion is set by viscous drag, so their speed is limited by the power they can make, not by inertia.',
      'Since Re is proportional to length at a given speed, there is a critical size — about a millimetre in water — above which inertia matters: the boundary between the microbial and the animal world.',
      'Swimming costs ATP at a rate proportional to R·u², so doubling the speed quadruples the ATP per second; that quadratic price is why organisms cruise at modest speeds.',
      'Passive transport scales as d² and active transport as d, so an organism can only wait for food over short distances; growing larger means paying an ever-larger active-transport bill, which sets a physical limit on the size of life.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
