/* bio3 — nitrogen fixation: nitrogenase versus Haber-Bosch. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var R = 8.314;        /* J per mol per K */
  var M_NH3 = 17.031;   /* g per mol */
  var TON = 1e6;        /* g per ton of NH3 */
  var T_LO = 250, T_HI = 800, NT = 28;
  var A_LO = 1e3, A_HI = 1e6, NA = 24;

  BIO.sims.register({
    id: 'nitrogen-fixation-energy',
    name: 'Nitrogen fixation — nitrogenase versus Haber-Bosch',
    topic: 'Enzyme catalysis and protein machines',
    topicIds: ['enzyme-catalysis', 'protein-machines-and-allostery'],
    description:
      'Two routes to one mole of ammonia: the nitrogenase enzyme inside a plant, and the Haber–Bosch factory. Compare their energy bills per mole of NH₃, size the nitrogenase a plant needs for a given throughput, and count the protons the ATP synthase must move to pay for the enzyme ATP.',
    model:
      '<p><b>Nitrogenase route (in the plant).</b> Fixing one mole of NH<sub>3</sub> costs \\(n_{\\rm ATP}\\) ATP, and each ATP is paid for with \\(q_{\\rm ATP}\\) thermal units \\(k_BT\\). The bill per mole of ammonia is therefore \\(E_{\\rm Nase} = n_{\\rm ATP}\\, q_{\\rm ATP}\\, R\\, T\\), with \\(R = 8.314\\,\\mathrm{J\\,mol^{-1}\\,K^{-1}}\\) and \\(T\\) the temperature at which the plant makes ATP. The ATP is made by photosynthesis, so this energy is collected rather than bought.</p>' +
      '<p><b>Haber–Bosch route (the factory).</b> The industrial plant spends \\(E_{\\rm ton}\\) per ton of ammonia on fossil hydrogen, heat and compression. Converting with the molar mass of ammonia \\(M_{\\rm NH_3} = 17.03\\,\\mathrm{g\\,mol^{-1}}\\) and \\(m_{\\rm ton} = 10^6\\,\\mathrm{g}\\) per ton gives the comparable per-mole figure \\(E_{\\rm HB} = E_{\\rm ton}\\, M_{\\rm NH_3}/m_{\\rm ton}\\), with \\(E_{\\rm ton}\\) in joules per ton.</p>' +
      '<p><b>Which route is cheaper?</b> The ratio \\(E_{\\rm HB}/E_{\\rm Nase}\\) compares the two bills per mole of NH<sub>3</sub>; the enzyme route wins while the ratio exceeds 1. Because \\(E_{\\rm Nase}\\) grows linearly with \\(T\\) while \\(E_{\\rm HB}\\) is temperature independent, the two cross at \\(T^* = E_{\\rm HB}/(n_{\\rm ATP}\\,q_{\\rm ATP}\\,R)\\), above which the ATP bill alone makes the enzyme route dearer than the factory.</p>' +
      '<p><b>How much nitrogenase does the plant need?</b> With an activity \\(\\alpha\\) in \\(\\mu\\mathrm{mol\\,g^{-1}\\,h^{-1}}\\) and a target of \\(\\dot m\\) tons per hour, the required catalyst is \\(m_{\\rm cat} = \\dot m\\, m_{\\rm ton}\\, 10^6/(M_{\\rm NH_3}\\,\\alpha)\\) grams. Catalyst mass scales with throughput and inversely with activity, whereas the energy per mole depends on neither.</p>' +
      '<p><b>What does the ATP cost in protons?</b> Every rotation of the ATP synthase c-ring carries \\(H_{\\rm per\\ ATP}\\) protons across the membrane, so making the ATP for one mole of ammonia forces the machine to move \\(n_{\\rm ATP}\\,H_{\\rm per\\ ATP}\\) protons: the proton debt that the respiratory chain has to pay off.</p>' +
      '<p><b>Assumptions.</b> The ATP price \\(q_{\\rm ATP}\\,k_BT\\) is fixed and the factory cost is taken as temperature independent, so the comparison is per mole of ammonia at the plant boundary, where the factory has already paid for hydrogen, heat and compression. Enzyme turnover and lifetime, the oxygen sensitivity of nitrogenase, and the cost of building and running the plant are outside the model.</p>',
    params: [
      { id: 'n_ATP', label: 'ATP per mol NH3', symbol: 'n_ATP', min: 4, max: 16, step: 1, value: 8, unit: 'ATP', description: 'ATP the nitrogenase hydrolyses per mole of NH3 (16 per N2). More ATP means a bigger energy bill and more protons for the ATP synthase to move.' },
      { id: 'q_ATP', label: 'Energy per ATP', symbol: 'q_ATP', min: 6, max: 24, step: 1, value: 12, unit: 'kBT', description: 'What the plant pays for one ATP, in thermal units kBT. It sets how expensive the enzyme route is and where it meets the factory route.' },
      { id: 'T', label: 'Temperature', symbol: 'T', min: 250, max: 800, step: 1, value: 298, unit: 'K', description: 'Temperature at which the plant makes ATP. The enzyme bill grows with T and the factory bill does not, so a crossover temperature exists.' },
      { id: 'E_ton', label: 'Factory energy per ton', symbol: 'E_ton', min: 10, max: 60, step: 1, value: 30, unit: 'GJ/ton', description: 'Energy the Haber–Bosch plant spends per ton of ammonia on fossil hydrogen, heat and compression. Converted to a per-mole figure for comparison.' },
      { id: 'target', label: 'Production target', symbol: 'target', min: 0.1, max: 10, step: 0.1, value: 1, unit: 'ton/h', description: 'Tons of ammonia per hour the plant must deliver. Sets how much nitrogenase catalyst has to be present.' },
      { id: 'activity', label: 'Catalyst activity', symbol: 'activity', min: 1000, max: 1000000, step: 1000, value: 30000, unit: 'µmol/g/h', description: 'Micromoles of ammonia one gram of nitrogenase makes per hour. Ten times the activity needs a tenth of the catalyst.' },
      { id: 'H_per_ATP', label: 'Protons per ATP', symbol: 'H_per_ATP', min: 5, max: 15, step: 1, value: 10, unit: 'H+/ATP', description: 'Protons the c-ring of the ATP synthase moves per rotation, that is per ATP. Multiply by the ATP demand to get the proton debt per ammonia.' }
    ],
    compute: function (p) {
      var E_Nase = p.n_ATP * p.q_ATP * R * p.T;                   /* J per mol NH3 */
      var E_HB = p.E_ton * 1e9 * M_NH3 / TON;                     /* J per mol NH3 */
      var ratio = E_HB / E_Nase;
      var Tstar = E_HB / (p.n_ATP * p.q_ATP * R);
      var m_cat = p.target * TON * 1e6 / (M_NH3 * p.activity);   /* g of catalyst */
      var H_NH3 = p.n_ATP * p.H_per_ATP;

      var nasePts = [], hbPts = [], i, T, a;
      for (i = 0; i <= NT; i++) {
        T = T_LO + (T_HI - T_LO) * i / NT;
        nasePts.push([T, p.n_ATP * p.q_ATP * R * T / 1000]);
        hbPts.push([T, E_HB / 1000]);
      }

      var catPts = [];
      for (i = 0; i <= NA; i++) {
        a = A_LO * Math.pow(A_HI / A_LO, i / NA);
        catPts.push([a, p.target * TON * 1e6 / (M_NH3 * a)]);
      }
      var mLo = p.target * TON * 1e6 / (M_NH3 * A_HI);
      var mHi = p.target * TON * 1e6 / (M_NH3 * A_LO);

      var refLines = [];
      if (Tstar > T_LO && Tstar < T_HI) {
        refLines.push({ x: Tstar, label: 'crossover T* = ' + Math.round(Tstar) + ' K', color: '#94a3b8' });
      }

      return {
        scalars: [
          { label: 'Enzyme route, per mol NH3', value: E_Nase / 1000, unit: 'kJ/mol', formula: 'E_Nase = n_ATP·q_ATP·R·T' },
          { label: 'Haber–Bosch route, per mol NH3', value: E_HB / 1000, unit: 'kJ/mol', formula: 'E_HB = E_ton·10^9·M_NH3/m_ton' },
          { label: 'Haber–Bosch ÷ nitrogenase', value: ratio, unit: '1', formula: 'ratio = E_HB/E_Nase', note: 'Above 1 the enzyme route is the cheaper one.' },
          { label: 'Energy saved by the enzyme route', value: (E_HB - E_Nase) / 1000, unit: 'kJ/mol', formula: 'E_HB − E_Nase' },
          { label: 'Crossover temperature', value: Tstar, unit: 'K', formula: 'T* = E_HB/(n_ATP·q_ATP·R)', note: 'Above this the ATP bill overtakes the factory.' },
          { label: 'Nitrogenase catalyst mass', value: m_cat, unit: 'g', formula: 'm_cat = target·m_ton·10^6/(M_NH3·activity)' },
          { label: 'Nitrogenase catalyst mass in tonnes', value: m_cat / 1e6, unit: 'tonne', formula: 'm_cat/10^6' },
          { label: 'Protons moved per mol NH3', value: H_NH3, unit: 'H+', formula: 'H/NH3 = n_ATP·H_per_ATP' }
        ],
        plots: [
          {
            title: 'Energy per mol NH3 against temperature: enzyme route versus factory',
            xLabel: 'Temperature (K)',
            yLabel: 'Energy per mol NH3 (kJ/mol)',
            xMin: T_LO, xMax: T_HI, yMin: 0,
            series: [
              { label: 'Nitrogenase: E_Nase = n_ATP·q_ATP·R·T', points: nasePts, color: '#0e7490' },
              { label: 'Haber–Bosch: E_HB, temperature independent', points: hbPts, color: '#d97706', dash: '5 4' }
            ],
            markers: [{ x: p.T, y: E_Nase / 1000, label: 'this plant' }],
            refLines: refLines
          },
          {
            title: 'Nitrogenase mass needed against catalyst activity',
            xLabel: 'Catalyst activity (µmol/g/h)',
            yLabel: 'Nitrogenase mass (g)',
            xLog: true, yLog: true,
            xMin: A_LO, xMax: A_HI, yMin: mLo, yMax: mHi,
            series: [{ label: 'm_cat = target·m_ton·10^6/(M_NH3·activity)', points: catPts, color: '#0e7490' }],
            markers: [{ x: p.activity, y: m_cat, label: 'this plant' }]
          }
        ]
      };
    },
    observations: [
      'At the default settings the enzyme route costs about 238 kJ per mol NH3 against about 511 kJ for the factory, a ratio of about 2.1. The plant pays roughly half the energy of the industrial route, but only because it makes the ATP on site from sunlight.',
      'Raising n_ATP from 8 to 16 doubles E_Nase and doubles the proton debt from 80 to 160 H+ per mol NH3, while the Haber–Bosch line does not move at all. The ATP demand per ammonia is what erodes the advantage of the enzyme.',
      'The enzyme curve rises with temperature and the factory curve is flat, so the two cross once. At the defaults that is at about 640 K: push the temperature slider past the crossover and the marker for the plant jumps to the far side of the factory line and the ratio falls below 1.',
      'Halving q_ATP halves the enzyme bill and pushes the crossover temperature up to about 1280 K. The price of photosynthetic ATP, not the chemistry of N2 fixation, decides the comparison.',
      'Raising the target from 1 to 10 ton NH3/h multiplies the nitrogenase mass tenfold (about 2 tonnes to about 20 tonnes) but leaves every energy number unchanged. Throughput sets the catalyst inventory, not the cost per mole.',
      'Catalyst mass falls as 1/activity, so on the log–log plot the curve is a straight line of slope −1: a tenfold better nitrogenase needs a tenth of the mass.'
    ],
    conclusions: [
      'Biological nitrogen fixation is energetically competitive with Haber–Bosch because the ATP is made in-house from light. This is a comparison of two ways of delivering ammonia to a plant, not of two catalysts.',
      'The ATP bill sets the limit on the enzyme route: every extra ATP per NH3 costs both free energy through E_Nase and proton debt through H per NH3, which the ATP synthase has to move.',
      'The Haber–Bosch figure of about 511 kJ per mol NH3 is a plant-equivalent cost that already includes fossil hydrogen, heat and compression. The enzyme route buys none of these: it harvests light and uses a catalyst.',
      'Scale, not thermodynamics, is the handicap of biological fixation: about 2 tonnes of nitrogenase for every ton of ammonia per hour, which is why the enzyme lives in specialised nodules and not in the world ammonia market.',
      'The crossover temperature shows how sharply the comparison depends on the price of ATP. In the biological range of temperatures the enzyme route always wins on this accounting, and it could only lose if the plant had to make ATP at a temperature no plant survives.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
