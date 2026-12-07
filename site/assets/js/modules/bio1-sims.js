/* BIO1 simulations. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.sims.register({
    id: 'bio1-diffusion-vs-swimming',
    name: 'Swimming or waiting?',
    topic: 'Diffusion',
    topicIds: ['diffusion'],
    description:
      'A bacterium in a patch of poor food has two options: swim towards the food, or wait for food molecules to diffuse to it. This simulation plots the distance covered by each strategy against time and finds the distance above which swimming wins.',
    model:
      '<p>Swimming is ballistic: the cell covers \\(x = vt\\).</p><p>Diffusion is a random walk, so a food molecule spreads a typical distance \\(x = \\sqrt{2Dt}\\). The two curves cross when \\(vt = \\sqrt{2Dt}\\), i.e. at \\(t^* = 2D/v^2\\) and \\(x^* = 2D/v\\).</p><p>The consequence is the important part: because diffusion distance grows like \\(\\sqrt{t}\\) while swimming distance grows like \\(t\\), swimming beats waiting by an ever-larger margin the further away the food is. The crossover distance \\(x^*\\) therefore sets a hard scale — beyond it, waiting is hopeless.</p>',
    params: [
      { id: 'v', label: 'Swimming speed', symbol: 'v', min: 1, max: 200, step: 1, value: 30, unit: 'µm/s', description: 'How fast the bacterium swims. The exercise sheet uses 30 µm/s.' },
      { id: 'D', label: 'Food diffusion coefficient', symbol: 'D', min: 10, max: 5000, step: 10, value: 500, unit: 'µm²/s', description: 'How fast food molecules spread. The exercise sheet uses 500 µm²/s.' },
      { id: 'xfood', label: 'Distance to the food', symbol: 'x', min: 1, max: 2000, step: 1, value: 200, unit: 'µm', description: 'How far away the good patch is.' }
    ],
    compute: function (p) {
      var tStar = (2 * p.D) / (p.v * p.v);
      var xStar = p.v * tStar;

      var tMax = Math.max(tStar * 3, 1e-3);
      var swim = [];
      var diff = [];
      for (var i = 0; i <= 120; i++) {
        var t = (tMax * i) / 120;
        swim.push([t, p.v * t]);
        diff.push([t, Math.sqrt(2 * p.D * t)]);
      }

      var tFood = p.xfood / p.v;
      var tDiffFood = (p.xfood * p.xfood) / (2 * p.D);

      return {
        scalars: [
          { label: 'Crossover time', value: tStar, unit: 's', formula: 't* = 2D/v²' },
          { label: 'Crossover distance', value: xStar, unit: 'µm', formula: 'x* = 2D/v' },
          { label: 'Time to swim to the food', value: tFood, unit: 's', formula: 'x/v' },
          { label: 'Time for food to diffuse', value: tDiffFood, unit: 's', formula: 'x²/(2D)' },
          {
            label: 'Winning strategy',
            value: tFood < tDiffFood ? 'Swim' : 'Wait',
            note: 'At the distance you set.'
          }
        ],
        plots: [
          {
            title: 'Distance reached against time',
            xLabel: 'Time (s)',
            yLabel: 'Distance (µm)',
            series: [
              { label: 'Swimming (x = vt)', points: swim, color: '#0e7490' },
              { label: 'Diffusion (x = √(2Dt))', points: diff, color: '#d97706', dash: '5 4' }
            ],
            markers: [{ x: tStar, y: xStar, label: 'crossover' }],
            refLines: [{ y: p.xfood, label: 'distance to food', color: '#94a3b8' }]
          }
        ]
      };
    },
    observations: [
      'At very short times the diffusion curve is steeper than the swimming curve: a food molecule can move a long way by chance almost immediately. This is why diffusion wins over very short distances.',
      'The curves cross once, at t* = 2D/v² and x* = 2D/v. For the exercise values (v = 30 µm/s, D = 500 µm²/s) the crossover is at about 33 µm and 1.1 s.',
      'Doubling the swimming speed moves the crossover distance down by a factor of two, but quadrupling it (doubling t*) is needed to halve the time. Speed is worth more than you might think at long range.',
      'Raising D helps diffusion a lot at short range but barely changes the crossover distance, because D appears linearly in x* while the swimming curve does not depend on D at all.'
    ],
    conclusions: [
      'Below the crossover distance, waiting is the better strategy — the food arrives on its own and the cell spends no energy.',
      'Above it, swimming is the only option, and it wins by an ever-growing margin.',
      'This is the general lesson of the module: passive transport scales as the square of distance, active transport scales linearly, so active transport is only worth its energy cost when the distance is large enough.'
    ]
  });

  BIO.sims.register({
    id: 'bio1-surface-to-volume',
    name: 'Why cells stay small',
    topic: 'Diffusion',
    topicIds: ['diffusion'],
    description:
      'A cell’s surface area scales with the square of its radius while its volume scales with the cube. Once exchange through the membrane becomes limiting, the cell must change shape or divide. Drag the radius and watch the ratio.',
    model:
      '<p>For a spherical cell of radius \\(r\\): surface area \\(A = 4\\pi r^2\\), volume \\(V = \\frac{4}{3}\\pi r^3\\), so \\(A/V = 3/r\\).</p><p>If every molecule in the cell must exchange through the membrane, the exchange time scales with \\(V/A = r/3\\). At the same time the demand grows with \\(r^3\\). Combine the two and the total time to exchange the cell contents scales as \\(r^4\\): quadrupling the radius makes the cell sixteen times slower to service.</p><p>The same argument explains why large organisms are not made of giant cells but of many small ones — a tree is a bundle of small cells held together by a structural scaffold.</p>',
    params: [
      { id: 'r', label: 'Cell radius', symbol: 'r', min: 0.1, max: 100, step: 0.1, value: 1, unit: 'µm', description: 'The radius of a spherical cell.' },
      { id: 'Dmem', label: 'Membrane diffusion coefficient', symbol: 'D', min: 0.1, max: 20, step: 0.1, value: 1, unit: 'µm²/s', description: 'How fast molecules cross the membrane.' }
    ],
    compute: function (p) {
      var A = 4 * Math.PI * p.r * p.r;
      var V = (4 / 3) * Math.PI * p.r * p.r * p.r;
      var ratio = A / V;
      var tExchange = (V / A) / p.Dmem;

      var radii = [];
      var areas = [];
      var ratios = [];
      for (var i = 0; i <= 100; i++) {
        var rr = 0.1 + (99.9 * i) / 100;
        var aa = 4 * Math.PI * rr * rr;
        radii.push(rr);
        areas.push([rr, aa]);
        ratios.push([rr, aa / ((4 / 3) * Math.PI * rr * rr * rr)]);
      }

      return {
        scalars: [
          { label: 'Surface area', value: A, unit: 'µm²', formula: 'A = 4πr²' },
          { label: 'Volume', value: V, unit: 'µm³', formula: 'V = 4/3·πr³' },
          { label: 'Surface-to-volume ratio', value: ratio, unit: '1/µm', formula: 'A/V = 3/r' },
          { label: 'Time to exchange the contents', value: tExchange, unit: 's', formula: 't = (V/A)/D' }
        ],
        plots: [
          {
            title: 'Surface area grows as r², but the ratio falls as 1/r',
            xLabel: 'Cell radius r (µm)',
            yLabel: 'Surface-to-volume ratio (1/µm)',
            series: [{ label: 'A/V = 3/r', points: ratios, color: '#0e7490' }],
            markers: [{ x: p.r, y: ratio, label: 'current cell' }]
          }
        ]
      };
    },
    observations: [
      'The surface-to-volume ratio falls exactly as 1/r: doubling the radius halves it.',
      'At r = 1 µm the ratio is 3 µm⁻¹; at r = 10 µm it is 0.3 µm⁻¹. The large cell has ten times less membrane per unit volume.',
      'The exchange time grows as r⁴, so it is much more dramatic than the ratio alone suggests.',
      'Compare a 10 µm bacterium with a 100 µm eukaryotic cell: the latter has ten times less membrane per volume, which is part of why eukaryotes developed internal membranes and organelles.'
    ],
    conclusions: [
      'Cell size is limited by transport, not by chemistry.',
      'The same scaling explains the shape of large organisms: a tree has a large surface-to-volume ratio because it is built from thin, branching elements rather than from one big blob.',
      'This connects directly to the BIO1 lecture point about how living organisms generate large-scale geological structures.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
