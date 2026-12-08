/* 09-transcript-concentration.js — typical concentration of a transcript in an E. coli cell.
 *
 * c = N / (N_A · V): given a transcript copy number and a cell volume, works out
 * the molar concentration. Works in any direction — copies from concentration and
 * volume, volume from copies and concentration.
 *
 * Assumes a global BIO.calculators (set up by src/_shared/js/calculator.js).
 */

(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'transcript-concentration',
    name: 'Transcript concentration in a cell',
    topic: 'Central dogma: DNA, RNA and protein',
    topicIds: ['central-dogma'],
    description:
      'Converts a transcript copy number and an E. coli cell volume into a molar concentration, c = N / (N_A · V). Enter any two of {copies, volume, concentration} and solve for the third. A single-copy transcript in a ~1 fL E. coli cell is about 1.66 nM.',
    variables: {
      transcriptCopies: {
        label: 'Transcript copies per cell',
        unit: '',
        display: 'copies',
        symbol: 'N',
        desc: 'Number of copies of the transcript in one cell. A count.',
        positive: true
      },
      cellVolume: {
        label: 'Cell volume',
        unit: 'fL',
        display: 'fL',
        symbol: 'V',
        desc: 'Volume of the E. coli cell. A ~1 µm cell is about 1 fL (a sphere of 1 µm diameter is ≈ 0.52 fL).',
        positive: true
      },
      concentration: {
        label: 'Transcript concentration',
        unit: 'nM',
        display: 'nM',
        symbol: 'c',
        desc: 'Molar concentration of the transcript inside the cell. 1 copy per fL = 1 / (6.022e23 · 1e-15) mol/L ≈ 1.66 nM.',
        positive: true
      }
    },
    constants: {
      N_A: 6.022e23
    },
    equations: [
      {
        expr: 'concentration = transcriptCopies * 1e24 / (N_A * cellVolume)',
        label: 'Transcript concentration',
        note: 'c = N / (N_A · V), with V in fL and c in nM: c(nM) = N · 10^24 / (N_A · V(fL)); 1 copy per fL ≈ 1.66 nM.'
      }
    ],
    defaultTarget: 'concentration',
    examples: [
      {
        title: 'One transcript in a 1 fL E. coli cell',
        inputs: { transcriptCopies: 1, cellVolume: 1 },
        target: 'concentration',
        note: 'c = 1 · 10^24 / (6.022e23 · 1) ≈ 1.66 nM. A single-copy transcript in a ~1 µm bacterium is at nanomolar concentration.'
      },
      {
        title: 'Ten transcripts in a 1 fL cell',
        inputs: { transcriptCopies: 10, cellVolume: 1 },
        target: 'concentration',
        note: 'c = 10 · 10^24 / (6.022e23 · 1) ≈ 16.6 nM.'
      },
      {
        title: 'Work backwards: copies from a 10 nM concentration',
        inputs: { concentration: 10, cellVolume: 1 },
        target: 'transcriptCopies',
        note: 'N = c · N_A · V / 10^24 = 10 · 6.022e23 · 1 / 10^24 ≈ 6 copies.'
      }
    ],
    notes:
      '<p><strong>What it computes.</strong> A cell holding N copies of a transcript in a volume V has a molar concentration \\(c = N/(N_A V)\\), with \\(N_A = 6.022 \\times 10^{23}\\) mol⁻¹. Enter the volume in femtolitres and read the concentration in nanomolar: with V in fL and c in nM, \\(c = N \\times 10^{24} / (N_A V)\\), so one copy in one fL is \\(10^{24} / 6.022 \\times 10^{23} \\approx 1.66\\) nM.</p>' +
      '<p><strong>E. coli scale.</strong> An E. coli cell of about \\(1\\,\\mu\\)m linear size has a volume of roughly \\(1\\) fL (a sphere of 1 µm diameter is \\(\\pi/6 \\approx 0.52\\) fL; a rod-shaped cell is closer to 1 fL). A transcript present in one copy per cell therefore sits at about \\(1.66\\) nM, ten copies at about \\(16.6\\) nM, and a 10 nM transcript corresponds to about six copies per cell.</p>' +
      '<p><strong>Work it any direction.</strong> The same equation solves for copies, volume or concentration from any other two, so you can ask "how many copies give 10 nM?" or "what volume gives 1.66 nM for one copy?" just as easily as "what is the concentration?".</p>' +
      '<p><strong>Where it stops being true.</strong> Treats the transcript as evenly mixed in the whole cell volume and ignores local concentration, mRNA degradation and cell-cycle dependence of copy number. An order-of-magnitude estimate for a typical transcript, not a measurement of any one gene.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
