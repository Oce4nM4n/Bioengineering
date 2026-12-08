# BIO1 Exam Problem-Solving Workflows

**Module:** BIO1 — The characteristics and physical requirements of life
**Document:** `docs/exam-workflows/bio1-workflows.md`
**Constraint:** This document only references source material; no source files (content.json, calculators.js, etc.) are modified.

---

## Module Overview

BIO1 is "The characteristics and physical requirements of life." It has **10 topics**, **29 quantitative formulas** (high/medium priority), **34 worked examples**, **20 calculators**, and **3 simulations**. The exam covers **17 entries**: 5 quantitative questions (Q1–Q5) and 12 conceptual entries (C1–C12). High-priority exam areas are Q1–Q5 plus C5, C6, C11, C12 (9 of 17 entries).

### Exam structure

| Entry type | Count | IDs | Nature |
|------------|-------|-----|--------|
| Quantitative | 5 | Q1–Q5 | Calculation with formulas |
| Conceptual | 12 | C1–C12 | Interpretation, explanation, derivation |

### Quantitative core (Q1–Q5)

| ID | Topic | Formula | Calculator |
|----|-------|---------|------------|
| Q1 | Diffusion | `t ≈ x²/(2D)` | `bio1-diffusion-time` |
| Q2 | Osmotic pressure | `Π = icRT` | `bio1-osmotic-pressure` |
| Q3 | Poiseuille flow | `Q = πΔp·d⁴/(128ηl)` | `bio1-poiseuille-flow` |
| Q4 | Capillarity (Jurin) | `h = 2γcosθ/(ρgr₀)` | `bio1-capillary-rise` |
| Q5 | Electrostatics (capacitor + energy) | `C = ε₀εᵣA/d`, `E = ½QV = ½CV²` | `bio1-membrane-capacitor`, `bio1-excess-charge` |

### Topic inventory

| # | Topic ID | Topic name | Priority formulas | Calculators | Sims |
|---|----------|------------|-------------------|-------------|------|
| 1 | `bioengineering-course` | Course, tracks and project menus | grade-weights, pass-rule, menu-counts | — | — |
| 2 | `what-is-life` | What is life, where does it live, how do we look for it? | entropy-budget, gibbs-free-energy | — | — |
| 3 | `energy-and-dissipation` | Energy sources, steady state and dissipation | capacitor-energy, entropy-production | membrane-capacitor, excess-charge, atp-budget | — |
| 4 | `water` | Water: polarity, solvent power and the density anomaly | water-density, water-dipole | capillary-rise | — |
| 5 | `origin-of-life` | Origin of life: abiogenesis, Miller and the RNA world | carbon-isotope-ratio, autocatalytic-growth | — | — |
| 6 | `electrostatics` | Energy storage in cells: ATP, gradients and the membrane capacitor | capacitor, atp-budget, ion-count, excess-charge | membrane-capacitor, excess-charge, atp-budget | — |
| 7 | `diffusion` | Diffusion: Fick's law, Stokes-Einstein and swimming vs waiting | diffusion-time, fick-law, stokes-einstein, swim-vs-wait | diffusion-time, ficks-law, stokes-einstein, swimming-vs-waiting | diffusion-vs-swimming |
| 8 | `osmosis` | Osmosis, osmotic pressure and cell tonicity | osmosis-ideal, osmosis-u-tube, osmosis-solute-fraction | osmotic-pressure, osmosis-u-tube | — |
| 9 | `capillarity-and-flow` | Capillarity and pressure-driven flow | jurin, poiseuille, reynolds | capillary-rise, poiseuille-flow, reynolds-number | flow-regimes |
| 10 | `physical-constraints-and-biomimicry` | Physical constraints on life and what engineers can learn | allometric-law, size-limit-scaling | allometric-scaling, size-limit-scaling | surface-to-volume |

---

## Calculator Coverage Matrix

The table below maps every BIO1 calculator to the practice questions it can answer. "Partial" means the calculator supplies one sub-step but not the full answer.

| Calculator ID | Name | Topic | Practice questions it answers |
|---------------|------|-------|-------------------------------|
| `bio1-diffusion-time` | Diffusion time over a distance | diffusion | Q1, diffusion-1..6 (time sub-step) |
| `bio1-ficks-law` | Fick's law of diffusion | diffusion | diffusion-1..6 (flux sub-step) |
| `bio1-stokes-einstein` | Stokes–Einstein relation | diffusion | diffusion-1..6 (D sub-step) |
| `bio1-swimming-vs-waiting` | Swimming vs waiting crossover | diffusion | diffusion-1..6 (crossover sub-step) |
| `bio1-osmotic-pressure` | Osmotic pressure of ideal solution | osmosis | Q2, osmosis-1..4 |
| `bio1-osmosis-u-tube` | Osmotic pressure from U-tube height | osmosis | osmosis-1..4 |
| `bio1-capillary-rise` | Jurin's law capillary rise | capillarity-and-flow | Q4, capillarity-and-flow-1..4, water-2 |
| `bio1-poiseuille-flow` | Hagen–Poiseuille flow rate | capillarity-and-flow | Q3, capillarity-and-flow-1..4 |
| `bio1-reynolds-number` | Reynolds number | capillarity-and-flow | capillarity-and-flow-1..4 (laminar check sub-step) |
| `bio1-membrane-capacitor` | Plate capacitor (membrane) | electrostatics | Q5, electrostatics-1..4 |
| `bio1-excess-charge` | Excess membrane charge | electrostatics | Q5, electrostatics-1..4 |
| `bio1-atp-budget` | ATP energy budget | energy-and-dissipation | energy-and-dissipation-1..6 |
| `bio1-allometric-scaling` | Allometric scaling law | physical-constraints | physical-constraints-1..4 |
| `bio1-size-limit-scaling` | Size limit from stress scaling | physical-constraints | physical-constraints-1..4 |

### Practice questions NOT covered by any calculator

The following practice questions have **no existing calculator** — they require multi-step hand calculation combining formulas, or are purely conceptual:

| Question ID | Topic | Type | Why no calculator covers it |
|-------------|-------|------|------------------------------|
| `bio1-q-water-1` | Water | Explanation | Molecular explanation; no numeric output |
| `bio1-q-water-3` | Water | Interpretation | Multi-phase buoyancy + anomaly comparison; needs hand assembly of `ρ=m/V`, Archimedes, thermal expansion |
| `bio1-q-water-4` | Water | Derivation | Derivation of dipole vector sum; qualitative part (d) |
| `bio1-q-what-is-life-1` | What is life | Explanation | NASA definition clauses; purely conceptual |
| `bio1-q-what-is-life-2` | What is life | Calculation | Entropy budget — needs `Q_out = -T_env·ΔS_life` by hand |
| `bio1-q-what-is-life-3` | What is life | Interpretation | Steady state vs equilibrium; multi-part reasoning |
| `bio1-q-what-is-life-4` | What is life | Calculation | ΔG, K, biosignature reasoning, second-law check — multi-formula |
| `bio1-q-origin-of-life-1` | Origin of life | Calculation | Carbon isotope ratio; needs `R=f13/f12` and delta-13C by hand |
| `bio1-q-origin-of-life-2` | Origin of life | Calculation | Autocatalytic growth; needs exponential growth law by hand |
| `bio1-q-origin-of-life-3` | Origin of life | Calculation | Miller flask — mole fractions, partial pressure, carbon budget |
| `bio1-q-origin-of-life-4` | Origin of life | Explanation | Miller experiment interpretation; conceptual |
| `bio1-q-electrostatics-1` | Electrostatics | Calculation | ATP pool count — needs `N=cVN_A` then capacitor; multi-step |
| `bio1-q-electrostatics-2` | Electrostatics | Calculation | Axon energy — multi-step geometry + capacitor + energy |
| `bio1-q-electrostatics-3` | Electrostatics | Calculation | Rare excess charge scaling — multi-step with radius doubling |
| `bio1-q-electrostatics-4` | Electrostatics | Calculation | Membrane energy + ATP — combines capacitor energy with ATP budget |
| `bio1-q-diffusion-1` through `-6` | Diffusion | Calculation | Multi-step: D from Stokes-Einstein, then time from `x²/2D`; crossover; flux |
| `bio1-q-osmosis-1` through `-4` | Osmosis | Calculation | Multi-step: Π from cRT or U-tube; concentration from Π |
| `bio1-q-capillarity-and-flow-1` through `-4` | Capillarity/flow | Calculation | Jurin rise, Poiseuille flow, Reynolds check — often multi-part |
| `bio1-q-physical-constraints-and-biomimicry-1` through `-4` | Constraints | Calc/Explanation | Allometric scaling, stress scaling — multi-step ratios |

### Honest gaps (never practised, pure-recall risk)

| Topic | Gap | Why it matters |
|-------|-----|----------------|
| `what-is-life` | **C10 — Dissipative structures** | Named on the slide, explained in theory, but never appears in any practice question or worked example |
| `what-is-life` | **C12 — Diffusion-driven pattern formation** | Named on the slide, explained in theory, but never practised |
| `capillarity-and-flow` | **Reynolds number** | 0 exam entries, 0 exercise items — formula exists but is untested |
| `physical-constraints` | **Allometric scaling** | 0 exam entries, 0 exercise items — formula exists but is untested |

---

## Per-Topic Workflows

Each topic section below follows the same structure:
1. **Theory formulas** — the canonical BIO1 formulas with LaTeX
2. **Calculators** — which calculator(s) to use and for what
3. **Practice questions** — the BIO1 exam-relevant questions mapped to this topic
4. **General procedure** — step-by-step recipe for solving any question of this type
5. **Worked example walkthrough** — one representative example, step by step

---

### Topic 1: Course, tracks and project menus

**Topic ID:** `bioengineering-course`

#### Theory formulas

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-bioengineering-course-grade-weights` | Final grade from exam and project | `G = w_exam·g_exam + w_project·g_project`, `w_exam = 0.80`, `w_project = 0.40` | medium |
| `bio1-f-bioengineering-course-pass-rule` | Pass rule: exam AND project | `P = E · R`, `P = 1 ⟺ exam passed AND project passed` | medium |
| `bio1-f-bioengineering-course-menu-counts` | Project topics and capped seats | `N_topics = n_tracks · n_topics/track`, `N_capped = n_capped · c` | low |

**Key trap:** The weights 80 % and 40 % sum to 120 %, not 100 %. They are weights on two separately reported components, not slices of one pie.

#### Calculators

No calculator is registered for this topic. All three formulas are hand calculations.

#### Practice questions

None of the 17 exam entries (Q1–Q5, C1–C12) test this topic directly. The topic appears in practice questions `bio1-q-bioengineering-course-1` through `-4` (course mechanics, pass rule, menu counts).

#### General procedure

**Grade calculation (grade-weights):**
1. Convert printed percentages to fractions: `w_exam = 0.80`, `w_project = 0.40`.
2. Multiply each component grade by its weight: `C_exam = 0.80 × g_exam`, `C_project = 0.40 × g_project`.
3. Add: `G = C_exam + C_project`.
4. Sanity check: maximum possible `G = 0.80×10 + 0.40×10 = 12.0`, not 10.

**Pass rule (pass-rule):**
1. Read exam flag `E` (1 if passed, 0 if failed) and project flag `R` (1 if passed, 0 if failed).
2. Compute `P = E · R`. Only `(1,1)` passes.

**Menu counts (menu-counts):**
1. `N_topics = n_tracks × n_topics/track`.
2. `N_capped = n_capped × c` (only tracks with a printed cap).
3. Groups = `N_capped / group_size`.

#### Worked example walkthrough

**`bio1-e-bioengineering-course-1` — Final grade of 27020 from exam and poster** (easy)

Given: exam weight 80 %, project weight 40 %, exam grade 8.5, poster grade 7.0.

1. `w_exam = 0.80`, `w_project = 0.40`.
2. `C_exam = 0.80 × 8.5 = 6.8`, `C_project = 0.40 × 7.0 = 2.8`.
3. `G = 6.8 + 2.8 = 9.6`.
4. Max grade = 12.0 (weights sum to 120 %).

**Answer:** `G = 9.6`; largest possible grade is `12.0`.

---

### Topic 2: What is life

**Topic ID:** `what-is-life`

#### Theory formulas

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-what-is-life-entropy-budget` | Second-law entropy budget | `ΔS_total = ΔS_life + Q_out/T_env ≥ 0` | high |
| `bio1-f-what-is-life-gibbs-free-energy` | Gibbs free energy | `ΔG = ΔH − TΔS` | medium |

**Key trap:** The surroundings temperature `T_env` is used in `Q_out/T_env`, not the cell's own temperature. `ΔG < 0` means the forward direction is favoured, not that the reaction is fast.

#### Calculators

No calculator is registered for this topic. Entropy budget and Gibbs free energy are hand calculations.

#### Practice questions

| Question | Type | Difficulty | Formulas needed |
|----------|------|------------|-----------------|
| `bio1-q-what-is-life-1` | Explanation | easy | gibbs-free-energy (conceptual) |
| `bio1-q-what-is-life-2` | Calculation | medium | entropy-budget |
| `bio1-q-what-is-life-3` | Interpretation | medium | entropy-budget, gibbs-free-energy |
| `bio1-q-what-is-life-4` | Calculation | hard | gibbs-free-energy, entropy-budget |

Exam entries: C5, C6, C11, C12 are high-priority conceptual entries in this topic.

#### General procedure

**Entropy budget (entropy-budget):**
1. Write `ΔS_total = ΔS_life + Q_out/T_env ≥ 0`.
2. Identify `T_env` (the temperature of the surroundings receiving the heat), not the cell's internal temperature.
3. For minimum waste heat: set `ΔS_total = 0`, solve `Q_out,min = −T_env · ΔS_life`.
4. For actual heat release: compute `ΔS_env = Q_out/T_env`, then `ΔS_total = ΔS_life + ΔS_env`.
5. Check: `ΔS_total ≥ 0` means no second-law violation.

**Gibbs free energy (gibbs-free-energy):**
1. `ΔG = ΔH − TΔS`. Convert ΔH and ΔS to matching units (both kJ or both J).
2. `ΔG < 0`: forward reaction favoured. `ΔG > 0`: reverse favoured. `ΔG = 0`: equilibrium.
3. Crossover temperature: `T* = ΔH/ΔS`.
4. Equilibrium constant: `ln K = −ΔG/(RT)`.
5. Coupled reactions: add the ΔG values.

#### Worked example walkthrough

**`bio1-e-what-is-life-1` — Waste heat a vent bacterium must dump** (medium)

Given: cell at 360 K, seawater at `T_env = 300 K`, `ΔS_life = −210 J/mol/K`, `Q_out = 80 kJ/mol`.

(a) Minimum waste heat:
1. `Q_out,min = −T_env · ΔS_life = −300 × (−210) = 63,000 J/mol = 63 kJ/mol`.

(b) Total entropy change with actual 80 kJ/mol:
1. `ΔS_env = Q_out/T_env = 80,000/300 = 266.7 J/mol/K`.
2. `ΔS_total = −210 + 266.7 = +56.7 J/mol/K ≥ 0`. No violation.

(c) Maximum ordering at 80 kJ/mol:
1. `ΔS_life,min = −ΔS_env = −266.7 J/mol/K`.

**Answer:** (a) 63 kJ/mol; (b) `ΔS_total = +56.7 J/mol/K`, no law broken; (c) up to −266.7 J/mol/K of ordering.

---

### Topic 3: Energy sources, steady state and dissipation

**Topic ID:** `energy-and-dissipation`

#### Theory formulas

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-energy-and-dissipation-capacitor-energy` | Energy stored in charge-separated membrane | `E = ½QV = Q²/(2C) = ½CV²` | high |
| `bio1-f-energy-and-dissipation-entropy-production` | Entropy production and free energy released | `ΔS_universe = ΔS_cell + Q_diss/T`, `ΔG = −TΔS_universe` | high |

**Key trap:** At steady state `dS_cell = 0`, so all released free energy leaves as heat: `Q_diss = −ΔG`. Do not use `E = QV`; the factor ½ is essential because voltage rises linearly during charging.

#### Calculators

| Calculator ID | What it solves |
|---------------|----------------|
| `bio1-membrane-capacitor` | `C = ε₀εᵣA/d`, then `Q = CV`, `E = ½QV`, `N = Q/e` |
| `bio1-excess-charge` | `N_excess = Q/e = CV/e` |
| `bio1-atp-budget` | `n_ATP = E/ΔG_ATP`, `N_ATP = E·N_A/ΔG_ATP`, power from turnover rate |

#### Practice questions

| Question | Type | Difficulty | Formulas |
|----------|------|------------|----------|
| `bio1-q-energy-and-dissipation-1` | Calculation | medium | capacitor-energy, atp-budget |
| `bio1-q-energy-and-dissipation-2` | Calculation | medium | entropy-production, gibbs-free-energy |
| `bio1-q-energy-and-dissipation-3` | Calculation | hard | capacitor-energy, entropy-production |
| `bio1-q-energy-and-dissipation-4` | Calculation | hard | capacitor-energy, atp-budget |
| `bio1-q-energy-and-dissipation-5` | Interpretation | medium | entropy-production |
| `bio1-q-energy-and-dissipation-6` | Explanation | medium | capacitor-energy |

#### General procedure

**Stored energy in a membrane (capacitor-energy):**
1. Compute capacitance: `C = ε₀εᵣA/d`.
2. Compute charge: `Q = C|V|`.
3. Compute stored energy: `E = ½Q|V| = ½C|V|²` (never `QV` without the ½).
4. If ATP cost is given: `N_ATP = E·N_A/ΔG_ATP`.
5. If turnover rate is given: `P = E × rate`, then ATP/s = `P / (ΔG_ATP/N_A)`.

**Entropy production at steady state (entropy-production):**
1. `ΔG = ΔH − TΔS` for the reaction.
2. `ΔS_universe = −ΔG/T` (positive if exergonic).
3. At steady state (`dS_cell = 0`): `Q_diss = −ΔG = T·ΔS_universe`.
4. Second law check: `ΔS_universe ≥ 0`.

#### Worked example walkthrough

**`bio1-e-energy-and-dissipation-1` — Turning a membrane charge separation into ATP** (medium)

Given: spherical cell r = 0.50 µm, bilayer d = 4.0 nm, εᵣ = 2.0, Q = 3.1×10⁻¹⁵ C, 50 rebuilds/s, ΔG_ATP = 50 kJ/mol.

1. Area: `A = 4πr² = 4π(5.0×10⁻⁷)² = 3.14×10⁻¹² m²`.
2. Capacitance: `C = ε₀εᵣA/d = (8.854×10⁻¹²)(2)(3.14×10⁻¹²)/(4.0×10⁻⁹) = 1.39×10⁻¹⁴ F`.
3. Voltage: `V = Q/C = 3.1×10⁻¹⁵/1.39×10⁻¹⁴ = 0.223 V`.
4. Stored energy: `E = ½QV = ½(3.1×10⁻¹⁵)(0.223) = 3.46×10⁻¹⁶ J`.
5. Power at 50 rebuilds/s: `P = 50 × 3.46×10⁻¹⁶ = 1.73×10⁻¹⁴ W`.
6. ATP/s: `N_ATP/s = P / (ΔG_ATP/N_A) = 1.73×10⁻¹⁴ / (50000/6.022×10²³) = 2.1×10⁵ ATP/s`.

**Answer:** C = 1.39×10⁻¹⁴ F, V = 0.223 V, E = 3.46×10⁻¹⁶ J per cell, P = 1.73×10⁻¹⁴ W, ≈ 2.1×10⁵ ATP/s.

---

### Topic 4: Water

**Topic ID:** `water`

#### Theory formulas

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-water-density` | Density of water | `ρ = m/V` | medium |
| `bio1-f-water-dipole` | Dipole moment of water | `μ = qd`, `μ = 2ql·cos(θ/2)` | medium |

**Key trap:** Ice is less dense than liquid water (917 vs 1000 kg/m³), so ice floats. Water is densest at 4 °C, not 0 °C. The dipole is a vector sum: `μ = 2ql·cos(θ/2)`, not `2ql`.

#### Calculators

| Calculator ID | What it solves |
|---------------|----------------|
| `bio1-capillary-rise` | Jurin's law `h = 2γcosθ/(ρgr₀)` (used for water-2) |

No dedicated calculator for density or dipole. Hand calculation required.

#### Practice questions

| Question | Type | Difficulty | Formulas |
|----------|------|------------|----------|
| `bio1-q-water-1` | Explanation | easy | water-dipole (conceptual) |
| `bio1-q-water-2` | Calculation | medium | jurin |
| `bio1-q-water-3` | Interpretation | medium | water-density (Archimedes + anomaly) |
| `bio1-q-water-4` | Derivation | hard | water-dipole |

#### General procedure

**Density/anomaly (water-density):**
1. `ρ = m/V` → `m = ρV`, `V = m/ρ`.
2. For floating: Archimedes — displaced mass = object mass; submerged fraction = ρ_object/ρ_liquid.
3. Freeboard = total height − draft.
4. Thermal expansion 4 °C → 0 °C: `ΔV/V = ρ₄/ρ₀ − 1` ≈ 2×10⁻⁴ (tiny).
5. Freezing expansion: `ΔV/V = ρ_liquid/ρ_ice − 1` ≈ 9.05 %.

**Dipole (water-dipole):**
1. `μ = 2ql·cos(θ/2)` for two bond dipoles at angle θ.
2. `q = μ/(2l·cos(θ/2))` to find partial charge.
3. Effective separation: `d = μ/q`.
4. Naive `2ql` overestimates by `1/cos(θ/2)` ≈ 1.63.

#### Worked example walkthrough

**`bio1-e-water-2` — Floating versus sunken ice: what happens to the pond level** (medium)

Given: ice block 2.0 m side (V = 8.0 m³), ρ_ice = 917 kg/m³, ρ_water(4 °C) = 1000 kg/m³, pond area 200 m².

1. Mass: `m = 917 × 8.0 = 7336 kg`.
2. Floating: `V_sub = m/ρ_water = 7336/1000 = 7.336 m³`. Draft = 7.336/4.0 = 1.834 m. Freeboard = 2.0 − 1.834 = 0.166 m.
3. Sunken: displaces full 8.0 m³. Extra displaced = 8.0 − 7.336 = 0.664 m³. Level rise = 0.664/200 = 3.32 mm.
4. Melting: meltwater volume = 7.336 m³ = displaced volume. Level unchanged in both cases.
5. Cooling 4 °C → 0 °C: `ΔV/V = 1000/999.8 − 1 = 0.020 %`. Freezing expansion = 9.05 % (about 450× larger).

**Answer:** Freeboard 16.6 cm; sinking raises level 3.3 mm; melting leaves level unchanged; cooling expands 0.020 %, freezing expands 9.05 %.

---

### Topic 5: Origin of life

**Topic ID:** `origin-of-life`

#### Theory formulas

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-origin-of-life-carbon-isotope-ratio` | Carbon isotope ratio | `R = N(¹³C)/N(¹²C) = f₁₃/f₁₂`, `δ¹³C = (R_sample/R_std − 1)×1000` | high |
| `bio1-f-origin-of-life-autocatalytic-growth` | Autocatalytic growth | `d[A]/dt = k[A][S]`, `[A](t) = [A]₀e^(k[S]t)`, `t₁/₂ = ln2/(k[S])` | medium |

**Key trap:** `R = f₁₃/f₁₂` uses atom fractions. For autocatalysis, `[S]` must be held constant (pseudo-first-order). The catch-up time between two replicators: `t* = ln([A]₀/[B]₀)/(r_B − r_A)`.

#### Calculators

No dedicated calculator. Hand calculation required.

#### Practice questions

| Question | Type | Difficulty | Formulas |
|----------|------|------------|----------|
| `bio1-q-origin-of-life-1` | Calculation | medium | carbon-isotope-ratio |
| `bio1-q-origin-of-life-2` | Calculation | medium | autocatalytic-growth |
| `bio1-q-origin-of-life-3` | Calculation | medium | ideal gas law, mole fraction, carbon budget |
| `bio1-q-origin-of-life-4` | Explanation | medium | conceptual (Miller experiment) |

#### General procedure

**Carbon isotope ratio:**
1. `R = f₁₃/f₁₂` (percentages cancel; use atom counts).
2. `f₁₃ = R/(1+R)`, `f₁₂ = 1/(1+R)`.
3. `δ¹³C = (R_sample/R_std − 1)×1000` (per mil).
4. Positive δ = enriched in ¹³C = ¹²C preferentially consumed = biological processing.

**Autocatalytic growth:**
1. `r = k[S]` (effective first-order rate, s⁻¹).
2. `t₁/₂ = ln2/r`.
3. `[A](t) = [A]₀e^(rt)`.
4. Catch-up time between two replicators: `t* = ln([A]₀/[B]₀)/(r_B − r_A)` where `r_B > r_A`.
5. Doublings of B by catch-up: `n = r_B·t*/ln2`.

#### Worked example walkthrough

**`bio1-e-origin-of-life-2` — Two competing RNA replicators** (hard)

Given: `k_A = 0.020`, `k_B = 0.045 L/(mol·s)`, `[S] = 0.50 mM`, `[A]₀ = 10⁻⁸`, `[B]₀ = 10⁻¹² mol/L`.

1. `r_A = 0.020 × 5.0×10⁻⁴ = 1.0×10⁻⁵ s⁻¹`; `t₁/₂,A = 0.693/1.0×10⁻⁵ = 6.93×10⁴ s = 19.3 h`.
2. `r_B = 0.045 × 5.0×10⁻⁴ = 2.25×10⁻⁵ s⁻¹`; `t₁/₂,B = 0.693/2.25×10⁻⁵ = 3.08×10⁴ s = 8.56 h`.
3. Catch-up: `t* = ln(10⁻⁸/10⁻¹²)/(2.25×10⁻⁵ − 1.0×10⁻⁵) = ln(10⁴)/1.25×10⁻⁵ = 9.21/1.25×10⁻⁵ = 7.37×10⁵ s = 8.53 days`.
4. Doublings of B: `n = 2.25×10⁻⁵ × 7.37×10⁵/0.693 = 23.9 ≈ 24`.
5. B wins (faster growth rate).

**Answer:** r_A = 1.0×10⁻⁵ s⁻¹ (t₁/₂ = 19.3 h), r_B = 2.25×10⁻⁵ s⁻¹ (t₁/₂ = 8.56 h), B overtakes at 8.53 days after 24 doublings, B wins.

---

### Topic 6: Electrostatics

**Topic ID:** `electrostatics`

#### Theory formulas

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-capacitor` | Plate capacitor | `C = ε₀εᵣA/d` | high |
| `bio1-f-electrostatics-atp-budget` | ATP energy budget | `m_ATP = E·M_ATP/ΔG_ATP`, `E = n·ΔG_ATP` | high |
| `bio1-f-electrostatics-ion-count` | Number of ions in cell | `N_ions = c·V_cell·N_A` | medium |
| `bio1-f-electrostatics-excess-charge` | Excess membrane charge | `N_excess = Q/e = CV/e` | high |

**Key trap:** Cell is a sphere: `A = 4πr² = πd²`, `V = (4/3)πr³`. Do not confuse radius and diameter — using diameter where radius is needed gives 4× error in area, 8× in volume. `1 mM = 1 mol/m³`. `e = 1.60×10⁻¹⁹ C`.

#### Calculators

| Calculator ID | What it solves |
|---------------|----------------|
| `bio1-membrane-capacitor` | `C`, `Q = CV`, `E = ½QV`, `N = Q/e` |
| `bio1-excess-charge` | `N_excess = CV/e` |
| `bio1-atp-budget` | ATP moles/mass/molecules from energy |

#### Practice questions

| Question | Type | Difficulty | Formulas |
|----------|------|------------|----------|
| `bio1-q-electrostatics-1` | Calculation | medium | ion-count, capacitor, excess-charge |
| `bio1-q-electrostatics-2` | Calculation | medium | capacitor-energy, atp-budget |
| `bio1-q-electrostatics-3` | Calculation | hard | ion-count, excess-charge, scaling |
| `bio1-q-electrostatics-4` | Calculation | hard | capacitor-energy, atp-budget |

#### General procedure

**Membrane capacitor problem:**
1. Geometry: sphere → `r = d/2`, `A = 4πr²`, `V_cell = (4/3)πr³`.
2. Ion count: `n = c·V_cell` (c in mol/L, V in L), `N = n·N_A`.
3. Capacitance: `C = ε₀εᵣA/d_membrane`.
4. Charge: `Q = C|V_membrane|`.
5. Excess charges: `N_excess = Q/e`.
6. Rarity: `N_ions/N_excess`.
7. Energy: `E = ½C|V|²`.
8. ATP equivalent: `N_ATP = E·N_A/ΔG_ATP`.

**Scaling with radius:** `N_excess ∝ r²` (area), `N_ions ∝ r³` (volume), so ratio `N_ions/N_excess ∝ r`. Doubling radius: excess charges ×4, ions ×8, ratio ×2 (twice as rare).

#### Worked example walkthrough

**`bio1-example-capacitor` — Excess charge on a cell membrane** (medium)

Given: spherical cell d = 10 µm (r = 5 µm), 150 mM KCl, V_membrane = −70 mV, membrane d = 5 nm, εᵣ = 5.

1. Volume: `V = (4/3)π(5×10⁻⁶)³ = 5.24×10⁻¹⁶ m³ = 5.24×10⁻¹³ L`.
2. K⁺ ions: `n = 0.150 × 5.24×10⁻¹³ = 7.86×10⁻¹⁴ mol`, `N = 7.86×10⁻¹⁴ × 6.02×10²³ = 4.7×10¹⁰`.
3. Area: `A = 4π(5×10⁻⁶)² = 3.14×10⁻¹⁰ m²`.
4. Capacitance: `C = (8.85×10⁻¹²)(5)(3.14×10⁻¹⁰)/(5×10⁻⁹) = 2.78×10⁻¹² F`.
5. Charge: `Q = 2.78×10⁻¹² × 0.070 = 1.95×10⁻¹³ C`.
6. Excess charges: `N_excess = 1.95×10⁻¹³/1.60×10⁻¹⁹ = 1.2×10⁶`.
7. Rarity: `4.7×10¹⁰/1.2×10⁶ = 3.9×10⁴` (one per 40,000 K⁺ ions).

**Answer:** (a) 4.7×10¹⁰ K⁺ ions; (b) 1.2×10⁶ excess charges; (c) ~1 per 4×10⁴ ions.

---

### Topic 7: Diffusion

**Topic ID:** `diffusion`

#### Theory formulas

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-diffusion-time` | Diffusion time | `t ≈ x²/(2D)`, 3D: `t ≈ r²/(6D)` | high |
| `bio1-f-diffusion-fick-law` | Fick's first law | `j = −D·∂c/∂x`, `j = D(c₁−c₂)/d` | high |
| `bio1-f-diffusion-stokes-einstein` | Stokes–Einstein | `D = k_BT/(6πηr)` | high |
| `bio1-f-diffusion-swim-vs-wait` | Swimming vs waiting | `t* = 2D/v²`, `x* = 2D/v` | high |

**Key trap:** `1 mM = 1 mol/m³`. Factor 2 in `t = x²/(2D)` must not be dropped. 3D form has factor 6 instead of 2. Crossover: equate `vt = √(2Dt)`.

#### Calculators

| Calculator ID | What it solves |
|---------------|----------------|
| `bio1-diffusion-time` | `t`, `D`, `x` from `t = x²/(2D)` |
| `bio1-ficks-law` | `j`, `D`, gradient from Fick's law |
| `bio1-stokes-einstein` | `D`, `f`, `r` from Stokes–Einstein |
| `bio1-swimming-vs-waiting` | `t*`, `x*`, `v` from crossover |

#### Practice questions

| Question | Type | Difficulty | Formulas |
|----------|------|------------|----------|
| `bio1-q-diffusion-1` through `-6` | Calculation | various | diffusion-time, fick-law, stokes-einstein, swim-vs-wait |

#### General procedure

**Diffusion time:**
1. `t = x²/(2D)`. Check units: x in m, D in m²/s, t in s.
2. Rearranged: `D = x²/(2t)`, `x = √(2Dt)`.
3. 3D: `t = r²/(6D)`.

**Fick's law flux:**
1. Gradient: `∂c/∂x = (c₂ − c₁)/d` (1 mM = 1 mol/m³).
2. `j = −D·∂c/∂x`. Sign: negative j means down the gradient (from high to low c).
3. Total rate: `J = j·A`, molecules/s = `J·N_A`.

**Stokes–Einstein:**
1. `D = k_BT/(6πηr)`. T in kelvin, η in Pa·s, r in m.
2. Rearranged: `r = k_BT/(6πηD)`, `f = k_BT/D`.

**Swimming vs waiting:**
1. `t* = 2D/v²`, `x* = 2D/v`.
2. Swimming wins beyond `x*`.

#### Worked example walkthrough

**`bio1-e-diffusion-1` — How fast does a drug cross a cell membrane?** (medium)

Given: c_in = 0.50 mM, c_out = 5.0 mM, d = 4.0 nm, D = 1.0×10⁻¹¹ m²/s, r = 5.0 µm, +x outward.

1. Concentrations in mol/m³: c_in = 0.50, c_out = 5.0 mol/m³.
2. Gradient: `∂c/∂x = (5.0 − 0.50)/(4.0×10⁻⁹) = +1.125×10⁹ mol/m⁴` (rising outward).
3. Flux: `j = −D·∂c/∂x = −(1.0×10⁻¹¹)(1.125×10⁹) = −1.125×10⁻² mol/(m²·s)`. Negative = inward (into cell).
4. Area: `A = 4π(5.0×10⁻⁶)² = 3.14×10⁻¹⁰ m²`.
5. Rate: `ṅ = |j|·A = 3.53×10⁻¹² mol/s`, molecules/s = `3.53×10⁻¹² × 6.02×10²³ = 2.1×10¹²`.
6. Twice thickness: gradient halves, flux halves, rate halves → `1.06×10¹² molecules/s`.

**Answer:** (a) gradient +1.1×10⁹ mol/m⁴, j = −1.1×10⁻² mol/(m²·s) inward; (b) 2.1×10¹² molecules/s; (c) halves to 5.6×10⁻³ mol/(m²·s) and 1.1×10¹² molecules/s.

---

### Topic 8: Osmosis

**Topic ID:** `osmosis`

#### Theory formulas

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-osmosis-ideal` | Osmotic pressure (ideal) | `Π = icRT` (i = van 't Hoff factor) | high |
| `bio1-f-osmosis-u-tube` | Osmotic pressure from U-tube | `Π = ρgΔh` | medium |
| `bio1-f-osmosis-solute-fraction` | Osmotic pressure from mole fraction | `Π = −(RT/Ṽ_w)·ln x_w` | low |

**Key trap:** `c` counts particles, not formula units. NaCl needs `i = 2`; glucose needs `i = 1`. `c` in mol/m³, `T` in K, `R = 8.314 J/(mol·K)`, `Π` in Pa. `1 mM = 1 mol/m³`.

#### Calculators

| Calculator ID | What it solves |
|---------------|----------------|
| `bio1-osmotic-pressure` | `Π = icRT`, `c = Π/(iRT)`, `T = Π/(icR)` |
| `bio1-osmosis-u-tube` | `Π = ρgΔh`, `Δh = Π/(ρg)` |

#### Practice questions

| Question | Type | Difficulty | Formulas |
|----------|------|------------|----------|
| `bio1-q-osmosis-1` through `-4` | Calculation | various | osmosis-ideal, osmosis-u-tube |

#### General procedure

**Osmotic pressure (osmosis-ideal):**
1. Determine particle concentration `c` (mol/m³). Apply van 't Hoff factor `i` (2 for NaCl, 1 for glucose).
2. `Π = icRT`.
3. Rearranged: `c = Π/(iRT)`.
4. Unit check: Pa = (mol/m³)(J/(mol·K))(K).

**U-tube height (osmosis-u-tube):**
1. `Π = ρgΔh`.
2. `Δh = Π/(ρg)`.
3. Cross-check with `cRT` for dilute solutions.

#### Worked example walkthrough

**From FORMULA_REFERENCE worked example (osmosis-ideal):**

Given: saturated NaCl, 26.3 % by weight, density 1.202 kg/L, M = 58.44 g/mol, T = 298 K, i = 2.

1. Mass of 1 L brine: 1202 g. Mass NaCl: 0.263 × 1202 = 316 g.
2. Moles NaCl: 316/58.44 = 5.41 mol. Particles: 2 × 5.41 = 10.8 mol/L = 1.08×10⁴ mol/m³.
3. `Π = 1.08×10⁴ × 8.314 × 298 = 2.68×10⁷ Pa = 26.8 MPa ≈ 265 atm`.

**Answer:** Π ≈ 2.68×10⁷ Pa ≈ 26.8 MPa ≈ 265 atm.

---

### Topic 9: Capillarity and pressure-driven flow

**Topic ID:** `capillarity-and-flow`

#### Theory formulas

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-capillarity-and-flow-jurin` | Jurin's law | `h = 2γcosθ/(ρgr₀)` | high |
| `bio1-f-capillarity-and-flow-poiseuille` | Hagen–Poiseuille | `Q = πΔp·d⁴/(128ηl)` | high |
| `bio1-f-capillarity-and-flow-reynolds` | Reynolds number | `Re = ρuL/η` | medium |

**Key trap:** Jurin's law uses **radius** `r₀`, not diameter. Poiseuille uses **diameter** `d` to the fourth power — halving diameter cuts flow by 16. `Re ≪ 10` means laminar; `Re ≈ 3000` (aorta) is turbulent.

#### Calculators

| Calculator ID | What it solves |
|---------------|----------------|
| `bio1-capillary-rise` | `h`, `r₀`, `d`, `γ` from Jurin's law |
| `bio1-poiseuille-flow` | `Q`, `Δp`, `d`, `v` from Poiseuille's law |
| `bio1-reynolds-number` | `Re`, `u`, `η`, `L` |

#### Practice questions

| Question | Type | Difficulty | Formulas |
|----------|------|------------|----------|
| `bio1-q-capillarity-and-flow-1` through `-4` | Calculation | various | jurin, poiseuille, reynolds |

#### General procedure

**Jurin's law (capillary rise):**
1. `h = 2γcosθ/(ρgr₀)`. Use **radius** `r₀` in metres.
2. `cos θ = 1` for clean/wetted glass; `cos θ < 0` for hydrophobic (depression).
3. Capillary length check: `l_c = √(γ/ρg)`. Narrow-tube valid if `2r₀ < l_c`.
4. Rearranged: `r₀ = 2γcosθ/(ρgh)`, `d = 4γcosθ/(ρgh)`, `γ = ρghr₀/(2cosθ)`.
5. Scaling: `h ∝ 1/r₀` — halving radius doubles rise.

**Poiseuille flow:**
1. `Q = πΔp·d⁴/(128ηl)`. Use **diameter** `d`.
2. `v = Q/A = Δp·d²/(32ηl)` (mean speed).
3. Rearranged: `Δp = 128ηlQ/(πd⁴)`, `d = (128ηlQ/(πΔp))^(1/4)`.
4. Scaling: `Q ∝ d⁴` — halving diameter cuts Q by 16; to restore Q need 16× pressure drop.
5. Laminar check: `Re = ρud/η ≪ 10`.

#### Worked example walkthrough

**`bio1-e-physical-constraints-and-biomimicry-3` — Flow through a capillary-sized channel** (medium)

Given: blood η = 3.5 mPa·s, ρ = 1060 kg/m³, d₁ = 30 µm, l = 2.0 mm, Δp = 300 Pa, d₂ = 15 µm.

1. `d₁⁴ = (3.0×10⁻⁵)⁴ = 8.1×10⁻¹⁹ m⁴`.
2. `Q₁ = π(300)(8.1×10⁻¹⁹)/(128 × 3.5×10⁻³ × 2.0×10⁻³) = 8.52×10⁻¹³ m³/s = 0.85 nL/s`.
3. Narrowed: `Q₂ = Q₁ × (d₂/d₁)⁴ = Q₁ × (1/2)⁴ = Q₁/16 = 5.33×10⁻¹⁴ m³/s`.
4. Pressure to restore: `Δp₂ = 300 × 16 = 4.8×10³ Pa = 4.8 kPa`.
5. Mean velocity: `A = π(3.0×10⁻⁵)²/4 = 7.07×10⁻¹⁰ m²`, `u = Q₁/A = 1.21×10⁻³ m/s`.
6. Reynolds: `Re = 1060 × 1.21×10⁻³ × 3.0×10⁻⁵ / 3.5×10⁻³ = 1.1×10⁻² ≪ 1` (laminar).

**Answer:** (a) Q₁ = 0.85 nL/s; (b) Q₂ = 5.3×10⁻¹⁴ m³/s (1/16), Δp needed = 4.8 kPa; (c) u = 1.2×10⁻³ m/s, Re = 1.1×10⁻², firmly laminar.

---

### Topic 10: Physical constraints and biomimicry

**Topic ID:** `physical-constraints-and-biomimicry`

#### Theory formulas

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-physical-constraints-and-biomimicry-allometric-law` | Allometric scaling | `Y = Y₀Mᵇ`, `Y₂/Y₁ = (M₂/M₁)ᵇ` | high |
| `bio1-f-physical-constraints-and-biomimicry-size-limit-scaling` | Size limit from stress | `F ∝ l³`, `A ∝ l²`, `σ = F/A ∝ l` | medium |

**Key trap:** `b = 0.75` for metabolic rate and flow rates; `b = 1.0` (isometric) for volumes. Mass-specific quantity `Y/M ∝ M^(b−1)`. Stress scales linearly with size: doubling size doubles stress.

#### Calculators

| Calculator ID | What it solves |
|---------------|----------------|
| `bio1-allometric-scaling` | `Y₂`, `b`, `M`, `Y₀` from power law |
| `bio1-size-limit-scaling` | `σ`, `A`, `σ₂` from stress scaling |

#### Practice questions

| Question | Type | Difficulty | Formulas |
|----------|------|------------|----------|
| `bio1-q-physical-constraints-and-biomimicry-1` | Calculation | medium | allometric-law |
| `bio1-q-physical-constraints-and-biomimicry-2` | Calculation | medium | size-limit-scaling |
| `bio1-q-physical-constraints-and-biomimicry-3` | Calculation | medium | poiseuille (flow in vessels) |
| `bio1-q-physical-constraints-and-biomimicry-4` | Explanation | medium | conceptual (signals, engineering) |

#### General procedure

**Allometric scaling:**
1. Ratio form: `Y₂ = Y₁ × (M₂/M₁)ᵇ`. `Y₀` cancels.
2. `b = 0.75` for metabolic rate/flow; `b = 1.0` for volumes.
3. Mass-specific: `(Y₂/M₂)/(Y₁/M₁) = (M₂/M₁)^(b−1)`.
4. Log form: `log(Y₂/Y₁) = b·log(M₂/M₁)`.

**Size limit (stress scaling):**
1. `σ = F/A = mg/A`.
2. Scaling: `σ₂/σ₁ = l₂/l₁` (same shape, density).
3. Max size: `σ_max = F/A` → solve for `l_max` or `A_required = mg/σ_allow`.

#### Worked example walkthrough

**`bio1-e-physical-constraints-and-biomimicry-4` — Mouse versus elephant metabolic rate** (medium)

Given: mouse M₁ = 0.020 kg, Y₁ = 1.0 W, elephant M₂ = 5000 kg, b = 0.75.

1. Mass ratio: `M₂/M₁ = 5000/0.020 = 2.5×10⁵`.
2. Rate ratio: `Y₂/Y₁ = (2.5×10⁵)^0.75 = e^(0.75 × ln(2.5×10⁵)) = e^(0.75 × 12.429) = e^9.322 ≈ 1.12×10⁴`.
3. Elephant rate: `Y₂ = 1.0 × 1.12×10⁴ ≈ 1.1×10⁴ W = 11 kW`.
4. Mass-specific: mouse `1.0/0.020 = 50 W/kg`; elephant `1.12×10⁴/5000 ≈ 2.2 W/kg`.
5. Ratio: `(M₂/M₁)^(b−1) = (2.5×10⁵)^(−0.25) ≈ 0.045` → elephant uses ~22× less per kg.

**Answer:** (a) 11 kW; (b) mouse 50 W/kg, elephant 2.2 W/kg; (c) Y/M ∝ M^(−0.25), so 250,000× more mass gives ~22× less per kg.

---

## Gaps Section

### Identified gaps: questions no calculator can answer

| Gap ID | Topic | Question | Reason |
|--------|-------|----------|--------|
| G1 | water | `bio1-q-water-1` | Purely conceptual explanation of polarity and solvation |
| G2 | water | `bio1-q-water-3` | Multi-phase buoyancy + anomaly comparison; no single calculator |
| G3 | water | `bio1-q-water-4` | Derivation of dipole vector sum; qualitative part |
| G4 | what-is-life | `bio1-q-what-is-life-1` | NASA definition clauses; conceptual |
| G5 | what-is-life | `bio1-q-what-is-life-2` | Entropy budget; hand calculation `Q_out = −T_env·ΔS_life` |
| G6 | what-is-life | `bio1-q-what-is-life-3` | Steady state vs equilibrium; multi-part reasoning |
| G7 | what-is-life | `bio1-q-what-is-life-4` | ΔG, K, biosignature, second-law — multi-formula |
| G8 | origin-of-life | `bio1-q-origin-of-life-1` | Carbon isotope ratio; `R = f₁₃/f₁₂`, `δ¹³C` |
| G9 | origin-of-life | `bio1-q-origin-of-life-2` | Autocatalytic growth; exponential law by hand |
| G10 | origin-of-life | `bio1-q-origin-of-life-3` | Miller flask; mole fractions, partial pressure, carbon budget |
| G11 | origin-of-life | `bio1-q-origin-of-life-4` | Miller interpretation; conceptual |
| G12–G15 | electrostatics | `bio1-q-electrostatics-1` through `-4` | Multi-step: geometry + capacitor + energy + ATP |
| G16–G21 | diffusion | `bio1-q-diffusion-1` through `-6` | Multi-step: D from Stokes-Einstein, then time/flux/crossover |
| G22–G25 | osmosis | `bio1-q-osmosis-1` through `-4` | Multi-step: Π from cRT or U-tube; concentration from Π |
| G26–G29 | capillarity-and-flow | `bio1-q-capillarity-and-flow-1` through `-4` | Multi-part: Jurin + Poiseuille + Reynolds |
| G30–G33 | physical-constraints | `bio1-q-physical-constraints-1` through `-4` | Multi-step ratios; scaling laws |

### Honest gaps: exam content never practised

| Topic | Gap | Status |
|-------|-----|--------|
| `what-is-life` | C10 — Dissipative structures | Named in theory, 0 practice questions, 0 worked examples |
| `what-is-life` | C12 — Diffusion-driven pattern formation | Named in theory, 0 practice questions, 0 worked examples |
| `capillarity-and-flow` | Reynolds number | Formula exists, 0 exam entries, 0 exercise items |
| `physical-constraints` | Allometric scaling | Formula exists, 0 exam entries, 0 exercise items |

**Recommendation:** Before the exam, manually work through at least one question from each gap category above. C10 and C12 are pure-recall risks — read the theory slides for those entries.

---

## Worked Problem Workflows

### Workflow A: Capacitor charge calculation (electrostatics, Q5)

**Applies to:** `bio1-q-electrostatics-1`, `bio1-q-electrostatics-2`, `bio1-q-electrostatics-3`, `bio1-q-electrostatics-4`, `bio1-example-capacitor`

**Step-by-step:**
1. **Identify geometry:** spherical cell → `r = d/2`, `A = 4πr²`, `V_cell = (4/3)πr³`.
2. **Count bulk ions:** `n = c·V_cell` (c in mol/L, V in L), `N = n·N_A`.
3. **Compute capacitance:** `C = ε₀εᵣA/d_membrane` (d_membrane ≈ 5 nm, εᵣ ≈ 5).
4. **Compute charge:** `Q = C|V_membrane|` (V_membrane ≈ −70 mV = 0.070 V).
5. **Count excess charges:** `N_excess = Q/e` (e = 1.60×10⁻¹⁹ C).
6. **Compute rarity:** `N_ions/N_excess`.
7. **Optional energy:** `E = ½C|V|²`; `N_ATP = E·N_A/ΔG_ATP`.

**Common mistakes:** Using diameter instead of radius (4× area error, 8× volume error); forgetting εᵣ; using `E = QV` instead of `½QV`; mixing nm and m.

**Links:** Formula `bio1-capacitor`, `bio1-f-electrostatics-ion-count`, `bio1-f-electrostatics-excess-charge`; Calculator `bio1-membrane-capacitor`, `bio1-excess-charge`; Worked example `bio1-example-capacitor`, `bio1-e-electrostatics-2`, `bio1-e-electrostatics-3`.

---

### Workflow B: Diffusion time estimate (diffusion, Q1)

**Applies to:** `bio1-q-diffusion-1` through `-6`, `bio1-example-capacitor` (not directly, but diffusion topic)

**Step-by-step:**
1. **Identify given:** distance `x` and diffusion coefficient `D` (or enough to compute D).
2. **If D not given:** use Stokes–Einstein `D = k_BT/(6πηr)`.
3. **Compute time:** `t = x²/(2D)`.
4. **Check 3D:** if spreading in 3D to radius r, use `t = r²/(6D)`.
5. **Compare with directed transport:** swimming time `t_swim = x/v`; crossover `x* = 2D/v`.

**Common mistakes:** Dropping factor 2; mixing nm and m; using 1D formula for 3D problem.

**Links:** Formula `bio1-diffusion-time`, `bio1-f-diffusion-stokes-einstein`, `bio1-f-diffusion-swim-vs-wait`; Calculator `bio1-diffusion-time`, `bio1-stokes-einstein`, `bio1-swimming-vs-waiting`; Worked example `bio1-e-diffusion-1`, `bio1-f-diffusion-stokes-einstein` (worked example in formula reference).

---

### Workflow C: Osmotic pressure calculation (osmosis, Q2)

**Applies to:** `bio1-q-osmosis-1` through `-4`, Q2

**Step-by-step:**
1. **Identify solute:** NaCl → `i = 2`; glucose → `i = 1`.
2. **Compute particle concentration:** `c` in mol/m³ (1 mM = 1 mol/m³).
3. **Compute Π:** `Π = icRT` (T in K, R = 8.314 J/(mol·K)).
4. **Alternative U-tube:** `Π = ρgΔh` or `Δh = Π/(ρg)`.
5. **Rearranged:** `c = Π/(iRT)` if Π is given.

**Common mistakes:** Forgetting van 't Hoff factor i; using mol/L instead of mol/m³ (1000× error); using °C instead of K.

**Links:** Formula `bio1-f-osmosis-ideal`, `bio1-f-osmosis-u-tube`; Calculator `bio1-osmotic-pressure`, `bio1-osmosis-u-tube`; Worked example: osmosis-ideal worked example in FORMULA_REFERENCE.md.

---

### Workflow D: Poiseuille flow calculation (capillarity-and-flow, Q3)

**Applies to:** `bio1-q-capillarity-and-flow-1` through `-4`, Q3

**Step-by-step:**
1. **Identify given:** Δp, d (diameter!), l, η.
2. **Compute Q:** `Q = πΔp·d⁴/(128ηl)`.
3. **Compute mean speed:** `v = Q/A = Δp·d²/(32ηl)`.
4. **Scaling check:** halving d → Q/16; to restore Q → 16× Δp.
5. **Laminar check:** `Re = ρvd/η ≪ 10`.

**Common mistakes:** Using radius instead of diameter (16× error); forgetting π or using 8 instead of 128; applying to turbulent flow (aorta, Re ≈ 3000).

**Links:** Formula `bio1-f-capillarity-and-flow-poiseuille`, `bio1-f-capillarity-and-flow-reynolds`; Calculator `bio1-poiseuille-flow`, `bio1-reynolds-number`; Worked example `bio1-e-physical-constraints-and-biomimicry-3`.

---

### Workflow E: Jurin's law capillary rise (capillarity-and-flow, Q4)

**Applies to:** `bio1-q-capillarity-and-flow-1` through `-4`, `bio1-q-water-2`, Q4

**Step-by-step:**
1. **Identify given:** γ, ρ, g, θ, r₀ (radius!).
2. **Compute h:** `h = 2γcosθ/(ρgr₀)`.
3. **Check self-consistency:** `l_c = √(γ/ρg)`; valid if `2r₀ < l_c`.
4. **Scaling:** `h ∝ 1/r₀` — halving radius doubles h.
5. **Hydrophobic:** `cos θ < 0` → depression, not rise.

**Common mistakes:** Using diameter instead of radius (2× error); dropping factor 2; forgetting cos θ sign.

**Links:** Formula `bio1-f-capillarity-and-flow-jurin`; Calculator `bio1-capillary-rise`; Worked example `bio1-e-water-1`, `bio1-q-water-2`.

---

### Workflow F: Entropy budget / second law (what-is-life, C5, C6, C11, C12)

**Applies to:** `bio1-q-what-is-life-2`, `bio1-q-what-is-life-3`, `bio1-q-what-is-life-4`

**Step-by-step:**
1. **Write budget:** `ΔS_total = ΔS_life + Q_out/T_env ≥ 0`.
2. **Use T_env** (surroundings temperature), not cell temperature.
3. **Minimum heat:** `Q_out,min = −T_env·ΔS_life` (set ΔS_total = 0).
4. **Actual heat:** `ΔS_env = Q_out/T_env`; `ΔS_total = ΔS_life + ΔS_env`.
5. **Check:** `ΔS_total ≥ 0` → legal; `< 0` → violation.

**Common mistakes:** Using cell temperature instead of T_env; sign errors on ΔS_life (negative for ordering).

**Links:** Formula `bio1-f-what-is-life-entropy-budget`; Worked example `bio1-e-what-is-life-1`, `bio1-e-what-is-life-3`.

---

### Workflow G: Gibbs free energy and equilibrium (what-is-life, C11, C12)

**Applies to:** `bio1-q-what-is-life-4`

**Step-by-step:**
1. **Compute ΔG:** `ΔG = ΔH − TΔS` (match units: kJ or J).
2. **Interpret:** `< 0` forward favoured; `> 0` reverse favoured; `= 0` equilibrium.
3. **Crossover temperature:** `T* = ΔH/ΔS`.
4. **Equilibrium constant:** `ln K = −ΔG/(RT)`.
5. **Biosignature:** large K means reactants can't coexist at equilibrium → disequilibrium → candidate biosignature (not proof).
6. **Second-law check for organism:** `ΔS_total = ΔS_life + Q_out/T_env ≥ 0`.

**Common mistakes:** Adding TΔS instead of subtracting; using 298 K instead of given T; reading ΔG < 0 as "fast" rather than "favoured direction".

**Links:** Formula `bio1-f-what-is-life-gibbs-free-energy`, `bio1-f-what-is-life-entropy-budget`; Worked example `bio1-e-what-is-life-2`, `bio1-e-what-is-life-3`.

---

### Workflow H: Allometric scaling (physical-constraints)

**Applies to:** `bio1-q-physical-constraints-and-biomimicry-1`

**Step-by-step:**
1. **Ratio form:** `Y₂ = Y₁ × (M₂/M₁)ᵇ` (Y₀ cancels).
2. **Exponent:** `b = 0.75` for metabolic rate/flow; `b = 1.0` for volumes.
3. **Mass-specific:** `(Y₂/M₂)/(Y₁/M₁) = (M₂/M₁)^(b−1)`.
4. **Log form:** `log(Y₂/Y₁) = b·log(M₂/M₁)`.

**Common mistakes:** Using b = 0.75 for volumes; comparing per-kg with whole-animal values; assuming Y₀ differs between animals.

**Links:** Formula `bio1-f-physical-constraints-and-biomimicry-allometric-law`; Calculator `bio1-allometric-scaling`; Worked example `bio1-e-physical-constraints-and-biomimicry-4`, `bio1-e-physical-constraints-and-biomimicry-1`.

---

### Workflow I: Size limit from stress scaling (physical-constraints)

**Applies to:** `bio1-q-physical-constraints-and-biomimicry-2`

**Step-by-step:**
1. **Compute stress:** `σ = F/A = mg/A`.
2. **Scaling:** `σ₂/σ₁ = l₂/l₁` (same shape, density).
3. **Max size:** `σ_max = F/A` → `A_required = mg/σ_allow` or solve for `l_max`.
4. **Juvenile vs adult:** mass ∝ l³, area ∝ l², stress ∝ l.

**Common mistakes:** Forgetting mass scales as l³ (not l²); using isometric b = 1.0 incorrectly.

**Links:** Formula `bio1-f-physical-constraints-and-biomimicry-size-limit-scaling`; Calculator `bio1-size-limit-scaling`; Worked example `bio1-e-physical-constraints-and-biomimicry-2`.

---

## Quick Reference: Formula → Calculator → Practice Question

| Formula | Calculator | Primary practice questions |
|---------|-----------|---------------------------|
| `t ≈ x²/(2D)` | `bio1-diffusion-time` | Q1, diffusion-1..6 |
| `Π = icRT` | `bio1-osmotic-pressure` | Q2, osmosis-1..4 |
| `Q = πΔp·d⁴/(128ηl)` | `bio1-poiseuille-flow` | Q3, capillarity-and-flow-1..4 |
| `h = 2γcosθ/(ρgr₀)` | `bio1-capillary-rise` | Q4, water-2, capillarity-and-flow-1..4 |
| `C = ε₀εᵣA/d` | `bio1-membrane-capacitor` | Q5, electrostatics-1..4 |
| `N = Q/e` | `bio1-excess-charge` | Q5, electrostatics-1..4 |
| `ΔG = ΔH − TΔS` | — (hand) | what-is-life-2..4 |
| `ΔS_total = ΔS_life + Q_out/T_env ≥ 0` | — (hand) | what-is-life-2..4 |
| `Y = Y₀Mᵇ` | `bio1-allometric-scaling` | physical-constraints-1 |
| `σ ∝ l` | `bio1-size-limit-scaling` | physical-constraints-2 |
| `Re = ρuL/η` | `bio1-reynolds-number` | capillarity-and-flow-1..4 (laminar check) |
| `D = k_BT/(6πηr)` | `bio1-stokes-einstein` | diffusion-1..6 (D sub-step) |
| `j = −D·∂c/∂x` | `bio1-ficks-law` | diffusion-1..6 (flux sub-step) |
| `x* = 2D/v` | `bio1-swimming-vs-waiting` | diffusion-1..6 (crossover sub-step) |

---

## Exam-Day Checklist

- [ ] **Q1 (diffusion):** `t = x²/(2D)`, check units (m, m²/s, s), don't drop factor 2.
- [ ] **Q2 (osmotic pressure):** `Π = icRT`, i = 2 for NaCl, 1 for glucose, T in K, c in mol/m³.
- [ ] **Q3 (Poiseuille):** `Q = πΔp·d⁴/(128ηl)`, use **diameter**, halving d → Q/16.
- [ ] **Q4 (Jurin):** `h = 2γcosθ/(ρgr₀)`, use **radius**, `h ∝ 1/r₀`, check capillary length.
- [ ] **Q5 (capacitor):** `C = ε₀εᵣA/d`, `Q = CV`, `N = Q/e`, sphere area `4πr²`, volume `(4/3)πr³`.
- [ ] **C5, C6 (entropy budget):** `ΔS_total = ΔS_life + Q_out/T_env ≥ 0`, use T_env not cell T.
- [ ] **C11, C12 (Gibbs + biosignature):** `ΔG = ΔH − TΔS`, `ln K = −ΔG/(RT)`, disequilibrium = candidate biosignature not proof.
- [ ] **Gap areas C10, C12:** Read theory slides — dissipative structures and diffusion-driven pattern formation are named but never practised.
- [ ] **Scaling traps:** allometric b = 0.75 (metabolic/flow) vs b = 1.0 (volumes); stress σ ∝ l.
- [ ] **Unit traps:** 1 mM = 1 mol/m³, nm → m, °C → K, don't confuse radius/diameter.

---

## Source Manifest

This document references the following source files (none were modified):

- `src/bio1/module.json` — module metadata and overview
- `src/bio1/topics.json` — 10 topics with formula/calculator/example mappings
- `src/bio1/content.json` — 2 formulas (capacitor, diffusion-time) and 1 example (capacitor)
- `src/bio1/calculators.js` — 20 calculator registrations
- `src/bio1/calculators/*.js` — 20 individual calculator implementations
- `src/bio1/sims.js` — 3 simulation registrations
- `docs/FORMULA_REFERENCE.md` — all BIO1 formula cards (lines 15–999)
- `docs/WORKED_EXAMPLES_REFERENCE.md` — all 34 BIO1 worked examples
- `docs/PRACTICE_QUESTIONS_REFERENCE.md` — all BIO1 practice questions (through `bio1-q-what-is-life-4`)
