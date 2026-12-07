# microbial-taxonomy — verification

## Errors

1. `src/bio5/parts/formulas-microbial-taxonomy.json` — id `bio5-f-microbial-taxonomy-molecular-clock`, field `workedExample` (and the same value in `answer`): the split age is given as "t = 5.5 x 10^6 years".
   - Correct value: **5.6 x 10^6 years** (5.56 x 10^6 exactly).
   - Why: the example rounds d = 12/900 = 0.01333... to 0.0133 *before* dividing, and 0.0133/(2 x 1.2 x 10^-9) = 5.54 x 10^6. Carrying d unrounded gives t = (12/900)/(2.4 x 10^-9) = 5.556 x 10^6, which at the 2 significant figures of r = 1.2 x 10^-9 is 5.6 x 10^6. Rounding d early is the cause. (Rounding-level, ~1 %.)
   - The related figure in `commonMistakes` is unaffected: t = d/r = 0.01333/1.2 x 10^-9 = 1.11 x 10^7 = 11 million years, as printed.

No other disagreement was found. Every other numeric claim in the theory, the three formula cards, the three worked examples and the four practice questions was re-derived independently and matched.

## Checks passed

Slide-sourced numbers (against survey notes s-02/s-03/s-08):
- Bacteria on Earth = 5 x 10^30 = "five million trillion trillion" (p-07); size split: >1 µm larger eukaryotes (p-10), ~<1 µm bacteria/yeast/filamentous fungi (p-17).
- p-46 matrix: eukaryote block 0.29 / 0.33 / 0.36 (S. cerevisiae, L. minor, T. cell); bacteria block 0.21–0.38 (E. coli, C. limicola, B. firmus, C. diphtheriae, Aphanococcus 6714); archaeal block mostly 0.24–0.32 with max 0.51 (Methanobacterium, M. ruminantium, Methanobacter, M. barkeri); between-kingdom mostly 0.05–0.13; row 9 has a column header but no row label; citation PNAS 74(11):5088–5090, Nov 1977. Matrix is symmetric (0.29/0.33/0.36 appear in both triangles), so "S_AB = S_BA" holds.
- p-45: 5'→3' mRNA, AUG paired with UAC at the P site, E/P/A sites, Shine–Dalgarno, 16S/18S, 1977. p-47: >20 electron acceptors (Fe3+, SO4^2-, NO3-). p-43: no scale bar, branch length = evolutionary distance, root node "LU / Origin of life", red ellipse on Animalia.
- Ultrastructure inventories of the labelled bacterium, yeast and septate hypha match the p-17 labels exactly.

Arithmetic re-derived (formula cards):
- Molecular clock card: d = 12/900 = 0.0133; 2r = 2.4 x 10^-9; t = 5.56 x 10^6 (see Errors); doubling check t = d/r = 1.11 x 10^7.
- S_AB card: 40x10 + 25x20 = 400 + 500 = 900; chance baseline 10^2 + 20^2 = 100 + 400 = 500; 900/500 = 1.8x.
- d = D/L card: 45/1500 = 0.03 = 3.0 % difference, 97.0 % identity.

Arithmetic re-derived (examples):
- Ex 1: 45/1500 = 0.030; t = 0.030/(3.0 x 10^-9) = 1.0 x 10^7 (10 Myr); d_PR = 75/1500 = 0.050; r = 0.050/(5.0 x 10^7) = 1.0 x 10^-9; t = 0.030/(2.0 x 10^-9) = 1.5 x 10^7 (15 Myr); d(60 Myr) = 2 x 1.0 x 10^-9 x 6.0 x 10^7 = 0.12; D = 0.12 x 1500 = 180 sites; identity = 88 %; error case t = d/r = 30 Myr; per-lineage route 0.015/1.5 x 10^-9 = 1.0 x 10^7.
- Ex 2: 9/450 = 0.020 → 98.0 %; 45/1500 = 0.030 → 97.0 %; analyst 9/1500 = 0.006 → 2.5 x 10^6 vs correct 0.020/(2.4 x 10^-9) = 8.33 x 10^6 → 8.3 x 10^6; ratio 0.30; correct/wrong = 3.33 → "3.3x too young"; 99.4 % identity for d = 0.006; 0.020 x 1500 = 30 sites.
- Ex 3: S = 36x12+22x10+9x6 = 706, 9x10+5x5 = 115, 4x8+2x4 = 40; baselines 280 / 125 / 80; R = 2.52 / 0.92 / 0.50; one extra A-C coincidence adds 10 → 125 = chance (R = 1.0).

Arithmetic re-derived (practice):
- Q1: 37/1480 = 0.025 = 2.5 % → 97.5 % identity; window 1/200 = 0.005 = 0.5 % → 99.5 %.
- Q2: 36/1200 = 0.030; t = 0.030/2.4 x 10^-9 = 1.25 x 10^7 = 12.5 Myr; per side d/2 = 0.015 → 12.5 Myr; no-factor-2 case 2.5 x 10^7 = 25 Myr (2x too old); 60/1200 = 0.050; r = 0.050/(4.0 x 10^7) = 1.25 x 10^-9; re-dated t = 0.030/2.5 x 10^-9 = 1.2 x 10^7 = 12.0 Myr.
- Q3: S = 48x16+30x12+10x8 = 1208, 8x10+5x7 = 115, 5x9+3x5 = 60, 14x10+9x7 = 203; baselines 464 / 149 / 106 / 149; R = 2.60 / 0.77 / 0.57 / 1.36; ranking B1-B2 > A-E > B1-A > B1-E; 115 + 3x10 = 145 < 149, so n >= 4 to exceed chance (155).

Units and physics: every t is in years, r in substitutions per site per year, d/S_AB dimensionless, D in sites, identity in %; the factor 2 is applied consistently and no 10^3/10^6 slippage occurs. The three laws used (t = d/(2r) for two diverged lineages, d = D/L, S_AB = sum N_ij N'_ij) are the correct ones for the situations described; the neutral-substitution and equal-rate assumptions match the formulas, and the saturation and selected-gene failure modes are correctly described.

## Not verifiable

- The actual wording of p-44's "four requirements and two assumptions" is not in the survey notes — s-08 records only the count (4 requirements, 2 assumptions) and the clock logic. The items listed in the theory, the molecular-clock card and practice Q4 are self-consistent with each other but cannot be checked against the slide.
- Bacteria-block minimum: the notes' summary gives 0.21–0.38 for rows 4–9, but the transcribed rows contain 0.19 and 0.20 inside that block and the row/column alignment of the transcription is garbled; the notes flag only the archaeal digits as uncertain. The theory and cards repeat 0.21–0.38 as the notes' summary states, so the exact minimum is unresolved rather than wrong.
- The identity of row 9 (unlabelled in the slide) is unknown; the theory says so.
- The exercise clock rates (1.0, 1.2, 1.25, 1.5 x 10^-9 subs/site/yr), alignment lengths (450 / 900 / 1200 / 1480 / 1500 nt) and all oligonucleotide counts are invented for the questions; no slide supplies them. They are internally consistent and dimensionally correct, and the rates are the right order for 16S rRNA, but they cannot be verified against the source.
- "0.75 limit for a usable pairwise alignment" (example 2 verification) is a general alignment criterion, not a slide claim.
- Practice Q3(c)'s inference that archaea + eukaryota are closest to each other is a reading of the invented data (R_AE = 1.36 is the only off-diagonal pair above chance). The notes do not state it for p-46, though the transcribed row 3 values against the archaeal block (0.20, 0.21, above the 0.05–0.13 between-kingdom band) are weakly consistent with it.
- Slide images were not re-read (per instructions); figure fidelity was checked only against the survey descriptions of p-09, p-17, p-43, p-45 and p-46.
