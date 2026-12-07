/* BIO4 — Folding free-energy shift: ΔG_mut = ΔG_parent + ΔG_f. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'folding-free-energy-shift-calculator',
    name: 'Folding free-energy shift',
    topic: 'Protein folding and stability',
    topicIds: ['laboratory-evolution'],
    description:
      'Computes the folding free energy of a mutant, ΔG_mut = ΔG_parent + ΔG_f, where ΔG_f is the change in folding free energy caused by the mutation. Solves for mutant, parent, or shift free energy.',
    variables: {
      G_mut: { label: 'Mutant folding free energy', unit: '', display: '', symbol: 'ΔG_mut', desc: 'Folding free energy of the mutant protein.', positive: false },
      G_parent: { label: 'Parent folding free energy', unit: '', display: '', symbol: 'ΔG_parent', desc: 'Folding free energy of the parent (wild-type) protein.', positive: false },
      G_f: { label: 'Folding free-energy shift', unit: '', display: '', symbol: 'ΔG_f', desc: 'Change in folding free energy caused by the mutation (positive = destabilizing).', positive: false }
    },
    constants: {},
    equations: [
      { expr: 'G_mut = G_parent + G_f', label: 'Folding free-energy shift', note: 'ΔG_mut = ΔG_parent + ΔG_f.' }
    ],
    defaultTarget: 'G_mut',
    examples: [
      {
        title: 'Mutant stability from parent and shift',
        inputs: { G_parent: -10, G_f: 3 },
        target: 'G_mut',
        note: 'ΔG_mut = −10 + 3 = −7; the mutation destabilizes by 3 units.'
      }
    ],
    notes:
      '<p><strong>Why the formula.</strong> A mutation changes protein stability additively: the mutant folding free energy is the parent value plus the mutation-induced shift, ΔG_mut = ΔG_parent + ΔG_f. A positive ΔG_f destabilizes (makes ΔG less negative); a negative ΔG_f stabilizes.</p><p><strong>Worked numbers.</strong> ΔG_parent = −10 with ΔG_f = +3 gives ΔG_mut = −7, i.e. the mutant is 3 units less stable.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
