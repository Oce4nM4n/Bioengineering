# chromatin-epigenetics — verification

## Errors

1. **theory-chromatin-epigenetics.json**, block "Deeper: the charge on the DNA, and the levels of folding" — factor 2 wrong in the line-charge density and the per-cell charge.
   - Wrong: "each [base pair] carries one phosphate charge every ~0.32 nm — a linear charge density (σ = e / 0.32 nm ≈ 5×10⁻¹⁰ C m⁻¹), about 1 nC per human cell."
   - Correct: a base pair is two nucleotides and carries **two** backbone phosphates, so σ = 2e/0.32 nm ≈ 1.0×10⁻⁹ C m⁻¹ (9.4×10⁻¹⁰ C m⁻¹ at the 0.34 nm rise), and 6.3×10⁹ bp = 1.26×10¹⁰ nucleotides gives Q ≈ **2 nC** per cell.
   - Why: the same paragraph's premise ("every nucleotide adds one negatively charged phosphate") forces the factor 2; the quoted numbers silently count one charge per *base pair*. The examples/practice state "one -e per base pair" as an explicit premise, so their own arithmetic is self-consistent — the theory's derivation from "one phosphate per nucleotide" is not.

2. **theory-chromatin-epigenetics.json**, opening paragraph — "The attraction neutralizes **much** of the negative charge" overstates the effect and contradicts the module's own numbers (example 3: tails carry 4.0 % of the backbone charge; practice 4: 6.0 %) and the theory's own deeper note ("only partially and locally"). Correct: the histone tails cancel only a small, local part of the backbone charge (4–6 % in the module's examples); the bulk of the DNA's negative charge is neutralized by counterions and salt screening, not by the tails.

3. **theory-chromatin-epigenetics.json**, note "What the examiner asks" — "Q4 asks how DNA is compacted to fit the nucleus" is not supported by the notes. s-10 p-58 records the printed callout **"Question 4 — Quantifies the information content of DNA"** on the DNA-as-information-storage slide; the compaction question exists in the notes as an in-class live poll (s-07 p-39/40, "How is DNA compacted to fit inside the nucleus of the cell?"), not as Q4. No numbered Q15 appears anywhere in s-02/s-07/s-10. Correct statement: Q4 = information content of DNA (storage slide); compaction = the in-class poll; epigenetic modifications = the Epigenetics slide (p-57).

4. **examples-chromatin-epigenetics.json**, id `bio2-e-chromatin-epigenetics-2`, "alternatives" — "1.06 x 10^5 bp of linker divided by 53 bp gives 2000 linker stretches" is wrong. 1000 repeats carry 53 bp of linker each, so linker DNA = **5.3×10⁴ bp**, giving **1000** linker stretches (999 internal for a linear region). (1.47×10⁵ wrapped + 5.3×10⁴ linker = 2.0×10⁵ bp; 1.06×10⁵ bp would need a 106 bp linker.)

5. **theory-chromatin-epigenetics.json** (acetylation equation) and **practice-chromatin-epigenetics.json**, id `bio2-q-chromatin-epigenetics-2` (answer) — "Deacetylated histone + NAD⁺ + Acetyl-CoA" is the slide's scheme (s-10 p-57 Figure 4) but is wrong as chemistry: in the HDAC reaction NAD⁺ is a **co-substrate that is consumed**, producing NADH + acetyl-CoA + deacetylated histone. NAD⁺ does not leave as a product. Reported because a student repeating it as chemistry would be wrong; the slide is the origin of the error.

## Checks passed

Re-derived every numeric claim (values as printed):

- Compaction card worked example: 2 m = 2×10⁶ µm; C = 2×10⁶/5 = **4×10⁵**; inverted d/L = **2.5×10⁻⁶**; theory equation 2 m/5 µm = **4×10⁵** ✓
- Density card: F = (50/10)³ = **125**; V_cell = (π/6)(5.0×10⁻⁵ m)³ = **6.55×10⁻¹⁴ m³**, V_nucleus = (π/6)(1.0×10⁻⁵ m)³ = **5.24×10⁻¹⁶ m³**, ratio **125.0** ✓
- Example 1 (bacterium): L = 4.6×10⁶ bp × 0.34 nm = **1.564×10⁶ nm = 1.564 mm = 1.564×10³ µm**; C = **1.564×10³**; F = 2³ = **8**; V_cell = **4.19 µm³**, V_nucleoid = **0.524 µm³**, ratio **8.0**; inverted d/L = **6.4×10⁻⁴**; benchmark 2 m/1.564 mm = **≈1280 (~1300)** with compartment 5 µm/1.0 µm = **5** ✓
- Example 2: L = 2.0×10⁵ bp × 0.34 nm = **6.8×10⁴ nm = 68 µm**; N_nuc = 2.0×10⁵/200 = **1000**; fibre = **10 µm**; C_nuc = 68/10 = **6.8**; C_loop = 10/0.50 = **20**; C_total = 6.8×20 = **136** = 68/0.50 ✓; turns check 147 bp → 50 nm, circumference π×10 = 31 nm → **1.6 turns**; "forgetting the linker" = 200/147 = **1360 cores, 13.6 µm fibre (36 % long)** ✓
- Example 3 (charge budget): N_nuc = **600**, N_Lys = **4800**; Q_DNA = **−1.92×10⁻¹⁴ C**; L = 4.08×10⁻⁵ m; σ = **4.7×10⁻¹⁰ C m⁻¹** (also e/0.34 nm = 4.7×10⁻¹⁰); Q_tail = **+7.69×10⁻¹⁶ C**; ratio = **4.0×10⁻²** (= 8e/200e); AcCoA = **4800**, ΔQ = **+7.69×10⁻¹⁶ C**, Q_net = **−1.85×10⁻¹⁴ C**, unopposed = **0.96**; 200e = **3.20×10⁻¹⁷ C**, 8e = **1.28×10⁻¹⁸ C**; linker-omission overcount = **36 %** ✓
- Practice 1: C = 2.2×10⁶ µm/4.0 µm = **5.5×10⁵**; back-substitution 5.5×10⁵×4.0 µm = 2.2×10⁶ µm = 2.2 m ✓; F = 6.25³ = **244.14 ≈ 244**; inverted d/L = **1.8×10⁻⁶** ✓
- Practice 4: N_nuc = **1500**, N_Lys = **1.8×10⁴**; Q_DNA = **−4.806×10⁻¹⁴ C**; L = 1.02×10⁻⁴ m; σ = **4.71×10⁻¹⁰ C m⁻¹**; Q_tail = **+2.884×10⁻¹⁵ C** = **6.0 %** (= 12e/200e); AcCoA = **1.8×10⁴**; Q_before = **−4.518×10⁻¹⁴ C (94 % unopposed)**, Q_after = **−4.806×10⁻¹⁴ C (100 %)** ✓
- Against the notes: 48,000 bp and 250 nm scale bar (λ-DNA AFM), 2 m and 5 µm and the printed question, seven beads, pale/very-dark euchromatin vs heterochromatin micrograph, ~1.7 turns, panels (a)/(b)/(c) and right-column (a) acetylation / (b) tail repositioning, H3K27me3 repressive vs H3K4me3 activating, Acetyl-CoA + NAD⁺ with HAT/HDAC, poll options and signs (option 2 correct), and the acetylation chemistry (ε-NH₃⁺ → neutral amide, one acetyl-CoA per acetylated lysine) all match s-02/s-07/s-10 ✓
- `node scripts/check-part.js` reports OK for all four part files (structure/schema).

## Not verifiable

- The exercise data (50 µm cell, 10 µm nucleus, item B13, 6.3×10⁹ bp, Q15) appears in **none** of the three survey files; s-02 explicitly records that none of its pages carry an exercise-sheet question, so the exercise page was not among the notes supplied.
- "~1.7 turns" is a reading from a drawing (s-10 Gaps), not a printed value; example 2's independent computation from 147 bp on a 10 nm core gives 1.6 turns, so the two can only be called approximate.
- The mechanism "methylation blocks base-pair recognition and recruits silencing proteins" (theory list, practice Q2 answer) is standard biochemistry but is not in the notes — s-10 p-57 records only the "DNA Methylation" panel with red methyl marks and a "DNA Methylase" label.
- Counterion condensation/effective charge, and whether histone acetylation causes or merely follows decompaction, are not addressed by the notes and cannot be checked here.
