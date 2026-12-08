# BIO4 Exam Problem-Solving Workflows

*An engineering perspective on evolution and ecology*

**Module code:** BIO4
**Title:** An engineering perspective on evolution and ecology
**Sources:** BIO04.pptx (lecture slides, 88 slides); BIO4_exam_questions.pdf (exam-question list)

This document is the definitive exam-prep guide for BIO4. It turns the module's source files — theory, formulas, worked examples, calculators, simulations and practice questions — into a single problem-solving workflow. Use it to decide, for any exam question, **which formula applies, which calculator can answer it, what the step-by-step procedure is, and which worked example to mirror.**

No source files were modified to produce this document.

---

## 1. Module overview

| Property | Value |
|---|---|
| Code | BIO4 |
| Title | An engineering perspective on evolution and ecology |
| Topics | 10 |
| Formulas | 26 (across 10 formula files) |
| Worked examples | 36 (across 12 example files) |
| Calculators | 14 |
| Simulations | 4 |
| Practice questions | 40 topic questions (4 per topic) + 12 exercise-sheet questions |
| Exam items (countable) | 24 numbered questions + 7 unnumbered prompts (E1–E7) |
| Quantitative items | Q1 is the only computational item; 23 are qualitative |
| Question types in the exam | Explain a mechanism (17) · Interpretation of a graph/data set (5) · Derivation (3) · Compare two systems (3) · Definition and pure recall (3) · Open-ended argument (2) |

**Central organising idea.** BIO4 reads evolution as an engineering process: mutation, recombination and horizontal gene transfer create the variation, selection sorts it, and the same machinery shows up in viruses, in laboratory evolution and genetic algorithms, and in human-dominated ecosystems. The module moves from the scale of biodiversity and LUCA through Darwin's framework and genome change to applied cases — directed evolution, synthetic genomes, gene drives, de-extinction, the nitrogen and methane budgets of agriculture — because any engineering design that touches a population or a biosphere changes the evolutionary system it sits in.

The exam therefore mixes **mechanism** (lytic vs lysogenic cycles, HIV cycle, Omicron escape, de-extinction), **interpretation** (Manhattan plots, gene-drive frequency bars, biomass panels, nitrogen block diagram, methane budget), **derivation** (alignments to trees, GWAS, Baltimore classes), **comparison** (convergent lineages, lytic vs lysogenic, genetic engineering vs breeding), and **one calculation** (Q1).

**Five facts about the exam worth knowing before revising:**
1. **23 of 24 questions are qualitative; Q1 is the only calculation.** Over-preparing arithmetic wastes time; drill explanations instead.
2. **No point or mark split is printed**, so priority means how much of the question list a topic covers, not how many marks it carries.
3. **BIO4 has no exercise sheet** — the worked examples on this site were written for this module rather than reused from elsewhere.
4. **Three questions ask you to derive** something (Q2, Q11, Q14) and **five ask you to read and interpret a data set** (Q11, Q17, Q18, Q22, Q23).
5. **One topic — designing biology and governance — has no exam-list question at all**; only prompts E1 and E7 reach it.

---

## 2. How to use this document

For any BIO4 exam question, run this six-step triage:

1. **Identify the topic.** Match the question to one of the 10 topics in Section 3.
2. **Identify the question type.** Is it mechanism, interpretation, derivation, comparison, recall, or argument? Each type has its own workflow in Section 7.
3. **Pick the formula.** Look in the topic's subsection for the formula(s) named in the exam-list focus table.
4. **Check for a calculator.** The coverage matrix (Section 5) maps every topic to its calculators. Use one to verify arithmetic — never to replace knowing the formula.
5. **Mirror a worked example.** Each topic subsection walks through one worked example step-by-step; do the same with your numbers.
6. **Check the traps.** Section 8 lists the recurring failure modes (gene drive at 50%, Manhattan plot upside-down, percent changes as factors, need one genome length per cell type, etc.).

---

## 3. Per-topic sections

Each topic below gives: theory in one paragraph, the key formulas, which calculators apply, how many practice questions exist, the general procedure, and a worked-example walkthrough.

### 3.1 Mutation and the genetic code

**Priority:** high · **4 exam items** (Q1, Q6, Q7, Q8) · Q1 is the module's only calculation · 3 of 24 questions name this topic · high because it carries the only compute skill plus mechanism items.

**Theory.** A base change at a given DNA position is transcribed (T→U) and translated through the genetic code; classify the outcome as silent, missense, nonsense, loss-of-stop or frameshift. Transitions (purine↔purine or pyrimidine↔pyrimidine) vs transversions (purine↔pyrimidine). Chemical and radiation mutagens; the three repair pathways (proofreading, mismatch repair, excision repair). Mutation reaching gene expression: promoter and transcription-factor mutations alter expression without changing the coding sequence. Morphogen gradients and the French flag: a TF concentration threshold sets a spatial boundary.

**Key formulas:** `bio4-f-mutation-and-genetic-code-reading-frame`, `bio4-f-mutation-and-genetic-code-morphogen-threshold`, `bio4-f-mutation-and-genetic-code-carbon14-decay`.

Reading frame:

$$ n_c = \left\lceil \frac{p}{3} \right\rceil, \qquad b = ((p-1) \bmod 3) + 1, \qquad \text{frameshift iff } \Delta n \bmod 3 \neq 0 $$

Morphogen threshold:

$$ C(x) = C_0 \cdot e^{-x/\lambda}, \qquad x_{\text{th}} = \lambda \cdot \ln(C_0 / C_{\text{th}}) $$

| Calculators | mutation-effect-calculator · morphogen-gradient-calculator |
| Sims | none |
| Practice questions | 4 (reading frame ×4, deamination transition/transversion/silent harmful, morphogen threshold, 14C decay + repair pathways) |
| Worked examples | 3 |

**General procedure.**
1. Mark the changed base on the coding DNA strand; positions are given in DNA, the codon table is read on mRNA.
2. Transcribe (T→U), split into triplets from the start codon, translate, compare with wild-type peptide.
3. Classify the outcome — silent, missense, nonsense, loss-of-stop, frameshift — and for an insertion/deletion of one base re-read the whole downstream frame.
4. State the consequence for protein length and function.
5. Reading frame: codon index n_c = ⌈p/3⌉, base-in-codon b = ((p−1) mod 3) + 1; a frameshift occurs when Δn mod 3 ≠ 0.
6. Morphogen threshold: C(x) = C₀·e^(−x/λ), threshold position x_th = λ·ln(C₀/C_th).

**Worked-example walkthrough — `bio4-e-mutation-and-genetic-code-1` (reading frame and frameshift).**
Given a coding-DNA position p and a mutation, find the affected codon and base.

```python
# Reading frame computation
import math
p = 14  # example DNA position (1-indexed)
n_c = math.ceil(p / 3)           # codon containing position p
b = ((p - 1) % 3) + 1            # base within that codon
print(f"Codon {n_c}, base {b}")
```

- Step 1: compute n_c = ⌈p/3⌉ (the codon containing position p).
- Step 2: compute b = ((p−1) mod 3) + 1 (which base within the codon).
- Step 3: transcribe the codon to mRNA and look up the amino acid.
- Step 4: apply the base change, re-translate, classify silent/missense/nonsense/frameshift.
- Step 5: for an indel of one base, recompute all downstream n_c and b; a frameshift exists when Δn mod 3 ≠ 0.

**Verification habit:** back-substitute p = 3·(n_c−1) + b to recover the original position; confirm the stop codon terminates translation and is not counted as a residue.

---

### 3.2 Darwin's framework

**Priority:** high · **4 exam items** (Q4, Q5, Q8, Q13) · conditions for evolution, allele/gene pool, mutation to gene expression, convergent evolution · high.

**Theory.** Darwin's three pillars: variation, inheritance, selection. Allele and gene pool defined with the diploid constraint (two copies per individual). Hardy-Weinberg genotype frequencies f_AA = p², f_Aa = 2pq, f_aa = q². Selection change: recessive Δp = s·p·q²/(1−s·q²); dominant Δp = −s·p·q²/(1−s+s·q²). Luria-Delbrück fluctuation test R = Var(N)/mean(N) distinguishes random from adaptive mutation. Finch beaks/BMP4, peppered moth, convergence, domestication of maize and Brassica oleracea.

**Key formulas:** `bio4-f-darwinian-framework-hardy-weinberg`, `bio4-f-darwinian-framework-selection-change`, `bio4-f-darwinian-framework-fluctuation-test`.

Hardy-Weinberg:

$$ f_{AA} = p^2, \qquad f_{Aa} = 2pq, \qquad f_{aa} = q^2, \qquad p + q = 1 $$

Selection change:

$$ \Delta p = \frac{s \cdot p \cdot q^2}{1 - s \cdot q^2} \text{ (recessive)}, \qquad \Delta p = \frac{-s \cdot p \cdot q^2}{1 - s + s \cdot q^2} \text{ (dominant)} $$

Fluctuation test:

$$ R = \frac{\text{Var}(N)}{\text{mean}(N)} $$

| Calculators | gene-pool-and-selection-calculator |
| Sims | none |
| Practice questions | 4 (H-W genotype frequencies, fluctuation test, selection recessive vs dominant, Darwin's pillars/peppered moth/antibiotic resistance) |
| Worked examples | 3 |

**General procedure.**
1. State the conditions for evolution: variation, inheritance, selection (Darwin's three pillars).
2. For H-W: verify p + q = 1; compute f_AA = p², f_Aa = 2pq, f_aa = q²; check the three sum to 1.
3. For selection: identify dominant vs recessive; use the correct Δp formula; note selection is weaker when the allele is rare (recessive hidden in heterozygotes).
4. For fluctuation test: R = Var(N)/mean(N); R ≈ 1 means Poisson (random mutation), R ≫ 1 means jackpot/mutation-arose-early.
5. For convergence vs homology: same function, different origin = convergence; same origin = homology.

**Worked-example walkthrough — `bio4-e-darwinian-framework-1` (Hardy-Weinberg genotype frequencies).**
Given allele frequency p for A, q = 1−p for a.

```python
# Hardy-Weinberg genotype frequencies
p = 0.7
q = 1 - p
f_AA = p ** 2
f_Aa = 2 * p * q
f_aa = q ** 2
print(f"AA={f_AA:.3f}, Aa={f_Aa:.3f}, aa={f_aa:.3f}, sum={f_AA+f_Aa+f_aa:.3f}")
```

- Step 1: confirm p + q = 1.
- Step 2: f_AA = p², f_Aa = 2pq, f_aa = q².
- Step 3: check f_AA + f_Aa + f_aa = (p+q)² = 1.
- Step 4: interpret — heterozygotes carry the recessive allele hidden from selection.

**Verification habit:** recompute from p+q=1; confirm heterozygote frequency 2pq is maximal at p=q=0.5.

---

### 3.3 Sources of genetic variability

**Priority:** high · **4 exam items** (Q6, Q9, Q10, Q11) · diversity, gene duplication, horizontal gene transfer, GWAS · high.

**Theory.** Three within-species generators of variation: mutation, crossing-over (recombination), horizontal gene transfer (via transposons and viruses). Genome duplication is useful: pseudogenes, gene families, the globin tree. GWAS maps SNPs to traits: Z = β/SE, P = 2Φ(−|Z|), Manhattan plot H = −log10(P), Bonferroni P_thr = α/m. Missing heritability: GWAS hits explain only part of trait variance.

**Key formulas:** `bio4-f-sources-of-genetic-variability-gwas-z-test`, `bio4-f-sources-of-genetic-variability-manhattan-bonferroni`, `bio4-f-sources-of-genetic-variability-heritability`.

GWAS:

$$ Z = \frac{\beta}{\text{SE}}, \qquad P = 2\Phi(-|Z|), \qquad H = -\log_{10}(P), \qquad P_{\text{thr}} = \frac{\alpha}{m} $$

Heritability:

$$ h^2 = \frac{V_G}{V_P} $$

| Calculators | gwas-and-heritability-calculator |
| Sims | none |
| Practice questions | 4 (three natural processes + HGT, single-event mutations silent/missense/nonsense/loss-of-stop/frame-shift, GWAS Z + Bonferroni, heritability + missing heritability) |
| Worked examples | 3 |

**General procedure.**
1. Name the generator: mutation (new alleles), crossing-over (reshuffles existing), HGT (imports from another lineage).
2. For duplication: explain why it matters — one copy keeps the original function, the other is free to diverge (pseudogene, new function, gene family).
3. For GWAS: compute Z = β/SE, P = 2Φ(−|Z|), H = −log10(P); Bonferroni threshold P_thr = α/m; read the Manhattan plot (upside-down P axis: tallest peak = smallest P).
4. For heritability: h² = V_G/V_P; missing heritability = h² minus variance explained by GWAS hits.
5. Watch the Manhattan-plot trap: 10⁻⁴ is at the top, 1 at the bottom.

**Worked-example walkthrough — `bio4-e-sources-of-genetic-variability-2` (GWAS Manhattan plot).**
Given a Manhattan plot with p = 10⁻⁴ threshold, 180 genes, chr15 IGF1 peak.

```python
# GWAS: Z-score, P-value, Manhattan height, Bonferroni
import math
from statistics import NormalDist
beta = 0.05
se = 0.01
Z = beta / se
P = 2 * NormalDist().cdf(-abs(Z))
H = -math.log10(P)
m = 1_000_000  # number of tests
alpha = 0.05
P_thr = alpha / m
print(f"Z={Z:.1f}, P={P:.2e}, H={H:.1f}, Bonferroni P_thr={P_thr:.0e}")
```

- Step 1: read H = −log10(P) on the y-axis; taller peak = smaller P.
- Step 2: the chr15 IGF1 peak crosses the threshold; note 10⁻⁴ is at the top (upside-down axis).
- Step 3: Bonferroni P_thr = α/m; with m tests, only peaks below P_thr count.
- Step 4: interpret — the associated locus is chr15 IGF1; missing heritability = h² − (variance explained by hits).

**Verification habit:** confirm the P-axis direction (upside-down); recompute H from P and back-substitute P = 10^(−H).

---

### 3.4 Molecular phylogenetics

**Priority:** medium · **2 exam items** (Q2, Q3) · Q2 is one of only 3 derive-skill questions · medium.

**Theory.** Tree of life and LUCA reconstructed at ~4.2 Gyr. Comparing sequences and dating divergence: rRNA, alignments, molecular clocks. Needleman-Wunsch: S_ij = max(S(i−1,j−1)+s, S(i−1,j)+g, S(i,j−1)+g) with match +1, mismatch −1, gap −1; the global score is the bottom-right cell, not the largest cell. Molecular clock: c = k·t, t = c/k; one clock per protein (fibrinopeptides 1.8 MY, haemoglobin 3.4 MY, cytochrome c 20.0 MY).

**Key formulas:** `bio4-f-molecular-phylogenetics-needleman-wunsch`, `bio4-f-molecular-phylogenetics-molecular-clock`.

Needleman-Wunsch:

$$ S_{ij} = \max\{S_{i-1,j-1} + s(a_i,b_j),\ S_{i-1,j} + g,\ S_{i,j-1} + g\}, \qquad s = \begin{cases} +1 & \text{match} \\ -1 & \text{mismatch} \end{cases}, \qquad g = -1 $$

Molecular clock:

$$ c = k \cdot t, \qquad t = \frac{c}{k} $$

| Calculators | alignment-and-clock-calculator · needleman-wunsch-calculator |
| Sims | none |
| Practice questions | 4 (Needleman-Wunsch alignment, molecular clock haemoglobin, rRNA tree topology + dating, rRNA/LUCA/tree vs cladogram mechanism) |
| Worked examples | 3 |

**General procedure.**
1. For NW: fill the score matrix with the recurrence; seed edges S_{i0} = −i, S_{0j} = −j; traceback from bottom-right cell gives the aligned strings.
2. The global score = S_final (bottom-right cell); the largest single cell is the local optimum, not the answer unless asked.
3. For the clock: calibrate k from a dated pair (k = c/t), then date a new pair (t = c/k); use the rate of the protein actually compared.
4. Watch clock rates differ per protein — never quote one rate for all proteins.
5. Distance tree: smallest distance = most recent split; outgroup = most distant taxon on average.

**Worked-example walkthrough — `bio4-e-molecular-phylogenetics-1` (Needleman-Wunsch alignment).**
Sequences GCATU vs GCAT, match +1, mismatch −1, gap −1.

```python
# Needleman-Wunsch global alignment score
# Sequences: top = GCATU, left = GCAT; match=+1, mismatch=-1, gap=-1
# Bottom-right cell is the global score
def nw_score(top, left, match=1, mismatch=-1, gap=-1):
    m, n = len(left), len(top)
    S = [[0]*(n+1) for _ in range(m+1)]
    for i in range(1, m+1): S[i][0] = i * gap
    for j in range(1, n+1): S[0][j] = j * gap
    for i in range(1, m+1):
        for j in range(1, n+1):
            diag = S[i-1][j-1] + (match if top[j-1] == left[i-1] else mismatch)
            S[i][j] = max(diag, S[i-1][j] + gap, S[i][j-1] + gap)
    return S[m][n]
print(nw_score("GCATU", "GCAT"))  # -> 3
```

- Step 1: seed edges; S_{00}=0, S_{i0}=−i, S_{0j}=−j.
- Step 2: fill interior with S_ij = max(diagonal + s, up + g, left + g).
- Step 3: bottom-right cell S_45 = 3 is the global score (4 matches + 1 gap = 4×(+1)+1×(−1)).
- Step 4: traceback gives GCATU vs GCAT− (4 matched columns, 1 trailing gap).
- Step 5: the largest single cell is 4 (local optimum), but the global answer is 3.

**Verification habit:** count the aligned columns directly (4×+1 + 1×−1 = 3) and confirm it equals the bottom-right cell.

---

### 3.5 Viruses

**Priority:** high · **3 exam items** (Q14, Q15, Q16) · central-dogma extensions (derive skill), lytic vs lysogenic, retrovirus/HIV cycle · high.

**Theory.** Viruses as molecular parasites; extended central dogma with reverse transcriptase and RdRp. Seven Baltimore classes (I–VII). Viral genome economy: small genomes 10³–10⁵ bp with ~10⁰–10¹ protein-coding genes; gene density ρ = N_genes/L_genome. Bacteriophage lytic and lysogenic cycles; phage display; phage therapy. HIV retrovirus cycle; Omicron antibody escape as RBD/RBM spike substitutions; EC50 fold shift F = d_WT/d_variant.

**Key formulas:** `bio4-f-viruses-ec50-fold-shift`, `bio4-f-viruses-genome-economy`, `bio4-f-viruses-virion-surface-area`.

EC50 fold shift:

$$ F = \frac{d_{\text{WT}}}{d_{\text{variant}}}, \qquad \text{residual activity} = \frac{1}{F} $$

Genome economy:

$$ \rho = \frac{N_{\text{genes}}}{L_{\text{genome}}} $$

| Calculators | ec50-fold-shift-calculator |
| Sims | immune-escape-simulator |
| Practice questions | 4 (Baltimore groups + RdRp/RT, EC50 fold shift vaccinated vs convalescent, genome economy gene density, lytic/lysogenic/HIV/Omicron escape) |
| Worked examples | 3 |

**General procedure.**
1. Place the virus in a Baltimore class from its genome chemistry (dsDNA, ssDNA, dsRNA, ssRNA+, ssRNA−, RT, etc.).
2. Name the information-flow route: RT (RNA→DNA) or RdRp (RNA→RNA).
3. For EC50 fold shift: F = d_WT/d_variant where d is the dilution denominator at 50% neutralisation; escaped variant → d_variant smaller → F > 1; residual activity = 1/F.
4. For genome economy: ρ = N_genes/L in genes per Mb; extra length = non-coding DNA, not new genes.
5. Lytic vs lysogenic: lytic = replicate and burst; lysogenic = integrate as prophage and replicate with host.

**Worked-example walkthrough — `bio4-e-viruses-1` (EC50 fold-dilution shift).**
Vaccinated sera: WT at 1:2000, Omicron at 1:80.

```python
# EC50 fold-dilution shift
d_WT = 2000
d_variant = 80
F = d_WT / d_variant
residual = 1 / F
print(f"F={F:.0f}x, residual activity={residual:.1%}")
import math
print(f"log10(F)={math.log10(F):.2f}")
```

- Step 1: read d_WT = 2000, d_variant = 80 (dilution denominators).
- Step 2: F = d_WT/d_variant = 2000/80 = 25.
- Step 3: interpret — 25-fold more antibody needed; 1/25 = 4% of WT activity remains.
- Step 4: log₁₀F = log₁₀(25) = 1.40 on the 0–5 axis.
- Step 5: convalescent cohort F = 9.0, d_WT = 5000 → d_variant = 5000/9 ≈ 556; convalescent keeps 25/9 ≈ 2.8× more activity.

**Verification habit:** back-substitute d_variant × F = d_WT; confirm F > 1 for an escaped variant (never invert to 0.04).

---

### 3.6 Laboratory evolution

**Priority:** medium · **1 exam item** (Q12) · ALE, directed evolution, fitness landscapes, LTEE · medium.

**Theory.** Dallinger's 1880–1886 temperature ramp (15→70 °C). Lenski LTEE: 12 populations, ~1%/day transfers, ~2,500 generations/yr. Directed evolution cycle: fitness and stability landscapes, thermophiles. Adaptive laboratory evolution (ALE). Optimality of protein expression (LacZ). De novo multicellularity.

**Key formulas:** `bio4-f-laboratory-evolution-generations-per-transfer`, `bio4-f-laboratory-evolution-mutation-accumulation-rate`, `bio4-f-laboratory-evolution-folding-free-energy-shift`.

Generations per transfer:

$$ d = \log_2(1/f), \qquad N = G/d $$

Folding free energy:

$$ \Delta G_{\text{mut}} = \Delta G_{\text{parent}} + \Delta G_f $$

| Calculators | generations-per-transfer-calculator · folding-free-energy-shift-calculator |
| Sims | selection-search-simulator |
| Practice questions | 4 (generations per transfer, mutation accumulation rate, folding free energy threshold, ALE adaptation/fitness saturation/directed evolution screen/LacZ dose) |
| Worked examples | 3 |

**General procedure.**
1. Generations per transfer: d = log₂(1/f) where f is the fraction carried over; N = G/d generations for G generations total.
2. Mutation accumulation: mutations per generation = μ·G·N_cells; rate accumulates linearly with generations.
3. Folding free energy: ΔG_mut = ΔG_parent + ΔG_f; a threshold ΔG_f (e.g. −3/−4 kcal/mol) determines whether the fold survives.
4. For ALE/directed evolution: name the cycle (mutate → select → amplify) and the fitness/stability trade-off.
5. Watch LTEE numbers: ~2,500 generations/yr; cit⁺ at ~31,500 (bullets) vs ~50,000 (timeline) — quote one and cite its source.

**Worked-example walkthrough — `bio4-e-laboratory-evolution-1` (generations per transfer).**
Given transfer fraction f and total generations G.
- Step 1: d = log₂(1/f) generations per transfer (doublings needed to recover from fraction f).
- Step 2: N = G/d total transfers for G generations.
- Step 3: interpret — smaller f (bottleneck) → more generations per transfer → fewer transfers needed.

**Verification habit:** confirm 2^d = 1/f by back-substitution; check units (generations vs transfers).

---

### 3.7 Biodiversity and mass extinction

**Priority:** medium · **2 exam items** (Q17, Q19) · Q17 is one of 5 interpret-a-dataset questions · medium.

**Theory.** ~8.7 M eukaryotic species estimated, ~1.2 M described, >99% of all species ever lived are extinct. Earth biomass partition: 450/70/12/7/4/2/0.2 Gt C (plants/bacteria/fungi/animals/protists/archaea/viruses). Sixth mass extinction; background rate 2 species per million species per year. Biodiversity leakage: domestic restoration +0.10 vs −0.02/−0.03 per 1000 km² abroad.

**Key formulas:** `bio4-f-biodiversity-and-mass-extinction-standing-biomass`, `bio4-f-biodiversity-and-mass-extinction-background-extinction-rate`, `bio4-f-biodiversity-and-mass-extinction-biodiversity-leakage-net`.

Standing biomass:

$$ B = \frac{P}{\lambda} $$

Background extinction:

$$ L_{\text{bg}} = r_{\text{bg}} \cdot \Delta t \cdot 100\% $$

| Calculators | standing-biomass-calculator · background-extinction-rate-calculator |
| Sims | planetary-pressure-simulator |
| Practice questions | 4 (biodiversity leakage net effect, standing biomass P/λ, background extinction + linear vs exponential half-life, biomass partition interpretation) |
| Worked examples | 3 |

**General procedure.**
1. Standing biomass: B = P/λ (production ÷ loss rate); units Gt C.
2. Background extinction: L_bg = r_bg·Δt·100% (species lost over a time window); linear vs exponential half-life distinction.
3. Biomass partition: read the Gt C panels, note humans vs wild mammals (humans ≪ wild mammals by biomass).
4. Leakage: net effect = domestic gain − foreign loss; sign matters.
5. Watch: 2 species per million species per year is the background rate; cumulative extinction since 1500 is far above it.

**Worked-example walkthrough — `bio4-e-biodiversity-and-mass-extinction-2` (standing biomass).**
Given production P and loss rate λ.

```python
# Standing biomass
P = 70    # Gt C/yr (production)
lam = 0.5 # /yr (loss rate)
B = P / lam
print(f"B = {B:.1f} Gt C")
```

- Step 1: B = P/λ.
- Step 2: check units (P in Gt C/yr, λ in /yr → B in Gt C).
- Step 3: interpret — faster turnover (larger λ) → smaller standing biomass for the same production.

**Verification habit:** back-substitute P = B·λ; confirm standing biomass is a stock, not a flow.

---

### 3.8 Ecosystem engineering

**Priority:** high · **4 exam items** (Q18, Q20, Q21, Q24) · gene drives, de-extinction, genetic engineering vs breeding · high.

**Theory.** Gene drives beat the Mendelian 50% baseline via cut-and-repair (Cas9/gRNA cut wild-type homolog, HDR copies the drive). Transmission t = (1+c)/2 where c is conversion efficiency; Δp = c·p(1−p) per generation; sweep time n = (1/c)·ln[p*(1−p₀)/(p₀(1−p*))]. De-extinction as ecological engineering: four ecosystem processes, surrogate carriers (dunnart for thylacine, Nicobar pigeon for dodo); DNA alone cannot recreate an extinct animal (ancient-DNA degradation, cloning, editing, surrogate). Genetic engineering vs selective breeding.

**Key formulas:** `bio4-f-ecosystem-engineering-gene-drive-transmission`, `bio4-f-ecosystem-engineering-gene-drive-sweep-time`.

Gene drive transmission:

$$ t = \frac{1+c}{2}, \qquad c = 2t - 1, \qquad \Delta p = c \cdot p(1-p) $$

Gene drive sweep time:

$$ n = \frac{1}{c} \cdot \ln\left(\frac{p^*(1-p_0)}{p_0(1-p^*)}\right) $$

| Calculators | gene-drive-transmission-calculator |
| Sims | gene-drive-sweep-simulator |
| Practice questions | 4 (gene drive fixation/crash cage experiment, transmission→conversion efficiency, logistic sweep generations/release frequency, de-extinction ecology vs genetics) |
| Worked examples | 3 |

**General procedure.**
1. Conversion efficiency: c = 2t − 1 inverts t = (1+c)/2; no drive transmits below 0.5.
2. One-generation gain: Δp = c·p(1−p); new frequency p₁ = p + Δp; gain maximal at p = 0.5, zero at p = 0 and p = 1.
3. Sweep time: closed form n = (1/c)·ln[p*(1−p₀)/(p₀(1−p*))] is optimistic; step the recursion p_{n+1} = p_n + c·p_n(1−p_n) for the true crossing; multiply generations by generation time for days.
4. De-extinction: answer the negative asked (why DNA alone is insufficient); name surrogate carriers and ecosystem processes.
5. Watch: a gene drive is above 50%, not at 50% — writing 50% restates what the drive beats.

**Worked-example walkthrough — `bio4-e-ecosystem-engineering-1` (conversion efficiency from transmission).**
Given t = 0.94, p = 0.12.

```python
# Gene drive conversion efficiency and one-generation gain
t = 0.94
p = 0.12
c = 2 * t - 1
delta_p = c * p * (1 - p)
p1 = p + delta_p
print(f"c={c:.3f}, Delta p={delta_p:.4f}, p1={p1:.3f}")
```

- Step 1: c = 2t − 1 = 2(0.94) − 1 = 0.88.
- Step 2: Δp = c·p(1−p) = 0.88×0.12×0.88 = 0.0929.
- Step 3: p₁ = p + Δp = 0.12 + 0.0929 = 0.213.
- Step 4: compare p = 0.12 vs p = 0.50: Δp(0.50) = c/4 = 0.22 > 0.0929.

**Verification habit:** back-substitute t = (1+c)/2 = 0.94; confirm the gain is the increment, not the new frequency.

---

### 3.9 Agriculture and planetary cycles

**Priority:** medium · **2 exam items** (Q22, Q23) · both in the 5 interpret-a-dataset list · medium.

**Theory.** Haber-Bosch took over the nitrogen cycle; eutrophication consequence. Nitrogen fluxes in ×10⁹ mol per year (marine denitrification 17.0, Haber-Bosch 3.3); six atmospheric totals 125/85/45/35/57/69 TgN are a different unit. Agricultural methane budget: 592 vs 571 TgCH4 in 2017 (growth +56); lifetime 9±2 years vs centuries for CO2; 23% is CH4's share of CO2+CH4+N2O warming, not all warming. Cutting CH4 is a fast lever because of the short lifetime.

**Key formulas:** `bio4-f-agriculture-and-planetary-cycles-methane-one-box-budget`, `bio4-f-agriculture-and-planetary-cycles-n-flux-unit-conversion`.

Methane one-box budget:

$$ C_{\text{ss}} = E \cdot \tau, \qquad C(t) = C_{\text{ss}} + (C_0 - C_{\text{ss}}) \cdot e^{-t/\tau} $$

| Calculators | methane-one-box-budget-calculator |
| Sims | planetary-pressure-simulator |
| Practice questions | 4 (nitrogen flux unit conversion, eutrophication+N2O mechanism, methane budget balance, Haber-Bosch stoichiometry) |
| Worked examples | 3 |

**General procedure.**
1. Nitrogen flux unit conversion: keep mol/yr separate from TgN; convert with molar mass (14 g/mol for N).
2. Identify what Haber-Bosch added (industrial N fixation) and the eutrophication consequence (excess N → algal blooms → dead zones; N₂O greenhouse gas).
3. Methane one-box: C_ss = E·τ (steady state), C(t) = C_ss + (C₀−C_ss)·e^(−t/τ); budget balance = emitted − sunk.
4. Watch units: ×10⁹ mol per year for arrows; TgN/TgCH4 for atmospheric totals; never mix them.
5. Watch the percentage trap: 23% is CH4's share of three-gas warming, not of all warming.

**Worked-example walkthrough — `bio4-e-agriculture-and-planetary-cycles-1` (methane one-box budget).**
Given emission E and lifetime τ.

```python
# Methane one-box budget
import math
E = 592   # TgCH4/yr emitted
sunk = 571 # TgCH4/yr sunk
tau = 9   # yr lifetime
C_ss = E * tau
balance = E - sunk
print(f"C_ss = {C_ss:.0f} TgCH4, budget balance = {balance:.0f} TgCH4/yr")
print(f"C(10yr) = {C_ss + (0 - C_ss) * math.exp(-10/tau):.0f} TgCH4 (from C0=0)")
```

- Step 1: C_ss = E·τ (steady-state concentration).
- Step 2: C(t) = C_ss + (C₀−C_ss)·e^(−t/τ) (time-dependent approach).
- Step 3: budget balance = emitted − sunk; positive = accumulation.
- Step 4: interpret — short τ (9±2 yr) means cutting emissions lowers concentration quickly (fast lever).

**Verification habit:** back-substitute t → ∞ gives C_ss; confirm units balance (E in TgCH4/yr, τ in yr → C_ss in TgCH4).

---

### 3.10 Designing biology and governance

**Priority:** low · **0 exam-list items** · only prompts E1 and E7 reach it · exam priority 0 but real course content.

**Theory.** Genetic algorithms: representation, fitness function, one-point/two-point/uniform crossover; roulette-wheel selection P_i = f_i/Σf; mutation p_mut = n_mut/N_genes; design space 2^N; crossover limit. Synthetic minimal genome (JCVI-syn3.0, 107 kb → 531 kb / 475 genes). AI-designed phages. Gain-of-function policy; governance: understanding first, decide as a society.

**Key formulas:** `bio4-f-designing-biology-and-governance-ga-selection-mutation`, `bio4-f-designing-biology-and-governance-crossover-design-space`.

GA selection and mutation:

$$ P_i = \frac{f_i}{\sum f}, \qquad p_{\text{mut}} = \frac{n_{\text{mut}}}{N_{\text{genes}}}, \qquad \text{design space} = 2^N $$

| Calculators | ga-selection-mutation-calculator |
| Sims | gene-drive-sweep-simulator · selection-search-simulator |
| Practice questions | 4 (GA roulette-wheel selection, design space 2^N + crossover limit, JCVI-syn3.0 genome minimization, top-down vs bottom-up artificial life + bird-flu timeline) |
| Worked examples | 3 |

**General procedure.**
1. GA selection: P_i = f_i/Σf (roulette-wheel); higher fitness → higher selection probability.
2. Mutation: p_mut = n_mut/N_genes (fraction of genes mutated).
3. Design space: 2^N binary strings of length N; crossover recombines but cannot create beyond the space without mutation.
4. Synthetic genome: 107 kb → 531 kb / 475 genes (minimal cell).
5. Governance: take a position, support with a mechanism or number, state the condition that would change your answer.

**Worked-example walkthrough — `bio4-e-designing-biology-and-governance-1` (GA roulette-wheel selection).**
Given fitnesses f_i for a population.
- Step 1: compute total fitness Σf.
- Step 2: selection probability P_i = f_i/Σf for each individual.
- Step 3: interpret — roulette wheel: slice size ∝ fitness; expected selections ∝ P_i.

**Verification habit:** confirm ΣP_i = 1; check that the fittest individual has the largest slice.

---

### 3.11 Topic index (quick lookup)

| Topic | Priority | Exam items | Calculators | Sims | Practice Q | Examples |
|---|---|---|---|---|---|---|
| mutation-and-genetic-code | high | Q1,Q6,Q7,Q8 | mutation-effect · morphogen-gradient | — | 4 | 3 |
| darwinian-framework | high | Q4,Q5,Q8,Q13 | gene-pool-and-selection | — | 4 | 3 |
| sources-of-genetic-variability | high | Q6,Q9,Q10,Q11 | gwas-and-heritability | — | 4 | 3 |
| molecular-phylogenetics | medium | Q2,Q3 | alignment-and-clock · needleman-wunsch | — | 4 | 3 |
| viruses | high | Q14,Q15,Q16 | ec50-fold-shift | immune-escape | 4 | 3 |
| laboratory-evolution | medium | Q12 | generations-per-transfer · folding-free-energy-shift | selection-search | 4 | 3 |
| biodiversity-and-mass-extinction | medium | Q17,Q19 | standing-biomass · background-extinction-rate | planetary-pressure | 4 | 3 |
| ecosystem-engineering | high | Q18,Q20,Q21,Q24 | gene-drive-transmission | gene-drive-sweep | 4 | 3 |
| agriculture-and-planetary-cycles | medium | Q22,Q23 | methane-one-box-budget | planetary-pressure | 4 | 3 |
| designing-biology-and-governance | low | none (E1,E7) | ga-selection-mutation | gene-drive-sweep · selection-search | 4 | 3 |

---

## 4. Exam question types and how to attack each

The exam-analysis names six recurring question types. Each has a dedicated workflow in Section 7; here is the quick index:

| Type | Count | What it asks | Primary topics |
|---|---|---|---|
| Explain a mechanism | 17 | Causal chain: input → event → output | Q4,Q6,Q8–Q10,Q12–Q16,Q18–Q24 |
| Interpret a graph / data set | 5 | Read axis, unit, sign; one-sentence reading | Q11,Q17,Q18,Q22,Q23 |
| Derivation | 3 | Rebuild reasoning from a figure/data set | Q2,Q11,Q14 |
| Compare two systems | 3 | One shared axis, same + differ | Q13,Q15,Q24 |
| Definition and pure recall | 3 | Right noun + one supporting fact/number | Q3,Q5,Q7 |
| Open-ended argument | 2 | Take a position; support with mechanism/number | Q20,Q21 (+ E1–E7 prompts) |

Only Q1 is computational; everything else is declared qualitative. Drill explanations, not sums.

---

## 5. Calculator coverage matrix

Rows = topics; columns = calculators. A ✓ means a calculator exists for that topic.

| Topic | mutation-effect | morphogen-gradient | gene-pool-and-selection | gwas-and-heritability | alignment-and-clock | needleman-wunsch | ec50-fold-shift | generations-per-transfer | folding-free-energy-shift | standing-biomass | background-extinction-rate | methane-one-box-budget | gene-drive-transmission | ga-selection-mutation | None (sim/concept only) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| mutation-and-genetic-code | ✓ | ✓ | | | | | | | | | | | | | |
| darwinian-framework | | | ✓ | | | | | | | | | | | | |
| sources-of-genetic-variability | | | | ✓ | | | | | | | | | | | |
| molecular-phylogenetics | | | | | ✓ | ✓ | | | | | | | | | |
| viruses | | | | | | | ✓ | | | | | | | | |
| laboratory-evolution | | | | | | | | ✓ | ✓ | | | | | | |
| biodiversity-and-mass-extinction | | | | | | | | | | ✓ | ✓ | | | | |
| ecosystem-engineering | | | | | | | | | | | | | ✓ | | |
| agriculture-and-planetary-cycles | | | | | | | | | | | | ✓ | | | |
| designing-biology-and-governance | | | | | | | | | | | | | | ✓ | |

**How to read:** a ✓ means a calculator exists for that topic. Use the calculator to verify arithmetic, but never as a substitute for knowing the formula — the exam has no multiple choice and you must show working. Sims exist for viruses (immune-escape), laboratory-evolution (selection-search), biodiversity (planetary-pressure), ecosystem-engineering (gene-drive-sweep), agriculture (planetary-pressure), and designing-biology (gene-drive-sweep, selection-search).

---

## 6. Gaps: questions no existing calculator can answer

| Gap | Topic | Why no calculator covers it | What to do instead |
|---|---|---|---|
| Mechanism questions (no arithmetic) | mutation-and-genetic-code, darwinian-framework, sources-of-genetic-variability, molecular-phylogenetics, viruses, laboratory-evolution, biodiversity, ecosystem-engineering, agriculture | 23 of 24 questions are qualitative; calculators only handle the numeric subset | Mirror worked examples; state the causal chain in the slides' own vocabulary |
| Manhattan-plot reading (upside-down P axis) | sources-of-genetic-variability | gwas-and-heritability computes Z/P/H but does not render or interpret the plot | Hand-read: tallest peak = smallest P; 10⁻⁴ at top, 1 at bottom; only chr15 IGF1 crosses |
| Needleman-Wunsch alignment strings | molecular-phylogenetics | alignment-and-clock / needleman-wunsch compute scores; traceback strings are hand-derived | Fill matrix by hand; traceback from bottom-right cell |
| Lytic vs lysogenic comparison | viruses | No calculator; categorical comparison | Compare on one axis (host relationship: burst vs integrate) |
| De-extinction negative argument | ecosystem-engineering | No calculator; "why DNA alone is insufficient" | Name ancient-DNA degradation, cloning, editing, surrogate carriers; argue the negative asked |
| Genetic engineering vs breeding | ecosystem-engineering | No calculator; conceptual contrast | One axis: one-step edit vs generations of segregation |
| PCR-equivalent topics (none in BIO4) | — | BIO4 has no PCR/sequencing calculation | N/A |
| Designing-biology governance arguments | designing-biology-and-governance | No exam item; E1/E7 only | Take a position; support with mechanism/number; state condition that changes answer |

**Biggest exam-impact gaps:** the 17 mechanism questions and 5 interpretation questions are calculator-free across nearly all topics. Prepare by mirroring worked examples, not by running tools. The only calculator-reliant arithmetic is Q1 (reading frame / genetic code) plus any numeric sub-parts within otherwise-qualitative questions.

---

## 7. Worked problem workflows (step-by-step procedures)

### Workflow 7.1 — Explain a mechanism (causal chain)

**Applies to:** Q4, Q6, Q8–Q10, Q12–Q16, Q18–Q24 (17 items); the dominant exam type.

1. **Define the key term in one line** (e.g., Hardy-Weinberg equilibrium, Baltimore class, gene drive).
2. **Give the ordered chain** — substrate, enzyme, product — using the slides' own vocabulary.
3. **Say why the step exists and what changes downstream of it.**
4. **Quote anchors:** LUCA ~4.2 Gyr; 64 codons / 61 sense + 3 stop; 2 copies per individual (diploid); background rate 2 species per million species per year; biomass 450/70/12/7/4/2/0.2 Gt C.
5. **For "why does it exist" questions**, say what goes wrong without it (e.g., without proofreading the error rate rises; without cAMP–CRP the promoter is weak).

**Mirror:** bio4-e-viruses-1, bio4-e-sources-of-genetic-variability-1, bio4-e-ecosystem-engineering-1, bio4-e-laboratory-evolution-1, bio4-e-darwinian-framework-1, bio4-e-agriculture-and-planetary-cycles-1.

---

### Workflow 7.2 — Interpret a graph or quantitative data set

**Applies to:** Q11, Q17, Q18, Q22, Q23 (5 items).

1. **Fix the axis and its unit:** Gt C, TgCH4, TgN, ×10⁹ mol per year, or allele frequency 0–1; note log vs linear.
2. **Read the quantity**, noting sign and whether it is a total, a rate, or a ratio.
3. **Give the biological reading in one sentence.**
4. **Watch direction traps:** Manhattan plot is upside-down (10⁻⁴ at top, 1 at bottom); EC50 fold shifts are ratios of titres on a log axis, not absolute titres.

**Mirror:** bio4-e-sources-of-genetic-variability-2, bio4-e-biodiversity-and-mass-extinction-1, bio4-e-ecosystem-engineering-2, bio4-e-agriculture-and-planetary-cycles-1.

---

### Workflow 7.3 — Derivation (rebuild reasoning from a figure or data set)

**Applies to:** Q2 (alignment → tree), Q11 (GWAS), Q14 (Baltimore classes / viral genome economy) — the 3 derive-skill questions.

1. **Name the input:** sequences, a SNP list, a genome type.
2. **Name the rule:** Needleman-Wunsch scoring (match +1 / mismatch −1 / gap −1), allele-frequency comparison, or Baltimore class from genome chemistry.
3. **Name the inference the method licenses:** branch lengths, an associated locus, or an information-flow route.
4. **For Q2:** fill the NW matrix; global score = bottom-right cell (not the largest cell); clock anchors 1.8 / 3.4 / 20.0 MY.
5. **For Q14:** place the virus in Baltimore I–VII; name RT or RdRp route; genome economy ρ = N_genes/L.

**Mirror:** bio4-e-molecular-phylogenetics-1, bio4-e-sources-of-genetic-variability-2, bio4-e-viruses-3.

---

### Workflow 7.4 — Compare two systems on one axis

**Applies to:** Q13 (convergent lineages), Q15 (lytic vs lysogenic), Q24 (genetic engineering vs selective breeding).

1. **Pick one axis:** information flow, host relationship, or mode of change.
2. **Say what is the same and what differs on that axis only** — not two separate essays.
3. **Close with the one-line contrast the question asks for.**

**Mirror:** bio4-e-viruses-2, bio4-e-darwinian-framework-3, bio4-e-designing-biology-and-governance-1.

---

### Workflow 7.5 — Definition and pure recall

**Applies to:** Q3 (evidence for LUCA), Q5 (allele and gene pool), Q7 (examples of mutagens).

1. **Answer with the term the slides use.**
2. **Add one concrete anchor:** LUCA ~4.2 Gyr; three alleles at a locus with two copies per individual (diploid); UV below 280 nm; proofreading + mismatch + excision repair.

**Mirror:** bio4-e-molecular-phylogenetics-3, bio4-e-darwinian-framework-2, bio4-e-mutation-and-genetic-code-2.

---

### Workflow 7.6 — Open-ended argument (discussion)

**Applies to:** Q20 (ecological justification for de-extinction), Q21 (why DNA alone cannot recreate an extinct animal); plus E1–E7 prompts.

1. **Take a position, then support it** with a mechanism or a number from the slides.
2. **If the question is negative (Q21), answer the negative asked** — do not argue the opposite.
3. **Close with the condition that would change your answer.**

**Mirror:** bio4-e-ecosystem-engineering-2, bio4-e-ecosystem-engineering-3, bio4-e-designing-biology-and-governance-2, bio4-e-designing-biology-and-governance-3, bio4-e-biodiversity-and-mass-extinction-3.

---

### Workflow 7.7 — The only calculation (Q1: reading frame / genetic code)

**Applies to:** Q1 — the module's sole computational item.

```python
# Reading frame and classification for Q1
import math
p = 14  # example DNA position (1-indexed)
n_c = math.ceil(p / 3)
b = ((p - 1) % 3) + 1
print(f"Position p={p} -> codon n_c={n_c}, base-in-codon b={b}")
# frameshift check: delta_n mod 3 != 0
delta_n = 1  # one-base indel
frameshift = (delta_n % 3) != 0
print(f"Frameshift: {frameshift}")
```

1. **Mark the changed base** on the coding DNA strand; positions are given in DNA, the codon table is read on mRNA.
2. **Transcribe** (T→U), split into triplets from the start codon, translate, compare with wild-type peptide.
3. **Classify:** silent, missense, nonsense, loss-of-stop, or frameshift; for an indel of one base re-read the whole downstream frame.
4. **Reading frame:** n_c = ⌈p/3⌉; b = ((p−1) mod 3) + 1; frameshift when Δn mod 3 ≠ 0.
5. **State the consequence** for protein length and function.

**Mirror:** bio4-e-mutation-and-genetic-code-1, bio4-e-mutation-and-genetic-code-2, bio4-e-mutation-and-genetic-code-3.

**Verification habit:** back-substitute p = 3·(n_c−1) + b to recover the original position; confirm the stop codon terminates translation and is not counted as a residue.

---

## 8. Recurring traps (from the exam-analysis)

| Trap | Detail | Where it bites |
|---|---|---|
| A gene drive is above 50%, not 50% | The drive's whole point is transmission above the Mendelian 50% baseline via cut-and-repair. Writing 50% for Q18 restates what the drive beats. | Q18 |
| The Manhattan plot runs upside down | The P-axis puts 10⁻⁴ at the top and 1 at the bottom, so the tallest peak is the smallest P. Only the chr15 IGF1 peak crosses the threshold. | Q11 |
| 23% is not CH4's share of all warming | 23% is CH4's share of CO2+CH4+N2O warming. Budget is in TgCH4 (592 emitted vs 571 sunk); lifetime 9±2 yr vs centuries for CO2. | Q23 |
| Nitrogen: mol/year is not TgN | Block-diagram arrows are in ×10⁹ mol per year; atmospheric totals 125/85/45/35/57/69 TgN are a different unit. Largest single flux is marine denitrification (17.0), not Haber-Bosch (3.3). | Q22 |
| Percent changes are factors | Fertilizer use rose ~800% from 1960 to 2000 = ~9× the 1960 level, not 8×. EC50 fold shifts (4.4× to 30.5×) are ratios of titres, not absolute titres. | Q22, Q23, virus questions |
| Viruses are small and gene-poor | Viral genomes 10³–10⁵ bp with ~10⁰–10¹ genes; Mimivirus (~1,100 genes, 3–3.5 Mb) is the exception. | Q14 |
| Needleman-Wunsch: read the right cell | Match +1, mismatch −1, gap −1. The alignment score is the final (bottom-right) cell, not the best cell in the matrix. Alignment is not unique without a scoring system. | Q2 |
| Clocks run at different rates | Fibrinopeptides 1.8 MY, haemoglobin 3.4 MY, cytochrome c 20.0 MY. More constrained = slower clock. Never quote one rate for all proteins. | Q2, Q3 |
| Q4 wants two answers | "Conditions for evolution" fits both Darwin's three pillars (variation, inheritance, selection) and the Luria-Delbrück random-vs-adaptive test. A Luria-Delbrück-only answer loses pillar marks. | Q4 |
| Q21 is a negative question | It asks why it is NOT possible to recreate an extinct animal from DNA alone (ancient-DNA degradation, cloning, editing, surrogate carriers). Arguing the opposite loses the mark. | Q21 |
| Polls carry no answers | Vevox readouts are "0%" or masked "##.##%"; the fourth gain-of-function option is an empty slot. Present polls as questions asked, never as data. | E1–E7, governance |

---

## 9. One-page pre-exam checklist

- [ ] I can classify a base change (silent/missense/nonsense/loss-of-stop/frameshift) and recompute the downstream frame after a 1-bp indel.
- [ ] I can compute n_c = ⌈p/3⌉ and b = ((p−1) mod 3) + 1; frameshift when Δn mod 3 ≠ 0.
- [ ] I can write Hardy-Weinberg f_AA = p², f_Aa = 2pq, f_aa = q² and check they sum to 1.
- [ ] I can state Darwin's three pillars and the Luria-Delbrück random-vs-adaptive distinction (R = Var(N)/mean(N)).
- [ ] I can fill a Needleman-Wunsch matrix (match +1 / mismatch −1 / gap −1) and read the bottom-right cell as the global score.
- [ ] I can calibrate a molecular clock k = c/t and date t = c/k using one clock per protein.
- [ ] I can place a virus in a Baltimore class and name RT vs RdRp; EC50 fold shift F = d_WT/d_variant; residual activity = 1/F.
- [ ] I can compute gene-drive conversion c = 2t − 1 and one-generation gain Δp = c·p(1−p); sweep time n = (1/c)·ln[p*(1−p₀)/(p₀(1−p*))].
- [ ] I can read a methane one-box budget C_ss = E·τ and C(t) = C_ss + (C₀−C_ss)·e^(−t/τ).
- [ ] I can read standing biomass B = P/λ and background extinction L_bg = r_bg·Δt·100%.
- [ ] I know which topics have no calculator (nearly all mechanism and interpretation items) and will answer them from worked examples, not tools.
- [ ] I have mirrored at least one worked example per high-priority topic (mutation, darwinian, sources, viruses, ecosystem-engineering).

---

## 10. Source-file index (read-only; nothing modified)

| File | Role |
|---|---|
| src/bio4/module.json | Module metadata, priorities, sources, exam summary |
| src/bio4/topics.json | 10 topics with formulaIds, exampleIds, calculatorIds, simIds, examIds, evidence |
| src/bio4/parts/exam.json | Exam shape, focus table, question types, traps |
| src/bio4/parts/formulas-*.json | 26 formula definitions across 10 topic files |
| src/bio4/parts/examples-*.json | 36 worked examples across 12 topic files |
| src/bio4/parts/practice-*.json | 40 topic practice questions (4 per topic) + 12 exercise-sheet questions across 11 files |
| src/bio4/calculators/01-mutation-effect-calculator.js … 13-gene-drive-transmission-calculator.js | 14 calculators |
| src/bio4/sims/01-immune-escape-simulator.js … 04-planetary-pressure-simulator.js | 4 simulations |

**End of document.** This file was generated from the BIO4 source files and reflects the module as it stands; regenerate if the source changes.
