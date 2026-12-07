/* 02-compaction.js — DNA compaction explorer: how far 2 m of human DNA must be shortened to fit a 5 µm nucleus, and what that packing buys in information density. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var BP_PER_NM = 0.34;        // nm of duplex per base pair
  var BP_PER_NUCLEOSOME = 250; // 1.7 turns x 147 bp wrapped on one histone octamer
  var BITS_PER_BP = 2;
  var BITS_PER_BYTE = 8;
  var BYTES_PER_GB = 1e9;

  function sphereVolume(dMicron) {
    var d = dMicron * 1e-6;
    return (Math.PI / 6) * d * d * d;
  }

  /* information density in GB/m^3 for Nbp base pairs spread over V m^3 */
  function infoDensity(Nbp, V) {
    return (BITS_PER_BP * Nbp) / (BITS_PER_BYTE * BYTES_PER_GB * V);
  }

  BIO.sims.register({
    id: 'dna-compaction',
    name: 'DNA compaction explorer',
    topic: 'Chromatin and epigenetics',
    topicIds: ['chromatin-epigenetics'],
    description:
      'Two metres of DNA have to fit into a nucleus a few micrometres across. Change the DNA length, the nuclear and cell diameters and the genome size, and watch the required compaction, the number of nucleosomes and the information density (GB/m³) respond — including the cube law that ties density to the nuclear diameter.',
    model:
      '<p><b>Compaction.</b> A human nucleus is a sphere of diameter \\(d_{\\mathrm{nucleus}}\\). Laying all the DNA end to end inside it needs \\(C = L_{\\mathrm{DNA}}/d_{\\mathrm{nucleus}}\\) lengths of the nuclear diameter, so the duplex has to be shortened by the factor \\(C\\) — about \\(4\\times 10^{5}\\) for 2 m of DNA in a 5 µm nucleus.</p>' +
      '<p><b>How much DNA, how many nucleosomes.</b> One base pair spans 0.34 nm, so \\(L_{\\mathrm{DNA}}\\) is \\(N_{\\mathrm{bp}} = L_{\\mathrm{DNA}}/0.34\\ \\mathrm{nm}\\) base pairs. Wrapping 250 bp (1.7 turns of 147 bp) around each histone octamer gives \\(N_{\\mathrm{nuc}} = N_{\\mathrm{bp}}/250\\) nucleosomes — the fibre that then has to be looped and folded to reach \\(C\\).</p>' +
      '<p><b>Volume budget.</b> The nucleus is a small fraction of the cell: \\(F = (d_{\\mathrm{cell}}/d_{\\mathrm{nucleus}})^3\\) is how much the cell volume has to shrink (125 for a 50 µm cell with a 10 µm nucleus, 1000 for a 5 µm nucleus).</p>' +
      '<p><b>Information density.</b> Every base pair stores 2 bits and 8 bits make a byte, so \\(N_{\\mathrm{bp}}\\) base pairs hold \\(2N_{\\mathrm{bp}}/8\\) bytes. The density in the cell is \\(\\rho_V = 2N_{\\mathrm{bp}}/(8\\cdot 10^{9} V)\\) with \\(V = \\frac{\\pi}{6}d^{3}\\), and confining the DNA to the nucleus multiplies it by \\(F\\): \\(\\rho_V^{\\mathrm{packed}} = \\rho_V F\\).</p>' +
      '<p><b>Assumptions.</b> Nucleus and cell are spheres; all the DNA sits in the nucleus; the genome is the human amount (6.3 Gbp, i.e. \\(6.3\\times 10^{9}\\times 0.34\\) nm \\(\\approx\\) 2.1 m of duplex); only nucleosomes are counted — no 30 nm fibre, no loops, no chromosome territories. The two genome sliders are independent controls: \\(L_{\\mathrm{DNA}}\\) sets what has to be packed and how many nucleosomes exist, \\(N_{\\mathrm{bp}}\\) sets the information content used for the density. Set them consistently to describe one cell.</p>',
    params: [
      { id: 'L_DNA', label: 'DNA length per cell', symbol: 'L_DNA', min: 0.1, max: 10, step: 0.1, value: 2, unit: 'm', description: 'Total length of DNA that has to be stored in the nucleus. The human value is about 2 m per genome; it sets the compaction and the nucleosome count.' },
      { id: 'd_nucleus', label: 'Nuclear diameter', symbol: 'd_nucleus', min: 1, max: 15, step: 0.5, value: 5, unit: 'µm', description: 'Diameter of the nucleus. Every doubling of it divides the required compaction by 2 and the packed information density by 8.' },
      { id: 'd_cell', label: 'Cell diameter', symbol: 'd_cell', min: 20, max: 200, step: 5, value: 50, unit: 'µm', description: 'Diameter of the cell that holds the nucleus. The cube of the diameter ratio is the volume reduction factor F.' },
      { id: 'N_bp', label: 'Genome length', symbol: 'N_bp', min: 1e8, max: 2e10, step: 1e8, value: 6.3e9, unit: 'bp', description: 'Size of the genome in base pairs (human: 6.3 Gbp). It sets how many bits — and therefore how many GB — are stored in the cell and in the nucleus.' }
    ],
    compute: function (p) {
      var L = p.L_DNA;          // m of duplex
      var dNuc = p.d_nucleus;   // µm
      var dCell = p.d_cell;     // µm
      var Nbp = p.N_bp;         // base pairs

      var C = L / (dNuc * 1e-6);
      var NbpFromLength = L / (BP_PER_NM * 1e-9);
      var Nnuc = NbpFromLength / BP_PER_NUCLEOSOME;
      var lengthFromGenome = Nbp * BP_PER_NM * 1e-9;
      var F = Math.pow(dCell / dNuc, 3);
      var Vcell = sphereVolume(dCell);
      var Vnuc = sphereVolume(dNuc);
      var rhoCell = infoDensity(Nbp, Vcell);
      var rhoPacked = rhoCell * F;

      var dNucs = [];
      for (var i = 0; i <= 60; i++) dNucs.push(Math.pow(15, i / 60));
      var packedCurve = dNucs.map(function (d) { return [d, infoDensity(Nbp, sphereVolume(d))]; });
      var compCurve = dNucs.map(function (d) { return [d, L / (d * 1e-6)]; });

      var ratio = dCell / dNuc;
      var dCells = [];
      for (var j = 0; j <= 60; j++) dCells.push(20 * Math.pow(10, j / 60));
      var fixedNuc = dCells.map(function (dc) { return [dc, infoDensity(Nbp, Vnuc)]; });
      var scaledNuc = dCells.map(function (dc) { return [dc, infoDensity(Nbp, sphereVolume(dc / ratio))]; });

      return {
        scalars: [
          { label: 'Compaction factor', value: C, unit: '1', formula: 'C = L_DNA / d_nucleus', note: 'How many nuclear diameters of DNA must be folded away.' },
          { label: 'Nucleosomes in the nucleus', value: Nnuc, unit: 'molecules', formula: 'N_nuc = (L_DNA / 0.34 nm) / 250 bp' },
          { label: 'Genome length implied by L_DNA', value: NbpFromLength, unit: 'bp', formula: 'N_bp = L_DNA / 0.34 nm' },
          { label: 'DNA length implied by the genome', value: lengthFromGenome, unit: 'm', formula: 'L_DNA = N_bp x 0.34 nm' },
          { label: 'Volume reduction factor', value: F, unit: '1', formula: 'F = (d_cell / d_nucleus)^3' },
          { label: 'Cell volume', value: Vcell, unit: 'm³', formula: 'V = pi/6 x d^3' },
          { label: 'Nuclear volume', value: Vnuc, unit: 'm³', formula: 'V = pi/6 x d^3' },
          { label: 'Information density in the cell', value: rhoCell, unit: 'GB/m³', formula: 'rho_V = 2 x N_bp / (8 x 10^9 x V_cell)', note: '2 bits per base pair, 8 bits per byte, 10^9 bytes per GB.' },
          { label: 'Packed density in the nucleus', value: rhoPacked, unit: 'GB/m³', formula: 'rho_V^packed = rho_V x F' }
        ],
        plots: [
          {
            title: 'Packing the genome into a nucleus: the cube law',
            xLabel: 'Nuclear diameter d (µm)',
            yLabel: 'Packed density (GB/m³) / compaction C (1)',
            xLog: true,
            yLog: true,
            series: [
              { label: 'rho_V^packed = 2 x N_bp / (8 x 10^9 x V_nucleus)', points: packedCurve, color: '#0e7490' },
              { label: 'Required compaction C = L_DNA / d', points: compCurve, color: '#d97706', dash: '5 4' }
            ],
            markers: [
              { x: dNuc, y: rhoPacked, label: 'your nucleus' },
              { x: dNuc, y: C, label: 'your C' }
            ],
            refLines: [{ y: rhoCell, label: 'density in the whole cell', color: '#94a3b8' }]
          },
          {
            title: 'Does the nucleus keep up with the cell?',
            xLabel: 'Cell diameter d_cell (µm)',
            yLabel: 'Packed information density (GB/m³)',
            xLog: true,
            yLog: true,
            series: [
              { label: 'nucleus kept at its current size (flat)', points: fixedNuc, color: '#0e7490' },
              { label: 'nucleus kept at its share of the cell (falls as 1/d³)', points: scaledNuc, color: '#d97706', dash: '5 4' }
            ],
            markers: [{ x: dCell, y: rhoPacked, label: 'your cell' }]
          }
        ]
      };
    },
    observations: [
      'On the log-log plot the packed density is a straight line of slope -3 in the nuclear diameter (the cube law): doubling the nucleus divides the information density by 8.',
      'The required compaction C falls only as 1/d_nucleus, so its line is much flatter than the density curve: a bigger nucleus buys density far faster than it buys compaction.',
      'At the shipped setting (2 m of DNA in a 5 µm nucleus) C = 4 x 10^5 — the duplex must be shortened 400 000 times to fit. A 10 µm nucleus only needs C = 2 x 10^5.',
      'F is a pure cube of the diameter ratio: a 50 µm cell with a 10 µm nucleus gives F = 125, and with a 5 µm nucleus F = 1000 — exactly the factor separating the cell density (2.4 x 10^13 GB/m³) from the packed density (2.4 x 10^16 GB/m³).',
      'The nucleosome count follows only from the DNA length: 2 m of duplex at 0.34 nm per base pair is 5.9 Gbp, and at 250 bp per nucleosome that is 2.35 x 10^7 nucleosomes — roughly 23 million histone octamers per nucleus.',
      'On the second plot the flat curve (nucleus of fixed size) shows that the packed density does not depend on the cell diameter at all, as long as the nucleus keeps its size and all the DNA stays inside it; the falling curve (nucleus keeping its share of the cell) is the cube law again.'
    ],
    conclusions: [
      'The nucleus is a packaging problem: 2 m of DNA must be shortened by about 4 x 10^5 to fit a 5 µm nucleus, and nearly all of that compaction comes from wrapping DNA around nucleosomes and then folding the nucleosome fibre into loops and domains.',
      'Packing buys an enormous information density — the same genome occupies 2.4 x 10^13 GB/m³ spread through the cell but 2.4 x 10^16 GB/m³ once confined to the nucleus, a factor F = 1000 that is pure geometry, the cube of the diameter ratio.',
      'Cell size is therefore not free: to keep the same density a cell must scale its nucleus with the cube of its diameter, which is why large organisms are built from many small cells rather than one huge nucleus-free blob.',
      'Information density scales linearly with the amount of DNA, so the genome-size slider changes the density but not the geometry: doubling the genome doubles both the cell and the packed density, while the compaction factor stays where the DNA length puts it.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
