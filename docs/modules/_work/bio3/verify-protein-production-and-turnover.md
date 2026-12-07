# protein-production-and-turnover — verification

## Errors

1. **theory** — PROTAC block ("PROTACs turn that tagging logic into a drug"): *"because it needs a binding surface rather than an active site, proteins with no small-molecule binding site become reachable at all."*
   **Wrong, and backwards.** A PROTAC still needs a small-molecule handle (warhead) on the protein of interest, so a protein with no small-molecule binding surface at all is *not* made reachable. The correct advantage: the handle need not be an active/catalytic site, so non-enzymatic proteins (transcription factors, scaffold/adaptor proteins) that have a ligand pocket but no catalytic site become reachable.

2. **theory + practice vs example 3** — amber codon count. Theory (code-expansion block, "Numbers worth having at hand", "What the examiner asks") and practice q-4(d) say amber = 0.03% of codons and "**~300 per *E. coli* genome**"; example 3's answer says "**about 460 amber codons per *E. coli* genome**". With the genome size example 3 itself supplies (4.6×10⁶ bp → 1.53×10⁶ codons), 0.03% = 460, so the slide's two numbers cannot both hold for a 4.6 Mb genome (300/1.53×10⁶ = 0.020%). The example's arithmetic is right given its own "given"; the topic must either use 460 throughout, or mark the example's 460 as the value implied by the slide's 0.03% + a 4.6 Mb genome and keep ~300 as the slide's own figure.

3. **theory** — details list, "Numbers worth having at hand": "4 Ub units and **7 β-strands in ubiquitin**". The p-53 ribbon drawing does show seven green arrow segments (s-09 confirms the drawing), but ubiquitin's real fold is a **five-stranded mixed β-sheet with one α-helix** (plus a 3-10 helix); seven β-strands is a property of the drawing, not of ubiquitin. Correct: "7 green β-strand segments in the slide's ubiquitin rendering; ubiquitin itself has a 5-stranded β-sheet and 1 α-helix."

4. **theory** (minor, attribution) — ribosomal-synthesis block: *"organisms make most proteins in parasites and, only recently, small proteins."* p-51 reads "**Other proteins** — synthesized in parasites and (only recently) small proteins" (s-09). As written the sentence says most proteins are made in parasites, which also contradicts the same section's own table row ("Scope: Most proteins; parasites, and (only recently) small proteins"). Correct: "other (less standard) proteins are synthesized in parasites and, only recently, small proteins."

## Checks passed

Re-derived independently (log route and direct multiplication; residue-by-residue route):

- **6b / formula card `sp-peptide-yield` / theory equation:** ln0.5/ln0.99 = 68.97 → n_max = **68 couplings = 69 residues**; 0.99⁶⁸ = **0.5048 (50.5%)** > 0.5, 0.99⁶⁹ = **0.4998** < 0.5; 2⁶⁸ = **2.951×10²⁰**. Strict-inequality handling and "68 couplings, not 69" correct.
- **Example 1 (120-mer, 95%):** n = **119** couplings; Y_coupling = 0.95^(1/119) = **0.999569** (99.96%); back-substitution 0.999569¹¹⁹ = **0.9500**; 2¹¹⁹ = **6.646×10³⁵**; 0.995¹¹⁹ = **0.5508 (55.1%)** < 0.95 (fail); split route 0.995¹⁰⁰×0.995¹⁹ = 0.6058×0.9091 = **0.5507**; trap values 0.999¹¹⁹ = **0.888**; alternative ln0.95/ln0.995 = **10.23 → 10 couplings/11 residues**.
- **Practice q-1 (99.5%, 90%):** ln0.90/ln0.995 = **21.02 → 21 couplings, 22 residues**; 0.995²¹ = **0.9001**, 0.995²² = **0.8956**; 2²¹ = **2 097 152**.
- **6c / formula card `peptide-mass-to-charge`:** F+G+K+A+E+L = **753.848**; −5×18.015 = **M = 663.773 g/mol** (5 bonds, not 6); z = **+2** at very acidic pH (N-term +1, Lys +1; C-term and Glu protonated/neutral); m/z = (663.773+2×1.007)/2 = **332.894 ≈ 332.9**. Counterfactuals also check out: z=1 → 664.78, six waters → 645.758 g/mol.
- **Example 2 (TGAKS, pH 7):** sum = **534.563**; −4×18.015 = **462.503 g/mol**; residue route 119.119+57.052+71.079+128.175+87.078 = **462.503**; z = (+1)+(+1)+(−1) = **+1** → **463.510**; +2 → (462.503+2.014)/2 = **232.2585**; Δ = 231.25 = M/2; z = M/(m/z − m_p) gives 1 and 2.
- **Practice q-2 (spacing):** Δ₁ = **330.86**, Δ₂ = **110.28**, ratio **3.00** = (z+2)/z → z = 1,2,3 (only solution); M = 2×330.86 = **661.72** and 6×110.28 = **661.68** → 661.7; W+A+T+E+R = **733.771 − 4×18.015 = 661.711 g/mol**; peak check 662.718 / 331.8625 / 221.577.
- **Practice q-3 (isoforms):** ΔM = 131.175 − 105.093 = **26.082 g/mol** (no water change); z=1 peaks **45 001.007 / 45 027.089**, Δ(m/z) = 26.082; z=20 → **1.3041** (not 26.082).
- **Example 3 (code expansion + PROTAC):** 4.6×10⁶/3 = **1.53×10⁶ codons**; amber 3×10⁻⁴ → **460**; 3% codon → **4.6×10⁴**; ratio **100**; 10 nM × 200 = **2 µM = 50% of the 4 µM pool**; stoichiometric inhibitor 4 µM = **400 ×** 10 nM; 1 pL counts: **6.0×10³** PROTAC, **2.4×10⁶** target, ×200 = **1.2×10⁶** (exactly half).
- **Practice q-4:** 25 nM × 400 = **10 000 nM = 10 µM > 3 µM**; c_min = 3 µM/400 = **7.5 nM**; saving 3000/7.5 = **400 = TON**.
- **Units/consistency:** yields, counts, ratios dimensionless; m/z numerically Da per unit charge (g/mol); nM/µM conversions consistent (10 000 nM = 10 µM, 0.0075 µM = 7.5 nM); same symbols and numbers across theory, cards, examples, practice (n, N_species, Y, M, z, m_p, 663.773, 332.9, 68, 2⁶⁸).
- **Physics/chemistry:** yields multiply (not add); n couplings = n peptide bonds = n+1 residues; acidic vs neutral-pH charge counting correct; Δ(m/z) = M/(z(z+1)) derivation valid (proton terms cancel); bottom-up/top-down roles as stated.
- **Against the notes:** p-48 labels and the 10000 intensity scale; p-51 1:10000 and the illegible "All Peptides: M.W. …, A: 1 - 1000"; p-52 20 aa, 0.03%, ~300/genome, red X on the native suppressor, cell-free panel, directed-evolution caption; p-53 4 Ub blocks, red caps on the blue 20S barrel, 7 green arrows, circular-economy quote; p-54 PROTAC scheme, ABT-929/CDK4/6/AR; p-55 ~35 candidates, phase list, the verbatim oncology quote and Liu et al. 2022; p-56 SEEDFOOD; s-13 6b/6c wording and the printed molar masses match exactly (F 165.192, G 75.067, K 146.19, A 89.094, E 147.130, L 131.175).

## Not verifiable

- Values the notes record as illegible: the unit of "1 - 1000" and the chemical mass range on p-51; the PROTAC table's Drug/Target/Sensor columns and most disease strings (p-55); p-48 m/z tick values and the green/blue spectra axes; the first words of the p-51 red annotation (theory flags these already).
- The exercise sheet prints **no answers** (s-13), so 68 couplings / 2⁶⁸ / 663.773 / 332.9 could not be compared with an official marking; they are re-derived from the sheet's own hint ("each growing chain either receives its amino acid or does not") and its printed molar masses. Whether the marker accepts 2ⁿ (rather than a truncated-chain count) is not determinable.
- "a margin of about two hydrogen bonds" (previous folding topic) and "Western-blot diagnostics … superseded by mass spectrometry" (antibody slides) appear in no note in s-08/s-09/s-10/s-13.
- Ubiquitin's true β-strand count and the real *E. coli* K-12 UAG count (~326) are not in the notes; both slide numbers are mutually inconsistent as flagged in Errors 2 and 3.
