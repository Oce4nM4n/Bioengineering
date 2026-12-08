# BIO2 Exam Problem-Solving Workflows

*The central dogma — information flow in biology*

**Module code:** BIO2
**Title:** The central dogma — information flow in biology
**Sources:** BIO_02.pdf (lecture slides, 94 pages); Exercises_BIO2_Autumn2026.pdf (18 quiz items); BIO2_exam_questions.pdf (exam-question list)

This document is the definitive exam-prep guide for BIO2. It turns the module's source files — theory, formulas, worked examples, calculators, simulations and practice questions — into a single problem-solving workflow. Use it to decide, for any exam question, **which formula applies, which calculator can answer it, what the step-by-step procedure is, and which worked example to mirror.**

No source files were modified to produce this document.

---

## 1. Module overview

| Property | Value |
|---|---|
| Code | BIO2 |
| Title | The central dogma — information flow in biology |
| Topics | 12 |
| Formulas | 11 |
| Worked examples | 31 |
| Calculators | 8 |
| Simulations | 4 |
| Practice questions | 39 |
| Exam items (countable) | 46 — 23 exam (A1–A6 applied + Q1–Q17 qualitative) + 23 exercise-sheet (B01–B18 quiz + 5 discussion parts) |
| Quantitative items | 24 want a number; 17 a derivation; 15 a mechanism explained; 6 a comparison |
| Question types in the exam | Plug-in calculation · Derive-then-evaluate · Work on printed letters (translate/construct/find ORF) · Order-of-magnitude estimate · Explain a mechanism · Compare two systems |

**Central organising idea.** BIO2 follows information through the cell: DNA → RNA → protein. DNA is copied (replication), transcribed (RNA), and translated (protein) through the genetic code. The same information stream is then treated as a physical object — packed into chromatin, copied exponentially by PCR, read by sequencing, measured in bits and bytes, and deliberately rewritten with CRISPR/Cas. The exam therefore mixes **counting** (codons, ORFs, sequence space, bit budgets), **mechanism** (lac operon, proofreading, PCR, sequencing), and **comparison** (DNA vs. RNA, DNA vs. SSD, genome vs. rest of cell).

**The four counting rules** that recur across A3, A5, A6 and the quiz items:

- 2 bits per nucleotide / base pair ($\log_2 4 = 2$)
- 5 bits per amino acid ($\lceil \log_2 20 \rceil = 5$)
- $\lceil \log_2 N \rceil$ bits per copy number up to $N$
- 8 bits per byte

**The central dogma equation** (information flow):

$$ \text{DNA} \xrightarrow{\text{replication}} \text{DNA} \xrightarrow{\text{transcription}} \text{RNA} \xrightarrow{\text{translation}} \text{protein} $$

---

## 2. How to use this document

For any BIO2 exam question, run this six-step triage:

1. **Identify the topic.** Match the question to one of the 12 topics in Section 3 (central dogma, genetic code, reading frames/ORFs, information content, PCR/sequencing, chromatin, gene regulation, DNA editing, applied biotech, biomolecular structures).
2. **Identify the question type.** Is it a plug-in calculation, a derivation, work-on-printed-letters, an order-of-magnitude estimate, a mechanism explanation, or a comparison? Each type has its own workflow in Section 7.
3. **Pick the formula.** Look in the topic's subsection for the formula(s) named in the exam-list focus table.
4. **Check for a calculator.** The coverage matrix (Section 6) maps every topic to its calculators. If one exists, use it to verify arithmetic — never to replace knowing the formula.
5. **Mirror a worked example.** Each topic subsection walks through one worked example step-by-step; do the same with your numbers.
6. **Check the traps.** Section 5 lists the recurring failure modes (stop codon not counted, factor of 2 vs 6 for ORFs, volume is cubic, bits vs bytes, etc.).

---

## 3. Per-topic sections

Each topic below gives: theory in one paragraph, the key formulas, which calculators apply, how many practice questions exist, the general procedure, and a worked-example walkthrough.

### 3.1 Central dogma: DNA, RNA and protein

**Priority:** medium · **Exam risk:** yes · **4 exam items** (Q2, Q3, Q7, Q8) · **0 exercise items** — medium because the site must supply the mechanism explanations.

**Theory.** Information flows DNA → RNA → protein, with replication as a DNA-only loop. DNA and RNA differ chemically (deoxyribose vs ribose, T vs U) and in role (DNA is the stable archive; RNA is the short-lived working copy). Genotype is the DNA sequence; phenotype is the observable result of the proteins it encodes. The module also covers why cells keep both DNA and RNA: stability versus half-life versus fidelity.

**Key formulas:** `bio2-f-central-dogma-codon-count`, `bio2-f-central-dogma-duplex-base-composition`.

| Calculators | seqspace-codon · sequence-space · codon-space · transcript-concentration |
| Sims | none |
| Practice questions | 4 (practice-central-dogma.json) |
| Worked examples | 3 |

**General procedure.**
1. State the direction of flow (replication / transcription / translation) and name the molecules (template, polymerase, ribosome, codon table).
2. For chemistry questions, contrast DNA vs RNA: sugar, base (T/U), strandedness, stability.
3. For genotype/phenotype, trace sequence → protein → trait and name one concrete example.
4. Quote the anchors: 64 codons, 61 sense + 3 stop (TAA/TAG/TGA), 20 amino acids, degenerate but unambiguous code.

**Worked-example walkthrough — `bio2-e-central-dogma-1` (transcription/translation mechanism).**
The example gives a short DNA template strand and asks for the mRNA and the amino-acid chain.
- Step 1: transcribe 5′→3′, replacing T with U on the RNA side (complementary base pairing).
- Step 2: read the mRNA in triplets from the start codon AUG.
- Step 3: look up each codon in the genetic code table; stop at the first in-frame stop (UAA/UAG/UGA).
- Step 4: report the peptide chain and note that the stop codon adds no residue.

**Verification habit:** back-translate the peptide to check each codon maps to the intended amino acid; confirm the stop terminates translation and is not counted as a residue.

---

### 3.2 The genetic code and the size of the sequence space

**Priority:** high · **6 exam items touch the codon table** (A2, A4, Q10, B01, B06, 1a) · **6 touch sequence space** (A1, A4, B01, B07, B08, B09) · quantitative, so high.

**Theory.** 4³ = 64 codons on 20 amino acids; 61 sense + 3 stop (TAA/TAG/TGA). The code is degenerate (multiple codons per amino acid) but unambiguous (one codon → one amino acid). Encoding a peptide as DNA means choosing one synonymous codon per residue. Sequence space counts: protein space = 20^L for length L; DNA space = 4^L for length L (or 4^(3L) nucleotides for a peptide of L amino acids, since 3 nt per codon).

**Key formulas:** `bio2-f-genetic-code-codon-space`, `bio2-f-genetic-code-sequence-space`, `bio2-f-genetic-code-synonymous-sequences`.

| Calculators | seqspace-codon |
| Sims | none |
| Practice questions | 4 (practice-genetic-code.json) |
| Worked examples | 3 |

**General procedure.**
1. Fix the alphabet: an RNA codon table means U in, T out.
2. For translation, read triplets in the stated frame; stop at the first in-frame stop (TAA/TAG/TGA on DNA = UAA/UAG/UGA on RNA); the stop is not an amino acid.
3. For encoding, multiply the per-residue synonymous-codon counts: total encodings = ∏ codons_per_residue.
4. For sequence space, use DNA space = 4^(3L) nt for an L-amino-acid peptide, protein space = 20^L; compare at equal length.
5. For a minimal codon length k, solve 2^k ≥ 20 → k = 5 (note: 2^4 = 16 < 20, so k = 4 fails — a sheet typo prints 16 ≥ 20; use 32 ≥ 20).

**Worked-example walkthrough — `bio2-e-genetic-code-1` (encode a peptide; count synonymous encodings).**
Given a short peptide, e.g. Met-Leu-Ser-Stop.
- Step 1: look up each residue's synonymous codons (Met = 1, Leu = 6, Ser = 6).
- Step 2: multiply: 1 × 6 × 6 = 36 distinct DNA encodings.
- Step 3: append one stop codon (3 choices) if the question asks for the full ORF including termination: 36 × 3 = 108.
- Step 4: state the nucleotide length: 4 codons × 3 nt = 12 nt.

**Verification habit:** re-derive by listing one concrete encoding and checking each codon against the table; confirm 2^k ≥ 20 with k = 5, not k = 4.

---

### 3.3 Reading frames and open reading frames

**Priority:** high · **6 items touch frames and ORFs** (A3, B02–B06) · **5 touch chance-ORF probability** (A3, B02–B05) · A3 estimates how many ORFs a given length of dsDNA has, so high.

**Theory.** Three reading frames per strand; six frames for double-stranded DNA (3 forward + 3 reverse-complement). An ORF runs from a start codon (ATG/AUG) to the first in-frame stop (TAA/TAG/TGA) in the same frame, with the start counted and the stop not counted as a residue. Chance-ORF probability: P(n) = (1/64) × (61/64)^(n−1) × (3/64) for an ORF of n amino acids (start, n−1 internal sense codons, stop). Expected chance ORFs in a genome: E = 2 × L_genome × P(n), where the factor 2 is for the two strands (never add a factor of 3 for frames unless the question states it — the sheet is ambiguous; state your factor).

**Key formulas:** `bio2-f-reading-frames-orfs-orf-probability`, `bio2-f-reading-frames-orfs-orf-length-and-frames`.

| Calculators | orf-finder-chance |
| Sims | none |
| Practice questions | 4 (practice-reading-frames-orfs.json) |
| Worked examples | 3 |

**General procedure.**
1. Draw all six frames (3 on the given strand, 3 on the reverse complement).
2. In each frame, scan from each ATG to the first in-frame stop; record ORF length in amino acids.
3. The longest ORF wins; note whether the question counts the stop as a residue (it should not).
4. For chance probability: P(ORF of length n) = (1/64)(61/64)^(n−1)(3/64); multiply by genome length and strand factor for the expected count.
5. State the strand factor explicitly (2 for two strands); do not silently add ×3 for reading frames.

**Worked-example walkthrough — `bio2-e-reading-frames-orfs-1` (find ORFs in a printed sequence).**
Given a 112-nt printed block (40 + 40 + 32).
- Step 1: write the three forward frames and the three reverse-complement frames.
- Step 2: locate ATG starts; in each, read triplets until TAA/TAG/TGA.
- Step 3: record the forward ORF of 32 amino acids and the shorter forward ORF of 7; note a reverse-complement ORF of 13 and a trailing ATG with no stop (not an ORF).
- Step 4: report the longest ORF (32 aa) and its frame.

**Verification habit:** cross-check length in nt = 3 × aa + 3 (start codons included, stop excluded from aa count but present in nt); confirm the last forward ATG has no downstream stop so it is not an ORF.

---

### 3.4 Information content of a cell: genome to metabolome

**Priority:** high · **largest cluster in the exam** · genome size 12 items (A3, A5, A6, B04, B05, B10–B13, 4aD, 4f, 4g); bits/bytes 9 items (A5, B10, B11, B12, B14, B15, B18, 4f, 4g); transcriptome 4, proteome 5, metabolome 4; 10 items want an order of magnitude (A6, B10–B18).

**Theory.** Information per layer = species × (bits per symbol × symbols per species + copy-number field). Genome: 2 bits/bp. Transcriptome: 2 bits/nt plus a copy-number field per transcript species. Proteome: 5 bits/aa plus a copy-number field per protein species. Metabolome: identifier bits (⌈log2 species⌉) plus copy-number field (⌈log2 max copies⌉) per species; no sequence stored. Convert bits → bytes (÷8) exactly once. Data density = bytes ÷ volume; volume of a sphere V = πd³/6; 1 µm³ = 10⁻¹⁵ L = 10⁻¹⁸ m³. Concentration: c = N / (N_A · V); 1 copy per fL ≈ 1.66 nM.

**Key formulas:** `bio2-f-information-content-of-cell-layer-bits`, `bio2-f-information-content-of-cell-dna-density`, `bio2-f-information-content-of-cell-copy-number-concentration`.

| Calculators | cell-information-budget |
| Sims | none |
| Practice questions | 4 (practice-information-content-of-cell.json) |
| Worked examples | 4 |

**General procedure.**
1. Fix the cost of every symbol and every copy-number field before counting: b_bp = 2, b_aa = 5, b_id = ⌈log2 species⌉, b_copy = ⌈log2 max copies⌉.
2. Genome: one species, 2 bits/bp, no copy-number field. I_genome = N_bp × 2 bits → ÷8 for bytes.
3. Transcriptome/proteome: per species, (symbols × bits/symbol + copy field); sum over species.
4. Metabolome: per species, (id bits + copy bits); sum; no sequence term.
5. Density: I_bytes ÷ cell volume; packed density multiplies by (d_cell/d_nucleus)³.
6. Concentration: c(nM) = N × 10²⁴ / (N_A × V_fL); 1 copy/fL ≈ 1.66 nM.

**Worked-example walkthrough — `bio2-e-information-content-of-cell-1` (layer-by-layer bit budget of P. aeruginosa).**
Genome 5.0 Mbp; 2500 mRNA species × 900 nt, max 4 copies; 1900 protein species × 350 aa, max 5×10⁵ copies; 250 metabolite species, max 2×10⁶ copies.
- Step 1: fix fields — b_bp = 2; b_aa = 5; b_mRNA_copy = ⌈log2 4⌉ = 2; b_prot_copy = ⌈log2 5×10⁵⌉ = 19; b_met_id = ⌈log2 250⌉ = 8; b_met_copy = ⌈log2 2×10⁶⌉ = 21.
- Step 2: genome = 5.0×10⁶ × 2 = 1.0×10⁷ bits = 1.25 MB.
- Step 3: transcriptome = 2500 × (900×2 + 2) = 4.505×10⁶ bits = 0.563 MB.
- Step 4: proteome = 1900 × (350×5 + 19) = 3.361×10⁶ bits = 0.420 MB.
- Step 5: metabolome = 250 × (8 + 21) = 7.25×10³ bits ≈ 0.91 kB.
- Step 6: total ≈ 2.23 MB; DNA share = 1.0×10⁷ / 1.787×10⁷ ≈ 56%.

**Verification habit:** back-substitute bytes per layer and re-add; check the metabolome is ~4 orders of magnitude below the genome; confirm ⌈log2 20⌉ rounds up to 5, not down to 4.

---

### 3.5 PCR and DNA sequencing

**Priority:** high · **2 exam items:** Q5 (PCR principle + exponential-amplification calculation) and Q6 (sequencing by synthesis, nanopore) · **0 exercise items** on PCR maths — the site must supply worked PCR maths.

**Theory.** PCR cycles denature–anneal–extend; each cycle multiplies the target by (1 + E). After n cycles: N_n = N_0(1+E)^n. Cycles for a target: n = ln(N_t/N_0)/ln(1+E), rounded up. Coverage = bases sequenced ÷ genome size; reads = bases ÷ read length; data = bases × 2 bits ÷ 8 bytes. Sequencing-by-synthesis (Illumina, short reads, high depth) vs nanopore (long reads, real-time).

**Key formulas:** `bio2-f-pcr-sequencing-amplification`, `bio2-f-pcr-sequencing-cycles-for-target` (plus coverage in examples).

| Calculators | pcr-amplification |
| Sims | none |
| Practice questions | 4 (practice-pcr-sequencing.json) |
| Worked examples | 3 |

**General procedure.**
1. Identify N_0 (starting copies), E (efficiency), n (cycles) or N_t (threshold).
2. For copy number: N_n = N_0(1+E)^n; evaluate (1+E)^n by repeated squaring or logs.
3. For cycles: n = ln(N_t/N_0)/ln(1+E), then ⌈n⌉ (threshold is a minimum; round up).
4. Concentration: divide molecule count by reaction volume once.
5. Coverage: bases = depth × genome; reads = bases ÷ read length; bytes = bases × 2 ÷ 8.
6. Sanity-check vs ideal doubling: (2/(1+E))^n is the penalty factor.

**Worked-example walkthrough — `bio2-e-pcr-sequencing-1` (diagnostic PCR, E = 0.90, n = 32, N_0 = 30, V = 50 µL).**
- Step 1: growth factor = 1.9 per cycle; N_32 = 30 × 1.9^32.
- Step 2: 1.9^16 = 2.8844×10⁴; 1.9^32 = (2.8844×10⁴)² = 8.320×10⁸.
- Step 3: N_32 = 30 × 8.320×10⁸ = 2.496×10¹⁰ molecules.
- Step 4: concentration = 2.496×10¹⁰ / 50 µL = 4.99×10⁸ molecules/µL.
- Step 5: penalty vs ideal = (2/1.9)^32 = 5.2-fold lower than 2^32.

**Verification habit:** cross-check with ln route: ln(1.9) = 0.641854 → 1.9^32 = e^20.5393 = 8.3198×10⁸; confirm 25 cycles fall short and 26 exceed when solving for cycles.

---

### 3.6 Chromatin, DNA compaction and epigenetics

**Priority:** medium · **3 of 46 items** (Q4 compaction, Q15 epigenetics, B13 packing into 10 µm nucleus, ×125 density gain) · concept-only in the exam list.

**Theory.** DNA is a charged polyelectrolyte wrapped around positively charged histones into nucleosomes. Euchromatin = loose, transcriptionally accessible; heterochromatin = tight, silenced. Epigenetic marks (methylation, histone acetylation) switch expression without changing sequence. Compaction ratio C = L_DNA / d_nucleus; density gain F = (d_cell/d_nucleus)³ (cube law — volume, not length).

**Key formulas:** `bio2-f-chromatin-epigenetics-compaction-ratio`, `bio2-f-chromatin-epigenetics-density-gain`.

| Calculators | none |
| Sims | dna-compaction |
| Practice questions | 4 (practice-chromatin-epigenetics.json) |
| Worked examples | 3 |

**General procedure.**
1. State compaction mechanism: negative DNA + positive histones → nucleosomes.
2. Compute compaction ratio C = L_DNA / d_nucleus (DNA length ÷ container diameter).
3. Compute density gain F = (d_cell / d_nucleus)³ — cube the diameter ratio because volume scales as d³.
4. Distinguish euchromatin (accessible, expressed) vs heterochromatin (condensed, silent).
5. For epigenetics: name the mark (methylation / acetylation) and its effect (usually repression / activation) without a sequence change.

**Worked-example walkthrough — `bio2-e-chromatin-epigenetics-2` (packing DNA into a nucleus; ×125 gain).**
Cell 50 µm → nucleus 10 µm.
- Step 1: diameter ratio = 50/10 = 5.
- Step 2: density gain = 5³ = 125 (not 5; volume is cubic).
- Step 3: confirm with volumes: V_cell = π/6 × 50³, V_nuc = π/6 × 10³; ratio = 125.

**Verification habit:** always cube the diameter ratio; never use the linear ratio. Confirm 1 µm³ = 10⁻¹⁸ m³ = 10⁻¹⁵ L.

---

### 3.7 Gene regulation: operons, the lac operon and regulons

**Priority:** medium · **4 qualitative items** (Q12, Q13, Q14 + discussion) · **0 exercise backing** · never practised on the sheet.

**Theory.** Regulation = positive and negative control. The lac operon is a two-input AND gate: High output needs lactose present (repressor released by allolactose) AND glucose absent (cAMP–CRP occupies the CAP site). Truth table: L=0 → Off; L>0, G>0 → Low (repressor off, CAP empty); L>0, G=0 → High. A regulon = one transcription factor switching many otherwise-unrelated promoters (eukaryotic-scale analogue of an operon).

**Key formulas:** `bio2-f-gene-regulation-lac-operon-and-gate`, `bio2-f-gene-regulation-lac-operon-output`.

$$ \mathbf{1}_{\text{High}} = \mathbf{1}_{L>0} \cdot \mathbf{1}_{G=0} $$

| Calculators | none |
| Sims | lac-operon-state |
| Practice questions | 4 (practice-gene-regulation.json) |
| Worked examples | 3 |

**General procedure.**
1. Score two arms: repressor arm = 1 iff L > 0 (allolactose releases it); activator arm = 1 iff G = 0 (cAMP–CRP occupies CAP site).
2. High = both arms = 1; Low = repressor arm only (L > 0, G > 0); Off = repressor closed (L = 0), whatever glucose does.
3. For a medium switch, name which term changed (glucose: 2 mM → 0 mM raises cAMP → CRP active → CAP occupied).
4. For regulons: TF gene → mRNA → ribosome → TF protein → binds N target promoters; fan-out = TF molecules × promoters per TF.

**Worked-example walkthrough — `bio2-e-gene-regulation-1` (lac output in four media).**
M1/M4: L = 0.5 mM, G = 2 mM → Low. M2: L = 0.5, G = 0 → High. M3: L = 0, G = 0 → Off.
- Step 1: M1: repressor released (L>0) but glucose keeps cAMP low → CAP empty → Low.
- Step 2: M2: repressor released AND cAMP–CRP on CAP site → High.
- Step 3: M3: CAP occupied but active repressor on operator → Off.
- Step 4: M4: same as M1 → Low; moving M1→M2 raises output via the activator arm only.

**Verification habit:** truth-table cross-check (Yes/Yes = Low, No/Yes = Off, Yes/No = High, No/No = Off). Confirm allolactose — not lactose — is the inducer.

---

### 3.8 Recombinant DNA, cloning vectors and CRISPR-Cas

**Priority:** medium · **1 exam item** (Q17: what is CRISPR-Cas and what is it used for) · **0 exercise items** · guide specificity and restriction-site frequency are slide formulas with no exam/exercise backing.

**Theory.** Cut-and-paste: restriction enzymes cut at specific palindromic sites; ligase joins; vector + insert → transformation → blue-white screening. CRISPR/Cas9: crRNA–tracrRNA guide Cas9 to a target adjacent to a PAM; the guide base-pairs with the target DNA and Cas9 cuts. Applications: gene therapies, germline ethics (He Jiankui / CCR5-Δ32).

**Key formulas:** `bio2-f-dna-editing-tools-crispr-guide-specificity`, `bio2-f-dna-editing-tools-restriction-site-frequency`.

$$ p_{\text{match}} = 4^{-(n_g + n_{\text{PAM}})} = 2^{-2(n_g + n_{\text{PAM}})}; \quad N_{\text{matches}} = G \times p_{\text{match}} $$
$$ N_{\text{sites}} \approx N / 4^n \quad \text{(restriction sites in a genome of length N, site length n)} $$

| Calculators | crispr-specificity |
| Sims | recognition-specificity |
| Practice questions | 4 (practice-dna-editing-tools.json) |
| Worked examples | 3 |

**General procedure.**
1. For CRISPR specificity: count guide length n_g and PAM length n_PAM; p_match = 4^{-(n_g+n_PAM)}; expected matches = genome_size × p_match.
2. For restriction sites: N_sites ≈ N / 4^n where n is the recognition-sequence length.
3. Distinguish the crRNA (target recognition) from the PAM (self/non-self marker, not base-paired by the guide).
4. For applications: name one approved therapy and one ethical concern (germline, heritable edits).

**Worked-example walkthrough — `bio2-e-dna-editing-tools-1` (CRISPR guide specificity in a human genome).**
- Step 1: n_g = 20, n_PAM = 3 (NGG); total = 23.
- Step 2: p_match = 4^-23 = 2^-46 ≈ 1.4×10^-14.
- Step 3: N_matches = 3×10⁹ × 1.4×10^-14 ≈ 4.2×10^-5 → about one expected match in the genome (unique targeting).

**Verification habit:** confirm the PAM is not counted as part of the guide's base-pairing but IS part of the specificity exponent; use genome size G consistent with haploid vs diploid as stated.

---

### 3.9 Cell factories, GMOs and synthetic biology

**Priority:** low · **0 of 46 items** touch cell factories, GMOs or synthetic biology · slides-only.

**Theory.** Engineered microbes as industrial producers (insulin, enzymes); transgenic crops (golden rice, salt tolerance); engineered organisms in food and materials; synthetic biology as whole-pathway engineering. ORF probability and chance ORFs in a genome appear here as formulas (`bio2-f-applied-biotech-orf-probability`, `bio2-f-applied-biotech-chance-orfs-in-genome`) but with no exam item.

| Calculators | orf-finder-chance (applies to ORF questions) |
| Sims | none |
| Practice questions | 3 (practice-applied-biotech.json) |
| Worked examples | 3 |

**General procedure.**
1. For ORF questions in this topic, reuse the reading-frames machinery: P(n) = (1/64)(61/64)^(n−1)(3/64); E = 2 × L_genome × P(n).
2. For applied questions, identify the engineering goal (product, host, pathway) and name one concrete example.
3. Distinguish GMO (transgenic, foreign DNA) from synthetic biology (pathway/genome-scale redesign).

---

### 3.10 Translation, the ribosome and kinetic proofreading

**Priority:** medium · **Q9** (translation, ribosome) and **Q11** (kinetic proofreading) — both qualitative; proofreading is slides-only in the gap list.

**Theory.** The ribosome reads mRNA and builds amino-acid chains; 20 residues in four chemical classes; mRNA vaccines. Decoding specificity: correct tRNA vs near-cognate; kinetic proofreading buys specificity with free energy. P_err = (k_off/k_pep) × (k_c/k_cat); equilibrium error P_err,eq = 1/(1 + exp(ΔG/k_BT)).

**Key formulas:** `bio2-f-translation-proofreading-boltzmann-selectivity`, `bio2-f-translation-proofreading-kinetic-error-rate`.

| Calculators | none |
| Sims | proofreading-fidelity |
| Practice questions | 4 (practice-translation-proofreading.json) |
| Worked examples | 3 |

**General procedure.**
1. Name the molecules: mRNA, ribosome, tRNA, amino acid, polypeptide.
2. For proofreading: contrast initial selection (codon–anticodon) with proofreading (second chance to reject before peptide bond formation).
3. For P_err: multiply the off-rate ratio by the commitment ratio; lower k_off or higher k_cat reduces error; free energy ΔG pays for specificity.
4. For equilibrium error: P_err,eq = 1/(1 + e^(ΔG/k_BT)) — larger ΔG (more stable correct complex) → lower error.

---

### 3.11 Biomolecular structures: nucleosides, sugars and amino acids

**Priority:** low · **not on the BIO2 exam list or exercise sheet** · reference diagrams supporting central dogma, translation, genetic code.

**Theory.** Reference material: RNA nucleoside, DNA nucleoside, disaccharide, natural and non-natural amino acids. No formulas, calculators, sims, examples, or practice questions of its own.

---

### 3.12 Topic index (quick lookup)

| Topic | Priority | Exam items | Calculators | Sims | Practice Q | Examples |
|---|---|---|---|---|---|---|
| central-dogma | medium | Q2,Q3,Q7,Q8 | seqspace-codon, sequence-space, codon-space, transcript-concentration | — | 4 | 3 |
| genetic-code | high | A2,A4,Q10,B01,B06,1a | seqspace-codon | — | 4 | 3 |
| reading-frames-orfs | high | A3,B02–B06 | orf-finder-chance | — | 4 | 3 |
| information-content-of-cell | high | A3,A5,A6,B04,B05,B10–B13,4aD,4f,4g | cell-information-budget | — | 4 | 4 |
| pcr-sequencing | high | Q5,Q6 | pcr-amplification | — | 4 | 3 |
| chromatin-epigenetics | medium | Q4,Q15,B13 | — | dna-compaction | 4 | 3 |
| gene-regulation | medium | Q12,Q13,Q14 | — | lac-operon-state | 4 | 3 |
| dna-editing-tools | medium | Q17 | crispr-specificity | recognition-specificity | 4 | 3 |
| translation-proofreading | medium | Q9,Q11 | — | proofreading-fidelity | 4 | 3 |
| applied-biotech | low | — | orf-finder-chance | — | 3 | 3 |
| biomolecular-structures | low | — | — | — | — | — |

---

## 4. Exam question types and how to attack each

The exam-analysis names six question types. Each has a dedicated workflow in Section 7; here is the quick index:

| Type | Count | What it asks | Primary topics |
|---|---|---|---|
| Plug-in calculation | high | formula + numbers → one number with units | B01–B18, A1–A6 |
| Derive-then-evaluate | high | build the formula first, then substitute | A3, A4, A5, B02–B05, B07, B10–B18 |
| Work on printed letters | high | translate / construct / find ORF in printed text | A2, B01, B06, 1a |
| Order-of-magnitude estimate | high | magnitude from scale numbers | A6, B10–B18, 4dD, 4f, 4g |
| Explain a mechanism | high | causal chain: input → event → output | Q2–Q9, Q11–Q15, Q17, 4dD |
| Compare two systems | medium | same unit, ratio, orders of magnitude | A1, Q8, Q16, B09, 4aD, 4f |

---

## 5. Calculator coverage matrix

| Topic | cell-information-budget | orf-finder-chance | pcr-amplification | crispr-specificity | seqspace-codon | sequence-space | codon-space | transcript-concentration | None (sim/concept only) |
|---|---|---|---|---|---|---|---|---|---|
| central-dogma | | | | | ✓ | ✓ | ✓ | ✓ | |
| genetic-code | | | | | ✓ | | | | |
| reading-frames-orfs | | ✓ | | | | | | | |
| information-content-of-cell | ✓ | | | | | | | | |
| pcr-sequencing | | | ✓ | | | | | | |
| chromatin-epigenetics | | | | | | | | | ✓ (sim) |
| gene-regulation | | | | | | | | | ✓ (sim) |
| dna-editing-tools | | | | ✓ | | | | | ✓ (sim) |
| translation-proofreading | | | | | | | | | ✓ (sim) |
| applied-biotech | | ✓ | | | | | | | |
| biomolecular-structures | | | | | | | | | ✓ |

**How to read:** a ✓ means a calculator exists for that topic. Use the calculator to verify arithmetic, but never as a substitute for knowing the formula — the exam has no multiple choice and you must show working.

---

## 6. Gaps: questions no existing calculator can answer

| Gap | Topic | Why no calculator covers it | What to do instead |
|---|---|---|---|
| Gene-regulation truth-table (lac output states) | gene-regulation | No calculator; output is categorical (Off/Low/High) | Use the AND-gate rule: High = 1_{L>0} · 1_{G=0}; lac-operon-state sim |
| Chromatin compaction ratio & density gain | chromatin-epigenetics | No calculator; sim only | dna-compaction sim; F = (d_cell/d_nucleus)³ by hand |
| Translation / kinetic proofreading error rate | translation-proofreading | No calculator; sim only | proofreading-fidelity sim; P_err = (k_off/k_pep)·(k_c/k_cat) |
| CRISPR guide specificity (expected matches) | dna-editing-tools | crispr-specificity covers p_match but not restriction cutting directly | crispr-specificity calculator + recognition-specificity sim |
| Restriction-site frequency N_sites ≈ N/4^n | dna-editing-tools | No dedicated calculator | Hand calculation; sim covers specificity not cutting |
| Central-dogma conceptual questions (DNA vs RNA, genotype/phenotype) | central-dogma | No calculator for mechanism questions | Worked examples bio2-e-central-dogma-1..3 |
| PCR coverage / sequencing depth (reads, bytes) | pcr-sequencing | pcr-amplification covers copy number only | Hand calc: coverage = depth × genome; reads = bases/read length |
| Applied-biotech ORF-in-genome (E = 2·L·P(n)) | applied-biotech | orf-finder-chance applies but no dedicated biotech calculator | Reuse orf-finder-chance inputs |
| Cell factories / GMOs / synthetic biology | applied-biotech | No exam item; slides-only | No workflow needed; reference only |

**Biggest exam-impact gaps:** gene-regulation (4 qualitative items, zero exercise backing) and central-dogma conceptual questions (Q2, Q3, Q7, Q8). Both are mechanism-heavy and calculator-free — prepare by mirroring the worked examples, not by running a tool.

---

## 7. Worked problem workflows (step-by-step procedures)

### Workflow 7.1 — Plug-in calculation (formula + numbers → one number)

**Applies to:** B01–B18 quiz items and A1–A6 applied items.

1. **Identify the formula** from the topic subsection (Section 3) and name what each symbol counts (per nucleotide, per codon, per copy number).
2. **Convert units first:** bits → bytes (÷8); µm³ → L → m³; minutes → seconds; fL → L; mM → mol/L.
3. **Substitute** and quote 1–2 significant figures.
4. **Sanity-check magnitude:** E. coli genome ≈ 1.15×10⁶ bytes, not 10¹²; one copy per fL ≈ 1.66 nM.
5. **Verify** by back-substitution or an independent route (log route vs repeated squaring).

**Mirror:** bio2-e-information-content-of-cell-1, bio2-e-central-dogma-1, bio2-e-genetic-code-1, bio2-e-pcr-sequencing-1.

---

### Workflow 7.2 — Derive the formula, then evaluate it

**Applies to:** A3, A4, A5, B02–B05, B07, B10–B18 (17 items).

1. **Chain the probability:** P(start) × P(no stop)^(n−1) × P(stop) for ORFs; product of per-layer terms for bit budgets.
2. **Get n right:** L amino acids means 1 start + (L−1) internal codons + 1 stop; the stop is not a residue. (Sheet 2b never restates this — state it explicitly.)
3. **Scale by genome size** with the stated factor of 2 for two strands; never silently add ×3 for reading frames.
4. **Build the bits budget:** 2 bits/nt, 5/aa, ⌈log2 N⌉ per copy number, 8 bits/byte; divide by 8 exactly once.
5. **Evaluate** with logs or repeated squaring; keep powers of ten exact.

**Mirror:** bio2-e-reading-frames-orfs-1/2, bio2-e-genetic-code-2, bio2-e-information-content-of-cell-2.

---

### Workflow 7.3 — Work on printed letters (translate / construct / find ORF)

**Applies to:** A2, B01, B06, 1a.

1. **Fix the alphabet:** RNA codon table means U in, T out.
2. **Read triplets** in the frame the question implies; for ORFs check all three frames and both strands.
3. **Stop at the first in-frame stop** (TAA/TAG/TGA on DNA = UAA/UAG/UGA on RNA); the stop is not an amino acid.
4. **Count encodings** by multiplying per-residue synonymous-codon counts.
5. **Report** the peptide, the DNA encoding, the longest ORF and its frame, or the synonymous count as asked.

**Mirror:** bio2-e-central-dogma-1, bio2-e-reading-frames-orfs-3, bio2-e-genetic-code-3, bio2-e-dna-editing-tools-1.

---

### Workflow 7.4 — Order-of-magnitude estimate

**Applies to:** A6, B10–B18 (10 items); discussion parts 4dD, 4f, 4g.

1. **List the given numbers** — the exercise sheet supplies them all.
2. **Compute the simplest version first**, e.g. 4.6 Mbp × 2 bits/bp.
3. **Add factors one at a time:** volume, compaction, copy number, strands.
4. **State the order of magnitude**, the unit, and your assumption.
5. **Compare** two quantities on one scale (bits, bytes, GB/m³, bits/symbol).

**Mirror:** bio2-e-information-content-of-cell-3, bio2-e-chromatin-epigenetics-2, bio2-e-applied-biotech-2.

---

### Workflow 7.5 — Explain a mechanism (causal chain)

**Applies to:** Q2–Q9, Q11–Q15, Q17, 4dD (15 items); only Q1 and Q10 are pure recall.

1. **Name the molecules and the direction of flow first** (DNA → RNA → protein; or the specific pathway).
2. **Give the mechanism as a short causal chain:** input → event → output.
3. **Quote the anchors:** 64 codons, 3 stops, 20 amino acids, 3 frames per strand / 6 for dsDNA.
4. **For "why does it exist" questions**, say what goes wrong without it (e.g., without proofreading, error rate rises; without cAMP–CRP, the lac promoter is weak).
5. **Distinguish** DNA vs RNA chemistry (sugar, T/U, strandedness, stability) when asked.

**Mirror:** bio2-e-central-dogma-2, bio2-e-chromatin-epigenetics-1, bio2-e-translation-proofreading-1, bio2-e-gene-regulation-1.

---

### Workflow 7.6 — Compare two systems on one scale

**Applies to:** A1, Q8, Q16, B09, 4aD, 4f (6 items).

1. **Bring both quantities into the same unit** (bits, bytes, GB per cubic metre, bits per symbol).
2. **Compare the ratio or orders of magnitude**, not the raw numbers.
3. **State which wins and by how many orders of magnitude**; compare 20^n vs 4^n at equal length.
4. **Name the trade-offs** (DNA: extreme density, millennial durability, no power; slow synthesis/sequencing, high cost, difficult random access — vs flash).

**Mirror:** bio2-e-central-dogma-3, bio2-e-genetic-code-3, bio2-e-chromatin-epigenetics-3, bio2-e-dna-editing-tools-3.

---

## 8. Recurring traps (from the exam-analysis)

| Trap | Detail | Where it bites |
|---|---|---|
| Factor of 2 vs 6 for chance ORFs | Sheet gives ×2 for two strands, never says whether ×3 for frames; 2 → 1.5×10³ ORFs, 2×3 → 4.4×10³. State your factor. | A3, B02–B05 |
| Stop codon is not an amino acid | 30-aa ORF = 1 start + 29 internal + 1 stop; P = (1/64)(61/64)²⁹(3/64) ≈ 1.8×10⁻⁴. Using 30 internal codons changes the answer. | A3, B02–B05 |
| Two printed typos in code arithmetic | Sheet prints 2⁴ = 32 ≥ 20 (wrong; 2⁴ = 16 < 20, so k = 5). Caption says 4³ = 16 amino acids (wrong; 64 codons). Use 64 and k = 5. | A1, A4, B01, B07–B09 |
| Bits, bytes and copy-number bits | 2 bits/nt, 5 bits/aa (⌈log2 20⌉ = 5), ⌈log2 N⌉ per copy number, 8 bits/byte. Divide by 8 exactly once. | B10–B15, B18, 4f, 4g |
| Volume is cubic, not linear | Packing 50 µm cell → 10 µm nucleus multiplies volume by (50/10)³ = 125, not 5. 1 µm³ = 10⁻¹⁵ L = 10⁻¹⁸ m³. | B13, Q4 |
| Ribosome count: seconds and 300 aa | 3×10⁶ proteins × 300 aa / (15 aa/s × 1440 s) ≈ 4.2×10⁴ ribosomes. 24 min must become 1440 s; dropping 300 aa collapses the answer. | B16, 4dD |
| Two conflicting numbers in the sheet | 2c says ~4 Mbp; 4a uses 4.6 Mbp for E. coli. Metabolome range >10⁸ in sheet but 10⁶ in notes. Use the number in the question you are handed. | 2c vs 4a |
| Which ORF counts in 2d | Printed sequence 112 nt (40+40+32) with 32-aa and 7-aa forward ORFs; notes' 108-nt version gives 31. Reverse-complement 13-aa ORF exists; last forward ATG has no stop → not an ORF. | 2d |
| No multiple choice, no graphs | 0 of 46 items; Vevox readouts (80.88%, 89.89%, 86.00%) are rendering artefacts, never data to quote. | Whole exam |

---

## 9. One-page pre-exam checklist

- [ ] I can write the central dogma flow (DNA → RNA → protein) and name replication, transcription, translation.
- [ ] I know 4³ = 64 codons, 61 sense + 3 stop (TAA/TAG/TGA), degenerate but unambiguous, 20 amino acids.
- [ ] I can compute P(ORF) = (1/64)(61/64)^(n−1)(3/64) and E = 2 × L_genome × P(n), stating the ×2 strand factor.
- [ ] I can compute bits per layer: genome (2/bp), transcriptome (2/nt + copy field), proteome (5/aa + copy field), metabolome (id + copy field); ÷8 once for bytes.
- [ ] I can compute PCR: N_n = N_0(1+E)^n; n = ln(N_t/N_0)/ln(1+E), rounded up.
- [ ] I can compute lac output: High = 1_{L>0} · 1_{G=0}; Off if L = 0; Low if L > 0 and G > 0.
- [ ] I can compute compaction density gain: F = (d_cell/d_nucleus)³; volume is cubic.
- [ ] I can compute CRISPR specificity: p_match = 4^{-(n_g+n_PAM)}; N_matches = G × p_match.
- [ ] I can compute concentration: c(nM) = N × 10²⁴ / (N_A × V_fL); 1 copy/fL ≈ 1.66 nM.
- [ ] I know the six traps above and check each before submitting a number.
- [ ] I have mirrored at least one worked example per high-priority topic (genetic code, reading frames/ORFs, information content, PCR/sequencing).
- [ ] I know which topics have no calculator (gene regulation, chromatin, proofreading, central-dogma conceptual) and will answer them from worked examples, not tools.

---

## 10. Source-file index (read-only; nothing modified)

| File | Role |
|---|---|
| src/bio2/module.json | Module metadata, priorities, sources |
| src/bio2/topics.json | 12 topics with formulaIds, exampleIds, calculatorIds, simIds, examIds, examListIds |
| src/bio2/parts/exam.json | Exam shape, focus table, question types, traps |
| src/bio2/parts/formulas-*.json | 11 formula definitions |
| src/bio2/parts/examples-*.json | 31 worked examples across 10 topics |
| src/bio2/parts/practice-*.json | 39 practice questions across 10 topics |
| src/bio2/calculators/01-codon.js … 09-transcript-concentration.js | 8 calculators |
| src/bio2/sims/01-fidelity.js … 04-specificity.js | 4 simulations |

**End of document.** This file was generated from the BIO2 source files and reflects the module as it stands; regenerate if the source changes.