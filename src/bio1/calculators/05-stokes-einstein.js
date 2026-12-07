/* BIO1 — Stokes–Einstein diffusion coefficient of a spherical particle in a fluid. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'stokes-einstein',
    name: 'Stokes–Einstein diffusion coefficient',
    topic: 'Diffusion',
    topicIds: ['diffusion'],
    description:
      'Computes the diffusion coefficient of a spherical particle in a fluid from the thermal energy divided by the viscous drag, and works out the particle radius from a measured diffusion coefficient. Useful for proteins, cells or any sphere diffusing in water.',
    variables: {
      D: { label: 'Diffusion coefficient', unit: 'm²/s', display: 'um²/s', symbol: 'D', desc: 'How fast the particle spreads; mean-square spread grows as 2Dt.', positive: true },
      k_B: { label: 'Boltzmann constant', unit: 'J/K', display: 'J/K', symbol: 'k_B', desc: 'Boltzmann constant, 1.380649 × 10⁻²³ J/K, converting kelvin into thermal energy per particle.', positive: true, min: 0 },
      T: { label: 'Absolute temperature', unit: 'K', display: 'K', symbol: 'T', desc: 'Temperature on the kelvin scale; 25 °C enters as 298 K.', positive: true },
      eta: { label: 'Dynamic viscosity of the fluid', unit: 'Pa·s', display: 'mPa·s', symbol: '\\eta', desc: 'Internal friction of the fluid; water ≈ 1.0 mPa·s at room temperature, larger eta slows diffusion.', positive: true },
      r: { label: 'Radius of the particle', unit: 'm', display: 'nm', symbol: 'r', desc: 'Particle radius, not diameter; D is inversely proportional to r.', positive: true },
      pi: { label: 'Circle constant pi', unit: '', display: '', symbol: '\\pi', desc: 'The circle constant 3.14159… from Stokes\' drag law.' }
    },
    constants: {
      k_B: 1.380649e-23,
      pi: 3.141592653589793
    },
    equations: [
      { expr: 'D = k_B*T/(6*pi*eta*r)', label: 'Stokes–Einstein diffusion coefficient', note: 'D = k_B T / (6πηr): thermal energy over Stokes drag.' },
      { expr: 'D = k_B*T/f', label: 'Einstein form with friction f', note: 'D = k_B T / f with the Stokes friction f = 6πηr.' },
      { expr: 'f = 6*pi*eta*r', label: 'Stokes friction coefficient', note: 'f = 6πηr, the drag on a sphere moving slowly through a viscous fluid.' },
      { expr: 'r = k_B*T/(6*pi*eta*D)', label: 'Particle radius from a measured D', note: 'Invert Stokes–Einstein to get r from D.' }
    ],
    defaultTarget: 'D',
    examples: [
      {
        title: 'Protein of radius 2 nm diffusing in water at 25 °C',
        inputs: { r: 2e-9, T: 298, eta: 1e-3 },
        target: 'D',
        note: 'D ≈ 1.1 × 10⁻¹⁰ m²/s = 0.11 µm²/s, so the protein needs roughly 2 µs to cross a 20 nm cleft and about 46 s to cross a 100 µm cell.'
      },
      {
        title: 'Radius from a measured diffusion coefficient',
        inputs: { D: 1.1e-10, T: 298, eta: 1e-3 },
        target: 'r',
        note: 'A protein with D = 1.1 × 10⁻¹⁰ m²/s in water at 25 °C has a radius of about 2 nm.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> A sphere moving slowly through a viscous fluid feels the Stokes drag \\(f = 6\\pi\\eta r\\). Einstein\'s relation \\(D = k_B T/f\\) turns that drag into a diffusion coefficient: thermal energy \\(k_B T\\) jostles the particle, the drag resists it, and the result is \\(D = k_B T/(6\\pi\\eta r)\\). The particle does its diffusive wandering at temperature \\(T\\), so \\(k_B T\\) is the thermal energy per particle (about \\(4.1 \\times 10^{-21}\\) J at 298 K).</p><p><strong>Consequences.</strong> Because \\(D \\propto T/(\\eta r)\\): doubling the particle radius halves \\(D\\) and doubles the crossing time; doubling the viscosity halves \\(D\\); raising the temperature raises \\(D\\\) linearly in kelvin. So a protein ten times bigger diffuses ten times slower and takes ten times longer to cover a given distance, while water at 37 °C diffuses somewhat faster than at 25 °C.</p><p><strong>Where it stops being true.</strong> The Stokes regime needs a rigid sphere much larger than the solvent molecules and a continuum fluid with no slip at the surface. It fails for very small molecules (comparable to the solvent), for non-spherical proteins, for crowded cytoplasm where the effective viscosity is much higher than water, and once interactions between particles matter (non-ideal solutions).</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
