# BIO3 Exam Problem-Solving Workflows

**Module:** BIO3 — Proteins  
**Scope:** Folding, catalysis, binding, engineering, production, materials  
**Location:** `docs/exam-workflows/bio3-workflows.md`  
**Constraint:** Source files under `src/bio3/` are **not** modified. This document is documentation only.

---

## 1. Module Overview

### 1.1 What BIO3 covers

BIO3 is the protein module of the bioengineering course. It treats proteins as the central actors of cell function: they fold into structures, catalyse reactions, bind ligands and ions, act as channels and pumps, can be engineered by directed evolution, are produced biologically and chemically, are measured by mass spectrometry, and form materials (silk, amyloid, fibres, food proteins). The module asks the cross-cutting question: *how does digital DNA sequence become analog protein function?*

### 1.2 Topics

| # | Topic | Focus |
|---|-------|-------|
| T1 | `protein-structure-and-folding` | HP model, Levinthal paradox, chain entropy, marginal stability, folding funnel |
| T2 | `misfolding-and-aggregation` | HbS sickling, Flory-Huggins phase separation, critical chi, amyloid taxonomy |
| T3 | `entropic-elasticity` | Entropic force of Gaussian chains, Kuhn length/persistence length, ssDNA vs dsDNA |
| T4 | `protein-machines-and-allostery` | Nernst potential, ion transport free energy, Hill cooperative binding, Bohr effect |
| T5 | `enzyme-catalysis` | Transition-state barriers, Haber-Bosch vs nitrogenase, catalyst mass, Michaelis-Menten |
| T6 | `protein-engineering` | Library size, hit probability, sequence space, Arrhenius barrier lowering |
| T7 | `antibodies-and-antivenom` | LD50 victim counts, antivenom vial dosing, V(D)J diversity, nanobody vs IgG |
| T8 | `protein-production-and-turnover` | SPPS yield and species count, peptide m/z, top-down vs bottom-up MS, PROTAC, codon reassignment |
| T9 | `proteins-as-materials-and-food` | Self-assembly equilibrium, strength/toughness of fibres, metal-binding capacity, alternative proteins |
| T10 | `module-orientation-and-take-homes` | BIO2 recap, BIO3 take-homes, sequence→function, digital vs analog |

### 1.3 Inventory counts

| Item | Count |
|------|-------|
| Topics | 10 |
| Theory formulas (cards) | 27 |
| Calculator apps | 6 |
| Practice questions | 40 |
| Worked examples | ~40 (one or more per topic) |

### 1.4 Key equation reference (LaTeX)

Below is the master equation sheet, grouped by topic. Each equation lists the variables, units, and when to use it.

**T1 — Protein structure and folding**

Levinthal conformational state count:
```latex
N_{\mathrm{states}} = q^{n} = 3^{n} \approx 5 \times 10^{47}
```
Rearrangements:
```latex
n = \frac{\ln N_{\mathrm{states}}}{\ln q}, \qquad q = N_{\mathrm{states}}^{1/n}, \qquad \log_{10} N_{\mathrm{states}} = n\log_{10} q
```

Chain-entropy penalty on folding:
```latex
\Delta S_{\mathrm{folding}} = -n\,k_B\ln q \approx -110\,k_B \approx -0.91\,\mathrm{kJ\,mol^{-1}\,K^{-1}}
```
Per residue: `\Delta s_{\mathrm{res}} = -k_B\ln q`. Free-energy term: `-T\Delta S = n k_B T \ln q`.

Free energy of folding (marginal stability):
```latex
\Delta G_{\mathrm{folding}} = \Delta H_{\mathrm{folding}} - T\,\Delta S_{\mathrm{folding}} = \Delta H_{\mathrm{folding}} + n\,k_B T \ln q
```
Rearrangement: `T = (\Delta H - \Delta G)/\Delta S`; `\Delta G_{\mathrm{res}} = \Delta G/n`.

**T2 — Misfolding and aggregation**

Flory-Huggins lattice free energy of mixing:
```latex
\frac{\Delta G_{\mathrm{mix}}}{RT} = \phi_p\ln\phi_p + (1-\phi_p)\ln(1-\phi_p) + \chi\,\phi_p(1-\phi_p)
```
Rearrangement:
```latex
\chi = \frac{\Delta G_{\mathrm{mix}}/(RT) - \phi_p\ln\phi_p - (1-\phi_p)\ln(1-\phi_p)}{\phi_p(1-\phi_p)}
```

Critical interaction parameter:
```latex
\chi_c \approx \frac{1}{2}\left(1 + \frac{1}{\sqrt{N}}\right), \qquad N \approx \frac{1}{(2\chi_c - 1)^2}
```

HbS polymerisation (cooperative, two-state limit):
```latex
n\,\mathrm{HbS(deoxy)} \rightleftharpoons [\mathrm{HbS}]_n, \qquad c_T = c + n[\mathrm{HbS}]_n
```
Above `c^*`: `c \approx c^*`, `c_{\mathrm{poly}} = c_T - c^* \approx c_T - c^*`, fibre concentration `[HbS]_n = c_{\mathrm{poly}}/n`, fraction polymerised `f_{\mathrm{poly}} = (c_T - c^*)/c_T`.

**T3 — Entropic elasticity**

Entropic force of a Gaussian chain:
```latex
f = -k_B T\,\frac{3R}{N l^{2}} = -k_{\mathrm{spring}} R, \qquad k_{\mathrm{spring}} = \frac{3 k_B T}{N l^{2}}, \qquad \sqrt{\langle R^{2}\rangle} = l\sqrt{N}
```
with `l = 2p`, `N = L/l`, so `N l^2 = 2 L p`. Entropy loss:
```latex
S(R) - S(0) = -\frac{3 k_B R^{2}}{2 N l^{2}}
```

ssDNA vs dsDNA force ratio (same `L`, same `R`):
```latex
\frac{f_{\mathrm{ss}}}{f_{\mathrm{ds}}} = \frac{N_{\mathrm{ds}} l_{\mathrm{ds}}^{2}}{N_{\mathrm{ss}} l_{\mathrm{ss}}^{2}} = \frac{p_{\mathrm{ds}}}{p_{\mathrm{ss}}}
```

**T4 — Protein machines and allostery**

Nernst reversal potential:
```latex
E_{\mathrm{ion}} = \Delta\psi = \frac{RT}{zF}\ln\frac{[\mathrm{ion}]_{\mathrm{out}}}{[\mathrm{ion}]_{\mathrm{in}}}
```
Base-10 shortcut for monovalent ions at 25 °C: `E = 59\,\mathrm{mV}\,\log_{10}([ion]_{out}/[ion]_{in})`.

Free energy of transporting an ion:
```latex
\Delta G_{\mathrm{pump}} = RT\ln\frac{[\mathrm{ion}]_{\mathrm{in}}}{[\mathrm{ion}]_{\mathrm{out}}} + zF\Delta\psi
```

Hill cooperative binding:
```latex
\theta = \frac{p_{\mathrm{O}_2}^{\,n}}{P_{50}^{\,n} + p_{\mathrm{O}_2}^{\,n}}
```
Rearrangements:
```latex
p_{\mathrm{O}_2} = P_{50}\left(\frac{\theta}{1-\theta}\right)^{1/n}, \qquad P_{50} = p_{\mathrm{O}_2}\left(\frac{1-\theta}{\theta}\right)^{1/n}, \qquad \ln\frac{\theta}{1-\theta} = n\ln\frac{p_{\mathrm{O}_2}}{P_{50}}
```

**T5 — Enzyme catalysis**

Barrier-to-rate (transition-state theory):
```latex
k = A\exp\left(-\frac{\Delta G^{\ddagger}}{RT}\right), \qquad \frac{k_{\mathrm{fwd}}}{k_{\mathrm{rev}}} = \exp\left(\frac{\Delta G^{\ddagger}_{\mathrm{rev}} - \Delta G^{\ddagger}_{\mathrm{fwd}}}{RT}\right), \qquad \Delta\Delta G^{\ddagger} = RT\ln\frac{k_2}{k_{-2}}, \qquad \Delta E_a = RT\ln(\text{speedup})
```

Haber-Bosch vs nitrogenase energy per mole NH₃:
```latex
E_{\mathrm{HB}} = \frac{E_{\mathrm{ton}}\,M_{\mathrm{NH_3}}}{m_{\mathrm{ton}}}, \qquad E_{\mathrm{Nase}} = \frac{n_{\mathrm{ATP}}}{n_{\mathrm{NH_3}}}\,q_{\mathrm{ATP}}\,k_B T
```

Catalyst mass for a production target:
```latex
m_{\mathrm{cat}} = \frac{n_{\mathrm{NH_3}}}{a} = \frac{\dot{m}_{\mathrm{NH_3}}}{M_{\mathrm{NH_3}}\,a}
```

Michaelis-Menten (E + S ⇌ ES → E + P):
```latex
v = k_2[ES] = \frac{k_2[E]_T[S]}{K_M + [S]}, \qquad K_M = \frac{k_{-2} + k_2}{k_1}
```
`V_{\max} = k_2[E]_T`; `k_{\mathrm{cat}} = k_2`; Lineweaver-Burk: `1/v = (K_M/V_{\max})(1/[S]) + 1/V_{\max}`.

**T6 — Protein engineering**

Mutant library size:
```latex
N_{\mathrm{single}} = L\,n_{\mathrm{alt}}, \qquad N_{\mathrm{double}} = \binom{L}{2}\,n_{\mathrm{alt}}^{2}, \qquad N_{\mathrm{total}} = N_{\mathrm{single}} + N_{\mathrm{double}} + 1
```

Directed evolution hits:
```latex
N_{\mathrm{hits}} = N\,p, \qquad P_{\mathrm{hit}} = 1 - (1-p)^N, \qquad N_{\min} = \left\lceil\frac{\ln(1-P_{\mathrm{target}})}{\ln(1-p)}\right\rceil
```

Sequence space:
```latex
N_{\mathrm{aa}}(n) = 20^{n}, \qquad N_{\mathrm{DNA}}(n) = 4^{n}, \qquad \frac{N_{\mathrm{aa}}}{N_{\mathrm{DNA}}} = 5^{n}
```

Arrhenius barrier lowering:
```latex
k = A e^{-E_a/(RT)}, \qquad \frac{k_2}{k_1} = \exp\left[-\frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)\right], \qquad \Delta E_a = RT\ln\left(\frac{k_2}{k_1}\right)
```

**T7 — Antibodies and antivenom**

LD50 victim count:
```latex
m_{\mathrm{lethal}} = \frac{m_{\mathrm{venom}}}{\mathrm{LD}_{50}}, \qquad N = \left\lceil\frac{m_{\mathrm{lethal}}}{m_{\mathrm{victim}}}\right\rceil
```

Antivenom vial dose:
```latex
\bar{M} = \frac{\sum_i w_i M_i}{\sum_i w_i}, \qquad n_{\mathrm{toxin}} = \frac{m_{\mathrm{venom}}}{\bar{M}}, \qquad m_{\mathrm{Ab}} = r\,n_{\mathrm{toxin}}\,M_{\mathrm{Ab}}, \qquad N_{\mathrm{vials}} = \left\lceil\frac{m_{\mathrm{Ab}}}{m_{\mathrm{vial}}}\right\rceil
```
with `r = 4` (antibodies per toxin), `M_Ab = 150000 g/mol` (IgG).

V(D)J recombination:
```latex
N_{\mathrm{heavy}} = V_H\,D_H\,J_H, \qquad N_{\mathrm{light}} = V_\kappa J_\kappa + V_\lambda J_\lambda, \qquad N_{\mathrm{Ab}} = N_{\mathrm{heavy}} \times N_{\mathrm{light}}
```

**T8 — Protein production and turnover**

SPPS yield and species:
```latex
Y(n) = (Y_{\mathrm{coupling}})^n = (0.99)^n, \qquad n_{\max} = \left\lfloor\frac{\ln Y_{\mathrm{target}}}{\ln Y_{\mathrm{coupling}}}\right\rfloor, \qquad N_{\mathrm{species}} = 2^{n}
```

Peptide mass and m/z:
```latex
M = \sum_{i=1}^{n} M_i - (n-1)\,M_{\mathrm{H_2O}}, \qquad z = z_N + z_C + \sum_j z_j, \qquad \frac{m}{z} = \frac{M + z\,m_p}{z} = \frac{M}{z} + m_p
```

Molar mass / moles / molecules / mass:
```latex
M = kDa \times 1000, \qquad n = \frac{mass}{M}, \qquad N = n\,N_A, \qquad N_A = 6.022 \times 10^{23}
```

PROTAC turnover:
```latex
c_{\mathrm{degraded}} = c_{\mathrm{PROTAC}} \times \mathrm{TON}, \qquad c_{\min} = \frac{c_{\mathrm{target}}}{\mathrm{TON}}
```

**T9 — Proteins as materials and food**

Self-assembly free energy and equilibrium:
```latex
\Delta G = \Delta H - T\Delta S, \qquad K_{\mathrm{eq}} = \exp\left(-\frac{\Delta G^{\circ}}{RT}\right), \qquad \Delta G^{\circ} = -RT\ln K_{\mathrm{eq}}, \qquad f_{\mathrm{assembled}} = \frac{K_{\mathrm{eq}}}{1 + K_{\mathrm{eq}}}
```

Strength and toughness of a fibre:
```latex
\sigma = \frac{F_{\max}}{A}, \qquad U = \int_{0}^{\varepsilon_{\mathrm{f}}} \sigma(\varepsilon)\,d\varepsilon, \qquad F_{\max} = \sigma A, \qquad U = \frac{1}{2}\sigma\varepsilon_{\mathrm{f}} \text{ (linear case)}
```

Metal-binding capacity:
```latex
C = w_p\,s\,\frac{M_{\mathrm{metal}}}{M_{\mathrm{protein}}}, \qquad m_{\mathrm{metal}} = C\,m_{\mathrm{fibre}}
```

---

## 2. Per-Topic Sections

For each topic below: **Theory formulas** → **Calculator** → **Practice questions** → **General procedure** → **Worked example walkthrough**.

---

### 2.1 Topic T1 — Protein Structure and Folding

#### Theory formulas

| Formula ID | Name | Priority | When to use |
|------------|------|----------|-------------|
| `bio3-f-protein-structure-and-folding-levinthal-state-count` | Levinthal conformational state count `q^n` | high | "How many conformations?" / Levinthal paradox / exhaustive search limits |
| `bio3-f-protein-structure-and-folding-folding-entropy-penalty` | Chain-entropy penalty `ΔS = -n k_B ln q` | high | Entropy cost of folding / how it scales with chain length |
| `bio3-f-protein-structure-and-folding-folding-free-energy` | Free energy of folding `ΔG = ΔH - TΔS` | medium | Marginal stability / melting temperature / stability per residue |

#### Calculator

None of the 6 calculators maps directly to T1 formulas (no dedicated calculator app for Levinthal / folding free energy). Computations are done by hand with the formula sheet above.

#### Practice questions (4)

| ID | Type | Difficulty | Formula IDs |
|----|------|------------|-------------|
| `bio3-q-protein-structure-and-folding-1` | Interpretation | easy | — |
| `bio3-q-protein-structure-and-folding-2` | Calculation | medium | levinthal-state-count |
| `bio3-q-protein-structure-and-folding-3` | Calculation | hard | folding-entropy-penalty, folding-free-energy |
| `bio3-q-protein-structure-and-folding-4` | Explanation | medium | folding-entropy-penalty, folding-free-energy |

#### General procedure (T1)

1. **Identify the model**: HP (hydrophobic/polar) classification vs Levinthal counting vs free-energy balance.
2. **HP classification**: assign each residue to H (nonpolar: Gly, Val, Leu, Trp, Pro, …) or P (polar/charged: Ser, Asn, Lys, Glu, …). Net charge = sum of formal charges at the given pH.
3. **Levinthal count**: `N_states = q^n`; take base-10 logs for magnitude: `log10 N = n log10 q`. Search time = `N_states / rate`. Convert seconds to years (`1 yr = 3.156 × 10^7 s`). Invert: `n_max = ln(N_allowed) / ln q`.
4. **Entropy penalty**: `ΔS_folding = -n k_B ln q`; per residue `Δs_res = -k_B ln q`; free-energy cost `-TΔS = n k_B T ln q`.
5. **Free energy balance**: `ΔG = ΔH - TΔS`. Since `ΔS < 0`, `-TΔS > 0` opposes folding. Stability per residue `ΔG/n`. Melting temperature `T_m = ΔH/ΔS` (where ΔG = 0).
6. **Interpretation**: small negative ΔG = marginally stable; forces nearly cancel (H-bonds self-cancelling; hydrophobic effect is a solvent effect).

#### Worked example walkthrough (T1, Q3)

Given: 240-residue enzyme, `q = 4`, `ΔH_folding = -860 kJ/mol`, T-independent, `k_B = 8.314 J/(mol·K)`.

(a) Configurational entropy lost:
```latex
\Delta S_{\mathrm{folding}} = -n k_B \ln q = -240 \times 8.314 \times \ln 4 = -2.766 \times 10^3\,\mathrm{J/(mol\cdot K)}
```
Per residue: `-2766 / 240 = -11.5 J/(mol·K)`.

(b) Free-energy cost at 298 K:
```latex
-T\Delta S = -(298)(-2.766) = +824.3\,\mathrm{kJ/mol}
```

(c) `ΔG = ΔH - TΔS = -860 + 824.3 = -35.7 kJ/mol`. Per residue: `-35.7/240 = -0.15 kJ/mol`. Driving force per residue `T|ΔS|/n = 3.43 < |ΔH|/n = 3.58 kJ/mol`, margin only `0.15 kJ/mol` per residue.

(d) Melting temperature:
```latex
T_m = \frac{\Delta H}{\Delta S} = \frac{-860}{-2.766} = 311\,\mathrm{K} \approx 38^{\circ}\mathrm{C}
```

(e) Stability vs one H-bond: `35.7/22.5 = 1.6` H-bonds. A 10 K warming costs `dΔG/dT × 10 = -ΔS × 10 = 27.7 kJ/mol` = 78% of total stability; 13 K warming reaches `T_m`.

**Key trap**: entropy carries `K^{-1}`; `-TΔS` is positive and opposes folding. Small negative ΔG means marginally stable, not unstable.

---

### 2.2 Topic T2 — Misfolding and Aggregation

#### Theory formulas

| Formula ID | Name | Priority | When to use |
|------------|------|----------|-------------|
| `bio3-f-misfolding-and-aggregation-lattice-mixing-free-energy` | Flory-Huggins `ΔG_mix/(RT)` | high | Phase separation / demixing verdict at a given `φ_p`, `χ` |
| `bio3-f-misfolding-and-aggregation-critical-chi` | Critical `χ_c ≈ ½(1 + 1/√N)` | medium | Chain length effect on aggregation |
| `bio3-f-misfolding-and-aggregation-hbs-polymerisation` | HbS critical concentration & mass balance | high | Sickling threshold / fraction polymerised |

#### Calculator

None dedicated (hand calculation with formula sheet).

#### Practice questions (4)

| ID | Type | Difficulty | Formula IDs |
|----|------|------------|-------------|
| `bio3-q-misfolding-and-aggregation-1` | Explanation | easy | hbs-polymerisation |
| `bio3-q-misfolding-and-aggregation-2` | Calculation | medium | hbs-polymerisation |
| `bio3-q-misfolding-and-aggregation-3` | Calculation | medium | lattice-mixing-free-energy |
| `bio3-q-misfolding-and-aggregation-4` | Interpretation | hard | lattice-mixing-free-energy, critical-chi |

#### General procedure (T2)

1. **Flory-Huggins**: compute entropy terms `φ_p ln φ_p + (1-φ_p) ln(1-φ_p)` (always negative) and enthalpy term `χ φ_p (1-φ_p)`. Sum → `ΔG_mix/(RT)`. Negative = single phase; positive = demixes. Convert to J/mol: multiply by `RT`.
2. **Critical chi**: `χ_c = ½(1 + 1/√N)`. Long chains → `χ_c` barely above ½ (demix easily). Short peptides → larger `χ_c` (need poorer solvent).
3. **HbS sickling**: above `c^*`, free tetramer pinned at `c = c^*`. `c_poly = c_T - c^*`. Fibre concentration `[HbS]_n = c_poly / n`. Fraction polymerised `f = (c_T - c^*)/c_T`. Below `c^*`: 0% polymerised.
4. **90% polymerised**: free 10% = `c^*`, so `c_T = c^*/0.10 = 10 c^*`.
5. **Amyloid taxonomy**: cross-β architecture — strands perpendicular to fibril axis, H-bond ladder along axis, bundle of ~10-14 twisted protofilaments. IDRs aggregate by nucleation+growth (no unfolding needed); β-sheet-rich folded proteins must dissociate/unfold first.
6. **Prion difference**: misfolded PrP* templates conversion of native PrP — conformation is contagious.

#### Worked example walkthrough (T2, Q2)

Given: `c^* = 0.18 mM`, `c_T = 0.75 mM`, `n = 40`, `M = 64500 g/mol`.

Since `c_T > c^*`, free tetramer pinned: `c = 0.18 mM`.
`c_poly = c_T - c^* = 0.75 - 0.18 = 0.57 mM`.
Fibre concentration: `[HbS]_n = 0.57/40 = 0.01425 mM = 14.25 μM`.
Fraction polymerised: `f = 0.57/0.75 = 0.76 = 76%`.
Dilution to `c_T = 0.12 mM < c^*`: fibres dissolve, `f = 0%`.
90% polymerised: `c_T = c^*/0.10 = 1.8 mM`.
Mass polymerised: `0.57 × 10^{-3} mol/L × 64500 g/mol = 36.8 g/L`.
Reoxygenation hides Val6 patch → fibres dissolve → cell unsickles.

**Key trap**: `0.57 mM` is tetramer equivalents, not fibre concentration (divide by `n`). Free tetramer remains present above `c^*`.

---

### 2.3 Topic T3 — Entropic Elasticity

#### Theory formulas

| Formula ID | Name | Priority | When to use |
|------------|------|----------|-------------|
| `bio3-f-entropic-elasticity-entropic-force` | Entropic force `f = 3 k_B T R / (N l^2)` | high | Force to hold chain at extension R / spring constant / coil size |
| `bio3-f-entropic-elasticity-ss-vs-ds-dna-force` | ss vs ds DNA force ratio `p_ds/p_ss` | high | Comparing ssDNA and dsDNA stiffness |

#### Calculator

None dedicated (hand calculation). (Calculator 02 "stretch-force" is listed in topics but the closest match is the entropic-force formula; computations done manually.)

#### Practice questions (4)

| ID | Type | Difficulty | Formula IDs |
|----|------|------------|-------------|
| `bio3-q-entropic-elasticity-1` | Calculation | easy | entropic-force |
| `bio3-q-entropic-elasticity-2` | Derivation | medium | entropic-force |
| `bio3-q-entropic-elasticity-3` | Interpretation | medium | entropic-force, ss-vs-ds-dna-force |
| `bio3-q-entropic-elasticity-4` | Explanation | hard | entropic-force |

#### General procedure (T3)

1. **Kuhn segments**: `l = 2p`, `N = L/l`, `N l^2 = L l = 2 L p`. Convert nm² to m² (`1 nm² = 10^{-18} m²`).
2. **Coil size**: `R_rms = l√N = √(N l²)`.
3. **Spring constant**: `k_spring = 3 k_B T / (N l²)`. Holding force: `|f| = k_spring R = 3 k_B T R / (N l²)`.
4. **Entropy loss**: `ΔS = -3 k_B R² / (2 N l²)` per molecule; multiply by `N_A` for J/(mol K).
5. **ss vs ds ratio**: `f_ss/f_ds = p_ds/p_ss` (same `L`, same `R`). `N` does NOT cancel between molecules — `N l² = 2 L p` is the combination that matters.
6. **Validity**: Gaussian regime requires `R << L`. Near full extension (`R → L`), elasticity becomes enthalpic (bond stretching), force no longer ∝ T.

#### Worked example walkthrough (T3, Q3)

Given: `L = 1000 nm`, `p_ds = 50 nm`, `p_ss = 3.0 nm`, `R = 300 nm`, `T = 298 K`.

dsDNA: `l_ds = 100 nm`, `N_ds = 10`, `N_ds l_ds² = 10 × 10⁴ = 10⁵ nm² = 10^{-13} m²`.
ssDNA: `l_ss = 6.0 nm`, `N_ss = 167`, `N_ss l_ss² = 167 × 36 = 6.0 × 10³ nm² = 6.0 × 10^{-15} m²`.

Force: `|f| = 3 k_B T R / (N l²)`.
Numerator: `3 × 1.38 × 10^{-23} × 298 × 300 × 10^{-9} = 3.70 × 10^{-27} N·m²`.
`|f_ds| = 3.70 × 10^{-27} / 10^{-13} = 3.70 × 10^{-14} N = 37 fN`.
`|f_ss| = 3.70 × 10^{-27} / (6.0 × 10^{-15}) = 6.17 × 10^{-13} N = 0.62 pN`.

Ratio: `f_ss/f_ds = 16.7 = p_ds/p_ss = 50/3.0`.

Trustworthiness: dsDNA coil size `R_rms = 100 × √10 = 316 nm`, so `R = 300 nm` is near natural size (Gaussian law valid). ssDNA coil size `R_rms = 6.0 × √167 = 78 nm`, so `R = 300 nm` is 3.9× coil size — extrapolation, true force > 0.62 pN.

**Key trap**: `l = 2p`, not `p` (using `p` changes `N l²` by factor 4). `N` doesn't cancel between molecules. Benchmark is each chain's own coil size, not contour length.

---

### 2.4 Topic T4 — Protein Machines and Allostery

#### Theory formulas

| Formula ID | Name | Priority | When to use |
|------------|------|----------|-------------|
| `bio3-f-protein-machines-and-allostery-nernst-reversal-potential` | Nernst reversal potential | high | Voltage at which selective channel current reverses |
| `bio3-f-protein-machines-and-allostery-pump-free-energy` | Free energy of ion transport | medium | Pump cost / proton motive force / ATP synthase energy |
| `bio3-f-protein-machines-and-allostery-hill-cooperative-binding` | Hill equation `θ` | high | Cooperative binding / Bohr effect / P50 shifts |

#### Calculator

None dedicated (hand calculation with formula sheet).

#### Practice questions (4)

| ID | Type | Difficulty | Formula IDs |
|----|------|------------|-------------|
| `bio3-q-protein-machines-and-allostery-1` | Calculation | medium | nernst-reversal-potential, pump-free-energy |
| `bio3-q-protein-machines-and-allostery-2` | Interpretation | easy | hill-cooperative-binding |
| `bio3-q-protein-machines-and-allostery-3` | Estimation | hard | pump-free-energy |
| `bio3-q-protein-machines-and-allostery-4` | Explanation | medium | hill-cooperative-binding |

#### General procedure (T4)

1. **Nernst**: `E = (RT/zF) ln([ion]_out/[ion]_in)`. For anions (`z = -1`) the sign flips. Base-10: `E = 59 mV log10(out/in)` per decade at 25 °C. `E_ion` is the reversal potential of a perfectly selective channel, NOT the resting potential.
2. **Driving force**: `ΔG = RT ln([ion]_in/[ion]_out) + zFΔψ`. Negative → spontaneous inward movement. Sign convention: `Δψ = ψ_in - ψ_out`.
3. **Hill**: `θ = (pO₂/P50)^n / (1 + (pO₂/P50)^n)`. Compute ratio `r = pO₂/P50`, then `r^n`, then `θ = r^n/(1+r^n)`. Invert: `pO₂ = P50 (θ/(1-θ))^{1/n}`.
4. **Bohr effect**: low pH raises P50 (curve shifts right, affinity falls), `n` unchanged. O₂ released per tetramer = `4 × Δθ`.
5. **ATP synthase / c-ring**: 10 H⁺ per rotation, 3 ATP per rotation → `10/3 ≈ 3.33 H⁺ per ATP`. Energy per H⁺ × `10/3` = cost per ATP. Compare with `ΔG_ATP ≈ -50 kJ/mol`.

#### Worked example walkthrough (T4, Q3)

Given: `[H+]_out = 20 nM`, `[H+]_in = 100 nM`, `Δψ = -180 mV`, c-ring 10 subunits, F1 3 sites, `ΔG_hyd = -50 kJ/mol`, `RT = 2500 J/mol`, `F = 96485 C/mol`.

(a) Pump H+ from inside to outside:
Chemical: `RT ln(out/in) = 2500 × ln(20/100) = 2500 × (-1.609) = -4.02 kJ/mol`.
Electrical: `zF(ψ_out - ψ_in) = (+1)(96485)(0.180) = +17.37 kJ/mol`.
Total: `ΔG_out = -4.02 + 17.37 = +13.35 kJ/mol`.

(b) Stoichiometry: `10/3 = 3.33 H⁺ per ATP`. Cost: `13.35 × 3.33 = 44.5 kJ/mol ATP`.

(c) Compare: `50 - 44.5 = +5.5 kJ/mol` surplus (11% margin). Proton motive force: `13.35 kJ/mol / 96485 C/mol = 0.138 V = 138 mV`.

**Key trap**: convert mV to V; use correct ratio for outward term; compare per-proton cost with per-ATP energy using the `10/3` stoichiometry.

---

### 2.5 Topic T5 — Enzyme Catalysis

#### Theory formulas

| Formula ID | Name | Priority | When to use |
|------------|------|----------|-------------|
| `bio3-f-enzyme-catalysis-barrier-rate` | Barrier-to-rate `k = A exp(-ΔG‡/RT)` | high | Rate from barrier / rate ratio from barrier difference |
| `bio3-f-enzyme-catalysis-energy-per-mole-ammonia` | Haber-Bosch vs nitrogenase energy | high | Energy efficiency comparison per mole NH₃ |
| `bio3-f-enzyme-catalysis-catalyst-mass` | Catalyst mass for production target | medium | Catalyst sizing from activity per gram |
| `bio3-f-enzyme-catalysis-michaelis-menten` | Michaelis-Menten rate law | high | Enzyme rate at given [S], [E]_T |
| `bio3-f-enzyme-catalysis-barrier-rate-ratio` | Rate-constant ratio from barrier difference | medium | Which direction is faster / factor |

#### Calculator

`enzyme-barrier-rate` (01-barrier-rate.js): computes forward/reverse rate constants, rate ratio, barrier difference, barrier to remove for a speed-up. Topic: `enzyme-catalysis`.

#### Practice questions (6)

| ID | Type | Difficulty | Formula IDs |
|----|------|------------|-------------|
| `bio3-q-enzyme-catalysis-1` | Calculation | easy | barrier-rate |
| `bio3-q-enzyme-catalysis-2` | Explanation | medium | barrier-rate |
| `bio3-q-enzyme-catalysis-3` | Calculation | hard | barrier-rate, energy-per-mole-ammonia, catalyst-mass |
| `bio3-q-enzyme-catalysis-4` | Interpretation | hard | barrier-rate |
| `bio3-q-enzyme-catalysis-5` | Calculation | medium | michaelis-menten |
| `bio3-q-enzyme-catalysis-6` | Interpretation | hard | barrier-rate-ratio |

#### General procedure (T5)

1. **Barrier-to-rate**: `k_fwd/k_rev = exp((ΔG‡_rev - ΔG‡_fwd)/RT)`. Lower barrier → faster rate. Each `RT` (≈2.5 kJ/mol at 298 K) = one factor of `e ≈ 2.7`. Barrier difference of 15 kJ/mol = 6 × RT = `e^6 ≈ 400`.
2. **Barrier lowering for speed-up**: `ΔE_a = RT ln(speedup)`. Tenfold speed-up = `RT ln 10 ≈ 5.7 kJ/mol`.
3. **Catalyst never changes ΔG, K_eq, or products** — only the barrier (rate). Speeds both directions equally.
4. **Haber-Bosch vs nitrogenase**: compute `E_HB` (kJ/mol from GJ/ton) and `E_Nase` (8 ATP × 12 kBT × 2.5 kJ/mol = 240 kJ/mol per NH₃). Compare ratio.
5. **Catalyst mass**: `m_cat = n_NH3 / a`; convert tons → g → mol → µmol before dividing by activity (µmol/g/h).
6. **Michaelis-Menten**: `K_M = (k_{-2} + k_2)/k_1` (NOT `k_{-2}/k_1` — that's just K_d). `V_max = k_2[E]_T`. `v = V_max[S]/(K_M + [S])`. At `[S] = K_M`, `v = V_max/2`. Above `K_M`, gains saturate (diminishing returns).
7. **Energy diagram**: measure each barrier from its own valley. Moving a valley can switch which step is rate-limiting. `k_fwd/k_rev` of one step = equilibrium constant of that step. Lowering a transition state raises both forward and reverse rates equally — K_eq unchanged.

#### Worked example walkthrough (T5, Q5)

Given: `k1 = 8.0 × 10^5 L/(mol·s)`, `k_{-2} = 1.6 × 10^2 s^{-1}`, `k_2 = 4.0 × 10^2 s^{-1}`, `[E]_T = 0.50 μmol/L`, `[S] = 2.0 mmol/L`.

`K_M = (1.6 × 10^2 + 4.0 × 10^2) / (8.0 × 10^5) = 5.6 × 10^2 / 8.0 × 10^5 = 7.0 × 10^{-4} mol/L = 0.70 mmol/L`.
`V_max = k_2[E]_T = 4.0 × 10^2 × 5.0 × 10^{-7} = 2.0 × 10^{-4} mol/(L·s)`.
`v = 2.0 × 10^{-4} × (2.0 × 10^{-3}) / (7.0 × 10^{-4} + 2.0 × 10^{-3}) = 2.0 × 10^{-4} × 0.741 = 1.48 × 10^{-4} ≈ 1.5 × 10^{-4} mol/(L·s)`.

90% of V_max: `[S] = 9 K_M = 6.3 mmol/L`.
Rate at 6.0 mM: `v = 2.0 × 10^{-4} × (6.0 × 10^{-3}) / (7.0 × 10^{-4} + 6.0 × 10^{-3}) = 1.8 × 10^{-4}`. Factor: `1.8/1.5 = 1.2`.

**Key trap**: `K_M ≠ k_{-2}/k_1` (must include `k_2`). Mixing μmol/L with mol/L shifts by 10⁶. Above `K_M`, more substrate gives diminishing returns.

---

### 2.6 Topic T6 — Protein Engineering

#### Theory formulas

| Formula ID | Name | Priority | When to use |
|------------|------|----------|-------------|
| `bio3-f-protein-engineering-library-size` | Mutant library size `N_single`, `N_double` | high | Library size to cover all single/double mutants |
| `bio3-f-protein-engineering-library-hits` | Hits `N p`, probability `1-(1-p)^N` | high | Library sizing / confidence of finding a hit |
| `bio3-f-protein-engineering-sequence-space` | `20^n` vs `4^n`, ratio `5^n` | medium | Protein vs DNA sequence space |
| `bio3-f-protein-engineering-arrhenius` | Arrhenius barrier lowering `ΔE_a = RT ln(speedup)` | medium | How much barrier to remove for speed-up |

#### Calculator

None dedicated (hand calculation). (Calculator 01 barrier-rate can support Arrhenius computations indirectly.)

#### Practice questions (4)

| ID | Type | Difficulty | Formula IDs |
|----|------|------------|-------------|
| `bio3-q-protein-engineering-1` | Explanation | easy | library-size |
| `bio3-q-protein-engineering-2` | Calculation | medium | library-size |
| `bio3-q-protein-engineering-3` | Interpretation | medium | library-hits |
| `bio3-q-protein-engineering-4` | Calculation | hard | arrhenius |

#### General procedure (T6)

1. **Library size**: `N_single = L × n_alt` (one position × one replacement). `N_double = C(L,2) × n_alt²` (unordered position pairs; pair (3,7) = (7,3)). `n_alt = 19` (20 amino acids minus wild type). `N_total = N_single + N_double + 1` (include parent).
2. **Hits**: `N_hits = N p` (expected count, NOT probability). `P_hit = 1 - (1-p)^N ≈ 1 - e^{-Np}`. For 90% confidence: `N = ln(0.10)/ln(1-p)`, round up.
3. **Sequence space**: `N_aa = 20^n`, `N_DNA = 4^n`, ratio `5^n`. Per position: 20 choices (protein) vs 4 (DNA) = 5× freedom.
4. **Arrhenius**: `ΔE_a = RT ln(speedup)` at fixed T. Two-temperature: `E_a = R ln(k_2/k_1) / (1/T_1 - 1/T_2)`. Absolute temperature in kelvin.
5. **Stability trade**: losing 2 H-bonds costs 40-50 kJ/mol stability (~16-21 kT), far exceeding typical catalytic gains. Compensating mutations needed.
6. **Phage display**: genotype-phenotype linkage (gene in phage DNA, protein on surface). Pan at the target pH (all contact steps at pH 4). Limitation: panning selects binders, not catalysts.

#### Worked example walkthrough (T6, Q4)

Given: `k = 2.0 × 10^{-4} s^{-1}` at 278 K, `k = 2.0 × 10^{-3} s^{-1}` at 328 K.

(a) `E_a = R ln(k_2/k_1) / (1/T_1 - 1/T_2)`.
`1/278 - 1/328 = 50/(278 × 328) = 5.483 × 10^{-4} K^{-1}`.
`E_a = 8.314 × ln(10) / (5.483 × 10^{-4}) = 34.9 kJ/mol`.

(b) `k(293 K) = k_1 exp[-E_a/R × (1/293 - 1/278)] = 2.0 × 10^{-4} × e^{0.7734} = 4.33 × 10^{-4} s^{-1}`.

(c) 30× faster at 293 K: `ΔE_a = RT ln(30) = 2.436 × 3.401 = 8.29 kJ/mol`. `E_a(variant) = 34.9 - 8.3 = 26.6 kJ/mol`. `k_new = 30 × 4.33 × 10^{-4} = 1.30 × 10^{-2} s^{-1}`.

(d) Two H-bonds lost cost 40-50 kJ/mol = 16-21 kT at 293 K → folded population drops by 10⁸-10⁹. Not acceptable without compensating mutations.

**Key trap**: use absolute temperature (293 K, not 20 °C). Keep E_a in kJ/mol with R = 0.008314 kJ/(mol·K).

---

### 2.7 Topic T7 — Antibodies and Antivenom

#### Theory formulas

| Formula ID | Name | Priority | When to use |
|------------|------|----------|-------------|
| `bio3-f-antibodies-and-antivenom-ld50-victim-count` | LD50 lethal body mass & victim count | high | How many victims one bite can kill |
| `bio3-f-antibodies-and-antivenom-antivenom-vial-dose` | Antivenom vial dose | high | How many vials of antivenom to give |

#### Calculator

`dose` (03-dose.js): computes antivenom dose — average toxin molar mass, moles of toxin, antibody mass, number of vials. Topic: `antibodies-and-antivenom`.

#### Practice questions (4)

| ID | Type | Difficulty | Formula IDs |
|----|------|------------|-------------|
| `bio3-q-antibodies-and-antivenom-1` | Calculation | easy | ld50-victim-count |
| `bio3-q-antibodies-and-antivenom-2` | Calculation | medium | antivenom-vial-dose |
| `bio3-q-antibodies-and-antivenom-3` | Explanation | medium | — |
| `bio3-q-antibodies-and-antivenom-4` | Interpretation | hard | antivenom-vial-dose |

#### General procedure (T7)

1. **LD50**: `m_lethal = m_venom / LD50` (total body mass the bite is lethal for). `N = floor(m_lethal / m_victim)` — round DOWN (only whole animals).
2. **Antivenom dose**: average molar mass `M̄ = Σ w_i M_i / Σ w_i` — normalise over the relevant (toxin) share only, NOT 100%. `n_toxin = m_venom / M̄`. Use delivered venom mass (e.g. 50% yield or 35% yield), not maximum. `m_Ab = r × n_toxin × M_Ab` with `r = 4`. `N_vials = ceil(m_Ab / m_vial)` — round UP.
3. **V(D)J**: heavy chain `V × D × J`; light chains `V × J` (kappa + lambda, add them); total specificities = heavy × light.
4. **Nanobody vs IgG**: mass ratio includes stoichiometry: `(4/6) × (150/12) = 8.3`, not just `150/12 = 12.5`. Vial count follows vial content, not molecular size.

#### Worked example walkthrough (T7, Q2)

Given: 300 mg max, 35% delivered → 105 mg = 0.105 g. Composition: MP 60 kDa/24%, SP 32 kDa/14%, PLA2 15 kDa/6%, disintegrins 10 kDa/16%, lectins 30 kDa/15%, non-relevant 25%.

Relevant share: `100 - 25 = 75%`.
`M̄ = (60×24 + 32×14 + 15×6 + 10×16 + 30×15) / 75 = 2588/75 = 34.5 kDa = 34500 g/mol`.
`n_toxin = 0.105 / 34500 = 3.04 × 10^{-6} mol`.
`m_IgG = 4 × 3.04 × 10^{-6} × 150000 = 1.83 g`.
`N_vials = ceil(1.83/1) = 2` vials.

What-if full 300 mg: `m_IgG = 5.22 g` → 6 vials. What-if 1:2 ratio: `0.91 g` → 1 vial (ruled out).

**Key trap**: normalise by 75% not 100%; use delivered 105 mg not 300 mg; round vials UP; 1:2 ratio is theoretical and never reached.

---

### 2.8 Topic T8 — Protein Production and Turnover

#### Theory formulas

| Formula ID | Name | Priority | When to use |
|------------|------|----------|-------------|
| `bio3-f-protein-production-and-turnover-sp-peptide-yield` | SPPS yield `Y = Y_c^n`, species `2^n` | high | Longest peptide at purity target / species count |
| `bio3-f-protein-production-and-turnover-peptide-mass-to-charge` | Peptide mass & m/z | high | Peptide molar mass / charge / m/z from sequence |
| (none) | Molar mass / moles / molecules / mass | medium | kDa ↔ M ↔ n ↔ N ↔ mass via Avogadro |
| (none) | PROTAC turnover | medium | Target degraded = PROTAC × TON |
| (none) | Codon reassignment (amber UAG) | medium | Non-natural amino acid incorporation |

#### Calculator

`mass-mz` (04-mass-mz.js): peptide mass and charge from sequence; m/z. Topic: `protein-production-and-turnover`.
`peptide-mz` (05-peptide-mz.js): sequence → residue mass sum + charge from pH; m/z. Topic: `protein-production-and-turnover`.
`molar-mass-molecules` (06-molar-mass.js): kDa ↔ M ↔ n ↔ N ↔ mass. Topic: `protein-production-and-turnover`.

#### Practice questions (4)

| ID | Type | Difficulty | Formula IDs |
|----|------|------------|-------------|
| `bio3-q-protein-production-and-turnover-1` | Calculation | easy | sp-peptide-yield |
| `bio3-q-protein-production-and-turnover-2` | Derivation | medium | peptide-mass-to-charge |
| `bio3-q-protein-production-and-turnover-3` | Interpretation | medium | peptide-mass-to-charge |
| `bio3-q-protein-production-and-turnover-4` | Explanation | hard | — |

#### General procedure (T8)

1. **SPPS**: `Y = (Y_c)^n`; `n_max = floor(ln Y_target / ln Y_c)`. Strict inequality: "more than 50%" means Y > 0.5, so check `0.99^69 < 0.5`. `n` couplings → `n+1` residues. `N_species = 2^n` (each step: success or fail).
2. **Peptide mass**: `M = Σ M_i (free aa) - (n-1) × M_H2O` (n-1 peptide bonds, n-1 waters). Do NOT subtract n waters.
3. **Charge**: very acidic (low) pH: `z = 1 + #Lys + #Arg + #His`. Very basic (high) pH: `z = 1 + #Asp + #Glu`. Protonated groups neutral (COOH) at low pH; deprotonated (COO⁻) at high pH.
4. **m/z**: `m/z = (M + z × m_p) / z = M/z + m_p`, `m_p = 1.007`. Add protons then divide by charge.
5. **Neighbouring charge states**: `Δ(m/z) = M / (z(z+1))`; proton terms cancel. Use spacing ratio to assign charges.
6. **Moles/molecules**: `M = kDa × 1000`; `n = mass/M`; `N = n × N_A`; `N_A = 6.022 × 10^{23}`.
7. **PROTAC**: `c_degraded = c_PROTAC × TON`; `c_min = c_target / TON`. PROTAC is catalytic (released and reused), not stoichiometric.
8. **Codon reassignment**: amber UAG (rarest stop, ~0.03% in E. coli, ~300/genome). Orthogonality both directions; block native suppressor tRNA; evolve synthetase by directed evolution.

#### Worked example walkthrough (T8, Q2)

Given: peaks at m/z = 662.72, 331.86, 221.58. Same species, three charge states.

Spacings: `Δ1 = 662.72 - 331.86 = 330.86`; `Δ2 = 331.86 - 221.58 = 110.28`. Ratio: `330.86/110.28 = 3.00`.
For charges 1+, 2+, 3+: rule gives `M/2` and `M/6`, ratio 3. So peaks are z = 1, 2, 3.
`M = 2 × Δ1 = 661.72 g/mol`; check `M = 6 × Δ2 = 661.68`. `M ≈ 661.7 g/mol`.

Verify with WATER: free aa sum = 204.227 + 89.094 + 119.119 + 147.130 + 174.201 = 733.771. 5 residues → 4 peptide bonds → 4 waters: `M = 733.771 - 4 × 18.015 = 661.711 g/mol`. Match.

**Key trap**: peaks are one protein at three charge states (not three different peptides). 5 residues = 4 waters, not 5. m/z falls as charge rises.

---

### 2.9 Topic T9 — Proteins as Materials and Food

#### Theory formulas

| Formula ID | Name | Priority | When to use |
|------------|------|----------|-------------|
| `bio3-f-proteins-as-materials-and-food-self-assembly-equilibrium` | Self-assembly `ΔG`, `K_eq` | high | Assembly favourability / fraction assembled |
| `bio3-f-proteins-as-materials-and-food-strength-toughness` | Strength & toughness of fibre | medium | Fibre strength / work to break |
| `bio3-f-proteins-as-materials-and-food-metal-binding-capacity` | Metal-binding capacity | medium | Pb²⁺/Hg²⁺/Cd²⁺ uptake by fibre |

#### Calculator

None dedicated (hand calculation with formula sheet).

#### Practice questions (4)

| ID | Type | Difficulty | Formula IDs |
|----|------|------------|-------------|
| `bio3-q-proteins-as-materials-and-food-1` | Calculation | medium | self-assembly-equilibrium |
| `bio3-q-proteins-as-materials-and-food-2` | Calculation | medium | strength-toughness |
| `bio3-q-proteins-as-materials-and-food-3` | Estimation | hard | metal-binding-capacity |
| `bio3-q-proteins-as-materials-and-food-4` | Interpretation | easy | self-assembly-equilibrium |

#### General procedure (T9)

1. **Self-assembly**: `ΔG° = ΔH - TΔS` (convert ΔS to kJ). `K_eq = exp(-ΔG°/RT)`. Fraction assembled `f = K_eq/(1+K_eq)`. Melting temperature `T_c = ΔH/ΔS` (where ΔG = 0). Units: ΔG in J/mol inside exp.
2. **Strength/toughness**: `σ = F_max/A` (original area, circular: `A = πd²/4`). `U = ∫σ dε` = area under stress-strain curve. Split into geometric pieces (triangle + trapezium). `U = ½σε_f` only for linear-to-failure. `F_max = σ_max × A`.
3. **Metal binding**: `C = w_p × s × M_metal / M_protein` (g metal / g dry fibre). Normalise by protein fraction `w_p`. Working capacity = measured occupancy × theoretical. `m_metal = C × m_fibre`.
4. **Hierarchical fibres**: load transfer to stiffer elements + slip at weak interfaces → strong AND tough. Spinning process sets solid properties (kinetic product of duct conditions), not sequence alone.
5. **Amyloid as material**: cross-β order (strands ⊥ axis, H-bond ladder ∥ axis, ~10-14 filaments/bundle) → strong tough fibre despite disease association.
6. **Alternative proteins**: cell culture, recombinant microbial, fungal (mycoprotein), insect — all bypass raising whole animals but still use plant-derived carbon/feed.

#### Worked example walkthrough (T9, Q3)

Given: 8 sites/protein, M_protein = 50000 g/mol, fibre 35% protein, M(Pb) = 207.2 g/mol.

(a) Sites per g protein: `8/50000 = 1.60 × 10^{-4} mol`. Pb per g protein: `1.60 × 10^{-4} × 207.2 = 0.03315 g = 33.2 mg`. Per g dry fibre: `0.35 × 33.2 = 11.6 mg Pb/g dry fibre`.

(b) Occupancy: `9.0/11.6 = 0.78 = 78%`.

(c) Lead to remove: `4.0 L × (0.20 - 0.020) mg/L = 0.72 mg`. Fibre needed: `0.72 / 9.0 = 0.080 g = 80 mg` (use working capacity 9.0, not theoretical 11.6).

(d) Buried/sterically blocked sites inaccessible; competition with other ions; fouling.

**Key trap**: capacity per g dry fibre (not per g protein); use measured working capacity for batch sizing (under-dosing otherwise).

---

### 2.10 Topic T10 — Module Orientation and Take-Homes

#### Theory formulas

No dedicated formulas (conceptual topic). Related: sequence-space (`5^n`) and Michaelis-Menten (`v = k_2[E]_T[S]/(K_M + [S])`).

#### Calculator

None.

#### Practice questions (2)

| ID | Type | Difficulty | Formula IDs |
|----|------|------------|-------------|
| `bio3-q-module-orientation-and-take-homes-1` | Explanation | easy | — |
| `bio3-q-module-orientation-and-take-homes-2` | Explanation | medium | sequence-space, michaelis-menten |

#### General procedure (T10)

1. **BIO2 take-homes**: (i) central dogma DNA → RNA → protein, transcription/translation consume energy (proofread); (ii) gene expression tightly regulated (subset of genes at any time); (iii) genomes sequenced and precisely edited → cure genetic diseases, generate novel organisms.
2. **BIO3 take-homes**: (i) proteins are versatile/functionally diverse (machines, catalysts, channels; improvable by directed evolution); (ii) proteins as nutrients, increasingly non-animal sources for sustainability; (iii) proteins as materials (mechanical + chemical functionality; amyloid, bone, spider silk).
3. **Link**: BIO3 takes BIO2 message (iii) — sequencing/editing hands us the sequence — and asks what the sequence becomes (digital DNA → analog protein function).
4. **Sequence → function**: 20 amino acids vs 4 nucleotides → `5^n` more protein sequences than DNA sequences. Sequence fixes rate constants, but rate depends on solution conditions ([S], [E]_T, pH, T). DNA has no concentration/folding environment; organism = DNA + functional cell (egg).

#### Worked example walkthrough (T10, Q2)

(a) `N_aa/N_DNA = 20^120 / 4^120 = 5^120 = 10^{120 × 0.69897} = 10^{83.88} = 7.5 × 10^{83}`. Individually: `N_aa = 1.3 × 10^{156}`, `N_DNA = 1.8 × 10^{72}`.

(b) `V_max = k_2[E]_T = 100 × 10^{-6} = 10^{-4} mol/(L·s)`.
At `[S] = 0.10 mM = 10^{-4} M`, `K_M = 5 × 10^{-4} M`: `v = 10^{-4} × 10^{-4}/(5 × 10^{-4} + 10^{-4}) = 1.7 × 10^{-5}`.
At `[S] = 10 mM = 10^{-2} M`: `v = 10^{-4} × 10^{-2}/(5 × 10^{-4} + 10^{-2}) = 9.5 × 10^{-5}`.
Factor: `9.5 × 10^{-5} / 1.7 × 10^{-5} = 5.7`. Same sequence, different solution → different rate. Information (sequence) is concentration-independent; function (rate) is not.

(c) Organism ≠ DNA alone: DNA carries no concentration, folding environment, or machinery. Need DNA + functional cell (ribosome, chaperones, partners, modifications).

**Key trap**: `5^120` counts possible sequences, not functional ones (almost none fold). DNA alone is insufficient — need the cellular hardware.

---

## 3. Calculator Coverage Matrix

| Topic | Calculator app(s) | Calculator ID(s) | Coverage | Notes |
|-------|-------------------|------------------|----------|-------|
| T1 Protein structure & folding | — | — | None | Hand calculation only |
| T2 Misfolding & aggregation | — | — | None | Hand calculation only |
| T3 Entropic elasticity | stretch-force | `02-stretch-force.js` | Partial | Entropic force computations |
| T4 Protein machines & allostery | — | — | None | Hand calculation only |
| T5 Enzyme catalysis | enzyme-barrier-rate | `01-barrier-rate.js` | Partial | Barrier → rate, ratios, speed-up |
| T6 Protein engineering | — | — | None | Hand calculation only |
| T7 Antibodies & antivenom | dose | `03-dose.js` | Partial | Antivenom vial dosing |
| T8 Protein production & turnover | mass-mz, peptide-mz, molar-mass-molecules | `04-mass-mz.js`, `05-peptide-mz.js`, `06-molar-mass.js` | Full | Peptide m/z, molar mass/molecules |
| T9 Proteins as materials & food | — | — | None | Hand calculation only |
| T10 Module orientation | — | — | None | Conceptual topic |

**Coverage summary:** 6 of 10 topics have at least one calculator; 4 topics (T1, T2, T4, T6, T9) require hand calculation. T8 has the most complete coverage (3 calculators). T5 has 1 calculator covering barrier/rate computations but not Michaelis-Menten directly.

### 3.1 Calculator → topic mapping

| Calculator | File | Topic ID(s) | Variables covered |
|------------|------|-------------|-------------------|
| Enzyme barrier & rate | `01-barrier-rate.js` | `enzyme-catalysis` | ΔG‡fwd, ΔG‡rev, RT, A, k, k_rev, k_ratio, ΔΔG‡, speedup, ΔEₐ |
| Entropic stretch force | `02-stretch-force.js` | `entropic-elasticity` | (formula: f = 3k_BTR/(Nl²), ratio p_ds/p_ss) |
| Antivenom dose | `03-dose.js` | `antibodies-and-antivenom` | m_lethal, N_victims, M̄, n_toxin, m_Ab, N_vials |
| Peptide mass-mz | `04-mass-mz.js` | `protein-production-and-turnover` | M, z, m/z from free aa masses |
| Peptide m/z | `05-peptide-mz.js` | `protein-production-and-turnover` | M_res, z from sequence + pH; m/z = (M + z·m_p)/z |
| Molar mass & molecules | `06-molar-mass.js` | `protein-production-and-turnover` | kDa, M, n, N, mass via N_A |

---

## 4. Gaps — Questions No Calculator Can Answer

The following question types and topics lack dedicated calculator support and must be solved by hand with the formula sheet:

### 4.1 Topics with no calculator coverage

- **T1 Protein structure & folding**: Levinthal count, entropy penalty, folding free energy, melting temperature — all hand calculation.
- **T2 Misfolding & aggregation**: Flory-Huggins phase separation, critical chi, HbS sickling mass balance — all hand calculation.
- **T4 Protein machines & allostery**: Nernst potential, ion transport free energy, Hill binding, Bohr effect — all hand calculation.
- **T6 Protein engineering**: library size, hit probability, sequence space, Arrhenius barrier lowering — all hand calculation.
- **T9 Proteins as materials & food**: self-assembly equilibrium, strength/toughness, metal-binding capacity — all hand calculation.
- **T10 Module orientation**: conceptual explanations — no computation.

### 4.2 Question types requiring hand derivation

| Type | Example Q IDs | Why no calculator |
|------|---------------|-------------------|
| Derivation (show entropy from Gaussian probability) | `bio3-q-entropic-elasticity-2` | Calculator gives final formula, not derivation steps |
| Mechanism explanation (Zn²⁺ carbonic anhydrase) | `bio3-q-enzyme-catalysis-2` | Qualitative mechanism, not numeric |
| Interpretation of energy diagrams | `bio3-q-enzyme-catalysis-4`, `bio3-q-enzyme-catalysis-6` | Requires reading valleys/peaks, not just plugging numbers |
| Top-down vs bottom-up MS decision | `bio3-q-protein-production-and-turnover-3` | Conceptual workflow choice |
| PROTAC + codon reassignment | `bio3-q-protein-production-and-turnover-4` | Multi-part mechanistic explanation |
| Phage display workflow | `bio3-q-protein-engineering-1` | Procedural explanation, not numeric |
| V(D)J diversity + class switching | `bio3-q-antibodies-and-antivenom-3` | Combinatorial + conceptual |
| Vevox poll mock data | `bio3-q-proteins-as-materials-and-food-4` | Data interpretation, not computation |
| BIO2/BIO3 take-home messages | `bio3-q-module-orientation-and-take-homes-1` | Conceptual recall |

### 4.3 Recommended gap remediation

For exam prep, students should:
1. Memorise the 27 formula cards (LaTeX + variables + units) in Section 1.4.
2. Practice hand calculation for T1, T2, T4, T6, T9 using the general procedures in Section 2.
3. Use the 6 calculators to verify numeric answers for T3, T5, T7, T8.
4. Memorise the common mistakes listed under each formula card — these are the examiner's traps.

---

## 5. Worked Problem Workflows

This section gives step-by-step procedures for each major question type, in a form you can follow during an exam.

### 5.1 Workflow W1 — Levinthal conformational count (T1)

**Trigger**: Question asks "how many conformations" or "how long would exhaustive search take" for a chain of `n` residues with `q` conformations each.

**Steps:**
1. Compute `log10 N_states = n × log10 q`.
2. `N_states = 10^(log10 N_states)`.
3. Search time `t = N_states / rate` (rate in states/second).
4. Convert `t` to years: `t_years = t / (3.156 × 10^7)`.
5. Compare to age of universe (`1.4 × 10^10` yr): ratio = `t_years / 1.4 × 10^{10}`.
6. Invert for max chain: `n_max = ln(N_allowed) / ln q`, where `N_allowed = rate × time_available`.

**Example**: `n = 60`, `q = 5`, rate = 10⁹/s.
`log10 N = 60 × 0.699 = 41.94`, `N = 8.67 × 10^{41}`.
`t = 8.67 × 10^{32} s = 2.75 × 10^{25} yr`. Ratio to universe age ≈ 2 × 10¹⁵.
`n_max` for 60 s: `ln(6 × 10^{10}) / ln 5 = 24.82/1.609 = 15.4 → 15 residues`.

---

### 5.2 Workflow W2 — Flory-Huggins phase separation verdict (T2)

**Trigger**: Question gives `φ_p`, `χ`, `T` and asks whether solution mixes or demixes.

**Steps:**
1. Compute entropy term: `φ_p ln φ_p + (1-φ_p) ln(1-φ_p)` (always negative).
2. Compute enthalpy term: `χ φ_p (1-φ_p)`.
3. Sum: `ΔG_mix/(RT)`. Negative → single phase; positive → demixes.
4. Convert to J/mol: `ΔG_mix = (ΔG_mix/(RT)) × R × T`.
5. Cross-check with critical chi: `χ_c = -[φ_p ln φ_p + (1-φ_p) ln(1-φ_p)] / [φ_p(1-φ_p)]`. Demixing needs `χ > χ_c`.

**Example**: `φ_p = 0.05`, `χ = 3.40`, `T = 298 K`.
Entropy: `0.05(-2.996) + 0.95(-0.0513) = -0.1985`. Enthalpy: `3.40 × 0.05 × 0.95 = 0.1615`. Sum: `-0.0370`. `ΔG_mix = -0.0370 × 8.314 × 298 = -91.7 J/mol < 0` → single phase.
`χ_c = 0.1985/0.0475 = 4.18`. `χ = 3.40 < 4.18` → confirms mixing.

---

### 5.3 Workflow W3 — HbS sickling mass balance (T2)

**Trigger**: Question gives `c^*`, `c_T`, `n` (tetramers per fibre), asks for free concentration, polymerised amount, fibre concentration, or fraction.

**Steps:**
1. Check regime: if `c_T > c^*`, free tetramer pinned at `c = c^*`. If `c_T ≤ c^*`, no fibres (`f = 0%`).
2. `c_poly = c_T - c^*` (tetramer equivalents in fibres).
3. Fibre concentration: `[HbS]_n = c_poly / n`.
4. Fraction polymerised: `f = c_poly / c_T = (c_T - c^*) / c_T`.
5. For target fraction `f_target`: `c_T = c^* / (1 - f_target)`. E.g. 90% → `c_T = 10 c^*`.
6. Mass: `mass = c_poly × M` (convert mM to mol/L, multiply by g/mol).

---

### 5.4 Workflow W4 — Entropic force on a Gaussian chain (T3)

**Trigger**: Question gives `L`, `p` (or `l`), `T`, `R` and asks for force, spring constant, coil size, or entropy loss.

**Steps:**
1. `l = 2p` (Kuhn length = 2 × persistence length).
2. `N = L/l`. Compute `N l² = L × l = 2 L p`. Convert nm² → m².
3. Coil size: `R_rms = l √N`.
4. Spring constant: `k_spring = 3 k_B T / (N l²)`.
5. Holding force: `|f| = k_spring × R`.
6. Entropy loss: `ΔS = -3 k_B R² / (2 N l²)` per molecule; × N_A for J/(mol K).
7. ss vs ds ratio: `f_ss/f_ds = p_ds/p_ss` (same `L`, same `R`).
8. Check validity: `R << L` for Gaussian regime; if `R ≈ L`, force is enthalpic, not entropic.

---

### 5.5 Workflow W5 — Nernst potential and ion transport (T4)

**Trigger**: Question gives ion concentrations inside/outside, `T`, `z`, `Δψ` and asks for reversal potential or driving force.

**Steps:**
1. Thermal voltage: `RT/F` (≈ 25.9 mV at 25 °C).
2. Nernst: `E = (RT/zF) ln([ion]_out/[ion]_in)`. For anions (`z = -1`) sign flips.
3. Driving force (inward): `ΔG = RT ln([ion]_in/[ion]_out) + zFΔψ`. Negative → spontaneous inward.
4. Base-10 shortcut: `E = 59 mV × log10(out/in)` per decade (monovalent, 25 °C).
5. Remember: `E_ion` is reversal potential of a perfectly selective channel, not resting potential. `Δψ = ψ_in - ψ_out`.

---

### 5.6 Workflow W6 — Hill binding and Bohr effect (T4)

**Trigger**: Question gives `P50`, `n`, `pO₂` and asks for saturation, or asks about pH shift.

**Steps:**
1. Ratio: `r = pO₂ / P50`.
2. `r^n = exp(n × ln r)`.
3. Saturation: `θ = r^n / (1 + r^n)`.
4. Invert for target `θ`: `pO₂ = P50 × (θ/(1-θ))^(1/n)`.
5. Bohr effect: low pH → P50 rises (curve shifts right, affinity falls), `n` unchanged. O₂ released per tetramer = `4 × Δθ`.
6. Myoglobin: `n = 1`, hyperbola, no cooperativity.

---

### 5.7 Workflow W7 — Barrier-to-rate and rate ratios (T5)

**Trigger**: Question gives activation barriers in kJ/mol and asks for rate ratio, speed-up, or barrier to remove.

**Steps:**
1. Barrier difference: `ΔΔG‡ = ΔG‡_rev - ΔG‡_fwd` (reverse minus forward).
2. Rate ratio: `k_fwd/k_rev = exp(ΔΔG‡ / RT)`. `RT ≈ 2.5 kJ/mol` at 298 K.
3. Each `RT` = one factor of `e ≈ 2.7`. 15 kJ/mol = 6 × RT = `e^6 ≈ 400`.
4. Barrier to remove for speed-up: `ΔE_a = RT × ln(speedup)`. Tenfold = `2.5 × 2.303 = 5.7 kJ/mol`.
5. Catalyst never changes `ΔG`, `K_eq`, or products — only barrier/rate. Speeds both directions equally.
6. Measure each barrier from its own valley (preceding state).

---

### 5.8 Workflow W8 — Michaelis-Menten rate (T5)

**Trigger**: Question gives `k1`, `k_{-2}`, `k_2`, `[E]_T`, `[S]` and asks for rate, `K_M`, or `V_max`.

**Steps:**
1. `K_M = (k_{-2} + k_2) / k_1` (NOT `k_{-2}/k_1` alone).
2. `V_max = k_2 × [E]_T`.
3. `v = V_max × [S] / (K_M + [S])`. Keep units consistent (convert μmol/L → mol/L, mM → M).
4. Check: at `[S] = K_M`, `v = V_max/2`. Above `K_M`, diminishing returns.
5. For target fraction `f × V_max`: `[S] = K_M × f/(1-f)`. E.g. 90% → `[S] = 9 K_M`.
6. Lineweaver-Burk: `1/v = (K_M/V_max)(1/[S]) + 1/V_max` for reading parameters from a plot.

---

### 5.9 Workflow W9 — Mutant library size and hits (T6)

**Trigger**: Question gives `L`, `n_alt` (usually 19), asks for library size; or gives `p`, `N`, asks for expected hits or confidence.

**Steps:**
1. `N_single = L × n_alt`.
2. `N_double = C(L,2) × n_alt² = [L(L-1)/2] × n_alt²`. Pair (3,7) = (7,3) — unordered.
3. `N_total = N_single + N_double + 1` (include parent).
4. Expected hits: `N_hits = N × p` (expected count, not probability).
5. Probability of ≥1 hit: `P_hit = 1 - (1-p)^N ≈ 1 - e^{-Np}`.
6. For confidence `P_target`: `N = ln(1 - P_target) / ln(1-p)`, round up.
7. Sequence space context: `N_aa = 20^n`, `N_DNA = 4^n`, ratio `5^n`. Real libraries sample a tiny slice.

---

### 5.10 Workflow W10 — LD50 victim count and antivenom vials (T7)

**Trigger**: Question gives venom mass, LD50, victim mass (LD50 part); or venom composition, injected mass, antibody stoichiometry, vial content (vial part).

**LD50 steps:**
1. `m_lethal = m_venom / LD50` (total body mass lethal at LD50).
2. `N = floor(m_lethal / m_victim)` — round DOWN.
3. Invert for dose: `m_venom = LD50 × m_body`.

**Antivenom vial steps:**
1. Relevant share: `w_rel = 100% - non_relevant%`. Normalise by `w_rel`, not 100%.
2. `M̄ = Σ w_i M_i / w_rel`.
3. Use delivered venom mass (e.g. 50% or 35% of max), not maximum.
4. `n_toxin = m_venom / M̄`.
5. `m_Ab = r × n_toxin × M_Ab` with `r = 4`, `M_Ab = 150000 g/mol`.
6. `N_vials = ceil(m_Ab / m_vial)` — round UP.
7. What-ifs: scale linearly with venom mass; theoretical 1:2 ratio gives half the antibody but is never reached.

---

### 5.11 Workflow W11 — SPPS yield and peptide m/z (T8)

**SPPS steps:**
1. `Y = (Y_c)^n`. Require `Y > Y_target` (strict inequality).
2. `n_max = floor(ln Y_target / ln Y_c)`. Check `n` and `n+1` against threshold.
3. `n` couplings → `n+1` residues.
4. `N_species = 2^n` (each step: success or fail).

**Peptide mass/m/z steps:**
1. `M = Σ M_i (free aa) - (n-1) × M_H2O`. Subtract `n-1` waters, NOT `n`.
2. Charge: acidic pH → `z = 1 + #Lys + #Arg + #His`. Basic pH → `z = 1 + #Asp + #Glu`.
3. `m/z = (M + z × m_p) / z`, `m_p = 1.007`.
4. Neighbouring charge states: `Δ(m/z) = M / (z(z+1))`. Use spacing ratio to assign z.
5. Verify against sequence: recompute `M` from free aa masses and subtract `(n-1)` waters.

---

### 5.12 Workflow W12 — Self-assembly equilibrium and fibre properties (T9)

**Self-assembly steps:**
1. `ΔG° = ΔH - TΔS` (ΔS in kJ/(mol·K)).
2. `K_eq = exp(-ΔG°/RT)`. ΔG° in J/mol inside exp.
3. Fraction assembled: `f = K_eq / (1 + K_eq)`.
4. Melting temperature: `T_c = ΔH / ΔS` (where ΔG = 0).

**Strength/toughness steps:**
1. `σ = F_max / A`. Circular: `A = πd²/4` (original area).
2. `U = ∫σ dε` = area under curve. Split into triangle + trapezium pieces.
3. `U = ½ σ ε_f` only for linear-to-failure.
4. `F_max = σ_max × A`.

**Metal-binding steps:**
1. `C = w_p × s × M_metal / M_protein` (g/g dry fibre).
2. Normalise by protein fraction `w_p`.
3. Working capacity = measured occupancy × theoretical.
4. `m_metal = C × m_fibre`.

---

### 5.13 Workflow W13 — PROTAC and codon reassignment (T8)

**PROTAC steps:**
1. PROTAC = warhead - linker - E3 binder. Forms ternary complex.
2. E3 ligase polyubiquitinates target → proteasome degrades → PROTAC released.
3. `c_degraded = c_PROTAC × TON`. `c_min = c_target / TON`.
4. PROTAC is catalytic (reused), not stoichiometric. Saving factor = TON.

**Codon reassignment steps:**
1. Reassign amber UAG (rarest stop, ~0.03% in E. coli, ~300/genome).
2. Orthogonality both directions: orthogonal aaRS doesn't charge host tRNAs; host aaRS doesn't charge orthogonal tRNA.
3. Block/delete native suppressor tRNA (competes for UAG).
4. Evolve synthetase by directed evolution (random mutagenesis + selection for charging the new amino acid).

---

## 6. Common Exam Traps (by topic)

| Topic | Trap | Correct approach |
|-------|------|------------------|
| T1 | Adding TΔS instead of subtracting; dropping entropy sign | `-TΔS` is positive (opposes folding). Small negative ΔG = marginally stable, not unstable. |
| T1 | Confusing state count with time | Time = count × time per state. |
| T2 | Treating log terms as positive in Flory-Huggins | Log terms (entropy) are always negative; only χ term can push sum positive. |
| T2 | Calling 0.57 mM the fibre concentration | It's tetramer equivalents; divide by `n` for fibre concentration. |
| T3 | Using `p` where `l` belongs | `l = 2p`. Using `p` changes `Nl²` by factor 4 (absolute force) — ratio unchanged if consistent. |
| T3 | Cancelling `N` between ss and ds | `N` differs; `Nl² = 2Lp` is the combination. |
| T4 | `E_ion` = resting potential | `E_ion` is for a perfectly selective channel; resting potential needs Goldman-Hodgkin-Katz. |
| T4 | Sign errors with anions (`z = -1`) | Sign flips. Ratio must be out/in. |
| T5 | `K_M = k_{-2}/k_1` | That's K_d only. `K_M = (k_{-2} + k_2)/k_1`. |
| T5 | Mixing μmol/L with mol/L | Shifts rate by 10⁶. Keep units consistent. |
| T5 | Catalyst changes ΔG/K_eq | Catalyst changes only barrier/rate; ΔG, K_eq, products unchanged. |
| T6 | Counting position pairs as ordered | (3,7) = (7,3). Use C(L,2), not L×(L-1). |
| T6 | Using 20 alternatives instead of 19 | Wild-type residue is not an alternative. |
| T6 | `Np` as a probability | `Np` is expected count; `1-(1-p)^N` is probability of ≥1 hit. |
| T7 | Normalising molar mass by 100 instead of relevant share | Divide by toxin share (e.g. 75% or 93.24%), not 100%. |
| T7 | Using max venom instead of delivered | Use actual injected mass (e.g. 35% of max). |
| T7 | Theoretical 1:2 antibody ratio | Never reached; use 4:1. |
| T7 | Rounding vials down | Round UP (partial vial can't be given). |
| T8 | Subtracting `n` waters instead of `n-1` | `n` residues = `n-1` peptide bonds = `n-1` waters. |
| T8 | `z = 1` at acidic pH for peptides with Lys | N-terminus + Lys = z = 2. |
| T8 | Peaks = different peptides | Three peaks can be one protein at z = 1, 2, 3. m/z falls as z rises. |
| T9 | Capacity per g protein instead of per g dry fibre | Multiply by protein fraction `w_p`. |
| T9 | Toughness = stress × strain | Only for linear curve. Use area under full curve (triangle + trapezium). |
| T9 | Using theoretical capacity for batch sizing | Use measured working capacity (under-doses otherwise). |
| T10 | `5^120` = functional complexity | Counts sequences only; almost none fold. |
| T10 | DNA alone sufficient for organism | Need DNA + functional cell (egg) as hardware. |

---

## 7. Revision Checklist

Before the exam, verify you can:

- [ ] State all 27 formula cards from memory (LaTeX + variables + units)
- [ ] Identify which formula applies to each practice question
- [ ] Run hand calculations for T1, T2, T4, T6, T9 (no calculator)
- [ ] Use the 6 calculators to verify T3, T5, T7, T8 numeric answers
- [ ] Explain the mechanism behind each worked example (not just the number)
- [ ] Spot each common trap listed in Section 6
- [ ] Derive the entropy of a Gaussian chain from `P(R)` (W2-type derivation)
- [ ] Assign charge states from neighbouring m/z peaks (spacing rule)
- [ ] Explain why a catalyst speeds both directions equally and never changes K_eq
- [ ] Explain why phage display selects binders, not catalysts
- [ ] Explain why DNA alone cannot reconstruct an organism

---

**End of document.** This workflow guide covers all 10 BIO3 topics, 27 formula cards, 6 calculators, 40 practice questions, and the complete set of step-by-step exam procedures. Source files under `src/bio3/` were not modified.
