/* BIO1 — Fick's law: diffusive flux down a concentration gradient. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'ficks-law',
    name: "Fick's law of diffusion",
    topic: 'Diffusion',
    topicIds: ['diffusion'],
    description:
      "Computes the diffusive flux of particles running down a concentration gradient, j = -D·(∂c/∂x), and the membrane form j = D·(c1-c2)/d. Gives the flux magnitude, direction (down the gradient), and the diffusion coefficient from a measured flux and gradient.",
    variables: {
      j: { label: 'Diffusive flux', unit: 'mol/(m²·s)', display: '', symbol: 'j', desc: 'Moles crossing a unit area per unit time, positive along +x (down the gradient).', positive: true },
      D: { label: 'Diffusion coefficient', unit: 'm²/s', display: 'um²/s', symbol: 'D', desc: 'How fast the concentration profile spreads; set by Stokes–Einstein.', positive: true },
      gradc: { label: 'Concentration gradient ∂c/∂x', unit: 'mol/m⁴', display: '', symbol: '\\partial c/\\partial x', desc: 'Rate of change of concentration with distance; negative when c falls along +x.' },
      c1: { label: 'Concentration on side 1', unit: 'mol/m³', display: 'mM', symbol: 'c_1', desc: 'Concentration on the high side of a membrane (1 mM = 1 mol/m³).', positive: true },
      c2: { label: 'Concentration on side 2', unit: 'mol/m³', display: 'mM', symbol: 'c_2', desc: 'Concentration on the low side of a membrane.', positive: true },
      d: { label: 'Membrane thickness', unit: 'm', display: 'nm', symbol: 'd', desc: 'Thickness of the membrane or slab across which the gradient acts.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'j = -D*gradc', label: "Fick's first law", note: 'j = -D·(∂c/∂x): flux runs down the concentration gradient.' },
      { expr: 'j = D*(c1-c2)/d', label: 'Flux across a membrane', note: 'Uniform-gradient slab form: j = D·(c1−c2)/d, positive from side 1 to side 2.' },
      { expr: 'D = -j/gradc', label: 'Diffusion coefficient from flux and gradient', note: 'D = −j/(∂c/∂x), obtained from a measured flux and gradient.' },
      { expr: 'gradc = -j/D', label: 'Concentration gradient from flux and D', note: '∂c/∂x = −j/D.' }
    ],
    defaultTarget: 'j',
    examples: [
      {
        title: 'Neurotransmitter across a 20 nm gap: D = 10⁻⁹ m²/s, 10 mM to 2 mM',
        inputs: { D: 1e-9, c1: 10, c2: 2, d: 20e-9 },
        target: 'j',
        note: 'Gradient = (2−10) mol/m³ / 2e-8 m = −4×10⁸ mol/m⁴, so j = −(10⁻⁹)(−4×10⁸) = +0.4 mol/(m²·s), directed toward low concentration.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Fick\'s first law \\(j = -D\\,\\partial c/\\partial x\\) says particles diffuse down their concentration gradient: the flux \\(j\\) (moles per area per time) is proportional to the gradient, with the diffusion coefficient \\(D\\) as the proportionality. The minus sign makes the flux positive toward lower concentration. For a uniform gradient across a slab or membrane of thickness \\(d\\), \\(\\partial c/\\partial x \\approx (c_2-c_1)/d\\), giving \\(j = D(c_1-c_2)/d\\) from the high side (1) to the low side (2).</p><p><strong>Units.</strong> Concentration enters as mol/m³ (1 mM = 1 mol/m³), distance in metres, so \\(D\\) in m²/s gives \\(j\\) in mol/(m²·s). Gradients are steep on cell scales: a fall from 10 mM to 2 mM across 20 nm is \\(-4\\times10^8\\) mol/m⁴.</p><p><strong>Worked numbers.</strong> With \\(D = 10^{-9}\\) m²/s, \\(c_1 = 10\\) mol/m³, \\(c_2 = 2\\) mol/m³, \\(d = 20\\) nm: gradient \\(= (2-10)/(2\\times10^{-8}) = -4\\times10^8\\) mol/m⁴, so \\(j = -(10^{-9})(-4\\times10^8) = +0.4\\) mol/(m²·s), about \\(2.4\\times10^{23}\\) molecules/(m²·s), toward the low-concentration side.</p><p><strong>Caveats.</strong> Dilute non-interacting particles, no external force, steady state, and a continuum (particle much smaller than the scale over which c varies). Always enter the gradient with its sign; dropping the minus sign sends the flux the wrong way.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
