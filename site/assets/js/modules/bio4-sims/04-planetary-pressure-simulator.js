/* bio4 — Planetary pressure simulator: nitrogen, methane, biomass and extinction. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  /* Fixed numbers of the budgets (all stated in the model note below). */
  var M_N = 14.0;                        // g N per mol
  var N_NAT = 9.0e9;                     // mol N/yr, natural fixation
  var N_OTHER = 6.4058823529e9;          // mol N/yr, human-facilitated, not Haber-Bosch
  var E_OTH = 365;                       // Tg CH4/yr, non-agricultural methane
  var R_BG = 2e-6;                       // yr^-1, background extinction rate
  var NSP = 6500;                        // mammal species, the pool the loss is counted against
  var P_PLANTS = 120, L_PLANTS = 0.2666667;  // Gt C/yr, 1/yr  -> 450 Gt C
  var P_FUNGI = 12, L_FUNGI = 1;            //                -> 12 Gt C
  var P_MICROBE = 14, L_MICROBE = 2;        //                ->  7 Gt C
  var P_ANIMAL = 4;                        // Gt C/yr, animal production

  function burden(css, c0, tau, t) { return css + (c0 - css) * Math.exp(-t / tau); }

  /* The plot library draws lines, so a bar is a thick vertical segment. */
  function bar(label, x, value, color) {
    return { label: label, color: color, width: 22, points: [[x, 0], [x, value]] };
  }

  BIO.sims.register({
    id: 'planetary-pressure-simulator',
    name: 'Planetary pressure simulator: nitrogen, methane, biomass and extinction',
    topic: 'Agriculture and planetary cycles',
    topicIds: ['agriculture-and-planetary-cycles', 'biodiversity-and-mass-extinction'],
    description:
      'How large is the human perturbation of the nitrogen and methane budgets, and how far is the loss of species above the background rate? Three panels: the nitrogen fixation bars with the anthropogenic share, the methane burden curve with net growth and the cut that halts it, and the biomass bars plus cumulative extinctions against the dotted background line with the excess factor F.',
    params: [
      { id: 'N_HB', label: 'Haber-Bosch nitrogen input', symbol: 'N_HB', min: 0, max: 12, step: 0.1, value: 3.3, unit: '10⁹ mol N/yr',
        description: 'Industrial nitrogen fixation. It moves the anthropogenic nitrogen bar, its mass in Tg N/yr and its share of human-facilitated fixation.' },
      { id: 'E_ag', label: 'Agricultural and waste methane', symbol: 'E_ag', min: 0, max: 400, step: 1, value: 227, unit: 'Tg CH₄/yr',
        description: 'Emissions from agriculture, livestock and waste. Changing it moves the total emission rate, the steady-state burden and the net growth of the reservoir.' },
      { id: 'tau', label: 'Methane lifetime', symbol: 'τ', min: 2, max: 30, step: 0.5, value: 9, unit: 'yr',
        description: 'How long a methane molecule survives before oxidation. It sets the steady state E·τ and how fast the reservoir relaxes after a change.' },
      { id: 'C0', label: 'Current methane burden', symbol: 'C₀', min: 2000, max: 8000, step: 10, value: 5139, unit: 'Tg CH₄',
        description: 'The atmospheric methane reservoir today. The sink is C/τ, so with τ it fixes the present sink and therefore the net growth.' },
      { id: 'lambda', label: 'Turnover rate of the animal sector', symbol: 'λ', min: 0.2, max: 4, step: 0.05, value: 2, unit: '1/yr',
        description: 'How fast animal biomass turns over. Standing biomass is production divided by turnover, so this sets the animal bar in Gt C.' },
      { id: 'L_obs', label: 'Observed species loss since 1500', symbol: 'L_obs', min: 0.05, max: 10, step: 0.05, value: 2.05, unit: '%',
        description: 'Fraction of mammal species lost since 1500. Set against the background rate it gives the excess factor F.' },
      { id: 'dt', label: 'Interval used', symbol: 'Δt', min: 100, max: 1000, step: 10, value: 500, unit: 'yr',
        description: 'The period the loss is measured over. Background loss scales with it (2×10⁻⁶ per year), so a longer interval means a higher background and a smaller excess factor.' }
    ],

    compute: function (p) {
      var N_HB = p.N_HB, E_ag = p.E_ag, tau = p.tau, C0 = p.C0;
      var lam = p.lambda, L_obs = p.L_obs, dt = p.dt;

      /* ---------------- nitrogen ---------------- */
      var n_hb = N_HB * 1e9;                 // mol N/yr
      var n_human = n_hb + N_OTHER;          // mol N/yr
      var n_all = n_human + N_NAT;           // mol N/yr
      var hb_tgn = n_hb * M_N / 1e12;        // Tg N/yr
      var human_tgn = n_human * M_N / 1e12;
      var hb_share = n_hb / n_human;         // 0.34 at the default
      var anth_share = n_human / n_all;

      /* ---------------- methane ---------------- */
      var E = E_ag + E_OTH;                 // total emissions, Tg CH4/yr
      var sink = C0 / tau;                  // Tg CH4/yr
      var growth = E - sink;                // Tg CH4/yr
      var Css = E * tau;                    // steady state, Tg CH4
      var CssHalf = (E / 2) * tau;          // steady state at half emissions
      var CssBal = sink * tau;              // = C0, the flat balanced curve
      var cut = Math.max(0, growth);

      var tB = [], tH = [], tBal = [];
      for (var i = 0; i <= 100; i++) {
        var t = i;
        tB.push([t, burden(Css, C0, tau, t)]);
        tH.push([t, burden(CssHalf, C0, tau, t)]);
        tBal.push([t, burden(CssBal, C0, tau, t)]);
      }

      /* ---------------- biomass ---------------- */
      var B_plants = P_PLANTS / L_PLANTS;    // 450 Gt C
      var B_fungi = P_FUNGI / L_FUNGI;       // 12 Gt C
      var B_micro = P_MICROBE / L_MICROBE;   // 7 Gt C
      var B_animals = P_ANIMAL / lam;        // 2 Gt C at lambda = 2

      /* ---------------- extinctions ---------------- */
      var L_bg = R_BG * dt * 100;            // % expected on the background rate
      var excess = L_obs - L_bg;             // %
      var F = L_obs / L_bg;                  // excess factor
      var xBg = [], xExc = [], xObs = [];
      for (var k = 0; k <= 100; k++) {
        var tt = dt * k / 100;
        var bg = R_BG * tt * 100;
        var ex = excess * tt / dt;
        xBg.push([tt, bg]);
        xExc.push([tt, ex]);
        xObs.push([tt, bg + ex]);
      }

      var pctE = E > 0 ? (cut / E * 100) : 0;
      var pctAg = E_ag > 0 ? (cut / E_ag * 100) : 0;

      return {
        scalars: [
          { label: 'Haber-Bosch nitrogen', value: hb_tgn, unit: 'Tg N/yr', formula: 'm_TgN = n_N·M_N/10¹²' },
          { label: 'Haber-Bosch share of human-facilitated fixation', value: hb_share * 100, unit: '%' },
          { label: 'Human share of all fixation', value: anth_share * 100, unit: '%' },
          { label: 'Human-facilitated fixation', value: human_tgn, unit: 'Tg N/yr' },
          { label: 'Total methane emissions', value: E, unit: 'Tg CH₄/yr', formula: 'E = E_ag + E_other' },
          { label: 'Present sink', value: sink, unit: 'Tg CH₄/yr', formula: 'C₀/τ' },
          { label: 'Net growth of the burden', value: growth, unit: 'Tg CH₄/yr', formula: 'E − C₀/τ' },
          { label: 'Steady state, current emissions', value: Css, unit: 'Tg CH₄', formula: 'C_ss = E·τ' },
          { label: 'Steady state, half emissions', value: CssHalf, unit: 'Tg CH₄', formula: 'C_ss = (E/2)·τ' },
          { label: 'Cut that halts growth', value: cut, unit: 'Tg CH₄/yr', note: pctE.toFixed(1) + ' % of all emissions, ' + pctAg.toFixed(1) + ' % of agriculture and waste' },
          { label: 'Burden after 10 years at half emissions', value: burden(CssHalf, C0, tau, 10), unit: 'Tg CH₄' },
          { label: 'Standing biomass, animals', value: B_animals, unit: 'Gt C', formula: 'B = P/λ' },
          { label: 'Animals as a share of plant biomass', value: B_animals / B_plants * 100, unit: '%' },
          { label: 'Background loss over the interval', value: L_bg, unit: '%', formula: 'L_bg = r_bg·Δt' },
          { label: 'Excess above background', value: excess, unit: '%' },
          { label: 'Excess factor F', value: F, unit: '', formula: 'F = L_obs/L_bg' },
          { label: 'Species lost beyond background', value: (excess / 100) * NSP, unit: 'species', formula: '(L_obs − L_bg)·6500/100', note: 'Mammal pool of about 6500 species.' },
          { label: 'Background years compressed into the interval', value: (L_obs / 100) / R_BG, unit: 'yr', formula: 'L_obs/(r_bg·100)' }
        ],
        plots: [
          {
            title: 'Nitrogen fixation fluxes (10⁹ mol N/yr)',
            series: [
              bar('Natural fixation', 0, N_NAT / 1e9, '#5b7c99'),
              bar('Haber-Bosch (anthropogenic)', 1, N_HB, '#c2410c'),
              bar('Other human-facilitated', 2, N_OTHER / 1e9, '#e08a3c'),
              bar('Human-facilitated total', 3, n_human / 1e9, '#7c2d12')
            ],
            xLabel: 'flux source', yLabel: '10⁹ mol N/yr', height: 300
          },
          {
            title: 'Methane burden: what a cut does (Tg CH₄)',
            series: [
              { label: 'Emissions unchanged (E)', color: '#b91c1c', width: 2, points: tB },
              { label: 'Emissions halved (E/2)', color: '#1d4ed8', width: 2, dash: '6 4', points: tH },
              { label: 'Cut to the present sink (flat)', color: '#15803d', width: 2, points: tBal }
            ],
            refLines: [{ y: C0, label: 'today', dash: '2 4' }],
            xLabel: 'years from now', yLabel: 'Tg CH₄', height: 320
          },
          {
            title: 'Standing biomass by sector (Gt C, log scale)',
            series: [
              { label: 'Plants', color: '#15803d', width: 22, points: [[0, 1], [0, B_plants]] },
              { label: 'Fungi', color: '#a16207', width: 22, points: [[1, 1], [1, B_fungi]] },
              { label: 'Microbes', color: '#0e7490', width: 22, points: [[2, 1], [2, B_micro]] },
              { label: 'Animals', color: '#b91c1c', width: 22, points: [[3, 1], [3, B_animals]] }
            ],
            xLabel: 'sector', yLabel: 'Gt C', yLog: true, yMin: 1, yMax: 1000, height: 300
          },
          {
            title: 'Cumulative species loss since 1500 (%)',
            series: [
              { label: 'Background only', color: '#5b7c99', width: 2, dash: '4 4', points: xBg },
              { label: 'Excess above background', color: '#e08a3c', width: 2, dash: '6 4', points: xExc },
              { label: 'Total observed', color: '#b91c1c', width: 2, points: xObs }
            ],
            refLines: [{ y: L_obs, label: 'observed loss', dash: '2 4' }],
            xLabel: 'years since 1500', yLabel: 'cumulative loss (%)', height: 300
          }
        ]
      };
    },

    model:
      '<p><strong>Three budgets, one question: how big is the human perturbation?</strong> Every number below is computed by the model from the sliders; nothing on the screen is decoration.</p>' +
      '<p><strong>Nitrogen.</strong> Industrial Haber-Bosch fixation \\(n_N\\) is turned into mass with the molar mass of nitrogen \\(M_N = 14.0\\) g/mol: \\(m_{\\mathrm{TgN}} = n_N M_N / 10^{12}\\). The bars are fluxes in \\(10^9\\) mol N/yr — natural fixation (9.0), Haber-Bosch (the slider), other human-facilitated fixation (6.41) and the human total. At the default, Haber-Bosch is 34 % of all human-facilitated fixation and people fix roughly half of all nitrogen.</p>' +
      '<p><strong>Methane.</strong> The burden \\(C\\) (Tg CH₄) obeys \\(\\mathrm{d}C/\\mathrm{d}t = E - C/\\tau\\): emissions in, oxidation out. At steady state \\(C_{\\mathrm{ss}} = E\\tau\\), and from \\(C_0\\) the trajectory is \\(C(t) = C_{\\mathrm{ss}} + (C_0 - C_{\\mathrm{ss}})e^{-t/\\tau}\\). The 2017 budget has \\(E = 592\\) Tg CH₄/yr and a sink of 571 Tg CH₄/yr, so the reservoir still grows by 21 Tg CH₄/yr.</p>' +
      '<p><strong>Biomass and extinction.</strong> Standing biomass is production over turnover, \\(B = P/\\lambda\\): plants hold 450 Gt C, animals only 2 Gt C although their production is only about 30× smaller. The background extinction rate is \\(r_{\\mathrm{bg}} = 2 \\times 10^{-6}\\) yr⁻¹, so over \\(\\Delta t\\) the expected loss is \\(L_{\\mathrm{bg}} = r_{\\mathrm{bg}} \\Delta t \\times 100\\,\\%\\) and the excess factor is \\(F = L_{\\mathrm{obs}}/L_{\\mathrm{bg}}\\).</p>',

    observations: [
      'Set Haber-Bosch to 3.3 × 10⁹ mol N/yr: the anthropogenic bar reads 0.046 Tg N/yr and Haber-Bosch is 34 % of human-facilitated fixation.',
      'Leave methane at the 2017 budget: net growth is 21 Tg CH₄/yr, the steady state is 5328 Tg CH₄, and the burden curve is already close to it.',
      'Cut agriculture and waste by 21 Tg CH₄/yr (9.3 % of that source, 3.5 % of all emissions): the balanced-emissions curve goes flat and the growth stops.',
      'Halve total emissions: the steady state falls from 5328 to 2664 Tg CH₄ and the reservoir relaxes with a time constant of τ = 9 yr, so most of the fall takes a decade.',
      'Raise the animal turnover λ: the animal bar shrinks as P/λ even though production does not change — turnover, not output, sets the standing stock.',
      'Set L_obs = 2.05 % with Δt = 500 yr: the background line only reaches 0.10 %, so the observed loss is F ≈ 20 × background.'
    ],

    conclusions: [
      'Humans now fix about as much nitrogen as nature does: the anthropogenic bar is roughly half of global fixation, and industrial Haber-Bosch is a third of the human part.',
      'The methane reservoir is nearly in balance: emissions exceed the sink by only 21 Tg CH₄/yr (3.5 %), and that small excess is what is still growing the burden.',
      'Halving emissions halves the equilibrium burden (5328 → 2664 Tg CH₄), but the atmosphere needs about a decade per time constant to get there, so the change is not instantaneous.',
      'Standing biomass is production divided by turnover: with turnover of about 2 yr⁻¹, animals support only 2 Gt C of carbon against the plants’ 450 Gt C.',
      'The excess extinction factor F ≈ 20 says the rate of species loss is an order of magnitude above the background rate: the perturbation is in the rate, not only in the total.',
      'In absolute terms the excess is still small: 2.05 % in 500 years is 20 times the background rate, the same as 10 250 years of background loss, and about 127 mammal species lost beyond it.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
