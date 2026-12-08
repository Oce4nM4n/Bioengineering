/* 17-trna-discrimination.js — free-energy discrimination of tRNA docking.
 *
 * Without proofreading, the translation error rate is set by equilibrium
 * discrimination at the ribosome: the incorrect tRNA docks less favourably
 * than the correct one, so incorrect:correct = exp(-ΔΔG/kT), where ΔΔG =
 * G_incorrect − G_correct is how much less favourably the incorrect tRNA
 * binds and kT is the thermal energy (~2.5 kJ/mol at room temperature). The
 * error rate ε = incorrect/(correct + incorrect) = 1/(1 + exp(ΔΔG/kT)),
 * equivalently ΔΔG = kT·ln((1 − ε)/ε). Any variable can be the target: the
 * energy gap needed for a chosen error rate, the error rate implied by a
 * chosen gap, or kT implied by both.
 */

(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-trna-discrimination',
    name: 'tRNA docking energy difference vs translation error rate',
    topic: 'Energy sources, steady state and dissipation',
    topicIds: ['energy-and-dissipation'],
    description:
      'Without proofreading, the translation error rate is set by equilibrium discrimination at the ribosome: the incorrect tRNA binds less favourably than the correct one, so incorrect:correct = exp(-ΔΔG/kT), where ΔΔG = G_incorrect − G_correct is the free-energy gap and kT is the thermal energy (~2.5 kJ/mol at room temperature). The error rate ε = incorrect/(correct + incorrect) = 1/(1 + exp(ΔΔG/kT)), equivalently ΔΔG = kT·ln((1 − ε)/ε). Any variable can be the target: the energy gap needed for a chosen error rate, the error rate implied by a chosen gap, or kT implied by both.',
    variables: {
      kT: { label: 'Thermal energy', unit: 'kJ/mol', display: 'kJ/mol', symbol: 'kT', desc: 'Thermal energy; about 2.5 kJ/mol at room temperature.', positive: true },
      energyDifference: { label: 'Docking free-energy difference', unit: 'kJ/mol', display: 'kJ/mol', symbol: 'ΔΔG', desc: 'How much less favourably the incorrect tRNA docks than the correct one, ΔΔG = G_incorrect − G_correct. Positive means the correct tRNA binds more favourably.', positive: true },
      incorrectToCorrectRatio: { label: 'Incorrect:correct docking ratio', unit: '', display: '', symbol: 'r', desc: 'Ratio of incorrect to correct tRNA docked at equilibrium, r = exp(-ΔΔG/kT).', positive: true, min: 0 },
      errorRate: { label: 'Translation error rate', unit: '', display: '', symbol: 'ε', desc: 'Fraction of codons decoded by the wrong tRNA, ε = incorrect/(correct + incorrect). 1 in 10 = 0.1.', positive: true, min: 0, max: 1 }
    },
    constants: {},
    equations: [
      { expr: 'incorrectToCorrectRatio = exp(-energyDifference/kT)', label: 'Incorrect:correct docking ratio', note: 'r = exp(-ΔΔG/kT)' },
      { expr: 'errorRate = incorrectToCorrectRatio/(1 + incorrectToCorrectRatio)', label: 'Error rate from the docking ratio', note: 'ε = r/(1 + r)' },
      { expr: 'energyDifference = kT*ln((1-errorRate)/errorRate)', label: 'Energy difference from the error rate (closed form)', note: 'ΔΔG = kT·ln((1 − ε)/ε)' }
    ],
    defaultTarget: 'energyDifference',
    examples: [
      {
        title: 'Error rate 1 in 10 without proofreading, kT = 2.5 kJ/mol',
        inputs: { kT: 2.5, errorRate: 0.1 },
        target: 'energyDifference',
        note: 'ΔΔG = kT·ln((1 − ε)/ε) = 2.5·ln(0.9/0.1) = 2.5·ln(9) ≈ 5.49 kJ/mol. The incorrect tRNA must dock about 5.5 kJ/mol less favourably than the correct one.'
      },
      {
        title: 'Work backwards: error rate from a chosen energy difference',
        inputs: { kT: 2.5, energyDifference: 5.49 },
        target: 'errorRate',
        note: 'ε = 1/(1 + exp(ΔΔG/kT)) = 1/(1 + exp(5.49/2.5)) ≈ 0.10 — about one error in ten codons.'
      },
      {
        title: 'Required kT for a 1-in-10 error rate at a 5.49 kJ/mol gap',
        inputs: { energyDifference: 5.49, errorRate: 0.1 },
        target: 'kT',
        note: 'kT = ΔΔG/ln((1 − ε)/ε) = 5.49/ln(9) ≈ 2.5 kJ/mol — consistent with room temperature.'
      }
    ],
    notes:
      '<p><strong>What it computes.</strong> Without proofreading, a codon is decoded by the wrong tRNA whenever that incorrect tRNA happens to be docked at the A site. At equilibrium the incorrect:correct docking ratio is set by the Boltzmann factor, r = exp(−ΔΔG/kT), where ΔΔG = G_incorrect − G_correct is how much less favourably the incorrect tRNA binds (positive ΔΔG means the correct tRNA binds more favourably) and kT ≈ 2.5 kJ/mol at room temperature. The error rate is ε = r/(1 + r) = 1/(1 + exp(ΔΔG/kT)), equivalently ΔΔG = kT·ln((1 − ε)/ε). Run it in any direction: the gap needed for a target error rate, the error rate a gap implies, or the temperature both imply.</p>' +
      '<p><strong>Worked numbers (error rate 1 in 10, kT = 2.5 kJ/mol).</strong> ε = 0.1, so r = ε/(1 − ε) = 0.1/0.9 = 1/9 and ΔΔG = kT·ln(1/r) = 2.5·ln(9) ≈ 5.49 kJ/mol — about 2 kT. The incorrect tRNA must bind roughly 5.5 kJ/mol less favourably to keep errors at one in ten.</p>' +
      '<p><strong>Rearrangeable.</strong> Every variable is part of the equation network, so any one can be the unknown given the others. The closed form ΔΔG = kT·ln((1 − ε)/ε) is included as an alternative arrangement alongside the two-step ratio formulation.</p>' +
      '<p><strong>Where the model stops being true.</strong> This is equilibrium discrimination with no proofreading. Real ribosomes use kinetic proofreading (GTP hydrolysis, multiple selection steps) to reach error rates far below the equilibrium limit, so the computed gap is the minimum required — proofreading lets the cell do better.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
