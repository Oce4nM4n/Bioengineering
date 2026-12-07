# genetic-code — verification

## Errors

1. **theory-genetic-code.json** (topic `genetic-code`, block 1, "The genetic code is the dictionary…"): "so a one-to-one code is impossible" is contradicted by the source. s-05 (p-30) records the slide as presenting **both** schemes — "mapped either one-to-one or many-to-one onto the 20 amino acids" and "1-0-1 vs many-to-1 — the two possible code schemes (non-redundant vs redundant)". Correct: a one-codon-per-amino-acid (non-redundant) code is possible as soon as 4^k ≥ 21 (k = 3, 64 slots); what is impossible is giving all 64 codons different meanings, or giving each of the 21 meanings a single-base symbol.

2. **theory-genetic-code.json** (details block "The same counting in bits"): "the exercise sheet's 2⁴ = 32 is a typo" is not supported by the notes. s-16 records the printed exponent as unresolvable ("the printed exponent may be 5, not resolvable at this resolution"), and ex2 p-3 prints 2⁵ = 32 ≥ 20 correctly. Correct: the exponent on ex2 p-1 is illegible in the render (most likely 5); it cannot be called a typo on this evidence.

3. **theory-genetic-code.json** (note "What the examiner asks"): the labels "Exam Question 1" / "Exam Question 3". The notes record a red slide call-out "Question 1" (s-06 p-31) and "Question 3" (s-05 p-30, "an exercise pointer to work done elsewhere"); nothing is called an exam question. Correct: cite them as the slide/exercise-sheet Questions 1 and 3 (Q1 → translation; Q3a → k = ⌈log_A N⌉).

4. **formulas-genetic-code.json**, id `bio2-f-genetic-code-codon-space` (workedExample step 3): "leaving 12 slots spare" is computed with N_aa = 20, while the same card defines N_aa as "20 proteinogenic amino acids plus 1 stop gives 21" and its commonMistakes says "the stop signal is one of the required meanings (21, not 20)". With the card's own definition the spare count is 32 − 21 = **11**, not 12 (12 holds only if the stop is excluded, as in exercise 3a, which asks about 20 amino acids). k = 5 and 32 codons are unaffected.

5. **examples-genetic-code.json**, id `bio2-e-genetic-code-2` (step 4 and the "why" in (d)): the mechanism given for the 7.04 × 10⁵ gap ("61 sense codons over 20 amino acids give 3.05 codons per residue, and the stop codon adds a factor 3") does not produce that ratio — 3.05⁸ × 3 = 2.25 × 10⁴ is the average number of coding DNA per peptide, a different quantity. Correct decomposition: 4²⁷/20⁸ = (64/20)⁸ × 64 = 3.2⁸ × 64 = 1.0995 × 10⁴ × 64 = 7.0369 × 10⁵ — eight residue slots each carry 64 triplets but only 20 distinct residues, and the free stop slot contributes 64.

6. **practice-genetic-code.json**, id `bio2-q-genetic-code-4` ((b) and solutionSteps 3): the two causes of failure are given as if they partition the 96.96 % that fail, but they overlap: 1 − (61/64)⁹ = 35.1 % internal stop and 1 − 3/64 = 95.3 % no terminal stop sum to 130.4 %. Correct decomposition: 35.1 % internal stop + 61.9 % (no internal stop *and* no terminal stop: 0.64906 × 0.953125) = 96.96 %. (Also "35.0 %" should be 35.1 %.)

7. **practice-genetic-code.json**, id `bio2-q-genetic-code-4` ((c)): "the average is taken over peptides weighted by their codon counts" is wrong. (61⁹ × 3)/20⁹ = 6.85 × 10⁴ is the plain mean over the 20⁹ peptides (total coding constructs ÷ total peptides); codon counts weight the distribution, not the mean. The tail is real — nine Trp residues are encoded by 1 codon × 3 stops = 3 constructs, so 4³⁰/3 = 3.84 × 10¹⁷ must be screened.

8. **formulas-genetic-code.json**, id `bio2-f-genetic-code-sequence-space` (rearrangement for n): "n = log_A N … n = log₂ N is the information content in bits" conflates sequence length with information content; log₂ N is the bit count and equals the length only when A = 2.

9. Terminology, theory "What degeneracy actually looks like" / Q1(d) / Q2: "43 surplus synonymous codons" = 64 − 21 counts the two extra stop codons (UAG, UGA) as synonyms. Redundant *sense* synonyms are 61 − 20 = 41; 43/64 = 67 % is the share of slots beyond one per required meaning, which is fine only if labelled that way.

## Checks passed

- Codon-space counting: 4² = 16 < 21 ≤ 64 = 4³, so k_min = 3; 61 sense + 3 stops = 64. Census by family: 2 (Met, Trp) + 18 (9 pairs) + 3 (Ile) + 20 (5 quartets) + 18 (Leu/Ser/Arg) = 64; 61/20 = 3.05 codons per amino acid; 64/21 = 3.048; 43/64 = 67.2 %, 21/64 = 33 %.
- Degeneracy layout: Leu CUN+UUR, Ser UCN+AGY, Arg CGN+AGR, each 6; 17 of 20 amino acids in one block; UUA → UUU = Phe correct; AUG single Met codon, start by context — all match s-05/s-06/ex2 codon table.
- M V R V A I N G F G *: 10 residues + stop = 11 codons = 33 nt (notes' "11 residues plus a stop" is the notes' miscount; the printed peptide has 10 letters + *). 1 × 4 × 6 × 4 × 4 × 3 × 2 × 4 × 2 × 4 = 73,728; × 3 = 221,184. ATG GTT CGT GTA GCT ATT AAT GGT TTT GGC TAA translates to M V R V A I N G F G * and its RNA version U→T correctly.
- Sequence space: 20² = 400, 4³ = 64, 4⁵ = 1,024, 20⁴ = 160,000; ordering 64 < 400 < 1,024 < 160,000. log₂20 = 4.3219; 2 bits/nt, 5 bits/aa, codon = 6 bits = 2⁶ = 64.
- Two-base code: k_min = ⌈log₂20⌉ = ⌈4.3219⌉ = 5; 2⁵ = 32 codons.
- E1 (5-base code): 5² = 25 ≥ 21, ⌈log₅21⌉ = ⌈1.8913⌉ = 2; spare 25 − 21 = 4 (16 %); A_min = ⌈√21⌉ = ⌈4.5826⌉ = 5; 64/21 = 3.05.
- E2: 20⁸ = 2.56 × 10¹⁰; 4²⁷ = 2⁵⁴ = 1.80144 × 10¹⁶; ratio 2⁴⁶/10⁸ = 7.0369 × 10⁵; bits 8 × 4.3219 = 34.58 → 35 (2³⁴ = 1.72 × 10¹⁰ < 2.56 × 10¹⁰, 2³⁵ ≥ it) and 27 × 2 = 54; (61⁸ × 3)/20⁸ = 5.7512 × 10¹⁴/2.56 × 10¹⁰ = 2.247 × 10⁴; 2¹⁹·⁴ ≈ 6.9 × 10⁵ (≈ 7.0 × 10⁵ as printed).
- E3: ATG AAA TTC ATA TAC ACT TTG TAA → M K F I Y T L *; 1 × 2 × 2 × 3 × 2 × 4 × 6 = 576; × 3 = 1728 = 2⁶ × 3³ = 12³; 1728/4²⁴ = 27/2⁴² = 6.139 × 10⁻¹²; 2⁴²/27 = 1.629 × 10¹¹; 4²⁴ = 2.81475 × 10¹⁴; back-multiply 1.73 × 10³ ✓.
- Q3: TGG ACT CAT TAT GAA AAA CTC TAA = 24 nt, 8 codons, tag W T H Y E K L + stop; 1 × 4 × 2 × 2 × 2 × 2 × 6 = 384; × 3 = 1152; 24 × 2 = 48 bits; 7 log₂20 = 30.25 bits; 1152/2.81475 × 10¹⁴ = 4.0925 × 10⁻¹²; inverse 2.4434 × 10¹¹.
- Q4: 4³⁰ = 2⁶⁰ = 1.15292 × 10¹⁸; 61⁹ × 3 = 3.5083 × 10¹⁶ (3.043 %); 20⁹ = 5.12 × 10¹¹; 4³⁰/20⁹ = 3.2⁹ × 64 = 2.2518 × 10⁶ (3.52 × 10⁴ redundancy × 64 free stop slot); (61/64)⁹ × 3/64 = 3.043 %; (61/20)⁹ × 3 = 6.852 × 10⁴; 4³⁰/3 = 3.843 × 10¹⁷.
- Slide-attributed claims supported: 64 = 4³ and the printed caption "4³ = 16 amino acids" typo (s-05 p-30); red "Stop" boxes and green AUG box (s-06 p-31); "Question 1" / "Question 3" call-out texts; exercise 1b, 3a–c wording; ORF probabilities 1/64 and 3/64 (s-16 ex2 p-2); 3 frames per strand, 6 for dsDNA (s-06 p-35); ΔG 0.1 eV expected vs 0.0001 eV observed and anticodons AAG/AAC (s-06 p-32).
- Units: every count is dimensionless ("units": "1"); fractions 6.14 × 10⁻¹² and 4.09 × 10⁻¹² are of the 4²⁴ library; bits/bytes conversions (÷8) used only where claimed.

## Not verifiable

- Whether the exercise sheet's ex2 p-1 prints 2⁴ or 2⁵ (illegible in the render); the module's "typo" claim (error 2) cannot be settled from the notes.
- No answer key appears in the notes for ex2 1b, 3a–c or 4a; all values above were re-derived from first principles, not checked against a printed solution.
- E. coli genome size in bytes: notes give 4.6 Mbp but no expected answer. The module uses 4.6 × 10⁶ nucleotides × 2 bits = 9.2 Mbit ÷ 8 = 1.15 MB (one strand, matching the sheet's framing); counting both strands (4.6 Mbp = 9.2 Mnt) would give 18.4 Mbit = 2.3 MB. Which the sheet intends is not recorded.
- Whether "Exam Question 1/3" refers to an actual exam paper item — the notes only record slide call-outs and exercise-sheet questions.
- The slide caption "4³ = 16" is recorded as printed in two places (s-05 body and Numbers list) and is consistent with the module's treatment; whether the slide itself also shows it in the caption line is not separately recorded.
