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
---

## 4. Per-Practice-Question Deep Dives (All 39 Questions)

Each entry gives: ID, what it asks, formula(s), calculator ID or HAND CALCULATION, step-by-step solution, generalized variation, common mistakes.

### 4.1 Growth kinetics — 4 questions

#### `bio5-q-growth-kinetics-1` — Time to reach target density (easy)

**What it asks:** Recombinant *E. coli*, generation time 35 min, inoculated at 1.5×10⁶ cells/mL at t₀ = 0 h. (a) μ in h⁻¹? (b) Time to reach 3.0×10⁸ cells/mL? (c) Cell density at t = 2.5 h?

**Formula(s):** `bio5-f-growth-kinetics-generation-time`, `bio5-f-growth-kinetics-exponential-growth`

**Calculator:** `calc-batch-growth` (inputs g = 0.5833 h, N₀ = 1.5×10⁶, N = 3.0×10⁸, target t → 4.46 h)

**Step-by-step solution:**
1. Convert g to hours: 35 min = 35/60 h = 0.5833 h. (Trap: 0.693/35 = 0.0198 labelled h⁻¹ is 60× too small.)
2. μ = 0.693/0.5833 = 1.188 h⁻¹.
3. Time to target: t = ln(N/N₀)/μ = ln(3.0×10⁸/1.5×10⁶)/1.188 = ln(200)/1.188 = 5.2983/1.188 = 4.46 h.
4. Cross-check by doublings: n = ln(200)/ln(2) = 7.64 doublings × 35 min = 268 min = 4.46 h.
5. Density at 2.5 h: N = 1.5×10⁶ × e^(1.188×2.5) = 1.5×10⁶ × 19.5 = 2.9×10⁷ cells/mL.

**Generalized variation:** Different target (10⁸ instead of 10⁹) → t shifts earlier; ask for doublings instead of time → n = log₂(N/N₀).

**Common mistakes:** g in minutes not hours; 0.693 vs 2.303 confusion; target 10⁸ vs 10⁹.

---

#### `bio5-q-growth-kinetics-2` — Growth rate from two counts (medium)

**What it asks:** 6.0×10⁵ cells/mL at t = 0.5 h and 7.5×10⁸ cells/mL at t = 4.0 h. (a) μ in h⁻¹ and log₁₀ slope? (b) generation time g in minutes? (c) density at t = 5.5 h?

**Formula(s):** `bio5-f-growth-kinetics-two-point-growth-rate`, `bio5-f-growth-kinetics-generation-time`

**Calculator:** `calc-batch-growth` (inputs N₀, N, t₀, t → μ, then g)

**Step-by-step solution:**
1. μ = (ln N − ln N₀)/Δt = ln(7.5×10⁸/6.0×10⁵)/3.5 = ln(1250)/3.5 = 7.1309/3.5 = 2.037 h⁻¹.
2. log₁₀ slope = (log₁₀(7.5×10⁸) − log₁₀(6.0×10⁵))/3.5 = (8.8751 − 5.7782)/3.5 = 0.8848 log₁₀ units/h.
3. Check: μ = 2.303 × 0.8848 = 2.037 h⁻¹ (multiply by 2.303, never divide).
4. g = 0.693/2.037 = 0.340 h = 20.4 min.
5. N(5.5 h) = 7.5×10⁸ × e^(2.037×1.5) = 7.5×10⁸ × 21.2 = 1.59×10¹⁰ cells/mL.

**Generalized variation:** log₁₀ plate-readout slopes instead of raw counts → slope = μ/2.303, so μ = 2.303 × slope.

**Common mistakes:** dividing slope by 2.303 instead of multiplying; dividing by cell number instead of Δt; using counts from different phases.

---

#### `bio5-q-growth-kinetics-3` — Inoculum for target at fixed time (hard)

**What it asks:** Three isolates must reach 6.0×10⁸ cells/mL at t = 5.0 h. Generation times 25, 40, 90 min. (a) μ of each? (b) inoculum density each needs? (c) base-10 check for isolate 1? (d) doublings for isolate 3 and inoculum ratio?

**Formula(s):** `bio5-f-growth-kinetics-exponential-growth`, `bio5-f-growth-kinetics-generation-time`

**Calculator:** `calc-batch-growth` (rearrange for N₀)

**Step-by-step solution:**
1. μ₁ = 0.693/(25/60) = 1.664 h⁻¹; μ₂ = 0.693/(40/60) = 1.040 h⁻¹; μ₃ = 0.693/(90/60) = 0.462 h⁻¹.
2. N₀ = N·e^(−μt). Isolate 1: 6.0×10⁸ × e^(−1.664×5) = 1.46×10⁵ cells/mL. Isolate 2: 3.31×10⁶. Isolate 3: 5.95×10⁷.
3. Base-10 check isolate 1: log₁₀N₀ = 8.778 − (1.664×5)/2.303 = 8.778 − 3.612 = 5.166 → N₀ = 10^5.166 = 1.46×10⁵. ✓
4. Isolate 3 doublings: n = μt/ln2 = 0.462×5/0.693 = 3.33 doublings. Inoculum ratio isolate 3 / isolate 1 = 5.95×10⁷ / 1.46×10⁵ ≈ 408×.

**Generalized variation:** Ask for product titre P = Y·N at harvest; different target time.

**Common mistakes:** 2.303 divides μt in base-10 form (rearranging for N₀); slower isolate needs far larger inoculum.

---

#### `bio5-q-growth-kinetics-4` — Growth-curve interpretation (medium)

**What it asks:** log₁₀ plot slope 0.42/h between t = 4–7 h; flattens at 4.0×10⁸ from 8–20 h; declines after 20 h. (a) μ and g? (b) phase at t = 5, 15, 22 h and what limits each? (c) why harvest at knick point t = 20 h? (d) why can't N = N₀·e^(μ(t−t₀)) predict t = 15 or 25 h?

**Formula(s):** `bio5-f-growth-kinetics-two-point-growth-rate`, `bio5-f-growth-kinetics-generation-time`

**Calculator:** HAND CALCULATION / conceptual (no calculator)

**Step-by-step solution:**
1. μ = 2.303 × 0.42 = 0.967 h⁻¹ (multiply slope by 2.303). g = 0.693/0.967 = 0.717 h ≈ 43 min.
2. t = 5 h: exponential phase, resources in excess, μ constant. t = 15 h: stationary phase, nutrient depletion balances waste (μ ≈ 0). t = 22 h: death phase, death exceeds division (μ < 0).
3. Knick point t = 20 h: population maximal, product accumulated; past it maintenance cost exceeds return and culture declines.
4. Equation assumes constant μ, resources in excess, no cell loss — fails in stationary (μ ≈ 0) and death (μ < 0) phases.

**Generalized variation:** Sketch curve with N on log scale (straight line in exponential phase); ask what limits each phase.

**Common mistakes:** slope ÷ 2.303 instead of × 2.303 (~5.5× too small μ); confusing stationary with death; harvest too late.

---

### 4.2 Microbial taxonomy — 4 questions

#### `bio5-q-microbial-taxonomy-1` — Molecular clock dating (easy)

**What it asks:** 16S rRNA aligned over 1,480 nt, 37 differing sites. (a) divergence d and percent identity? (b) 99.5% identity reported for a 200-nt window (1 site differs) — explain disagreement, which comparison may be combined with whole-gene clock rate?

**Formula(s):** `bio5-f-microbial-taxonomy-sequence-divergence`, `bio5-f-microbial-taxonomy-molecular-clock`

**Calculator:** `calc-molecular-clock` (inputs D, L → d; d, r → t)

**Step-by-step solution:**
1. d = D/L = 37/1480 = 0.025 differences/site = 2.5% difference; identity = 97.5%.
2. Window: d = 1/200 = 0.005 = 0.5% difference, 99.5% identity. Figures disagree because divergence is region-dependent (window is more conserved).
3. Only the full-gene distance d = 0.025 may be dated with a whole-gene rate; clock takes d, never identity.

**Generalized variation:** one lineage vs outgroup (t = d/r); calibrate rate from fossil pair.

**Common mistakes:** clock needs d not identity; whole-gene rate must not be applied to a 200-nt window.

---

#### `bio5-q-microbial-taxonomy-2` — Molecular clock with calibration (medium)

**What it asks:** 16S rRNA over 1,200 nt, 36 sites differ, r = 1.2×10⁻⁹. (a) date split? (b) change per side? (c) student omits factor 2 (t = d/r) — what age, too old or young? (d) third strain differs at 60 sites/1,200 nt, ash layer dates split at 20 Myr — calibrate rate and re-date pair (a).

**Formula(s):** `bio5-f-microbial-taxonomy-molecular-clock`, `bio5-f-microbial-taxonomy-sequence-divergence`

**Calculator:** `calc-molecular-clock` (step 2: D=36, L=1200, r→t = 12.5 Myr; step 4: D=60, L=1200, t=20e6 → r = 1.25e-9)

**Step-by-step solution:**
1. d = 36/1200 = 0.030/site. t = d/(2r) = 0.030/(2×1.2×10⁻⁹) = 1.25×10⁷ years = 12.5 Myr.
2. Change per side: d/2 = 0.015; t_side = 0.015/(1.2×10⁻⁹) = 12.5 Myr.
3. Student: t = 0.030/(1.2×10⁻⁹) = 2.5×10⁷ years = 25 Myr — twice true age, too old by factor 2.
4. Calibrate: d₃ = 60/1200 = 0.050; r = 0.050/(2×20×10⁶) = 1.25×10⁻⁹. Re-date: t = 0.030/(2×1.25×10⁻⁹) = 1.2×10⁷ years = 12.0 Myr.

**Generalized variation:** divergence expected at given age (D = 2rtL); which rate to trust.

**Common mistakes:** forgetting factor 2; using uncalibrated rate after calibration; confusing D (count) with d (fraction).

---

#### `bio5-q-microbial-taxonomy-3` — S_AB association matrix (hard)

**What it asks:** Four organisms B1, B2 (bacteria), A (archaeon), E (eukaryote). Pairwise coincidences (N_ij, N′_ij): B1-B2 (48,16),(30,12),(10,8); B1-A (8,10),(5,7); B1-E (5,9),(3,5); A-E (14,10),(9,7). (a) S_AB each pair? (b) chance baseline and ratio? (c) rank and group? (d) extra coincidences needed for B1-A above chance?

**Formula(s):** `bio5-f-microbial-taxonomy-sab-association`

**Calculator:** `sab-association-calculator` (pairwise S_AB only; full matrix + ranking by hand — GAP)

**Step-by-step solution:**
1. S_B1B2 = 48×16 + 30×12 + 10×8 = 1208. S_B1A = 8×10 + 5×7 = 115. S_B1E = 5×9 + 3×5 = 60. S_AE = 14×10 + 9×7 = 203.
2. Baselines: S_chance = Σ(N′)²: B1B2 = 16²+12²+8² = 464; B1A = 10²+7² = 149; B1E = 9²+5² = 106; AE = 10²+7² = 149. Ratios: 2.60, 0.77, 0.57, 1.36.
3. Rank: B1B2 (2.60) > AE (1.36) > B1A (0.77) > B1E (0.57). B1+B2 = one group (bacteria); A-E above chance but below B1-B2 → archaea+eukaryotes closer than either to bacteria; bacteria-off-diagonal at/below chance → separate lines.
4. B1-A needs 115 + n×10 > 149 → n ≥ 4 (three more = 145, still below). A comparison on few fragments can flip its conclusion.

**Generalized variation:** more fragment pairs; different baselines; self-association S_AA as maximum.

**Common mistakes:** ranking by raw S_AB not ratio; forgetting chance baseline; treating S_AB as a date.

---

#### `bio5-q-microbial-taxonomy-4` — rRNA clock interpretation (medium)

**What it asks:** Why rRNA is a molecular clock; two assumptions; what d = 2rt means; why "prokaryote" ≠ "primitive"; why branch length ≠ time?

**Formula(s):** `bio5-f-microbial-taxonomy-molecular-clock`

**Calculator:** HAND CALCULATION / conceptual (no calculator)

**Step-by-step solution:**
1. rRNA: universal, present in every cell, functionally constrained (slow) yet variable enough, long → many independent sites.
2. Assumptions: substitutions approximately neutral (rate tracks time not selection); both lineages same average rate since divergence; rate calibrated against independent timescale.
3. d = 2rt: both lineages accumulate change after split → factor 2; t = d/(2r).
4. "Prokaryote" = no nucleus, not primitive; bacteria/archaea have same ~3.8 Gyr evolution as eukaryotes.
5. Branch length = evolutionary distance (d), not time; needs clock rate r; no scale bar on Tree of Life drawing.

**Generalized variation:** three lines of descent from Woese; HGT complication; why rRNA specifically.

**Common mistakes:** branch length = time; "prokaryotes are primitive"; missing factor 2 in d = 2rt.

---

### 4.3 Microbial metabolism — 3 questions

#### `bio5-q-microbial-metabolism-1` — Energy/carbon classification (easy)

**What it asks:** Classify (i) cyanobacterium in lake, (ii) purple non-sulfur bacterium on light + acetate carbon, (iii) soil bacterium oxidising NH₃ to nitrite fixing CO₂, (iv) brewer's yeast no oxygen. For (iv) balanced reaction and ATP yield.

**Formula(s):** `bio5-f-microbial-metabolism-overall-reactions`, `bio5-f-microbial-metabolism-atp-yield`

**Calculator:** HAND CALCULATION / classification (no calculator)

**Step-by-step solution:**
1. Energy axis: phototrophic (light) vs chemotrophic (chemical). Carbon axis: autotrophic (CO₂) vs heterotrophic (organic).
2. (i) photoautotroph, oxygenic photosynthesis. (ii) photoheterotroph: light energy, acetate carbon. (iii) chemoautotroph: energy from NH₃ oxidation, carbon from CO₂. (iv) chemoheterotroph fermenting glucose: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂, 2 ATP/glucose.

**Generalized variation:** name one organism per combination; compare ATP yields aerobic (~32) vs fermentation (2).

**Common mistakes:** mixing energy axis and carbon axis; forgetting fermentation has no external acceptor.

---

#### `bio5-q-microbial-metabolism-2` — Redox free energy calculation (medium)

**What it asks:** H₂ donor E = −0.41 V; acceptors Fe³⁺/Fe²⁺ E = +0.77 V or S⁰/H₂S E = −0.27 V; F = 96485 C/mol. (a) balanced reaction each acceptor, n? (b) ΔG°′ each? (c) preference, energy ratio, where use S⁰?

**Formula(s):** `bio5-f-microbial-metabolism-redox-free-energy`

**Calculator:** `redox-free-energy-calculator` (inputs n, E → G)

**Step-by-step solution:**
1. Half-reactions: H₂ → 2H⁺ + 2e⁻; Fe³⁺ + e⁻ → Fe²⁺ (×2); S⁰ + 2H⁺ + 2e⁻ → H₂S. Both n = 2.
2. Balanced: H₂ + 2Fe³⁺ → 2H⁺ + 2Fe²⁺; H₂ + S⁰ → H₂S.
3. ΔE(Fe³⁺) = 0.77 − (−0.41) = +1.18 V; ΔE(S⁰) = −0.27 − (−0.41) = +0.14 V.
4. ΔG(Fe³⁺) = −(2)(96.485)(1.18) = −227.7 kJ/mol; ΔG(S⁰) = −(2)(96.485)(0.14) = −27.0 kJ/mol.
5. Preference: Fe³⁺ (8.4× more energy); use S⁰ only where Fe³⁺ depleted.

**Generalized variation:** different donor/acceptor; per-mole-electron ΔG/n = −FΔE; which acceptor supports growth.

**Common mistakes:** donor−acceptor sign flip; J vs kJ (÷1000); n = 2 for H₂ but CO₂→CH₄ needs n = 8.

---

#### `bio5-q-microbial-metabolism-3` — Energy route interpretation (hard)

**What it asks:** Lake sediment, 100 mol CH₂O/yr. 40% of methane oxidised by methanotrophs, rest escapes. (a) mol CO₂ and CH₄ per year, O₂ consumed by methanotrophs, mol CO₂ returned? (b) compare aerobic route? (c) interpret: more CO₂ which route, why methane holds carbon, process to limit emissions, where?

**Formula(s):** `bio5-f-microbial-metabolism-overall-reactions`, `bio5-f-microbial-metabolism-atp-yield`

**Calculator:** HAND CALCULATION / interpretation (no calculator)

**Step-by-step solution:**
1. Anaerobic: 2 CH₂O → CO₂ + CH₄ → 50 mol CO₂ + 50 mol CH₄/yr.
2. Methanotrophs oxidise 0.40×50 = 20 mol CH₄: CH₄ + 2O₂ → CO₂ + 2H₂O → 40 mol O₂, 20 mol CO₂.
3. CO₂ returned = 50 + 20 = 70 mol/yr (3.08 kg); CH₄ escaped = 30 mol (0.48 kg).
4. Aerobic: CH₂O + O₂ → CO₂ + H₂O → 100 mol CO₂ (4.40 kg), 100 mol O₂ (3.20 kg).
5. Interpretation: aerobic returns more CO₂ (100 vs 70); methane route holds 30 mol as CH₄ (C +4→−4, 8 e⁻ stored, stronger greenhouse gas, less ATP); methanotrophy needs O₂ → acts at oxic-anoxic interface.

**Generalized variation:** different split fraction; different detritus amount.

**Common mistakes:** methanogenesis doesn't release all carbon as CH₄ (50:50 split without external H₂); methanotrophy costs 2 O₂ per CH₄, not free.

---

### 4.4 Carbon and climate — 4 questions

#### `bio5-q-carbon-and-climate-1` — Ocean acidification factor (easy)

**What it asks:** pH 8.179 (1751) → 8.104 (1994) → 7.8 (2100). (a) factor [H⁺] risen 1751→1994, concentrations? (b) % of projected pH fall and % of final H⁺ increase occurred by 1994? (c) mol H⁺/L still to add?

**Formula(s):** `bio5-f-carbon-and-climate-ocean-acidification`

**Calculator:** `ocean-acidification-calculator` (inputs pH₁, pH₂ → ratio)

**Step-by-step solution:**
1. Ratio = 10^(8.179−8.104) = 10^0.075 = 1.19-fold.
2. [H⁺]₁₇₅₁ = 10^(−8.179) = 6.62×10⁻⁹ mol/L; [H⁺]₁₉₉₄ = 10^(−8.104) = 7.87×10⁻⁹ mol/L.
3. pH-fall share = 0.075/0.379 = 19.8%; H⁺-added share = (7.87−6.62)/(15.85−6.62) = 1.25/9.23 = 13.5%.
4. Still to add: 10^(−7.8) − 10^(−8.179) = 1.585×10⁻⁸ − 6.62×10⁻⁹ = 9.23×10⁻⁹ mol/L.

**Generalized variation:** different pH values; [H⁺] in mol/L; Δ[H⁺] mole-difference frame.

**Common mistakes:** pH is logarithmic (0.075 units = 19% rise, not 0.075%); pH-drop share ≠ H⁺-added share.

---

#### `bio5-q-carbon-and-climate-2` — DMS–cloud–albedo chain (medium)

**What it asks:** Explain DMSP → DMS → CCN → radiation budget chain; feedback signs; rising CO₂ effect on coccolithophore calcification and carbon pump.

**Formula(s):** `bio5-f-carbon-and-climate-acrylic-acid-pka`, `bio5-f-carbon-and-climate-ocean-acidification`

**Calculator:** HAND CALCULATION / mechanism chain (no calculator)

**Step-by-step solution:**
1. DMSP lyase: DMSP → DMS + acrylic acid (pKa 4.4 → acrylate at ocean pH). Volatile DMS leaves ocean.
2. DMS oxidises to sulfate aerosol → CCN over remote ocean.
3. More CCN at fixed liquid water → more/smaller droplets → higher albedo → cooling (negative feedback on warming).
4. Loop signs: DMS→CCN→brighter cloud cools (negative on T); cloud→phytoplankton→DMSP→DMS self-amplifies (positive on DMS).
5. Falling pH: CO₃²⁻→HCO₃⁻, free Ca²⁺ demand ~6.3× (0.717→4.52 µM); calcification more expensive, less CaCO₃ sinks, carbon pump weakens.

**Generalized variation:** DMS production drops → less CCN, lower albedo, warming; iron fertilisation on DMSP producers.

**Common mistakes:** reversing feedback sign; confusing CCN with cloud droplets; omitting DMS→sulfate oxidation step.

---

#### `bio5-q-carbon-and-climate-3` — Glacial rock flour interpretation (medium)

**What it asks:** GRF chlorophyll: 0.075 µg/L (Days 1-3), 0.20 (Day 4), 0.205 (Day 6); error bars. (a) fold change Day 4 and 6 vs Days 1-3 vs "about threefold"? (b) increased Day 4→6? larger/smaller than error? (c) decide direct-mineral vs microbiome? (d) domoic acid toxin, syndrome, structural features?

**Formula(s):** none directly — graph reading

**Calculator:** HAND CALCULATION / graph reading (no calculator)

**Step-by-step solution:**
1. Fold change: 0.20/0.075 = 2.67; 0.205/0.075 = 2.73 ≈ 2.7×, consistent with "about threefold" within axis-reading precision.
2. Day 4→6 rise = 0.005 µg/L (2.5%), inside ~0.10 µg/L error bars → plateaued, not distinguishable.
3. No — both hypotheses predict same chlorophyll increase; need axenic/microbiome-suppressed control.
4. Domoic acid: Pseudo-nitzschia neurotoxin; amnesic shellfish poisoning in humans; skeletal structure with three carboxylic acid groups, branched conjugated dienoic chain, five-membered N-H ring.

**Generalized variation:** different fold-change threshold; different error-bar size; domoic acid mechanism.

**Common mistakes:** claiming significance for changes inside error bars; overclaiming causality from correlation.

---

#### `bio5-q-carbon-and-climate-4` — Methanisation stoichiometry (hard)

**What it asks:** Electrolyser 1750 mol H₂/h, reactor 320 mol CO₂/h. (a) balanced equation, electron counts, H₂:CO₂ ratio? (b) limiting reactant, CH₄ and H₂O output, CH₄ mass/yr at 8000 h? (c) electrolyser H₂ and O₂, H₂ leftover? (d) mol e⁻/h, electron acceptor? (e) mass balance close? (f) fraction of H₂ energy in CH₄?

**Formula(s):** `bio5-f-carbon-and-climate-methanisation-stoichiometry`

**Calculator:** `methanisation-stoichiometry-calculator` (inputs n_CO₂ = 320 → n_H₂=1280, n_CH₄=320, n_H₂O=640 mol/h)

**Step-by-step solution:**
1. C: +4 (CO₂) → −4 (CH₄), accepts 8 e⁻. Each H₂ donates 2 e⁻ → 4 H₂ per CO₂. Equation: CO₂ + 4H₂ → CH₄ + 2H₂O.
2. H₂ needed for 320 mol CO₂ = 1280 mol/h < 1750 supplied → CO₂ limiting.
3. n_CH₄ = 320 mol/h = 5.13 kg/h; n_H₂O = 640 mol/h = 11.53 kg/h; CH₄/yr = 320×8000×16.04 g = 41.1 t/yr.
4. Electrolyser: O₂ = 1750/2 = 875 mol/h = 28.0 kg/h; H₂ leftover = 1750 − 1280 = 470 mol/h.
5. n_e⁻ = 2×1280 = 2560 mol/h = 8×320 = 2560 mol/h. Acceptor = CO₂ carbon (anaerobic).
6. Mass balance: m_in = 320×44.01 + 1280×2.016 = 16663.7 g/h; m_out = 320×16.04 + 640×18.02 = 16665.6 g/h (0.01% gap — closes).
7. Energy: E_CH₄ = 320×802 = 256.6 MJ/h; E_H₂(used) = 1280×240 = 307.2 MJ/h; η = 83.5%. Counting all H₂ made: 61.1%.

**Generalized variation:** H₂ limiting instead; different CO₂ feed; CO₂ conversion fraction.

**Common mistakes:** factor 4 (H₂:CO₂); mixing CH₄/H₂O stoichiometry; O₂ produced not consumed; only consumed H₂ enters reactor.

---

### 4.5 Microbial planet — 4 questions

#### `bio5-q-microbial-planet-1` — Early Earth / microbial ubiquity (easy)

**What it asks:** (a) how do all other life forms depend on microorganisms? (b) early atmosphere, carbon/energy/electron sources of first cells? (c) cyanobacteria appearance, why eukaryotes/plants/animals only after?

**Formula(s):** none — conceptual recall

**Calculator:** HAND CALCULATION / conceptual (no calculator)

**Step-by-step solution:**
1. Microbes run global material/energy cycles, soil fertility, support plant/human health, hold largest gene pool; other life depends on and inherits their chemistry.
2. Atmosphere anoxic (N₂, CO₂, CH₄, no O₂). First cells chemolithoautotrophs: carbon from CO₂, energy/electrons from H₂, H₂S, Fe²⁺ or light without water splitting. >20 terminal electron acceptors.
3. Cyanobacteria split water, released O₂, oxygenated atmosphere to 20%; only then aerobic metabolism, eukaryotes, algae, plants, animals.

**Generalized variation:** three extreme environments; why O₂ toxic to early anaerobes; one ecosystem service per category.

**Common mistakes:** "life began only after oxygen"; Earth microbial-only ~3.8 Gyr; CO₂ as carbon source, H₂/H₂S/Fe²⁺/light as energy.

---

#### `bio5-q-microbial-planet-2` — Shannon diversity calculation (medium)

**What it asks:** Mat P (4000, 600, 400 of 5000) and Mat Q (2000, 1800, 1200 of 5000). (a) H each? (b) E each? (c) which more diverse, richness alone?

**Formula(s):** `bio5-f-microbial-planet-shannon-diversity`

**Calculator:** `shannon-diversity-calculator` (inputs p₁…p₃ → H)

**Step-by-step solution:**
1. Proportions: P p = (0.80, 0.12, 0.08); Q p = (0.40, 0.36, 0.24).
2. H_P = −(0.80 ln 0.80 + 0.12 ln 0.12 + 0.08 ln 0.08) = 0.635. H_Q = −(0.40 ln 0.40 + 0.36 ln 0.36 + 0.24 ln 0.24) = 1.077.
3. H_max = ln 3 = 1.0986. E_P = 0.635/1.0986 = 0.578. E_Q = 1.077/1.0986 = 0.980.
4. Mat Q more diverse and more even. Same richness S=3 and total N=5000, yet H differs → richness alone is not diversity.

**Generalized variation:** four/five taxa; evenness only; robustness to species loss.

**Common mistakes:** log₁₀ instead of ln; counts not proportions; comparing H across different S without evenness.

---

#### `bio5-q-microbial-planet-3` — Binary fission doublings (medium)

**What it asks:** Doubling time 20 min, 240 min run, inoculum 5.0×10⁴. (a) doublings and cells at harvest? (b) from one cell, doublings to 10⁹, whole doublings to exceed, time at 20 min? (c) 10× smaller inoculum, doublings to same harvest, how much longer? (d) 10⁹ cells after 5 further doublings (100 min), inoculum size?

**Formula(s):** `bio5-f-microbial-planet-binary-fission-doublings`

**Calculator:** `calc-batch-growth` (N₀, N → n) or HAND CALCULATION

**Step-by-step solution:**
1. n = 240/20 = 12 doublings. N = 5.0×10⁴ × 2¹² = 2.048×10⁸ cells.
2. n = log₂(10⁹) = 29.9 → 30 whole doublings (2²⁹ = 5.37×10⁸ < 10⁹; 2³⁰ = 1.074×10⁹ > 10⁹). t = 30×20 min = 600 min = 10 h.
3. n = log₂(2.048×10⁸/5.0×10³) = log₂(40960) = 15.32 → 16 whole doublings. Δt = (16−12)×20 = 80 min longer.
4. N₀ = 10⁹ × 2^(−5) = 3.125×10⁷ cells.

**Generalized variation:** n for 1000× fold change; g from t and n; final N from n and N₀.

**Common mistakes:** log₁₀(10⁹) = 9 counts decades not generations; n = log₂(10⁹) = 29.9 ≈ 30; smaller inoculum adds generations, doesn't slow rate.

---

#### `bio5-q-microbial-planet-4` — Plate count anomaly + Chao1 (hard)

**What it asks:** Plate 4.0×10⁴ CFU/mL, microscopy 2.4×10⁶ cells/mL. (a) underestimate factor, inside 10-100 band?, culturable fraction? (b) amplicon 470 taxa, 210 singletons, 70 doubletons — Chao1, fraction missed? (c) why ×60 can't convert relative abundances to absolute? (d) two digester consequences?

**Formula(s):** `bio5-f-microbial-planet-chao1-richness`, `bio5-f-omics-and-microbiomes-plate-count-anomaly`

**Calculator:** HAND CALCULATION (no calculator)

**Step-by-step solution:**
1. F = 2.4×10⁶/4.0×10⁴ = 60 fold (inside 10-100 band). Culturable = 1/60 = 1.7%.
2. S_Chao1 = 470 + 210²/(2×70) = 470 + 44100/140 = 470 + 315 = 785 taxa. Missed = 315/785 = 40.1%.
3. Sequencing gives proportions not absolute counts; 60-fold belongs to culturable subset under one condition; plate over-represents fast generalists, misses anaerobes; absolute counts need calibration (spike-in, flow cytometry, qPCR).
4. Plate says nothing about strictly anaerobic methanogens (die in O₂ on aerobic agar) → assess with DNA-based/anaerobic methods; cultured subset over-represents fast generalists → colony counts/composition biased → process control on them rests on non-representative population.

**Generalized variation:** f₂ = 0 → bias-corrected Chao1; different F; culturable fraction.

**Common mistakes:** plate count not merely 10-100× off but also biases composition; f₁, f₂ count taxa not reads; factor 2 kept.

---

### 4.6 Omics and microbiomes — 4 questions

#### `bio5-q-omics-and-microbiomes-1` — Average gene length (easy)

**What it asks:** 6 MAGs, combined 2.7×10⁷ bp, 24,000 genes. (a) mean gene length? (b) vs one 5×10⁶ bp genome — how many times larger, inside 1.0-1.25 kbp band?

**Formula(s):** `bio5-f-omics-and-microbiomes-average-gene-length`

**Calculator:** `average-gene-length-calculator` (inputs L_genome=2.7e7, n_genes=24000 → L̄_gene=1125 bp)

**Step-by-step solution:**
1. L̄_gene = L_total/n_genes = 2.7×10⁷/24000 = 1125 bp = 1.13 kbp.
2. Community/genome ratio = 2.7×10⁷/5×10⁶ = 5.4× larger.
3. Band: 5×10⁶/5000 = 1000 bp to 5×10⁶/4000 = 1250 bp. 1125 inside.

**Generalized variation:** different MAG count/length; community vs single-genome ratio; genes per Mbp (24000/27 = 889).

**Common mistakes:** dividing community total by single-genome gene count (4000-5000); bp vs kbp units.

---

#### `bio5-q-omics-and-microbiomes-2` — Plate count anomaly (medium)

**What it asks:** Diluted 10⁻⁴, 0.50 mL spread → 192 colonies. DAPI undiluted 3.84×10⁸ cells/mL. (a) CFU/mL undiluted? (b) F and % culturable? (c) cells/mL missed, CFU/mL if 10-fold anomaly?

**Formula(s):** `bio5-f-omics-and-microbiomes-plate-count-anomaly`

**Calculator:** HAND CALCULATION (no calculator)

**Step-by-step solution:**
1. C_dil = 192/0.50 = 384 CFU/mL. C_orig = 384 × 10⁴ = 3.84×10⁶ CFU/mL.
2. F = 3.84×10⁸/3.84×10⁶ = 100-fold. Culturable = 1/100 = 1%.
3. Missed = 3.84×10⁸ − 3.84×10⁶ = 3.80×10⁸ cells/mL. 10-fold → 3.84×10⁸/10 = 3.84×10⁷ CFU/mL.

**Generalized variation:** different F (10×, 60×, 100×); missed cells as %; why anaerobes under-represented.

**Common mistakes:** 10⁻⁴ dilution must be undone before comparing; "10 or 100 fold" is factor not percentage.

---

#### `bio5-q-omics-and-microbiomes-3` — Number of doublings (medium)

**What it asks:** One cell → visible at ~10⁹ cells/mL. (a) doublings? (b) vibrio g=15 min, Pelagibacter g=30 h — time each to 10⁹? (c) how many times longer Pelagibacter, reach 10⁹ in 48 h?

**Formula(s):** `bio5-f-omics-and-microbiomes-number-of-doublings`

**Calculator:** `calc-batch-growth` (N₀, N → n) or HAND CALCULATION

**Step-by-step solution:**
1. n = log₂(10⁹/1) = 29.9 ≈ 30 doublings.
2. Vibrio: t = 29.9 × 15 min = 449 min = 7.48 h. Pelagibacter: t = 29.9 × 30 h = 897 h = 37.4 days.
3. Ratio = 897/7.48 = 120× longer. 897 h > 48 h → cannot reach in 48 h.

**Generalized variation:** n for fold change; g from t and n; N from n and N₀.

**Common mistakes:** log₁₀ gives 9 not 29.9; t = n·g needs same units.

---

#### `bio5-q-omics-and-microbiomes-4` — Omics comparison (hard)

**What it asks:** C. difficile patient: shotgun metagenomics 2.6×10⁹ bp → 380 MAGs (one with butyrate pathway), 16S shows Escherichia 0.4%. Metatranscriptomics: no butyrate transcripts. Metabolomics: 5 µM butyrate vs 100 µM healthy. Plating 100× below DAPI. (a) which result shows genes present, which shows working? (b) conclude what? (c) mechanism metagenomics counts cells agar misses? (d) FMT four steps and two routes?

**Formula(s):** none — conceptual comparison

**Calculator:** HAND CALCULATION / conceptual (no calculator)

**Step-by-step solution:**
1. Metagenomics/MAG binning shows genes present; metatranscriptomics + metabolomics show whether working.
2. Conclude: pathway genes and Escherichia present; little butyrate made (5 vs 100 µM, no transcripts). Cannot conclude pathway expressed/active from metagenome alone (DNA from dormant/dead cells).
3. All DNA extracted and sequenced without culturing; reads → contigs → binning (coverage, tetranucleotide, marker genes) → MAGs; ~99% of cells agar misses still counted; plate is biased sample.
4. FMT: donor stool → processing → pills/liquid → delivery; routes: nasal/duodenal tube, colonoscopy (both end in colon). Metagenomics monitors engraftment, tracks changes, identifies key species.

**Generalized variation:** which omics layer answers "who" vs "what doing"; MAG advantage over reference genomes; FMT indication and routes.

**Common mistakes:** DNA presence ≠ activity; MAG is consensus not isolated cell; name which omics layer answers which question.

---

## 5. Calculator Coverage Matrix

### 5.1 Calculator → topic → variables → practice questions

| Calculator ID | Name | Topics covered | Variables solved | Practice questions covered |
|---|---|---|---|---|
| `calc-batch-growth` | Batch culture exponential growth | Growth kinetics | μ, g, N₀, N, t, doublings | q-growth-kinetics-1, -2, -3; q-omics-and-microbiomes-3 (doublings route); q-microbial-planet-3 |
| `calc-molecular-clock` | Molecular clock divergence time | Microbial taxonomy | d, t, r | q-microbial-taxonomy-1, -2 |
| `sab-association-calculator` | Woese–Fox S_AB association | Microbial taxonomy | S_AB per pair | q-microbial-taxonomy-3; q-applications-and-hazards-1 |
| `redox-free-energy-calculator` | Redox free energy | Microbial metabolism | ΔG°′, ΔE°′, n | q-microbial-metabolism-2 |
| `mutation-supply-calculator` | Mutation supply | Evolution and gene transfer | M = N·μ | q-evolution-and-gene-transfer-1 |
| `selection-on-resistance-calculator` | Selection on resistance | Evolution and gene transfer | odds_t | q-evolution-and-gene-transfer-2 |
| `antibiotics-log-reduction-calculator` | Antibiotic log reduction | Antibiotics and resistance | R = log₁₀(N₀/N_t) | q-antibiotics-and-resistance-1 |
| `resistance-lag-calculator` | Resistance lag time | Antibiotics and resistance | lag generations | (none — GAP, see 5.3) |
| `biofilms-diffusion-time-calculator` | Biofilm diffusion time | Biofilms | t ∼ L²/D | q-biofilms-1, -3 |
| `biofilms-log-reduction-calculator` | Biofilm log reduction | Biofilms | R, % killed | q-biofilms-2, -3 |
| `ocean-acidification-calculator` | Ocean acidification H⁺ factor | Carbon and climate | [H⁺]₂/[H⁺]₁ = 10^(pH₁−pH₂) | q-carbon-and-climate-1; q-applications-and-hazards-2 |
| `methanisation-stoichiometry-calculator` | Methanisation CO₂+4H₂ | Carbon and climate | n_CH₄, n_H₂O, n_H₂ needed | q-carbon-and-climate-4; q-applications-and-hazards-3 |
| `average-gene-length-calculator` | Average gene length | Omics and microbiomes | L̄_gene = L_genome/n_genes | q-omics-and-microbiomes-1 |
| `shannon-diversity-calculator` | Shannon diversity | Microbial planet | H, E | q-microbial-planet-2 |

Total: 14 calculators, 12 covered by at least one practice question; 2 with no direct practice-question mapping (`resistance-lag-calculator` — numerical gap; `sab-association-calculator` — pairwise only, full matrix not computed by the tool).

### 5.2 Practice question → calculator / HAND CALCULATION (verification column)

| Practice question | Calculator used | Verification (ID matches source? real ID?) |
|---|---|---|
| `bio5-q-growth-kinetics-1` | `calc-batch-growth` | ✓ real calculator ID; inputs g=0.5833 h, N₀=1.5e6, N=3.0e8 → t=4.46 h |
| `bio5-q-growth-kinetics-2` | `calc-batch-growth` | ✓ real; two-point μ then g |
| `bio5-q-growth-kinetics-3` | `calc-batch-growth` | ✓ real; rearranged for N₀ |
| `bio5-q-microbial-taxonomy-1` | `calc-molecular-clock` | ✓ real; D=37, L=1480 → d=0.025 |
| `bio5-q-microbial-taxonomy-2` | `calc-molecular-clock` | ✓ real; D=36, L=1200, r=1.2e-9 → t=12.5 Myr; recalibrated r=1.25e-9 |
| `bio5-q-microbial-taxonomy-3` | `sab-association-calculator` | ✓ real; pairwise S_AB only — full matrix + ranking by hand (GAP: matrix) |
| `bio5-q-microbial-metabolism-2` | `redox-free-energy-calculator` | ✓ real; n=2, ΔE=1.18 V → ΔG=−227.7 kJ/mol |
| `bio5-q-evolution-and-gene-transfer-1` | `mutation-supply-calculator` | ✓ real; N=1e9, μ=1e-9 → M=1 |
| `bio5-q-evolution-and-gene-transfer-2` | `selection-on-resistance-calculator` | ✓ real; odds₀=1e-6, s=0.05, t=20 → odds=2.72e-6 |
| `bio5-q-antibiotics-and-resistance-1` | `antibiotics-log-reduction-calculator` | ✓ real; N₀=1e6, N=1e2 → R=4 |
| `bio5-q-biofilms-1` | `biofilms-diffusion-time-calculator` | ✓ real; L=1e-4 m, D=1e-9 → t=10 s |
| `bio5-q-biofilms-2` | `biofilms-log-reduction-calculator` | ✓ real; N₀=1e8, N=1e4 → R=4 |
| `bio5-q-biofilms-3` | `biofilms-diffusion-time-calculator` + `biofilms-log-reduction-calculator` | ✓ real; two calculators chained |
| `bio5-q-carbon-and-climate-1` | `ocean-acidification-calculator` | ✓ real; pH 8.179→8.104 → 1.19× |
| `bio5-q-carbon-and-climate-4` | `methanisation-stoichiometry-calculator` | ✓ real; CO₂=320 mol/h limiting → CH₄=320 mol/h |
| `bio5-q-omics-and-microbiomes-1` | `average-gene-length-calculator` | ✓ real; 2.7e7/24000 = 1125 bp |
| `bio5-q-omics-and-microbiomes-2` | HAND CALCULATION | ✓ plate-count formula F=N_total/N_colonies — no dedicated calculator input for dilution |
| `bio5-q-omics-and-microbiomes-3` | `calc-batch-growth` / HAND CALCULATION | ✓ n=log₂(10⁹)=29.9 |
| `bio5-q-microbial-planet-2` | `shannon-diversity-calculator` | ✓ real; P: H=0.635, E=0.578; Q: H=1.077, E=0.980 |
| `bio5-q-microbial-planet-3` | `calc-batch-growth` / HAND CALCULATION | ✓ n=12, N=2.048e8; n=30, t=600 min |
| `bio5-q-microbial-planet-4` | HAND CALCULATION | ✓ F=60, Chao1=785 |
| Remaining 18 questions | HAND CALCULATION / conceptual | ✓ classification, mechanism, figure, design, recall questions — no numeric calculator applies |

### 5.3 Coverage notes

- **12 of 14 calculators** appear in at least one practice question; the two not directly mapped are `resistance-lag-calculator` (resistance-lag numerical gap — see Section 6) and `sab-association-calculator` (pairwise S_AB only; full matrix and ranking must be done by hand — see Section 6).
- **Dilution/plate-count**: no calculator accepts dilution factor; `F = N_total/N_colonies` is always HAND CALCULATION with dilution undone first.
- **Molecular clock single-lineage form** `t = d/r` (rearrangement) used conceptually in q-microbial-taxonomy-2 part (b); calculator solves `t = d/(2r)`.
- **Gap practice questions** (classification, mechanisms, figures, design proposals, name-recall-define) legitimately have no calculator — marked HAND CALCULATION / conceptual in Section 4.


---

## 6. Calculator Gap Analysis

Four notable gaps identified across the 14 calculators and 39 practice questions:

### 6.1 sab-association — full matrix gap

**The gap:** `sab-association-calculator` computes one pairwise `S_AB = Σ N_ij·N′_ij` per call. Practice question `bio5-q-microbial-taxonomy-3` asks for a **four-organism matrix** (6 pairwise values), a **chance baseline per pair**, a **ratio ranking**, and a **"how many more coincidences" threshold** — none of which the single-pair tool produces.

**Impact on exam:** A matrix question requires 6 separate calculator calls plus hand-computed baselines `S_chance = Σ(N′)²` and ratios. The tool does not rank, does not store prior pairs, and does not output "× chance".

**Workaround:** Compute each pair in the calculator, record S_AB, then by hand: baseline, ratio, rank, threshold. In q-microbial-taxonomy-3: S_B1B2=1208 (base 464, ratio 2.60), S_AE=203 (base 149, ratio 1.36), S_B1A=115 (base 149, ratio 0.77), S_B1E=60 (base 106, ratio 0.57) — ranking and grouping all hand-derived.

**Fix candidate:** extend the calculator to accept multiple pairs and return S_AB, S_chance, and ratio in one table.

---

### 6.2 resistance-lag — numerical gap

**The gap:** `resistance-lag-calculator` exists in the registrations but **no practice question maps to it**, and no Section 4 entry uses it. The resistance–lag numerical (how many generations until a resistant subpopulation becomes detectable under selection) is a standard exam type: given initial resistant frequency, selection coefficient, detection threshold, find generations to reach it.

**Impact on exam:** Students must derive `odds_t = odds₀·e^(s·t)` and invert for `t = ln(odds_t/odds₀)/s` by hand, or adapt `selection-on-resistance-calculator` iteratively (try t values until odds cross threshold).

**Example (hand):** odds₀ = 10⁻⁸, s = 0.69/gen, detection at frequency 0.5 (odds = 1). `t = ln(1/10⁻⁸)/0.69 = 18.42/0.69 ≈ 27 generations`.

**Fix candidate:** add an inverse "generations to threshold" mode to `resistance-lag-calculator`, or add a practice question `bio5-q-evolution-and-gene-transfer-5` using it.

---

### 6.3 plate-count anomaly — dilution handling gap

**The gap:** No calculator accepts a dilution factor. The formula `F = N_total/N_colonies` is simple, but every plate-count practice question (`bio5-q-omics-and-microbiomes-2`, `bio5-q-microbial-planet-4`) requires **undoing the dilution first** (`C_orig = C_dil × dilution⁻¹`) before comparing to microscopy/DAPI counts. A student who forgets the dilution is off by exactly the dilution factor (10⁴ in q-omics-2 → F off by 10⁴).

**Impact on exam:** This is the single most common plate-count error. No calculator step catches it because the tool takes raw counts.

**Workaround:** always compute undiluted CFU/mL first: `(colonies / volume mL) × dilution⁻¹`, then `F = N_microscopy / N_CFU_undiluted`.

**Fix candidate:** add optional dilution and volume inputs to a plate-count calculator so it outputs undiluted CFU/mL and F directly.

---

### 6.4 MIC corrosion — conceptual gap (no calculator exists)

**The gap:** "MIC corrosion" (microbially influenced corrosion) appears in the module's application context (corrosion by sulfate-reducing bacteria, iron oxidisers) but **no calculator registration covers it** and no practice question is built around a numerical corrosion calculation. The exam may ask for mechanism (SRB: SO₄²⁻ → H₂S, H₂S corrodes steel; MIC = microbiologically influenced corrosion, not minimum inhibitory concentration — same acronym, different field) but there is no numeric tool.

**Impact on exam:** A name/recall/define question on MIC is answerable from theory only; no formula ID, no calculator, no practice question. Students may confuse MIC (minimum inhibitory concentration) with MIC (microbially influenced corrosion).

**Workaround:** treat as HAND CALCULATION / conceptual: know the acronym disambiguation, the SRB reaction `SO₄²⁻ + 4H₂ → H₂S + 4H₂O` (or `4H₂ + SO₄²⁻ → HS⁻ + OH⁻ + 3H₂O`), and that corrosion current/electron flow is the quantitative handle (no module calculator).

**Fix candidate:** add `mic-corrosion-calculator` (corrosion rate from current density `v = I·M/(n·F·ρ·A)`) or a practice question on SRB stoichiometry.

---

### 6.5 Summary of gap severity

| Gap | Calculator affected | Practice questions affected | Severity | Primary workaround |
|---|---|---|---|---|
| sab-association full matrix | `sab-association-calculator` | q-taxonomy-3, q-applications-1 | Medium | 6 pairwise calls + hand baselines/ratios |
| resistance-lag numerical | `resistance-lag-calculator` | none | Medium | invert selection equation by hand |
| plate-count dilution | (none) | q-omics-2, q-planet-4 | High | undo dilution before F |
| MIC corrosion | (none) | none | Low | conceptual only, acronym disambiguation |


---

## 7. Worked Problem Workflows A–E

Five end-to-end exam-problem workflows, one per question type. Each shows the question shape, the formulas/calculators in order, the decision tree, and the generalized pattern you can reuse on any same-type question.

---

### Workflow A — Growth numerical (Question type: Numerical calculation)

**Question shape:** "Culture X, generation time g, inoculum N₀ at t₀. Find (a) μ, (b) time to reach target N, (c) density at time t. Watch units: g may be in minutes, target may be 10⁹ not 10⁸."

**Formulas:** `bio5-f-growth-kinetics-generation-time` (μ = 0.693/g), `bio5-f-growth-kinetics-exponential-growth` (N = N₀·e^(μ(t−t₀)), log₁₀ form)

**Calculator:** `calc-batch-growth`

**Decision tree & steps:**
1. **Unit check first.** Is g in minutes? Convert to hours (÷60). Is the target density 10⁸ or 10⁹? Read exactly.
2. **μ from g:** μ = 0.693/g (g in hours → μ in h⁻¹). Sanity: fast grower g=20 min → μ ≈ 2.08 h⁻¹; slow g=30 h → μ ≈ 0.023 h⁻¹.
3. **Time to target:** t = t₀ + ln(N_target/N₀)/μ. Alternatively by doublings: n = log₂(N_target/N₀), t = t₀ + n·g.
4. **Density at time t:** N = N₀·e^(μ(t−t₀)). Base-10 cross-check: log₁₀N = log₁₀N₀ + μ(t−t₀)/2.303 — multiply μt by 2.303 going to base-10, never divide.
5. **Phase sanity:** Is the computed t still in exponential phase? If the question places t in stationary/death, the exponential equation no longer applies (μ → 0 or < 0).

**Example (from q-growth-kinetics-1):** g = 35 min = 0.5833 h; μ = 1.188 h⁻¹; t to 3.0×10⁸ from 1.5×10⁶ = ln(200)/1.188 = 4.46 h; N at 2.5 h = 2.9×10⁷ cells/mL.

**Generalized pattern:** any "reach target / density at time / inoculum needed" growth problem follows steps 1–4; rearrange the equation for whichever variable is missing.

**Common traps:** g in minutes not hours (60× error); target 10⁸ vs 10⁹; dividing by 2.303 instead of multiplying; applying exponential equation past the knick point.

---

### Workflow B — Explain mechanism with named process (Question type: Explain mechanism)

**Question shape:** "Describe process P. Name the electron donor, carbon source, energy source, terminal electron acceptor. Write the balanced reaction. Explain why it matters (e.g., oxygenation, methane hold, carbon pump)."

**Formulas:** `bio5-f-microbial-metabolism-overall-reactions` (photosynthesis, fermentation, aerobic respiration, methanogenesis), `bio5-f-microbial-metabolism-redox-free-energy` (ΔG°′ = −nFΔE°′), `bio5-f-microbial-metabolism-atp-yield` (N_ATP = N_SLP + a·N_NADH + b·N_FADH₂)

**Calculator:** `redox-free-energy-calculator` (only if potentials are given)

**Decision tree & steps:**
1. **Classify by axes.** Energy: phototroph (light) vs chemotroph (chemical). Carbon: autotroph (CO₂) vs heterotroph (organic). Name the combo (photoautotroph, chemoheterotroph, etc.).
2. **Identify donor/acceptor/carbon.** Example: methanogenesis — donor H₂, acceptor CO₂, carbon from CO₂. Aerobic respiration — donor glucose/organic, acceptor O₂.
3. **Write balanced reaction.** Use the overall-reactions formula; check atom balance (C, H, O) and electron balance (24 e⁻ per glucose aerobically; 8 e⁻ per CO₂→CH₄).
4. **Energy yield if asked.** ΔE°′ = E_acceptor − E_donor; ΔG°′ = −nFΔE°′ (n from balanced half-reactions; H₂ → 2 e⁻, CO₂→CH₄ → 8 e⁻). Convert J→kJ (÷1000).
5. **ATP if asked.** N_ATP = N_SLP + a·N_NADH + b·N_FADH₂; fermentation = N_SLP only (2 ATP); aerobic ≈ 30–32 ATP.
6. **Significance.** Example: cyanobacterial oxygenation → aerobes/eukaryotes; methanogenesis holds carbon as CH₄ (not CO₂), greenhouse effect; methanotrophy at oxic–anoxic interface consumes CH₄ + 2O₂.

**Example (from q-metabolism-2):** H₂ donor E = −0.41 V; Fe³⁺ acceptor E = +0.77 V; n = 2; ΔE = 1.18 V; ΔG = −227.7 kJ/mol. S⁰ acceptor ΔE = 0.14 V; ΔG = −27.0 kJ/mol → Fe³⁺ preferred (8.4× energy).

**Generalized pattern:** any "describe the process" answer = axes classification + donor/acceptor/carbon + balanced reaction + energy + significance.

**Common traps:** donor−acceptor sign order; J vs kJ; n = 2 for H₂ but 8 for CO₂→CH₄; fermentation ≠ anaerobic respiration (no external acceptor); "prokaryote ≠ primitive".

---

### Workflow C — Read figure/spectrum, argue both sides (Question type: Read figure/spectrum)

**Question shape:** "Figure shows X over time with error bars. (a) fold change? (b) significant? (c) decide hypothesis A vs B? (d) toxin/structure/disease if relevant."

**Formulas:** none numerical (fold change by hand); `bio5-f-omics-and-microbiomes-plate-count-anomaly` only if CFU vs microscopy given

**Calculator:** none — HAND CALCULATION / graph reading

**Decision tree & steps:**
1. **Read axes and units.** Log vs linear scale? Error bars = what (SD, SE, 95% CI)?
2. **Compute fold change.** later/earlier; compare to any claimed factor ("about threefold" → within reading precision).
3. **Significance.** Is the difference larger than the error bars? A 0.005 µg/L rise inside ±0.10 error bars is NOT significant.
4. **Hypothesis test.** If both hypotheses predict the same observation, the observation cannot decide between them — name the missing control (axenic vs microbiome-suppressed).
5. **Toxin/disease if asked.** Name toxin, syndrome, structural features (domoic acid: three carboxyls, conjugated dienoic chain, N-H ring; amnesic shellfish poisoning).

**Example (from q-carbon-3):** chlorophyll 0.075 → 0.20 = 2.67× (≈ threefold within precision); Day 4→6 rise 0.005 inside error bars → plateaued; direct-mineral vs microbiome not decidable from chlorophyll alone; domoic acid / ASP / three carboxyls + dienoic chain + N-H ring.

**Generalized pattern:** fold change → error-bar comparison → causal limits → named entity if domain-specific.

**Common traps:** claiming significance for changes inside error bars; overclaiming causality from correlation; log-axis misreading (fold change, not difference).

---

### Workflow D — Propose process/design/application (Question type: Propose process/design)

**Question shape:** "Design/propose a process to achieve X. Give balanced reaction, limiting reactant, outputs, mass balance, where to locate, what limits performance."

**Formulas:** `bio5-f-carbon-and-climate-methanisation-stoichiometry` (CO₂ + 4H₂ → CH₄ + 2H₂O); `bio5-f-biofilms-diffusion-time-calculator` (if biofilm reactor); `bio5-f-biofilms-log-reduction-calculator` (if disinfection target)

**Calculator:** `methanisation-stoichiometry-calculator`; `biofilms-diffusion-time-calculator`; `biofilms-log-reduction-calculator`

**Decision tree & steps:**
1. **Write balanced reaction.** Check electron balance (C +4 → −4 = 8 e⁻; 4 H₂ donate 8 e⁻; H₂:CO₂ = 4:1).
2. **Identify limiting reactant.** Compare required H₂ (4 × CO₂) to available H₂; the shortfall sets throughput.
3. **Compute outputs.** CH₄ = CO₂ consumed; H₂O = 2 × CH₄; leftover = excess reactant − consumed.
4. **Electron balance.** mol e⁻/h = 8 × mol CH₄/h = 2 × mol H₂ consumed/h — both must agree.
5. **Mass balance.** mass in = mass out (within rounding); if not, find the arithmetic error.
6. **Location/limits.** CO₂ point source near H₂ supply (electrolyser); limits: H₂ availability, CO₂ purity, mass transfer, reactor kinetics, energy efficiency (CH₄ HHV vs H₂ input).

**Example (from q-applications-3):** CO₂ 500 mol/h, H₂ 1500 mol/h → H₂ limiting (need 2000). CH₄ = 375 mol/h = 6.02 kg/h; H₂O = 750 mol/h; CO₂ leftover = 125 mol/h; e⁻ = 3000 mol/h; mass balances at 19528 vs 19530 g/h. Locate at biogas/cement/steel near electrolyser.

**Generalized pattern:** any "design the reactor/process" = balanced reaction → limiting reactant → outputs → electrons → mass balance → siting/limits.

**Common traps:** H₂:CO₂ = 1:4 inverted; counting all feed when one reactant limits; forgetting leftover; O₂ from electrolyser not consumed in reactor.

---

### Workflow E — Name / recall / define (Question type: Name-recall-define)

**Question shape:** "Name the three HGT routes and which needs contact. Define S_AB. What is the great plate count anomaly? Why is rRNA a molecular clock? What are the three lines of descent?"

**Formulas:** `bio5-f-microbial-taxonomy-sab-association`, `bio5-f-microbial-taxonomy-molecular-clock`, `bio5-f-microbial-planet-binary-fission-doublings`, `bio5-f-omics-and-microbiomes-plate-count-anomaly` (definitions only — recall, not compute)

**Calculator:** none — pure recall

**Decision tree & steps:**
1. **Parse what is being named.** Count of items? (three routes, three lines, four mechanisms.) Names exactly as in module (transformation/transduction/conjugation; Bacteria/Archaea/Eukarya).
2. **Define precisely.** S_AB = ΣN_ij·N′_ij — similarity, not distance, not date. Plate anomaly F = N_total/N_colonies — typically 10–100×, culturable = 1/F.
3. **Distinguish near-synonyms.** MIC (minimum inhibitory concentration) vs MIC (microbially influenced corrosion). Aerobic respiration vs fermentation (external acceptor present/absent). rRNA clock: d = 2rt — both lineages change.
4. **Give one example per item.** HGT: transformation (S. pneumoniae), transduction (S. aureus phage), conjugation (E. coli R plasmid).
5. **Watch "why" sub-parts.** rRNA is universal + constrained + variable + long. Three lines of descent = Woese-Fox from rRNA S_AB matrix.

**Example:** Three HGT routes — transformation (naked DNA, competence), transduction (phage), conjugation (pilus, contact). Conjugation needs contact; plasmids move by conjugation; any gene incl. resistance moves best by conjugation (R plasmids).

**Generalized pattern:** name → define → distinguish → example → why.

**Common traps:** "prokaryotes are primitive"; branch length = time; S_AB as a date; DNA presence ≠ activity; plate count = census of community.


---

## 8. Quick Reference Tables

### 8.1 All 14 calculators at a glance

| Calculator ID | Name | Topic | Key equation | Inputs → Output |
|---|---|---|---|---|
| `calc-batch-growth` | Batch culture exponential growth | Growth kinetics | μ = 0.693/g; N = N₀e^(μ(t−t₀)) | g, N₀, N, t → μ, time, density |
| `calc-molecular-clock` | Molecular clock divergence time | Microbial taxonomy | t = d/(2r) | D, L → d; d, r → t |
| `sab-association-calculator` | Woese–Fox S_AB association | Microbial taxonomy | S_AB = ΣN_ij·N′_ij | fragment pairs → S_AB (pairwise only) |
| `redox-free-energy-calculator` | Redox free energy | Microbial metabolism | ΔG°′ = −nFΔE°′ | n, E_donor, E_acceptor → ΔG°′ |
| `mutation-supply-calculator` | Mutation supply | Evolution and gene transfer | M = N·μ | N, μ → M |
| `selection-on-resistance-calculator` | Selection on resistance | Evolution and gene transfer | odds_t = odds₀·e^(s·t) | odds₀, s, t → odds_t |
| `antibiotics-log-reduction-calculator` | Antibiotic log reduction | Antibiotics and resistance | R = log₁₀(N₀/N_t) | N₀, N_t → R |
| `resistance-lag-calculator` | Resistance lag time | Antibiotics and resistance | lag generations | — (gap, §6.2) |
| `biofilms-diffusion-time-calculator` | Biofilm diffusion time | Biofilms | t ∼ L²/D | L, D → t |
| `biofilms-log-reduction-calculator` | Biofilm log reduction | Biofilms | R = log₁₀(N₀/N_t) | N₀, N_t → R |
| `ocean-acidification-calculator` | Ocean acidification H⁺ factor | Carbon and climate | [H⁺]₂/[H⁺]₁ = 10^(pH₁−pH₂) | pH₁, pH₂ → ratio |
| `methanisation-stoichiometry-calculator` | Methanisation CO₂+4H₂ | Carbon and climate | CO₂ + 4H₂ → CH₄ + 2H₂O | n_CO₂ → n_H₂, n_CH₄, n_H₂O |
| `average-gene-length-calculator` | Average gene length | Omics and microbiomes | L̄_gene = L_genome/n_genes | L_genome, n_genes → L̄_gene |
| `shannon-diversity-calculator` | Shannon diversity | Microbial planet | H = −Σp_i ln p_i | p₁…p_S → H, E |

### 8.2 All formula IDs by topic (verify before citing)

| Topic | Formula IDs |
|---|---|
| Growth kinetics | bio5-f-growth-kinetics-generation-time, bio5-f-growth-kinetics-exponential-growth, bio5-f-growth-kinetics-two-point-growth-rate |
| Microbial taxonomy | bio5-f-microbial-taxonomy-sequence-divergence, bio5-f-microbial-taxonomy-molecular-clock, bio5-f-microbial-taxonomy-sab-association |
| Microbial metabolism | bio5-f-microbial-metabolism-overall-reactions, bio5-f-microbial-metabolism-redox-free-energy, bio5-f-microbial-metabolism-atp-yield |
| Carbon & climate | bio5-f-carbon-and-climate-ocean-acidification, bio5-f-carbon-and-climate-acrylic-acid-pka, bio5-f-carbon-and-climate-methanisation-stoichiometry |
| Microbial planet | bio5-f-microbial-planet-shannon-diversity, bio5-f-microbial-planet-binary-fission-doublings, bio5-f-microbial-planet-chao1-richness |
| Omics & microbiomes | bio5-f-omics-and-microbiomes-average-gene-length, bio5-f-omics-and-microbiomes-number-of-doublings, bio5-f-omics-and-microbiomes-plate-count-anomaly |
| Biofilms | bio5-f-biofilms-diffusion-time, bio5-f-biofilms-log-reduction |
| Evolution & gene transfer | bio5-f-evolution-and-gene-transfer-mutation-supply, bio5-f-evolution-and-gene-transfer-selection-on-resistance |
| Antibiotics & resistance | bio5-f-antibiotics-and-resistance-log-reduction |
| Applications & hazards | bio5-f-applications-and-hazards-batch-growth-kinetics, bio5-f-applications-and-hazards-generations-and-target-time, bio5-f-applications-and-hazards-post-harvest-food-loss |

### 8.3 Practice question IDs by topic (all 39, verify before citing)

| Topic | Question IDs |
|---|---|
| Growth kinetics | bio5-q-growth-kinetics-1 … -4 |
| Microbial taxonomy | bio5-q-microbial-taxonomy-1 … -4 |
| Microbial metabolism | bio5-q-microbial-metabolism-1 … -3 |
| Carbon & climate | bio5-q-carbon-and-climate-1 … -4 |
| Microbial planet | bio5-q-microbial-planet-1 … -4 |
| Omics & microbiomes | bio5-q-omics-and-microbiomes-1 … -4 |
| Biofilms | bio5-q-biofilms-1 … -4 |
| Evolution & gene transfer | bio5-q-evolution-and-gene-transfer-1 … -4 |
| Antibiotics & resistance | bio5-q-antibiotics-and-resistance-1 … -4 |
| Applications & hazards | bio5-q-applications-and-hazards-1 … -4 |

### 8.4 Unit & constant cheat sheet

| Quantity | Value / conversion | Trap |
|---|---|---|
| ln 2 | 0.693 | μ = 0.693/g, not 0.693·g |
| ln 10 | 2.303 | log₁₀ slope × 2.303 = μ; never ÷ |
| Minutes → hours | ÷ 60 | g = 35 min = 0.5833 h |
| µm → m | × 10⁻⁶ | 100 µm = 10⁻⁴ m |
| J → kJ | ÷ 1000 | F·ΔE gives J/mol |
| Faraday F | 96485 C/mol = 96.485 kJ/(mol·V) | |
| Molar masses | CH₄ 16.04, H₂O 18.02, CO₂ 44.01, H₂ 2.016 g/mol | |
| H₂:CO₂ (methanisation) | 4:1 | not 1:4 |
| Doublings to 10⁹ from 1 cell | log₂(10⁹) ≈ 29.9 ≈ 30 | log₁₀ gives 9 — wrong base |
| Plate anomaly F | typically 10–100×; culturable = 1/F | undo dilution first |
| Bactericidal threshold | ≥3-log (99.9% killed) | |

### 8.5 The three biggest mark traps (from module)

1. **µ in h⁻¹ but g in minutes** — ×60 error on μ and every downstream time.
2. **Target 10⁹ not 10⁸** — wrong target shifts the answer by one full doubling (or factor ~2 in time).
3. **2.303 factor for base-10 logs** — multiply slope by 2.303 to get μ; dividing gives ~5.5× too small.

---

## 9. Exam-Day Checklist

### Before you start
- [ ] Read the whole paper; note marks per question and the five question types.
- [ ] Identify which questions are numerical (carry marks, BIO5-01…BIO5-20 on DTU Learn) vs conceptual bullets (ex-i01…ex-i17, no marks but inform real questions).
- [ ] Real exam questions differ "word for word" from source bullets — do not memorise answers, memorise procedures.

### Numerical questions (workflows A, D)
- [ ] Unit check: minutes→hours, µm→m, J→kJ before any formula.
- [ ] Confirm target density (10⁸ vs 10⁹) and log base (log₁₀ vs log₂ vs ln).
- [ ] Write the formula ID you are using — shows method even if arithmetic slips.
- [ ] Cross-check with the second form (exponential ⇄ base-10; doublings ⇄ μ·t/ln 2).
- [ ] Sanity: fast grower → large μ, small g; slower isolate needs larger inoculum for same target.
- [ ] Mass/electron balance for reactor design (in = out; 8 e⁻ per CH₄).

### Mechanism questions (workflow B)
- [ ] State energy axis (photo/chemo) and carbon axis (auto/hetero).
- [ ] Name donor, acceptor, carbon source; write balanced reaction.
- [ ] ΔG°′ = −nFΔE°′ with n from balanced half-reactions (H₂=2, CO₂→CH₄=8).
- [ ] ATP: fermentation = 2 (SLP only); aerobic ≈ 30–32.

### Figure/spectrum questions (workflow C)
- [ ] Read axes and error bars before computing anything.
- [ ] Fold change = later/earlier; significant only if outside error bars.
- [ ] If both hypotheses predict the same result, say so — name the missing control.
- [ ] Name toxin/syndrome/structure if the domain asks (domoic acid → ASP → three carboxyls, dienoic chain, N-H ring).

### Design/proposal questions (workflow D)
- [ ] Balanced reaction first; then limiting reactant; then outputs; then electrons; then mass balance.
- [ ] H₂:CO₂ = 4:1 for methanisation; identify which feed limits.
- [ ] State where to locate and what limits performance (mass transfer, kinetics, H₂ supply).

### Name/recall/define questions (workflow E)
- [ ] Give exact count (three HGT routes, three lines of descent, four mechanisms).
- [ ] Distinguish MIC (minimum inhibitory concentration) vs MIC (microbially influenced corrosion).
- [ ] rRNA clock: d = 2rt (both lineages); branch length ≠ time; "prokaryote" ≠ primitive.
- [ ] DNA presence ≠ activity; plate count ≠ community census.

### Last 5 minutes
- [ ] Every numerical answer has units; every log answer states its base.
- [ ] Check you did not divide by 2.303 when you should multiply.
- [ ] Check g in hours, not minutes.
- [ ] Check target is 10⁹, not 10⁸.
- [ ] All calculator IDs cited match the real IDs in §8.1; all formula IDs match §8.2; all practice IDs match §8.3.

---

## 10. Source Manifest

All files below were **read only, not modified**. They live under
`/Users/ayushman/02-Resources/Bioengineering/Content/src/bio5/`.

### Module metadata
- `module.json` — module ID "BIO5", title "The role of microorganisms", shortTitle "Microbiology", DTU 27020 Bioengineering, priorities, sources, related modules.
- `topics.json` — 10 topics with IDs, priorities, formulaIds, calculatorIds, examIds, exerciseIds.
- `source-items.json` — 17 exam bullets (ex-i01…ex-i17) + quiz mappings BIO5-01…BIO5-20.
- `glossary.json` — glossary terms.
- `parts/exam.json` — exam lede, 7 focus areas, 5 question types, 10 traps.

### Formula definitions (all 10 read fully)
- `parts/formulas-growth-kinetics.json`
- `parts/formulas-microbial-taxonomy.json`
- `parts/formulas-microbial-metabolism.json`
- `parts/formulas-carbon-and-climate.json`
- `parts/formulas-microbial-planet.json`
- `parts/formulas-omics-and-microbiomes.json`
- `parts/formulas-biofilms.json`
- `parts/formulas-evolution-and-gene-transfer.json`
- `parts/formulas-antibiotics-and-resistance.json`
- (applications & hazards reuses formulas above)

### Practice question definitions (all 10 read fully, 39 questions)
- `parts/practice-growth-kinetics.json` — bio5-q-growth-kinetics-1 … -4
- `parts/practice-microbial-taxonomy.json` — bio5-q-microbial-taxonomy-1 … -4
- `parts/practice-microbial-metabolism.json` — bio5-q-microbial-metabolism-1 … -3
- `parts/practice-carbon-and-climate.json` — bio5-q-carbon-and-climate-1 … -4
- `parts/practice-microbial-planet.json` — bio5-q-microbial-planet-1 … -4
- `parts/practice-omics-and-microbiomes.json` — bio5-q-omics-and-microbiomes-1 … -4
- `parts/practice-biofilms.json` — bio5-q-biofilms-1 … -4
- `parts/practice-evolution-and-gene-transfer.json` — bio5-q-evolution-and-gene-transfer-1 … -4
- `parts/practice-antibiotics-and-resistance.json` — bio5-q-antibiotics-and-resistance-1 … -4
- `parts/practice-applications-and-hazards.json` — bio5-q-applications-and-hazards-1 … -4

### Calculator registrations (all 14 read fully)
- `calculators/calc-batch-growth.js`
- `calculators/calc-molecular-clock.js`
- `calculators/sab-association-calculator.js`
- `calculators/redox-free-energy-calculator.js`
- `calculators/mutation-supply-calculator.js`
- `calculators/selection-on-resistance-calculator.js`
- `calculators/antibiotics-log-reduction-calculator.js`
- `calculators/resistance-lag-calculator.js`
- `calculators/biofilms-diffusion-time-calculator.js`
- `calculators/biofilms-log-reduction-calculator.js`
- `calculators/ocean-acidification-calculator.js`
- `calculators/methanisation-stoichiometry-calculator.js`
- `calculators/average-gene-length-calculator.js`
- `calculators/shannon-diversity-calculator.js`

### Output file (written by this task, not a source)
- `docs/exam-workflows/bio5-workflows.md` — this document; sections 1–10 complete.

### Not read (optional, not required for sections 1–10)
- `parts/theory-*.json`, `parts/examples-*.json`, `content.json`, top-level `calculators.js`, `sims/*.js`.

---

**End of document.** This file is a standalone exam-prep guide; no source files under `src/` were modified.


### 4.7 Biofilms — 4 questions

#### `bio5-q-biofilms-1` — Diffusion time through biofilm (easy)

**What it asks:** Biofilm thickness L = 100 µm = 10⁻⁴ m, nutrient diffusion coefficient D = 10⁻⁹ m²/s. (a) diffusion time t? (b) at D = 10⁻¹⁰ m²/s? (c) why times differ from bulk medium?

**Formula(s):** `bio5-f-biofilms-diffusion-time`

**Calculator:** `biofilms-diffusion-time-calculator` (inputs L=1e-4 m, D=1e-9 m²/s → t=10 s; D=1e-10 → 100 s)

**Step-by-step solution:**
1. t ∼ L²/D = (10⁻⁴)²/10⁻⁹ = 10⁻⁸/10⁻⁹ = 10 s.
2. t ∼ L²/D = 10⁻⁸/10⁻¹⁰ = 100 s — tenfold slower nutrient supply.
3. Biofilm matrix slows diffusion vs bulk water: extracellular polymeric substances bind solutes, cells consume nutrients within the film, concentration gradients develop through thickness.
4. Consequence: cells deep in a 100 µm film may see near-zero nutrients even when bulk medium is rich → heterogeneous growth, tolerant persisters.

**Generalized variation:** L in cm vs µm; D 10× different; ask "which side of film grows faster".

**Common mistakes:** missing square (t ∝ L² not L); µm → m conversion (100 µm = 10⁻⁴ m); forgetting factor 2 (t = L²/D ~, some texts t = L²/(2D)).

---

#### `bio5-q-biofilms-2` — Biofilm log reduction (medium)

**What it asks:** Antibiotic drops viable count from 10⁸ to 10⁴ CFU/cm² on a surface. (a) log reduction R? (b) % killed? (c) if target is 5-log, how many more? (d) why planktonic comparison overestimates killing?

**Formula(s):** `bio5-f-biofilms-log-reduction`

**Calculator:** `biofilms-log-reduction-calculator` (inputs N₀=1e8, N=1e4 → R=4)

**Step-by-step solution:**
1. R = log₁₀(N₀/N_t) = log₁₀(10⁸/10⁴) = log₁₀(10⁴) = 4-log reduction.
2. % killed = (1 − 10⁴/10⁸) × 100 = (1 − 10⁻⁴) × 100 = 99.99%.
3. Additional 1-log needed to reach 5-log → 10× further reduction, from 10⁴ to 10³ CFU/cm².
4. Planktonic cells reach antibiotic quickly; biofilm cells sit in matrix with gradients, slow growth, persisters → same dose kills less → planktonic MIC overstates biofilm efficacy.

**Generalized variation:** different N₀, N_t; % survival; "how many CFU remain".

**Common mistakes:** log₁₀ difference vs natural log; % survival vs % killed; thinking 4-log means 4% killed.

---

#### `bio5-q-biofilms-3` — Diffusion vs log reduction combined (hard)

**What it asks:** 200 µm biofilm, D = 5×10⁻¹⁰ m²/s; antibiotic drops surface count 10⁸→10⁴ (4-log) but base count only 10⁸→10⁶. (a) diffusion time across 200 µm? (b) log reduction at surface vs base? (c) why base survives better? (d) what changes treatment outcome?

**Formula(s):** `bio5-f-biofilms-diffusion-time`, `bio5-f-biofilms-log-reduction`

**Calculator:** `biofilms-diffusion-time-calculator` then `biofilms-log-reduction-calculator`

**Step-by-step solution:**
1. t ∼ L²/D = (2×10⁻⁴)²/(5×10⁻¹⁰) = 4×10⁻⁸/(5×10⁻¹⁰) = 80 s across full film; half-film depth 100 µm → 20 s.
2. Surface: R = log₁₀(10⁸/10⁴) = 4-log. Base: R = log₁₀(10⁸/10⁶) = 2-log.
3. Base sees lower antibiotic concentration: gradient through matrix, consumption at surface cells, slower growth → lower uptake/killing → survivors act as inoculum for regrowth.
4. Outcome depends on depth-penetrating dose or matrix-disrupting adjunct (DNase, dispersal agent) — surface kill alone leaves reservoir.

**Generalized variation:** D 10× lower → t 10× higher; ask "where do persisters accumulate" (base).

**Common mistakes:** 200 µm = 2×10⁻⁴ m not 10⁻⁴; log reduction needs N₀/N_t not N_t/N₀; ignoring depth gradient.

---

#### `bio5-q-biofilms-4` — Biofilm interpretation (medium)

**What it asks:** Sketch: antibiotic concentration C(x) through film depth, cell viability v(x), matrix density m(x). (a) label axes and curves? (b) where is C lowest? (c) which cells form persisters? (d) why single MIC value fails for biofilm?

**Formula(s):** none — figure interpretation

**Calculator:** HAND CALCULATION / conceptual (no calculator)

**Step-by-step solution:**
1. C(x): falls from surface to base (consumption + diffusion limit). v(x): falls where C is lowest → base. m(x): matrix dense at base (EPS).
2. C lowest at film–substratum interface (deepest cells).
3. Base cells: low C + slow growth + matrix shield → persisters; surface cells exposed first.
4. MIC measured on planktonic culture assumes all cells see full dose; biofilm cells see C(x) < MIC at depth → apparent resistance is physical/physiological, not genetic (though resistance genes can arise later).

**Generalized variation:** add dispersal event; ask which intervention reaches base (DNase breaks matrix → D rises → C(x) rises at base).

**Common mistakes:** C highest at base; persisters = mutants; biofilm resistance = plasmid.

---

### 4.8 Evolution and gene transfer — 4 questions

#### `bio5-q-evolution-and-gene-transfer-1` — Mutation supply calculation (easy)

**What it asks:** Population 10⁹ cells, mutation rate μ = 10⁻⁹ per cell per generation. (a) mutation supply M? (b) expected resistant mutants per generation? (c) how many generations until first mutant (expectation)?

**Formula(s):** `bio5-f-evolution-and-gene-transfer-mutation-supply`

**Calculator:** `mutation-supply-calculator` (inputs N=1e9, μ=1e-9 → M=1)

**Step-by-step solution:**
1. M = N·μ = 10⁹ × 10⁻⁹ = 1 mutant per generation.
2. Expectation: 1 resistant cell arising per generation (Poisson mean 1 → ~63% chance of ≥1).
3. Waiting time: 1 generation on average (geometric, mean 1/p with p = 1/N... actually supply rate M per generation → mean waiting 1/M = 1 generation).

**Generalized variation:** N = 10¹², μ = 10⁻⁹ → M = 1000/generation; μ = 10⁻¹⁰ → M = 0.1.

**Common mistakes:** M = N·μ not N/μ; per cell per generation not per hour; expectation ≠ certainty (Poisson).

---

#### `bio5-q-evolution-and-gene-transfer-2` — Selection on resistance (medium)

**What it asks:** Resistant odds at generation 0 = 10⁻⁶ (1 in 10⁶). Selection coefficient s = 0.05 per generation, 20 generations under antibiotic. (a) odds after 20 gens? (b) frequency? (c) student says frequency = odds — correct? (d) what if s = −0.05 (no antibiotic)?

**Formula(s):** `bio5-f-evolution-and-gene-transfer-selection-on-resistance`

**Calculator:** `selection-on-resistance-calculator` (inputs odds₀=1e-6, s=0.05, t=20 → odds₂₀ ≈ 2.72e-6)

**Step-by-step solution:**
1. odds₂₀ = odds₀·e^(s·t) = 10⁻⁶·e^(0.05×20) = 10⁻⁶·e¹ = 10⁻⁶ × 2.718 = 2.72×10⁻⁶.
2. Frequency f = odds/(1+odds) ≈ odds when small: f ≈ 2.72×10⁻⁶ (1 in ~370,000).
3. Student wrong: odds ≈ frequency only when odds ≪ 1; difference tiny here but concept matters when odds approaches 1.
4. s = −0.05: odds₂₀ = 10⁻⁶·e⁻¹ = 3.68×10⁻⁷ — resistance declines without antibiotic (cost).

**Generalized variation:** s and t varied; ask generations to reach detectable frequency (10⁻³).

**Common mistakes:** odds vs frequency conflation; e^(s·t) with wrong sign; forgetting generations not hours.

---

#### `bio5-q-evolution-and-gene-transfer-3` — HGT mechanisms (medium)

**What it asks:** Name the three HGT routes; which needs cell contact; which transfers plasmid vs chromosomal DNA; which can move any gene including antibiotic resistance; example each.

**Formula(s):** none — conceptual recall

**Calculator:** HAND CALCULATION / conceptual (no calculator)

**Step-by-step solution:**
1. Three routes: transformation (naked DNA uptake), transduction (phage-mediated), conjugation (cell-contact, pilus).
2. Cell contact: conjugation only.
3. Plasmid: conjugation (plasmid often carries resistance). Chromosomal: transduction (phage packages host DNA), transformation (any fragment).
4. Any gene including resistance: conjugation via R plasmids is clinically most important; transduction moves limited fragments; transformation needs competent recipient + homologous DNA.
5. Examples: transformation — Streptococcus pneumoniae (Griffith); transduction — Staphylococcus aureus toxin genes via phage; conjugation — E. coli R plasmid spread.

**Generalized variation:** which route needs competence; which needs phage; F' plasmid vs Hfr.

**Common mistakes:** transduction = any virus; transformation needs cell contact; conjugation moves whole chromosome always.

---

#### `bio5-q-evolution-and-gene-transfer-4` — Selection interpretation (hard)

**What it asks:** Before antibiotic: resistant frequency 10⁻⁸. After 30 generations with antibiotic: 0.5 (50%). (a) fold enrichment? (b) s per generation estimate? (c) after antibiotic removed, resistance persists — why? (d) two clinical implications?

**Formula(s):** `bio5-f-evolution-and-gene-transfer-selection-on-resistance` (invert: s from odds ratio)

**Calculator:** HAND CALCULATION / inversion of selection formula (no dedicated inverse calculator)

**Step-by-step solution:**
1. Enrichment: final odds ≈ 0.5/0.5 = 1; initial odds ≈ 10⁻⁸. Ratio = 1/10⁻⁸ = 10⁸-fold enrichment in odds.
2. odds_t = odds₀·e^(s·t) → 1 = 10⁻⁸·e^(30s) → e^(30s) = 10⁸ → 30s = ln(10⁸) = 18.42 → s = 0.614 per generation (~61% advantage — strong selection).
3. Persists: resistance may have low/no cost; compensatory mutations; plasmid stable; no reversion pressure.
4. Implications: finish full course (don't leave partially selected population); antibiotic cycling/selective pressure management; resistance can linger after drug gone → stewardship matters beyond treatment window.

**Generalized variation:** different enrichment; estimate generations to fixation; cost of resistance (s<0 without drug).

**Common mistakes:** frequency ratio vs odds ratio (0.5/10⁻⁸ = 5×10⁷ vs odds ratio 10⁸ — close here, differ at high frequency); s per generation not per hour; assuming resistance always costly.

---

### 4.9 Antibiotics and resistance — 4 questions

#### `bio5-q-antibiotics-and-resistance-1` — Log reduction from MIC data (easy)

**What it asks:** Antibiotic kills 10⁶ → 10² CFU/mL in 2 h. (a) log reduction? (b) % killed? (c) is this bactericidal (≥3-log)? (d) what does MIC measure vs this?

**Formula(s):** `bio5-f-antibiotics-and-resistance-log-reduction`

**Calculator:** `antibiotics-log-reduction-calculator` (inputs N₀=1e6, N=1e2 → R=4)

**Step-by-step solution:**
1. R = log₁₀(N₀/N_t) = log₁₀(10⁶/10²) = log₁₀(10⁴) = 4-log reduction.
2. % killed = (1 − 10²/10⁶)×100 = 99.99%.
3. Yes — ≥3-log (99.9%) is bactericidal; 4-log exceeds threshold.
4. MIC = lowest concentration preventing visible growth (endpoint); log reduction = killing rate/dynamics at a given concentration over time — MIC is static, log reduction is kinetic.

**Generalized variation:** different N₀/N_t; bactericidal vs bacteriostatic threshold.

**Common mistakes:** 4-log = 4% killed (it's 99.99%); MIC ≠ MBC; log₁₀ vs ln.

---

#### `bio5-q-antibiotics-and-resistance-2` — Resistance selection interpretation (medium)

**What it asks:** Sub-MIC antibiotic selects resistant mutant at frequency 10⁻⁷; after 10 generations frequency 10⁻⁴. (a) enrichment factor? (b) selection coefficient estimate? (c) why sub-MIC selects? (d) clinical meaning?

**Formula(s):** `bio5-f-antibiotics-and-resistance-selection` (inverted) / HAND CALCULATION

**Calculator:** HAND CALCULATION / conceptual (no calculator)

**Step-by-step solution:**
1. Enrichment: frequency ratio = 10⁻⁴/10⁻⁷ = 10³ = 1000× enrichment.
2. Odds ratio ≈ frequency ratio (both small): odds_t/odds₀ ≈ 10³ → e^(s·10) = 10³ → s = ln(1000)/10 = 6.91/10 = 0.69 per generation.
3. Sub-MIC: drug present but below growth-inhibitory level; resistant cells grow while susceptible are inhibited/slowed → relative advantage → selection without killing all.
4. Clinical: low-level environmental antibiotic (wastewater, farms, incomplete courses) selects resistance; stewardship includes avoiding sub-therapeutic exposure.

**Generalized variation:** different generations; s estimate; sub-MIC vs MIC definition.

**Common mistakes:** sub-MIC = no effect (it selects); frequency vs odds at high enrichment; s per generation not total.

---

#### `bio5-q-antibiotics-and-resistance-3` — Resistance mechanisms (medium)

**What it asks:** Name four resistance mechanisms with example each; which is plasmid-borne vs chromosomal; which can be transferred by HGT.

**Formula(s):** none — conceptual recall

**Calculator:** HAND CALCULATION / conceptual (no calculator)

**Step-by-step solution:**
1. Four mechanisms: (i) enzymatic inactivation (β-lactamase cleaves penicillins); (ii) target alteration (MRSA PBP2a); (iii) efflux pumps (tetracycline efflux); (iv) reduced permeability/porin loss (Gram-negative outer membrane).
2. Plasmid-borne: β-lactamase genes (bla), many efflux regulators — conjugative plasmids. Chromosomal: target mutations (gyrA for quinolones), porin loss.
3. HGT transferable: plasmid genes via conjugation; transposons/integrons carry resistance cassettes; chromosomal mutations not directly HGT (only via transduction of fragment).
4. Example each: blaTEM (plasmid, conjugation), PBP2a (chromosomal mecA), Tet efflux (plasmid), OprD porin loss (chromosomal mutation).

**Generalized variation:** which mechanism gives broad vs narrow resistance; intrinsic vs acquired.

**Common mistakes:** efflux pumps pump only one drug (many are multidrug); β-lactamase resistance to all β-lactams (some are inhibitor-resistant); chromosomal mutations transferable by conjugation.

---

#### `bio5-q-antibiotics-and-resistance-4` — MIC interpretation (hard)

**What it asks:** MIC of drug X vs strain S = 2 µg/mL; vs resistant strain R = 32 µg/mL. (a) fold resistance? (b) breakpoint for susceptibility = 4 µg/mL — classify each? (c) achievable plasma concentration 8 µg/mL — treat S, treat R? (d) why resistance can emerge during therapy despite starting susceptible?

**Formula(s):** none — MIC interpretation

**Calculator:** HAND CALCULATION / conceptual (no calculator)

**Step-by-step solution:**
1. Fold resistance = MIC_R/MIC_S = 32/2 = 16-fold.
2. Breakpoint ≤4 = susceptible: S (2) susceptible, R (32) resistant.
3. Plasma 8 µg/mL: above MIC_S (treat S works), below MIC_R (treat R fails → resistance selected).
4. During therapy: pre-existing rare resistant mutants (mutation supply M = N·μ) survive drug, expand as susceptibles killed → resistance emerges from within population (selection, not new mutation during treatment usually).

**Generalized variation:** different breakpoints; time above MIC (fT>MIC) vs Cmax; AUC/MIC.

**Common mistakes:** fold resistance = MIC difference (30 µg/mL) not ratio; "treat R with higher dose" ignores toxicity; resistance = mutation during therapy vs selection of pre-existing.

---

### 4.10 Applications and hazards — 4 questions

#### `bio5-q-applications-and-hazards-1` — S_AB association interpretation (easy)

**What it asks:** S_B1B2 = 1208 vs chance baseline 464; S_AE = 203 vs baseline 149. (a) ratio each? (b) which pair groups together? (c) what does >1 mean? (d) three lines of descent?

**Formula(s):** `bio5-f-microbial-taxonomy-sab-association`

**Calculator:** `sab-association-calculator` (pairwise S_AB; ratio by hand — GAP: full matrix)

**Step-by-step solution:**
1. Ratio B1B2 = 1208/464 = 2.60× chance. Ratio AE = 203/149 = 1.36× chance.
2. B1+B2 group strongly (ratio 2.60); A+E group weakly (1.36); B1 with A or E at/below chance → separate.
3. >1 means observed shared fragments exceed chance expectation → more similar than random → same line of descent.
4. Three lines: Bacteria (B1, B2), Archaea (A), Eukarya (E) — Woese-Fox conclusion from rRNA.

**Generalized variation:** ratio < 1 (less than chance — different lines); S_AA self-association maximum.

**Common mistakes:** ranking by raw S_AB not ratio; S_AB as time/date; treating 0.51 bottom-right block as certain (least certain reading).

---

#### `bio5-q-applications-and-hazards-2` — Ocean acidification + calcification (medium)

**What it asks:** pH 8.179 → 7.8. (a) H⁺ factor? (b) Ca²⁺ free demand factor (0.717 → 4.52 µM)? (c) effect on coccolithophore calcification? (d) carbon pump consequence?

**Formula(s):** `bio5-f-carbon-and-climate-ocean-acidification`, `bio5-f-carbon-and-climate-acrylic-acid-pka` (context)

**Calculator:** `ocean-acidification-calculator` (inputs pH₁=8.179, pH₂=7.8 → ratio)

**Step-by-step solution:**
1. Ratio = 10^(8.179−7.8) = 10^0.379 = 2.40-fold H⁺ increase.
2. Free Ca²⁺ demand: 4.52/0.717 = 6.3× more Ca²⁺ needed to maintain saturation as CO₃²⁻ falls.
3. Calcification: Ca²⁺ + CO₃²⁻ → CaCO₃; lower CO₃²⁻ and higher energetic cost → reduced calcification, thinner shells/coccoliths.
4. Carbon pump: less CaCO₃ ballast → weaker export of organic carbon to deep ocean → weaker biological pump → more CO₂ stays in surface/atmosphere (positive feedback on warming).

**Generalized variation:** different pH end; aragonite vs calcite saturation; pteropod shells.

**Common mistakes:** pH difference = H⁺ factor (0.379 units ≠ 0.379×); calcification stops completely (it slows, doesn't stop); Ca²⁺ concentration falls (free demand rises, total Ca²⁺ roughly constant).

---

#### `bio5-q-applications-and-hazards-3` — Methanisation reactor design (hard)

**What it asks:** Design CO₂ + 4H₂ → CH₄ + 2H₂O reactor: CO₂ feed 500 mol/h, H₂ available 1500 mol/h. (a) balanced equation? (b) limiting reactant? (c) CH₄ output, H₂O output, H₂ leftover? (d) mol e⁻/h transferred? (e) mass balance check? (f) where to locate (CO₂ source)?

**Formula(s):** `bio5-f-carbon-and-climate-methanisation-stoichiometry`

**Calculator:** `methanisation-stoichiometry-calculator` (inputs n_CO₂=500 → need 2000 H₂; H₂ limiting at 1500)

**Step-by-step solution:**
1. CO₂ + 4H₂ → CH₄ + 2H₂O; C +4 → −4 accepts 8 e⁻; 4 H₂ donate 8 e⁻; H₂:CO₂ = 4:1.
2. H₂ needed for 500 CO₂ = 2000 mol/h > 1500 available → H₂ limiting.
3. With 1500 H₂: CO₂ consumed = 1500/4 = 375 mol/h; CH₄ = 375 mol/h = 6.02 kg/h; H₂O = 750 mol/h = 13.52 kg/h; H₂ leftover = 0; CO₂ leftover = 500−375 = 125 mol/h.
4. mol e⁻/h = 8 × 375 = 3000 mol e⁻/h (or 2 × 1500 = 3000).
5. Mass balance: in = 500×44.01 + 1500×2.016 = 22005+3024 = 25029 g/h (using all CO₂ feed)... actually reactants consumed: 375×44.01 + 1500×2.016 = 16504+3024 = 19528 g/h. Out: 375×16.04 + 750×18.02 = 6015+13515 = 19530 g/h. ✓ closes (2 g/h rounding).
6. Locate at CO₂ point source (biogas upgrading, cement, steel, power plant flue after capture) near H₂ supply (electrolyser).

**Generalized variation:** CO₂ limiting instead; different feed rates; energy efficiency (CH₄ HHV vs H₂ input).

**Common mistakes:** H₂:CO₂ = 1:4 inverted; counting all CO₂ fed when H₂ limiting; forgetting leftover CO₂; O₂ from electrolyser not used in reactor.

---

#### `bio5-q-applications-and-hazards-4` — Hazard interpretation (medium)

**What it asks:** Domoic acid from Pseudo-nitzschia in upwelling; GRF increases chlorophyll threefold. (a) toxin name and syndrome? (b) structural features (three key)? (c) why GRF → more toxin risk? (d) monitoring and mitigation?

**Formula(s):** none — hazard recall

**Calculator:** HAND CALCULATION / conceptual (no calculator)

**Step-by-step solution:**
1. Domoic acid → amnesic shellfish poisoning (ASP) in humans; neurotoxin.
2. Structure: three carboxylic acid groups, branched conjugated dienoic side chain, five-membered pyrrolidine-like N-H ring (kainoid amino acid).
3. GRF → diatom bloom → chlorophyll threefold → more Pseudo-nitzschia biomass → more toxin production and shellfish accumulation → human exposure risk rises.
4. Monitoring: shellfish toxin testing (LC-MS, bioassay), phytoplankton surveillance, closure when above regulatory limit; mitigation: harvest bans, depuration (limited for domoic acid), public advisories.

**Generalized variation:** different HAB toxin (saxitoxin → paralytic PSP); different trigger (iron fertilisation, warming).

**Common mistakes:** domoic acid = paralytic shellfish poisoning (it's amnesic); structure features omitted; GRF causes bloom directly vs via nutrients.

