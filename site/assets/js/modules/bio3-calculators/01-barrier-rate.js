/* BIO3 calculators — enzyme barrier and rate calculator. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'enzyme-barrier-rate',
    name: 'Enzyme barrier and rate calculator',
    topic: 'Enzyme catalysis',
    topicIds: ['enzyme-catalysis', 'module-orientation-and-take-homes'],
    description:
      'Turns activation free energies into rate constants and back: how many times faster the forward step of an enzyme reaction is than the reverse one, and how much barrier must be removed to buy a given speed-up. Useful for relating a measured rate ratio to a barrier difference in kJ/mol.',
    variables: {
      dG_dd_fwd: { label: 'Forward activation free energy', unit: 'kJ', display: 'kJ', symbol: 'ΔG‡fwd', desc: 'Barrier from the enzyme–substrate valley up to the transition state, forward direction (kJ/mol). Cannot be negative.', min: 0 },
      dG_dd_rev: { label: 'Reverse activation free energy', unit: 'kJ', display: 'kJ', symbol: 'ΔG‡rev', desc: 'Barrier from the same valley up to the transition state, reverse direction (kJ/mol). Cannot be negative.', min: 0 },
      RT: { label: 'Molar thermal energy R·T', unit: 'kJ', display: 'kJ', symbol: 'R·T', desc: 'R times the absolute temperature, i.e. thermal energy per mole (kJ/mol). 2.48 kJ/mol at 298 K.', positive: true, min: 0.01 },
      A: { label: 'Pre-exponential factor', unit: 'Hz', display: 'Hz', symbol: 'A', desc: 'Attempt frequency of the barrier crossing, in s⁻¹ (of order kBT/h ≈ 6×10¹² s⁻¹).', positive: true },
      k: { label: 'Forward rate constant', unit: 'Hz', display: 'Hz', symbol: 'k', desc: 'Rate constant of the forward step, in s⁻¹ (k_fwd).', positive: true },
      k_rev: { label: 'Reverse rate constant', unit: 'Hz', display: 'Hz', symbol: 'k_rev', desc: 'Rate constant of the reverse step, in s⁻¹.', positive: true },
      k_ratio: { label: 'Forward/reverse rate ratio', unit: '', symbol: 'k/k_rev', desc: 'How many times faster the forward step runs than the reverse one. Dimensionless.', positive: true },
      dDeltaG_dd: { label: 'Barrier difference ΔΔG‡', unit: 'kJ', display: 'kJ', symbol: 'ΔΔG‡', desc: 'ΔG‡rev − ΔG‡fwd in kJ/mol; negative means the forward barrier is the higher one.' },
      speedup: { label: 'Speed-up to buy', unit: '', symbol: 'k_fast/k', desc: 'Factor by which the forward step should become faster, e.g. 10 for a tenfold speed-up.', min: 1 },
      k_fast: { label: 'Rate constant after removing barrier', unit: 'Hz', display: 'Hz', symbol: 'k_fast', desc: 'Rate constant of the forward step once ΔE_a has been taken off the barrier, in s⁻¹.', positive: true },
      dE_a: { label: 'Barrier to remove', unit: 'kJ', display: 'kJ', symbol: 'ΔEₐ', desc: 'How much barrier (kJ/mol) must be taken off the forward step to buy the chosen speed-up.', min: 0 }
    },
    constants: {},
    equations: [
      { expr: 'k = A*exp(-dG_dd_fwd/RT)', label: 'Forward rate constant', note: 'k = A e^(−ΔG‡fwd/RT), transition-state theory.' },
      { expr: 'k_rev = A*exp(-dG_dd_rev/RT)', label: 'Reverse rate constant', note: 'k_rev = A e^(−ΔG‡rev/RT).' },
      { expr: 'k_ratio = exp((dG_dd_rev - dG_dd_fwd)/RT)', label: 'Forward/reverse rate ratio', note: 'k_fwd/k_rev = e^((ΔG‡rev − ΔG‡fwd)/RT).' },
      { expr: 'dDeltaG_dd = dG_dd_rev - dG_dd_fwd', label: 'Barrier difference', note: 'ΔΔG‡ = ΔG‡rev − ΔG‡fwd.' },
      { expr: 'dDeltaG_dd = RT*ln(k_ratio)', label: 'Barrier difference from the rate ratio', note: 'ΔΔG‡ = RT ln(k_fwd/k_rev).' },
      { expr: 'k_fast = A*exp(-(dG_dd_fwd - dE_a)/RT)', label: 'Rate constant after removing ΔEₐ', note: 'k_fast = A e^(−(ΔG‡fwd − ΔEₐ)/RT).' },
      { expr: 'speedup = k_fast/k', label: 'Speed-up bought by removing ΔEₐ', note: 'k_fast/k = e^(ΔEₐ/RT).' },
      { expr: 'dE_a = RT*ln(speedup)', label: 'Barrier to remove for a given speed-up', note: 'ΔEₐ = RT ln(k₂/k₁).' }
    ],
    defaultTarget: 'k_ratio',
    examples: [
      {
        title: 'Forward vs reverse step: 10 vs 25 kJ/mol at 298 K',
        inputs: { dG_dd_fwd: 10, dG_dd_rev: 25, RT: 2.5, A: 1e12, speedup: 10 },
        target: 'k_ratio',
        note: 'A 15 kJ/mol barrier difference: the forward step runs e⁶ ≈ 400 times faster. A tenfold speed-up would cost 5.8 kJ/mol of barrier.'
      },
      {
        title: 'A diffusion-limited enzyme step: 20 vs 26 kJ/mol',
        inputs: { dG_dd_fwd: 20, dG_dd_rev: 26, RT: 2.48, A: 1e8, speedup: 5 },
        target: 'dE_a',
        note: 'Barriers of 20 and 26 kJ/mol give an 11-fold forward preference. To make the forward step five times faster, take 4.0 kJ/mol off the barrier, dropping it to 16 kJ/mol.'
      }
    ],
    notes:
      '<p><strong>Why these formulas.</strong> Transition-state theory says a step runs at \\(k = A\\,e^{-\\Delta G^{\\ddagger}/RT}\\): the pre-exponential factor \\(A\\) (of order \\(k_BT/h \\approx 6 \\times 10^{12}\\) s⁻¹) times the Boltzmann factor for reaching the transition state from the enzyme–substrate complex. Subtract the forward and reverse versions of the same equation and \\(A\\) cancels: \\(k_{\\mathrm{fwd}}/k_{\\mathrm{rev}} = e^{\\Delta\\Delta G^{\\ddagger}/RT}\\). One barrier difference of \\(RT\\) is exactly a factor \\(e\\) in rate, \\(RT \\ln n\\) is the barrier difference worth an \\(n\\)-fold speed-up, and at 298 K \\(RT \\approx 2.48\\) kJ/mol, so every 5.7 kJ/mol of barrier is one factor of ten.</p><p><strong>Check the arithmetic</strong> (forward barrier 10, reverse 25 kJ/mol, \\(RT = 2.5\\) kJ/mol, \\(A = 10^{12}\\) s⁻¹): the barrier difference is \\(25 - 10 = 15\\) kJ/mol, so the forward step is \\(e^{15/2.5} = e^{6} \\approx 4.0 \\times 10^{2}\\) times faster. The rate constants are \\(k = 10^{12}e^{-4} \\approx 1.8 \\times 10^{10}\\) s⁻¹ and \\(k_{\\mathrm{rev}} = 10^{12}e^{-10} \\approx 4.5 \\times 10^{7}\\) s⁻¹, and their ratio is again 400. A tenfold speed-up costs \\(2.5 \\ln 10 \\approx 5.8\\) kJ/mol of barrier, taking the forward barrier from 10 down to 4.2 kJ/mol and raising \\(k\\) to \\(1.8 \\times 10^{10}\\) s⁻¹.</p><p><strong>Where it stops.</strong> The exponential assumes a single transition state and a temperature-independent \\(A\\); the true \\(A\\) varies with the pathway, the solvent and the temperature. The ratio formula needs the same \\(A\\) forward and reverse — microscopic reversibility — which holds for one step but breaks if the forward and reverse reactions pass through different transition states, or if the enzyme–substrate complex is not in equilibrium with the free enzyme. The barriers are free energies, so solvent, entropy and protein reorganization are already folded into them, but quantum tunnelling and heavy-atom effects are not. Finally \\(v = k[\\mathrm{ES}]\\) is a steady-state statement: at saturating substrate the observed turnover is \\(k_{\\mathrm{cat}}\\), and at low substrate it is limited by binding.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
