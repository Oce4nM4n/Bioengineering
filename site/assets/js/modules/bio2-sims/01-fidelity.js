/* 01-fidelity.js — how specific is the ribosome, and what does each proof-reading check-point buy in accuracy? */
(function (root) {
  'use strict';
  var BIO = root.BIO;
  var KB = 8.617e-5;      /* Boltzmann constant, eV/K */
  var EV_KJ = 96.485;     /* 1 eV per particle = 96.485 kJ/mol */

  function errEq(dG, T) { return 1 / (1 + Math.exp(dG / (KB * T))); }

  function perTen(D) {
    var n = Math.log10(D);
    if (!isFinite(n) || n < 0.5) return 'about one wrong residue in every ' + Math.max(1, Math.round(1 / D)) + ' residues';
    return 'one wrong residue per 10^' + Math.round(n) + ' residues';
  }

  BIO.sims.register({
    id: 'proofreading-fidelity',
    name: 'Proof-reading fidelity explorer',
    topic: 'Translation and proof-reading',
    topicIds: ['translation-proofreading'],
    description: 'How specific is the ribosome really? Set the energy gap of the A site and the rates of the GTP-hydrolysis check-points and watch the error rate per amino acid added. The equilibrium curve shows what binding energy alone buys; the flat kinetic curve shows what the proof-reading steps buy, and which of the two actually sets the error rate.',
    model:
      '<p><b>Thermodynamic selection.</b> The correct aminoacyl-tRNA binds with an energy advantage \\(\\Delta G = \\varepsilon_{\\mathrm{correct}} - \\varepsilon_{\\mathrm{incorrect}}\\). At temperature \\(T\\) the ratio of correct to incorrect binding is \\(\\frac{P_{\\mathrm{correct}}}{P_{\\mathrm{incorrect}}} = \\exp(\\Delta G/(k_B T))\\), so the equilibrium error rate is \\(P_{\\mathrm{err,eq}} = 1/(1 + \\exp(\\Delta G/(k_B T)))\\) with \\(k_B = 8.617\\times10^{-5}\\ \\mathrm{eV/K}\\). One \\(k_B T\\) buys only a factor \\(e \\approx 2.7\\) in discrimination.</p>' +
      '<p><b>Kinetic proof-reading.</b> Wrong aminoacyl-tRNAs can also bind; what removes them is the sequence of GTP hydrolysis check-points. A wrong residue that reaches the committing step is normally rejected and released (\\(k_{\\mathrm{off}}\\)), and a second hydrolysis (\\(k_{\\mathrm{c}}\\)) offers another chance to reject it, competing with productive catalysis (\\(k_{\\mathrm{cat}}\\)). The probability that a wrong residue survives is \\(P_{\\mathrm{err}} = \\frac{k_{\\mathrm{off}}}{k_{\\mathrm{pep}}}\\frac{k_{\\mathrm{c}}}{k_{\\mathrm{cat}}}\\), so \\(D = 1/P_{\\mathrm{err}} = \\frac{k_{\\mathrm{pep}}}{k_{\\mathrm{off}}}\\frac{k_{\\mathrm{cat}}}{k_{\\mathrm{c}}}\\): each check-point multiplies the discrimination of the one before it.</p>' +
      '<p><b>Together.</b> The error rate the ribosome actually pays is the worse of the two, \\(\\max(P_{\\mathrm{err,eq}}, P_{\\mathrm{err}})\\), since a ribosome cannot be more accurate than its weakest step. Discrimination is quoted as one wrong residue per \\(10^n\\) residues. Assumptions: constant rates, independent steps, check-points given relative to \\(k_{\\mathrm{cat}}\\), so \\(k_{\\mathrm{cat}}\\) sets the speed (time per residue) but not the fidelity.</p>',
    params: [
      { id: 'dG', label: 'Energy gap, correct vs incorrect', symbol: 'ΔG', min: 0, max: 0.2, step: 0.001, value: 0.1, unit: 'eV', description: 'How much better the correct aminoacyl-tRNA fits the A site. The slide uses 0.1 eV, and 0.0001 eV for a site that barely distinguishes the two amino acids.' },
      { id: 'T', label: 'Absolute temperature', symbol: 'T', min: 200, max: 500, step: 1, value: 298, unit: 'K', description: 'Sets the thermal energy k_B T. Cooling sharpens thermodynamic selection but leaves the kinetic check-points untouched.' },
      { id: 'logPep', label: 'Committing step k_pep/k_cat', symbol: 'log₁₀(k_pep/k_cat)', min: -1, max: 4, step: 0.05, value: 2, unit: '1', description: 'How strongly the ribosome commits to the bound tRNA. The slider is log₁₀, so 2 is the slide value 10² = 100.' },
      { id: 'logOff', label: 'Escape step k_off/k_cat', symbol: 'log₁₀(k_off/k_cat)', min: -10, max: -1, step: 0.05, value: -6, unit: '1', description: 'How fast a wrong tRNA is rejected and let go. The slide value is 10⁻⁶; a large ratio lets wrong tRNA escape and costs accuracy.' },
      { id: 'logC', label: 'Second hydrolysis k_c/k_cat', symbol: 'log₁₀(k_c/k_cat)', min: -8, max: -1, step: 0.05, value: -4, unit: '1', description: 'The second GTP hydrolysis check-point. The slide value is 10⁻⁴; every factor of 10 here adds one order of magnitude to D.' },
      { id: 'kCat', label: 'Catalytic rate', symbol: 'k_cat', min: 1, max: 1000, step: 1, value: 100, unit: 's⁻¹', description: 'How fast one residue is added. It scales k_pep, k_off and k_c with it, so it sets the speed of the cycle but leaves every error rate untouched.' }
    ],
    compute: function (p) {
      var kBT = KB * p.T;
      var pep = Math.pow(10, p.logPep);   /* k_pep / k_cat */
      var off = Math.pow(10, p.logOff);   /* k_off / k_cat */
      var cc = Math.pow(10, p.logC);      /* k_c   / k_cat */
      var kCat = p.kCat;

      var dEq = Math.exp(p.dG / kBT);     /* P_correct / P_incorrect */
      var pEq = 1 / (1 + dEq);
      var D1 = pep / off;
      var D2 = 1 / cc;
      var D = D1 * D2;
      var pKin = 1 / D;
      var paid = Math.max(pEq, pKin);
      var kPep = kCat * pep, kOff = kCat * off, kC = kCat * cc;

      var xLo = 1e-4, xHi = 0.3, N = 130;
      var eqErrPts = [], eqDiscPts = [], kinErrPts = [], kinDiscPts = [], d1Pts = [], d2Pts = [];
      for (var i = 0; i <= N; i++) {
        var x = xLo * Math.pow(xHi / xLo, i / N);
        eqErrPts.push([x, errEq(x, p.T)]);
        eqDiscPts.push([x, Math.exp(x / kBT)]);
        kinErrPts.push([x, pKin]);
        kinDiscPts.push([x, D]);
        d1Pts.push([x, D1]);
        d2Pts.push([x, D2]);
      }

      return {
        scalars: [
          { label: 'Equilibrium error rate', value: pEq * 100, unit: '%', formula: 'P_err,eq = 1/(1 + exp(ΔG/k_B T))', note: 'from thermodynamic selection alone' },
          { label: 'Equilibrium discrimination', value: dEq, unit: '1', formula: 'P_correct/P_incorrect = exp(ΔG/k_B T)', note: (Math.round(dEq * 1000) / 1000) + ' : 1 in favour of the correct amino acid' },
          { label: 'Kinetic error rate', value: pKin * 100, unit: '%', formula: 'P_err = (k_off/k_pep)·(k_c/k_cat)', note: 'from the check-points alone' },
          { label: 'Overall discrimination D', value: D, unit: '1', formula: 'D = 1/P_err = (k_pep/k_off)·(k_cat/k_c)', note: perTen(D) },
          { label: 'First check-point D1', value: D1, unit: '1', formula: 'D1 = k_pep/k_off', note: perTen(D1) },
          { label: 'Second check-point D2', value: D2, unit: '1', formula: 'D2 = k_cat/k_c', note: perTen(D2) },
          { label: 'Error rate actually paid', value: paid * 100, unit: '%', formula: 'max(P_err,eq , P_err)', note: 'the worse of the two mechanisms' },
          { label: 'Molar energy gap', value: p.dG * EV_KJ, unit: 'kJ', formula: 'ΔG = 96.485 · ΔG[eV]  (kJ/mol)' },
          { label: 'Time per residue added', value: 1 / kCat, unit: 's', formula: 't = 1/k_cat' },
          { label: 'Time in the committing step', value: 1 / kPep, unit: 's', formula: 't_pep = 1/k_pep' }
        ],
        plots: [
          {
            title: 'Error rate per amino acid: equilibrium selection vs kinetic proof-reading',
            xLabel: 'Energy gap ΔG (eV)',
            yLabel: 'Error rate per amino acid (P_err)',
            xLog: true,
            yLog: true,
            xMin: 1e-4,
            xMax: 0.3,
            series: [
              { label: 'Equilibrium only: 1/(1 + e^(ΔG/k_B T))', points: eqErrPts, color: '#d97706' },
              { label: 'Kinetic proof-reading only: (k_off/k_pep)(k_c/k_cat)', points: kinErrPts, color: '#0e7490' }
            ],
            markers: [
              { x: 0.1, y: errEq(0.1, p.T), label: (Math.round(errEq(0.1, p.T) * 1000) / 10) + ' % wrong' },
              { x: 0.0001, y: errEq(0.0001, p.T), label: (Math.round(errEq(0.0001, p.T) * 1000) / 10) + ' % wrong' }
            ],
            refLines: [
              { x: 0.1, label: 'ΔG = 0.1 eV', color: '#94a3b8' },
              { x: 0.0001, label: 'ΔG = 0.0001 eV', color: '#94a3b8' }
            ]
          },
          {
            title: 'Discrimination: every check-point multiplies the accuracy',
            xLabel: 'Energy gap ΔG (eV)',
            yLabel: 'Discrimination D (one wrong residue per 10^n residues)',
            xLog: true,
            yLog: true,
            xMin: 1e-4,
            xMax: 0.3,
            series: [
              { label: 'Equilibrium: D_eq = e^(ΔG/k_B T)', points: eqDiscPts, color: '#d97706' },
              { label: 'Kinetic total: D = D1·D2', points: kinDiscPts, color: '#0e7490' },
              { label: 'First check-point only: D1 = k_pep/k_off', points: d1Pts, color: '#64748b', dash: '5 4' },
              { label: 'Second check-point only: D2 = k_cat/k_c', points: d2Pts, color: '#16a34a', dash: '5 4' }
            ],
            markers: [
              { x: 0.1, y: Math.exp(0.1 / kBT), label: (Math.round(Math.exp(0.1 / kBT) * 1000) / 1000) + ' : 1' },
              { x: 0.0001, y: Math.exp(0.0001 / kBT), label: (Math.round(Math.exp(0.0001 / kBT) * 1000) / 1000) + ' : 1' }
            ],
            refLines: [
              { x: 0.1, label: 'ΔG = 0.1 eV', color: '#94a3b8' },
              { x: 0.0001, label: 'ΔG = 0.0001 eV', color: '#94a3b8' }
            ]
          },
          {
            title: 'How long each step of the cycle takes',
            xLabel: 'Step (1 committing, 2 escape of wrong tRNA, 3 second hydrolysis, 4 one full cycle)',
            yLabel: 'Time per event (s)',
            yLog: true,
            xMin: 0.5,
            xMax: 4.5,
            series: [
              { label: 'Time per step at k_cat = ' + kCat + ' s⁻¹', points: [[1, 1 / kPep], [2, 1 / kOff], [3, 1 / kC], [4, 1 / kCat]], color: '#0e7490' }
            ]
          }
        ]
      };
    },
    observations: [
      'The equilibrium curve is a straight line on log axes with slope 1/(k_B T): at 298 K every extra 0.059 eV buys one more factor of 10. Even the generous slide value of 0.1 eV only reaches 49 : 1, i.e. about 2 % of the amino acids wrong — hopeless on its own.',
      'At 0.0001 eV the energy gap is gone: the discrimination is 1.004 : 1 and half of all residues would be wrong. Thermodynamic selection cannot rescue a ribosome whose binding site does not distinguish the two amino acids.',
      'The kinetic line is flat: it does not care about ΔG or T at all. With the slide values k_pep/k_cat = 10², k_off/k_cat = 10⁻⁶, k_c/k_cat = 10⁻⁴ it sits at P_err = 10⁻¹², ten orders of magnitude below the equilibrium line at 0.1 eV.',
      'Every check-point multiplies, so every factor of 10 in k_off/k_pep or k_c/k_cat adds one order of magnitude to D = D1·D2. Raising k_off from 10⁻⁶ to 10⁻⁵ (a wrong tRNA escaping ten times faster) costs eight orders of magnitude of accuracy.',
      'k_cat only moves the clocks — time per residue and time per step — never the error rates: a slower ribosome is not a more accurate one. Cooling from 298 K to 200 K sharpens the equilibrium curve by only about 1.5-fold, because k_B T changes little.'
    ],
    conclusions: [
      'Thermodynamic discrimination alone cannot make a ribosome accurate: even 0.1 eV of extra binding energy leaves ~2 errors per 100 residues, so a 300-residue protein would be riddled with mistakes. Proof-reading check-points, not binding energy, are what make translation accurate.',
      'Each check-point is a multiplicative gain in discrimination — 10⁸ from the committing/escape step and 10⁴ from the second hydrolysis give D = 10¹², one wrong residue per trillion. Accuracy is bought by adding kinetic steps, each with a fixed cost in speed.',
      'The ribosome needs both mechanisms, and is only as good as its weakest link: the energy gap gives the initial bias, the check-points do the fine screening, and if k_off becomes comparable to k_pep the kinetic discrimination collapses to 1 : 1 and only the equilibrium error rate is left.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
