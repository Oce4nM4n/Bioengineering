# translation-proofreading — verification

## Errors

1. **theory-translation-proofreading.json** (theory[0], list "The 20 amino acids, grouped by four chemical properties") — the four classes list only 16 of the 20 residues (18 entries; Phe and His each appear twice). Gly, Met, Cys and Pro appear nowhere. Correct: either complete the four classes or say "16 of the 20 listed; Gly, Met, Cys, Pro omitted". The slide's chart (s-05 p-29) has ~8/4/8 = 20 entries, and the notes state the per-entry names are illegible, so this membership list is a reconstruction, not slide content.

2. **theory-translation-proofreading.json** (block "It is the same trade-off the module keeps returning to") — "DNA replication runs at 1000 nt/s with one error per 170 km": neither number is in the notes (s-05 p-27 gives only DNA replication error rate 1:10⁹, no speed) and the pair is mutually inconsistent. At 1000 nt/s with 1 error per 10⁹ bases a fork errs every 10⁹/10³ = 10⁶ s ≈ 11.6 days, having copied ~10⁹ nt ≈ 0.34 m of duplex — one error per ~0.34 m, i.e. ~5×10⁵ smaller than 170 km.

3. **examples-translation-proofreading.json, id bio2-e-translation-proofreading-1** (commonMistakes[2]) — "k_B T changes from 0.0257 eV to 0.0267 eV, a 4 % shift in the ratio" is wrong: 4 % is the shift in k_B T. The ratio changes from exp(0.18/0.02671) = 845 to exp(0.18/0.025679) = 1.11×10³, i.e. ×1.31 (31 %).

4. **Source-support flags (notes do not support):**
   - theory[0], note "What the examiner asks": "Q9 (translation, the ribosome) and Q11 (kinetic proof reading) are 2 of 23 exam items, both qualitative" — no exam-item list exists in s-05/s-06; the notes' only "Question n" items are slide exercise callouts (Question 1 p-31, Question 2 p-34, Question 3 p-30). Correct: drop the item numbers/count or cite the exam.
   - theory[0], details "Deeper: the generic proof-reading scheme and the amino-acid chart": the verbatim quotation ending "entropy is a powerful driver of error generation, like a 'defect in a crystal.'" — s-06 p-33 records only the paraphrase "Extra specificity is bought by inserting a high-energy intermediate so the wrong building block can detach at two points (reactions 1 and 3), so a lower error rate costs free energy". The quoted wording and the "defect in a crystal" sentence are not in the notes.

5. **Minor (rounding of correct physics):** examples id bio2-e-translation-proofreading-2 commonMistakes[0] and practice id bio2-q-translation-proofreading-4 solutionSteps[2]: "adding loses five orders of magnitude of accuracy" — actual 1.9×10⁻⁴/4.0×10⁻⁹ = 4.8×10⁴ and 2.25×10⁻⁴/5.0×10⁻⁹ = 4.5×10⁴, i.e. ~4.7 orders. Examples id bio2-e-translation-proofreading-1 alternatives[0]: 10^2.93 = 851, while log10(845) = 2.9263 (10^2.93 ≈ 851, not 845).

## Checks passed

Re-derived every numeric claim (values recomputed independently):

- **k_B T**: 8.617×10⁻⁵ × 298 = 0.02568 ≈ 0.026 eV; ×300 = 0.02585 eV; ×310 = 0.02671 eV — all as printed.
- **Boltzmann ratios**: 0.1 eV → exp(3.846) = 46.8 ≈ 47:1 (298 K), exp(3.7439) = 42.2:1 (310 K); 0.0001 eV → 1.004:1 at 298 and 310 K; error fractions 1/48 = 2.1 %, 1/43 = 2.3 %, 1/2.004 = 49.9 %.
- **Example 1** (bio2-e-translation-proofreading-1): 0.18/0.02671 = 6.739 → 845:1; P_err = 1/846 = 1.18×10⁻³ (0.12 %); ΔG for 10⁻⁶ = 0.02671 × ln(999 999) = 0.02671 × 13.8155 = 0.369 eV; back-substitution exp(13.815) = 1.0×10⁶ ✓; ln(845) = 6.739 ✓.
- **Formula card bio2-f-translation-proofreading-boltzmann-selectivity worked example**: P_err = 1/(1+47) = 0.021 ✓; exp(0.0038) = 1.004 → 50 % wrong ✓; 0.1 eV ≈ 98 % correct ✓.
- **Formula card bio2-f-translation-proofreading-kinetic-error-rate worked example**: k_pep = 10⁴ s⁻¹, k_off = 10⁻⁴ s⁻¹ → D₁ = 10⁸, error 10⁻⁸; k_c = 10⁻² s⁻¹ → D₂ = 10⁴, error 10⁻⁴; P_err = 10⁻⁸ × 10⁻⁴ = 10⁻¹² (1 per 10¹²) ✓.
- **Example 2** (bio2-e-translation-proofreading-2): D₁ = 3000/0.50 = 6.0×10³ (p₁ = 1.67×10⁻⁴); D₂ = 250/6.0×10⁻³ = 4.17×10⁴ (p₂ = 2.40×10⁻⁵); P_err = 4.0×10⁻⁹; 1/P_err = 2.5×10⁸; p₂,new = 6.0×10⁻⁹ → k_c,new = 1.5×10⁻⁶ s⁻¹, factor 4.0×10³; 300-residue protein 1.2×10⁻⁶ errors → 1 in 8.3×10⁵; relative-to-k_cat route (12, 2.0×10⁻³, 2.4×10⁻⁵) → 4.0×10⁻⁹ ✓.
- **Example 3** (bio2-e-translation-proofreading-3): ln(10⁹) = 20.723 → ΔG = 0.02671 × 20.723 = 0.554 eV = 5.5 × 0.1 eV ✓; 30.5/96.485 = 0.316 eV per GTP ✓; 0.554/0.316 = 1.75 → 2 GTP ✓; 0.316 eV × 1.602×10⁻¹⁹ J = 5.06×10⁻²⁰ J ✓; 40 GTP-s⁻¹ × 5.06×10⁻²⁰ J = 2.0×10⁻¹⁸ W ✓; D₁D₂ = 10⁹ = required ratio ✓.
- **Practice 2** (bio2-q-translation-proofreading-2): 0.15/0.02585 = 5.803 → 331:1; P_err = 1/332 = 3.0×10⁻³ (0.3 %); ΔG for 10⁻⁴ = 0.02585 × 9.2103 = 0.238 eV ✓; 0.0001 eV → 1.004:1, 50 % wrong ✓.
- **Practice 4** (bio2-q-translation-proofreading-4): p₁ = 0.40/2000 = 2.0×10⁻⁴ (D₁ = 5.0×10³); p₂ = 5.0×10⁻³/200 = 2.5×10⁻⁵ (D₂ = 4.0×10⁴); P_err = 5.0×10⁻⁹, D = 2.0×10⁸; 400 residues → 2.0×10⁻⁶ wrong/protein (1 in 5.0×10⁵); mutant: P_err = 2.0×10⁻⁴, 0.080 wrong/protein, 1−(1−2.0×10⁻⁴)⁴⁰⁰ = 0.0769 ≈ 0.077 (1 in 13); WT 15 × 3600 × 5.0×10⁻⁹ = 2.7×10⁻⁴ h⁻¹ (1 per 3700 h); mutant 10.8 h⁻¹ ✓.
- **Units**: all rate ratios are (s⁻¹)/(s⁻¹) → dimensionless; ΔG/(k_BT) = eV/(eV·K⁻¹·K) → dimensionless; 1 eV per molecule = 96.485 kJ/mol ✓; 1 eV = 1.602×10⁻¹⁹ J ✓; Hz used for k_pep/k_off/k_cat/k_c consistently ✓.
- **Physics**: Boltzmann ratio + error fraction 1/(1+ratio) used consistently in all files; kinetic product (k_off/k_pep)(k_c/k_cat) matches the rearrangement D = (k_pep/k_off)(k_cat/k_c) in the card, examples and practice; slide inequality k_pep/k_cat ≫ k_off/k_cat with 10² and 10⁻⁶ gives k_pep/k_off = 10⁸ in theory, card and practice 3 ✓; AAG pairs / AAC crossed out, ε < 0, two escape points (reactions 1 and 3) are the correct mechanism ✓.
- **Against the notes**: 0.1 eV vs 0.0001 eV, ΔG = ε_correct − ε_incorrect, AAG/AAC with red X, ε < 0, reactions 1 and 3, k₁/k₂/k₃ up-down-up, "GDP-Pi + Pi", "(deacylation)", "tRNA + A-site", "Holds, PABA 1974", k_cat/k_pep/k_c with "+ H₂O", "4"-shaped numerals, chart ~8/4/8 in three bands, mRNA-vaccine call-outs a–d verbatim, 5 numbered steps, Gote 2023 Int. J. Mol. Sci. 2023, 4³ = 64, three reading frames — all present in s-05/s-06 (p-29, p-30, p-31, p-32, p-33, p-36).
- **Cross-file consistency**: symbols ΔG, ε_correct/incorrect, P_err, k_B, T, k_pep, k_off, k_cat, k_c mean the same thing in all four files; every file uses ΔG = ε_correct − ε_incorrect; the 47:1 (298 K) and 42:1 (310 K) ratios are correctly temperature-dependent, not contradictory. `node scripts/check-part.js` reports OK for all four files.

## Not verifiable

- The slide's stacked annotations on the inequality: s-06 records one as "10^2 × 10^-6" and a second as an illegible "10^3 ×" term. The reading k_pep/k_cat = 10², k_off/k_cat = 10⁻⁶ (used in theory, the card's worked example, practice 3) is plausible but not certain; the card's k_c = 10⁻⁴ k_cat in its worked example is a hypothetical, not a slide value.
- Exam item numbering (Q9, Q11, "2 of 23") and the claim they are qualitative: no exam paper is among the named files.
- The slide-caption wording quoted in the "Deeper" block: absent from s-06 (see Errors 4).
- "1000 nt/s" for DNA replication: absent from the notes.
- Amino-acid → class membership: s-05 p-29 states the per-entry names and per-band property labels are illegible, so the lists cannot be checked against the slide; checked only against standard biochemistry.
- External benchmarks (two GTP per amino acid via EF-Tu/EF-G; bacterial mistranslation rate; ribosome power) are outside the notes and were not independently sourced.
