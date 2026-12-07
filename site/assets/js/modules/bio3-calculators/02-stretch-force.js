/* BIO3 — the entropic stretching force of a disordered DNA chain (ssDNA vs dsDNA). */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'entropic-stretch-force',
    name: 'Entropic stretching force (ssDNA vs dsDNA)',
    topic: 'Entropic elasticity',
    topicIds: ['entropic-elasticity'],
    description:
      'Works out the force needed to hold a disordered DNA chain at a given extension, and how much harder ssDNA is to stretch than dsDNA. Useful for AFM and optical-tweezer experiments, or for any estimate of how a coil behaves under tension.',
    variables: {
      L: { label: 'Contour length', unit: 'm', display: 'um', symbol: 'L', desc: 'Length of the chain fully stretched out. The extension R can never exceed it.', positive: true },
      p: { label: 'Persistence length', unit: 'm', display: 'nm', symbol: 'p', desc: 'Rigid scale of the chosen strand: about 50 nm for dsDNA, 2.2 nm for ssDNA.', positive: true },
      l: { label: 'Kuhn length', unit: 'm', display: 'nm', symbol: 'l', desc: 'Kuhn length of the chosen strand, l = 2p.', positive: true },
      N: { label: 'Number of Kuhn segments', unit: '', symbol: 'N', desc: 'How many freely jointed Kuhn segments the chain is made of, N = L/l.', positive: true, min: 1 },
      R: { label: 'End-to-end distance (extension)', unit: 'm', display: 'um', symbol: 'R', desc: 'How far the chain is stretched. Must be smaller than the contour length L.', positive: true },
      T: { label: 'Temperature', unit: 'K', display: 'K', symbol: 'T', desc: 'Absolute temperature.', positive: true },
      f: { label: 'Restoring force (magnitude)', unit: 'N', display: 'pN', symbol: '|f|', desc: 'Force the chain pulls back with, i.e. the force you must apply to hold the extension R.', positive: true },
      k_spring: { label: 'Entropic spring constant', unit: 'N/m', display: 'mN/m', symbol: 'k_spring', desc: 'Stiffness of the entropic spring, k_spring = 3k_BT/(Nl^2) = 3k_BT/(2Lp).', positive: true },
      ratio: { label: 'ssDNA/dsDNA force ratio', unit: '', symbol: 'f_ss/f_ds', desc: 'How many times harder it is to stretch ssDNA than dsDNA at the same L and R.', positive: true },
      p_ds: { label: 'dsDNA persistence length', unit: 'm', display: 'nm', symbol: 'p_ds', desc: 'Reference persistence length of double-stranded DNA, 50 nm. Edit only if your course uses another value.', positive: true },
      p_ss: { label: 'ssDNA persistence length', unit: 'm', display: 'nm', symbol: 'p_ss', desc: 'Reference persistence length of single-stranded DNA, 2.2 nm. Edit only if your course uses another value.', positive: true }
    },
    constants: {
      k_B: 1.380649e-23
    },
    equations: [
      { expr: 'l = 2*p', label: 'Kuhn length', note: 'l = 2p' },
      { expr: 'N = L/l', label: 'Number of Kuhn segments', note: 'N = L/l' },
      { expr: 'k_spring = 3*k_B*T/(N*l^2)', label: 'Entropic spring constant', note: 'k_spring = 3k_BT/(Nl^2) = 3k_BT/(2Lp)' },
      { expr: 'k_spring = 3*k_B*T/(2*L*p)', label: 'Entropic spring constant (from L and p)', note: 'k_spring = 3k_BT/(2Lp)' },
      { expr: 'f = 3*k_B*T*R/(N*l^2)', label: 'Restoring force', note: '|f| = 3k_BTR/(Nl^2) = k_spring*R' },
      { expr: 'f = k_spring*R', label: 'Spring form of the force', note: 'f = -k_spring*R; the minus sign says the chain pulls back towards the coil, so the calculator reports the magnitude |f|' },
      { expr: 'R = f*N*l^2/(3*k_B*T)', label: 'Extension produced by a given force', note: 'R = |f|Nl^2/(3k_BT)' },
      { expr: 'p_ds = 50e-9', label: 'Reference dsDNA persistence length', note: 'p_ds = 50 nm' },
      { expr: 'p_ss = 2.2e-9', label: 'Reference ssDNA persistence length', note: 'p_ss = 2.2 nm' },
      { expr: 'ratio = p_ds/p_ss', label: 'ssDNA/dsDNA force ratio', note: 'f_ss/f_ds = (N_ds*l_ds^2)/(N_ss*l_ss^2) = p_ds/p_ss for the same L and the same R' }
    ],
    defaultTarget: 'f',
    examples: [
      {
        title: 'dsDNA: a 10 um chain pulled out to 5 um (exercise values)',
        inputs: { L: 1e-5, p: 50e-9, R: 5e-6, T: 298, p_ds: 50e-9, p_ss: 2.2e-9 },
        target: 'f',
        note: 'dsDNA has p = 50 nm. The answer is about 62 fN, i.e. the 60 fN of the exercise sheet.'
      },
      {
        title: 'ssDNA: the same 10 um chain at the same extension',
        inputs: { L: 1e-5, p: 2.2e-9, R: 5e-6, T: 298, p_ds: 50e-9, p_ss: 2.2e-9 },
        target: 'f',
        note: 'Only the persistence length changes: ssDNA needs 22.7 times more force, about 1.4 pN instead of 62 fN.'
      },
      {
        title: 'How much harder is ssDNA to stretch?',
        inputs: { L: 1e-5, p: 50e-9, R: 5e-6, T: 298, p_ds: 50e-9, p_ss: 2.2e-9 },
        target: 'ratio',
        note: 'f_ss/f_ds = p_ds/p_ss = 50/2.2 = 22.7 for the same contour length and the same extension.'
      },
      {
        title: 'Stretching 10 um of ssDNA with 1 pN: how far does it go?',
        inputs: { L: 1e-5, p: 2.2e-9, f: 1e-12, T: 298, p_ds: 50e-9, p_ss: 2.2e-9 },
        target: 'R',
        note: 'Inverting the force law: 1 pN stretches the ssDNA chain to about 3.6 um out of a 10 um contour length.'
      }
    ],
    notes:
      '<p><strong>Why the formula is right.</strong> A disordered polymer is a random coil, so its mean-square end-to-end distance is \\(\\langle R^2\\rangle = Nl^2 = 2Lp\\), with \\(N = L/l\\) Kuhn segments of length \\(l = 2p\\). Pulling such a coil straight costs <em>entropy</em>, not enthalpy, so the free energy of a Gaussian chain stretched to \\(R\\) is \\(A(R) = 3k_BT R^2/(4Lp)\\). Differentiating gives the restoring force \\(|f| = dA/dR = 3k_BT R/(2Lp) = 3k_BT R/(Nl^2) = k_{spring}R\\): the coil is a Hookean spring of stiffness \\(k_{spring} = 3k_BT/(Nl^2) = 3k_BT/(2Lp)\\). The force opposes the extension, which is why the textbook writes \\(f = -k_{spring}R\\); this calculator reports the magnitude \\(|f|\\).</p>' +
      '<p><strong>The arithmetic (the exercise values).</strong> For dsDNA (\\(p = 50\\,\\mathrm{nm}\\)) with \\(L = 10\\,\\mu\\mathrm{m}\\), \\(R = 5\\,\\mu\\mathrm{m}\\), \\(T = 298\\,\\mathrm{K}\\): \\(l = 100\\,\\mathrm{nm}\\), \\(N = 100\\), and \\(|f| = 3(1.38\\times10^{-23})(298)(5\\times10^{-6})/(100(10^{-7})^2) = 6.2\\times10^{-14}\\,\\mathrm{N} = 0.062\\,\\mathrm{pN} \\approx 62\\,\\mathrm{fN}\\), the \\(60\\,\\mathrm{fN}\\) of the exercise sheet. The same chain as ssDNA (\\(p = 2.2\\,\\mathrm{nm}\\)) has \\(l = 4.4\\,\\mathrm{nm}\\), \\(N = 2273\\) and \\(|f| = 1.4\\,\\mathrm{pN}\\). Because \\(Nl^2 = 2Lp\\), the ratio of the two forces is \\(f_{ss}/f_{ds} = (N_{ds}l_{ds}^2)/(N_{ss}l_{ss}^2) = p_{ds}/p_{ss} = 50/2.2 = 22.7\\): ssDNA is about 23 times harder to stretch.</p>' +
      '<p><strong>What is checked.</strong> The calculator refuses non-positive lengths, persistence lengths and temperatures, requires at least one Kuhn segment, and reports which of \\(L\\), \\(p\\), \\(R\\) and \\(T\\) is still missing before it can answer. You must also keep \\(R < L\\) yourself: a chain cannot be stretched past its contour length, and the Gaussian model breaks down well before that.</p>' +
      '<p><strong>Where the model stops being true.</strong> The Gaussian (freely jointed) chain gives the linear law only for \\(R \\ll L\\); in the example \\(R/L = 0.5\\), and the true force curve is already noticeably convex there. As \\(R\\) approaches \\(L\\) the real force diverges like \\((1-R/L)^{-2}\\) (worm-like chain) instead of growing linearly. The model is also purely entropic: enthalpic stretching of dsDNA, electrostatic repulsion along ssDNA and base stacking are all neglected, and the ssDNA persistence length is only a rough average over a short rigid regime plus a much longer floppy one.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
