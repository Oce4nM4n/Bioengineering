/* BIO1 — Swimming versus waiting: crossover distance and time for a swimmer vs diffusing food. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-swim-vs-wait',
    name: 'Swimming versus waiting crossover',
    topic: 'Diffusion',
    topicIds: ['diffusion'],
    description:
      'Gives the crossover distance and time beyond which swimming to a food source beats waiting for it to diffuse. Compares active transport (distance = v·t) against passive diffusion (spread ≈ √(2Dt)).',
    variables: {
      t_star: { label: 'Crossover time', unit: 's', display: 's', symbol: 't\\*', desc: 'Time at which the swimmer and the diffusing food have covered the same distance.', positive: true },
      x_star: { label: 'Crossover distance', unit: 'm', display: 'um', symbol: 'x\\*', desc: 'Distance beyond which swimming beats waiting for diffusion.', positive: true },
      D: { label: 'Diffusion coefficient of the food', unit: 'm²/s', display: 'um²/s', symbol: 'D', desc: 'How fast the food spreads; 500 µm²/s for small food molecules.', positive: true },
      v: { label: 'Swimming speed', unit: 'm/s', display: 'um/s', symbol: 'v', desc: 'Constant swimming speed of the cell towards the food.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 't_star = 2*D/v^2', label: 'Crossover time', note: 't* = 2D/v², where swimmer distance v·t equals diffusion spread √(2Dt).' },
      { expr: 'x_star = 2*D/v', label: 'Crossover distance', note: 'x* = 2D/v, the distance at which the two motions cover equal ground.' },
      { expr: 'x_star = v*t_star', label: 'Crossover distance from crossover time', note: 'At the crossover the swimmer has covered exactly v·t*.' },
      { expr: 'D = v*x_star/2', label: 'Diffusion coefficient from the crossover', note: 'D = v x*/2, the diffusion coefficient that makes swimming break even at distance x*.' }
    ],
    defaultTarget: 'x_star',
    examples: [
      {
        title: 'Bacterium swimming at 30 µm/s towards food diffusing at 500 µm²/s',
        inputs: { v: 30e-6, D: 500e-12 },
        target: 'x_star',
        note: 'x* = 2×500e-12/30e-6 ≈ 33 µm and t* ≈ 1.1 s: swimming pays off beyond about 33 µm; closer than that the bacterium should wait.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> A swimmer moving at constant speed covers \\(x = vt\\), a straight line through the origin. Diffusing food spreads as a cloud whose rms radius grows as \\(\\sqrt{2Dt}\\), a square-root curve. Equating the two, \\(vt = \\sqrt{2Dt}\\), gives \\(v^2t^2 = 2Dt\\) and hence \\(t^* = 2D/v^2\\); the crossover distance is then \\(x^* = vt^* = 2D/v\\). Below \\(x^*\\) the diffusing food arrives first; beyond it the swimmer wins.</p><p><strong>Numbers.</strong> With \\(v = 30\\,\\mu\\)m/s and \\(D = 500\\,\\mu\\)m²/s: \\(t^* = 2(500)/30^2 \\approx 1.1\\) s and \\(x^* = 2(500)/30 \\approx 33\\,\\mu\\)m. So a bacterium should swim only when its food is farther than roughly 30 µm away.</p><p><strong>Assumptions.</strong> Constant swimming speed in a straight line, free diffusion in a uniform medium, both start at the same point and time, and the food is not consumed before the swimmer arrives. The model ignores chemotaxis (swimming up a gradient), obstacles, flow, and the fact that the real diffusion crossover on the slide (≈25–30 µm, 0.8–0.9 s) is a graphical estimate rather than an exact value.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
