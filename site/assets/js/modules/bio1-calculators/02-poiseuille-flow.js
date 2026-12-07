/* 02-poiseuille-flow — Hagen-Poiseuille flow in a capillary: volume flow rate, mean speed and the Reynolds regime check. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-poiseuille-flow',
    name: 'Pressure-driven flow calculator (Hagen-Poiseuille)',
    topic: 'Capillarity and flow',
    topicIds: ['capillarity-and-flow'],
    description:
      'How fast a viscous fluid moves through a round tube of a given diameter under a given pressure drop. It returns the volume flow rate, the mean flow speed and the Reynolds number, so you can check that laminar Hagen-Poiseuille flow is the right model (exam Q3, BIO1-13).',
    variables: {
      Q: { label: 'Volume flow rate', unit: 'm³/s', display: 'm³/s', symbol: 'Q', desc: 'Volume of fluid passing the tube per second.', positive: true },
      v: { label: 'Mean flow speed (m/s)', unit: '', display: '', symbol: 'v', desc: 'Velocity of the fluid averaged over the cross-section, in m/s. The site unit table has no length-per-time unit, so this field carries a bare number: 2.3e-4 m/s = 0.23 mm/s.', positive: true },
      A: { label: 'Tube cross-section', unit: 'm²', display: 'µm²', symbol: 'A', desc: 'Cross-sectional area of the tube.', positive: true },
      dp: { label: 'Pressure drop along the tube', unit: 'Pa', display: 'mmHg', symbol: 'Δp', desc: 'Pressure difference between inlet and outlet.', nonNegative: true },
      d: { label: 'Tube inner diameter', unit: 'm', display: 'µm', symbol: 'd', desc: 'Inner diameter of the capillary.', positive: true, min: 1e-9 },
      l: { label: 'Tube length', unit: 'm', display: 'cm', symbol: 'l', desc: 'Length of tube the fluid travels through.', positive: true, min: 1e-9 },
      eta: { label: 'Dynamic viscosity', unit: 'Pa·s', display: 'mPa·s', symbol: 'η', desc: 'Resistance of the fluid to shearing. Water and blood are both about 1 mPa·s.', positive: true, min: 1e-6 },
      rho: { label: 'Fluid density (kg/m³)', unit: '', display: '', symbol: 'ρ', desc: 'Mass per unit volume of the fluid, in kg/m³. The site unit table has no density unit, so this field carries a bare number: blood is about 1060.', positive: true, min: 1 },
      Re: { label: 'Reynolds number', unit: '', display: '', symbol: 'Re', desc: 'Inertia divided by viscous forces. Hagen-Poiseuille needs Re below about 10; above that the formula is invalid.', positive: true }
    },
    constants: { pi: Math.PI },
    equations: [
      { expr: 'Q = pi*dp*d^4/(128*eta*l)', label: 'Volume flow rate (Poiseuille)', note: 'Q = π Δp d⁴/(128 η l)' },
      { expr: 'A = pi*(d/2)^2', label: 'Tube cross-section', note: 'A = π (d/2)²' },
      { expr: 'v = Q/A', label: 'Mean flow speed', note: 'v = Q/A = Δp d²/(32 η l), in m/s' },
      { expr: 'Re = rho*v*d/eta', label: 'Reynolds number', note: 'Re = ρ v d / η' },
      { expr: 'dp = 128*eta*l*Q/(pi*d^4)', label: 'Pressure drop', note: 'Δp = 128 η l Q/(π d⁴)' }
    ],
    defaultTarget: 'v',
    examples: [
      {
        title: 'Blood in a 5 µm capillary (BIO1-13)',
        inputs: { eta: 1e-3, rho: 1060, d: 5e-6, dp: 3000, l: 0.01 },
        target: 'v',
        note: 'Blood (η = 1 mPa·s, ρ = 1060 kg/m³) in a 5 µm capillary, 1 cm long, driven by a 3000 Pa (22.5 mmHg) drop: v = 0.23 mm/s.'
      },
      {
        title: 'Water in a 100 µm microchannel',
        inputs: { eta: 1e-3, rho: 1000, d: 1e-4, dp: 5000, l: 0.05 },
        target: 'v',
        note: 'Water (η = 1 mPa·s) in a 100 µm channel, 5 cm long, with a 5 kPa drop: v = 0.031 m/s = 31 mm/s and Re ≈ 3, still laminar.'
      },
      {
        title: 'A 1 mm tube at 2 kPa — where Poiseuille breaks down',
        inputs: { eta: 1e-3, rho: 1000, d: 1e-3, dp: 2000, l: 0.1 },
        target: 'Re',
        note: 'The same water in a 1 mm tube, 10 cm long, 2 kPa drop: Re ≈ 625, far above the limit for the laminar formula.'
      }
    ],
    notes:
      '<p><strong>Why this formula?</strong> A viscous fluid in a straight round tube flows in a parabolic profile: nothing moves at the wall, the speed peaks on the axis, and the average over the cross-section is half the centre value. Integrating that profile gives a flow rate proportional to the pressure drop and to the <em>fourth power</em> of the diameter: \\(Q = \\pi \\Delta p\\, d^4/(128\\,\\eta l)\\). Run backwards it gives the pressure needed to drive a given flow, \\(\\Delta p = 128\\,\\eta l Q/(\\pi d^4)\\), and dividing the flow by the area gives the mean speed \\(v = Q/A = \\Delta p\\, d^2/(32\\,\\eta l)\\).</p>' +
      '<p><strong>The arithmetic for the capillary.</strong> With \\(d = 5\\,\\mu m\\), \\(l = 1\\,cm\\), \\(\\Delta p = 3000\\) Pa and \\(\\eta = 10^{-3}\\) Pa·s: \\(Q = \\pi\\cdot 3000\\cdot(5\\times10^{-6})^4/(128\\cdot10^{-3}\\cdot0.01) = 4.6\\times10^{-15}\\) m³/s, \\(A = \\pi(2.5\\times10^{-6})^2 = 1.96\\times10^{-11}\\) m², so \\(v = Q/A = 2.3\\times10^{-4}\\) m/s = 0.23 mm/s, and \\(Re = \\rho v d/\\eta = 1.2\\times10^{-3}\\). That is about half the measured 0.5 mm/s: in vessels this small the red cells crowd onto the axis, leaving a low-viscosity plasma layer at the wall (Fahraeus-Lindqvist effect), so blood moves faster than the single-fluid model predicts.</p>' +
      '<p><strong>Where the model stops being true.</strong> Hagen-Poiseuille assumes steady, laminar, fully developed flow of a Newtonian fluid in a straight rigid tube. The laminar assumption needs \\(Re = \\rho v d/\\eta \\lesssim 10\\): the capillary above has \\(Re \\sim 10^{-3}\\), comfortably laminar, but the 1 mm tube in the third example reaches \\(Re \\approx 625\\), where the profile is no longer parabolic and the formula overestimates the flow. Note too that \\(Q \\propto d^4\\): a tube twice as wide passes sixteen times as much fluid.</p>' +
      '<p><strong>Units and a dimensional trap.</strong> The site unit table has no length-per-time unit and no density unit, so the mean speed \\(v\\) and the density \\(\\rho\\) are entered as bare numbers in m/s and kg/m³ (the labels say so); every other quantity carries a real unit and is converted for you. Beware also the form \\(v = \\Delta p\\, d/(32\\,\\eta l)\\) sometimes copied from the sheet: it is not a speed at all, because \\(\\Delta p\\, d/(\\eta l)\\) has units \\((Pa\\cdot m)/(Pa\\cdot s\\cdot m) = 1/s\\). The correct mean speed carries a second power of the diameter, \\(v = \\Delta p\\, d^2/(32\\,\\eta l)\\), whose units \\((Pa\\cdot m^2)/(Pa\\cdot s\\cdot m)\\) are m/s.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
