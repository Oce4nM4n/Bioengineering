# BIO5 — Exam Problem-Solving Workflows

Microbiology module of DTU 27020 Bioengineering. This document is an exam-preparation companion: it maps every practice question to the theory formulas, calculators and worked examples that answer it, and gives step-by-step procedures for each recurring question shape.

**Constraint honored:** no source files were modified. Only this documentation file was created.

## 1. Module overview

BIO5 asks one question from several directions: *what do microorganisms do, and what do they do to us?* The material covers six of the module's ten topic areas with calculable content:

| Topic | Code | Priority | Formulas | Calculators | Practice questions |
|---|---|---|---|---|---|
| Growth kinetics | `growth-kinetics` | high | 3 | `calc-batch-growth` | 4 |
| Microbial taxonomy | `microbial-taxonomy` | medium | 3 | `calc-molecular-clock` | 4 |
| Microbial metabolism | `microbial-metabolism` | medium | 3 | `redox-free-energy-calculator`, `methanisation-stoichiometry-calculator` | 3 |
| Carbon and climate | `carbon-and-climate` | high | 3 | `ocean-acidification-calculator`, `methanisation-stoichiometry-calculator` | 4 |
| Microbial planet | `microbial-planet` | medium | 3 | `shannon-diversity-calculator` | 4 |
| Omics and microbiomes | `omics-and-microbiomes` | medium | 3 | `average-gene-length-calculator` | 4 |
| Biofilms | `biofilms` | high | 3 | `biofilms-diffusion-time-calculator`, `biofilms-log-reduction-calculator` | 4 |
| Evolution and gene transfer | `evolution-and-gene-transfer` | medium | 3 | `mutation-supply-calculator`, `selection-on-resistance-calculator` | 4 |
| Antibiotics and resistance | `antibiotics-and-resistance` | high | 3 | `antibiotics-log-reduction-calculator`, `selection-on-resistance-calculator` | 4 |
| Applications and hazards | `applications-and-hazards` | medium | 3 | `calc-batch-growth` | 4 |

**Totals:** ~30 theory formulas, 14 calculators, 39 practice questions across the ten topics. Grading is carried by the 20 DTU Learn quiz items (BIO5-01…BIO5-20); the 17 exam bullets carry no marks and say the real questions will differ "word for word". Six quiz items (BIO5-01…BIO5-06, exercise 5) are pure arithmetic on exponential growth — the only calculation block in the module.

**The three biggest mark traps** (from `src/bio5/parts/exam.json`):

1. **µ in h⁻¹ but g given in minutes** — convert minutes to hours before dividing (`g = 20 min = 1/3 h`). Forgetting this is a factor-of-60 error.
2. **The target density is 10⁹, not 10⁸** — the "about 9.9 h" figure only holds for 10⁹ cells/mL (`t = ln 10⁹ / 2.079 = 9.97 h`; 10⁸ gives 8.86 h).
3. **The 2.303 factor** — `µ = ln 2/g = 0.693/g`; with base-10 logs, `log₁₀ N = log₁₀ N₀ + µt/2.303`. Dropping 2.303 shifts every number by a factor of 2.303.

---

## 2. Per-topic sections

Each topic section follows the same structure:

**Theory formulas → Calculators → Practice questions → General procedure → Worked example walkthrough**

### 2.1 Growth kinetics

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Exponential growth | `bio5-f-growth-kinetics-exponential-growth` | `N(t) = N₀·e^(μ(t−t₀))`, rearrangements for μ, N₀, t, and the base-10 form `log₁₀N = log₁₀N₀ + μt/2.303` |
| Generation time | `bio5-f-growth-kinetics-generation-time` | `μ = ln 2 / g = 0.693/g` |
| Two-point growth rate | `bio5-f-growth-kinetics-two-point-growth-rate` | `μ = (ln N − ln N₀) / (t − t₀)` and the log₁₀ slope form |

**Calculator**

| Calculator | ID | Variables solved for |
|---|---|---|
| Batch growth and cell-factory sizing | `calc-batch-growth` | μ, g, N, N₀, t, t₀, n (doublings), P (titre) |

Equations implemented: `μ = ln2/g`, `g = ln2/μ`, `n = μ(t−t₀)/ln2`, `n = ln(N/N₀)/ln2`, `N = N₀·exp(μ(t−t₀))`, `N₀ = N·exp(−μ(t−t₀))`, `t = t₀ + ln(N/N₀)/μ`, `P = Y·N`.

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-growth-kinetics-1` | Calculation | easy | generation-time, exponential-growth | `calc-batch-growth` |
| `bio5-q-growth-kinetics-2` | Calculation | medium | two-point-growth-rate, generation-time | `calc-batch-growth` |
| `bio5-q-growth-kinetics-3` | Calculation | hard | exponential-growth, two-point-growth-rate, generation-time | `calc-batch-growth` |
| `bio5-q-growth-kinetics-4` | Interpretation | medium | two-point-growth-rate, generation-time | `calc-batch-growth` |

**General procedure**

```
1. Read g (generation time). If it is in minutes, divide by 60 first.
2. Compute μ = 0.693 / g (h⁻¹).
3. Identify what is asked:
   - Cells at time t:     N = N₀·e^(μ·t)
   - Inoculum for target: N₀ = N·e^(−μ·t)   (base-10: log₁₀N₀ = log₁₀N − μt/2.303)
   - Time to target:      t = ln(N/N₀) / μ
   - Doublings:           n = log₂(N/N₀) = μt/ln 2
   - Log₁₀-plot slope:    μ = 2.303 × slope
4. Sanity-check: N₀ must be below the target; t/g gives the same n as log₂(N/N₀); only apply inside the exponential phase.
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

---

### 2.2 Microbial taxonomy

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

---

### 2.3 Microbial metabolism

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

---

### 2.4 Carbon and climate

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

---

### 2.5 Microbial planet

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

---

### 2.6 Omics and microbiomes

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

---

### 2.7 Biofilms

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Diffusion time | `bio5-f-biofilms-diffusion-time` | `t ∼ L²/D` — quadratic in thickness |
| Log reduction | `bio5-f-biofilms-log-reduction` | `Δ = log₁₀(N₀/N_t)` — biofilm treatment kill |
| MIC corrosion cell | `bio5-f-biofilms-mic-corrosion-cell` | 4Fe → 4Fe²⁺ + 8e⁻ (anode); SO₄²⁻ + 10H⁺ + 8e⁻ → H₂S + 4H₂O (SRB); Fe²⁺ + H₂S → FeS + 2H⁺ (precipitation) |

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
| `bio5-q-biofilms-3` | Calculation | hard | mic-corrosion-cell | — |
| `bio5-q-biofilms-4` | Explanation | medium | diffusion-time | — |

**General procedure — diffusion time**

```
1. Convert L to metres to match D in m²/s.
2. t ∼ L²/D. Doubling L quadruples t (not doubles).
3. Depth reached in time t: L ∼ √(Dt).
4. The crossing time of one molecule ignores uptake along the path — steady-state oxygenation depends on supply vs consumption.
```

**General procedure — MIC corrosion**

```
1. Anode: 4Fe → 4Fe²⁺ + 8e⁻ → 2 e⁻ per Fe dissolved.
2. Cathode (SRB): SO₄²⁻ + 10H⁺ + 8e⁻ → H₂S + 4H₂O → 8 e⁻ per sulphate.
3. Precipitation: Fe²⁺ + H₂S → FeS + 2H⁺ → 1 FeS per H₂S.
4. Electron balance: electrons from Fe = electrons to sulphate.
5. Convert mass loss to depth per year: mass / (area × time × density).
```

**General procedure — biofilm log reduction**

```
1. Δ = log₁₀(N₀/N_t) (read from log-axis values — difference of logs).
2. Fold reduction = 10^Δ; surviving fraction = 10^(−Δ).
3. Plateau = persister tail; regrowth after drug removal = tolerance, not resistance.
4. Biofilm cells are harder to kill: EPS shield, slow inner growth, HGT hotspot.
```

**Worked example walkthrough** (`bio5-q-biofilms-1`)

400 µm biofilm, D = 5.0×10⁻¹⁰ m²/s.

**(a) Crossing time:**

```
L = 400 µm = 4.0×10⁻⁴ m
t = L²/D = (1.6×10⁻⁷) / (5.0×10⁻¹⁰) = 3.2×10² s ≈ 5.3 min
```

**(b) Depth after 30 s:**

```
L = √(Dt) = √(5.0×10⁻¹⁰ × 30) = √(1.5×10⁻⁸) = 1.22×10⁻⁴ m ≈ 122 µm ≈ 30% of the layer
```

**(c) Thickening to 800 µm:**

```
t_800 / t_400 = (800/400)² = 4 → t ≈ 1.28×10³ s ≈ 21 min
```

**Calculator route:** `biofilms-diffusion-time-calculator` with L = 4e-4, D = 5e-10 → t = 320 s.

---

### 2.8 Evolution and gene transfer

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Mutation supply | `bio5-f-evolution-and-gene-transfer-mutation-supply` | `n = t/g = μ_g·t/ln 2`; `M = N·μ`; `P = 1 − (1−μ)^n ≈ n·μ` |
| Selection on resistance | `bio5-f-evolution-and-gene-transfer-selection-on-resistance` | `odds_t = odds₀·e^((s−1)·μ_g·t)`; `p_t = odds/(1+odds)` |
| Kill curve / persisters | `bio5-f-evolution-and-gene-transfer-kill-curve-and-persisters` | `L = log₁₀(N₀/N_t)`; `f_p = N_regrow / N_cells measured` |

**Calculators**

| Calculator | ID | Variables solved for |
|---|---|---|
| Mutation supply | `mutation-supply-calculator` | n, M, P, N, μ, t, g |
| Selection on resistance | `selection-on-resistance-calculator` | p_t, p_0, s, g, t |

Equations (mutation): `n = t/g`, `M = N·μ`, `P = 1 − (1−μ)^n`. Equations (selection): `odds_t = odds₀·e^((s−1)·LN2·g·t)`, `p_t = odds_t/(1+odds_t)`, `odds = p/(1−p)`.

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-evolution-and-gene-transfer-1` | Explanation | easy | mutation-supply | — |
| `bio5-q-evolution-and-gene-transfer-2` | Calculation | medium | mutation-supply | `mutation-supply-calculator` |
| `bio5-q-evolution-and-gene-transfer-3` | Calculation | hard | selection-on-resistance | `selection-on-resistance-calculator` |
| `bio5-q-evolution-and-gene-transfer-4` | Interpretation | medium | kill-curve-and-persisters | — |

**General procedure — mutation supply**

```
1. n = t / g (convert g and t to same units).
2. M = N·μ (mutants per generation at population size N).
3. P = 1 − (1−μ)^n ≈ n·μ (probability a lineage mutated after n generations).
4. Trap: μ is per cell per generation; population enters via M = N·μ. Do not confuse μ (dimensionless probability) with μ_g = 0.693/g (h⁻¹ growth rate).
```

**General procedure — selection on resistance**

```
1. odds₀ = p₀/(1−p₀), with p₀ as a fraction (not a cell count).
2. Exponent: (s−1)·μ_g·t where μ_g = ln 2 · g (g = generations per unit time).
3. odds_t = odds₀·e^((s−1)·μ_g·t).
4. p_t = odds_t / (1 + odds_t).
5. Time to target frequency: t = ln[p_t(1−p₀) / (p₀(1−p_t))] / ((s−1)·μ_g).
6. Trap: exponent is (s−1)·μ_g·t, not s·μ_g·t (neutral case s = 1 must give no change).
```

**General procedure — kill curve / persisters**

```
1. L = log₁₀(N₀) − log₁₀(N_t) (difference of log readings).
2. Surviving fraction = 10^(−L); kill rate k = L / t.
3. Plateau after drug removal = persister tail; regrowing lineages = phenotypic survivors, not mutants.
4. f_p = N_regrow / N_cells measured (per single-cell trajectory, not per CFU).
```

**Worked example walkthrough** (`bio5-q-evolution-and-gene-transfer-3`)

p₀ = 1/(4×10⁷) = 2.5×10⁻⁸; s = 1.4; μ_g = 0.28 h⁻¹; t = 40 h.

**(a) Odds multiplier:**

```
(s−1)·μ_g·t = 0.4 × 0.28 × 40 = 4.48
E = e^4.48 = 88.2
```

**(b) Resistant fraction after 40 h:**

```
odds₀ = 2.5×10⁻⁸ / (1 − 2.5×10⁻⁸) ≈ 2.5×10⁻⁸
odds_t = 2.5×10⁻⁸ × 88.2 = 2.21×10⁻⁶
p_t = 2.21×10⁻⁶ / (1 + 2.21×10⁻⁶) ≈ 2.2×10⁻⁶ (≈ 2.2 per 10⁶)
```

**(c) Time to 50% resistant:**

```
t = ln[0.5(1−2.5×10⁻⁸) / (2.5×10⁻⁸ × 0.5)] / 0.112
  = ln(4×10⁷) / 0.112 = 17.50 / 0.112 = 156 h ≈ 6.5 days
```

**(d) p₀ 10⁴-fold rarer:**

```
Δt = ln(10⁴) / 0.112 = 9.21 / 0.112 = 82 h longer → 239 h total
```

**Calculator route:** `selection-on-resistance-calculator` with p₀ = 2.5e-8, s = 1.4, g = 1/0.28 generations per hour (converted), t = 40 → p_t ≈ 2.2×10⁻⁶.

---

### 2.9 Antibiotics and resistance

**Theory formulas**

| Formula | ID | Summary |
|---|---|---|
| Log reduction | `bio5-f-antibiotics-and-resistance-log-reduction` | `R = log₁₀(N₀/N(t)) = kt`; `N(t) = N₀·10^(−kt)` |
| Resistance lag | `bio5-f-antibiotics-and-resistance-resistance-lag` | `Δt = t_res − t_launch` |
| KS condensation | `bio5-f-antibiotics-and-resistance-ks-condensation` | Each extender adds 2 carbons, releases 1 CO₂ and 1 CoA-SH; `n_chain = n_starter + 2·n_ext` |

**Calculators**

| Calculator | ID | Variables solved for |
|---|---|---|
| Antibiotic log reduction | `antibiotics-log-reduction-calculator` | R, N₀, N_t, k, t |
| Selection on resistance | `selection-on-resistance-calculator` | p_t, p_0, s, g, t (shared with evolution topic) |
| Resistance lag | `resistance-lag-calculator` | Δt, t_res, t_launch |

Equations (log reduction): `R = log₁₀(N₀/N_t)`, `R = kt`, `N_t = N₀·10^(−kt)`.

**Practice questions**

| ID | Type | Difficulty | Formulas used | Calculator |
|---|---|---|---|---|
| `bio5-q-antibiotics-and-resistance-1` | Calculation | easy | log-reduction | `antibiotics-log-reduction-calculator` |
| `bio5-q-antibiotics-and-resistance-2` | Interpretation | medium | log-reduction | `antibiotics-log-reduction-calculator` |
| `bio5-q-antibiotics-and-resistance-3` | Derivation | hard | ks-condensation | — |
| `bio5-q-antibiotics-and-resistance-4` | Explanation | medium | resistance-lag | `resistance-lag-calculator` |

**General procedure — antibiotic log reduction**

```
1. R = log₁₀(N₀) − log₁₀(N_t) (difference of log readings).
2. Fold kill = 10^R; surviving fraction = 10^(−R).
3. k = R / t (log₁₀ units per hour).
4. Time for target R: t = R / k (counted from t = 0, not from an intermediate sample).
5. Trap: R is the log reduction; the fold kill is 10^R — do not confuse them.
```

**General procedure — KS condensation**

```
1. Starter loads n_starter carbons (e.g., acetyl-CoA = 2 C).
2. Each extender module loads 3 C, condenses once via KS, adds 2 C to chain, releases 1 C as CO₂ and 1 CoA-SH.
3. n_chain = n_starter + 2·n_ext; n_CO₂ = n_ext; n_CoA-SH = n_ext.
4. Dead KS → chain stops growing after the previous module; extender hydrolysed off its carrier.
5. Solve for modules: n_ext = (n_chain − n_starter) / 2.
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

---

### 2.10 Applications and hazards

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
Same as growth kinetics (section 2.1), plus titre:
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

---

## 3. Calculator coverage matrix

| Calculator ID | Name | Topics | Variables solved for | Practice questions covered |
|---|---|---|---|---|
| `calc-batch-growth` | Batch growth and cell-factory sizing | growth-kinetics, applications-and-hazards | μ, g, N, N₀, t, t₀, n, P | q-growth-kinetics-1..4, q-applications-and-hazards-2 |
| `calc-molecular-clock` | rRNA molecular clock | microbial-taxonomy, evolution-and-gene-transfer | D, L, d, r, t | q-microbial-taxonomy-1, -2, -4 |
| `redox-free-energy-calculator` | Redox free energy | microbial-metabolism | G, n, E | q-microbial-metabolism-2 |
| `sab-association-calculator` | Sørensen association index | microbial-planet | S_AB, N_ij, N′_ij | q-microbial-taxonomy-3 (pairwise only) |
| `mutation-supply-calculator` | Mutation supply | evolution-and-gene-transfer | n, M, P, N, μ, t, g | q-evolution-and-gene-transfer-2 |
| `selection-on-resistance-calculator` | Selection on resistance | evolution-and-gene-transfer, antibiotics-and-resistance | p_t, p_0, s, g, t | q-evolution-and-gene-transfer-3 |
| `antibiotics-log-reduction-calculator` | Antibiotic log reduction | antibiotics-and-resistance | R, N₀, N_t, k, t | q-antibiotics-and-resistance-1, -2 |
| `resistance-lag-calculator` | Resistance lag | antibiotics-and-resistance | Δt, t_res, t_launch | q-antibiotics-and-resistance-4 |
| `biofilms-diffusion-time-calculator` | Biofilm diffusion time | biofilms | t, L, D | q-biofilms-1, -4 |
| `biofilms-log-reduction-calculator` | Biofilm log reduction | biofilms | Δ, N₀, N_t | q-biofilms-2 |
| `ocean-acidification-calculator` | Ocean acidification | carbon-and-climate | [H⁺]₁, [H⁺]₂, pH₁, pH₂ | q-carbon-and-climate-1 |
| `methanisation-stoichiometry-calculator` | Methanisation stoichiometry | microbial-metabolism, carbon-and-climate | n_H₂, n_CH₄, n_H₂O, n_CO₂ | q-carbon-and-climate-4 |
| `average-gene-length-calculator` | Average gene length | omics-and-microbiomes | L̄_gene, L_genome, n_genes | q-omics-and-microbiomes-1 |
| `shannon-diversity-calculator` | Shannon diversity | microbial-planet | H | q-microbial-planet-2 |

**Calculators with zero practice-question coverage:** `sab-association-calculator` (used in q-microbial-taxonomy-3 but only in pairwise form; the full S_AB matrix question is not directly solvable by the tool), `resistance-lag-calculator` (conceptual in q-antibiotics-and-resistance-4 but no numerical lag question).

---

## 4. Coverage gaps — questions no calculator can answer

The following practice questions are conceptual, interpretive, or explanatory and have no calculator equivalent. They require theory recall, mechanism reasoning, and argument construction.

### 4.1 Fully conceptual (no formula at all)

| ID | Topic | Why no calculator applies |
|---|---|---|
| `bio5-q-microbial-metabolism-1` | Microbial metabolism | Classify phototroph/chemotroph × autotroph/heterotroph; name energy routes; write balanced reactions and ATP yield — classification task, not computation |
| `bio5-q-microbial-planet-1` | Microbial planet | Early Earth atmosphere, carbon/energy/electron sources of first cells, cyanobacterial oxygenation — recall and explanation |
| `bio5-q-microbial-taxonomy-4` | Microbial taxonomy | Why rRNA is a molecular clock; two assumptions; d = 2rt; three lines of descent; why 'prokaryote' ≠ 'primitive'; branch length ≠ time — explanation with assumptions |
| `bio5-q-evolution-and-gene-transfer-1` | Evolution and gene transfer | Four HGT mechanisms (conjugation, transformation, transduction, GTAs); why HGT is faster than mutation; not directed by need — mechanism classification |
| `bio5-q-applications-and-hazards-3` | Applications and hazards | Koch's four postulates for S. pyogenes; causal logic; failure for viruses/intracellular organisms; plate-count anomaly; asymptomatic carriers — explanation |
| `bio5-q-applications-and-hazards-4` | Applications and hazards | Iron fertilisation stimulates Fe-limited primary production; Pseudo-nitzschia and domoic acid; excitotoxin mechanism; route to humans via shellfish — interpretation |
| `bio5-q-carbon-and-climate-2` | Carbon and climate | DMSP → DMS → CCN → albedo chain; feedback signs; calcification vs pH — mechanism chain |
| `bio5-q-carbon-and-climate-3` | Carbon and climate | GRF chlorophyll fold change; error-bar comparison; direct-mineral vs microbiome hypothesis; domoic acid / amnesic shellfish poisoning — graph reading and interpretation |
| `bio5-q-biofilms-4` | Biofilms | Why 24 s crossing time does not imply oxygenation; three biofilm zones; bulk measurements hide gradients; tolerance vs resistance — explanation |
| `bio5-q-antibiotics-and-resistance-3` | Antibiotics and resistance | PKS carbon bookkeeping; dead KS domain effect; extender modules for 14-carbon chain — derivation (no numeric inputs) |

### 4.2 Partially covered (calculator handles the arithmetic, not the interpretation)

| ID | Topic | Calculator role | What remains |
|---|---|---|---|
| `bio5-q-microbial-taxonomy-3` | Microbial taxonomy | `sab-association-calculator` computes pairwise S_AB only; full 4-pair matrix with chance baselines and ranking must be done by hand | Normalise by each pair's own baseline; rank by ratio; interpret grouping; fragility test |
| `bio5-q-microbial-planet-4` | Microbial planet | No calculator for plate-count anomaly (F = N_total/N_colonies) or Chao1 | Compute F = 60; Chao1 = 785; explain why ×60 cannot convert relative abundances to absolute counts; digester consequences |
| `bio5-q-evolution-and-gene-transfer-4` | Evolution and gene transfer | No calculator for kill-curve persisters | Compute kill rates per phase; total log reduction; persister fraction vs CFU fraction; regrowth time |
| `bio5-q-biofilms-2` | Biofilms | `biofilms-log-reduction-calculator` computes Δ from N₀, N_t | Interpret plateau as persister tail; tolerance vs resistance; single-cell imaging |
| `bio5-q-biofilms-3` | Biofilms | No calculator for MIC corrosion cell | Electron balance; Fe dissolution; H₂S and FeS precipitation; H₂ alternative; depth per year |
| `bio5-q-omics-and-microbiomes-2` | Omics and microbiomes | No calculator for plate-count anomaly | Undo dilution; F = 100; culturable fraction; missed cells |
| `bio5-q-omics-and-microbiomes-4` | Omics and microbiomes | No calculator | Metagenomics vs transcriptomics vs metabolomics (presence vs activity); MAG workflow; FMT steps and routes |

### 4.3 Gaps summary by topic

| Topic | Questions with no calculator | Questions with partial calculator support |
|---|---|---|
| Growth kinetics | 0 of 4 | 0 |
| Microbial taxonomy | 1 (`-4`) | 1 (`-3`, pairwise only) |
| Microbial metabolism | 1 (`-1`) | 0 |
| Carbon and climate | 2 (`-2`, `-3`) | 0 |
| Microbial planet | 3 (`-1`, `-3`, `-4`) | 1 (`-2`, Shannon only) |
| Omics and microbiomes | 3 (`-2`, `-4`, and `-3` is pure binary fission) | 0 |
| Biofilms | 3 (`-2`, `-3`, `-4`) | 1 (`-2`, Δ only) |
| Evolution and gene transfer | 2 (`-1`, `-4`) | 2 (`-2`, `-3`) |
| Antibiotics and resistance | 2 (`-3`, `-4`) | 2 (`-1`, `-2`) |
| Applications and hazards | 3 (`-1` is pure arithmetic but no calculator exists for post-harvest loss, `-3`, `-4`) | 1 (`-2`) |

---

## 5. Worked problem workflows — by question type

The exam uses five recurring question shapes (from `src/bio5/parts/exam.json`). Each workflow below gives the exact steps, the formulas to reach for, and the traps to avoid.

### Workflow A — Numerical calculation with the exponential growth model

**Applies to:** Exercise 5 (all six parts) and growth-kinetics practice questions.

**Formulas:** `μ = 0.693/g`, `N = N₀·e^(μ(t−t₀))`, `n = log₂(N/N₀)`, `log₁₀N = log₁₀N₀ + μt/2.303`.

**Calculator:** `calc-batch-growth`.

**Step-by-step:**

1. **Convert g to hours first.** 60 min = 1 h, 30 min = 0.5 h, 20 min = 1/3 h, 35 min = 0.583 h.
2. **Compute μ = 0.693/g.** Do not divide by minutes and label h⁻¹ (factor-of-60 error).
3. **Identify the unknown:**
   - Cells at time t: `N = N₀·e^(μt)` or `N = N₀·2^(t/g)`.
   - Inoculum for target at fixed time: `N₀ = N·e^(−μt)`; base-10 form `log₁₀N₀ = log₁₀N − μt/2.303`.
   - Time to target: `t = ln(N/N₀)/μ`.
   - Doublings: `n = log₂(N/N₀) = μt/ln 2`.
4. **Sanity-check:** N₀ below target; `t/g` agrees with `log₂(N/N₀)`; apply only inside exponential phase.

**Traps:** target is 10⁹ not 10⁸; 2.303 divides μt in the base-10 form; inoculum rearrangement uses `−μt`; log₁₀ slope × 2.303 = μ (never divide).

**Worked instance:** `bio5-q-growth-kinetics-1` — see section 2.1 walkthrough.

---

### Workflow B — Explain a mechanism with a named process

**Applies to:** 14 conceptual items (E3, E5, E12, E14, E16, B07, B11–B15, B18–B20).

**Step-by-step:**

1. **Lead with the named process** (e.g., "methanogenesis", "binary fission", "horizontal gene transfer").
2. **Cause → mechanism → consequence.** Name actor and substrate (methanogens need anaerobiosis + reduced carbon; SRB make H₂S inside the biofilm).
3. **Three labelled steps for evolution:** variation, gene flow, selection.
4. **Biofilms:** tie every phenotype to mechanism (EPS shield, slow-growing inner layer, diffusion-limited gradients).
5. **Give one concrete example per comparison side** when the question says "compare".

**Traps:** tolerance ≠ resistance (biofilms); 'prokaryote' ≠ 'primitive'; branch length ≠ time on Tree of Life; E13 wants the bet-hedging *advantage*, not just the mechanism.

**Worked instance:** `bio5-q-evolution-and-gene-transfer-1` — conjugation (pilus contact), transformation (free DNA), transduction (phage), GTAs (encoded particles); HGT delivers a ready-made gene in one event vs many generations of mutation + selection; not directed by need.

---

### Workflow C — Read a figure or spectrum, argue both sides

**Applies to:** B08 (IR spectra), E3 (growth curve), E15 (biofilm advantage/disadvantage), E5 (bacteria vs archaea vs eukaryotes), B10 (conserve biodiversity).

**Step-by-step:**

1. **Read the axis first** — wavenumber (cm⁻¹) in Fig. 1; compare where each gas absorbs, not peak height.
2. **Give one concrete example per side** when asked to compare.
3. **Growth curve:** name lag → exponential → stationary → death; harvest at the knick where maintenance cost exceeds product return.
4. **Do not build on water vapour** — the caption names three gases while a fourth H₂O trace is plotted.

**Traps:** reading a graph honestly — small changes inside error bars are not supported; don't overclaim.

**Worked instance:** `bio5-q-carbon-and-climate-3` — fold change 0.20/0.075 = 2.67 and 0.205/0.075 = 2.73 (~3× matches slide); Day 4→6 rise of 0.005 µg/L (2.5%) is inside the 0.10 µg/L error bars → plateaued; data cannot separate direct-mineral vs microbiome hypotheses.

---

### Workflow D — Propose a process, design, or field application

**Applies to:** B09 (methane mitigation), B10 (conserve biodiversity), B16 (biofilms in your field), B17 (control), B20 (two non-antibiotic controls).

**Step-by-step:**

1. **Name the intervention and its mechanism** (methanotrophy, anti-adhesion/PEG surfaces, MICC, biocontrol, lower selection pressure).
2. **Field-specific answers expected** — include reasoning, not only the application. For B16 pick your field: MIC on steel, fouling of cooling water, catheter infection, food spoilage.
3. **For B20 give two routes and justify each.** An approach that does not threaten survival selects less strongly for resistance.
4. **B09:** methanotrophy needs O₂, so it acts at the oxic–anoxic interface where CH₄ meets oxygen.

**Traps:** field-specific reasoning required; don't just name an application without justification.

---

### Workflow E — Name, recall, define

**Applies to:** E2 (three microbial groups), E8 (biotech uses), E9 (synthetic biology definition).

**Step-by-step:**

1. **Any three defensible groups:** bacteria, archaea, fungi, algae, protozoa, slime moulds, viruses — do not present one list as *the* answer.
2. **Uses:** one per category — engineered cell factories for drugs/proteins, food fermentation, bioremediation, biocontrol.
3. **Synthetic biology:** engineering or rewriting biological systems with designed parts and functions.
4. **Keep recall answers to one line** — marks are for correct naming.

**Traps:** none substantive; these are low-priority recall items.

---

## 6. How to use this document in the exam

1. **Identify the question type** (Calculation / Conceptual / Interpretation / Combination / Name-recall) using Workflows A–E above.
2. **Locate the topic** and read its per-topic section (Section 2) for the exact formulas and calculator.
3. **Match to a practice question** with the same ID pattern (e.g., `bio5-q-growth-kinetics-1`) and follow its worked walkthrough as a template.
4. **Use the calculator** listed in the coverage matrix for the arithmetic; do the interpretation and mechanism reasoning by hand.
5. **Check the traps list** in Section 1 before finalising any numerical answer.

**Source files read (not modified):**
- `src/bio5/module.json`, `src/bio5/topics.json`
- `src/bio5/parts/exam.json`
- `src/bio5/parts/practice-*.json` (10 files, 39 questions)
- `src/bio5/parts/formulas-*.json` (10 files, ~30 formulas)
- `src/bio5/calculators/*.js` (14 calculators)
