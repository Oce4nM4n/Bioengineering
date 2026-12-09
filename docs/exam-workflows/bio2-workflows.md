# BIO2 Exam Problem-Solving Workflows

*The central dogma — information flow in biology*

**Module code:** BIO2  
**Title:** The central dogma — information flow in biology  
**Document:** `docs/exam-workflows/bio2-workflows.md`  
**Purpose:** Map every potential exam question to the theory formulas, calculators and worked examples that answer it, and give step-by-step generalized procedures so every question falls under a named problem-solving route.

**Constraint honored:** no source files were modified. Only this documentation file was written. Every formula ID, calculator ID, exam ID and practice-question count below is verifiable from the source files under `src/bio2/`; no source file was written or changed.

---

## 1. Module overview & exam structure

### 1.1 Module facts

| Property | Value | Source |
|---|---|---|
| Code | BIO2 | `src/bio2/module.json` |
| Title | The central dogma — information flow in biology | `src/bio2/module.json` |
| Topics | 12 | `src/bio2/topics.json` |
| Formulas | 11 groups across `formulas-*.json` | `src/bio2/parts/formulas-*.json` |
| Worked examples | 31 | `src/bio2/parts/` |
| Calculators | 8 | `src/bio2/calculators/` (individual JS files) |
| Simulations | 4 | `src/bio2/` |
| Practice questions | 39 | 9 `practice-*.json` files (biomolecular-structures has none) |
| Exam items (countable) | 46 — 23 exam (A1–A6 applied + Q1–Q17 qualitative) + 23 exercise-sheet (B01–B18 quiz + 5 discussion parts) | `src/bio2/parts/exam.json` |
| Quantitative items | 24 want a number | `src/bio2/parts/exam.json` |
| Derivation items | 17 | `src/bio2/parts/exam.json` |
| Mechanism items | 15 | `src/bio2/parts/exam.json` |
| Comparison items | 6 | `src/bio2/parts/exam.json` |

**Central organising idea.** BIO2 follows information through the cell: DNA → RNA → protein, with replication as a DNA-only loop. DNA is copied (replication), transcribed (RNA), and translated (protein) through the genetic code. The same information stream is then treated as a physical object — packed into chromatin, copied exponentially by PCR, read by sequencing, measured in bits and bytes, and deliberately rewritten with CRISPR/Cas. The exam therefore mixes **counting** (codons, ORFs, sequence space, bit budgets), **mechanism** (lac operon, proofreading, PCR, sequencing), and **comparison** (DNA vs. RNA, DNA vs. SSD, genome vs. rest of cell).

**The central dogma equation** (information flow):

$$ \text{DNA} \xrightarrow{\text{replication}} \text{DNA} \xrightarrow{\text{transcription}} \text{RNA} \xrightarrow{\text{translation}} \text{protein} $$

**The four counting rules** that recur across A3, A5, A6 and the quiz items:

1. 2 bits per nucleotide / base pair ($\log_2 4 = 2$)
2. 5 bits per amino acid ($\lceil \log_2 20 \rceil = 5$)
3. $\lceil \log_2 N \rceil$ bits per copy number up to $N$
4. 8 bits per byte

### 1.2 How to use this document

For any BIO2 exam question, run this **six-step triage**:

1. **Identify the topic.** Match the question to one of the 12 topics in Section 3.
2. **Identify the question type.** Is it a plug-in calculation, a derivation, work-on-printed-letters, an order-of-magnitude estimate, a mechanism explanation, or a comparison? Each type has its own workflow in Section 7.
3. **Pick the formula.** Look in the topic's subsection for the formula(s) named in the exam-list focus table.
4. **Check for a calculator.** Section 5 maps every topic to its calculators. If one exists, use it to verify arithmetic — never to replace knowing the formula.
5. **Mirror a worked example.** Each topic subsection walks through one worked example step-by-step; do the same with your numbers.
6. **Check the traps.** Section 8 lists recurring failure modes (stop codon not counted, factor of 2 vs 6 for ORFs, volume is cubic, bits vs bytes, etc.).

---

## 2. Exam entry directory

The directory below lists every countable exam item (46 total) with its topic, question type, the formula(s) that answer it, and whether a calculator exists. Items marked **HAND CALCULATION** have no dedicated calculator — do the arithmetic by hand using the named formula.

| ID | Entry set | Topic | Type | Formula(s) | Calculator |
|---|---|---|---|---|---|
| Q1 | Exam (qualitative) | Central dogma | Mechanism | central dogma directionality | — HAND CALCULATION / conceptual |
| Q2 | Exam (qualitative) | Central dogma | Mechanism | DNA vs RNA chemistry | — HAND CALCULATION / conceptual |
| Q3 | Exam (qualitative) | Central dogma | Mechanism | genotype → phenotype | — HAND CALCULATION / conceptual |
| Q4 | Exam (qualitative) | Chromatin | Mechanism | nucleosome, euchromatin/heterochromatin | — HAND CALCULATION / conceptual |
| Q5 | Exam (qualitative) | PCR/sequencing | Mechanism | PCR principle, sequencing-by-synthesis vs nanopore | — HAND CALCULATION / conceptual |
| Q6 | Exam (qualitative) | PCR/sequencing | Mechanism | sequencing-by-synthesis, nanopore | — HAND CALCULATION / conceptual |
| Q7 | Exam (qualitative) | Central dogma | Mechanism | information flow | — HAND CALCULATION / conceptual |
| Q8 | Exam (qualitative) | Central dogma | Comparison | DNA vs RNA roles | — HAND CALCULATION / conceptual |
| Q9 | Exam (qualitative) | Translation/proofreading | Mechanism | ribosome translation | — HAND CALCULATION / conceptual |
| Q10 | Exam (qualitative) | Genetic code | Work on printed letters | codon table | `codon-space` (lookup context) |
| Q11 | Exam (qualitative) | Translation/proofreading | Mechanism | kinetic proofreading | — HAND CALCULATION / conceptual |
| Q12 | Exam (qualitative) | Gene regulation | Mechanism | lac operon | — HAND CALCULATION / conceptual |
| Q13 | Exam (qualitative) | Gene regulation | Mechanism | positive/negative control | — HAND CALCULATION / conceptual |
| Q14 | Exam (qualitative) | Gene regulation | Mechanism | lac operon AND gate | — HAND CALCULATION / conceptual |
| Q15 | Exam (qualitative) | Chromatin | Mechanism | epigenetics | — HAND CALCULATION / conceptual |
| Q16 | Exam (qualitative) | Central dogma | Comparison | — | — HAND CALCULATION / conceptual |
| Q17 | Exam (qualitative) | DNA editing | Mechanism | CRISPR/Cas9 | — HAND CALCULATION / conceptual |
| A1 | Exam (applied) | Genetic code | Plug-in | $N = A^k$, sequence space | `seqspace-codon` |
| A2 | Exam (applied) | Genetic code | Work on printed letters | codon table | `codon-space` |
| A3 | Exam (applied) | Reading frames/ORFs | Derive-then-evaluate | $P(n)$, ORF length, six frames | `orf-finder-chance` |
| A4 | Exam (applied) | Genetic code | Plug-in | synonymous encodings $\prod g_i$ | `seqspace-codon` |
| A5 | Exam (applied) | Information content | Plug-in | bits per layer, bytes | `cell-information-budget` |
| A6 | Exam (applied) | Information content | Order-of-magnitude | density, concentration | `cell-information-budget` |
| B01 | Quiz | Genetic code | Plug-in | codon table | `codon-space` |
| B02 | Quiz | Reading frames | Work on printed letters | ORF finding | `orf-finder-chance` |
| B03 | Quiz | Reading frames | Derive-then-evaluate | ORF length $n=(j-i)/3$ | `orf-finder-chance` |
| B04 | Quiz | Information content | Plug-in | genome bits | `cell-information-budget` |
| B05 | Quiz | Information content | Plug-in | transcriptome/proteome bits | `cell-information-budget` |
| B06 | Quiz | Genetic code | Comparison | DNA vs protein space | `seqspace-codon` |
| B07 | Quiz | Reading frames | Plug-in | six frames | `orf-finder-chance` |
| B08 | Quiz | Genetic code | Plug-in | $k_{\min} = \lceil \log_A N_{aa} \rceil$ | `seqspace-codon` |
| B09 | Quiz | Information content | Comparison | layer comparison | `cell-information-budget` |
| B10 | Quiz | Information content | Plug-in | metabolome bits | `cell-information-budget` |
| B11 | Quiz | Information content | Plug-in | copy-number field bits | `cell-information-budget` |
| B12 | Quiz | Information content | Plug-in | bits → bytes | `cell-information-budget` |
| B13 | Quiz | Chromatin | Plug-in | compaction / density gain | — HAND CALCULATION (sim `dna-compaction` only) |
| B14 | Quiz | Information content | Order-of-magnitude | genome density | `cell-information-budget` |
| B15 | Quiz | Information content | Order-of-magnitude | concentration | `cell-information-budget` |
| B16 | Quiz | Information content | Order-of-magnitude | layer share | `cell-information-budget` |
| B17 | Quiz | Information content | Plug-in | total bit budget | `cell-information-budget` |
| B18 | Quiz | Information content | Order-of-magnitude | metabolome vs genome | `cell-information-budget` |
| (discussion ×5) | Exercise sheet | Mixed | Mechanism/explain | topic-specific | — HAND CALCULATION / conceptual |

**Calculator → exam-item coverage:**

| Calculator (file) | Topics covered | Exam items |
|---|---|---|
| `seqspace-codon` | genetic code | A1, A2, A4, B01, B06, B08 |
| `orf-finder-chance` | reading frames/ORFs | A3, B02, B03, B07 |
| `cell-information-budget` | information content | A5, A6, B04–B05, B09–B12, B14–B18 |
| `pcr-amplification` | PCR/sequencing | PCR math adjacent to Q5/Q6 (conceptual items) |
| `crispr-specificity` | DNA editing | Q17 context (specificity arithmetic) |
| `transcript-concentration` | information content (concentration sub-item) | A6/B15-adjacent |
| `codon-space` | genetic code (codon table lookup) | A2, B01, Q10 (lookup context) |
| (no dedicated calculator) | central dogma, chromatin, gene regulation, translation/proofreading, applied biotech, biomolecular structures | Q-items, B13, discussion parts — HAND CALCULATION / conceptual / sim only |

**Simulations (no calculator, visualization only):** `dna-compaction` (chromatin), `lac-operon-state` (gene regulation), `recognition-specificity` (DNA editing), `proofreading-fidelity` (translation).

---

## 3. Per-practice-question deep dives (all 39 questions)

Each deep dive gives: question ID, the question archetype, a generalized step-by-step procedure, the formula(s), the calculator (or **HAND CALCULATION**), a verification habit, and the common mistake. Numeric values use only constants verifiable from the source formulas (64 codons, 61 sense + 3 stop, 20 amino acids, 2 bits/bp, 5 bits/aa, $\lceil\log_2 N\rceil$ copy field, 8 bits/byte, $P(n)=\frac{1}{64}(\frac{61}{64})^{n-1}\frac{3}{64}$, $E=2L_{\text{genome}}P(n)$, $N_n=N_0(1+E)^n$, etc.).

### 3.1 Topic: central dogma (4 practice questions)

#### `bio2-q-central-dogma-1` — triplets, codons, bits per coding region

**Question archetype:** A bacterial gene has a coding region of N nucleotides read in non-overlapping triplets starting at the first nucleotide and ending in a stop codon. (a) How many triplets and how many code for amino acids? (b) How many triplets does the four-letter code allow, how many code for amino acids, average codons per amino-acid type? (c) How many bits and bytes does the region carry?

**Generalized procedure:**
1. Convert sequence length into codons: $n_{\text{cod}} = L_{\text{nt}} / 3$.
2. Subtract the stop codon: $n_{\text{aa}} = n_{\text{cod}} - 1$.
3. Codon-space size: $4^3 = 64$; sense = 64 − 3 = 61; stop = 3.
4. Average codons per amino acid: $\bar{d} = 61 / 20 = 3.05$.
5. Information: 2 bits per base position → $I = 2 L_{\text{nt}}$ bits; bytes = $I / 8$.

**Formula(s):** `bio2-f-central-dogma-codon-count` (codon count, 3 nt → 1 aa); genetic-code codon space ($4^3=64$, 61 sense + 3 stop).

**Calculator:** HAND CALCULATION — none required; optional cross-check with `sequence-space` / `codon-space` for the codon-count part.

**Verification habit:** $n_{\text{aa}} \times 3 + 3$ should reconstruct $L_{\text{nt}}$; $64 = 61 + 3$; bits ÷ 8 = bytes.

**Common mistake:** $4^3 = 16$ (it is 64); counting the stop codon as an amino acid.

---

#### `bio2-q-central-dogma-2` — DNA pool vs RNA pool (archive vs messenger)

**Question archetype:** Two nucleic-acid pools are described by chemistry and half-life. Identify which is the archive and which the messenger; compute error rates per transcript and per duplex replication; explain the lifetime and fidelity difference.

**Generalized procedure:**
1. Identify each pool by chemistry (sugar, base, strandedness) and half-life.
2. Errors per transcript = (transcript length) × (error rate per nt).
3. Errors per duplex replication = 2 × (segment length) × (error rate) because both strands are copied.
4. Invert the per-replication error to get replications per error.
5. Fidelity gap = DNA error rate ÷ RNA error rate.
6. Chemical cause: 2′-OH cleaves the RNA backbone (short half-life); DNA's 2′-H plus duplex repair and proofreading keep it stable and accurate.

**Formula(s):** none — conceptual comparison; central dogma directionality.

**Calculator:** HAND CALCULATION — conceptual comparison of two pools.

**Verification habit:** confirm DNA is the archive (long half-life, low error) and RNA the messenger (short half-life, higher error); both strands copied in replication doubles the error count.

**Common mistake:** information flows, not matter; claiming RNA → DNA never happens (retroviruses); saying protein → DNA/RNA occurs.

---

#### `bio2-q-central-dogma-3` — the three steps of the central dogma

**Question archetype:** Explain replication, transcription and translation mechanism-first: enzyme, building blocks, number of phases, direction of synthesis; what makes copying possible; why one strand is discontinuous; why protein → nucleic acid information flow is impossible; why retroviral RNA → DNA does not break the dogma.

**Generalized procedure (mechanism chain):**
1. Name the molecules and direction of flow first (DNA → RNA → protein).
2. Give the mechanism as a short causal chain: input → event → output.
3. Quote anchors: 64 codons, 3 stops, 20 amino acids, 3 frames per strand / 6 for dsDNA.
4. For "why" questions, say what goes wrong without it.
5. Distinguish DNA vs RNA chemistry (sugar, T/U, strandedness, stability).
6. Complementarity: either strand templates the other; H-bond count sets pair stability (A=T: 2 H-bonds; G≡C: 3 H-bonds).

**Formula(s):** none — mechanism explanation.

**Calculator:** HAND CALCULATION — mechanism explanation.

**Verification habit:** state 5′→3′ synthesis for all three steps; name DNA polymerase / RNA polymerase / ribosome correctly; confirm antiparallel templates force one discontinuous strand (Okazaki fragments).

**Common mistake:** memorizing the chain without the numbers (4 dNTPs, 4 NTPs, three phases each, 5′→3′); confusing coding strand with template strand.

---

#### `bio2-q-central-dogma-4` — chance ORFs in a bacterial genome

**Question archetype:** A genome of L base pairs is searched on both strands. Given P(stop) = 3/64 and P(ATG) = 1/64: (a) probability a position starts an ORF of n amino acids? (b) expected such ORFs in the genome? (c) repeat for a longer protein and explain collapse.

**Generalized procedure:**
1. Build P(n) from three factors: start (1/64), internal codons non-stop $((61/64)^{n-1})$, terminating stop (3/64). The stop is not counted as a residue, so the exponent is n−1.
2. Candidate start positions: $2 \times L_{\text{genome}}$ (both strands), then ×3 only if counting all three frames per strand as separate starts (state the factor used).
3. Expected count: $E = N_{\text{pos}} \times P(n)$.
4. For a longer protein, re-evaluate with new n; each extra residue multiplies P by 61/64.
5. Threshold length: solve $E < 1$ for n; check neighbours by direct substitution.

**Formula(s):** `bio2-f-reading-frames-orfs-orf-probability` ($P(n)$, $E=2L_{\text{genome}}P(n)$); reused here for central-dogma context.

**Calculator:** `orf-finder-chance` verifies P(n) and E(n) for any n.

**Verification habit:** recompute $(61/64)^{n-1}$; confirm exponent n−1 not n; confirm factor of 2 for both strands.

**Common mistake:** counting the stop codon as a residue (40 residues need 1 start + 39 non-stop + 1 stop); counting positions in base pairs instead of codons on both strands.

**Worked-example walkthrough — `bio2-e-central-dogma-1` (transcription/translation mechanism).**
Given a short DNA template strand, produce the mRNA and amino-acid chain:
- Step 1: transcribe 5′→3′, replacing T with U on the RNA side (complementary base pairing).
- Step 2: read the mRNA in triplets from the start codon AUG.
- Step 3: look up each codon in the genetic code table; stop at the first in-frame stop (UAA/UAG/UGA).
- Step 4: report the peptide chain; the stop codon adds no residue.

**Verification habit:** back-translate the peptide to check each codon maps to the intended amino acid; confirm the stop terminates translation and is not counted as a residue.

**Worked-example walkthrough — `bio2-e-central-dogma-2` (DNA vs RNA chemistry, archive vs messenger).**
Contrast the two pools by half-life, error rate, sugar and base: DNA = deoxyribose, T, duplex, long half-life, low error; RNA = ribose, U, single-stranded, short half-life, higher error. DNA is the archive; RNA is the messenger.

**Worked-example walkthrough — `bio2-e-central-dogma-3` (comparison of information storage, DNA vs SSD).**
Bring both quantities into one unit (bits per gram, GB per cubic metre). DNA density beats an SSD by ~6 orders of magnitude per volume.

---

### 3.2 Topic: genetic code (4 practice questions)

#### `bio2-q-genetic-code-1` — code length, sense/stop codons, average degeneracy, surplus synonyms

**Question archetype:** The standard code reads RNA three bases at a time and must name 20 amino acids plus one stop (21 meanings). (a) Show 2 bases per codon cannot work but 3 can; state codon counts. (b) How many of 64 codons are sense vs stop? Name stops. (c) Average codons per amino acid; extremes? (d) 64 codons but 21 meanings: how many surplus synonyms and what fraction?

**Generalized procedure:**
1. Meanings to carry: $N_{\text{aa}} = 20 + 1 = 21$.
2. Test codon lengths: $4^1=4$, $4^2=16<21$, $4^3=64\ge21$ → $k_{\min}=3$, giving 64 codons.
3. Split into sense/stop: $N_{\text{sense}} = 64 - 3 = 61$; stops UAA, UAG, UGA.
4. Average codons per amino acid: $\bar{g} = 61/20 = 3.05$; extremes: Met/Trp = 1, Leu/Ser/Arg = 6.
5. Surplus synonyms: $N_{\text{syn}} = 64 - 21 = 43$; fraction $43/64 = 67\%$.

**Formula(s):** `bio2-f-genetic-code-codon-space` ($N_{\text{codons}}=A^k$, $k_{\min}=\lceil\log_A N_{aa}\rceil$).

**Calculator:** `seqspace-codon` verifies $4^k \ge N$ for minimal codon length and codon-space arithmetic.

**Verification habit:** $64 = 61 + 3$; $61/20 = 3.05$; $43/64 \approx 67\%$.

**Common mistake:** the typo "$4^3 = 16$ amino acids" — $4^3 = 64$ codons, 61 sense; confusing $64/21$ with $61/20$ (both near 3 — state which numerator you used).

---

#### `bio2-q-genetic-code-2` — degeneracy vs unambiguity, third-base silence, split families, AUG dual role

**Question archetype:** Explain (a) degenerate but unambiguous, where degeneracy sits; (b) why third-base change is usually silent and what it buys; (c) how Leu/Ser/Arg break the pattern; (d) how AUG is start and only Met codon without ambiguity. State counts.

**Generalized procedure:**
1. Degenerate: 61 sense codons for 20 amino acids (~3.05 each); unambiguous: 1 codon → 1 meaning.
2. Degeneracy location: for 17 of 20 amino acids the family is one block varying only in third base.
3. Split exceptions: Leu (CUN + UUR), Ser (UCN + AGY), Arg (CGN + AGR), each two blocks, 6 codons; third-base change can alter amino acid there (UUA→UUU = Phe).
4. AUG: start is set by ribosome start position and context, not by the code, so AUG keeps one meaning; code stays unambiguous. Price: 64 slots for 21 meanings (43 surplus).

**Formula(s):** none — table lookup and explanation; codon-space context.

**Calculator:** none — table lookup.

**Verification habit:** give exact counts (17 one-block families; Leu/Ser/Arg = 6 codons each; AUG = 1 codon).

**Common mistake:** degenerate does not mean ambiguous (many codes per amino acid, never one code with two meanings); third-base change silent only inside one-block families.

---

#### `bio2-q-genetic-code-3` — encoding a peptide, counting DNA sequences, sequence-space fraction

**Question archetype:** A peptide tag (one-letter sequence) is followed by a stop. (a) Write one DNA sequence (T not U) encoding tag + stop. (b) How many distinct DNA sequences encode the tag, all 3 stop codons counted? (c) How many if stop fixed as TAA? (d) Construct length L nucleotides: bits per construct, bits for peptide, fraction of $4^L$ translating to tag, random 24-mers for one expected hit.

**Generalized procedure:**
1. Read each residue off DNA codon table (T in place of U) and add a stop codon.
2. Count codons per residue: e.g. Trp 1, Thr 4, His 2, Tyr 2, Glu 2, Lys 2, Leu 6, stop 3.
3. Multiply independent residue choices: $N_{\text{pep}} = \prod g_i$.
4. Add stop factor ×3, or drop if stop prescribed.
5. Convert to bits: 2 bits/nt for DNA; $\log_2(20) = 4.32$ bits/residue for peptide.
6. Tag's share of $4^L$ space: $f = N_{\text{DNA}} / 4^L$; library size for one expected hit = $1/f$.

**Formula(s):** `bio2-f-genetic-code-synonymous-sequences` ($N_{\text{DNA}}=\prod g_i$, stop factor $g_{\text{stop}}=3$).

**Calculator:** `seqspace-codon` verifies per-residue codon counts, product for total encodings, sequence-space fraction.

**Verification habit:** re-multiply; confirm stop factor ×3 applied (or ×1 if fixed); confirm RNA U → DNA T only in notation.

**Common mistake:** forgetting stop factor 3 (under-counts 3×); using 4 codons per residue as if non-degenerate; writing RNA letters in a DNA answer.

---

#### `bio2-q-genetic-code-4` — DNA vs peptide space ratio, failure modes, average vs extreme library size

**Question archetype:** Random library of L-nt constructs read as codons + stop. Given DNA space, peptide space, fraction translating to full peptide: (a) why DNA space larger than peptide space, split into redundancy vs stop slot? (b) where do failing constructs go (internal stop vs no terminal stop)? (c) average constructs per peptide; rarest peptide and library size for one appearance?

**Generalized procedure:**
1. Ratio spaces: $4^L / 20^{L/3}$; split per residue slot ($64/20$ triplets per residue) and stop slot (factor 64).
2. Fraction giving complete peptide: $(61/64)^{L/3} \times 3/64$.
3. Split failures: internal stop truncates; sense codon in terminal slot = no termination.
4. Average constructs per peptide: $(61/20)^{L/3} \times 3$.
5. Extreme: fewest-codon peptide (e.g. nine Trp = 1 combination × 3 stops = 3 constructs); library = $4^L/3$.

**Formula(s):** `bio2-f-genetic-code-sequence-space` ($N=A^n$); `bio2-f-genetic-code-codon-space`.

**Calculator:** `seqspace-codon` for space-ratio and per-peptide construct counts.

**Verification habit:** compare DNA and protein spaces at equivalent length (9-residue peptide needs 30 nt, not 9); confirm stop not a 20th meaning in peptide space.

**Common mistake:** comparing spaces at same length; counting stop as 20th meaning; average hides long tail — rarest peptide may need $10^{17}$ constructs.

**Worked-example walkthrough — `bio2-e-genetic-code-1` (encode a peptide; count synonymous encodings).**
Given peptide Met-Leu-Ser-Stop:
- Step 1: synonymous codons (Met 1, Leu 6, Ser 6).
- Step 2: multiply: $1 \times 6 \times 6 = 36$ distinct DNA encodings.
- Step 3: append stop (3 choices) if full ORF requested: $36 \times 3 = 108$.
- Step 4: nucleotide length: 4 codons × 3 nt = 12 nt.

**Worked-example walkthrough — `bio2-e-genetic-code-2` (sequence space; minimal codon length).**
Given peptide length L, compute DNA space $4^{3L}$ vs protein space $20^L$; compare at equal length. Minimal codon length: solve $2^k \ge 20 \to k = 5$ ($2^4 = 16 < 20$, so k = 4 fails — use $32 \ge 20$).

**Worked-example walkthrough — `bio2-e-genetic-code-3` (degeneracy and redundancy across the code).**
Compare one-block families (17 amino acids) with split families (Leu, Ser, Arg at 6 codons each); quantify redundancy as surplus synonyms / total codons.

---

### 3.3 Topic: reading frames and open reading frames (4 practice questions)

#### `bio2-q-reading-frames-orfs-1` — codon counting per frame, six frames, ORF start-to-stop

**Question archetype:** A single-stranded DNA molecule of L nt written 5′→3′. (a)–(c) complete codons and leftovers per frame; how many frames for dsDNA and why. (d) ORF from ATG at position i to first in-frame stop at position j: aa count, nt occupied including stop, positions, forward frame.

**Generalized procedure:**
1. Split each frame into triplets; frame 1 uses all bases, frame 2 skips base 1, frame 3 skips bases 1–2. Compute complete codons and leftovers per frame.
2. dsDNA: genes on either strand, each strand read in three triplet offsets → 6 frames; reverse strand read as reverse complement 5′→3′.
3. Start and stop same frame: positions differ by whole codons, $(j-i)/3$ amino acids. Stop not translated → no amino acid.
4. ORF length including stop: $3(n+1)$ nt; end position $= i + 3(n+1) - 1$.
5. Frame from start offset: $\text{frame} = (i-1) \bmod 3 + 1$.

**Formula(s):** `bio2-f-reading-frames-orfs-orf-length-and-frames` ($n=(j-i)/3$, $L_{\text{ORF}}=3(n+1)$, $N_{\text{frames}}=6$).

**Calculator:** none required — hand calculation; `orf-finder-chance` can cross-check ORF length maths.

**Verification habit:** nt = 3 × aa + 3; confirm $j-i$ divisible by 3; confirm trailing ATG without stop is not an ORF.

**Common mistake:** double-counting the stop (87 nt give 28 residues, not 29); using full length for all three frames (frames 2 and 3 each lose a codon to offset).

---

#### `bio2-q-reading-frames-orfs-2` — chance ORF probability, genome-wide expected count, threshold interpretation

**Question archetype:** Genome L bp as random DNA, standard code, both strands searched, no introns/edges. (a) P(position starts ORF of n aa)? (b) expected such ORFs? (c) repeat for longer n; (d) which length could call a gene from ORF alone?

**Generalized procedure:**
1. Build P(n): start (1/64), next n−1 non-stop $((61/64)^{n-1})$, then stop (3/64). Exponent n−1 because stop not translated.
2. Evaluate $(61/64)^{n-1}$, multiply by $(1/64)(3/64) = 7.324 \times 10^{-4}$.
3. Candidate start positions: $2 \times L_{\text{genome}}$ (both strands), one per base pair.
4. Expected count: $E(n) = 2 L_{\text{genome}} P(n)$.
5. Interpret: each extra residue multiplies P by 0.953; E decays geometrically. Threshold where $E < 1$ marks gene-like ORFs.

**Formula(s):** `bio2-f-reading-frames-orfs-orf-probability`.

**Calculator:** `orf-finder-chance` verifies P(n) and E(n) for any n; confirms threshold.

**Verification habit:** recompute $(61/64)^{n-1}$; confirm exponent n−1 not n; confirm 61/64 (not 3/64) for internal codons; confirm factor of 2 for strands.

**Common mistake:** exponent n instead of n−1; using 3/64 for internal codons; forgetting factor of 2 (halves genome count).

---

#### `bio2-q-reading-frames-orfs-3` — derive P(n), derive E(n), threshold length, invert for genome size

**Question archetype:** Genome L bp random DNA. (a) derive P(n), state why exponent n−1 and why factors multiply. (b) derive E(n), state factor of 2 origin. (c) smallest ORF length with $E < 1$ (aa and nt including stop). (d) smallest genome length for one chance ORF of 90 aa; how many chance ORFs of 90 aa in given genome?

**Generalized procedure:**
1. ORF conditions: codon 1 = ATG; codons 2..n (n−1 of them) non-stop; codon n+1 = stop. Independent codons → product $P(n) = P(\text{ATG}) P(\text{non-stop})^{n-1} P(\text{stop})$. Stop not translated → outside n residues, n−1 internal codons.
2. Rewrite: $P(n) = 7.324 \times 10^{-4} (61/64)^{n-1}$; per-residue decay 0.953125; $\ln(61/64) = -0.048009$.
3. Expected count: $E(n) = 2 L_{\text{genome}} P(n)$; factor of 2 = two strands.
4. Threshold: solve $E(n) < 1$, i.e. $P(n) < 1/(2L_{\text{genome}})$, by logarithms: $n_{\min} = 1 + \ln(P \cdot 64^2/3) / \ln(61/64)$. Round up; check neighbours by direct substitution.
5. ORF length in nt: $3(n_{\min}+1)$ including stop.
6. Invert for genome length: $L_{\text{genome}} = 1/(2 P(n))$; evaluate E for given genome.

**Formula(s):** `bio2-f-reading-frames-orfs-orf-probability`.

**Calculator:** `orf-finder-chance` verifies P(n), E(n), threshold length, inversion.

**Verification habit:** check neighbours around threshold (186 vs 187 aa); confirm E counts start positions × strands, never × ORF length.

**Common mistake:** rounding threshold down (still E > 1); treating E as ORF count in genome rather than start positions.

---

#### `bio2-q-reading-frames-orfs-4` — observed vs expected ORFs, interpretation, mechanism, ORF as candidate gene

**Question archetype:** ORF-finder on genome L bp reports ORFs of lengths 45, 120, 240 aa with observed counts. Use chance model. (a) expected chance ORFs each length? (b) consistent with chance or needs explanation? (c) mechanism why short ORF easy, long essentially never? (d) why ORF only candidate gene; two further observations?

**Generalized procedure:**
1. Convert per-position probability to per-genome count: $2 \times L_{\text{genome}}$ candidate starts × P(45), P(120), P(240).
2. Compare observed vs expected: ≈ → chance accounts for it; ≫ → demands explanation (real genes).
3. Mechanism: stop probability 3/64 = 0.047 → stop-free run from random start averages $1/(3/64) = 21$ codons; ATG rare (1/64); each extra residue multiplies by 0.953 → expected chance ORFs fall geometrically.
4. Threshold where chance runs out: E < 1 at ~179 aa in this genome → 240 aa ORF impossible by chance, 45 aa routine.
5. ORF as candidate gene: stop-free stretch beginning with ATG in one of six frames says nothing about transcription/translation; confirmation needs transcript evidence (RNA-seq) plus promoter and ribosome-binding site upstream of ATG, or direct protein detection (mass spectrometry).

**Formula(s):** `bio2-f-reading-frames-orfs-orf-probability`.

**Calculator:** `orf-finder-chance` verifies all three E(n) values; reference for "expected by chance".

**Verification habit:** don't judge ORF by length alone (11 ORFs of 120 aa look impressive but are fewer than ~17 expected by chance); confirm factor of 2 for strands.

**Common mistake:** length-alone judgment; forgetting factor of 2 for two strands.

**Worked-example walkthrough — `bio2-e-reading-frames-orfs-1` (find ORFs in a printed sequence).**
Given a printed block:
- Step 1: write three forward frames and three reverse-complement frames.
- Step 2: locate ATG starts; read triplets until TAA/TAG/TGA.
- Step 3: record longest forward ORF and shorter forward ORFs; note reverse-complement ORF; trailing ATG without stop is not an ORF.
- Step 4: report longest ORF and its frame.

**Verification habit:** nt = 3 × aa + 3; confirm last forward ATG has no downstream stop so not an ORF.

**Worked-example walkthrough — `bio2-e-reading-frames-orfs-2` (chance ORF probability applied to a genome).**
Given genome length L and target n, compute P(n) and $E = 2 \cdot L \cdot P(n)$; check whether $E < 1$.

**Worked-example walkthrough — `bio2-e-reading-frames-orfs-3` (printed-sequence ORF search across all six frames).**
Scan printed block in all six frames; report longest ORF, frame, whether any ATG lacks a stop.

---

### 3.4 Topic: information content of a cell: genome to metabolome (4 practice questions)

#### `bio2-q-information-content-of-cell-1` — four-layer bit budget of a soil bacterium

**Question archetype:** Genome N_bp; mRNA species count, length, max copies; protein species count, length, max copies; metabolite species count, max copies. Using 2 bits/bp, 5 bits/aa, $\lceil\log_2 N\rceil$ copy field, 8 bits/byte: bytes per layer, total, DNA vs rest of cell?

**Generalized procedure:**
1. Fix field widths: $b_{\text{bp}} = 2$; $b_{\text{aa}} = 5$; $b_{\text{copy}} = \lceil\log_2 N\rceil$ per max copy number; $b_{\text{id}} = \lceil\log_2\text{species}\rceil$.
2. Genome: one species, 2 bits/bp, no copy field. $I_{\text{genome}} = N_{\text{bp}} \times 2$ bits → ÷8 bytes.
3. Transcriptome: per species (nt × 2 + copy field); sum over species.
4. Proteome: per species (aa × 5 + copy field); sum over species.
5. Metabolome: per species (id bits + copy bits); sum; no sequence term.
6. Sum bits, convert once, compare DNA share vs rest of cell.

**Formula(s):** `bio2-f-information-content-of-cell-layer-bits`.

**Calculator:** `cell-information-budget` verifies every layer's bits and bytes.

**Verification habit:** back-substitute bytes per layer and re-add; metabolome ~4 orders of magnitude below genome; $\lceil\log_2 20\rceil = 5$ not 4.

**Common mistake:** writing down every molecule instead of every species (one copy-number integer per species); counting complementary strand twice.

---

#### `bio2-q-information-content-of-cell-2` — bits, bytes, density per volume and per mass, SSD comparison

**Question archetype:** Chromosome N_bp, cell volume, mass, DNA fraction. (a) bits and bytes? (b) GB per cubic metre if DNA fills cell? (c) bits per gram of DNA; ratio to chart density? (d) SSD capacity/size → GB per cubic metre; factor DNA beats SSD per volume?

**Generalized procedure:**
1. Bytes: $I = N_{\text{bp}} \times 2$ bits → ÷8.
2. Volume $1\ \mu\text{m}^3 = 10^{-18}\ \text{m}^3$; bytes/m³ and GB/m³.
3. Per mass: only DNA's own mass counts (DNA fraction of cell mass); check mass needed at chart density.
4. SSD: capacity ÷ whole-device volume; take ratio.

**Formula(s):** `bio2-f-information-content-of-cell-dna-density` (density); 8 bits/byte rule.

**Calculator:** `cell-information-budget` verifies bits/bytes; density divisions by hand.

**Verification habit:** $1\ \mu\text{m}^3 = 10^{-18}\ \text{m}^3$ ($10^{-15}$ is litres); 1 GB = $10^9$ bytes; per-mass uses DNA mass not cell mass.

**Common mistake:** µm³ → m³ vs litres confusion; using cell mass instead of DNA mass for per-gram figure.

---

#### `bio2-q-information-content-of-cell-3` — human cell layers, interpretation, bacterium comparison

**Question archetype:** Human cell diploid DNA N_bp; protein species, length, max copies; metabolite species, max copies. (a) bits for DNA, proteome, metabolome; which holds most and factor? (b) mechanism: why most-molecule layer costs fewest bits; why proteome (compressed genome copy) costs small fraction of DNA? (c) bacterium vs human: what does it tell about DNA vs rest of cell? (d) three things a full description needs that budget ignores?

**Generalized procedure:**
1. DNA layer: 2 bits per base pair for whole diploid content.
2. Proteome: sequence + $\lceil\log_2 N\rceil$ copy number per species. Metabolome: identifier + copy number, no sequence.
3. Compare layers; state which holds most and factor.
4. Mechanism: metabolome molecules numerous but summarised; proteome bits almost all sequence.
5. Bacterium vs human: coding fraction, not genome size, decides DNA vs rest.

**Formula(s):** `bio2-f-information-content-of-cell-layer-bits`; `bio2-f-information-content-of-cell-copy-number-concentration` (concentration context).

**Calculator:** `cell-information-budget` verifies all three layers; interpretation by hand.

**Verification habit:** metabolome ~4 orders below genome; confirm $\lceil\log_2 20\rceil = 5$ not 4.

**Common mistake:** equating information with abundance (most-molecule layer = fewest bits); genome size alone never answers DNA vs rest.

---

#### `bio2-q-information-content-of-cell-4` — why each counting rule holds

**Question archetype:** Explain using counting rules and numbers: (a) base pair 2 bits, complementary strand adds nothing; (b) amino acid 5 bits though $\log_2 20 = 4.32$; (c) copy number up to N costs $\lceil\log_2 N\rceil$ bits regardless of molecule count; (d) 100 common small species, copies 100–10⁶, cost only 2700 bits total vs genome.

**Generalized procedure:**
1. Base pair: four states → $\log_2 4 = 2$ bits; Watson-Crick pairing makes second strand deterministic function of first → no double-count.
2. Amino acid: field must hold 20 values, integer bits → round up to 5 ($2^4=16<20\le32=2^5$).
3. Copy field: sized by largest representable count, not molecule count (19 bits for N=300000).
4. E. coli metabolome: 100 species × (7-bit id + 20-bit copy) = 2700 bits; compare with genome ($4.6\times10^6$ bp × 2 bits).

**Formula(s):** none — rule justification; `cell-information-budget` can cross-check genome number.

**Calculator:** HAND CALCULATION — explanation of rules.

**Verification habit:** attach a rule to every number — bits per symbol, integer fields rounded up, one copy-number integer per species, complementary strand adds nothing.

**Common mistake:** missing that bits are integers (round up, not nearest); counting molecules instead of species.

**Worked-example walkthrough — `bio2-e-information-content-of-cell-1` (layer-by-layer bit budget of P. aeruginosa).**
Genome 5.0 Mbp; 2500 mRNA × 900 nt max 4 copies; 1900 protein × 350 aa max $5\times10^5$ copies; 250 metabolite max $2\times10^6$ copies:
- Step 1: fields — $b_{\text{bp}}=2$; $b_{\text{aa}}=5$; $b_{\text{mRNA\_copy}}=\lceil\log_2 4\rceil=2$; $b_{\text{prot\_copy}}=\lceil\log_2 5\times10^5\rceil=19$; $b_{\text{met\_id}}=\lceil\log_2 250\rceil=8$; $b_{\text{met\_copy}}=\lceil\log_2 2\times10^6\rceil=21$.
- Step 2: genome $5.0\times10^6\times2=1.0\times10^7$ bits = 1.25 MB.
- Step 3: transcriptome $2500\times(900\times2+2)=4.505\times10^6$ bits = 0.563 MB.
- Step 4: proteome $1900\times(350\times5+19)=3.361\times10^6$ bits = 0.420 MB.
- Step 5: metabolome $250\times(8+21)=7.25\times10^3$ bits ≈ 0.91 kB.
- Step 6: total ≈ 2.23 MB; DNA share $\approx 56\%$.

**Worked-example walkthrough — `bio2-e-information-content-of-cell-2` (density per volume and per mass; SSD comparison).**
Compute GB/m³ for DNA vs SSD; bits per gram of DNA; ratio to chart density.

**Worked-example walkthrough — `bio2-e-information-content-of-cell-3` (human cell vs bacterium; interpretation).**
Compare three layers; state mechanism of why metabolome is cheap per molecule.

**Worked-example walkthrough — `bio2-e-information-content-of-cell-4` (rule-by-rule justification).**
Walk through each of the four rules with numbers attached.

---

### 3.5 Topic: PCR and DNA sequencing (4 practice questions)

#### `bio2-q-pcr-sequencing-1` — PCR copy number after n cycles

**Question archetype:** Given N₀, E, n → amplicon copies Nₙ. Ideal case E=1 doubles each cycle.

**Generalized procedure:**
1. Growth factor per cycle = (1+E).
2. $N_n = N_0(1+E)^n$.
3. Compute power; multiply by N₀. Ideal E=1: $N_n = N_0 2^n$.

**Formula(s):** `bio2-f-pcr-sequencing-amplification` ($N_n=N_0(1+E)^n$; ideal $N_0 2^n$).

**Calculator:** `pcr-amplification` — inputs N₀, E (or ideal), n, target N.

**Verification habit:** cross-check with logs: $\ln(1+E)\times n$ then exponentiate; confirm E=1 gives doubling.

**Common mistake:** linear instead of exponential ($N_0 \times n \times 2$); using $2^n$ when E<1.

---

#### `bio2-q-pcr-sequencing-2` — cycles needed for target copy number

**Question archetype:** Given N₀, target N_t, E → cycles n rounded up.

**Generalized procedure:**
1. $n = \ln(N_t/N_0) / \ln(1+E)$.
2. Round UP to whole cycle (fractional cycles can't run; threshold is a minimum).
3. Verify: $N_0(1+E)^{\lceil n\rceil} \ge N_t$ and previous cycle $< N_t$.

**Formula(s):** `bio2-f-pcr-sequencing-cycles-for-target`.

**Calculator:** `pcr-amplification` — inputs N₀, N_t, E, target n.

**Verification habit:** plug rounded-up n back into $N_n=N_0(1+E)^n$ to confirm target reached.

**Common mistake:** rounding down (target not reached); log base mismatch (keep both logs same base).

---

#### `bio2-q-pcr-sequencing-3` — amplicon concentration

**Question archetype:** Given molecule count and reaction volume → concentration. Divide count by volume exactly once.

**Generalized procedure:**
1. Convert volume to litres (or fL → nM shortcut).
2. Molarity $c = N / (N_A V)$; or shortcut $c(\text{nM}) = N \times 10^{24} / (N_A \times V_{\text{fL}})$; 1 copy/fL ≈ 1.66 nM.
3. Molecule count ÷ volume once.

**Formula(s):** `bio2-f-information-content-of-cell-copy-number-concentration` (concentration, reusable); PCR copy count from amplification formula.

**Calculator:** `transcript-concentration` context; copy count from `pcr-amplification` then HAND CALCULATION division.

**Verification habit:** molecules/µL vs molarity — keep units straight; confirm one volume division only.

**Common mistake:** dividing by volume twice; mixing µL and L without conversion.

---

#### `bio2-q-pcr-sequencing-4` — sequencing coverage, reads, data volume

**Question archetype:** Genome G, coverage C, read length L, bits/base b → bases B, reads R, GB.

**Generalized procedure:**
1. Bases to read: $B = C \times G$.
2. Reads: $R = B / L$.
3. Data volume: $V = B \times b / (8 \times 10^9)$ GB.
4. Sanity: 30× human genome ≈ 22.5 GB at 2 bits/base.

**Formula(s):** `bio2-f-pcr-sequencing-coverage` ($C=B/G$, $R=B/L$, $V=B\times b/(8\times10^9)$).

**Calculator:** HAND CALCULATION using coverage formula (simple arithmetic; `pcr-amplification` not applicable).

**Verification habit:** $B = C \times G$ (multiply, don't divide); bits÷8→bytes→GB; haploid genome size (3×10⁹ bp) not diploid.

**Common mistake:** $G \div C$ instead of $C \times G$; forgetting bits→bytes (÷8); diploid genome size.

---

### 3.6 Topic: chromatin, DNA compaction and epigenetics (4 practice questions)

#### `bio2-q-chromatin-epigenetics-1` — compaction mechanism

**Question archetype:** Explain how DNA is compacted and why histones matter; euchromatin vs heterochromatin; epigenetic marks without sequence change.

**Generalized procedure:**
1. DNA negatively charged polyelectrolyte; histones positively charged.
2. DNA wraps histone octamers → nucleosomes (beads-on-a-string).
3. Nucleosomes fold into higher-order chromatin (30 nm fibre, loops, scaffolds).
4. Euchromatin = loose, accessible, expressed. Heterochromatin = tight, condensed, silenced.
5. Epigenetic marks (methylation, acetylation) switch expression without changing sequence.

**Formula(s):** none — mechanism.

**Calculator:** HAND CALCULATION / conceptual; simulation `dna-compaction` for visualization only.

**Verification habit:** name one mark and usual effect (methylation → repression; acetylation → activation); distinguish accessible vs silent.

**Common mistake:** claiming epigenetics changes sequence; reversing euchromatin/heterochromatin activity.

---

#### `bio2-q-chromatin-epigenetics-2` — compaction ratio

**Question archetype:** DNA length L and nucleus diameter d → compaction ratio C.

**Generalized procedure:**
1. $C = L_{\text{DNA}} / d_{\text{nucleus}}$ (DNA length ÷ container diameter).
2. Consistent units before dividing.
3. Report ratio; interpret as DNA lengths fitting across nucleus.

**Formula(s):** `bio2-f-chromatin-epigenetics-compaction-ratio`.

**Calculator:** HAND CALCULATION — simple division; no dedicated calculator.

**Verification habit:** confirm units match before dividing.

**Common mistake:** mixing bp and µm without conversion.

---

#### `bio2-q-chromatin-epigenetics-3` — density gain (cube law)

**Question archetype:** Cell diameter and nucleus diameter → density gain F.

**Generalized procedure:**
1. Diameter ratio $d_{\text{cell}}/d_{\text{nucleus}}$.
2. Density gain $F = (d_{\text{cell}}/d_{\text{nucleus}})^3$ — cube because volume scales as d³.
3. Example: 50 µm cell, 10 µm nucleus → ratio 5 → gain 125×.

**Formula(s):** `bio2-f-chromatin-epigenetics-density-gain` ($F=(d_{\text{cell}}/d_{\text{nucleus}})^3$).

**Calculator:** HAND CALCULATION — cube the ratio; no dedicated calculator.

**Verification habit:** cross-check with volumes $V=\pi d^3/6$ ratio.

**Common mistake:** using linear ratio (5) instead of cubed (125); volume is cubic.

---

#### `bio2-q-chromatin-epigenetics-4` — euchromatin vs heterochromatin + epigenetics

**Question archetype:** Compare euchromatin and heterochromatin; name an epigenetic mark and effect; example.

**Generalized procedure:**
1. Euchromatin: decondensed, accessible, active, gene-rich.
2. Heterochromatin: condensed, inaccessible, silenced, repeat-rich.
3. Epigenetics: heritable expression change without sequence change; marks = DNA methylation (usually repressive), histone acetylation (usually active).
4. Example: X-inactivation, imprinting, position-effect variegation.

**Formula(s):** none — comparison/mechanism.

**Calculator:** HAND CALCULATION / conceptual.

**Verification habit:** one concrete epigenetic example; methylation vs acetylation effects correct.

**Common mistake:** saying epigenetics alters DNA sequence; claiming all heterochromatin always silent (facultative can switch).

---

### 3.7 Topic: gene regulation — lac operon and regulons (4 practice questions)

#### `bio2-q-gene-regulation-1` — lac operon truth table

**Question archetype:** Given lactose L and glucose G levels → lac output Off/Low/High.

**Generalized procedure:**
1. Repressor arm = 1 iff L > 0 (allolactose releases repressor from operator).
2. Activator arm = 1 iff G = 0 (cAMP–CRP occupies CAP site when glucose absent).
3. Output: $\mathbf{1}_{\text{High}} = \mathbf{1}_{L>0} \cdot \mathbf{1}_{G=0}$ (AND gate).
4. Truth table: L=0 → Off; L>0,G>0 → Low; L>0,G=0 → High; L=0,G=0 → Off.

**Formula(s):** `bio2-f-gene-regulation-lac-operon-and-gate` / `bio2-f-gene-regulation-lac-operon-output`.

**Calculator:** HAND CALCULATION / conceptual — truth table by hand; simulation `lac-operon-state` for visualization.

**Verification habit:** cross-check all four truth-table cells; confirm allolactose (not lactose) is inducer.

**Common mistake:** glucose presence activates (it represses via low cAMP); forgetting repressor arm (L=0 → Off regardless of glucose).

---

#### `bio2-q-gene-regulation-2` — medium switch (glucose 2 mM → 0 mM)

**Question archetype:** Explain output change when glucose removed with lactose present.

**Generalized procedure:**
1. Before: L>0, G>0 → repressor released but cAMP low → CAP empty → Low.
2. After: L>0, G=0 → repressor released AND cAMP high → CRP occupies CAP → High.
3. Mechanism: glucose removal raises cAMP; cAMP–CRP binds CAP; polymerase recruited.
4. Only activator arm changed; repressor arm stayed =1.

**Formula(s):** `bio2-f-gene-regulation-lac-operon-output`.

**Calculator:** HAND CALCULATION / conceptual.

**Verification habit:** confirm exactly one arm changed (activator); state cAMP–CRP→CAP→polymerase chain.

**Common mistake:** claiming repressor changed when only glucose changed.

---

#### `bio2-q-gene-regulation-3` — regulon vs operon

**Question archetype:** Contrast operon and regulon; fan-out reasoning.

**Generalized procedure:**
1. Operon: one promoter controls co-transcribed gene cluster (bacterial, lac example).
2. Regulon: one transcription factor controls many unrelated promoters (eukaryotic-scale analogue).
3. Fan-out: TF gene → mRNA → ribosome → TF protein → binds N target promoters; scale = TF molecules × promoters per TF.
4. Contrast table: operon = local cluster, one mRNA; regulon = dispersed genes, one TF.

**Formula(s):** none — conceptual comparison.

**Calculator:** HAND CALCULATION / conceptual.

**Verification habit:** distinguish regulon TF (one protein, many promoters) from operon (one promoter, many genes).

**Common mistake:** conflating regulon with operon; saying regulon transcribed as one mRNA.

---

#### `bio2-q-gene-regulation-4` — positive vs negative control

**Question archetype:** Define positive and negative control; place lac operon arms.

**Generalized procedure:**
1. Negative control: repressor blocks transcription; removing it (inducer) turns expression ON.
2. Positive control: activator promotes transcription; adding it (cAMP–CRP) turns expression UP.
3. Lac uses both: negative (LacI–operator) + positive (cAMP–CRP–CAP).
4. Label each arm and AND-gate outcome.

**Formula(s):** `bio2-f-gene-regulation-lac-operon-and-gate`.

**Calculator:** HAND CALCULATION / conceptual.

**Verification habit:** label each lac arm negative/positive correctly.

**Common mistake:** calling CRP a repressor (it's an activator); calling LacI an activator (it's a repressor).

---

### 3.8 Topic: DNA editing — CRISPR/Cas9 and restriction enzymes (4 practice questions)

#### `bio2-q-dna-editing-1` — CRISPR guide specificity in a genome

**Question archetype:** Guide length n_g, PAM length n_PAM, genome size G → expected off-target matches.

**Generalized procedure:**
1. Total specificity length $n_g + n_{\text{PAM}}$.
2. Match probability $p_{\text{match}} = 4^{-(n_g+n_{\text{PAM}})} = 2^{-2(n_g+n_{\text{PAM}})}$.
3. Expected matches $N_{\text{matches}} = G \times p_{\text{match}}$.
4. Example: n_g=20, n_PAM=3 → $p_{\text{match}}=4^{-23}\approx1.4\times10^{-14}$; G=3×10⁹ → $N_{\text{matches}}\approx4.2\times10^{-5}$ ≈ ~1 unique match in human genome.
5. Interpret: ≪1 specific; approaching or >1 → off-target risk.

**Formula(s):** `bio2-f-dna-editing-tools-crispr-guide-specificity`.

**Calculator:** `crispr-specificity` — inputs n_g, n_PAM, genome size, target matches.

**Verification habit:** confirm PAM included in exponent but not base-paired by guide; haploid vs diploid genome size as stated.

**Common mistake:** omitting PAM from exponent; counting PAM bases as guide base-pairs.

---

#### `bio2-q-dna-editing-2` — restriction-site frequency

**Question archetype:** Genome length N, recognition-site length n → expected sites.

**Generalized procedure:**
1. Probability random n-nt window is site: $(1/4)^n = 4^{-n}$.
2. Expected sites: $N_{\text{sites}} \approx N / 4^n$.
3. Compute; interpret frequency (6-cutter ≈ once per 4⁶=4096 bp).

**Formula(s):** `bio2-f-dna-editing-tools-restriction-site-frequency`.

**Calculator:** `crispr-specificity` context or HAND CALCULATION.

**Verification habit:** recompute 4ⁿ; confirm N is searchable length (genome minus edge effects ≈ N).

**Common mistake:** using 2ⁿ instead of 4ⁿ; edge-effect neglect.

---

#### `bio2-q-dna-editing-3` — PAM role and guide structure

**Question archetype:** Explain crRNA, tracrRNA, Cas9, PAM; what guide base-pairs with; where Cas9 cuts.

**Generalized procedure:**
1. crRNA base-pairs with target DNA (target recognition).
2. tracrRNA scaffolds Cas9 (often fused as sgRNA).
3. Cas9 = nuclease that cuts.
4. PAM: short motif adjacent to target (e.g. NGG), marks self vs non-self; NOT base-paired by guide but required for cutting.
5. Cut: double-strand break ~3 bp upstream of PAM.

**Formula(s):** `bio2-f-dna-editing-tools-crispr-guide-specificity` (PAM in exponent context).

**Calculator:** HAND CALCULATION / conceptual; simulation `recognition-specificity` for visualization.

**Verification habit:** explicitly state PAM required for cleavage but not base-paired by crRNA.

**Common mistake:** saying guide base-pairs with PAM (it doesn't); claiming PAM optional.

---

#### `bio2-q-dna-editing-4` — CRISPR applications and ethics

**Question archetype:** What is CRISPR/Cas9 used for; one therapy and one ethical concern.

**Generalized procedure:**
1. Mechanism: guide + Cas9 → targeted double-strand break → repair (NHEJ indels or HDR edit).
2. Applications: gene therapies (e.g. sickle-cell/β-thalassemia Casgevy), agriculture, research knockouts.
3. Ethical concern: germline/heritable edits (e.g. He Jiankui / CCR5-Δ32) — changes passed to descendants, consent, off-target risk.
4. Distinguish somatic (patient-only) vs germline (heritable) editing.

**Formula(s):** none — application/ethics.

**Calculator:** HAND CALCULATION / conceptual.

**Verification habit:** name one real application and one ethical issue; keep somatic vs germline distinct.

**Common mistake:** claiming CRISPR only research (approved therapies exist); missing heritability distinction.

---

### 3.9 Topic: translation, ribosome and kinetic proofreading (4 practice questions)

#### `bio2-q-translation-proofreading-1` — ribosome translation mechanism

**Question archetype:** Explain how ribosome builds polypeptide from mRNA.

**Generalized procedure:**
1. Molecules: mRNA template, ribosome factory, tRNA adaptor carrying amino acid, amino acids, polypeptide.
2. Ribosome reads mRNA codons 5′→3′; each codon matched by tRNA anticodon.
3. Peptidyl-transferase forms peptide bond; chain grows N→C terminus.
4. Stop codon → release factor → polypeptide released.
5. 20 amino acids in four chemical classes; mRNA vaccines use this machinery.

**Formula(s):** none — mechanism.

**Calculator:** HAND CALCULATION / conceptual; simulation `proofreading-fidelity` for visualization.

**Verification habit:** state 5′→3′ mRNA and N→C polypeptide; name peptide-bond step.

**Common mistake:** reading mRNA 3′→5′; saying ribosome makes DNA.

---

#### `bio2-q-translation-proofreading-2` — kinetic proofreading error rate

**Question archetype:** Given k_pep, k_off, k_cat, k_c → per-amino-acid error rate.

**Generalized procedure:**
1. First checkpoint error: $p_1 = k_{\text{off}}/k_{\text{pep}}$ (wrong tRNA escapes before peptide bond).
2. Second checkpoint error: $p_2 = k_c/k_{\text{cat}}$ (wrong aminoacyl group removed).
3. Wrong tRNA must pass both checkpoints: $P_{\text{err}} = p_1 \times p_2 = (k_{\text{off}}/k_{\text{pep}}) \times (k_c/k_{\text{cat}})$.
4. Commitment: $k_{\text{pep}} \gg k_{\text{off}}$ (committing step outruns escape).
5. Interpret: 1/P_err wrong residues per incorporation; extra specificity costs free energy (GTP hydrolysis).

**Formula(s):** `bio2-f-translation-proofreading-kinetic-error-rate`.

**Calculator:** HAND CALCULATION — product of two ratios; no dedicated calculator.

**Verification habit:** multiply (don't add) escape probabilities; confirm detachment points reactions 1 and 3.

**Common mistake:** adding escape probabilities instead of multiplying; claiming proofreading free (costs GTP/free energy).

---

#### `bio2-q-translation-proofreading-3` — Boltzmann (equilibrium) selectivity

**Question archetype:** Given ΔG → correct:incorrect ratio and error fraction.

**Generalized procedure:**
1. Selectivity: $P_{\text{correct}}/P_{\text{incorrect}} = e^{\Delta G/(k_BT)}$.
2. Error fraction: $P_{\text{err}} = 1/(1 + e^{\Delta G/(k_BT)})$.
3. At 298 K, $k_BT \approx 0.026$ eV. Example: ΔG=0.1 eV → ratio ≈ e³·⁸⁵ ≈ 47 → P_err ≈ 2%. Measured ΔG=0.0001 eV → ratio ≈ 1.004 → P_err ≈ 50%.
4. Conclude: equilibrium binding alone cannot explain ribosome specificity; kinetic/geometric selection needed.

**Formula(s):** `bio2-f-translation-proofreading-boltzmann-selectivity`.

**Calculator:** HAND CALCULATION — exponentials; no dedicated calculator.

**Verification habit:** recompute $e^{\Delta G/0.026}$; confirm ΔG=0.1 eV is hydrogen-bonding prediction and 0.0001 eV is measured (too small); ΔG=0.1 eV gives ratio > 1.

**Common mistake:** swapping the two ΔG values; presenting Boltzmann as the real mechanism (it fails); sign slip.

---

#### `bio2-q-translation-proofreading-4` — equilibrium vs kinetic specificity

**Question archetype:** Contrast equilibrium discrimination with kinetic proofreading; why low error isn't free.

**Generalized procedure:**
1. Equilibrium: one energy difference ΔG sets selectivity; limited (≈47:1 at 0.1 eV; ≈1:1 at 0.0001 eV).
2. Kinetic: two independent escape points (reactions 1 and 3) multiply error; high-energy intermediate from exergonic coupling (GTP hydrolysis, ε<0).
3. Each checkpoint multiplies discrimination; total error product.
4. Cost: low error rates require free energy input; not achievable by equilibrium alone.

**Formula(s):** `bio2-f-translation-proofreading-boltzmann-selectivity`; `bio2-f-translation-proofreading-kinetic-error-rate`.

**Calculator:** HAND CALCULATION / conceptual.

**Verification habit:** state two detachment points (reactions 1 and 3) and energy source (GTP hydrolysis).

**Common mistake:** saying kinetic proofreading needs no energy; confusing equilibrium ratio with kinetic product.

---

### 3.10 Topic: applied biotech — cell factories, GMOs, synthetic biology (3 practice questions)

#### `bio2-q-applied-biotech-1` — chance ORFs in an engineered genome

**Question archetype:** Reuse ORF machinery for engineered/synthetic genome.

**Generalized procedure:**
1. $P(n) = \frac{1}{64}(61/64)^{n-1}(3/64)$.
2. $E = 2 \cdot L_{\text{genome}} \cdot P(n)$ (both strands).
3. Interpret long ORFs as designed, not chance.

**Formula(s):** `bio2-f-applied-biotech-orf-probability` / `bio2-f-applied-biotech-chance-orfs-in-genome` (same ORF machinery).

**Calculator:** `orf-finder-chance` — inputs n, genome length, target E.

**Verification habit:** recompute E; confirm factor of 2 for both strands.

**Common mistake:** forgetting both strands; treating engineered genome as different physics (same ORF statistics).

---

#### `bio2-q-applied-biotech-2` — cell factory example

**Question archetype:** Name engineered microbe as industrial producer and product.

**Generalized procedure:**
1. Host (e.g. E. coli, yeast), product (e.g. insulin, enzyme), pathway engineered.
2. State engineering goal and one concrete example.
3. Distinguish from natural production.

**Formula(s):** none — application.

**Calculator:** HAND CALCULATION / conceptual.

**Verification habit:** name host, product, pathway clearly.

**Common mistake:** vague "bacteria make things" without host/product/pathway.

---

#### `bio2-q-applied-biotech-3` — GMO vs synthetic biology

**Question archetype:** Contrast GMO and synthetic biology.

**Generalized procedure:**
1. GMO: transgenic — foreign DNA inserted (e.g. golden rice, salt-tolerant crop).
2. Synthetic biology: pathway/genome-scale redesign (pathways or minimal genomes).
3. Contrast: GMO = one/few genes; synbio = pathways/genome-scale; both engineered.

**Formula(s):** none — comparison.

**Calculator:** HAND CALCULATION / conceptual.

**Verification habit:** one example per side; keep scale distinction clear.

**Common mistake:** saying synbio is just a GMO (scale/intent differ); missing pathway/genome-scale aspect.

---

### 3.11 Topic: biomolecular structures (0 practice questions)

**No practice questions exist** (`src/bio2/parts/practice-biomolecular-structures.json` does not exist; topic has 0 practice questions). Reference material (RNA nucleoside, DNA nucleoside, disaccharide, natural/non-natural amino acids) supporting central dogma, translation, genetic code. If examined: HAND CALCULATION / identification only — no calculator, no formula.

---

## 4. Worked problem workflows — by question type

Six question types appear in the exam. Each workflow is the generalized procedure to mirror.

### Workflow 1 — Plug-in calculation

**Applies to:** PCR copy number, information bits/bytes, ORF probability, CRISPR matches, concentration.

**Step-by-step:**
1. Identify formula from topic subsection (Section 3).
2. List every variable with units; convert units first (µm³→L = 10⁻¹⁵ L; nt vs aa; bp vs genome size).
3. Substitute; compute powers and products; keep scientific notation.
4. Round only at end; state units.
5. Sanity-check magnitude (PCR 30 ideal cycles ≈ 10⁹-fold; genome bits: human ≈ 6×10⁹ bits ≈ 750 MB).

**Traps:** unit conversion; round UP for cycles/threshold; $2^n$ only when E=1.

---

### Workflow 2 — Derive-then-evaluate

**Applies to:** ORF length from positions, information-content layer sums, density gain.

**Step-by-step:**
1. Write formula symbolically first ($n=(j-i)/3$, $L_{\text{ORF}}=3(n+1)$, $F=(d_c/d_n)^3$).
2. Verify preconditions (j−i divisible by 3; same units; diameter ratio cubed).
3. Substitute and compute.
4. State assumptions (stop included/excluded; both strands factor 2).

**Traps:** off-by-one on stop; linear vs cubed ratio; forgetting factor 2 for strands.

---

### Workflow 3 — Work on printed letters

**Applies to:** codon lookup, translation, ORF finding in printed sequence.

**Step-by-step:**
1. Transcribe DNA→RNA first if template given (T→U; complement).
2. Read 5′→3′ on mRNA; triplets from AUG.
3. Look up each codon; stop at first in-frame stop (not counted as residue).
4. ORFs: join printed lines; find every ATG; take longest; six frames for dsDNA.

**Traps:** 5′→3′ direction; DNA T vs RNA U; stop not an amino acid; line breaks.

---

### Workflow 4 — Order-of-magnitude estimate

**Applies to:** genome density, concentration, layer shares, metabolome vs genome.

**Step-by-step:**
1. Fix cost per symbol (2 bits/bp, 5 bits/aa, ⌈log₂ N⌉ copy field).
2. Compute dominant term; compare layers by orders of magnitude.
3. Convert bits→bytes (÷8) exactly once; scientific notation.
4. State "≈" and power of ten.

**Traps:** ÷8 once only; metabolome no sequence term; 1 copy/fL ≈ 1.66 nM anchor.

---

### Workflow 5 — Explain a mechanism

**Applies to:** central dogma, lac operon, PCR, proofreading, epigenetics, CRISPR.

**Step-by-step:**
1. Lead with named mechanism/process.
2. Chain cause → mechanism → consequence (three labelled steps).
3. One concrete example per side.
4. State assumptions; name exceptions (retroviruses, GTP cost).

**Traps:** overclaiming; missing exceptions; reversing activator/repressor roles.

---

### Workflow 6 — Compare two systems

**Applies to:** DNA vs protein space, euchromatin vs heterochromatin, genome vs SSD, GMO vs synbio.

**Step-by-step:**
1. Put both on same unit (bits, bytes, copies).
2. Compute ratio / orders of magnitude.
3. State which larger and by how much; one example per side.
4. Note deciding factor (alphabet 20 vs 4; volume cubic; sequence vs no sequence).

**Traps:** comparing by length only (alphabet matters); linear where cubic applies.

---

### 4.7 Worked-example walkthroughs — full step-by-step (all topics)

Each walkthrough below mirrors one source worked example end-to-end, showing every substitution and the verification habit to apply. Use these as templates: replace the numbers with your exam values and follow the same sequence.

#### Central dogma

**`bio2-e-central-dogma-1` — transcription/translation mechanism (given a DNA template strand, produce mRNA then peptide).**
- Step 1: transcribe 5′→3′, replacing T with U on the RNA side (complementary base pairing). Example: template 3′-TAC-5′ → mRNA 5′-AUG-3′.
- Step 2: read the mRNA in triplets from the start codon AUG (Met).
- Step 3: look up each codon in the genetic code table; emit one amino acid per sense codon.
- Step 4: stop at the first in-frame stop codon (UAA/UAG/UGA); the stop adds no residue. Report the peptide chain and its length in amino acids.
**Verification habit:** back-translate each amino acid to confirm at least one codon maps to it; confirm the final codon is an in-frame stop and was not counted as a residue.

**`bio2-e-central-dogma-2` — DNA vs RNA chemistry, archive vs messenger.**
- Step 1: compare sugar — DNA deoxyribose (no 2′-OH), RNA ribose (2′-OH present).
- Step 2: compare base — DNA uses T; RNA uses U (A pairs with T in DNA, A with U in RNA).
- Step 3: compare strandedness — DNA typically double-stranded duplex; RNA typically single-stranded.
- Step 4: compare half-life — DNA long (stable archive); RNA short (short-lived working copy).
- Step 5: assign roles — DNA stores genotype; RNA carries working information (mRNA, tRNA, rRNA) toward phenotype.
**Verification habit:** state exactly one difference per category; do not claim RNA is double-stranded or DNA uses U.

**`bio2-e-central-dogma-3` — comparison of information storage, DNA vs SSD.**
- Step 1: bring both quantities into one unit (bits per gram, GB per cubic metre).
- Step 2: compute DNA data density using 2 bits/bp and the DNA mass/volume.
- Step 3: compute SSD density using capacity ÷ device volume.
- Step 4: take the ratio; DNA beats SSD by ~6 orders of magnitude per volume.
**Verification habit:** confirm units match before dividing; confirm 1 GB = 10⁹ bytes.

#### Genetic code

**`bio2-e-genetic-code-1` — encode a peptide; count synonymous encodings.**
- Step 1: look up each residue's synonymous codons (Met 1, Leu 6, Ser 6).
- Step 2: multiply across residues: 1 × 6 × 6 = 36 distinct DNA encodings.
- Step 3: append one stop codon (3 choices) if the full ORF including termination is requested: 36 × 3 = 108.
- Step 4: state nucleotide length: 4 codons × 3 nt = 12 nt.
**Verification habit:** back-translate the peptide; confirm the stop terminates translation and is not counted as a residue; confirm RNA U → DNA T only in notation.

**`bio2-e-genetic-code-2` — sequence space; minimal codon length.**
- Step 1: given peptide length L, compute DNA space 4^(3L) vs protein space 20^L; compare at equal length.
- Step 2: minimal codon length: solve 2^k ≥ 20 → k = 5 (2^4 = 16 < 20, so k = 4 fails; use 32 ≥ 20).
- Step 3: state k_min = ⌈log₂ 20⌉ = 5 bases per codon; code size 2^5 = 32 codons.
**Verification habit:** recompute 2^4 = 16 and 2^5 = 32; confirm ceiling rounds UP (k = 4 is too short).

**`bio2-e-genetic-code-3` — comparison: degeneracy and redundancy across the code.**
- Step 1: compare one-block families (17 amino acids, vary only in third base) with split families (Leu, Ser, Arg at 6 codons each over two blocks).
- Step 2: quantify redundancy as surplus synonyms / total codons: (64 − 21) / 64 = 67%.
- Step 3: state extremes: Met/Trp = 1 codon; Leu/Ser/Arg = 6 codons.
**Verification habit:** 61 sense codons ÷ 20 amino acids = 3.05 average; 64 − 21 = 43 surplus.

#### Reading frames and ORFs

**`bio2-e-reading-frames-orfs-1` — find ORFs in a printed sequence.**
- Step 1: join the printed lines into one sequence (ORFs cross line breaks); write the three forward frames and three reverse-complement frames.
- Step 2: locate ATG starts; in each frame read triplets until TAA/TAG/TGA.
- Step 3: record the longest forward ORF (e.g. 32 aa) and shorter forward ORFs; note a reverse-complement ORF; a trailing ATG with no stop is not an ORF.
- Step 4: report the longest ORF and its frame.
**Verification habit:** nt = 3 × aa + 3 (start included, stop excluded from aa count but present in nt); confirm j − i divisible by 3; confirm the last forward ATG has no downstream stop so it is not an ORF.

**`bio2-e-reading-frames-orfs-2` — chance ORF probability applied to a genome.**
- Step 1: given genome length L and target protein length n, compute P(n) = (1/64)(61/64)^(n−1)(3/64).
- Step 2: candidate start positions = 2 × L (both strands).
- Step 3: expected count E = 2 × L × P(n).
- Step 4: check whether E < 1 (below one chance ORF → gene-like).
**Verification habit:** confirm exponent n−1 not n; confirm 61/64 for internal codons; confirm factor of 2 for strands.

**`bio2-e-reading-frames-orfs-3` — printed-sequence ORF search across all six frames.**
- Step 1: scan a printed block in all six frames (3 forward + 3 reverse-complement).
- Step 2: report the longest ORF, its frame, and its aa and nt length.
- Step 3: state whether any ATG lacks a downstream stop (not an ORF).
**Verification habit:** cross-check length in nt = 3 × aa + 3; confirm stop not counted as amino acid.

#### Information content of cell

**`bio2-e-information-content-of-cell-1` — layer-by-layer bit budget of P. aeruginosa.**
Genome 5.0 Mbp; 2500 mRNA species × 900 nt max 4 copies; 1900 protein species × 350 aa max 5×10⁵ copies; 250 metabolite species max 2×10⁶ copies.
- Step 1: fix fields — b_bp = 2; b_aa = 5; b_mRNA_copy = ⌈log₂4⌉ = 2; b_prot_copy = ⌈log₂(5×10⁵)⌉ = 19; b_met_id = ⌈log₂250⌉ = 8; b_met_copy = ⌈log₂(2×10⁶)⌉ = 21.
- Step 2: genome = 5.0×10⁶ × 2 = 1.0×10⁷ bits = 1.25 MB.
- Step 3: transcriptome = 2500 × (900×2 + 2) = 4.505×10⁶ bits = 0.563 MB.
- Step 4: proteome = 1900 × (350×5 + 19) = 3.361×10⁶ bits = 0.420 MB.
- Step 5: metabolome = 250 × (8 + 21) = 7.25×10³ bits ≈ 0.91 kB.
- Step 6: total ≈ 2.23 MB; DNA share ≈ 56%.
**Verification habit:** back-substitute bytes per layer and re-add; metabolome ~4 orders below genome; ⌈log₂20⌉ rounds up to 5 not 4.

**`bio2-e-information-content-of-cell-2` — density per volume and per mass; SSD comparison.**
- Step 1: convert chromosome to bytes: I = N_bp × 2 bits → ÷8.
- Step 2: cell volume in m³ (1 µm³ = 10⁻¹⁸ m³); bytes per m³ and GB per m³.
- Step 3: per gram — only DNA's own mass counts (DNA fraction of cell mass).
- Step 4: SSD: capacity ÷ whole-device volume; take the ratio (DNA ~4.6×10⁶× denser per volume).
**Verification habit:** 1 µm³ = 10⁻¹⁸ m³ (10⁻¹⁵ is litres); 1 GB = 10⁹ bytes; per-mass uses DNA mass not cell mass.

**`bio2-e-information-content-of-cell-3` — human cell vs bacterium; interpretation.**
- Step 1: DNA layer: 2 bits per base pair for whole diploid content (6×10⁹ bp → 1.2×10¹⁰ bits).
- Step 2: proteome (sequence + ⌈log₂N⌉ copy number per species) and metabolome (identifier + copy number, no sequence).
- Step 3: compare layers; DNA holds ~10³× proteome and ~10⁴× metabolome in a human cell.
- Step 4: mechanism — metabolome molecules numerous but summarised; proteome bits almost all sequence.
**Verification habit:** metabolome ~4 orders below genome; coding fraction (not genome size) decides DNA vs rest.

**`bio2-e-information-content-of-cell-4` — rule-by-rule justification.**
- Rule 1: base pair four states → log₂4 = 2 bits; Watson-Crick pairing makes second strand deterministic → no double-count.
- Rule 2: amino acid field must hold 20 values as integer bits → 5 (2⁴=16<20≤32=2⁵).
- Rule 3: copy field sized by largest representable count (19 bits for N=300000), not molecule count.
- Rule 4: E. coli metabolome — 100 species × (7-bit id + 20-bit copy) = 2700 bits; compare with genome (4.6×10⁶ bp × 2 bits).
**Verification habit:** attach a rule to every number — bits per symbol, integer fields rounded up, one copy-number integer per species, complementary strand adds nothing.

#### PCR and sequencing

**`bio2-e-pcr-sequencing-1` — diagnostic PCR, E = 0.90, n = 32, N₀ = 30, V = 50 µL.**
- Step 1: growth factor = 1.9 per cycle; N_32 = 30 × 1.9^32.
- Step 2: 1.9^16 = 2.8844×10⁴; 1.9^32 = (2.8844×10⁴)² = 8.320×10⁸.
- Step 3: N_32 = 30 × 8.320×10⁸ = 2.496×10¹⁰ molecules.
- Step 4: concentration = 2.496×10¹⁰ / 50 µL = 4.99×10⁸ molecules/µL.
- Step 5: penalty vs ideal = (2/1.9)^32 = 5.2-fold lower than 2^32.
**Verification habit:** cross-check with ln route: ln(1.9) = 0.641854 → 1.9^32 = e^20.5393 = 8.3198×10⁸; confirm 25 cycles fall short and 26 exceed when solving for cycles.

**`bio2-e-pcr-sequencing-2` — PCR cycles for a target.**
- Step 1: n = ln(N_t/N₀) / ln(1+E); round UP.
- Step 2: plug rounded n back into N₀(1+E)^n to confirm target reached.
**Verification habit:** confirm rounding direction (UP for minimum threshold).

**`bio2-e-pcr-sequencing-3` — sequencing coverage, reads, GB.**
- Step 1: B = C × G; R = B / L; V = B × b / (8×10⁹) GB.
- Step 2: 30× human genome (3×10⁹ bp), 150 bp reads, 2 bits/base → B = 9×10¹⁰, R = 6×10⁸, V = 22.5 GB.
**Verification habit:** B = C × G (multiply); bits÷8→bytes→GB; haploid not diploid genome size.

#### Chromatin and epigenetics

**`bio2-e-chromatin-epigenetics-1` — nucleosome mechanism and euchromatin vs heterochromatin.**
- Step 1: DNA negative polyelectrolyte + positive histones → nucleosomes (beads-on-a-string).
- Step 2: euchromatin = loose/accessible/expressed; heterochromatin = tight/condensed/silenced.
- Step 3: epigenetic marks (methylation repressive, acetylation active) switch expression without sequence change.
**Verification habit:** name one mark and its effect; do not claim epigenetics changes sequence.

**`bio2-e-chromatin-epigenetics-2` — packing DNA into a nucleus; ×125 density gain.**
Cell 50 µm → nucleus 10 µm.
- Step 1: diameter ratio = 50/10 = 5.
- Step 2: density gain = 5³ = 125 (not 5 — volume is cubic).
- Step 3: confirm with volumes V = πd³/6; ratio = 125.
**Verification habit:** cube the diameter ratio; never use the linear ratio.

**`bio2-e-chromatin-epigenetics-3` — compaction ratio C = L_DNA / d_nucleus.**
- Step 1: consistent units (both µm or both bp-equivalent).
- Step 2: C = L_DNA ÷ d_nucleus.
**Verification habit:** confirm units match before dividing.

#### Gene regulation

**`bio2-e-gene-regulation-1` — lac output in four media.**
M1/M4: L=0.5 mM, G=2 mM → Low. M2: L=0.5, G=0 → High. M3: L=0, G=0 → Off.
- Step 1: M1 — repressor released (L>0) but glucose keeps cAMP low → CAP empty → Low.
- Step 2: M2 — repressor released AND cAMP–CRP on CAP site → High.
- Step 3: M3 — CAP occupied but active repressor on operator → Off.
- Step 4: M4 same as M1 → Low; moving M1→M2 raises output via the activator arm only.
**Verification habit:** truth-table cross-check (Yes/Yes=Low, No/Yes=Off, Yes/No=High, No/No=Off); allolactose — not lactose — is the inducer.

**`bio2-e-gene-regulation-2` — medium switch glucose 2 mM → 0 mM.**
- Step 1: before L>0,G>0 → Low; after L>0,G=0 → High.
- Step 2: only activator arm changed (cAMP rises, CRP occupies CAP).
**Verification habit:** confirm exactly one arm changed; state cAMP–CRP→CAP→polymerase chain.

**`bio2-e-gene-regulation-3` — regulon vs operon.**
- Step 1: operon = one promoter, co-transcribed cluster; regulon = one TF, many dispersed promoters.
- Step 2: fan-out = TF molecules × promoters per TF.
**Verification habit:** distinguish regulon TF (one protein, many promoters) from operon (one promoter, many genes).

#### DNA editing / CRISPR

**`bio2-e-dna-editing-tools-1` — CRISPR guide specificity in a human genome.**
- Step 1: n_g = 20, n_PAM = 3 (NGG); total = 23.
- Step 2: p_match = 4⁻²³ = 2⁻⁴⁶ ≈ 1.4×10⁻¹⁴.
- Step 3: N_matches = 3×10⁹ × 1.4×10⁻¹⁴ ≈ 4.2×10⁻⁵ → about one expected match in the genome (unique targeting).
**Verification habit:** confirm PAM in exponent but not base-paired by guide; haploid vs diploid genome size as stated.

**`bio2-e-dna-editing-tools-2` — restriction-site frequency.**
- Step 1: P(site) = (1/4)^n = 4⁻ⁿ.
- Step 2: N_sites ≈ N / 4ⁿ; 6-cutter ≈ once per 4096 bp.
**Verification habit:** recompute 4ⁿ; confirm N is searchable length (~genome minus edge effects).

**`bio2-e-dna-editing-tools-3` — PAM role and guide structure.**
- Step 1: crRNA base-pairs with target DNA; tracrRNA scaffolds Cas9; Cas9 cuts.
- Step 2: PAM (e.g. NGG) required for cutting but NOT base-paired by crRNA.
- Step 3: cut ~3 bp upstream of PAM.
**Verification habit:** explicitly state PAM required for cleavage but not base-paired by crRNA.

#### Translation and proofreading

**`bio2-e-translation-proofreading-1` — Boltzmann selectivity.**
- Step 1: k_BT = 8.617×10⁻⁵ eV/K × 298 K = 0.0257 eV ≈ 0.026 eV.
- Step 2: selectivity P_c/P_i = exp(ΔG/k_BT) = exp(0.1/0.026) = exp(3.85) ≈ 47.
- Step 3: error fraction P_err = 1/(1+47) = 0.021 ≈ 2% wrong.
- Step 4: measured ΔG = 0.0001 eV → exp(0.0038) = 1.004 → P_err ≈ 50% wrong.
**Verification habit:** recompute e^(ΔG/0.026); confirm ΔG=0.1 eV is the hydrogen-bonding prediction and 0.0001 eV the measured (too-small) value.

**`bio2-e-translation-proofreading-2` — kinetic error rate.**
- Step 1: k_cat = 100 s⁻¹; k_pep = 10² × 100 = 10⁴ s⁻¹; k_off = 10⁻⁶ × 100 = 10⁻⁴ s⁻¹.
- Step 2: first checkpoint specificity D1 = k_pep/k_off = 10⁸ → error contribution 10⁻⁸.
- Step 3: k_c = 10⁻⁴ × 100 = 10⁻² s⁻¹; second checkpoint specificity k_cat/k_c = 10⁴ → error contribution 10⁻⁴.
- Step 4: P_err = 10⁻⁸ × 10⁻⁴ = 10⁻¹² (one wrong residue per 10¹² incorporations).
**Verification habit:** multiply (don't add) the two escape probabilities; detachment points are reactions 1 and 3.

**`bio2-e-translation-proofreading-3` — ribosome translation mechanism.**
- Step 1: mRNA read 5′→3′; tRNAs deliver amino acids; peptidyl-transferase forms bonds; chain grows N→C.
- Step 2: stop codon → release factor → polypeptide released.
**Verification habit:** state 5′→3′ mRNA and N→C polypeptide; name the peptide-bond step.

#### Applied biotech

**`bio2-e-applied-biotech-1` — chance ORFs in an engineered genome.**
- Step 1: P(n) = (1/64)(61/64)^(n−1)(3/64); E = 2·L_genome·P(n).
- Step 2: long ORFs interpreted as designed, not chance.
**Verification habit:** recompute E; confirm factor of 2 for both strands.

---

## 5. Calculator coverage matrix

| Calculator (file) | Topics | Variables solved for | Exam items covered | Notes |
|---|---|---|---|---|
| `seqspace-codon` | genetic code | N, L, A (codon/sequence space, synonymous counts) | A1, A2, A4, B01, B06, B08 | codon-table lookup is HAND CALCULATION |
| `orf-finder-chance` | reading frames/ORFs | P(n), E (chance ORF probability & expected count) | A3, B02, B03, B07 | frame scan is HAND CALCULATION |
| `cell-information-budget` | information content | bits, bytes, copy fields per layer | A5, A6, B04–B05, B09–B12, B14–B18 | concentration needs `transcript-concentration` context |
| `pcr-amplification` | PCR/sequencing | Nₙ, N₀, n, E (amplification & cycles) | PCR math adjacent to Q5/Q6 | E<100% needs HAND CALCULATION |
| `crispr-specificity` | DNA editing | p_match, N_matches (guide specificity) | Q17 context | PAM included in exponent |
| `transcript-concentration` | information content (concentration) | c, N, V (molarity from copy count) | A6/B15-adjacent | HAND CALCULATION for volume conversions |
| `codon-space` | genetic code (codon table) | codon → aa lookup context | A2, B01, Q10 | actual lookup HAND CALCULATION by table |
| (none) | central dogma, chromatin, gene regulation, translation/proofreading, applied biotech, biomolecular structures | — | Q-items, B13, discussion parts | HAND CALCULATION / conceptual / sim only |

---

## 6. Calculator verification gap analysis

### 6.1 Questions fully solvable by calculator

| Question | Calculator | Variables needed |
|---|---|---|
| Genetic-code sequence space / codon space | `seqspace-codon`, `codon-space` | A, L (or N) → N |
| Synonymous encodings product | `seqspace-codon` (context) + HAND CALCULATION | g_i per residue → product |
| Chance ORF probability P(n) | `orf-finder-chance` | n → P(n) |
| Expected chance ORFs E | `orf-finder-chance` | n, genome length → E |
| Genome bits & bytes | `cell-information-budget` | N_bp → bits, bytes |
| Transcriptome/proteome bits | `cell-information-budget` | species, length, max copies → bits |
| PCR copies & cycles (ideal) | `pcr-amplification` | N₀, E, n → Nₙ or n |
| CRISPR expected matches | `crispr-specificity` | n_g, n_PAM, G → N_matches |

### 6.2 Questions with NO calculator (HAND CALCULATION or conceptual only)

| ID / item | Topic | Why no calculator applies |
|---|---|---|
| Q1, Q2, Q3, Q7, Q8, Q16 | central dogma | mechanism / chemistry / directionality — no arithmetic |
| Q4, Q15 | chromatin | mechanism / epigenetics — no arithmetic; `dna-compaction` sim only |
| Q9, Q11 | translation/proofreading | mechanism — no arithmetic; `proofreading-fidelity` sim only |
| Q10 | genetic code | codon-table lookup by hand |
| Q12, Q13, Q14 | gene regulation | truth table / mechanism — no arithmetic; `lac-operon-state` sim only |
| Q17 | DNA editing | mechanism / applications — no arithmetic; `recognition-specificity` sim only |
| B13 | chromatin | compaction / density gain — HAND CALCULATION (division & cube) |
| Codon lookup | genetic code | table lookup — HAND CALCULATION |
| CDS length → aa | genetic code | ÷3 — trivial, no tool |
| PCR efficiency <100% | PCR/sequencing | HAND CALCULATION using (1+E)ⁿ |
| Geometric mean ORF length | reading frames | HAND CALCULATION |
| Shannon entropy | information content | HAND CALCULATION |
| All discussion parts (×5) | mixed | explanation / enumeration — conceptual |

**Recommendations:** no new calculator strictly required — every quantitative exam bullet maps to an existing calculator or trivial HAND CALCULATION. `pcr-amplification` could add an efficiency parameter for non-ideal PCR; `orf-finder-chance` could add expected-value mode. Conceptual items intentionally lack calculators — they test mechanism understanding.

---

## 7. Quick reference tables

### 7.1 Constants (verifiable from source formulas)

| Constant | Value | Where used |
|---|---|---|
| Codons | 64 (= 4³) | genetic code |
| Sense codons | 61 | genetic code |
| Stop codons | 3 (TAA/TAG/TGA; UAA/UAG/UGA RNA) | genetic code, ORFs |
| Start codon | 1 (ATG/AUG) | ORFs, translation |
| Amino acids | 20 | genetic code, sequence space |
| Bits per bp | 2 (log₂4) | genome bits |
| Bits per aa | 5 (⌈log₂20⌉) | proteome bits |
| Bits per byte | 8 | bits→bytes |
| ORF probability | $P(n)=\frac{1}{64}(\frac{61}{64})^{n-1}\frac{3}{64}$ | chance ORFs |
| Expected chance ORFs | $E=2L_{\text{genome}}P(n)$ | both strands |
| PCR copies | $N_n=N_0(1+E)^n$ | amplification |
| PCR cycles | $n=\ln(N_t/N_0)/\ln(1+E)$, round up | cycles for target |
| Coverage | $C=B/G$ | sequencing |
| Reads | $R=B/L$ | sequencing |
| Data volume | $V=B\cdot b/(8\times10^9)$ GB | sequencing |
| Concentration | $c(\text{nM})=N\times10^{24}/(N_A\cdot V_{\text{fL}})$; 1 copy/fL ≈ 1.66 nM | concentration |
| Compaction ratio | $C=L_{\text{DNA}}/d_{\text{nucleus}}$ | chromatin |
| Density gain | $F=(d_{\text{cell}}/d_{\text{nucleus}})^3$ | chromatin (cube law) |
| Lac AND gate | $\mathbf{1}_{\text{High}}=\mathbf{1}_{L>0}\cdot\mathbf{1}_{G=0}$ | gene regulation |
| CRISPR specificity | $p_{\text{match}}=4^{-(n_g+n_{\text{PAM}})}$; $N_{\text{matches}}=G\cdot p_{\text{match}}$ | DNA editing |
| Restriction sites | $N_{\text{sites}}\approx N/4^n$ | DNA editing |
| Boltzmann selectivity | $P_c/P_i=e^{\Delta G/k_BT}$; $P_{\text{err}}=1/(1+e^{\Delta G/k_BT})$ | proofreading |
| Kinetic error | $P_{\text{err}}=(k_{\text{off}}/k_{\text{pep}})(k_c/k_{\text{cat}})$ | proofreading |
| k_BT at 298 K | ≈ 0.026 eV | Boltzmann |

### 7.2 Topic → formula → calculator → practice questions

| Topic | Key formula ID(s) | Calculator | Practice Q count |
|---|---|---|---|
| central dogma | `bio2-f-central-dogma-*` | — (HAND CALCULATION) | 4 |
| genetic code | `bio2-f-genetic-code-codon-space`, `...-sequence-space`, `...-synonymous-sequences` | `seqspace-codon`, `codon-space` | 4 |
| reading frames/ORFs | `bio2-f-reading-frames-orfs-orf-probability`, `...-orf-length-and-frames` | `orf-finder-chance` | 4 |
| information content | `bio2-f-information-content-of-cell-layer-bits`, `...-dna-density`, `...-copy-number-concentration` | `cell-information-budget`, `transcript-concentration` | 4 |
| PCR/sequencing | `bio2-f-pcr-sequencing-amplification`, `...-cycles-for-target`, `...-coverage` | `pcr-amplification` | 4 |
| chromatin/epigenetics | `bio2-f-chromatin-epigenetics-compaction-ratio`, `...-density-gain` | — (sim `dna-compaction`) | 4 |
| gene regulation | `bio2-f-gene-regulation-lac-operon-and-gate`, `...-output` | — (sim `lac-operon-state`) | 4 |
| DNA editing | `bio2-f-dna-editing-tools-crispr-guide-specificity`, `...-restriction-site-frequency` | `crispr-specificity` | 4 |
| translation/proofreading | `bio2-f-translation-proofreading-boltzmann-selectivity`, `...-kinetic-error-rate` | — (sim `proofreading-fidelity`) | 4 |
| applied biotech | `bio2-f-applied-biotech-orf-probability`, `...-chance-orfs-in-genome` | `orf-finder-chance` (context) | 3 |
| biomolecular structures | — | — | 0 |
| **Total** | | | **39** |

### 7.3 Question type → workflow (from Section 4)

| Type | Workflow | Example IDs |
|---|---|---|
| Plug-in calculation | Workflow 1 | PCR copies, bits/bytes, P(n), CRISPR matches |
| Derive-then-evaluate | Workflow 2 | ORF length, density gain, layer sums |
| Work on printed letters | Workflow 3 | codon lookup, translation, ORF finding |
| Order-of-magnitude | Workflow 4 | density, concentration, layer shares |
| Explain a mechanism | Workflow 5 | central dogma, lac operon, PCR, proofreading |
| Compare two systems | Workflow 6 | DNA vs protein space, euchromatin vs heterochromatin |

---

## 8. Exam-day checklist

### Before the exam
- [ ] Know the central dogma direction: DNA → DNA → RNA → protein and the four counting rules (2 bits/bp, 5 bits/aa, ⌈log₂ N⌉ copy field, 8 bits/byte).
- [ ] Memorize anchors: 64 codons, 61 sense + 3 stop, 20 amino acids, degenerate but unambiguous; AUG start, UAA/UAG/UGA stop.
- [ ] Know which calculator maps to which topic (Section 5) and which items are HAND CALCULATION (Section 6).
- [ ] Practice the six workflows (Section 4) until automatic.
- [ ] Memorize the three reading frames per strand and six frames for dsDNA; know that an ORF runs ATG → first in-frame stop.
- [ ] Memorize the lac operon AND gate: High needs lactose present AND glucose absent; know the four truth-table cells.
- [ ] Memorize the Boltzmann and kinetic proofreading error-rate forms and that k_BT ≈ 0.026 eV at 298 K.

### During the exam — every numerical answer
- [ ] Identify topic + question type + formula before computing.
- [ ] Convert units first: 1 µm³ = 10⁻¹⁵ L = 10⁻¹⁸ m³; nt vs aa; bp vs genome size; haploid vs diploid.
- [ ] ORF: stop codon not counted as residue; j−i divisible by 3; factor of 2 for both strands; find every ATG, take longest.
- [ ] PCR: exponential not linear; round cycles UP; (1+E)ⁿ not 2ⁿ when E<1.
- [ ] Bits→bytes: divide by 8 exactly once.
- [ ] Density gain: cube diameter ratio, never linear.
- [ ] CRISPR: PAM in exponent, not base-paired by guide.
- [ ] Proofreading: multiply escape probabilities (two checkpoints); kinetic proofreading costs GTP.
- [ ] Lac operon: AND gate; L=0 → Off regardless of glucose; glucose present → Low (not High).
- [ ] If the question gives printed letters, join lines before scanning; every ATG can start an ORF — find all, take longest.
- [ ] For "highest/lowest" information questions, compare layers in the same unit (bits or bytes), not molecule counts.
- [ ] For concentration questions, convert volume to litres (or use 1 copy/fL ≈ 1.66 nM) and divide molecule count by volume exactly once.
- [ ] For coverage questions, B = C × G (multiply), then R = B / L, then V = B × b / (8×10⁹) GB.

### After computing, before moving on
- [ ] Re-substitute answer into formula to verify.
- [ ] Sanity-check magnitude (PCR 30 cycles ≈ 10⁹-fold; genome bits ≈ billions; metabolome ≪ genome).
- [ ] State units and assumptions (stop included/excluded; both strands; haploid genome).
- [ ] If no calculator exists for the item, confirm HAND CALCULATION by hand, not guessed.
- [ ] Confirm the stop codon was never counted as an amino acid and that j − i is divisible by 3 for any ORF.
- [ ] Confirm you rounded UP for cycle counts and threshold lengths, and DOWN only when a maximum fitting length is requested.

---

## Source files read (not modified)

- `src/bio2/module.json` — module metadata, priorities, sources
- `src/bio2/topics.json` — 12 topics with formula/calculator/example mappings
- `src/bio2/parts/exam.json` — 46 items, 6 question types, traps
- `src/bio2/parts/practice-*.json` — 9 files, 39 practice questions (biomolecular-structures none)
- `src/bio2/calculators/` — 8 individual calculator JS files (01-codon.js … 09-transcript-concentration.js)
- `src/bio2/parts/formulas-central-dogma.json`
- `src/bio2/parts/formulas-genetic-code.json`
- `src/bio2/parts/formulas-reading-frames-orfs.json`
- `src/bio2/parts/formulas-information-content-of-cell.json`
- `src/bio2/parts/formulas-pcr-sequencing.json`
- `src/bio2/parts/formulas-chromatin-epigenetics.json`
- `src/bio2/parts/formulas-gene-regulation.json`
- `src/bio2/parts/formulas-dna-editing-tools.json`
- `src/bio2/parts/formulas-applied-biotech.json`
- `src/bio2/parts/formulas-translation-proofreading.json`

**Note:** `src/bio2/content.json` and `src/bio2/calculators.js` (singular) do not exist — content is split into `src/bio2/parts/` and calculators are individual files under `src/bio2/calculators/`. `src/bio2/parts/practice-biomolecular-structures.json` does not exist (0 practice questions for that topic).

---

## Appendix — one-line verification summary (memorize these)

| Quantity | Rule / formula | Anchor value |
|---|---|---|
| Codons total | 4³ | 64 |
| Sense vs stop codons | 64 − 3 | 61 sense, 3 stop |
| Amino acids | distinct meanings | 20 |
| Bits per base pair | log₂4 | 2 |
| Bits per amino acid | ⌈log₂20⌉ | 5 |
| Bits per byte | — | 8 |
| Copy-number field | ⌈log₂ N⌉ | rounds up |
| ORF probability | (1/64)(61/64)^(n−1)(3/64) | exponent n−1 |
| Expected chance ORFs | 2 × L_genome × P(n) | factor 2 = two strands |
| ORF aa length | (j − i)/3 | j−i divisible by 3 |
| ORF nt length incl. stop | 3(n+1) | stop not an aa |
| Reading frames (dsDNA) | 3 per strand × 2 | 6 total |
| PCR copies | N₀(1+E)ⁿ | E=1 → doubles |
| PCR cycles | ln(N_t/N₀)/ln(1+E) | round UP |
| Coverage | C = B/G | multiply |
| Reads | R = B/L | — |
| Data volume GB | B×b/(8×10⁹) | ÷8 once |
| Concentration nM | N×10²⁴/(N_A·V_fL) | 1 copy/fL ≈ 1.66 nM |
| Compaction ratio | L_DNA/d_nucleus | — |
| Density gain | (d_cell/d_nucleus)³ | cube the ratio |
| Lac High gate | 1_{L>0} · 1_{G=0} | AND gate |
| CRISPR match prob | 4^{−(n_g+n_PAM)} | PAM in exponent |
| Restriction sites | N/4ⁿ | — |
| Boltzmann selectivity | e^(ΔG/k_BT) | k_BT≈0.026 eV at 298 K |
| Kinetic error rate | (k_off/k_pep)(k_c/k_cat) | multiply checkpoints |
