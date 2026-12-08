/* 16-reynolds-number.js — Reynolds number of pressure-driven flow in a tube.
 *
 * Given a flow rate Q, pressure drop Δp, tube length l, viscosity η and
 * density ρ, it works out the tube radius from Hagen-Poiseuille
 * (Q = π Δp r⁴ / (8 η l)), then the mean speed v = Q/(πr²) and finally the
 * Reynolds number Re = ρ v d / η with d = 2r. Every stage is shown, and any
 * variable can be solved for from the others (run it backwards for the
 * pressure drop, flow rate, viscosity, … that would give a chosen Re).
 *
 * Hagen-Poiseuille is only valid while the flow stays laminar, roughly
 * Re ≲ 10 — the calculator reports Re so you can check that assumption.
 *
 * Assumes a global BIO.calculators (set up by src/_shared/js/calculator.js).
 */

(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-reynolds-number',
    name: 'Reynolds number of pressure-driven flow',
    topic: 'Capillarity and flow',
    topicIds: ['capillarity-and-flow'],
    description:
      'For a viscous fluid driven through a straight round tube by a pressure drop, Hagen-Poiseuille gives the flow rate Q = π Δp r⁴/(8 η l). From that the tube radius r, the mean speed v = Q/(πr²) and the Reynolds number Re = ρ v d / η (d = 2r) follow. Any variable can be the unknown: enter the rest and solve for it. Laminar Hagen-Poiseuille flow needs Re below about 10; above that the formula breaks down.',
    variables: {
      Q: { label: 'Volume flow rate', unit: 'm³/s', display: 'µL/s', symbol: 'Q', desc: 'Volume of fluid passing a cross-section per second. 10 µL/s = 1e-8 m³/s.', positive: true },
      dp: { label: 'Pressure drop along the tube', unit: 'Pa', display: 'bar', symbol: 'Δp', desc: 'Pressure difference between inlet and outlet. 0.1 bar = 1e4 Pa.', positive: true },
      l: { label: 'Tube length', unit: 'm', display: 'cm', symbol: 'l', desc: 'Length of tube the fluid travels through.', positive: true },
      eta: { label: 'Dynamic viscosity', unit: 'Pa·s', display: 'mPa·s', symbol: 'η', desc: 'Resistance of the fluid to shearing. Water is about 1 mPa·s = 1e-3 Pa·s.', positive: true },
      rho: { label: 'Fluid density', unit: 'kg/m³', display: 'kg/L', symbol: 'ρ', desc: 'Mass per unit volume. Water is 1000 kg/m³ = 1 kg/L.', positive: true },
      r: { label: 'Tube inner radius', unit: 'm', display: 'µm', symbol: 'r', desc: 'Inner radius of the tube, r = d/2.', positive: true },
      d: { label: 'Tube inner diameter', unit: 'm', display: 'µm', symbol: 'd', desc: 'Inner diameter of the tube, d = 2r.', positive: true },
      v: { label: 'Mean flow speed', unit: 'm/s', display: 'mm/s', symbol: 'v', desc: 'Flow speed averaged over the cross-section, v = Q/(πr²).', positive: true },
      Re: { label: 'Reynolds number', unit: '', display: '', symbol: 'Re', desc: 'Inertia divided by viscous forces, Re = ρ v d / η. Hagen-Poiseuille needs Re ≲ 10.', min: 0, nonNegative: true }
    },
    constants: { pi: Math.PI },
    equations: [
      { expr: 'Q = pi*dp*r^4/(8*eta*l)', label: 'Volume flow rate (Hagen-Poiseuille)', note: 'Q = π Δp r⁴/(8 η l)' },
      { expr: 'd = 2*r', label: 'Diameter from the radius', note: 'd = 2r' },
      { expr: 'v = Q/(pi*r^2)', label: 'Mean flow speed', note: 'v = Q/(πr²)' },
      { expr: 'Re = rho*v*d/eta', label: 'Reynolds number', note: 'Re = ρ v d / η' },
      { expr: 'Re = 2*rho*Q/(pi*r*eta)', label: 'Reynolds number from flow rate and radius', note: 'Re = 2ρQ/(πrη), eliminating v and d' }
    ],
    defaultTarget: 'Re',
    examples: [
      {
        title: 'Blood vessel, 1 cm long, 10 µL/s, 0.1 bar — Reynolds number',
        inputs: { Q: 1e-8, dp: 1e4, l: 0.01, eta: 1e-3, rho: 1000 },
        target: 'Re',
        note: 'Water-like fluid (η = 1 mPa·s, ρ = 1 kg/L = 1000 kg/m³) in a 1 cm tube driven by 0.1 bar = 1e4 Pa at Q = 10 µL/s. Poiseuille gives r ≈ 71 µm (d ≈ 142 µm), v ≈ 0.63 m/s = 630 mm/s, and Re ≈ 90 — above the ≈ 10 limit, so the flow is not safely laminar and Hagen-Poiseuille is at best marginal here.'
      },
      {
        title: 'Work backwards: pressure drop for a chosen Reynolds number',
        inputs: { Q: 1e-8, l: 0.01, eta: 1e-3, rho: 1000, Re: 10 },
        target: 'dp',
        note: 'To keep Re at 10 for the same 10 µL/s through a 1 cm water-filled tube, Hagen-Poiseuille needs a radius of about 637 µm and a pressure drop of only about 1.5 Pa (≈ 1.5×10⁻⁵ bar) — far below 0.1 bar.'
      },
      {
        title: 'Work backwards: flow rate from the radius',
        inputs: { r: 5e-6, dp: 3000, l: 0.01, eta: 1e-3, rho: 1060 },
        target: 'Q',
        note: 'A 5 µm radius capillary, 1 cm long, 3000 Pa drop, blood-like fluid: Q ≈ 4.6e-15 m³/s, v ≈ 0.23 mm/s and Re ≈ 1.2e-3 — comfortably laminar (matches the BIO1-13 capillary).'
      }
    ],
    notes:
      '<p><strong>What it computes.</strong> Treat the tube as straight and rigid with a Newtonian fluid in steady, fully developed flow. Hagen-Poiseuille gives the volume flow rate \\(Q = \\pi\\,\\Delta p\\,r^4/(8\\,\\eta\\,l)\\), so for a given flow rate the radius is \\(r = (8\\,\\eta\\,l\\,Q/(\\pi\\,\\Delta p))^{1/4}\\). The mean speed is \\(v = Q/(\\pi r^2)\\), the diameter is \\(d = 2r\\), and the Reynolds number is \\(Re = \\rho v d / \\eta\\). Every step is a genuine rearrangement: pick any variable as the unknown and the calculator solves the network for it.</p>' +
      '<p><strong>Worked arithmetic (the pasted blood-vessel question).</strong> With \\(Q = 10\\,\\mu L/s = 10^{-8}\\) m³/s, \\(\\Delta p = 0.1\\) bar = 10⁴ Pa, \\(l = 1\\) cm = 10⁻² m, \\(\\eta = 1\\) mPa·s = 10⁻³ Pa·s and \\(\\rho = 1\\) kg/L = 1000 kg/m³: \\(r = (8\\cdot10^{-3}\\cdot10^{-2}\\cdot10^{-8}/(\\pi\\cdot10^4))^{1/4} \\approx 7.1\\times10^{-5}\\) m ≈ 71 µm, so \\(d \\approx 142\\) µm; \\(v = Q/(\\pi r^2) \\approx 0.63\\) m/s = 630 mm/s; and \\(Re = \\rho v d/\\eta = 1000\\cdot0.63\\cdot1.42\\times10^{-4}/10^{-3} \\approx 90\\).</p>' +
      '<p><strong>Laminar or not?</strong> Hagen-Poiseuille assumes laminar flow, roughly \\(Re \\lesssim 10\\\). The example above lands at \\(Re \\approx 90\\), so the flow is not safely laminar and the Poiseuille formula is at best marginal — a narrower tube, slower flow or smaller pressure drop would be needed to stay in the laminar regime. Run the calculator backwards (Example 2) to see what pressure drop keeps \\(Re\\) at 10.</p>' +
      '<p><strong>Where the model stops being true.</strong> It assumes a straight rigid tube, a Newtonian fluid, steady fully developed flow and no-slip at the wall. Real blood is shear-thinning and cell-crowded (Fahraeus-Lindqvist effect), so measured speeds in narrow vessels can exceed the single-fluid prediction.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
