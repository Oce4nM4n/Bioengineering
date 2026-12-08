/* BIO1 — Allometric scaling law Y = Y0 * M^b. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-allometric-law',
    name: 'Allometric scaling law',
    topic: 'Physical constraints and biomimicry',
    topicIds: ['physical-constraints-and-biomimicry'],
    description:
      'Gives a biological property Y (metabolic rate, blood flow, vessel radius) as a power law in body mass M with scaling exponent b: Y = Y0·M^b. Includes the ratio comparison form Y2/Y1 = (M2/M1)^b used to predict how a property changes when mass changes.',
    variables: {
      Y: { label: 'Property value Y', unit: 'W', display: '', symbol: 'Y', desc: 'The quantity of interest (metabolic rate in W, blood flow in m³/s, a vessel radius in m).', positive: true },
      Y0: { label: 'Prefactor Y0', unit: 'W', display: '', symbol: 'Y_0', desc: 'Species- and property-specific constant; the value Y takes at a body mass of 1 kg.', positive: true },
      M: { label: 'Body mass M', unit: 'kg', display: '', symbol: 'M', desc: 'Body mass, the independent variable of the allometric law.', positive: true },
      b: { label: 'Scaling exponent b', unit: '', display: '', symbol: 'b', desc: 'Dimensionless exponent: 0.75 for metabolic rates and flow rates, 1.0 (isometric) for volumes.', positive: true },
      Y2: { label: 'Property value at mass M2', unit: 'W', display: '', symbol: 'Y_2', desc: 'Value of Y for a second body mass M2.', positive: true },
      M2: { label: 'Second body mass M2', unit: 'kg', display: '', symbol: 'M_2', desc: 'A second body mass to compare against M1.', positive: true },
      M1: { label: 'Reference body mass M1', unit: 'kg', display: '', symbol: 'M_1', desc: 'Reference body mass with known property value Y1.', positive: true },
      Y1: { label: 'Property value at mass M1', unit: 'W', display: '', symbol: 'Y_1', desc: 'Value of Y at the reference mass M1.', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'Y = Y0*M^b', label: 'Allometric scaling law', note: 'Y = Y0·M^b, a power law in body mass.' },
      { expr: 'Y2 = Y1*(M2/M1)^b', label: 'Ratio comparison form', note: 'The exam form: Y2/Y1 = (M2/M1)^b, unit-free and independent of Y0.' },
      { expr: 'M = (Y/Y0)^(1/b)', label: 'Body mass from a stated property', note: 'M = (Y/Y0)^(1/b); for b = 0.75 the exponent is 4/3.' },
      { expr: 'Y0 = Y/M^b', label: 'Prefactor from one measurement', note: 'Y0 = Y/M^b, the log-log intercept.' },
      { expr: 'b = ln(Y2/Y1)/ln(M2/M1)', label: 'Scaling exponent from two points', note: 'b read off two points of the log-log line.' }
    ],
    defaultTarget: 'Y',
    examples: [
      {
        title: 'Cardiac output of a 5 kg animal from a 0.02 kg mouse (b = 0.75)',
        inputs: { Y1: 1.0, M1: 0.020, M2: 5.0, b: 0.75 },
        target: 'Y2',
        note: 'Y2/Y1 = (5.0/0.020)^0.75 = 250^0.75 ≈ 62.9, so Y2 ≈ 62.9 mL/s, about 63 times the mouse output.'
      },
      {
        title: 'Human metabolic rate from prefactor and mass (b = 0.75)',
        inputs: { Y0: 3.4, M: 70, b: 0.75 },
        target: 'Y',
        note: 'Y = 3.4 × 70^0.75 ≈ 85 W, a reasonable resting metabolic rate for a 70 kg human.'
      },
      {
        title: 'Prefactor from a measured metabolic rate (b = 0.75)',
        inputs: { Y: 85, M: 70, b: 0.75 },
        target: 'Y0',
        note: 'Y0 = 85 / 70^0.75 ≈ 3.4 W/kg^0.75, the allometric prefactor.'
      },
      {
        title: 'Body mass from metabolic rate and prefactor (b = 0.75)',
        inputs: { Y: 85, Y0: 3.4, b: 0.75 },
        target: 'M',
        note: 'M = (85/3.4)^(1/0.75) ≈ 70 kg, recovering the original body mass.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> Many biological properties scale as power laws of body mass because transport networks are space-filling fractals with invariant terminal units (capillaries, bronchioles) and minimised energy. The result is \\(Y = Y_0 M^b\\): metabolic rate and flow rates use \\(b = 0.75\\) (quarter-power scaling), while volumes are isometric with \\(b = 1.0\\). The comparison form \\(Y_2/Y_1 = (M_2/M_1)^b\\) is unit-free, so it works whatever units Y is measured in.</p><p><strong>Worked numbers.</strong> A mouse of 0.020 kg has cardiac output 1.0 mL/s; with \\(b = 0.75\\), a 5.0 kg animal of the same design has output \\(1.0 \\times (5.0/0.020)^{0.75} = 250^{0.75} \\approx 62.9\\) mL/s — about 63 times the mouse.</p><p><strong>Caveats.</strong> b = 0.75 applies to flow/metabolic properties, not volumes (b = 1.0). The three assumptions must hold: space-filling fractal network, invariant terminal-unit size, and energy minimisation; the compared animals must be of the same class sharing one transport design. On log-log axes the law is a straight line of slope b, not a curve in linear coordinates.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
