/* 04-free-energy-budget.js — Gibbs free energy, entropy production and the heat a cell must dump to stay out of equilibrium. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-free-energy-budget',
    name: 'Gibbs free energy and entropy budget',
    topic: 'Energy and dissipation',
    topicIds: ['what-is-life', 'energy-and-dissipation'],
    description:
      'Decides whether a reaction runs on its own at a given temperature, and how much heat a cell must dump to stay out of equilibrium: ΔG and the entropy produced from ΔH, ΔS and T, or the cell-plus-surroundings budget checked against the second law.',
    variables: {
      dG: { label: 'Free energy change', unit: 'J', display: 'kJ', symbol: 'ΔG', desc: 'Per mole; < 0 is spontaneous.', min: -1e7, max: 1e7 },
      dH: { label: 'Enthalpy change', unit: 'J', display: 'kJ', symbol: 'ΔH', desc: 'Heat released (+) or absorbed (−).', min: -1e7, max: 1e7 },
      dS: { label: 'Reaction entropy change', unit: 'J/(mol·K)', display: 'J/(mol·K)', symbol: 'ΔS', desc: 'Reactants to products.', min: -1e5, max: 1e5 },
      T: { label: 'Temperature', unit: 'K', display: 'K', symbol: 'T', desc: 'Above 0 K.', positive: true, min: 0 },
      dS_universe: { label: 'Entropy produced', unit: 'J/(mol·K)', display: 'J/(mol·K)', symbol: 'ΔS_univ', desc: 'Reaction + surroundings: −ΔG/T.', min: -1e5, max: 1e5 },
      Q_diss: { label: 'Heat released at steady state', unit: 'J', display: 'kJ', symbol: 'Q_diss', desc: 'To the surroundings, per mole.', min: -1e7, max: 1e7 },
      dS_life: { label: 'Entropy change inside the cell', unit: 'J/(mol·K)', display: 'J/(mol·K)', symbol: 'ΔS_life', desc: 'Negative — the price of order.', min: -1e5, max: 1e5 },
      dS_total: { label: 'Total entropy change', unit: 'J/(mol·K)', display: 'J/(mol·K)', symbol: 'ΔS_tot', desc: 'Cell + surroundings; ≥ 0.', min: 0, max: 1e5 },
      Q_out: { label: 'Waste heat to the surroundings', unit: 'J', display: 'kJ', symbol: 'Q_out', desc: 'Dumped by the cell, per mole.', min: -1e7, max: 1e7 },
      T_env: { label: 'Surroundings temperature', unit: 'K', display: 'K', symbol: 'T_env', desc: 'Above 0 K.', positive: true, min: 0 },
      T_cross: { label: 'Crossover temperature', unit: 'K', display: 'K', symbol: 'T*', desc: 'Where ΔG changes sign: ΔH/ΔS.', positive: true, min: 0 },
      Q_min: { label: 'Minimum waste heat', unit: 'J', display: 'kJ', symbol: 'Q_min', desc: 'Least heat to dump: −T_env·ΔS_life.', min: -1e7, max: 1e7 }
    },
    constants: {},
    equations: [
      { expr: 'dG = dH - T*dS', label: 'Gibbs free energy', note: 'ΔG = ΔH − TΔS' },
      { expr: 'dS_universe = -dG/T', label: 'Entropy produced', note: 'ΔS_universe = −ΔG/T' },
      { expr: 'Q_diss = T*dS_universe', label: 'Heat released at steady state', note: 'Q_diss = T·ΔS_universe' },
      { expr: 'Q_diss = -dG', label: 'Heat released at steady state', note: 'Q_diss = −ΔG' },
      { expr: 'T = (dH - dG)/dS', label: 'Temperature of the reaction', note: 'T = (ΔH − ΔG)/ΔS' },
      { expr: 'T_cross = dH/dS', label: 'Crossover temperature', note: 'T* = ΔH/ΔS, where ΔG = 0' },
      { expr: 'dS_total = dS_life + Q_out/T_env', label: 'Total entropy change', note: 'ΔS_total = ΔS_life + Q_out/T_env ≥ 0' },
      { expr: 'Q_min = -T_env*dS_life', label: 'Minimum waste heat', note: 'Q_out ≥ Q_min = −T_env·ΔS_life' }
    ],
    defaultTarget: 'dG',
    examples: [
      {
        title: 'A reaction at 310 K and the heat budget of the cell that runs it',
        inputs: { dH: -120000, dS: -350, T: 310, dS_life: -250, T_env: 300, Q_out: 90000 },
        target: 'dG',
        note: 'ΔG = −11.5 kJ/mol: spontaneous at 310 K. The cell loses 250 J/(mol·K) and dumps 90 kJ/mol of heat, above the 75 kJ/mol the second law demands.'
      },
      {
        title: 'Entropy produced by the reaction',
        inputs: { dH: -120000, dS: -350, T: 310 },
        target: 'dS_universe',
        note: 'ΔS_universe = −ΔG/T = 11500/310 = +37.1 J/(mol·K): the surroundings gain more entropy than the reaction loses.'
      },
      {
        title: 'How much heat must the cell dump at steady state?',
        inputs: { dH: -120000, dS: -350, T: 310 },
        target: 'Q_diss',
        note: 'At steady state the cell must release |ΔG| = 11.5 kJ/mol as heat, or it accumulates free energy.'
      },
      {
        title: 'Crossover temperature — when does it stop working?',
        inputs: { dH: -120000, dS: -350 },
        target: 'T_cross',
        note: 'T* = ΔH/ΔS = 120000/350 = 343 K: above this temperature the reaction is no longer spontaneous.'
      },
      {
        title: 'Entropy budget of a cell that is becoming more ordered',
        inputs: { dS_life: -250, T_env: 300 },
        target: 'Q_min',
        note: 'Losing 250 J/(mol·K) of entropy forces at least 300×250 = 75 000 J/mol = 75 kJ/mol of waste heat.'
      },
      {
        title: 'Entropy budget with 90 kJ/mol of waste heat',
        inputs: { dS_life: -250, Q_out: 90000, T_env: 300 },
        target: 'dS_total',
        note: 'ΔS_total = −250 + 90 000/300 = +50 J/(mol·K): the second law is satisfied with room to spare.'
      }
    ],
    notes:
      '<p><strong>Spontaneity.</strong> A reaction runs on its own when \\(\\Delta G = \\Delta H - T\\Delta S \\lt 0\\): the \\(T\\Delta S\\) term is the price of the entropy it buys. The second law is untouched, because the free energy lost reappears as heat: \\(\\Delta S_{\\mathrm{universe}} = -\\Delta G/T \\ge 0\\).</p><p><strong>The arithmetic.</strong> \\(\\Delta H = -120\\,\\text{kJ/mol}\\), \\(\\Delta S = -350\\,\\text{J/(mol}\\cdot\\text{K)}\\), \\(T = 310\\,\\text{K}\\) give \\(\\Delta G = -120 + 310\\times0.350 = -11.5\\,\\text{kJ/mol}\\) and \\(\\Delta S_{\\mathrm{universe}} = 11500/310 = +37.1\\,\\text{J/(mol}\\cdot\\text{K)}\\); at steady state the cell must release \\(11.5\\,\\text{kJ/mol}\\) of heat, \\(Q_{\\mathrm{diss}} = T\\Delta S_{\\mathrm{universe}} = -\\Delta G\\). Above \\(T^* = \\Delta H/\\Delta S = 343\\,\\text{K}\\) it is no longer spontaneous.</p><p><strong>The entropy budget.</strong> Order inside a cell is bought with free energy, so the surroundings must gain that much entropy as heat: \\(Q_{\\mathrm{out}} \\ge -T_{\\mathrm{env}}\\Delta S_{\\mathrm{life}} = Q_{\\min}\\). With \\(\\Delta S_{\\mathrm{life}} = -250\\,\\text{J/(mol}\\cdot\\text{K)}\\) at \\(T_{\\mathrm{env}} = 300\\,\\text{K}\\) that is at least \\(75\\,\\text{kJ/mol}\\) of waste heat; dumping \\(90\\,\\text{kJ/mol}\\) leaves \\(\\Delta S_{\\mathrm{total}} = -250 + 90000/300 = +50\\,\\text{J/(mol}\\cdot\\text{K)}\\).</p><p><strong>Units and limits.</strong> Energies are per mole of reaction and entered in kJ, entropies in J/(mol·K); internally all of it is J, so a value whose unit does not match the field (kJ and J mixed by hand) or a temperature at or below 0 K is refused. A steady state is <em>not</em> a free-energy minimum: free energy flows in, heat flows out, and the cell stays organised without breaking any law.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
