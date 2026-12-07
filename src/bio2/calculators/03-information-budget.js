/* 03-information-budget.js — how many bytes it takes to describe one cell, and how dense that information is per unit volume. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'cell-information-budget',
    name: 'Information budget of a cell',
    topic: 'Information content of a cell',
    topicIds: ['information-content-of-cell'],
    description:
      'Turns a genome length or one layer of the cell (transcriptome, proteome, metabolome) into a number of bytes, then into gigabytes per cubic metre of cell volume. It also converts molecule counts to concentration and sizes the ribosome pool a cell needs to rebuild itself in one doubling time.',
    variables: {
      n: { label: 'Species in the layer', unit: '', symbol: 'n', desc: 'How many distinct species (genes, mRNAs, proteins, metabolites) the layer holds.' },
      l: { label: 'Length per species', unit: '', symbol: 'ℓ', desc: 'Characters per species: bp for DNA, nt for RNA, aa for protein.' },
      q: { label: 'Alphabet size', unit: '', symbol: 'q', desc: 'Symbols per character: 4 for DNA and RNA, 20 for amino acids.', min: 2, max: 20 },
      Cmax: { label: 'Maximum copy number', unit: 'molecules', display: 'molecules', symbol: 'C_max', desc: 'Largest number of copies of any one species in the layer.', min: 1 },
      Cbits: { label: 'Copy-number bits per species', unit: 'bit', display: 'bit', symbol: 'C_bits', desc: 'Bits needed to write down a copy number up to C_max: ceil(log2 C_max).' },
      Ibits: { label: 'Layer information content', unit: 'bit', display: 'bit', symbol: 'I_bits', desc: 'Information needed to write the layer down, in bits.' },
      Ibytes: { label: 'Layer information content', unit: 'byte', display: 'byte', symbol: 'I_bytes', desc: 'The same information in bytes (8 bits per byte).' },
      Gbytes: { label: 'Genome in bytes', unit: 'byte', display: 'byte', symbol: 'G_bytes', desc: 'Bytes of genome: two bits per base pair, eight bits per byte, so N_bp/4. This is the layer formula with n = 1, q = 4 and no copy-number term.' },
      Nbp: { label: 'Genome length', unit: '', symbol: 'N_bp', desc: 'Base pairs in one haploid genome.' },
      d: { label: 'Cell diameter', unit: 'm', display: 'µm', symbol: 'd', desc: 'Diameter of the spherical cell used for the volume.' },
      V: { label: 'Cell volume', unit: 'm³', display: 'm³', symbol: 'V', desc: 'Volume of the cell, pi*d^3/6.' },
      rhoL: { label: 'Layer data density', unit: '', symbol: 'ρ_L', desc: 'Bytes of the layer per unit cell volume, in GB/m³ (1 GB = 1e9 bytes).' },
      rhoV: { label: 'Genome data density', unit: '', symbol: 'ρ_V', desc: 'Genome bytes per unit cell volume, in GB/m³ (1 GB = 1e9 bytes).' },
      dcell: { label: 'Cell diameter (packing)', unit: 'm', display: 'µm', symbol: 'd_cell', desc: 'Diameter of the cell that holds the genome.' },
      dnuc: { label: 'Nucleus diameter', unit: 'm', display: 'µm', symbol: 'd_nucleus', desc: 'Diameter of the compartment the genome is packed into.' },
      rhoVp: { label: 'Packed genome data density', unit: '', symbol: 'ρ_V^packed', desc: 'Genome density inside the nucleus, in GB/m³.' },
      N: { label: 'Molecules per cell', unit: 'molecules', display: 'molecules', symbol: 'N', desc: 'Number of molecules of one species in the cell.' },
      c: { label: 'Concentration', unit: 'mol/L', display: 'mM', symbol: 'c', desc: 'Molar concentration of those molecules.' },
      Nrib: { label: 'Ribosomes needed', unit: '', symbol: 'N_rib', desc: 'Ribosomes required to rebuild the protein layer in one doubling time.' },
      r: { label: 'Ribosome synthesis rate', unit: '', symbol: 'r', desc: 'Amino acids per ribosome per second (15 aa/s for E. coli).', min: 1 },
      t: { label: 'Doubling time', unit: 's', display: 's', symbol: 't', desc: 'Time between two divisions (1440 s for E. coli).', min: 1 }
    },
    constants: { NA: 6.02214076e23, pi: Math.PI },
    equations: [
      { expr: 'Cbits = ceil(log2(Cmax))', label: 'Copy-number bits', note: 'C_bits = ceil(log2 C_max)' },
      { expr: 'Ibits = n*(l*log2(q) + Cbits)', label: 'Information content of a layer', note: 'I_bits = n(l log2 q + ceil(log2 C_max))' },
      { expr: 'Ibytes = Ibits/8', label: 'Bytes needed for one layer', note: 'I_bytes = I_bits/8' },
      { expr: 'Gbytes = Nbp/4', label: 'Genome bytes', note: 'G_bytes = N_bp/4 (two bits per base pair, eight bits per byte, no copy-number term)' },
      { expr: 'V = pi*d^3/6', label: 'Cell volume', note: 'V = pi d^3 / 6' },
      { expr: 'rhoL = Ibytes/(V*1e9)', label: 'Layer data density', note: 'rho_L = I_bytes / V, in GB/m^3 (1 GB = 1e9 bytes)' },
      { expr: 'rhoV = Gbytes/(V*1e9)', label: 'Genome data density', note: 'rho_V = G_bytes / V, in GB/m^3 (1 GB = 1e9 bytes)' },
      { expr: 'rhoVp = rhoV*(dcell/dnuc)^3', label: 'Packed data density', note: 'rho_V^packed = rho_V (d_cell/d_nucleus)^3' },
      { expr: 'c = N/(NA*V*1000)', label: 'Concentration', note: 'c = N/(N_A V), with V in m^3, so x1000 turns m^3 into litres' },
      { expr: 'Nrib = N*l/(r*t)', label: 'Ribosomes needed', note: 'N_rib = N_protein l_aa/(r t)' }
    ],
    defaultTarget: 'Ibytes',
    examples: [
      {
        title: 'E. coli — bytes of DNA in one cell',
        inputs: { Nbp: 4.6e6, d: 1e-6 },
        target: 'Gbytes',
        note: 'A 4.6 Mbp haploid genome in a 1 µm cell: 1.15e6 bytes of DNA.'
      },
      {
        title: 'E. coli — the transcriptome as an information layer',
        inputs: { n: 1800, l: 1000, q: 4, Cmax: 3 },
        target: 'Ibytes',
        note: '1800 mRNAs of 1000 nt over a 4-symbol alphabet, at most 3 copies each: 4.5e5 bytes.'
      },
      {
        title: 'Human genome packed into the nucleus',
        inputs: { Nbp: 6.3e9, d: 5e-5, dcell: 5e-5, dnuc: 1e-5 },
        target: 'rhoVp',
        note: 'A 6.3 Gbp genome in a 50 µm cell, packed into a 10 µm nucleus: 125 times denser.'
      },
      {
        title: 'A million molecules in a 1 µm bacterium',
        inputs: { N: 1e6, d: 1e-6 },
        target: 'c',
        note: '1e6 molecules in a volume of 5.24e-16 L: 3.2 mM.'
      },
      {
        title: 'Ribosomes needed to rebuild the E. coli proteome',
        inputs: { N: 3e6, l: 300, r: 15, t: 1440 },
        target: 'Nrib',
        note: '3e6 copies of a 300 aa protein, rebuilt in one 1440 s doubling time.'
      }
    ],
    notes:
      '<p><strong>What is counted.</strong> Every species in a layer has to be written down: \\(n\\) species, each \\(\\ell\\) characters over an alphabet of \\(q\\) symbols (\\(4\\) for DNA and RNA, \\(20\\) for amino acids), plus the copy number of that species, which needs \\(\\lceil \\log_2 C_{\\max}\\rceil\\) bits. So \\(I_{\\mathrm{bits}} = n(\\ell\\log_2 q + \\lceil \\log_2 C_{\\max}\\rceil)\\) and \\(I_{\\mathrm{bytes}} = I_{\\mathrm{bits}}/8\\). The genome is the special case: \\(q=4\\), no copy-number term, so \\(G_{\\mathrm{bytes}} = N_{\\mathrm{bp}}/4\\) — four bases per byte, the entropy limit for uniform DNA. The two quantities are kept apart because the genome carries no copy-number term and the layers do: the DNA is \\(1.15\\times10^6\\) B, the transcriptome \\(4.5\\times10^5\\) B, and they are added only when the whole cell is counted.</p><p><strong>E. coli, layer by layer.</strong> Genome \\(4.6\\times10^6\\) bp gives \\(1.15\\times10^6\\) B. Transcriptome: \\(1800\\) mRNAs of \\(1000\\) nt, \\(q=4\\), \\(C_{\\max}=3\\): \\(1800\\times(2000+2)=3.60\\times10^6\\) bits, so \\(4.5\\times10^5\\) B. Proteome: \\(2300\\) proteins of \\(300\\) aa, \\(q=20\\), \\(C_{\\max}=3\\times10^5\\): \\(2300\\times(1296.6+19)=3.03\\times10^6\\) bits, so \\(3.8\\times10^5\\) B. Metabolome: \\(100\\) species, \\(C_{\\max}=10^6\\): \\(100\\times(2+20)=2200\\) bits, so \\(2.8\\times10^2\\) B. Total \\(\\approx 1.98\\times10^6\\) B (about 2 MB), \\(58\\%\\) of it DNA.</p><p><strong>How dense is that?</strong> A \\(1\\,\\mu\\)m bacterium has \\(V=\\pi d^3/6 = 5.24\\times10^{-19}\\,\\mathrm{m}^3\\), so the DNA alone is \\(1.15\\times10^6\\) B in that volume: \\(\\rho_V = 2.2\\times10^{15}\\) GB/m³, and adding the layers brings the whole cell to about \\(3.8\\times10^{15}\\) GB/m³. A human cell (\\(50\\,\\mu\\)m, \\(V=6.5\\times10^{-14}\\,\\mathrm{m}^3\\)) with \\(1.6\\) GB of genome gives \\(2.4\\times10^{13}\\) GB/m³; shrink the genome into a \\(10\\,\\mu\\)m nucleus and the density rises by \\((50/10)^3=125\\) to \\(3.0\\times10^{15}\\) GB/m³ — the same order as the bacterial cell, which is why the nucleus is such an efficient data store.</p><p><strong>Concentration and ribosomes.</strong> \\(10^6\\) molecules in a \\(1\\,\\mu\\)m bacterium occupy \\(5.24\\times10^{-16}\\) L, so \\(c = 10^6/(6.022\\times10^{23}\\times5.24\\times10^{-16}) = 3.2\\) mM. Rebuilding \\(3\\times10^6\\) copies of a 300 aa protein within one 1440 s doubling time at 15 aa/s per ribosome needs \\(N_{\\mathrm{rib}} = 3\\times10^6\\times300/(15\\times1440) \\approx 4.2\\times10^4\\) ribosomes.</p><p><strong>Where it breaks.</strong> \\(N_{\\mathrm{bp}}/4\\) is the entropy limit for <em>uniform</em> DNA; real genomes are non-uniform and are never stored raw. Copy numbers are not constant across a layer and \\(C_{\\max}\\) is a worst case, so the transcriptome is counted as if every transcript were present in triplicate. Most of all, this is what it takes to <em>write the cell down once</em>, not what the cell has to store: the genome is a compressed, shared, mutable program, and the densities above ignore the copy-number structure of the cytoplasm and the space chromatin really takes up.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
