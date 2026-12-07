# water — verification

## Errors

1. **formulas-water.json — `bio1-f-water-dipole`, workedExample** — The answer "q ≈ 6.2 × 10⁻²⁰ C ≈ 0.39 e per hydrogen, so the oxygen carries about −0.77 e" is wrong twice over. (a) The example's own model is two opposite point charges ±q separated by d = 0.10 nm, so q = 0.385 e is the molecule's **total** positive charge (≈0.19 e per H, −0.385 e on O), not a per-hydrogen charge. (b) The module's consistent per-hydrogen charge, from μ = 2 q l cos(θ/2) with l = 0.096 nm and θ = 104.5°, is **q = 0.33 e and q_O = −0.66 e** (examples-3, practice-1, practice-4). Why it matters: reading the model's total charge as a per-H charge double-counts the hydrogens — 2(0.385 e)(0.096 nm)cos 52.25° gives 2.17 D, not 1.85 D — and contradicts the other three files.

2. **formulas-water.json — `bio1-f-water-density`, assumptions[0]** — "999.8 kg/m³ at 20 °C" is wrong: 999.8 kg/m³ is water at ≈0 °C; water at 20 °C is ≈998.2 kg/m³. examples-2 labels the same 999.8 kg/m³ as the **0 °C** value, so the files also disagree with each other. Correct: "liquid water is 1000 kg/m³ at 4 °C (999.8 kg/m³ at 0 °C, ≈998.2 kg/m³ at 20 °C)".

3. **examples-water.json — `bio1-e-water-2`, answer** — "After complete melting the pond level returns to the original value in both cases — in the floating case it never moved at all" is wrong, and contradicts its own step ("returns to the floating-case level"). Correct: melting changes nothing in the floating case and lowers the sunken case by 0.664 m³/200 m² = 3.32 mm, so both end at the floating-with-ice level, which is 7.336/200 = **36.7 mm above** the level of the pond without the ice block. The level never returns to the pre-block level; the meltwater adds 7.336 m³ of water to the pond.

4. **examples-water.json — `bio1-e-water-1`, commonMistakes[1]** — "Using the diameter 1.0 mm where the inner radius 0.50 mm belongs, which doubles the computed rise" is backwards: h ∝ 1/r₀, so doubling r₀ halves the rise (2.98 cm → 1.49 cm). The Jurin card states it correctly ("doubling r_0 halves the rise").

5. **practice-water.json — `bio1-q-water-2`, note** — "using the diameter doubles the rise to 9.9 cm" is wrong: substituting the diameter 0.60 mm for the radius halves the rise to **2.48 cm**. (9.92 cm is the part (b) answer for r₀ = 0.15 mm, not the diameter trap.)

6. **examples-water.json — `bio1-e-water-2`, alternatives[1]** — "a sunken block leaves 9.05 % less water than it displaced": the shortfall 0.664 m³ is 8.3 % of the 8.0 m³ the sunken block displaced (9.05 % is the ratio to the 7.336 m³ of meltwater). The 3.3 mm level change itself is right.

7. **examples-water.json — `bio1-e-water-3` step 7 + verification[2], and practice-water.json `bio1-q-water-4`** — the reasoning "it exceeds the bond length because the charges sit on different atoms" is wrong. The distance between the charge centres is O-to-H-centroid = l cos(θ/2) = 0.0588 nm, which is *less* than l = 0.096 nm; d = μ/q = 0.118 nm = 2 l cos(θ/2) is a per-hydrogen convention that carries the factor of two H's, not a literal charge separation. The numbers are self-consistent; the mechanism claim is not.

8. **theory-water.json — topicId `water`, blocks[0], blocks[1], blocks[13]: slide attributions not supported by `docs/modules/_work/bio1/s-08.md` (p-43)** —
   - blocks[0]: "The slide ... answers in three layers ... the bulk properties — high γ, high η" — the notes record only polarity/shared vs non-bonding pairs → good solvent for polar substances, the marine photographs, and the density anomaly with the 4 °C caption. No surface tension or viscosity appears on the slide; γ and η are given in the module as exercise-sheet constants. Correct statement: the slide's content is polarity → solvent power for polar solutes, marine life, and the density anomaly (4 °C).
   - blocks[1]: the quotation "Water is a very special solvent for life." — the notes paraphrase the slide as "an unusually good solvent for polar substances, which is why it dominates life"; no such sentence is recorded.
   - blocks[13]: the quoted slide text "Could other solvents work as well? Well, maybe... ammonia, hydrogen sulfide, hydroborons and others have been discussed." is absent from the notes entirely (p-43 records no other-solvent content), and the theory then substitutes "boranes" for the quoted "hydroborons". Not attributable to the slide from the available material.

## Checks passed

- Jurin, clean tube r₀ = 5.0 × 10⁻⁴ m: ρgr₀ = 4.905 N m⁻³, h = 0.146/4.905 = 2.977 × 10⁻² m = **2.98 cm**; back-solve r₀ = 0.146/292.0 = 5.00 × 10⁻⁴ m.
- Jurin, waxed tube cos 110° = −0.342: h = −0.049932/4.905 = **−1.02 cm**; ratio |h_wax|/h_clean = 0.342 ✓.
- Capillary length √(γ/ρg) = √(7.4414 × 10⁻⁶) = **2.728 mm** (all three appearances); bores 1.0, 0.60, 0.30 mm all below it.
- Jurin card worked example (100 m lift): r₀ = 0.146/9.81 × 10⁵ = **1.49 × 10⁻⁷ m = 0.149 µm** (bore 0.30 µm); back-check h = 99.9 m.
- Practice-2: h = 0.146/2.943 = **4.96 cm**; narrower tube 0.146/1.4715 = **9.92 cm**, factor 2 ✓.
- Ice cube (formula card): V = 1.00 × 10⁻³ m³, m = 0.917 kg, V_sub = 9.17 × 10⁻⁴ m³ → 91.7 % submerged, 8.3 % = **0.83 cm** freeboard.
- Pond block (example-2): m = 917 × 8.0 = **7336 kg**, V_sub = **7.336 m³**, draft 1.834 m, freeboard **0.166 m**, ΔV = 0.664 m³, Δh = 0.664/200 = **3.32 mm**, meltwater 7.336 m³ = V_sub.
- Expansions: 1000/917 = 1.0905 (**9.05 %** on freezing); 1000/999.8 = 1.0002 (**0.020 %** on 4→0 °C cooling); ratio 452 ≈ "about 450" ✓.
- Dipole (example-3): q = 0.33 e = **5.29 × 10⁻²⁰ C**, cos 52.25° = 0.6122, μ = 2(5.29e-20)(9.6e-11)(0.6122) = **6.21 × 10⁻³⁰ C·m = 1.86 D**; naive 2ql = 1.015 × 10⁻²⁹ = 3.04 D, factor 1/0.6122 = 1.63 ✓; d = μ/q = **1.18 × 10⁻¹⁰ m = 0.118 nm**; H···H span 2l sin(θ/2) = 0.152 nm; l cos(θ/2) = 0.0588 nm.
- Dipole (practice-4, reverse): q = 6.17 × 10⁻³⁰/1.175 × 10⁻¹⁰ = **5.25 × 10⁻²⁰ C = 0.33 e**, q_O = −1.05 × 10⁻¹⁹ C = **−0.66 e**; 2q·d_cm = 6.17 × 10⁻³⁰ = μ ✓; naive 2ql = 1.01 × 10⁻²⁹ = 3.02 D ✓; μ(CO₂) = 0 ✓.
- Practice-1: 2(0.33e)(0.096 nm)cos 52.25° = **6.2 × 10⁻³⁰ C·m = 1.86 D**; glucose has five OH groups ✓; γ = 0.073 N m⁻¹, η = 1.0 × 10⁻³ Pa s as in the theory table ✓.
- Practice-3: V_ice = 1.68 × 10⁵ m³, m = 1.54 × 10⁸ kg, V_liq = 1.54 × 10⁵ m³, expansion 9.05 %, submerged fraction 0.917, freeboard (1−0.917)(0.12) = **9.96 × 10⁻³ m ≈ 1.0 cm**, ΔV/V = 2.0 × 10⁻⁴, Δz = 5.0 × 2.0 × 10⁻⁴ = **1.0 mm**; floating-ice level unchanged ✓ (displaced volume = volume that froze).
- Unit/identity checks: [γ]/([ρ][g][r₀]) = m ✓; [q][l] = C·m ✓; 1 D = 3.336 × 10⁻³⁰ C·m, 1.85 D = 6.17 × 10⁻³⁰ C·m ✓; ρ_ice = 917, ρ_w = 1000 / 999.8, g = 9.81, γ = 0.073 identical in theory, cards, examples and practice ✓.
- Laws used are the right ones: Laplace 2γ/r₀ → Jurin; Archimedes for flotation; vector sum of bond dipoles for μ = 2ql cos(θ/2); Stokes–Einstein D = k_BT/(6πηr) and Re = ρuL/η as written ✓.
- Theory figure caption matches the notes' p-43 Figure 3 (blue column, three circles of red dots, top caption "At 4°C water has its highest density") ✓.

## Not verifiable

- The quoted exam-list entry ("exam list C1": "Why is water important for life? What properties make it so special?"), "No water calculation appears in the exercise sheet", and quiz BI01-13 (flow speed in a 5 µm capillary): s-08.md covers slides p-43…p-48 only — no exercise sheet or exam list was read, so these cannot be checked against a source.
- The slide's two lower density-anomaly caption boxes (ice / solid–liquid wording): illegible in the notes (s-08.md, Gaps), so the theory's ice-lattice and freeze-top-down statements cannot be traced to the slide text.
- The slide's marine photographs, spiral drawing and the water-molecule legend strip are not represented in these files; the notes mark them illegible, so no claim could be checked against them.
- Whether the other-solvent statements (ammonia's narrow, low liquid range; H₂S boiling below life-tolerable temperatures; borane toxicity) are correct is chemistry outside the notes; they are true as chemistry but not supported as slide content (see Error 8).
