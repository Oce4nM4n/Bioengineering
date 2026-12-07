# electrostatics — verification

## Errors

1. **theory-electrostatics.json — "Where the marks are lost" (mistake note), item (3).**
   Wrong: "Using 70 instead of 0.070 for the membrane voltage: it is −70 mV, and V enters the energy as V², so the error is a factor of 1000 in E."
   Correct: 70/0.070 = 10³ is the error in **V**; since E = ½CV², the error in **E is (10³)² = 10⁶**. Rewrite as "the error is a factor of 10³ in V, hence 10⁶ in E."
   Why it matters: the file contradicts itself — examples-electrostatics.json, bio1-e-electrostatics-2 commonMistakes, already states the correct "E goes as V², so the error is 10⁶".

2. **theory-electrostatics.json — "EX1 Q1b part v" details block: "a capacitor discharges in microseconds, whereas making ATP from ADP and phosphate takes milliseconds per turnover".**
   Wrong timescale for the capacitor being modelled. The discharge time constant of a cell membrane is τ = R_m·C_m (per-unit-area quantities; the area cancels) = (1–10 kΩ·cm²)(≈1 µF/cm²) ≈ 0.1–1 ms; ATP synthase turnover (10²–10³ s⁻¹) is ~1–10 ms. The membrane store is therefore at most about one order of magnitude faster, not three. Correct statement: "the membrane potential can be discharged and recharged on the membrane's RC time constant, of order a millisecond, with no chemical step; making ATP needs an enzymatic cycle of a few milliseconds."
   The survey notes contain no timing data, so "microseconds" is also unsupported by the source.

3. **practice-electrostatics.json — bio1-q-electrostatics-4, answer (c): "The capacitor is fast (microseconds, versus milliseconds per ATP turnover)".**
   Same error as item 2; use the RC-time-constant wording there too.

4. **theory-electrostatics.json — EX1 Q1b table caption: "The five sub-steps of EX1 Question 1b".**
   The table has seven rows covering sub-steps i–iv only (v is in the separate "part v" details block). Also the "Working" cell of row "iv. ATP that could pay for" reads "E ÷ 30 kJ per mole ATP" and omits the ×N_A step that turns moles into molecules; the printed result (≈ 1 × 10⁵ molecules) is right, but the stated route stops at moles. Caption should read "sub-steps i–iv (v below)", and the working should add "× 6.02 × 10²³ mol⁻¹".

## Checks passed

**ATP budget** (theory EX1 Q1a note, formula card bio1-f-electrostatics-atp-budget): E = 2000 kcal × 4.184 kJ/kcal × 0.5 = 4184 kJ/day; n = 4184/30 = 139.5 mol; m = 139.5 × 507 = 7.07 × 10⁴ g = 70.7 kg ≈ 70 kg; body pool 50 g = 0.0986 mol = 5.9 × 10²² molecules; turnover 7.07 × 10⁴/50 = 1414 ≈ 1400 per day. All as printed. 1 kcal = 4.184 kJ ✓.

**10 µm sphere** (theory table, ion-count card, excess-charge card): V = (4/3)π(5 × 10⁻⁶)³ = 5.236 × 10⁻¹⁶ m³ = 5.236 × 10⁻¹³ L; n(KCl) = 0.150 × 5.236 × 10⁻¹³ = 7.85 × 10⁻¹⁴ mol; N(K⁺) = 4.73 × 10¹⁰; A = 4πr² = 3.142 × 10⁻¹⁰ m²; C = (8.85e-12)(5)(3.142e-10)/(5e-9) = 2.78 × 10⁻¹² F = 2.8 fF; Q = 1.95 × 10⁻¹³ C; N_excess = 1.22 × 10⁶; rarity 1 per 3.9 × 10⁴ (printed 4 × 10⁴); E = ½CV² = 6.81 × 10⁻¹⁵ J = 1.66 × 10⁶ k_BT; ATP = 2.27 × 10⁻¹⁹ mol × 6.02 × 10²³ = 1.37 × 10⁵ ≈ 1 × 10⁵. All as printed.

**Example 1** (2.0 pL, 1.0 mM, 2 × 10⁸ /s): n = 2.0 × 10⁻¹⁵ mol; N = 1.20 × 10⁹; m = 1.01 × 10⁻¹² g = 1.0 pg; r_to = 0.166 s⁻¹; t_to = 6.0 s; per hour N = 7.2 × 10¹¹, n = 1.196 × 10⁻¹² mol, m = 6.06 × 10⁻¹⁰ g; E = 3.59 × 10⁻⁸ J; P = 9.97 × 10⁻¹² W ≈ 1.0 × 10⁻¹¹ W; per-ATP cost 3.0e4/6.02e23 = 4.98 × 10⁻²⁰ J → 3.59 × 10⁻⁸ J/h; 3600/6.0 = 600 pool-refills/h, matching 6.06 × 10⁻¹⁰/1.01 × 10⁻¹² = 598.

**Example 2** (axon r = 0.5 µm, L = 1.0 cm): A = 2πrL = 3.142 × 10⁻⁸ m² (end caps 2πr² = 1.57 × 10⁻¹², negligible); C = 2.78 × 10⁻¹⁰ F = 278 fF; Q = 1.95 × 10⁻¹¹ C; N_excess = 1.22 × 10⁸; E = ½CV² = 6.81 × 10⁻¹³ J = 1.66 × 10⁸ k_BT (cross-check ½QV = 6.83 × 10⁻¹³); ATP = 6.81e-13 × 6.02e23/3.0e4 = 1.36 × 10⁷; E/A = ½ε₀ε_rV²/d = 2.168 × 10⁻⁵ J/m²; A_axon/A_sphere = 3.14e-8/3.14e-10 = 100, so the 10 µm sphere stores 6.81 × 10⁻¹⁵ J (matches the 6.8 × 10⁻¹⁵ J quoted in part f).

**Example 3** (r = 4 µm): V = 2.681 × 10⁻¹⁶ m³ = 2.681 × 10⁻¹³ L; n = 4.02 × 10⁻¹⁴ mol; N(K⁺) = 2.42 × 10¹⁰; A = 2.011 × 10⁻¹⁰ m²; C = 1.779 × 10⁻¹² F; Q = 1.246 × 10⁻¹³ C; N_excess = 7.79 × 10⁵; σ = Q/A = 6.20 × 10⁻⁴ C/m² = ε_rε₀V/d; N_K⁺/N_excess = 3.11 × 10⁴; area per charge e/σ = 2.58 × 10⁻¹⁶ m² = 258 nm² (√258 = 16.1 nm spacing, as printed); doubled r → ×4 excess, ×8 ions, ratio 6.2 × 10⁴; E = 4.36 × 10⁻¹⁵ J = 1.06 × 10⁶ k_BT; ATP = 8.75 × 10⁴.

**Practice q1** (20 µm diameter, d = 4 nm, −60 mV): A = 1.257 × 10⁻⁹ m²; C = 1.390 × 10⁻¹¹ F = 13.9 fF; E = 2.50 × 10⁻¹⁴ J; ATP = 2.5e-14/3.0e4 = 8.33 × 10⁻¹⁹ mol → 5.02 × 10⁵ molecules.

**Practice q2** (r = 6 µm, d = 4 nm, −80 mV, 120 mM KCl): A = 4.524 × 10⁻¹⁰ m²; C = 5.00 × 10⁻¹² F; Q = 4.00 × 10⁻¹³ C; N_excess = 2.50 × 10⁶; V_cell = 9.048 × 10⁻¹⁶ m³ = 9.048 × 10⁻¹³ L; n = 1.086 × 10⁻¹³ mol; N(K⁺) = 6.54 × 10¹⁰; ratio 2.6 × 10⁴; doubled r → 1.0 × 10⁷ / 5.2 × 10¹¹ / 5.2 × 10⁴; E = 1.60 × 10⁻¹⁴ J; ATP = 3.21 × 10⁵.

**Practice q3 derivation**: E_sheet = σ/2ε and E_between = σ/ε (fields add inside, cancel outside) ✓; V = σd/(ε₀ε_r) and C = ε₀ε_rA/d ✓; E = ∫₀^Q V dQ = Q²/2C = ½QV = ½CV², the ½ from the mean voltage V/2 ✓; r_in = 4.995 µm, A_in/A_out = (4.995/5)² = 0.998 → flat to 0.2 % ✓; E/A = ½ε₀ε_rV²/d = 2.17 × 10⁻⁵ J/m², independent of cell size ✓; non-polar tails → poor dielectric, ε_r ≈ 5 vs ≈ 80 for water ✓.

**Units and conversions**: 1 kcal = 4.184 kJ; 30 kJ/mol = 3.0 × 10⁴ J/mol; 5.236 × 10⁻¹⁶ m³ = 5.236 × 10⁻¹³ L; 70 mV → 0.070 V; 2.58 × 10⁻¹⁶ m² = 258 nm²; 1.01 × 10⁻¹² g = 1.0 pg; F ↔ fF. All consistent; every answer's unit matches the quantity asked for.

**Physics**: C = ε₀ε_rA/d, V = Q/C, E = ½CV² = ½QV are the right laws; the ½ belongs to the charging process; scaling N_excess ∝ r² vs N_K⁺ ∝ r³ correct in both example 3 and practice q2; "forgetting ε_r" and "dropping the ½" are genuine failure modes; ATP synthase direction (proton gradient → rotation → ADP + Pi → ATP; reverse = hydrolysis pumping protons out) correct.

**Against the source (s-06/s-07/s-14)**: slide 35 red title and the three energy stores (ion gradients / fat-starch / ATP-NADH) ✓; ATP-synthase figure labels membrane, permeation, proton, ADP + Pi, ATP ✓; slide 36 amphiphile morphologies liposome / micelle / bilayer sheet as described ✓; "Parallel plate capacitor" sketch (beige rectangle, red + row, blue − row, bracket under "Plate area A", no numbers) ✓; "Membrane Potentials, Coefficients" colour bar teal→green→pink/magenta with illegible ticks/labels ✓ and the theory correctly declines to quote them; equilibrium-vs-steady-state poll statements on flux and detailed balance ✓; exercise-sheet constants (N_A, e, ε₀, k_BT), 2000 kcal/day, half to ATP, 30 kJ/mol, 507 g/mol, 50 g pool, −70 mV, 10 µm cell, 150 mM KCl, d = 5 nm, ε_r = 5, E = CV²/2 and "one or two significant figures" all supported ✓.

## Not verifiable

- Formula id `bio1-capacitor` (referenced by practice q1, q3, q4) is not defined in formulas-electrostatics.json; the file that defines it was outside the allowed read set.
- The ATP-synthase conformational states (open / loose / tight) and "the catalytic head turns ADP + Pi into ATP": s-06 records several small labels in that diagram as illegible, so these cannot be checked against the slides; they are standard textbook mechanism, not slide content.
- Discharge and turnover times (Errors 2–3): no timing data anywhere in the notes.
- Example 1's benchmark "10¹³ cells × 10⁻¹¹ W = 100–300 W, right order for a resting adult": external knowledge, not in the notes, and it assumes every cell sustains that ATP-synthesis rate.
- Live-poll correct answers: s-07 records the poll results as never populated (##.##% placeholders), so the theory's reading of the poll cannot be checked against an answer key (the theory leaves statement 3 unaddressed).
- Colour-bar tick values, row labels and red captions on slide 36: illegible per s-07; nothing quoted, so nothing to verify.
- The quiz answer key for BI01-01…BI01-05: the notes contain no expected answers, only the questions.
