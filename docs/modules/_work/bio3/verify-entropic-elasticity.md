# entropic-elasticity — verification

## Errors

1. **practice-entropic-elasticity.json — bio3-q-entropic-elasticity-4, solutionSteps[3]**: `k_spring = 4.28 × 10^-5 N/m` is wrong. Correct: 3 × 1.38e-23 × 300 / 2.88e-16 = **4.31 × 10^-5 N/m** (4.3125e-5). The file's own downstream numbers (|f| = 1.03 pN, W = 1.24e-20 J) follow from 4.31e-5, so only the printed stiffness is off.

2. **formulas-entropic-elasticity.json — bio3-f-entropic-elasticity-entropic-force, commonMistakes[0]**: "using p changes N l² by a factor 4". Wrong: substituting p for l and recomputing N = L/p gives N l² = L p, i.e. **half** the correct 2 L p (factor 2). dsDNA: N = 10/50 = 0.2, N p² = 500 nm² instead of 1000 nm²; ssDNA: N = 10/2.2 = 4.55, N p² = 22 nm² instead of 44 nm². A factor 4 appears only in a mismatched mix (correct N with p in l²).

3. **formulas-entropic-elasticity.json — bio3-f-entropic-elasticity-ss-vs-ds-dna-force, commonMistakes[1]**: "using p directly changes N l² by a factor 4 **and the ratio by 4**". The ratio part is wrong: f_ss/f_ds = (N_ds l_ds²)/(N_ss l_ss²) = (L l_ds)/(L l_ss) = p_ds/p_ss under **any** consistent l-vs-p convention, because the same factor cancels between the two molecules. So the ratio is unchanged (22.7 for the exam pair, 20 in example 2, 16.7 in practice 3); only the absolute forces come out 2× too large (N l² off by the factor 2 of item 2). The mistake that really changes the ratio is mixing conventions (one molecule with l = 2p, the other with l = p).

4. **examples-entropic-elasticity.json — bio3-e-entropic-elasticity-2, commonMistakes[1]**: same "force ratio by 4" claim → same correction as item 3. With p used consistently: N_ds' = 500/50 = 10, N l² = 2.5e4 nm²; N_ss' = 500/2.5 = 200, N l² = 1.25e3 nm²; ratio = 2.5e4/1.25e3 = **20 = p_ds/p_ss**, unchanged.

5. **practice-entropic-elasticity.json — bio3-q-entropic-elasticity-3, note**: "using p changes N l² by a factor 4" → factor 2 (item 2); the ss/ds force ratio is unaffected (item 3).

6. **theory-entropic-elasticity.json — random-coil statistics equation (block 2)**: the displayed chain "σ² = ⟨R²⟩ − ⟨R⟩² = ⟨R²⟩ − 0 = (1/3)N b²" is false as written: ⟨R²⟩ = N b², so ⟨R²⟩ − 0 = N b², not N b²/3. The per-component variance is σ² = ⟨R²⟩/3 = N b²/3. The caption of the same block states ⟨R²⟩ = N b², so the display and its own caption contradict. (The survey notes flag the slide's equation block as a best-legible reading.)

7. Minor — **formulas-entropic-elasticity.json — bio3-f-entropic-elasticity-entropic-force, workedExample**: quotes |f| = 1.4 pN for ssDNA at R = 5 µm with L = 10 nm with no caveat, although the same card's assumption ("Gaussian … R << L") and the theory's "Limits"/"Classic errors" both flag R = 5 µm >> L = 10 nm as outside the Gaussian regime; card 2 and the theory say to treat 60 fN as given data and rely on the p-ratio. Arithmetic is right; the extrapolation should be labelled as such.

8. Minor — **practice-entropic-elasticity.json — bio3-q-entropic-elasticity-3 and -4**: both need numerical constants the question text does not supply (k_B for q3's forces; k_B and N_A or R_gas for q4's molar values), whereas q1 explicitly states k_B = 1.38e-23 J/K and R_gas = 8.31 J/(mol K).

## Checks passed

- Example 1 (e-1): N = 120/1.5 = 80; ⟨R²⟩ = 80 × 1.5² = 180 nm², R_rms = 13.4 nm; N l² = 1.8e-16 m²; k = 1.242e-20/1.8e-16 = 6.9e-5 N/m; |f| = 6.9e-5 × 30e-9 = 2.07e-12 N = 2.1 pN; ΔS = −3 × 900/360 = −7.5 k_B = −62.3 J/(mol K); ½kR² = 3.1e-20 J = 18.7 kJ/mol. ✓
- Example 2 (e-2): l_ds = 100 nm, l_ss = 5 nm; N_ds = 5, N_ss = 100; N_ds l² = 5.0e4 nm² = 5.0e-14 m², N_ss l² = 2.5e3 nm² = 2.5e-15 m²; |f_ds| = 4.93e-14 N = 49 fN; |f_ss| = 9.87e-13 N = 0.99 pN; ratio = 20 = 50/2.5; L_ss,new = 500 × 20 = 10 µm (N' = 2000, N' l² = 5.0e4 nm², matching dsDNA). ✓
- Example 3 (e-3): N l² = 150 nm² = 1.5e-16 m²; ΔS = −3 × 400/300 = −4 k_B = −5.52e-23 J/K = −33 J/(mol K); ΔG_300 = 1.656e-20 J = 9.97 kJ/mol; k = 8.28e-5 N/m; |f| = 1.66e-12 N = 1.66 pN; W = ½kR² = 1.656e-20 J = ΔG; at 77 K ΔG = 4.25e-21 J = 2.56 kJ/mol, |f| = 4.25e-13 N = 0.425 pN (77/300 = 0.257). ✓
- Practice 1 (q-1): N = 100; ⟨R²⟩ = 400 nm², R_rms = 20 nm; N l² = 4.0e-16 m²; k = 1.2337e-20/4.0e-16 = 3.084e-5 N/m = 0.0308 pN/nm; |f| = 1.234e-12 N = 1.23 pN; ΔS = −6 k_B = −49.9 J/(mol K). ✓
- Practice 3 (q-3): l_ds = 100 nm, N_ds = 10, N l² = 1.0e5 nm² = 1.0e-13 m²; l_ss = 6.0 nm, N_ss = 166.7, N l² = 6.0e3 nm² = 6.0e-15 m²; |f_ds| = 3.70e-14 N = 37 fN; |f_ss| = 6.17e-13 N = 0.62 pN; ratio = 16.7 = 50/3.0; coil sizes 100√10 = 316 nm and 6√167 = 77.5 nm; 300/77.5 = 3.87 ≈ 3.9. ✓
- Practice 4 (q-4): N l² = 288 nm² = 2.88e-16 m²; ΔS = −3 k_B = −4.14e-23 J/K = −24.9 J/(mol K); ΔG_300 = 1.242e-20 J = 7.48 kJ/mol; ΔG_600 = 2.48e-20 J = 14.96 kJ/mol; |f_300| = 1.035e-12 N = 1.03 pN; |f_600| = 2.07 pN (file's 2.06 comes from 2 × 1.03; acceptable rounding); W = ½|f|R = ΔG. ✓ apart from item 1.
- Formula card 1 worked example: l = 4.4 nm, N = 2.27, N l² = 44 nm² = 4.4e-17 m²; coil l√N = 6.6 nm; |f| = 6.169e-26/4.4e-17 = 1.402e-9 N = 1.4 pN; dsDNA check = 6.17e-11 N = 61.7 fN ≈ the quoted 60 fN. ✓
- Formula card 2 worked example: N_ds l² = 1000 nm², N_ss l² = 44 nm²; ratio 1000/44 = 22.7 = 50/2.2; f_ss = 22.7 × 60 fN = 1362 fN = 1.4 pN. ✓
- Theory: N l² = 2 L p for both DNAs (1000 and 44 nm²); ratio 22.7 ≈ 23; 23 × 60 fN ≈ 1.4 pN; table values (N = 0.1 / 2.3, l = 100 / 4.4 nm) and the "one-line version" f = −3k_BTR/(N l²) all reproduce. σ², P(R), S = k_B ln P + C_α, the 1/e² independence criterion, the 2p ↔ Kuhn relation and the exam text of 2a/2b match the survey notes (p-09, ex3 p-2/p-3). ✓
- Physics: entropic force law and its derivation f = T ∂S/∂R; entropy loss −3k_B R²/(2N l²); W = ½fR = ΔG = −T ΔS; f ∝ T, R, 1/N, 1/l²; ΔS temperature-independent; enthalpic force near full extension — all correct as stated. ✓

## Not verifiable

- Slide p-09's ⟨f⟩ = −(k_B T/N b²) R (missing factor 3) and its "Key Point" paragraph are illegible in the survey transcript (notes flag the equation block as a best-legible reading), so the discrepancy with the entropic law cannot be settled against the original slide; the module flags the transcription rather than the physics.
- The 60 fN for the 10 nm dsDNA at R = 5 µm is exercise data (ex3 p-2), not a derived value; whether it is physically achievable cannot be checked here.
- The p-08 figures reused in the theory's "before and after" (ΔS ≈ −100 k_B ≈ −200 kJ/mol) are supported by the notes, but the slide's own working is illegible.
- The DTU Learn quiz answers (e.g. BIO3-04 for 2b) are not in the material, so the expected marking of 2b ("force increases") could not be cross-checked.
