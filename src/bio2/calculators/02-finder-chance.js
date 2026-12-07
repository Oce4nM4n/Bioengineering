/* 02-finder-chance.js — ORF finder & chance-ORF calculator for BIO2.
 *
 * Reads an open reading frame out of a DNA sequence (i = first base of the
 * ATG, j = first base of the in-frame stop) and asks how likely such an ORF
 * is to turn up by chance in a genome of a given size.
 *
 * CONVENTION: every value here — variable inputs, constants and the `inputs`
 * of each example — is in the variable's CANONICAL unit, which is the unit
 * the equations are written in.
 */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'orf-finder-chance',
    name: 'ORF finder & chance-ORF calculator',
    topic: 'Reading frames & ORFs',
    topicIds: ['reading-frames-orfs', 'applied-biotech'],
    description:
      'Finds an open reading frame in a DNA sequence — give the position of the start codon and of the in-frame stop and get the protein length and the ORF length — and estimates how many ORFs of that length should appear by chance in a genome of a given size.',
    variables: {
      i: { label: 'Start codon position', unit: '', symbol: 'i', desc: 'Position of the first base of the ATG (1 = first base of the sequence).', positive: true, min: 1, integer: true },
      j: { label: 'Stop codon position', unit: '', symbol: 'j', desc: 'Position of the first base of the in-frame stop codon (TAA, TAG or TGA).', positive: true, min: 1, integer: true },
      n: { label: 'Protein length', unit: '', symbol: 'n', desc: 'Number of amino acids the ORF encodes, the initiator methionine included.', positive: true, min: 1, integer: true },
      L_ORF: { label: 'ORF length (nt)', unit: '', symbol: 'L_ORF', desc: 'Length of the ORF in nucleotides, the stop codon included.', positive: true, min: 3, integer: true },
      N_frames: { label: 'Reading frames in dsDNA', unit: '', symbol: 'N_frames', desc: 'Three frames on each strand, six in all.', positive: true, integer: true },
      P: { label: 'Chance of an ORF per position', unit: '', symbol: 'P(n)', desc: 'Probability that a given position starts an ORF encoding n amino acids.', positive: true, max: 1 },
      E: { label: 'Expected chance ORFs', unit: '', symbol: 'E', desc: 'How many ORFs of this length the genome should contain by chance alone.', positive: true },
      L_genome: { label: 'Genome length (bp)', unit: '', symbol: 'L_genome', desc: 'Size of the genome in base pairs (1 Mbp = 10^6 bp).', positive: true, min: 1 }
    },
    constants: {},
    equations: [
      { expr: 'n = (j - i)/3', label: 'Protein length', note: 'n = (j - i)/3 — the number of codons between the ATG and the in-frame stop.' },
      { expr: 'L_ORF = 3*(n + 1)', label: 'ORF length', note: 'L_ORF = 3(n + 1) — n amino-acid codons plus the stop codon.' },
      { expr: 'N_frames = 6', label: 'Reading frames in double-stranded DNA', note: 'Three frames on each strand: 6 in all.' },
      { expr: 'P = (1/64)*(61/64)^(n-1)*(3/64)', label: 'Chance of an ORF of length n', note: 'P(n) = (1/64) x (61/64)^(n-1) x (3/64).' },
      { expr: 'E = 2*L_genome*P', label: 'Expected number of chance ORFs', note: 'E = 2 x L_genome x P(n) — two strands, L_genome positions.' },
      { expr: 'n = 1 + ln(P*64^2/3)/ln(61/64)', label: 'Length that has a given chance', note: 'n = 1 + ln(P x 64^2/3) / ln(61/64).' },
      { expr: 'L_genome = E/(2*P)', label: 'Genome size for a given expectation', note: 'L_genome = E / (2 x P(n)).' }
    ],
    defaultTarget: 'n',
    examples: [
      {
        title: '108 nt sequence: ATG at 5, in-frame TAG at 98',
        inputs: { i: 5, j: 98 },
        target: 'n',
        note: 'n = (98 - 5)/3 = 31 aa; the ORF spans 96 nt including the stop codon.'
      },
      {
        title: 'The same sequence: the second ATG at 33',
        inputs: { i: 33, j: 54 },
        target: 'n',
        note: 'The ATG at 33 runs into a TAA at 54, so it encodes only 7 aa.'
      },
      {
        title: '30 aa ORFs in a 4 Mbp genome, by chance',
        inputs: { n: 30, L_genome: 4e6 },
        target: 'E',
        note: 'P(30) = 1.8e-4, so E = 2 x 4e6 x 1.8e-4 = 1.5e3 chance ORFs.'
      },
      {
        title: '300 aa ORFs in the same genome, by chance',
        inputs: { n: 300, L_genome: 4e6 },
        target: 'E',
        note: 'P(300) = 4.3e-10, so E = 3.4e-3 — such an ORF is essentially impossible by chance.'
      },
      {
        title: 'Genome size that would give one chance 100 aa ORF',
        inputs: { n: 100, E: 1 },
        target: 'L_genome',
        note: 'P(100) = 6.3e-6, so L_genome = E/(2 x P) = 8.0e4 bp.'
      }
    ],
    notes:
      '<p><strong>Reading the ORF.</strong> An open reading frame starts with ATG and runs to the first stop codon <em>in the same reading frame</em>. With the ATG at position <em>i</em> and the stop at position <em>j</em>, the number of sense codons is \\(n = (j-i)/3\\) and the ORF spans \\(L_{ORF} = 3(n+1)\\) nt — the \\(n\\) amino-acid codons plus the stop codon. In the 108 nt example the ATG at \\(i = 5\\) meets a TAG at \\(j = 98\\): \\(n = 93/3 = 31\\) aa and \\(L_{ORF} = 96\\) nt. The ATG at \\(i = 33\\) meets a TAA at \\(j = 54\\) and encodes only \\(7\\) aa.</p><p><strong>How likely is that by chance?</strong> A codon is one of 64: one of them is ATG, three are stop codons (TAA, TAG, TGA) and 61 code for an amino acid without terminating. So the chance that a given position starts an ORF of exactly \\(n\\) amino acids is \\(P(n) = \\frac{1}{64}\\left(\\frac{61}{64}\\right)^{n-1}\\frac{3}{64}\\): one ATG, then \\(n-1\\) codons that do not stop, then a stop. Double-stranded DNA has three reading frames per strand, so a genome of \\(L_{genome}\\) bases offers \\(2 L_{genome}\\) candidate start positions and the expected number of chance ORFs is \\(E = 2 L_{genome} P(n)\\). The same relation read backwards gives the length that has a given chance, \\(n = 1 + \\frac{\\ln(P\\,64^2/3)}{\\ln(61/64)}\\), and the genome size needed for a given expectation, \\(L_{genome} = E/(2P(n))\\).</p><p><strong>The numbers.</strong> \\(P(30) = 1.8\\times10^{-4}\\), so a 4 Mbp genome contains \\(E = 2\\times4\\times10^6\\times1.8\\times10^{-4} \\approx 1.5\\times10^3\\) chance ORFs of 30 aa: a short ORF is no evidence at all for a gene. \\(P(300) = 4.3\\times10^{-10}\\) gives \\(E \\approx 3.4\\times10^{-3}\\), so a 300 aa ORF is essentially impossible by chance and finding one is real evidence. For \\(n = 100\\), \\(P = 6.3\\times10^{-6}\\) and one expected hit needs \\(L_{genome} = 1/(2P) \\approx 8.0\\times10^4\\) bp.</p><p><strong>Where the model stops.</strong> The probability model assumes DNA is a random sequence of equiprobable bases. Real genomes are not random: codon usage is biased, GC content varies along the chromosome, and genomes are structured (promoters, terminators, genes) in ways a coin-flip model cannot see. The model also ignores the biology of a gene: an ATG needs a promoter and, in bacteria, a ribosome-binding site; eukaryotes splice; many ATGs are not the true start of a protein; an ORF can be transcribed but never translated. Finally \\(E\\) is an expectation, not a probability — for small \\(E\\) the chance of seeing at least one ORF is \\(\\approx E\\), while for large \\(E\\) it is \\(\\approx 1\\).</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
