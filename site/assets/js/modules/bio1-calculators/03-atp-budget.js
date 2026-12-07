/* 03-atp-budget.js — what a day's food buys in ATP, and what a membrane charge is worth. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-atp-budget',
    name: 'ATP and charge-separation energy budget',
    topic: 'Energy and dissipation',
    topicIds: ['electrostatics', 'energy-and-dissipation'],
    description:
      'Turns a daily calorie intake into the ATP the body can build with it (moles, grams, molecules), and converts the energy in a membrane charge separation into the ATP molecules that charge could pay for.',
    variables: {
      intake: { label: 'Daily energy intake', unit: 'kcal', display: 'kcal', symbol: 'intake', desc: 'Food energy eaten per day.', min: 0, nonNegative: true },
      f_ATP: { label: 'Fraction spent on ATP', unit: '', display: '', symbol: 'f_ATP', desc: 'Share of the intake that ends up as ATP synthesis.', min: 0, max: 1 },
      E: { label: 'Energy routed to ATP per day', unit: 'kJ', display: 'kJ', symbol: 'E', desc: 'The ATP share of the intake, in kJ per day.', min: 0, nonNegative: true },
      dG_ATP: { label: 'Free energy per mole of ATP', unit: 'kJ', display: 'kJ', symbol: 'ΔG_ATP', desc: 'Per mole of ATP hydrolysed to ADP and phosphate (kJ per mol, about 30).', positive: true },
      n_ATP: { label: 'Moles of ATP per day', unit: 'mol', display: 'mol', symbol: 'n_ATP', desc: 'How much ATP the budget buys each day.', min: 0, nonNegative: true },
      m_ATP: { label: 'Mass of ATP per day', unit: 'g', display: 'kg', symbol: 'm_ATP', desc: 'Mass of ATP made each day.', min: 0, nonNegative: true },
      M_ATP: { label: 'Molar mass of ATP', unit: 'g/mol', display: 'g/mol', symbol: 'M_ATP', desc: 'Summed from the formula C10H16N5O13P3 (507.2 g/mol); type a value to override it.', positive: true },
      N_ATP: { label: 'ATP molecules per day', unit: 'molecules', display: 'molecules', symbol: 'N_ATP', desc: 'ATP molecules the daily energy budget buys.', min: 0, nonNegative: true },
      N_mem: { label: 'ATP molecules the membrane charge could pay for', unit: 'molecules', display: 'molecules', symbol: 'N_mem', desc: 'How many ATP molecules one membrane charge separation is worth. A different quantity from the molecules made per day: this one is what a single charged membrane could buy.', min: 0, nonNegative: true },
      E_mem: { label: 'Energy in the membrane charge separation', unit: 'J', display: 'fJ', symbol: 'E_mem', desc: 'Energy stored in the charge on the bilayer; divide by 1000 for kJ.', positive: true }
    },
    constants: {
      N_A: 6.022e23
    },
    equations: [
      { expr: 'E = intake*4.184*f_ATP', label: 'Energy routed to ATP', note: 'E = intake × 4.184 kJ/kcal × f_ATP' },
      { expr: 'n_ATP = E/dG_ATP', label: 'Moles of ATP per day', note: 'n = E/ΔG_ATP' },
      { expr: 'M_ATP = 10*12.011 + 16*1.008 + 5*14.007 + 13*15.999 + 3*30.974', label: 'Molar mass of ATP from its formula', note: 'C₁₀H₁₆N₅O₁₃P₃ → 507.2 g/mol' },
      { expr: 'm_ATP = n_ATP*M_ATP', label: 'Mass of ATP per day', note: 'm = n·M_ATP' },
      { expr: 'N_ATP = n_ATP*N_A', label: 'ATP molecules per day', note: 'N = n·N_A' },
      { expr: 'N_mem = E_mem/1000*N_A/dG_ATP', label: 'ATP molecules the membrane charge could pay for', note: 'N_mem = (E_mem/1000, J→kJ)·N_A/ΔG_ATP' },
      { expr: 'dG_ATP = E*N_A/N_ATP', label: 'Free energy per mole implied by the budget', note: 'ΔG_ATP = E·N_A/N_ATP' }
    ],
    defaultTarget: 'N_ATP',
    examples: [
      { title: '2000 kcal/day, half of it spent on ATP', inputs: { intake: 2000, f_ATP: 0.5, dG_ATP: 30 }, target: 'N_ATP', note: 'E = 4184 kJ/day → 139 mol ATP/day → 8.4e25 molecules/day. The same ATP weighs 7.1e4 g ≈ 70 kg, some 1400 times the 50 g ATP pool of a body.' },
      { title: 'What one charged membrane is worth in ATP', inputs: { E_mem: 6.8e-15, dG_ATP: 30 }, target: 'N_mem', note: 'E_mem = 6.8 fJ from a 10 µm cell at −70 mV (bio1-membrane-capacitor): 6.8e-18 kJ / 30 kJ per mol × 6.022e23 = 1.4e5 ATP molecules.' },
      { title: 'Mass of ATP that diet makes per day', inputs: { intake: 2000, f_ATP: 0.5, dG_ATP: 30 }, target: 'm_ATP', note: '139 mol × 507.2 g/mol = 7.1e4 g = 71 kg of ATP each day.' },
      { title: 'Which ΔG does that budget imply?', inputs: { intake: 2000, f_ATP: 0.5, N_ATP: 8.4e25 }, target: 'dG_ATP', note: 'Round trip: 4184 kJ/day spread over 8.4e25 molecules gives back 30 kJ per mol.' }
    ],
    notes:
      '<p><strong>Why the chain works.</strong> ATP is a currency, not a fuel: it is spent the moment it is made. Each mole carries about \\(\\Delta G\\) of free energy, so a budget of \\(E\\) kJ buys \\(n = E/\\Delta G\\) mol of ATP, \\(N = nN_A\\) molecules and \\(m = nM\\) grams. The molar mass is summed from the formula \\(\\mathrm{C}_{10}\\mathrm{H}_{16}\\mathrm{N}_{5}\\mathrm{O}_{13}\\mathrm{P}_{3}\\): \\(M = 507.2\\) g/mol. The membrane branch is the same bookkeeping for a battery: the bilayer charge stores \\(E_{\\mathrm{mem}}\\), which could pay for \\(E_{\\mathrm{mem}}/\\Delta G\\) mol of ATP — a different number from \\(N_{\\mathrm{ATP}}\\), because it is what one charged membrane is worth, not what a day of food buys.</p>' +
      '<p><strong>Check the arithmetic</strong> (2000 kcal/day, half to ATP, \\(\\Delta G = 30\\) kJ per mol): \\(E = 4184\\) kJ/day, \\(n = 139\\) mol/day, \\(m = 7.1 \\times 10^4\\) g \\(\\approx 70\\) kg/day, \\(N = 8.4 \\times 10^{25}\\) molecules/day. Seventy kilograms a day sounds absurd only because the body pool is about 50 g, so ATP must turn over roughly \\(1400\\) times a day — and it does. The membrane charge of one cell (6.8 fJ) buys \\(1.4 \\times 10^5\\) ATP molecules, one ATP being worth about \\(5 \times 10^{-20}\\) J: a resting potential is a poor energy source next to chemical fuel.</p>' +
      '<p><strong>Where the model stops being true.</strong> \\(\\Delta G_{\\mathrm{ATP}}\\) is not a constant: it follows the ATP/ADP ratio and pH, and hydrolysis (about \\(-30\\) kJ/mol) is not synthesis (about \\(+45\\) to \\(+60\\) kJ/mol). The fraction \\(f_{\\mathrm{ATP}}\\) is an accounting assumption, not a measurement. The membrane branch inherits the first-order capacitor model of <em>bio1-membrane-capacitor</em> — a flat bilayer, no channels, no leakage — and answers per cell, not per body.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
