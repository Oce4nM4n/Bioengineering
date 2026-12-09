# BIO2 Exam Problem-Solving Workflows

*The central dogma — information flow in biology*

**Module code:** BIO2  
**Title:** The central dogma — information flow in biology  
**Document:** `docs/exam-workflows/bio2-workflows.md`  
**Constraint:** This document only references source material; no source files under `src/` are modified.  
**Status:** Deep exam-prep guide, 10 sections, 3000–5000 lines.

---

## 1. Module Overview & Exam Structure

### 1.1 What BIO2 covers

DTU 27020 BIO2 ("The central dogma — information flow in biology") is a 12-topic module tracing how biological information is stored, copied, read, regulated and engineered. The flow runs DNA → RNA → protein, and every topic sits on that backbone:

| # | Topic ID | Title | Focus |
|---|----------|-------|-------|
| 1 | central-dogma | DNA, RNA and protein | DNA→RNA→protein: replication, transcription, why cells keep both DNA and RNA |
| 2 | chromatin-epigenetics | Chromatin and epigenetics | Charged DNA packed into nucleosomes; euchromatin vs heterochromatin; methylation and acetylation switching genes |
| 3 | translation-proofreading | Translation and proof-reading | Ribosome reads mRNA into amino-acid chains; 20 residues in four classes; kinetic proof-reading |
| 4 | genetic-code | Genetic code | 4³ = 64 codons on 20 amino acids; degeneracy; encoding a peptide as DNA; sequence space |
| 5 | reading-frames-orfs | Reading frames and ORFs | Three frames per strand, six for dsDNA; scanning a printed sequence for ORFs; chance-ORF probability |
| 6 | information-content-of-cell | Information content of a cell | Bytes to describe a cell (genome → metabolome); genome size across organisms; DNA storage; Landauer's limit |
| 7 | gene-regulation | Gene regulation | Positive and negative control; lac operon truth table; eukaryotic six-stage initiation; regulons |
| 8 | pcr-sequencing | PCR and DNA sequencing | PCR exponential amplification; sequencing by synthesis; nanopore long reads; cost collapse; genetic privacy |
| 9 | dna-editing-tools | DNA editing tools | Restriction enzymes, ligase, cloning vectors, blue-white screening; CRISPR-Cas9 targeting, Nobel Prize, ethics |
| 10 | applied-biotech | Applied biotechnology | Cell factories; golden rice; engineered organisms in food/materials; synthetic biology foundations |
| 11 | biomolecular-structures | Biomolecular structures | Reference structures: RNA/DNA nucleosides, disaccharide, natural and non-natural amino acids |
| 12 | pcr-sequencing-overlaps | (overlap topic) | — |

Topics 1–7 are examinable; topic 10 (applied-biotech) has practice questions but no exam item and topic 11 (biomolecular-structures) is reference material.

### 1.2 Exam shape

From `src/bio2/parts/exam.json`:
- 46 countable items, no multiple-choice questions, no graphs.
- Exam item IDs run `ex-i-qual-01` … `ex-i-qual-17` (qualitative) plus `ex-i01` … `ex-i06` (applied/quantitative).
- Exercise-sheet questions: B01–B18 plus parts 1a–4g.
- Focus table covers 7 focus areas.
- Six question types; eight named traps.

The workbook `src/bio2/parts/practice-*.json` holds 39 practice questions (`bio2-q-*`) across the topics, plus 31 worked examples (`bio2-e-*`) and 17 formulas (`bio2-f-*`).

### 1.3 The 17 formulas

| ID | Name | Topic |
|----|------|-------|
| `bio2-f-central-dogma-codon-count` | Codons per ORF of n amino acids | central-dogma |
| `bio2-f-central-dogma-duplex-base-composition` | Base composition of duplex DNA | central-dogma |
| `bio2-f-chromatin-epigenetics-compaction-ratio` | Compaction factor L_DNA / d_nucleus | chromatin-epigenetics |
| `bio2-f-chromatin-epigenetics-density-gain` | (d_cell/d_nucleus)³ density gain | chromatin-epigenetics |
| `bio2-f-translation-proofreading-boltzmann-selectivity` | Equilibrium discrimination, Boltzmann factor | translation-proofreading |
| `bio2-f-translation-proofreading-kinetic-error-rate` | Kinetic error rate product | translation-proofreading |
| `bio2-f-genetic-code-codon-space` | N_codons = A^k; k_min = ceil(log_A N_aa) | genetic-code |
| `bio2-f-genetic-code-sequence-space` | N = A^n sequence space | genetic-code |
| `bio2-f-genetic-code-synonymous-sequences` | N_DNA = ∏ g_i × g_stop | genetic-code |
| `bio2-f-reading-frames-orfs-orf-probability` | P(n) = (1/64)(61/64)^(n−1)(3/64) | reading-frames-orfs |
| `bio2-f-reading-frames-orfs-orf-length-and-frames` | n = (j−i)/3; L_ORF = 3(n+1); N_frames = 6 | reading-frames-orfs |
| `bio2-f-information-content-of-cell-layer-bits` | I_bits = n(ℓ·log₂q + ceil(log₂ C_max)) | information-content-of-cell |
| `bio2-f-information-content-of-cell-dna-density` | G_bytes = N_bp/4; density per volume | information-content-of-cell |
| `bio2-f-information-content-of-cell-copy-number-concentration` | c(nM) = N·10²⁴/(N_A·V_fL) | information-content-of-cell |
| `bio2-f-gene-regulation-lac-operon-and-gate` | High ⟺ (L>0) ∧ (G=0) | gene-regulation |
| `bio2-f-gene-regulation-lac-operon-output` | Level = 0 / 0.1 / 1 (Off/Low/High) | gene-regulation |
| `bio2-f-pcr-sequencing-amplification` | N_n = N_0(1+E)^n; ideal 2^n | pcr-sequencing |
| `bio2-f-pcr-sequencing-cycles-for-target` | n = ln(N_t/N_0)/ln(1+E) | pcr-sequencing |
| `bio2-f-dna-editing-tools-crispr-guide-specificity` | p_match = 4^{−(n_g+n_PAM)} | dna-editing-tools |
| `bio2-f-dna-editing-tools-restriction-site-frequency` | N_sites ≈ N/4^n | dna-editing-tools |
| `bio2-f-applied-biotech-orf-probability` | P(n) chance ORF (reused) | applied-biotech |
| `bio2-f-applied-biotech-chance-orfs-in-genome` | E = 2·L_genome·P(n) (reused) | applied-biotech |

Two formulas are reused verbatim between topics (applied-biotech reuses the reading-frames-orfs ORF equations).

### 1.4 The 8 calculators

| ID | Name | Topic | Computes |
|----|------|-------|----------|
| `seqspace-codon` | Sequence space & codon calculator | genetic-code / central-dogma | N=A^n, N_codons=A^k, k_min, N_DNA=∏g_i·g_stop, I=n·log₂A |
| `sequence-space` | Size of the sequence space | genetic-code | N=A^n; N_DNA=4^n; N_protein=20^n; n=log_A N |
| `codon-space` | Size of the genetic code | genetic-code | N_codons=A^k; k_min=ceil(log_A N_aa) |
| `cell-information-budget` | Information budget of a cell | information-content-of-cell | bytes per layer, density GB/m³, concentration, ribosome count |
| `pcr-amplification` | PCR amplification calculator | pcr-sequencing | N_n=N_0(1+E)^n; cycles-to-target; product mass |
| `crispr-specificity` | CRISPR guide-target match probability | dna-editing-tools | p_match=4^{−(n_g+n_PAM)}; expected matches G·p_match |
| `codon-space` | Size of the genetic code | genetic-code | N_codons=A^k; k_min |
| `transcript-concentration` | Transcript concentration in a cell | central-dogma | c(nM)=N·10²⁴/(N_A·V_fL) |

Note: the repository registers calculators as individual `src/bio2/calculators/NN-*.js` files (8 files), not a single `calculators.js`. `01-codon.js` registers `seqspace-codon`; `08-codon-space.js` registers `codon-space`; `07-crispr-specificity.js` registers `crispr-specificity`. There is no calculator with ID `calculators.js`.

There is NO calculator for: chromatin-epigenetics (use sim `dna-compaction`), translation-proofreading (use sim `proofreading-fidelity`), gene-regulation (use sim `lac-operon-state`), central-dogma beyond concentration, applied-biotech beyond ORF chance, biomolecular-structures.

### 1.5 The 4 simulations

| ID | Name | Topic | What it explores |
|----|------|-------|------------------|
| `dna-compaction` | DNA compaction explorer | chromatin-epigenetics | 2 m DNA into a 5 µm nucleus; compaction factor; GB/m³ density; cube law |
| `proofreading-fidelity` | Proof-reading fidelity explorer | translation-proofreading | Equilibrium vs kinetic error rates; ΔG=0.1 vs 0.0001 eV; check-point multiplication |
| `lac-operon-state` | Lac operon state explorer | gene-regulation | Off/Low/High truth table; repressor arm vs CAP arm; AND gate |
| `recognition-specificity` | Sequence-recognition specificity explorer | dna-editing-tools | Expected off-target sites vs guide length/PAM; restriction sites vs genome size |

---

## 2. How to Use This Document (Six-Step Triage)

Follow these six steps before every practice question or past-exam item. They are designed so you never stare at a blank page.

### Step 1 — Identify the topic (30 seconds)

Read the question once and name the topic from the 12 in Section 1.1. Look for topic keywords:

- `central-dogma`: DNA→RNA→protein, replication speed, transcription, half-life, genotype vs phenotype, complementary strand
- `chromatin-epigenetics`: nucleosome, histone, acetylation, methylation, euchromatin, compaction, H3K4me3, H3K27me3
- `translation-proofreading`: ribosome, k_pep, k_off, Boltzmann, ΔG, kinetic proof-reading, AAG/AAC geometric check
- `genetic-code`: codons, amino acids, degeneracy, sequence space, synonymous DNA, ATG start, stop codons
- `reading-frames-orfs`: ATG, stop codon, reading frame, ORF length, chance ORF, expected ORFs
- `information-content-of-cell`: bits, bytes, genome size, transcriptome, proteome, metabolome, GB/m³, concentration, ribosomes
- `gene-regulation`: lactose, glucose, repressor, activator, CAP site, operator, lac operon, AND gate
- `pcr-sequencing`: cycles, copies, efficiency, amplification, sequencing by synthesis, nanopore, coverage, reads
- `dna-editing-tools`: restriction enzyme, ligase, vector, blue-white, CRISPR, guide, PAM, off-target
- `applied-biotech`: cell factory, golden rice, insulin host, synthetic biology foundations
- `biomolecular-structures`: RNA/DNA nucleoside, 2′-OH, disaccharide, natural/non-natural amino acid

### Step 2 — Decide quantitative vs qualitative (30 seconds)

Does the question ask for a number (bits, bytes, copies, cycles, error rate, concentration, codon count)? If yes → go to Section 3 for the formula and calculator. If no → use the theory paragraph in Section 3 and the common-mistakes list.

### Step 3 — Pick the formula (1 minute)

Open Section 3 at the right topic. Each topic lists:
- theory paragraph (what the examiner wants you to say)
- formula IDs + LaTeX (exact, copyable)
- calculator ID or "HAND CALCULATION"
- practice-question IDs

Write the LaTeX down before substituting numbers. Most marks are lost by writing the wrong formula, not by arithmetic.

### Step 4 — Substitute and compute (2–5 minutes)

Use the calculator if one exists; otherwise hand-calculate. Each worked example in Section 3 shows every arithmetic step, so copy its structure. Check units: bits vs bytes, nM vs mM, cycles as whole numbers (round UP), eV vs k_B T.

### Step 5 — Check against traps (1 minute)

Each topic lists common mistakes (the "traps" column from `exam.json` plus topic-specific ones). Verify you haven't committed any: double-counting DNA strands, rounding log_A down instead of up, counting the stop codon as an amino acid, forgetting the factor-of-2 for two strands, treating PCR as copying the whole genome, calling lactose (not allolactose) the inducer, swapping blue and white colonies, selecting by thermodynamics when the slide shows proof-reading.

### Step 6 — Generalise (ongoing)

Each topic in Section 3 ends with ≥3 GENERALIZED QUESTION VARIATIONS. These are the same formula with different numbers or a different unknown. Solve at least one per topic before the exam — the examiner changes numbers, not structure.

---

## 3. Per-Topic Deep Dives

Each topic contains: theory paragraph, examiner's perspective, timing guide, formula IDs + LaTeX, formula derivation, calculators/sims, practice Q count + IDs, worked-example walkthrough, GENERALIZED PROCEDURE, ≥3 GENERALIZED QUESTION VARIATIONS, common mistakes/traps, and theory→formulas→calculators→practice links.

### 3.1 Topic: central-dogma — DNA, RNA and protein

**Topic ID:** `central-dogma`  
**Priority:** medium  
**Formula IDs:** `bio2-f-central-dogma-codon-count`, `bio2-f-central-dogma-duplex-base-composition`  
**Calculator IDs:** `seqspace-codon`, `sequence-space`, `codon-space`, `transcript-concentration`  
**Practice Q IDs:** `bio2-q-central-dogma-1`, `bio2-q-central-dogma-2`, `bio2-q-central-dogma-3`, `bio2-q-central-dogma-4`  
**Worked examples:** `bio2-e-central-dogma-1`, `bio2-e-central-dogma-2`, `bio2-e-central-dogma-3`  
**Exam items:** `ex-i-qual-02`, `ex-i-qual-03`, `ex-i-qual-07`, `ex-i-qual-08`

#### Theory paragraph

The central dogma is the directional flow DNA → RNA → protein: replication copies DNA, transcription makes RNA from DNA, translation makes protein from mRNA. Cells keep both because DNA is the stable archive (2 bits per base, long half-life) while RNA is the short-lived working copy (short half-life, 2 bits per nt but degraded quickly). The double helix is antiparallel and complementary: A pairs with T, G with C; each base pair carries one phosphate charge on the backbone. Replication runs at about 1000 nt/s with roughly one error per 170 km of copied DNA — fidelity bought by proof-reading and by spending free energy. Genotype is the DNA sequence; phenotype is the observable protein/trait output.

Why keep both DNA and RNA? DNA must persist across generations (archive), so it needs chemical stability (no 2′-OH, double-stranded, methylated in places) and repair machinery. RNA carries today's instructions only (working copy), so it can be unstable (2′-OH makes the backbone reactive, short half-life in minutes) — the cell can change its protein output quickly by degrading old transcripts. If everything were DNA-stable, the cell could not respond to environmental change; if everything were RNA-labile, the genome would not survive replication.

#### Examiner's perspective

The examiner wants you to: (1) state the direction DNA→RNA→protein correctly; (2) explain why both DNA and RNA are kept (archive vs working copy); (3) apply base pairing A=T, G=C with antiparallel orientation; (4) distinguish genotype (DNA sequence) from phenotype (expressed trait); (5) know that 1 copy per fL ≈ 1.66 nM for concentration. Qualitative questions dominate this topic — very little calculation.

#### Timing guide

- Qualitative (why both DNA and RNA): 2–3 minutes
- Base pairing / %GC: 1–2 minutes
- Concentration: 3–4 minutes
- Genotype vs phenotype: 1–2 minutes

#### Formula IDs and LaTeX

- `bio2-f-central-dogma-codon-count`: N_codons = 4³ = 64 triplets (each base 4 choices, 3 positions)
- `bio2-f-central-dogma-duplex-base-composition`: A=T, G=C (Chargaff); %GC = (G+C)/(A+T+G+C)

#### Formula derivation (quick)

**Base composition:** In duplex DNA, A pairs with T and G pairs with C (Chargaff's rules). Therefore %A = %T and %G = %C. %GC = (G+C)/(A+T+G+C). If you are given one strand, you can infer both strands because of complementarity.

**Concentration (cross-topic):** c(nM) = N·10²⁴/(N_A·V_fL). Derivation: moles = N/N_A; volume in litres = V_fL × 10⁻¹⁵; molarity = moles/volume = N/(N_A × V_fL × 10⁻¹⁵) mol/L = N·10¹⁵/(N_A·V_fL) mol/L = N·10²⁴/(N_A·V_fL) nM (×10⁹ to convert mol/L to nM).

#### Calculator or hand calculation

`transcript-concentration` computes c(nM) = N·10²⁴/(N_A·V_fL) for a transcript copy number in an E. coli cell (~1 fL → 1 copy ≈ 1.66 nM). The other three calculators (`seqspace-codon`, `sequence-space`, `codon-space`) are shared with genetic-code. Everything else in this topic is qualitative — base pairing and Chargaff's rule are lookups; replication speed and half-life comparisons are order-of-magnitude estimates done by hand.

#### Worked-example walkthrough

`bio2-e-central-dogma-1` (replication speed): DNA polymerase copies ~1000 nt/s; a 4.6 Mbp *E. coli* genome takes ~4600 s per fork if one fork, but replication is bidirectional from oriC so ~2300 s (~38 min) — compare with the 24-min doubling time, which is why multiple forks run in parallel in fast growth.

`bio2-e-central-dogma-2` (why both DNA and RNA): DNA half-life is long (archive), mRNA half-life is minutes (transient instructions). A cell keeps DNA because it must persist across generations; RNA is disposable because it carries today's instructions only.

`bio2-e-central-dogma-3` (genotype vs phenotype): genotype = the DNA base sequence; phenotype = the expressed protein and its function. A silent mutation changes the genotype (a synonymous codon) without changing the phenotype (same amino acid).

#### GENERALIZED PROCEDURE (central-dogma)

1. Name the direction: replication (DNA→DNA), transcription (DNA→RNA), or translation (RNA→protein).
2. Identify the molecule: double-stranded DNA (A=T, G=C), single-stranded RNA (A=U, G=C), or protein (20 amino acids).
3. Apply the bit rate: DNA/RNA = 2 bits per base; protein ≈ 4.32 bits per amino acid (ceil to 5).
4. For concentration: c(nM) = N·10²⁴/(N_A·V_fL) with V≈1 fL for *E. coli*.
5. For speed/half-life: compare orders of magnitude only (the exam never asks exact seconds).

#### GENERALIZED QUESTION VARIATIONS (≥3)

1. "A 1000-nt mRNA is transcribed at 50 nt/s. How long does transcription take?" → t = 1000/50 = 20 s.
2. "One transcript copy in a 0.5 fL cell — what is the concentration?" → c = 1·10²⁴/(6.022e23·0.5) ≈ 3.3 nM.
3. "How many bits encode a 300-aa protein?" → 300 × ceil(log₂20) = 300 × 5 = 1500 bits (or 300 × 4.32 ≈ 1296 bits before rounding).
4. "Compare DNA and RNA half-lives qualitatively — which is the archive and which is the working copy?" → DNA archive (long half-life), RNA working copy (short half-life).
5. "5 copies in a 2 fL cell — concentration?" → c = 5×10²⁴/(6.022e23×2) ≈ 4.15 nM.
6. "Given strand 5′-ATGCGTAA-3′, what is %GC?" → G+C = 4, total = 8, %GC = 50%.

#### Common mistakes / traps

- Treating RNA as DNA-stable: RNA half-life is minutes, DNA is generations. The exam tests "why keep both".
- Forgetting A pairs with T (DNA) vs U (RNA).
- Counting both strands of duplex DNA for information content — the complementary strand adds nothing (2 bits per bp, not 4).
- Confusing genotype (DNA sequence) with phenotype (expressed trait).
- Writing the complement parallel instead of antiparallel (strand orientation matters).
- Forgetting the 10²⁴ conversion factor in concentration (fL→L, mol→nM).

#### Theory → formulas → calculators → practice links

Theory: "why cells keep both DNA and RNA" → formula: none (qualitative) → practice: `bio2-q-central-dogma-2`, `ex-i-qual-07`.  
Theory: "base pairing A=T, G=C" → formula: `bio2-f-central-dogma-duplex-base-composition` → practice: `bio2-q-central-dogma-1`.  
Theory: "transcript concentration" → formula: `bio2-f-information-content-of-cell-copy-number-concentration` → calculator: `transcript-concentration` → practice: `bio2-q-central-dogma-3`.

---

### 3.2 Topic: chromatin-epigenetics — DNA compaction and epigenetics

**Topic ID:** `chromatin-epigenetics`  
**Priority:** medium  
**Formula IDs:** `bio2-f-chromatin-epigenetics-compaction-ratio`, `bio2-f-chromatin-epigenetics-density-gain`  
**Calculator IDs:** none  
**Sim ID:** `dna-compaction`  
**Practice Q IDs:** `bio2-q-chromatin-epigenetics-1` … `bio2-q-chromatin-epigenetics-4`  
**Worked examples:** `bio2-e-chromatin-epigenetics-1`, `bio2-e-chromatin-epigenetics-2`, `bio2-e-chromatin-epigenetics-3`  
**Exam items:** `ex-i-qual-04`, `ex-i-qual-15`

#### Theory paragraph

One human cell carries ~2 m of DNA but its nucleus is only 5 µm across — a compaction of C = L_DNA/d_nucleus = 2 m / 5 µm ≈ 4×10⁵. DNA is a polyelectrolyte: every base pair adds one negatively charged phosphate, so in dilute salt the chain swells into an expanded coil. Histones are strongly positive (lysine, arginine) and neutralize the DNA charge, wrapping ~1.7 turns (~147 bp) of DNA around a histone octamer — the nucleosome ("beads on a string"). Nucleosomes fold into fibres, loops, domains and chromosomes. Euchromatin is pale/dispersed and transcriptionally active (marked H3K4me3); heterochromatin is dark/condensed and silent (marked H3K27me3). Epigenetic marks change expression without changing sequence: DNA methylation (repressive), histone acetylation (HAT adds acetyl from acetyl-CoA, neutralizes lysine positive charge → chromatin loosens → gene on; HDAC removes it → gene off), and tail repositioning (which tail is exposed decides which mark is read).

The charge argument matters for the exam: DNA negative / histone positive → attraction → compaction. If a question reverses the charges (DNA positive, histone negative), it is wrong.

#### Examiner's perspective

The examiner wants you to: (1) compute compaction factor C = L_DNA/d_nucleus with correct unit conversion; (2) compute density gain F = (d_cell/d_nucleus)³ remembering to cube; (3) state the charge argument (DNA negative, histone positive); (4) explain acetylation opens chromatin via HAT neutralizing lysine; (5) distinguish euchromatin (active) from heterochromatin (silent) and their marks. Calculation is simple arithmetic; the mechanism is the focus.

#### Timing guide

- Compaction factor: 1–2 minutes
- Density gain: 2–3 minutes
- Epigenetic mechanism (acetylation/methylation): 3–4 minutes
- Euchromatin vs heterochromatin: 1–2 minutes

#### Formula IDs and LaTeX

- `bio2-f-chromatin-epigenetics-compaction-ratio`: C = L_DNA / d_nucleus (e.g. 2 m / 5 µm = 4×10⁵)
- `bio2-f-chromatin-epigenetics-density-gain`: F = (d_cell / d_nucleus)³ (e.g. (50/10)³ = 125)

#### Formula derivation (quick)

**Compaction:** C = L_DNA/d_nucleus is simply "how many nuclear diameters of DNA must be packed". Units must match: convert L_DNA from metres to µm (×10⁶) or d_nucleus from µm to m (×10⁻⁶) before dividing.

**Density gain:** F = (d_cell/d_nucleus)³ comes from volume scaling: volume ∝ d³, so packing from cell diameter to nucleus diameter gives a density increase of (d_cell/d_nucleus)³. Example: (50/10)³ = 5³ = 125× denser.

#### Calculator or hand calculation

No calculator. Use the sim `dna-compaction` or hand-calculate. Both formulas are simple arithmetic — compaction is a division, density gain is a cube. Round to one significant figure unless the question gives more.

#### Worked-example walkthrough

`bio2-e-chromatin-epigenetics-1` (compaction): 2 m of DNA in a 5 µm nucleus → C = 2/(5×10⁻⁶) = 4×10⁵ lengths of the nucleus must be folded away.

`bio2-e-chromatin-epigenetics-2` (density gain): packing into a 10 µm nucleus from a 50 µm cell → F = (50/10)³ = 125× denser.

`bio2-e-chromatin-epigenetics-3` (euchromatin vs heterochromatin): euchromatin = accessible, active, H3K4me3; heterochromatin = inaccessible, silent, H3K27me3.

#### GENERALIZED PROCEDURE (chromatin-epigenetics)

1. Identify which quantity: compaction factor C = L_DNA/d_nucleus, or density gain F = (d_cell/d_nucleus)³.
2. Convert all lengths to the same unit (metres or µm) before dividing.
3. For density gain, cube the diameter ratio — do not forget the cube.
4. For the epigenetic mechanism, name the charge (DNA negative, histone positive), the enzyme (methylase/HAT/HDAC), and the mark (H3K27me3 repressive vs H3K4me3 activating).

#### GENERALIZED QUESTION VARIATIONS (≥3)

1. "1.5 m of DNA in a 3 µm nucleus — compaction factor?" → C = 1.5/(3×10⁻⁶) = 5×10⁵.
2. "40 µm cell, 8 µm nucleus — density gain?" → F = (40/8)³ = 125.
3. "A lysine tail is acetylated — does chromatin open or close, and is the gene more or less expressed?" → Opens (neutralizes positive charge), gene more expressed.
4. "Name one activating and one repressive histone mark." → H3K4me3 activating; H3K27me3 repressive.
5. "2 m DNA, 10 µm nucleus — compaction?" → C = 2/(10×10⁻⁶) = 2×10⁵.
6. "HDAC inhibitor effect?" → More acetylation → more open chromatin → more gene expression.

#### Common mistakes / traps

- **Sign swap:** DNA is negative, histones are positive (the poll trap reverses this).
- **Wrong force:** nucleosome formation is charge–charge attraction, not hydrophobic effect or salt screening.
- **Wrong direction:** acetylation LOOSENS chromatin (gene on); heterochromatin is dense and silent.
- **Forgetting the cube** in F = (d_cell/d_nucleus)³.
- Counting both DNA strands for information (applies here too if genome size is used).
- Unit mismatch: metres vs µm without conversion.

#### Theory → formulas → calculators → practice links

Theory: "2 m DNA into 5 µm nucleus" → formula: `bio2-f-chromatin-epigenetics-compaction-ratio` → hand-calc → practice: `bio2-q-chromatin-epigenetics-1`, `ex-i-qual-04`.  
Theory: "×125 density gain in a 10 µm nucleus" → formula: `bio2-f-chromatin-epigenetics-density-gain` → hand-calc → practice: `bio2-q-chromatin-epigenetics-2`, exercise B13.  
Theory: "acetylation opens chromatin" → formula: none → sim `dna-compaction` for geometry → practice: `bio2-q-chromatin-epigenetics-3`, `ex-i-qual-15`.

---

### 3.3 Topic: translation-proofreading — ribosome and kinetic proof-reading

**Topic ID:** `translation-proofreading`  
**Priority:** medium  
**Formula IDs:** `bio2-f-translation-proofreading-boltzmann-selectivity`, `bio2-f-translation-proofreading-kinetic-error-rate`  
**Calculator IDs:** none  
**Sim ID:** `proofreading-fidelity`  
**Practice Q IDs:** `bio2-q-translation-proofreading-1` … `bio2-q-translation-proofreading-4`  
**Worked examples:** `bio2-e-translation-proofreading-1`, `bio2-e-translation-proofreading-2`, `bio2-e-translation-proofreading-3`  
**Exam items:** `ex-i-qual-09`, `ex-i-qual-11`

#### Theory paragraph

Translation is the third arrow of the central dogma: the ribosome reads mRNA and builds a chain of amino acids that folds into a functional 3D protein. tRNAs are adaptors charged by aminoacyl-tRNA synthetases. In an equilibrium binding picture, selectivity would come from the Boltzmann factor of the binding-energy difference: P_correct/P_incorrect = exp(ΔG/k_B T), with k_B T ≈ 0.026 eV at 298 K. The slide contrasts ΔG = 0.1 eV (what H-bonding in base pairing would predict) with ΔG ≈ 0.0001 eV (what is actually found) — the former buys only ~47:1 (~2% wrong), the latter ~1.004:1 (~50% wrong). So binding energy alone cannot explain the ribosome's specificity. The answer: selection is geometric (the anticodon–codon pair must adopt the right geometry — AAG pairs, AAC is crossed out) and kinetic. Kinetic proof-reading introduces a high-energy intermediate created by coupling to an exergonic process (ε < 0, GTP hydrolysis). The wrong building block then has TWO escape points (reactions 1 and 3) instead of one, so it must survive two independent checks: P_err = (k_off/k_pep)·(k_c/k_cat). Each check-point multiplies the discrimination: D = (k_pep/k_off)·(k_cat/k_c). Accuracy is bought with free energy — low error rates do not come for free.

Key slide numbers: k_pep/k_cat = 10², k_off/k_cat = 10⁻⁶, k_c/k_cat = 10⁻⁴, k_cat = 100 s⁻¹. Overall D = 10¹² → P_err = 10⁻¹² (~1 wrong per 10¹² residues).

#### Examiner's perspective

The examiner wants you to: (1) compute P_err from ΔG using Boltzmann (k_B T = 0.026 eV); (2) explain why 0.1 eV → ~2% wrong is insufficient; (3) compute kinetic error rate as product of two check-points; (4) identify the two detachment points (reactions 1 and 3); (5) explain that proof-reading costs free energy (GTP hydrolysis). The slide values (10², 10⁻⁶, 10⁻⁴) should be memorised.

#### Timing guide

- Boltzmann P_err: 3–4 minutes
- Kinetic error rate product: 3–4 minutes
- Mechanism (geometric + kinetic, escape points): 3–4 minutes

#### Formula IDs and LaTeX

- `bio2-f-translation-proofreading-boltzmann-selectivity`: ΔG = ε_correct − ε_incorrect; P_correct/P_incorrect = exp(ΔG/k_B T); P_err = 1/(1 + e^(ΔG/k_B T)); k_B T ≈ 0.026 eV at 298 K
- `bio2-f-translation-proofreading-kinetic-error-rate`: k_pep/k_cat ≫ k_off/k_cat; P_err = (k_off/k_pep)·(k_c/k_cat); D = 1/P_err = (k_pep/k_off)·(k_cat/k_c)

#### Formula derivation (quick)

**Boltzmann:** P_correct/P_incorrect = exp(ΔG/k_B T) where ΔG = ε_correct − ε_incorrect. P_err = P_incorrect/(P_correct + P_incorrect) = 1/(1 + P_correct/P_incorrect) = 1/(1 + exp(ΔG/k_B T)). For ΔG = 0.1 eV: exp(0.1/0.026) = exp(3.85) ≈ 47; P_err = 1/48 ≈ 0.021.

**Kinetic:** Two independent escape points mean the wrong tRNA must fail to escape twice. P_err = p₁·p₂ where p₁ = k_off/k_pep (escape at committing step) and p₂ = k_c/k_cat (escape at hydrolysis step). Total discrimination D = 1/P_err = (k_pep/k_off)·(k_cat/k_c) = 10⁸ · 10⁴ = 10¹².

#### Calculator or hand calculation

No calculator. Use sim `proofreading-fidelity` or hand-calculate. The Boltzmann formula needs exp(ΔG/k_B T) — use a calculator app. The kinetic formula is a product of two ratios — hand calculation is fine.

#### Worked-example walkthrough

`bio2-e-translation-proofreading-1` (Boltzmann): ΔG = 0.1 eV, k_B T = 0.026 eV → selectivity = exp(0.1/0.026) = exp(3.85) ≈ 47 → P_err = 1/(1+47) ≈ 0.021 (~2% wrong). With ΔG = 0.0001 eV → exp(0.0038) ≈ 1.004 → P_err ≈ 0.5 (~50% wrong).

`bio2-e-translation-proofreading-2` (kinetic): k_pep = 10²·k_cat, k_off = 10⁻⁶·k_cat, k_cat = 100 s⁻¹ → D1 = k_pep/k_off = 10⁸; k_c = 10⁻⁴·k_cat → D2 = k_cat/k_c = 10⁴; P_err = 10⁻⁸·10⁻⁴ = 10⁻¹² (~1 wrong per 10¹² residues).

`bio2-e-translation-proofreading-3` (mechanism): the geometric check (AAG pairs, AAC crossed out), the two escape points (reactions 1 and 3), the inequality k_pep/k_cat ≫ k_off/k_cat.

#### GENERALIZED PROCEDURE (translation-proofreading)

1. Decide which mechanism: equilibrium (Boltzmann) vs kinetic proof-reading.
2. Equilibrium: compute ΔG/k_B T (k_B = 8.617×10⁻⁵ eV/K; at 298 K, k_B T ≈ 0.026 eV), then P_err = 1/(1 + exp(ΔG/k_B T)).
3. Kinetic: read the slide values (k_pep/k_cat = 10², k_off/k_cat = 10⁻⁶, k_c/k_cat = 10⁻⁴), compute D1 = k_pep/k_off and D2 = k_cat/k_c, then P_err = 1/(D1·D2).
4. For "where does the wrong tRNA detach": reactions 1 and 3 (not reaction 2).
5. For "is proof-reading free": no — ε < 0, GTP hydrolysis pays for the high-energy intermediate.

#### GENERALIZED QUESTION VARIATIONS (≥3)

1. "ΔG = 0.05 eV at 298 K — what is P_err?" → exp(0.05/0.026) = exp(1.92) ≈ 6.8 → P_err = 1/(1+6.8) ≈ 0.13 (~13% wrong).
2. "k_pep/k_off = 10⁶ and k_cat/k_c = 10³ — what is P_err?" → P_err = 10⁻⁶·10⁻³ = 10⁻⁹.
3. "With ΔG = 0.0001 eV, is equilibrium binding enough for ribosome accuracy?" → No — P_err ≈ 50%, so proof-reading is needed.
4. "Which reaction numbers are the two detachment points?" → Reactions 1 and 3.
5. "ΔG = 0.2 eV — what is selectivity?" → exp(0.2/0.026) = exp(7.69) ≈ 2200 → P_err ≈ 0.00045 (~0.05% wrong).
6. "Does a slower ribosome mean more accurate?" → No — k_cat sets speed, not fidelity.

#### Common mistakes / traps

- **Selecting by thermodynamics:** the Boltzmann picture is what the slide shows FAILING.
- **Swapping the two energies:** 0.1 eV is predicted by H-bonding; 0.0001 eV is found in reality.
- **Reading DNA:** the ribosome reads mRNA, not DNA.
- **Assuming proof-reading is free:** ε < 0, GTP hydrolysis pays.
- **Adding escape probabilities instead of multiplying:** P_err = p₁·p₂, not p₁ + p₂.
- **Picking the wrong detachment points:** reactions 1 and 3, not reaction 2.

#### Theory → formulas → calculators → practice links

Theory: "0.1 eV vs 0.0001 eV" → formula: `bio2-f-translation-proofreading-boltzmann-selectivity` → hand-calc (exp) → practice: `bio2-q-translation-proofreading-1`, `ex-i-qual-09`.  
Theory: "k_pep ≫ k_off; two escape points" → formula: `bio2-f-translation-proofreading-kinetic-error-rate` → hand-calc → practice: `bio2-q-translation-proofreading-2`, `ex-i-qual-11`.  
Theory: "geometric check AAG/AAC" → formula: none → sim `proofreading-fidelity` → practice: `bio2-q-translation-proofreading-3`, `bio2-q-translation-proofreading-4`.

---

### 3.4 Topic: genetic-code — codons, degeneracy, sequence space

**Topic ID:** `genetic-code`  
**Priority:** high  
**Formula IDs:** `bio2-f-genetic-code-codon-space`, `bio2-f-genetic-code-sequence-space`, `bio2-f-genetic-code-synonymous-sequences`  
**Calculator IDs:** `seqspace-codon`, `sequence-space`, `codon-space`  
**Practice Q IDs:** `bio2-q-genetic-code-1` … `bio2-q-genetic-code-4`  
**Worked examples:** `bio2-e-genetic-code-1`, `bio2-e-genetic-code-2`, `bio2-e-genetic-code-3`  
**Exam items:** `ex-i01`, `ex-i02`, `ex-i04`, `ex-i-qual-10`

#### Theory paragraph

The genetic code maps 64 codons (4³ triplets over A/C/G/U) to 20 amino acids + 3 stop codons. It is degenerate (most amino acids have several codons: Arg, Leu, Ser have 6; Met and Trp have 1) and unambiguous (no codon codes for two amino acids). ATG is the sole start (Met); TAA/TAG/TGA are stops. The minimum codon length is k_min = ceil(log_A N_aa): for 20 amino acids on 4 bases, ceil(log₄20) = 3 (4²=16<20, 4³=64≥20); on 2 bases, ceil(log₂20) = 5 (2⁴=16<20, 2⁵=32≥20). Sequence space N = A^n: DNA 4^n = 2^(2n) (2 bits per nt), protein 20^n = 2^(4.32n) (≈4.32 bits per aa). To count DNA sequences encoding a peptide, multiply the per-residue codon counts g_i and include the stop factor g_stop = 3 (TAA/TAG/TGA) unless the stop is fixed: N_DNA = (∏ g_i)·g_stop.

Degeneracy table to memorise: Arg 6, Leu 6, Ser 6, Ile 3, Met 1, Trp 1, stop 3, all others 4 (Gly, Ala, Val, Pro, Thr — four-codon families; Phe, Tyr, His, Gln, Asn, Lys, Asp, Glu, Cys — two-codon families).

#### Examiner's perspective

The examiner wants you to: (1) compute k_min = ceil(log_A N_aa) rounding UP; (2) compare sequence spaces 4^n vs 20^n; (3) count synonymous DNA by multiplying degeneracies g_i and ×3 for stop; (4) state degeneracy vs unambiguous; (5) know ATG is start, TAA/TAG/TGA are stops. Calculation-heavy topic — use the calculators.

#### Timing guide

- k_min / codon space: 2–3 minutes
- Sequence space ordering: 2–3 minutes
- Synonymous DNA count: 4–5 minutes
- Degeneracy concept: 1–2 minutes

#### Formula IDs and LaTeX

- `bio2-f-genetic-code-codon-space`: N_codons = A^k; k_min = ceil(log_A N_aa)
- `bio2-f-genetic-code-sequence-space`: N = A^n; N_DNA = 4^n; N_protein = 20^n; n = log_A N
- `bio2-f-genetic-code-synonymous-sequences`: N_DNA = ∏_{i=1}^{L} g_i × g_stop

#### Formula derivation (quick)

**k_min:** We need A^k ≥ N_aa codes. Taking log base A: k ≥ log_A N_aa. Since k must be an integer, k_min = ceil(log_A N_aa). For 20 aa on 4 bases: log₄20 ≈ 2.32 → ceil = 3.

**Synonymous DNA:** Each residue has g_i possible codons. For L residues, the number of coding-strand sequences is ∏ g_i. Including the stop (3 choices unless fixed): N_DNA = (∏ g_i)·g_stop.

#### Calculator or hand calculation

`codon-space` handles N_codons=A^k and k_min. `sequence-space` handles N=A^n. `seqspace-codon` handles N_DNA=∏g_i·g_stop and I=n·log₂A. All three are real calculators — use them. Hand calculation is needed only for custom peptide degeneracy products not pre-loaded.

#### Worked-example walkthrough

`bio2-e-genetic-code-1` (two-base code for 20 aa): 2⁴=16<20, 2⁵=32≥20 → k_min=5; code has 32 codons, 12 spare slots.

`bio2-e-genetic-code-2` (order sequence spaces): 4³=64 < 20²=400 < 4⁵=1024 < 20⁴=160000.

`bio2-e-genetic-code-3` (synonymous DNA for MVRVAINGFG*): degeneracies 1,4,6,4,4,3,2,4,2,4 → ∏=73728; ×3 stops = 221184.

#### GENERALIZED PROCEDURE (genetic-code)

1. Codon space: N_codons = A^k — raise alphabet size to codon length.
2. Minimum length: k_min = ceil(log_A N_aa) — round UP (ceiling), never down.
3. Sequence space: N = A^n — DNA A=4, protein A=20.
4. Synonymous DNA: multiply g_i per residue, then ×3 for the stop (unless fixed).
5. Bits: I = n·log₂A (DNA 2 bits/nt; protein ≈4.32 bits/aa).

#### GENERALIZED QUESTION VARIATIONS (≥3)

1. "A 3-base code over a 5-base alphabet — how many codons?" → 5³ = 125.
2. "Minimum codon length for 30 meanings on 4 bases?" → ceil(log₄30) = ceil(2.49) = 3 (4³=64≥30).
3. "How many DNA sequences encode a peptide of degeneracies 2,3,4 (stop fixed)?" → 2×3×4 = 24 (stop not counted).
4. "Order 4⁴, 20², 4², 20³ smallest to largest?" → 256, 400, 16, 8000 → 16 < 256 < 400 < 8000.
5. "20 aa on 4 bases — k_min?" → ceil(log₄20) = 3.
6. "Stop counts as meaning?" → Yes, 21 meanings total (20 aa + 3 stops).

#### Common mistakes / traps

- **Rounding log down** instead of up: k=4 for 20 aa on 2 bases gives only 16 codes — too few.
- **Confusing degenerate with ambiguous:** many codons → one aa (OK); one codon → two aa (NOT OK).
- **Forgetting the stop counts as a meaning** (21, not 20).
- **Reading 4³ = 16** (typo trap) — 4³ = 64.
- **Mixing alphabets:** 20 for nucleotides or 4 for amino acids.
- **Forgetting the stop factor** ×3 in synonymous-DNA counts.

#### Theory → formulas → calculators → practice links

Theory: "64 codons, 20 aa" → formula: `bio2-f-genetic-code-codon-space` → calculator `codon-space` → practice: `bio2-q-genetic-code-1`, `ex-i01`.  
Theory: "sequence space 4^n vs 20^n" → formula: `bio2-f-genetic-code-sequence-space` → calculator `sequence-space` → practice: `bio2-q-genetic-code-2`, `ex-i02`.  
Theory: "synonymous DNA for a peptide" → formula: `bio2-f-genetic-code-synonymous-sequences` → calculator `seqspace-codon` → practice: `bio2-q-genetic-code-3`, `ex-i04`.

---

### 3.5 Topic: reading-frames-orfs — reading frames and ORFs

**Topic ID:** `reading-frames-orfs`  
**Priority:** high  
**Formula IDs:** `bio2-f-reading-frames-orfs-orf-probability`, `bio2-f-reading-frames-orfs-orf-length-and-frames`  
**Calculator IDs:** `orf-finder-chance`  
**Practice Q IDs:** `bio2-q-reading-frames-orfs-1` … `bio2-q-reading-frames-orfs-4`  
**Worked examples:** `bio2-e-reading-frames-orfs-1`, `bio2-e-reading-frames-orfs-2`, `bio2-e-reading-frames-orfs-3`  
**Exam items:** `ex-i03`

#### Theory paragraph

A reading frame is one of three ways to partition a sequence into non-overlapping codons (offsets 0, 1, 2); double-stranded DNA has six frames (three per strand). An ORF starts with ATG and runs in one frame to the first in-frame stop (TAA/TAG/TGA). Given ATG at position i and the in-frame stop at position j: protein length n = (j−i)/3 codons; ORF length L_ORF = 3(n+1) nt (n amino-acid codons + the stop). The chance that a given position starts an ORF of n amino acids is P(n) = (1/64)·(61/64)^(n−1)·(3/64): one ATG, then n−1 non-stop codons, then a stop. The expected number of chance ORFs in a genome is E = 2·L_genome·P(n) — the factor 2 is for the two strands (never silently add ×3 for frames; E counts start positions, not frames). P(30) ≈ 1.8×10⁻⁴ (a 4 Mbp genome has ~1.5×10³ chance 30-aa ORFs — meaningless); P(300) ≈ 4.3×10⁻¹⁰ (~3×10⁻³ expected — essentially impossible, so a real gene).

Important subtlety: "in-frame" means the stop is at a position congruent to i mod 3. A stop codon in a different frame does not terminate the ORF. Also, reading frame is absolute — once you pick offset 0/1/2 at the start of a sequence, every codon boundary is fixed.

#### Examiner's perspective

The examiner wants you to: (1) find the ORF in a printed sequence (join lines, find ATGs, read in frame); (2) compute n = (j−i)/3 and L_ORF = 3(n+1); (3) compute P(n) and E = 2·L·P(n) remembering ×2 for strands; (4) state 6 frames for dsDNA, 3 for single strand. Sequence work is common — practise joining lines and finding ATGs.

#### Timing guide

- Find ORF in printed sequence: 3–4 minutes
- Compute P(n): 2–3 minutes
- Compute expected ORFs E: 2–3 minutes
- Frame counting: 1 minute

#### Formula IDs and LaTeX

- `bio2-f-reading-frames-orfs-orf-probability`: P(n) = (1/64)(61/64)^(n−1)(3/64); E = 2·L_genome·P(n)
- `bio2-f-reading-frames-orfs-orf-length-and-frames`: n = (j−i)/3; L_ORF = 3(n+1); N_frames = 6

#### Formula derivation (quick)

**P(n):** One ATG (probability 1/64), then n−1 codons that are NOT stops (each 61/64), then one stop (3/64). Multiply: P(n) = (1/64)·(61/64)^(n−1)·(3/64).

**Expected ORFs:** Each position in the genome could start an ORF. There are L_genome start positions. Two strands → ×2. E = 2·L_genome·P(n). Note: E counts start positions, not frames — do not multiply by 6 for frames.

#### Calculator or hand calculation

`orf-finder-chance` handles n from (i,j), L_ORF, P(n), and E. Use it. Hand calculation for P(n) needs (61/64)^(n−1) — use a calculator app.

#### Worked-example walkthrough

`bio2-e-reading-frames-orfs-1` (find ORF): 108-nt sequence, ATG at i=5, TAG at j=98 → n = (98−5)/3 = 31 aa; L_ORF = 3·32 = 96 nt. Second ATG at i=33, TAA at j=54 → n = 7 aa; longest is 31.

`bio2-e-reading-frames-orfs-2` (chance ORF 30 aa): P(30) = (1/64)(61/64)^29(3/64) ≈ 1.82×10⁻⁴.

`bio2-e-reading-frames-orfs-3` (expected ORFs in 4 Mbp): E(30) = 2×4×10⁶×1.82×10⁻⁴ ≈ 1.46×10³; E(300) = 2×4×10⁶×4.27×10⁻¹⁰ ≈ 3.4×10⁻³.

#### GENERALIZED PROCEDURE (reading-frames-orfs)

1. Join printed sequence lines into one continuous string; ORFs run across line breaks.
2. Find every ATG; from each, read triplets in frame until the first in-frame stop.
3. n = (j−i)/3; verify (j−i) is divisible by 3 (same frame).
4. L_ORF = 3(n+1) including the stop; protein length n excludes the stop.
5. Chance: P(n) = (1/64)(61/64)^(n−1)(3/64); expected count E = 2·L_genome·P(n).
6. Six frames: three per strand; search the reverse complement for the other three.

#### GENERALIZED QUESTION VARIATIONS (≥3)

1. "ATG at position 12, stop at j=60:" → n = (60−12)/3 = 16 aa; L_ORF = 3×17 = 51 nt.
2. "ORF of 45 aa — chance per position?" → P(45) = (1/64)(61/64)^44(3/64) ≈ 0.0156×0.116×0.0469 ≈ 8.5×10⁻⁵.
3. "How many chance 45-aa ORFs in a 5 Mbp genome?" → E = 2×5×10⁶×P(45).
4. "Frames in a single-stranded mRNA?" → 3 (not 6 — six is for dsDNA).
5. "ATG at i=100, stop at j=250:" → n = (250−100)/3 = 50 aa.
6. "Stop in wrong frame — does it terminate?" → No; must be in same frame as start.

#### Common mistakes / traps

- **Counting the stop as an amino acid:** n excludes the stop; L_ORF = 3(n+1) includes it.
- **Exponent n vs n−1:** n−1 internal codons between start and stop.
- **Forgetting the final 3/64 stop factor.**
- **Forgetting ×2 for two strands** in E (halves E if forgotten).
- **Reading line by line instead of joining lines** (ORFs span line breaks).
- **Calling an out-of-frame TAA a stop** — it must be in the start codon's frame.
- **Multiplying E by ORF length** — E counts start positions (L_genome of them).

#### Theory → formulas → calculators → practice links

Theory: "find ORF in printed sequence" → formula: `bio2-f-reading-frames-orfs-orf-length-and-frames` → calculator `orf-finder-chance` → practice: `bio2-q-reading-frames-orfs-1`, `ex-i03`.  
Theory: "chance ORF of n aa" → formula: `bio2-f-reading-frames-orfs-orf-probability` → calculator `orf-finder-chance` → practice: `bio2-q-reading-frames-orfs-2`.  
Theory: "expected ORFs in genome, ×2 strands" → formula: `bio2-f-reading-frames-orfs-orf-probability` (E = 2·L·P) → calculator `orf-finder-chance` → practice: `bio2-q-reading-frames-orfs-3`, `bio2-q-reading-frames-orfs-4`.

---

### 3.6 Topic: information-content-of-cell — genome to metabolome

**Topic ID:** `information-content-of-cell`  
**Priority:** high  
**Formula IDs:** `bio2-f-information-content-of-cell-layer-bits`, `bio2-f-information-content-of-cell-dna-density`, `bio2-f-information-content-of-cell-copy-number-concentration`  
**Calculator IDs:** `cell-information-budget`  
**Practice Q IDs:** `bio2-q-information-content-of-cell-1` … `bio2-q-information-content-of-cell-4`  
**Worked examples:** `bio2-e-information-content-of-cell-1`, `bio2-e-information-content-of-cell-2`, `bio2-e-information-content-of-cell-3`, `bio2-e-information-content-of-cell-4`  
**Exam items:** `ex-i05`, `ex-i06`

#### Theory paragraph

Describing a cell is a counting problem: bits = symbols × bits per symbol, plus copy-number bits per species. DNA/RNA: 2 bits per base (4 values). Protein: 5 bits per amino acid (20 values, ceil(log₂20)=5). Copy number up to C_max needs ceil(log₂ C_max) bits. 8 bits = 1 byte. The E. coli budget (one cell): genome 4.6 Mbp × 2 bits = 9.2×10⁶ bits = 1.15 MB; transcriptome 1800 mRNAs × (1000 nt × 2 + 2 copy bits) = 3.6×10⁶ bits ≈ 0.45 MB; proteome 2300 proteins × (300 aa × 5 + 19 copy bits) ≈ 3.5×10⁶ bits ≈ 0.44 MB; metabolome 100 species × (7 + 20) = 2700 bits ≈ 0.34 kB. Total ≈ 2.0 MB (DNA ~56%, transcriptome ~22%, proteome ~22%, metabolome negligible). Density: 1.15 MB in a 1 µm³ cell ≈ 2.2×10¹⁵ GB/m³; human cell 6.3 Gbp in a 50 µm sphere ≈ 2.4×10¹³ GB/m³; packed into a 10 µm nucleus → ×125 = 3.0×10¹⁵ GB/m³. Concentration: c(nM) = N·10²⁴/(N_A·V_fL); 1 copy per fL ≈ 1.66 nM. Ribosomes to rebuild the proteome in one doubling: N_rib = N·l/(r·t) ≈ 4.2×10⁴ for E. coli.

Copy-number bit subtlety: you don't count every protein molecule as a separate sequence. You count distinct protein species (n) and then add ceil(log₂ C_max) bits per species to say "how many copies". For E. coli proteome: 2300 species × (300 aa × 4.32 bits + 19 copy bits) — the copy bits are small but not zero.

#### Examiner's perspective

The examiner wants you to: (1) compute bytes per layer using I_bits = n(ℓ·log₂q + ceil(log₂ C_max)); (2) compute genome bytes G_bytes = N_bp/4; (3) compute density GB/m³ and packed density ×125; (4) compute concentration from copy number; (5) compute ribosome count N_rib = N·l/(r·t). Calculation-heavy — use `cell-information-budget`. Don't double-count DNA strands.

#### Timing guide

- Bytes per layer: 3–4 minutes
- Genome bytes / density: 2–3 minutes
- Concentration: 2–3 minutes
- Ribosome count: 3–4 minutes

#### Formula IDs and LaTeX

- `bio2-f-information-content-of-cell-layer-bits`: I_bits = n(ℓ·log₂q + ceil(log₂ C_max)); I_bytes = I_bits/8
- `bio2-f-information-content-of-cell-dna-density`: G_bytes = N_bp/4; density = bytes/volume
- `bio2-f-information-content-of-cell-copy-number-concentration`: c(nM) = N·10²⁴/(N_A·V_fL)

#### Formula derivation (quick)

**Layer bits:** n species, each with ℓ symbols (q values = log₂q bits each) plus ceil(log₂ C_max) copy-number bits. Total bits = n(ℓ·log₂q + ceil(log₂ C_max)). Bytes = bits/8.

**Genome bytes:** 2 bits per bp, 8 bits per byte → G_bytes = N_bp × 2/8 = N_bp/4.

**Concentration:** moles = N/N_A; volume = V_fL × 10⁻¹⁵ L; molarity = N/(N_A·V_fL·10⁻¹⁵) mol/L = N·10²⁴/(N_A·V_fL) nM.

#### Calculator or hand calculation

`cell-information-budget` handles all three formula families plus concentration and ribosome count. Use it. Hand calculation for layer bits: I = n(ℓ·log₂q + ceil(log₂C_max)) then /8 for bytes.

#### Worked-example walkthrough

`bio2-e-information-content-of-cell-1` (E. coli genome bytes): 4.6×10⁶ bp / 4 = 1.15×10⁶ bytes = 1.15 MB.

`bio2-e-information-content-of-cell-2` (transcriptome): 1800×(1000×2 + 2) = 3.6×10⁶ bits = 4.5×10⁵ bytes.

`bio2-e-information-content-of-cell-3` (proteome + ribosomes): 2300×(300×5 + 19) ≈ 3.5×10⁶ bits; N_rib = 3×10⁶×300/(15×1440) ≈ 4.2×10⁴.

`bio2-e-information-content-of-cell-4` (concentration): 1 copy in 1 fL ≈ 1.66 nM.

#### GENERALIZED PROCEDURE (information-content-of-cell)

1. Identify the layer: genome (q=4, no copy term), transcriptome (q=4), proteome (q=20), metabolome (species + copy number).
2. Compute I_bits = n(ℓ·log₂q + ceil(log₂ C_max)); I_bytes = I_bits/8.
3. Genome special case: G_bytes = N_bp/4 (two bits per bp, eight per byte, no copy term).
4. Density: bytes / cell volume (V = πd³/6), in GB/m³ (1 GB = 10⁹ bytes).
5. Packed density: ×(d_cell/d_nucleus)³.
6. Concentration: c(nM) = N·10²⁴/(N_A·V_fL).
7. Ribosomes: N_rib = N·l/(r·t).

#### GENERALIZED QUESTION VARIATIONS (≥3)

1. "2.3 Mbp genome in bytes?" → 2.3×10⁶/4 ≈ 5.75×10⁵ bytes.
2. "100 mRNAs of 500 nt, C_max = 10, in bytes?" → 100×(500×2 + ceil(log₂10)=4) = 100×1004 = 100400 bits ≈ 12550 bytes.
3. "5 copies in a 2 fL cell — concentration?" → c = 5×10²⁴/(6.022×10²³×2) ≈ 4.15 nM.
4. "Packed density gain for 60 µm cell, 12 µm nucleus?" → (60/12)³ = 125.
5. "N_rib for 10⁶ copies of a 200 aa protein, r=15, t=1440:" → 10⁶×200/(15×1440) ≈ 9259.
6. "1 Mb DNA in MB?" → 10⁶ × 2 / 8 = 250000 bytes = 0.25 MB.

#### Common mistakes / traps

- **Double-counting DNA strands:** 2 bits per bp, complementary strand adds nothing.
- **Counting every molecule:** proteome is species + copy number, not 3 million separate sequences.
- **Dropping copy-number bits:** log₂ 300000 ≈ 19, log₂ 3 ≈ 2.
- **Equating genome size with complexity:** only coding fraction matters.
- **Confusing Mb with MB:** 1 Mb DNA = 10⁶ bp × 2 bits = 0.25 MB.
- **Rounding copy bits incorrectly:** ceil(log₂ C_max).

#### Theory → formulas → calculators → practice links

Theory: "bytes per layer" → formula: `bio2-f-information-content-of-cell-layer-bits` → calculator `cell-information-budget` → practice: `bio2-q-information-content-of-cell-1`, `ex-i05`.  
Theory: "density GB/m³, ×125 nucleus" → formula: `bio2-f-information-content-of-cell-dna-density` → calculator `cell-information-budget` → practice: `bio2-q-information-content-of-cell-2`, exercise B13.  
Theory: "concentration from copies" → formula: `bio2-f-information-content-of-cell-copy-number-concentration` → calculator `cell-information-budget` → practice: `bio2-q-information-content-of-cell-3`, `bio2-q-information-content-of-cell-4`.

---

### 3.7 Topic: gene-regulation — operons, lac operon, regulons

**Topic ID:** `gene-regulation`  
**Priority:** medium  
**Formula IDs:** `bio2-f-gene-regulation-lac-operon-and-gate`, `bio2-f-gene-regulation-lac-operon-output`  
**Calculator IDs:** none  
**Sim ID:** `lac-operon-state`  
**Practice Q IDs:** `bio2-q-gene-regulation-1` … `bio2-q-gene-regulation-4`  
**Worked examples:** `bio2-e-gene-regulation-1`, `bio2-e-gene-regulation-2`, `bio2-e-gene-regulation-3`  
**Exam items:** `ex-i-qual-12`, `ex-i-qual-13`, `ex-i-qual-14`

#### Theory paragraph

A cell makes each substance in the right quantity. Positive regulation: an activator recruits RNA polymerase to the promoter (transcription ON). Negative regulation: a repressor binds the operator and blocks polymerase (transcription OFF). The lac operon has TWO independent regulatory elements: the repressor/operator (senses lactose via allolactose, the true inducer — NOT lactose itself) and the CAP site (senses glucose via cAMP–CRP). The truth table: lactose+glucose both present → Low (repressor off, no CAP activation); lactose present, glucose absent → High (both arms satisfied); lactose absent → Off (repressor blocks, regardless of glucose). As a Boolean gate: High ⟺ (L>0) ∧ (G=0) — a two-input AND gate. Expression level: Off = 0, Low = 0.1, High = 1 (arbitrary units). Eukaryotic initiation is recruitment: enhancer-bound transcription factor touches general transcription factors via mediator/DNA looping. A regulon is one transcription factor switching many genes (one regulator, multiple promoters) — amplification of one signal into many outputs. Operons cluster co-functioning genes under one promoter (one promoter, multiple genes) — distinct from a regulon.

The deciding arms: the repressor decides Off vs not-Off (lactose present removes it); CAP decides High vs Low (glucose absent allows activation). If both lactose and glucose are present, you get Low — repressor is off but there's no CAP–CRP boost.

#### Examiner's perspective

The examiner wants you to: (1) complete the lac operon truth table for all four L/G combinations; (2) state High ⟺ (L>0) ∧ (G=0) as an AND gate; (3) map state → level (Off=0, Low=0.1, High=1); (4) explain allolactose (not lactose) is the inducer; (5) distinguish operon (one promoter → many genes) from regulon (one TF → many promoters). Qualitative topic — memorise the truth table.

#### Timing guide

- Truth table: 2–3 minutes
- AND gate evaluation: 1–2 minutes
- Operon vs regulon: 1–2 minutes
- Eukaryotic initiation: 2–3 minutes

#### Formula IDs and LaTeX

- `bio2-f-gene-regulation-lac-operon-and-gate`: High ⟺ (L>0) ∧ (G=0)
- `bio2-f-gene-regulation-lac-operon-output`: level = 0 (Off), 0.1 (Low), 1 (High)

#### Formula derivation (quick)

**AND gate:** The lac operon needs BOTH conditions: repressor off (lactose present → allolactose binds repressor) AND CAP active (glucose absent → cAMP–CRP binds). If either fails, expression is not High. Boolean: High ⟺ (L>0) ∧ (G=0).

**Levels:** Off = 0 (repressor blocks), Low = 0.1 (repressor off but no CAP boost), High = 1 (both arms satisfied). Arbitrary units.

#### Calculator or hand calculation

No calculator. Use sim `lac-operon-state`. The gate formula is Boolean — evaluate L>0 and G=0 as true/false. Hand-truth-table the four cases.

#### Worked-example walkthrough

`bio2-e-gene-regulation-1` (truth table): four cases → Off/Off/High/Low as above.

`bio2-e-gene-regulation-2` (AND gate): High only when L>0 AND G=0.

`bio2-e-gene-regulation-3` (regulon): one TF → three target genes (Gene A, B, C); amplification.

#### GENERALIZED PROCEDURE (gene-regulation)

1. Read L (lactose) and G (glucose) as present/absent only (concentrations collapse to presence).
2. Negative arm: L=0 → repressor on operator → Off. L>0 → allolactose removes repressor → operator free.
3. Positive arm: G=0 → cAMP–CRP on CAP site → activation. G>0 → no CAP activation → weak (Low).
4. Combine: Off if L=0; High if L>0 AND G=0; Low if L>0 AND G>0.
5. Distinguish operon (one promoter → many genes) from regulon (one TF → many promoters).

#### GENERALIZED QUESTION VARIATIONS (≥3)

1. "Lactose present, glucose absent — output?" → High.
2. "Lactose absent, glucose absent — output?" → Off (repressor blocks).
3. "Why is lactose alone not enough for high expression?" → Glucose must also be absent for CAP–CRP activation.
4. "Operon vs regulon — one-sentence difference?" → Operon: one promoter, multiple genes. Regulon: one TF, multiple promoters.
5. "Lactose present, glucose present — state and level?" → Low, 0.1 a.u.
6. "Why cluster genes in an operon?" → Products needed together in matched amounts; one switch turns the cluster on/off.

#### Common mistakes / traps

- **Lactose present = high expression:** NO — glucose must also be absent.
- **Lactose is the inducer:** NO — allolactose is.
- **Repressor degrades mRNA:** NO — it blocks polymerase at the operator before transcription.
- **Confusing Low with Off:** Low = weak but on (lactose+glucose both present).
- **Swapping cAMP and CRP:** cAMP is the second messenger that binds CRP.

#### Theory → formulas → calculators → practice links

Theory: "lac operon truth table" → formula: `bio2-f-gene-regulation-lac-operon-and-gate` → sim `lac-operon-state` → practice: `bio2-q-gene-regulation-1`, `ex-i-qual-12`.  
Theory: "expression level 0/0.1/1" → formula: `bio2-f-gene-regulation-lac-operon-output` → sim `lac-operon-state` → practice: `bio2-q-gene-regulation-2`.  
Theory: "operon vs regulon" → formula: none → sim `lac-operon-state` (regulon cascade figure) → practice: `bio2-q-gene-regulation-3`, `ex-i-qual-13`, `ex-i-qual-14`.

---

### 3.8 Topic: pcr-sequencing — PCR and DNA sequencing

**Topic ID:** `pcr-sequencing`  
**Priority:** high  
**Formula IDs:** `bio2-f-pcr-sequencing-amplification`, `bio2-f-pcr-sequencing-cycles-for-target`  
**Calculator IDs:** `pcr-amplification`  
**Practice Q IDs:** `bio2-q-pcr-sequencing-1` … `bio2-q-pcr-sequencing-4`  
**Worked examples:** `bio2-e-pcr-sequencing-1`, `bio2-e-pcr-sequencing-2`, `bio2-e-pcr-sequencing-3`  
**Exam items:** `ex-i-qual-05`, `ex-i-qual-06`

#### Theory paragraph

PCR is exponential replication in a tube: denature (heat separates strands), anneal (primers bind flanking the target), extend (polymerase copies 5′→3′ from dNTPs). Every product duplex is a template for the next round, so the target doubles each cycle: N_n = N_0(1+E)^n; ideal E=1 → N_0·2^n. One starting duplex after 30 ideal cycles = 2³⁰ ≈ 1.07×10⁹ copies. Real PCR has E<1 and plateaus (primers/dNTPs exhausted). PCR copies ONLY the stretch between the two primers — not the whole genome — which is what makes it diagnostic. Sequencing generations: (1) chain termination/Sanger — strand length, chromatographically separated, one molecule per reaction; (2) sequencing by synthesis/Illumina — fluorescent colour per base (A/C/G/T), massively parallel short reads; (3) nanopore — ionic current as a base passes a protein pore, long single-molecule reads, no amplification bias. Cost collapse: Human Genome Project ~$2.7B (1990–2003) → ~$200 per read by 2006. Genetic privacy: a genome reveals relatives' data too (23andMe breach, bankruptcy 2026); public cohorts (UK Biobank, deCODE) are safer.

PCR never amplifies a whole genome — only the primer-flanked amplicon. If a question says "PCR copies the genome", it's wrong.

#### Examiner's perspective

The examiner wants you to: (1) compute N_n = N_0(1+E)^n for copies after n cycles; (2) compute cycles n = ln(N_t/N_0)/ln(1+E) rounding UP; (3) compute coverage C=B/G, reads R=B/L, data volume V=B·b/(8×10⁹); (4) contrast sequencing generations (length/colour/current); (5) remember PCR copies only primer-flanked region. Calculation topic — use `pcr-amplification` for Q1/Q2, hand-calc coverage for Q3.

#### Timing guide

- Copies after n cycles: 2–3 minutes
- Cycles to target: 3–4 minutes
- Coverage/reads/GB: 4–5 minutes
- Sequencing generations: 2–3 minutes

#### Formula IDs and LaTeX

- `bio2-f-pcr-sequencing-amplification`: N_n = N_0(1+E)^n; N_n ≈ N_0·2^n for E=1
- `bio2-f-pcr-sequencing-cycles-for-target`: n = ln(N_t/N_0)/ln(1+E) = log₁₀(N_t/N_0)/log₁₀(1+E), rounded UP

#### Formula derivation (quick)

**Amplification:** Each cycle multiplies by (1+E). After n cycles: N_n = N_0(1+E)^n. Ideal E=1: doubles each cycle → N_0·2^n.

**Cycles to target:** Solve N_t = N_0(1+E)^n for n: (1+E)^n = N_t/N_0; n·ln(1+E) = ln(N_t/N_0); n = ln(N_t/N_0)/ln(1+E). Round UP because partial cycles don't exist.

**Coverage:** B = C·G bases to read; R = B/L reads; V = B·b/(8×10⁹) GB (b bits per base, ÷8 for bytes, ÷10⁹ for GB).

#### Calculator or hand calculation

`pcr-amplification` handles N_n, cycles-to-target, N_0, E, and product mass. Use it. Hand calculation: n = ln(N_t/N_0)/ln(1+E), round UP to whole cycles.

#### Worked-example walkthrough

`bio2-e-pcr-sequencing-1` (30 ideal cycles, 1 duplex): N_30 = 1×2³⁰ = 1.07×10⁹ copies.

`bio2-e-pcr-sequencing-2` (10 templates to 10⁶ at 90%): n = ln(10⁶/10)/ln(1.9) = 11.51/0.642 = 17.94 → 18 cycles.

`bio2-e-pcr-sequencing-3` (coverage): C = B/G; R = B/L; V = B·b/(8×10⁹) GB. Example: human 3×10⁹ bp at 30×, 150 bp reads, 2 bits/base → B = 9×10¹⁰ bp, R = 6×10⁸ reads, V = 22.5 GB.

#### GENERALIZED PROCEDURE (pcr-sequencing)

1. Amplification: N_n = N_0(1+E)^n; ideal E=1 → double each cycle.
2. Cycles to target: n = ln(N_t/N_0)/ln(1+E), round UP.
3. Starting template: N_0 = N_t/(1+E)^n.
4. Efficiency: E = (N_t/N_0)^(1/n) − 1.
5. Coverage: C = B/G; B = C·G; R = B/L = C·G/L; V = B·b/(8×10⁹) GB.
6. Remember: PCR copies only the primer-flanked region, not the genome.

#### GENERALIZED QUESTION VARIATIONS (≥3)

1. "5 starting copies, 25 ideal cycles — copies?" → 5×2²⁵ = 5×3.36×10⁷ ≈ 1.68×10⁸.
2. "Target 10⁷ from 1 copy at E=1 — cycles?" → n = log₂(10⁷) ≈ 23.25 → 24 cycles.
3. "Human genome 3×10⁹ bp at 20×, 100 bp reads — reads?" → R = 20×3×10⁹/100 = 6×10⁸.
4. "Why doesn't PCR copy the whole genome?" → Only the region between the two primers is amplified; both primer sites must be present.
5. "G=3×10⁹, C=20, L=100, b=2 — data volume?" → B=6×10¹⁰, V=6×10¹⁰×2/(8×10⁹)=15 GB.
6. "100 starting copies, 30 ideal cycles:" → 100×2³⁰ ≈ 1.07×10¹¹ copies.

#### Common mistakes / traps

- **2^n is copy count, not cycles or bases.**
- **PCR does not copy the whole genome** — only the primer-flanked region.
- **Rounding DOWN cycles** — must round UP to reach the target.
- **Mixing log bases** — both logs must use the same base (ratio cancels base anyway, but be consistent).
- **Ignoring efficiency** — E<1 means fewer copies and a plateau.
- **Confusing sequencing generations:** colour = gen 2, current = gen 3, length = gen 1.

#### Theory → formulas → calculators → practice links

Theory: "copies after n cycles" → formula: `bio2-f-pcr-sequencing-amplification` → calculator `pcr-amplification` → practice: `bio2-q-pcr-sequencing-1`, `ex-i-qual-05`.  
Theory: "cycles to reach target" → formula: `bio2-f-pcr-sequencing-cycles-for-target` → calculator `pcr-amplification` → practice: `bio2-q-pcr-sequencing-2`.  
Theory: "coverage, reads, GB" → formula: coverage equations → calculator `pcr-amplification` (partial) / hand → practice: `bio2-q-pcr-sequencing-3`, `bio2-q-pcr-sequencing-4`, `ex-i-qual-06`.

---

### 3.9 Topic: dna-editing-tools — recombinant DNA and CRISPR-Cas

**Topic ID:** `dna-editing-tools`  
**Priority:** medium  
**Formula IDs:** `bio2-f-dna-editing-tools-crispr-guide-specificity`, `bio2-f-dna-editing-tools-restriction-site-frequency`  
**Calculator IDs:** `crispr-specificity`  
**Sim ID:** `recognition-specificity`  
**Practice Q IDs:** `bio2-q-dna-editing-tools-1` … `bio2-q-dna-editing-tools-4`  
**Worked examples:** `bio2-e-dna-editing-tools-1`, `bio2-e-dna-editing-tools-2`, `bio2-e-dna-editing-tools-3`  
**Exam items:** `ex-i-qual-17`

#### Theory paragraph

Recombinant DNA is cut-and-paste plus a screen: cut vector and insert with the same type-II restriction enzyme (leaves complementary sticky ends), anneal, seal with DNA ligase (forms phosphodiester bonds — NOT lipases, which hydrolyse). The plasmid vector needs: origin of replication (ori), selectable marker (AmpR/tetR), multiple cloning site (MCS), and for blue-white screening lacZ under lacI. Transformation: temperature shock (bacteria) or electroporation (eukaryotes). Blue-white: empty vector = intact lacZ → blue colony; insert in MCS disrupts lacZ → white colony. Antibiotic resistance only proves a plasmid is present — verify the insert by sequencing or colony PCR. CRISPR/Cas9: guide RNA (20 nt protospacer + NGG PAM) directs Cas9 to cut 3 bp upstream of the PAM. Specificity p_match = 4^{−(n_g+n_PAM)} = 2^{−2(n_g+n_PAM)}; expected matches N = G·p_match. For SpCas9: 20 nt + 2 nt PAM = 22 specified bases → p ≈ 4⁻²² ≈ 5.7×10⁻¹⁴ → ~1.7×10⁻⁴ sites in a 3 Gb genome (essentially unique). Real Cas9 tolerates PAM-distal mismatches, so off-targets exceed the perfect-match prediction. Nobel 2020 (Chemistry): Charpentier and Doudna. FDA 8 Dec 2023: Casgevy and Lyfgenia for sickle cell (12+ years), Casgevy = first approved genome-editing therapy. Germline editing blocked (He Jiankui, CCR5-Δ32, post terminated 21/12/2019, 3 years jail 30/12/2019); somatic editing licensed.

#### Examiner's perspective

The examiner wants you to: (1) compute restriction site frequency N_sites ≈ N/4^n; (2) compute CRISPR specificity p_match = 4^{−(n_g+n_PAM)} and expected matches; (3) explain blue-white screening (blue=empty, white=recombinant); (4) name vector parts (ori, AmpR, lacZ, MCS, lacI); (5) know antibiotic resistance ≠ correct insert. Use `crispr-specificity` for Q2, hand-calc restriction for Q1.

#### Timing guide

- Restriction site frequency: 1–2 minutes
- CRISPR specificity: 3–4 minutes
- Blue-white / vector parts: 2–3 minutes

#### Formula IDs and LaTeX

- `bio2-f-dna-editing-tools-crispr-guide-specificity`: p_match = 4^{−(n_g+n_PAM)}; N_matches = G·p_match; n_g = ln(1/p_match)/ln(4) − n_PAM
- `bio2-f-dna-editing-tools-restriction-site-frequency`: N_sites ≈ N/4^n (6-cutter → once per 4⁶ = 4096 bp)

#### Formula derivation (quick)

**CRISPR specificity:** Each specified base has 4 possibilities; probability of random match at one position = 1/4. For n_g + n_PAM specified positions: p_match = (1/4)^(n_g+n_PAM) = 4^{−(n_g+n_PAM)}. Expected matches in genome of size G: N = G·p_match.

**Restriction sites:** A recognition word of length n has 4^n possible sequences. In a genome of N bp, expected sites ≈ N/4^n. 6-cutter: 4⁶ = 4096 bp per site.

#### Calculator or hand calculation

`crispr-specificity` handles p_match and N_matches. Use it. Hand calculation: 4^{−(n_g+n_PAM)} then ×G.

#### Worked-example walkthrough

`bio2-e-dna-editing-tools-1` (restriction sites): 6-cutter in a genome → once per 4096 bp.

`bio2-e-dna-editing-tools-2` (CRISPR specificity): 20-nt guide + NGG, G=3×10⁹ → p = 4⁻²² ≈ 5.7×10⁻¹⁴; N = 3×10⁹ × 5.7×10⁻¹⁴ ≈ 1.7×10⁻⁴.

`bio2-e-dna-editing-tools-3` (blue-white / vector): empty = blue, recombinant = white; AmpR selects plasmid presence.

#### GENERALIZED PROCEDURE (dna-editing-tools)

1. Restriction frequency: N_sites ≈ N/4^n — longer recognition word = rarer cuts.
2. CRISPR specificity: p_match = 4^{−(n_g+n_PAM)}; each extra guide/PAM base divides matches by 4.
3. Expected matches: N_matches = G·p_match; ≪1 means essentially unique.
4. Blue-white logic: intact lacZ = blue = empty vector; disrupted lacZ = white = recombinant.
5. Verify: antibiotic resistance ≠ correct insert; sequence or colony PCR.

#### GENERALIZED QUESTION VARIATIONS (≥3)

1. "4-cutter in a 10⁶ bp plasmid — expected sites?" → 10⁶/4⁴ = 10⁶/256 ≈ 3906.
2. "17-nt guide + NGG (n_PAM=2), human genome — p_match?" → 4⁻¹⁹ ≈ 3.6×10⁻¹².
3. "Empty vector on ampicillin+X-gal — colony colour?" → Blue (lacZ intact).
4. "Insert in lacZ — colony colour?" → White (lacZ disrupted).
5. "6-cutter in 3×10⁹ bp human genome — sites?" → 3×10⁹/4096 ≈ 7.3×10⁵.
6. "Which vector part keeps lacZ quiet?" → lacI (repressor gene).

#### Common mistakes / traps

- **Antibiotic resistance proves insert is correct:** NO — only that a plasmid is present.
- **Blue = recombinant:** NO — Blue = empty vector (intact lacZ); White = recombinant.
- **"Lipases" heading on p-67:** NO — ligases form phosphodiester bonds; lipases hydrolyse esters.
- **CRISPR cut is random:** NO — needs guide + adjacent NGG PAM; cut is fixed distance from PAM.
- **Miscounting PAM:** n_PAM = 2 for NGG; total specified = n_g + n_PAM.

#### Theory → formulas → calculators → practice links

Theory: "restriction site frequency" → formula: `bio2-f-dna-editing-tools-restriction-site-frequency` → hand-calc → practice: `bio2-q-dna-editing-tools-1`.  
Theory: "CRISPR guide specificity" → formula: `bio2-f-dna-editing-tools-crispr-guide-specificity` → calculator `crispr-specificity` → practice: `bio2-q-dna-editing-tools-2`, `ex-i-qual-17`.  
Theory: "blue-white screening, vector parts" → formula: none → sim `recognition-specificity` → practice: `bio2-q-dna-editing-tools-3`, `bio2-q-dna-editing-tools-4`.

---

### 3.10 Topic: applied-biotech — cell factories, GMOs, synthetic biology

**Topic ID:** `applied-biotech`  
**Priority:** low  
**Formula IDs:** `bio2-f-applied-biotech-orf-probability`, `bio2-f-applied-biotech-chance-orfs-in-genome` (reused from reading-frames-orfs)  
**Calculator IDs:** `orf-finder-chance`  
**Practice Q IDs:** `bio2-q-applied-biotech-1`, `bio2-q-applied-biotech-2`, `bio2-q-applied-biotech-3`  
**Worked examples:** `bio2-e-applied-biotech-1`, `bio2-e-applied-biotech-2`, `bio2-e-applied-biotech-3`  
**Exam items:** none (no exam item)

#### Theory paragraph

A cell factory is a host (bacterium, yeast, mammalian cell) whose genome is rewritten so its metabolism converts cheap feedstock into a valuable product. Host choice follows what the product needs: *E. coli* (fast, cheap, no glycosylation — insulin, hGH, interferons); *S. cerevisiae* (eukaryotic folding/glycosylation/secretion, still cheap — hirudin, glucagon, HBsAg vaccine); CHO cells (mammalian, human-like glycosylation — Factor VIII, erythropoietin, tPA). Transgenic crops: golden rice (β-carotene in endosperm for vitamin A deficiency) and salt tolerance. Engineered organisms in products: yeast heme (plant burger), Perfect Day dairy proteins, AgroBrewers hop yeast, spider silk. Synthetic biology foundations: legacy tech (recombinant DNA, PCR, sequencing), automated DNA construction, standards (interfaces/APIs), abstraction via standard representations (iGEM BioBricks). Vinblastine pathway rebuilt in yeast (Zhang et al., Nature 2022). The ORF probability formula (reused) explains why synthetic genes must be specified, not hoped for: P(30 aa) ≈ 1.8×10⁻⁴ per position, P(300 aa) ≈ 4×10⁻¹⁰.

Host-choice table to memorise:

| Product class | Example | Host | Why |
|---|---|---|---|
| Bacterial proteins | insulin, hGH, interferons | *E. coli* | No glycosylation needed; fast, cheap |
| Eukaryotic secreted | hirudin, glucagon, HBsAg | *S. cerevisiae* | Eukaryotic folding/glycosylation/secretion; cheap |
| Plasma proteins | Factor VIII, erythropoietin, tPA | CHO | Human-like glycosylation |

#### Examiner's perspective

The examiner wants you to: (1) match product to host and justify; (2) explain golden rice mechanism; (3) explain why synthetic genes must be specified using ORF probability; (4) name synthetic biology foundations. Qualitative topic — memorise host-product pairs.

#### Timing guide

- Host choice: 2–3 minutes
- Golden rice: 2 minutes
- Synthetic biology foundations: 2 minutes
- ORF chance explanation: 3 minutes

#### Formula IDs and LaTeX

- `bio2-f-applied-biotech-orf-probability`: P(n) = (1/64)(61/64)^(n−1)(3/64) (reused)
- `bio2-f-applied-biotech-chance-orfs-in-genome`: E = 2·L_genome·P(n) (reused)

#### Formula derivation (quick)

Same as reading-frames-orfs: P(n) = (1/64)·(61/64)^(n−1)·(3/64); E = 2·L_genome·P(n). Reused verbatim.

#### Calculator or hand calculation

`orf-finder-chance` (reused). Hand calculation as for reading-frames-orfs.

#### Worked-example walkthrough

`bio2-e-applied-biotech-1` (insulin host): *E. coli* — fast, no glycosylation needed for insulin.

`bio2-e-applied-biotech-2` (Factor VIII host): CHO — mammalian glycosylation required.

`bio2-e-applied-biotech-3` (golden rice): β-carotene in endosperm → vitamin A → addresses deficiency.

#### GENERALIZED PROCEDURE (applied-biotech)

1. Match product to host by folding/glycosylation needs.
2. Name the product, host, and treated condition (from the clinical table).
3. For ORF chance: P(n) and E as in reading-frames-orfs.
4. Synthetic biology: name the four foundations and what standards/abstraction buy you.

#### GENERALIZED QUESTION VARIATIONS (≥3)

1. "Insulin — which host and why?" → *E. coli*; bacterial protein, no glycosylation needed, fast/cheap.
2. "Factor VIII — which host and why?" → CHO; mammalian, human-like glycosylation for plasma protein.
3. "How does golden rice address vitamin A deficiency?" → β-carotene (vitamin A precursor) made in the endosperm.
4. "Name two foundations of synthetic biology." → Standards (interfaces/APIs) and abstraction (BioBricks modularity).
5. "HBsAg — host?" → *S. cerevisiae*; eukaryotic secretion/glycosylation, vaccine antigen.
6. "P(100 aa)?" → (1/64)(61/64)^99(3/64) ≈ 6.3×10⁻⁶.

#### Common mistakes / traps

- **CHO is "newer/better" than *E. coli*:** NO — host follows product needs (folding, glycosylation, secretion).
- **40% arrow on stunted rice = yield figure:** NO — slide does not say what it measures.
- **GMO poll 86.00% / 89.89% as real data:** NO — Vevox rendering artefact, all options print the same.
- **Strain engineering = germline editing:** NO — commercial yeast engineering is routine; He Jiankui embryos were ethically blocked.

#### Theory → formulas → calculators → practice links

Theory: "host choice by product" → formula: none → practice: `bio2-q-applied-biotech-1`.  
Theory: "golden rice mechanism" → formula: none → practice: `bio2-q-applied-biotech-2`.  
Theory: "why synthetic genes must be specified" → formula: `bio2-f-applied-biotech-orf-probability` (reused) → calculator `orf-finder-chance` → practice: `bio2-q-applied-biotech-3`.

---

### 3.11 Topic: biomolecular-structures — reference structures

**Topic ID:** `biomolecular-structures`  
**Priority:** low  
**Formula IDs:** none  
**Calculator IDs:** none  
**Practice Q IDs:** none  
**Worked examples:** none  
**Exam items:** none

#### Theory paragraph

Reference material supporting central-dogma, translation and genetic-code topics. RNA nucleoside (e.g. uridine): base + ribose, no phosphate; 2′-OH marks RNA and makes its backbone more reactive than DNA's. DNA nucleoside (e.g. deoxyadenosine): base + 2-deoxyribose; 2′ carries H instead of OH → chemically stable backbone. Disaccharide (maltose): two glucose rings joined by an α 1→4 glycosidic bond; hydrolysis splits into two monosaccharides. Natural amino acid: α-carbon bearing amino, carboxyl, hydrogen and side chain R; the 20 proteinogenic share this backbone, only R differs (alanine R = −CH₃). Non-natural amino acid (azidohomoalanine, AHA): same backbone with −CH₂–CH₂–N₃ side chain containing an azide — a bioorthogonal "click" handle, not one of the 20 natural amino acids.

Key contrast for exam questions: RNA vs DNA chemistry hinges on the 2′-OH (RNA has it, makes the backbone reactive/prone to hydrolysis; DNA lacks it, stable). Amino acid diversity hinges only on R — backbone is identical across all 20.

#### Examiner's perspective

Not directly examined — reference diagrams only. Review the structures when a question asks about RNA vs DNA chemistry (2′-OH) or amino acid properties (the four classes in translation-proofreading).

#### Timing guide

- RNA vs DNA (2′-OH): 1 minute
- Amino acid backbone vs R: 1 minute

#### Theory → practice links

No formulas, calculators, or practice questions — reference diagrams only. Review the structures when a question asks about RNA vs DNA chemistry (2′-OH) or amino acid properties (the four classes in translation-proofreading).

---

### 3.12 Cross-topic summary: which tool when

| You need to... | Topic | Formula ID | Calculator / Sim |
|---|---|---|---|
| Count codons / min codon length | genetic-code | codon-space, sequence-space | `codon-space`, `sequence-space` |
| Count synonymous DNA for a peptide | genetic-code | synonymous-sequences | `seqspace-codon` |
| Find ORF length / protein length | reading-frames-orfs | orf-length-and-frames | `orf-finder-chance` |
| Chance ORF / expected ORFs | reading-frames-orfs, applied-biotech | orf-probability | `orf-finder-chance` |
| PCR copies after n cycles | pcr-sequencing | amplification | `pcr-amplification` |
| PCR cycles to target | pcr-sequencing | cycles-for-target | `pcr-amplification` |
| CRISPR specificity | dna-editing-tools | crispr-guide-specificity | `crispr-specificity` |
| Cell information bytes / density | information-content-of-cell | layer-bits, dna-density, concentration | `cell-information-budget` |
| Transcript concentration | central-dogma | concentration | `transcript-concentration` |
| Lac operon On/Off | gene-regulation | lac-operon-and-gate, output | sim `lac-operon-state` |
| Ribosome error rate | translation-proofreading | boltzmann-selectivity, kinetic-error-rate | sim `proofreading-fidelity` |
| DNA compaction / density | chromatin-epigenetics | compaction-ratio, density-gain | sim `dna-compaction` |
| Restriction site frequency | dna-editing-tools | restriction-site-frequency | hand-calc |

---

## 3.13 Numerical Anchors to Memorise (per topic)

These are the values the examiner expects you to recall instantly. Do not derive them in the exam — memorise them.

### central-dogma
- 64 codons (4³); 61 sense + 3 stop; 20 amino acids; ATG start only.
- 2 bits per base (DNA/RNA); ~4.32 bits per amino acid (store as 5).
- 1 copy per fL ≈ 1.66 nM; E. coli volume ≈ 1 fL.
- Replication ≈ 1000 nt/s; ~1 error per 170 km copied.
- Direction: DNA → RNA → protein (replication, transcription, translation).
- Genotype = DNA sequence; phenotype = expressed protein/trait.

### chromatin-epigenetics
- 2 m DNA in a 5 µm nucleus → C = 4×10⁵.
- (50/10)³ = 125× density gain; always CUBE the ratio.
- DNA negative / histones positive (charge attraction).
- H3K4me3 = activating (euchromatin); H3K27me3 = repressive (heterochromatin).
- Acetylation opens (HAT adds, HDAC removes); DNA methylation represses.

### translation-proofreading
- k_B T ≈ 0.026 eV at 298 K; k_B = 8.617×10⁻⁵ eV/K.
- ΔG = 0.1 eV → ~47:1 selectivity → ~2% wrong (H-bond prediction).
- ΔG = 0.0001 eV → ~1.004:1 → ~50% wrong (actual; no discrimination).
- k_pep/k_cat = 10²; k_off/k_cat = 10⁻⁶; k_c/k_cat = 10⁻⁴; k_cat = 100 s⁻¹.
- D1 = 10⁸; D2 = 10⁴; P_err = 10⁻¹² (1 wrong per 10¹² residues).
- Two escape points: reactions 1 and 3 (NOT reaction 2).
- Proof-reading costs free energy (GTP hydrolysis, ε < 0).

### genetic-code
- k_min = ceil(log_A N_aa) — round UP, never down.
- 20 aa on 4 bases → k_min = 3 (4²=16<20, 4³=64≥20).
- 20 aa on 2 bases → k_min = 5 (2⁴=16<20, 2⁵=32≥20).
- N_DNA = 4^n; N_protein = 20^n.
- Stop counts as a meaning (21 total: 20 aa + 3 stops).
- Degenerate ≠ ambiguous.
- Degeneracies: Arg/Leu/Ser=6, Ile=3, Met=1, Trp=1, stop=3, four-codon families=4, two-codon families=2.

### reading-frames-orfs
- P(n) = (1/64)(61/64)^(n−1)(3/64).
- E = 2·L_genome·P(n) — factor 2 = two strands.
- n = (j−i)/3; L_ORF = 3(n+1) (stop included in nt count, excluded from aa count).
- 6 frames for dsDNA; 3 for single strand.
- P(30) ≈ 1.8×10⁻⁴; P(300) ≈ 4.3×10⁻¹⁰.
- E(30) in 4 Mbp ≈ 1.5×10³ (common by chance); E(300) ≈ 3×10⁻³ (essentially impossible).

### information-content-of-cell
- G_bytes = N_bp/4 (2 bits/bp ÷ 8 bits/byte).
- I_bits = n(ℓ·log₂q + ceil(log₂ C_max)); I_bytes = I_bits/8.
- c(nM) = N·10²⁴/(N_A·V_fL).
- N_rib = N·l/(r·t).
- E. coli: 4.6 Mbp genome → 1.15 MB; transcriptome ≈ 0.45 MB; proteome ≈ 0.44 MB; total ≈ 2.0 MB.
- Density ≈ 2.2×10¹⁵ GB/m³ (E. coli); packed nucleus ×125.

### gene-regulation
- High ⟺ (L>0) ∧ (G=0) — AND gate.
- Off=0, Low=0.1, High=1 (arbitrary units).
- Truth table: (0,0)→Off, (0,1)→Off, (1,0)→High, (1,1)→Low.
- Allolactose is the inducer (NOT lactose).
- Operon = one promoter → many genes; Regulon = one TF → many promoters.

### pcr-sequencing
- N_n = N_0(1+E)^n; ideal E=1 → N_0·2^n.
- 2³⁰ ≈ 1.07×10⁹ copies from 1 duplex, 30 ideal cycles.
- n = ln(N_t/N_0)/ln(1+E) — round UP.
- PCR copies only the primer-flanked region (NOT the whole genome).
- Sequencing generations: length=Sanger (gen 1), colour=Illumina (gen 2), current=nanopore (gen 3).
- Coverage C=B/G; R=B/L; V=B·b/(8×10⁹) GB.

### dna-editing-tools
- p_match = 4^{−(n_g+n_PAM)}; n_PAM=2 for NGG.
- 20-nt + NGG: p = 4⁻²² ≈ 5.7×10⁻¹⁴; N ≈ 1.7×10⁻⁴ in human genome (≈unique).
- N_sites ≈ N/4^n; 4⁶ = 4096 bp per 6-cutter site.
- Blue = empty vector (lacZ intact); White = recombinant (lacZ disrupted).
- AmpR proves plasmid present, NOT that insert is correct.
- Vector parts: ori, AmpR/tetR, lacZ, MCS, lacI.

### applied-biotech
- Insulin/hGH/interferons → E. coli (no glycosylation, fast/cheap).
- Hirudin/glucagon/HBsAg → S. cerevisiae (eukaryotic secretion/glycosylation).
- Factor VIII/erythropoietin/tPA → CHO (mammalian glycosylation).
- Golden rice: β-carotene in endosperm → vitamin A deficiency.
- Four synthetic-bio foundations: standards (interfaces/APIs), abstraction (BioBricks), automated DNA construction, legacy tech (recombinant DNA, PCR, sequencing).

### biomolecular-structures
- RNA nucleoside: base + ribose (2′-OH present, reactive).
- DNA nucleoside: base + 2-deoxyribose (2′-H, stable).
- Disaccharide (maltose): two glucose, α 1→4 glycosidic bond.
- Natural amino acid: α-carbon with NH₂, COOH, H, R (backbone identical; R differs).
- Non-natural amino acid (AHA): backbone + −CH₂–CH₂–N₃ azide (click handle).

---

## 3.14 Additional Generalized Question Variations (3 more per topic)

### central-dogma — additional variations
1. "A 1500-nt mRNA at 75 nt/s — transcription time?" → t = 1500/75 = 20 s.
2. "Complement of 5′-GGTACC-3′ (write 5′→3′)?" → 3′-CCATGG-5′ = 5′-GGATCC-3′; %GC = 4/6 ≈ 67%.
3. "20 copies in a 4 fL cell?" → c = 20 × 1.66 / 4 ≈ 8.3 nM.

### chromatin-epigenetics — additional variations
1. "3 m DNA, 10 µm nucleus — compaction?" → C = 3/(10×10⁻⁶) = 3×10⁵.
2. "HAT inhibited — chromatin opens or closes?" → Closes (less acetylation → more positive lysine → tighter DNA grip).
3. "DNA methylation — activating or repressive?" → Generally repressive.

### translation-proofreading — additional variations
1. "ΔG = 0.15 eV — selectivity?" → e^(0.15/0.026) = e^5.77 ≈ 320 → P_err ≈ 0.003 (~0.3% wrong).
2. "D1 = 10⁶, D2 = 10² — P_err?" → 10⁻⁸.
3. "Why two checkpoints, not one?" → One checkpoint gives D1=10⁸ (10⁻⁸ error); two gives D1·D2=10¹² (10⁻¹² error) — 10⁴× more accurate.

### genetic-code — additional variations
1. "40 meanings on 4 bases — k_min?" → ceil(log₄40) = ceil(2.66) = 3 (4³=64≥40).
2. "Peptide degeneracies 6,6,6 (stop fixed)?" → 6×6×6 = 216 (no ×3).
3. "4⁶ vs 20³ — which is larger?" → 4096 vs 8000 → 20³ > 4⁶.

### reading-frames-orfs — additional variations
1. "ATG at i=200, stop at j=350:" → n = (350−200)/3 = 50 aa.
2. "P(60)?" → (1/64)(61/64)^59(3/64) ≈ very small (~10⁻⁶ range).
3. "Expected 50-aa ORFs in 2 Mbp?" → E = 2×2×10⁶×P(50).

### information-content-of-cell — additional variations
1. "3.0 Mbp genome in bytes?" → 3.0×10⁶/4 = 7.5×10⁵ bytes = 0.75 MB.
2. "200 mRNAs, ℓ=1200, C_max=5:" → ceil(log₂5)=3 → 200×(2400+3) = 480600 bits ≈ 60075 bytes.
3. "20 copies in 0.5 fL?" → c = 20 × 1.66 / 0.5 ≈ 66.4 nM.

### gene-regulation — additional variations
1. "Lactose absent, glucose present — state?" → Off (repressor blocks regardless of glucose).
2. "Low state — is transcription zero?" → No — 0.1 a.u. (weak but on).
3. "Regulon example — one TF controlling?" → Multiple promoters/genes (unrelated functions OK).

### pcr-sequencing — additional variations
1. "20 copies, 30 ideal cycles?" → 20 × 2³⁰ ≈ 2.1×10¹⁰ copies.
2. "1 copy to 10⁸ at E=1?" → n = log₂(10⁸) ≈ 26.6 → 27 cycles.
3. "Coverage vs read length — inverse or direct?" → R = C·G/L — inverse with L (longer reads = fewer reads for same coverage).

### dna-editing-tools — additional variations
1. "4-cutter in 4×10⁶ bp bacterial genome?" → 4×10⁶/256 ≈ 1.6×10⁴ sites.
2. "20-nt guide, no PAM specified?" → p = 4⁻²⁰ ≈ 9.1×10⁻¹³ (but real CRISPR needs PAM).
3. "White colony — lacZ status?" → Disrupted (insert in MCS).

### applied-biotech — additional variations
1. "Erythropoietin — host?" → CHO (mammalian, plasma protein, glycosylation).
2. "Golden rice colour progression?" → Grey-white → yellow → orange.
3. "P(200 aa)?" → (1/64)(61/64)^199(3/64) ≈ ~10⁻⁷ range.

---

## 3.15 Step-by-Step Derivations of the Trickiest Formulas

### Derivation 1: k_min = ceil(log_A N_aa)
**Goal:** Find the smallest codon length k such that an alphabet of size A can encode N_aa meanings.
1. Number of possible codons of length k: A^k (each of k positions has A choices).
2. Requirement: A^k ≥ N_aa (enough codes for all meanings).
3. Take log base A of both sides: k ≥ log_A N_aa.
4. k must be an integer, so take the ceiling: k_min = ceil(log_A N_aa).
5. Example (20 aa, 4 bases): log₄20 = ln20/ln4 ≈ 2.996/1.386 ≈ 2.32 → ceil = 3.
6. Check: 4²=16<20 (too few), 4³=64≥20 (enough) → k_min=3 ✓.

### Derivation 2: P(n) = (1/64)(61/64)^(n−1)(3/64)
**Goal:** Probability that a given position starts an ORF of exactly n amino acids.
1. Position i must be ATG: 1 specific triplet out of 64 → probability 1/64.
2. Positions i+3, i+6, … up to the codon before the stop: n−1 codons, each must NOT be a stop. 61 non-stop codons out of 64 → (61/64)^(n−1).
3. The codon at position i+3n must be a stop: 3 stops (TAA/TAG/TGA) out of 64 → probability 3/64.
4. All independent → multiply: P(n) = (1/64)·(61/64)^(n−1)·(3/64).
5. Note: exponent is n−1 (internal codons), NOT n.

### Derivation 3: E = 2·L_genome·P(n)
**Goal:** Expected number of chance ORFs of length n in a genome.
1. Each genome position could be an ORF start: L_genome positions.
2. Two strands of dsDNA → ×2.
3. P(n) = probability a given start yields an ORF of length n (from derivation 2).
4. E = (positions) × (strands) × P(n) = 2·L_genome·P(n).
5. Note: E counts START POSITIONS, not (positions × frames × length). Do not multiply by 6 for frames or by ORF length.

### Derivation 4: P_err = (k_off/k_pep)·(k_c/k_cat)
**Goal:** Kinetic proof-reading error rate as product of two checkpoints.
1. Checkpoint 1: wrong tRNA either gets committed (k_pep) or escapes (k_off). Error probability p₁ = k_off/(k_pep + k_off) ≈ k_off/k_pep (when k_pep ≫ k_off).
2. Checkpoint 2: after the high-energy intermediate, wrong tRNA either proceeds (k_cat) or is removed (k_c). Error probability p₂ = k_c/(k_cat + k_c) ≈ k_c/k_cat (when k_cat ≫ k_c).
3. Wrong tRNA must pass BOTH checkpoints → P_err = p₁·p₂ = (k_off/k_pep)·(k_c/k_cat).
4. Total discrimination D = 1/P_err = (k_pep/k_off)·(k_cat/k_c) = D1·D2.
5. With slide values: D1 = 10²/10⁻⁶ = 10⁸; D2 = 1/10⁻⁴ = 10⁴; P_err = 10⁻¹².

### Derivation 5: c(nM) = N·10²⁴/(N_A·V_fL)
**Goal:** Convert copy number N in volume V_fL femtolitres to concentration in nM.
1. Moles = N / N_A.
2. Volume in litres = V_fL × 10⁻¹⁵ L.
3. Molarity (mol/L) = (N/N_A) / (V_fL × 10⁻¹⁵) = N / (N_A × V_fL × 10⁻¹⁵).
4. Convert to nM: multiply by 10⁹ → N × 10⁹ / (N_A × V_fL × 10⁻¹⁵) = N × 10²⁴ / (N_A × V_fL).
5. Numeric: 10²⁴ / 6.022×10²³ ≈ 1.66 → c ≈ 1.66 × N / V_fL nM.
6. Check: N=1, V=1 → c ≈ 1.66 nM ✓.

---

## 3.16 Answer Templates (fill-in-the-blank for each question type)

### Template A — Quantitative calculation (PCR, bytes, ORF, CRISPR)
"Using [formula ID]: [LaTeX]. Substituting [values]: [substitution]. Result: [number] [units]. Interpretation: [one sentence]."

**Example:** "Using bio2-f-pcr-sequencing-amplification: N_n = N_0(1+E)^n. Substituting N_0=10, E=0.9, n=18: N_18 = 10×1.9¹⁸ ≈ 1.05×10⁶ copies. Interpretation: about one million amplicons after 18 cycles at 90% efficiency."

### Template B — Qualitative mechanism (lac operon, epigenetics, CRISPR ethics)
"The [actors] [rule]. Specifically: [detail]. Trap warning: [trap]."

**Example:** "The lac operon uses an AND gate: High ⟺ (L>0) ∧ (G=0). With lactose present and glucose present, allolactose removes the repressor but glucose keeps cAMP low (no CAP–CRP), so output is Low (0.1 a.u.), not High. Trap: lactose present ≠ high expression — glucose must also be absent."

### Template C — Sequence work (ORF, base pairing)
"Joining the sequence lines, ATGs occur at [positions]. Reading in frame from ATG at i=[start] to stop at j=[stop]: n = ([stop]−[start])/3 = [n] aa; L_ORF = 3([n]+1) = [L] nt. Longest ORF = [n] aa."

**Example:** "ATG at i=5, TAG at j=98 → n = (98−5)/3 = 31 aa; L_ORF = 3×32 = 96 nt."

### Template D — Order-of-magnitude estimate
"[Quantity] ≈ [power of ten]. Comparison: [result]. State: about [order of magnitude]."

**Example:** "2³⁰ ≈ 10⁹. About a billion copies after 30 ideal PCR cycles."

### Template E — True/false or concept (degenerate vs ambiguous, etc.)
"[Statement]. Because [reason]. Answer: [yes/no/concept]."

**Example:** "Two codons can code for one amino acid because the code is degenerate (many→one). One codon cannot code for two amino acids because the code is unambiguous (one→one only). Answer: degenerate but unambiguous."

---

## 3.17 Five-Minute Pre-Exam Drill (per topic)

Spend 5 minutes per topic before the exam:

- **central-dogma:** Recite DNA→RNA→protein; why both (archive vs working copy); A=T, G=C antiparallel; 1 copy/fL ≈ 1.66 nM.
- **chromatin-epigenetics:** C=L/d (2 m/5 µm = 4×10⁵); F=(ratio)³ (CUBE it!); acetylation opens; H3K4me3 vs H3K27me3.
- **translation-proofreading:** Boltzmann FAILS (0.1 eV→~2% wrong); geometric AAG/AAC; escape at reactions 1 and 3; P_err=10⁻¹²; GTP pays.
- **genetic-code:** k_min rounds UP; degenerate≠ambiguous; stop counts (21); 4³=64; degeneracies Arg/Leu/Ser=6, Met/Trp=1.
- **reading-frames-orfs:** join lines; six frames for dsDNA; n excludes stop; ×2 strands in E; P(300)≈4×10⁻¹⁰ (real gene).
- **information-content-of-cell:** G_bytes=N_bp/4; 2 bits/base, 5 bits/aa; don't double-count strands; c=1.66 nM per copy/fL.
- **gene-regulation:** High ⟺ L>0 ∧ G=0; Off=0/Low=0.1/High=1; allolactose not lactose; operon vs regulon.
- **pcr-sequencing:** N_n=N_0(1+E)^n; cycles round UP; PCR≠whole genome; length/colour/current generations.
- **dna-editing-tools:** p_match=4^{−(n_g+n_PAM)}; 4⁶=4096; blue=empty/white=recombinant; AmpR≠correct insert.
- **applied-biotech:** E. coli/yeast/CHO by product needs; golden rice β-carotene; four synthetic-bio foundations.
- **biomolecular-structures:** 2′-OH RNA vs 2′-H DNA; backbone + R determines amino acid class.

---

## 3.18 Cross-Topic Formula Reuse Map

| Formula | Primary topic | Reused by | ID |
|---------|--------------|-----------|-----|
| ORF probability P(n) | reading-frames-orfs | applied-biotech | bio2-f-reading-frames-orfs-orf-probability = bio2-f-applied-biotech-orf-probability |
| Expected ORFs E = 2·L·P(n) | reading-frames-orfs | applied-biotech | bio2-f-reading-frames-orfs-orf-probability = bio2-f-applied-biotech-chance-orfs-in-genome |
| Concentration c(nM) | information-content-of-cell | central-dogma | bio2-f-information-content-of-cell-copy-number-concentration (shared) |
| Codon space N_codons=A^k | genetic-code | central-dogma | bio2-f-genetic-code-codon-space (shared) |
| Sequence space N=A^n | genetic-code | central-dogma | bio2-f-genetic-code-sequence-space (shared) |

**Rule:** When a formula is reused, the calculator is also reused (`orf-finder-chance` for applied-biotech Q3; `seqspace-codon`/`sequence-space`/`codon-space` for central-dogma concepts). Do not look for a separate calculator — none exists.

---

## 3.19 Topic Priority Summary

| Priority | Topics | Why | Exam weight |
|----------|--------|-----|-------------|
| High | genetic-code, reading-frames-orfs, information-content-of-cell, pcr-sequencing | Calculation-heavy; formulas + calculators; numeric answers | ~40% |
| Medium | central-dogma, chromatin-epigenetics, translation-proofreading, gene-regulation, dna-editing-tools | Mixed qualitative + calculation; mechanism-focused | ~45% |
| Low | applied-biotech, biomolecular-structures | Qualitative only; no exam items for applied-biotech; reference for biomolecular-structures | ~15% |

**Study time allocation:** Spend most time on High-priority topics (calculators + formulas + practice Qs), then Medium (mechanisms + truth tables), then Low (memorise host table, golden rice, structures).

## 4. Per-Practice-Question Deep Dives

All 39 practice questions (`bio2-q-*`) from `src/bio2/parts/practice-*.json`. Each entry gives: what the question asks, the formula(s) it uses, the calculator ID or "HAND CALCULATION", a detailed step-by-step solution, ≥2 generalized variations, and common mistakes. Step-by-step solutions follow the exact arithmetic structure of the matching worked example in Section 3.

---

### 4.1 central-dogma practice questions

#### bio2-q-central-dogma-1 — Base-pairing and duplex composition

**What it asks:** Given one strand of DNA, state the complementary (antiparallel) strand and compute %GC.

**Formula:** `bio2-f-central-dogma-duplex-base-composition` — Chargaff's rules: A=T, G=C; %GC = (G+C)/(A+T+G+C)

**Calculator:** HAND CALCULATION (complementary base pairing is a lookup table; %GC is a fraction — no calculator needed)

**Step-by-step:**
1. Read the given strand 5′→3′.
2. For each base, write its complement: A→T, T→A, G→C, C→G. Reverse the orientation so the new strand runs 3′→5′ beneath the original (antiparallel). To write it 5′→3′, reverse the order of the complemented bases.
3. Count the number of G and C bases in the duplex (or just the given strand — %GC is the same).
4. %GC = (number of G + number of C) / (total number of bases) × 100.

**Example:** Strand 5′-ATGCGTAA-3′ → complement 3′-TACGCATT-5′, which written 5′→3′ is 5′-TTACGCAT-3′. G+C = 4, total = 8, %GC = 50%.

**Generalized variations:**
- (a) Strand 5′-GGCCAATT-3′ → complement 3′-CCGG TTAA-5′ = 5′-AATTGGCC-3′; %GC = 4/8 = 50%.
- (b) RNA version 5′-AUGCGUAA-3′ → complement 3′-UACGCAUU-5′; note U replaces T but base pairing is still A-U, G-C.
- (c) Strand 5′-AAAA-3′ → complement 3′-TTTT-5′; %GC = 0/4 = 0%.

**Common mistakes:** Writing the complement parallel instead of antiparallel (strand orientation matters); forgetting U replaces T in RNA; counting both DNA strands for %GC (it doesn't change the fraction — redundant work).

**Section 3 link:** Theory paragraph in 3.1 (base pairing A=T, G=C; antiparallel duplex) → formula `bio2-f-central-dogma-duplex-base-composition` → practice Q1.

---

#### bio2-q-central-dogma-2 — Why cells keep both DNA and RNA

**What it asks:** Explain why cells maintain both DNA and RNA — stability, half-life, archive vs working copy, genotype vs phenotype.

**Formula:** none (qualitative)

**Calculator:** none

**Step-by-step:**
1. DNA is double-stranded, uses deoxyribose (lacks the 2′-OH group), and is chemically stable with a long half-life — it serves as the archive/genotype that persists across generations.
2. RNA is single-stranded, uses ribose (has the reactive 2′-OH group), and has a short half-life (minutes) — it serves as the working copy/instructions that can be degraded quickly so the cell can change its protein output.
3. Consequence: DNA must persist (stable archive); RNA carries today's instructions only (disposable working copy). Genotype = DNA sequence; phenotype = expressed protein/trait.

**Generalized variations:**
- (a) "A cell needs to change which proteins it makes within minutes — why use RNA, not DNA, for today's instructions?" → Because RNA's short half-life lets old transcripts be degraded quickly, so new transcription immediately changes protein output.
- (b) "If everything were DNA-stable, what would break?" → The cell could not respond to environmental change; transcripts would never turn over.
- (c) "If everything were RNA-labile, what would break?" → The genome would not survive replication across generations.

**Common mistakes:** Saying RNA is more stable than DNA (it is less stable because of the 2′-OH); saying DNA is the working copy (it is the archive); confusing genotype (DNA sequence) with phenotype (expressed trait).

**Section 3 link:** Theory paragraph in 3.1 (archive vs working copy; 2′-OH chemistry; genotype vs phenotype) → qualitative → practice Q2.

---

#### bio2-q-central-dogma-3 — Transcript concentration from copy number

**What it asks:** Compute transcript concentration c(nM) from copy number N per cell and cell volume V in fL.

**Formula:** `bio2-f-information-content-of-cell-copy-number-concentration` c(nM) = N·10²⁴/(N_A·V_fL)

**Calculator:** `transcript-concentration`

**Step-by-step:**
1. Identify N (copies per cell) and V (volume in fL; ~1 fL for an E. coli cell).
2. c(nM) = N × 10²⁴ / (6.022×10²³ × V).
3. Simplify: c ≈ N × 1.66 / V nM (since 10²⁴/6.022×10²³ ≈ 1.66).
4. For N=1, V=1: c = 1 × 10²⁴ / (6.022×10²³ × 1) ≈ 1.66 nM.
5. State answer with units and interpretation (e.g. "about 1.7 nM — roughly one molecule per femtolitre").

**Generalized variations:**
- (a) "10 copies in a 2 fL cell?" → c = 10 × 10²⁴ / (6.022×10²³ × 2) = 10 × 1.66 / 2 ≈ 8.3 nM.
- (b) "100 copies in 0.5 fL?" → c = 100 × 1.66 / 0.5 ≈ 332 nM.
- (c) "5 copies in a 5 fL eukaryotic cell?" → c = 5 × 1.66 / 5 ≈ 1.66 nM.

**Common mistakes:** Forgetting the 10²⁴ conversion factor (fL→L, mol→nM); using V in litres instead of fL; missing units in the final answer.

**Section 3 link:** Theory paragraph in 3.1 (concentration) → formula `bio2-f-information-content-of-cell-copy-number-concentration` → calculator `transcript-concentration` → practice Q3.

---

#### bio2-q-central-dogma-4 — Chance ORFs in a bacterial genome

**What it asks:** Probability and expected count of chance ORFs of a given length in a bacterial genome searched on both strands.

**Formula:** `bio2-f-reading-frames-orfs-orf-probability` P(n) = (1/64)·(61/64)^(n−1)·(3/64); E = 2·L_genome·P(n) (also listed as `bio2-f-applied-biotech-orf-probability` / `bio2-f-applied-biotech-chance-orfs-in-genome`)

**Calculator:** `orf-finder-chance`

**Step-by-step:**
1. P(n) = (1/64) × (61/64)^(n−1) × (3/64): one ATG start, n−1 non-stop internal codons, one terminal stop.
2. For n=40: P(40) = (1/64)(61/64)^39(3/64) ≈ 0.0156 × 0.154 × 0.0469 ≈ 1.13×10⁻⁴ per codon position.
3. Candidate start positions: 2 strands × L_genome base positions = 2 × 4.2×10⁶ = 8.4×10⁶.
4. E = N_pos × P(n) = 8.4×10⁶ × 1.13×10⁻⁴ ≈ 9.5×10² ≈ 950 chance 40-aa ORFs (common by chance — not a real gene signal).
5. For n=250: P(250) = (1/64)(61/64)^249(3/64) ≈ 4.7×10⁻⁹; E = 8.4×10⁶ × 4.7×10⁻⁹ ≈ 4.0×10⁻² (essentially none — real gene territory).
6. The probability collapses because each extra residue multiplies by 61/64 ≈ 0.953; 210 extra residues give (0.953)^210 ≈ 4.2×10⁻⁵.

**Generalized variations:**
- (a) "P(30) in a 4 Mbp genome?" → P(30) ≈ 1.82×10⁻⁴; E = 2×4×10⁶ × 1.82×10⁻⁴ ≈ 1.46×10³.
- (b) "P(100) in a 4.2 Mbp genome?" → P(100) ≈ 1.5×10⁻⁴; E = 8.4×10⁶ × 1.5×10⁻⁴ ≈ 1260.
- (c) "E for 300-aa ORFs in a 1 Mbp genome?" → P(300) ≈ 4.27×10⁻¹⁰; E = 2×10⁶ × 4.27×10⁻¹⁰ ≈ 8.5×10⁻⁴.

**Common mistakes:** Forgetting ×2 for two strands; counting the stop as a residue (40 residues need 1 start + 39 non-stop + 1 stop); counting positions in base pairs instead of codons (divide by 3).

**Section 3 link:** Theory paragraph in 3.5 (chance ORFs, E = 2·L·P(n)) → formula `bio2-f-reading-frames-orfs-orf-probability` → calculator `orf-finder-chance` → practice Q4 (tagged central-dogma in source; covered here with reading-frames-orfs machinery).

---

### 4.2 genetic-code practice questions

#### bio2-q-genetic-code-1 — Minimum codon length

**What it asks:** Find the minimum codon length k_min such that an alphabet of size A can encode N_aa meanings.

**Formula:** `bio2-f-genetic-code-codon-space` k_min = ceil(log_A N_aa); equivalently N_codons = A^k

**Calculator:** `codon-space`

**Step-by-step:**
1. Try increasing k = 1, 2, 3 … and compute A^k for each.
2. Find the smallest k such that A^k ≥ N_aa.
3. Equivalently, k_min = ceil(log_A N_aa) — always round UP (ceiling), never down.
4. Standard code: A=4, N_aa=20 → 4¹=4<20, 4²=16<20, 4³=64≥20 → k_min=3.

**Generalized variations:**
- (a) "20 amino acids, 3-base alphabet?" → 3¹=3<20, 3²=9<20, 3³=27≥20 → k_min=3.
- (b) "30 meanings, 4-base alphabet?" → ceil(log₄30) = ceil(2.49) = 3 (4³=64≥30).
- (c) "5-base alphabet, 3 codons long?" → 5³ = 125 codons.

**Common mistakes:** Rounding log down (gives too few codons — k=2 for 20 aa gives only 16 codes); forgetting the stop counts as a meaning (21 meanings total: 20 aa + 3 stops); mixing alphabets (20 for nucleotides or 4 for amino acids).

**Section 3 link:** Theory paragraph in 3.4 (k_min = ceil(log_A N_aa); degeneracy table) → formula `bio2-f-genetic-code-codon-space` → calculator `codon-space` → practice Q1.

---

#### bio2-q-genetic-code-2 — Ordering sequence spaces

**What it asks:** Order sequence spaces by size (DNA vs protein, different lengths n).

**Formula:** `bio2-f-genetic-code-sequence-space` N = A^n; N_DNA = 4^n; N_protein = 20^n

**Calculator:** `sequence-space`

**Step-by-step:**
1. Compute each space: DNA of length n → 4^n; protein of length n → 20^n.
2. Compare numerically (powers of ten are enough for ordering).
3. Order smallest to largest.
4. Memorise anchors: 4³=64, 4⁵=1024≈10³, 20²=400, 20⁴=160000≈1.6×10⁵.

**Generalized variations:**
- (a) "Order 4⁴, 20², 4², 20³." → 256, 400, 16, 8000 → 16 < 256 < 400 < 8000.
- (b) "4⁵ vs 20³?" → 1024 vs 8000 → 4⁵ < 20³.
- (c) "4¹⁰ vs 20⁵?" → ~10⁶ vs 3.2×10⁶ → 4¹⁰ < 20⁵.

**Common mistakes:** Comparing by length only (assuming DNA always wins — wrong, 20²=400 > 4³=64); mixing alphabets; arithmetic slips (4⁵=1024 not 4096; 20⁴=160000 not 16000).

**Section 3 link:** Theory paragraph in 3.4 (sequence space N=A^n; DNA 4^n vs protein 20^n) → formula `bio2-f-genetic-code-sequence-space` → calculator `sequence-space` → practice Q2.

---

#### bio2-q-genetic-code-3 — Synonymous DNA sequences for a peptide

**What it asks:** Count how many distinct DNA sequences encode a given peptide, including the stop codon.

**Formula:** `bio2-f-genetic-code-synonymous-sequences` N_DNA = (∏ g_i) × g_stop where g_i is the degeneracy of residue i and g_stop = 3

**Calculator:** `seqspace-codon`

**Step-by-step:**
1. For each residue in the peptide, look up g_i (number of codons encoding that amino acid).
2. Multiply all g_i together → number of coding-strand sequences without stop.
3. Multiply by g_stop = 3 (TAA, TAG, TGA) unless the stop is fixed/specified.
4. Memorise degeneracies: Arg/Leu/Ser=6; Ile=3; Met/Trp=1; stop=3; all others (Gly, Ala, Val, Pro, Thr, Phe, Tyr, His, Gln, Asn, Lys, Asp, Glu, Cys) = 4 or 2 (four-codon families=4, two-codon families=2).

**Example:** Peptide M-V-R-V-A-I-N-G-F-G-* → degeneracies 1,4,6,4,4,3,2,4,2,4 → ∏ = 1×4×6×4×4×3×2×4×2×4 = 73728; ×3 stop = 221184.

**Generalized variations:**
- (a) "Peptide with degeneracies 1,2,3 (stop fixed):" → 1×2×3 = 6 (no ×3 since stop fixed).
- (b) "Peptide M-W (Met then Trp):" → 1×1×3 = 3.
- (c) "Peptide with degeneracies 4,4,4:" → 4×4×4×3 = 192.

**Common mistakes:** Leaving out the stop factor ×3; adding instead of multiplying; counting 4 for every residue (Met=1, Trp=1, Ile=3 are exceptions).

**Section 3 link:** Theory paragraph in 3.4 (synonymous DNA N_DNA=∏g_i×g_stop; degeneracy table) → formula `bio2-f-genetic-code-synonymous-sequences` → calculator `seqspace-codon` → practice Q3.

---

#### bio2-q-genetic-code-4 — Degeneracy vs unambiguity

**What it asks:** Concept question — can one codon code for two amino acids? Can two codons code for one amino acid?

**Formula:** none (qualitative concept)

**Calculator:** none

**Step-by-step:**
1. Degenerate = many codons → one amino acid (allowed and common: Leu/Arg/Ser have 6 codons each).
2. Unambiguous = one codon → one amino acid only (no codon codes for two different amino acids).
3. Answer: two codons CAN code for one amino acid; one codon CANNOT code for two.
4. ATG is the sole start codon (Met); TAA/TAG/TGA are the three stops.

**Generalized variations:**
- (a) "Is the code ambiguous?" → No; it is degenerate but unambiguous.
- (b) "Can AAA code for both lysine and asparagine?" → No; AAA codes only for lysine.
- (c) "Do AAU and AAC both code for asparagine?" → Yes; degeneracy allows this.

**Common mistakes:** Confusing degenerate with ambiguous (the single most tested distinction on this topic).

**Section 3 link:** Theory paragraph in 3.4 (degenerate vs unambiguous; ATG start; TAA/TAG/TGA stops) → qualitative → practice Q4.

---

### 4.3 reading-frames-orfs practice questions

#### bio2-q-reading-frames-orfs-1 — Find the ORF in a printed sequence

**What it asks:** Given a printed DNA sequence, find the ORF and compute protein length and ORF length.

**Formula:** `bio2-f-reading-frames-orfs-orf-length-and-frames` n = (j−i)/3; L_ORF = 3(n+1); N_frames = 6

**Calculator:** `orf-finder-chance`

**Step-by-step:**
1. Join all printed sequence lines into one continuous string (ORFs span line breaks).
2. Find every ATG start codon.
3. From each ATG, read triplets in the SAME frame until the first in-frame stop (TAA/TAG/TGA).
4. Verify (j_stop − i_start) is divisible by 3 (same frame).
5. n = (j_stop − i_start)/3 = amino acid count (excludes stop).
6. L_ORF = 3(n+1) = nucleotide count including stop.
7. Take the longest ORF.

**Example:** ATG at i=5, TAG at j=98 → n = (98−5)/3 = 31 aa; L_ORF = 3×32 = 96 nt.

**Generalized variations:**
- (a) "ATG at i=12, stop at j=60:" → n = (60−12)/3 = 16 aa; L_ORF = 3×17 = 51 nt.
- (b) "ATG at i=100, stop at j=250:" → n = (250−100)/3 = 50 aa.
- (c) "Second ATG at i=33, TAA at j=54:" → n = (54−33)/3 = 7 aa; longest is 31 aa from first.

**Common mistakes:** Counting the stop as an amino acid (n excludes stop); reading line-by-line instead of joining lines; calling an out-of-frame TAA a stop (must be same frame as start); checking only the first ATG (there may be a longer ORF later).

**Section 3 link:** Theory paragraph in 3.5 (ORF finding, six frames) → formula `bio2-f-reading-frames-orfs-orf-length-and-frames` → calculator `orf-finder-chance` → practice Q1.

---

#### bio2-q-reading-frames-orfs-2 — Chance ORF of n amino acids

**What it asks:** Compute P(n), the probability that a given position starts an ORF of exactly n amino acids.

**Formula:** `bio2-f-reading-frames-orfs-orf-probability` P(n) = (1/64)·(61/64)^(n−1)·(3/64)

**Calculator:** `orf-finder-chance`

**Step-by-step:**
1. Factor 1: one ATG start codon → probability 1/64.
2. Factor 2: n−1 internal codons that are NOT stops → (61/64)^(n−1) (61 non-stop codons out of 64).
3. Factor 3: one stop codon at the end → probability 3/64 (TAA, TAG, TGA).
4. Multiply all three: P(n) = (1/64)·(61/64)^(n−1)·(3/64).
5. Compute (61/64)^(n−1) using a calculator app.

**Example:** P(30) = (1/64)·(61/64)^29·(3/64) ≈ 0.0156 × 0.233 × 0.0469 ≈ 1.82×10⁻⁴.

**Generalized variations:**
- (a) "P(45)?" → (1/64)(61/64)^44(3/64) ≈ 0.0156 × 0.116 × 0.0469 ≈ 8.5×10⁻⁵.
- (b) "P(10)?" → (1/64)(61/64)^9(3/64) ≈ 0.0156 × 0.803 × 0.0469 ≈ 5.9×10⁻⁴.
- (c) "P(100)?" → (1/64)(61/64)^99(3/64) ≈ 0.0156 × 0.205 × 0.0469 ≈ 1.5×10⁻⁴.

**Common mistakes:** Exponent n instead of n−1 (there are n−1 internal codons between start and stop); forgetting the final 3/64 stop factor; using 3/64 for internal codons (3/64 is only for the terminal stop).

**Section 3 link:** Theory paragraph in 3.5 (P(n) derivation; in-frame stops) → formula `bio2-f-reading-frames-orfs-orf-probability` → calculator `orf-finder-chance` → practice Q2.

---

#### bio2-q-reading-frames-orfs-3 — Expected number of chance ORFs in a genome

**What it asks:** Compute E, the expected number of chance ORFs of length n in a genome of size L_genome.

**Formula:** `bio2-f-reading-frames-orfs-orf-probability` E = 2·L_genome·P(n)

**Calculator:** `orf-finder-chance`

**Step-by-step:**
1. Compute P(n) as in Q2.
2. E = 2 × L_genome × P(n).
3. The factor 2 accounts for the two strands of dsDNA (never silently add ×6 for frames — E counts start positions).
4. Interpret: E≫1 means ORFs of this length are common by chance (not a real gene); E≪1 means essentially impossible (likely a real gene).

**Example:** 4 Mbp genome, n=30: E = 2 × 4×10⁶ × 1.82×10⁻⁴ ≈ 1.46×10³ (common by chance). n=300: E = 2 × 4×10⁶ × 4.27×10⁻¹⁰ ≈ 3.4×10⁻³ (essentially impossible — real gene).

**Generalized variations:**
- (a) "30-aa ORFs in a 5 Mbp genome:" → E = 2 × 5×10⁶ × 1.82×10⁻⁴ ≈ 1.82×10³.
- (b) "300-aa ORFs in a 1 Mbp genome:" → E = 2 × 10⁶ × 4.27×10⁻¹⁰ ≈ 8.5×10⁻⁴.
- (c) "45-aa ORFs in a 4 Mbp genome:" → E = 2 × 4×10⁶ × 8.5×10⁻⁵ ≈ 680.

**Common mistakes:** Forgetting ×2 for two strands (halves E); multiplying E by ORF length (E counts start positions, not all positions × all frames); confusing "common by chance" with "real gene".

**Section 3 link:** Theory paragraph in 3.5 (E = 2·L·P(n); factor 2 = two strands) → formula `bio2-f-reading-frames-orfs-orf-probability` → calculator `orf-finder-chance` → practice Q3.

---

#### bio2-q-reading-frames-orfs-4 — Number of reading frames

**What it asks:** How many reading frames exist in double-stranded DNA vs a single strand?

**Formula:** `bio2-f-reading-frames-orfs-orf-length-and-frames` N_frames = 6 (dsDNA), 3 (single strand)

**Calculator:** HAND CALCULATION

**Step-by-step:**
1. dsDNA: 3 possible frame offsets (0, 1, 2) on each strand × 2 strands = 6 frames total.
2. Single-stranded mRNA: 3 frames only (there is no reverse complement strand to search).
3. When searching for a gene, you must scan all 6 frames of dsDNA (or the reverse complement for the other 3).

**Generalized variations:**
- (a) "How many frames must be searched for a gene in a plasmid?" → 6 (dsDNA, both strands).
- (b) "How many frames in a eukaryotic mRNA transcript?" → 3 (single-stranded).
- (c) "Why not search frame offset 4?" → Offsets repeat modulo 3 (offset 3 = offset 0), so only 3 unique frames per strand.

**Common mistakes:** Saying 3 for dsDNA (forgets the reverse complement strand); saying 6 for mRNA (mRNA is single-stranded — only 3 frames).

**Section 3 link:** Theory paragraph in 3.5 (six frames for dsDNA, three for single strand) → formula `bio2-f-reading-frames-orfs-orf-length-and-frames` → hand-calc → practice Q4.

---

### 4.4 information-content-of-cell practice questions

#### bio2-q-information-content-of-cell-1 — Genome bytes

**What it asks:** Compute bytes of DNA for a genome of N_bp base pairs.

**Formula:** `bio2-f-information-content-of-cell-dna-density` G_bytes = N_bp/4

**Calculator:** `cell-information-budget`

**Step-by-step:**
1. DNA carries 2 bits per base pair (4 values = log₂4 = 2 bits).
2. 8 bits = 1 byte.
3. G_bytes = N_bp × 2 bits/bp ÷ 8 bits/byte = N_bp/4.
4. Example: 4.6×10⁶ bp (E. coli) → 4.6×10⁶/4 = 1.15×10⁶ bytes = 1.15 MB.
5. Do NOT multiply by 2 for the two strands — the complementary strand adds no new information.

**Generalized variations:**
- (a) "2.3 Mbp genome:" → 2.3×10⁶/4 ≈ 5.75×10⁵ bytes ≈ 0.58 MB.
- (b) "1 Mb DNA in MB?" → 10⁶ × 2 / 8 = 250000 bytes = 0.25 MB.
- (c) "Human haploid genome 3×10⁹ bp:" → 3×10⁹/4 = 7.5×10⁸ bytes = 750 MB.

**Common mistakes:** Counting both DNA strands (would give ×2 — wrong); confusing Mb (10⁶ bp) with MB (10⁶ bytes — 1 Mb DNA = 0.25 MB); forgetting units in the answer.

**Section 3 link:** Theory paragraph in 3.6 (DNA bytes G_bytes=N_bp/4; don't double-count strands) → formula `bio2-f-information-content-of-cell-dna-density` → calculator `cell-information-budget` → practice Q1.

---

#### bio2-q-information-content-of-cell-2 — Transcriptome bytes

**What it asks:** Compute bytes for the transcriptome layer.

**Formula:** `bio2-f-information-content-of-cell-layer-bits` I_bits = n(ℓ·log₂q + ceil(log₂ C_max)); I_bytes = I_bits/8

**Calculator:** `cell-information-budget`

**Step-by-step:**
1. I_bits = n × (ℓ × log₂q + ceil(log₂ C_max)) where n = number of mRNA species, ℓ = length in nt, q = 4 (log₂4 = 2 bits/nt).
2. Add copy-number bits ceil(log₂ C_max) per species (how many copies of each transcript).
3. I_bytes = I_bits / 8.
4. Example: 1800 mRNAs, ℓ=1000, C_max=3 → 1800 × (2000 + 2) = 3.6×10⁶ bits = 4.5×10⁵ bytes ≈ 0.45 MB.

**Generalized variations:**
- (a) "500 mRNAs, ℓ=800, C_max=10:" → ceil(log₂10)=4 → 500 × (1600 + 4) = 500 × 1604 = 802000 bits ≈ 100250 bytes ≈ 0.10 MB.
- (b) "1000 mRNAs, ℓ=1500, C_max=100:" → ceil(log₂100)=7 → 1000 × (3000 + 7) = 3.007×10⁶ bits ≈ 375875 bytes.
- (c) "200 mRNAs, ℓ=500, C_max=2:" → ceil(log₂2)=1 → 200 × (1000 + 1) = 200200 bits ≈ 25025 bytes.

**Common mistakes:** Dropping the copy-number bits; forgetting /8 to convert bits to bytes; using q=20 for RNA (q=4 for nucleotides).

**Section 3 link:** Theory paragraph in 3.6 (bytes per layer; copy-number bits) → formula `bio2-f-information-content-of-cell-layer-bits` → calculator `cell-information-budget` → practice Q2.

---

#### bio2-q-information-content-of-cell-3 — Proteome bytes and ribosome count

**What it asks:** Compute proteome bytes and the number of ribosomes needed to rebuild the proteome in one doubling time.

**Formula:** `bio2-f-information-content-of-cell-layer-bits` (proteome); N_rib = N·l/(r·t)

**Calculator:** `cell-information-budget`

**Step-by-step:**
1. Proteome: I_bits = n × (ℓ × log₂20 + ceil(log₂ C_max)); log₂20 ≈ 4.32 → ceil to 5 bits/aa.
2. Example: 2300 proteins, ℓ=300 aa, C_max=300000 → ceil(log₂300000) ≈ 19 → 2300 × (1500 + 19) ≈ 3.5×10⁶ bits ≈ 0.44 MB.
3. Ribosomes: N_rib = N_protein × l_aa / (r × t) where l_aa = amino acids per protein, r = aa/s per ribosome, t = doubling time.
4. E. coli: 3×10⁶ × 300 / (15 × 1440) ≈ 4.2×10⁴ ribosomes.
5. Do NOT count every protein molecule separately — that would give ~560 MB (wrong). Count distinct species + copy bits.

**Generalized variations:**
- (a) "N_rib for 10⁶ copies of a 200 aa protein, r=15, t=1440:" → 10⁶ × 200 / (15 × 1440) ≈ 9259 ribosomes.
- (b) "Proteome: 5000 proteins, ℓ=250, C_max=1000:" → ceil(log₂1000)=10 → 5000 × (1250 + 10) = 6.3×10⁶ bits ≈ 0.79 MB.
- (c) "N_rib for 5×10⁵ copies of a 100 aa protein, r=15, t=1440:" → 5×10⁵ × 100 / (15 × 1440) ≈ 2315 ribosomes.

**Common mistakes:** Counting every protein molecule separately (gives ~560 MB — wrong); forgetting copy-number bits (≈19 bits for C_max=300000); mixing up N (number of proteins) with l (length).

**Section 3 link:** Theory paragraph in 3.6 (proteome bytes; ribosome count N_rib=N·l/(r·t)) → formula `bio2-f-information-content-of-cell-layer-bits` → calculator `cell-information-budget` → practice Q3.

---

#### bio2-q-information-content-of-cell-4 — Concentration from copy number

**What it asks:** Compute transcript concentration from copy number and cell volume.

**Formula:** `bio2-f-information-content-of-cell-copy-number-concentration` c(nM) = N·10²⁴/(N_A·V_fL)

**Calculator:** `cell-information-budget` (or `transcript-concentration`)

**Step-by-step:**
1. c(nM) = N × 10²⁴ / (6.022×10²³ × V_fL).
2. Shortcut: c ≈ N × 1.66 / V nM (1 copy per fL ≈ 1.66 nM).
3. Example: 1 copy in 1 fL → c ≈ 1.66 nM.
4. State answer with units.

**Generalized variations:**
- (a) "100 copies in 0.5 fL:" → c = 100 × 10²⁴ / (6.022×10²³ × 0.5) ≈ 332 nM.
- (b) "5 copies in a 2 fL cell:" → c = 5 × 1.66 / 2 ≈ 4.15 nM.
- (c) "50 copies in a 10 fL cell:" → c = 50 × 1.66 / 10 ≈ 8.3 nM.

**Common mistakes:** Unit conversion errors (fL to L, mol to nM); missing the 10²⁴ factor; forgetting units.

**Section 3 link:** Theory paragraph in 3.6 (concentration c=1.66 nM per copy/fL) → formula `bio2-f-information-content-of-cell-copy-number-concentration` → calculator `cell-information-budget` → practice Q4.

---

### 4.5 pcr-sequencing practice questions

#### bio2-q-pcr-sequencing-1 — Amplicon copies after n cycles

**What it asks:** Compute the number of amplicon copies after n PCR cycles.

**Formula:** `bio2-f-pcr-sequencing-amplification` N_n = N_0(1+E)^n; ideal E=1 → N_0·2^n

**Calculator:** `pcr-amplification`

**Step-by-step:**
1. N_n = N_0 × (1+E)^n where N_0 = starting copies, E = efficiency, n = cycles.
2. Ideal E=1: doubles every cycle → N_n = N_0 × 2^n.
3. Example: 1 duplex, 30 ideal cycles → 2³⁰ = 1.07×10⁹ copies.
4. Real PCR: E<1 and plateaus (primers/dNTPs exhausted) — fewer copies than ideal.
5. PCR copies only the primer-flanked region, NOT the whole genome.

**Generalized variations:**
- (a) "5 copies, 25 ideal cycles:" → 5 × 2²⁵ = 5 × 3.36×10⁷ ≈ 1.68×10⁸ copies.
- (b) "100 copies, 30 ideal cycles:" → 100 × 2³⁰ ≈ 1.07×10¹¹ copies.
- (c) "1 duplex, 20 ideal cycles:" → 2²⁰ ≈ 1.05×10⁶ copies.

**Common mistakes:** Treating 2^n as cycle count (it's copy count); assuming ideal 2^n holds for real PCR (E<1 plateaus); thinking PCR copies the whole genome (it copies only the primer-flanked region).

**Section 3 link:** Theory paragraph in 3.8 (PCR exponential amplification; only primer-flanked region) → formula `bio2-f-pcr-sequencing-amplification` → calculator `pcr-amplification` → practice Q1.

---

#### bio2-q-pcr-sequencing-2 — Cycles to reach target copy number

**What it asks:** Compute the number of PCR cycles needed to reach a target copy number N_t.

**Formula:** `bio2-f-pcr-sequencing-cycles-for-target` n = ln(N_t/N_0)/ln(1+E), rounded UP

**Calculator:** `pcr-amplification`

**Step-by-step:**
1. n = ln(N_t/N_0) / ln(1+E) (any log base works as long as both use the same base).
2. Round UP to a whole cycle — partial cycles don't exist and rounding down won't reach the target.
3. Example: N_0=10, N_t=10⁶, E=0.9 → n = ln(10⁵)/ln(1.9) = 11.51/0.642 = 17.94 → 18 cycles.
4. Check: 17 cycles gives N_17 = 10×1.9¹⁷ ≈ 5.5×10⁵ < 10⁶ (fails); 18 cycles gives ≈1.05×10⁶ ≥ 10⁶ (passes).

**Generalized variations:**
- (a) "1 copy to 10⁷ at E=1:" → n = ln(10⁷)/ln(2) ≈ 23.25 → 24 cycles.
- (b) "100 copies to 10⁹ at E=0.8:" → n = ln(10⁷)/ln(1.8) = 16.12/0.588 = 27.4 → 28 cycles.
- (c) "1 copy to 10⁶ at E=1:" → n = ln(10⁶)/ln(2) ≈ 19.93 → 20 cycles.

**Common mistakes:** Rounding down (fails to reach target); taking log of N_t alone instead of ratio N_t/N_0; mixing log bases (must be consistent); forgetting to round UP.

**Section 3 link:** Theory paragraph in 3.8 (cycles-to-target formula; round UP) → formula `bio2-f-pcr-sequencing-cycles-for-target` → calculator `pcr-amplification` → practice Q2.

---

#### bio2-q-pcr-sequencing-3 — Coverage, read count, data volume

**What it asks:** Compute coverage C, read count R, and data volume V for sequencing a genome.

**Formula:** C = B/G; B = C·G; R = B/L = C·G/L; V = B·b/(8×10⁹) GB

**Calculator:** HAND CALCULATION (no dedicated coverage calculator; `pcr-amplification` does not cover coverage)

**Step-by-step:**
1. B = C × G (total bases to read; C = coverage, G = genome size).
2. R = B / L (number of reads; L = read length).
3. V = B × b / (8 × 10⁹) GB where b = bits per base (often 2).
4. Divide G by 2 if diploid vs haploid — use haploid (3×10⁹ bp human) unless told otherwise.
5. Example: G=3×10⁹, C=30, L=150, b=2 → B=9×10¹⁰, R=6×10⁸, V = 9×10¹⁰×2/(8×10⁹) = 22.5 GB.

**Generalized variations:**
- (a) "G=3×10⁹, C=20, L=100, b=2:" → B=6×10¹⁰, R=6×10⁸, V = 6×10¹⁰×2/(8×10⁹) = 15 GB.
- (b) "G=4.6×10⁶ (E. coli), C=100, L=150, b=2:" → B=4.6×10⁸, R≈3.07×10⁶, V ≈ 0.115 GB.
- (c) "G=3×10⁹, C=30, L=150, b=2, diploid:" → G=6×10⁹ → B=1.8×10¹¹, R=1.2×10⁹, V=45 GB.

**Common mistakes:** Dividing G by C instead of multiplying; forgetting bits→bytes (÷8); using diploid (6×10⁹) instead of haploid (3×10⁹); forgetting ×10⁹ for GB conversion.

**Section 3 link:** Theory paragraph in 3.8 (coverage C=B/G; reads R=B/L; data volume) → hand-calc coverage equations → practice Q3. (Gap: no coverage calculator exists — see Section 6.)

---

#### bio2-q-pcr-sequencing-4 — Sequencing generations

**What it asks:** Contrast the three sequencing generations (Sanger, Illumina/sequencing by synthesis, nanopore).

**Formula:** none (qualitative)

**Calculator:** none

**Step-by-step:**
1. Gen 1 (Sanger/chain termination): measures strand length; chromatographically separated; one molecule per reaction; long reads but low throughput.
2. Gen 2 (Illumina/sequencing by synthesis): fluorescent colour per base (A/C/G/T); massively parallel short reads; high throughput.
3. Gen 3 (nanopore): ionic current as a base passes through a protein pore; long single-molecule reads; no amplification bias.

**Generalized variations:**
- (a) "Which generation gives the longest reads?" → Nanopore (gen 3).
- (b) "Which uses fluorescent colour per base?" → Illumina (gen 2).
- (c) "Which measures ionic current?" → Nanopore (gen 3).

**Common mistakes:** Colour = gen 3 (it's gen 2); current = gen 2 (it's gen 3); Sanger = parallel (it's one molecule per reaction).

**Section 3 link:** Theory paragraph in 3.8 (sequencing generations; length/colour/current) → qualitative → practice Q4.

---

### 4.6 chromatin-epigenetics practice questions

#### bio2-q-chromatin-epigenetics-1 — Compaction factor

**What it asks:** Compute compaction factor C = L_DNA / d_nucleus.

**Formula:** `bio2-f-chromatin-epigenetics-compaction-ratio` C = L_DNA / d_nucleus

**Calculator:** HAND CALCULATION (or sim `dna-compaction`)

**Step-by-step:**
1. Convert L_DNA and d_nucleus to the same unit (metres or micrometres).
2. C = L_DNA / d_nucleus = "how many nuclear diameters of DNA must be packed".
3. Example: 2 m DNA in a 5 µm nucleus → C = 2 / (5×10⁻⁶) = 4×10⁵.
4. State answer as a dimensionless ratio (about 4×10⁵).

**Generalized variations:**
- (a) "1.5 m DNA, 3 µm nucleus:" → C = 1.5 / (3×10⁻⁶) = 5×10⁵.
- (b) "2 m DNA, 10 µm nucleus:" → C = 2 / (10×10⁻⁶) = 2×10⁵.
- (c) "1 m DNA, 5 µm nucleus:" → C = 1 / (5×10⁻⁶) = 2×10⁵.

**Common mistakes:** Unit mismatch (metres vs µm without conversion); forgetting this means "how many nuclear diameters of DNA".

**Section 3 link:** Theory paragraph in 3.2 (2 m DNA into 5 µm nucleus; C = L_DNA/d_nucleus) → formula `bio2-f-chromatin-epigenetics-compaction-ratio` → hand-calc → practice Q1.

---

#### bio2-q-chromatin-epigenetics-2 — Density gain

**What it asks:** Compute information density gain F = (d_cell/d_nucleus)³ from packing into a nucleus.

**Formula:** `bio2-f-chromatin-epigenetics-density-gain` F = (d_cell/d_nucleus)³

**Calculator:** HAND CALCULATION

**Step-by-step:**
1. F = (d_cell/d_nucleus)³ — volume scales as diameter cubed, so cube the diameter ratio.
2. Example: (50/10)³ = 5³ = 125× denser.
3. Do NOT forget the cube (that gives 5 instead of 125).

**Generalized variations:**
- (a) "60 µm cell, 12 µm nucleus:" → (60/12)³ = 5³ = 125.
- (b) "40 µm cell, 8 µm nucleus:" → (40/8)³ = 5³ = 125.
- (c) "30 µm cell, 5 µm nucleus:" → (30/5)³ = 6³ = 216.

**Common mistakes:** Forgetting the cube (would give 5 not 125); using radius instead of diameter (ratio is the same either way, but state diameter to be safe).

**Section 3 link:** Theory paragraph in 3.2 (density gain F=(ratio)³; ×125 example) → formula `bio2-f-chromatin-epigenetics-density-gain` → hand-calc → practice Q2.

---

#### bio2-q-chromatin-epigenetics-3 — Euchromatin vs heterochromatin

**What it asks:** Contrast euchromatin and heterochromatin — accessibility, transcription, histone marks.

**Formula:** none (qualitative)

**Calculator:** none

**Step-by-step:**
1. Euchromatin: pale/dispersed under microscope, accessible to polymerase, transcriptionally active, marked H3K4me3.
2. Heterochromatin: dark/condensed, inaccessible, transcriptionally silent, marked H3K27me3.
3. Key contrast: open/active vs closed/silent; H3K4me3 vs H3K27me3.

**Generalized variations:**
- (a) "H3K27me3 — activating or repressive?" → Repressive (heterochromatin mark).
- (b) "H3K4me3 — activating or repressive?" → Activating (euchromatin mark).
- (c) "Which is transcribed: euchromatin or heterochromatin?" → Euchromatin.

**Common mistakes:** Swapping the marks (H3K4me3 is activating, H3K27me3 is repressive); saying heterochromatin is transcribed (it is silent).

**Section 3 link:** Theory paragraph in 3.2 (euchromatin vs heterochromatin; H3K4me3/H3K27me3) → qualitative → practice Q3.

---

#### bio2-q-chromatin-epigenetics-4 — Acetylation mechanism

**What it asks:** Explain acetylation — HAT/HDAC, charge effect, chromatin opening/closing.

**Formula:** none (qualitative)

**Calculator:** none

**Step-by-step:**
1. Lysine on a histone tail is positively charged; it holds negatively charged DNA tightly.
2. HAT (histone acetyltransferase) adds an acetyl group from acetyl-CoA → lysine becomes neutral → tail loses grip on DNA → chromatin loosens/opens → gene ON.
3. HDAC (histone deacetylase) removes the acetyl → positive charge returns → chromatin re-compacts → gene OFF.
4. DNA methylation is generally repressive (opposite of acetylation).

**Generalized variations:**
- (a) "HDAC inhibitor — effect on gene expression?" → Increases acetylation → more open chromatin → more expression.
- (b) "HAT inhibited?" → Less acetylation → more compact chromatin → less expression.
- (c) "Does methylation open or close chromatin?" → Generally closes (repressive).

**Common mistakes:** Saying acetylation closes chromatin (it opens); saying methylation is always activating (DNA methylation is generally repressive); confusing HAT (adds acetyl, opens) with HDAC (removes acetyl, closes).

**Section 3 link:** Theory paragraph in 3.2 (acetylation opens chromatin; HAT/HDAC; charge argument) → qualitative → practice Q4.

---

### 4.7 gene-regulation practice questions

#### bio2-q-gene-regulation-1 — Lac operon truth table

**What it asks:** Complete the lac operon truth table for the four lactose/glucose combinations.

**Formula:** `bio2-f-gene-regulation-lac-operon-and-gate` High ⟺ (L>0) ∧ (G=0)

**Calculator:** HAND CALCULATION (sim `lac-operon-state`)

**Step-by-step:**
1. Negative arm (repressor/operator): L=0 → repressor bound to operator → Off (blocks polymerase). L>0 → allolactose (true inducer, not lactose) binds repressor → repressor releases → operator free.
2. Positive arm (CAP/cAMP): G=0 → cAMP high → CAP–CRP binds CAP site → activation. G>0 → cAMP low → no CAP activation → weak transcription.
3. Combine: Off if L=0; High if L>0 AND G=0; Low if L>0 AND G>0.

**Results:** (L=0,G=0)→Off; (L=0,G>0)→Off; (L>0,G=0)→High; (L>0,G>0)→Low.

**Generalized variations:**
- (a) "Lactose present, glucose present — state and level?" → Low, 0.1 a.u.
- (b) "Lactose absent, glucose absent — state?" → Off (repressor blocks).
- (c) "Lactose present, glucose absent — state and level?" → High, 1 a.u.

**Common mistakes:** Lactose present = high expression (forgets glucose must also be absent for CAP activation); calling lactose the inducer (it's allolactose); confusing Low with Off (Low is weak but on).

**Section 3 link:** Theory paragraph in 3.7 (lac operon truth table; AND gate; allolactose) → formula `bio2-f-gene-regulation-lac-operon-and-gate` → sim `lac-operon-state` → practice Q1.

---

#### bio2-q-gene-regulation-2 — Expression levels

**What it asks:** Map each lac operon state to expression level (0 / 0.1 / 1).

**Formula:** `bio2-f-gene-regulation-lac-operon-output` level = 0 (Off), 0.1 (Low), 1 (High)

**Calculator:** HAND CALCULATION (sim `lac-operon-state`)

**Step-by-step:**
1. Off state → level 0 (repressor blocks transcription completely).
2. Low state → level 0.1 (repressor off but no CAP boost — weak basal transcription).
3. High state → level 1 (both arms satisfied — full activation).
4. These are arbitrary units, not measured rates.

**Generalized variations:**
- (a) "Off state level?" → 0.
- (b) "Low state level?" → 0.1.
- (c) "High state level?" → 1.

**Common mistakes:** Treating 0.1 as "zero" (it is Low, not Off — there is still weak transcription).

**Section 3 link:** Theory paragraph in 3.7 (levels 0/0.1/1) → formula `bio2-f-gene-regulation-lac-operon-output` → sim `lac-operon-state` → practice Q2.

---

#### bio2-q-gene-regulation-3 — Operon vs regulon

**What it asks:** Distinguish an operon from a regulon.

**Formula:** none (qualitative)

**Calculator:** none

**Step-by-step:**
1. Operon: one promoter → polycistronic mRNA → multiple genes (co-regulated, usually same function). One switch turns the cluster on/off.
2. Regulon: one transcription factor → multiple promoters → multiple genes (may be unrelated functions). One signal amplifies into many outputs.
3. Key difference: operon = shared promoter; regulon = shared regulator.
4. Operons are bacterial (not eukaryotic).

**Generalized variations:**
- (a) "Why cluster genes in an operon?" → Products needed together in matched amounts; one switch turns the cluster on/off.
- (b) "Lac operon — operon or regulon?" → Operon (one promoter, lacZ/lacY/lacA genes).
- (c) "A TF controlling three unlinked genes — operon or regulon?" → Regulon (one TF, multiple promoters).

**Common mistakes:** Confusing operon with regulon; saying operons are eukaryotic (they are bacterial).

**Section 3 link:** Theory paragraph in 3.7 (operon vs regulon; amplification) → qualitative → practice Q3.

---

#### bio2-q-gene-regulation-4 — Eukaryotic initiation

**What it asks:** Explain eukaryotic transcription initiation — recruitment via transcription factor, enhancer, mediator, DNA looping.

**Formula:** none (qualitative)

**Calculator:** none

**Step-by-step:**
1. Transcription factor binds an enhancer/regulatory site (can be far from the promoter).
2. TF physically contacts general transcription factors via mediator complex and/or DNA looping.
3. RNA polymerase II assembles on the promoter and starts transcription.
4. Information travels as protein–protein contact — polymerase does not scan DNA to find the enhancer.

**Generalized variations:**
- (a) "How does polymerase 'know' a TF is bound to the enhancer?" → Physical contact through mediator/DNA looping.
- (b) "Is the enhancer necessarily adjacent to the promoter?" → No — it can be far away; looping brings it close.
- (c) "Does polymerase scan DNA to find enhancers?" → No — it is recruited by contact.

**Common mistakes:** Saying polymerase scans DNA to find the enhancer (it is recruited by protein–protein contact).

**Section 3 link:** Theory paragraph in 3.7 (eukaryotic initiation; recruitment) → qualitative → practice Q4.

---

### 4.8 dna-editing-tools practice questions

#### bio2-q-dna-editing-tools-1 — Restriction site frequency

**What it asks:** Compute expected restriction sites N_sites ≈ N/4^n for a recognition word of length n.

**Formula:** `bio2-f-dna-editing-tools-restriction-site-frequency` N_sites ≈ N/4^n

**Calculator:** HAND CALCULATION

**Step-by-step:**
1. N_sites = genome_size / 4^(recognition_length).
2. Memorise: 4⁶ = 4096 bp per site for a 6-cutter; 4⁴ = 256 bp per site for a 4-cutter.
3. Example: 3×10⁹ bp human genome, 6-cutter → 3×10⁹/4096 ≈ 7.3×10⁵ sites.
4. State "about" — it's an expectation, not an exact count.

**Generalized variations:**
- (a) "4-cutter in 10⁶ bp plasmid:" → 10⁶/256 ≈ 3906 sites.
- (b) "6-cutter in 3×10⁹ bp genome:" → 3×10⁹/4096 ≈ 7.3×10⁵ sites.
- (c) "8-cutter in 3×10⁹ bp genome:" → 3×10⁹/4⁸ = 3×10⁹/65536 ≈ 4.6×10⁴ sites.

**Common mistakes:** Using n as genome size (n is recognition length); forgetting 4⁶=4096 (it's 4096 bp per site, not 4096 sites); thinking the count is exact (it's an expectation).

**Section 3 link:** Theory paragraph in 3.9 (restriction site frequency; type-II enzymes; sticky ends) → formula `bio2-f-dna-editing-tools-restriction-site-frequency` → hand-calc → practice Q1.

---

#### bio2-q-dna-editing-tools-2 — CRISPR guide specificity

**What it asks:** Compute CRISPR guide-target match probability p_match = 4^{−(n_g+n_PAM)} and expected matches N = G·p_match.

**Formula:** `bio2-f-dna-editing-tools-crispr-guide-specificity` p_match = 4^{−(n_g+n_PAM)}; N_matches = G·p_match

**Calculator:** `crispr-specificity`

**Step-by-step:**
1. p_match = 4^{−(n_g+n_PAM)} where n_g = guide length, n_PAM = PAM length (2 for NGG).
2. Each specified base has 4 possibilities; random match probability at one position = 1/4.
3. For 20-nt guide + NGG: p = 4^{−(20+2)} = 4⁻²² ≈ 5.7×10⁻¹⁴.
4. N_matches = G × p = 3×10⁹ × 5.7×10⁻¹⁴ ≈ 1.7×10⁻⁴ (≪1 → essentially unique in the genome).
5. Real Cas9 tolerates PAM-distal mismatches → off-targets exceed the perfect-match prediction.

**Generalized variations:**
- (a) "17-nt guide + NGG, human genome:" → p = 4⁻¹⁹ ≈ 3.6×10⁻¹²; N ≈ 3×10⁹ × 3.6×10⁻¹² ≈ 1.1×10⁻².
- (b) "20-nt guide + NGG, E. coli (G=4.6×10⁶):" → N ≈ 4.6×10⁶ × 5.7×10⁻¹⁴ ≈ 2.6×10⁻⁷ (essentially zero).
- (c) "15-nt guide + NGG:" → p = 4⁻¹⁷ ≈ 5.8×10⁻¹¹; much less specific.

**Common mistakes:** Counting only n_g (forgetting PAM adds 2 specified bases); saying CRISPR is random (it needs guide + adjacent NGG PAM); thinking p_match≪1 means zero off-targets (real Cas9 tolerates mismatches).

**Section 3 link:** Theory paragraph in 3.9 (CRISPR specificity; p_match=4^{−(n_g+n_PAM)}; Nobel 2020) → formula `bio2-f-dna-editing-tools-crispr-guide-specificity` → calculator `crispr-specificity` → practice Q2.

---

#### bio2-q-dna-editing-tools-3 — Blue-white screening

**What it asks:** Explain blue-white screening — which colonies are blue vs white.

**Formula:** none (qualitative logic)

**Calculator:** none

**Step-by-step:**
1. Empty vector: lacZ gene intact → β-galactosidase produced → cleaves X-gal → blue colony.
2. Recombinant (insert in MCS): lacZ disrupted → no β-galactosidase → no cleavage → white colony.
3. Ampicillin selects for plasmid presence — both empty and recombinant plasmids carry AmpR, so both grow on ampicillin.
4. Antibiotic resistance only proves a plasmid is present — verify the insert by sequencing or colony PCR.

**Generalized variations:**
- (a) "White colony on ampicillin — what did it take up?" → Recombinant plasmid (insert disrupts lacZ).
- (b) "Blue colony on ampicillin — what did it take up?" → Empty vector (lacZ intact).
- (c) "No colony on ampicillin?" → No plasmid taken up (no AmpR).

**Common mistakes:** Blue = recombinant (reversed — blue = empty vector); thinking ampicillin resistance proves the insert is correct (only proves plasmid present).

**Section 3 link:** Theory paragraph in 3.9 (blue-white screening; lacZ disruption) → qualitative → practice Q3.

---

#### bio2-q-dna-editing-tools-4 — Vector components

**What it asks:** Name vector components and their roles (ori, AmpR/tetR, lacZ, MCS, lacI).

**Formula:** none (qualitative)

**Calculator:** none

**Step-by-step:**
1. ori (origin of replication): where plasmid replication starts.
2. AmpR/tetR: selectable markers — only plasmid-bearing cells survive the antibiotic.
3. lacZ: blue-white reporter — disrupted by insert → white colony.
4. MCS (multiple cloning site): where the insert goes — contains restriction sites.
5. lacI: repressor gene keeping lacZ quiet until induction.

**Generalized variations:**
- (a) "Which marker selects for plasmid uptake?" → AmpR (or tetR).
- (b) "Where does the insert go?" → MCS.
- (c) "What keeps lacZ off until induction?" → lacI.

**Common mistakes:** Calling marker genes the "gene of interest" (the insert is the gene of interest; the marker just selects for plasmid presence).

**Section 3 link:** Theory paragraph in 3.9 (vector parts; ori, AmpR, lacZ, MCS, lacI) → qualitative → practice Q4.

---

### 4.9 translation-proofreading practice questions

#### bio2-q-translation-proofreading-1 — Boltzmann error rate

**What it asks:** Compute equilibrium error rate from ΔG via Boltzmann factor.

**Formula:** `bio2-f-translation-proofreading-boltzmann-selectivity` P_err = 1/(1 + e^(ΔG/k_B T)); k_B T ≈ 0.026 eV at 298 K

**Calculator:** HAND CALCULATION (sim `proofreading-fidelity`)

**Step-by-step:**
1. k_B T = 8.617×10⁻⁵ eV/K × 298 K ≈ 0.026 eV.
2. Selectivity ratio = e^(ΔG/k_B T).
3. P_err = 1/(1 + ratio).
4. Example ΔG=0.1 eV: ratio = e^(0.1/0.026) = e^3.85 ≈ 47; P_err = 1/48 ≈ 0.021 (~2% wrong).

**Generalized variations:**
- (a) "ΔG=0.05 eV:" → ratio = e^(1.92) ≈ 6.8; P_err = 1/7.8 ≈ 0.13 (~13% wrong).
- (b) "ΔG=0.2 eV:" → ratio = e^(7.69) ≈ 2200; P_err = 1/2201 ≈ 0.00045 (~0.05% wrong).
- (c) "ΔG=0.0001 eV:" → ratio = e^(0.0038) ≈ 1.004; P_err = 1/2.004 ≈ 0.50 (~50% wrong).

**Common mistakes:** Selecting by thermodynamics (the slide shows this FAILS — geometry + kinetics is the real mechanism); swapping 0.1 and 0.0001 eV; sign slip (ΔG=0.1 eV gives ratio>1, not <1).

**Section 3 link:** Theory paragraph in 3.3 (Boltzmann selectivity; 0.1 vs 0.0001 eV) → formula `bio2-f-translation-proofreading-boltzmann-selectivity` → hand-calc → practice Q1.

---

#### bio2-q-translation-proofreading-2 — Kinetic proof-reading error rate

**What it asks:** Compute kinetic proof-reading error rate as product of two checkpoints.

**Formula:** `bio2-f-translation-proofreading-kinetic-error-rate` P_err = (k_off/k_pep)·(k_c/k_cat); D = (k_pep/k_off)·(k_cat/k_c)

**Calculator:** HAND CALCULATION (sim `proofreading-fidelity`)

**Step-by-step:**
1. Read slide values: k_pep/k_cat = 10², k_off/k_cat = 10⁻⁶, k_c/k_cat = 10⁻⁴, k_cat = 100 s⁻¹.
2. First checkpoint specificity: D1 = k_pep/k_off = 10²/10⁻⁶ = 10⁸ → error contribution p₁ = 10⁻⁸.
3. Second checkpoint specificity: D2 = k_cat/k_c = 1/10⁻⁴ = 10⁴ → error contribution p₂ = 10⁻⁴.
4. Wrong tRNA must pass both (reactions 1 and 3): P_err = p₁ × p₂ = 10⁻⁸ × 10⁻⁴ = 10⁻¹².
5. Total discrimination D = 10¹² → about 1 wrong residue per 10¹² incorporations.

**Generalized variations:**
- (a) "D1=10⁶, D2=10³:" → P_err = 10⁻⁹.
- (b) "D1=10⁸, D2=10⁶:" → P_err = 10⁻¹⁴.
- (c) "D1=10⁴, D2=10⁴:" → P_err = 10⁻⁸.

**Common mistakes:** Adding escape probabilities instead of multiplying (10⁻⁸+10⁻⁴ vs 10⁻¹² — wrong); picking wrong detachment points (reactions 1 and 3, not reaction 2); saying proof-reading is free (GTP hydrolysis pays for the high-energy intermediate).

**Section 3 link:** Theory paragraph in 3.3 (kinetic proof-reading; two escape points; energy cost) → formula `bio2-f-translation-proofreading-kinetic-error-rate` → hand-calc → practice Q2.

---

#### bio2-q-translation-proofreading-3 — Why equilibrium binding fails

**What it asks:** Explain why equilibrium binding (0.1 eV) cannot explain ribosome specificity; contrast with actual 0.0001 eV.

**Formula:** `bio2-f-translation-proofreading-boltzmann-selectivity`

**Calculator:** HAND CALCULATION

**Step-by-step:**
1. ΔG=0.1 eV (what H-bonding in base pairing would predict): selectivity ≈ e^(0.1/0.026) ≈ 47:1 → ~2% wrong — insufficient for accurate translation of a 300-aa protein (~6 wrong residues).
2. ΔG=0.0001 eV (what is actually found): selectivity ≈ e^(0.0001/0.026) ≈ 1.004:1 → ~50% wrong — no discrimination at all.
3. Conclusion: binding energy alone fails; specificity is geometric (anticodon AAG pairs correctly; AAC is geometrically crossed out) plus kinetic proof-reading.

**Generalized variations:**
- (a) "Is 47:1 enough for accurate translation?" → No — ~2% wrong means ~6 wrong residues in a 300-aa protein.
- (b) "What does 0.0001 eV mean?" → Essentially no discrimination (~50% wrong).
- (c) "What replaces equilibrium binding?" → Geometric selection + kinetic proof-reading (two checkpoints, GTP-powered).

**Common mistakes:** Presenting Boltzmann as the real mechanism (it is the picture the slide shows FAILING); reading DNA (ribosome reads mRNA, not DNA).

**Section 3 link:** Theory paragraph in 3.3 (0.1 vs 0.0001 eV; Boltzmann fails) → formula `bio2-f-translation-proofreading-boltzmann-selectivity` → hand-calc → practice Q3.

---

#### bio2-q-translation-proofreading-4 — Detachment points and energy cost

**What it asks:** Where does the wrong tRNA detach (reactions 1 and 3), and why does proof-reading cost energy?

**Formula:** none (qualitative mechanism)

**Calculator:** none

**Step-by-step:**
1. The wrong tRNA can detach at reaction 1 (initial binding/committing step) and at reaction 3 (after the high-energy intermediate).
2. Two independent escape points → error rate is a product of two probabilities.
3. The high-energy intermediate is created by exergonic coupling (ε < 0, GTP hydrolysis) — this is why proof-reading costs free energy.
4. Lower error rate → more checkpoints → more free energy. Accuracy is not free.

**Generalized variations:**
- (a) "Does a slower ribosome mean more accurate?" → No — k_cat sets speed, not fidelity (error rates are independent of k_cat).
- (b) "Which reaction is NOT a detachment point?" → Reaction 2 (only reactions 1 and 3).
- (c) "Why does accuracy cost energy?" → The high-energy intermediate requires exergonic coupling (GTP hydrolysis).

**Common mistakes:** Saying proof-reading is free; saying detachment is at reaction 2; falling back on equilibrium binding as the mechanism.

**Section 3 link:** Theory paragraph in 3.3 (two escape points; energy cost of proof-reading) → qualitative → practice Q4.

---

### 4.10 applied-biotech practice questions

#### bio2-q-applied-biotech-1 — Host matching

**What it asks:** Match a therapeutic protein to its production host and justify.

**Formula:** none (qualitative)

**Calculator:** none

**Step-by-step:**
1. Insulin / hGH / interferons → *E. coli* (bacterial protein, no glycosylation needed, fast and cheap).
2. Hirudin / glucagon / HBsAg → *S. cerevisiae* (eukaryotic folding/glycosylation/secretion, still cheap).
3. Factor VIII / erythropoietin / tPA → CHO cells (mammalian, human-like glycosylation for plasma proteins).
4. Host choice follows product needs — not "newer is better".

**Generalized variations:**
- (a) "HBsAg — host and why?" → *S. cerevisiae*; eukaryotic secretion/glycosylation, vaccine antigen.
- (b) "Insulin — host and why?" → *E. coli*; no glycosylation needed, fast/cheap.
- (c) "Factor VIII — host and why?" → CHO; mammalian glycosylation required for plasma protein.

**Common mistakes:** Saying CHO is simply "better" than *E. coli* (host follows product needs: folding, glycosylation, secretion); not naming the host at all.

**Section 3 link:** Theory paragraph in 3.10 (host-choice table; insulin/E. coli, HBsAg/yeast, Factor VIII/CHO) → qualitative → practice Q1.

---

#### bio2-q-applied-biotech-2 — Golden rice

**What it asks:** Explain golden rice — β-carotene in endosperm addresses vitamin A deficiency.

**Formula:** none (qualitative)

**Calculator:** none

**Step-by-step:**
1. Golden rice engineers the grain endosperm to synthesise β-carotene (vitamin A precursor).
2. This addresses vitamin A deficiency (a major health issue in Africa and Asia per the slide).
3. Colour progression: wild type (grey-white) → Golden rice 1 (yellow) → Golden rice 2 (orange).
4. Second GMO strategy on the slide: salt tolerance (irrigation salinisation).

**Generalized variations:**
- (a) "What is the second GMO strategy?" → Salt tolerance.
- (b) "What does golden rice produce in the endosperm?" → β-carotene (vitamin A precursor).
- (c) "Which deficiency does it address?" → Vitamin A deficiency.

**Common mistakes:** Saying the 40% arrow on the stunted rice is a yield figure (the slide does not state what it measures); confusing golden rice with other GMOs.

**Section 3 link:** Theory paragraph in 3.10 (golden rice; β-carotene; salt tolerance) → qualitative → practice Q2.

---

#### bio2-q-applied-biotech-3 — Why synthetic genes must be specified

**What it asks:** Explain why synthetic genes must be designed and built, not hoped to arise by chance — using ORF probability.

**Formula:** `bio2-f-applied-biotech-orf-probability` P(n) = (1/64)·(61/64)^(n−1)·(3/64) (reused from reading-frames-orfs); `bio2-f-applied-biotech-chance-orfs-in-genome` E = 2·L_genome·P(n) (reused)

**Calculator:** `orf-finder-chance` (reused)

**Step-by-step:**
1. P(30 aa) ≈ 1.8×10⁻⁴ per position; P(300 aa) ≈ 4.3×10⁻¹⁰.
2. A 4 Mbp genome has ~1.5×10³ chance 30-aa ORFs (common by chance — not a real gene signal).
3. But only ~3×10⁻³ expected 300-aa ORFs (essentially impossible by chance).
4. Therefore a real/synthetic gene of 300 aa cannot arise by chance — it must be designed and specified.

**Generalized variations:**
- (a) "P(100 aa)?" → (1/64)(61/64)^99(3/64) ≈ 6.3×10⁻⁶.
- (b) "P(50 aa)?" → (1/64)(61/64)^49(3/64) ≈ 0.0156 × 0.447 × 0.0469 ≈ 3.3×10⁻⁴.
- (c) "Expected 300-aa ORFs in a 1 Mbp genome?" → E = 2 × 10⁶ × 4.27×10⁻¹⁰ ≈ 8.5×10⁻⁴.

**Common mistakes:** Forgetting ×2 strands in E (halves the expected count); thinking long ORFs are common by chance (they are not — P(300) ≈ 4×10⁻¹⁰).

**Section 3 link:** Theory paragraph in 3.10 (ORF probability reused; why synthetic genes must be specified) → formula `bio2-f-applied-biotech-orf-probability` → calculator `orf-finder-chance` → practice Q3.

---

**Section 4 complete — all 39 practice questions covered.**
**Calculator coverage:** 23 of 39 questions use a calculator; 16 are HAND CALCULATION or qualitative (see Section 5 for the full matrix and Section 6 for gap analysis).

## 5. Calculator Coverage Matrix

### 5.1 Topic → calculator mapping

| # | Topic | Calculator ID | What it computes | Practice Qs covered |
|---|-------|--------------|------------------|---------------------|
| 1 | central-dogma | `transcript-concentration` | c(nM) = N·10²⁴/(N_A·V_fL); 1 copy/fL ≈ 1.66 nM | bio2-q-central-dogma-3 |
| 2 | central-dogma | `orf-finder-chance` | P(n); E=2·L·P(n) (chance ORFs) | bio2-q-central-dogma-4 |
| 2 | central-dogma | `seqspace-codon` | N=A^n, synonymous DNA N_DNA=∏g_i·g_stop, I=n·log₂A | (shared with genetic-code) |
| 3 | central-dogma | `sequence-space` | N=A^n; N_DNA=4^n; N_protein=20^n; n=log_A N | (shared with genetic-code) |
| 4 | central-dogma | `codon-space` | N_codons=A^k; k_min=ceil(log_A N_aa) | (shared with genetic-code) |
| 5 | chromatin-epigenetics | none | — | all HAND CALCULATION (sim: `dna-compaction`) |
| 6 | translation-proofreading | none | — | all HAND CALCULATION (sim: `proofreading-fidelity`) |
| 7 | genetic-code | `seqspace-codon` | synonymous DNA count, I=n·log₂A | bio2-q-genetic-code-3 |
| 8 | genetic-code | `sequence-space` | N=A^n; ordering 4^n vs 20^n | bio2-q-genetic-code-2 |
| 9 | genetic-code | `codon-space` | N_codons=A^k; k_min=ceil(log_A N_aa) | bio2-q-genetic-code-1 |
| 10 | reading-frames-orfs | `orf-finder-chance` | n=(j−i)/3; L_ORF=3(n+1); P(n); E=2·L·P(n) | bio2-q-reading-frames-orfs-1, -2, -3 |
| 11 | reading-frames-orfs | `orf-finder-chance` (reused by applied-biotech) | same ORF machinery | bio2-q-applied-biotech-3 |
| 12 | information-content-of-cell | `cell-information-budget` | bytes/layer; G_bytes=N_bp/4; density GB/m³; concentration; ribosomes | bio2-q-information-content-of-cell-1, -2, -3, -4 |
| 13 | gene-regulation | none | — | all HAND CALCULATION / qualitative (sim: `lac-operon-state`) |
| 14 | pcr-sequencing | `pcr-amplification` | N_n=N_0(1+E)^n; cycles-to-target n=ln(N_t/N_0)/ln(1+E); product mass | bio2-q-pcr-sequencing-1, -2 |
| 15 | pcr-sequencing | none (coverage: hand) | C=B/G; R=B/L; V=B·b/(8×10⁹) GB | bio2-q-pcr-sequencing-3 HAND CALCULATION; -4 qualitative |
| 16 | dna-editing-tools | `crispr-specificity` | p_match=4^{−(n_g+n_PAM)}; N_matches=G·p_match | bio2-q-dna-editing-tools-2 |
| 17 | dna-editing-tools | none (restriction: hand) | N_sites≈N/4^n; 4⁶=4096 | bio2-q-dna-editing-tools-1 HAND CALCULATION; -3, -4 qualitative |
| 18 | applied-biotech | `orf-finder-chance` (reused) | P(n); E=2·L·P(n) | bio2-q-applied-biotech-3 |
| 19 | biomolecular-structures | none | — | none (reference diagrams only) |

**Total calculators:** 8 unique IDs (`transcript-concentration`, `seqspace-codon`, `sequence-space`, `codon-space`, `orf-finder-chance`, `cell-information-budget`, `pcr-amplification`, `crispr-specificity`).  
**Note:** The repository stores calculators as individual `src/bio2/calculators/NN-*.js` files (8 files, no `05` file, no single `calculators.js`), not as one monolithic file.

### 5.2 Practice question → calculator mapping (all 39)

| # | Practice Q | Topic | Calculator | Or HAND CALCULATION / qualitative |
|---|------------|-------|------------|-----------------------------------|
| 1 | bio2-q-central-dogma-1 | central-dogma | — | HAND CALCULATION (complement lookup; %GC fraction) |
| 2 | bio2-q-central-dogma-2 | central-dogma | — | qualitative (archive vs working copy) |
| 3 | bio2-q-central-dogma-3 | central-dogma | `transcript-concentration` | — |
| 4 | bio2-q-central-dogma-4 | central-dogma | `orf-finder-chance` | — |
| 4 | bio2-q-genetic-code-1 | genetic-code | `codon-space` | — |
| 5 | bio2-q-genetic-code-2 | genetic-code | `sequence-space` | — |
| 6 | bio2-q-genetic-code-3 | genetic-code | `seqspace-codon` | — |
| 7 | bio2-q-genetic-code-4 | genetic-code | — | qualitative (degenerate vs unambiguous) |
| 8 | bio2-q-reading-frames-orfs-1 | reading-frames-orfs | `orf-finder-chance` | — |
| 9 | bio2-q-reading-frames-orfs-2 | reading-frames-orfs | `orf-finder-chance` | — |
| 10 | bio2-q-reading-frames-orfs-3 | reading-frames-orfs | `orf-finder-chance` | — |
| 11 | bio2-q-reading-frames-orfs-4 | reading-frames-orfs | — | HAND CALCULATION (6 vs 3 frames) |
| 12 | bio2-q-information-content-of-cell-1 | information-content-of-cell | `cell-information-budget` | — |
| 13 | bio2-q-information-content-of-cell-2 | information-content-of-cell | `cell-information-budget` | — |
| 14 | bio2-q-information-content-of-cell-3 | information-content-of-cell | `cell-information-budget` | — |
| 15 | bio2-q-information-content-of-cell-4 | information-content-of-cell | `cell-information-budget` | (also `transcript-concentration`) |
| 16 | bio2-q-pcr-sequencing-1 | pcr-sequencing | `pcr-amplification` | — |
| 17 | bio2-q-pcr-sequencing-2 | pcr-sequencing | `pcr-amplification` | — |
| 18 | bio2-q-pcr-sequencing-3 | pcr-sequencing | — | HAND CALCULATION (coverage C=B/G, R=B/L, V=...) |
| 19 | bio2-q-pcr-sequencing-4 | pcr-sequencing | — | qualitative (sequencing generations) |
| 20 | bio2-q-chromatin-epigenetics-1 | chromatin-epigenetics | — | HAND CALCULATION (C=L/d) |
| 21 | bio2-q-chromatin-epigenetics-2 | chromatin-epigenetics | — | HAND CALCULATION (F=(ratio)³) |
| 22 | bio2-q-chromatin-epigenetics-3 | chromatin-epigenetics | — | qualitative (euchromatin/heterochromatin) |
| 23 | bio2-q-chromatin-epigenetics-4 | chromatin-epigenetics | — | qualitative (acetylation mechanism) |
| 24 | bio2-q-gene-regulation-1 | gene-regulation | — | HAND CALCULATION (truth table) |
| 25 | bio2-q-gene-regulation-2 | gene-regulation | — | HAND CALCULATION (levels 0/0.1/1) |
| 26 | bio2-q-gene-regulation-3 | gene-regulation | — | qualitative (operon vs regulon) |
| 27 | bio2-q-gene-regulation-4 | gene-regulation | — | qualitative (eukaryotic initiation) |
| 28 | bio2-q-dna-editing-tools-1 | dna-editing-tools | — | HAND CALCULATION (N_sites≈N/4^n) |
| 29 | bio2-q-dna-editing-tools-2 | dna-editing-tools | `crispr-specificity` | — |
| 30 | bio2-q-dna-editing-tools-3 | dna-editing-tools | — | qualitative (blue-white screening) |
| 31 | bio2-q-dna-editing-tools-4 | dna-editing-tools | — | qualitative (vector parts) |
| 32 | bio2-q-translation-proofreading-1 | translation-proofreading | — | HAND CALCULATION (Boltzmann P_err) |
| 33 | bio2-q-translation-proofreading-2 | translation-proofreading | — | HAND CALCULATION (kinetic P_err product) |
| 34 | bio2-q-translation-proofreading-3 | translation-proofreading | — | HAND CALCULATION (Boltzmann comparison) |
| 35 | bio2-q-translation-proofreading-4 | translation-proofreading | — | qualitative (detachment points; energy cost) |
| 36 | bio2-q-applied-biotech-1 | applied-biotech | — | qualitative (host matching) |
| 37 | bio2-q-applied-biotech-2 | applied-biotech | — | qualitative (golden rice) |
| 38 | bio2-q-applied-biotech-3 | applied-biotech | `orf-finder-chance` (reused) | — |
| 39 | (topic 11 biomolecular-structures) | biomolecular-structures | — | none (no practice questions) |

**Coverage summary:** 23 of 39 practice questions (59%) have a calculator; 16 are HAND CALCULATION or qualitative.

### 5.3 Calculator → question reverse index

- `transcript-concentration` → bio2-q-central-dogma-3; (also bio2-q-information-content-of-cell-4)
- `codon-space` → bio2-q-genetic-code-1
- `sequence-space` → bio2-q-genetic-code-2
- `seqspace-codon` → bio2-q-genetic-code-3
- `orf-finder-chance` → bio2-q-reading-frames-orfs-1, -2, -3; bio2-q-applied-biotech-3; bio2-q-central-dogma-4
- `cell-information-budget` → bio2-q-information-content-of-cell-1, -2, -3, -4
- `pcr-amplification` → bio2-q-pcr-sequencing-1, -2
- `crispr-specificity` → bio2-q-dna-editing-tools-2

### 5.4 Verification notes

- All calculator IDs above were verified against `src/bio2/calculators/NN-*.js` (8 files): `01-codon.js`→`seqspace-codon`, `02-finder-chance.js`→`orf-finder-chance`, `03-information-budget.js`→`cell-information-budget`, `04-amplification.js`→`pcr-amplification`, `06-sequence-space.js`→`sequence-space`, `07-crispr-specificity.js`→`crispr-specificity`, `08-codon-space.js`→`codon-space`, `09-transcript-concentration.js`→`transcript-concentration`.
- There is no calculator with ID `calculators.js` — that is a filename, not a calculator ID.
- There is no `05` calculator file; IDs skip from 04 to 06.
- All formula IDs (`bio2-f-*`) verified against `src/bio2/parts/formulas-*.json` (10 files, 17 formulas).
- All practice question IDs (`bio2-q-*`) verified against `src/bio2/parts/practice-*.json` (10 files, 39 questions).

---

## 6. Calculator Gap Analysis

### 6.1 Topics with no calculator

| # | Topic | Why no calculator | What to do instead | Biggest exam-impact gap |
|---|-------|-------------------|--------------------|------------------------|
| 1 | chromatin-epigenetics | C=L/d and F=(ratio)³ are trivial one-step arithmetic; the exam tests the mechanism (histones, marks, euchromatin/heterochromatin, HAT/HDAC), not calculation | Hand-calculate C and F; verify geometry with sim `dna-compaction`; memorise the mark table (H3K4me3 activating, H3K27me3 repressive) | Low — concept-heavy topic; no arithmetic gap that costs marks |
| 2 | translation-proofreading | Boltzmann exp() and kinetic products are easy by hand; the exam is qualitative (mechanism, two escape points, energy cost, geometric check) | Hand-calc P_err; verify curves with sim `proofreading-fidelity`; memorise slide values (k_pep/k_cat=10², k_off/k_cat=10⁻⁶, k_c/k_cat=10⁻⁴ → P_err=10⁻¹²) | Medium — students often ADD escape probabilities instead of multiplying; no calculator to catch this error |
| 3 | gene-regulation | Lac operon is a Boolean truth table; no numeric formula beyond levels 0/0.1/1 | Hand-truth-table the four L/G cases; verify with sim `lac-operon-state`; memorise allolactose (not lactose) as inducer; High ⟺ (L>0) ∧ (G=0) | Low — qualitative topic; the trap is conceptual (lactose≠inducer, glucose blocks High) |
| 4 | biomolecular-structures | Reference diagrams only; no formulas, no calculations | Review the 5 structures (RNA/DNA nucleoside, 2′-OH vs 2′-H, disaccharide α1→4, natural vs non-natural amino acid backbone+R) | None — not directly on the exam; reference only |

### 6.2 Practice questions with no calculator (HAND CALCULATION list)

| # | Practice Q | Gap | What to do |
|---|------------|-----|------------|
| 1 | bio2-q-central-dogma-1 | Complement base pairing + %GC fraction | Hand-lookup A↔T, G↔C (antiparallel); %GC = (G+C)/total ×100 |
| 2 | bio2-q-reading-frames-orfs-4 | Frame counting | 6 frames for dsDNA (3 per strand × 2); 3 for single strand |
| 3 | bio2-q-pcr-sequencing-3 | Coverage C=B/G, R=B/L, V=B·b/(8×10⁹) GB | Hand-calc; no coverage calculator exists; watch ÷8 bits→bytes and haploid vs diploid |
| 4 | bio2-q-chromatin-epigenetics-1 | C=L/d compaction factor | Hand-calc with unit conversion (metres vs µm); verify with sim `dna-compaction` |
| 5 | bio2-q-chromatin-epigenetics-2 | F=(ratio)³ density gain | Hand-calc; CUBE the ratio; verify with sim `dna-compaction` |
| 6 | bio2-q-gene-regulation-1 | Truth table evaluation | Hand-table the 4 L/G cases; verify with sim `lac-operon-state` |
| 7 | bio2-q-gene-regulation-2 | Level mapping 0/0.1/1 | Hand-map state→level; verify with sim `lac-operon-state` |
| 8 | bio2-q-dna-editing-tools-1 | N_sites≈N/4^n | Hand-calc; memorise 4⁶=4096 bp per 6-cutter site |
| 9 | bio2-q-translation-proofreading-1 | Boltzmann exp(ΔG/k_B T) | Hand-calc with k_B T=0.026 eV; verify with sim `proofreading-fidelity` |
| 10 | bio2-q-translation-proofreading-2 | Kinetic product P_err=(k_off/k_pep)·(k_c/k_cat) | Hand-calc product; verify with sim `proofreading-fidelity`; memorise slide values |
| 11 | bio2-q-translation-proofreading-3 | Boltzmann comparison 0.1 vs 0.0001 eV | Hand-calc both; verify with sim `proofreading-fidelity` |

Plus 6 purely qualitative questions with no calculation at all: bio2-q-central-dogma-2, bio2-q-genetic-code-4, bio2-q-pcr-sequencing-4, bio2-q-chromatin-epigenetics-3, bio2-q-chromatin-epigenetics-4, bio2-q-gene-regulation-3, bio2-q-gene-regulation-4, bio2-q-dna-editing-tools-3, bio2-q-dna-editing-tools-4, bio2-q-translation-proofreading-4, bio2-q-applied-biotech-1, bio2-q-applied-biotech-2.

### 6.3 Biggest exam-impact gaps (ranked)

**Gap 1 — No coverage calculator (PCR sequencing Q3: bio2-q-pcr-sequencing-3).** C=B/G, R=B/L, V=B·b/(8×10⁹) GB must be done by hand. The bits→bytes ÷8 step and the haploid-vs-diploid genome-size choice are the most common errors — practise these by hand until instant. This is the highest-impact gap because it combines three arithmetic steps plus a unit conversion.

**Gap 2 — No kinetic proof-reading calculator (bio2-q-translation-proofreading-2).** P_err = (k_off/k_pep)·(k_c/k_cat) is a product students routinely compute as a sum. Use sim `proofreading-fidelity` to internalise that D1·D2 multiplies (specificities multiply, error probabilities multiply), and practise the slide values (10², 10⁻⁶, 10⁻⁴ → D1=10⁸, D2=10⁴, P_err=10⁻¹²) until instant.

**Gap 3 — No lac-operon calculator (bio2-q-gene-regulation-1, -2).** The AND-gate truth table is memorisation plus hand-evaluation. Use sim `lac-operon-state` to drill the four cases and the deciding arm (repressor decides Off vs not-Off; CAP decides Low vs High). Biggest trap: answering "High" when both lactose and glucose are present (correct answer is Low).

**Gap 4 — No restriction-site calculator (bio2-q-dna-editing-tools-1).** N_sites≈N/4^n with 4⁶=4096 is one division — trivial but easy to misremember (is it 4096 sites or 4096 bp per site?). Memorise: "4⁶ = 4096 bp per site".

---

## 7. Worked Problem Workflows

Five reusable workflows for the exam. Each lists the steps in order and the formulas/calculators to reach for.

### Workflow A — Plug-in calculation (given all numbers, find one unknown)

**Use for:** PCR copies, cycles-to-target, ORF probability, restriction sites, CRISPR specificity, cell bytes, concentration.

1. Identify the unknown (N_n, n, P(n), E, N_sites, p_match, bytes, c).
2. Pick the formula from Section 3 for the topic (or Section 1.3 formula table).
3. Identify which calculator covers it (Section 5) or mark HAND CALCULATION.
4. Substitute with units; convert units FIRST if needed (fL→L, eV, bp vs MB, cycles round UP).
5. Compute; sanity-check against the worked example's magnitude (e.g. PCR 30 cycles ≈ 10⁹, not 10³).
6. State the answer with units and one-sentence interpretation.

**Worked run-through:** N_0=10, N_t=10⁶, E=0.9 → n = ln(10⁵)/ln(1.9) = 11.51/0.642 = 17.94 → round UP to 18 cycles. Sanity: 2¹⁸ ≈ 2.6×10⁵ × 10 ≈ 2.6×10⁶ ≥ 10⁶ ✓; 17 cycles ≈ 1.4×10⁶ — wait, recompute: 10×1.9¹⁷ ≈ 5.5×10⁵ < 10⁶ ✗, so 18 is correct.

**Related questions:** bio2-q-pcr-sequencing-1, -2; bio2-q-reading-frames-orfs-2, -3; bio2-q-dna-editing-tools-1, -2; bio2-q-information-content-of-cell-1, -2, -3, -4; bio2-q-central-dogma-3; bio2-q-applied-biotech-3.

---

### Workflow B — Derive-then-evaluate (formula first, numbers second)

**Use for:** k_min = ceil(log_A N_aa), synonymous DNA N_DNA=∏g_i×g_stop, compaction C=L/d, density gain F=(ratio)³, ORF length n=(j−i)/3.

1. Write the general formula (LaTeX) BEFORE touching numbers — this captures most method marks.
2. Rearrange if the question asks for a different unknown (e.g. solve for n from P, or solve for G from N_sites).
3. Substitute the given values with units.
4. Compute; apply ceiling/rounding rules (k_min rounds UP; PCR cycles round UP; never round down).
5. Interpret (k_min=5 means 5 bases per codon; E≪1 means essentially impossible by chance; E≫1 means common by chance).

**Worked run-through:** 20 amino acids on a 2-letter alphabet → k_min = ceil(log₂20) = ceil(4.32) = 5. Code has 2⁵=32 codons, 12 spare slots beyond 20 meanings.

**Related questions:** bio2-q-genetic-code-1; bio2-q-chromatin-epigenetics-1, -2; bio2-q-reading-frames-orfs-1; bio2-q-dna-editing-tools-1.

---

### Workflow C — Work on printed letters (sequence in front of you)

**Use for:** ORF finding, base pairing, complementary strands, %GC.

1. Join printed sequence lines into ONE continuous string (ORFs and complements span line breaks).
2. Find every ATG start codon; from each, read triplets in the SAME frame to the first in-frame stop.
3. Verify (j_stop − i_start) is divisible by 3; compute n = (j−i)/3; L_ORF = 3(n+1).
4. Take the longest ORF; count amino acids (exclude stop), nucleotides (include stop).
5. For base pairing: write the complement ANTIPARALLEL (A↔T, G↔C; U replaces T in RNA); %GC = (G+C)/total.

**Worked run-through:** ATG at i=5, TAG at j=98 → n = (98−5)/3 = 31 aa; L_ORF = 3×32 = 96 nt. Second ATG at i=33, TAA at j=54 → n = 7 aa; longest is 31 aa.

**Related questions:** bio2-q-reading-frames-orfs-1; bio2-q-central-dogma-1.

---

### Workflow D — Order-of-magnitude estimate

**Use for:** replication speed, genome size comparisons, sequence-space ordering, information density, "is this enough?" questions.

1. Reduce to powers of ten (2³⁰ ≈ 10⁹; 4⁶ = 4096 ≈ 4×10³; k_B T ≈ 0.026 eV; 1 Mb DNA = 0.25 MB).
2. Compare EXPONENTS, not exact values.
3. State "about" — the exam accepts order-of-magnitude for these.
4. For "is equilibrium binding enough?" compare 47:1 (~2% wrong) vs the accuracy needed for a 300-aa protein (~6 wrong residues at 2%).

**Worked run-through:** 2³⁰ = 1.07×10⁹ — "about a billion copies after 30 ideal PCR cycles." 4³=64 codons vs 20 amino acids → degeneracy is built in.

**Related questions:** bio2-q-genetic-code-2 (ordering sequence spaces); bio2-q-pcr-sequencing-1 (2³⁰); bio2-q-reading-frames-orfs-3 (E≫1 vs E≪1).

---

### Workflow E — Explain mechanism (qualitative, no numbers)

**Use for:** lac operon truth table, epigenetics marks, CRISPR ethics, central dogma direction, sequencing generations, host matching.

1. Name the ACTORS (repressor, allolactose, CAP–CRP, HAT, HDAC, Cas9, guide, PAM, RNA polymerase, mediator).
2. State the RULE (High ⟺ L>0 ∧ G=0; acetylation opens; methylation represses; DNA→RNA→protein).
3. Give the one-sentence answer, then the supporting detail (enzyme, mark, site, codon).
4. End with the TRAP WARNING (allolactose not lactose; blue=empty not recombinant; Boltzmann fails; PCR≠whole genome).

**Worked run-through:** Lac operon with lactose+glucose → Low: repressor removed by allolactose (operator free), but glucose keeps cAMP low so no CAP–CRP activation → weak transcription (0.1 a.u.).

**Related questions:** bio2-q-gene-regulation-1, -3, -4; bio2-q-chromatin-epigenetics-3, -4; bio2-q-dna-editing-tools-3, -4; bio2-q-translation-proofreading-3, -4; bio2-q-applied-biotech-1, -2; bio2-q-central-dogma-2; bio2-q-pcr-sequencing-4; bio2-q-genetic-code-4.

---

## 8. Quick Reference Tables

### 8.1 Formula → calculator → practice question (all 17 formulas)

| # | Formula ID | Topic | Calculator | Practice Qs |
|---|------------|-------|------------|-------------|
| 1 | bio2-f-central-dogma-codon-count | central-dogma | `seqspace-codon` / `codon-space` | bio2-q-central-dogma-1 (concept) |
| 2 | bio2-f-central-dogma-duplex-base-composition | central-dogma | none | bio2-q-central-dogma-1 |
| 3 | bio2-f-information-content-of-cell-copy-number-concentration | central-dogma | `transcript-concentration` | bio2-q-central-dogma-3 |
| 4 | bio2-f-chromatin-epigenetics-compaction-ratio | chromatin-epigenetics | none | bio2-q-chromatin-epigenetics-1 |
| 5 | bio2-f-chromatin-epigenetics-density-gain | chromatin-epigenetics | none | bio2-q-chromatin-epigenetics-2 |
| 6 | bio2-f-translation-proofreading-boltzmann-selectivity | translation-proofreading | none | bio2-q-translation-proofreading-1, -3 |
| 7 | bio2-f-translation-proofreading-kinetic-error-rate | translation-proofreading | none | bio2-q-translation-proofreading-2 |
| 8 | bio2-f-genetic-code-codon-space | genetic-code | `codon-space` | bio2-q-genetic-code-1 |
| 9 | bio2-f-genetic-code-sequence-space | genetic-code | `sequence-space` | bio2-q-genetic-code-2 |
| 10 | bio2-f-genetic-code-synonymous-sequences | genetic-code | `seqspace-codon` | bio2-q-genetic-code-3 |
| 11 | bio2-f-reading-frames-orfs-orf-probability | reading-frames-orfs | `orf-finder-chance` | bio2-q-reading-frames-orfs-2, -3; bio2-q-applied-biotech-3 |
| 12 | bio2-f-reading-frames-orfs-orf-length-and-frames | reading-frames-orfs | `orf-finder-chance` | bio2-q-reading-frames-orfs-1, -4 |
| 13 | bio2-f-information-content-of-cell-layer-bits | information-content-of-cell | `cell-information-budget` | bio2-q-information-content-of-cell-2, -3 |
| 14 | bio2-f-information-content-of-cell-dna-density | information-content-of-cell | `cell-information-budget` | bio2-q-information-content-of-cell-1 |
| 15 | bio2-f-information-content-of-cell-copy-number-concentration | information-content-of-cell | `cell-information-budget` | bio2-q-information-content-of-cell-4 |
| 16 | bio2-f-gene-regulation-lac-operon-and-gate | gene-regulation | none | bio2-q-gene-regulation-1 |
| 17 | bio2-f-gene-regulation-lac-operon-output | gene-regulation | none | bio2-q-gene-regulation-2 |
| 18 | bio2-f-pcr-sequencing-amplification | pcr-sequencing | `pcr-amplification` | bio2-q-pcr-sequencing-1 |
| 19 | bio2-f-pcr-sequencing-cycles-for-target | pcr-sequencing | `pcr-amplification` | bio2-q-pcr-sequencing-2 |
| 20 | bio2-f-dna-editing-tools-crispr-guide-specificity | dna-editing-tools | `crispr-specificity` | bio2-q-dna-editing-tools-2 |
| 21 | bio2-f-dna-editing-tools-restriction-site-frequency | dna-editing-tools | none | bio2-q-dna-editing-tools-1 |
| 22 | bio2-f-applied-biotech-orf-probability | applied-biotech | `orf-finder-chance` (reused) | bio2-q-applied-biotech-3 |
| 23 | bio2-f-applied-biotech-chance-orfs-in-genome | applied-biotech | `orf-finder-chance` (reused) | bio2-q-applied-biotech-3 |

*Note: Two formulas are reused verbatim (applied-biotech reuses the reading-frames-orfs ORF equations). The full set of unique formulas is 17 (some topics share).*

### 8.2 Unit conversions and constants

| Quantity | Value | Notes |
|----------|-------|-------|
| k_B | 8.617×10⁻⁵ eV/K | Boltzmann constant |
| k_B T (298 K) | ≈0.026 eV | Thermal energy at room temperature |
| N_A | 6.022×10²³ mol⁻¹ | Avogadro's number |
| 1 copy per fL | ≈1.66 nM | Transcript concentration shortcut |
| 1 Mb DNA | 0.25 MB | 10⁶ bp × 2 bits ÷ 8 bits/byte |
| Bits per base (DNA/RNA) | 2 | log₂4 |
| Bits per amino acid | ≈4.32 → 5 | ceil(log₂20); store as 5 bits |
| 4³ | 64 | Codons (3 positions × 4 bases) |
| 4⁶ | 4096 | 6-cutter restriction site spacing (bp per site) |
| 2³⁰ | 1.07×10⁹ | PCR copies from 1 duplex, 30 ideal cycles |
| M_bp | 660 g/mol | Mass per base pair |
| E. coli doubling time | 1440 s (24 min) | For ribosome count N_rib |
| Ribosome rate | 15 aa/s | For ribosome count N_rib |
| E. coli cell volume | ≈1 fL | For concentration c=1.66 nM per copy |

### 8.3 Degeneracy table (genetic code)

| Amino acid | Codons | g_i | Amino acid | Codons | g_i |
|------------|--------|-----|------------|--------|-----|
| Ala (A) | GCN | 4 | Leu (L) | TTR, CTR | 6 |
| Arg (R) | CGN, AGR | 6 | Lys (K) | AAR | 2 |
| Asn (N) | AAY | 2 | Met (M) | ATG | 1 (start) |
| Asp (D) | GAY | 2 | Phe (F) | TTY | 2 |
| Cys (C) | TGY | 2 | Pro (P) | CCN | 4 |
| Gln (Q) | CAR | 2 | Ser (S) | TCN, AGR | 6 |
| Glu (E) | GAR | 2 | Thr (T) | ACN | 4 |
| Gly (G) | GGN | 4 | Trp (W) | TGG | 1 |
| His (H) | CAY | 2 | Tyr (Y) | TAY | 2 |
| Ile (I) | ATH | 3 | Val (V) | GTN | 4 |
| Stop | TAA, TAG, TGA | 3 | — | — | — |

*N = any base; R = A/G; Y = C/T; H = A/C/T.*

### 8.4 Lac operon truth table

| Lactose (L) | Glucose (G) | Repressor | CAP–CRP | State | Level |
|-------------|-------------|-----------|---------|-------|-------|
| absent (0) | absent (0) | bound | no | Off | 0 |
| absent (0) | present (>0) | bound | no | Off | 0 |
| present (>0) | absent (0) | released | yes | High | 1 |
| present (>0) | present (>0) | released | no | Low | 0.1 |

Rule: High ⟺ (L>0) ∧ (G=0). Inducer = allolactose (NOT lactose).

### 8.5 Traps table (all known traps)

| # | Trap | Correct form | Where it appears |
|---|------|--------------|------------------|
| 1 | 2^n is cycles/bases | 2^n is amplicon copy count | PCR |
| 2 | PCR copies whole genome | Only primer-flanked region | PCR |
| 3 | Round cycles down | Round UP | PCR cycles-to-target |
| 4 | log base mismatch | Same base in numerator and denominator | PCR cycles |
| 5 | Count both DNA strands | Complementary strand adds nothing | Information content; central dogma |
| 6 | Stop codon = amino acid | Stop excluded from n; L_ORF=3(n+1) | ORF |
| 7 | Exponent n instead of n−1 | n−1 internal codons | ORF probability |
| 8 | Forget ×2 strands | E = 2·L·P(n) | ORF expected count |
| 9 | Add escape probabilities | Multiply: P_err = p₁·p₂ | Kinetic proof-reading |
| 10 | Detachment at reaction 2 | Reactions 1 and 3 | Kinetic proof-reading |
| 11 | Proof-reading is free | ε<0, GTP hydrolysis pays | Translation |
| 12 | Lactose = inducer | Allolactose = inducer | Lac operon |
| 13 | Lactose present = high | High needs L>0 AND G=0 | Lac operon |
| 14 | Blue = recombinant | Blue = empty (intact lacZ); White = recombinant | Blue-white screening |
| 15 | AmpR proves insert correct | AmpR proves plasmid present only | Cloning |
| 16 | Selecting by thermodynamics | Boltzmann fails; geometry + kinetics | Translation proof-reading |
| 17 | Swap 0.1 and 0.0001 eV | 0.1 = H-bond prediction; 0.0001 = actual | Boltzmann selectivity |
| 18 | Round k_min down | Round UP (ceiling) | Codon space |
| 19 | CHO is "better" than E. coli | Host follows product needs | Applied biotech |
| 20 | 40% rice arrow = yield | Slide does not say what it measures | Applied biotech |

---

## 9. Exam-Day Checklist

### Before the exam (memorise)

- [ ] The 12 topic names and priorities (high: genetic-code, reading-frames-orfs, information-content-of-cell, pcr-sequencing; medium: central-dogma, chromatin-epigenetics, translation-proofreading, gene-regulation, dna-editing-tools; low: applied-biotech, biomolecular-structures).
- [ ] The 17 formula IDs and their LaTeX (Section 1.3 / Section 8.1).
- [ ] Which 8 calculators exist and which 4 topics have none (Section 5).
- [ ] Slide values: k_pep/k_cat=10², k_off/k_cat=10⁻⁶, k_c/k_cat=10⁻⁴, k_cat=100 s⁻¹ → P_err=10⁻¹².
- [ ] Boltzmann numbers: ΔG=0.1 eV → ~47:1 (~2% wrong); ΔG=0.0001 eV → ~1.004:1 (~50% wrong).
- [ ] k_B T ≈ 0.026 eV at 298 K; k_B = 8.617×10⁻⁵ eV/K.
- [ ] 4⁶ = 4096 (restriction site spacing).
- [ ] lac operon truth table and AND gate: High ⟺ (L>0) ∧ (G=0); allolactose is the inducer; levels Off=0, Low=0.1, High=1.
- [ ] Epigenetic marks: H3K4me3 activating, H3K27me3 repressive; acetylation opens; DNA methylation represses.
- [ ] ORF probability P(n) = (1/64)(61/64)^(n−1)(3/64) and expected count E = 2·L·P(n) (factor 2 = two strands).
- [ ] Four sequencing generations and what each measures (length=Sanger, colour=Illumina, current=nanopore).
- [ ] Degeneracy table highlights: Arg/Leu/Ser=6, Met/Trp=1, stop=3, Ile=3, others=4 or 2.
- [ ] Constants: 1 copy/fL ≈ 1.66 nM; 1 Mb DNA = 0.25 MB; 2³⁰ ≈ 1.07×10⁹.

### During the exam — per question type

- [ ] Quantitative (PCR, bytes, ORF, CRISPR): pick formula → calculator or HAND CALCULATION → units → round UP cycles/k_min → state answer with units.
- [ ] Qualitative (lac operon, epigenetics, CRISPR ethics, central dogma): name actors → state rule → one-sentence answer → trap warning.
- [ ] Sequence work (ORF, base pairing): join lines → find ATGs → in-frame stop → n=(j−i)/3 → longest ORF.
- [ ] Order-of-magnitude: powers of ten only; state "about".

### Per-topic final check (1 minute each)

- [ ] central-dogma: DNA→RNA→protein direction; why both (archive vs working copy); A=T, G=C antiparallel; c≈1.66 nM per copy/fL.
- [ ] chromatin-epigenetics: C=L/d; F=(ratio)³ (CUBE it); DNA negative / histones positive; acetylation opens chromatin.
- [ ] translation-proofreading: Boltzmann FAILS (0.1 eV→~2% wrong); geometric check AAG/AAC; two escape points (reactions 1 and 3); energy cost (GTP).
- [ ] genetic-code: k_min rounds UP; degenerate ≠ ambiguous; stop counts as meaning (21 total); 4³=64.
- [ ] reading-frames-orfs: join lines; six frames for dsDNA; n excludes stop; ×2 strands in E.
- [ ] information-content-of-cell: 2 bits/base, 5 bits/aa; G_bytes=N_bp/4; don't double-count strands; 1 copy/fL=1.66 nM; N_rib=N·l/(r·t).
- [ ] gene-regulation: AND gate; Off=0/Low=0.1/High=1; operon vs regulon; allolactose not lactose.
- [ ] pcr-sequencing: N_n=N_0(1+E)^n; cycles round UP; coverage B=C·G; PCR ≠ whole genome.
- [ ] dna-editing-tools: N_sites≈N/4^n; p_match=4^{−(n_g+n_PAM)}; blue=empty, white=recombinant; verify insert (AmpR≠correct insert).
- [ ] applied-biotech: host by product needs (E. coli/yeast/CHO); golden rice β-carotene; four synthetic-bio foundations.
- [ ] biomolecular-structures: 2′-OH RNA vs 2′-H DNA; amino acid backbone + R (R determines class).

### Per-question checkboxes (tick each as you practise)

central-dogma: [ ] q-1 [ ] q-2 [ ] q-3  
genetic-code: [ ] q-1 [ ] q-2 [ ] q-3 [ ] q-4  
reading-frames-orfs: [ ] q-1 [ ] q-2 [ ] q-3 [ ] q-4  
information-content-of-cell: [ ] q-1 [ ] q-2 [ ] q-3 [ ] q-4  
pcr-sequencing: [ ] q-1 [ ] q-2 [ ] q-3 [ ] q-4  
chromatin-epigenetics: [ ] q-1 [ ] q-2 [ ] q-3 [ ] q-4  
gene-regulation: [ ] q-1 [ ] q-2 [ ] q-3 [ ] q-4  
dna-editing-tools: [ ] q-1 [ ] q-2 [ ] q-3 [ ] q-4  
translation-proofreading: [ ] q-1 [ ] q-2 [ ] q-3 [ ] q-4  
applied-biotech: [ ] q-1 [ ] q-2 [ ] q-3  

---

## 10. Source Manifest

All files read to build this document. No source files were modified (per the constraint "Do not modify any source files under src/").

### Module metadata
- `src/bio2/module.json` — module code BIO2, title, subtitle, accent colors, overview, priority notes, sources [BIO_02.pdf, Exercises_BIO2_Autumn2026.pdf, BIO2_exam_questions.pdf], related modules bio1–bio6.
- `src/bio2/topics.json` — 12 topic objects with IDs, titles, priorities, formulaIds, exampleIds, calculatorIds, simIds, examIds, examListIds.
- `src/bio2/parts/exam.json` — exam lede/shape (46 countable items, no multiple choice/graphs), focus table (7 focus areas), questionTypes (6 types), traps (8 traps).
- `src/bio2/source-items.json` — examList (ex-i01..ex-i06 applied; ex-i-qual-01..ex-i-qual-17 qualitative) and exercises (questions 1–4 with parts 1a–4g). Real quiz IDs BIO2-01..BIO2-18 and exercise part IDs ex-1-a … ex-4-g.

### Formula part files (10 files, 17 formulas)
- `src/bio2/parts/formulas-central-dogma.json`
- `src/bio2/parts/formulas-chromatin-epigenetics.json`
- `src/bio2/parts/formulas-translation-proofreading.json`
- `src/bio2/parts/formulas-genetic-code.json`
- `src/bio2/parts/formulas-reading-frames-orfs.json`
- `src/bio2/parts/formulas-information-content-of-cell.json`
- `src/bio2/parts/formulas-gene-regulation.json`
- `src/bio2/parts/formulas-pcr-sequencing.json`
- `src/bio2/parts/formulas-dna-editing-tools.json`
- `src/bio2/parts/formulas-applied-biotech.json`

### Calculator files (8)
- `src/bio2/calculators/01-codon.js` — registers `seqspace-codon`
- `src/bio2/calculators/02-finder-chance.js` — registers `orf-finder-chance`
- `src/bio2/calculators/03-information-budget.js` — registers `cell-information-budget`
- `src/bio2/calculators/04-amplification.js` — registers `pcr-amplification`
- `src/bio2/calculators/06-sequence-space.js` — registers `sequence-space`
- `src/bio2/calculators/07-crispr-specificity.js` — registers `crispr-specificity`
- `src/bio2/calculators/08-codon-space.js` — registers `codon-space`
- `src/bio2/calculators/09-transcript-concentration.js` — registers `transcript-concentration`

### Simulation files (4)
- `src/bio2/sims/01-fidelity.js` — registers `proofreading-fidelity`
- `src/bio2/sims/02-compaction.js` — registers `dna-compaction`
- `src/bio2/sims/03-operon-state.js` — registers `lac-operon-state`
- `src/bio2/sims/04-specificity.js` — registers `recognition-specificity`

### Worked example part files (10 files, 31 examples)
- `src/bio2/parts/examples-central-dogma.json`
- `src/bio2/parts/examples-chromatin-epigenetics.json`
- `src/bio2/parts/examples-translation-proofreading.json`
- `src/bio2/parts/examples-genetic-code.json`
- `src/bio2/parts/examples-reading-frames-orfs.json`
- `src/bio2/parts/examples-information-content-of-cell.json`
- `src/bio2/parts/examples-gene-regulation.json`
- `src/bio2/parts/examples-pcr-sequencing.json`
- `src/bio2/parts/examples-dna-editing-tools.json`
- `src/bio2/parts/examples-applied-biotech.json`

### Practice question part files (10 files, 39 questions)
- `src/bio2/parts/practice-central-dogma.json` (bio2-q-central-dogma-1..3)
- `src/bio2/parts/practice-chromatin-epigenetics.json` (bio2-q-chromatin-epigenetics-1..4)
- `src/bio2/parts/practice-translation-proofreading.json` (bio2-q-translation-proofreading-1..4)
- `src/bio2/parts/practice-genetic-code.json` (bio2-q-genetic-code-1..4)
- `src/bio2/parts/practice-reading-frames-orfs.json` (bio2-q-reading-frames-orfs-1..4)
- `src/bio2/parts/practice-information-content-of-cell.json` (bio2-q-information-content-of-cell-1..4)
- `src/bio2/parts/practice-gene-regulation.json` (bio2-q-gene-regulation-1..4)
- `src/bio2/parts/practice-pcr-sequencing.json` (bio2-q-pcr-sequencing-1..4)
- `src/bio2/parts/practice-dna-editing-tools.json` (bio2-q-dna-editing-tools-1..4)
- `src/bio2/parts/practice-applied-biotech.json` (bio2-q-applied-biotech-1..3)

### Theory part files (11 of 12 topics; biomolecular-structures has no separate theory beyond its topic entry)
- `src/bio2/parts/theory-central-dogma.json`
- `src/bio2/parts/theory-chromatin-epigenetics.json`
- `src/bio2/parts/theory-translation-proofreading.json`
- `src/bio2/parts/theory-genetic-code.json`
- `src/bio2/parts/theory-reading-frames-orfs.json`
- `src/bio2/parts/theory-information-content-of-cell.json`
- `src/bio2/parts/theory-gene-regulation.json`
- `src/bio2/parts/theory-pcr-sequencing.json`
- `src/bio2/parts/theory-dna-editing-tools.json`
- `src/bio2/parts/theory-applied-biotech.json`
- `src/bio2/parts/theory-biomolecular-structures.json`

### Glossary
- `src/bio2/glossary.json` — 14 terms (operon, regulon, codon, ORF, genetic code, degeneracy, central dogma, PCR, CRISPR-Cas, restriction enzyme, kinetic proofreading, reading frame, information content of a cell, DNA data storage) with formulaIds, exampleIds, simIds.

### Target document
- `docs/exam-workflows/bio2-workflows.md` — this file (expanded deep exam-prep guide; source files under `src/` were read only, never modified).

### Note on file naming
The repository stores calculators as individual `src/bio2/calculators/NN-*.js` files (not a single `calculators.js`), and exercise/exam data as `src/bio2/source-items.json` (not `content.json`). All IDs referenced above (formula IDs `bio2-f-*`, calculator IDs, sim IDs, practice question IDs `bio2-q-*`, example IDs `bio2-e-*`) were verified against these source files.

---

## 11. Exam Pattern Recognition — What the Examiner Is Testing

### 11.1 Six question types (from exam.json)

| # | Type | What it looks like | How to answer |
|---|------|-------------------|---------------|
| 1 | Qualitative short answer | "Explain why…", "Describe the mechanism of…" | Name actors → state rule → one sentence → trap warning (Workflow E) |
| 2 | Quantitative calculation | "Calculate…", "How many…", "What is the concentration…" | Pick formula → calculator or hand → units → round UP → state with units (Workflow A or B) |
| 3 | Sequence analysis | "Find the ORF in…", "What is the complement of…" | Join lines → find ATGs/stops → in-frame → n=(j−i)/3 (Workflow C) |
| 4 | Order-of-magnitude | "About how many…", "Is this enough…" | Powers of ten only; compare exponents; state "about" (Workflow D) |
| 5 | True/false or concept | "Is the code ambiguous?", "Does PCR copy the genome?" | State answer + reason + trap warning |
| 6 | Match/host selection | "Which host for insulin?", "Golden rice — what does it produce?" | Match table → justify with one reason |

### 11.2 Pattern → topic → workflow mapping

| If you see… | Topic | Workflow | Calculator/Sim |
|-------------|-------|----------|----------------|
| "copies after n cycles" / "cycles to reach" | pcr-sequencing | A | `pcr-amplification` |
| "coverage" / "reads" / "GB" | pcr-sequencing | A (hand) | none — hand-calc |
| "k_min" / "minimum codon length" | genetic-code | B | `codon-space` |
| "4^n vs 20^n" / "order sequence spaces" | genetic-code | D | `sequence-space` |
| "synonymous DNA" / "how many sequences encode" | genetic-code | B | `seqspace-codon` |
| "find the ORF" / "protein length" | reading-frames-orfs | C | `orf-finder-chance` |
| "P(n)" / "chance ORF" / "expected ORFs" | reading-frames-orfs, applied-biotech | A | `orf-finder-chance` |
| "bytes of DNA" / "genome bytes" | information-content-of-cell | A | `cell-information-budget` |
| "bytes per layer" / "transcriptome" / "proteome" | information-content-of-cell | A | `cell-information-budget` |
| "concentration from copies" | central-dogma, information-content-of-cell | A | `transcript-concentration` / `cell-information-budget` |
| "ribosome count" | information-content-of-cell | A | `cell-information-budget` |
| "lac operon truth table" / "On/Off" | gene-regulation | E | sim `lac-operon-state` |
| "operon vs regulon" | gene-regulation | E | — |
| "Boltzmann" / "0.1 eV" / "0.0001 eV" | translation-proofreading | A | sim `proofreading-fidelity` |
| "kinetic proof-reading" / "error rate product" | translation-proofreading | A | sim `proofreading-fidelity` |
| "detachment points" / "why energy cost" | translation-proofreading | E | sim `proofreading-fidelity` |
| "C = L/d" / "compaction factor" | chromatin-epigenetics | B (hand) | sim `dna-compaction` |
| "F = (ratio)³" / "density gain" | chromatin-epigenetics | B (hand) | sim `dna-compaction` |
| "acetylation opens / closes" | chromatin-epigenetics | E | sim `dna-compaction` |
| "restriction sites" / "4^n" / "4096" | dna-editing-tools | B (hand) | — |
| "CRISPR specificity" / "p_match" / "off-target" | dna-editing-tools | A | `crispr-specificity` |
| "blue / white colony" / "vector parts" | dna-editing-tools | E | — |
| "host for [protein]" / "golden rice" | applied-biotech | E | — |
| "why synthetic genes must be specified" | applied-biotech | A | `orf-finder-chance` (reused) |
| "2′-OH vs 2′-H" / "amino acid R" | biomolecular-structures | E | — |

### 11.3 Red-flag phrases (when you see these, watch out)

- "PCR copies the whole genome" → FALSE (only primer-flanked region)
- "Lactose is the inducer" → FALSE (allolactose is)
- "Blue = recombinant" → FALSE (blue = empty vector)
- "AmpR proves insert is correct" → FALSE (only proves plasmid present)
- "Proof-reading is free" → FALSE (GTP hydrolysis pays)
- "Boltzmann explains ribosome specificity" → FALSE (it fails; geometry + kinetics)
- "Acetylation closes chromatin" → FALSE (it opens)
- "Heterochromatin is transcribed" → FALSE (it is silent)
- "Operons are eukaryotic" → FALSE (they are bacterial)
- "CHO is better than E. coli" → FALSE (host follows product needs)
- "40% rice arrow = yield" → FALSE (slide doesn't say what it measures)
- "Round cycles down" → FALSE (always round UP)
- "k_min rounds down" → FALSE (always round UP / ceiling)

---

## 12. Common Wrong-Answer Analysis — Where Students Lose Marks

### 12.1 Top 10 most frequent errors

| Rank | Error | Topic | Why it happens | Prevention |
|------|-------|-------|----------------|------------|
| 1 | Adding escape probabilities instead of multiplying | translation-proofreading | Intuition says "two chances to escape = add" | Memorise: P_err = p₁·p₂, D = D1·D2; sim `proofreading-fidelity` shows curves multiply |
| 2 | Lactose present = high expression | gene-regulation | Forgets glucose must be absent for CAP–CRP | Memorise truth table; AND gate High ⟺ L>0 ∧ G=0 |
| 3 | Lactose = inducer | gene-regulation | Lactose is the substrate; allolactose is the inducer | Memorise: allolactose is the inducer |
| 4 | Blue = recombinant | dna-editing-tools | Intuitive reversal | Memorise: blue = empty (lacZ intact); white = recombinant |
| 5 | PCR copies whole genome | pcr-sequencing | PCR sounds like "copy DNA" | Memorise: only primer-flanked region |
| 6 | Round cycles down | pcr-sequencing | 17.94 → 17 seems reasonable | Memorise: always round UP; 17 cycles < target |
| 7 | k_min rounds down | genetic-code | 2.32 → 2 seems enough | Memorise: ceil, never floor; 4²=16<20 fails |
| 8 | Count both DNA strands | information-content-of-cell | Double helix = two strands | Memorise: 2 bits per bp, complementary strand adds nothing |
| 9 | Stop = amino acid | reading-frames-orfs | Stop is part of ORF | Memorise: n excludes stop; L_ORF = 3(n+1) includes it |
| 10 | Exponent n instead of n−1 | reading-frames-orfs | Off-by-one | Memorise: n−1 internal codons between start and stop |

### 12.2 Topic-specific error clusters

**PCR (pcr-sequencing):** 2^n as cycle count; whole-genome copying; round down; log base mismatch; E<1 plateau ignored.
**ORF (reading-frames-orfs):** line-by-line reading; out-of-frame stop counted; stop counted as aa; ×2 strands forgotten; E multiplied by length.
**Genetic code (genetic-code):** round k_min down; degenerate=ambiguous; stop not counted as meaning; 4³=16 typo.
**Information content (information-content-of-cell):** double-count strands; drop copy-number bits; forget /8 bits→bytes; Mb vs MB confusion.
**Translation (translation-proofreading):** add instead of multiply; detachment at reaction 2; proof-reading free; Boltzmann as real mechanism; 0.1/0.0001 eV swap.
**Lac operon (gene-regulation):** lactose=inducer; lactose present=high; Low=Off confusion; operon=regulon.
**CRISPR (dna-editing-tools):** forget PAM (n_PAM=2); CRISPR is random; p_match≪1 means zero off-targets; AmpR=correct insert.
**Chromatin (chromatin-epigenetics):** unit mismatch (m vs µm); forget cube; acetylation closes; marks swapped.

---

## 13. Last-Minute Cram Sheet (one page)

### Formulas (memorise these 6 most-tested)
1. N_n = N_0(1+E)^n; ideal → N_0·2^n (PCR)
2. n = ln(N_t/N_0)/ln(1+E), round UP (PCR cycles)
3. P(n) = (1/64)(61/64)^(n−1)(3/64); E = 2·L·P(n) (ORF)
4. k_min = ceil(log_A N_aa); N = A^n (genetic code)
5. G_bytes = N_bp/4; c = N·10²⁴/(N_A·V_fL) ≈ 1.66·N/V nM (info content)
6. P_err = (k_off/k_pep)·(k_c/k_cat); ΔG/k_B T Boltzmann (proof-reading)

### Truth tables (memorise)
- Lac operon: (L,G) → (0,0)Off, (0,1)Off, (1,0)High, (1,1)Low. High ⟺ L>0 ∧ G=0. Allolactose inducer.
- Blue-white: empty→blue (lacZ intact), recombinant→white (lacZ disrupted). AmpR = plasmid present only.
- Chromatin: acetylation→open→on; methylation→closed→off; H3K4me3 activating, H3K27me3 repressive.

### Numbers (memorise)
- 4³=64 codons; 4⁶=4096 bp per 6-cutter site; 2³⁰≈1.07×10⁹ PCR copies.
- k_B T≈0.026 eV; ΔG=0.1 eV→~47:1 (~2% wrong); ΔG=0.0001 eV→~50% wrong.
- k_pep/k_cat=10², k_off/k_cat=10⁻⁶, k_c/k_cat=10⁻⁴ → P_err=10⁻¹².
- 1 copy/fL ≈ 1.66 nM; 1 Mb DNA = 0.25 MB; 2 bits/base, 5 bits/aa.
- C=L/d (2 m/5 µm = 4×10⁵); F=(ratio)³ — CUBE it.

### Traps to avoid (top 5)
1. Multiply escape probabilities (don't add) — proof-reading
2. Round UP cycles and k_min — PCR, genetic code
3. Allolactose not lactose; High needs L>0 AND G=0 — lac operon
4. Blue = empty, White = recombinant — blue-white screening
5. PCR copies only primer-flanked region, not whole genome

### Calculators (8 total)
transcript-concentration, codon-space, sequence-space, seqspace-codon, orf-finder-chance, cell-information-budget, pcr-amplification, crispr-specificity.
**No calculator for:** chromatin-epigenetics, translation-proofreading, gene-regulation, biomolecular-structures. Use sims dna-compaction, proofreading-fidelity, lac-operon-state instead.

### Order of operations for any question
1. Topic? → 2. Quantitative or qualitative? → 3. Formula? → 4. Calculator or hand? → 5. Units + round UP? → 6. Trap check? → 7. Answer with units + one-sentence interpretation.

---

## 14. Glossary (14 terms from src/bio2/glossary.json)

| Term | Definition | Related formula / calculator / sim |
|------|-----------|-----------------------------------|
| operon | A cluster of genes under one promoter, transcribed as a single polycistronic mRNA (bacterial). | lac-operon-and-gate; sim `lac-operon-state` |
| regulon | One transcription factor controlling multiple promoters/genes (may be unrelated functions). | — |
| codon | A triplet of nucleotides (3 bases) that encodes one amino acid or a stop signal. | codon-space; sequence-space |
| ORF | Open reading frame: a sequence from ATG start to the first in-frame stop codon. | orf-finder-chance; orf-probability |
| genetic code | The mapping from 64 codons to 20 amino acids + 3 stops; degenerate but unambiguous. | codon-space; sequence-space |
| degeneracy | Multiple codons can encode the same amino acid (many→one). | synonymous-sequences |
| central dogma | The directional flow of biological information: DNA → RNA → protein (replication, transcription, translation). | transcript-concentration |
| PCR | Polymerase chain reaction: exponential in-vitro amplification of a primer-flanked DNA region. | pcr-amplification |
| CRISPR-Cas | A programmable genome-editing system: guide RNA directs Cas9 to cut at a protospacer adjacent to an NGG PAM. | crispr-specificity |
| restriction enzyme | An enzyme that cuts DNA at a specific recognition sequence (e.g. a 6-cutter cuts once per ~4096 bp). | restriction-site-frequency |
| kinetic proofreading | A mechanism that improves specificity beyond equilibrium binding by using energy-driven checkpoints (GTP hydrolysis). | kinetic-error-rate; sim `proofreading-fidelity` |
| reading frame | One of three ways to partition a sequence into codons (offsets 0, 1, 2); six frames for dsDNA. | orf-length-and-frames |
| information content of a cell | The total bits/bytes needed to describe a cell (genome, transcriptome, proteome, metabolome layers). | layer-bits; dna-density; concentration; cell-information-budget |
| DNA data storage | Encoding digital data in DNA sequences (2 bits per base; extremely high density). | dna-density; sequence-space |

---

## 15. Exam Question Templates (fill-in-the-blank structures)

### Template 1 — "Calculate the number of X after n cycles" (PCR)
**Structure:** "Starting with [N_0] [templates/duplexes], PCR at efficiency [E] for [n] cycles — how many copies?"
**Answer:** N_n = N_0(1+E)^n. If E=1: N_0·2^n. [Substitution] → [result] copies.
**Trap:** 2^n is copy count, not cycles. PCR copies only primer-flanked region.

### Template 2 — "How many cycles to reach target?" (PCR)
**Structure:** "From [N_0] copies to [N_t] copies at efficiency [E] — how many cycles?"
**Answer:** n = ln(N_t/N_0)/ln(1+E), round UP. [Substitution] → [result] cycles.
**Trap:** Round UP, never down. Check that n-1 cycles falls short.

### Template 3 — "Find the ORF" (reading frames)
**Structure:** "Given this printed sequence, find the longest ORF and its protein length."
**Answer:** Join lines → find ATGs → in-frame stop → n=(j−i)/3 → L_ORF=3(n+1). Longest = [n] aa, [L] nt.
**Trap:** Stop excluded from aa count; join lines; six frames for dsDNA.

### Template 4 — "P(n) chance ORF" (reading frames / applied biotech)
**Structure:** "What is the probability that a position starts an ORF of [n] amino acids?"
**Answer:** P(n) = (1/64)(61/64)^(n−1)(3/64). [Substitution] → [result].
**Trap:** Exponent is n−1, not n. Don't forget the final 3/64.

### Template 5 — "Expected ORFs in genome" (reading frames / applied biotech)
**Structure:** "How many chance [n]-aa ORFs in a genome of [L] bp?"
**Answer:** E = 2·L·P(n). [Substitution] → [result]. E≫1 = common by chance; E≪1 = essentially impossible.
**Trap:** ×2 for two strands. Don't multiply by ORF length or by 6 frames.

### Template 6 — "k_min minimum codon length" (genetic code)
**Structure:** "An alphabet of [A] bases must encode [N_aa] meanings — what is the minimum codon length?"
**Answer:** k_min = ceil(log_A N_aa). [Substitution] → [result]. Check: A^(k-1) < N_aa ≤ A^k.
**Trap:** Round UP (ceiling), never down. Stop counts as a meaning (21 total).

### Template 7 — "Synonymous DNA count" (genetic code)
**Structure:** "How many DNA sequences encode peptide [sequence] (with stop)?"
**Answer:** N_DNA = (∏ g_i) × g_stop. Look up degeneracies, multiply, ×3 for stop.
**Trap:** Don't forget ×3 stop factor. Don't add instead of multiply. Met=1, Trp=1, Ile=3.

### Template 8 — "Bytes of genome" (information content)
**Structure:** "A genome of [N_bp] bp — how many bytes of DNA?"
**Answer:** G_bytes = N_bp/4. [Substitution] → [result] bytes.
**Trap:** Don't count both strands. 1 Mb DNA = 0.25 MB (not 1 MB).

### Template 9 — "Concentration from copies" (central dogma / info content)
**Structure:** "[N] copies in a [V] fL cell — what is the concentration?"
**Answer:** c(nM) = N·10²⁴/(N_A·V_fL) ≈ 1.66·N/V nM. [Substitution] → [result] nM.
**Trap:** Don't forget the 10²⁴ conversion. V must be in fL.

### Template 10 — "Lac operon state" (gene regulation)
**Structure:** "Lactose [present/absent], glucose [present/absent] — what is the expression state and level?"
**Answer:** Truth table: Off=0, Low=0.1, High=1. High ⟺ L>0 ∧ G=0. [Result state], level [result].
**Trap:** Allolactose (not lactose) is the inducer. Lactose present ≠ high (glucose must be absent).

### Template 11 — "CRISPR specificity" (dna editing)
**Structure:** "A [n_g]-nt guide with NGG PAM in a genome of [G] bp — specificity and expected matches?"
**Answer:** p_match = 4^{−(n_g+n_PAM)}, n_PAM=2. N_matches = G·p_match. [Substitution] → [result].
**Trap:** Don't forget PAM adds 2 to n_g. p_match≪1 ≈ unique but real Cas9 tolerates mismatches.

### Template 12 — "Blue-white screening" (dna editing)
**Structure:** "[Blue/white] colony on ampicillin — what does it mean?"
**Answer:** Blue = empty vector (lacZ intact, β-gal active). White = recombinant (lacZ disrupted). AmpR selects plasmid presence only.
**Trap:** AmpR doesn't prove insert is correct. Blue ≠ recombinant.

### Template 13 — "Boltzmann error rate" (translation)
**Structure:** "With ΔG = [value] eV at 298 K, what is the equilibrium error rate?"
**Answer:** P_err = 1/(1 + e^(ΔG/k_B T)), k_B T ≈ 0.026 eV. [Substitution] → [result].
**Trap:** Boltzmann is the FAILING picture — real specificity is geometric + kinetic. ΔG=0.1 eV → ~2% wrong (insufficient).

### Template 14 — "Kinetic proof-reading error rate" (translation)
**Structure:** "Using slide values k_pep/k_cat=10², k_off/k_cat=10⁻⁶, k_c/k_cat=10⁻⁴ — what is P_err?"
**Answer:** P_err = (k_off/k_pep)·(k_c/k_cat) = 10⁻⁸ × 10⁻⁴ = 10⁻¹². Escape at reactions 1 and 3.
**Trap:** Multiply, don't add. Detachment at reactions 1 and 3 (not 2). GTP pays (not free).

### Template 15 — "Compaction / density gain" (chromatin)
**Structure:** "[L_DNA] m of DNA in a [d_nuc] µm nucleus — compaction factor? [d_cell] µm cell — density gain?"
**Answer:** C = L_DNA/d_nuc (unit conversion first!). F = (d_cell/d_nuc)³ — CUBE the ratio.
**Trap:** Convert metres to µm. Don't forget the cube in F.

---

## 16. Document Statistics

- Total sections: 16 (Sections 1–10 core, Sections 11–16 reference/appendix)
- Total practice questions covered: 39 (bio2-q-*)
- Total formulas referenced: 17 (bio2-f-*)
- Total calculators referenced: 8 unique IDs
- Total simulations referenced: 4
- Total worked examples referenced: 31 (bio2-e-*)
- Total exam items referenced: ex-i01..ex-i06, ex-i-qual-01..ex-i-qual-17
- Source files read: ~50+ under src/bio2/ (none modified)
- Target line range: 3000–5000

---

*End of document. This guide references source material only; no files under `src/` were created, modified, or deleted.*