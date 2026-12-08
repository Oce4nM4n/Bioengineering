/* 14-ecoli-ribosomes.js — ribosomes an E. coli cell needs to copy its proteome.
 *
 * About 15 % of the total mass of an E. coli cell is protein with an average
 * molecular weight of 40 kDa. An E. coli cell has linear dimensions of ca. 1
 * µm and a density close to that of water. How many ribosomes does the cell
 * need to copy its entire proteome in 20 min, at ca. 15 aa/s per ribosome?
 *
 * The cell is modelled as a sphere of diameter L: its mass comes from the
 * density, the protein fraction gives the protein mass, the average molecular
 * weight (via Avogadro's number) gives the mass of one protein and hence the
 * protein count, the average protein length gives the total residues to
 * synthesise, and dividing by the copying time and the per-ribosome rate
 * gives the ribosome count.
 *
 * The equations form a single chain, so any variable is solvable from any
 * others: ribosomes, copying time, synthesis rate, cell size, fraction, etc.
 * Assumes an average protein length of about 300 aa (made a variable).
 *
 * Convention: every value is in the variable's CANONICAL unit.
 */

(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'bio1-ecoli-ribosomes',
    name: 'Ribosomes to copy an E. coli proteome',
    topic: 'Physical constraints and biomimicry',
    topicIds: ['physical-constraints-and-biomimicry'],
    description:
      'Models an E. coli cell as a sphere of linear dimension L, works out its mass from the density (close to water), takes the protein mass fraction, converts protein mass into a protein count via the average molecular weight and Avogadro\'s number, multiplies by the average protein length to get the residues to synthesise, and divides by the copying time and the per-ribosome synthesis rate to get the ribosome count. Answer: about 2 × 10⁴ ribosomes, in line with the ~2 × 10⁴ ribosomes found in a real E. coli cell.',
    variables: {
      L: { label: 'Cell linear dimension', unit: 'm', display: 'µm', symbol: 'L', desc: 'Cell size, modelled as a sphere of diameter L. E. coli is about 1 µm long.', positive: true },
      density: { label: 'Cell density', unit: 'kg/m³', display: 'kg/m³', symbol: 'ρ', desc: 'Close to that of water: 1000 kg/m³ = 1 g/mL, so 1 µm³ of cell has a mass of about 1 pg.', positive: true },
      proteinMassFraction: { label: 'Protein mass fraction', unit: '', display: '', symbol: 'f', desc: 'Fraction of the cell mass that is protein. About 0.15, i.e. 15 %.', positive: true },
      avgProteinMW: { label: 'Average protein molecular weight', unit: 'g/mol', display: 'kDa', symbol: 'M', desc: 'Average protein molecular weight in g/mol; 40 kDa = 40 000 g/mol here.', positive: true },
      avgProteinLength: { label: 'Average protein length', unit: '', display: '', symbol: 'ℓ', desc: 'Residues per protein, a pure number (dimensionless). About 300 aa.', positive: true },
      synthesisRateAAPerSec: { label: 'Ribosomal synthesis rate', unit: '1/s', display: '1/s', symbol: 'v', desc: 'Amino acids added per ribosome per second. About 15 aa/s.', positive: true },
      copyTime: { label: 'Copying time', unit: 's', display: 'min', symbol: 't', desc: 'Time allowed to copy the whole proteome. 20 min = 1200 s here.', positive: true },
      ribosomes: { label: 'Ribosomes needed', unit: '', display: '', symbol: 'R', desc: 'Ribosomes the cell must run in parallel to copy its proteome in the allowed time.', positive: true },
      cellVolume: { label: 'Cell volume', unit: 'm³', display: 'µm³', symbol: 'V', desc: 'Volume of the spherical cell, V = 4/3·π·(L/2)³.', positive: true },
      cellMass: { label: 'Cell mass', unit: 'kg', display: 'pg', symbol: 'm', desc: 'Mass of the whole cell, m = ρV.', positive: true },
      proteinMass: { label: 'Protein mass', unit: 'g', display: 'g', symbol: 'm_p', desc: 'Total mass of protein in the cell, f·m (kg converted to grams).', positive: true },
      massPerProtein: { label: 'Mass of one protein', unit: 'g', display: 'g', symbol: 'm_protein', desc: 'Mass of one average protein molecule, M/N_A grams.', positive: true },
      numProteins: { label: 'Number of proteins', unit: '', display: '', symbol: 'n_p', desc: 'Protein molecules in the cell, protein mass divided by mass per protein.', positive: true },
      totalAA: { label: 'Amino acids to synthesise', unit: '', display: '', symbol: 'aa_tot', desc: 'Total residues in the proteome, protein count times average length.', positive: true },
      aaPerSec: { label: 'Required synthesis throughput', unit: '1/s', display: '1/s', symbol: 'J_aa', desc: 'Amino acids per second the ribosomes must deliver, total residues divided by copying time.', positive: true }
    },
    constants: {
      pi: Math.PI,
      N_A: 6.022e23
    },
    equations: [
      { expr: 'cellVolume = 4/3*pi*(L/2)^3', label: 'Cell volume (sphere)', note: 'V = 4/3·π·(L/2)³' },
      { expr: 'cellMass = density*cellVolume', label: 'Cell mass', note: 'm = ρV' },
      { expr: 'proteinMass = cellMass*1000*proteinMassFraction', label: 'Protein mass', note: 'cell mass kg → grams, times the protein fraction' },
      { expr: 'massPerProtein = avgProteinMW/N_A', label: 'Mass of one protein', note: 'm_protein = M/N_A grams per molecule' },
      { expr: 'numProteins = proteinMass/massPerProtein', label: 'Number of proteins', note: 'protein molecules in the cell' },
      { expr: 'totalAA = numProteins*avgProteinLength', label: 'Amino acids to synthesise', note: 'residues in the whole proteome' },
      { expr: 'aaPerSec = totalAA/copyTime', label: 'Required synthesis throughput', note: 'amino acids per second the ribosomes must deliver' },
      { expr: 'ribosomes = aaPerSec/synthesisRateAAPerSec', label: 'Ribosomes needed', note: 'R = (aa/s required) ÷ (aa/s per ribosome)' }
    ],
    defaultTarget: 'ribosomes',
    examples: [
      {
        title: 'E. coli proteome: 1 µm cell, 15 % protein, 40 kDa at 300 aa, 15 aa/s, 20 min',
        inputs: { L: 1e-6, density: 1000, proteinMassFraction: 0.15, avgProteinMW: 40000, avgProteinLength: 300, synthesisRateAAPerSec: 15, copyTime: 1200 },
        target: 'ribosomes',
        note: 'V ≈ 5.24 × 10⁻¹⁹ m³, cell mass ≈ 0.52 pg, protein mass ≈ 7.85 × 10⁻¹⁴ g ≈ 1.18 × 10⁶ proteins ≈ 3.55 × 10⁸ amino acids; required throughput ≈ 2.96 × 10⁵ aa/s, so about 1.97 × 10⁴ ribosomes — of order the ~2 × 10⁴ ribosomes per real E. coli cell.'
      },
      {
        title: 'Work backwards: copying time with 2 × 10⁴ ribosomes',
        inputs: { L: 1e-6, density: 1000, proteinMassFraction: 0.15, avgProteinMW: 40000, avgProteinLength: 300, synthesisRateAAPerSec: 15, ribosomes: 2e4 },
        target: 'copyTime',
        note: '2 × 10⁴ ribosomes deliver 3 × 10⁵ aa/s, so 3.55 × 10⁸ amino acids take ≈ 1.18 × 10³ s ≈ 19.7 min — close to the 20 min division time.'
      }
    ],
    notes:
      '<p><strong>What it computes.</strong> Treat the cell as a sphere of linear dimension \\(L\\). Its volume is \\(V = \\frac43\\pi(L/2)^3\\) and, at a density \\(\\rho\\) close to water (\\(1000\\,\\mathrm{kg/m^3}\\)), its mass is \\(m = \\rho V\\) — about \\(0.5\\,\\mathrm{pg}\\) for a 1 µm cell, i.e. of order 1 pg since 1 µm³ of water has a mass of 1 pg. A protein fraction \\(f\\) (about 0.15) gives the protein mass; divided by the mass of one average protein (\\(M/N_A\\), \\(M\\) in g/mol, \\(N_A = 6.022 \\times 10^{23}\\,\\mathrm{mol^{-1}}\\)) that gives the protein count; times the average length \\(\\ell\\) (about 300 aa) gives the residues to copy; divided by the copying time \\(t\\) (1200 s) that is the required throughput; divided by the per-ribosome rate (about 15 aa/s) gives the ribosome count \\(R\\).</p>' +
      '<p><strong>Worked numbers</strong> (\\(L = 1\\,\\mu\\)m, \\(f = 0.15\\), \\(M = 40\\) kDa, \\(\\ell = 300\\) aa, 15 aa/s, \\(t = 20\\) min): \\(V \\approx 5.24 \\times 10^{-19}\\) m³, \\(m \\approx 5.24 \\times 10^{-16}\\) kg ≈ 0.52 pg, protein mass \\(\\approx 7.85 \\times 10^{-14}\\) g, about \\(1.18 \\times 10^6\\) proteins, \\(\\approx 3.55 \\times 10^8\\) amino acids, throughput \\(\\approx 2.96 \\times 10^5\\) aa/s, so \\(R \\approx 2.96 \\times 10^5/15 \\approx 1.97 \\times 10^4\\) ribosomes — of order the \\(\\sim 2 \\times 10^4\\) ribosomes per E. coli cell.</p>' +
      '<p><strong>Rearrangeable.</strong> Any variable can be the target: how long the copy takes for a given ribosome count, what synthesis rate a fixed number of ribosomes implies, or what fraction of the cell must be protein for a given ribosome budget. The same equation network runs in every direction.</p>' +
      '<p><strong>Where the model stops being true.</strong> Real cells are not perfect spheres, proteins are not all 40 kDa or 300 aa, and ribosomes are not perfectly utilised — so this is an order-of-magnitude estimate, which is all the 20-minute doubling time supports.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
