/* BIO6 — tumour growth and antibody-mediated killing: how fast untreated A375 cells expand, and how much of that growth the designed binder cancels. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var T_END = 66;   /* h — the endpoint read off the slide */

  BIO.sims.register({
    id: 'a375-kinetics-sim',
    name: 'Tumour growth and antibody-mediated killing',
    topic: 'De-novo design and therapeutics',
    topicIds: ['de-novo-design-and-therapeutics'],
    description:
      'Untreated A375 melanoma cells expand exponentially in the well; the designed binder carries a cytotoxic payload that cancels part of that expansion. Set the growth kinetics, the binder excess and the dosing time, then read how much of the untreated growth the binder cancels at the 66 h endpoint.',
    model:
      '<p><b>Untreated culture.</b> \(A(t) = A_0 e^{t/\tau}\), so the e-folding time is \(\tau = t/\ln(A(t)/A_0)\) and the doubling time \(t_{1/2} = \tau \ln 2\). Confluence is a proxy for cell number, so a well at 200 % holds roughly twice as many cells as one at 100 %.</p>' +
      '<p><b>Binder.</b> The designed binder targets a cytotoxic payload (the toxin); only toxin complexed with binder is delivered to the cell. At binder excess \(R = c_{binder}V_{binder}/(c_{toxin}V_{toxin})\) the complexed fraction is \(R/(1+R)\), so \(k_{eff} = k\,R/(1+R)\) and the killing saturates as binder is added.</p>' +
      '<p><b>Treated arm.</b> Before dosing both arms are identical. From the onset \(t_{on}\), \(dA/dt = (1/\tau - k_{eff})A\), hence \(A(t) = A_0 e^{t_{on}/\tau} e^{(t-t_{on})(1/\tau - k_{eff})}\). The net growth constant \(g = 1/\tau - k_{eff}\) decides everything: \(g>0\) growth is only slowed, \(g=0\) it is exactly balanced, \(g<0\) the treated well shrinks.</p>' +
      '<p><b>The claim.</b> At 66 h the cancelled fraction is \((A_u(66)-A_t(66))/(A_u(66)-A_0)\); above 100 % the treated well also lost confluence it started with. Assumptions: one homogeneous well, no nutrient limitation or contact inhibition, a kill rate independent of confluence, no immune clearance or drug decay, and a constant binder excess over the assay.</p>',
    params: [
      { id: 'tau', label: 'E-folding time', symbol: 'τ', min: 20, max: 100, step: 1, value: 40, unit: 'h', description: 'E-folding time of the untreated A375 culture: A(t) = A₀·e^(t/τ). Short τ = fast expansion (τ = 20 h doubles every 14 h), long τ = slow growth.' },
      { id: 'k', label: 'Nominal kill rate', symbol: 'k', min: 0, max: 0.05, step: 0.001, value: 0.05, unit: '1/h', description: 'Rate at which binder-bound toxin kills cells. k = 0 leaves the conjugate inert; the untreated growth rate 1/τ is the threshold the kill has to beat.' },
      { id: 'R', label: 'Binder excess (toxin:binder label)', symbol: 'R', min: 1, max: 20, step: 1, value: 5, unit: '1', description: 'R = c_binder·V_binder/(c_toxin·V_toxin), the label on the vial: 1:5 means R = 5. Only the fraction R/(1+R) of the toxin is bound to binder and therefore delivered, so more binder means faster killing with diminishing returns.' },
      { id: 'A0', label: 'Starting confluence', symbol: 'A₀', min: 50, max: 200, step: 5, value: 100, unit: '%', description: 'Confluence of the well when treatment starts. It scales both arms, so it sets how many cells have to be killed, not whether the binder works.' },
      { id: 'onset', label: 'Treatment onset', symbol: 't_on', min: 0, max: 66, step: 1, value: 24, unit: 'h', description: 'Time at which the binder–toxin conjugate is added. Before it the two arms are identical; after it the treated arm grows at 1/τ − k_eff.' }
    ],
    compute: function (p) {
      var tau = p.tau;
      var A0 = p.A0;
      var on = Math.min(p.onset, T_END);
      var bound = p.R / (1 + p.R);
      var kEff = p.k * bound;
      var gGrowth = 1 / tau;
      var gNet = gGrowth - kEff;

      function unt(t) { return A0 * Math.exp(gGrowth * t); }
      function tre(t) {
        if (t <= on) return unt(t);
        return unt(on) * Math.exp(gNet * (t - on));
      }

      var N = 132;
      var pu = [], pt = [], nu = [], nt = [];
      for (var i = 0; i <= N; i++) {
        var t = (T_END * i) / N;
        var au = unt(t);
        var at = tre(t);
        pu.push([t, au]);
        pt.push([t, at]);
        nu.push([t, au / A0]);
        nt.push([t, at / A0]);
      }

      var au66 = unt(T_END);
      var at66 = tre(T_END);
      var cancelled = (100 * (au66 - at66)) / (au66 - A0);

      var scalars = [
        { label: 'Untreated confluence at 66 h', value: au66, unit: '%', formula: 'A_u(66) = A₀·e^(66/τ)' },
        { label: 'Treated confluence at 66 h', value: at66, unit: '%', formula: 'A_t(66) = A₀·e^(t_on/τ)·e^((66−t_on)(1/τ−k_eff))' },
        { label: 'Growth cancelled at 66 h', value: cancelled, unit: '%', formula: '100·(A_u(66) − A_t(66))/(A_u(66) − A₀)', note: 'Above 100 % the treated well also lost confluence it started with.' },
        { label: 'E-folding time, untreated', value: T_END / Math.log(au66 / A0), unit: 'h', formula: 'τ = 66/ln(A_u(66)/A₀)' },
        { label: 'Doubling time, untreated', value: tau * Math.LN2, unit: 'h', formula: 't₁₂ = τ·ln 2' },
        { label: 'Net growth constant, treated', value: gNet, unit: '1/h', formula: 'g = 1/τ − k_eff' },
        { label: 'Effective kill rate', value: kEff, unit: '1/h', formula: 'k_eff = k·R/(1+R)' },
        { label: 'Toxin bound to binder', value: bound, unit: '1', formula: 'R/(1+R)' },
        { label: 'Fold-expansion at 66 h, untreated', value: au66 / A0, unit: '1', formula: 'A_u(66)/A₀' },
        { label: 'Fold-expansion at 66 h, treated', value: at66 / A0, unit: '1', formula: 'A_t(66)/A₀' }
      ];
      if (gNet < 0) {
        scalars.push({
          label: 'Time back to starting confluence', value: (on / tau) / (-gNet), unit: 'h',
          formula: 'Δt = (t_on/τ)/(k_eff − 1/τ)', note: 'Counted from dosing; 0 means the well never grew above its start.'
        });
      }

      return {
        scalars: scalars,
        plots: [
          {
            title: 'Confluence against time: untreated vs binder–toxin treated',
            xLabel: 'Time (h)',
            yLabel: 'Confluence (%)',
            height: 340,
            xMin: 0,
            xMax: 78,
            series: [
              { label: 'Untreated', points: pu, color: '#b91c1c' },
              { label: 'Treated (binder–toxin)', points: pt, color: '#0e7490', width: 2 }
            ],
            markers: [{ x: on, y: unt(on), label: 'conjugate added' }],
            refLines: [
              { x: on, label: 'onset', color: '#94a3b8', dash: '4 4' },
              { y: A0, label: 'starting confluence', color: '#94a3b8' },
              { x: T_END, label: '66 h endpoint', color: '#94a3b8', dash: '4 4' }
            ]
          },
          {
            title: 'Normalised confluence: growth relative to the start, A(t)/A₀',
            xLabel: 'Time (h)',
            yLabel: 'Normalised confluence A(t)/A₀',
            height: 340,
            xMin: 0,
            xMax: 78,
            series: [
              { label: 'Untreated', points: nu, color: '#b91c1c' },
              { label: 'Treated (binder–toxin)', points: nt, color: '#0e7490', width: 2 }
            ],
            refLines: [
              { y: 1, label: 'no net change', color: '#94a3b8' },
              { x: T_END, label: '66 h endpoint', color: '#94a3b8', dash: '4 4' }
            ]
          }
        ]
      };
    },
    observations: [
      'The untreated well grows exponentially, not linearly: from A₀ = 100 % it reaches ≈ 521 % at 66 h for τ = 40 h, a doubling time of τ·ln 2 ≈ 28 h, i.e. about 80 % more confluence per day.',
      'The two arms are identical until dosing; from the onset the treated arm turns down while the untreated one keeps climbing. Nothing before the onset is wasted — but nothing after it is gained either.',
      'The decisive number is the net growth constant g = 1/τ − k_eff. At the default settings g ≈ −0.017 h⁻¹, so the treated well shrinks; drop k until k_eff < 1/τ and the same binder only slows the tumour, and the cancelled fraction falls below 100 %.',
      'Balance is a knife edge: with k = 0.05 h⁻¹ and R = 1 the effective kill rate is exactly 1/τ = 0.025 h⁻¹, so the treated well stops growing but never shrinks — half the effect, no regression.',
      'More binder helps with diminishing returns: k_eff = k·R/(1+R) reaches 50 % of k at R = 1, 83 % at R = 5 and 95 % at R = 20, so going from a 1:5 to a 1:10 label buys much less than the first five equivalents did.',
      'Dosing earlier is worth more than dosing harder: moving the onset from 24 h to 0 h gives the negative net rate the whole 66 h and lifts the cancelled fraction from ≈ 102 % to ≈ 116 %; dosing at 66 h cancels nothing.'
    ],
    conclusions: [
      'The therapeutic claim is quantitative: with the default formulation the binder cancels ≈ 102 % of the confluence the untreated culture makes in 66 h — the treated well ends near 90 % instead of 521 %, back at its starting density while the control has more than quintupled.',
      'The conjugate is only therapeutic if it delivers more killing than the tumour’s own growth, k_eff > 1/τ ≈ 0.025 h⁻¹ for τ = 40 h. Below that threshold it slows the tumour without reversing it — a partial effect that would still look like a treatment in a short assay.',
      'Because the effective kill saturates with binder excess, R/(1+R), adding binder beyond roughly 1:5 buys little; the bigger lever is starting earlier, which multiplies the time the negative net rate can act.',
      'The untreated arm is the baseline the design has to beat: it is what quantifies the claim, so the growth kinetics must be measured before the binder can be credited with the difference.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
