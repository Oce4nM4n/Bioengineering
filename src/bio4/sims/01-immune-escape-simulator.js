/* bio4 — immune escape and genome economy simulator.
 *
 * One model, two linked questions: how fast does neutralising potency
 * collapse as a variant circulates, and why is a viral genome so gene-poor?
 * Every number on the screen comes from the four relations in the model box.
 */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var BP_M = 3.4e-10;        // metres of DNA per base pair (3.4 Å)
  var BACTERIAL = 1000;      // genes per megabase in a typical bacterium

  /* Reference genomes for the log-log genome-economy chart. */
  var REFERENCE = [
    { mb: 0.0136, genes: 13 },    // Influenza A
    { mb: 0.169, genes: 150 },     // T4 phage
    { mb: 1.22, genes: 427 },      // Mimivirus (core genome)
    { mb: 4.64, genes: 4300 }      // Escherichia coli
  ];

  function n1(v, dflt) { return (typeof v === 'number' && isFinite(v)) ? v : dflt; }
  function round(v, k) { var f = Math.pow(10, k); return Math.round(v * f) / f; }

  BIO.sims.register({
    id: 'immune-escape-simulator',
    name: 'Immune escape and genome economy simulator',
    topic: 'Viruses',
    topicIds: ['viruses'],
    description:
      'How fast does neutralising potency collapse as a variant circulates, and how gene-poor is a viral genome? Follow the fold-shift escape curve, the neutralisation of a serum at 1:d, and the virus\'s point on the log-log genome-size versus gene-count chart beside bacteria and Mimivirus.',
    params: [
      { id: 'F0', label: 'Fold shift of the first variant', symbol: 'F₀', min: 1, max: 20, step: 0.1, value: 4.4, unit: '×', description: 'How many-fold harder the first circulating variant is to neutralise than wild type. Omicron BA.1 ≈ 4.4.' },
      { id: 's_esc', label: 'Fold gain per generation', symbol: 's_esc', min: 0, max: 0.1, step: 0.002, value: 0.02, unit: 'per gen', description: 'Extra fold of escape gained per generation of circulation; 0.02 = 2 % per generation.' },
      { id: 'n', label: 'Generations circulating', symbol: 'n', min: 0, max: 120, step: 1, value: 30, unit: 'gen', description: 'How many generations the lineage has spent in the population.' },
      { id: 'd', label: 'Serum dilution tested', symbol: 'd', min: 10, max: 100000, step: 10, value: 800, unit: '1:d', description: 'Dilution of the serum being tested (1:d).' },
      { id: 'd_WT', label: 'Wild-type neutralising titre', symbol: 'd_WT', min: 10, max: 100000, step: 10, value: 800, unit: '1:d', description: 'Dilution at which the same serum still neutralises wild type.' },
      { id: 'N_bp', label: 'Genome length', symbol: 'N_bp', min: 1000, max: 2000000, step: 1000, value: 100000, unit: 'bp', description: 'Genome length in base pairs.' },
      { id: 'N_genes', label: 'Protein-coding genes', symbol: 'N_genes', min: 1, max: 2000, step: 1, value: 10, unit: 'genes', description: 'Number of protein-coding genes.' }
    ],

    compute: function (p) {
      var F0 = n1(p.F0, 1);
      var s = n1(p.s_esc, 0);
      var n = Math.max(0, Math.round(n1(p.n, 0)));
      var d = Math.max(1e-9, n1(p.d, 1));
      var dWT = Math.max(1e-9, n1(p.d_WT, 1));
      var Nbp = Math.max(1, n1(p.N_bp, 1));
      var Ng = Math.max(1, Math.round(n1(p.N_genes, 1)));

      function foldAt(g) { return F0 * Math.pow(1 + s, g); }

      var F = foldAt(n);
      var dVar = dWT / F;
      var neutVar = 100 / (1 + F * d / dWT);
      var neutWT = 100 / (1 + d / dWT);

      var Lu = Nbp * BP_M * 1e6;      // genome length in µm
      var rho = Ng / Lu;              // genes per µm of genome
      var perMb = Ng / (Nbp / 1e6);   // genes per megabase

      var nEnd = Math.max(1, n);
      var esc = [], neutV = [], neutW = [], g;
      for (g = 0; g <= nEnd; g++) {
        var fg = foldAt(g);
        esc.push([g, round(fg, 3)]);
        neutV.push([g, round(100 / (1 + fg * d / dWT), 2)]);
        neutW.push([g, round(neutWT, 2)]);
      }

      var genomes = [[Nbp / 1e6, Ng]];
      REFERENCE.forEach(function (r) { genomes.push([r.mb, r.genes]); });
      var guide = [], x;
      for (x = 0.005; x <= 10; x *= 2) guide.push([round(x, 4), round(BACTERIAL * x, 1)]);

      /* the same serum read along the dilution axis */
      var dil = [], dilVar = [], j, dd;
      for (j = 0; j <= 40; j++) {
        dd = 10 * Math.pow(10000, j / 40);
        dil.push([dd, 100 / (1 + dd / dWT)]);
        dilVar.push([dd, 100 / (1 + (F * dd) / dWT)]);
      }

      /* Mimivirus as the reference density: 427 core genes in 1.22 Mb */
      var mimi = REFERENCE[2];
      var mimiUm = mimi.mb * 1e6 * BP_M * 1e6;   /* genome length in µm */
      var rhoMimi = mimi.genes / mimiUm;          /* genes per µm */

      return {
        scalars: [
          { label: 'Fold shift after n generations', value: round(F, 3), unit: '×', formula: 'F(n) = F0(1+s_esc)^n', note: 'How much harder the variant is to neutralise than wild type.' },
          { label: 'Titre that still neutralises the variant', value: round(dVar, 1), unit: '1:d', formula: 'd_variant = d_WT/F(n)' },
          { label: 'Neutralisation of the variant', value: round(neutVar, 1), unit: '%', formula: '100/(1 + F(n)·d/d_WT)' },
          { label: 'Neutralisation of wild type', value: round(neutWT, 1), unit: '%', formula: '100/(1 + d/d_WT)' },
          { label: 'Genome length', value: round(Lu, 2), unit: 'µm', formula: 'L_genome = N_bp·3.4e-10 m' },
          { label: 'Gene density ρ', value: round(rho, 4), unit: 'genes/µm', formula: 'ρ = N_genes/L_genome', note: 'The slide\'s ρ axis: 0.29 for this virus against 1.03 for Mimivirus.' },
          { label: 'Coding density', value: round(perMb, 1), unit: 'genes/Mb', formula: 'N_genes/(N_bp/1e6)', note: 'A typical bacterium runs at about 1000 genes/Mb.' },
          { label: 'Density relative to Mimivirus', value: round(rho / rhoMimi, 3), unit: '×', formula: 'ρ_virus/ρ_Mimivirus', note: 'Mimivirus = ' + round(rhoMimi, 2) + ' genes per µm (1.22 Mb, 427 core genes).' }
        ],
        plots: [
          { title: 'Fold-shift escape curve', xLabel: 'generations circulating, n', yLabel: 'fold shift F(n)',
            series: [{ label: 'F(n) = F0(1+s_esc)^n', points: esc, type: 'line' }],
            refLines: [{ y: 4.4, label: 'slide: 4.4×' }, { y: 30.5, label: 'slide: 30.5×' }] },
          { title: 'Neutralisation of the serum at 1:d', xLabel: 'generations circulating, n', yLabel: '% neutralisation',
            series: [{ label: 'variant', points: neutV, type: 'line' }, { label: 'wild type', points: neutW, type: 'line' }] },
          { title: 'The same serum read along the dilution axis', xLabel: 'serum dilution 1:d', yLabel: '% neutralisation', xLog: true,
            series: [{ label: 'wild type', points: dil, type: 'line' }, { label: 'variant after ' + nEnd + ' generations', points: dilVar, type: 'line' }],
            refLines: [{ y: 50, label: '50 % neutralisation' }] },
          { title: 'Genome economy: genome size versus gene count', xLabel: 'genome length (Mb)', yLabel: 'protein-coding genes', xLog: true, yLog: true,
            series: [{ label: 'this virus and reference genomes', points: genomes, type: 'scatter' },
                     { label: 'bacterial density (1 gene per kb)', points: guide, type: 'line' }] }
        ],
        extra: { neutVar: neutVar, neutWT: neutWT, F: F }
      };
    },

    /* A neutralisation bar for the chosen serum: the number the slide shows. */
    custom: function (container, p, result) {
      var doc = root.document;
      if (!doc || !result.extra) return;
      var box = doc.createElement('div');
      box.style.margin = '0 0 1rem 0';
      var title = doc.createElement('h5');
      title.textContent = 'Neutralisation at serum 1:' + p.d;
      box.appendChild(title);
      [['variant', result.extra.neutVar, '#c2410c'], ['wild type', result.extra.neutWT, '#0f766e']].forEach(function (row) {
        var lab = doc.createElement('div');
        lab.style.font = '0.9rem/1.4 system-ui, sans-serif';
        lab.style.margin = '0.4rem 0 0.15rem 0';
        lab.textContent = row[0] + ': ' + row[1].toFixed(1) + ' %';
        var bar = doc.createElement('div');
        bar.style.background = '#e5e7eb';
        bar.style.borderRadius = '3px';
        bar.style.height = '14px';
        bar.style.overflow = 'hidden';
        var fill = doc.createElement('div');
        fill.style.background = row[2];
        fill.style.height = '100%';
        fill.style.width = Math.max(0, Math.min(100, row[1])) + '%';
        bar.appendChild(fill);
        box.appendChild(lab);
        box.appendChild(bar);
      });
      container.appendChild(box);
    },

    model:
      '<p><strong>Escape.</strong> A variant that is \\(F\\)-fold harder to neutralise than wild type keeps that disadvantage as it spreads: \\(F(n) = F_0(1+s_{esc})^n\\). The titre that still neutralises it is \\(d_{variant}(n) = d_{WT}/F(n)\\), so a serum at \\(1:d\\) neutralises the variant to \\(100/(1 + F(n)\\,d/d_{WT})\\) %. Read the other way round, at a fixed serum the variant needs \\(F\\) times more antibody, so every fold of escape costs exactly one more dilution step of titre.</p>' +
      '<p><strong>Genome economy.</strong> DNA is 0.34 nm per base pair, so \\(L_{genome} = N_{bp}\\times 3.4\\times10^{-10}\\) m and the gene density is \\(\\rho = N_{genes}/L_{genome}\\), quoted per µm of genome: a 1.2 Mb Mimivirus genome is ~415 µm of DNA, which is why its 427 core genes give \\(\\rho = 1.03\\) against this virus’s 0.29.</p>' +
      '<p>The antibody panel on the slide is the motivation: of those antibodies only S309 still holds against the variant, and these numbers reproduce why a serum that fully neutralises wild type at 1:800 is down to about 11 % on the variant.</p>',

    observations: [
      'With s_esc = 0.02 and n = 30 the fold shift reaches 8.0, the variant titre collapses from 1:800 to 1:100, and the same serum now neutralises only 11 %.',
      'Drag d down from 800: neutralisation falls as 1/(1 + F·d/d_WT), so every extra fold of escape costs one more dilution step of titre.',
      'Set d = d_WT and the variant curve starts below the wild-type curve from generation 0 — that serum was never going to hold the variant.',
      'Raise F0 and the neutralisation curve drops faster than the escape curve climbs: what matters clinically is the titre that is left, not the fold shift.',
      'On the log-log chart, move N_bp and N_genes: the virus\'s point slides while bacteria and Mimivirus stay put. The gap between the virus and the 1-gene-per-kb line is the genome economy.',
      'The two neutralisation curves are the same curve shifted along the dilution axis: the variant needs 1:d_WT/F(n) = 1:100 for 50 % neutralisation, so a serum that was diagnostic against the parent strain is uninformative against the variant.'
    ],

    conclusions: [
      'Potency collapses fast: a 2 % per-generation gain in fold shift is only 8× in 30 generations, yet it turns a 1:800 serum into an 11 % neutraliser.',
      'The escape is exponential, so the collapse is not linear in time: the first ten generations cost little titre, the last ten cost a lot.',
      'Viral genomes are gene-poor: this virus carries about 100 genes per megabase, ten times below a bacterium and under a third of Mimivirus\'s density.',
      'A big genome buys a bigger immune shield, but at a high replication cost — which is why viruses stay small and gene-poor.',
      'What matters clinically is the dilution series: a serum is usable only if it still neutralises at a dilution you can prepare, and every fold shift of escape costs exactly one dilution step of titre.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
