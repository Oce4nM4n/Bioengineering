/* BIO1 — Turgor pressure from the van 't Hoff law: Π = i·c·R·T for the inside–outside particle difference. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-turgor-pressure',
    name: 'Turgor pressure calculator',
    topic: 'Osmosis',
    topicIds: ['osmosis'],
    description:
      'Computes the turgor pressure of a walled cell: the wall pushes back with a pressure equal to the osmotic pressure difference across the membrane, Π_turgor = i·(c_in − c_out)·R·T. Use it for exam C9 / ex-i09: calculate the turgor pressure of a plant cell in a hypotonic medium.',
    variables: {
      c_in: { label: 'Internal particle concentration', unit: 'mol/m³', display: 'mM', symbol: 'c_in', desc: 'Concentration of non-permeant dissolved particles inside the cell (1 mM = 1 mol/m³ = 1 mmol/L).', positive: true },
      c_out: { label: 'External particle concentration', unit: 'mol/m³', display: 'mM', symbol: 'c_out', desc: 'Concentration of dissolved particles in the surrounding medium (1 mM = 1 mol/m³ = 1 mmol/L).', positive: true },
      T: { label: 'Absolute temperature', unit: 'K', display: 'K', symbol: 'T', desc: 'Temperature in kelvin; 25 °C enters as 298 K.', positive: true },
      i: { label: 'Van ’t Hoff factor', unit: '', symbol: 'i', desc: 'Number of particles each dissolved formula unit produces; 1 for non-dissociating solutes, 2 for NaCl.', positive: true, min: 1 },
      Pi_turgor: { label: 'Turgor pressure', unit: 'Pa', display: 'MPa', symbol: '\\Pi_{turgor}', desc: 'Pressure the cell wall exerts on the cell contents; equals the osmotic pressure difference at equilibrium.', positive: true }
    },
    constants: {
      R: 8.314
    },
    equations: [
      { expr: 'Pi_turgor = i*(c_in-c_out)*R*T', label: 'Turgor pressure (van ’t Hoff)', note: 'Π_turgor = i·(c_in − c_out)·R·T, the osmotic pressure difference the wall must oppose.' },
      { expr: 'Pi_turgor = i*c_in*R*T - i*c_out*R*T', label: 'Inside minus outside osmotic pressure', note: 'Π_turgor = Π_in − Π_out, each side from Π = i·c·R·T.' }
    ],
    defaultTarget: 'Pi_turgor',
    examples: [
      {
        title: 'Plant cell: 300 mmol/L inside, 250 mmol/L outside, 25 °C',
        inputs: { c_in: 300, c_out: 250, T: 298, i: 1 },
        target: 'Pi_turgor',
        note: 'Non-dissociating solutes (i = 1); turgor pressure = (300−250) × 8.314 × 298 ≈ 1.24 × 10⁵ Pa ≈ 1.2 atm.'
      },
      {
        title: 'Halophile cell in saturated brine: 5000 mmol/L inside, 10800 mmol/L outside, 25 °C',
        inputs: { c_in: 5000, c_out: 10800, T: 298, i: 1 },
        target: 'Pi_turgor',
        note: 'The external brine pulls harder, so turgor would be negative — the cell loses water and plasmolyses unless it matches the internal osmotic pressure.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> A walled plant cell in a hypotonic medium takes up water until the cell wall pushes back. At equilibrium the wall\'s reaction pressure — the turgor pressure — exactly balances the osmotic pressure difference across the membrane: \\(\\Pi_{turgor} = \\Pi_{in} - \\Pi_{out} = i(c_{in} - c_{out})RT\\). Each side uses the van ’t Hoff law \\(\\Pi = i c R T\\) with \\(c\\) counting dissolved particles and \\(i\\) the van ’t Hoff factor (1 for non-dissociating solutes, 2 for NaCl).</p><p><strong>Worked numbers.</strong> A cell with 300 mmol/L inside and 250 mmol/L outside at 25 °C (298 K), with non-dissociating solutes: \\(\\Pi_{turgor} = 1 \\times (300 - 250) \\times 8.314 \\times 298 \\approx 1.24 \\times 10^5\\) Pa, about 1.2 atm. That is the pressure that makes non-woody plant tissue stand up.</p><p><strong>Caveats.</strong> If the medium is hypertonic (c_out > c_in) the result is negative: water leaves, the vacuole shrinks, the membrane pulls away from the wall (plasmolysis) and turgor falls to zero. An animal cell has no wall, so nothing balances the osmotic influx — it swells and bursts instead of developing turgor pressure. T enters in kelvin and c in mol/m³ (1 mmol/L = 1 mol/m³).</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
