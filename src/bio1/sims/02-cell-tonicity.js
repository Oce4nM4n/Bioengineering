/* 02-cell-tonicity.js — cell tonicity: how fast and how far a cell swells or shrinks in a bath, the turgor it builds and whether it lyses.
 *
 * The model is the van 't Hoff / permeability description of water crossing a
 * semi-permeable membrane:
 *
 *     dV/dt = L_p A (Pi_in - Pi_out) = L_p A R T (n_s/V - c_out)
 *
 * integrated forward in time, with the wall (or the membrane's lysis limit)
 * stopping the cell at V_max.  Nothing here is precomputed: the curves are
 * integrated on every slider move.
 */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var R_GAS = 8.314;   /* J/(mol·K) */
  var T_BODY = 298.15; /* K */

  BIO.sims.register({
    id: 'bio1-cell-tonicity',
    name: 'Cell tonicity simulator (swelling, turgor, lysis)',
    topic: 'Osmosis',
    topicIds: ['osmosis'],
    description:
      'Put a cell in a bath of known osmolarity and watch what happens to its volume, its osmotic pressure and the turgor pressure it builds. The volume trajectory is integrated from dV/dt = L_p·A·R·T·(n_s/V − c_out) with a wall (or lysis) limit, so the settling time, the final volume and the turgor all come out of the model rather than being printed on the page.',
    model:
      '<p><strong>Why the formulas.</strong> Water crosses a semi-permeable membrane down its chemical-potential gradient; for an ideal dilute solution (van ’t Hoff) the osmotic pressure is \\(\\Pi = cRT\\). The volume flow is permeability × area × driving pressure: ' +
      '\\(\\mathrm{d}V/\\mathrm{d}t = L_p A(\\Pi_{in} - \\Pi_{out}) = L_p A RT(n_s/V - c_{out})\\). The cell is a sphere of radius \\(r\\), so \\(V_0 = \\tfrac43\\pi r^3\\) and \\(A = 4\\pi r^2\\); the amount of solute inside is \\(n_s = c_{in}V_0\\).</p>' +
      '<p><strong>Equilibrium and turgor.</strong> The flow stops when \\(\\Pi_{in} = \\Pi_{out}\\), i.e. \\(n_s/V = c_{out}\\), so \\(V_{eq} = n_s/c_{out}\\). In pure water there is no such volume: the cell swells until the wall stops it at \\(V_{max} = f_{wall}V_0\\), and the pressure there, \\(P = \\Pi_{in} - \\Pi_{out}\\), is the turgor the wall has to carry. A walled plant cell is turgid with no net water movement; an animal cell has no wall and lyses at \\(V_{max}\\). The wall only carries load once the cell presses against it, so the final turgor is zero for every bath more concentrated than \\(c_{in}/f_{wall}\\) and positive below it.</p>' +
      '<p><strong>How the trajectory is computed.</strong> The equation is integrated with Runge–Kutta steps sized from the local relaxation time \\(\\tau = V^2/(L_p A RT n_s)\\), so the fast early transient and the slow tail are both resolved; the curve is sampled on a logarithmic time grid and stops when the cell reaches the wall or when it is within 10⁻⁶ of \\(V_{eq}\\).</p>' +
      '<p><strong>Arithmetic for the default cell.</strong> \\(r = 10\\ \\mu\\mathrm{m}\\) gives \\(V_0 = 4.19\\times10^{-15}\\ \\mathrm{m^3}\\) and \\(A = 1.26\\times10^{-9}\\ \\mathrm{m^2}\\); \\(500\\ \\mathrm{mol/m^3}\\) inside means \\(n_s = 2.09\\times10^{-12}\\ \\mathrm{mol}\\). In fresh water \\(\\Delta\\Pi_0 = RT(n_s/V_0) = 1.24\\ \\mathrm{MPa}\\), the flow is \\(L_p A \\Delta\\Pi_0 = 1.55\\times10^{-9}\\ \\mathrm{m^3/s}\\), and one cell volume passes in \\(V_0/J_V \\approx 2.7\\ \\mu\\mathrm{s}\\). At the wall limit \\(V = 1.05V_0\\) the internal osmolarity has fallen to \\(476\\ \\mathrm{mol/m^3}\\) and the turgor is \\(1.18\\ \\mathrm{MPa}\\). In a \\(600\\ \\mathrm{mol/m^3}\\) bath \\(V_{eq} = n_s/c_{out} = 3.49\\times10^{-15}\\ \\mathrm{m^3} = 0.83V_0\\), with zero turgor there because the osmotic pressures match.</p>' +
      '<p><strong>Limits.</strong> Ideal dilute solution, a water-only membrane with constant \\(L_p\\), no solute exchange or volume regulation, no electrostatics, a spherical cell of fixed area. The temperature is held at 298 K. A real cell also has an active volume pump, which is why animal cells in fresh water do not simply burst.</p>',
    params: [
      { id: 'c_out', label: 'Bath osmolarity', symbol: 'c_out', min: 0, max: 1000, step: 10, value: 200, unit: 'mol/m³', description: 'Osmolarity outside the cell: 0 is pure water, 500 is isotonic for the default cell. It sets the equilibrium volume and the turgor.' },
      { id: 'c_in', label: 'Internal osmolarity', symbol: 'c_in', min: 100, max: 1000, step: 10, value: 500, unit: 'mol/m³', description: 'Osmolarity of the cell contents. The amount of solute inside is n_s = c_in·V₀, so it moves the internal osmotic pressure and the equilibrium volume.' },
      { id: 'L_p', label: 'Water permeability', symbol: 'L_p', min: 1e-9, max: 1e-4, step: 1e-9, value: 1e-6, unit: 'm/s', description: 'A bare bilayer is about 10⁻⁶ m/s, a plant cell membrane 10⁻⁹ m/s. It sets the speed of the response, not where it ends.' },
      { id: 'r', label: 'Cell radius', symbol: 'r', min: 2e-6, max: 5e-5, step: 1e-7, value: 1e-5, unit: 'm', description: 'Radius of the spherical cell. It fixes the volume (∝ r³), the membrane area (∝ r²) and therefore the speed of the response.' },
      { id: 'f_wall', label: 'Volume limit factor', symbol: 'f_wall', min: 1, max: 1.5, step: 0.01, value: 1.05, unit: '1', description: 'V_max = f_wall·V₀. 1.05 is a stiff plant wall; 1.2 is the point where a membrane without a wall gives way and the cell lyses.' }
    ],
    compute: function (p) {
      var cOut = p.c_out;
      var cIn = p.c_in;
      var Lp = p.L_p;
      var r = p.r;
      var fWall = p.f_wall;

      var V0 = (4 / 3) * Math.PI * r * r * r;   /* m³ */
      var A = 4 * Math.PI * r * r;              /* m² */
      var ns = cIn * V0;                        /* mol of solute inside */
      var Vmax = fWall * V0;                    /* wall or lysis limit */
      var RT = R_GAS * T_BODY;                  /* Pa·m³/mol */
      var k = Lp * A * RT;                      /* m³/s per mol/m³ */
      var tau0 = V0 * V0 / (k * ns);            /* local relaxation scale, s */

      var N = 160;                              /* samples per trajectory */

      function flow(V, c) { return k * (ns / V - c); }

      /* --- one trajectory in a bath of osmolarity c ------------------------
       *
       * The curve is sampled on a logarithmic time grid between cap/10^4 and
       * cap, so the fast transient and the slow tail are both resolved on a
       * log axis.  Internally the ODE is stepped with Runge–Kutta, the step
       * being a fraction of the local relaxation time V²/(k n_s). */
      function runCase(c, cap) {
        var V = V0, t = 0;
        var pts = [];
        var event = 'none';
        var tEvent = null;
        var Veq = c > 0 ? ns / c : Infinity;
        var tStart = cap / 1e4;
        var si = 0;
        var steps = 0;
        var stopped = false;

        while (si < N && steps < 200000) {
          var tTarget = tStart * Math.pow(cap / tStart, si / (N - 1));
          if (stopped) { pts.push([tTarget, V]); si++; continue; }

          var tauLoc = V * V / (k * ns);
          var hInt = Math.min(tau0 / 300, tauLoc / 25);
          if (!(hInt > 0) || !isFinite(hInt)) hInt = cap / 10000;
          var remaining = tTarget - t;
          if (remaining <= 0) { pts.push([tTarget, V]); si++; continue; }
          var h = Math.min(hInt, remaining);

          var a1 = flow(V, c);
          var a2 = flow(V + 0.5 * h * a1, c);
          var a3 = flow(V + 0.5 * h * a2, c);
          var a4 = flow(V + h * a3, c);
          var Vn = V + (h / 6) * (a1 + 2 * a2 + 2 * a3 + a4);
          if (!isFinite(Vn)) { stopped = true; si++; continue; }

          if (Vn >= Vmax) {
            /* the wall stops the cell: interpolate the moment it hits */
            var frac = (Vmax - V) / (Vn - V);
            if (frac < 0) frac = 0;
            if (frac > 1) frac = 1;
            var tHit = t + frac * h;
            pts.push([tHit, Vmax]);
            V = Vmax;
            t = tHit;
            stopped = true;
            event = 'wall';
            tEvent = tHit;
            continue;
          }

          t = (h === remaining) ? tTarget : t + h;
          V = Vn;
          steps++;
          if (c > 0 && Math.abs(V - Veq) <= 1e-6 * Veq) {
            stopped = true;
            event = 'equilibrium';
            tEvent = t;
          }
          if (t >= tTarget) { pts.push([tTarget, V]); si++; }
        }

        var Vfinal = (c > 0 && Veq < Vmax) ? Veq : Vmax;
        return {
          c: c,
          points: pts,
          event: event,
          tEvent: tEvent,
          Vfinal: Vfinal,
          Veq: Veq
        };
      }

      /* --- the baths compared side by side ------------------------------- */
      var others = [
        { c: 0, label: 'Pure water', color: '#d97706' },
        { c: cIn, label: 'Isotonic (' + Math.round(cIn) + ' mol/m³)', color: '#15803d' },
        { c: 2 * cIn, label: 'Hypertonic (' + Math.round(2 * cIn) + ' mol/m³)', color: '#b91c1c' }
      ];
      var baths = [{ c: cOut, label: 'Your bath (' + Math.round(cOut) + ' mol/m³)', color: '#0e7490', width: 2.5 }];
      others.forEach(function (o) {
        if (Math.abs(o.c - cOut) > 1e-9) baths.push(o);
      });

      /* How long the picture has to run: long enough for every bath to reach
       * its end state, so no curve is cut off mid-flight. */
      var maxEvent = 0;
      baths.forEach(function (b) {
        var probe = runCase(b.c, 100 * tau0);
        if (probe.tEvent) maxEvent = Math.max(maxEvent, probe.tEvent);
      });
      var tMax = Math.max(6 * maxEvent, 3 * tau0);
      if (tMax > 300 * tau0) tMax = 300 * tau0;
      var tMin = tMax / 1e4;

      var volSeries = [];
      var turSeries = [];
      var yourCase = null;
      baths.forEach(function (b, i) {
        var run = runCase(b.c, tMax);
        if (i === 0) yourCase = run;
        var vPts = [];
        var pPts = [];
        run.points.forEach(function (q) {
          vPts.push([q[0] * 1e6, q[1] / 1e-18]);   /* µs, µm³ */
          pPts.push([q[0] * 1e6, RT * (ns / q[1] - b.c) / 1e6]);
        });
        volSeries.push({ label: b.label, points: vPts, color: b.color, width: b.width || 1.8 });
        turSeries.push({ label: b.label, points: pPts, color: b.color, width: b.width || 1.8, dash: i === 0 ? null : '5 4' });
      });

      /* --- what a range of baths would do -------------------------------- */
      var sweepPts = [];
      var sweepTur = [];
      for (var i = 0; i <= 200; i++) {
        var c = (1000 * i) / 200;
        var Vf = c > 0 ? Math.min(ns / c, Vmax) : Vmax;
        sweepPts.push([c, Vf / V0]);
        sweepTur.push([c, RT * (ns / Vf - c) / 1e6]);
      }

      /* --- the numbers --------------------------------------------------- */
      var Vfinal = yourCase.Vfinal;
      var PiOut = cOut * RT;
      var PiInV0 = cIn * RT;
      var PiInFinal = (ns / Vfinal) * RT;
      var turgorFinal = PiInFinal - PiOut;
      var flow0 = flow(V0, cOut);
      var tCell = Math.abs(flow0) > 0 ? V0 / Math.abs(flow0) : Infinity;
      var tauEq = cOut > 0 ? tau0 * (cIn * cIn) / (cOut * cOut) : tau0;
      var Veq = cOut > 0 ? ns / cOut : Infinity;
      var tSettle = yourCase.event === 'none' ? null : yourCase.tEvent;

      var what;
      if (yourCase.event === 'wall') {
        what = cOut === 0
          ? 'Swells until the wall (or the membrane) stops it — it lyses if there is no wall'
          : 'Swells: the bath is hypotonic, so the wall stops the cell and it ends up turgid';
      } else if (yourCase.event === 'equilibrium') {
        what = Math.abs(Vfinal - V0) / V0 < 1e-6
          ? 'Isotonic: the osmotic pressures match and nothing moves'
          : (Vfinal < V0 ? 'Shrinks: the bath is hypertonic and water leaves until the pressures match'
                         : 'Swells: the bath is hypotonic and water enters until the pressures match');
      } else {
        what = 'Still moving at the end of the window — raise the permeability to see it settle';
      }

      var scalars = [
        { label: 'Initial volume V₀', value: V0 / 1e-18, unit: 'µm³', formula: 'V₀ = (4/3)πr³' },
        { label: 'Membrane area A', value: A / 1e-12, unit: 'µm²', formula: 'A = 4πr²' },
        { label: 'Solute inside n_s', value: ns / 1e-9, unit: 'nmol', formula: 'n_s = c_in·V₀' },
        { label: 'Bath osmotic pressure Π_out', value: PiOut / 1e6, unit: 'MPa', formula: 'Π_out = c_out·RT' },
        { label: 'Internal osmotic pressure at V₀', value: PiInV0 / 1e6, unit: 'MPa', formula: 'Π_in = n_s·RT/V₀' },
        { label: 'Turgor pressure now', value: (PiInV0 - PiOut) / 1e6, unit: 'MPa', formula: 'P = Π_in − Π_out' },
        { label: 'Equilibrium volume V_eq', value: isFinite(Veq) ? Veq / 1e-18 : 'none — the wall stops the cell first', unit: isFinite(Veq) ? 'µm³' : '', formula: 'V_eq = n_s/c_out' },
        { label: 'Volume limit V_max', value: Vmax / 1e-18, unit: 'µm³', formula: 'V_max = f_wall·V₀' },
        { label: 'Final volume V_final', value: Vfinal / 1e-18, unit: 'µm³', formula: 'V_final = min(V_eq, V_max)' },
        { label: 'Final volume ÷ initial volume', value: Vfinal / V0, unit: '1', formula: 'V_final/V₀' },
        { label: 'Final turgor pressure', value: turgorFinal / 1e6, unit: 'MPa', formula: 'P_final = Π_in(V_final) − Π_out' },
        { label: 'Initial water flow', value: flow0 * 1e12, unit: 'nL/s', formula: 'J_V = L_p·A·(Π_in − Π_out)' },
        { label: 'Time to move one cell volume', value: isFinite(tCell) ? tCell * 1e6 : 'no flow', unit: isFinite(tCell) ? 'µs' : '', formula: 't ≈ V₀/J_V' },
        { label: 'Relaxation time about equilibrium', value: tauEq * 1e6, unit: 'µs', formula: 'τ = V₀²/(L_p·A·R·T·n_s)·(c_in/c_out)²' },
        { label: 'Time to settle', value: tSettle != null ? tSettle * 1e6 : 'not settled in the window', unit: tSettle != null ? 'µs' : '', formula: 'from the integrated trajectory' },
        { label: 'What happens', value: what, unit: '', formula: 'compare V_eq with V_max' }
      ];

      return {
        scalars: scalars,
        plots: [
          {
            title: 'Cell volume against time',
            xLabel: 'Time (µs, log scale)', yLabel: 'Volume (µm³)',
            xLog: true,
            xMin: tMin * 1e6, xMax: tMax * 1e6,
            series: volSeries,
            refLines: [
              { y: Vmax / 1e-18, label: 'wall limit V_max', color: '#94a3b8', dash: '4 4' },
              { y: V0 / 1e-18, label: 'initial volume V₀', color: '#94a3b8' }
            ]
          },
          {
            title: 'Turgor pressure against time',
            xLabel: 'Time (µs, log scale)', yLabel: 'Turgor P = Π_in − Π_out (MPa)',
            xLog: true,
            xMin: tMin * 1e6, xMax: tMax * 1e6,
            series: turSeries,
            refLines: [{ y: 0, label: 'no net water movement', color: '#94a3b8' }]
          },
          {
            title: 'Where every bath would leave the cell',
            xLabel: 'Bath osmolarity c_out (mol/m³)', yLabel: 'Final volume ÷ initial volume',
            series: [{ label: 'V_final/V₀', points: sweepPts, color: '#0e7490' }],
            markers: [{ x: cOut, y: Vfinal / V0, label: 'your bath' }],
            refLines: [
              { x: cIn, label: 'isotonic', color: '#15803d', dash: '4 4' },
              { x: cIn / fWall, label: 'wall starts to carry load', color: '#d97706', dash: '2 4' }
            ]
          },
          {
            title: 'Turgor the cell has to carry at the end',
            xLabel: 'Bath osmolarity c_out (mol/m³)', yLabel: 'Final turgor (MPa)',
            series: [{ label: 'P_final', points: sweepTur, color: '#b91c1c' }],
            markers: [{ x: cOut, y: turgorFinal / 1e6, label: 'your bath' }],
            refLines: [{ y: 0, label: 'no turgor', color: '#94a3b8' }]
          }
        ]
      };
    },
    observations: [
      'The curves separate immediately: a hypotonic bath (below the internal osmolarity) makes the cell swell, a hypertonic one makes it shrink, and an isotonic one leaves it flat — the bath osmolarity alone decides the direction.',
      'Osmosis is fast. One cell volume of water crosses the membrane in a few microseconds for a bare bilayer, so the volume curve is essentially vertical on a log time axis and then flat: the cell settles in less time than most exam questions take to set up.',
      'The wall, not the bath, decides how far a hypotonic cell swells. Below the isotonic point the curve stops at V_max = 1.05·V₀ whatever the bath does, and that limit is where the turgor comes from.',
      'The turgor is zero in every bath more concentrated than c_in/f_wall and positive below it: the wall only carries load once the cell actually presses against it, which is why the final-turgor curve has a kink rather than a smooth slope.',
      'Raising the water permeability speeds the whole response up without moving any endpoint; changing the bath osmolarity moves the endpoints. Permeability sets the rate, osmolarity sets the destination.',
      'A bigger cell has a bigger volume to fill but a bigger membrane to fill it through, and the area-to-volume ratio falls as 1/r: the relaxation time grows with size, so large cells respond more slowly.'
    ],
    conclusions: [
      'Tonictity is a comparison: what matters is not the absolute osmolarity of the bath but its difference from the cell’s own. Hypotonic water enters and swells the cell, hypertonic solution draws water out and shrinks it, and an isotonic bath leaves it alone.',
      'The equilibrium volume is set by the ratio of solute amounts, V_eq = n_s/c_out, and it is reached when the two osmotic pressures match — not when the cell has any particular size.',
      'A cell that swells without a wall lyses; a cell with a wall stops at the wall and converts the osmotic pressure into turgor pressure. That is why plant cells survive fresh water and animal cells do not.',
      'The timescale of osmosis is microseconds to milliseconds, so any slow change in a cell’s volume in real life is a change of solute content (or of the wall), not of water permeability.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
