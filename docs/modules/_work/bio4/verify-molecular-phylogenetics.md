# molecular-phylogenetics — verification

## Errors

1. `formulas-molecular-phylogenetics.json`, id `bio4-f-molecular-phylogenetics-needleman-wunsch`, workedExample step 3 — traceback narrative wrong. It lists only "G matched to G", "C against a gap", "A matched to A" (2 matches + 1 gap = +1) while the answer claims 3 matches + 1 gap = 2. Correct path: (3,4)→diag(2,3) pairs **T–T**; →diag(1,2) pairs **G–G**; →**left**(1,1), C column gapped (this step is a LEFT move, not a diagonal); →diag(0,0) pairs **A–A**. Score 2 and strings ACGT / A-GT are correct; only the narration is wrong.

2. Index letters swapped between theory caption and formula card. `theory-molecular-phylogenetics.json` (equation caption) and `formulas-…` (variables) define a_i = "ith residue of the top sequence", b_j = "jth residue of the left sequence", yet also i = row index ("prefix length along b"), j = column index ("prefix length along a"). Both cannot hold: with i = row (left sequence), j = column (top sequence) the diagonal term is s(a_j, b_i), the up step S_{i-1,j}+g gaps the row residue b_i, the left step S_{i,j-1}+g gaps the column residue a_j. Theory's caption ("gap b_j (up) or gap a_i (left)") has the same swap. `examples-…json` uses the coherent convention ("up = left residue against a gap, left = top residue against a gap").

3. `theory-molecular-phylogenetics.json` — the slide matrix is not what the stated recurrence produces, and the table caption endorses the slide's arithmetic. Correct NW matrix (top GCATGCG, left GATACA; +1/−1/−1): row A4 = −2,−2,**0**,1,1,0,**−1** (slide: −2,−2,−1,1,1,0,0); row C5 = −3,−1,**−1**,0,0,**2**,**1** (slide: −3,−1,0,0,0,3,0); row A6 = −4,−2,**0**,−1,−1,1,**1** (slide: −4,−2,−2,−1,−1,1,0). True largest cell = 2 (at (T,T) and (C,C)), not 3; true optimal global score = **1**, not 0: GCATGCG / G-ATACA = 4 matches (+4) + 3 mismatches (−3) + 1 gap (−1) = +1. So "maximum cell value 3" and "final (bottom-right) cell 0 = the score of the optimal global alignment" are wrong. (The transcription itself is faithful: all 42 cells match s-02.md.)

4. `examples-molecular-phylogenetics.json` id `…-3` and `practice-molecular-phylogenetics.json` id `…-3` — the distance sets are not consistent with one clock on the topology the modules themselves derive, and the "yes, consistent" answers ignore it. Example 3: on (E1,(A1,((B1,B2),B3))) the MRCA of A1 and E1 is the same root that d(B1,E1)=47 % dates at 2350 Myr, yet d(A1,E1)=38 % gives 1900 Myr (450 Myr / 19 % conflict); the A1 node is 1500 Myr from d(B1,A1)=30 % but 1650 Myr from d(B3,A1)=33 %. q3: the root is 4000 Myr from d(Y,W)=d(Y,C)=40 %, 3800 Myr from d(Y,F)=38 %, 3200 Myr from d(Y,T)=32 %; the Trout node is 2000 Myr from d(T,W)=20 % but 1800 Myr from d(T,F)=18 %. Correct answer to (c): node *ordering* is consistent, but the distances cannot all be true on one clock, so the dates cannot all be right.

5. `practice-molecular-phylogenetics.json` id `bio4-q-molecular-phylogenetics-4`, solutionSteps step (d): "t=d/k" is unit-inconsistent with the module's own clock card (k in %/Myr, d in substitutions per site). Correct: t = d/(2μ) as the card itself states, or t = c/k with c = 100 d.

6. `theory-molecular-phylogenetics.json` — "The inset spectrum peaks once, at 508 nm — the haemoglobin Soret band." s-02.md prints only a single peak at 508 nm with no band name; the haemoglobin Soret band is ≈415–430 nm (508 nm is in the Q-band region). Unsupported by the source and wrong.

7. `theory-molecular-phylogenetics.json` — the LUCA cell contents list includes "protein folding". In s-02.md "Protein folding" is one of the nine boxes of the left gene-cluster network figure, not a component of the reconstructed cell (cell contents printed: ADP/AMP, MreB-shaped element, CO2→acetyl-CoA, CO2→pyruvate, Oxaloacetate, 3-Malate, fumarate←succinate, N2 + nitrogenase/hydrogenase, Nucleotide metabolism, Metabolism, Ribosome, Glycolysis/gluconeogenesis, Fatty acids+ammonia, Leu/Val/…/Ile + Aminoacyl-tRNA synthetase, DNA polymerase, RNA ligase).

8. Minor, repeated in theory note, formulas assumption and formulas commonMistakes: "fibrinopeptides and cytochrome c differ by roughly an order of magnitude in slope". Slide numbers give >200 % at ~200 Myr (k > 1 %/Myr) vs 70 % at 1400 Myr (k = 0.05 %/Myr) = factor ≥ 20, i.e. more than an order of magnitude.

## Checks passed

- NW example 1 (GCATU/GCAT, 4x5) recomputed cell-wise: G 1,0,−1,−2,−3; C 0,2,1,0,−1; A −1,1,3,2,1; T −2,0,2,4,3. Global S45 = 3; largest cell 4 at S44; traceback GCATU / GCAT−; 4 matches + 1 gap = +3. Five single-gap alternatives by hand: −5, −3, −1, +1, +3 → max 3.
- Formula-card NW example (ACGT/AGT): edges 0,−1,−2,−3,−4 and 0,−1,−2,−3; S11 = 1, S12 = 0, S23 = 1, S24 = 0, S33 = 0, S34 = 2 → answer 2; ACGT / A-GT = 3 − 1 = 2.
- Practice q1 (ACAG/ACA): S11 1, S12 0, S13 −1, S14 −2; S21 0, S22 2, S23 1, S24 0; S31 −1, S32 1, S33 3, S34 2 → global 2, largest cell 3 at S33, ACAG / ACA− = 3 − 1 = 2.
- Slide matrix transcription: all 42 cells, origin 0, max 3 at (row A, col C), bottom-right 0 — match s-02.md exactly (see error 3 for the arithmetic).
- Clock: 70/1400 = 0.05 %/Myr; 30/0.05 = 600 Myr; 32/800 = 0.040 %/Myr; 120/0.040 = 3000 Myr; 120/0.05 = 2400 Myr; Δ = 600 Myr = 20 % underestimate; 190/1000 = 0.19 %/Myr; 38/0.19 = 200 Myr; 0.19 x 200 = 38.
- Example 3: mean distances E1 45.75, A1 33, B3 27, B2 24, B1 23.25 → E1 outgroup; dates 4/0.02 = 200, 12/0.02 = 600, 30/0.02 = 1500, 47/0.02 = 2350 Myr; ordering 200 < 600 < 1500 < 2350; four-point sums 37/43/43 → B1,B2 sisters.
- q3: means Yeast 37.5, Trout 22.5, Frog 18, Whale/Chicken 17.5 → Yeast outgroup; four-point 20/28/28 → {W,C}|{F,T}; dates 2/0.01 = 200, 8/0.01 = 800, 20/0.01 = 2000, 40/0.01 = 4000 Myr; 4000 < 4200 (LUCA).
- Units: (%/Myr)·Myr = %; d/(2μ) in Myr; k = 100·2μ consistent with c = 100d; score points dimensionless; MY/Mr/Myr used consistently.
- Slide transcriptions vs s-02.md: "Ca 4 billion yrs"; node labels + legend colours; variability 0,1,2,3 and 4723 indels; residue indices 49/48/48/49/48/48/50, 99/99/98/99/98/99/100, 142/142/141/142/142/141/143 (none for Carp); distance axis 0–0.5, root ≈0.03, nodes 0.32/0.42/0.45/0.50; three protein lines and slopes; y 0–220, x 0–1400; genome sizes 482–507 (eel 482, sole 487, anole 491, platypus 492, human 495, 500s, 501–507); 508 nm; 4.2 Ga; ca. 300 Myr; Moody et al. 2024; nine gene-cluster box names; MreB element; Leu/Val/…/Ile column; pink/green endosymbiosis arcs.

## Not verifiable

- Unit of the globin cladogram's "phylogenetic distance" axis (0–0.5): not printed in s-02.md; the module asserts substitutions per site.
- Whether error 3 is a slide typo or a misreading: s-02.md transcribes the cells verbatim and the module matches it exactly, so the origin of the slip cannot be settled from the material available.
- The seven globin cladogram silhouettes carry no labels (tip→species mapping unchecked); likewise the illegible mammal-radiation labels, "Stauro…atales" and the cut-off LUCA-cell labels.
- "4723 insertions/deletions" and the variability descriptors are approximate in the source (module hedges correctly); per-column red/blue conservation counts are not printed.
