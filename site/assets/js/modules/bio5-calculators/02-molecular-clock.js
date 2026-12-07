/* bio5 — rRNA molecular clock: turns the distance between two aligned rRNA (16S) sequences into a time since divergence, and back again. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'calc-molecular-clock',
    name: 'rRNA molecular clock and divergence time',
    topic: 'Microbial Taxonomy',
    topicIds: ['microbial-taxonomy', 'evolution-and-gene-transfer'],
    description:
      'Turns the distance between two aligned rRNA (16S) sequences into a time since divergence, using a clock rate in substitutions per site per year. It solves in either direction: for the divergence time, for the normalised distance, or for the clock rate itself.',
    variables: {
      D: {
        label: 'Differing positions', unit: '', display: '', symbol: 'D',
        desc: 'Number of aligned positions at which the two sequences differ. Cannot exceed the aligned length.',
        positive: true, integer: true
      },
      L: {
        label: 'Aligned length', unit: '', display: '', symbol: 'L',
        desc: 'Number of positions compared: aligned, unambiguous positions present in both sequences.',
        positive: true, integer: true
      },
      d: {
        label: 'Divergence per site', unit: '', display: '%', symbol: 'd',
        desc: 'Normalised divergence D/L, shown as the percentage of sites that differ.',
        positive: true, max: 1
      },
      r: {
        label: 'Clock rate', unit: '', display: '', symbol: 'r',
        desc: 'Substitutions per site per year in the rRNA gene, entered as a plain number (about 1.2 × 10⁻⁹ for 16S).',
        positive: true
      },
      t: {
        label: 'Time since divergence', unit: 'a', display: 'a', symbol: 't',
        desc: 'Years since the two lineages last shared a common ancestor. The unit a is the SI annum; divide by 10⁶ for Myr.',
        positive: true
      }
    },
    constants: {},
    equations: [
      { expr: 'd = D/L', label: 'Normalised divergence', note: 'd = D/L; as a percentage d(%) = 100·D/L.' },
      { expr: 't = d/(2*r)', label: 'Divergence time', note: 't = d/(2r) for two lineages compared back to their common ancestor.' },
      { expr: 'r = d/(2*t)', label: 'Clock rate', note: 'r = d/(2t).' }
    ],
    defaultTarget: 't',
    examples: [
      {
        title: '16S alignment: 12 differences in 900 nt',
        inputs: { D: 12, L: 900, r: 1.2e-9 },
        target: 't',
        note: 'The standard case: 12 substitutions in a 900-nt 16S gene with r = 1.2 × 10⁻⁹ subs/site/yr gives d = 1.33 % and t ≈ 5.6 Myr.'
      },
      {
        title: 'How far apart are the two species? (d only)',
        inputs: { D: 35, L: 1450 },
        target: 'd',
        note: '35 differences in a 1450-nt 16S alignment is 2.41 % divergence per site, a typical distance between two bacterial species.'
      },
      {
        title: 'Back-calculate the clock rate',
        inputs: { D: 20, L: 1000, t: 8e6 },
        target: 'r',
        note: 'A 2 % difference accumulated over 8 Myr implies r = 1.25 × 10⁻⁹ subs/site/yr, close to the classical 16S rate.'
      },
      {
        title: 'How long must the alignment be? (L only)',
        inputs: { D: 40, d: 0.025 },
        target: 'L',
        note: 'If 40 substitutions correspond to 2.5 % divergence, the sequences must have been compared over 1600 aligned positions.'
      }
    ],
    notes:
      '<p><strong>Why the factor of two.</strong> A clock rate \\(r\\) means a lineage accumulates \\(r\\) substitutions per site per year. Two lineages that last shared a common ancestor \\(t\\) years ago have each been evolving on their own since then, so each has accumulated about \\(rt\\) differences per site and the pair differs by \\(d = 2rt\\) per site. Inverting gives \\(t = d/(2r)\\).</p>' +
      '<p><strong>Two-sided versus one-sided.</strong> The factor 2 assumes both lineages have been evolving at the same rate since the split. Compare one of them with an <em>outgroup</em> lying outside the pair: only the ingroup has evolved on its own since the split, so the same distance gives \\(t = d/r\\) — twice the age, 11.1 Myr instead of 5.6 Myr for the numbers below.</p>' +
      '<p><strong>The arithmetic.</strong> 12 differences over 900 aligned positions give \\(d = 12/900 = 0.0133\\) per site (1.33 %). With \\(r = 1.2 \\times 10^{-9}\\) subs/site/yr, \\(t = 0.0133/(2 \\times 1.2 \\times 10^{-9}) = 5.6 \\times 10^{6}\\) yr, i.e. about 5.6 Myr (5.56 Myr exactly). The rate is entered as a plain number of substitutions per site per year; the time comes out in years (annum), so divide by \\(10^{6}\\) for Myr.</p>' +
      '<p><strong>Where the model stops being true.</strong></p>' +
      '<ul>' +
      '<li><strong>The clock is not perfectly constant.</strong> The rate differs between lineages, between genes and between epochs, so a single average \\(r\\) hides a real spread; the estimate is only as good as the rate you feed in.</li>' +
      '<li><strong>Saturation.</strong> At large distances the same site can be substituted more than once, so the observed \\(D\\) under-counts the changes that actually happened: \\(d\\) saturates and old splits become indistinguishable. This is why 16S works for deep phylogeny but not for very old divergences.</li>' +
      '<li><strong>Gene tree is not always organism tree.</strong> rRNA itself is rarely transferred, but lateral gene transfer in general means a single gene can follow a different history from the organism carrying it.</li>' +
      '<li><strong>Alignment artefacts.</strong> Only aligned, unambiguous positions count: gaps, indels, ambiguous bases and differences in gene copy number all change \\(D\\), and some bacteria carry several divergent copies of the rRNA operon.</li>' +
      '<li><strong>Resolution.</strong> 16S evolves slowly, so it dates deep splits but cannot separate species that split only a few million years ago; a faster-evolving marker is needed for recent divergences.</li>' +
      '</ul>' +
      '<p>Only substitutions in aligned positions are counted, so \\(D\\) can never exceed the aligned length \\(L\\). If your \\(d\\) comes out above 1 the alignment has been mis-specified.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
