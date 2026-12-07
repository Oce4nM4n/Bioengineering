/* BIO2 — Sequence-recognition specificity: how likely a guide RNA is to find a
   second perfect site in a genome, and how often a restriction enzyme cuts. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.sims.register({
    id: 'recognition-specificity',
    name: 'Sequence-recognition specificity explorer',
    topic: 'DNA editing tools',
    topicIds: ['dna-editing-tools'],
    description:
      'How likely is a guide RNA to find a second perfect site in a genome, and how often does a restriction enzyme cut? Move the genome size, guide length, PAM, enzyme length and number of guides and watch the expected number of sites move.',
    model:
      '<p>A genome of \(L\) base pairs holds \(4^L\) possible sequences, so the chance that one position matches a guide <em>and</em> its PAM exactly is \(p_{\mathrm{match}} = 4^{-(n_g + n_{\mathrm{PAM}})}\). Scanning the genome with \(n_{\mathrm{guides}}\) guides gives an expected number of perfect off-target sites \(E_{\mathrm{sites}} = L\,p_{\mathrm{match}}\,n_{\mathrm{guides}}\); such sites are rare and independent, so the chance of at least one hit is \(1 - e^{-E_{\mathrm{sites}}}\).</p>' +
      '<p>A restriction enzyme recognising \(n_{\mathrm{enzyme}}\) bases cuts wherever that word occurs: \(E_{\mathrm{sites}}^{\mathrm{enz}} = L / 4^{n_{\mathrm{enzyme}}}\) cuts per genome.</p>' +
      '<p>Specificity means an expected count of at most 1, which for the guide gives \(n_g^{\mathrm{req}} = \lceil \log_4 L \rceil - n_{\mathrm{PAM}}\): the shortest guide that is unique in a random genome.</p>' +
      '<p>Assumptions: uniform random base composition, no repeats or structural bias, both strands counted once, and off-targets must match <em>perfectly</em> — real Cas9 tolerates several mismatches, so this model flatters the enzyme.</p>',
    params: [
      { id: 'L_genome', label: 'Genome size searched', symbol: 'L', min: 1e6, max: 1e10, step: 1e6, value: 3e9, unit: 'bp', description: 'The genome or plasmid the guide is tested against. Every count scales with L, so a bigger genome demands a longer guide for the same specificity.' },
      { id: 'n_g', label: 'Guide length', symbol: 'n_g', min: 10, max: 30, step: 1, value: 20, unit: 'nt', description: 'How many target nucleotides the guide pairs with. Each extra base divides the expected site count by 4 — length is the cheapest specificity available.' },
      { id: 'n_PAM', label: 'PAM length', symbol: 'n_PAM', min: 1, max: 6, step: 1, value: 2, unit: 'nt', description: 'Bases the enzyme also demands next to the target (NGG for SpCas9). The PAM adds to the exponent, so it is free specificity that shortens the guide you need.' },
      { id: 'n_enzyme', label: 'Restriction site length', symbol: 'n_enzyme', min: 4, max: 12, step: 1, value: 6, unit: 'nt', description: 'Length of the recognition word of the restriction enzyme (6 for BamHI). A 6-cutter is expected once per 4^6 = 4096 bp.' },
      { id: 'n_guides', label: 'Number of guides tested', symbol: 'n_guides', min: 1, max: 100, step: 1, value: 1, unit: '1', description: 'How many guides are screened at once. Off-target risk adds up linearly, so 100 guides carry 100× the risk of one guide.' }
    ],
    compute: function (p) {
      var L = p.L_genome;
      var pMatch = Math.pow(4, -(p.n_g + p.n_PAM));
      var eCrispr = L * pMatch * p.n_guides;
      var eEnz = L / Math.pow(4, p.n_enzyme);
      var nReq = Math.ceil(Math.log(L) / Math.log(4)) - p.n_PAM;
      var nEnzReq = Math.log(L) / Math.log(4);

      var guideCurve = [], g;
      for (g = 6; g <= 34; g++) {
        guideCurve.push([g, L * Math.pow(4, -(g + p.n_PAM)) * p.n_guides]);
      }
      var enzCurve = [], enzSmall = [], e;
      for (e = 4; e <= 18; e++) {
        enzCurve.push([e, L / Math.pow(4, e)]);
        enzSmall.push([e, 1e5 / Math.pow(4, e)]);
      }
      var byGenome = [], byGenomeEnz = [], i, Li;
      for (i = 0; i <= 60; i++) {
        Li = 1e5 * Math.pow(1e5, i / 60);
        byGenome.push([Li, Li * pMatch * p.n_guides]);
        byGenomeEnz.push([Li, Li / Math.pow(4, p.n_enzyme)]);
      }

      return {
        scalars: [
          { label: 'Chance of a perfect match per position', value: pMatch, unit: '1', formula: 'p = 4^-(n_g + n_PAM)' },
          { label: 'Expected CRISPR off-target sites', value: eCrispr, unit: '1', formula: 'E = L * p * n_guides' },
          { label: 'Chance of at least one off-target hit', value: 1 - Math.exp(-eCrispr), unit: '1', formula: '1 - e^(-E)' },
          { label: 'Expected restriction sites', value: eEnz, unit: '1', formula: 'E = L / 4^n_enzyme' },
          { label: 'Shortest guide unique in the genome', value: nReq, unit: 'nt', formula: 'n_g^req = ceil(log4 L) - n_PAM' },
          { label: 'Search space the guide+PAM must beat', value: Math.pow(4, p.n_g + p.n_PAM), unit: '1', formula: '4^(n_g + n_PAM)' }
        ],
        plots: [
          {
            title: 'Expected perfect-match sites vs guide length',
            xLabel: 'Guide length n_g (nt, log)',
            yLabel: 'Expected off-target sites (log)',
            xLog: true,
            yLog: true,
            series: [{ label: 'E = L * 4^-(n_g+n_PAM) * n_guides', points: guideCurve, color: '#0e7490' }],
            markers: [{ x: p.n_g, y: eCrispr, label: 'your guide' }],
            refLines: [
              { y: 1, label: 'E = 1 (unique)', color: '#94a3b8' },
              { x: Math.min(34, Math.max(6, nReq)), label: 'shortest unique guide', color: '#d97706' }
            ]
          },
          {
            title: 'Expected restriction sites vs recognition-site length',
            xLabel: 'Recognition-site length n_enzyme (nt)',
            yLabel: 'Expected sites per genome (log)',
            yLog: true,
            series: [
              { label: 'Genome of ' + L + ' bp', points: enzCurve, color: '#0e7490' },
              { label: 'A 100 kbp chromosome', points: enzSmall, color: '#d97706', dash: '5 4' }
            ],
            markers: [{ x: p.n_enzyme, y: eEnz, label: 'your enzyme' }],
            refLines: [
              { y: 1, label: 'E = 1 (unique)', color: '#94a3b8' },
              { x: Math.min(18, Math.max(4, nEnzReq)), label: 'unique in this genome', color: '#d97706' }
            ]
          },
          {
            title: 'Expected sites vs genome size',
            xLabel: 'Genome size (bp, log)',
            yLabel: 'Expected sites (log)',
            xLog: true,
            yLog: true,
            series: [
              { label: 'CRISPR guide (' + p.n_g + ' nt + ' + p.n_PAM + ' nt PAM)', points: byGenome, color: '#0e7490' },
              { label: 'Restriction enzyme (' + p.n_enzyme + '-cutter)', points: byGenomeEnz, color: '#d97706' }
            ],
            markers: [{ x: L, y: eCrispr, label: 'your genome' }],
            refLines: [{ y: 1, label: 'E = 1', color: '#94a3b8' }]
          }
        ]
      };
    },
    observations: [
      'Every extra base of guide or PAM divides the expected site count by 4: a 20-nt guide with NGG gives p = 4^-22 = 5.7e-14 and only 1.7e-4 sites in a 3 Gb genome.',
      'The E = 1 line is the uniqueness threshold. For 3e9 bp the guide curve crosses it at about 14 nt; a 10-nt guide would still hit ~180 places in a 3 Gb genome and a 6-nt one ~4.6e4.',
      'The PAM is free specificity: with NGG the match must be exact in 22 positions, so the spacer itself can be two bases shorter for the same specificity — which is why 17-20 nt spacers suffice.',
      'Restriction enzymes need a much longer word to be specific: BamHI (6-cutter) cuts a 3 Gb genome about 7.3e5 times, yet a 100 kbp chromosome only 24 times. Same enzyme, completely different outcome.',
      'Risk adds up linearly in the number of guides: 100 guides in a 3 Gb genome give about 0.017 expected off-target hits, and a 10-nt guide would already give thousands.',
      'The guide curve slides one base left for every 4x larger genome (a 10x genome costs ~1.7 bases), because specificity is a ratio of search space to genome size.'
    ],
    conclusions: [
      'Specificity is an information problem: 4^(n_g+n_PAM) possible guide+PAM words are weighed against L base pairs, and a target is unique only when that number exceeds L.',
      'A perfect-match model flatters CRISPR: real Cas9 accepts several mismatches (mostly PAM-distal), so measured off-target rates run orders of magnitude above this prediction — read E = 1 as a floor, not a guarantee.',
      'Whether a cutter is specific depends on the substrate, not on the enzyme: BamHI shreds a bacterial genome but cuts a 100 kbp plasmid only ~24 times, which is why cloning uses short sites and editing uses long guides.',
      'Specificity is bought with length and paid for with risk, so screens that test many guides should lengthen the guide (or use high-fidelity Cas9) instead of adding more guides.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
