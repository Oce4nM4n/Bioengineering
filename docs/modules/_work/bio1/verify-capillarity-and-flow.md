# capillarity-and-flow — verification

## Errors

1. `src/bio1/parts/examples-capillarity-and-flow.json` — id `bio1-e-capillarity-and-flow-2`, verification bullet 3 ("Regime check"): Re is wrong by 10³. The expression printed, Re = ρ u d/η = (1000)(7.8×10⁻³)(1.0×10⁻⁴)/(1.2×10⁻³), has numerator 7.8×10⁻⁴ and evaluates to 7.8×10⁻⁴ / 1.2×10⁻³ = 0.65, not 6.5×10⁻⁴. Correct value: **Re ≈ 0.65**. The conclusion (≪ 10, laminar, Poiseuille legitimate) is unchanged.

2. `src/bio1/parts/theory-capillarity-and-flow.json` — "Exercise 4a" details block: "Capillarity alone is two orders of magnitude short" is wrong. At r₀ = 1 µm the rise is 14.9 m, so 100 m is short by a factor of 6.7 (0.8 orders of magnitude); the required r₀ = 0.149 µm is 6.7–13× smaller than the xylem radius 1–2 µm quoted in the same sentence. Correct: less than one order of magnitude short — which also contradicts that same paragraph's "ten times narrower than the xylem".

3. Attributing the p-68 table's right-hand numbers to Reynolds numbers. Affected: `theory-capillarity-and-flow.json` (table caption; Reynolds paragraph "the slide's own table puts the aorta at 3000"; "Classic errors" note), `formulas-capillarity-and-flow.json` id `bio1-f-capillarity-and-flow-poiseuille` (commonMistakes: "the slide's own table puts the aorta at Re ≈ 3000"), `examples-capillarity-and-flow.json` id `bio1-e-capillarity-and-flow-3` (step 3: "the slide's vessel table likewise lists the artery at Re ≈ 500"; verification: "Cross-check against the slide's vessel table: artery Re ≈ 500 and capillaries ≈ 0.01"). Survey notes s-12 (p-68) state these numbers sit in an unlabelled right-hand column, the "Regnolds Number" cells do not resolve unambiguously, and "the Reynolds-number column therefore cannot be quoted per vessel". Correct: cite 3000/500/…/0.01 as the table's unlabelled adjacent column (trend only), not as per-vessel Reynolds numbers. (Minor: theory says they fall "about five orders of magnitude" — 3000/0.01 = 3×10⁵ = 5.5 orders — while the notes describe the slide's own argument as ~4 orders.)

4. Slide-67 regime bands applied to pipe flow. `examples-capillarity-and-flow.json` id `bio1-e-capillarity-and-flow-3` (step 3 text and math "10 ≪ Re ≈ 480 ⇒ not laminar"; verification) and `practice-capillarity-and-flow.json` id `bio1-q-capillarity-and-flow-3` (step 3; answer (a)) state that Re ≈ 480–530 in a 4–5 mm muscular artery is vortex-shedding/turbulent and that Hagen–Poiseuille "must not be applied". The slide-67 bands (Re ≪ 10 / 10–1000 / 400–20,000) are for flow past a sphere; for pipe flow transition to turbulence is at Re ≈ 2300, so Re ≈ 500 in an artery is still laminar and Poiseuille stays accurate to well under a percent. Correct: at Re ≈ 500 inertia is no longer negligible, so the laminar law is only an approximation — not "must not be used". (Re ≈ 3000 in the aorta is genuinely above the pipe transition, so the aorta statements stand.)

5. Minor, consistency: blood viscosity is 3×10⁻³ Pa·s in `formulas-capillarity-and-flow.json` id `bio1-f-capillarity-and-flow-reynolds` (worked example) but 3.5×10⁻³ Pa·s in every example and practice question. Use one value (3.5×10⁻³ elsewhere).

6. Minor, numeric claim: `examples-capillarity-and-flow.json` id `bio1-e-capillarity-and-flow-3` step 5, "6.1 × 10⁻³ is three orders of magnitude below 1" — 6.1×10⁻³ is ≈2.2 orders below 1 (three orders would be 1×10⁻³). Say "about two orders of magnitude below 1".

7. Nit: "Fahraeus–Lindqvist" (theory "Exercise 5"; poiseuille formula card, commonMistakes) should be "Fåhræus–Lindqvist".

## Checks passed

Re-derived independently (every numeric claim in the three part files):

- Jurin, example 1: h₁ = 0.146/2.4525 = 5.95×10⁻² m; h₂ = 0.146/0.981 = 1.49×10⁻¹ m; ratio 2.50; r₀(0.30 m) = 0.146/2943 = 4.96×10⁻⁵ m = 49.6 µm; diameter form 9.92×10⁻⁵ m; benchmark 1 mm bore → 2.98 cm ("~3 cm") and 0.5 mm bore → 5.95 cm. All correct.
- Jurin, practice 1: h_a = 0.146/4.905 = 2.98×10⁻² m; h_b = 0.146/1.962 = 7.44×10⁻² m; ratio 2.5; θ = 120° → cos = −0.5 → h = −3.72×10⁻² m. All correct.
- Jurin card / theory 4a: r₀ = 0.146/9.81×10⁵ = 1.49×10⁻⁷ m = 0.149 µm (d ≈ 0.3 µm); r₀ = 1 µm → h = 14.9 m. Correct.
- Poiseuille card / theory Exercise 5: d⁴ = 6.25×10⁻²²; Q = 5.89×10⁻¹⁸/1.28×10⁻³ = 4.60×10⁻¹⁵ m³/s; A = 1.96×10⁻¹¹ m²; v = Q/A = 2.34×10⁻⁴ m/s = 0.23 mm/s; cross-route v = Δp d²/(32ηl) = 2.34×10⁻⁴ m/s; ratio to the measured 0.5 mm/s = 2.1. Correct.
- Example 2: Q = 4.71×10⁻¹³/7.68×10⁻³ = 6.14×10⁻¹¹ m³/s (61 nL/s); A = 7.85×10⁻⁹ m²; v = 7.81×10⁻³ m/s = 7.8 mm/s; cross-route Δp d²/(32ηl) = 7.81×10⁻³; d_new = 2^{1/4}·10⁻⁴ = 1.189×10⁻⁴ m = 119 µm; back-substitution 1.23×10⁻¹⁰ = 2Q; 15 mbar = 1500 Pa. Correct (except the Re in error 1).
- Practice 2: d⁴ = 8.1×10⁻¹⁹; Q = 5.09×10⁻¹⁵/8.96×10⁻³ = 5.68×10⁻¹³ m³/s; A = 7.07×10⁻¹⁰ m²; v = 8.03×10⁻⁴ m/s = 0.80 mm/s; cross-route 8.04×10⁻⁴; Q/16 = 3.55×10⁻¹⁴ m³/s; Re = 7.27×10⁻³. Correct.
- Example 3: Re artery = 1.696/3.5×10⁻³ = 485 ≈ 4.8×10²; Re arteriole = 2.12×10⁻⁵/3.5×10⁻³ = 6.06×10⁻³; u(Re = 10) = 0.035/0.0424 = 0.826 m/s; ratio to actual 1.65×10³; back-substitution Re = 10.05; scaling check 480/100 = 4.8; d = 66 µm; the 100×/800×/8×10⁴ factors. All correct arithmetically.
- Practice 3: Re artery = 1.855/3.5×10⁻³ = 530; Re capillary = 2.544×10⁻⁶/3.5×10⁻³ = 7.27×10⁻⁴; u(Re = 10) = 0.035/6.36×10⁻³ = 5.50 m/s; ratio 1.38×10⁴; 833× narrower and 875× slower. Correct.
- Practice 4: d⁴ = 4.096×10⁻²¹; Q_one = 2.574×10⁻¹⁷/4.48×10⁻⁴ = 5.75×10⁻¹⁴ m³/s; Q_bed = 5.75×10⁻⁵ m³/s = 57 mL/s vs heart 5 L/min = 8.33×10⁻⁵ m³/s = 83 mL/s; A = 5.03×10⁻¹¹ m²; v = 1.14×10⁻³ m/s; residence t = 0.875 s; Re = 2.77×10⁻³; Δp for one tube = 2.9×10¹² Pa; bed area = 5.0×10⁻² m²; wall area = 2.51×10⁴ m². Correct.
- Reynolds card: bacterium Re = 6×10⁻⁸/10⁻³ = 6×10⁻⁵; capillary Re = 2.65×10⁻⁶/3×10⁻³ = 8.83×10⁻⁴. Correct.
- Units/dimensions: [Q] = m³/s, [v] = m/s, [h] = m, Re dimensionless; the exercise sheet's printed v = Δp d/(32 η L) really does have units 1/s, and v = Δp d²/(32 η L) is the consistent form — the module's correction is right.
- Poll physics (theory, "What the examiner asks" iv): 1 mm by diffusion with D = 500 µm²/s → t = x²/(2D) = 1000 s; swimmer at 30 µm/s → 33 s; flow at 0.5 mm/s → 2 s; ranking diffusion → motors → pressure-driven flow matches Vevox option 2 and the "all three options 0%" state in s-12.
- Against the slides (s-11/s-12/s-14): Jurin's law form, graph axes 0–16 mm / 0–14 mm with 2 mm ticks, dark curve ~14 mm at ~2–3 mm diameter decaying to ~1 mm at 16 mm, pale curve exiting the top at ~2–3 mm, illegible legend; slide-67 bands and both key messages quoted verbatim; slide-68 Q = πΔp d⁴/(128 η l), parabolic profile, vessel-table inner radii (10, 4, 3–4, 3–4, 1–2, 2–3, 1–2, 0.5–1, 0.022 mm) and right-hand column (3000, 500, 1000, 150, 60, 150, 0.7, 0.7, 0.01) all match the notes; exercise-sheet givens (θ = 0, γ = 0.073, ρ = 1000, g = 9.81, 100 m, 5 µm, 3000 Pa/cm, η = 10⁻³, measured 0.5 mm/s) all match.

## Not verifiable

- Whether the exercise sheet itself printed v = Δp d/(32 η L) or Δp d²/(32 η L): only the s-14 transcript is available, and the module's "Classic errors" correction of the printed formula rests on that transcription being faithful (the transcript is explicit and internally consistent, and the dimension check supports it).
- Whether the p-68 unlabelled right-hand column values are Reynolds numbers at all, and the slide's own order-of-magnitude drop (notes say ~4; the module's numbers give 5.5) — the notes state these cells cannot be resolved per vessel.
- Which two series the slide-66 graph shows (legend illegible per notes); the module correctly declines to name them. The curve values ~14 mm / ~1 mm are read-offs in the notes, not printed.
- The measured 0.5 mm/s for the exercise-5 capillary is taken from the exercise sheet; no experimental data are available to check it.
- The 30 µm/s swimmer speed and D = 500 µm²/s behind the 10³ s / 30 s / 2 s ranking come from exercise 2d (s-14), outside this topic's slides; the figures reproduce correctly from those givens.
