# BIO5 — Exam Problem-Solving Workflows

Microbiology module of DTU 27020 Bioengineering. This document is a standalone exam-preparation companion for BIO5 ("The role of microorganisms"). It maps every practice question to the theory formulas, calculators and worked examples that answer it, and gives step-by-step procedures for each recurring question shape.

**Constraint honored:** no source files under `src/` were modified. Only this documentation file was written.

---

## 1. Module Overview & Exam Structure

### 1.1 Module identity

| Field | Value |
|---|---|
| Module ID | BIO5 |
| Title | The role of microorganisms |
| Short title | Microbiology |
| Course | DTU 27020 Bioengineering |
| Source dir | `src/bio5/` |

BIO5 asks one question from several directions: *what do microorganisms do, and what do they do to us?* The material covers ten topic areas:

| # | Topic | Code | Priority | Formulas | Calculators | Practice questions |
|---|---|---|---|---|---|---|
| 1 | Growth kinetics | `growth-kinetics` | high | 3 | `calc-batch-growth` | 4 |
| 2 | Microbial taxonomy | `microbial-taxonomy` | medium | 3 | `calc-molecular-clock`, `sab-association-calculator` | 4 |
| 3 | Microbial metabolism | `microbial-metabolism` | medium | 3 | `redox-free-energy-calculator`, `methanisation-stoichiometry-calculator` | 3 |
| 4 | Carbon and climate | `carbon-and-climate` | high | 3 | `ocean-acidification-calculator`, `methanisation-stoichiometry-calculator` | 4 |
| 5 | Microbial planet | `microbial-planet` | medium | 3 | `shannon-diversity-calculator` | 4 |
| 6 | Omics and microbiomes | `omics-and-microbiomes` | medium | 3 | `average-gene-length-calculator` | 4 |
| 7 | Biofilms | `biofilms` | high | 3 | `biofilms-diffusion-time-calculator`, `biofilms-log-reduction-calculator` | 4 |
| 8 | Evolution and gene transfer | `evolution-and-gene-transfer` | medium | 3 | `mutation-supply-calculator`, `selection-on-resistance-calculator` | 4 |
| 9 | Antibiotics and resistance | `antibiotics-and-resistance` | high | 3 | `antibiotics-log-reduction-calculator`, `selection-on-resistance-calculator`, `resistance-lag-calculator` | 4 |
| 10 | Applications and hazards | `applications-and-hazards` | medium | uses formulas above | `calc-batch-growth` | 4 |

**Totals:** ~30 theory formulas, 14 calculators, 39 practice questions across the ten topics.

### 1.2 What carries marks

Grading is carried by the 20 DTU Learn quiz items (`BIO5-01`…`BIO5-20`). The 17 exam bullets (`ex-i01`…`ex-i17`) carry no marks, and the real exam questions differ "word for word" from the bullets — do not memorise answers, memorise procedures.

Six quiz items (`BIO5-01`…`BIO5-06`, exercise 5) are pure arithmetic on exponential growth — the only calculation block in the module.

### 1.3 The three biggest mark traps (from `src/bio5/parts/exam.json`)

1. **µ in h⁻¹ but g given in minutes** — convert minutes to hours before dividing (`g = 20 min = 1/3 h`). Forgetting this is a factor-of-60 error.
2. **The target density is 10⁹, not 10⁸** — wrong target shifts the answer by one full doubling.
3. **The 2.303 factor for base-10 logs** — `µ = ln 2 / g = 0.693/g`; with base-10 logs, `log₁₀ N = log₁₀ N₀ + µt/2.303`. Multiply µt by 2.303 going to base-10, never divide.

### 1.4 The five question types

| Type | Code | What it asks | Carries marks? |
|---|---|---|---|
| 1 | Numerical calculation | Plug numbers into formulas | Yes (quiz items) |
| 2 | Explain mechanism with named process | Name donor/acceptor/carbon, write reaction | Yes |
| 3 | Read figure/spectrum, argue both sides | Interpret graph, compare hypotheses | Yes |
| 4 | Propose process/design/application | Design reactor, propose intervention | Yes |
| 5 | Name/recall/define | Define terms, list examples | Yes |

---

## 2. How to Use This Document — Six-Step Triage

Use this six-step process on every exam question:

**Step 1 — Identify the question type.** Match to one of the five types above (numerical / mechanism / figure-interpretation / design-proposal / name-recall). This tells you whether you need a calculator or pure recall.

**Step 2 — Identify the topic.** Match to one of the ten topics in §1.1. This tells you which formulas and calculators are relevant (§8.2).

**Step 3 — Match to a practice question.** Find the practice question with the same ID pattern (e.g., `bio5-q-growth-kinetics-1`). Read its deep dive in §4 as a template.

**Step 4 — Locate the formula and calculator.** Open §8.2 for the formula ID(s) and §8.1 for the calculator ID. Confirm the calculator variable list matches your unknowns.

**Step 5 — Work the solution.** Follow the worked walkthrough in §3 (topic deep dive) or §4 (practice question deep dive) step by step. Show units at every step.

**Step 6 — Check traps and verify.** Re-read §1.3 traps, confirm units (minutes→hours, µm→m, J→kJ), confirm log base (log₁₀ vs log₂ vs ln), confirm target density (10⁸ vs 10⁹), and verify any calculator ID cited matches §8.1.

---

## 3. Per-Topic Deep Dives (All 10 Topics)

Each topic section follows the same structure: **Theory formulas → Calculators → Practice questions → General procedure → Worked example walkthrough → Generalized question variations → Common mistakes → Theory→formulas→calculators→practice links**.

### 3.1 Topic 1 — Growth kinetics

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Exponential growth | `bio5-f-growth-kinetics-exponential-growth` | `N(t) = N₀·e^(μ(t−t₀))`, rearrangements for μ, N₀, t; base-10 form `log₁₀N = log₁₀N₀ + μt/2.303` |
| Generation time | `bio5-f-growth-kinetics-generation-time` | `μ = ln 2 / g = 0.693/g` |
| Two-point growth rate | `bio5-f-growth-kinetics-two-point-growth-rate` | `μ = (ln N − ln N₀) / (t − t₀)` and log₁₀ slope form |

**Calculator**

| Calculator | ID | Variables solved for |
|---|---|---|
| Batch growth | `calc-batch-growth` | μ, g, N, N₀, t, t₀, n (doublings), P (titre) |

Equations: `μ = ln2/g`, `g = ln2/μ`, `n = μ(t−t₀)/ln2`, `n = ln(N/N₀)/ln2`, `N = N₀·exp(μ(t−t₀))`, `N₀ = N·exp(−μ(t−t₀))`, `t = t₀ + ln(N/N₀)/μ`, `P = Y·N`.

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-growth-kinetics-1` | Calculation | easy | generation-time, exponential-growth | `calc-batch-growth` |
| `bio5-q-growth-kinetics-2` | Calculation | medium | two-point-growth-rate, generation-time | `calc-batch-growth` |
| `bio5-q-growth-kinetics-3` | Calculation | hard | exponential-growth, two-point-growth-rate, generation-time | `calc-batch-growth` |
| `bio5-q-growth-kinetics-4` | Interpretation | medium | two-point-growth-rate, generation-time | `calc-batch-growth` |

**General procedure**

```
1. Read g (generation time). If in minutes, divide by 60 first.
2. Compute μ = 0.693 / g (h⁻¹).
3. Identify what is asked:
   - Cells at time t:     N = N₀·e^(μ·t)
   - Inoculum for target: N₀ = N·e^(−μ·t)   (base-10: log₁₀N₀ = log₁₀N − μt/2.303)
   - Time to target:      t = ln(N/N₀) / μ
   - Doublings:           n = log₂(N/N₀) = μt/ln 2
   - Log₁₀-plot slope:    μ = 2.303 × slope
4. Sanity-check: N₀ below target; t/g agrees with log₂(N/N₀); only apply inside exponential phase.
```

**Worked example walkthrough** (`bio5-q-growth-kinetics-1`)

A recombinant *E. coli* strain, generation time 35 min, inoculated at 1.5×10⁶ cells/mL at t₀ = 0.

**(a) Specific growth rate μ:**
```
g = 35 min = 35/60 h = 0.5833 h
μ = 0.6931 / 0.5833 h = 1.188 h⁻¹
```

**(b) Time to reach 3.0×10⁸ cells/mL:**
```
Δt = ln(N/N₀) / μ = ln(3.0×10⁸ / 1.5×10⁶) / 1.188 = ln(200) / 1.188 = 5.2983 / 1.188 = 4.46 h
```
Cross-check by doublings: n = ln(200)/ln 2 = 7.64 doublings × 35 min = 268 min = 4.46 h.

**(c) Cell density at t = 2.5 h:**
```
N(2.5 h) = 1.5×10⁶ · e^(1.188 × 2.5) = 1.5×10⁶ × 19.5 = 2.9×10⁷ cells/mL
```

**Calculator route:** `calc-batch-growth` with inputs `g = 0.5833 h`, `N₀ = 1.5×10⁶`, `t = 2.5 h`, target `N` → returns `2.9×10⁷ cells/mL`.

**Generalized question variations (≥3):**
1. Different target density (10⁸ instead of 10⁹) → t shifts earlier.
2. Ask for doublings instead of time → n = log₂(N/N₀).
3. Rearrange for inoculum N₀ given fixed target time → N₀ = N·e^(−μt).

**Common mistakes:** g in minutes not hours; target 10⁸ vs 10⁹; dividing by 2.303 instead of multiplying; applying exponential equation past the knick point into stationary/death phase.

**Theory→formulas→calculators→practice links:** Theory (exponential growth) → formula `bio5-f-growth-kinetics-exponential-growth` + `bio5-f-growth-kinetics-generation-time` → calculator `calc-batch-growth` → practice `bio5-q-growth-kinetics-1`…`-4`.

---

### 3.2 Topic 2 — Microbial taxonomy

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Molecular clock | `bio5-f-microbial-taxonomy-molecular-clock` | `t = d / (2r)` — divergence time from sequence distance and clock rate; factor 2 because both lineages accumulate change |
| S_AB association | `bio5-f-microbial-taxonomy-sab-association` | `S_AB = Σ N_ij · N′_ij` — Woese-Fox similarity; chance baseline `Σ(N′_ij)²` |
| Sequence divergence | `bio5-f-microbial-taxonomy-sequence-divergence` | `d = D / L` — normalised divergence from aligned sequences |

**Calculator**

| Calculator | ID | Variables solved for |
|---|---|---|
| rRNA molecular clock | `calc-molecular-clock` | D, L, d, r, t |

Equations: `d = D/L`, `t = d/(2r)`, `r = d/(2t)`.

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-microbial-taxonomy-1` | Calculation | easy | sequence-divergence, molecular-clock | `calc-molecular-clock` |
| `bio5-q-microbial-taxonomy-2` | Calculation | medium | molecular-clock, sequence-divergence | `calc-molecular-clock` |
| `bio5-q-microbial-taxonomy-3` | Interpretation | hard | s-ab-association | `sab-association-calculator` (pairwise form only) |
| `bio5-q-microbial-taxonomy-4` | Explanation | medium | molecular-clock, sequence-divergence, s-ab-association | `calc-molecular-clock` |

**General procedure — molecular clock**

```
1. Compute normalised divergence: d = D / L.
2. Date the split: t = d / (2r).  The factor 2 is mandatory — both lineages change after the split.
   - One-sided (one lineage vs outgroup): t = d / r (twice the age).
3. Calibrate the rate if needed: r = d / (2t) using an independently dated pair.
4. Never plug identity (1 − d) into the clock — the clock needs the distance d.
5. Watch saturation: at large D the same site may change more than once, so d underestimates true change.
```

**General procedure — S_AB**

```
1. Score each pair: S_AB = Σ_ij N_ij · N′_ij (observed × chance-expected, summed over fragment types).
2. Compute each pair's chance baseline: S(0) = Σ_ij (N′_ij)².
3. Normalise: R = S_AB / S(0).  R > 1 means more shared sequence than chance.
4. Rank pairs by R, not by raw S_AB (pairs built from different fragment counts are not comparable on raw scores).
5. S_AB is a similarity coefficient, not a date; S_AA (self-association) is the reference maximum.
```

**Worked example walkthrough** (`bio5-q-microbial-taxonomy-2`)

Two bacteria, 16S rRNA aligned over 1,200 nt, differ at 36 sites. Clock rate r = 1.2×10⁻⁹ subs/site/year.

**(a) Date the split:**
```
d = D/L = 36 / 1200 = 0.030 substitutions per site
t = d / (2r) = 0.030 / (2 × 1.2×10⁻⁹) = 1.25×10⁷ years = 12.5 million years
```

**(b) Change accumulated on each side:**
```
d/2 = 0.015 per side
t = 0.015 / (1.2×10⁻⁹) = 12.5 million years per side
```

**(c) Student omits the factor 2:**
```
t_no2 = 0.030 / (1.2×10⁻⁹) = 2.5×10⁷ years = 25 million years — twice the true age, dated too old
```

**(d) Calibrate on ash-layer pair:** third strain differs at 60 sites over 1,200 nt, dated at 20 Myr.
```
d = 60/1200 = 0.050
r = 0.050 / (2 × 20×10⁶) = 1.25×10⁻⁹
Re-date first pair: t = 0.030 / (2 × 1.25×10⁻⁹) = 1.2×10⁷ years = 12.0 million years
```

**Generalized question variations (≥3):**
1. One lineage vs outgroup: t = d/r (no factor 2).
2. Calibrate rate from fossil pair: r = d/(2t).
3. Expected differing sites at given age: D = 2rtL.

**Common mistakes:** forgetting factor 2; using uncalibrated rate after calibration; confusing D (count) with d (fraction); treating S_AB as a date.

**Theory→formulas→calculators→practice links:** Theory (molecular clock, rRNA) → formula `bio5-f-microbial-taxonomy-molecular-clock` → calculator `calc-molecular-clock` → practice `bio5-q-microbial-taxonomy-1`, `-2`.

---

### 3.3 Topic 3 — Microbial metabolism

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Redox free energy | `bio5-f-microbial-metabolism-redox-free-energy` | `ΔG°′ = −n·F·ΔE°′`, F = 96485 C/mol ≈ 96.485 kJ/(V·mol) |
| ATP yield | `bio5-f-microbial-metabolism-atp-yield` | `N_ATP = N_SLP + a·N_NADH + b·N_FADH2` |
| Overall reactions | `bio5-f-microbial-metabolism-overall-reactions` | Photosynthesis, fermentation, aerobic respiration, methanogenesis balanced equations |

**Calculators**

| Calculator | ID | Variables solved for |
|---|---|---|
| Redox free energy | `redox-free-energy-calculator` | G (ΔG°′), n, E (ΔE°′) |
| Methanisation stoichiometry | `methanisation-stoichiometry-calculator` | n_H₂, n_CH₄, n_H₂O, n_CO₂ |

Equations (redox): `ΔG°′ = −n·F·ΔE°′`. Equations (methanisation): `n_H₂ = 4·n_CO₂`, `n_CH₄ = n_CO₂`, `n_H₂O = 2·n_CO₂`.

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-microbial-metabolism-1` | Explanation | easy | overall-reactions, atp-yield | — |
| `bio5-q-microbial-metabolism-2` | Calculation | medium | redox-free-energy | `redox-free-energy-calculator` |
| `bio5-q-microbial-metabolism-3` | Interpretation | hard | overall-reactions | — |

**General procedure — redox free energy**

```
1. Write the donor half-reaction (oxidation) and acceptor half-reaction (reduction).
2. Balance electrons; n = moles of electrons moved per mole of reaction.
3. Potential gap: ΔE°′ = E°′(acceptor) − E°′(donor). Spontaneous → positive gap → negative ΔG°′.
4. Apply ΔG°′ = −n·F·ΔE°′ with F = 96.485 kJ/(V·mol). Report in kJ/mol (divide J by 1000).
5. Compare yields via n·ΔE°′, not via ΔE°′ alone.
```

**General procedure — energy/carbon classification**

```
1. Energy axis: phototrophic (light) vs chemotrophic (chemical).
2. Carbon axis: autotrophic (CO₂) vs heterotrophic (organic).
3. Combine: photoautotroph, photoheterotroph, chemoautotroph, chemoheterotroph.
4. Fermentation: no external terminal acceptor; NAD⁺ regenerated internally; only 2 ATP/glucose (substrate-level).
5. Aerobic respiration: 10 NADH, 2 FADH₂, 4 SLP ATP → ~32 ATP (modern: 2.5 per NADH, 1.5 per FADH₂).
```

**Worked example walkthrough** (`bio5-q-microbial-metabolism-2`)

Bacterium oxidises H₂; acceptor Fe³⁺/Fe²⁺ at +0.77 V or S⁰/H₂S at −0.27 V; donor H⁺/H₂ at −0.41 V; F = 96.485 kJ/(V·mol).

**(a) Balanced reactions and n:**
```
H₂ → 2H⁺ + 2e⁻
Fe³⁺ + e⁻ → Fe²⁺      (×2)
S⁰ + 2H⁺ + 2e⁻ → H₂S

H₂ + 2Fe³⁺ → 2H⁺ + 2Fe²⁺      n = 2
H₂ + S⁰ → H₂S                   n = 2
```

**(b) Free energy:**
```
ΔE°′(Fe³⁺) = 0.77 − (−0.41) = +1.18 V
ΔE°′(S⁰)   = −0.27 − (−0.41) = +0.14 V

ΔG°′(Fe³⁺) = −(2)(96.485)(1.18) = −227.7 kJ/mol
ΔG°′(S⁰)   = −(2)(96.485)(0.14) = −27.0 kJ/mol
```

**(c) Preference:** Fe³⁺ route yields 227.7/27.0 = 8.4× more energy; prefers Fe³⁺, uses S⁰ only where Fe³⁺ depleted.

**Calculator route:** `redox-free-energy-calculator` with n = 2, E = 1.18 V → ΔG°′ = −227.7 kJ/mol.

**Generalized question variations (≥3):**
1. Different donor/acceptor pair; rank acceptors by ΔG°′.
2. Per-mole-electron energy: ΔG/n = −F·ΔE°′.
3. CO₂→CH₄ needs n = 8, not 2.

**Common mistakes:** donor−acceptor sign order; J vs kJ (÷1000); n = 2 for H₂ but 8 for CO₂→CH₄; fermentation ≠ anaerobic respiration; "prokaryote ≠ primitive".

**Theory→formulas→calculators→practice links:** Theory (redox, metabolism) → formula `bio5-f-microbial-metabolism-redox-free-energy` → calculator `redox-free-energy-calculator` → practice `bio5-q-microbial-metabolism-2`.

---

### 3.4 Topic 4 — Carbon and climate

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Ocean acidification | `bio5-f-carbon-and-climate-ocean-acidification` | `[H⁺]₂/[H⁺]₁ = 10^(pH₁−pH₂)`; free Ca²⁺ demand rises ~6.3× from pH 8.2 to 7.8 |
| Acrylic acid pKa | `bio5-f-carbon-and-climate-acrylic-acid-pka` | pKa 4.4 — DMSP lyase co-product deprotonates at ocean pH |
| Methanisation stoichiometry | `bio5-f-carbon-and-climate-methanisation-stoichiometry` | `CO₂ + 4H₂ → CH₄ + 2H₂O`; carbon +4→−4 accepts 8e⁻; each H₂ donates 2e⁻; n_H₂ = 4·n_CO₂ |

**Calculators**

| Calculator | ID | Variables solved for |
|---|---|---|
| Ocean acidification | `ocean-acidification-calculator` | [H⁺]₁, [H⁺]₂, pH₁, pH₂ |
| Methanisation stoichiometry | `methanisation-stoichiometry-calculator` | n_H₂, n_CH₄, n_H₂O, n_CO₂ |

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-carbon-and-climate-1` | Calculation | easy | ocean-acidification | `ocean-acidification-calculator` |
| `bio5-q-carbon-and-climate-2` | Explanation | medium | ocean-acidification, acrylic-acid-pka | — |
| `bio5-q-carbon-and-climate-3` | Interpretation | medium | — | — |
| `bio5-q-carbon-and-climate-4` | Derivation | hard | methanisation-stoichiometry | `methanisation-stoichiometry-calculator` |

**General procedure — ocean acidification**

```
1. pH = −log₁₀[H⁺]; a 1-unit drop = 10× increase in [H⁺].
2. Ratio: [H⁺]₂/[H⁺]₁ = 10^(pH₁ − pH₂).
3. Moles H⁺ still to add: Δ[H⁺] = 10^(−pH₂) − 10^(−pH₁).
4. Share of pH fall uses pH differences; share of H⁺ added uses mole differences — say which frame you use.
5. Carbonate system: falling pH shifts CO₃²⁻ → HCO₃⁻; free Ca²⁺ demand rises ~6.3× (0.717 → 4.52 µM); calcification weakens.
```

**General procedure — methanisation**

```
1. Oxidation states: C is +4 in CO₂, −4 in CH₄ → each carbon accepts 8 electrons.
2. Each H₂ donates 2 electrons → 4 H₂ per CO₂.
3. Balanced: CO₂ + 4H₂ → CH₄ + 2H₂O.
4. Limiting reactant: compare feed ratio to 4:1 stoichiometric demand.
5. Products: n_CH₄ = n_CO₂ (consumed), n_H₂O = 2·n_CO₂ (consumed).
6. Electrons: n_e⁻ = 8·n_CO₂ = 2·n_H₂ (consumed). Acceptor = CO₂ carbon — anaerobic.
```

**Worked example walkthrough** (`bio5-q-carbon-and-climate-4`)

Wind-powered electrolyser delivers 1750 mol H₂/h; reactor receives 320 mol CO₂/h.

**(a) Oxidation states and balanced equation:**
```
C: +4 (CO₂) → −4 (CH₄) → 8 e⁻ per CO₂
H₂ → 2H⁺ + 2e⁻ → 2 e⁻ per H₂
n_H₂ / n_CO₂ = 8/2 = 4
CO₂ + 4H₂ → CH₄ + 2H₂O
```

**(b) Limiting reactant:**
```
H₂ needed = 4 × 320 = 1280 mol/h < 1750 mol/h supplied → CO₂ limiting
CH₄ = 320 mol/h = 5.13 kg/h; H₂O = 640 mol/h = 11.53 kg/h
CH₄ per year at 8000 h = 320 × 8000 × 16.04 g = 41.1 t/yr
```

**(c) Electrolyser:**
```
H₂ made = 1750 mol/h; O₂ made = 1750/2 = 875 mol/h = 28.0 kg/h
H₂ left over = 1750 − 1280 = 470 mol/h
```

**(d) Electrons:**
```
n_e⁻ = 2 × 1280 = 2560 mol/h = 8 × 320 = 2560 mol/h; acceptor = CO₂ carbon
```

**(e) Mass balance:**
```
m_in  = 320×44.01 + 1280×2.016 = 16663.7 g/h
m_out = 320×16.04 + 640×18.02 = 16665.6 g/h  (0.01% rounding gap)
```

**(f) Energy fraction:**
```
E_CH₄ = 320 × 802 = 256.6 MJ/h
E_H₂(used) = 1280 × 240 = 307.2 MJ/h
η = 256.6/307.2 = 83.5%
Counting all H₂ made: 256.6 / (1750×240/1000) = 61.1%
```

**Calculator route:** `methanisation-stoichiometry-calculator` with n_CO₂ = 320 → n_H₂ = 1280, n_CH₄ = 320, n_H₂O = 640.

**Generalized question variations (≥3):**
1. H₂ limiting instead of CO₂.
2. Different CO₂ feed rate; scale outputs linearly.
3. CO₂ conversion fraction less than 100%.

**Common mistakes:** H₂:CO₂ = 1:4 inverted; counting all feed when one reactant limits; forgetting leftover reactant; O₂ from electrolyser not consumed in reactor.

**Theory→formulas→calculators→practice links:** Theory (ocean acidification, methanisation) → formula `bio5-f-carbon-and-climate-ocean-acidification` / `bio5-f-carbon-and-climate-methanisation-stoichiometry` → calculator `ocean-acidification-calculator` / `methanisation-stoichiometry-calculator` → practice `bio5-q-carbon-and-climate-1`, `-4`.

---

### 3.5 Topic 5 — Microbial planet

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Shannon diversity | `bio5-f-microbial-planet-shannon-diversity` | `H = −Σ p_i·ln p_i`; `H_max = ln S`; Pielou evenness `E = H / ln S` |
| Binary fission doublings | `bio5-f-microbial-planet-binary-fission-doublings` | `N = N₀·2ⁿ`, `n = log₂(N/N₀)` |
| Chao1 richness | `bio5-f-microbial-planet-chao1-richness` | `S_Chao1 = S_obs + f₁²/(2f₂)`; bias-corrected `f₁(f₁−1)/(2(f₂+1))` when f₂ = 0 |

**Calculator**

| Calculator | ID | Variables solved for |
|---|---|---|
| Shannon diversity | `shannon-diversity-calculator` | H from p₁…p₄ |

Equation: `H = −(p₁·ln p₁ + p₂·ln p₂ + p₃·ln p₃ + p₄·ln p₄)`.

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-microbial-planet-1` | Explanation | easy | — | — |
| `bio5-q-microbial-planet-2` | Calculation | medium | shannon-diversity | `shannon-diversity-calculator` |
| `bio5-q-microbial-planet-3` | Calculation | medium | binary-fission-doublings | — |
| `bio5-q-microbial-planet-4` | Interpretation | hard | plate-count-anomaly, chao1-richness | — |

**General procedure — Shannon diversity**

```
1. Convert counts to proportions: p_i = n_i / N, Σ p_i = 1.
2. Compute H = −Σ p_i·ln p_i (natural log — NOT log₁₀).
3. Compute H_max = ln S and evenness E = H / ln S (0 to 1).
4. Compare communities by H; richness S alone is not diversity.
```

**General procedure — Chao1**

```
1. Count taxa, not reads: f₁ = taxa seen exactly once, f₂ = taxa seen exactly twice.
2. S_Chao1 = S_obs + f₁²/(2f₂).
3. If f₂ = 0 use bias-corrected form f₁(f₁−1)/(2(f₂+1)).
4. Unseen taxa = f₁²/(2f₂); missed fraction = (S_Chao1 − S_obs) / S_Chao1.
```

**General procedure — binary fission**

```
1. n = log₂(N/N₀) = ln(N/N₀)/ln 2.
2. t = n·g (same units for t and g).
3. N₀ = N·2^(−n) to back-calculate inoculum.
4. Trap: log₁₀(10⁹) = 9 counts decades, not generations; n = log₂(10⁹) = 29.9 ≈ 30 doublings.
```

**Worked example walkthrough** (`bio5-q-microbial-planet-2`)

Mat P: 4000, 600, 400 of 5000 cells. Mat Q: 2000, 1800, 1200 of 5000.

**Mat P:**
```
p = (0.80, 0.12, 0.08)
H_P = −(0.80·ln0.80 + 0.12·ln0.12 + 0.08·ln0.08)
    = −(−0.1785 − 0.2544 − 0.2021) = 0.6350
E_P = 0.6350 / ln 3 = 0.6350 / 1.0986 = 0.578
```

**Mat Q:**
```
p = (0.40, 0.36, 0.24)
H_Q = −(0.40·ln0.40 + 0.36·ln0.36 + 0.24·ln0.24) = 1.0768
E_Q = 1.0768 / 1.0986 = 0.980
```

**Conclusion:** Mat Q is more diverse and more even. Same richness S = 3 and same total N = 5000, yet H differs (0.64 vs 1.08) — richness alone is not diversity.

**Calculator route:** `shannon-diversity-calculator` with p₁=0.80, p₂=0.12, p₃=0.08 → H ≈ 0.635.

**Generalized question variations (≥3):**
1. Four or five taxa instead of three.
2. Evenness only (E = H/ln S).
3. Robustness to species loss.

**Common mistakes:** using log₁₀ instead of ln; plugging counts instead of proportions; treating richness as diversity.

**Theory→formulas→calculators→practice links:** Theory (diversity, richness) → formula `bio5-f-microbial-planet-shannon-diversity` → calculator `shannon-diversity-calculator` → practice `bio5-q-microbial-planet-2`.

---

### 3.6 Topic 6 — Omics and microbiomes

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Average gene length | `bio5-f-omics-and-microbiomes-average-gene-length` | `L̄_gene = L_genome / n_genes` |
| Number of doublings | `bio5-f-omics-and-microbiomes-number-of-doublings` | `n = log₂(N/N₀)`, `g = t/n` |
| Plate-count anomaly | `bio5-f-omics-and-microbiomes-plate-count-anomaly` | `F = N_total / N_colonies`; culturable fraction = 1/F |

**Calculator**

| Calculator | ID | Variables solved for |
|---|---|---|
| Average gene length | `average-gene-length-calculator` | L̄_gene, L_genome, n_genes |

Equation: `L̄_gene = L_genome / n_genes`.

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-omics-and-microbiomes-1` | Calculation | easy | average-gene-length | `average-gene-length-calculator` |
| `bio5-q-omics-and-microbiomes-2` | Calculation | medium | plate-count-anomaly | — |
| `bio5-q-omics-and-microbiomes-3` | Estimation | medium | number-of-doublings | — |
| `bio5-q-omics-and-microbiomes-4` | Interpretation | hard | plate-count-anomaly | — |

**General procedure — plate-count anomaly**

```
1. Undo any dilution before comparing plate count to direct count.
2. F = N_total / N_colonies (dimensionless, must exceed 1; module band is 10–100×).
3. Culturable fraction = 1/F; missed cells = N_total − N_colonies.
4. The plate biases composition: fast generalists over-represented; anaerobes and slow-growers missed. One common factor cannot convert relative abundances to absolute cell numbers.
```

**General procedure — average gene length**

```
1. L̄_gene = L_genome / n_genes (community total ÷ community gene count).
2. Slide band: 5×10⁶ bp / 5000 genes = 1.0 kbp to 5×10⁶ / 4000 genes = 1.25 kbp.
3. Trap: do not divide a community sequence total by the 4000–5000 genes of a single genome.
```

**Worked example walkthrough** (`bio5-q-omics-and-microbiomes-1`)

6 MAGs, combined length 2.7×10⁷ bp, 24,000 genes total.

```
L̄_gene = 2.7×10⁷ bp / 24,000 genes = 1125 bp = 1.13 kbp
Community vs one genome: 2.7×10⁷ / 5×10⁶ = 5.4× larger
Slide band check: 1000 bp ≤ 1125 bp ≤ 1250 bp → inside the band
```

**Calculator route:** `average-gene-length-calculator` with L_genome = 2.7×10⁷, n_genes = 24000 → L̄_gene = 1125 bp.

**Generalized question variations (≥3):**
1. Different MAG count or combined length.
2. Community vs single-genome ratio.
3. Gene density (genes per kbp = 1/L̄_gene).

**Common mistakes:** dividing community total by single-genome gene count (4000–5000); bp vs kbp units.

**Theory→formulas→calculators→practice links:** Theory (average gene length) → formula `bio5-f-omics-and-microbiomes-average-gene-length` → calculator `average-gene-length-calculator` → practice `bio5-q-omics-and-microbiomes-1`.

---

### 3.7 Topic 7 — Biofilms

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Diffusion time | `bio5-f-biofilms-diffusion-time` | `t ∼ L²/D` — quadratic in thickness |
| Log reduction | `bio5-f-biofilms-log-reduction` | `Δ = log₁₀(N₀/N_t)` — biofilm treatment kill |

**Calculators**

| Calculator | ID | Variables solved for |
|---|---|---|
| Biofilm diffusion time | `biofilms-diffusion-time-calculator` | t, L, D |
| Biofilm log reduction | `biofilms-log-reduction-calculator` | Δ, N₀, N_t |

Equations: `t = L²/D`; `Δ = log₁₀(N₀/N_t)`.

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-biofilms-1` | Estimation | easy | diffusion-time | `biofilms-diffusion-time-calculator` |
| `bio5-q-biofilms-2` | Interpretation | medium | log-reduction | `biofilms-log-reduction-calculator` |
| `bio5-q-biofilms-3` | Calculation | hard | diffusion-time + log-reduction | both calculators chained |
| `bio5-q-biofilms-4` | Explanation | medium | diffusion-time | — |

**General procedure — diffusion time**

```
1. Convert L to metres to match D in m²/s.
2. t ∼ L²/D. Doubling L quadruples t (not doubles).
3. Depth reached in time t: L ∼ √(Dt).
4. The crossing time of one molecule ignores uptake along the path — steady-state oxygenation depends on supply vs consumption.
```

**General procedure — biofilm log reduction**

```
1. Δ = log₁₀(N₀/N_t) (read from log-axis values — difference of logs).
2. Fold reduction = 10^Δ; surviving fraction = 10^(−Δ).
3. Plateau = persister tail; regrowth after drug removal = tolerance, not resistance.
4. Biofilm cells are harder to kill: EPS shield, slow inner growth, HGT hotspot.
```

**Worked example walkthrough** (`bio5-q-biofilms-1`)

100 µm biofilm, D = 10⁻⁹ m²/s.

**(a) Diffusion time:**
```
L = 100 µm = 10⁻⁴ m
t = L²/D = (10⁻⁴)² / 10⁻⁹ = 10⁻⁸ / 10⁻⁹ = 10 s
```

**(b) At D = 10⁻¹⁰ m²/s:**
```
t = L²/D = 10⁻⁸ / 10⁻¹⁰ = 100 s — tenfold slower
```

**(c) Why times differ from bulk medium:** extracellular polymeric substances bind solutes, cells consume nutrients within the film, concentration gradients develop through thickness → deep cells may see near-zero nutrients even when bulk medium is rich.

**Calculator route:** `biofilms-diffusion-time-calculator` with L = 1e-4 m, D = 1e-9 m²/s → t = 10 s.

**Generalized question variations (≥3):**
1. L in cm vs µm; unit conversion trap.
2. D 10× different → t 10× different.
3. "Which side of film grows faster?" (surface, due to nutrient gradient).

**Common mistakes:** missing square (t ∝ L² not L); µm → m conversion (100 µm = 10⁻⁴ m); forgetting factor 2 in some conventions (t = L²/(2D)).

**Theory→formulas→calculators→practice links:** Theory (diffusion, biofilm log reduction) → formula `bio5-f-biofilms-diffusion-time` → calculator `biofilms-diffusion-time-calculator` → practice `bio5-q-biofilms-1`.

---

### 3.8 Topic 8 — Evolution and gene transfer

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Mutation supply | `bio5-f-evolution-and-gene-transfer-mutation-supply` | `M = N·μ` (mutants per generation at population size N) |
| Selection on resistance | `bio5-f-evolution-and-gene-transfer-selection-on-resistance` | `odds_t = odds₀·e^(s·t)`; `p_t = odds/(1+odds)` |

**Calculators**

| Calculator | ID | Variables solved for |
|---|---|---|
| Mutation supply | `mutation-supply-calculator` | M = N·μ |
| Selection on resistance | `selection-on-resistance-calculator` | odds_t |

Equations (mutation): `M = N·μ`. Equations (selection): `odds_t = odds₀·e^(s·t)`, `p_t = odds_t/(1+odds_t)`, `odds = p/(1−p)`.

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-evolution-and-gene-transfer-1` | Explanation | easy | mutation-supply | — |
| `bio5-q-evolution-and-gene-transfer-2` | Calculation | medium | mutation-supply | `mutation-supply-calculator` |
| `bio5-q-evolution-and-gene-transfer-3` | Calculation | hard | selection-on-resistance | `selection-on-resistance-calculator` |
| `bio5-q-evolution-and-gene-transfer-4` | Interpretation | medium | selection-on-resistance | HAND CALCULATION (invert) |

**General procedure — mutation supply**

```
1. M = N·μ (mutants per generation at population size N).
2. Expectation: M = 1 means ~63% chance of ≥1 mutant per generation (Poisson mean 1).
3. Waiting time: mean 1/M generations.
4. Trap: μ is per cell per generation; population enters via M = N·μ. Do not confuse μ (dimensionless probability) with μ_g = 0.693/g (h⁻¹ growth rate).
```

**General procedure — selection on resistance**

```
1. odds₀ = p₀/(1−p₀), with p₀ as a fraction (not a cell count).
2. odds_t = odds₀·e^(s·t).
3. p_t = odds_t / (1 + odds_t).
4. Time to target frequency: t = ln[odds_t/odds₀] / s.
5. Trap: odds ≈ frequency only when odds ≪ 1; difference matters near p = 0.5.
```

**Worked example walkthrough** (`bio5-q-evolution-and-gene-transfer-2`)

Population N = 10⁹ cells, mutation rate μ = 10⁻⁹ per cell per generation.

**(a) Mutation supply:**
```
M = N·μ = 10⁹ × 10⁻⁹ = 1 mutant per generation
```

**(b) Expected resistant mutants per generation:** 1 (Poisson mean 1 → ~63% chance of ≥1).

**(c) Generations until first mutant:** mean waiting time = 1/M = 1 generation.

**Calculator route:** `mutation-supply-calculator` with N = 1e9, μ = 1e-9 → M = 1.

**Generalized question variations (≥3):**
1. N = 10¹², μ = 10⁻⁹ → M = 1000/generation.
2. μ = 10⁻¹⁰ → M = 0.1/generation.
3. Probability of ≥1 mutant: P = 1 − e^(−M).

**Common mistakes:** M = N·μ not N/μ; per cell per generation not per hour; expectation ≠ certainty (Poisson).

**Theory→formulas→calculators→practice links:** Theory (mutation supply, selection) → formula `bio5-f-evolution-and-gene-transfer-mutation-supply` → calculator `mutation-supply-calculator` → practice `bio5-q-evolution-and-gene-transfer-1`, `-2`.

---

### 3.9 Topic 9 — Antibiotics and resistance

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Log reduction | `bio5-f-antibiotics-and-resistance-log-reduction` | `R = log₁₀(N₀/N(t)) = kt`; `N(t) = N₀·10^(−kt)` |

**Calculators**

| Calculator | ID | Variables solved for |
|---|---|---|
| Antibiotic log reduction | `antibiotics-log-reduction-calculator` | R, N₀, N_t, k, t |
| Resistance lag | `resistance-lag-calculator` | lag generations (gap: no practice mapping) |

Equations (log reduction): `R = log₁₀(N₀/N_t)`, `R = kt`, `N_t = N₀·10^(−kt)`.

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-antibiotics-and-resistance-1` | Calculation | easy | log-reduction | `antibiotics-log-reduction-calculator` |
| `bio5-q-antibiotics-and-resistance-2` | Interpretation | medium | log-reduction | `antibiotics-log-reduction-calculator` |
| `bio5-q-antibiotics-and-resistance-3` | Derivation | hard | — (mechanisms recall) | — |
| `bio5-q-antibiotics-and-resistance-4` | Interpretation | hard | — (MIC interpretation) | — |

**General procedure — antibiotic log reduction**

```
1. R = log₁₀(N₀) − log₁₀(N_t) (difference of log readings).
2. Fold kill = 10^R; surviving fraction = 10^(−R).
3. k = R / t (log₁₀ units per hour).
4. Time for target R: t = R / k (counted from t = 0, not from an intermediate sample).
5. Trap: R is the log reduction; the fold kill is 10^R — do not confuse them.
6. Bactericidal threshold: ≥3-log (99.9% killed).
```

**Worked example walkthrough** (`bio5-q-antibiotics-and-resistance-1`)

N₀ = 5.0×10⁷ CFU/mL at t = 0; N(6 h) = 2.0×10⁴ CFU/mL at 4× MIC.

**(a) Log reduction:**
```
R = log₁₀(5.0×10⁷ / 2.0×10⁴) = log₁₀(2.5×10³) = 3.40
```

**(b) Surviving fraction:**
```
N(t)/N₀ = 2.0×10⁴ / 5.0×10⁷ = 4.0×10⁻⁴ = 0.040%
```

**(c) Killing rate:**
```
k = R / t = 3.398 / 6.0 h = 0.566 h⁻¹
```

**(d) Time for 4.0-log reduction:**
```
t = 4.0 / 0.566 = 7.06 h ≈ 7.1 h (from t = 0)
```

**Calculator route:** `antibiotics-log-reduction-calculator` with N₀ = 5.0e7, N_t = 2.0e4 → R = 3.40.

**Generalized question variations (≥3):**
1. Different N₀/N_t; bactericidal vs bacteriostatic threshold.
2. MIC vs MBC distinction.
3. log₁₀ vs ln trap.

**Common mistakes:** 4-log = 4% killed (it's 99.99%); MIC ≠ MBC; log₁₀ vs ln.

**Theory→formulas→calculators→practice links:** Theory (log reduction) → formula `bio5-f-antibiotics-and-resistance-log-reduction` → calculator `antibiotics-log-reduction-calculator` → practice `bio5-q-antibiotics-and-resistance-1`.

---

### 3.10 Topic 10 — Applications and hazards

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Batch growth kinetics | `bio5-f-applications-and-hazards-batch-growth-kinetics` | `N = N₀·e^(μ(t−t₀))`, `μ = 0.693/g`, `P = Y_{P/X}·N` |
| Generations and target time | `bio5-f-applications-and-hazards-generations-and-target-time` | `n = (t−t₀)/g = ln(N/N₀)/ln 2`; `t = t₀ + g·n` |
| Post-harvest food loss | `bio5-f-applications-and-hazards-post-harvest-food-loss` | `f_loss = m_lost/m₀`; `m_kept = m₀(1−f_loss)`; `L = 100·f_loss` |

**Calculator**

| Calculator | ID | Variables solved for |
|---|---|---|
| Batch growth and cell-factory sizing | `calc-batch-growth` | μ, g, N, N₀, t, t₀, n, P |

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-applications-and-hazards-1` | Calculation | easy | post-harvest-food-loss | — |
| `bio5-q-applications-and-hazards-2` | Calculation | medium | batch-growth-kinetics | `calc-batch-growth` |
| `bio5-q-applications-and-hazards-3` | Explanation | hard | — | — |
| `bio5-q-applications-and-hazards-4` | Interpretation | medium | — | — |

**General procedure — post-harvest food loss**

```
1. f_loss = L / 100 (convert % to fraction).
2. m_lost = f_loss · m₀; m_kept = m₀(1 − f_loss).
3. 'More than 25%' makes every answer a lower bound.
4. Trap: do not add lost and kept mass; m₀ = m_kept + m_lost.
```

**General procedure — batch growth for cell factories**

```
Same as growth kinetics (section 3.1), plus titre:
P = Y_{P/X} · N; titre concentration = P / volume.
Trap: μ = ln 2 / g, not 1/g (44% over-prediction per doubling).
```

**Worked example walkthrough** (`bio5-q-applications-and-hazards-2`)

4.0 L fermenter, N₀ = 8.0×10⁶ cells at t₀ = 0, g = 0.60 h, harvested at t = 9 h, Y_{P/X} = 5.0×10⁻¹² g/cell.

**(a) Doublings and cells:**
```
n = 9 / 0.60 = 15 doublings
N = 8.0×10⁶ × 2¹⁵ = 8.0×10⁶ × 32768 = 2.62×10¹¹ cells
```

**(b) Protein and titre:**
```
P = 5.0×10⁻¹² × 2.62×10¹¹ = 1.31 g
titre = 1.31 g / 4.0 L = 0.33 g/L
```

**(c) Slower g = 0.80 h:**
```
n' = 9 / 0.80 = 11.25 doublings
N' = 8.0×10⁶ × 2^11.25 = 1.95×10¹⁰ cells
P' = 5.0×10⁻¹² × 1.95×10¹⁰ = 0.097 g
Penalty: P/P' = 2^(15−11.25) = 2^3.75 = 13.5× less protein
```

**Calculator route:** `calc-batch-growth` with N₀ = 8e6, g = 0.60, t = 9, target N → 2.62×10¹¹; then P = Y·N.

**Generalized question variations (≥3):**
1. Different fermenter volume; titre scales linearly.
2. Different yield coefficient Y.
3. g variation → exponential penalty on titre.

**Common mistakes:** μ = 1/g instead of ln 2/g; titre = P/volume forgotten; m₀ = m_kept + m_lost not additive confusion.

**Theory→formulas→calculators→practice links:** Theory (cell factory sizing) → formula `bio5-f-applications-and-hazards-batch-growth-kinetics` → calculator `calc-batch-growth` → practice `bio5-q-applications-and-hazards-2`.