# enzyme-catalysis — verification

## Errors

1. **theory-enzyme-catalysis.json — note "What the examiner asks" (exam variant), bullet E3: "16 H₂ per 2 NH₃ for Haber–Bosch" is wrong.** N₂ + 3 H₂ → 2 NH₃ (slide/exercise ex3 p-3), so the industrial route needs **3 H₂ per 2 NH₃** (1.5 H₂ per NH₃). "16" is the ATP count for nitrogenase and has been copied onto the H₂ line. A student who memorises 16 H₂ per 2 NH₃ has the reaction stoichiometry wrong.

2. **formulas-enzyme-catalysis.json, id `bio3-f-enzyme-catalysis-catalyst-mass`: unit error (factor 10⁶) in the card's own algebra.** With the units it declares — ṁ_NH3 in g/h, M in g/mol, a in µmol/(g·h), m_cat in g — `ṁ/(M·a)` has units g·mol/µmol, not g: the µmol→mol factor is missing. Correct forms: m_cat = ṁ_NH3·10⁶/(M_NH3·a) [g]; ṁ_NH3 = M·a·m_cat·10⁻⁶; a = 10⁶·ṁ_NH3/(M_NH3·m_cat). Also the variable `n_NH3` is declared as "µmol" but must be **µmol/h** (it is an hourly amount). The card's worked example (1.96×10⁶ g) and the theory text do the conversion correctly, so only the printed formula is wrong — but the formula is what a student rearranges.

3. **examples-enzyme-catalysis.json, id `bio3-e-enzyme-catalysis-2`, commonMistakes[0]: "Using 16 ATP per NH3 instead of 8, which doubles the biological cost to 480 kJ/mol and flips the comparison."** 16 ATP/NH3 gives 480 kJ/mol, which is still *below* the plant's 493 kJ/mol, so the comparison does not flip — it becomes a near-tie (493/480 = 1.03 instead of 2.05). Correct statement: it halves the margin (2.05× → 1.03×), it does not reverse it.

4. **theory-enzyme-catalysis.json — attribution/overstatement (minor).**
   - E15 paragraph says "Four answers, **from the slides**". The notes support specificity and regulation (slide 27's Key Point) and turnover (slide 29, 60 000 s⁻¹); **mild conditions** comes from the exercise sheet (ex3 p-3, "at ambient conditions"), not from slides 27–30.
   - "A heterogeneous catalyst is cheap, robust and **never needs replacing**": "never" is false (industrial catalysts deactivate and are replaced). "Diluted among its own inactive mass" is the bulk-vs-surface argument the same page assigns to the *industrial* catalyst in D3c, not to the enzyme, so listing it as an enzyme cost is misleading as written.
   - The slide-28 figure is redrawn with the ΔG marker drawn as the reactant→product gap; on the slide (s-05 p-28) the short marker labelled ΔG sits at the blue peak (i.e. it marks the catalysed barrier). The two quoted callouts are verbatim, but the redrawn marker does not match the slide.

## Checks passed

Re-derived independently (exp via powers of 10, and by taking ratios rather than absolute values):

- Barrier ratio (B02 / formula card 1 / theory "Worked numbers"): exp((25−10)/2.5) = e⁶ = 403.4 ≈ 4×10². 15 kJ/mol = 6 × 2.5. ✔
- Theory's exponential ladder: 10 kJ/mol → e⁴ = 54.6 ≈ 55; 20 kJ/mol → e⁸ = 2981 ≈ 3000; per-2.5 kJ/mol factor e = 2.718 ≈ 2.7. ✔
- Haber–Bosch per mole: 10⁶ g ÷ 17 g/mol = 5.882×10⁴ mol; 30×10⁹ J ÷ 5.882×10⁴ mol = 5.10×10⁵ J/mol = **510 kJ/mol**. ✔ (theory equation, formula card 2)
- Nitrogenase per mole: (16 ATP / 2 NH₃) × 12 k_B T × 2.5 kJ/mol = 8 × 30 = **240 kJ/mol**. ✔ (theory, card 2, examples 2–3, practice 3 — all agree)
- Ratio 510/240 = 2.13 ≈ **2.1**. ✔
- Example 2 (self-contained 29 GJ): 29e9 J ÷ 5.882×10⁴ mol = 4.93×10⁵ J/mol = **493 kJ/mol**; 29e9 J ÷ 2.40×10⁵ J/mol = **1.21×10⁵ mol** = 2.05×10⁶ g = **2.05 t**; 493/240 = 2.05 ✔; 2.40×10⁵ × 5.882×10⁴ = 1.41×10¹⁰ J = **14.1 GJ**, 29/14.1 = **2.05**. ✔
- Catalyst mass (B07 / card 3): 5.882×10⁴ mol = 5.88×10¹⁰ µmol per ton; ÷ 3.0×10⁴ µmol/g/h = **1.96×10⁶ g = 1.96 t** per ton NH₃ per hour. ✔ (µmol/mol factor handled correctly here)
- Example 1: ES→TS1 = 14, EP→TS2 = 24−(−6) = **30 kJ/mol**; k1/k2 = exp(16/2.5) = e⁶·⁴ = **601 ≈ 6.0×10²**; mutation EP −6→−10 → barrier 30→34, k2'/k2 = e⁻¹·⁶ = 0.202, k2/k2' = e¹·⁶ = **4.95 ≈ 5.0×**; ΔG = (−12)−(+4) = **−16 kJ/mol**, unchanged. ✔
- Example 3: 1.8×10⁴ µmol/(g·h) × 450 g = 8.1×10⁶ µmol/h = **8.1 mol/h** = 138 g/h = **3.3×10³ g/day**; 5000 g/day ÷ 24 h ÷ 17 g/mol = **12.25 mol/h** = 1.23×10⁷ µmol/h → **6.8×10² g** enzyme (cross-check 450 × 5.0/3.3 = 682 g ✔); ÷4 = **1.7×10² g**; ATP: 8 × 5000/17 = **2.35×10³ mol/day** × 6.02×10²³ = **1.42×10²⁷ molecules/day** ✔; benchmark 0.306 g/g/h ≈ 0.31 and 7.3 g/g/day (course 3.0×10⁴ → 12.2 g/g/day) ✔.
- Practice 1: ΔΔG = 60−47.5 = 12.5 kJ/mol = 5 RT → e⁵ = **148.4**; k_cat = 2.0×10⁻³ × 148.4 = **0.297 ≈ 0.30 s⁻¹**; K_eq = e^(18/2.5) = e⁷·² = **1339 ≈ 1.3×10³**, unchanged. ✔
- Practice 2: 17.5/2.5 = 7 → e⁷ = **1097 ≈ 1.1×10³**. ✔
- Practice 3: e⁻⁸⁰ = **1.80×10⁻³⁵**, e⁻⁸ = **3.35×10⁻⁴**, ratio e⁷² = **1.86×10³¹**; 10⁴ g ÷ 17 = 588 mol/h = 5.88×10⁸ µmol/h ÷ 4.5×10⁴ = **1.31×10⁴ g ≈ 13 kg**. ✔
- Practice 4: barriers 8−(−7) = **15** and 9−(−4) = **13**; reverse barrier 8−(−4) = **12**; k_fwd/k_rev = e^(−3/2.5) = **0.301** = K(ES⇌EP), since ΔG(ES→EP) = −4−(−7) = +3 kJ/mol; mutation EP −4→−9 → barrier 13→**18**, now the slow step, overall rate × e^(−3/2.5) = **0.30**; ΔG = −13 kJ/mol unchanged. ✔
- Units: GJ→J, g↔kg, mol↔µmol, per-hour vs per-day factors (24) and h⁻¹/g/h all consistent in every worked step; every per-mole answer is in kJ/mol NH₃, every mass answer in g (tonnes only where stated).
- Against the slides/notes: RT ≈ 2.5 kJ/mol and e = 2.7 per 2.5 kJ (slide 28); 60 000 turnovers s⁻¹ (slide 29); ΔG<0, Mo₇Fe₉S, 8Fe-7S, 4Fe-4S, P-protein label (slide 30); Keller et al., Curr. Op. Struct. Biol. 2019 and the slide-28 callout texts (slides 27–28, quotes verbatim); Zn/R/H₂O/OH⁻/OH mechanism scheme and yellow pocket + illegible inset legend (slide 29); 30 GJ/ton, ~1% of world energy, natural-gas H₂/CO₂, N₂+3H₂→2NH₃, nitrogenase equation with 16 MgATP/8 e⁻, 8 ATP per NH₃, 12 k_B T, 30 000 µmol/g/h (Rapson et al., Catalysts 2022) (ex3 p-3); forward barrier 10 kJ/mol and reverse ≈25 kJ/mol (ex3 p-2); 17 g/mol and N_A = 6.02×10²³ (ex3 p-1); Fig. 1 red single hump vs blue two-hump path with ES and EP below E+S (ex3 p-1); B07-style numbers in the theory match card 3 and example 3.
- Consistency across files: same symbols (k2, k−2, k1/k2, k_fwd/k_rev), same RT = 2.5 kJ/mol, same 8 ATP/NH₃, same 240 kJ/mol, same 5.88×10⁴ mol per ton. Note: example 2 uses its own 29 GJ (493 kJ/mol) while theory/cards use the course's 30 GJ (510 kJ/mol); both are internally consistent, no contradiction.

## Not verifiable

- The exam-list codes quoted in the theory (E2, E15, E3, B01, B02, B05/B06, B07, D3a, D3c) and the exact wording attributed to them ("in what ways enzymes are superior to non-biological catalysts", "analyse simple enzymatic energy landscapes", "stoichiometry of enzymatic conversions"): the exam list is not in s-05/s-12 — the notes only contain the exercise-sheet quiz links (BIO3-01 … BIO3-09). Only the exercise-sheet content behind those bullets could be checked.
- "Haber–Bosch … run at high temperature" / Le Chatelier penalty (D3a) is posed as a discussion question with no given numbers; the qualitative reasoning is standard, but the notes contain no equilibrium constants or conversion data to check it against.
- Slide 28's ΔG and Eₐ markers carry no numbers (s-05 gap), so the redrawn SVG's relative peak heights cannot be compared with the slide; the notes also record that the slide's own "ΔG" marker is drawn at the blue peak (see Error 4).
- Slide 29's inset legend and residue labels are illegible (s-05 gap), so no numeric or residue-specific claim from the Zn site can be checked; the 17.5 kJ/mol Zn barrier in practice question 2 has no source and is only checkable as the question's own given.
- The Rapson et al. (2022) figure itself is not in the notes beyond the quoted 30 000 µmol/g/h, so the per-route equality of the two activities cannot be independently checked.
