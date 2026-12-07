/* BIO1 calculators.
 *
 * Format: a plain browser script that assumes a global BIO.
 * The build evaluates this file in a sandbox with the same globals, so the
 * calculators can be listed and checked before the site is written.
 *
 * CONVENTION: every value here — variable inputs, constants and the `inputs`
 * of each example — is in the variable's CANONICAL unit, which is the unit
 * the equations are written in.  The user interface converts to the display
 * unit for you, so the numbers below are always the physics.
 */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-diffusion-time',
    name: 'Diffusion time over a distance',
    topic: 'Diffusion',
    topicIds: ['diffusion'],
    description:
      'How long a molecule needs to diffuse a given distance. The relation t ≈ x²/(2D) is the one used in the BIO1 exercise sheet; it is an order-of-magnitude estimate, not a solution of the diffusion equation.',
    variables: {
      x: { label: 'Distance to diffuse', unit: 'm', display: 'µm', symbol: 'x', desc: 'The distance the molecule has to travel.' },
      D: { label: 'Diffusion coefficient', unit: 'm²/s', display: 'µm²/s', symbol: 'D', desc: 'How fast the molecule random-walks.' },
      t: { label: 'Diffusion time', unit: 's', display: 's', symbol: 't', desc: 'Typical time for the molecule to cover the distance.' }
    },
    constants: {},
    equations: [
      { expr: 't = x^2/(2*D)', label: 'Diffusion time', note: 't ≈ x²/(2D) as given in the exercise sheet.' }
    ],
    defaultTarget: 't',
    examples: [
      {
        title: 'Neurotransmitter across a synaptic cleft (20 nm)',
        inputs: { x: 2e-8, D: 1e-9 },
        target: 't',
        note: 'D = 10⁻⁹ m²/s for a small neurotransmitter.'
      },
      {
        title: 'Neurotransmitter across a whole nerve cell (100 µm)',
        inputs: { x: 1e-4, D: 1e-9 },
        target: 't',
        note: 'The same molecule, 5000× the distance — and 25 million× the time.'
      }
    ],
    notes:
      '<p><strong>Why the square?</strong> A molecule random-walks, so after time <em>t</em> its typical displacement is roughly \\(\\sqrt{2Dt}\\). Inverting that gives \\(t \\approx x^2/(2D)\\). This is why diffusion times scale with the <em>square</em> of the distance: doubling the distance costs four times as long.</p><p><strong>Check the arithmetic:</strong> for \\(x = 20\\) nm and \\(D = 10^{-9}\\) m²/s the answer is about \\(2 \\times 10^{-7}\\) s, i.e. 0.2 µs. For \\(x = 100\\) µm it is about 5 s. The factor of 5000 in distance becomes a factor of 25 million in time — which is exactly why neurons use axons instead of waiting for molecules to travel.</p><p><strong>Limitation:</strong> this is a scaling estimate. It ignores that diffusion is fast at short distances because the molecule only needs to move one way rather than diffusively, and it assumes the medium is uniform and unbounded.</p>'
  });

  BIO.calculators.register({
    id: 'bio1-membrane-capacitor',
    name: 'The cell membrane as a capacitor',
    topic: 'Electrostatics',
    topicIds: ['electrostatics'],
    description:
      'The membrane stores charge separation as electric potential. Enter the cell size and the membrane properties and work out the capacitance, the stored charge, the stored energy and how many excess ions that charge represents.',
    variables: {
      dcell: { label: 'Cell diameter', unit: 'm', display: 'µm', symbol: 'd', desc: 'Diameter of the spherical cell.' },
      dm: { label: 'Membrane thickness', unit: 'm', display: 'nm', symbol: 'dₘ', desc: 'Thickness of the lipid bilayer, the insulator.' },
      epsr: { label: 'Relative permittivity', unit: '', symbol: 'εᵣ', desc: 'Dielectric constant of the bilayer (about 5).' },
      V: { label: 'Membrane potential', unit: 'V', display: 'mV', symbol: 'V', desc: 'Voltage across the membrane.' },
      A: { label: 'Membrane area', unit: 'm²', display: 'µm²', symbol: 'A', desc: 'Surface area of the spherical cell.' },
      Cc: { label: 'Capacitance', unit: 'F', display: 'pF', symbol: 'C', desc: 'How much charge the membrane holds per volt.' },
      Q: { label: 'Stored charge', unit: 'C', display: 'fC', symbol: 'Q', desc: 'Charge on each face of the membrane.' },
      E: { label: 'Stored energy', unit: 'J', display: 'fJ', symbol: 'E', desc: 'Energy stored in the charge separation.' },
      N: { label: 'Excess negative charges', unit: 'molecules', symbol: 'N', desc: 'How many excess ions sit on the inner membrane surface.' }
    },
    constants: {
      eps0: 8.8541878128e-12,
      e: 1.602176634e-19,
      pi: Math.PI
    },
    equations: [
      { expr: 'A = pi*dcell^2', label: 'Cell surface area' },
      { expr: 'Cc = eps0*epsr*A/dm', label: 'Capacitance', note: 'C = ε₀ εᵣ A / d' },
      { expr: 'Q = Cc*V', label: 'Charge on the plates' },
      { expr: 'E = Q*V/2', label: 'Energy stored in the charge separation' },
      { expr: 'N = Q/e', label: 'Number of excess charges' }
    ],
    defaultTarget: 'N',
    examples: [
      {
        title: 'Exercise 1b — a 10 µm cell at −70 mV',
        inputs: { dcell: 1e-5, dm: 5e-9, epsr: 5, V: -0.07 },
        target: 'N',
        note: 'All the values from BIO1 exercise 1b.'
      }
    ],
    notes:
      '<p>The membrane is treated as a parallel-plate capacitor: the inner and outer membrane surfaces are the plates, the lipid bilayer is the insulator, and the charge separation across it produces the resting potential.</p><p><strong>Answer for the exercise values</strong> (10 µm cell, 5 nm bilayer, εᵣ = 5, −70 mV): \\(A \\approx 3.14 \\times 10^{-10}\\) m², \\(C \\approx 2.78\\) pF, \\(|Q| \\approx 195\\) fC, \\(|E| \\approx 6.8\\) fJ, and roughly \\(1.2 \\times 10^6\\) excess negative charges on the inner surface.</p><p><strong>Why this is remarkable:</strong> compare that last number with the roughly \\(4.7 \\times 10^{10}\\) potassium ions in the same cell. The membrane potential is stored on a surface layer that is only a few ions thick — the vast majority of the cell\'s ions are electrically neutral, and each excess charge is spread over about \\(4 \\times 10^4\\) potassium ions.</p><p><strong>Limitation:</strong> a real membrane is a curved, non-uniform dielectric with pores and ion channels, so this is a first-order model. But the order of magnitude is the point.</p>'
  });

  BIO.calculators.register({
    id: 'bio1-osmotic-pressure',
    name: 'Osmotic pressure of a solution',
    topic: 'Osmosis',
    topicIds: ['osmosis'],
    description:
      'The osmotic pressure Π = cRT of an ideal solution, with the van ’t Hoff factor to account for a salt that dissociates into two ions.',
    variables: {
      c: { label: 'Solute concentration', unit: 'mol/m³', display: 'mol/L', symbol: 'c', desc: 'Concentration of the solute in formula units, before dissociation.' },
      T: { label: 'Absolute temperature', unit: 'K', display: 'K', symbol: 'T', desc: 'Temperature in kelvin.' },
      Pi: { label: 'Osmotic pressure', unit: 'Pa', display: 'MPa', symbol: 'Π', desc: 'Pressure needed to stop osmosis.' },
      i: { label: 'Van ’t Hoff factor', unit: '', symbol: 'i', desc: 'Number of particles each formula unit produces. NaCl gives 2.' }
    },
    constants: { R: 8.314 },
    equations: [
      { expr: 'Pi = i*c*R*T', label: 'Osmotic pressure', note: 'Π = cRT, generalised for dissociating solutes.' }
    ],
    defaultTarget: 'Pi',
    examples: [
      {
        title: 'Saturated NaCl brine (exercise 3a)',
        inputs: { c: 5409.4, T: 298.15, i: 2 },
        target: 'Pi',
        note: 'A 26.3 % w/w NaCl solution with density 1.202 kg/L contains about 5.4 mol/L of NaCl, i.e. 10.8 mol/L of particles.'
      }
    ],
    notes:
      '<p>Be careful with <strong>two separate factors of 2</strong>. The exercise sheet gives 26.3 % NaCl by weight with density 1.202 kg/L: one litre of brine has mass 1.202 kg, of which 26.3 % is NaCl, i.e. 0.316 kg → \\(0.316/0.05844 \\approx 5.4\\) mol of NaCl per litre. Each NaCl then gives <em>two</em> ions, so the particle concentration is about 10.8 mol/L = \\(1.08 \\times 10^4\\) mol/m³. Substituting gives \\(\\Pi \\approx 2.68 \\times 10^7\\) Pa, i.e. about 27 MPa — roughly 265 atmospheres.</p><p><strong>Why it matters:</strong> an organism living in that brine must keep its internal water from flowing out. Strategies include pumping ions out, accumulating compatible solutes such as glycine betaine, and — in some organisms — a cell wall that resists the mechanical pressure.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
