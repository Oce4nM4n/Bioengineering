# misfolding-and-aggregation — verification

## Errors

**1. Wrong χ_c law: the square is missing.** `formulas-misfolding-and-aggregation.json`, id `bio3-f-misfolding-and-aggregation-critical-chi` (latex, both `rearrangements`, `workedExample`); `examples-…json` id `bio3-e-misfolding-and-aggregation-2` (i–iv); `practice-…json` id `bio3-q-misfolding-and-aggregation-4` (a); theory "Deeper" bullet ("χ_c ≈ ½(1+1/√N)").
Stated: χ_c ≈ ½(1+N^(−1/2)). Correct: **χ_c = ½(1+N^(−1/2))²**. Why: the spinodal conditions f″=0 and f‴=0 for the Flory–Huggins chain give φ_c = 1/(1+√N) and 2χ_c = (1+N^(−1/2))²; check N=1, which must reproduce the symmetric-mixture value χ_c=2 at φ_c=½ — the stated formula gives 1. Corrected numbers: N=30 → 0.699 (stated 0.591); 45 → 0.660 (0.575); 100 → 0.605 (0.550); 180 → 0.577 (0.537); 240 → 0.567 (0.532); 3487 → 0.517 (0.508).
Knock-on in example 2: at χ=0.55 **neither** segment demixes (0.55 < 0.577 < 0.660); Q must reach N ≥ 420 (not 100); excess χ_c−½ = 1/√N + 1/(2N) = 0.0773 (180) and 0.1602 (45), so "halves when quadrupled" becomes only approximate (ratio 0.48). Correct inversion: N ≈ 1/(√(2χ_c)−1)², not 1/(2χ_c−1)².

**2. Mixing free energy omits the polymer's 1/N entropy factor.** `formulas-…` id `bio3-f-misfolding-and-aggregation-lattice-mixing-free-energy` (latex, summary) and the theory "Deeper" block. Printed ΔG_mix/(RT) = φ_p ln φ_p + (1−φ_p) ln(1−φ_p) + χφ_p(1−φ_p) is the symmetric N=1 mixture. For an N-residue chain it must be **(φ_p/N) ln φ_p + (1−φ_p) ln(1−φ_p) + χφ_p(1−φ_p)**; the theory's next bullet says the entropy term is weighted by 1/N, contradicting the formula printed just above it. The card also lists N as a variable of a formula that never uses it. With the printed formula χ_c = 2 for every chain, so the χ_c(N) card cannot be derived from it; with the corrected form the two cards agree.

**3. The demixing criterion is the wrong law.** `formulas-…lattice-mixing-free-energy` (summary "whose sign says whether the solution stays one phase or demixes"; commonMistakes); theory "Deeper" ("If the sum is negative the solution mixes; if positive it demixes"); `examples-…` id `bio3-e-misfolding-and-aggregation-1` (prompt (ii), steps 3–4 and 6–7, answer); `practice-…` id `bio3-q-misfolding-and-aggregation-3` (prompt (i)(iii), steps 2–3 and 5, answer). The sign of ΔG_mix compares the mixture with unmixed pure components; it does not decide one phase vs two. Correct tests: spinodal f″=0 → φ_spin = ½(1−√(1−2/χ)); binodal = common tangent / equal chemical potential. For the printed (symmetric) formula: χ=3.00 → binodal 0.0707, spinodal 0.2113; χ=3.40 → binodal 0.0427, spinodal 0.1792.
So example 1's "demixing sets in at φ_p = 0.25" is merely the zero of ΔG_mix (true onset 0.0707); q-3's "0.133" likewise (true onset 0.0427, spinodal 0.1792); and q-3's bulk verdict **flips**: at χ=3.40, φ_p=0.05 lies above the binodal 0.0427, so that "bulk" solution demixes — it is not single-phase as answered. Example 1's "Independent route" bullet and q-3's (ii) also label the zero-of-ΔG_mix as "the critical chi": algebraically the same test, not independent, and it reuses χ_c for a different quantity than card 2. Spinodal χ at the compositions used: 13.0 (φ=0.04), 10.5 (0.05), 2.05 (0.42), 2.38 (0.30). Note also that χ=3.00/3.40 sit far above the module's own χ_c≈0.5–0.7, so the two lattice cards use incompatible models.

**4. Theory "Deeper" enthalpy sign.** "the third is the enthalpy of mixing, negative when protein–protein contacts are preferred" contradicts the next sentence and the module's convention (χφ_p(1−φ_p) > 0 for demixing; larger χ = less favourable protein–solvent contacts). Correct: the third term is the unfavourable enthalpy of mixing, positive for χ > χ_c; demixing is favoured when the total is positive. The same block names the correct criterion ("the binodal curve … equal chemical potential") while the cards use the sign rule.

**5. "The polymerised fraction rises as a steep sigmoid."** `practice-…` id `bio3-q-misfolding-and-aggregation-1`, answer (b); theory panel-D paragraph. Contradicts the module's own two-state model f_poly = 1 − c*/c_T, a concave hyperbola with a kink at c*, not a sigmoid. The sigmoid in panel D is the sickling response (fraction of cells sickled vs deoxy-HbS concentration); the polymerised fraction is monotone and saturating.

**6. Minor numerical overstatement.** `examples-…` id `bio3-e-misfolding-and-aggregation-3`, verification bullet 3: "25.8 g/L … a few per cent of the roughly 300 g/L of haemoglobin inside a red cell" → 25.8/300 = 8.6% (7.8% at MCHC 330 g/L); say ~8–9%, not "a few per cent".

**7. Minor.** `formulas-…lattice-mixing-free-energy`, commonMistakes: "chi_p and (1-chi_p) are both volume fractions" — chi_p is undefined; should be φ_p and (1−φ_p).

**8. Figure numbers not supported by the notes.** Theory captions "Slide Fig. 3 (Eaton and Burn, Blood 2017)" (p-16), "Slide Fig. 1 (Reed et al., Cell 2015, 162, 1406, 1417)" (p-17), "Slide Fig. 4 (Boueil et al., Nature Communications, 2019)" (p-61), "hub-and-spoke network of slide Fig. 3" (p-18). The notes number only the p-12 figures (Fig. 1–4); p-16, p-17 ("two figures"), p-18 ("three figure groups") and p-61 (panels A–D) carry no figure numbers. Cite the slide/page instead.

**9. Table fidelity.** The theory table lists 10 of slide 13's 13 rows without marking the three illegible rows as omitted (source: row 3 disease/protein/length, row 5 all cells, row 8 disease/protein illegible), and reverses the slide order of Fibrinogen Aα and Apolipoprotein A-I.

## Checks passed

- Lattice card worked example reproduces: entropy −0.2303 + −0.0948 = −0.3251; enthalpy 0.0495; total −0.2756; ΔG = −0.2756·8.314·298 = −683 J/mol (−0.68 kJ/mol); χ_demix = 0.3251/0.09 = 3.61 at φ_p=0.10.
- Example 1: state A −0.0527 → −136 J/mol; state B +0.0505 → +130 J/mol; trials −0.0551, −0.0204, −0.0039, +0.0002; sign-change root 0.2496; χ_c(0.04)=4.37, χ_c(0.42)=2.79.
- Example 2: √180=13.416, 1/√=0.0745, χ_c=0.537; √45=6.708, 0.1491, χ_c=0.575; inversion N≥100; excess 0.0373/0.0745; χ_c(60)=0.565, (100)=0.550, (120)=0.546 — all reproduce under the (wrong) formula of error 1.
- HbS card worked example: c=0.10 mM, c_poly=0.20 mM, fibres 2.0 µM, balance 0.10+100·0.0020=0.30 mM.
- Example 3: c=0.050 mM, c_poly=0.40 mM, fibres 1.6 µM (250·1.6e−6 = 4.0e−4 mol/L), f=88.9%, dilution to 0.040 mM → 0, doubling fibres needs +0.40 mM, mass 0.40e−3·64500 = 25.8 g/L, balance 0.050+250·0.0016=0.450 mM, c_T/c* = 9.
- Practice q-2: 0.18 / 0.57 mM / 14.25 µM; 76%; 0% on dilution to 0.12 mM; c_T=1.8 mM for 90%; 0.57e−3·64500 = 36.8 g/L; c_T/c*≈4.2.
- Practice q-3 arithmetic: −0.0370 → −91.7 J/mol; +0.1031 → +255.5 J/mol; trials −0.0191, −0.0018, +0.0108; interpolation 0.1329; χ_c(0.05)=4.18, χ_c(0.30)=2.91.
- Practice q-4 (a): 0.532 (N=240) and 0.591 (N=30) reproduce under the stated formula.
- Units: 0.0020 mM = 2.0 µM, 0.0016 mM = 1.6 µM, 0.01425 mM = 14.25 µM; mmol/L × g/mol → g/L (0.40→25.8, 0.57→36.8); ΔG/(RT)·R·T → J/mol; R=8.314 J/(mol K); M=64 500 g/mol (Hb tetramer 64.5 kDa).
- Source-fidelity (s-03 p-13): huntingtin 314–3487, Aβ 39–42, α-synuclein 140, TTR 147, lysozyme 129, apoA-I 167, ABri/ADan 30, PrP 253 all match the slide; structures disordered (huntingtin, Aβ, α-syn) and β-sheet-rich tetramer (TTR) / β-sheet rich (PrP) match. Poll 80.88% + 19.12% = 100%; Reed citation 162, 1406, 1417; amyloid definition quoted verbatim; ~10–14 filaments per bundle; Curling et al. 2018 / EyeRounds.org; Nature Rev Mol Cell Biol 2013; Alberti et al. 2021; Eaton & Burn Blood 2017; "synergised" typo confirmed by s-02.

## Not verifiable

- The exam-list claim ("Only E12 … is on the exam list, with no attached quiz item") — the three survey files (s-02, s-03, s-11) are slide-only batches (p-07–12, p-13–18, p-61–66) and contain no exam list.
- Figure numbering for p-16, p-17, p-18, p-61 (see error 8); all four are unnumbered in the notes.
- Panel D axis titles/ticks, phase-diagram axes, the concentration series above row A of p-17, all scale bars and colour-bar ticks: illegible in the notes, so the shape of the sigmoid and the concentration series cannot be checked against the slides.
- The three illegible rows of slide 13 (proteins and lengths) — unknown, so the theory's "generic neurodegeneration vs systemic" grouping of lysozyme/apoA-I/PrP rests on the legible rows plus outside knowledge, not on the slide.
- "A folded protein wins by only a few kJ/mol per residue": s-02 p-08 gives ΔS ≈ −200 kJ/mol for 100 aa (2 kJ/mol per residue) and marginal stability, so "a few" is approximate but consistent.
