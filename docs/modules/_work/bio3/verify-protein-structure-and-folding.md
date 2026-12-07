# protein-structure-and-folding — verification

## Errors

1. **theory** (forces table row "Chain entropy"; entropy equation block): "\(\Delta S \approx -100 k_B \approx -200\) kJ/mol" states an entropy in kJ/mol. \(\Delta S\) is entropy: \(-100 k_B = -1.38\times10^{-21}\) J/K per chain \(= -0.83\) kJ/(mol·K); the exact value for n=100, q=3 is \(-n k_B\ln 3 = -109.9 k_B = -0.91\) kJ/(mol·K). The slide's "−200 kJ/mol" is roughly the *free-energy* term \(-T\Delta S\) (298 K × 0.83 kJ/(mol·K) ≈ 250 kJ/mol), not \(\Delta S\). Card `bio3-f-…-folding-entropy-penalty` says exactly this in commonMistakes, so the theory contradicts its own formula card; the theory also contradicts its own exam note ("E5 … \(\Delta S \approx -n k_B\ln 3\)").

2. **formulas**, `bio3-f-protein-structure-and-folding-folding-entropy-penalty`, headline latex: the chain "≈ −100 \(k_B\) ≈ −0.91 kJ/(mol·K)" is wrong at the second step — −100 \(k_B\) = −0.83 kJ/(mol·K); −0.91 kJ/(mol·K) = −109.9 \(k_B\). Correct: \(\Delta S = -n k_B\ln 3 = -109.9 k_B = -1.517\times10^{-21}\) J/K per chain = −0.914 kJ/(mol·K).

3. **formulas**, same card, variable \(k_B\): unit field says "J/mol/K" but the description leads with 1.381×10⁻²³ J/K per molecule. Card 3's \(\Delta H + n k_B T\ln q\) is molar (kJ/mol), so the two k_B's must be labelled distinctly; as written a reader can plug the per-molecule value into a kJ/mol equation.

4. **formulas**, `bio3-f-…-folding-free-energy`, workedExample.answer: "about −1.3 kJ/mol per residue … (a few hydrogen bonds' worth, since one H-bond is worth 20–25 kJ/mol)". −1.3 kJ/mol per residue is ~1/20 of *one* hydrogen bond. The "few H-bonds" figure is the whole-protein 128 kJ/mol (≈5–6 bonds). Reword so the per-residue number is not equated with H-bonds.

5. **formulas**, `bio3-f-…-folding-free-energy`, rearrangements[T].note: calls \(T = (\Delta H-\Delta G)/\Delta S\) the melting temperature. Melting is where \(\Delta G = 0\), i.e. \(T_m = \Delta H/\Delta S\); the rearrangement is the melting point only for \(\Delta G=0\).

6. **examples**, `bio3-e-protein-structure-and-folding-3`, steps[4]: "the three backbone-adjacent H–H contacts … where the favourable energy of the lattice fold comes from". In Dill's lattice model, chain-adjacent H–H pairs are already touching in the unfolded chain, so they give no folding drive; the favourable energy comes from *new, non-local* H–H contacts between residues far apart in the sequence. (The count 2+1=3 is right for the definition used; the causal claim is backwards. Same issue in `bio3-q-…-1`, which defines the metric as "backbone-adjacent H–H contacts" — that is not the model's energy term.)

7. **examples**, `bio3-e-protein-structure-and-folding-2`, verification[3]: "one point mutation (1–5 kJ/mol) can flip the sign of ΔG". This 150-residue chain's whole-chain stability is 56.7 kJ/mol, so a 1–5 kJ/mol mutation changes ΔG by 2–9 % and cannot flip its sign. Marginal-to-that-degree applies to domains of ~10 residues, not to this chain.

8. **practice**, `bio3-q-protein-structure-and-folding-1`, answer (d): "f_H = 0.56 is typical of a soluble protein, so inside a larger protein it would be surface-exposed" does not follow. A contiguous hydrophobic run of 4 (Gly–Val–Leu–Trp) is normally buried in a core in a soluble protein; overall hydrophobic fraction does not dictate surface exposure.

9. **theory**, side-chain class table: only 19 of the 20 standard residues appear — **Cys** is in no row, although the caption presents the table as the four side-chain classes.

10. **theory**, HP-model figure caption: attributes to "slide 10, Figure 1" a bead ring with a heavy-line backbone. The notes describe that figure as a top row of four P beads above a lattice region with grey grid lines, plus the red "Exercise 5" annotation box. The SVG is a redraw, so the caption should say "schematic" and drop the unsupported "heavy line" detail.

11. **theory**, HP-model paragraph: "both counts grow exponentially with chain length" is read off a **log–log** plot, where a straight line means power-law growth (exponential growth curves on log–log). The notes' page-concept line does say "grows exponentially", so attribute it to the slide's claim, not to the plot's shape.

12. **theory**, "chain-entropy handover" details block: one sentence uses two symbols for the segment length — "N segments of Kuhn length *l*", then \(\langle R^2\rangle = \tfrac13 N b^2\) and \(f = -k_B T\cdot 3R/(N l^2)\). Use one symbol for the segment/Kuhn length throughout (the slide prints both b and l; they are not interchangeable in the notes).

## Checks passed

- 3^100: log10 = 100 × 0.4771 = 47.71 → 5.15×10^47 — theory equation, card 1 latex/step 1, card 2 step 1.
- One state per ns over 5.15×10^47 states = 5.15×10^38 s; ÷3.156×10^7 s/yr = 1.63×10^31 yr (>10^25 yr slide figure) — card 1 worked example.
- 4^120: log10 = 72.25 → 1.77×10^72 (cross-route 2^240 = 1024^24 = 10^72.25); ÷10^12 s⁻¹ = 1.77×10^60 s = 5.6×10^52 yr; ÷1.4×10^10 yr = 4.0×10^42 — example 1(a)–(c).
- One-hour limit: ln(3.6×10^15)/ln 4 = 35.82/1.3863 = 25.8 → 25 residues; 4^25 = 1.13×10^15 → 1.1×10^3 s (fits), 4^26 = 4.50×10^15 → 4.5×10^3 s = 1.25 h (does not) — example 1(d).
- 5^60: log10 = 41.94 → 8.67×10^41; ÷10^9 = 8.67×10^32 s = 2.75×10^25 yr; ÷1.4×10^10 = 1.96×10^15; 1-minute limit ln(6×10^10)/ln 5 = 24.82/1.6094 = 15.4 → 15; 5^15 = 3.05×10^10 → 30.5 s (fits), 5^16 = 1.53×10^11 → 153 s (does not) — practice 2(a)–(d).
- n=150, q=3: ΔS = −150×8.314×1.0986 = −1.370×10^3 J/(mol·K) = −9.13 J/(mol·K) per residue; −TΔS = +408.3 kJ/mol; ΔG = −465 + 408.3 = −56.7 kJ/mol = −0.38 kJ/mol per residue; T_m = 465/1.370 = 339 K = 66 °C; 56.7/22.5 = 2.5 H-bonds; dΔG/dT = +1.370 kJ/(mol·K) → 13.7 kJ/mol per 10 K = 24 % of 56.7; back-substitution ΔG(339 K) = −465 + 464.4 ≈ 0 — example 2(a)–(e).
- n=240, q=4: ΔS = −240×8.314×1.3863 = −2.766×10^3 J/(mol·K) = −11.53 per residue; −TΔS = +824.3 kJ/mol; ΔG = −35.7 kJ/mol = −0.149 per residue; T|ΔS|/n = 3.43 vs |ΔH|/n = 3.58 kJ/mol per residue; T_m = 860/2.766 = 311 K = 38 °C; 35.7/22.5 = 1.6 H-bonds; 10 K → 27.7 kJ/mol = 78 % of 35.7; 13 K → melting — practice 3(a)–(e).
- n=100, q=3: S = k_B ln(3^100) = 109.9 k_B = 1.517×10⁻²¹ J/K per chain; ×6.022×10^23 = 914 J/(mol·K) = 0.914 kJ/(mol·K) = 9.14 J/(mol·K) per residue — card 2 worked example (all four numbers agree).
- n=100 card: −TΔS = +272 kJ/mol, ΔG = −400 + 272 = −128 kJ/mol = −1.28 kJ/mol per residue — card 3 worked example.
- HP strings: Ala–Val–Leu–Ser–Lys–Phe–Glu–Trp–Gly → H H H P P H P H H, f_H = 6/9 = 0.67, adjacent H–H contacts 2+1 = 3 — example 3; Gly–Val–Leu–Trp–Ser–Lys–Glu–Pro–Asn → H H H H P P P H P, f_H = 5/9 = 0.56, 3 contacts, net charge (+1 Lys, −1 Glu) = 0 at pH 7 — practice 1. Class assignments match the theory table in both.
- Slide-supported claims confirmed against the notes: Anfinsen 1916–1995 and the 1972 Chemistry Nobel; 100 aa with 3 states, ~1 ns to explore states, >10^25 yr to enumerate all; H-bond 20–25 kJ/mol and folded vs denatured differing by ~2 bonds; ΔS ≈ −100 k_B; Dill 1985, 32-bead enumeration with ~2 % unique ground state, log–log axes 1e-1…1e-5 and 1e0…1e3, NP complete; ≤50 % of eukaryotic proteins with IDR regions; induced fit + conformational selection labels.
- Units check out throughout: states/(states·s⁻¹) = s; s/(3.156×10^7 s·yr⁻¹) = yr; kJ/(mol·K)×K = kJ/mol; per-residue values obtained by dividing molar totals by n (no 10³/10⁶ slips found).

## Not verifiable

- Whether the force \(f = -3k_B T R/(N l^2)\) in the theory matches slide 9: the notes' p-09 equation block is explicitly a best-legible, ambiguous reading, and the transcribed slide force is \(\langle f\rangle = -(k_B T/N b^2)R\) (no factor 3). The factor-3 form is the standard Gaussian-chain result obtained by differentiating the slide's own \(P(R)\), but the 3-vs-no-3 and the b/l naming must be checked against the slide image.
- ssDNA 2.2 nm / dsDNA 50 nm persistence lengths and the 10 nm contour length in the handover block: absent from the notes, which record only that Exercise 2 compares ss- and dsDNA entropic statistics.
- Exam items E5, E7–E11 and quiz item B16 with the peptide Y W E D K F R L: the notes contain no exam list or quiz items, so their wording and the HP letters for that peptide cannot be checked.
- "real folding takes microseconds to seconds", "folded state wins by only a few kJ/mol per residue", "soluble proteins are roughly half hydrophobic": consistent with standard texts but not stated in the notes, so not slide-attributable as written.
- The slide's own "≈ −200 kJ/mol": only the transcribed text is available (no image), so the exact quantity the lecturer used for it cannot be read; error 1 is a reinterpretation of that figure, not a reading of the slide.
