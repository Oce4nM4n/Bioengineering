# BIO1 Exam Problem-Solving Workflows — Expanded Exam-Prep Guide

**Module:** BIO1 — The characteristics and physical requirements of life
**Document:** `docs/exam-workflows/bio1-workflows.md`
**Constraint:** This document only references source material; no source files under `src/` are modified.
**Target length:** ~2500–4000 lines

---

# 1. Module Overview & Exam Structure

## 1.1 Module identity (from module.json)

| Field | Value |
|-------|-------|
| Module code | `BIO1` |
| Title | The characteristics and physical requirements of life |
| Short title | Physical principles of life |
| Subtitle | What life is, what it needs to exist, and the physics — energy, water and transport — that decides how any living system can possibly work. |
| Assessment | Graded 2-hour multiple-choice paper, 80 % of final grade |
| Related source | `src/bio1/module.json` |

## 1.2 Exam structure

The published BIO1 exam list is a **topic map**, not a model paper. It contains **17 orientation entries**: 5 quantitative bullets Q1–Q5 and 12 conceptual bullets C1–C12. The actual paper differs word-for-word from this list; only priority is inferable, never frequency of appearance.

| Entry type | Count | IDs | Nature |
|------------|-------|-----|--------|
| Quantitative | 5 | Q1–Q5 | Calculation with formulas |
| Conceptual | 12 | C1–C12 | Interpretation, explanation, derivation |

## 1.3 Quantitative core (Q1–Q5)

| ID | Topic | Formula | Calculator |
|----|-------|---------|------------|
| Q1 | Diffusion | `t ≈ x²/(2D)` | `bio1-diffusion-time` |
| Q2 | Osmotic pressure | `Π = icRT` | `bio1-osmotic-pressure` |
| Q3 | Poiseuille flow | `Q = πΔp·d⁴/(128ηl)` | `bio1-poiseuille-flow` |
| Q4 | Capillarity (Jurin) | `h = 2γcosθ/(ρgr₀)` | `bio1-capillary-rise` |
| Q5 | Electrostatics (capacitor + energy) | `C = ε₀εᵣA/d`, `E = ½QV = ½CV²` | `bio1-membrane-capacitor`, `bio1-excess-membrane-charge` |

## 1.4 Priorities

### High — the quantitative core (9 of 17 entries)

Q1–Q5 plus C5 (ATP/stoichiometric energy conversion), C6 (forms of energy, storage in cells), C11 (transport processes), C12 (diffusion leading to pattern formation). The exercise sheet EX1 reinforces these: all 13 arrow-marked quiz items sit in these areas or in ATP/energy conversion, and all four discussion parts do too.

### Medium — conceptual support

C1 why water is special, C2 requirements for life, C3 characteristics of living systems and why viruses are often not counted as alive, C4 living organisms generating large-scale geological structures, C7 RNA-world argument, C8 physical constraints on properties of living systems, C10 dissipative structures. No exercise items; worth reading, not calculating.

### Low — slides only

Reynolds number and allometric scaling law each have **0 exam entries and 0 exercise items**. Course administration/tracks, search for life beyond Earth, resilience/mass extinction, biomimicry closing block.

## 1.5 All ten topics with priority, exam items, formulas, calculators, sims, practice questions

| # | Topic ID | Topic name | Priority | Exam items | Formulas | Calculators | Sims | Practice questions |
|---|----------|------------|----------|------------|----------|-------------|------|---------------------|
| 1 | `bioengineering-course` | Course, tracks and project menus | low | none | grade-weights, pass-rule, menu-counts | — | — | bio1-q-bioengineering-course-1..4 |
| 2 | `what-is-life` | What is life | medium | C2, C3 | entropy-budget, gibbs-free-energy | bio1-free-energy-budget | — | bio1-q-what-is-life-1..4 |
| 3 | `energy-and-dissipation` | Energy sources, steady state and dissipation | medium | C5, C6, C10 | capacitor-energy, entropy-production | bio1-atp-budget, bio1-capacitor-energy, bio1-trna-discrimination | — | bio1-q-energy-and-dissipation-1..6 |
| 4 | `water` | Water: polarity, solvent power, density anomaly | medium | C1 | water-density, water-dipole | bio1-capillary-rise | — | bio1-q-water-1..4 |
| 5 | `origin-of-life` | Origin of life | medium | C4, C7 | carbon-isotope-ratio, autocatalytic-growth | bio1-carbon-isotope-ratio | — | bio1-q-origin-of-life-1..4 |
| 6 | `electrostatics` | Energy storage: ATP, gradients, membrane capacitor | high | Q5 | capacitor, atp-budget, ion-count, excess-charge | bio1-membrane-capacitor, bio1-excess-membrane-charge, bio1-atp-budget, bio1-atp-storage, bio1-atp-vs-electrical | — | bio1-q-electrostatics-1..4 |
| 7 | `diffusion` | Diffusion: Fick's law, Stokes-Einstein, swim vs wait | high | Q1, C12 | diffusion-time, fick-law, stokes-einstein, swim-vs-wait | bio1-diffusion-time, bio1-stokes-einstein, bio1-ficks-law, bio1-swim-vs-wait | bio1-diffusion-vs-swimming, bio1-surface-to-volume | bio1-q-diffusion-neurotransmitter, bio1-q-diffusion-1..6 |
| 8 | `osmosis` | Osmosis, osmotic pressure, cell tonicity | high | Q2 | osmosis-ideal, osmosis-u-tube, osmosis-solute-fraction | bio1-osmotic-pressure, bio1-turgor-pressure | — | bio1-q-osmosis-1..4 |
| 9 | `capillarity-and-flow` | Capillarity and pressure-driven flow | high | Q3, Q4 | jurin, poiseuille, reynolds | bio1-capillary-rise, bio1-poiseuille-flow, bio1-reynolds-number | — | bio1-q-capillarity-and-flow-1..4 |
| 10 | `physical-constraints-and-biomimicry` | Physical constraints and biomimicry | medium | C8 | allometric-law, size-limit-scaling | bio1-allometric-law, bio1-ecoli-ribosomes, bio1-fat-cell-energy-density | — | bio1-q-physical-constraints-and-biomimicry-1..4 |

**Honest gaps (never practised, pure-recall risk):** C10 dissipative structures and C12 diffusion-driven pattern formation are named on the slides, explained in theory, but never appear in any practice question. Reynolds number and allometric scaling have formulas but 0 exam entries and 0 exercise items.

---

# 2. How to Use This Document

Six-step triage for any BIO1 exam question:

### Step 1 — Identify topic (10 topics)

Map the question to one topic ID from Section 1.5. Topic tells you which formula table, calculators and practice questions apply.

### Step 2 — Identify question type

| Type | What it asks | Example |
|------|--------------|---------|
| Plug-in calculation | Formula, numbers given, compute unknown | Q1 diffusion time |
| Derive-then-evaluate | Rearrange formula, substitute | Q2 osmotic pressure |
| Work on printed letters | Symbolic derivation | Fick's law sign convention |
| Order-of-magnitude | Estimate, 1 sig fig, dominant assumption | All EX1 items |
| Explain mechanism | Words, cause→effect | C5 entropy budget |
| Compare two systems | Same quantity for both, verdict | Swim vs wait crossover |

### Step 3 — Pick formula from topic subsection (Section 3)

Use the formula IDs and LaTeX exactly as in `content.json` and `topics.json`.

### Step 4 — Check calculator (coverage matrix in Section 5)

Match calculator ID to topic/question. Mark `✓` if it can answer, blank otherwise, "HAND CALCULATION" if none exists.

### Step 5 — Mirror worked example

Step-by-step walkthrough in Section 3 mirrors an actual worked example; copy its structure with your numbers.

### Step 6 — Check traps (Section 8)

Factor 2, radius vs diameter, mM→mol/m³, °C→K, T_env vs cell T, etc.

---

# 3. Per-Topic Deep Dives (ALL 10 topics)

## 3.1 Topic 1 — `bioengineering-course` (Course, tracks and project menus)

**Priority:** low  
**Exam items:** none  
**Formulas:** `bio1-f-bioengineering-course-grade-weights`, `bio1-f-bioengineering-course-pass-rule`, `bio1-f-bioengineering-course-menu-counts`  
**Calculators:** none (hand calculation)  
**Sims:** none  
**Practice questions:** bio1-q-bioengineering-course-1, -2, -3, -4 (4 questions)

### Theory
The course is assessed by a 2-hour multiple-choice final exam (80 %) plus a poster with presentation (40 %). The two printed weights sum to 120 %, not 100 %, because they act on two separately reported components, not on one pie. Four tracks exist (BED, MIM, NeuroRobotics, ENV) but none is tested directly.

### Key formulas (IDs + LaTeX)

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-bioengineering-course-grade-weights` | Final grade from exam and project | `G = w_exam·g_exam + w_project·g_project`, `w_exam = 0.80`, `w_project = 0.40` | medium |
| `bio1-f-bioengineering-course-pass-rule` | Pass rule: exam AND project | `P = E · R`, `P = 1 ⟺ exam passed AND project passed` | medium |
| `bio1-f-bioengineering-course-menu-counts` | Project topics and capped seats | `N_topics = n_tracks · n_topics/track`, `N_capped = n_capped · c` | low |

**Key trap:** Weights 80 % and 40 % sum to 120 %. Maximum possible grade is 12.0, not 10.

### General procedure
**Grade calculation:** convert weights to fractions, multiply each component grade by its weight, add. Sanity-check: max `G = 0.80×10 + 0.40×10 = 12.0`.
**Pass rule:** read exam flag `E` and project flag `R`; `P = E·R`; only `(1,1)` passes.
**Menu counts:** `N_topics = n_tracks × n_topics/track`; `N_capped = n_capped × c`; groups = `N_capped / group_size`.

### Worked example walkthrough
`bio1-e-bioengineering-course-1` — final grade of 27020 from exam and poster.
Given: exam weight 80 %, project weight 40 %, exam grade 8.5, poster grade 7.0.
1. `w_exam = 0.80`, `w_project = 0.40`.
2. `C_exam = 0.80 × 8.5 = 6.8`, `C_project = 0.40 × 7.0 = 2.8`.
3. `G = 6.8 + 2.8 = 9.6`.
4. Max grade = 12.0.

**Answer:** `G = 9.6`; largest possible grade is `12.0`.

### Generalized variations
1. **Weights change:** if exam were 70 % and project 50 %, recompute `G = 0.70·g_exam + 0.50·g_project`; max = 12.0 still (weights sum to 120 %).
2. **Inverse problem:** given target `G = 10.0` and fixed poster 8.5, solve `g_exam = (10.0 − 0.40×8.5)/0.80 = 8.25`.
3. **Compensation trap:** exam 10, project 0 → `G = 8.0` but does NOT pass (AND rule); exam 3, project 9 → `G = 6.0` but does NOT pass.

### Common mistakes/traps
- Renormalising 80/40 to 80/120 and 40/120 (that gives a weighted average, not the reported sum).
- Reading `G = 9.0` as 90 %.
- Assuming exam can compensate for a failed project (it cannot; AND rule).

### Links
Theory → formulas → calculators (none) → practice questions `bio1-q-bioengineering-course-1..4`.

---

## 3.2 Topic 2 — `what-is-life` (What is life)

**Priority:** medium  
**Exam items:** C2, C3 (conceptual)  
**Formulas:** `bio1-f-what-is-life-entropy-budget`, `bio1-f-what-is-life-gibbs-free-energy`  
**Calculators:** `bio1-free-energy-budget`  
**Sims:** none  
**Practice questions:** bio1-q-what-is-life-1, -2, -3, -4 (4 questions)

### Theory
NASA working definition: life is a self-sustaining chemical system capable of Darwinian evolution. Four agreed characteristics: out of thermodynamic equilibrium in steady state; apparent second-law violation paid for by larger increase elsewhere; evolution; cellular organisation. Three conditions for life: liquid water, energy source, biomolecule-compatible temperature.

### Key formulas (IDs + LaTeX)

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-what-is-life-entropy-budget` | Second-law entropy budget | `ΔS_total = ΔS_life + Q_out/T_env ≥ 0` | high |
| `bio1-f-what-is-life-gibbs-free-energy` | Gibbs free energy | `ΔG = ΔH − TΔS` | medium |

**Key trap:** Use `T_env` (surroundings temperature) in `Q_out/T_env`, not the cell's internal temperature. `ΔG < 0` means forward direction favoured, not fast.

### Calculators that apply
- `bio1-free-energy-budget`: ΔG, entropy production, Q_diss, T_cross, Q_min — entropy budget and Gibbs free energy.

### Sims: none

### Practice questions count and IDs
4: `bio1-q-what-is-life-1` (explanation), `-2` (calculation), `-3` (interpretation), `-4` (calculation).

### Worked example walkthrough
`bio1-e-what-is-life-1` — waste heat a vent bacterium must dump.
Given: cell at 360 K, seawater `T_env = 300 K`, `ΔS_life = −210 J/mol/K`, `Q_out = 80 kJ/mol`.
(a) Minimum waste heat: `Q_out,min = −T_env·ΔS_life = −300 × (−210) = 63,000 J/mol = 63 kJ/mol`.
(b) Total entropy with actual 80 kJ/mol: `ΔS_env = 80,000/300 = 266.7 J/mol/K`; `ΔS_total = −210 + 266.7 = +56.7 J/mol/K ≥ 0`. No violation.
(c) Maximum ordering at 80 kJ/mol: `ΔS_life,min = −ΔS_env = −266.7 J/mol/K`.

**Answer:** (a) 63 kJ/mol; (b) `ΔS_total = +56.7 J/mol/K`, no law broken; (c) up to −266.7 J/mol/K ordering.

### Generalized procedure
**Entropy budget:** write `ΔS_total = ΔS_life + Q_out/T_env ≥ 0`; use `T_env`; set `ΔS_total = 0` for minimum heat `Q_out,min = −T_env·ΔS_life`; for actual heat compute `ΔS_env = Q_out/T_env` then `ΔS_total`; check `≥ 0`.
**Gibbs free energy:** `ΔG = ΔH − TΔS` (match units); `< 0` forward favoured, `> 0` reverse, `= 0` equilibrium; crossover `T* = ΔH/ΔS`; `ln K = −ΔG/(RT)`; coupled reactions add ΔG.

### Generalized question variations (≥3)
1. **T_env changes:** recompute `Q_out,min = −T_env·ΔS_life` with `T_env = 275 K` instead of 300 K.
2. **Inverse:** given `Q_out = 55 kJ/mol` and `ΔS_life = −160 J/mol/K`, find max ordering `ΔS_life,min = −Q_out/T_env`.
3. **Violation check:** `Q_out = 40 kJ/mol` gives `ΔS_total = −160 + 40000/275 = −14.5 J/mol/K < 0` → impossible.

### Common mistakes/traps
- Using cell temperature (305 K) instead of `T_env` (275 K).
- Sign errors on `ΔS_life` (negative for ordering).
- Reading `ΔG < 0` as "fast" rather than "favoured direction".

### Links
Theory → entropy-budget → `bio1-free-energy-budget` → `bio1-q-what-is-life-2`.

---

## 3.3 Topic 3 — `energy-and-dissipation` (Energy sources, steady state and dissipation)

**Priority:** medium  
**Exam items:** C5, C6, C10  
**Formulas:** `bio1-f-energy-and-dissipation-capacitor-energy`, `bio1-f-energy-and-dissipation-entropy-production`  
**Calculators:** `bio1-atp-budget`, `bio1-capacitor-energy`, `bio1-trna-discrimination`, `bio1-free-energy-budget`  
**Sims:** none  
**Practice questions:** bio1-q-energy-and-dissipation-1..6 (6 questions)

### Theory
Four harvested energy sources: light, pyrite FeS₂, organics, gradients. Cells spend energy on gradients, ATP/NADH, biosynthesis. Equilibrium vs steady state: steady state has constant concentrations but non-zero flux, no detailed balance, free energy held above minimum. Prigogine dissipative structures, England entropy production.

### Key formulas (IDs + LaTeX)

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-energy-and-dissipation-capacitor-energy` | Stored energy in charge-separated membrane | `E = ½QV = Q²/(2C) = ½CV²` | high |
| `bio1-f-energy-and-dissipation-entropy-production` | Entropy production and free energy released | `ΔS_universe = ΔS_cell + Q_diss/T`, `ΔG = −TΔS_universe` | high |

**Key trap:** At steady state `dS_cell = 0`, so all released free energy leaves as heat `Q_diss = −ΔG`. Never use `E = QV`; the factor ½ is essential because voltage rises linearly during charging.

### Calculators that apply
- `bio1-capacitor-energy`: `E = ½QV = Q²/(2C) = ½CV²`; `C = Aεᵣε₀/d`.
- `bio1-atp-budget`: `n_ATP = E/ΔG_ATP`, `N_ATP = E·N_A/ΔG_ATP`, power from turnover.
- `bio1-free-energy-budget`: ΔG, entropy production, Q_diss.
- `bio1-trna-discrimination`: equilibrium discrimination error rate (energy-and-dissipation topic).

### Sims: none

### Practice questions count and IDs
6: `bio1-q-energy-and-dissipation-1..6`.

### Worked example walkthrough
`bio1-e-energy-and-dissipation-1` — membrane charge separation into ATP.
Given: spherical cell r = 0.50 µm, bilayer d = 4.0 nm, εᵣ = 2.0, Q = 3.1×10⁻¹⁵ C, 50 rebuilds/s, ΔG_ATP = 50 kJ/mol.
1. Area: `A = 4πr² = 4π(5.0×10⁻⁷)² = 3.14×10⁻¹² m²`.
2. Capacitance: `C = ε₀εᵣA/d = (8.854×10⁻¹²)(2)(3.14×10⁻¹²)/(4.0×10⁻⁹) = 1.39×10⁻¹⁴ F`.
3. Voltage: `V = Q/C = 3.1×10⁻¹⁵/1.39×10⁻¹⁴ = 0.223 V`.
4. Stored energy: `E = ½QV = ½(3.1×10⁻¹⁵)(0.223) = 3.46×10⁻¹⁶ J`.
5. Power at 50 rebuilds/s: `P = 50 × 3.46×10⁻¹⁶ = 1.73×10⁻¹⁴ W`.
6. ATP/s: `N_ATP/s = P/(ΔG_ATP/N_A) = 1.73×10⁻¹⁴/(50000/6.022×10²³) ≈ 2.1×10⁵ ATP/s`.

**Answer:** C = 1.39×10⁻¹⁴ F, V = 0.223 V, E = 3.46×10⁻¹⁶ J/cell, P = 1.73×10⁻¹⁴ W, ≈ 2.1×10⁵ ATP/s.

### Generalized procedure
**Stored energy (capacitor-energy):** `C = ε₀εᵣA/d`; `Q = C|V|`; `E = ½Q|V| = ½C|V|²`; if ATP cost given `N_ATP = E·N_A/ΔG_ATP`; if turnover rate given `P = E × rate`, ATP/s = `P/(ΔG_ATP/N_A)`.
**Entropy production (entropy-production):** `ΔG = ΔH − TΔS`; `ΔS_universe = −ΔG/T`; steady state `Q_diss = −ΔG = T·ΔS_universe`; check `ΔS_universe ≥ 0`.

### Generalized question variations (≥3)
1. **Rebuild rate changes:** at 100 rebuilds/s instead of 50, power and ATP/s double.
2. **Voltage changes:** doubling V quadruples stored energy (E ∝ V²).
3. **ΔG_ATP changes:** if ΔG_ATP = 30 kJ/mol instead of 50, ATP/s increases by factor 50/30.

### Common mistakes/traps
- Using `E = QV` instead of `½QV` (2× error).
- Mixing nm and m in thickness.
- Forgetting `dS_cell = 0` at steady state.

### Links
Theory → capacitor-energy → `bio1-capacitor-energy`, `bio1-atp-budget` → `bio1-q-energy-and-dissipation-1..4`.

---

## 3.4 Topic 4 — `water` (Water: polarity, solvent power, density anomaly)

**Priority:** medium  
**Exam items:** C1  
**Formulas:** `bio1-f-water-density`, `bio1-f-water-dipole`  
**Calculators:** `bio1-capillary-rise` (used for water-2)  
**Sims:** none  
**Practice questions:** bio1-q-water-1..4 (4 questions)

### Theory
Oxygen pulls shared electron pairs closer; H carries δ+, O δ−; bent geometry (104.5°) prevents bond dipoles cancelling → permanent dipole μ = 1.85 D. Water is both H-bond donor and acceptor. Hydration shells around ions; oil excluded (no dipole, no H-bond sites). Ice less dense than liquid water (917 vs 1000 kg/m³) so ice floats; water densest at 4 °C.

### Key formulas (IDs + LaTeX)

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-water-density` | Density of water | `ρ = m/V` | medium |
| `bio1-f-water-dipole` | Dipole moment of water | `μ = qd`, `μ = 2ql·cos(θ/2)` | medium |

**Key trap:** `μ = 2ql·cos(θ/2)` is a vector sum, not `2ql` (naive sum is 1.63× too large). Ice floats because ρ_ice < ρ_water; densest at 4 °C.

### Calculators that apply
- `bio1-capillary-rise`: Jurin's law `h = 2γcosθ/(ρgr₀)` (used for water-2).

### Sims: none

### Practice questions count and IDs
4: `bio1-q-water-1` (explanation), `-2` (calculation), `-3` (interpretation), `-4` (derivation).

### Worked example walkthrough
`bio1-e-water-2` — floating versus sunken ice.
Given: ice block 2.0 m side (V = 8.0 m³), ρ_ice = 917 kg/m³, ρ_water(4 °C) = 1000 kg/m³, pond area 200 m².
1. Mass: `m = 917 × 8.0 = 7336 kg`.
2. Floating: `V_sub = m/ρ_water = 7.336 m³`. Draft = 7.336/4.0 = 1.834 m. Freeboard = 2.0 − 1.834 = 0.166 m.
3. Sunken: displaces full 8.0 m³. Extra displaced = 0.664 m³. Level rise = 0.664/200 = 3.32 mm.
4. Melting: meltwater volume = 7.336 m³ = displaced volume. Level unchanged.

**Answer:** Freeboard 16.6 cm; sinking raises level 3.3 mm; melting leaves level unchanged; cooling 4 °C→0 °C expands 0.020 %, freezing expands 9.05 %.

### Generalized procedure
**Density/anomaly:** `ρ = m/V`; floating: displaced mass = object mass; submerged fraction = ρ_object/ρ_liquid; freeboard = total height − draft; freezing expansion `ΔV/V = ρ_liquid/ρ_ice − 1 ≈ 9.05 %`.
**Dipole:** `μ = 2ql·cos(θ/2)`; `q = μ/(2l·cos(θ/2))`; `d = μ/q`; naive `2ql` overestimates by `1/cos(θ/2) ≈ 1.63`.

### Generalized question variations (≥3)
1. **Contact angle changes:** Jurin's law with `cos θ = 0.5` halves the rise.
2. **Radius doubles:** capillary rise halves (h ∝ 1/r₀).
3. **Temperature change:** cooling 4 °C→0 °C expands liquid by only ~0.020 %, negligible vs freezing 9.05 %.

### Common mistakes/traps
- Using diameter instead of radius in Jurin's law (2× error).
- Saying "level rises when lake freezes" — wrong for floating sheet; extra volume becomes freeboard.
- Reporting dipole as H⁺ and O²⁻ instead of partial charges ≈ 0.33 e.

### Links
Theory → water-dipole → `bio1-capillary-rise` → `bio1-q-water-2`.

---

## 3.5 Topic 5 — `origin-of-life` (Origin of life)

**Priority:** medium  
**Exam items:** C4, C7  
**Formulas:** `bio1-f-origin-of-life-carbon-isotope-ratio`, `bio1-f-origin-of-life-autocatalytic-growth`  
**Calculators:** `bio1-carbon-isotope-ratio`  
**Sims:** none  
**Practice questions:** bio1-q-origin-of-life-1..4 (4 questions)

### Theory
Abiogenesis vs panspermia; 4.1-Ga zircon with high ¹³C/¹²C; Miller 1953 spark discharge; RNA world; life as geological force (O₂ rise, reefs, coal). Carbon isotope ratio R = f₁₃/f₁₂; δ¹³C = (R_sample/R_std − 1)×1000 per mil. Autocatalytic growth d[A]/dt = k[A][S], `[A](t)` = [A]₀e^(k[S]t), t₁/₂ = ln2/(k[S]).

### Key formulas (IDs + LaTeX)

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-origin-of-life-carbon-isotope-ratio` | Carbon isotope ratio | `R = N(¹³C)/N(¹²C) = f₁₃/f₁₂`, `δ¹³C = (R_sample/R_std − 1)×1000` | high |
| `bio1-f-origin-of-life-autocatalytic-growth` | Autocatalytic growth | `d[A]/dt = k[A][S]`, `[A](t) = [A]₀e^(k[S]t)`, `t₁/₂ = ln2/(k[S])` | medium |

**Key trap:** `R = f₁₃/f₁₂` uses atom fractions; for autocatalysis `[S]` held constant (pseudo-first-order). Catch-up time `t* = ln([A]₀/[B]₀)/(r_B − r_A)`.

### Calculators that apply
- `bio1-carbon-isotope-ratio`: `R`, `f13`, `f12`, `δ¹³C` against VPDB (R_std = 0.0112372).

### Sims: none

### Practice questions count and IDs
4: `bio1-q-origin-of-life-1..4`.

### Worked example walkthrough
`bio1-e-origin-of-life-2` — two competing RNA replicators.
Given: k_A = 0.020, k_B = 0.045 L/(mol·s), [S] = 0.50 mM, [A]₀ = 10⁻⁸, [B]₀ = 10⁻¹² mol/L.
1. r_A = 0.020 × 5.0×10⁻⁴ = 1.0×10⁻⁵ s⁻¹; t₁/₂,A = 0.693/1.0×10⁻⁵ = 6.93×10⁴ s = 19.3 h.
2. r_B = 0.045 × 5.0×10⁻⁴ = 2.25×10⁻⁵ s⁻¹; t₁/₂,B = 0.693/2.25×10⁻⁵ = 3.08×10⁴ s = 8.56 h.
3. Catch-up: `t* = ln(10⁴)/(1.25×10⁻⁵) = 9.21/1.25×10⁻⁵ = 7.37×10⁵ s = 8.53 days`.
4. Doublings of B: `n = 2.25×10⁻⁵ × 7.37×10⁵/0.693 ≈ 24`.

**Answer:** r_A = 1.0×10⁻⁵ s⁻¹ (t₁/₂ = 19.3 h), r_B = 2.25×10⁻⁵ s⁻¹ (t₁/₂ = 8.56 h), B overtakes at 8.53 days after 24 doublings, B wins.

### Generalized procedure
**Carbon isotope ratio:** `R = f₁₃/f₁₂`; `f₁₃ = R/(1+R)`, `f₁₂ = 1/(1+R)`; `δ¹³C = (R_sample/R_std − 1)×1000`; positive δ = enriched in ¹³C = ¹²C preferentially consumed.
**Autocatalytic growth:** `r = k[S]`; `t₁/₂ = ln2/r`; `` `[A](t)` `` = [A]₀e^(rt); catch-up `t* = ln([A]₀/[B]₀)/(r_B − r_A)`.

### Generalized question variations (≥3)
1. **Standard ratio changes:** recompute δ¹³C with R_std = 0.011 (slightly different VPDB).
2. **Substrate changes:** doubling [S] doubles r and halves t₁/₂.
3. **Inverse:** given t* and rates, solve for initial ratio [A]₀/[B]₀.

### Common mistakes/traps
- Reading positive δ¹³C as proof of life (it is not; dates carbon processing to 4.1 Ga).
- Confusing atom % with mass %.
- Holding [S] constant in a closed vessel (substrate is consumed).

### Links
Theory → carbon-isotope-ratio → `bio1-carbon-isotope-ratio` → `bio1-q-origin-of-life-1`.

---

## 3.6 Topic 6 — `electrostatics` (Energy storage in cells)

**Priority:** high  
**Exam items:** Q5  
**Formulas:** `bio1-capacitor`, `bio1-f-electrostatics-atp-budget`, `bio1-f-electrostatics-ion-count`, `bio1-f-electrostatics-excess-charge`  
**Calculators:** `bio1-membrane-capacitor`, `bio1-excess-membrane-charge`, `bio1-atp-budget`, `bio1-atp-storage`, `bio1-atp-vs-electrical`  
**Sims:** none  
**Practice questions:** bio1-q-electrostatics-1..4 (4 questions)

### Theory
Three energy stores: ion gradients, fat/starch, ATP/NADH. ATP synthase. Membrane as parallel-plate capacitor: C = ε₀εᵣA/d, V = Q/C, E = ½QV = ½CV². Sphere geometry: A = 4πr² = πd², V_cell = (4/3)πr³. 1 mM = 1 mol/m³. e = 1.60×10⁻¹⁹ C.

### Key formulas (IDs + LaTeX)

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-capacitor` | Plate capacitor | `C = ε₀εᵣA/d` | high |
| `bio1-f-electrostatics-atp-budget` | ATP energy budget | `m_ATP = E·M_ATP/ΔG_ATP`, `E = n·ΔG_ATP` | high |
| `bio1-f-electrostatics-ion-count` | Number of ions in cell | `N_ions = c·V_cell·N_A` | medium |
| `bio1-f-electrostatics-excess-charge` | Excess membrane charge | `N_excess = Q/e = CV/e` | high |

**Key trap:** Cell is a sphere: A = 4πr² = πd², V = (4/3)πr³. Radius vs diameter: 4× area error, 8× volume error. `N_excess ∝ r²`, `N_ions ∝ r³`, ratio `∝ r`.

### Calculators that apply
- `bio1-membrane-capacitor`: C, Q = CV, E = ½QV, N = Q/e.
- `bio1-excess-membrane-charge`: N_excess = CV/e.
- `bio1-atp-budget`: ATP moles/mass/molecules from energy.
- `bio1-atp-storage`: energy stored in cell's ATP pool E = c·V·ΔG.
- `bio1-atp-vs-electrical`: ratio E_ATP/E_charge.

### Sims: none

### Practice questions count and IDs
4: `bio1-q-electrostatics-1..4`.

### Worked example walkthrough
`bio1-example-capacitor` — excess charge on a cell membrane.
Given: spherical cell d = 10 µm (r = 5 µm), 150 mM KCl, V_membrane = −70 mV, membrane d = 5 nm, εᵣ = 5.
1. Volume: `V = (4/3)π(5×10⁻⁶)³ = 5.24×10⁻¹⁶ m³ = 5.24×10⁻¹³ L`.
2. K⁺ ions: `n = 0.150 × 5.24×10⁻¹³ = 7.86×10⁻¹⁴ mol`, `N = 7.86×10⁻¹⁴ × 6.02×10²³ = 4.7×10¹⁰`.
3. Area: `A = 4π(5×10⁻⁶)² = 3.14×10⁻¹⁰ m²`.
4. Capacitance: `C = (8.85×10⁻¹²)(5)(3.14×10⁻¹⁰)/(5×10⁻⁹) = 2.78×10⁻¹² F`.
5. Charge: `Q = 2.78×10⁻¹² × 0.070 = 1.95×10⁻¹³ C`.
6. Excess charges: `N_excess = 1.95×10⁻¹³/1.60×10⁻¹⁹ = 1.2×10⁶`.
7. Rarity: `4.7×10¹⁰/1.2×10⁶ = 3.9×10⁴` (one per 40,000 K⁺ ions).

**Answer:** (a) 4.7×10¹⁰ K⁺ ions; (b) 1.2×10⁶ excess charges; (c) ~1 per 4×10⁴ ions.

### Generalized procedure
**Membrane capacitor problem:** geometry sphere → r = d/2, A = 4πr², V_cell = (4/3)πr³; ion count `n = c·V_cell`, `N = n·N_A`; capacitance `C = ε₀εᵣA/d_membrane`; charge `Q = C|V_membrane|`; excess charges `N_excess = Q/e`; rarity `N_ions/N_excess`; energy `E = ½C|V|²`; ATP equivalent `N_ATP = E·N_A/ΔG_ATP`.

### Generalized question variations (≥3)
1. **Radius doubles:** excess charges ×4 (area ∝ r²), K⁺ ions ×8 (volume ∝ r³), ratio ×2 (twice as rare).
2. **Voltage changes:** doubling V doubles Q and N_excess, quadruples E (E ∝ V²).
3. **εᵣ changes:** doubling εᵣ doubles C, Q, N_excess, E.

### Common mistakes/traps
- Using diameter where radius needed (4× area, 8× volume error).
- Forgetting εᵣ (5× error in capacitance).
- Using `E = QV` instead of `½QV`.
- Mixing nm and m.

### Links
Theory → capacitor → `bio1-membrane-capacitor`, `bio1-excess-membrane-charge` → `bio1-q-electrostatics-1..4`.

---

## 3.7 Topic 7 — `diffusion` (Diffusion)

**Priority:** high  
**Exam items:** Q1, C12  
**Formulas:** `bio1-diffusion-time`, `bio1-f-diffusion-fick-law`, `bio1-f-diffusion-stokes-einstein`, `bio1-f-diffusion-swim-vs-wait`  
**Calculators:** `bio1-diffusion-time`, `bio1-stokes-einstein`, `bio1-ficks-law`, `bio1-swim-vs-wait`  
**Sims:** `bio1-diffusion-vs-swimming`, `bio1-surface-to-volume`  
**Practice questions:** bio1-q-diffusion-neurotransmitter, bio1-q-diffusion-1..6 (7 questions)

### Theory
Fick's first law j = −D·∂c/∂x. Stokes–Einstein D = k_BT/(6πηr). Diffusion time t ≈ x²/(2D), 3D t ≈ r²/(6D). Swimming vs waiting crossover t* = 2D/v², x* = 2D/v. Reaction–diffusion Turing patterns.

### Key formulas (IDs + LaTeX)

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-diffusion-time` | Diffusion time | `t ≈ x²/(2D)`, 3D: `t ≈ r²/(6D)` | high |
| `bio1-f-diffusion-fick-law` | Fick's first law | `j = −D·∂c/∂x`, `j = D(c₁−c₂)/d` | high |
| `bio1-f-diffusion-stokes-einstein` | Stokes–Einstein | `D = k_BT/(6πηr)` | high |
| `bio1-f-diffusion-swim-vs-wait` | Swimming vs waiting | `t* = 2D/v²`, `x* = 2D/v` | high |

**Key trap:** `1 mM = 1 mol/m³`. Factor 2 in `t = x²/(2D)` must not be dropped. 3D form has factor 6. Crossover: equate `vt = √(2Dt)`.

### Calculators that apply
- `bio1-diffusion-time`: t, D, x from t = x²/(2D).
- `bio1-stokes-einstein`: D, r from Stokes–Einstein.
- `bio1-ficks-law`: j, D, gradient from Fick's law.
- `bio1-swim-vs-wait`: t*, x*, v from crossover.

### Sims that apply
- `bio1-diffusion-vs-swimming`: swim vs wait crossover plot.
- `bio1-surface-to-volume`: why cells stay small (A/V = 3/r).

### Practice questions count and IDs
7: `bio1-q-diffusion-neurotransmitter`, `bio1-q-diffusion-1..6`.

### Worked example walkthrough
`bio1-e-diffusion-1` — drug crosses cell membrane.
Given: c_in = 0.50 mM, c_out = 5.0 mM, d = 4.0 nm, D = 1.0×10⁻¹¹ m²/s, r = 5.0 µm, +x outward.
1. Concentrations in mol/m³: c_in = 0.50, c_out = 5.0 mol/m³.
2. Gradient: `∂c/∂x = (5.0 − 0.50)/(4.0×10⁻⁹) = +1.125×10⁹ mol/m⁴`.
3. Flux: `j = −D·∂c/∂x = −(1.0×10⁻¹¹)(1.125×10⁹) = −1.125×10⁻² mol/(m²·s)`. Negative = inward.
4. Area: `A = 4π(5.0×10⁻⁶)² = 3.14×10⁻¹⁰ m²`.
5. Rate: `ṅ = |j|·A = 3.53×10⁻¹² mol/s`, molecules/s = `3.53×10⁻¹² × 6.02×10²³ = 2.1×10¹²`.
6. Twice thickness: gradient halves, flux halves, rate halves → `1.06×10¹² molecules/s`.

**Answer:** (a) gradient +1.1×10⁹ mol/m⁴, j = −1.1×10⁻² mol/(m²·s) inward; (b) 2.1×10¹² molecules/s; (c) halves to 5.6×10⁻³ mol/(m²·s) and 1.1×10¹² molecules/s.

### Generalized procedure
**Diffusion time:** `t = x²/(2D)`; units x in m, D in m²/s, t in s; rearranged `D = x²/(2t)`, `x = √(2Dt)`; 3D `t = r²/(6D)`.
**Fick's law flux:** gradient `∂c/∂x = (c₂ − c₁)/d`; `j = −D·∂c/∂x`; total rate `J = j·A`, molecules/s = `J·N_A`.
**Stokes–Einstein:** `D = k_BT/(6πηr)`; `r = k_BT/(6πηD)`.
**Swimming vs waiting:** `t* = 2D/v²`, `x* = 2D/v`; swimming wins beyond x*.

### Generalized question variations (≥3)
1. **Distance quadruples:** time ×16 (t ∝ x²).
2. **Viscosity triples:** D ÷3, crossing time ×3.
3. **Swimming speed doubles:** crossover distance ÷2, crossover time ÷4.

### Common mistakes/traps
- Dropping factor 2 in t = x²/(2D).
- Mixing nm and m in exponent.
- Using 1D formula for 3D problem.

### Links
Theory → diffusion-time → `bio1-diffusion-time`, `bio1-stokes-einstein` → `bio1-q-diffusion-1..6`.

---

## 3.8 Topic 8 — `osmosis` (Osmosis)

**Priority:** high  
**Exam items:** Q2  
**Formulas:** `bio1-f-osmosis-ideal`, `bio1-f-osmosis-u-tube`, `bio1-f-osmosis-solute-fraction`  
**Calculators:** `bio1-osmotic-pressure`, `bio1-turgor-pressure`  
**Sims:** none  
**Practice questions:** bio1-q-osmosis-1..4 (4 questions)

### Theory
Π = icRT from ideal-gas analogy p = (n/V)RT. RBC and plant cells in hyper-, iso-, hypotonic media. Turgor pressure Π_turgor = i(c_in − c_out)RT. c counts particles, not formula units. NaCl i = 2, glucose i = 1. c in mol/m³, T in K, R = 8.314 J/(mol·K), Π in Pa. 1 mM = 1 mol/m³.

### Key formulas (IDs + LaTeX)

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-osmosis-ideal` | Osmotic pressure (ideal) | `Π = icRT` (i = van 't Hoff factor) | high |
| `bio1-f-osmosis-u-tube` | Osmotic pressure from U-tube | `Π = ρgΔh` | medium |
| `bio1-f-osmosis-solute-fraction` | Osmotic pressure from mole fraction | `Π = −(RT/Ṽ_w)·ln x_w` | low |

**Key trap:** Two separate factors of 2: concentration conversion and van 't Hoff factor i. Use mol/m³ with R in J/(mol·K); T in K not °C.

### Calculators that apply
- `bio1-osmotic-pressure`: Π = icRT, c = Π/(iRT), T = Π/(icR).
- `bio1-turgor-pressure`: Π_turgor = i(c_in − c_out)RT (exam C9).

### Sims: none

### Practice questions count and IDs
4: `bio1-q-osmosis-1..4`.

### Worked example walkthrough
From FORMULA_REFERENCE worked example (osmosis-ideal).
Given: saturated NaCl, 26.3 % by weight, density 1.202 kg/L, M = 58.44 g/mol, T = 298 K, i = 2.
1. Mass of 1 L brine: 1202 g. Mass NaCl: 0.263 × 1202 = 316 g.
2. Moles NaCl: 316/58.44 = 5.41 mol. Particles: 2 × 5.41 = 10.8 mol/L = 1.08×10⁴ mol/m³.
3. Π = 1.08×10⁴ × 8.314 × 298 = 2.68×10⁷ Pa = 26.8 MPa ≈ 265 atm.

**Answer:** Π ≈ 2.68×10⁷ Pa ≈ 26.8 MPa ≈ 265 atm.

### Generalized procedure
**Osmotic pressure (osmosis-ideal):** determine particle concentration c (mol/m³); apply van 't Hoff factor i (2 for NaCl, 1 for glucose); `Π = icRT`; rearranged `c = Π/(iRT)`; unit check Pa = (mol/m³)(J/(mol·K))(K).
**U-tube height (osmosis-u-tube):** `Π = ρgΔh`; `Δh = Π/(ρg)`.

### Generalized question variations (≥3)
1. **i changes:** glucose i = 1 halves Π vs NaCl at same molarity.
2. **T changes:** Π ∝ T; 37 °C (310 K) vs 25 °C (298 K) gives ~4 % difference.
3. **Inverse:** given Π, solve c = Π/(iRT).

### Common mistakes/traps
- Forgetting van 't Hoff factor i (2× error for NaCl).
- Using mol/L instead of mol/m³ (1000× error).
- Using °C instead of K.

### Links
Theory → osmosis-ideal → `bio1-osmotic-pressure`, `bio1-turgor-pressure` → `bio1-q-osmosis-1..4`.

---

## 3.9 Topic 9 — `capillarity-and-flow` (Capillarity and pressure-driven flow)

**Priority:** high  
**Exam items:** Q3, Q4  
**Formulas:** `bio1-f-capillarity-and-flow-jurin`, `bio1-f-capillarity-and-flow-poiseuille`, `bio1-f-capillarity-and-flow-reynolds`  
**Calculators:** `bio1-capillary-rise`, `bio1-poiseuille-flow`, `bio1-reynolds-number`  
**Sims:** none  
**Practice questions:** bio1-q-capillarity-and-flow-1..4 (4 questions)

### Theory
Transport of matter/energy/information and speed ranking. Jurin h = 2γcosθ/(ρgr₀) and redwood problem. Poiseuille Q = πΔp·d⁴/(128ηl) from aorta to capillary. Reynolds regimes Re = ρuL/η; Re ≪ 10 laminar, Re ≈ 3000 (aorta) turbulent.

### Key formulas (IDs + LaTeX)

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-capillarity-and-flow-jurin` | Jurin's law | `h = 2γcosθ/(ρgr₀)` | high |
| `bio1-f-capillarity-and-flow-poiseuille` | Hagen–Poiseuille | `Q = πΔp·d⁴/(128ηl)` | high |
| `bio1-f-capillarity-and-flow-reynolds` | Reynolds number | `Re = ρuL/η` | medium |

**Key trap:** Jurin's law uses **radius** r₀, not diameter. Poiseuille uses **diameter** d to the fourth power — halving diameter cuts flow by 16. Re ≪ 10 laminar; Re ≈ 3000 turbulent.

### Calculators that apply
- `bio1-capillary-rise`: h, r₀, d, γ from Jurin's law.
- `bio1-poiseuille-flow`: Q, Δp, d, v from Poiseuille's law.
- `bio1-reynolds-number`: Re, u, η, L.

### Sims: none

### Practice questions count and IDs
4: `bio1-q-capillarity-and-flow-1..4`.

### Worked example walkthrough
`bio1-e-physical-constraints-and-biomimicry-3` — flow through capillary-sized channel.
Given: blood η = 3.5 mPa·s, ρ = 1060 kg/m³, d₁ = 30 µm, l = 2.0 mm, Δp = 300 Pa, d₂ = 15 µm.
1. d₁⁴ = (3.0×10⁻⁵)⁴ = 8.1×10⁻¹⁹ m⁴.
2. Q₁ = π(300)(8.1×10⁻¹⁹)/(128 × 3.5×10⁻³ × 2.0×10⁻³) = 8.52×10⁻¹³ m³/s = 0.85 nL/s.
3. Narrowed: Q₂ = Q₁ × (d₂/d₁)⁴ = Q₁/16 = 5.33×10⁻¹⁴ m³/s.
4. Pressure to restore: Δp₂ = 300 × 16 = 4.8×10³ Pa = 4.8 kPa.
5. Mean velocity: A = π(3.0×10⁻⁵)²/4 = 7.07×10⁻¹⁰ m², u = Q₁/A = 1.21×10⁻³ m/s.
6. Reynolds: Re = 1060 × 1.21×10⁻³ × 3.0×10⁻⁵ / 3.5×10⁻³ = 1.1×10⁻² ≪ 1 (laminar).

**Answer:** (a) Q₁ = 0.85 nL/s; (b) Q₂ = 5.3×10⁻¹⁴ m³/s (1/16), Δp needed = 4.8 kPa; (c) u = 1.2×10⁻³ m/s, Re = 1.1×10⁻², firmly laminar.

### Generalized procedure
**Jurin's law (capillary rise):** `h = 2γcosθ/(ρgr₀)`; use **radius** r₀ in metres; cos θ = 1 for clean glass; capillary length check `l_c = √(γ/ρg)`; valid if 2r₀ < l_c; rearranged `r₀ = 2γcosθ/(ρgh)`, `d = 4γcosθ/(ρgh)`, `γ = ρghr₀/(2cosθ)`; scaling h ∝ 1/r₀.
**Poiseuille flow:** `Q = πΔp·d⁴/(128ηl)`; use **diameter** d; `v = Q/A = Δp·d²/(32ηl)`; rearranged `Δp = 128ηlQ/(πd⁴)`, `d = (128ηlQ/(πΔp))^(1/4)`; scaling Q ∝ d⁴; laminar check `Re = ρud/η ≪ 10`.

### Generalized question variations (≥3)
1. **Diameter halves:** Q ÷16; to restore Q need 16× Δp.
2. **Contact angle 120°:** cos θ = −0.5 → liquid depressed, not risen.
3. **Radius doubles:** capillary rise halves.

### Common mistakes/traps
- Using diameter instead of radius in Jurin's law (2× error).
- Using radius instead of diameter in Poiseuille (16× error).
- Forgetting π or using 8 instead of 128.
- Applying Poiseuille to turbulent flow (aorta, Re ≈ 3000).

### Links
Theory → jurin → `bio1-capillary-rise`, `bio1-poiseuille-flow` → `bio1-q-capillarity-and-flow-1..4`.

---

## 3.10 Topic 10 — `physical-constraints-and-biomimicry` (Physical constraints and biomimicry)

**Priority:** medium  
**Exam items:** C8  
**Formulas:** `bio1-f-physical-constraints-and-biomimicry-allometric-law`, `bio1-f-physical-constraints-and-biomimicry-size-limit-scaling`  
**Calculators:** `bio1-allometric-law`, `bio1-size-limit-scaling`, `bio1-ecoli-ribosomes`, `bio1-fat-cell-energy-density`  
**Sims:** none  
**Practice questions:** bio1-q-physical-constraints-and-biomimicry-1..4 (4 questions)

### Theory
Bounds from gravity, diffusion, energy density (1 barrel of oil = 5.7 tonnes of wood) and allometric Y = Y₀Mᵇ. Five sensed signal classes. Biomimicry, bottom-up vs top-down engineering, 17 SDGs. Mass-specific quantity Y/M ∝ M^(b−1). Stress scales linearly with size: doubling size doubles stress.

### Key formulas (IDs + LaTeX)

| Formula ID | Name | Equation | Priority |
|------------|------|----------|----------|
| `bio1-f-physical-constraints-and-biomimicry-allometric-law` | Allometric scaling | `Y = Y₀Mᵇ`, `Y₂/Y₁ = (M₂/M₁)ᵇ` | high |
| `bio1-f-physical-constraints-and-biomimicry-size-limit-scaling` | Size limit from stress | `F ∝ l³`, `A ∝ l²`, `σ = F/A ∝ l` | medium |

**Key trap:** b = 0.75 for metabolic rate and flow rates; b = 1.0 (isometric) for volumes. Mass-specific Y/M ∝ M^(b−1). Stress σ ∝ l.

### Calculators that apply
- `bio1-allometric-law`: Y₂, b, M, Y₀ from power law.
- `bio1-size-limit-scaling`: σ, A, σ₂ from stress scaling.
- `bio1-ecoli-ribosomes`: ribosomes to copy proteome.
- `bio1-fat-cell-energy-density`: fat vs ATP energy density.

### Sims: none

### Practice questions count and IDs
4: `bio1-q-physical-constraints-and-biomimicry-1..4`.

### Worked example walkthrough
`bio1-e-physical-constraints-and-biomimicry-4` — mouse versus elephant metabolic rate.
Given: mouse M₁ = 0.020 kg, Y₁ = 1.0 W, elephant M₂ = 5000 kg, b = 0.75.
1. Mass ratio: `M₂/M₁ = 5000/0.020 = 2.5×10⁵`.
2. Rate ratio: `Y₂/Y₁ = (2.5×10⁵)^0.75 = e^(0.75 × ln(2.5×10⁵)) = e^(0.75 × 12.429) = e^9.322 ≈ 1.12×10⁴`.
3. Elephant rate: `Y₂ = 1.0 × 1.12×10⁴ ≈ 1.1×10⁴ W = 11 kW`.
4. Mass-specific: mouse 1.0/0.020 = 50 W/kg; elephant 1.12×10⁴/5000 ≈ 2.2 W/kg.
5. Ratio: `(M₂/M₁)^(b−1) = (2.5×10⁵)^(−0.25) ≈ 0.045` → elephant uses ~22× less per kg.

**Answer:** (a) 11 kW; (b) mouse 50 W/kg, elephant 2.2 W/kg; (c) Y/M ∝ M^(−0.25), so 250,000× more mass gives ~22× less per kg.

### Generalized procedure
**Allometric scaling:** ratio form `Y₂ = Y₁ × (M₂/M₁)ᵇ` (Y₀ cancels); b = 0.75 for metabolic rate/flow; b = 1.0 for volumes; mass-specific `(Y₂/M₂)/(Y₁/M₁) = (M₂/M₁)^(b−1)`; log form `log(Y₂/Y₁) = b·log(M₂/M₁)`.
**Size limit (stress scaling):** `σ = F/A = mg/A`; scaling `σ₂/σ₁ = l₂/l₁`; max size `σ_max = F/A` → `A_required = mg/σ_allow` or solve for l_max.

### Generalized question variations (≥3)
1. **b changes:** b = 1.0 (isometric) → Y₂/Y₁ = M₂/M₁ (linear), no quarter-power.
2. **Mass-specific:** compare W/kg not total W.
3. **Inverse:** given Y₂ and Y₁, solve b = ln(Y₂/Y₁)/ln(M₂/M₁).

### Common mistakes/traps
- Using b = 0.75 for volumes (should be 1.0).
- Comparing per-kg with whole-animal values.
- Forgetting mass scales as l³ (not l²) in stress scaling.

### Links
Theory → allometric-law → `bio1-allometric-law`, `bio1-size-limit-scaling` → `bio1-q-physical-constraints-and-biomimicry-1..4`.

---

# 4. Per-Practice-Question Deep Dives (ALL practice questions)

## 4.1 Diffusion

### bio1-q-diffusion-neurotransmitter
**Asks:** diffusion time across 20 nm synaptic cleft and 100 µm nerve cell.  
**Formulas:** `bio1-diffusion-time`.  
**Calculator:** `bio1-diffusion-time` ✓  
**Procedure:** t = x²/(2D); (a) (20×10⁻⁹)²/(2×10⁻⁹) = 2×10⁻⁷ s; (b) (100×10⁻⁶)²/(2×10⁻⁹) = 5 s.  
**Variation:** distance quadruples → time ×16.  
**Mistakes:** dropping factor 2; unit exponents.

### bio1-q-diffusion-1
**Asks:** gradient, flux across tube wall; crossing time; effect of 4× thickness.  
**Formulas:** `bio1-f-diffusion-fick-law`, `bio1-diffusion-time`.  
**Calculator:** `bio1-ficks-law` (flux sub-step) + `bio1-diffusion-time` (time sub-step).  
**Procedure:** convert SI; gradient (c₂−c₁)/d; j = −D·gradient; t = x²/(2D); 4× thickness → flux ÷4, time ×16.  
**Variation:** thickness 2× → flux ÷2, time ×4.  
**Mistakes:** sign flip from double minus; mM→mol/m³.

### bio1-q-diffusion-2
**Asks:** molecular explanation of spreading; Fick's law sign; equilibrium.  
**Formulas:** `bio1-f-diffusion-fick-law`, `bio1-diffusion-time`.  
**Calculator:** HAND CALCULATION (conceptual).  
**Procedure:** random walk <x²> = 2Dt; flux antiparallel to gradient; equilibrium c uniform → j = 0.  
**Variation:** none numeric; explain with different geometry.  
**Mistakes:** molecule "moves down gradient" misconception.

### bio1-q-diffusion-3
**Asks:** radius from Stokes–Einstein; crossing time; cytoplasm 3× viscous.  
**Formulas:** `bio1-f-diffusion-stokes-einstein`, `bio1-diffusion-time`.  
**Calculator:** `bio1-stokes-einstein` (D sub-step) + `bio1-diffusion-time` (time sub-step).  
**Procedure:** r = k_BT/(6πηD); t = x²/(2D); D ÷3, t ×3, radius unchanged.  
**Variation:** η ×2 → D ÷2, t ×2.  
**Mistakes:** using 25 instead of 298 K; diameter vs radius.

### bio1-q-diffusion-4
**Asks:** swim vs wait crossover; times at 120 µm; swim cost in ATP/glucose.  
**Formulas:** `bio1-f-diffusion-swim-vs-wait`, `bio1-diffusion-time`.  
**Calculator:** `bio1-swim-vs-wait` (crossover sub-step) + `bio1-diffusion-time` (wait time).  
**Procedure:** t* = 2D/v², x* = 2D/v; t_swim = x/v, t_wait = x²/(2D); drag F = 6πηRv, E = Fx; convert to ATP/glucose.  
**Variation:** v doubles → x* ÷2, t* ÷4.  
**Mistakes:** unit mixing (D in µm²/s with v in µm/s); dropping factor 2.

### bio1-q-diffusion-5
**Asks:** Turing mechanism ingredients; pattern formation; biological example; C12 recall.  
**Formulas:** none.  
**Calculator:** HAND CALCULATION (conceptual, C12 pure recall).  
**Procedure:** activator + faster inhibitor; local activation lateral inhibition; coat patterns; memorise one sentence.  
**Variation:** describe with different species.  
**Mistakes:** none numeric; pure recall risk.

### bio1-q-diffusion-6
**Asks:** D_I/D_A factor; Turing condition; fluctuation response; C12 one sentence.  
**Formulas:** none.  
**Calculator:** HAND CALCULATION (conceptual, C12 pure recall).  
**Procedure:** ratio 10; condition satisfied; inhibitor spreads and suppresses neighbours; memorise sentence.  
**Variation:** different D values.  
**Mistakes:** none numeric.

## 4.2 Osmosis

### bio1-q-osmosis-1
**Asks:** osmotic pressure of 0.90 % NaCl drip at 37 °C and 25 °C.  
**Formulas:** `bio1-f-osmosis-ideal`.  
**Calculator:** `bio1-osmotic-pressure` ✓  
**Procedure:** c = 0.90 g/0.100 L / 58.44 = 154 mol/m³; particles 308 mol/m³; Π = 308×8.314×310 = 7.9×10⁵ Pa; at 298 K = 7.6×10⁵ Pa, 3.9 % smaller.  
**Variation:** glucose i=1 → Π halved.  
**Mistakes:** °C→K; counting both ions; mol/m³.

### bio1-q-osmosis-2
**Asks:** iso-osmotic vs isotonic; NaCl vs urea; volume over long term.  
**Formulas:** `bio1-f-osmosis-ideal`.  
**Calculator:** HAND CALCULATION (interpretation, no single calculator).  
**Procedure:** osmolarity 300 both; tonicity counts non-permeant only; A holds volume, B urea enters.  
**Variation:** different permeant solute.  
**Mistakes:** osmolarity ≠ tonicity.

### bio1-q-osmosis-3
**Asks:** derive Π = −(RT n_w/V_w) ln x_w → Π = cRT; check 0.50 mol/L.  
**Formulas:** `bio1-f-osmosis-solute-fraction`, `bio1-f-osmosis-ideal`.  
**Calculator:** HAND CALCULATION (derivation).  
**Procedure:** chemical potential equality; dilute expansion; Π = 500×8.314×298 = 1.24×10⁶ Pa.  
**Variation:** different concentration.  
**Mistakes:** dropping pressure term; minus sign on ln x_w.

### bio1-q-osmosis-4
**Asks:** plant vs RBC in hypertonic/hypotonic; mechanism step by step.  
**Formulas:** `bio1-f-osmosis-ideal`.  
**Calculator:** HAND CALCULATION (interpretation).  
**Procedure:** Π_out vs Π_in; water leaves; plasmolysis vs crenation; hypotonic → haemolysis.  
**Variation:** different osmolarities.  
**Mistakes:** hypertonic shrinks not bursts.

## 4.3 Electrostatics

### bio1-q-electrostatics-1
**Asks:** capacitance, stored energy, ATP molecules for 20 µm cell.  
**Formulas:** `bio1-capacitor`, `bio1-f-electrostatics-atp-budget`.  
**Calculator:** `bio1-membrane-capacitor` ✓ (+ `bio1-atp-budget` for ATP count).  
**Procedure:** A = 4πr²; C = ε₀εᵣA/d; E = ½CV²; N_ATP = E·N_A/ΔG_ATP.  
**Variation:** d = 4 nm vs radius confusion.  
**Mistakes:** d = bilayer thickness not cell radius; V = 0.060 V not 60 V; εᵣ and ½.

### bio1-q-electrostatics-2
**Asks:** excess charges; K⁺ ions; rarity; radius doubling; energy and ATP.  
**Formulas:** `bio1-f-electrostatics-excess-charge`, `bio1-f-electrostatics-ion-count`, `bio1-f-electrostatics-atp-budget`.  
**Calculator:** `bio1-excess-membrane-charge` ✓ (+ `bio1-membrane-capacitor`, `bio1-atp-budget`).  
**Procedure:** A = 4πr²; C; Q = CV; N_excess = Q/e; V_cell; n = cV; N_K = nN_A; rarity; radius doubles → ×4 charges, ×8 ions, ×2 rarity; E = ½CV².  
**Variation:** potential −80 mV vs −70 mV.  
**Mistakes:** surface effect; ratio not scale-free.

### bio1-q-electrostatics-3
**Asks:** derive capacitor formulas from charged sheets; E = ½QV; flat plate justification; energy per area.  
**Formulas:** `bio1-capacitor`, `bio1-f-electrostatics-excess-charge`.  
**Calculator:** HAND CALCULATION (derivation).  
**Procedure:** E_between = σ/(ε_rε₀); V = σd/(ε_rε₀); C = ε_rε₀A/d; E = ∫V dQ = Q²/(2C); flat check r_in/r_out; E/A = ½ε_rε₀V²/d.  
**Variation:** different ε_r, d, V.  
**Mistakes:** field σ/ε not σ/(2ε); ½ from mean voltage.

### bio1-q-electrostatics-4
**Asks:** proton gradient → ATP mechanism; steady state not equilibrium; capacitor vs ATP store; ATP synthase backwards.  
**Formulas:** `bio1-capacitor`, `bio1-f-electrostatics-atp-budget`.  
**Calculator:** HAND CALCULATION (conceptual).  
**Procedure:** pumps export H⁺; synthase rotation → ADP+Pi→ATP; not equilibrium (detailed balance fails); capacitor fast, ATP dense; backwards synthase hydrolyses ATP to pump.  
**Variation:** different ion.  
**Mistakes:** energy flow direction; equilibrium vs steady state.

## 4.4 Water

### bio1-q-water-1
**Asks:** molecular explanation of salt/glucose vs oil solubility; bulk property; consequence.  
**Formulas:** `bio1-f-water-dipole`.  
**Calculator:** HAND CALCULATION (conceptual).  
**Procedure:** δ+ H, δ− O; hydration shell; H-bonding; oil excluded; surface tension/viscosity; insect walking/Jurin.  
**Variation:** different solute.  
**Mistakes:** δ+/δ− not H⁺/O²⁻; bent geometry.

### bio1-q-water-2
**Asks:** Jurin rise; half radius; contact angle 120°.  
**Formulas:** `bio1-f-capillarity-and-flow-jurin`.  
**Calculator:** `bio1-capillary-rise` ✓  
**Procedure:** h = 2γcosθ/(ρgr₀); radius 0.30 mm → 4.96 cm; half radius → 9.92 cm (×2); cos 120° = −0.5 → depressed 3.7 cm.  
**Variation:** contact angle 60° → cos 0.5, half rise.  
**Mistakes:** diameter vs radius; factor 2; cos sign.

### bio1-q-water-3
**Asks:** ice sheet mass, volume from liquid, expansion; floating level; melting; cooling 4→0 °C.  
**Formulas:** `bio1-f-water-density`.  
**Calculator:** HAND CALCULATION (multi-phase assembly).  
**Procedure:** V_ice = At; m = ρ_ice V_ice; V_liq = m/ρ_water; expansion 9.05 %; Archimedes submerged fraction 0.917; freeboard 1 cm; melting unchanged; cooling expansion 1 mm.  
**Variation:** different ice thickness.  
**Mistakes:** "level rises" wrong for floating sheet; densest at 4 °C.

### bio1-q-water-4
**Asks:** derive μ = 2ql cos(θ/2); find q; dipole centroid; why not 2ql; CO₂ dipole.  
**Formulas:** `bio1-f-water-dipole`.  
**Calculator:** HAND CALCULATION (derivation).  
**Procedure:** y-components cancel; q = μ/(2l cos(θ/2)) = 0.33 e; oxygen −0.66 e; centroid d_cm = l cos(θ/2); 2ql overestimates by 1.63; CO₂ μ = 0.  
**Variation:** different angle.  
**Mistakes:** naive sum 2ql; partial charges not H⁺/O²⁻.

## 4.5 Origin of life

### bio1-q-origin-of-life-1
**Asks:** chicken-and-egg problem; RNA mechanism; evidence; what not claimed.  
**Formulas:** `bio1-f-origin-of-life-autocatalytic-growth`.  
**Calculator:** HAND CALCULATION (conceptual).  
**Procedure:** DNA stores, protein catalyses; RNA both; 30S subunit Thermus thermophilus; not pure RNA; RNA less stable (2′-OH).  
**Variation:** different organism.  
**Mistakes:** "RNA more stable" wrong distractor.

### bio1-q-origin-of-life-2
**Asks:** isotope ratio R; δ¹³C; ¹³C atom count; interpretation.  
**Formulas:** `bio1-f-origin-of-life-carbon-isotope-ratio`.  
**Calculator:** `bio1-carbon-isotope-ratio` ✓  
**Procedure:** R = 1.28/98.72 = 0.012966; δ¹³C = +154 per mil; N(¹³C) = 5.12×10¹³; VPDB 4.44×10¹³; positive δ = selective processing not proof of life.  
**Variation:** different atom %.  
**Mistakes:** positive δ ≠ proof of life; atom % not mass %.

### bio1-q-origin-of-life-3
**Asks:** Miller inputs/energy/products; why accepted; not evidence life began; abiogenesis vs panspermia.  
**Formulas:** none.  
**Calculator:** HAND CALCULATION (interpretation).  
**Procedure:** H₂ CH₄ NH₃ + water + spark → amino acids; abiotic synthesis transferable; chemistry ≠ biology; abiogenesis on Earth vs panspermia from space.  
**Variation:** different energy source.  
**Mistakes:** "Miller created life" wrong.

### bio1-q-origin-of-life-4
**Asks:** closed vessel autocatalysis; rate equations; conserved [A]+[S]; growth law; doubling time; constant-substrate comparison.  
**Formulas:** `bio1-f-origin-of-life-autocatalytic-growth`.  
**Calculator:** HAND CALCULATION (multi-step logistic).  
**Procedure:** d[A]/dt = k[A][S], d[S]/dt = −k[A][S]; C = [A]+[S]; logistic integration; t = (1/kC)ln(...); doubling time ln2/(k[S]).  
**Variation:** different k, [S]₀.  
**Mistakes:** holding [S] constant in closed vessel.

## 4.6 Energy and dissipation

### bio1-q-energy-and-dissipation-1
**Asks:** capacitance, potential, energy per patch and per mole for bilayer patch.  
**Formulas:** `bio1-f-energy-and-dissipation-capacitor-energy`.  
**Calculator:** `bio1-capacitor-energy` ✓  
**Procedure:** C = Aε_rε₀/d; V = Q/C; E = ½QV; per mole ×N_A.  
**Variation:** different A, d, Q.  
**Mistakes:** E = QV not ½QV; ε_rε₀ not ε₀; units nm/µm→m.

### bio1-q-energy-and-dissipation-2
**Asks:** entropy production rate; total entropy change; equilibrium vs steady state; flux off.  
**Formulas:** `bio1-f-energy-and-dissipation-entropy-production`.  
**Calculator:** HAND CALCULATION (interpretation).  
**Procedure:** P = 9 kJ/3600 s = 2.5 W; Ṡ = P/T = 8.3×10⁻³ W/K; ΔS = +30 J/K; steady state not equilibrium; flux stops → free energy to minimum, entropy rises.  
**Variation:** different heat release.  
**Mistakes:** constant concentrations ≠ equilibrium; cell entropy not negative.

### bio1-q-energy-and-dissipation-3
**Asks:** four energy sources with examples; steady state not equilibrium; where energy goes; second law.  
**Formulas:** `bio1-f-energy-and-dissipation-entropy-production`.  
**Calculator:** HAND CALCULATION (conceptual).  
**Procedure:** light, pyrite, organics, gradients; steady state flux no detailed balance; heat to surroundings; ΔS_universe > 0.  
**Variation:** different organism per source.  
**Mistakes:** steady state = free energy minimum; cell entropy falls.

### bio1-q-energy-and-dissipation-4
**Asks:** derive Q_diss = −ΔG; ΔS_universe = dS − dH/T; numerical; spontaneous despite negative dS; crossover T.  
**Formulas:** `bio1-f-energy-and-dissipation-entropy-production`.  
**Calculator:** HAND CALCULATION (derivation).  
**Procedure:** steady state dS_cell = 0; Q_diss = −ΔG; ΔG = −92 − 298(−0.180) = −38.4 kJ/mol; Q_diss = 38.4 kJ/mol; ΔS_univ = 128.7 J/(mol K); T* = 511 K.  
**Variation:** different dH, dS, T.  
**Mistakes:** kJ/J mixing; dS_cell = 0 at steady state.

### bio1-q-energy-and-dissipation-5
**Asks:** dissipative structure meaning; flux; England hypothesis; caveat.  
**Formulas:** `bio1-f-energy-and-dissipation-entropy-production`.  
**Calculator:** HAND CALCULATION (conceptual, C10).  
**Procedure:** self-organising maintained by energy flow; matter/energy flux; complexity from dissipation efficiency; external driving limits.  
**Variation:** different structure.  
**Mistakes:** equilibrium = alive wrong; C10 pure recall.

### bio1-q-energy-and-dissipation-6
**Asks:** equilibrium vs steady state; second law; entropy over one hour.  
**Formulas:** `bio1-f-energy-and-dissipation-entropy-production`.  
**Calculator:** HAND CALCULATION (conceptual).  
**Procedure:** equilibrium no flux detailed balance minimum; steady state flux no detailed balance above minimum; cell entropy ≈ 0, surroundings gain Q_diss/T.  
**Variation:** different hour.  
**Mistakes:** steady state = minimum.

## 4.7 Capillarity and flow

### bio1-q-capillarity-and-flow-1
**Asks:** Jurin rise; half radius; contact angle 120°.  
**Formulas:** `bio1-f-capillarity-and-flow-jurin`.  
**Calculator:** `bio1-capillary-rise` ✓  
**Procedure:** h = 2γcosθ/(ρgr₀); r₀ = 0.50 mm → 2.98 cm; r₀ = 0.20 mm → 7.44 cm (×2.5); cos 120° = −0.5 → −3.72 cm.  
**Variation:** radius 0.10 mm → ×5.  
**Mistakes:** radius vs diameter; cos sign.

### bio1-q-capillarity-and-flow-2
**Asks:** Poiseuille Q; mean speed; half radius factor; laminar check.  
**Formulas:** `bio1-f-capillarity-and-flow-poiseuille`, `bio1-f-capillarity-and-flow-reynolds`.  
**Calculator:** `bio1-poiseuille-flow` ✓ (+ `bio1-reynolds-number` for Re).  
**Procedure:** Q = πΔp d⁴/(128ηl); v = Q/A; half radius → Q ÷16; Re = ρud/η ≪ 10.  
**Variation:** d ×2 → Q ×16.  
**Mistakes:** radius vs diameter (16×); v = Δp d/(32ηl) wrong units.

### bio1-q-capillarity-and-flow-3
**Asks:** Reynolds artery vs capillary; speed for Re = 10; Poiseuille validity; mixing.  
**Formulas:** `bio1-f-capillarity-and-flow-reynolds`, `bio1-f-capillarity-and-flow-poiseuille`.  
**Calculator:** `bio1-reynolds-number` ✓  
**Procedure:** Re = ρud/η; artery 5.3×10² (not laminar); capillary 7.3×10⁻⁴ (laminar); u for Re=10 = 5.5 m/s implausible; diffusion mixing at low Re.  
**Variation:** different diameter.  
**Mistakes:** radius as characteristic length (2× Re); Poiseuille on artery.

### bio1-q-capillarity-and-flow-4
**Asks:** flow per capillary and bed; total vs heart output; speed, residence time, Re; branching tree explanation.  
**Formulas:** `bio1-f-capillarity-and-flow-poiseuille`, `bio1-f-capillarity-and-flow-reynolds`.  
**Calculator:** `bio1-poiseuille-flow` ✓ (+ `bio1-reynolds-number`).  
**Procedure:** Q_one = 5.7×10⁻¹⁴ m³/s; Q_bed = 57 mL/s vs heart 83 mL/s; v = 1.14×10⁻³ m/s; t = 0.88 s; Re = 2.8×10⁻³; branching for exchange area and pressure.  
**Variation:** different N capillaries.  
**Mistakes:** single pipe hydraulically better; tree is for exchange.

## 4.8 Physical constraints

### bio1-q-physical-constraints-and-biomimicry-1
**Asks:** diffusion time scaling with radius; cells small; pressure-driven flow for cm organ.  
**Formulas:** `bio1-diffusion-time`, `bio1-f-capillarity-and-flow-poiseuille`.  
**Calculator:** HAND CALCULATION (scaling, multi-topic).  
**Procedure:** t ∝ x²; 4× radius → ×16 time (3.2 s); 8× → ×64 (12.8 s); cm scale minutes-hours; pumping needed.  
**Variation:** different D.  
**Mistakes:** t ∝ x; mean displacement zero.

### bio1-q-physical-constraints-and-biomimicry-2
**Asks:** allometric slope b; 25 kg mammal; mass-specific efficiency; blood volume exponent.  
**Formulas:** `bio1-f-physical-constraints-and-biomimicry-allometric-law`.  
**Calculator:** `bio1-allometric-law` ✓  
**Procedure:** b = ln(3160/0.10)/ln(5000/0.005) = 0.750; Y = 0.10×5000^0.75 = 59.5 W; mass-specific shrew 20 W/kg vs elephant 0.632 W/kg (31.6× less); blood volume b = 1.0.  
**Variation:** different masses.  
**Mistakes:** linear mass increase; volumes b = 0.75 wrong.

### bio1-q-physical-constraints-and-biomimicry-3
**Asks:** weight and stress; area scaling α; stress independence α = 3; l_max from σ_max; alpha = 2 vs 3; real limits.  
**Formulas:** `bio1-f-physical-constraints-and-biomimicry-size-limit-scaling`.  
**Calculator:** `bio1-size-limit-scaling` ✓  
**Procedure:** F = ρgl³; A = kl²; σ = ρgl/k ∝ l; σ ∝ l^(3−α); α = 3 size-independent; l_max = kσ_max/(ρg) = 102 m; buckling/fatigue/muscle reduce real size.  
**Variation:** different k, σ_max.  
**Mistakes:** F ∝ l³ but forget A ∝ l²; ratio limits size.

### bio1-q-physical-constraints-and-biomimicry-4
**Asks:** five signal classes + mechanisms; top-down vs bottom-up; self-assembly; evolution vs engineering.  
**Formulas:** none.  
**Calculator:** HAND CALCULATION (conceptual).  
**Procedure:** EM/pressure/E-field/chemical/temperature with mechanisms; top-down controller+blueprint vs bottom-up local interactions; self-assembly no external control; evolution blind tinkering vs engineering deliberate.  
**Variation:** different signal.  
**Mistakes:** evolution goal-directed; five classes without mechanisms.

## 4.9 What is life (additional deep dives already in 3.2)

Covered above: bio1-q-what-is-life-1..4.

## 4.10 Bioengineering course (additional deep dives already in 3.1)

Covered above: bio1-q-bioengineering-course-1..4.

---

# 5. Calculator Coverage Matrix

## 5.1 Topic → calculator coverage

| Topic ID | Topic name | bio1-diffusion-time | bio1-membrane-capacitor | bio1-osmotic-pressure | bio1-capillary-rise | bio1-poiseuille-flow | bio1-atp-budget | bio1-free-energy-budget | bio1-stokes-einstein | bio1-swim-vs-wait | bio1-excess-membrane-charge | bio1-capacitor-energy | bio1-allometric-law | bio1-carbon-isotope-ratio | bio1-ficks-law | bio1-turgor-pressure | bio1-atp-storage | bio1-atp-vs-electrical | bio1-ecoli-ribosomes | bio1-fat-cell-energy-density | bio1-reynolds-number | bio1-trna-discrimination |
|----------|------------|---------------------|-------------------------|-----------------------|---------------------|----------------------|-----------------|-------------------------|----------------------|-------------------|---------------------------|-----------------------|---------------------|-------------------------|--------------|---------------------|------------------|----------------------|---------------------|-----------------------|---------------------|------------------------|
| bioengineering-course | Course | | | | | | | | | | | | | | | | | | | | | |
| what-is-life | What is life | | | | | | | ✓ | | | | | | | | | | | | | | |
| energy-and-dissipation | Energy | | | | | | ✓ | ✓ | | | | ✓ | | | | | | | | | | ✓ |
| water | Water | | | | ✓ | | | | | | | | | | | | | | | | | |
| origin-of-life | Origin of life | | | | | | | | | | | | | ✓ | | | | | | | | |
| electrostatics | Electrostatics | | ✓ | | | | ✓ | | | | ✓ | | | | | | ✓ | ✓ | | | | |
| diffusion | Diffusion | ✓ | | | | | | | ✓ | ✓ | | | | | ✓ | | | | | | | |
| osmosis | Osmosis | | | ✓ | | | | | | | | | | | | ✓ | | | | | | |
| capillarity-and-flow | Capillarity/flow | | | | ✓ | ✓ | | | | | | | | | | | | | | | ✓ | |
| physical-constraints | Constraints | | | | | | | | | | | | ✓ | | | | | | ✓ | ✓ | | |

✓ = calculator's variables/equations map to the topic's core formulas. Blank = no dedicated calculator (hand calculation or cross-topic calculator).

## 5.2 Practice question → calculator coverage

| Question ID | Topic | Calculator ID | Coverage note |
|-------------|-------|---------------|---------------|
| bio1-q-diffusion-neurotransmitter | diffusion | `bio1-diffusion-time` | Direct: t = x²/(2D) |
| bio1-q-diffusion-1 | diffusion | `bio1-ficks-law`, `bio1-diffusion-time` | Flux sub-step + time sub-step |
| bio1-q-diffusion-2 | diffusion | HAND CALCULATION | Conceptual, no numeric output |
| bio1-q-diffusion-3 | diffusion | `bio1-stokes-einstein`, `bio1-diffusion-time` | D sub-step + time sub-step |
| bio1-q-diffusion-4 | diffusion | `bio1-swim-vs-wait`, `bio1-diffusion-time` | Crossover + wait-time sub-steps |
| bio1-q-diffusion-5 | diffusion | HAND CALCULATION | C12 pure recall |
| bio1-q-diffusion-6 | diffusion | HAND CALCULATION | C12 calculation + recall |
| bio1-q-osmosis-1 | osmosis | `bio1-osmotic-pressure` | Direct: Π = icRT |
| bio1-q-osmosis-2 | osmosis | HAND CALCULATION | Tonicity interpretation |
| bio1-q-osmosis-3 | osmosis | HAND CALCULATION | Derivation |
| bio1-q-osmosis-4 | osmosis | HAND CALCULATION | Interpretation |
| bio1-q-electrostatics-1 | electrostatics | `bio1-membrane-capacitor`, `bio1-atp-budget` | C, E, ATP count |
| bio1-q-electrostatics-2 | electrostatics | `bio1-excess-membrane-charge`, `bio1-atp-budget` | N_excess, rarity, ATP |
| bio1-q-electrostatics-3 | electrostatics | HAND CALCULATION | Derivation |
| bio1-q-electrostatics-4 | electrostatics | HAND CALCULATION | Conceptual mechanism |
| bio1-q-water-1 | water | HAND CALCULATION | Conceptual |
| bio1-q-water-2 | water | `bio1-capillary-rise` | Direct: Jurin's law |
| bio1-q-water-3 | water | HAND CALCULATION | Multi-phase assembly |
| bio1-q-water-4 | water | HAND CALCULATION | Derivation |
| bio1-q-origin-of-life-1 | origin-of-life | HAND CALCULATION | Conceptual |
| bio1-q-origin-of-life-2 | origin-of-life | `bio1-carbon-isotope-ratio` | Direct: R, δ¹³C |
| bio1-q-origin-of-life-3 | origin-of-life | HAND CALCULATION | Conceptual |
| bio1-q-origin-of-life-4 | origin-of-life | HAND CALCULATION | Multi-step logistic |
| bio1-q-energy-and-dissipation-1 | energy | `bio1-capacitor-energy` | Direct: C, V, E |
| bio1-q-energy-and-dissipation-2 | energy | HAND CALCULATION | Entropy production |
| bio1-q-energy-and-dissipation-3 | energy | HAND CALCULATION | Conceptual |
| bio1-q-energy-and-dissipation-4 | energy | HAND CALCULATION | Derivation |
| bio1-q-energy-and-dissipation-5 | energy | HAND CALCULATION | C10 concept |
| bio1-q-energy-and-dissipation-6 | energy | HAND CALCULATION | Conceptual |
| bio1-q-capillarity-and-flow-1 | capillarity | `bio1-capillary-rise` | Direct: Jurin |
| bio1-q-capillarity-and-flow-2 | capillarity | `bio1-poiseuille-flow`, `bio1-reynolds-number` | Q + Re |
| bio1-q-capillarity-and-flow-3 | capillarity | `bio1-reynolds-number` | Direct: Re |
| bio1-q-capillarity-and-flow-4 | capillarity | `bio1-poiseuille-flow`, `bio1-reynolds-number` | Q, v, Re |
| bio1-q-physical-constraints-1 | constraints | HAND CALCULATION | Diffusion scaling (cross-topic) |
| bio1-q-physical-constraints-2 | constraints | `bio1-allometric-law` | Direct: b |
| bio1-q-physical-constraints-3 | constraints | `bio1-size-limit-scaling` | Direct: σ ∝ l |
| bio1-q-physical-constraints-4 | constraints | HAND CALCULATION | Conceptual |
| bio1-q-what-is-life-1 | what-is-life | HAND CALCULATION | Conceptual |
| bio1-q-what-is-life-2 | what-is-life | `bio1-free-energy-budget` | Entropy budget |
| bio1-q-what-is-life-3 | what-is-life | HAND CALCULATION | Interpretation |
| bio1-q-what-is-life-4 | what-is-life | `bio1-free-energy-budget` | ΔG + entropy budget |
| bio1-q-bioengineering-course-1 | course | HAND CALCULATION | Grade weights |
| bio1-q-bioengineering-course-2 | course | HAND CALCULATION | Enrolment window |
| bio1-q-bioengineering-course-3 | course | HAND CALCULATION | Pass rule |
| bio1-q-bioengineering-course-4 | course | HAND CALCULATION | Menu counts |

**Verification column key:** "calculator can answer" = calculator's equations directly produce the requested unknown; "calculator verifies arithmetic only" = calculator supplies a sub-step but full answer needs hand assembly; "hand calculation required" = no calculator exists.

---

# 6. Calculator Gap Analysis

## 6.1 Questions where NO calculator can answer (full coverage)

| Gap ID | Topic | Question | Why no calculator covers it | What to do instead |
|--------|-------|----------|----------------------------|-------------------|
| G1 | water | bio1-q-water-1 | Purely conceptual molecular explanation; no numeric output | Theory recall from slides |
| G2 | water | bio1-q-water-3 | Multi-phase buoyancy + anomaly comparison; hand assembly of ρ=m/V, Archimedes, thermal expansion | Worked example bio1-e-water-2 |
| G3 | water | bio1-q-water-4 | Derivation of dipole vector sum; qualitative part (d) | Theory + formula bio1-f-water-dipole |
| G4 | what-is-life | bio1-q-what-is-life-1 | NASA definition clauses; purely conceptual | Theory recall |
| G5 | what-is-life | bio1-q-what-is-life-3 | Steady state vs equilibrium; multi-part reasoning | Theory + entropy-budget |
| G6 | origin-of-life | bio1-q-origin-of-life-1 | Conceptual RNA world; no formula application | Theory recall |
| G7 | origin-of-life | bio1-q-origin-of-life-3 | Miller experiment interpretation; conceptual | Theory recall |
| G8 | origin-of-life | bio1-q-origin-of-life-4 | Multi-step logistic growth in closed vessel | Hand calculation, formula bio1-f-origin-of-life-autocatalytic-growth |
| G9 | electrostatics | bio1-q-electrostatics-3 | Derivation from charged sheets | Theory + formula bio1-capacitor |
| G10 | electrostatics | bio1-q-electrostatics-4 | Mechanism explanation (gradient → ATP) | Theory recall |
| G11 | diffusion | bio1-q-diffusion-2 | Molecular explanation; conceptual | Theory recall |
| G12 | diffusion | bio1-q-diffusion-5 | C12 Turing pattern; pure recall | Memorise mechanism |
| G13 | diffusion | bio1-q-diffusion-6 | C12 calculation + recall | Verify D_I > D_A + memorise |
| G14 | osmosis | bio1-q-osmosis-2 | Tonicity vs osmolarity interpretation | Theory recall |
| G15 | osmosis | bio1-q-osmosis-3 | Derivation Π = cRT | Theory + formula |
| G16 | osmosis | bio1-q-osmosis-4 | Plant vs RBC mechanism | Theory recall |
| G17 | energy | bio1-q-energy-and-dissipation-2 | Entropy production rate + steady state | Theory + formula entropy-production |
| G18 | energy | bio1-q-energy-and-dissipation-3 | Four energy sources; conceptual | Theory recall |
| G19 | energy | bio1-q-energy-and-dissipation-4 | Derivation Q_diss = −ΔG | Theory + formula |
| G20 | energy | bio1-q-energy-and-dissipation-5 | C10 dissipative structure; pure recall | Theory recall (highest risk) |
| G21 | energy | bio1-q-energy-and-dissipation-6 | Equilibrium vs steady state; conceptual | Theory recall |
| G22 | capillarity | bio1-q-capillarity-and-flow-3 | Re comparison artery vs capillary | Calculator verifies Re; interpretation hand |
| G23 | constraints | bio1-q-physical-constraints-1 | Cross-topic diffusion scaling | Hand calculation formula bio1-diffusion-time |
| G24 | constraints | bio1-q-physical-constraints-4 | Five signal classes; top-down/bottom-up | Theory recall |
| G25 | what-is-life | bio1-q-what-is-life-1 | Conceptual | Theory recall |
| G26 | course | bio1-q-bioengineering-course-1..4 | All course admin; no calculators registered | Hand calculation formulas grade-weights, pass-rule, menu-counts |

## 6.2 Biggest exam-impact gaps

1. **C10 dissipative structures (bio1-q-energy-and-dissipation-5):** named, explained, never calculated — highest pure-recall risk. Memorise: self-organising pattern maintained by energy flow; equilibrium = death.
2. **C12 diffusion-driven pattern formation (bio1-q-diffusion-5/-6):** named, never practised. Memorise: activator + fast-diffusing inhibitor, D_I > D_A, fluctuations amplified into spots/stripes.
3. **Course administration (bio1-q-bioengineering-course-1..4):** no calculators; hand calculation only but low priority.
4. **Turgor pressure C9:** named but never quantified in practice; `bio1-turgor-pressure` calculator exists but no practice question uses it.

---

# 7. Worked Problem Workflows (Exam-Followable)

## 7.1 Workflow A — Diffusion time estimate (Q1, diffusion-1..6)

**Applies to:** bio1-q-diffusion-neurotransmitter, bio1-q-diffusion-1, -3, bio1-q-physical-constraints-1, Q1

**Step-by-step:**
1. Identify distance x and diffusion coefficient D (or compute D via Stokes–Einstein).
2. If D not given: `D = k_BT/(6πηr)` using calculator `bio1-stokes-einstein`.
3. Compute time: `t = x²/(2D)` using calculator `bio1-diffusion-time`.
4. Check 3D: if spreading to radius r, use `t = r²/(6D)`.
5. Compare with directed transport: `t_swim = x/v`; crossover `x* = 2D/v`.
6. Sanity check: don't drop factor 2; x in m, D in m²/s.

**Cross-references:** Formula `bio1-diffusion-time`; calculators `bio1-diffusion-time`, `bio1-stokes-einstein`; example `bio1-e-diffusion-1`.

## 7.2 Workflow B — Osmotic pressure calculation (Q2, osmosis-1..4)

**Applies to:** bio1-q-osmosis-1, Q2

**Step-by-step:**
1. Identify solute: NaCl → i = 2; glucose → i = 1.
2. Compute particle concentration c in mol/m³ (1 mM = 1 mol/m³).
3. Compute Π = icRT using calculator `bio1-osmotic-pressure` (T in K, R = 8.314).
4. Alternative U-tube: `Π = ρgΔh` or `Δh = Π/(ρg)` via `bio1-osmosis-u-tube` (no dedicated calculator; hand).
5. Rearranged: `c = Π/(iRT)` if Π given.
6. Sanity check: don't forget i; don't use °C; don't use mol/L.

**Cross-references:** Formula `bio1-f-osmosis-ideal`; calculator `bio1-osmotic-pressure`; example osmosis-ideal worked example.

## 7.3 Workflow C — Poiseuille flow calculation (Q3, capillarity-and-flow-1..4)

**Applies to:** bio1-q-capillarity-and-flow-2, -4, Q3

**Step-by-step:**
1. Identify Δp, d (diameter!), l, η.
2. Compute Q = πΔp·d⁴/(128ηl) using `bio1-poiseuille-flow`.
3. Compute mean speed v = Q/A = Δp·d²/(32ηl).
4. Scaling check: halving d → Q/16; to restore Q need 16× Δp.
5. Laminar check: Re = ρvd/η ≪ 10 via `bio1-reynolds-number`.
6. Sanity check: diameter not radius; π and 128 not 8.

**Cross-references:** Formula `bio1-f-capillarity-and-flow-poiseuille`; calculators `bio1-poiseuille-flow`, `bio1-reynolds-number`; example `bio1-e-physical-constraints-and-biomimicry-3`.

## 7.4 Workflow D — Jurin's law capillary rise (Q4, water-2, capillarity-and-flow)

**Applies to:** bio1-q-capillarity-and-flow-1, bio1-q-water-2, Q4

**Step-by-step:**
1. Identify γ, ρ, g, θ, r₀ (radius!).
2. Compute h = 2γcosθ/(ρgr₀) using `bio1-capillary-rise`.
3. Check capillary length l_c = √(γ/ρg); valid if 2r₀ < l_c.
4. Scaling: h ∝ 1/r₀ — halving radius doubles h.
5. Hydrophobic: cos θ < 0 → depression.
6. Sanity check: radius not diameter; factor 2; cos θ sign.

**Cross-references:** Formula `bio1-f-capillarity-and-flow-jurin`; calculator `bio1-capillary-rise`; example `bio1-e-water-2`.

## 7.5 Workflow E — Capacitor charge calculation (Q5, electrostatics-1..4)

**Applies to:** bio1-q-electrostatics-1, -2, bio1-example-capacitor, Q5

**Step-by-step:**
1. Identify geometry: spherical cell → r = d/2, A = 4πr², V_cell = (4/3)πr³.
2. Count bulk ions: n = c·V_cell, N = n·N_A.
3. Compute capacitance: C = ε₀εᵣA/d_membrane via `bio1-membrane-capacitor`.
4. Compute charge: Q = C|V_membrane|.
5. Count excess charges: N_excess = Q/e via `bio1-excess-membrane-charge`.
6. Compute rarity: N_ions/N_excess.
7. Optional energy: E = ½C|V|²; N_ATP = E·N_A/ΔG_ATP via `bio1-atp-budget`.
8. Sanity check: radius not diameter; εᵣ not forgotten; ½ not dropped; nm→m.

**Cross-references:** Formula `bio1-capacitor`, `bio1-f-electrostatics-excess-charge`, `bio1-f-electrostatics-ion-count`; calculators `bio1-membrane-capacitor`, `bio1-excess-membrane-charge`, `bio1-atp-budget`; example `bio1-example-capacitor`.

## 7.6 Workflow F — Entropy budget / second law (C5, C6, C11, C12)

**Applies to:** bio1-q-what-is-life-2, -3, -4; bio1-q-energy-and-dissipation-2, -4, -5, -6

**Step-by-step:**
1. Write budget: ΔS_total = ΔS_life + Q_out/T_env ≥ 0.
2. Use T_env (surroundings), not cell temperature.
3. Minimum heat: Q_out,min = −T_env·ΔS_life (set ΔS_total = 0).
4. Actual heat: ΔS_env = Q_out/T_env; ΔS_total = ΔS_life + ΔS_env.
5. Check: ΔS_total ≥ 0 legal; < 0 violation.
6. Cross-check with Gibbs: ΔG = ΔH − TΔS; ΔS_universe = −ΔG/T.

**Cross-references:** Formula `bio1-f-what-is-life-entropy-budget`, `bio1-f-energy-and-dissipation-entropy-production`; calculator `bio1-free-energy-budget`; example `bio1-e-what-is-life-1`.

## 7.7 Workflow G — Gibbs free energy and equilibrium (C11, C12)

**Applies to:** bio1-q-what-is-life-4

**Step-by-step:**
1. Compute ΔG = ΔH − TΔS (match units kJ or J).
2. Interpret: < 0 forward favoured; > 0 reverse; = 0 equilibrium.
3. Crossover temperature: T* = ΔH/ΔS.
4. Equilibrium constant: ln K = −ΔG/(RT).
5. Biosignature: large K → reactants can't coexist at equilibrium → disequilibrium = candidate biosignature, not proof.
6. Second-law check for organism: ΔS_total = ΔS_life + Q_out/T_env ≥ 0.
7. Sanity check: ΔG < 0 ≠ fast; don't mix kJ and J.

**Cross-references:** Formula `bio1-f-what-is-life-gibbs-free-energy`, `bio1-f-what-is-life-entropy-budget`; calculator `bio1-free-energy-budget`; examples `bio1-e-what-is-life-2`, -3.

## 7.8 Workflow H — Allometric scaling (physical-constraints)

**Applies to:** bio1-q-physical-constraints-and-biomimicry-2

**Step-by-step:**
1. Ratio form: Y₂ = Y₁ × (M₂/M₁)ᵇ (Y₀ cancels).
2. Exponent: b = 0.75 for metabolic rate/flow; b = 1.0 for volumes.
3. Mass-specific: (Y₂/M₂)/(Y₁/M₁) = (M₂/M₁)^(b−1).
4. Log form: log(Y₂/Y₁) = b·log(M₂/M₁).
5. Sanity check: don't use 0.75 for volumes; compare like with like.

**Cross-references:** Formula `bio1-f-physical-constraints-and-biomimicry-allometric-law`; calculator `bio1-allometric-law`; example `bio1-e-physical-constraints-and-biomimicry-4`.

## 7.9 Workflow I — Size limit from stress scaling (physical-constraints)

**Applies to:** bio1-q-physical-constraints-and-biomimicry-3

**Step-by-step:**
1. Compute stress: σ = F/A = mg/A.
2. Scaling: σ₂/σ₁ = l₂/l₁ (same shape, density).
3. Max size: σ_max = F/A → A_required = mg/σ_allow or solve l_max.
4. Mass ∝ l³, area ∝ l², stress ∝ l.
5. Sanity check: don't forget mass ∝ l³.

**Cross-references:** Formula `bio1-f-physical-constraints-and-biomimicry-size-limit-scaling`; calculator `bio1-size-limit-scaling`; example `bio1-e-physical-constraints-and-biomimicry-2`.

---

# 8. Quick Reference Tables

## 8.1 Formula → Calculator → Primary practice questions

| Formula | Calculator | Primary practice questions |
|---------|-----------|---------------------------|
| t ≈ x²/(2D) | `bio1-diffusion-time` | Q1, diffusion-1..6 |
| Π = icRT | `bio1-osmotic-pressure` | Q2, osmosis-1..4 |
| Q = πΔp·d⁴/(128ηl) | `bio1-poiseuille-flow` | Q3, capillarity-and-flow-1..4 |
| h = 2γcosθ/(ρgr₀) | `bio1-capillary-rise` | Q4, water-2, capillarity-and-flow-1..4 |
| C = ε₀εᵣA/d | `bio1-membrane-capacitor` | Q5, electrostatics-1..4 |
| N = Q/e | `bio1-excess-membrane-charge` | Q5, electrostatics-1..4 |
| E = ½QV = ½CV² | `bio1-capacitor-energy` | energy-and-dissipation-1 |
| ΔG = ΔH − TΔS | `bio1-free-energy-budget` (hand) | what-is-life-2..4 |
| ΔS_total = ΔS_life + Q_out/T_env ≥ 0 | `bio1-free-energy-budget` (hand) | what-is-life-2..4 |
| Y = Y₀Mᵇ | `bio1-allometric-law` | physical-constraints-2 |
| σ ∝ l | `bio1-size-limit-scaling` | physical-constraints-3 |
| Re = ρuL/η | `bio1-reynolds-number` | capillarity-and-flow-1..4 (laminar check) |
| D = k_BT/(6πηr) | `bio1-stokes-einstein` | diffusion-1..6 (D sub-step) |
| j = −D·∂c/∂x | `bio1-ficks-law` | diffusion-1..6 (flux sub-step) |
| x* = 2D/v | `bio1-swim-vs-wait` | diffusion-1..6 (crossover sub-step) |
| R = f₁₃/f₁₂, δ¹³C | `bio1-carbon-isotope-ratio` | origin-of-life-2 |
| Π_turgor = i(c_in − c_out)RT | `bio1-turgor-pressure` | C9 (no practice question) |

## 8.2 Unit conversions

| From | To | Factor |
|------|-----|--------|
| mM | mol/m³ | ×1 (1 mM = 1 mol/m³ = 1 mmol/L) |
| nm | m | ×10⁻⁹ |
| µm | m | ×10⁻⁶ |
| mm | m | ×10⁻³ |
| °C | K | +273.15 |
| kcal | kJ | ×4.184 |
| atm | Pa | ×1.013×10⁵ |
| MPa | Pa | ×10⁶ |
| fC | C | ×10⁻¹⁵ |
| pF | F | ×10⁻¹² |

## 8.3 Constants

| Symbol | Value | Units | Used in |
|--------|-------|-------|---------|
| k_B | 1.380649×10⁻²³ | J/K | Stokes–Einstein |
| R | 8.314 | J/(mol·K) | Osmotic pressure |
| N_A | 6.022×10²³ | mol⁻¹ | Ion/ATP counts |
| e | 1.602×10⁻¹⁹ | C | Excess charge |
| ε₀ | 8.854×10⁻¹² | F/m | Capacitor |
| g | 9.81 | m/s² | Jurin's law |
| γ (water) | 0.073 | N/m | Capillarity |
| ρ (water) | 1000 | kg/m³ | Osmosis/capillarity |
| ρ (blood) | 1060 | kg/m³ | Poiseuille/Reynolds |
| η (water/blood) | ~1–3.5×10⁻³ | Pa·s | Poiseuille/Stokes |
| εᵣ (bilayer) | ~5 | — | Capacitor |
| ΔG_ATP | ~30–50 | kJ/mol | ATP budget |
| M_ATP | 507.2 | g/mol | ATP mass |
| R_std (VPDB) | 0.0112372 | — | Carbon isotopes |

## 8.4 Trap checks

| Trap | Check | Where it appears |
|------|-------|------------------|
| Factor 2 in t = x²/(2D) | Don't drop the 2 | Diffusion Q1 |
| Radius vs diameter (Jurin) | Jurin uses r₀, not d | Q4, water-2 |
| Radius vs diameter (Poiseuille) | Poiseuille uses d, d⁴ | Q3 |
| Factor 2 in E = ½QV | Don't use QV | Q5, capacitor |
| van 't Hoff factor i | i = 2 for NaCl, 1 for glucose | Q2, osmosis |
| mM → mol/m³ | 1 mM = 1 mol/m³ | Osmosis, electrostatics |
| °C → K | Add 273.15 | Osmosis, entropy |
| T_env vs cell T | Use surroundings temperature | Entropy budget |
| Sphere area = 4πr² = πd² | Not πr² | Electrostatics |
| Mass ∝ l³, area ∝ l² | Stress ∝ l | Physical constraints |
| b = 0.75 (rates) vs b = 1.0 (volumes) | Match exponent to quantity | Allometric scaling |
| Osmolarity vs tonicity | Tonicity = non-permeant only | Osmosis interpretation |
| Equilibrium = death | Steady state has flux | C10 dissipative structures |

---

# 9. Exam-Day Checklist

- [ ] **Q1 (diffusion):** t = x²/(2D), units m/m²/s/s, don't drop factor 2; 3D uses 6D.
- [ ] **Q2 (osmotic pressure):** Π = icRT, i = 2 NaCl / 1 glucose, T in K, c in mol/m³.
- [ ] **Q3 (Poiseuille):** Q = πΔp·d⁴/(128ηl), use **diameter**, halving d → Q/16, laminar Re ≪ 10.
- [ ] **Q4 (Jurin):** h = 2γcosθ/(ρgr₀), use **radius**, h ∝ 1/r₀, check capillary length, cos θ sign.
- [ ] **Q5 (capacitor):** C = ε₀εᵣA/d, Q = CV, N = Q/e, sphere A = 4πr², V = (4/3)πr³, E = ½QV.
- [ ] **C5, C6 (entropy budget):** ΔS_total = ΔS_life + Q_out/T_env ≥ 0, use T_env not cell T.
- [ ] **C11, C12 (Gibbs + biosignature):** ΔG = ΔH − TΔS, ln K = −ΔG/(RT), disequilibrium = candidate not proof.
- [ ] **Gap areas C10, C12:** Read theory slides — dissipative structures and Turing patterns named but never practised (pure recall).
- [ ] **Scaling traps:** allometric b = 0.75 (metabolic/flow) vs b = 1.0 (volumes); stress σ ∝ l.
- [ ] **Unit traps:** 1 mM = 1 mol/m³, nm→m, °C→K, don't confuse radius/diameter.
- [ ] **Calculator check:** confirm calculator ID exists before relying on it; otherwise hand calculation.
- [ ] **Order-of-magnitude:** round to 1 significant figure, state dominant assumption (all EX1 items).

---

# 10. Source Manifest

The following source files were read (none were modified):

1. `src/bio1/module.json` — module metadata, title, subtitle, priorities, sources
2. `src/bio1/topics.json` — 10 topics with formula/calculator/example/sim/exam mappings and priorities
3. `src/bio1/content.json` — 2 formulas (capacitor, diffusion-time) and 1 example (capacitor)
4. `src/bio1/calculators.js` — calculator registrations (bio1-diffusion-time, bio1-membrane-capacitor, bio1-osmotic-pressure)
5. `src/bio1/calculators/01-capillary-rise.js` — bio1-capillary-rise
6. `src/bio1/calculators/02-poiseuille-flow.js` — bio1-poiseuille-flow
7. `src/bio1/calculators/03-atp-budget.js` — bio1-atp-budget
8. `src/bio1/calculators/04-free-energy-budget.js` — bio1-free-energy-budget
9. `src/bio1/calculators/05-stokes-einstein.js` — bio1-stokes-einstein
10. `src/bio1/calculators/06-swim-vs-wait.js` — bio1-swim-vs-wait
11. `src/bio1/calculators/07-excess-membrane-charge.js` — bio1-excess-membrane-charge
12. `src/bio1/calculators/08-capacitor-energy.js` — bio1-capacitor-energy
13. `src/bio1/calculators/09-allometric-law.js` — bio1-allometric-law
14. `src/bio1/calculators/10-carbon-isotope-ratio.js` — bio1-carbon-isotope-ratio
15. `src/bio1/calculators/11-ficks-law.js` — bio1-ficks-law
16. `src/bio1/calculators/12-turgor-pressure.js` — bio1-turgor-pressure
17. `src/bio1/calculators/13-atp-storage.js` — bio1-atp-storage
18. `src/bio1/calculators/14-atp-vs-electrical.js` — bio1-atp-vs-electrical
19. `src/bio1/calculators/14-ecoli-ribosomes.js` — bio1-ecoli-ribosomes
20. `src/bio1/calculators/15-fat-cell-energy-density.js` — bio1-fat-cell-energy-density
21. `src/bio1/calculators/16-reynolds-number.js` — bio1-reynolds-number
22. `src/bio1/calculators/17-trna-discrimination.js` — bio1-trna-discrimination
23. `src/bio1/sims.js` — bio1-diffusion-vs-swimming, bio1-surface-to-volume
24. `src/bio1/parts/exam.json` — exam structure, question types, traps, focus areas
25. `src/bio1/parts/practice-diffusion.json` — bio1-q-diffusion-neurotransmitter, bio1-q-diffusion-1..6
26. `src/bio1/parts/practice-osmosis.json` — bio1-q-osmosis-1..4
27. `src/bio1/parts/practice-electrostatics.json` — bio1-q-electrostatics-1..4
28. `src/bio1/parts/practice-water.json` — bio1-q-water-1..4
29. `src/bio1/parts/practice-origin-of-life.json` — bio1-q-origin-of-life-1..4
30. `src/bio1/parts/practice-energy-and-dissipation.json` — bio1-q-energy-and-dissipation-1..6
31. `src/bio1/parts/practice-capillarity-and-flow.json` — bio1-q-capillarity-and-flow-1..4
32. `src/bio1/parts/practice-physical-constraints-and-biomimicry.json` — bio1-q-physical-constraints-and-biomimicry-1..4
33. `src/bio1/parts/practice-what-is-life.json` — bio1-q-what-is-life-1..4
34. `src/bio1/parts/practice-bioengineering-course.json` — bio1-q-bioengineering-course-1..4
35. `src/bio1/parts/practice-00-pre-existing.json` — bio1-q-diffusion-neurotransmitter
36. `docs/exam-workflows/bio1-workflows.md` (existing baseline, read but not modified as a source)

---

*End of document. All calculator IDs, formula IDs, and practice question IDs correspond to actual source files under `src/bio1/`. No source files were modified.*
