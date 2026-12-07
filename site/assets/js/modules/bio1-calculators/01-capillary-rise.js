/* 01-capillary-rise.js — how narrow a tube must be to lift a liquid a given height (Jurin's law). */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-capillary-rise',
    name: 'Capillary rise calculator (Jurin\'s law)',
    topic: 'Capillarity and flow',
    topicIds: ['capillarity-and-flow', 'water'],
    description:
      'Jurin\'s law rearranged every way you need it: the rise height of a liquid in a tube, the radius or diameter needed for a given height, or the surface tension from a measured rise. Use it for exam Q4 / BIO1-12: how narrow must a tube be to lift water a given height?',
    variables: {
      h: { label: 'Rise height', unit: 'm', display: 'cm', symbol: 'h', desc: 'How far the liquid climbs above the surface of the reservoir.', positive: true },
      gamma: { label: 'Surface tension', unit: 'N/m', display: 'mN/m', symbol: 'γ', desc: 'Surface tension of the liquid (water is about 0.073 N/m at 20 °C).', positive: true },
      cos_theta: { label: 'Contact angle factor', unit: '', display: '', symbol: 'cos θ', desc: 'cos of the contact angle θ, as a number from 0 to 1: θ = 0° (clean glass) gives 1, θ = 30° gives 0.87, θ = 60° gives 0.5, θ = 90° gives 0.', min: 0, max: 1 },
      rho: { label: 'Liquid density', unit: '', display: '', symbol: 'ρ', desc: 'Density of the liquid in kg/m³ (water = 1000, blood ≈ 1060).', positive: true },
      r_0: { label: 'Capillary inner radius', unit: 'm', display: 'µm', symbol: 'r₀', desc: 'Inner radius of the tube; must stay below the capillary length (2.7 mm for water).', positive: true, max: 2.7e-3 },
      d: { label: 'Capillary inner diameter', unit: 'm', display: 'µm', symbol: 'd', desc: 'Inner diameter of the tube, d = 2 r₀.', positive: true, max: 5.4e-3 }
    },
    constants: { g: 9.81 },
    equations: [
      { expr: 'h = 2*gamma*cos_theta/(rho*g*r_0)', label: 'Capillary rise', note: 'h = 2γ cos θ / (ρ g r₀)' },
      { expr: 'r_0 = 2*gamma*cos_theta/(rho*g*h)', label: 'Radius needed for a given rise', note: 'r₀ = 2γ cos θ / (ρ g h)' },
      { expr: 'h = 4*gamma*cos_theta/(rho*g*d)', label: 'Rise from the tube diameter', note: 'h = 4γ cos θ / (ρ g d)' },
      { expr: 'gamma = rho*g*h*r_0/(2*cos_theta)', label: 'Surface tension from a measured rise', note: 'γ = ρ g h r₀ / (2 cos θ)' },
      { expr: 'd = 2*r_0', label: 'Diameter from the radius', note: 'd = 2 r₀' }
    ],
    defaultTarget: 'r_0',
    examples: [
      {
        title: 'Water must climb 100 m — how narrow must the tube be?',
        inputs: { h: 100, gamma: 0.073, cos_theta: 1, rho: 1000 },
        target: 'r_0',
        note: 'Clean glass, θ = 0°, so cos θ = 1. Jurin then demands r₀ ≈ 0.15 µm (d ≈ 0.30 µm) — far narrower than any xylem.'
      },
      {
        title: 'Water rising in a 0.1 mm glass capillary',
        inputs: { r_0: 5e-5, gamma: 0.073, cos_theta: 1, rho: 1000 },
        target: 'h',
        note: 'r₀ = 50 µm (d = 0.10 mm). Jurin gives h ≈ 0.30 m, the classic capillary-rise value for water in fine glass.'
      },
      {
        title: 'Measuring surface tension from a 10 cm rise in a 0.3 mm tube',
        inputs: { h: 0.1, r_0: 1.5e-4, cos_theta: 1, rho: 1000 },
        target: 'gamma',
        note: 'r₀ = 150 µm (d = 0.30 mm). Inverting Jurin gives γ ≈ 0.0736 N/m, the textbook value for water at 20 °C.'
      },
      {
        title: 'A tube that lifts water one metre — required diameter',
        inputs: { h: 1, gamma: 0.073, cos_theta: 1, rho: 1000 },
        target: 'd',
        note: 'The diameter form gives d ≈ 30 µm: comparable to the narrowest xylem vessels, where capillarity starts to matter.'
      }
    ],
    notes:
      '<p><strong>Why the formula is right.</strong> The meniscus in a narrow tube is a spherical cap with radius of curvature \\(R = r_0/\\cos\\theta\\), so Laplace\'s law gives a pressure jump \\(\\Delta p = 2\\gamma/R = 2\\gamma\\cos\\theta/r_0\\). At equilibrium that jump balances the hydrostatic pressure of the lifted column, \\(\\rho g h\\). Hence Jurin\'s law, \\(h = 2\\gamma\\cos\\theta/(\\rho g r_0)\\), and every other form below is the same statement rearranged.</p><p><strong>The arithmetic, for water 100 m up.</strong> With \\(\\gamma = 0.073\\) N/m, \\(\\rho = 1000\\) kg/m³, \\(\\theta = 0^\\circ\\) so \\(\\cos\\theta = 1\\): \\(r_0 = 2(0.073)/(1000 \\times 9.81 \\times 100) = 1.49 \\times 10^{-7}\\) m \\(\\approx 0.15\\) µm, and \\(d = 2 r_0 \\approx 0.30\\) µm. Xylem vessels are tens of micrometres across, so capillarity <em>alone</em> cannot carry water to the top of a redwood — that is the job of transpiration pull (cohesion–tension).</p><p><strong>Where the model stops being true.</strong> Jurin needs \\(r_0 \\ll \\ell_c = \\sqrt{\\gamma/(\\rho g)} \\approx 2.7\\) mm for water; in a wider tube the meniscus shape is set by the wall and the law fails, so the calculator refuses \\(r_0 > 2.7\\) mm (and \\(d > 5.4\\) mm). It also assumes a circular tube in equilibrium, a pure liquid and a fixed contact angle: real tubes show contact-angle hysteresis, and surfactants or dissolved solutes change \\(\\gamma\\). A negative \\(\\cos\\theta\\) (\\(\\theta > 90^\\circ\\), a non-wetting tube) pushes the liquid <em>down</em> the tube, so that input is refused as well.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
