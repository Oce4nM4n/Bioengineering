# BIO3 Exam Problem-Solving Workflows

**Module:** BIO3 — Proteins  
**Scope:** Folding, catalysis, binding, engineering, production, materials  
**Location:** `docs/exam-workflows/bio3-workflows.md`  
**Constraint:** Source files under `src/bio3/` are **not** modified. This document is documentation only.

---

# Section 1 — Module Overview & Exam Structure

## 1.1 What BIO3 covers

BIO3 is the protein module of the bioengineering course. It treats proteins as the central actors of cell function: they fold into structures, catalyse reactions, bind ligands and ions, act as channels and pumps, can be engineered by directed evolution, are produced biologically and chemically, are measured by mass spectrometry, and form materials (silk, amyloid, fibres, food proteins). The module asks the cross-cutting question: *how does digital DNA sequence become analog protein function?*

## 1.2 Topics (10)

| # | Topic ID | Topic Name | Focus |
|---|----------|------------|-------|
| T1 | `protein-structure-and-folding` | Protein structure and folding | HP model, Levinthal paradox, chain entropy, marginal stability, folding funnel |
| T2 | `misfolding-and-aggregation` | Misfolding and aggregation | HbS sickling, Flory-Huggins phase separation, critical chi, amyloid taxonomy |
| T3 | `entropic-elasticity` | Entropic elasticity | Gaussian-chain force, Kuhn length/persistence length, ssDNA vs dsDNA |
| T4 | `protein-machines-and-allostery` | Protein machines and allostery | Nernst potential, ion transport free energy, Hill binding, Bohr effect |
| T5 | `enzyme-catalysis` | Enzyme catalysis | Transition-state barriers, Haber-Bosch vs nitrogenase, catalyst mass, Michaelis-Menten |
| T6 | `protein-engineering` | Protein engineering | Library size, hit probability, sequence space, Arrhenius barrier lowering |
| T7 | `antibodies-and-antivenom` | Antibodies and antivenom | LD50 victim counts, antivenom vial dosing, V(D)J diversity, nanobody vs IgG |
| T8 | `protein-production-and-turnover` | Protein production and turnover | SPPS yield and species, peptide m/z, MS workflows, PROTAC, codon reassignment |
| T9 | `proteins-as-materials-and-food` | Proteins as materials and food | Self-assembly, strength/toughness, metal-binding capacity, alternative proteins |
| T10 | `module-orientation-and-take-homes` | Module orientation and take-homes | BIO2 recap, BIO3 take-homes, sequence→function, digital vs analog |

## 1.3 Inventory counts

| Item | Count |
|------|-------|
| Topics | 10 |
| Theory formula cards | 27 |
| Calculator apps | 6 |
| Practice questions | 40 (`bio3-q-*`) |
| Worked examples | ~40 (one or more per topic) |

## 1.4 Exam format

| Item | Detail |
|------|--------|
| Total quiz items | 20 |
| Quiz items that calculate | 15 of 20 |
| Multiple choice questions | None |
| Remaining quiz items | Concept recall |
| Discussion parts | Two discussion parts (group discussion) |
| Arrowed parts | Map to quiz items |
| Unarrowed parts | Group discussion (not examined individually) |
| Calculator use | Permitted; 6 calculator apps available |
| Hand calculation required | Yes — several questions have no linked calculator |

## 1.5 Master equation sheet (27 formula cards)

All formulas below are verbatim from the source formula cards; every variable, unit, and "when to use" is traceable to `src/bio3/topics.json` and the calculator/worked-example sources.

**T1 — Protein structure and folding**

Levinthal conformational state count:
`\[ N_{\mathrm{states}} = q^n \]`
Rearrangements:
`\[ n = \frac{\ln N_{\mathrm{states}}}{\ln q}, \qquad q = N_{\mathrm{states}}^{1/n}, \qquad \log_{10} N_{\mathrm{states}} = n\log_{10}q \]`

Chain-entropy penalty on folding:
`\[ \Delta S_{\mathrm{folding}} = -n\,k_B\ln q \]`
Per residue: `\Delta s_{\mathrm{res}} = -k_B\ln q`. Free-energy term opposing folding: `-T\Delta S = +n k_B T \ln q` (positive, destabilizing).

Free energy of folding (marginal stability):
`\[ \Delta G_{\mathrm{folding}} = \Delta H_{\mathrm{folding}} - T\Delta S_{\mathrm{folding}} = \Delta H_{\mathrm{folding}} + n k_B T \ln q \]`
Rearrangement: `T = (\Delta H - \Delta G)/\Delta S`; stability per residue `\Delta G_{\mathrm{res}} = \Delta G/n`. Melting temperature where `\Delta G = 0`: `T_m = \Delta H/\Delta S` (both negative, ratio positive).

**T2 — Misfolding and aggregation**

Flory-Huggins lattice free energy of mixing (per lattice site):
`\[ \frac{\Delta G_{\mathrm{mix}}}{RT} = \phi_p\ln\phi_p + (1-\phi_p)\ln(1-\phi_p) + \chi\,\phi_p(1-\phi_p) \]`
Rearrangement for χ:
`\[ \chi = \frac{\Delta G_{\mathrm{mix}}/(RT) - \phi_p\ln\phi_p - (1-\phi_p)\ln(1-\phi_p)}{\phi_p(1-\phi_p)} \]`

Critical interaction parameter:
`\[ \chi_c \approx \frac{1}{2}\left(1 + \frac{1}{\sqrt{N}}\right), \qquad N \approx \frac{1}{(2\chi_c-1)^2} \]`
Demixing when `\chi > \chi_c`; longer chains have `\chi_c` barely above `½` (demix more easily).

HbS polymerisation (cooperative two-state limit):
`\[ n\,\mathrm{HbS(deoxy)} \rightleftharpoons [\mathrm{HbS}]_n, \qquad c_T = c + n[\mathrm{HbS}]_n \]`
Above critical concentration `c^*`: free tetramer pinned at `c = c^*`; polymerised tetramers `c_{\mathrm{poly}} = c_T - c^*`; fibre concentration `[\mathrm{HbS}]_n = c_{\mathrm{poly}}/n`; fraction polymerised `f_{\mathrm{poly}} = (c_T-c^*)/c_T`. Below `c^*`: nothing polymerises (`f_{\mathrm{poly}} = 0`). For fraction `f`: `c_T = c^*/(1-f)` (e.g. 90% → `c_T = 10\,c^*`).

**T3 — Entropic elasticity**

Entropic force of a Gaussian chain:
`\[ f = -k_B T\,\frac{3R}{N l^2} = -k_{\mathrm{spring}}R, \qquad k_{\mathrm{spring}} = \frac{3 k_B T}{N l^2}, \qquad \sqrt{\langle R^2\rangle} = l\sqrt{N} \]`
with `l = 2p` (Kuhn length = 2 × persistence length), `N = L/l`, so `N l^2 = L l = 2 L p`. Entropy loss:
`\[ \Delta S = S(R)-S(0) = -\frac{3 k_B R^2}{2 N l^2} \]` (temperature-independent, negative).
Holding force magnitude `|f| = 3 k_B T R/(N l^2)`. Work to stretch 0→R: `W = \tfrac12 f R`.

ssDNA vs dsDNA force ratio (same `L`, same `R`):
`\[ \frac{f_{\mathrm{ss}}}{f_{\mathrm{ds}}} = \frac{N_{\mathrm{ds}} l_{\mathrm{ds}}^2}{N_{\mathrm{ss}} l_{\mathrm{ss}}^2} = \frac{p_{\mathrm{ds}}}{p_{\mathrm{ss}}} \]`

**T4 — Protein machines and allostery**

Nernst reversal potential:
`\[ E_{\mathrm{ion}} = \frac{RT}{zF}\ln\frac{[\mathrm{ion}]_{\mathrm{out}}}{[\mathrm{ion}]_{\mathrm{in}}} \]`
Base-10 shortcut (monovalent, 25 °C): `E = 59\,\mathrm{mV}\,\log_{10}([\mathrm{ion}]_{out}/[\mathrm{ion}]_{in})`. For anions (`z=-1`) the sign flips. `E_{\mathrm{ion}}` is the reversal potential of a perfectly selective channel, NOT the resting potential.

Free energy of transporting an ion:
`\[ \Delta G_{\mathrm{pump}} = RT\ln\frac{[\mathrm{ion}]_{\mathrm{in}}}{[\mathrm{ion}]_{\mathrm{out}}} + zF\Delta\psi \]` (`\Delta\psi = \psi_{\mathrm{in}}-\psi_{\mathrm{out}}`; negative → spontaneous inward).

Hill cooperative binding:
`\[ \theta = \frac{(pO_2/P50)^n}{1+(pO_2/P50)^n} = \frac{r^n}{1+r^n}, \quad r = pO_2/P50 \]`
Invert: `pO_2 = P50\,(\theta/(1-\theta))^{1/n}`. Bohr effect: low pH raises P50 (curve shifts right, affinity falls), `n` unchanged. O₂ released per tetramer `= 4\,\Delta\theta`. Myoglobin: `n=1`, hyperbola.

**T5 — Enzyme catalysis**

Barrier-to-rate:
`\[ k = A\,e^{-\Delta G^\ddagger/RT} \]`
Rate ratio from barrier difference:
`\[ \frac{k_{\mathrm{cat}}}{k_{\mathrm{uncat}}} = e^{\Delta\Delta G^\ddagger/RT}, \qquad RT \approx 2.48\text{–}2.5\ \mathrm{kJ/(mol\cdot K)}\ (298\ \mathrm{K}) \]`
Each `RT` ≈ one factor of `e ≈ 2.7`. Barrier lowering for speed-up: `\Delta E_a = RT\ln(\mathrm{speedup})`.
Catalyst never changes `\Delta G`, `K_{\mathrm{eq}}`, or products — only the barrier/rate; speeds both directions equally.

Forward/reverse rate ratio for one step:
`\[ \frac{k_{\mathrm{fwd}}}{k_{\mathrm{rev}}} = e^{-(\Delta G^\ddagger_{\mathrm{fwd}}-\Delta G^\ddagger_{\mathrm{rev}})/RT} = e^{-\Delta G_{\mathrm{step}}/RT} = K_{\mathrm{eq,step}} \]`

Haber-Bosch vs nitrogenase energy per mole NH₃: nitrogenase uses 8 ATP per NH₃ (16 ATP per 2 NH₃); catalyst mass from activity `m_{\mathrm{cat}} = n_{\mathrm{NH_3}}/a` where `a` = activity per gram.

Michaelis-Menten:
`\[ K_M = \frac{k_{-2}+k_2}{k_1}, \qquad V_{\max} = k_2[E]_T, \qquad v = \frac{V_{\max}[S]}{K_M+[S]} = \frac{k_2[E]_T[S]}{K_M+[S]} \]`
At `[S]=K_M`, `v=V_{\max}/2`. For fraction `f` of `V_{\max}`: `[S] = K_M\,f/(1-f)` (90% → `[S]=9K_M`).

**T6 — Protein engineering**

Mutant library size:
`\[ N_{\mathrm{single}} = L\,n_{\mathrm{alt}}, \qquad N_{\mathrm{double}} = \binom{L}{2}\,n_{\mathrm{alt}}^2, \qquad N_{\mathrm{total}} = N_{\mathrm{single}}+N_{\mathrm{double}}+1 \]`
with `n_{\mathrm{alt}} = 19` (20 aa − wild type); pairs unordered `(3,7)=(7,3)`.

Hits:
`\[ N_{\mathrm{hits}} = N\,p \ \text{(expected count)}, \qquad P_{\mathrm{hit}} = 1-(1-p)^N \approx 1-e^{-Np} \ \text{(probability of ≥1 hit)} \]`
For confidence `P`: `N = \ln(1-P)/\ln(1-p)`, round up.

Sequence space:
`\[ N_{\mathrm{aa}} = 20^n, \qquad N_{\mathrm{DNA}} = 4^n, \qquad N_{\mathrm{aa}}/N_{\mathrm{DNA}} = 5^n \]`

Arrhenius barrier lowering:
`\[ \Delta E_a = RT\ln(\mathrm{speedup}), \qquad E_a = \frac{R\ln(k_2/k_1)}{(1/T_1 - 1/T_2)} \]` (absolute temperature in kelvin).

**T7 — Antibodies and antivenom**

LD50 victim count:
`\[ m_{\mathrm{lethal}} = \frac{m_{\mathrm{venom}}}{\mathrm{LD50}}, \qquad N = \left\lfloor\frac{m_{\mathrm{lethal}}}{m_{\mathrm{victim}}}\right\rfloor \]` (round DOWN — only whole animals).

Antivenom vial dose:
`\[ \bar M = \frac{\sum w_i M_i}{\sum w_i}, \qquad n_{\mathrm{toxin}} = \frac{m_{\mathrm{venom}}}{\bar M}, \qquad m_{\mathrm{Ab}} = r\,n_{\mathrm{toxin}}\,M_{\mathrm{Ab}},\qquad N_{\mathrm{vials}} = \left\lceil\frac{m_{\mathrm{Ab}}}{m_{\mathrm{vial}}}\right\rceil \]`
Constants: delivery fraction, `r = 4` antibodies/toxin, `M_{\mathrm{Ab}} = 150000\ \mathrm{g/mol}`. Normalise `\bar M` over the relevant toxin share only (not 100%); use delivered venom mass, not maximum; round vials UP.

V(D)J diversity:
`\[ N_{\mathrm{heavy}} = V_H D_H J_H, \qquad N_{\mathrm{light}} = V_\kappa J_\kappa + V_\lambda J_\lambda, \qquad N_{\mathrm{Ab}} = N_{\mathrm{heavy}}\times N_{\mathrm{light}} \]`

**T8 — Protein production and turnover**

SPPS yield and species:
`\[ Y(n) = (Y_{\mathrm{coupling}})^n, \qquad n_{\max} = \left\lfloor\frac{\ln Y_{\mathrm{target}}}{\ln Y_{\mathrm{coupling}}}\right\rfloor, \qquad N_{\mathrm{species}} = 2^n \]`
`n` couplings → `n+1` residues; subtract `n-1` waters for peptide mass.

Peptide mass and m/z:
`\[ M = \sum_{i=1}^{n} M_i - (n-1)M_{\mathrm{H_2O}}, \qquad z = z_N + z_C + \sum_j z_j, \qquad \frac{m}{z} = \frac{M + z\,m_p}{z} = \frac{M}{z} + m_p \]`
Constants: `M_{\mathrm{H_2O}} = 18.015`, `m_p = 1.007`. Charge: acidic pH `z = 1 + #Lys + #Arg + #His`; basic pH `z = 1 + #Asp + #Glu`. Neighbouring charge-state spacing `\Delta(m/z) = M/(z(z+1))`.

Molar mass / moles / molecules / mass:
`\[ M = \mathrm{kDa}\times1000, \qquad n = \frac{mass}{M}, \qquad N = n\,N_A, \qquad N_A = 6.022\times10^{23} \]`

PROTAC turnover:
`\[ c_{\mathrm{degraded}} = c_{\mathrm{PROTAC}}\times\mathrm{TON}, \qquad c_{\min} = \frac{c_{\mathrm{target}}}{\mathrm{TON}} \]`

**T9 — Proteins as materials and food**

Self-assembly:
`\[ \Delta G^\circ = \Delta H - T\Delta S, \qquad K_{\mathrm{eq}} = e^{-\Delta G^\circ/(RT)}, \qquad f_{\mathrm{assembled}} = \frac{K_{\mathrm{eq}}}{1+K_{\mathrm{eq}}} \]`
(`\Delta G^\circ` in J/mol inside `exp`; convert `\Delta S` to kJ before subtracting from `\Delta H`.) Melting temperature where `\Delta G = 0`: `T_c = \Delta H/\Delta S`.

Strength and toughness of a fibre:
`\[ \sigma = \frac{F_{\max}}{A}, \qquad A = \frac{\pi d^2}{4}, \qquad U = \int_0^{\varepsilon_f}\sigma(\varepsilon)\,d\varepsilon, \qquad F_{\max} = \sigma_{\max}A \]`
`U = \tfrac12\sigma\varepsilon_f` only for linear-to-failure; otherwise split area into triangle + trapezium.

Metal-binding capacity:
`\[ C = w_p\,s\,\frac{M_{\mathrm{metal}}}{M_{\mathrm{protein}}}, \qquad m_{\mathrm{metal}} = C\,m_{\mathrm{fibre}} \]`
Normalise by protein fraction `w_p`; working capacity = measured occupancy × theoretical.

---

# Section 2 — Exam Entry Directory

## 2.1 Master directory table

Each row maps one exam entry to its topic, formula cards, linked calculators, question type, difficulty, and key traps. The calculator column gives the calculator ID (`01`–`06`) or `HAND CALCULATION`.

| Exam Entry | Topic | Formula IDs | Calculator | Question Type | Difficulty | Key Traps |
|------------|-------|-------------|------------|---------------|------------|-----------|
| `bio3-q-protein-structure-and-folding-1` | T1 | — | HAND CALCULATION | Interpretation | easy | H = hydrophobic not hydrogen bond; Pro is H but helix breaker; net charge sum at pH 7.0; 9-mer too short to fold alone |
| `bio3-q-protein-structure-and-folding-2` | T1 | levinthal-state-count | HAND CALCULATION | Calculation | medium | Exponential not linear growth; time = states/rate; invert `q^n` for max chain length; year = 3.156×10⁷ s |
| `bio3-q-protein-structure-and-folding-3` | T1 | folding-entropy-penalty, folding-free-energy | HAND CALCULATION | Calculation | hard | `-TΔS` positive opposes folding; per-residue coefficient constant; total penalty scales with n; margin ~0.15 kJ/mol/residue |
| `bio3-q-protein-structure-and-folding-4` | T1 | folding-entropy-penalty, folding-free-energy | HAND CALCULATION | Explanation | medium | H-bonds self-cancelling; hydrophobic effect is solvent effect not bond; IDP has no single native basin yet functional |
| `bio3-q-misfolding-and-aggregation-1` | T2 | hbs-polymerisation | HAND CALCULATION | Explanation | easy | Mutation creates sticky patch not just destabilises fold; only deoxy-HbS polymerises; sigmoid not gradual; reoxygenation reverses |
| `bio3-q-misfolding-and-aggregation-2` | T2 | hbs-polymerisation | HAND CALCULATION | Calculation | medium | `c_T - c^*` is tetramer equivalents not fibre concentration; divide by n for fibres; free tetramer pinned at c* above threshold; below c* nothing polymerises |
| `bio3-q-misfolding-and-aggregation-3` | T2 | lattice-mixing-free-energy | HAND CALCULATION | Calculation | medium | Log terms always negative; same χ gives opposite verdicts at different φ_p; critical χ depends on composition |
| `bio3-q-misfolding-and-aggregation-4` | T2 | lattice-mixing-free-energy, critical-chi | HAND CALCULATION | Interpretation | hard | Long IDR demixes at χ barely above ½; short peptide needs poorer solvent; cross-β strands perpendicular to axis; folded β-sheet-rich proteins must unfold first; prion conformation contagious |
| `bio3-q-entropic-elasticity-1` | T3 | entropic-force | entropic-stretch-force (02) | Calculation | easy | 200 nm contour ≠ coil size (20 nm); factor 3 in spring constant; N = L/l not L |
| `bio3-q-entropic-elasticity-2` | T3 | entropic-force | entropic-stretch-force (02) | Derivation | medium | Force = T dS/dR (not -T S); Hookean k = 3k_BT/(Nl²); force vanishes at 0 K; Gaussian valid for R << L |
| `bio3-q-entropic-elasticity-3` | T3 | entropic-force, ss-vs-ds-dna-force | entropic-stretch-force (02) | Interpretation | medium | l = 2p not p (factor 4 error); N does not cancel between molecules; benchmark vs each chain's own coil size |
| `bio3-q-entropic-elasticity-4` | T3 | entropic-force | entropic-stretch-force (02) | Explanation | hard | ΔS temperature-independent (geometric); ΔG and force both ∝ T; work = ½ f R not f R; enthalpic near full extension |
| `bio3-q-protein-machines-and-allostery-1` | T4 | nernst-reversal-potential, pump-free-energy | HAND CALCULATION | Calculation | medium | z = -1 flips sign; ratio out/in; mV → V conversion; E_Cl is reversal potential not resting potential |
| `bio3-q-protein-machines-and-allostery-2` | T4 | hill-cooperative-binding | HAND CALCULATION | Interpretation | easy | P50 moves not n; number of haems fixed; O₂ released = 4×Δθ not Δθ; acidic muscle lowers affinity releases O₂ where needed |
| `bio3-q-protein-machines-and-allostery-3` | T4 | pump-free-energy | HAND CALCULATION | Estimation | hard | Convert mV to V; outward chemical term uses out/in ratio; compare per-proton cost with per-ATP energy using 10/3 stoichiometry; margin ~11% |
| `bio3-q-protein-machines-and-allostery-4` | T4 | hill-cooperative-binding | HAND CALCULATION | Explanation | medium | Denaturation/BohO2 competition wrong mechanisms; n = 2.8 empirical fit not 4 sites; myoglobin n = 1 hyperbola |
| `bio3-q-enzyme-catalysis-1` | T5 | barrier-rate | enzyme-barrier-rate (01) | Calculation | easy | Each RT ≈ one factor e (2.7); catalyst never changes ΔG, K_eq, products; speeds both directions equally |
| `bio3-q-enzyme-catalysis-2` | T5 | barrier-rate | enzyme-barrier-rate (01) | Explanation | medium | Metal ion alone cannot work (needs proton relay); binding → reaction → release cycle; enzyme advantages: specificity, regulation, mild conditions, turnover; costs: synthesis, fragility |
| `bio3-q-enzyme-catalysis-3` | T5 | barrier-rate, energy-per-mole-ammonia, catalyst-mass | enzyme-barrier-rate (01) | Calculation | hard | 16 ATP per 2 NH₃ = 8 ATP per NH₃; transition-state fraction e^(-ΔG‡/RT); speed-up exponential of barrier removed; convert tons → g → mol for catalyst mass |
| `bio3-q-enzyme-catalysis-4` | T5 | barrier-rate | HAND CALCULATION | Interpretation | hard | Measure every barrier from its own valley; mutation deepening a valley switches rate-limiting step; k_fwd/k_rev of one step = equilibrium constant of that step; ΔG and K_eq unchanged |
| `bio3-q-enzyme-catalysis-5` | T5 | michaelis-menten | HAND CALCULATION | Calculation | medium | `K_M = (k_{-2} + k_2)/k_1` not `k_{-2}/k_1`; mixing μmol/L with mol/L shifts by 10⁶; above K_M diminishing returns; 90% V_max needs [S] = 9 K_M |
| `bio3-q-enzyme-catalysis-6` | T5 | barrier-rate-ratio | enzyme-barrier-rate (01) | Interpretation | hard | Barrier difference in exponent not division; lowering transition state raises both forward and reverse rates equally; K_eq unchanged; kinetics not thermodynamics |
| `bio3-q-protein-engineering-1` | T6 | library-size | HAND CALCULATION | Explanation | easy | Phage display workflow; genotype-phenotype linkage; panning at target pH; n_alt = 19 not 20; panning selects binders not catalysts |
| `bio3-q-protein-engineering-2` | T6 | library-size | HAND CALCULATION | Calculation | medium | Unordered pairs for doubles (C(L,2) not L²); n_alt = 19 excludes wild type; total = singles + doubles + parent; sequence space vastly exceeds any real library |
| `bio3-q-protein-engineering-3` | T6 | library-hits | HAND CALCULATION | Interpretation | medium | N p is expected count not probability; P_hit = 1-(1-p)^N is probability; 1/p gives one expected hit not 90% confidence library; per-clone cost caps N |
| `bio3-q-protein-engineering-4` | T6 | arrhenius | HAND CALCULATION | Calculation | hard | Absolute temperature in kelvin (293 K not 20 °C); R = 0.008314 kJ/(mol·K); lost H-bonds cost 40-50 kJ/mol stability far exceeding catalytic gain |
| `bio3-q-antibodies-and-antivenom-1` | T7 | ld50-victim-count | HAND CALCULATION | Calculation | easy | LD50 per kg not per animal; round DOWN for whole animals; convert mouse mass to kg; compare required venom with one bite delivery |
| `bio3-q-antibodies-and-antivenom-2` | T7 | antivenom-vial-dose | antivenom-dose (03) | Calculation | medium | Normalise by relevant share (75%) not 100%; use delivered venom (105 mg) not max (300 mg); round vials UP; 1:2 ratio theoretical never reached |
| `bio3-q-antibodies-and-antivenom-3` | T7 | — | HAND CALCULATION | Explanation | medium | Heavy chain needs D segment (light chain doesn't); kappa and lambda counts add; heavy×light multiply; junctional diversity multiplies; somatic hypermutation after selection; class switching changes effector not specificity |
| `bio3-q-antibodies-and-antivenom-4` | T7 | antivenom-vial-dose | antivenom-dose (03) | Interpretation | hard | Mass ratio includes stoichiometry: (4/6)×(150/12) = 8.3 not 12.5; vial count follows vial content (0.05 g vs 1 g) not molecular size; nanobody gains 8.3× less mass + recombinant manufacture |
| `bio3-q-protein-production-and-turnover-1` | T8 | sp-peptide-yield | HAND CALCULATION | Calculation | easy | Multiply yields not add losses; n couplings → n+1 residues; species count 2^n uses couplings not residues; 0.995^21 = 0.9001 passes, ^22 fails |
| `bio3-q-protein-production-and-turnover-2` | T8 | peptide-mass-to-charge | peptide-mz (05) | Derivation | medium | Proton terms cancel in spacing; three peaks are one protein at three charge states not three peptides; 5 residues → 4 waters not 5; m/z falls as charge rises |
| `bio3-q-protein-production-and-turnover-3` | T8 | peptide-mass-to-charge | peptide-mass-mz (04), peptide-mz (05) | Interpretation | medium | Residue swap changes no water; top-down resolves isoforms at intact mass; bottom-up shared peptide sums both isoforms; digest-or-not is sample prep not instrument |
| `bio3-q-protein-production-and-turnover-4` | T8 | — | HAND CALCULATION | Explanation | hard | PROTAC is catalyst not inhibitor (reused); TON = target destroyed per drug molecule; amber UAG rarest stop (0.03%); orthogonality both directions; native suppressor must be blocked; synthetase evolved by directed evolution |
| `bio3-q-proteins-as-materials-and-food-1` | T9 | self-assembly-equilibrium | HAND CALCULATION | Calculation | medium | Convert ΔS to kJ before subtracting from ΔH; kJ vs J inside exp shifts K_eq by 1000; f_assembled = K_eq/(1+K_eq); ΔG=0 means equally populated not "stops" |
| `bio3-q-proteins-as-materials-and-food-2` | T9 | strength-toughness | HAND CALCULATION | Calculation | medium | Toughness is area not stress×strain (triangle + trapezium); modulus = slope of linear branch not stress at failure; engineering cross-section from diameter; hierarchy transfers load + slip at interfaces |
| `bio3-q-proteins-as-materials-and-food-3` | T9 | metal-binding-capacity | HAND CALCULATION | Estimation | hard | Capacity per g dry fibre not per g protein (scale by 35%); use measured capacity not theoretical for batch; buried/sterically blocked sites inaccessible; fouling competes |
| `bio3-q-proteins-as-materials-and-food-4` | T9 | self-assembly-equilibrium | HAND CALCULATION | Interpretation | easy | Four options at 80% = 320% impossible (mock panel); plant→animal conversion loses most biomass; four alternatives bypass whole animal; amyloid cross-β order makes it candidate material |
| `bio3-q-module-orientation-and-take-homes-1` | T10 | — | HAND CALCULATION | Explanation | easy | Don't swap BIO2's three (central dogma, regulation, sequencing/editing) with BIO3's three (versatility, non-animal sourcing, materials); example needed for each BIO3 message |
| `bio3-q-module-orientation-and-take-homes-2` | T10 | sequence-space, michaelis-menten | HAND CALCULATION | Explanation | medium | 5^120 counts sequences not functional folds; 64 codons ≠ 4 bases; DNA alone insufficient (needs ribosome, chaperones, partners, modifications); rate concentration-dependent via [S]/(K_M+[S]) |

---

# Section 3 — How to Use This Document (Six-Step Triage)

Use this six-step triage on every exam question, in order:

**Step 1 — Identify the topic (T1–T10).** Scan the question for keywords: "Levinthal" or "conformations" → T1; "HbS" or "sickling" or "aggregation" → T2; "stretch" or "DNA force" or "persistence length" → T3; "Nernst" or "channel" or "Bohr" → T4; "barrier" or "enzyme" or "Michaelis-Menten" → T5; "library" or "phage" or "mutation" → T6; "antibody" or "antivenom" or "LD50" → T7; "m/z" or "peptide" or "proteasome" → T8; "fibre" or "silk" or "self-assembly" → T9; "BIO2" or "take-home" → T10.

**Step 2 — Decide calculator vs hand calculation.** If the topic has a linked calculator (T3→entropic-stretch-force, T5→enzyme-barrier-rate, T7→antivenom-dose, T8→peptide-mass-mz/peptide-mz/molar-mass-molecules), use it for the arithmetic. All T1, T2, T4, T6, T9, T10 questions and some T5/T7/T8 questions are hand calculation only — see Section 6.

**Step 3 — Select the formula card.** Open Section 4 for your topic and find the formula card matching the question's ask. Each card lists priority, when to use, variables, and common mistakes.

**Step 4 — Follow the generalized procedure.** Section 4 gives a 5-step procedure per topic. Execute it step by step; don't skip the trap check at step 5.

**Step 5 — Check the recurring traps.** Section 9 lists 12 traps that account for most lost marks. Verify your answer against each trap that applies to your topic.

**Step 6 — Map to a workflow.** Section 7 assigns each practice question to one of 31 named workflows (W1–W31). Find your question's workflow and use its step-by-step route as a template.

---

# Section 4 — Per-Topic Deep Dives (All 10 Topics)

## 4.1 Topic T1 — Protein Structure and Folding

**Topic ID:** `protein-structure-and-folding`  
**Title:** Protein structure and folding: amino acids, the folding funnel and folding forces  
**Priority:** high  
**Summary:** Amino acids and functional groups, the four structure levels, Anfinsen, Levinthal and the folding funnel, the forces behind marginal stability, the HP model and IDPs.  
**Prerequisites:** none.  
**Sources:** s-02.md, s-03.md.  
**Formula IDs (3):** `bio3-f-protein-structure-and-folding-levinthal-state-count` (high), `bio3-f-protein-structure-and-folding-folding-entropy-penalty` (high), `bio3-f-protein-structure-and-folding-folding-free-energy` (medium).  
**Calculator:** none — HAND CALCULATION for all four practice questions.  
**Practice questions (4):** `bio3-q-protein-structure-and-folding-1` … `-4`.  
**Exam-list IDs:** ex-i05, ex-i07, ex-i09, ex-i10, ex-i11, ex-i12.

### 4.1.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio3-f-protein-structure-and-folding-levinthal-state-count` | Levinthal conformational state count `q^n` | `N_states = q^n` | high | "How many conformations?" / Levinthal paradox / exhaustive search limits |
| `bio3-f-protein-structure-and-folding-folding-entropy-penalty` | Chain-entropy penalty `ΔS = -n k_B ln q` | `ΔS_folding = -n k_B ln q` | high | Entropy cost of folding / how it scales with chain length |
| `bio3-f-protein-structure-and-folding-folding-free-energy` | Free energy of folding `ΔG = ΔH - TΔS` | `ΔG = ΔH - TΔS` | medium | Marginal stability / melting temperature / stability per residue |

### 4.1.2 Calculator status

No calculator maps to T1. All four practice questions are solved by hand using the three formula cards above. Treat every T1 question as HAND CALCULATION.

### 4.1.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio3-q-protein-structure-and-folding-1` | Interpretation | easy | — | HAND CALCULATION |
| `bio3-q-protein-structure-and-folding-2` | Calculation | medium | levinthal-state-count | HAND CALCULATION |
| `bio3-q-protein-structure-and-folding-3` | Calculation | hard | folding-entropy-penalty, folding-free-energy | HAND CALCULATION |
| `bio3-q-protein-structure-and-folding-4` | Explanation | medium | folding-entropy-penalty, folding-free-energy | HAND CALCULATION |

### 4.1.4 General procedure (T1)

1. **Identify the sub-topic**: HP classification / Levinthal / chain entropy / folding free energy / folding funnel / IDP.
2. **Select the formula**: Levinthal state count `q^n`; entropy penalty `-n k_B ln q`; free energy `ΔG = ΔH - TΔS`.
3. **Read variables**: chain length `n`, conformations per residue `q` (usually 3), ΔH, ΔS, T (298 K).
4. **Compute**: state count via `q^n`; entropy via `-n k_B ln q`; free energy via `ΔH - TΔS`; per-residue stability via `ΔG/n`.
5. **Check traps**: H = hydrophobic not hydrogen bond; Pro is H but helix breaker; net charge sum at pH 7.0; `-TΔS` positive opposes folding; per-residue coefficient constant; total penalty scales with n; margin only ~0.15 kJ/mol per residue.

### 4.1.5 Worked walkthrough — Levinthal state count

**Question:** A protein has 100 residues and each residue can take 3 backbone conformations. How many conformations exist in total, and how long to visit them all at one state per nanosecond?

**Procedure:**
1. Formula: `N_states = q^n` with q = 3, n = 100.
2. Compute: `3^100`. log10(3^100) = 100 × 0.47712 = 47.712, so N_states ≈ 5.15 × 10^47.
3. Time to visit all at one state per nanosecond: 5.15 × 10^47 × 10^-9 s = 5.15 × 10^38 s.
4. In years: 5.15 × 10^38 s ÷ (3.156 × 10^7 s/yr) ≈ 1.6 × 10^31 years.
5. Answer: 5.15 × 10^47 conformations; visiting all takes ~1.6 × 10^31 years — far beyond the age of the universe. This is Levinthal's paradox: the chain never searches exhaustively; it falls down the folding funnel.
6. Trap avoided: The count grows exponentially, not linearly, with n.

### 4.1.6 Cross-reference

Per-question deep dives for T1 are in Section 5 (questions `bio3-q-protein-structure-and-folding-1` through `-4`).

---

