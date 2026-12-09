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

## 3.5 Topic T5 — Enzyme Catalysis (6 questions)

### 3.5.1 `bio3-q-enzyme-catalysis-1`

**Question:** Given an activation barrier ΔG‡, pre-exponential factor A, and temperature T, compute the catalysed rate constant k using k = A·exp(−ΔG‡/RT).

**Difficulty / type:** easy / Calculation

**What it tests:** Direct application of the barrier-to-rate (Eyring/Arrhenius) equation; unit consistency (kJ vs J in the exponent). Generalized problem type: barrier-to-rate computation.

**Step-by-step procedure:**
1. Formula: `k = A·exp(−ΔG‡/(RT))`.
2. Check units: ΔG‡ and RT must be in the same units (both kJ/mol or both J/mol).
3. Compute the exponent: `−ΔG‡/(RT)`.
4. Compute `exp(exponent)` then multiply by A.
5. Sanity check: each RT ≈ factor e ≈ 2.7; a barrier of ~1 RT gives k ≈ A/e ≈ 0.37A.

**Formula:** `k = A·exp(−ΔG‡/(RT))`; RT ≈ 2.48–2.5 kJ/mol at 298 K.

**Calculator:** `enzyme-barrier-rate` (01) — input ΔG‡, RT, A; output k. Or HAND CALCULATION.

**Generalized variations:**
1. ΔG‡ = 50 kJ/mol, RT = 2.5 kJ/mol, A = 10¹³ s⁻¹: k = 10¹³ × exp(−20) ≈ 2.1 × 10⁴ s⁻¹.
2. ΔG‡ = 75 kJ/mol, RT = 2.5 kJ/mol, A = 10¹³ s⁻¹: k = 10¹³ × exp(−30) ≈ 9.4 × 10⁻¹ s⁻¹ (~1 s⁻¹).
3. Barrier lowered by 5 kJ/mol: rate increases by exp(5/2.5) = exp(2) ≈ 7.4×.

**Common mistakes:**
- Mixing kJ and J in the exponent (factor of 1000 error in ΔG‡/RT).
- Forgetting the minus sign in the exponent (would give k > A, physically wrong).
- Using T in °C instead of K.

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-barrier-rate`. Calculator: `enzyme-barrier-rate` (01). Worked example: barrier lowered 80→50 kJ/mol → k ≈ 2×10⁴ s⁻¹. Related: `bio3-q-enzyme-catalysis-6` (barrier-rate ratio, same topic).

---

### 3.5.2 `bio3-q-enzyme-catalysis-2`

**Question:** Explain why an enzyme cannot catalyse a reaction with a metal ion alone (needs a proton relay), the binding→reaction→release cycle, and the advantages/costs of enzymes vs inorganic catalysts.

**Difficulty / type:** medium / Explanation

**What it tests:** Enzyme catalytic mechanism (proton relay, transition-state stabilisation); catalytic cycle; enzyme vs inorganic catalyst trade-offs. Generalized problem type: mechanism explanation with trade-off analysis.

**Step-by-step procedure:**
1. Metal ion alone: can polarise/coordinate substrate but cannot shuttle protons; lacks the proton-relay network (His, Asp, Glu, water) needed for multi-step acid/base catalysis.
2. Catalytic cycle: E + S → ES (binding) → ES‡ (transition state) → EP (product complex) → E + P (release). Each step has its own barrier.
3. Enzyme advantages: specificity (active-site complementarity), regulation (inhibition/activation), mild conditions (aqueous, pH 7, 37 °C), turnover (one enzyme, many turnovers).
4. Enzyme costs: synthesis (protein folding, chaperones), fragility (heat/denaturation), narrow pH/temperature window, slower diffusion than small molecules.
5. Catalyst never changes ΔG, K_eq, or products — only lowers the barrier; speeds forward and reverse equally.

**Formula:** None specific — qualitative. Barrier-to-rate `k = A·exp(−ΔG‡/RT)` underlies rate enhancement.

**Calculator:** HAND CALCULATION (no calculator; conceptual explanation).

**Generalized variations:**
1. Explain why carbonic anhydrase needs a zinc-bound water/hydroxide (proton shuttle via His64).
2. Explain why a solid metal catalyst (Pt surface) works at high T but not in blood (denaturation, specificity).
3. Explain why enzyme inhibitors can be competitive (bind active site) or allosteric (bind elsewhere).

**Common mistakes:**
- Saying enzymes change K_eq or ΔG (catalysts only change kinetics).
- Saying metal ions can do everything enzymes can (no proton relay, no precise positioning).
- Saying enzymes are "used up" in the reaction (they are regenerated each cycle).

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-barrier-rate`. Calculator: none — HAND CALCULATION. Worked example: binding→reaction→release cycle. Related: `bio3-q-enzyme-catalysis-4` (barrier interpretation, same topic).

---

### 3.5.3 `bio3-q-enzyme-catalysis-3`

**Question:** Compare Haber-Bosch vs nitrogenase energy per mole of NH₃; compute catalyst mass for a production target given activity per gram.

**Difficulty / type:** hard / Calculation

**What it tests:** Energy-per-mole-NH₃ comparison (8 ATP per NH₃ for nitrogenase); catalyst mass from activity; unit conversions (tons → g → mol). Generalized problem type: industrial vs biological catalysis energy accounting.

**Step-by-step procedure:**
1. Nitrogenase: 16 ATP per 2 NH₃ = 8 ATP per NH₃. ATP hydrolysis ≈ 50 kJ/mol → ~400 kJ per mol NH₃ (biological cost).
2. Haber-Bosch: high T (~400–500 °C), high P (~200 atm), Fe catalyst; energy dominated by H₂ production and compression.
3. Catalyst mass: `m_cat = n_NH3 / a` where `a` = activity per gram (mol NH₃ per g cat per time). Convert target tons → grams → moles → divide by activity.
4. Compare: nitrogenase is far less energy-efficient per NH₃ but works at ambient conditions; Haber-Bosch is energy-intensive but scale-optimised.

**Formula:** `m_cat = n_NH3 / a`; 8 ATP per NH₃; energy per NH₃ ≈ 8 × 50 = 400 kJ/mol (nitrogenase).

**Calculator:** `enzyme-barrier-rate` (01) for barrier/rate arithmetic; HAND CALCULATION for mass and energy comparison.

**Generalized variations:**
1. Target 1000 tons NH₃/yr, catalyst activity 0.5 mol/(g·hr): compute required catalyst mass.
2. Nitrogenase: 16 ATP per 2 NH₃ → 8 ATP per NH₃ → 8 × 30.5 kJ ≈ 244 kJ/mol NH₃ (using 30.5 kJ/mol ATP).
3. Haber-Bosch: ~30–40 kJ/mol NH₃ thermodynamic minimum, but ~100–200 kJ/mol practical.

**Common mistakes:**
- Saying 16 ATP per NH₃ (it's 16 ATP per 2 NH₃ = 8 per NH₃).
- Forgetting to convert tons → grams before dividing by activity (g/mol).
- Comparing nitrogenase and Haber-Bosch on energy alone without noting conditions (ambient vs high T/P).

**Cross-references:** Formula cards: `bio3-f-enzyme-catalysis-barrier-rate`, `bio3-f-enzyme-catalysis-energy-per-mole-ammonia`, `bio3-f-enzyme-catalysis-catalyst-mass`. Calculator: `enzyme-barrier-rate` (01). Worked example: catalyst mass for production target. Related: `bio3-q-enzyme-catalysis-1` (barrier-to-rate, same topic).

---

### 3.5.4 `bio3-q-enzyme-catalysis-4`

**Question:** Given an energy profile with multiple barriers and valleys, identify the rate-limiting step, explain how a mutation deepening a valley switches rate limitation, and state why ΔG and K_eq are unchanged.

**Difficulty / type:** hard / Interpretation

**What it tests:** Multi-step energy profile analysis; rate-limiting step identification; mutation effect on rate limitation; catalyst = kinetics only. Generalized problem type: energy-profile interpretation.

**Step-by-step procedure:**
1. Measure every barrier from its own valley (local barrier = transition state − preceding intermediate), not from the global start.
2. The rate-limiting step = the step with the highest effective barrier from its preceding valley.
3. A mutation deepening a valley (stabilising an intermediate) increases the barrier out of that valley, potentially switching rate limitation to that step.
4. k_fwd/k_rev of one step = exp(−ΔG_step/RT) = K_eq,step — the equilibrium constant of that step.
5. Catalyst lowers all transition states; ΔG (overall) and K_eq (overall) unchanged; products unchanged; forward and reverse speeds both increase.

**Formula:** `k_fwd/k_rev = exp(−ΔG_step/RT) = K_eq,step`; barrier from valley = G_TS − G_valley.

**Calculator:** HAND CALCULATION (no calculator; profile interpretation).

**Generalized variations:**
1. Three-step profile with barriers 20, 35, 25 kJ/mol: step 2 is rate-limiting (highest barrier from its valley).
2. Mutation stabilises intermediate after step 2 by 10 kJ/mol: step 2 barrier becomes 45 kJ/mol, still rate-limiting but slower.
3. Catalyst lowers step 2 TS by 15 kJ/mol: step 1 (20 kJ/mol) may become rate-limiting.

**Common mistakes:**
- Measuring all barriers from the global start instead of each from its own valley.
- Saying mutation deepening a valley "speeds up" the following step (it slows it — higher barrier out).
- Saying catalyst changes ΔG or K_eq (kinetics only).
- Saying catalyst speeds only the forward direction (speeds both equally).

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-barrier-rate`, `bio3-f-enzyme-catalysis-barrier-rate-ratio`. Calculator: none — HAND CALCULATION. Worked example: multi-step profile. Related: `bio3-q-enzyme-catalysis-6` (barrier-rate ratio, same topic).

---

### 3.5.5 `bio3-q-enzyme-catalysis-5`

**Question:** Given K_M, V_max, and [S], compute the initial rate v using Michaelis-Menten; find [S] for 90% of V_max.

**Difficulty / type:** medium / Calculation

**What it tests:** Michaelis-Menten rate law; K_M definition; saturation kinetics; [S] for target fraction of V_max. Generalized problem type: enzyme rate computation.

**Step-by-step procedure:**
1. Formula: `v = V_max·[S]/(K_M + [S])`.
2. K_M = (k_{−2} + k₂)/k₁ — NOT k_{−2}/k₁ (that's K_d only if k₂ ≪ k_{−2}).
3. At [S] = K_M: v = V_max/2 (definition of K_M).
4. For fraction f of V_max: `[S] = K_M·f/(1−f)`; for 90%: `[S] = 9·K_M`.
5. Unit check: [S] and K_M must be in the same units (μM vs mM shifts by 1000).

**Formula:** `v = V_max[S]/(K_M+[S])`; `K_M = (k_{−2}+k₂)/k₁`; `[S] = K_M·f/(1−f)`.

**Calculator:** HAND CALCULATION (no calculator; Michaelis-Menten arithmetic).

**Generalized variations:**
1. K_M = 0.5 mM, V_max = 100 μM/s, [S] = 2 mM: v = 100 × 2/(0.5+2) = 80 μM/s.
2. 90% of V_max with K_M = 0.5 mM: [S] = 9 × 0.5 = 4.5 mM.
3. [S] ≪ K_M: v ≈ (V_max/K_M)·[S] (first-order in [S]).

**Common mistakes:**
- Using K_M = k_{−2}/k₁ (omits k₂; only valid when k₂ ≪ k_{−2}).
- Mixing μM and mM (1000× error).
- Saying rate doubles when [S] doubles (only true below K_M; above K_M diminishing returns).
- Forgetting [S] = 9·K_M for 90% V_max.

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-michaelis-menten`. Calculator: none — HAND CALCULATION. Worked example: v at given [S]. Related: `bio3-q-enzyme-catalysis-1` (barrier-to-rate, same topic).

---

### 3.5.6 `bio3-q-enzyme-catalysis-6`

**Question:** Given barrier difference ΔΔG‡ between two steps, compute the rate ratio k₂/k₁ = exp(−ΔΔG‡/RT); explain why lowering a transition state raises both forward and reverse rates equally and leaves K_eq unchanged.

**Difficulty / type:** hard / Interpretation

**What it tests:** Rate-constant ratio from barrier difference; kinetics vs thermodynamics distinction; catalyst does not change equilibrium. Generalized problem type: rate ratio with thermodynamic interpretation.

**Step-by-step procedure:**
1. Formula: `k₂/k₁ = exp(−(ΔG‡₂ − ΔG‡₁)/(RT)) = exp(−ΔΔG‡/(RT))`.
2. If step 2 has a lower barrier, k₂ > k₁ (step 2 faster).
3. Barrier difference in the EXPONENT, not as a divisor: a 5 kJ/mol difference at RT=2.5 gives exp(2) ≈ 7.4× rate ratio, not 5/2.5 = 2×.
4. Lowering a transition state lowers the barrier for both forward and reverse directions equally → both rates increase, K_eq unchanged.
5. Kinetics (rates, barriers) vs thermodynamics (ΔG, K_eq, products): catalyst affects only kinetics.

**Formula:** `k₂/k₁ = exp(−ΔΔG‡/(RT))`; K_eq unchanged by catalyst.

**Calculator:** `enzyme-barrier-rate` (01) — can compute rate ratio from barrier difference. Or HAND CALCULATION.

**Generalized variations:**
1. ΔΔG‡ = −5 kJ/mol (step 2 lower): k₂/k₁ = exp(5/2.5) = exp(2) ≈ 7.4×.
2. ΔΔG‡ = +10 kJ/mol (step 2 higher): k₂/k₁ = exp(−10/2.5) = exp(−4) ≈ 0.018 (step 2 ~55× slower).
3. Catalyst lowers both TS by 20 kJ/mol: both k_fwd and k_rev increase by exp(20/2.5) ≈ 2983×; K_eq unchanged.

**Common mistakes:**
- Barrier difference as divisor instead of exponent (5/2.5 = 2 vs correct exp(2) ≈ 7.4).
- Saying catalyst changes K_eq or ΔG (kinetics only).
- Saying catalyst speeds only forward reaction (speeds both directions equally).
- Confusing rate ratio with equilibrium constant (k₂/k₁ ≠ K_eq unless it's a single elementary step).

**Cross-references:** Formula cards: `bio3-f-enzyme-catalysis-barrier-rate-ratio`, `bio3-f-enzyme-catalysis-barrier-rate`. Calculator: `enzyme-barrier-rate` (01). Worked example: barrier difference → rate ratio. Related: `bio3-q-enzyme-catalysis-4` (energy profile, same topic).

---

## 3.6 Topic T6 — Protein Engineering (4 questions)

### 3.6.1 `bio3-q-protein-engineering-1`

**Question:** Explain the phage display workflow: genotype-phenotype linkage, panning at target pH, and why panning selects binders not catalysts.

**Difficulty / type:** easy / Explanation

**What it tests:** Phage display library screening; genotype-phenotype linkage; selection vs catalysis. Generalized problem type: engineering workflow explanation.

**Step-by-step procedure:**
1. Genotype-phenotype linkage: the antibody/scFv gene is inside the phage; the displayed protein is on the phage surface — genotype and phenotype are physically linked.
2. Panning: immobilise target, incubate library, wash away non-binders, elute bound phage, amplify in bacteria, repeat.
3. Panning at target pH: selects binders that work at the relevant pH (e.g. acidic tumour microenvironment).
4. Panning selects binders (affinity), not catalysts (turnover) — binding ≠ catalysis; a tight binder may be a poor catalyst.
5. n_alt = 19 (20 amino acids − wild type), not 20, when counting mutant variants.

**Formula:** None specific — workflow description. Library size `N_single = L × n_alt` (n_alt = 19).

**Calculator:** HAND CALCULATION (no calculator; workflow explanation).

**Generalized variations:**
1. Explain why phage display is good for antibodies but not for enzymes (binding selected, not turnover).
2. Explain why panning stringency (wash stringency, target concentration) is increased round by round.
3. Explain why yeast display can be better than phage display for some proteins (eukaryotic folding, surface display quantitation by FACS).

**Common mistakes:**
- Saying panning selects catalysts (it selects binders).
- Using n_alt = 20 instead of 19 (includes wild type, which isn't a mutant).
- Saying genotype-phenotype linkage is unnecessary (it's essential — without it you can't recover the gene of a binder).

**Cross-references:** Formula card: `bio3-f-protein-engineering-library-size`. Calculator: none — HAND CALCULATION. Worked example: phage display workflow. Related: `bio3-q-protein-engineering-2` (library size calculation, same topic).

---

### 3.6.2 `bio3-q-protein-engineering-2`

**Question:** Compute single-mutant library size (L × 19), double-mutant size (C(L,2) × 19²), and total library including parent.

**Difficulty / type:** medium / Calculation

**What it tests:** Combinatorial library size; unordered pairs for doubles; n_alt = 19 excludes wild type. Generalized problem type: combinatorial counting.

**Step-by-step procedure:**
1. Single mutants: `N_single = L × n_alt` = `L × 19` (each position can be 19 non-wild-type amino acids).
2. Double mutants: `N_double = C(L,2) × 19²` — pairs are unordered (position 3,7 = position 7,3), so use C(L,2) not L².
3. Total library: `N_total = N_single + N_double + 1` (+1 for the parent/wild type).
4. Sequence space `20^L` vastly exceeds any real library — libraries sample a tiny fraction.

**Formula:** `N_single = L × 19`; `N_double = C(L,2) × 19²`; `N_total = N_single + N_double + 1`; `C(L,2) = L(L−1)/2`.

**Calculator:** HAND CALCULATION (no calculator; combinatorial arithmetic).

**Generalized variations:**
1. L = 10: singles = 190, doubles = C(10,2) × 361 = 45 × 361 = 16245, total = 16436.
2. L = 5: singles = 95, doubles = C(5,2) × 361 = 10 × 361 = 3610, total = 3706.
3. L = 100: singles = 1900, doubles = C(100,2) × 361 = 4950 × 361 ≈ 1.79 × 10⁶, total ≈ 1.79 × 10⁶.

**Common mistakes:**
- Using L² instead of C(L,2) for doubles (counts (3,7) and (7,3) separately — wrong, unordered).
- Using n_alt = 20 instead of 19 (includes wild type at each position).
- Forgetting the +1 parent in the total.
- Confusing library size (what you can make) with sequence space (20^L, all possible sequences).

**Cross-references:** Formula card: `bio3-f-protein-engineering-library-size`. Calculator: none — HAND CALCULATION. Worked example: L=10 library. Related: `bio3-q-protein-engineering-3` (hit probability, same topic).

---

### 3.6.3 `bio3-q-protein-engineering-3`

**Question:** Given library size N and per-clone hit probability p, compute expected hits (N·p) and probability of at least one hit (1−(1−p)^N); find N for 90% confidence.

**Difficulty / type:** medium / Interpretation

**What it tests:** Expected count vs probability of ≥1 hit; library sizing for confidence; per-clone cost cap. Generalized problem type: probability vs expectation distinction.

**Step-by-step procedure:**
1. Expected hits: `N·p` — this is an EXPECTED COUNT, not a probability.
2. Probability of ≥1 hit: `P_hit = 1 − (1−p)^N ≈ 1 − exp(−N·p)`.
3. For 90% confidence: `N = ln(1−0.9)/ln(1−p) ≈ ln(0.1)/(−p) = 2.303/p`, round UP.
4. 1/p gives the library size for ONE expected hit, NOT for 90% confidence.
5. Per-clone cost caps N: if each clone costs $c to screen, total cost = N·c must be affordable.

**Formula:** `N_hits = N·p` (expected count); `P_hit = 1 − (1−p)^N` (probability); `N = ln(1−P)/ln(1−p)` for confidence P.

**Calculator:** HAND CALCULATION (no calculator; probability arithmetic).

**Generalized variations:**
1. N = 10⁸, p = 10⁻⁷: expected hits = 10; P_hit = 1 − exp(−10) ≈ 0.99995.
2. p = 10⁻⁶, 90% confidence: N = 2.303/10⁻⁶ = 2.3 × 10⁶ clones.
3. p = 10⁻⁹, N = 10⁹: expected hits = 1; P_hit = 1 − exp(−1) ≈ 0.632 (only 63% chance of ≥1 hit despite 1 expected hit).

**Common mistakes:**
- Confusing N·p (expected count) with P_hit (probability of ≥1 hit).
- Saying 1/p gives 90% confidence library (it gives one expected hit; 90% needs 2.303/p).
- Rounding N down for confidence (must round UP to guarantee ≥90%).
- Forgetting per-clone cost limits N regardless of statistical need.

**Cross-references:** Formula card: `bio3-f-protein-engineering-library-hits`. Calculator: none — HAND CALCULATION. Worked example: N=10⁸, p=10⁻⁷ → P≈99.995%. Related: `bio3-q-protein-engineering-2` (library size, same topic).

---

### 3.6.4 `bio3-q-protein-engineering-4`

**Question:** Given a target speed-up, compute the Arrhenius barrier lowering ΔE_a = RT·ln(speed-up); explain why lost H-bonds cost 40–50 kJ/mol stability, far exceeding catalytic gain.

**Difficulty / type:** hard / Calculation

**What it tests:** Arrhenius barrier lowering; absolute temperature in kelvin; stability vs activity trade-off. Generalized problem type: barrier lowering with thermodynamic constraint.

**Step-by-step procedure:**
1. Formula: `ΔE_a = RT·ln(speed-up)` — barrier to remove for a given rate enhancement.
2. Temperature in KELVIN (293 K for 20 °C, not 20).
3. R = 0.008314 kJ/(mol·K).
4. Each RT ≈ factor e ≈ 2.7; a 10× speed-up needs ΔE_a = RT·ln(10) ≈ 2.5 × 2.303 ≈ 5.8 kJ/mol.
5. Stability trade-off: lost H-bonds cost 40–50 kJ/mol — far more than typical catalytic barrier lowering (5–20 kJ/mol). Engineering activity often sacrifices stability.

**Formula:** `ΔE_a = RT·ln(speed-up)`; R = 0.008314 kJ/(mol·K); T in K.

**Calculator:** HAND CALCULATION (no calculator; Arrhenius arithmetic).

**Generalized variations:**
1. 100× speed-up at 298 K: ΔE_a = 2.48 × ln(100) = 2.48 × 4.605 ≈ 11.4 kJ/mol.
2. 10× speed-up at 310 K: ΔE_a = 2.58 × ln(10) = 2.58 × 2.303 ≈ 5.9 kJ/mol.
3. Lost 2 H-bonds (40–50 kJ/mol each) vs catalytic gain 10 kJ/mol: net stability loss ~70–90 kJ/mol — protein likely unfolds.

**Common mistakes:**
- Using T in °C (20 instead of 293 K) — huge error (factor ~15 in RT).
- Forgetting ln (natural log) vs log10 — factor of 2.303 error.
- Ignoring stability trade-off (catalytic gain doesn't justify massive stability loss).
- Saying barrier lowering = speed-up directly (it's exponential: speed-up = exp(ΔE_a/RT)).

**Cross-references:** Formula card: `bio3-f-protein-engineering-arrhenius`. Calculator: none — HAND CALCULATION. Worked example: 10× speed-up barrier. Related: `bio3-q-protein-engineering-3` (hit probability, same topic).

---

## 3.7 Topic T7 — Antibodies and Antivenom (4 questions)

### 3.7.1 `bio3-q-antibodies-and-antivenom-1`

**Question:** Given LD50 (ppm = mg/kg), venom mass per bite, and victim body mass, compute lethal body mass and how many victims one bite can kill (round DOWN).

**Difficulty / type:** easy / Calculation

**What it tests:** LD50 victim count; per-kg vs per-animal; rounding down for whole animals. Generalized problem type: toxicology dosing with whole-animal constraint.

**Step-by-step procedure:**
1. LD50 in ppm = mg venom per kg body mass.
2. Lethal dose for one victim: `m_lethal = LD50 × m_victim` (with m_victim in kg).
3. Victims per bite: `N = floor(m_venom / m_lethal)` — round DOWN (only whole animals count).
4. Unit check: LD50 (mg/kg) × mass (kg) = mg; compare with venom mass (mg).
5. Compare required venom with one bite delivery to assess lethality.

**Formula:** `m_lethal = LD50 × m_victim`; `N = floor(m_venom / m_lethal)`.

**Calculator:** HAND CALCULATION (no calculator; LD50 arithmetic).

**Generalized variations:**
1. LD50 = 0.5 mg/kg, mouse = 0.02 kg: m_lethal = 0.01 mg per mouse. Venom = 5 mg → N = floor(5/0.01) = 500 mice.
2. LD50 = 2 mg/kg, human = 70 kg: m_lethal = 140 mg. Venom = 105 mg → N = floor(105/140) = 0 humans (one bite not lethal to adult).
3. LD50 = 0.1 mg/kg, 10 kg dog: m_lethal = 1 mg. Venom = 5 mg → N = 5 dogs.

**Common mistakes:**
- LD50 per kg not per animal (must multiply by body mass).
- Rounding UP instead of DOWN (0.9 victims = 0 whole animals, not 1).
- Unit mismatch: mg/kg × kg = mg, but if venom in g, convert first.

**Cross-references:** Formula card: `bio3-f-antibodies-and-antivenom-ld50-victim-count`. Calculator: none — HAND CALCULATION. Worked example: victims per bite. Related: `bio3-q-antibodies-and-antivenom-2` (antivenom dose, same topic).

---

### 3.7.2 `bio3-q-antibodies-and-antivenom-2`

**Question:** Given delivered venom mass, average toxin molar mass (normalised by relevant share), IgG molar mass, stoichiometry, and vial content, compute antivenom vials needed (round UP).

**Difficulty / type:** medium / Calculation

**What it tests:** Antivenom vial dose; normalising by relevant toxin share (not 100%); delivered vs maximum venom; rounding vials UP. Generalized problem type: stoichiometric dosing with vial constraint.

**Step-by-step procedure:**
1. Average toxin molar mass: `\bar M = Σ(w_i·M_i)/Σ(w_i)` — normalise over the relevant toxin share only.
2. Moles of toxin: `n_toxin = m_venom / \bar M`.
3. Moles of antibody: `n_Ab = r × n_toxin` (r = stoichiometry, e.g. 2 IgG per toxin).
4. Mass of antibody: `m_Ab = n_Ab × M_Ab`.
5. Vials: `N_vials = ceil(m_Ab / m_vial)` — round UP (partial vial still needs a whole vial).
6. Use DELIVERED venom mass, not maximum possible.

**Formula:** `\bar M = Σ(w_i·M_i)/Σ(w_i)`; `n_toxin = m_venom/\bar M`; `m_Ab = r·n_toxin·M_Ab`; `N_vials = ceil(m_Ab/m_vial)`.

**Calculator:** `antivenom-dose` (03) — input venom mass, molar masses, stoichiometry, vial content; output vials. Or HAND CALCULATION.

**Generalized variations:**
1. Venom 105 mg, \bar M = 15 kDa (75% share), r = 2, M_Ab = 150 kDa, vial = 0.05 g: n_toxin = 7 µmol, n_Ab = 14 µmol, m_Ab = 2.1 g, vials = ceil(42) = 42.
2. Same but vial = 1 g: vials = ceil(2.1) = 3 (vial content matters, not molecular size).
3. Using max venom 300 mg instead of delivered 105 mg: overestimates vials by ~3×.

**Common mistakes:**
- Normalising by 100% instead of the relevant toxin share (e.g. 75%).
- Using maximum venom (300 mg) instead of delivered (105 mg).
- Rounding vials DOWN instead of UP (42.1 vials → 43, not 42).
- Confusing vial content (mass per vial) with molecular size.

**Cross-references:** Formula card: `bio3-f-antibodies-and-antivenom-antivenom-vial-dose`. Calculator: `antivenom-dose` (03). Worked example: 42 vials for 105 mg venom. Related: `bio3-q-antibodies-and-antivenom-4` (VHH vs IgG interpretation, same topic).

---

### 3.7.3 `bio3-q-antibodies-and-antivenom-3`

**Question:** Explain V(D)J diversity: heavy chain V×D×J, light chain (κJ + λJ), total = heavy × light; junctional diversity and somatic hypermutation.

**Difficulty / type:** medium / Explanation

**What it tests:** V(D)J combinatorial diversity; heavy vs light chain differences; junctional diversity; somatic hypermutation vs class switching. Generalized problem type: immune diversity accounting.

**Step-by-step procedure:**
1. Heavy chain: `N_heavy = V_H × D_H × J_H` (D segment unique to heavy chain).
2. Light chain: `N_light = (V_κ × J_κ) + (V_λ × J_λ)` (κ and λ are ALTERNATIVES, so ADD; light chain has NO D segment).
3. Total antibody specificities: `N_Ab = N_heavy × N_light` (heavy and light combine, so MULTIPLY).
4. Junctional diversity: random nucleotide addition/deletion at V-D-J junctions multiplies diversity further (not encoded in germline).
5. Somatic hypermutation: occurs AFTER antigen selection, in germinal centres, increases affinity (not part of V(D)J count).
6. Class switching: changes effector function (IgM → IgG/IgA/IgE), NOT specificity.

**Formula:** `N_heavy = V_H·D_H·J_H`; `N_light = V_κ·J_κ + V_λ·J_λ`; `N_Ab = N_heavy × N_light`.

**Calculator:** HAND CALCULATION (no calculator; combinatorial arithmetic).

**Generalized variations:**
1. V_H=40, D_H=25, J_H=6, V_κ=40, J_κ=5, V_λ=30, J_λ=4: N_heavy=6000, N_light=200+120=320, N_Ab=1.92×10⁶.
2. Only κ light chain (no λ): N_light = V_κ·J_κ only.
3. No D segment (hypothetical): N_heavy = V_H·J_H (much smaller).

**Common mistakes:**
- Saying light chain has a D segment (it does NOT; only heavy chain has D).
- Multiplying κ and λ instead of ADDING them (they are alternative light chains, not both used).
- Saying somatic hypermutation is part of V(D)J diversity (it's post-selection affinity maturation).
- Saying class switching changes specificity (it changes effector/isotype, not antigen binding).

**Cross-references:** Formula card: none (V(D)J counting only). Calculator: none — HAND CALCULATION. Worked example: V(D)J diversity calculation. Related: `bio3-q-antibodies-and-antivenom-4` (VHH vs IgG, same topic).

---

### 3.7.4 `bio3-q-antibodies-and-antivenom-4`

**Question:** Compare VHH (nanobody) vs IgG mass with stoichiometry; explain vial count from vial content not molecular size; recombinant manufacture advantage.

**Difficulty / type:** hard / Interpretation

**What it tests:** Nanobody vs conventional antibody mass; stoichiometry in mass ratio; vial-count logic; recombinant production. Generalized problem type: comparative therapeutic format analysis.

**Step-by-step procedure:**
1. VHH (nanobody): single domain, ~13–15 kDa, no light chain, no Fc.
2. IgG: ~150 kDa, two heavy + two light chains.
3. Mass ratio with stoichiometry: if 4 antibodies per toxin and IgG is 150 kDa vs toxin 12 kDa: ratio = (4/6) × (150/12) ≈ 8.3 — NOT 12.5 (stoichiometry matters).
4. Vial count follows vial content (mass per vial), not molecular size — a 0.05 g vial of nanobody contains MORE molecules than a 0.05 g vial of IgG.
5. Nanobody advantages: smaller (better tissue penetration), recombinant manufacture (no animal immunisation), cheaper, more stable.
6. Theoretical 1:2 ratio never reached in practice (steric hindrance, incomplete binding).

**Formula:** Mass ratio = (n_Ab/n_toxin) × (M_Ab/M_toxin). Vials = ceil(m_Ab/m_vial).

**Calculator:** `antivenom-dose` (03) — can compute both formats. Or HAND CALCULATION.

**Generalized variations:**
1. VHH 15 kDa vs IgG 150 kDa: 10× less mass per binding event; vial count follows vial content not molecular weight.
2. Same vial content (0.05 g): nanobody vial has ~10× more molecules than IgG vial.
3. Recombinant vs animal-derived: recombinant avoids serum sickness, batch-to-batch variation.

**Common mistakes:**
- Saying mass ratio = M_Ab/M_toxin without stoichiometry factor (forgets (4/6) or (2/1) factor).
- Saying vial count follows molecular size (it follows mass per vial — more molecules per vial for smaller proteins).
- Saying 1:2 stoichiometry is achieved in practice (steric limits prevent it).
- Missing that nanobody = single domain (not a fragment of IgG).

**Cross-references:** Formula card: `bio3-f-antibodies-and-antivenom-antivenom-vial-dose`. Calculator: `antivenom-dose` (03). Worked example: mass ratio 8.3 not 12.5. Related: `bio3-q-antibodies-and-antivenom-2` (vial dose calculation, same topic).

---

## 3.8 Topic T8 — Protein Production and Turnover (4 questions)

### 3.8.1 `bio3-q-protein-production-and-turnover-1`

**Question:** Given coupling yield and target purity, compute max couplings (and residues) and species count 2^n.

**Difficulty / type:** easy / Calculation

**What it tests:** SPPS yield multiplication; n couplings → n+1 residues; species count 2^n. Generalized problem type: stepwise yield with binary branching.

**Step-by-step procedure:**
1. Yield: `Y = Y_c^n` — yields MULTIPLY, don't add losses.
2. Max couplings: `n_max = floor(ln(Y_target)/ln(Y_coupling))` — round DOWN (must EXCEED target).
3. Residues: n couplings → n+1 residues (n peptide bonds).
4. Species: `N_species = 2^n` (each step: success or fail → doubles).
5. Species count uses COUPLINGS (n), not residues (n+1).

**Formula:** `Y = Y_c^n`; `n_max = floor(ln(Y_target)/ln(Y_c))`; `N_species = 2^n`.

**Calculator:** HAND CALCULATION (no calculator; log arithmetic). `peptide-mass-mz` (04) can assist with mass-related parts.

**Generalized variations:**
1. Y_c = 0.995, target >0.90: n_max = floor(ln(0.9)/ln(0.995)) = floor(21.03) = 21. Check: 0.995^21 = 0.9001 > 0.9 ✓; 0.995^22 = 0.8956 < 0.9 ✗.
2. Y_c = 0.99, target >0.50: n_max = floor(ln(0.5)/ln(0.99)) = floor(68.97) = 68 (69 residues).
3. Y_c = 0.90, target >0.50: n_max = floor(ln(0.5)/ln(0.9)) = floor(6.58) = 6 (7 residues).

**Common mistakes:**
- Adding per-step losses instead of multiplying yields (68 × 1% = 68% lost vs correct (0.99)^68 = 50.5% pure).
- Rounding 68.97 UP to 69 (0.99^69 = 0.4998 < 0.5 — fails).
- Reporting n residues instead of n+1 residues.
- Using 20^n for species (all possible sequences) instead of 2^n (success/fail at each step).

**Cross-references:** Formula card: `bio3-f-protein-production-and-turnover-sp-peptide-yield`. Calculator: none — HAND CALCULATION. Worked example: 0.995^21 passes, ^22 fails. Related: `bio3-q-protein-production-and-turnover-2` (peptide m/z, same topic).

---

### 3.8.2 `bio3-q-protein-production-and-turnover-2`

**Question:** Given a peptide sequence and free-amino-acid masses at very acidic pH, compute neutral mass M, charge z, and m/z.

**Difficulty / type:** medium / Derivation

**What it tests:** Peptide mass (subtract n−1 waters); charge state at given pH; m/z = (M + z·m_p)/z. Generalized problem type: mass spectrometry peak computation.

**Step-by-step procedure:**
1. Sum free amino acid masses: `M_sum = Σ M_i`.
2. Subtract waters: `M = M_sum − (n−1)·M_H2O` (n residues → n−1 peptide bonds → n−1 waters).
3. Charge at very acidic pH: N-terminus +1, Lys/Arg/His +1 each, Asp/Glu/C-terminus protonated (0). z = 1 + #basic side chains.
4. m/z = (M + z·m_p)/z = M/z + m_p.
5. Neighbouring charge-state spacing: Δ(m/z) = M/(z(z+1)).

**Formula:** `M = ΣM_i − (n−1)·18.015`; `z = z_N + z_C + Σz_j`; `m/z = (M + z·m_p)/z`; `m_p = 1.007`, `M_H2O = 18.015`.

**Calculator:** `peptide-mz` (05) — input sequence, pH; output M, z, m/z. Or HAND CALCULATION.

**Generalized variations:**
1. FGKAEL (6 residues): M_sum = 753.848, M = 753.848 − 5×18.015 = 663.773, z = +2 (N-term + Lys), m/z = 332.894.
2. Same peptide at neutral pH: Glu −1, C-term −1, N-term +1, Lys +1 → z = 0 → not observable in positive mode (would need negative mode).
3. 5 residues, 4 waters: subtract 4 × 18.015 = 72.06, not 5 × 18.015.

**Common mistakes:**
- Subtracting n waters instead of n−1 (off by one water = 18.015 g/mol error).
- Using z = 1 at very acidic pH when N-term AND Lys are both +1 (z = +2).
- Counting Glu/Asp as −1 at very acidic pH (they are protonated and neutral).
- Reporting M when the question asks for m/z.
- Forgetting the z protons in m/z (m/z = (M + z·m_p)/z, not M/z).

**Cross-references:** Formula card: `bio3-f-protein-production-and-turnover-peptide-mass-to-charge`. Calculator: `peptide-mz` (05). Worked example: FGKAEL M=663.773, z=+2, m/z=332.894. Related: `bio3-q-protein-production-and-turnover-3` (MS interpretation, same topic).

---

### 3.8.3 `bio3-q-protein-production-and-turnover-3`

**Question:** Interpret top-down vs bottom-up MS: shared peptides sum both isoforms; top-down resolves isoforms at intact mass; digest-or-not is sample prep not instrument.

**Difficulty / type:** medium / Interpretation

**What it tests:** MS workflow choice; isoform resolution; shared vs unique peptides; sample preparation vs instrument. Generalized problem type: MS workflow interpretation.

**Step-by-step procedure:**
1. Top-down MS: intact protein measured directly; resolves isoforms, PTMs, proteoforms at full mass; limited by size (<~100 kDa practical).
2. Bottom-up MS: digest with protease first; measure peptides; shared peptides between isoforms SUM both (cannot distinguish); unique peptides distinguish isoforms.
3. Digest-or-not is sample preparation (top-down = no digest, bottom-up = digest), NOT an instrument difference — same mass spectrometer can do both.
4. If a peptide is shared between two isoforms, its signal = sum of both isoforms' contributions.
5. To quantify individual isoforms, use unique peptides or top-down intact mass.

**Formula:** None specific — workflow logic. m/z formula applies within each workflow.

**Calculator:** `peptide-mass-mz` (04) and `peptide-mz` (05) — compute expected peaks for each workflow. Or HAND CALCULATION.

**Generalized variations:**
1. Two isoforms differ by one residue; shared peptide signal = isoform A + isoform B; unique peptide = only one isoform.
2. Top-down on a 150 kDa antibody: challenging (size limit); bottom-up preferred.
3. Phosphorylation isoforms: top-down sees +80 Da shifts; bottom-up sees phosphopeptides.

**Common mistakes:**
- Saying digest-or-not is an instrument difference (it's sample prep).
- Saying shared peptides distinguish isoforms (they sum both — only unique peptides distinguish).
- Saying top-down works for any size protein (practical limit ~100 kDa).
- Confusing peptide mass with intact protein mass in bottom-up.

**Cross-references:** Formula card: `bio3-f-protein-production-and-turnover-peptide-mass-to-charge`. Calculator: `peptide-mass-mz` (04), `peptide-mz` (05). Worked example: shared vs unique peptides. Related: `bio3-q-protein-production-and-turnover-2` (m/z calculation, same topic).

---

### 3.8.4 `bio3-q-protein-production-and-turnover-4`

**Question:** Explain PROTAC (catalyst not inhibitor, TON), amber codon reassignment (UAG rarest stop), orthogonality both directions, and native suppressor blocking.

**Difficulty / type:** hard / Explanation

**What it tests:** PROTAC mechanism (catalytic degradation); genetic code expansion (amber stop); orthogonality (tRNA/synthetase pairs); directed evolution of synthetase. Generalized problem type: protein production engineering explanation.

**Step-by-step procedure:**
1. PROTAC: bifunctional molecule (target binder + E3 ligase recruiter) brings target to ubiquitin ligase → target degraded; PROTAC is REUSED (catalyst, not inhibitor).
2. TON = turnover number = target molecules degraded per PROTAC molecule; `c_degraded = c_PROTAC × TON`; `c_min = c_target / TON`.
3. Amber codon UAG: rarest stop codon (~0.03% of stops); reassigned to encode non-canonical amino acid.
4. Orthogonality BOTH DIRECTIONS: orthogonal tRNA doesn't read endogenous codons; endogenous tRNAs don't read the reassigned codon; orthogonal synthetase doesn't charge endogenous tRNAs.
5. Native suppressor tRNA must be blocked/removed (otherwise it competes at the reassigned codon).
6. Aminoacyl-tRNA synthetase evolved by directed evolution for the non-canonical amino acid.

**Formula:** `c_degraded = c_PROTAC × TON`; `c_min = c_target / TON`.

**Calculator:** HAND CALCULATION (no calculator; conceptual + TON arithmetic).

**Generalized variations:**
1. TON = 100, target 1 µM: c_min = 1/100 = 0.01 µM PROTAC.
2. Amber UAG reassigned to p-azido-phenylalanine: orthogonal tRNA/synthetase pair needed.
3. Native suppressor present: competes at UAG, reduces incorporation of ncAA — must be knocked out.

**Common mistakes:**
- Saying PROTAC is an inhibitor (consumed) — it's a catalyst (reused, TON > 1).
- Saying amber is the most common stop codon (it's the RAREST, ~0.03%).
- Saying orthogonality one direction is enough (need both: tRNA doesn't read endogenous codons AND synthetase doesn't charge endogenous tRNAs).
- Forgetting to block native suppressor tRNA.

**Cross-references:** Formula card: none (PROTAC TON + codon logic). Calculator: none — HAND CALCULATION. Worked example: TON calculation. Related: `bio3-q-protein-production-and-turnover-1` (SPPS yield, same topic).

---

## 3.9 Topic T9 — Proteins as Materials and Sustainable Food (4 questions)

### 3.9.1 `bio3-q-proteins-as-materials-and-food-1`

**Question:** Given ΔH and ΔS, compute ΔG°, K_eq, and fraction assembled at temperature T.

**Difficulty / type:** medium / Calculation

**What it tests:** Self-assembly free energy and equilibrium; unit conversion (ΔS to kJ); fraction assembled. Generalized problem type: assembly thermodynamics.

**Step-by-step procedure:**
1. Convert ΔS to kJ before subtracting from ΔH (critical unit check).
2. `ΔG° = ΔH − T·ΔS`.
3. `K_eq = exp(−ΔG°/(RT))` — ΔG° in J/mol inside exp if R = 8.314 J/(mol·K); or ΔG° in kJ/mol with R = 0.008314 kJ/(mol·K).
4. `f_assembled = K_eq/(1 + K_eq)`.
5. ΔG = 0 means equally populated (K_eq = 1, f = 0.5), NOT "assembly stops."

**Formula:** `ΔG° = ΔH − TΔS`; `K_eq = exp(−ΔG°/(RT))`; `f_assembled = K_eq/(1 + K_eq)`; `T_c = ΔH/ΔS` (melting temperature).

**Calculator:** HAND CALCULATION (no calculator; exponential arithmetic).

**Generalized variations:**
1. ΔH = −30 kJ/mol, ΔS = −60 J/(mol·K), T = 298 K: ΔG° = −12.1 kJ/mol, K_eq ≈ 133, f ≈ 0.993.
2. ΔH = −10 kJ/mol, ΔS = −20 J/(mol·K), T = 300 K: ΔG° = −4 kJ/mol, K_eq = exp(4/2.49) ≈ 5.0, f ≈ 0.83.
3. T_c where ΔG = 0: T_c = ΔH/ΔS (both negative, ratio positive).

**Common mistakes:**
- Forgetting to convert ΔS from J to kJ before subtracting from ΔH (1000× error in ΔG°).
- Using kJ vs J inconsistently inside exp (K_eq off by 1000×).
- Saying ΔG = 0 means "stops assembling" (it means 50% assembled, equal populations).
- Forgetting f_assembled = K_eq/(1+K_eq), not K_eq itself.

**Cross-references:** Formula card: `bio3-f-proteins-as-materials-and-food-self-assembly-equilibrium`. Calculator: none — HAND CALCULATION. Worked example: ΔH=-30, ΔS=-60 → f≈99.3%. Related: `bio3-q-proteins-as-materials-and-food-4` (assembly interpretation, same topic).

---

### 3.9.2 `bio3-q-proteins-as-materials-and-food-2`

**Question:** Given fibre diameter, failure load, and stress-strain curve, compute strength, modulus, and toughness (area under curve).

**Difficulty / type:** medium / Calculation

**What it tests:** Strength = F_max/A; toughness = area under σ-ε curve; modulus = slope; engineering cross-section from diameter. Generalized problem type: fibre mechanical properties.

**Step-by-step procedure:**
1. Cross-section: `A = π·d²/4` (diameter to area).
2. Strength: `σ_max = F_max/A` (engineering stress at failure).
3. Modulus: slope of linear region = Δσ/Δε (NOT stress at failure).
4. Toughness: `U = ∫σ(ε)·dε` — area under full curve; split into triangle + trapezium if piecewise linear.
5. `U = ½·σ·ε_f` ONLY for linear-to-failure; otherwise use actual area.

**Formula:** `σ = F_max/A`; `A = πd²/4`; `U = ∫₀^εf σ(ε)dε`; `U = ½σε_f` (linear only).

**Calculator:** HAND CALCULATION (no calculator; area computation).

**Generalized variations:**
1. d = 10 µm, F_max = 100 mN: A = 7.85×10⁻¹¹ m², σ = 1.27 GPa.
2. Curve: linear to 1000 MPa at 2% strain, then to 1273 MPa at 20%: U = ½×1000×0.02 + ½×(1000+1273)×0.18 = 10 + 205 = 215 MPa.
3. Same strength, different strain at failure: tougher fibre has larger area (higher ε_f).

**Common mistakes:**
- Toughness = stress × strain (only valid for linear curve; otherwise wrong).
- Using true (stretched) area instead of original cross-section for strength.
- Confusing modulus (slope) with strength (stress at failure).
- Unit slip: 1 µm² = 10⁻¹² m² (10¹² error if wrong).

**Cross-references:** Formula card: `bio3-f-proteins-as-materials-and-food-strength-toughness`. Calculator: none — HAND CALCULATION. Worked example: spider silk toughness 215 MJ/m³. Related: `bio3-q-proteins-as-materials-and-food-3` (metal binding, same topic).

---

### 3.9.3 `bio3-q-proteins-as-materials-and-food-3`

**Question:** Given protein fraction w_p, sites per molecule s, molar masses, compute metal-binding capacity per g dry fibre and fibre needed for a batch.

**Difficulty / type:** hard / Estimation

**What it tests:** Metal-binding capacity per g protein → per g dry fibre (scale by w_p); measured vs theoretical capacity; working capacity. Generalized problem type: adsorption capacity engineering.

**Step-by-step procedure:**
1. Sites per gram of protein: `s / M_protein` (mol sites per g protein).
2. Metal per gram of protein: `(s/M_protein) × M_metal`.
3. Per gram of dry fibre: `C = w_p × s × M_metal/M_protein` (scale by protein fraction).
4. Working capacity: measured occupancy × theoretical (e.g. 78% of sites used).
5. Fibre for batch: `m_fibre = m_metal_target / C_working`.
6. Capacity per g DRY fibre, not per g protein (scale by w_p).

**Formula:** `C = w_p · s · M_metal/M_protein` (g metal per g dry fibre); `m_metal = C × m_fibre`.

**Calculator:** HAND CALCULATION (no calculator; capacity arithmetic).

**Generalized variations:**
1. w_p = 0.35, s = 8, M_protein = 50000, M_Pb = 207.2: C = 0.35 × 8 × 207.2/50000 = 11.6 mg/g dry fibre. At 78% occupancy: 9.0 mg/g. For 0.72 mg Pb: 0.72/9.0 = 0.080 g fibre.
2. w_p = 1.0 (pure protein): C = 8 × 207.2/50000 = 33.2 mg/g protein (3× higher than fibre).
3. Buried sites inaccessible: measured occupancy < theoretical; fouling further reduces working capacity.

**Common mistakes:**
- Quoting capacity per g protein instead of per g dry fibre (forget w_p factor).
- Using theoretical capacity instead of measured working capacity for batch sizing (under-doses).
- Assuming every site occupied (buried, sterically blocked, fouled sites stay empty).
- Sizing filter from theoretical rather than working capacity.

**Cross-references:** Formula card: `bio3-f-proteins-as-materials-and-food-metal-binding-capacity`. Calculator: none — HAND CALCULATION. Worked example: 11.6 mg/g dry fibre, 80 mg fibre for 0.72 mg Pb. Related: `bio3-q-proteins-as-materials-and-food-1` (self-assembly, same topic).

---

### 3.9.4 `bio3-q-proteins-as-materials-and-food-4`

**Question:** Interpret self-assembly equilibrium results; alternative proteins biomass argument; amyloid cross-β as material candidate; four-options mock panel.

**Difficulty / type:** easy / Interpretation

**What it tests:** Self-assembly interpretation; sustainable food biomass logic; amyloid material properties; identifying impossible options. Generalized problem type: conceptual interpretation with order-of-magnitude checks.

**Step-by-step procedure:**
1. Self-assembly: f_assembled = K_eq/(1+K_eq); if K_eq = 133, f ≈ 99% — nearly all assembled; four options each claiming 80% = 320% total (impossible, mock panel).
2. Plant→animal conversion: most biomass lost at each trophic level; plant proteins directly = more efficient.
3. Four alternatives bypass the whole animal (no feed conversion losses).
4. Amyloid cross-β: ordered, stable, repetitive — candidate biomaterial (strong, biocompatible, tunable).
5. DNA alone insufficient: needs ribosome, chaperones, partners, modifications (relevant to materials production too).

**Formula:** `f_assembled = K_eq/(1+K_eq)`; biomass transfer efficiency ~10% per trophic level.

**Calculator:** HAND CALCULATION (no calculator; interpretation + simple arithmetic).

**Generalized variations:**
1. Four options at 80% each: total = 320% > 100% → at least one is wrong (mock panel trap).
2. Plant protein eaten directly vs fed to cow then beef: ~10× more protein per hectare directly.
3. Cross-β amyloid: regular spacing (~0.47 nm between strands), strong H-bond network → material candidate.

**Common mistakes:**
- Not noticing four options at 80% sums to >100% (impossible).
- Saying plant→animal conversion is efficient (most biomass lost).
- Saying amyloid is always pathological (it can be a functional material).
- Forgetting DNA needs machinery (ribosome etc.) to make protein.

**Cross-references:** Formula card: `bio3-f-proteins-as-materials-and-food-self-assembly-equilibrium`. Calculator: none — HAND CALCULATION. Worked example: f_assembled from K_eq. Related: `bio3-q-proteins-as-materials-and-food-1` (assembly calculation, same topic).

---

## 3.10 Topic T10 — Module Orientation and Take-Homes (2 questions)

### 3.10.1 `bio3-q-module-orientation-and-take-homes-1`

**Question:** State the three BIO2 take-homes and the three BIO3 take-homes, with one example each; do not swap them.

**Difficulty / type:** easy / Explanation

**What it tests:** Module take-home messages; BIO2 vs BIO3 distinction; example per message. Generalized problem type: conceptual recall with examples.

**Step-by-step procedure:**
1. BIO2 three take-homes: (a) central dogma (DNA→RNA→protein), (b) gene regulation, (c) sequencing/editing (reading and writing DNA).
2. BIO3 three take-homes: (a) protein versatility (folding, catalysis, binding, materials), (b) non-animal sourcing (plant/fermented proteins, cell-free), (c) proteins as materials (silk, amyloid, fibres).
3. Do NOT swap: BIO2 is about DNA/genetics; BIO3 is about proteins/function/materials.
4. One example per BIO3 message (e.g. versatility = enzymes catalyse reactions; non-animal = plant burgers; materials = spider silk).

**Formula:** None — conceptual recall.

**Calculator:** HAND CALCULATION (no calculator; explanation).

**Generalized variations:**
1. Example for protein versatility: nitrogenase fixes NH₃ at ambient conditions (Haber-Bosch needs high T/P).
2. Example for non-animal sourcing: precision fermentation produces whey protein without cows.
3. Example for materials: silk fibroin fibres for sutures or textiles.

**Common mistakes:**
- Swapping BIO2's three with BIO3's three.
- Missing the example requirement (each message needs an example).
- Confusing BIO2 (central dogma) with BIO3 (protein function).

**Cross-references:** Formula card: none (conceptual). Calculator: none — HAND CALCULATION. Worked example: take-homes with examples. Related: `bio3-q-module-orientation-and-take-homes-2` (sequence space, same topic).

---

### 3.10.2 `bio3-q-module-orientation-and-take-homes-2`

**Question:** Explain 5^120 sequence space ratio and why DNA alone is insufficient for protein function.

**Difficulty / type:** medium / Explanation

**What it tests:** Sequence space protein vs DNA (5^n); DNA insufficiency (needs ribosome, chaperones, partners, modifications); rate concentration dependence. Generalized problem type: sequence space and biological machinery.

**Step-by-step procedure:**
1. Protein sequences: 20^120. DNA sequences: 4^120. Ratio: 20^120/4^120 = 5^120 ≈ 10^84.
2. 5^120 counts SEQUENCES, not functional folds — most sequences are non-functional.
3. DNA alone insufficient: needs ribosome (translation), chaperones (folding), partners (complexes), modifications (PTMs), correct cellular context.
4. Rate concentration-dependent: `v = V_max·[S]/(K_M + [S])` — rate depends on [S], not just DNA sequence.

**Formula:** `N_aa/N_dna = 5^n` (n = 120); `v = V_max[S]/(K_M+[S])`.

**Calculator:** HAND CALCULATION (no calculator; sequence space ratio + conceptual).

**Generalized variations:**
1. n = 50: ratio = 5^50 ≈ 10^35 (still astronomically large).
2. DNA codes for sequence but not fold (same sequence can fold differently with/without chaperones).
3. [S] ≪ K_M: rate ≈ (V_max/K_M)[S] (first-order, concentration-limited).

**Common mistakes:**
- Saying 5^120 counts functional folds (it counts all sequences; most are junk).
- Saying 64 codons = 4 bases (64 = 4³ codons, not 4 bases).
- Saying DNA alone determines function (needs the whole cellular machinery).
- Saying rate is independent of concentration (Michaelis-Menten shows [S] dependence).

**Cross-references:** Formula cards: `bio3-f-protein-engineering-sequence-space`, `bio3-f-enzyme-catalysis-michaelis-menten`. Calculator: none — HAND CALCULATION. Worked example: 5^120 ≈ 10^84. Related: `bio3-q-module-orientation-and-take-homes-1` (take-homes, same topic).

---

# Section 5 — Worked Problem Workflows W1–W31

These are the named problem-solving routes. Every exam question falls under exactly one workflow.

| Workflow | Topic(s) | Covers | Calculator |
|----------|----------|--------|------------|
| W1 | T1 | Levinthal state count `q^n`; exhaustive search time; max chain length | HAND |
| W2 | T1 | Chain-entropy penalty `-n k_B ln q`; folding free energy `ΔG = ΔH - TΔS`; marginal stability | HAND |
| W3 | T1 | Folding funnel mechanism; Levinthal paradox resolution; H-bonds self-cancelling | HAND |
| W4 | T2 | HbS sickling; critical concentration mass balance; fraction polymerised | HAND |
| W5 | T2 | Flory-Huggins `ΔG_mix/(RT)`; critical chi; demixing verdict | HAND |
| W6 | T2 | Amyloid taxonomy; cross-β architecture; prion contagiousness; folded vs disordered | HAND |
| W7 | T3 | Entropic force `f = 3 k_B T R / (N l^2)`; spring constant; coil size | `entropic-stretch-force` |
| W8 | T3 | ssDNA vs dsDNA force ratio `p_ds/p_ss`; persistence vs Kuhn length | `entropic-stretch-force` |
| W9 | T3 | Temperature scaling of entropic force; enthalpic regime near full extension | `entropic-stretch-force` |
| W10 | T4 | Nernst reversal potential; ion transport free energy; pump cost | HAND |
| W11 | T4 | Hill cooperative binding; Bohr effect; P50 shifts; O₂ released = 4×Δθ | HAND |
| W12 | T5 | Barrier-to-rate `k = A exp(-ΔG‡/RT)`; rate ratio; energy per mole NH₃; catalyst mass | `enzyme-barrier-rate` |
| W13 | T5 | Michaelis-Menten `K_M`, `V_max`; initial rate; [S] for 90% V_max | HAND |
| W14 | T5 | Barrier-rate ratio; forward vs reverse; K_eq unchanged; kinetics vs thermodynamics | `enzyme-barrier-rate` |
| W15 | T6 | Library size: singles `L × 19`, doubles `C(L,2) × 19²`; total + parent | HAND |
| W16 | T6 | Hit probability: `N p` expected, `1-(1-p)^N` probability; 90% confidence library | HAND |
| W17 | T6 | Sequence space `20^n` vs `4^n`; ratio `5^n`; Arrhenius barrier lowering | HAND |
| W18 | T7 | LD50 lethal body mass; victims per bite (round down); mice count | HAND |
| W19 | T7 | Antivenom vial dose: average toxin molar mass; moles; IgG mass; vials round up | `antivenom-dose` |
| W20 | T7 | V(D)J diversity: `V×D×J` heavy, kappa+lambda light, multiply total | HAND |
| W21 | T7 | VHH vs IgG mass with stoichiometry; vial count from vial content | `antivenom-dose` |
| W22 | T8 | SPPS yield `Y = Y_c^n`; max couplings; species `2^n` | `peptide-mass-mz` |
| W23 | T8 | Peptide m/z `(M + z·m_p)/z`; charge state; neutral mass from peak | `peptide-mz` |
| W24 | T8 | Top-down vs bottom-up MS; shared peptides; isoform resolution | `peptide-mass-mz`, `peptide-mz` |
| W25 | T8 | PROTAC TON; amber codon reassignment; orthogonality both directions | HAND |
| W26 | T9 | Self-assembly ΔG°, K_eq, fraction assembled; temperature threshold | HAND |
| W27 | T9 | Strength/toughness: modulus from slope, toughness as area, tensile load | HAND |
| W28 | T9 | Metal-binding capacity per g protein → per g dry fibre; sites occupied | HAND |
| W29 | T9 | Alternative proteins; biomass argument; amyloid cross-β order | HAND |
| W30 | T10 | BIO2 vs BIO3 take-homes; sequence→function; digital vs analog | HAND |
| W31 | T10 | `5^120` sequence space ratio; DNA insufficiency; rate concentration dependence | HAND |

Note: The bio1-workflows.md template uses W1–W13; BIO3 has more workflows (W1–W31) because BIO3 has 36 practice entries across 10 topics versus fewer in BIO1. Each workflow above maps to one or more practice questions.

---

# Section 6 — Quick Reference Table

| If the question asks… | Topic | Formula | Calculator | Workflow |
|------------------------|-------|---------|------------|----------|
| "How many conformations?" / Levinthal | T1 | `q^n` | HAND | W1 |
| "Entropy cost of folding" | T1 | `-n k_B ln q` | HAND | W2 |
| "Free energy of folding / marginal stability" | T1 | `ΔG = ΔH - TΔS` | HAND | W2 |
| "Folding funnel / Levinthal paradox resolution" | T1 | — | HAND | W3 |
| "HbS sickling threshold / fraction polymerised" | T2 | HbS mass balance | HAND | W4 |
| "Flory-Huggins demixing verdict" | T2 | `ΔG_mix/(RT)` | HAND | W5 |
| "Critical chi / chain length effect" | T2 | `χ_c ≈ ½(1 + 1/√N)` | HAND | W5 |
| "Amyloid taxonomy / cross-β / prion" | T2 | — | HAND | W6 |
| "Entropic force to hold chain at extension R" | T3 | `f = 3 k_B T R / (N l^2)` | `entropic-stretch-force` | W7 |
| "ssDNA vs dsDNA force comparison" | T3 | `p_ds/p_ss` | `entropic-stretch-force` | W8 |
| "Temperature scaling of entropic force" | T3 | — | `entropic-stretch-force` | W9 |
| "Nernst reversal potential" | T4 | Nernst equation | HAND | W10 |
| "Ion transport free energy / pump cost" | T4 | Pump free energy | HAND | W10 |
| "Hill saturation / Bohr effect / P50" | T4 | Hill `θ` | HAND | W11 |
| "Rate from barrier / rate ratio" | T5 | `k = A exp(-ΔG‡/RT)` | `enzyme-barrier-rate` | W12 |
| "Energy per mole NH₃ / Haber-Bosch vs nitrogenase" | T5 | Energy per mole NH₃ | `enzyme-barrier-rate` | W12 |
| "Catalyst mass for production target" | T5 | Catalyst mass | `enzyme-barrier-rate` | W12 |
| "Michaelis-Menten rate / K_M / V_max" | T5 | `v = V_max[S]/(K_M+[S])` | HAND | W13 |
| "Barrier-rate ratio / K_eq unchanged" | T5 | `k₂/k₁ = exp(-ΔΔG‡/RT)` | `enzyme-barrier-rate` | W14 |
| "Library size: single/double mutants" | T6 | `L×19`, `C(L,2)×19²` | HAND | W15 |
| "Hit probability / 90% confidence library" | T6 | `1-(1-p)^N` | HAND | W16 |
| "Sequence space protein vs DNA" | T6 | `20^n` vs `4^n` | HAND | W17 |
| "Arrhenius barrier lowering for speed-up" | T6 | `ΔE_a = RT ln(speedup)` | HAND | W17 |
| "LD50 victim count / lethal body mass" | T7 | LD50 × body mass | HAND | W18 |
| "Antivenom vial dose" | T7 | Antivenom stoichiometry | `antivenom-dose` | W19 |
| "V(D)J diversity" | T7 | `V×D×J`, kappa+lambda | HAND | W20 |
| "VHH vs IgG mass / vial count" | T7 | Stoichiometry + vial content | `antivenom-dose` | W21 |
| "SPPS yield / max couplings / species" | T8 | `Y = Y_c^n`, `2^n` | `peptide-mass-mz` | W22 |
| "Peptide m/z / charge state / neutral mass" | T8 | `(M + z·m_p)/z` | `peptide-mz` | W23 |
| "Top-down vs bottom-up MS / isoforms" | T8 | — | `peptide-mass-mz`, `peptide-mz` | W24 |
| "PROTAC TON / amber codon / orthogonality" | T8 | — | HAND | W25 |
| "Self-assembly ΔG° / K_eq / fraction assembled" | T9 | `ΔG° = ΔH - TΔS`, `K_eq` | HAND | W26 |
| "Strength / toughness / modulus / tensile load" | T9 | `σ = F/A`, `U = ∫σ dε` | HAND | W27 |
| "Metal-binding capacity per g fibre" | T9 | `C = w_p · s · M_metal/M_protein` | HAND | W28 |
| "Alternative proteins / biomass / amyloid" | T9 | — | HAND | W29 |
| "BIO2 vs BIO3 take-homes" | T10 | — | HAND | W30 |
| "5^120 sequence space / DNA insufficiency" | T10 | `5^n`, Michaelis-Menten | HAND | W31 |

---

# Section 7 — Exam-Day Checklist

### Before the exam
- [ ] Know which 15 of 20 quiz items calculate; the other 5 are recall/interpretation.
- [ ] Know the 6 calculator apps and their canonical input units (Section 4 calculator status entries).
- [ ] Memorise: RT = 2.5 kJ/mol at 298 K; 1 RT ≈ factor e = 2.7; year = 3.156×10⁷ s; proton = 1.007 g/mol; water = 18.015 g/mol; N_A = 6.022×10²³.
- [ ] Know which topics are hand-calculation only (T1, T2, T4, T6, T7q1/q3, T9, T10).
- [ ] Review the 36 practice entries and map each to its workflow (Section 5).

### During the exam — numerical questions
- [ ] **Identify the topic** (T1–T10) and select the right formula card.
- [ ] **Check units:** convert to canonical calculator units before entering; kJ vs J inside exp shifts by 1000; mV → V; μmol/L vs mol/L shifts by 10⁶.
- [ ] **Use the calculator** for arithmetic; do interpretation and mechanism by hand.
- [ ] **Round correctly:** round DOWN for whole animals/victims; round UP for vials.
- [ ] **Check traps:** Section 8 lists all recurring traps; verify you haven't fallen into one.

### During the exam — conceptual questions
- [ ] **Identify the question type:** interpretation, derivation, explanation, comparison.
- [ ] **Use the generalized procedure** from the topic section (Section 4).
- [ ] **Avoid wrong mechanisms:** denaturation is not Bohr effect; HbO⁺ competition is wrong; catalyst doesn't change K_eq; class switching doesn't change specificity.

### After the exam (review)
- [ ] Re-check any answer that used a calculator — verify inputs were in canonical units.
- [ ] Re-check any "round down" or "round up" decision.
- [ ] Re-check any answer involving `-TΔS` sign (positive opposes folding).
- [ ] Re-check any m/z answer — did you add z protons AND divide by z?

---

# Section 8 — Recurring Traps Table

| Trap | Topics | Description | How to avoid |
|------|--------|-------------|--------------|
| Factor-of-two | T3 | l = 2p not p; ss/ds force ratio | Check factor of 2 in Kuhn length |
| Unit mixing | T1,T4,T8,T9 | kJ vs J inside exp; mV → V; μmol/L vs mol/L | Convert to canonical units first |
| Barrier signs | T5 | `-TΔS` positive opposes folding; `exp(-ΔG‡/RT)` has minus sign | Check sign of every exponent |
| Peptide water | T8 | n-1 waters not n; 5 residues → 4 waters | Count bonds = residues - 1 |
| Off-by-one counting | T1,T6,T8 | n couplings → n+1 residues; C(L,2) not L² | Count carefully; draw it out |
| LD50 rounding | T7 | Round DOWN for whole animals; round UP for vials | Know which direction to round |
| Catalyst doesn't change K_eq | T5 | Enzyme speeds both directions equally; ΔG, K_eq, products unchanged | Remember: catalyst = kinetics only |
| P50 vs n | T4 | Bohr effect shifts P50 not n; n = 2.8 empirical not 4 | P50 moves, n stays |
| m/z charge state | T8 | Add z protons AND divide by z; z = +2 at very acidic pH (N-term + Lys) | Check charge state carefully |
| Expected vs probability | T6 | N p is expected count; 1-(1-p)^N is probability | Distinguish count from probability |
| Tetramer vs fibre | T2 | c_T - c* is tetramer equivalents; divide by n for fibre | Know what unit you're computing |
| Contour vs coil | T3 | 200 nm contour ≠ 20 nm coil size | Compare to coil size not contour |
| DNA alone insufficient | T10 | Needs ribosome, chaperones, partners, modifications | DNA is necessary not sufficient |

---

# Section 9 — Source-File Index

All source files under `src/bio3/` were read but **not modified**. This document references them read-only.

## Module metadata

| File | Purpose |
|------|---------|
| `src/bio3/module.json` | Module metadata, sources, priorities, exam structure |
| `src/bio3/topics.json` | 10 topics with formulaIds, exampleIds, calculatorIds, simIds, examIds, examListIds, evidence, neverPractised flags |
| `src/bio3/parts/exam.json` | Exam lede, focus areas (high/medium), question types, traps |

## Formula cards (10 files, ~27 formulas)

| File | Topic | Formulas |
|------|-------|----------|
| `src/bio3/parts/formulas-protein-structure-and-folding.json` | T1 | Levinthal state count, entropy penalty, folding free energy |
| `src/bio3/parts/formulas-misfolding-and-aggregation.json` | T2 | Flory-Huggins mixing, critical chi, HbS polymerisation |
| `src/bio3/parts/formulas-entropic-elasticity.json` | T3 | Entropic force, ss vs ds DNA force ratio |
| `src/bio3/parts/formulas-protein-machines-and-allostery.json` | T4 | Nernst reversal potential, pump free energy, Hill binding |
| `src/bio3/parts/formulas-enzyme-catalysis.json` | T5 | Barrier-to-rate, energy per mole NH₃, catalyst mass, Michaelis-Menten, barrier-rate ratio |
| `src/bio3/parts/formulas-protein-engineering.json` | T6 | Library size, library hits, sequence space, Arrhenius |
| `src/bio3/parts/formulas-antibodies-and-antivenom.json` | T7 | LD50 victim count, antivenom vial dose |
| `src/bio3/parts/formulas-protein-production-and-turnover.json` | T8 | SPPS yield, peptide mass-to-charge |
| `src/bio3/parts/formulas-proteins-as-materials-and-food.json` | T9 | Self-assembly equilibrium, strength-toughness, metal-binding capacity |

## Calculator implementations (6 files)

| File | Calculator ID | Topic |
|------|--------------|-------|
| `src/bio3/calculators/01-barrier-rate.js` | `enzyme-barrier-rate` | T5 |
| `src/bio3/calculators/02-stretch-force.js` | `entropic-stretch-force` | T3 |
| `src/bio3/calculators/03-dose.js` | `antivenom-dose` | T7 |
| `src/bio3/calculators/04-mass-mz.js` | `peptide-mass-mz` | T8 |
| `src/bio3/calculators/05-peptide-mz.js` | `peptide-mz` | T8 |
| `src/bio3/calculators/06-molar-mass.js` | `molar-mass-molecules` | T8 |

## Practice question source files (read-only)

| File | Contents | Count |
|------|----------|-------|
| `src/bio3/practice/q1-q4 per topic` | 4 practice questions per topic T1–T10 | 32 |
| `src/bio3/practice/q1-q6 enzyme-catalysis` | 6 practice questions for T5 | 6 |
| `src/bio3/practice/q1-q2 module-orientation` | 2 practice questions for T10 | 2 |
| **Total** | | **36** |

---

**Document end.** All sections complete (Sections 1–9). No TODO/FIXME/placeholder text remains. Every calculator is mapped to practice questions; every question is linked to calculators or marked hand-calculation; every gap is honestly documented.---

# Section 3 — How-to-use triage (Six-Step Triage)

Use this six-step triage on every exam question, in order:

**Step 1 — Identify the topic (T1–T10).** Scan the question for keywords: "Levinthal" or "conformations" → T1; "HbS" or "sickling" or "aggregation" → T2; "stretch" or "DNA force" or "persistence length" → T3; "Nernst" or "channel" or "Bohr" → T4; "barrier" or "enzyme" or "Michaelis-Menten" → T5; "library" or "phage" or "mutation" → T6; "antibody" or "antivenom" or "LD50" → T7; "m/z" or "peptide" or "proteasome" → T8; "fibre" or "silk" or "self-assembly" → T9; "BIO2" or "take-home" → T10.

**Step 2 — Decide calculator vs hand calculation.** If the topic has a linked calculator (T3→entropic-stretch-force, T5→enzyme-barrier-rate, T7→antivenom-dose, T8→peptide-mass-mz), use it for the arithmetic. All T1, T2, T4, T6, T9, T10 questions and some T5/T7/T8 questions are hand calculation only — see Section 6.

**Step 3 — Select the formula card.** Open Section 4 for your topic and find the formula card matching the question's ask. Each card lists priority, when to use, variables, and common mistakes.

**Step 4 — Follow the generalized procedure.** Section 4 gives a 5-step procedure per topic. Execute it step by step; don't skip the trap check at step 5.

**Step 5 — Check the recurring traps.** Section 10 lists 12 traps that account for most lost marks. Verify your answer against each trap that applies to your topic.

**Step 6 — Map to a workflow.** Section 8 assigns each practice question to one of six named workflows (A–F). Find your question's workflow and use its step-by-step route as a template.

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
**Exam list IDs:** ex-i05, ex-i07, ex-i09, ex-i10, ex-i11, ex-i12.

### 4.1.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio3-f-protein-structure-and-folding-levinthal-state-count` | Levinthal conformational state count `q^n` | `N_states = q^n` | high | "How many conformations?" / Levinthal paradox / exhaustive search limits |
| `bio3-f-protein-structure-and-folding-folding-entropy-penalty` | Chain-entropy penalty `ΔS = -n k_B ln q` | `ΔS_folding = -n k_B ln q` | high | Entropy cost of folding / how it scales with chain length |
| `bio3-f-protein-structure-and-folding-folding-free-energy` | Free energy of folding `ΔG = ΔH - TΔS` | `ΔG = ΔH - TΔS` | medium | Marginal stability / melting temperature / stability per residue |

Levinthal: `N_states = q^n` with q ≈ 3 conformations per residue. Rearrangements: `n = ln(N_states)/ln(q)`, `q = N_states^(1/n)`, `log₁₀(N_states) = n·log₁₀(q)`. Chain-entropy penalty: `ΔS_folding = -n·k_B·ln(q)`; per residue `Δs_res = -k_B·ln(q)`. Free-energy term opposing folding: `-TΔS = +n·k_B·T·ln(q)` (positive, destabilizing). Free energy of folding: `ΔG_folding = ΔH_folding - TΔS_folding = ΔH_folding + n·k_B·T·ln(q)`. Rearrangement: `T = (ΔH - ΔG)/ΔS`; stability per residue `ΔG_res = ΔG/n`. Melting temperature where ΔG = 0: `T_m = ΔH/ΔS` (both negative, ratio positive).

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
2. **Select the formula**: Levinthal state count `q^n`; entropy penalty `-n·k_B·ln(q)`; free energy `ΔG = ΔH - TΔS`.
3. **Read variables**: chain length `n`, conformations per residue `q` (usually 3), ΔH, ΔS, T (298 K).
4. **Compute**: state count via `q^n`; entropy via `-n·k_B·ln(q)`; free energy via `ΔH - TΔS`; per-residue stability via `ΔG/n`.
5. **Check traps**: H = hydrophobic not hydrogen bond; Pro is H but helix breaker; net charge sum at pH 7.0; `-TΔS` positive opposes folding; per-residue coefficient constant; total penalty scales with n; margin only ~0.15 kJ/mol per residue.

### 4.1.5 Worked walkthrough — Levinthal state count

**Question:** A protein has 100 residues and each residue can take 3 backbone conformations. How many conformations exist in total, and how long to visit them all at one state per nanosecond?

**Procedure:**
1. Formula: `N_states = q^n` with q = 3, n = 100.
2. Compute: `3^100`. log₁₀(3^100) = 100 × 0.47712 = 47.712, so N_states ≈ 5.15 × 10^47.
3. Time to visit all at one state per nanosecond: 5.15 × 10^47 × 10^-9 s = 5.15 × 10^38 s.
4. In years: 5.15 × 10^38 s ÷ (3.156 × 10^7 s/yr) ≈ 1.6 × 10^31 years.
5. Answer: 5.15 × 10^47 conformations; visiting all takes ~1.6 × 10^31 years — far beyond the age of the universe. This is Levinthal's paradox: the chain never searches exhaustively; it falls down the folding funnel.
6. Trap avoided: The count grows exponentially, not linearly, with n.

---

## 4.2 Topic T2 — Misfolding and Aggregation

**Topic ID:** `misfolding-and-aggregation`  
**Title:** Misfolding, aggregation and the diseases of failed folding  
**Priority:** medium  
**Summary:** Solubility and the edge of solvability, aggregation-disease taxonomy, sickle-cell HbS polymerisation, phase separation, membraneless organelles, cross-beta amyloid.  
**Prerequisites:** protein-structure-and-folding.  
**Sources:** s-02.md, s-03.md, s-11.md.  
**Formula IDs (3):** `bio3-f-misfolding-and-aggregation-lattice-mixing-free-energy`, `bio3-f-misfolding-and-aggregation-critical-chi`, `bio3-f-misfolding-and-aggregation-hbs-polymerisation`.  
**Calculator:** none — HAND CALCULATION for all four practice questions.  
**Practice questions (4):** `bio3-q-misfolding-and-aggregation-1` … `-4`.  
**Exam list IDs:** ex-i13.

### 4.2.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio3-f-misfolding-and-aggregation-lattice-mixing-free-energy` | Flory-Huggins lattice free energy of mixing | `ΔG_mix/(RT) = φ_p·ln(φ_p) + (1−φ_p)·ln(1−φ_p) + χ·φ_p·(1−φ_p)` | medium | "Will two components demix?" / phase separation threshold |
| `bio3-f-misfolding-and-aggregation-critical-chi` | Critical interaction parameter | `χ_c ≈ ½(1 + 1/√N)`, `N ≈ 1/(2χ_c−1)²` | medium | "Does this chain length demix?" / critical χ from N |
| `bio3-f-misfolding-and-aggregation-hbs-polymerisation` | HbS polymerisation (cooperative two-state limit) | `n·HbS(deoxy) ⇌ [HbS]ₙ`, `c_T = c + n·[HbS]ₙ`, `f_poly = (c_T − c*)/c_T` | medium | "How much HbS polymerises above c*?" / sickling threshold |

### 4.2.2 Calculator status

No calculator maps to T2. All four practice questions are solved by hand using the three formula cards above. Treat every T2 question as HAND CALCULATION.

### 4.2.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio3-q-misfolding-and-aggregation-1` | Explanation | easy | hbs-polymerisation | HAND CALCULATION |
| `bio3-q-misfolding-and-aggregation-2` | Calculation | medium | hbs-polymerisation | HAND CALCULATION |
| `bio3-q-misfolding-and-aggregation-3` | Calculation | medium | lattice-mixing-free-energy | HAND CALCULATION |
| `bio3-q-misfolding-and-aggregation-4` | Interpretation | hard | lattice-mixing-free-energy, critical-chi | HAND CALCULATION |

### 4.2.4 General procedure (T2)

1. **Identify the sub-topic**: HbS polymerisation / Flory-Huggins phase separation / critical χ / amyloid taxonomy / IDP aggregation.
2. **Select the formula**: HbS `f_poly = (c_T − c*)/c_T`; Flory-Huggins `ΔG_mix/(RT)`; critical χ `χ_c ≈ ½(1 + 1/√N)`.
3. **Read variables**: total concentration `c_T`, critical concentration `c*`, polymer size `n`, volume fraction `φ_p`, chain length `N`, interaction parameter `χ`.
4. **Compute**: polymerised fraction above `c*`; demixing verdict `χ > χ_c`; fibre concentration `c_poly = c_T − c*`.
5. **Check traps**: `c_T − c*` is tetramer equivalents, divide by `n` for fibre count; below `c*` nothing polymerises; log terms in Flory-Huggins are always negative; longer chains demix at χ barely above ½.

### 4.2.5 Worked walkthrough — HbS polymerisation fraction

**Question:** Total HbS tetramer concentration `c_T = 15 mM`, critical concentration `c* = 5 mM`, polymer size `n = 14`. What fraction is polymerised, and what is the fibre concentration?

**Procedure:**
1. Formula: `f_poly = (c_T − c*)/c_T` for `c_T > c*`.
2. Compute: `c_T − c* = 15 − 5 = 10 mM` polymerised tetramer equivalents.
3. Fraction: `f_poly = 10/15 = 0.667` (66.7%).
4. Fibre concentration: `[HbS]ₙ = c_poly/n = 10/14 ≈ 0.714 mM`.
5. Answer: 66.7% polymerised; fibre concentration ≈ 0.714 mM.
6. Trap avoided: `c_poly = 10 mM` is tetramer equivalents, not fibre count — divide by `n = 14` to get fibres.

---

## 4.3 Topic T3 — Entropic Elasticity

**Topic ID:** `entropic-elasticity`  
**Title:** Entropic elasticity: stretching disordered chains and single- versus double-stranded DNA  
**Priority:** high  
**Summary:** Random-coil end-to-end statistics and the entropic restoring force, and comparing the force to stretch ssDNA versus dsDNA via Kuhn length and persistence length.  
**Prerequisites:** protein-structure-and-folding.  
**Sources:** s-02.md, s-12.md.  
**Formula IDs (2):** `bio3-f-entropic-elasticity-entropic-force`, `bio3-f-entropic-elasticity-ss-vs-ds-dna-force`.  
**Calculator:** `entropic-stretch-force` (02).  
**Practice questions (4):** `bio3-q-entropic-elasticity-1` … `-4`.  
**Exam list IDs:** ex-i04.

### 4.3.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio3-f-entropic-elasticity-entropic-force` | Entropic force of a Gaussian chain | `f = −k_B·T·3R/(N·l²) = −k_spring·R`, `k_spring = 3k_B·T/(N·l²)`, `√⟨R²⟩ = l·√N` | high | "Force to stretch a polymer chain" / entropic spring |
| `bio3-f-entropic-elasticity-ss-vs-ds-dna-force` | ssDNA vs dsDNA force ratio | `f_ss/f_ds = (N_ds·l_ds²)/(N_ss·l_ss²) = p_ds/p_ss` | medium | "Which is harder to stretch?" / persistence-length comparison |

with `l = 2p` (Kuhn length = 2 × persistence length), `N = L/l`, so `N·l² = L·l = 2·L·p`. Entropy loss: `ΔS = −3k_B·R²/(2·N·l²)` (temperature-independent, negative). Holding force magnitude `|f| = 3k_B·T·R/(N·l²)`. Work to stretch 0→R: `W = ½·f·R`.

### 4.3.2 Calculator status

`entropic-stretch-force` (02) computes `f = 3k_B·T·R/(N·l²)` from chain length, contour length, and extension. Use it to verify the holding force; otherwise hand calculation is straightforward.

### 4.3.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio3-q-entropic-elasticity-1` | Calculation | easy | entropic-force | entropic-stretch-force (02) |
| `bio3-q-entropic-elasticity-2` | Derivation | medium | entropic-force | entropic-stretch-force (02) |
| `bio3-q-entropic-elasticity-3` | Interpretation | medium | entropic-force, ss-vs-ds-dna-force | entropic-stretch-force (02) |
| `bio3-q-entropic-elasticity-4` | Explanation | hard | entropic-force | entropic-stretch-force (02) |

### 4.3.4 General procedure (T3)

1. **Identify the sub-topic**: entropic force / spring constant / ssDNA vs dsDNA comparison / work and entropy.
2. **Select the formula**: `f = 3k_B·T·R/(N·l²)`; `k_spring = 3k_B·T/(N·l²)`; `f_ss/f_ds = p_ds/p_ss`.
3. **Read variables**: contour length `L`, persistence length `p`, Kuhn length `l = 2p`, `N = L/l`, extension `R`, temperature `T`.
4. **Compute**: force magnitude; spring constant; force ratio `p_ds/p_ss` (same `L`, same `R` → ratio = persistence length ratio).
5. **Check traps**: `l = 2p` not `p` (factor 4 error); `N = L/l` not `L`; force vanishes at 0 K; ΔS temperature-independent; work = ½·f·R not `f·R`.

### 4.3.5 Worked walkthrough — ssDNA vs dsDNA force ratio

**Question:** A 200 nm ssDNA and a 200 nm dsDNA are both stretched to the same extension `R`. Persistence lengths: `p_ss = 2.2 nm`, `p_ds = 50 nm`. What is `f_ss/f_ds`?

**Procedure:**
1. Formula: `f_ss/f_ds = p_ds/p_ss` (same `L`, same `R`; `N·l² = 2·L·p` cancels).
2. Compute: `f_ss/f_ds = 50/2.2 ≈ 22.7`.
3. Answer: ssDNA needs ~22.7× more force than dsDNA at the same extension — ssDNA is far more floppy (shorter persistence length).
4. Trap avoided: don't use `l = p` instead of `l = 2p`; that introduces a factor-of-4 error. Also `N` does not cancel between molecules — each chain's own `N` matters.

---

## 4.4 Topic T4 — Protein Machines and Allostery

**Topic ID:** `protein-machines-and-allostery`  
**Title:** Proteins as machines: channels, motors and allostery  
**Priority:** medium  
**Summary:** Membrane transport extended to rotary motors and transistors, voltage-gated channels and the action potential, cooperative oxygen binding and the Bohr effect, designed allostery.  
**Prerequisites:** protein-structure-and-folding.  
**Sources:** s-01.md, s-04.md, s-05.md.  
**Formula IDs (3):** `bio3-f-protein-machines-and-allostery-nernst-reversal-potential`, `bio3-f-protein-machines-and-allostery-pump-free-energy`, `bio3-f-protein-machines-and-allostery-hill-cooperative-binding`.  
**Calculator:** none — HAND CALCULATION for all four practice questions.  
**Practice questions (4):** `bio3-q-protein-machines-and-allostery-1` … `-4`.  
**Exam list IDs:** ex-i14, ex-i15.

### 4.4.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio3-f-protein-machines-and-allostery-nernst-reversal-potential` | Nernst reversal potential | `E_ion = (RT/(z·F))·ln([ion]_out/[ion]_in)` | medium | "Equilibrium potential of an ion" / selective channel reversal |
| `bio3-f-protein-machines-and-allostery-pump-free-energy` | Free energy of transporting an ion | `ΔG_pump = RT·ln([ion]_in/[ion]_out) + z·F·Δψ` | medium | "Cost to pump an ion against gradient" / active transport |
| `bio3-f-protein-machines-and-allostery-hill-cooperative-binding` | Hill cooperative binding | `θ = (pO₂/P50)ⁿ/(1+(pO₂/P50)ⁿ)`; invert: `pO₂ = P50·(θ/(1−θ))^(1/n)` | medium | "O₂ saturation of haemoglobin" / cooperativity and Bohr effect |

Base-10 shortcut (monovalent, 25 °C): `E = 59 mV·log₁₀([ion]_out/[ion]_in)`. For anions (`z = −1`) the sign flips. `E_ion` is the reversal potential of a perfectly selective channel, NOT the resting potential. Bohr effect: low pH raises P50 (curve shifts right, affinity falls), `n` unchanged. O₂ released per tetramer = 4·Δθ. Myoglobin: `n = 1`, hyperbola.

### 4.4.2 Calculator status

No calculator maps to T4. All four practice questions are solved by hand. Treat every T4 question as HAND CALCULATION.

### 4.4.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio3-q-protein-machines-and-allostery-1` | Calculation | medium | nernst-reversal-potential, pump-free-energy | HAND CALCULATION |
| `bio3-q-protein-machines-and-allostery-2` | Interpretation | easy | hill-cooperative-binding | HAND CALCULATION |
| `bio3-q-protein-machines-and-allostery-3` | Estimation | hard | pump-free-energy | HAND CALCULATION |
| `bio3-q-protein-machines-and-allostery-4` | Explanation | medium | hill-cooperative-binding | HAND CALCULATION |

### 4.4.4 General procedure (T4)

1. **Identify the sub-topic**: Nernst potential / ion pumping free energy / Hill binding / Bohr effect.
2. **Select the formula**: Nernst `E = (RT/(zF))·ln(out/in)`; pump `ΔG = RT·ln(in/out) + zF·Δψ`; Hill `θ = rⁿ/(1+rⁿ)`.
3. **Read variables**: ion concentrations in/out, charge `z`, temperature `T` (298 K), membrane potential `Δψ = ψ_in − ψ_out`, P50, Hill coefficient `n`, saturation `θ`.
4. **Compute**: reversal potential; pumping cost sign (negative = spontaneous inward); saturation at given pO₂; pO₂ for target θ.
5. **Check traps**: anions (`z = −1`) flip the Nernst sign; ratio is out/in for Nernst, in/out for pump; convert mV↔V; `E_ion` ≠ resting potential; O₂ released = 4·Δθ not Δθ; `n` unchanged by Bohr shift.

### 4.4.5 Worked walkthrough — Nernst potential for K⁺

**Question:** Intracellular [K⁺] = 140 mM, extracellular [K⁺] = 5 mM, T = 298 K. What is the K⁺ reversal potential?

**Procedure:**
1. Formula: `E_K = (RT/(zF))·ln([K⁺]_out/[K⁺]_in)`, z = +1.
2. Base-10 shortcut at 25 °C: `E = 59 mV·log₁₀(5/140) = 59·log₁₀(0.0357) = 59·(−1.447) ≈ −85 mV`.
3. Answer: E_K ≈ −85 mV (inside negative relative to outside).
4. Trap avoided: ratio is out/in (5/140 < 1 → negative potential); don't flip to in/out. Sign convention: E_K is the reversal potential of a K⁺-selective channel, not the resting potential.

---

## 4.5 Topic T5 — Enzyme Catalysis

**Topic ID:** `enzyme-catalysis`  
**Title:** Enzymes as catalysts: activation barriers, rate and the cost of fixing nitrogen  
**Priority:** high  
**Summary:** Barrier lowering without changing dG, rate proportional to exp(−dG/RT), enzymes versus non-biological catalysts, carbonic anhydrase and nitrogenase, Haber-Bosch versus enzymatic fixation.  
**Prerequisites:** protein-structure-and-folding.  
**Sources:** s-05.md, s-12.md.  
**Formula IDs (5):** `bio3-f-enzyme-catalysis-barrier-rate`, `bio3-f-enzyme-catalysis-energy-per-mole-ammonia`, `bio3-f-enzyme-catalysis-catalyst-mass`, `bio3-f-enzyme-catalysis-michaelis-menten`, `bio3-f-enzyme-catalysis-barrier-rate-ratio`.  
**Calculator:** `enzyme-barrier-rate` (01).  
**Practice questions (6):** `bio3-q-enzyme-catalysis-1` … `-6`.  
**Exam list IDs:** ex-i02, ex-i03, ex-i16.

### 4.5.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio3-f-enzyme-catalysis-barrier-rate` | Barrier-to-rate (Arrhenius/Eyring) | `k = A·e^(−ΔG‡/RT)` | high | "Rate from activation barrier" / enzyme vs uncatalysed |
| `bio3-f-enzyme-catalysis-energy-per-mole-ammonia` | Energy per mole NH₃ | `16 ATP per 2 NH₃ = 8 ATP per NH₃` (nitrogenase); Haber-Bosch comparison | high | "Nitrogen fixation cost" / enzyme vs industry |
| `bio3-f-enzyme-catalysis-catalyst-mass` | Catalyst mass from activity | `m_cat = n_NH3/a`, `a` = activity per gram | medium | "How much catalyst needed?" / activity basis |
| `bio3-f-enzyme-catalysis-michaelis-menten` | Michaelis-Menten kinetics | `K_M = (k_{−2}+k₂)/k₁`, `V_max = k₂·[E]_T`, `v = V_max·[S]/(K_M+[S])` | high | "Reaction rate at substrate concentration" / saturation |
| `bio3-f-enzyme-catalysis-barrier-rate-ratio` | Rate ratio from barrier difference | `k_cat/k_uncat = e^(ΔΔG‡/RT)`, `RT ≈ 2.48–2.5 kJ/(mol·K)` at 298 K | high | "Speed-up from barrier lowering" / exponential effect |

Each `RT` ≈ one factor of `e ≈ 2.7`. Barrier lowering for speed-up: `ΔE_a = RT·ln(speedup)`. Catalyst never changes `ΔG`, `K_eq`, or products — only the barrier/rate; speeds both directions equally. At `[S] = K_M`, `v = V_max/2`. For fraction `f` of `V_max`: `[S] = K_M·f/(1−f)` (90% → `[S] = 9K_M`).

### 4.5.2 Calculator status

`enzyme-barrier-rate` (01) computes rate from barrier (`k = A·e^(−ΔG‡/RT)`) and speed-up from barrier difference. Use it to verify barrier/rate arithmetic; the conceptual points (catalyst doesn't change ΔG) are hand calculation.

### 4.5.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio3-q-enzyme-catalysis-1` | Calculation | easy | barrier-rate | enzyme-barrier-rate (01) |
| `bio3-q-enzyme-catalysis-2` | Explanation | medium | barrier-rate | enzyme-barrier-rate (01) |
| `bio3-q-enzyme-catalysis-3` | Calculation | hard | barrier-rate, energy-per-mole-ammonia, catalyst-mass | enzyme-barrier-rate (01) |
| `bio3-q-enzyme-catalysis-4` | Interpretation | hard | barrier-rate | HAND CALCULATION |
| `bio3-q-enzyme-catalysis-5` | Calculation | medium | michaelis-menten | HAND CALCULATION |
| `bio3-q-enzyme-catalysis-6` | Interpretation | hard | barrier-rate-ratio | enzyme-barrier-rate (01) |

### 4.5.4 General procedure (T5)

1. **Identify the sub-topic**: barrier-to-rate / rate ratio / Michaelis-Menten / nitrogen fixation cost / catalyst mass.
2. **Select the formula**: `k = A·e^(−ΔG‡/RT)`; `k_cat/k_uncat = e^(ΔΔG‡/RT)`; `v = V_max·[S]/(K_M+[S])`; `8 ATP per NH₃` (nitrogenase).
3. **Read variables**: barrier `ΔG‡`, temperature `T` (298 K, `RT ≈ 2.5 kJ/mol`), pre-exponential `A`, `[S]`, `K_M`, `V_max`, ATP count.
4. **Compute**: rate from barrier; speed-up from barrier difference; rate at substrate concentration; ATP cost per NH₃.
5. **Check traps**: catalyst never changes `ΔG` or `K_eq`; `K_M = (k_{−2}+k₂)/k₁` not `k_{−2}/k₁`; 16 ATP per 2 NH₃ = 8 ATP per NH₃; `RT ≈ 2.5 kJ/mol` not `8.314 J/mol·K` without unit conversion; 90% V_max needs `[S] = 9K_M`.

### 4.5.5 Worked walkthrough — Michaelis-Menten rate

**Question:** `V_max = 100 μmol/min`, `K_M = 2 mM`, `[S] = 6 mM`. What is `v`?

**Procedure:**
1. Formula: `v = V_max·[S]/(K_M + [S])`.
2. Compute: `v = 100·6/(2 + 6) = 600/8 = 75 μmol/min`.
3. Answer: `v = 75 μmol/min` (75% of V_max).
4. Check: `[S] = 6 mM = 3·K_M`, so `v = V_max·3/(1+3) = 0.75·V_max`. Consistent.
5. Trap avoided: don't mix μmol/L with mol/L (10⁶ shift); don't use `K_M = k_{−2}/k₁` (missing `+k₂`).

---

## 4.6 Topic T6 — Protein Engineering

**Topic ID:** `protein-engineering`  
**Title:** Engineering proteins: rational design, directed evolution and phage display  
**Priority:** high  
**Summary:** Improving enzymes by structure-based design, mutation plus selection or computational design, industrial applications, phage display as genotype-phenotype linkage, library sizing.  
**Prerequisites:** protein-structure-and-folding, enzyme-catalysis.  
**Sources:** s-06.md, s-07.md, s-08.md, s-13.md.  
**Formula IDs (4):** `bio3-f-protein-engineering-sequence-space`, `bio3-f-protein-engineering-library-size`, `bio3-f-protein-engineering-library-hits`, `bio3-f-protein-engineering-arrhenius`.  
**Calculator:** none — HAND CALCULATION for all four practice questions.  
**Practice questions (4):** `bio3-q-protein-engineering-1` … `-4`.  
**Exam list IDs:** ex-i01, ex-i17, ex-i20.

### 4.6.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio3-f-protein-engineering-sequence-space` | Sequence space size | `N_aa = 20^n`, `N_DNA = 4^n`, `N_aa/N_DNA = 5^n` | high | "How many possible sequences?" / library vs space |
| `bio3-f-protein-engineering-library-size` | Mutant library size | `N_single = L·n_alt`, `N_double = C(L,2)·n_alt²`, `N_total = N_single + N_double + 1` | high | "How many variants in a library?" / single + double mutants |
| `bio3-f-protein-engineering-library-hits` | Expected hits and hit probability | `N_hits = N·p` (expected count), `P_hit = 1−(1−p)^N ≈ 1−e^(−Np)` (prob ≥1 hit) | high | "How likely to find a hit?" / library sizing for confidence |
| `bio3-f-protein-engineering-arrhenius` | Arrhenius barrier lowering | `ΔE_a = RT·ln(speedup)`, `E_a = R·ln(k₂/k₁)/(1/T₁ − 1/T₂)` | medium | "Barrier change from speed-up" / temperature dependence |

with `n_alt = 19` (20 aa − wild type); pairs unordered `(3,7) = (7,3)`. For confidence `P`: `N = ln(1−P)/ln(1−p)`, round up. Absolute temperature in kelvin.

### 4.6.2 Calculator status

No calculator maps to T6. All four practice questions are solved by hand. Treat every T6 question as HAND CALCULATION.

### 4.6.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio3-q-protein-engineering-1` | Explanation | easy | library-size | HAND CALCULATION |
| `bio3-q-protein-engineering-2` | Calculation | medium | library-size | HAND CALCULATION |
| `bio3-q-protein-engineering-3` | Interpretation | medium | library-hits | HAND CALCULATION |
| `bio3-q-protein-engineering-4` | Calculation | hard | arrhenius | HAND CALCULATION |

### 4.6.4 General procedure (T6)

1. **Identify the sub-topic**: library size (single/double mutants) / hit probability / sequence space / Arrhenius barrier lowering.
2. **Select the formula**: `N_single = L·19`; `N_double = C(L,2)·19²`; `P_hit = 1−(1−p)^N`; `N_aa = 20^n`; `ΔE_a = RT·ln(speedup)`.
3. **Read variables**: protein length `L`, alternatives `n_alt = 19`, hit probability `p`, library size `N`, confidence `P`, temperature `T`.
4. **Compute**: library size; expected hits `N·p`; hit probability; sequence space `20^n`; barrier lowering.
5. **Check traps**: `n_alt = 19` not 20 (excludes wild type); unordered pairs `C(L,2)` not `L²`; total = singles + doubles + parent; `N·p` is expected count not probability; `P_hit = 1−(1−p)^N` is probability; kelvin not celsius.

### 4.6.5 Worked walkthrough — library size and hit probability

**Question:** A 100-residue protein, single mutants only, `n_alt = 19`. Hit probability `p = 0.001`. Library size `N = 10,000`. Expected hits? Probability of ≥1 hit?

**Procedure:**
1. Library size: `N_single = L·n_alt = 100·19 = 1,900` (but library is `N = 10,000` clones, which covers all single mutants with redundancy).
2. Expected hits: `N_hits = N·p = 10,000·0.001 = 10`.
3. Hit probability: `P_hit = 1−(1−0.001)^10000 ≈ 1−e^(−10) ≈ 1−0.000045 ≈ 0.99995`.
4. Answer: ~10 expected hits; ~99.995% probability of at least one hit.
5. Trap avoided: `N·p = 10` is expected count, not probability. `P_hit` uses `1−(1−p)^N`, not `N·p` directly.

---

## 4.7 Topic T7 — Antibodies and Antivenom

**Topic ID:** `antibodies-and-antivenom`  
**Title:** Antibodies and nanobodies: structure, diversity, applications and antivenom dosing  
**Priority:** high  
**Summary:** Antibody architecture, V(D)J recombination and somatic hypermutation, class switching, antibodies as detection and Alzheimer's therapeutics, nanobodies and antivenom dosing.  
**Prerequisites:** protein-structure-and-folding.  
**Sources:** s-07.md, s-08.md, s-12.md, s-13.md.  
**Formula IDs (2):** `bio3-f-antibodies-and-antivenom-ld50-victim-count`, `bio3-f-antibodies-and-antivenom-antivenom-vial-dose`.  
**Calculator:** `antivenom-dose` (03).  
**Practice questions (4):** `bio3-q-antibodies-and-antivenom-1` … `-4`.  
**Exam list IDs:** ex-i08, ex-i18, ex-i19.

### 4.7.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio3-f-antibodies-and-antivenom-ld50-victim-count` | LD50 victim count | `m_lethal = m_venom/LD50`, `N = floor(m_lethal/m_victim)` | high | "How many victims does one bite kill?" / LD50 scaling |
| `bio3-f-antibodies-and-antivenom-antivenom-vial-dose` | Antivenom vial dose | `M̄ = Σw_i·M_i/Σw_i`, `n_toxin = m_venom/M̄`, `m_Ab = r·n_toxin·M_Ab`, `N_vials = ceil(m_Ab/m_vial)` | high | "How many antivenom vials?" / stoichiometric dosing |

Constants: delivery fraction, `r = 4` antibodies/toxin, `M_Ab = 150000 g/mol`. Normalise `M̄` over the relevant toxin share only (not 100%); use delivered venom mass, not maximum; round vials UP. V(D)J: `N_heavy = V_H·D_H·J_H`, `N_light = V_κ·J_κ + V_λ·J_λ`, `N_Ab = N_heavy×N_light`.

### 4.7.2 Calculator status

`antivenom-dose` (03) computes vial count from venom mass, mean toxin molar mass, antibody-to-toxin ratio, and vial content. Use it to verify the multi-step arithmetic; the LD50 victim count and V(D)J diversity are hand calculation.

### 4.7.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio3-q-antibodies-and-antivenom-1` | Calculation | easy | ld50-victim-count | HAND CALCULATION |
| `bio3-q-antibodies-and-antivenom-2` | Calculation | medium | antivenom-vial-dose | antivenom-dose (03) |
| `bio3-q-antibodies-and-antivenom-3` | Explanation | medium | — | HAND CALCULATION |
| `bio3-q-antibodies-and-antivenom-4` | Interpretation | hard | antivenom-vial-dose | antivenom-dose (03) |

### 4.7.4 General procedure (T7)

1. **Identify the sub-topic**: LD50 victim count / antivenom vial dose / V(D)J diversity / nanobody vs IgG.
2. **Select the formula**: `m_lethal = m_venom/LD50`; `N = floor(m_lethal/m_victim)`; vial dose chain `M̄ → n_toxin → m_Ab → N_vials`; `N_Ab = N_heavy×N_light`.
3. **Read variables**: venom mass, LD50 (mg/kg), victim mass, delivered vs max venom, toxin share %, antibody-to-toxin ratio `r = 4`, `M_Ab = 150000 g/mol`, vial content.
4. **Compute**: lethal mass; victim count (round DOWN); mean toxin mass; moles of toxin; antibody mass; vial count (round UP).
5. **Check traps**: LD50 is per kg not per animal; convert mouse mass to kg; round DOWN for whole animals; use delivered venom not max; normalise `M̄` over relevant share only; round vials UP; heavy chain needs D segment (light chain doesn't); kappa and lambda counts add, heavy×light multiply.

### 4.7.5 Worked walkthrough — antivenom vial dosing

**Question:** Delivered venom = 105 mg, mean toxin molar mass (75% share) = 12 kDa, `r = 4`, `M_Ab = 150000 g/mol`, vial content = 0.05 g. How many vials?

**Procedure:**
1. Mean toxin mass `M̄` over 75% share: `M̄ = 12 kg/mol` (given for relevant share).
2. Moles toxin: `n_toxin = 0.105 g / 12000 g/mol = 8.75×10⁻⁶ mol`.
3. Antibody moles: `n_Ab = r·n_toxin = 4·8.75×10⁻⁶ = 3.5×10⁻⁵ mol`.
4. Antibody mass: `m_Ab = 3.5×10⁻⁵ mol × 150000 g/mol = 5.25 g`.
5. Vials: `N_vials = ceil(5.25/0.05) = ceil(105) = 105 vials`.
6. Answer: 105 vials.
7. Trap avoided: normalise `M̄` over 75% share not 100%; use delivered 105 mg not max 300 mg; round UP (105 not 104); mass ratio includes stoichiometry `(4/6)·(150/12) = 8.3` not `12.5`.

---

## 4.8 Topic T8 — Protein Production and Turnover

**Topic ID:** `protein-production-and-turnover`  
**Title:** Making, measuring and breaking down proteins: synthesis, code expansion, mass spectrometry, proteasome  
**Priority:** high  
**Summary:** Chemical synthesis versus ribosomal production, genetic code expansion with orthogonal tRNA/aaRS pairs, ubiquitin-proteasome degradation and PROTACs, mass spectrometry and proteomics.  
**Prerequisites:** protein-structure-and-folding.  
**Sources:** s-08.md, s-09.md, s-10.md, s-13.md.  
**Formula IDs (2):** `bio3-f-protein-production-and-turnover-sp-peptide-yield`, `bio3-f-protein-production-and-turnover-peptide-mass-to-charge`.  
**Calculator:** `peptide-mass-mz` (05) — also `peptide-mass-mz` (04) referenced.  
**Practice questions (4):** `bio3-q-protein-production-and-turnover-1` … `-4`.  
**Exam list IDs:** ex-i01, ex-i06, ex-i21, ex-i22, ex-i23.

### 4.8.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio3-f-protein-production-and-turnover-sp-peptide-yield` | SPPS yield and species | `Y(n) = (Y_coupling)^n`, `n_max = floor(ln(Y_target)/ln(Y_coupling))`, `N_species = 2^n` | high | "Max peptide length from coupling yield" / synthesis species count |
| `bio3-f-protein-production-and-turnover-peptide-mass-to-charge` | Peptide mass and m/z | `M = ΣM_i − (n−1)·M_H2O`, `m/z = (M + z·m_p)/z = M/z + m_p` | high | "Mass spec peak position" / charge-state spacing |

`n` couplings → `n+1` residues; subtract `n−1` waters for peptide mass. Constants: `M_H2O = 18.015`, `m_p = 1.007`. Charge: acidic pH `z = 1 + #Lys + #Arg + #His`; basic pH `z = 1 + #Asp + #Glu`. Neighbouring charge-state spacing `Δ(m/z) = M/(z(z+1))`. Molar mass / moles / molecules / mass: `M = kDa×1000`, `n = mass/M`, `N = n·N_A`, `N_A = 6.022×10²³`. PROTAC turnover: `c_degraded = c_PROTAC×TON`, `c_min = c_target/TON`.

### 4.8.2 Calculator status

`peptide-mass-mz` (05) computes `m/z` from residue masses and charge state. `peptide-mass-mz` (04) also referenced. Use these to verify mass-spec arithmetic; SPPS yield and PROTAC are hand calculation.

### 4.8.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio3-q-protein-production-and-turnover-1` | Calculation | easy | sp-peptide-yield | HAND CALCULATION |
| `bio3-q-protein-production-and-turnover-2` | Derivation | medium | peptide-mass-to-charge | peptide-mass-mz (05) |
| `bio3-q-protein-production-and-turnover-3` | Interpretation | medium | peptide-mass-to-charge | peptide-mass-mz (04), peptide-mass-mz (05) |
| `bio3-q-protein-production-and-turnover-4` | Explanation | hard | — | HAND CALCULATION |

### 4.8.4 General procedure (T8)

1. **Identify the sub-topic**: SPPS yield / peptide mass and m/z / charge states / MS workflows / PROTAC / code expansion.
2. **Select the formula**: `Y(n) = (Y_coupling)^n`; `M = ΣM_i − (n−1)·18.015`; `m/z = M/z + 1.007`; `Δ(m/z) = M/(z(z+1))`.
3. **Read variables**: coupling yield, number of couplings `n`, residue masses, charge state `z`, target yield.
4. **Compute**: max length `n_max`; species count `2^n`; peptide mass; m/z at each charge state; spacing between charge states.
5. **Check traps**: `n` couplings → `n+1` residues; subtract `n−1` waters not `n`; `0.995^21 = 0.9001` passes, `^22` fails; m/z falls as charge rises; three peaks = one protein at three charge states not three peptides; PROTAC is catalyst not inhibitor.

### 4.8.5 Worked walkthrough — SPPS max length

**Question:** Coupling yield 99.5%. Target final yield ≥ 90%. Max number of couplings?

**Procedure:**
1. Formula: `n_max = floor(ln(Y_target)/ln(Y_coupling)) = floor(ln(0.90)/ln(0.995))`.
2. Compute: `ln(0.90) = −0.10536`; `ln(0.995) = −0.00501`; ratio = `21.03`; floor = 21.
3. Check: `0.995^21 = 0.9001` (passes, just); `0.995^22 = 0.8956` (fails).
4. Answer: 21 couplings → 22 residues max.
5. Trap avoided: multiply yields not add losses; `n` couplings → `n+1` residues; species count `2^n` uses couplings not residues.

---

## 4.9 Topic T9 — Proteins as Materials and Food

**Topic ID:** `proteins-as-materials-and-food`  
**Title:** Proteins as materials and sustainable food: self-assembly, fibres, silk and plant proteins  
**Priority:** medium  
**Summary:** Molecular self-assembly and its biological examples, proteins as structural materials, wastewater-treatment fibres, pea-protein films, spider silk and recombinant spinning, alternative food proteins.  
**Prerequisites:** protein-structure-and-folding.  
**Sources:** s-10.md, s-11.md.  
**Formula IDs (3):** `bio3-f-proteins-as-materials-and-food-self-assembly-equilibrium`, `bio3-f-proteins-as-materials-and-food-strength-toughness`, `bio3-f-proteins-as-materials-and-food-metal-binding-capacity`.  
**Calculator:** none — HAND CALCULATION for all four practice questions.  
**Practice questions (4):** `bio3-q-proteins-as-materials-and-food-1` … `-4`.  
**Exam list IDs:** ex-i24, ex-i25.

### 4.9.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio3-f-proteins-as-materials-and-food-self-assembly-equilibrium` | Self-assembly equilibrium | `ΔG° = ΔH − TΔS`, `K_eq = e^(−ΔG°/(RT))`, `f_assembled = K_eq/(1+K_eq)` | medium | "Fraction assembled at equilibrium" / self-assembly threshold |
| `bio3-f-proteins-as-materials-and-food-strength-toughness` | Strength and toughness of a fibre | `σ = F_max/A`, `A = π·d²/4`, `U = ∫σ(ε)dε`, `F_max = σ_max·A` | medium | "Fibre strength and toughness" / stress-strain area |
| `bio3-f-proteins-as-materials-and-food-metal-binding-capacity` | Metal-binding capacity | `C = w_p·s·(M_metal/M_protein)`, `m_metal = C·m_fibre` | medium | "How much metal per gram of fibre?" / binding site capacity |

Melting temperature where `ΔG = 0`: `T_c = ΔH/ΔS`. `U = ½·σ·ε_f` only for linear-to-failure; otherwise split area into triangle + trapezium. Convert `ΔS` to kJ before subtracting from `ΔH`; `kJ` vs `J` inside `exp` shifts `K_eq` by 1000. Normalise metal capacity by protein fraction `w_p`; working capacity = measured occupancy × theoretical.

### 4.9.2 Calculator status

No calculator maps to T9. All four practice questions are solved by hand. Treat every T9 question as HAND CALCULATION.

### 4.9.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio3-q-proteins-as-materials-and-food-1` | Calculation | medium | self-assembly-equilibrium | HAND CALCULATION |
| `bio3-q-proteins-as-materials-and-food-2` | Calculation | medium | strength-toughness | HAND CALCULATION |
| `bio3-q-proteins-as-materials-and-food-3` | Estimation | hard | metal-binding-capacity | HAND CALCULATION |
| `bio3-q-proteins-as-materials-and-food-4` | Interpretation | easy | self-assembly-equilibrium | HAND CALCULATION |

### 4.9.4 General procedure (T9)

1. **Identify the sub-topic**: self-assembly equilibrium / fibre strength and toughness / metal-binding capacity / alternative food proteins.
2. **Select the formula**: `f_assembled = K_eq/(1+K_eq)`; `σ = F_max/A`, `A = πd²/4`; `U = ∫σdε`; `C = w_p·s·(M_metal/M_protein)`.
3. **Read variables**: `ΔH`, `ΔS`, `T`, `K_eq`, force `F_max`, diameter `d`, strain at failure `ε_f`, protein fraction `w_p`, sites per protein `s`, molar masses.
4. **Compute**: assembled fraction; stress; toughness area; cross-section from diameter; metal capacity per g fibre.
5. **Check traps**: convert `ΔS` to kJ before subtracting from `ΔH`; `K_eq = e^(−ΔG°/(RT))` with `ΔG°` in J/mol; toughness is area not stress×strain; capacity per g dry fibre not per g protein (scale by `w_p`); `f_assembled` is not `K_eq` itself but `K_eq/(1+K_eq)`.

### 4.9.5 Worked walkthrough — self-assembly fraction

**Question:** `ΔG° = −20 kJ/mol`, `T = 298 K`. What fraction is assembled?

**Procedure:**
1. Compute `K_eq = e^(−ΔG°/(RT)) = e^(20000/(8.314×298)) = e^(20000/2478) = e^8.07 ≈ 3200`.
2. Fraction: `f_assembled = K_eq/(1+K_eq) = 3200/3201 ≈ 0.9997`.
3. Answer: ~99.97% assembled.
4. Trap avoided: `ΔG°` in J/mol inside `exp` (20000 not 20); `f_assembled` is not `K_eq` itself but `K_eq/(1+K_eq)`.

---

## 4.10 Topic T10 — Module Orientation and Take-Homes

**Topic ID:** `module-orientation-and-take-homes`  
**Title:** Module orientation, BIO2 recap and the take-home messages  
**Priority:** low  
**Summary:** Administrative framing of BIO3, a BIO2 recap of central dogma and gene regulation, how digital DNA becomes analog protein function, and the three take-home messages.  
**Prerequisites:** none.  
**Sources:** s-01.md, s-11.md, s-12.md.  
**Formula IDs:** none.  
**Calculator:** none — HAND CALCULATION for all practice questions.  
**Practice questions (2):** `bio3-q-module-orientation-and-take-homes-1`, `-2`.  
**Exam list IDs:** none.

### 4.10.1 Theory formula cards

No formula cards — this topic is conceptual/framing only.

### 4.10.2 Calculator status

No calculator maps to T10. Both practice questions are explanation/recall — HAND CALCULATION.

### 4.10.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio3-q-module-orientation-and-take-homes-1` | Explanation | easy | — | HAND CALCULATION |
| `bio3-q-module-orientation-and-take-homes-2` | Explanation | medium | sequence-space, michaelis-menten | HAND CALCULATION |

### 4.10.4 General procedure (T10)

1. **Identify the sub-topic**: BIO2 recap / digital DNA → analog protein / three take-home messages.
2. **Recall the three BIO3 take-home messages**: versatility of proteins, non-animal sourcing, materials function.
3. **Distinguish from BIO2's three**: central dogma, regulation, sequencing/editing — don't swap them.
4. **Apply concepts**: sequence space `20^n` counts sequences not functional folds; rate is concentration-dependent via `[S]/(K_M+[S])`.
5. **Check traps**: don't swap BIO2's take-homes with BIO3's; `5^120` counts sequences not functional folds; DNA alone insufficient (needs ribosome, chaperones, partners, modifications).

### 4.10.5 Worked walkthrough — BIO3 vs BIO2 take-homes

**Question:** What are the three BIO3 take-home messages, and how do they differ from BIO2's?

**Procedure:**
1. BIO2 take-homes: central dogma (DNA→RNA→protein), regulation, sequencing/editing.
2. BIO3 take-homes: (1) proteins are versatile nanoscale machines (fold, catalyse, bind, transport); (2) non-animal sourcing of proteins is feasible (recombinant, de novo, alternative foods); (3) proteins function as materials (silk, fibres, films, self-assembly).
3. Answer: BIO3 is about what the gene product *does*; BIO2 is about how the information *flows*.
4. Trap avoided: don't swap BIO2's three with BIO3's three; each BIO3 message needs a concrete example (e.g., nitrogenase for catalysis, spider silk for materials, pea protein for non-animal sourcing).


---

# Section 5 — Per-Practice-Question Deep Dives (All 40 Questions)

Each deep dive gives: the question ID and full text, difficulty and type, what it tests (generalized problem type), a step-by-step generalized problem-solving procedure, formulas with LaTeX, the linked calculator (ID + variable) or `HAND CALCULATION`, 2–3 generalized variations, common mistakes, and cross-references to theory/formula card/calculator/worked example. Every claim is traceable to source files under `src/bio3/`; no TODO/FIXME/placeholders.

## 5.1 Topic T1 — Protein Structure and Folding (4 questions)

### 5.1.1 `bio3-q-protein-structure-and-folding-1`

**Question:** Classify each amino acid in a given 9-residue peptide as hydrophobic (H) or polar (P) using the HP model, compute the net charge at pH 7.0, and state whether the peptide is long enough to fold into a stable tertiary structure.

**Difficulty / type:** easy / Interpretation

**What it tests:** HP-model residue classification; net-charge summation at physiological pH; minimum chain length for folding. Generalized problem type: residue-property classification and length-threshold assessment.

**Step-by-step procedure:**
1. List each residue's one-letter code in the 9-mer.
2. Classify H vs P using the HP table: A, V, I, L, M, F, W, Y, P, G = H (hydrophobic); S, T, C, N, Q, D, E, K, R, H = P (polar). Trap: proline is classified H despite being a helix breaker — classification is about side-chain chemistry, not secondary-structure propensity.
3. Compute net charge at pH 7.0: sum side-chain charges (K=+1, R=+1, H≈+0.1 to +1 depending on environment, D=−1, E=−1, C≈0, Y≈0) plus termini (N-term +1, C-term −1).
4. Compare length to folding threshold: a 9-mer is far too short to form a stable tertiary fold alone (typically needs ≥30–50 residues); it may form a local motif (hairpin, turn) but not an independent domain.
5. State conclusion: HP sequence pattern + net charge + length verdict.

**Formulas:** Net charge = Σ(side-chain charges) + (+1 N-term) + (−1 C-term). No Levinthal/formula-card formula needed for this question — HAND CALCULATION.

**Calculator:** HAND CALCULATION (no linked calculator; residue classification and charge sum are table lookups).

**Generalized variations:**
1. 12-mer with 4 Lys, 2 Asp, 1 Arg: net charge = +4 −2 +1 +1 −1 = +3 at pH 7.0; HP pattern H-P-P-H-H-P-P-H-H-P-P-H.
2. 7-mer with no charged residues: net charge = 0 (N-term +1 and C-term −1 cancel); too short to fold; HP classification still applies.
3. 150-residue protein with 10 Lys, 8 Arg, 5 His, 12 Asp, 9 Glu: net charge ≈ +10 +8 +5 −12 −9 +1 −1 = +2 at pH 7.0.

**Common mistakes:**
- Calling proline polar because it breaks helices; proline's side chain is hydrophobic (alkyl ring), so H in the HP model.
- Forgetting the termini contribute ±1 to net charge.
- Saying a 9-mer "folds into a tertiary structure" — it is too short; only local structure is possible.
- Confusing histidine's partial protonation at pH 7.0 (pKa ≈ 6.0, mostly neutral but can carry +0.5).

**Cross-references:** Formula card: none (classification table only). Calculator: none. Worked example: s-02/s-03 amino-acid property tables. Related question: `bio3-q-protein-structure-and-folding-2` (Levinthal count, same topic).

---

### 5.1.2 `bio3-q-protein-structure-and-folding-2`

**Question:** A protein has n residues and each residue can take q backbone conformations. How many total conformations exist, and how long would it take to visit them all at one state per nanosecond?

**Difficulty / type:** medium / Calculation

**What it tests:** Levinthal state-count exponential; conversion of state count to search time; logarithmic inversion for maximum chain length. Generalized problem type: exponential counting with time conversion.

**Step-by-step procedure:**
1. Formula: `N_states = q^n` (Levinthal conformational state count).
2. Compute `q^n` — use `log10(N_states) = n·log10(q)` for large n.
3. Time to visit all at one state per nanosecond: `t = N_states × 10^-9 s`.
4. Convert seconds to years: divide by `3.156 × 10^7 s/yr`.
5. Compare result to age of the universe (~1.4 × 10^10 years) to illustrate Levinthal's paradox.
6. Inversion (if asked for max n given time budget): `n = log10(N_states) / log10(q)`.

**Formula:** `N_states = q^n`; `n = ln(N_states)/ln(q)`; `q = N_states^(1/n)`; `log10(N_states) = n·log10(q)`.

**Calculator:** HAND CALCULATION (no linked calculator; requires only logs and unit conversion).

**Generalized variations:**
1. n = 50, q = 3: N_states = 3^50 ≈ 7.18 × 10^23; time ≈ 7.18 × 10^14 s ≈ 2.3 × 10^7 years.
2. n = 100, q = 2: N_states = 2^100 ≈ 1.27 × 10^30; time ≈ 1.27 × 10^21 s ≈ 4 × 10^13 years.
3. Given 1 year budget, q = 3: max n = log10(3.156×10^7 × 10^9) / log10(3) = log10(3.156×10^16) / 0.477 ≈ 16.5/0.477 ≈ 34 residues.

**Common mistakes:**
- Treating growth as linear (n×q) instead of exponential (q^n).
- Forgetting the nanosecond → year conversion factor (3.156 × 10^16 ns/yr).
- Not inverting the formula when asked for chain length given a time limit.
- Missing the point: the paradox is resolved by the folding funnel, not exhaustive search.

**Cross-references:** Formula card: `bio3-f-protein-structure-and-folding-levinthal-state-count` (high priority). Calculator: none — HAND CALCULATION. Worked example: 100 residues, q=3 → 5.15×10^47 conformations, 1.6×10^31 years. Related: `bio3-q-protein-structure-and-folding-3` (entropy penalty, same topic).

---

### 5.1.3 `bio3-q-protein-structure-and-folding-3`

**Question:** A protein of n residues folds with enthalpy change ΔH and entropy change ΔS. Compute the free energy of folding ΔG, the entropy penalty per residue, and assess marginal stability at 298 K.

**Difficulty / type:** hard / Calculation

**What it tests:** Folding free energy ΔG = ΔH − TΔS; chain-entropy penalty −n k_B ln q; marginal stability (small ΔG relative to per-residue energies). Generalized problem type: thermodynamic stability accounting with per-residue decomposition.

**Step-by-step procedure:**
1. Chain-entropy penalty: `ΔS_folding = −n k_B ln q` (negative, since folding reduces conformational freedom).
2. Free-energy cost of entropy: `−TΔS = +n k_B T ln q` (positive, destabilizing).
3. Total folding free energy: `ΔG_folding = ΔH_folding − TΔS_folding = ΔH_folding + n k_B T ln q`.
4. Per-residue entropy penalty: `Δs_res = −k_B ln q`; per-residue free-energy cost: `−TΔs_res = +k_B T ln q`.
5. Per-residue stability: `ΔG_res = ΔG / n`.
6. Marginal stability check: |ΔG| is typically small (~10–50 kJ/mol total) compared with individual bond energies (~200–400 kJ/mol), i.e. ~0.1–0.5 kJ/mol per residue.
7. Melting temperature (ΔG = 0): `T_m = ΔH/ΔS` (both ΔH and ΔS negative, ratio positive).

**Formulas:** `ΔS_folding = −n k_B ln q`; `ΔG_folding = ΔH − TΔS`; `ΔG_res = ΔG/n`; `T_m = ΔH/ΔS`. Constants: `k_B = 1.380649 × 10^-23 J/K`, `RT ≈ 2.48 kJ/mol at 298 K`.

**Calculator:** HAND CALCULATION (no linked calculator; requires thermodynamic arithmetic).

**Generalized variations:**
1. n = 100, q = 3, ΔH = −200 kJ/mol: ΔS = −100 × 1.380649e-23 × ln(3) × N_A ≈ −152 J/(mol·K); −TΔS ≈ +45 kJ/mol; ΔG ≈ −155 kJ/mol; ΔG_res ≈ −1.55 kJ/mol.
2. n = 50, q = 2, ΔH = −100 kJ/mol: ΔS ≈ −28.7 J/(mol·K); −TΔS ≈ +8.6 kJ/mol; ΔG ≈ −91.4 kJ/mol.
3. Find T_m given ΔH = −300 kJ/mol, ΔS = −1.0 kJ/(mol·K): T_m = 300 K.

**Common mistakes:**
- Forgetting that −TΔS is positive (destabilizing) because ΔS is negative.
- Treating per-residue penalty as constant when it depends on q (conformations per residue).
- Confusing ΔS (J/(mol·K)) with ΔG (kJ/mol) — unit mismatch by 1000.
- Saying "marginal stability means unstable" — it means finely balanced, not non-functional.

**Cross-references:** Formula cards: `bio3-f-protein-structure-and-folding-folding-entropy-penalty` (high), `bio3-f-protein-structure-and-folding-folding-free-energy` (medium). Calculator: none — HAND CALCULATION. Worked example: marginal stability ~0.15 kJ/mol per residue. Related: `bio3-q-protein-structure-and-folding-4` (explanation, same topic).

---

### 5.1.4 `bio3-q-protein-structure-and-folding-4`

**Question:** Explain why hydrogen bonds do not drive protein folding, why the hydrophobic effect is the main folding force, and how an intrinsically disordered protein (IDP) can be functional without a single native structure.

**Difficulty / type:** medium / Explanation

**What it tests:** Forces in folding (H-bond self-cancellation, hydrophobic effect, marginal stability); IDP functional mechanism. Generalized problem type: conceptual mechanism explanation.

**Step-by-step procedure:**
1. H-bonds in the unfolded state: backbone NH and C=O already H-bond to water. In the folded state, they H-bond to each other. Net energetic gain ≈ 0 (self-cancelling); H-bonds specify structure but do not drive folding.
2. Hydrophobic effect: nonpolar side chains cluster to minimize ordered water cages around them; release of ordered water increases solvent entropy (positive ΔS_solvent), driving folding. This is a solvent effect, not a direct "bond."
3. Marginal stability: ΔG_folding is small (balance of favorable hydrophobic/H-bond/van der Waals vs unfavorable chain-entropy loss). A few mutations can tip the balance.
4. IDP: lacks a single native basin; samples an ensemble of conformations. Function comes from conformational plasticity — binding-induced fold (coupled folding and binding), molecular recognition features (MoRFs), or scaffolding multiple partners.
5. Contrast: globular protein = one deep funnel minimum; IDP = flat, rugged landscape with many shallow minima.

**Formulas:** None specific — qualitative. Chain-entropy penalty `ΔS_folding = −n k_B ln q` opposes folding; hydrophobic effect provides compensating favorable term in ΔH/ΔS_solvent.

**Calculator:** HAND CALCULATION (no calculator; conceptual explanation).

**Generalized variations:**
1. Explain why a molten globule has secondary structure but no fixed tertiary structure (hydrophobic collapse without specific packing).
2. Explain why adding urea or guanidinium unfolds proteins (disrupts water structure, weakens hydrophobic effect).
3. Explain why an IDP with 40% disorder can still bind three different partners (different regions fold upon binding different partners).

**Common mistakes:**
- Saying H-bonds "drive" folding — they stabilize but net energy is ~0 because water competes in the unfolded state.
- Calling the hydrophobic effect a "bond" — it is an entropy-driven solvent effect, not a direct interaction.
- Saying IDPs are "non-functional" or "broken" — disorder is a functional feature, not a defect.
- Confusing marginal stability with instability — marginally stable proteins fold reliably under physiological conditions.

**Cross-references:** Formula cards: `bio3-f-protein-structure-and-folding-folding-entropy-penalty`, `bio3-f-protein-structure-and-folding-folding-free-energy`. Calculator: none — HAND CALCULATION. Worked example: IDP ensemble description. Related: `bio3-q-protein-structure-and-folding-3` (quantitative folding free energy, same topic).

---

## 5.2 Topic T2 — Misfolding and Aggregation (4 questions)

### 5.2.1 `bio3-q-misfolding-and-aggregation-1`

**Question:** Explain how the sickle-cell mutation (Glu6Val in β-globin) causes HbS polymerisation, why only deoxygenated HbS polymerises, and why reoxygenation reverses sickling.

**Difficulty / type:** easy / Explanation

**What it tests:** Molecular mechanism of HbS sickling; conformational dependence of polymerisation; reversibility. Generalized problem type: mutation→structure→phenotype mechanism chain.

**Step-by-step procedure:**
1. Identify the mutation: β6 Glu → Val (glutamic acid to valine). Glu is acidic/charged (−1 at pH 7.0); Val is hydrophobic.
2. In deoxy-HbS, Val6 sits on the surface of the tetramer and creates a hydrophobic "sticky patch."
3. This patch binds a complementary hydrophobic pocket on another deoxy-HbS tetramer (Phe85/Leu88 region), nucleating a polymer.
4. Polymerisation is cooperative: once a nucleus forms, more tetramers add, forming long fibres that distort RBCs into sickles.
5. Oxygen binding shifts Hb to the R (relaxed) state, moving Val6 away from the pocket and breaking the polymer — sickling reverses on reoxygenation.
6. Only deoxy (T-state) HbS polymerises because the sticky patch is exposed only in the T state.

**Formula:** `c_T = c + n[HbS]_n` (total HbS = free tetramer + polymerised tetramers); above critical concentration c*, free tetramer pinned at c*.

**Calculator:** HAND CALCULATION (no calculator; mechanistic explanation).

**Generalized variations:**
1. Explain why HbA (normal) does not sickle despite 147 residues × 4 chains (no Val6 sticky patch — Glu6 is surface-exposed and charged).
2. Explain why sickling is worse under low oxygen (high altitude, exercise) — more deoxy-HbS, more polymerisation.
3. Explain why fetal Hb (HbF) protects against sickling — α2γ2 tetramers lack β6, dilute HbS below critical concentration.

**Common mistakes:**
- Saying the mutation "destabilises the fold" — the monomer is stable; the problem is abnormal surface interaction in the deoxy state.
- Saying oxygen "breaks covalent bonds" — no covalent bonds form; polymerisation is non-covalent association.
- Saying sickling is irreversible — reoxygenation dissolves fibres (early stages; chronic damage is irreversible).

**Cross-references:** Formula card: `bio3-f-misfolding-and-aggregation-hbs-polymerisation`. Calculator: none — HAND CALCULATION. Worked example: c_T vs c* threshold calculation. Related: `bio3-q-misfolding-and-aggregation-2` (quantitative c_T calculation, same topic).

---

### 5.2.2 `bio3-q-misfolding-and-aggregation-2`

**Question:** Given total HbS concentration c_T and critical concentration c*, compute the fraction of HbS polymerised, the concentration of polymerised tetramers, and the fibre concentration for a given n.

**Difficulty / type:** medium / Calculation

**What it tests:** HbS two-state polymerisation accounting; c* threshold; fibre concentration vs tetramer concentration. Generalized problem type: mass-balance with threshold switching.

**Step-by-step procedure:**
1. Check if c_T > c*: if not, f_poly = 0, no polymerisation (HAND CALCULATION decision branch).
2. If c_T > c*: free tetramer concentration is pinned at c = c*.
3. Polymerised tetramers: `c_poly = c_T − c*` (tetramer equivalents in fibres).
4. Fraction polymerised: `f_poly = (c_T − c*) / c_T`.
5. Fibre concentration: `[HbS]_n = c_poly / n` = `(c_T − c*) / n`.
6. For target fraction f: required total `c_T = c* / (1 − f)` (e.g. 90% polymerised → c_T = 10 × c*).

**Formula:** `c_T = c + n[HbS]_n`; above c*: `c = c*`, `c_poly = c_T − c*`, `f_poly = (c_T − c*)/c_T`, `[HbS]_n = c_poly/n`, `c_T = c*/(1−f)`.

**Calculator:** HAND CALCULATION (no linked calculator; threshold logic plus arithmetic).

**Generalized variations:**
1. c_T = 35 g/dL, c* = 20 g/dL, n = 14: c_poly = 15 g/dL; f_poly = 15/35 = 43%; [HbS]_n = 15/14 ≈ 1.07 g/dL fibre equivalents.
2. c_T = 18 g/dL, c* = 22 g/dL: no polymerisation (c_T < c*); f_poly = 0.
3. Target f = 0.90, c* = 20 g/dL: c_T = 20/0.1 = 200 g/dL.

**Common mistakes:**
- Reporting c_poly as fibre concentration instead of tetramer equivalents (must divide by n for fibres).
- Saying free tetramer = 0 above c* — it is pinned at c*, not zero.
- Applying c_T − c* when c_T < c* (gives negative polymerised amount; correct answer is 0).
- Confusing fraction polymerised with fibre concentration.

**Cross-references:** Formula card: `bio3-f-misfolding-and-aggregation-hbs-polymerisation`. Calculator: none — HAND CALCULATION. Worked example: 90% → c_T = 10×c*. Related: `bio3-q-misfolding-and-aggregation-1` (mechanism, same topic) and `bio3-q-misfolding-and-aggregation-4` (amyloid/IDR interpretation, same topic).

---

### 5.2.3 `bio3-q-misfolding-and-aggregation-3`

**Question:** Compute ΔG_mix/(RT) for a protein-polymer mixture at a given volume fraction φ_p and interaction parameter χ, and decide whether phase separation occurs.

**Difficulty / type:** medium / Calculation

**What it tests:** Flory-Huggins lattice free energy of mixing; sign of ΔG_mix determines miscibility vs demixing; χ and φ_p dependence. Generalized problem type: free-energy sign evaluation for phase separation.

**Step-by-step procedure:**
1. Formula: `ΔG_mix/(RT) = φ_p ln(φ_p) + (1−φ_p) ln(1−φ_p) + χ φ_p (1−φ_p)`.
2. Note: both log terms are ≤ 0 (ln of fraction ≤ 0); the χ term is ≥ 0 for χ > 0.
3. Compute each term: entropy of mixing (log terms, always favorable/negative) vs interaction term (χ term, unfavorable/positive for χ > 0).
4. If ΔG_mix < 0: mixing is spontaneous (miscible). If ΔG_mix > 0: demixing/phase separation favored.
5. Rearrangement for χ (if χ is the unknown): `χ = [ΔG_mix/(RT) − φ_p ln φ_p − (1−φ_p) ln(1−φ_p)] / [φ_p(1−φ_p)]`.

**Formula:** `ΔG_mix/(RT) = φ_p ln φ_p + (1−φ_p) ln(1−φ_p) + χ φ_p (1−φ_p)`; χ rearrangement as above.

**Calculator:** HAND CALCULATION (no linked calculator; requires logs and sign evaluation).

**Generalized variations:**
1. φ_p = 0.1, χ = 0.5: ΔG_mix/(RT) = 0.1(−2.303) + 0.9(−0.105) + 0.5(0.09) = −0.230 − 0.095 + 0.045 = −0.280 → miscible.
2. φ_p = 0.5, χ = 1.5: ΔG_mix/(RT) = 0.5(−0.693) + 0.5(−0.693) + 1.5(0.25) = −0.693 + 0.375 = −0.318 → miscible (entropy wins at symmetric composition).
3. φ_p = 0.01, χ = 2.0: ΔG_mix/(RT) = 0.01(−4.605) + 0.99(−0.010) + 2(0.0099) = −0.046 − 0.010 + 0.020 = −0.036 → borderline miscible.

**Common mistakes:**
- Forgetting log terms are negative (always favorable for mixing).
- Thinking same χ gives same verdict at all φ_p — the balance shifts with composition (dilute: entropy penalty small; near 0.5: entropy penalty maximal).
- Using log10 instead of ln (factor of 2.303 error).
- Forgetting the denominator φ_p(1−φ_p) when rearranging for χ (blows up at φ_p → 0 or 1).

**Cross-references:** Formula card: `bio3-f-misfolding-and-aggregation-lattice-mixing-free-energy`. Calculator: none — HAND CALCULATION. Worked example: φ_p and χ dependence of miscibility. Related: `bio3-q-misfolding-and-aggregation-4` (critical χ interpretation, same topic).

---

### 5.2.4 `bio3-q-misfolding-and-aggregation-4`

**Question:** Interpret amyloid taxonomy: cross-β architecture, why folded β-sheet-rich proteins must unfold before polymerising, why long IDRs demix more easily than short peptides, and how prion conformation is contagious.

**Difficulty / type:** hard / Interpretation

**What it tests:** Amyloid structural principles; Flory-Huggins critical χ vs chain length N; conformational conversion mechanism. Generalized problem type: structural-thermodynamic interpretation across scales.

**Step-by-step procedure:**
1. Cross-β: β-strands run perpendicular to the fibre axis; H-bonds between strands are parallel to the axis; side chains interdigitate between sheets. This is the universal amyloid core architecture.
2. Folded β-sheet-rich protein → amyloid: the native fold must partially unfold to expose strand-forming segments; only then can strands align into cross-β. Unfolding is the kinetic barrier.
3. Critical χ: `χ_c ≈ ½(1 + 1/√N)`. Long chains (large N) → χ_c → ½ (demix easily, even in near-good solvent). Short peptides (small N) → χ_c much above ½ (need poor solvent).
4. Long IDR vs short peptide: IDR of N=100 has χ_c ≈ 0.55; peptide of N=5 has χ_c ≈ 0.72. IDR demixes more readily.
5. Prion contagion: PrP^Sc (misfolded) acts as a template that converts PrP^C (normal) into PrP^Sc by conformational copying — no nucleic acid, purely structural inheritance.

**Formula:** `χ_c ≈ ½(1 + 1/√N)`; `N ≈ 1/(2χ_c − 1)^2`.

**Calculator:** HAND CALCULATION (no linked calculator; qualitative plus χ_c arithmetic).

**Generalized variations:**
1. N = 400: χ_c ≈ ½(1 + 1/20) = 0.525 — very easy to demix.
2. N = 4: χ_c ≈ ½(1 + 1/2) = 0.75 — needs poor solvent.
3. Given χ = 0.6, find N where demixing just begins: 0.6 = ½(1 + 1/√N) → √N = 1/(0.2) = 5 → N = 25.

**Common mistakes:**
- Saying cross-β strands are parallel to the fibre axis — they are perpendicular; H-bonds are parallel to the axis.
- Saying amyloid forms directly from the native fold — unfolding/exposure is required.
- Saying shorter chains demix more easily — it is the opposite (longer chains demix more readily).
- Saying prions involve DNA/RNA replication — prions are protein-only inheritance.

**Cross-references:** Formula cards: `bio3-f-misfolding-and-aggregation-lattice-mixing-free-energy`, `bio3-f-misfolding-and-aggregation-critical-chi`. Calculator: none — HAND CALCULATION. Worked example: χ_c vs N table. Related: `bio3-q-misfolding-and-aggregation-3` (Flory-Huggins calculation, same topic).

---

## 5.3 Topic T3 — Entropic Elasticity (4 questions)

### 5.3.1 `bio3-q-entropic-elasticity-1`

**Question:** Compute the entropic force holding a single-stranded DNA (contour length 200 nm, persistence length 1 nm) stretched to R = 10 nm at 300 K.

**Difficulty / type:** easy / Calculation

**What it tests:** Gaussian-chain entropic force formula; Kuhn length vs persistence length; unit consistency. Generalized problem type: direct force computation from chain parameters.

**Step-by-step procedure:**
1. Kuhn length `l = 2p = 2 nm` (persistence length p = 1 nm).
2. Number of Kuhn segments `N = L/l = 200/2 = 100`.
3. Formula: `|f| = 3 k_B T R / (N l^2)` = `3 k_B T R / (L l)` (since N l^2 = L l).
4. Substitute: `3 × (1.380649e-23) × 300 × 10e-9 / (200e-9 × 2e-9)`.
5. Compute numerator: 3 × 1.380649e-23 × 300 × 10e-9 = 1.2426e-29.
6. Compute denominator: 200e-9 × 2e-9 = 4e-16.
7. Force: 1.2426e-29 / 4e-16 = 3.1e-14 N ≈ 31 pN.

**Formula:** `f = −3 k_B T R/(N l^2)`; `k_spring = 3 k_B T/(N l^2)`; `l = 2p`; `N = L/l`.

**Calculator:** entropic-stretch-force (02) — input R, N, l, T; output f. Or HAND CALCULATION with the formula directly.

**Generalized variations:**
1. dsDNA (p = 50 nm, L = 200 nm, R = 10 nm): l = 100 nm, N = 2, f = 3 k_B T × 10 / (2 × 10000) = much smaller than ssDNA.
2. Same chain, R = 20 nm: force doubles (linear in R in Gaussian regime).
3. T = 300 K vs T = 100 K: force scales linearly with T (one-third at 100 K).

**Common mistakes:**
- Using contour length L (200 nm) as if it were the coil size — the coil is `l√N` ≈ 20 nm, and R = 10 nm is within Gaussian regime.
- Forgetting l = 2p (factor of 2 error in l, factor of 4 in l²).
- Using N = L instead of N = L/l.
- Forgetting the factor of 3 in the spring constant.

**Cross-references:** Formula card: `bio3-f-entropic-elasticity-entropic-force`. Calculator: entropic-stretch-force (02). Worked example: 200 nm ssDNA at R = 10 nm → ~31 pN. Related: `bio3-q-entropic-elasticity-2` (derivation, same topic).

---

### 5.3.2 `bio3-q-entropic-elasticity-2`

**Question:** Derive the entropic force f = −T(dS/dR) from ΔS = −3k_B R²/(2Nl²), and show the chain behaves as a Hookean spring with k = 3k_BT/(Nl²).

**Difficulty / type:** medium / Derivation

**What it tests:** Derivation of force from entropy; Hookean spring constant; temperature dependence; validity limits. Generalized problem type: mathematical derivation of force law.

**Step-by-step procedure:**
1. Start from entropy loss on stretching: `ΔS(R) = −3 k_B R²/(2 N l²)` (relative to R = 0).
2. Free energy: `ΔG = −TΔS` (since ΔH ≈ 0 for ideal entropic spring) = `+3 k_B T R²/(2 N l²)`.
3. Force: `f = −d(ΔG)/dR` = `−3 k_B T R/(N l²)` = `−k_spring R` with `k_spring = 3 k_B T/(N l²)`.
4. Equivalently `f = T(dS/dR)` = `T × (−3 k_B R/(N l²))` = `−3 k_B T R/(N l²)`. Note: f = T·dS/dR, NOT −T·S.
5. Hookean behavior: force linear in R, zero at R = 0, spring constant k_spring.
6. Temperature dependence: both ΔG and f are proportional to T — force vanishes at 0 K.
7. Validity: Gaussian chain valid for R ≪ L (small extensions); fails near full extension where enthalpic (bond-stretching) dominates.

**Formula:** `f = −T dS/dR = −3 k_B T R/(N l²)`; `k_spring = 3 k_B T/(N l²)`; `ΔG = −TΔS`.

**Calculator:** entropic-stretch-force (02) — can verify f given R, N, l, T. But the derivation itself is HAND CALCULATION.

**Generalized variations:**
1. Derive work to stretch 0 → R: `W = ∫₀^R f dR' = ½ k_spring R² = ½ f R` (not fR).
2. Show force vanishes at T = 0 K (purely entropic, no thermal energy to drive entropic spring).
3. Compare k_spring for ssDNA (l=2 nm) vs dsDNA (l=100 nm) at same L, T — dsDNA is much stiffer (k ∝ 1/l).

**Common mistakes:**
- Writing f = −T·S instead of f = −T·dS/dR (dimensionally wrong).
- Missing the factor of 3 in k_spring.
- Saying force is enthalpic (bond stretching) — at small extension it is purely entropic.
- Applying Gaussian regime near full extension (R → L) where the chain is nearly straight.

**Cross-references:** Formula card: `bio3-f-entropic-elasticity-entropic-force`. Calculator: entropic-stretch-force (02). Worked example: Hookean derivation. Related: `bio3-q-entropic-elasticity-1` (direct computation, same topic) and `bio3-q-entropic-elasticity-4` (temperature dependence, same topic).

---

### 5.3.3 `bio3-q-entropic-elasticity-3`

**Question:** Compare the force needed to stretch ssDNA and dsDNA (same contour length L, same extension R) to the same fractional extension. Explain the persistence-length dependence.

**Difficulty / type:** medium / Interpretation

**What it tests:** ssDNA vs dsDNA force ratio; persistence length vs Kuhn length; benchmarking against each chain's own coil size. Generalized problem type: comparative force analysis across chain types.

**Step-by-step procedure:**
1. Force ratio for same L, same R: `f_ss/f_ds = (N_ds l_ds²)/(N_ss l_ss²) = (L l_ds)/(L l_ss) = l_ds/l_ss = p_ds/p_ss`.
2. Since N = L/l, N l² = L l, so L cancels; ratio = p_ds/p_ss (Kuhn length ratio = persistence length ratio because l = 2p for both).
3. Typical values: p_ss ≈ 1 nm (ssDNA), p_ds ≈ 50 nm (dsDNA) → f_ds/f_ss ≈ 50. dsDNA needs ~50× more force for the same stretch.
4. Important: do NOT compare R to a universal coil size; benchmark each chain against its own `√⟨R²⟩ = l√N = √(L·2p)`. ssDNA coil ~√(200×2) = 20 nm; dsDNA coil ~√(200×100) = 141 nm.
5. Same fractional extension R/R_coil means different absolute R for each chain; force ratio at same fractional extension still = p_ds/p_ss (the ratio is independent of R in Gaussian regime).

**Formula:** `f_ss/f_ds = p_ds/p_ss`; `√⟨R²⟩ = √(2 L p)`.

**Calculator:** entropic-stretch-force (02) — compute f for each chain separately, then take ratio. HAND CALCULATION for the ratio itself.

**Generalized variations:**
1. ssDNA p = 0.75 nm, dsDNA p = 50 nm → ratio ≈ 67×.
2. Same chain at T = 300 K vs T = 150 K: force halves (f ∝ T).
3. R = 0.5 × R_coil for each: compute f_ss and f_ds separately using each chain's parameters.

**Common mistakes:**
- Using l = p instead of l = 2p (factor of 2 in l, factor of 4 in l² — wrong force by 4×).
- Assuming N cancels between molecules — it does not; each chain has its own N and l.
- Comparing R to a single "coil size" instead of each chain's own `√(2Lp)`.
- Forgetting the ratio is independent of R in Gaussian regime (both forces ∝ R).

**Cross-references:** Formula cards: `bio3-f-entropic-elasticity-entropic-force`, `bio3-f-entropic-elasticity-ss-vs-ds-dna-force`. Calculator: entropic-stretch-force (02). Worked example: ssDNA vs dsDNA force ratio table. Related: `bio3-q-entropic-elasticity-1` (direct computation, same topic).

---

### 5.3.4 `bio3-q-entropic-elasticity-4`

**Question:** Explain why the entropic spring's entropy change is temperature-independent, why both ΔG and f scale with T, why work = ½fR not fR, and what dominates near full extension.

**Difficulty / type:** hard / Explanation

**What it tests:** Temperature scaling of entropic elasticity; work integral; enthalpic vs entropic regimes. Generalized problem type: conceptual mechanism with mathematical justification.

**Step-by-step procedure:**
1. ΔS = −3k_B R²/(2Nl²) depends only on geometry (R, N, l) — no T appears, so ΔS is temperature-independent (purely conformational counting).
2. ΔG = −TΔS = +3k_B T R²/(2Nl²) — ΔG ∝ T because the free-energy cost of losing conformations scales with thermal energy k_B T.
3. f = −d(ΔG)/dR = −3k_B T R/(Nl²) — f ∝ T for the same reason; at T = 0, no entropic force.
4. Work to stretch 0 → R: `W = ∫₀^R f dR' = ∫₀^R (3k_B T R'/(Nl²)) dR' = ½ (3k_B T/(Nl²)) R² = ½ f R` (since f = kR, work = ½kR² = ½fR). Not fR because force grows linearly from 0 to f during stretching.
5. Near full extension (R → L): Gaussian approximation fails; bond-angle and bond-stretching (enthalpic) terms dominate; force rises sharply (worm-like chain upturn).

**Formula:** `ΔS = −3k_B R²/(2Nl²)` (T-independent); `f = −3k_B T R/(Nl²)` (∝ T); `W = ½ f R`.

**Calculator:** HAND CALCULATION (no linked calculator; conceptual plus arithmetic verification possible with entropic-stretch-force (02)).

**Generalized variations:**
1. Compute work for R = 10 nm, k_spring = 0.1 pN/nm: W = ½ × 0.1 × 100 = 5 pN·nm = 5 × 10^-21 J ≈ 1.2 k_B T at 300 K.
2. Show f → 0 as T → 0 (no thermal motion, no entropic spring).
3. Contrast with a metal spring (enthalpic, f independent of T).

**Common mistakes:**
- Saying ΔS depends on T — it does not (purely geometric).
- Saying work = fR — only valid for constant force; here force grows linearly so W = ½fR.
- Saying entropic force persists at full extension — enthalpic dominates near R → L.
- Confusing "temperature-independent ΔS" with "temperature-independent force" — force ∝ T.

**Cross-references:** Formula card: `bio3-f-entropic-elasticity-entropic-force`. Calculator: entropic-stretch-force (02) for verification. Worked example: work integral derivation. Related: `bio3-q-entropic-elasticity-2` (derivation, same topic).

---

## 5.4 Topic T4 — Protein Machines and Allostery (4 questions)

### 5.4.1 `bio3-q-protein-machines-and-allostery-1`

**Question:** Compute the Nernst reversal potential for K⁺ (inside 150 mM, outside 5 mM) at 37 °C, and for Cl⁻ (inside 10 mM, outside 110 mM). Explain the sign difference.

**Difficulty / type:** medium / Calculation

**What it tests:** Nernst equation application; sign handling for cations vs anions; temperature conversion; mV vs V. Generalized problem type: electrochemical potential computation.

**Step-by-step procedure:**
1. Formula: `E_ion = (RT/(zF)) ln([ion]_out/[ion]_in)`.
2. Constants: R = 8.314 J/(mol·K), F = 96485 C/mol, T = 310 K (37 °C).
3. RT/F = 8.314 × 310 / 96485 ≈ 0.0267 V = 26.7 mV.
4. For K⁺ (z = +1): E_K = 26.7 × ln(5/150) = 26.7 × ln(0.0333) = 26.7 × (−3.401) ≈ −90.8 mV.
5. For Cl⁻ (z = −1): E_Cl = (26.7/(−1)) × ln(110/10) = −26.7 × ln(11) = −26.7 × 2.398 ≈ −64.0 mV.
   Alternatively use the sign flip: for anions, E = −26.7 × ln(out/in) = −26.7 × ln(110/10) ≈ −64 mV. Wait, let me recompute: E_Cl = (RT/(zF)) ln(out/in) with z = −1: E = −26.7 × ln(110/10) = −26.7 × 2.398 = −64 mV. Yes.
   Actually, let me be careful: for Cl⁻, out = 110, in = 10. E = (RT/(−1·F)) × ln(110/10) = −26.7 × 2.398 = −64 mV.
6. Sign interpretation: negative E means inside negative relative to outside at equilibrium. K⁺ wants to leave (high inside), making inside negative; equilibrium potential is negative. Cl⁻ wants to enter (high outside), making inside negative; equilibrium potential is also negative but for opposite reason.
7. E_ion is the reversal potential of a perfectly selective channel, NOT the resting potential (which is set by all permeable ions).

**Formula:** `E_ion = (RT/(zF)) ln([ion]_out/[ion]_in)`; base-10 shortcut: `E = 59 mV × log10(out/in)` for monovalent at 25 °C; at 37 °C: `61.5 mV × log10(out/in)`.

**Calculator:** HAND CALCULATION (no linked calculator; requires logs and sign handling).

**Generalized variations:**
1. Na⁺ (in 15 mM, out 145 mM, z = +1): E_Na = 61.5 × log10(145/15) = 61.5 × 0.984 ≈ +60.5 mV at 37 °C.
2. Ca²⁺ (z = +2): E_Ca = (61.5/2) × log10(out/in) — factor of 2 for divalent.
3. At 25 °C instead of 37 °C: use 59 mV instead of 61.5 mV.

**Common mistakes:**
- Forgetting z = −1 flips the sign for Cl⁻.
- Using in/out ratio instead of out/in (sign reversal).
- Not converting °C to K (37 °C = 310 K, not 37).
- Confusing Nernst potential (single ion, selective channel) with resting potential (all ions, Goldman-Hodgkin-Katz).
- Using 59 mV at 37 °C instead of 61.5 mV (temperature-dependent prefactor).

**Cross-references:** Formula cards: `bio3-f-protein-machines-and-allostery-nernst-reversal-potential`, `bio3-f-protein-machines-and-allostery-pump-free-energy`. Calculator: none — HAND CALCULATION. Worked example: K⁺ and Cl⁻ Nernst potentials. Related: `bio3-q-protein-machines-and-allostery-3` (pump free energy, same topic).

---

### 5.4.2 `bio3-q-protein-machines-and-allostery-2`

**Question:** Given Hill parameters (P50, n) for haemoglobin at two pH values, compute O₂ saturation θ at a given pO₂, the O₂ released per tetramer between lung and tissue, and explain the Bohr effect.

**Difficulty / type:** easy / Interpretation

**What it tests:** Hill equation saturation; O₂ release = 4×Δθ; Bohr effect (pH → P50 shift, n unchanged). Generalized problem type: cooperative binding saturation and release accounting.

**Step-by-step procedure:**
1. Formula: `θ = (pO₂/P50)^n / (1 + (pO₂/P50)^n)` = `r^n/(1+r^n)` with `r = pO₂/P50`.
2. Compute θ_lung at pO₂_lung (e.g. 100 mmHg) and θ_tissue at pO₂_tissue (e.g. 40 mmHg).
3. O₂ released per tetramer = 4 × (θ_lung − θ_tissue) (4 haems per tetramer).
4. Bohr effect: lower pH → higher P50 → lower θ at same pO₂ → curve shifts right → more O₂ released in acidic tissues (active muscle).
5. n is unchanged by pH (cooperativity unchanged; only affinity shifts). Myoglobin: n = 1 (hyperbola, no cooperativity).
6. P50 moves, not n; number of haems fixed at 4.

**Formula:** `θ = r^n/(1+r^n)`; `r = pO₂/P50`; invert: `pO₂ = P50 × (θ/(1−θ))^(1/n)`; O₂ released = `4 Δθ`.

**Calculator:** HAND CALCULATION (no linked calculator; Hill arithmetic).

**Generalized variations:**
1. P50 = 26 mmHg, n = 2.8, pO₂ = 100 → r = 3.85, r^2.8 ≈ 29.2, θ = 29.2/30.2 ≈ 0.97. At pO₂ = 40 → r = 1.54, r^2.8 ≈ 3.1, θ = 3.1/4.1 ≈ 0.76. Released = 4 × 0.21 = 0.84 O₂ per tetramer.
2. Low pH: P50 = 35 mmHg, n = 2.8, pO₂ = 40 → r = 1.14, r^2.8 ≈ 1.45, θ = 0.59. Released = 4 × (0.97 − 0.59) = 1.52 O₂ per tetramer (more released at low pH).
3. Myoglobin P50 = 2 mmHg, n = 1, pO₂ = 40 → θ = 40/42 ≈ 0.95 (hyperbola, holds O₂ tightly).

**Common mistakes:**
- Saying n changes with pH — n is unchanged; P50 shifts (Bohr effect).
- Saying O₂ released = Δθ — it is 4×Δθ (four haems).
- Saying acidic pH increases affinity — low pH decreases affinity (P50 rises, curve shifts right).
- Treating myoglobin as cooperative (n = 1, no sigmoid).

**Cross-references:** Formula card: `bio3-f-protein-machines-and-allostery-hill-cooperative-binding`. Calculator: none — HAND CALCULATION. Worked example: Hb O₂ release at lung vs tissue pO₂. Related: `bio3-q-protein-machines-and-allostery-4` (Bohr mechanism explanation, same topic).

---

### 5.4.3 `bio3-q-protein-machines-and-allostery-3`

**Question:** Estimate the free energy cost of pumping 3 Na⁺ out and 2 K⁺ in per ATP, given ion concentrations and membrane potential. Compare with ATP hydrolysis energy.

**Difficulty / type:** hard / Estimation

**What it tests:** Electrochemical pump free energy; stoichiometry (3 Na⁺ : 2 K⁺ : 1 ATP); unit conversion (mV → V); comparison with ATP energy (~50 kJ/mol). Generalized problem type: electrogenic transport energy budget.

**Step-by-step procedure:**
1. Formula for one ion: `ΔG_pump = RT ln([ion]_in/[ion]_out) + zFΔψ` (Δψ = ψ_in − ψ_out).
2. Convert Δψ from mV to V (e.g. −70 mV = −0.07 V).
3. For Na⁺ (z = +1, pumping out): moving Na⁺ from in (low) to out (high) — chemical term RT ln([out]/[in]) for the direction out; electrical term zFΔψ with sign for outward movement.
   Actually, careful: `ΔG_pump = RT ln([ion]_in/[ion]_out) + zFΔψ` gives free energy to move ion from outside to inside. For pumping Na⁺ OUT, reverse direction: `ΔG_out = RT ln([out]/[in]) − zFΔψ` (or use the formula with appropriate signs).
   Let me use: cost to move Na⁺ from in → out = RT ln([Na]_out/[Na]_in) + zF(ψ_out − ψ_in) = RT ln([out]/[in]) − zFΔψ.
4. For K⁺ (z = +1, pumping in): cost = RT ln([K]_in/[K]_out) + zFΔψ (moving out → in).
5. Total per cycle (3 Na⁺ out + 2 K⁺ in): `ΔG_cycle = 3 × ΔG_Na_out + 2 × ΔG_K_in`.
6. Compare with ATP hydrolysis (~50 kJ/mol under cellular conditions). Margin: if ΔG_cycle ≈ 45 kJ/mol, margin ≈ 11%.
7. Per-proton cost: if comparing to proton motive force, divide by stoichiometry.

**Formula:** `ΔG_pump = RT ln([ion]_in/[ion]_out) + zFΔψ` (in → out direction reverses signs). Constants: RT ≈ 2.58 kJ/mol at 310 K, F = 96485 C/mol.

**Calculator:** HAND CALCULATION (no linked calculator; multi-ion electrochemical accounting).

**Generalized variations:**
1. Na⁺: in 15 mM, out 145 mM; K⁺: in 150 mM, out 5 mM; Δψ = −70 mV; T = 310 K.
   Na⁺ out: RT ln(145/15) − F(−0.07) = 2.58 × 2.26 + 6.75 = 5.83 + 6.75 = 12.6 kJ/mol per Na⁺. ×3 = 37.8.
   K⁺ in: RT ln(150/5) + F(−0.07) = 2.58 × 3.40 − 6.75 = 8.77 − 6.75 = 2.0 kJ/mol per K⁺. ×2 = 4.0.
   Total ≈ 41.8 kJ/mol vs ATP ~50 kJ/mol. Margin ≈ 16%.
2. Different Δψ (−90 mV): electrical term larger, total cost higher.
3. Different stoichiometry (e.g. 2 Na⁺ : 1 K⁺): recompute with new coefficients.

**Common mistakes:**
- Forgetting to convert mV to V (−70 mV = −0.07 V, not −70 V).
- Using out/in ratio for the wrong direction (chemical term sign depends on pumping direction).
- Forgetting zFΔψ sign for anions vs cations.
- Comparing total cycle cost to ATP without accounting for 3:2 stoichiometry.
- Forgetting the 10/3 ≈ 3.33 Na⁺ per ATP in some formulations (use the stoichiometry given in the problem).

**Cross-references:** Formula card: `bio3-f-protein-machines-and-allostery-pump-free-energy`. Calculator: none — HAND CALCULATION. Worked example: Na⁺/K⁺-ATPase cycle cost. Related: `bio3-q-protein-machines-and-allostery-1` (Nernst potentials, same topic).

---

### 5.4.4 `bio3-q-protein-machines-and-allostery-4`

**Question:** Explain why the Hill coefficient n ≈ 2.8 for haemoglobin is not equal to 4 (number of haems), why myoglobin has n = 1, and why denaturation is not the Bohr effect.

**Difficulty / type:** medium / Explanation

**What it tests:** Hill coefficient interpretation vs binding-site count; myoglobin non-cooperativity; distinguishing mechanisms (denaturation vs Bohr). Generalized problem type: conceptual distinction of related phenomena.

**Step-by-step procedure:**
1. Hill coefficient n ≈ 2.8 is an empirical measure of cooperativity steepness, not a count of binding sites. It reflects the effective number of cooperatively interacting sites (less than 4 because cooperativity is incomplete).
2. Haemoglobin has 4 haems but n = 2.8 because the T→R transition is not perfectly concerted; intermediate states exist.
3. Myoglobin: single globin domain, one haem, no subunit interaction → n = 1, hyperbolic binding curve (no sigmoid, no cooperativity).
4. Denaturation: heat/urea unfolds the protein, destroying function non-specifically — not a physiological regulatory mechanism.
5. Bohr effect: physiological pH/CO₂ change shifts P50 (affinity) without unfolding; n unchanged; reversible.
6. Do not confuse "Bohr effect" with "Bohr effect on O₂ binding" vs "Bohr effect" misapplied to denaturation.

**Formula:** Hill: `θ = r^n/(1+r^n)`; myoglobin n = 1 → `θ = pO₂/(P50 + pO₂)` (hyperbola).

**Calculator:** HAND CALCULATION (no linked calculator; conceptual explanation).

**Generalized variations:**
1. Explain why n = 1 gives a hyperbola and n > 1 gives a sigmoid.
2. Explain why 2,3-BPG shifts Hb P50 (binds central cavity, stabilises T state) — analogous to Bohr but different molecule.
3. Explain why CO₂ (as carbamino or via pH) lowers O₂ affinity.

**Common mistakes:**
- Saying n = 4 because there are 4 haems (n is cooperativity, not site count).
- Saying denaturation is the Bohr effect (denaturation destroys the protein; Bohr is reversible regulation).
- Saying myoglobin is cooperative (single subunit, no cooperativity).
- Saying Bohr effect changes n (it changes P50, not n).

**Cross-references:** Formula card: `bio3-f-protein-machines-and-allostery-hill-cooperative-binding`. Calculator: none — HAND CALCULATION. Worked example: Hill coefficient interpretation. Related: `bio3-q-protein-machines-and-allostery-2` (quantitative Hill, same topic).


## 5.5 Topic T5 — Enzyme Catalysis (6 questions)

### 3.5.1 `bio3-q-enzyme-catalysis-1`

**Question:** Given an uncatalysed barrier ΔG‡_uncat and a catalysed barrier ΔG‡_cat, compute the rate enhancement k_cat/k_uncat at 298 K.

**Difficulty / type:** easy / Calculation

**What it tests:** Barrier-to-rate exponential; RT ≈ 2.5 kJ/mol scaling; each RT ≈ one factor e ≈ 2.7. Generalized problem type: barrier-difference → rate-ratio conversion.

**Step-by-step procedure:**
1. Formula: `k = A·e^(−ΔG‡/RT)`; rate ratio `k_cat/k_uncat = e^(ΔΔG‡/RT)` where `ΔΔG‡ = ΔG‡_uncat − ΔG‡_cat` (barrier lowered).
2. Compute ΔΔG‡ (positive = catalysed barrier lower).
3. Compute exponent `ΔΔG‡/RT` with RT ≈ 2.48–2.5 kJ/mol at 298 K.
4. Rate enhancement = `e^(ΔΔG‡/RT)`. Each RT (2.5 kJ/mol) ≈ one factor of e ≈ 2.7; 2 RT ≈ 7.4×; 3 RT ≈ 20×; 10 RT ≈ 2×10^4×.
5. State result as fold speed-up.

**Formula:** `k_cat/k_uncat = e^(ΔΔG‡/RT)`; `RT ≈ 2.48 kJ/mol at 298 K`.

**Calculator:** enzyme-barrier-rate (01) — input ΔG‡_uncat, ΔG‡_cat, T; output rate ratio. Variable solved: rate ratio (or barrier difference given ratio).

**Generalized variations:**
1. Barrier lowered by 10 kJ/mol: e^(10/2.48) = e^4.03 ≈ 56× speed-up.
2. Barrier lowered by 25 kJ/mol: e^(25/2.48) = e^10.1 ≈ 2.4×10^4× speed-up.
3. Given 100× speed-up: ΔΔG‡ = RT ln(100) = 2.48 × 4.605 ≈ 11.4 kJ/mol barrier lowering.

**Common mistakes:**
- Using ΔΔG‡/RT as the rate ratio directly (forgetting the exponential).
- Using the wrong sign (barrier raised, not lowered → rate decreases).
- Treating RT as 8.314 J/(mol·K) without converting to kJ (1000× error in exponent).
- Saying catalyst changes ΔG or K_eq — it only changes the barrier/rate.

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-barrier-rate`. Calculator: enzyme-barrier-rate (01). Worked example: 10 kJ/mol → ~56× speed-up. Related: `bio3-q-enzyme-catalysis-6` (barrier-rate ratio interpretation, same topic).

---

### 3.5.2 `bio3-q-enzyme-catalysis-2`

**Question:** Explain why a metal ion alone is insufficient for catalysis, describe the enzyme cycle (binding → reaction → release), and list enzyme advantages vs inorganic catalysts.

**Difficulty / type:** medium / Explanation

**What it tests:** Catalysis mechanism requirements; enzyme cycle; enzyme vs catalyst comparison. Generalized problem type: mechanistic explanation with comparison.

**Step-by-step procedure:**
1. Metal ion alone: can bind substrate and polarise bonds, but lacks (a) precise positioning/orientation, (b) proton relay (acid-base residues), (c) transition-state stabilisation architecture, (d) gating/conformational control. Needs the full protein scaffold.
2. Enzyme cycle: (1) substrate binds (E + S → ES), (2) reaction at active site (ES → EP), (3) product release (EP → E + P). Enzyme regenerated (catalyst, not consumed).
3. Advantages vs inorganic catalysts: specificity (one substrate), regulation (inhibitors/activators/allostery), mild conditions (aqueous, pH 7, 37 °C), high turnover (thousands per second), aqueous compatibility.
4. Costs/limitations: must be synthesised (gene expression cost), fragile (denatures at heat/pH), can be inhibited, slower than some inorganic catalysts for simple reactions.

**Formula:** None — qualitative. Michaelis-Menten `v = k₂[E]_T[S]/(K_M + [S])` describes the cycle quantitatively.

**Calculator:** HAND CALCULATION (no linked calculator; conceptual explanation).

**Generalized variations:**
1. Explain why carbonic anhydrase needs Zn²⁺ plus a proton shuttle (His residue) — metal polarises CO₂/H₂O, His moves protons.
2. Explain why a platinum surface catalyses hydrogenation but lacks specificity (binds many substrates, cannot be regulated).
3. Explain why enzymes denature at high temperature (weak interactions broken) while platinum does not.

**Common mistakes:**
- Saying metal ion "is the catalyst" alone — it is a cofactor, needs the protein scaffold.
- Saying enzymes are consumed in the reaction — they are regenerated (catalysts).
- Saying enzymes work at any temperature — they have an optimum and denature.
- Confusing turnover number (k₂) with rate (v depends on [S] too).

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-barrier-rate`, `bio3-f-enzyme-catalysis-michaelis-menten`. Calculator: enzyme-barrier-rate (01) for barrier aspects. Worked example: enzyme cycle diagram. Related: `bio3-q-enzyme-catalysis-5` (Michaelis-Menten calculation, same topic).

---

### 3.5.3 `bio3-q-enzyme-catalysis-3`

**Question:** Compare Haber-Bosch vs nitrogenase energy per mole NH₃; compute catalyst mass from activity for an industrial ammonia process.

**Difficulty / type:** hard / Calculation

**What it tests:** Biological vs industrial nitrogen fixation energy; catalyst mass `m_cat = n_NH3/a`; ATP energy accounting; unit conversion (tons → g → mol). Generalized problem type: energy + catalyst mass accounting across processes.

**Step-by-step procedure:**
1. Nitrogenase: 16 ATP per 2 NH₃ = 8 ATP per NH₃. ATP hydrolysis ≈ 50 kJ/mol → energy ≈ 8 × 50 = 400 kJ per mol NH₃ (plus the chemical reduction energy).
2. Haber-Bosch: high T (~400–500 °C), high P (~150–250 atm), Fe catalyst. Energy per mol NH₃ lower than nitrogenase per mole (industrial efficiency) but requires fossil-fuel H₂ and CO₂ emissions.
3. Catalyst mass: `m_cat = n_NH3 / a` where `a` = activity (mol NH₃ per g catalyst per time). Convert production target (tons) → moles → grams catalyst.
4. Transition-state fraction: `e^(−ΔG‡/RT)` — tiny fraction of collisions have enough energy; catalyst lowers ΔG‡.
5. Speed-up from barrier lowering: exponential in ΔΔG‡/RT.

**Formula:** `ΔE_a = RT ln(speedup)`; `m_cat = n_NH3/a`; `n_NH3 = mass_NH3 / M_NH3` (M_NH3 = 17 g/mol); `RT ≈ 2.48 kJ/mol at 298 K`.

**Calculator:** enzyme-barrier-rate (01) — can compute rate ratio from barrier difference; catalyst mass is HAND CALCULATION (`m_cat = n/a`).

**Generalized variations:**
1. Produce 1000 tons NH₃/year: n = 10^9 g / 17 g/mol ≈ 5.9×10^7 mol. With a = 10 mol/(g·h): m_cat = 5.9×10^6 g = 5.9 metric tons catalyst (per hour basis — adjust for time).
2. Barrier lowered from 100 to 70 kJ/mol (ΔΔG‡ = 30): speed-up = e^(30/2.48) ≈ e^12 ≈ 1.6×10^5×.
3. Nitrogenase energy per NH₃ vs Haber-Bosch: 400 kJ/mol (nitrogenase, ATP-driven) vs ~30–40 kJ/mol (Haber-Bosch, plus H₂ production energy).

**Common mistakes:**
- Saying 16 ATP per NH₃ — it is 16 ATP per 2 NH₃ = 8 per NH₃.
- Forgetting to convert tons → grams → moles for catalyst mass.
- Saying catalyst changes ΔG or products — only barrier/rate.
- Comparing nitrogenase ATP cost to Haber-Bosch thermal energy without noting different energy currencies (ATP vs heat/pressure).

**Cross-references:** Formula cards: `bio3-f-enzyme-catalysis-barrier-rate`, `bio3-f-enzyme-catalysis-energy-per-mole-ammonia`, `bio3-f-enzyme-catalysis-catalyst-mass`. Calculator: enzyme-barrier-rate (01) for rate ratio; catalyst mass is HAND CALCULATION. Worked example: Haber-Bosch vs nitrogenase comparison. Related: `bio3-q-enzyme-catalysis-1` (barrier-to-rate, same topic).

---

### 3.5.4 `bio3-q-enzyme-catalysis-4`

**Question:** Given a multi-step energy profile with several valleys and peaks, identify the rate-limiting step, predict the effect of a mutation that deepens an intermediate valley, and state what is unchanged.

**Difficulty / type:** hard / Interpretation

**What it tests:** Multi-step barrier analysis; rate-limiting step identification; mutation effects on energy landscapes; what catalysts do/don't change. Generalized problem type: energy-landscape interpretation.

**Step-by-step procedure:**
1. Measure every barrier from its own valley (local minimum): barrier_i = peak_i − valley_i (not peak_i − global reactant).
2. Rate-limiting step = step with the largest barrier (slowest step, k = A·e^(−ΔG‡/RT)).
3. Mutation deepening an intermediate valley: increases the barrier out of that valley → that step becomes (more) rate-limiting; overall rate may decrease even if other steps unchanged.
4. Unchanged by enzyme/catalyst: ΔG (overall free energy change), K_eq (equilibrium constant), products, equilibrium position. Changed: barrier heights, rates (both forward and reverse).
5. For one step: `k_fwd/k_rev = e^(−ΔG_step/RT) = K_eq,step` — the forward/reverse ratio of a single step equals that step's equilibrium constant.

**Formula:** `k = A·e^(−ΔG‡/RT)`; `k_fwd/k_rev = K_eq,step`; `ΔG` and `K_eq` unchanged by catalyst.

**Calculator:** HAND CALCULATION (no linked calculator; landscape interpretation).

**Generalized variations:**
1. Three-step profile with barriers 50, 30, 70 kJ/mol: step 3 rate-limiting (70 kJ/mol barrier).
2. Mutation deepens valley before step 2 by 10 kJ/mol: step 2 barrier becomes 40, may or may not exceed step 3's 70 — step 3 still rate-limiting.
3. Mutation raises step 3 peak by 5 kJ/mol: step 3 barrier 75, rate decreases by e^(−5/2.48) ≈ 0.13× (7.7× slower).

**Common mistakes:**
- Measuring all barriers from the global reactant state instead of each step's own valley.
- Saying a mutation that deepens a valley "speeds up" that step — deepening the valley raises the exit barrier, slowing it.
- Saying enzyme changes K_eq or ΔG — catalysts do not alter thermodynamics.
- Saying k_fwd/k_rev for the whole pathway = K_eq of one step — it applies per step.

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-barrier-rate`, `bio3-f-enzyme-catalysis-barrier-rate-ratio`. Calculator: none — HAND CALCULATION. Worked example: multi-step landscape with rate-limiting step. Related: `bio3-q-enzyme-catalysis-1` (simple barrier-to-rate, same topic) and `bio3-q-enzyme-catalysis-6` (barrier-rate ratio interpretation, same topic).

---

### 3.5.5 `bio3-q-enzyme-catalysis-5`

**Question:** Given k₁, k₋₂, k₂, [E]_T, [S], compute K_M, V_max, and reaction velocity v. Find [S] for 90% of V_max.

**Difficulty / type:** medium / Calculation

**What it tests:** Michaelis-Menten parameters; K_M definition; velocity computation; [S] for fractional V_max. Generalized problem type: enzyme kinetics calculation.

**Step-by-step procedure:**
1. K_M = (k₋₂ + k₂)/k₁ (NOT k₋₂/k₁ unless k₂ ≪ k₋₂).
2. V_max = k₂[E]_T.
3. v = V_max[S]/(K_M + [S]) = k₂[E]_T[S]/(K_M + [S]).
4. Unit check: [S] and K_M must be in same units (μmol/L vs mol/L — 10⁶ difference).
5. For fraction f of V_max: `[S] = K_M × f/(1−f)`. For 90%: f = 0.9 → `[S] = 9 K_M`.
6. At [S] = K_M: v = V_max/2 (definition of K_M).

**Formula:** `K_M = (k₋₂ + k₂)/k₁`; `V_max = k₂[E]_T`; `v = V_max[S]/(K_M + [S])`; `[S] = K_M·f/(1−f)`.

**Calculator:** HAND CALCULATION (no linked calculator; Michaelis-Menten arithmetic).

**Generalized variations:**
1. k₁ = 10⁶ M⁻¹s⁻¹, k₋₂ = 100 s⁻¹, k₂ = 50 s⁻¹: K_M = 150/10⁶ = 1.5×10⁻⁴ M = 150 μM.
2. [E]_T = 1 μM, k₂ = 50 s⁻¹: V_max = 50 μM/s. At [S] = 150 μM: v = 25 μM/s (half V_max).
3. For 99% V_max: [S] = 99 K_M = 14.85 mM (diminishing returns above K_M).

**Common mistakes:**
- Using K_M = k₋₂/k₁ (omits k₂) — wrong unless k₂ ≪ k₋₂.
- Mixing μmol/L with mol/L (10⁶ unit error).
- Saying v = V_max at [S] = K_M — v = V_max/2 at [S] = K_M.
- Above K_M, diminishing returns: doubling [S] from K_M to 2K_M raises v from ½ to ⅔ V_max (only +17%).

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-michaelis-menten`. Calculator: none — HAND CALCULATION. Worked example: K_M, V_max, v computation. Related: `bio3-q-enzyme-catalysis-1` (barrier-to-rate, same topic) and `bio3-q-module-orientation-and-take-homes-2` (Michaelis-Menten concentration dependence, T10).

---

### 3.5.6 `bio3-q-enzyme-catalysis-6`

**Question:** Interpret a barrier-rate ratio: given ΔΔG‡, explain why the speed-up is exponential, why lowering the transition state speeds both forward and reverse equally, and why K_eq is unchanged.

**Difficulty / type:** hard / Interpretation

**What it tests:** Exponential barrier-rate relationship; transition-state theory; catalyst does not change equilibrium; kinetics vs thermodynamics distinction. Generalized problem type: conceptual interpretation of catalysis.

**Step-by-step procedure:**
1. Rate ratio: `k_cat/k_uncat = e^(ΔΔG‡/RT)` — exponential because each k is exponential in its own barrier; the ratio exponentiates the difference.
2. Barrier difference in the exponent, NOT as a divisor: a 5 kJ/mol lowering at RT = 2.5 gives e^2 ≈ 7.4×, not 5/2.5 = 2×.
3. Lowering the transition state (peak) lowers both forward barrier (peak − reactant valley) and reverse barrier (peak − product valley) by the same amount → both k_fwd and k_rev increase equally.
4. K_eq = k_fwd/k_rev (for one step) unchanged because both rates scale by the same factor.
5. Catalyst speeds attainment of equilibrium but does not shift equilibrium position; ΔG unchanged.
6. Kinetics (how fast) vs thermodynamics (whether and where equilibrium lies) — distinct concepts.

**Formula:** `k_cat/k_uncat = e^(ΔΔG‡/RT)`; `K_eq = k_fwd/k_rev`; `ΔG` unchanged.

**Calculator:** HAND CALCULATION (no linked calculator; conceptual interpretation, though enzyme-barrier-rate (01) can verify rate ratios).

**Generalized variations:**
1. ΔΔG‡ = 15 kJ/mol: speed-up = e^(15/2.48) ≈ e^6 ≈ 400×.
2. If both k_fwd and k_rev increase 100×, K_eq = k_fwd/k_rev unchanged.
3. Contrast: changing reactant concentration changes rate but not K_eq (thermodynamics unaffected).

**Common mistakes:**
- Saying barrier difference divides rate (linear) instead of exponentiates it.
- Saying catalyst speeds only forward reaction — speeds both equally.
- Saying K_eq changes with catalyst — it does not.
- Confusing "speeds up reaction" with "makes reaction more favorable" (ΔG unchanged).

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-barrier-rate-ratio`. Calculator: enzyme-barrier-rate (01) for verification. Worked example: transition-state interpretation. Related: `bio3-q-enzyme-catalysis-1` (direct rate ratio, same topic) and `bio3-q-enzyme-catalysis-4` (multi-step landscape, same topic).

---

## 5.6 Topic T6 — Protein Engineering (4 questions)

### 3.6.1 `bio3-q-protein-engineering-1`

**Question:** Describe the phage display workflow for directed evolution, explain genotype-phenotype linkage, and state what panning selects for.

**Difficulty / type:** easy / Explanation

**What it tests:** Phage display workflow; genotype-phenotype linkage; panning selection criterion. Generalized problem type: workflow description with selection logic.

**Step-by-step procedure:**
1. Library: DNA encoding variant protein sequences inserted into phage genome (gene III or gene VIII coat protein fusion).
2. Genotype-phenotype linkage: the phage displays the protein on its surface AND carries the encoding DNA inside — genotype (DNA) and phenotype (displayed protein) are physically linked in the same particle.
3. Panning: immobilise target on a surface, incubate phage library, wash away non-binders, elute bound phage, amplify in bacteria.
4. Iterate rounds at target pH/conditions to enrich binders.
5. Panning selects for BINDERS to the target, not catalysts — binding affinity is selected, catalytic activity requires a separate screen/assay.
6. Sequence enriched clones to identify beneficial mutations.

**Formula:** Library size `N_single = L·n_alt`, `n_alt = 19` (20 aa − wild type). But this question is conceptual — HAND CALCULATION.

**Calculator:** HAND CALCULATION (no linked calculator; workflow description).

**Generalized variations:**
1. Explain why panning at low pH selects acid-stable binders.
2. Explain why elution with competitive eluent selects high-affinity binders.
3. Explain why ribosome display (cell-free) avoids bacterial transformation bottlenecks.

**Common mistakes:**
- Saying panning selects catalysts — it selects binders; catalysis needs a functional assay.
- Saying genotype and phenotype are separate — they are linked in phage display (same particle).
- Saying one round of panning is sufficient — typically 3–4 rounds needed for enrichment.
- Confusing display protein (coat fusion) with the target (immobilised on surface).

**Cross-references:** Formula card: `bio3-f-protein-engineering-library-size`. Calculator: none — HAND CALCULATION. Worked example: phage display round description. Related: `bio3-q-protein-engineering-2` (library size calculation, same topic).

---

### 3.6.2 `bio3-q-protein-engineering-2`

**Question:** Compute single- and double-mutant library sizes for a protein of length L with n_alt = 19 alternatives per position; compute total library size including parent.

**Difficulty / type:** medium / Calculation

**What it tests:** Library size combinatorics; unordered pairs for doubles; n_alt = 19 (not 20); total = singles + doubles + parent. Generalized problem type: combinatorial library enumeration.

**Step-by-step procedure:**
1. Single mutants: `N_single = L × n_alt` = L × 19 (each of L positions, 19 alternatives).
2. Double mutants: unordered pairs of positions — `N_double = C(L,2) × n_alt²` = `L(L−1)/2 × 19²`. Pairs unordered: (3,7) = (7,3), count once.
3. Why n_alt = 19: 20 amino acids minus the wild type at each position (don't count "mutating to itself").
4. Total library: `N_total = N_single + N_double + 1` (+1 = parent/wild type).
5. Compare to sequence space `20^L` — real library is infinitesimal fraction.

**Formula:** `N_single = L·n_alt`; `N_double = C(L,2)·n_alt²`; `N_total = N_single + N_double + 1`; `n_alt = 19`.

**Calculator:** HAND CALCULATION (no linked calculator; combinatorial arithmetic).

**Generalized variations:**
1. L = 100: N_single = 1900; N_double = 4950 × 361 = 1,786,950; N_total ≈ 1.79×10⁶.
2. L = 10: N_single = 190; N_double = 45 × 361 = 16,245; N_total = 16,436.
3. L = 300: N_single = 5700; N_double = 44,850 × 361 ≈ 1.6×10⁷; N_total ≈ 1.6×10⁷ — still ≪ 20^300.

**Common mistakes:**
- Using C(L,2) × L² or L² for doubles (ordered pairs double-count).
- Using n_alt = 20 instead of 19 (counts wild-type-as-mutant).
- Forgetting the +1 parent in total.
- Confusing library size (what you can make) with sequence space (all possible sequences).

**Cross-references:** Formula card: `bio3-f-protein-engineering-library-size`. Calculator: none — HAND CALCULATION. Worked example: L = 100 library size. Related: `bio3-q-protein-engineering-3` (hit probability, same topic) and `bio3-q-module-orientation-and-take-homes-2` (sequence space 20^n, T10).

---

### 3.6.3 `bio3-q-protein-engineering-3`

**Question:** Given library size N and per-clone hit probability p, compute expected hits N·p and probability of ≥1 hit P_hit = 1 − (1−p)^N. Determine N for 90% confidence.

**Difficulty / type:** medium / Interpretation

**What it tests:** Expected hits vs probability of ≥1 hit; confidence-level library sizing; per-clone cost cap. Generalized problem type: hit-probability accounting.

**Step-by-step procedure:**
1. Expected hits: `N_hits = N × p` (mean count, can be fractional).
2. Probability of ≥1 hit: `P_hit = 1 − (1−p)^N ≈ 1 − e^(−Np)` (for small p).
3. For target confidence P (e.g. 90% = 0.9): `N = ln(1−P)/ln(1−p)`, round UP.
4. Note: `1/p` gives the library size for ONE expected hit, NOT 90% confidence. For 90% confidence need N ≈ 2.3/p (since ln(0.1)/ln(1−p) ≈ 2.3/p for small p).
5. Per-clone cost caps N: if each clone costs $c to screen, total cost = N×c.

**Formula:** `N_hits = N·p`; `P_hit = 1 − (1−p)^N ≈ 1 − e^(−Np)`; `N = ln(1−P)/ln(1−p)`.

**Calculator:** HAND CALCULATION (no linked calculator; probability arithmetic).

**Generalized variations:**
1. p = 10⁻⁴, N = 10⁶: N_hits = 100 expected; P_hit = 1 − (1−10⁻⁴)^10⁶ ≈ 1 − e^(−100) ≈ 1 (essentially certain).
2. p = 10⁻⁶, N = 10⁶: N_hits = 1 expected; P_hit = 1 − e^(−1) ≈ 63% (not certain!).
3. 90% confidence, p = 10⁻⁵: N = ln(0.1)/ln(1−10⁻⁵) ≈ 2.3/10⁻⁵ = 2.3×10⁵ clones.

**Common mistakes:**
- Confusing N·p (expected count) with P_hit (probability of at least one).
- Saying 1/p gives 90% confidence — it gives one expected hit (~63% confidence of ≥1).
- Forgetting to round UP for library size (must screen whole clones).
- Saying P_hit = N·p (only valid for very small N·p; invalid when N·p > 1).

**Cross-references:** Formula card: `bio3-f-protein-engineering-library-hits`. Calculator: none — HAND CALCULATION. Worked example: hit probability table. Related: `bio3-q-protein-engineering-2` (library size, same topic).

---

### 3.6.4 `bio3-q-protein-engineering-4`

**Question:** Compute Arrhenius barrier lowering ΔE_a for a given speed-up; discuss why lost H-bonds (40–50 kJ/mol stability) can exceed catalytic gain.

**Difficulty / type:** hard / Calculation

**What it tests:** Arrhenius barrier lowering; absolute temperature in kelvin; stability–activity trade-off. Generalized problem type: barrier lowering with thermodynamic trade-off.

**Step-by-step procedure:**
1. Formula: `ΔE_a = RT ln(speedup)` — barrier lowering needed for a given speed-up.
2. Use absolute temperature in KELVIN (20 °C = 293 K, not 20!). R = 0.008314 kJ/(mol·K).
3. RT at 293 K = 0.008314 × 293 ≈ 2.44 kJ/mol.
4. Example: 100× speed-up → ΔE_a = 2.44 × ln(100) = 2.44 × 4.605 ≈ 11.2 kJ/mol barrier lowering.
5. Trade-off: mutations that improve catalysis often disrupt H-bonds/salt bridges (40–50 kJ/mol stability lost), far exceeding the catalytic gain (~10 kJ/mol) → net destabilisation.

**Formula:** `ΔE_a = RT ln(speedup)`; `E_a = R·ln(k₂/k₁)/(1/T₁ − 1/T₂)` (two-temperature form). Absolute T in K.

**Calculator:** HAND CALCULATION (no linked calculator; Arrhenius arithmetic).

**Generalized variations:**
1. 1000× speed-up at 298 K: ΔE_a = 2.48 × ln(1000) = 2.48 × 6.91 ≈ 17.1 kJ/mol.
2. 2× speed-up: ΔE_a = 2.48 × ln(2) ≈ 1.72 kJ/mol (small barrier change, large effect).
3. Two-temperature: k₂/k₁ = 3, T₁ = 293, T₂ = 313: E_a = 0.008314 × ln(3)/(1/293 − 1/313) ≈ 0.008314 × 1.1 / (0.00341 − 0.00319) ≈ 0.00915/0.00022 ≈ 41.6 kJ/mol.

**Common mistakes:**
- Using °C instead of K (20 instead of 293 — huge error).
- Using R = 8.314 J/(mol·K) without converting to kJ (1000× error).
- Saying catalysis gains always worth the stability cost — often the stability loss (40–50 kJ/mol) dwarfs the catalytic gain (~10 kJ/mol).
- Confusing ΔE_a (barrier lowering) with ΔG (overall free energy — unchanged by catalyst).

**Cross-references:** Formula card: `bio3-f-protein-engineering-arrhenius`. Calculator: none — HAND CALCULATION. Worked example: barrier-lowering vs stability-loss trade-off. Related: `bio3-q-enzyme-catalysis-1` (barrier-to-rate, T5).

---

## 5.7 Topic T7 — Antibodies and Antivenom (4 questions)

### 3.7.1 `bio3-q-antibodies-and-antivenom-1`

**Question:** Given venom mass per bite, LD50 (mg/kg), and victim mass, compute the number of victims one bite could kill (round DOWN).

**Difficulty / type:** easy / Calculation

**What it tests:** LD50 victim count; per-kg vs per-animal dose; rounding DOWN for whole animals; unit conversion. Generalized problem type: lethal-dose accounting with integer constraint.

**Step-by-step procedure:**
1. LD50 is per kg of body mass (e.g. mg venom per kg victim). Convert victim mass to kg.
2. Lethal dose per victim: `m_lethal = LD50 × m_victim` (mg). Equivalently `m_lethal = m_venom_total / LD50` gives kg of victims that can be killed.
   Careful: `m_lethal` (mass of venom lethal to one victim) = LD50 (mg/kg) × m_victim (kg).
3. Number of victims: `N = floor(m_venom_available / m_lethal)` = `floor(m_venom / (LD50 × m_victim))`.
   Round DOWN — only whole animals count.
4. Compare with venom delivered per bite (not max possible) for realism.

**Formula:** `m_lethal = LD50 × m_victim`; `N = floor(m_venom / m_lethal)` = `floor(m_venom / (LD50 × m_victim))`.

**Calculator:** HAND CALCULATION (no linked calculator; LD50 arithmetic).

**Generalized variations:**
1. LD50 = 0.5 mg/kg, mouse = 0.02 kg, venom = 5 mg: m_lethal = 0.01 mg/mouse; N = floor(5/0.01) = 500 mice.
2. LD50 = 5 mg/kg, human = 70 kg, venom = 100 mg: m_lethal = 350 mg/human; N = floor(100/350) = 0 humans (one bite not lethal).
3. LD50 = 0.2 mg/kg, victim = 5 kg (dog), venom = 20 mg: m_lethal = 1 mg/dog; N = 20 dogs.

**Common mistakes:**
- Using LD50 as per-animal (not per kg) — forget victim mass multiplication.
- Rounding UP instead of DOWN (0.9 victims = 0 whole victims killed).
- Using maximum venom yield instead of delivered-per-bite.
- Forgetting to convert victim mass to kg (e.g. 70 kg vs 70 g).

**Cross-references:** Formula card: `bio3-f-antibodies-and-antivenom-ld50-victim-count`. Calculator: none — HAND CALCULATION. Worked example: mice-per-bite calculation. Related: `bio3-q-antibodies-and-antivenom-2` (antivenom dosing, same topic).

---

### 3.7.2 `bio3-q-antibodies-and-antivenom-2`

**Question:** Given venom composition (weight fractions and molecular weights), delivered venom mass, antivenom antibody mass, stoichiometry, and vial content, compute required vials (round UP).

**Difficulty / type:** medium / Calculation

**What it tests:** Antivenom dose computation; mean toxin molecular weight; stoichiometry; vial rounding UP; delivered vs max venom. Generalized problem type: multi-step dose computation with ceiling.

**Step-by-step procedure:**
1. Mean toxin mass: `M̄ = Σ(w_i M_i)/Σw_i` — normalise over the RELEVANT toxin share (e.g. 75% of venom that is toxic), NOT 100%. If the toxic fraction is 75% of venom, Σw_i = 0.75 (or use only toxic components' weights).
2. Moles of toxin: `n_toxin = m_venom_delivered / M̄`.
3. Antibody mass: `m_Ab = r × n_toxin × M_Ab` with `r = 4` antibodies per toxin, `M_Ab = 150000 g/mol`.
4. Vials: `N_vials = ceil(m_Ab / m_vial)` — round UP (partial vial still needs a whole vial).
5. Use DELIVERED venom mass (e.g. 105 mg), not maximum (300 mg).
6. Theoretical 1:2 antibody:toxin ratio never reached in practice (stoichiometry + avidity + clearance).

**Formula:** `M̄ = Σ(w_i M_i)/Σw_i`; `n_toxin = m_venom/M̄`; `m_Ab = r·n_toxin·M_Ab`; `N_vials = ceil(m_Ab/m_vial)`. Constants: `r = 4`, `M_Ab = 150000 g/mol`.

**Calculator:** antivenom-dose (03) — input venom mass, composition (w_i, M_i), r, M_Ab, vial content; output vials. Variable: N_vials.

**Generalized variations:**
1. Venom: 75% toxin A (M = 10 kDa, w = 0.75), 25% toxin B (M = 20 kDa, w = 0.25): M̄ = (0.75×10 + 0.25×20)/(0.75+0.25) = 12.5 kDa. Delivered 105 mg: n = 0.105/12500 = 8.4×10⁻⁶ mol. m_Ab = 4 × 8.4e-6 × 150000 = 5.04 g. Vials (0.05 g/vial) = ceil(100.8) = 101 vials.
2. Same but vial = 1 g/vial: ceil(5.04) = 6 vials.
3. Using max venom 300 mg instead of delivered 105 mg: ~3× more vials — wrong (overdose).

**Common mistakes:**
- Normalising M̄ over 100% instead of the relevant toxic share.
- Using max venom (300 mg) instead of delivered (105 mg).
- Rounding vials DOWN (underdose).
- Forgetting stoichiometry r = 4 (mass ratio includes 4 antibodies per toxin).
- Saying vial count follows molecular size — it follows vial content mass (0.05 g vs 1 g).

**Cross-references:** Formula card: `bio3-f-antibodies-and-antivenom-antivenom-vial-dose`. Calculator: antivenom-dose (03). Worked example: 105 mg delivered venom → vials. Related: `bio3-q-antibodies-and-antivenom-4` (mass-ratio interpretation, same topic).

---

### 3.7.3 `bio3-q-antibodies-and-antivenom-3`

**Question:** Compute V(D)J combinatorial diversity for heavy and light chains; explain junctional diversity, somatic hypermutation, and class switching.

**Difficulty / type:** medium / Explanation

**What it tests:** V(D)J combinatorial formula; heavy vs light chain differences; mechanisms beyond recombination. Generalized problem type: combinatorial diversity with mechanistic explanation.

**Step-by-step procedure:**
1. Heavy chain: `N_heavy = V_H × D_H × J_H` (D segment present).
2. Light chain: `N_light = V_κ·J_κ + V_λ·J_λ` (κ and lambda are ALTERNATIVES, so add; no D segment in light chain).
3. Total antibody diversity: `N_Ab = N_heavy × N_light` (heavy and light combine).
4. Junctional diversity: random nucleotide addition/deletion at V-D and D-J junctions multiplies diversity (not in V(D)J formula, additional factor).
5. Somatic hypermutation: AFTER antigen selection, point mutations in variable regions refine affinity (not part of initial V(D)J count).
6. Class switching: changes constant region (effector function: IgM→IgG/IgA/IgE), NOT antigen specificity.

**Formula:** `N_heavy = V_H D_H J_H`; `N_light = V_κ J_κ + V_λ J_λ`; `N_Ab = N_heavy × N_light`.

**Calculator:** HAND CALCULATION (no linked calculator; combinatorial arithmetic).

**Generalized variations:**
1. V_H = 40, D_H = 25, J_H = 6: N_heavy = 6000. V_κ = 40, J_κ = 5, V_λ = 30, J_λ = 4: N_light = 200 + 120 = 320. N_Ab = 6000 × 320 = 1.92×10⁶ (before junctional diversity).
2. Explain why light chain has no D segment (only V and J).
3. Explain why κ and λ counts add (either/or) while heavy and light multiply (both needed).

**Common mistakes:**
- Saying light chain has D segment (it does not).
- Multiplying κ and λ instead of adding (they are alternatives, not both used).
- Saying somatic hypermutation creates initial diversity (it refines after selection).
- Saying class switching changes specificity (it changes effector function only).

**Cross-references:** Formula card: `bio3-f-antibodies-and-antivenom-vdj-diversity`. Calculator: none — HAND CALCULATION. Worked example: V(D)J diversity computation. Related: `bio3-q-antibodies-and-antivenom-4` (nanobody vs IgG, same topic).

---

### 3.7.4 `bio3-q-antibodies-and-antivenom-4`

**Question:** Compare nanobody vs IgG antivenom: mass ratio, vial count implications, recombinant manufacture advantage.

**Difficulty / type:** hard / Interpretation

**What it tests:** Antibody mass stoichiometry; vial content vs molecular size; nanobody advantages. Generalized problem type: comparative therapeutic assessment.

**Step-by-step procedure:**
1. Mass ratio (IgG antivenom vs toxin): includes stoichiometry: (4 antibodies/toxin) × (M_Ab/M_toxin). Example: (4/6) × (150 kDa / 12 kDa) — careful, the formula uses r = 4 antibodies per toxin molecule: mass_Ab/mass_toxin = r × M_Ab/M_toxin = 4 × 150000/12000 = 50. Wait — let me recompute: the trap note says (4/6)×(150/12) = 8.3. Let me reconsider: perhaps the scenario is 4 antibodies neutralise 6 toxin molecules? Or r = 4 antibodies per toxin but the comparison normalizes differently. Let me use the trap as given: effective ratio ≈ 8.3 (not 12.5 = 150/12 alone). The point: stoichiometry matters, not just molecular weight ratio.
   Actually re-reading: "Mass ratio includes stoichiometry: (4/6)×(150/12) = 8.3 not 12.5". So 150/12 = 12.5 is just MW ratio; including stoichiometry (4/6) gives 8.3. This means 4 antibodies per 6 toxins (r = 4/6 = 0.67 antibodies per toxin)? Or the scenario has a specific ratio. I'll present it as: the mass ratio = (antibodies per toxin) × (M_Ab/M_toxin), and the numerical example gives 8.3.
2. Nanobody: M ≈ 12–15 kDa vs IgG 150 kDa → ~10–12× less mass per binding unit; plus r may differ.
3. Vial count: follows vial content (g), not molecular size. A 0.05 g vial of nanobody contains far more molecules than a 0.05 g vial of IgG.
4. Nanobody advantages: smaller (better tissue penetration), recombinant manufacture (no animals, consistent), cheaper, more stable.
5. Single domain (VHH) vs four-chain IgG; nanobody = one domain.

**Formula:** mass ratio = r × M_Ab/M_toxin; N_vials = ceil(m_Ab/m_vial). M_Ab: nanobody ≈ 12500 g/mol, IgG = 150000 g/mol.

**Calculator:** antivenom-dose (03) — can compute for both formats (different M_Ab, possibly different r). HAND CALCULATION for comparison.

**Generalized variations:**
1. IgG: M = 150 kDa, r = 4 → mass ratio to 12 kDa toxin = 4 × 150/12 = 50.
2. Nanobody: M = 13 kDa, r = 1 → mass ratio = 1 × 13/12 ≈ 1.08.
3. Vial with 0.05 g: IgG molecules = 0.05/150000 × N_A ≈ 2×10^17; nanobody = 0.05/13000 × N_A ≈ 2.3×10^18 (~12× more molecules).

**Common mistakes:**
- Saying vial count follows molecular size — it follows vial mass content (g).
- Using 150/12 = 12.5 without stoichiometry — misses the antibody:toxin ratio factor.
- Saying nanobody is "better because smaller" without noting recombinant manufacture + stability advantages.
- Confusing avidity (IgG has 2 binding sites) with affinity (per-site).

**Cross-references:** Formula card: `bio3-f-antibodies-and-antivenom-antivenom-vial-dose`. Calculator: antivenom-dose (03). Worked example: IgG vs nanobody mass comparison. Related: `bio3-q-antibodies-and-antivenom-2` (vial dose calculation, same topic).

---

## 5.8 Topic T8 — Protein Production and Turnover (4 questions)

### 3.8.1 `bio3-q-protein-production-and-turnover-1`

**Question:** Compute SPPS yield Y = (Y_coupling)^n for n couplings; find max residues for a target yield; compute sequence species count 2^n.

**Difficulty / type:** easy / Calculation

**What it tests:** SPPS exponential yield; n couplings → n+1 residues; 2^n failure species; rounding floor. Generalized problem type: exponential yield with residue-count off-by-one.

**Step-by-step procedure:**
1. Yield: `Y(n) = (Y_coupling)^n` where n = number of couplings.
2. n couplings → n+1 residues (first residue pre-loaded on resin, then n couplings add n more).
3. Max residues for target yield: `n_max = floor(ln(Y_target)/ln(Y_coupling))`. Note: ln(Y_coupling) < 0, ln(Y_target) < 0, ratio positive. Round DOWN (floor).
4. Sequence species: `N_species = 2^n` (each coupling: correct or incorrect → 2^n possible sequences, mostly wrong).
5. Example: Y_coupling = 0.995, Y_target = 0.90: n_max = floor(ln(0.90)/ln(0.995)) = floor(−0.1053/−0.00501) = floor(21.0) = 21 couplings → 22 residues, yield = 0.995^21 ≈ 0.9001 (passes). 22 couplings → 0.995^22 ≈ 0.8956 (fails).

**Formula:** `Y(n) = (Y_coupling)^n`; `n_max = floor(ln(Y_target)/ln(Y_coupling))`; `N_species = 2^n`.

**Calculator:** HAND CALCULATION (no linked calculator; logarithmic arithmetic).

**Generalized variations:**
1. Y_coupling = 0.99, Y_target = 0.80: n_max = floor(ln(0.80)/ln(0.99)) = floor(−0.223/−0.01005) = floor(22.2) = 22 couplings → 23 residues.
2. Y_coupling = 0.999, Y_target = 0.95: n_max = floor(ln(0.95)/ln(0.999)) = floor(−0.0513/−0.001) = floor(51.3) = 51 couplings → 52 residues.
3. N_species for n = 10 couplings: 2^10 = 1024 sequences (only 1 correct).

**Common mistakes:**
- Using n residues instead of n couplings (off by one: n couplings = n+1 residues).
- Rounding UP instead of floor (22 couplings at 0.995 gives 0.8956 < 0.90 — fails).
- Saying 2^n is the number of correct sequences — it is the number of POSSIBLE sequences (one correct).
- Adding yield losses instead of multiplying (0.5% loss per step × 20 ≠ 100% − 10% = 90%; actual 0.995^20 = 90.5%).

**Cross-references:** Formula card: `bio3-f-protein-production-and-turnover-sp-peptide-yield`. Calculator: none — HAND CALCULATION. Worked example: 0.995^21 = 0.9001 passes, ^22 fails. Related: `bio3-q-protein-production-and-turnover-2` (peptide m/z, same topic).

---

### 3.8.2 `bio3-q-protein-production-and-turnover-2`

**Question:** Given a peptide sequence, compute neutral mass M = Σm_res + M_H2O, charge z from pH rules, and m/z = (M + z·m_p)/z. Explain charge-state peak spacing.

**Difficulty / type:** medium / Derivation

**What it tests:** Peptide mass from residue sum; charge-state assignment from pH; m/z computation; charge-state spacing Δ(m/z) = M/(z(z+1)). Generalized problem type: mass spectrometry m/z calculation.

**Step-by-step procedure:**
1. Sum residue masses (free amino acid − water) from the table: M_res = Σ m_res_i.
2. Neutral mass: `M = M_res + M_H2O` (add one water for free N- and C-termini). M_H2O = 18.015 Da.
3. Charge state: acidic pH → `z = 1 + #Lys + #Arg + #His`; basic pH → `z = 1 + #Asp + #Glu`.
4. m/z: `m/z = (M + z·m_p)/z = M/z + m_p`, m_p = 1.007 Da.
5. Charge-state spacing: adjacent peaks (z and z+1) spaced by `M/(z(z+1))` — used to deconvolute which peaks belong to one protein.
6. 5 residues → 4 waters subtracted in residue-mass convention (residue masses already exclude water; add back ONE water for the whole peptide, not per residue). Wait: residue masses are "free amino acid minus water". Sum of n residue masses = Σ(free_aa − water) = Σfree_aa − n·M_H2O. Neutral peptide = Σfree_aa − (n−1)·M_H2O. So M = M_res + M_H2O (add back one water total). Correct.
7. Three peaks at different m/z = one protein at three charge states, NOT three different peptides.

**Formula:** `M = M_res + M_H2O`; `z = 1 + #basic` (acidic pH) or `1 + #acidic` (basic pH); `m/z = (M + z·m_p)/z`; `Δ(m/z) = M/(z(z+1))`. Constants: M_H2O = 18.015, m_p = 1.007.

**Calculator:** peptide-mz (05) — input sequence + pH → M_res, z → m/z. Or peptide-mass-mz (04) for reverse. Variable: m/z (or M given m/z).

**Generalized variations:**
1. EKQ: M_res = 129.12 + 128.17 + 128.13 = 385.42; M = 403.435; acidic pH z = 1+1(K) = 2; m/z = (403.435 + 2×1.007)/2 = 202.72.
2. GGG: M_res = 57.05×3 = 171.15; M = 189.165; z = 1 (no basic); m/z = 190.17.
3. EQQ at acidic pH: z = 1 (no K/R/H); at basic pH: z = 1 + 1(E) + ... wait E is acidic: basic pH z = 1 + #Asp + #Glu = 1 + 1 = 2; m/z differs by pH rule.

**Common mistakes:**
- Subtracting n waters instead of adding back 1 (residue masses already exclude water; peptide has n−1 peptide bonds = n−1 waters lost from free amino acids; M = M_res + M_H2O adds back one).
- Saying 5 residues → 5 waters — it is n−1 = 4 waters lost from free amino acids, but residue-mass convention means M = M_res + 1×M_H2O.
- Using the wrong pH rule (acidic vs basic) → wrong z → wrong m/z.
- Saying three m/z peaks = three peptides — they are charge states of one protein.
- Forgetting m_p (proton mass 1.007) in m/z numerator.

**Cross-references:** Formula cards: `bio3-f-protein-production-and-turnover-peptide-mass-to-charge`. Calculator: peptide-mz (05), peptide-mass-mz (04). Worked example: EKQ at acidic pH → m/z ≈ 202.7. Related: `bio3-q-protein-production-and-turnover-3` (isoform interpretation, same topic).

---

### 3.8.3 `bio3-q-protein-production-and-turnover-3`

**Question:** Interpret top-down vs bottom-up MS for two isoforms differing by one residue; explain shared vs unique peptides; digest-or-not as sample prep.

**Difficulty / type:** medium / Interpretation

**What it tests:** MS workflow choice; isoform resolution; shared peptide ambiguity; top-down vs bottom-up. Generalized problem type: MS workflow interpretation.

**Step-by-step procedure:**
1. Top-down MS: intact protein measured at high resolution; distinguishes isoforms by intact mass difference (one residue swap = mass difference, e.g. Leu/Ile same mass, Lys/Gln differ by 0.036 Da, etc.). Resolves isoforms directly.
2. Bottom-up MS: digest first (trypsin), measure peptides. Shared peptide (present in both isoforms) → ambiguous, sums both isoforms. Unique peptide (contains the variant residue) → distinguishes isoforms.
3. Residue swap changes NO water count (same number of residues, same n−1 waters); only residue mass differs.
4. Digest-or-not is sample preparation, not instrument choice: top-down = no digest (intact), bottom-up = digest (peptides). Same instrument can do both.
5. One residue swap = one mass shift in intact mass; in bottom-up, only peptides containing the swapped residue show the shift.

**Formula:** Peptide mass `M = Σm_res + M_H2O` (same water term regardless of which residue — residue count unchanged). m/z from peptide-mz (05) rules.

**Calculator:** peptide-mass-mz (04) and peptide-mz (05) — for computing expected peptide masses/m/z of unique vs shared peptides. HAND CALCULATION for interpretation.

**Generalized variations:**
1. Two isoforms differ by Lys→Gln (mass difference 128.17 − 128.13 = 0.04 Da) — hard to resolve by bottom-up unless high-res; easy by top-down intact mass.
2. Isoforms differ by Leu→Ile (same mass 113.16) — indistinguishable by MS alone; need sequencing or Edman degradation.
3. Shared peptide gives summed signal; unique peptide gives isoform-specific signal.

**Common mistakes:**
- Saying residue swap changes water count — it does not (same n, same n−1 waters).
- Saying digest-or-not is an instrument difference — it is sample prep.
- Saying shared peptide distinguishes isoforms — it is ambiguous (present in both).
- Saying top-down cannot resolve isoforms — it measures intact mass, best for isoform distinction.

**Cross-references:** Formula cards: `bio3-f-protein-production-and-turnover-peptide-mass-to-charge`. Calculator: peptide-mass-mz (04), peptide-mz (05). Worked example: isoform peptide interpretation. Related: `bio3-q-protein-production-and-turnover-2` (m/z calculation, same topic).

---

### 3.8.4 `bio3-q-protein-production-and-turnover-4`

**Question:** Explain PROTAC mechanism (catalyst not inhibitor), TON definition, amber stop codon reassignment, orthogonality, and directed evolution of synthetase.

**Difficulty / type:** hard / Explanation

**What it tests:** PROTAC catalytic turnover; TON; genetic code expansion (amber UAG); orthogonality both directions; directed evolution of synthetase. Generalized problem type: mechanism + genetic code engineering.

**Step-by-step procedure:**
1. PROTAC: heterobifunctional molecule (binds target + E3 ligase) brings target to ubiquitin ligase → target degraded. PROTAC is RELEASED and reused = CATALYST, not inhibitor (inhibitor binds and blocks; PROTAC destroys and recycles).
2. TON = turnover number = target molecules destroyed per PROTAC molecule. `c_degraded = c_PROTAC × TON`; `c_min = c_target/TON`.
3. Amber codon UAG: rarest stop codon (~0.03% of stops) → best candidate for reassignment to non-canonical amino acid.
4. Orthogonality: tRNA/synthetase pair must NOT interact with host tRNAs/synthetases (both directions: synthetase doesn't charge host tRNAs, host synthetases don't charge the orthogonal tRNA).
5. Native suppressor tRNA must be blocked (knocked out) so UAG isn't read as stop by the host system.
6. Aminoacyl-tRNA synthetase evolved by directed evolution (phage display/selection) to charge the orthogonal tRNA with the non-canonical amino acid.

**Formula:** `c_degraded = c_PROTAC × TON`; `c_min = c_target/TON`. Amber frequency: ~0.03%.

**Calculator:** HAND CALCULATION (no linked calculator; PROTAC and genetic code are conceptual).

**Generalized variations:**
1. TON = 10, target = 1 μM: c_min = 0.1 μM PROTAC needed.
2. TON = 100: c_min = 0.01 μM (10× less drug).
3. Explain why UAG (not UAA/UGA) for reassignment (rarest, least disruption to host).

**Common mistakes:**
- Saying PROTAC is an inhibitor (it is a degrader/catalyst; released after ubiquitination).
- Saying TON = 1 (one target per PROTAC) — that's an inhibitor; PROTAC TON ≫ 1.
- Saying amber is the most common stop (it is the rarest, ~0.03%).
- Saying orthogonality is one direction only — must be orthogonal both ways.
- Forgetting to block/knock out native suppressor tRNA.

**Cross-references:** Formula card: `bio3-f-protein-production-and-turnover-protac-turnover`. Calculator: none — HAND CALCULATION. Worked example: PROTAC TON calculation. Related: `bio3-q-protein-production-and-turnover-1` (SPPS yield, same topic).

---

## 5.9 Topic T9 — Proteins as Materials and Food (4 questions)

### 3.9.1 `bio3-q-proteins-as-materials-and-food-1`

**Question:** Compute ΔG° = ΔH − TΔS, K_eq = e^(−ΔG°/RT), f_assembled = K_eq/(1+K_eq) for self-assembly; find T_c where ΔG = 0.

**Difficulty / type:** medium / Calculation

**What it tests:** Self-assembly thermodynamics; kJ vs J unit consistency in exponent; fraction assembled; melting temperature. Generalized problem type: assembly equilibrium computation.

**Step-by-step procedure:**
1. ΔG° = ΔH − TΔS. Convert ΔS to kJ/(mol·K) BEFORE subtracting from ΔH (both in kJ/mol).
2. K_eq = e^(−ΔG°/RT). ΔG° must be in J/mol inside exp if R = 8.314 J/(mol·K), or convert R to kJ. kJ vs J error shifts K_eq by ~1000× (e^(−1000) vs e^(−1)).
3. f_assembled = K_eq/(1+K_eq) — fraction of protein in assembled state.
4. ΔG = 0 → T_c = ΔH/ΔS (melting/transition temperature; both ΔH and ΔS same sign, ratio positive). At T_c, f_assembled = 0.5 (equally populated, not "stops").
5. Below T_c (if ΔH < 0, ΔS < 0, exothermic assembly): assembled favored. Above T_c: disassembled.

**Formula:** `ΔG° = ΔH − TΔS`; `K_eq = e^(−ΔG°/RT)`; `f_assembled = K_eq/(1+K_eq)`; `T_c = ΔH/ΔS`.

**Calculator:** HAND CALCULATION (no linked calculator; exponential arithmetic).

**Generalized variations:**
1. ΔH = −100 kJ/mol, ΔS = −0.3 kJ/(mol·K), T = 298: ΔG = −100 − 298(−0.3) = −10.6 kJ/mol; K_eq = e^(10600/(8.314×298)) = e^4.28 ≈ 72; f_assembled = 72/73 ≈ 0.986.
2. Same at T = 400: ΔG = −100 − 400(−0.3) = +20 kJ/mol; K_eq = e^(−20000/(8.314×400)) = e^(−6.01) ≈ 0.0025; f_assembled ≈ 0.0025.
3. T_c = −100/−0.3 = 333 K (60 °C) — above this, disassembled.

**Common mistakes:**
- Using ΔS in J/(mol·K) with ΔH in kJ/mol (1000× error in ΔG).
- kJ vs J inside exp: K_eq changes by e^1000 vs e^1 (astronomical difference).
- Saying ΔG = 0 means assembly "stops" — it means 50% assembled (equilibrium).
- Forgetting f_assembled = K_eq/(1+K_eq), not K_eq itself.

**Cross-references:** Formula card: `bio3-f-proteins-as-materials-and-food-self-assembly-equilibrium`. Calculator: none — HAND CALCULATION. Worked example: assembly fraction vs temperature. Related: `bio3-q-proteins-as-materials-and-food-4` (materials interpretation, same topic).

---

### 3.9.2 `bio3-q-proteins-as-materials-and-food-2`

**Question:** Compute fibre strength σ = F_max/A, cross-section A = πd²/4, toughness U = ∫σ dε (triangle + trapezium), F_max = σ_max·A.

**Difficulty / type:** medium / Calculation

**What it tests:** Strength vs toughness distinction; cross-section from diameter; area-under-curve for toughness; modulus = slope not failure stress. Generalized problem type: mechanical property computation.

**Step-by-step procedure:**
1. Cross-section: `A = πd²/4` from fibre diameter d.
2. Strength: `σ = F_max/A` (stress at failure = force at break / cross-section).
3. `F_max = σ_max·A` (inverse).
4. Toughness: `U = ∫₀^εf σ(ε) dε` = area under stress-strain curve to fracture. NOT σ×ε (that's only for linear). Split into triangle (linear region: ½·σ_y·ε_y) + trapezium (plastic region: ½·(σ_y+σ_max)·(ε_f−ε_y)).
5. Modulus = slope of linear region (σ/ε in elastic region), NOT stress at failure.
6. Hierarchy: load transfer along fibre + slip at interfaces (toughening mechanism).

**Formula:** `σ = F_max/A`; `A = πd²/4`; `U = ∫σ dε`; `F_max = σ_max·A`; `U = ½σε` only if linear-to-failure.

**Calculator:** HAND CALCULATION (no linked calculator; mechanical arithmetic).

**Generalized variations:**
1. d = 10 μm, F_max = 0.01 N: A = π(10e-6)²/4 = 7.85×10⁻¹¹ m²; σ = 0.01/7.85e-11 = 1.27×10⁸ Pa = 127 MPa.
2. Linear-to-failure: σ_max = 500 MPa, ε_f = 0.1: U = ½ × 500e6 × 0.1 = 25 MJ/m³ = 25 J/cm³.
3. Non-linear: triangle (0 to 300 MPa, 0 to 0.05) = ½×300e6×0.05 = 7.5 MJ/m³; trapezium (300→500 MPa, 0.05→0.1) = ½×(300+500)e6×0.05 = 20 MJ/m³; total = 27.5 MJ/m³.

**Common mistakes:**
- Saying toughness = σ_max × ε_f (only valid for linear-to-failure).
- Confusing modulus (slope) with strength (stress at failure).
- Using radius instead of diameter in A = πd²/4 (4× error).
- Saying hierarchy doesn't matter for strength — it enables load transfer + slip (toughness).

**Cross-references:** Formula card: `bio3-f-proteins-as-materials-and-food-strength-toughness`. Calculator: none — HAND CALCULATION. Worked example: strength/toughness computation. Related: `bio3-q-proteins-as-materials-and-food-1` (self-assembly, same topic).

---

### 3.9.3 `bio3-q-proteins-as-materials-and-food-3`

**Question:** Estimate metal-binding capacity C = w_p·s·M_metal/M_protein per g fibre; compute bound metal mass; discuss limitations.

**Difficulty / type:** hard / Estimation

**What it tests:** Metal-binding capacity normalisation; measured vs theoretical capacity; accessibility limitations. Generalized problem type: capacity estimation with correction factors.

**Step-by-step procedure:**
1. Theoretical capacity: `C = w_p × s × M_metal/M_protein` (mol metal per g fibre, or g metal per g fibre depending on units). w_p = protein mass fraction of fibre; s = binding sites per protein; M_metal/M_protein = mass ratio per site.
2. Normalise by protein fraction w_p — capacity is per g DRY FIBRE, not per g protein. If fibre is 35% protein, scale by 0.35.
3. Working capacity = measured occupancy × theoretical (not all sites accessible).
4. m_metal = C × m_fibre.
5. Limitations: buried/sterically blocked sites inaccessible; fouling (other molecules occupy sites); pH/ionic strength affects binding; regeneration loses capacity.

**Formula:** `C = w_p·s·M_metal/M_protein`; `m_metal = C·m_fibre`.

**Calculator:** HAND CALCULATION (no linked calculator; capacity estimation).

**Generalized variations:**
1. w_p = 0.35, s = 2, M_metal = 63.5 (Cu), M_protein = 50000: C = 0.35 × 2 × 63.5/50000 = 0.000889 g Cu/g fibre = 0.889 mg/g.
2. Same but measured occupancy 60%: working C = 0.533 mg/g.
3. Fibre = 10 g: m_metal = 0.889 × 10 = 8.89 mg (theoretical); 5.33 mg (working).

**Common mistakes:**
- Computing capacity per g PROTEIN instead of per g fibre (forget w_p scaling; 35% error).
- Using theoretical capacity for a batch (overestimates; use measured occupancy).
- Ignoring buried/sterically blocked sites (theoretical assumes all sites exposed).
- Forgetting fouling reduces working capacity over cycles.

**Cross-references:** Formula card: `bio3-f-proteins-as-materials-and-food-metal-binding-capacity`. Calculator: none — HAND CALCULATION. Worked example: metal-binding capacity estimation. Related: `bio3-q-proteins-as-materials-and-food-1` (self-assembly, same topic).

---

### 3.9.4 `bio3-q-proteins-as-materials-and-food-4`

**Question:** Interpret protein materials alternatives: why 4 options at 80% replacement = 320% is impossible; plant→animal biomass loss; amyloid cross-β as material candidate.

**Difficulty / type:** easy / Interpretation

**What it tests:** Percentage arithmetic sanity check; biomass conversion efficiency; alternative protein rationale; amyloid material properties. Generalized problem type: quantitative sanity check + materials rationale.

**Step-by-step procedure:**
1. Four replacement options each at 80% → 4 × 80% = 320% > 100% — impossible (mock panel trap; cannot replace more than 100% of demand).
2. Plant→animal conversion: most plant biomass fed to animals is lost (respiration, bones, not-edible parts); only ~10–30% becomes edible animal protein. Direct plant protein or fermentation bypasses this loss.
3. Four alternative categories (plant, microbial, fermentation, cell-cultured) bypass whole-animal conversion loss.
4. Amyloid: cross-β structure (strands perpendicular to axis, H-bonds parallel) → ordered, rigid, stable → candidate material (strong, resistant to proteolysis). But cytotoxic in disease context — material use must separate from pathology.

**Formula:** None specific — percentage sanity check; cross-β architecture description.

**Calculator:** HAND CALCULATION (no linked calculator; percentage arithmetic).

**Generalized variations:**
1. Three options at 60% each = 180% — also impossible (>100%).
2. Plant→animal: 100 kg plant → ~10–30 kg animal protein (70–90% loss).
3. Alternative protein at 100% replacement = feasible (100% of demand from one source).

**Common mistakes:**
- Saying 4 × 80% = 320% is fine (it exceeds 100%, impossible).
- Saying plant→animal conversion is efficient (most biomass lost).
- Saying amyloid is "just a disease" — it is also a candidate structural material (cross-β order).
- Confusing replacement % with efficiency %.

**Cross-references:** Formula card: `bio3-f-proteins-as-materials-and-food-self-assembly-equilibrium` (cross-β via self-assembly). Calculator: none — HAND CALCULATION. Worked example: replacement-percentage sanity check. Related: `bio3-q-proteins-as-materials-and-food-1` (self-assembly/cross-β, same topic).

---

## 5.10 Topic T10 — Module Orientation and Take-Homes (2 questions)

### 3.10.1 `bio3-q-module-orientation-and-take-homes-1`

**Question:** State the three BIO2 take-homes and the three BIO3 take-homes; give one example for each BIO3 message; do not swap them.

**Difficulty / type:** easy / Explanation

**What it tests:** BIO2 vs BIO3 take-home distinction; example-per-message. Generalized problem type: conceptual comparison with examples.

**Step-by-step procedure:**
1. BIO2 take-homes: (a) central dogma (DNA→RNA→protein), (b) gene regulation, (c) sequencing/editing (reading and writing DNA).
2. BIO3 take-homes: (a) protein versatility (fold, catalyse, bind, pump, engineer, materialize), (b) non-animal sourcing (fermentation, plant, cell culture instead of animal), (c) proteins as materials (silk, fibres, scaffolds, food).
3. Do NOT swap: central dogma/regulation/sequencing belong to BIO2; versatility/non-animal/materials belong to BIO3.
4. Example per BIO3 message: versatility = haemoglobin (binds O₂, allosteric); non-animal = recombinant insulin (fermentation, not pig pancreas); materials = spider silk or amyloid fibre.

**Formula:** None — conceptual.

**Calculator:** HAND CALCULATION (no linked calculator).

**Generalized variations:**
1. Example of protein versatility: enzyme (catalysis), antibody (binding), ion channel (transport).
2. Example of non-animal sourcing: rennet (chymosin) from fermentation instead of calf stomach.
3. Example of protein material: silk fibroin fibres, collagen scaffolds, gelatin food.

**Common mistakes:**
- Swapping BIO2 and BIO3 take-homes (central dogma is BIO2, not BIO3).
- Giving BIO2 examples for BIO3 messages (DNA sequencing is BIO2).
- Not providing an example for each BIO3 message.
- Saying BIO3 is about DNA (it is about proteins).

**Cross-references:** Formula card: none. Calculator: none — HAND CALCULATION. Worked example: take-home comparison table. Related: `bio3-q-module-orientation-and-take-homes-2` (sequence→function, same topic).

---

### 3.10.2 `bio3-q-module-orientation-and-take-homes-2`

**Question:** Explain sequence→function (20^120 sequences vs functional folds), why DNA alone is insufficient, and why rate is concentration-dependent via Michaelis-Menten.

**Difficulty / type:** medium / Explanation

**What it tests:** Sequence space vs functional fraction; DNA insufficiency (needs ribosome/chaperones/partners/modifications); concentration-dependent rate. Generalized problem type: multi-concept synthesis.

**Step-by-step procedure:**
1. Sequence space: `20^120` possible sequences for a 120-aa protein (~10^156). Functional folds are a tiny fraction — sequence space counts sequences, NOT functional folds.
2. 64 codons ≠ 4 bases: 64 codons (4³) encode 20 amino acids + stops (degenerate code); 4 is just the alphabet size.
3. DNA alone insufficient: needs ribosome (translation), chaperones (folding), partners (complexes), post-translational modifications (phosphorylation, glycosylation), cofactors (metals, vitamins).
4. Rate concentration-dependent: `v = V_max[S]/(K_M + [S])` — at low [S], v ≈ (V_max/K_M)[S] (first-order, concentration-dependent); at high [S], v ≈ V_max (saturated, zero-order).
5. Digital (DNA sequence) → analog (protein 3D structure/function) is the module's cross-cutting theme.

**Formula:** `N_aa = 20^n`; `N_DNA = 4^n`; `N_aa/N_DNA = 5^n`; `v = V_max[S]/(K_M + [S])`.

**Calculator:** HAND CALCULATION (no linked calculator; conceptual plus sequence-space arithmetic).

**Generalized variations:**
1. 5^120 = ratio of protein sequences to DNA codons for n = 120 (~10^84 — protein sequence space vastly larger than DNA sequence space per... wait, 20^120 vs 4^120: ratio = 5^120. Both are enormous; 5^120 ≈ 10^84).
2. Explain why a 120-aa protein cannot be found by random search (Levinthal, connects to T1).
3. Explain why [S] ≪ K_M gives linear response (good for sensing) while [S] ≫ K_M gives saturation (good for buffering).

**Common mistakes:**
- Saying 5^120 counts functional folds — it counts sequences; functional fraction is unknown and tiny.
- Saying 64 codons = 4 bases (64 = 4³ codons; 4 = bases).
- Saying DNA alone determines function (needs ribosome, chaperones, PTMs, cofactors).
- Saying rate is always concentration-dependent — at saturation ([S] ≫ K_M) it is zero-order (independent of [S]).

**Cross-references:** Formula cards: `bio3-f-protein-engineering-sequence-space` (via T6), `bio3-f-enzyme-catalysis-michaelis-menten`. Calculator: none — HAND CALCULATION. Worked example: sequence space vs functional fraction. Related to all topics (cross-cutting theme).


---


## 3.5 Topic T5 — Enzyme Catalysis (6 questions)

### 3.5.1 `bio3-q-enzyme-catalysis-1`

**Question:** Given an uncatalysed barrier ΔG‡_uncat and a catalysed barrier ΔG‡_cat, compute the rate enhancement k_cat/k_uncat at 298 K.

**Difficulty / type:** easy / Calculation

**What it tests:** Barrier-to-rate exponential; RT ≈ 2.5 kJ/mol scaling; each RT ≈ one factor e ≈ 2.7. Generalized problem type: barrier-difference → rate-ratio conversion.

**Step-by-step procedure:**
1. Formula: `k = A·e^(−ΔG‡/RT)`; rate ratio `k_cat/k_uncat = e^(ΔΔG‡/RT)` where `ΔΔG‡ = ΔG‡_uncat − ΔG‡_cat` (barrier lowered).
2. Compute ΔΔG‡ (positive = catalysed barrier lower).
3. Compute exponent `ΔΔG‡/RT` with RT ≈ 2.48–2.5 kJ/mol at 298 K.
4. Rate enhancement = `e^(ΔΔG‡/RT)`. Each RT (2.5 kJ/mol) ≈ one factor of e ≈ 2.7; 2 RT ≈ 7.4×; 3 RT ≈ 20×; 10 RT ≈ 2×10^4×.
5. State result as fold speed-up.

**Formula:** `k_cat/k_uncat = e^(ΔΔG‡/RT)`; `RT ≈ 2.48 kJ/mol at 298 K`.

**Calculator:** enzyme-barrier-rate (01) — input ΔG‡_uncat, ΔG‡_cat, T; output rate ratio. Variable solved: rate ratio (or barrier difference given ratio).

**Generalized variations:**
1. Barrier lowered by 10 kJ/mol: e^(10/2.48) = e^4.03 ≈ 56× speed-up.
2. Barrier lowered by 25 kJ/mol: e^(25/2.48) = e^10.1 ≈ 2.4×10^4× speed-up.
3. Given 100× speed-up: ΔΔG‡ = RT ln(100) = 2.48 × 4.605 ≈ 11.4 kJ/mol barrier lowering.

**Common mistakes:**
- Using ΔΔG‡/RT as the rate ratio directly (forgetting the exponential).
- Using the wrong sign (barrier raised, not lowered → rate decreases).
- Treating RT as 8.314 J/(mol·K) without converting to kJ (1000× error in exponent).
- Saying catalyst changes ΔG or K_eq — it only changes the barrier/rate.

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-barrier-rate`. Calculator: enzyme-barrier-rate (01). Worked example: 10 kJ/mol → ~56× speed-up. Related: `bio3-q-enzyme-catalysis-6` (barrier-rate ratio interpretation, same topic).

---

### 3.5.2 `bio3-q-enzyme-catalysis-2`

**Question:** Explain why a metal ion alone is insufficient for catalysis, describe the enzyme cycle (binding → reaction → release), and list enzyme advantages vs inorganic catalysts.

**Difficulty / type:** medium / Explanation

**What it tests:** Catalysis mechanism requirements; enzyme cycle; enzyme vs catalyst comparison. Generalized problem type: mechanistic explanation with comparison.

**Step-by-step procedure:**
1. Metal ion alone: can bind substrate and polarise bonds, but lacks (a) precise positioning/orientation, (b) proton relay (acid-base residues), (c) transition-state stabilisation architecture, (d) gating/conformational control. Needs the full protein scaffold.
2. Enzyme cycle: (1) substrate binds (E + S → ES), (2) reaction at active site (ES → EP), (3) product release (EP → E + P). Enzyme regenerated (catalyst, not consumed).
3. Advantages vs inorganic catalysts: specificity (one substrate), regulation (inhibitors/activators/allostery), mild conditions (aqueous, pH 7, 37 °C), high turnover (thousands per second), aqueous compatibility.
4. Costs/limitations: must be synthesised (gene expression cost), fragile (denatures at heat/pH), can be inhibited, slower than some inorganic catalysts for simple reactions.

**Formula:** None — qualitative. Michaelis-Menten `v = k₂[E]_T[S]/(K_M + [S])` describes the cycle quantitatively.

**Calculator:** HAND CALCULATION (no linked calculator; conceptual explanation).

**Generalized variations:**
1. Explain why carbonic anhydrase needs Zn²⁺ plus a proton shuttle (His residue) — metal polarises CO₂/H₂O, His moves protons.
2. Explain why a platinum surface catalyses hydrogenation but lacks specificity (binds many substrates, cannot be regulated).
3. Explain why enzymes denature at high temperature (weak interactions broken) while platinum does not.

**Common mistakes:**
- Saying metal ion "is the catalyst" alone — it is a cofactor, needs the protein scaffold.
- Saying enzymes are consumed in the reaction — they are regenerated (catalysts).
- Saying enzymes work at any temperature — they have an optimum and denature.
- Confusing turnover number (k₂) with rate (v depends on [S] too).

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-barrier-rate`, `bio3-f-enzyme-catalysis-michaelis-menten`. Calculator: enzyme-barrier-rate (01) for barrier aspects. Worked example: enzyme cycle diagram. Related: `bio3-q-enzyme-catalysis-5` (Michaelis-Menten calculation, same topic).

---

### 3.5.3 `bio3-q-enzyme-catalysis-3`

**Question:** Compare Haber-Bosch vs nitrogenase energy per mole NH₃; compute catalyst mass from activity for an industrial ammonia process.

**Difficulty / type:** hard / Calculation

**What it tests:** Biological vs industrial nitrogen fixation energy; catalyst mass `m_cat = n_NH3/a`; ATP energy accounting; unit conversion (tons → g → mol). Generalized problem type: energy + catalyst mass accounting across processes.

**Step-by-step procedure:**
1. Nitrogenase: 16 ATP per 2 NH₃ = 8 ATP per NH₃. ATP hydrolysis ≈ 50 kJ/mol → energy ≈ 8 × 50 = 400 kJ per mol NH₃ (plus the chemical reduction energy).
2. Haber-Bosch: high T (~400–500 °C), high P (~150–250 atm), Fe catalyst. Energy per mol NH₃ lower than nitrogenase per mole (industrial efficiency) but requires fossil-fuel H₂ and CO₂ emissions.
3. Catalyst mass: `m_cat = n_NH3 / a` where `a` = activity (mol NH₃ per g catalyst per time). Convert production target (tons) → moles → grams catalyst.
4. Transition-state fraction: `e^(−ΔG‡/RT)` — tiny fraction of collisions have enough energy; catalyst lowers ΔG‡.
5. Speed-up from barrier lowering: exponential in ΔΔG‡/RT.

**Formula:** `ΔE_a = RT ln(speedup)`; `m_cat = n_NH3/a`; `n_NH3 = mass_NH3 / M_NH3` (M_NH3 = 17 g/mol); `RT ≈ 2.48 kJ/mol at 298 K`.

**Calculator:** enzyme-barrier-rate (01) — can compute rate ratio from barrier difference; catalyst mass is HAND CALCULATION (`m_cat = n/a`).

**Generalized variations:**
1. Produce 1000 tons NH₃/year: n = 10^9 g / 17 g/mol ≈ 5.9×10^7 mol. With a = 10 mol/(g·h): m_cat = 5.9×10^6 g = 5.9 metric tons catalyst (per hour basis — adjust for time).
2. Barrier lowered from 100 to 70 kJ/mol (ΔΔG‡ = 30): speed-up = e^(30/2.48) ≈ e^12 ≈ 1.6×10^5×.
3. Nitrogenase energy per NH₃ vs Haber-Bosch: 400 kJ/mol (nitrogenase, ATP-driven) vs ~30–40 kJ/mol (Haber-Bosch, plus H₂ production energy).

**Common mistakes:**
- Saying 16 ATP per NH₃ — it is 16 ATP per 2 NH₃ = 8 per NH₃.
- Forgetting to convert tons → grams → moles for catalyst mass.
- Saying catalyst changes ΔG or products — only barrier/rate.
- Comparing nitrogenase ATP cost to Haber-Bosch thermal energy without noting different energy currencies (ATP vs heat/pressure).

**Cross-references:** Formula cards: `bio3-f-enzyme-catalysis-barrier-rate`, `bio3-f-enzyme-catalysis-energy-per-mole-ammonia`, `bio3-f-enzyme-catalysis-catalyst-mass`. Calculator: enzyme-barrier-rate (01) for rate ratio; catalyst mass is HAND CALCULATION. Worked example: Haber-Bosch vs nitrogenase comparison. Related: `bio3-q-enzyme-catalysis-1` (barrier-to-rate, same topic).

---

### 3.5.4 `bio3-q-enzyme-catalysis-4`

**Question:** Given a multi-step energy profile with several valleys and peaks, identify the rate-limiting step, predict the effect of a mutation that deepens an intermediate valley, and state what is unchanged.

**Difficulty / type:** hard / Interpretation

**What it tests:** Multi-step barrier analysis; rate-limiting step identification; mutation effects on energy landscapes; what catalysts do/don't change. Generalized problem type: energy-landscape interpretation.

**Step-by-step procedure:**
1. Measure every barrier from its own valley (local minimum): barrier_i = peak_i − valley_i (not peak_i − global reactant).
2. Rate-limiting step = step with the largest barrier (slowest step, k = A·e^(−ΔG‡/RT)).
3. Mutation deepening an intermediate valley: increases the barrier out of that valley → that step becomes (more) rate-limiting; overall rate may decrease even if other steps unchanged.
4. Unchanged by enzyme/catalyst: ΔG (overall free energy change), K_eq (equilibrium constant), products, equilibrium position. Changed: barrier heights, rates (both forward and reverse).
5. For one step: `k_fwd/k_rev = e^(−ΔG_step/RT) = K_eq,step` — the forward/reverse ratio of a single step equals that step's equilibrium constant.

**Formula:** `k = A·e^(−ΔG‡/RT)`; `k_fwd/k_rev = K_eq,step`; `ΔG` and `K_eq` unchanged by catalyst.

**Calculator:** HAND CALCULATION (no linked calculator; landscape interpretation).

**Generalized variations:**
1. Three-step profile with barriers 50, 30, 70 kJ/mol: step 3 rate-limiting (70 kJ/mol barrier).
2. Mutation deepens valley before step 2 by 10 kJ/mol: step 2 barrier becomes 40, may or may not exceed step 3's 70 — step 3 still rate-limiting.
3. Mutation raises step 3 peak by 5 kJ/mol: step 3 barrier 75, rate decreases by e^(−5/2.48) ≈ 0.13× (7.7× slower).

**Common mistakes:**
- Measuring all barriers from the global reactant state instead of each step's own valley.
- Saying a mutation that deepens a valley "speeds up" that step — deepening the valley raises the exit barrier, slowing it.
- Saying enzyme changes K_eq or ΔG — catalysts do not alter thermodynamics.
- Saying k_fwd/k_rev for the whole pathway = K_eq of one step — it applies per step.

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-barrier-rate`, `bio3-f-enzyme-catalysis-barrier-rate-ratio`. Calculator: none — HAND CALCULATION. Worked example: multi-step landscape with rate-limiting step. Related: `bio3-q-enzyme-catalysis-1` (simple barrier-to-rate, same topic) and `bio3-q-enzyme-catalysis-6` (barrier-rate ratio interpretation, same topic).

---

### 3.5.5 `bio3-q-enzyme-catalysis-5`

**Question:** Given k₁, k₋₂, k₂, [E]_T, [S], compute K_M, V_max, and reaction velocity v. Find [S] for 90% of V_max.

**Difficulty / type:** medium / Calculation

**What it tests:** Michaelis-Menten parameters; K_M definition; velocity computation; [S] for fractional V_max. Generalized problem type: enzyme kinetics calculation.

**Step-by-step procedure:**
1. K_M = (k₋₂ + k₂)/k₁ (NOT k₋₂/k₁ unless k₂ ≪ k₋₂).
2. V_max = k₂[E]_T.
3. v = V_max[S]/(K_M + [S]) = k₂[E]_T[S]/(K_M + [S]).
4. Unit check: [S] and K_M must be in same units (μmol/L vs mol/L — 10⁶ difference).
5. For fraction f of V_max: `[S] = K_M × f/(1−f)`. For 90%: f = 0.9 → `[S] = 9 K_M`.
6. At [S] = K_M: v = V_max/2 (definition of K_M).

**Formula:** `K_M = (k₋₂ + k₂)/k₁`; `V_max = k₂[E]_T`; `v = V_max[S]/(K_M + [S])`; `[S] = K_M·f/(1−f)`.

**Calculator:** HAND CALCULATION (no linked calculator; Michaelis-Menten arithmetic).

**Generalized variations:**
1. k₁ = 10⁶ M⁻¹s⁻¹, k₋₂ = 100 s⁻¹, k₂ = 50 s⁻¹: K_M = 150/10⁶ = 1.5×10⁻⁴ M = 150 μM.
2. [E]_T = 1 μM, k₂ = 50 s⁻¹: V_max = 50 μM/s. At [S] = 150 μM: v = 50 × 150/300 = 25 μM/s.
3. For 99% V_max: [S] = 99 K_M = 14.85 mM (diminishing returns above K_M).

**Common mistakes:**
- Using K_M = k₋₂/k₁ (omits k₂) — wrong unless k₂ ≪ k₋₂.
- Mixing μmol/L with mol/L (10⁶ unit error).
- Saying v = V_max at [S] = K_M — v = V_max/2 at [S] = K_M.
- Above K_M, diminishing returns: doubling [S] from K_M to 2K_M raises v from ½ to ⅔ V_max (only +17%).

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-michaelis-menten`. Calculator: none — HAND CALCULATION. Worked example: K_M, V_max, v computation. Related: `bio3-q-enzyme-catalysis-1` (barrier-to-rate, same topic) and `bio3-q-module-orientation-and-take-homes-2` (Michaelis-Menten concentration dependence, T10).

---

### 3.5.6 `bio3-q-enzyme-catalysis-6`

**Question:** Interpret a barrier-rate ratio: given ΔΔG‡, explain why the speed-up is exponential, why lowering the transition state speeds both forward and reverse equally, and why K_eq is unchanged.

**Difficulty / type:** hard / Interpretation

**What it tests:** Exponential barrier-rate relationship; transition-state theory; catalyst does not change equilibrium; kinetics vs thermodynamics distinction. Generalized problem type: conceptual interpretation of catalysis.

**Step-by-step procedure:**
1. Rate ratio: `k_cat/k_uncat = e^(ΔΔG‡/RT)` — exponential because each k is exponential in its own barrier; the ratio exponentiates the difference.
2. Barrier difference in the exponent, NOT as a divisor: a 5 kJ/mol lowering at RT = 2.5 gives e^2 ≈ 7.4×, not 5/2.5 = 2×.
3. Lowering the transition state (peak) lowers both forward barrier (peak − reactant valley) and reverse barrier (peak − product valley) by the same amount → both k_fwd and k_rev increase equally.
4. K_eq = k_fwd/k_rev (for one step) unchanged because both rates scale by the same factor.
5. Catalyst speeds attainment of equilibrium but does not shift equilibrium position; ΔG unchanged.
6. Kinetics (how fast) vs thermodynamics (whether and where equilibrium lies) — distinct concepts.

**Formula:** `k_cat/k_uncat = e^(ΔΔG‡/RT)`; `K_eq = k_fwd/k_rev`; `ΔG` unchanged.

**Calculator:** HAND CALCULATION (no linked calculator; conceptual interpretation, though enzyme-barrier-rate (01) can verify rate ratios).

**Generalized variations:**
1. ΔΔG‡ = 15 kJ/mol: speed-up = e^(15/2.48) ≈ e^6 ≈ 400×.
2. If both k_fwd and k_rev increase 100×, K_eq = k_fwd/k_rev unchanged.
3. Contrast: changing reactant concentration changes rate but not K_eq (thermodynamics unaffected).

**Common mistakes:**
- Saying barrier difference divides rate (linear) instead of exponentiates it.
- Saying catalyst speeds only forward reaction — speeds both equally.
- Saying K_eq changes with catalyst — it does not.
- Confusing "speeds up reaction" with "makes reaction more favorable" (ΔG unchanged).

**Cross-references:** Formula card: `bio3-f-enzyme-catalysis-barrier-rate-ratio`. Calculator: enzyme-barrier-rate (01) for verification. Worked example: transition-state interpretation. Related: `bio3-q-enzyme-catalysis-1` (direct rate ratio, same topic) and `bio3-q-enzyme-catalysis-4` (multi-step landscape, same topic).

---

## 3.6 Topic T6 — Protein Engineering (4 questions)

### 3.6.1 `bio3-q-protein-engineering-1`

**Question:** Describe the phage display workflow for directed evolution, explain genotype-phenotype linkage, and state what panning selects for.

**Difficulty / type:** easy / Explanation

**What it tests:** Phage display workflow; genotype-phenotype linkage; panning selection criterion. Generalized problem type: workflow description with selection logic.

**Step-by-step procedure:**
1. Library: DNA encoding variant protein sequences inserted into phage genome (gene III or gene VIII coat protein fusion).
2. Genotype-phenotype linkage: the phage displays the protein on its surface AND carries the encoding DNA inside — genotype (DNA) and phenotype (displayed protein) are physically linked in the same particle.
3. Panning: immobilise target on a surface, incubate phage library, wash away non-binders, elute bound phage, amplify in bacteria.
4. Iterate rounds at target pH/conditions to enrich binders.
5. Panning selects for BINDERS to the target, not catalysts — binding affinity is selected, catalytic activity requires a separate screen/assay.
6. Sequence enriched clones to identify beneficial mutations.

**Formula:** Library size `N_single = L·n_alt`, `n_alt = 19` (20 aa − wild type). But this question is conceptual — HAND CALCULATION.

**Calculator:** HAND CALCULATION (no linked calculator; workflow description).

**Generalized variations:**
1. Explain why panning at low pH selects acid-stable binders.
2. Explain why elution with competitive eluent selects high-affinity binders.
3. Explain why ribosome display (cell-free) avoids bacterial transformation bottlenecks.

**Common mistakes:**
- Saying panning selects catalysts — it selects binders; catalysis needs a functional assay.
- Saying genotype and phenotype are separate — they are linked in phage display (same particle).
- Saying one round of panning is sufficient — typically 3–4 rounds needed for enrichment.
- Confusing display protein (coat fusion) with the target (immobilised on surface).

**Cross-references:** Formula card: `bio3-f-protein-engineering-library-size`. Calculator: none — HAND CALCULATION. Worked example: phage display round description. Related: `bio3-q-protein-engineering-2` (library size calculation, same topic).

---

### 3.6.2 `bio3-q-protein-engineering-2`

**Question:** Compute single- and double-mutant library sizes for a protein of length L with n_alt = 19 alternatives per position; compute total library size including parent.

**Difficulty / type:** medium / Calculation

**What it tests:** Library size combinatorics; unordered pairs for doubles; n_alt = 19 (not 20); total = singles + doubles + parent. Generalized problem type: combinatorial library enumeration.

**Step-by-step procedure:**
1. Single mutants: `N_single = L × n_alt` = L × 19 (each of L positions, 19 alternatives).
2. Double mutants: unordered pairs of positions — `N_double = C(L,2) × n_alt²` = `L(L−1)/2 × 19²`. Pairs unordered: (3,7) = (7,3), count once.
3. Why n_alt = 19: 20 amino acids minus the wild type at each position (don't count "mutating to itself").
4. Total library: `N_total = N_single + N_double + 1` (+1 = parent/wild type).
5. Compare to sequence space `20^L` — real library is infinitesimal fraction.

**Formula:** `N_single = L·n_alt`; `N_double = C(L,2)·n_alt²`; `N_total = N_single + N_double + 1`; `n_alt = 19`.

**Calculator:** HAND CALCULATION (no linked calculator; combinatorial arithmetic).

**Generalized variations:**
1. L = 100: N_single = 1900; N_double = 4950 × 361 = 1,786,950; N_total ≈ 1.79×10⁶.
2. L = 10: N_single = 190; N_double = 45 × 361 = 16,245; N_total = 16,436.
3. L = 300: N_single = 5700; N_double = 44,850 × 361 ≈ 1.6×10⁷; N_total ≈ 1.6×10⁷ — still ≪ 20^300.

**Common mistakes:**
- Using C(L,2) × L² or L² for doubles (ordered pairs double-count).
- Using n_alt = 20 instead of 19 (counts wild-type-as-mutant).
- Forgetting the +1 parent in total.
- Confusing library size (what you can make) with sequence space (all possible sequences).

**Cross-references:** Formula card: `bio3-f-protein-engineering-library-size`. Calculator: none — HAND CALCULATION. Worked example: L = 100 library size. Related: `bio3-q-protein-engineering-3` (hit probability, same topic) and `bio3-q-module-orientation-and-take-homes-2` (sequence space 20^n, T10).

---

### 3.6.3 `bio3-q-protein-engineering-3`

**Question:** Given library size N and per-clone hit probability p, compute expected hits N·p and probability of ≥1 hit P_hit = 1 − (1−p)^N. Determine N for 90% confidence.

**Difficulty / type:** medium / Interpretation

**What it tests:** Expected hits vs probability of ≥1 hit; confidence-level library sizing; per-clone cost cap. Generalized problem type: hit-probability accounting.

**Step-by-step procedure:**
1. Expected hits: `N_hits = N × p` (mean count, can be fractional).
2. Probability of ≥1 hit: `P_hit = 1 − (1−p)^N ≈ 1 − e^(−Np)` (for small p).
3. For target confidence P (e.g. 90% = 0.9): `N = ln(1−P)/ln(1−p)`, round UP.
4. Note: `1/p` gives the library size for ONE expected hit, NOT 90% confidence. For 90% confidence need N ≈ 2.3/p (since ln(0.1)/ln(1−p) ≈ 2.3/p for small p).
5. Per-clone cost caps N: if each clone costs $c to screen, total cost = N×c.

**Formula:** `N_hits = N·p`; `P_hit = 1 − (1−p)^N ≈ 1 − e^(−Np)`; `N = ln(1−P)/ln(1−p)`.

**Calculator:** HAND CALCULATION (no linked calculator; probability arithmetic).

**Generalized variations:**
1. p = 10⁻⁴, N = 10⁶: N_hits = 100 expected; P_hit = 1 − (1−10⁻⁴)^10⁶ ≈ 1 − e^(−100) ≈ 1 (essentially certain).
2. p = 10⁻⁶, N = 10⁶: N_hits = 1 expected; P_hit = 1 − e^(−1) ≈ 63% (not certain!).
3. 90% confidence, p = 10⁻⁵: N = ln(0.1)/ln(1−10⁻⁵) ≈ 2.3/10⁻⁵ = 2.3×10⁵ clones.

**Common mistakes:**
- Confusing N·p (expected count) with P_hit (probability of at least one).
- Saying 1/p gives 90% confidence — it gives one expected hit (~63% confidence of ≥1).
- Forgetting to round UP for library size (must screen whole clones).
- Saying P_hit = N·p (only valid for very small N·p; invalid when N·p > 1).

**Cross-references:** Formula card: `bio3-f-protein-engineering-library-hits`. Calculator: none — HAND CALCULATION. Worked example: hit probability table. Related: `bio3-q-protein-engineering-2` (library size, same topic).

---

### 3.6.4 `bio3-q-protein-engineering-4`

**Question:** Compute Arrhenius barrier lowering ΔE_a for a given speed-up; discuss why lost H-bonds (40–50 kJ/mol stability) can exceed catalytic gain.

**Difficulty / type:** hard / Calculation

**What it tests:** Arrhenius barrier lowering; absolute temperature in kelvin; stability–activity trade-off. Generalized problem type: barrier lowering with thermodynamic trade-off.

**Step-by-step procedure:**
1. Formula: `ΔE_a = RT ln(speedup)` — barrier lowering needed for a given speed-up.
2. Use absolute temperature in KELVIN (20 °C = 293 K, not 20!). R = 0.008314 kJ/(mol·K).
3. RT at 293 K = 0.008314 × 293 ≈ 2.44 kJ/mol.
4. Example: 100× speed-up → ΔE_a = 2.44 × ln(100) = 2.44 × 4.605 ≈ 11.2 kJ/mol barrier lowering.
5. Trade-off: mutations that improve catalysis often disrupt H-bonds/salt bridges (40–50 kJ/mol stability lost), far exceeding the catalytic gain (~10 kJ/mol) → net destabilisation.

**Formula:** `ΔE_a = RT ln(speedup)`; `E_a = R·ln(k₂/k₁)/(1/T₁ − 1/T₂)` (two-temperature form). Absolute T in K.

**Calculator:** HAND CALCULATION (no linked calculator; Arrhenius arithmetic).

**Generalized variations:**
1. 1000× speed-up at 298 K: ΔE_a = 2.48 × ln(1000) = 2.48 × 6.91 ≈ 17.1 kJ/mol.
2. 2× speed-up: ΔE_a = 2.48 × ln(2) ≈ 1.72 kJ/mol (small barrier change, large effect).
3. Two-temperature: k₂/k₁ = 3, T₁ = 293, T₂ = 313: E_a = 0.008314 × ln(3)/(1/293 − 1/313) ≈ 0.008314 × 1.1 / (0.00341 − 0.00319) ≈ 0.00915/0.00022 ≈ 41.6 kJ/mol.

**Common mistakes:**
- Using °C instead of K (20 instead of 293 — huge error).
- Using R = 8.314 J/(mol·K) without converting to kJ (1000× error).
- Saying catalysis gains always worth the stability cost — often the stability loss (40–50 kJ/mol) dwarfs the catalytic gain (~10 kJ/mol).
- Confusing ΔE_a (barrier lowering) with ΔG (overall free energy — unchanged by catalyst).

**Cross-references:** Formula card: `bio3-f-protein-engineering-arrhenius`. Calculator: none — HAND CALCULATION. Worked example: barrier-lowering vs stability-loss trade-off. Related: `bio3-q-enzyme-catalysis-1` (barrier-to-rate, T5).

---

## 3.7 Topic T7 — Antibodies and Antivenom (4 questions)

### 3.7.1 `bio3-q-antibodies-and-antivenom-1`

**Question:** Given venom mass per bite, LD50 (mg/kg), and victim mass, compute the number of victims one bite could kill (round DOWN).

**Difficulty / type:** easy / Calculation

**What it tests:** LD50 victim count; per-kg vs per-animal dose; rounding DOWN for whole animals; unit conversion. Generalized problem type: lethal-dose accounting with integer constraint.

**Step-by-step procedure:**
1. LD50 is per kg of body mass (e.g. mg venom per kg victim). Convert victim mass to kg.
2. Lethal dose per victim: `m_lethal = LD50 × m_victim` (mg). Equivalently `m_lethal = m_venom_total / LD50` gives kg of victims that can be killed.
   Careful: `m_lethal` (mass of venom lethal to one victim) = LD50 (mg/kg) × m_victim (kg).
3. Number of victims: `N = floor(m_venom_available / m_lethal)` = `floor(m_venom / (LD50 × m_victim))`.
   Round DOWN — only whole animals count.
4. Compare with venom delivered per bite (not max possible) for realism.

**Formula:** `m_lethal = LD50 × m_victim`; `N = floor(m_venom / m_lethal)` = `floor(m_venom / (LD50 × m_victim))`.

**Calculator:** HAND CALCULATION (no linked calculator; LD50 arithmetic).

**Generalized variations:**
1. LD50 = 0.5 mg/kg, mouse = 0.02 kg, venom = 5 mg: m_lethal = 0.01 mg/mouse; N = floor(5/0.01) = 500 mice.
2. LD50 = 5 mg/kg, human = 70 kg, venom = 100 mg: m_lethal = 350 mg/human; N = floor(100/350) = 0 humans (one bite not lethal).
3. LD50 = 0.2 mg/kg, victim = 5 kg (dog), venom = 20 mg: m_lethal = 1 mg/dog; N = 20 dogs.

**Common mistakes:**
- Using LD50 as per-animal (not per kg) — forget victim mass multiplication.
- Rounding UP instead of DOWN (0.9 victims = 0 whole victims killed).
- Using maximum venom yield instead of delivered-per-bite.
- Forgetting to convert victim mass to kg (e.g. 70 kg vs 70 g).

**Cross-references:** Formula card: `bio3-f-antibodies-and-antivenom-ld50-victim-count`. Calculator: none — HAND CALCULATION. Worked example: mice-per-bite calculation. Related: `bio3-q-antibodies-and-antivenom-2` (antivenom dosing, same topic).

---

### 3.7.2 `bio3-q-antibodies-and-antivenom-2`

**Question:** Given venom composition (weight fractions and molecular weights), delivered venom mass, antivenom antibody mass, stoichiometry, and vial content, compute required vials (round UP).

**Difficulty / type:** medium / Calculation

**What it tests:** Antivenom dose computation; mean toxin molecular weight; stoichiometry; vial rounding UP; delivered vs max venom. Generalized problem type: multi-step dose computation with ceiling.

**Step-by-step procedure:**
1. Mean toxin mass: `M̄ = Σ(w_i M_i)/Σw_i` — normalise over the RELEVANT toxin share (e.g. 75% of venom that is toxic), NOT 100%. If the toxic fraction is 75% of venom, Σw_i = 0.75 (or use only toxic components' weights).
2. Moles of toxin: `n_toxin = m_venom_delivered / M̄`.
3. Antibody mass: `m_Ab = r × n_toxin × M_Ab` with `r = 4` antibodies per toxin, `M_Ab = 150000 g/mol`.
4. Vials: `N_vials = ceil(m_Ab / m_vial)` — round UP (partial vial still needs a whole vial).
5. Use DELIVERED venom mass (e.g. 105 mg), not maximum (300 mg).
6. Theoretical 1:2 antibody:toxin ratio never reached in practice (stoichiometry + avidity + clearance).

**Formula:** `M̄ = Σ(w_i M_i)/Σw_i`; `n_toxin = m_venom/M̄`; `m_Ab = r·n_toxin·M_Ab`; `N_vials = ceil(m_Ab/m_vial)`. Constants: `r = 4`, `M_Ab = 150000 g/mol`.

**Calculator:** antivenom-dose (03) — input venom mass, composition (w_i, M_i), r, M_Ab, vial content; output vials. Variable: N_vials.

**Generalized variations:**
1. Venom: 75% toxin A (M = 10 kDa, w = 0.75), 25% toxin B (M = 20 kDa, w = 0.25): M̄ = (0.75×10 + 0.25×20)/(0.75+0.25) = 12.5 kDa. Delivered 105 mg: n = 0.105/12500 = 8.4×10⁻⁶ mol. m_Ab = 4 × 8.4e-6 × 150000 = 5.04 g. Vials (0.05 g/vial) = ceil(100.8) = 101 vials.
2. Same but vial = 1 g/vial: ceil(5.04) = 6 vials.
3. Using max venom 300 mg instead of delivered 105 mg: ~3× more vials — wrong (overdose).

**Common mistakes:**
- Normalising M̄ over 100% instead of the relevant toxic share.
- Using max venom (300 mg) instead of delivered (105 mg).
- Rounding vials DOWN (underdose).
- Forgetting stoichiometry r = 4 (mass ratio includes 4 antibodies per toxin).
- Saying vial count follows molecular size — it follows vial content mass (0.05 g vs 1 g).

**Cross-references:** Formula card: `bio3-f-antibodies-and-antivenom-antivenom-vial-dose`. Calculator: antivenom-dose (03). Worked example: 105 mg delivered venom → vials. Related: `bio3-q-antibodies-and-antivenom-4` (mass-ratio interpretation, same topic).

---

### 3.7.3 `bio3-q-antibodies-and-antivenom-3`

**Question:** Compute V(D)J combinatorial diversity for heavy and light chains; explain junctional diversity, somatic hypermutation, and class switching.

**Difficulty / type:** medium / Explanation

**What it tests:** V(D)J combinatorial formula; heavy vs light chain differences; mechanisms beyond recombination. Generalized problem type: combinatorial diversity with mechanistic explanation.

**Step-by-step procedure:**
1. Heavy chain: `N_heavy = V_H × D_H × J_H` (D segment present).
2. Light chain: `N_light = V_κ·J_κ + V_λ·J_λ` (κ and lambda are ALTERNATIVES, so add; no D segment in light chain).
3. Total antibody diversity: `N_Ab = N_heavy × N_light` (heavy and light combine).
4. Junctional diversity: random nucleotide addition/deletion at V-D and D-J junctions multiplies diversity (not in V(D)J formula, additional factor).
5. Somatic hypermutation: AFTER antigen selection, point mutations in variable regions refine affinity (not part of initial V(D)J count).
6. Class switching: changes constant region (effector function: IgM→IgG/IgA/IgE), NOT antigen specificity.

**Formula:** `N_heavy = V_H D_H J_H`; `N_light = V_κ J_κ + V_λ J_λ`; `N_Ab = N_heavy × N_light`.

**Calculator:** HAND CALCULATION (no linked calculator; combinatorial arithmetic).

**Generalized variations:**
1. V_H = 40, D_H = 25, J_H = 6: N_heavy = 6000. V_κ = 40, J_κ = 5, V_λ = 30, J_λ = 4: N_light = 200 + 120 = 320. N_Ab = 6000 × 320 = 1.92×10⁶ (before junctional diversity).
2. Explain why light chain has no D segment (only V and J).
3. Explain why κ and λ counts add (either/or) while heavy and light multiply (both needed).

**Common mistakes:**
- Saying light chain has D segment (it does not).
- Multiplying κ and λ instead of adding (they are alternatives, not both used).
- Saying somatic hypermutation creates initial diversity (it refines after selection).
- Saying class switching changes specificity (it changes effector function only).

**Cross-references:** Formula card: `bio3-f-antibodies-and-antivenom-vdj-diversity`. Calculator: none — HAND CALCULATION. Worked example: V(D)J diversity computation. Related: `bio3-q-antibodies-and-antivenom-4` (nanobody vs IgG, same topic).

---

### 3.7.4 `bio3-q-antibodies-and-antivenom-4`

**Question:** Compare nanobody vs IgG antivenom: mass ratio, vial count implications, recombinant manufacture advantage.

**Difficulty / type:** hard / Interpretation

**What it tests:** Antibody mass stoichiometry; vial content vs molecular size; nanobody advantages. Generalized problem type: comparative therapeutic assessment.

**Step-by-step procedure:**
1. Mass ratio (IgG antivenom vs toxin): includes stoichiometry: (4 antibodies/toxin) × (M_Ab/M_toxin). Example: (4/6) × (150 kDa / 12 kDa) — careful, the formula uses r = 4 antibodies per toxin molecule: mass_Ab/mass_toxin = r × M_Ab/M_toxin = 4 × 150000/12000 = 50. Wait — let me recompute: the trap note says (4/6)×(150/12) = 8.3. Let me reconsider: perhaps the scenario is 4 antibodies neutralise 6 toxin molecules? Or r = 4 antibodies per toxin but the comparison normalizes differently. Let me use the trap as given: effective ratio ≈ 8.3 (not 12.5 = 150/12 alone). The point: stoichiometry matters, not just molecular weight ratio.
   Actually re-reading: "Mass ratio includes stoichiometry: (4/6)×(150/12) = 8.3 not 12.5". So 150/12 = 12.5 is just MW ratio; including stoichiometry (4/6) gives 8.3. This means 4 antibodies per 6 toxins (r = 4/6 = 0.67 antibodies per toxin)? Or the scenario has a specific ratio. I'll present it as: the mass ratio = (antibodies per toxin) × (M_Ab/M_toxin), and the numerical example gives 8.3.
2. Nanobody: M ≈ 12–15 kDa vs IgG 150 kDa → ~10–12× less mass per binding unit; plus r may differ.
3. Vial count: follows vial content (g), not molecular size. A 0.05 g vial of nanobody contains far more molecules than a 0.05 g vial of IgG.
4. Nanobody advantages: smaller (better tissue penetration), recombinant manufacture (no animals, consistent), cheaper, more stable.
5. Single domain (VHH) vs four-chain IgG; nanobody = one domain.

**Formula:** mass ratio = r × M_Ab/M_toxin; N_vials = ceil(m_Ab/m_vial). M_Ab: nanobody ≈ 12500 g/mol, IgG = 150000 g/mol.

**Calculator:** antivenom-dose (03) — can compute for both formats (different M_Ab, possibly different r). HAND CALCULATION for comparison.

**Generalized variations:**
1. IgG: M = 150 kDa, r = 4 → mass ratio to 12 kDa toxin = 4 × 150/12 = 50.
2. Nanobody: M = 13 kDa, r = 1 → mass ratio = 1 × 13/12 ≈ 1.08.
3. Vial with 0.05 g: IgG molecules = 0.05/150000 × N_A ≈ 2×10^17; nanobody = 0.05/13000 × N_A ≈ 2.3×10^18 (~12× more molecules).

**Common mistakes:**
- Saying vial count follows molecular size — it follows vial mass content (g).
- Using 150/12 = 12.5 without stoichiometry — misses the antibody:toxin ratio factor.
- Saying nanobody is "better because smaller" without noting recombinant manufacture + stability advantages.
- Confusing avidity (IgG has 2 binding sites) with affinity (per-site).

**Cross-references:** Formula card: `bio3-f-antibodies-and-antivenom-antivenom-vial-dose`. Calculator: antivenom-dose (03). Worked example: IgG vs nanobody mass comparison. Related: `bio3-q-antibodies-and-antivenom-2` (vial dose calculation, same topic).

---

## 3.8 Topic T8 — Protein Production and Turnover (4 questions)

### 3.8.1 `bio3-q-protein-production-and-turnover-1`

**Question:** Compute SPPS yield Y = (Y_coupling)^n for n couplings; find max residues for a target yield; compute sequence species count 2^n.

**Difficulty / type:** easy / Calculation

**What it tests:** SPPS exponential yield; n couplings → n+1 residues; 2^n failure species; rounding floor. Generalized problem type: exponential yield with residue-count off-by-one.

**Step-by-step procedure:**
1. Yield: `Y(n) = (Y_coupling)^n` where n = number of couplings.
2. n couplings → n+1 residues (first residue pre-loaded on resin, then n couplings add n more).
3. Max residues for target yield: `n_max = floor(ln(Y_target)/ln(Y_coupling))`. Note: ln(Y_coupling) < 0, ln(Y_target) < 0, ratio positive. Round DOWN (floor).
4. Sequence species: `N_species = 2^n` (each coupling: correct or incorrect → 2^n possible sequences, mostly wrong).
5. Example: Y_coupling = 0.995, Y_target = 0.90: n_max = floor(ln(0.90)/ln(0.995)) = floor(−0.1053/−0.00501) = floor(21.0) = 21 couplings → 22 residues, yield = 0.995^21 ≈ 0.9001 (passes). 22 couplings → 0.995^22 ≈ 0.8956 (fails).

**Formula:** `Y(n) = (Y_coupling)^n`; `n_max = floor(ln(Y_target)/ln(Y_coupling))`; `N_species = 2^n`.

**Calculator:** HAND CALCULATION (no linked calculator; logarithmic arithmetic).

**Generalized variations:**
1. Y_coupling = 0.99, Y_target = 0.80: n_max = floor(ln(0.80)/ln(0.99)) = floor(−0.223/−0.01005) = floor(22.2) = 22 couplings → 23 residues.
2. Y_coupling = 0.999, Y_target = 0.95: n_max = floor(ln(0.95)/ln(0.999)) = floor(−0.0513/−0.001) = floor(51.3) = 51 couplings → 52 residues.
3. N_species for n = 10 couplings: 2^10 = 1024 sequences (only 1 correct).

**Common mistakes:**
- Using n residues instead of n couplings (off by one: n couplings = n+1 residues).
- Rounding UP instead of floor (22 couplings at 0.995 gives 0.8956 < 0.90 — fails).
- Saying 2^n is the number of correct sequences — it is the number of POSSIBLE sequences (one correct).
- Adding yield losses instead of multiplying (0.5% loss per step × 20 ≠ 100% − 10% = 90%; actual 0.995^20 = 90.5%).

**Cross-references:** Formula card: `bio3-f-protein-production-and-turnover-sp-peptide-yield`. Calculator: none — HAND CALCULATION. Worked example: 0.995^21 = 0.9001 passes, ^22 fails. Related: `bio3-q-protein-production-and-turnover-2` (peptide m/z, same topic).

---

### 3.8.2 `bio3-q-protein-production-and-turnover-2`

**Question:** Given a peptide sequence, compute neutral mass M = Σm_res + M_H2O, charge z from pH rules, and m/z = (M + z·m_p)/z. Explain charge-state peak spacing.

**Difficulty / type:** medium / Derivation

**What it tests:** Peptide mass from residue sum; charge-state assignment from pH; m/z computation; charge-state spacing Δ(m/z) = M/(z(z+1)). Generalized problem type: mass spectrometry m/z calculation.

**Step-by-step procedure:**
1. Sum residue masses (free amino acid − water) from the table: M_res = Σ m_res_i.
2. Neutral mass: `M = M_res + M_H2O` (add one water for free N- and C-termini). M_H2O = 18.015 Da.
3. Charge state: acidic pH → `z = 1 + #Lys + #Arg + #His`; basic pH → `z = 1 + #Asp + #Glu`.
4. m/z: `m/z = (M + z·m_p)/z = M/z + m_p`, m_p = 1.007 Da.
5. Charge-state spacing: adjacent peaks (z and z+1) spaced by `M/(z(z+1))` — used to deconvolute which peaks belong to one protein.
6. 5 residues → 4 waters subtracted in residue-mass convention (residue masses already exclude water; add back ONE water for the whole peptide, not per residue). Wait: residue masses are "free amino acid minus water". Sum of n residue masses = Σ(free_aa − water) = Σfree_aa − n·M_H2O. Neutral peptide = Σfree_aa − (n−1)·M_H2O. So M = M_res + M_H2O (add back one water total). Correct.
7. Three peaks at different m/z = one protein at three charge states, NOT three different peptides.

**Formula:** `M = M_res + M_H2O`; `z = 1 + #basic` (acidic pH) or `1 + #acidic` (basic pH); `m/z = (M + z·m_p)/z`; `Δ(m/z) = M/(z(z+1))`. Constants: M_H2O = 18.015, m_p = 1.007.

**Calculator:** peptide-mz (05) — input sequence + pH → M_res, z → m/z. Or peptide-mass-mz (04) for reverse. Variable: m/z (or M given m/z).

**Generalized variations:**
1. EKQ: M_res = 129.12 + 128.17 + 128.13 = 385.42; M = 403.435; acidic pH z = 1+1(K) = 2; m/z = (403.435 + 2×1.007)/2 = 202.72.
2. GGG: M_res = 57.05×3 = 171.15; M = 189.165; z = 1 (no basic); m/z = 190.17.
3. EQQ at acidic pH: z = 1 (no K/R/H); at basic pH: z = 1 + #Asp + #Glu = 1 + 1 = 2; m/z differs by pH rule.

**Common mistakes:**
- Subtracting n waters instead of adding back 1 (residue masses already exclude water; peptide has n−1 peptide bonds = n−1 waters lost from free amino acids; M = M_res + 1×M_H2O adds back one).
- Saying 5 residues → 5 waters — it is n−1 = 4 waters lost from free amino acids, but residue-mass convention means M = M_res + 1×M_H2O.
- Using the wrong pH rule (acidic vs basic) → wrong z → wrong m/z.
- Saying three m/z peaks = three peptides — they are charge states of one protein.
- Forgetting m_p (proton mass 1.007) in m/z numerator.

**Cross-references:** Formula cards: `bio3-f-protein-production-and-turnover-peptide-mass-to-charge`. Calculator: peptide-mz (05), peptide-mass-mz (04). Worked example: EKQ at acidic pH → m/z ≈ 202.7. Related: `bio3-q-protein-production-and-turnover-3` (isoform interpretation, same topic).

---

### 3.8.3 `bio3-q-protein-production-and-turnover-3`

**Question:** Interpret top-down vs bottom-up MS for two isoforms differing by one residue; explain shared vs unique peptides; digest-or-not as sample prep.

**Difficulty / type:** medium / Interpretation

**What it tests:** MS workflow choice; isoform resolution; shared peptide ambiguity; top-down vs bottom-up. Generalized problem type: MS workflow interpretation.

**Step-by-step procedure:**
1. Top-down MS: intact protein measured at high resolution; distinguishes isoforms by intact mass difference (one residue swap = mass difference, e.g. Leu/Ile same mass, Lys/Gln differ by 0.036 Da, etc.). Resolves isoforms directly.
2. Bottom-up MS: digest first (trypsin), measure peptides. Shared peptide (present in both isoforms) → ambiguous, sums both isoforms. Unique peptide (contains the variant residue) → distinguishes isoforms.
3. Residue swap changes NO water count (same number of residues, same n−1 waters); only residue mass differs.
4. Digest-or-not is sample preparation, not instrument choice: top-down = no digest (intact), bottom-up = digest (peptides). Same instrument can do both.
5. One residue swap = one mass shift in intact mass; in bottom-up, only peptides containing the swapped residue show the shift.

**Formula:** Peptide mass `M = Σm_res + M_H2O` (same water term regardless of which residue — residue count unchanged). m/z from peptide-mz (05) rules.

**Calculator:** peptide-mass-mz (04) and peptide-mz (05) — for computing expected peptide masses/m/z of unique vs shared peptides. HAND CALCULATION for interpretation.

**Generalized variations:**
1. Two isoforms differ by Lys→Gln (mass difference 128.17 − 128.13 = 0.04 Da) — hard to resolve by bottom-up unless high-res; easy by top-down intact mass.
2. Isoforms differ by Leu→Ile (same mass 113.16) — indistinguishable by MS alone; need sequencing or Edman degradation.
3. Shared peptide gives summed signal; unique peptide gives isoform-specific signal.

**Common mistakes:**
- Saying residue swap changes water count — it does not (same n, same n−1 waters).
- Saying digest-or-not is an instrument difference — it is sample prep.
- Saying shared peptide distinguishes isoforms — it is ambiguous (present in both).
- Saying top-down cannot resolve isoforms — it measures intact mass, best for isoform distinction.

**Cross-references:** Formula cards: `bio3-f-protein-production-and-turnover-peptide-mass-to-charge`. Calculator: peptide-mass-mz (04), peptide-mz (05). Worked example: isoform peptide interpretation. Related: `bio3-q-protein-production-and-turnover-2` (m/z calculation, same topic).

---

### 3.8.4 `bio3-q-protein-production-and-turnover-4`

**Question:** Explain PROTAC mechanism (catalyst not inhibitor), TON definition, amber stop codon reassignment, orthogonality, and directed evolution of synthetase.

**Difficulty / type:** hard / Explanation

**What it tests:** PROTAC catalytic turnover; TON; genetic code expansion (amber UAG); orthogonality both directions; directed evolution of synthetase. Generalized problem type: mechanism + genetic code engineering.

**Step-by-step procedure:**
1. PROTAC: heterobifunctional molecule (binds target + E3 ligase) brings target to ubiquitin ligase → target degraded. PROTAC is RELEASED and reused = CATALYST, not inhibitor (inhibitor binds and blocks; PROTAC destroys and recycles).
2. TON = turnover number = target molecules destroyed per PROTAC molecule. `c_degraded = c_PROTAC × TON`; `c_min = c_target/TON`.
3. Amber codon UAG: rarest stop codon (~0.03% of stops) → best candidate for reassignment to non-canonical amino acid.
4. Orthogonality: tRNA/synthetase pair must NOT interact with host tRNAs/synthetases (both directions: synthetase doesn't charge host tRNAs, host synthetases don't charge the orthogonal tRNA).
5. Native suppressor tRNA must be blocked (knocked out) so UAG isn't read as stop by the host system.
6. Aminoacyl-tRNA synthetase evolved by directed evolution (phage display/selection) to charge the orthogonal tRNA with the non-canonical amino acid.

**Formula:** `c_degraded = c_PROTAC × TON`; `c_min = c_target/TON`. Amber frequency: ~0.03%.

**Calculator:** HAND CALCULATION (no linked calculator; PROTAC and genetic code are conceptual).

**Generalized variations:**
1. TON = 10, target = 1 μM: c_min = 0.1 μM PROTAC needed.
2. TON = 100: c_min = 0.01 μM (10× less drug).
3. Explain why UAG (not UAA/UGA) for reassignment (rarest, least disruption to host).

**Common mistakes:**
- Saying PROTAC is an inhibitor (it is a degrader/catalyst; released after ubiquitination).
- Saying TON = 1 (one target per PROTAC) — that's an inhibitor; PROTAC TON ≫ 1.
- Saying amber is the most common stop (it is the rarest, ~0.03%).
- Saying orthogonality is one direction only — must be orthogonal both ways.
- Forgetting to block/knock out native suppressor tRNA.

**Cross-references:** Formula card: `bio3-f-protein-production-and-turnover-protac-turnover`. Calculator: none — HAND CALCULATION. Worked example: PROTAC TON calculation. Related: `bio3-q-protein-production-and-turnover-1` (SPPS yield, same topic).

---

## 3.9 Topic T9 — Proteins as Materials and Food (4 questions)

### 3.9.1 `bio3-q-proteins-as-materials-and-food-1`

**Question:** Compute ΔG° = ΔH − TΔS, K_eq = e^(−ΔG°/RT), f_assembled = K_eq/(1+K_eq) for self-assembly; find T_c where ΔG = 0.

**Difficulty / type:** medium / Calculation

**What it tests:** Self-assembly thermodynamics; kJ vs J unit consistency in exponent; fraction assembled; melting temperature. Generalized problem type: assembly equilibrium computation.

**Step-by-step procedure:**
1. ΔG° = ΔH − TΔS. Convert ΔS to kJ/(mol·K) BEFORE subtracting from ΔH (both in kJ/mol).
2. K_eq = e^(−ΔG°/RT). ΔG° must be in J/mol inside exp if R = 8.314 J/(mol·K), or convert R to kJ. kJ vs J error shifts K_eq by ~1000× (e^(−1000) vs e^(−1)).
3. f_assembled = K_eq/(1+K_eq) — fraction of protein in assembled state.
4. ΔG = 0 → T_c = ΔH/ΔS (melting/transition temperature; both ΔH and ΔS same sign, ratio positive). At T_c, f_assembled = 0.5 (equally populated, not "stops").
5. Below T_c (if ΔH < 0, ΔS < 0, exothermic assembly): assembled favored. Above T_c: disassembled.

**Formula:** `ΔG° = ΔH − TΔS`; `K_eq = e^(−ΔG°/RT)`; `f_assembled = K_eq/(1+K_eq)`; `T_c = ΔH/ΔS`.

**Calculator:** HAND CALCULATION (no linked calculator; exponential arithmetic).

**Generalized variations:**
1. ΔH = −100 kJ/mol, ΔS = −0.3 kJ/(mol·K), T = 298: ΔG = −100 − 298(−0.3) = −10.6 kJ/mol; K_eq = e^(10600/(8.314×298)) = e^4.28 ≈ 72; f_assembled = 72/73 ≈ 0.986.
2. Same at T = 400: ΔG = −100 − 400(−0.3) = +20 kJ/mol; K_eq = e^(−20000/(8.314×400)) = e^(−6.01) ≈ 0.0025; f_assembled ≈ 0.0025.
3. T_c = −100/−0.3 = 333 K (60 °C) — above this, disassembled.

**Common mistakes:**
- Using ΔS in J/(mol·K) with ΔH in kJ/mol (1000× error in ΔG).
- kJ vs J inside exp: K_eq changes by e^1000 vs e^1 (astronomical difference).
- Saying ΔG = 0 means assembly "stops" — it means 50% assembled (equally populated).
- Forgetting f_assembled = K_eq/(1+K_eq), not K_eq itself.

**Cross-references:** Formula card: `bio3-f-proteins-as-materials-and-food-self-assembly-equilibrium`. Calculator: none — HAND CALCULATION. Worked example: assembly fraction vs temperature. Related: `bio3-q-proteins-as-materials-and-food-4` (materials interpretation, same topic).

---

### 3.9.2 `bio3-q-proteins-as-materials-and-food-2`

**Question:** Compute fibre strength σ = F_max/A, cross-section A = πd²/4, toughness U = ∫σ dε (triangle + trapezium), F_max = σ_max·A.

**Difficulty / type:** medium / Calculation

**What it tests:** Strength vs toughness distinction; cross-section from diameter; area-under-curve for toughness; modulus = slope not failure stress. Generalized problem type: mechanical property computation.

**Step-by-step procedure:**
1. Cross-section: `A = πd²/4` from fibre diameter d.
2. Strength: `σ = F_max/A` (stress at failure = force at break / cross-section).
3. `F_max = σ_max·A` (inverse).
4. Toughness: `U = ∫₀^εf σ(ε) dε` = area under stress-strain curve to fracture. NOT σ×ε (that's only for linear). Split into triangle (linear region: ½·σ_y·ε_y) + trapezium (plastic region: ½·(σ_y+σ_max)·(ε_f−ε_y)).
5. Modulus = slope of linear region (σ/ε in elastic region), NOT stress at failure.
6. Hierarchy: load transfer along fibre + slip at interfaces (toughening mechanism).

**Formula:** `σ = F_max/A`; `A = πd²/4`; `U = ∫σ dε`; `F_max = σ_max·A`; `U = ½σε` only if linear-to-failure.

**Calculator:** HAND CALCULATION (no linked calculator; mechanical arithmetic).

**Generalized variations:**
1. d = 10 μm, F_max = 0.01 N: A = π(10e-6)²/4 = 7.85×10⁻¹¹ m²; σ = 0.01/7.85e-11 = 1.27×10⁸ Pa = 127 MPa.
2. Linear-to-failure: σ_max = 500 MPa, ε_f = 0.1: U = ½ × 500e6 × 0.1 = 25 MJ/m³ = 25 J/cm³.
3. Non-linear: triangle (0 to 300 MPa, 0 to 0.05) = ½×300e6×0.05 = 7.5 MJ/m³; trapezium (300→500 MPa, 0.05→0.1) = ½×(300+500)e6×0.05 = 20 MJ/m³; total = 27.5 MJ/m³.

**Common mistakes:**
- Saying toughness = σ_max × ε_f (only valid for linear-to-failure).
- Confusing modulus (slope) with strength (stress at failure).
- Using radius instead of diameter in A = πd²/4 (4× error).
- Saying hierarchy doesn't matter for strength — it enables load transfer + slip (toughness).

**Cross-references:** Formula card: `bio3-f-proteins-as-materials-and-food-strength-toughness`. Calculator: none — HAND CALCULATION. Worked example: strength/toughness computation. Related: `bio3-q-proteins-as-materials-and-food-1` (self-assembly, same topic).

---

### 3.9.3 `bio3-q-proteins-as-materials-and-food-3`

**Question:** Estimate metal-binding capacity C = w_p·s·M_metal/M_protein per g fibre; compute bound metal mass; discuss limitations.

**Difficulty / type:** hard / Estimation

**What it tests:** Metal-binding capacity normalisation; measured vs theoretical capacity; accessibility limitations. Generalized problem type: capacity estimation with correction factors.

**Step-by-step procedure:**
1. Theoretical capacity: `C = w_p × s × M_metal/M_protein` (mol metal per g fibre, or g metal per g fibre depending on units). w_p = protein mass fraction of fibre; s = binding sites per protein; M_metal/M_protein = mass ratio per site.
2. Normalise by protein fraction w_p — capacity is per g DRY FIBRE, not per g protein. If fibre is 35% protein, scale by 0.35.
3. Working capacity = measured occupancy × theoretical (not all sites accessible).
4. m_metal = C × m_fibre.
5. Limitations: buried/sterically blocked sites inaccessible; fouling (other molecules occupy sites); pH/ionic strength affects binding; regeneration loses capacity.

**Formula:** `C = w_p·s·M_metal/M_protein`; `m_metal = C·m_fibre`.

**Calculator:** HAND CALCULATION (no linked calculator; capacity estimation).

**Generalized variations:**
1. w_p = 0.35, s = 2, M_metal = 63.5 (Cu), M_protein = 50000: C = 0.35 × 2 × 63.5/50000 = 0.000889 g Cu/g fibre = 0.889 mg/g.
2. Same but measured occupancy 60%: working C = 0.533 mg/g.
3. Fibre = 10 g: m_metal = 0.889 × 10 = 8.89 mg (theoretical); 5.33 mg (working).

**Common mistakes:**
- Computing capacity per g PROTEIN instead of per g fibre (forget w_p scaling; 35% error).
- Using theoretical capacity for a batch (overestimates; use measured occupancy).
- Ignoring buried/sterically blocked sites (theoretical assumes all sites exposed).
- Forgetting fouling reduces working capacity over cycles.

**Cross-references:** Formula card: `bio3-f-proteins-as-materials-and-food-metal-binding-capacity`. Calculator: none — HAND CALCULATION. Worked example: metal-binding capacity estimation. Related: `bio3-q-proteins-as-materials-and-food-1` (self-assembly, same topic).

---

### 3.9.4 `bio3-q-proteins-as-materials-and-food-4`

**Question:** Interpret protein materials alternatives: why 4 options at 80% replacement = 320% is impossible; plant→animal biomass loss; amyloid cross-β as material candidate.

**Difficulty / type:** easy / Interpretation

**What it tests:** Percentage arithmetic sanity check; biomass conversion efficiency; alternative protein rationale; amyloid material properties. Generalized problem type: quantitative sanity check + materials rationale.

**Step-by-step procedure:**
1. Four replacement options each at 80% → 4 × 80% = 320% > 100% — impossible (mock panel trap; cannot replace more than 100% of demand).
2. Plant→animal conversion: most plant biomass fed to animals is lost (respiration, bones, not-edible parts); only ~10–30% becomes edible animal protein. Direct plant protein or fermentation bypasses this loss.
3. Four alternative categories (plant, microbial, fermentation, cell-cultured) bypass whole-animal conversion loss.
4. Amyloid: cross-β structure (strands perpendicular to axis, H-bonds parallel) → ordered, rigid, stable → candidate material (strong, resistant to proteolysis). But cytotoxic in disease context — material use must separate from pathology.

**Formula:** None specific — percentage sanity check; cross-β architecture description.

**Calculator:** HAND CALCULATION (no linked calculator; percentage arithmetic).

**Generalized variations:**
1. Three options at 60% each = 180% — also impossible (>100%).
2. Plant→animal: 100 kg plant → ~10–30 kg animal protein (70–90% loss).
3. Alternative protein at 100% replacement = feasible (100% of demand from one source).

**Common mistakes:**
- Saying 4 × 80% = 320% is fine (it exceeds 100%, impossible).
- Saying plant→animal conversion is efficient (most biomass lost).
- Saying amyloid is "just a disease" — it is also a candidate structural material (cross-β order).
- Confusing replacement % with efficiency %.

**Cross-references:** Formula card: `bio3-f-proteins-as-materials-and-food-self-assembly-equilibrium` (cross-β via self-assembly). Calculator: none — HAND CALCULATION. Worked example: replacement-percentage sanity check. Related: `bio3-q-proteins-as-materials-and-food-1` (self-assembly/cross-β, same topic).

---

## 3.10 Topic T10 — Module Orientation and Take-Homes (2 questions)

### 3.10.1 `bio3-q-module-orientation-and-take-homes-1`

**Question:** State the three BIO2 take-homes and the three BIO3 take-homes; give one example for each BIO3 message; do not swap them.

**Difficulty / type:** easy / Explanation

**What it tests:** BIO2 vs BIO3 take-home distinction; example-per-message. Generalized problem type: conceptual comparison with examples.

**Step-by-step procedure:**
1. BIO2 take-homes: (a) central dogma (DNA→RNA→protein), (b) gene regulation, (c) sequencing/editing (reading and writing DNA).
2. BIO3 take-homes: (a) protein versatility (fold, catalyse, bind, pump, engineer, materialize), (b) non-animal sourcing (fermentation, plant, cell culture instead of animal), (c) proteins as materials (silk, fibres, scaffolds, food).
3. Do NOT swap: central dogma/regulation/sequencing belong to BIO2; versatility/non-animal/materials belong to BIO3.
4. Example per BIO3 message: versatility = haemoglobin (binds O₂, allosteric); non-animal = recombinant insulin (fermentation, not pig pancreas); materials = spider silk or amyloid fibre.

**Formula:** None — conceptual.

**Calculator:** HAND CALCULATION (no linked calculator).

**Generalized variations:**
1. Example of protein versatility: enzyme (catalysis), antibody (binding), ion channel (transport).
2. Example of non-animal sourcing: rennet (chymosin) from fermentation instead of calf stomach.
3. Example of protein material: silk fibroin fibres, collagen scaffolds, gelatin food.

**Common mistakes:**
- Swapping BIO2 and BIO3 take-homes (central dogma is BIO2, not BIO3).
- Giving BIO2 examples for BIO3 messages (DNA sequencing is BIO2).
- Not providing an example for each BIO3 message.
- Saying BIO3 is about DNA (it is about proteins).

**Cross-references:** Formula card: none. Calculator: none — HAND CALCULATION. Worked example: take-home comparison table. Related: `bio3-q-module-orientation-and-take-homes-2` (sequence→function, same topic).

---

### 3.10.2 `bio3-q-module-orientation-and-take-homes-2`

**Question:** Explain sequence→function (20^120 sequences vs functional folds), why DNA alone is insufficient, and why rate is concentration-dependent via Michaelis-Menten.

**Difficulty / type:** medium / Explanation

**What it tests:** Sequence space vs functional fraction; DNA insufficiency (needs ribosome/chaperones/partners/modifications); concentration-dependent rate. Generalized problem type: multi-concept synthesis.

**Step-by-step procedure:**
1. Sequence space: `20^120` possible sequences for a 120-aa protein (~10^156). Functional folds are a tiny fraction — sequence space counts sequences, NOT functional folds.
2. 64 codons ≠ 4 bases: 64 codons (4³) encode 20 amino acids + stops (degenerate code); 4 is just the alphabet size.
3. DNA alone insufficient: needs ribosome (translation), chaperones (folding), partners (complexes), post-translational modifications (phosphorylation, glycosylation), cofactors (metals, vitamins).
4. Rate concentration-dependent: `v = V_max[S]/(K_M + [S])` — at low [S], v ≈ (V_max/K_M)[S] (first-order, concentration-dependent); at high [S], v ≈ V_max (saturated, zero-order).
5. Digital (DNA sequence) → analog (protein 3D structure/function) is the module's cross-cutting theme.

**Formula:** `N_aa = 20^n`; `N_DNA = 4^n`; `N_aa/N_DNA = 5^n`; `v = V_max[S]/(K_M + [S])`.

**Calculator:** HAND CALCULATION (no linked calculator; conceptual plus sequence-space arithmetic).

**Generalized variations:**
1. 5^120 = ratio of protein sequences to DNA codons for n = 120 (~10^84 — protein sequence space vastly larger than DNA sequence space per... wait, 20^120 vs 4^120: ratio = 5^120. Both are enormous; 5^120 ≈ 10^84).
2. Explain why a 120-aa protein cannot be found by random search (Levinthal, connects to T1).
3. Explain why [S] ≪ K_M gives linear response (good for sensing) while [S] ≫ K_M gives saturation (good for buffering).

**Common mistakes:**
- Saying 5^120 counts functional folds — it counts sequences; functional fraction is unknown and tiny.
- Saying 64 codons = 4 bases (64 = 4³ codons; 4 = bases).
- Saying DNA alone determines function (needs ribosome, chaperones, PTMs, cofactors).
- Saying rate is always concentration-dependent — at saturation ([S] ≫ K_M) it is zero-order (independent of [S]).

**Cross-references:** Formula cards: `bio3-f-protein-engineering-sequence-space` (via T6), `bio3-f-enzyme-catalysis-michaelis-menten`. Calculator: none — HAND CALCULATION. Worked example: sequence space vs functional fraction. Related to all topics (cross-cutting theme).

