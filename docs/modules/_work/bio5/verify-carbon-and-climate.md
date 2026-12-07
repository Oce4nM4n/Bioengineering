# carbon-and-climate — verification

## Errors

1. **formulas — bio5-f-carbon-and-climate-ocean-acidification (variable descriptions + summary; carried into theory "Classic mistakes"/table, examples-1 wording, practice q2 (iv))**: the material states the slide's 0.717 µM / 4.52 µM as *ambient free Ca²⁺ "in seawater"* ("0.717 µM free (uncomplexed) Ca2+ in seawater at pH 8.2"). That is physically wrong: free Ca²⁺ in seawater is millimolar (total Ca ≈ 10 mM) and essentially pH-independent; it cannot rise 6.3× when pH falls. What the slide's pair represents is the Ca²⁺ concentration **required to reach calcite saturation** (the cell's Ca²⁺ demand) at each pH, i.e. [Ca²⁺]req = Ksp/[CO₃²⁻] with [CO₃²⁻] falling as pH falls. Correct statement: "as pH falls 8.2→7.8 the free Ca²⁺ **needed** for the same coccolith rises ≈6.3× (0.717→4.52 µM on the slide's scale); ambient free [Ca²⁺] in seawater is unchanged." The 6.3× ratio itself is arithmetically right; only the physical framing ("free Ca²⁺ present", "and hence the free calcium" from the H⁺ factor) is wrong.

2. **formulas — bio5-f-carbon-and-climate-acrylic-acid-pka (commonMistakes[1])**: "10^(pKa − pH) = 5e-4" is wrong. 10^(4.4 − 8.1) = 10^−3.7 = **2.0e-4**. (The correct forward value, 10^3.7 = 5.01e3, is used everywhere else.)

3. **formulas — bio5-f-carbon-and-climate-methanisation-stoichiometry (workedExample, step 1)**: "400 mol/h (0.81 kg/h at M = 2.0 g/mol)". 400 mol × 2.0 g/mol = 0.80 kg/h; 0.81 kg/h requires M = 2.016 g/mol (as used in the examples/practice). Fix the mass to 0.80 kg/h or the molar mass to 2.016.

4. **practice — bio5-q-carbon-and-climate-1 (c)**: the question asks how many mol H⁺ per litre "must **still** be added to reach the 2100 projection (i.e. from the 1994 state), but the step computes the total 1751→2100 change (9.23e-9 mol/L), which is the same number as the denominator in (b). Remainder from 1994 = 10^−7.8 − 10^−8.104 = 15.85e-9 − 7.87e-9 = **7.98e-9 mol/L**. Either reword (c) to "in total from 1751" or change the answer to 7.98e-9 mol/L.

5. **examples — bio5-e-carbon-and-climate-3 (verification[2])**: the arithmetic (4.01 kg/h × 8000 h = 32.1 t/yr) is right, but "the scale of the DTU TBR1 pilot reactor" is unsupported: survey notes (s-08, p-48) state the slide gives no reactor volume, loading rate, gas composition or conversion efficiency, so no scale can be read off it.

6. **theory (block 2, life cycle)**: the theory asserts the slide's cycle shows coccolith-free haploid cells ("so coccolith-bearing and coccolith-free stages alternate") and attributes this to the slide. The notes (s-02, p-12) transcribe the label as "2N (haploid, so coccoliths)" with an **ambiguous ploidy glyph**, and explicitly flag that the haploid/diploid pairing should be checked against the source PDF. The biology (diploid calcified, haploid uncalcified) is right; the attribution to the slide's printed text is not supported by the notes.

7. **practice — bio5-q-carbon-and-climate-2 (answer, (iv))**: unit written "0.717 -> 4.52 uM" instead of "µM" (nit; also present in the theory/formula files as "µM" correctly).

## Checks passed

Re-derived independently (every numeric claim in the three part files):

- **pH → [H⁺]**: 10^−8.179 = 6.62e-9 M; 10^−8.104 = 7.87e-9 M; 10^−7.8 = 15.85e-9 M. Factors 10^0.075 = 1.19 (1751→1994), 10^0.379 = 2.39 (1751→2100), 10^0.3 = 2.00 (8.2→7.9). pH-share 0.075/0.379 = 19.8 %; H⁺-share (7.87−6.62)/(15.85−6.62) = 13.5 %; Δ[H⁺] 1751→2100 = 9.23e-9 mol/L. All as printed.
- **Free Ca²⁺**: 4.52/0.717 = 6.304 ≈ 6.3; k = log₁₀(6.304)/0.4 = 1.999 ≈ 2.00 per pH unit; c(7.9) = 0.717×10^0.6 = 2.854 µM; Δ = 2.85 − 0.717 = 2.13 µM = 2.13e-6 mol/L; cross-check 6.304^0.75 = 3.98 → 2.85 µM; calibration reproduced: 0.717×10^0.8 = 4.524 µM.
- **Acrylate speciation**: 10^(8.10−4.4) = 10^3.70 = 5.01e3; fraction acrylate = 5.01e3/(5.01e3+1) = 0.99980 = 99.98 % (same at pH 8.1).
- **Mesocosm (examples-2)**: 0.42 µmol/L × 2.0e3 L = 840 µmol DMSP; 6.0 % = 50.4 µmol = 5.04e-5 mol of DMS and acrylic acid each = 0.0252 µmol/L; alkalinity 2400 µmol/L × 2000 L = 4.8 mol; H⁺/alkalinity = 5.04e-5/4.8 = 1.05e-5; m(DMS) = 5.04e-5 × 62.13 = 3.13 mg; m(SO₄²⁻) = 5.04e-5 × 96.06 = 4.84 mg; sulfur conserved at 1.62 mg S on both sides.
- **Methanisation (examples-3)**: 4 H₂ per CO₂ (C +4→−4 = 8 e⁻; 2 e⁻ per H₂); CO₂ limiting (need 1000 of 1200 mol/h H₂); CH₄ 250 mol/h = 4.01 kg/h; H₂O 500 mol/h = 9.01 kg/h; O₂ 600 mol/h = 19.2 kg/h; spare H₂ 200 mol/h = 0.40 kg/h; e⁻ 2000 mol/h both ways; mass in 13 018.5 vs out 13 020 g/h (1.5 g/h = molar-mass rounding); 250 × 802 = 200.5 MJ/h vs 1000 × 240 = 240.0 → η = 83.5 %; 4.01 kg/h × 8000 h = 32.1 t/yr.
- **Methanisation (practice q4)**: need 1280 of 1750 mol/h H₂ → CO₂ limiting; CH₄ 320 mol/h = 5.13 kg/h; H₂O 640 = 11.53 kg/h; O₂ 875 = 28.0 kg/h; spare H₂ 470 = 0.95 kg/h; e⁻ 2560 mol/h; mass in 16 663.7 vs out 16 665.6 g/h (0.011 %); 320 × 802 = 256.64 MJ/h vs 1280 × 240 = 307.2 → 83.5 %, and 256.64/(1750×240/1000) = 61.1 %; 320 mol/h × 8000 h × 16.04 g = 41.1 t/yr. Formula-card worked example: 400 mol H₂ (0.80 kg/h at M=2.0), 100 mol CH₄ (1.60 kg/h), 200 mol H₂O, 200 mol O₂ (6.4 kg/h), 800 mol e⁻, net mass check 4.4+3.6 = 1.60+6.4 = 8.0 kg/h.
- **GRF chlorophyll (practice q3)**: 0.20/0.075 = 2.67 and 0.205/0.075 = 2.73; Day 4→6 Δ = 0.005 µg/L = 2.5 %; error-bar widths 0.075 / 0.10 / 0.12 µg/L → Day 6 indistinguishable from Day 4; slide's "~3×" consistent with 2.7× read off the axis.
- **Cloud optics (practice q2)**: L ∝ N r³ ⇒ r ∝ N^−1/3, σ_tot ∝ N r² ∝ N^1/3 — correct; feedback signs and the D→CO₃²⁻→CaCO₃ chain consistent with theory.
- **Against the notes**: pH 8.179 / 8.104 / ~7.8 and [Ca²⁺] 0.717 µM (pH 8.2) / 4.52 µM (pH 7.8); pKₐ 4.4 for acrylic acid/acrylate; "from 10-20 % to up to 3 times"; 39.5 S, 140–143 E, "40 days after fertilization south of Australia", colour bar 0.02–10 mg/m³; chl a 0.075 / 0.20 / 0.205 µg/L with error bars 0.045–0.12 / 0.13–0.23 / 0.13–0.25 and Bendtsen et al. 2024 Front Mar Sci; ">20 electron acceptors"; TBR1 biofilm fed CO₂/syngas/H₂; Nature Energy timeline 1979 → 2014 → Shell 2023 and DKK 100 million Power-to-X (2022); gas split 40 % (CH₄ with CO₂) / 60 % (cloud + lightning); slide prints "CNN" for CCN. All supported.
- **Consistency**: same symbols and notation (µM, mol/L, µmol, kJ/mol, mol/h) and same numbers across theory, formula cards, examples and practice where they overlap; stoichometries, molar masses (2.016/44.01/16.04/18.02/32.00) and heating values (802/240 kJ/mol) agree between examples-3 and practice q4.

## Not verifiable

- Whether the slide's "[Ca²⁺] pH 8.2 = 0.717 µM" / "pH 7.8 = 4.52 µM" are ambient free calcium or the Ca²⁺ required for calcite saturation, and whether the slide's unit is µM (as transcribed) or mM. The notes record only the printed numbers and unit; ambient free Ca²⁺ in seawater is millimolar and pH-insensitive, so the printed µM values cannot be ambient free calcium (see Error 1). The 6.3× ratio is arithmetically verified either way.
- The GRF chlorophyll marker values (0.075 / 0.20 / 0.205 µg/L) are read from axis positions in the notes, not printed labels, so they carry the notes' own approximation; the slide explicitly leaves the mechanism (direct mineral vs microbiome) open.
- Slide p-12's ploidy glyph for the haploid icon is illegible in the notes (see Error 6); the life-cycle order (meiosis → asexual division of haploid → syngamy) is consistent with the notes' figure description.
- p-48 gives no TBR1 scale data (see Error 5); the Nature Energy case-study numbers (40 %/60 % split, DKK 100 million) exist only as printed values with no production/throughput context in the notes.
- The "N^(1/3)" scattering scaling and the claim that the remote ocean has no competing land sulfate source are standard DMS-hypothesis physics, not slide content — consistent with the notes but not attributable to them.
