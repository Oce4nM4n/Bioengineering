/* bio6 — genome information and storage: Shannon entropy of a DNA sequence, the information content of a genome, and the disk space it needs. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'genome-information-calculator',
    name: 'Genome information and storage',
    topic: 'Omics and big data',
    topicIds: ['omics-and-big-data', 'ai-in-biology-framing'],
    description:
      'How much information does a genome hold, and how much disk does it need? Give the base composition and the genome length and the calculator works down the chain frequencies to entropy per base, to information content, to storage size — or the chain can be run backwards from a target file size.',
    variables: {
      p_A: { label: 'Frequency of A', unit: '', display: '', symbol: 'p_A', desc: 'Fraction of all bases that are adenine. The four frequencies must add up to 1.', positive: true, max: 1 },
      p_C: { label: 'Frequency of C', unit: '', display: '', symbol: 'p_C', desc: 'Fraction of all bases that are cytosine.', positive: true, max: 1 },
      p_G: { label: 'Frequency of G', unit: '', display: '', symbol: 'p_G', desc: 'Fraction of all bases that are guanine.', positive: true, max: 1 },
      p_T: { label: 'Frequency of T', unit: '', display: '', symbol: 'p_T', desc: 'Fraction of all bases that are thymine.', positive: true, max: 1 },
      H: { label: 'Entropy per base', unit: 'bit', display: 'bit', symbol: 'H', desc: 'Shannon entropy of the base composition in bits per base. At most 2 bits per base for four equally frequent bases.', positive: true, max: 2 },
      N: { label: 'Genome length', unit: '', display: '', symbol: 'N', desc: 'Number of bases in the sequence (haploid genome length).', positive: true, integer: true },
      I: { label: 'Information content', unit: 'bit', display: 'bit', symbol: 'I', desc: 'Total information carried by the genome, in bits.', positive: true },
      S: { label: 'Storage size', unit: 'byte', display: 'byte', symbol: 'S', desc: 'Bytes needed if one byte is spent on every base (uncompressed text).', positive: true }
    },
    constants: {},
    equations: [
      { expr: 'H = -(p_A*log2(p_A) + p_C*log2(p_C) + p_G*log2(p_G) + p_T*log2(p_T))', label: 'Entropy per base', note: 'H = -sum over i of p_i*log2(p_i)' },
      { expr: 'p_A + p_C + p_G + p_T = 1', label: 'Base frequencies sum to one', note: 'The four bases exhaust the alphabet, so their frequencies add up to 1.' },
      { expr: 'I = N*H', label: 'Information content', note: 'I = N*H' },
      { expr: 'S = I/8', label: 'Storage size', note: 'S = I/8, since a byte holds eight bits.' },
      { expr: 'N = I/H', label: 'Genome length from information content', note: 'N = I/H' }
    ],
    defaultTarget: 'S',
    examples: [
      {
        title: 'Human genome, uniform base composition',
        inputs: { p_A: 0.25, p_C: 0.25, p_G: 0.25, p_T: 0.25, N: 3e9 },
        target: 'S',
        note: 'N = 3e9 bases at 2 bits per base gives I = 6e9 bits = 750 MB; a diploid cell carries both copies, so 1.5 GB.'
      },
      {
        title: 'Escherichia coli, 5 Mb genome',
        inputs: { p_A: 0.25, p_C: 0.25, p_G: 0.25, p_T: 0.25, N: 5e6 },
        target: 'I',
        note: 'A bacterium is 600 times shorter than the human genome: 10 Mbit of information, i.e. 1.25 MB of raw sequence.'
      },
      {
        title: 'Biased composition: 40 % A, 40 % T, 10 % C, 10 % G',
        inputs: { p_A: 0.4, p_C: 0.1, p_G: 0.1, p_T: 0.4, N: 3e9 },
        target: 'H',
        note: 'A skewed composition carries less information per base (about 1.72 instead of 2), so the same 3 Gb genome needs only about 646 MB.'
      },
      {
        title: 'Backwards: genome length that fits a given information content',
        inputs: { H: 2, I: 6e9 },
        target: 'N',
        note: 'Solving N = I/H backwards: 6e9 bits at 2 bits per base is 3e9 bases.'
      }
    ],
    notes:
      '<p><strong>Why Shannon entropy?</strong> Every base is drawn from a four-letter alphabet with probabilities \\(p_A, p_C, p_G, p_T\\). A base occurring with probability \\(p_i\\) carries \\(-\\log_2 p_i\\) bits of surprise, and the average surprise per base is the Shannon entropy \\(H = -\\sum_i p_i \\log_2 p_i\\). With four equally frequent bases each base carries \\(-\\log_2 0.25 = 2\\) bits, which is the maximum for a four-letter alphabet; a biased sequence carries less, because its common bases are cheap to predict.</p><p><strong>The chain.</strong> The frequencies give \\(H\\); multiplying by the length gives the total information \\(I = NH\\) bits; eight bits make a byte, so \\(S = I/8\\) bytes. For the human genome: \\(3 \\times 10^9\\) bases at 2 bits per base is \\(6 \\times 10^9\\) bits, i.e. \\(7.5 \\times 10^8\\) bytes = 750 MB, and a diploid cell stores both copies, so 1.5 GB. For the biased composition in the third example (40 % A, 40 % T, 10 % C, 10 % G) the entropy falls to about 1.72 bits per base, so the same 3 Gb genome holds only \\(5.2 \\times 10^9\\) bits, about 646 MB. Run it backwards: a 1 GB file holds \\(8 \\times 10^9\\) bits, which at 2 bits per base is \\(4 \\times 10^9\\) bases.</p><p><strong>Where the model stops being true.</strong> This is a first-order (one-base) entropy: it ignores repeats, homopolymers and the correlation between neighbouring bases, and a k-th order entropy is always smaller. It is also an information-theoretic bound rather than a file format. A FASTA file spends one byte per base plus newlines and headers, so it is larger than \\(S\\); a 2-bit encoder (BAM, 2bit) stores exactly 2 bits per base whatever the composition; general compressors such as gzip land in between. Annotated genomes add reference and annotation files on top, and raw reads carry quality scores, so a sequencing run yields far more bytes than the genome it reads.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
