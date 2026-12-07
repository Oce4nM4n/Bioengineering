# BIO2 — interactive plan

4 calculators + 4 simulations. All ten topics carry an interactive; the four high-priority topics are covered by the calculators. LaTeX is taken from the module's formula cards.

### seqspace-codon
- Name: Sequence space & codon calculator
- Topics: genetic-code, central-dogma
- Why: How many different DNA sequences can encode my peptide, and how long must a codon be if the alphabet shrinks?
- Equations: N = A^{n}; N_{\mathrm{codons}} = A^{k}; k_{\min} = \lceil \log_{A} N_{\mathrm{aa}} \rceil; N_{\mathrm{sense}} = A^{k} - N_{\mathrm{stop}}; N_{\mathrm{DNA}} = \left(\prod_{i=1}^{L} g_{i}\right) g_{\mathrm{stop}}; n = \log_{A} N; I = n \log_{2} A \ \mathrm{bits}. Network: A, n, k, N_{\mathrm{aa}} → N, N_{\mathrm{DNA}}; default unknown N_{\mathrm{DNA}} (also solvable for n, k, N_{\mathrm{aa}}, N).
- Variables: A — alphabet size (4 DNA/RNA, 20 aa, 2 for a two-base code) — 1; n — sequence length — 1 nt/aa; k — codon length — 1 nt; N — distinct sequences — 1; N_{\mathrm{aa}} — meanings to encode — 1; N_{\mathrm{stop}} — stop codons — 1 (3); L — peptide length — 1 residues; g_i — codons for residue i — 1 (shipped standard-code table); g_{\mathrm{stop}} — stop choices — 1 (3); I — information content — bits (display: bytes = I/8).
- Example scenario: Peptide MVRVAINGFG* (L = 10; g = 1, 4, 6, 4, 4, 3, 2, 4, 2, 4; stop 3) → 73 728 × 3 = 221 184 DNA sequences; two-base code for 20 aa → k = 5 (2^5 = 32); 1000 nt of DNA → N = 4^1000 = 1.15×10^602, I = 2000 bits = 250 bytes.

### orf-finder-chance
- Name: ORF finder & chance-ORF calculator
- Topics: reading-frames-orfs, applied-biotech
- Why: Where are the ORFs in this DNA, how long a protein do they encode, and how likely is any ORF of that length to appear by chance?
- Equations: n = \frac{j - i}{3}; L_{\mathrm{ORF}} = 3(n + 1); N_{\mathrm{frames}} = 6; P(n) = \frac{1}{64}\left(\frac{61}{64}\right)^{n-1}\frac{3}{64}; E = 2\,L_{\mathrm{genome}}\,P(n); n = 1 + \frac{\ln\left(P \cdot 64^{2}/3\right)}{\ln\left(61/64\right)}; L_{\mathrm{genome}} = \frac{E}{2\,P(n)}. Network: pasted sequence → (i, j) → n → P(n) → E; default unknown n (also P(n), E, L_{\mathrm{genome}}).
- Variables: i — first base of the ATG — 1; j — first base of the in-frame stop — 1; n — protein length — 1 aa; L_{\mathrm{ORF}} — ORF length incl. stop — 1 nt; N_{\mathrm{frames}} — reading frames in dsDNA — 1 (6); P(n) — chance ORF per position — 1; E — expected chance ORFs — 1; L_{\mathrm{genome}} — genome length — 1 bp (display bp / kb / Mbp).
- Example scenario: 108 nt TTGTATGAGTGTGTCTACCGCAAGAGGTCCTGATGTC/GTTTCTCCGGGTTCATTAACGGAGTTTGAGGGTTCCAAAT/CTCGTCACAGTGAAAGTAAGTAGGTACTTTA → ATG at i = 5, TAG at j = 98 → n = 31 aa, L_ORF = 96 nt; second ATG (i = 33) gives 7 aa; P(30) = 1.8×10⁻⁴ → E = 1.5×10³ in a 4 Mbp genome (both strands); P(300) = 4.3×10⁻¹⁰ → E = 3.4×10⁻³.

### cell-information-budget
- Name: Information budget of a cell
- Topics: information-content-of-cell
- Why: How many bytes does it take to describe the genome, transcriptome, proteome and metabolome of one cell, and what data density does that become?
- Equations: I_{\mathrm{bits}} = n\left(\ell \log_{2} q + \lceil \log_{2} C_{\max} \rceil\right); I_{\mathrm{bytes}} = \frac{I_{\mathrm{bits}}}{8}; I_{\mathrm{bytes}} = \frac{N_{\mathrm{bp}}}{4} \ \text{(genome)}; V = \frac{\pi}{6}d^{3}; \rho_V = \frac{I_{\mathrm{bytes}}}{V}; \rho_V^{\mathrm{packed}} = \rho_V\left(\frac{d_{\mathrm{cell}}}{d_{\mathrm{nucleus}}}\right)^{3}; c = \frac{N}{N_A V}; N_{\mathrm{rib}} = \frac{N_{\mathrm{protein}}\,\ell_{\mathrm{aa}}}{r\,t}. Network: N_bp → I_bytes → ρ_V → ρ_V^packed, and N → c → copy-number bits; default unknown I_bytes of the selected layer.
- Variables: I_bits — information content — bits; I_bytes — information content — bytes (display kB/MB/GB); n — species count — 1; ℓ — length per species — 1 bp/nt/aa; q — alphabet size — 1 (4 or 20); C_max — max copy number — molecules; N_bp — genome length — bp; V — volume — m³ (or L for c); d, d_cell, d_nucleus — diameters — µm; ρ_V — data density — GB/m³ (1 GB = 10⁹ B); N — molecules per cell — molecules; N_A — Avogadro — 1/mol (6.022×10²³); c — concentration — mol/L (display mM/µM); N_rib — ribosomes needed — 1; r — ribosome rate — aa/s (15); t — doubling time — s (1440).
- Example scenario: E. coli: 4.6 Mbp → 1.15×10⁶ B; 1800 mRNAs × 1000 nt (C_max 3) → 4.5×10⁵ B; 2300 proteins × 300 aa (C_max 3×10⁵) → 4.4×10⁵ B; 100 metabolites (C_max 10⁶) → 3.4×10² B; total ≈ 2.0×10⁶ B (DNA 56 %); 1.15×10¹⁵ GB/m³ in a 1 µm³ cell; human 6.3 Gbp → 1.6 GB, 2.4×10¹³ GB/m³ in a 50 µm cell → 3.0×10¹⁵ GB/m³ in a 10 µm nucleus (×125); 10⁶ molecules in 10⁻¹⁵ L → 1.7 mM; ribosomes = 3×10⁶ × 300 / (15 × 1440) = 4.2×10⁴.

### pcr-amplification
- Name: PCR amplification calculator
- Topics: pcr-sequencing
- Why: How many copies of my amplicon do I have after n cycles, how many cycles do I need, and how much DNA is that?
- Equations: N_n = N_0(1+E)^n; n = \frac{\ln\left(N_n/N_0\right)}{\ln\left(1+E\right)}; N_0 = \frac{N_n}{(1+E)^n}; E = \left(\frac{N_n}{N_0}\right)^{1/n} - 1; N_n \approx N_0\,2^{n} \ \text{(E = 1)}; m_{\mathrm{DNA}} = \frac{N_n\,L_{\mathrm{amp}}}{N_A}\,M_{\mathrm{bp}}. Network: N_0, E, n ↔ N_n → m_DNA; default unknown N_n (also n, N_0, E, m_DNA).
- Variables: N_n — copies after n cycles — molecules; N_0 — starting template — molecules; N_t — target copy number — molecules; E — per-cycle efficiency — 1 (0.9 typical, 1 ideal); n — cycles — 1; L_amp — amplicon length — bp; M_bp — molar mass per bp — g/mol (660); N_A — Avogadro — 1/mol; m_DNA — product mass — g (display ng/µg).
- Example scenario: 1 target duplex, 30 cycles, E = 1 → 1.07×10⁹ copies; cloning PCR with N_0 = 10, N_t = 10⁶, E = 0.9 → n = 18 cycles (17.94); a 2000 bp amplicon after 30 ideal cycles = 2.35 ng of DNA.

### proofreading-fidelity
- Name: Proof-reading fidelity explorer
- Topics: translation-proofreading
- Why: How specific is the ribosome really, and what does each extra checkpoint buy in accuracy?
- Parameters: ΔG — energy gap correct vs incorrect — eV (0.1; moves P_err,eq); T — temperature — K (298; moves P_err,eq via k_B T); k_pep/k_cat — committing step — 1 (10²; moves D₁ and P_err); k_off/k_cat — escape step — 1 (10⁻⁶; moves D₁ and P_err); k_c/k_cat — second hydrolysis — 1 (10⁻⁴; moves D₂ and P_err); k_cat — catalytic rate — s⁻¹ (100; moves absolute fluxes k_pep, k_off, k_c).
- Model equations: \Delta G = \varepsilon_{\mathrm{correct}} - \varepsilon_{\mathrm{incorrect}}; \frac{P_{\mathrm{correct}}}{P_{\mathrm{incorrect}}} = \exp\left(\frac{\Delta G}{k_B T}\right); P_{\mathrm{err,eq}} = \frac{1}{1 + e^{\Delta G/(k_B T)}}; P_{\mathrm{err}} = \frac{k_{\mathrm{off}}}{k_{\mathrm{pep}}}\frac{k_c}{k_{\mathrm{cat}}}; D = \frac{1}{P_{\mathrm{err}}} = \frac{k_{\mathrm{pep}}}{k_{\mathrm{off}}}\frac{k_{\mathrm{cat}}}{k_c}; k_B = 8.617\times10^{-5}\ \mathrm{eV/K}.
- Observable: error rate per amino acid on a log axis, equilibrium-only curve vs kinetic curve, with the slide's 0.1 eV and 0.0001 eV marked; readouts D, D₁, D₂ ("one wrong residue per 10ⁿ"). Shipped case: ΔG = 0.1 eV → ≈47 : 1 → ≈2 % wrong; ΔG = 0.0001 eV → 1.004 : 1 → 50 % wrong; kinetics with the slide's 10²/10⁻⁶/10⁻⁴ → P_err = 10⁻¹².

### dna-compaction
- Name: DNA compaction explorer
- Topics: chromatin-epigenetics
- Why: How far must 2 m of human DNA be shortened to fit a 5 µm nucleus, and what does that packing buy in information density?
- Parameters: L_DNA — total DNA length per cell — m (2; moves C, nucleosome count, ρ_V); d_nucleus — nuclear diameter — µm (5; moves C, F, ρ_V^packed); d_cell — cell diameter — µm (50; moves F, ρ_V); N_bp — genome length — bp (6.3×10⁹; moves ρ_V and ρ_V^packed).
- Model equations: C = \frac{L_{\mathrm{DNA}}}{d_{\mathrm{nucleus}}}; N_{\mathrm{bp}} = \frac{L_{\mathrm{DNA}}}{0.34\ \mathrm{nm}}; N_{\mathrm{nuc}} = \frac{N_{\mathrm{bp}}}{250\ \mathrm{bp}}\ \text{(1.7 turns × 147 bp)}; F = \left(\frac{d_{\mathrm{cell}}}{d_{\mathrm{nucleus}}}\right)^{3}; \rho_V = \frac{2\,N_{\mathrm{bp}}}{8\,V},\ V = \frac{\pi}{6}d^{3}; \rho_V^{\mathrm{packed}} = \rho_V\,F.
- Observable: log-log curve of packed density vs nuclear diameter (cube law) with the required compaction C overlaid, plus readouts C, F, nucleosome number and GB/m³. Shipped case: 2 m in 5 µm → C = 4×10⁵; 50 µm cell / 10 µm nucleus → F = 125; human 6.3 Gbp → 2.3×10¹³ GB/m³ in the cell, 2.3×10¹⁶ GB/m³ packed in a 5 µm nucleus.

### lac-operon-state
- Name: Lac operon state explorer
- Topics: gene-regulation
- Why: Is the lac operon Off, Low or High here, and which of the two independent regulatory arms decides it?
- Parameters: L — lactose in the medium — mM (2; moves output state, level readout and truth-table row); G — glucose in the medium — mM (5; moves output state, level readout and truth-table row).
- Model equations: \mathbf{1}_{\mathrm{High}} = \mathbf{1}_{L>0}\cdot\mathbf{1}_{G=0}; \text{Output} = \text{Off} \ (L=0),\ \text{Low} \ (L>0, G>0),\ \text{High} \ (L>0, G=0); \text{operator occupied} \iff L = 0; \text{CAP site occupied} \iff G = 0; \text{level (a.u.)} = 0 / 0.1 / 1 \ \text{for Off / Low / High} (stated convention for the bar height).
- Observable: 4-row truth table (L present?, G present?, High?) with the current row highlighted and the deciding arm named; step curve of expression level vs glucose concentration, one curve for L > 0 and one for L = 0. Shipped case: L = 2 mM, G = 5 mM → Low; L = 2, G = 0 → High; L = 0, G = 5 → Off.

### recognition-specificity
- Name: Sequence-recognition specificity explorer
- Topics: dna-editing-tools
- Why: How likely is a guide RNA to find a second perfect site in a genome, and how often does a restriction enzyme cut?
- Parameters: L_genome — genome size searched — bp (3×10⁹; moves both site counts and the shortest unique guide); n_g — guide length — nt (20; moves p_match, expected sites, curve); n_PAM — PAM length — nt (2; moves p_match and expected sites); n_enzyme — recognition-site length — nt (6; moves restriction-site count); n_guides — guides tested — 1 (multiplies CRISPR sites).
- Model equations: p_{\mathrm{match}} = 4^{-(n_{\mathrm{g}} + n_{\mathrm{PAM}})}; E_{\mathrm{sites}} = L_{\mathrm{genome}}\,p_{\mathrm{match}}\,n_{\mathrm{guides}}; E_{\mathrm{sites}}^{\mathrm{enz}} = \frac{L_{\mathrm{genome}}}{4^{n_{\mathrm{enzyme}}}}; n_{\mathrm{g}}^{\mathrm{req}} = \left\lceil \log_{4} L_{\mathrm{genome}} \right\rceil - n_{\mathrm{PAM}}.
- Observable: log-log curve of expected perfect-match sites vs guide length with the E = 1 threshold line; readouts p_match, expected CRISPR sites, expected restriction sites, shortest guide unique in a random genome. Shipped case: 20-nt guide + NGG in 3×10⁹ bp → p = 5.7×10⁻¹⁴ (≈6×10⁻¹⁴) → 1.7×10⁻⁴ sites; a 100 kbp chromosome with BamHI (6-cutter) → 24 sites; unique-in-random-genome guide needs 14 nt.

## Coverage notes
genetic-code, reading-frames-orfs, information-content-of-cell and pcr-sequencing (the high-priority topics) are each carried by a calculator; central-dogma rides on the codon/sequence-space calculator, chromatin-epigenetics on the compaction explorer, translation-proofreading on the fidelity explorer, gene-regulation on the lac explorer, dna-editing-tools on the specificity explorer. applied-biotech (low) is attached to the ORF calculator — the topic's only quantitative content is the chance-ORF argument for why a gene must be designed rather than hoped for; cell factories, GMOs and synthetic biology are conceptual and need no tool. Two calculators chain several equations (cell-information-budget, orf-finder-chance) and two are solvable for several unknowns (seqspace-codon, pcr-amplification); the fidelity and compaction simulations invert their models to answer "what would it take?".
